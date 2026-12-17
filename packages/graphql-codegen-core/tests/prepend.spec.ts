import { sortPrependValues } from '../src/codegen.js';

describe('sortPrependValues', () => {
  it('Should sort and use the correct order', () => {
    const strings: string[] = [`import `, '/* comment */', `// This is a comment`];

    const sorted = sortPrependValues({ values: strings });

    expect(sorted).toEqual(['/* comment */', `// This is a comment`, `import `]);
  });

  it('Should not reorder the input array', () => {
    const strings = [`import `, '/* comment */'];

    sortPrependValues({ values: strings });

    expect(strings).toEqual([`import `, '/* comment */']);
  });
});
