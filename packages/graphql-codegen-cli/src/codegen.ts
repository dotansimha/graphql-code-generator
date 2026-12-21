import fs from 'fs';
import { createRequire } from 'module';
import { cpus } from 'os';
import path from 'path';
import { pathToFileURL } from 'url';
import { buildASTSchema, DocumentNode, GraphQLError, GraphQLSchema, isSchema } from 'graphql';
import { Listr, ListrTask } from 'listr2';
import { codegen, sortPrependValues } from '@graphql-codegen/core';
import {
  getCachedDocumentNodeFromSchema,
  isComplexPluginOutput,
  normalizeConfig,
  normalizeInstanceOrArray,
  normalizeOutputParam,
  Types,
  type CodegenPlugin,
} from '@graphql-codegen/plugin-helpers';
import { NoTypeDefinitionsFound, type UnnormalizedTypeDefPointer } from '@graphql-tools/load';
import { mergeTypeDefs } from '@graphql-tools/merge';
import { CodegenContext, ensureContext } from './config.js';
import { getDocumentTransform } from './documentTransforms.js';
import { isESMModule } from './isESMModule.js';
import { getPluginByName } from './plugins.js';
import { getPresetByName } from './presets.js';
import { debugLog, printLogs } from './utils/debugging.js';

const makeDefaultLoader = (from: string) => {
  if (fs.statSync(from).isDirectory()) {
    from = path.join(from, '__fake.js');
  }

  const relativeRequire = createRequire(from);

  return async (mod: string) => {
    const resolved = relativeRequire.resolve(mod);
    /**
     * `resolved` is always an absolute filesystem path. In the CJS build, TypeScript
     * rewrites `import()` into `require()`, which accepts native OS paths as-is. In
     * the ESM build, `import()` stays a real dynamic import, whose loader parses the
     * specifier as a URL — a raw Windows path (e.g. `C:\...`) is misread as a `c:`
     * protocol scheme and rejected with `ERR_UNSUPPORTED_ESM_URL_SCHEME` (see #10935,
     * which hit the same issue in `@graphql-tools/code-file-loader`). Converting to a
     * `file://` URL only for the real-ESM case avoids that.
     */
    return import(isESMModule ? pathToFileURL(resolved).href : resolved);
  };
};

type Ctx = { errors: Error[] };

function createCache(): <T>(
  namespace: string,
  key: string,
  factory: () => Promise<T>,
) => Promise<T> {
  const cache = new Map<string, Promise<unknown>>();

  return function ensure<T>(namespace: string, key: string, factory: () => Promise<T>): Promise<T> {
    const cacheKey = `${namespace}:${key}`;

    const cachedValue = cache.get(cacheKey);

    if (cachedValue) {
      return cachedValue as Promise<T>;
    }

    const value = factory();
    cache.set(cacheKey, value);

    return value;
  };
}

