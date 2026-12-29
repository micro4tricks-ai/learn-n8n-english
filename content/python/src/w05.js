// Python week 5 — dictionaries, counting and grouping, nested data, sets, JSON. Written to the full standard (docs/CONTENT.md);
// the days live in ./w05/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('القواميس والمجموعات وJSON', 'Dictionaries, sets and JSON'),
  goal: B('تحفظ البيانات بأسماء، وتعدّ وتجمع بمرور واحد، وتتعامل مع البيانات المتداخلة التي ترسلها الـ APIs، وتقارن القوائم، وتقرأ JSON وتكتبه.',
    'Keep data under names, count and group in one pass, handle the nested data that APIs send, compare lists, and read and write JSON.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w05/d' + n))
};
