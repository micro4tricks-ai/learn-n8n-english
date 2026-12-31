// Python week 32 — data quality: numbers instead of a feeling, rules in one place, a contract with the source, what is allowed but not believable, doubles and corrections; and the project of month 8.
// Written to the full standard (docs/CONTENT.md); the days live in ./w32/. Checked 2026-12-31 with pandera 0.37.1, PostgreSQL 16.15 and psycopg 3.3.11 here, and pandas in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-31',
  level: B('محترف', 'Professional'),
  title: B('جودة البيانات، ومشروع الشهر', 'Data quality, and the project of the month'),
  goal: B('تعرف كم تستطيع أن تثق ببياناتك، بالأرقام: تكتب القواعد في مكان واحد، وتتفق مع المصدر على ما يرسله، وتكشف السعر المسموح الذي لا يُصدّق، وتصلح الخطأ حيث وُلد.',
    'You know how far you can trust your data, in numbers: you write the rules in one place, agree with the source on what it sends, find the price that is allowed but cannot be believed, and repair a mistake where it was born.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w32/d' + n))
};
