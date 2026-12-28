// English week 14 — meetings and the stand-up, written to the full standard: the invite and the agenda, the stand-up and Scrum words,
// video calls and taking turns, discussing and deciding, telling others what was said. One file per day in w14/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('الاجتماعات والـ standup', 'Meetings and the stand-up'),
  goal: B('تشارك في اجتماع بالإنجليزية من أوله إلى آخره: دعوة وجدول أعمال، وتحديث في دقيقة، ورأي ونقاش وقرار، ثم ملخص مكتوب لما قيل.',
    'Take part in a meeting in English from start to finish: an invite and an agenda, a one-minute update, an opinion, a discussion and a decision, and then a written summary of what people said.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w14/d' + n))
};
