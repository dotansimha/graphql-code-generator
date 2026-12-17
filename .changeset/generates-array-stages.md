---
'@graphql-codegen/cli': minor
---

Run every element of a `generates` array as an ordered stage that appends to the same file, and give each stage `pluginContext.output` (`Types.StageOutput`) with the file parts and plugin `meta` of the earlier stages, instead of using only the first element
