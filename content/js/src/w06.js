// JavaScript week 6 — Functions: giving work a name, what goes in and what comes out, functions that can be trusted and tested, lending a function to another, and what a function sees and remembers; one set of rules for the terminal and the page as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w06/. Checked 2027-01-02 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الدوال: عمل له اسم', 'Functions: work with a name'),
  goal: B('تقسّم برنامجاً طويلاً إلى دوال صغيرة، لكل منها عمل واحد واسم يقوله. تختار ما يدخل وما يخرج حتى يصعب الخطأ في النداء، وتكتب دوال تختبرها بجدول من الحالات، وتُعير دالة لدالة أخرى، وتصنع دوال تتذكر وتحرس بياناتها. والمشروع قواعد المتجر في ملف واحد تستعمله الطرفية والصفحة، بعد أن تعيد ترتيب برنامج الأسبوع الثالث دون أن تكسره.',
    'You take a long program apart into small functions, each with one job and a name that says it. You choose what goes in and what comes out so that it is hard to call wrongly, write functions that a table of cases can test, lend one function to another, and make functions that remember and guard their data. The project is the rules of the shop in one file that both the terminal and the page use, after you have refactored the program of week 3 without breaking it.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w06/d' + n))
};
