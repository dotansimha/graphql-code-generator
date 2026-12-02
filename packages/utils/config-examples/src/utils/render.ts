import { buildSchema, parse, print, type DocumentNode, type GraphQLSchema } from 'graphql';

export type ConfigExample =
  | {
      /** Config option name. */
      option: string;
      /** Why the option has no example, e.g. a link to the issue tracking it. */
      skip: string;
    }
  | {
      /** Config option name. */
      option: string;
      /** Short explanation rendered above the example. */
      note?: string;
      /** Minimal schema SDL for this option. */
      schema: string;
      /** Minimal operation(s) and fragment(s) for this option. Leave out for plugins that only read the schema. */
      operation?: string;
      /**
       * Configs to compare, one tab each, including any option they need (e.g. `enumType: 'native'`).
       * The first one is the default: it spells the default out (e.g. `{ maybeValue: 'T | null' }`), or
       * leaves the option out when it has no default, and must generate the same output as leaving the
       * option out.
       */
      variants: [Record<string, unknown>, ...Record<string, unknown>[]];
    };

export type ConfigExampleGenerate = (params: {
  schema: GraphQLSchema;
  /** `undefined` when the example has no `operation`. */
  document: DocumentNode | undefined;
  config: Record<string, unknown>;
}) => Promise<string> | string;

/**
 * Runs `generate` once per variant of every example, and renders each option's examples as Markdown,
 * keyed by option name. Each variant's output is a tab: a `<div class="code-tab">` holding a label and
 * a code block, inside a `<div class="code-tabs" data-code-tabs>`. Where nothing turns them into tabs
 * (e.g. GitHub), they read as labelled code blocks one after another.
 */
export async function renderConfigExamples({
  examples,
  generate,
}: {
  examples: ConfigExample[];
  generate: ConfigExampleGenerate;
}): Promise<Record<string, string>> {
  const byOption: Record<string, string> = {};
  for (const example of examples) {
    if ('skip' in example) {
      continue;
    }
    const run = async ({ config }: { config: Record<string, unknown> }): Promise<string> => {
      const schema = buildSchema(example.schema);
      try {
        const output = await generate({
          schema,
          document: example.operation === undefined ? undefined : parse(example.operation),
          config,
        });
        return output.trim();
      } catch (error) {
        return `// throws: ${error instanceof Error ? error.message : String(error)}`;
      }
    };

    const outputs = await Promise.all(example.variants.map(config => run({ config })));
    const { [example.option]: _defaultValue, ...withoutOption } = example.variants[0];
    if (outputs[0] !== (await run({ config: withoutOption }))) {
      throw new Error(
        `${example.option}: the first variant ${JSON.stringify(example.variants[0])} must be the default, but its output differs from leaving the option out`,
      );
    }

    const operationBlock =
      example.operation === undefined
        ? undefined
        : `**Operation**\n\n\`\`\`graphql\n${print(parse(example.operation))}\n\`\`\``;
    const blocks = [
      example.note && `> ${example.note}`,
      `**Schema**\n\n\`\`\`graphql\n${print(parse(example.schema))}\n\`\`\``,
      operationBlock,
      '**Generated TypeScript**',
      [
        '<div class="code-tabs" data-code-tabs>',
        ...example.variants.map(
          (config, variantIndex) =>
            `<div class="code-tab">\n<p class="code-tab-label">${JSON.stringify(config)}${
              variantIndex === 0 ? ' (default)' : ''
            }</p>\n\n\`\`\`ts\n${outputs[variantIndex]}\n\`\`\`\n\n</div>`,
        ),
        '</div>',
      ].join('\n'),
    ];
    if (example.option in byOption) {
      throw new Error(
        `${example.option} has more than one example: add its forms as variants instead`,
      );
    }
    byOption[example.option] = blocks.filter(Boolean).join('\n\n') + '\n';
  }
  return byOption;
}
