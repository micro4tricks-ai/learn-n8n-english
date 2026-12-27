// n8n week 26 — advanced data: files from the inside, converting files, advanced Merge, aggregating and
// summarising, and big data without running out of memory.
// Written to the full standard (docs/CONTENT.md); the days live in ./w26/.
// Run for real on 2026-12-27 in throw-away containers (official image 2.42.5): binary metadata and where the
// bytes sit on disk, reading them in a Code node, CSV there and back (BOM, quoting, delimiter, row limits),
// every Merge mode on four orders and three customers, Summarize, Aggregate and Remove Duplicates on clean and
// on broken amounts, and memory and time for 100,000 to 5,000,000 items (the last one killed the process),
// a Loop, a hundred sub-workflow pieces and a 100,000-row CSV. NOT run: binary data kept in memory, pruning of
// binary data, a raised heap limit, a container memory limit, a piece workflow with saving turned off, and
// queue mode. Each says so in its lesson.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('محترف', 'Professional'),
  title: B('بيانات متقدمة: الملفات والدمج والتجميع', 'Advanced data: files, merging and aggregation'),
  goal: B('تتعامل مع البيانات كما تأتي في الحقيقة: ملفات تفقد أنواعها، ومفاتيح لا تتطابق، ومجاميع تُخفي ما سقط، وجداول أكبر من الذاكرة. وعند كل حد تعدّ ما دخل وما خرج، وتذكر ما استبعدته.',
    'Deal with data as it comes in reality: files losing their types, keys not matching, sums hiding what fell, and tables bigger than memory. At every border you count what went in and what came out, stating what you left out.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w26/' + d + '.js'); delete require.cache[f]; return require(f); })
};
