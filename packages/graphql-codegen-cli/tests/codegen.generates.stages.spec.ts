import { parse, print, printSchema } from 'graphql';
import '@graphql-codegen/testing';
import {
  getCachedDocumentNodeFromSchema,
  type CodegenPlugin,
} from '@graphql-codegen/plugin-helpers';
import type { Types } from '@graphql-codegen/plugin-helpers';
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
    plugin: (_schema, _documents, config) => ({
      content: '// DOCUMENTS',
      documents: [{ location: config.location, document: parse(config.operation) }],
    }),
  },
  '@graphql-codegen/documents-rewriter': {
    plugin: (_schema, documents, config) => ({
      content: '// REWRITTEN',
      documents: documents.map(file => ({ ...file, document: parse(config.operation) })),
    }),
  },
  '@graphql-codegen/inputs-printer': {
    plugin: (schema, documents) =>
      [
        '/* INPUTS-PRINTER received schema:',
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

  it('gives the next stage the schema a stage returns', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: [{ 'schema-producer': { name: 'ONE', sdl: 'type Query { added: Int }' } }] },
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
            plugins: [
              {
                'documents-producer': {
                  location: 'returned.graphql',
                  operation: 'query Returned { f }',
                },
              },
            ],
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
      returned.graphql: query Returned {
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
            plugins: [
              { 'schema-producer': { name: 'A', sdl: 'type Query { fromA: Int }' } },
              { 'schema-producer': { name: 'B', sdl: 'type Query { fromB: Int }' } },
            ],
          },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// SCHEMA A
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
          { plugins: [{ 'documents-rewriter': { operation: 'query Q { nope }' } }] },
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

    expect(error).toBeNull();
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

  it('gives the next stage the documents of the last output when a preset builds several', async () => {
    const twoOutputsPreset: Types.OutputPreset = {
      buildGeneratesSection: options =>
        [
          { filename: 'a.ts', operation: 'query FromA { f }' },
          { filename: 'b.ts', operation: 'query FromB { f }' },
        ].map(
          ({ filename, operation }): Types.GenerateOptions => ({
            filename,
            pluginMap: {
              'inputs-printer': plugins['@graphql-codegen/inputs-printer'],
              'documents-producer': plugins['@graphql-codegen/documents-producer'],
            },
            plugins: [
              { 'inputs-printer': {} },
              { 'documents-producer': { location: `${filename}.graphql`, operation } },
            ],
            schema: options.schema,
            documents: options.documents,
            config: options.config,
          }),
        ),
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ preset: twoOutputsPreset }, { plugins: ['inputs-printer'] }],
      },
    });

    expect(error).toBeNull();
    expect(result).toMatchInlineSnapshot(`
      [
        {
          "content": "/* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      */
      // DOCUMENTS
      /* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      b.ts.graphql: query FromB {
        f
      }
      */
      // DOCUMENTS",
          "contentComparison": undefined,
          "filename": "a.ts",
          "hooks": {},
          "overwrite": undefined,
        },
        {
          "content": "/* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      */
      // DOCUMENTS
      /* INPUTS-PRINTER received schema:
      type Query {
        f: String
      }
      documents:
      b.ts.graphql: query FromB {
        f
      }
      */
      // DOCUMENTS",
          "contentComparison": undefined,
          "filename": "b.ts",
          "hooks": {},
          "overwrite": undefined,
        },
      ]
    `);
  });
});
