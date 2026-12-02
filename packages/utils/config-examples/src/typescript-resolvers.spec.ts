import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';
import { mergeOutputs } from '@graphql-codegen/plugin-helpers';
import { plugin } from '@graphql-codegen/typescript-resolvers';
import { renderConfigExamples, type ConfigExample } from './utils/render.js';

/**
 * Generated output examples for every documented config option.
 * See agents/config-options.md for how to add or update an example.
 *
 * The plugin only reads the schema, so the examples have no `operation` and run `typescript-resolvers`
 * alone: the output is the resolvers code, without the `typescript` plugin's schema types.
 */

const examples: ConfigExample[] = [
  {
    option: 'useIndexSignature',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{ useIndexSignature: false }, { useIndexSignature: true }],
  },
  {
    option: 'noSchemaStitching',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{ noSchemaStitching: true }, { noSchemaStitching: false }],
  },
  {
    option: 'wrapFieldDefinitions',
    skip: 'No effect on the output: with `federation: true`, `true` and `false` generate identical resolvers (verified). `FieldWrapper` is declared by the `typescript` plugin, which these examples do not run.',
  },
  {
    option: 'customResolveInfo',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{}, { customResolveInfo: './my-types#MyResolveInfo' }],
  },
  {
    option: 'customResolverFn',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{}, { customResolverFn: './my-types#MyResolveFn' }],
  },
  {
    option: 'directiveResolverMappings',
    schema: /* GraphQL */ `
      directive @authenticated on FIELD_DEFINITION
      type Query {
        me: String @authenticated
        hello: String
      }
    `,
    variants: [
      { customResolverFn: '../resolver-types.ts#UnauthenticatedResolver' },
      {
        customResolverFn: '../resolver-types.ts#UnauthenticatedResolver',
        directiveResolverMappings: { authenticated: '../resolvers-types.ts#AuthenticatedResolver' },
      },
    ],
  },
  {
    option: 'allowParentTypeOverride',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [{ allowParentTypeOverride: false }, { allowParentTypeOverride: true }],
  },
  {
    option: 'optionalInfoArgument',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{ optionalInfoArgument: false }, { optionalInfoArgument: true }],
  },
  {
    option: 'makeResolverTypeCallable',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{ makeResolverTypeCallable: false }, { makeResolverTypeCallable: true }],
  },
  {
    option: 'addUnderscoreToArgsType',
    schema: /* GraphQL */ `
      type Query {
        user(id: ID!): String
      }
    `,
    variants: [{ addUnderscoreToArgsType: false }, { addUnderscoreToArgsType: true }],
  },
  {
    option: 'contextType',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{}, { contextType: './my-types#MyContext' }],
  },
  {
    option: 'fieldContextTypes',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
        email: String
      }
    `,
    variants: [{}, { fieldContextTypes: ['User.email#./my-types#EmailContext'] }],
  },
  {
    option: 'rootValueType',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{}, { rootValueType: './my-types#MyRootValue' }],
  },
  {
    option: 'directiveContextTypes',
    schema: /* GraphQL */ `
      directive @auth on FIELD_DEFINITION
      type Query {
        me: String @auth
        hello: String
      }
    `,
    variants: [{}, { directiveContextTypes: ['auth#./my-types#WithAuth'] }],
  },
  {
    option: 'mapperTypeSuffix',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [
      { mappers: { User: './my-models#User' } },
      { mappers: { User: './my-models#User' }, mapperTypeSuffix: 'Model' },
    ],
  },
  {
    option: 'mappers',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [{}, { mappers: { User: './my-models#UserDbObject' } }],
  },
  {
    option: 'defaultMapper',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [{}, { defaultMapper: 'any' }, { defaultMapper: './my-models#Model<{T}>' }],
  },
  {
    option: 'avoidOptionals',
    schema: /* GraphQL */ `
      type Query {
        user(id: ID!): User
      }
      type User {
        id: ID!
        name: String
      }
    `,
    variants: [
      { avoidOptionals: false },
      { avoidOptionals: true },
      { avoidOptionals: { field: true, inputValue: true, object: true, resolvers: true } },
    ],
  },
  {
    option: 'showUnusedMappers',
    skip: 'Only logs a warning about unused mappers during codegen; the generated resolvers are identical for `true` and `false`.',
  },
  {
    option: 'enumValues',
    schema: /* GraphQL */ `
      type Query {
        role: Role
      }
      enum Role {
        ADMIN
        USER
      }
    `,
    variants: [
      {},
      { enumValues: { Role: './my-enums#Role' } },
      { enumValues: { Role: { ADMIN: 'admin', USER: 'user' } } },
    ],
  },
  {
    option: 'resolverTypeWrapperSignature',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [
      { resolverTypeWrapperSignature: 'Promise<T> | T' },
      { resolverTypeWrapperSignature: 'Promise<T>' },
    ],
  },
  {
    option: 'federation',
    schema: /* GraphQL */ `
      directive @key(fields: String!) on OBJECT
      type Query {
        user: User
      }
      type User @key(fields: "id") {
        id: ID!
      }
    `,
    variants: [{ federation: false }, { federation: true }],
  },
  {
    option: 'customDirectives',
    schema: /* GraphQL */ `
      directive @semanticNonNull(levels: [Int] = [0]) on FIELD_DEFINITION
      type Query {
        hello: String @semanticNonNull
      }
    `,
    variants: [{}, { customDirectives: { semanticNonNull: true } }],
  },
  {
    option: 'optionalResolveType',
    schema: /* GraphQL */ `
      type Query {
        node: Node
      }
      interface Node {
        id: ID!
      }
      type User implements Node {
        id: ID!
      }
    `,
    variants: [{ optionalResolveType: false }, { optionalResolveType: true }],
  },
  {
    option: 'immutableTypes',
    schema: /* GraphQL */ `
      type Query {
        users: [User!]!
      }
      type User {
        id: ID!
      }
    `,
    variants: [{ immutableTypes: false }, { immutableTypes: true }],
  },
  {
    option: 'namespacedImportName',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [{ namespacedImportName: '' }, { namespacedImportName: 'Types' }],
  },
  {
    option: 'resolverTypeSuffix',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{ resolverTypeSuffix: 'Resolvers' }, { resolverTypeSuffix: 'Resolver' }],
  },
  {
    option: 'allResolversTypeName',
    schema: /* GraphQL */ `
      type Query {
        hello: String
      }
    `,
    variants: [{ allResolversTypeName: 'Resolvers' }, { allResolversTypeName: 'AllResolvers' }],
  },
  {
    option: 'internalResolversPrefix',
    schema: /* GraphQL */ `
      type Query {
        node: Node
      }
      interface Node {
        id: ID!
      }
      type User implements Node {
        id: ID!
      }
    `,
    variants: [{ internalResolversPrefix: '__' }, { internalResolversPrefix: '' }],
  },
  {
    option: 'resolversNonOptionalTypename',
    schema: /* GraphQL */ `
      type Query {
        search: SearchResult
        node: Node
      }
      interface Node {
        id: ID!
      }
      union SearchResult = User | Post
      type User implements Node {
        id: ID!
      }
      type Post {
        id: ID!
      }
    `,
    variants: [
      { resolversNonOptionalTypename: false },
      { resolversNonOptionalTypename: true },
      { resolversNonOptionalTypename: { interfaceImplementingType: true } },
    ],
  },
  {
    option: 'avoidCheckingAbstractTypesRecursively',
    schema: /* GraphQL */ `
      type Query {
        post: Post
      }
      type Post {
        author: Author
      }
      type Author {
        favorite: Favorite
      }
      union Favorite = Book | Movie
      type Book {
        title: String
      }
      type Movie {
        title: String
      }
    `,
    variants: [
      { avoidCheckingAbstractTypesRecursively: false },
      { avoidCheckingAbstractTypesRecursively: true },
    ],
  },
  {
    option: 'addInterfaceFieldResolverTypes',
    schema: /* GraphQL */ `
      type Query {
        node: Node
      }
      interface Node {
        id: ID!
      }
      type User implements Node {
        id: ID!
      }
    `,
    variants: [{ addInterfaceFieldResolverTypes: false }, { addInterfaceFieldResolverTypes: true }],
  },
  {
    option: 'strictScalars',
    schema: /* GraphQL */ `
      scalar DateTime
      type Query {
        now: DateTime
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
    skip: 'Scalar types come from the `Scalars` type of the `typescript` plugin, which these examples do not run; the resolvers output only references the `Scalars` type and is identical for any value.',
  },
  {
    option: 'scalars',
    schema: /* GraphQL */ `
      scalar DateTime
      type Query {
        now: DateTime
      }
    `,
    note: 'typescript-resolvers does not generate the scalar types (the `typescript` plugin does), so `strictScalars: true` is used to show the option: it throws for a scalar that is not listed in `scalars`.',
    variants: [
      { strictScalars: true },
      { strictScalars: true, scalars: { DateTime: 'Date' } },
      { strictScalars: true, scalars: { DateTime: { input: 'Date | string', output: 'Date' } } },
    ],
  },
  {
    option: 'namingConvention',
    schema: /* GraphQL */ `
      type Query {
        user: user_account
      }
      type user_account {
        id: ID!
      }
    `,
    variants: [
      { namingConvention: 'change-case-all#pascalCase' },
      { namingConvention: 'keep' },
      { namingConvention: { typeNames: 'change-case-all#lowerCase' } },
    ],
  },
  {
    option: 'typesPrefix',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [{ typesPrefix: '' }, { typesPrefix: 'I' }],
  },
  {
    option: 'typesSuffix',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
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
      }
    `,
    variants: [
      { typesPrefix: 'I', enumPrefix: true },
      { typesPrefix: 'I', enumPrefix: false },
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
      }
    `,
    variants: [
      { typesSuffix: 'Type', enumSuffix: true },
      { typesSuffix: 'Type', enumSuffix: false },
    ],
  },
  {
    option: 'useTypeImports',
    schema: /* GraphQL */ `
      type Query {
        user: User
      }
      type User {
        id: ID!
      }
    `,
    variants: [
      { useTypeImports: false, contextType: './my-types#MyContext' },
      { useTypeImports: true, contextType: './my-types#MyContext' },
    ],
  },
  {
    option: 'inlineFragmentTypes',
    skip: 'Only applies to operation and fragment types; typescript-resolvers reads no documents, so its output is identical for every value.',
  },
  {
    option: 'importExtension',
    skip: 'typescript-resolvers does not apply it to its own imports (mappers, `contextType`, `customResolveInfo`): the output is identical with and without it.',
  },
  {
    option: 'printFieldsOnNewLines',
    skip: 'Only applies to operation and fragment types; typescript-resolvers reads no documents, so its output is identical for every value.',
  },
  {
    option: 'includeExternalFragments',
    skip: 'Only applies to operation and fragment types; typescript-resolvers reads no documents, so its output is identical for every value.',
  },
];

