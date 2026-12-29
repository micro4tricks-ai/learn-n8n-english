// Python week 18 — databases: SQL with sqlite3, safe values and transactions, JOIN and reports, table design and migrations, files in and out, and the order desk of week 17 on a real database.
// Written to the full standard (docs/CONTENT.md); the days live in ./w18/. sqlite3 comes with Python; the page loads its own copy.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('قواعد البيانات و SQL', 'Databases and SQL'),
  goal: B('تحفظ بياناتك في قاعدة بيانات حقيقية، وتسألها بلغة SQL، وتصمم جداول ترفض البيانات الخاطئة، وتنقل البيانات من الملفات وإليها. والمهارة نفسها تخدمك مع Postgres في n8n.',
    'Keep your data in a real database, ask it questions in SQL, design tables that refuse wrong data, and move data in from files and out again. The same skill serves you with Postgres in n8n.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w18/d' + n))
};
