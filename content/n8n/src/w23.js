// n8n week 23 — queue mode, monitoring and custom nodes: queue mode and workers, monitoring and alerts, the
// n8n API and CLI, custom nodes, performance and cost. Written to the full standard (docs/CONTENT.md); the days
// live in ./w23/.
// Run for real on 2026-12-27 in throw-away containers (official image 2.42.5, postgres:16, valkey 8.1 as the
// Redis server): queue mode with one and two workers (the log lines, a stopped worker, 12 jobs of 3 seconds),
// /metrics with N8N_METRICS, the public API with a throw-away owner and a scoped key (list, executions,
// deactivate and activate, 401 and 403), export:nodes (921 node types, the declarative Adalo description), and
// one workflow in five shapes for 10,000 and 100,000 items. NOT run: a separate webhook process or several
// mains, an outside monitoring service, building a node (npm downloads were not made: day 4 follows the
// documentation; week 37 builds one). Each of these says so in its lesson.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('متقدم', 'Advanced'),
  title: B('Queue mode والمراقبة والـ Custom nodes', 'Queue mode, monitoring and custom nodes'),
  goal: B('تشغّل n8n تحت حِمل حقيقي وتعرف حاله دائماً: تفصل الاستقبال عن التنفيذ بـ workers حين يلزم، وتراقب بفحص ونبضة وتنبيه يُعمل به، وتتحكم في النسخة بالـ API، وتعرف متى يستحق الأمر node خاصاً، وتحسّن الأداء والتكلفة من قياس.',
    'Run n8n under a real load, always knowing its state: split receiving from executing with workers when needed, monitor with a check, a heartbeat and an alert that is acted on, control the instance with the API, know when a node of your own is worth it, and improve performance and cost from a measurement.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w23/' + d + '.js'); delete require.cache[f]; return require(f); })
};
