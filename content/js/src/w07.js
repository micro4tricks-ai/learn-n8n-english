// JavaScript week 7 — Lists as people ask about them: filter, map and reduce, Map and Set, grouping without counting twice, and reports as a row of small steps; the report of a month as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w07/. Checked 2027-01-02 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('القوائم بعمق: من البيانات إلى الجواب', 'Lists in depth: from data to answers'),
  goal: B('تسأل القائمة كما يسأل الناس: أبقِ هذا، وحوّل ذاك، وكم المجموع لكل مدينة؟ تكتب `filter` و`map` و`reduce` مكان أكثر حلقاتك، وتجعل البحث سريعاً بـ`Map` و`Set`، وتجمّع دون أن تعد رقماً مرتين، وتصل قائمتين وتعرض ما لم يتطابق. والمشروع تقرير شهر كامل من ملف فيه أخطاء، أرقامه تفحص نفسها، ويعمل بسرعة مع عشرين ألف طلب.',
    'You ask a list what people ask: keep this, change that, and what is the sum for each city? You write `filter`, `map` and `reduce` in place of most of your loops, make searches fast with `Map` and `Set`, group without counting a number twice, and join two lists and show what did not match. The project is the full report of a month from a file with mistakes in it, with numbers that check themselves, and fast with twenty thousand orders.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w07/d' + n))
};
