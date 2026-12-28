// English week 23 — a portfolio, a professional profile, and talk with new people, written to the full standard.
// Names, numbers and projects in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('معرض أعمالك وملفك المهني', 'Your portfolio and your profile'),
  goal: B('تعرض ثلاثة مشاريع بالإنجليزية عرضاً يفهمه صاحب عمل، وتكتب ملفك المهني، وتبدأ حديثاً مع من لا تعرفه، وتدير حياتك اليومية في بلد آخر.',
    'Show three projects in English in a way that an employer understands, write your professional profile, start a talk with people that you do not know, and manage daily life in another country.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w23/d' + n))
};
