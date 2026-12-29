// English week 40 — support replies, an angry client, bad news, saying no, and the month 10 project: one client from the first call to the renewal, written to the full standard.
// Names, projects, prices and messages in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('دعم العملاء والمحادثات الصعبة ومشروع الشهر', 'Customer support, hard conversations and the month project'),
  goal: B('تتعامل بالإنجليزية مع أصعب لحظات العمل: عميل عنده مشكلة، وعميل غاضب، وخبر سيئ، وطلب ترفضه. ثم تختم الشهر العاشر بملف عميل كامل من أول مكالمة إلى التجديد.',
    'Handle the hardest moments of work in English: a client with a problem, an angry client, bad news, and a request that you refuse. Then close month 10 with the full file of one client, from the first call to the renewal.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w40/d' + n))
};
