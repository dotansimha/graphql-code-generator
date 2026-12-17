---
'@graphql-codegen/cli': minor
---

Run every element of a `generates` array as an ordered stage that appends to the same file, and give each stage `pluginContext.output` (`Types.StageOutput`) with the file parts and plugin `meta` of the earlier stages, instead of using only the first element

A `generates` array now throws "Invalid Codegen Configuration" when it has more than one element and one of them uses a preset, or when a later element sets `schema`, `documents`, `hooks`, `overwrite` or `contentComparison`. An output with `schema: []` and no root `schema` now throws too.
