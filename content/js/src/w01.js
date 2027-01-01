// JavaScript week 1 — The first line, names for values, numbers and texts, a program in a file, and from people to a result; a quote calculator as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w01/. Checked 2027-01-01 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('البداية: أول برنامج، والأسماء، والأرقام والنصوص', 'Getting started: your first program, names, numbers and text'),
  goal: B('تبدأ من الصفر: تكتب أول سطر في الصفحة، وتعطي القيم أسماء، وتعرف لماذا يساوي `"5" + 3` الرقم 53، ثم تثبّت Node.js وتشغّل برنامجك من ملف، وتأخذ قيماً من الناس وترفض السيئ منها. وفي نهاية الأسبوع تكتب حاسبة عرض سعر لمتجر قهوة، في الطرفية وفي صفحة، وفاحص يقول لك هل أصبت.',
    'You begin from zero: write your first line in the page, give names to values, find out why `"5" + 3` is 53, then install Node.js and run your program from a file, take values from people and refuse the bad ones. At the end of the week you write a quote calculator for a coffee shop, in the terminal and in a page, with a checker that tells you whether it is right.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w01/d' + n))
};
