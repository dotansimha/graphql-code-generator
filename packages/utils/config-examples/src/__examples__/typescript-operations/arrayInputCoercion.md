**Schema**

```graphql
type Query {
  users(ids: [ID!]): [String!]
}
```

**Operation**

```graphql
query Users($ids: [ID!]) {
  users(ids: $ids)
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"arrayInputCoercion":true} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UsersQueryVariables = Exact<{
  ids?: Array<string | number> | string | number | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"arrayInputCoercion":false}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UsersQueryVariables = Exact<{
  ids?: Array<string | number> | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
</div>
