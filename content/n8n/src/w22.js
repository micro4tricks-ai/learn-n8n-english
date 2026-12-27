// n8n week 22 — security and backups: securing n8n itself, secrets and credentials, backups, updates, privacy
// and keeping data. Written to the full standard (docs/CONTENT.md); the days live in ./w22/.
// Run for real on 2026-12-27 in throw-away compose projects (official image 2.42.5 and latest = 3.7.6,
// postgres:16): n8n audit and its three reports; a credential as encrypted text in the database, exported
// encrypted and with --decrypted; a pg_dump restored into a new project with the same key (works) and with
// another key (n8n does not start); unpublish:workflow --all; an upgrade 2.42.5 → 3.7.6 (migrations 286 → 424),
// the tag alone returned (old code starts on the newer database) and the real way back from the dump; what an
// execution stores, and what stays in the database with EXECUTIONS_DATA_SAVE_ON_SUCCESS=none. NOT run: users
// and two-step verification, a custom NODES_EXCLUDE, a cron job and an off-server copy on a real server, the
// pruning variables. Each of these says so in its lesson.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('متقدم', 'Advanced'),
  title: B('الأمان والنسخ الاحتياطي', 'Security and backups'),
  goal: B('تؤمّن نسخة n8n تملكها وتثبت أنها تُستعاد: تغلق أبوابها وتقرأ تقرير أمانها، وتدير المفاتيح بأقل صلاحية وتبدّلها دون توقف، وتأخذ نسخة كاملة وتسترجعها فعلاً، وتحدّث بطريق عودة حقيقي، وتحفظ من بيانات الناس أقل ما يلزم.',
    'Secure an n8n instance you own and prove it can be brought back: close its doors and read its security report, manage keys with the least power and rotate them without downtime, take a full copy and really restore it, update with a real way back, and keep the least needed of people’s data.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w22/' + d + '.js'); delete require.cache[f]; return require(f); })
};
