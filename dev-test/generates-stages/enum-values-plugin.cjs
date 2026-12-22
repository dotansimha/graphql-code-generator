// Prints the list of values of each enum that an earlier stage named in `meta`:
// meta: { enumNames: ['Role'] } -> export const RoleValues: Role[] = ['ADMIN', 'MEMBER'];
exports.plugin = (schema, documents, config, info) => {
  const lines = info.pluginContext.output.meta.enumNames.map(enumName => {
    const values = schema
      .getType(enumName)
      .getValues()
      .map(value => `'${value.name}'`);
    return `export const ${enumName}Values: ${enumName}[] = [${values.join(', ')}];`;
  });

  // The trailing newline ends the file, since this is the last stage
  return `${lines.join('\n')}\n`;
};
