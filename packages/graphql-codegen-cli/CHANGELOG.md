# @graphql-codegen/cli

## 8.0.1

### Patch Changes

- [#11155](https://github.com/dotansimha/graphql-code-generator/pull/11155)
  [`b5619ec`](https://github.com/dotansimha/graphql-code-generator/commit/b5619ece336b7e060f6f35979fa1d278a0affc0d)
  Thanks [@nomadical](https://github.com/nomadical)! - Send a `graphql-codegen/<version>`
  `User-Agent` header when loading schemas from a URL. A `User-Agent` set in `headers` still takes
  precedence.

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
  Thanks [@eddeee888](https://github.com/eddeee888)! - `generate()` now returns
  `Promise<FileOutput[] | void>` instead of `Promise<FileOutput[] | any>`. The result is no longer
  `any`, so consumers using the result as an array must narrow it first.

  Refs [#11071](https://github.com/dotansimha/graphql-code-generator/issues/11071)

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

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE - `config.generates` no
  longer takes `ConfiguredPlugin[]`, takes `ConfiguredOutput[]` instead

  `config.generates`'s previous typing allowed a value to be an array e.g.

  ```
  generates: {
    "src/gql/generated.ts": [{ typescript: {} }]
  }
  ```

  However, this never worked because this config is eventually passed into `normalizeOutputParam`
  which previously had this bug in the implementation:

  ```ts
  export function normalizeOutputParam(config) {
    // 0. When config is an array...
    if (isOutputConfigArray(config)) {
      // 1. `isOutputConfigArray(config)` was `Array.isArray(config)` -> returns true
      return {
        documents: [],
        schema: [],
        plugins: isConfiguredOutput(config) ? config.plugins : config // 2. ‼️ `isConfiguredOutput(config)` was `typeof config === 'object'` -> returns true. This is a bug because we are accessing `plugins` property of an array, which will ALWAYS be `undefined` -> the output is always rejected as "Invalid Codegen Configuration"
      }
    }
    if (isConfiguredOutput(config)) {
      return config
    }
    throw new Error(`Invalid "generates" config!`)
  }
  ```

  Now, an array is still accepted, but as `ConfiguredOutput[]` instead. For this major version
  release, only the first array element is used, and `@graphql-codegen/cli` logs a warning when
  there is more than one element.

  `normalizeOutputParam` now returns `ConfiguredOutput[]` instead of a single `ConfiguredOutput`.

  `@graphql-codegen/cli` also throws its "Invalid Codegen Configuration" error when a `generates`
  array is empty or its first element is not a config object. This error is now a single generic
  message, no longer naming the output file, and it shows a TypeScript `CodegenConfig` example with
  the `ConfiguredOutput` shape instead of the old YAML plugin-list example.

### Patch Changes

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/apollo-engine-loader@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/apollo-engine-loader/v/9.0.2)
    (from `^8.0.38`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/code-file-loader@^9.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/code-file-loader/v/9.0.3)
    (from `^8.1.41`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/git-loader@^9.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/git-loader/v/9.0.3)
    (from `^8.0.44`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/github-loader@^10.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/github-loader/v/10.0.3)
    (from `^9.1.11`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/graphql-file-loader@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/graphql-file-loader/v/9.0.2)
    (from `^8.1.22`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/json-file-loader@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/json-file-loader/v/9.0.2)
    (from `^8.0.36`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/load@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/load/v/9.0.2)
    (from `^8.1.19`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/merge@^10.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/merge/v/10.0.2)
    (from `^9.2.6`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/url-loader@^10.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/10.0.2)
    (from `^9.1.12`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^13.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/13.0.2)
    (from `^12.0.3`, in `dependencies`)
  - Updated dependency
    [`graphql-config@^6.0.0` ↗︎](https://www.npmjs.com/package/graphql-config/v/6.0.0) (from
    `^5.1.8`, in `dependencies`)
  - Updated dependency
    [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from
    `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0`,
    in `peerDependencies`)

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/apollo-engine-loader@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/apollo-engine-loader/v/9.0.2)
    (from `^8.0.38`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/code-file-loader@^9.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/code-file-loader/v/9.0.3)
    (from `^8.1.41`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/git-loader@^9.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/git-loader/v/9.0.3)
    (from `^8.0.44`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/github-loader@^10.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/github-loader/v/10.0.3)
    (from `^9.1.11`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/graphql-file-loader@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/graphql-file-loader/v/9.0.2)
    (from `^8.1.22`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/json-file-loader@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/json-file-loader/v/9.0.2)
    (from `^8.0.36`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/load@^9.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/load/v/9.0.2)
    (from `^8.1.19`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/merge@^10.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/merge/v/10.0.2)
    (from `^9.2.6`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/url-loader@^10.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/10.0.2)
    (from `^9.1.12`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^13.0.2` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/13.0.2)
    (from `^12.0.3`, in `dependencies`)
  - Updated dependency
    [`graphql-config@^6.0.0` ↗︎](https://www.npmjs.com/package/graphql-config/v/6.0.0) (from
    `^5.1.8`, in `dependencies`)
  - Updated dependency
    [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from
    `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0`,
    in `peerDependencies`)

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`graphql-config@^6.0.0` ↗︎](https://www.npmjs.com/package/graphql-config/v/6.0.0) (from
    `^5.1.8`, in `dependencies`)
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
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`409ffbf`](https://github.com/dotansimha/graphql-code-generator/commit/409ffbfda5c56d6f46f0e0a4045c547714df2264),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`7366c63`](https://github.com/dotansimha/graphql-code-generator/commit/7366c63b4fca59951f15d017bb939c5460ba2451),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)]:
  - @graphql-codegen/client-preset@7.0.0
  - @graphql-codegen/core@7.0.0
  - @graphql-codegen/plugin-helpers@8.0.0

## 7.4.6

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

- Updated dependencies
  [[`d8aa07f`](https://github.com/dotansimha/graphql-code-generator/commit/d8aa07fed45a2787f46da30a7ffb52651b32dc67)]:
  - @graphql-codegen/client-preset@6.2.3

## 7.4.5

### Patch Changes

- [#11043](https://github.com/dotansimha/graphql-code-generator/pull/11043)
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/apollo-engine-loader@^8.0.38` ↗︎](https://www.npmjs.com/package/@graphql-tools/apollo-engine-loader/v/8.0.38)
    (from `^8.0.28`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/code-file-loader@^8.1.41` ↗︎](https://www.npmjs.com/package/@graphql-tools/code-file-loader/v/8.1.41)
    (from `^8.1.39`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/git-loader@^8.0.44` ↗︎](https://www.npmjs.com/package/@graphql-tools/git-loader/v/8.0.44)
    (from `^8.0.32`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/github-loader@^9.1.11` ↗︎](https://www.npmjs.com/package/@graphql-tools/github-loader/v/9.1.11)
    (from `^9.0.6`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/graphql-file-loader@^8.1.22` ↗︎](https://www.npmjs.com/package/@graphql-tools/graphql-file-loader/v/8.1.22)
    (from `^8.1.11`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/json-file-loader@^8.0.36` ↗︎](https://www.npmjs.com/package/@graphql-tools/json-file-loader/v/8.0.36)
    (from `^8.0.26`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/load@^8.1.19` ↗︎](https://www.npmjs.com/package/@graphql-tools/load/v/8.1.19)
    (from `^8.1.8`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/merge@^9.2.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/merge/v/9.2.6)
    (from `^9.2.4`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/url-loader@^9.1.12` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/9.1.12)
    (from `^9.0.6`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^12.0.3` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/12.0.3)
    (from `^11.2.0`, in `dependencies`)
  - Updated dependency
    [`graphql-config@^5.1.8` ↗︎](https://www.npmjs.com/package/graphql-config/v/5.1.8) (from
    `^5.1.6`, in `dependencies`)

- [#11043](https://github.com/dotansimha/graphql-code-generator/pull/11043)
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Update `@graphql-tools/utils` to v12, and
  other `@graphql-tools/*` dependencies and `graphql-config` to releases that use it, to pick up the
  fix for [GHSA-7mx3-vvmw-hjmv](https://github.com/advisories/GHSA-7mx3-vvmw-hjmv) (prototype
  pollution in `mergeDeep`, `@graphql-tools/utils` <= 12.0.0).

  `@graphql-codegen/cli` now unwraps the `AggregateError` that newer `@graphql-tools/load` versions
  throw, so schema and document syntax errors still print the native `GraphQLError` with its file
  location.

- Updated dependencies
  [[`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c),
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c),
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c),
  [`31761f9`](https://github.com/dotansimha/graphql-code-generator/commit/31761f9e13573ea777621f857546d098f9c4489c)]:
  - @graphql-codegen/client-preset@6.2.2
  - @graphql-codegen/core@6.2.2
  - @graphql-codegen/plugin-helpers@7.4.2

## 7.4.4

### Patch Changes

- [#11025](https://github.com/dotansimha/graphql-code-generator/pull/11025)
  [`43d0f65`](https://github.com/dotansimha/graphql-code-generator/commit/43d0f65c5a0f19a9743aef875e7a2ef3fe8c6e35)
  Thanks [@BuddhaBing](https://github.com/BuddhaBing)! - Widen
  `Types.SchemaWithLoaderOptions['loader']` to accept a custom loader function
  (`CustomSchemaLoaderFn`) in addition to a path string.

  A per-entry `schema` custom loader (`{ '<pointer>': { loader, ...options } }`) is resolved by
  `@graphql-tools/load`'s `useCustomLoader`, which already accepts either a path string (resolved
  via `require()`) or a function value at runtime (`typeof loaderPointer === 'function'`). Only the
  TypeScript type restricted `loader` to `string`, forcing consumers who pass an imported loader
  function (or a class instance exposing a bound `loader` property) to cast the `schema` array to
  bypass the type error, even though it worked correctly at runtime.

  This is additive and backward compatible — `loader: string` continues to type-check exactly as
  before.

  Also fixes a schema-cache collision for function loaders in `@graphql-codegen/cli`: the cache key
  is `JSON.stringify(schemaPointerMap)`, and `JSON.stringify` drops functions, so two `generates`
  targets using different loader functions for the same pointer
  (`{ 'schema.graphql': { loader: fnA } }` vs `{ loader: fnB }`) both keyed as
  `{"schema.graphql":{}}` and the second silently reused the first's schema. Function values are now
  keyed by object identity (via the existing `getJsObjectId`), so distinct loaders load separately
  while one function reused across targets still loads once.

- [#11020](https://github.com/dotansimha/graphql-code-generator/pull/11020)
  [`82ebbb5`](https://github.com/dotansimha/graphql-code-generator/commit/82ebbb548b67eb8445cbc4ab71b782e65b29a973)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `cli` under
  `strict: true`:
  - `@graphql-codegen/cli`: `loadCodegenConfig` returns `Promise<LoadCodegenConfigResult | null>`,
    matching the `null` it resolves to when no config file is found. `YamlCliFlags` includes the
    kebab-case `ignore-no-documents`, `emit-legacy-common-js-imports` and `import-extension` flags
    that the CLI reads. `CodegenContext.filepath` is optional, and watch mode only watches the
    config file when the context has a `filepath`. `CodegenContext.getConfig()` without an argument
    returns `Types.Config`, and `getConfig(extraConfig)` returns `T & Types.Config`.
    `CodegenContext.checkModeStaleFiles` is typed as `string[]`. Adds `@types/yargs`,
    `@types/babel__generator` and `@types/babel__template` as dev dependencies.
  - `@graphql-codegen/plugin-helpers`: `normalizeInstanceOrArray` and `normalizeConfig` accept
    `null` and `undefined`, returning `[]`.

  Generated output is unchanged.

- Updated dependencies
  [[`43d0f65`](https://github.com/dotansimha/graphql-code-generator/commit/43d0f65c5a0f19a9743aef875e7a2ef3fe8c6e35),
  [`82ebbb5`](https://github.com/dotansimha/graphql-code-generator/commit/82ebbb548b67eb8445cbc4ab71b782e65b29a973),
  [`e972b6d`](https://github.com/dotansimha/graphql-code-generator/commit/e972b6d2a2a388748887d87c54fbb66617fc8f44),
  [`eae0e62`](https://github.com/dotansimha/graphql-code-generator/commit/eae0e6263d658333069784969b6e13bbabccee52),
  [`1f7566f`](https://github.com/dotansimha/graphql-code-generator/commit/1f7566f0bead301b21d4f7da49a4bc6924d07ef3)]:
  - @graphql-codegen/plugin-helpers@7.4.1
  - @graphql-codegen/client-preset@6.2.1

## 7.4.3

### Patch Changes

- [#10983](https://github.com/dotansimha/graphql-code-generator/pull/10983)
  [`8512e51`](https://github.com/dotansimha/graphql-code-generator/commit/8512e51378f6341c1a40585b6db3ef2003cc480a)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add missing --check in CLI --help config

## 7.4.2

### Patch Changes

- [#10956](https://github.com/dotansimha/graphql-code-generator/pull/10956)
  [`cec9c1c`](https://github.com/dotansimha/graphql-code-generator/commit/cec9c1c5c1b1fd42b2e41bcec0203ab6a540831f)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix dynamically-loaded plugins/presets in ESM
  builds. Previously, ESM used the bare module specifier without resolving it relative to the
  consuming project first, so a plugin only loaded if it happened to be reachable from the CLI
  package's own `node_modules`. Resolving it the same way the CJS build already does
  (`relativeRequire.resolve(mod)`) fixes that, but the resolved absolute path also has to be
  converted to a `file://` URL (`pathToFileURL(...).href`) before being passed to `import()` —
  otherwise, on Windows, the loader misparses a raw path like `C:\...` as a `c:` protocol scheme and
  throws `ERR_UNSUPPORTED_ESM_URL_SCHEME`.

- [#10966](https://github.com/dotansimha/graphql-code-generator/pull/10966)
  [`3029b60`](https://github.com/dotansimha/graphql-code-generator/commit/3029b60c671c27aa9ac2c5697c17fa02ef9ad5a9)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix lifecycle hook scripts (e.g.
  `hooks: { afterAllFileWrite: ['prettier --write'] } }`) failing on Windows when the file paths
  passed to them contain a backslash or other POSIX shell-special character. Hook arguments were
  always quoted using POSIX single-quoting, but `child_process.exec()` runs through `cmd.exe` on
  Windows by default, which doesn't strip single quotes — so the hook script received the literal
  quote characters as part of its argument and failed to find the file. Arguments are now quoted
  per-platform: POSIX quoting stays unchanged elsewhere, and Windows arguments are wrapped in double
  quotes only when they actually need it, matching `cmd.exe`'s own convention.

- [#10959](https://github.com/dotansimha/graphql-code-generator/pull/10959)
  [`7dffaae`](https://github.com/dotansimha/graphql-code-generator/commit/7dffaae29ce507c2dd0db4f3bea9eb3e173a03f6)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix the CLI reporting success (exit code `0`)
  when a `generates` output's `preset` can't be resolved. The error was shown in the terminal but
  never counted toward the run's failure state, so `allowPartialOutputs: false` (the default) never
  took effect for this case.

## 7.4.1

### Patch Changes

- [#10935](https://github.com/dotansimha/graphql-code-generator/pull/10935)
  [`fb1a7c4`](https://github.com/dotansimha/graphql-code-generator/commit/fb1a7c499e3f4f6ce5887e068ceabd270550f074)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/code-file-loader@^8.1.39` ↗︎](https://www.npmjs.com/package/@graphql-tools/code-file-loader/v/8.1.39)
    (from `^8.1.28`, in `dependencies`)

- [#10942](https://github.com/dotansimha/graphql-code-generator/pull/10942)
  [`57c3e7b`](https://github.com/dotansimha/graphql-code-generator/commit/57c3e7b2574f6c9451ec618957acdf73564441de)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/merge@^9.2.4` ↗︎](https://www.npmjs.com/package/@graphql-tools/merge/v/9.2.4)
    (from `^9.0.6`, in `dependencies`)

- [#10942](https://github.com/dotansimha/graphql-code-generator/pull/10942)
  [`57c3e7b`](https://github.com/dotansimha/graphql-code-generator/commit/57c3e7b2574f6c9451ec618957acdf73564441de)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Bump `@graphql-tools/merge` from `^9.0.6` to
  `^9.2.4`.

- [#10935](https://github.com/dotansimha/graphql-code-generator/pull/10935)
  [`fb1a7c4`](https://github.com/dotansimha/graphql-code-generator/commit/fb1a7c499e3f4f6ce5887e068ceabd270550f074)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix a Windows-specific `import()` failure on
  absolute paths when loading a schema/document from a `.js`/`.cjs`/`.mjs` file (via
  `@graphql-tools/code-file-loader`), and when loading modules passed to that loader's own `require`
  option. Node's dynamic `import()` rejects raw absolute Windows paths (the drive letter is parsed
  as a URL scheme). Fixed by bumping `@graphql-tools/code-file-loader` to `8.1.39`, which contains
  the upstream fix
  ([ardatan/graphql-tools#8421](https://github.com/ardatan/graphql-tools/pull/8421)).

- [#10936](https://github.com/dotansimha/graphql-code-generator/pull/10936)
  [`9521c0c`](https://github.com/dotansimha/graphql-code-generator/commit/9521c0cba30c1378fc13acfceef3cc9c3e9c82e6)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix watch mode's generated `ignore` glob
  patterns using the platform path separator (`\` on Windows), which `@parcel/watcher` never
  matched, so generated output files were watched (and could re-trigger builds) instead of being
  ignored. Ignore patterns are now always forward-slash, as `@parcel/watcher` expects.

  Also fixes the test suite's `TempDir.clean()` helper on Windows, where `rimraf.sync()` rejected
  its own glob-style cleanup pattern as containing illegal path characters; now passes
  `{ glob: true }`. This is a test-only change (`tests/utils.ts` is not part of the published
  package) included here since it was needed to get the suite green on Windows alongside the
  watch-mode fix.

## 7.4.0

### Minor Changes

- [#10928](https://github.com/dotansimha/graphql-code-generator/pull/10928)
  [`90229a5`](https://github.com/dotansimha/graphql-code-generator/commit/90229a5406ffeaa16422a0172340fcb53b94b1b9)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add
  `contentComparison?: 'cache-first' | 'disk'` to control disk-vs-cache write comparison in watch
  mode.

  In watch mode the CLI caches the hash of the content it last wrote per file and compares new
  output against that cached hash to skip redundant writes. This assumes generated output is a pure
  function of the codegen inputs. An output whose content depends on the file's existing content
  (e.g. a preset that reads the file and rewrites part of it) breaks that assumption: if the file is
  changed on disk and codegen regenerates content identical to a previous run, the cached hash still
  matches and the write is skipped, so the on-disk change is never corrected.

  `contentComparison: 'disk'` opts an output into comparing the generated content against the file
  on disk instead of the in-memory record of what codegen last wrote, so the file is rewritten when
  it was changed externally. It can be set:
  - by a preset, on the `GenerateOptions` it returns from `buildGeneratesSection`, or
  - on the output config (`generates[output].contentComparison`) for any output, including plain
    plugin outputs without a preset.

  When both are present, the preset's value takes precedence. The default, `'cache-first'`, keeps
  the existing in-memory-cache behaviour for outputs that are a pure function of their inputs.

### Patch Changes

- [#10930](https://github.com/dotansimha/graphql-code-generator/pull/10930)
  [`448431a`](https://github.com/dotansimha/graphql-code-generator/commit/448431a6c4bdbfeb68d7e4a3c3d417139f2e1565)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `overwrite` being ignored for
  preset-based `generates` outputs.

  A `generates` entry that used a preset and set `overwrite` (e.g.
  `overwrite: { removeStaleFiles: false }`) had that setting silently ignored, so in watch mode its
  generated files could still be deleted as stale.

  The CLI resolved `overwrite` per generated file by looking the file's path up in
  `config.generates`. That fails for a preset: its `generates` entry is keyed by the preset's
  `baseOutputDir`, not by any generated file's path (and a preset can emit files outside that
  directory), and the lookup additionally required a `plugins` key that preset entries don't have.
  Both cases fell through to the global `config.overwrite` (default `true`).

- Updated dependencies
  [[`90229a5`](https://github.com/dotansimha/graphql-code-generator/commit/90229a5406ffeaa16422a0172340fcb53b94b1b9),
  [`448431a`](https://github.com/dotansimha/graphql-code-generator/commit/448431a6c4bdbfeb68d7e4a3c3d417139f2e1565)]:
  - @graphql-codegen/plugin-helpers@7.3.0

## 7.3.1

### Patch Changes

- [#10924](https://github.com/dotansimha/graphql-code-generator/pull/10924)
  [`0c8f5ba`](https://github.com/dotansimha/graphql-code-generator/commit/0c8f5ba763b6cfb714814d1666f066dbdb91ef02)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix profiler output not being written to the
  filesystem in watch mode (`--profile --watch`)

  The profiler trace was only written on the non-watch code path, after the watch-mode early return,
  so a profiled watch session never produced a `codegen-*.json` file.

  The profiler now writes a fresh trace file after the initial run and after every rebuild, with
  each file containing only that run's events. A failed rebuild does not produce a trace and its
  events are discarded so they don't leak into the next successful run.

  The `Profiler` now owns its own trace lifecycle:
  - a new `clear()` method starts a new trace
  - a new `outputName` property provides the filename for the current trace (`null` for the noop
    profiler)
  - filename generation was removed from `CodegenContext`

- Updated dependencies
  [[`0c8f5ba`](https://github.com/dotansimha/graphql-code-generator/commit/0c8f5ba763b6cfb714814d1666f066dbdb91ef02)]:
  - @graphql-codegen/plugin-helpers@7.2.1

## 7.3.0

### Minor Changes

- [#10921](https://github.com/dotansimha/graphql-code-generator/pull/10921)
  [`58cdb31`](https://github.com/dotansimha/graphql-code-generator/commit/58cdb31a4acfa88a3cf7bfcf188de894495c7e1c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Extend `overwrite` with
  `overwrite.removeStaleFiles` and `overwrite.updateExistingFiles`

  `overwrite` was being used to both remove stale files in watch mode and update existing files.
  Some plugins such as Server Preset may dynamically return files to write between watch runs (for
  performance purposes).

  The `overwrite` can now take an object with `overwrite.removeStaleFiles` and
  `overwrite.updateExistingFiles` fields to allow granular control over actions.

  This is not a breaking change because `overwrite=true|false` still works.

### Patch Changes

- Updated dependencies
  [[`58cdb31`](https://github.com/dotansimha/graphql-code-generator/commit/58cdb31a4acfa88a3cf7bfcf188de894495c7e1c)]:
  - @graphql-codegen/plugin-helpers@7.2.0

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
  [[`959915f`](https://github.com/dotansimha/graphql-code-generator/commit/959915ffa3d01411a0e8b02a15529fafdd47f6b2),
  [`959915f`](https://github.com/dotansimha/graphql-code-generator/commit/959915ffa3d01411a0e8b02a15529fafdd47f6b2),
  [`959915f`](https://github.com/dotansimha/graphql-code-generator/commit/959915ffa3d01411a0e8b02a15529fafdd47f6b2)]:
  - @graphql-codegen/client-preset@6.1.0
  - @graphql-codegen/core@6.2.0
  - @graphql-codegen/plugin-helpers@7.1.0

## 7.1.3

### Patch Changes

- [#10335](https://github.com/dotansimha/graphql-code-generator/pull/10335)
  [`3280ace`](https://github.com/dotansimha/graphql-code-generator/commit/3280ace4505dcadf5398b6cbf157a8c8d7a713c2)
  Thanks [@Diluka](https://github.com/Diluka)! - Fix graphql-config loading order to correctly
  detect codegen projects

  Previously, a `graphql-config` file like this failed:

  ```yml
  projects:
    default:
      schema: 'default/schema.graphql'
    project1:
      schema: 'project1/schema.graphql'
      extensions:
        codegen:
          generates:
            'project1/__generated__/types.ts':
              plugins: ['typescript']
  ```

  This is because the `default` project doesn't have a `codegen` extension, which caused previous
  logic to short circuit before reading `project1`'s config.

  The fix reads every named project first, before reading the `default` project to exhaustively go
  through every single project.

## 7.1.2

### Patch Changes

- [#10861](https://github.com/dotansimha/graphql-code-generator/pull/10861)
  [`a2e1093`](https://github.com/dotansimha/graphql-code-generator/commit/a2e109397eda1bdee51864eb3e713afce5ef7771)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix CLI's `require` flag when resolving
  module issue in ESM in native Windows

## 7.1.1

### Patch Changes

- [#10858](https://github.com/dotansimha/graphql-code-generator/pull/10858)
  [`3fa901b`](https://github.com/dotansimha/graphql-code-generator/commit/3fa901b23ad6d3ef0522d2d8121d654bcacbd65d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix --version flag

## 7.1.0

### Minor Changes

- [#10855](https://github.com/dotansimha/graphql-code-generator/pull/10855)
  [`cfc4fc3`](https://github.com/dotansimha/graphql-code-generator/commit/cfc4fc3e659bf34df7e114c7f02eda583b2d0918)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add
  disableFederationDirectiveAndScalarInjection config to better support Federation v2

### Patch Changes

- Updated dependencies
  [[`cbf9544`](https://github.com/dotansimha/graphql-code-generator/commit/cbf95443b41bda82852d0396f3ab15310e22e2ae)]:
  - @graphql-codegen/core@6.1.0

## 7.0.1

### Patch Changes

- [#10848](https://github.com/dotansimha/graphql-code-generator/pull/10848)
  [`f3ce427`](https://github.com/dotansimha/graphql-code-generator/commit/f3ce427e251c45b87f462a4584381a76989c628d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/client-preset@workspace:^` ↗︎](https://www.npmjs.com/package/@graphql-codegen/client-preset/v/workspace:^)
    (from `^6.0.0`, in `dependencies`)

- [#10849](https://github.com/dotansimha/graphql-code-generator/pull/10849)
  [`55a4742`](https://github.com/dotansimha/graphql-code-generator/commit/55a47421273ac795c516a011c257c5af159880cb)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/core@workspace:^` ↗︎](https://www.npmjs.com/package/@graphql-codegen/core/v/workspace:^)
    (from `^6.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-codegen/plugin-helpers@workspace:^` ↗︎](https://www.npmjs.com/package/@graphql-codegen/plugin-helpers/v/workspace:^)
    (from `^7.0.0`, in `dependencies`)
- Updated dependencies
  [[`f3ce427`](https://github.com/dotansimha/graphql-code-generator/commit/f3ce427e251c45b87f462a4584381a76989c628d),
  [`55a4742`](https://github.com/dotansimha/graphql-code-generator/commit/55a47421273ac795c516a011c257c5af159880cb),
  [`55a4742`](https://github.com/dotansimha/graphql-code-generator/commit/55a47421273ac795c516a011c257c5af159880cb),
  [`f3ce427`](https://github.com/dotansimha/graphql-code-generator/commit/f3ce427e251c45b87f462a4584381a76989c628d)]:
  - @graphql-codegen/client-preset@6.0.1
  - @graphql-codegen/core@6.0.1

## 7.0.0

### Major Changes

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
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Set `noSilentErrors: true`
  by default

  When multiple files match documents pattern, and there are syntax errors in some but not others,
  then the operations with errors are not included in the loaded documents list by default
  (`noSilentErrors: false`). This is annoying for users as there is no feedback loop during
  development.

  `noSilentErrors: true` is used as the default for Codegen users to make the feedback loop faster.
  It can still overriden in Codegen Config if desired.

### Patch Changes

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@inquirer/prompts@^8.3.2` ↗︎](https://www.npmjs.com/package/@inquirer/prompts/v/8.3.2) (from
    `^7.8.2`, in `dependencies`)
  - Updated dependency [`chalk@^5.6.0` ↗︎](https://www.npmjs.com/package/chalk/v/5.6.0) (from
    `^4.1.0`, in `dependencies`)
  - Updated dependency [`debounce@^3.0.0` ↗︎](https://www.npmjs.com/package/debounce/v/3.0.0) (from
    `^2.0.0`, in `dependencies`)
  - Updated dependency
    [`detect-indent@^7.0.0` ↗︎](https://www.npmjs.com/package/detect-indent/v/7.0.0) (from `^6.0.0`,
    in `dependencies`)
  - Updated dependency [`listr2@^10.2.1` ↗︎](https://www.npmjs.com/package/listr2/v/10.2.1) (from
    `^9.0.0`, in `dependencies`)
  - Updated dependency [`log-symbols@^7.0.0` ↗︎](https://www.npmjs.com/package/log-symbols/v/7.0.0)
    (from `^4.0.0`, in `dependencies`)
  - Updated dependency [`ts-log@^3.0.0` ↗︎](https://www.npmjs.com/package/ts-log/v/3.0.0) (from
    `^2.2.3`, in `dependencies`)
  - Updated dependency [`yargs@^18.0.0` ↗︎](https://www.npmjs.com/package/yargs/v/18.0.0) (from
    `^17.0.0`, in `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency [`chalk@^5.6.0` ↗︎](https://www.npmjs.com/package/chalk/v/5.6.0) (from
    `^4.1.0`, in `dependencies`)
  - Updated dependency [`debounce@^3.0.0` ↗︎](https://www.npmjs.com/package/debounce/v/3.0.0) (from
    `^2.0.0`, in `dependencies`)
  - Updated dependency
    [`detect-indent@^7.0.0` ↗︎](https://www.npmjs.com/package/detect-indent/v/7.0.0) (from `^6.0.0`,
    in `dependencies`)
  - Updated dependency [`listr2@^10.2.1` ↗︎](https://www.npmjs.com/package/listr2/v/10.2.1) (from
    `^9.0.0`, in `dependencies`)
  - Updated dependency [`log-symbols@^7.0.0` ↗︎](https://www.npmjs.com/package/log-symbols/v/7.0.0)
    (from `^4.0.0`, in `dependencies`)
  - Updated dependency [`ts-log@^3.0.0` ↗︎](https://www.npmjs.com/package/ts-log/v/3.0.0) (from
    `^2.2.3`, in `dependencies`)
  - Updated dependency [`yargs@^18.0.0` ↗︎](https://www.npmjs.com/package/yargs/v/18.0.0) (from
    `^17.0.0`, in `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@inquirer/prompts@^8.3.2` ↗︎](https://www.npmjs.com/package/@inquirer/prompts/v/8.3.2) (from
    `^7.8.2`, in `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Use ESM for CLI instead of CJS;

  For backwards compatibility; `graphql-codegen-esm` is reserved, and also `graphql-codegen-cjs` is
  added for users who want to use CJS.

  So the commands are;
  - `graphql-codegen` - ESM version, default
  - `graphql-codegen-esm` - ESM version, same as above, but reserved for backwards compatibility
  - `graphql-codegen-cjs` - CJS version, for users who want to use CJS, but not recommended for new
    users. Will be removed in the future.
  - `gql-gen` - ESM version, same as `graphql-codegen`
  - `graphql-code-generator` - ESM version, same as `graphql-codegen` and `gql-gen`

- Updated dependencies
  [[`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29),
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)]:
  - @graphql-codegen/client-preset@6.0.0
  - @graphql-codegen/plugin-helpers@7.0.0
  - @graphql-codegen/core@6.0.0

## 6.3.1

### Patch Changes

- [#10737](https://github.com/dotansimha/graphql-code-generator/pull/10737)
  [`be85118`](https://github.com/dotansimha/graphql-code-generator/commit/be851189b89ef15b51a3e91a4c04af97754c8bcb)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix issue where same SDL in different
  documents are ignored when handling documents vs externalDocuments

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

- Updated dependencies
  [[`9a66574`](https://github.com/dotansimha/graphql-code-generator/commit/9a665749cfa271dcf1b36f9047ececeb9a62ea8a),
  [`9a66574`](https://github.com/dotansimha/graphql-code-generator/commit/9a665749cfa271dcf1b36f9047ececeb9a62ea8a),
  [`9a66574`](https://github.com/dotansimha/graphql-code-generator/commit/9a665749cfa271dcf1b36f9047ececeb9a62ea8a),
  [`e65d303`](https://github.com/dotansimha/graphql-code-generator/commit/e65d3036475cc1e3cb05a8367d30a5092b20080e)]:
  - @graphql-codegen/client-preset@5.3.0
  - @graphql-codegen/core@5.0.2
  - @graphql-codegen/plugin-helpers@6.3.0

## 6.2.1

### Patch Changes

- [#10618](https://github.com/dotansimha/graphql-code-generator/pull/10618)
  [`e804925`](https://github.com/dotansimha/graphql-code-generator/commit/e804925361f326fe2fc7a2ee3f6db950bcd79dab)
  Thanks [@PalmerTurley34](https://github.com/PalmerTurley34)! - Honor per-output preset
  `importExtension` and `emitLegacyCommonJSImports` config instead of always using the root config
  values.

## 6.2.0

### Minor Changes

- [#10617](https://github.com/dotansimha/graphql-code-generator/pull/10617)
  [`8c4db2a`](https://github.com/dotansimha/graphql-code-generator/commit/8c4db2abd0578d7b1c9b4197dfa41dae3ef6252b)
  Thanks [@ikusakov2](https://github.com/ikusakov2)! - Allow GraphQLSchema to be passed directly to
  generate({schema: ...}) function

### Patch Changes

- Updated dependencies
  [[`8c4db2a`](https://github.com/dotansimha/graphql-code-generator/commit/8c4db2abd0578d7b1c9b4197dfa41dae3ef6252b)]:
  - @graphql-codegen/plugin-helpers@6.2.0

## 6.1.3

### Patch Changes

- [#10619](https://github.com/dotansimha/graphql-code-generator/pull/10619)
  [`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/apollo-engine-loader@^8.0.28` ↗︎](https://www.npmjs.com/package/@graphql-tools/apollo-engine-loader/v/8.0.28)
    (from `^8.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/code-file-loader@^8.1.28` ↗︎](https://www.npmjs.com/package/@graphql-tools/code-file-loader/v/8.1.28)
    (from `^8.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/git-loader@^8.0.32` ↗︎](https://www.npmjs.com/package/@graphql-tools/git-loader/v/8.0.32)
    (from `^8.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/github-loader@^9.0.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/github-loader/v/9.0.6)
    (from `^9.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/graphql-file-loader@^8.1.11` ↗︎](https://www.npmjs.com/package/@graphql-tools/graphql-file-loader/v/8.1.11)
    (from `^8.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/json-file-loader@^8.0.26` ↗︎](https://www.npmjs.com/package/@graphql-tools/json-file-loader/v/8.0.26)
    (from `^8.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/load@^8.1.8` ↗︎](https://www.npmjs.com/package/@graphql-tools/load/v/8.1.8)
    (from `^8.1.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/url-loader@^9.0.6` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/9.0.6)
    (from `^9.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^11.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/11.0.0)
    (from `^10.0.0`, in `dependencies`)
  - Updated dependency
    [`graphql-config@^5.1.6` ↗︎](https://www.npmjs.com/package/graphql-config/v/5.1.6) (from
    `^5.1.1`, in `dependencies`)
- Updated dependencies
  [[`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072),
  [`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072),
  [`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072)]:
  - @graphql-codegen/client-preset@5.2.4
  - @graphql-codegen/core@5.0.1
  - @graphql-codegen/plugin-helpers@6.1.1

## 6.1.2

### Patch Changes

- [#10590](https://github.com/dotansimha/graphql-code-generator/pull/10590)
  [`e173e11`](https://github.com/dotansimha/graphql-code-generator/commit/e173e113331cd279fb9dec51203d8c5a34915999)
  Thanks [@ya2s](https://github.com/ya2s)! - Fix GraphQL Config loading to forward nested
  `extensions.codegen.config` options when loading schemas/documents, matching `codegen.ts`
  behavior.

## 6.1.1

### Patch Changes

- [#10569](https://github.com/dotansimha/graphql-code-generator/pull/10569)
  [`8cb7d43`](https://github.com/dotansimha/graphql-code-generator/commit/8cb7d4369d35bc6b71750d53385949ffddd072a7)
  Thanks [@etr2460](https://github.com/etr2460)! - fix(graphql-codegen-cli): Don't hang when 0 CPUs
  are found

  Fixes generation when 0 CPUs are returned by os.cpus(), which occurs in sandbox environments.

## 6.1.0

### Minor Changes

- [#10510](https://github.com/dotansimha/graphql-code-generator/pull/10510)
  [`9e70bcb`](https://github.com/dotansimha/graphql-code-generator/commit/9e70bcbf5390e815a6844f1965b04056e5d8e670)
  Thanks [@nickmessing](https://github.com/nickmessing)! - add importExtension configuration option

### Patch Changes

- Updated dependencies
  [[`9e70bcb`](https://github.com/dotansimha/graphql-code-generator/commit/9e70bcbf5390e815a6844f1965b04056e5d8e670)]:
  - @graphql-codegen/plugin-helpers@6.1.0
  - @graphql-codegen/client-preset@5.2.0

## 6.0.2

### Patch Changes

- [#10430](https://github.com/dotansimha/graphql-code-generator/pull/10430)
  [`aad7f03`](https://github.com/dotansimha/graphql-code-generator/commit/aad7f03bf812d671d3c60ff21be0b3b8da55d79f)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/github-loader@^9.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/github-loader/v/9.0.0)
    (from `^8.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/url-loader@^9.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/9.0.0)
    (from `^8.0.0`, in `dependencies`)
- Updated dependencies []:
  - @graphql-codegen/client-preset@5.1.2

## 6.0.1

### Patch Changes

- [#10468](https://github.com/dotansimha/graphql-code-generator/pull/10468)
  [`cb1b9d9`](https://github.com/dotansimha/graphql-code-generator/commit/cb1b9d99c413a96fde6c9af0b2315b3ad721ee4e)
  Thanks [@eddeee888](https://github.com/eddeee888)! - In watch mode, do not write output on failure

  Previously, on partial or full failure, watch mode still write to output. However, since the
  output'd be an empty array, it will then call `removeStaleFiles` internally to remove all
  previously generated files.

  This patch puts a temporary fix to avoid writing output on any failure to fix the described
  behaviour.

  This also means the `config.allowPartialOutputs` does not work in watch mode for now.

## 6.0.0

### Major Changes

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Drop @graphql-tools/prisma-loader

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `allowPartialOutputs` flag to partially
  write successful generation to files

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Migrate inquirer to @inquirer/prompts

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Bump dependencies major versions:
  - cosmiconfig v9
  - debounce v2
  - jiti v2.3

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Bump listr2 to v9

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Drop Node 18 support

### Patch Changes

- Updated dependencies
  [[`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)]:
  - @graphql-codegen/plugin-helpers@6.0.0
  - @graphql-codegen/client-preset@5.0.0
  - @graphql-codegen/core@5.0.0

## 5.0.7

### Patch Changes

- [#10150](https://github.com/dotansimha/graphql-code-generator/pull/10150)
  [`e324382`](https://github.com/dotansimha/graphql-code-generator/commit/e3243824cfe0d7ab463cf0d5a6455715510959be)
  Thanks [@ArminWiebigke](https://github.com/ArminWiebigke)! - Allow functions to be passed as valid
  values for `UrlSchemaOptions.customFetch`. This was already possible, but the type definitions did
  not reflect that correctly.

- [#10358](https://github.com/dotansimha/graphql-code-generator/pull/10358)
  [`157c823`](https://github.com/dotansimha/graphql-code-generator/commit/157c8236320f00b06c470e2289315179119d4504)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Remove extraneous error stacktrace if fails
  to load `@parcel/watcher`

- Updated dependencies
  [[`e324382`](https://github.com/dotansimha/graphql-code-generator/commit/e3243824cfe0d7ab463cf0d5a6455715510959be),
  [`98392fc`](https://github.com/dotansimha/graphql-code-generator/commit/98392fc5d91035b5b5b0ffdefd78d0398762a523)]:
  - @graphql-codegen/plugin-helpers@5.1.1
  - @graphql-codegen/client-preset@4.8.2

## 5.0.6

### Patch Changes

- [#10338](https://github.com/dotansimha/graphql-code-generator/pull/10338)
  [`5d1c4e1`](https://github.com/dotansimha/graphql-code-generator/commit/5d1c4e127d860ff89590fd3a1d01493b3289ad00)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix ignoreNoDocuments=true swallowing all
  errors

- [#10333](https://github.com/dotansimha/graphql-code-generator/pull/10333)
  [`10ab58d`](https://github.com/dotansimha/graphql-code-generator/commit/10ab58dbc183dff460c410ffc7cc759186f91d4c)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Improve syntax error messages whilst loading
  schema/document

- Updated dependencies
  [[`c5efba3`](https://github.com/dotansimha/graphql-code-generator/commit/c5efba34a7b422720be9ce32937dd19fb0784bae)]:
  - @graphql-codegen/client-preset@4.8.1

## 5.0.5

### Patch Changes

- [#10282](https://github.com/dotansimha/graphql-code-generator/pull/10282)
  [`7d7760d`](https://github.com/dotansimha/graphql-code-generator/commit/7d7760d55c21a99417c38ce5e77a6de22b5effcc)
  Thanks [@oprypkhantc](https://github.com/oprypkhantc)! - Fix watcher watching project root when
  schema URL is used

## 5.0.4

### Patch Changes

- [#10248](https://github.com/dotansimha/graphql-code-generator/pull/10248)
  [`72eb86f`](https://github.com/dotansimha/graphql-code-generator/commit/72eb86f49bd86da6308d80f9401bcc09478ca886)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.10.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.10.0)
    (from `^0.9.20`, in `dependencies`)

- [#10227](https://github.com/dotansimha/graphql-code-generator/pull/10227)
  [`6f1741a`](https://github.com/dotansimha/graphql-code-generator/commit/6f1741af03689f8146178637ecabec18347e9331)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix schema pointers type to allow an array of
  pointers

- Updated dependencies
  [[`8737dd8`](https://github.com/dotansimha/graphql-code-generator/commit/8737dd86b4ce3d14234a515fa494736bf7ec35dd),
  [`ed71811`](https://github.com/dotansimha/graphql-code-generator/commit/ed71811ace083be61c575609e361c629ed7c1740)]:
  - @graphql-codegen/client-preset@4.6.0

## 5.0.3

### Patch Changes

- [#10069](https://github.com/dotansimha/graphql-code-generator/pull/10069)
  [`8bb34e7`](https://github.com/dotansimha/graphql-code-generator/commit/8bb34e7cd23a8891313828291c9f2edd6a3b67bc)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.9.20` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.9.20)
    (from `^0.8.0`, in `dependencies`)
  - Updated dependency
    [`graphql-config@^5.1.1` ↗︎](https://www.npmjs.com/package/graphql-config/v/5.1.1) (from
    `^5.0.2`, in `dependencies`)

- [`e0092b5`](https://github.com/dotansimha/graphql-code-generator/commit/e0092b548f51c95be19c232515cf9a72873e7b83)
  Thanks [@ardatan](https://github.com/ardatan)! - Bump whatwg-node and graphql-config

- Updated dependencies
  [[`8471a18`](https://github.com/dotansimha/graphql-code-generator/commit/8471a180cd61dc03dedace87876c5973b09b35f8),
  [`67e7556`](https://github.com/dotansimha/graphql-code-generator/commit/67e75561a3e862f26cfbb40e8ec5a08f821f9ddf)]:
  - @graphql-codegen/client-preset@4.4.0

## 5.0.2

### Patch Changes

- [#9813](https://github.com/dotansimha/graphql-code-generator/pull/9813)
  [`4e69568`](https://github.com/dotansimha/graphql-code-generator/commit/4e6956899c96f8954cea8d5bbe32aa35a70cc653)
  Thanks [@saihaj](https://github.com/saihaj)! - bumping for a release

- Updated dependencies
  [[`4e69568`](https://github.com/dotansimha/graphql-code-generator/commit/4e6956899c96f8954cea8d5bbe32aa35a70cc653)]:
  - @graphql-codegen/client-preset@4.2.2
  - @graphql-codegen/core@4.0.2
  - @graphql-codegen/plugin-helpers@5.0.3

## 5.0.1

### Patch Changes

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - dependencies updates:
  - Added dependency
    [`@graphql-codegen/client-preset@^4.1.0` ↗︎](https://www.npmjs.com/package/@graphql-codegen/client-preset/v/4.1.0)
    (to `dependencies`)

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - ignore events in `.git` directory

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - Surface error occurring during import of
  @parcel/watcher

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - Include @graphql-codegen/client-preset in
  @graphql-codegen/cli by default

- [#9811](https://github.com/dotansimha/graphql-code-generator/pull/9811)
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)
  Thanks [@saihaj](https://github.com/saihaj)! - fix watcher unable to find highest common directory
  on Windows

- Updated dependencies
  [[`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975),
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975),
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975),
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)]:
  - @graphql-codegen/client-preset@4.2.0
  - @graphql-codegen/core@4.0.1
  - @graphql-codegen/plugin-helpers@5.0.2

## 5.0.0

### Major Changes

- [#9506](https://github.com/dotansimha/graphql-code-generator/pull/9506)
  [`dd9c7e148`](https://github.com/dotansimha/graphql-code-generator/commit/dd9c7e14872f48592e530ff0d646449a5cb722b4)
  Thanks [@valkum](https://github.com/valkum)! - Make @parcel/watcher optional

### Patch Changes

- [#9513](https://github.com/dotansimha/graphql-code-generator/pull/9513)
  [`fdd19d24d`](https://github.com/dotansimha/graphql-code-generator/commit/fdd19d24df21d3257f3e969b79856d18b6f73123)
  Thanks [@cichelero](https://github.com/cichelero)! - Update yaml dependency to 2.3.1

- Updated dependencies
  [[`bb1e0e96e`](https://github.com/dotansimha/graphql-code-generator/commit/bb1e0e96ed9d519684630cd7ea53869b48b4632e)]:
  - @graphql-codegen/plugin-helpers@5.0.1

## 4.0.1

### Patch Changes

- [#9479](https://github.com/dotansimha/graphql-code-generator/pull/9479)
  [`0aa444b5d`](https://github.com/dotansimha/graphql-code-generator/commit/0aa444b5d092565c321643a55fb05c7301e303bf)
  Thanks [@gilgardosh](https://github.com/gilgardosh)! - dependencies updates:
  - Updated dependency
    [`graphql-config@^5.0.2` ↗︎](https://www.npmjs.com/package/graphql-config/v/5.0.2) (from
    `^5.0.1`, in `dependencies`)

- [#9479](https://github.com/dotansimha/graphql-code-generator/pull/9479)
  [`0aa444b5d`](https://github.com/dotansimha/graphql-code-generator/commit/0aa444b5d092565c321643a55fb05c7301e303bf)
  Thanks [@gilgardosh](https://github.com/gilgardosh)! - Update graphql-config to v^5.0.2

## 4.0.0

### Major Changes

- [`bb66c2a31`](https://github.com/dotansimha/graphql-code-generator/commit/bb66c2a31985c1375912ccd6b2b02933f313c9c0)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Require Node.js `>= 16`. Drop support for Node.js
  14

### Patch Changes

- [#9449](https://github.com/dotansimha/graphql-code-generator/pull/9449)
  [`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`graphql-config@^5.0.0` ↗︎](https://www.npmjs.com/package/graphql-config/v/5.0.0) (from
    `^4.5.0`, in `dependencies`)

- [#9449](https://github.com/dotansimha/graphql-code-generator/pull/9449)
  [`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/apollo-engine-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/apollo-engine-loader/v/8.0.0)
    (from `^7.3.6`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/code-file-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/code-file-loader/v/8.0.0)
    (from `^7.3.17`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/git-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/git-loader/v/8.0.0)
    (from `^7.2.13`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/github-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/github-loader/v/8.0.0)
    (from `^7.3.28`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/graphql-file-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/graphql-file-loader/v/8.0.0)
    (from `^7.5.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/json-file-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/json-file-loader/v/8.0.0)
    (from `^7.4.1`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/load@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/load/v/8.0.0)
    (from `^7.8.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/prisma-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/prisma-loader/v/8.0.0)
    (from `^7.2.69`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/url-loader@^8.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/url-loader/v/8.0.0)
    (from `^7.17.17`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/utils@^10.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/10.0.0)
    (from `^9.0.0`, in `dependencies`)
  - Updated dependency [`cosmiconfig@^8.1.3` ↗︎](https://www.npmjs.com/package/cosmiconfig/v/8.1.3)
    (from `^7.0.0`, in `dependencies`)
  - Updated dependency
    [`graphql-config@^5.0.1` ↗︎](https://www.npmjs.com/package/graphql-config/v/5.0.1) (from
    `^4.5.0`, in `dependencies`)

- [#9371](https://github.com/dotansimha/graphql-code-generator/pull/9371)
  [`d431f426e`](https://github.com/dotansimha/graphql-code-generator/commit/d431f426eb594b820ac712b9f5c616f4badf6bff)
  Thanks [@Axxxx0n](https://github.com/Axxxx0n)! - Fixed option ignoreNoDocuments when using graphql
  configs

- [#9275](https://github.com/dotansimha/graphql-code-generator/pull/9275)
  [`2a5da5894`](https://github.com/dotansimha/graphql-code-generator/commit/2a5da589468eb5970587187adae9892ff1f13134)
  Thanks [@milesrichardson](https://github.com/milesrichardson)! - Trigger rebuilds in watch mode
  while respecting rules of precedence and negation, both in terms of global (top-level) config vs.
  local (per-output target) config, and in terms of watch patterns (higher priority) vs.
  documents/schemas (lower priority). This fixes an issue with overly-aggressive rebuilds during
  watch mode.

- Updated dependencies
  [[`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2),
  [`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2),
  [`f46803a8c`](https://github.com/dotansimha/graphql-code-generator/commit/f46803a8c70840280529a52acbb111c865712af2),
  [`63827fabe`](https://github.com/dotansimha/graphql-code-generator/commit/63827fabede76b2380d40392aba2a3ccb099f0c4),
  [`bb66c2a31`](https://github.com/dotansimha/graphql-code-generator/commit/bb66c2a31985c1375912ccd6b2b02933f313c9c0)]:
  - @graphql-codegen/core@4.0.0
  - @graphql-codegen/plugin-helpers@5.0.0

## 3.3.1

### Patch Changes

- [#9267](https://github.com/dotansimha/graphql-code-generator/pull/9267)
  [`183749346`](https://github.com/dotansimha/graphql-code-generator/commit/1837493464e0b661520deb38c1e5cbd5ed46f978)
  Thanks [@milesrichardson](https://github.com/milesrichardson)! - Fix watch mode to listen to
  longest common directory prefix of relevant files, rather than only files below the current
  working directory (fixes #9266).

- [#9280](https://github.com/dotansimha/graphql-code-generator/pull/9280)
  [`ca1d72c40`](https://github.com/dotansimha/graphql-code-generator/commit/ca1d72c408a5f45ecdb17d556e1a3f7d6811cdf4)
  Thanks [@saihaj](https://github.com/saihaj)! - fix the default output directory for init command

## 3.3.0

### Minor Changes

- [#9151](https://github.com/dotansimha/graphql-code-generator/pull/9151)
  [`b7dacb21f`](https://github.com/dotansimha/graphql-code-generator/commit/b7dacb21fb0ed1173d1e45120dc072e29231ed29)
  Thanks
  [@'./user/schema.mappers#UserMapper',](https://github.com/'./user/schema.mappers#UserMapper',)! -
  Add `watchPattern` config option for `generates` sections.

  By default, `watch` mode automatically watches all GraphQL schema and document files. This means
  when a change is detected, Codegen CLI is run.

  A user may want to run Codegen CLI when non-schema and non-document files are changed. Each
  `generates` section now has a `watchPattern` option to allow more file patterns to be added to the
  list of patterns to watch.

  In the example below, mappers are exported from `schema.mappers.ts` files. We want to re-run
  Codegen if the content of `*.mappers.ts` files change because they change the generated types
  file. To solve this, we can add mapper file patterns to watch using the glob pattern used for
  schema and document files.

  ```ts
  // codegen.ts
  const config: CodegenConfig = {
    schema: 'src/schema/**/*.graphql',
    generates: {
      'src/schema/types.ts': {
        plugins: ['typescript', 'typescript-resolvers'],
        config: {
          mappers: {

            Book: './book/schema.mappers#BookMapper',
          },
        }
        watchPattern: 'src/schema/**/*.mappers.ts', // Watches mapper files in `watch` mode. Use an array for multiple patterns e.g. `['src/*.pattern1.ts','src/*.pattern2.ts']`
      },
    },
  };
  ```

  Then, run Codegen CLI in `watch` mode:

  ```shell
  pnpm graphql-codegen --watch
  ```

  Now, updating `*.mappers.ts` files re-runs Codegen! 🎉

  Note: `watchPattern` is only used in `watch` mode i.e. running CLI with `--watch` flag.

### Patch Changes

- Updated dependencies
  [[`b7dacb21f`](https://github.com/dotansimha/graphql-code-generator/commit/b7dacb21fb0ed1173d1e45120dc072e29231ed29),
  [`f104619ac`](https://github.com/dotansimha/graphql-code-generator/commit/f104619acd27c9d62a06bc577737500880731087)]:
  - @graphql-codegen/plugin-helpers@4.2.0

## 3.2.2

### Patch Changes

- [#9086](https://github.com/dotansimha/graphql-code-generator/pull/9086)
  [`a34cef35b`](https://github.com/dotansimha/graphql-code-generator/commit/a34cef35b4cbbe83c54bd92f88882b325df173fd)
  Thanks [@beerose](https://github.com/beerose)! - dependencies updates:
  - Updated dependency
    [`graphql-config@^4.5.0` ↗︎](https://www.npmjs.com/package/graphql-config/v/4.5.0) (from
    `^4.4.0`, in `dependencies`)
  - Added dependency [`jiti@^1.17.1` ↗︎](https://www.npmjs.com/package/jiti/v/1.17.1) (to
    `dependencies`)
  - Removed dependency
    [`cosmiconfig-typescript-loader@^4.3.0` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/4.3.0)
    (from `dependencies`)
  - Removed dependency [`ts-node@^10.9.1` ↗︎](https://www.npmjs.com/package/ts-node/v/10.9.1) (from
    `dependencies`)

- [#9086](https://github.com/dotansimha/graphql-code-generator/pull/9086)
  [`a34cef35b`](https://github.com/dotansimha/graphql-code-generator/commit/a34cef35b4cbbe83c54bd92f88882b325df173fd)
  Thanks [@beerose](https://github.com/beerose)! - Support `codegen.ts` in ESM projects

## 3.2.1

### Patch Changes

- [#9051](https://github.com/dotansimha/graphql-code-generator/pull/9051)
  [`f7313f7ca`](https://github.com/dotansimha/graphql-code-generator/commit/f7313f7cabd81ee708e3345b2934aeeb978f65a3)
  Thanks [@saihaj](https://github.com/saihaj)! - dependencies updates:
  - Added dependency [`micromatch@^4.0.5` ↗︎](https://www.npmjs.com/package/micromatch/v/4.0.5) (to
    `dependencies`)

- [#9051](https://github.com/dotansimha/graphql-code-generator/pull/9051)
  [`f7313f7ca`](https://github.com/dotansimha/graphql-code-generator/commit/f7313f7cabd81ee708e3345b2934aeeb978f65a3)
  Thanks [@saihaj](https://github.com/saihaj)! - only run generate for files that users have listed
  in config to avoid running this over every change that codegen is not supposed to execute

## 3.2.0

### Minor Changes

- [#9009](https://github.com/dotansimha/graphql-code-generator/pull/9009)
  [`288ed0977`](https://github.com/dotansimha/graphql-code-generator/commit/288ed097745f9c06dd74a9398a050866caa3942a)
  Thanks [@saihaj](https://github.com/saihaj)! - use @parcel/watcher for improved watch
  functionality

### Patch Changes

- [#9009](https://github.com/dotansimha/graphql-code-generator/pull/9009)
  [`288ed0977`](https://github.com/dotansimha/graphql-code-generator/commit/288ed097745f9c06dd74a9398a050866caa3942a)
  Thanks [@saihaj](https://github.com/saihaj)! - dependencies updates:
  - Added dependency
    [`@parcel/watcher@^2.1.0` ↗︎](https://www.npmjs.com/package/@parcel/watcher/v/2.1.0) (to
    `dependencies`)
  - Removed dependency [`chokidar@^3.5.2` ↗︎](https://www.npmjs.com/package/chokidar/v/3.5.2) (from
    `dependencies`)

## 3.1.0

### Minor Changes

- [#8893](https://github.com/dotansimha/graphql-code-generator/pull/8893)
  [`a118c307a`](https://github.com/dotansimha/graphql-code-generator/commit/a118c307a35bbb97b7cbca0f178a88276032a26c)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - It is no longer mandatory to declare an empty
  plugins array when using a preset

- [#8723](https://github.com/dotansimha/graphql-code-generator/pull/8723)
  [`a3309e63e`](https://github.com/dotansimha/graphql-code-generator/commit/a3309e63efed880e6f74ce6fcbf82dd3d7857a15)
  Thanks [@kazekyo](https://github.com/kazekyo)! - Introduce a new feature called DocumentTransform.

  DocumentTransform is a functionality that allows you to modify `documents` before they are
  processed by plugins. You can use functions passed to the `documentTransforms` option to make
  changes to GraphQL documents.

  To use this feature, you can write `documentTransforms` as follows:

  ```ts
  import type { CodegenConfig } from '@graphql-codegen/cli'

  const config: CodegenConfig = {
    schema: 'https://localhost:4000/graphql',
    documents: ['src/**/*.tsx'],
    generates: {
      './src/gql/': {
        preset: 'client',
        documentTransforms: [
          {
            transform: ({ documents }) => {
              // Make some changes to the documents
              return documents
            }
          }
        ]
      }
    }
  }
  export default config
  ```

  For instance, to remove a `@localOnlyDirective` directive from `documents`, you can write the
  following code:

  ```js
  import type { CodegenConfig } from '@graphql-codegen/cli'
  import { visit } from 'graphql'

  const config: CodegenConfig = {
    schema: 'https://localhost:4000/graphql',
    documents: ['src/**/*.tsx'],
    generates: {
      './src/gql/': {
        preset: 'client',
        documentTransforms: [
          {
            transform: ({ documents }) => {
              return documents.map(documentFile => {
                documentFile.document = visit(documentFile.document, {
                  Directive: {
                    leave(node) {
                      if (node.name.value === 'localOnlyDirective') return null
                    }
                  }
                })
                return documentFile
              })
            }
          }
        ]
      }
    }
  }
  export default config
  ```

  DocumentTransform can also be specified by file name. You can create a custom file for a specific
  transformation and pass it to `documentTransforms`.

  Let's create the document transform as a file:

  ```js
  module.exports = {
    transform: ({ documents }) => {
      // Make some changes to the documents
      return documents
    }
  }
  ```

  Then, you can specify the file name as follows:

  ```ts
  import type { CodegenConfig } from '@graphql-codegen/cli'

  const config: CodegenConfig = {
    schema: 'https://localhost:4000/graphql',
    documents: ['src/**/*.tsx'],
    generates: {
      './src/gql/': {
        preset: 'client',
        documentTransforms: ['./my-document-transform.js']
      }
    }
  }
  export default config
  ```

### Patch Changes

- [#9000](https://github.com/dotansimha/graphql-code-generator/pull/9000)
  [`4c422ccf6`](https://github.com/dotansimha/graphql-code-generator/commit/4c422ccf6384cfb0d0949ebe5567923973b1a044)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.8.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.8.0) (from
    `^0.6.0`, in `dependencies`)
- Updated dependencies
  [[`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491),
  [`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491),
  [`a118c307a`](https://github.com/dotansimha/graphql-code-generator/commit/a118c307a35bbb97b7cbca0f178a88276032a26c),
  [`a3309e63e`](https://github.com/dotansimha/graphql-code-generator/commit/a3309e63efed880e6f74ce6fcbf82dd3d7857a15)]:
  - @graphql-codegen/core@3.1.0
  - @graphql-codegen/plugin-helpers@4.1.0

## 3.0.0

### Major Changes

- [#8885](https://github.com/dotansimha/graphql-code-generator/pull/8885)
  [`fd0b0c813`](https://github.com/dotansimha/graphql-code-generator/commit/fd0b0c813015cae4f6f6bda5f4c5515e544eb76d)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - drop Node.js 12 support

### Patch Changes

- [#8883](https://github.com/dotansimha/graphql-code-generator/pull/8883)
  [`321d5112e`](https://github.com/dotansimha/graphql-code-generator/commit/321d5112e802fd1d96daf556095b102a81763804)
  Thanks [@Solo-steven](https://github.com/Solo-steven)! - Fix PluckConfig overwrite problem.

- Updated dependencies
  [[`fc79b65d4`](https://github.com/dotansimha/graphql-code-generator/commit/fc79b65d4914fd25ae6bd5d58ebc7ded573a08a5),
  [`fd0b0c813`](https://github.com/dotansimha/graphql-code-generator/commit/fd0b0c813015cae4f6f6bda5f4c5515e544eb76d)]:
  - @graphql-codegen/core@3.0.0
  - @graphql-codegen/plugin-helpers@4.0.0

## 2.16.5

### Patch Changes

- [#8865](https://github.com/dotansimha/graphql-code-generator/pull/8865)
  [`e4d073b16`](https://github.com/dotansimha/graphql-code-generator/commit/e4d073b16f904e0879a3d15774ddc9826b0ab5e5)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/core@^2.6.8` ↗︎](https://www.npmjs.com/package/@graphql-codegen/core/v/2.6.8)
    (from `2.6.8`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/load@^7.8.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/load/v/7.8.0)
    (from `7.8.0`, in `dependencies`)
  - Updated dependency
    [`cosmiconfig-typescript-loader@^4.3.0` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/4.3.0)
    (from `4.3.0`, in `dependencies`)
  - Updated dependency
    [`graphql-config@^4.4.0` ↗︎](https://www.npmjs.com/package/graphql-config/v/4.4.0) (from `4.4.0`,
    in `dependencies`)
  - Added dependency [`ts-node@^10.9.1` ↗︎](https://www.npmjs.com/package/ts-node/v/10.9.1) (to
    `dependencies`)
  - Removed dependency [`ts-node@>=10` ↗︎](https://www.npmjs.com/package/ts-node/v/10.0.0) (from
    `peerDependencies`)

- [#8808](https://github.com/dotansimha/graphql-code-generator/pull/8808)
  [`884d25c4e`](https://github.com/dotansimha/graphql-code-generator/commit/884d25c4edb099a46bffb23ffd935abec7d14f80)
  Thanks [@rwu823](https://github.com/rwu823)! - fix: `gqlMagicComment` type

- [#8865](https://github.com/dotansimha/graphql-code-generator/pull/8865)
  [`e4d073b16`](https://github.com/dotansimha/graphql-code-generator/commit/e4d073b16f904e0879a3d15774ddc9826b0ab5e5)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - move ts-node from peer dependencies to dependencies

## 2.16.4

### Patch Changes

- [#8770](https://github.com/dotansimha/graphql-code-generator/pull/8770)
  [`4774247e9`](https://github.com/dotansimha/graphql-code-generator/commit/4774247e9d29838075660d0e08c6b3c6ea57689f)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`graphql-config@4.4.0` ↗︎](https://www.npmjs.com/package/graphql-config/v/4.4.0) (from `4.3.6`,
    in `dependencies`)

- [#8790](https://github.com/dotansimha/graphql-code-generator/pull/8790)
  [`fe12b4826`](https://github.com/dotansimha/graphql-code-generator/commit/fe12b4826d666ef69c38cd72bdd44f1bb262caf6)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.6.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.6.0) (from
    `^0.5.0`, in `dependencies`)

## 2.16.3

### Patch Changes

- [#8779](https://github.com/dotansimha/graphql-code-generator/pull/8779)
  [`ad5d83313`](https://github.com/dotansimha/graphql-code-generator/commit/ad5d83313fe146f0593df7ae2efa3c35459e577a)
  Thanks [@louisscruz](https://github.com/louisscruz)! - add ts-node as a peerDependency

## 2.16.2

### Patch Changes

- [#8715](https://github.com/dotansimha/graphql-code-generator/pull/8715)
  [`b1512a59a`](https://github.com/dotansimha/graphql-code-generator/commit/b1512a59a0195c1f67a7e87d6a450e98d115df39)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`cosmiconfig-typescript-loader@4.2.0` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/4.2.0)
    (from `4.1.1`, in `dependencies`)

- [#8729](https://github.com/dotansimha/graphql-code-generator/pull/8729)
  [`e6ff224fb`](https://github.com/dotansimha/graphql-code-generator/commit/e6ff224fb70cab38e30a963eb9135b2f6257e46c)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`cosmiconfig-typescript-loader@4.3.0` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/4.3.0)
    (from `4.2.0`, in `dependencies`)

- [#8771](https://github.com/dotansimha/graphql-code-generator/pull/8771)
  [`ed87c782b`](https://github.com/dotansimha/graphql-code-generator/commit/ed87c782bf3292bfbee772c6962d6cbc43a9abe7)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/utils@^9.0.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/utils/v/9.0.0)
    (from `^8.9.0`, in `dependencies`)

- [#8765](https://github.com/dotansimha/graphql-code-generator/pull/8765)
  [`a9c5414d2`](https://github.com/dotansimha/graphql-code-generator/commit/a9c5414d2ca4d0138eed3d14b0c22046128607dc)
  Thanks [@aniketdd](https://github.com/aniketdd)! - update @graphql-tools/prisma-loader

- Updated dependencies
  [[`ed87c782b`](https://github.com/dotansimha/graphql-code-generator/commit/ed87c782bf3292bfbee772c6962d6cbc43a9abe7),
  [`6c6b6f2df`](https://github.com/dotansimha/graphql-code-generator/commit/6c6b6f2df88a3a37b437a25320dab5590f033316)]:
  - @graphql-codegen/plugin-helpers@3.1.2

## 2.16.1

### Patch Changes

- Updated dependencies
  [[`307a5d350`](https://github.com/dotansimha/graphql-code-generator/commit/307a5d350643dd065d228b04ef3b4bd70cac0e81),
  [`46f75304a`](https://github.com/dotansimha/graphql-code-generator/commit/46f75304a69a13e8b5f58303f65c81b30a2ad96a)]:
  - @graphql-codegen/plugin-helpers@3.1.1
  - @graphql-codegen/core@2.6.8

## 2.16.0

### Minor Changes

- [#8662](https://github.com/dotansimha/graphql-code-generator/pull/8662)
  [`c0183810f`](https://github.com/dotansimha/graphql-code-generator/commit/c0183810f0178aec6f49ab8a6f35f7adc4d9f13e)
  Thanks [@jantimon](https://github.com/jantimon)! - the life cycle hook beforeOneFileWrite is now
  able to modify the generated content

### Patch Changes

- Updated dependencies
  [[`c0183810f`](https://github.com/dotansimha/graphql-code-generator/commit/c0183810f0178aec6f49ab8a6f35f7adc4d9f13e)]:
  - @graphql-codegen/plugin-helpers@3.1.0

## 2.15.1

### Patch Changes

- [#8673](https://github.com/dotansimha/graphql-code-generator/pull/8673)
  [`a07b6d6c1`](https://github.com/dotansimha/graphql-code-generator/commit/a07b6d6c1b05b2f77efb398b05d29130bae429e9)
  Thanks [@saihaj](https://github.com/saihaj)! - dependencies updates:
  - Removed dependency [`ansi-escapes@^4.3.1` ↗︎](https://www.npmjs.com/package/ansi-escapes/v/4.3.1)
    (from `dependencies`)

- [#8706](https://github.com/dotansimha/graphql-code-generator/pull/8706)
  [`8ff9b41bd`](https://github.com/dotansimha/graphql-code-generator/commit/8ff9b41bd9323b6f3dde2014fecc4fd39c6a26fc)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.5.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.5.0) (from
    `^0.3.0`, in `dependencies`)

- [#8661](https://github.com/dotansimha/graphql-code-generator/pull/8661)
  [`f79a00e8a`](https://github.com/dotansimha/graphql-code-generator/commit/f79a00e8ae073eab426ca08795c924e716123482)
  Thanks [@jantimon](https://github.com/jantimon)! - refactor hook execution

- [#8652](https://github.com/dotansimha/graphql-code-generator/pull/8652)
  [`c802a0c0b`](https://github.com/dotansimha/graphql-code-generator/commit/c802a0c0b775cfabc5ace3e7fb6655540c6c4d84)
  Thanks [@jantimon](https://github.com/jantimon)! - improve typings for life cycle hooks

- Updated dependencies
  [[`a6c2097f4`](https://github.com/dotansimha/graphql-code-generator/commit/a6c2097f4789c0cce4296ce349790ce29943ed22),
  [`f79a00e8a`](https://github.com/dotansimha/graphql-code-generator/commit/f79a00e8ae073eab426ca08795c924e716123482),
  [`c802a0c0b`](https://github.com/dotansimha/graphql-code-generator/commit/c802a0c0b775cfabc5ace3e7fb6655540c6c4d84)]:
  - @graphql-codegen/plugin-helpers@3.0.0
  - @graphql-codegen/core@2.6.7

## 2.15.0

### Minor Changes

- [#8590](https://github.com/dotansimha/graphql-code-generator/pull/8590)
  [`2c7fa51c6`](https://github.com/dotansimha/graphql-code-generator/commit/2c7fa51c628a0337f2abfe1b91fe00c6d5fbe749)
  Thanks [@Diizzayy](https://github.com/Diizzayy)! - register TypeScriptLoader when needed

## 2.14.1

### Patch Changes

- [#8642](https://github.com/dotansimha/graphql-code-generator/pull/8642)
  [`5afa923e8`](https://github.com/dotansimha/graphql-code-generator/commit/5afa923e8e4e8db9bbd602e8abf6a193761a282d)
  Thanks [@jantimon](https://github.com/jantimon)! - faster type generation

- [#8653](https://github.com/dotansimha/graphql-code-generator/pull/8653)
  [`d0bc51283`](https://github.com/dotansimha/graphql-code-generator/commit/d0bc51283bb7e496f8933511a8ff5ac2ba547bc8)
  Thanks [@saihaj](https://github.com/saihaj)! - fix bad concurrency config

## 2.14.0

### Minor Changes

- [#8647](https://github.com/dotansimha/graphql-code-generator/pull/8647)
  [`40a6761a6`](https://github.com/dotansimha/graphql-code-generator/commit/40a6761a602fca592c6f4f0653c819e8debe007b)
  Thanks [@charlypoly](https://github.com/charlypoly)! - Enable support for loading TS files with
  import assertions

### Patch Changes

- [#8647](https://github.com/dotansimha/graphql-code-generator/pull/8647)
  [`40a6761a6`](https://github.com/dotansimha/graphql-code-generator/commit/40a6761a602fca592c6f4f0653c819e8debe007b)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/code-file-loader@^7.3.13` ↗︎](https://www.npmjs.com/package/@graphql-tools/code-file-loader/v/7.3.13)
    (from `^7.3.1`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/git-loader@^7.2.13` ↗︎](https://www.npmjs.com/package/@graphql-tools/git-loader/v/7.2.13)
    (from `^7.2.1`, in `dependencies`)
  - Updated dependency
    [`@graphql-tools/github-loader@^7.3.20` ↗︎](https://www.npmjs.com/package/@graphql-tools/github-loader/v/7.3.20)
    (from `^7.3.6`, in `dependencies`)

## 2.13.12

### Patch Changes

- Updated dependencies
  [[`45eb2b18a`](https://github.com/dotansimha/graphql-code-generator/commit/45eb2b18adf25366248bf8d67ef696431db5ee0e),
  [`45eb2b18a`](https://github.com/dotansimha/graphql-code-generator/commit/45eb2b18adf25366248bf8d67ef696431db5ee0e)]:
  - @graphql-codegen/core@2.6.6

## 2.13.11

### Patch Changes

- [#8556](https://github.com/dotansimha/graphql-code-generator/pull/8556)
  [`64e553c3f`](https://github.com/dotansimha/graphql-code-generator/commit/64e553c3f62618a2aedf122d292e2700fd93d6e1)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/core@2.6.4` ↗︎](https://www.npmjs.com/package/@graphql-codegen/core/v/2.6.4)
    (from `2.6.3`, in `dependencies`)
- Updated dependencies
  [[`64e553c3f`](https://github.com/dotansimha/graphql-code-generator/commit/64e553c3f62618a2aedf122d292e2700fd93d6e1)]:
  - @graphql-codegen/core@2.6.5

## 2.13.10

### Patch Changes

- Updated dependencies
  [[`516170ef6`](https://github.com/dotansimha/graphql-code-generator/commit/516170ef6cb636c950d560ddf12fa1d2f7ee1c57),
  [`516170ef6`](https://github.com/dotansimha/graphql-code-generator/commit/516170ef6cb636c950d560ddf12fa1d2f7ee1c57)]:
  - @graphql-codegen/core@2.6.4

## 2.13.9

### Patch Changes

- [#8525](https://github.com/dotansimha/graphql-code-generator/pull/8525)
  [`63dc8f205`](https://github.com/dotansimha/graphql-code-generator/commit/63dc8f2054e27b944f7d8dc59db8afa85760a127)
  Thanks [@charlypoly](https://github.com/charlypoly)! - remove `DetailledError`, not supported by
  Listr renderer

- Updated dependencies
  [[`63dc8f205`](https://github.com/dotansimha/graphql-code-generator/commit/63dc8f2054e27b944f7d8dc59db8afa85760a127)]:
  - @graphql-codegen/core@2.6.3
  - @graphql-codegen/plugin-helpers@2.7.2

## 2.13.8

### Patch Changes

- [#8535](https://github.com/dotansimha/graphql-code-generator/pull/8535)
  [`88aa38ff9`](https://github.com/dotansimha/graphql-code-generator/commit/88aa38ff9eb94b66d783a4af3116d9d3313fdbfd)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Updated dependency
    [`@graphql-tools/load@7.8.0` ↗︎](https://www.npmjs.com/package/@graphql-tools/load/v/7.8.0) (from
    `^7.7.1`, in `dependencies`)

- [#8535](https://github.com/dotansimha/graphql-code-generator/pull/8535)
  [`88aa38ff9`](https://github.com/dotansimha/graphql-code-generator/commit/88aa38ff9eb94b66d783a4af3116d9d3313fdbfd)
  Thanks [@charlypoly](https://github.com/charlypoly)! - Upgrade `@graphql-tools/load` to get
  benefits of debug mode

## 2.13.7

### Patch Changes

- [#8481](https://github.com/dotansimha/graphql-code-generator/pull/8481)
  [`8473682c4`](https://github.com/dotansimha/graphql-code-generator/commit/8473682c48559382b0a3edd4a494aeaf1c5b99ff)
  Thanks [@charlypoly](https://github.com/charlypoly)! - ensure to generate `codegen.ts` in a
  typescript setup

## 2.13.6

### Patch Changes

- [#8383](https://github.com/dotansimha/graphql-code-generator/pull/8383)
  [`c4d9566c7`](https://github.com/dotansimha/graphql-code-generator/commit/c4d9566c792413fa26a537bce268a547c61e5f13)
  Thanks [@vhenzl](https://github.com/vhenzl)! - Fix `executeHooks` to quote args for shell command

## 2.13.5

### Patch Changes

- [#8452](https://github.com/dotansimha/graphql-code-generator/pull/8452)
  [`cb1f93618`](https://github.com/dotansimha/graphql-code-generator/commit/cb1f93618b3c92cd092b740973d2469c232c2c00)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Updated dependency
    [`graphql-config@4.3.6` ↗︎](https://www.npmjs.com/package/graphql-config/v/4.3.6) (from `^4.3.5`,
    in `dependencies`)

- [#8452](https://github.com/dotansimha/graphql-code-generator/pull/8452)
  [`cb1f93618`](https://github.com/dotansimha/graphql-code-generator/commit/cb1f93618b3c92cd092b740973d2469c232c2c00)
  Thanks [@charlypoly](https://github.com/charlypoly)! - conflict with `graphql-config` also using
  TypeScriptLoader(), causing a double `ts-node` register.

## 2.13.4

### Patch Changes

- [#8441](https://github.com/dotansimha/graphql-code-generator/pull/8441)
  [`6785f7f0d`](https://github.com/dotansimha/graphql-code-generator/commit/6785f7f0df6b3eb14d30abf37924791c45a4d586)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Added dependency
    [`cosmiconfig-typescript-loader@4.1.1` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/4.1.1)
    (to `dependencies`)
  - Removed dependency
    [`cosmiconfig-typescript-swc-loader@0.0.2` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-swc-loader/v/0.0.2)
    (from `dependencies`)

- [#8441](https://github.com/dotansimha/graphql-code-generator/pull/8441)
  [`6785f7f0d`](https://github.com/dotansimha/graphql-code-generator/commit/6785f7f0df6b3eb14d30abf37924791c45a4d586)
  Thanks [@charlypoly](https://github.com/charlypoly)! - fix(cli): revert to
  `cosmiconfig-typescript-loader`

## 2.13.3

### Patch Changes

- [#8415](https://github.com/dotansimha/graphql-code-generator/pull/8415)
  [`15d500776`](https://github.com/dotansimha/graphql-code-generator/commit/15d50077680ff96a8d09cc65acd2f82683e67fb5)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Added dependency
    [`cosmiconfig-typescript-swc-loader@0.0.2` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-swc-loader/v/0.0.2)
    (to `dependencies`)
  - Removed dependency
    [`cosmiconfig-typescript-loader@4.0.0` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/4.0.0)
    (from `dependencies`)

- [#8415](https://github.com/dotansimha/graphql-code-generator/pull/8415)
  [`15d500776`](https://github.com/dotansimha/graphql-code-generator/commit/15d50077680ff96a8d09cc65acd2f82683e67fb5)
  Thanks [@charlypoly](https://github.com/charlypoly)! - feat(cli): drop peerDep on "typescript" by
  using `cosmiconfig-typescript-swc-loader`

## 2.13.2

### Patch Changes

- [#8427](https://github.com/dotansimha/graphql-code-generator/pull/8427)
  [`5524ac447`](https://github.com/dotansimha/graphql-code-generator/commit/5524ac447612ff05bfd68f4b758dfcd0fa9e7356)
  Thanks [@charlypoly](https://github.com/charlypoly)! - Fix issue with `graphql-codegen init`
  installation wizard

## 2.13.1

### Patch Changes

- [#8405](https://github.com/dotansimha/graphql-code-generator/pull/8405)
  [`7f7e52bc2`](https://github.com/dotansimha/graphql-code-generator/commit/7f7e52bc22749d1dd6946510856103ab683a1807)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Removed dependency
    [`@graphql-codegen/client-preset@1.0.1` ↗︎](https://www.npmjs.com/package/@graphql-codegen/client-preset/v/1.0.1)
    (from `dependencies`)

- [#8405](https://github.com/dotansimha/graphql-code-generator/pull/8405)
  [`7f7e52bc2`](https://github.com/dotansimha/graphql-code-generator/commit/7f7e52bc22749d1dd6946510856103ab683a1807)
  Thanks [@charlypoly](https://github.com/charlypoly)! - remove `@graphql-codegen/client-preset`
  direct dependency

## 2.13.0

### Minor Changes

- [#8302](https://github.com/dotansimha/graphql-code-generator/pull/8302)
  [`876844e76`](https://github.com/dotansimha/graphql-code-generator/commit/876844e7644a917172f09b3c4eb54a2f4c90e4c6)
  Thanks [@charlypoly](https://github.com/charlypoly)! - **`@graphql-codegen/gql-tag-operations` and
  `@graphql-codegen/gql-tag-operations-preset`**

  Introduce a `gqlTagName` configuration option

  ***

  **`@graphql-codegen/client-preset`**

  New preset for GraphQL Code Generator v3, more information on the RFC:
  https://github.com/dotansimha/graphql-code-generator/issues/8296

  ***

  **`@graphql-codegen/cli`**

  Update init wizard with 3.0 recommendations (`codegen.ts`, `client` preset)

### Patch Changes

- [#8302](https://github.com/dotansimha/graphql-code-generator/pull/8302)
  [`876844e76`](https://github.com/dotansimha/graphql-code-generator/commit/876844e7644a917172f09b3c4eb54a2f4c90e4c6)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/plugin-helpers@^2.6.2` ↗︎](https://www.npmjs.com/package/@graphql-codegen/plugin-helpers/v/2.6.2)
    (from `^2.7.1`, in `dependencies`)
  - Updated dependency
    [`@whatwg-node/fetch@^0.3.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/0.3.0) (from
    `^0.4.0`, in `dependencies`)
  - Updated dependency
    [`cosmiconfig-typescript-loader@4.0.0` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/4.0.0)
    (from `^4.0.0`, in `dependencies`)
  - Added dependency
    [`@babel/generator@^7.18.13` ↗︎](https://www.npmjs.com/package/@babel/generator/v/7.18.13) (to
    `dependencies`)
  - Added dependency
    [`@babel/template@^7.18.10` ↗︎](https://www.npmjs.com/package/@babel/template/v/7.18.10) (to
    `dependencies`)
  - Added dependency
    [`@babel/types@^7.18.13` ↗︎](https://www.npmjs.com/package/@babel/types/v/7.18.13) (to
    `dependencies`)
  - Added dependency
    [`@graphql-codegen/client-preset@1.0.1-alpha-20220823170145-c93d8aee3` ↗︎](https://www.npmjs.com/package/@graphql-codegen/client-preset/v/1.0.1)
    (to `dependencies`)
- Updated dependencies
  [[`876844e76`](https://github.com/dotansimha/graphql-code-generator/commit/876844e7644a917172f09b3c4eb54a2f4c90e4c6)]:
  - @graphql-codegen/client-preset@1.0.1

## 2.12.2

### Patch Changes

- [#8384](https://github.com/dotansimha/graphql-code-generator/pull/8384)
  [`9d3eedaea`](https://github.com/dotansimha/graphql-code-generator/commit/9d3eedaea6a5a505a8f693378bed44a1648a3a37)
  Thanks [@charlypoly](https://github.com/charlypoly)! - CLI: properly print error that occurred
  during hook execution

## 2.12.1

### Patch Changes

- [#8335](https://github.com/dotansimha/graphql-code-generator/pull/8335)
  [`3e121d92e`](https://github.com/dotansimha/graphql-code-generator/commit/3e121d92ebd563a82dbc367cd3e9194ebe5ca1ee)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.4.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/null) (from
    `^0.3.0`, in `dependencies`)

- [#8368](https://github.com/dotansimha/graphql-code-generator/pull/8368)
  [`4113b1bd3`](https://github.com/dotansimha/graphql-code-generator/commit/4113b1bd39f3d32759c68a292e8492a0dd4f7371)
  Thanks [@charlypoly](https://github.com/charlypoly)! - fix(cli): support ApolloEngine loader in
  TypeScript config

- Updated dependencies
  [[`4113b1bd3`](https://github.com/dotansimha/graphql-code-generator/commit/4113b1bd39f3d32759c68a292e8492a0dd4f7371)]:
  - @graphql-codegen/plugin-helpers@2.7.1

## 2.12.0

### Minor Changes

- [#8301](https://github.com/dotansimha/graphql-code-generator/pull/8301)
  [`2ed21a471`](https://github.com/dotansimha/graphql-code-generator/commit/2ed21a471f8de58ecafebf4bf64b3c32cee24d2f)
  Thanks [@charlypoly](https://github.com/charlypoly)! - Introduces support for TypeScript config
  file and a new preset lifecycle (required for `client-preset`)

### Patch Changes

- [#8291](https://github.com/dotansimha/graphql-code-generator/pull/8291)
  [`d8b4012e1`](https://github.com/dotansimha/graphql-code-generator/commit/d8b4012e1fdbdcff6f9e62365b57426cef578d9a)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`graphql-config@^4.3.5` ↗︎](https://www.npmjs.com/package/graphql-config/v/null) (from `^4.3.4`,
    in `dependencies`)

- [#8301](https://github.com/dotansimha/graphql-code-generator/pull/8301)
  [`2ed21a471`](https://github.com/dotansimha/graphql-code-generator/commit/2ed21a471f8de58ecafebf4bf64b3c32cee24d2f)
  Thanks [@charlypoly](https://github.com/charlypoly)! - dependencies updates:
  - Added dependency
    [`cosmiconfig-typescript-loader@^4.0.0` ↗︎](https://www.npmjs.com/package/cosmiconfig-typescript-loader/v/null)
    (to `dependencies`)

- Updated dependencies
  [[`2ed21a471`](https://github.com/dotansimha/graphql-code-generator/commit/2ed21a471f8de58ecafebf4bf64b3c32cee24d2f)]:
  - @graphql-codegen/plugin-helpers@2.7.0

## 2.11.8

### Patch Changes

- [#8289](https://github.com/dotansimha/graphql-code-generator/pull/8289)
  [`b5897fcad`](https://github.com/dotansimha/graphql-code-generator/commit/b5897fcad2832d9ffbed0eb2f59e6b7535f4b61c)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - dependencies updates:
  - Updated dependency
    [`graphql-config@^4.3.4` ↗︎](https://www.npmjs.com/package/graphql-config/v/null) (from `^4.3.1`,
    in `dependencies`)

- [#8289](https://github.com/dotansimha/graphql-code-generator/pull/8289)
  [`b5897fcad`](https://github.com/dotansimha/graphql-code-generator/commit/b5897fcad2832d9ffbed0eb2f59e6b7535f4b61c)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - resolve issue for loading typescript configs

## 2.11.7

### Patch Changes

- [#8274](https://github.com/dotansimha/graphql-code-generator/pull/8274)
  [`b18a0319f`](https://github.com/dotansimha/graphql-code-generator/commit/b18a0319f5f24f2675df8d12d9b440b67b0445bf)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency
    [`@whatwg-node/fetch@^0.3.0` ↗︎](https://www.npmjs.com/package/@whatwg-node/fetch/v/null) (from
    `^0.2.3`, in `dependencies`)

## 2.11.6

### Patch Changes

- Updated dependencies
  [[`6c7d3e54b`](https://github.com/dotansimha/graphql-code-generator/commit/6c7d3e54bb3cb53d8bbbd25e31c45b66f29f4640)]:
  - @graphql-codegen/core@2.6.2

## 2.11.5

### Patch Changes

- [#8198](https://github.com/dotansimha/graphql-code-generator/pull/8198)
  [`1c7a8c0ad`](https://github.com/dotansimha/graphql-code-generator/commit/1c7a8c0ade2cd1f505b303c742aa31b4489cc12d)
  Thanks [@charlypoly](https://github.com/charlypoly)! - fix(ci): regression on error output

## 2.11.4

### Patch Changes

- [#8189](https://github.com/dotansimha/graphql-code-generator/pull/8189)
  [`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- Updated dependencies
  [[`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f)]:
  - @graphql-codegen/core@2.6.1
  - @graphql-codegen/plugin-helpers@2.6.2

## 2.11.3

### Patch Changes

- b75ca4b48: Prevent cli from early returning when run init command.

## 2.11.2

### Patch Changes

- 8cd1526c4: chore(deps): update `@whatwg-node/fetch` to fix vulnerability

## 2.11.1

### Patch Changes

- 20bf4b225: support for path containing "&" characters

## 2.11.0

### Minor Changes

- fd6be805b: feat(cli): add a dry-run mode with `--check` cli flag

### Patch Changes

- 6a2e328e6: feat(cli): `--verbose` and `--debug` flags
- Updated dependencies [6a2e328e6]
  - @graphql-codegen/plugin-helpers@2.6.1

## 2.10.0

### Minor Changes

- 273ad602f: Replace cross-undici-fetch with @whatwg-node/fetch to fix security vulnerability from
  undici

### Patch Changes

- cc18923d3: feat(hooks): forward hooks logs to debug logs

## 2.9.1

### Patch Changes

- e2cfc5c36: fix(cli): prevent duplicated error messages on fail (without watcher)

## 2.9.0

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

- 32c1560f1: getPluginByName fails unexpectedly when plugin is not prefixed with @graphq-codegen in
  ESM context

  MODULE_NOT_FOUND is the error code you receive in a CommonJS context when you require() a module
  and it does not exist. ERR_MODULE_NOT_FOUND is the error code you receive in an ESM context when
  you import or import() ad module that does not exist.

- Updated dependencies [2cbcbb371]
  - @graphql-codegen/plugin-helpers@2.6.0

## 2.8.1

### Patch Changes

- 147e801bf: Add `tslib` as a dependency. See
  https://github.com/dotansimha/graphql-code-generator/issues/8075

## 2.8.0

### Minor Changes

- d84afec09: Add bin CLI command for running `graphql-code-generator` in ESM mode. You can now use
  `graphql-codegen-esm` instead of `graphql-codegen`.

  GraphQL Code Generator will continue supporting both ESM and CommonJS in parallel.

- d84afec09: Support TypeScript ESM modules (`"module": "node16"` and
  `"moduleResolution": "node16"`).

  [More information on the TypeScript Release Notes.](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#ecmascript-module-support-in-node-js)

- 8e44df58b: Add new config option to not exit with non-zero exit code when there are no documents.

  You can use this option in your config:

  ```yaml
  schema: 'schema.graphql'
  documents:
    - 'src/**/*.graphql'
  ignoreNoDocuments: true
  ```

  Alternative you can use the CLI to set this option:

  ```bash
  $ codegen --config-file=config.yml --ignore-no-documents
  ```

### Patch Changes

- e7870ac28: Fix security vulnerability by removing `latest-version` dependency.
- dce40edeb: Allow to disable watch mode from CLI to overwrite the config. Now you can do:

  ```bash
  $ graphql-codegen --watch=false
  ```

- 2e86ecb65: ### Summary
  - Migrate to [`listr2`](https://listr2.kilic.dev)
  - Remove custom renderer for `listr`
  - Remove unused dependencies

  ### Why

  [`listr`](https://github.com/SamVerschueren/listr) is not actively maintained and we have to
  maintain our custom renderer for it to display errors. Migrating to `listr2` it just works out of
  the almost similar to how it was working in past and is a actively maintained.

  ### Dev notes

  Big change for us is how errors were collected. In `listr` errors were thrown and were caught in
  the `end` function of our custom `listr` Renderer but with `listr2` we don't really get `Error` in
  `end` function always so instead we use the
  [context](https://listr2.kilic.dev/getting-started/the-concept-of-context) to collect errors from
  all the tasks and then show them after all the tasks are finished.

- Updated dependencies [d84afec09]
- Updated dependencies [a4fe5006b]
- Updated dependencies [8e44df58b]
  - @graphql-codegen/core@2.6.0
  - @graphql-codegen/plugin-helpers@2.5.0

## 2.7.0

### Minor Changes

- e050230c0: Remove unnecessary browser check

### Patch Changes

- dfd9f07dc: Fix/multi project
- 2fb1d8b87: Remove unused `tryToBuildSchema` function
- 4dce44263: Bumps `@graphql-tools/url-loader` to the latest `cross-undici-fetch` version that has
  pinned `undici` to `~5.5.0` in order to fix a bug/breaking-change introduced with `undici@5.6.0`
  that causes a `GET/HEAD requests cannot have 'body'` error. See
  https://github.com/ardatan/graphql-tools/pull/4559#issue-1292915844 for more details.

## 2.6.4

### Patch Changes

- 92f714278: Revert "Upgrade latest version"

## 2.6.3

### Patch Changes

- c1fe7758a: Remove unused deps
- 52b41e90e: bump latest-version to patch vuln

## 2.6.2

### Patch Changes

- 1e3d37a34: resolve local presets

## 2.6.1

### Patch Changes

- cb9adeb96: Cache validation of documents
- Updated dependencies [cb9adeb96]
  - @graphql-codegen/core@2.5.1
  - @graphql-codegen/plugin-helpers@2.4.1

## 2.6.0

### Minor Changes

- 35566a02c: Use os.cpus to calculate concurrency limit
- acc62e548: fix(deps): remove unnecessary `dotenv` main dependency
- 35566a02c: Async File System

## 2.5.0

### Minor Changes

- 754a33715: Performance Profiler --profile

### Patch Changes

- f13d3554e: #5064 Display detailed errors from CLI
- be7cb3a82: Performance work: resolvers plugins, documents loading
- Updated dependencies [754a33715]
  - @graphql-codegen/core@2.5.0
  - @graphql-codegen/plugin-helpers@2.4.0

## 2.4.0

### Minor Changes

- 4c42e2a71: Performance optimizations in schema and documents loading (shared promises)

## 2.3.1

### Patch Changes

- 6002feb3d: Fix exports in package.json files for react-native projects
- Updated dependencies [8643b3bf3]
- Updated dependencies [b61dc57cf]
- Updated dependencies [6002feb3d]
  - @graphql-codegen/core@2.4.0
  - @graphql-codegen/plugin-helpers@2.3.2

## 2.3.0

### Minor Changes

- 50c1d3247: feat(cli): export loadCodegenConfig to load codegen configuration files

### Patch Changes

- 04e2d833b: export generateSearchPlaces

## 2.2.2

### Patch Changes

- Updated dependencies [97ddb487a]
  - @graphql-codegen/core@2.3.0
  - @graphql-codegen/plugin-helpers@2.3.0

## 2.2.1

### Patch Changes

- Updated dependencies [7c60e5acc]
  - @graphql-codegen/core@2.2.0
  - @graphql-codegen/plugin-helpers@2.2.0

## 2.2.0

### Minor Changes

- 3e38de399: enhance: sort the schema before processing to have more consistent results. You can
  disable it with `sort: false`.

### Patch Changes

- 3e38de399: fix: handle convertExtensions properly with schema definitions

## 2.1.1

### Patch Changes

- d3c556f8e: fix: do not alter the indentation of documents

## 2.1.0

### Minor Changes

- 39773f59b: enhance(plugins): use getDocumentNodeFromSchema and other utilities from
  @graphql-tools/utils
- 440172cfe: support ESM

### Patch Changes

- 24185985a: bump graphql-tools package versions
- 72044c1bd: fix: do not alter the indentation of documents loaded via graphql-config
- Updated dependencies [24185985a]
- Updated dependencies [39773f59b]
- Updated dependencies [440172cfe]
  - @graphql-codegen/core@2.1.0
  - @graphql-codegen/plugin-helpers@2.1.0

## 2.0.1

### Patch Changes

- edd029e87: fix(graphql-modules-preset): do not parse SDL and use extendedSources that have parsed
  document already

## 2.0.0

### Major Changes

- b0cb13df4: Update to latest `graphql-tools` and `graphql-config` version.

  ‼️ ‼️ ‼️ Please note ‼️ ‼️ ‼️:

  This is a breaking change since Node 10 is no longer supported in `graphql-tools`, and also no
  longer supported for Codegen packages.

### Patch Changes

- Updated dependencies [b0cb13df4]
- Updated dependencies [d80efdec4]
  - @graphql-codegen/core@2.0.0
  - @graphql-codegen/plugin-helpers@2.0.0

## 1.21.8

### Patch Changes

- e1643e6d4: Fix exception `loader.loaderId is not a function` caused by conflict with an internal
  dependency of Codegen.

## 1.21.7

### Patch Changes

- 470336a1: don't require plugins for for config if preset provides plugin. Instead the preset
  should throw if no plugins were provided.
- Updated dependencies [470336a1]
  - @graphql-codegen/plugin-helpers@1.18.8

## 1.21.6

### Patch Changes

- 3b82d1bd: update chokidar

## 1.21.5

### Patch Changes

- dfd25caf: chore(deps): bump graphql-tools versions
- Updated dependencies [dfd25caf]
  - @graphql-codegen/core@1.17.10
  - @graphql-codegen/plugin-helpers@1.18.7

## 1.21.4

### Patch Changes

- d9212aa0: fix(visitor-plugin-common): guard for a runtime type error
- Updated dependencies [d9212aa0]
  - @graphql-codegen/plugin-helpers@1.18.5

## 1.21.3

### Patch Changes

- 23862e7e: fix(naming-convention): revert and pin change-case-all dependency for workaround #3256
- Updated dependencies [23862e7e]
  - @graphql-codegen/plugin-helpers@1.18.4

## 1.21.2

### Patch Changes

- 29b75b1e: enhance(namingConvention): use change-case-all instead of individual packages for naming
  convention
- Updated dependencies [29b75b1e]
  - @graphql-codegen/plugin-helpers@1.18.3

## 1.21.0

### Minor Changes

- dfef1c7c: feat(cli): pass parameters to loaders from plugin config

## 1.20.1

### Patch Changes

- f86365c2: Dependencies cleanup

## 1.20.0

### Minor Changes

- 0e9ddb5a: Add `merge` (`<<`) syntax for `yaml` configurations

### Patch Changes

- bff3fa88: CLI with watch option will reload using new config on change
- 9ebf1877: Fix wrong MODULE_NOT_FOUND for missing dependencies
- aa955f15: fix hooks as single function

## 1.19.4

### Patch Changes

- 920d8e95: Allow loading configuration from package.json file

## 1.19.3

### Patch Changes

- 1183d173: Bump all packages to resolve issues with shared dependencies
- Updated dependencies [1183d173]
  - @graphql-codegen/core@1.17.9
  - @graphql-codegen/plugin-helpers@1.18.2

## 1.19.2

### Patch Changes

- faa13973: Fix issues with missing sources in loadSchema
- faa13973: fix(cli): use default options of codegen for graphql-config's load methods

## 1.19.1

### Patch Changes

- 4ad0319a: Resolve modules passed through the -r flag relative to the cwd
- 93e49f89: Correctly resolve relative to the cwd
- Updated dependencies [eaf45d1f]
  - @graphql-codegen/plugin-helpers@1.18.1

## 1.19.0

### Minor Changes

- 857c603c: Adds the --errors-only flag to the cli to print errors only.

### Patch Changes

- Updated dependencies [857c603c]
  - @graphql-codegen/plugin-helpers@1.18.0

## 1.18.0

### Minor Changes

- ceb9fe0c: Changes watch mode to not use polling by default and adds configurable override

### Patch Changes

- 186962c9: Use `fs.statSync` when creating custom require instead of `path.extname`

## 1.17.10

### Patch Changes

- 2900ee29: Check the error code instead of the error message to determine if a package wasn't found

## 1.17.9

### Patch Changes

- e7d56e32: fix issues with init command and missing versions
- 398b094b: Load user provided things relative to the config
- Updated dependencies [da8bdd17]
  - @graphql-codegen/plugin-helpers@1.17.9

## 1.17.8

### Patch Changes

- 1d7c6432: Bump all packages to allow "^" in deps and fix compatibility issues
- 1d7c6432: Bump versions of @graphql-tools/ packages to fix issues with loading schemas and SDL
  comments
- Updated dependencies [1d7c6432]
- Updated dependencies [1d7c6432]
- Updated dependencies [ac067ea0]
  - @graphql-codegen/core@1.17.8
  - @graphql-codegen/plugin-helpers@1.17.8
