// JavaScript week 17 — automation scripts and the command line: a tool with commands, a plan with a way back, work at night, a log, and an inbox that empties itself.
// Written to the full standard (docs/CONTENT.md); the days live in ./w17/. Checked 2027-01-02 in Node 24 on Windows 11; cron in a Linux container.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('متوسط', 'Intermediate'),
  title: B('سكربتات أتمتة بـ Node.js وسطر الأوامر', 'Automation scripts and the command line with Node.js'),
  goal: B('تكتب أداة تعمل بدلاً منك وتثق بها: لها أوامر واضحة، وتقول ماذا ستفعل قبل أن تفعله، وتعود عما فعلته، وتعمل في الليل بلا أحد، وتخبرك حين يفشل شيء أو حين تسكت. والمشروع مجلد تصل إليه ملفات الفروع، فتجد مكانها وحدها.',
    'You write a tool that works for you and can be trusted: it has clear commands, says what it will do before it does it, can take it back, works at night with nobody there, and tells you when something fails or when it has gone silent. The project is a folder in which the files of the branches find their places by themselves.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w17/d' + n))
};
