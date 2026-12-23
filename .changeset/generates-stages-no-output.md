---
'@graphql-codegen/plugin-helpers': minor
'@graphql-codegen/core': minor
'@graphql-codegen/cli': minor
'@graphql-codegen/typescript-operations': patch
---

Let a plugin return an object without `content`, such as `{}`, `{ schema }` or `{ documents }`, when it generates no output

`content` is now optional on `Types.ComplexPluginOutput`, and `isComplexPluginOutput` returns `true` for an object without it. This only affects types for existing callers: strict TypeScript code that reads `content` must handle `undefined`.

When every plugin of a `generates` stage returns no `content`, `prepend` or `append`, the stage adds no output file. So a stage that only changes the schema or documents can run before a preset on a folder key, such as `'./src/gql/': [{ plugins: ['./change-schema.js'] }, { preset: 'client' }]`.

On a `generates` key ending in `/`, a stage without a preset now throws "Invalid Codegen Configuration" when its plugins return content, because there is no file to write it to. Empty content on such a key adds no output.

In watch mode, a generated file that was removed as stale is written again when a later build produces the same content.
