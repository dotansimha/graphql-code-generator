import autoBind from 'auto-bind';
import {
  EnumTypeDefinitionNode,
  FieldDefinitionNode,
  GraphQLInterfaceType,
  GraphQLSchema,
  InputValueDefinitionNode,
  isEnumType,
  isInterfaceType,
  Kind,
  ListTypeNode,
  NamedTypeNode,
  NonNullTypeNode,
  TypeDefinitionNode,
  UnionTypeDefinitionNode,
  type ASTNode,
} from 'graphql';
import {
  BaseTypesVisitor,
  convertSchemaEnumToDeclarationBlockString,
  DeclarationBlock,
  DeclarationKind,
  getConfigValue,
  getNodeComment,
  indent,
  isOneOfInputObjectType,
  normalizeAvoidOptionals,
  NormalizedAvoidOptionalsConfig,
  ParsedTypesConfig,
} from '@graphql-codegen/visitor-plugin-common';
import { TypeScriptPluginConfig } from './config.js';
import { TypeScriptOperationVariablesToObject } from './typescript-variables-to-object.js';

export interface TypeScriptPluginParsedConfig extends ParsedTypesConfig {
  avoidOptionals: NormalizedAvoidOptionalsConfig;
  constEnums: boolean;
  enumsAsTypes: boolean;
  futureProofEnums: boolean;
  futureProofUnions: boolean;
  enumsAsConst: boolean;
  numericEnums: boolean;
  onlyEnums: boolean;
  onlyOperationTypes: boolean;
  immutableTypes: boolean;
  maybeValue: string;
  inputMaybeValue: string;
  noExport: boolean;
  useImplementingTypes: boolean;
}

export class TsVisitor<
  TRawConfig extends TypeScriptPluginConfig = TypeScriptPluginConfig,
  TParsedConfig extends TypeScriptPluginParsedConfig = TypeScriptPluginParsedConfig,
