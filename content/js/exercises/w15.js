// Code exercise of JavaScript week 15 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في `package.json` تعني `^1.2.3` أي إصدار لا يقل عن `1.2.3` وله الرقم الأول نفسه. اكتب `satisfies(version, range)` لنطاق يبدأ بـ `^` ورقمه الأول أكبر من صفر.',
  'In `package.json`, `^1.2.3` means any version that is at least `1.2.3` and has the same first number. Write `satisfies(version, range)` for a range starting with `^` whose first number is above zero.'),
starter: `function satisfies(version, range) {
  return version >= range.slice(1);
}
`,
check: { test: `expect(satisfies('1.2.3', '^1.2.3'), true, 'same')
expect(satisfies('1.10.0', '^1.2.3'), true, '10 > 2')
expect(satisfies('1.2.2', '^1.2.3'), false, 'older patch')
expect(satisfies('2.0.0', '^1.2.3'), false, 'next major')
expect(satisfies('10.3.0', '^9.0.0'), false, 'major 10')` },
hints: [B('حوّل النصين إلى أرقام: `text.split(\'.\').map(Number)`.', 'Turn both into numbers: `text.split(\'.\').map(Number)`.'), B('الأول يجب أن يتساوى، ثم قارن الأوسط، وعند تساويه قارن الأخير.', 'The first must be equal; then compare the middle one, and when equal, the last.')],
solution: `function satisfies(version, range) {
  const v = version.split('.').map(Number);
  const r = range.slice(1).split('.').map(Number);
  return v[0] === r[0] && (v[1] > r[1] || (v[1] === r[1] && v[2] >= r[2]));
}
`
} ];
