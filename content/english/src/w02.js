// English week 2 — building a correct sentence, written to the full standard: word order, to be and there is, nouns and
// articles, questions, negatives and pronouns. One file per day in w02/. Rhythm, weak forms and intonation are inside the days.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2',
  title: B('الجملة الإنجليزية: الفاعل والفعل والمفعول', 'The English sentence: subject, verb, object'),
  goal: B('تبني جملة إنجليزية سليمة من دون أن تترجم حرفياً من العربية: الترتيب، و to be، والأسماء وأدواتها، والسؤال، والنفي.',
    'Build a correct English sentence without translating word for word: word order, the verb to be, nouns and articles, questions and negatives.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w02/d' + n))
};
