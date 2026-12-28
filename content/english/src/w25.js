// English week 25 — reading specs and RFCs: the words of obligation, the parts of a spec, long sentences, formal words and summaries, written to the full standard.
// The «Order Alert» spec in the examples is invented for practice. Facts about real RFCs were checked on rfc-editor.org.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B2',
  title: B('قراءة المواصفات ووثائق RFC', 'Reading specs and RFCs'),
  goal: B('تقرأ مواصفة تقنية رسمية وتفهمها بدقة: كلمات الإلزام، وأقسام الوثيقة، والجمل الطويلة، والكلمات الرسمية. ثم تكتب ملخصاً يعمل به فريقك.',
    'Read an official technical spec and understand it exactly: the words that say what you must do, the parts of the document, long sentences and formal words. Then write a summary that your team can use.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w25/d' + n))
};
