// n8n week 44, day 6 — the review of month 11 (weeks 41 to 44), the month project "the platform review", and
// the 42-question test.
// The project opens no connection and changes nothing: the facts of four areas (security, privacy, recovery,
// scale) arrive in the request, written by a person, and it says whether the platform may be handed to a
// client: stop, fix, or sign. What is a "stop" and what is a "fix", and the numbers 90 days and 70 %, are
// OUR choice for the exercise; the text says so. It is not a certificate of security and not legal advice:
// "sign" means that these fifteen facts are fine, nothing more. Kubernetes itself was read in its official
// documentation, not run (see the days' notes); the queue, the workers and the two 137s were measured.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { platform } = $json.body;

// ---- a review that cannot read the platform signs nothing ----
if (platform === null || typeof platform !== 'object' || Array.isArray(platform)) throw new Error('Invalid input');

return { json: { platform } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { platform } = $json;

// fifteen facts and what each must look like. An unwritten fact is not "fine": it is missing.
const yesNo = value => typeof value === 'boolean';
const count = value => Number.isInteger(value) && value >= 0;
const minutes = value => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const orNull = check => value => value === null || check(value);
const FACTS = {
  security: { publicEditor: yesNo, openWebhooks: count, oldestKeyDays: count },
  privacy: { dataMap: yesNo, retentionDays: orNull(count), processorsListed: yesNo },
  recovery: { provedCopyOffsite: yesNo, lossMin: minutes, rpoMin: minutes, drillMin: orNull(minutes), rtoMin: minutes },
  scale: { mains: count, multiMainLicence: yesNo, maxWorkers: orNull(count), peakPct: count }
};

const missing = [];
for (const [area, facts] of Object.entries(FACTS)) {
  const given = platform[area] !== null && typeof platform[area] === 'object' ? platform[area] : {};
  for (const [name, check] of Object.entries(facts)) if (!check(given[name])) missing.push(area + '.' + name);
}
return { json: { platform, missing, stops: [], fixes: [] } };`;
const SECURITY = String.raw`const { platform, missing, stops, fixes } = $json;
if (missing.length > 0) return { json: $json };

// week 41: one door faces the internet, and every webhook answers "who may call you?"
const { publicEditor, openWebhooks, oldestKeyDays } = platform.security;
if (publicEditor) stops.push('the editor is open to the internet');
if (openWebhooks > 0) stops.push(openWebhooks + ' webhook(s) without a check');
if (oldestKeyDays > 90) fixes.push('a key older than 90 days');

return { json: { ...$json, stops, fixes } };`;
const PRIVACY = String.raw`const { platform, missing, fixes } = $json;
if (missing.length > 0) return { json: $json };

// week 42: know what you hold, for how long, and who else holds it
const { dataMap, retentionDays, processorsListed } = platform.privacy;
if (!dataMap) fixes.push('no data map');
if (retentionDays === null) fixes.push('executions kept with no limit');
if (!processorsListed) fixes.push('the processors are not listed');

return { json: { ...$json, fixes } };`;
const RECOVERY = String.raw`const { platform, missing, stops, fixes } = $json;
if (missing.length > 0) return { json: $json };

// week 43: what was not tried does not count
const { provedCopyOffsite, lossMin, rpoMin, drillMin, rtoMin } = platform.recovery;
if (!provedCopyOffsite) stops.push('no proved copy outside the server');
if (lossMin > rpoMin) fixes.push('the copies are too far apart');
if (drillMin === null) fixes.push('the return was never tried');
else if (drillMin > rtoMin) fixes.push('the return is slower than promised');

return { json: { ...$json, stops, fixes } };`;
const SCALE = String.raw`const { platform, missing, stops, fixes } = $json;
if (missing.length > 0) return { json: $json };

// week 44: one main, a ceiling, and room at the peak
const { mains, multiMainLicence, maxWorkers, peakPct } = platform.scale;
if (mains > 1 && !multiMainLicence) stops.push('two mains without the licence');
if (maxWorkers === null) fixes.push('no ceiling for the workers');
if (peakPct > 70) fixes.push('the peak passes 70 %');

return { json: { ...$json, stops, fixes } };`;
const DECIDE = String.raw`const { missing, stops, fixes } = $json;

// whatever is not named here goes to the Switch's fallback: a person reviews
let route = 'review';
if (missing.length === 0) {
  if (stops.length > 0) route = 'stop';
  else if (fixes.length > 0) route = 'fix';
  else route = 'sign';
}

return { json: { ...$json, route } };`;
const STOP = String.raw`// nobody hands this over today. The fixes are counted, not hidden.
return { json: { status: 'stop', stops: $json.stops, fixes: $json.fixes.length, alert: true } };`;
const FIX = String.raw`// it may run, and it is not finished: each line needs a name and a date
return { json: { status: 'fix', fixes: $json.fixes } };`;
const SIGN = String.raw`// the two promises come from measuring, not from the offer. "sign" = these facts are fine, nothing more.
const { lossMin, drillMin } = $json.platform.recovery;
return { json: { status: 'sign', promise: { lossMin, backMin: drillMin } } };`;
const REVIEW = String.raw`// the fallback output: facts are missing. Nobody signs a blank line.
return { json: { status: 'review', missing: $json.missing, alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Security', code: SECURITY },
  { name: 'Privacy', code: PRIVACY },
  { name: 'Recovery', code: RECOVERY },
  { name: 'Scale', code: SCALE },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('stop'), rule('fix'), rule('sign')],
    outs: [[{ name: 'Stop', code: STOP }], [{ name: 'Fix', code: FIX }], [{ name: 'Sign', code: SIGN }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const SOUND = {
  security: { publicEditor: false, openWebhooks: 0, oldestKeyDays: 40 },
  privacy: { dataMap: true, retentionDays: 14, processorsListed: true },
  recovery: { provedCopyOffsite: true, lossMin: 60, rpoMin: 60, drillMin: 35, rtoMin: 120 },
  scale: { mains: 1, multiMainLicence: false, maxWorkers: 4, peakPct: 44 }
};
const req = change => ({ platform: Object.fromEntries(Object.entries(SOUND).map(([area, facts]) => [area, Object.assign({}, facts, (change || {})[area])])) });
const FIRST = req({ security: { openWebhooks: 2 }, recovery: { drillMin: null }, scale: { maxWorkers: null } });
const PROMISE = { status: 'sign', promise: { lossMin: 60, backMin: 35 } };
const stop = (stops, fixes) => ({ status: 'stop', stops, fixes, alert: true });
const fix = fixes => ({ status: 'fix', fixes });
const review = missing => ({ status: 'review', missing, alert: true });
const ALL = ['security.publicEditor', 'security.openWebhooks', 'security.oldestKeyDays', 'privacy.dataMap', 'privacy.retentionDays', 'privacy.processorsListed', 'recovery.provedCopyOffsite', 'recovery.lossMin', 'recovery.rpoMin', 'recovery.drillMin', 'recovery.rtoMin', 'scale.mains', 'scale.multiMainLicence', 'scale.maxWorkers', 'scale.peakPct'];
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [req(), PROMISE],
  [FIRST, stop(['2 webhook(s) without a check'], 2)],
  [req({ security: { publicEditor: true } }), stop(['the editor is open to the internet'], 0)],
  [req({ recovery: { provedCopyOffsite: false } }), stop(['no proved copy outside the server'], 0)],
  [req({ scale: { mains: 2 } }), stop(['two mains without the licence'], 0)],
  [req({ scale: { mains: 2, multiMainLicence: true } }), PROMISE],
  [req({ security: { publicEditor: true, openWebhooks: 1 }, recovery: { provedCopyOffsite: false }, scale: { mains: 3 } }), stop(['the editor is open to the internet', '1 webhook(s) without a check', 'no proved copy outside the server', 'two mains without the licence'], 0)],
  [req({ security: { oldestKeyDays: 91 } }), fix(['a key older than 90 days'])],
  [req({ security: { oldestKeyDays: 90 } }), PROMISE],
  [req({ privacy: { dataMap: false, retentionDays: null, processorsListed: false } }), fix(['no data map', 'executions kept with no limit', 'the processors are not listed'])],
  [req({ privacy: { retentionDays: 0 } }), PROMISE],
  [req({ recovery: { lossMin: 61 } }), fix(['the copies are too far apart'])],
  [req({ recovery: { drillMin: null } }), fix(['the return was never tried'])],
  [req({ recovery: { drillMin: 121 } }), fix(['the return is slower than promised'])],
  [req({ recovery: { drillMin: 120, lossMin: 0.5 } }), { status: 'sign', promise: { lossMin: 0.5, backMin: 120 } }],
  [req({ scale: { maxWorkers: null } }), fix(['no ceiling for the workers'])],
  [req({ scale: { peakPct: 71 } }), fix(['the peak passes 70 %'])],
  [req({ security: { oldestKeyDays: 400 }, privacy: { dataMap: false }, recovery: { drillMin: null }, scale: { peakPct: 95 } }), fix(['a key older than 90 days', 'no data map', 'the return was never tried', 'the peak passes 70 %'])],
  [req({ recovery: { drillMin: undefined } }), review(['recovery.drillMin'])],
  [req({ security: { openWebhooks: 'none' }, scale: { peakPct: 44.5 } }), review(['security.openWebhooks', 'scale.peakPct'])],
  [req({ security: { publicEditor: true }, privacy: { dataMap: 'yes' } }), review(['privacy.dataMap'])],
  [{ platform: { security: SOUND.security, privacy: SOUND.privacy, recovery: SOUND.recovery } }, review(['scale.mains', 'scale.multiMainLicence', 'scale.maxWorkers', 'scale.peakPct'])],
  [{ platform: {} }, review(ALL)],
  [{ platform: 'everything is fine' }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الشهر الحادي عشر ومشروعه', 'Month 11 review and project'),
  goal: B('تراجع شهر «المنصة»: الأمن، والخصوصية، والاستعادة، والتوسّع. وتبني «مراجعة المنصة»: تقرأ خمس عشرة حقيقة وتقول: توقف، أو أصلح، أو سلّم. ثم تختبر نفسك. الأسبوع 45 يُفتح عند 70% أو أكثر.',
    'Review the month of “the platform”: security, privacy, recovery, and scaling. And build “the platform review”: reading fifteen facts and saying: stop, fix, or hand over. Then test yourself. Week 45 opens at 70% or more.'),
  review: [
    B('الأسبوع 41 (الأمن): n8n حلقة مفاتيح: من يأخذه يأخذ ما يتصل به. والمفتاح الرئيسي في ملف بنص واضح بجانب القاعدة: فأخرجه منه. وكل Webhook يجيب عن «من يطلبك؟»، والتوقيع على البايتات كما وصلت. وباب واحد يواجه الإنترنت. والمفتاح المتسرّب يُلغى عند المزوّد أولاً.', 'Week 41 (security): n8n is a key ring: whoever takes it takes what it connects to. The master key is in a plain-text file beside the database: so move it out. Every Webhook answers “who may call you?”, the signature being on the bytes as they arrived. One door faces the internet. A leaked key is revoked at the provider first.'),
    B('الأسبوع 42 (الخصوصية): خذ أقل، قبل الباب: فالتنفيذ يحفظ الطلب كله. واعرف كم يبقى كل شيء. ولطلب الشخص موعد يختلف بالقانون، ويصل من النص لا من الكود. وكل اعتماد لخدمة تصلها بيانات أشخاص: معالج بورقة وبلد. وساعة الخرق تبدأ حين تعلم. كمهندسين، لا كمحامين.', 'Week 42 (privacy): take less, before the door: as the execution stores the whole request. Know how long everything stays. A person’s request has a date differing by law, coming from the text, not from the code. Every credential for a service people’s data reaches: a processor with a paper and a country. The breach clock starts when you become aware. As engineers, not as lawyers.'),
    B('الأسبوع 43 (الاستعادة): رقمان من صاحب العمل: RPO وRTO. والنسخة لا تُحسب حتى تُستعاد وتُعدّ: فالمقصوصة اجتازت الفحص السريع. والعودة إلى الدقيقة: أساس وسجل، على خادم جديد. والوسيط الذي ينتظر ويسأل عن الجاهزية أوصل 230 من 231. و500 لا يعني أن العمل لم يتم: فالمفتاح يمنع التكرار.', 'Week 43 (recovery): two numbers from the owner of the business: RPO and RTO. A copy does not count until restored and counted: the cut one passed the quick check. Going back to the minute: a base and a log, on a new server. The proxy that waits and asks about readiness delivered 230 of 231. A 500 does not mean the work was not done: so the key stops the repeat.'),
    B('الأسبوع 44 (Kubernetes): تكتب الحالة المطلوبة، وهو يصلح الفرق، بشرط أكثر من خادم. وأغلب نسخ n8n لا تحتاجه بعد. والسر مرمَّز لا مشفّر. والحياة تسأل `/healthz`، والجاهزية `/healthz/readiness`. ورئيسي واحد بـ`Recreate`. وGit هو المرجع، وزر الرجوع لا يعيد القاعدة.', 'Week 44 (Kubernetes): you write the desired state, it repairs the difference, provided more than one server. Most n8n instances do not need it yet. The secret is encoded, not encrypted. Liveness asks `/healthz`, readiness `/healthz/readiness`. One main with `Recreate`. Git is the reference, the way-back button not bringing back the database.'),
    B('الأسبوع 44 (ما قسناه): 120 عملاً: أربعة عمّال جاهزين 22.9 ثانية، وواحد جاهز 55.0، ومن واحد إلى أربعة أثناء الضغط 75.3. والنزول من أربعة إلى واحد أسقط 15 عملاً. والمقياس طول `bull:jobs:wait`، لا المعالج. و137 يعني «قُتل بالقوة»: مرة للذاكرة، ومرة بيدنا: فاقرأ السبب، لا الرقم.', 'Week 44 (what we measured): 120 jobs: four ready workers 22.9 seconds, one ready 55.0, from one to four during the pressure 75.3. Going down from four to one dropped 15 jobs. The measure is the length of `bull:jobs:wait`, not the processor. 137 means “killed by force”: once for memory, once by our hand: so read the reason, not the number.'),
    B('خيط الشهر: المنصة وعود، وكل وعد يحتاج دليلاً. «آمنة» دليلها قائمة أبواب. و«خاصة» دليلها خريطة بيانات. و«لا تضيع» دليلها استعادة بعدد. و«تتحمّل» دليلها قياس ساعة الذروة. وما لم نشغّله قلنا إننا لم نشغّله: افعل ذلك أمام عميلك: فهو ما يجعل بقية كلامك مصدَّقاً.', 'The month’s thread: a platform is promises, each promise needing a proof. “Safe”: its proof being a list of doors. “Private”: a data map. “Not lost”: a restore with a count. “It bears the load”: measuring the peak hour. What we did not run we said we did not run: do this before your client: it being what makes the rest of your words believed.')
  ],
  project: B('مشروع الشهر: «مراجعة المنصة». قبل أن تسلّم منصة n8n لعميل، سؤال واحد: **هل نسلّم؟** **تنبيه:** المشروع لا يفحص خادماً ولا يغيّر شيئاً: يقرأ حقائق كتبها إنسان. وليس شهادة أمان ولا رأياً قانونياً: `sign` تعني أن هذه الحقائق سليمة، لا أكثر. وتقسيمها إلى «توقف» و«أصلح»، ورقما 90 يوماً و70%، اختيارنا. **Webhook** (POST، المسار `platform-review`) يستقبل `platform` بأربعة أقسام. `security`: `publicEditor` (هل المحرر مفتوح للإنترنت؟)، و`openWebhooks` (عدد ما لا يسأل «من أنت؟»)، و`oldestKeyDays`. `privacy`: `dataMap`، و`retentionDays` (أو `null`: بلا حد)، و`processorsListed`. `recovery`: `provedCopyOffsite`، و`lossMin` و`rpoMin`، و`drillMin` (أو `null`: لم تُجرَّب) و`rtoMin`. `scale`: `mains`، و`multiMainLicence`، و`maxWorkers` (أو `null`: بلا سقف)، و`peakPct`. ثم: **Guard**، ومخرج الخطأ إلى **Invalid**. **Complete**: خمس عشرة حقيقة: أيها ينقص؟ يكتبها مثل `recovery.drillMin`. ثم أربع عقد، واحدة لكل أسبوع: **Security** و**Privacy** و**Recovery** و**Scale**: كل واحدة تضيف إلى قائمتين: `stops` و`fixes`. **Decide**: `stop` إن وُجد مانع، ثم `fix`، ثم `sign`. **Switch** باسم **Route**، ومخرجه الاحتياطي إلى **Review**. ورد `sign` يحمل الوعدين المقيسين: كم يضيع، وفي كم نعود. **والتسليم ورقة**: مع المشروع وثيقة واحدة للعميل: «كيف نحمي ونشغّل أتمتتك»، بأربعة أقسام، ولكل وعد دليله.',
    'The month project: “The platform review”. Before you hand an n8n platform to a client, one question: **do we hand over?** **Mind:** the project checks no server and changes nothing: it reads facts a person wrote. It is neither a safety certificate nor a legal opinion: `sign` means these facts are fine, no more. Dividing them into “stop” and “fix”, and the numbers 90 days and 70%, are our choice. A **Webhook** (POST, path `platform-review`) receives `platform` with four parts. `security`: `publicEditor` (is the editor open to the internet?), `openWebhooks` (the count of those not asking “who are you?”), and `oldestKeyDays`. `privacy`: `dataMap`, `retentionDays` (or `null`: no limit), and `processorsListed`. `recovery`: `provedCopyOffsite`, `lossMin` and `rpoMin`, `drillMin` (or `null`: never tried) and `rtoMin`. `scale`: `mains`, `multiMainLicence`, `maxWorkers` (or `null`: no ceiling), and `peakPct`. Then: **Guard**, its error output going to **Invalid**. **Complete**: fifteen facts: which is lacking? Written like `recovery.drillMin`. Then four nodes, one for each week: **Security**, **Privacy**, **Recovery** and **Scale**: each adding to two lists: `stops` and `fixes`. **Decide**: `stop` when a barrier exists, then `fix`, then `sign`. A **Switch** named **Route**, its fallback output going to **Review**. The `sign` reply carries the two measured promises: how much is lost, and how soon we return. **Handing over is a paper**: with the project one document for the client: “how we protect and run your automation”, with four parts, each promise with its proof.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الخمس والعشرين.', 'The “Check every case” button below passes all twenty-five cases.'),
    B('منصة سليمة: `sign` و`promise` يساوي `{ lossMin: 60, backMin: 35 }`: الرقمان من القياس.', 'A sound platform: `sign`, with `promise` equal to `{ lossMin: 60, backMin: 35 }`: the two numbers being from the measuring.'),
    B('عنوانا Webhook بلا فحص، وتمرين لم يُجرَّب، وبلا سقف: `stop`، وفيه المانع، و`fixes` يساوي 2.', 'Two webhooks without a check, a drill never tried, and no ceiling: `stop`, holding the barrier, `fixes` equal to 2.'),
    B('أربعة موانع معاً: تظهر كلها بالترتيب: الأمن، ثم الاستعادة، ثم التوسّع.', 'Four barriers together: all appear in order: security, then recovery, then scaling.'),
    B('الحدود: مفتاح عمره 90 يوماً سليم، و91 `fix`. و`retentionDays` يساوي 0 سليم، و`null` ليس سليماً.', 'The limits: a key 90 days old is fine, 91 being `fix`. `retentionDays` equal to 0 is fine, `null` not.'),
    B('حقيقة ناقصة تسبق المانع: محرر مفتوح ومعه `dataMap: "yes"`: `review`، لا `stop`.', 'A lacking fact comes before the barrier: an open editor with `dataMap: "yes"`: `review`, not `stop`.'),
    B('قسم كامل غائب: كل حقائقه في `missing` بأسمائها.', 'A whole part absent: all its facts in `missing` by name.'),
    B('في مجلد `w44`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/platform-review.cases.json`، و`DECISION.md` و`DEPLOY.md` و`SCALE.md` و`UPDATE.md` و`OPS.md`، ووثيقة العميل `PLATFORM.md` بأربعة أقسام ولكل وعد دليله، بلا أي سر، وكله في Git بوسم.', 'In the folder `w44`: the workflow exported and clean, its cases in `tests/platform-review.cases.json`, `DECISION.md`, `DEPLOY.md`, `SCALE.md`, `UPDATE.md` and `OPS.md`, and the client’s document `PLATFORM.md` with four parts and a proof for each promise, holding no secret, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (مانع واحد: عنوانا Webhook بلا فحص، وأمران للإصلاح)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/platform-review -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: لا نسلّم اليوم\n{"status":"stop","stops":["2 webhook(s) without a check"],"fixes":2,"alert":true}\n\n# ثم اجعل "openWebhooks" يساوي 0 وأرسل ثانية\n{"status":"fix","fixes":["the return was never tried","no ceiling for the workers"]}\n\n# ثم "drillMin": 35 و"maxWorkers": 4\n{"status":"sign","promise":{"lossMin":60,"backMin":35}}',
    '# the file body.json (one barrier: two webhooks without a check; and two things to fix)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/platform-review -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: we do not hand over today\n{"status":"stop","stops":["2 webhook(s) without a check"],"fixes":2,"alert":true}\n\n# then make "openWebhooks" equal 0 and send again\n{"status":"fix","fixes":["the return was never tried","no ceiling for the workers"]}\n\n# then "drillMin": 35 and "maxWorkers": 4\n{"status":"sign","promise":{"lossMin":60,"backMin":35}}'),
  pitfalls: [
    B('`null` يُعامل كحقيقة ناقصة: فلا يُقال للعميل إن التمرين لم يُجرَّب، بل «أكمل النموذج».', '`null` is treated as a lacking fact: so the client is not told the drill was never tried, but “complete the form”.'),
    B('الفحص يتوقف عند أول مانع: يُصلَح، فيظهر الثاني، ثم الثالث: ثلاث زيارات لا واحدة.', 'The check stops at the first barrier: it is repaired, the second appears, then the third: three visits, not one.'),
    B('`fixes` لا تُذكر مع `stop`: فيظن الجميع أن إغلاق الـ Webhook هو كل ما بقي.', '`fixes` is not mentioned with `stop`: so everybody thinks closing the Webhook is all that is left.'),
    B('الوعد يُكتب من العرض التجاري: «نعود خلال دقائق»، لا من `drillMin`.', 'The promise is written from the commercial offer: “back within minutes”, not from `drillMin`.'),
    B('الحقائق يملؤها من يريد التوقيع، من ذاكرته. اطلب مع كل حقيقة دليلها: أمراً، أو صورة، أو سطراً.', 'The facts are filled by whoever wants the signature, from memory. Ask with each fact for its proof: a command, an image, or a line.'),
    B('`sign` يُعرض على العميل كشهادة أمان. هو خمس عشرة إجابة في يوم واحد: وتاريخها يُكتب بجانبها.', '`sign` is shown to the client as a safety certificate. It is fifteen answers on one day: its date being written beside it.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `platform-review`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: ست عقد **Code** متتابعة: `Complete`، ثم `Security`، ثم `Privacy`، ثم `Recovery`، ثم `Scale`، ثم `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `stop`، يساوي `fix`، يساوي `sign`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Stop`، **Code** `Fix`، **Code** `Sign`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `platform-review`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: six **Code** nodes in a row: `Complete`, then `Security`, then `Privacy`, then `Recovery`, then `Scale`, then `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `stop`, equals `fix`, equals `sign`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Stop`, a **Code** node `Fix`, a **Code** node `Sign`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nSecurity (Code; after Complete):\n\n' + SECURITY + '\n\n\nPrivacy (Code; after Security):\n\n' + PRIVACY + '\n\n\nRecovery (Code; after Privacy):\n\n' + RECOVERY + '\n\n\nScale (Code; after Recovery):\n\n' + SCALE + '\n\n\nDecide (Code; after Scale):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals stop · equals fix · equals sign; Options → Fallback Output = Extra Output\n\n\nStop (Code; output 1):\n\n' + STOP + '\n\n\nFix (Code; output 2):\n\n' + FIX + '\n\n\nSign (Code; output 3):\n\n' + SIGN + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w44proj', path: 'platform-review', t: B('مراجعة المنصة', 'The platform review'), sol: SOL, cases: CASES },
  test: [
    T(B('اكتب الأمر (بلا اسم الـ Pod) الذي يعرض أحداث Pod وسبب موته الأخير. كلمتان بعد `kubectl`.', 'Type the command (without the Pod’s name) showing a Pod’s events and the cause of its last death. Two words after `kubectl`.'),
      ['kubectl describe pod', 'describe pod', 'kubectl describe pods'], B('`kubectl describe pod`: الأحداث في آخره، وLast State في وسطه.', '`kubectl describe pod`: the events at its end, Last State in its middle.')),
    T(B('اكتب اسم الاستراتيجية التي توقف الرئيسي القديم قبل أن تبدأ الجديد.', 'Type the name of the strategy stopping the old main before starting the new.'),
      ['Recreate', 'recreate'], B('`Recreate`: ثمنها نصف دقيقة. والتدرج يشغّل اثنين معاً للحظات.', '`Recreate`: its price is half a minute. Rolling runs two together for moments.')),
    T(B('120 عملاً ينتظر، وخمسة لكل عامل، والحد الأقصى ستة. كم عاملاً يشغّل KEDA؟ (رقم)', '120 jobs wait, five for each worker, the highest being six. How many workers does KEDA run? (A number.)'),
      ['6', 'six'], B('المطلوب 24، والسقف ستة. وعند السقف يكبر الطابور بصمت: فالتنبيه على عمر أقدم عمل.', 'The wanted is 24, the ceiling six. At the ceiling the queue grows in silence: so the alert is on the oldest job’s age.')),
    T(B('اكتب المسار الذي يسأله فحص **الحياة** لـn8n.', 'Type the path the **liveness** probe asks n8n at.'),
      ['/healthz', 'healthz'], B('`/healthz`. ومن وضع `/healthz/readiness` هنا قتل كل Pods n8n حين ترتاح القاعدة دقيقة.', '`/healthz`. Whoever put `/healthz/readiness` here killed all n8n’s Pods when the database rests for a minute.'), { cs: 1 }),
    T(B('Webhook بـHeader Auth والترويسة خاطئة. اكتب رمز الرد (رقم).', 'A Webhook with Header Auth and a wrong header. Type the reply code (a number).'),
      ['403'], B('403، والنص نفسه للغائب والخاطئ: فلا يعرف المهاجم أيهما.', '403, the same text for the absent and the wrong: so the attacker does not know which.')),
    T(B('خرق علمتم به في التاسعة صباح الأحد. كم ساعة على الأكثر للتبليغ بحسب المادة 33 من GDPR؟ (رقم)', 'A breach you became aware of at nine on Sunday morning. How many hours at most for notifying by GDPR’s Article 33? (A number.)'),
      ['72'], B('72 ساعة من العلم، لا من انتهاء التحقيق. وإن كنت معالجاً فأخبر عميلك بلا تأخير.', '72 hours from becoming aware, not from the investigating’s end. When you are a processor tell your client without delay.')),
    T(B('في مراجعة المنصة: `drillMin` يساوي `null` وكل ما بقي سليم. اكتب قيمة `status`.', 'In the platform review: `drillMin` equal to `null`, all the rest being fine. Type the `status` value.'),
      ['fix'], B('`fix`: «العودة لم تُجرَّب قط». و`null` جواب، لا حقيقة ناقصة.', '`fix`: “the return was never tried”. `null` being an answer, not a lacking fact.'), { cs: 1 }),
    O(B('رتّب رد المشروع بحسب الأولوية.', 'Put the project’s reply in order of priority.'),
      [B('حقيقة ناقصة: `review`', 'A lacking fact: `review`'), B('مانع: `stop`', 'A barrier: `stop`'), B('شيء يُصلَح: `fix`', 'A thing to repair: `fix`'), B('كل شيء سليم: `sign`', 'All is fine: `sign`')],
      B('النقص أولاً: لأن المانع قد يكون في السطر الذي لم يُكتب.', 'The lack first: as the barrier may be in the line that was not written.')),
    O(B('رتّب ترقية n8n على Kubernetes.', 'Put upgrading n8n on Kubernetes in order.'),
      [B('ملاحظات الإصدار', 'The release notes'), B('تجربة على namespace بنسخة من القاعدة', 'A trial on a namespace with a copy of the database'), B('نسخة استُعيدت وعُدّت', 'A copy restored and counted'), B('الرقم الجديد في Git لكل الأجزاء', 'The new number in Git for all parts'), B('مراقبة بعلامة رجوع مكتوبة', 'Watching with a written way-back sign')],
      B('والتجربة قبل النسخة والإنتاج. وإن فشلت: تعود الملفات والقاعدة معاً، لا الملفات وحدها.', 'The trial comes before the copy and production. When it fails: the files and the database go back together, not the files alone.')),
    O(B('مفتاح مزوّد ظهر في مستودع عام. رتّب.', 'A provider’s key appeared in a public repository. Put in order.'),
      [B('ألغه عند المزوّد', 'Revoke it at the provider'), B('ضع الجديد في مكانه الصحيح', 'Put the new one in its right place'), B('ابحث: هل استعمله أحد؟', 'Search: did anybody use it?'), B('أزله من تاريخ المستودع', 'Remove it from the repository’s history'), B('امنع تكراره بفاحص قبل الدمج', 'Stop its repeating with a check before merging')],
      B('الحذف من المستودع لا يلغي ما نُسخ: فالإلغاء أولاً.', 'Deleting from the repository does not revoke what was copied: so revoking first.')),
    Q(B('عنقود من خادم واحد. مم يحمي أكثر من compose؟', 'A cluster of one server. What does it protect from more than compose?'),
      [B('من لا شيء مهم: الخادم يموت بكل ما عليه', 'Nothing that matters: the server dies with all on it'), B('من موت الخادم، لأن Kubernetes ينقل العمل دائماً', 'The server dying, as Kubernetes always moves the work'), B('من الحذف الخاطئ', 'A wrong delete'), B('من الـ Workflows الخاطئة', 'Wrong workflows')],
      B('النقل يحتاج مكاناً آخر. فبخادم واحد تدفع ثمن التعقيد بلا فائدته.', 'Moving needs another place. So with one server you pay the complexity’s price without its use.')),
    Q(B('عند العميل عنقود يديره فريق من خمسة. أين تضع n8n؟', 'The client has a cluster managed by a team of five. Where do you put n8n?'),
      [B('في عنقودهم، بقواعدهم', 'In their cluster, by their rules'), B('على خادم منفصل بـcompose، لأنه أبسط لك', 'On a separate server with compose, as it is simpler for you'), B('على حاسوبك', 'On your computer'), B('لا تضعه', 'You do not put it')],
      B('ما هو بسيط لك غريب عندهم. والأسهل تشغيلاً هو ما يعرفه من سيبقى.', 'What is simple for you is strange to them. The easiest to run being what those who stay know.')),
    Q(B('لماذا تكتب «متى نعيد النظر» برقم في صفحة القرار؟', 'Why do you write “when we look again” with a number on the decision page?'),
      [B('حتى يتغير القرار بدليل، لا بضغط', 'So the decision changes by evidence, not by pressure'), B('لأن المزوّد يطلبه عند إنشاء أي عنقود جديد', 'As the provider asks for it when making any new cluster'), B('لتطول الصفحة', 'To make the page longer'), B('لا فائدة منه', 'It is of no use')],
      B('«حين نكبر» لا يأتي يوماً محدداً. و«حين تتجاوز الذروة 70%» يراه الجميع على اللوحة.', '“When we grow” never comes on a set day. “When the peak passes 70%” is seen by all on the board.')),
    Q(B('مطوّر يقول: «الـ Secret آمن في Git لأنه غير مقروء». ما ردّك؟', 'A developer says: “the Secret is safe in Git as it is not readable”. What is your reply?'),
      [B('أفكّه أمامه بأمر واحد', 'I decode it before them with one command'), B('أوافق، ما دام المستودع يطلب كلمة سر', 'I agree, as long as the repository asks for a password'), B('أطلب منه حرفاً أكبر', 'I ask for a larger letter'), B('أغيّر اسم الملف', 'I change the file’s name')],
      B('`base64 -d`. الترميز كتابة أخرى، لا قفل. وفي Git يبقى في التاريخ بعد الحذف.', '`base64 -d`. An encoding is another writing, no lock. In Git it stays in the history after deleting.')),
    Q(B('عمّال بمفتاح تشفير مختلف عن الرئيسي. ماذا يحدث؟', 'Workers with an encryption key different from the main’s. What happens?'),
      [B('لا يفتحون الاعتمادات', 'They do not open the credentials'), B('يعملون، ويتزامن المفتاح بعد دقائق', 'They work, the key being synchronised after minutes'), B('يصيرون أسرع', 'They become faster'), B('يحذفون الطابور', 'They delete the queue')],
      B('كل الأجزاء بالمفتاح نفسه: ومصدره واحد (`keyFrom` في تمرين الاثنين).', 'All parts with the same key: its source being one (`keyFrom` in Monday’s drill).')),
    Q(B('لماذا لا نضع PostgreSQL داخل العنقود في البداية؟', 'Why do we not put PostgreSQL inside the cluster at the beginning?'),
      [B('القرص والنسخ والترقية تصير علينا', 'The disk, the copies and the upgrade become ours'), B('لأن PostgreSQL لا يعمل في الحاويات إطلاقاً', 'As PostgreSQL does not work in containers at all'), B('لأن n8n يمنعه', 'As n8n forbids it'), B('لأنها أبطأ دائماً', 'As it is always slower')],
      B('الـ Pod مؤقت، والبيانات ليست كذلك. والخدمة المُدارة تحمل الجزء الصعب.', 'The Pod is temporary, the data is not. The managed service carrying the hard part.')),
    Q(B('n8n يقلع في 40 ثانية. فحص الحياة بالافتراضي، ولا فحص إقلاع. ماذا سترى؟', 'n8n starts in 40 seconds. The liveness probe has the defaults, with no startup probe. What will you see?'),
      [B('إعادات تشغيل بلا نهاية', 'Endless restarts'), B('إقلاعاً أبطأ مرة واحدة ثم يستقر كل شيء', 'One slower start, then all settles'), B('خطأ في الصورة', 'An image error'), B('لا شيء غريب', 'Nothing strange')],
      B('ثلاث محاولات كل عشر ثوانٍ: نحو ثلاثين ثانية، ثم القتل قبل أن يجهز. والعلاج فحص إقلاع واسع.', 'Three tries every ten seconds: about thirty seconds, then the kill before it is ready. The cure being a wide startup probe.')),
    Q(B('من أين يأتي حد الذاكرة الصحيح؟', 'Where does the right memory limit come from?'),
      [B('من قياس ساعة الذروة عندك', 'From measuring your peak hour'), B('من المثال الرسمي في مستودع الحزمة على GitHub', 'From the official example in the chart’s repository on GitHub'), B('من أكبر رقم متاح', 'From the largest number available'), B('من متوسط اليوم', 'From the day’s average')],
      B('الذاكرة تُقتل عند الذروة، لا عند المتوسط. ومثال غيرك فيه أعمال غيرك.', 'Memory is killed at the peak, not at the average. Another’s example holding another’s work.')),
    Q(B('الطابور ألفا عمل والمعالج 12%، والتوسّع على المعالج. ماذا يفعل؟', 'The queue is two thousand jobs, the processor at 12%, scaling being on the processor. What does it do?'),
      [B('يخفض العمّال', 'It lowers the workers'), B('يرفعهم إلى الحد الأقصى خلال ثوانٍ', 'It raises them to the highest within seconds'), B('يرسل تنبيهاً', 'It sends an alert'), B('يفرغ الطابور', 'It empties the queue')],
      B('العمل ينتظر خدمة أخرى، والمعالج نائم. فالمقياس طول الطابور.', 'The work is waiting for another service, the processor sleeping. So the measure is the queue’s length.')),
    Q(B('في تجربتنا كان التوسّع أثناء الضغط أبطأ من عامل واحد. ما القول الأمين عنها؟', 'In our trial scaling during the pressure was slower than one worker. What is the honest thing to say of it?'),
      [B('جهاز واحد ومرة واحدة: قِس عندك', 'One machine, once: measure at yours'), B('التوسّع الآلي لا يفيد في أي عنقود أبداً', 'Autoscaling is never of use in any cluster'), B('النتيجة تخص كل الأنظمة', 'The result applies to all systems'), B('نخفي النتيجة', 'We hide the result')],
      B('الجدد أكلوا المعالج من العامل القائم. وفي عنقود يقلعون على خوادم أخرى. والإقلاع نفسه يبقى.', 'The new ones ate the processor from the standing worker. In a cluster they start on other servers. The start itself remaining.')),
    Q(B('عمل يدوم أربعين دقيقة، والعمّال يتوسعون وينزلون. ما الصواب؟', 'A job lasts forty minutes, the workers scaling up and down. What is right?'),
      [B('عمّال منفصلون له لا ينزلون', 'Separate workers for it that do not go down'), B('مهلة إيقاف 30 ثانية كما هي', 'Keeping the default 30-second stop grace'), B('إيقاف الطابور', 'Stopping the queue'), B('تشغيله على الرئيسي', 'Running it on the main')],
      B('Kubernetes لا يعرف من المشغول. فما لا يتحمل القتل لا يعيش حيث يُقتل.', 'Kubernetes does not know who is busy. So what cannot bear being killed does not live where it is.')),
    Q(B('كتبت `listName` خطأ في KEDA. ما الذي ستراه؟', 'You wrote `listName` wrong in KEDA. What will you see?'),
      [B('طابوراً يكبر وعمّالاً عند الحد الأدنى', 'A growing queue, the workers at the lowest'), B('رسالة خطأ حمراء واضحة في كل دقيقة', 'A clear red error message every minute'), B('عمّالاً عند الحد الأقصى', 'Workers at the highest'), B('توقف Redis', 'Redis stopping')],
      B('قائمة غير موجودة طولها صفر: جواب صحيح لسؤال خاطئ. فجرّبه بأعمال حقيقية.', 'A list that does not exist has a length of zero: a right answer to a wrong question. So try it with real jobs.')),
    Q(B('عدد العمّال في Git اثنان، وفي العنقود ستة. ما أول سؤال؟', 'The workers’ count in Git is two, in the cluster six. What is the first question?'),
      [B('من غيّره، ولماذا؟', 'Who changed it, and why?'), B('كيف نحذف المستودع القديم ونبدأ من جديد؟', 'How do we delete the old repository and start afresh?'), B('كم ثمن الخادم؟', 'What is the server’s price?'), B('لا سؤال: نعيده فوراً', 'None: we return it at once')],
      B('الانحراف قد يكون حلاً لعطل ليلي لم يُكتب، أو يداً غريبة. افهم، ثم اجعل Git يقول الصواب.', 'The drift may be an unwritten cure for a night failure, or a strange hand. Understand, then make Git say what is right.')),
    Q(B('زميل نفّذ `kubectl rollout undo` فعاد الإصدار الجديد بعد ثوانٍ. لماذا؟', 'A colleague ran `kubectl rollout undo`, the new version returning after seconds. Why?'),
      [B('أعاده GitOps إلى ما في Git', 'GitOps returned it to what is in Git'), B('لأن `undo` يعمل مرة واحدة في اليوم فقط', 'As `undo` works once a day only'), B('خطأ في الصورة القديمة', 'An error in the old image'), B('انتهت المهلة', 'The grace ended')],
      B('مع `selfHeal` المرجع هو Git: فالرجوع يكون بالتراجع عن الطلب المدموج.', 'With `selfHeal` the reference is Git: so going back is by reverting the merged request.')),
    Q(B('عميلان في عنقود واحد، كل واحد في namespace، بلا NetworkPolicy. هل بياناتهما معزولة؟', 'Two clients in one cluster, each in a namespace, with no NetworkPolicy. Is their data isolated?'),
      [B('لا: كل Pod يصل إلى كل Pod', 'No: every Pod reaches every Pod'), B('نعم: الـ namespace يمنع الاتصال بين الأقسام', 'Yes: the namespace forbids connections between the parts'), B('نعم، ليلاً فقط', 'Yes, by night only'), B('نعم إن اختلف اسم القاعدة', 'Yes when the database’s name differs')],
      B('الـ namespace اسم، لا جدار. وتبقى كلمة سر القاعدة وحدها بين العميلين.', 'The namespace is a name, not a wall. Only the database’s password staying between the two clients.')),
    Q(B('عميل يرسل مليون طلب في ليلة. ما الذي يحمي بقية العملاء في العنقود؟', 'A client sends a million requests in a night. What protects the rest of the clients in the cluster?'),
      [B('ResourceQuota لكل namespace', 'A ResourceQuota for each namespace'), B('اسم أطول لقسم العميل في العنقود', 'A longer name for the client’s part of the cluster'), B('إيقاف التنبيهات', 'Turning the alerts off'), B('لا شيء يستطيع', 'Nothing can')],
      B('سقف معالج وذاكرة وعدد Pods. ومعه طابور وقاعدة لكل عميل.', 'A ceiling of processor, memory and Pods’ count. With it a queue and a database for each client.')),
    Q(B('تقرير يقول: «رمز 137، إذن ذاكرة». ما الذي ينقصه؟', 'A report says: “code 137, so memory”. What does it lack?'),
      [B('سطر السبب: `OOMKilled` أو غيره', 'The reason’s line: `OOMKilled` or another'), B('رقم الخادم الذي وقع عليه العطل', 'The number of the server the failure happened on'), B('توقيع المدير', 'The manager’s signature'), B('لا ينقصه شيء', 'It lacks nothing')],
      B('قسنا الرقم نفسه مرتين: مرة بالذاكرة، ومرة بـ`docker kill` على حاوية سليمة.', 'We measured the same number twice: once by memory, once by `docker kill` on a sound container.')),
    Q(B('Pod في `CrashLoopBackOff`، وأصلحت المتغير الخاطئ في مكانه. لماذا قد لا يعود فوراً؟', 'A Pod is in `CrashLoopBackOff`, and you repaired the wrong variable outside it. Why may it not return at once?'),
      [B('ينتظر دوره: حتى خمس دقائق', 'It waits its turn: up to five minutes'), B('لأن الإصلاح يحتاج إعادة بناء العنقود', 'As the repair needs rebuilding the cluster'), B('لأن السجل ممتلئ', 'As the log is full'), B('يعود دائماً فوراً', 'It always returns at once')],
      B('الانتظار يتضاعف: 10، 20، 40 … 300. فلا تظن أن إصلاحك فشل قبل المحاولة التالية.', 'The wait doubles: 10, 20, 40 … 300. So do not think your repair failed before the next try.')),
    Q(B('ما أول شيء تراقبه من الطبقات الثلاث: العنقود، والـ Pods، وn8n؟', 'Which of the three layers do you watch first: the cluster, the Pods, or n8n?'),
      [B('n8n: ما يشعر به الزبون', 'n8n: what the customer feels'), B('العنقود: فكل شيء مبني فوق خوادمه', 'The cluster: all being built on its servers'), B('درجة حرارة الخوادم', 'The servers’ temperature'), B('عدد الأقسام', 'The parts’ count')],
      B('طلب تجريبي، وعمر أقدم عمل، والأخطاء. لوحة خضراء للعنقود لا تقول إن الطلبات تصل.', 'A trial request, the oldest job’s age, and the errors. A green cluster board not saying the requests arrive.')),
    Q(B('أين كان مفتاح التشفير الرئيسي في النسخة الافتراضية (الأسبوع 41)؟', 'Where was the master encryption key in the default instance (week 41)?'),
      [B('ملف بنص واضح بجانب القاعدة', 'A plain-text file beside the database'), B('في ذاكرة الخادم فقط، ولا يُكتب أبداً', 'In the server’s memory only, never written'), B('عند شركة n8n', 'At the n8n company'), B('داخل كل Workflow', 'Inside each workflow')],
      B('فنسخة المجلد كاملاً تحمل القفل والمفتاح. أخرجه: `N8N_ENCRYPTION_KEY_FILE`، أو Secret.', 'So a copy of the whole folder carries the lock and the key. Move it out: `N8N_ENCRYPTION_KEY_FILE`, or a Secret.')),
    Q(B('عقدة Code أو HTTP في n8n تطلب عنواناً يكتبه الزبون. ما الخطر على Kubernetes خاصة؟', 'A node in n8n requests an address the customer writes. What is the danger on Kubernetes in particular?'),
      [B('يصل إلى خدمات العنقود الداخلية', 'It reaches the cluster’s inner services'), B('يبطئ المحرر عند كل طلب يصل', 'It slows the editor at every request arriving'), B('يغيّر لون العقدة', 'It changes the node’s colour'), B('لا خطر', 'No danger')],
      B('من داخل العنقود كل الأسماء مفتوحة بلا سياسة. ففحص العنوان (الأسبوع 41) وNetworkPolicy معاً.', 'From inside the cluster all names are open without a policy. So checking the address (week 41) and a NetworkPolicy together.')),
    Q(B('العميل يطلب «احذف كل بياناتي»، والقاعدة حُذف منها. ما الذي بقي؟', 'The client asks “delete all my data”, the database having been deleted from. What is left?'),
      [B('النسخ الاحتياطية والمعالجون الآخرون', 'The backups and the other processors'), B('لا شيء: القاعدة هي المكان الوحيد', 'Nothing: the database is the only place'), B('أسماء العقد', 'The nodes’ names'), B('ملفات Kubernetes', 'Kubernetes’ files')],
      B('الأسبوع 42: النسخ تنتهي بمدتها المكتوبة، ومن أُرسلت إليهم البيانات يُبلَّغون.', 'Week 42: the copies end with their written period, whoever the data was sent to being told.')),
    Q(B('سجل كل Pod يُرسل إلى خدمة سجلات خارجية. أي قائمة يجب أن تتغير؟', 'Every Pod’s log is sent to an outside logging service. Which list must change?'),
      [B('قائمة المعالجين، ببلدها ومدتها', 'The processors’ list, with its country and period'), B('قائمة العقد المستثناة في إعدادات n8n', 'The excluded nodes’ list in n8n’s settings'), B('قائمة الإصدارات', 'The versions’ list'), B('لا قائمة', 'No list')],
      B('السجلات تحمل بيانات أشخاص في رسائل الخطأ. فالخدمة معالج: بورقة.', 'Logs carry people’s data in error messages. So the service is a processor: with a paper.')),
    Q(B('n8n أعاد التشغيل في Kubernetes خلال دقيقة. الجدول الذي فات موعده في تلك الدقيقة؟', 'n8n restarted in Kubernetes within a minute. The schedule whose time passed in that minute?'),
      [B('لا يُعوَّض، هنا كما في compose', 'It is not made up, here as in compose'), B('يعوّضه Kubernetes لأنه يحفظ الحالة المطلوبة', 'Kubernetes makes it up, as it keeps the desired state'), B('يعمل مرتين', 'It runs twice'), B('يتأجل يوماً', 'It is put off a day')],
      B('Kubernetes يعيد البرنامج، لا المواعيد. فصمّم الجدول على الحالة (الأسبوع 43).', 'Kubernetes brings back the program, not the times. So design the schedule on the state (week 43).')),
    Q(B('عندك Kubernetes بخمسة خوادم وقاعدة مُدارة. هل ما زلت تحتاج نسخاً احتياطية؟', 'You have Kubernetes with five servers and a managed database. Do you still need backups?'),
      [B('نعم: الحذف الخاطئ يصل إلى الجميع', 'Yes: a wrong delete reaches them all'), B('لا: خمسة خوادم تحمل خمس نسخ من البيانات', 'No: five servers carry five copies of the data'), B('لا: المزوّد لا يخطئ', 'No: the provider makes no mistakes'), B('للملفات فقط', 'For the files only')],
      B('التكرار يحمي من موت جهاز. والنسخ تحمي من خطأ بشري. وتُستعاد وتُعدّ.', 'Repeating protects from a machine dying. The copies protect from a human mistake. They are restored and counted.')),
    Q(B('ما الذي يجعل الوعد «نعود خلال ساعتين» مقبولاً في وثيقة العميل؟', 'What makes the promise “back within two hours” acceptable in the client’s document?'),
      [B('تمرين مؤرَّخ أخذ أقل من ذلك', 'A dated drill that took less than that'), B('أن المنافسين يكتبون الرقم نفسه في عروضهم', 'That competitors write the same number in their offers'), B('أن العنقود جديد', 'That the cluster is new'), B('أن المدير طلبه', 'That the manager asked for it')],
      B('كل وعد وبجانبه دليله وتاريخه. وما لم يُجرَّب يُكتب: «لم يُجرَّب بعد».', 'Each promise with its proof and date beside it. What was not tried is written: “not tried yet”.')),
    Q(B('في مراجعة المنصة: رئيسيان ورخصة multi-main موجودة، والباقي سليم. ما الرد؟', 'In the platform review: two mains with a multi-main licence, the rest being fine. What is the reply?'),
      [B('`sign`', '`sign`'), B('`stop`: لا يجوز رئيسيان في أي حالة', '`stop`: two mains are never allowed'), B('`fix`', '`fix`'), B('`review`', '`review`')],
      B('المانع هو الجمع بين اثنين و«بلا رخصة». والحقيقتان معاً تقرران.', 'The barrier is two together with “no licence”. The two facts deciding together.')),
    Q(B('في مراجعة المنصة: محرر مفتوح للإنترنت، وحقيقة `peakPct` لم تُكتب. ما الرد؟', 'In the platform review: an editor open to the internet, the fact `peakPct` not written. What is the reply?'),
      [B('`review` وفيه اسم الحقيقة', '`review`, holding the fact’s name'), B('`stop` وفيه المحرر المفتوح وحده', '`stop`, holding the open editor alone'), B('`fix`', '`fix`'), B('`sign`', '`sign`')],
      B('المراجعة الناقصة لا تصدر حكماً. وهذا اختيارنا: ويمكنك أن تذكر الموانع معها في نسختك.', 'A lacking review gives no ruling. This being our choice: you may name the barriers with it in your version.')),
    Q(B('لماذا يذكر رد `stop` عدد ما بقي للإصلاح؟', 'Why does the `stop` reply mention the count of what is left to repair?'),
      [B('حتى لا يُظن أن المانع آخر العمل', 'So the barrier is not thought to be the last work'), B('لأن الـ Switch يحتاج رقماً ليختار المخرج', 'As the Switch needs a number to choose the output'), B('للزينة', 'For decoration'), B('لأن العميل يدفع بالعدد', 'As the client pays by the count')],
      B('من يغلق المانع ويجد عشرة أشياء بعده يفقد ثقته بالمراجعة كلها.', 'Whoever closes the barrier, finding ten things after it, loses trust in the whole review.')),
    Q(B('أي عمود في قائمة المراجعة يمنع أن تصير الحقائق رأياً؟', 'Which column in the review’s list stops the facts from becoming an opinion?'),
      [B('الدليل: أمر أو صورة أو سطر', 'The proof: a command, an image, or a line'), B('درجة من عشرة يضعها كاتب المراجعة', 'A mark out of ten given by the review’s writer'), B('لون لكل قسم', 'A colour for each part'), B('اسم الأداة', 'The tool’s name')],
      B('«المحرر مغلق» جملة. ومخرج طلب من خارج الشبكة دليل. واكتب تاريخه: فالحقيقة تتغير.', '“The editor is closed” is a sentence. A request’s output from outside the network is a proof. Write its date: as the fact changes.')),
    Q(B('سلّمت المنصة بـ`sign` اليوم. متى تعيد المراجعة؟', 'You handed the platform over with `sign` today. When do you review again?'),
      [B('كل ربع سنة، وبعد كل تغيير كبير', 'Every quarter, and after every large change'), B('لا تُعاد: التوقيع يبقى صالحاً دائماً', 'Never: the signature stays valid always'), B('حين يشتكي الزبون', 'When the customer complains'), B('كل ساعة', 'Every hour')],
      B('مفتاح عمره 90 يوماً اليوم سليم، وغداً 91. والمنصة تتغير حتى إن لم تلمسها.', 'A key 90 days old is fine today, 91 tomorrow. The platform changes even when you do not touch it.')),
    Q(B('ما خيط هذا الشهر؟', 'What is this month’s thread?'),
      [B('كل وعد يحتاج دليلاً', 'Every promise needs a proof'), B('Kubernetes يحل كل مشكلات التشغيل', 'Kubernetes solves every operating problem'), B('الأمن عمل فريق آخر', 'Security is another team’s work'), B('لا خيط', 'No thread')],
      B('قائمة أبواب، وخريطة بيانات، واستعادة بعدد، وقياس للذروة. وما لم يُجرَّب قل إنه لم يُجرَّب.', 'A list of doors, a data map, a restore with a count, and a measuring of the peak. What was not tried, say it was not tried.'))
  ]
};
