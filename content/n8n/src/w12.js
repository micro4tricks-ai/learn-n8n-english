// n8n week 12 — errors and sub-workflows (the end of month 3): a node's behaviour on error, a central error workflow,
// designing sub-workflows, debugging executions, and reliability and replay. Written to the full standard
// (docs/CONTENT.md); the days live in ./w12/. Checked against n8n 2.42.5: the error shapes (Continue, the error
// output, Stop and Error answering 500) were read off a real instance, the labels off the editor's own files.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متوسط', 'Intermediate'),
  title: B('الأخطاء والـ Sub-workflows', 'Errors and sub-workflows'),
  goal: B('تبني Workflows تتحمل الأخطاء: تختار سلوك كل عقدة عند الفشل، وتبني Error Workflow مركزياً، وتقسّم العمل إلى Sub-workflows بعقود واضحة، وتتتبع التنفيذات الفاشلة، وتحفظ ما فشل لتعيده.',
    'Build workflows that survive errors: choose each node’s behaviour on failure, build a central error workflow, split work into sub-workflows with clear contracts, debug failed executions, and keep what failed so you can replay it.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w12/' + d + '.js'); delete require.cache[f]; return require(f); })
};
