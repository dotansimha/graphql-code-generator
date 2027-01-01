---
'@graphql-codegen/typescript': patch
---

Improve performance of `useImplementingTypes` on large schemas: look up the types implementing an
interface once per interface instead of scanning every schema type for each type reference
