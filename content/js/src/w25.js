// JavaScript week 25 — TypeScript basics: why types, describing shapes, unions and narrowing, the gates where data comes in, TypeScript in a real project; the close of the day as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w25/. Facts checked 2027-01-02 in the TypeScript documentation (6.0 to 7.1), nodejs.org and typescript-eslint.io. The examples ran with TypeScript 6.0.3 (as in the page) and 7.0.2, and in Node 24.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('محترف', 'Professional'),
  title: B('أساسيات TypeScript', 'TypeScript basics'),
  goal: B('تجعل الأخطاء تظهر قبل التشغيل: تصف بياناتك بأنواع لا تسمح بالمستحيل، وتضيّق القيمة بأسئلة عادية، وتفحص ما يدخل من الخارج عند باب واحد، وتنقل مشروعاً قديماً ملفاً بعد ملف. وتعرف أيضاً ما لا تجده الأنواع.',
    'You make mistakes show before the program runs: you describe your data with types that do not allow the impossible, narrow a value with plain questions, check at one gate what comes in from outside, and move an old project file after file. And you know what types do not find.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w25/d' + n))
};
