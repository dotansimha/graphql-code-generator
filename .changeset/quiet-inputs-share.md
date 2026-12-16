---
'@graphql-codegen/typescript-operations': patch
---

Improve performance when many documents are generated with the same schema, e.g. with
near-operation-file: the Input types reachable from a variable are computed once per schema
instead of once per document, and Enum and Input names are only converted when their declarations
are printed
