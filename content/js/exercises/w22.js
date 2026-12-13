// Code exercise of JavaScript week 22 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('تعيد `getValues()` في Apps Script مصفوفة صفوف أولها العناوين. اكتب `toObjects(values)` التي تعيد كائناً لكل صف مفاتيحه العناوين، وتتجاهل الصفوف الفارغة كلها.',
  '`getValues()` in Apps Script returns rows, the first being the headers. Write `toObjects(values)` returning one object per row keyed by the headers, skipping rows that are entirely empty.'),
starter: `function toObjects(values) {
  return values;
}
`,
check: { test: `expect(toObjects([['name', 'qty'], ['pen', 2], ['', ''], ['book', 0]]), [{ name: 'pen', qty: 2 }, { name: 'book', qty: 0 }], 'rows')
expect(toObjects([['name']]), [], 'headers only')` },
hints: [B('`const [headers, ...rows] = values`.', '`const [headers, ...rows] = values`.'), B('الصف الفارغ: كل خلاياه `\'\'`. ثم `Object.fromEntries(headers.map((h, i) => [h, row[i]]))`.', 'An empty row has every cell `\'\'`. Then `Object.fromEntries(headers.map((h, i) => [h, row[i]]))`.')],
solution: `function toObjects(values) {
  const [headers, ...rows] = values;
  return rows
    .filter(row => row.some(cell => cell !== ''))
    .map(row => Object.fromEntries(headers.map((h, i) => [h, row[i]])));
}
`
} ];
