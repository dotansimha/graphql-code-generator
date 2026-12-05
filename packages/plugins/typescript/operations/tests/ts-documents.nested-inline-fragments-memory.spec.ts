import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { buildSchema, parse } from 'graphql';
import { plugin } from '../src/index.js';

const NESTING_DEPTH = 3;
const MAX_CONTENT_LENGTH = 1_000_000;

// Wraps the innermost selection in `NESTING_DEPTH` levels of `innerBlocks { innerBlocks { ... on WpCoreColumnsBlock { ... } } }`
const buildNestedSelection = (depth: number): string => {
  if (depth === 0) {
    return 'innerBlocks { innerBlocks { ...WpCoreImageBlockForGalleryFragment } }';
  }
  return `innerBlocks { innerBlocks { ... on WpCoreColumnsBlock { ${buildNestedSelection(depth - 1)} } } }`;
};

describe('TypeScript Operations Plugin - deeply nested inline fragments (issue #9010)', () => {
  it('generates types for nested innerBlocks without exhausting time or memory', async () => {
    const schema = buildSchema(
      await readFile(
        join(__dirname, '../../../../graphql-codegen-cli/tests/test-files/gatsby/schema.graphql'),
        'utf8',
      ),
    );
    const document = /* GraphQL */ `
      fragment WPColumns on WpCoreColumnsBlock {
        ${buildNestedSelection(NESTING_DEPTH - 1)}
      }
      fragment WpCoreImageBlockForGalleryFragment on WpCoreImageBlock {
        __typename
      }
    `;

    const { content } = await plugin(
      schema,
      [{ location: 'test.ts', document: parse(document) }],
      {},
      { outputFile: '' },
    );

    expect(content).toBeTruthy();
    expect(content.length).toBeLessThan(MAX_CONTENT_LENGTH);
  }, 60_000);
});
