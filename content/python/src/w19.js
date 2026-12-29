// Python week 19 — data analysis with pandas: looking at a table, choosing rows and columns, cleaning, grouping and pivots, merging and handing over, and a project on a year of sales.
// Written to the full standard (docs/CONTENT.md); the days live in ./w19/. Checked with pandas 3.0.6 here; the page loads pandas 3.0.2.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('متوسط', 'Intermediate'),
  title: B('تحليل البيانات بـ pandas', 'Data analysis with pandas'),
  goal: B('تأخذ جدولاً وسخاً فيه آلاف الصفوف، فتفهمه وتنظفه وتلخصه وتسلم منه تقريراً صحيحاً تستطيع أن تدافع عن كل رقم فيه.',
    'Take a dirty table of thousands of rows, understand it, clean it, sum it up, and hand over a correct report in which you can defend every number.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w19/d' + n))
};
