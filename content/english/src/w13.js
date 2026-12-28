// English week 13 — Slack and short messages, written to the full standard: abbreviations, tone, phrasal verbs of accounts and servers,
// asking for help and giving a status, feelings and worries at work. One file per day in w13/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'B1',
  title: B('Slack والرسائل القصيرة', 'Slack and short messages'),
  goal: B('تكتب رسالة عمل قصيرة يفهمها القارئ من أول مرة: تسأل سؤالاً كاملاً، وتعطي تحديثاً قبل أن يُطلب منك، وتقول قلقك بهدوء.',
    'Write short work messages that people understand the first time: ask a full question, give a status before anybody asks, and say what worries you in a calm way.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w13/d' + n))
};
