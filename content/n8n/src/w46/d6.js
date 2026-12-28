// n8n week 46, day 6 — the week's review, the project "the support desk", and the 42-question test.
// The project repairs nothing and answers nobody: one report from a client, with facts a person confirmed,
// arrives with the client's plan, and it says what kind of work it is, how serious, by when a person must
// have replied, and who carries the cost. The kinds, the order of the checks and the example hours are OUR
// design. Who truly carries a cost is what the signed agreement says: this is not legal advice. Times are
// the client's local times; public holidays count only when they are given. No market price, "healthy"
// margin or standard reply time is given anywhere in the week: we have no source for one.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { report, plan } = $json.body;

// ---- a desk that cannot read the report or the plan promises nothing ----
const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
if (!isObject(report) || !isObject(plan)) throw new Error('Invalid input');

return { json: { report, plan } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { report, plan } = $json;

const yesNo = value => typeof value === 'boolean';
const positive = value => typeof value === 'number' && Number.isFinite(value) && value > 0;
const missing = [];
const need = (name, fine) => { if (!fine) missing.push(name); };

need('at', typeof report.at === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(report.at) && !Number.isNaN(Date.parse(report.at + ':00Z')));
need('isNew', yesNo(report.isNew));
if (report.isNew === true) need('hoursNeeded', positive(report.hoursNeeded));
else {
  need('cause', ['us', 'client', 'provider', 'nobody'].includes(report.cause));
  for (const name of ['stopped', 'atRisk', 'otherWay']) need(name, yesNo(report[name]));
}

// the plan is written once and must still be readable a year later
const desk = plan.desk || {};
need('plan.desk', Array.isArray(desk.days) && desk.days.length > 0 && desk.days.every(day => Number.isInteger(day) && day >= 0 && day <= 6)
  && Number.isInteger(desk.from) && Number.isInteger(desk.to) && desk.from >= 0 && desk.from < desk.to && desk.to <= 24
  && (desk.holidays === undefined || (Array.isArray(desk.holidays) && desk.holidays.length <= 300)));
// the clock loops over these hours: without a ceiling one huge number would stop the instance
need('plan.replyHours', Array.isArray(plan.replyHours) && plan.replyHours.length === 3 && plan.replyHours.every(value => positive(value) && value <= 1000));
need('plan.warrantyUntil', /^\d{4}-\d{2}-\d{2}$/.test(plan.warrantyUntil || ''));
need('plan.hoursLeft', typeof plan.hoursLeft === 'number' && plan.hoursLeft >= 0);

return { json: { report, plan, missing } };`;
const KIND = String.raw`const { report, plan, missing } = $json;
if (missing.length > 0) return { json: $json };

// Monday's limits: what is it, and who carries the cost?
let kind;
let pays;
if (report.isNew) kind = 'change';
else if (report.cause === 'provider') { kind = 'elsewhere'; pays = 'nobody: the cause is at another service'; }
else if (report.cause === 'client') { kind = 'repair'; pays = 'charged, without blame'; }
else if (report.cause === 'us' && report.at.slice(0, 10) <= plan.warrantyUntil) { kind = 'repair'; pays = 'free: our mistake, inside the warranty'; }
else { kind = 'repair'; pays = 'inside the plan'; }

return { json: { ...$json, kind, pays } };`;
const GRADE = String.raw`const { report, missing, kind } = $json;
if (missing.length > 0) return { json: $json };

// the effect on their work decides, never the tone. A new wish can wait.
let grade = 3;
if (kind !== 'change') {
  if (report.atRisk || (report.stopped && !report.otherWay)) grade = 1;
  else if (report.stopped) grade = 2;
}
return { json: { ...$json, grade } };`;
const DUE = String.raw`const { report, plan, missing, grade } = $json;
if (missing.length > 0) return { json: $json };

// a promise in working hours: the clock stops when the desk is closed
const { days, from, to } = plan.desk;
const closed = Array.isArray(plan.desk.holidays) ? plan.desk.holidays : [];
const MINUTE = 60000;
let now = Date.parse(report.at + ':00Z');
let left = Math.round(plan.replyHours[grade - 1] * 60);
while (left > 0) {
  const date = new Date(now);
  const midnight = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
  const open = midnight + from * 60 * MINUTE;
  const close = midnight + to * 60 * MINUTE;
  if (!days.includes(date.getUTCDay()) || closed.includes(date.toISOString().slice(0, 10)) || now >= close) {
    now = midnight + 1440 * MINUTE;
    continue;
  }
  if (now < open) now = open;
  const today = Math.min(left, (close - now) / MINUTE);
  now += today * MINUTE;
  left -= today;
}
return { json: { ...$json, replyBy: new Date(now).toISOString().slice(0, 16) } };`;
const DECIDE = String.raw`const { missing, kind } = $json;

// whatever is not named here goes to the Switch's fallback: a person asks what is missing
const route = missing.length > 0 ? 'review' : kind;
return { json: { ...$json, route } };`;
const CHANGE = String.raw`// a new wish is good news: it gets a choice, not a closed door
const { report, plan, replyBy } = $json;
const fits = report.hoursNeeded <= plan.hoursLeft;
return { json: { status: 'change', offer: fits ? 'from the improvement hours' : 'a written request with a price', hoursLeft: fits ? plan.hoursLeft - report.hoursNeeded : plan.hoursLeft, replyBy } };`;
const ELSEWHERE = String.raw`// the repair is not in our hands; the reply is
const { grade, replyBy, report } = $json;
return { json: { status: 'elsewhere', grade, replyBy, owed: report.otherWay ? 'a reply, a proof, and the other way' : 'a reply, a proof, and news every two hours' } };`;
const REPAIR = String.raw`const { grade, replyBy, pays } = $json;
return { json: { status: 'repair', grade, replyBy, pays } };`;
const REVIEW = String.raw`// the fallback output: facts are missing. These are the questions to ask now.
return { json: { status: 'review', ask: $json.missing } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Kind', code: KIND },
  { name: 'Grade', code: GRADE },
  { name: 'Due', code: DUE },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('change'), rule('elsewhere'), rule('repair')],
    outs: [[{ name: 'Change', code: CHANGE }], [{ name: 'Elsewhere', code: ELSEWHERE }], [{ name: 'Repair', code: REPAIR }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const PLAN = { desk: { days: [0, 1, 2, 3, 4], from: 9, to: 17 }, replyHours: [1, 4, 16], warrantyUntil: '2026-12-31', hoursLeft: 4 };
const FAIL = { at: '2026-12-27T10:00', isNew: false, cause: 'us', stopped: true, atRisk: false, otherWay: false };
const req = (change, plan) => ({ report: Object.assign({}, FAIL, change || {}), plan: Object.assign({}, PLAN, plan || {}) });
const FIRST = req({ at: '2026-12-24T16:00', cause: 'client', otherWay: true });
const FREE = 'free: our mistake, inside the warranty';
const CHARGED = 'charged, without blame';
const INSIDE = 'inside the plan';
const repair = (grade, replyBy, pays) => ({ status: 'repair', grade, replyBy, pays });
const review = (...ask) => ({ status: 'review', ask });
const wish = (hoursNeeded, at) => ({ report: { at: at || '2026-12-27T10:00', isNew: true, hoursNeeded }, plan: PLAN });
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [req(), repair(1, '2026-12-27T11:00', FREE)],
  [FIRST, repair(2, '2026-12-27T12:00', CHARGED)],
  [req({ at: '2027-01-03T10:00' }), repair(1, '2027-01-03T11:00', INSIDE)],
  [req({ at: '2026-12-31T10:00' }), repair(1, '2026-12-31T11:00', FREE)],
  [req({ cause: 'nobody', stopped: false }), repair(3, '2026-12-29T10:00', INSIDE)],
  [req({ cause: 'nobody', otherWay: true }), repair(2, '2026-12-27T14:00', INSIDE)],
  [req({ cause: 'client', atRisk: true, stopped: false, otherWay: true }), repair(1, '2026-12-27T11:00', CHARGED)],
  [req({ at: '2026-12-25T23:30' }), repair(1, '2026-12-27T10:00', FREE)],
  [req({ at: '2026-12-27T07:00' }), repair(1, '2026-12-27T10:00', FREE)],
  [req({ at: '2026-12-24T16:30' }), repair(1, '2026-12-27T09:30', FREE)],
  [req({}, { desk: { days: [0, 1, 2, 3, 4], from: 9, to: 17, holidays: ['2026-12-27'] } }), repair(1, '2026-12-28T10:00', FREE)],
  [req({ cause: 'provider' }), { status: 'elsewhere', grade: 1, replyBy: '2026-12-27T11:00', owed: 'a reply, a proof, and news every two hours' }],
  [req({ cause: 'provider', otherWay: true }), { status: 'elsewhere', grade: 2, replyBy: '2026-12-27T14:00', owed: 'a reply, a proof, and the other way' }],
  [wish(3), { status: 'change', offer: 'from the improvement hours', hoursLeft: 1, replyBy: '2026-12-29T10:00' }],
  [wish(4), { status: 'change', offer: 'from the improvement hours', hoursLeft: 0, replyBy: '2026-12-29T10:00' }],
  [wish(6), { status: 'change', offer: 'a written request with a price', hoursLeft: 4, replyBy: '2026-12-29T10:00' }],
  [wish(1, '2026-12-24T16:00'), { status: 'change', offer: 'from the improvement hours', hoursLeft: 3, replyBy: '2026-12-28T16:00' }],
  [req({ cause: 'no idea' }), review('cause')],
  [req({ isNew: undefined, cause: undefined, stopped: 'yes' }), review('isNew', 'cause', 'stopped')],
  [{ report: { at: '2026-12-27T10:00', isNew: true }, plan: PLAN }, review('hoursNeeded')],
  [req({ at: 'this morning' }, { replyHours: [1, 4] }), review('at', 'plan.replyHours')],
  [req({}, { replyHours: [1e12, 4, 16] }), review('plan.replyHours')],
  [req({}, { desk: { days: [0, 1, 2, 3, 4], from: 9, to: 17, holidays: Array(301).fill('2026-12-27') } }), review('plan.desk')],
  [{ report: {}, plan: {} }, review('at', 'isNew', 'cause', 'stopped', 'atRisk', 'otherWay', 'plan.desk', 'plan.replyHours', 'plan.warrantyUntil', 'plan.hoursLeft')],
  [{ report: 'HELP!!!', plan: PLAN }, INVALID_REPLY],
  [{ report: FAIL }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع إدارة الوكالة، وتبني «مكتب البلاغات»: يقرأ بلاغاً وباقة العميل، ويقول ما نوعه، وما درجته، ومتى يجب أن يرد إنسان، ومن يحمل الثمن. ثم تختبر نفسك. الأسبوع 47 يُفتح عند 70% أو أكثر.',
    'Review the week of running an agency, and build “the support desk”: reading a report and the client’s plan, and saying what kind it is, its grade, when a person must reply, and who carries the cost. Then test yourself. Week 47 opens at 70% or more.'),
  review: [
    B('الأحد: ما حول الأتمتة يتغير ولو لم يلمسها أحد: مفاتيح تنتهي، وخدمات تغيّر ردّها، وn8n يُحدَّث. والباقة مهام تُعدّ بإيقاع، لا كلمات جميلة. وتتبع أثقل Workflow لا عددها. والتقرير صفحة بأربعة أقسام، فيها العطل قبل أن يُسأل عنه. وشهر من الأصفار سؤال.', 'Sunday: what surrounds the automation changes even when nobody touches it: keys end, services change their reply, n8n is updated. The plan is counted tasks with a rhythm, no beautiful words. It follows the heaviest workflow, not their count. The report is a page with four parts, holding the failure before it is asked about. A month of zeros is a question.'),
    B('الاثنين: عِد برد إنسان، واجعل الحل هدفاً. والدرجة من الأثر لا من النبرة. والساعة تعمل أثناء الدوام فقط: الخميس 16:00 زائد أربع ساعات عمل يساوي الأحد 12:00. والرصيد يُعطى بلا طلب. وما لا يدخل يُكتب بأمثلة، ولا يكون أول جملة.', 'Monday: promise a person’s reply, making the solving a target. The grade comes from the effect, not the tone. The clock runs while the desk is open only: Thursday 16:00 plus four working hours being Sunday 12:00. The credit is given unasked. What is not included is written with examples, not being the first sentence.'),
    B('الثلاثاء: مكان واحد لكل عميل، ثماني صفحات بصاحب وتاريخ: فالقديمة أخطر من الغائبة. وداخل الـ Workflow: أسماء جُمل، وملاحظات تقول لماذا. والفهرس يُبنى من الملفات كل ليلة، ويجيب: توقفت هذه الخدمة، من يتأثر؟ والخروج بنظام: هم يدخلون قبل أن نخرج.', 'Tuesday: one place for each client, eight pages with an owner and a date: the old being more dangerous than the absent. Inside the workflow: names that are sentences, notes saying why. The catalogue is built from the files each night, answering: this service stopped, who is touched? Leaving in order: they get in before we get out.'),
    B('الأربعاء: ست مراحل، والانتقال بشرط لا بتاريخ. و«انتهى» قائمة من ثمانية أسطر، منها تنبيه وصل فعلاً حين كُسر شيء عمداً. والعميل يجرّب بحالاته ويوافق كتابة. والمراقبة تنتهي بعشرة أيام هادئة متتالية. والتقدير يُضرب في خطئك المعتاد، بحسب نوع العمل.', 'Wednesday: six stages, moving by a condition, not a date. “Done” is a list of eight lines, an alert that truly arrived when a thing was broken on purpose among them. The client tries with their cases, agreeing in writing. The watch ends by ten calm days in a row. The estimate is multiplied by your usual mistake, by the kind of work.'),
    B('الخميس: ما يبقى لا ما يُدفع. وتكلفة الساعة على المدفوع فقط. و100% مدفوعة فخ. والتسرّب أول ما يُغلق. والتوقع بأيام الدفع الحقيقية، والمتنازع عليها يخرج من التذكير. والتوظيف آخر الأبواب. وعميل بأكثر من نصف الدخل خطر. والعقود لمحامٍ، والأرقام لمحاسب.', 'Thursday: what stays, not what is paid. The hour’s cost over the paid only. 100% paid is a trap. The leak is the first closed. The forecast is with real paying days, the disputed leaving the reminders. Hiring is the last door. A client above half the income is a danger. The contracts being for a lawyer, the numbers for an accountant.'),
    B('خيط الأسبوع: اجعل العمل يعيش بلا بطل. عملية تُنسخ، وصفحات يفتحها غيرك، ووعد تحسبه آلة، وأرقام تراها كل أسبوع. وحذفنا من هذا الأسبوع نسباً «صحية» كانت في نسخته القديمة، لأننا لم نجد لها مصدراً. وهذه عادة خذها معك: رقم بلا مصدر يُحذف، ولو كان جميلاً.', 'The week’s thread: make the work live without a hero. A process that is copied, pages another opens, a promise a machine computes, and numbers you see each week. We removed from this week “healthy” percents its old version held, as we found no source for them. Take this habit with you: a number without a source is removed, even when beautiful.')
  ],
  project: B('مشروع الأسبوع: «مكتب البلاغات». بلاغ وصل من عميل، والمكتب يجيب عن أربعة أسئلة: **ما نوعه؟ وما درجته؟ ومتى يجب أن يرد إنسان؟ ومن يحمل الثمن؟** **تنبيه:** المكتب لا يصلح شيئاً ولا يرد على أحد: إنسان يؤكد الحقائق، وإنسان يرد. ومن يحمل الثمن فعلاً هو ما يقوله اتفاقكما الموقّع: وليس هذا رأياً قانونياً. **Webhook** (POST، المسار `support-desk`) يستقبل `report`: `at` (وقت محلي مثل `2026-12-24T16:00`)، و`isNew` (طلب جديد؟)، وللجديد `hoursNeeded`، ولغيره `cause` (`us` أو `client` أو `provider` أو `nobody`) و`stopped` و`atRisk` و`otherWay`. و`plan`: `desk` (`{ days, from, to, holidays }`)، و`replyHours` (ثلاثة أرقام للدرجات 1 و2 و3، كل واحد 1000 على الأكثر)، و`warrantyUntil`، و`hoursLeft` (ساعات التحسين الباقية). ثم: **Guard**، ومخرج الخطأ إلى **Invalid**. **Complete**: ما الذي ينقص؟ **Kind**: النوع ومن يحمل الثمن. **Grade**: من الأثر، والطلب الجديد 3. **Due**: موعد الرد بساعات العمل: كود يوم الاثنين. **Decide**. **Switch** باسم **Route**: `change` و`elsewhere` و`repair`، ومخرجه الاحتياطي إلى **Review**: وفيه الأسئلة التي تُسأل الآن.',
    'The week project: “The support desk”. A report arrived from a client, the desk answering four questions: **what kind is it? What is its grade? When must a person reply? Who carries the cost?** **Mind:** the desk repairs nothing and replies to nobody: a person confirms the facts, a person replies. Who truly carries the cost is what your signed agreement says: this being no legal opinion. A **Webhook** (POST, path `support-desk`) receives `report`: `at` (a local time like `2026-12-24T16:00`), `isNew` (a new request?), for the new `hoursNeeded`, for the rest `cause` (`us`, `client`, `provider` or `nobody`), `stopped`, `atRisk` and `otherWay`. And `plan`: `desk` (`{ days, from, to, holidays }`), `replyHours` (three numbers for the grades 1, 2 and 3, each 1000 at most), `warrantyUntil`, and `hoursLeft` (the improvement hours left). Then: **Guard**, its error output going to **Invalid**. **Complete**: what is lacking? **Kind**: the kind and who carries the cost. **Grade**: from the effect, a new request being 3. **Due**: the reply’s time in working hours: Monday’s code. **Decide**. A **Switch** named **Route**: `change`, `elsewhere` and `repair`, its fallback output going to **Review**: holding the questions to ask now.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات السبع والعشرين.', 'The “Check every case” button below passes all twenty-seven cases.'),
    B('الطلبات متوقفة بلا بديل، بخطأ منا، داخل الضمان، الأحد 10:00: درجة 1، والرد قبل 11:00، ومجاناً.', 'Orders stopped with no other way, by our mistake, inside the warranty, on Sunday 10:00: grade 1, the reply by 11:00, free.'),
    B('بلاغ الخميس 16:00 بدرجة 2 وأربع ساعات: الموعد `2026-12-27T12:00`.', 'A report on Thursday 16:00 with grade 2 and four hours: due at `2026-12-27T12:00`.'),
    B('آخر يوم في الضمان ما زال ضماناً. واليوم الذي بعده داخل الباقة.', 'The warranty’s last day is still warranty. The day after is inside the plan.'),
    B('عطل عند مزوّد آخر: `elsewhere`، وعليك رد ودليل، وبديل أو أخبار كل ساعتين.', 'A failure at another provider: `elsewhere`, you owing a reply, a proof, and another way or news every two hours.'),
    B('طلب من 3 ساعات والباقي 4: من ساعات التحسين، ويبقى 1. ومن 6: طلب مكتوب بسعر.', 'A request of 3 hours with 4 left: from the improvement hours, 1 staying. Of 6: a written request with a price.'),
    B('سبب غير معروف: `review` لا تخمين. و`ask` فيها أسماء ما ينقص.', 'An unknown cause: `review`, no guess. `ask` holding the names of what is lacking.'),
    B('في مجلد `w46`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/support-desk.cases.json`، و`PLAN.md` و`SLA.md` و`DOCS.md` و`DONE.md` و`DELIVERY.md` و`NUMBERS.md`، بلا أسماء عملاء حقيقيين ولا أرقامهم، وكله في Git بوسم.', 'In the folder `w46`: the workflow exported and clean, its cases in `tests/support-desk.cases.json`, `PLAN.md`, `SLA.md`, `DOCS.md`, `DONE.md`, `DELIVERY.md` and `NUMBERS.md`, with no real clients’ names or numbers, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (الخميس 16:00: غيّر موظف العميل عقدة، والطلبات متوقفة، ويوجد بديل)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/support-desk -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: ساعة يوم الخميس وثلاث يوم الأحد\n{"status":"repair","grade":2,"replyBy":"2026-12-27T12:00","pays":"charged, without blame"}\n\n# ثم اجعل "cause" يساوي "provider" وأرسل ثانية\n{"status":"elsewhere","grade":2,"replyBy":"2026-12-27T12:00","owed":"a reply, a proof, and the other way"}',
    '# the file body.json (Thursday 16:00: the client’s employee changed a node, orders are stopped, there is another way)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/support-desk -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: one hour on Thursday and three on Sunday\n{"status":"repair","grade":2,"replyBy":"2026-12-27T12:00","pays":"charged, without blame"}\n\n# then make "cause" equal "provider" and send again\n{"status":"elsewhere","grade":2,"replyBy":"2026-12-27T12:00","owed":"a reply, a proof, and the other way"}'),
  pitfalls: [
    B('الموعد يُحسب بإضافة الساعات إلى الوقت: فيقع في منتصف ليلة الجمعة، ويُعدّ متأخراً كل بلاغ.', 'The due time is computed by adding hours to the time: so it falls on Friday midnight, each report counting as late.'),
    B('الدرجة تُؤخذ مما كتبه العميل: «عاجل» درجة 1، والمهذب ينتظر وطلباته متوقفة.', 'The grade is taken from what the client wrote: “urgent” being grade 1, the polite one waiting with their orders stopped.'),
    B('سبب غير معروف يُعامل كخطأ العميل: فيصله «يُحسب عليكم» قبل أن يعرف أحد ماذا حدث.', 'An unknown cause is treated as the client’s mistake: so “it is charged to you” reaches them before anybody knows what happened.'),
    B('الرد يبدأ بمن يحمل الثمن. المكتب يحسبه لك أنت: والعميل يسمع أولاً: رأيناه، وهذا ما نفعله.', 'The reply begins with who carries the cost. The desk computes it for you: the client hears first: we saw it, and this is what we do.'),
    B('العطل الرسمية نُسيت من `desk`: فأول يوم عيد يصير فيه كل وعد مكسوراً.', 'The public holidays were forgotten in `desk`: so on the first feast day each promise becomes broken.'),
    B('`hoursLeft` لا تُحدَّث بعد كل طلب: فالعشرة «الصغيرة» كلها تدخل في أربع ساعات.', '`hoursLeft` is not updated after each request: so all ten “small ones” fit in four hours.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `support-desk`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: خمس عقد **Code** متتابعة: `Complete`، ثم `Kind`، ثم `Grade`، ثم `Due`، ثم `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `change`، يساوي `elsewhere`، يساوي `repair`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Change`، **Code** `Elsewhere`، **Code** `Repair`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `support-desk`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: five **Code** nodes in a row: `Complete`, then `Kind`, then `Grade`, then `Due`, then `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `change`, equals `elsewhere`, equals `repair`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Change`, a **Code** node `Elsewhere`, a **Code** node `Repair`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nKind (Code; after Complete):\n\n' + KIND + '\n\n\nGrade (Code; after Kind):\n\n' + GRADE + '\n\n\nDue (Code; after Grade):\n\n' + DUE + '\n\n\nDecide (Code; after Due):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals change · equals elsewhere · equals repair; Options → Fallback Output = Extra Output\n\n\nChange (Code; output 1):\n\n' + CHANGE + '\n\n\nElsewhere (Code; output 2):\n\n' + ELSEWHERE + '\n\n\nRepair (Code; output 3):\n\n' + REPAIR + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w46proj', path: 'support-desk', t: B('مكتب البلاغات', 'The support desk'), sol: SOL, cases: CASES },
  test: [
    T(B('بلاغ الأربعاء 16:00، والوعد 3 ساعات عمل، والدوام الأحد إلى الخميس 9 إلى 17. في أي ساعة يوم الخميس الموعد؟ (مثل 10:00)', 'A report on Wednesday 16:00, the promise being 3 working hours, the desk Sunday to Thursday 9 to 17. At what hour on Thursday is it due? (Like 10:00.)'),
      ['11:00', '11', '11.00'], B('ساعة يوم الأربعاء، ثم ساعتان من التاسعة صباح الخميس.', 'An hour on Wednesday, then two from nine on Thursday morning.')),
    T(B('الدخل 8000 والتكلفة 6000. كم الهامش بالمئة؟ (رقم)', 'The income is 8000, the cost 6000. What is the margin in percent? (A number.)'),
      ['25', '25%'], B('(8000 − 6000) ÷ 8000. وقارنه بعملاء آخرين عندك، لا بنسبة من مقال.', '(8000 − 6000) ÷ 8000. Compare it with other clients of yours, not with an article’s percent.')),
    T(B('قدّرت 10 ساعات لنوع نسبته عندك 2.1. كم ساعة تكتب في العرض؟ (رقم)', 'You estimated 10 hours for a kind whose ratio at yours is 2.1. How many hours do you write in the offer? (A number.)'),
      ['21'], B('21. النسبة من قائمتك أنت، وتُستعمل اليوم، لا حين «نتحسن».', '21. The ratio comes from your own list, used today, not when “we get better”.')),
    T(B('اكتب بالإنجليزية اختصار تجربة العميل قبل الإطلاق (ثلاثة أحرف).', 'Type the abbreviation of the client’s trial before the launch (three letters).'),
      ['UAT', 'uat'], B('UAT: هو يضغط، بحالاته، وأنت تسكت وتكتب. وتنتهي بنعم مكتوبة.', 'UAT: they press, with their cases, you keeping silent and writing. It ends with a written yes.')),
    T(B('اكتب بالإنجليزية بادئة الوسم الذي يقول من صاحب الـ Workflow كما استعملناها (مع النقطتين).', 'Type the prefix of the tag saying who owns the workflow as we used it (with the colon).'),
      ['owner:', 'owner', 'owner :'], B('`owner:mona`. وبجانبها `client:clinic`. تصفّي بهما قائمة طويلة في ثانية.', '`owner:mona`. Beside it `client:clinic`. Filtering a long list with both in a second.')),
    T(B('في مكتب البلاغات: السبب عند مزوّد آخر. اكتب قيمة `status`.', 'In the support desk: the cause is at another provider. Type the `status` value.'),
      ['elsewhere'], B('`elsewhere`: الحل ليس بيدك، والرد والدليل بيدك.', '`elsewhere`: the solving not being in your hand, the reply and the proof being so.'), { cs: 1 }),
    T(B('طلب جديد من 5 ساعات، والباقي في الباقة 4. كم ساعة تبقى في الباقة بعد رد المكتب؟ (رقم)', 'A new request of 5 hours, 4 left in the plan. How many hours stay in the plan after the desk’s reply? (A number.)'),
      ['4', 'four'], B('4: الطلب لا يدخل فيها، فيصير مكتوباً بسعر، ولا تُمَس الساعات.', '4: the request does not fit, so it becomes a written one with a price, the hours not being touched.')),
    O(B('رتّب عقد مكتب البلاغات.', 'Put the support desk’s nodes in order.'),
      [B('Guard: هل يُقرأ؟', 'Guard: is it readable?'), B('Complete: ما الذي ينقص؟', 'Complete: what is lacking?'), B('Kind: ما نوعه ومن يحمل الثمن؟', 'Kind: which kind, and who carries the cost?'), B('Grade: ما أثره؟', 'Grade: what is its effect?'), B('Due: متى نرد؟', 'Due: when do we reply?'), B('Decide ثم Route', 'Decide, then Route')],
      B('الموعد يحتاج الدرجة، والدرجة تحتاج النوع. والنقص يُسأل عنه قبل أي وعد.', 'The due time needs the grade, the grade needing the kind. What is lacking is asked for before any promise.')),
    O(B('رتّب طريق فاتورة متأخرة.', 'Put a late invoice’s road in order.'),
      [B('كلمة لطيفة قبل الموعد', 'A kind word before the date'), B('تذكير قصير ومعه الفاتورة', 'A short reminder with the invoice'), B('«هل فيها شيء خطأ؟» بعد أسبوع', '“Is anything wrong with it?” after a week'), B('إنسان يتصل', 'A person calls')],
      B('والآلة تكتب المسودة فقط. ومن قال إن المبلغ خطأ ينتقل إلى الاتصال فوراً.', 'The machine writes the draft only. Whoever said the amount is wrong moves to the call at once.')),
    O(B('رتّب أول ساعة لزميل لا يعرف العميل.', 'Put in order the first hour of a colleague not knowing the client.'),
      [B('يفتح ملف العميل وينظر إلى تاريخ الصفحة', 'They open the client’s file, looking at the page’s date'), B('يقرأ الخريطة والفهرس', 'They read the map and the catalogue'), B('يجد العطل في دليل التشغيل', 'They find the failure in the runbook'), B('يرد على العميل بدرجة وموعد الخبر التالي', 'They reply to the client with a grade and the next news’ time'), B('يكتب ما وجده ناقصاً في الصفحات', 'They write what they found lacking in the pages')],
      B('والسطر الأخير هو ما يجعل المرة القادمة أقصر.', 'The last line being what makes the next time shorter.')),
    Q(B('عميل ألغى الباقة لأنه «لم يحدث أي عطل». ما الذي نقص؟', 'A client cancelled the plan as “no failure happened”. What was lacking?'),
      [B('تقرير يقول ما الذي مُنع', 'A report saying what was prevented'), B('عطل صغير كل شهر حتى يتذكرنا العميل', 'A small failure each month so the client remembers us'), B('سعر أقل', 'A lower price'), B('شعار أكبر', 'A larger logo')],
      B('ثلاثة أعطال مُنعت ولم يعرف بها أحد. الشهر الهادئ يحتاج صفحة.', 'Three failures were prevented, nobody knowing. The calm month needs a page.')),
    Q(B('ما الثلاثة التي لا تُباع صيانة بدونها؟', 'Which three is maintenance never sold without?'),
      [B('التنبيه، والنسخة، وتحديثات الأمان', 'The alert, the backup, and security updates'), B('الاجتماع الشهري، والهدايا، وبطاقة العيد', 'The monthly meeting, gifts, and a feast card'), B('التقرير، والشعار، والموقع', 'The report, the logo, and the site'), B('لا شيء إلزامي', 'Nothing is required')],
      B('بغيرها الكلمة فارغة: العطل يحدث ولا يُعرف، أو يُعرف ولا يُستعاد منه.', 'Without them the word is empty: the failure happens unknown, or is known with nothing to restore from.')),
    Q(B('مفتاح عندك لا تعرف متى ينتهي. أين تضعه في القائمة؟', 'You have a key whose end you do not know. Where do you put it in the list?'),
      [B('في «لا نعرف»: وهي أول ما أبحث عنه', 'Under “unknown”: the first I look up'), B('مع البعيد، لأنه يعمل منذ سنوات بلا مشكلة', 'With the far ones, working for years with no problem'), B('أحذفه من القائمة', 'I remove it from the list'), B('أكتب تاريخاً تقريبياً', 'I write a rough date')],
      B('التاريخ المجهول هو الذي يوقظك يوم الأحد. والمعروف له تنبيه.', 'The unknown date is the one waking you on Sunday. The known having an alert.')),
    Q(B('اتفاق يقول: «دعم سريع ومتميز». ما الذي ينقصه ليكون وعداً؟', 'An agreement says: “fast outstanding support”. What does it lack to be a promise?'),
      [B('رقم يُقاس، وساعات عمل', 'A measurable number, and working hours'), B('كلمة أقوى من «متميز» تطمئن العميل', 'A word stronger than “outstanding”, easing the client'), B('توقيع بالحبر', 'A signature in ink'), B('ختم', 'A stamp')],
      B('ما لا يُقاس لا يُوفى به ولا يُخلَف. وكل طرف يفهمه كما يحب.', 'What is not measured is neither kept nor broken. Each side understanding it as they like.')),
    Q(B('كيف تختار رقم زمن الرد؟', 'How do you choose the response time’s number?'),
      [B('من أسوأ رد لي في ثلاثة أشهر', 'From my worst reply in three months'), B('أكتب رقم أكبر منافس وأطرح منه ساعة', 'I write the largest competitor’s, less an hour'), B('من المتوسط', 'From the average'), B('أصغر رقم ممكن', 'The smallest possible number')],
      B('الوعد يُختبر في أسوأ يوم، لا في المعتاد. وما تفي به 20 من 20 أفضل من نصفه 15 من 20.', 'The promise is tested on the worst day, not the usual. What you keep 20 of 20 being better than its half 15 of 20.')),
    Q(B('عطل حلّه عند شركة الشحن. ما الذي تكتبه للعميل بدل موعد الحل؟', 'A failure whose solving is at the shipping company. What do you write to the client in place of a solving time?'),
      [B('موعد الخبر التالي', 'The next news’ time'), B('«قريباً جداً إن شاء الله، نتابع معهم»', '“Very soon, we are following up with them”'), B('رقم هاتف شركة الشحن', 'The shipping company’s phone'), B('لا شيء حتى يُحل', 'Nothing until it is solved')],
      B('الخبر بيدك، والحل ليس كذلك. وكل ساعتين كلمة، ولو كانت: لا جديد بعد.', 'The news is in your hand, the solving not. A word every two hours, even: nothing new yet.')),
    Q(B('رسالة وصلت إلى هاتفك الشخصي منتصف الليل عن عطل. متى تبدأ ساعة الاتفاق؟', 'A message about a failure reached your own phone at midnight. When does the agreement’s clock begin?'),
      [B('حين يُسجَّل في القناة المكتوبة، عند فتح الدوام', 'When it is recorded in the written channel, at the desk’s opening'), B('من لحظة وصولها إلى هاتفي، فقد أُرسلت فعلاً', 'From its reaching my phone, having truly been sent'), B('لا تبدأ أبداً', 'It never begins'), B('بعد أسبوع', 'After a week')],
      B('ساعدهم على تسجيلها، وذكّرهم بالقناة بلطف. قناة واحدة تصنع رقماً ووقتاً للجميع.', 'Help them record it, reminding them kindly of the channel. One channel makes a number and a time for all.')),
    Q(B('شهر فيه ثلاثة ردود متأخرة من الدرجة 1. ما العمل بعد الرصيد؟', 'A month with three late grade 1 replies. What is there to do after the credit?'),
      [B('أغيّر شيئاً: الرقم، أو الباقة، أو من يحمل', 'I change a thing: the number, the plan, or who carries'), B('أزيد الرصيد في الشهر القادم حتى يهدأ العميل', 'I raise next month’s credit until the client calms'), B('أكتب اعتذاراً أطول', 'I write a longer apology'), B('لا شيء: الرصيد يكفي', 'Nothing: the credit is enough')],
      B('الرصيد يعترف، ولا يصلح. وثلاثة في شهر نظام مكسور، لا سوء حظ.', 'The credit admits, not repairing. Three in a month being a broken system, no bad luck.')),
    Q(B('موظف العميل عدّل عقدة فتوقف العمل. ما أول جملة تكتبها؟', 'The client’s employee edited a node, the work stopping. What is the first sentence you write?'),
      [B('«رأيناه، وهذا ما نفعله الآن»', '“We saw it, and this is what we do now”'), B('«هذا خطؤكم، وليس ضمن الاتفاق الموقّع»', '“This is your mistake, not in the signed agreement”'), B('«من فعل هذا؟»', '“Who did this?”'), B('الفاتورة', 'The invoice')],
      B('من يُلام يخفي في المرة القادمة. والسعر يُذكر بعد أن يهدأ العمل، بلا لوم.', 'Whoever is blamed hides the next time. The price is mentioned after the work calms, without blame.')),
    Q(B('الويكي فيه مئتا صفحة ولا أحد يثق به. ما أول ما تفعله؟', 'The wiki has two hundred pages, nobody trusting it. What do you do first?'),
      [B('صاحب وتاريخ، وحذف ما لا صاحب له', 'An owner and a date, removing what has none'), B('أداة ويكي أجمل وأحدث للفريق كله', 'A nicer newer wiki tool for the whole team'), B('مئة صفحة أخرى', 'A hundred more pages'), B('منع الناس من القراءة', 'Forbidding people to read')],
      B('المشكلة في الثقة، لا في الأداة. وثماني صفحات صحيحة تغلب مئتين.', 'The problem is trust, not the tool. Eight right pages beating two hundred.')),
    Q(B('أي ملاحظة داخل الـ Workflow تستحق مكانها؟', 'Which note inside the workflow deserves its place?'),
      [B('«لا تحذف هذا الفرع: يعمل يوم الجرد فقط»', '“Do not delete this branch: it runs on stock day only”'), B('«هذه عقدة Code وفيها كود جافاسكربت»', '“This is a Code node, holding JavaScript code”'), B('«تم»', '“Done”'), B('«ملاحظة 3»', '“Note 3”')],
      B('تقول لماذا، وتمنع زميلاً من إصلاح ما ليس مكسوراً.', 'It says why, stopping a colleague from repairing what is not broken.')),
    Q(B('خدمة البريد توقفت. كيف تعرف من يتأثر من عملائك في ثانية؟', 'The mail service stopped. How do you know which of your clients are touched, in a second?'),
      [B('فهرس مبني من ملفات الـ Workflows', 'A catalogue built from the workflows’ files'), B('أسأل كل عميل بالهاتف واحداً بعد واحد', 'I ask each client by phone one after another'), B('أنتظر الشكاوى', 'I wait for complaints'), B('أفتح كل Workflow بيدي', 'I open each workflow by hand')],
      B('كل ملف يحمل أسماء الاعتمادات التي يستعملها. والسؤال العكسي ذهب وقت العطل.', 'Each file carries the names of the credentials it uses. The reverse question being gold at the time of failure.')),
    Q(B('عميل راحل: أغلقت وصولك، والفريق الجديد لم يدخل بعد. ما الخطر؟', 'A leaving client: you closed your access, the new team not in yet. What is the danger?'),
      [B('عطل الليلة لا يستطيع أحد أن يفتح له', 'Tonight’s failure has nobody able to open'), B('لا خطر: خروجنا السريع يحمي بياناتهم أكثر', 'None: our quick leaving protects their data more'), B('تُحذف الـ Workflows وحدها', 'The workflows delete themselves'), B('يتوقف n8n', 'n8n stops')],
      B('هم يدخلون أولاً، ثم نخرج، ثم تُبدَّل المفاتيح.', 'They get in first, then we leave, then the keys are rotated.')),
    Q(B('العقد يقول الإطلاق الأحد، والعميل لم يجرّب حالاته. ما القرار؟', 'The contract says launch on Sunday, the client not having tried their cases. What is the decision?'),
      [B('لا إطلاق قبل نعم مكتوبة', 'No launch before a written yes'), B('نطلق، ويجرّبون على النظام الحقيقي مباشرة', 'We launch, they trying on the real system directly'), B('نجرّب نحن نيابة عنهم', 'We try in their place'), B('نلغي المشروع', 'We cancel the project')],
      B('وأخبرهم اليوم أن الموعد ينتظر عشرة أسطر من جانبهم. فالتأخير له صاحب معروف.', 'Tell them today that the date waits for ten lines from their side. So the delay has a known owner.')),
    Q(B('متى تنتهي أيام المراقبة بعد الإطلاق؟', 'When do the watch days after the launch end?'),
      [B('حين يتحقق شرط، ثم نعلن الانتقال', 'When a condition holds, then we announce the move'), B('بعد أسبوعين بالضبط، مهما حدث فيهما', 'After exactly two weeks, whatever happened in them'), B('حين نملّ', 'When we are tired of it'), B('لا تنتهي', 'They do not end')],
      B('عشرة أيام هادئة متتالية رقم اخترناه. وبلا إعلان يبقى هاتفك هو القناة إلى الأبد.', 'Ten calm days in a row is a number we chose. Without an announcement your phone stays the channel forever.')),
    Q(B('أي سطر من تعريف «انتهى» لا تستطيع آلة أن تفحصه؟', 'Which line of the definition of done can a machine not check?'),
      [B('راجعه شخص لم يبنه', 'Reviewed by somebody who did not build it'), B('لا سر ولا كلمة مرور داخل الملف المصدَّر', 'No secret or password inside the exported file'), B('كل الحالات تنجح', 'All cases pass'), B('الوسوم موجودة', 'The tags exist')],
      B('تستطيع أن تمنع الدمج بلا موافقة، لا أن تقرأ وتفهم. فالعين تبقى.', 'It can stop a merge without approval, not read and understand. So the eye stays.')),
    Q(B('مهمة لم يفعلها أحد في الفريق من قبل. كم ساعة تكتب؟', 'A task nobody in the team did before. How many hours do you write?'),
      [B('يوم استكشاف، ثم أقدّر', 'A day of exploring, then I estimate'), B('8 ساعات، فهذا يوم عمل كامل ومعقول', '8 hours, a whole reasonable working day'), B('ساعة واحدة', 'One hour'), B('أحذفها من العرض', 'I remove it from the offer')],
      B('رقم مخترع يصير وعداً. ويوم مدفوع من النظر يصنع رقماً له أساس.', 'An invented number becomes a promise. A paid day of looking makes a number with a base.')),
    Q(B('مراجعة المشروع خرجت بعشرين درساً. ماذا تفعل بها؟', 'The project’s review came out with twenty lessons. What do you do with them?'),
      [B('أختار واحداً يدخل القالب اليوم', 'I choose one entering the template today'), B('أرسلها كلها للفريق في رسالة طويلة', 'I send them all to the team in a long message'), B('أؤجلها إلى آخر السنة', 'I put them off to the year’s end'), B('أحذفها', 'I delete them')],
      B('العشرون لا يقرؤها أحد. والواحد الذي تغيّر يعمل في كل مشروع بعده.', 'The twenty are read by nobody. The one that changed works in each project after it.')),
    Q(B('عميل يدفع 30000 ويترك 3000، وآخر يدفع 12000 ويترك 6000. من تبحث عن مثله؟', 'A client pays 30000 leaving 3000, another pays 12000 leaving 6000. Whose like do you look for?'),
      [B('الثاني', 'The second'), B('الأول، فاسمه الكبير يجلب عملاء كباراً', 'The first, their large name bringing large clients'), B('كلاهما بالقدر نفسه', 'Both equally'), B('لا هذا ولا ذاك', 'Neither')],
      B('ضعف ما يبقى، وبساعات أقل بكثير. والاسم الكبير يستحق ثمناً تحسبه، لا تفترضه.', 'Double what stays, with far fewer hours. The large name deserving a price you compute, not assume.')),
    Q(B('«خمس دقائق فقط» عشر مرات في الشهر لعميل واحد. ما اسم هذا وما علاجه؟', '“Only five minutes” ten times a month for one client. What is its name and cure?'),
      [B('تسرّب: يُكتب ويؤخذ من ساعات التحسين', 'A leak: written, taken from the improvement hours'), B('كرم يجعل العميل يجدد بكل تأكيد كل سنة', 'Generosity making the client surely renew each year'), B('استثمار', 'An investment'), B('ضمان', 'Warranty')],
      B('حين يراها العميل مكتوبة يعرف قيمتها. وقد يحتاج باقة أكبر لم يعرضها عليه أحد.', 'When the client sees them written they know their value. They may need a larger plan nobody offered.')),
    Q(B('زميلك وحده يعرف أتمتة ثلاثة عملاء. ما أول خطوة؟', 'Your colleague alone knows three clients’ automation. What is the first step?'),
      [B('ملف لكل عميل، وزميل يرافقه مرة', 'A file for each client, with somebody going along once'), B('زيادة راتبه حتى لا يفكر في الرحيل أبداً', 'Raising their salary so they never think of leaving'), B('منعه من الإجازة', 'Forbidding them holidays'), B('لا شيء ما دام موجوداً', 'Nothing as long as they are here')],
      B('نقطة فشل وحيدة، كقاعدة بلا نسخة. والراتب لا يمنع المرض.', 'A single point of failure, like a database without a copy. The salary not preventing illness.')),
    Q(B('الربح في الجدول موجب، والرواتب لا تُدفع هذا الشهر. كيف؟', 'The profit in the table is positive, the salaries not being paid this month. How?'),
      [B('المال لم يصل بعد', 'The money has not arrived yet'), B('مستحيل: الربح والرصيد شيء واحد دائماً', 'Impossible: profit and balance always being one thing'), B('خطأ في الجمع', 'An adding mistake'), B('الضريبة ارتفعت', 'The tax rose')],
      B('الفواتير مكتوبة، ولم تُدفع. ولهذا تنظر ثلاثة عشر أسبوعاً إلى الأمام، بأيام الدفع الحقيقية.', 'The invoices are written, not paid. This is why you look thirteen weeks ahead, with the real paying days.')),
    Q(B('مبلغ الضريبة وصل ضمن فاتورة العميل. ماذا تفعل به؟', 'The tax amount arrived within the client’s invoice. What do you do with it?'),
      [B('أضعه جانباً يوم وصوله', 'I put it aside the day it arrives'), B('أستعمله الآن، وأعوّضه من الفاتورة القادمة', 'I use it now, replacing it from the next invoice'), B('أحسبه ربحاً', 'I count it as profit'), B('أعيده للعميل', 'I return it to the client')],
      B('ليس مالك. وراجع القواعد في بلدك مع محاسب.', 'It is not your money. Go over your country’s rules with an accountant.')),
    Q(B('شهر واحد مزدحم جداً. لماذا لا توظّف فوراً؟', 'One very crowded month. Why do you not hire at once?'),
      [B('الراتب شهري، والازدحام قد لا يتكرر', 'The salary is monthly, the crowding maybe not repeating'), B('لأن الفريق الصغير أفضل دائماً من الكبير', 'As a small team is always better than a large one'), B('لأن التوظيف ممنوع', 'As hiring is forbidden'), B('لأن n8n يكفي وحده', 'As n8n is enough alone')],
      B('السعر، ثم «لا»، ثم القالب، ثم مستقل. وإن بقي العمل ثابتاً لأشهر: وظّف.', 'The price, then “no”, then the template, then a freelancer. When the work stays steady for months: hire.')),
    Q(B('ما الذي يضعه سقف المسؤولية في العقد؟', 'What does the liability cap put in the contract?'),
      [B('أقصى ما نتحمله إن وقع ضرر', 'The most we bear when harm happens'), B('أقصى عدد من الـ Workflows لكل عميل عندنا', 'The largest count of workflows for each client of ours'), B('أعلى سعر نطلبه', 'The highest price we ask'), B('عدد ساعات الدعم', 'The support hours’ count')],
      B('وما يجوز منه يختلف بين البلدان: يكتبه محامٍ. واسأل عن التأمين المهني أيضاً.', 'What is allowed of it differs between countries: a lawyer writes it. Ask about professional insurance too.')),
    Q(B('في مكتب البلاغات: السبب خطؤنا، والتاريخ بعد نهاية الضمان بثلاثة أيام. من يحمل الثمن؟', 'In the support desk: the cause is our mistake, the date three days after the warranty’s end. Who carries the cost?'),
      [B('داخل الباقة', 'Inside the plan'), B('العميل، فقد انتهى الضمان قبل أيام', 'The client, the warranty having ended days ago'), B('مجاناً كضمان', 'Free as warranty'), B('مزوّد الخدمة', 'The service’s provider')],
      B('هذا حكم المكتب. والاتفاق الموقّع يقول الكلمة الأخيرة، وقد تختار أنت أن تكون أكرم.', 'This is the desk’s ruling. The signed agreement has the last word, and you may choose to be kinder.')),
    Q(B('في مكتب البلاغات: العمل متوقف، ولا أحد يعرف السبب بعد. ما الرد الصحيح؟', 'In the support desk: the work is stopped, nobody knowing the cause yet. What is the right reply?'),
      [B('`review`، ونرد على العميل الآن', '`review`, and we reply to the client now'), B('`repair` على حساب العميل حتى يثبت العكس', '`repair` at the client’s cost until proved otherwise'), B('`elsewhere`', '`elsewhere`'), B('`change`', '`change`')],
      B('المكتب لا يخمّن السبب. والإنسان لا ينتظر السبب ليقول: رأيناه، وننظر الآن.', 'The desk does not guess the cause. The person does not wait for the cause to say: we saw it, looking now.')),
    Q(B('لماذا لا تجد في هذا الأسبوع «هامشاً صحياً» ولا «زمن رد معتاداً»؟', 'Why do you find no “healthy margin” nor “usual reply time” this week?'),
      [B('لم نجد لها مصدراً نثق به', 'We found no source we trust for them'), B('لأنها أرقام سرية تبيعها الوكالات الكبيرة', 'As they are secret numbers sold by large agencies'), B('لأن كل الأرقام خطأ', 'As all numbers are wrong'), B('لضيق المساحة', 'For lack of space')],
      B('كانت في النسخة القديمة وحذفناها. وأرقامك من سجلك، شهراً بشهر، تعلّمك أكثر.', 'They were in the old version, and we removed them. Your numbers from your log, month by month, teaching you more.')),
    Q(B('عميل يرحل ويطلب ملفات الـ Workflows. ماذا تعطيه؟', 'A client is leaving, asking for the workflows’ files. What do you give them?'),
      [B('كلها نظيفة، مع الصفحات وجلسة', 'All of them, clean, with the pages and a session'), B('صوراً للشاشة، فالملفات ملكية خاصة بنا', 'Screenshots, the files being our own property'), B('نصفها حتى يدفع أكثر', 'Half of them until they pay more'), B('رابطاً ينتهي الليلة', 'A link ending tonight')],
      B('أتمتته باسمه من اليوم الأول (الأسبوع 24)، إلا إن قال العقد غير ذلك صراحة.', 'Their automation is in their name since the first day (week 24), unless the contract openly says otherwise.')),
    Q(B('كيف تعرف أن عملك لم يعد يحتاج بطلاً؟', 'How do you know your work no longer needs a hero?'),
      [B('أغيب أسبوعاً ولا يتصل بي أحد', 'I am away for a week, nobody calling me'), B('حين يتصل بي الجميع في كل عطل فأحله بسرعة', 'When all call me at each failure, and I solve it fast'), B('حين أعمل ساعات أكثر', 'When I work more hours'), B('حين أحفظ كل كلمات السر', 'When I remember all the passwords')],
      B('جرّبه وأنت بصحة جيدة: أسبوع بلا هاتف. وكل مكالمة كانت ستأتي هي سطر ينقص صفحة.', 'Try it while you are well: a week with no phone. Each call that would have come being a line a page lacks.')),
    Q(B('وجدت في مقال: «الوكالات الناجحة هامشها 60%»، بلا مصدر. ماذا تفعل به؟', 'You found in an article: “successful agencies have a 60% margin”, with no source. What do you do with it?'),
      [B('أتركه، وأقارن شهري بشهري السابق', 'I leave it, comparing my month with my last'), B('أجعله هدف الفريق لهذه السنة كلها', 'I make it the team’s target for this whole year'), B('أكتبه في عرض العميل', 'I write it in the client’s offer'), B('أضيف إليه عشرة', 'I add ten to it')],
      B('بأي حساب؟ وفي أي بلد؟ ومن أي عدد؟ رقم لا يجيب عن الثلاثة لا يقود قراراً.', 'By which arithmetic? In which country? From what count? A number not answering the three leads no decision.')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('العمل يعيش بلا بطل', 'The work lives without a hero'), B('البطل الواحد أسرع من أي عملية مكتوبة', 'One hero is faster than any written process'), B('الأدوات تكفي', 'Tools are enough'), B('كل شهر بلا خطة', 'Each month without a plan')],
      B('عملية تُنسخ، وصفحات يفتحها غيرك، ووعد تحسبه آلة، وأرقام تراها كل أسبوع.', 'A process that is copied, pages another opens, a promise a machine computes, and numbers you see each week.'))
  ]
};
