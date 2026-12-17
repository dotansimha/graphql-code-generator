import '@graphql-codegen/testing';
import { executeCodegen } from '../src/index.js';
import { getLogger } from '../src/utils/logger.js';

const SIMPLE_TEST_SCHEMA = `type MyType { f: String } type Query { f: String }`;

describe('Array `generates` value', () => {
  let warnSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    warnSpy = vi.spyOn(getLogger(), 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warnSpy.mockRestore();
  });

  it('Should use the only element and not warn', async () => {
    const { result } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      generates: {
        'out.ts': [{ plugins: ['typescript'] }],
      },
    });

    expect(result.length).toBe(1);
    expect(result[0].filename).toBe('out.ts');
    expect(result[0].content).toContain('export type MyType');
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('Should run multiple elements as stages in order and not warn', async () => {
    const { result } = await executeCodegen({
      schema: SIMPLE_TEST_SCHEMA,
      generates: {
        'out.ts': [
          { plugins: [{ add: { content: '// FIRST_ELEMENT' } }] },
          { plugins: [{ add: { content: '// SECOND_ELEMENT' } }] },
        ],
        'out2.ts': [
          { plugins: [{ add: { content: '// THIRD_ELEMENT' } }] },
          { plugins: [{ add: { content: '// FOURTH_ELEMENT' } }] },
        ],
      },
    });

    expect(result.length).toBe(2);
    expect(result[0].filename).toBe('out.ts');
    expect(result[0].content).toBe('// FIRST_ELEMENT\n// SECOND_ELEMENT');
    expect(result[1].filename).toBe('out2.ts');
    expect(result[1].content).toBe('// THIRD_ELEMENT\n// FOURTH_ELEMENT');
    expect(warnSpy).not.toHaveBeenCalled();
  });

  it('Should throw when the array is empty', async () => {
    await expect(
      executeCodegen({
        schema: SIMPLE_TEST_SCHEMA,
        generates: {
          'out.ts': [],
        },
      }),
    ).rejects.toThrow('Invalid Codegen Configuration!');
  });

  it('Should throw when an element is not a config object (old plugin list shape)', async () => {
    await expect(
      executeCodegen({
        schema: SIMPLE_TEST_SCHEMA,
        generates: {
          // Not type-valid, but possible from YAML or JS configs
          'out.ts': ['typescript'] as any,
        },
      }),
    ).rejects.toThrow('Invalid Codegen Configuration!');
  });
  it('Should throw when an element has no plugins', async () => {
    await expect(
      executeCodegen({
        schema: SIMPLE_TEST_SCHEMA,
        generates: {
          'out.ts': [{ plugins: [{ add: { content: '// FIRST_ELEMENT' } }] }, { plugins: [] }],
        },
      }),
    ).rejects.toThrow('Invalid Codegen Configuration!');
  });

  it('Should throw when an element uses a preset and there are multiple elements', async () => {
    await expect(
      executeCodegen({
        schema: SIMPLE_TEST_SCHEMA,
        generates: {
          'out/': [
            { preset: 'client', plugins: [] },
            { plugins: [{ add: { content: '// SECOND_ELEMENT' } }] },
          ],
        },
      }),
    ).rejects.toThrow('A preset can only be used in a "generates" entry with a single element.');
  });

  it.each([
    { key: 'schema', value: SIMPLE_TEST_SCHEMA },
    { key: 'documents', value: 'query { f }' },
    { key: 'hooks', value: { afterOneFileWrite: ['echo'] } },
    { key: 'overwrite', value: true },
    { key: 'contentComparison', value: 'disk' },
  ])('Should throw when a later element sets $key', async ({ key, value }) => {
    await expect(
      executeCodegen({
        schema: SIMPLE_TEST_SCHEMA,
        generates: {
          'out.ts': [
            { plugins: [{ add: { content: '// FIRST_ELEMENT' } }] },
            { plugins: [{ add: { content: '// SECOND_ELEMENT' } }], [key]: value },
          ],
        },
      }),
    ).rejects.toThrow(`The element at index 1 of the "generates" entry "out.ts" sets "${key}".`);
  });
});

describe('`generates` entry `schema`', () => {
  it('Should throw when an entry sets an empty `schema` array and there is no root `schema`', async () => {
    await expect(
      executeCodegen({
        generates: {
          'out.ts': { schema: [], plugins: ['typescript'] },
        },
      }),
    ).rejects.toThrow('Invalid Codegen Configuration!');
  });
});
