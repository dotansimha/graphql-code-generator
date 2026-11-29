> The path is relative to the current working directory; the output file here is `src/types.ts`.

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
<p class="code-tab-label">{} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  name?: string | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter?: UserFilter | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"importSchemaTypesFrom":"./src/shared-types.ts"}</p>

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
</div>
