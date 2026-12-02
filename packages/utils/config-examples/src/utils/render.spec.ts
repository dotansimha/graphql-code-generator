import { renderConfigExamples } from './render.js';

const schema = /* GraphQL */ `
  type Query {
    hello: String
  }
`;

const operation = /* GraphQL */ `
  query Hello {
    hello
  }
`;

describe('renderConfigExamples', () => {
  it('shows each variant’s whole output in a tab labelled with its config', async () => {
    const byOption = await renderConfigExamples({
      generate: ({ config }) => (config.strict ? 'type A = number;' : 'type A = string;'),
      examples: [
        { option: 'strict', schema, operation, variants: [{ strict: false }, { strict: true }] },
      ],
    });

    expect(byOption.strict).toContain(
      [
        '<div class="code-tabs" data-code-tabs>',
        '<div class="code-tab">',
        '<p class="code-tab-label">{"strict":false} (default)</p>',
        '',
        '```ts',
        'type A = string;',
        '```',
        '',
        '</div>',
        '<div class="code-tab">',
        '<p class="code-tab-label">{"strict":true}</p>',
        '',
        '```ts',
        'type A = number;',
        '```',
        '',
        '</div>',
        '</div>',
      ].join('\n'),
    );
  });

  it('throws when the first variant does not generate the same output as leaving the option out', async () => {
    await expect(
      renderConfigExamples({
        generate: ({ config }) =>
          config.strict === false ? 'type A = number;' : 'type A = string;',
        examples: [
          { option: 'strict', schema, operation, variants: [{ strict: false }, { strict: true }] },
        ],
      }),
    ).rejects.toThrow('strict: the first variant {"strict":false} must be the default');
  });

  it('shows the error of a variant that throws', async () => {
    const byOption = await renderConfigExamples({
      generate: ({ config }) => {
        if (config.strict) {
          throw new Error('Unknown scalar');
        }
        return 'type A = string;';
      },
      examples: [
        { option: 'strict', schema, operation, variants: [{ strict: false }, { strict: true }] },
      ],
    });

    expect(byOption.strict).toContain('```ts\n// throws: Unknown scalar\n```');
  });

  it('throws when an option has more than one example', async () => {
    await expect(
      renderConfigExamples({
        generate: () => 'type A = string;',
        examples: [
          { option: 'strict', schema, operation, variants: [{}] },
          { option: 'strict', schema, operation, variants: [{}] },
        ],
      }),
    ).rejects.toThrow('strict has more than one example');
  });

  it('leaves out the Operation block when the example has no operation', async () => {
    const byOption = await renderConfigExamples({
      generate: ({ document }) => (document === undefined ? 'no document' : 'has document'),
      examples: [
        { option: 'strict', schema, variants: [{ strict: false }] },
        { option: 'loose', schema, operation, variants: [{ loose: false }] },
      ],
    });

    expect(byOption.strict).not.toContain('**Operation**');
    expect(byOption.strict).toContain('no document');
    expect(byOption.loose).toContain('**Operation**');
    expect(byOption.loose).toContain('has document');
  });

  it('renders nothing for a skipped option', async () => {
    const byOption = await renderConfigExamples({
      generate: () => 'type A = string;',
      examples: [{ option: 'strict', skip: 'tracked in an issue' }],
    });

    expect(byOption).toEqual({});
  });
});
