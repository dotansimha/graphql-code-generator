---
'@graphql-codegen/cli': patch
---

Treat a preset in a later `generates` stage like a first-stage one: run its `prepareDocuments`, and in watch mode ignore its `extension` files instead of the whole `generates` key