> extends BaseTypesVisitor<TRawConfig, TParsedConfig> {
  private _implementingTypes = new Map<string, string>();

  constructor(
    schema: GraphQLSchema,
    pluginConfig: TRawConfig,
    additionalConfig: Partial<TParsedConfig> = {},
  ) {
    super(schema, pluginConfig, {
      noExport: getConfigValue(pluginConfig.noExport, false),
      avoidOptionals: normalizeAvoidOptionals(getConfigValue(pluginConfig.avoidOptionals, false)),
      maybeValue: getConfigValue(pluginConfig.maybeValue, 'T | null'),
      inputMaybeValue: getConfigValue(
        pluginConfig.inputMaybeValue,
        getConfigValue(pluginConfig.maybeValue, 'Maybe<T>'),
      ),
      constEnums: getConfigValue(pluginConfig.constEnums, false),
      enumsAsTypes: getConfigValue(pluginConfig.enumsAsTypes, false),
      futureProofEnums: getConfigValue(pluginConfig.futureProofEnums, false),
      futureProofUnions: getConfigValue(pluginConfig.futureProofUnions, false),
      enumsAsConst: getConfigValue(pluginConfig.enumsAsConst, false),
      numericEnums: getConfigValue(pluginConfig.numericEnums, false),
      onlyEnums: getConfigValue(pluginConfig.onlyEnums, false),
      onlyOperationTypes: getConfigValue(pluginConfig.onlyOperationTypes, false),
      immutableTypes: getConfigValue(pluginConfig.immutableTypes, false),
      useImplementingTypes: getConfigValue(pluginConfig.useImplementingTypes, false),
      entireFieldWrapperValue: getConfigValue(pluginConfig.entireFieldWrapperValue, 'T'),
      wrapEntireDefinitions: getConfigValue(pluginConfig.wrapEntireFieldDefinitions, false),
      ...additionalConfig,
    } as TParsedConfig);

    autoBind(this);
    const enumNames = Object.values(schema.getTypeMap())
      .filter(isEnumType)
      .map(type => type.name);
    this.setArgumentsTransformer(
      new TypeScriptOperationVariablesToObject(
        this.scalars,
        this.convertName,
        this.config.avoidOptionals,
        this.config.immutableTypes,
        null,
        enumNames,
        pluginConfig.enumPrefix,
        pluginConfig.enumSuffix,
        this.config.enumValues,
        false,
        this.config.directiveArgumentAndInputFieldMappings,
        'InputMaybe',
      ),
    );
    this.setDeclarationBlockConfig({
      enumNameValueSeparator: ' =',
      ignoreExport: this.config.noExport,
    });
  }

  /**
   * Union of the object types implementing an interface. An interface is referenced by every type
   * that implements it, so the union is built once per interface.
   */
  private getImplementingTypes(interfaceType: GraphQLInterfaceType): string {
    let implementingTypes = this._implementingTypes.get(interfaceType.name);
    if (implementingTypes === undefined) {
      implementingTypes = this._schema
        .getImplementations(interfaceType)
        .objects.map(type => this.convertName(type.name))
        .join(' | ');
      this._implementingTypes.set(interfaceType.name, implementingTypes);
    }
    return implementingTypes;
  }

  protected _getTypeForNode(node: NamedTypeNode, isVisitingInputType: boolean): string {
    const typeAsString = node.name.value;
    const schemaType = this._schema.getType(typeAsString);

    if (this.config.useImplementingTypes && isInterfaceType(schemaType)) {
      const implementingTypes = this.getImplementingTypes(schemaType);

      if (implementingTypes) {
        return implementingTypes;
      }
    }

    const typeString = super._getTypeForNode(node, isVisitingInputType);

    if (isEnumType(schemaType)) {
      // futureProofEnums + enumsAsTypes combination adds the future value to the enum type itself
      // so it's not necessary to repeat it in the usage
      const futureProofEnumUsageEnabled =
        this.config.futureProofEnums === true && this.config.enumsAsTypes !== true;

      if (futureProofEnumUsageEnabled && this.config.allowEnumStringTypes === true) {
        return `${typeString} | '%future added value' | ` + '`${' + typeString + '}`';
      }

      if (futureProofEnumUsageEnabled) {
        return `${typeString} | '%future added value'`;
      }

      if (this.config.allowEnumStringTypes === true) {
        return `${typeString} | ` + '`${' + typeString + '}`';
      }
    }

    return typeString;
  }

  public getWrapperDefinitions(): string[] {
    if (this.config.onlyEnums) return [];

    const definitions: string[] = [this.getMaybeValue(), this.getInputMaybeValue()];

    if (this.config.wrapFieldDefinitions) {
      definitions.push(this.getFieldWrapperValue());
    }
    if (this.config.wrapEntireDefinitions) {
      definitions.push(this.getEntireFieldWrapperValue());
    }

    return definitions;
  }

  public getMaybeValue(): string {
    return `${this.getExportPrefix()}type Maybe<T> = ${this.config.maybeValue};`;
  }

  public getInputMaybeValue(): string {
    return `${this.getExportPrefix()}type InputMaybe<T> = ${this.config.inputMaybeValue};`;
  }

  protected clearOptional(str: string): string {
    if (str.startsWith('Maybe')) {
      return str.replace(/Maybe<(.*?)>$/, '$1');
    }
    if (str.startsWith('InputMaybe')) {
      return str.replace(/InputMaybe<(.*?)>$/, '$1');
    }

    return str;
  }

  protected getExportPrefix(): string {
    if (this.config.noExport) {
      return '';
    }

    return super.getExportPrefix();
  }

  getMaybeWrapper(ancestors: ASTNode[]): string {
    const currentVisitContext = this.getVisitorKindContextFromAncestors(ancestors);
    const isInputContext = currentVisitContext.includes(Kind.INPUT_OBJECT_TYPE_DEFINITION);

    return isInputContext ? 'InputMaybe' : 'Maybe';
  }

  NamedType(
    node: NamedTypeNode,
    key: string | number | undefined,
    parent: any,
    path: ReadonlyArray<string | number>,
    ancestors: ASTNode[],
  ): string {
    return `${this.getMaybeWrapper(ancestors)}<${super.NamedType(
      node,
      key,
      parent,
      path,
      ancestors,
    )}>`;
  }

  ListType(
    node: ListTypeNode,
    key: string | number | undefined,
    parent: any,
    path: ReadonlyArray<string | number>,
    ancestors: ASTNode[],
  ): string {
    return `${this.getMaybeWrapper(ancestors)}<${super.ListType(
      node,
      key,
      parent,
      path,
      ancestors,
    )}>`;
  }

  UnionTypeDefinition(node: UnionTypeDefinitionNode, key: string | number, parent: any): string {
    if (this.config.onlyOperationTypes || this.config.onlyEnums) return '';

    let withFutureAddedValue: string[] = [];
    if (this.config.futureProofUnions) {
      withFutureAddedValue = [
        this.config.immutableTypes
          ? `{ readonly __typename?: "%other" }`
          : `{ __typename?: "%other" }`,
      ];
    }
    const originalNode = parent[key] as UnionTypeDefinitionNode;
    const possibleTypes = (originalNode.types || [])
      .map(t =>
        this.scalars[t.name.value] ? this._getScalar(t.name.value, 'output') : this.convertName(t),
      )
      .concat(...withFutureAddedValue)
      .join(' | ');

    return new DeclarationBlock(this._declarationBlockConfig)
      .export()
      .asKind('type')
      .withName(this.convertName(node))
      .withComment(node.description?.value)
      .withContent(possibleTypes).string;
    // return super.UnionTypeDefinition(node, key, parent).concat(withFutureAddedValue).join("");
  }

  protected wrapWithListType(str: string): string {
    return `${this.config.immutableTypes ? 'ReadonlyArray' : 'Array'}<${str}>`;
  }

  NonNullType(node: NonNullTypeNode): string {
    const baseValue = super.NonNullType(node);

    return this.clearOptional(baseValue);
  }

  FieldDefinition(node: FieldDefinitionNode, key: number | string, parent: any): string {
    const typeString = this.config.wrapEntireDefinitions
      ? `EntireFieldWrapper<${node.type}>`
      : (node.type as any as string);
    const originalFieldNode = parent[key] as FieldDefinitionNode;
    const addOptionalSign =
      !this.config.avoidOptionals.field && originalFieldNode.type.kind !== Kind.NON_NULL_TYPE;
    const comment = getNodeComment(node);
    const { type } = this.config.declarationKind;

    return (
      comment +
      indent(
        `${this.config.immutableTypes ? 'readonly ' : ''}${node.name.value}${
          addOptionalSign ? '?' : ''
        }: ${typeString}${this.getPunctuation(type)}`,
      )
    );
  }

  InputValueDefinition(
    node: InputValueDefinitionNode,
    key: number | string,
    parent: any,
    _path: ReadonlyArray<string | number>,
    ancestors: Array<TypeDefinitionNode>,
  ): string {
    const originalFieldNode = parent[key] as FieldDefinitionNode;

    const addOptionalSign =
      !this.config.avoidOptionals.inputValue &&
      (originalFieldNode.type.kind !== Kind.NON_NULL_TYPE ||
        (!this.config.avoidOptionals.defaultValue && node.defaultValue !== undefined));
    const comment = getNodeComment(node);
    const declarationKind = this.config.declarationKind.type;

    let type: string = node.type as any as string;
    if (node.directives && this.config.directiveArgumentAndInputFieldMappings) {
      type = this._getDirectiveOverrideType(node.directives) || type;
    }

    const readonlyPrefix = this.config.immutableTypes ? 'readonly ' : '';

    const buildFieldDefinition = (isOneOf = false) => {
      return `${readonlyPrefix}${node.name.value}${
        addOptionalSign && !isOneOf ? '?' : ''
      }: ${isOneOf ? this.clearOptional(type) : type}${this.getPunctuation(declarationKind)}`;
    };

    const realParentDef = ancestors?.[ancestors.length - 1];
    if (realParentDef) {
      const parentType = this._schema.getType(realParentDef.name.value);

      if (isOneOfInputObjectType(parentType)) {
        if (originalFieldNode.type.kind === Kind.NON_NULL_TYPE) {
          throw new Error(
            'Fields on an input object type can not be non-nullable. It seems like the schema was not validated.',
          );
        }
        const fieldParts: Array<string> = [];
        for (const fieldName of Object.keys(parentType.getFields())) {
          if (fieldName === node.name.value) {
            fieldParts.push(buildFieldDefinition(true));
            continue;
          }
          fieldParts.push(`${readonlyPrefix}${fieldName}?: never;`);
        }
        return comment + indent(`{ ${fieldParts.join(' ')} }`);
      }
    }

    return comment + indent(buildFieldDefinition());
  }

  EnumTypeDefinition(node: EnumTypeDefinitionNode): string | null {
    const enumName = node.name.value;

    const outputType = ((): Parameters<
      typeof convertSchemaEnumToDeclarationBlockString
    >[0]['outputType'] => {
      if (this.config.enumsAsTypes) {
        return 'string-literal';
      }

      if (this.config.numericEnums) {
        return 'native-numeric';
      }

      if (this.config.enumsAsConst) {
        return 'const';
      }

      return this.config.constEnums ? 'native-const' : 'native';
    })();

    return convertSchemaEnumToDeclarationBlockString({
      schema: this._schema,
      node,
      declarationBlockConfig: this._declarationBlockConfig,
      enumName,
      enumValues: this.config.enumValues,
      futureProofEnums: this.config.futureProofEnums,
      ignoreEnumValuesFromSchema: this.config.ignoreEnumValuesFromSchema,
      useTypeImports: this.config.useTypeImports,
      outputType,
      naming: {
        convert: this.config.convert,
        options: {
          typesPrefix: this.config.typesPrefix,
          typesSuffix: this.config.typesSuffix,
          useTypesPrefix: this.config.enumPrefix,
          useTypesSuffix: this.config.enumSuffix,
        },
      },
    });
  }

  protected getPunctuation(_declarationKind: DeclarationKind): string {
    return ';';
  }
}
