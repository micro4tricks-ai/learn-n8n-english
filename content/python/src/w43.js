// Python week 43 — Tests that find mistakes: would it notice, a rule in place of examples, stand-ins that do not agree to everything, red today and green tomorrow, five minutes and not an hour; and a net for a program that others will change as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w43/. Checked 2027-01-01 with Python 3.14 here and in the page, pytest 9.0, hypothesis 6.179, pytest-xdist 3.9 and httpx 0.29. No real SMS service or delivery company was used, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('اختبارات تجد الأخطاء', 'Tests that find mistakes'),
  goal: B('اختباراتك خضراء، لكن هل ستلاحظ خطأ؟ في هذا الأسبوع تكسر الكود عن قصد لترى، وتكتب قاعدة تصح في كل حالة وتترك الحاسوب يبحث عما يكسرها، وتضع بدائل لا توافق على كل شيء. ثم تطارد الاختبار الذي يحمرّ أحياناً، وتجعل ساعة من الاختبارات خمس دقائق. وفي المشروع لا تكتب البرنامج، بل الشبكة التي تحته: 50 نسخة خاطئة تمر أمامها، ونعدّ ما أمسكت.',
    'Your tests are green, but would they notice a mistake? In this week you break the code on purpose to find out, write a rule that is true in every case and let the computer search for what breaks it, and use stand-ins that do not agree to everything. Then you hunt the test that is red only sometimes, and turn an hour of tests into five minutes. In the project you do not write the program, but the net below it: 50 wrong versions pass in front of it, and we count what it has caught.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w43/d' + n))
};
