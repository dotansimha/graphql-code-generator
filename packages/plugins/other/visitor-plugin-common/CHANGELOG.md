# @graphql-codegen/visitor-plugin-common

## 8.0.7

### Patch Changes

- [#11182](https://github.com/dotansimha/graphql-code-generator/pull/11182)
  [`caa201f`](https://github.com/dotansimha/graphql-code-generator/commit/caa201f5aee03ec75efe01aa2ab2d2ef2bd1171c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - fix(docs): correct typo from
  'typescript-resolver' to 'typescript-resolvers'

## 8.0.6

### Patch Changes

- [#11176](https://github.com/dotansimha/graphql-code-generator/pull/11176)
  [`516b42a`](https://github.com/dotansimha/graphql-code-generator/commit/516b42ab9b4f2c00aefef4171e37e7be3daac3e3)
  Thanks [@Mikeyp170](https://github.com/Mikeyp170)! - Use the description of the field, instead of
  the description of its parent type, as the comment of the generated `*Args` types

## 8.0.5

### Patch Changes

- [#11145](https://github.com/dotansimha/graphql-code-generator/pull/11145)
  [`c4a2140`](https://github.com/dotansimha/graphql-code-generator/commit/c4a214041d0b7528b18ac2cba93f412492b83b56)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Re-export enums mapped via `enumValues` to a
  file with `export type` when `useTypeImports` is enabled, fixing TS1205 under `isolatedModules`

## 8.0.4

### Patch Changes

- [#11140](https://github.com/dotansimha/graphql-code-generator/pull/11140)
  [`e04058d`](https://github.com/dotansimha/graphql-code-generator/commit/e04058d8d3ceb39f59bff1a6b5265986e004d126)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Deduplicate identical union members in
  generated selection types. This stops output from growing exponentially with nested
  interface/union selections in the default mode
  ([#9010](https://github.com/dotansimha/graphql-code-generator/issues/9010)).

## 8.0.3

### Patch Changes

- [#11111](https://github.com/dotansimha/graphql-code-generator/pull/11111)
  [`46d9d09`](https://github.com/dotansimha/graphql-code-generator/commit/46d9d0953e35747cbbbf48e7a23682c36f00b44c)
  Thanks [@RClaudiuM](https://github.com/RClaudiuM)! - Fix `@skip`/`@include` handling of
  `__typename` and of inline fragments on interfaces
  - `__typename` selected only with `@skip` or `@include` (on the field or on an enclosing inline
    fragment) is now optional, unless `nonOptionalTypename` is set
  - Fields of a conditional inline fragment on an interface-typed field, or of a conditional
    fragment typed with an interface, are kept as optional fields instead of being dropped

## 8.0.2

### Patch Changes

- [#11116](https://github.com/dotansimha/graphql-code-generator/pull/11116)
  [`68c5f20`](https://github.com/dotansimha/graphql-code-generator/commit/68c5f2027893408377d6cd7509b3a5f6431a9990)
  Thanks [@mohsinaliwork686-rgb](https://github.com/mohsinaliwork686-rgb)! - Use the generated enum,
  instead of `null`, in `ResolversTypes` for an enum that `enumValues` maps with an object

## 8.0.1

### Patch Changes

- [#11099](https://github.com/dotansimha/graphql-code-generator/pull/11099)
  [`6138e3f`](https://github.com/dotansimha/graphql-code-generator/commit/6138e3f18b9f8d25032e96ea943823c2ee6dc2c5)
  Thanks [@ewerton336](https://github.com/ewerton336)! - Fix `typesPrefix` being applied to enum
  keys when generating enums as `const` (`enumsAsConst: true` or `enumType: 'const'`)

## 8.0.0

### Major Changes

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: GraphQL 14 and 15 are no
  longer supported. The `graphql` peer dependency is now `^16.0.0 || ^17.0.0`, so upgrade `graphql`
  to version 16 or 17 before updating to this version.

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Node.js versions below
  22.18.0 are no longer supported. Upgrade to Node.js 22.18.0 or later before updating to this
  version.

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Remove the deprecated
  `emitLegacyCommonJSImports` config option and the `--emit-legacy-common-js-imports` CLI flag

  Use `importExtension` (or `--import-extension`) to set the extension appended to relative imports.
  When `importExtension` is not set, no extension is appended.

  `@graphql-codegen/plugin-helpers` no longer exports `normalizeImportExtension`. Use
  `importExtension ?? ''` instead.

  Migration:

  ```diff
   const config: CodegenConfig = {
  -  emitLegacyCommonJSImports: false,
  +  importExtension: '.js',
   };
  ```

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: `@graphql-tools/*`
  dependencies are updated to their latest majors, which require Node.js 22.18.0 or later and
  GraphQL 16 or 17. If you import `@graphql-tools/*` packages in your own code, update them to the
  same majors to avoid duplicate installs. `@graphql-tools/code-file-loader@9` now extracts
  `#graphql`-marked template literals by default, so code files that contain such templates can
  produce newly found documents; check your generated output after upgrading. To keep the previous
  behavior, set `pluckConfig: { gqlHashComment: '' }`.

### Minor Changes

- [#11103](https://github.com/dotansimha/graphql-code-generator/pull/11103)
  [`409ffbf`](https://github.com/dotansimha/graphql-code-generator/commit/409ffbfda5c56d6f46f0e0a4045c547714df2264)
  Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add support for graphql v17 fragment
  arguments (`experimentalFragmentArguments`).

  To use fragment arguments, set the parser option in the root `config`:

  ```ts
  const config: CodegenConfig = {
    config: { experimentalFragmentArguments: true }
    // ...
  }
  ```

### Patch Changes

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/optimize@^3.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/optimize/v/3.0.0)
    (from `^2.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/relay-operation-optimizer@^8.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/relay-operation-optimizer/v/8.0.2)
    (from `^7.1.12`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^13.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/13.0.2)
    (from `^12.0.3`, in `dependencies`)
  - Updated dependency
    [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from
    `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0`,
    in `peerDependencies`)

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/optimize@^3.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/optimize/v/3.0.0)
    (from `^2.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/relay-operation-optimizer@^8.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/relay-operation-optimizer/v/8.0.2)
    (from `^7.1.12`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^13.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/13.0.2)
    (from `^12.0.3`, in `dependencies`)
  - Updated dependency
    [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from
    `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0`,
    in `peerDependencies`)
- Updated dependencies
  [[`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)]:
  - @graphql-codegen/plugin-helpers@8.0.0

## 7.5.0

### Minor Changes

- [#11062](https://github.com/dotansimha/graphql-code-generator/pull/11062)
  [`48ebd5d`](https://github.com/dotansimha/graphql-code-generator/commit/48ebd5d96fcbc7b7b9b990f98bc571d4dc37f278)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `enumType: 'native-with-string-values'`.
  Enums are declared as native enums, and operation variables and input object fields accept either
  the enum member or its string value (``E | `${E}` ``).

## 7.4.0

### Minor Changes

- [#11060](https://github.com/dotansimha/graphql-code-generator/pull/11060)
  [`e2b3249`](https://github.com/dotansimha/graphql-code-generator/commit/e2b32491deba75e8aed34531b94814118a86d987)
  Thanks [@santialbo](https://github.com/santialbo)! - Add the
  `inlineReferencedFragmentsInFragmentDocuments` option. With `documentMode: graphQLTag`, each
  fragment document then includes the fragments that it spreads, so you can use it on its own. The
  default is `false`, and operation documents do not change.

  Refs [#11040](https://github.com/dotansimha/graphql-code-generator/issues/11040)

## 7.3.0

### Minor Changes

- [#11011](https://github.com/dotansimha/graphql-code-generator/pull/11011)
  [`b3fbb13`](https://github.com/dotansimha/graphql-code-generator/commit/b3fbb13203d4f7683027ba871e13eb5e9cbc6a93)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `documentMode: 'plainString'`. Documents
  are generated as plain template strings with fragments embedded, instead of `TypedDocumentString`
  instances. No class, import or type cast is generated, so each document is typed as `string`.

## 7.2.10

### Patch Changes

- [#10985](https://github.com/dotansimha/graphql-code-generator/pull/10985)
  [`d8aa07f`](https://github.com/dotansimha/graphql-code-generator/commit/d8aa07fed45a2787f46da30a7ffb52651b32dc67)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Build with `strict: true`, which changes
  these emitted type declarations:
  - `@graphql-codegen/cli`: `mkdirp` returns `Promise<string | undefined>`, and the `require` (`-r`)
    CLI option's `default` is typed `never[]` instead of `any[]`.
  - `@graphql-codegen/visitor-plugin-common`: `BaseResolversVisitor` and `BaseTypesVisitor`
    `SchemaDefinition()`/`SchemaExtension()` return `null` instead of `any`.
  - `@graphql-codegen/visitor-plugin-common`: `BaseSelectionSetProcessor.typeCache` is keyed by
    `Location | undefined`.
  - `@graphql-codegen/visitor-plugin-common`: `SelectionSetToObject.buildSelectionSet` returns
    `typeInfo` as `{ name: string; type: string } | null`.
  - `@graphql-codegen/visitor-plugin-common`: `getPossibleTypes` accepts `null` as the type, which
    graphql 15's `schema.getType()` can return.
  - `@graphql-codegen/visitor-plugin-common`: `removeDescription` returns nodes with
    `description: undefined` instead of `any`.
  - `@graphql-codegen/typescript`: `TsIntrospectionVisitor`'s constructor takes `pluginConfig` as
    `TypeScriptPluginConfig | undefined`, `DirectiveDefinition()` returns `null` and
    `ObjectTypeDefinition()` returns `string | null`.
  - `@graphql-codegen/client-preset`: the babel preset accepts `options` as
    `ClientBabelPresetOptions | null | undefined`.
  - `@graphql-codegen/testing`: `mockGraphQLServer` returns `nock.Scope | null`.
  - `@graphql-codegen/graphql-modules-preset`: a schema without `extensions` (graphql 15) throws the
    "requires to use GraphQL SDL" error instead of a `TypeError`.

  Generated output is unchanged.

- [#11039](https://github.com/dotansimha/graphql-code-generator/pull/11039)
  [`5078faf`](https://github.com/dotansimha/graphql-code-generator/commit/5078faf7ba4cef1c7164ce0b9d6fc01af56a5497)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `visitor-plugin-common`
  (`utils`, `imports`, `naming`, `mappers`, `types`, `variables-to-object`,
  `convert-schema-enum-to-declaration-block-string`, `selection-set-processor/base` and
  `optimize-operations`) under `strict: true`:
  - `transformComment` accepts `undefined` and `null`, which it already handles by returning an
    empty string.
  - `block` declares its param as `string[] | null | undefined`, which it already handles by
    returning an empty string.
  - `DeclarationBlock`'s fields are typed as `string | null` (`_name` as
    `string | NameNode | null`), and `withBlock` accepts `null`, which renders the same as no block.
  - `DeclarationBlock` falls back to returning the block unchanged when `blockTransformer` is passed
    as `undefined`, instead of throwing.
  - `buildScalars` accepts an `undefined` scalars mapping, which it already handles by using only
    the defaults and the schema.
  - `buildTypeImport` accepts a nullish `identifier` and `source`, and throws a descriptive error
    when either is missing.
  - `ParsedEnumValuesMap`'s `mappedValues`, `sourceIdentifier`, `sourceFile` and `importIdentifier`
    accept `null`, which `parseEnumValues` already emits.
  - `transformMappers` defaults `rawMappers` to `{}`.
  - `OperationVariablesToObject.getName`, `OperationVariablesToObject.transform` and
    `BaseSelectionSetProcessor.buildSelectionSetFromStrings` may return `null`, which they already
    return.
  - `buildEnumValuesBlock` throws a descriptive error when an enum value is not defined on the
    schema's enum.
  - `optimizeOperations` throws a descriptive error when a document file has no parsed document.
  - `unique`'s default key uses `String(item)`.
  - `convertSchemaEnumToDeclarationBlockString` treats an enum node without `values` as empty
    instead of throwing.
  - `generateFragmentImportStatement` treats a missing `identifiers` as empty.
  - `getDeprecationReason` returns the default reason for a `@deprecated` directive without
    arguments.
  - `isOneOfInputObjectType` returns `false` instead of `undefined`.
  - `buildEnumValuesBlock` treats a non-enum schema type with the enum's name as having no schema
    enum.
  - `OperationVariablesToObject` emits `''` instead of the text `undefined`/`null` when a variable
    has no name or no type identifier.

  Generated output is unchanged, except in the cases above.

## 7.2.9

### Patch Changes

- [#11043](https://github.com/dotansimha/graphql-code-generator/pull/11043)
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/relay-operation-optimizer@^7.1.12` ↗︎](https://www.npmjs.com/package/@graphql-tools/relay-operation-optimizer/v/7.1.12)
    (from `^7.1.1`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^12.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.3)
    (from `^11.2.0`, in `dependencies`)

- [#11043](https://github.com/dotansimha/graphql-code-generator/pull/11043)
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Update `@graphql-tools/utils` to v12, and
  other `@graphql-tools/*` dependencies and `graphql-config` to releases that use it, to pick up the
  fix for [GHSA-7mx3-vvmw-hjmv](https://github.com/advisories/GHSA-7mx3-vvmw-hjmv) (prototype
  pollution in `mergeDeep`, `@graphql-tools/utils` <= 12.0.0).

  `@graphql-codegen/cli` now unwraps the `AggregateError` that newer `@graphql-tools/load` versions
  throw, so schema and document syntax errors still print the native `GraphQLError` with its file
  location.

- [#11037](https://github.com/dotansimha/graphql-code-generator/pull/11037)
  [`463e6ef`](https://github.com/dotansimha/graphql-code-generator/commit/463e6eff471a4e55d4a727b342051e5ff4e4c3e0)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `visitor-plugin-common`
  (`base-types-visitor`) under `strict: true`:
  - `BaseTypesVisitor`'s constructor takes `additionalConfig` as `Partial<TPluginConfig>`, since the
    visitor fills in the defaults for every key it leaves out.
  - `BaseTypesVisitor` handles input objects, objects, interfaces, unions and enums without
    `fields`, `types`, `values` or `description` by treating them as empty, instead of throwing.

  Generated output is unchanged.

- Updated dependencies
  [[`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c),
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c)]:
  - @graphql-codegen/plugin-helpers@7.4.2

## 7.2.8

### Patch Changes

- [#11009](https://github.com/dotansimha/graphql-code-generator/pull/11009)
  [`1f7566f`](https://github.com/dotansimha/graphql-code-generator/commit/1f7566f0bead301b21d4f7da49a4bc6924d07ef3)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `typescript-operations`
  under `strict: true` by widening the shared types it calls into:
  - `@graphql-codegen/plugin-helpers`: `Types.ComplexPluginOutput`'s `prepend` and `append` now
    accept `null` items. Core already skipped them.
  - `@graphql-codegen/visitor-plugin-common`: `DeclarationBlock.withComment` accepts `undefined`,
    `parseEnumValues`'s `mapOrStr` is optional (it already defaulted to `{}`),
    `ImportSource.namespace` accepts `null`, and `optimizeOperations`'s `includeFragments` is
    optional.
  - `@graphql-codegen/typescript-operations`: skips document files without a `document`, and no
    longer throws when called without the plugin info argument.

  Generated output is unchanged.

- [#11014](https://github.com/dotansimha/graphql-code-generator/pull/11014)
  [`7a376ef`](https://github.com/dotansimha/graphql-code-generator/commit/7a376effc2dcb7ac8decaf53c2c18eb0e28e71e6)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `typescript` under
  `strict: true` by typing the shared visitor methods it overrides:
  - `@graphql-codegen/visitor-plugin-common`: adds `NormalizedDeclarationKindConfig` (every
    declaration kind set), used by `normalizeDeclarationKind`, `DEFAULT_DECLARATION_KINDS` and
    `ParsedTypesConfig.declarationKind`. `BaseTypesVisitor`'s `NamedType`, `ListType`,
    `FieldDefinition`, `InputValueDefinition` and `UnionTypeDefinition` have typed visitor params
    (`key` and `parent` are required, since the visitor always passes them), and
    `ObjectTypeDefinition`, `EnumTypeDefinition` and `DirectiveDefinition` may return `null`.
  - `@graphql-codegen/typescript`: skips document files without a `document` when collecting
    introspection types, types the `TsVisitor` visitor params, and `TsVisitor.EnumTypeDefinition`
    may return `null` like the introspection visitor's override.

  Generated output is unchanged.

- [#11031](https://github.com/dotansimha/graphql-code-generator/pull/11031)
  [`3caccd3`](https://github.com/dotansimha/graphql-code-generator/commit/3caccd34f191c7e95b09ff8e80a426b8b133be62)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `visitor-plugin-common`
  (`selection-set-to-object`, `client-side-base-visitor` and `base-documents-visitor`) under
  `strict: true`:
  - `BaseDocumentsVisitor._selectionSetToObject` is optional, since it is only set by
    `setSelectionSetHandler`. `FragmentDefinition` and `OperationDefinition` throw a descriptive
    error when it is not set, and `FragmentDefinition` throws one when the fragment's type condition
    is not in the schema.
  - `BaseDocumentsVisitor.FragmentDefinition` may return `null`, which it already returns when
    `generateOperationTypes` is `false`.
  - `ClientSideBaseVisitor.buildOperation` may return `null`, which its base implementation already
    returns.
  - `SelectionSetToObject.transformSelectionSet` declares its return type, and throws a descriptive
    error when the instance has no selection set.
  - `LinkField`'s `alias` is optional, matching the link fields built for fields without an alias.
  - `BaseSelectionSetProcessor.typeCache` is keyed by `Location | undefined`, since selection sets
    parsed with `noLocation` have no `loc`.
  - `getPossibleTypes` accepts any `GraphQLType` or `undefined`, which it already handles by
    unwrapping lists and non-nulls and returning no types, and returns a copy of the schema's
    possible types instead of the schema's own readonly array.
  - `OperationVariablesToObject.transform` accepts `undefined`, which it already handles by
    returning `null`.

  Generated output is unchanged.

- [#11030](https://github.com/dotansimha/graphql-code-generator/pull/11030)
  [`ccc0d5c`](https://github.com/dotansimha/graphql-code-generator/commit/ccc0d5c205842405dbe95f5b95aded5b5e487e8e)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `visitor-plugin-common`
  (`base-resolvers-visitor`) under `strict: true`:
  - `BaseResolversVisitor`'s constructor takes `additionalConfig` as `Partial<TPluginConfig>`, since
    the visitor fills in the defaults for every key it leaves out.
  - `BaseResolversVisitor`'s `ScalarTypeDefinition`, `DirectiveDefinition` and `EnumTypeDefinition`
    may return `null`, which they already return for skipped federation scalars and directives and
    for enums without `mappers` or `enumValues`.
  - `BaseResolversVisitor.getAbstractMembersType`'s `isTypenameNonOptional` is optional, matching
    the optional `resolversNonOptionalTypename` flags it is read from.
  - `BaseResolversVisitor.defaultMapperType` throws a descriptive error when the `defaultMapper`
    config is not set.

  Generated output is unchanged.

- Updated dependencies
  [[`43d0f65`](https://github.com/dotansimha/graphql-code-generator/commit/43d0f65c5a0f19a9743aef875e7a2ef3fe8c6e35),
  [`82ebbb5`](https://github.com/dotansimha/graphql-code-generator/commit/82ebbb548b67eb8445cbc4ab71b782e65b29a973),
  [`eae0e62`](https://github.com/dotansimha/graphql-code-generator/commit/eae0e6263d658333069784969b6e13bbabccee52),
  [`1f7566f`](https://github.com/dotansimha/graphql-code-generator/commit/1f7566f0bead301b21d4f7da49a4bc6924d07ef3)]:
  - @graphql-codegen/plugin-helpers@7.4.1

## 7.2.7

### Patch Changes

- [#11001](https://github.com/dotansimha/graphql-code-generator/pull/11001)
  [`65e5599`](https://github.com/dotansimha/graphql-code-generator/commit/65e55991740a23f05886fa07770f8bc7be4bf8a5)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `typescript-operations` generating
  invalid `interface` declarations for `@oneOf` inputs when `declarationKind` is `interface`
  ([#10996](https://github.com/dotansimha/graphql-code-generator/issues/10996)).

  A `@oneOf` input with multiple fields is a union, so it is always generated as a `type` alias; a
  single-field `@oneOf` input keeps the configured `declarationKind.input`. `typescript` and
  `typescript-operations` share this rule through the new `getOneOfInputDeclarationKind` export from
  `@graphql-codegen/visitor-plugin-common`.

## 7.2.6

### Patch Changes

- [#10982](https://github.com/dotansimha/graphql-code-generator/pull/10982)
  [`e5361bc`](https://github.com/dotansimha/graphql-code-generator/commit/e5361bcb7ba0c21d94ead07d7b7dfc3d2b11e98c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix out-of-memory errors with deeply nested,
  widely reused fragments
  ([#10940](https://github.com/dotansimha/graphql-code-generator/issues/10940)).

  The type cache used while generating selection set types was keyed by every fragment-expanded
  field path, so its keys grew exponentially with fragment nesting. Keys are now built from the
  selection set as written, referencing fragment spreads by name, so they stay linear in the size of
  the documents. The exported `getFieldNames` helper from `@graphql-codegen/visitor-plugin-common`,
  which built those expanded paths, is removed.

- [#10993](https://github.com/dotansimha/graphql-code-generator/pull/10993)
  [`be69e9d`](https://github.com/dotansimha/graphql-code-generator/commit/be69e9d1a9c234061754a1922b8b961ec80a2fcb)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Type `getConfigValue`'s `value` parameter as
  `T | null | undefined`, so the result is non-nullable when a non-nullable default is given.

- Updated dependencies
  [[`1d1153b`](https://github.com/dotansimha/graphql-code-generator/commit/1d1153b3b161fa82057d586bb5fe524e1e17efe3)]:
  - @graphql-codegen/plugin-helpers@7.4.0

## 7.2.5

### Patch Changes

- [#10918](https://github.com/dotansimha/graphql-code-generator/pull/10918)
  [`6a3b734`](https://github.com/dotansimha/graphql-code-generator/commit/6a3b734efe8a6ca3826296d3baf2fda3dfca4352)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix union and conditional directives
  resulting in no field types

## 7.2.4

### Patch Changes

- [#10916](https://github.com/dotansimha/graphql-code-generator/pull/10916)
  [`d95d378`](https://github.com/dotansimha/graphql-code-generator/commit/d95d37884c8d74e7462b752c56f56ea24df56d11)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Revert Partial handling when conditional
  fragment and fragment masking are used

  This is causing all masked fields to be optional due to how function type override works.

## 7.2.3

### Patch Changes

- [#10904](https://github.com/dotansimha/graphql-code-generator/pull/10904)
  [`2dd1531`](https://github.com/dotansimha/graphql-code-generator/commit/2dd1531475193de473cb5220926faf8715a64854)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix fragment masking generation when
  conditional directive is used

## 7.2.2

### Patch Changes

- [#10882](https://github.com/dotansimha/graphql-code-generator/pull/10882)
  [`206a409`](https://github.com/dotansimha/graphql-code-generator/commit/206a409736f934ab9d317482b761fa0c8bbf0d77)
  Thanks [@wassim-k](https://github.com/wassim-k)! - Avoid emitting an empty import statement
  (`import '...';`) when an import source has no identifiers and no namespace.

- [#10899](https://github.com/dotansimha/graphql-code-generator/pull/10899)
  [`e7a1451`](https://github.com/dotansimha/graphql-code-generator/commit/e7a1451bb2ccf201c61ebc9cc83a46740b5d1be9)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix conditional directive (`@skip` and
  `@include`) incorrectly drop fields in Result when used on Inline Fragment / Fragment Spread

## 7.2.1

### Patch Changes

- [#10897](https://github.com/dotansimha/graphql-code-generator/pull/10897)
  [`bd689bb`](https://github.com/dotansimha/graphql-code-generator/commit/bd689bb4468a31b7493dddd644b41d75c80373ee)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix issues when
  `extractAllFieldsToTypes=true` and `@defer` are used, then duplicate types may be generated

## 7.2.0

### Minor Changes

- [#10866](https://github.com/dotansimha/graphql-code-generator/pull/10866)
  [`959915f`](https://github.com/dotansimha/graphql-code-generator/commit/959915ffa3d01411a0e8b02a15529fafdd47f6b2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^11.2.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/11.2.0)
    (from `^11.0.0`, in `dependencies`)
  - Updated dependency
    [`graphql@^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/0.8.0)
    (from
    `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0`,
    in `peerDependencies`)

### Patch Changes

- Updated dependencies
  [[`959915f`](https://github.com/dotansimha/graphql-code-generator/commit/959915ffa3d01411a0e8b02a15529fafdd47f6b2)]:
  - @graphql-codegen/plugin-helpers@7.1.0

## 7.1.2

### Patch Changes

- [#10839](https://github.com/dotansimha/graphql-code-generator/pull/10839)
  [`8a65a1b`](https://github.com/dotansimha/graphql-code-generator/commit/8a65a1b403e92eedf73c9b1bce8262a4dbc7df8f)
  Thanks [@vkbansal-rubrik](https://github.com/vkbansal-rubrik)! - handles conditional spread of a
  fragment whose top-level selections are fragment spreads or contain inline fragments

## 7.1.1

### Patch Changes

- [#10874](https://github.com/dotansimha/graphql-code-generator/pull/10874)
  [`6d37a7d`](https://github.com/dotansimha/graphql-code-generator/commit/6d37a7decd660fc908f0e2ac7e34df67a809e050)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix \_fragments to be protected instead of
  private

## 7.1.0

### Minor Changes

- [#10863](https://github.com/dotansimha/graphql-code-generator/pull/10863)
  [`8707247`](https://github.com/dotansimha/graphql-code-generator/commit/8707247857ecd77aaed6930b9eb6985323350932)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Create `typedDocumentString` to support
  `TypedDocumentString` usage (common in Client-side plugins when documentMode=string)

## 7.0.4

### Patch Changes

- [#10554](https://github.com/dotansimha/graphql-code-generator/pull/10554)
  [`446aef4`](https://github.com/dotansimha/graphql-code-generator/commit/446aef48b53f80d39b4a8d661eb5f028c35c784c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix fragments not getting deduped when
  documentMode=graphQLTag

## 7.0.3

### Patch Changes

- [#10849](https://github.com/dotansimha/graphql-code-generator/pull/10849)
  [`55a4742`](https://github.com/dotansimha/graphql-code-generator/commit/55a47421273ac795c516a011c257c5af159880cb)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/plugin-helpers@workspace:^` ↗︎](https://www.npmjs.com/package/@graphql-codegen/plugin-helpers/v/workspace:^)
    (from `^7.0.0`, in `dependencies`)

## 7.0.2

### Patch Changes

- [#10777](https://github.com/dotansimha/graphql-code-generator/pull/10777)
  [`a6a6786`](https://github.com/dotansimha/graphql-code-generator/commit/a6a67861602cf59cf938f61665960a81f44ade8c)
  Thanks [@ikusakov2](https://github.com/ikusakov2)! - skip conditional selection separation when
  extractAllFieldsToTypesCompact is enabled

## 7.0.1

### Patch Changes

- [#10781](https://github.com/dotansimha/graphql-code-generator/pull/10781)
  [`5f035cb`](https://github.com/dotansimha/graphql-code-generator/commit/5f035cb40ac351fa0e5b098369d2a77da3cd2803)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `const` enum applying `typesPrefix` and
  `typesSuffix` incorrectly

## 7.0.0

### Major Changes

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix nullable field optionality in operations

  Previously, a nullable Result field is generated as optional (marked by `?` TypeScript modifier)
  by default. This is not correct, because generally at runtime such field can only be `null`, and
  not `undefined` (both missing from the object OR `undefined`). The only exceptions are when fields
  are deferred (using `@defer` directive) or marked as conditional (using `@skip` or `@include`).

  Now, a nullable Result field cannot be optional unless the exceptions are met. This also limits
  `avoidOptionals` to only target Variables input, since some users may want to force explicit
  `null` when providing operation variables.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: visitors' config option are
  moved based on their use case
  - addTypename/skipTypename: is only a types-visitor concern. This is moved to types-visitor from
    base-visitor
  - nonOptionalTypename: is a documents-visitor and types-visitor concern. Moved from base-visitor
    there
  - extractAllFieldsToTypes: is a documents-visitor concern. Moved from base-visitor there
  - enumPrefix and enumSuffix: need to be in base-visitor as all 3 types of visitors need this to
    correctly sync the enum type names. This is moved to base visitor
  - ignoreEnumValuesFromSchema: is a documents-visitor and types-visitor concern. Moved from
    base-visitor there.
  - globalNamespace: is a documents-visitor concern. Moved from base-visitor there

  Refactors
  - documents-visitor no longer extends types-visitor _option types_ as they have two distinct
    usages now. The types now extend base-visitor types. This is now consistent with
    documents-visitor extending base-visitor
  - Classes now handle config parsing and types at the same level e.g. if typescript-operations
    plugin parses configOne, then the types for configOne must be in that class, rather than in
    base-documents-visitor

  Note: These visitors are rolled up into one type for simplicity
  - base-visitor: includes `base-visitor`
  - documents-visitor: includes `base-documents-visitor` and `typescript-operations` visitor
  - types-visitor: includes `base-types-visitor` and `typescript` visitor
  - resolvers-visitor: includes `base-resolvers-visitor` and `typescript-resolvers` visitor

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: make `unknown` instead of
  `any` the default custom scalar type

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Update deps to latest, some
  only support ESM

  Node 20 support is dropped in this release. Node 22 comes with `require()` support for ESM, which
  means it's easier to integrate ES modules into applications. Therefore, it is safe to start using
  ESM-only packages.

  If you are a user, please upgrade to Node 22. If you are a lib maintainer and see ESM vs CJS
  issues when running Jest tests, try using Vitest.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Drop Node 20 support

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE:
  `@graphql-codegen/visitor-plugin-common`'s `base-types-visitor` no longer has `getNodeComment` or
  `buildEnumValuesBlock` method.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Operation plugin and Client
  Preset no longer generates optional `__typename` for result type

  `__typenam` should not be in the request unless:
  - explicitly requested by the user
  - automatically injected into the request by clients, such as Apollo Clients.

  Note: Apollo Client users can still use `nonOptionalTypename: true` and
  `skipTypeNameForRoot: true` to ensure generated types match the runtime behaviour.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Remove unused utility types
  from `typescript` plugin as they were previously used for `typescript-operations` plugin:
  - `MakeOptional`
  - `MakeMaybe`
  - `MakeEmpty`
  - `Incremental`

  BREAKING CHANGE: Remove `getRootTypeNames` function because it's available in
  `@graphql-utils/tools` and not used anywhere

### Minor Changes

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add support for declarationKind for
  typescript-operations
  - Input: can only be `type` or `interface`
  - Variables: no support. It must always be `type` because it's an alias e.g.
    `Variables = Exact<{ something: type }>`
  - Result: can only be `type` or `interface`
    - Note: when `extractAllFieldsToTypes:true` or `extractAllFieldsToTypesCompact:true`, Results
      are used as type alias, so they are forced to be `type`. There is a console warning for users.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add importSchemaTypesFrom support

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Adding config option
  extractAllFieldsToTypesCompact, which renders nested types names with field names only (without
  types)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add generateOperationTypes to
  typescript-operations to allow omitting operation types such as Variables,
  Query/Mutation/Subscription selection set, and Fragment types

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fixing 2 bugs: 1) including enums from
  external fragments; 2) extractAllFieldsToTypesCompact does not create duplicates

### Patch Changes

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency [`auto-bind@^5.0.0` ↗︎](https://www.npmjs.com/package/auto-bind/v/5.0.0) (from
    `~4.0.0`, in `dependencies`)
  - Updated dependency
    [`change-case-all@^2.1.0` ↗︎](https://www.npmjs.com/package/change-case-all/v/2.1.0) (from
    `1.0.15`, in `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency [`auto-bind@^5.0.0` ↗︎](https://www.npmjs.com/package/auto-bind/v/5.0.0) (from
    `~4.0.0`, in `dependencies`)
  - Updated dependency
    [`change-case-all@^2.1.0` ↗︎](https://www.npmjs.com/package/change-case-all/v/2.1.0) (from
    `1.0.15`, in `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Improve `namespacedImportName` usability by
  setting a default when `importSchemaTypesFrom` is set

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `printTypeScriptMaybeType` to handle
  printing TS types, as there are special cases like `any` and `unknown`

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix isNativeNamedType to handle types from
  remote schemas correctly

  Previously, we assumed that if a name type does note have `astNode`, it is a native named type
  because it is not declared in user's schema.

  However, this is a wrong assumption because remote schemas do not have `astNode`. This causes all
  user declared types are wrongly recognised as native types e.g. Input

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Ensure Input and Variables use the same input
  scalars default e.g. `ID` can take `string | number`

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix namingConvention not being applied
  consistently

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Abstract how enum imports are generated into
  visitor-plugin-common package

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix namingConvention not being applied
  consistently in imports, Variables, Input and Result

- Updated dependencies
  [[`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)]:
  - @graphql-codegen/plugin-helpers@7.0.0

## 6.3.0

### Minor Changes

- [#10659](https://github.com/dotansimha/graphql-code-generator/pull/10659)
  [`e65d303`](https://github.com/dotansimha/graphql-code-generator/commit/e65d3036475cc1e3cb05a8367d30a5092b20080e)
  Thanks [@ikusakov2](https://github.com/ikusakov2)! - Add support for `externalDocuments`

  `externalDocuments` declares GraphQL documents that will be read but will not have type files
  generated for them. These documents are available to plugins for type resolution (e.g. fragment
  types), but no output files will be generated based on them. Accepts the same formats as
  `documents`.

  This config option is useful for monorepos where each project may want to generate types for its
  own documents, but some may need to read shared fragments from across projects.

### Patch Changes

- [#10103](https://github.com/dotansimha/graphql-code-generator/pull/10103)
  [`9a66574`](https://github.com/dotansimha/graphql-code-generator/commit/9a665749cfa271dcf1b36f9047ececeb9a62ea8a)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@^2.8.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.8.0) (from
    `~2.6.0`, in `dependencies`)
- Updated dependencies
  [[`9a66574`](https://github.com/dotansimha/graphql-code-generator/commit/9a665749cfa271dcf1b36f9047ececeb9a62ea8a),
  [`e65d303`](https://github.com/dotansimha/graphql-code-generator/commit/e65d3036475cc1e3cb05a8367d30a5092b20080e)]:
  - @graphql-codegen/plugin-helpers@6.3.0

## 6.2.4

### Patch Changes

- [#10619](https://github.com/dotansimha/graphql-code-generator/pull/10619)
  [`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/relay-operation-optimizer@^7.1.1` ↗︎](https://www.npmjs.com/package/@graphql-tools/relay-operation-optimizer/v/7.1.1)
    (from `^7.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^11.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/11.0.0)
    (from `^10.0.0`, in `dependencies`)
- Updated dependencies
  [[`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072)]:
  - @graphql-codegen/plugin-helpers@6.1.1

## 6.2.3

### Patch Changes

- [#10580](https://github.com/dotansimha/graphql-code-generator/pull/10580)
  [`6038634`](https://github.com/dotansimha/graphql-code-generator/commit/60386344081917f2884db933309821603a2be2bf)
  Thanks [@Georgegriff](https://github.com/Georgegriff)! - fixed invalid extracted concrete type
  name on shared interface

## 6.2.2

### Patch Changes

- [#10530](https://github.com/dotansimha/graphql-code-generator/pull/10530)
  [`f588d91`](https://github.com/dotansimha/graphql-code-generator/commit/f588d91ac43ea0aa5931915ce980d2e6876bb59c)
  Thanks [@Georgegriff](https://github.com/Georgegriff)! - fix fragment type generation names

## 6.2.1

### Patch Changes

- [#10503](https://github.com/dotansimha/graphql-code-generator/pull/10503)
  [`b995ed1`](https://github.com/dotansimha/graphql-code-generator/commit/b995ed13a49379ea05e0e313fac68b557527523a)
  Thanks [@Georgegriff](https://github.com/Georgegriff)! - Use parent type name on interface types
  without fragments

## 6.2.0

### Minor Changes

- [#10510](https://github.com/dotansimha/graphql-code-generator/pull/10510)
  [`9e70bcb`](https://github.com/dotansimha/graphql-code-generator/commit/9e70bcbf5390e815a6844f1965b04056e5d8e670)
  Thanks [@nickmessing](https://github.com/nickmessing)! - add importExtension configuration option

### Patch Changes

- [#10512](https://github.com/dotansimha/graphql-code-generator/pull/10512)
  [`f821e8a`](https://github.com/dotansimha/graphql-code-generator/commit/f821e8ab9351f23a9f7e5d5e6fc69c8e8868cad8)
  Thanks [@realies](https://github.com/realies)! - fix: allow mappers to override root types (Query,
  Mutation, Subscription)

  Previously, mappers configured for root types were ignored because root types were checked before
  mappers. This fix moves the mapper check before the root type check, allowing mappers to override
  `rootValueType` when configured.

- Updated dependencies
  [[`9e70bcb`](https://github.com/dotansimha/graphql-code-generator/commit/9e70bcbf5390e815a6844f1965b04056e5d8e670)]:
  - @graphql-codegen/plugin-helpers@6.1.0

## 6.1.2

### Patch Changes

- [#10499](https://github.com/dotansimha/graphql-code-generator/pull/10499)
  [`51a1a72`](https://github.com/dotansimha/graphql-code-generator/commit/51a1a7280578d43681391df11d320a8416c0b41d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix nested fragment not getting correct meta
  field in Client Preset

## 6.1.1

### Patch Changes

- [#10498](https://github.com/dotansimha/graphql-code-generator/pull/10498)
  [`6715330`](https://github.com/dotansimha/graphql-code-generator/commit/67153304646694d75aee24afd70c3fce12e9f1f2)
  Thanks [@ardatan](https://github.com/ardatan)! - Handle schema extension nodes correctly

  When a schema doesn't have an operation type defined but has `schema extension` definitions with
  directives like below, schema extensions are not converted to schema definitions by GraphQL Tools.
  So the visitor should handle schema extension nodes correctly.

  Follow-up to https://github.com/ardatan/graphql-tools/pull/7679

  ```graphql
  extend schema @link(url: "https://specs.apollo.dev/federation/v2.0", import: ["@key"])

  type Foo {
    id: ID! @key
    name: String
  }
  ```

## 6.1.0

### Minor Changes

- [#10449](https://github.com/dotansimha/graphql-code-generator/pull/10449)
  [`8258f1f`](https://github.com/dotansimha/graphql-code-generator/commit/8258f1f6012c106d02ef28bca9ec424f70c4aa26)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add addInterfaceFieldResolverTypes option to
  support custom Interface resolver inheritance

## 6.0.1

### Patch Changes

- [#10412](https://github.com/dotansimha/graphql-code-generator/pull/10412)
  [`accdab6`](https://github.com/dotansimha/graphql-code-generator/commit/accdab69106605241933e9d66d64dc7077656f30)
  Thanks [@thekevinbrown](https://github.com/thekevinbrown)! - Add special handling for identifiers
  that consist entirely of _ characters when transformUnderscore is true. This prevents _ values in
  GraphQL enums from being emitted without identifers in the resulting types.

## 6.0.0

### Major Changes

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGES: Do not generate
  \_\_isTypeOf for non-implementing types or non-union members

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Remove deprecated config option
  `dedupeFragments`

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Remove NameNode override

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Use Record<PropertyKey,
  never> instead of {} for empty object type

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Ensure Federation Interfaces have
  `__resolveReference` if they are resolvable entities

  BREAKING CHANGES: Deprecate `onlyResolveTypeForInterfaces` because majority of use cases cannot
  implement resolvers in Interfaces. BREAKING CHANGES: Deprecate
  `generateInternalResolversIfNeeded.__resolveReference` because types do not have
  `__resolveReference` if they are not Federation entities or are not resolvable. Users should not
  have to manually set this option. This option was put in to wait for this major version.

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Improve Federation Entity's
  resolvers' parent param type: These types were using reference types inline. This makes it hard to
  handle mappers. The Parent type now all comes from ParentResolverTypes to make handling mappers
  and parent types simpler.

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Bump dependencies major versions:
  - dependency-graph to v1

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `mappers` usage with Federation

  `mappers` was previously used as `__resolveReference`'s first param (usually called "reference").
  However, this is incorrect because `reference` interface comes directly from `@key` and
  `@requires` directives. This patch fixes the issue by creating a new `FederationTypes` type and
  use it as the base for federation entity types when being used to type entity references.

  BREAKING CHANGES: No longer generate `UnwrappedObject` utility type, as this was used to support
  the wrong previously generated type.

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Drop Node 18 support

### Minor Changes

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Report to meta user defined objects whether
  they have isTypeOf resolver

### Patch Changes

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Update @requires type

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix fields or object types marked with
  @external being wrongly generated

- Updated dependencies
  [[`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)]:
  - @graphql-codegen/plugin-helpers@6.0.0

## 5.8.0

### Minor Changes

- [#10315](https://github.com/dotansimha/graphql-code-generator/pull/10315)
  [`f6909d1`](https://github.com/dotansimha/graphql-code-generator/commit/f6909d1797c15b79a0afb7ec089471763a485bfc)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Implement semanticNonNull custom directive

## 5.7.1

### Patch Changes

- [#10302](https://github.com/dotansimha/graphql-code-generator/pull/10302)
  [`d8566c0`](https://github.com/dotansimha/graphql-code-generator/commit/d8566c015943ea4dbcaeaf57d3d8406553ae230a)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix Apollo unmask directive incorrectly
  generating fragmentRefs

## 5.7.0

### Minor Changes

- [#10270](https://github.com/dotansimha/graphql-code-generator/pull/10270)
  [`6d7c1d7`](https://github.com/dotansimha/graphql-code-generator/commit/6d7c1d7c0a4662acdc0efafd4234229ad0a8dd3c)
  Thanks [@adapap](https://github.com/adapap)! - feat: implement `includeExternalFragments: boolean`
  option

## 5.6.1

### Patch Changes

- [#10230](https://github.com/dotansimha/graphql-code-generator/pull/10230)
  [`60dd72f`](https://github.com/dotansimha/graphql-code-generator/commit/60dd72fb103fd7fd70b4e1def98da29588865517)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix
  generateInternalResolversIfNeeded.\_\_resolveReference making the resolver required

  `__resolveReference`'s default behaviour when not declared is to pass the ref to subsequent
  resolvers i.e. becoming the `parent`. So, it means we don't have to make this resolver required.

  This patch makes `__resolveReference` optional when
  `generateInternalResolversIfNeeded.__resolveReference` is set to true.

## 5.6.0

### Minor Changes

- [#10163](https://github.com/dotansimha/graphql-code-generator/pull/10163)
  [`fa64fbf`](https://github.com/dotansimha/graphql-code-generator/commit/fa64fbf8a44e1cee7ae17806dcd178dc7350c4ba)
  Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add support for Apollo Client `@unmask`
  directive with fragment masking.

### Patch Changes

- [#10187](https://github.com/dotansimha/graphql-code-generator/pull/10187)
  [`1617e3c`](https://github.com/dotansimha/graphql-code-generator/commit/1617e3cf38f3059cc5ea88b540033f521f03725a)
  Thanks [@gilgardosh](https://github.com/gilgardosh)! - Fix: type naming for imported enums

## 5.5.0

### Minor Changes

- [#9989](https://github.com/dotansimha/graphql-code-generator/pull/9989)
  [`55a1e9e`](https://github.com/dotansimha/graphql-code-generator/commit/55a1e9e63830df17ed40602ea7e322bbf48b17bc)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `generateInternalResolversIfNeeded`
  option

  This option can be used to generate more correct types for internal resolvers. For example, only
  generate `__resolveReference` if the federation object has a resolvable `@key`.

  In the future, this option can be extended to support other internal resolvers e.g. `__isTypeOf`
  is only generated for implementing types and union members.

- [#10141](https://github.com/dotansimha/graphql-code-generator/pull/10141)
  [`a235051`](https://github.com/dotansimha/graphql-code-generator/commit/a23505180ac2f275a55ece27162ec9bfcdc52e03)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add avoidCheckingAbstractTypesRecursively to
  avoid checking and generating abstract types recursively

  For users that already sets recursive default mappers e.g. `Partial<{T}>` or `DeepPartial<{T}>`,
  having both options on will cause a nested loop which eventually crashes Codegen. In such case,
  setting `avoidCheckingAbstractTypesRecursively: true` allows users to continue to use recursive
  default mappers as before.

### Patch Changes

- Updated dependencies
  [[`55a1e9e`](https://github.com/dotansimha/graphql-code-generator/commit/55a1e9e63830df17ed40602ea7e322bbf48b17bc)]:
  - @graphql-codegen/plugin-helpers@5.1.0

## 5.4.0

### Minor Changes

- [#10077](https://github.com/dotansimha/graphql-code-generator/pull/10077)
  [`3f4f546`](https://github.com/dotansimha/graphql-code-generator/commit/3f4f5466ff168ad822b9a00d83d3779078e6d8c4)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Extend `config.avoidOptions` to support
  query, mutation and subscription

  Previously, `config.avoidOptions.resolvers` was being used to make query, mutation and
  subscription fields non-optional. Now, `config.avoidOptions.query`, `config.avoidOptions.mutation`
  and `config.avoidOptions.subscription` can be used to target the respective types.

## 5.3.1

### Patch Changes

- [#10014](https://github.com/dotansimha/graphql-code-generator/pull/10014)
  [`79fee3c`](https://github.com/dotansimha/graphql-code-generator/commit/79fee3cada20d683d250aad5aa5fef9d6ed9f4d2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix object types with fields being abstract
  types not pointing to resolver types correctly

## 5.3.0

### Minor Changes

- [#10007](https://github.com/dotansimha/graphql-code-generator/pull/10007)
  [`808ada5`](https://github.com/dotansimha/graphql-code-generator/commit/808ada595d83d39cad045da5824cac6378e9eca3)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add generated resolvers map type name to
  typescript-resolvers plugin meta

### Patch Changes

- [#10019](https://github.com/dotansimha/graphql-code-generator/pull/10019)
  [`14ce39e`](https://github.com/dotansimha/graphql-code-generator/commit/14ce39e41dfee38c652be736664177fa2b1df421)
  Thanks [@vhfmag](https://github.com/vhfmag)! - Improve code generation performance by computing
  `ClientSideBaseVisitor`'s `fragmentsGraph` once at instantiation time.

## 5.2.0

### Minor Changes

- [#9961](https://github.com/dotansimha/graphql-code-generator/pull/9961)
  [`dfc5310`](https://github.com/dotansimha/graphql-code-generator/commit/dfc5310ab476bed6deaefc608f311ff368722f7e)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Update typescript-resolvers to report
  generated resolver types in the run to meta field in the output

### Patch Changes

- [#9944](https://github.com/dotansimha/graphql-code-generator/pull/9944)
  [`156cc2b`](https://github.com/dotansimha/graphql-code-generator/commit/156cc2b9a2a5129beba121cfa987b04e29899431)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add \_ prefix to generated `RefType` in
  `ResolversInterfaceTypes` and `ResolversUnionTypes` as it is sometimes unused

- [#9962](https://github.com/dotansimha/graphql-code-generator/pull/9962)
  [`b49457b`](https://github.com/dotansimha/graphql-code-generator/commit/b49457b5f29328d2dc23c642788a2e697cb8966e)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix interface mappers not working in
  nested/self-referencing scenarios

- Updated dependencies
  [[`dfc5310`](https://github.com/dotansimha/graphql-code-generator/commit/dfc5310ab476bed6deaefc608f311ff368722f7e)]:
  - @graphql-codegen/plugin-helpers@5.0.4

## 5.1.0

### Minor Changes

- [#9652](https://github.com/dotansimha/graphql-code-generator/pull/9652)
  [`920b443`](https://github.com/dotansimha/graphql-code-generator/commit/920b443a401b8cc4811f64ec5b25fc7b4ae32b53)
  Thanks [@gmurphey](https://github.com/gmurphey)! - Added allowUndefinedQueryVariables as config
  option

### Patch Changes

- [#9842](https://github.com/dotansimha/graphql-code-generator/pull/9842)
  [`ed9c205`](https://github.com/dotansimha/graphql-code-generator/commit/ed9c205d15d7f14ed73e54aecf40e4fad5664e9d)
  Thanks [@henryqdineen](https://github.com/henryqdineen)! - properly handle aliased conditionals

## 5.0.0

### Major Changes

- [#9845](https://github.com/dotansimha/graphql-code-generator/pull/9845)
  [`53f270a`](https://github.com/dotansimha/graphql-code-generator/commit/53f270acfa1da992e0f9d2e50921bb588392f8a5)
  Thanks [@productdevbook](https://github.com/productdevbook)! - path starts with "#"

## 4.1.2

### Patch Changes

- [#9813](https://github.com/dotansimha/graphql-code-generator/pull/9813)
  [`4e69568`](https://github.com/dotansimha/graphql-code-generator/commit/4e6956899c96f8954cea8d5bbe32aa35a70cc653)
  Thanks [@saihaj](https://github.com/saihaj)! - bumping for a release

- Updated dependencies
  [[`4e69568`](https://github.com/dotansimha/graphql-code-generator/commit/4e6956899c96f8954cea8d5bbe32aa35a70cc653)]:
  - @graphql-codegen/plugin-helpers@5.0.3

## 4.1.1

### Patch Changes

- [#9673](https://github.com/dotansimha/graphql-code-generator/pull/9673)
  [`7718a8113`](https://github.com/dotansimha/graphql-code-generator/commit/7718a8113dc6282475cb738f1e28698b8221fa2f)
  Thanks [@maclockard](https://github.com/maclockard)! - Respect avoidOptionals when all arguments
  are optional

## 4.1.0

### Minor Changes

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - fix: out-of-memory crash (fixes #7720) perf:
  implement a caching mechanism that makes sure the type originating at the same location is never
  generated twice, as long as the combination of selected fields and possible types matches feat:
  implement `extractAllFieldsToTypes: boolean` feat: implement `printFieldsOnNewLines: boolean`

### Patch Changes

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - dependencies updates:
  - Updated dependency [`tslib@~2.6.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.6.0) (from
    `~2.5.0`, in `dependencies`)

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - Avoid reading from null values when selection sets
  only contain fragments.

- Updated dependencies
  [[`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)]:
  - @graphql-codegen/plugin-helpers@5.0.2

## 4.0.1

### Patch Changes

- [#9497](https://github.com/dotansimha/graphql-code-generator/pull/9497)
  [`2276708d0`](https://github.com/dotansimha/graphql-code-generator/commit/2276708d0ea2aab4942136923651226de4aabe5a)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Revert default ID scalar input type to string

  We changed the ID Scalar input type from `string` to `string | number` in the latest major version
  of `typescript` plugin. This causes issues for server plugins (e.g. typescript-resolvers) that
  depends on `typescript` plugin. This is because the scalar type needs to be manually inverted on
  setup which is confusing.

## 4.0.0

### Major Changes

- [#9375](https://github.com/dotansimha/graphql-code-generator/pull/9375)
  [`ba84a3a27`](https://github.com/dotansimha/graphql-code-generator/commit/ba84a3a2758d94dac27fcfbb1bafdf3ed7c32929)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Implement Scalars with input/output types

  In GraphQL, Scalar types can be different for client and server. For example, given the native
  GraphQL ID:
  - A client may send `string` or `number` in the input
  - A client receives `string` in its selection set (i.e output)
  - A server receives `string` in the resolver (GraphQL parses `string` or `number` received from
    the client to `string`)
  - A server may return `string` or `number` (GraphQL serializes the value to `string` before
    sending it to the client )

  Currently, we represent every Scalar with only one type. This is what codegen generates as base
  type:

  ```ts
  export type Scalars = {
    ID: string
  }
  ```

  Then, this is used in both input and output type e.g.

  ```ts
  export type Book = {
    __typename?: 'Book'
    id: Scalars['ID'] // Output's ID can be `string` 👍
  }

  export type QueryBookArgs = {
    id: Scalars['ID'] // Input's ID can be `string` or `number`. However, the type is only `string` here 👎
  }
  ```

  This PR extends each Scalar to have input and output:

  ```ts
  export type Scalars = {
    ID: {
      input: string | number
      output: string
    }
  }
  ```

  Then, each input/output GraphQL type can correctly refer to the correct input/output scalar type:

  ```ts
  export type Book = {
    __typename?: 'Book'
    id: Scalars['ID']['output'] // Output's ID can be `string` 👍
  }

  export type QueryBookArgs = {
    id: Scalars['ID']['input'] // Input's ID can be `string` or `number` 👍
  }
  ```

  Note that for `typescript-resolvers`, the type of ID needs to be inverted. However, the referenced
  types in GraphQL input/output types should still work correctly:

  ```ts
  export type Scalars = {
    ID: {
      input: string;
      output: string | number;
    }
  }

  export type Book = {
    __typename?: "Book";
    id: Scalars["ID"]['output']; // Resolvers can return `string` or `number` in ID fields 👍
  };

  export type QueryBookArgs = {
    id: Scalars["ID"]['input']; // Resolvers receive `string` in ID fields 👍
  };

  export type ResolversTypes = {
    ID: ID: ResolverTypeWrapper<Scalars['ID']['output']>; // Resolvers can return `string` or `number` in ID fields 👍
  }

  export type ResolversParentTypes = {
    ID: Scalars['ID']['output']; // Resolvers receive `string` or `number` from parents 👍
  };
  ```

  ***

  Config changes:
  1. Scalars option can now take input/output types:

  ```ts
  config: {
    scalars: {
      ID: {
        input: 'string',
        output: 'string | number'
      }
    }
  }
  ```

  2. If a string is given (instead of an object with input/output fields), it will be used as both
     input and output types:

  ```ts
  config: {
    scalars: {
      ID: 'string' // This means `string` will be used for both ID's input and output types
    }
  }
  ```

  3. BREAKING CHANGE: External module Scalar types need to be an object with input/output fields

  ```ts
  config: {
    scalars: {
      ID: './path/to/scalar-module'
    }
  }
  ```

  If correctly, wired up, the following will be generated:

  ```ts
  // Previously, imported `ID` type can be a primitive type, now it must be an object with input/output fields
  import { ID } from './path/to/scalar-module'

  export type Scalars = {
    ID: { input: ID['input']; output: ID['output'] }
  }
  ```

  ***

  BREAKING CHANGE: This changes Scalar types which could be referenced in other plugins. If you are
  a plugin maintainer and reference Scalar, please update your plugin to use the correct
  input/output types.

- [`bb66c2a31`](https://github.com/dotansimha/graphql-code-generator/commit/bb66c2a31985c1375912ccd6b2b02933f313c9c0)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Require Node.js `>= 16`. Drop support for Node.js
  14

### Minor Changes

- [#9196](https://github.com/dotansimha/graphql-code-generator/pull/9196)
  [`3848a2b73`](https://github.com/dotansimha/graphql-code-generator/commit/3848a2b73339fe9f474b31647b71e75b9ca52a96)
  Thanks [@beerose](https://github.com/beerose)! - Add `@defer` directive support

  When a query includes a deferred fragment field, the server will return a partial response with
  the non-deferred fields first, followed by the remaining fields once they have been resolved.

  Once start using the `@defer` directive in your queries, the generated code will automatically
  include support for the directive.

  ```jsx
  // src/index.tsx
  import { graphql } from './gql'

  const OrdersFragment = graphql(`
    fragment OrdersFragment on User {
      orders {
        id
        total
      }
    }
  `)
  const GetUserQuery = graphql(`
    query GetUser($id: ID!) {
      user(id: $id) {
        id
        name
        ...OrdersFragment @defer
      }
    }
  `)
  ```

  The generated type for `GetUserQuery` will have information that the fragment is _incremental,_
  meaning it may not be available right away.

  ```tsx
  // gql/graphql.ts
  export type GetUserQuery = { __typename?: 'Query'; id: string; name: string } & ({
    __typename?: 'Query'
  } & {
    ' $fragmentRefs'?: { OrdersFragment: Incremental<OrdersFragment> }
  })
  ```

  Apart from generating code that includes support for the `@defer` directive, the Codegen also
  exports a utility function called `isFragmentReady`. You can use it to conditionally render
  components based on whether the data for a deferred fragment is available:

  ```jsx
  const OrdersList = (props: { data: FragmentType<typeof OrdersFragment> }) => {
    const data = useFragment(OrdersFragment, props.data);
    return (
      // render orders list
    )
  };

  function App() {
    const { data } = useQuery(GetUserQuery);
    return (
      {data && (
        <>
          {isFragmentReady(GetUserQuery, OrdersFragment, data)
  					&& <OrdersList data={data} />}
        </>
      )}
    );
  }
  export default App;
  ```

- [#9339](https://github.com/dotansimha/graphql-code-generator/pull/9339)
  [`50471e651`](https://github.com/dotansimha/graphql-code-generator/commit/50471e6514557db827cd26157262401c6c600a8c)
  Thanks [@AaronMoat](https://github.com/AaronMoat)! - Add excludeTypes config to
  resolversNonOptionalTypename

  This disables the adding of `__typename` in resolver types for any specified typename. This could
  be useful e.g. if you're wanting to enable this for all new types going forward but not do a big
  migration.

  Usage example:

  ```typescript
  const config: CodegenConfig = {
    schema: 'src/schema/**/*.graphql',
    generates: {
      'src/schema/types.ts': {
        plugins: ['typescript', 'typescript-resolvers'],
        config: {
          resolversNonOptionalTypename: {
            unionMember: true,
            excludeTypes: ['MyType']
          }
        }
      }
    }
  }
  ```

- [#9229](https://github.com/dotansimha/graphql-code-generator/pull/9229)
  [`5aa95aa96`](https://github.com/dotansimha/graphql-code-generator/commit/5aa95aa969993043ba5e9d5dabebd7127ea5e22c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Use generic to simplify ResolversUnionTypes

  This follows the `ResolversInterfaceTypes`'s approach where the `RefType` generic is used to refer
  back to `ResolversTypes` or `ResolversParentTypes` in cases of nested Union types

- [#9304](https://github.com/dotansimha/graphql-code-generator/pull/9304)
  [`e1dc75f3c`](https://github.com/dotansimha/graphql-code-generator/commit/e1dc75f3c598bf7f83138ca533619716fc73f823)
  Thanks [@esfomeado](https://github.com/esfomeado)! - Added support for disabling suffixes on
  Enums.

- [#9229](https://github.com/dotansimha/graphql-code-generator/pull/9229)
  [`5aa95aa96`](https://github.com/dotansimha/graphql-code-generator/commit/5aa95aa969993043ba5e9d5dabebd7127ea5e22c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Extract interfaces to ResolversInterfaceTypes
  and add to resolversNonOptionalTypename
  1. `ResolversInterfaceTypes` is a new type that keeps track of a GraphQL interface and its
     implementing types.

  For example, consider this schema:

  ```graphql
  extend type Query {
    character(id: ID!): CharacterNode
  }

  interface CharacterNode {
    id: ID!
  }

  type Wizard implements CharacterNode {
    id: ID!
    screenName: String!
    spells: [String!]!
  }

  type Fighter implements CharacterNode {
    id: ID!
    screenName: String!
    powerLevel: Int!
  }
  ```

  The generated types will look like this:

  ```ts
  export type ResolversInterfaceTypes<RefType extends Record<string, unknown>> = {
    CharacterNode: Fighter | Wizard
  }

  export type ResolversTypes = {
    // other types...
    CharacterNode: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['CharacterNode']>
    Fighter: ResolverTypeWrapper<Fighter>
    Wizard: ResolverTypeWrapper<Wizard>
    // other types...
  }

  export type ResolversParentTypes = {
    // other types...
    CharacterNode: ResolversInterfaceTypes<ResolversParentTypes>['CharacterNode']
    Fighter: Fighter
    Wizard: Wizard
    // other types...
  }
  ```

  The `RefType` generic is used to reference back to `ResolversTypes` and `ResolversParentTypes` in
  some cases such as field returning a Union. 2. `resolversNonOptionalTypename` also affects
  `ResolversInterfaceTypes`

  Using the schema above, if we use `resolversNonOptionalTypename` option:

  ```typescript
  const config: CodegenConfig = {
    schema: 'src/schema/**/*.graphql',
    generates: {
      'src/schema/types.ts': {
        plugins: ['typescript', 'typescript-resolvers'],
        config: {
          resolversNonOptionalTypename: true // Or `resolversNonOptionalTypename: { interfaceImplementingType: true }`
        }
      }
    }
  }
  ```

  Then, the generated type looks like this:

  ```ts
  export type ResolversInterfaceTypes<RefType extends Record<string, unknown>> = {
    CharacterNode: (Fighter & { __typename: 'Fighter' }) | (Wizard & { __typename: 'Wizard' })
  }

  export type ResolversTypes = {
    // other types...
    CharacterNode: ResolverTypeWrapper<ResolversInterfaceTypes<ResolversTypes>['CharacterNode']>
    Fighter: ResolverTypeWrapper<Fighter>
    Wizard: ResolverTypeWrapper<Wizard>
    // other types...
  }

  export type ResolversParentTypes = {
    // other types...
    CharacterNode: ResolversInterfaceTypes<ResolversParentTypes>['CharacterNode']
    Fighter: Fighter
    Wizard: Wizard
    // other types...
  }
  ```

### Patch Changes

- [#9449](https://github.com/dotansimha/graphql-code-generator/pull/9449)
  [`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/optimize@^2.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/optimize/v/2.0.0)
    (from `^1.3.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/relay-operation-optimizer@^7.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/relay-operation-optimizer/v/7.0.0)
    (from `^6.5.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^10.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.0.0)
    (from `^9.0.0`, in `dependencies`)

- [#9414](https://github.com/dotansimha/graphql-code-generator/pull/9414)
  [`ca02ad172`](https://github.com/dotansimha/graphql-code-generator/commit/ca02ad172a0e8f52570fdef4271ec286d883236d)
  Thanks [@beerose](https://github.com/beerose)! - Include nested fragments in string documentMode

- [#9369](https://github.com/dotansimha/graphql-code-generator/pull/9369)
  [`5950f5a68`](https://github.com/dotansimha/graphql-code-generator/commit/5950f5a6843cdd92b9d5b8ced3a97b68eadf9f30)
  Thanks [@asmundg](https://github.com/asmundg)! - Output valid type names with mergeFragmentTypes

- Updated dependencies
  [[`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2),
  [`f46803a8c`](https://github.com/dotansimha/graphql-code-generator/commit/f46803a8c70840280529a52acbb111c865712af2),
  [`63827fabe`](https://github.com/dotansimha/graphql-code-generator/commit/63827fabede76b2380d40392aba2a3ccb099f0c4),
  [`bb66c2a31`](https://github.com/dotansimha/graphql-code-generator/commit/bb66c2a31985c1375912ccd6b2b02933f313c9c0)]:
  - @graphql-codegen/plugin-helpers@5.0.0

## 3.1.1

### Patch Changes

- [#9301](https://github.com/dotansimha/graphql-code-generator/pull/9301)
  [`386cf9044`](https://github.com/dotansimha/graphql-code-generator/commit/386cf9044a41d87ed45069b22d26b30f4b262a85)
  Thanks [@wassim-k](https://github.com/wassim-k)! - Fix fragment imports for near-operation-file
  with graphQLTag

- [#9231](https://github.com/dotansimha/graphql-code-generator/pull/9231)
  [`402cb8ac0`](https://github.com/dotansimha/graphql-code-generator/commit/402cb8ac0f0c347b186d295c4b69c19e25a65d00)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Implement resolversNonOptionalTypename for
  mapper cases

## 3.1.0

### Minor Changes

- [#9146](https://github.com/dotansimha/graphql-code-generator/pull/9146)
  [`9f4d9c5a4`](https://github.com/dotansimha/graphql-code-generator/commit/9f4d9c5a479d34da25df8e060a8c2b3b162647dd)
  Thanks [@eddeee888](https://github.com/eddeee888)! - [typescript-resolvers] Add
  `resolversNonOptionalTypename` config option.

  This is extending on `ResolversUnionTypes` implemented in
  https://github.com/dotansimha/graphql-code-generator/pull/9069

  `resolversNonOptionalTypename` adds non-optional `__typename` to union members of
  `ResolversUnionTypes`, without affecting the union members' base intefaces.

  A common use case for non-optional `__typename` of union members is using it as the common field
  to work out the final schema type. This makes implementing the union's `__resolveType` very simple
  as we can use `__typename` to decide which union member the resolved object is. Without this, we
  have to check the existence of field/s on the incoming object which could be verbose.

  For example, consider this schema:

  ```graphql
  type Query {
    book(id: ID!): BookPayload!
  }

  type Book {
    id: ID!
    isbn: String!
  }

  type BookResult {
    node: Book
  }

  type PayloadError {
    message: String!
  }

  union BookPayload = BookResult | PayloadError
  ```

  _With optional `__typename`:_ We need to check existence of certain fields to resolve type in the
  union resolver:

  ```ts
  // Query/book.ts
  export const book = async () => {
    try {
      const book = await fetchBook()
      // 1. No `__typename` in resolver results...
      return {
        node: book
      }
    } catch (e) {
      return {
        message: 'Failed to fetch book'
      }
    }
  }

  // BookPayload.ts
  export const BookPayload = {
    __resolveType: parent => {
      // 2. ... means more checks in `__resolveType`
      if ('message' in parent) {
        return 'PayloadError'
      }
      return 'BookResult'
    }
  }
  ```

  _With non-optional `__typename`:_ Resolvers declare the type. This which gives us better
  TypeScript support in resolvers and simplify `__resolveType` implementation:

  ```ts
  // Query/book.ts
  export const book = async () => {
    try {
      const book = await fetchBook()
      // 1. `__typename` is declared in resolver results...
      return {
        __typename: 'BookResult', // 1a. this also types `node` for us 🎉
        node: book
      }
    } catch (e) {
      return {
        __typename: 'PayloadError',
        message: 'Failed to fetch book'
      }
    }
  }

  // BookPayload.ts
  export const BookPayload = {
    __resolveType: parent => parent.__typename // 2. ... means a very simple check in `__resolveType`
  }
  ```

  _Using `resolversNonOptionalTypename`:_ add it into `typescript-resolvers` plugin config:

  ```ts
  // codegen.ts
  const config: CodegenConfig = {
    schema: 'src/schema/**/*.graphql',
    generates: {
      'src/schema/types.ts': {
        plugins: ['typescript', 'typescript-resolvers'],
        config: {
          resolversNonOptionalTypename: true // Or `resolversNonOptionalTypename: { unionMember: true }`
        }
      }
    }
  }
  ```

### Patch Changes

- [#9206](https://github.com/dotansimha/graphql-code-generator/pull/9206)
  [`e56790104`](https://github.com/dotansimha/graphql-code-generator/commit/e56790104ae56d6c5b48ef71823345bd09d3b835)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `ResolversUnionTypes` being used in
  `ResolversParentTypes`

  Previously, objects with mappable fields are converted to Omit format that references its own type
  group or `ResolversTypes` or `ResolversParentTypes` e.g.

  ```ts
  export type ResolversTypes = {
    Book: ResolverTypeWrapper<BookMapper>
    BookPayload: ResolversTypes['BookResult'] | ResolversTypes['StandardError']
    // Note: `result` on the next line references `ResolversTypes["Book"]`
    BookResult: ResolverTypeWrapper<
      Omit<BookResult, 'result'> & { result?: Maybe<ResolversTypes['Book']> }
    >
    StandardError: ResolverTypeWrapper<StandardError>
  }

  export type ResolversParentTypes = {
    Book: BookMapper
    BookPayload: ResolversParentTypes['BookResult'] | ResolversParentTypes['StandardError']
    // Note: `result` on the next line references `ResolversParentTypes["Book"]`
    BookResult: Omit<BookResult, 'result'> & { result?: Maybe<ResolversParentTypes['Book']> }
    StandardError: StandardError
  }
  ```

  In https://github.com/dotansimha/graphql-code-generator/pull/9069, we extracted resolver union
  types to its own group:

  ```ts
  export type ResolversUnionTypes = {
    // Note: `result` on the next line references `ResolversTypes["Book"]` which is only correct for the `ResolversTypes` case
    BookPayload:
      | (Omit<BookResult, 'result'> & { result?: Maybe<ResolversTypes['Book']> })
      | StandardError
  }

  export type ResolversTypes = {
    Book: ResolverTypeWrapper<BookMapper>
    BookPayload: ResolverTypeWrapper<ResolversUnionTypes['BookPayload']>
    BookResult: ResolverTypeWrapper<
      Omit<BookResult, 'result'> & { result?: Maybe<ResolversTypes['Book']> }
    >
    StandardError: ResolverTypeWrapper<StandardError>
  }

  export type ResolversParentTypes = {
    Book: BookMapper
    BookPayload: ResolversUnionTypes['BookPayload']
    BookResult: Omit<BookResult, 'result'> & { result?: Maybe<ResolversParentTypes['Book']> }
    StandardError: StandardError
  }
  ```

  This change creates an extra `ResolversUnionParentTypes` that is referenced by
  `ResolversParentTypes` to ensure backwards compatibility:

  ```ts
  export type ResolversUnionTypes = {
    BookPayload:
      | (Omit<BookResult, 'result'> & { result?: Maybe<ResolversParentTypes['Book']> })
      | StandardError
  }

  // ... and the reference is changed in ResolversParentTypes:
  export type ResolversParentTypes = {
    // ... other fields
    BookPayload: ResolversUnionParentTypes['BookPayload']
  }
  ```

- [#9194](https://github.com/dotansimha/graphql-code-generator/pull/9194)
  [`acb647e4e`](https://github.com/dotansimha/graphql-code-generator/commit/acb647e4efbddecf732b6e55dc47ac40c9bdaf08)
  Thanks [@dstaley](https://github.com/dstaley)! - Don't emit import statements for unused fragments

- Updated dependencies
  [[`b7dacb21f`](https://github.com/dotansimha/graphql-code-generator/commit/b7dacb21fb0ed1173d1e45120dc072e29231ed29),
  [`f104619ac`](https://github.com/dotansimha/graphql-code-generator/commit/f104619acd27c9d62a06bc577737500880731087)]:
  - @graphql-codegen/plugin-helpers@4.2.0

## 3.0.2

### Patch Changes

- [#9110](https://github.com/dotansimha/graphql-code-generator/pull/9110)
  [`ba0610bbd`](https://github.com/dotansimha/graphql-code-generator/commit/ba0610bbd4578d8a82078014766f56d8ae5fcf7a)
  Thanks [@gilgardosh](https://github.com/gilgardosh)! - Custom mappers with placeholder will apply
  omit

- [#9069](https://github.com/dotansimha/graphql-code-generator/pull/9069)
  [`4b49f6fbe`](https://github.com/dotansimha/graphql-code-generator/commit/4b49f6fbed802907b460bfb7b6e9a85f88c555bc)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Extract union types to ResolversUnionTypes

- [#8895](https://github.com/dotansimha/graphql-code-generator/pull/8895)
  [`b343626c9`](https://github.com/dotansimha/graphql-code-generator/commit/b343626c978b9ee0f14e314cea6c01ae3dad057c)
  Thanks [@benkroeger](https://github.com/benkroeger)! - Preserve .js extension when
  importDocumentNodeExternallyFrom and emitLegacyCommonJSImports is false

## 3.0.1

### Patch Changes

- [#8879](https://github.com/dotansimha/graphql-code-generator/pull/8879)
  [`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@~2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `~2.4.0`, in `dependencies`)

- [#8971](https://github.com/dotansimha/graphql-code-generator/pull/8971)
  [`6b6fe3cbc`](https://github.com/dotansimha/graphql-code-generator/commit/6b6fe3cbcc7de748754703adce0f62f3e070a098)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Always inline referenced fragments within their
  document. This prevents issues with duplicated fragments or missing fragments.

- Updated dependencies
  [[`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491),
  [`a118c307a`](https://github.com/dotansimha/graphql-code-generator/commit/a118c307a35bbb97b7cbca0f178a88276032a26c),
  [`a3309e63e`](https://github.com/dotansimha/graphql-code-generator/commit/a3309e63efed880e6f74ce6fcbf82dd3d7857a15)]:
  - @graphql-codegen/plugin-helpers@4.1.0

## 3.0.0

### Major Changes

- [#8885](https://github.com/dotansimha/graphql-code-generator/pull/8885)
  [`fd0b0c813`](https://github.com/dotansimha/graphql-code-generator/commit/fd0b0c813015cae4f6f6bda5f4c5515e544eb76d)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - drop Node.js 12 support

### Patch Changes

- [#8871](https://github.com/dotansimha/graphql-code-generator/pull/8871)
  [`fc79b65d4`](https://github.com/dotansimha/graphql-code-generator/commit/fc79b65d4914fd25ae6bd5d58ebc7ded573a08a5)
  Thanks [@B2o5T](https://github.com/B2o5T)! - eslint fixes

- Updated dependencies
  [[`fc79b65d4`](https://github.com/dotansimha/graphql-code-generator/commit/fc79b65d4914fd25ae6bd5d58ebc7ded573a08a5),
  [`fd0b0c813`](https://github.com/dotansimha/graphql-code-generator/commit/fd0b0c813015cae4f6f6bda5f4c5515e544eb76d)]:
  - @graphql-codegen/plugin-helpers@4.0.0

## 2.13.8

### Patch Changes

- [#8816](https://github.com/dotansimha/graphql-code-generator/pull/8816)
  [`a98198524`](https://github.com/dotansimha/graphql-code-generator/commit/a9819852443884b43de7c15040ccffc205f9177a)
  Thanks [@charle692](https://github.com/charle692)! - Fix issue where visitor-plugin-common emitted
  ESM imports for Operations when emitLegacyCommonJSImports is true

## 2.13.7

### Patch Changes

- [#8755](https://github.com/dotansimha/graphql-code-generator/pull/8755)
  [`eb454d06c`](https://github.com/dotansimha/graphql-code-generator/commit/eb454d06c977f11f7d4a7b0b07eb80f8fd590560)
  Thanks [@schmod](https://github.com/schmod)! - avoid using TypeScript namespace imports for enums

## 2.13.6

### Patch Changes

- [#8771](https://github.com/dotansimha/graphql-code-generator/pull/8771)
  [`ed87c782b`](https://github.com/dotansimha/graphql-code-generator/commit/ed87c782bf3292bfbee772c6962d6cbc43a9abe7)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^9.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/9.0.0)
    (from `^8.8.0`, in `dependencies`)
- Updated dependencies
  [[`ed87c782b`](https://github.com/dotansimha/graphql-code-generator/commit/ed87c782bf3292bfbee772c6962d6cbc43a9abe7),
  [`6c6b6f2df`](https://github.com/dotansimha/graphql-code-generator/commit/6c6b6f2df88a3a37b437a25320dab5590f033316)]:
  - @graphql-codegen/plugin-helpers@3.1.2

## 2.13.5

### Patch Changes

- [`46f75304a`](https://github.com/dotansimha/graphql-code-generator/commit/46f75304a69a13e8b5f58303f65c81b30a2ad96a)
  Thanks [@saihaj](https://github.com/saihaj)! - fix the version of
  `@graphql-codegen/plugin-helpers@3.1.1`

- Updated dependencies
  [[`307a5d350`](https://github.com/dotansimha/graphql-code-generator/commit/307a5d350643dd065d228b04ef3b4bd70cac0e81)]:
  - @graphql-codegen/plugin-helpers@3.1.1

## 2.13.4

### Patch Changes

- [#8686](https://github.com/dotansimha/graphql-code-generator/pull/8686)
  [`a6c2097f4`](https://github.com/dotansimha/graphql-code-generator/commit/a6c2097f4789c0cce4296ce349790ce29943ed22)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`change-case-all@1.0.15` ↗︎](https://www.npmjs.com/package/change-case-all/v/1.0.15) (from
    `1.0.14`, in `dependencies`)
- Updated dependencies
  [[`a6c2097f4`](https://github.com/dotansimha/graphql-code-generator/commit/a6c2097f4789c0cce4296ce349790ce29943ed22),
  [`f79a00e8a`](https://github.com/dotansimha/graphql-code-generator/commit/f79a00e8ae073eab426ca08795c924e716123482),
  [`c802a0c0b`](https://github.com/dotansimha/graphql-code-generator/commit/c802a0c0b775cfabc5ace3e7fb6655540c6c4d84)]:
  - @graphql-codegen/plugin-helpers@3.0.0

## 2.13.3

### Patch Changes

- [#8664](https://github.com/dotansimha/graphql-code-generator/pull/8664)
  [`62f655452`](https://github.com/dotansimha/graphql-code-generator/commit/62f6554520955dd675e11c920f35ef9bf0aaeffe)
  Thanks [@jdmoody](https://github.com/jdmoody)! - Fix issue where selection set flattening uses the
  wrong parent type

## 2.13.2

### Patch Changes

- [#8586](https://github.com/dotansimha/graphql-code-generator/pull/8586)
  [`ef4c2c9c2`](https://github.com/dotansimha/graphql-code-generator/commit/ef4c2c9c233c68830f10eb4c167c7cceead27122)
  Thanks [@levrik](https://github.com/levrik)! - Fix incompatibility between `@oneOf` input types
  and declaration kind other than `type`

## 2.13.1

### Patch Changes

- [#8525](https://github.com/dotansimha/graphql-code-generator/pull/8525)
  [`63dc8f205`](https://github.com/dotansimha/graphql-code-generator/commit/63dc8f2054e27b944f7d8dc59db8afa85760a127)
  Thanks [@charlypoly](https://github.com/charlypoly)! - remove `DetailledError`, not supported by
  Listr renderer

- Updated dependencies
  [[`63dc8f205`](https://github.com/dotansimha/graphql-code-generator/commit/63dc8f2054e27b944f7d8dc59db8afa85760a127)]:
  - @graphql-codegen/plugin-helpers@2.7.2

## 2.13.0

### Minor Changes

- [#8498](https://github.com/dotansimha/graphql-code-generator/pull/8498)
  [`a46b8d99c`](https://github.com/dotansimha/graphql-code-generator/commit/a46b8d99c797283d773ec14163c62be9c84d4c2b)
  Thanks [@charlypoly](https://github.com/charlypoly)! - Fragment masking ` $fragmentName` and
  ` $fragmentRefs` are optionals

## 2.12.2

### Patch Changes

- [#8432](https://github.com/dotansimha/graphql-code-generator/pull/8432)
  [`1bd7f771c`](https://github.com/dotansimha/graphql-code-generator/commit/1bd7f771ccb949a5a37395c7c57cb41c19340714)
  Thanks [@mvestergaard](https://github.com/mvestergaard)! - Remove extension from operations file
  import

## 2.12.1

### Patch Changes

- [#8189](https://github.com/dotansimha/graphql-code-generator/pull/8189)
  [`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- [#8185](https://github.com/dotansimha/graphql-code-generator/pull/8185)
  [`47d0a57e2`](https://github.com/dotansimha/graphql-code-generator/commit/47d0a57e27dd0d2334670bfc6c81c45e00ff4e74)
  Thanks [@chrisands](https://github.com/chrisands)! - Fix emitLegacyCommonJSImports to being passed

- Updated dependencies
  [[`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f)]:
  - @graphql-codegen/plugin-helpers@2.6.2

## 2.12.0

### Minor Changes

- 2cbcbb371: Add new flag to emit legacy common js imports. Default it will be `true` this way it
  ensure that generated code works with
  [non-compliant bundlers](https://github.com/dotansimha/graphql-code-generator/issues/8065).

  You can use the option in your config:

  ```yaml
  schema: 'schema.graphql'
   documents:
     - 'src/**/*.graphql'
   emitLegacyCommonJSImports: true
  ```

  Alternative you can use the CLI to set this option:

  ```bash
  $ codegen --config-file=config.yml --emit-legacy-common-js-imports
  ```

### Patch Changes

- Updated dependencies [2cbcbb371]
  - @graphql-codegen/plugin-helpers@2.6.0

## 2.11.1

### Patch Changes

- 525ad580b: Revert breaking change for Next.js applications that are incapable of resolving an
  import with a `.js` extension.

## 2.11.0

### Minor Changes

- 68bb30e19: Attach `.js` extension to imports starting with either a `.` or `/` character.
- d84afec09: Support TypeScript ESM modules (`"module": "node16"` and
  `"moduleResolution": "node16"`).

  [More information on the TypeScript Release Notes.](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#ecmascript-module-support-in-node-js)

### Patch Changes

- Updated dependencies [d84afec09]
- Updated dependencies [a4fe5006b]
- Updated dependencies [8e44df58b]
  - @graphql-codegen/plugin-helpers@2.5.0

## 2.10.0

### Minor Changes

- aa1e6eafd: Add @Deprecated support for input

### Patch Changes

- a42fcbfe4: docs: Swapping rootValueType with directiveContextTypes for correctness
- 8b10f22be: Ensure falsy enum values are still mapped

## 2.9.1

### Patch Changes

- d16bebacb: Update @graphql-tools/relay-operation-optimizer package;
  - Previously that package used relay-compiler@12 which has graphql v15 as a peer dependency and it
    was causing peer dependency warnings if user installs a different version of `graphql` package.
    Now we forked and released v12 under a different name and removed version range for `graphql` in
    `peerDependencies` of `relay-compiler`

## 2.9.0

### Minor Changes

- c3d7b7226: support the `@oneOf` directive on input types.

## 2.8.0

### Minor Changes

- f1fb77bd4: feat: Add option to squash exactly similar fragment types

## 2.7.6

### Patch Changes

- 9a5f31cb6: New option `onlyEnums` for Typescript

## 2.7.5

### Patch Changes

- 2966686e9: Generate $fragmentName for fragment subtypes for fragment masking

## 2.7.4

### Patch Changes

- 337fd4f77: WP: [typescript-resolvers] Add directiveContextTypes option

## 2.7.3

### Patch Changes

- 54718c039: Improve @Deprecated Enum Type developer experience

## 2.7.2

### Patch Changes

- 11d05e361: fix(resolvers): fix conflict between `typesPrefix: true` and `enumPrefix: false`

## 2.7.1

### Patch Changes

- fd55e2039: fix incorrect type generation when using the inlineFragmentTypes 'combine' option that
  resulted in generating masked fragment output.

## 2.7.0

### Minor Changes

- 1479233df: Add new `inlineFragmentTypes` mode `'mask'`, which allows generating masked fragment
  types.

## 2.6.0

### Minor Changes

- bef4376d5: fix: RequireFields generic making all other fields optional

### Patch Changes

- c8ef37ae0: fix(typescript-resolvers): Fix optional field types
- be7cb3a82: Performance work: resolvers plugins, documents loading
- Updated dependencies [754a33715]
  - @graphql-codegen/plugin-helpers@2.4.0

## 2.5.2

### Patch Changes

- 6002feb3d: Fix exports in package.json files for react-native projects
- Updated dependencies [6002feb3d]
  - @graphql-codegen/plugin-helpers@2.3.2

## 2.5.1

### Patch Changes

- a9f1f1594: Use maybeValue as default output for optionals on preResolveTypes: true
- 9ea6621ec: add missing ListType method parameters

## 2.5.0

### Minor Changes

- 97ddb487a: feat: GraphQL v16 compatibility

### Patch Changes

- Updated dependencies [97ddb487a]
  - @graphql-codegen/plugin-helpers@2.3.0

## 2.4.0

### Minor Changes

- ad02cb9b8: Fixed an issue where ResolversParentTypes referenced non-existing fields of
  ResolversParentTypes when the corresponding type was a mapped enum.

## 2.3.0

### Minor Changes

- b9e85adae: feat(visitor-plugin-common): support custom scalar type from extensions

### Patch Changes

- 3c2c847be: Fix dedupleFragments option for typescript-react-query (and possibly others)
- Updated dependencies [7c60e5acc]
  - @graphql-codegen/plugin-helpers@2.2.0

## 2.2.1

### Patch Changes

- 0b090e31a: Apply proper indentation to DirectiveArgs types

## 2.2.0

### Minor Changes

- d6c2d4c09: Allow declaring Argument and InputType field mappings based on directive annotations.

  **WARNING:** Using this option does only change the type definitions.

  For actually ensuring that a type is correct at runtime you will have to use schema transforms
  (e.g. with [@graphql-tools/utils mapSchema](https://www.graphql-tools.com/docs/schema-directives))
  that apply those rules! Otherwise, you might end up with a runtime type mismatch which could cause
  unnoticed bugs or runtime errors.

  Please use this configuration option with care!

  ```yaml
  plugins:
    config:
      directiveArgumentAndInputFieldMappings:
        asNumber: number
  ```

  ```graphql
  directive @asNumber on ARGUMENT_DEFINITION | INPUT_FIELD_DEFINITION

  input MyInput {
    id: ID! @asNumber
  }

  type User {
    id: ID!
  }

  type Query {
    user(id: ID! @asNumber): User
  }
  ```

  Usage e.g. with `typescript-resolvers`

  ```ts
  const Query: QueryResolvers = {
    user(_, args) {
      // args.id is of type 'number'
    }
  }
  ```

- 5086791ac: Allow overwriting the resolver type signature based on directive usages.

  **WARNING:** Using this option does only change the generated type definitions.

  For actually ensuring that a type is correct at runtime you will have to use schema transforms
  (e.g. with [@graphql-tools/utils mapSchema](https://www.graphql-tools.com/docs/schema-directives))
  that apply those rules! Otherwise, you might end up with a runtime type mismatch which could cause
  unnoticed bugs or runtime errors.

  Example configuration:

  ```yaml
  config:
    # This was possible before
    customResolverFn: ../resolver-types.ts#UnauthenticatedResolver
    # This is new
    directiveResolverMappings:
      authenticated: ../resolvers-types.ts#AuthenticatedResolver
  ```

  Example mapping file (`resolver-types.ts`):

  ```ts
  export type UnauthenticatedContext = {
    user: null
  }

  export type AuthenticatedContext = {
    user: { id: string }
  }

  export type UnauthenticatedResolver<TResult, TParent, _TContext, TArgs> = (
    parent: TParent,
    args: TArgs,
    context: UnauthenticatedContext,
    info: GraphQLResolveInfo
  ) => Promise<TResult> | TResult

  export type AuthenticatedResolver<TResult, TParent, _TContext, TArgs> = (
    parent: TParent,
    args: TArgs,
    context: AuthenticatedContext,
    info: GraphQLResolveInfo
  ) => Promise<TResult> | TResult
  ```

  Example Schema:

  ```graphql
  directive @authenticated on FIELD_DEFINITION

  type Query {
    yee: String
    foo: String @authenticated
  }
  ```

### Patch Changes

- feeae1c66: Do not throw an error when trying to merge inline fragment usages.

## 2.1.2

### Patch Changes

- 6470e6cc9: fix(plugin-helpers): remove unnecessary import
- 263570e50: Don't generate duplicate imports for the same identifier
- Updated dependencies [6470e6cc9]
- Updated dependencies [35199dedf]
  - @graphql-codegen/plugin-helpers@2.1.1

## 2.1.1

### Patch Changes

- aabeff181: Don't generate import statements for fragments declared in the file we're outputting to

## 2.1.0

### Minor Changes

- 290170262: add getOperationVariableName function to ClientSideBasePluginConfig class
- 440172cfe: support ESM

### Patch Changes

- 24185985a: bump graphql-tools package versions
- Updated dependencies [24185985a]
- Updated dependencies [39773f59b]
- Updated dependencies [440172cfe]
  - @graphql-codegen/plugin-helpers@2.1.0

## 2.0.0

### Major Changes

- d80efdec4: Change `preResolveTypes` default to be `true` for more readable types
- b0cb13df4: Update to latest `graphql-tools` and `graphql-config` version.

  ‼️ ‼️ ‼️ Please note ‼️ ‼️ ‼️:

  This is a breaking change since Node 10 is no longer supported in `graphql-tools`, and also no
  longer supported for Codegen packages.

### Patch Changes

- d80efdec4: Add option `inlineFragmentTypes` for deep inlining fragment types within operation
  types. This `inlineFragmentTypes` is set to `inline` by default (Previous behaviour is `combine`).

  This behavior is the better default for users that only use Fragments for building operations and
  then want to have access to all the data via the operation type (instead of accessing slices of
  the data via fragments).

- Updated dependencies [b0cb13df4]
  - @graphql-codegen/plugin-helpers@2.0.0

## 1.22.0

### Minor Changes

- 9005cc17: add `allowEnumStringTypes` option for allowing string literals as valid return types
  from resolvers in addition to enum values.\_

### Patch Changes

- df19a4ed: Allow multiple `{T}` instances in defaultMapper
- Updated dependencies [470336a1]
  - @graphql-codegen/plugin-helpers@1.18.8

## 1.21.3

### Patch Changes

- 6762aff5: Fix for array types with @skip @include directives

## 1.21.2

### Patch Changes

- 6aaecf1c: Fix issues with missing sub-fragments when skipTypename: true

## 1.21.1

### Patch Changes

- cf1e5abc: Introduce new feature for removing duplicated fragments

## 1.21.0

### Minor Changes

- 8da7dff6: Skip typechecking on generated values by casting to unknown

### Patch Changes

- dfd25caf: chore(deps): bump graphql-tools versions
- Updated dependencies [dfd25caf]
  - @graphql-codegen/plugin-helpers@1.18.7

## 1.20.0

### Minor Changes

- f0b5ea53: Add entireFieldWrapperValue configuration option, to wrap arrays
- 097bea2f: Added new configuration settings for scalars: `strictScalars` and `defaultScalarType`

### Patch Changes

- d9212aa0: fix(visitor-plugin-common): guard for a runtime type error
- Updated dependencies [d9212aa0]
  - @graphql-codegen/plugin-helpers@1.18.5

## 1.19.1

### Patch Changes

- 23862e7e: fix(naming-convention): revert and pin change-case-all dependency for workaround #3256
- Updated dependencies [23862e7e]
  - @graphql-codegen/plugin-helpers@1.18.4

## 1.19.0

### Minor Changes

- d4942d04: NEW CONFIG (`onlyResolveTypeForInterfaces`): Allow to generate only \_\_resolveType for
  interfaces

### Patch Changes

- e947f8e3: Allow to have declarationKind of type: class, interface: interface
- 29b75b1e: enhance(docs): improve docs for naming convention
- 1f6f3db6: Fix for @skip @include directives upon arrays
- 29b75b1e: enhance(namingConvention): use change-case-all instead of individual packages for naming
  convention
- Updated dependencies [29b75b1e]
  - @graphql-codegen/plugin-helpers@1.18.3

## 1.18.3

### Patch Changes

- 5749cb8a: chore: fix type-level incompatibilities of the `avoidOptionals`
- 5a12fe58: fix type error on parsing enums

## 1.18.2

### Patch Changes

- ca66569f: Fix issues with undefined calls for str.replace

## 1.18.1

### Patch Changes

- 63be0f40: Fix issues with empty interfaces causing syntax issues
- 190482a1: add support for fragment variables
- 4444348d: Correctly escape enum values defined in the GraphQLSchema object
- 142b32b3: Better support for @skip/@include directives with complex selection sets
- 42213fa0: Strip trailing whitespace from some output

## 1.18.0

### Minor Changes

- bd4bf7cf: feat(visitor-plugin-common): add ignoreEnumValuesFromSchema to ignore enum values from
  GraphQLSchema

## 1.17.22

### Patch Changes

- 64293437: Support for input lists coercion
- fd5843a7: Fixed a bug where some import namespacing is missed when generating resolver types.
- d75051f5: generate correct types for fragments with an interface type condition that are spread on
  an interface field.

## 1.17.21

### Patch Changes

- 8356f8a2: Extended behaviour to allow support in `internalResolversPrefix` flag for resolvers
  plugin

## 1.17.20

### Patch Changes

- 1183d173: Bump all packages to resolve issues with shared dependencies
- Updated dependencies [1183d173]
  - @graphql-codegen/plugin-helpers@1.18.2

## 1.17.19

### Patch Changes

- 99819bf1: Improve DocumentNode optimization for plugins that generate it
- c3b59e81: Extract buildMapperImport to external function

## 1.17.18

### Patch Changes

- faa13973: Fixed a bug in `parseMapper` that were preventing to use mappers with complex type
  usages

## 1.17.17

### Patch Changes

- 612e5e52: remove broken isTypeOf call for expanding fragments with flattenGeneratedTypes = true
- 9f2a4e2f: Expose `_hasRequiredVariables` to `buildOperation` in order to allow better type-safety
  for plugins that deals with `variables`
- 0f35e775: Fix issues with incorrect naming of operation and variables when used with typesSuffix
- Updated dependencies [eaf45d1f]
  - @graphql-codegen/plugin-helpers@1.18.1

## 1.17.16

### Patch Changes

- 92d8f876: Fixed unquoted numeric enum identifiers

## 1.17.15

### Patch Changes

- d2cde3d5: fixed isTypeOf resolvers signature
- 89a6aa80: Fixes issues with typesSuffix and arguments type name
- f603b8f8: Support unnamed queries in operation visitors
- Updated dependencies [da8bdd17]
  - @graphql-codegen/plugin-helpers@1.17.9

## 1.17.14

### Patch Changes

- 07f9b1b2: Fix a bug caused numeric enum values defined in the GraphQLSchema to be printed
  incorrectly
- 35f67120: bugfix: allow to specify mappers for GraphQL `interface` and override the default
  behaviour.

## 1.17.13

### Patch Changes

- 1d7c6432: Bump all packages to allow "^" in deps and fix compatibility issues
- 1d7c6432: Bump versions of @graphql-tools/ packages to fix issues with loading schemas and SDL
  comments
- Updated dependencies [1d7c6432]
- Updated dependencies [1d7c6432]
  - @graphql-codegen/plugin-helpers@1.17.8

## 1.17.12

### Patch Changes

- 4266a15f: Allow getDocumentNodeSignature to control the entire generation flow of the typed
  documents

## 1.17.11

### Patch Changes

- ee2b01a3: Fixes for issues with publish command

## 1.17.10

### Patch Changes

- 6cb9c96d: Fixes issues with previous release

## 1.17.9

### Patch Changes

- bccfd28c: Allow to set `gqlImport` to a clean `gql` string and skip import generating

## 1.17.8

### Patch Changes

- ce3a5798: Publish minor version to include fixes for client-side-base-visitor, required to v2 of
  ts-react-apollo plugin (for unified apollo import)
