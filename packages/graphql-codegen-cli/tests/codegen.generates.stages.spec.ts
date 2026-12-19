import '@graphql-codegen/testing';
import type { CodegenPlugin } from '@graphql-codegen/plugin-helpers';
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
});
