// English week 29 — design docs and proposals: the structure, goals and limits, comparing options, asking for a decision, risks and feedback, written to the full standard.
// Names, shops and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('وثائق التصميم والمقترحات', 'Design docs and proposals'),
  goal: B('تكتب وثيقة تصميم يتخذ الفريق بها قراراً، ومقترحاً من صفحة يوافق عليه مدير أو عميل: سياق بالأرقام، وأهداف وحدود، ومقارنة عادلة، وطلب واضح، وردود مهنية على الملاحظات.',
    'Write a design doc that helps a team decide, and a one-page proposal that a manager or a client can say yes to: context with numbers, goals and limits, a fair comparison, a clear request, and good answers to comments.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w29/d' + n))
};
