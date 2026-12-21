import { parse, print, printSchema } from 'graphql';
import '@graphql-codegen/testing';
import {
  getCachedDocumentNodeFromSchema,
  type CodegenPlugin,
  type Types,
} from '@graphql-codegen/plugin-helpers';
import { executeCodegen } from '../src/index.js';

const SIMPLE_TEST_SCHEMA = /* GraphQL */ `
  type Query {
    f: String
  }
`;

const plugins: Record<string, CodegenPlugin> = {
  '@graphql-codegen/producer': {
    plugin: (_schema, _documents, config) => ({
      content: config.content,
      prepend: config.prepend,
      append: config.append,
      meta: config.meta,
    }),
  },
  '@graphql-codegen/consumer': {
    plugin: (_schema, _documents, _config, info) =>
      `/* CONSUMER received pluginContext.output: ${JSON.stringify(info?.pluginContext?.output, null, 2)} */`,
  },
  '@graphql-codegen/schema-producer': {
    plugin: (_schema, _documents, config) => ({
      content: `// SCHEMA ${config.name}`,
      schema: parse(config.sdl),
    }),
  },
  '@graphql-codegen/schema-echo': {
    plugin: schema => ({
      content: '// SCHEMA ECHO',
      schema: getCachedDocumentNodeFromSchema(schema),
    }),
  },
  '@graphql-codegen/documents-producer': {
    plugin: (
      _schema,
      documents,
      config: { documents: { location: string; operation: string }[] },
    ) => ({
      content: '// DOCUMENTS',
      documents: [
        ...documents,
        ...config.documents.map(({ location, operation }) => ({
          location,
          document: parse(operation),
        })),
      ],
    }),
  },
  '@graphql-codegen/documents-rewriter': {
    plugin: (_schema, documents, config) => ({
      content: '// REWRITTEN',
      documents: documents.map(file => ({ ...file, document: parse(config.operation) })),
    }),
  },
  '@graphql-codegen/inputs-printer': {
    plugin: (schema, documents, config) =>
      [
        ['/*', config.label, 'INPUTS-PRINTER received schema:'].filter(Boolean).join(' '),
        printSchema(schema),
        'documents:',
        ...documents.map(file => `${file.location}: ${file.document && print(file.document)}`),
        '*/',
      ].join('\n'),
  },
};

