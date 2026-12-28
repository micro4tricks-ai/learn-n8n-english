// n8n week 48, day 6 — the journey's review, the project "the repair desk", and the 42-question test over the
// whole year. The last day of the n8n journey.
// The project is the heart of the week's invented repair shop: one event arrives for one repair, and the desk
// says what happens — it moves (with the duties to write in the outbox), it is a repeat, the customer must be
// asked about the new price, a person must look, or a fact is lacking. It stores nothing and sends nothing by
// itself: in a real system the row, the list of prices and the keys already seen come from the database, never
// from the caller. The table of states, who may do what and the wording are OUR design. Finishing this day is
// not an accredited certificate and gives no title: the lessons and the test say so.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { repair, event, seen, prices } = $json.body;

// ---- the row and the lists are ours: when THEY are broken, nothing moves ----
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const STATES = ['received', 'quoted', 'approved', 'refused', 'ready', 'collected'];
if (!object(repair) || !object(event) || !object(prices)) throw new Error('Invalid input');
if (typeof repair.id !== 'string' || repair.id.trim() === '' || !STATES.includes(repair.state)) throw new Error('Invalid input');
if (!Array.isArray(seen) || seen.length > 500) throw new Error('Invalid input');
if (typeof prices.min !== 'number' || typeof prices.max !== 'number' || prices.min > prices.max) throw new Error('Invalid input');
if (!Number.isInteger(repair.quoteVersion) || repair.quoteVersion < 0) throw new Error('Invalid input');

