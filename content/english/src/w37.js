// English week 37 — the first call with a client: an opening that builds trust, discovery questions, listening and checking, talking about value without false promises, and a clear next step, written to the full standard.
// Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('أول مكالمة مع عميل', 'The first call with a client'),
  goal: B('تدير مكالمة أولى بالإنجليزية من نصف ساعة: بداية مريحة، وأسئلة تكشف المشكلة، وتلخيص لما فهمت، وكلام صادق عن الفائدة، وخطوة تالية لها موعد.',
    'Run a first call of half an hour in English: an easy start, questions that find the problem, a summary of what you understood, honest words about the benefit, and a next step with a date.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w37/d' + n))
};
