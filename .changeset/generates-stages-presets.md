---
'@graphql-codegen/plugin-helpers': minor
'@graphql-codegen/cli': minor
---

Let each stage of a `generates` array use its own `preset` and `presetConfig`

A stage without a preset runs its plugins once per file written by earlier stages, appending to each file and reading its `meta` through `pluginContext.output`. On a file an earlier preset stage wrote, it keeps the `config` and `skipDocumentsValidation` the preset set for that file, with the stage's `config` laid over that `config`. When no file exists yet, it runs once on the `generates` key, as before. A stage with a preset gets `pluginContext.output` in `buildGeneratesSection`. Only the first stage's preset runs `prepareDocuments`.

Documents are tracked per file: a stage without a preset gets each file's own documents, and a stage with a preset gets the documents of all files, deduped by `location` with a later file winning.
