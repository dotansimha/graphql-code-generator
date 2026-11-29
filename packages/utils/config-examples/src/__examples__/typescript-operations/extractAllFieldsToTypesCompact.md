**Schema**

```graphql
type Query {
  user: User
}

type User {
  id: ID!
  friends: [User!]!
}
```

**Operation**

```graphql
query GetUser {
  user {
    id
    friends {
      id
    }
  }
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"extractAllFieldsToTypes":true,"extractAllFieldsToTypesCompact":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetUserQuery_user_User_friends_User = { id: string }

export type GetUserQuery_user_User = {
  id: string
  friends: Array<GetUserQuery_user_User_friends_User>
}

export type GetUserQuery_Query = { user: GetUserQuery_user_User | null }

export type GetUserQueryVariables = Exact<{ [key: string]: never }>

export type GetUserQuery = GetUserQuery_Query
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"extractAllFieldsToTypes":true,"extractAllFieldsToTypesCompact":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetUserQuery_user_friends = { id: string }

export type GetUserQuery_user = { id: string; friends: Array<GetUserQuery_user_friends> }

export type GetUserQuery = { user: GetUserQuery_user | null }

export type GetUserQueryVariables = Exact<{ [key: string]: never }>
```

</div>
</div>
