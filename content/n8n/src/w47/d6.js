// n8n week 47, day 6 — the week's review, the project "the build gate", and the 42-question test.
// The project opens and forbids nothing by itself: an employee wants to run an automation, the facts are
// written by a person, and it says the circle, who builds, what is still to do, or the better way. The three
// circles, the conditions and the ninety days are OUR design; no standard is quoted. "Critical" here means
// money or people's data. It is not a security certificate and not legal advice. The facts about n8n's
// template library, its licence FAQ, its contributing guide and the plans that have team projects are the
// ones read on 2026-12-28 in n8n's own pages (see the days' notes): they may change.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { request } = $json.body;

// ---- a gate that cannot read the request opens for nobody ----
if (request === null || typeof request !== 'object' || Array.isArray(request)) throw new Error('Invalid input');

return { json: { request } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { request } = $json;

const yesNo = value => typeof value === 'boolean';
const missing = [];
const need = (name, fine) => { if (!fine) missing.push(name); };

need('today', /^\d{4}-\d{2}-\d{2}$/.test(request.today || '') && !Number.isNaN(Date.parse(request.today)));
for (const name of ['money', 'personalData', 'sendsOutside', 'usedByOthers', 'hasDoor', 'secretInFile']) need(name, yesNo(request[name]));
need('builder', ['new', 'independent', 'reviewer'].includes(request.builder));
// what is ready is a list of words; something nobody ticked is simply not ready
need('ready', Array.isArray(request.ready) && request.ready.length <= 50);

return { json: { request, missing } };`;
const CIRCLE = String.raw`const { request, missing } = $json;
if (missing.length > 0) return { json: $json };

// one question: what does it touch? Not who built it, and not how small it is (Wednesday)
let circle = 'personal';
if (request.sendsOutside || request.usedByOthers || request.hasDoor) circle = 'team';
if (request.money || request.personalData) circle = 'critical';

// who builds follows from the circle and from what the person has shown (Monday)
let who = 'you';
if (circle === 'team') who = request.builder === 'new' ? 'you and a colleague, together' : 'you, then a review';
if (circle === 'critical') who = 'the automation team, with you';

return { json: { ...$json, circle, who } };`;
const READY = String.raw`const { request, missing, circle } = $json;
if (missing.length > 0) return { json: $json };

const asked = ['an owner'];
if (circle !== 'personal') asked.push('a stand-in', 'an error workflow', 'tried with empty input', 'tried twice');
if (request.hasDoor) asked.push('the door asks who is calling');
if (circle === 'critical') asked.push('reviewed by somebody else', 'a way back that was tried');
if (request.personalData) asked.push('a line in the data map');

return { json: { ...$json, todo: asked.filter(item => !request.ready.includes(item)) } };`;
const DECIDE = String.raw`const { request, missing, todo } = $json;

// a secret in a file comes before everything: it is already out
let route = 'review';
if (request.secretInFile === true) route = 'stop';
else if (missing.length === 0) {
  if (typeof request.betterWay === 'string' && request.betterWay.trim() !== '') route = 'redirect';
  else route = todo.length > 0 ? 'prepare' : 'run';
}
return { json: { ...$json, route } };`;
const STOP = String.raw`// deleting the line is not enough: the file was copied already (week 41)
return { json: { status: 'stop', now: 'revoke the key at its provider, then clean the file', alert: true } };`;
const REDIRECT = String.raw`// not like this, like this: never a bare no
return { json: { status: 'redirect', use: $json.request.betterWay } };`;
const PREPARE = String.raw`const { circle, who, todo } = $json;
return { json: { status: 'prepare', circle, who, todo } };`;
const RUN = String.raw`// automations grow without changing a line: the circle is asked again in ninety days
const { request, circle, who } = $json;
const again = new Date(Date.parse(request.today) + 90 * 86400000).toISOString().slice(0, 10);
return { json: { status: 'run', circle, who, askAgain: again } };`;
const REVIEW = String.raw`// the fallback output: facts are missing. The person gets questions, not a refusal.
return { json: { status: 'review', ask: $json.missing } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Circle', code: CIRCLE },
  { name: 'Ready', code: READY },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('stop'), rule('redirect'), rule('prepare'), rule('run')],
    outs: [[{ name: 'Stop', code: STOP }], [{ name: 'Redirect', code: REDIRECT }], [{ name: 'Prepare', code: PREPARE }], [{ name: 'Run', code: RUN }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const TEAM = ['an owner', 'a stand-in', 'an error workflow', 'tried with empty input', 'tried twice'];
const DOOR = 'the door asks who is calling';
const HEAVY = ['reviewed by somebody else', 'a way back that was tried'];
const MAP = 'a line in the data map';
const MINE = { today: '2026-12-28', money: false, personalData: false, sendsOutside: false, usedByOthers: false, hasDoor: false, secretInFile: false, builder: 'new', ready: ['an owner'], betterWay: null };
const req = change => ({ request: Object.assign({}, MINE, change || {}) });
const FIRST = req({ usedByOthers: true, hasDoor: true, ready: ['an owner', 'an error workflow', 'tried with empty input'] });
const AGAIN = '2027-03-28';
const YOU = 'you';
const TOGETHER = 'you and a colleague, together';
const THEN = 'you, then a review';
const WITH = 'the automation team, with you';
const run = (circle, who) => ({ status: 'run', circle, who, askAgain: AGAIN });
const prepare = (circle, who, ...todo) => ({ status: 'prepare', circle, who, todo });
const review = (...ask) => ({ status: 'review', ask });
const HALT = { status: 'stop', now: 'revoke the key at its provider, then clean the file', alert: true };
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [req(), run('personal', YOU)],
  [FIRST, prepare('team', TOGETHER, 'a stand-in', 'tried twice', DOOR)],
  [req({ ready: [] }), prepare('personal', YOU, 'an owner')],
  [req({ sendsOutside: true, builder: 'independent', ready: TEAM }), run('team', THEN)],
  [req({ sendsOutside: true, builder: 'reviewer', ready: TEAM }), run('team', THEN)],
  [req({ usedByOthers: true, ready: TEAM }), run('team', TOGETHER)],
  [req({ hasDoor: true, builder: 'independent', ready: TEAM }), prepare('team', THEN, DOOR)],
  [req({ hasDoor: true, builder: 'independent', ready: TEAM.concat(DOOR) }), run('team', THEN)],
  [req({ money: true, builder: 'reviewer', ready: TEAM }), prepare('critical', WITH, ...HEAVY)],
  [req({ money: true, ready: TEAM.concat(HEAVY) }), run('critical', WITH)],
  [req({ personalData: true, ready: TEAM.concat(HEAVY) }), prepare('critical', WITH, MAP)],
  [req({ personalData: true, money: true, hasDoor: true, usedByOthers: true, ready: TEAM.concat(HEAVY, DOOR, MAP) }), run('critical', WITH)],
  [req({ personalData: true, ready: [] }), prepare('critical', WITH, ...TEAM, ...HEAVY, MAP)],
  [req({ secretInFile: true }), HALT],
  [req({ secretInFile: true, money: true, betterWay: 'use the shared alert part', ready: [] }), HALT],
  [{ request: { secretInFile: true } }, HALT],
  [req({ sendsOutside: true, betterWay: 'use the shared alert part' }), { status: 'redirect', use: 'use the shared alert part' }],
  [req({ betterWay: '  ' }), run('personal', YOU)],
  [req({ ready: ['an owner', 'a nice logo'] }), run('personal', YOU)],
  [req({ money: undefined, builder: 'expert' }), review('money', 'builder')],
  [req({ today: 'today', ready: 'everything' }), review('today', 'ready')],
  [req({ ready: Array(51).fill('an owner') }), review('ready')],
  [{ request: {} }, review('today', 'money', 'personalData', 'sendsOutside', 'usedByOthers', 'hasDoor', 'secretInFile', 'builder', 'ready')],
  [{ request: 'let me in' }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع العمل مع الناس، وتبني «بوابة البناء»: موظف يريد تشغيل أتمتة، فتقول له في ثانية: في أي دائرة هي، ومن يبنيها، وما الذي بقي. ثم تختبر نفسك. الأسبوع 48 يُفتح عند 70% أو أكثر.',
    'Review the week of working with people, and build “the build gate”: an employee wants to run an automation, being told in a second: which circle it is in, who builds it, and what is left. Then test yourself. Week 48 opens at 70% or more.'),
  review: [
    B('الأحد: صفحة معايير، ولكل سطر سبب، وما تفحصه آلة لا يناقشه أحد. والمراجعة أربعة أسئلة وثلاثة أنواع تعليق: يجب بسبب، واقتراح، وسؤال. وكبّر المبتدئ بالأسئلة وبعمل بحجمه. وسلّم نتيجة بحدودها ودرجتها، ولا تسترد العمل من أول خطأ.', 'Sunday: a page of standards, each line with a reason, nobody arguing over what a machine checks. The review is four questions and three kinds of remark: must with a reason, suggestion, and question. Grow the beginner by questions and work of their size. Hand over a result with its limits and level, not taking the work back at the first mistake.'),
    B('الاثنين: أربعة أسئلة تقول للموظف متى يبني وحده. والورشة على عملهم هم، وأيديهم على لوحة المفاتيح. ونسخة تدريب بلا شيء حقيقي، وبشروط الرخصة. والنجاح ما يعمل بعد شهر، لا تقييم اليوم. والدرجة الداخلية ليست شهادة معتمدة.', 'Monday: four questions telling the employee when to build alone. The workshop is on their own work, their hands on the keyboard. A training instance with nothing real, by the licence’s conditions. Success is what runs after a month, not the day’s rating. The inner level is no accredited certificate.'),
    B('الثلاثاء: الجزء يُستدعى والقالب يُنسخ. والتغيير الكاسر يُنشر بجانب القديم، لا فوقه. والاختبار الذي لا يُستغنى عنه: غريب، ونسخة نظيفة، وتعليماتك المكتوبة فقط. ومكتبة n8n تراجع كل قالب: واحد في كل مرة للجديد، وملاحظة من 100 إلى 300 كلمة، وعملك أنت.', 'Tuesday: the part is called, the template copied. The breaking change is published beside the old, not over it. The test not done without: a stranger, a clean instance, and your written instructions only. n8n’s library reviews each template: one at a time for the new, a note of 100 to 300 words, and your own work.'),
    B('الأربعاء: ثلاث دوائر بسؤال واحد: ماذا تلمس؟ والأتمتة تكبر بلا أن يتغير سطر، فالدائرة تُسأل كل ربع سنة. وبوابة تجيب في يوم، بثلاثة أجوبة: نعم، ونعم بعد هذه، وليس هكذا ولكن هكذا. وراقب الأتمتة لا الناس، وأخبرهم بما يُفحص.', 'Wednesday: three circles by one question: what does it touch? The automation grows without a line changing, so the circle is asked about each quarter. A gate answering in a day, with three answers: yes, yes after these, and not so but so. Watch the automation, not the people, telling them what is checked.'),
    B('الخميس: بلاغ جيد: حدث، وتوقعت، وخطوات من فارغ، وإصدار، وبلا أسرار. والثغرة تُبلَّغ في الخفاء. وجرّب قبل أن تجيب. واكتب شيئاً واحداً فعلته، ومعه ما لم ينفع، وبإذن. وإيقاع تفي به في أسوأ أشهرك.', 'Thursday: a good report: happened, expected, steps from empty, a version, no secrets. The hole is told of privately. Try before you answer. Write one thing you did, with what did not work, and with permission. A rhythm you keep in your worst months.'),
    B('خيط الأسبوع: أثرك صار ما يفعله غيرك. زميل يعمل بلا أن يسألك، وموظف بنى شيئاً لنفسه، وغريب فتح قالبك فعمل، وسائل لن يضيع مساءه. ولم نعدك في هذا الأسبوع بمتابعين ولا بعملاء: لا مصدر عندنا. وعدناك بأن تكون نافعاً، وهذا بيدك.', 'The week’s thread: your effect is now what others do. A colleague working without asking you, an employee who built a thing for themselves, a stranger who opened your template and it worked, and an asker whose evening is not lost. We promised you this week neither followers nor clients: having no source. We promised being useful, this being in your hand.')
  ],
  project: B('مشروع الأسبوع: «بوابة البناء». موظف في شركة العميل يريد تشغيل أتمتة، والبوابة تجيب: **في أي دائرة هي؟ ومن يبنيها؟ وما الذي بقي؟** **تنبيه:** البوابة لا تمنع أحداً ولا تفتح شيئاً: تقول، وإنسان يتكلم معه. وليست شهادة أمان. **Webhook** (POST، المسار `build-gate`) يستقبل `request`: `today`، وستة أجوبة true أو false: `money`، و`personalData`، و`sendsOutside`، و`usedByOthers`، و`hasDoor` (فيها Webhook؟)، و`secretInFile`. و`builder` (`new` أو `independent` أو `reviewer`)، و`ready`: قائمة ما تم (50 على الأكثر)، و`betterWay` (نص أو `null`). ثم: **Guard**، ومخرج الخطأ إلى **Invalid**. **Complete**: ما الذي ينقص؟ **Circle**: `personal` أو `team` أو `critical`، ومن يبني. **Ready**: ما المطلوب في هذه الدائرة ولم يتم؟ **Decide**: سر في ملف قبل كل شيء، ثم الطريق الأفضل، ثم ما بقي. **Switch** باسم **Route**: `stop` و`redirect` و`prepare` و`run`، ومخرجه الاحتياطي إلى **Review**. و`run` يحمل موعداً بعد 90 يوماً تُسأل فيه الدائرة ثانية: لأن الأتمتة تكبر. و90 رقم اخترناه.',
    'The week project: “The build gate”. An employee at the client’s company wants to run an automation, the gate answering: **which circle is it in? Who builds it? What is left?** **Mind:** the gate forbids nobody and opens nothing: it says, a person talking with them. It is no safety certificate. A **Webhook** (POST, path `build-gate`) receives `request`: `today`, six answers true or false: `money`, `personalData`, `sendsOutside`, `usedByOthers`, `hasDoor` (does it have a Webhook?), and `secretInFile`. And `builder` (`new`, `independent` or `reviewer`), `ready`: a list of what was done (50 at most), and `betterWay` (a text or `null`). Then: **Guard**, its error output going to **Invalid**. **Complete**: what is lacking? **Circle**: `personal`, `team` or `critical`, and who builds. **Ready**: what is asked in this circle and not done? **Decide**: a secret in a file before all, then the better way, then what is left. A **Switch** named **Route**: `stop`, `redirect`, `prepare` and `run`, its fallback output going to **Review**. `run` carries a date after 90 days at which the circle is asked about again: as automations grow. 90 is a number we chose.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الخمس والعشرين.', 'The “Check every case” button below passes all twenty-five cases.'),
    B('تذكير شخصي له صاحب: `run` في دائرة `personal`، و`askAgain` يساوي `2027-03-28`.', 'A personal reminder with an owner: `run` in the `personal` circle, `askAgain` equal to `2027-03-28`.'),
    B('مال أو بيانات أشخاص: `critical` مهما كان الباني، ويبنيها فريق الأتمتة معه.', 'Money or people’s data: `critical` whoever the builder is, the automation team building it with them.'),
    B('فيها Webhook: يُطلب أن يسأل الباب من يستدعيه، ولو كانت الدائرة `team`.', 'It has a Webhook: the door is asked to ask who is calling, even in the `team` circle.'),
    B('سر في ملف: `stop` قبل كل شيء، حتى لو نقصت كل الحقائق الأخرى.', 'A secret in a file: `stop` before all, even when every other fact is lacking.'),
    B('طريق أفضل مكتوب: `redirect` ومعه ماذا يستعمل. ونص فارغ ليس طريقاً.', 'A better way is written: `redirect` with what to use. An empty text is no way.'),
    B('حقيقة ناقصة: `review` بأسماء ما ينقص، لا رفض.', 'A lacking fact: `review` with the names of what lacks, no refusal.'),
    B('في مجلد `w47`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/build-gate.cases.json`، و`STANDARDS.md` و`LEADING.md` و`TEACHING.md` و`TEMPLATE.md` و`GOVERNANCE.md` و`NAME.md`، بلا أسماء أشخاص حقيقيين، وكله في Git بوسم.', 'In the folder `w47`: the workflow exported and clean, its cases in `tests/build-gate.cases.json`, `STANDARDS.md`, `LEADING.md`, `TEACHING.md`, `TEMPLATE.md`, `GOVERNANCE.md` and `NAME.md`, with no real people’s names, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (زملاء يعتمدون عليها، وفيها Webhook، وبانيها جديد)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/build-gate -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: ثلاثة أشياء، ومعه زميل\n{"status":"prepare","circle":"team","who":"you and a colleague, together","todo":["a stand-in","tried twice","the door asks who is calling"]}\n\n# ثم أضف الثلاثة إلى "ready" وأرسل ثانية\n{"status":"run","circle":"team","who":"you and a colleague, together","askAgain":"2027-03-28"}',
    '# the file body.json (colleagues depend on it, it has a webhook, and its builder is new)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/build-gate -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: three things, and a colleague beside them\n{"status":"prepare","circle":"team","who":"you and a colleague, together","todo":["a stand-in","tried twice","the door asks who is calling"]}\n\n# then add the three to "ready" and send again\n{"status":"run","circle":"team","who":"you and a colleague, together","askAgain":"2027-03-28"}'),
  pitfalls: [
    B('الدائرة تُحسب من عدد العقد أو من الباني: فخبير يرسل الرواتب من الدائرة الشخصية.', 'The circle is computed from the nodes’ count or the builder: so an expert sends the salaries from the personal circle.'),
    B('السر يُفحص بعد النقص: فينتظر المفتاح المكشوف حتى يملأ أحد النموذج.', 'The secret is checked after what lacks: so the exposed key waits until somebody fills the form.'),
    B('الرد «مرفوض» بلا طريق: ومن سمعها مرة لا يسأل ثانية.', 'The reply is “refused” with no way: whoever heard it once does not ask again.'),
    B('`ready` يملؤها من يريد التشغيل من ذاكرته: اطلب الدليل: تنفيذ فارغ، وتنفيذان متتاليان.', '`ready` is filled from memory by whoever wants to run: ask for the proof: an empty execution, and two in a row.'),
    B('`askAgain` يُكتب ولا يراه أحد: اربطه بالتقويم أو بالرسالة الأسبوعية.', '`askAgain` is written with nobody seeing it: tie it to the calendar or the weekly message.'),
    B('البوابة نفسها بلا صاحب ولا بديل: يوم يغيب من بناها يقف الجميع.', 'The gate itself has neither owner nor stand-in: the day its builder is away all stand still.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `build-gate`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: أربع عقد **Code** متتابعة: `Complete`، ثم `Circle`، ثم `Ready`، ثم `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `stop`، يساوي `redirect`، يساوي `prepare`، يساوي `run`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Stop`، **Code** `Redirect`، **Code** `Prepare`، **Code** `Run`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `build-gate`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: four **Code** nodes in a row: `Complete`, then `Circle`, then `Ready`, then `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `stop`, equals `redirect`, equals `prepare`, equals `run`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Stop`, a **Code** node `Redirect`, a **Code** node `Prepare`, a **Code** node `Run`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nCircle (Code; after Complete):\n\n' + CIRCLE + '\n\n\nReady (Code; after Circle):\n\n' + READY + '\n\n\nDecide (Code; after Ready):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals stop · equals redirect · equals prepare · equals run; Options → Fallback Output = Extra Output\n\n\nStop (Code; output 1):\n\n' + STOP + '\n\n\nRedirect (Code; output 2):\n\n' + REDIRECT + '\n\n\nPrepare (Code; output 3):\n\n' + PREPARE + '\n\n\nRun (Code; output 4):\n\n' + RUN + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w47proj', path: 'build-gate', t: B('بوابة البناء', 'The build gate'), sol: SOL, cases: CASES },
  test: [
    T(B('كم سؤالاً يسأل المراجع بالترتيب، كما اتفقنا؟ (رقم)', 'How many questions does the reviewer ask in order, as we agreed? (A number.)'),
      ['4', 'four'], B('أربعة: يفعل المطلوب؟ وآمن؟ وماذا حين يفشل؟ وهل يفهمه غيري بعد سنة؟', 'Four: does it do what is asked? Is it safe? What when it fails? Will another understand it after a year?')),
    T(B('الجلسة فيها 60 دقيقة عمل باليد، وزيارتان لكل واحد بخمس دقائق. كم شخصاً على الأكثر؟ (رقم)', 'A session has 60 minutes of hands-on work, two visits each of five minutes. How many people at most? (A number.)'),
      ['6', 'six'], B('60 على 10. وأكثر من ذلك محاضرة، لا ورشة.', '60 over 10. More than that being a lecture, no workshop.')),
    T(B('اكتب الوسم الذي يقول إن النسخة جاءت من القالب `orders-confirm` بالإصدار 3.', 'Type the tag saying the copy came from the template `orders-confirm` at version 3.'),
      ['from:orders-confirm@3'], B('`from:orders-confirm@3`: فإصلاح القالب لا يصل إلى النسخ، وبهذا تجدها.', '`from:orders-confirm@3`: as repairing the template does not reach the copies, this finding them.'), { cs: 1 }),
    T(B('اكتب بالإنجليزية اسم الدائرة لأتمتة فيها Webhook ولا مال ولا بيانات أشخاص.', 'Type the circle’s name for an automation with a Webhook, with neither money nor people’s data.'),
      ['team', 'the team circle', 'team circle'], B('team: باب مفتوح للخارج يحتاج مراجعة، وأن يسأل من يستدعيه «من أنت؟».', 'Team: a door to the outside needs a review, asking whoever calls it “who are you?”.')),
    T(B('من أي عدد عقد تطلب إرشادات n8n ملاحظات تجمع الأقسام في القالب، كما قرأنا؟ (رقم)', 'From how many nodes do n8n’s guidelines ask for section notes in a template, as we read? (A number.)'),
      ['4', 'four'], B('أربع فأكثر، وكل ملاحظة أقل من 50 كلمة. ومعها نظرة عامة من 100 إلى 300.', 'Four or more, each note under 50 words. With an overview of 100 to 300.')),
    T(B('في بوابة البناء: كل شيء تم، ولا سر، ولا طريق أفضل. اكتب قيمة `status`.', 'In the build gate: all is done, with no secret and no better way. Type the `status` value.'),
      ['run'], B('`run`، ومعه `askAgain` بعد 90 يوماً: لأنها ستكبر.', '`run`, with `askAgain` after 90 days: as it will grow.'), { cs: 1 }),
    T(B('مقالك يقول «وفّرنا 80%». اكتب بالإنجليزية (كلمة واحدة) ما الذي يجب أن يكون بجانب الرقم: كيف … ؟', 'Your article says “we saved 80%”. Type (one word) what must stand beside the number: how was it … ?'),
      ['measured', 'measured?'], B('measured: قبل، وبعد، وبأي طريقة، وعلى كم حالة.', 'Measured: before, after, in which way, and on how many cases.')),
    O(B('رتّب ما تفحصه بوابة البناء.', 'Put what the build gate checks in order.'),
      [B('هل في الملف سر؟', 'Is there a secret in the file?'), B('هل كل الحقائق مكتوبة؟', 'Are all the facts written?'), B('هل يوجد طريق أفضل؟', 'Is there a better way?'), B('ما الذي بقي في هذه الدائرة؟', 'What is left in this circle?'), B('شغّل، وعد بعد 90 يوماً', 'Run, and come back in 90 days')],
      B('السر أولاً لأنه خرج من قبل: لا ينتظر نموذجاً كاملاً.', 'The secret first as it is already out: not waiting for a whole form.')),
    O(B('رتّب ما تفعله مع سؤال في المنتدى.', 'Put what you do with a question in the forum in order.'),
      [B('أفهم: أسأل عما ينقص', 'Understand: ask about what lacks'), B('أجرب على إصدار اليوم', 'Try on today’s version'), B('أكتب الحل ولماذا يعمل', 'Write the solution and why it works'), B('أعطي مثالاً يُنسخ بلا مفاتيح', 'Give an example to copy, without keys'), B('إن تكرر ثلاث مرات: أكتب مقالاً', 'When it repeats three times: write an article')],
      B('والتجربة قبل الكتابة: الذاكرة قد تكون من إصدار قديم.', 'The trying before the writing: memory may be from an old version.')),
    O(B('رتّب عمر قالب جيد.', 'Put a good template’s life in order.'),
      [B('مشروع نجح وهدأ', 'A project that succeeded and calmed'), B('إذن العميل إن لزم، وتنظيف', 'The client’s permission when needed, and cleaning'), B('تجربة عند غريب في نسخة نظيفة', 'A trial at a stranger’s on a clean instance'), B('خمسة أسطر وصاحب في المكتبة', 'Five lines and an owner in the library'), B('مراجعة كل ربع سنة: يبقى أم يُحذف؟', 'A review each quarter: keep or remove?')],
      B('ومن بدأ من الخيال صنع القالب الأربعين الذي لا يثق به أحد.', 'Whoever began from imagination made the fortieth template nobody trusts.')),
    Q(B('معيار يقول: «عنوان العقدة بالأزرق». لا أحد يذكر لماذا. ما مصيره؟', 'A standard says: “the node’s title in blue”. Nobody remembers why. What is its fate?'),
      [B('يُحذف إن لم نجد سببه', 'Removed when we do not find its reason'), B('يبقى احتراماً لمن كتبه قبلنا بسنوات', 'It stays, out of respect for who wrote it years ago'), B('يُكتب بالأحمر', 'It is written in red'), B('يصير فحصاً آلياً', 'It becomes an automatic check')],
      B('الذوق ليس معياراً. وكل سطر زائد يأخذ من انتباه الأسطر المهمة.', 'Taste is no standard. Each extra line takes from the important lines’ attention.')),
    Q(B('مراجعة طلبها زميل قبل ثلاثة أيام ولم ترد. ما الذي حدث فعلاً؟', 'A colleague asked for a review three days ago and you did not reply. What truly happened?'),
      [B('توقف عمل إنسان ثلاثة أيام', 'A person’s work stopped for three days'), B('لا شيء، فالجودة تحتاج وقتاً طويلاً دائماً', 'Nothing, quality always needing a long time'), B('تعلّم الصبر', 'They learnt patience'), B('زادت الجودة', 'Quality rose')],
      B('نقترح يوم عمل واحداً. وإن كان العمل كبيراً على يوم، فاطلب أن يُقسم.', 'We suggest one working day. When the work is too large for a day, ask for it to be divided.')),
    Q(B('كتبت تعليقاً نوعه «يجب»، بلا سبب. ماذا يقول كود يوم الأحد؟', 'You wrote a remark of the kind “must”, with no reason. What does Sunday’s code say?'),
      [B('أعد كتابة المراجعة', 'Rewrite the review'), B('التعليق صحيح ما دام المراجع أقدم', 'The remark is right as long as the reviewer is senior'), B('وافق على العمل', 'Approve the work'), B('احذف العمل', 'Delete the work')],
      B('«يجب» يوقف عمل إنسان، فهو مدين له بسبب. والأقدمية ليست سبباً.', 'A “must” stops a person’s work, so it owes them a reason. Seniority being no reason.')),
    Q(B('كلاكما ظن أن الآخر هو من يقرر، فتأخر العمل أسبوعاً. ما الذي نقص عند التسليم؟', 'Each of you thought the other decides, the work slipping a week. What was lacking at the handover?'),
      [B('درجة التفويض، بصوت عالٍ', 'The level of handing over, said aloud'), B('قائمة أطول من الخطوات لكل يوم عمل', 'A longer list of steps for each working day'), B('اجتماع يومي', 'A daily meeting'), B('مدير ثالث', 'A third manager')],
      B('«قرر وأخبرني قبل أن تنفّذ» جملة واحدة كانت تكفي.', '“Decide, tell me before you do it” being one sentence that was enough.')),
    Q(B('مبتدئ يعمل وحده في التقارير بثقة، وسيبدأ عملاً في الدفع. أي درجة تعطيه هناك؟', 'A beginner works alone on reports with confidence, and will begin work on payment. Which level do you give there?'),
      [B('درجة أدنى: للمهمة لا للشخص', 'A lower one: for the task, not the person'), B('الدرجة نفسها حتى لا يشعر بأننا لا نثق به', 'The same, so they do not feel we distrust them'), B('أعلى درجة', 'The highest'), B('لا يعمل فيه أبداً', 'They never work on it')],
      B('وقل السبب: «في الدفع خطأ واحد يكلّف مالاً، فاقترح وأنا أقرر، ونرفعها بعد شهر».', 'Say the reason: “in payment one mistake costs money, so suggest and I decide, raising it after a month”.')),
    Q(B('اكتشفت أن موظفين يبنون أتمتة في أداة لا تعرفها الشركة. ما أول سؤال؟', 'You found employees building automation in a tool the company does not know. What is the first question?'),
      [B('ما الذي منعهم من البناء عندنا؟', 'What stopped them from building with us?'), B('من بدأ هذا، وكيف نعاقبه حتى لا يتكرر؟', 'Who began this, and how do we punish it from repeating?'), B('كم سعر الأداة؟', 'What does the tool cost?'), B('لا سؤال: نغلقها', 'None: we close it')],
      B('بوابة بطيئة أو منع. ثم انظر معهم: هل فيها بيانات أشخاص؟ وانقلها إلى مكان آمن.', 'A slow gate or a ban. Then look with them: does it hold people’s data? Move it to a safe place.')),
    Q(B('ورشة على مثال «أرسل نشرة الطقس». ما الذي ينقصها؟', 'A workshop on the example “send the weather bulletin”. What does it lack?'),
      [B('شيء يخص عمل كل مشارك', 'A thing from each participant’s own work'), B('أمثلة عامة أكثر حتى يختار كل واحد', 'More general examples, so each may choose'), B('شرائح أجمل', 'Nicer slides'), B('شهادة', 'A certificate')],
      B('ما لا يستعملونه غداً ينسونه. اسأل قبلها بأسبوع: ما الذي تكرهه كل يوم؟', 'What they do not use tomorrow they forget. Ask a week before: what do you hate each day?')),
    Q(B('تمرين الورشة على نسخة الإنتاج «لأن الاعتمادات جاهزة». ما الخطر؟', 'The workshop’s exercise is on the production instance “as the credentials are ready”. What is the danger?'),
      [B('أول تجربة تصل إلى زبائن حقيقيين', 'The first trial reaches real customers'), B('تبطؤ بسيط في المحرر أثناء ساعات الورشة', 'A slight slowness in the editor during the workshop'), B('ألوان مختلفة', 'Different colours'), B('لا خطر', 'No danger')],
      B('نسخة تدريب بقاعدتها واعتمادات تجريبية. وتزيل الدخول بعدها.', 'A training instance with its own database and trial credentials. The access being removed after it.')),
    Q(B('موظفو عميلك يريدون البناء كل يوم على نسخة تستضيفها أنت. ما الذي تقوله لهم؟', 'Your client’s employees want to build each day on an instance you host. What do you tell them?'),
      [B('على نسخة شركتكم، ونساعدكم فيها', 'On your company’s instance, with our help'), B('تفضلوا، فالتدريب انتهى وأنتم جاهزون الآن', 'Go ahead, the training being over and you ready'), B('ممنوع أن تبنوا أبداً', 'You may never build'), B('ادفعوا ضعف السعر', 'Pay double the price')],
      B('استضافتك لنسخة يبني عليها العميل تحتاج اتفاقاً مع n8n (الأسبوع 45). وعلى نسختهم: عملهم الداخلي.', 'Your hosting an instance the client builds on needs an agreement with n8n (week 45). On theirs: their inner work.')),
    Q(B('كتبت على الشهادة «خبير n8n معتمد» لمن حضر ثلاث ساعات. ما المشكلة؟', 'You wrote “certified n8n expert” on the certificate of those attending three hours. What is the problem?'),
      [B('لم يعتمدهم أحد: كذبة تؤذيهم', 'Nobody certified them: a lie that hurts them'), B('الخط صغير ولا يُقرأ من بعيد', 'The type is small, not read from afar'), B('ينقصها ختم', 'It lacks a stamp'), B('لا مشكلة: تشجيع', 'None: encouragement')],
      B('اكتب ما حدث: «بنى أتمتة كذا وتعمل منذ شهر». هذه تنفعهم في مقابلة.', 'Write what happened: “built such an automation, running for a month”. This being of use in an interview.')),
    Q(B('جزء مشترك يحتاج مدخلاً إلزامياً جديداً. كيف تنشره؟', 'A shared part needs a new required input. How do you publish it?'),
      [B('جزءاً جديداً بجانب القديم', 'As a new part beside the old'), B('فوق القديم مساء الخميس حين يقل الاستعمال', 'Over the old on Thursday evening when use is low'), B('أحذف القديم ثم أخبرهم', 'I delete the old, then tell them'), B('أتركه سراً', 'I keep it secret')],
      B('أو اجعله اختيارياً بقيمة افتراضية: فيصير آمناً ولا ينتقل أحد.', 'Or make it optional with a default: so it becomes safe, nobody moving.')),
    Q(B('ما الذي يعطيك إصلاحاً يصل إلى أربعة عشر Workflow دفعة واحدة؟', 'What gives you a repair reaching fourteen workflows at once?'),
      [B('جزء مشترك يُستدعى', 'A shared part that is called'), B('قالب ممتاز نُسخ منه الأربعة عشر كلهم', 'An excellent template all fourteen were copied from'), B('ملاحظة في كل واحد', 'A note in each'), B('مجلد مشترك', 'A shared folder')],
      B('وهذا خطره أيضاً: خطأ واحد يصل إلى الأربعة عشر. فاختبارات العقد عليه هو.', 'This being its danger too: one mistake reaching the fourteen. So the contract’s tests are on it.')),
    Q(B('استوردت قالبك في نسخة نظيفة فتوقفت عند خطوة لم تكتبها. ماذا تعلمت؟', 'You imported your template into a clean instance, stopping at a step you did not write. What did you learn?'),
      [B('كانت في رأسي فقط: أكتبها', 'It was in my head only: I write it'), B('النسخة النظيفة ناقصة ويجب إصلاحها', 'The clean instance is lacking and must be repaired'), B('القالب لا يصلح أبداً', 'The template is never fit'), B('المستورد قليل الخبرة', 'The importer has little experience')],
      B('هذا بالضبط ما صُمم الاختبار ليجده، قبل أن يجده غريب في منتصف الليل.', 'This is exactly what the test was designed to find, before a stranger finds it at midnight.')),
    Q(B('كم قالباً يستطيع صانع جديد أن يرسل إلى مكتبة n8n في وقت واحد، كما قرأنا؟', 'How many templates can a new creator send to n8n’s library at one time, as we read?'),
      [B('واحد، ثم ينتظر الجواب', 'One, then waits for the answer'), B('أربعة، ثم عشرة بعد أول موافقة عليه', 'Four, then ten after the first approval'), B('بلا حد', 'With no limit'), B('لا شيء: للموظفين فقط', 'None: for employees only')],
      B('وبعد ثلاث موافقات: حتى أربعة معاً، وقوالب مدفوعة. والشروط قد تتغير.', 'After three approvals: up to four together, and paid templates. The conditions may change.')),
    Q(B('سكربت التنظيف حذف الاعتمادات. أي شيء آخر في الملف قد يدل على عميل؟', 'The cleaning script removed the credentials. What else in the file may point to a client?'),
      [B('بيانات مثبّتة ورقم جدول داخل عقدة', 'Pinned data and a sheet’s id inside a node'), B('عدد العقد وترتيبها على اللوحة', 'The nodes’ count and their order on the canvas'), B('ألوان الملاحظات', 'The notes’ colours'), B('لا شيء آخر', 'Nothing else')],
      B('ومعها أرقام محادثات، وبريد، وروابط Webhook. ثم اقرأ بعينك: السكربت لا يعرف كل شيء.', 'With them chat ids, mail, and Webhook links. Then read with your eyes: the script not knowing all.')),
    Q(B('«تذكيري الصباحي» صار تسعة زملاء ينتظرونه، ولم يتغير فيه سطر. ماذا تغيّر؟', '“My morning reminder” is now awaited by nine colleagues, not a line having changed. What changed?'),
      [B('دائرته: صار للفريق', 'Its circle: it is the team’s now'), B('لا شيء، ما دام الكود كما هو تماماً', 'Nothing, as long as the code is exactly the same'), B('اسمه', 'Its name'), B('سرعته', 'Its speed')],
      B('يحتاج الآن بديلاً، وتنبيهاً، وتجربة. ولهذا تُسأل الدائرة كل ربع سنة.', 'It now needs a stand-in, an alert, and a trial. This is why the circle is asked about each quarter.')),
    Q(B('أي «لا» لا تصنع أداة سرية؟', 'Which “no” does not make a secret tool?'),
      [B('«ليس هكذا، ولكن استعمل هذا»', '“Not so, but use this”'), B('«لا، والسياسة واضحة في الدليل المرفق»', '“No, the policy being clear in the attached guide”'), B('«لا»', '“No”'), B('الصمت أسبوعين', 'Two weeks of silence')],
      B('الشخص عنده عمل يجب أن يتم اليوم. أعطه طريقاً، وإلا وجد واحداً.', 'The person has work to finish today. Give them a way, or they will find one.')),
    Q(B('استثناء بلا تاريخ نهاية. ماذا يصير؟', 'An exception with no end date. What does it become?'),
      [B('القاعدة الجديدة', 'The new rule'), B('ينتهي وحده بعد نهاية السنة المالية', 'It ends by itself after the financial year'), B('وثيقة تاريخية', 'A historical document'), B('درساً في الورشة القادمة', 'A lesson in the next workshop')],
      B('الباب الذي فُتح «للمعرض» ما زال مفتوحاً بعد ستة أسابيع. اسم، وتاريخ، ونظرة يوم ينتهي.', 'The door opened “for the fair” is still open six weeks later. A name, a date, and a look on the day it ends.')),
    Q(B('ما الذي لا يقرؤه الفحص الليلي؟', 'What does the nightly check not read?'),
      [B('محتوى التنفيذات وساعات عمل الناس', 'The executions’ content and people’s working hours'), B('أسماء العقد والوسوم في ملفات التصدير', 'The nodes’ names and tags in the export files'), B('إعداد الـ Webhook', 'The Webhook’s setting'), B('من صاحب الأتمتة', 'Who owns the automation')],
      B('نراقب الأتمتة لا الناس. وما يجوز في متابعة الموظفين يختلف بين البلدان: اسأل.', 'We watch the automation, not the people. What is allowed in following employees differs between countries: ask.')),
    Q(B('شركة على نسخة Community تريد فصل العمل الحرج. ما الحل الذي ذكرناه؟', 'A company on the Community edition wants to separate the critical work. Which answer did we mention?'),
      [B('نسختان، والحرجة لفريقها فقط', 'Two instances, the critical for its team only'), B('مشاريع بأدوار، فهي متاحة في كل النسخ', 'Projects with roles, being available in all editions'), B('كلمة سر على كل Workflow', 'A password on each workflow'), B('لا حل', 'There is none')],
      B('المشاريع الجماعية في الخطط المدفوعة كما قرأنا. ولا يفصل المشروع الخادم ولا القاعدة.', 'Team projects are in the paid plans as we read. A project separating neither the server nor the database.')),
    Q(B('«n8n خرب بعد التحديث!» ما أول شيء تطلبه من كاتبها؟', '“n8n broke after the update!” What is the first thing you ask its writer?'),
      [B('ماذا حدث، وماذا توقعت، وأي إصدار؟', 'What happened, what did you expect, which version?'), B('أن يهدأ ويعيد كتابة الرسالة بأدب أكثر', 'To calm down, rewriting the message more politely'), B('كلمة سر نسخته', 'Their instance’s password'), B('أن ينتظر الإصدار القادم', 'To wait for the next version')],
      B('سؤال واحد واضح ينقله من الغضب إلى الخطوات. ولا تطلب سراً أبداً.', 'One clear question moves them from anger to steps. Never ask for a secret.')),
    Q(B('وجدت خطأ في n8n وتستطيع إصلاحه بنفسك. ما الذي يطلبونه أولاً، كما قرأنا؟', 'You found an error in n8n and can repair it yourself. What do they ask for first, as we read?'),
      [B('بلاغاً موجوداً عن الخطأ', 'An existing report of the error'), B('إصلاحاً كبيراً يشمل كل ما لم يعجبك', 'A large repair covering all you disliked'), B('رسالة خاصة إلى المدير', 'A private message to the manager'), B('مبلغاً رمزياً', 'A token sum')],
      B('ثم اختبار يفشل بدون إصلاحك وينجح معه. والثغرة الأمنية وحدها تُبلَّغ في الخفاء.', 'Then a test failing without your repair and passing with it. Only a security hole is told of privately.')),
    Q(B('أثناء تصغير الخطأ اختفى. ماذا يعني ذلك في الأغلب؟', 'While shrinking the error it vanished. What does this mostly mean?'),
      [B('كان في شيء حذفته أنت: وجدته', 'It was in a thing you removed: you found it'), B('الخطأ عشوائي ولا يمكن فهمه أبداً', 'The error is random and can never be understood'), B('n8n أصلح نفسه', 'n8n repaired itself'), B('الجهاز بطيء', 'The machine is slow')],
      B('أعد آخر ما حذفته: إن عاد الخطأ، فهذا سببه. ولم تحتج إلى أحد.', 'Put back the last thing you removed: when the error returns, this is its cause. You needed nobody.')),
    Q(B('أي عنوان يقرؤه من يعاني الآن؟', 'Which title is read by whoever suffers now?'),
      [B('«كيف منعنا تكرار الطلب حين يعيد المزوّد الإرسال»', '“How we stopped repeated orders when the provider resends”'), B('«الأتمتة في عصر الذكاء الاصطناعي: رؤية شاملة للمستقبل»', '“Automation in the age of AI: a wide vision of the future”'), B('«أفكار»', '“Ideas”'), B('«الجزء الأول»', '“Part one”')],
      B('شيء واحد، ومشكلة واحدة، ويعرف القارئ ماذا سيأخذ.', 'One thing, one problem, the reader knowing what they will take.')),
    Q(B('مقالك عن مشروع لم يذكر أي شيء فشل. ما الذي ينقص القارئ؟', 'Your article on a project mentions nothing that failed. What does the reader lack?'),
      [B('الطرق التي سيجربها ويقع فيها', 'The roads they will try and fall into'), B('ثقة أكبر بنا كفريق لا يخطئ أبداً', 'More trust in us as a team never wrong'), B('صور أكثر', 'More images'), B('اسم الشركة وشعارها', 'The company’s name and logo')],
      B('«جربنا إعادة كل ثانية، فزاد الأمر سوءاً»: هذه الجملة توفر عليه أسبوعاً.', '“We tried again each second, and it got worse”: this sentence saves them a week.')),
    Q(B('نشرت كل يوم أسبوعين ثم توقفت سبعة أشهر. ما الدرس؟', 'You published daily for two weeks, then stopped for seven months. What is the lesson?'),
      [B('اخترت إيقاع أفضل شهر لا أسوئه', 'I chose the best month’s rhythm, not the worst’s'), B('كان يجب أن أنشر مرتين كل يوم من البداية', 'I should have published twice a day from the start'), B('النشر لا ينفع أحداً', 'Publishing is of use to nobody'), B('أحذف الحساب', 'I delete the account')],
      B('ساعة في الأسبوع تعود. وابدأ من جديد بلا اعتذار: «كنت مشغولاً، وهذا ما تعلمته».', 'An hour a week returns. Begin again with no apology: “I was busy, and this is what I learnt”.')),
    Q(B('في بوابة البناء: مراجِع خبير يريد وحده أتمتة تدفع للموردين. من يبنيها؟', 'In the build gate: an expert reviewer wants alone an automation paying suppliers. Who builds it?'),
      [B('فريق الأتمتة، وهو معهم', 'The automation team, with them there'), B('هو وحده، فقد أثبت أنه يستحق الثقة', 'They alone, having proved they deserve the trust'), B('لا أحد', 'Nobody'), B('أي زميل', 'Any colleague')],
      B('الدائرة من ما تلمسه، لا من الباني. والخبير أول من يطلب عيناً ثانية على المال.', 'The circle comes from what it touches, not the builder. The expert being the first to ask for a second eye on money.')),
    Q(B('في بوابة البناء: سر في الملف، وبقية الحقائق لم تُكتب. ما الرد؟', 'In the build gate: a secret in the file, the rest of the facts not written. What is the reply?'),
      [B('`stop`: ألغِ المفتاح الآن', '`stop`: revoke the key now'), B('`review` حتى يكتمل النموذج أولاً ثم نرى', '`review` until the form is complete, then we see'), B('`run`', '`run`'), B('`redirect`', '`redirect`')],
      B('خرج من قبل. وكل ساعة انتظار ساعة يستعمله فيها أحد.', 'It is already out. Each hour of waiting being an hour somebody uses it.')),
    Q(B('لماذا يحمل رد `run` تاريخاً بعد 90 يوماً؟', 'Why does the `run` reply carry a date 90 days later?'),
      [B('لأن الأتمتة تكبر بلا أن تتغير', 'As automations grow without changing'), B('لأن الاعتمادات في n8n تنتهي كل 90 يوماً', 'As credentials in n8n end every 90 days'), B('لتُحذف يومها', 'For it to be deleted that day'), B('للزينة', 'For decoration')],
      B('السؤال نفسه يُسأل ثانية: ماذا تلمس الآن، ومن ينتظرها؟ و90 رقم اخترناه.', 'The same question is asked again: what does it touch now, and who waits for it? 90 being a number we chose.')),
    Q(B('كم متابعاً وعدناك به في نهاية هذا الأسبوع؟', 'How many followers did we promise you at this week’s end?'),
      [B('لا شيء: لا مصدر عندنا لذلك', 'None: we have no source for that'), B('ألفاً، إن التزمت بالإيقاع لسنة كاملة', 'A thousand, should you keep the rhythm for a whole year'), B('عشرة عملاء', 'Ten clients'), B('مئة في الشهر', 'A hundred a month')],
      B('وعدناك بأن تكون نافعاً لمن يقرأ. وهذا وحده بيدك.', 'We promised your being useful to whoever reads. This alone being in your hand.')),
    Q(B('متى تعرف أن الفريق لم يعد يحتاج إجابتك؟', 'When do you know the team no longer needs your answer?'),
      [B('حين يجيب زميل زميله قبلك', 'When a colleague answers another before you'), B('حين يتوقف الجميع عن السؤال فجأة وبلا سبب', 'When all suddenly stop asking with no cause'), B('حين تكتب مئة صفحة', 'When you write a hundred pages'), B('لا يحدث ذلك أبداً', 'It never happens')],
      B('والصمت المفاجئ علامة أخرى: ربما خافوا أو توقفوا. اسأل.', 'Sudden silence being another sign: they may have feared or stopped. Ask.')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('أثرك صار ما يفعله غيرك', 'Your effect is now what others do'), B('القائد من يبني أكثر من الجميع بنفسه', 'The leader builds more than all by themselves'), B('الشهرة أولاً', 'Fame first'), B('القواعد تكفي وحدها', 'Rules are enough alone')],
      B('زميل بلا سؤال، وموظف بنى لنفسه، وغريب عمل عنده قالبك. وهذا آخر أسبوع قبل مشروع التخرج.', 'A colleague with no question, an employee who built for themselves, a stranger at whose your template worked. This being the last week before the capstone.'))
  ]
};
