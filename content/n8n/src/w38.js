// n8n week 38 — the n8n API and managing workflows in code: the public API, workflows as files in Git,
// environments and promotion, admin scripts, and testing workflows automatically.
// Written to the full standard (docs/CONTENT.md); the days live in ./w38/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-28 on one PC with the n8n 2.42.5
// command line on ISOLATED instances (separate data folders: "dev", "prod", and a new empty one), with NO
// owner account and NO API key created. RUN FOR REAL: the instance serving its own API specification
// (/api/v1/openapi.yml, 837 KB, version 1.1.1) and answering 401 without a key; export:workflow in its
// shapes (one line, --pretty, --separate, --id, --backup), the 22 top-level keys, the five lines one edit
// changes; files reduced to seven keys imported and run; import into a second instance keeping the same
// ids and updating on a second import; one workflow file sending dev's key on dev and prod's key on prod
// through a credential with the same id; a missing credential ("No active execution found"); $vars being
// undefined without a licence; imported workflows arriving unpublished and publish:workflow's own notice;
// list:workflow and its notice line; `n8n audit` (JSON, exit 0, three reports, ten node locations);
// export:credentials --backup; `n8n execute --rawOutput` (exit codes 0, 1, 1; six notice lines before the
// JSON; runData); pinned data NOT being used from the command line; import and run times on a new folder.
// NOT RUN, and each lesson says so: ANY call to the public API with a key (what the lessons say about its
// endpoints was read from the specification file; week 23 called the API with a throw-away key), n8n's own
// source-control/environments feature, variables on a licensed instance, the n8n node managing n8n, these
// scripts on a schedule or inside a CI service (the CI file is a sketch), two servers on two machines, a
// real roll-back in production, n8n's evaluation feature. The script shapes, the normaliser, the preflight,
// the ordering, the audit baseline, the keep rule, the static check rules and the project's promotion gate
// are this week's DESIGN, tried in the drills and on a real n8n with fixed cases, and stated as such.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('متقدم', 'Advanced'),
  title: B('n8n API وإدارة الـ Workflows بالكود', 'The n8n API and managing workflows in code'),
  goal: B('تدير n8n كما يُدار أي نظام: تقرأ عقد الـ API من نسختك، وتحفظ الـ Workflows ملفات نظيفة في Git بمراجعة، وتنقلها بين البيئات بفحص وترتيب وطريق عودة، وتكتب سكربتات تقرأ قبل أن تكتب، وتختبر آلياً قبل كل نقل.',
    'Manage n8n as any system is managed: read the API’s contract from your instance, keep the workflows as clean files in Git with review, promote them between environments with a check, an order and a road back, write scripts that read before they write, and test automatically before every promotion.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w38/' + d)]; return require('./w38/' + d); })
};
