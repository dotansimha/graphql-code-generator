> Requires the `graphql-sock` peer dependency.

**Schema**

```graphql
directive @semanticNonNull(levels: [Int] = [0]) on FIELD_DEFINITION

type Query {
  name: String @semanticNonNull
}
```

**Operation**

```graphql
query GetName {
  name
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"nullability":{"errorHandlingClient":false}} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetNameQueryVariables = Exact<{ [key: string]: never }>

export type GetNameQuery = { name: string | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"nullability":{"errorHandlingClient":true}}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type GetNameQueryVariables = Exact<{ [key: string]: never }>

export type GetNameQuery = { name: string }
```

</div>
</div>
