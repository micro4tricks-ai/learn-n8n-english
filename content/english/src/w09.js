// English week 9 — commit messages and pull requests, written to the full standard: Git in English, the commit message,
// the pull request description, two-word verbs, and talking about tests. One file per day in w09/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('رسائل الـ commit والـ Pull Requests', 'Commit messages and pull requests'),
  goal: B('تتكلم عن عملك في Git بالإنجليزية: رسالة commit واضحة، ووصف PR يسهّل المراجعة، وردود مهذبة، وكلام صادق عن الاختبارات.',
    'Talk about your work in Git in English: a clear commit message, a PR description that makes the review easy, polite answers, and honest words about tests.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w09/d' + n))
};
