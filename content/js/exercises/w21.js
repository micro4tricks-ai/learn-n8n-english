// Code exercise of JavaScript week 21 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب كود عقدة Code (وضع Run Once for All Items): أعد عنصراً واحداً لكل مدينة بالشكل `{ json: { city, total, orders } }`، مرتبة حسب `total` من الأكبر.',
  'Write the body of a Code node (Run Once for All Items): return one item per city shaped like `{ json: { city, total, orders } }`, ordered by `total`, biggest first.'),
starter: `const items = $input.all();
return items;
`,
input: [{ json: { city: 'Giza', amount: 40 } }, { json: { city: 'Cairo', amount: 100 } }, { json: { city: 'Cairo', amount: 25 } }],
check: { test: `expect(result, [{ json: { city: 'Cairo', total: 125, orders: 2 } }, { json: { city: 'Giza', total: 40, orders: 1 } }], 'result')` },
hints: [B('كل عنصر بياناته في `item.json`.', 'Each item keeps its data in `item.json`.'), B('اجمع في كائن مفتاحه المدينة، ثم `Object.values(...)` و`sort` و`map` إلى `{ json }`.', 'Collect into an object keyed by city, then `Object.values(...)`, `sort` and `map` to `{ json }`.')],
solution: `const byCity = {};
for (const item of $input.all()) {
  const { city, amount } = item.json;
  byCity[city] ??= { city, total: 0, orders: 0 };
  byCity[city].total += amount;
  byCity[city].orders++;
}
return Object.values(byCity).sort((a, b) => b.total - a.total).map(json => ({ json }));
`
} ];
