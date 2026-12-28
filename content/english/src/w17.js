// English week 17 — listening to technical videos, written to the full standard: the main idea, notes and numbers, signposts, speed and
// accents, a summary. Every day has drills where the browser speaks. One file per day in w17/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1 → B2',
  title: B('الاستماع للفيديوهات التقنية', 'Listening to technical videos'),
  goal: B('تفهم فيديو أو بودكاست تقنياً بالإنجليزية: الفكرة الرئيسية من أول مرة، ثم التفاصيل بملاحظات قصيرة، مع كلمات الذكاء الاصطناعي والأتمتة، ثم تكتب ملخصاً صادقاً.',
    'Understand a technical video or podcast in English: the main idea the first time, then the details in short notes, with the words of AI and automation, and then write an honest summary.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w17/d' + n))
};
