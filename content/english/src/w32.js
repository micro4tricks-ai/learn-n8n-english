// English week 32 — incident reports and postmortems (updates, structure, timeline, causes, follow-ups) and the month 8 project, written to the full standard.
// Names, projects and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: 'B2',
  title: B('تقارير الأعطال ومشروع الشهر', 'Incident reports and the month project'),
  goal: B('تتواصل بهدوء ودقة أثناء العطل وبعده: رسائل حالة صادقة، وتقرير بلا لوم، وخط زمني دقيق، ولغة الأسباب، وخطوات تُنفَّذ. ثم تختم الشهر الثامن بمشروعه.',
    'Communicate calmly and exactly during an outage and after it: honest updates, a report that blames nobody, an exact timeline, the language of causes, and actions that get done. Then close month 8 with its project.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w32/d' + n))
};
