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
