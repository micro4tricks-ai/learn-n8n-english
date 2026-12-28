// n8n week 38, day 6 — the week's review, the project "the promotion gate", and the 42-question test.
// The project calls no API and imports nothing: the cleaned workflow files, what a script read from the
// target instance, and the test results arrive in the request, so that the decision "may these files be
// promoted, and in which order?" can be tested on a real n8n with fixed cases. It joins the week: the
// clean file (Monday), the preflight and the order (Tuesday), the static rules and the tests (Thursday).
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { files, target, tests, environment } = $json.body;

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// ---- a gate that cannot read the request promotes nothing ----
if (!Array.isArray(files) || files.length === 0 || !object(target)) throw new Error('Invalid input');

return { json: { files, target, tests: object(tests) ? tests : {}, environment } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply, and nothing is promoted
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const LINT = String.raw`const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// a clean file holds the workflow and nothing of one instance or one save (Monday)
const ALLOWED = ['id', 'name', 'active', 'nodes', 'connections', 'settings', 'tags'];
const looksSecret = text => /Bearer [A-Za-z0-9._-]{8,}/.test(text) || /api_?key=[^{\s&]/i.test(text);
const hasSecret = value => typeof value === 'string' ? looksSecret(value)
  : value !== null && typeof value === 'object' ? Object.values(value).some(hasSecret)
  : false;

const problems = [];
const files = [];
const seen = new Set();

$json.files.forEach((file, index) => {
  if (!object(file) || typeof file.id !== 'string' || file.id === '' || !Array.isArray(file.nodes)) { problems.push('unreadable: ' + index); return; }
  if (seen.has(file.id)) { problems.push('duplicate: ' + file.id); return; }
  seen.add(file.id);
  files.push(file);

  if (object(file.pinData) && Object.keys(file.pinData).length > 0) problems.push('pinned: ' + file.id);
  if (Object.keys(file).some(key => !ALLOWED.includes(key))) problems.push('not_clean: ' + file.id);
  for (const node of file.nodes) {
    if (hasSecret(node.parameters)) problems.push('secret: ' + file.id + '/' + node.name);
  }
});

return { json: { ...$json, files, problems } };`;
const TESTS = String.raw`const { files, tests } = $json;
const problems = [...$json.problems];

// exit code 0 is not enough: the test runner compared the result and wrote pass or fail (Thursday)
for (const file of files) {
  if (tests[file.id] === 'pass') continue;
  problems.push((tests[file.id] === undefined ? 'untested: ' : 'failing: ') + file.id);
}

return { json: { ...$json, problems } };`;
const PREFLIGHT = String.raw`const { files, target } = $json;

const has = (list, value) => Array.isArray(list) && list.includes(value);
const here = files.map(file => file.id);
const missing = [];
const add = value => { if (!missing.includes(value)) missing.push(value); };
const calls = {};

for (const file of files) {
  calls[file.id] = [];
  for (const node of file.nodes) {
    // the file names a credential by its id: that id must exist on the target
    const credentials = node.credentials && typeof node.credentials === 'object' ? node.credentials : {};
    for (const reference of Object.values(credentials)) {
      if (reference && !has(target.credentialIds, reference.id)) add('credential: ' + reference.id + ' (' + reference.name + ')');
    }
    // n8n's own nodes are everywhere; anything else must be installed there
    const type = String(node.type);
    if (!type.startsWith('n8n-nodes-base.') && !type.startsWith('@n8n/') && !has(target.nodeTypes, type)) add('node: ' + type);
    // a sub-workflow: in this promotion (then it goes first), or already on the target
    const called = node.parameters && node.parameters.workflowId;
    const id = called && typeof called === 'object' ? called.value : called;
    if (typeof id !== 'string' || id === '' || id === file.id) continue;
    if (here.includes(id)) { if (!calls[file.id].includes(id)) calls[file.id].push(id); }
    else if (!has(target.workflowIds, id)) add('workflow: ' + id);
  }
}

return { json: { ...$json, missing, calls } };`;
const ORDER = String.raw`const { files, calls } = $json;
const problems = [...$json.problems];

// what is called is imported before what calls it; among those ready, the smallest id first
const order = [];
let rest = files.map(file => file.id);
while (rest.length > 0) {
  const ready = rest.filter(id => calls[id].every(called => order.includes(called))).sort();
  if (ready.length === 0) break;
  order.push(ready[0]);
  rest = rest.filter(id => id !== ready[0]);
}
if (rest.length > 0) problems.push('cycle: ' + rest.sort().join(', '));

return { json: { ...$json, problems, order } };`;
const DECIDE = String.raw`const { environment, problems, missing } = $json;

// one decision. Whatever is not named here is blocked by the Switch's fallback.
let route = 'blocked';
if (environment === 'staging' || environment === 'prod') {
  if (problems.length > 0) route = 'fix';
  else if (missing.length > 0) route = 'prepare';
  else route = 'promote';
}

return { json: { ...$json, route } };`;
const PROMOTE = String.raw`// import in this order; importing does not publish: publishing and the smoke test come after
return { json: { status: 'promote', environment: $json.environment, order: $json.order } };`;
const FIX = String.raw`// back to the author: the files or their tests are not ready
return { json: { status: 'fix', problems: $json.problems } };`;
const PREPARE = String.raw`// the files are sound; the target lacks what they point at. Prepare the target, then ask again.
return { json: { status: 'prepare', missing: $json.missing } };`;
const BLOCKED = String.raw`// the fallback output: an environment this gate does not know. Nothing is promoted, the owner is alerted.
return { json: { status: 'blocked', why: 'environment', alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Lint', code: LINT },
  { name: 'Tests', code: TESTS },
  { name: 'Preflight', code: PREFLIGHT },
  { name: 'Order', code: ORDER },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('promote'), rule('fix'), rule('prepare')],
    outs: [[{ name: 'Promote', code: PROMOTE }], [{ name: 'Fix', code: FIX }], [{ name: 'Prepare', code: PREPARE }]],
    fallback: [{ name: 'Blocked', code: BLOCKED }] }
];
const T_ID = 'w38totals0000001';
const O_ID = 'w38orders0000006';
const S_ID = 'w38ship000000007';
const file = (id, name, nodes) => ({ id, name, active: false, nodes, connections: {}, settings: {}, tags: [] });
const TOTALS = file(T_ID, 'Order totals', [
  { name: 'Start', type: 'n8n-nodes-base.manualTrigger', parameters: {} },
  { name: 'Compute total', type: 'n8n-nodes-base.code', parameters: { jsCode: 'return [{ json: { total: 180 } }];' } }
]);
const CALL = { name: 'Fetch order', type: 'n8n-nodes-base.httpRequest', parameters: { url: 'http://127.0.0.1:5701/orders/4471' }, credentials: { httpHeaderAuth: { id: 'devHeaderCred0038', name: 'Shop header' } } };
const SUB = { name: 'Totals', type: 'n8n-nodes-base.executeWorkflow', parameters: { workflowId: { __rl: true, value: T_ID, mode: 'id' } } };
const ORDERS = file(O_ID, 'Orders in', [{ name: 'Order in', type: 'n8n-nodes-base.webhook', parameters: { path: 'orders' } }, CALL, SUB]);
const SHIP = file(S_ID, 'Ship orders', [
  { name: 'Start', type: 'n8n-nodes-base.manualTrigger', parameters: {} },
  { name: 'Shop', type: 'CUSTOM.shopOrders', parameters: { resource: 'order' } }
]);
const ALL = [TOTALS, ORDERS, SHIP];
const TARGET = { credentialIds: ['devHeaderCred0038'], nodeTypes: ['CUSTOM.shopOrders'], workflowIds: [] };
const PASS = { [T_ID]: 'pass', [O_ID]: 'pass', [S_ID]: 'pass' };
const body = (files, change) => Object.assign({ files, target: TARGET, tests: PASS, environment: 'staging' }, change || {});
const withNodes = (base, nodes) => Object.assign({}, base, { nodes });
const LEAK = withNodes(ORDERS, [ORDERS.nodes[0], Object.assign({}, CALL, { parameters: { url: CALL.parameters.url, headerParameters: { parameters: [{ name: 'Authorization', value: 'Bearer eyJhbGciOiJIUzI1NiJ9.abc' }] } } }), SUB]);
const LOOP_A = file('loopa', 'A', [{ name: 'Call B', type: 'n8n-nodes-base.executeWorkflow', parameters: { workflowId: 'loopb' } }]);
const LOOP_B = file('loopb', 'B', [{ name: 'Call A', type: 'n8n-nodes-base.executeWorkflow', parameters: { workflowId: { value: 'loopa' } } }]);
const FIRST = body([ORDERS]);
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const BLOCKED_REPLY = { status: 'blocked', why: 'environment', alert: true };
const CASES = [
  [body(ALL), { status: 'promote', environment: 'staging', order: [S_ID, T_ID, O_ID] }],
  [body(ALL, { environment: 'prod' }), { status: 'promote', environment: 'prod', order: [S_ID, T_ID, O_ID] }],
  [FIRST, { status: 'prepare', missing: ['workflow: ' + T_ID] }],
  [body([ORDERS], { target: Object.assign({}, TARGET, { workflowIds: [T_ID] }) }), { status: 'promote', environment: 'staging', order: [O_ID] }],
  [body(ALL, { target: Object.assign({}, TARGET, { credentialIds: [] }) }), { status: 'prepare', missing: ['credential: devHeaderCred0038 (Shop header)'] }],
  [body(ALL, { target: Object.assign({}, TARGET, { nodeTypes: [] }) }), { status: 'prepare', missing: ['node: CUSTOM.shopOrders'] }],
  [body(ALL, { target: {} }), { status: 'prepare', missing: ['credential: devHeaderCred0038 (Shop header)', 'node: CUSTOM.shopOrders'] }],
  [body([TOTALS, LEAK, SHIP]), { status: 'fix', problems: ['secret: ' + O_ID + '/Fetch order'] }],
  [body([Object.assign({}, TOTALS, { versionId: 'da3395ea-0000', shared: [{ role: 'workflow:owner' }] }), ORDERS, SHIP]), { status: 'fix', problems: ['not_clean: ' + T_ID] }],
  [body([TOTALS, ORDERS, Object.assign({}, SHIP, { pinData: { Shop: [{ json: { customer: 'a real name' } }] } })]), { status: 'fix', problems: ['pinned: ' + S_ID, 'not_clean: ' + S_ID] }],
  [body(ALL, { tests: Object.assign({}, PASS, { [T_ID]: 'fail' }) }), { status: 'fix', problems: ['failing: ' + T_ID] }],
  [body(ALL, { tests: undefined }), { status: 'fix', problems: ['untested: ' + T_ID, 'untested: ' + O_ID, 'untested: ' + S_ID] }],
  [body([TOTALS, ORDERS, TOTALS]), { status: 'fix', problems: ['duplicate: ' + T_ID] }],
  [body([TOTALS, 'w38orders0000006.json']), { status: 'fix', problems: ['unreadable: 1'] }],
  [body([LOOP_A, LOOP_B], { tests: { loopa: 'pass', loopb: 'pass' } }), { status: 'fix', problems: ['cycle: loopa, loopb'] }],
  [body([TOTALS, LEAK, SHIP], { target: {} }), { status: 'fix', problems: ['secret: ' + O_ID + '/Fetch order'] }],
  [body(ALL, { environment: 'dev' }), BLOCKED_REPLY],
  [body(ALL, { environment: undefined }), BLOCKED_REPLY],
  [{ files: [], target: TARGET, tests: PASS, environment: 'staging' }, INVALID_REPLY],
  [{ files: ALL, environment: 'prod' }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع إدارة n8n بالكود، وتبني «بوابة النقل»: فحص يقرر هل تُنقل هذه الملفات إلى بيئة، وبأي ترتيب. ثم تختبر نفسك. الأسبوع 39 يُفتح عند 70% أو أكثر.',
    'Review the week of managing n8n in code, and build “the promotion gate”: a check deciding whether these files are promoted to an environment, and in which order. Then test yourself. Week 39 opens at 70% or more.'),
  review: [
    B('الأحد: الـ API عقد تقرؤه من نسختك: `/api/v1/openapi.yml`، 837 كيلوبايت، بلا مفتاح. وبلا مفتاح الطلب نفسه: 401 وجسم JSON سليم. والسكربت يقرأ كل شيء، ثم يقارن، ثم يطبع خطة، ولا يكتب إلا بـ`--apply`. وما ليس في خطته يُبلَّغ ولا يُحذف. وسطر الأوامر على الخادم بلا مفتاح، والـ API من أي مكان والتغيير فوري. ولم ننشئ مفتاحاً: وقلنا ذلك.', 'Sunday: the API is a contract you read from your instance: `/api/v1/openapi.yml`, 837 kilobytes, with no key. With no key the request itself: 401 and a sound JSON body. The script reads everything, then compares, then prints a plan, writing only with `--apply`. What is not in its plan is reported, not deleted. The command line is on the server with no key, the API from anywhere with an immediate change. We created no key: saying so.'),
    B('الاثنين: ملف التصدير 22 مفتاحاً من ثلاثة أنواع: الـ Workflow، وحفظة واحدة، وهذه النسخة. وبـ`--pretty`: 109 أسطر بدل سطر. وتعديل واحد غيّر خمسة أسطر: اثنان منها يتغيران مع كل حفظ. والمنظِّف يزيل ما ليس الـ Workflow، ولا يلمس العقد. والاعتماد في الملف معرّف واسم فقط، والبيانات المثبّتة كلها فيه. والملفات النظيفة استُوردت وعملت.', 'Monday: the export file is 22 keys of three kinds: the workflow, one save, and this instance. With `--pretty`: 109 lines where one was. One edit changed five lines: two of them changing with every save. The normaliser removes what is not the workflow, not touching the nodes. The credential in the file is an identifier and a name only, the pinned data all being in it. The clean files imported and ran.'),
    B('الثلاثاء: الملف واحد في كل البيئات، وبالمعرّف نفسه: والاستيراد الثاني يحدّث. وما يختلف يعيش خارجه: اعتماد بالمعرّف نفسه وقيمة كل بيئة: `dev-key-38` و`prod-key-38` من ملف واحد. و`$vars` عاد undefined بلا ترخيص. واستيراد ناجح باعتماد ناقص: «No active execution found». فالفحص المسبق أولاً. والاستيراد لا ينشر. والعودة استيراد الوسم السابق.', 'Tuesday: the file is one in every environment, with the same identifier: the second importing updating. What differs lives outside it: a credential with the same identifier and each environment’s value: `dev-key-38` and `prod-key-38` from one file. `$vars` came back undefined with no licence. A successful importing with a lacking credential: “No active execution found”. So the preflight first. Importing does not publish. Going back is importing the previous tag.'),
    B('الأربعاء: سكربت الإدارة يقرأ، ويقرر بدالة صافية، ويبلّغ برمز خروج. و`list:workflow` طبع إشعاراً قبل السطور: فخذ الشكل الذي تنتظره. و`n8n audit` JSON ورمزه صفر حتى حين يجد: عشرة مواقع على خمسة Workflows. فخط أساس، ويُبلَّغ الجديد فقط. و`--backup` ملف لكل Workflow. والنسخة تُفحص قبل أن يُحذف القديم، وآخر نسخة سليمة لا تُحذف.', 'Wednesday: the admin script reads, decides with a pure function, and reports with an exit code. `list:workflow` printed a notice before the lines: so take the shape you await. `n8n audit` is JSON, its code being zero even when it finds: ten locations on five workflows. So a baseline, the new only being reported. `--backup` is a file for each workflow. The copy is checked before the old is deleted, the last sound copy not being deleted.'),
    B('الخميس: سلّم من ثلاث درجات: فحص الملفات بلا n8n، ثم `n8n execute` على نسخة مؤقتة (استيراد 14 ثانية، وتشغيل 12 إلى 16، والتنفيذ نفسه 2.5)، ثم حالات على نسخة تعمل. والرمز 1 للخطأ وللمعرّف المفقود معاً، والصفر لا يعني نتيجة صحيحة: فتُقرأ `runData`. وقبل JSON ستة أسطر إشعارات. والبيانات المثبّتة لا تُستعمل في سطر الأوامر. ولم نشغّل CI: وقلنا ذلك.', 'Thursday: a ladder of three rungs: checking the files with no n8n, then `n8n execute` on a throw-away instance (importing 14 seconds, a run 12 to 16, the execution itself 2.5), then cases on a running instance. Code 1 for the error and the lacking identifier alike, zero not meaning a right outcome: so `runData` is read. Before the JSON six notice lines. Pinned data is not used on the command line. We did not run CI: saying so.'),
    B('خيط الأسبوع: n8n يُدار كما يُدار أي نظام: حالته ملفات في Git، وكل تغيير يُراجَع ويُفحص قبل أن يصل، وما يتكرر سكربت يقرأ قبل أن يكتب. والمحرر للبناء في التطوير، لا للتعديل في الإنتاج. وكل ما قسناه بسطر الأوامر على نسخ معزولة بلا حساب ولا مفتاح: وما يحتاج مفتاحاً أو ترخيصاً قلناه من الوثائق.', 'The week’s thread: n8n is managed as any system is: its state being files in Git, every change reviewed and checked before arriving, what repeats being a script reading before writing. The editor is for building in development, not for editing in production. Everything we measured was with the command line on isolated instances with no account and no key: what needs a key or a licence we said from the docs.')
  ],
  project: B('مشروع الأسبوع: «بوابة النقل». قسنا أن الاستيراد ينجح والـ Workflow لا يعمل: فالسؤال «هل تُنقل؟» يُجاب **قبل** أن يُستورد شيء. **تنبيه:** المشروع لا يستدعي API ولا يستورد: ما قرأته السكربتات يصل في الطلب: `files` (ملفات Workflows نظيفة)، و`target` (ما في الهدف: `credentialIds` و`nodeTypes` و`workflowIds`)، و`tests` (معرّف الـ Workflow إلى `pass` أو `fail`)، و`environment`. **Webhook** (POST، المسار `promote-gate`). ثم: **Guard**، ومخرج خطئه إلى **Invalid**. **Lint**: ملف غير مقروء، أو معرّف متكرر، أو بيانات مثبّتة، أو مفتاح ليس من مفاتيح الملف النظيف، أو سر في حقل. **Tests**: كل ملف له `pass`. **Preflight**: ما يشير إليه الملف وليس في الهدف: اعتماد، أو نوع عقدة، أو Workflow فرعي ليس في هذا النقل. **Order**: المُستدعى قبل المستدعي، والحلقة مشكلة. **Decide** يسمّي الطريق: `fix` (مشكلة في الملفات أو اختباراتها)، أو `prepare` (الهدف ينقصه شيء)، أو `promote`. **Route** (Switch) بثلاث قواعد، ومخرجه الاحتياطي إلى **Blocked**: بيئة لا تعرفها البوابة لا يُنقل إليها.',
    'The week project: “The promotion gate”. We measured importing passing while the workflow does not work: so the question “are they promoted?” is answered **before** a thing is imported. **Mind:** the project calls no API, importing nothing: what the scripts read arrives in the request: `files` (clean workflow files), `target` (what is in the target: `credentialIds`, `nodeTypes` and `workflowIds`), `tests` (the workflow’s identifier to `pass` or `fail`), and `environment`. A **Webhook** (POST, path `promote-gate`). Then: **Guard**, its error output going to **Invalid**. **Lint**: a file not readable, or a repeated identifier, or pinned data, or a key not among the clean file’s keys, or a secret in a field. **Tests**: every file having `pass`. **Preflight**: what the file points at, not being in the target: a credential, or a node type, or a sub-workflow not in this promotion. **Order**: the called before the caller, a loop being a problem. **Decide** names the road: `fix` (a problem in the files or their tests), `prepare` (the target lacking a thing), or `promote`. **Route** (a Switch) has three rules, its fallback output going to **Blocked**: an environment the gate does not know is not promoted to.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الإحدى والعشرين.', 'The “Check every case” button below passes all twenty-one cases.'),
    B('الملفات الثلاثة إلى هدف جاهز: `promote`، و`order` يضع `w38totals0000001` قبل `w38orders0000006` الذي يستدعيه.', 'The three files to a ready target: `promote`, `order` putting `w38totals0000001` before `w38orders0000006` which calls it.'),
    B('ملف الطلبات وحده، والـ Workflow الفرعي ليس في الهدف: `prepare` و`workflow:` ثم المعرّف. وإن كان في الهدف، أو في النقل نفسه: يمر.', 'The orders file alone, the sub-workflow not being in the target: `prepare`, and `workflow:`, then the identifier. When it is in the target, or in the same promotion: it passes.'),
    B('الهدف بلا الاعتماد أو بلا العقدة المخصصة: `prepare`، كل واحد باسمه. ما قسناه يعطي «No active execution found» يُقال هنا بالاسم.', 'The target with no credential or with no custom node: `prepare`, each by its name. What we measured giving “No active execution found” is said here by name.'),
    B('ملف فيه `versionId` و`shared`: `not_clean`. وملف فيه بيانات مثبّتة: `pinned`. وترويسة `Bearer` مكتوبة: `secret` باسم الملف والعقدة.', 'A file holding `versionId` and `shared`: `not_clean`. A file holding pinned data: `pinned`. A written `Bearer` header: `secret` with the file’s and the node’s name.'),
    B('اختبار فاشل، أو ملف بلا اختبار: `fix`. والبوابة لا تنقل ما لم يُختبر.', 'A failing test, or a file with no test: `fix`. The gate does not promote what was not tested.'),
    B('مشكلة في الملف **و**نقص في الهدف معاً: `fix` أولاً. والبيئة `dev` أو الغائبة: `blocked` و`alert`.', 'A problem in the file **and** a lack in the target together: `fix` first. The environment `dev` or absent: `blocked` and `alert`.'),
    B('في مجلد `w38`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/promote-gate.cases.json`، والسكربتات (`normalise.js` و`preflight.js` و`promote.js` و`inventory.js` و`audit-diff.js` و`backup.js` و`lint-workflows.js` و`run-tests.js`)، و`PROMOTE.md` و`ADMIN.md` و`TESTS.md` بما قسته أنت، ولا مفتاح في أي ملف، وكله في Git بوسم.', 'In the folder `w38`: the workflow exported and clean, its cases in `tests/promote-gate.cases.json`, the scripts (`normalise.js`, `preflight.js`, `promote.js`, `inventory.js`, `audit-diff.js`, `backup.js`, `lint-workflows.js` and `run-tests.js`), `PROMOTE.md`, `ADMIN.md` and `TESTS.md` holding what you measured yourself, no key in any file, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (ملف الطلبات وحده: يستدعي Workflow فرعياً ليس في الهدف)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/promote-gate -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: لا يُنقل، والهدف يُجهَّز أولاً\n{"status":"prepare","missing":["workflow: w38totals0000001"]}\n\n# ثم أضف "w38totals0000001" إلى "workflowIds" في "target" وأرسل ثانية\n{"status":"promote","environment":"staging","order":["w38orders0000006"]}',
    '# the file body.json (the orders file alone: it calls a sub-workflow that is not on the target)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/promote-gate -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: it is not promoted, the target is prepared first\n{"status":"prepare","missing":["workflow: w38totals0000001"]}\n\n# then add "w38totals0000001" to "workflowIds" in "target" and send again\n{"status":"promote","environment":"staging","order":["w38orders0000006"]}'),
  pitfalls: [
    B('`target` يُكتب باليد مرة ولا يُحدَّث: البوابة تقول `promote` لاعتماد حُذف من الهدف الشهر الماضي. ما في الهدف يُقرأ من الهدف، في كل نقل.', '`target` is written by hand once, not being updated: the gate saying `promote` for a credential deleted from the target last month. What is in the target is read from the target, at every promotion.'),
    B('`tests` يُملأ من رمز الخروج فقط: Workflow يحسب رقماً خاطئاً وينتهي بصفر يدخل `pass`.', '`tests` is filled from the exit code only: a workflow computing a wrong number, ending with zero, enters as `pass`.'),
    B('`prepare` يُحل بتصدير الاعتماد من التطوير واستيراده في الإنتاج: المعرّف صحيح، والقيمة مفتاح التجربة.', '`prepare` is solved by exporting the credential from development, importing it into production: the identifier being right, the value being the test key.'),
    B('الترتيب يُهمل لأن «الاستيراد دفعة واحدة»: ثم يُنشر المستدعي قبل أن يُنشر الفرعي.', 'The order is neglected as “importing is in one go”: then the caller is published before the sub-workflow is published.'),
    B('`promote` يُعدّ نهاية النقل: هو إذن بالاستيراد. والنشر والاختبار الدخاني وسطر السجل بعده.', '`promote` counted as the promotion’s end: it is a permission to import. Publishing, the smoke test and the log line coming after it.'),
    B('المخرج الاحتياطي موصول بـ `Promote`: طلب بلا `environment` يُنقل «إلى مكان ما».', 'The fallback output joined to `Promote`: a request with no `environment` is promoted “to some place”.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `promote-gate`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Lint`، ثم **Code** `Tests`، ثم **Code** `Preflight`، ثم **Code** `Order`، ثم **Code** `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `promote`، يساوي `fix`، يساوي `prepare`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Promote`، **Code** `Fix`، **Code** `Prepare`. والمخرج الاحتياطي: **Code** `Blocked`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `promote-gate`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Lint`, then a **Code** node `Tests`, then a **Code** node `Preflight`, then a **Code** node `Order`, then a **Code** node `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `promote`, equals `fix`, equals `prepare`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Promote`, a **Code** node `Fix`, a **Code** node `Prepare`. The fallback output: a **Code** node `Blocked`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nLint (Code; the regular output of Guard):\n\n' + LINT + '\n\n\nTests (Code; after Lint):\n\n' + TESTS + '\n\n\nPreflight (Code; after Tests):\n\n' + PREFLIGHT + '\n\n\nOrder (Code; after Preflight):\n\n' + ORDER + '\n\n\nDecide (Code; after Order):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals promote · equals fix · equals prepare; Options → Fallback Output = Extra Output\n\n\nPromote (Code; output 1):\n\n' + PROMOTE + '\n\n\nFix (Code; output 2):\n\n' + FIX + '\n\n\nPrepare (Code; output 3):\n\n' + PREPARE + '\n\n\nBlocked (Code; the fallback output):\n\n' + BLOCKED,
  check: { id: 'w38proj', path: 'promote-gate', t: B('بوابة النقل', 'The promotion gate'), sol: SOL, cases: CASES },
  test: [
    T(B('طلبنا `/api/v1/workflows` بلا مفتاح، فجاء 401 وجسم JSON. اكتب بالإنجليزية قيمة `message` فيه.', 'We requested `/api/v1/workflows` with no key, 401 coming with a JSON body. Type in English the `message` value in it.'),
      ['Unauthorized'], B('`{"message":"Unauthorized"}`: جسم سليم مع رمز فشل. فالسكربت يفحص الرمز، لا شكل الجسم.', '`{"message":"Unauthorized"}`: a sound body with a failing code. So the script checks the code, not the body’s shape.')),
    T(B('كم مفتاحاً في المستوى الأعلى من ملف التصدير كما قسناه؟ (رقم فقط)', 'How many keys are at the top level of the export file as we measured it? (A number only.)'),
      ['22'], B('22: سبعة منها الـ Workflow نفسه، والباقي حفظة واحدة أو هذه النسخة.', '22: seven of them being the workflow itself, the rest being one save or this instance.')),
    T(B('الملف نفسه، بعد استيراد اعتماد بالمعرّف نفسه في prod. اكتب قيمة `x-api-key` التي سجّلها خادمنا من prod.', 'The same file, after importing a credential with the same identifier into prod. Type the `x-api-key` value our server logged from prod.'),
      ['prod-key-38'], B('`prod-key-38`: والملف لم يتغيّر فيه حرف. القيمة تعيش في البيئة.', '`prod-key-38`: not a character changing in the file. The value lives in the environment.'), { cs: 1 }),
    T(B('كم موقعاً كان في قسم «Official risky nodes» من تدقيق نسختنا ذات الخمسة Workflows؟ (رقم فقط)', 'How many locations were in the section “Official risky nodes” of the audit of our instance of five workflows? (A number only.)'),
      ['10'], B('10: كل عقدة Code. ومئات في نسخة حقيقية: لذلك خط الأساس.', '10: every Code node. Hundreds on a real instance: hence the baseline.')),
    T(B('كم سطر إشعار طبعه `n8n execute --rawOutput` عندنا قبل كائن JSON؟ (رقم فقط)', 'How many notice lines did `n8n execute --rawOutput` print with us before the JSON object? (A number only.)'),
      ['6'], B('6: فابدأ القراءة من أول سطر يبدأ بـ`{`، ولا تعتمد على العدد.', '6: so start reading from the first line beginning with `{`, not relying on the count.')),
    T(B('اكتب بالإنجليزية قيمة `status` في نتيجة Workflow الإجماليات الذي نجح.', 'Type in English the `status` value in the outcome of the totals workflow that passed.'),
      ['success'], B('`success` و`finished` يساوي true. ثم تُقارن عناصر العقدة: النجاح لا يعني نتيجة صحيحة.', '`success`, with `finished` equal to true. Then the node’s items are compared: passing does not mean a right outcome.')),
    T(B('في بوابة النقل: الملفات سليمة ومختبرة، والهدف ليس فيه الاعتماد. اكتب قيمة `status` في الرد.', 'In the promotion gate: the files being sound and tested, the target not holding the credential. Type the `status` value in the reply.'),
      ['prepare'], B('`prepare`: الملفات لا تعود إلى كاتبها: الهدف هو ما يُجهَّز، ثم يُسأل ثانية.', '`prepare`: the files not going back to their author: the target being what is prepared, then asking again.'), { cs: 1 }),
    O(B('رتّب طريق تعديل من المحرر إلى الإنتاج.', 'Put an edit’s road from the editor to production in order.'),
      [B('تصدير منسَّق وتنظيف', 'A pretty export and normalising'), B('طلب دمج: فحص الملفات والاختبارات ومراجعة', 'A pull request: the file checks, the tests and a review'), B('فحص مسبق على الهدف', 'A preflight on the target'), B('استيراد بالترتيب', 'Importing in order'), B('نشر صريح ثم اختبار دخاني', 'An explicit publishing, then a smoke test')],
      B('كل خطوة تمسك ما لا تمسكه التي بعدها بثمن أقل.', 'Each step catching, at a lower price, what the one after it does not catch.')),
    O(B('رتّب ما يفعله سكربت الجرد.', 'Put in order what the inventory script does.'),
      [B('يقرأ الملفات ومخرج `list:workflow`', 'It reads the files and the output of `list:workflow`'), B('يأخذ السطور التي لها الشكل المنتظر', 'It takes the lines having the awaited shape'), B('يبني الجداول بدالة صافية', 'It builds the tables with a pure function'), B('يطبع التقرير وقسم «يحتاج نظراً»', 'It prints the report and the “needs a look” section'), B('ينتهي برمز خروج', 'It ends with an exit code')],
      B('يقرأ، ثم يقرر، ثم يبلّغ. ولا يغيّر شيئاً في النسخة.', 'It reads, then decides, then reports. Changing not a thing on the instance.')),
    O(B('رتّب عقد بوابة النقل.', 'Put the promotion gate’s nodes in order.'),
      [B('Guard: هل الطلب مقروء؟', 'Guard: is the request readable?'), B('Lint: هل الملفات نظيفة؟', 'Lint: are the files clean?'), B('Tests: هل اختُبرت؟', 'Tests: were they tested?'), B('Preflight: هل الهدف جاهز؟', 'Preflight: is the target ready?'), B('Order ثم Decide', 'Order, then Decide')],
      B('الأرخص أولاً: ملف فيه سر لا يحتاج سؤال الهدف عن شيء.', 'The cheapest first: a file holding a secret needs no asking of the target.')),
    Q(B('لماذا تقرأ ملف المواصفات من نسختك لا من شرح على الإنترنت؟', 'Why do you read the specification file from your instance, not from a tutorial on the internet?'),
      [B('يطابق الإصدار الذي تشغّله أنت', 'It matches the version you run yourself'), B('الشروح على الإنترنت محظورة في الشركات كلها', 'Tutorials on the internet are banned in every company'), B('الملف أقصر من أي شرح', 'The file is shorter than any tutorial'), B('الملف يحتوي مفتاح الـ API', 'The file holds the API key')],
      B('النسخة تخدم عقدها بنفسها: 837 كيلوبايت، بلا مفتاح. وما فيه هو ما تقبله.', 'The instance serves its contract itself: 837 kilobytes, with no key. What is in it being what it accepts.')),
    Q(B('سكربت مزامنة يستعمل `POST /workflows` لWorkflow موجود، كل ليلة. ماذا يحدث حسب المواصفات؟', 'A sync script uses `POST /workflows` for a workflow that exists, every night. What happens according to the specification?'),
      [B('نسخة جديدة كل ليلة', 'A new copy every night'), B('يُحدَّث الـ Workflow الموجود في مكانه دون أي نسخة', 'The existing workflow is updated in place with no copy at all'), B('يُحذف الـ Workflow', 'The workflow is deleted'), B('يُنشر الـ Workflow', 'The workflow is published')],
      B('الإنشاء ينشئ دائماً. التحديث بالمعرّف `PUT`: وتشغيله مرتين يعطي النتيجة نفسها.', 'Creating always creates. Updating by the identifier is `PUT`: running it twice giving the same outcome.')),
    Q(B('مفتاح خاطئ ولا مفتاح. ما الفرق في الرد كما قسناه؟', 'A wrong key and no key. What is the gap in the reply as we measured it?'),
      [B('لا فرق: 401 والجسم نفسه', 'No gap: 401 and the same body'), B('الخاطئ يعيد 403 مع اسم صاحب المفتاح الصحيح', 'The wrong one returns 403 with the right key’s owner’s name'), B('بلا مفتاح يعيد 200', 'With no key it returns 200'), B('الخاطئ يعيد قائمة فارغة', 'The wrong one returns an empty list')],
      B('الخادم لا يقول للسائل أي الاثنين. و401 لا يُعاد: الطلب نفسه يفشل بالطريقة نفسها.', 'The server does not tell the asker which of the two. 401 is not retried: the same request failing the same way.')),
    Q(B('Workflow يرسل رسائل خاطئة الآن، والنسخة تعمل. بماذا توقفه؟', 'A workflow is sending wrong messages now, the instance running. With what do you stop it?'),
      [B('بالـ API: التغيير فوري', 'With the API: the change being immediate'), B('بسطر الأوامر، ثم تنتظر إعادة التشغيل القادمة يوم الأحد', 'With the command line, then waiting for the next restart on Sunday'), B('بحذف قاعدة البيانات', 'By deleting the database'), B('بتصدير الملف', 'By exporting the file')],
      B('سطر الأوامر قال: «Changes will not take effect if n8n is running». والـ API يكلم النسخة وهي تعمل.', 'The command line said: “Changes will not take effect if n8n is running”. The API talks to the instance while it runs.')),
    Q(B('طلب السكربت عاد بـ 503. ماذا يفعل؟', 'The script’s request came back with 503. What does it do?'),
      [B('ينتظر انتظاراً يتضاعف وله سقف، ثم يعيد', 'It waits a doubling wait with a cap, then retries'), B('يعيد فوراً وبلا توقف إلى أن ينجح الطلب', 'It retries at once with no pause until the request passes'), B('يعدّه نجاحاً', 'It counts it as passing'), B('يحذف ما كتبه', 'It deletes what it wrote')],
      B('5xx و429 وانقطاع الشبكة تستحق الإعادة. و400 و401 و403 و404 لا: تفشل بالطريقة نفسها.', '5xx, 429 and a network cut deserve retrying. 400, 401, 403 and 404 do not: failing the same way.')),
    Q(B('لماذا `--pretty` في تصدير يدخل Git؟', 'Why `--pretty` in an export entering Git?'),
      [B('مفتاح في كل سطر: فرق يُقرأ', 'A key on each line: a diff that is read'), B('الملف غير المنسَّق لا يقبله أمر الاستيراد أبداً', 'The file not pretty is never accepted by the import command'), B('الملف يصير أصغر', 'The file becomes smaller'), B('يُشفَّر الملف', 'The file gets encrypted')],
      B('بلا `--pretty` الملف سطر واحد: فكل تعديل «تغيّر الملف كله»، ولا مراجعة.', 'With no `--pretty` the file is one line: so every edit is “the whole file changed”, with no review.')),
    Q(B('`n8n export:workflow --id=… --output=file.json`. ماذا في الملف؟', '`n8n export:workflow --id=… --output=file.json`. What is in the file?'),
      [B('قائمة فيها Workflow واحد', 'A list holding one workflow'), B('كائن واحد، كما يكتبه `--separate` تماماً', 'One object, exactly as `--separate` writes it'), B('نص YAML', 'A YAML text'), B('معرّف الـ Workflow فقط', 'The workflow’s identifier only')],
      B('قسناه: قائمة. و`--separate` يكتب كائناً لكل ملف. فالسكربت يعرف أي الشكلين يقرأ.', 'We measured it: a list. `--separate` writes an object for each file. So the script knows which of the two shapes it reads.')),
    Q(B('أي مفتاح في ملف التصدير يخص «هذه النسخة» وحدها؟', 'Which key in the export file concerns “this instance” alone?'),
      [B('`shared`', '`shared`'), B('`nodes`', '`nodes`'), B('`connections`', '`connections`'), B('`settings`', '`settings`')],
      B('`shared` فيه مشروع هذه النسخة ومالكه. والنسخة الأخرى تصنعه لنفسها عند الاستيراد.', '`shared` holds this instance’s project and its owner. The other instance makes it for itself on importing.')),
    Q(B('صدّرنا مرتين ولم يتغيّر شيء بينهما. ماذا عن الملفات؟', 'We exported twice, not a thing changing between them. What about the files?'),
      [B('متطابقة', 'Identical'), B('تختلف في `versionId` مع كل تصدير حتى بلا حفظ', 'Differing in `versionId` with every export even with no save'), B('تختلف في الترتيب', 'Differing in the order'), B('الثاني فارغ', 'The second is empty')],
      B('التصدير لا يغيّر شيئاً. الحفظ هو ما يغيّر `versionId` و`versionCounter`.', 'Exporting changes not a thing. Saving is what changes `versionId` and `versionCounter`.')),
    Q(B('ما الذي لا يلمسه المنظِّف أبداً؟', 'What does the normaliser never touch?'),
      [B('العقد والتوصيلات', 'The nodes and the connections'), B('`versionId` و`versionCounter` و`updatedAt`', '`versionId`, `versionCounter` and `updatedAt`'), B('`shared`', '`shared`'), B('ترتيب المفاتيح', 'The keys’ order')],
      B('ما تراجعه هو ما سيعمل. فالمنظِّف يزيل ما حول الـ Workflow، لا ما فيه.', 'What you review is what will run. So the normaliser removes what is around the workflow, not what is in it.')),
    Q(B('طلب دمج واحد فيه تغيير منطق، وترتيب للوحة، وإعادة تسمية. ما المشكلة؟', 'One pull request holds a logic change, tidying the canvas, and renaming. What is the trouble?'),
      [B('المراجع لا يرى تغيير المنطق بين الضجيج', 'The reviewer does not see the logic change among the noise'), B('Git يرفض أكثر من نوع تغيير في طلب واحد', 'Git refuses more than one kind of change in one request'), B('الملف يكبر', 'The file grows'), B('n8n لا يستورده', 'n8n does not import it')],
      B('نوع واحد من التغيير في كل طلب: فالفرق يقول ما يقوله الوصف.', 'One kind of change in each request: so the diff says what the description says.')),
    Q(B('استوردت الملف نفسه مرتين في prod بسطر الأوامر. كم Workflow صار؟', 'You imported the same file twice into prod with the command line. How many workflows are there?'),
      [B('واحد: الثاني حدّثه', 'One: the second updated it'), B('اثنان: كل استيراد ينشئ نسخة بمعرّف جديد', 'Two: every importing creating a copy with a new identifier'), B('لا شيء: الثاني حذفه', 'None: the second deleted it'), B('ثلاثة', 'Three')],
      B('الاستيراد يحفظ المعرّف الذي في الملف. فالنقل، والعودة، استيراد.', 'Importing keeps the identifier that is in the file. So promoting, and going back, are importing.')),
    Q(B('بعد الاستيراد إلى prod وإعادة التصدير: فيمَ اختلف الملف عن ملف dev؟', 'After importing into prod and exporting again: in what did the file differ from dev’s file?'),
      [B('`versionId` و`shared` فقط', '`versionId` and `shared` only'), B('في كل عقدة: n8n يعيد كتابة الكود عند الاستيراد', 'In every node: n8n rewriting the code on importing'), B('في المعرّف', 'In the identifier'), B('في الاسم', 'In the name')],
      B('ما يصنعه n8n لكل نسخة. والـ Workflow نفسه بايتاً ببايت: ما جُرّب هو ما يعمل.', 'What n8n makes for each instance. The workflow itself being byte for byte: what was tried is what runs.')),
    Q(B('بلا `$vars`: أين يعيش عنوان الخدمة الذي يختلف بين البيئات؟', 'With no `$vars`: where does the service’s address that differs between environments live?'),
      [B('حقل في الاعتماد، أو Workflow إعدادات لا يُنقل', 'A field in the credential, or a settings workflow not promoted'), B('في عقدة HTTP، ويُعدَّل باليد بعد كل نقل', 'In the HTTP node, edited by hand after every promotion'), B('في اسم الـ Workflow', 'In the workflow’s name'), B('في رسالة الـ commit', 'In the commit message')],
      B('الاختلاف خارج الملف. وعنوان الإنتاج في عقدة يعني ملفين، أو يداً في محرر الإنتاج.', 'The difference being outside the file. Production’s address in a node meaning two files, or a hand in production’s editor.')),
    Q(B('«Successfully imported». هل يعمل الـ Workflow في الهدف؟', '“Successfully imported”. Does the workflow work in the target?'),
      [B('غير معروف بعد: قد ينقصه اعتماد أو عقدة أو Workflow فرعي', 'Not known yet: it may lack a credential, a node or a sub-workflow'), B('نعم، فالاستيراد يفحص كل اعتماد وكل نوع عقدة قبل أن ينجح', 'Yes, importing checking every credential and every node type before passing'), B('لا، أبداً', 'No, never'), B('فقط إن كان الملف غير منسَّق', 'Only when the file is not pretty')],
      B('قسناه: استيراد ناجح، ثم «No active execution found». الاستيراد لا يثبت شيئاً.', 'We measured it: a successful importing, then “No active execution found”. Importing proves not a thing.')),
    Q(B('`n8n publish:workflow` والنسخة تعمل. ماذا قال n8n؟', '`n8n publish:workflow` while the instance runs. What did n8n say?'),
      [B('أن التغيير لا يسري والنسخة تعمل', 'That the change does not take effect while the instance runs'), B('أن النشر تم وكل المشغّلات صارت تعمل فوراً', 'That publishing was done, all triggers running at once'), B('أن الأمر غير موجود', 'That the command does not exist'), B('أن الترخيص ناقص', 'That the licence is lacking')],
      B('«Changes will not take effect if n8n is running»: فإعادة تشغيل، أو النشر بالـ API.', '“Changes will not take effect if n8n is running”: so a restart, or publishing with the API.')),
    Q(B('عدت إلى الوسم السابق. ما الذي لا يعود مع الملفات؟', 'You went back to the previous tag. What does not come back with the files?'),
      [B('صفوف كُتبت ورسائل أُرسلت', 'Rows written and messages sent'), B('العقد والتوصيلات والإعدادات التي في الملف', 'The nodes, the connections and the settings that are in the file'), B('اسم الـ Workflow', 'The workflow’s name'), B('معرّف الـ Workflow', 'The workflow’s identifier')],
      B('الملفات تعيد الـ Workflow. والعالم الذي غيّره لا يعود: لذلك وسّع ثم ضيّق (الأسبوع 28).', 'The files bring the workflow back. The world it changed does not come back: hence expand then contract (week 28).')),
    Q(B('`n8n list:workflow --active=true` ولا شيء منشور. ماذا حدث؟', '`n8n list:workflow --active=true` with nothing published. What happened?'),
      [B('لا سطر Workflow، ورمز صفر', 'No workflow line, with code zero'), B('خطأ ورمز 1 ورسالة تطلب نشر Workflow أولاً', 'An error, code 1, and a message asking to publish a workflow first'), B('كل الـ Workflows', 'All the workflows'), B('توقف الأمر بلا نهاية', 'The command hung without end')],
      B('قائمة فارغة جواب سليم. والسكربت يفرّق بين «لا شيء» و«فشل» بالرمز.', 'An empty list is a sound answer. The script tells “nothing” from “failed” by the code.')),
    Q(B('أين يعمل سكربت يراقب n8n؟', 'Where does a script watching n8n run?'),
      [B('خارج n8n: مجدول النظام أو CI', 'Outside n8n: the system’s scheduler or CI'), B('داخل n8n، في Workflow مجدول على النسخة نفسها التي يراقبها', 'Inside n8n, in a scheduled workflow on the very instance it watches'), B('في متصفح المالك', 'In the owner’s browser'), B('في عقدة Code', 'In a Code node')],
      B('ما يراقب النسخة لا يعيش فيها: حين تتوقف يتوقف معها، ولا يقول أحد شيئاً.', 'What watches the instance does not live in it: when it stops it stops with it, nobody saying a thing.')),
    Q(B('ما شكل مخرج `n8n audit`؟', 'What is the shape of the output of `n8n audit`?'),
      [B('تقارير، في كل واحد أقسام، ولكل قسم مواقع', 'Reports, each holding sections, each section having locations'), B('سطر نصي واحد لكل Workflow بشكل المعرّف ثم الاسم', 'One text line for each workflow in the shape identifier then name'), B('رقم واحد', 'One number'), B('ملف مضغوط', 'A compressed file')],
      B('JSON: ثلاثة تقارير عندنا. ولكل قسم `title` و`description` و`recommendation` و`location`.', 'JSON: three reports with us. Each section having `title`, `description`, `recommendation` and `location`.')),
    Q(B('ما الذي لا تعرفه ملفات التصدير؟', 'What do the export files not know?'),
      [B('هل عمل الـ Workflow، ومتى، وكم فشل', 'Whether the workflow ran, when, and how often it failed'), B('أي اعتماد تستعمله كل عقدة وأي نوع هي', 'Which credential each node uses and which type it is'), B('أسماء العقد', 'The nodes’ names'), B('المشغّلات', 'The triggers')],
      B('الملفات لما هو، والتنفيذات لما حدث: قاعدة البيانات، أو `GET /executions`.', 'The files for what is, the executions for what happened: the database, or `GET /executions`.')),
    Q(B('ملف من `n8n export:credentials --backup`. ماذا عن بياناته؟', 'A file from `n8n export:credentials --backup`. What about its data?'),
      [B('تبقى مشفرة: بلا مفتاح التشفير لا تنفع', 'It stays encrypted: of no use without the encryption key'), B('نص واضح يقرؤه أي أحد يفتح الملف', 'Plain text read by anybody who opens the file'), B('غير موجودة في الملف', 'Not present in the file'), B('معرّف واسم فقط', 'An identifier and a name only')],
      B('ومع المفتاح سر كامل: فالملف يُعامل كسر، ولا يدخل Git (الأسبوع 22).', 'With the key a full secret: so the file is treated as a secret, not entering Git (week 22).')),
    Q(B('أي نسخة لا تحذفها قاعدة الاحتفاظ أبداً؟', 'Which copy does the keeping rule never delete?'),
      [B('آخر نسخة سليمة', 'The last sound copy'), B('أقدم نسخة في المجلد مهما كان عمرها', 'The oldest copy in the folder whatever its age'), B('أكبر نسخة حجماً', 'The copy biggest in size'), B('نسخة يوم الجمعة', 'Friday’s copy')],
      B('سبع ليالٍ فاشلة مع حذف بالعمر: سبعة مجلدات فارغة. وآخر سليمة تبقى مهما قدمت.', 'Seven failed nights with deleting by age: seven empty folders. The last sound one staying however old.')),
    Q(B('تشغيل واحد أخذ 12 إلى 16 ثانية، والتنفيذ نفسه 2.5. أين ذهب الباقي؟', 'One run took 12 to 16 seconds, the execution itself 2.5. Where did the rest go?'),
      [B('إقلاع n8n', 'n8n starting'), B('انتظار خدمة خارجية بطيئة في كل تشغيل', 'Waiting for a slow outside service in every run'), B('تنزيل n8n', 'Downloading n8n'), B('كتابة الملف', 'Writing the file')],
      B('كل `n8n execute` يقلع n8n. فحين تكثر الاختبارات: نسخة واحدة تعمل وحالات Webhook.', 'Every `n8n execute` starts n8n. So when tests grow many: one running instance and Webhook cases.')),
    Q(B('Workflow ترمي عقدته خطأ. ماذا طبع `n8n execute`؟', 'A workflow whose node throws an error. What did `n8n execute` print?'),
      [B('الرسالة ورقم سطرها وتتبعاً، بلا نتيجة JSON', 'The message, its line number and a trace, with no JSON outcome'), B('كائن JSON كاملاً فيه `status` يساوي `error` لكل عقدة', 'A full JSON object holding `status` equal to `error` for each node'), B('لم يطبع شيئاً', 'It printed nothing'), B('نتيجة آخر تشغيل ناجح', 'The last passing run’s outcome')],
      B('فالسكربت الذي لا يجد JSON يقول «no result» ويعرض النص: فيه السبب.', 'So the script finding no JSON says “no result”, showing the text: the cause being in it.')),
    Q(B('ما الذي تعطيه `runData` ولا يعطيه رد الـ Webhook؟', 'What does `runData` give that the Webhook’s reply does not?'),
      [B('مخرج كل عقدة، لا الأخيرة فقط', 'Every node’s output, not the last only'), B('مفتاح التشفير وقيم كل الاعتمادات المستعملة', 'The encryption key and the values of all credentials used'), B('زمن الشبكة', 'The network’s time'), B('اسم المالك', 'The owner’s name')],
      B('فتختبر الخطوة التي تهمك مباشرة، وتعرف أين انحرف الرقم.', 'So you test the step you care about directly, knowing where the number went astray.')),
    Q(B('اختبار يفشل مرة من عشر بلا تغيير في الكود. ماذا تفعل؟', 'A test fails once in ten with no change in the code. What do you do?'),
      [B('تصلحه أو تعزله في اليوم نفسه', 'You repair it or set it apart the same day'), B('تعيد تشغيل CI حتى يخضرّ ثم تدمج', 'You run CI again until it goes green, then merge'), B('تحذف كل الاختبارات', 'You delete all the tests'), B('تنتظر شهراً', 'You wait a month')],
      B('الاختبار المتقلب يعلّم الفريق تجاهل الأحمر: ثم يُتجاهل الأحمر الحقيقي.', 'The flaky test teaches the team to ignore red: then the real red gets ignored.')),
    Q(B('كل الاختبارات حالات كاملة على نسخة التجربة، وتأخذ 25 دقيقة. ما النتيجة؟', 'All the tests are full cases on the staging instance, taking 25 minutes. What is the outcome?'),
      [B('تُتخطى مع التعديلات الصغيرة', 'They get skipped with the small edits'), B('تمسك كل خطأ ممكن لأنها أشمل من أي فحص آخر', 'They catch every possible mistake as they are fuller than any other check'), B('تصير أسرع مع الوقت', 'They become faster with time'), B('لا تحتاج نسخة', 'They need no instance')],
      B('الهرم المقلوب بطيء، والبطيء لا يُشغَّل. الأرخص أولاً: مئة فحص ملفات قبل خمس حالات.', 'The upside-down pyramid is slow, the slow not being run. The cheapest first: a hundred file checks before five cases.')),
    Q(B('ما الذي لا يمسكه أي اختبار قبل النقل؟', 'What does no test before promoting catch?'),
      [B('خدمة خارجية غيّرت ردها بعد النقل', 'An outside service that changed its reply after promoting'), B('سر مكتوب في حقل من حقول عقدة HTTP', 'A secret written in a field of an HTTP node’s fields'), B('عقدة يتيمة', 'An orphan node'), B('رقم خاطئ في المنطق', 'A wrong number in the logic')],
      B('الاختبار يقول إن ما نقلته سليم. والمراقبة تقول إنه ما زال (الأسبوع 23 والأسبوع 40).', 'The test says what you promoted is sound. Monitoring says it still is (week 23 and week 40).')),
    Q(B('في بوابة النقل: ملف فيه سر، والهدف ينقصه اعتماد. ما الرد؟', 'In the promotion gate: a file holding a secret, the target lacking a credential. What is the reply?'),
      [B('`fix`: الملف أولاً', '`fix`: the file first'), B('`prepare`: يُجهَّز الهدف ثم يُنقل الملف بسره', '`prepare`: the target is prepared, then the file promoted with its secret'), B('`promote`', '`promote`'), B('`invalid`', '`invalid`')],
      B('لا معنى لتجهيز الهدف لملف لن يُنقل كما هو. المشكلة الأرخص إصلاحاً أولاً.', 'No sense in preparing the target for a file that will not be promoted as it is. The problem cheapest to repair first.')),
    Q(B('طلب إلى بوابة النقل و`environment` يساوي `dev`. ما الرد؟', 'A request to the promotion gate with `environment` equal to `dev`. What is the reply?'),
      [B('`blocked` مع تنبيه', '`blocked` with an alert'), B('`promote`، فالتطوير لا يحتاج أي فحص', '`promote`, development needing no check at all'), B('`fix`', '`fix`'), B('`prepare`', '`prepare`')],
      B('المخرج الاحتياطي: ما لم يُسمَّ لا يمر. البوابة تعرف `staging` و`prod` فقط.', 'The fallback output: what was not named does not pass. The gate knowing `staging` and `prod` only.')),
    Q(B('ملف الطلبات يستدعي Workflow فرعياً ليس في الهدف، لكنه في النقل نفسه. ماذا تفعل البوابة؟', 'The orders file calls a sub-workflow not in the target, it being in the same promotion. What does the gate do?'),
      [B('تضعه قبله في الترتيب', 'It puts it before it in the order'), B('ترفض النقل كله حتى يُنقل الفرعي في طلب مستقل', 'It refuses the whole promotion until the sub-workflow is promoted in a request of its own'), B('تحذف الاستدعاء', 'It deletes the call'), B('تتجاهل الفرعي', 'It ignores the sub-workflow')],
      B('ما في النقل ليس ناقصاً: يُستورد أولاً. والناقص ما ليس هنا ولا هناك.', 'What is in the promotion is not lacking: imported first. The lacking being what is neither here nor there.'))
  ]
};
