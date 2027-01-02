// JavaScript week 21 — the Code node of n8n in depth: what goes in and out, code in files with a room to try it in, the link between rows, time and memory, and what to do when something fails; a night report built from files as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w21/. Measured 2027-01-02 in n8n 2.42.5 and checked in Node 24. Every example runs without n8n: room.mjs, which the learner gets on day 2, plays the room of the Code node.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02', files: require('./w21/files'),
  level: B('متوسط', 'Intermediate'),
  title: B('جافاسكريبت في Code node في n8n بعمق', 'JavaScript in the n8n Code node in depth'),
  goal: B('تكتب عقدة Code كما يُكتب برنامج: شكلها صحيح، وكودها في ملف يُجرَّب على جهازك، وكل صف يعرف من أين جاء، وتتذكر الليلة ما حدث أمس، ولا يوقفها صف واحد. والمشروع workflow كامل يُبنى من ملفات.',
    'You write a Code node the way a program is written: its form is right, its code is in a file that you try on your computer, each row knows where it came from, tonight remembers what happened yesterday, and one bad row does not stop it. The project is a whole workflow that is built from files.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w21/d' + n))
};
