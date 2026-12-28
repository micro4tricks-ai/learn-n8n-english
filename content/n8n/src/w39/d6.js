// n8n week 39, day 6 — the week's review, the project "the capacity desk", and the 42-question test.
// The project runs no load test and starts no worker: the results of a load test repeated several times,
// the target, and the instance's settings arrive in the request, so that the decision "is this enough, and
// if not, what is the cheapest next step?" can be tested on a real n8n with fixed cases. It joins the
// week: a number is believed only after several runs (Wednesday), the limits and the kind of work
// (Tuesday), headroom and a safe stop (Thursday).
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { runs, target, setup } = $json.body;

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// ---- a desk that cannot read the request decides nothing ----
if (!Array.isArray(runs) || runs.length === 0 || !object(target) || typeof target.perSecond !== 'number' || !object(setup)) {
  throw new Error('Invalid input');
}

return { json: { runs, target, setup } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply, and nothing is decided
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const TRUST = String.raw`const { runs } = $json;

// is the measurement believable? (Wednesday)
const why = [];
const good = runs.filter(run => run !== null && typeof run === 'object' && typeof run.perSecond === 'number' && typeof run.p95Ms === 'number');
if (good.length < 3) why.push('runs');

const rates = good.map(run => run.perSecond);
const low = good.length > 0 ? Math.min(...rates) : 0;
const high = good.length > 0 ? Math.max(...rates) : 0;
// the same test must give about the same number: the range may be 30% of the best run, no more
if (good.length >= 3 && high > 0 && (high - low) / high > 0.3) why.push('spread');
// a fast wrong answer is not capacity
if (good.some(run => typeof run.errorRate === 'number' && run.errorRate > 1)) why.push('errors');

const worstP95 = good.length > 0 ? Math.max(...good.map(run => run.p95Ms)) : 0;
return { json: { ...$json, why, low, worstP95 } };`;
const MEASURE = String.raw`const { low, worstP95, target } = $json;

// plan on the WORST run, and leave 40% empty: the saturation point is a ceiling, not a target (Thursday)
const usable = Math.round(low * 0.6 * 10) / 10;
const short = [];
if (target.perSecond > usable) short.push('throughput');
if (typeof target.p95Ms === 'number' && worstP95 > target.p95Ms) short.push('p95');

return { json: { ...$json, usable, short } };`;
const SAFETY = String.raw`const { setup } = $json;

// settings to put right BEFORE adding anything: each costs a line, not a server
const fixes = [];
const runner = typeof setup.runnerLimit === 'number' ? setup.runnerLimit : 10;
if (setup.kind !== 'cpu' && setup.usesCode === true && runner < setup.concurrency) fixes.push('runner_limit');
if (!(setup.stopGraceSeconds > setup.longestJobSeconds)) fixes.push('stop_grace');
if (setup.restartPolicy !== true) fixes.push('restart_policy');
if (!(setup.workers >= 2)) fixes.push('one_worker');

return { json: { ...$json, fixes } };`;
const DECIDE = String.raw`const { why, fixes, short } = $json;

// one decision. Whatever is not named here goes to the Switch's fallback: measure again.
let route = 'remeasure';
if (why.length === 0) {
  if (fixes.length > 0) route = 'tune';
  else if (short.length > 0) route = 'scale';
  else route = 'ok';
}

return { json: { ...$json, route } };`;
const OK = String.raw`// enough, with headroom: the numbers to write down and to watch
return { json: { status: 'ok', capacity: $json.low, usable: $json.usable, p95Ms: $json.worstP95 } };`;
const TUNE = String.raw`// put these right first, then measure again: adding workers on top of a wrong setting hides it
return { json: { status: 'tune', fixes: $json.fixes } };`;
const SCALE = String.raw`const { setup, target, low, short } = $json;

// what to add follows the KIND of work (Tuesday)
const add = setup.kind === 'cpu' ? 'workers' : 'concurrency';
const out = { status: 'scale', short, add };
if (add === 'workers' && short.includes('throughput')) {
  const each = low / setup.workers;
  out.workers = Math.max(2, Math.ceil(target.perSecond / (each * 0.6) - 1e-9));
}

return { json: out };`;
const REMEASURE = String.raw`// the fallback output: numbers nobody should decide on. Measure again, and say why.
return { json: { status: 'remeasure', why: $json.why, alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Trust', code: TRUST },
  { name: 'Measure', code: MEASURE },
  { name: 'Safety', code: SAFETY },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('ok'), rule('tune'), rule('scale')],
    outs: [[{ name: 'Ok', code: OK }], [{ name: 'Tune', code: TUNE }], [{ name: 'Scale', code: SCALE }]],
    fallback: [{ name: 'Remeasure', code: REMEASURE }] }
];
const run = (perSecond, p95Ms, errorRate) => ({ perSecond, p95Ms, errorRate: errorRate || 0 });
const CPU_RUNS = [run(13.2, 340), run(13.8, 845), run(13.5, 500)];
const WAIT_RUNS = [run(25.2, 1070), run(28.6, 1789), run(26, 1500)];
const NOISY = [run(26.3, 512), run(19.5, 711), run(9.5, 1537)];
const CPU = { kind: 'cpu', workers: 3, concurrency: 10, usesCode: true, stopGraceSeconds: 60, longestJobSeconds: 8, restartPolicy: true };
const WAIT = { kind: 'waiting', workers: 2, concurrency: 10, runnerLimit: 10, usesCode: true, stopGraceSeconds: 60, longestJobSeconds: 8, restartPolicy: true };
const body = (runs, target, setup, change) => ({ runs, target, setup: Object.assign({}, setup, change || {}) });
const FIRST = body(NOISY, { perSecond: 12, p95Ms: 2000 }, WAIT);
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [body(CPU_RUNS, { perSecond: 7, p95Ms: 1000 }, CPU), { status: 'ok', capacity: 13.2, usable: 7.9, p95Ms: 845 }],
  [body(WAIT_RUNS, { perSecond: 12, p95Ms: 2000 }, WAIT), { status: 'ok', capacity: 25.2, usable: 15.1, p95Ms: 1789 }],
  [body(CPU_RUNS, { perSecond: 7 }, CPU), { status: 'ok', capacity: 13.2, usable: 7.9, p95Ms: 845 }],
  [body(CPU_RUNS, { perSecond: 12, p95Ms: 1000 }, CPU), { status: 'scale', short: ['throughput'], add: 'workers', workers: 5 }],
  [body(CPU_RUNS, { perSecond: 7, p95Ms: 500 }, CPU), { status: 'scale', short: ['p95'], add: 'workers' }],
  [body(WAIT_RUNS, { perSecond: 20, p95Ms: 1000 }, WAIT), { status: 'scale', short: ['throughput', 'p95'], add: 'concurrency' }],
  [FIRST, { status: 'remeasure', why: ['spread'], alert: true }],
  [body([run(24, 500), run(31, 480)], { perSecond: 12, p95Ms: 2000 }, WAIT), { status: 'remeasure', why: ['runs'], alert: true }],
  [body([run(80, 5, 5), run(82, 5, 4), run(81, 6, 6)], { perSecond: 12, p95Ms: 2000 }, WAIT), { status: 'remeasure', why: ['errors'], alert: true }],
  [body([run(24, 500, 3), 'a broken line', run(31, 480)], { perSecond: 12 }, WAIT), { status: 'remeasure', why: ['runs', 'errors'], alert: true }],
  [body(WAIT_RUNS, { perSecond: 12, p95Ms: 2000 }, WAIT, { concurrency: 20 }), { status: 'tune', fixes: ['runner_limit'] }],
  [body(WAIT_RUNS, { perSecond: 12, p95Ms: 2000 }, WAIT, { concurrency: 20, runnerLimit: 20 }), { status: 'ok', capacity: 25.2, usable: 15.1, p95Ms: 1789 }],
  [body(WAIT_RUNS, { perSecond: 12, p95Ms: 2000 }, { kind: 'waiting', workers: 2, concurrency: 20, usesCode: true, stopGraceSeconds: 60, longestJobSeconds: 8, restartPolicy: true }), { status: 'tune', fixes: ['runner_limit'] }],
  [body(CPU_RUNS, { perSecond: 7, p95Ms: 1000 }, CPU, { concurrency: 50 }), { status: 'ok', capacity: 13.2, usable: 7.9, p95Ms: 845 }],
  [body(CPU_RUNS, { perSecond: 7, p95Ms: 1000 }, CPU, { stopGraceSeconds: 10, longestJobSeconds: 360 }), { status: 'tune', fixes: ['stop_grace'] }],
  [body(CPU_RUNS, { perSecond: 7, p95Ms: 1000 }, CPU, { restartPolicy: false }), { status: 'tune', fixes: ['restart_policy'] }],
  [body(WAIT_RUNS, { perSecond: 12, p95Ms: 2000 }, WAIT, { workers: 1, concurrency: 20, stopGraceSeconds: 8, restartPolicy: undefined }), { status: 'tune', fixes: ['runner_limit', 'stop_grace', 'restart_policy', 'one_worker'] }],
  [body(CPU_RUNS, { perSecond: 12, p95Ms: 1000 }, CPU, { restartPolicy: false }), { status: 'tune', fixes: ['restart_policy'] }],
  [body(NOISY, { perSecond: 12, p95Ms: 2000 }, WAIT, { restartPolicy: false }), { status: 'remeasure', why: ['spread'], alert: true }],
  [{ runs: [], target: { perSecond: 12 }, setup: WAIT }, INVALID_REPLY],
  [{ runs: WAIT_RUNS, setup: WAIT }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع الأداء، وتبني «مكتب السعة»: فحص يقرر من نتائج اختبار الحِمل هل يكفي النظام، وما أرخص خطوة تالية إن لم يكفِ. ثم تختبر نفسك. الأسبوع 40 يُفتح عند 70% أو أكثر.',
    'Review the week of performance, and build “the capacity desk”: a check deciding from the load test’s outcomes whether the system is enough, and what the cheapest next step is when not. Then test yourself. Week 40 opens at 70% or more.'),
  review: [
    B('الأحد: صورة واحدة بثلاثة أدوار: main (محرر وجداول، ويضع ولا ينفّذ)، ومعالج Webhooks (`command: webhook`)، وworker. Redis يحمل التذكرة: معرّفات فقط. وPostgres يحمل الحقيبة: جسم الطلب هناك قبل أن يبدأ أي worker. ووقت الانتظار `startedAt` ناقص `createdAt`: 43 ثانية والتنفيذ ثلث ثانية. و`/metrics` يتأخر عشرين ثانية. والسؤال: هل يتفق المكانان؟', 'Sunday: one image in three roles: a main (an editor and schedules, putting, not executing), a webhook processor (`command: webhook`), and a worker. Redis carries the ticket: identifiers only. Postgres carries the luggage: the request’s body being there before any worker starts. The wait time being `startedAt` minus `createdAt`: 43 seconds with the execution a third of a second. `/metrics` lags twenty seconds. The question: do the two places agree?'),
    B('الاثنين: نوعان من العمل. الحساب لا يتداخل داخل worker: 4.9 في الثانية بعميل أو بعشرة: ورافعته الـ workers: 9.5 ثم 13.5. والانتظار رافعته التزامن: 32 ثانية بتزامن 2، و7.4 بتزامن 10. وتزامن 20 لم ينفع حتى رُفع حد مشغّل الكود. فالعمل يمر بسلسلة حدود، والفعلي أصغرها. و«لا تحفظ الناجح» كتبه ثم علّمه محذوفاً. وRedis: لقطات، و`appendonly no`.', 'Monday: two kinds of work. Computing does not overlap inside a worker: 4.9 a second with one client or ten: its lever being the workers: 9.5, then 13.5. Waiting having the concurrency as its lever: 32 seconds with a concurrency of 2, 7.4 with 10. A concurrency of 20 did not help until the code runner’s limit was raised. So work passes through a chain of limits, the effective being the smallest. “Do not save the successful” wrote it, then marked it deleted. Redis: snapshots, and `appendonly no`.'),
    B('الثلاثاء: مولّد حِمل في ثلاثين سطراً. ورقم البداية: 100 ميلي ثانية للتنفيذ الفارغ. وتُقرأ p50 وp95 والأقصى، لا المتوسط. ونقطة التشبع حيث يتوقف الإنجاز عن الزيادة: عشرة عملاء، ونحو 25 في الثانية. والـ workers لم يحرّكوه: الجهاز كله كان مشغولاً. والاستقبال تضاعف بمستقبِلين: 64. والاختبار نفسه أعطى 26.3 ثم 19.5 ثم 9.5: فثلاث مرات والمدى.', 'Tuesday: a load generator in thirty lines. The starting number: 100 milliseconds for the empty execution. p50, p95 and the maximum are read, not the average. The saturation point being where the output stops rising: ten clients, about 25 a second. The workers did not move it: the whole machine being busy. Receiving doubled with two receivers: 64. The same test gave 26.3, then 19.5, then 9.5: so three times and the range.'),
    B('الأربعاء: بدء التنفيذ هو الغالي: ألف عنصر في تنفيذ واحد 0.19 ثانية. والرد المبكر يفصل الاستقبال عن التنفيذ: 111 في الثانية: وثمنه أن الفشل عندك لا عند المرسل. ومخرج كل عقدة يُحفظ: 22 مليون حرف، والـ worker من 294 إلى 538 ميغابايت: فأسقط الحقول مبكراً. والخطوة الثقيلة: لقاعدة البيانات، أو مرة لا لكل عنصر، أو ليلاً، أو وحدها. والخادم آخر القائمة.', 'Wednesday: starting the execution is the dear part: a thousand items in one execution 0.19 seconds. The early reply splits receiving from executing: 111 a second: its price being that the failure is with you, not with the sender. Every node’s output is stored: 22 million characters, the worker from 294 to 538 megabytes: so drop the fields early. The heavy step: to the database, or once and not for each item, or at night, or alone. The server being the list’s end.'),
    B('الخميس: لكل عَرَض ما يُضاف: workers للحساب، وتزامن للانتظار، ومعالج للاستقبال. والإشارة وقت الانتظار، لا المعالج. وهامش تحت التشبع. والإيقاف العادي قتل الـ worker بعد أربع ثوانٍ (137)، وبمهلة 60 اكتملت المهمة. والمقتول يترك `running` ثم `crashed`، ولا يُعاد. وعشر ثوانٍ بلا Redis: الـ main والمعالج يخرجان. فسياسة إعادة تشغيل، وتعويض، وتدريب.', 'Thursday: for each symptom what is added: workers for computing, a concurrency for waiting, and a processor for receiving. The signal being the wait time, not the processor. Headroom under saturation. The regular stop killed the worker after four seconds (137), with a grace of 60 the job completed. The killed one leaves `running`, then `crashed`, not being run again. Ten seconds with no Redis: the main and the processor exit. So a restart policy, making up, and practising.'),
    B('خيط الأسبوع: الأداء يُقاس ولا يُخمَّن: نوع العمل، ثم الحد الأصغر، ثم تغيير واحد، ثم القياس ثلاث مرات. وأرخص التحسينات في الـ Workflow نفسه، لا في الخادم. وكل ما قسناه على جهاز واحد بست أنوية، في حاويات، في يوم واحد: الطريقة هي ما تأخذه، والأرقام تقيسها أنت. وما لم نشغّله (توسّع آلي، وعدة خوادم، وبديل لقاعدة البيانات) قلناه.', 'The week’s thread: performance is measured, not guessed: the work’s kind, then the smallest limit, then one change, then measuring three times. The cheapest improvements being in the workflow itself, not in the server. Everything we measured was on one machine with six cores, in containers, on one day: the method being what you take, the numbers you measure yourself. What we did not run (autoscaling, several servers, and a stand-in for the database) we said.')
  ],
  project: B('مشروع الأسبوع: «مكتب السعة». قسنا أن الاختبار نفسه يعطي 26 ثم 9.5: فقرار السعة يبدأ بسؤال: **هل يُصدَّق الرقم؟** **تنبيه:** المشروع لا يشغّل اختبار حِمل ولا worker: النتائج تصل في الطلب: `runs` (الاختبار نفسه معاداً: لكل تشغيل `perSecond` و`p95Ms` و`errorRate`)، و`target` (ما تحتاجه في الذروة: `perSecond`، واختيارياً `p95Ms`)، و`setup` (`kind`: `waiting` أو `cpu`، و`workers` و`concurrency` و`runnerLimit` و`usesCode` و`stopGraceSeconds` و`longestJobSeconds` و`restartPolicy`). **Webhook** (POST، المسار `capacity-desk`). ثم: **Guard**، ومخرج خطئه إلى **Invalid**. **Trust**: أقل من ثلاثة تشغيلات، أو مدى يتجاوز 30% من الأفضل، أو فشل فوق 1%. **Measure**: على **أسوأ** تشغيل، وبهامش 40%: هل يكفي الإنجاز؟ وهل p95 تحت الهدف؟ **Safety**: إعدادات تُصلَح قبل أي إضافة: حد المشغّل أقل من التزامن، ومهلة إيقاف لا تتجاوز أطول مهمة، وبلا سياسة إعادة تشغيل، وworker واحد. **Decide** يسمّي الطريق: `tune` (إعداد يُصلَح)، أو `scale` (أضف: حسب نوع العمل)، أو `ok`. **Route** (Switch) بثلاث قواعد، ومخرجه الاحتياطي إلى **Remeasure**: رقم لا يُصدَّق لا يُقرَّر عليه.',
    'The week project: “The capacity desk”. We measured the same test giving 26, then 9.5: so the capacity decision starts with a question: **is the number believed?** **Mind:** the project runs neither a load test nor a worker: the outcomes arrive in the request: `runs` (the same test repeated: for each run `perSecond`, `p95Ms` and `errorRate`), `target` (what you need at the peak: `perSecond`, optionally `p95Ms`), and `setup` (`kind`: `waiting` or `cpu`, `workers`, `concurrency`, `runnerLimit`, `usesCode`, `stopGraceSeconds`, `longestJobSeconds` and `restartPolicy`). A **Webhook** (POST, path `capacity-desk`). Then: **Guard**, its error output going to **Invalid**. **Trust**: fewer than three runs, or a range passing 30% of the best, or failure above 1%. **Measure**: on the **worst** run, with a 40% headroom: is the output enough? Is p95 under the target? **Safety**: settings put right before any adding: the runner’s limit under the concurrency, a stop grace not passing the longest job, no restart policy, and one worker. **Decide** names the road: `tune` (a setting to put right), `scale` (add: by the work’s kind), or `ok`. **Route** (a Switch) has three rules, its fallback output going to **Remeasure**: a number not believed is not decided on.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الاثنتين والعشرين.', 'The “Check every case” button below passes all twenty-two cases.'),
    B('ثلاثة تشغيلات متقاربة والهدف تحت 60% من أسوئها: `ok`، ومعه `capacity` (الأسوأ) و`usable` و`p95Ms`.', 'Three close runs with the target under 60% of the worst of them: `ok`, with `capacity` (the worst), `usable` and `p95Ms`.'),
    B('أرقامنا 26.3 و19.5 و9.5: `remeasure` والسبب `spread`. ما قسناه نحن لا يُقرَّر عليه.', 'Our numbers 26.3, 19.5 and 9.5: `remeasure`, the cause being `spread`. What we measured ourselves is not decided on.'),
    B('تشغيلان فقط: `runs`. ونسبة فشل 5%: `errors`: مهما كان الرقم جميلاً.', 'Two runs only: `runs`. A failure rate of 5%: `errors`: however pretty the number.'),
    B('تزامن 20 وحد المشغّل 10 (أو غائب) والـ Workflow فيه كود: `tune` و`runner_limit`. وللحساب لا يُسأل عنه.', 'A concurrency of 20 with the runner’s limit 10 (or absent), the workflow holding code: `tune` and `runner_limit`. For computing it is not asked about.'),
    B('مهلة إيقاف 10 ثوانٍ وأطول مهمة 360، أو بلا سياسة إعادة تشغيل، أو worker واحد: `tune`، كل واحد باسمه وبالترتيب.', 'A stop grace of 10 seconds with the longest job 360, or no restart policy, or one worker: `tune`, each by its name and in order.'),
    B('الهدف فوق الهامش: `scale`: و`add` يساوي `workers` للحساب (ومعه العدد) و`concurrency` للانتظار. وإعداد خاطئ **مع** نقص: `tune` أولاً.', 'The target above the headroom: `scale`: `add` equal to `workers` for computing (with the count) and `concurrency` for waiting. A wrong setting **with** a shortage: `tune` first.'),
    B('في مجلد `w39`: الـ Workflow مصدَّراً، وحالاته في `tests/capacity-desk.cases.json`، و`load.js` و`report.js` و`where.sh`، و`INSIDE.md` و`TUNING.md` و`LOAD.md` و`FAST.md` و`RESILIENCE.md` و`SPOF.md` بما قسته أنت (الجهاز والتاريخ والمدى)، وملف compose بسياسة إعادة التشغيل ومهلة الإيقاف، وكله في Git بوسم.', 'In the folder `w39`: the workflow exported, its cases in `tests/capacity-desk.cases.json`, `load.js`, `report.js` and `where.sh`, `INSIDE.md`, `TUNING.md`, `LOAD.md`, `FAST.md`, `RESILIENCE.md` and `SPOF.md` holding what you measured yourself (the machine, the date and the range), a compose file with the restart policy and the stop grace, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (أرقامنا نحن: الاختبار نفسه ثلاث مرات في ساعة)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/capacity-desk -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: لا قرار على رقم كهذا\n{"status":"remeasure","why":["spread"],"alert":true}\n\n# ثم اجعل "runs" ثلاثة متقاربة: 25.2 و28.6 و26 (و"p95Ms": 1070 و1789 و1500) وأرسل ثانية\n{"status":"ok","capacity":25.2,"usable":15.1,"p95Ms":1789}',
    '# the file body.json (our own numbers: the same test three times in an hour)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/capacity-desk -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: no decision on a number like this\n{"status":"remeasure","why":["spread"],"alert":true}\n\n# then make "runs" three close ones: 25.2, 28.6 and 26 (with "p95Ms": 1070, 1789 and 1500) and send again\n{"status":"ok","capacity":25.2,"usable":15.1,"p95Ms":1789}'),
  pitfalls: [
    B('`runs` فيه أفضل ثلاثة من سبعة تشغيلات: المدى صغير والمكتب يقول `ok`. والأربعة المحذوفة كانت نصف الرقم.', '`runs` holds the best three of seven runs: the range being small, the desk saying `ok`. The four deleted having been half the number.'),
    B('الحكم على **أفضل** تشغيل لا أسوئها: «النظام يتحمل 28». في الساعة التي يأتي فيها الحِمل يتحمل 19.', 'Judging by the **best** run, not the worst: “the system bears 28”. In the hour the load comes it bears 19.'),
    B('`target` يُؤخذ من المتوسط اليومي: ألفا طلب في اليوم «ليست شيئاً». وثمانمئة منها تأتي في عشر دقائق بعد إرسال النشرة.', '`target` is taken from the daily average: two thousand requests a day “being nothing”. Eight hundred of them come in ten minutes after sending the newsletter.'),
    B('`scale` يُنفَّذ و`tune` يُؤجَّل: «نضيف workers الآن ونصلح المهلة لاحقاً». والـ workers الجدد يُقتلون مع مهامهم في أول تحديث.', '`scale` is carried out, `tune` put off: “we add workers now, repairing the grace later”. The new workers get killed with their jobs at the first update.'),
    B('`kind` يُكتب `cpu` لكل شيء «لأنه كود». Workflow ينتظر API يُعطى ستة workers، والحد كان خمسة طلبات في الثانية عند المزوّد.', '`kind` is written `cpu` for everything “as it is code”. A workflow awaiting an API is given six workers, the limit having been five requests a second at the provider.'),
    B('المخرج الاحتياطي موصول بـ `Ok`: طلب بتشغيلين فقط يمر، ويُكتب «السعة كافية» في خطة السنة.', 'The fallback output joined to `Ok`: a request with two runs only passes, “the capacity is enough” being written in the year’s plan.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `capacity-desk`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Trust`، ثم **Code** `Measure`، ثم **Code** `Safety`، ثم **Code** `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `ok`، يساوي `tune`، يساوي `scale`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Ok`، **Code** `Tune`، **Code** `Scale`. والمخرج الاحتياطي: **Code** `Remeasure`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `capacity-desk`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Trust`, then a **Code** node `Measure`, then a **Code** node `Safety`, then a **Code** node `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `ok`, equals `tune`, equals `scale`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Ok`, a **Code** node `Tune`, a **Code** node `Scale`. The fallback output: a **Code** node `Remeasure`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nTrust (Code; the regular output of Guard):\n\n' + TRUST + '\n\n\nMeasure (Code; after Trust):\n\n' + MEASURE + '\n\n\nSafety (Code; after Measure):\n\n' + SAFETY + '\n\n\nDecide (Code; after Safety):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals ok · equals tune · equals scale; Options → Fallback Output = Extra Output\n\n\nOk (Code; output 1):\n\n' + OK + '\n\n\nTune (Code; output 2):\n\n' + TUNE + '\n\n\nScale (Code; output 3):\n\n' + SCALE + '\n\n\nRemeasure (Code; the fallback output):\n\n' + REMEASURE,
  check: { id: 'w39proj', path: 'capacity-desk', t: B('مكتب السعة', 'The capacity desk'), sol: SOL, cases: CASES },
  test: [
    T(B('سجل الـ worker عند الإقلاع يقول «Concurrency:» ثم رقماً. اكتب الرقم الافتراضي الذي رأيناه.', 'The worker’s log at starting says “Concurrency:”, then a number. Type the default number we saw.'),
      ['10'], B('10: عشر مهام معاً لكل worker، إلا إن كتبت `--concurrency`.', '10: ten jobs together for each worker, unless you wrote `--concurrency`.')),
    T(B('أوقفنا الـ worker ثم شغّلناه. كم ثانية كان وقت الانتظار (`startedAt` ناقص `createdAt`) للمهام الثلاث؟ (رقم)', 'We stopped the worker, then started it. How many seconds was the wait time (`startedAt` minus `createdAt`) for the three jobs? (A number.)'),
      ['43'], B('43 ثانية انتظاراً، وثلث ثانية تنفيذاً. والمحرر يعرض الثلث فقط.', '43 seconds waiting, a third of a second executing. The editor showing the third only.')),
    T(B('عمل يحسب 200 ميلي ثانية، وثلاثة workers. اكتب العدد في الثانية كما قسناه (مثل 13.5).', 'Work computing for 200 milliseconds, with three workers. Type the count a second as we measured it (like 13.5).'),
      ['13.5', '13,5'], B('13.5: بعد 4.9 لواحد و9.5 لاثنين. خطي: كل worker نواة.', '13.5: after 4.9 for one and 9.5 for two. Linear: each worker being a core.')),
    T(B('الاختبار نفسه ثلاث مرات في ساعة: 26.3 ثم 19.5 ثم كم؟ (مثل 9.5)', 'The same test three times in an hour: 26.3, then 19.5, then how many? (Like 9.5.)'),
      ['9.5', '9,5'], B('9.5: وبرنامج آخر على الجهاز كان مشغولاً. فالرقم الواحد لا يُصدَّق.', '9.5: another program on the machine being busy. So one number is not believed.')),
    T(B('ذاكرة الـ worker كانت 294 ميغابايت. كم صارت بعد تنفيذ العشرين ألف عنصر؟ (رقم)', 'The worker’s memory was 294 megabytes. What did it become after the twenty-thousand-item execution? (A number.)'),
      ['538'], B('538 ميغابايت بعد تنفيذ واحد. عشرة معاً: الـ worker يُقتل.', '538 megabytes after one execution. Ten together: the worker getting killed.')),
    T(B('بعد كم ثانية بلا Redis خرج الـ main ومعالج الـ Webhooks؟ (رقم)', 'After how many seconds with no Redis did the main and the webhook processor exit? (A number.)'),
      ['10'], B('10 ثوانٍ: «Unable to connect to Redis after trying to connect for 10s». ولم يعودا وحدهما.', '10 seconds: “Unable to connect to Redis after trying to connect for 10s”. Not coming back by themselves.')),
    T(B('في مكتب السعة: تشغيلان فقط للاختبار. اكتب قيمة `status` في الرد.', 'In the capacity desk: two runs only of the test. Type the `status` value in the reply.'),
      ['remeasure'], B('`remeasure` والسبب `runs`: ثلاثة على الأقل قبل أي قرار.', '`remeasure`, the cause being `runs`: three at least before any decision.'), { cs: 1 }),
    O(B('رتّب طريقة البحث عما يحدّ النظام.', 'Put in order the way of searching for what limits the system.'),
      [B('اعرف نوع العمل: انتظار أم حساب', 'Know the work’s kind: waiting or computing'), B('ارسم المنحنى وجد نقطة التشبع', 'Draw the curve, finding the saturation point'), B('انظر من هو مشغول والاختبار يعمل', 'Look at who is busy while the test runs'), B('غيّر شيئاً واحداً', 'Change one thing'), B('قس ثلاث مرات: هل تحرك الإنجاز؟', 'Measure three times: did the output move?')],
      B('ما حرّك الإنجاز كان الحد. وما لم يحرّكه لم يكن، مهما بدا منطقياً.', 'What moved the output was the limit. What did not move it was not, however logical it seemed.')),
    O(B('رتّب التحسينات من الأرخص إلى الأغلى.', 'Put the improvements in order from the cheapest to the dearest.'),
      [B('تنفيذات أقل: اجمع العناصر', 'Fewer executions: gather the items'), B('رد مبكر حين يكفي', 'An early reply when enough'), B('بيانات أقل في الطريق', 'Less data on the road'), B('ضبط التزامن وحد المشغّل', 'Tuning the concurrency and the runner’s limit'), B('workers أكثر، ثم خادم أكبر', 'More workers, then a bigger server')],
      B('الثلاثة الأولى في الـ Workflow نفسه: لا تكلّف إعداداً ولا خادماً.', 'The first three being in the workflow itself: costing neither a setting nor a server.')),
    O(B('رتّب عقد مكتب السعة.', 'Put the capacity desk’s nodes in order.'),
      [B('Guard: هل الطلب مقروء؟', 'Guard: is the request readable?'), B('Trust: هل يُصدَّق القياس؟', 'Trust: is the measurement believed?'), B('Measure: هل يكفي بهامش؟', 'Measure: is it enough with headroom?'), B('Safety: هل الإعدادات سليمة؟', 'Safety: are the settings sound?'), B('Decide ثم Route', 'Decide, then Route')],
      B('الثقة أولاً: كل ما بعدها مبني على الرقم.', 'Trust first: everything after it being built on the number.')),
    Q(B('ما الفرق بين الـ main ومعالج الـ Webhooks؟', 'What is the gap between the main and the webhook processor?'),
      [B('المعالج بلا محرر ولا جداول زمنية', 'The processor has no editor and no schedules'), B('المعالج ينفّذ المهام بنفسه ولا يحتاج workers', 'The processor executes the jobs itself, needing no workers'), B('المعالج لا يحتاج Redis', 'The processor needs no Redis'), B('لا فرق', 'No gap at all')],
      B('قسنا: `/webhook/…` يجيب، و`GET /` يعيد 404. وتشغّل منه بقدر الحاجة.', 'We measured: `/webhook/…` answering, `GET /` returning 404. You run as many of it as needed.')),
    Q(B('أين جسم الطلب والمهمة ما زالت تنتظر؟', 'Where is the request’s body while the job still waits?'),
      [B('في Postgres، في `execution_data`', 'In Postgres, in `execution_data`'), B('في Redis، داخل سجل المهمة مع معرّفاتها', 'In Redis, inside the job’s record with its identifiers'), B('في ذاكرة الـ worker', 'In the worker’s memory'), B('عند المرسل فقط', 'With the sender only')],
      B('1300 حرف في Postgres قبل أن يبدأ أي worker. وسجل المهمة معرّفات فقط.', '1300 characters in Postgres before any worker starts. The job’s record being identifiers only.')),
    Q(B('كم استعمل Redis من الذاكرة مع ألفي مهمة تنتظر؟', 'How much memory did Redis use with two thousand jobs waiting?'),
      [B('نحو 3.3 ميغابايت', 'About 3.3 megabytes'), B('نحو 3.3 غيغابايت، فكل مهمة تحمل بياناتها', 'About 3.3 gigabytes, each job carrying its data'), B('صفر', 'Zero'), B('مثل Postgres', 'The same as Postgres')],
      B('من 1.95 إلى 3.29 ميغابايت. فRedis لا يُضبط حجمه: يُضبط بقاؤه وتذكّره.', 'From 1.95 to 3.29 megabytes. So Redis’s size is not tuned: its lasting and its remembering are.')),
    Q(B('أي مكان يقول كم ينتظر «الآن بالضبط»؟', 'Which place says how many wait “right now exactly”?'),
      [B('`llen bull:jobs:wait` في Redis', '`llen bull:jobs:wait` in Redis'), B('`/metrics`، فهو يُحدَّث مع كل مهمة فوراً', '`/metrics`, it being updated with every job at once'), B('سجل الـ main', 'The main’s log'), B('المحرر', 'The editor')],
      B('`/metrics` تأخر عشرين ثانية عندنا: يصلح لمنحنى. وRedis للحظة.', '`/metrics` lagged twenty seconds with us: fit for a curve. Redis for the moment.')),
    Q(B('تنفيذ حالته `running` ولا worker يحمل مهمته. ما هو؟', 'An execution with status `running`, no worker holding its job. What is it?'),
      [B('ضائع: الـ worker مات', 'Lost: the worker died'), B('طبيعي: كل تنفيذ طويل يبدو هكذا أثناء عمله', 'Normal: every long execution looking so while working'), B('يتيم ينتظر', 'An orphan waiting'), B('ناجح', 'Successful')],
      B('`running` بلا حامل: ضائع. و`new` بلا مهمة: يتيم. كلاهما يصير `crashed` عند التعافي.', '`running` with no holder: lost. `new` with no job: an orphan. Both becoming `crashed` on recovery.')),
    Q(B('كم اتصالاً بقاعدة البيانات قسنا لكل عملية n8n؟', 'How many database connections did we measure for each n8n process?'),
      [B('اثنين', 'Two'), B('مئة، وهو السقف الافتراضي لPostgres', 'A hundred, being the default ceiling of Postgres'), B('واحداً لكل مهمة', 'One for each job'), B('صفراً', 'Zero')],
      B('اثنان، في الهدوء وتحت الحِمل. فعشرون عملية أربعون اتصالاً من سقف محدود.', 'Two, when quiet and under load. So twenty processes being forty connections from a limited ceiling.')),
    Q(B('كيف تعرف نوع عمل Workflow: انتظار أم حساب؟', 'How do you know a workflow’s kind of work: waiting or computing?'),
      [B('من زمن كل عقدة في تنفيذ', 'From each node’s time in an execution'), B('من عدد العقد: أكثر من عشر عقد يعني حساباً', 'From the nodes’ count: more than ten nodes meaning computing'), B('من اسمه', 'From its name'), B('من حجم Redis', 'From the size of Redis')],
      B('عقدة HTTP تأخذ الزمن: انتظار. عقدة Code تأخذه: حساب. والرافعة تتبع النوع.', 'An HTTP node taking the time: waiting. A Code node taking it: computing. The lever follows the kind.')),
    Q(B('تزامن 10 أعطى 7.4 ثانية، وتزامن 20 أعطى 6.8. لماذا لم ينفع؟', 'A concurrency of 10 gave 7.4 seconds, a concurrency of 20 giving 6.8. Why did it not help?'),
      [B('مشغّل الكود يقبل عشر مهام معاً', 'The code runner accepts ten jobs together'), B('الـ worker لا يقبل أكثر من عشرة مهما كُتب في الأمر', 'The worker accepts no more than ten whatever is written in the command'), B('Redis ممتلئ', 'Redis is full'), B('المولّد بطيء', 'The generator is slow')],
      B('`N8N_RUNNERS_MAX_CONCURRENCY` كان الحد الأصغر. برفعه: 4.2 إلى 4.6 ثانية.', '`N8N_RUNNERS_MAX_CONCURRENCY` was the smallest limit. On raising it: 4.2 to 4.6 seconds.')),
    Q(B('لماذا لا ترفع كل الحدود معاً «للاحتياط»؟', 'Why do you not raise all limits together “to be safe”?'),
      [B('لن تعرف أيها نفع ولا أيها سيكسر', 'You will not know which helped nor which will break'), B('n8n يرفض أكثر من تغيير واحد في اليوم', 'n8n refuses more than one changed setting a day'), B('الحدود تُحذف', 'The limits get deleted'), B('الترخيص يمنع', 'The licence forbids')],
      B('كل حد يحمي شيئاً: ذاكرة، أو اتصالات، أو خدمة خارجية. واحد، ثم قياس.', 'Each limit guards a thing: memory, or connections, or an outside service. One, then a measurement.')),
    Q(B('3674 تنفيذاً صغيراً. كم أخذت جداول التنفيذات تقريباً؟', '3674 small executions. About how much did the executions’ tables take?'),
      [B('نحو 11 ميغابايت: 3 كيلوبايت لكل واحد', 'About 11 megabytes: 3 kilobytes for each'), B('نحو 11 غيغابايت: 3 ميغابايت لكل واحد', 'About 11 gigabytes: 3 megabytes for each'), B('لا شيء', 'Nothing at all'), B('بايت لكل واحد', 'A byte for each')],
      B('8.9 و1.9 ميغابايت. والتنفيذ «الفارغ» 1550 حرفاً: مخرج كل عقدة يُحفظ.', '8.9 and 1.9 megabytes. The “empty” execution being 1550 characters: every node’s output being stored.')),
    Q(B('ما الذي يعيد المساحة بعد «لا تحفظ الناجح»؟', 'What gives the room back after “do not save the successful”?'),
      [B('التنظيف: الصفوف معلَّمة فقط حتى يمر', 'Pruning: the rows being marked only until it passes'), B('لا شيء يلزم: الصفوف لم تُكتب أصلاً', 'Nothing needed: the rows not having been written at all'), B('إعادة تشغيل Redis', 'Restarting Redis'), B('حذف المحرر', 'Deleting the editor')],
      B('قسنا: كُتبت ثم عُلّمت محذوفة. فإعدادات التنظيف هي ما يقرر الحجم.', 'We measured: written, then marked deleted. So the pruning settings are what decide the size.')),
    Q(B('`appendonly no` وRedis أُعيد تشغيله **بأدب** وثلاث مهام تنتظر. ماذا حدث؟', '`appendonly no` with Redis restarted **politely**, three jobs waiting. What happened?'),
      [B('بقيت الثلاث: حفظ لقطة عند التوقف', 'The three stayed: it saved a snapshot on stopping'), B('ضاعت الثلاث: الذاكرة تُمحى عند أي إعادة تشغيل', 'The three were lost: memory being wiped at any restart'), B('نُفّذت مرتين', 'They were executed twice'), B('خرج الـ main', 'The main exited')],
      B('الإيقاف النظيف يحفظ. القتل المفاجئ هو ما يضيّع ما بعد آخر لقطة.', 'The clean stop saves. The sudden kill is what loses what came after the last snapshot.')),
    Q(B('ما رقم البداية في اختبار الحِمل؟', 'What is the starting number in a load test?'),
      [B('مهمة فارغة، طلب في كل مرة', 'An empty job, a request at a time'), B('أقصى عدد عملاء يتحمله الجهاز قبل أن يتوقف', 'The most clients the machine bears before stopping'), B('المتوسط اليومي', 'The daily average'), B('عدد الـ workers', 'The workers’ count')],
      B('ثمن تنفيذ واحد على جهازك: 100 ميلي ثانية عندنا. وكل رقم بعده يُقرأ مقابله.', 'One execution’s price on your machine: 100 milliseconds with us. Every number after it being read against it.')),
    Q(B('لماذا p95 لا المتوسط؟', 'Why p95, not the average?'),
      [B('يُظهر ما يراه واحد من كل عشرين', 'It shows what one of every twenty sees'), B('هو دائماً أصغر من المتوسط فيبدو النظام أسرع', 'It is always smaller than the average, so the system looks faster'), B('أسهل في الحساب', 'Easier to compute'), B('لا فرق بينهما', 'No gap between them')],
      B('المتوسط يخفي الطلبات البطيئة. وهي التي تقطع المهلة وتُعاد.', 'The average hides the slow requests. These being what cuts the timeout and gets sent again.')),
    Q(B('بعد نقطة التشبع، ماذا يحدث حين يزيد الحِمل؟', 'After the saturation point, what happens when the load rises?'),
      [B('الإنجاز ثابت والزمن يكبر', 'The output steady, the time growing'), B('الإنجاز يزيد بالنسبة نفسها والزمن ثابت', 'The output rising at the same rate, the time steady'), B('النظام يتوقف فوراً', 'The system stops at once'), B('الأخطاء تظهر دائماً', 'Errors always show')],
      B('لا شيء ينكسر: كل شيء يبطؤ، ولا خطأ يخبرك. لذلك تُقاس.', 'Not a thing breaks: everything slowing, no error telling you. Hence it is measured.')),
    Q(B('الـ main استقبل 36 إلى 45 في الثانية والـ workers تعمل، و111 حين لم يكن worker يعمل. لماذا؟', 'The main received 36 to 45 a second with the workers working, 111 when no worker was running. Why?'),
      [B('الكل على جهاز واحد: التنفيذ يزاحم الاستقبال', 'All on one machine: executing crowding receiving'), B('الـ workers يحذفون نصف الطلبات قبل أن يستقبلها', 'The workers delete half the requests before it receives them'), B('Redis أسرع بلا workers', 'Redis is faster with no workers'), B('صدفة قياس', 'A measuring fluke')],
      B('ست أنوية للجميع، والمولّد منها. على خوادم منفصلة يتغيّر الرقم: قسه.', 'Six cores for all, the generator among them. On separate servers the number changes: measure it.')),
    Q(B('متى يُصدَّق أن تغييراً سرّع النظام؟', 'When is it believed that a change sped the system?'),
      [B('حين لا يتداخل المديان قبله وبعده', 'When the two ranges before and after do not overlap'), B('حين يكون رقم واحد بعده أكبر من رقم واحد قبله', 'When one number after it is bigger than one number before it'), B('حين يقول صاحبه ذلك', 'When its author says so'), B('دائماً', 'Always')],
      B('ثلاثة تشغيلات قبل وثلاثة بعد. الفرق داخل الضجيج لم يثبت شيئاً.', 'Three runs before and three after. A gap inside the noise proved not a thing.')),
    Q(B('جدول كل دقيقة يأخذ كل ما تراكم بدل Webhook لكل حدث. ما ثمنه؟', 'A schedule every minute taking all that piled up where a Webhook for each event was. What is its price?'),
      [B('تأخير إلى دقيقة', 'A delay up to a minute'), B('ضياع كل الأحداث التي تصل بين تشغيلين', 'Losing all events arriving between two runs'), B('ذاكرة أكثر في Redis', 'More memory in Redis'), B('لا ثمن', 'No price at all')],
      B('ستون تنفيذاً في الساعة بدل ثلاثة آلاف. والسؤال: هل يضر تأخير دقيقة؟', 'Sixty executions an hour where three thousand were. The question: does a minute’s delay harm?')),
    Q(B('متى ينتظر الـ Webhook آخر عقدة؟', 'When does the Webhook await the last node?'),
      [B('حين يحتاج المرسل النتيجة ليكمل', 'When the sender needs the outcome to go on'), B('دائماً، حتى يعرف المرسل أن كل شيء نجح', 'Always, so the sender knows everything passed'), B('حين يكون الطابور طويلاً', 'When the queue is long'), B('أبداً', 'Never')],
      B('نموذج يعرض جواباً ينتظر. إشعار دفع لا: «استلمت» تكفيه.', 'A form showing an answer waits. A payment notice not: “received” being enough for it.')),
    Q(B('أين يجب أن يكون إسقاط الحقول؟', 'Where must the dropping of fields be?'),
      [B('عند المصدر، أو أول عقدة بعده', 'At the source, or the first node after it'), B('في آخر عقدة، قبل الرد على المرسل مباشرة', 'At the last node, right before replying to the sender'), B('في Workflow الأخطاء', 'In the error workflow'), B('في Redis', 'In Redis')],
      B('مخرج كل عقدة يُحفظ. الإسقاط في الآخر يصغّر الرد لا المحفوظ.', 'Every node’s output is stored. Dropping at the end shrinks the reply, not the stored.')),
    Q(B('مجموع الطلبات لكل عميل: مئة ألف صف. أين يُحسب؟', 'The orders’ sum for each customer: a hundred thousand rows. Where is it computed?'),
      [B('في قاعدة البيانات: `GROUP BY`', 'In the database: `GROUP BY`'), B('في Code بوضع «لكل عنصر»، صفاً صفاً', 'In Code with the “for each item” mode, row by row'), B('في Redis', 'In Redis'), B('في المتصفح', 'In the browser')],
      B('تعيد عشرة صفوف بدل مئة ألف. والحساب في الـ worker يوقف كل ما فيه.', 'It returns ten rows where a hundred thousand were. Computing in the worker stops everything in it.')),
    Q(B('ما إشارة إضافة worker؟', 'What is the signal for adding a worker?'),
      [B('طابور يكبر دقائق متتالية', 'A queue growing for minutes in a row'), B('نسبة معالج فوق 50% في أي لحظة', 'A processor’s share above 50% at any moment'), B('كل يوم اثنين', 'Every Monday'), B('طلب واحد بطيء', 'One slow request')],
      B('وقت الانتظار وعمق الطابور. وأضف بسرعة، وأنقص ببطء.', 'The wait time and the queue’s depth. Add quickly, take away slowly.')),
    Q(B('لماذا لا تعمل عند نقطة التشبع؟', 'Why do you not work at the saturation point?'),
      [B('الموجة تأتي، وworker قد يموت', 'The wave comes, and a worker may die'), B('n8n يمنع تجاوز 60% من السعة بإعداد افتراضي', 'n8n forbids passing 60% of the capacity by a default setting'), B('Redis يمتلئ عندها', 'Redis fills at it'), B('لا سبب', 'For no cause')],
      B('هي سقف لا هدف. عندها كل طلب زائد ينتظر فقط: والهامش الذي تتركه تحتها هو ما يحمل المفاجأة.', 'It is a ceiling, not a target. At it every extra request only waits: the headroom you leave under it being what carries the surprise.')),
    Q(B('أين تُكتب مهلة الإيقاف حتى لا تُنسى؟', 'Where is the stop grace written so it is not forgotten?'),
      [B('`stop_grace_period` في ملف compose', '`stop_grace_period` in the compose file'), B('في ورقة بجانب الخادم يقرؤها من يحدّث', 'On a paper beside the server read by whoever updates'), B('في اسم الـ Workflow', 'In the workflow’s name'), B('في Redis', 'In Redis')],
      B('أطول من أطول مهمة. بلا ذلك: قُتل الـ worker بعد نحو أربع ثوانٍ عندنا.', 'Longer than the longest job. Without that: the worker was killed after about four seconds with us.')),
    Q(B('لماذا يُحدَّث الـ workers واحداً واحداً؟', 'Why are the workers updated one by one?'),
      [B('الذي يتوقف لا يأخذ جديداً، والباقون يأخذون', 'The one stopping takes no new ones, the rest taking'), B('لأن Docker لا يستطيع إيقاف حاويتين معاً', 'As Docker cannot stop two containers together'), B('ليكون أبطأ', 'So it is slower'), B('لا حاجة لذلك', 'No need for that')],
      B('كلهم معاً: لا أحد ينفّذ، والمهام الجارية كلها في خطر.', 'All together: nobody executing, all running jobs at risk.')),
    Q(B('ما الذي يعيد n8n بعد أن خرج لغياب Redis؟', 'What brings n8n back after it exited for Redis’s absence?'),
      [B('`restart: unless-stopped` لكل خدمة', '`restart: unless-stopped` for every service'), B('لا شيء يلزم: يعود وحده بعد عشر ثوانٍ دائماً', 'Nothing needed: it always comes back by itself after ten seconds'), B('المرسل', 'The sender'), B('المحرر', 'The editor')],
      B('في تجربتنا بلا سياسة: بقي متوقفاً. سطر في الملف هو الفرق.', 'In our trial with no policy: it stayed stopped. A line in the file being the gap.')),
    Q(B('ماذا تفعل بقائمة `crashed`؟', 'What do you do with the `crashed` list?'),
      [B('تعيد الآمن، وتنبّه بالباقي', 'You run the safe again, alerting with the rest'), B('تعيدها كلها فوراً دون أن تنظر في نوعها', 'You run all of them again at once without looking at their kind'), B('تحذفها', 'You delete them'), B('تتجاهلها', 'You ignore them')],
      B('الآمن: ما له مفتاح عدم تكرار. والباقي قد يُرسَل مرتين: لإنسان.', 'The safe: what has an idempotency key. The rest may be sent twice: for a person.')),
    Q(B('كيف عرفنا ما في درس «حين تموت قطعة»؟', 'How did we know what is in the lesson “when a piece dies”?'),
      [B('قتلنا القطع عمداً على نسخة تجربة', 'We killed the pieces on purpose on a staging instance'), B('من خطة طوارئ كُتبت قبل سنتين ولم تُجرَّب', 'From an emergency plan written two years ago, not tried'), B('من حادث في الإنتاج', 'From an incident in production'), B('بالتخمين', 'By guessing')],
      B('خطة لم تُجرَّب أمنية. مرة كل ربع سنة: اقتل، وانظر، واكتب.', 'A plan not tried is a wish. Once a quarter: kill, look, and write.')),
    Q(B('ماذا يكتب الـ main في سجله حين يستقبل طلباً في وضع الطابور؟', 'What does the main write in its log when it receives a request in queue mode?'),
      [B('«Enqueued execution» ثم رقم التنفيذ والمهمة', '“Enqueued execution”, then the execution’s and the job’s number'), B('«Worker started execution»، فهو الذي ينفّذ كل طلب', '“Worker started execution”, it being what executes every request'), B('«Webhook listener waiting»', '“Webhook listener waiting”'), B('«Stopping worker»', '“Stopping worker”')],
      B('الـ main يضع ولا ينفّذ. وسطرا البدء والنهاية في سجل الـ worker.', 'The main puts, not executing. The starting and ending lines being in the worker’s log.')),
    Q(B('لماذا workerان على الأقل، حتى إن كفى واحد للحِمل؟', 'Why two workers at least, even when one is enough for the load?'),
      [B('إن مات واحد بقي من ينفّذ', 'When one dies, somebody stays executing'), B('لأن worker واحداً لا يستطيع الاتصال بRedis وحده', 'As one worker cannot connect to Redis alone'), B('ليكون المحرر أسرع', 'So the editor is faster'), B('لأن الترخيص يطلب اثنين', 'As the licence demands two')],
      B('worker وحيد يموت: المهام تتراكم حتى يعود. اثنان: الآخر يكمل، ومهام الميت فقط `crashed`.', 'An only worker dying: the jobs piling until it comes back. Two: the other carrying on, the dead one’s jobs only being `crashed`.')),
    Q(B('في مكتب السعة: الإعداد فيه خطأ **و**الهدف فوق الهامش. ما الرد؟', 'In the capacity desk: the setting holding a mistake **and** the target above the headroom. What is the reply?'),
      [B('`tune`: الإعداد أولاً', '`tune`: the setting first'), B('`scale`: نضيف workers ثم نصلح الإعداد لاحقاً', '`scale`: we add workers, then repair the setting later'), B('`ok`', '`ok`'), B('`invalid`', '`invalid`')],
      B('الإصلاح سطر، والإضافة خادم. وبعد الإصلاح تُقاس ثانية: قد يكفي.', 'The repair is a line, the adding a server. After the repair it is measured again: it may be enough.')),
    Q(B('في مكتب السعة: على أي تشغيل يُحكم؟', 'In the capacity desk: by which run is it judged?'),
      [B('الأسوأ، وبهامش 40%', 'The worst, with a 40% headroom'), B('الأفضل، فهو ما يستطيعه النظام حقاً', 'The best, it being what the system truly can'), B('الأول فقط', 'The first only'), B('المتوسط', 'The average')],
      B('الحِمل يأتي في الساعة التي يكون فيها النظام في أسوأ حاله.', 'The load comes in the hour the system is in its worst state.'))
  ]
};
