// English week 15 — code review, written to the full standard: the shape of a comment, suggesting a better design, performance,
// bugs that a review can catch, answering a review. One file per day in w15/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('الـ Code review', 'Code review'),
  goal: B('تكتب ملاحظات مراجعة واضحة ومحترمة: ما لاحظته، ولماذا يهم، وماذا تقترح، وتناقش التصميم والأداء والأخطاء، وترد على من يراجعك بهدوء.',
    'Write clear and respectful review comments: what you noticed, why it matters and what you suggest. Discuss design, performance and bugs, and answer the people who review your code in a calm way.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w15/d' + n))
};
