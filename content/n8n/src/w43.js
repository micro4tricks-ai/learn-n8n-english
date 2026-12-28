// n8n week 43 — high availability, backups and recovery: the targets, each layer's failure, backups that
// go back to a minute, the disaster plan, and stopping without losing.
// Written to the full standard (docs/CONTENT.md); the days live in ./w43/.
// HONESTY NOTE. RUN FOR REAL on 2026-12-28, all on ONE PC with throw-away containers and no account (n8n
// 2.42.5 in regular mode, postgres:16, caddy 2.10): killing the task runner, the n8n process, the container
// and the database; a streaming replica built, read, refused a write, and promoted by hand; WAL archiving
// and a recovery to the minute before a delete; dump and restore times at two sizes; a dump cut in the
// middle; a rebuild in a new project from one dump file; restarts behind a proxy that waits, with and
// without asking /healthz/readiness; an execution in flight at a stop; schedules missed during a stop.
// Each day's note holds its numbers. Most cases were run once: they are lab numbers that show what to
// measure, never a promise about another system.
// NOT RUN, and the lessons say so: two machines, storage outside the PC, immutable storage, a managed
// database, automatic failover, n8n multi-main (it needs a licence), a new server, DNS or certificate, a
// drill with a team, any provider's retry policy. The scenario table, the runbook page, the grades of
// readiness and the project's limits (90 days; a copy counts when proved and off site) are this week's
// DESIGN. Week 22 covers pg_dump, the encryption key, and the upgrade with its way back; week 39 covers
// queue mode's restarts; this week does not repeat them.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('التوافر العالي والنسخ والاستعادة', 'High availability, backups and recovery'),
  goal: B('تعرف كم تخسر وكم تتوقف حين يموت جزء من نظامك، وتقيس ذلك بيدك: تكسر كل طبقة وتعيدها، وترجع قاعدة البيانات إلى الدقيقة التي سبقت الخطأ، وتكتب خطة يتبعها غيرك، وتعيد التشغيل بلا أن يضيع طلب.',
    'Know how much you lose and how long you are down when a part of your system dies, and measure it by hand: break each layer and bring it back, take the database back to the minute before the mistake, write a plan somebody else can follow, and restart without losing a request.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w43/' + d)]; return require('./w43/' + d); })
};
