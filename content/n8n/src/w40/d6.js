// n8n week 40, day 6 — the review of month 10 (weeks 37 to 40), the month project "the on-call desk", and
// the 42-question test.
// The project pages nobody and touches no instance: what the monitoring saw (the signal), what changed
// lately (the context) and who is affected (the impact) arrive in the request, so that the first decision
// of the person on call can be tested on a real n8n with fixed cases. It joins the month: a node package
// rolled out (week 37), a promotion that can be undone by importing the previous tag (week 38), capacity
// (week 39), and a signal that is believed only on enough events, graded by impact (week 40). The limits
// in it (5% errors, 100 events, 60 seconds of waiting, 60 minutes for "lately") are examples; the text
// says so.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { signal, context, impact } = $json.body;

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// ---- a desk that cannot read the request wakes nobody on a guess ----
if (!object(signal) || !object(impact)) throw new Error('Invalid input');

return { json: { signal, impact, context: object(context) ? context : {} } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const SIGNAL = String.raw`const { signal } = $json;

const number = value => typeof value === 'number' && Number.isFinite(value);
const total = number(signal.total) ? signal.total : 0;
const failing = number(signal.errorPct) && signal.errorPct >= 5;

// symptoms: what a user would feel (Tuesday), not causes
const symptoms = [];
if (signal.syntheticOk === false) symptoms.push('down');                       // the real request from outside failed
if (failing && total >= 100) symptoms.push('errors');                          // a ratio needs enough events
if (number(signal.waitSeconds) && signal.waitSeconds >= 60) symptoms.push('slow');   // the queue, not the CPU (week 39)
if (signal.paidLastTwoHours === 0 && signal.daytime === true) symptoms.push('silent'); // a zero where there is never a zero

// 1 failure of 3 requests is 33% and means nothing
const thin = failing && total < 100;

return { json: { ...$json, symptoms, thin } };`;
const GRADE = String.raw`const { impact, symptoms } = $json;

const affected = typeof impact.affectedPct === 'number' ? impact.affectedPct : 0;

// the grade follows the impact on people, never the cause (Thursday)
let severity = 0;
if (impact.dataLeak === true || impact.dataLoss === true || impact.allStopped === true) severity = 1;
else if (affected >= 5 || (impact.degraded === true && impact.workaround !== true)) severity = 2;
else if (affected > 0 || impact.degraded === true || impact.backlogGrowing === true) severity = 3;

// not doing its work at all is grade 1, whatever the form says
if (symptoms.includes('down')) severity = 1;
// a symptom with no known impact yet is still worth a look today
if (severity === 0 && symptoms.length > 0) severity = 3;

return { json: { ...$json, severity } };`;
const LEVER = String.raw`const { symptoms, context } = $json;

const lately = minutes => typeof minutes === 'number' && minutes >= 0 && minutes <= 60;

// stop the bleeding first: the cheapest lever that fits, never a guess
let lever = null;
if (symptoms.length > 0) {
  if (lately(context.promotedMinutesAgo)) lever = 'roll back the workflows';             // import the previous tag (week 38)
  else if (lately(context.packageMinutesAgo)) lever = 'roll back the node package';      // the previous package version (week 37)
  else if (symptoms.includes('down')) lever = 'restart what exited';                      // and ask why it did not return alone (week 39)
  else if (symptoms.length === 1 && symptoms[0] === 'slow') lever = 'add capacity';       // sound work, a growing queue (week 39)
}

return { json: { ...$json, lever } };`;
const DECIDE = String.raw`const { severity, lever, thin } = $json;

// one decision. Whatever is not named here goes to the Switch's fallback: a person decides.
let route = 'escalate';
if (severity === 0) route = thin ? 'ticket' : 'quiet';
else if (severity === 3) route = 'ticket';
else if (lever !== null) route = 'act';

return { json: { ...$json, route } };`;
const ACT = String.raw`// wake the person on call WITH the first step: stop the bleeding, then look for the cause
return { json: { status: 'act', severity: $json.severity, page: true, lever: $json.lever, updateMinutes: $json.severity === 1 ? 30 : 60, symptoms: $json.symptoms } };`;
const TICKET = String.raw`// today, not tonight
return { json: { status: 'ticket', severity: $json.severity, symptoms: $json.symptoms, thin: $json.thin } };`;
const QUIET = String.raw`// nothing a user would feel, nobody affected: say nothing
return { json: { status: 'quiet' } };`;
const ESCALATE = String.raw`// the fallback output: grave, and no known first step. A person is woken to decide.
return { json: { status: 'escalate', severity: $json.severity, page: true, symptoms: $json.symptoms, why: 'no known lever', alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Signal', code: SIGNAL },
  { name: 'Grade', code: GRADE },
  { name: 'Lever', code: LEVER },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('act'), rule('ticket'), rule('quiet')],
    outs: [[{ name: 'Act', code: ACT }], [{ name: 'Ticket', code: TICKET }], [{ name: 'Quiet', code: QUIET }]],
    fallback: [{ name: 'Escalate', code: ESCALATE }] }
];
const CALM = { errorPct: 0.4, total: 5000, waitSeconds: 2, syntheticOk: true, paidLastTwoHours: 14, daytime: true };
const sig = change => Object.assign({}, CALM, change || {});
const body = (signal, impact, context) => Object.assign({ signal, impact }, context === undefined ? {} : { context });
const act = (severity, lever, symptoms) => ({ status: 'act', severity, page: true, lever, updateMinutes: severity === 1 ? 30 : 60, symptoms });
const escalate = (severity, symptoms) => ({ status: 'escalate', severity, page: true, symptoms, why: 'no known lever', alert: true });
const FIRST = body(sig({ errorPct: 40 }), { affectedPct: 40 }, { promotedMinutesAgo: 12 });
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [body(CALM, {}), { status: 'quiet' }],
  [FIRST, act(2, 'roll back the workflows', ['errors'])],
  [body(sig({ errorPct: 40 }), { allStopped: true, affectedPct: 100 }, { promotedMinutesAgo: 12 }), act(1, 'roll back the workflows', ['errors'])],
  [body(sig({ errorPct: 40 }), { affectedPct: 40 }, { promotedMinutesAgo: 300, packageMinutesAgo: 30 }), act(2, 'roll back the node package', ['errors'])],
  [body(sig({ errorPct: 40 }), { affectedPct: 40 }, { promotedMinutesAgo: 20, packageMinutesAgo: 30 }), act(2, 'roll back the workflows', ['errors'])],
  [body(sig({ waitSeconds: 120 }), { degraded: true }), act(2, 'add capacity', ['slow'])],
  [body(sig({ syntheticOk: false }), {}), act(1, 'restart what exited', ['down'])],
  [body(sig({ syntheticOk: false }), {}, { promotedMinutesAgo: 5 }), act(1, 'roll back the workflows', ['down'])],
  [body(sig({ paidLastTwoHours: 0 }), { allStopped: true }, { promotedMinutesAgo: 20 }), act(1, 'roll back the workflows', ['silent'])],
  [body(sig({ errorPct: 40, waitSeconds: 120 }), { affectedPct: 10 }), escalate(2, ['errors', 'slow'])],
  [body(sig({ errorPct: 40 }), { affectedPct: 40 }), escalate(2, ['errors'])],
  [body(sig({ errorPct: 40 }), { affectedPct: 40 }, { promotedMinutesAgo: 61 }), escalate(2, ['errors'])],
  [body(CALM, { dataLeak: true }), escalate(1, [])],
  [body(sig({ paidLastTwoHours: 0 }), { allStopped: true }), escalate(1, ['silent'])],
  [body(sig({ paidLastTwoHours: 0 }), {}), { status: 'ticket', severity: 3, symptoms: ['silent'], thin: false }],
  [body(sig({ errorPct: 6, total: 150 }), {}), { status: 'ticket', severity: 3, symptoms: ['errors'], thin: false }],
  [body(sig({ errorPct: 33.3, total: 3 }), {}), { status: 'ticket', severity: 0, symptoms: [], thin: true }],
  [body(CALM, { backlogGrowing: true }), { status: 'ticket', severity: 3, symptoms: [], thin: false }],
  [body(sig({ waitSeconds: 90 }), { degraded: true, workaround: true, affectedPct: 2 }), { status: 'ticket', severity: 3, symptoms: ['slow'], thin: false }],
  [body(sig({ paidLastTwoHours: 0, daytime: false }), {}), { status: 'quiet' }],
  [{ signal: CALM }, INVALID_REPLY],
  [{ impact: {} }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الشهر العاشر ومشروعه', 'Month 10 review and project'),
  goal: B('تراجع شهر «n8n من الداخل»: العقد المخصصة، والإدارة بالكود، والأداء، والمراقبة. وتبني «مكتب المناوبة»: مدخل واحد يقرر أول خطوة حين يرن التنبيه. ثم تختبر نفسك. الأسبوع 41 يُفتح عند 70% أو أكثر.',
    'Review the month of “n8n from the inside”: custom nodes, managing with code, performance, and monitoring. Build “the on-call desk”: one entry deciding the first step when the alert rings. Then test yourself. Week 41 opens at 70% or more.'),
  review: [
    B('الأسبوع 37 (العقد المخصصة): العقدة كود يُحمَّل داخل n8n: فما تكتبه تتحمله النسخة كلها. حزمة بقسم `n8n` في `package.json`، تُترجم إلى `dist`، وتُحمَّل بـ`N8N_CUSTOM_EXTENSIONS` باسم `CUSTOM.` ثم اسمها. وصف قبل الكود: العقدة التصريحية بلا دالة. والاعتماد يضيف المفتاح بنفسه. والتغيير الكاسر إصدار جديد، والقديم يبقى. وملف واحد مكسور أوقف كل أوامر n8n: فالحزمة تُفحص قبل أن تقترب.', 'Week 37 (custom nodes): the node is code loaded inside n8n: so what you write, the whole instance bears. A package with an `n8n` section in `package.json`, compiled into `dist`, loaded with `N8N_CUSTOM_EXTENSIONS` under the name `CUSTOM.`, then its name. A description before code: the declarative node with no function. The credential adding the key itself. A breaking change being a new version, the old staying. One broken file stopped every n8n command: so the package is checked before it comes near.'),
    B('الأسبوع 38 (الإدارة بالكود): حال n8n ملفات في Git. التصدير المنسَّق يجعل الفرق مقروءاً، والمنظِّف يزيل ما يصنعه n8n لكل نسخة. والملف واحد في كل البيئات: والاستيراد يحدّث بالمعرّف: فالنقل والعودة استيراد. والاختلاف خارج الملف: اعتماد بالمعرّف نفسه. واستيراد ناجح لا يعني Workflow يعمل: ففحص مسبق. وسلّم اختبار: ملفات، ثم `n8n execute`، ثم حالات. ولم ننشئ مفتاح API: وقلنا ذلك.', 'Week 38 (managing with code): n8n’s state being files in Git. The pretty export makes the diff readable, the normaliser removing what n8n makes for each instance. The file is one in every environment: importing updating by the identifier: so promoting and going back are importing. The difference being outside the file: a credential with the same identifier. A successful importing not meaning a workflow that works: so a preflight. A test ladder: files, then `n8n execute`, then cases. We created no API key: saying so.'),
    B('الأسبوع 39 (الأداء): الأداء يُقاس. Redis يحمل تذكرة، وPostgres يحمل الحقيبة. الحساب لا يتداخل داخل worker: فرافعته workers. والانتظار رافعته التزامن: وحد مشغّل الكود كان الأصغر. ونقطة التشبع حيث يتوقف الإنجاز عن الزيادة. والاختبار نفسه أعطى 26 ثم 9.5: فثلاث مرات والمدى. وأرخص التحسين في الـ Workflow: تنفيذات أقل، ورد مبكر، وبيانات أقل. والمقتول يترك `crashed` ولا يُعاد.', 'Week 39 (performance): performance is measured. Redis carries a ticket, Postgres carries the luggage. Computing does not overlap inside a worker: so its lever is workers. Waiting having the concurrency as its lever: the code runner’s limit being the smallest. The saturation point being where the output stops rising. The same test gave 26, then 9.5: so three times and the range. The cheapest improvement being in the workflow: fewer executions, an early reply, and less data. The killed one leaves `crashed`, not being run again.'),
    B('الأسبوع 40 (السجلات والمقاييس): سجل n8n يحكي عن n8n، لا عن عملك: تنفيذ ناجح لا يكتب سطراً بالمستوى الافتراضي، والفاشل سطراه بلا رقم تنفيذ، و`console.log` لا مكان له. فسجل أعمال تكتبه أنت. والعدّاد يُطرح ولا يُقرأ: 44 بدأت و4 فشلت: 9.1%. والمدرّج تراكمي وتقديره بدقة حدوده. ولوحة من أربع إشارات، وخامسة بلغة العمل. ورقم الطلب ليس ملصقاً.', 'Week 40 (logs and metrics): n8n’s log tells about n8n, not about your business: a successful execution writing no line at the default level, the failing one’s two lines having no execution number, `console.log` having no place. So a business log you write yourself. The counter is subtracted, not read: 44 started and 4 failed: 9.1%. The histogram being cumulative, its estimate as fine as its limits. A board of four signals, a fifth in the business’s language. The order’s number being no label.'),
    B('الأسبوع 40 (التنبيه والتتبع والحوادث): هدف من جهة المستخدم، وميزانية خطأ، وتنبيه على سرعة حرقها لا على كل خطأ. و`/healthz` قال 200 والـ Webhook يُرفض: ففحص تركيبي ينتظر آخر عقدة. ورقم الطلب يُلصق على التنفيذ في أول عقدة: ومنه إلى التنفيذ في استعلام. وفي الحادث: الدرجة بالأثر، والنزيف قبل السبب، وأربع جمل للناس، ومراجعة بلا لوم تنتهي بأفعال.', 'Week 40 (alerts, tracing and incidents): a target from the user’s side, an error budget, and an alert on how fast it burns, not on every error. `/healthz` said 200 with the Webhook being refused: so a synthetic check awaiting the last node. The order’s number is stuck on the execution at the first node: from it to the execution in one query. In the incident: the grade by the impact, the bleeding before the cause, four sentences for people, and a blameless review ending with actions.'),
    B('خيط الشهر: n8n نظام يُهندَس كأي نظام: تكتب له كوداً يتحمله، وتحفظ حاله في ملفات تُراجَع، وتقيس حدوده بنفسك، وتراه من الخارج قبل أن يراه الزبون. وفي كل أسبوع القاعدة نفسها: **افحص قبل أن تفعل، وقس قبل أن تصدّق.** وكل ما قسناه كان على جهاز واحد، بلا حساب ولا مفتاح ولا تنزيل جديد: وما لم نشغّله قلناه في مكانه.', 'The month’s thread: n8n being a system engineered like any system: you write for it code it bears, keep its state in reviewed files, measure its limits yourself, and see it from outside before the customer sees it. In every week the same rule: **check before you act, and measure before you believe.** Everything we measured was on one machine, with no account, no key and no new download: what we did not run we said in its place.')
  ],
  project: B('مشروع الشهر: «مكتب المناوبة». التنبيه رنّ. وأول دقيقة تقرر الساعة: فالمكتب يقرر **أول خطوة**، من إشارات لا من تخمين. **تنبيه:** المشروع لا يوقظ أحداً ولا يلمس نسخة: ما رأته المراقبة يصل في الطلب، والحدود فيه أمثلة. **Webhook** (POST، المسار `oncall-desk`) يستقبل: `signal` (`errorPct` و`total` و`waitSeconds` و`syntheticOk` و`paidLastTwoHours` و`daytime`)، و`impact` (`allStopped` و`dataLoss` و`dataLeak` و`degraded` و`workaround` و`backlogGrowing` و`affectedPct`)، و`context` (اختياري: `promotedMinutesAgo` و`packageMinutesAgo`). ثم: **Guard**، ومخرج خطئه إلى **Invalid**. **Signal**: الأعراض: `down` (الفحص التركيبي فشل)، و`errors` (5% فأكثر **على مئة حدث على الأقل**)، و`slow` (انتظار 60 ثانية فأكثر)، و`silent` (لا طلب مدفوع منذ ساعتين نهاراً). **Grade**: الدرجة بالأثر: و`down` درجة أولى دائماً: وعَرَض بلا أثر معروف درجة ثالثة. **Lever**: أول رافعة: نقل في آخر ساعة: `roll back the workflows`. وإلا حزمة عقد في آخر ساعة: `roll back the node package`. وإلا `down`: `restart what exited`. وإلا بطء وحده: `add capacity`. **Decide**: `quiet`، أو `ticket` (درجة ثالثة، أو نسبة على أحداث قليلة)، أو `act` (درجة أولى أو ثانية ولها رافعة). **Route** (Switch) بثلاث قواعد، ومخرجه الاحتياطي إلى **Escalate**: خطير ولا رافعة معروفة: إنسان يُوقَظ ليقرر.',
    'The month project: “The on-call desk”. The alert rang. The first minute decides the hour: so the desk decides **the first step**, from signals, not from a guess. **Mind:** the project wakes nobody, touching no instance: what monitoring saw arrives in the request, the limits in it being examples. A **Webhook** (POST, path `oncall-desk`) receives: `signal` (`errorPct`, `total`, `waitSeconds`, `syntheticOk`, `paidLastTwoHours` and `daytime`), `impact` (`allStopped`, `dataLoss`, `dataLeak`, `degraded`, `workaround`, `backlogGrowing` and `affectedPct`), and `context` (optional: `promotedMinutesAgo` and `packageMinutesAgo`). Then: **Guard**, its error output going to **Invalid**. **Signal**: the symptoms: `down` (the synthetic check failed), `errors` (5% or more **over a hundred events at least**), `slow` (a wait of 60 seconds or more), and `silent` (no paid order for two hours in the daytime). **Grade**: the grade by the impact: `down` being always the first grade: a symptom with no known impact being the third grade. **Lever**: the first lever: a promotion in the last hour: `roll back the workflows`. Otherwise a node package in the last hour: `roll back the node package`. Otherwise `down`: `restart what exited`. Otherwise a slowness alone: `add capacity`. **Decide**: `quiet`, or `ticket` (the third grade, or a ratio over few events), or `act` (the first or second grade having a lever). **Route** (a Switch) has three rules, its fallback output going to **Escalate**: grave with no known lever: a person being woken to decide.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الثلاث والعشرين.', 'The “Check every case” button below passes all twenty-three cases.'),
    B('40% فشل على خمسة آلاف، ونقل قبل 12 دقيقة، و40% من الزبائن: `act`، والرافعة `roll back the workflows`، وتحديث كل 60 دقيقة. وإن توقف كل شيء: الدرجة 1 و30 دقيقة.', '40% failure over five thousand, a promotion 12 minutes ago, and 40% of customers: `act`, the lever being `roll back the workflows`, an update every 60 minutes. When everything stopped: grade 1 and 30 minutes.'),
    B('حزمة عقد قبل 30 دقيقة ولا نقل حديثاً: `roll back the node package`. والاثنان حديثان: الـ Workflows أولاً.', 'A node package 30 minutes ago with no recent promotion: `roll back the node package`. Both being recent: the workflows first.'),
    B('الفحص التركيبي فشل ولا شيء تغيّر: درجة 1 و`restart what exited`. وبطء وحده بلا تغيير: `add capacity`.', 'The synthetic check failed with nothing having changed: grade 1 and `restart what exited`. A slowness alone with no change: `add capacity`.')
    ,
    B('فشل واحد من ثلاثة طلبات: `ticket` و`thin` يساوي true: لا أحد يُوقَظ. وصفر طلبات مدفوعة **ليلاً**: `quiet`.', 'One failure of three requests: `ticket` with `thin` equal to true: nobody being woken. Zero paid orders **at night**: `quiet`.'),
    B('أخطاء كثيرة ولا تغيير حديث، أو نقل قبل 61 دقيقة: `escalate`: لا رافعة تُخمَّن. وتسرّب بيانات بلا أي عَرَض: `escalate` بدرجة 1.', 'Many errors with no recent change, or a promotion 61 minutes ago: `escalate`: no lever being guessed. A data leak with no symptom at all: `escalate` with grade 1.'),
    B('كل شيء أخضر وصفر طلبات مدفوعة نهاراً: `silent`: `ticket` إن لم يُعرف الأثر، و`act` إن توقف كل شيء وكان نقل حديث.', 'Everything green with zero paid orders in the daytime: `silent`: `ticket` when the impact is not known, `act` when everything stopped with a recent promotion.'),
    B('في مجلد `w40`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/oncall-desk.cases.json`، و`logs.js` و`scrape.js` و`trace.js`، و`LOGS.md` و`METRICS.md` و`ALERTS.md` و`TRACE.md` و`PRIVACY.md` و`INCIDENTS.md` و`RUNBOOK.md` بما قسته أنت، وهدف خدمة واحد مكتوب، ولا بيانات زبائن في أي ملف، وكله في Git بوسم. ومعه مجلدات الأسابيع 37 و38 و39.', 'In the folder `w40`: the workflow exported and clean, its cases in `tests/oncall-desk.cases.json`, `logs.js`, `scrape.js` and `trace.js`, `LOGS.md`, `METRICS.md`, `ALERTS.md`, `TRACE.md`, `PRIVACY.md`, `INCIDENTS.md` and `RUNBOOK.md` holding what you measured yourself, one written service objective, no customers’ data in any file, all of it in Git with a tag. With it the folders of weeks 37, 38 and 39.')
  ],
  data: B('# الملف body.json (40% من التنفيذات تفشل، ونقل قبل 12 دقيقة)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/oncall-desk -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: أوقف النزيف أولاً\n{"status":"act","severity":2,"page":true,"lever":"roll back the workflows","updateMinutes":60,"symptoms":["errors"]}\n\n# ثم احذف "context" وأرسل ثانية: لا رافعة تُخمَّن\n{"status":"escalate","severity":2,"page":true,"symptoms":["errors"],"why":"no known lever","alert":true}',
    '# the file body.json (40% of executions failing, a promotion 12 minutes ago)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/oncall-desk -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: stop the bleeding first\n{"status":"act","severity":2,"page":true,"lever":"roll back the workflows","updateMinutes":60,"symptoms":["errors"]}\n\n# then delete "context" and send again: no lever is guessed\n{"status":"escalate","severity":2,"page":true,"symptoms":["errors"],"why":"no known lever","alert":true}'),
  pitfalls: [
    B('`context` لا يُملأ: لا أحد يسجّل متى كان آخر نقل. فكل حادث `escalate`، والمناوب يبحث ساعة عن شيء كان سجل النقل سيقوله في ثانية.', '`context` is not filled: nobody recording when the last promotion was. So every incident is `escalate`, the person on call searching for an hour for a thing the promotions’ log would have said in a second.'),
    B('شرط «مئة حدث» يُحذف «لنعرف مبكراً»: فشل واحد من ثلاثة في الثالثة فجراً يوقظ الفريق. بعد أسبوع تُكتم التنبيهات.', 'The “a hundred events” condition is deleted “so we know early”: one failure of three at three at dawn wakes the team. After a week the alerts are muted.'),
    B('`impact` يُملأ بالسبب لا بالأثر: «Redis توقف» فتُختار الدرجة 1، أو «worker واحد» فتُختار 3: والزبائن في الحالتين لا يُسأل عنهم.', '`impact` is filled with the cause, not the impact: “Redis stopped” so grade 1 is picked, or “one worker” so 3 is picked: the customers in both cases not being asked about.'),
    B('الرافعة تُنفَّذ آلياً: «المكتب قال عُد فعدنا». المكتب يقترح أول خطوة لإنسان: والعودة الآلية على إشارة خاطئة حادث يصنعه المكتب.', 'The lever is carried out automatically: “the desk said go back, so we went back”. The desk suggesting a first step for a person: an automatic going back on a wrong signal being an incident the desk makes.'),
    B('`quiet` يُفهم «كل شيء سليم»: هو «لا شيء يشعر به مستخدم مما نقيسه». والإشارة الخامسة لم تكن موصولة.', '`quiet` is understood “everything is sound”: it being “nothing a user feels of what we measure”. The fifth signal not having been connected.'),
    B('المخرج الاحتياطي موصول بـ `Quiet`: تسرّب بيانات بلا عَرَض يمر بصمت.', 'The fallback output joined to `Quiet`: a data leak with no symptom passing in silence.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `oncall-desk`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Signal`، ثم **Code** `Grade`، ثم **Code** `Lever`، ثم **Code** `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `act`، يساوي `ticket`، يساوي `quiet`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Act`، **Code** `Ticket`، **Code** `Quiet`. والمخرج الاحتياطي: **Code** `Escalate`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `oncall-desk`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Signal`, then a **Code** node `Grade`, then a **Code** node `Lever`, then a **Code** node `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `act`, equals `ticket`, equals `quiet`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Act`, a **Code** node `Ticket`, a **Code** node `Quiet`. The fallback output: a **Code** node `Escalate`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nSignal (Code; the regular output of Guard):\n\n' + SIGNAL + '\n\n\nGrade (Code; after Signal):\n\n' + GRADE + '\n\n\nLever (Code; after Grade):\n\n' + LEVER + '\n\n\nDecide (Code; after Lever):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals act · equals ticket · equals quiet; Options → Fallback Output = Extra Output\n\n\nAct (Code; output 1):\n\n' + ACT + '\n\n\nTicket (Code; output 2):\n\n' + TICKET + '\n\n\nQuiet (Code; output 3):\n\n' + QUIET + '\n\n\nEscalate (Code; the fallback output):\n\n' + ESCALATE,
  check: { id: 'w40proj', path: 'oncall-desk', t: B('مكتب المناوبة', 'The on-call desk'), sol: SOL, cases: CASES },
  test: [
    T(B('عقدة مخصصة اسمها `shopOrders` حُمّلت بـ`N8N_CUSTOM_EXTENSIONS`. اكتب نوعها كاملاً كما يظهر في ملف الـ Workflow.', 'A custom node named `shopOrders` was loaded with `N8N_CUSTOM_EXTENSIONS`. Type its full type as it shows in the workflow’s file.'),
      ['CUSTOM.shopOrders'], B('`CUSTOM.shopOrders`: البادئة `CUSTOM.` ثم اسم العقدة. ونوع غير مثبّت: «Unrecognized node type».', '`CUSTOM.shopOrders`: the prefix `CUSTOM.`, then the node’s name. A type not installed: “Unrecognized node type”.'), { cs: 1 }),
    T(B('`n8n execute` على Workflow ترمي عقدته خطأ. اكتب رمز الخروج (رقم).', '`n8n execute` on a workflow whose node throws an error. Type the exit code (a number).'),
      ['1'], B('1: ومثله لمعرّف غير موجود. والصفر لا يعني نتيجة صحيحة: تُقرأ `runData`.', '1: the same for an identifier not existing. Zero not meaning a right outcome: `runData` being read.')),
    T(B('في خيارات المهمة في Redis: اكتب قيمة `attempts` كما قرأناها (رقم).', 'In the job’s options in Redis: type the `attempts` value as we read it (a number).'),
      ['1'], B('1: المهمة لا تُعاد وحدها. والتنفيذ المقتول يصير `crashed`: والإعادة قرارك.', '1: the job not being run again by itself. The killed execution becoming `crashed`: re-running being your decision.')),
    T(B('`docker compose stop worker` وفيه مهمة: بعد نحو كم ثانية قُتلت الحاوية كما قسنا؟ (رقم صحيح)', '`docker compose stop worker` with a job in it: after about how many seconds was the container killed as we measured? (A whole number.)'),
      ['4'], B('نحو 4 ثوانٍ، ورمز 137. وبمهلة 60 ثانية اكتملت المهمة.', 'About 4 seconds, with code 137. With a grace of 60 seconds the job completed.')),
    T(B('اكتب بالإنجليزية مستوى السجل الذي كتب تسعة أسطر لكل تنفيذ (كلمة واحدة).', 'Type in English the log level that wrote nine lines for each execution (one word).'),
      ['debug'], B('`debug`: 388 من 408 أسطر عندنا. والافتراضي `info`: والناجح فيه بلا سطر.', '`debug`: 388 of 408 lines with us. The default being `info`: the passing one in it having no line.')),
    T(B('`n8n_active_workflow_count 1`: اكتب بالإنجليزية نوع هذا المقياس (كلمة واحدة).', '`n8n_active_workflow_count 1`: type in English this metric’s kind (one word).'),
      ['gauge'], B('`gauge`: قيمة الآن، تصعد وتنزل. والعدّاد يزيد فقط ويُطرح.', '`gauge`: the value now, going up and down. The counter only rising, being subtracted.')),
    T(B('في مكتب المناوبة: درجة أولى ولا رافعة معروفة. اكتب قيمة `status` في الرد.', 'In the on-call desk: the first grade with no known lever. Type the `status` value in the reply.'),
      ['escalate'], B('`escalate`: المخرج الاحتياطي. خطير بلا خطوة أولى معروفة: إنسان يقرر.', '`escalate`: the fallback output. Grave with no known first step: a person deciding.'), { cs: 1 }),
    O(B('رتّب طريق تغيير في الشهر العاشر، من الكتابة إلى ما بعد النشر.', 'Put a change’s road in the tenth month in order, from writing to after publishing.'),
      [B('اكتب واختبر (حزمة العقدة أو الـ Workflow)', 'Write and test (the node package or the workflow)'), B('ملفات نظيفة في Git وطلب دمج', 'Clean files in Git and a pull request'), B('فحص مسبق ونقل بالترتيب', 'A preflight and promoting in order'), B('اختبار حِمل على نسخة التجربة', 'A load test on the staging instance'), B('راقب اللوحة والتنبيهات بعد النشر', 'Watch the board and the alerts after publishing')],
      B('أسابيع الشهر الأربعة حلقة واحدة: تكتب، وتدير، وتحمّل، وترى.', 'The month’s four weeks being one chain: you write, manage, load, and see.')),
    O(B('رتّب الفحوص من الأرخص إلى الأغلى.', 'Put the checks in order from the cheapest to the dearest.'),
      [B('فحص ملفات الـ Workflow بلا تشغيل', 'Checking the workflow’s files with no running'), B('اختبار منطق العقدة دالةً عادية', 'Testing the node’s logic as a regular function'), B('`n8n execute` على نسخة مؤقتة', '`n8n execute` on a throw-away instance'), B('اختبار حِمل على نسخة التجربة', 'A load test on the staging instance'), B('فحص تركيبي على الإنتاج كل دقيقة', 'A synthetic check on production every minute')],
      B('كل خطأ يُمسك في أرخص درجة تستطيعه. والأخير لا يمسك: يخبر.', 'Each mistake being caught on the cheapest rung able to. The last not catching: telling.')),
    O(B('رتّب عقد مكتب المناوبة.', 'Put the on-call desk’s nodes in order.'),
      [B('Guard: هل الطلب مقروء؟', 'Guard: is the request readable?'), B('Signal: ما الأعراض؟', 'Signal: what are the symptoms?'), B('Grade: ما الدرجة بالأثر؟', 'Grade: what is the grade by the impact?'), B('Lever: ما أول رافعة؟', 'Lever: what is the first lever?'), B('Decide ثم Route', 'Decide, then Route')],
      B('العَرَض، ثم الأثر، ثم أول خطوة. والسبب بعد أن يتوقف النزيف.', 'The symptom, then the impact, then the first step. The cause after the bleeding stops.')),
    Q(B('متى تستحق خدمة أن تصير عقدة مخصصة؟', 'When does a service deserve to become a custom node?'),
      [B('حين يجتمع التكرار وكثرة من يستعملها', 'When repetition and many users of it meet'), B('دائماً: كل نداء HTTP يُكتب عقدة مخصصة', 'Always: every HTTP call being written as a custom node'), B('حين يكون المفتاح سراً', 'When the key is a secret'), B('أبداً', 'Never')],
      B('قبلها جوابان أرخص: HTTP Request، ثم Workflow فرعي. والعقدة كود تتحمله النسخة كلها.', 'Before it two cheaper answers: HTTP Request, then a sub-workflow. The node being code the whole instance bears.')),
    Q(B('ملف واحد مكسور في مجلد العقد المخصصة. ماذا حدث كما قسنا؟', 'One broken file in the custom nodes’ folder. What happened as we measured?'),
      [B('توقفت كل أوامر n8n', 'Every n8n command stopped'), B('تجاهله n8n وحمّل الباقي مع تحذير في السجل', 'n8n ignored it, loading the rest with a warning in the log'), B('حُذف الملف', 'The file was deleted'), B('لا شيء', 'Nothing at all')],
      B('حتى `import:workflow` وWorkflow بعقدة سليمة من مجلد آخر. فالحزمة تُفحص قبل أن تُحمَّل.', 'Even `import:workflow` and a workflow with a sound node from another folder. So the package is checked before it is loaded.')),
    Q(B('ما الذي يحمّله n8n من حزمة العقدة؟', 'What does n8n load from the node package?'),
      [B('الملفات المترجمة في `dist`', 'The compiled files in `dist`'), B('ملفات المصدر `.ts` مباشرة من مجلد المشروع', 'The `.ts` source files directly from the project’s folder'), B('ملف `README`', 'The `README` file'), B('الاختبارات', 'The tests')],
      B('`package.json` يسمّي مسارات `dist/…/*.node.js`. والمصدر السليم لا ينفع إن كان `dist` قديماً.', '`package.json` naming the `dist/…/*.node.js` paths. A sound source being of no use when `dist` is old.')),
    Q(B('عقدة لها `version: [1, 2]`. Workflow محفوظ بالإصدار 1. ماذا يحدث بعد التحديث؟', 'A node having `version: [1, 2]`. A workflow saved with version 1. What happens after the update?'),
      [B('يعمل كما كان', 'It works as it was'), B('ينتقل وحده إلى الإصدار 2 ويغيّر سلوكه دون علم أحد', 'It moves by itself to version 2, changing its behaviour without anybody knowing'), B('يتوقف', 'It stops'), B('يُحذف', 'It gets deleted')],
      B('التغيير الكاسر إصدار جديد، والقديم يبقى ما دام مستعملاً.', 'A breaking change being a new version, the old staying while used.')),
    Q(B('من يضيف مفتاح الـ API إلى طلب العقدة؟', 'Who adds the API key to the node’s request?'),
      [B('نوع الاعتماد: المفتاح لا يمر بكودك', 'The credential type: the key not passing through your code'), B('كود العقدة: يقرأ المفتاح ويضعه في الترويسة بنفسه', 'The node’s code: reading the key, putting it in the header itself'), B('المستخدم في كل تنفيذ', 'The user at every execution'), B('لا أحد', 'Nobody')],
      B('قسم `authenticate` في نوع الاعتماد وضع `X-Api-Key` على كل طلب من النوعين.', 'The `authenticate` section in the credential type put `X-Api-Key` on every request of the two kinds.')),
    Q(B('كيف يُختبر منطق العقدة بلا n8n؟', 'How is the node’s logic tested with no n8n?'),
      [B('دالة عادية، بـ`node --test`', 'A regular function, with `node --test`'), B('بفتح المحرر وتجربة كل حالة باليد', 'By opening the editor, trying every case by hand'), B('لا يُختبر', 'It is not tested'), B('بسؤال المستخدمين', 'By asking the users')],
      B('ثلاثة اختبارات في 115 ميلي ثانية عندنا، بلا تنزيل. المنطق يخرج من العقدة إلى دالة.', 'Three tests in 115 milliseconds with us, with no download. The logic going out of the node into a function.')),
    Q(B('حزمة العقدة والـ Workflows التي تستعملها: أيهما يُنشر أولاً؟', 'The node package and the workflows using it: which is rolled out first?'),
      [B('الحزمة، على كل نسخة', 'The package, on every instance'), B('الـ Workflows، ثم الحزمة حين يظهر خطأ النوع', 'The workflows, then the package when the type error shows'), B('معاً دائماً', 'Together always'), B('لا يهم', 'It does not matter')],
      B('Workflow بنوع غير مثبّت يفشل. وهذا ما يفحصه الفحص المسبق قبل النقل.', 'A workflow with a type not installed fails. This being what the preflight checks before promoting.')),
    Q(B('ما الذي يحمله ملف الـ Workflow من الاعتماد؟', 'What does the workflow’s file carry of the credential?'),
      [B('المعرّف والاسم فقط', 'The identifier and the name only'), B('القيمة مشفرة بمفتاح النسخة', 'The value encrypted with the instance’s key'), B('القيمة نصاً', 'The value as text'), B('لا شيء', 'Nothing at all')],
      B('فالملف نفسه أرسل مفتاح التطوير في التطوير ومفتاح الإنتاج في الإنتاج.', 'So the same file sent the development key in development and production’s key in production.')),
    Q(B('استوردت الملف نفسه مرة ثانية بسطر الأوامر. ماذا حدث؟', 'You imported the same file a second time with the command line. What happened?'),
      [B('حُدّث الـ Workflow نفسه', 'The same workflow was updated'), B('ظهر Workflow ثانٍ بالاسم نفسه ومعرّف جديد', 'A second workflow showed with the same name and a new identifier'), B('رُفض', 'It was refused'), B('حُذف الأول', 'The first was deleted')],
      B('الاستيراد يحفظ المعرّف الذي في الملف. فالعودة استيراد الوسم السابق.', 'Importing keeps the identifier that is in the file. So going back is importing the previous tag.')),
    Q(B('ما الذي يزيله المنظِّف من ملف التصدير؟', 'What does the normaliser remove from the export file?'),
      [B('ما يصنعه n8n لكل حفظة ولكل نسخة', 'What n8n makes for each save and each instance'), B('العقد المعطّلة والتوصيلات غير المستعملة', 'The disabled nodes and the unused connections'), B('الاعتمادات', 'The credentials'), B('أسماء العقد', 'The nodes’ names')],
      B('`versionId` و`shared` وأمثالهما. ولا يلمس العقد والتوصيلات: ما تراجعه هو ما سيعمل.', '`versionId`, `shared` and the like. Not touching the nodes and the connections: what you review is what will run.')),
    Q(B('سكربت يكتب إلى n8n. ما وضعه الافتراضي؟', 'A script writing to n8n. What is its default mode?'),
      [B('تشغيل تجريبي: يطبع الخطة ولا يكتب', 'A dry run: printing the plan, not writing'), B('يكتب فوراً ويطبع ما فعله بعد أن ينتهي', 'Writing at once, printing what it did after it ends'), B('يحذف غير المُدار', 'Deleting the unmanaged'), B('يسأل كل مرة', 'Asking every time')],
      B('«احذف 40» حين كنت تنتظر «حدّث 2» يُرى قبل أن يحدث. والكتابة بعلم صريح.', '“Delete 40” when you awaited “update 2” is seen before it happens. Writing with an explicit flag.')),
    Q(B('`n8n audit` وجد مخاطر. ما رمز خروجه، وماذا يعني ذلك لسكربتك؟', '`n8n audit` found risks. What is its exit code, and what does that mean for your script?'),
      [B('صفر: فالسكربت يقرأ التقرير', 'Zero: so the script reads the report'), B('واحد: فيكفي فحص الرمز دون قراءة أي شيء', 'One: so checking the code is enough with no reading'), B('137', '137'), B('لا رمز', 'No code')],
      B('صفر حتى حين يجد. والتنبيه من المقارنة بخط الأساس: الجديد فقط.', 'Zero even when it finds. The alert being from comparing with the baseline: the new only.')),
    Q(B('ما الذي يمسكه فحص الملفات ولا يحتاج نسخة n8n؟', 'What does checking the files catch, needing no n8n instance?'),
      [B('سراً مكتوباً وعقدة يتيمة', 'A written secret and an orphan node'), B('رقماً خاطئاً في حساب الضريبة داخل Code', 'A wrong number in the tax computing inside Code'), B('اعتماداً ناقصاً في الهدف', 'A credential lacking in the target'), B('بطء الشبكة', 'The network’s slowness')],
      B('ما يُرى في الملف يُفحص في الملف. والمنطق للتشغيل، والهدف للفحص المسبق.', 'What is seen in the file is checked in the file. The logic for running, the target for the preflight.')),
    Q(B('مهمة تنتظر في الطابور. ما الذي في Redis عنها؟', 'A job waiting in the queue. What is in Redis about it?'),
      [B('رقمها في قائمة، وسجل فيه معرّفات', 'Its number on a list, and a record holding identifiers'), B('جسم الطلب كاملاً ومخرج كل عقدة', 'The request’s whole body and every node’s output'), B('لا شيء', 'Nothing at all'), B('كود الـ Workflow', 'The workflow’s code')],
      B('Redis يحمل التذكرة. والبيانات في Postgres قبل أن يبدأ أي worker.', 'Redis carries the ticket. The data being in Postgres before any worker starts.')),
    Q(B('عمل يحسب في Code. worker واحد وعشرة عملاء. ما الذي يزيد الإنجاز؟', 'Work computing in Code. One worker and ten clients. What raises the output?'),
      [B('workers أكثر، إلى عدد الأنوية', 'More workers, up to the cores’ count'), B('رفع تزامن الـ worker الواحد من عشرة إلى خمسين', 'Raising the one worker’s concurrency from ten to fifty'), B('Redis أكبر', 'A bigger Redis'), B('مستوى سجل أقل', 'A lower log level')],
      B('الحساب لا يتداخل داخل worker: 4.9 ثم 9.5 ثم 13.5 في الثانية. والتزامن رافعة الانتظار.', 'Computing does not overlap inside a worker: 4.9, then 9.5, then 13.5 a second. The concurrency being the lever of waiting.')),
    Q(B('ما نقطة التشبع؟', 'What is the saturation point?'),
      [B('حيث يتوقف الإنجاز عن الزيادة', 'Where the output stops rising'), B('حيث يتوقف النظام ويرفض كل الطلبات', 'Where the system stops, refusing every request'), B('حيث تمتلئ الذاكرة', 'Where memory fills'), B('عدد الـ workers', 'The workers’ count')],
      B('بعدها لا شيء ينكسر: كل شيء يبطؤ، ولا خطأ يخبرك. والهامش يُترك تحتها.', 'After it not a thing breaks: everything slowing, no error telling you. The headroom being left under it.')),
    Q(B('الاختبار نفسه أعطى 26 ثم 19 ثم 9.5 في الثانية. ما الدرس؟', 'The same test gave 26, then 19, then 9.5 a second. What is the lesson?'),
      [B('ثلاث مرات على الأقل، واكتب المدى', 'Three times at least, writing the range'), B('خذ أعلى رقم: هو ما يستطيعه النظام', 'Take the highest number: it being what the system can'), B('الاختبار لا ينفع', 'The test is of no use'), B('n8n معطّل', 'n8n is broken')],
      B('برنامج آخر على الجهاز كان مشغولاً. والفرق يُصدَّق حين يكون أكبر من المدى.', 'Another program on the machine was busy. The gap being believed when bigger than the range.')),
    Q(B('ألف عنصر: تنفيذ واحد أم ألف تنفيذ؟ وما الفرق الذي قسناه؟', 'A thousand items: one execution or a thousand executions? What gap did we measure?'),
      [B('واحد: 0.19 ثانية مقابل نحو 40', 'One: 0.19 seconds against about 40'), B('ألف: كل تنفيذ صغير أسرع من واحد كبير دائماً', 'A thousand: every small execution being faster than one big one always'), B('لا فرق', 'No gap at all'), B('لم نقس', 'We did not measure')],
      B('بدء التنفيذ هو الغالي (100 ميلي ثانية عندنا). والعمل داخله رخيص.', 'Starting the execution is the dear part (100 milliseconds with us). The work inside it being cheap.')),
    Q(B('لماذا حُفظ 22 مليون حرف لتنفيذ رده ثلاثون حرفاً؟', 'Why were 22 million characters stored for an execution whose reply is thirty characters?'),
      [B('مخرج كل عقدة يُحفظ', 'Every node’s output is stored'), B('n8n يحفظ الرد مكرراً بعدد العناصر الداخلة', 'n8n stores the reply repeated by the count of incoming items'), B('خطأ في القياس', 'A measuring mistake'), B('Redis نسخها', 'Redis copied them')],
      B('فالإسقاط عند المصدر، لا في الآخر. والبيانات التي تمر هي الحِمل.', 'So the dropping is at the source, not at the end. The data passing through being the load.')),
    Q(B('عشر ثوانٍ بلا Redis. ماذا حدث للـ main ومعالج الـ Webhooks؟', 'Ten seconds with no Redis. What happened to the main and the webhook processor?'),
      [B('خرجا، وبقيا متوقفين بلا سياسة إعادة تشغيل', 'They exited, staying stopped with no restart policy'), B('انتظرا عودته مهما طال، ثم أكملا من حيث توقفا', 'They awaited its return however long, then carried on from where they stopped'), B('لا شيء', 'Nothing at all'), B('أعادا تشغيل Redis', 'They restarted Redis')],
      B('«Exiting process due to Redis connection error». وسطر `restart: unless-stopped` هو الفرق.', '“Exiting process due to Redis connection error”. The line `restart: unless-stopped` being the gap.')),
    Q(B('ماذا يكتب سجل n8n عن تنفيذ ناجح بالمستوى الافتراضي؟', 'What does n8n’s log write about a successful execution at the default level?'),
      [B('لا شيء', 'Nothing at all'), B('سطراً واحداً فيه رقم الطلب واسم الزبون', 'One line holding the order’s number and the customer’s name'), B('تسعة أسطر', 'Nine lines'), B('مخرج كل عقدة', 'Every node’s output')],
      B('سجل n8n يحكي عن n8n. وما يخص طلباتك تكتبه أنت في سجل أعمال.', 'n8n’s log tells about n8n. What concerns your orders you write yourself in a business log.')),
    Q(B('لماذا سجل الأعمال جدول، لا `console.log`؟', 'Why is the business log a table, not `console.log`?'),
      [B('`console.log` لم يظهر في الشاشة ولا الملف', '`console.log` showed neither on the screen nor in the file'), B('لأن الجداول أسرع من الطباعة بعشر مرات دائماً', 'As tables are always ten times faster than printing'), B('لأنه ممنوع', 'As it is forbidden'), B('لا فرق', 'No gap at all')],
      B('في التنفيذ اليدوي يظهر في متصفحك. وفي الإنتاج لا مكان له.', 'In the manual execution it shows in your browser. In production it has no place.')),
    Q(B('كيف يُقرأ عدّاد من `/metrics`؟', 'How is a counter from `/metrics` read?'),
      [B('فرق قراءتين على الزمن', 'The gap of two readings over the time'), B('قيمته الآن كما هي: هي ما حدث في آخر دقيقة', 'Its value now as it is: it being what happened in the last minute'), B('بضربه في عشرة', 'By multiplying it by ten'), B('لا يُقرأ', 'It is not read')],
      B('يزيد منذ الإقلاع. والقراءة الأصغر تعني إعادة تشغيل: لا تطرح.', 'Rising since the starting. The smaller reading meaning a restart: do not subtract.')),
    Q(B('لوحات n8n الأربع خضراء، والمبيعات صفر. أي إشارة كانت ستلتقطه؟', 'n8n’s four panels are green, the sales being zero. Which signal would have caught it?'),
      [B('مقياس أعمال من سجل الأعمال', 'A business metric from the business log'), B('نسبة المعالج في حاوية الـ worker', 'The processor’s share in the worker’s container'), B('عدد سطور السجل', 'The log’s lines’ count'), B('إصدار n8n', 'n8n’s version')],
      B('n8n يعدّ تنفيذات، لا طلبات. وصفر حيث لا يكون صفر أقوى تنبيه.', 'n8n counts executions, not orders. A zero where no zero is being the strongest alert.')),
    Q(B('علامَ يُنبَّه: على كل خطأ، أم على ماذا؟', 'What is alerted on: every error, or what?'),
      [B('على سرعة حرق ميزانية الخطأ', 'On how fast the error budget burns'), B('على كل تنفيذ فاشل، برسالة لكل واحد', 'On every failing execution, with a message for each'), B('على نسبة المعالج', 'On the processor’s share'), B('لا يُنبَّه', 'No alerting')],
      B('الأخطاء مسموحة: هذا معنى الميزانية. حرق سريع يوقظ، وبطيء تذكرة.', 'Errors being allowed: this being the budget’s meaning. A fast burn waking, a slow one a ticket.')),
    Q(B('`/healthz` قال 200 والـ Webhook يرد 404. ما الفحص الذي يكفي؟', '`/healthz` said 200 with the Webhook replying 404. What check is enough?'),
      [B('فحص تركيبي: طلب حقيقي ورد يُفحص', 'A synthetic check: a real request and a checked reply'), B('`/healthz` كل ثانية بدل كل دقيقة', '`/healthz` every second where every minute was'), B('لا فحص', 'No check'), B('فحص القرص', 'A disk check')],
      B('«حي» ليس «يعمل». وفي وضع الطابور ينتظر آخر عقدة: ليثبت أن worker أكمله.', '“Alive” is not “working”. In queue mode it awaits the last node: to prove a worker completed it.')),
    Q(B('كيف تصل من رقم الطلب إلى التنفيذ؟', 'How do you get from the order’s number to the execution?'),
      [B('بيانات التنفيذ المخصصة، ثم استعلام', 'The custom execution data, then a query'), B('بفتح التنفيذات واحداً واحداً بالوقت التقريبي', 'By opening the executions one by one by the rough time'), B('من `/metrics`', 'From `/metrics`'), B('لا طريق', 'No road')],
      B('`$execution.customData.set` في أول عقدة: والصف في `execution_metadata`، حتى للفاشل.', '`$execution.customData.set` at the first node: the row being in `execution_metadata`, even for the failing one.')),
    Q(B('ما أول ما تفعله في الحادث بعد إعلانه؟', 'What is the first thing you do in the incident after declaring it?'),
      [B('توقف النزيف برافعة معروفة', 'You stop the bleeding with a known lever'), B('تبحث عن السبب الجذري حتى تجده', 'You search for the root cause until you find it'), B('تكتب المراجعة', 'You write the review'), B('تنتظر الصباح', 'You wait for the morning')],
      B('الزبون يهمه أن يعود الطلب. والسبب يُبحث بهدوء بعد أن يتوقف الأذى.', 'The customer caring that the order comes back. The cause being searched calmly after the harm stops.')),
    Q(B('بماذا تنتهي مراجعة الحادث؟', 'With what does the incident’s review end?'),
      [B('أفعال: لكل واحد صاحب وتاريخ', 'Actions: each having an owner and a date'), B('اسم من أخطأ، وتعهّد منه بالحذر في المرة القادمة', 'The name of who made the mistake, and their pledge to be careful next time'), B('لا شيء', 'Nothing at all'), B('حذف السجلات', 'Deleting the logs')],
      B('وكل فعل أداة: قاعدة فحص، أو تنبيه، أو حد. «سنكون أكثر حذراً» لا يغيّر شيئاً.', 'Each action being a tool: a check rule, an alert, or a limit. “We will be more careful” changing not a thing.')),
    Q(B('في مشروع الشهر: بماذا تُحدَّد درجة الحادث؟', 'In the month’s project: by what is the incident’s grade set?'),
      [B('أثره على الناس: من تأثر، وكم', 'Its impact on people: who was affected, and how many'), B('اسم القطعة التي توقفت وعدد العمليات المتأثرة بها', 'The name of the piece that stopped and the count of processes it touched'), B('طول رسالة الخطأ', 'The error message’s length'), B('وقت اليوم', 'The time of day')],
      B('«Redis توقف» سبب. «كل الطلبات متوقفة» أثر. والفحص التركيبي الفاشل درجة أولى دائماً.', '“Redis stopped” is a cause. “All orders are stopped” is an impact. A failing synthetic check being always the first grade.')),
    Q(B('في مكتب المناوبة: فشل واحد من ثلاثة طلبات، ولا أثر معروف. ما الرد؟', 'In the on-call desk: one failure of three requests, with no known impact. What is the reply?'),
      [B('`ticket`، و`thin` يساوي true', '`ticket`, with `thin` equal to true'), B('`act`: فنسبة الخطأ ثلاثة وثلاثون بالمئة', '`act`: the error ratio being thirty-three percent'), B('`escalate`', '`escalate`'), B('`invalid`', '`invalid`')],
      B('نسبة على حفنة أحداث لا توقظ أحداً. تُنظر في الصباح.', 'A ratio over a handful of events wakes nobody. Looked at in the morning.')),
    Q(B('في مكتب المناوبة: أخطاء كثيرة، ونقل قبل 12 دقيقة وحزمة عقد قبل 30. أي رافعة؟', 'In the on-call desk: many errors, a promotion 12 minutes ago and a node package 30 ago. Which lever?'),
      [B('العودة بالـ Workflows أولاً', 'Going back with the workflows first'), B('إضافة workers حتى تختفي الأخطاء', 'Adding workers until the errors vanish'), B('إعادة تشغيل Redis', 'Restarting Redis'), B('لا شيء', 'Nothing at all')],
      B('آخر تغيير أولاً. والسعة لا تصلح خطأ: تصلح طابوراً يكبر والعمل سليم.', 'The last change first. Capacity not repairing a mistake: repairing a growing queue with sound work.'))
  ]
};
