**Schema**

```graphql
scalar DateTime

type Query {
  now: DateTime
}
```

**Operation**

```graphql
query Now {
  now
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"strictScalars":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type NowQueryVariables = Exact<{ [key: string]: never }>

export type NowQuery = { now: unknown }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"strictScalars":true}</p>

```ts
// throws: Unknown scalar type DateTime. Please override it using the "scalars" configuration field!
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"strictScalars":true,"scalars":{"DateTime":"string"}}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type NowQueryVariables = Exact<{ [key: string]: never }>

export type NowQuery = { now: string | null }
```

</div>
</div>
