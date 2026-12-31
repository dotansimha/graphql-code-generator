import { createHash } from 'crypto';
import autoBind from 'auto-bind';
import {
  DirectiveNode,
  FieldNode,
  FragmentSpreadNode,
  GraphQLField,
  GraphQLNamedType,
  GraphQLObjectType,
  GraphQLOutputType,
  GraphQLSchema,
  InlineFragmentNode,
  isInterfaceType,
  isListType,
  isNonNullType,
  isObjectType,
  isTypeSubTypeOf,
  isUnionType,
  Kind,
  SchemaMetaFieldDef,
  SelectionNode,
  SelectionSetNode,
  TypeMetaFieldDef,
} from 'graphql';
import { getBaseType } from '@graphql-codegen/plugin-helpers';
import { getRootTypes } from '@graphql-tools/utils';
import { ParsedDocumentsConfig } from './base-documents-visitor.js';
import { BaseVisitorConvertOptions } from './base-visitor.js';
import {
  BaseSelectionSetProcessor,
  LinkField,
  NameAndType,
  PrimitiveAliasedFields,
  PrimitiveField,
  type SelectionSetProcessorConfig as BaseSelectionSetProcessorConfig,
} from './selection-set-processor/base.js';
import type {
  ConvertNameFn,
  GetFragmentSuffixFn,
  LoadedFragment,
  NormalizedScalarsMap,
} from './types.js';
import {
  DeclarationBlock,
  DeclarationBlockConfig,
  getFieldNodeNameValue,
  getPossibleTypes,
  getSelectionSetCacheKey,
  hasConditionalDirectives,
  hasIncrementalDeliveryDirectives,
  mergeSelectionSets,
  separateSelectionSet,
} from './utils.js';

type FragmentSpreadUsage = {
  fragmentName: string;
  typeName: string;
  onType: string;
  selectionNodes: Array<EnrichedFieldNode | FragmentSpreadNode | InlineFragmentNode>;
  fragmentDirectives: DirectiveNode[];
};

/**
 * @description EnrichedFieldNode are field nodes enriched with Codegen metadata for subsequent processing
 */
export type EnrichedFieldNode = FieldNode & {
  /**
   * A field node may implicitly inherit fragment directives from parents
   * For example, if the field's parent is marked with `@skip`, the field is implicitly marked with `@skip` as well
   */
  fragmentDirectives?: DirectiveNode[];
};

interface DependentType {
  name: string;
  content: string;
  isUnionType?: boolean;
}

/**
 * Each grouped TypeName has an array of nodes.
 * These are collected when parsing the selection set,
 * then turned into TypeScript strings
 */
type GroupedTypeNameNode =
  | EnrichedFieldNode
  | FragmentSpreadNode
  | InlineFragmentNode
  | FragmentSpreadUsage
  | DirectiveNode;
type GroupedStringifiedTypes = Record<string, Array<string | { union: string[] }>>;

const operationTypes: string[] = ['Query', 'Mutation', 'Subscription'];

function isMetadataFieldName(name: string) {
  return ['__schema', '__type'].includes(name);
}

const metadataFieldMap: Record<string, GraphQLField<any, any>> = {
  __schema: SchemaMetaFieldDef,
  __type: TypeMetaFieldDef,
};

export class SelectionSetToObject<
  Config extends ParsedDocumentsConfig = ParsedDocumentsConfig,
  SelectionSetProcessorConfig extends BaseSelectionSetProcessorConfig =
    BaseSelectionSetProcessorConfig,
