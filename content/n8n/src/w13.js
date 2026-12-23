// n8n week 13 — SQL and Postgres: SQL basics, JOIN and GROUP BY, the Postgres node (safely), designing tables, and
// a hosted database with transactions and backups. Written to the full standard (docs/CONTENT.md); the days live in
// ./w13/, and ./w13/db.js is the practice database of the sql drills (sql.js, which is SQLite 3.49, in the page).
// Checked against n8n 2.42.5 (Postgres v2, the Data Table node); the SQL taught is the part shared with Postgres.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متوسط', 'Intermediate'),
  title: B('SQL وPostgres', 'SQL and Postgres'),
  goal: B('تنقل البيانات من الأوراق إلى قاعدة بيانات حقيقية: تكتب SQL (SELECT وJOIN وGROUP BY)، وتصمم جداول بقيود صحيحة، وتستخدم عقدة Postgres دون SQL injection، وتحمي البيانات بالمعاملات والنسخ الاحتياطية.',
    'Move data from sheets into a real database: write SQL (SELECT, JOIN and GROUP BY), design tables with the right constraints, use the Postgres node with no SQL injection, and protect the data with transactions and backups.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w13/' + d + '.js'); delete require.cache[f]; return require(f); })
};
