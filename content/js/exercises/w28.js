// Code exercise of JavaScript week 28 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('أصلح الدالة `applyDiscount` التي تمرّ على المراجعة: يجب ألا تعدّل الطلب الأصلي، وأن تقبل خصماً قيمته `0` (لا تستبدله بالافتراضي 0.1)، وأن تقرّب `total` إلى منزلتين.',
  'Fix `applyDiscount`, which is up for review: it must not change the original order, must accept a discount of `0` (not replace it with the default 0.1), and must round `total` to 2 places.'),
starter: `function applyDiscount(order, discount) {
  var rate = discount || 0.1;
  order.total = order.total - order.total * rate;
  return order;
}
`,
check: { test: `const order = { id: 1, total: 99.99 };
expect(applyDiscount(order, 0.15), { id: 1, total: 84.99 }, 'rounded')
expect(order, { id: 1, total: 99.99 }, 'the original stays')
expect(applyDiscount(order, 0).total, 99.99, 'zero discount')
expect(applyDiscount({ total: 50 }).total, 45, 'default 10%')` },
hints: [B('`??` يستبدل `null` و`undefined` فقط، أما `||` فيستبدل الصفر أيضاً.', '`??` replaces only `null` and `undefined`; `||` replaces zero too.'), B('أعد كائناً جديداً: `{ ...order, total }`، وقرّب بـ `Math.round(x * 100) / 100`.', 'Return a new object `{ ...order, total }`; round with `Math.round(x * 100) / 100`.')],
solution: `function applyDiscount(order, discount = 0.1) {
  const total = Math.round(order.total * (1 - discount) * 100) / 100;
  return { ...order, total };
}
`
} ];
