// JavaScript week 16 — Node.js basics and the month-four project: files that are not lost, paths, a program that is spoken to and heard, a clean stop, other programs and large files.
// Written to the full standard (docs/CONTENT.md); the days live in ./w16/. Checked 2027-01-02 in Node 24 on Windows 11; the signals also in Linux.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('متوسط', 'Intermediate'),
  title: B('أساسيات Node.js: الملفات والمسارات والعمليات ومشروع الشهر', 'Node.js basics: files, paths, processes and the month project'),
  goal: B('تكتب برنامجاً يعمل وحده كل مساء ويوثق به: يحفظ بلا أن يضيع شيء، ويجد ملفاته من أي مكان، ويُفهم أمره وجوابه، ويتوقف بنظافة. والمشروع نسخة من طلبات المتجر على قرصك، تكمل من حيث توقفت ولو انقطعت الكهرباء.',
    'You write a program that works by itself each evening and can be trusted: it saves without losing anything, finds its files from anywhere, has clear commands and answers, and stops cleanly. The project is a copy of the shop\'s orders on your own disk, which goes on from where it stopped, even after the power went.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w16/d' + n))
};
