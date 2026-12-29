// English week 35 — feedback and mentoring: describing what happened and its effect, kind and clear review comments, taking feedback, mentoring with questions, and one-to-ones, written to the full standard.
// Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('الملاحظات والإرشاد', 'Feedback and mentoring'),
  goal: B('تعطي ملاحظة بالإنجليزية تصف ما حدث وأثره بلا جرح، وتستقبل ملاحظات غيرك بلا دفاع، وترشد زميلاً أحدث منك بالأسئلة، وتدير لقاءً فردياً يخرج بخطوة واضحة.',
    'Give feedback in English that says what happened and what it did, without hurting anyone; take feedback without defending yourself; guide a newer teammate with questions; and run a one-to-one that ends with a clear step.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w35/d' + n))
};
