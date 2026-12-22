const { isEnumType } = require('graphql');

// Prints one union type per enum and hands the enum names to later stages:
// enum Role { ADMIN MEMBER } -> export type Role = 'ADMIN' | 'MEMBER';  meta: { enumNames: ['Role'] }
exports.plugin = schema => {
  const enumTypes = Object.values(schema.getTypeMap()).filter(
    type => isEnumType(type) && !type.name.startsWith('__'),
  );

  return {
    content: enumTypes
      .map(enumType => {
        const values = enumType.getValues().map(value => `'${value.name}'`);
        return `export type ${enumType.name} = ${values.join(' | ')};`;
      })
      .join('\n'),
    meta: { enumNames: enumTypes.map(enumType => enumType.name) },
  };
};
