// Python week 22 — quality: tests with pytest, stand-ins and fixtures, types with mypy, ruff and pre-commit, checks on GitHub, reviewing code, and an old tool taken over.
// Written to the full standard (docs/CONTENT.md); the days live in ./w22/. Checked with pytest 9, coverage 7.18.1, mypy 2.5.0, ruff 0.17.8 and pre-commit 4.7.0; the page has pytest and coverage, not the other three.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('متوسط', 'Intermediate'),
  title: B('الجودة: الاختبارات والأنواع والفحص الآلي', 'Quality: tests, types and checks that run by themselves'),
  goal: B('تغيّر كودك دون خوف: اختبارات من الطلب، وأنواع تُفحص قبل التشغيل، وأدوات تجد الأخطاء الشائعة، وفحص يعمل وحده عند كل تغيير.',
    'You change your code without fear: tests from the request, types that are checked before the program runs, tools that find the common mistakes, and checks that run by themselves at each change.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w22/d' + n))
};
