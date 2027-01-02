// JavaScript week 15 — from one file to a project: modules, npm, versions and the lockfile, judging a package, settings outside the code, modules in a page and bundlers.
// Written to the full standard (docs/CONTENT.md); the days live in ./w15/. Checked 2027-01-02 in Node 24 with npm 11, Edge and Vite 8.3.4. The packages come from a small practice store on your own computer: nothing is taken from the internet.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('متوسط', 'Intermediate'),
  title: B('وحدات ES وnpm والأدوات الحديثة', 'ES modules, npm and modern tools'),
  goal: B('تقسّم برنامجك إلى ملفات لكل منها عمل واحد، وتثبّت حزمة بعد أن تحكم عليها، وتضمن أن يعمل المشروع عند غيرك كما عندك. والمشروع برنامج قديم من ملف واحد يصير مشروعاً يشغّله زميل من README وحده.',
    'You split your program into files with one job each, install a package after you have judged it, and make sure that the project works for others as it does for you. The project is an old program of one file that becomes a project which a colleague starts with the README alone.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w15/d' + n))
};
