**Schema**

```graphql
type Query {
  hello: String
}
```

**Operation**

```graphql
query HelloQuery {
  hello
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"dedupeOperationSuffix":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type HelloQueryQueryVariables = Exact<{ [key: string]: never }>

export type HelloQueryQuery = { hello: string | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"dedupeOperationSuffix":true}</p>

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
