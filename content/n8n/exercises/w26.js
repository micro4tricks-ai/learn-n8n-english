// Code exercise of n8n week 26 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('جمّع الإحصاءات في عنصر واحد: `{ json: { count, revenue, best } }` حيث `count` عدد المبيعات، و`revenue` مجموع `amount` مقرباً إلى منزلتين، و`best` اسم المنتج الأعلى مجموعاً. مع قائمة فارغة يكون `best` هو `null`.',
  'Aggregate into one item `{ json: { count, revenue, best } }`: `count` is the number of sales, `revenue` the sum of `amount` rounded to 2 places, `best` the product with the highest sum. With no items `best` is `null`.'),
starter: `const items = $input.all();
return [{ json: { count: items.length, revenue: 0, best: null } }];
`,
input: [{ json: { product: 'pen', amount: 0.1 } }, { json: { product: 'book', amount: 40 } }, { json: { product: 'pen', amount: 0.2 } }],
check: { test: `expect(result, [{ json: { count: 3, revenue: 40.3, best: 'book' } }], 'result')` },
hints: [B('اجمع أولاً لكل منتج في كائن.', 'First add up per product in an object.'), B('رتّب `Object.entries(totals)` تنازلياً وخذ الأول، واستخدم `?.` للقائمة الفارغة.', 'Sort `Object.entries(totals)` from high to low and take the first; use `?.` for the empty list.')],
solution: `const items = $input.all();
const totals = {};
for (const { json } of items) totals[json.product] = (totals[json.product] || 0) + json.amount;
const revenue = Math.round(items.reduce((sum, i) => sum + i.json.amount, 0) * 100) / 100;
const best = Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
return [{ json: { count: items.length, revenue, best } }];
`
} ];
