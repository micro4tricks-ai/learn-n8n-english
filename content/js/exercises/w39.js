// Code exercise of JavaScript week 39 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب منطق `execute` لعقدة n8n مخصصة: `execute(items, field, continueOnFail)` تضيف إلى كل عنصر `json.upper` بحروف كبيرة من `json[field]`، مع `pairedItem: { item: i }`. إذا لم يكن الحقل نصاً: مع `continueOnFail` أعد `{ json: { error: \'not text\' }, pairedItem }`، وإلا ارمِ خطأً.',
  'Write the `execute` logic of a custom n8n node: `execute(items, field, continueOnFail)` adds to each item `json.upper`, the uppercase of `json[field]`, with `pairedItem: { item: i }`. When the field is not text: with `continueOnFail` return `{ json: { error: \'not text\' }, pairedItem }`, otherwise throw.'),
starter: `function execute(items, field, continueOnFail) {
  return items.map(item => ({ json: { upper: String(item.json[field]).toUpperCase() } }));
}
`,
check: { test: `const items = [{ json: { name: 'a', id: 1 } }, { json: { id: 2 } }];
expect(execute(items, 'name', true), [{ json: { name: 'a', id: 1, upper: 'A' }, pairedItem: { item: 0 } }, { json: { error: 'not text' }, pairedItem: { item: 1 } }], 'continue on fail')
expect(items[0].json, { name: 'a', id: 1 }, 'input unchanged')
let threw = false;
try { execute(items, 'name', false); } catch { threw = true; }
assert(threw, 'must throw without continueOnFail')` },
hints: [B('`items.map((item, i) => ...)` يعطيك رقم العنصر.', '`items.map((item, i) => ...)` gives you the item number.'), B('لا تعدّل `item.json`؛ أنشئ `{ ...item.json, upper }`.', 'Do not change `item.json`; make `{ ...item.json, upper }`.')],
solution: `function execute(items, field, continueOnFail) {
  return items.map((item, i) => {
    const value = item.json[field];
    const pairedItem = { item: i };
    if (typeof value === 'string') return { json: { ...item.json, upper: value.toUpperCase() }, pairedItem };
    if (continueOnFail) return { json: { error: 'not text' }, pairedItem };
    throw new Error('item ' + i + ': not text');
  });
}
`
} ];
