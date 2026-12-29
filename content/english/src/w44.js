// English week 44 — the language of AI systems, cloud hosting and security, for engineers and for people who are not technical, and the project of month 11, written to the full standard.
// Names, companies, numbers and incidents in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('لغة الذكاء الاصطناعي والسحابة والأمن، ومشروع الشهر', 'The language of AI, cloud and security, and the month project'),
  goal: B('تتحدث بدقة عن أنظمة الذكاء الاصطناعي والاستضافة والأمن، وتشرحها لغير التقني، وتجيب عن أسئلة شركة كبيرة بصدق. وتختم الشهر الحادي عشر بمشروع واختبار.',
    'Talk exactly about AI systems, hosting and security, explain them to a person who is not technical, and answer the questions of a big company honestly. Close month 11 with a project and a test.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w44/d' + n))
};
