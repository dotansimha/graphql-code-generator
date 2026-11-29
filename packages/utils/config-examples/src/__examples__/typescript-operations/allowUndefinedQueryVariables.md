**Schema**

```graphql
type Query {
  user(id: ID!): String
}
```

**Operation**

```graphql
query GetUser($id: ID!) {
  user(id: $id)
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"allowUndefinedQueryVariables":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetUserQueryVariables = Exact<{
  id: string | number
}>

export type GetUserQuery = { user: string | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"allowUndefinedQueryVariables":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetUserQueryVariables =
  | Exact<{
      id: string | number
    }>
  | undefined

export type GetUserQuery = { user: string | null }
```

</div>
</div>
