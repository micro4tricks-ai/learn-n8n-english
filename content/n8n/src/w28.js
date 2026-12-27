// n8n week 28 — testing, versions, environments and the month 7 project: testing workflows, mock data and
// fake services, versions in Git, environments, deploying and rolling back.
// Written to the full standard (docs/CONTENT.md); the days live in ./w28/.
// Run for real on 2026-12-27 in throw-away containers (official image 2.42.5) and a scratch Git repository:
// a test runner against a sound and a deliberately broken workflow; a fake service reached through $env (and
// $env denied at the defaults); pinned data ignored by a production call and by "n8n execute"; every export
// form and the diff a one-line change makes; branches, tags, "git show tag:file" and "git revert"; two
// instances with their own keys, a credential with the same id and two values; one compose file with two env
// files; a CLI deploy polled every second (the stale replies after a restart), a restart between import and
// publish, and both rollback roads. NOT run: n8n's Evaluations, its paid source-control and environments
// feature, a remote Git host, updating a workflow through the API, a deploy that changes database tables.
// Each says so in its lesson.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('محترف', 'Professional'),
  title: B('الاختبار والنسخ والبيئات، ومشروع الشهر', 'Testing, versions, environments and the month project'),
  goal: B('تغيّر نظاماً يعمل دون خوف: اختبارات آلية تقول ما انكسر، وكل تغيير في Git بسبب مكتوب، وبيئة تجربة تشبه الإنتاج، ونشر بقائمة وتحقق، ورجوع في دقيقة.',
    'Change a running system without fear: automated tests saying what broke, every change in Git with a written reason, a staging environment resembling production, a deploy with a list and verification, and a rollback in a minute.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w28/' + d + '.js'); delete require.cache[f]; return require(f); })
};
