import { extname, join } from 'path';
import { GraphQLError, GraphQLSchema } from 'graphql';
import type { Source } from 'graphql-config';
import { Types } from '@graphql-codegen/plugin-helpers';
import { ApolloEngineLoader } from '@graphql-tools/apollo-engine-loader';
import { CodeFileLoader } from '@graphql-tools/code-file-loader';
import { GitLoader } from '@graphql-tools/git-loader';
import { GithubLoader } from '@graphql-tools/github-loader';
import { GraphQLFileLoader } from '@graphql-tools/graphql-file-loader';
import { JsonFileLoader } from '@graphql-tools/json-file-loader';
import {
  loadDocuments as loadDocumentsToolkit,
  loadSchema as loadSchemaToolkit,
  NoTypeDefinitionsFound,
  UnnormalizedTypeDefPointer,
} from '@graphql-tools/load';
import { LoadFromUrlOptions, UrlLoader } from '@graphql-tools/url-loader';
import { version } from './version.js';

export const defaultSchemaLoadOptions = {
  assumeValidSDL: true,
  sort: true,
  convertExtensions: true,
  includeSources: true,
};

export const defaultDocumentsLoadOptions = {
  sort: true,
  skipGraphQLImport: true,
};

const userAgent = `graphql-codegen/${version}`;

function withUserAgent(options: LoadFromUrlOptions): LoadFromUrlOptions {
  const headers = options?.headers ?? {};
  if (Object.keys(headers).some(name => name.toLowerCase() === 'user-agent')) {
    return options;
  }
  return { ...options, headers: { 'user-agent': userAgent, ...headers } };
}

class CodegenUrlLoader extends UrlLoader {
  override load(pointer: string, options: LoadFromUrlOptions) {
    return super.load(pointer, withUserAgent(options));
  }

  override loadSync(pointer: string, options: LoadFromUrlOptions) {
    return super.loadSync(pointer, withUserAgent(options));
  }
}

export async function loadSchema(
  schemaPointers: UnnormalizedTypeDefPointer | UnnormalizedTypeDefPointer[],
  config: Types.Config,
): Promise<GraphQLSchema> {
  try {
    const loaders = [
      new CodeFileLoader(),
      new GitLoader(),
      new GithubLoader(),
      new GraphQLFileLoader(),
      new JsonFileLoader(),
      new CodegenUrlLoader(),
      new ApolloEngineLoader(),
    ];

    const schema = await loadSchemaToolkit(schemaPointers, {
      ...defaultSchemaLoadOptions,
      loaders,
      ...config,
      ...config.config,
    });
    return schema;
  } catch (e: any) {
    throw new Error(
      [
        `Failed to load schema from ${Object.keys(schemaPointers).join(',')}:`,
        printError(e),
        '\nGraphQL Code Generator supports:',
        '\n- ES Modules and CommonJS exports (export as default or named export "schema")',
        '- Introspection JSON File',
        '- URL of GraphQL endpoint',
        '- Multiple files with type definitions (glob expression)',
        '- String in config file',
        '\nTry to use one of above options and run codegen again.\n',
      ].join('\n'),
    );
  }
}

export async function loadDocuments(
  documentPointers: UnnormalizedTypeDefPointer | UnnormalizedTypeDefPointer[],
  config: Types.Config,
): Promise<Source[]> {
  const loaders = [
    new CodeFileLoader({
      pluckConfig: {
        skipIndent: true,
      },
    }),
    new GitLoader(),
    new GithubLoader(),
    new GraphQLFileLoader(),
  ];

  const ignore: Array<string> = [];
  for (const generatePath of Object.keys(config.generates)) {
    if (extname(generatePath) === '') {
      // we omit paths that don't resolve to a specific file
      continue;
    }
    ignore.push(join(config.cwd || process.cwd(), generatePath));
  }

  try {
    const loadedFromToolkit = await loadDocumentsToolkit(documentPointers, {
      ...defaultDocumentsLoadOptions,
      ignore,
      loaders,
      ...config,
      ...config.config,
    });
    return loadedFromToolkit;
  } catch (error: any) {
    // NoTypeDefinitionsFound from `@graphql-tools/load` already has a message with pointer, so we can just rethrow the error
    if (error instanceof NoTypeDefinitionsFound) {
      throw error;
    }

    // For other errors, we need to add an error message with documentPointers, so it's better for DevX
    throw new Error(
      [
        `Failed to load documents from ${Object.keys(documentPointers).join(',')}:`,
        printError(error),
      ].join('\n'),
    );
  }
}

const printError = (error: unknown): string => {
  if (error instanceof GraphQLError) {
    return String(error);
  }
  // `@graphql-tools/load` wraps loader errors in an AggregateError, so print each one to keep e.g. GraphQLError's location
  if (error instanceof AggregateError && error.errors.length > 0) {
    return error.errors.map(printError).join('\n\n');
  }
  if (error instanceof Error) {
    return [error.message || String(error), String(error.stack)].join('\n');
  }
  return String(error);
};
