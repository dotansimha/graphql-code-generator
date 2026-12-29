import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'fs';
import { join, relative, sep } from 'path';
import { parse, print, printSchema } from 'graphql';
import '@graphql-codegen/testing';
import {
  getCachedDocumentNodeFromSchema,
  type CodegenPlugin,
  type Types,
} from '@graphql-codegen/plugin-helpers';
import { executeCodegen, generate } from '../src/index.js';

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
  '@graphql-codegen/schema-only': {
    plugin: (_schema, _documents, config) => ({ schema: parse(config.sdl) }),
  },
  '@graphql-codegen/documents-only': {
    plugin: (_schema, _documents, config) => ({
      documents: [{ location: 'returned.graphql', document: parse(config.operation) }],
    }),
  },
  '@graphql-codegen/no-output': {
    plugin: () => ({}),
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

  it('runs a stage without a preset once on the `generates` key after a preset stage, with its files and meta', async () => {
    const twoFilesPreset: Types.OutputPreset = {
      buildGeneratesSection: options =>
        ['out.ts', 'other.ts'].map(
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
    // The second stage appends to `out.ts` only, and does not run through the first stage's preset
    expect(result.map(({ filename, content }) => `=== ${filename}\n${content}`).join('\n\n'))
      .toMatchInlineSnapshot(`
        "=== out.ts
        // out.ts
        /* CONSUMER received pluginContext.output: {
          "files": {
            "out.ts": {
              "prepend": [],
              "content": "// out.ts",
              "append": []
            },
            "other.ts": {
              "prepend": [],
              "content": "// other.ts",
              "append": []
            }
          },
          "meta": {
            "out.ts": true,
            "other.ts": true
          }
        } */

        === other.ts
        // other.ts"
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

  it('passes the schema and documents through a preset stage, ignoring any its plugins return', async () => {
    const returningPreset: Types.OutputPreset = {
      buildGeneratesSection: (options): Types.GenerateOptions[] => [
        {
          filename: 'out.ts',
          pluginMap: {
            'schema-producer': plugins['@graphql-codegen/schema-producer'],
            'documents-producer': plugins['@graphql-codegen/documents-producer'],
          },
          plugins: [{ 'schema-producer': {} }, { 'documents-producer': {} }],
          schema: options.schema,
          documents: options.documents,
          config: options.config,
        },
      ],
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          {
            preset: returningPreset,
            config: {
              name: 'IGNORED',
              sdl: 'type Query { ignored: Int }',
              documents: [{ location: 'ignored.graphql', operation: 'query Ignored { f }' }],
            },
          },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "// SCHEMA IGNORED
      // DOCUMENTS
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

  it('gives a later preset stage the schema and documents a stage without a preset returns', async () => {
    const printerPreset: Types.OutputPreset = {
      buildGeneratesSection: options => [
        {
          filename: 'out.ts',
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
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { preset: printerPreset, config: { label: 'STAGE 1' } },
          {
            plugins: ['schema-producer', 'documents-producer'],
            config: {
              name: 'TWO',
              sdl: 'type Query { f: String, added: Int }',
              documents: [{ location: 'returned.graphql', operation: 'query Returned { added }' }],
            },
          },
          { preset: printerPreset, config: { label: 'STAGE 3' } },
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
      1814714043.graphql: query Loaded {
        f
      }
      */
      // SCHEMA TWO
      // DOCUMENTS
      /* STAGE 3 INPUTS-PRINTER received schema:
      type Query {
        f: String
        added: Int
      }
      documents:
      1814714043.graphql: query Loaded {
        f
      }
      returned.graphql: query Returned {
        added
      }
      */"
    `);
  });

  it('keeps the `contentComparison` a preset stage set for a file through a stage without a preset', async () => {
    const diskPreset: Types.OutputPreset = {
      buildGeneratesSection: options => [
        {
          filename: 'out.ts',
          pluginMap: { producer: plugins['@graphql-codegen/producer'] },
          plugins: [{ producer: {} }],
          schema: options.schema,
          documents: options.documents,
          config: { ...options.config, content: '// ONE' },
          contentComparison: 'disk',
        },
      ],
    };

    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { preset: diskPreset },
          { plugins: ['producer'], config: { content: '// TWO' } },
        ],
      },
    });

    expect(error).toBeNull();
    // Without the preset's setting, `out.ts` would get the entry's `contentComparison`, which is not set
    expect(result[0].contentComparison).toBe('disk');
  });

  it('adds no output for a plugin that returns `{}`, and passes the schema and documents through', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [{ plugins: ['no-output'] }, { plugins: ['inputs-printer', 'consumer'] }],
        'no-output.ts': { plugins: ['no-output'] },
      },
    });

    expect(error).toBeNull();
    expect(result.map(({ filename, content }) => `=== ${filename}\n${content}`).join('\n\n'))
      .toMatchInlineSnapshot(`
        "=== out.ts
        /* INPUTS-PRINTER received schema:
        type Query {
          f: String
        }
        documents:
        1814714043.graphql: query Loaded {
          f
        }
        */
        /* CONSUMER received pluginContext.output: {
          "files": {},
          "meta": {}
        } */"
      `);
  });

  it.each(['out.ts', 'src/gql/'])('adds no output for empty content on %s', async filename => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      pluginLoader: name => plugins[name],
      generates: {
        [filename]: { plugins: ['producer'], config: { content: '' } },
      },
    });

    expect(error).toBeNull();
    expect(result).toEqual([]);
  });

  it('gives the next stage the schema and documents plugins return without `content`', async () => {
    const { result, error } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      documents: 'query Loaded { f }',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          {
            plugins: ['schema-only', 'documents-only'],
            config: {
              sdl: 'type Query { added: Int }',
              operation: 'query Returned { added }',
            },
          },
          { plugins: ['inputs-printer'] },
        ],
      },
    });

    expect(error).toBeNull();
    expect(result[0].content).toMatchInlineSnapshot(`
      "/* INPUTS-PRINTER received schema:
      type Query {
        added: Int
      }
      documents:
      returned.graphql: query Returned {
        added
      }
      */"
    `);
  });

  it('returns the error of a later stage preset that cannot be loaded, before loading the schema', async () => {
    const { error } = await executeCodegen({
      schema: './does-not-exist.graphql',
      pluginLoader: name => plugins[name],
      generates: {
        'out.ts': [
          { plugins: ['no-output'] },
          // @ts-expect-error intentionally invalid preset name
          { preset: 'this-preset-does-not-exist' },
        ],
      },
    });

    expect(error?.message).toContain("Unable to find preset matching 'this-preset-does-not-exist'");
    expect(error?.message).not.toContain('Failed to load schema');
  });

  describe('on a folder key, run twice', () => {
    let outputDir: string;

    beforeEach(() => {
      const tempDir = join(__dirname, '..', 'temp');
      mkdirSync(tempDir, { recursive: true });
      outputDir = mkdtempSync(join(tempDir, 'generates-stages-spec-'));
    });

    afterEach(() => {
      rmSync(outputDir, { recursive: true, force: true });
    });

    it('writes the same client preset files from the schema an earlier stage returns', async () => {
      const runCodegen = async (): Promise<Record<string, string>> => {
        await generate({
          schema: SIMPLE_TEST_SCHEMA,
          documents: 'query Loaded { f }',
          silent: true,
          pluginLoader: name => plugins[name],
          generates: {
            [`${outputDir}/gql/`]: [
              { plugins: ['schema-only'], config: { sdl: 'type Query { f: Int }' } },
              { preset: 'client' },
            ],
          },
        });
        return Object.fromEntries(
          readdirSync(join(outputDir, 'gql')).map(filename => [
            filename,
            readFileSync(join(outputDir, 'gql', filename), 'utf-8'),
          ]),
        );
      };

      const firstRun = await runCodegen();
      const secondRun = await runCodegen();

      expect(secondRun).toEqual(firstRun);
      expect(Object.keys(firstRun)).toEqual([
        'fragment-masking.ts',
        'gql.ts',
        'graphql.ts',
        'index.ts',
      ]);
      expect(firstRun['graphql.ts']).toMatchInlineSnapshot(`
        "/* eslint-disable */
        import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
        /** Internal type. DO NOT USE DIRECTLY. */
        type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
        /** Internal type. DO NOT USE DIRECTLY. */
        export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
        export type LoadedQueryVariables = Exact<{ [key: string]: never; }>;


        export type LoadedQuery = { f: number | null };


        export const LoadedDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Loaded"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"f"}}]}}]} as unknown as DocumentNode<LoadedQuery, LoadedQueryVariables>;"
      `);
    });

    it('writes the same preset file when the folder key has no trailing slash', async () => {
      const oneFilePreset: Types.OutputPreset = {
        buildGeneratesSection: options => [
          {
            filename: join(options.baseOutputDir, 'types.ts'),
            pluginMap: { 'inputs-printer': plugins['@graphql-codegen/inputs-printer'] },
            plugins: [{ 'inputs-printer': {} }],
            schema: options.schema,
            documents: options.documents,
            config: options.config,
          },
        ],
      };
      const runCodegen = async (): Promise<string> => {
        await generate({
          schema: SIMPLE_TEST_SCHEMA,
          silent: true,
          pluginLoader: name => plugins[name],
          generates: {
            [`${outputDir}/gql`]: [
              { plugins: ['schema-only'], config: { sdl: 'type Query { added: Int }' } },
              { preset: oneFilePreset },
            ],
          },
        });
        return readFileSync(join(outputDir, 'gql', 'types.ts'), 'utf-8');
      };

      const firstRun = await runCodegen();
      const secondRun = await runCodegen();

      expect(secondRun).toBe(firstRun);
      expect(firstRun).toMatchInlineSnapshot(`
        "/* INPUTS-PRINTER received schema:
        type Query {
          added: Int
        }
        documents:
        */"
      `);
    });

    it('generates again after a query edit, with the client preset in a later stage', async () => {
      // Relative with `/`, as an absolute Windows path such as `C:\dir/**` is loaded as a Git pointer
      const relativeOutputDir = relative(process.cwd(), outputDir).split(sep).join('/');
      const runCodegen = async ({ operation }: { operation: string }): Promise<string> => {
        writeFileSync(
          join(outputDir, 'query.ts'),
          `import { gql } from 'graphql-tag';\nexport const query = gql\`${operation}\`;\n`,
        );
        await generate({
          schema: 'type Query { f: Int, added: Int }',
          documents: `${relativeOutputDir}/**/*.ts`,
          silent: true,
          pluginLoader: name => plugins[name],
          generates: {
            [`${relativeOutputDir}/gql/`]: [
              { plugins: ['no-output'] },
              { preset: 'client', config: { documentMode: 'graphQLTag' } },
            ],
          },
        });
        return readFileSync(join(outputDir, 'gql', 'graphql.ts'), 'utf-8');
      };

      await runCodegen({ operation: 'query Loaded { f }' });
      const secondRun = await runCodegen({ operation: 'query Loaded { added }' });

      expect(secondRun).toContain('added: number | null');
      expect(secondRun).not.toContain('f: number | null');
    });

    it("applies the `prepareDocuments` of every stage's preset, in stage order", async () => {
      for (const name of ['One', 'Two', 'Three']) {
        writeFileSync(join(outputDir, `${name}.graphql`), `query ${name} { f }`);
      }
      const addingPreset: Types.OutputPreset = {
        prepareDocuments: (_outputFilePath, documents) => [
          ...documents,
          join(outputDir, 'Two.graphql'),
        ],
        buildGeneratesSection: () => [],
      };
      // Only finds `Two.graphql` to swap if the preset of the earlier stage has added it
      const swappingPreset: Types.OutputPreset = {
        prepareDocuments: (_outputFilePath, documents) =>
          documents.map(document =>
            document === join(outputDir, 'Two.graphql')
              ? join(outputDir, 'Three.graphql')
              : document,
          ),
        buildGeneratesSection: options => [
          {
            filename: 'out.ts',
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
        documents: join(outputDir, 'One.graphql'),
        pluginLoader: name => plugins[name],
        generates: {
          'out.ts': [{ preset: addingPreset }, { preset: swappingPreset }],
        },
      });

      expect(error).toBeNull();
      expect(result[0].content).toContain('query One');
      expect(result[0].content).toContain('query Three');
      expect(result[0].content).not.toContain('query Two');
    });
  });
});
