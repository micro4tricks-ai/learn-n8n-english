// JavaScript week 27 — testing with Vitest: a first test, tests that are worth something, stand-ins, time and promises, the pieces together; the guard of the shop as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w27/. Facts checked 2027-01-02 in the Vitest documentation and the npm registry. The examples ran in the page's own runner and with Vitest 5.0.3 in Node 24.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('محترف', 'Professional'),
  title: B('الاختبارات بـ Vitest', 'Testing with Vitest'),
  goal: B('تكتب اختبارات تفشل حين يجب أن تفشل، وتسكت حين يكون الكود سليماً. وتختبر المال والوقت والرسائل والخادم دون أن تنتظر أو ترسل شيئاً حقيقياً.',
    'You write tests that fail when they should, and stay quiet when the code is right. And you test money, time, messages and the server without waiting for anything or sending anything real.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w27/d' + n))
};
