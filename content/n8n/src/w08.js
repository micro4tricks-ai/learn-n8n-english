// n8n week 8 — data transformation and JavaScript basics: Edit Fields in depth, Merge in every mode, JavaScript for
// the Code node, comparing and cleaning data, mapping tables between systems, and the month 2 project. Written to
// the full standard (docs/CONTENT.md); the days live in ./w08/. Checked against the node definitions of n8n 2.42.5.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('مبتدئ', 'Beginner'),
  title: B('تحويل البيانات وأساسيات JavaScript', 'Data transformation and JavaScript basics'),
  goal: B('تعيد تشكيل البيانات بين أي نظامين: Edit Fields بعمق، وMerge بكل أوضاعها، وأساسيات JavaScript التي تحتاجها في عقدة Code، ومقارنة قائمتين وتنظيفهما، وجداول المطابقة بين الأنظمة، ثم تسلّم مشروع الشهر الثاني.',
    'Reshape data between any two systems: Edit Fields in depth, Merge in every mode, the JavaScript basics you need in the Code node, comparing and cleaning two lists, mapping tables between systems, then deliver the second month’s project.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w08/' + d + '.js'); delete require.cache[f]; return require(f); })
};
