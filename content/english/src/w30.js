// English week 30 — style guides and professional docs: voice and tone, word choice, formatting, the four kinds of docs and docs as code, written to the full standard.
// Names, products and numbers in the examples are invented for practice. The rules follow the public Google and Microsoft style guides and diataxis.fr.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('أدلة الأسلوب والتوثيق الاحترافي', 'Style guides and professional docs'),
  goal: B('تكتب توثيقاً يبدو كأن شخصاً واحداً كتبه: صوت ثابت، وكلمات واضحة ومحترمة، وتنسيق موحد، ونوع الصفحة المناسب لحاجة القارئ، وصفحات تُراجع مثل الكود.',
    'Write docs that sound like one person: the same voice, clear and respectful words, one format, the right kind of page for what the reader needs, and pages that you review like code.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w30/d' + n))
};
