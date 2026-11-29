**Schema**

```graphql
type Query {
  role: Role
}

"User role"
enum Role {
  "Administrator"
  ADMIN
  USER
}
```

**Operation**

```graphql
query GetRole {
  role
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"disableDescriptions":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
/** User role */
export type Role =
  /** Administrator */
  'ADMIN' | 'USER'

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"disableDescriptions":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type Role = 'ADMIN' | 'USER'

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
</div>
