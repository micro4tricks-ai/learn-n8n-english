// English week 5 — reading docs, written to the full standard: kinds of pages and install pages, endpoints and status codes, keys and
// permissions, tables of options with limits, and setup guides. One file per day in w05/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2',
  title: B('قراءة التوثيق والـ API docs', 'Reading documentation and API docs'),
  goal: B('تفتح صفحة توثيق أو مرجع API وتجد بسرعة: ماذا تحتاج، وماذا ترسل، وماذا يعود، وما الصلاحيات والحدود، من دون أن تترجم كل كلمة.',
    'Open a docs page or an API reference and quickly find what you need, what to send, what comes back, and the permissions and limits, without translating every word.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w05/d' + n))
};