describe('typescript-resolvers config examples', () => {
  it('has an example for every documented option', () => {
    // website/config.schema.json is what the docs show; CI's Config Docs Check keeps it in sync with config.ts.
    const configSchema = JSON.parse(
      readFileSync(new URL('../../../../website/config.schema.json', import.meta.url), 'utf8'),
    );
    const documentedOptions = Object.keys(
      configSchema.definitions.TypeScriptResolversPluginConfig.properties,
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
      generate: async ({ schema, config }) =>
        mergeOutputs([await plugin(schema, [], config, { outputFile: 'src/types.ts' })]),
    });

    // Read by website/scripts/generate-config-schema.ts and added to each option's `exampleMarkdown`.
    // Formatted with the repo's Prettier config, code blocks included, so the files pass `prettier:check`.
    for (const [option, markdown] of Object.entries(byOption)) {
      const file = fileURLToPath(
        new URL(`./__examples__/typescript-resolvers/${option}.md`, import.meta.url),
      );
      const prettierConfig = await prettier.resolveConfig(file);
      await expect(
        await prettier.format(markdown, { ...prettierConfig, filepath: file }),
      ).toMatchFileSnapshot(file);
    }
    // File snapshots are never deleted, so an example removed from this spec would leave its file behind.
    expect(
      readdirSync(new URL('./__examples__/typescript-resolvers', import.meta.url)).filter(
        file => !(file.replace(/\.md$/, '') in byOption),
      ),
      'Generated files with no example in this spec: delete them',
    ).toEqual([]);
  });
});
