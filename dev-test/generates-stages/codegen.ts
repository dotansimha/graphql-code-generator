import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: './schema.graphql',
  generates: {
    './enums.generated.ts': [
      { plugins: ['./enum-types-plugin.cjs'] },
      { plugins: ['./enum-values-plugin.cjs'] },
    ],
  },
};

export default config;
