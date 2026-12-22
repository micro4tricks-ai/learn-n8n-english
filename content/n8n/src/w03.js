// n8n week 3 — triggers: kinds and publishing, the Schedule Trigger and cron, polling and duplicates, webhooks in
// depth, forms, chat and sub-workflows. Written to the full standard (docs/CONTENT.md); the days live in ./w03/.
// Checked against the node definitions of n8n 2.42.5.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('مبتدئ', 'Beginner'),
  title: B('الـ Triggers والجدولة: متى يبدأ الـ Workflow', 'Triggers and scheduling: when a workflow starts'),
  goal: B('تختار الـ Trigger المناسب لكل مهمة، وتكتب أي جدول بالـ cron وبتوقيتك الصحيح، وتمنع التكرار في الـ polling، وتحمي الـ Webhook وترد عليه برقم الحالة الصحيح، وتجمع البيانات بنموذج، وتقسم العمل إلى Sub-workflows.',
    'Pick the right trigger for each job, write any schedule in cron and in your own timezone, avoid repeats when polling, protect a webhook and answer it with the right status code, collect data with a form, and split work into sub-workflows.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w03/' + d + '.js'); delete require.cache[f]; return require(f); })
};
