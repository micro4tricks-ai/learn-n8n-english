// English week 48 — the end of the journey: an honest check, the mistakes that stayed, a writing portfolio, speaking with no preparation, and a plan that keeps your English alive, written to the full standard.
// The site gives no level and no certificate. People, companies and numbers in the examples are invented for practice.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مهارات متقدمة', 'Advanced skills'),
  title: B('ختام الرحلة: قِس، وأصلح، واستمر', 'The end of the journey: check, fix and go on'),
  goal: B('تقيس لغتك بصدق من أربع جهات، وتعالج الأخطاء التي ثبتت، وتجمع أفضل ما كتبت، وتتكلم بلا تحضير، وتضع نظاماً يحفظ لغتك بعد هذا المسار.',
    'Check your English honestly from four sides, work on the mistakes that stayed, collect your best writing, speak with no preparation, and make a system that keeps your English after this course.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w48/d' + n))
};
