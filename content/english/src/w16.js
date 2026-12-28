// English week 16 — agreeing with clients, written to the full standard: the proposal and its scope, prices, negotiating, deadlines and
// a polite no, the agreement and the invoice. Day 6 closes month 4. One file per day in w16/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('التفاوض والاتفاق مع العملاء', 'Negotiating and agreeing with clients'),
  goal: B('تكتب عرضاً قصيراً بنطاق واضح، وتتكلم عن السعر، وتفاوض مقابل شيء، وتقول لا بأدب، وتكتب الاتفاق وشروط الدفع بلا غموض. وفي اليوم السادس تختم الشهر الرابع.',
    'Write a short proposal with a clear scope, talk about price, get something back when you give something, say no politely, and write the agreement and the payment terms so that nobody has to guess. Day 6 closes month 4.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w16/d' + n))
};
