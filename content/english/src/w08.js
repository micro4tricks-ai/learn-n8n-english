// English week 8 — the passive voice in documentation, written to the full standard: is + the third form, every tense and must / can,
// when the active is clearer, permissions and security, and describing a full system. Day 6 also reviews month 2. One file per day in w08/.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-28',
  level: 'A2 → B1',
  title: B('المبني للمجهول (Passive) في التوثيق', 'The passive voice in documentation'),
  goal: B('تقرأ وتكتب جمل المجهول الكثيرة في التوثيق، وتعرف متى يكون المعلوم أوضح، وتصف البيانات والأذونات ونظاماً كاملاً.',
    'Read and write the passive sentences that fill documentation, know when the active is clearer, and describe data, permissions and a full system.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w08/d' + n))
};
