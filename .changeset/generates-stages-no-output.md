---
'@graphql-codegen/plugin-helpers': minor
'@graphql-codegen/cli': minor
'@graphql-codegen/typescript-operations': patch
---

Let a plugin return an object without `content`, such as `{}`, `{ schema }` or `{ documents }`, when it generates no output

`content` is now optional on `Types.ComplexPluginOutput`, and `isComplexPluginOutput` returns `true` for an object without it. This only affects types for existing callers: strict TypeScript code that reads `content` must handle `undefined`.

When the plugins of a `generates` stage return no or empty `content`, `prepend` and `append`, the stage adds no output file. So a stage that only changes the schema or documents can run before a preset on a folder key, such as `'./src/gql/': [{ plugins: ['./change-schema.js'] }, { preset: 'client' }]`.

This also applies to a plugin that returns `''`: its file is no longer in the results of `generate` and `executeCodegen`, and watch mode removes the file an earlier build wrote, unless `overwrite.removeStaleFiles` is `false`.

In watch mode, a generated file that was removed as stale is written again when a later build produces the same content.
