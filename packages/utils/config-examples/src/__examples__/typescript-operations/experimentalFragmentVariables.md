> A fragment that declares arguments (graphql v17 `experimentalFragmentArguments` parser option)
> gets a Variables type whether or not this option is set.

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
fragment UserFields on User {
  name
}

query GetUser {
  user {
    ...UserFields
  }
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"experimentalFragmentVariables":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFieldsFragment = { name: string }

export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = { user: { name: string } | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"experimentalFragmentVariables":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFieldsFragment = { name: string }

export type UserFieldsFragmentVariables = Exact<{ [key: string]: never }>

export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = { user: { name: string } | null }
```

</div>
</div>
