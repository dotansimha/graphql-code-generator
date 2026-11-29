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
<p class="code-tab-label">{"enumType":"string-literal"} (default)</p>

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
<div class="code-tab">
<p class="code-tab-label">{"enumType":"native"}</p>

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

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"enumType":"native-numeric"}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export enum Role {
  Admin = 0,
  User = 1
}

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"enumType":"const"}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export const Role = {
  Admin: 'ADMIN',
  User: 'USER'
} as const

export type Role = (typeof Role)[keyof typeof Role]
export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"enumType":"native-const"}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export const enum Role {
  Admin = 'ADMIN',
  User = 'USER'
}

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"enumType":"native-with-string-values"}</p>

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

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
</div>
