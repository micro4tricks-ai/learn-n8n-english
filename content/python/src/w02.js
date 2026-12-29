// Python week 2 — text and numbers: strings, slicing, methods, formatting, rounding, Decimal, random. Written to the full
// standard (docs/CONTENT.md); the days live in ./w02/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('النصوص والأرقام', 'Text and numbers'),
  goal: B('تتقن التعامل مع النصوص: تقطيعها وتنظيفها والبحث فيها وتنسيقها في تقارير، وتحسب المال والتقريب بدقة. هذا نصف العمل الحقيقي في الأتمتة.',
    'Handle text with confidence: slice it, clean it, search it and format it into reports, and calculate money and rounding exactly. This is half of the real work in automation.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w02/d' + n))
};
