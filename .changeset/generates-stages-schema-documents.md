---
'@graphql-codegen/plugin-helpers': minor
'@graphql-codegen/cli': minor
---

Let a plugin in a `generates` array stage return `schema` (a `DocumentNode`) and `documents` (`Types.DocumentFile[]`) on its `ComplexPluginOutput`, so the next stage generates from them instead of the loaded schema and documents

The next stage gets the returned schema as SDL only: anything not in the SDL, such as `extensions` set by loaders, is not carried. When several plugins return one, the plugin listed last wins. A stage that returns neither passes the schema and documents it got to the next stage.
