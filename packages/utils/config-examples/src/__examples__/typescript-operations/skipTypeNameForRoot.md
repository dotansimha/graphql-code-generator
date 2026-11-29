> Only has an effect when `__typename` is added automatically (here via `nonOptionalTypename`). A
> root `__typename` you select explicitly is always kept.

**Schema**

```graphql
type Query {
  hello: String
}
```

**Operation**

```graphql
query Hello {
  hello
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"nonOptionalTypename":true,"skipTypeNameForRoot":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type HelloQueryVariables = Exact<{ [key: string]: never }>

export type HelloQuery = { __typename: 'Query'; hello: string | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"nonOptionalTypename":true,"skipTypeNameForRoot":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type HelloQueryVariables = Exact<{ [key: string]: never }>

export type HelloQuery = { hello: string | null }
```

</div>
</div>
