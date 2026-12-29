// English week 41 — phrasal verbs and idioms that tech teams really use, what they mean, and when plain English is better, written to the full standard.
// Names, projects and messages in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('التعابير والأفعال المركبة في عالم التقنية', 'Idioms and phrasal verbs in tech'),
  goal: B('تفهم ما يقوله الفريق حين لا تكفي ترجمة كل كلمة وحدها، وتستعمل أربعين تعبيراً في مكانها، وتعرف متى تختار كلمة بسيطة بدلاً منها.',
    'Understand what the team says when the meaning of each word alone is not enough, use forty expressions in the right place, and know when to choose a simple word instead.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w41/d' + n))
};
