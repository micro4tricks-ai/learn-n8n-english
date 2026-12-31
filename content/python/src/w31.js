// Python week 31 — a data pipeline that can be trusted: raw, clean and ready; only what is new; rules and history; order, retries and missed days; watching; and a pipeline that lives through four weeks of trouble.
// Written to the full standard (docs/CONTENT.md); the days live in ./w31/. Checked 2026-12-31 with PostgreSQL 16.15 and psycopg 3.3.11 here, and SQLite in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-31',
  level: B('محترف', 'Professional'),
  title: B('خطوط البيانات: خط ليلي يمكن الوثوق به', 'Data pipelines: a nightly run that can be trusted'),
  goal: B('تنقل البيانات من مصدرها إلى تقرير يقرؤه الناس، كل ليلة، دون أن تضيع أو تتكرر: تحضر الجديد فقط، وتعيد أي ليلة بلا خوف، وتعرف قبل غيرك حين يحدث خطأ.',
    'You bring data from its source into a report that people read, each night, with nothing lost and nothing twice: you bring only what is new, run any night again without fear, and know before others when something is wrong.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w31/d' + n))
};
