---
'@graphql-codegen/visitor-plugin-common': patch
'@graphql-codegen/typescript': patch
'@graphql-codegen/typescript-operations': patch
---

Re-export enums mapped via `enumValues` to a file with `export type` when `useTypeImports` is enabled, fixing TS1205 under `isolatedModules`
