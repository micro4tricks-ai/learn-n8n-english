// English week 39 — money: a quote with options, saying and explaining the price, negotiating it, the invoice, and chasing late payment, written to the full standard.
// Names, projects, prices and account details in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('التسعير والفواتير والتفاوض', 'Pricing, invoices and negotiation'),
  goal: B('تتكلم عن المال بالإنجليزية بلا حرج: ترسل عرض سعر بخيارات، وتشرح السعر بأرقام العميل، وتفاوض بمقايضة، وترسل فاتورة كاملة، وتطالب بحقك بأدب وحزم.',
    'Talk about money in English and feel calm: send a quote with options, explain the price with the numbers of the client, negotiate with a trade, send a full invoice, and ask for your money in a way that is kind and firm.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w39/d' + n))
};
