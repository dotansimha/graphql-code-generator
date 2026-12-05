---
'@graphql-codegen/visitor-plugin-common': patch
'@graphql-codegen/typescript-operations': patch
---

Deduplicate identical union members in generated selection types. This stops output from growing exponentially with nested interface/union selections in the default mode (#9010).
