// Code exercise of n8n week 9 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في العنصر الأول مصفوفة `lines`. أعد عنصراً لكل سطر فيها بالشكل `{ json: { order, sku, qty } }`، حيث `order` هو `id` الطلب. تجاهل الأسطر التي `qty` فيها صفر.',
  'The first item holds an array `lines`. Return one item per line shaped `{ json: { order, sku, qty } }`, `order` being the order’s `id`. Leave out lines whose `qty` is zero.'),
starter: `const order = $input.first().json;
return [{ json: order }];
`,
input: [{ json: { id: 'A7', lines: [{ sku: 'pen', qty: 2 }, { sku: 'ink', qty: 0 }, { sku: 'pad', qty: 5 }] } }],
check: { test: `expect(result, [{ json: { order: 'A7', sku: 'pen', qty: 2 } }, { json: { order: 'A7', sku: 'pad', qty: 5 } }], 'result')` },
hints: [B('المصفوفة في `order.lines`.', 'The array is `order.lines`.'), B('`filter` ثم `map` تعيد كائناً لكل سطر.', '`filter`, then `map` to one object per line.')],
solution: `const order = $input.first().json;
return order.lines
  .filter(line => line.qty > 0)
  .map(line => ({ json: { order: order.id, sku: line.sku, qty: line.qty } }));
`
} ];
