**Schema**

```graphql
type Query {
  search: [SearchResult!]!
}

union SearchResult = User | Post

type User {
  id: ID!
  name: String!
}

type Post {
  id: ID!
  title: String!
}
```

**Operation**

```graphql
query Search {
  search {
    __typename
    ... on User {
      id
    }
    ... on Post {
      id
    }
  }
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"mergeFragmentTypes":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type SearchQueryVariables = Exact<{ [key: string]: never }>

export type SearchQuery = {
  search: Array<{ __typename: 'User'; id: string } | { __typename: 'Post'; id: string }>
}
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"mergeFragmentTypes":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] }
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type SearchQueryVariables = Exact<{ [key: string]: never }>

export type SearchQuery = { search: Array<{ id: string } & { __typename: 'User' | 'Post' }> }
```

</div>
</div>
