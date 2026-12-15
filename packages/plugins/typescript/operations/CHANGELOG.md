# @graphql-codegen/typescript-operations

## 7.0.5

### Patch Changes

- [#11145](https://github.com/dotansimha/graphql-code-generator/pull/11145)
  [`c4a2140`](https://github.com/dotansimha/graphql-code-generator/commit/c4a214041d0b7528b18ac2cba93f412492b83b56)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Re-export enums mapped via `enumValues` to a
  file with `export type` when `useTypeImports` is enabled, fixing TS1205 under `isolatedModules`

- Updated dependencies
  [[`c4a2140`](https://github.com/dotansimha/graphql-code-generator/commit/c4a214041d0b7528b18ac2cba93f412492b83b56)]:
  - @graphql-codegen/visitor-plugin-common@8.0.5

## 7.0.4

### Patch Changes

- [#11140](https://github.com/dotansimha/graphql-code-generator/pull/11140)
  [`e04058d`](https://github.com/dotansimha/graphql-code-generator/commit/e04058d8d3ceb39f59bff1a6b5265986e004d126)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Deduplicate identical union members in
  generated selection types. This stops output from growing exponentially with nested
  interface/union selections in the default mode
  ([#9010](https://github.com/dotansimha/graphql-code-generator/issues/9010)).

- Updated dependencies
  [[`e04058d`](https://github.com/dotansimha/graphql-code-generator/commit/e04058d8d3ceb39f59bff1a6b5265986e004d126)]:
  - @graphql-codegen/visitor-plugin-common@8.0.4

## 7.0.3

### Patch Changes

- [#11111](https://github.com/dotansimha/graphql-code-generator/pull/11111)
  [`46d9d09`](https://github.com/dotansimha/graphql-code-generator/commit/46d9d0953e35747cbbbf48e7a23682c36f00b44c)
  Thanks [@RClaudiuM](https://github.com/RClaudiuM)! - Fix `@skip`/`@include` handling of
  `__typename` and of inline fragments on interfaces
  - `__typename` selected only with `@skip` or `@include` (on the field or on an enclosing inline
    fragment) is now optional, unless `nonOptionalTypename` is set
  - Fields of a conditional inline fragment on an interface-typed field, or of a conditional
    fragment typed with an interface, are kept as optional fields instead of being dropped

- Updated dependencies
  [[`46d9d09`](https://github.com/dotansimha/graphql-code-generator/commit/46d9d0953e35747cbbbf48e7a23682c36f00b44c)]:
  - @graphql-codegen/visitor-plugin-common@8.0.3

## 7.0.2

### Patch Changes

- [#11120](https://github.com/dotansimha/graphql-code-generator/pull/11120)
  [`32225d7`](https://github.com/dotansimha/graphql-code-generator/commit/32225d723d490202390207db3d9f0bc107d6040d)
  Thanks [@mohsinaliwork686-rgb](https://github.com/mohsinaliwork686-rgb)! - Generate the `Exact`
  and `Incremental` utility types after the imports instead of above them

## 7.0.1

### Patch Changes

- [#11099](https://github.com/dotansimha/graphql-code-generator/pull/11099)
  [`6138e3f`](https://github.com/dotansimha/graphql-code-generator/commit/6138e3f18b9f8d25032e96ea943823c2ee6dc2c5)
  Thanks [@ewerton336](https://github.com/ewerton336)! - Fix `typesPrefix` being applied to enum
  keys when generating enums as `const` (`enumsAsConst: true` or `enumType: 'const'`)

- Updated dependencies
  [[`6138e3f`](https://github.com/dotansimha/graphql-code-generator/commit/6138e3f18b9f8d25032e96ea943823c2ee6dc2c5)]:
  - @graphql-codegen/visitor-plugin-common@8.0.1

## 7.0.0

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
    [`graphql@^16.0.0 || ^17.0.0` ↗︎](https://www.npmjs.com/package/graphql/v/16.0.0) (from
    `^0.8.0 || ^0.9.0 || ^0.10.0 || ^0.11.0 || ^0.12.0 || ^0.13.0 || ^14.0.0 || ^15.0.0 || ^16.0.0 || ^17.0.0`,
    in `peerDependencies`)

- [#11075](https://github.com/dotansimha/graphql-code-generator/pull/11075)
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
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
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`409ffbf`](https://github.com/dotansimha/graphql-code-generator/commit/409ffbfda5c56d6f46f0e0a4045c547714df2264),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d),
  [`fa49a37`](https://github.com/dotansimha/graphql-code-generator/commit/fa49a3725bf269abf07616b5df1336cf86a4838d)]:
  - @graphql-codegen/plugin-helpers@8.0.0
  - @graphql-codegen/schema-ast@7.0.0
  - @graphql-codegen/visitor-plugin-common@8.0.0

## 6.2.0

### Minor Changes

- [#11062](https://github.com/dotansimha/graphql-code-generator/pull/11062)
  [`48ebd5d`](https://github.com/dotansimha/graphql-code-generator/commit/48ebd5d96fcbc7b7b9b990f98bc571d4dc37f278)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `enumType: 'native-with-string-values'`.
  Enums are declared as native enums, and operation variables and input object fields accept either
  the enum member or its string value (``E | `${E}` ``).

### Patch Changes

- Updated dependencies
  [[`48ebd5d`](https://github.com/dotansimha/graphql-code-generator/commit/48ebd5d96fcbc7b7b9b990f98bc571d4dc37f278)]:
  - @graphql-codegen/visitor-plugin-common@7.5.0

## 6.1.10

### Patch Changes

- [#11019](https://github.com/dotansimha/graphql-code-generator/pull/11019)
  [`eae0e62`](https://github.com/dotansimha/graphql-code-generator/commit/eae0e6263d658333069784969b6e13bbabccee52)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix type errors in `plugin-helpers` under
  `strict: true`:
  - `@graphql-codegen/plugin-helpers`: `ProfilerEvent.cat` is optional, matching the Trace Event
    format and `Profiler.run`'s optional `cat`. `FederationMeta`'s reference selection sets are
    typed recursively (`{ [field: string]: true | ReferenceSelectionSet }`), matching the nested
    selections `@key`/`@requires`/`@provides` produce. `oldVisit`'s `visitor` param is typed as
    `OldVisitor`: `enter` and `leave` maps keyed by AST node kind, whose callbacks receive the typed
    node plus graphql's `key`, `parent`, `path` and `ancestors`. Federation directives missing their
    `fields` argument, and operations whose root type is missing from the schema, throw a
    descriptive error.
  - `@graphql-codegen/typescript` and `@graphql-codegen/typescript-operations`: the
    `InputValueDefinition` visitor methods take `path` and `ancestors` as required params, since the
    visitor always passes them.

  Generated output is unchanged.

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

- Updated dependencies
  [[`43d0f65`](https://github.com/dotansimha/graphql-code-generator/commit/43d0f65c5a0f19a9743aef875e7a2ef3fe8c6e35),
  [`82ebbb5`](https://github.com/dotansimha/graphql-code-generator/commit/82ebbb548b67eb8445cbc4ab71b782e65b29a973),
  [`eae0e62`](https://github.com/dotansimha/graphql-code-generator/commit/eae0e6263d658333069784969b6e13bbabccee52),
  [`1f7566f`](https://github.com/dotansimha/graphql-code-generator/commit/1f7566f0bead301b21d4f7da49a4bc6924d07ef3),
  [`7a376ef`](https://github.com/dotansimha/graphql-code-generator/commit/7a376effc2dcb7ac8decaf53c2c18eb0e28e71e6),
  [`3caccd3`](https://github.com/dotansimha/graphql-code-generator/commit/3caccd34f191c7e95b09ff8e80a426b8b133be62),
  [`ccc0d5c`](https://github.com/dotansimha/graphql-code-generator/commit/ccc0d5c205842405dbe95f5b95aded5b5e487e8e)]:
  - @graphql-codegen/plugin-helpers@7.4.1
  - @graphql-codegen/visitor-plugin-common@7.2.8

## 6.1.9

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

- Updated dependencies
  [[`65e5599`](https://github.com/dotansimha/graphql-code-generator/commit/65e55991740a23f05886fa07770f8bc7be4bf8a5)]:
  - @graphql-codegen/visitor-plugin-common@7.2.7

## 6.1.8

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

- Updated dependencies
  [[`e5361bc`](https://github.com/dotansimha/graphql-code-generator/commit/e5361bcb7ba0c21d94ead07d7b7dfc3d2b11e98c),
  [`1d1153b`](https://github.com/dotansimha/graphql-code-generator/commit/1d1153b3b161fa82057d586bb5fe524e1e17efe3),
  [`be69e9d`](https://github.com/dotansimha/graphql-code-generator/commit/be69e9d1a9c234061754a1922b8b961ec80a2fcb)]:
  - @graphql-codegen/visitor-plugin-common@7.2.6
  - @graphql-codegen/plugin-helpers@7.4.0

## 6.1.7

### Patch Changes

- [#10954](https://github.com/dotansimha/graphql-code-generator/pull/10954)
  [`2deb08f`](https://github.com/dotansimha/graphql-code-generator/commit/2deb08fd705da2f2e29cffec01b781e383b8d55e)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `typescript-operations` emitting an
  unused `import type * as Types from '...'` (with `importSchemaTypesFrom`) or an unused local
  enum/input declaration (without it) when `inlineFragmentTypes` is `'combine'` or `'mask'` and the
  generated file only ever references a schema type through a fragment spread that collapses to a
  bare `FooFragment` reference, never naming the type itself. The schema-type import/declaration
  decision, and the enum/scalar re-export decisions, are now based on the schema types actually
  named by this file's own generated output, rather than every schema type reachable through the
  document (including via fragments defined elsewhere).

## 6.1.6

### Patch Changes

- [#10918](https://github.com/dotansimha/graphql-code-generator/pull/10918)
  [`6a3b734`](https://github.com/dotansimha/graphql-code-generator/commit/6a3b734efe8a6ca3826296d3baf2fda3dfca4352)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix union and conditional directives
  resulting in no field types

- Updated dependencies
  [[`6a3b734`](https://github.com/dotansimha/graphql-code-generator/commit/6a3b734efe8a6ca3826296d3baf2fda3dfca4352)]:
  - @graphql-codegen/visitor-plugin-common@7.2.5

## 6.1.5

### Patch Changes

- [#10909](https://github.com/dotansimha/graphql-code-generator/pull/10909)
  [`b36c084`](https://github.com/dotansimha/graphql-code-generator/commit/b36c0843de8d5f5958f1eabee74fd72086d63953)
  Thanks [@jaydenseric](https://github.com/jaydenseric)! - Added missing types and tests for the
  TypeScript operations plugin option `disableDescriptions`.

## 6.1.4

### Patch Changes

- [#10910](https://github.com/dotansimha/graphql-code-generator/pull/10910)
  [`1624c8a`](https://github.com/dotansimha/graphql-code-generator/commit/1624c8aae53176a21c0dbbe1fb0d7d565ba50e22)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix performance issue when
  config.importSchemaTypesFrom is set, and the provided schema is still unnecessarily visited

## 6.1.3

### Patch Changes

- [#10905](https://github.com/dotansimha/graphql-code-generator/pull/10905)
  [`5a9f96c`](https://github.com/dotansimha/graphql-code-generator/commit/5a9f96cde55b310976729d5fc3cc2e7aa98ace31)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix types when introspection is used and
  values are not generated or imported correctly

- Updated dependencies
  [[`2dd1531`](https://github.com/dotansimha/graphql-code-generator/commit/2dd1531475193de473cb5220926faf8715a64854)]:
  - @graphql-codegen/visitor-plugin-common@7.2.3

## 6.1.2

### Patch Changes

- [#10899](https://github.com/dotansimha/graphql-code-generator/pull/10899)
  [`e7a1451`](https://github.com/dotansimha/graphql-code-generator/commit/e7a1451bb2ccf201c61ebc9cc83a46740b5d1be9)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix conditional directive (`@skip` and
  `@include`) incorrectly drop fields in Result when used on Inline Fragment / Fragment Spread
- Updated dependencies
  [[`206a409`](https://github.com/dotansimha/graphql-code-generator/commit/206a409736f934ab9d317482b761fa0c8bbf0d77),
  [`e7a1451`](https://github.com/dotansimha/graphql-code-generator/commit/e7a1451bb2ccf201c61ebc9cc83a46740b5d1be9)]:
  - @graphql-codegen/visitor-plugin-common@7.2.2

## 6.1.1

### Patch Changes

- [#10897](https://github.com/dotansimha/graphql-code-generator/pull/10897)
  [`bd689bb`](https://github.com/dotansimha/graphql-code-generator/commit/bd689bb4468a31b7493dddd644b41d75c80373ee)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix issues when
  `extractAllFieldsToTypes=true` and `@defer` are used, then duplicate types may be generated
- Updated dependencies
  [[`bd689bb`](https://github.com/dotansimha/graphql-code-generator/commit/bd689bb4468a31b7493dddd644b41d75c80373ee)]:
  - @graphql-codegen/visitor-plugin-common@7.2.1

## 6.1.0

### Minor Changes

- [#10866](https://github.com/dotansimha/graphql-code-generator/pull/10866)
  [`959915f`](https://github.com/dotansimha/graphql-code-generator/commit/959915ffa3d01411a0e8b02a15529fafdd47f6b2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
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
  - @graphql-codegen/plugin-helpers@7.1.0
  - @graphql-codegen/schema-ast@6.1.0
  - @graphql-codegen/visitor-plugin-common@7.2.0

## 6.0.5

### Patch Changes

- [#10839](https://github.com/dotansimha/graphql-code-generator/pull/10839)
  [`8a65a1b`](https://github.com/dotansimha/graphql-code-generator/commit/8a65a1b403e92eedf73c9b1bce8262a4dbc7df8f)
  Thanks [@vkbansal-rubrik](https://github.com/vkbansal-rubrik)! - handles conditional spread of a
  fragment whose top-level selections are fragment spreads or contain inline fragments
- Updated dependencies
  [[`8a65a1b`](https://github.com/dotansimha/graphql-code-generator/commit/8a65a1b403e92eedf73c9b1bce8262a4dbc7df8f)]:
  - @graphql-codegen/visitor-plugin-common@7.1.2

## 6.0.4

### Patch Changes

- [#10806](https://github.com/dotansimha/graphql-code-generator/pull/10806)
  [`16b9529`](https://github.com/dotansimha/graphql-code-generator/commit/16b95293c36046ed9328bab629c9a2baf4430f5f)
  Thanks [@vinassefranche](https://github.com/vinassefranche)! - Fix Array used instead of
  ReadonlyArray while immutableTypes config is true

## 6.0.3

### Patch Changes

- [#10849](https://github.com/dotansimha/graphql-code-generator/pull/10849)
  [`55a4742`](https://github.com/dotansimha/graphql-code-generator/commit/55a47421273ac795c516a011c257c5af159880cb)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/plugin-helpers@workspace:^` ↗︎](https://www.npmjs.com/package/@graphql-codegen/plugin-helpers/v/workspace:^)
    (from `^7.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-codegen/schema-ast@workspace:^` ↗︎](https://www.npmjs.com/package/@graphql-codegen/schema-ast/v/workspace:^)
    (from `^6.0.0`, in `dependencies`)
  - Updated dependency
    [`@graphql-codegen/visitor-plugin-common@workspace:^` ↗︎](https://www.npmjs.com/package/@graphql-codegen/visitor-plugin-common/v/workspace:^)
    (from `^7.0.1`, in `dependencies`)
- Updated dependencies
  [[`55a4742`](https://github.com/dotansimha/graphql-code-generator/commit/55a47421273ac795c516a011c257c5af159880cb),
  [`55a4742`](https://github.com/dotansimha/graphql-code-generator/commit/55a47421273ac795c516a011c257c5af159880cb)]:
  - @graphql-codegen/schema-ast@6.0.1
  - @graphql-codegen/visitor-plugin-common@7.0.3

## 6.0.2

### Patch Changes

- [#10792](https://github.com/dotansimha/graphql-code-generator/pull/10792)
  [`297c896`](https://github.com/dotansimha/graphql-code-generator/commit/297c8965c8f89a273a919b5f643d24ae02b5006d)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `typescript-operations` incosistent
  scalar overrides for native scalars

## 6.0.1

### Patch Changes

- [#10781](https://github.com/dotansimha/graphql-code-generator/pull/10781)
  [`5f035cb`](https://github.com/dotansimha/graphql-code-generator/commit/5f035cb40ac351fa0e5b098369d2a77da3cd2803)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `const` enum applying `typesPrefix` and
  `typesSuffix` incorrectly

- Updated dependencies
  [[`5f035cb`](https://github.com/dotansimha/graphql-code-generator/commit/5f035cb40ac351fa0e5b098369d2a77da3cd2803)]:
  - @graphql-codegen/visitor-plugin-common@7.0.1

## 6.0.0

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
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: typescript-operations plugin
  now generates enum if it is used in operation.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Conditionally generate input types and output
  enums into target file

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
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Decouple
  `typescript-operations` plugin from `typescript` plugin

  Previously, `TypeScriptOperationVariablesToObject` from `typescript-operations` was extending from
  `typescript` plugin. This made it (1) very hard to read, as we need to jump from base class <->
  typescript class <-> typescript-operations class to understand the flow and (2) very hard to
  evolve the two independently (which is the point of this work).

  Since there's not much shared logic anyways, it's simpler to extend the `typescript-operations`
  class from the base class directly.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - The `typescript-operations` plugin no longer
  generates InputMaybe and Scalars types; it now uses native Typescript types instead.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: `typescript` plugin no
  longer generates `Exact` utility type. Instead, `typescript-operations` generates said utility
  type for every file it creates. This is because it is used _only_ for `Variables`, so we only need
  to generate it once for every generated operation file.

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
  Thanks [@eddeee888](https://github.com/eddeee888)! - Integrate new typescript-operations into
  client-preset

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: config.avoidOptionals now
  only supports object, inputValue, defaultValue

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: rename avoidOptionals.object
  to avoidOptionals.variableValue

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
  - Added dependency
    [`@graphql-codegen/schema-ast@^5.0.1` ↗︎](https://www.npmjs.com/package/@graphql-codegen/schema-ast/v/5.0.1)
    (to `dependencies`)
  - Removed dependency
    [`@graphql-codegen/typescript@^5.0.10` ↗︎](https://www.npmjs.com/package/@graphql-codegen/typescript/v/5.0.10)
    (from `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Added dependency
    [`@graphql-codegen/schema-ast@^5.0.0` ↗︎](https://www.npmjs.com/package/@graphql-codegen/schema-ast/v/5.0.0)
    (to `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Removed dependency
    [`@graphql-codegen/typescript@^5.0.7` ↗︎](https://www.npmjs.com/package/@graphql-codegen/typescript/v/5.0.7)
    (from `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - dependencies updates:
  - Updated dependency [`auto-bind@^5.0.0` ↗︎](https://www.npmjs.com/package/auto-bind/v/5.0.0) (from
    `~4.0.0`, in `dependencies`)

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Improve `namespacedImportName` usability by
  setting a default when `importSchemaTypesFrom` is set

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add internal utility type warning to deter
  usage

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add `printTypeScriptMaybeType` to handle
  printing TS types, as there are special cases like `any` and `unknown`

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Re-implement inputMaybeValue

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Only generate `Exact` utility type at the top
  if it is used

  `Exact` utility is only used to wrap variables types for operations (queries, mutations and
  subscriptions) if they exist in the document. `Exact` is never used when there are _only_
  fragments.

  This is important to conditionally generate as users may use very strict tsconfig that will fail
  compiling if there are unused types.

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix external custom scalars not getting
  imported

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Ensure Input and Variables use the same input
  scalars default e.g. `ID` can take `string | number`

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `@skip` and `@include` not applying
  conditional modifiers correctly when used on inline fragment

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Abstract how enum imports are generated into
  visitor-plugin-common package

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix `@skip` and `@include` not applying
  conditional modifiers correctly when used on fragment sread, and `@defer` fragments

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix importing issue of Input when
  importSchemaTypesFrom is used

- [#10496](https://github.com/dotansimha/graphql-code-generator/pull/10496)
  [`afaace6`](https://github.com/dotansimha/graphql-code-generator/commit/afaace6bb1467793ea8fcda01a6a793e844e0c29)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix namingConvention not being applied
  consistently in imports, Variables, Input and Result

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
  - @graphql-codegen/plugin-helpers@7.0.0
  - @graphql-codegen/visitor-plugin-common@7.0.0
  - @graphql-codegen/schema-ast@6.0.0

## 5.1.0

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
  [`9a66574`](https://github.com/dotansimha/graphql-code-generator/commit/9a665749cfa271dcf1b36f9047ececeb9a62ea8a),
  [`9a66574`](https://github.com/dotansimha/graphql-code-generator/commit/9a665749cfa271dcf1b36f9047ececeb9a62ea8a),
  [`e65d303`](https://github.com/dotansimha/graphql-code-generator/commit/e65d3036475cc1e3cb05a8367d30a5092b20080e)]:
  - @graphql-codegen/plugin-helpers@6.3.0
  - @graphql-codegen/typescript@5.0.10
  - @graphql-codegen/visitor-plugin-common@6.3.0

## 5.0.9

### Patch Changes

- [#10619](https://github.com/dotansimha/graphql-code-generator/pull/10619)
  [`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072)
  Thanks [@ardatan](https://github.com/ardatan)! - dependencies updates:
  - Updated dependency
    [`@graphql-codegen/visitor-plugin-common@^6.2.3` ↗︎](https://www.npmjs.com/package/@graphql-codegen/visitor-plugin-common/v/6.2.3)
    (from `6.2.3`, in `dependencies`)
- Updated dependencies
  [[`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072),
  [`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072),
  [`cdf5dc5`](https://github.com/dotansimha/graphql-code-generator/commit/cdf5dc56c5591cfe031e02cbc31deff761a40072)]:
  - @graphql-codegen/plugin-helpers@6.1.1
  - @graphql-codegen/typescript@5.0.9
  - @graphql-codegen/visitor-plugin-common@6.2.4

## 5.0.8

### Patch Changes

- [#10580](https://github.com/dotansimha/graphql-code-generator/pull/10580)
  [`6038634`](https://github.com/dotansimha/graphql-code-generator/commit/60386344081917f2884db933309821603a2be2bf)
  Thanks [@Georgegriff](https://github.com/Georgegriff)! - fixed invalid extracted concrete type
  name on shared interface

- Updated dependencies
  [[`6038634`](https://github.com/dotansimha/graphql-code-generator/commit/60386344081917f2884db933309821603a2be2bf)]:
  - @graphql-codegen/visitor-plugin-common@6.2.3
  - @graphql-codegen/typescript@5.0.8

## 5.0.7

### Patch Changes

- Updated dependencies
  [[`f588d91`](https://github.com/dotansimha/graphql-code-generator/commit/f588d91ac43ea0aa5931915ce980d2e6876bb59c)]:
  - @graphql-codegen/visitor-plugin-common@6.2.2
  - @graphql-codegen/typescript@5.0.7

## 5.0.6

### Patch Changes

- Updated dependencies
  [[`b995ed1`](https://github.com/dotansimha/graphql-code-generator/commit/b995ed13a49379ea05e0e313fac68b557527523a)]:
  - @graphql-codegen/visitor-plugin-common@6.2.1
  - @graphql-codegen/typescript@5.0.6

## 5.0.5

### Patch Changes

- Updated dependencies
  [[`f821e8a`](https://github.com/dotansimha/graphql-code-generator/commit/f821e8ab9351f23a9f7e5d5e6fc69c8e8868cad8),
  [`9e70bcb`](https://github.com/dotansimha/graphql-code-generator/commit/9e70bcbf5390e815a6844f1965b04056e5d8e670)]:
  - @graphql-codegen/visitor-plugin-common@6.2.0
  - @graphql-codegen/plugin-helpers@6.1.0
  - @graphql-codegen/typescript@5.0.5

## 5.0.4

### Patch Changes

- Updated dependencies
  [[`51a1a72`](https://github.com/dotansimha/graphql-code-generator/commit/51a1a7280578d43681391df11d320a8416c0b41d)]:
  - @graphql-codegen/visitor-plugin-common@6.1.2
  - @graphql-codegen/typescript@5.0.4

## 5.0.3

### Patch Changes

- Updated dependencies
  [[`6715330`](https://github.com/dotansimha/graphql-code-generator/commit/67153304646694d75aee24afd70c3fce12e9f1f2)]:
  - @graphql-codegen/visitor-plugin-common@6.1.1
  - @graphql-codegen/typescript@5.0.3

## 5.0.2

### Patch Changes

- Updated dependencies
  [[`8258f1f`](https://github.com/dotansimha/graphql-code-generator/commit/8258f1f6012c106d02ef28bca9ec424f70c4aa26)]:
  - @graphql-codegen/visitor-plugin-common@6.1.0
  - @graphql-codegen/typescript@5.0.2

## 5.0.1

### Patch Changes

- Updated dependencies
  [[`accdab6`](https://github.com/dotansimha/graphql-code-generator/commit/accdab69106605241933e9d66d64dc7077656f30)]:
  - @graphql-codegen/visitor-plugin-common@6.0.1
  - @graphql-codegen/typescript@5.0.1

## 5.0.0

### Major Changes

- [#10218](https://github.com/dotansimha/graphql-code-generator/pull/10218)
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)
  Thanks [@eddeee888](https://github.com/eddeee888)! - BREAKING CHANGE: Use Record<PropertyKey,
  never> instead of {} for empty object type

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
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2),
  [`140298a`](https://github.com/dotansimha/graphql-code-generator/commit/140298a33b257a0b7958e361971b5bc97bbc01c2)]:
  - @graphql-codegen/visitor-plugin-common@6.0.0
  - @graphql-codegen/plugin-helpers@6.0.0
  - @graphql-codegen/typescript@5.0.0

## 4.6.1

### Patch Changes

- [#10330](https://github.com/dotansimha/graphql-code-generator/pull/10330)
  [`c5efba3`](https://github.com/dotansimha/graphql-code-generator/commit/c5efba34a7b422720be9ce32937dd19fb0784bae)
  Thanks [@jnoordsij](https://github.com/jnoordsij)! - Make graphql-sock optional peerDep

## 4.6.0

### Minor Changes

- [#10323](https://github.com/dotansimha/graphql-code-generator/pull/10323)
  [`f3cf4df`](https://github.com/dotansimha/graphql-code-generator/commit/f3cf4df358a896c5df0a7d8909c2fbf192e10c01)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Add support for
  `nullability.errorHandlingClient`. This allows clients to get stronger types with
  [semantic nullability](https://github.com/graphql/graphql-wg/blob/main/rfcs/SemanticNullability.md)-enabled
  schemas.

### Patch Changes

- Updated dependencies
  [[`f6909d1`](https://github.com/dotansimha/graphql-code-generator/commit/f6909d1797c15b79a0afb7ec089471763a485bfc)]:
  - @graphql-codegen/visitor-plugin-common@5.8.0
  - @graphql-codegen/typescript@4.1.6

## 4.5.1

### Patch Changes

- [#10302](https://github.com/dotansimha/graphql-code-generator/pull/10302)
  [`d8566c0`](https://github.com/dotansimha/graphql-code-generator/commit/d8566c015943ea4dbcaeaf57d3d8406553ae230a)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Fix Apollo unmask directive incorrectly
  generating fragmentRefs

- Updated dependencies
  [[`d8566c0`](https://github.com/dotansimha/graphql-code-generator/commit/d8566c015943ea4dbcaeaf57d3d8406553ae230a)]:
  - @graphql-codegen/visitor-plugin-common@5.7.1
  - @graphql-codegen/typescript@4.1.5

## 4.5.0

### Minor Changes

- [#10270](https://github.com/dotansimha/graphql-code-generator/pull/10270)
  [`6d7c1d7`](https://github.com/dotansimha/graphql-code-generator/commit/6d7c1d7c0a4662acdc0efafd4234229ad0a8dd3c)
  Thanks [@adapap](https://github.com/adapap)! - feat: implement `includeExternalFragments: boolean`
  option

### Patch Changes

- Updated dependencies
  [[`6d7c1d7`](https://github.com/dotansimha/graphql-code-generator/commit/6d7c1d7c0a4662acdc0efafd4234229ad0a8dd3c)]:
  - @graphql-codegen/visitor-plugin-common@5.7.0
  - @graphql-codegen/typescript@4.1.4

## 4.4.1

### Patch Changes

- Updated dependencies
  [[`60dd72f`](https://github.com/dotansimha/graphql-code-generator/commit/60dd72fb103fd7fd70b4e1def98da29588865517)]:
  - @graphql-codegen/visitor-plugin-common@5.6.1
  - @graphql-codegen/typescript@4.1.3

## 4.4.0

### Minor Changes

- [#10163](https://github.com/dotansimha/graphql-code-generator/pull/10163)
  [`fa64fbf`](https://github.com/dotansimha/graphql-code-generator/commit/fa64fbf8a44e1cee7ae17806dcd178dc7350c4ba)
  Thanks [@jerelmiller](https://github.com/jerelmiller)! - Add support for Apollo Client `@unmask`
  directive with fragment masking.

### Patch Changes

- Updated dependencies
  [[`1617e3c`](https://github.com/dotansimha/graphql-code-generator/commit/1617e3cf38f3059cc5ea88b540033f521f03725a),
  [`fa64fbf`](https://github.com/dotansimha/graphql-code-generator/commit/fa64fbf8a44e1cee7ae17806dcd178dc7350c4ba)]:
  - @graphql-codegen/visitor-plugin-common@5.6.0
  - @graphql-codegen/typescript@4.1.2

## 4.3.1

### Patch Changes

- Updated dependencies
  [[`55a1e9e`](https://github.com/dotansimha/graphql-code-generator/commit/55a1e9e63830df17ed40602ea7e322bbf48b17bc),
  [`a235051`](https://github.com/dotansimha/graphql-code-generator/commit/a23505180ac2f275a55ece27162ec9bfcdc52e03)]:
  - @graphql-codegen/visitor-plugin-common@5.5.0
  - @graphql-codegen/plugin-helpers@5.1.0
  - @graphql-codegen/typescript@4.1.1

## 4.3.0

### Minor Changes

- [#10077](https://github.com/dotansimha/graphql-code-generator/pull/10077)
  [`3f4f546`](https://github.com/dotansimha/graphql-code-generator/commit/3f4f5466ff168ad822b9a00d83d3779078e6d8c4)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Extend `config.avoidOptions` to support
  query, mutation and subscription

  Previously, `config.avoidOptions.resolvers` was being used to make query, mutation and
  subscription fields non-optional. Now, `config.avoidOptions.query`, `config.avoidOptions.mutation`
  and `config.avoidOptions.subscription` can be used to target the respective types.

### Patch Changes

- Updated dependencies
  [[`3f4f546`](https://github.com/dotansimha/graphql-code-generator/commit/3f4f5466ff168ad822b9a00d83d3779078e6d8c4)]:
  - @graphql-codegen/visitor-plugin-common@5.4.0
  - @graphql-codegen/typescript@4.1.0

## 4.2.3

### Patch Changes

- Updated dependencies
  [[`79fee3c`](https://github.com/dotansimha/graphql-code-generator/commit/79fee3cada20d683d250aad5aa5fef9d6ed9f4d2)]:
  - @graphql-codegen/visitor-plugin-common@5.3.1
  - @graphql-codegen/typescript@4.0.9

## 4.2.2

### Patch Changes

- Updated dependencies
  [[`808ada5`](https://github.com/dotansimha/graphql-code-generator/commit/808ada595d83d39cad045da5824cac6378e9eca3),
  [`14ce39e`](https://github.com/dotansimha/graphql-code-generator/commit/14ce39e41dfee38c652be736664177fa2b1df421)]:
  - @graphql-codegen/visitor-plugin-common@5.3.0
  - @graphql-codegen/typescript@4.0.8

## 4.2.1

### Patch Changes

- Updated dependencies
  [[`dfc5310`](https://github.com/dotansimha/graphql-code-generator/commit/dfc5310ab476bed6deaefc608f311ff368722f7e),
  [`156cc2b`](https://github.com/dotansimha/graphql-code-generator/commit/156cc2b9a2a5129beba121cfa987b04e29899431),
  [`dfc5310`](https://github.com/dotansimha/graphql-code-generator/commit/dfc5310ab476bed6deaefc608f311ff368722f7e),
  [`b49457b`](https://github.com/dotansimha/graphql-code-generator/commit/b49457b5f29328d2dc23c642788a2e697cb8966e)]:
  - @graphql-codegen/plugin-helpers@5.0.4
  - @graphql-codegen/visitor-plugin-common@5.2.0
  - @graphql-codegen/typescript@4.0.7

## 4.2.0

### Minor Changes

- [#9652](https://github.com/dotansimha/graphql-code-generator/pull/9652)
  [`920b443`](https://github.com/dotansimha/graphql-code-generator/commit/920b443a401b8cc4811f64ec5b25fc7b4ae32b53)
  Thanks [@gmurphey](https://github.com/gmurphey)! - Added allowUndefinedQueryVariables as config
  option

### Patch Changes

- [#9842](https://github.com/dotansimha/graphql-code-generator/pull/9842)
  [`ed9c205`](https://github.com/dotansimha/graphql-code-generator/commit/ed9c205d15d7f14ed73e54aecf40e4fad5664e9d)
  Thanks [@henryqdineen](https://github.com/henryqdineen)! - properly handle aliased conditionals

- Updated dependencies
  [[`920b443`](https://github.com/dotansimha/graphql-code-generator/commit/920b443a401b8cc4811f64ec5b25fc7b4ae32b53),
  [`ed9c205`](https://github.com/dotansimha/graphql-code-generator/commit/ed9c205d15d7f14ed73e54aecf40e4fad5664e9d)]:
  - @graphql-codegen/visitor-plugin-common@5.1.0
  - @graphql-codegen/typescript@4.0.6

## 4.1.3

### Patch Changes

- Updated dependencies
  [[`53f270a`](https://github.com/dotansimha/graphql-code-generator/commit/53f270acfa1da992e0f9d2e50921bb588392f8a5)]:
  - @graphql-codegen/visitor-plugin-common@5.0.0
  - @graphql-codegen/typescript@4.0.5

## 4.1.2

### Patch Changes

- [#9813](https://github.com/dotansimha/graphql-code-generator/pull/9813)
  [`4e69568`](https://github.com/dotansimha/graphql-code-generator/commit/4e6956899c96f8954cea8d5bbe32aa35a70cc653)
  Thanks [@saihaj](https://github.com/saihaj)! - bumping for a release

- Updated dependencies
  [[`4e69568`](https://github.com/dotansimha/graphql-code-generator/commit/4e6956899c96f8954cea8d5bbe32aa35a70cc653)]:
  - @graphql-codegen/visitor-plugin-common@4.1.2
  - @graphql-codegen/typescript@4.0.4
  - @graphql-codegen/plugin-helpers@5.0.3

## 4.1.1

### Patch Changes

- Updated dependencies
  [[`7718a8113`](https://github.com/dotansimha/graphql-code-generator/commit/7718a8113dc6282475cb738f1e28698b8221fa2f)]:
  - @graphql-codegen/visitor-plugin-common@4.1.1
  - @graphql-codegen/typescript@4.0.3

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
- Updated dependencies
  [[`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975),
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975),
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975),
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975),
  [`d8364e045`](https://github.com/dotansimha/graphql-code-generator/commit/d8364e045a46ca6e8173583b5108d161c6832975)]:
  - @graphql-codegen/plugin-helpers@5.0.2
  - @graphql-codegen/typescript@4.0.2
  - @graphql-codegen/visitor-plugin-common@4.1.0

## 4.0.1

### Patch Changes

- [#9497](https://github.com/dotansimha/graphql-code-generator/pull/9497)
  [`2276708d0`](https://github.com/dotansimha/graphql-code-generator/commit/2276708d0ea2aab4942136923651226de4aabe5a)
  Thanks [@eddeee888](https://github.com/eddeee888)! - Revert default ID scalar input type to string

  We changed the ID Scalar input type from `string` to `string | number` in the latest major version
  of `typescript` plugin. This causes issues for server plugins (e.g. typescript-resolvers) that
  depends on `typescript` plugin. This is because the scalar type needs to be manually inverted on
  setup which is confusing.

- Updated dependencies
  [[`2276708d0`](https://github.com/dotansimha/graphql-code-generator/commit/2276708d0ea2aab4942136923651226de4aabe5a)]:
  - @graphql-codegen/visitor-plugin-common@4.0.1
  - @graphql-codegen/typescript@4.0.1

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

- [#9304](https://github.com/dotansimha/graphql-code-generator/pull/9304)
  [`e1dc75f3c`](https://github.com/dotansimha/graphql-code-generator/commit/e1dc75f3c598bf7f83138ca533619716fc73f823)
  Thanks [@esfomeado](https://github.com/esfomeado)! - Added support for disabling suffixes on
  Enums.

### Patch Changes

- Updated dependencies
  [[`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2),
  [`4d9ea1a5a`](https://github.com/dotansimha/graphql-code-generator/commit/4d9ea1a5a94cd3458c1bd868ce1ab1cb806257f2),
  [`f46803a8c`](https://github.com/dotansimha/graphql-code-generator/commit/f46803a8c70840280529a52acbb111c865712af2),
  [`3848a2b73`](https://github.com/dotansimha/graphql-code-generator/commit/3848a2b73339fe9f474b31647b71e75b9ca52a96),
  [`ba84a3a27`](https://github.com/dotansimha/graphql-code-generator/commit/ba84a3a2758d94dac27fcfbb1bafdf3ed7c32929),
  [`63827fabe`](https://github.com/dotansimha/graphql-code-generator/commit/63827fabede76b2380d40392aba2a3ccb099f0c4),
  [`50471e651`](https://github.com/dotansimha/graphql-code-generator/commit/50471e6514557db827cd26157262401c6c600a8c),
  [`5aa95aa96`](https://github.com/dotansimha/graphql-code-generator/commit/5aa95aa969993043ba5e9d5dabebd7127ea5e22c),
  [`ca02ad172`](https://github.com/dotansimha/graphql-code-generator/commit/ca02ad172a0e8f52570fdef4271ec286d883236d),
  [`e1dc75f3c`](https://github.com/dotansimha/graphql-code-generator/commit/e1dc75f3c598bf7f83138ca533619716fc73f823),
  [`bb66c2a31`](https://github.com/dotansimha/graphql-code-generator/commit/bb66c2a31985c1375912ccd6b2b02933f313c9c0),
  [`5950f5a68`](https://github.com/dotansimha/graphql-code-generator/commit/5950f5a6843cdd92b9d5b8ced3a97b68eadf9f30),
  [`5aa95aa96`](https://github.com/dotansimha/graphql-code-generator/commit/5aa95aa969993043ba5e9d5dabebd7127ea5e22c)]:
  - @graphql-codegen/plugin-helpers@5.0.0
  - @graphql-codegen/visitor-plugin-common@4.0.0
  - @graphql-codegen/typescript@4.0.0

## 3.0.4

### Patch Changes

- Updated dependencies
  [[`386cf9044`](https://github.com/dotansimha/graphql-code-generator/commit/386cf9044a41d87ed45069b22d26b30f4b262a85),
  [`402cb8ac0`](https://github.com/dotansimha/graphql-code-generator/commit/402cb8ac0f0c347b186d295c4b69c19e25a65d00)]:
  - @graphql-codegen/visitor-plugin-common@3.1.1
  - @graphql-codegen/typescript@3.0.4

## 3.0.3

### Patch Changes

- Updated dependencies
  [[`e56790104`](https://github.com/dotansimha/graphql-code-generator/commit/e56790104ae56d6c5b48ef71823345bd09d3b835),
  [`b7dacb21f`](https://github.com/dotansimha/graphql-code-generator/commit/b7dacb21fb0ed1173d1e45120dc072e29231ed29),
  [`f104619ac`](https://github.com/dotansimha/graphql-code-generator/commit/f104619acd27c9d62a06bc577737500880731087),
  [`92d86b009`](https://github.com/dotansimha/graphql-code-generator/commit/92d86b009579edf70f60b0b8e28658af93ff9fd1),
  [`acb647e4e`](https://github.com/dotansimha/graphql-code-generator/commit/acb647e4efbddecf732b6e55dc47ac40c9bdaf08),
  [`9f4d9c5a4`](https://github.com/dotansimha/graphql-code-generator/commit/9f4d9c5a479d34da25df8e060a8c2b3b162647dd)]:
  - @graphql-codegen/visitor-plugin-common@3.1.0
  - @graphql-codegen/plugin-helpers@4.2.0
  - @graphql-codegen/typescript@3.0.3

## 3.0.2

### Patch Changes

- Updated dependencies
  [[`ba0610bbd`](https://github.com/dotansimha/graphql-code-generator/commit/ba0610bbd4578d8a82078014766f56d8ae5fcf7a),
  [`4b49f6fbe`](https://github.com/dotansimha/graphql-code-generator/commit/4b49f6fbed802907b460bfb7b6e9a85f88c555bc),
  [`b343626c9`](https://github.com/dotansimha/graphql-code-generator/commit/b343626c978b9ee0f14e314cea6c01ae3dad057c)]:
  - @graphql-codegen/visitor-plugin-common@3.0.2
  - @graphql-codegen/typescript@3.0.2

## 3.0.1

### Patch Changes

- [#8879](https://github.com/dotansimha/graphql-code-generator/pull/8879)
  [`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491)
  Thanks [@renovate](https://github.com/apps/renovate)! - dependencies updates:
  - Updated dependency [`tslib@~2.5.0` ↗︎](https://www.npmjs.com/package/tslib/v/2.5.0) (from
    `~2.4.0`, in `dependencies`)
- Updated dependencies
  [[`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491),
  [`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491),
  [`8206b268d`](https://github.com/dotansimha/graphql-code-generator/commit/8206b268dfb485a748fd7783a163cb0ee9931491),
  [`a118c307a`](https://github.com/dotansimha/graphql-code-generator/commit/a118c307a35bbb97b7cbca0f178a88276032a26c),
  [`6b6fe3cbc`](https://github.com/dotansimha/graphql-code-generator/commit/6b6fe3cbcc7de748754703adce0f62f3e070a098),
  [`a3309e63e`](https://github.com/dotansimha/graphql-code-generator/commit/a3309e63efed880e6f74ce6fcbf82dd3d7857a15)]:
  - @graphql-codegen/plugin-helpers@4.1.0
  - @graphql-codegen/typescript@3.0.1
  - @graphql-codegen/visitor-plugin-common@3.0.1

## 3.0.0

### Major Changes

- [#8885](https://github.com/dotansimha/graphql-code-generator/pull/8885)
  [`fd0b0c813`](https://github.com/dotansimha/graphql-code-generator/commit/fd0b0c813015cae4f6f6bda5f4c5515e544eb76d)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - drop Node.js 12 support

### Patch Changes

- Updated dependencies
  [[`fc79b65d4`](https://github.com/dotansimha/graphql-code-generator/commit/fc79b65d4914fd25ae6bd5d58ebc7ded573a08a5),
  [`fd0b0c813`](https://github.com/dotansimha/graphql-code-generator/commit/fd0b0c813015cae4f6f6bda5f4c5515e544eb76d)]:
  - @graphql-codegen/visitor-plugin-common@3.0.0
  - @graphql-codegen/plugin-helpers@4.0.0
  - @graphql-codegen/typescript@3.0.0

## 2.5.13

### Patch Changes

- Updated dependencies
  [[`a98198524`](https://github.com/dotansimha/graphql-code-generator/commit/a9819852443884b43de7c15040ccffc205f9177a)]:
  - @graphql-codegen/visitor-plugin-common@2.13.8
  - @graphql-codegen/typescript@2.8.8

## 2.5.12

### Patch Changes

- Updated dependencies
  [[`eb454d06c`](https://github.com/dotansimha/graphql-code-generator/commit/eb454d06c977f11f7d4a7b0b07eb80f8fd590560)]:
  - @graphql-codegen/visitor-plugin-common@2.13.7
  - @graphql-codegen/typescript@2.8.7

## 2.5.11

### Patch Changes

- Updated dependencies
  [[`ed87c782b`](https://github.com/dotansimha/graphql-code-generator/commit/ed87c782bf3292bfbee772c6962d6cbc43a9abe7),
  [`ed87c782b`](https://github.com/dotansimha/graphql-code-generator/commit/ed87c782bf3292bfbee772c6962d6cbc43a9abe7),
  [`6c6b6f2df`](https://github.com/dotansimha/graphql-code-generator/commit/6c6b6f2df88a3a37b437a25320dab5590f033316)]:
  - @graphql-codegen/plugin-helpers@3.1.2
  - @graphql-codegen/visitor-plugin-common@2.13.6
  - @graphql-codegen/typescript@2.8.6

## 2.5.10

### Patch Changes

- [`46f75304a`](https://github.com/dotansimha/graphql-code-generator/commit/46f75304a69a13e8b5f58303f65c81b30a2ad96a)
  Thanks [@saihaj](https://github.com/saihaj)! - fix the version of
  `@graphql-codegen/plugin-helpers@3.1.1`

- Updated dependencies
  [[`307a5d350`](https://github.com/dotansimha/graphql-code-generator/commit/307a5d350643dd065d228b04ef3b4bd70cac0e81),
  [`46f75304a`](https://github.com/dotansimha/graphql-code-generator/commit/46f75304a69a13e8b5f58303f65c81b30a2ad96a)]:
  - @graphql-codegen/plugin-helpers@3.1.1
  - @graphql-codegen/visitor-plugin-common@2.13.5
  - @graphql-codegen/typescript@2.8.5

## 2.5.9

### Patch Changes

- Updated dependencies
  [[`a6c2097f4`](https://github.com/dotansimha/graphql-code-generator/commit/a6c2097f4789c0cce4296ce349790ce29943ed22),
  [`a6c2097f4`](https://github.com/dotansimha/graphql-code-generator/commit/a6c2097f4789c0cce4296ce349790ce29943ed22),
  [`f79a00e8a`](https://github.com/dotansimha/graphql-code-generator/commit/f79a00e8ae073eab426ca08795c924e716123482),
  [`c802a0c0b`](https://github.com/dotansimha/graphql-code-generator/commit/c802a0c0b775cfabc5ace3e7fb6655540c6c4d84)]:
  - @graphql-codegen/plugin-helpers@3.0.0
  - @graphql-codegen/visitor-plugin-common@2.13.4
  - @graphql-codegen/typescript@2.8.4

## 2.5.8

### Patch Changes

- [#8664](https://github.com/dotansimha/graphql-code-generator/pull/8664)
  [`62f655452`](https://github.com/dotansimha/graphql-code-generator/commit/62f6554520955dd675e11c920f35ef9bf0aaeffe)
  Thanks [@jdmoody](https://github.com/jdmoody)! - Fix issue where selection set flattening uses the
  wrong parent type

- Updated dependencies
  [[`62f655452`](https://github.com/dotansimha/graphql-code-generator/commit/62f6554520955dd675e11c920f35ef9bf0aaeffe)]:
  - @graphql-codegen/visitor-plugin-common@2.13.3
  - @graphql-codegen/typescript@2.8.3

## 2.5.7

### Patch Changes

- Updated dependencies
  [[`ef4c2c9c2`](https://github.com/dotansimha/graphql-code-generator/commit/ef4c2c9c233c68830f10eb4c167c7cceead27122)]:
  - @graphql-codegen/visitor-plugin-common@2.13.2
  - @graphql-codegen/typescript@2.8.2

## 2.5.6

### Patch Changes

- Updated dependencies
  [[`63dc8f205`](https://github.com/dotansimha/graphql-code-generator/commit/63dc8f2054e27b944f7d8dc59db8afa85760a127)]:
  - @graphql-codegen/visitor-plugin-common@2.13.1
  - @graphql-codegen/plugin-helpers@2.7.2
  - @graphql-codegen/typescript@2.8.1

## 2.5.5

### Patch Changes

- Updated dependencies
  [[`a46b8d99c`](https://github.com/dotansimha/graphql-code-generator/commit/a46b8d99c797283d773ec14163c62be9c84d4c2b)]:
  - @graphql-codegen/visitor-plugin-common@2.13.0
  - @graphql-codegen/typescript@2.7.5

## 2.5.4

### Patch Changes

- Updated dependencies
  [[`1bd7f771c`](https://github.com/dotansimha/graphql-code-generator/commit/1bd7f771ccb949a5a37395c7c57cb41c19340714)]:
  - @graphql-codegen/visitor-plugin-common@2.12.2
  - @graphql-codegen/typescript@2.7.4

## 2.5.3

### Patch Changes

- [#8189](https://github.com/dotansimha/graphql-code-generator/pull/8189)
  [`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f)
  Thanks [@n1ru4l](https://github.com/n1ru4l)! - Fix CommonJS TypeScript resolution with
  `moduleResolution` `node16` or `nodenext`

- Updated dependencies
  [[`b408f8238`](https://github.com/dotansimha/graphql-code-generator/commit/b408f8238c00bbb4cd448501093856c06cfde50f),
  [`47d0a57e2`](https://github.com/dotansimha/graphql-code-generator/commit/47d0a57e27dd0d2334670bfc6c81c45e00ff4e74)]:
  - @graphql-codegen/visitor-plugin-common@2.12.1
  - @graphql-codegen/typescript@2.7.3
  - @graphql-codegen/plugin-helpers@2.6.2

## 2.5.2

### Patch Changes

- Updated dependencies [2cbcbb371]
  - @graphql-codegen/visitor-plugin-common@2.12.0
  - @graphql-codegen/plugin-helpers@2.6.0
  - @graphql-codegen/typescript@2.7.2

## 2.5.1

### Patch Changes

- Updated dependencies [525ad580b]
  - @graphql-codegen/visitor-plugin-common@2.11.1
  - @graphql-codegen/typescript@2.7.1

## 2.5.0

### Minor Changes

- d84afec09: Support TypeScript ESM modules (`"module": "node16"` and
  `"moduleResolution": "node16"`).

  [More information on the TypeScript Release Notes.](https://devblogs.microsoft.com/typescript/announcing-typescript-4-7/#ecmascript-module-support-in-node-js)

### Patch Changes

- Updated dependencies [68bb30e19]
- Updated dependencies [d84afec09]
- Updated dependencies [a4fe5006b]
- Updated dependencies [8e44df58b]
  - @graphql-codegen/visitor-plugin-common@2.11.0
  - @graphql-codegen/typescript@2.7.0
  - @graphql-codegen/plugin-helpers@2.5.0

## 2.4.3

### Patch Changes

- Updated dependencies [aa1e6eafd]
- Updated dependencies [a42fcbfe4]
- Updated dependencies [8b10f22be]
  - @graphql-codegen/typescript@2.6.0
  - @graphql-codegen/visitor-plugin-common@2.10.0

## 2.4.2

### Patch Changes

- Updated dependencies [d16bebacb]
  - @graphql-codegen/visitor-plugin-common@2.9.1
  - @graphql-codegen/typescript@2.5.1

## 2.4.1

### Patch Changes

- Updated dependencies [c3d7b7226]
  - @graphql-codegen/visitor-plugin-common@2.9.0
  - @graphql-codegen/typescript@2.5.0

## 2.4.0

### Minor Changes

- f1fb77bd4: feat: Add option to squash exactly similar fragment types

### Patch Changes

- Updated dependencies [f1fb77bd4]
  - @graphql-codegen/visitor-plugin-common@2.8.0
  - @graphql-codegen/typescript@2.4.11

## 2.3.7

### Patch Changes

- Updated dependencies [9a5f31cb6]
  - @graphql-codegen/typescript@2.4.10
  - @graphql-codegen/visitor-plugin-common@2.7.6

## 2.3.6

### Patch Changes

- 9312920a4: Import type definitions of dependent fragments when `inlineFragmentType` is `mask`
- 2966686e9: Generate $fragmentName for fragment subtypes for fragment masking
- Updated dependencies [2966686e9]
  - @graphql-codegen/visitor-plugin-common@2.7.5
  - @graphql-codegen/typescript@2.4.9

## 2.3.5

### Patch Changes

- Updated dependencies [337fd4f77]
  - @graphql-codegen/visitor-plugin-common@2.7.4
  - @graphql-codegen/typescript@2.4.8

## 2.3.4

### Patch Changes

- Updated dependencies [54718c039]
  - @graphql-codegen/typescript@2.4.7
  - @graphql-codegen/visitor-plugin-common@2.7.3

## 2.3.3

### Patch Changes

- Updated dependencies [11d05e361]
  - @graphql-codegen/visitor-plugin-common@2.7.2
  - @graphql-codegen/typescript@2.4.6

## 2.3.2

### Patch Changes

- fd55e2039: fix incorrect type generation when using the inlineFragmentTypes 'combine' option that
  resulted in generating masked fragment output.
- Updated dependencies [fd55e2039]
  - @graphql-codegen/visitor-plugin-common@2.7.1
  - @graphql-codegen/typescript@2.4.5

## 2.3.1

### Patch Changes

- Updated dependencies [1479233df]
  - @graphql-codegen/visitor-plugin-common@2.7.0
  - @graphql-codegen/typescript@2.4.4

## 2.3.0

### Minor Changes

- 4d413b13a: feat: Support including fragments when using flattenGeneratedTypes in
  typescript-operations

## 2.2.4

### Patch Changes

- Updated dependencies [c8ef37ae0]
- Updated dependencies [754a33715]
- Updated dependencies [bef4376d5]
- Updated dependencies [be7cb3a82]
  - @graphql-codegen/visitor-plugin-common@2.6.0
  - @graphql-codegen/plugin-helpers@2.4.0
  - @graphql-codegen/typescript@2.4.3

## 2.2.3

### Patch Changes

- 7649201fe: Remove redundant mandatory 'undefined' on avoidOptionals=true

## 2.2.2

### Patch Changes

- 6002feb3d: Fix exports in package.json files for react-native projects
- Updated dependencies [6002feb3d]
  - @graphql-codegen/visitor-plugin-common@2.5.2
  - @graphql-codegen/typescript@2.4.2
  - @graphql-codegen/plugin-helpers@2.3.2

## 2.2.1

### Patch Changes

- a9f1f1594: Use maybeValue as default output for optionals on preResolveTypes: true
- Updated dependencies [a9f1f1594]
- Updated dependencies [9ea6621ec]
  - @graphql-codegen/visitor-plugin-common@2.5.1
  - @graphql-codegen/typescript@2.4.1

## 2.2.0

### Minor Changes

- 97ddb487a: feat: GraphQL v16 compatibility

### Patch Changes

- Updated dependencies [97ddb487a]
  - @graphql-codegen/visitor-plugin-common@2.5.0
  - @graphql-codegen/typescript@2.3.0
  - @graphql-codegen/plugin-helpers@2.3.0

## 2.1.8

### Patch Changes

- 8a576b49a: avoidOptionals with skip/include directives fix
- Updated dependencies [ad02cb9b8]
  - @graphql-codegen/visitor-plugin-common@2.4.0
  - @graphql-codegen/typescript@2.2.4

## 2.1.7

### Patch Changes

- 1d570b456: avoidOptionals sub-config fix
- Updated dependencies [b9e85adae]
- Updated dependencies [7c60e5acc]
- Updated dependencies [3c2c847be]
  - @graphql-codegen/visitor-plugin-common@2.3.0
  - @graphql-codegen/plugin-helpers@2.2.0
  - @graphql-codegen/typescript@2.2.3

## 2.1.6

### Patch Changes

- 5c37b9d11: Fix avoidOptional handle of Maybe types

## 2.1.5

### Patch Changes

- 25cd11d01: correctly inline Maybe types if the `preresolveTypes` config option is set to `true`

## 2.1.4

### Patch Changes

- Updated dependencies [0b090e31a]
  - @graphql-codegen/visitor-plugin-common@2.2.1
  - @graphql-codegen/typescript@2.2.2

## 2.1.3

### Patch Changes

- Updated dependencies [d6c2d4c09]
- Updated dependencies [feeae1c66]
- Updated dependencies [8261e4161]
- Updated dependencies [5086791ac]
  - @graphql-codegen/visitor-plugin-common@2.2.0
  - @graphql-codegen/typescript@2.2.0

## 2.1.2

### Patch Changes

- Updated dependencies [6470e6cc9]
- Updated dependencies [263570e50]
- Updated dependencies [35199dedf]
  - @graphql-codegen/visitor-plugin-common@2.1.2
  - @graphql-codegen/plugin-helpers@2.1.1
  - @graphql-codegen/typescript@2.1.2

## 2.1.1

### Patch Changes

- Updated dependencies [aabeff181]
  - @graphql-codegen/visitor-plugin-common@2.1.1
  - @graphql-codegen/typescript@2.1.1

## 2.1.0

### Minor Changes

- 440172cfe: support ESM

### Patch Changes

- Updated dependencies [290170262]
- Updated dependencies [24185985a]
- Updated dependencies [39773f59b]
- Updated dependencies [440172cfe]
  - @graphql-codegen/visitor-plugin-common@2.1.0
  - @graphql-codegen/plugin-helpers@2.1.0
  - @graphql-codegen/typescript@2.1.0

## 2.0.1

### Patch Changes

- e8c8e9c06: Set `preResolveTypes: true` by default (should be there since v2)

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

- Updated dependencies [d80efdec4]
- Updated dependencies [d80efdec4]
- Updated dependencies [b0cb13df4]
  - @graphql-codegen/visitor-plugin-common@2.0.0
  - @graphql-codegen/typescript@2.0.0
  - @graphql-codegen/plugin-helpers@2.0.0

## 1.18.4

### Patch Changes

- Updated dependencies [df19a4ed]
- Updated dependencies [470336a1]
- Updated dependencies [9005cc17]
  - @graphql-codegen/visitor-plugin-common@1.22.0
  - @graphql-codegen/plugin-helpers@1.18.8
  - @graphql-codegen/typescript@1.23.0

## 1.18.3

### Patch Changes

- 6762aff5: Fix for array types with @skip @include directives
- Updated dependencies [6762aff5]
  - @graphql-codegen/visitor-plugin-common@1.21.3
  - @graphql-codegen/typescript@1.22.4

## 1.18.2

### Patch Changes

- 6aaecf1c: Fix issues with missing sub-fragments when skipTypename: true
- Updated dependencies [6aaecf1c]
  - @graphql-codegen/visitor-plugin-common@1.21.2
  - @graphql-codegen/typescript@1.22.3

## 1.18.1

### Patch Changes

- Updated dependencies [cf1e5abc]
  - @graphql-codegen/visitor-plugin-common@1.21.1
  - @graphql-codegen/typescript@1.22.2

## 1.18.0

### Minor Changes

- 0a909869: Add arrayInputCoercion option

### Patch Changes

- Updated dependencies [dfd25caf]
- Updated dependencies [8da7dff6]
  - @graphql-codegen/visitor-plugin-common@1.21.0
  - @graphql-codegen/plugin-helpers@1.18.7
  - @graphql-codegen/typescript@1.22.1

## 1.17.16

### Patch Changes

- d9212aa0: fix(visitor-plugin-common): guard for a runtime type error
- Updated dependencies [d9212aa0]
- Updated dependencies [f0b5ea53]
- Updated dependencies [097bea2f]
  - @graphql-codegen/visitor-plugin-common@1.20.0
  - @graphql-codegen/typescript@1.22.0
  - @graphql-codegen/plugin-helpers@1.18.5

## 1.17.15

### Patch Changes

- 1f6f3db6: Fix for @skip @include directives upon arrays
- 29b75b1e: enhance(namingConvention): use change-case-all instead of individual packages for naming
  convention
- Updated dependencies [e947f8e3]
- Updated dependencies [29b75b1e]
- Updated dependencies [d4942d04]
- Updated dependencies [1f6f3db6]
- Updated dependencies [29b75b1e]
  - @graphql-codegen/visitor-plugin-common@1.19.0
  - @graphql-codegen/typescript@1.21.1
  - @graphql-codegen/plugin-helpers@1.18.3

## 1.17.14

### Patch Changes

- 63be0f40: Fix issues with empty interfaces causing syntax issues
- 190482a1: add support for fragment variables
- 142b32b3: @skip, @include directives resolve to optional fields
- 142b32b3: Better support for @skip/@include directives with complex selection sets
- Updated dependencies [63be0f40]
- Updated dependencies [190482a1]
- Updated dependencies [4444348d]
- Updated dependencies [142b32b3]
- Updated dependencies [42213fa0]
  - @graphql-codegen/visitor-plugin-common@1.18.1
  - @graphql-codegen/typescript@1.20.1

## 1.17.13

### Patch Changes

- 64293437: Support for input lists coercion
- Updated dependencies [64293437]
- Updated dependencies [fd5843a7]
- Updated dependencies [d75051f5]
  - @graphql-codegen/visitor-plugin-common@1.17.22

## 1.17.12

### Patch Changes

- 1183d173: Bump all packages to resolve issues with shared dependencies
- Updated dependencies [1183d173]
  - @graphql-codegen/visitor-plugin-common@1.17.20
  - @graphql-codegen/typescript@1.18.1
  - @graphql-codegen/plugin-helpers@1.18.2

## 1.17.11

### Patch Changes

- 7587fda4: When using avoidOptionals config, @skip, @include resolve into MakeMaybe type
- Updated dependencies [99819bf1]
- Updated dependencies [49242c20]
- Updated dependencies [c3b59e81]
  - @graphql-codegen/visitor-plugin-common@1.17.19
  - @graphql-codegen/typescript@1.18.0

## 1.17.10

### Patch Changes

- 475aa9b8: @skip, @include directives resolve to optional fields
- Updated dependencies [faa13973]
  - @graphql-codegen/visitor-plugin-common@1.17.18

## 1.17.9

### Patch Changes

- 612e5e52: Remove broken isTypeOf call (always undefined in graphql-tools v6)
- 0f35e775: Fixed issues with incorrect naming when typesSuffix is used
- Updated dependencies [612e5e52]
- Updated dependencies [9f2a4e2f]
- Updated dependencies [0f35e775]
- Updated dependencies [eaf45d1f]
  - @graphql-codegen/visitor-plugin-common@1.17.17
  - @graphql-codegen/plugin-helpers@1.18.1

## 1.17.8

### Patch Changes

- 1d7c6432: Bump all packages to allow "^" in deps and fix compatibility issues
- 1d7c6432: Bump versions of @graphql-tools/ packages to fix issues with loading schemas and SDL
  comments
- Updated dependencies [1d7c6432]
- Updated dependencies [1d7c6432]
  - @graphql-codegen/visitor-plugin-common@1.17.13
  - @graphql-codegen/plugin-helpers@1.17.8
  - @graphql-codegen/typescript@1.17.8
