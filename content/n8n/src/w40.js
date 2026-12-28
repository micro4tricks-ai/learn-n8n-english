// n8n week 40 — observability and the month 10 project: logs, metrics and boards, alerts and service
// objectives, tracing one specific run, incidents, and the review of month 10 with its project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w40/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-28 on one PC, on an ISOLATED local
// n8n 2.42.5 (its own data folder, port 5699, unlicensed, stopped afterwards), with NO download. RUN FOR
// REAL: the log file as JSON lines and the console in text and in JSON (N8N_LOG_OUTPUT, N8N_LOG_FORMAT);
// what one start and two executions write at the debug level (408 lines) and at the default level (a
// successful execution: no line; a failed one: two error lines without ids and one warn line with the
// execution id, the workflow id and the last node); console.log in a Code node appearing nowhere in a
// production execution; /metrics with the workflow-id label and the event-bus metrics (the counters
// started / success / failed, the duration histogram and its buckets) and their values before and after
// 44 requests; $execution.customData.set writing rows into the table execution_metadata, also for an
// execution that failed afterwards; the x-request-id header reaching the workflow; /healthz answering
// 200 five seconds before the first webhook worked while /healthz/readiness still answered 503.
// NOT RUN, and each lesson says so: Prometheus, Grafana, Alertmanager, Loki or any other store, board or
// collector (none is on the PC); log streaming and the editor's filter on custom data (licensed
// features); an alerting or paging service; an outside uptime service; a 30-day window of real traffic;
// execution-data redaction; a real incident. Day 5 (incidents) is a PROCESS from the published practice
// of site reliability engineering, joined to levers measured in weeks 38 to 40, and says so. The service
// objective arithmetic, the burn thresholds, the severity table, the readers and reports in the drills,
// and the project's on-call desk are this week's DESIGN, tried on a real n8n with fixed cases. Week 23
// built the minimum (an outside check, a heartbeat, an alert); this week builds on it.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('المراقبة: السجلات والمقاييس والتنبيهات ومشروع الشهر', 'Observability: logs, metrics, alerts and the month project'),
  goal: B('تعرف ما يحدث داخل n8n دون أن تفتح المحرر: تقرأ سجله وتعرف ما ليس فيه، وتحوّل أرقامه إلى لوحة من أربع إشارات، وتُنبَّه على ما يهم المستخدم، وتتبع طلباً بعينه من الشكوى إلى السبب، وتقود حادثاً بهدوء. وتسلّم مشروع الشهر العاشر.',
    'Know what happens inside n8n without opening the editor: read its log and know what is not in it, turn its numbers into a board of four signals, get alerted on what matters to the user, trace one order from the complaint to the cause, and lead an incident calmly. And deliver the tenth month’s project.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w40/' + d)]; return require('./w40/' + d); })
};
