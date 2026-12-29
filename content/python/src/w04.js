// Python week 4 — lists: change, sort, comprehensions, tuples, copies, tables, and the month 1 project. Written to the full
// standard (docs/CONTENT.md); the days live in ./w04/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('القوائم والجداول ومشروع الشهر', 'Lists, tables and the month project'),
  goal: B('تحفظ بيانات كثيرة في قائمة واحدة، وترتبها وتصفّيها وتلخّصها كما في Excel، ثم تنهي الشهر ببرنامج يتابع المصروفات.',
    'Keep a lot of data in one list, sort, filter and sum it up as you would in Excel, and finish the month with a program that tracks expenses.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w04/d' + n))
};
