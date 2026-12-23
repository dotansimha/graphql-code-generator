import { isEnumType, isScalarType, type GraphQLScalarType, type GraphQLSchema } from 'graphql';

/**
 * These lookups scan every type in the schema but only depend on the schema, so each is computed
 * once per schema object and shared by every visitor created for it. This matters for presets like
 * near-operation-file, which create visitors for each document.
 */
function oncePerSchema<T>(compute: (schema: GraphQLSchema) => T): (schema: GraphQLSchema) => T {
  const cache = new WeakMap<GraphQLSchema, { value: T }>();

  return schema => {
    let cached = cache.get(schema);
    if (!cached) {
      cached = { value: compute(schema) };
      cache.set(schema, cached);
    }
    return cached.value;
  };
}

export const getSchemaEnumNames = oncePerSchema((schema): string[] =>
  Object.values(schema.getTypeMap())
    .filter(type => isEnumType(type))
    .map(type => type.name),
);

export const getSchemaScalarTypes = oncePerSchema((schema): GraphQLScalarType[] =>
  Object.values(schema.getTypeMap()).filter(type => isScalarType(type)),
);
