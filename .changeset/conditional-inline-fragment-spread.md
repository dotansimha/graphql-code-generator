---
'@graphql-codegen/visitor-plugin-common': patch
'@graphql-codegen/typescript-operations': patch
'@graphql-codegen/client-preset': patch
---

Fix fragment spreads inside conditional inline fragments (`... @include(if: $x) { ...Fragment }`)
being dropped from generated types