export async function executeCodegen(
  input: CodegenContext | Types.Config,
): Promise<{ result: Types.FileOutput[]; error: Error | null }> {
  const context = ensureContext(input);
  const config = context.getConfig();
  const pluginContext = context.getPluginContext();
  const result: Types.FileOutput[] = [];

  let rootConfig: { [key: string]: any } = {};
  let rootSchemas: Types.Schema[];
  let rootDocuments: Types.OperationDocument[];
  let rootExternalDocuments: Types.OperationDocument[];
  // Each filename maps to its stages: the elements of its `generates` value, run in order
  const generates: { [filename: string]: Types.ConfiguredOutput[] } = {};

  const cache = createCache();

  // We need a simple string to uniqually identify the provided objects (e.g. GraphQLSchema
  // instances passed inline, or custom loader functions) for the above cache.
  // Because JavaScript does not provide access to its internal object ids, we need a workaround.
  // Below is a common way to get unique ids for objects in JavaScript,
  // by using a WeakMap and autoincrementing the id.
  const jsObjectIds = new WeakMap<object, number>();
  let jsObjectIdCounter = 0;
  function getJsObjectId(obj: object): number {
    if (!jsObjectIds.has(obj)) {
      jsObjectIds.set(obj, jsObjectIdCounter++);
    }
    return jsObjectIds.get(obj)!;
  }

  function wrapTask(task: () => void | Promise<void>, source: string, taskName: string, ctx: Ctx) {
    return () =>
      context.profiler.run(async () => {
        try {
          await Promise.resolve().then(() => task());
        } catch (error: any) {
          if (source && !(error instanceof GraphQLError)) {
            error.source = source;
          }
          ctx.errors.push(error);

          throw error;
        }
      }, taskName);
  }

  async function normalize() {
    /* Load Require extensions */
    const requireExtensions = normalizeInstanceOrArray<string>(config.require);
    const loader = makeDefaultLoader(context.cwd);
    for (const mod of requireExtensions) {
      await loader(mod);
    }

    /* Root plugin  config */
    rootConfig = config.config || {};

    /* Normalize root "schema" field */
    rootSchemas = normalizeInstanceOrArray<Types.Schema>(config.schema);

    /* Normalize root "documents" field */
    rootDocuments = normalizeInstanceOrArray<Types.OperationDocument>(config.documents);

    /* Normalize root "externalDocuments" field */
    rootExternalDocuments = normalizeInstanceOrArray<Types.OperationDocument>(
      config.externalDocuments,
    );

    /* Normalize "generators" field */
    const generateKeys = Object.keys(config.generates || {});

    function throwInvalidGenerates(): never {
      throw new Error(
        `Invalid Codegen Configuration! \n
        Please make sure that your codegen config file contains the "generates" field, with a specification for the plugins you need.

        It should look like this:

        \`\`\`ts
        import type { CodegenConfig } from "@graphql-codegen/cli";

        const config: CodegenConfig = {
          schema: "my-schema.graphql",
          generates: {
            "my-file.ts": {
              plugins: ["plugin1", "plugin2", "plugin3"],
            },
          },
        };
        export default config;
        \`\`\``,
      );
    }

    if (generateKeys.length === 0) {
      throwInvalidGenerates();
    }

    const firstElementOnlyKeys = [
      'schema',
      'documents',
      'externalDocuments',
      'hooks',
      'overwrite',
      'contentComparison',
      'watchPattern',
    ] satisfies (keyof Types.ConfiguredOutput)[];

    for (const filename of generateKeys) {
      const stages = normalizeOutputParam(config.generates[filename]);

      if (stages.length === 0) {
        throwInvalidGenerates();
      }

      for (const [stageIndex, stage] of stages.entries()) {
        if (!stage || (!stage.preset && (!stage.plugins || stage.plugins.length === 0))) {
          throwInvalidGenerates();
        }

        const firstElementOnlyKey = firstElementOnlyKeys.find(key => stage[key] !== undefined);
        if (stageIndex > 0 && firstElementOnlyKey) {
          throw new Error(
            `Invalid Codegen Configuration! \n
        The element at index ${stageIndex} of the "generates" entry "${filename}" sets "${firstElementOnlyKey}".
        Only the first element of a "generates" array can set ${firstElementOnlyKeys.map(key => `"${key}"`).join(', ')}.`,
          );
        }
      }

      generates[filename] = stages;
    }

    if (
      rootSchemas.length === 0 &&
      Object.values(generates).some(
        ([{ schema }]) => !schema || (Array.isArray(schema) && schema.length === 0),
      )
    ) {
      throw new Error(
        `Invalid Codegen Configuration! \n
        Please make sure that your codegen config file contains either the "schema" field
        or every generated file has its own "schema" field.

        It should looks like that:
        schema:
          - my-schema.graphql

        or:
        generates:
          path/to/output:
            schema: my-schema.graphql
      `,
      );
    }
  }

  const isTest = process.env.NODE_ENV === 'test';

  const tasks = new Listr<Ctx, 'default' | 'verbose'>(
    [
      {
        title: 'Parse Configuration',
        task: () => normalize(),
      },
      {
        title: 'Generate outputs',
        task: (ctx, task) => {
          const generateTasks: ListrTask<Ctx>[] = Object.keys(generates).map(filename => {
            const stages = generates[filename];
            // The first stage holds the settings of the whole entry: schema, documents, hooks, ...,
            // and the preset whose `prepareDocuments` runs
            const [outputConfig] = stages;
            const hooks = outputConfig.hooks || {};

            const title = `Generate to ${filename}`;

            return {
              title,
              async task(_, subTask) {
                let outputSchemaAst: GraphQLSchema;
                let outputSchema: DocumentNode;
                const outputDocuments: Types.DocumentFile[] = [];
                const outputSpecificSchemas = normalizeInstanceOrArray<Types.Schema>(
                  outputConfig.schema,
                );
                let outputSpecificDocuments = normalizeInstanceOrArray<Types.OperationDocument>(
                  outputConfig.documents,
                );
                let outputSpecificExternalDocuments =
                  normalizeInstanceOrArray<Types.OperationDocument>(outputConfig.externalDocuments);

                let preset: Types.OutputPreset | null;
                try {
                  preset = outputConfig.preset
                    ? typeof outputConfig.preset === 'string'
                      ? await getPresetByName(outputConfig.preset, makeDefaultLoader(context.cwd))
                      : outputConfig.preset
                    : null;
                } catch (error: any) {
                  // ctx.errors is what determines CLI success/failure, so it must be pushed here
                  // before rethrowing — otherwise the CLI reports success even though the
                  // terminal printed this error.
                  ctx.errors.push(error);
                  throw error;
                }

                if (preset?.prepareDocuments) {
                  outputSpecificDocuments = await preset.prepareDocuments(
                    filename,
                    outputSpecificDocuments,
                  );
                  outputSpecificExternalDocuments = await preset.prepareDocuments(
                    filename,
                    outputSpecificExternalDocuments,
                  );
                }

                return subTask.newListr(
                  [
                    {
                      title: 'Load GraphQL schemas',
                      task: wrapTask(
                        async () => {
                          debugLog(`[CLI] Loading Schemas`);
                          const schemaPointerMap: any = {};
                          const parsedSchemas: GraphQLSchema[] = [];
                          const allSchemaDenormalizedPointers = [
                            ...rootSchemas,
                            ...outputSpecificSchemas,
                          ];

                          for (const denormalizedPtr of allSchemaDenormalizedPointers) {
                            if (isSchema(denormalizedPtr)) {
                              parsedSchemas.push(denormalizedPtr);
                            } else if (typeof denormalizedPtr === 'string') {
                              schemaPointerMap[denormalizedPtr] = {};
                            } else if (typeof denormalizedPtr === 'object') {
                              Object.assign(schemaPointerMap, denormalizedPtr);
                            }
                          }

                          const hash =
                            // `JSON.stringify` drops functions, so custom loader functions
                            // would all serialize to the same key and collide in the cache.
                            // Key them by object identity instead, like `parsedSchemas` below.
                            JSON.stringify(schemaPointerMap, (_key, value) =>
                              typeof value === 'function' ? `[fn:${getJsObjectId(value)}]` : value,
                            ) + parsedSchemas.map(getJsObjectId).join(',');
                          const result = await cache('schema', hash, async () => {
                            // collect parsed schemas
                            const schemasToMerge: GraphQLSchema[] = [...parsedSchemas];
                            // collect schemas, provided by pointers
                            if (Object.keys(schemaPointerMap).length) {
                              schemasToMerge.push(await context.loadSchema(schemaPointerMap));
                            }
                            // merge all collected schemas into one
                            const outputSchemaAst =
                              schemasToMerge.length === 1
                                ? schemasToMerge[0]
                                : buildASTSchema(mergeTypeDefs(schemasToMerge));
                            const outputSchema = getCachedDocumentNodeFromSchema(outputSchemaAst);
                            return {
                              outputSchemaAst,
                              outputSchema,
                            };
                          });

                          outputSchemaAst = result.outputSchemaAst;
                          outputSchema = result.outputSchema;
                        },
                        filename,
                        `Load GraphQL schemas: ${filename}`,
                        ctx,
                      ),
                    },
                    {
                      title: 'Load GraphQL documents',
                      task: wrapTask(
                        async () => {
                          debugLog(`[CLI] Loading Documents`);

                          const populateDocumentPointerMap = (
                            allDocumentsDenormalizedPointers: Types.OperationDocument[],
                          ): UnnormalizedTypeDefPointer => {
                            const pointer: UnnormalizedTypeDefPointer = {};
                            for (const denormalizedPtr of allDocumentsDenormalizedPointers) {
                              if (typeof denormalizedPtr === 'string') {
                                pointer[denormalizedPtr] = {};
                              } else if (typeof denormalizedPtr === 'object') {
                                Object.assign(pointer, denormalizedPtr);
                              }
                            }
                            return pointer;
                          };

                          const allDocumentsDenormalizedPointers = [
                            ...rootDocuments,
                            ...outputSpecificDocuments,
                          ];
                          const documentPointerMap = populateDocumentPointerMap(
                            allDocumentsDenormalizedPointers,
                          );

                          const hash = JSON.stringify(documentPointerMap);
                          const outputDocumentsStandard = await cache(
                            'documents',
                            hash,
                            async (): Promise<Types.DocumentFile[]> => {
                              try {
                                const documents = await context.loadDocuments(
                                  documentPointerMap,
                                  'standard',
                                );
                                return documents;
                              } catch (error) {
                                if (
                                  error instanceof NoTypeDefinitionsFound &&
                                  config.ignoreNoDocuments
                                ) {
                                  return [];
                                }
                                throw error;
                              }
                            },
                          );

                          const allExternalDocumentsDenormalizedPointers = [
                            ...rootExternalDocuments,
                            ...outputSpecificExternalDocuments,
                          ];

                          const externalDocumentsPointerMap = populateDocumentPointerMap(
                            allExternalDocumentsDenormalizedPointers,
                          );

                          const externalDocumentHash = JSON.stringify(externalDocumentsPointerMap);
                          const outputExternalDocuments = await cache(
                            'documents',
                            externalDocumentHash,
                            async (): Promise<Types.DocumentFile[]> => {
                              try {
                                const documents = await context.loadDocuments(
                                  externalDocumentsPointerMap,
                                  'external',
                                );
                                return documents;
                              } catch (error) {
                                if (
                                  error instanceof NoTypeDefinitionsFound &&
                                  config.ignoreNoDocuments
                                ) {
                                  return [];
                                }
                                throw error;
                              }
                            },
                          );

                          /**
                           * Merging `standard` and `external` documents here,
                           * so they can be processed the same way,
                           * before passed into presets and plugins
                           */
                          const processedFile: Record<string, true> = {};
                          const mergedDocuments = [
                            ...outputDocumentsStandard,
                            ...outputExternalDocuments,
                          ];
                          for (const file of mergedDocuments) {
                            const fileIdentifier = (file.location || '') + (file.hash || '');
                            if (processedFile[fileIdentifier]) {
                              continue;
                            }

                            outputDocuments.push(file);
                            processedFile[fileIdentifier] = true;
                          }
                        },
                        filename,
                        `Load GraphQL documents: ${filename}`,
                        ctx,
                      ),
                    },
                    {
                      title: 'Generate',
                      task: wrapTask(
                        async () => {
                          debugLog(`[CLI] Generating output`);
                          const pluginLoader =
                            config.pluginLoader || makeDefaultLoader(context.cwd);

                          // Every stage adds its file parts and plugin `meta` here,
                          // and later stages read it as `pluginContext.output`.
                          const stageOutput: Types.StageOutput = { files: {}, meta: {} };
                          // A copy, because all `generates` entries share `pluginContext` and run concurrently
                          const stagePluginContext = { ...pluginContext, output: stageOutput };
                          // The parts of each file, kept apart from `stageOutput.files` so a plugin
                          // that changes `pluginContext.output` can't rewrite an earlier stage's parts
                          const filePartsByFilename: { [filename: string]: Types.OutputFileParts } =
                            {};
                          const contentComparisonByFilename: {
                            [filename: string]: Types.ContentComparison | undefined;
                          } = {};
                          // What the next stage gets, replaced by the `schema` that a stage's plugins return
                          let stageSchema = outputSchema;
                          let stageSchemaAst = outputSchemaAst;
                          // The documents of each file: the `documents` its last output returned,
                          // or else the `documents` that output was given
                          const documentsByFilename: {
                            [filename: string]: Types.DocumentFile[];
                          } = {};
                          // The options a preset stage last ran each of its files with, e.g. the per-file
                          // `config` and `skipDocumentsValidation` the preset set for it
                          const outputArgsByFilename: {
                            [filename: string]: Types.GenerateOptions | undefined;
                          } = {};

                          for (const stage of stages) {
                            const stagePreset = stage.preset
                              ? typeof stage.preset === 'string'
                                ? await getPresetByName(
                                    stage.preset,
                                    makeDefaultLoader(context.cwd),
                                  )
                                : stage.preset
                              : null;

                            const normalizedPluginsArray = normalizeConfig(stage.plugins);

                            const pluginPackages = await Promise.all(
                              normalizedPluginsArray.map(plugin =>
                                getPluginByName(Object.keys(plugin)[0], pluginLoader),
                              ),
                            );

                            const pluginMap: {
                              [name: string]: CodegenPlugin;
                            } = Object.fromEntries(
                              pluginPackages.map((pluginPackage, pluginIndex) => {
                                const plugin = normalizedPluginsArray[pluginIndex];
                                const name = Object.keys(plugin)[0];
                                return [name, pluginPackage];
                              }),
                            );

                            const stageTemplateConfig = stage.config || {};
                            // A string `config` is passed to the plugins as `value`
                            const stageConfig =
                              typeof stageTemplateConfig === 'string'
                                ? { value: stageTemplateConfig }
                                : stageTemplateConfig;

                            const rawMergedConfig = {
                              ...rootConfig,
                              importExtension: config.importExtension,
                              ...stageConfig,
                            };

                            const importExtension = rawMergedConfig.importExtension ?? '';

                            const mergedConfig = {
                              ...rawMergedConfig,
                              importExtension,
                            };

                            const documentTransforms = Array.isArray(stage.documentTransforms)
                              ? await Promise.all(
                                  stage.documentTransforms.map(async (config, index) => {
                                    return await getDocumentTransform(
                                      config,
                                      makeDefaultLoader(context.cwd),
                                      `the element at index ${index} of the documentTransforms`,
                                    );
                                  }),
                                )
                              : [];

                            // The documents of all files, deduped by `location` with a later file winning,
                            // or the loaded documents when there is no file yet.
                            // For example, files `a.ts`: [x.graphql (v1), no location] and
                            // `b.ts`: [x.graphql (v2), y.graphql] → [x.graphql (v2), no location, y.graphql]
                            const filesDocuments = Object.values(documentsByFilename);
                            const presetDocuments =
                              filesDocuments.length === 0
                                ? outputDocuments
                                : [
                                    ...new Map(
                                      filesDocuments
                                        .flat()
                                        .map(document => [document.location || Symbol(), document]),
                                    ).values(),
                                  ];
                            // A stage without a preset runs on every file written so far,
                            // or on the `generates` key when there is none yet
                            const pluginStageFilenames = Object.keys(filePartsByFilename);

                            const outputs: Types.GenerateOptions[] = stagePreset
                              ? await context.profiler.run(
                                  async () =>
                                    stagePreset.buildGeneratesSection({
                                      baseOutputDir: filename,
                                      presetConfig: stage.presetConfig || {},
                                      plugins: normalizedPluginsArray,
                                      schema: stageSchema,
                                      schemaAst: stageSchemaAst,
                                      documents: presetDocuments,
                                      config: mergedConfig,
                                      pluginMap,
                                      pluginContext: stagePluginContext,
                                      profiler: context.profiler,
                                      documentTransforms,
                                    }),
                                  `Build Generates Section: ${filename}`,
                                )
                              : (pluginStageFilenames.length > 0
                                  ? pluginStageFilenames
                                  : [filename]
                                ).map((outputFilename): Types.GenerateOptions => {
                                  // Not set for a file no preset stage wrote
                                  const fileOutputArgs = outputArgsByFilename[outputFilename];
                                  return {
                                    filename: outputFilename,
                                    plugins: normalizedPluginsArray,
                                    schema: stageSchema,
                                    schemaAst: stageSchemaAst,
                                    documents:
                                      documentsByFilename[outputFilename] || outputDocuments,
                                    // The stage's `config` laid over the file's.
                                    // For example, file `{ label: 'A', externalFragments: [BFields] }`
                                    // and stage `{ label: 'B' }` → `{ label: 'B', externalFragments: [BFields] }`
                                    config: { ...fileOutputArgs?.config, ...mergedConfig },
                                    skipDocumentsValidation:
                                      fileOutputArgs?.skipDocumentsValidation,
                                    pluginMap,
                                    pluginContext: stagePluginContext,
                                    profiler: context.profiler,
                                    documentTransforms,
                                  };
                                });

                            const process = async (
                              outputArgs: Types.GenerateOptions,
                            ): Promise<Pick<Types.ComplexPluginOutput, 'schema' | 'documents'>> => {
                              const returned: Pick<
                                Types.ComplexPluginOutput,
                                'schema' | 'documents'
                              > = {};
                              await codegen({
                                ...outputArgs,
                                importExtension,
                                cache,
                                onOutputFileParts: ({ parts }) => {
                                  const fileParts = filePartsByFilename[outputArgs.filename] || {
                                    prepend: [],
                                    content: '',
                                    append: [],
                                  };
                                  filePartsByFilename[outputArgs.filename] = {
                                    prepend: sortPrependValues({
                                      values: [
                                        ...new Set([...fileParts.prepend, ...parts.prepend]),
                                      ],
                                    }),
                                    content: [fileParts.content, parts.content]
                                      .filter(Boolean)
                                      .join('\n'),
                                    append: [...new Set([...fileParts.append, ...parts.append])],
                                  };
                                  stageOutput.files[outputArgs.filename] = structuredClone(
                                    filePartsByFilename[outputArgs.filename],
                                  );
                                },
                                // Fires in listed plugin order, so the later plugin wins on a `meta` key collision
                                onPluginOutput: ({ output }) => {
                                  if (isComplexPluginOutput(output) && output.meta) {
                                    Object.assign(stageOutput.meta, output.meta);
                                  }
                                  if (isComplexPluginOutput(output) && output.schema) {
                                    returned.schema = output.schema;
                                  }
                                  if (isComplexPluginOutput(output) && output.documents) {
                                    returned.documents = output.documents;
                                  }
                                },
                              });
                              // A preset sets `outputArgs` per output via `buildGeneratesSection`.
                              // Fall back to what an earlier stage set for the file, then to `outputConfig`
                              // so the entry's setting applies otherwise.
                              contentComparisonByFilename[outputArgs.filename] =
                                outputArgs.contentComparison ??
                                contentComparisonByFilename[outputArgs.filename] ??
                                outputConfig.contentComparison;
                              return returned;
                            };

                            const returnedByOutput = await context.profiler.run(
                              () => Promise.all(outputs.map(process)),
                              `Codegen: ${filename}`,
                            );

                            // Applied in output order so the last output wins
                            for (const [outputIndex, returned] of returnedByOutput.entries()) {
                              if (returned.schema) {
                                stageSchema = returned.schema;
                                stageSchemaAst = buildASTSchema(returned.schema, {
                                  assumeValidSDL: true,
                                });
                              }
                              const outputArgs = outputs[outputIndex];
                              if (stagePreset) {
                                outputArgsByFilename[outputArgs.filename] = outputArgs;
                              }
                              // Without `hash`, core validates the documents again instead of
                              // reusing a cached result for the documents that had that hash
                              documentsByFilename[outputArgs.filename] = returned.documents
                                ? returned.documents.map(document => ({
                                    ...document,
                                    hash: undefined,
                                  }))
                                : outputArgs.documents;
                            }
                          }

                          for (const [outputFilename, fileParts] of Object.entries(
                            filePartsByFilename,
                          )) {
                            result.push({
                              filename: outputFilename,
                              content: [
                                ...fileParts.prepend,
                                fileParts.content,
                                ...fileParts.append,
                              ]
                                .filter(Boolean)
                                .join('\n'),
                              hooks,
                              contentComparison: contentComparisonByFilename[outputFilename],
                              // Carry the entry's `overwrite` onto the file so the CLI can honor it per file.
                              // Unlike `contentComparison`, this is intentionally not
                              // `outputArgs.overwrite ?? outputConfig.overwrite`: presets should not
                              // be able to set `overwrite` per file from buildGeneratesSection
                              // (a capability this doesn't need).
                              overwrite: outputConfig.overwrite,
                            });
                          }
                        },
                        filename,
                        `Generate: ${filename}`,
                        ctx,
                      ),
                    },
                  ],
                  {
                    /**
                     * For each `generates` task, we must do the following in order:
                     *
                     * 1. Load schema
                     * 2. Load documents
                     * 3. Generate based on the schema + documents
                     *
                     * This way, the 3rd step has all the schema and documents loaded in previous steps to work correctly
                     */
                    exitOnError: true,
                    concurrent: false,
                  },
                );
              },
              // It doesn't stop when one of tasks failed, to finish at least some of outputs
              exitOnError: false,
            };
          });

          return task.newListr(generateTasks, {
            concurrent: cpus().length || 1,
          });
        },
      },
    ],
    {
      rendererOptions: {
        clearOutput: false,
        collapseSubtasks: true,
        formatOutput: 'wrap',
        removeEmptyLines: false,
      },
      renderer: config.verbose ? 'verbose' : 'default',
      ctx: { errors: [] },
      silentRendererCondition: isTest || config.silent,
      exitOnError: true,
    },
  );

  // All the errors throw in `listr2` are collected in context
  // Running tasks doesn't throw anything
  const executedContext = await tasks.run();
  if (config.debug) {
    // if we have debug logs, make sure to print them before throwing the errors
    printLogs();
  }

  let error: Error | null = null;
  if (executedContext.errors.length > 0) {
    const errors = executedContext.errors.map(subErr => subErr.message || subErr.toString());
    error = new AggregateError(executedContext.errors, String(errors.join('\n\n')));
    // Best-effort to all stack traces for debugging
    error.stack = `${error.stack}\n\n${executedContext.errors
      .map(subErr => subErr.stack)
      .join('\n\n')}`;
  }

  return { result, error };
}
