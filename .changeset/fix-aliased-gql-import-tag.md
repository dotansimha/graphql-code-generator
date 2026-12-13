---
'@graphql-codegen/visitor-plugin-common': patch
---

Tag documents with `gql` when `gqlImport` imports a differently named export, matching the generated `import { <export> as gql }`. Previously, `gqlImport: 'gatsby#graphql'` produced `import { graphql as gql } from 'gatsby'` with documents tagged `graphql`, which is not in scope.
