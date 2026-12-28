// English week 21 — technical interviews, written to the full standard: the CV, the hiring steps, STAR stories, thinking aloud, interview day.
// The rule of the week: every line in a CV or a story must be true. A learner with no job yet uses projects.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('المقابلات التقنية', 'Technical interviews'),
  goal: B('تكتب سيرة ذاتية صادقة بالإنجليزية، وتراسل مسؤول التوظيف، وتحكي قصصك بترتيب واضح، وتفكر بصوت عالٍ أمام مسألة.',
    'Write an honest CV in English, message a recruiter, tell your stories in a clear order, and think out loud in front of a problem.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w21/d' + n))
};
