// Python week 20 — charts, reports and scheduling: a first chart, charts that tell the truth, dates and time zones, a command with argparse, running by itself, and the month project: the monthly report.
// Written to the full standard (docs/CONTENT.md); the days live in ./w20/. Checked with matplotlib 3.11.2 here; the page loads 3.10.8.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('متوسط', 'Intermediate'),
  title: B('الرسوم والتقارير والجدولة ومشروع الشهر', 'Charts, reports, scheduling and the month project'),
  goal: B('ترسم رقماً فيُفهم في ثانية، وتحسب «الشهر الماضي» صحيحاً، وتحول السكربت إلى أمر يعمل وحده كل شهر، ثم تجمع ذلك في تقرير شهري آلي.',
    'Draw a number so that it is understood in a second, work out “last month” correctly, and turn a script into a command that runs by itself. Then put all of it into an automatic monthly report.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w20/d' + n))
};
