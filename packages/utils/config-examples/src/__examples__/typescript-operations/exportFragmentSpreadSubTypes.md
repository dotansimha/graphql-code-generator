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
fragment SearchResultFields on SearchResult {
  ... on User {
    name
  }
  ... on Post {
    title
  }
}
```

**Generated TypeScript**

<div class="code-tabs" data-code-tabs>
<div class="code-tab">
<p class="code-tab-label">{"exportFragmentSpreadSubTypes":false} (default)</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
type SearchResultFields_User_Fragment = { name: string }

type SearchResultFields_Post_Fragment = { title: string }

export type SearchResultFieldsFragment =
  | SearchResultFields_User_Fragment
  | SearchResultFields_Post_Fragment
```

</div>
<div class="code-tab">
<p class="code-tab-label">{"exportFragmentSpreadSubTypes":true}</p>

```ts
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never }
export type SearchResultFields_User_Fragment = { name: string }

export type SearchResultFields_Post_Fragment = { title: string }

export type SearchResultFieldsFragment =
  | SearchResultFields_User_Fragment
  | SearchResultFields_Post_Fragment
```

</div>
</div>
