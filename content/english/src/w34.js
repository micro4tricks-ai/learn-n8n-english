// English week 34 — persuading without pressure: an ordered argument, the interests of the listener, objections, negotiation, and saying no to a request, written to the full standard.
// Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('الإقناع والرد على الاعتراضات', 'Persuasion and answering objections'),
  goal: B('تقنع بالإنجليزية بلا ضغط ولا خداع: حجة مرتبة بدليل، بلغة ما يهم المستمع، وجواب هادئ عن الاعتراض، وتفاوض بمقايضة واضحة، ورفض مهذب يحفظ العلاقة.',
    'Persuade in English without pressure or tricks: an ordered argument with evidence, in terms of what matters to the listener, a calm answer to an objection, a fair trade, and a polite no that keeps the relationship.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w34/d' + n))
};
