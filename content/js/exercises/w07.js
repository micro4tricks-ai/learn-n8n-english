// Code exercise of JavaScript week 7 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `report(orders)` التي تعيد `{ count, total, customers }` للطلبات المدفوعة فقط (`paid: true`): عددها، ومجموع `amount`، وأسماء العملاء بلا تكرار مرتبة أبجدياً. استخدم `filter` و`reduce` و`Set`.',
  'Write `report(orders)` returning `{ count, total, customers }` for paid orders only (`paid: true`): how many, the sum of `amount`, and the customer names without repeats, sorted. Use `filter`, `reduce` and `Set`.'),
starter: `function report(orders) {
  return { count: orders.length, total: 0, customers: [] };
}
`,
check: { test: `const data = [{ customer: 'Mona', amount: 10, paid: true }, { customer: 'Ali', amount: 5, paid: true }, { customer: 'Omar', amount: 99, paid: false }, { customer: 'Mona', amount: 1, paid: true }];
expect(report(data), { count: 3, total: 16, customers: ['Ali', 'Mona'] }, 'report')
expect(report([]), { count: 0, total: 0, customers: [] }, 'empty')` },
hints: [B('ابدأ بـ `const paid = orders.filter(o => o.paid)`.', 'Start with `const paid = orders.filter(o => o.paid)`.'), B('الأسماء الفريدة: `[...new Set(paid.map(o => o.customer))].sort()`.', 'Unique names: `[...new Set(paid.map(o => o.customer))].sort()`.')],
solution: `function report(orders) {
  const paid = orders.filter(o => o.paid);
  return {
    count: paid.length,
    total: paid.reduce((sum, o) => sum + o.amount, 0),
    customers: [...new Set(paid.map(o => o.customer))].sort(),
  };
}
`
} ];
