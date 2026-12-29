// Python week 1 — getting started: running code, variables, types, arithmetic, input, errors. Written to the full standard
// (docs/CONTENT.md); the days live in ./w01/, the helpers in ./lib.js. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('البداية: بايثون والمتغيرات والأنواع', 'Getting started: Python, variables and types'),
  goal: B('تثبّت بايثون وVS Code، وتكتب أول برامجك وتشغّلها، وتفهم المتغيرات والأنواع والحساب، وتأخذ بيانات من المستخدم، وتقرأ رسالة الخطأ دون خوف.',
    'Install Python and VS Code, write and run your first programs, understand variables, types and arithmetic, take input from the user, and read an error message without fear.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w01/d' + n))
};
