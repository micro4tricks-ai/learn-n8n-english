// n8n week 41, day 6 — the week's review, the project "the exposure gate", and the 42-question test.
// The project scans nothing and touches no server: what a person (or a script) found out about an
// instance arrives in the request, so that the decision "may this instance face the internet?" can be
// tested on a real n8n with fixed cases. It joins the week: the set-up page and the locks (Sunday), the
// master key (Monday), accounts and the second step (Tuesday), open webhooks (Wednesday), ports and https
// (Thursday). What it calls "critical" follows this week's measurements; the list is an example to adapt.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { instance } = $json.body;

// ---- a gate that cannot read the request opens nothing ----
if (instance === null || typeof instance !== 'object' || Array.isArray(instance)) throw new Error('Invalid input');

return { json: { instance } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { instance } = $json;

// a gate decides on facts. A fact nobody checked is not "fine": it is missing.
const PLACES = ['git', 'env file', 'file secret', 'secret store'];
const missing = [];
if (typeof instance.ownerCreated !== 'boolean') missing.push('ownerCreated');
if (typeof instance.https !== 'boolean') missing.push('https');
if (!Array.isArray(instance.publicPorts)) missing.push('publicPorts');
if (!Array.isArray(instance.locksOpened)) missing.push('locksOpened');
if (!PLACES.includes(instance.masterKeyIn)) missing.push('masterKeyIn');
if (typeof instance.secondStepForAll !== 'boolean') missing.push('secondStepForAll');
if (!Number.isInteger(instance.openWebhooks) || instance.openWebhooks < 0) missing.push('openWebhooks');

return { json: { ...$json, missing, critical: [], problems: [] } };`;
const DOOR = String.raw`const { instance, missing } = $json;
const critical = [...$json.critical];
if (missing.length > 0) return { json: $json };

// what a stranger meets first (Sunday, Thursday)
if (instance.ownerCreated === false) critical.push('set-up page open');
if (instance.https === false) critical.push('no https');
for (const port of [5432, 5678, 6379]) if (instance.publicPorts.includes(port)) critical.push('public port ' + port);

return { json: { ...$json, critical } };`;
const KEYS = String.raw`const { instance, missing } = $json;
const critical = [...$json.critical];
const problems = [...$json.problems];
if (missing.length > 0) return { json: $json };

// the master key and the locks that guard it (Sunday, Monday)
if (instance.masterKeyIn === 'git') critical.push('master key in git');
const READS_THE_KEY = ['builtin modules', 'env access'];
for (const lock of instance.locksOpened) {
  if (READS_THE_KEY.includes(lock)) critical.push('lock exposes the master key: ' + lock);
  else problems.push('lock opened: ' + lock);
}
if (instance.masterKeyBackedUp !== true) problems.push('master key has no second copy');

return { json: { ...$json, critical, problems } };`;
const ACCESS = String.raw`const { instance, missing } = $json;
const problems = [...$json.problems];
if (missing.length > 0) return { json: $json };

// people and doors left open on purpose (Tuesday, Wednesday)
if (instance.secondStepForAll === false) problems.push('accounts without a second step');
if (Number.isInteger(instance.sharedAccounts) && instance.sharedAccounts > 0) problems.push('shared accounts: ' + instance.sharedAccounts);
if (instance.openWebhooks > 0) problems.push('open webhooks: ' + instance.openWebhooks);

return { json: { ...$json, problems } };`;
const DECIDE = String.raw`const { missing, critical, problems } = $json;

// one decision. Whatever is not named here goes to the Switch's fallback: a person reviews.
let route = 'review';
if (missing.length === 0) {
  if (critical.length > 0) route = 'block';
  else if (problems.length > 0) route = 'fix';
  else route = 'expose';
}

return { json: { ...$json, route } };`;
const EXPOSE = String.raw`// nothing found. The view from outside is checked again after every change of configuration.
return { json: { status: 'expose', checked: 7 } };`;
const FIX = String.raw`// it may face the internet, with a dated list
return { json: { status: 'fix', problems: $json.problems } };`;
const BLOCK = String.raw`// it does not face the internet until these are closed
return { json: { status: 'block', critical: $json.critical, problems: $json.problems } };`;
const REVIEW = String.raw`// the fallback output: facts are missing. Nobody decides on what was not checked.
return { json: { status: 'review', missing: $json.missing, alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Door', code: DOOR },
  { name: 'Keys', code: KEYS },
  { name: 'Access', code: ACCESS },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('expose'), rule('fix'), rule('block')],
    outs: [[{ name: 'Expose', code: EXPOSE }], [{ name: 'Fix', code: FIX }], [{ name: 'Block', code: BLOCK }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const SOUND = { ownerCreated: true, https: true, publicPorts: [80, 443], locksOpened: [], masterKeyIn: 'file secret', masterKeyBackedUp: true, secondStepForAll: true, sharedAccounts: 0, openWebhooks: 0 };
const inst = change => ({ instance: Object.assign({}, SOUND, change || {}) });
const FIRST = inst({ ownerCreated: false, publicPorts: [443, 5678] });
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [inst(), { status: 'expose', checked: 7 }],
  [FIRST, { status: 'block', critical: ['set-up page open', 'public port 5678'], problems: [] }],
  [inst({ https: false }), { status: 'block', critical: ['no https'], problems: [] }],
  [inst({ publicPorts: [6379, 5432, 443] }), { status: 'block', critical: ['public port 5432', 'public port 6379'], problems: [] }],
  [inst({ masterKeyIn: 'git' }), { status: 'block', critical: ['master key in git'], problems: [] }],
  [inst({ locksOpened: ['builtin modules'] }), { status: 'block', critical: ['lock exposes the master key: builtin modules'], problems: [] }],
  [inst({ locksOpened: ['env access', 'excluded nodes'] }), { status: 'block', critical: ['lock exposes the master key: env access'], problems: ['lock opened: excluded nodes'] }],
  [inst({ locksOpened: ['file access'] }), { status: 'fix', problems: ['lock opened: file access'] }],
  [inst({ masterKeyBackedUp: false }), { status: 'fix', problems: ['master key has no second copy'] }],
  [inst({ masterKeyIn: 'env file', masterKeyBackedUp: undefined }), { status: 'fix', problems: ['master key has no second copy'] }],
  [inst({ secondStepForAll: false, sharedAccounts: 1, openWebhooks: 3 }), { status: 'fix', problems: ['accounts without a second step', 'shared accounts: 1', 'open webhooks: 3'] }],
  [inst({ openWebhooks: 1 }), { status: 'fix', problems: ['open webhooks: 1'] }],
  [inst({ masterKeyIn: 'secret store' }), { status: 'expose', checked: 7 }],
  [inst({ ownerCreated: false, https: false, masterKeyIn: 'git', locksOpened: ['env access'], secondStepForAll: false, openWebhooks: 2, masterKeyBackedUp: false }), { status: 'block', critical: ['set-up page open', 'no https', 'master key in git', 'lock exposes the master key: env access'], problems: ['master key has no second copy', 'accounts without a second step', 'open webhooks: 2'] }],
  [inst({ https: undefined }), { status: 'review', missing: ['https'], alert: true }],
  [inst({ masterKeyIn: 'somewhere safe', openWebhooks: 'none' }), { status: 'review', missing: ['masterKeyIn', 'openWebhooks'], alert: true }],
  [{ instance: { ownerCreated: true } }, { status: 'review', missing: ['https', 'publicPorts', 'locksOpened', 'masterKeyIn', 'secondStepForAll', 'openWebhooks'], alert: true }],
  [inst({ ownerCreated: false, secondStepForAll: undefined }), { status: 'review', missing: ['secondStepForAll'], alert: true }],
  [{ instance: 'it is fine' }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع الأمن بعمق، وتبني «بوابة الكشف»: فحص يقرر هل تواجه هذه النسخة الإنترنت. ثم تختبر نفسك. الأسبوع 42 يُفتح عند 70% أو أكثر.',
    'Review the week of security in depth, and build “the exposure gate”: a check deciding whether this instance faces the internet. Then test yourself. Week 42 opens at 70% or more.'),
  review: [
    B('الأحد: n8n حلقة مفاتيح: من يأخذه يأخذ ما يتصل به. ونموذج التهديد أربعة أسئلة: ما الذي يستحق، ومن أين يُدخل، ومن يدخل، وإلى أين يصل. ونسخة بلا مالك تعرض صفحة الإعداد لمن يصل. ومدى الضرر يصغر بمفتاح أصغر. وخمسة أقفال جاءت مغلقة: `fs`، و`$env`، و`process`، وExecute Command، وملفات النظام: ومتغير واحد يفتح كل واحد.', 'Sunday: n8n being a key ring: whoever takes it taking what is connected to it. The threat model being four questions: what is worth it, where it is entered from, who enters, and how far they reach. An instance with no owner showing the set-up page to whoever arrives. The blast radius shrinking with a smaller key. Five locks came closed: `fs`, `$env`, `process`, Execute Command, and system files: one variable opening each.'),
    B('الاثنين: المفتاح الرئيسي في `.n8n/config`: 56 بايت، نص واضح، بجانب قاعدة البيانات. ومفتاح مختلف: «Mismatching encryption keys»، ولا إقلاع. و`N8N_ENCRYPTION_KEY_FILE` قرأه من ملف. وبقفل `fs` مفتوح: عقدة Code قرأت ملف المفتاح. وسلّم الأماكن: حقل، ثم Git، ثم `.env`، ثم ملف سر، ثم خزنة. والفاحص لا يطبع ما وجده. والمتسرّب يُلغى عند المزوّد أولاً.', 'Monday: the master key in `.n8n/config`: 56 bytes, plain text, beside the database. A differing key: “Mismatching encryption keys”, with no starting. `N8N_ENCRYPTION_KEY_FILE` read it from a file. With the `fs` lock open: a Code node read the key’s file. The ladder of places: a field, then Git, then `.env`, then a secret file, then a store. The scanner not printing what it found. The leaked one being revoked at the provider first.'),
    B('الثلاثاء: لم ننشئ حساباً: وقلنا ذلك. حساب لكل شخص: ليُجاب «من فعل هذا؟». والصلاحية الحقيقية: أي الاعتمادات يصل إليها: فالتعديل يساوي الاستعمال. والخطوة الثانية للجميع، وحساب طوارئ يفتحه اثنان ويُجرَّب. والمغادر ست خطوات في يومه: وأكثرها نسياناً تدوير ما عرف قيمته. ومراجعة كل ربع سنة: وتجد دائماً شيئاً.', 'Tuesday: we created no account: saying so. An account for each person: so “who did this?” is answered. The real permission: which credentials they reach: so editing equals using. The second step for all, and an emergency account opened by two, being tried. The leaver being six steps on their day: the most forgotten being rotating what they knew the value of. A review every quarter: you always finding a thing.'),
    B('الأربعاء: كل Webhook له جواب عن «من يطلبه؟». Header Auth: 403 والنص نفسه للغائب والخاطئ. والرد على GET خاطئ حمل `stacktrace`. والتوقيع على البايتات: مسافة واحدة تكسره: فخيار Raw Body وعقدة Crypto. والحد 16 ميغابايت: 15 مرّت و17 رُفضت. والـ Workflow يطلب أي عنوان يصل إليه الخادم: ففحص العنوان. وقائمة العقد المستثناة تستبدل الافتراضية.', 'Wednesday: every Webhook having an answer to “who asks it?”. Header Auth: 403 and the same text for the absent and the wrong. The reply to a wrong GET carried `stacktrace`. The signature being on the bytes: one space breaking it: so the Raw Body option and the Crypto node. The limit being 16 megabytes: 15 passed and 17 was refused. The workflow asking any address the server reaches: so checking the address. The excluded nodes’ list replacing the default.'),
    B('الخميس: باب واحد يواجه الإنترنت: الوسيط. ومنفذ n8n وRedis وPostgres و`/metrics` لا تُرى: والتأكد من الخارج. وn8n أرسل `nosniff` و`no-referrer`: و`Strict-Transport-Security` يضيفها الوسيط: وسياسة المحتوى تبلّغ فقط. والتدقيق عدّ اثني عشر إصداراً أحدث: فسياسة بثلاث سرعات. ومن غيّر ماذا: تاريخ Git، وتقرير الانحراف تنبيه أمني.', 'Thursday: one door faces the internet: the proxy. n8n’s port, Redis, Postgres and `/metrics` not being seen: making sure from outside. n8n sent `nosniff` and `no-referrer`: `Strict-Transport-Security` being added by the proxy: the content policy reporting only. The audit counted twelve newer versions: so a policy with three speeds. Who changed what: Git’s history, the drift report being a security alert.'),
    B('خيط الأسبوع: الأمن ليس أداة تُشترى: ورقة تُكتب، وأقفال لا تُفتح، وقوائم تُراجَع. n8n جاء مغلقاً حيث يهم: وكل ما وجدناه مفتوحاً فتحه إنسان بمتغير أو بإهمال. وكل ما قسناه على نسخة معزولة بلا حساب: وما يحتاج حساباً أو ترخيصاً (الأدوار، والمشاريع، والدخول الموحّد، وسجل الأحداث، وخزنة الأسرار) قلناه من الوثائق.', 'The week’s thread: security being no tool that is bought: a sheet that is written, locks not opened, and lists reviewed. n8n came closed where it matters: everything we found open was opened by a human with a variable or by neglect. Everything we measured was on an isolated instance with no account: what needs an account or a licence (the roles, the projects, single sign-on, the events’ log, and the secret store) we said from the docs.')
  ],
  project: B('مشروع الأسبوع: «بوابة الكشف». قبل أن تواجه نسخة الإنترنت، أو تُسلَّم لعميل: سؤال واحد: **هل يجوز؟** **تنبيه:** المشروع لا يمسح خادماً: ما وُجد يصل في الطلب، وما يسمّيه «حرجاً» مثال من قياسات الأسبوع. **Webhook** (POST، المسار `exposure-gate`) يستقبل `instance`: `ownerCreated`، و`https`، و`publicPorts`، و`locksOpened` (أسماء الأقفال المفتوحة)، و`masterKeyIn` (`git` أو `env file` أو `file secret` أو `secret store`)، و`masterKeyBackedUp`، و`secondStepForAll`، و`sharedAccounts`، و`openWebhooks`. ثم: **Guard**، ومخرج خطئه إلى **Invalid**. **Complete**: أي حقيقة لم تُفحص؟ **Door**: صفحة الإعداد مفتوحة، أو بلا HTTPS، أو منفذ عام من 5432 و5678 و6379: حرج. **Keys**: المفتاح الرئيسي في Git: حرج. وقفل يكشفه (`builtin modules` أو `env access`): حرج. وقفل آخر مفتوح، أو مفتاح بلا نسخة ثانية: مشكلة. **Access**: حسابات بلا خطوة ثانية، أو مشتركة، أو Webhooks مفتوحة: مشاكل. **Decide**: `block` (حرج)، أو `fix` (مشاكل)، أو `expose`. **Route** (Switch) بثلاث قواعد، ومخرجه الاحتياطي إلى **Review**: حقيقة ناقصة: لا أحد يقرر على ما لم يُفحص.',
    'The week project: “The exposure gate”. Before an instance faces the internet, or is handed to a client: one question: **may it?** **Mind:** the project scans no server: what was found arrives in the request, what it names “critical” being an example from the week’s measurements. A **Webhook** (POST, path `exposure-gate`) receives `instance`: `ownerCreated`, `https`, `publicPorts`, `locksOpened` (the open locks’ names), `masterKeyIn` (`git`, `env file`, `file secret` or `secret store`), `masterKeyBackedUp`, `secondStepForAll`, `sharedAccounts`, and `openWebhooks`. Then: **Guard**, its error output going to **Invalid**. **Complete**: which fact was not checked? **Door**: the set-up page open, or no HTTPS, or a public port of 5432, 5678 and 6379: critical. **Keys**: the master key in Git: critical. A lock exposing it (`builtin modules` or `env access`): critical. Another open lock, or a key with no second copy: a problem. **Access**: accounts with no second step, or shared, or open Webhooks: problems. **Decide**: `block` (critical), or `fix` (problems), or `expose`. **Route** (a Switch) has three rules, its fallback output going to **Review**: a lacking fact: nobody deciding on what was not checked.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات العشرين.', 'The “Check every case” button below passes all twenty cases.'),
    B('نسخة سليمة: `expose`. والمفتاح في خزنة أو ملف سر، وله نسخة ثانية.', 'A sound instance: `expose`. The key in a store or a secret file, having a second copy.'),
    B('نسخة بلا مالك ومنفذها 5678 عام: `block`: `set-up page open` و`public port 5678`. ما قسناه يوم الأحد لا يمر.', 'An instance with no owner, its port 5678 being public: `block`: `set-up page open` and `public port 5678`. What we measured on Sunday not passing.'),
    B('المفتاح الرئيسي في Git، أو قفل `builtin modules` أو `env access` مفتوح: `block`. وقفل آخر (`file access` أو `excluded nodes`): `fix`.', 'The master key in Git, or the `builtin modules` or `env access` lock open: `block`. Another lock (`file access` or `excluded nodes`): `fix`.'),
    B('حسابات بلا خطوة ثانية، أو مشتركة، أو Webhooks مفتوحة: `fix`، كل واحد باسمه وعدده.', 'Accounts with no second step, or shared, or open Webhooks: `fix`, each by its name and its count.'),
    B('حرج **و**مشاكل معاً: `block`، والقائمتان في الرد.', 'Critical **and** problems together: `block`, the two lists in the reply.'),
    B('حقيقة ناقصة (`https` غير معروف، أو مكان المفتاح «في مكان آمن»): `review` و`missing`: ولو كان الباقي حرجاً.', 'A lacking fact (`https` not known, or the key’s place being “somewhere safe”): `review` and `missing`: even when the rest is critical.'),
    B('في مجلد `w41`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/exposure-gate.cases.json`، و`scan.js`، و`THREATS.md` و`SECRETS.md` و`ACCESS.md` و`WEBHOOKS.md` و`PATCHING.md` و`OUTSIDE.md` بما وجدته أنت، ولا قيمة سر في أي ملف، وكله في Git بوسم.', 'In the folder `w41`: the workflow exported and clean, its cases in `tests/exposure-gate.cases.json`, `scan.js`, `THREATS.md`, `SECRETS.md`, `ACCESS.md`, `WEBHOOKS.md`, `PATCHING.md` and `OUTSIDE.md` holding what you found yourself, no secret’s value in any file, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (نسخة جديدة: لم يُنشأ مالكها، ومنفذها مفتوح)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/exposure-gate -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: لا تواجه الإنترنت\n{"status":"block","critical":["set-up page open","public port 5678"],"problems":[]}\n\n# ثم اجعل "ownerCreated" يساوي true و"publicPorts" يساوي [80, 443] وأرسل ثانية\n{"status":"expose","checked":7}',
    '# the file body.json (a new instance: its owner was not created, its port is open)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/exposure-gate -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: it does not face the internet\n{"status":"block","critical":["set-up page open","public port 5678"],"problems":[]}\n\n# then make "ownerCreated" equal true and "publicPorts" equal [80, 443] and send again\n{"status":"expose","checked":7}'),
  pitfalls: [
    B('الحقائق تُملأ من ملف compose لا من الخارج: `publicPorts` يقول 443 فقط، وسطر أُضيف أمس يفتح 6379.', 'The facts are filled from the compose file, not from outside: `publicPorts` saying 443 only, a line added yesterday opening 6379.'),
    B('`locksOpened` يُترك فارغاً «لأننا لم نغيّر شيئاً»: والنسخة موروثة، وفيها `NODE_FUNCTION_ALLOW_BUILTIN=*` منذ سنتين.', '`locksOpened` is left empty “as we changed nothing”: the instance being inherited, holding `NODE_FUNCTION_ALLOW_BUILTIN=*` for two years.'),
    B('`fix` يُعامل `expose`: «نكشفها الآن ونصلح القائمة لاحقاً». والقائمة بلا تاريخ ولا صاحب: فلا تُصلَح.', '`fix` treated as `expose`: “we expose it now, repairing the list later”. The list having neither a date nor an owner: so not repaired.'),
    B('`expose` يُفهم «آمنة»: هو «لم نجد شيئاً مما نفحصه اليوم». والفحص يُعاد بعد كل تغيير في الإعداد.', '`expose` understood as “secure”: it being “we found nothing of what we check today”. The check being repeated after every change in the setup.'),
    B('الحقيقة الناقصة تُكتب «true» لتمر البوابة: «بالتأكيد عندنا HTTPS». ولم يجرّب أحد من الخارج.', 'The lacking fact is written “true” so the gate passes: “surely we have HTTPS”. Nobody having tried from outside.'),
    B('المخرج الاحتياطي موصول بـ `Expose`: طلب فيه حقيقة واحدة فقط يمر.', 'The fallback output joined to `Expose`: a request holding one fact only passing.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `exposure-gate`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Complete`، ثم **Code** `Door`، ثم **Code** `Keys`، ثم **Code** `Access`، ثم **Code** `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `expose`، يساوي `fix`، يساوي `block`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Expose`، **Code** `Fix`، **Code** `Block`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `exposure-gate`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Complete`, then a **Code** node `Door`, then a **Code** node `Keys`, then a **Code** node `Access`, then a **Code** node `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `expose`, equals `fix`, equals `block`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Expose`, a **Code** node `Fix`, a **Code** node `Block`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nDoor (Code; after Complete):\n\n' + DOOR + '\n\n\nKeys (Code; after Door):\n\n' + KEYS + '\n\n\nAccess (Code; after Keys):\n\n' + ACCESS + '\n\n\nDecide (Code; after Access):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals expose · equals fix · equals block; Options → Fallback Output = Extra Output\n\n\nExpose (Code; output 1):\n\n' + EXPOSE + '\n\n\nFix (Code; output 2):\n\n' + FIX + '\n\n\nBlock (Code; output 3):\n\n' + BLOCK + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w41proj', path: 'exposure-gate', t: B('بوابة الكشف', 'The exposure gate'), sol: SOL, cases: CASES },
  test: [
    T(B('`$env.NAME` في عقدة Code بالإعدادات الافتراضية. اكتب رسالة الخطأ الإنجليزية (خمس كلمات).', '`$env.NAME` in a Code node with the default settings. Type the English error message (five words).'),
      ['access to env vars denied'], B('«access to env vars denied»: والمتغير `N8N_BLOCK_ENV_ACCESS_IN_NODE=false` يفتحه: فيقرأ الكود كل أسرار البيئة.', '“access to env vars denied”: the variable `N8N_BLOCK_ENV_ACCESS_IN_NODE=false` opening it: so the code reads all the environment’s secrets.')),
    T(B('كم بايتاً كان ملف `.n8n/config` الذي فيه مفتاح التشفير؟ (رقم)', 'How many bytes was the `.n8n/config` file holding the encryption key? (A number.)'),
      ['56'], B('56 بايت، نص واضح، مفتاح واحد من 32 حرفاً. ونسخة المجلد تحمل القفل والمفتاح.', '56 bytes, plain text, one key of 32 characters. The folder’s copy carrying the lock and the key.')),
    T(B('مفتاح في المجلد وآخر في البيئة. اكتب أول كلمتين من رسالة الخطأ الإنجليزية (بعد `Error: `).', 'A key in the folder and another in the environment. Type the first two words of the English error message (after `Error: `).'),
      ['Mismatching encryption'], B('«Mismatching encryption keys»: ورمز الخروج 1. n8n يرفض أن يكتب بمفتاح ويقرأ بآخر.', '“Mismatching encryption keys”: with exit code 1. n8n refusing to write with one key, reading with another.')),
    T(B('اكتب بالإنجليزية نص الرد على Webhook بـHeader Auth حين تغيب الترويسة أو تكون خاطئة (أربع كلمات، مع علامة التعجب).', 'Type in English the reply’s text for a Webhook with Header Auth when the header is absent or wrong (four words, with the exclamation mark).'),
      ['Authorization data is wrong!', 'Authorization data is wrong'], B('«Authorization data is wrong!» ورمز 403: والنص نفسه للحالتين.', '“Authorization data is wrong!” with code 403: the same text for the two cases.')),
    T(B('جسم طلب من 15 ميغابايت مرّ، ومن 17 رُفض. اكتب الحد الافتراضي بالميغابايت (رقم).', 'A request body of 15 megabytes passed, of 17 was refused. Type the default limit in megabytes (a number).'),
      ['16'], B('16 ميغابايت (`N8N_PAYLOAD_SIZE_MAX`). وإشعار طلب كيلوبايتات: فاضبطه على ما تحتاج.', '16 megabytes (`N8N_PAYLOAD_SIZE_MAX`). An order notice being kilobytes: so set it to what you need.')),
    T(B('كم إصداراً أحدث عدّ `n8n audit` في قسم «Outdated instance» على نسختنا؟ (رقم)', 'How many newer versions did `n8n audit` count in the “Outdated instance” section on our instance? (A number.)'),
      ['12'], B('12. فالسؤال: كم أتأخر، ومتى أحدّث؟ إصلاح أمني خلال أيام.', '12. So the question: how late am I, and when do I update? A security repair within days.')),
    T(B('في بوابة الكشف: حقيقة لم تُفحص. اكتب قيمة `status` في الرد.', 'In the exposure gate: a fact not checked. Type the `status` value in the reply.'),
      ['review'], B('`review`: المخرج الاحتياطي. لا أحد يقرر على ما لم يُفحص.', '`review`: the fallback output. Nobody deciding on what was not checked.'), { cs: 1 }),
    O(B('رتّب سلّم أماكن السر من الأسوأ.', 'Put the ladder of a secret’s places in order from the worst.'),
      [B('حقل في Workflow', 'A field in a workflow'), B('compose داخل Git', 'compose inside Git'), B('ملف `.env` على الخادم', 'A `.env` file on the server'), B('ملف سر بمتغير `_FILE`', 'A secret file with a `_FILE` variable'), B('خزنة أسرار', 'A secret store')],
      B('من يقرأ؟ وأين أدوّر؟ وهل أعرف إن قُرئ؟ ثلاثة أسئلة لكل درجة.', 'Who reads? Where do I rotate? Do I know when it was read? Three questions for each rung.')),
    O(B('رتّب ما تفعله حين تجد مفتاح مزوّد في المستودع.', 'Put in order what you do when you find a provider’s key in the repository.'),
      [B('ألغِه عند المزوّد', 'Revoke it at the provider'), B('أصدر مفتاحاً جديداً', 'Issue a new key'), B('حدّث الاعتماد واختبر', 'Update the credential and test'), B('ابحث أين استُعمل', 'Search where it was used'), B('نظّف تاريخ Git', 'Clean Git’s history')],
      B('مفتاح ملغى لا يضر: فالإلغاء أولاً يوقف الخطر في دقائق. وتنظيف التاريخ آخراً: المستودع نُسخ قبل أن تنتبه.', 'A revoked key harming nothing: so revoking first stops the danger in minutes. Cleaning the history last: the repository having been copied before you noticed.')),
    O(B('رتّب عقد بوابة الكشف.', 'Put the exposure gate’s nodes in order.'),
      [B('Guard: هل الطلب مقروء؟', 'Guard: is the request readable?'), B('Complete: هل كل الحقائق فُحصت؟', 'Complete: were all facts checked?'), B('Door: ما يلقاه الغريب', 'Door: what the stranger meets'), B('Keys: المفتاح والأقفال', 'Keys: the key and the locks'), B('Access ثم Decide', 'Access, then Decide')],
      B('الحقائق أولاً: بوابة تقرر على ناقص تقرر على تخمين.', 'The facts first: a gate deciding on the lacking deciding on a guess.')),
    Q(B('ما أثمن أصل في نسخة n8n؟', 'What is the most valuable asset in an n8n instance?'),
      [B('الاعتمادات: مفاتيح كل ما يتصل به', 'The credentials: the keys of everything connected to it'), B('ألوان العقد وترتيبها الجميل على اللوحة', 'The nodes’ colours and their pretty order on the canvas'), B('اسم النسخة', 'The instance’s name'), B('عدد الـ Workflows', 'The workflows’ count')],
      B('n8n حلقة مفاتيح. ثم القدرة على استعمالها، ثم البيانات المارّة.', 'n8n being a key ring. Then the power to use them, then the data passing through.')),
    Q(B('نسخة جديدة على عنوان عام قبل إنشاء حساب المالك. ما الخطر؟', 'A new instance on a public address before creating the owner account. What is the danger?'),
      [B('من يملأ صفحة الإعداد أولاً يصير المالك', 'Whoever fills the set-up page first becomes the owner'), B('لا خطر: النسخة لا تعمل حتى يُنشأ المالك', 'No danger: the instance not working until the owner is created'), B('تُحذف وحدها', 'It gets deleted by itself'), B('تبطؤ', 'It slows')],
      B('`showSetupOnFirstLoad` كان true. فالحساب قبل العنوان العام.', '`showSetupOnFirstLoad` was true. So the account before the public address.')),
    Q(B('ما مدى الضرر؟', 'What is the blast radius?'),
      [B('كل ما يسقط إن سقط شيء واحد', 'Everything falling when one thing falls'), B('المسافة بين الخادم وأقرب مركز بيانات آخر', 'The distance between the server and the nearest other data centre'), B('حجم قاعدة البيانات', 'The database’s size'), B('عدد المحررين', 'The editors’ count')],
      B('يحدد أين تضع جهدك: «إن اختُرق هذا، ماذا يسقط معه؟».', 'It sets where you put your effort: “when this is breached, what falls with it?”.')),
    Q(B('أي الفاعلين تبدأ بهم؟', 'Which actors do you start with?'),
      [B('الأكثر احتمالاً: الماسح والحساب المسروق والخطأ', 'The likeliest: the scanner, the stolen account and the mistake'), B('الأذكى: فريق يستهدفك بالاسم بأدوات خاصة', 'The cleverest: a team targeting you by name with special tools'), B('لا أحد', 'Nobody'), B('المزوّدين', 'The providers')],
      B('الأكثر احتمالاً ليس الأذكى. تسعة من عشرة من هؤلاء الثلاثة.', 'The likeliest is not the cleverest. Nine of ten being of these three.')),
    Q(B('Execute Command بالإعدادات الافتراضية. ماذا حدث؟', 'Execute Command with the default settings. What happened?'),
      [B('«Unrecognized node type»: غير محمَّلة', '“Unrecognized node type”: not loaded'), B('شغّلت الأمر وأعادت مخرجه كاملاً بلا أي قيد', 'It ran the command, returning its whole output with no limit'), B('طلبت كلمة مرور', 'It asked for a password'), B('حذفت الملفات', 'It deleted the files')],
      B('مستثناة افتراضياً. و`NODES_EXCLUDE=[]` أعادها: وقائمتك الخاصة تستبدل الافتراضية.', 'Excluded by default. `NODES_EXCLUDE=[]` brought it back: your own list replacing the default.')),
    Q(B('لماذا لا يُفتح قفل للجميع من أجل Workflow واحد يحتاجه؟', 'Why is a lock not opened for all for the sake of one workflow needing it?'),
      [B('كل من يعدّل Workflow يصير يملك الخادم', 'Everybody editing a workflow comes to own the server'), B('لأن n8n يتوقف عن العمل حين يُفتح أي قفل', 'As n8n stops working when any lock is opened'), B('لأنه أبطأ', 'As it is slower'), B('لا مانع', 'No bar to it')],
      B('مدى الضرر من «مشروع» إلى «كل شيء». والحل نسخة له وحده.', 'The blast radius from “a project” to “everything”. The fix being an instance for it alone.')),
    Q(B('لماذا تُحفظ نسخة المفتاح الرئيسي بعيداً عن نسخ قاعدة البيانات؟', 'Why is the master key’s copy kept away from the database’s copies?'),
      [B('من أخذ الاثنين أخذ كل اعتماد', 'Whoever took the two took every credential'), B('لأن النسخ الاحتياطية لا تقبل ملفات صغيرة', 'As backups never accept such small files'), B('ليكون أسرع', 'So it is faster'), B('لا يهم', 'It does not matter')],
      B('القفل والمفتاح لا يُحفظان معاً. ومجلد البيانات المنسوخ كاملاً يحملهما.', 'The lock and the key not being kept together. The data folder copied whole carrying the two.')),
    Q(B('ماذا يفعل `N8N_ENCRYPTION_KEY_FILE`؟', 'What does `N8N_ENCRYPTION_KEY_FILE` do?'),
      [B('n8n يقرأ المفتاح من ملف', 'n8n reads the key from a file'), B('يشفّر ملفات السجل كلها بمفتاح جديد كل يوم', 'It encrypts all the log files with a new key every day'), B('يحذف المفتاح', 'It deletes the key'), B('يصدّر الاعتمادات', 'It exports the credentials')],
      B('القيمة لا تظهر في قائمة المتغيرات. درجة ثالثة في السلّم.', 'The value not showing in the variables’ list. A third rung on the ladder.')),
    Q(B('الخزنة تضيف عموداً فارغاً في كل الدرجات تحتها. ما هو؟', 'The store adds a column empty on all rungs under it. What is it?'),
      [B('هل أعرف إن قُرئ السر', 'Whether I know the secret was read'), B('كم مرة أُعيد تشغيل الخادم هذا الشهر', 'How often the server was restarted this month'), B('حجم السر', 'The secret’s size'), B('لونه', 'Its colour')],
      B('أثر لكل قراءة، وتدوير في مكان واحد. (الأسرار الخارجية في n8n مرخّصة: لم نشغّلها.)', 'A trace of every read, and rotating in one place. (External secrets in n8n being licensed: we did not run it.)')),
    Q(B('ما القيمة النائبة عند الفاحص؟', 'What is the placeholder for the scanner?'),
      [B('`${NAME}` أو الفارغ: ليست سراً', '`${NAME}` or the empty: no secret'), B('أي قيمة أقصر من مئة حرف مهما كانت', 'Any value shorter than a hundred characters whatever it is'), B('كل ما يبدأ بحرف', 'All that starts with a letter'), B('لا قيم نائبة', 'No placeholders')],
      B('فاحص يصرخ على كل شيء يُعطَّل. ولا يطبع ما وجده كاملاً.', 'A scanner shouting at everything getting turned off. Not printing what it found whole.')),
    Q(B('لم ننشئ حساباً هذا الأسبوع. ماذا يعني ذلك لدرس الهوية؟', 'We created no account this week. What does that mean for the identity lesson?'),
      [B('أغلبه من الوثائق، وقلنا ذلك', 'Most of it is from the docs, we saying so'), B('أنه قيس كله على حساب المالك الحقيقي لنسخة إنتاج', 'That it was all measured on a production instance’s real owner account'), B('أنه خاطئ', 'That it is wrong'), B('لا شيء', 'Nothing at all')],
      B('ما قسناه: 401، وحقول `/rest/settings`. والأدوار والمشاريع والدخول الموحّد من الوثائق.', 'What we measured: 401, and the `/rest/settings` fields. The roles, the projects and single sign-on being from the docs.')),
    Q(B('«عضو» شُورك معه اعتماد قاعدة البيانات بصلاحية كتابة. ماذا يستطيع؟', '“A member” was shared the database’s credential with write power. What can they do?'),
      [B('كل ما يستطيعه الاعتماد، بWorkflow يبنيه', 'All the credential can, with a workflow they build'), B('لا شيء: الأعضاء لا يشغّلون Workflows أبداً', 'Nothing: members never running workflows'), B('قراءة قيمته فقط', 'Reading its value only'), B('حذف النسخة', 'Deleting the instance')],
      B('التعديل يساوي الاستعمال. فالصلاحية الحقيقية: أي الاعتمادات يصل إليها.', 'Editing equals using. So the real permission: which credentials they reach.')),
    Q(B('لماذا المالك ليس حساب العمل اليومي؟', 'Why is the owner no daily-work account?'),
      [B('أقوى حساب لا يُعرَّض لكل رابط يُضغط', 'The strongest account is not exposed to every link pressed'), B('لأن المالك لا يستطيع بناء Workflows في n8n', 'As the owner cannot build any workflows in n8n itself'), B('لأنه أبطأ', 'As it is slower'), B('لا سبب', 'For no cause')],
      B('اثنان يصلان إليه من خزنة، وكل فتح يُسجَّل. والبقية أعضاء.', 'Two reaching it from a vault, every opening being recorded. The rest being members.')),
    Q(B('حاسوب ضاع وجلسة n8n مفتوحة فيه. ماذا تفعل؟', 'A computer was lost with an n8n session open in it. What do you do?'),
      [B('تغيّر كلمة المرور وتنهي الجلسات فوراً', 'You change the password, ending the sessions at once'), B('تنتظر أن تنتهي الجلسة وحدها بعد أيام', 'You wait for the session to end by itself after days'), B('لا شيء', 'Nothing at all'), B('تحذف الـ Workflows', 'You delete the workflows')],
      B('جلسة مفتوحة حساب مفتوح بلا كلمة ولا رمز. والحاسوب يُقفل ويُشفَّر: سياسة أجهزة.', 'An open session being an open account with neither a password nor a code. The computer being locked and encrypted: a devices’ policy.')),
    Q(B('كم مرة تُراجَع الصلاحيات، وماذا تجد؟', 'How often are permissions reviewed, and what do you find?'),
      [B('كل ربع سنة: ودائماً شيئاً', 'Every quarter: always a thing'), B('مرة عند إنشاء النسخة، ثم لا حاجة بعدها', 'Once on creating the instance, then no need after it'), B('أبداً', 'Never'), B('كل ساعة', 'Every hour')],
      B('حساب لمشروع انتهى، ومتعاقد غادر، ومشاركة «مؤقتة». الثغرات تبقى، لا تُفتح.', 'An account for a project that ended, a contractor who left, and a “temporary” sharing. The holes staying, not being opened.')),
    Q(B('الرد على GET خاطئ حمل `stacktrace`. ما العلاج؟', 'The reply to a wrong GET carried `stacktrace`. What is the remedy?'),
      [B('وسيط يبدّل صفحات الخطأ، ورسائلك أنت من الـ Workflow', 'A proxy swapping the error pages, and your own messages from the workflow'), B('حذف كل الـ Webhooks التي تستقبل بطريقة POST', 'Deleting all the Webhooks that receive with the POST method'), B('لا علاج', 'No remedy'), B('مستوى سجل debug', 'The debug log level')],
      B('نسختك لا تقول للغريب أنها n8n وما شكل كودها. (الوسيط لم نشغّله.)', 'Your instance not telling the stranger it is n8n and what its code looks like. (The proxy we did not run.)')),
    Q(B('لماذا خيار Raw Body في Webhook موقَّع؟', 'Why the Raw Body option in a signed Webhook?'),
      [B('التوقيع يُحسب على البايتات كما أُرسلت', 'The signature is computed on the bytes as sent'), B('لأنه يجعل الطلب أصغر بعشر مرات', 'As it makes the request ten times smaller'), B('لأنه يشفّر الجسم', 'As it encrypts the body'), B('لا حاجة له', 'No need for it')],
      B('مسافة واحدة مضافة كسرت التطابق. وإعادة الكتابة بـ`JSON.stringify` تفعل مثلها.', 'One added space broke the match. Writing again with `JSON.stringify` doing the like.')),
    Q(B('لماذا لا تتوقف مقارنة الرمز عند أول حرف مختلف؟', 'Why does the token’s comparing not stop at the first differing character?'),
      [B('التوقف المبكر يسرّب بالزمن كم حرفاً صح', 'The early stop leaks by time how many characters were right'), B('لأن JavaScript لا يستطيع المقارنة حرفاً حرفاً', 'As JavaScript cannot compare character by character'), B('ليكون أبطأ', 'So it is slower'), B('لا سبب', 'For no cause')],
      B('تمر على كل الأحرف، وتجمع الاختلافات، وتحكم في الآخر.', 'Passing over all characters, gathering the differences, judging at the end.')),
    Q(B('n8n لا يحدّ عدد طلبات الـ Webhook في الثانية. أين الحد؟', 'n8n does not limit the Webhook’s requests a second. Where is the limit?'),
      [B('عند الوسيط، والرمز قبل كل شيء', 'At the proxy, the token before everything'), B('في عقدة Code بحلقة تعدّ الطلبات', 'In a Code node with a loop counting the requests'), B('في Redis', 'In Redis'), B('لا يحتاج حداً', 'It needs no limit')],
      B('طلب بلا رمز يُرفض قبل أن يصير تنفيذاً. ومن يغرق الباب يغرق العمّال.', 'A request with no token being refused before becoming an execution. Whoever floods the door flooding the workers.')),
    Q(B('`typeof fetch` غير معرَّف في Code. هل يعني أن الكود لا يطلب عناوين؟', '`typeof fetch` is not defined in Code. Does it mean the code asks no addresses?'),
      [B('لا: `this.helpers.httpRequest` موجودة', 'No: `this.helpers.httpRequest` being there'), B('نعم: الكود معزول تماماً عن أي شبكة', 'Yes: the code being wholly isolated from any network'), B('فقط العناوين العامة', 'Only the public addresses'), B('فقط بترخيص', 'Only with a licence')],
      B('وعقدة HTTP Request دائماً هناك. فالحد في فحص العنوان وقاعدة الشبكة.', 'The HTTP Request node always being there. So the limit being in checking the address and the network rule.')),
    Q(B('ما عقدة المجتمع من جهة الأمن؟', 'What is a community node from security’s side?'),
      [B('كود غريب يُحمَّل داخل n8n ويرى ما يراه', 'Strange code loaded inside n8n, seeing what it sees'), B('إضافة معزولة في صندوق لا تصل إلى شيء', 'An add-on isolated in a box reaching nothing'), B('ملف نصي', 'A text file'), B('اعتماد', 'A credential')],
      B('شريك في المفاتيح. مراجعة، وإصدار مثبَّت، أو تعطيل التثبيت كله.', 'A partner in the keys. A review, a pinned version, or turning the installing off altogether.')),
    Q(B('كيف تتأكد أن منفذ Redis غير مكشوف؟', 'How do you make sure the Redis port is not exposed?'),
      [B('تطلبه من الخارج، من شبكة أخرى', 'You ask it from outside, from another network'), B('تقرأ ملف compose وتثق بما فيه', 'You read the compose file, trusting what is in it'), B('تسأل زميلاً', 'You ask a colleague'), B('لا تتأكد', 'You do not make sure')],
      B('خادمك أنت فقط. وبعد كل تغيير في الإعداد: سطر واحد يفتح ما أغلقته سنة.', 'Your own server only. After every change in the setup: one line opening what you closed for a year.')),
    Q(B('من يضيف `Strict-Transport-Security`؟', 'Who adds `Strict-Transport-Security`?'),
      [B('الوسيط، بعد أن يعمل HTTPS', 'The proxy, after HTTPS works'), B('n8n نفسه، في كل رد وعلى أي اتصال', 'n8n itself, in every reply and on any connection'), B('المتصفح', 'The browser'), B('Redis', 'Redis')],
      B('لم تكن في رد نسختنا المحلية. وn8n أرسل `nosniff` و`no-referrer` بنفسه.', 'Not in our local instance’s reply. n8n sent `nosniff` and `no-referrer` itself.')),
    Q(B('إصلاح أمني صدر أمس. متى تحدّث؟', 'A security repair was released yesterday. When do you update?'),
      [B('خلال أيام: سباق مع الماسحات', 'Within days: a race with the scanners'), B('في التحديث السنوي الكبير القادم', 'In the coming big yearly update'), B('أبداً', 'Never'), B('بعد ستة أشهر', 'After six months')],
      B('الإصلاح يصف الثغرة للجميع. وسلّم الاختبار ما يجعل التحديث السريع ممكناً.', 'The repair describing the hole to all. The test ladder being what makes the quick update possible.')),
    Q(B('أي مصدر تدقيق يقول إن أحداً عدّل الإنتاج باليد؟', 'Which auditing source says somebody edited production by hand?'),
      [B('تقرير الانحراف عن Git', 'The drift report against Git'), B('لوحة المقاييس بعدّادات التنفيذ', 'The metrics’ board with the execution counters'), B('الفحص التركيبي', 'The synthetic check'), B('لا مصدر', 'No source')],
      B('وهذا ما يفعله من دخل بلا إذن. فالانحراف تنبيه أمني.', 'This being what whoever entered without leave does. So drift is a security alert.')),
    Q(B('ما الذي لا تعرفه عن المحرر بلا ترخيص، كما قلنا؟', 'What do you not know about the editor without a licence, as we said?'),
      [B('من سجّل الدخول ومن فتح أي اعتماد', 'Who signed in and who opened which credential'), B('عدد التنفيذات الناجحة والفاشلة لكل Workflow', 'The count of passing and failing executions for each workflow'), B('إصدار n8n', 'n8n’s version'), B('حجم قاعدة البيانات', 'The database’s size')],
      B('n8n يرسل هذه الأحداث في خططه المدفوعة: لم نشغّله. وعندك خمسة مصادر بلا ترخيص.', 'n8n sending these events in its paid plans: we did not run it. You having five sources with no licence.')),
    Q(B('المهندس الذي أدخل الاعتمادات غادر. ما أكثر خطوة تُنسى؟', 'The engineer who entered the credentials left. What is the most forgotten step?'),
      [B('تدوير ما عرف قيمته', 'Rotating what they knew the value of'), B('إغلاق حسابه في n8n في اليوم نفسه', 'Closing their n8n account on the same day'), B('شكره', 'Thanking them'), B('حذف الـ Workflows', 'Deleting the workflows')],
      B('القيمة في رأسه أو ملفاته. وإغلاق الحساب لا يمحوها.', 'The value being in their head or their files. Closing the account not erasing it.')),
    Q(B('في بوابة الكشف: قفل `env access` مفتوح. لماذا «حرج»؟', 'In the exposure gate: the `env access` lock is open. Why “critical”?'),
      [B('الكود يقرأ أسرار البيئة، ومنها المفتاح الرئيسي', 'The code reads the environment’s secrets, the master key too'), B('لأنه يجعل كل تنفيذ أبطأ بعشر مرات على الأقل', 'As it makes every single execution ten times slower'), B('ليس حرجاً', 'It is not critical'), B('لأنه يحذف السجل', 'As it deletes the log')],
      B('قسناه: `$env` أعاد قيمة متغير سري. وقفل `file access` مشكلة، لا حرج.', 'We measured it: `$env` returning a secret variable’s value. The `file access` lock being a problem, not critical.')),
    Q(B('في بوابة الكشف: نسخة فيها حرج، وحقيقة واحدة لم تُفحص. ما الرد؟', 'In the exposure gate: an instance holding a critical thing, and one fact not checked. What is the reply?'),
      [B('`review`: الناقص أولاً', '`review`: the lacking first'), B('`block`: فالحرج يكفي دون أي فحص آخر', '`block`: the critical being enough with no other check'), B('`expose`', '`expose`'), B('`fix`', '`fix`')],
      B('البوابة لا تحكم على نصف صورة. وبعد أن تكتمل: `block`.', 'The gate not judging half a picture. After it completes: `block`.')),
    Q(B('`expose` في بوابة الكشف. هل النسخة «آمنة»؟', '`expose` in the exposure gate. Is the instance “secure”?'),
      [B('لم نجد شيئاً مما نفحصه اليوم', 'We found nothing of what we check today'), B('نعم، إلى الأبد، ولا حاجة لفحص آخر', 'Yes, for ever, with no need for another check'), B('لا', 'No'), B('غير معروف', 'Not known')],
      B('والفحص يُعاد بعد كل تغيير في الإعداد. الأمن ورقة تُراجَع، لا ختم.', 'The check being repeated after every change in the setup. Security being a sheet reviewed, not a stamp.')),
    Q(B('ورثت نسخة n8n من فريق آخر. ما أول فحص؟', 'You inherited an n8n instance from another team. What is the first check?'),
      [B('أي الأقفال الخمسة فُتح، ولماذا', 'Which of the five locks was opened, and why'), B('لون الواجهة وهل يطابق هوية الشركة الجديدة', 'The interface’s colour and whether it matches the new company’s identity'), B('عدد العقد', 'The nodes’ count'), B('اسم الخادم', 'The server’s name')],
      B('متغير واحد يحوّل من يعدّل Workflow إلى من يملك الخادم. وقد أُضيف قبل سنوات لسبب نُسي.', 'One variable turning whoever edits a workflow into whoever owns the server. It may have been added years ago for a forgotten cause.')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('n8n جاء مغلقاً: وما وُجد مفتوحاً فتحه إنسان', 'n8n came closed: what was found open was opened by a human'), B('الأمن يُشترى أداةً واحدة تحل كل شيء دفعة', 'Security is bought as one tool solving everything in one go'), B('n8n غير آمن', 'n8n is not secure'), B('لا خيط', 'No thread')],
      B('بمتغير أو بإهمال. فالأمن ورقة تُكتب، وأقفال لا تُفتح، وقوائم تُراجَع.', 'With a variable or by neglect. So security is a sheet written, locks not opened, and lists reviewed.'))
  ]
};
