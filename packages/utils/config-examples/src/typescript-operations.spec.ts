import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';
import { mergeOutputs } from '@graphql-codegen/plugin-helpers';
import { plugin } from '@graphql-codegen/typescript-operations';
import { renderConfigExamples, type ConfigExample } from './utils/render.js';

/**
 * Generated output examples for every documented config option.
 * See agents/config-options.md for how to add or update an example.
 */

const examples: ConfigExample[] = [
  {
    option: 'arrayInputCoercion',
    schema: /* GraphQL */ `
      type Query {
        users(ids: [ID!]): [String!]
      }
    `,
    operation: /* GraphQL */ `
      query Users($ids: [ID!]) {
        users(ids: $ids)
      }
    `,
    variants: [{ arrayInputCoercion: true }, { arrayInputCoercion: false }],
  },
  {
    option: 'immutableTypes',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter): [String!]!
      }
      input UserFilter {
        names: [String!]
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter) {
        users(filter: $filter)
      }
    `,
    variants: [{ immutableTypes: false }, { immutableTypes: true }],
  },
  {
    option: 'flattenGeneratedTypes',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      fragment UserFields on User {
        name
      }

      query GetUser {
        user {
          id
          ...UserFields
        }
      }
    `,
    variants: [{ flattenGeneratedTypes: false }, { flattenGeneratedTypes: true }],
  },
  {
    option: 'flattenGeneratedTypesIncludeFragments',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      fragment UserFields on User {
        name
      }

      query GetUser {
        user {
          id
          ...UserFields
        }
      }
    `,
    variants: [
      { flattenGeneratedTypes: true, flattenGeneratedTypesIncludeFragments: false },
      { flattenGeneratedTypes: true, flattenGeneratedTypesIncludeFragments: true },
    ],
  },
  {
    option: 'noExport',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query Hello {
        hello
      }
    `,
    variants: [{ noExport: false }, { noExport: true }],
  },
  {
    option: 'disableDescriptions',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      "User role"
      enum Role {
        "Administrator"
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [{ disableDescriptions: false }, { disableDescriptions: true }],
  },
  {
    option: 'addOperationExport',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query Hello {
        hello
      }
    `,
    variants: [{ addOperationExport: false }, { addOperationExport: true }],
  },
  {
    option: 'maybeValue',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query Hello {
        hello
      }
    `,
    variants: [{ maybeValue: 'T | null' }, { maybeValue: 'T | null | undefined' }],
  },
  {
    option: 'inputMaybeValue',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter): [String!]
      }
      input UserFilter {
        name: String
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter) {
        users(filter: $filter)
      }
    `,
    variants: [
      { inputMaybeValue: 'T | null | undefined' },
      { inputMaybeValue: 'T | null' },
      {
        inputMaybeValue: 'T | null',
        avoidOptionals: { variableValue: true, inputValue: true },
      },
    ],
  },
  {
    option: 'allowUndefinedQueryVariables',
    schema: /* GraphQL */ `
      type Query {
        user(id: ID!): String
      }
    `,
    operation: /* GraphQL */ `
      query GetUser($id: ID!) {
        user(id: $id)
      }
    `,
    variants: [{ allowUndefinedQueryVariables: false }, { allowUndefinedQueryVariables: true }],
  },
  {
    option: 'nullability',
    note: 'Requires the `graphql-sock` peer dependency.',
    schema: /* GraphQL */ `
      directive @semanticNonNull(levels: [Int] = [0]) on FIELD_DEFINITION
      type Query {
        name: String @semanticNonNull
      }
    `,
    operation: /* GraphQL */ `
      query GetName {
        name
      }
    `,
    variants: [
      { nullability: { errorHandlingClient: false } },
      { nullability: { errorHandlingClient: true } },
    ],
  },
  {
    option: 'enumType',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [
      { enumType: 'string-literal' },
      { enumType: 'native' },
      { enumType: 'native-numeric' },
      { enumType: 'const' },
      { enumType: 'native-const' },
      { enumType: 'native-with-string-values' },
    ],
  },
  {
    option: 'enumValues',
    note: "Only the plain-string form `enumValues: './my-enums'` imports from the file. A per-enum path without `#` (`enumValues: { Role: './my-enums' }`) changes nothing.",
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [
      {},
      { enumType: 'native', enumValues: { Role: { ADMIN: 'admin', USER: 'user' } } },
      { enumValues: { Role: './my-enums#MyRole' } },
      { enumValues: './my-enums' },
      { enumValues: { Role: './my-enums' } },
    ],
  },

  {
    option: 'ignoreEnumValuesFromSchema',
    skip: 'its default is under discussion: https://github.com/dotansimha/graphql-code-generator/issues/11134',
  },
  {
    option: 'futureProofEnums',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [{ futureProofEnums: false }, { futureProofEnums: true }],
  },
  {
    option: 'avoidOptionals',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter, limit: Int = 10): [String!]
      }
      input UserFilter {
        name: String
        active: Boolean = true
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter, $limit: Int = 10) {
        users(filter: $filter, limit: $limit)
      }
    `,
    variants: [
      { avoidOptionals: false },
      { avoidOptionals: true },
      { avoidOptionals: { variableValue: true } },
      { avoidOptionals: { inputValue: true } },
      { avoidOptionals: { defaultValue: true } },
    ],
  },
  {
    option: 'skipTypeNameForRoot',
    note: 'Only has an effect when `__typename` is added automatically (here via `nonOptionalTypename`). A root `__typename` you select explicitly is always kept.',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query Hello {
        hello
      }
    `,
    variants: [
      { nonOptionalTypename: true, skipTypeNameForRoot: false },
      { nonOptionalTypename: true, skipTypeNameForRoot: true },
    ],
  },
  {
    option: 'nonOptionalTypename',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      query GetUser {
        user {
          id
        }
      }
    `,
    variants: [{ nonOptionalTypename: false }, { nonOptionalTypename: true }],
  },
  {
    option: 'globalNamespace',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query Hello {
        hello
      }
    `,
    variants: [{ globalNamespace: false }, { globalNamespace: true }],
  },
  {
    option: 'operationResultSuffix',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query Hello {
        hello
      }
    `,
    variants: [{ operationResultSuffix: '' }, { operationResultSuffix: 'Result' }],
  },
  {
    option: 'dedupeOperationSuffix',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query HelloQuery {
        hello
      }
    `,
    variants: [{ dedupeOperationSuffix: false }, { dedupeOperationSuffix: true }],
  },
  {
    option: 'omitOperationSuffix',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    operation: /* GraphQL */ `
      query Hello {
        hello
      }
    `,
    variants: [{ omitOperationSuffix: false }, { omitOperationSuffix: true }],
  },
  {
    option: 'exportFragmentSpreadSubTypes',
    schema: /* GraphQL */ `
      type Query {
        search: [SearchResult!]!
      }
      union SearchResult = User | Post
      type User {
        id: ID!
        name: String!
      }
      type Post {
        id: ID!
        title: String!
      }
    `,
    operation: /* GraphQL */ `
      fragment SearchResultFields on SearchResult {
        ... on User {
          name
        }
        ... on Post {
          title
        }
      }
    `,
    variants: [{ exportFragmentSpreadSubTypes: false }, { exportFragmentSpreadSubTypes: true }],
  },
  {
    option: 'experimentalFragmentVariables',
    note: 'A fragment that declares arguments (graphql v17 `experimentalFragmentArguments` parser option) gets a Variables type whether or not this option is set.',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      fragment UserFields on User {
        name
      }

      query GetUser {
        user {
          ...UserFields
        }
      }
    `,
    variants: [{ experimentalFragmentVariables: false }, { experimentalFragmentVariables: true }],
  },
  {
    option: 'mergeFragmentTypes',
    schema: /* GraphQL */ `
      type Query {
        search: [SearchResult!]!
      }
      union SearchResult = User | Post
      type User {
        id: ID!
        name: String!
      }
      type Post {
        id: ID!
        title: String!
      }
    `,
    operation: /* GraphQL */ `
      query Search {
        search {
          __typename
          ... on User {
            id
          }
          ... on Post {
            id
          }
        }
      }
    `,
    variants: [{ mergeFragmentTypes: false }, { mergeFragmentTypes: true }],
  },
  {
    option: 'namespacedImportName',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter): [String!]
      }
      input UserFilter {
        name: String
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter) {
        users(filter: $filter)
      }
    `,
    variants: [
      { importSchemaTypesFrom: './src/shared-types.ts', namespacedImportName: 'Types' },
      { importSchemaTypesFrom: './src/shared-types.ts', namespacedImportName: 'Schema' },
    ],
  },
  {
    option: 'customDirectives',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      fragment UserFields on User {
        name
      }

      query GetUser {
        user {
          id
          ...UserFields @unmask
        }
      }
    `,
    variants: [
      { inlineFragmentTypes: 'mask' },
      { inlineFragmentTypes: 'mask', customDirectives: { apolloUnmask: true } },
    ],
  },
  {
    option: 'generateOperationTypes',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter): [String!]
      }
      input UserFilter {
        name: String
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter) {
        users(filter: $filter)
      }
    `,
    variants: [{ generateOperationTypes: true }, { generateOperationTypes: false }],
  },
  {
    option: 'importSchemaTypesFrom',
    note: 'The path is relative to the current working directory; the output file here is `src/types.ts`.',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter): [String!]
      }
      input UserFilter {
        name: String
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter) {
        users(filter: $filter)
      }
    `,
    variants: [{}, { importSchemaTypesFrom: './src/shared-types.ts' }],
  },
  {
    option: 'extractAllFieldsToTypes',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        friends: [User!]!
      }
    `,
    operation: /* GraphQL */ `
      query GetUser {
        user {
          id
          friends {
            id
          }
        }
      }
    `,
    variants: [{ extractAllFieldsToTypes: false }, { extractAllFieldsToTypes: true }],
  },
  {
    option: 'extractAllFieldsToTypesCompact',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        friends: [User!]!
      }
    `,
    operation: /* GraphQL */ `
      query GetUser {
        user {
          id
          friends {
            id
          }
        }
      }
    `,
    variants: [
      { extractAllFieldsToTypes: true, extractAllFieldsToTypesCompact: false },
      { extractAllFieldsToTypes: true, extractAllFieldsToTypesCompact: true },
    ],
  },
  {
    option: 'declarationKind',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter): [String!]
      }
      input UserFilter {
        name: String
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter) {
        users(filter: $filter)
      }
    `,
    variants: [
      { declarationKind: 'type' },
      { declarationKind: 'interface' },
      { declarationKind: { input: 'interface', result: 'type' } },
    ],
  },
  {
    option: 'strictScalars',
    schema: /* GraphQL */ `
      scalar DateTime
      type Query {
        now: DateTime
      }
    `,
    operation: /* GraphQL */ `
      query Now {
        now
      }
    `,
    variants: [
      { strictScalars: false },
      { strictScalars: true },
      { strictScalars: true, scalars: { DateTime: 'string' } },
    ],
  },
  {
    option: 'defaultScalarType',
    schema: /* GraphQL */ `
      scalar DateTime
      type Query {
        now: DateTime
      }
    `,
    operation: /* GraphQL */ `
      query Now {
        now
      }
    `,
    variants: [{ defaultScalarType: 'unknown' }, { defaultScalarType: 'string' }],
  },
  {
    option: 'scalars',
    schema: /* GraphQL */ `
      scalar DateTime
      type Query {
        events(after: DateTime): [DateTime!]
      }
    `,
    operation: /* GraphQL */ `
      query Events($after: DateTime) {
        events(after: $after)
      }
    `,
    variants: [
      {},
      { scalars: { DateTime: 'Date' } },
      { scalars: { DateTime: { input: 'string', output: 'Date' } } },
      { scalars: { DateTime: './scalars#DateTimeValue' } },
    ],
  },
  {
    option: 'namingConvention',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [
      { enumType: 'native', namingConvention: 'change-case-all#pascalCase' },
      { enumType: 'native', namingConvention: 'change-case-all#lowerCase' },
      { enumType: 'native', namingConvention: { enumValues: 'keep' } },
    ],
  },
  {
    option: 'typesPrefix',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [{ typesPrefix: '' }, { typesPrefix: 'I' }],
  },
  {
    option: 'typesSuffix',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [{ typesSuffix: '' }, { typesSuffix: 'Type' }],
  },
  {
    option: 'enumPrefix',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [
      { enumType: 'native', typesPrefix: 'I', enumPrefix: true },
      { enumType: 'native', typesPrefix: 'I', enumPrefix: false },
    ],
  },
  {
    option: 'enumSuffix',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [
      { enumType: 'native', typesSuffix: 'Type', enumSuffix: true },
      { enumType: 'native', typesSuffix: 'Type', enumSuffix: false },
    ],
  },
  {
    option: 'useTypeImports',
    note: 'The import of the `importSchemaTypesFrom` file is always `import type`. This option affects imports of external enums and scalars.',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    operation: /* GraphQL */ `
      query GetRole {
        role
      }
    `,
    variants: [
      { enumValues: { Role: './my-enums#MyRole' }, useTypeImports: false },
      { enumValues: { Role: './my-enums#MyRole' }, useTypeImports: true },
    ],
  },
  {
    option: 'inlineFragmentTypes',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      fragment UserFields on User {
        name
      }

      query GetUser {
        user {
          id
          ...UserFields
        }
      }
    `,
    variants: [
      { inlineFragmentTypes: 'inline' },
      { inlineFragmentTypes: 'combine' },
      { inlineFragmentTypes: 'mask' },
    ],
  },
  {
    option: 'importExtension',
    schema: /* GraphQL */ `
      type Query {
        users(filter: UserFilter): [String!]
      }
      input UserFilter {
        name: String
      }
    `,
    operation: /* GraphQL */ `
      query Users($filter: UserFilter) {
        users(filter: $filter)
      }
    `,
    variants: [
      { importSchemaTypesFrom: './src/shared-types', importExtension: '' },
      { importSchemaTypesFrom: './src/shared-types', importExtension: '.js' },
    ],
  },
  {
    option: 'printFieldsOnNewLines',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      query GetUser {
        user {
          id
          name
        }
      }
    `,
    variants: [{ printFieldsOnNewLines: false }, { printFieldsOnNewLines: true }],
  },
  {
    option: 'includeExternalFragments',
    note: 'This option has no effect in `typescript-operations`: fragments passed in through `externalFragments` (e.g. by a preset) are resolved into the operation types whether it is set or not.',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        name: String!
      }
    `,
    operation: /* GraphQL */ `
      fragment UserFields on User {
        name
      }

      query GetUser {
        user {
          id
          ...UserFields
        }
      }
    `,
    variants: [{ includeExternalFragments: false }, { includeExternalFragments: true }],
  },
];

describe('typescript-operations config examples', () => {
  it('has an example for every documented option', () => {
    // website/config.schema.json is what the docs show; CI's Config Docs Check keeps it in sync with config.ts.
    const configSchema = JSON.parse(
      readFileSync(new URL('../../../../website/config.schema.json', import.meta.url), 'utf8'),
    );
    const documentedOptions = Object.keys(
      configSchema.definitions.TypeScriptDocumentsPluginConfig.properties,
    );
    const exampleOptions = new Set(examples.map(example => example.option));

    expect(
      documentedOptions.filter(option => !exampleOptions.has(option)),
      'Options without an example. Add one: see agents/config-options.md',
    ).toEqual([]);
    expect(
      [...exampleOptions].filter(option => !documentedOptions.includes(option)),
      'Examples for options that are not documented',
    ).toEqual([]);
  });

  it('matches the documented examples', async () => {
    const byOption = await renderConfigExamples({
      examples,
      generate: async ({ schema, document, config }) =>
        mergeOutputs([
          await plugin(schema, [{ document, location: 'doc.graphql' }], config, {
            outputFile: 'src/types.ts',
          }),
        ]),
    });

    // Read by website/scripts/generate-config-schema.ts and added to each option's `exampleMarkdown`.
    // Formatted with the repo's Prettier config, code blocks included, so the files pass `prettier:check`.
    for (const [option, markdown] of Object.entries(byOption)) {
      const file = fileURLToPath(
        new URL(`./__examples__/typescript-operations/${option}.md`, import.meta.url),
      );
      const prettierConfig = await prettier.resolveConfig(file);
      await expect(
        await prettier.format(markdown, { ...prettierConfig, filepath: file }),
      ).toMatchFileSnapshot(file);
    }
    // File snapshots are never deleted, so an example removed from this spec would leave its file behind.
    expect(
      readdirSync(new URL('./__examples__/typescript-operations', import.meta.url)).filter(
        file => !(file.replace(/\.md$/, '') in byOption),
      ),
      'Generated files with no example in this spec: delete them',
    ).toEqual([]);
  });
});
