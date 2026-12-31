// Python week 30 — PostgreSQL for real programs: psycopg, rules in the tables, SQLAlchemy 2, Alembic, plans and locks, and the data layer of a chain of shops that stays right in a rush.
// Written to the full standard (docs/CONTENT.md); the days live in ./w30/. Checked 2026-12-31 with PostgreSQL 16.15, psycopg 3.3.11, SQLAlchemy 2.1.10 and Alembic 1.20.1 here, SQLAlchemy 2.0.48 on SQLite in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-31',
  level: B('محترف', 'Professional'),
  title: B('قواعد البيانات في العمل الحقيقي: PostgreSQL وSQLAlchemy وAlembic', 'Databases at work: PostgreSQL, SQLAlchemy and Alembic'),
  goal: B('تنتقل من ملف SQLite إلى قاعدة يعمل عليها كثيرون معاً: تكتب القواعد في الجداول، وتغيّرها والناس يعملون، وتعرف لماذا يبطؤ سؤال، وتبيع آخر قطعة لعميل واحد فقط.',
    'You move from a file of SQLite to a database that many people use at once: you write the rules into the tables, change them while people work, know why a question is slow, and sell the last piece to one customer only.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w30/d' + n))
};
