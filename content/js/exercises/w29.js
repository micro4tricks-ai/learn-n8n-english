// Code exercise of JavaScript week 29 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('حاكِ متغيرات CSS. اكتب `resolve(value, vars)` التي تستبدل كل `var(--name)` بقيمته من الكائن `vars`، و`var(--name, fallback)` بالبديل إن لم يوجد المتغير. المتغير المفقود بلا بديل يصير نصاً فارغاً.',
  'Imitate CSS variables. Write `resolve(value, vars)` replacing each `var(--name)` with its value from `vars`, and `var(--name, fallback)` with the fallback when the variable is missing. A missing variable with no fallback becomes empty.'),
starter: `function resolve(value, vars) {
  return value;
}
`,
check: { test: `const vars = { '--gap': '8px', '--c': 'teal' };
expect(resolve('var(--gap)', vars), '8px', 'simple')
expect(resolve('var(--gap) var(--gap)', vars), '8px 8px', 'every one')
expect(resolve('1px solid var(--line, #ccc)', vars), '1px solid #ccc', 'fallback')
expect(resolve('var(--c, red)', vars), 'teal', 'variable wins')
expect(resolve('var(--none)', vars), '', 'missing')` },
hints: [B('`replace` تقبل دالة تأخذ المجموعات الملتقطة.', '`replace` accepts a function that receives the captured groups.'), B('النمط: `/var\\((--[\\w-]+)(?:,\\s*([^)]*))?\\)/g`.', 'The pattern: `/var\\((--[\\w-]+)(?:,\\s*([^)]*))?\\)/g`.')],
solution: `function resolve(value, vars) {
  return value.replace(/var\\((--[\\w-]+)(?:,\\s*([^)]*))?\\)/g, (_, name, fallback) => vars[name] ?? fallback ?? '');
}
`
} ];
