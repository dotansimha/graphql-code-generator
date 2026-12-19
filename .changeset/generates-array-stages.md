---
'@graphql-codegen/cli': minor
---

Run every element of a `generates` array as an ordered stage that appends to the same file, and give each stage `pluginContext.output` (`Types.StageOutput`) with the file parts and plugin `meta` of the earlier stages, instead of using only the first element

A `generates` array now throws "Invalid Codegen Configuration" when a later element sets `schema`, `documents`, `externalDocuments`, `hooks`, `overwrite`, `contentComparison` or `watchPattern`. An output with `schema: []` and no root `schema` now throws too.

Plugins now get a per-entry copy of `pluginContext` with `output` on it, also for a single-element entry, so a top-level key a plugin sets on `pluginContext` stays within its `generates` entry. Presets still get the shared `pluginContext`.
