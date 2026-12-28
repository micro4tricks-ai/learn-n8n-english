// n8n week 45, day 6 — the week's review, the project "the deal desk", and the 42-question test.
// The project sells nothing and writes to nobody: the facts of one deal, written by a person after a call,
// arrive in the request, and it says the one next move: decline, sell a discovery, prepare what is lacking,
// or propose. The order of the checks is OUR design. The licence fact arrives as an answer somebody found
// on n8n's own FAQ page; the code does not decide it. Every amount is an example of arithmetic: no market
// price, success rate or usual duration is given anywhere in the week, because we have no source for one.
// Not legal, tax or financial advice.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { deal } = $json.body;

// ---- a desk that cannot read the deal moves nothing ----
if (deal === null || typeof deal !== 'object' || Array.isArray(deal)) throw new Error('Invalid input');

return { json: { deal } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { deal } = $json;

const yesNo = value => typeof value === 'boolean';
const number = value => typeof value === 'number' && Number.isFinite(value);
const missing = [];
const need = (name, fine) => { if (!fine) missing.push(name); };

need('today', /^\d{4}-\d{2}-\d{2}$/.test(deal.today || ''));
need('hasOwner', yesNo(deal.hasOwner));
need('licence', ['allowed', 'needs an agreement'].includes(deal.licence));
need('processKnown', yesNo(deal.processKnown));

// the numbers are asked for only when somebody has seen the process: before that they would be guesses
if (deal.processKnown === true) {
  need('carefulPerMonth', number(deal.carefulPerMonth));
  need('price', number(deal.price) && deal.price > 0);
  need('believes', yesNo(deal.believes));
  need('lowestBalance', number(deal.lowestBalance));
  need('size', ['small', 'large'].includes(deal.size));
  if (deal.size === 'large') {
    need('securityAnswered', yesNo(deal.securityAnswered));
    need('supplierRegistered', yesNo(deal.supplierRegistered));
  }
}
return { json: { deal, missing } };`;
const FIT = String.raw`const { deal, missing } = $json;
if (missing.length > 0) return { json: $json };

// three reasons to say no early, and politely (Wednesday)
const reasons = [];
if (!deal.hasOwner) reasons.push('nobody owns the process');
if (deal.licence === 'needs an agreement') reasons.push('n8n’s licence needs an agreement first');
if (deal.processKnown && deal.carefulPerMonth <= 0) reasons.push('the careful case does not pay');

return { json: { ...$json, reasons } };`;
const RETURN = String.raw`const { deal, missing, reasons } = $json;
if (missing.length > 0 || reasons.length > 0 || !deal.processKnown) return { json: $json };

// the careful payback is the one that is shown first (Sunday)
const paybackMonths = Math.round(deal.price / deal.carefulPerMonth * 10) / 10;
return { json: { ...$json, paybackMonths } };`;
const ROAD = String.raw`const { deal, missing, reasons } = $json;
if (missing.length > 0 || reasons.length > 0 || !deal.processKnown) return { json: $json };

// what stands between a good idea and a signature (Tuesday and Thursday)
const text = value => typeof value === 'string' && value.trim() !== '';
const lacks = [];
if (deal.size === 'large') {
  if (!deal.securityAnswered) lacks.push('the security answers, with their proofs');
  if (!deal.supplierRegistered) lacks.push('the supplier registration');
}
if (deal.lowestBalance < 0) lacks.push('a deposit of ' + -deal.lowestBalance);
const step = deal.nextStep;
if (!(step && text(step.action) && text(step.who) && text(step.date) && step.date >= deal.today)) {
  lacks.push('a next step with a date and a name');
}
return { json: { ...$json, lacks } };`;
const DECIDE = String.raw`const { deal, missing, reasons, lacks } = $json;

// one move. Whatever is not named here goes to the Switch's fallback: a person reviews.
let route = 'review';
if (missing.length === 0) {
  if (reasons.length > 0) route = 'decline';
  else if (!deal.processKnown) route = 'discover';
  else if (lacks.length > 0) route = 'prepare';
  else route = 'propose';
}
return { json: { ...$json, route } };`;
const DECLINE = String.raw`// a no that comes early, with its reasons, costs both sides an hour and not three months
return { json: { status: 'decline', reasons: $json.reasons } };`;
const DISCOVER = String.raw`// nobody has seen the process yet: any price now would be a guess
return { json: { status: 'discover', offer: 'paid discovery' } };`;
const PREPARE = String.raw`// the deal is good and not ready; the payback is known and worth showing
return { json: { status: 'prepare', lacks: $json.lacks, paybackMonths: $json.paybackMonths } };`;
const PROPOSE = String.raw`// one suggestion, not three. A person writes it and sends it.
const { deal, paybackMonths } = $json;
const { action, date, who } = deal.nextStep;
return { json: { status: 'propose', offer: deal.believes ? 'the package' : 'a pilot with an end and a written decision', paybackMonths, next: action + ' | ' + date + ' | ' + who } };`;
const REVIEW = String.raw`// the fallback output: facts are missing. The next call has its questions now.
return { json: { status: 'review', ask: $json.missing } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Fit', code: FIT },
  { name: 'Return', code: RETURN },
  { name: 'Road', code: ROAD },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('decline'), rule('discover'), rule('prepare'), rule('propose')],
    outs: [[{ name: 'Decline', code: DECLINE }], [{ name: 'Discover', code: DISCOVER }], [{ name: 'Prepare', code: PREPARE }], [{ name: 'Propose', code: PROPOSE }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const STEP = { action: 'send the proposal', date: '2027-01-05', who: 'Mona' };
const SOUND = { today: '2026-12-28', hasOwner: true, licence: 'allowed', processKnown: true, carefulPerMonth: 1632, price: 18000, believes: true, lowestBalance: 1000, size: 'small', nextStep: STEP };
const LARGE = { size: 'large', securityAnswered: true, supplierRegistered: true };
const req = change => ({ deal: Object.assign({}, SOUND, change || {}) });
const FIRST = req({ size: 'large', securityAnswered: false, supplierRegistered: true, lowestBalance: -8000 });
const NEXT = 'send the proposal | 2027-01-05 | Mona';
const PACKAGE = { status: 'propose', offer: 'the package', paybackMonths: 11, next: NEXT };
const SECURITY = 'the security answers, with their proofs';
const NO_STEP = 'a next step with a date and a name';
const decline = (...reasons) => ({ status: 'decline', reasons });
const prepare = (...lacks) => ({ status: 'prepare', lacks, paybackMonths: 11 });
const review = (...ask) => ({ status: 'review', ask });
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [req(), PACKAGE],
  [FIRST, prepare(SECURITY, 'a deposit of 8000')],
  [req({ believes: false }), { status: 'propose', offer: 'a pilot with an end and a written decision', paybackMonths: 11, next: NEXT }],
  [req(LARGE), PACKAGE],
  [req({ carefulPerMonth: 4000 }), { status: 'propose', offer: 'the package', paybackMonths: 4.5, next: NEXT }],
  [req({ size: 'large', securityAnswered: false, supplierRegistered: false }), prepare(SECURITY, 'the supplier registration')],
  [req({ lowestBalance: 0 }), PACKAGE],
  [req({ lowestBalance: -500 }), prepare('a deposit of 500')],
  [req({ nextStep: null }), prepare(NO_STEP)],
  [req({ nextStep: { action: 'talk', date: '2026-12-01', who: 'Mona' } }), prepare(NO_STEP)],
  [req({ nextStep: { action: 'talk', date: '2026-12-28', who: 'Mona' } }), { status: 'propose', offer: 'the package', paybackMonths: 11, next: 'talk | 2026-12-28 | Mona' }],
  [req({ nextStep: { action: 'talk', date: '2027-01-05', who: ' ' }, lowestBalance: -1 }), prepare('a deposit of 1', NO_STEP)],
  [req({ hasOwner: false }), decline('nobody owns the process')],
  [req({ licence: 'needs an agreement' }), decline('n8n’s licence needs an agreement first')],
  [req({ carefulPerMonth: -167 }), decline('the careful case does not pay')],
  [req({ carefulPerMonth: 0 }), decline('the careful case does not pay')],
  [req({ hasOwner: false, licence: 'needs an agreement', carefulPerMonth: -1 }), decline('nobody owns the process', 'n8n’s licence needs an agreement first', 'the careful case does not pay')],
  [{ deal: { today: '2026-12-28', hasOwner: true, licence: 'allowed', processKnown: false } }, { status: 'discover', offer: 'paid discovery' }],
  [{ deal: { today: '2026-12-28', hasOwner: false, licence: 'allowed', processKnown: false } }, decline('nobody owns the process')],
  [req({ price: 0 }), review('price')],
  [req({ size: 'large' }), review('securityAnswered', 'supplierRegistered')],
  [req({ licence: 'I think so', carefulPerMonth: 'a lot', today: 'today' }), review('today', 'licence', 'carefulPerMonth')],
  [{ deal: {} }, review('today', 'hasOwner', 'licence', 'processKnown')],
  [{ deal: 'a big client' }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع البيع الصادق، وتبني «مكتب الصفقات»: يقرأ حقائق صفقة بعد المكالمة ويقول الحركة التالية الوحيدة. ثم تختبر نفسك. الأسبوع 46 يُفتح عند 70% أو أكثر.',
    'Review the week of honest selling, and build “the deal desk”: reading a deal’s facts after the call and saying the one next move. Then test yourself. Week 46 opens at 70% or more.'),
  review: [
    B('الأحد: اجلس بجانب من يعمل واتبع حالة واحدة. العمل ثماني دقائق والانتظار سبع ساعات. وخط الأساس قبل أي وعد: أربعة أرقام بمصادرها. والعائد من الفرق لا من الكل، وبحالتين. وإن كانت المتحفظة سالبة فلا تبع. وأول أتمتة خطؤها رخيص وصاحبها متحمس.', 'Sunday: sit beside whoever works, following one case. Eight minutes of work and seven hours of waiting. The baseline before any promise: four numbers with their sources. The return from the difference, not the whole, with two cases. When the careful one is negative do not sell. The first automation’s mistake is cheap and its owner keen.'),
    B('الاثنين: عرض من ستة أسطر، أهمها ما لا يدخل. وثلاث درجات تختلف في السؤال، والأمان في كلها. ولا نعرف ماذا نبني: اكتشاف مدفوع. ونعرف ولا يصدّق: تجريبي بسعر ونهاية وقرار. ورخصة n8n تسأل: من يتحكم في منطق الـ Workflow؟ فتشغيل أتمتة لعملاء كثيرين مسموح، واستضافة محرر يبنون فيه تحتاج اتفاقاً.', 'Monday: an offer of six lines, the most important being what is not included. Three tiers differing in the question, safety being in all. We do not know what to build: a paid discovery. We know, they do not believe: a pilot with a price, an end and a decision. n8n’s licence asks: who controls the workflow’s logic? So running automations for many clients is allowed, hosting an editor they build in needing an agreement.'),
    B('الثلاثاء: ابحث عن شخص محدد، واكتب من ليس عميلك. وأعط شيئاً ينفع من لن يكلمك. والمرحلة شيء حدث، لا شعور، ولكل صفقة خطوة بتاريخ واسم. والأتمتة تكتب مسودة وإنسان يرسل. وأرقامك من جدولك، والعدد بجانب النسبة: «2 من 3».', 'Tuesday: look for a set person, writing who is not your client. Give a thing of use to whoever will not talk to you. A stage is a thing that happened, not a feeling, each deal having a step with a date and a name. The automation writes a draft, a person sends. Your numbers come from your table, the count beside the percent: “2 of 3”.'),
    B('الأربعاء: الوضع، ثم المشكلة في آخر مرة، ثم الأثر، ثم المطلوب. والاعتراض سؤال: «مقارنة بماذا؟» والجواب نطاق أصغر، لا العمل نفسه بأقل. والختام اقتراح واحد وتاريخ. و«لا» المبكرة هدية للاثنين. والمرجع بكلماته وبموافقته المكتوبة.', 'Wednesday: the situation, then the problem at the last time, then the effect, then the wish. An objection is a question: “compared with what?” The answer is a smaller scope, not the same work for less. The close is one suggestion and a date. An early “no” is a gift to both. The reference is in their words, with their written consent.'),
    B('الخميس: من اقتنع لا يشتري وحده: اسأل مبكراً كيف اشتروا آخر مرة. وثلاثة أجوبة أمان فقط: نعم بدليل، ولا مع البديل، وجزئياً بتاريخ. ونطاق العمل: كل افتراض ومعه ماذا إن سقط. والمال يصل متأخراً: احسب أدنى نقطة قبل أن توقّع.', 'Thursday: whoever is convinced does not buy alone: ask early how they bought last time. Three security answers only: yes with a proof, no with what is done in its place, partly with a date. The statement of work: each assumption with what happens when it falls. The money arrives late: compute the lowest point before signing.'),
    B('خيط الأسبوع: بِع ما تستطيع أن تثبته. كل رقم له مصدر، وكل وعد له قياس، وكل «نعم» لها دليل. ولم نعطك سعر سوق ولا نسبة نجاح ولا مدة «معتادة»: لأننا لا نملك مصدراً لها. وستكتب أنت أرقامك من جدولك، بعد أشهر قليلة.', 'The week’s thread: sell what you can prove. Each number has a source, each promise a measuring, each “yes” a proof. We gave you no market price, no success rate, and no “usual” duration: as we have no source for them. You will write your own numbers from your table, after a few months.')
  ],
  project: B('مشروع الأسبوع: «مكتب الصفقات». بعد كل مكالمة تكتب الحقائق، والمكتب يجيب عن سؤال واحد: **ما الحركة التالية؟** **تنبيه:** المكتب لا يبيع ولا يرسل شيئاً لأحد: إنسان يكتب ويرسل. وليس رأياً قانونياً ولا مالياً. **Webhook** (POST، المسار `deal-desk`) يستقبل `deal`: `today`، و`hasOwner` (هل يملك أحد العملية؟)، و`licence` (`allowed` أو `needs an agreement`: كما وجدته أنت في صفحة أسئلة n8n)، و`processKnown` (هل رأيتم العملية؟). وإن كانت معروفة: `carefulPerMonth` و`price`، و`believes`، و`lowestBalance` (أدنى رصيد لك أثناء المشروع)، و`size` (`small` أو `large`)، وللكبيرة `securityAnswered` و`supplierRegistered`، و`nextStep`: `{ action, date, who }`. ثم: **Guard**، ومخرج الخطأ إلى **Invalid**. **Complete**: أي حقيقة تنقص؟ ولا يطلب أرقاماً لعملية لم يرها أحد. **Fit**: ثلاثة أسباب لـ«لا» مبكرة. **Return**: الاسترداد المتحفظ بالأشهر. **Road**: ما الذي يقف بين الفكرة والتوقيع. **Decide**: حركة واحدة: `decline`، ثم `discover`، ثم `prepare`، ثم `propose`. **Switch** باسم **Route**، ومخرجه الاحتياطي إلى **Review**: وفيه أسئلة المكالمة القادمة. و`propose` يقترح شيئاً واحداً: الباقة، أو تجريبياً إن كان العميل لا يصدّق بعد.',
    'The week project: “The deal desk”. After each call you write the facts, the desk answering one question: **what is the next move?** **Mind:** the desk sells nothing and sends nothing to anybody: a person writes and sends. It is neither a legal nor a financial opinion. A **Webhook** (POST, path `deal-desk`) receives `deal`: `today`, `hasOwner` (does anybody own the process?), `licence` (`allowed` or `needs an agreement`: as you found it on n8n’s FAQ page), and `processKnown` (did you see the process?). When it is known: `carefulPerMonth` and `price`, `believes`, `lowestBalance` (your lowest balance during the project), `size` (`small` or `large`), for the large `securityAnswered` and `supplierRegistered`, and `nextStep`: `{ action, date, who }`. Then: **Guard**, its error output going to **Invalid**. **Complete**: which fact is lacking? Not asking for numbers of a process nobody saw. **Fit**: three causes for an early “no”. **Return**: the careful payback in months. **Road**: what stands between the idea and the signature. **Decide**: one move: `decline`, then `discover`, then `prepare`, then `propose`. A **Switch** named **Route**, its fallback output going to **Review**: holding the next call’s questions. `propose` suggests one thing: the package, or a pilot when the client does not believe yet.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الخمس والعشرين.', 'The “Check every case” button below passes all twenty-five cases.'),
    B('صفقة سليمة: `propose`، و`paybackMonths` يساوي 11، و`next` فيه الفعل والتاريخ والاسم.', 'A sound deal: `propose`, `paybackMonths` equal to 11, `next` holding the action, the date and the name.'),
    B('عميل لا يصدّق بعد: العرض تجريبي بنهاية وقرار، لا الباقة.', 'A client not believing yet: the offer is a pilot with an end and a decision, not the package.'),
    B('شركة كبيرة بلا أجوبة أمان، ورصيد ينزل إلى سالب 8000: `prepare` والاثنان في `lacks` بالترتيب.', 'A large company with no security answers, and a balance going down to minus 8000: `prepare`, both in `lacks` in order.'),
    B('حالة متحفظة صفر أو أقل، أو لا أحد يملك العملية، أو رخصة تحتاج اتفاقاً: `decline` بكل الأسباب.', 'A careful case of zero or lower, nobody owning the process, or a licence needing an agreement: `decline` with all causes.'),
    B('عملية لم يرها أحد: `discover`، ولا يُطلب سعر ولا عائد.', 'A process nobody saw: `discover`, neither a price nor a return being asked for.'),
    B('خطوة تاريخها مضى أو بلا اسم: ليست خطوة. وتاريخها اليوم: مقبولة.', 'A step whose date passed or without a name: no step. Its date being today: accepted.'),
    B('في مجلد `w45`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/deal-desk.cases.json`، و`DISCOVERY.md` و`OFFER.md` و`CLIENT.md` و`PIPELINE.md` و`CALLS.md` و`ENTERPRISE.md`، بلا اسم عميل حقيقي ولا سعره، وكله في Git بوسم.', 'In the folder `w45`: the workflow exported and clean, its cases in `tests/deal-desk.cases.json`, `DISCOVERY.md`, `OFFER.md`, `CLIENT.md`, `PIPELINE.md`, `CALLS.md` and `ENTERPRISE.md`, with no real client’s name or price, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (شركة كبيرة: ينقص جدول الأمان، والرصيد ينزل تحت الصفر)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/deal-desk -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: الصفقة جيدة، وليست جاهزة\n{"status":"prepare","lacks":["the security answers, with their proofs","a deposit of 8000"],"paybackMonths":11}\n\n# ثم اجعل "securityAnswered" يساوي true و"lowestBalance" يساوي 1000 وأرسل ثانية\n{"status":"propose","offer":"the package","paybackMonths":11,"next":"send the proposal | 2027-01-05 | Mona"}',
    '# the file body.json (a large company: the security sheet is missing and the balance goes below zero)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/deal-desk -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: a good deal, and not a ready one\n{"status":"prepare","lacks":["the security answers, with their proofs","a deposit of 8000"],"paybackMonths":11}\n\n# then make "securityAnswered" equal true and "lowestBalance" equal 1000 and send again\n{"status":"propose","offer":"the package","paybackMonths":11,"next":"send the proposal | 2027-01-05 | Mona"}'),
  pitfalls: [
    B('المكتب يطلب السعر والعائد لعملية لم يرها أحد: فيُكتب رقم مخترع ليمر النموذج.', 'The desk asks for the price and return of a process nobody saw: so an invented number is written to pass the form.'),
    B('الاسترداد يُحسب من الحالة الكاملة: فيبدو كل شيء رائعاً، ثم يسأل المدير المالي.', 'The payback is computed from the full case: so all looks wonderful, then the finance manager asks.'),
    B('`decline` يذكر سبباً واحداً: يُصلَح، فيظهر الثاني بعد شهر.', '`decline` mentions one cause: it is repaired, the second appearing after a month.'),
    B('`licence` تُملأ «allowed» من الذاكرة. اكتب بجانبها المثال من الصفحة وتاريخ قراءتك.', '`licence` is filled “allowed” from memory. Write beside it the page’s example and your reading date.'),
    B('`propose` يُربط بعقدة بريد ترسل العرض وحدها: أول خطأ في الاسم يصل إلى العميل الأكبر.', '`propose` is joined to a mail node sending the proposal by itself: the first mistake in a name reaching the largest client.'),
    B('الخطوة التالية تاريخها مضى وتُعدّ خطوة: فتبقى الصفقة «حية» في التقرير وهي ميتة.', 'The next step’s date has passed and it counts as a step: so the deal stays “alive” in the report, being dead.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `deal-desk`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: خمس عقد **Code** متتابعة: `Complete`، ثم `Fit`، ثم `Return`، ثم `Road`، ثم `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `decline`، يساوي `discover`، يساوي `prepare`، يساوي `propose`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Decline`، **Code** `Discover`، **Code** `Prepare`، **Code** `Propose`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `deal-desk`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: five **Code** nodes in a row: `Complete`, then `Fit`, then `Return`, then `Road`, then `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `decline`, equals `discover`, equals `prepare`, equals `propose`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Decline`, a **Code** node `Discover`, a **Code** node `Prepare`, a **Code** node `Propose`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nFit (Code; after Complete):\n\n' + FIT + '\n\n\nReturn (Code; after Fit):\n\n' + RETURN + '\n\n\nRoad (Code; after Return):\n\n' + ROAD + '\n\n\nDecide (Code; after Road):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals decline · equals discover · equals prepare · equals propose; Options → Fallback Output = Extra Output\n\n\nDecline (Code; output 1):\n\n' + DECLINE + '\n\n\nDiscover (Code; output 2):\n\n' + DISCOVER + '\n\n\nPrepare (Code; output 3):\n\n' + PREPARE + '\n\n\nPropose (Code; output 4):\n\n' + PROPOSE + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w45proj', path: 'deal-desk', t: B('مكتب الصفقات', 'The deal desk'), sol: SOL, cases: CASES },
  test: [
    T(B('300 حالة في الشهر، كانت 12 دقيقة وصارت 2. كم ساعة توفَّر في الشهر؟ (رقم)', '300 cases a month, 12 minutes before and 2 after. How many hours are saved a month? (A number.)'),
      ['50', 'fifty'], B('300 × 10 ÷ 60. الفرق، لا الكل: دقيقتان باقيتان للمراجعة.', '300 × 10 ÷ 60. The difference, not the whole: two minutes staying for review.')),
    T(B('السعر 9000، والحالة المتحفظة 1500 صافياً في الشهر. كم شهراً للاسترداد؟ (رقم)', 'The price is 9000, the careful case 1500 net a month. How many months to pay back? (A number.)'),
      ['6', 'six'], B('9000 ÷ 1500. وتعرضه بجانب الحالة الكاملة: رقمان، لا رقم واحد.', '9000 ÷ 1500. Shown beside the full case: two numbers, not one.')),
    T(B('اكتب بالإنجليزية (كلمتان) الشيء الصغير المجاني الذي ينفع وحده ويعرّف بك.', 'Type (two words) the small free thing useful alone and making you known.'),
      ['lead magnet'], B('lead magnet. واختباره: هل ينفع من لن يكلمك أبداً؟', 'Lead magnet. Its test: is it of use to whoever will never talk to you?')),
    T(B('اكتب بالإنجليزية اختصار ورقة نطاق العمل (ثلاثة أحرف).', 'Type the abbreviation of the statement of work (three letters).'),
      ['SOW', 'sow'], B('SOW: الورقة التي يفتحها الاثنان حين يختلفان. والعرض يقنع، وهي تحكم.', 'SOW: the paper both open when they differ. The proposal convinces, this one rules.')),
    T(B('رصيدك 5000، وتدفع 4000 كل شهر، والمال يصل في نهاية الشهر الثالث بعد دفعه. ما الرصيد في نهاية الشهر الثاني؟ (رقم، وقد يكون سالباً)', 'Your balance is 5000, you pay 4000 each month, the money arriving in the third month. What is the balance at the end of the second month? (A number, maybe negative.)'),
      ['-3000', '−3000', '- 3000'], B('5000 ناقص 8000. فتحتاج دفعة مقدمة لا تقل عن 3000، أو مدخرات، قبل أن توقّع.', '5000 less 8000. So you need a deposit of 3000 at least, or savings, before signing.')),
    T(B('في مكتب الصفقات: `processKnown` يساوي false، والعملية لها صاحب، والرخصة تسمح. اكتب قيمة `status`.', 'In the deal desk: `processKnown` equal to false, the process having an owner, the licence allowing. Type the `status` value.'),
      ['discover'], B('`discover`: اكتشاف مدفوع. وأي سعر الآن تخمين.', '`discover`: a paid discovery. Any price now being a guess.'), { cs: 1 }),
    T(B('اكتب بالإنجليزية البريد الذي تعطيه صفحة رخصة n8n للحالات الملتبسة.', 'Type the mail address n8n’s licence page gives for unclear cases.'),
      ['license@n8n.io', 'licence@n8n.io'], B('license@n8n.io. واكتب لهم وصف ما ستفعله: من يبني، وعلى خادم من.', 'license@n8n.io. Write them a description of what you will do: who builds, on whose server.')),
    O(B('رتّب حركات مكتب الصفقات كما يفحصها.', 'Put the deal desk’s moves in the order it checks them.'),
      [B('حقائق تنقص: `review`', 'Facts lacking: `review`'), B('سبب لـ«لا»: `decline`', 'A cause for “no”: `decline`'), B('لم نر العملية: `discover`', 'We did not see the process: `discover`'), B('ينقص شيء للتوقيع: `prepare`', 'A thing lacks for signing: `prepare`'), B('كل شيء جاهز: `propose`', 'All is ready: `propose`')],
      B('«لا» قبل الاكتشاف: فلا تبع أسبوع فهم لعملية لا يملكها أحد.', 'The “no” before the discovery: so you do not sell a week of understanding for a process nobody owns.')),
    O(B('رتّب الرد على اعتراض.', 'Put the reply to an objection in order.'),
      [B('اسمع إلى النهاية', 'Listen to the end'), B('أعده بكلماتهم', 'Say it back in their words'), B('اسأل ما خلفه', 'Ask what is behind it'), B('أجب بحقيقة', 'Answer with a fact'), B('سجّله في القائمة', 'Record it in the list')],
      B('ومن أجاب قبل أن يسأل أجاب عن اعتراض آخر. وما تكرر ثلاث مرات سطر ينقص عرضك.', 'Whoever answered before asking answered another objection. What repeats three times is a line your offer lacks.')),
    O(B('رتّب عمر رقم في عرضك.', 'Put in order the life of a number in your offer.'),
      [B('يُعدّ من السجل', 'It is counted from the record'), B('يُكتب مصدره وتاريخه', 'Its source and date are written'), B('يدخل حساب العائد', 'It enters the return’s arithmetic'), B('يُقاس ثانية بعد شهر بالطريقة نفسها', 'It is measured again after a month in the same way'), B('يُنشر في دراسة حالة بموافقة', 'It is published in a case study with consent')],
      B('ورقم «بعد» لا يُكتب كحقيقة قبل أن يُقاس.', 'The “after” number is not written as a fact before being measured.')),
    Q(B('العميل يقول: «نريد بوت واتساب». ما أول سؤال؟', 'The client says: “we want a WhatsApp bot”. What is the first question?'),
      [B('ما الذي سيتغير حين يوجد؟', 'What will change when it exists?'), B('بأي لغة تريدون أن يتكلم البوت مع زبائنكم؟', 'In which language should the bot speak to your customers?'), B('كم الميزانية؟', 'What is the budget?'), B('متى نبدأ؟', 'When do we begin?')],
      B('طلبهم حل، لا مشكلة. وخلفه ألم قد يعالجه شيء أبسط.', 'Their request is a solution, no problem. Behind it is a pain a simpler thing may cure.')),
    Q(B('الموظفة قالت «دقيقتان»، والساعة قالت ثمانٍ. أي رقم في العرض؟', 'The employee said “two minutes”, the watch saying eight. Which number is in the offer?'),
      [B('ثمانٍ، ومعها كيف قيست', 'Eight, with how it was measured'), B('خمس، وهو الوسط العادل بين الرقمين', 'Five, the fair middle between the two'), B('اثنتان، احتراماً لها', 'Two, out of respect for them'), B('لا رقم', 'No number')],
      B('لا تكذب: ذاكرتها تحذف الانتظار والبحث. وأرها القياس قبل أن يظهر في عرض.', 'They do not lie: memory drops the waiting and searching. Show them the measuring before it appears in an offer.')),
    Q(B('عملية سيئة تصنع أخطاء كل يوم. ماذا تفعل قبل الأتمتة؟', 'A bad process makes mistakes every day. What do you do before automating?'),
      [B('أصلحها أولاً على الورق', 'Repair it first on paper'), B('أؤتمتها كما هي حتى يراها الجميع أسرع', 'Automate it as it is, so all see it faster'), B('أضيف ذكاءً اصطناعياً', 'Add AI'), B('أنقلها إلى جدول آخر', 'Move it to another sheet')],
      B('الأتمتة تعطيك الأخطاء نفسها أسرع. وأحياناً يكفي حذف خطوة، بلا n8n.', 'Automation gives you the same mistakes faster. Sometimes removing a step is enough, with no n8n.')),
    Q(B('لماذا تُضرب درجات الأفكار ولا تُجمع؟', 'Why are the ideas’ marks multiplied, not added?'),
      [B('جواب ضعيف واحد يُسقط الفكرة', 'One weak answer brings the idea down'), B('لأن الضرب يعطي أرقاماً أكبر تبدو أجمل', 'As multiplying gives larger numbers looking nicer'), B('لأن n8n لا يجمع', 'As n8n does not add'), B('لا فرق', 'No difference')],
      B('فكرة قيمتها عالية ولا أحد يملكها ستموت. والجمع يخفي ذلك.', 'An idea of high value owned by nobody will die. Adding hides this.')),
    Q(B('ما أهم سطر في عرض من ستة أسطر؟', 'What is the most important line in an offer of six?'),
      [B('ما لا يدخل', 'What is not included'), B('قائمة كاملة بالأدوات والعقد المستعملة', 'A whole list of the tools and nodes used'), B('تاريخ تأسيس الشركة', 'The company’s founding date'), B('الشعار', 'The slogan')],
      B('يمنع خلاف الشهر الثاني قبل أن يبدأ. والعميل الجيد يشكرك عليه.', 'It stops the second month’s dispute before it begins. The good client thanks you for it.')),
    Q(B('متى تحوّل خدمة إلى منتج؟', 'When do you turn a service into a product?'),
      [B('بعد أن تبنيها مرتين أو ثلاثاً', 'After building it two or three times'), B('قبل أول عميل، حتى يبدو العمل منظماً', 'Before the first client, so the work looks organised'), B('بعد مئة عميل', 'After a hundred clients'), B('لا تفعل أبداً', 'Never')],
      B('من المرة الأولى لا تعرف ما الذي يتكرر وما كان يخص ذلك العميل.', 'From the first time you do not know what repeats and what was that client’s own.')),
    Q(B('كتبت «كان 30000، والآن 18000»، ولم يكن 30000 يوماً. ما هذا؟', 'You wrote “was 30000, now 18000”, it never having been 30000. What is this?'),
      [B('كذبة على العميل', 'A lie to the client'), B('أسلوب تسويق عادي يفعله الجميع', 'A usual marketing way everybody uses'), B('خصم حقيقي', 'A true discount'), B('خطأ مطبعي', 'A typing mistake')],
      B('وفي بلاد كثيرة مخالفة. ومن يكتشفها يسأل عن بقية أرقامك.', 'In many countries an offence. Whoever finds it asks about the rest of your numbers.')),
    Q(B('تجريبي مجاني يعمل منذ أربعة أشهر لثلاثة فروع. ما الذي نقص في البداية؟', 'A free pilot has been working for four months for three branches. What was lacking at the beginning?'),
      [B('سعر، ونهاية، وقرار مكتوب', 'A price, an end, and a written decision'), B('عقد أكثر وتقنية أحدث في البناء', 'More nodes and newer technology in the build'), B('شعار', 'A logo'), B('موافقة n8n', 'n8n’s approval')],
      B('بغيرها يصير التجريبي هو المنتج، مجاناً. واكتب اليوم رسالة تضع له نهاية.', 'Without them the pilot becomes the product, free. Write a message today setting its end.')),
    Q(B('باقة فيها: «دخول فريقكم إلى المحرر على خادمنا لبناء ما تشاؤون». ماذا تقول صفحة أسئلة الرخصة؟', 'A package holds: “your team enters the editor on our server to build what you like”. What does the licence’s FAQ page say?'),
      [B('تحتاج اتفاقاً مع n8n', 'It needs an agreement with n8n'), B('مسموح ما دام عدد الموظفين أقل من عشرة', 'Allowed as long as the employees are fewer than ten'), B('مسموح ليلاً', 'Allowed by night'), B('لا تذكر الاستضافة', 'It does not mention hosting')],
      B('العميل يتحكم في منطق الـ Workflow على نسخة تستضيفها أنت. ضعها على خادمه، أو اسأل n8n.', 'The client controls the workflow’s logic on an instance you host. Put it on their server, or ask n8n.')),
    Q(B('عميل على خادمه هو، وأنت تثبّت n8n وتصونه بأجر، ولا تستضيف له. ما الحكم كما قرأناه؟', 'A client on their own server, you installing and maintaining n8n for a fee, not hosting for them. What is the ruling as we read it?'),
      [B('مسموح', 'Allowed'), B('ممنوع: الأجر يحوله إلى بيع n8n نفسه', 'Forbidden: the fee turning it into selling n8n itself'), B('مسموح لشهر واحد', 'Allowed for one month'), B('يحتاج رخصة Enterprise', 'It needs an Enterprise licence')],
      B('أجر على الإعداد والبناء والصيانة. وهذه قراءة 28 ديسمبر 2026: افتح الصفحة قبل أن تطبع باقتك.', 'A fee for setup, building and maintenance. This is the reading of 28 December 2026: open the page before printing your package.')),
    Q(B('«أي شركة تحتاج أتمتة» كملف عميل. ما المشكلة؟', '“Any company needing automation” as a client’s profile. What is the problem?'),
      [B('لا تعرف أين تجدهم ولا ماذا تقول', 'You do not know where to find them nor what to say'), B('العدد كبير جداً على جدول CRM مجاني', 'The count is too large for a free CRM table'), B('الشركات لا تحتاج أتمتة', 'Companies do not need automation'), B('لا مشكلة', 'It is fine')],
      B('رسالة للجميع لا تخص أحداً. ومن ضيّق عرف أول جملة يقولها.', 'A message for all is for nobody. Whoever narrowed knows the first sentence to say.')),
    Q(B('نموذج «حمّل الدليل» يطلب ثمانية حقول. ما الذي تبقيه؟', 'A “download the guide” form asks for eight fields. What do you keep?'),
      [B('البريد، ولماذا نطلبه، وكم يبقى', 'The mail, why we ask, and how long it stays'), B('الثمانية، فالبيانات الكثيرة تفيد لاحقاً', 'The eight, much data being of use later'), B('الهاتف وحده', 'The phone alone'), B('رقم الهوية', 'The identity number')],
      B('الأسبوع 42: خذ أقل. ومن أخذ الدليل لم يطلب رسائل كل أسبوع: اسأله بمربع منفصل.', 'Week 42: take less. Whoever took the guide did not ask for messages every week: ask with a separate box.')),
    Q(B('شريك يرسل لك عملاء ويأخذ نسبة. ما الذي تخبر به العميل؟', 'A partner sends you clients, taking a share. What do you tell the client?'),
      [B('أن للشريك مقابلاً', 'That the partner receives something'), B('لا شيء، حتى لا يطلب خصماً بقدرها', 'Nothing, so they do not ask for a discount of that size'), B('أن الشريك صديق فقط', 'That the partner is only a friend'), B('اسم شريك آخر', 'Another partner’s name')],
      B('سيعرف يوماً. ومن سمعها منك وثق، ومن سمعها من غيرك شك في كل ما قلته.', 'They will know one day. Whoever heard it from you trusts, whoever heard it from another doubts all you said.')),
    Q(B('التقرير يقول إن المسار فيه 900 ألف. كيف تعرف الحقيقي منها؟', 'The report says the pipeline holds 900 thousand. How do you know what is real of it?'),
      [B('أعدّ ما له خطوة تالية بتاريخ', 'I count what has a dated next step'), B('أقسم الرقم على اثنين كما يفعل الخبراء', 'I halve the number as experts do'), B('أصدّق التقرير', 'I believe the report'), B('أسأل العملاء جميعاً', 'I ask all the clients')],
      B('صفقة بلا خطوة ميتة لم ينتبه إليها أحد. وأكبر رقم في مثالنا كان واحدة منها.', 'A deal without a step is dead with nobody having noticed. The largest number in our example was one of them.')),
    Q(B('سقط أكثر الناس بين «اكتشاف» و«عرض». ما الذي تفحصه؟', 'Most people fell between “discovery” and “proposal”. What do you check?'),
      [B('هل تأخرتُ في الإرسال، أو سعّرتُ عالياً', 'Whether I was late sending, or priced high'), B('هل اسم الشركة في الموقع مكتوب بخط واضح', 'Whether the company’s name on the site is clearly written'), B('هل الطقس جيد', 'Whether the weather is good'), B('لا شيء: هذا طبيعي', 'Nothing: this is normal')],
      B('مكان السقوط يقول أين تنظر. وسبب الخسارة المكتوب يقول أي الاثنين.', 'The place of the fall says where to look. The written cause of losing says which of the two.')),
    Q(B('عميل رفض بوضوح قبل شهر. ماذا تفعل الأتمتة؟', 'A client clearly refused a month ago. What does the automation do?'),
      [B('لا شيء', 'Nothing'), B('ترسل عرضاً جديداً كل شهر حتى يوافق', 'It sends a new offer each month until they agree'), B('ترسل رسالة عتاب', 'It sends a message of blame'), B('تتصل به آلياً', 'It calls them automatically')],
      B('في كود تمرين الثلاثاء هذا أول فحص. و«لا» المحترمة تترك الباب بلا قفل.', 'In Tuesday’s drill code this is the first check. A respected “no” leaves the door unlocked.')),
    Q(B('أي سؤال يجعل العميل يقول حجم المشكلة بنفسه؟', 'Which question makes the client say the problem’s size themselves?'),
      [B('ماذا حدث بعدها، ومن تأثر؟', 'What happened after it, and who was touched?'), B('أليس هذا مكلفاً جداً لشركة بحجمكم؟', 'Isn’t this very costly for a company of your size?'), B('هل تحبون الأتمتة؟', 'Do you like automation?'), B('كم موظفاً عندكم؟', 'How many employees have you?')],
      B('الرقم الذي يقوله هو يصدّقه. والذي تقوله أنت يناقشه.', 'The number they say they believe. The one you say they argue.')),
    Q(B('العميل صمت ثلاث ثوانٍ بعد سؤالك. ماذا تفعل؟', 'The client was silent for three seconds after your question. What do you do?'),
      [B('أنتظر', 'I wait'), B('أعيد السؤال بكلمات أخرى حتى يفهمه', 'I repeat the question in other words so they understand'), B('أعرض خصماً', 'I offer a discount'), B('أغيّر الموضوع', 'I change the subject')],
      B('يفكر. وما يأتي بعد الصمت أهم مما كان سيقوله لو قاطعته.', 'They are thinking. What comes after the silence matters more than what they would have said had you interrupted.')),
    Q(B('العميل يسأل عن السعر في الدقيقة الثالثة من أول مكالمة. ماذا تقول؟', 'The client asks for the price in the third minute of the first call. What do you say?'),
      [B('مدى الباقة المكتوب، وما يحركه', 'The package’s written range, and what moves it'), B('رقماً دقيقاً، حتى أبدو واثقاً من نفسي', 'An exact number, to look sure of myself'), B('«السعر سر»', '“The price is a secret”'), B('أغلق المكالمة', 'I end the call')],
      B('لا تخف السعر ولا تخترعه. والمدى المكتوب يصفّي، ثم تعودان إلى المشكلة.', 'Neither hide the price nor invent it. The written range filters, then you both return to the problem.')),
    Q(B('«العرض ينتهي الليلة» وهو لا ينتهي. ما البديل الصادق حين يكون وقتك محدوداً؟', '“The offer ends tonight” when it does not. What is the honest replacement when your time is limited?'),
      [B('«أستطيع بدء مشروع واحد في يناير»', '“I can begin one project in January”'), B('«هناك عشرة عملاء ينتظرون مكانكم الآن»', '“Ten clients are waiting for your place now”'), B('«ينتهي غداً إذن»', '“It ends tomorrow then”'), B('لا بديل', 'There is none')],
      B('الحد الحقيقي يُقال كما هو. والمخترع يُكتشف في أول مرة لا يحدث فيها شيء.', 'The true limit is said as it is. The invented one is found the first time nothing happens.')),
    Q(B('متى تطلب المرجع من عميل؟', 'When do you ask a client for a reference?'),
      [B('بعد شهر، حين نقيس النتيجة معاً', 'After a month, when we measure the result together'), B('يوم التوقيع، ما دام متحمساً للبداية', 'On the signing day, as they are keen to begin'), B('قبل أن نبدأ', 'Before we begin'), B('لا أطلبه أبداً', 'I never ask')],
      B('عندها يكون عنده شيء حقيقي يقوله، وعندك رقمان: قبل وبعد.', 'Then they have a real thing to say, and you two numbers: before and after.')),
    Q(B('لا عملاء عندك بعد، والصفحة تحتاج شهادات. ماذا تكتب؟', 'You have no clients yet, the page needing testimonials. What do you write?'),
      [B('«مشروع تدريب، وهذه اختباراته»', '“A practice project, and these are its tests”'), B('شهادتين من أصدقاء بأسماء شركات مقنعة', 'Two testimonials from friends with convincing company names'), B('«مئات العملاء السعداء»', '“Hundreds of happy clients”'), B('أنسخ من موقع آخر', 'I copy from another site')],
      B('أول من يطلب أن يكلم صاحب الشهادة ينهي كل شيء. والصدق في البداية يُحترم.', 'The first to ask to talk to the testimonial’s owner ends everything. Honesty at the beginning is respected.')),
    Q(B('مدير العمليات مقتنع تماماً. لماذا لم توقَّع الصفقة؟', 'The operations manager is wholly convinced. Why is the deal not signed?'),
      [B('غيره يوقّع ويراجع ويدفع', 'Others sign, review and pay'), B('لأنه يكذب، فالمقتنع يوقّع فوراً دائماً', 'As they lie, the convinced always signing at once'), B('لأن العرض قصير', 'As the proposal is short'), B('لأن n8n جديد', 'As n8n is new')],
      B('أعطه صفحة يرسلها إلى مديره بلا تعديل، واسأله كيف اشتروا آخر مرة.', 'Give them a page they send to their manager unchanged, asking how they bought last time.')),
    Q(B('سؤال أمان: «هل لديكم شهادة ISO 27001؟» وليست عندك. ما الجواب؟', 'A security question: “do you have an ISO 27001 certificate?” You do not. What is the answer?'),
      [B('«لا، وهذا ما نفعله، وهذا دليله»', '“No, this is what we do, and this is its proof”'), B('«نعم، ونحن في طور الحصول عليها قريباً»', '“Yes, we are obtaining it quite soon”'), B('«الشهادة سرية»', '“The certificate is confidential”'), B('أترك السؤال', 'I leave the question')],
      B('ادعاء شهادة ليست عندك يُكتشف بطلب نسخة منها. والـ«لا» مع دليل تفتح حديثاً.', 'Claiming a certificate you lack is found by asking for a copy. The “no” with a proof opens a talk.')),
    Q(B('ما الذي لا يدخل ملف الأمان أبداً؟', 'What never enters the security pack?'),
      [B('السر نفسه: نكتب مكانه فقط', 'The secret itself: we write its place only'), B('تاريخ آخر استعادة ناجحة وعدد صفوفها', 'The last successful restore’s date and rows’ count'), B('قائمة المعالجين', 'The processors’ list'), B('رسم المعمارية', 'The architecture’s drawing')],
      B('الملف يُرسل ويُحفظ في عشرين بريداً. فاكتب «المفتاح في خزنة كذا، ويصل إليه اثنان».', 'The pack is sent and kept in twenty mailboxes. So write “the key is in such a vault, two reaching it”.')),
    Q(B('الصلاحيات وصلت متأخرة خمسة أيام. ما الذي يحمي موعدك؟', 'The access arrived five days late. What protects your date?'),
      [B('افتراض مكتوب ومعه: يتأخر بقدر التأخير', 'A written assumption with: it moves by the same delay'), B('رسالة ودية قديمة تقول إنهم متفهمون دائماً', 'An old friendly message saying they always understand'), B('العمل ليلاً', 'Working by night'), B('لا شيء', 'Nothing does')],
      B('الافتراض من عمل العميل، ومعه ماذا يحدث إن لم يتم. وبغير النصف الثاني هو أمنية.', 'The assumption is the client’s work, with what happens when it is not done. Without the second half it is a wish.')),
    Q(B('بماذا تُربط كل دفعة في الجدول؟', 'To what is each payment in the schedule tied?'),
      [B('بمخرَج يُرى', 'To a deliverable that is seen'), B('بأول كل شهر، مهما كان ما سُلّم فيه', 'To each month’s first, whatever was delivered'), B('بمزاج العميل', 'To the client’s mood'), B('بعدد العقد', 'To the nodes’ count')],
      B('فلا يدفع لما لم يره، ولا تنتظر أنت لما سلّمته.', 'So they do not pay for what they did not see, nor do you wait for what you delivered.')),
    Q(B('في مكتب الصفقات: لا أحد يملك العملية، والحالة المتحفظة سالبة. ما الرد؟', 'In the deal desk: nobody owns the process, the careful case being negative. What is the reply?'),
      [B('`decline` بالسببين', '`decline` with both causes'), B('`prepare` حتى نجد من يملكها', '`prepare` until we find who owns it'), B('`decline` بالأول فقط', '`decline` with the first only'), B('`review`', '`review`')],
      B('كل الأسباب معاً: حتى لا يُصلَح واحد ويظهر الآخر بعد شهر.', 'All the causes together: so one is not repaired with the other appearing a month later.')),
    Q(B('في مكتب الصفقات: صفقة سليمة وعميل لا يصدّق بعد. ما العرض؟', 'In the deal desk: a sound deal and a client who does not believe yet. What is the offer?'),
      [B('تجريبي بنهاية وقرار مكتوب', 'A pilot with an end and a written decision'), B('الباقة الكاملة مع خصم للتشجيع', 'The whole package with an encouraging discount'), B('اكتشاف مدفوع', 'A paid discovery'), B('لا عرض', 'No offer')],
      B('العملية معروفة، فلا حاجة إلى اكتشاف. والشك يعالجه دليل صغير، لا خصم.', 'The process is known, so no discovery is needed. Doubt is cured by a small proof, not by a discount.')),
    Q(B('مقال يعطي نسبة نجاح «معروفة» بلا مصدر، وتريد وضعها في عرضك. ما الصواب؟', 'An article gives a “known” success rate with no source, and you want it in your offer. What is right?'),
      [B('أتركها، وأكتب رقماً قسته أنا', 'I leave it, writing a number I measured'), B('أكتبها مع كلمة «تقريباً» حتى تكون آمنة', 'I write it with the word “about”, so it is safe'), B('أضاعفها', 'I double it'), B('أنسبها إلى نفسي', 'I claim it as mine')],
      B('رقم بلا مصدر يسقط مع أول سؤال. و«لا أعرف بعد» جواب محترم.', 'A number without a source falls with the first question. “I do not know yet” being a respected answer.')),
    Q(B('لماذا لا نعطيك في هذا الأسبوع «سعر السوق»؟', 'Why do we not give you “the market price” this week?'),
      [B('لا مصدر عندنا له', 'We have no source for it'), B('لأنه سر لا يعرفه إلا كبار الوكالات', 'As it is a secret only large agencies know'), B('لأن الأتمتة مجانية', 'As automation is free'), B('نسينا', 'We forgot')],
      B('الأسعار تختلف بالبلد والعميل. والسعر من تقديرك المكتوب ومن عائد العميل المقيس.', 'Prices differ by country and client. The price comes from your written estimate and the client’s measured return.')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('بِع ما تستطيع أن تثبته', 'Sell what you can prove'), B('الإقناع أهم من صدق الأرقام', 'Convincing matters more than true numbers'), B('السعر المنخفض يكسب', 'The low price wins'), B('كل عميل مناسب', 'Every client fits')],
      B('رقم بمصدره، ووعد بقياسه، و«نعم» بدليلها، و«لا» في وقتها.', 'A number with its source, a promise with its measuring, a “yes” with its proof, and a “no” in its time.'))
  ]
};
