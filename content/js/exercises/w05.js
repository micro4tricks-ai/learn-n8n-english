// Code exercise of JavaScript week 5 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اجمع في الكائن `totals` مبالغ كل مدينة من الطلبات `orders`.',
  'In the object `totals`, add up the amounts of each city in `orders`.'),
starter: `const orders = [
  { city: 'Cairo', amount: 100 },
  { city: 'Giza', amount: 50 },
  { city: 'Cairo', amount: 25 },
];
const totals = {};
`,
check: { test: `expect(totals, { Cairo: 125, Giza: 50 }, 'totals')` },
hints: [B('مرّ على الطلبات بحلقة `for (const o of orders)`.', 'Loop with `for (const o of orders)`.'), B('`totals[o.city] = (totals[o.city] || 0) + o.amount`.', '`totals[o.city] = (totals[o.city] || 0) + o.amount`.')],
solution: `const orders = [
  { city: 'Cairo', amount: 100 },
  { city: 'Giza', amount: 50 },
  { city: 'Cairo', amount: 25 },
];
const totals = {};
for (const o of orders) totals[o.city] = (totals[o.city] || 0) + o.amount;
`
} ];
