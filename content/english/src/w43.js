// English week 43 — grammar for exact meaning: conditionals about the past, emphasis, shorter clauses, sentences with one meaning, and concise formal writing, written to the full standard.
// Names, projects and messages in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('قواعد متقدمة من أجل الدقة', 'Advanced grammar for exact meaning'),
  goal: B('تقول ما كان يمكن أن يحدث، وتبرز المهم بالتركيب لا بالخط العريض، وتقصّر جملك من دون أن تفقد معناها، وتكتب جملة لا يفهمها اثنان بشكلين.',
    'Say what could have happened, show what matters with grammar and not with bold text, make your sentences shorter and keep the meaning, and write sentences that two people cannot read in two ways.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w43/d' + n))
};
