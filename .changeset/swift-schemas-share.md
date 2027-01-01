---
'@graphql-codegen/visitor-plugin-common': patch
'@graphql-codegen/typescript-operations': patch
---

Improve performance when many documents are generated with the same schema, e.g. with
near-operation-file: collect the schema's enum names and scalars once per schema instead of once per
document
