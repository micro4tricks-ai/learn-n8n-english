// English week 10 — READMEs and documentation, written to the full standard: the README skeleton, punctuation and symbols,
// installation and usage steps, concise writing, and describing screens. One file per day in w10/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('README والتوثيق', 'READMEs and documentation'),
  goal: B('تكتب README كاملاً يعمل من أول مرة: وصف واضح، وخطوات مجرّبة، وجمل قصيرة بعلامات صحيحة، وصور يفهمها الجميع.',
    'Write a full README that works the first time: a clear description, tested steps, short sentences with correct punctuation, and pictures that everybody can understand.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w10/d' + n))
};
