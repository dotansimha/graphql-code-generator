> The import of the `importSchemaTypesFrom` file is always `import type`. This option affects
> imports of external enums and scalars.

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
<p class="code-tab-label">{"enumValues":{"Role":"./my-enums#MyRole"},"useTypeImports":false} (default)</p>

```ts
import { MyRole as Role } from './my-enums'

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export { Role }

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"enumValues":{"Role":"./my-enums#MyRole"},"useTypeImports":true}</p>

```ts
import type { MyRole as Role } from './my-enums'

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type { Role }

export type GetRoleQueryVariables = Exact<{ [key: string]: never }>

export type GetRoleQuery = { role: Role | null }
```

</div>
</div>
