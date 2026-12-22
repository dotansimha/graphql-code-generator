---
'@graphql-codegen/visitor-plugin-common': patch
---

Keep the full path of mapped types that live in a nested namespace, e.g. `aws-sdk#DynamoDB.DocumentClient.Key` (#5836). Everything after the second name was dropped before.
