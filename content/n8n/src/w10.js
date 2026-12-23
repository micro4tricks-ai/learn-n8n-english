// n8n week 10 — regex and cleaning text: the basics, extracting, cleaning (Arabic included), validating, and text
// processing inside n8n. Written to the full standard (docs/CONTENT.md); the days live in ./w10/.
// Checked against n8n 2.42.5 (string extensions, If and Switch regex operators, Luxon in the Code node).
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متوسط', 'Intermediate'),
  title: B('Regex وتنظيف النصوص', 'Regex and cleaning text'),
  goal: B('تقرأ وتكتب أنماط Regex: تستخرج بها أرقام الطلبات والمبالغ، وتنظف النص العربي والإنجليزي، وتتحقق من الشكل، وتوجّه الرسائل وتصنّفها داخل n8n.',
    'Read and write regex patterns: extract order numbers and amounts with them, clean Arabic and English text, validate the shape, and route and classify messages inside n8n.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w10/' + d + '.js'); delete require.cache[f]; return require(f); })
};
