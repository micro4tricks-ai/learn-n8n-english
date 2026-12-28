// English week 11 — bug reports, written to the full standard: the title and the steps, environment and logs, telling what happened,
// severity and edge cases, and searching text with regular expressions. One file per day in w11/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('تقارير الأخطاء (Bug reports)', 'Bug reports'),
  goal: B('تكتب تقرير خطأ يُصلَح بسرعة: خطوات تعيد المشكلة، وبيئة واضحة، وقصة مرتبة، وأثر بالأرقام، وبلا أسرار.',
    'Write a bug report that gets a quick fix: steps that make it happen again, a clear environment, a story in order, the impact in numbers, and no secrets.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w11/d' + n))
};
