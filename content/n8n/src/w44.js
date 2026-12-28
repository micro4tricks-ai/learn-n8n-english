// n8n week 44 — Kubernetes overview, scaling, and the project of month 11 (weeks 41 to 44).
// Written to the full standard (docs/CONTENT.md); the days live in ./w44/.
// HONESTY NOTE. NO KUBERNETES CLUSTER WAS RUN for this week, and the lessons say so: there is none on the
// PC it was written on, nor an image of one. What is said about Kubernetes, KEDA, Argo CD and n8n's Helm
// chart was read on 2026-12-28 in the official documentation and sources (Kubernetes 1.38/1.37/1.36
// supported that day, KEDA 2.21, Argo CD 3.6, n8n chart 2.1.0). Two facts come from source files, not from
// prose documentation: the name of the waiting list and the chart's own values.
// RUN FOR REAL that day, with Docker on one PC (6 cores), images already there: `kubectl create …
// --dry-run=client -o yaml` with no cluster; n8n 2.42.5 in queue mode: the waiting jobs in the Redis list
// `bull:jobs:wait`, the time of 120 jobs with one, four, and one-to-four workers, a scale-down that dropped
// 15 running jobs, a worker's health addresses; two containers ending with the same exit code 137, one for
// memory and one killed by hand. Each case was run once: lab numbers.
// NOT RUN: any cluster, HPA, KEDA, Helm, Argo CD, NetworkPolicy, ResourceQuota, a node autoscaler, a
// monitoring stack on Kubernetes. The "Compose or Kubernetes" questions, the one-n8n-per-client advice, the
// operations calendar and the project's stops and fixes are this week's DESIGN. No price is quoted.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('نظرة عامة على Kubernetes والتوسّع ومشروع الشهر', 'Overview: Kubernetes, scaling and the month project'),
  goal: B('تقرر بصدق هل تحتاج Kubernetes، وتقرأ ملفات نشر n8n عليه وتفهم كل سطر، وتعرف بالأرقام متى يفيد التوسّع الآلي ومتى يضر، وتشخّص الأعطال من الدليل. ثم تجمع الشهر كله في مراجعة واحدة: هل نسلّم هذه المنصة؟',
    'Decide honestly whether you need Kubernetes, read the files deploying n8n on it and understand each line, know with numbers when autoscaling helps and when it harms, and diagnose failures from the evidence. Then gather the whole month in one review: do we hand this platform over?'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w44/' + d)]; return require('./w44/' + d); })
};
