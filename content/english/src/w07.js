// English week 7 — the present perfect at work, written to the full standard: have + the third form, present perfect or past simple,
// for / since, already / just / yet, and the progress report. One file per day in w07/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2',
  title: B('Present perfect في العمل', 'The present perfect at work'),
  goal: B('تقول ما أنجزته ونتيجته ما زالت موجودة، وتفرّق بينه وبين الماضي البسيط، وتكتب بهما تقرير تقدم وخبراً عن عطل وسجل تغييرات.',
    'Say what you have done when the result still matters, tell it apart from the past simple, and use both in a progress report, news about a problem and a changelog.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w07/d' + n))
};
