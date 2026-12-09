import { executeCodegen } from '@graphql-codegen/cli';
import { preset } from '../src/index.js';

describe('client-preset - namingConvention', () => {
  it('applies a custom suffix once and keeps operation types in sync with the document', async () => {
    const { result } = await executeCodegen({
      schema: /* GraphQL */ `
        type Query {
          user: String!
        }
      `,
      documents: /* GraphQL */ `
        query User {
          user
        }
      `,
      generates: {
        'out/': {
          preset,
          config: {
            namingConvention: {
              typeNames: (name: string) => `${name}CustomSuffix`,
            },
          },
        },
      },
    });

    const content = result.find(file => file.filename === 'out/graphql.ts')?.content ?? '';
    const declared = [...content.matchAll(/export type (\w+) =/g)].map(match => match[1]);

    expect(declared).toContain('UserQueryCustomSuffix');
    expect(declared).toContain('UserQueryVariablesCustomSuffix');
    expect(declared).not.toContain('UserCustomSuffixQueryCustomSuffix');
    expect(content).toContain(
      'DocumentNode<UserQueryCustomSuffix, UserQueryVariablesCustomSuffix>',
    );
  });
});
