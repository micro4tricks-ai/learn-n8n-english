// Python week 11 — CSV and Excel: the csv module, reading and writing xlsx with openpyxl, formulas, dates, merging and splitting. Written to the
// full standard (docs/CONTENT.md); the days live in ./w11/. Checked on Python 3.14 with openpyxl 3.1.5 and the official docs.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('CSV وExcel', 'CSV and Excel'),
  goal: B('تقرأ جداول CSV وExcel كما هي في الواقع، وتكتب تقارير منسقة فيها معادلات، وتدمج ملفات الفروع في ملف واحد، وتتأكد أن المجاميع لم تتغير.',
    'Read CSV and Excel tables as they are in real life, write formatted reports with formulas, merge the files of many branches into one, and make sure the totals did not change.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w11/d' + n))
};