// the customer's name and phone stop here: no step after this one needs them
const { id, state, price = null, quoteVersion } = repair;
return { json: { repair: { id, state, price, quoteVersion }, event, seen, prices } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { event } = $json;

const missing = [];
if (typeof event.key !== 'string' || event.key.trim() === '') missing.push('key');
if (!['quote', 'accept', 'refuse', 'finish', 'collect'].includes(event.type)) missing.push('type');
if (!['technician', 'customer', 'desk', 'model'].includes(event.by)) missing.push('by');
if (event.type === 'quote' && (typeof event.price !== 'number' || !Number.isFinite(event.price))) missing.push('price');
if (['accept', 'refuse'].includes(event.type) && !Number.isInteger(event.quoteVersion)) missing.push('quoteVersion');

return { json: { ...$json, missing } };`;
const STEP = String.raw`const { repair, event, missing } = $json;
if (missing.length > 0) return { json: $json };

// the whole life of a repair, on one screen (Monday)
const LIFE = {
  received: { quote: 'quoted' },
  quoted: { quote: 'quoted', accept: 'approved', refuse: 'refused' },
  approved: { finish: 'ready' },
  refused: { collect: 'collected' },
  ready: { collect: 'collected' },
  collected: {}
};
const next = LIFE[repair.state][event.type] || null;
const again = next === null && Object.values(LIFE).some(row => row[event.type] === repair.state);

return { json: { ...$json, next, again } };`;
const CHECK = String.raw`const { repair, event, prices, next, missing } = $json;
if (missing.length > 0) return { json: $json };

// who may do what. A model is on no line: it proposes, a person decides.
const MAY = { quote: 'technician', accept: 'customer', refuse: 'customer', finish: 'technician', collect: 'desk' };
let person = null;
if (event.by !== MAY[event.type]) person = event.by === 'model' ? 'a model proposes, a person decides' : 'not theirs to say';
else if (next !== null && event.type === 'quote' && (event.price < prices.min || event.price > prices.max)) person = 'the price is outside the list';

// "yes" — to WHICH price? An old link carries an old version
const oldLink = next !== null && ['accept', 'refuse'].includes(event.type) && event.quoteVersion !== repair.quoteVersion;

return { json: { ...$json, person, oldLink } };`;
const DECIDE = String.raw`const { event, seen, missing, next, again, person, oldLink } = $json;

let route = 'review';
let why = person;
if (missing.length === 0) {
  if (seen.includes(event.key)) route = 'repeat';
  else if (person !== null) route = 'person';
  else if (again) route = 'repeat';
  else if (next === null) { route = 'person'; why = 'not from here'; }
  else route = oldLink ? 'ask' : 'move';
}
return { json: { ...$json, route, why } };`;
const MOVE = String.raw`// save, then act: the new row AND the duties go to the database in one transaction
const { repair, event, next } = $json;
const quote = event.type === 'quote';
const price = quote ? event.price : repair.price;
const quoteVersion = quote ? repair.quoteVersion + 1 : repair.quoteVersion;

const DUTY = {
  quoted: 'send the customer the price and a new link',
  approved: 'tell the branch to start',
  refused: 'tell the branch to pack it',
  ready: 'tell the customer it is ready',
  collected: 'delete the photos after 90 days'
};
// a fixed key: the same duty twice is seen as the same duty
const duty = { key: [repair.id, next, quoteVersion].join(':'), what: DUTY[next] };
return { json: { status: 'moved', id: repair.id, state: next, price, quoteVersion, outbox: [duty] } };`;
const REPEAT = String.raw`// a double click, or a webhook sent again: a calm reply, and nothing happens twice
return { json: { status: 'repeat', id: $json.repair.id, state: $json.repair.state } };`;
const ASK = String.raw`// they answered an old price: show the one that holds now
const { id, price, quoteVersion } = $json.repair;
return { json: { status: 'ask', id, price, quoteVersion } };`;
const PERSON = String.raw`// the truth and the table disagree: never move it, never throw it away
return { json: { status: 'person', id: $json.repair.id, state: $json.repair.state, why: $json.why } };`;
const REVIEW = String.raw`// the fallback output: a fact is missing. Ask for it by name.
return { json: { status: 'review', id: $json.repair.id, ask: $json.missing } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Step', code: STEP },
  { name: 'Check', code: CHECK },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('move'), rule('repeat'), rule('ask'), rule('person')],
    outs: [[{ name: 'Move', code: MOVE }], [{ name: 'Repeat', code: REPEAT }], [{ name: 'Ask', code: ASK }], [{ name: 'Person', code: PERSON }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const ROW = { id: 'A-41', state: 'quoted', price: 300, quoteVersion: 2, customer: { name: 'Lina', phone: '0500000000' } };
const YES = { key: 'e-9', type: 'accept', by: 'customer', quoteVersion: 2 };
const body = (repair, event, more) => ({ repair: Object.assign({}, ROW, repair), event: Object.assign({}, YES, event), seen: ['e-1', 'e-2'], prices: { min: 80, max: 450 }, ...more });
const FIRST = body();
const NEW = { state: 'received', price: null, quoteVersion: 0 };
const QUOTE = { type: 'quote', by: 'technician', price: 300 };
const moved = (state, price, quoteVersion, what) => ({ status: 'moved', id: 'A-41', state, price, quoteVersion, outbox: [{ key: 'A-41:' + state + ':' + quoteVersion, what }] });
const repeat = state => ({ status: 'repeat', id: 'A-41', state });
const person = (state, why) => ({ status: 'person', id: 'A-41', state, why });
const review = (...ask) => ({ status: 'review', id: 'A-41', ask });
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const SEND = 'send the customer the price and a new link';
const CASES = [
  [FIRST, moved('approved', 300, 2, 'tell the branch to start')],
  [body(NEW, QUOTE), moved('quoted', 300, 1, SEND)],
  [body({}, { ...QUOTE, price: 250 }), moved('quoted', 250, 3, SEND)],
  [body({}, { type: 'refuse' }), moved('refused', 300, 2, 'tell the branch to pack it')],
  [body({ state: 'approved' }, { type: 'finish', by: 'technician' }), moved('ready', 300, 2, 'tell the customer it is ready')],
  [body({ state: 'ready' }, { type: 'collect', by: 'desk' }), moved('collected', 300, 2, 'delete the photos after 90 days')],
  [body({ state: 'refused' }, { type: 'collect', by: 'desk' }), moved('collected', 300, 2, 'delete the photos after 90 days')],
  [body({}, { key: 'e-1' }), repeat('quoted')],
  [body({ state: 'approved' }), repeat('approved')],
  [body({ state: 'collected' }, { type: 'collect', by: 'desk' }), repeat('collected')],
  [body({}, { quoteVersion: 1 }), { status: 'ask', id: 'A-41', price: 300, quoteVersion: 2 }],
  [body({}, { type: 'refuse', quoteVersion: 1 }), { status: 'ask', id: 'A-41', price: 300, quoteVersion: 2 }],
  [body({}, { type: 'finish', by: 'technician' }), person('quoted', 'not from here')],
  [body({ state: 'ready' }), person('ready', 'not from here')],
  [body(NEW, { ...QUOTE, by: 'model' }), person('received', 'a model proposes, a person decides')],
  [body({}, { by: 'technician' }), person('quoted', 'not theirs to say')],
  [body(NEW, { ...QUOTE, price: 0 }), person('received', 'the price is outside the list')],
  [body(NEW, { ...QUOTE, price: 450 }), moved('quoted', 450, 1, SEND)],
  [body(NEW, { ...QUOTE, price: '300' }), review('price')],
  [body({}, { quoteVersion: undefined }), review('quoteVersion')],
  [body({}, { key: ' ', type: 'explode', by: 'a stranger' }), review('key', 'type', 'by')],
  [body({ state: 'constructor' }), INVALID_REPLY],
  [body({}, {}, { seen: Array(501).fill('e-1') }), INVALID_REPLY],
  [body({}, {}, { prices: { min: 450, max: 80 } }), INVALID_REPLY],
  [{ repair: ROW, event: null, seen: [], prices: { min: 1, max: 2 } }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الرحلة والاختبار الأخير', 'The journey’s review and the last test'),
  goal: B('تراجع السنة كلها في صفحة، وتبني قلب ورشة الإصلاح: حدث يصل، فيُعرف هل ينتقل الجهاز، ومن يجب أن ينظر. ثم اختبار من كل الشهور. وبعده في صفحة الرحلة اختبار الشهر الأخير، وأسئلته من الأسابيع كلها.',
    'Review the whole year on a page, and build the repair shop’s heart: an event arrives, it becoming known whether the device moves, and who must look. Then a test from all the months. After it, on the journey’s page, the last month’s exam, its questions being from all the weeks.'),
  review: [
    B('الشهران 1 و2: محفّز، ثم عقد، ثم نتيجة. والبيانات قائمة عناصر، والتعبير يقرأ منها. وتعلّمت أن تسأل نظاماً آخر بـ HTTP، وأن تفتح باباً (Webhook) لا يصدّق ما يدخل منه قبل أن يفحصه.', 'Months 1 and 2: a trigger, then nodes, then a result. The data is a list of items, the expression reading from it. You learnt to ask another system by HTTP, and to open a door (a Webhook) believing nothing entering by it before checking.'),
    B('الشهران 3 و4: Code حين لا تكفي العقد، وطريق لكل حالة، وخطأ يصل إلى إنسان. ثم القاعدة: شرط `UNIQUE` يمنع التكرار أفضل من وعد، والملفات الكبيرة دفعات تُستأنف من حيث توقفت.', 'Months 3 and 4: Code when nodes are not enough, a road for each case, and an error reaching a person. Then the database: a `UNIQUE` condition prevents repeats better than a promise, large files being batches that resume from where they stopped.'),
    B('الشهران 5 و6: النموذج يقترح ولا يُصدَّق: شكل محدد، وفحص خارجه، وأدوات بأقل صلاحية. ثم خادمك أنت: Docker، ونسخة احتياطية جُرّبت استعادتها، ومفتاح تشفير محفوظ وحده، ومشروع سُلّم.', 'Months 5 and 6: the model proposes and is not believed: a set shape, a check outside it, tools with the least permission. Then your own server: Docker, a backup whose restore was tried, an encryption key kept apart, and a project handed over.'),
    B('الشهران 7 و8: وظيفة واحدة لكل Workflow، ومفتاح ثابت يجعل التكرار آمناً، وحجر لما لا نفهمه، وحالات اختبار قبل النشر. ثم أنظمة الناس: توقيع يُفحص على النص الخام، ورسائل بإذن، ومال يُحسب مرة.', 'Months 7 and 8: one job for each workflow, a fixed key making repeats safe, a quarantine for what we do not understand, and test cases before publishing. Then people’s systems: a signature checked on the raw text, messages with permission, and money counted once.'),
    B('الشهور 9 إلى 11: تقييم النموذج بأمثلة لا بانطباع، وعقدتك أنت بـ TypeScript، ثم القياس: لا رقم بلا تجربة. ثم أمان، وخصوصية، واستعادة بالساعة، وKubernetes نظرة عامة قلنا إننا لم نشغّلها.', 'Months 9 to 11: evaluating the model by examples, not an impression, your own node in TypeScript, then measuring: no number without a trial. Then security, privacy, a restore by the clock, and Kubernetes as an overview we said we did not run.'),
    B('الشهر 12: تبيع بلا وعد لا تملكه، وتخدم بوقت تفي به، وتقود بأسباب، وتختم بنظام يعيش بعدك. وخيط السنة كلها: ما جرّبته تقول إنك جربته، وما لم تجربه تقول ذلك أيضاً. إكمال الرحلة ليس شهادة معتمدة. الدليل هو ما بنيته.', 'Month 12: you sell with no promise you do not own, serve by a time you keep, lead with reasons, and close with a system living after you. The whole year’s thread: what you tried, you say you tried, and what you did not, you say that too. Finishing the journey is no accredited certificate. The proof is what you built.')
  ],
  project: B('المشروع الأخير: «مكتب الإصلاح». قلب ورشة هذا الأسبوع المخترعة: يصل حدث واحد لجهاز واحد، والمكتب يجيب: **ماذا يحدث الآن؟** **تنبيه:** `repair` و`seen` و`prices` تأتي هنا في الطلب للاختبار فقط: في النظام الحقيقي تُقرأ من قاعدتك، ولا يرسلها أحد. **Webhook** (POST، المسار `repair-desk`) يستقبل `repair` (`id`، و`state`، و`price`، و`quoteVersion`، و`customer`)، و`event` (`key`، و`type`، و`by`، ومع السعر `price`، ومع الجواب `quoteVersion`)، و`seen` (مفاتيح أحداث سابقة، 500 على الأكثر)، و`prices` (`min` و`max`). ثم: **Guard**: يفحص الشكل، **ويوقف اسم الزبون وهاتفه عنده**، ومخرج الخطأ إلى **Invalid**. **Complete**: أي حقيقة تنقص؟ **Step**: جدول الحالات (الاثنين)، وفيه يجوز تسعير جديد في حالة `quoted`. **Check**: من يحق له هذا الحدث (الفني يسعّر وينهي، والزبون يوافق أو يرفض، والمكتب يسلّم، **والنموذج لا يقرر شيئاً**)؟ وهل السعر داخل القائمة؟ وهل الموافقة على السعر الحالي؟ **Decide**: مكرر، ثم إنسان، ثم سؤال، ثم انتقال. **Switch** باسم **Route**: `move` و`repeat` و`ask` و`person`، ومخرجه الاحتياطي إلى **Review**. و`Move` يعيد السطر الجديد و`outbox`: الواجب بمفتاح ثابت، ليُكتبا معاً في معاملة واحدة.',
    'The last project: “The repair desk”. The heart of this week’s invented workshop: one event arrives for one device, the desk answering: **what happens now?** **Mind:** `repair`, `seen` and `prices` arrive in the request here for testing only: in the real system they are read from your database, nobody sending them. A **Webhook** (POST, path `repair-desk`) receives `repair` (`id`, `state`, `price`, `quoteVersion` and `customer`), `event` (`key`, `type`, `by`, with a price `price`, with an answer `quoteVersion`), `seen` (earlier events’ keys, 500 at most), and `prices` (`min` and `max`). Then: **Guard**: checks the shape, **stopping the customer’s name and phone at itself**, its error output going to **Invalid**. **Complete**: which fact lacks? **Step**: the table of states (Monday), in which a new pricing is allowed in the state `quoted`. **Check**: whose right is this event (the technician prices and finishes, the customer agrees or refuses, the desk hands over, **the model deciding nothing**)? Is the price inside the list? Is the agreement to the present price? **Decide**: a repeat, then a person, then asking, then moving. A **Switch** named **Route**: `move`, `repeat`, `ask` and `person`, its fallback output going to **Review**. `Move` returns the new row and `outbox`: the duty with a fixed key, both to be written in one transaction.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات الست والعشرين.', 'The “Check every case” button below passes all twenty-six cases.'),
    B('موافقة على السعر الحالي: `moved` إلى `approved`، وواجب مفتاحه `A-41:approved:2`.', 'Agreeing to the present price: `moved` to `approved`, a duty whose key is `A-41:approved:2`.'),
    B('الضغطة الثانية: `repeat`، بمفتاح معروف أو بحالة وصلنا إليها من قبل، ولا واجب جديد.', 'The second press: `repeat`, by a known key or a state already reached, with no new duty.'),
    B('موافقة من رابط قديم: `ask` ومعها السعر الحالي ونسخته.', 'Agreeing from an old link: `ask` with the present price and its version.'),
    B('«أُصلح» قبل الموافقة: `person`، والحالة لا تتغير.', '“Finished” before the agreement: `person`, the state not changing.'),
    B('نموذج يرسل سعراً: `person`، مهما كان السعر مناسباً.', 'A model sends a price: `person`, however suitable the price.'),
    B('اسم الزبون وهاتفه لا يظهران في أي رد، ولا في مخرج أي عقدة بعد Guard.', 'The customer’s name and phone appear in no reply, nor in any node’s output after Guard.'),
    B('في مجلد `w48`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/repair-desk.cases.json`، و`BRIEF.md` و`BUILD.md` و`QUALITY.md` و`DELIVERY.md` و`NEXT.md`، وكله في Git بوسم.', 'In the folder `w48`: the workflow exported and clean, its cases in `tests/repair-desk.cases.json`, `BRIEF.md`, `BUILD.md`, `QUALITY.md`, `DELIVERY.md` and `NEXT.md`, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (زبونة توافق على السعر الحالي)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/repair-desk -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر\n{"status":"moved","id":"A-41","state":"approved","price":300,"quoteVersion":2,"outbox":[{"key":"A-41:approved:2","what":"tell the branch to start"}]}\n\n# ثم اجعل quoteVersion في event يساوي 1: رابط قديم\n{"status":"ask","id":"A-41","price":300,"quoteVersion":2}',
    '# the file body.json (a customer agrees to the present price)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/repair-desk -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply\n{"status":"moved","id":"A-41","state":"approved","price":300,"quoteVersion":2,"outbox":[{"key":"A-41:approved:2","what":"tell the branch to start"}]}\n\n# then make quoteVersion in event equal to 1: an old link\n{"status":"ask","id":"A-41","price":300,"quoteVersion":2}'),
  pitfalls: [
    B('الحالة أو السعر يأتيان من المرسل في النظام الحقيقي: فيوافق الزبون على صفر.', 'The state or price comes from the sender in the real system: so the customer agrees to zero.'),
    B('الجدول موزع على عقد IF: ففي الشهر الثالث لا يعرف أحد ما الممكن.', 'The table is spread over IF nodes: so in the third month nobody knows what is possible.'),
    B('الحدث في غير مكانه يُرمى بصمت: والجهاز على طاولة الفني فعلاً.', 'The event out of its place is thrown away silently: the device being truly on the technician’s table.'),
    B('الواجب بلا مفتاح ثابت: فالرسالة نفسها مرتين لا تُعرف.', 'The duty has no fixed key: so the same message twice is not recognised.'),
    B('الحفظ في معاملة والواجب في أخرى: والتوقف بينهما يضيع الرسالة.', 'The saving in one transaction and the duty in another: the stop between them losing the message.'),
    B('`UPDATE` بلا شرط الحالة والنسخة: فحدثان معاً يمران معاً.', 'An `UPDATE` without the state and version condition: so two events together pass together.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `repair-desk`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: أربع عقد **Code** متتابعة: `Complete`، ثم `Step`، ثم `Check`، ثم `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `move`، يساوي `repeat`، يساوي `ask`، يساوي `person`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Move`، **Code** `Repeat`، **Code** `Ask`، **Code** `Person`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.\n8. في مشروعك الحقيقي: قبل Guard عقدة Postgres تقرأ السطر، وبعد Move معاملة واحدة تكتب السطر بشرط الحالة والنسخة، ومعه الواجب.',
    '1. **Webhook**: POST, Path `repair-desk`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: four **Code** nodes in a row: `Complete`, then `Step`, then `Check`, then `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `move`, equals `repeat`, equals `ask`, equals `person`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Move`, a **Code** node `Repeat`, a **Code** node `Ask`, a **Code** node `Person`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.\n8. In your real project: before Guard a Postgres node reads the row, and after Move one transaction writes the row under the state and version condition, with the duty beside it.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nStep (Code; after Complete):\n\n' + STEP + '\n\n\nCheck (Code; after Step):\n\n' + CHECK + '\n\n\nDecide (Code; after Check):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals move · equals repeat · equals ask · equals person; Options → Fallback Output = Extra Output\n\n\nMove (Code; output 1):\n\n' + MOVE + '\n\n\nRepeat (Code; output 2):\n\n' + REPEAT + '\n\n\nAsk (Code; output 3):\n\n' + ASK + '\n\n\nPerson (Code; output 4):\n\n' + PERSON + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w48proj', path: 'repair-desk', t: B('مكتب الإصلاح', 'The repair desk'), sol: SOL, cases: CASES },
  test: [
    T(B('باب استقبل طلباً ولم يستطع حفظه لأن القاعدة متوقفة. أي رمز HTTP يقول «لست متاحاً الآن، حاول لاحقاً»؟ (رقم)', 'A door received a request and could not store it as the database is down. Which HTTP code says “not available now, try later”? (A number.)'),
      ['503', '503 service unavailable'], B('503، فيعرف المرسل أن عليه أن يعيد المحاولة. أما 200 فوعد بشيء لم نحفظه، ولن يعود به أحد.', '503, so the sender knows to try again. A 200 is a promise of a thing we did not store, nobody bringing it back.')),
    T(B('اكتب التعبير الذي يقرأ الحقل `email` من العنصر الحالي في n8n، بالأقواس.', 'Type the expression reading the field `email` from the present item in n8n, with the braces.'),
      ['{{ $json.email }}', '{{$json.email}}', '={{ $json.email }}', '={{$json.email}}'], B('`{{ $json.email }}`: أول ما تعلمته، وما زلت تستعمله كل يوم.', '`{{ $json.email }}`: the first you learnt, still used each day.'), { cs: 1 }),
    T(B('في مكتب الإصلاح: الحالة `ready`، ووصل `collect` من `desk`. ما الحالة الجديدة؟', 'In the repair desk: the state is `ready`, a `collect` arriving from `desk`. What is the new state?'),
      ['collected'], B('`collected`: نهاية مقصودة، ومعها واجب حذف الصور.', '`collected`: an intended end, with the duty of deleting the photos.'), { cs: 1 }),
    T(B('زر ضُغط مرتين، وخُصم المال مرة واحدة. اكتب بالإنجليزية (كلمة) اسم الصفة التي تجعل التكرار آمناً.', 'A button was pressed twice, the money taken once. Type (one word) the name of the property making repeats safe.'),
      ['idempotency', 'idempotent', 'idempotence'], B('idempotency: مفتاح ثابت لكل عمل، وقيد في القاعدة يرفض الثاني.', 'Idempotency: a fixed key for each action, a constraint in the database refusing the second.')),
    T(B('آخر نسخة احتياطية الساعة 2، والعطل الساعة 5. كم ساعة من البيانات قد تضيع على الأكثر؟ (رقم)', 'The last backup is at 2, the failure at 5. How many hours of data may be lost at most? (A number.)'),
      ['3', 'three'], B('ثلاث. إن كان هذا كثيراً على العميل، فالنسخ أكثر تكراراً: هذا هو RPO.', 'Three. When this is too much for the client, back up more often: this is the RPO.')),
    T(B('اكتب أمر SQL (كلمة واحدة) الذي يثبّت المعاملة بعد `BEGIN`.', 'Type the SQL command (one word) that settles the transaction after `BEGIN`.'),
      ['COMMIT', 'COMMIT;'], B('`COMMIT`. وقبله، كل شيء كأنه لم يكن إن حدث خطأ: `ROLLBACK`.', '`COMMIT`. Before it, all is as if it never was should an error happen: `ROLLBACK`.')),
    T(B('في المتطلب «يرد خلال ثانيتين، مع 30 طلباً في الدقيقة»، ينقص جزء واحد من الأربعة. أكمل بالإنجليزية: how we … it', 'In the requirement “replies within 2 seconds, at 30 requests a minute”, one part of the four is lacking. Complete: how we … it'),
      ['check', 'test', 'measure', 'verify'], B('كيف نفحصه: سكربت الحمل. بلا ذلك هو أمنية.', 'How we check it: the load script. Without that it is a wish.')),
    O(B('رتّب ما يفعله باب جيد مع Webhook من مزوّد دفع.', 'Put what a good door does with a payment provider’s Webhook in order.'),
      [B('يفحص التوقيع على النص الخام', 'Checks the signature on the raw text'), B('يحفظ الحدث بمفتاحه', 'Stores the event with its key'), B('يرد 200 بسرعة', 'Replies 200 quickly'), B('يعالجه في الخلفية', 'Processes it in the background'), B('يضع علامة: تم', 'Marks it: done')],
      B('والرد بعد الحفظ، لا قبله ولا بعد العمل كله.', 'The reply comes after storing, neither before it nor after the whole work.')),
    O(B('رتّب رحلة مشروع التخرج.', 'Put the capstone’s journey in order.'),
      [B('صفحة، ومتطلبات يفحصها غريب', 'A page, and requirements a stranger checks'), B('هيكل يمشي من أوله إلى آخره', 'A skeleton walking from first to last'), B('شرائح يجرّبها إنسان', 'Slices a person tries'), B('أدلة وتجارب كسر', 'Proofs and failure drills'), B('القديم بجانب الجديد، ثم فرع بعد فرع', 'The old beside the new, then branch after branch')],
      B('كل خطوة تكشف ما تخفيه التي قبلها. ثم رقم «بعد» بأمانة، وعرض من عشر دقائق، وخطة سنة.', 'Each step reveals what the one before it hides. Then the “after” number honestly, a ten-minute presentation, and a year’s plan.')),
    O(B('مفتاح سري ظهر في مستودع عام. رتّب ما تفعله.', 'A secret key appeared in a public repository. Put what you do in order.'),
      [B('ألغيه عند مزوّده', 'Revoke it at its provider'), B('أضع مفتاحاً جديداً في الاعتمادات', 'Put a new key in the credentials'), B('أبحث في السجلات: هل استُعمل؟', 'Search the logs: was it used?'), B('أنظف الملف وتاريخه', 'Clean the file and its history'), B('أضيف فحصاً يمنع تكراره', 'Add a check preventing its repeating')],
      B('والحذف وحده لا يكفي: نُسخ في الدقيقة الأولى.', 'Deleting alone is not enough: it was copied in the first minute.')),
    Q(B('عقدة خرج منها 0 عنصر. ماذا يحدث للعقدة التالية في الوضع العادي؟', 'A node gave out 0 items. What happens to the next node by default?'),
      [B('لا تعمل', 'It does not run'), B('تعمل مرة واحدة بعنصر فارغ دائماً', 'It always runs once with an empty item'), B('ترمي خطأ', 'It throws an error'), B('تعيد العقدة السابقة', 'It repeats the previous node')],
      B('ولهذا يوجد إعداد Always Output Data، ولهذا قد يقف Workflow بلا خطأ.', 'This is why the setting Always Output Data exists, and why a workflow may stop with no error.')),
    Q(B('Workflow يعمل كل يوم الساعة 9، فأرسل الساعة 12. ما أول ما تفحصه؟', 'A workflow runs daily at 9, yet it sent at 12. What do you check first?'),
      [B('المنطقة الزمنية', 'The time zone'), B('سرعة الإنترنت عند العميل في الصباح', 'The client’s internet speed in the morning'), B('عدد العقد', 'The nodes’ count'), B('لون العقدة', 'The node’s colour')],
      B('فرق ثابت بالساعات يكاد يكون دائماً منطقة زمنية: للـ Workflow أو للخادم.', 'A fixed difference in hours is almost always a time zone: the workflow’s or the server’s.')),
    Q(B('API يعيد 100 سجل في الصفحة، وأنت قرأت 100 بالضبط وتوقفت. ما الخطر؟', 'An API returns 100 records a page, and you read exactly 100 then stopped. What is the danger?'),
      [B('هناك صفحات أخرى لم تقرأها', 'There are other pages you did not read'), B('السجلات مكررة لأن العدد مئة كامل', 'The records are repeated as the count is a whole hundred'), B('المفتاح انتهى', 'The key expired'), B('البيانات قديمة', 'The data is old')],
      B('عدد يساوي حجم الصفحة تماماً هو جرس: اقرأ حتى تقل الصفحة أو ينتهي الرابط.', 'A count exactly equal to the page size is a bell: read until a page is short or the link ends.')),
    Q(B('المزوّد رد 429. ما التصرف؟', 'The provider replied 429. What do you do?'),
      [B('أنتظر ثم أعيد، بفاصل يكبر', 'Wait then retry, with a growing gap'), B('أعيد فوراً عشر مرات حتى يقبل', 'Retry at once ten times until it accepts'), B('أغيّر المفتاح', 'Change the key'), B('أحذف الطلب', 'Delete the request')],
      B('وإن أرسل `Retry-After` فاحترمه. الإعادة الفورية تزيد الأمر سوءاً.', 'When it sends `Retry-After`, respect it. Retrying at once makes it worse.')),
    Q(B('رد 401 من API كان يعمل أمس. هل تنفع الإعادة؟', 'A 401 from an API that worked yesterday. Does retrying help?'),
      [B('لا: الاعتماد يحتاج إصلاحاً', 'No: the credential needs repairing'), B('نعم، بفاصل يكبر حتى خمس مرات على الأقل', 'Yes, with a growing gap, at least five times'), B('نعم، من خادم آخر', 'Yes, from another server'), B('نعم، في الليل', 'Yes, at night')],
      B('الخطأ الدائم يُخبَر به إنسان. والمؤقت (429 و503) يُعاد.', 'A lasting error is told to a person. A passing one (429 and 503) is retried.')),
    Q(B('كود يقرأ `$json.customer.phone` وبعض الطلبات بلا `customer`. أي كتابة آمنة؟', 'Code reads `$json.customer.phone`, some requests having no `customer`. Which writing is safe?'),
      [B('`$json.customer?.phone`', '`$json.customer?.phone`'), B('`$json.customer.phone || "none"`', '`$json.customer.phone || "none"`'), B('`$json["customer.phone"]`', '`$json["customer.phone"]`'), B('`$json.phone.customer`', '`$json.phone.customer`')],
      B('`?.` يعيد `undefined` بهدوء حين لا يوجد `customer`. والثانية ترمي خطأ قبل أن تصل إلى `||`.', '`?.` calmly returns `undefined` when there is no `customer`. The second throws an error before reaching `||`.')),
    Q(B('كيف تمنع سطرين بالرقم نفسه في جدول الطلبات، مهما حدث في الـ Workflow؟', 'How do you prevent two rows with the same number in the orders table, whatever happens in the workflow?'),
      [B('قيد `UNIQUE` في القاعدة', 'A `UNIQUE` constraint in the database'), B('عقدة IF تبحث عن الرقم قبل كل إضافة', 'An IF node looking for the number before each insertion'), B('ملاحظة على اللوحة', 'A note on the canvas'), B('إيقاف التنفيذ المتزامن', 'Forbidding parallel executions')],
      B('بين البحث والإضافة قد يدخل غيرك. والقيد لا ينام.', 'Between the search and insertion another may enter. The constraint does not sleep.')),
    Q(B('استعلام يضع كلام المستخدم داخل نص SQL مباشرة. ما الصحيح؟', 'A query puts the user’s words directly inside the SQL text. What is right?'),
      [B('معاملات: `$1` والقيمة منفصلة', 'Parameters: `$1`, the value being apart'), B('حذف كل علامات الاقتباس من كلام المستخدم أولاً', 'Removing all quote marks from the user’s words first'), B('كلمة سر أطول للقاعدة', 'A longer database password'), B('لا بأس في الداخل', 'It is fine internally')],
      B('القيمة المنفصلة لا تصير أمراً أبداً. والتنظيف اليدوي ينسى شيئاً دائماً.', 'A value kept apart never becomes a command. Cleaning by hand always forgets something.')),
    Q(B('استيراد مليون سطر توقف عند 600 ألف. ما التصميم الذي يكمل من مكانه؟', 'Importing a million rows stopped at 600 thousand. Which design goes on from its place?'),
      [B('دفعات، وعلامة محفوظة بعد كل دفعة', 'Batches, with a mark stored after each'), B('خادم بذاكرة أكبر يحمل الملف كله دفعة واحدة', 'A server with more memory holding the whole file at once'), B('تشغيله في الليل', 'Running it at night'), B('البدء من الصفر دائماً', 'Always starting from zero')],
      B('ومع مفتاح لكل سطر، فإعادة الدفعة الأخيرة لا تكرر شيئاً.', 'With a key for each row, repeating the last batch repeats nothing.')),
    Q(B('طلبت من النموذج JSON، فرد: «بالتأكيد! إليك…». أين الإصلاح؟', 'You asked the model for JSON, and it replied: “Sure! Here is…”. Where is the repair?'),
      [B('في الفحص بعده: شكل محدد أو رفض', 'In the check after it: a set shape or a refusal'), B('في تكرار الطلب بأحرف كبيرة حتى يفهم المطلوب', 'In repeating the request in capital letters until it understands'), B('في زيادة الحرارة', 'In raising the temperature'), B('لا يمكن إصلاحه', 'It cannot be repaired')],
      B('مخرج منظم يقلل ذلك، والفحص خارجه يبقى: النموذج مدخل لا يُصدَّق.', 'A structured output lessens it, the check outside it staying: the model is an input not to be believed.')),
    Q(B('وكيل عنده أداة `delete_customer`. ما القاعدة؟', 'An agent has a tool `delete_customer`. What is the rule?'),
      [B('أقل صلاحية، وإنسان يوافق', 'The least permission, a person agreeing'), B('جملة قوية في التعليمات تطلب منه الحذر الشديد', 'A strong sentence in the instructions asking for great care'), B('نموذج أحدث', 'A newer model'), B('إخفاء اسم الأداة', 'Hiding the tool’s name')],
      B('ما لا يملكه لا يخطئ فيه. وما لا رجعة فيه ينتظر إنساناً.', 'What it does not have it cannot misuse. What has no way back waits for a person.')),
    Q(B('نظام RAG أجاب بثقة عن سؤال ليس في الوثائق. ما الذي نقص؟', 'A RAG system answered confidently a question not in the documents. What was lacking?'),
      [B('حد يقول: لا أجد، فلا أجيب', 'A limit saying: I do not find it, so I do not answer'), B('وثائق أكثر حتى يصير كل سؤال ممكن مغطى', 'More documents until every possible question is covered'), B('أسلوب ألطف', 'A kinder style'), B('قاعدة أسرع', 'A faster database')],
      B('درجة تشابه دنيا، ومصدر مع كل جواب، و«لا أعرف» جواب صحيح.', 'A least similarity, a source with each answer, “I do not know” being a right answer.')),
    Q(B('نسخة احتياطية كاملة لقاعدة n8n، ومفتاح التشفير ضاع. ما الذي خسرته؟', 'A whole backup of n8n’s database, the encryption key being lost. What did you lose?'),
      [B('الاعتمادات: لا تُفك', 'The credentials: they cannot be decrypted'), B('لا شيء، فالقاعدة فيها المفتاح دائماً', 'Nothing, the database always holding the key'), B('أسماء الـ Workflows', 'The workflows’ names'), B('المستخدمين فقط', 'The users only')],
      B('المفتاح يُحفظ وحده، في مكان آخر، وتُجرَّب الاستعادة بهما معاً.', 'The key is kept apart, elsewhere, the restore tried with both together.')),
    Q(B('الخدمة الخارجية متوقفة منذ عشر دقائق، وكل طلب ينتظر 30 ثانية ثم يفشل. ما النمط؟', 'The outside service has been down for ten minutes, each request waiting 30 seconds then failing. Which pattern?'),
      [B('قاطع دائرة: توقف مؤقتاً ثم جرّب', 'A circuit breaker: stop for a while then try'), B('زيادة المهلة إلى خمس دقائق حتى تعود الخدمة', 'Raising the timeout to five minutes until the service is back'), B('حذف العقدة', 'Deleting the node'), B('عامل إضافي', 'Another worker')],
      B('لا ينتظر كل طلب 30 ثانية بلا فائدة. وما لم يُرسل ينتظر في صف ولا يضيع، حتى تنجح تجربة واحدة.', 'No request waits 30 seconds for nothing. What was not sent waits in a queue, not lost, until one trial passes.')),
    Q(B('رسالة لا يستطيع نظامك فهمها، وتفشل كل مرة. أين تذهب؟', 'A message your system cannot understand, failing each time. Where does it go?'),
      [B('إلى الحجر، ويُخبَر إنسان', 'To quarantine, a person being told'), B('تعاد كل دقيقة حتى تنجح في يوم من الأيام', 'Retried each minute until it succeeds one day'), B('تُحذف', 'Deleted'), B('إلى رسائل العميل', 'To the client’s inbox')],
      B('فلا توقف ما بعدها، ولا تضيع، ويراها من يستطيع أن يفهمها.', 'So it neither stops those after it nor is lost, seen by whoever can understand it.')),
    Q(B('توقيع الـ Webhook لا يطابق أبداً، والسر صحيح. ما الأرجح؟', 'The Webhook’s signature never matches, the secret being right. What is most likely?'),
      [B('حُسب على نص أعيدت كتابته لا الخام', 'It was computed on rewritten text, not the raw'), B('المزوّد يستعمل خوارزمية سرية لا يعلن عنها أبداً', 'The provider uses a secret algorithm it never announces'), B('الشبكة بطيئة', 'The network is slow'), B('السر طويل', 'The secret is long')],
      B('مسافة واحدة تتغير حين يُقرأ JSON ثم يُكتب، فيتغير التوقيع كله.', 'One space changes when JSON is read then written, so the whole signature changes.')),
    Q(B('زبون كتب «أوقفوا الرسائل». متى نتوقف؟', 'A customer wrote “stop the messages”. When do we stop?'),
      [B('الآن، وفي كل القنوات التسويقية', 'Now, in all marketing channels'), B('بعد انتهاء الحملة الحالية التي دفعنا ثمنها', 'After the present campaign we paid for ends'), B('بعد أن نسأله لماذا', 'After asking them why'), B('في السنة القادمة', 'Next year')],
      B('والعلامة على جهة الاتصال نفسها، قبل أي إرسال، لا في الحملة.', 'The mark being on the contact itself, before any sending, not in the campaign.')),
    Q(B('غيّرت الـ prompt، والإجابات «تبدو أفضل». كيف تتأكد؟', 'You changed the prompt, the answers “seeming better”. How do you make sure?'),
      [B('مجموعة أمثلة ثابتة، قبل وبعد', 'A fixed set of examples, before and after'), B('أقرأ ثلاث إجابات أخرى وأسأل نفسي ثانية', 'I read three more answers and ask myself again'), B('أسأل النموذج نفسه', 'I ask the model itself'), B('أنتظر الشكاوى', 'I wait for complaints')],
      B('وفيها الحالات التي كانت تنجح: التحسن في مكان قد يكسر آخر.', 'Holding the cases that used to pass: improving one place may break another.')),
    Q(B('وضع الصف (queue mode) مع ثلاثة عمال. من يستقبل الـ Webhook ومن ينفّذ؟', 'Queue mode with three workers. Who receives the Webhook, and who executes?'),
      [B('الرئيسي يستقبل، والعمال ينفّذون', 'The main receives, the workers execute'), B('كل عامل يستقبل وينفّذ وحده بلا Redis', 'Each worker receives and executes alone without Redis'), B('Redis ينفّذ', 'Redis executes'), B('المتصفح', 'The browser')],
      B('وRedis بينهما يحمل الأرقام. وكل العمال يحتاجون مفتاح التشفير نفسه.', 'Redis between them carries the numbers. All workers need the same encryption key.')),
    Q(B('المتوسط 300 مللي ثانية، وناس يشتكون من البطء. أي رقم تنظر إليه؟', 'The average is 300 milliseconds, people complaining of slowness. Which number do you look at?'),
      [B('p95: ما يراه الأبطأ', 'p95: what the slowest see'), B('المتوسط لفترة أطول حتى يصير الرقم أدق', 'The average over a longer period until it is more exact'), B('أسرع طلب', 'The fastest request'), B('عدد العقد', 'The nodes’ count')],
      B('متوسط جيد يخفي واحداً من كل عشرين ينتظر عشر ثوانٍ.', 'A good average hides one in twenty waiting ten seconds.')),
    Q(B('تنبيه يرن كل ليلة، ولا أحد يفعل شيئاً. ما مصيره؟', 'An alert rings each night, nobody doing anything. What is its fate?'),
      [B('يُصلح سببه أو يُحذف', 'Its cause is repaired, or it is removed'), B('يبقى، فزيادة التنبيهات أمان إضافي للفريق', 'It stays, more alerts being extra safety for the team'), B('يُرفع صوته', 'It is made louder'), B('يُرسل للجميع', 'It is sent to all')],
      B('التنبيه الذي لا يُفعل معه شيء يعلّم الناس أن يتجاهلوا الذي بعده.', 'An alert with nothing to do teaches people to ignore the one after it.')),
    Q(B('أي بيانات لا تحتاج أن تحميها؟', 'Which data do you not need to protect?'),
      [B('التي لم تجمعها أصلاً', 'What you never collected'), B('التي أخفيت اسم صاحبها فقط وتركت هاتفه', 'What had only the name hidden, the phone left'), B('القديمة', 'The old'), B('التي في السجلات', 'What is in the logs')],
      B('اسأل عن كل حقل: ما الذي سيتوقف لو لم نأخذه؟', 'Ask of each field: what would stop were we not to take it?')),
    Q(B('زبون سابق يطلب حذف بياناته. أين تبحث، غير الجدول الرئيسي؟', 'A former customer asks for their data’s deletion. Where do you look, besides the main table?'),
      [B('التنفيذات، والسجلات، والملفات، والأطراف الأخرى', 'Executions, logs, files, and other parties'), B('لا مكان آخر، فالجدول الرئيسي هو النظام كله دائماً', 'Nowhere else, the main table always being the whole system'), B('المتصفح', 'The browser'), B('لوحة المفاتيح', 'The keyboard')],
      B('خريطة البيانات (الأسبوع 42) تجيب في دقيقة. وبلا خريطة تخمّن.', 'The data map (week 42) answers in a minute. Without a map you guess.')),
    Q(B('عميل يسأل: «كم سيوفر هذا؟» ولم تقس شيئاً. ماذا تقول؟', 'A client asks: “how much will this save?”, you having measured nothing. What do you say?'),
      [B('نقيس أسبوعاً أولاً، ثم أجيبك', 'We measure a week first, then I answer you'), B('ثمانين بالمئة، فهذا ما تذكره أغلب المواقع والإعلانات', 'Eighty percent, this being what most sites and adverts mention'), B('لا أحد يعرف أبداً', 'Nobody ever knows'), B('كثيراً جداً', 'Very much')],
      B('وتصير أسبوع القياس أول شيء تبيعه، وأساس رقم «بعد».', 'The measuring week becomes the first thing you sell, and the ground of the “after” number.')),
    Q(B('زميل جديد يسأل: لماذا الحالة في Postgres لا في تنفيذ ينتظر؟ أين الجواب؟', 'A new colleague asks: why is the state in Postgres, not in a waiting execution? Where is the answer?'),
      [B('في سجل القرار، ومعه ثمنه', 'In the decision record, with its price'), B('في ذاكرة من بناه، ونتصل به حين نحتاج', 'In its builder’s memory, calling them when needed'), B('في اسم العقدة', 'In the node’s name'), B('لا جواب', 'There is none')],
      B('السياق، والقرار، وما صار أسهل، وما صار أصعب، وما رفضناه.', 'The context, the decision, what became easier, what became harder, and what we refused.')),
    Q(B('في مكتب الإصلاح: وصل `accept` بـ`quoteVersion` يساوي 1، والحالي 2. ما الرد؟', 'In the repair desk: an `accept` arrived with `quoteVersion` equal to 1, the present being 2. What is the reply?'),
      [B('`ask`، بالسعر الحالي', '`ask`, with the present price'), B('`moved` إلى `approved`، فالزبون قال نعم على أي حال', '`moved` to `approved`, the customer having said yes anyway'), B('`repeat`', '`repeat`'), B('`invalid`', '`invalid`')],
      B('قال نعم لسعر لم يعد موجوداً. فلا ننقله، ولا نرفضه: نريه السعر الحالي ونسأله ثانية.', 'They said yes to a price no longer there. So we neither move it nor refuse: we show the present price and ask again.')),
    Q(B('في مكتب الإصلاح: لماذا يتوقف اسم الزبون وهاتفه عند Guard؟', 'In the repair desk: why do the customer’s name and phone stop at Guard?'),
      [B('لا خطوة بعده تحتاجهما', 'No step after it needs them'), B('لأن عقدة Code لا تستطيع أن تمرر نصوصاً عربية', 'As the Code node cannot pass Arabic texts on'), B('لتقليل الحجم', 'To lessen the size'), B('خطأ في الحل', 'A mistake in the solution')],
      B('ما لا يمر لا يظهر في سجل ولا في لقطة شاشة. والواجب يحمل رقم الجهاز فقط.', 'What does not pass appears in no log or screenshot. The duty carries only the device’s number.')),
    Q(B('توقف الخادم بين حفظ الحالة وإرسال الرسالة، ولم تضع الرسالة. لماذا؟', 'The server stopped between saving the state and sending the message, the message not being lost. Why?'),
      [B('الواجب كُتب مع الحالة في معاملة واحدة', 'The duty was written with the state in one transaction'), B('n8n يعيد وحده كل عقدة توقفت في منتصفها دائماً', 'n8n always repeats by itself each node stopped midway'), B('المزوّد خمّن', 'The provider guessed'), B('حظ', 'Luck')],
      B('والـ Workflow الثاني يجده حين يعود. وقد يرسله مرتين: فله مفتاح.', 'The second workflow finds it when back. It may send it twice: so it has a key.')),
    Q(B('الاستعادة جُرّبت قبل تغيير القاعدة. ماذا تكتب في مصفوفة القبول؟', 'The restore was tried before the database’s change. What do you write in the acceptance matrix?'),
      [B('دليل قديم: يُعاد', 'An old proof: to be repeated'), B('تم، فقد نجحت مرة وهذا يكفي للتسليم', 'Done, having passed once, which is enough to hand over'), B('لا ينطبق', 'Not applicable'), B('فشلت', 'It failed')],
      B('لم تفشل، ولم تثبت. والفرق بين الاثنين هو ما يجعل الجدول صادقاً.', 'It did not fail, nor is it proved. The difference between the two makes the table honest.')),
    Q(B('أسبوعان من التشغيل المتوازي، ولا أحد قارن. ما قيمتهما؟', 'Two weeks of a parallel run, nobody having compared. What are they worth?'),
      [B('عمل مضاعف بلا دليل', 'Double work with no proof'), B('دليل قوي، لأن أحداً لم يشتكِ طوال الأسبوعين', 'A strong proof, as nobody complained in both weeks'), B('تدريب ممتاز للموظفين', 'Excellent training for the employees'), B('سبب لأسبوعين آخرين', 'A reason for two more weeks')],
      B('المقارنة كل مساء هي الفائدة كلها. وكل فرق قصة عن المكان.', 'The comparison each evening is the whole use. Each difference being a story of the place.')),
    Q(B('أنهيت الرحلة. أي جملة تستطيع أن تقولها بصدق؟', 'You finished the journey. Which sentence can you say honestly?'),
      [B('بنيت نظاماً، وهذه حالاته وأدلته', 'I built a system, here are its cases and proofs'), B('أنا خبير معتمد، فقد أنهيت 48 أسبوعاً كاملة من الدراسة', 'I am a certified expert, having finished 48 whole weeks of study'), B('أعرف كل شيء في n8n', 'I know all of n8n'), B('لن يتوقف نظامي أبداً', 'My system will never stop')],
      B('ومعها: «وهذا ما لا أعرفه بعد». الجملتان معاً هما المهنة.', 'With it: “and this is what I do not know yet”. The two together are the profession.')),
    Q(B('ما خيط السنة كلها؟', 'What is the whole year’s thread?'),
      [B('جرّب، ثم قل ما جربته وما لم تجربه', 'Try, then say what you tried and what you did not'), B('احفظ أسماء كل العقد حتى لا تحتاج إلى الوثائق', 'Memorise all the nodes’ names so you need no documentation'), B('الأسرع يفوز', 'The fastest wins'), B('الأداة أهم من المشكلة', 'The tool matters more than the problem')],
      B('الأدوات ستتغير. وهذه العادة ستبقى معك في أي أداة بعدها. مبارك: ابدأ الآن.', 'The tools will change. This habit will stay with you in any tool after. Well done: now begin.'))
  ]
};
