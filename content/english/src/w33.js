// English week 33 — leading a meeting: preparing, opening and keeping it on time, bringing everyone in, reaching a decision, closing and minutes, written to the full standard.
// Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('إدارة الاجتماعات', 'Running meetings'),
  goal: B('تقود اجتماعاً بالإنجليزية من أوله إلى آخره: نتيجة محددة، وافتتاح قصير، ومشاركة الجميع، وقرار واضح، ومحضر في اليوم نفسه.',
    'Lead a meeting in English from start to end: a clear outcome, a short opening, a place for everyone, a clear decision, and minutes on the same day.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w33/d' + n))
};
