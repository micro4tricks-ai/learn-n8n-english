// English week 28 — summaries of different lengths, notes, summarising speech, rewording and a personal knowledge base, written to the full standard. It closes month 7.
// Names, meetings and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('التلخيص وتدوين الملاحظات', 'Summaries and notes'),
  goal: B('تحوّل ما تقرؤه وتسمعه بالإنجليزية إلى ملخصات وملاحظات تبقى معك: بأطوال مختلفة، وبكلماتك، وفي مكان واحد تجدها فيه. ثم تختم الشهر السابع.',
    'Turn what you read and hear in English into summaries and notes that stay with you: in different lengths, in your own words, and in one place where you can find them. Then close month 7.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w28/d' + n))
};
