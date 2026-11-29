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
    id
    ...UserFields
  }
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"inlineFragmentTypes":"inline"} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFieldsFragment = { name: string }

export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = { user: { id: string; name: string } | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"inlineFragmentTypes":"combine"}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFieldsFragment = { name: string }

export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = { user: ({ id: string } & UserFieldsFragment) | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"inlineFragmentTypes":"mask"}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFieldsFragment = { name: string } & { ' $fragmentName'?: 'UserFieldsFragment' }

export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = {
  user: ({ id: string } & { ' $fragmentRefs'?: { UserFieldsFragment: UserFieldsFragment } }) | null
}
```

</div>
</div>
