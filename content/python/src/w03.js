// Python week 3 — conditions and loops: if/elif/else, and/or/not, while, for, range, match, menu programs. Written to the full
// standard (docs/CONTENT.md); the days live in ./w03/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الشروط والتكرار', 'Conditions and loops'),
  goal: B('تجعل البرنامج يقرر ويكرر: شروط مرتبة، وحلقات لا تعلق، وفحص لما يكتبه المستخدم، ثم برنامج كامل بقائمة أوامر.',
    'Make the program decide and repeat: conditions in the right order, loops that do not get stuck, checks on what the user types, and then a whole program with a menu of commands.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w03/d' + n))
};
