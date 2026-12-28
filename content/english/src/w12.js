// English week 12 — formal emails and calls, written to the full standard: the five parts of an email, replies and follow-ups,
// asking and saying no politely, first contact and tone, phone and video calls. Day 6 closes month 3. One file per day in w12/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('الإيميلات الرسمية', 'Formal emails'),
  goal: B('تكتب إيميل عمل قصيراً ومهذباً يفهم قارئه المطلوب من أول سطر، وتتابع وتعتذر وترفض بأدب، وتدير مكالمة قصيرة بثقة.',
    'Write a short, polite work email that makes the request clear from the first line, follow up, say sorry and say no politely, and handle a short call with confidence.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w12/d' + n))
};
