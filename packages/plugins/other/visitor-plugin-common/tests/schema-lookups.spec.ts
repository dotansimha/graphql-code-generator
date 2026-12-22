import { buildSchema } from 'graphql';
import { getSchemaEnumNames, getSchemaScalarTypes } from '../src/schema-lookups.js';

describe('schema lookups', () => {
  const createSchema = (suffix: string) =>
    buildSchema(/* GraphQL */ `
      scalar Scalar${suffix}

      enum Enum${suffix} {
        A
      }

      type Query {
        scalar: Scalar${suffix}
        enum: Enum${suffix}
      }
    `);

  const getSchemaScalarNames = (schema: ReturnType<typeof createSchema>) =>
    getSchemaScalarTypes(schema).map(type => type.name);

  it('should return the types of the given schema', () => {
    const first = createSchema('First');
    const second = createSchema('Second');

    expect(getSchemaEnumNames(first)).toContain('EnumFirst');
    expect(getSchemaEnumNames(second)).toContain('EnumSecond');
    expect(getSchemaEnumNames(second)).not.toContain('EnumFirst');

    expect(getSchemaScalarNames(first)).toContain('ScalarFirst');
    expect(getSchemaScalarNames(second)).toContain('ScalarSecond');
    expect(getSchemaScalarNames(second)).not.toContain('ScalarFirst');
  });

  it('should scan the types once per schema', () => {
    const schema = createSchema('');
    const getTypeMap = vi.spyOn(schema, 'getTypeMap');

    getSchemaEnumNames(schema);
    getSchemaEnumNames(schema);
    expect(getTypeMap).toHaveBeenCalledTimes(1);

    getSchemaScalarTypes(schema);
    getSchemaScalarTypes(schema);
    expect(getTypeMap).toHaveBeenCalledTimes(2);
  });
});
