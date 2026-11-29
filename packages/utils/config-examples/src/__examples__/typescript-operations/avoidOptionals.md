**Schema**

```graphql
type Query {
  users(filter: UserFilter, limit: Int = 10): [String!]
}

input UserFilter {
  name: String
  active: Boolean = true
}
```

**Operation**

```graphql
query Users($filter: UserFilter, $limit: Int = 10) {
  users(filter: $filter, limit: $limit)
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"avoidOptionals":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  name?: string | null | undefined
  active?: boolean | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter?: UserFilter | null | undefined
  limit?: number | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"avoidOptionals":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  name: string | null | undefined
  active: boolean | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter: UserFilter | null | undefined
  limit?: number | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"avoidOptionals":{"variableValue":true}}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  name?: string | null | undefined
  active?: boolean | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter: UserFilter | null | undefined
  limit?: number | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"avoidOptionals":{"inputValue":true}}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  name: string | null | undefined
  active: boolean | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter?: UserFilter | null | undefined
  limit?: number | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"avoidOptionals":{"defaultValue":true}}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type UserFilter = {
  name?: string | null | undefined
  active?: boolean | null | undefined
}

export type UsersQueryVariables = Exact<{
  filter?: UserFilter | null | undefined
  limit?: number | null | undefined
}>

export type UsersQuery = { users: Array<string> | null }
```

</div>
</div>
