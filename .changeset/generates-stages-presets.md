---
'@graphql-codegen/plugin-helpers': minor
'@graphql-codegen/cli': minor
---

Let each stage of a `generates` array use its own `preset` and `presetConfig`

A stage without a preset runs its plugins once on the `generates` key, also after a preset stage. It appends to that file and reads the preset's files and `meta` through `pluginContext.output`. A stage with a preset gets `pluginContext.output` in `buildGeneratesSection`.

Only a stage without a preset changes the schema and documents the next stage gets. A preset stage passes on the schema and documents it got, and ignores any its plugins return. Every preset stage runs `prepareDocuments`, in stage order. Documents load once per `generates` key, so what a preset adds or excludes applies to all stages. Watch mode ignores each preset stage's `extension` files, and ignores the `generates` key only when no stage has a preset.
