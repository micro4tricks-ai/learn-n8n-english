// English week 20 — live demos and explaining your project, written to the full standard. It closes month 5.
// Data in the examples is invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('العرض العملي وشرح مشروعك', 'Demos and explaining your project'),
  goal: B('تقدّم عرضاً حياً بالإنجليزية: تحكي ما تفعله، وتصف بياناتك وتنظيفها، وتبقى هادئاً عند العطل، وتشرح مشروعك لأيّ شخص.',
    'Run a live demo in English: say what you are doing, describe your data and how you clean it, stay calm when something breaks, and explain your project to anyone.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w20/d' + n))
};