> {
  protected _primitiveFields: PrimitiveField[] = [];
  protected _primitiveAliasedFields: PrimitiveAliasedFields[] = [];
  protected _linksFields: LinkField[] = [];
  protected _queriedForTypename = false;
  // Enables resolving conflicting type names in extractAllFieldsToTypesCompact mode:
  //   key === GetFoo_user    <-- full field name
  //   value === User         <-- last field type
  protected _seenFieldNames: Map<string, string> = new Map();
  // Caches merged fragment subtype names per fragment when mergeFragmentTypes is enabled:
  //   key === `${fragmentName}:${fragmentSuffix}`
  //   value === Map<possibleTypeName, generatedFragmentTypeName>
  protected _mergedFragmentTypeNames: Map<string, Map<string, string>> = new Map();

  constructor(
    protected _processor: BaseSelectionSetProcessor<SelectionSetProcessorConfig>,
    protected _scalars: NormalizedScalarsMap,
    protected _schema: GraphQLSchema,
    protected _convertName: ConvertNameFn<BaseVisitorConvertOptions>,
    protected _getFragmentSuffix: GetFragmentSuffixFn,
    protected _loadedFragments: LoadedFragment[],
    protected _config: Config,
    protected _parentSchemaType?: GraphQLNamedType,
    protected _selectionSet?: SelectionSetNode,
  ) {
    autoBind(this);
  }

  public createNext(
    parentSchemaType: GraphQLNamedType,
    selectionSet: SelectionSetNode,
  ): SelectionSetToObject {
    const next = new SelectionSetToObject(
      this._processor,
      this._scalars,
      this._schema,
      this._convertName.bind(this),
      this._getFragmentSuffix.bind(this),
      this._loadedFragments,
      this._config,
      parentSchemaType,
      selectionSet,
    );
    next._seenFieldNames = this._seenFieldNames;
    next._mergedFragmentTypeNames = this._mergedFragmentTypeNames;
    return next;
  }

  /**
   * traverse the inline fragment nodes recursively for collecting the selectionSets on each type
   */
  _collectInlineFragments(
    parentType: GraphQLNamedType,
    nodes: Array<InlineFragmentNode>,
    types: Map<string, Array<GroupedTypeNameNode>>,
  ): void {
    /**
     * When we collect the selection sets of inline fragments we need to
     * make sure directives on the inline fragments are stored in a way
     * that can be associated back to the fields in the fragment i.e. `fragmentDirectives`
     *
     * This helps support things like making those fields optional when deferring a
     * fragment (using @defer).
     */
    const enrichFieldWithDirectives = ({
      node,
      fields,
    }: {
      node: InlineFragmentNode;
      fields: EnrichedFieldNode[];
    }) => {
      const directives = (node.directives as DirectiveNode[]) || undefined;
      return {
        fieldsWithFragmentDirectives: fields.map(field => ({
          ...field,
          // A field may already carry `fragmentDirectives` from an enclosing
          // conditional fragment spread; keep those in addition to the
          // directives on this inline fragment, instead of overwriting them.
          fragmentDirectives: [...(field.fragmentDirectives || []), ...(directives || [])],
        })),
        directives,
      };
    };

    if (isListType(parentType) || isNonNullType(parentType)) {
      return this._collectInlineFragments(parentType.ofType as GraphQLNamedType, nodes, types);
    }
    if (isObjectType(parentType)) {
      for (const node of nodes) {
        const typeOnSchema = node.typeCondition
          ? this._schema.getType(node.typeCondition.name.value)
          : parentType;
        const { fields, inlines, spreads } = separateSelectionSet(node.selectionSet.selections);
        const { fieldsWithFragmentDirectives, directives } = enrichFieldWithDirectives({
          node,
          fields,
        });
        const spreadsUsage = this.buildFragmentSpreadsUsage(spreads);

        if (isObjectType(typeOnSchema)) {
          this._appendToTypeMap(types, typeOnSchema.name, fieldsWithFragmentDirectives);
          this._appendToTypeMap(types, typeOnSchema.name, spreadsUsage[typeOnSchema.name]);
          this._appendToTypeMap(types, typeOnSchema.name, directives);
          this._collectInlineFragments(typeOnSchema, inlines, types);
        } else if (
          isInterfaceType(typeOnSchema) &&
          parentType.getInterfaces().includes(typeOnSchema)
        ) {
          this._appendToTypeMap(types, parentType.name, fieldsWithFragmentDirectives);
          this._appendToTypeMap(types, parentType.name, spreadsUsage[parentType.name]);
          this._collectInlineFragments(typeOnSchema, inlines, types);
        }
      }
    } else if (isInterfaceType(parentType)) {
      const possibleTypes = getPossibleTypes(this._schema, parentType);

      for (const node of nodes) {
        const schemaType = node.typeCondition
          ? this._schema.getType(node.typeCondition.name.value)
          : parentType;
        const { fields, inlines, spreads } = separateSelectionSet(node.selectionSet.selections);
        const { fieldsWithFragmentDirectives } = enrichFieldWithDirectives({ node, fields });
        const spreadsUsage = this.buildFragmentSpreadsUsage(spreads);

        if (
          isObjectType(schemaType) &&
          possibleTypes.find(possibleType => possibleType.name === schemaType.name)
        ) {
          this._appendToTypeMap(types, schemaType.name, fieldsWithFragmentDirectives);
          this._appendToTypeMap(types, schemaType.name, spreadsUsage[schemaType.name]);
          this._collectInlineFragments(schemaType, inlines, types);
        } else if (isInterfaceType(schemaType) && schemaType.name === parentType.name) {
          for (const possibleType of possibleTypes) {
            this._appendToTypeMap(types, possibleType.name, fieldsWithFragmentDirectives);
            this._appendToTypeMap(types, possibleType.name, spreadsUsage[possibleType.name]);
            this._collectInlineFragments(schemaType, inlines, types);
          }
        } else {
          // it must be an interface type that is spread on an interface field
          for (const possibleType of possibleTypes) {
            if (!node.typeCondition) {
              throw new Error(
                'Invalid state. Expected type condition for interface spread on a interface field.',
              );
            }
            const fragmentSpreadType = this._schema.getType(node.typeCondition.name.value);
            // the field should only be added to the valid selections
            // in case the possible type actually implements the given interface
            if (
              fragmentSpreadType &&
              isTypeSubTypeOf(this._schema, possibleType, fragmentSpreadType)
            ) {
              this._appendToTypeMap(types, possibleType.name, fieldsWithFragmentDirectives);
              this._appendToTypeMap(types, possibleType.name, spreadsUsage[possibleType.name]);
            }
          }
        }
      }
    } else if (isUnionType(parentType)) {
      const possibleTypes = parentType.getTypes();

      for (const node of nodes) {
        const schemaType = node.typeCondition
          ? this._schema.getType(node.typeCondition.name.value)
          : parentType;
        const { fields, inlines, spreads } = separateSelectionSet(node.selectionSet.selections);
        const { fieldsWithFragmentDirectives } = enrichFieldWithDirectives({ node, fields });
        const spreadsUsage = this.buildFragmentSpreadsUsage(spreads);

        if (
          isObjectType(schemaType) &&
          possibleTypes.find(possibleType => possibleType.name === schemaType.name)
        ) {
          this._appendToTypeMap(types, schemaType.name, fieldsWithFragmentDirectives);
          this._appendToTypeMap(types, schemaType.name, spreadsUsage[schemaType.name]);
          this._collectInlineFragments(schemaType, inlines, types);
        } else if (isInterfaceType(schemaType)) {
          const possibleInterfaceTypes = getPossibleTypes(this._schema, schemaType);

          for (const possibleType of possibleTypes) {
            if (
              possibleInterfaceTypes.find(
                possibleInterfaceType => possibleInterfaceType.name === possibleType.name,
              )
            ) {
              this._appendToTypeMap(types, possibleType.name, fieldsWithFragmentDirectives);
              this._appendToTypeMap(types, possibleType.name, spreadsUsage[possibleType.name]);
              this._collectInlineFragments(schemaType, inlines, types);
            }
          }
        } else {
          for (const possibleType of possibleTypes) {
            this._appendToTypeMap(types, possibleType.name, fieldsWithFragmentDirectives);
            this._appendToTypeMap(types, possibleType.name, spreadsUsage[possibleType.name]);
          }
        }
      }
    }
  }

  /**
   * The `buildFragmentSpreadsUsage` method is used to collect fields from fragment spreads in the selection set.
   * It creates a record of fragment spread usages, which includes the fragment name, type name, and the selection nodes
   * inside the fragment.
   */
  protected buildFragmentSpreadsUsage(
    spreads: FragmentSpreadNode[],
  ): Record<string, FragmentSpreadUsage[]> {
    const selectionNodesByTypeName: Record<string, FragmentSpreadUsage[]> = {};

    for (const spread of spreads) {
      const fragmentSpreadObject = this._loadedFragments.find(lf => lf.name === spread.name.value);

      if (fragmentSpreadObject) {
        const schemaType = this._schema.getType(fragmentSpreadObject.onType);
        const possibleTypesForFragment = getPossibleTypes(this._schema, schemaType);
        const fragmentSuffix = this._getFragmentSuffix(spread.name.value);
        const mergedFragmentTypeNames =
          this._config.mergeFragmentTypes &&
          this._config.inlineFragmentTypes === 'combine' &&
          possibleTypesForFragment.length > 1
            ? this._getMergedFragmentTypeNames(fragmentSpreadObject, fragmentSuffix)
            : undefined;

        for (const possibleType of possibleTypesForFragment) {
          let usage: string;
          if (mergedFragmentTypeNames) {
            const mergedUsage = mergedFragmentTypeNames.get(possibleType.name);
            if (!mergedUsage) {
              continue;
            }
            usage = mergedUsage;
          } else {
            usage = this.buildFragmentTypeName(
              spread.name.value,
              fragmentSuffix,
              possibleTypesForFragment.length === 1 ? undefined : possibleType.name,
            );
          }

          selectionNodesByTypeName[possibleType.name] ||= [];

          const fragmentSelectionNodes: FragmentSpreadUsage['selectionNodes'] = [
            ...fragmentSpreadObject.node.selectionSet.selections,
          ].map(originalNode => {
            if (originalNode.kind === Kind.FIELD) {
              return {
                ...originalNode,
                fragmentDirectives: [...(spread.directives || [])],
              } satisfies EnrichedFieldNode;
            }
            return originalNode;
          });

          selectionNodesByTypeName[possibleType.name].push({
            fragmentName: spread.name.value,
            typeName: usage,
            onType: fragmentSpreadObject.onType,
            selectionNodes: fragmentSelectionNodes,
            fragmentDirectives: [...(spread.directives || [])],
          });
        }
      }
    }

    return selectionNodesByTypeName;
  }

  private _getMergedFragmentTypeNames(
    fragmentSpreadObject: LoadedFragment,
    fragmentSuffix: string,
  ): Map<string, string> {
    const cacheKey = `${fragmentSpreadObject.name}:${fragmentSuffix}`;
    const cached = this._mergedFragmentTypeNames.get(cacheKey);
    if (cached) {
      return cached;
    }

    const typeNameMap = new Map<string, string>();
    this._mergedFragmentTypeNames.set(cacheKey, typeNameMap);

    const schemaType = this._schema.getType(fragmentSpreadObject.onType);
    if (!schemaType) {
      return typeNameMap;
    }

    const mergedTypeString = this.buildFragmentTypeName(fragmentSpreadObject.name, fragmentSuffix);
    const fragmentSelectionSet = this.createNext(
      schemaType,
      fragmentSpreadObject.node.selectionSet,
    );
    // Keep the caller's compact field-name tracking and extracted type cache untouched
    // while inspecting the fragment's merged groups.
    fragmentSelectionSet._seenFieldNames = new Map();
    const savedTypeCache = this._processor.typeCache;
    this._processor.typeCache = new Map();
    let grouped: GroupedStringifiedTypes;
    let typeNameToGroupKey: Map<string, string> | undefined;
    try {
      ({ grouped, typeNameToGroupKey } =
        fragmentSelectionSet._buildGroupedSelections(mergedTypeString));
    } finally {
      this._processor.typeCache = savedTypeCache;
    }

    const nonEmptyGroupKeys = Object.keys(grouped).filter(
      groupKey => grouped[groupKey].filter(Boolean).length > 0,
    );

    if (nonEmptyGroupKeys.length === 1) {
      const onlyGroupKey = nonEmptyGroupKeys[0];
      for (const [possibleTypeName, groupKey] of typeNameToGroupKey ?? []) {
        if (groupKey === onlyGroupKey) {
          typeNameMap.set(possibleTypeName, mergedTypeString);
        }
      }
    } else if (nonEmptyGroupKeys.length > 1) {
      const nonEmptySet = new Set(nonEmptyGroupKeys);
      for (const [possibleTypeName, groupKey] of typeNameToGroupKey ?? []) {
        if (nonEmptySet.has(groupKey)) {
          typeNameMap.set(
            possibleTypeName,
            this.buildFragmentTypeName(fragmentSpreadObject.name, fragmentSuffix, groupKey),
          );
        }
      }
    }

    return typeNameMap;
  }

  protected flattenSelectionSet(
    selections: ReadonlyArray<SelectionNode>,
    parentSchemaType?: GraphQLObjectType<any, any>,
  ): {
    selectionNodesByTypeName: Map<string, Array<GroupedTypeNameNode>>;
    selectionNodesByTypeNameConditional: Array<Map<string, Array<GroupedTypeNameNode>>>;
  } {
    const result: ReturnType<typeof this.flattenSelectionSet> = {
      selectionNodesByTypeName: new Map<string, Array<GroupedTypeNameNode>>(),
      selectionNodesByTypeNameConditional: [],
    };

    const parentType = parentSchemaType ?? this._parentSchemaType;
    if (!parentType) {
      throw new Error(
        'Unable to flatten the selection set: no parent schema type was given or set on this SelectionSetToObject',
      );
    }

    const inlineFragmentSelections: InlineFragmentNode[] = [];
    /**
     * Inline fragments marked with `@skip`, `@include` or `@defer`
     */
    const inlineFragmentConditionalSelections: InlineFragmentNode[] = [];
    const fieldNodes: FieldNode[] = [];
    const fragmentSpreads: FragmentSpreadNode[] = [];
    /**
     * Fragment spreads marked with `@skip` or `@include` or `@defer`
     */
    const fragmentSpreadsConditionalSelections: FragmentSpreadNode[] = [];

    for (const selection of selections) {
      switch (selection.kind) {
        case Kind.FIELD:
          fieldNodes.push(selection);
          break;
        case Kind.INLINE_FRAGMENT:
          if (
            !this._config.extractAllFieldsToTypesCompact &&
            (hasConditionalDirectives(selection.directives) ||
              hasIncrementalDeliveryDirectives(selection.directives))
          ) {
            inlineFragmentConditionalSelections.push(selection);
            break;
          }
          inlineFragmentSelections.push(selection);
          break;
        case Kind.FRAGMENT_SPREAD:
          if (
            !this._config.extractAllFieldsToTypesCompact &&
            (hasConditionalDirectives(selection.directives) ||
              hasIncrementalDeliveryDirectives(selection.directives))
          ) {
            fragmentSpreadsConditionalSelections.push(selection);
            break;
          }
          fragmentSpreads.push(selection);
          break;
      }
    }

    // 1. Merge all selection sets that are mergable into one object. This includes:
    // - field
    // - field with conditional directives
    // - inline fragment without conditional/incremental directives
    // - fragment spreads without conditional/incremental directives

    // Turn field nodes into one inline fragments to simplify collecting fields from selections using _collectInlineFragments
    if (fieldNodes.length) {
      inlineFragmentSelections.push({
        kind: Kind.INLINE_FRAGMENT,
        typeCondition: {
          kind: Kind.NAMED_TYPE,
          name: {
            kind: Kind.NAME,
            value: parentType.name,
          },
        },
        directives: [],
        selectionSet: {
          kind: Kind.SELECTION_SET,
          selections: fieldNodes,
        },
      });
    }
    this._collectInlineFragments(
      parentType,
      inlineFragmentSelections,
      result.selectionNodesByTypeName,
    );
    // Add fragment spreads into selection nodes so it becomes part of the base selection
    const fragmentSpreadsUsage = this.buildFragmentSpreadsUsage(fragmentSpreads);

    for (const [typeName, records] of Object.entries(fragmentSpreadsUsage)) {
      this._appendToTypeMap(result.selectionNodesByTypeName, typeName, records);
    }

    // 2. Push conditional inline fragments into the result.selectionNodesByTypeNameConditional
    // This is treated differently from result.selectionNodesByTypeName
    // because fields in result.selectionNodesByTypeNameConditional are optional
    for (const inlineFragmentConditionalSelection of inlineFragmentConditionalSelections) {
      const selectionNodes = new Map<string, Array<GroupedTypeNameNode>>();
      this._collectInlineFragments(
        parentType,
        [inlineFragmentConditionalSelection],
        selectionNodes,
      );
      result.selectionNodesByTypeNameConditional.push(selectionNodes);
    }

    // 3. Push conditional FragmentSpreadUsage into the result.selectionNodesByTypeNameConditional
    // This is important to track because fields in a conditional Fragment Spread are optional
    for (const fragmentSpreadsConditionalSelection of fragmentSpreadsConditionalSelections) {
      const conditionalFragmentSpreadsUsage = this.buildFragmentSpreadsUsage([
        fragmentSpreadsConditionalSelection,
      ]);

      for (const [typeName, records] of Object.entries(conditionalFragmentSpreadsUsage)) {
        const selectionNodes = new Map<string, Array<GroupedTypeNameNode>>();
        this._appendToTypeMap(selectionNodes, typeName, records);
        result.selectionNodesByTypeNameConditional.push(selectionNodes);
      }
    }

    return result;
  }

  private _appendToTypeMap(
    types: Map<string, Array<GroupedTypeNameNode>>,
    typeName: string,
    nodes: Array<GroupedTypeNameNode>,
  ): void {
    let typeNodes = types.get(typeName);
    if (!typeNodes) {
      typeNodes = [];
      types.set(typeName, typeNodes);
    }

    if (nodes && nodes.length > 0) {
      typeNodes.push(...nodes);
    }
  }

  protected _buildGroupedSelections(parentName: string): {
    grouped: GroupedStringifiedTypes;
    dependentTypes: DependentType[];
    mustAddEmptyObject: boolean;
    typeNameToGroupKey?: Map<string, string>;
  } {
    if (!this._selectionSet?.selections || this._selectionSet.selections.length === 0) {
      return { grouped: {}, mustAddEmptyObject: true, dependentTypes: [] };
    }

    const { selectionNodesByTypeName, selectionNodesByTypeNameConditional } =
      this.flattenSelectionSet(this._selectionSet.selections);

    const possibleTypes = getPossibleTypes(this._schema, this._parentSchemaType);

    const dependentTypes: DependentType[] = [];
    if (!this._config.mergeFragmentTypes || this._config.inlineFragmentTypes === 'mask') {
      // in case there is not a selection for each type, we need to add a empty type.
      let mustAddEmptyObject = false;

      // Each grouped type contains an array of stringified objects to be merged.
      // Once merged, the type would be the TypeScript representative of the GraphQL selection set
      // For example:
      // const grouped = {
      //   User: [
      //     '{ createdAt: string, id: string }',
      //     '{ name?: string, nickName?: string }',
      //     '{ age?: number }'
      //   ]
      // }
      // type merged = { createdAt: string, id: string } & { name?: string, nickName?: string } & { age?: number }
      const grouped = possibleTypes.reduce<GroupedStringifiedTypes>((prev, type) => {
        const typeName = type.name;
        const schemaType = this._schema.getType(typeName);

        if (!isObjectType(schemaType)) {
          throw new TypeError(
            `Invalid state! Schema type ${typeName} is not a valid GraphQL object!`,
          );
        }

        prev[typeName] ||= [];

        const collectGrouped = (
          selectionNodes: GroupedTypeNameNode[],
        ): { hasTransformedSelectionSet: boolean } => {
          const { fields, dependentTypes: subDependentTypes } = this.buildSelectionSet(
            schemaType,
            selectionNodes,
            {
              parentFieldName: this.buildParentFieldName(typeName, parentName),
            },
          );
          const transformedSet = this.selectionSetStringFromFields(fields);

          if (transformedSet) {
            prev[typeName].push(transformedSet);
          }
          dependentTypes.push(...subDependentTypes);

          return {
            hasTransformedSelectionSet: !!transformedSet,
          };
        };

        const { hasTransformedSelectionSet } = collectGrouped(
          selectionNodesByTypeName.get(typeName) || [],
        );
        if (!hasTransformedSelectionSet) {
          mustAddEmptyObject = true;
        }

        for (const conditionalNodes of selectionNodesByTypeNameConditional) {
          const selectionNodes = (conditionalNodes.get(typeName) || []).filter(
            (node): node is EnrichedFieldNode | FragmentSpreadUsage => 'fragmentDirectives' in node,
          );

          let conditionalDirectivesFound = false;
          let incrementalDirectivesFound = false;
          for (const selectionNode of selectionNodes) {
            if (hasConditionalDirectives(selectionNode.fragmentDirectives)) {
              conditionalDirectivesFound = true;
            }
            if (hasIncrementalDeliveryDirectives(selectionNode.fragmentDirectives)) {
              incrementalDirectivesFound = true;
            }
          }

          if (conditionalDirectivesFound) {
            const flattenedSelectionNodes: GroupedTypeNameNode[] = [];
            // A conditional FragmentSpreadUsage is handled one of two ways.
            for (const conditionalNode of selectionNodes) {
              // 1. Fragment masking: preserve the mask as an optional `Partial`
              // ref rather than inlining the fragment's fields.
              if (
                this._config.inlineFragmentTypes === 'mask' &&
                'fragmentName' in conditionalNode
              ) {
                const { fields: partialFields, dependentTypes: partialDependentTypes } =
                  this.buildSelectionSet(schemaType, [conditionalNode], {
                    partialTypes: true,
                    parentFieldName: parentName,
                  });
                prev[typeName].push(this.selectionSetStringFromFields(partialFields) || '');
                dependentTypes.push(...partialDependentTypes);
                continue;
              }

              // 2. Otherwise (`combine` / conditional inline-fragment fields):
              // treat it like an Inline Fragment - inline the fields so
              // `buildSelectionSet` can make each one optional. Note: each field
              // carries `fragmentDirectives` containing `@skip`/`@include`.
              if ('kind' in conditionalNode) {
                flattenedSelectionNodes.push(conditionalNode);
                continue;
              }
              for (const fragmentSpreadUsageSelectionNode of conditionalNode.selectionNodes) {
                flattenedSelectionNodes.push(fragmentSpreadUsageSelectionNode);
              }
            }

            // Top-level INLINE_FRAGMENT / FRAGMENT_SPREAD nodes among the
            // inlined selections cannot be consumed directly by
            // `buildSelectionSet`, which only handles FIELD and DIRECTIVE
            // kinds for AST nodes and throws "Unexpected type." otherwise.
            // Route them through `flattenSelectionSet` — which already
            // expands inline fragments and fragment spreads per type — and
            // merge the FIELD-only result with the already-FIELD selections
            // before handing off.
            const directNodes: GroupedTypeNameNode[] = [];
            const nestedSelections: SelectionNode[] = [];
            for (const n of flattenedSelectionNodes) {
              if (
                'kind' in n &&
                (n.kind === Kind.INLINE_FRAGMENT || n.kind === Kind.FRAGMENT_SPREAD)
              ) {
                nestedSelections.push(n);
              } else {
                directNodes.push(n);
              }
            }
            if (nestedSelections.length) {
              const { selectionNodesByTypeName: nestedByType } = this.flattenSelectionSet(
                nestedSelections,
                schemaType,
              );
              const nestedForThisType = nestedByType.get(typeName) ?? [];
              directNodes.push(...nestedForThisType);
            }

            collectGrouped(directNodes);
          }

          if (incrementalDirectivesFound) {
            for (const incrementalNode of selectionNodes) {
              // 1. fragment masking
              if (
                this._config.inlineFragmentTypes === 'mask' &&
                'fragmentName' in incrementalNode
              ) {
                const { fields: incrementalFields, dependentTypes: incrementalDependentTypes } =
                  this.buildSelectionSet(schemaType, [incrementalNode], {
                    unsetTypes: true,
                    parentFieldName: parentName,
                  });
                const incrementalSet = this.selectionSetStringFromFields(incrementalFields);
                prev[typeName].push(incrementalSet || '');
                dependentTypes.push(...incrementalDependentTypes);

                continue;
              }

              // 2. @defer
              const { fields: initialFields, dependentTypes: initialDependentTypes } =
                this.buildSelectionSet(schemaType, [incrementalNode], {
                  parentFieldName: parentName,
                });

              const { fields: subsequentFields, dependentTypes: subsequentDependentTypes } =
                this.buildSelectionSet(schemaType, [incrementalNode], {
                  unsetTypes: true,
                  parentFieldName: parentName,
                });

              const initialSet = this.selectionSetStringFromFields(initialFields);
              const subsequentSet = this.selectionSetStringFromFields(subsequentFields);
              dependentTypes.push(...initialDependentTypes, ...subsequentDependentTypes);

              prev[typeName].push({ union: [initialSet || '', subsequentSet || ''] });
            }
          }
        }

        return prev;
      }, {});

      return { grouped, mustAddEmptyObject, dependentTypes };
    }

    // Accumulate a map of selected fields to the typenames that
    // share the exact same selected fields. When we find multiple
    // typenames with the same set of fields, we can collapse the
    // generated type to the selected fields and a string literal
    // union of the typenames.
    //
    // E.g. {
    //        __typename: "foo" | "bar";
    //        shared: string;
    //      }
    const grouped = possibleTypes.reduce<
      Record<
        string,
        {
          fields: (string | NameAndType)[];
          types: { name: string; type: string }[];
        }
      >
    >((prev, type) => {
      const typeName = type.name;
      const schemaType = this._schema.getType(typeName);

      if (!isObjectType(schemaType)) {
        throw new TypeError(
          `Invalid state! Schema type ${typeName} is not a valid GraphQL object!`,
        );
      }

      const selectionNodes = selectionNodesByTypeName.get(typeName) || [];

      const {
        typeInfo,
        fields,
        dependentTypes: subDependentTypes,
      } = this.buildSelectionSet(schemaType, selectionNodes, {
        parentFieldName: this.buildParentFieldName(typeName, parentName),
      });
      dependentTypes.push(...subDependentTypes);

      // `selectionSetStringFromFields` returns `null` when there are no fields (e.g. only `__typename`
      // is selected), and `String()` groups those types under the `null` key
      const key = String(this.selectionSetStringFromFields(fields));
      prev[key] = {
        fields,
        types: [...(prev[key]?.types ?? []), typeInfo || { name: '', type: type.name }].filter(
          Boolean,
        ),
      };

      return prev;
    }, {});

    // For every distinct set of fields, create the corresponding
    // string literal union of typenames.
    const typeNameToGroupKey = new Map<string, string>();
    const compacted = Object.keys(grouped).reduce<Record<string, string[]>>((acc, key) => {
      const typeNames = grouped[key].types.map(t => t.type);
      // Don't create very large string literal unions. TypeScript
      // will stop comparing some nested union types types when
      // they contain props with more than some number of string
      // literal union members (testing with TS 4.5 stops working
      // at 25 for a naive test case:
      // https://www.typescriptlang.org/play?ts=4.5.4&ssl=29&ssc=10&pln=29&pc=1#code/C4TwDgpgBAKg9nAMgQwE4HNoF4BQV9QA+UA3ngRQJYB21EqAXDsQEQCMLzULATJ6wGZ+3ACzCWAVnEA2cQHZxADnEBOcWwAM6jl3Z9dbIQbEGpB2QYUHlBtbp5b7O1j30ujLky7Os4wABb0nAC+ODigkFAAQlBYUOT4xGQUVLT0TKzO3G7cHqLiPtwWrFasNqx2mY6ZWXrqeexe3GyF7MXNpc3lzZXZ1dm1ruI8DTxNvGahFEkJKTR0jLMpRNx+gaicy6E4APQ7AALAAM4AtJTo1HCoEDgANhDAUMgMsAgoGNikwQDcdw9QACMXjE4shfmEItAAGI0bCzGbLfDzdIGYbiBrjVrtFidFjdFi9dj9di1Ng5dgNNjjFrqbFsXFsfFsQkOYaDckjYbjNZBHDbPaHU7nS7XP6PZBsF4wuixL6-e6PAGS6KyiXfIA
      const max_types = 20;
      for (let i = 0; i < typeNames.length; i += max_types) {
        const selectedTypes = typeNames.slice(i, i + max_types);
        const typenameUnion = grouped[key].types[0].name
          ? this._processor.transformTypenameField(
              selectedTypes.join(' | '),
              grouped[key].types[0].name,
            ) || []
          : [];
        const transformedSet = this.selectionSetStringFromFields([
          ...typenameUnion,
          ...grouped[key].fields,
        ]);

        // The keys here will be used to generate intermediary
        // fragment names. To avoid blowing up the type name on large
        // unions, calculate a stable hash here instead.
        const groupKey =
          selectedTypes.length <= 3
            ? // Remove quote marks to produce a valid type name
              selectedTypes.map(t => t.replace(/'/g, '')).join('_')
            : createHash('sha256')
                .update(selectedTypes.join() || transformedSet || '')
                // Remove invalid characters to produce a valid type name
                .digest('base64')
                .replace(/[=+/]/g, '');

        for (const selectedType of selectedTypes) {
          typeNameToGroupKey.set(selectedType.replace(/'/g, ''), groupKey);
        }

        acc[groupKey] = [transformedSet || ''];
      }
      return acc;
    }, {});

    return { grouped: compacted, mustAddEmptyObject: false, dependentTypes, typeNameToGroupKey };
  }

  protected selectionSetStringFromFields(fields: (string | NameAndType)[]): string | null {
    const allStrings = fields.filter(
      (f: string | NameAndType): f is string => typeof f === 'string',
    );
    const allObjects = fields
      .filter((f: string | NameAndType): f is NameAndType => typeof f !== 'string')
      .map(t => `${t.name}: ${t.type}`);
    const mergedObjects = allObjects.length
      ? this._processor.buildFieldsIntoObject(allObjects)
      : '';
    const transformedSet = this._processor.buildSelectionSetFromStrings(
      [...allStrings, mergedObjects].filter(Boolean),
    );
    return transformedSet;
  }

  protected buildSelectionSet(
    parentSchemaType: GraphQLObjectType,
    selectionNodes: Array<GroupedTypeNameNode>,
    options: { unsetTypes?: boolean; partialTypes?: boolean; parentFieldName?: string },
  ) {
    const primitiveFields = new Map<string, EnrichedFieldNode>();
    const primitiveAliasFields = new Map<string, EnrichedFieldNode>();
    const linkFieldSelectionSets = new Map<
      string,
      {
        selectedFieldType: GraphQLOutputType;
        field: EnrichedFieldNode;
        selectionSet: SelectionSetNode;
      }
    >();
    let requireTypename = false;
    // `__typename` selected only under `@skip`/`@include` may be absent from the response
    let conditionalTypename = false;

    // usages via fragment typescript type
    const fragmentsSpreadUsages: string[] = [];

    // ensure we mutate no function params
    selectionNodes = [...selectionNodes];
    let inlineFragmentConditional = false;
    for (const selectionNode of selectionNodes) {
      // 1. Handle Field or Directives selection nodes
      if ('kind' in selectionNode) {
        if (selectionNode.kind === Kind.FIELD) {
          if (selectionNode.selectionSet) {
            const fields = parentSchemaType.getFields();
            let selectedField = fields[selectionNode.name.value];

            if (isMetadataFieldName(selectionNode.name.value)) {
              selectedField = metadataFieldMap[selectionNode.name.value];
            }

            if (!selectedField) {
              continue;
            }

            const fieldName = getFieldNodeNameValue(selectionNode);
            let linkFieldNode = linkFieldSelectionSets.get(fieldName);
            if (linkFieldNode) {
              linkFieldNode = {
                ...linkFieldNode,
                selectionSet: mergeSelectionSets(
                  linkFieldNode.selectionSet,
                  selectionNode.selectionSet,
                ),
              };
            } else {
              linkFieldNode = {
                selectedFieldType: selectedField.type,
                field: selectionNode,
                selectionSet: selectionNode.selectionSet,
              };
            }
            linkFieldSelectionSets.set(fieldName, linkFieldNode);
          } else if (selectionNode.alias) {
            primitiveAliasFields.set(selectionNode.alias.value, selectionNode);
          } else if (selectionNode.name.value === '__typename') {
            if (
              hasConditionalDirectives(selectionNode.directives) ||
              hasConditionalDirectives(selectionNode.fragmentDirectives)
            ) {
              conditionalTypename = true;
            } else {
              requireTypename = true;
            }
          } else {
            primitiveFields.set(selectionNode.name.value, selectionNode);
          }
        } else if (selectionNode.kind === Kind.DIRECTIVE) {
          if (hasConditionalDirectives([selectionNode])) {
            inlineFragmentConditional = true;
          }
        } else {
          throw new TypeError('Unexpected type.');
        }
        continue;
      }

      // 2. Handle Fragment Spread nodes
      // A Fragment Spread can be:
      // - masked: the fields declared in the Fragment do not appear in the operation types
      // - inline: the fields declared in the Fragment appear in the operation types

      // 2a. If `inlineFragmentTypes` is 'combine' or 'mask', the Fragment Spread is masked by default
      // In some cases, a masked node could be unmasked (i.e. treated as inline):
      // - Fragment spread node is marked with Apollo `@unmask`, e.g. `...User @unmask`
      if (
        this._config.inlineFragmentTypes === 'combine' ||
        this._config.inlineFragmentTypes === 'mask'
      ) {
        let isMasked = true;

        if (
          this._config.customDirectives.apolloUnmask &&
          selectionNode.fragmentDirectives.some(d => d.name.value === 'unmask')
        ) {
          isMasked = false;
        }

        if (isMasked) {
          fragmentsSpreadUsages.push(selectionNode.typeName);
          continue;
        }
      }

      // 2b. If the Fragment Spread is not masked, generate inline types.
      const fragmentType = this._schema.getType(selectionNode.onType);

      if (fragmentType == null) {
        throw new TypeError(
          `Unexpected error: Type ${selectionNode.onType} does not exist within schema.`,
        );
      }

      // #region Recursively find all fields and nested fields of the SelectionSet
      // And by pushing the fields to `selectionNodes`
      // The for loop continues to build SelectionSet & nested SelectionSet exhaustively
      if (
        parentSchemaType.name === selectionNode.onType ||
        parentSchemaType
          .getInterfaces()
          .find(iinterface => iinterface.name === selectionNode.onType) != null ||
        (isUnionType(fragmentType) &&
          fragmentType.getTypes().find(objectType => objectType.name === parentSchemaType.name))
      ) {
        // also process fields from fragment that apply for this parentType
        const { selectionNodesByTypeName, selectionNodesByTypeNameConditional } =
          this.flattenSelectionSet(selectionNode.selectionNodes, parentSchemaType);

        const typeNodes = selectionNodesByTypeName.get(parentSchemaType.name) ?? [];
        selectionNodes.push(...typeNodes);
        for (const iinterface of parentSchemaType.getInterfaces()) {
          const typeNodes = selectionNodesByTypeName.get(iinterface.name) ?? [];
          selectionNodes.push(...typeNodes);
        }

        for (const conditionalNodes of selectionNodesByTypeNameConditional) {
          const _selectionNodes = (conditionalNodes.get(parentSchemaType.name) || []).filter(
            (node): node is EnrichedFieldNode | FragmentSpreadUsage => 'fragmentDirectives' in node,
          );
          for (const selectionNode of _selectionNodes) {
            selectionNodes.push(selectionNode);
          }
        }
      }
      // #endregion
    }

    const linkFields: LinkField[] = [];
    const linkFieldsInterfaces: DependentType[] = [];
    for (const {
      field,
      selectedFieldType,
      selectionSet: fieldSelectionSet,
    } of linkFieldSelectionSets.values()) {
      const realSelectedFieldType = getBaseType(selectedFieldType);
      const selectionSet = this.createNext(realSelectedFieldType, fieldSelectionSet);
      const fieldName = field.alias?.value ?? field.name.value;
      const selectionSetObjects = selectionSet.transformSelectionSet(
        options.parentFieldName ? `${options.parentFieldName}_${fieldName}` : fieldName,
      );

      linkFieldsInterfaces.push(...selectionSetObjects.dependentTypes);
      const isConditional =
        hasConditionalDirectives(field.directives) ||
        hasConditionalDirectives(field.fragmentDirectives) ||
        inlineFragmentConditional;
      linkFields.push({
        alias: field.alias
          ? this._processor.config.formatNamedField({
              name: field.alias.value,
              isOptional: isConditional || options.unsetTypes,
            })
          : undefined,
        name: this._processor.config.formatNamedField({
          name: field.name.value,
          isOptional: isConditional || options.unsetTypes,
        }),
        type: realSelectedFieldType.name,
        selectionSet: this._processor.config.wrapTypeWithModifiers(
          selectionSetObjects.mergedTypeString.split(`\n`).join(`\n  `),
          selectedFieldType,
        ),
      });
    }

    const typeInfoField = this.buildTypeNameField(
      parentSchemaType,
      this._config.nonOptionalTypename,
      requireTypename,
      this._config.skipTypeNameForRoot,
      conditionalTypename,
    );

    // Only add the typename field if we're not merging fragment
    // types. If we are merging, we need to wait until we know all
    // the involved typenames.
    const transformedTypenameFields =
      typeInfoField &&
      (!this._config.mergeFragmentTypes || this._config.inlineFragmentTypes === 'mask')
        ? this._processor.transformTypenameField(typeInfoField.type, typeInfoField.name)
        : [];
    const transformedPrimitiveFields = this._processor.transformPrimitiveFields(
      parentSchemaType,
      Array.from(primitiveFields.values()).map(field => ({
        isConditional:
          hasConditionalDirectives(field.directives) ||
          hasConditionalDirectives(field.fragmentDirectives),
        fieldName: field.name.value,
      })),
      options.unsetTypes,
    );
    const transformedAliasesPrimitiveFields = this._processor.transformAliasesPrimitiveFields(
      parentSchemaType,
      Array.from(primitiveAliasFields.entries()).map(([alias, field]) => ({
        alias,
        fieldName: field.name.value,
        isConditional:
          hasConditionalDirectives(field.directives) ||
          hasConditionalDirectives(field.fragmentDirectives),
      })),
      options.unsetTypes,
    );
    const transformedLinkFields = this._processor.transformLinkFields(
      linkFields,
      options.unsetTypes,
    );

    const transformed = [
      ...(transformedTypenameFields || []),
      ...(transformedPrimitiveFields || []),
      ...(transformedAliasesPrimitiveFields || []),
      ...(transformedLinkFields || []),
    ].filter(Boolean);

    const allStrings = transformed.filter((t): t is string => typeof t === 'string');

    const allObjectsMerged = transformed
      .filter((t): t is NameAndType => typeof t !== 'string')
      .map(t => `${t.name}: ${t.type}`);

    let mergedObjectsAsString = '';

    if (allObjectsMerged.length > 0) {
      mergedObjectsAsString = this._processor.buildFieldsIntoObject(allObjectsMerged);
    }

    const fields = [...allStrings, mergedObjectsAsString].filter(Boolean);

    if (fragmentsSpreadUsages.length) {
      if (this._config.inlineFragmentTypes === 'combine') {
        fields.push(...fragmentsSpreadUsages);
      } else if (this._config.inlineFragmentTypes === 'mask') {
        fields.push(
          `{ ' $fragmentRefs'?: { ${fragmentsSpreadUsages
            .map(name => {
              // FIXME: https://github.com/dotansimha/graphql-code-generator/pull/10904/changes#r3729881814
              // A conditional (`@skip`/`@include`) masked spread may be absent,
              // so its data is wrapped in `Partial`.
              // if (options.partialTypes) {
              //   return `'${name}': Partial<${name}>`;
              // }
              if (options.unsetTypes) {
                return `'${name}': Incremental<${name}>`;
              }
              return `'${name}': ${name}`;
            })
            .join(`;`)} } }`,
        );
      }
    }

    return {
      typeInfo: typeInfoField,
      fields,
      dependentTypes: linkFieldsInterfaces,
    };
  }

  protected buildTypeNameField(
    type: GraphQLObjectType,
    nonOptionalTypename: boolean,
    queriedForTypename: boolean,
    skipTypeNameForRoot: boolean,
    conditionallyQueriedForTypename = false,
  ): { name: string; type: string } | null {
    const typenameField = {
      name: this._processor.config.formatNamedField({ name: '__typename' }),
      type: `'${type.name}'`,
    };

    if (queriedForTypename) {
      return typenameField;
    }

    if (conditionallyQueriedForTypename) {
      return nonOptionalTypename
        ? typenameField
        : {
            ...typenameField,
            name: this._processor.config.formatNamedField({
              name: '__typename',
              isOptional: true,
            }),
          };
    }

    const rootTypes = getRootTypes(this._schema);
    if (rootTypes.has(type) && skipTypeNameForRoot) {
      return null;
    }

    if (nonOptionalTypename) {
      return typenameField;
    }

    return null;
  }

  protected getUnknownType(): string {
    return 'never';
  }

  protected getEmptyObjectType(): string {
    return 'Record<PropertyKey, never>';
  }

  private getEmptyObjectTypeString(mustAddEmptyObject: boolean): string {
    return mustAddEmptyObject ? this.getEmptyObjectType() : ``;
  }

  public transformSelectionSet(fieldName: string): {
    mergedTypeString: string;
    dependentTypes: DependentType[];
    isUnionType?: boolean;
  } {
    if (!this._selectionSet) {
      throw new Error(
        'Unable to transform the selection set: no selection set was set on this SelectionSetToObject',
      );
    }

    const possibleTypesList = getPossibleTypes(this._schema, this._parentSchemaType);
    const possibleTypes = possibleTypesList.map(v => v.name).sort();
    const selectionSetKey = getSelectionSetCacheKey(this._selectionSet);

    // Optimization: Do not create new dependentTypes if fragment typename exists in cache
    // 2-layer cache: LOC => Field Selection Type Combination => cachedTypeString
    const objMap =
      this._processor.typeCache.get(this._selectionSet.loc) ?? new Map<string, [string, string]>();
    this._processor.typeCache.set(this._selectionSet.loc, objMap);

    const cacheHashKey = `${selectionSetKey} @ ${possibleTypes.join('|')}`;
    const [cachedTypeString] = objMap.get(cacheHashKey) ?? [];
    if (cachedTypeString) {
      // reuse previously generated type, as it is identical
      return {
        mergedTypeString: cachedTypeString,
        // there are no new dependent types, as this is a nth use of the same type
        dependentTypes: [],
      };
    }
    const result = this.transformSelectionSetUncached(fieldName);
    objMap.set(cacheHashKey, [result.mergedTypeString, fieldName]);
    if (this._selectionSet.loc) {
      this._processor.typeCache.set(this._selectionSet.loc, objMap);
    }
    return result;
  }

  private transformSelectionSetUncached(fieldName: string): {
    mergedTypeString: string;
    dependentTypes: DependentType[];
    isUnionType?: boolean;
  } {
    const {
      grouped,
      mustAddEmptyObject,
      dependentTypes: subDependentTypes,
    } = this._buildGroupedSelections(fieldName);

    // This might happen in case we have an interface, that is being queries, without any GraphQL
    // "type" that implements it. It will lead to a runtime error, but we aim to try to reflect that in
    // build time as well.
    if (Object.keys(grouped).length === 0) {
      return {
        mergedTypeString: this.getUnknownType(),
        dependentTypes: subDependentTypes,
      };
    }

    const dependentTypes = Object.keys(grouped)
      .map(typeName => {
        const relevant = grouped[typeName].filter(Boolean);
        const hasTypesToMerge = relevant.length > 1;
        return relevant.map((objDefinition, index) => {
          // In extractAllFieldsToTypesCompact mode, we still need to keep the final concrete type name for union/interface types
          // to distinguish between different implementations, but we skip it for simple object types
          const hasMultipleTypes = Object.keys(grouped).length > 1;
          let name: string;
          if (fieldName) {
            if (this._config.extractAllFieldsToTypesCompact && !hasMultipleTypes) {
              name = fieldName;
            } else if (this._config.extractAllFieldsToTypes && hasTypesToMerge) {
              name = `${fieldName}_${typeName}_${index}`;
            } else {
              name = `${fieldName}_${typeName}`;
            }
          } else {
            name = typeName;
          }
          return {
            name,
            content:
              typeof objDefinition === 'string' ? objDefinition : objDefinition.union.join(' | '),
            isUnionType: !!(typeof objDefinition !== 'string' && objDefinition.union.length > 1),
          };
        });
      })
      .filter(pairs => pairs.length > 0);

    const typeParts = [
      ...dependentTypes.map(pair =>
        pair
          .map(({ name, content, isUnionType }) =>
            // unions need to be wrapped, as intersections have higher precedence
            this._config.extractAllFieldsToTypes ? name : isUnionType ? `(${content})` : content,
          )
          .join(' & '),
      ),
      this.getEmptyObjectTypeString(mustAddEmptyObject),
    ].filter(Boolean);
    // Possible types with identical selections produce identical members; keep each once.
    const uniqueTypeParts = [...new Set(typeParts)];

    const content = formatUnion(uniqueTypeParts);

    if (uniqueTypeParts.length > 1 && this._config.extractAllFieldsToTypes) {
      return {
        mergedTypeString: fieldName,
        dependentTypes: [
          ...subDependentTypes,
          ...dependentTypes.flat(1),
          { name: fieldName, content, isUnionType: true },
        ],
      };
    }

    return {
      mergedTypeString: content,
      dependentTypes: [...subDependentTypes, ...dependentTypes.flat(1)],
      isUnionType: uniqueTypeParts.length > 1,
    };
  }

  public transformFragmentSelectionSetToTypes(
    fragmentName: string,
    fragmentSuffix: string,
    declarationBlockConfig: DeclarationBlockConfig,
  ): string {
    const mergedTypeString = this.buildFragmentTypeName(fragmentName, fragmentSuffix);
    const { grouped, dependentTypes } = this._buildGroupedSelections(mergedTypeString);

    const hasMultipleTypes = Object.keys(grouped).length > 1;

    const subTypes: DependentType[] = Object.keys(grouped).flatMap(typeName => {
      const possibleFields = grouped[typeName].filter(Boolean);
      // In extractAllFieldsToTypesCompact mode, pass typeName only when there are multiple types
      const declarationName =
        this._config.extractAllFieldsToTypesCompact && !hasMultipleTypes
          ? this.buildFragmentTypeName(fragmentName, fragmentSuffix)
          : this.buildFragmentTypeName(fragmentName, fragmentSuffix, typeName);

      if (possibleFields.length === 0) {
        return [];
      }

      const flatFields = possibleFields.map(selectionObject => {
        if (typeof selectionObject === 'string') return { value: selectionObject };
        return {
          value: selectionObject.union.join(' | '),
          isUnionType: true,
        };
      });

      const content =
        flatFields.length > 1
          ? flatFields
              .map(({ value, isUnionType }) => (isUnionType ? `(${value})` : value))
              .join(' & ')
          : flatFields.map(({ value }) => value).join(' & ');
      return {
        name: declarationName,
        content,
        isUnionType: false,
      };
    });

    const fragmentMaskPartial =
      this._config.inlineFragmentTypes === 'mask'
        ? ` & { ' $fragmentName'?: '${mergedTypeString}' }`
        : '';

    // TODO: unify with line 308 from base-documents-visitor
    const dependentTypesContent = this._config.extractAllFieldsToTypes
      ? dependentTypes.map(
          i =>
            new DeclarationBlock(declarationBlockConfig)
              .export(true)
              .asKind('type')
              .withName(i.name)
              .withContent(i.content).string,
        )
      : [];

    if (subTypes.length === 1) {
      return [
        ...dependentTypesContent,
        new DeclarationBlock(declarationBlockConfig)
          .export()
          .asKind('type')
          .withName(mergedTypeString)
          .withContent(subTypes[0].content + fragmentMaskPartial).string,
      ].join('\n');
    }

    return [
      ...dependentTypesContent,
      ...subTypes.map(
        t =>
          new DeclarationBlock(declarationBlockConfig)
            .export(this._config.exportFragmentSpreadSubTypes)
            .asKind('type')
            .withName(t.name)
            .withContent(
              `${t.content}${
                this._config.inlineFragmentTypes === 'mask'
                  ? ` & { ' $fragmentName'?: '${t.name}' }`
                  : ''
              }`,
            ).string,
      ),
      new DeclarationBlock(declarationBlockConfig)
        .export()
        .asKind('type')
        .withName(mergedTypeString)
        .withContent(formatUnion(subTypes.map(t => t.name))).string,
    ].join('\n');
  }

  protected buildFragmentTypeName(name: string, suffix: string, typeName = ''): string {
    const fragmentSuffix =
      typeName && suffix ? `_${typeName}_${suffix}` : typeName ? `_${typeName}` : suffix;
    return this._convertName(name, {
      useTypesPrefix: true,
      suffix: fragmentSuffix,
    });
  }

  protected buildParentFieldName(typeName: string, parentName: string): string {
    // Sample args:
    //   typeName = User             <-- last field type
    //   parentName = GetFoo_user    <-- full field name

    // queries/mutations/fragments are guaranteed to be unique type names,
    // so we can skip affixing the field names with typeName
    if (operationTypes.includes(typeName)) {
      return parentName;
    }

    // When extractAllFieldsToTypesCompact mode is enabled, skip appending typeName initially
    // but check for conflicts
    if (this._config.extractAllFieldsToTypesCompact) {
      const existingTypeName = this._seenFieldNames.get(parentName);
      if (!existingTypeName) {
        // First time seeing this field name, record it's type
        this._seenFieldNames.set(parentName, typeName);
        return parentName;
      }
      if (existingTypeName !== typeName) {
        // Conflict detected: same field name but different type
        // Return field name with type suffix
        return `${parentName}_${typeName}`;
      }
      // Same field name and same type, just return the plain name
      return parentName;
    }

    const schemaType = this._schema.getType(typeName);

    // Check if current selection set has type-narrowing fragments.
    // - Inline fragments are always type-narrowing
    // - Fragment spreads are only type-narrowing if they are on a different type than the current parent schema type
    //   (e.g. spreading `fragment Foo on Pet` while processing `Pet` is not type-narrowing).
    const hasTypeNarrowingFragments =
      this._selectionSet?.selections?.some(selection => {
        if (selection.kind === Kind.INLINE_FRAGMENT) {
          return true;
        }

        if (selection.kind === Kind.FRAGMENT_SPREAD) {
          const spreadFragment = this._loadedFragments.find(lf => lf.name === selection.name.value);
          // If we can't resolve fragment metadata (or the current parent type), treat it as type-narrowing.
          // This avoids incorrectly using interface-rooted names in cases that are actually concrete-targeting.
          return (
            !spreadFragment ||
            !this._parentSchemaType ||
            spreadFragment.onType !== this._parentSchemaType.name
          );
        }

        return false;
      }) ?? false;

    // When the parent schema type is an interface:
    // - If we're processing inline fragments, use the concrete type name
    // - If we're processing the interface directly, use the interface name
    // - If we're in a named fragment, always use the concrete type name
    if (
      isObjectType(schemaType) &&
      this._parentSchemaType &&
      isInterfaceType(this._parentSchemaType) &&
      !hasTypeNarrowingFragments
    ) {
      return `${parentName}_${this._parentSchemaType.name}`;
    }

    return `${parentName}_${typeName}`;
  }
}

function formatUnion(members: string[]): string {
  if (members.length > 1) {
    return `\n  | ${members.map(m => m.replace(/\n/g, '\n  ')).join('\n  | ')}\n`;
  }
  return members.join(' | ');
}
