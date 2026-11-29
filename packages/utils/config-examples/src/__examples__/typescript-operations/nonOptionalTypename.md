**Schema**

```graphql
type Query {
  user: User
}

type User {
  id: ID!
  name: String!
}
```

**Operation**

```graphql
query GetUser {
  user {
    id
  }
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"nonOptionalTypename":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = { user: { id: string } | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"nonOptionalTypename":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = { __typename: 'Query'; user: { __typename: 'User'; id: string } | null }
```

</div>
</div>
