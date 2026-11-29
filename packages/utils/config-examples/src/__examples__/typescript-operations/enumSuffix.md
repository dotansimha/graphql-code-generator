**Schema**

```graphql
type Query {
  role: Role
}

enum Role {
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
<p class="code-tab-label">{"enumType":"native","typesSuffix":"Type","enumSuffix":true} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export enum RoleType {
  AdminType = 'ADMIN',
  UserType = 'USER'
}

export type GetRoleQueryVariablesType = Exact<{ [key: string]: never }>

export type GetRoleQueryType = { role: RoleType | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"enumType":"native","typesSuffix":"Type","enumSuffix":false}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export enum Role {
  AdminType = 'ADMIN',
  UserType = 'USER'
}

export type GetRoleQueryVariablesType = Exact<{ [key: string]: never }>

export type GetRoleQueryType = { role: Role | null }
```

</div>
</div>
