// n8n week 1 — from zero: install n8n, data, expressions, decisions, a webhook. Written to the full standard
// (docs/CONTENT.md); the days live in ./w01/. Checked on n8n 2.42.5 and the official docs.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-22',
  level: B('مبتدئ', 'Beginner'),
  title: B('من الصفر: أول Workflow', 'From zero: your first workflow'),
  goal: B('أسبوع البداية: تثبّت n8n، وتفهم البيانات (JSON والـ items)، وتكتب Expressions، وتجعل الـ Workflow يقرر بـ If، وتستقبل طلباً بـ Webhook وترد عليه.',
    'The starting week: install n8n, understand data (JSON and items), write expressions, make a workflow decide with If, and receive a request with a webhook and reply to it.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w01/' + d + '.js'); delete require.cache[f]; return require(f); })
};
