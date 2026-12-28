// n8n week 39 — performance: workers, Redis and scaling out: the architecture inside queue mode, tuning
// the limits, load tests, fast workflows, scaling and resilience.
// Written to the full standard (docs/CONTENT.md); the days live in ./w39/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-28 on ONE PC, in throw-away
// containers (the official image 2.42.5 in queue mode, postgres:16, valkey 8.1 as the Redis server; 6 CPUs
// and 7.7 GiB given to Docker), with a 30-line Node script as the load generator. The generator, n8n,
// Postgres and Redis all shared that PC, and so did other programs: the same test gave 26.3, 19.5 and 9.5
// executions a second within one hour. The numbers describe that PC on that day; they are not "the speed
// of n8n", and the lessons say so. RUN FOR REAL: a main, workers and a webhook processor (`command:
// webhook`); what a job holds in Redis and what Postgres holds before a worker starts; the wait list, the
// queue metrics and their lag; computing work against waiting work with 1, 2 and 3 workers; worker
// concurrency 2, 10 and 20 and the code runner's own limit (N8N_RUNNERS_MAX_CONCURRENCY); table sizes;
// one execution with up to 20,000 items (time, stored characters, memory); a repeated string stored once;
// EXECUTIONS_DATA_SAVE_ON_SUCCESS=none in queue mode; receiving through the main, a webhook processor and
// both; a backlog of 2000 jobs and its drain; a worker killed and a worker stopped (default and with a
// 60-second grace) in the middle of a job; Redis restarted and Redis killed with jobs waiting; the main
// and the webhook processor exiting after 10 seconds without Redis; the recovery lines on restart; the
// main stopped while the others kept answering. NOT RUN, and each lesson says so: several mains, a load
// balancer, any load tool other than our script, a generator on a second machine, a test longer than a
// minute, pruning (its timings are from the documentation), Postgres tuning parameters, appendonly yes,
// a Redis memory limit, binary data outside the database, sub-workflows as batches, autoscaling,
// Kubernetes, several servers, a database replica, restart policies during the failure tests. The limit
// calculator, the reports, the sizing and scaling rules and the project's capacity desk are this week's
// DESIGN, tried in the drills and on a real n8n with fixed cases, and stated as such. Week 23 set queue
// mode up and measured the price of work per item; this week builds on it.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('الأداء: الـ workers وRedis والتوسّع', 'Performance: workers, Redis and scaling out'),
  goal: B('تشغّل n8n تحت حِمل حقيقي بقياس لا بتخمين: تعرف ما بداخل وضع الطابور، وتضبط الحد الأصغر، وتقيس حدود نظامك بنفسك، وتخفّف الـ Workflow قبل أن تكبّر الخادم، وتجعل النظام يكبر ويتوقف ويموت جزء منه دون أن يضيع عمل.',
    'Run n8n under a real load from a measurement, not from a guess: know what is inside queue mode, tune the smallest limit, measure your system’s limits yourself, lighten the workflow before you grow the server, and make the system grow, stop and lose a part without work being lost.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w39/' + d)]; return require('./w39/' + d); })
};
