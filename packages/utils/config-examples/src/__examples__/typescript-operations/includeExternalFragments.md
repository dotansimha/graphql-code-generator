> This option has no effect in `typescript-operations`: fragments passed in through
> `externalFragments` (e.g. by a preset) are resolved into the operation types whether it is set or
> not.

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
<p class="code-tab-label">{"includeExternalFragments":false} (default)</p>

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
<p class="code-tab-label">{"includeExternalFragments":true}</p>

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
</div>
