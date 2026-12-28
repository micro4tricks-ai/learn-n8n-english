// English week 27 — technical articles and research papers: structure, reading order, careful claims, numbers and charts, honest citing, written to the full standard.
// Studies, numbers and companies in the examples are invented for practice, unless a real source is linked.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('المقالات التقنية والأوراق البحثية', 'Technical articles and research papers'),
  goal: B('تقرأ مقالات المهندسين وأوراق البحث بعين ناقدة: تعرف أين الفكرة، وما قوة الدليل، وماذا يقول الرقم حقاً، ثم تنقل كلام غيرك بأمانة.',
    'Read articles by engineers and research papers with a critical eye: where the idea is, how strong the proof is, and what a number really says. Then use the words of others honestly.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w27/d' + n))
};
