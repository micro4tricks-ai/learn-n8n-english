// English week 1 — the A2 starting week for developers, written to the full standard: short error messages, buttons and
// instructions, words in your code, the workday in the present simple, asking for help. One file per day in w01/.
// The intensive hour (pronunciation, skimming, symbols) is inside the days, so there is no intensive/w01.js.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2',
  title: B('أول خطوة: أخطاء قصيرة وأفعال الحاسوب وجمل بسيطة', 'First steps: short errors, computer verbs and simple sentences'),
  goal: B('تفهم رسائل الخطأ القصيرة والأزرار والتعليمات، وتسمّي الأشياء في الكود، وتتحدث عن يومك، وتطلب المساعدة بتهذيب.',
    'Understand short error messages, buttons and instructions, name things in code, talk about your day, and ask for help politely.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w01/d' + n))
};
