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
<p class="code-tab-label">{"enumType":"native","typesPrefix":"I","enumPrefix":true} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export enum IRole {
  Admin = 'ADMIN',
  User = 'USER'
}

export type IGetRoleQueryVariables = Exact<{ [key: string]: never }>

export type IGetRoleQuery = { role: IRole | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"enumType":"native","typesPrefix":"I","enumPrefix":false}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export enum Role {
  Admin = 'ADMIN',
  User = 'USER'
}

export type IGetRoleQueryVariables = Exact<{ [key: string]: never }>

export type IGetRoleQuery = { role: Role | null }
```

</div>
</div>
