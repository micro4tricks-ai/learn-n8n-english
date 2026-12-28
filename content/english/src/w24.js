// English week 24 — confusing words, long professional writing and the six-month capstone, written to the full standard. It closes month 6.
// Names, numbers and projects in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('الكتابة الطويلة ومشروع نصف الطريق', 'Long writing and the half-way project'),
  goal: B('تتخلص من أشهر أخطاء الكلمات المتشابهة، وتكتب مقالاً ووثيقة تصميم، ثم تجمع ستة أشهر في مشروع واحد وتعرف مستواك بصدق.',
    'Lose the most common mistakes with words that look alike, write an article and a design doc, and then put six months together in one project and see your level honestly.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w24/d' + n))
};
