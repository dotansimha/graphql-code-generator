import { buildASTSchema, parse } from 'graphql';
import type { Types } from '@graphql-codegen/plugin-helpers';
import { codegen } from '../src/index.js';

const schema = parse(/* GraphQL */ `
  type Query {
    hello: String
  }
`);

const baseOptions: Types.GenerateOptions = {
  filename: 'out.ts',
  schema,
  schemaAst: buildASTSchema(schema),
  documents: [],
  config: {},
  plugins: [{ complex: {} }, { plain: {} }, { empty: {} }],
  pluginMap: {
    complex: {
      plugin: () => ({
        content: 'const complex = 1;',
        prepend: ['import { a } from "a";', '/* header */', null, 'import { a } from "a";'],
        append: ['// complex end'],
        meta: { typeName: 'Complex' },
      }),
    },
    plain: {
      plugin: () => 'const plain = 2;',
    },
    empty: {
      plugin: () => '',
    },
  },
};

describe('codegen output hooks', () => {
  it('passes each plugin output to onPluginOutput', async () => {
    const pluginOutputs: { [pluginName: string]: Types.PluginOutput } = {};

    await codegen({
      ...baseOptions,
      onPluginOutput: ({ pluginName, output }) => {
        pluginOutputs[pluginName] = output;
      },
    });

    expect(pluginOutputs).toEqual({
      complex: {
        content: 'const complex = 1;',
        prepend: ['import { a } from "a";', '/* header */', null, 'import { a } from "a";'],
        append: ['// complex end'],
        meta: { typeName: 'Complex' },
      },
      plain: 'const plain = 2;',
      empty: '',
    });
  });

  it('calls onPluginOutput in listed plugin order when an earlier plugin finishes last', async () => {
    const calledPlugins: string[] = [];

    await codegen({
      ...baseOptions,
      plugins: [{ slow: {} }, { plain: {} }, { slow: {} }],
      pluginMap: {
        slow: {
          plugin: async () => {
            await new Promise(resolve => setTimeout(resolve, 20));
            return 'const slow = 1;';
          },
        },
        plain: {
          plugin: () => 'const plain = 2;',
        },
      },
      onPluginOutput: ({ pluginName }) => {
        calledPlugins.push(pluginName);
      },
    });

    expect(calledPlugins).toEqual(['slow', 'plain', 'slow']);
  });

  it('passes the file parts to onOutputFileParts', async () => {
    const receivedParts: Types.OutputFileParts[] = [];

    await codegen({
      ...baseOptions,
      onOutputFileParts: ({ parts }) => {
        receivedParts.push(parts);
      },
    });

    expect(receivedParts).toEqual([
      {
        prepend: ['/* header */', 'import { a } from "a";'],
        content: 'const complex = 1;\nconst plain = 2;',
        append: ['// complex end'],
      },
    ]);
  });

  it('does not call onOutputFileParts when every plugin returns an object without content', async () => {
    const receivedParts: Types.OutputFileParts[] = [];

    const content = await codegen({
      ...baseOptions,
      plugins: [{ noOutput: {} }, { schemaOnly: {} }],
      pluginMap: {
        noOutput: {
          plugin: () => ({}),
        },
        schemaOnly: {
          plugin: () => ({ schema }),
        },
      },
      onOutputFileParts: ({ parts }) => {
        receivedParts.push(parts);
      },
    });

    expect(content).toBe('');
    expect(receivedParts).toEqual([]);
  });

  it('calls onOutputFileParts when only some plugins return an object without content', async () => {
    const receivedParts: Types.OutputFileParts[] = [];

    await codegen({
      ...baseOptions,
      plugins: [{ schemaOnly: {} }, { plain: {} }],
      pluginMap: {
        ...baseOptions.pluginMap,
        schemaOnly: {
          plugin: () => ({ schema }),
        },
      },
      onOutputFileParts: ({ parts }) => {
        receivedParts.push(parts);
      },
    });

    expect(receivedParts).toEqual([{ prepend: [], content: 'const plain = 2;', append: [] }]);
  });

  it.each([
    { name: 'an empty string', output: '' },
    { name: 'empty content', output: { content: '' } },
    // Not in the `PluginOutput` type, but a plugin without types can return it
    { name: 'undefined', output: undefined },
  ])('calls onOutputFileParts with empty parts when a plugin returns $name', async ({ output }) => {
    const receivedParts: Types.OutputFileParts[] = [];

    await codegen({
      ...baseOptions,
      plugins: [{ untyped: {} }],
      // `any` because `PluginFunction` does not allow `undefined`
      pluginMap: { untyped: { plugin: (): any => output } },
      onOutputFileParts: ({ parts }) => {
        receivedParts.push(parts);
      },
    });

    expect(receivedParts).toEqual([{ prepend: [], content: '', append: [] }]);
  });

  it('returns the same string with and without hooks that change what they receive', async () => {
    const withoutHooks = await codegen(baseOptions);
    const withHooks = await codegen({
      ...baseOptions,
      onPluginOutput: ({ output }) => {
        if (typeof output === 'object') {
          output.prepend?.push('import { changed } from "plugin-output";');
          output.append?.push('// changed by onPluginOutput');
        }
      },
      onOutputFileParts: ({ parts }) => {
        parts.prepend.push('import { changed } from "file-parts";');
        parts.append.push('// changed by onOutputFileParts');
      },
    });

    expect(withoutHooks).toBe(
      '/* header */\nimport { a } from "a";\nconst complex = 1;\nconst plain = 2;\n// complex end',
    );
    expect(withHooks).toBe(withoutHooks);
  });
});
