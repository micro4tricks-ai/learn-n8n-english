// English week 45 — writing for a manager who has two minutes: the main point first, one page, a business case with honest numbers, a decision memo and a regular update, written to the full standard.
// Companies, people and all of the numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('الكتابة لأصحاب القرار', 'Writing for the people who decide'),
  goal: B('تكتب لمدير عنده دقيقتان: الخلاصة أولاً، وصفحة واحدة، وأرقام صادقة مع طريقة حسابها، وطلب قرار يمكن الجواب عنه بنعم أو لا.',
    'Write for a manager who has two minutes: the main point first, one page, honest numbers with how you got them, and a request that they can answer with yes or no.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w45/d' + n))
};
