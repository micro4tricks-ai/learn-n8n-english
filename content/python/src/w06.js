// Python week 6 — functions: inputs, defaults, scope, pure functions, decorators, generators, types and tests. Written to the
// full standard (docs/CONTENT.md); the days live in ./w06/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الدوال: كتابة وتنظيم واختبار', 'Functions: writing, organising and testing'),
  goal: B('تقسّم برامجك إلى دوال صغيرة واضحة المدخلات والناتج، وتفهم أين يعيش كل متغير، وتمرر الدوال وتزخرفها، وتختبر كل دالة وحدها.',
    'Split your programs into small functions with clear inputs and results, know where each variable lives, pass and decorate functions, and test each one alone.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w06/d' + n))
};
