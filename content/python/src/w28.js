// Python week 28 — packaging and publishing: the src layout, wheels and versions, a real command, PyPI without passwords, living with users, and the project of month 7: dead-links.
// Written to the full standard (docs/CONTENT.md); the days live in ./w28/. Checked 2026-12-30 with uv 0.12.1 and Python 3.14.10 here, 3.14.2 in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('محترف', 'Professional'),
  title: B('حزمة ينشرها محترف، ومشروع الشهر السابع', 'A package for others, and the project of month seven'),
  goal: B('تحوّل كودك إلى حزمة لها أمر في الطرفية واختبارات ورقم نسخة، وتوصلها إلى الناس بأمان، وتطوّرها دون أن تكسر عمل أحد.',
    'You turn your code into a package with a command in the terminal, tests and a version number, bring it to people safely, and develop it without breaking anybody’s work.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w28/d' + n))
};
