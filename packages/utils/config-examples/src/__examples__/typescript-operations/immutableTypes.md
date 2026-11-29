**Schema**

```graphql
type Query {
  users(filter: UserFilter): [String!]!
}

input UserFilter {
  names: [String!]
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
<p class="code-tab-label">{"immutableTypes":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  names?: Array<string> | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter?: UserFilter | null | undefined
}>

export type UsersQuery = { users: Array<string> }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"immutableTypes":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  readonly names?: ReadonlyArray<string> | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter?: UserFilter | null | undefined
}>

export type UsersQuery = { readonly users: ReadonlyArray<string> }
```

</div>
</div>
