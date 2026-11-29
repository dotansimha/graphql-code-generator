**Schema**

```graphql
scalar DateTime

type Query {
  events(after: DateTime): [DateTime!]
}
```

**Operation**

```graphql
query Events($after: DateTime) {
  events(after: $after)
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type EventsQueryVariables = Exact<{
  after?: unknown
}>

export type EventsQuery = { events: Array<unknown> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"scalars":{"DateTime":"Date"}}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type EventsQueryVariables = Exact<{
  after?: Date | null | undefined
}>

export type EventsQuery = { events: Array<Date> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"scalars":{"DateTime":{"input":"string","output":"Date"}}}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type EventsQueryVariables = Exact<{
  after?: string | null | undefined
}>

export type EventsQuery = { events: Array<Date> | null }
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"scalars":{"DateTime":"./scalars#DateTimeValue"}}</p>

```ts
import { DateTimeValue } from './scalars'

/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type EventsQueryVariables = Exact<{
  after?: DateTimeValue | null | undefined
}>

export type EventsQuery = { events: Array<DateTimeValue> | null }
```

</div>
</div>
