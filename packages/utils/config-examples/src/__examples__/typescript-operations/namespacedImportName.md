**Schema**

```graphql
type Query {
  users(filter: UserFilter): [String!]
}

input UserFilter {
  name: String
}
```

**Operation**

```graphql
query Users($filter: UserFilter) {
  users(filter: $filter)
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"importSchemaTypesFrom":"./src/shared-types.ts","namespacedImportName":"Types"} (default)</p>

```ts
import type * as Types from './shared-types'

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UsersQueryVariables = Exact<{
  filter?: Types.UserFilter | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"importSchemaTypesFrom":"./src/shared-types.ts","namespacedImportName":"Schema"}</p>

```ts
import type * as Schema from './shared-types'

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UsersQueryVariables = Exact<{
  filter?: Schema.UserFilter | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
</div>
