---
'@graphql-codegen/visitor-plugin-common': patch
'@graphql-codegen/typescript-operations': patch
---

Replace every `T` in a `maybeValue` or `inputMaybeValue` that uses it more than once, such as `T extends PromiseLike<infer U> ? Promise<U | null> : T | null`, instead of only the first one
