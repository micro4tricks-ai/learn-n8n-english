// English week 36 — giving a talk: one idea and its story, slides, delivery, a demo that cannot fail badly, questions, and talks online; close of month 9, written to the full standard.
// Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('العرض الكبير وختام الشهر التاسع', 'The big talk, and the close of month 9'),
  goal: B('تقدم عرضاً بالإنجليزية من 15 دقيقة: فكرة واحدة لها قصة، وشرائح قليلة الكلام، وصوت هادئ، وتجربة حية معها خطة بديلة، وأجوبة صادقة عن الأسئلة.',
    'Give a talk of 15 minutes in English: one idea with a story, slides with few words, a calm voice, a live demo with a plan B, and honest answers to questions.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w36/d' + n))
};
