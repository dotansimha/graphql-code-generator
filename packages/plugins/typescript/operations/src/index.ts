import {
  concatAST,
  GraphQLSchema,
  parse,
  printIntrospectionSchema,
  type DocumentNode,
} from 'graphql';
import {
  oldVisit,
  type OldVisitDocumentResult,
  type PluginFunction,
  type Types,
} from '@graphql-codegen/plugin-helpers';
import { transformSchemaAST } from '@graphql-codegen/schema-ast';
import { optimizeOperations } from '@graphql-codegen/visitor-plugin-common';
import { TypeScriptDocumentsPluginConfig } from './config.js';
import { TypeScriptDocumentsVisitor } from './visitor.js';

export const plugin: PluginFunction<
  TypeScriptDocumentsPluginConfig,
  Types.ComplexPluginOutput & { content: string }
> = async (inputSchema, rawDocuments, config, { outputFile = '' } = {}) => {
  const schema = config.nullability?.errorHandlingClient
    ? await semanticToStrict(inputSchema)
    : inputSchema;

  const documents = config.flattenGeneratedTypes
    ? optimizeOperations(schema, rawDocuments, {
        includeFragments: config.flattenGeneratedTypesIncludeFragments,
      })
    : rawDocuments;

  const parsedDocuments = documents.reduce<{
    all: {
      documentFiles: Types.DocumentFile[];
      documentNodes: DocumentNode[];
    };
    standard: {
      documentFiles: Types.DocumentFile[];
      documentNodes: DocumentNode[];
    };
  }>(
    (prev, document) => {
      if (!document.document) {
        return prev;
      }

      prev.all.documentFiles.push(document);
      prev.all.documentNodes.push(document.document);

      // `!document.type` case could happen in a few scenarios:
      // - the plugin is programmatically triggered
      // - in existing tests
      if (!document.type || document.type === 'standard') {
        prev.standard.documentFiles.push(document);
        prev.standard.documentNodes.push(document.document);
      }

      return prev;
    },
    {
      all: { documentFiles: [], documentNodes: [] },
      standard: { documentFiles: [], documentNodes: [] },
    },
  );

  // For Fragment types to resolve correctly, we must get read all docs (`standard` and `external`)
  // Fragment types are usually (but not always) in `external` files in certain setup, like a monorepo.
  const allDocumentsAST = concatAST(parsedDocuments.all.documentNodes);

  // We only visit `standard` documents to generate types.
  // `external` documents are included as references for typechecking and completeness i.e. only used for reading purposes, no writing.
  const documentsToVisitAST = concatAST(parsedDocuments.standard.documentNodes);

  const visitor = new TypeScriptDocumentsVisitor(
    schema,
    config,
    allDocumentsAST,
    documentsToVisitAST,
    outputFile,
  );
  const operationsResult = oldVisit(documentsToVisitAST, {
    leave: visitor,
  });

  // FIXME(strict=true) this is the existing logic, casting to avoid runtime differences
  const operationsDefinitions: string[] = operationsResult.definitions as string[];
  if (config.addOperationExport) {
    for (const d of allDocumentsAST.definitions) {
      if ('name' in d && d.name) {
        operationsDefinitions.push(
          `export declare const ${d.name.value}: import("graphql").DocumentNode;`,
        );
      }
    }
  }

  // #region generateSchemaTypes
  // When Input and Enum appear in Result selection sets, we need to
  // generate those types so they can be referred to correctly
  //
  // Note: we don't run visitor on the schema when i.e. `!config.importSchemaTypesFrom`
  // because the schema types are supposedly already generated elsewhere.
  // In such cases, running the visitor on the schema will do unncessary work
  let schemaTypesDefinitions: string[] = [];
  if (!config.importSchemaTypesFrom) {
    const schemaTypes = oldVisit(transformSchemaAST(schema, config).ast, { leave: visitor });
    schemaTypesDefinitions = findTransformedDefinitions(schemaTypes);
  }

  // #endregion

  // #region generateIntrospectionTypesDefinitions
  // It is possible for queries to refer to enums in introspection:
  // - `__TypeKind`
  // - `__DirectiveOperation`
  //
  // In such cases, we need to generate the used introspection types
  // so the Result types can refer to them correctly (similar to how we do schema types)
  let introspectionTypesDefinitions: string[] = [];
  if (visitor.shouldVisitIntrospectionTypes()) {
    const introspectionTypes = oldVisit(parse(printIntrospectionSchema(schema)), {
      leave: visitor,
    });
    introspectionTypesDefinitions = findTransformedDefinitions(introspectionTypes);
  }
  // #endregion

  let content = [
    ...schemaTypesDefinitions,
    ...introspectionTypesDefinitions,
    ...operationsDefinitions,
  ].join('\n');

  if (config.globalNamespace) {
    content = `
    declare global {
      ${content}
    }`;
  }

  const imports = [
    ...visitor.getImports(),
    ...visitor.getExternalSchemaTypeImports(),
    ...visitor.getEnumsImports(),
    ...visitor.getScalarsImports(),
  ];
  const others = [
    ...visitor.getGlobalDeclarations(visitor.config.noExport),
    visitor.getExactUtilityType(),
    visitor.getIncrementalUtilityType(),
  ];

  // Only imports go in `prepend`. Core sorts the `prepend` values of all plugins together and puts
  // any value that starts with a comment first, so the utility types (which start with a JSDoc
  // comment) would end up above the imports. Starting `content` with them keeps them after all
  // imports, and outside `declare global`.
  return {
    prepend: imports,
    content: [...others, content].filter(Boolean).join('\n'),
  };
};

export { TypeScriptDocumentsVisitor, type TypeScriptDocumentsPluginConfig };

const semanticToStrict = async (schema: GraphQLSchema): Promise<GraphQLSchema> => {
  try {
    const sock = await import('graphql-sock');
    return sock.semanticToStrict(schema);
  } catch {
    throw new Error(
      "To use the `nullability.errorHandlingClient` option, you must install the 'graphql-sock' package.",
    );
  }
};

// IMPORTANT: when a visitor leaves a node with no transformation logic,
// It will leave the node as an object.
//
// This helper function filters in nodes that have been turned into strings, i.e. they have been transformed
// This way, we do not have to explicitly declare a method for every node type to convert them to null
const findTransformedDefinitions = (visitedResult: OldVisitDocumentResult): string[] => {
  return visitedResult.definitions.filter((def): def is string => typeof def === 'string');
};
