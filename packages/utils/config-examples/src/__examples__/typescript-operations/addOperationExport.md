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
<p class="code-tab-label">{"addOperationExport":false} (default)</p>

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
<div class="code-tab">
<p class="code-tab-label">{"addOperationExport":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type HelloQueryVariables = Exact<{ [key: string]: never }>

export type HelloQuery = { hello: string | null }

export declare const Hello: import('graphql').DocumentNode
```

</div>
</div>
