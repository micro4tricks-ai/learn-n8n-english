// Python week 26 — objects that cannot be wrong: with, value objects, a class for each state, types in depth, Protocol, the border, and the project "the hall".
// Written to the full standard (docs/CONTENT.md); the days live in ./w26/. Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('محترف', 'Professional'),
  title: B('برنامج لا يقبل الخطأ: `with` والأصناف والأنواع', 'A program that takes no mistakes: `with`, classes and types'),
  goal: B('تكتب كائنات لا تستطيع أن تكون خاطئة، وأنواعاً تجد لك ما نسيته قبل التشغيل، وباباً واحداً يدخل منه كل ما يأتي من الخارج.',
    'You write objects that cannot be wrong, types that find what you forgot before the program runs, and one door for all that comes from outside.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w26/d' + n))
};
