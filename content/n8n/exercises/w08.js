// Code exercise of n8n week 8 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب كود عقدة Code: أعد العناصر التي `status` فيها `paid` فقط، وأضف إلى كل منها `total = price * qty`. يبقى شكل العنصر `{ json: {...} }`.',
  'Write the body of a Code node: return only the items whose `status` is `paid`, adding `total = price * qty` to each. Items keep the shape `{ json: {...} }`.'),
starter: `return $input.all();
`,
input: [{ json: { id: 1, status: 'paid', price: 20, qty: 3 } }, { json: { id: 2, status: 'open', price: 5, qty: 1 } }, { json: { id: 3, status: 'paid', price: 7, qty: 2 } }],
check: { test: `expect(result, [{ json: { id: 1, status: 'paid', price: 20, qty: 3, total: 60 } }, { json: { id: 3, status: 'paid', price: 7, qty: 2, total: 14 } }], 'result')` },
hints: [B('استخدم `filter` على `item.json.status` ثم `map`.', 'Use `filter` on `item.json.status`, then `map`.'), B('العنصر الجديد: `{ json: { ...item.json, total: ... } }`.', 'The new item: `{ json: { ...item.json, total: ... } }`.')],
solution: `return $input.all()
  .filter(item => item.json.status === 'paid')
  .map(item => ({ json: { ...item.json, total: item.json.price * item.json.qty } }));
`
} ];
