// n8n week 37, day 6 — the week's review, the project "the load gate", and the 42-question test.
// The project loads no node and compiles nothing: what a script read from a package folder (package.json,
// and for every compiled file its exported class names and its description) arrives in the request, so
// that the decision "may this package be loaded?" can be tested on a real n8n with fixed cases. It exists
// because of this week's measurement: one broken file in a custom folder stopped every n8n command.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { files, previous } = $json.body;
const pkg = $json.body.package;

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// ---- a gate that cannot read the package lets nothing in ----
if (!object(pkg) || !Array.isArray(files)) throw new Error('Invalid input');

return { json: { pkg, files, previous: object(previous) ? previous : {} } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply, and nothing is loaded
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const PACKAGE = String.raw`const { pkg } = $json;

const problems = [];
if (typeof pkg.name !== 'string' || !pkg.name.startsWith('n8n-nodes-')) problems.push('name');

const block = pkg.n8n && typeof pkg.n8n === 'object' ? pkg.n8n : null;
const nodes = block && Array.isArray(block.nodes) ? block.nodes : [];
const credentials = block && Array.isArray(block.credentials) ? block.credentials : [];
if (block === null) problems.push('no_n8n_block');
else if (nodes.length === 0) problems.push('no_nodes');

// n8n loads compiled files only
const bad = (path, end) => typeof path !== 'string' || !path.startsWith('dist/') || !path.endsWith(end);
for (const path of nodes) if (bad(path, '.node.js')) problems.push('node_path: ' + path);
for (const path of credentials) if (bad(path, '.credentials.js')) problems.push('credential_path: ' + path);

return { json: { ...$json, apiVersion: block ? block.n8nNodesApiVersion : undefined, nodes, credentials, problems } };`;
const FILES = String.raw`const { files, nodes, credentials } = $json;
const problems = [...$json.problems];
const loaded = [];
const seen = new Set();

for (const path of [...nodes, ...credentials]) {
  if (typeof path !== 'string') continue;
  const file = files.find(candidate => candidate && candidate.path === path);
  if (!file) { problems.push('missing: ' + path); continue; }

  // the file's name is the class's name: otherwise "… is not a constructor", and every command stops
  const expected = path.split('/').pop().replace(/\.(node|credentials)\.js$/, '');
  if (!Array.isArray(file.exports) || !file.exports.includes(expected)) { problems.push('class: ' + path); continue; }

  if (!path.endsWith('.node.js')) continue;
  const description = file.description && typeof file.description === 'object' ? file.description : null;
  if (!description || typeof description.name !== 'string' || !/^[a-z][A-Za-z0-9]*$/.test(description.name)) { problems.push('description: ' + path); continue; }
  if (!Array.isArray(description.properties)) { problems.push('no_properties: ' + description.name); continue; }
  if (seen.has(description.name)) { problems.push('duplicate: ' + description.name); continue; }
  seen.add(description.name);
  loaded.push(description);
}

return { json: { ...$json, problems, loaded } };`;
const RISK = String.raw`const { pkg, loaded, previous } = $json;
const reasons = [];

// every dependency is code you did not write, entering the instance with you
if (pkg.dependencies && typeof pkg.dependencies === 'object' && Object.keys(pkg.dependencies).length > 0) reasons.push('dependencies');

for (const description of loaded) {
  // a secret belongs in a credential type, never in a field of the node
  for (const property of description.properties) {
    if (/key|secret|token|password/.test(String(property.name).toLowerCase())) reasons.push('secret_in_node: ' + description.name + '.' + property.name);
  }
  // a node version that saved workflows may still use has gone
  const now = Array.isArray(description.version) ? description.version : [description.version];
  const before = Array.isArray(previous[description.name]) ? previous[description.name] : [];
  if (before.some(version => !now.includes(version))) reasons.push('version_removed: ' + description.name);
}

return { json: { ...$json, reasons } };`;
const DECIDE = String.raw`const { apiVersion, problems, reasons } = $json;

// one decision. Whatever is not named here is blocked by the Switch's fallback.
let route = 'blocked';
if (apiVersion === 1) {
  if (problems.length > 0) route = 'fix';
  else if (reasons.length > 0) route = 'review';
  else route = 'load';
}

return { json: { ...$json, route } };`;
const LOAD = String.raw`// safe to put on the TEST instance: the next step is running its test workflows there
return { json: { status: 'load', package: $json.pkg.name, nodes: $json.loaded.map(description => 'CUSTOM.' + description.name) } };`;
const FIX = String.raw`// back to the author: these would break the loading or the form
return { json: { status: 'fix', problems: $json.problems } };`;
const REVIEW = String.raw`// it would load. A person decides whether it should.
return { json: { status: 'review', reasons: $json.reasons } };`;
const BLOCKED = String.raw`// the fallback output: a package this gate does not understand. Nothing is loaded, the owner is alerted.
return { json: { status: 'blocked', why: 'api_version', alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Package', code: PACKAGE },
  { name: 'Files', code: FILES },
  { name: 'Risk', code: RISK },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('load'), rule('fix'), rule('review')],
    outs: [[{ name: 'Load', code: LOAD }], [{ name: 'Fix', code: FIX }], [{ name: 'Review', code: REVIEW }]],
    fallback: [{ name: 'Blocked', code: BLOCKED }] }
];
const NODE_A = 'dist/nodes/ShopOrders/ShopOrders.node.js';
const NODE_B = 'dist/nodes/TextTools/TextTools.node.js';
const CRED = 'dist/credentials/ShopApi.credentials.js';
const PKG = { name: 'n8n-nodes-shop', version: '0.2.0', n8n: { n8nNodesApiVersion: 1, credentials: [CRED], nodes: [NODE_A, NODE_B] } };
const ORDERS = { path: NODE_A, exports: ['ShopOrders'], description: { name: 'shopOrders', version: 1, properties: [{ name: 'resource' }, { name: 'operation' }, { name: 'orderId' }] } };
const TEXT = { path: NODE_B, exports: ['TextTools'], description: { name: 'textTools', version: [1, 2], properties: [{ name: 'field' }] } };
const API = { path: CRED, exports: ['ShopApi'] };
const FILES_OK = [ORDERS, TEXT, API];
const body = (pkg, files, extra) => Object.assign({ package: pkg, files }, extra || {});
const withPkg = change => Object.assign({}, PKG, change);
const FIRST = body(PKG, [ORDERS, { path: NODE_B, exports: ['Other'], description: TEXT.description }, API]);
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [body(PKG, FILES_OK), { status: 'load', package: 'n8n-nodes-shop', nodes: ['CUSTOM.shopOrders', 'CUSTOM.textTools'] }],
  [FIRST, { status: 'fix', problems: ['class: ' + NODE_B] }],
  [body(PKG, [ORDERS, API]), { status: 'fix', problems: ['missing: ' + NODE_B] }],
  [body(withPkg({ name: 'shop-nodes' }), FILES_OK), { status: 'fix', problems: ['name'] }],
  [body(withPkg({ n8n: { n8nNodesApiVersion: 1, credentials: [CRED], nodes: ['nodes/ShopOrders/ShopOrders.node.ts', NODE_B] } }), FILES_OK), { status: 'fix', problems: ['node_path: nodes/ShopOrders/ShopOrders.node.ts', 'missing: nodes/ShopOrders/ShopOrders.node.ts'] }],
  [body(PKG, [{ path: NODE_A, exports: ['ShopOrders'], description: { name: 'shopOrders', version: 1 } }, TEXT, API]), { status: 'fix', problems: ['no_properties: shopOrders'] }],
  [body(PKG, [ORDERS, { path: NODE_B, exports: ['TextTools'], description: { name: 'shopOrders', version: 1, properties: [] } }, API]), { status: 'fix', problems: ['duplicate: shopOrders'] }],
  [body(PKG, [{ path: NODE_A, exports: ['ShopOrders'], description: { name: 'Shop Orders', version: 1, properties: [] } }, TEXT, API]), { status: 'fix', problems: ['description: ' + NODE_A] }],
  [body(withPkg({ dependencies: { lodash: '^4.17.21' } }), FILES_OK), { status: 'review', reasons: ['dependencies'] }],
  [body(PKG, [{ path: NODE_A, exports: ['ShopOrders'], description: { name: 'shopOrders', version: 1, properties: [{ name: 'resource' }, { name: 'apiKey' }] } }, TEXT, API]), { status: 'review', reasons: ['secret_in_node: shopOrders.apiKey'] }],
  [body(PKG, FILES_OK, { previous: { textTools: [1, 2, 3], shopOrders: [1] } }), { status: 'review', reasons: ['version_removed: textTools'] }],
  [body(PKG, FILES_OK, { previous: { textTools: [1], shopOrders: [1] } }), { status: 'load', package: 'n8n-nodes-shop', nodes: ['CUSTOM.shopOrders', 'CUSTOM.textTools'] }],
  [body(withPkg({ n8n: { n8nNodesApiVersion: 2, credentials: [CRED], nodes: [NODE_A, NODE_B] } }), FILES_OK), { status: 'blocked', why: 'api_version', alert: true }],
  [body({ name: 'n8n-nodes-shop' }, FILES_OK), { status: 'blocked', why: 'api_version', alert: true }],
  [{ package: PKG }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع العقد المخصصة، وتبني «بوابة التحميل»: فحص يقرر هل تُحمَّل حزمة عقد قبل أن تقترب من n8n. ثم تختبر نفسك. الأسبوع 38 يُفتح عند 70% أو أكثر.',
    'Review the week of custom nodes, and build “the load gate”: a check deciding whether a nodes package is loaded before it comes near n8n. Then test yourself. Week 38 opens at 70% or more.'),
  review: [
    B('الأحد: ثلاثة أجوبة قبل العقدة: HTTP Request، ثم Workflow فرعي، ثم عقدة حين يجتمع التكرار والناس. والعقدة حزمة: `package.json` بقسم `n8n`، وملفات تُترجم إلى `dist`، وتُحمَّل بـ`N8N_CUSTOM_EXTENSIONS` باسم `CUSTOM.` ثم اسمها. وملف واحد مكسور أوقف كل أوامر n8n. ونوع غير مثبّت: «Unrecognized node type».', 'Sunday: three answers before the node: HTTP Request, then a sub-workflow, then a node when repetition and people meet. The node is a package: `package.json` with an `n8n` section, files compiled into `dist`, loaded with `N8N_CUSTOM_EXTENSIONS` under the name `CUSTOM.`, then its name. One broken file stopped every n8n command. A type not installed: “Unrecognized node type”.'),
    B('الاثنين: العقدة التصريحية وصف بلا دالة: Resource وOperation و`displayOptions`. والتوجيه بجانب الخيار: `GET` إلى `/orders/` ثم الرقم. والحقل يقول أين يُرسل: `?limit=1`. والافتراضي يُرسل حين لا يُحفظ الحقل: `?limit=50`. و`postReceive` يفتح القائمة ثم يقصّ. و n8n تولّى الاعتماد والعناصر والخطأ وContinue.', 'Monday: the declarative node is a description with no function: Resource, Operation and `displayOptions`. The routing is beside the option: `GET` to `/orders/`, then the number. The field says where it is sent: `?limit=1`. The default is sent when the field is not saved: `?limit=50`. `postReceive` opens the list, then trims. n8n handled the credential, the items, the error and Continue.'),
    B('الثلاثاء: `execute` ثلاث حركات: خذ، ودُر، وأعد. والمعامل يُقرأ بالرقم `i`: كل عنصر بقيمته. و`pairedItem` لكل مخرج. و`try` و`continueOnFail`: عنصر يفشل والباقي يكمل. والخطأ برقم عنصره. والمساعد يضيف المفتاح دون أن يمر بكودك. و`usableAsTool` جعل العقدة أداة للـ agent.', 'Tuesday: `execute` is three moves: take, loop, and return. The parameter is read with the number `i`: each item with its value. `pairedItem` for each output. `try` and `continueOnFail`: one item failing, the rest going on. The error with its item’s number. The helper adds the key without it passing through your code. `usableAsTool` made the node a tool for the agent.'),
    B('الأربعاء: نوع الاعتماد يقول أين يذهب المفتاح: وصل `x-api-key` من العقدتين بلا سطر فيهما. والحلقة: عدّل، ترجم، حمّل على تجريبية، شغّل. و n8n يحمّل `dist`. والمنطق يخرج إلى دوال عادية تُختبر بـ`node --test`: ثلاثة اختبارات في 115 ميلي ثانية، بلا تنزيل. والقائمة قبل الإصدار بسكربت.', 'Wednesday: the credential type says where the key goes: `x-api-key` arrived from the two nodes with no line in them. The loop: edit, compile, load on a test one, run. n8n loads `dist`. The logic goes out into regular functions tested with `node --test`: three tests in 115 milliseconds, with no download. The pre-release list by a script.'),
    B('الخميس: خاصة أولاً. وتغيير كاسر يعني إصدار عقدة جديداً: `version: [1, 2]`: والـ Workflow المحفوظ بالإصدار 1 عمل كما كان. وإصدار لا تعرفه العقدة: «Could not get parameter». والحزمة تُنشر قبل الـ Workflows، على كل نسخة. والقديم لا يُحذف ما دام مستعملاً. ولم ننشر على npm: وقلنا ذلك.', 'Thursday: private first. A breaking change means a new node version: `version: [1, 2]`: the workflow saved with version 1 worked as before. A version the node does not know: “Could not get parameter”. The package is rolled out before the workflows, on every instance. The old is not deleted while used. We did not publish on npm: saying so.'),
    B('خيط الأسبوع: العقدة كود يُحمَّل داخل n8n: فما تكتبه تتحمله النسخة كلها. اكتب أقل ما يكفي (وصفاً قبل الكود)، واترك لـ n8n ما يتولاه، وافحص قبل أن تحمّل، وغيّر بإضافة. وكل ما قسناه على نسخة واحدة بلا تنزيل: وما يحتاج المحرر أو npm قلناه من الوثائق.', 'The week’s thread: the node is code loaded inside n8n: so what you write, the whole instance bears. Write the least that is enough (a description before code), leave to n8n what it handles, check before you load, and change by adding. Everything we measured was on one instance with no download: what needs the editor or npm we said from the docs.')
  ],
  project: B('مشروع الأسبوع: «بوابة التحميل». قسنا أن ملفاً واحداً مكسوراً يوقف كل أوامر n8n: فالحزمة تُفحص **قبل** أن تقترب من أي نسخة. **تنبيه:** المشروع لا يحمّل عقدة ولا يترجم: ما قرأه سكربت من مجلد الحزمة يصل في الطلب: `package` (محتوى `package.json`)، و`files` (لكل ملف مترجم: `path`، و`exports`: أسماء الأصناف، وللعقد `description`)، و`previous` (اختياري: اسم العقدة إلى إصداراتها في الحزمة السابقة). **Webhook** (POST، المسار `load-gate`). ثم: **Guard**، ومخرج خطئه إلى **Invalid**. **Package**: الاسم يبدأ بـ`n8n-nodes-`، وقسم `n8n` موجود وفيه عقد، وكل مسار يبدأ بـ`dist/` وينتهي بالنهاية الصحيحة. **Files**: كل مسار له ملف، واسم الصنف اسم الملف، ولكل عقدة وصف باسم صحيح و`properties`، ولا اسمان متكرران. **Risk**: ما يُحمَّل ويحتاج إنساناً: اعتماديات، وحقل في عقدة اسمه يشبه سراً، وإصدار عقدة حُذف. **Decide** يسمّي الطريق: `fix` (مشكلة تكسر)، أو `review` (سبب للمراجعة)، أو `load`. **Route** (Switch) بثلاث قواعد، ومخرجه الاحتياطي إلى **Blocked**: `n8nNodesApiVersion` ليس 1: حزمة لا تفهمها البوابة لا تمر.',
    'The week project: “The load gate”. We measured that one broken file stops every n8n command: so the package is checked **before** it comes near any instance. **Mind:** the project loads no node and compiles nothing: what a script read from the package’s folder arrives in the request: `package` (the content of `package.json`), `files` (for each compiled file: `path`, `exports`: the class names, and for nodes `description`), and `previous` (optional: the node’s name to its versions in the previous package). A **Webhook** (POST, path `load-gate`). Then: **Guard**, its error output going to **Invalid**. **Package**: the name starting with `n8n-nodes-`, the `n8n` section present and holding nodes, every path starting with `dist/` and ending with the right ending. **Files**: every path having a file, the class’s name being the file’s name, each node having a description with a right name and `properties`, and no two repeated names. **Risk**: what loads, needing a person: dependencies, a field in a node whose name resembles a secret, and a node version that was deleted. **Decide** names the road: `fix` (a problem that breaks), `review` (a reason for reviewing), or `load`. **Route** (a Switch) has three rules, its fallback output going to **Blocked**: `n8nNodesApiVersion` not being 1: a package the gate does not understand does not pass.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الست عشرة.', 'The “Check every case” button below passes all sixteen cases.'),
    B('الحزمة التي بنيناها: `load`، و`nodes` يساوي `CUSTOM.shopOrders` و`CUSTOM.textTools`.', 'The package we built: `load`, `nodes` being equal to `CUSTOM.shopOrders` and `CUSTOM.textTools`.'),
    B('ملف `TextTools.node.js` يصدّر صنفاً اسمه `Other`: `fix` والمشكلة `class:` ثم المسار. ما قسناه يوقف n8n لا يقترب منه.', 'A file `TextTools.node.js` exporting a class named `Other`: `fix`, the problem being `class:`, then the path. What we measured stopping n8n does not come near it.'),
    B('مسار في `package.json` بلا ملف، أو يشير إلى `.ts`: `fix`. n8n يحمّل `dist`.', 'A path in `package.json` with no file, or pointing at `.ts`: `fix`. n8n loads `dist`.'),
    B('وصف بلا `properties`، أو اسمان متكرران، أو اسم فيه مسافة: `fix`، كل واحد بسببه.', 'A description with no `properties`, or two repeated names, or a name holding a space: `fix`, each with its reason.'),
    B('اعتمادية في `package.json`، أو حقل `apiKey` في عقدة، أو إصدار عقدة اختفى: `review`. تُحمَّل، وإنسان يقرر.', 'A dependency in `package.json`, or an `apiKey` field in a node, or a node version that vanished: `review`. It loads, a person deciding.'),
    B('إصدار عقدة **أُضيف** (كان `[1]` وصار `[1, 2]`): `load`. الإضافة لا تكسر.', 'A node version **added** (it was `[1]`, becoming `[1, 2]`): `load`. Adding does not break.'),
    B('في مجلد `w37`: الحزمة بمصدرها و`dist`، والـ Workflow مصدَّراً، وحالاته في `tests/load-gate.cases.json`، و`WHEN.md` و`DECLARATIVE.md` و`PROGRAMMATIC.md` و`RELEASE.md` و`PUBLISH.md` بما قسته أنت، ولا مفتاح في أي ملف، وكله في Git بوسم.', 'In the folder `w37`: the package with its source and `dist`, the workflow exported, its cases in `tests/load-gate.cases.json`, `WHEN.md`, `DECLARATIVE.md`, `PROGRAMMATIC.md`, `RELEASE.md` and `PUBLISH.md` holding what you measured yourself, no key in any file, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (ملف TextTools.node.js يصدّر صنفاً باسم آخر)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/load-gate -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: لا تُحمَّل\n{"status":"fix","problems":["class: dist/nodes/TextTools/TextTools.node.js"]}\n\n# ثم اجعل "exports" يساوي ["TextTools"] وأرسل ثانية\n{"status":"load","package":"n8n-nodes-shop","nodes":["CUSTOM.shopOrders","CUSTOM.textTools"]}',
    '# the file body.json (the file TextTools.node.js exports a class under another name)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/load-gate -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: it is not loaded\n{"status":"fix","problems":["class: dist/nodes/TextTools/TextTools.node.js"]}\n\n# then make "exports" equal ["TextTools"] and send again\n{"status":"load","package":"n8n-nodes-shop","nodes":["CUSTOM.shopOrders","CUSTOM.textTools"]}'),
  pitfalls: [
    B('البوابة تفحص المصدر (`.ts`) لا `dist`: المصدر سليم، و`dist` فيه ملف قديم لعقدة حُذفت، ما زال في `package.json`.', 'The gate checks the source (`.ts`), not `dist`: the source being sound, `dist` holding an old file of a deleted node, still in `package.json`.'),
    B('اسم الصنف يُقارن بلا فرق بين الحروف: `textTools.node.js` والصنف `TextTools` يمران، و n8n يتوقف.', 'The class’s name is compared with no case gap: `textTools.node.js` and the class `TextTools` pass, n8n stopping.'),
    B('`review` يُعامل `load`: «نحمّلها الآن ونراجع لاحقاً». والحقل `apiKey` في العقدة يُحفظ نصاً في ملفات الـ Workflows منذ ذلك اليوم.', '`review` treated as `load`: “we load it now, reviewing later”. The `apiKey` field in the node being kept as text in the workflows’ files since that day.'),
    B('حذف إصدار عقدة يُعدّ «تنظيفاً» ويمر بلا `previous`: الـ Workflows المحفوظة به تفشل: «Could not get parameter».', 'Deleting a node version counts as “cleaning”, passing with no `previous`: the workflows saved with it failing: “Could not get parameter”.'),
    B('`load` يعني «جاهزة للإنتاج»: هو يعني «تصلح للنسخة التجريبية». والخطوة التالية Workflows الاختبار هناك.', '`load` meaning “ready for production”: it means “fit for the test instance”. The next step being the test workflows there.'),
    B('المخرج الاحتياطي موصول بـ `Load`: حزمة بصيغة لا تفهمها البوابة تُحمَّل لأنها «لم تجد مشكلة».', 'The fallback output joined to `Load`: a package in a format the gate does not understand is loaded as it “found no problem”.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `load-gate`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Package`، ثم **Code** `Files`، ثم **Code** `Risk`، ثم **Code** `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `load`، يساوي `fix`، يساوي `review`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Load`، **Code** `Fix`، **Code** `Review`. والمخرج الاحتياطي: **Code** `Blocked`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `load-gate`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Package`, then a **Code** node `Files`, then a **Code** node `Risk`, then a **Code** node `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `load`, equals `fix`, equals `review`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Load`, a **Code** node `Fix`, a **Code** node `Review`. The fallback output: a **Code** node `Blocked`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nPackage (Code; the regular output of Guard):\n\n' + PACKAGE + '\n\n\nFiles (Code; after Package):\n\n' + FILES + '\n\n\nRisk (Code; after Files):\n\n' + RISK + '\n\n\nDecide (Code; after Risk):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals load · equals fix · equals review; Options → Fallback Output = Extra Output\n\n\nLoad (Code; output 1):\n\n' + LOAD + '\n\n\nFix (Code; output 2):\n\n' + FIX + '\n\n\nReview (Code; output 3):\n\n' + REVIEW + '\n\n\nBlocked (Code; the fallback output):\n\n' + BLOCKED,
  check: { id: 'w37proj', path: 'load-gate', t: B('بوابة التحميل', 'The load gate'), sol: SOL, cases: CASES },
  test: [
    T(B('ملف مكسور واحد في مجلد مخصص: `Wrong.node.js` يصدّر صنفاً باسم آخر. اكتب آخر أربع كلمات من الرسالة الإنجليزية التي أوقفت كل الأوامر.', 'One broken file in a custom folder: `Wrong.node.js` exporting a class under another name. Type the last four words of the English message that stopped every command.'),
      ['is not a constructor'], B('«require(...).Wrong is not a constructor»: وفشل معها `import:workflow` وWorkflow بعقدة سليمة.', '“require(...).Wrong is not a constructor”: with it failing `import:workflow` and a workflow with a sound node.')),
    T(B('عملية Get للطلب 4471 في عقدتنا التصريحية. اكتب المسار الذي سجّله خادمنا (يبدأ بشرطة مائلة).', 'The Get operation for order 4471 in our declarative node. Type the path our server logged (starting with a slash).'),
      ['/orders/4471'], B('`/orders/4471`: من `url: \'=/orders/{{$parameter.orderId}}\'`، بلا دالة كتبناها.', '`/orders/4471`: from `url: \'=/orders/{{$parameter.orderId}}\'`, with no function we wrote.')),
    T(B('اكتب بالإنجليزية اسم المساعد الذي طلبنا به من العقدة البرمجية فأضاف المفتاح بنفسه (بلا `this.helpers.`).', 'Type in English the name of the helper with which we requested from the programmatic node, it adding the key itself (without `this.helpers.`).'),
      ['httpRequestWithAuthentication'], B('`httpRequestWithAuthentication`: تسمّي له الاعتماد، فيضيف ما يقوله نوعه. والمفتاح لا يمر بكودك.', '`httpRequestWithAuthentication`: you name the credential for it, it adding what its type says. The key not passing through your code.'), { cs: 1 }),
    T(B('Workflow محفوظ بالإصدار 1 من عقدتنا، والمبلغ 250.5. اكتب قيمة `amountMinor` التي خرجت (رقم فقط).', 'A workflow saved with version 1 of our node, the amount being 250.5. Type the `amountMinor` value that left (a number only).'),
      ['25050'], B('25050: الإصدار 1 افترض الريال، وبقي كذلك بعد إضافة الإصدار 2.', '25050: version 1 assumed riyals, staying so after adding version 2.')),
    T(B('في مشروع اليوم: `TextTools.node.js` يصدّر صنفاً اسمه `Other`. اكتب قيمة `status`.', 'In today’s project: `TextTools.node.js` exporting a class named `Other`. Type the `status` value.'),
      ['fix'], B('`fix`: يعود إلى صاحبه قبل أن يقترب من n8n. وما قسناه يوقف النسخة لا يُجرَّب عليها.', '`fix`: going back to its owner before coming near n8n. What we measured stopping the instance is not tried on it.')),
    T(B('في مشروع اليوم: حزمة سليمة وفي `package.json` اعتمادية واحدة. اكتب قيمة `status`.', 'In today’s project: a sound package with one dependency in `package.json`. Type the `status` value.'),
      ['review'], B('`review`: تُحمَّل، وإنسان يقرر: كل اعتمادية كود لم تكتبه يدخل النسخة معك.', '`review`: it loads, a person deciding: every dependency being code you did not write entering the instance with you.')),
    T(B('في مشروع اليوم: `n8nNodesApiVersion` يساوي 2. اكتب قيمة `status`.', 'In today’s project: `n8nNodesApiVersion` equal to 2. Type the `status` value.'),
      ['blocked'], B('`blocked`: حزمة لا تفهمها البوابة يمسكها المخرج الاحتياطي، مع `alert`.', '`blocked`: a package the gate does not understand is caught by the fallback output, with `alert`.')),
    O(B('رتّب عقد المشروع لحزمة تُحمَّل.', 'Put the project’s nodes in order for a package that is loaded.'),
      [B('Webhook ثم `Guard`', 'Webhook, then `Guard`'), B('`Package`: الاسم والمسارات', '`Package`: the name and the paths'), B('`Files`: الأصناف والأوصاف', '`Files`: the classes and the descriptions'), B('`Risk`: ما يحتاج إنساناً', '`Risk`: what needs a person'), B('`Decide` ثم `Route` ثم `Load`', '`Decide`, then `Route`, then `Load`')],
      B('ما يكسر يُفحص قبل ما يُراجَع: لا معنى لمراجعة حزمة لن تُحمَّل.', 'What breaks is checked before what is reviewed: reviewing a package that will not load makes no sense.')),
    O(B('رتّب الأجوبة لخدمة بلا عقدة، من الأرخص.', 'Put the answers for a service with no node in order, from the cheapest.'),
      [B('HTTP Request واعتماد', 'HTTP Request and a credential'), B('Workflow فرعي بمدخلات واضحة', 'A sub-workflow with clear inputs'), B('عقدة تصريحية', 'A declarative node'), B('عقدة برمجية', 'A programmatic node')],
      B('أرخص جواب يكفي. والبرمجي آخراً: حين يلزم كود لا يُكتب وصفاً.', 'The cheapest answer that is enough. The programmatic last: when code not written as a description is needed.')),
    O(B('رتّب ما تفعله بتغيير كاسر في عقدة.', 'Put in order what you do with a breaking change in a node.'),
      [B('أضف إصدار عقدة جديداً، وأبقِ القديم', 'Add a new node version, keeping the old'), B('شغّل Workflow محفوظاً بالقديم', 'Run a workflow saved with the old'), B('ارفع الرقم الصغير للحزمة واكتب السجل', 'Raise the package’s minor number, writing the changelog'), B('انشر الحزمة على كل النسخ', 'Roll the package out over every instance'), B('احذف القديم حين لا يستعمله أحد', 'Delete the old when nobody uses it')],
      B('التغيير بالإضافة. والحذف آخراً، وبعد استعلام يقول من يستعمل ماذا.', 'Changing by adding. Deleting last, after a query saying who uses what.')),
    Q(B('متى تستحق الخدمة عقدة مخصصة؟', 'When does the service deserve a custom node?'),
      [B('تكرار كثير، وزملاء يحتاجون واجهة', 'Much repetition, and colleagues needing an interface'), B('كلما أردت أن تتعلم TypeScript على مشروع حقيقي', 'Whenever you want to learn TypeScript on a real project'), B('دائماً', 'Always'), B('حين يطلبها الموديل', 'When the model asks for it')],
      B('العقدة واجهة: معرفة مبرمج بـ API تصير نموذجاً. وثمنها كود يُصان ويُنشر ويُحمَّل.', 'The node is an interface: a programmer’s knowledge of an API becoming a form. Its price is code maintained, deployed and loaded.')),
    Q(B('ما الذي يقول لـ n8n أين ملفات الحزمة؟', 'What tells n8n where the package’s files are?'),
      [B('قسم `n8n` في `package.json`', 'The `n8n` section in `package.json`'), B('اسم المجلد، فهو يبحث في كل مجلد اسمه nodes', 'The folder’s name, it searching in every folder named nodes'), B('ملف README', 'The README file'), B('لا شيء', 'No file')],
      B('قائمتا `nodes` و`credentials`، بمسارات إلى الملفات المترجمة في `dist`.', 'The `nodes` and `credentials` lists, with paths to the compiled files in `dist`.')),
    Q(B('هل احتجنا تنزيلاً لنبني عقدة؟', 'Did we need a download to build a node?'),
      [B('لا: TypeScript وأنواع n8n كانت على الجهاز', 'No: TypeScript and n8n’s types were on the machine'), B('نعم، القالب الجاهز وثلاثمئة حزمة من npm', 'Yes, the ready template and three hundred packages from npm'), B('نعم، n8n نفسه', 'Yes, n8n itself'), B('لم نبنِ', 'We did not build')],
      B('أشرنا في `tsconfig` إلى `n8n-workflow` داخل n8n المثبّت. والقالب طريق الوثائق: لم نستعمله.', 'We pointed in `tsconfig` at `n8n-workflow` inside the installed n8n. The template is the docs’ road: we did not use it.')),
    Q(B('لماذا اسم الملف واسم الصنف واحد؟', 'Why are the file’s name and the class’s name one?'),
      [B('n8n يبني الصنف من اسم الملف', 'n8n constructs the class from the file’s name'), B('لأن TypeScript يرفض الترجمة حين يختلفان', 'Because TypeScript refuses compiling when they differ'), B('للجمال', 'For beauty'), B('لا يلزم', 'It is not needed')],
      B('`Wrong.node.js` يُنتظر منه صنف `Wrong`. وحين لم يجده: توقف تحميل كل شيء.', '`Wrong.node.js` is expected to give a class `Wrong`. When it was not found: loading everything stopped.')),
    Q(B('لماذا نسخة تجريبية لتطوير عقدة؟', 'Why a test instance for developing a node?'),
      [B('ملف مكسور يوقف النسخة كلها', 'A broken file stops the whole instance'), B('لأن النسخة الحقيقية لا تقبل متغيرات بيئة جديدة', 'Because the real instance accepts no new environment variables'), B('للسرعة فقط', 'For speed only'), B('لا تلزم', 'It is not needed')],
      B('قسناه: حتى الأوامر التي لا علاقة لها بالعقدة فشلت. فلا تجربة على نسخة فيها عملك.', 'We measured it: even commands having no tie to the node failed. So no trying on an instance holding your work.')),
    Q(B('ما فائدة Resource وOperation في نموذج عقدة؟', 'What is the use of Resource and Operation in a node’s form?'),
      [B('الشيء، وما تفعله به: ثم حقول كل عملية', 'The thing, and what you do with it: then each operation’s fields'), B('يحددان لون العقدة وحجمها في اللوحة', 'They set the node’s colour and its size on the canvas'), B('لا فائدة', 'No use'), B('يحفظان المفتاح', 'They keep the key')],
      B('نمط كل عقد n8n. و`displayOptions` تُظهر حقول العملية المختارة فقط.', 'The pattern of every n8n node. `displayOptions` shows only the chosen operation’s fields.')),
    Q(B('ما الذي أضاف `?limit=1` إلى الطلب؟', 'What added `?limit=1` to the request?'),
      [B('`routing.send` على حقل Limit', '`routing.send` on the Limit field'), B('سطر في `execute` يبني الاستعلام بضم النصوص', 'A line in `execute` building the query by joining texts'), B('الاعتماد', 'The credential'), B('الخادم', 'The server')],
      B('`{ type: \'query\', property: \'limit\' }`: الحقل نفسه يقول أين تُرسل قيمته.', '`{ type: \'query\', property: \'limit\' }`: the field itself says where its value is sent.')),
    Q(B('الحقل Limit لم يُحفظ في الـ Workflow. ماذا أُرسل؟', 'The Limit field was not saved in the workflow. What was sent?'),
      [B('افتراضيه: 50', 'Its default: 50'), B('لا شيء، فالحقل غير المحفوظ لا يدخل الطلب أبداً', 'Nothing, the unsaved field never entering the request'), B('صفر', 'Zero'), B('رسالة خطأ', 'An error message')],
      B('`?limit=50`. فالافتراضي سلوك: اختره كما تختار ما تفعله العقدة حين لا يُكتب شيء.', '`?limit=50`. So the default is a behaviour: choose it as you choose what the node does when nothing is written.')),
    Q(B('ماذا تفعل `rootProperty` في `postReceive`؟', 'What does `rootProperty` do in `postReceive`?'),
      [B('تفتح قائمة داخل مفتاح إلى عناصر', 'It opens a list inside a key into items'), B('تحذف كل الحقول ما عدا الحقل الأول في الرد', 'It deletes every field except the first field in the reply'), B('ترسل الطلب', 'It sends the request'), B('تشفّر الرد', 'It encrypts the reply')],
      B('`{ items: […] }` صار عنصرين. ثم `setKeyValue` تقصّ كل واحد.', '`{ items: […] }` became two items. Then `setKeyValue` trims each.')),
    Q(B('ما الذي تولّاه n8n في العقدة التصريحية؟', 'What did n8n handle in the declarative node?'),
      [B('الاعتماد، والعناصر، والخطأ، وContinue', 'The credential, the items, the error, and Continue'), B('كتابة الوصف نفسه من اسم الخدمة وحده', 'Writing the description itself from the service’s name alone'), B('لا شيء', 'No part'), B('النشر', 'Publishing')],
      B('ما لا تكتبه لا تخطئ فيه: وهذا سبب «التصريحي أولاً».', 'What you do not write you do not err in: this being the reason for “declarative first”.')),
    Q(B('ما الحركات الثلاث في `execute`؟', 'What are the three moves in `execute`?'),
      [B('خذ العناصر، ودُر عليها، وأعد المخرجات', 'Take the items, loop over them, and return the outputs'), B('افتح المحرر، واحفظ الـ Workflow، وأغلق المتصفح', 'Open the editor, save the workflow, and close the browser'), B('ترجم وحمّل وانشر', 'Compile, load and publish'), B('اقرأ واكتب واحذف', 'Read, write and delete')],
      B('`getInputData()`، ثم حلقة، ثم `return [out]`: قائمة مخارج، كل مخرج قائمة عناصر.', '`getInputData()`, then a loop, then `return [out]`: a list of outputs, each output a list of items.')),
    Q(B('قرأت المعامل مرة واحدة قبل الحلقة. ما الخطر؟', 'You read the parameter once before the loop. What is the danger?'),
      [B('كل العناصر تأخذ قيمة الأول، بلا خطأ', 'Every item takes the first’s value, with no error'), B('n8n يرفض تحميل العقدة عند بدء التشغيل', 'n8n refuses loading the node at start-up'), B('لا خطر', 'No danger'), B('يتضاعف الزمن', 'The time doubles')],
      B('التعبير في الحقل قيمته تختلف لكل عنصر. فالقراءة داخل الحلقة، بالرقم `i`.', 'The expression in the field has a value differing for each item. So the reading is inside the loop, with the number `i`.')),
    Q(B('عقدة بلا `pairedItem`. ماذا ينكسر؟', 'A node with no `pairedItem`. What breaks?'),
      [B('`$(\'…\').item` في العقد التي بعدها', '`$(\'…\').item` in the nodes after it'), B('ترجمة TypeScript للحزمة كلها', 'TypeScript’s compiling of the whole package'), B('الاعتماد', 'The credential'), B('لا شيء', 'No part')],
      B('n8n يمشي إلى الوراء على هذه الروابط. وبلا رابط: خطأ، أو العنصر الخطأ.', 'n8n walks backwards over these links. With no link: an error, or the wrong item.')),
    Q(B('ما الذي يجعل عنصراً يفشل والباقي يكمل؟', 'What makes one item fail, the rest going on?'),
      [B('`try`، ثم `if (this.continueOnFail())`', '`try`, then `if (this.continueOnFail())`'), B('إعداد في `package.json` اسمه `continue` يساوي true', 'A setting in `package.json` named `continue` equal to true'), B('لا شيء', 'No code'), B('الاعتماد', 'The credential')],
      B('المستعمل يختار Continue في الإعدادات، وكودك يحترمه: عنصر خطأ، ثم `continue`.', 'The user chooses Continue in the settings, your code respecting it: an error item, then `continue`.')),
    Q(B('ماذا فعل `usableAsTool: true`؟', 'What did `usableAsTool: true` do?'),
      [B('ظهر نوع ثانٍ يوصل بمنفذ أدوات الـ agent', 'A second type showed, connecting to the agent’s tools port'), B('حوّل العقدة إلى خادم MCP يُستدعى من الخارج', 'It turned the node into an MCP server called from outside'), B('لا شيء', 'No change'), B('حذف الاعتماد', 'It deleted the credential')],
      B('`CUSTOM.shopLookupTool`: والـ agent استدعاه بطلبين للموديل، والطلب وصل بمفتاحه.', '`CUSTOM.shopLookupTool`: the agent calling it with two model requests, the request arriving with its key.')),
    Q(B('أين كُتبت ترويسة المفتاح؟', 'Where was the key’s header written?'),
      [B('في نوع الاعتماد: `authenticate`', 'In the credential type: `authenticate`'), B('في كل عقدة، قبل كل طلب، بسطر يقرأ المفتاح', 'In every node, before every request, with a line reading the key'), B('في الـ Workflow', 'In the workflow'), B('في الخادم', 'In the server')],
      B('فوصل `x-api-key` من العقدتين بلا سطر فيهما. وتغيير طريقة التوثيق ملف واحد.', 'So `x-api-key` arrived from the two nodes with no line in them. Changing the authentication way being one file.')),
    Q(B('عدّلت `.ts` ولم يتغيّر شيء في n8n. لماذا؟', 'You edited `.ts`, not a thing changing in n8n. Why?'),
      [B('n8n يحمّل `dist`، ولم تترجم', 'n8n loads `dist`, you not having compiled'), B('لأن n8n يحفظ العقد في قاعدة البيانات عند أول تحميل', 'Because n8n keeps the nodes in the database at the first loading'), B('عطل في n8n', 'A fault in n8n'), B('الملف مقفل', 'The file is locked')],
      B('تعديل لم يُترجم غير موجود عنده. `tsc` قبل كل تحميل.', 'An edit not compiled does not exist for it. `tsc` before every loading.')),
    Q(B('كيف اختبرنا منطق العقدة بلا n8n؟', 'How did we test the node’s logic with no n8n?'),
      [B('دالة عادية، و`node --test`', 'A regular function, and `node --test`'), B('بتشغيل المحرر وفتح العقدة مئة مرة باليد', 'By running the editor, opening the node a hundred times by hand'), B('لم نختبر', 'We did not test'), B('بموديل', 'With a model')],
      B('المنطق خارج `execute`: يأخذ قيمة ويعيد قيمة. ثلاثة اختبارات في نحو 115 ميلي ثانية.', 'The logic outside `execute`: taking a value, returning a value. Three tests in about 115 milliseconds.')),
    Q(B('ما الذي لم نشغّله في اليوم الرابع؟', 'What did we not run on day four?'),
      [B('زر Test والفاحص الآلي وقالب البدء', 'The Test button, the automatic checker and the starter template'), B('ترجمة ملف الاعتماد وما وصل منه إلى الخادم', 'Compiling the credential’s file and what reached the server from it'), B('`node --test`', '`node --test`'), B('`tsc`', '`tsc`')],
      B('الأول يحتاج المحرر، والآخران يحتاجان تنزيلاً. والدرس يقول ذلك.', 'The first needs the editor, the other two needing a download. The lesson says so.')),
    Q(B('عقدة لخدمة عميلك الداخلية. خاصة أم عامة؟', 'A node for your client’s internal service. Private or public?'),
      [B('خاصة', 'Private'), B('عامة على npm، فالتثبيت من المحرر أسهل للجميع', 'Public on npm, installing from the editor being easier for all'), B('لا فرق', 'No gap'), B('لا تُبنى', 'It is not built')],
      B('العامة وعد لكل من يثبّتها، وقد تحمل أسماء وعناوين داخلية. ابدأ خاصة.', 'The public is a promise to everyone installing it, perhaps carrying internal names and addresses. Start private.')),
    Q(B('كيف تغيّر معنى حقل دون كسر Workflows محفوظة؟', 'How do you change a field’s meaning without breaking saved workflows?'),
      [B('إصدار عقدة جديد، والقديم يبقى', 'A new node version, the old staying'), B('تغيّره في مكانه وترسل بريداً لكل من يستعمل العقدة', 'You change it in place, sending mail to everyone using the node'), B('لا يمكن', 'It is not possible'), B('تحذف العقدة', 'You delete the node')],
      B('`version: [1, 2]`: والـ Workflow المحفوظ بالإصدار 1 عمل كما كان.', '`version: [1, 2]`: the workflow saved with version 1 working as before.')),
    Q(B('`typeVersion` في ملف الـ Workflow. ما هو؟', '`typeVersion` in the workflow’s file. What is it?'),
      [B('الإصدار الذي حُفظت به العقدة', 'The version with which the node was saved'), B('رقم إصدار n8n الذي أُنشئ فيه الـ Workflow', 'The n8n version number in which the workflow was created'), B('عدد العناصر', 'The items’ count'), B('رقم المحاولة', 'The attempt’s number')],
      B('وهو ما يقرر أي سلوك يعمل. ورقم لا تعرفه العقدة: «Could not get parameter».', 'It is what decides which behaviour runs. A number the node does not know: “Could not get parameter”.')),
    Q(B('لماذا تُنشر الحزمة قبل الـ Workflows؟', 'Why is the package rolled out before the workflows?'),
      [B('Workflow يحتاج الجديد يفشل حيث الحزمة أقدم', 'A workflow needing the new fails where the package is older'), B('لأن n8n ينشر الـ Workflows أبجدياً بعد الحزم دائماً', 'Because n8n always publishes workflows alphabetically after packages'), B('لا فرق', 'No gap'), B('للزينة', 'For decoration')],
      B('وعلى كل نسخة: الرئيسية والعمال. وإلا ينجح ثلث التنفيذات ويفشل ثلثاها.', 'On every instance: the main and the workers. Otherwise a third of the executions pass, two thirds failing.')),
    Q(B('ما الذي لم نفعله في اليوم الخامس؟', 'What did we not do on day five?'),
      [B('النشر على npm', 'Publishing on npm'), B('تشغيل Workflow محفوظ بالإصدار الأول من العقدة', 'Running a workflow saved with the node’s first version'), B('إصدار عقدة ثانٍ', 'A second node version'), B('`typeVersion` مجهول', 'An unknown `typeVersion`')],
      B('يحتاج حساباً لم ننشئه. فطريق النشر العام من وثائق n8n و npm، والدرس يقول ذلك.', 'It needs an account we did not create. So the public publishing road is from n8n’s and npm’s docs, the lesson saying so.')),
    Q(B('ما الذي تدين به لمن يثبّت عقدتك؟', 'What do you owe whoever installs your node?'),
      [B('اعتماديات قليلة، ولا اتصال إلا بالخدمة', 'Few dependencies, and no connection except to the service'), B('تحديثاً كل يوم وميزة جديدة كل أسبوع', 'An update every day and a new feature every week'), B('لا شيء', 'No duty'), B('مفتاحك', 'Your key')],
      B('كودك يعمل بصلاحيات n8n غيرك ويرى اعتماداته. وحين تتوقف عن صيانتها: قل ذلك.', 'Your code runs with another’s n8n permissions, seeing its credentials. When you stop maintaining it: say so.')),
    Q(B('في المشروع، لماذا تُفحص `dist` لا المصدر؟', 'In the project, why is `dist` checked, not the source?'),
      [B('n8n يحمّل `dist`', 'n8n loads `dist`'), B('لأن ملفات المصدر مشفّرة ولا يمكن قراءتها', 'Because the source files are encrypted, not being readable'), B('للسرعة', 'For speed'), B('لا فرق', 'No gap')],
      B('مصدر سليم و`dist` فيه ملف قديم ما زال في `package.json`: هذا ما سيُحمَّل.', 'A sound source and `dist` holding an old file still in `package.json`: this being what will be loaded.')),
    Q(B('في المشروع، ما الفرق بين `fix` و`review`؟', 'In the project, what is the gap between `fix` and `review`?'),
      [B('الأول يكسر، والثاني يحتاج قرار إنسان', 'The first breaks, the second needing a person’s decision'), B('الأول للعقد التصريحية والثاني للبرمجية فقط', 'The first is for declarative nodes, the second for programmatic only'), B('لا فرق', 'No gap'), B('الترتيب', 'The order')],
      B('صنف باسم خاطئ لا يُحمَّل أصلاً. واعتمادية تُحمَّل: والسؤال هل يجب أن تُحمَّل.', 'A class with a wrong name does not load at all. A dependency loads: the question being whether it should.')),
    Q(B('في المشروع، حقل اسمه `apiKey` في عقدة. لماذا `review`؟', 'In the project, a field named `apiKey` in a node. Why `review`?'),
      [B('السر مكانه نوع الاعتماد', 'The secret’s place is the credential type'), B('لأن اسم الحقل أطول من ستة حروف وهذا ممنوع', 'Because the field’s name is longer than six letters, which is forbidden'), B('لا سبب', 'No reason'), B('لأنه رقم', 'Because it is a number')],
      B('حقل في العقدة يُحفظ نصاً في ملف الـ Workflow: فيُصدَّر، ويُشارك، ويُنسخ.', 'A field in the node is kept as text in the workflow’s file: so exported, shared, and copied.')),
    Q(B('في المشروع، الإصدارات كانت `[1, 2, 3]` وصارت `[1, 2]`. ماذا يحدث؟', 'In the project, the versions were `[1, 2, 3]`, becoming `[1, 2]`. What happens?'),
      [B('`review`: إصدار حُذف', '`review`: a version was deleted'), B('`load`، فالأرقام الأقل تعني حزمة أنظف وأصغر', '`load`, fewer numbers meaning a cleaner smaller package'), B('`blocked`', '`blocked`'), B('`fix`', '`fix`')],
      B('Workflows محفوظة بالإصدار 3 ستفشل. فإنسان يتحقق من استعلام «من يستعمل ماذا» قبل أن تمر.', 'Workflows saved with version 3 will fail. So a person verifies with the “who uses what” query before it passes.')),
    Q(B('في المشروع، `load` يعني ماذا؟', 'In the project, what does `load` mean?'),
      [B('تصلح للنسخة التجريبية', 'It is fit for the test instance'), B('جاهزة للإنتاج ولكل زبائن العميل فوراً', 'Ready for production and every customer of the client at once'), B('نُشرت على npm', 'It was published on npm'), B('حُذفت', 'It was deleted')],
      B('البوابة تقرأ ملفات. والخطوة التالية تشغيل Workflows الاختبار على التجريبية.', 'The gate reads files. The next step is running the test workflows on the test one.')),
    Q(B('لماذا المخرج الاحتياطي إلى `Blocked` لا إلى `Load`؟', 'Why does the fallback output go to `Blocked`, not to `Load`?'),
      [B('ما لا تفهمه البوابة لا يمر', 'What the gate does not understand does not pass'), B('لأن Switch لا يقبل أكثر من ثلاثة مخارج أبداً', 'Because a Switch never accepts more than three outputs'), B('خطأ في التصميم', 'A design mistake'), B('لا فرق', 'No gap')],
      B('«لم أجد مشكلة» ليست «فحصتُ ووجدتها سليمة». والحزمة المجهولة توقف نسخة كاملة.', '“I found no problem” is not “I checked and found it sound”. An unknown package stops a whole instance.')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('العقدة كود داخل n8n: اكتب أقل ما يكفي، وافحص قبل التحميل', 'The node is code inside n8n: write the least that is enough, checking before loading'), B('كل خدمة تستحق عقدة برمجية كاملة منشورة على npm', 'Every service deserves a whole programmatic node published on npm'), B('الوصف لا يهم', 'The description does not matter'), B('TypeScript يكفي', 'TypeScript is enough')],
      B('وصف قبل الكود، وما يتولاه n8n لا تكتبه، وتغيير بالإضافة. وما لم نشغّله قلناه.', 'A description before code, what n8n handles you do not write, and changing by adding. What we did not run we said.'))
  ]
};
