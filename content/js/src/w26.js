// JavaScript week 26 — professional TypeScript: generics, derived types, types from values, types that compute, and a library that is hard to use wrongly; mokha-kit as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w26/. Facts checked 2027-01-02 in the TypeScript documentation and MDN. The examples ran with TypeScript 6.0.3 (as in the page) and 7.0.2, and in Node 24.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('محترف', 'Professional'),
  title: B('TypeScript الاحترافي', 'Professional TypeScript'),
  goal: B('تكتب دوال يتبع فيها الجواب ما دخل، وتشتق كل الأنواع من أصل واحد، وتجعل الاستعمال الخاطئ رسالة قبل التشغيل. وتعرف متى يكون النوع البسيط المكتوب بيدك أفضل.',
    'You write functions whose answer follows what went in, derive all types from one original, and let wrong use become a message before the code runs. And you know when a simple type written by hand is better.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w26/d' + n))
};
