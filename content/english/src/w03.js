// English week 3 — four tenses for work, written to the full standard: the present simple in docs and routines, times and dates,
// the past simple, the future, and the present continuous with the stand-up. One file per day in w03/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2',
  title: B('الأزمنة البسيطة: الحاضر والماضي والمستقبل', 'Simple tenses: present, past and future'),
  goal: B('تتحدث عن عملك في أيّ وقت: ما يحدث دائماً، وما حدث، وما سيحدث، وما يجري الآن، وتحدد المواعيد بلا خطأ.',
    'Talk about your work at any time: what always happens, what happened, what will happen and what is happening now, and set times and dates without mistakes.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w03/d' + n))
};
