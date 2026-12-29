// English week 38 — reading and writing a simple service contract: its parts, shall / may / must not, scope and acceptance, payment and ending, and the clauses that carry risk, written to the full standard.
// This is a language course, not legal advice. Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('لغة العقود ونطاق العمل', 'The language of contracts and scope'),
  goal: B('تقرأ عقد خدمات بسيطاً بالإنجليزية وتعرف ما عليك وما لك، وتكتب نطاق عمل واضحاً، وتعرف البنود التي لا توقّعها قبل أن يراها محامٍ. هذا تعليم لغة، وليس استشارة قانونية.',
    'Read a simple service contract in English and know what you must do and what you may do, write a clear scope of work, and know which clauses you do not sign before a lawyer sees them. This is a language lesson, and not legal advice.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w38/d' + n))
};
