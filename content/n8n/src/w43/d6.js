// n8n week 43, day 6 — the week's review, the project "the recovery check", and the 42-question test.
// The project restores nothing and connects to nothing: it receives facts a person or a script wrote down
// (the copies, the last drill, the layers) and says the one next step. Two of its limits are OUR choice,
// not a standard: a copy counts only when rows were counted after a real restore AND it lives outside the
// server, and a drill older than 90 days is old. The measured numbers in the review and the test are those
// of 2026-12-28 on one PC with throw-away containers (see the days' notes): lab numbers, not promises.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { plan } = $json.body;

// ---- a check that cannot read the plan says so, and nothing else ----
if (plan === null || typeof plan !== 'object' || Array.isArray(plan)) throw new Error('Invalid input');

return { json: { plan } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { plan } = $json;

// a fact nobody wrote is not "fine": it is missing
const isTime = text => typeof text === 'string' && !Number.isNaN(Date.parse(text));
const positive = value => typeof value === 'number' && Number.isFinite(value) && value > 0;

const missing = [];
if (!isTime(plan.now)) missing.push('now');
if (!positive(plan.rpoMin)) missing.push('rpoMin');
if (!positive(plan.rtoMin)) missing.push('rtoMin');
if (!Array.isArray(plan.copies) || plan.copies.some(copy => !copy || !isTime(copy.takenAt))) missing.push('copies');
if (typeof plan.keyOutside !== 'boolean') missing.push('keyOutside');

// null means "never tried", and that is an answer. Nothing written at all is not.
const drill = plan.drill;
const drillOk = drill === null || (typeof drill === 'object' && isTime(drill.on) && positive(drill.minutes));
if (!drillOk) missing.push('drill');
if (!Array.isArray(plan.layers) || plan.layers.some(layer => !layer)) missing.push('layers');

return { json: { plan, missing } };`;
const COPIES = String.raw`const { plan, missing } = $json;
if (missing.length > 0) return { json: $json };

// a copy counts when rows were counted after a real restore (Tuesday) AND it lives outside the server
const now = Date.parse(plan.now);
const usable = plan.copies
  .filter(copy => copy.offsite === true && typeof copy.rows === 'number' && copy.rows > 0)
  .filter(copy => Date.parse(copy.takenAt) <= now)
  .sort((a, b) => Date.parse(b.takenAt) - Date.parse(a.takenAt));

const newest = usable.length > 0 ? usable[0].takenAt : null;
// if the server died at this minute, everything after that copy would be gone
const lossMin = newest === null ? null : Math.round((now - Date.parse(newest)) / 60000);

return { json: { ...$json, newest, lossMin } };`;
const DRILL = String.raw`const { plan, missing } = $json;
if (missing.length > 0) return { json: $json };

// the return time is measured in a drill (Wednesday); a plan nobody tried has no number
const DAY = 86400000;
let drillState = 'good';
if (plan.drill === null) drillState = 'never tried';
else if (Date.parse(plan.now) - Date.parse(plan.drill.on) > 90 * DAY) drillState = 'too old';
else if (plan.drill.minutes > plan.rtoMin) drillState = 'too slow';

return { json: { ...$json, drillState, minutes: plan.drill === null ? null : plan.drill.minutes } };`;
const WEAK = String.raw`const { plan, missing } = $json;
if (missing.length > 0) return { json: $json };

// one copy, or two copies and a person between them (Monday): named, not hidden
const weak = plan.layers
  .filter(layer => !(layer.copies >= 2 && layer.switches === true))
  .map(layer => layer.name);

return { json: { ...$json, weak } };`;
const DECIDE = String.raw`const { plan, missing } = $json;

// one next step, the most dangerous first. Whatever is not named goes to the fallback: a person reviews.
let route = 'review';
const reasons = [];
if (missing.length === 0) {
  if ($json.newest === null) reasons.push('no proved copy outside the server');
  if (plan.keyOutside === false) reasons.push('the encryption key is only on the server');

  if (reasons.length > 0) route = 'unprotected';
  else if ($json.lossMin > plan.rpoMin) route = 'backup';
  else if ($json.drillState !== 'good') route = 'drill';
  else route = 'ready';
}

return { json: { ...$json, reasons, route } };`;
const UNPROTECTED = String.raw`// if the server died now, there would be no way back. Nothing else matters before this.
return { json: { status: 'unprotected', reasons: $json.reasons, alert: true } };`;
const BACKUP = String.raw`// there is a way back, and it loses more than the business agreed to
return { json: { status: 'backup', newest: $json.newest, lossMin: $json.lossMin, rpoMin: $json.plan.rpoMin } };`;
const TRY = String.raw`// the copies are good; the return itself is not proved
return { json: { status: 'drill', why: $json.drillState, minutes: $json.minutes, rtoMin: $json.plan.rtoMin } };`;
const READY = String.raw`// both numbers are met today, and the weak layers are still named
return { json: { status: 'ready', lossMin: $json.lossMin, minutes: $json.minutes, weak: $json.weak } };`;
const REVIEW = String.raw`// the fallback output: facts are missing. Nobody calls a plan ready from a guess.
return { json: { status: 'review', missing: $json.missing, alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Copies', code: COPIES },
  { name: 'Drill', code: DRILL },
  { name: 'Weak', code: WEAK },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('unprotected'), rule('backup'), rule('drill'), rule('ready')],
    outs: [[{ name: 'Unprotected', code: UNPROTECTED }], [{ name: 'Backup', code: BACKUP }], [{ name: 'Try', code: TRY }], [{ name: 'Ready', code: READY }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const GOOD_COPY = { takenAt: '2026-12-28T06:00:00Z', rows: 5064, offsite: true };
const OLD_COPY = { takenAt: '2026-12-27T02:00:00Z', rows: 4800, offsite: true };
const LAYERS = [{ name: 'proxy', copies: 1, switches: false }, { name: 'n8n', copies: 1, switches: false }, { name: 'database', copies: 2, switches: false }];
const SOUND = { now: '2026-12-28T06:45:00Z', rpoMin: 60, rtoMin: 30, copies: [GOOD_COPY, OLD_COPY], keyOutside: true, drill: { on: '2026-12-20T09:00:00Z', minutes: 22 }, layers: LAYERS };
const req = change => ({ plan: Object.assign({}, SOUND, change || {}) });
const FIRST = req({ copies: [{ takenAt: '2026-12-28T06:00:00Z', rows: null, offsite: true }, OLD_COPY] });
const NO_COPY = 'no proved copy outside the server';
const NO_KEY = 'the encryption key is only on the server';
const ALL_WEAK = ['proxy', 'n8n', 'database'];
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [req(), { status: 'ready', lossMin: 45, minutes: 22, weak: ALL_WEAK }],
  [FIRST, { status: 'backup', newest: '2026-12-27T02:00:00Z', lossMin: 1725, rpoMin: 60 }],
  [req({ layers: [{ name: 'workers', copies: 3, switches: true }, { name: 'database', copies: 2, switches: true }] }), { status: 'ready', lossMin: 45, minutes: 22, weak: [] }],
  [req({ layers: [] }), { status: 'ready', lossMin: 45, minutes: 22, weak: [] }],
  [req({ copies: [OLD_COPY, GOOD_COPY] }), { status: 'ready', lossMin: 45, minutes: 22, weak: ALL_WEAK }],
  [req({ now: '2026-12-28T07:00:00Z' }), { status: 'ready', lossMin: 60, minutes: 22, weak: ALL_WEAK }],
  [req({ now: '2026-12-28T07:01:00Z' }), { status: 'backup', newest: '2026-12-28T06:00:00Z', lossMin: 61, rpoMin: 60 }],
  [req({ copies: [] }), { status: 'unprotected', reasons: [NO_COPY], alert: true }],
  [req({ copies: [{ takenAt: '2026-12-28T06:40:00Z', rows: 5064, offsite: false }] }), { status: 'unprotected', reasons: [NO_COPY], alert: true }],
  [req({ copies: [{ takenAt: '2026-12-28T06:40:00Z', rows: 0, offsite: true }] }), { status: 'unprotected', reasons: [NO_COPY], alert: true }],
  [req({ copies: [{ takenAt: '2026-12-29T06:00:00Z', rows: 5064, offsite: true }] }), { status: 'unprotected', reasons: [NO_COPY], alert: true }],
  [req({ keyOutside: false }), { status: 'unprotected', reasons: [NO_KEY], alert: true }],
  [req({ copies: [], keyOutside: false }), { status: 'unprotected', reasons: [NO_COPY, NO_KEY], alert: true }],
  [req({ drill: null }), { status: 'drill', why: 'never tried', minutes: null, rtoMin: 30 }],
  [req({ drill: { on: '2026-06-01T09:00:00Z', minutes: 22 } }), { status: 'drill', why: 'too old', minutes: 22, rtoMin: 30 }],
  [req({ drill: { on: '2026-12-20T09:00:00Z', minutes: 90 } }), { status: 'drill', why: 'too slow', minutes: 90, rtoMin: 30 }],
  [req({ drill: { on: '2026-12-20T09:00:00Z', minutes: 30 } }), { status: 'ready', lossMin: 45, minutes: 30, weak: ALL_WEAK }],
  [req({ drill: null, copies: [OLD_COPY] }), { status: 'backup', newest: '2026-12-27T02:00:00Z', lossMin: 1725, rpoMin: 60 }],
  [req({ rpoMin: 0 }), { status: 'review', missing: ['rpoMin'], alert: true }],
  [req({ rpoMin: 'never', rtoMin: 'never' }), { status: 'review', missing: ['rpoMin', 'rtoMin'], alert: true }],
  [req({ now: 'this morning', copies: [{ rows: 10, offsite: true }] }), { status: 'review', missing: ['now', 'copies'], alert: true }],
  [req({ keyOutside: 'yes', drill: 'last year' }), { status: 'review', missing: ['keyOutside', 'drill'], alert: true }],
  [{ plan: {} }, { status: 'review', missing: ['now', 'rpoMin', 'rtoMin', 'copies', 'keyOutside', 'drill', 'layers'], alert: true }],
  [{ plan: 'we have backups' }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع التوافر والنسخ والاستعادة، وتبني «فاحص الاستعادة»: يقرأ حقائق نسختك ويقول الخطوة التالية الوحيدة. ثم تختبر نفسك. الأسبوع 44 يُفتح عند 70% أو أكثر.',
    'Review the week of availability, backups and recovery, and build “the recovery check”: reading your instance’s facts and saying the one next step. Then test yourself. Week 44 opens at 70% or more.'),
  review: [
    B('الأحد: رقمان قبل أي أداة: RPO كم يضيع، وRTO كم نتوقف. يضعهما صاحب العمل، والمهندس يقول الثمن. وأسوأ خسارة تساوي المسافة بين نسختين. والتوافر يُحوَّل إلى دقائق: 99.9% تساوي 43.2 دقيقة في شهر من 30 يوماً. والسلسلة تُضرب: أربع حلقات من 99.9% تعطي 99.6%.', 'Sunday: two numbers before any tool: RPO how much is lost, RTO how long we are down. Set by the owner of the business, the engineer naming the price. The worst loss equals the distance between two copies. Availability is turned into minutes: 99.9% being 43.2 minutes in a 30-day month. The chain multiplies: four links of 99.9% giving 99.6%.'),
    B('الاثنين: طبقة طبقة: المشغّل عاد وحده في 0.3 ثانية. وعملية n8n عادت بعد 43.9 ثانية بسياسة إعادة التشغيل، ولم تعد أبداً بغيرها. وقاعدة البيانات ماتت: 503، و`/healthz` بقي 200: فاسأل `/healthz/readiness`. والنسخة الحية: ترقية باليد، وأول 200 بعد 43.6 ثانية. وكلها على جهاز واحد: لا تحمي من موته.', 'Monday: layer by layer: the runner came back by itself in 0.3 seconds. The n8n process came back after 43.9 seconds with a restart policy, never without it. The database died: 503, `/healthz` staying 200: so ask `/healthz/readiness`. The live copy: promoted by hand, the first 200 after 43.6 seconds. All on one machine: not protecting from its dying.'),
    B('الثلاثاء: نسخة أساس زائد سجل مؤرشف: رجعنا إلى الدقيقة التي سبقت الحذف: 31 تنفيذاً من 31. وعلى خادم جديد، لا فوق القديم. و3-2-1، ومفتاح يكتب ولا يحذف. ونسخة لم تُستعَد ليست نسخة: الملف المقصوص اجتاز `--list`، وترك الجداول فارغة.', 'Tuesday: a base copy plus an archived log: we went back to the minute before the delete: 31 executions of 31. On a new server, not over the old one. 3-2-1, and a key that writes and does not delete. A copy never restored is no copy: the cut file passed `--list`, leaving the tables empty.'),
    B('الأربعاء: ستة سيناريوهات، ولكل واحد طريق. وصفحة لغيرك: الأمر، وماذا ترى، وماذا إن لم ترَه. والعدّ قبل تشغيل n8n، والقديم متوقف قبل الجديد. والتمرين: 30.2 ثانية في المعمل: حد أدنى، لا موعد. وللناس: ما توقف، ومنذ متى، ومتى الخبر التالي.', 'Wednesday: six scenarios, each with its way. A page for somebody else: the command, what you see, and what if you do not. The count before starting n8n, the old one stopped before the new. The drill: 30.2 seconds in the lab: a lower limit, not an appointment. For people: what stopped, since when, and when the next news comes.'),
    B('الخميس: إعادة التشغيل تمر بلا خسارة تقريباً بوسيط ينتظر ويسأل عن الجاهزية: 230 من 231، وبالانتظار وحده 118 من 232. ورمز 500 لا يعني أن العمل لم يتم: وجدنا واحداً ناجحاً: فالمفتاح يمنع التكرار. والمواعيد الفائتة لا تُعوَّض: فصمّم الجدول على الحالة، لا على الوقت.', 'Thursday: a restart passes with almost no loss with a proxy that waits and asks about readiness: 230 of 231, with waiting alone 118 of 232. Code 500 does not mean the work was not done: we found one that succeeded: so the key stops the repeat. Missed times are not made up: so design the schedule on the state, not on the time.'),
    B('خيط الأسبوع: ما لم يُجرَّب لا يُحسب. نسخة، وخطة، ونسخة حية، ووسيط: كل واحد منها «موجود» حتى يوم العطل، ثم يتبين. فجرّب في يوم هادئ، بساعة توقيت، واكتب الرقم. وأرقامنا من جهاز واحد وقاعدة صغيرة: تقول لك ماذا تقيس، لا كم ستأخذ.', 'The week’s thread: what was not tried does not count. A copy, a plan, a live copy, a proxy: each “exists” until the day of the failure, then shows itself. So try on a quiet day, with a stopwatch, writing the number. Our numbers are from one machine and a small database: telling you what to measure, not how long yours will take.')
  ],
  project: B('مشروع الأسبوع: «فاحص الاستعادة». يستقبل حقائق نسختك، ويجيب عن سؤال واحد: **لو مات الخادم الآن، ما أول شيء ينقصنا؟** المشروع لا يستعيد شيئاً ولا يتصل بشيء: يقرأ ما كتبه إنسان أو سكربت. **Webhook** (POST، المسار `recovery-check`) يستقبل `plan`: `now` (وقت ISO)، و`rpoMin` و`rtoMin` (الهدفان بالدقائق)، و`copies`: قائمة `{ takenAt, rows, offsite }` (`rows` عدد الصفوف المعدودة بعد استعادة حقيقية، أو `null`)، و`keyOutside` (هل مفتاح التشفير محفوظ خارج الخادم؟)، و`drill`: `{ on, minutes }` أو `null` (لم يُجرَّب)، و`layers`: قائمة `{ name, copies, switches }`. ثم: **Guard**، ومخرج الخطأ إلى **Invalid**. **Complete**: أي حقيقة تنقص؟ **Copies**: أحدث نسخة **أُثبتت وخارج الخادم**، وكم دقيقة عمرها: هذه خسارتك لو مات الآن. **Drill**: `never tried`، أو `too old` (أكثر من 90 يوماً)، أو `too slow` (أطول من `rtoMin`)، أو `good`. **Weak**: الطبقات التي ليست لها نسختان تتحولان وحدهما. **Decide**: خطوة واحدة، والأخطر أولاً: `unprotected` (لا نسخة تُحسب، أو المفتاح على الخادم فقط)، ثم `backup` (الخسارة أكبر من `rpoMin`)، ثم `drill`، ثم `ready`. **Switch** باسم **Route**، ومخرجه الاحتياطي إلى **Review**. وحدّا «90 يوماً» و«النسخة تُحسب إن أُثبتت» اختيارنا: غيّرهما إن اتفقت مع صاحب العمل على غيرهما.',
    'The week project: “The recovery check”. It receives your instance’s facts and answers one question: **if the server died now, what is the first thing we lack?** The project restores nothing and connects to nothing: reading what a person or a script wrote. A **Webhook** (POST, path `recovery-check`) receives `plan`: `now` (an ISO time), `rpoMin` and `rtoMin` (the two targets in minutes), `copies`: a list of `{ takenAt, rows, offsite }` (`rows` being the rows counted after a real restore, or `null`), `keyOutside` (is the encryption key kept outside the server?), `drill`: `{ on, minutes }` or `null` (never tried), and `layers`: a list of `{ name, copies, switches }`. Then: **Guard**, its error output going to **Invalid**. **Complete**: which fact is lacking? **Copies**: the newest copy **proved and outside the server**, and how many minutes old it is: this being your loss should it die now. **Drill**: `never tried`, `too old` (more than 90 days), `too slow` (longer than `rtoMin`), or `good`. **Weak**: the layers without two copies that switch by themselves. **Decide**: one step, the most dangerous first: `unprotected` (no copy that counts, or the key only on the server), then `backup` (the loss greater than `rpoMin`), then `drill`, then `ready`. A **Switch** named **Route**, its fallback output going to **Review**. The two limits “90 days” and “a copy counts when proved” are our choice: change them when you agree on others with the owner of the business.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الخمس والعشرين.', 'The “Check every case” button below passes all twenty-five cases.'),
    B('نسخة من 06:00 لم تُستعَد، ونسخة أمس مثبتة: تُحسب نسخة أمس: `backup`، و`lossMin` يساوي 1725.', 'A copy from 06:00 never restored, and yesterday’s being proved: yesterday’s counts: `backup`, `lossMin` equal to 1725.'),
    B('نسخة مثبتة على الخادم نفسه (`offsite` يساوي false): `unprotected`: كأنها غير موجودة.', 'A proved copy on the same server (`offsite` equal to false): `unprotected`: as if it does not exist.'),
    B('خسارة 60 دقيقة وهدف 60: `ready`. و61: `backup`.', 'A loss of 60 minutes with a target of 60: `ready`. 61: `backup`.'),
    B('لا نسخة ولا مفتاح في الخارج: `reasons` فيها السببان بالترتيب.', 'No copy and no key outside: `reasons` holding the two causes in order.'),
    B('`drill` يساوي `null`: `never tried` و`minutes: null`. أما `drill` غير مكتوب: `review`.', '`drill` equal to `null`: `never tried` with `minutes: null`. A `drill` not written at all: `review`.'),
    B('`ready` يسمّي الطبقات الضعيفة في `weak`: نسختان بلا تحويل آلي تظهران أيضاً.', '`ready` names the weak layers in `weak`: two copies with no automatic switch appearing too.'),
    B('في مجلد `w43`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/recovery-check.cases.json`، و`TARGETS.md` و`MAP.md` و`LAYERS.md` و`BACKUPS.md` و`PLAN.md` و`RUNBOOK.md` و`STOP.md` بأرقام قستها أنت، بلا أي سر، وكله في Git بوسم.', 'In the folder `w43`: the workflow exported and clean, its cases in `tests/recovery-check.cases.json`, `TARGETS.md`, `MAP.md`, `LAYERS.md`, `BACKUPS.md`, `PLAN.md`, `RUNBOOK.md` and `STOP.md` with numbers you measured, holding no secret, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (نسخة هذا الصباح لم يستعدها أحد، ونسخة أمس مثبتة)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/recovery-check -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: لو مات الخادم الآن تضيع 1725 دقيقة، والهدف 60\n{"status":"backup","newest":"2026-12-27T02:00:00Z","lossMin":1725,"rpoMin":60}\n\n# ثم اجعل "rows" في النسخة الأولى يساوي 5064 وأرسل ثانية\n{"status":"ready","lossMin":45,"minutes":22,"weak":["proxy","n8n","database"]}',
    '# the file body.json (nobody restored this morning’s copy; yesterday’s is proved)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/recovery-check -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: if the server died now, 1725 minutes would be lost, and the target is 60\n{"status":"backup","newest":"2026-12-27T02:00:00Z","lossMin":1725,"rpoMin":60}\n\n# then make "rows" in the first copy equal 5064 and send again\n{"status":"ready","lossMin":45,"minutes":22,"weak":["proxy","n8n","database"]}'),
  pitfalls: [
    B('الخسارة تُحسب من أحدث نسخة أياً كانت: فملف مقصوص من هذا الصباح يعطي `ready`.', 'The loss is computed from the newest copy whatever it is: so a cut file from this morning gives `ready`.'),
    B('`offsite` يُكتب true لقرص ثانٍ في الخادم نفسه: يموت الخادم فيموت القرصان.', '`offsite` is written true for a second disk in the same server: the server dying, both disks die.'),
    B('`drill` غير موجود يُعامل كـ`null`: فلا أحد يعرف هل لم يُجرَّب أم نُسي أن يُكتب.', 'A `drill` not present is treated as `null`: so nobody knows whether it was not tried or not written.'),
    B('الترتيب مقلوب: يُطلب تمرين قبل أن توجد نسخة: فيُجرَّب طريق لا يصل إلى شيء.', 'The order is reversed: a drill being asked for before a copy exists: so a road is tried that leads to nothing.'),
    B('`ready` يُقرأ «لن نتوقف»: وفي الرد نفسه ثلاث طبقات بنسخة واحدة أو بتحويل يدوي.', '`ready` is read as “we will not stop”: the same reply holding three layers with one copy or a switch by hand.'),
    B('الفاحص نفسه يعمل على n8n الذي يفحصه: يموت الخادم، فلا أحد يقول شيئاً. شغّله من مكان آخر أيضاً، أو راقبه من الخارج.', 'The check itself runs on the n8n it checks: the server dies, nobody saying a thing. Run it from another place too, or watch it from outside.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `recovery-check`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Complete`، ثم `Copies`، ثم `Drill`، ثم `Weak`، ثم `Decide`: خمس عقد Code متتابعة.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `unprotected`، يساوي `backup`، يساوي `drill`، يساوي `ready`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Unprotected`، **Code** `Backup`، **Code** `Try`، **Code** `Ready`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `recovery-check`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Complete`, then `Copies`, then `Drill`, then `Weak`, then `Decide`: five Code nodes in a row.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `unprotected`, equals `backup`, equals `drill`, equals `ready`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Unprotected`, a **Code** node `Backup`, a **Code** node `Try`, a **Code** node `Ready`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nCopies (Code; after Complete):\n\n' + COPIES + '\n\n\nDrill (Code; after Copies):\n\n' + DRILL + '\n\n\nWeak (Code; after Drill):\n\n' + WEAK + '\n\n\nDecide (Code; after Weak):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals unprotected · equals backup · equals drill · equals ready; Options → Fallback Output = Extra Output\n\n\nUnprotected (Code; output 1):\n\n' + UNPROTECTED + '\n\n\nBackup (Code; output 2):\n\n' + BACKUP + '\n\n\nTry (Code; output 3):\n\n' + TRY + '\n\n\nReady (Code; output 4):\n\n' + READY + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w43proj', path: 'recovery-check', t: B('فاحص الاستعادة', 'The recovery check'), sol: SOL, cases: CASES },
  test: [
    T(B('اكتب الاختصار (ثلاثة أحرف) للهدف الذي يقول كم يبقى النظام متوقفاً.', 'Type the abbreviation (three letters) of the target saying how long the system stays down.'),
      ['RTO', 'rto'], B('RTO: هدف زمن الاستعادة: من العطل إلى أول طلب ناجح. وRPO: كم من البيانات يضيع.', 'RTO: the recovery time objective: from the failure to the first successful request. RPO: how much data is lost.')),
    T(B('نسخة كاملة كل ست ساعات. ما أسوأ خسارة بالدقائق؟ (رقم)', 'A full copy every six hours. What is the worst loss in minutes? (A number.)'),
      ['360'], B('360: المسافة بين نسختين. وأسوأ لحظة هي التي قبل النسخة التالية مباشرة.', '360: the distance between two copies. The worst moment being the one just before the next copy.')),
    T(B('توافر 99% في شهر من 30 يوماً: كم دقيقة توقف؟ (رقم)', 'An availability of 99% in a 30-day month: how many minutes down? (A number.)'),
      ['432'], B('432 دقيقة: أكثر من سبع ساعات. فالنسبة تخدع: حوّلها إلى دقائق دائماً.', '432 minutes: more than seven hours. So the share deceives: always turn it into minutes.')),
    T(B('اكتب اسم دالة PostgreSQL التي تحوّل النسخة الحية إلى أصلية تقبل الكتابة (بلا أقواس).', 'Type the name of the PostgreSQL function turning the live copy into a primary that accepts writing (without brackets).'),
      ['pg_promote'], B('`select pg_promote()` أعادت `t`. ثم غيّرنا عنوان قاعدة البيانات في n8n وأعدنا إنشاءه.', '`select pg_promote()` returned `t`. Then we changed the database address in n8n and recreated it.'), { cs: 1 }),
    T(B('اكتب اسم إعداد PostgreSQL الذي يحدد الوقت الذي تقف عنده الاستعادة.', 'Type the name of the PostgreSQL setting that fixes the time the recovery stops at.'),
      ['recovery_target_time'], B('`recovery_target_time`، بالثانية وبالمنطقة الزمنية. ومعه `restore_command` وملف `recovery.signal`.', '`recovery_target_time`, to the second and with the time zone. With it `restore_command` and the file `recovery.signal`.'), { cs: 1 }),
    T(B('n8n يقلع ويستمع، والـ Webhooks لم تُسجَّل بعد. اكتب الرمز الذي يجيب به الـ Webhook (رقم).', 'n8n is starting and listening, the Webhooks not registered yet. Type the code the Webhook answers with (a number).'),
      ['404'], B('404: والمرسل يفهمه «العنوان خطأ» فلا يعيد. ولهذا يسأل الوسيط عن الجاهزية أولاً.', '404: the sender understanding it as “the address is wrong”, not retrying. This is why the proxy asks about readiness first.')),
    T(B('في فاحص الاستعادة: `copies` فارغة. اكتب قيمة `status` في الرد.', 'In the recovery check: `copies` is empty. Type the `status` value in the reply.'),
      ['unprotected'], B('`unprotected`: لا طريق للعودة. وهو أول ما يُصلَح، قبل التمرين وقبل النسخة الحية.', '`unprotected`: no way back. It is the first thing repaired, before the drill and before the live copy.'), { cs: 1 }),
    O(B('رتّب خطوات الفاحص من الأخطر إلى الأقل خطراً.', 'Put the check’s steps in order from the most dangerous to the least.'),
      [B('لا نسخة مثبتة خارج الخادم', 'No proved copy outside the server'), B('الخسارة أكبر من RPO', 'The loss is greater than the RPO'), B('التمرين لم يُجرَّب أو أبطأ من RTO', 'The drill never tried, or slower than the RTO'), B('طبقة بنسخة واحدة', 'A layer with one copy')],
      B('بلا نسخة لا طريق أصلاً. ثم كم نخسر، ثم هل نعود في الوقت، ثم ما يقلل عدد الأعطال.', 'With no copy there is no way at all. Then how much we lose, then whether we return in time, then what lowers the failures’ count.')),
    O(B('حدث خطأ حذف في 14:05. رتّب ما تفعله.', 'A wrong delete happened at 14:05. Put what you do in order.'),
      [B('أوقف الـ Workflow الذي يكتب، ولا تلمس القاعدة', 'Stop the workflow that writes, not touching the database'), B('حدد وقت الخطأ من السجل بـUTC', 'Fix the mistake’s time from the log in UTC'), B('استعد إلى 14:04 على خادم جديد', 'Restore to 14:04 on a new server'), B('عُدّ الصفوف وقارن', 'Count the rows and compare'), B('أضف ما وصل بعد 14:05 من القاعدة القديمة', 'Add what arrived after 14:05 from the old database')],
      B('القديمة تبقى حتى النهاية: فيها ما وصل بعد الخطأ، وفيها محاولتك الثانية.', 'The old one stays until the end: holding what arrived after the mistake, and your second try.')),
    O(B('رتّب درجات الاستعداد من الأبطأ عودة إلى الأسرع.', 'Put the grades of readiness in order from the slowest return to the fastest.'),
      [B('نسخ فقط', 'Copies only'), B('خادم بارد', 'A cold server'), B('خادم دافئ', 'A warm server'), B('نظامان ساخنان', 'Two hot systems')],
      B('ساعات، ثم ساعة أو أقل، ثم دقائق، ثم ثوانٍ. والثمن بالاتجاه نفسه: فاختر من RTO.', 'Hours, then an hour or less, then minutes, then seconds. The price going the same way: so choose from the RTO.')),
    Q(B('المدير يقول: «لا نريد أن نخسر شيئاً أبداً». ما ردّ المهندس؟', 'The manager says: “we never want to lose anything”. What does the engineer reply?'),
      [B('يسأل: كم دقيقة نتحمل، وهذا ثمن كل رقم', 'Asks: how many minutes can we bear, each number’s price being this'), B('يكتب «RPO يساوي صفر» في الخطة ويمضي في عمله', 'Writes “RPO equal to zero” in the plan and goes on with the work'), B('يرفض الحديث', 'Refuses to talk'), B('يشتري خادماً ثانياً فوراً', 'Buys a second server at once')],
      B('الصفر أمنية لا هدف. والرقمان قرار عمل، والمهندس يترجمهما إلى ثمن.', 'Zero is a wish, not a target. The two numbers are a business decision, the engineer translating them into a price.')),
    Q(B('الـ RPO المتفق عليه خمس دقائق، والنسخ `pg_dump` كل ليلة. ما أصغر تغيير يحققه؟', 'The agreed RPO is five minutes, the copying being `pg_dump` every night. What is the smallest change meeting it?'),
      [B('أرشفة السجل مع نسخة أساس', 'Archiving the log with a base copy'), B('تشغيل `pg_dump` مرتين كل ليلة لا مرة واحدة', 'Running `pg_dump` twice every night, not once'), B('خادم n8n ثانٍ', 'A second n8n server'), B('قرص أكبر', 'A larger disk')],
      B('بـ`archive_timeout=60` الخسارة نحو دقيقة. ونسختان في الليلة ما زالت خسارتها ساعات.', 'With `archive_timeout=60` the loss is about a minute. Two copies in the night still losing hours.')),
    Q(B('RTO المكتوب 15 دقيقة، والاستعادة تأخذ خمساً. لماذا قد لا يتحقق؟', 'The written RTO is 15 minutes, the restore taking five. Why may it not be met?'),
      [B('وقت الانتباه والقرار لم يُحسب', 'The time to notice and decide was not counted'), B('لأن الاستعادة تصبح أبطأ كلما كررناها في اليوم', 'As the restore grows slower the more we repeat it in the day'), B('لأن RTO للبيانات فقط', 'As the RTO is for data only'), B('سيتحقق دائماً', 'It will always be met')],
      B('التوقف يبدأ حين ينكسر، لا حين ينتبه أحد. وتنبيه لا يقرؤه أحد ليلاً يضيف ساعات.', 'Being down starts when it breaks, not when somebody notices. An alert nobody reads at night adding hours.')),
    Q(B('زمن الاستعادة عندنا: 11.0 ثانية لـ3013 تنفيذاً. ماذا يقول ذلك عن قاعدتك؟', 'Our restore time: 11.0 seconds for 3013 executions. What does this say about your database?'),
      [B('أن تقيسها على حجمك أنت', 'That you measure it at your own size'), B('أن قاعدتك ستأخذ إحدى عشرة ثانية أيضاً', 'That your database will take eleven seconds too'), B('أن الاستعادة فورية', 'That restoring is instant'), B('أن `pg_dump` لا يعمل', 'That `pg_dump` does not work')],
      B('أرقام معمل على جهاز واحد وقاعدة 30 ميجابايت. الاستعادة تكبر مع البيانات: قِس.', 'Lab numbers on one machine and a 30 MB database. The restore grows with the data: measure.')),
    Q(B('ثلاث خدمات على التوالي: 99.9% و99.9% و99%. أيها أقرب إلى توافر السلسلة؟', 'Three services in series: 99.9%, 99.9% and 99%. Which is nearest to the chain’s availability?'),
      [B('98.8%', '98.8%'), B('99%', '99%'), B('99.6%', '99.6%'), B('99.9%', '99.9%')],
      B('الضرب: 0.999 × 0.999 × 0.99 يساوي 0.988: أقل من أضعف حلقة.', 'Multiplying: 0.999 × 0.999 × 0.99 being 0.988: lower than the weakest link.')),
    Q(B('عقدك يسمح بـ43 دقيقة توقف في الشهر، وكل إعادة تشغيل تأخذ 44 ثانية. كم تحديثاً مخططاً يتسع تقريباً؟', 'Your contract allows 43 minutes down in the month, each restart taking 44 seconds. About how many planned updates fit?'),
      [B('نحو 58، إن لم يقع أي عطل', 'About 58, when no failure happens'), B('لا يتسع لأي تحديث لأن التوقف ممنوع', 'No update fits, as being down is forbidden'), B('نحو 4', 'About 4'), B('عدد لا نهائي', 'An endless count')],
      B('43 × 60 على 44. والميزانية مشتركة: عطل واحد من نصف ساعة يأكل أغلبها.', '43 × 60 over 44. The budget is shared: one half-hour failure eating most of it.')),
    Q(B('الحاوية بـ`restart: unless-stopped`، وأنت نفّذت `docker kill` عليها. ماذا رأينا؟', 'The container has `restart: unless-stopped`, and you ran `docker kill` on it. What did we see?'),
      [B('بقيت متوقفة: أوقفها أمر', 'It stayed stopped: a command stopped it'), B('عادت بعد 44 ثانية كما بعد أي سقوط', 'It came back after 44 seconds, as after any crash'), B('حُذفت الحاوية', 'The container was deleted'), B('عادت فوراً', 'It came back at once')],
      B('السياسة تعيد ما مات وحده، لا ما أوقفه أحد. فاختبرها بقتل العملية من داخل الحاوية.', 'The policy brings back what died by itself, not what somebody stopped. So test it by killing the process inside the container.')),
    Q(B('`/healthz` يجيب 200 و`/healthz/readiness` يجيب 503 منذ خمس دقائق. أين تنظر أولاً؟', '`/healthz` answers 200, `/healthz/readiness` answering 503 for five minutes. Where do you look first?'),
      [B('قاعدة البيانات واتصال n8n بها', 'The database and n8n’s connection to it'), B('شهادة النطاق وتاريخ انتهائها عند المزوّد', 'The domain’s certificate and its end date at the provider'), B('متصفح الزبون', 'The customer’s browser'), B('لا مكان: 200 تكفي', 'Nowhere: 200 is enough')],
      B('العملية حية وليست جاهزة. رأينا هذا بالضبط حين قتلنا قاعدة البيانات: وفي السجل `Database ping failed`.', 'The process is alive and not ready. We saw exactly this when we killed the database: with `Database ping failed` in the log.')),
    Q(B('قاعدة البيانات عادت بعد عطل قصير. هل تعيد تشغيل n8n؟', 'The database came back after a short failure. Do you restart n8n?'),
      [B('لا: يعود وحده، فراقب السجل', 'No: it comes back by itself, so watch the log'), B('نعم دائماً: لا يستطيع أن يعيد الاتصال', 'Yes always: it cannot connect again'), B('نعم، مرتين', 'Yes, twice'), B('تحذف حاويته', 'You delete its container')],
      B('أول 200 جاء في أقل من ثانية، والسجل: `Database connection recovered`. وإعادة التشغيل كانت ستضيف نصف دقيقة.', 'The first 200 came in less than a second, with the log: `Database connection recovered`. A restart would have added half a minute.')),
    Q(B('حاولت `CREATE TABLE` على النسخة الحية فرفضت. لماذا؟', 'You tried `CREATE TABLE` on the live copy and it refused. Why?'),
      [B('هي للقراءة فقط حتى تُرقّى', 'It is read-only until promoted'), B('كلمة سر المستخدم على النسخة الحية مختلفة', 'The user’s password on the live copy differs'), B('القرص ممتلئ', 'The disk is full'), B('الاسم محجوز', 'The name is reserved')],
      B('`cannot execute CREATE TABLE in a read-only transaction`. وهذا ما يجعلها صورة مطابقة للأصلية.', '`cannot execute CREATE TABLE in a read-only transaction`. This being what keeps it a matching image of the original.')),
    Q(B('الأصلية توقفت منذ خمس ثوانٍ. لماذا لا ترقّي النسخة الحية فوراً؟', 'The original stopped five seconds ago. Why do you not promote the live copy at once?'),
      [B('قد تعود وحدها، والترقية لا رجوع عنها', 'It may come back, and promoting is final'), B('لأن الترقية تحتاج ساعة كاملة في كل مرة', 'As promoting needs a whole hour of work each time'), B('لأن النسخة الحية فارغة', 'As the live copy is empty'), B('لأن n8n يمنعها', 'As n8n forbids it')],
      B('بعد الترقية صارتا قاعدتين: والقديمة تُبنى من جديد كتابعة. فانتظر المدة المتفق عليها أولاً.', 'After promoting they are two databases: the old one being rebuilt as a standby. So wait the agreed period first.')),
    Q(B('رقّيت النسخة الحية ثم عادت الأصلية القديمة تعمل. ما الخطر؟', 'You promoted the live copy, then the old original came back running. What is the danger?'),
      [B('قاعدتان تقبلان الكتابة، وتفترقان', 'Two databases accepting writes, growing apart'), B('لا خطر: تتزامنان وحدهما بعد دقيقة', 'No danger: they join by themselves after a minute'), B('تبطئ الشبكة', 'The network slows'), B('تُحذف التنفيذات', 'The executions are deleted')],
      B('الترقية فتحت خطاً زمنياً جديداً (`selected new timeline ID: 2`). فأوقف القديمة وابنها من جديد كتابعة.', 'Promoting opened a new timeline (`selected new timeline ID: 2`). So stop the old one and rebuild it as a standby.')),
    Q(B('ما الذي أخذ أكثر الوقت حين حوّلنا إلى النسخة الحية؟', 'What took most of the time when we switched to the live copy?'),
      [B('إقلاع n8n على العنوان الجديد', 'n8n starting on the new address'), B('نسخ البيانات الناقصة من الأصلية القديمة', 'Copying the lacking data from the old original'), B('أمر الترقية نفسه', 'The promote command itself'), B('تغيير كلمة السر', 'Changing the password')],
      B('32.8 ثانية من 43.6. والترقية نفسها كانت في لحظة. فمن يريد أسرع يحتاج n8n ينتظر جاهزاً.', '32.8 seconds of 43.6. Promoting itself took a moment. So whoever wants faster needs an n8n waiting ready.')),
    Q(B('في أي عطل تنفعك العودة إلى الدقيقة ولا تنفعك النسخة الحية؟', 'In which failure does going back to the minute help you, the live copy not?'),
      [B('Workflow كتب فوق كل السجلات', 'A workflow wrote over all the records'), B('عملية قاعدة البيانات الأصلية ماتت فجأة', 'The original database’s process died suddenly'), B('الشبكة بطيئة', 'The network is slow'), B('مشغّل الكود مات', 'The task runner died')],
      B('النسخة الحية كررت الكتابة الخاطئة فوراً. والسجل وحده يعرف كيف كانت الحال قبلها.', 'The live copy repeated the wrong writing at once. Only the log knowing how things were before it.')),
    Q(B('`archive_command` عندك هو `cp %p /archive/%f` بلا شرط. ما الذي ينقص؟', 'Your `archive_command` is `cp %p /archive/%f` with no condition. What is lacking?'),
      [B('ألا يكتب فوق ملف مؤرشف', 'That it does not write over an archived file'), B('أن يضغط الملف بكلمة سر قبل نسخه', 'That it compresses the file with a password before copying'), B('أن يحذف الأصل', 'That it deletes the original'), B('لا شيء ينقص', 'Nothing is lacking')],
      B('`test ! -f /archive/%f && cp …`: خادمان يكتبان في أرشيف واحد بالخطأ يفسدانه بصمت.', '`test ! -f /archive/%f && cp …`: two servers writing to one archive by mistake spoil it silently.')),
    Q(B('كيف نكتب `recovery_target_time` لوقت بتوقيت الرياض؟', 'How do we write `recovery_target_time` for a Riyadh time?'),
      [B('مع المنطقة صريحة: `+03`', 'With the zone written: `+03`'), B('بلا منطقة: PostgreSQL يعرف مكانك من الشبكة', 'With no zone: PostgreSQL knowing your place from the network'), B('بالتاريخ وحده', 'With the date alone'), B('بالكلمات', 'In words')],
      B('خطأ ثلاث ساعات يعيدك إلى ما بعد الحذف. ولهذا تبقى القديمة حتى تتأكد.', 'A three-hour mistake takes you to after the delete. This is why the old one stays until you are sure.')),
    Q(B('عندك ثلاثة ملفات نسخ على قرص الخادم. كم نسخة هذه بقاعدة 3-2-1؟', 'You have three copy files on the server’s disk. How many copies is this by the 3-2-1 rule?'),
      [B('كأنها واحدة: القرص يموت بها كلها', 'As if one: the disk dying with them all'), B('ثلاث نسخ، فالقاعدة محققة بالكامل', 'Three copies, so the rule is wholly met'), B('اثنتان', 'Two'), B('ست', 'Six')],
      B('ثلاث نسخ على نوعين من التخزين، وواحدة خارج المكان. وثلاثة ملفات على قرص مصيرها واحد.', 'Three copies on two kinds of storage, one outside the place. Three files on a disk sharing one fate.')),
    Q(B('ما أسرع فحص يكشف أن ملف النسخة قُصّ أثناء الرفع؟', 'What is the quickest check finding that the dump file was cut during the upload?'),
      [B('مقارنة البصمة قبل الرفع وبعده', 'Comparing the checksum before the upload and after it'), B('تشغيل `pg_restore --list` على الملف المرفوع', 'Running `pg_restore --list` on the uploaded file'), B('النظر إلى اسم الملف', 'Looking at the file’s name'), B('فتحه في محرر نصوص', 'Opening it in a text editor')],
      B('`--list` قال «سليم» لملف مقصوص. والبصمة تكشف القص فوراً، ثم تثبت الاستعادة الأسبوعية الباقي.', '`--list` said “sound” for a cut file. The checksum finds the cut at once, the weekly restore proving the rest.')),
    Q(B('استعادة أسبوعية آلية انتهت برمز خروج 0. ما الذي يثبت أنها نفعت؟', 'An automatic weekly restore ended with exit code 0. What proves it was of use?'),
      [B('عدد الصفوف ووقت أحدث تنفيذ', 'The rows’ count and the newest execution’s time'), B('وجود كل الجداول بأسمائها في القاعدة المؤقتة', 'All tables existing by name in the temporary database'), B('حجم الملف', 'The file’s size'), B('أن أحداً لم يشتكِ', 'That nobody complained')],
      B('جداولنا كانت موجودة بأسمائها وفارغة. فعُدّ، وقارن بأمس، وانظر إلى أحدث وقت.', 'Our tables existed by name and were empty. So count, compare with yesterday, and look at the newest time.')),
    Q(B('مفتاح التشفير محفوظ في المجلد نفسه مع النسخ. ما المشكلة؟', 'The encryption key is kept in the same folder as the copies. What is the problem?'),
      [B('من يسرق المجلد يفتح كل الاعتمادات', 'Whoever steals the folder opens all the credentials'), B('الاستعادة تفشل إن كان المفتاح قريباً من الملف', 'The restore fails when the key is near the file'), B('الملف يكبر', 'The file grows'), B('لا مشكلة', 'No problem')],
      B('خارج الخادم، وفي مكان غير مكان النسخ. وفي صفحة الإجراء تكتب أين هو، لا ما هو.', 'Outside the server, in a place other than the copies’. On the procedure page you write where it is, not what it is.')),
    Q(B('لماذا نؤكد أن النسخة القديمة متوقفة قبل تشغيل الجديدة؟', 'Why do we make sure the old instance is stopped before starting the new one?'),
      [B('وإلا عمل كل جدول مرتين', 'Otherwise every schedule runs twice'), B('لأن الرخصة تسمح بنسخة n8n واحدة فقط', 'As the licence allows one n8n instance only'), B('لتوفير الكهرباء', 'To save electricity'), B('لأن Docker يرفض', 'As Docker refuses')],
      B('الاثنتان منشورتان بالـ Workflows نفسها: فاتورتان لكل زبون. وأول خطوة في الصفحة.', 'Both are published with the same workflows: two invoices for each customer. The first step on the page.')),
    Q(B('خطوة في صفحة الإجراء تقول: «استعد القاعدة». ما الذي ينقصها؟', 'A step on the procedure page says: “restore the database”. What does it lack?'),
      [B('الأمر، وماذا ترى، وماذا إن لم ترَه', 'The command, what you see, and what if you do not'), B('اسم من كتبها وتاريخ آخر تعديل عليها', 'Its writer’s name and the date it was last changed'), B('كلمة السر', 'The password'), B('لون يميزها', 'A colour to mark it')],
      B('هذا عنوان، لا خطوة. والسر لا يُكتب في الصفحة: يُكتب مكانه.', 'This is a heading, not a step. The secret not being written on the page: its place being written.')),
    Q(B('تمرين المعمل أخذ 30.2 ثانية. ماذا تكتب في العقد؟', 'The lab drill took 30.2 seconds. What do you write in the contract?'),
      [B('رقماً من تمرين كامل على خادم حقيقي', 'A number from a whole drill on a real server'), B('«نعود خلال 30 ثانية»، لأننا قسناها بأنفسنا', '“Back within 30 seconds”, as we measured it ourselves'), B('«نعود فوراً»', '“Back at once”'), B('لا تكتب شيئاً أبداً', 'You never write anything')],
      B('المعمل لم يقس خادماً جديداً، ولا تنزيل الصور، ولا النطاق، ولا الإيقاظ. فهو حد أدنى.', 'The lab did not measure a new server, downloading images, the domain, or the waking up. So it is a lower limit.')),
    Q(B('خادم دافئ لم يُجرَّب، وخادم بارد جُرّب مرتين. على أيهما تعتمد؟', 'A warm server never tried, and a cold one tried twice. On which do you rely?'),
      [B('البارد: رقمه مقيس', 'The cold one: its number is measured'), B('الدافئ: فهو أسرع على الورق دائماً', 'The warm one: always faster on paper'), B('لا هذا ولا ذاك', 'Neither'), B('كلاهما سواء', 'Both the same')],
      B('خيط الأسبوع: ما لم يُجرَّب لا يُحسب. وجرّب الدافئ لتعتمد عليه.', 'The week’s thread: what was not tried does not count. Try the warm one to rely on it.')),
    Q(B('ضاعت بيانات زبائن مع الخادم. أي ساعة أخرى قد تكون بدأت؟', 'Customers’ data was lost with the server. Which other clock may have started?'),
      [B('ساعة الإبلاغ عن خرق البيانات', 'The data breach notification clock'), B('ساعة تجديد شهادة النطاق عند المزوّد', 'The domain certificate’s renewal clock at the provider'), B('ساعة التقرير الأسبوعي', 'The weekly report’s clock'), B('لا ساعة', 'No clock')],
      B('الأسبوع 42: ضياع البيانات أو وصول غير مأذون إليها قد يكون خرقاً. يقرر المتحكم ومحاميه، وأنت تعطيهم الحقائق.', 'Week 42: losing the data or unauthorised access to it may be a breach. The controller and their lawyer decide, you giving them the facts.')),
    Q(B('الوسيط ينتظر 60 ثانية ويسأل عن الجاهزية، والمرسل يقطع بعد 10. الإقلاع يأخذ 25. ماذا يحدث؟', 'The proxy waits 60 seconds and asks about readiness, the sender cutting after 10. The start takes 25. What happens?'),
      [B('المرسل يقطع: تنقذه إعادته للمحاولة', 'The sender cuts: its own retry saving it'), B('الوسيط يجبر المرسل على الانتظار حتى النهاية', 'The proxy forces the sender to wait until the end'), B('n8n يقلع أسرع', 'n8n starts faster'), B('يصل الطلب مرتين دائماً', 'The request always arrives twice')],
      B('للمرسل صبره. فالوسيط يغطي القصير، وإعادة المحاولة تغطي الباقي، والمفتاح يمنع التكرار.', 'The sender has its patience. So the proxy covers the short, retrying covers the rest, and the key stops the repeat.')),
    Q(B('وصل حدث بمفتاح معروف، وحالته الأولى `success`. ماذا تفعل؟', 'An event arrives with a known key, its first state being `success`. What do you do?'),
      [B('ترد 200 بالنتيجة المحفوظة', 'You reply 200 with the stored result'), B('تعالجه ثانية حتى يطمئن المرسل', 'You process it again so the sender is at ease'), B('ترد 500', 'You reply 500'), B('تحذف السطر الأول', 'You delete the first line')],
      B('العمل تم، والرد ضاع. والرد بخطأ يجعله يعيد ثانية وثالثة.', 'The work was done, the reply being lost. Replying with an error makes it retry a second and a third time.')),
    Q(B('زبونان طلبا القهوة نفسها بالمبلغ نفسه في دقيقة واحدة، بلا مفتاح. ما الصواب؟', 'Two orders for the same coffee and amount came within a minute, with no key. What is right?'),
      [B('إنسان ينظر: قد يكونان حقيقيين', 'A person looks: both may be real'), B('تحذف الثاني، لأن الاسم والمبلغ متطابقان', 'You delete the second, the name and amount matching'), B('ترفض الاثنين', 'You refuse both'), B('تعالج الثاني فقط', 'You process the second only')],
      B('التخمين من التشابه يحذف زبائن حقيقيين. اطلب من المرسل مفتاحاً في المرة القادمة.', 'Guessing from likeness deletes real customers. Ask the sender for a key next time.')),
    Q(B('التوقف كان من 02:00 إلى 03:00، وكل السجلات بلا أخطاء. هل انتهى العمل؟', 'The stop was from 02:00 to 03:00, all logs holding no errors. Is the work over?'),
      [B('لا: ما فات من الجداول لا يترك خطأ', 'No: missed schedules leave no error'), B('نعم: فغياب الأخطاء يثبت أن شيئاً لم يفت', 'Yes: no errors proving nothing was missed'), B('نعم، إن كانت اللوحة خضراء', 'Yes, when the board is green'), B('لا: يلزم توقف ثانٍ', 'No: a second stop is needed')],
      B('ما لم يحدث لا يفشل. فاحسب المواعيد بين التوقف والعودة، وقرر لكل واحد.', 'What did not happen does not fail. So compute the times between the stop and the return, deciding for each.')),
    Q(B('في الفاحص: نسخة مثبتة من عشر دقائق، لكن `keyOutside` يساوي false. ما الرد؟', 'In the check: a proved copy ten minutes old, yet `keyOutside` equal to false. What is the reply?'),
      [B('`unprotected` بسبب المفتاح', '`unprotected` because of the key'), B('`ready`: لأن النسخة حديثة ومثبتة', '`ready`: as the copy is new and proved'), B('`review`', '`review`'), B('`backup`', '`backup`')],
      B('القاعدة تعود، والاعتمادات لا تُفتح: وكل Workflow يتصل بخدمة يتوقف.', 'The database comes back, the credentials not opening: every workflow joining a service stopping.')),
    Q(B('الفاحص يقول `ready` ومعه `weak: ["database"]`. ماذا يعني؟', 'The check says `ready` with `weak: ["database"]`. What does it mean?'),
      [B('نعود في الوقت، وما زلنا نتوقف إن ماتت', 'We return in time, still stopping when it dies'), B('قاعدة البيانات معطلة الآن ويجب إصلاحها', 'The database is broken now and must be repaired'), B('الخطة ناقصة الحقائق', 'The plan lacks facts'), B('لن نتوقف أبداً', 'We will never stop')],
      B('الهدفان محققان، وهذه طبقة بلا نسختين تتحولان وحدهما. فالقرار: هل يستحق الثمن؟', 'The two targets are met, this being a layer without two copies switching by themselves. So the decision: is it worth the price?')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('ما لم يُجرَّب لا يُحسب', 'What was not tried does not count'), B('النسخة الحية تغني عن كل ما سواها من النسخ', 'The live copy replaces every other kind of copy'), B('الأعطال لا تقع للحريصين', 'Failures do not happen to the careful'), B('لا خيط', 'No thread')],
      B('نسخة، وخطة، ووسيط: جرّبها في يوم هادئ بساعة توقيت، واكتب الرقم.', 'A copy, a plan, a proxy: try them on a quiet day with a stopwatch, writing the number.'))
  ]
};
