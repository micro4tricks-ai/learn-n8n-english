// n8n week 4 — expressions in depth: text, numbers and conditions, reading from any node, Luxon dates, n8n's
// built-in functions and lists, errors and empty values, and the month 1 project. Written to the full standard
// (docs/CONTENT.md); the days live in ./w04/. Dates checked with the Luxon of n8n 2.42.5.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('مبتدئ', 'Beginner'),
  title: B('الـ Expressions بعمق ومشروع الشهر', 'Expressions in depth and the month project'),
  goal: B('تكتب أي Expression بثقة: نصوص وأرقام وشروط، وقراءة من أي عقدة، وتواريخ بـ Luxon، ودوال n8n الجاهزة والقوائم، وحماية من القيم الفارغة، ثم تسلّم مشروع الشهر الأول.',
    'Write any expression with confidence: text, numbers and conditions, reading from any node, Luxon dates, n8n’s built-in functions and lists, guarding against empty values, then deliver the first month’s project.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w04/' + d + '.js'); delete require.cache[f]; return require(f); })
};
