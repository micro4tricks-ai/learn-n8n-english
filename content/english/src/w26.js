// English week 26 — reading code, changelogs, issues and commit history of other people, and taking part politely, written to the full standard.
// The projects, versions, people and issue numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('قراءة الكود وسجل التغييرات والمشكلات', 'Reading code, changelogs and issues'),
  goal: B('تفهم مشروعاً مفتوح المصدر من الإنجليزية التي حوله: الأسماء والتعليقات، وسجل التغييرات، والنقاشات، وتاريخ التعديلات. ثم تشارك فيه بتعليق مفيد ومهذب.',
    'Understand an open-source project from the English around it: names and comments, the changelog, the discussions and the history. Then take part in it with a helpful and polite comment.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w26/d' + n))
};
