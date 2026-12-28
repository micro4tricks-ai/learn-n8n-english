// English week 4 — talking about code, written to the full standard: types and comparing, lists and dictionaries, conditions and loops,
// classes and definitions, error messages in depth, and the review of month 1. One file per day in w04/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2',
  title: B('كلمات الكود ورسائل الأخطاء بعمق', 'Code words and error messages in depth'),
  goal: B('تقرأ الكود بصوت عالٍ بالإنجليزية وتشرحه: الأنواع، والقوائم، والتكرار، والأصناف، وتشرح أي رسالة خطأ في ثلاث جمل.',
    'Read code aloud in English and explain it: types, lists, loops and classes, and explain any error message in three sentences.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w04/d' + n))
};
