// English week 6 — the language of code, written to the full standard: names, text operations and messages, explaining an algorithm,
// comments and docstrings, and describing data files. One file per day in w06/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2',
  title: B('لغة الكود: التسمية والتعليقات', 'The language of code: naming and comments'),
  goal: B('تكتب كوداً يفهمه غيرك من أسمائه: أسماء واضحة، وتعليقات تقول السبب، و docstrings كاملة، وتشرح أي خوارزمية أو ملف بيانات بالإنجليزية.',
    'Write code that others understand from its names: clear names, comments that give the reason and full docstrings, and explain any algorithm or data file in English.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w06/d' + n))
};
