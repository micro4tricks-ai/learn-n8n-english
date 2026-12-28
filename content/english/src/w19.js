// English week 19 — presentations, written to the full standard: structure, trends, precise numbers, charts, questions after the talk.
// All the numbers in the examples are invented for practice; the charts are drawn as text so they work without images.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('العروض التقديمية', 'Presentations'),
  goal: B('تقدّم عرضاً قصيراً بالإنجليزية: بداية واضحة، وثلاث نقاط، ووصف دقيق للأرقام والرسوم، وإجابات هادئة عن الأسئلة.',
    'Give a short presentation in English: a clear start, three points, exact words for numbers and charts, and calm answers to questions.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w19/d' + n))
};
