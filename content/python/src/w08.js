// Python week 8 — errors, debugging, logging and scripts that run alone, the end of month 2. Written to the full standard
// (docs/CONTENT.md); the days live in ./w08/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الأخطاء والتصحيح والسجلات', 'Errors, debugging and logging'),
  goal: B('تمسك الأخطاء المتوقعة دون أن تخفي الحقيقية، وتجد أي خطأ بطريقة، وتسجل ما يفعله برنامجك، حتى يعمل وحده ليلاً وتنام مطمئناً.',
    'Catch the errors you expect without hiding real ones, find any bug with a method, and record what your program does, so that it runs alone at night while you sleep easy.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w08/d' + n))
};