describe('`generates` stages', () => {
  it('runs the stages in order and appends their content to one file', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: [{ producer: { content: '// ONE' } }] },
          { plugins: [{ producer: { content: '// TWO' } }] },
          { plugins: [{ producer: { content: '// THREE' } }] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result.length).toBe(1);
    expect(result[0].filename).toBe('out.ts');
    expect(result[0].content).toMatchInlineSnapshot(`
      "// ONE
      // TWO
      // THREE"
    `);
  });

  it('gives the first stage empty files and meta', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ plugins: ['consumer'] }, { plugins: [{ producer: { content: '// TWO' } }] }],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "/* CONSUMER received pluginContext.output: {
        "files": {},
        "meta": {}
      } */
      // TWO"
    `);
  });

  it('lets a later stage read the content and meta of earlier stages', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          {
            plugins: [
              {
                producer: {
                  content: '// ONE',
                  prepend: ['// HEADER'],
                  append: ['// END'],
                  meta: { a: 1 },
                },
              },
            ],
          },
          { plugins: ['consumer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// HEADER
      // ONE
      /* CONSUMER received pluginContext.output: {
        "files": {
          "out.ts": {
            "prepend": [
              "// HEADER"
            ],
            "content": "// ONE",
            "append": [
              "// END"
            ]
          }
        },
        "meta": {
          "a": 1
        }
      } */
      // END"
    `);
  });

  it('lets the meta of a later stage win on a collision', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: [{ producer: { content: '// ONE', meta: { a: 1, b: 1 } } }] },
          { plugins: [{ producer: { content: '// TWO', meta: { b: 2 } } }] },
          { plugins: ['consumer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// ONE
      // TWO
      /* CONSUMER received pluginContext.output: {
        "files": {
          "out.ts": {
            "prepend": [],
            "content": "// ONE\\n// TWO",
            "append": []
          }
        },
        "meta": {
          "a": 1,
          "b": 2
        }
      } */"
    `);
  });

  it('writes the prepend lines of all stages sorted and deduped, then their content in order, then their append lines', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          {
            plugins: [
              {
                producer: {
                  content: '// ONE',
                  prepend: ['// HEADER'],
                  append: ['// END_ONE'],
                },
              },
            ],
          },
          {
            plugins: [
              {
                producer: {
                  content: '// TWO',
                  prepend: ['import b from "b";', '// HEADER'],
                  append: ['// END_TWO'],
                },
              },
            ],
          },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// HEADER
      import b from "b";
      // ONE
      // TWO
      // END_ONE
      // END_TWO"
    `);
  });

  it('writes a single-element array and a plain object the same way, with an empty `output`', async () => {
    const singleStage = {
      plugins: [
        {
          producer: {
            content: '// ONE',
            prepend: ['import a from "a";', '// HEADER'],
            append: ['// END'],
            meta: { a: 1 },
          },
        },
        'consumer',
      ],
    };

    const arrayRun = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: { 'out.ts': [singleStage] },
    });
    const objectRun = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: { 'out.ts': singleStage },
    });

    expect(arrayRun.error).toBeNull();
    expect(objectRun.error).toBeNull();
    expect(arrayRun.result[0].content).toMatchInlineSnapshot(`
      "// HEADER
      import a from "a";
      // ONE
      /* CONSUMER received pluginContext.output: {
        "files": {},
        "meta": {}
      } */
      // END"
    `);
    expect(objectRun.result[0].content).toBe(arrayRun.result[0].content);
  });

  it("gives a stage without a preset only its own config, not an earlier plugin stage's", async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: ['inputs-printer'], config: { label: 'STAGE 1' } },
          // No `label`, so this stage prints none
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "/* STAGE 1 INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      */
      /* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      */"
    `);
  });

  it('gives the next stage the schema a stage returns', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          {
            plugins: ['schema-producer'],
            config: { name: 'ONE', sdl: 'type Query { added: Int }' },
          },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// SCHEMA ONE
      /* INPUTS-PRINTER received schema:
      type Query {
        added: Int
      }
      documents:
      */"
    `);
  });

  it('gives the next stage the documents a stage returns', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          {
            plugins: ['documents-producer'],
            config: {
              documents: [
                { location: 'returned-1.graphql', operation: 'query ReturnedOne { f }' },
                { location: 'returned-2.graphql', operation: 'query ReturnedTwo { f }' },
              ],
            },
          },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// DOCUMENTS
      /* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      1814714043.graphql: query Loaded {
        f
      }
      returned-1.graphql: query ReturnedOne {
        f
      }
      returned-2.graphql: query ReturnedTwo {
        f
      }
      */"
    `);
  });

  it('passes the schema and documents through a stage that returns neither', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: [{ producer: { content: '// ONE' } }] },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// ONE
      /* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      1814714043.graphql: query Loaded {
        f
      }
      */"
    `);
  });

  it('gives the next stage the schema of the plugin listed last when several return one', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          {
            plugins: ['schema-echo', 'schema-producer'],
            config: { name: 'B', sdl: 'type Query { fromB: Int }' },
          },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// SCHEMA ECHO
      // SCHEMA B
      /* INPUTS-PRINTER received schema:
      type Query {
        fromB: Int
      }
      documents:
      */"
    `);
  });

  it('validates returned documents that keep the hash of the loaded documents', async () => {
    const { error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Q { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: ['documents-rewriter'], config: { operation: 'query Q { nope }' } },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error?.message).toMatchInlineSnapshot(`
      "GraphQL Document Validation failed with 1 errors;
        Error 0: Cannot query field "nope" on type "Query".
          at GraphQL request:1:11"
    `);
  });

  it('accepts a returned schema that uses a directive it does not define', async () => {
    const { result, error } = await executeCodegen({
      schema: 'type Query { f: String @auth }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ plugins: ['schema-echo'] }, { plugins: ['inputs-printer'] }],
      },
    });

    // The `@auth` case is checked by `error` being `null`
    expect(error).toBeNull();
    // `printSchema` does not print directives applied to fields, so `f` shows without `@auth`
    expect(result[0].content).toMatchInlineSnapshot(`
      "// SCHEMA ECHO
      /* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      */"
    `);
  });

  it('runs a stage without a preset on each file of an earlier preset stage, with its meta', async () => {
    const twoFilesPreset: Types.OutputPreset = {
      buildGeneratesSection: options =>
        ['a.ts', 'b.ts'].map(
          (filename): Types.GenerateOptions => ({
            filename,
            pluginMap: { producer: plugins['@graphql-codegen/producer'] },
            plugins: [{ producer: {} }],
            schema: options.schema,
            documents: options.documents,
            config: { ...options.config, content: `// ${filename}`, meta: { [filename]: true } },
          }),
        ),
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ preset: twoFilesPreset }, { plugins: ['consumer'] }],
      },
    });

    expect(error).toBeNull();
    // `out.ts` is not written: the second stage runs on the preset's files only,
    // and does not run through the first stage's preset
    expect(result.map(({ filename, content }) => `=== ${filename}\n${content}`).join('\n\n'))
      .toMatchInlineSnapshot(`
      "=== a.ts
      // a.ts
      /* CONSUMER received pluginContext.output: {
        "files": {
          "a.ts": {
            "prepend": [],
            "content": "// a.ts",
            "append": []
          },
          "b.ts": {
            "prepend": [],
            "content": "// b.ts",
            "append": []
          }
        },
        "meta": {
          "a.ts": true,
          "b.ts": true
        }
      } */

      === b.ts
      // b.ts
      /* CONSUMER received pluginContext.output: {
        "files": {
          "a.ts": {
            "prepend": [],
            "content": "// a.ts",
            "append": []
          },
          "b.ts": {
            "prepend": [],
            "content": "// b.ts",
            "append": []
          }
        },
        "meta": {
          "a.ts": true,
          "b.ts": true
        }
      } */"
    `);
  });

  it('lets a preset stage read `output` in buildGeneratesSection', async () => {
    const outputReaderPreset: Types.OutputPreset = {
      buildGeneratesSection: options => [
        {
          filename: 'out.ts',
          pluginMap: { producer: plugins['@graphql-codegen/producer'] },
          plugins: [{ producer: {} }],
          schema: options.schema,
          documents: options.documents,
          config: {
            ...options.config,
            content: `// PRESET read: ${JSON.stringify(options.pluginContext?.output)}`,
          },
        },
      ],
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: ['producer'], config: { content: '// ONE', meta: { a: 1 } } },
          { preset: outputReaderPreset },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// ONE
      // PRESET read: {"files":{"out.ts":{"prepend":[],"content":"// ONE","append":[]}},"meta":{"a":1}}"
    `);
  });

  it("gives a stage without a preset each file's own documents after a preset stage", async () => {
    // Like near-operation-file: each file gets the documents of its own operation file
    const perFilePreset: Types.OutputPreset = {
      buildGeneratesSection: options =>
        [
          { filename: 'a.ts', location: 'a.graphql', operation: 'query A { f }' },
          { filename: 'b.ts', location: 'b.graphql', operation: 'query B { f }' },
        ].map(
          ({ filename, location, operation }): Types.GenerateOptions => ({
            filename,
            pluginMap: { 'inputs-printer': plugins['@graphql-codegen/inputs-printer'] },
            plugins: [{ 'inputs-printer': {} }],
            schema: options.schema,
            documents: [{ location, document: parse(operation) }],
            config: options.config,
          }),
        ),
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { preset: perFilePreset, config: { label: 'STAGE 1' } },
          { plugins: ['inputs-printer'], config: { label: 'STAGE 2' } },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result.map(({ filename, content }) => `=== ${filename}\n${content}`).join('\n\n'))
      .toMatchInlineSnapshot(`
      "=== a.ts
      /* STAGE 1 INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      a.graphql: query A {
        f
      }
      */
      /* STAGE 2 INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      a.graphql: query A {
        f
      }
      */

      === b.ts
      /* STAGE 1 INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      b.graphql: query B {
        f
      }
      */
      /* STAGE 2 INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      b.graphql: query B {
        f
      }
      */"
    `);
  });

  it("gives a stage without a preset the documents a preset stage's file returns, or else the documents the preset gave it", async () => {
    const perFilePreset: Types.OutputPreset = {
      buildGeneratesSection: (options): Types.GenerateOptions[] => [
        {
          filename: 'a.ts',
          pluginMap: { 'documents-producer': plugins['@graphql-codegen/documents-producer'] },
          plugins: [{ 'documents-producer': {} }],
          schema: options.schema,
          documents: [{ location: 'a.graphql', document: parse('query A { f }') }],
          config: {
            ...options.config,
            documents: [{ location: 'returned.graphql', operation: 'query Returned { f }' }],
          },
        },
        {
          filename: 'b.ts',
          pluginMap: { producer: plugins['@graphql-codegen/producer'] },
          plugins: [{ producer: {} }],
          schema: options.schema,
          documents: [{ location: 'b.graphql', document: parse('query B { f }') }],
          config: { ...options.config, content: '// b.ts' },
        },
      ],
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ preset: perFilePreset }, { plugins: ['inputs-printer'] }],
      },
    });

    expect(error).toBeNull();
    expect(result.map(({ filename, content }) => `=== ${filename}\n${content}`).join('\n\n'))
      .toMatchInlineSnapshot(`
        "=== a.ts
        // DOCUMENTS
        /* INPUTS-PRINTER received schema:
        type Query {
          f: String
        }
        documents:
        a.graphql: query A {
          f
        }
        returned.graphql: query Returned {
          f
        }
        */

        === b.ts
        // b.ts
        /* INPUTS-PRINTER received schema:
        type Query {
          f: String
        }
        documents:
        b.graphql: query B {
          f
        }
        */"
      `);
  });

  it("keeps each file's config and skipDocumentsValidation from a preset stage in a stage without a preset", async () => {
    // Like near-operation-file: `a.ts` gets the fragment it spreads from `b.graphql` in `externalFragments`
    const perFilePreset: Types.OutputPreset = {
      buildGeneratesSection: options => [
        {
          filename: 'a.ts',
          pluginMap: { producer: plugins['@graphql-codegen/producer'] },
          plugins: [{ producer: {} }],
          schema: options.schema,
          documents: [{ location: 'a.graphql', document: parse('query A { ...BFields }') }],
          config: {
            ...options.config,
            content: '// a.ts',
            label: 'A FILE',
            externalFragments: [
              {
                importFrom: 'b.graphql',
                node: parse('fragment BFields on Query { f }').definitions[0],
              },
            ],
          },
        },
        {
          filename: 'b.ts',
          pluginMap: { producer: plugins['@graphql-codegen/producer'] },
          plugins: [{ producer: {} }],
          schema: options.schema,
          documents: [{ location: 'b.graphql', document: parse('query B { unknownField }') }],
          config: { ...options.config, content: '// b.ts', label: 'B FILE' },
          skipDocumentsValidation: true,
        },
      ],
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ preset: perFilePreset }, { plugins: ['inputs-printer'] }],
      },
    });

    expect(error).toBeNull();
    // Stage 2 validates `a.ts` with its `externalFragments`, skips validating `b.ts`,
    // and prints the `label` of each file
    expect(result.map(({ filename, content }) => `=== ${filename}\n${content}`).join('\n\n'))
      .toMatchInlineSnapshot(`
        "=== b.ts
        // b.ts
        /* B FILE INPUTS-PRINTER received schema:
        type Query {
          f: String
        }
        documents:
        b.graphql: query B {
          unknownField
        }
        */

        === a.ts
        // a.ts
        /* A FILE INPUTS-PRINTER received schema:
        type Query {
          f: String
        }
        documents:
        a.graphql: query A {
          ...BFields
        }
        */"
      `);
  });

  it('keeps the `contentComparison` a preset stage set for a file through a stage without a preset', async () => {
    const perFilePreset: Types.OutputPreset = {
      buildGeneratesSection: options =>
        ['a.ts', 'b.ts'].map(
          (filename): Types.GenerateOptions => ({
            filename,
            pluginMap: { producer: plugins['@graphql-codegen/producer'] },
            plugins: [{ producer: {} }],
            schema: options.schema,
            documents: options.documents,
            config: { ...options.config, content: `// ${filename}` },
            contentComparison: filename === 'a.ts' ? 'disk' : undefined,
          }),
        ),
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { preset: perFilePreset },
          { plugins: ['producer'], config: { content: '// TWO' } },
        ],
      },
    });

    expect(error).toBeNull();
    // `b.ts` gets the entry's `contentComparison`, which is not set
    expect(result.map(({ filename, contentComparison }) => ({ filename, contentComparison })))
      .toMatchInlineSnapshot(`
        [
          {
            "contentComparison": "disk",
            "filename": "a.ts",
          },
          {
            "contentComparison": undefined,
            "filename": "b.ts",
          },
        ]
      `);
  });

  it('gives a preset stage the documents of all files of an earlier preset stage, deduped by location', async () => {
    const perFilePreset: Types.OutputPreset = {
      buildGeneratesSection: options =>
        [
          {
            filename: 'a.ts',
            documents: [
              { location: 'shared.graphql', document: parse('query SharedFromA { f }') },
              { location: 'a.graphql', document: parse('query A { f }') },
              { document: parse('query NoLocationA { f }') },
            ],
          },
          {
            filename: 'b.ts',
            documents: [
              { location: 'shared.graphql', document: parse('query SharedFromB { f }') },
              { location: 'b.graphql', document: parse('query B { f }') },
              { document: parse('query NoLocationB { f }') },
            ],
          },
        ].map(
          ({ filename, documents }): Types.GenerateOptions => ({
            filename,
            pluginMap: { producer: plugins['@graphql-codegen/producer'] },
            plugins: [{ producer: {} }],
            schema: options.schema,
            documents,
            config: { ...options.config, content: `// ${filename}` },
          }),
        ),
    };
    const singleFilePreset: Types.OutputPreset = {
      buildGeneratesSection: options => [
        {
          filename: 'all.ts',
          pluginMap: { 'inputs-printer': plugins['@graphql-codegen/inputs-printer'] },
          plugins: [{ 'inputs-printer': {} }],
          schema: options.schema,
          documents: options.documents,
          config: options.config,
        },
      ],
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ preset: perFilePreset }, { preset: singleFilePreset }],
      },
    });

    expect(error).toBeNull();
    // `shared.graphql` keeps its first position with the document of `b.ts`, the later file
    expect(result.map(({ filename, content }) => `=== ${filename}\n${content}`).join('\n\n'))
      .toMatchInlineSnapshot(`
      "=== a.ts
      // a.ts

      === b.ts
      // b.ts

      === all.ts
      /* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      shared.graphql: query SharedFromB {
        f
      }
      a.graphql: query A {
        f
      }
      undefined: query NoLocationA {
        f
      }
      b.graphql: query B {
        f
      }
      undefined: query NoLocationB {
        f
      }
      */"
    `);
  });
});
