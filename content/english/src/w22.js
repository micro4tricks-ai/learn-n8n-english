// English week 22 — the job offer, the workplace and business travel, written to the full standard.
// Names, numbers and companies in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('عرض العمل ومكان العمل والسفر', 'The job offer, the workplace and travel'),
  goal: B('تناقش عرض عمل بأدب، وتبدأ أسبوعك الأول، وتطلب إجازة، وتسافر للعمل من المطار إلى الفندق إلى المكتب، وكل ذلك بالإنجليزية.',
    'Discuss a job offer politely, start your first week, ask for leave, and travel for work from the airport to the hotel to the office, all in English.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w22/d' + n))
};
