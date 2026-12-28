// n8n week 42, day 6 — the week's review, the project "the request desk", and the 42-question test.
// The project decides nothing legal. It records what a person asked (to see, to correct or to delete
// their data), computes the due date from a period that ARRIVES IN THE REQUEST (the period is a legal fact
// read from the text; the code holds no law), and says what the next step is: forward it to the client,
// verify the identity, finish the search, or answer. It deletes nothing and sends nothing: a person does
// that. "One month" is computed as the same day number in the next month, or that month's last day: our
// choice, the earlier reading, not a ruling. The legal statements in the review and the test are the ones
// checked on 2026-12-28 against the official texts (see the days' notes); this is NOT legal advice.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { request } = $json.body;

// ---- a desk that cannot read the request records nothing ----
if (request === null || typeof request !== 'object' || Array.isArray(request)) throw new Error('Invalid input');

return { json: { request } };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const COMPLETE = String.raw`const { request } = $json;

// a desk decides on facts. A fact nobody wrote is not "fine": it is missing.
const isDate = text => typeof text === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(text)
  && !Number.isNaN(Date.parse(text + 'T00:00:00Z'))
  && new Date(text + 'T00:00:00Z').toISOString().slice(0, 10) === text;

const missing = [];
if (!['access', 'correction', 'deletion'].includes(request.kind)) missing.push('kind');
if (!isDate(request.received)) missing.push('received');
if (!isDate(request.today)) missing.push('today');

// the period is read from the law's text by a person and arrives here: the code holds no law
const rule = request.rule;
const ruleOk = rule !== null && typeof rule === 'object'
  && ['days', 'months', 'workingDays'].includes(rule.unit) && Number.isInteger(rule.n) && rule.n > 0 && rule.n <= 1000;   // it drives a loop: a ceiling
if (!ruleOk) missing.push('rule');
else if (rule.unit === 'workingDays') {
  const off = request.weekend;
  if (!Array.isArray(off) || [0, 1, 2, 3, 4, 5, 6].every(day => off.includes(day))) missing.push('weekend');
  // read once for every day of the clock: more than 300 dates is not a list of holidays
  if (Array.isArray(request.holidays) && request.holidays.length > 300) missing.push('holidays');
}

if (!['controller', 'processor'].includes(request.role)) missing.push('role');
if (request.role === 'controller') {
  if (typeof request.verified !== 'boolean') missing.push('verified');
  if (!Array.isArray(request.places)) missing.push('places');
}

return { json: { request, missing } };`;
const CLOCK = String.raw`const { request, missing } = $json;
if (missing.length > 0) return { json: $json };

// the clock starts on the day the request ARRIVED (Tuesday)
const DAY = 86400000;
const iso = date => date.toISOString().slice(0, 10);
const start = new Date(request.received + 'T00:00:00Z');
const { unit, n } = request.rule;

let due;
if (unit === 'days') {
  due = new Date(start.getTime() + n * DAY);
} else if (unit === 'months') {
  const year = start.getUTCFullYear();
  const month = start.getUTCMonth() + n;
  const last = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  due = new Date(Date.UTC(year, month, Math.min(start.getUTCDate(), last)));
} else {
  const closed = Array.isArray(request.holidays) ? request.holidays : [];
  due = start;
  let left = n;
  while (left > 0) {
    due = new Date(due.getTime() + DAY);
    if (!request.weekend.includes(due.getUTCDay()) && !closed.includes(iso(due))) left -= 1;
  }
}

const daysLeft = Math.round((due.getTime() - Date.parse(request.today + 'T00:00:00Z')) / DAY);

return { json: { ...$json, due: iso(due), daysLeft, late: daysLeft < 0 } };`;
const PLACES = String.raw`const { request, missing } = $json;
if (missing.length > 0 || request.role !== 'controller') return { json: $json };

// where the person is (Tuesday), and what happens to each place on a deletion
const text = value => typeof value === 'string' && value.trim() !== '';
const found = [];
const notSearched = [];
const plan = { remove: [], keep: [], wait: [], unknown: [] };

for (const item of request.places) {
  if (item === null || typeof item !== 'object') { notSearched.push(String(item)); continue; }
  if (typeof item.found !== 'boolean') { notSearched.push(item.place); continue; }
  if (item.found === false) continue;
  found.push(item.place);
  if (request.kind !== 'deletion') continue;

  if (text(item.keepReason)) plan.keep.push({ place: item.place, reason: item.keepReason });
  else if (item.canDelete === true) plan.remove.push(item.place);
  else if (typeof item.goneInDays === 'number' && item.goneInDays > 0) plan.wait.push({ place: item.place, days: item.goneInDays });
  else plan.unknown.push(item.place);
}

return { json: { ...$json, found, notSearched, plan } };`;
const DECIDE = String.raw`const { request, missing } = $json;

// one next step. Whatever is not named here goes to the Switch's fallback: a person reviews.
let route = 'review';
if (missing.length === 0) {
  if (request.role === 'processor') route = 'forward';
  else if (request.verified === false) route = 'verify';
  else if ($json.notSearched.length > 0 || $json.plan.unknown.length > 0) route = 'search';
  else route = 'answer';
}

return { json: { ...$json, route } };`;
const FORWARD = String.raw`// you are a processor: the person is your client's customer. Forward it today; the clock is already running.
return { json: { status: 'forward', to: 'the client', due: $json.due, daysLeft: $json.daysLeft, late: $json.late } };`;
const VERIFY = String.raw`// nobody searches for a person on behalf of somebody who may not be that person
return { json: { status: 'verify', due: $json.due, daysLeft: $json.daysLeft, late: $json.late } };`;
const SEARCH = String.raw`// the search is not finished: a place nobody looked in, or a place nobody knows how to delete from
return { json: { status: 'search', notSearched: $json.notSearched, unknown: $json.plan.unknown, due: $json.due, daysLeft: $json.daysLeft, late: $json.late } };`;
const ANSWER = String.raw`// everything is known. A person carries it out and writes the reply; this node deletes nothing.
const { request, found, plan } = $json;
return { json: { status: 'answer', kind: request.kind, found, remove: plan.remove, keep: plan.keep, wait: plan.wait, due: $json.due, daysLeft: $json.daysLeft, late: $json.late } };`;
const REVIEW = String.raw`// the fallback output: facts are missing. Nobody computes a date from a guess.
return { json: { status: 'review', missing: $json.missing, alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Complete', code: COMPLETE },
  { name: 'Clock', code: CLOCK },
  { name: 'Places', code: PLACES },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('forward'), rule('verify'), rule('search'), rule('answer')],
    outs: [[{ name: 'Forward', code: FORWARD }], [{ name: 'Verify', code: VERIFY }], [{ name: 'Search', code: SEARCH }], [{ name: 'Answer', code: ANSWER }]],
    fallback: [{ name: 'Review', code: REVIEW }] }
];
const WHERE = [
  { place: 'executions', found: true, canDelete: true },
  { place: 'orders table', found: true, canDelete: true },
  { place: 'invoices', found: true, canDelete: true, keepReason: 'tax record: ask the accountant how long' },
  { place: 'database backups', found: true, canDelete: false, goneInDays: 30 },
  { place: 'mail tool', found: false }
];
const FOUND = ['executions', 'orders table', 'invoices', 'database backups'];
const SOUND = { id: 'r-1', kind: 'access', received: '2026-12-01', today: '2026-12-03', rule: { unit: 'days', n: 30 }, role: 'controller', verified: true, places: WHERE };
const req = change => ({ request: Object.assign({}, SOUND, change || {}) });
const SIX = { rule: { unit: 'workingDays', n: 6 }, weekend: [5, 6] };
const FIRST = req(Object.assign({ kind: 'deletion' }, SIX));
const KEEP = [{ place: 'invoices', reason: 'tax record: ask the accountant how long' }];
const WAIT = [{ place: 'database backups', days: 30 }];
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const CASES = [
  [req(), { status: 'answer', kind: 'access', found: FOUND, remove: [], keep: [], wait: [], due: '2026-12-31', daysLeft: 28, late: false }],
  [FIRST, { status: 'answer', kind: 'deletion', found: FOUND, remove: ['executions', 'orders table'], keep: KEEP, wait: WAIT, due: '2026-12-09', daysLeft: 6, late: false }],
  [req({ kind: 'correction', rule: { unit: 'months', n: 1 } }), { status: 'answer', kind: 'correction', found: FOUND, remove: [], keep: [], wait: [], due: '2027-01-01', daysLeft: 29, late: false }],
  [req({ received: '2027-01-31', today: '2027-02-01', rule: { unit: 'months', n: 1 } }), { status: 'answer', kind: 'access', found: FOUND, remove: [], keep: [], wait: [], due: '2027-02-28', daysLeft: 27, late: false }],
  [req(Object.assign({ today: '2026-12-28' }, SIX)), { status: 'answer', kind: 'access', found: FOUND, remove: [], keep: [], wait: [], due: '2026-12-09', daysLeft: -19, late: true }],
  [req(Object.assign({ holidays: ['2026-12-07'] }, SIX)), { status: 'answer', kind: 'access', found: FOUND, remove: [], keep: [], wait: [], due: '2026-12-10', daysLeft: 7, late: false }],
  [req({ today: '2026-12-31' }), { status: 'answer', kind: 'access', found: FOUND, remove: [], keep: [], wait: [], due: '2026-12-31', daysLeft: 0, late: false }],
  [req({ kind: 'deletion', places: [{ place: 'executions', found: false }, { place: 'orders table', found: false }] }), { status: 'answer', kind: 'deletion', found: [], remove: [], keep: [], wait: [], due: '2026-12-31', daysLeft: 28, late: false }],
  [req({ verified: false }), { status: 'verify', due: '2026-12-31', daysLeft: 28, late: false }],
  [req({ verified: false, today: '2027-01-05', kind: 'deletion' }), { status: 'verify', due: '2026-12-31', daysLeft: -5, late: true }],
  [req({ role: 'processor', verified: undefined, places: undefined }), { status: 'forward', to: 'the client', due: '2026-12-31', daysLeft: 28, late: false }],
  [req(Object.assign({ role: 'processor', kind: 'deletion' }, SIX)), { status: 'forward', to: 'the client', due: '2026-12-09', daysLeft: 6, late: false }],
  [req({ places: WHERE.concat([{ place: 'old spreadsheet' }]) }), { status: 'search', notSearched: ['old spreadsheet'], unknown: [], due: '2026-12-31', daysLeft: 28, late: false }],
  [req({ kind: 'deletion', places: WHERE.concat([{ place: 'git pinned data', found: true, canDelete: false }]) }), { status: 'search', notSearched: [], unknown: ['git pinned data'], due: '2026-12-31', daysLeft: 28, late: false }],
  [req({ places: WHERE.concat([{ place: 'git pinned data', found: true, canDelete: false }]) }), { status: 'answer', kind: 'access', found: FOUND.concat(['git pinned data']), remove: [], keep: [], wait: [], due: '2026-12-31', daysLeft: 28, late: false }],
  [req({ kind: 'deletion', places: [{ place: 'backups', found: true, goneInDays: 0 }, { place: 'vector store' }] }), { status: 'search', notSearched: ['vector store'], unknown: ['backups'], due: '2026-12-31', daysLeft: 28, late: false }],
  [req({ kind: 'export' }), { status: 'review', missing: ['kind'], alert: true }],
  [req({ received: '01/12/2026', rule: { unit: 'weeks', n: 2 } }), { status: 'review', missing: ['received', 'rule'], alert: true }],
  [req({ today: '2026-02-30' }), { status: 'review', missing: ['today'], alert: true }],
  [req({ rule: { unit: 'workingDays', n: 6 } }), { status: 'review', missing: ['weekend'], alert: true }],
  [req({ rule: { unit: 'workingDays', n: 1000000000 }, weekend: [5, 6] }), { status: 'review', missing: ['rule'], alert: true }],
  [req({ rule: { unit: 'workingDays', n: 6 }, weekend: [5, 6], holidays: Array(301).fill('2026-12-07') }), { status: 'review', missing: ['holidays'], alert: true }],
  [req({ verified: 'yes', places: 'everywhere' }), { status: 'review', missing: ['verified', 'places'], alert: true }],
  [req({ role: 'owner' }), { status: 'review', missing: ['role'], alert: true }],
  [{ request: {} }, { status: 'review', missing: ['kind', 'received', 'today', 'rule', 'role'], alert: true }],
  [{ request: 'please delete me' }, INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify(FIRST, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع الخصوصية والبيانات الشخصية، وتبني «مكتب الطلبات»: يسجّل طلب الشخص، ويحسب موعده، ويقول ما الخطوة التالية. ثم تختبر نفسك. الأسبوع 43 يُفتح عند 70% أو أكثر.',
    'Review the week of privacy and personal data, and build “the request desk”: recording the person’s request, computing its date, and saying what the next step is. Then test yourself. Week 43 opens at 70% or more.'),
  review: [
    B('الأحد: البيانات الشخصية «أي معلومة تتعلق بشخص معرَّف أو يمكن تعريفه» (GDPR، المادة 4(1)): ورقم طلب مرتبط بزبون منها. وفئات خاصة (الصحة، الدين…): توقف، وإنسان يقرر. ودوران: متحكم يقرر لماذا، ومعالج يعمل لحسابه: وأنت في الغالب معالج. وثلاثة نصوص تُفتح بحسب مكان الأشخاص: GDPR، والنظام السعودي، والقانون المصري 151. وستة أسس: والموافقة واحد منها.', 'Sunday: personal data being “any information relating to an identified or identifiable person” (GDPR, Article 4(1)): an order number tied to a customer among it. Special categories (health, religion…): stop, a person deciding. Two roles: a controller deciding why, a processor working on its behalf: you being mostly a processor. Three texts opened by where the people are: GDPR, the Saudi law, and Egypt’s Law 151. Six bases: consent being one of them.'),
    B('الاثنين: عقدة أبقت `orderId` فقط: وصف التنفيذ (1921 حرفاً) حمل البريد والهاتف وترويستي `user-agent` و`x-forwarded-for`. فالتقليل قبل الباب. وغرض مكتوب لكل حقل: فعل محدد. والافتراضي: 336 ساعة وعشرة آلاف تنفيذ. و«لا تحفظ الناجح»: الصف كُتب (1410 أحرف) ومعلَّم محذوفاً: نحو ساعة وربع، لا صفر. والتنظيف حذف فعلاً: عشرة صفوف صارت ثلاثة.', 'Monday: a node kept `orderId` only: the execution’s row (1921 characters) carried the mail, the phone and the two headers `user-agent` and `x-forwarded-for`. So lessening is before the door. A written purpose for each field: a set action. The default: 336 hours and ten thousand executions. “Do not save the successful”: the row was written (1410 characters), marked deleted: about an hour and a quarter, not zero. Pruning deleted in fact: ten rows became three.'),
    B('الثلاثاء: ثلاثة أفعال يقدر عليها نظامك: أرِني، صحّح، احذف. والساعة من وصول الطلب: شهر في GDPR (وشهران آخران بإخبار الشخص)، و30 يوماً في السعودية (و30 أخرى بإشعار)، وستة أيام عمل في مصر (والصمت رفض). والبحث النصي في `execution_data` وجد الشخص: وتبحث بكل معرّف. والنسخ الاحتياطية لا تُعدَّل: مدة، وسجل محذوفين. والهوية قبل البحث.', 'Tuesday: three actions your system can do: show me, correct, delete. The clock from the request’s arrival: a month in GDPR (two further months with telling the person), 30 days in Saudi Arabia (30 more with notice), and six working days in Egypt (silence being refusal). The text search in `execution_data` found the person: you searching with every identifier. Backups are not edited: a period, and a deleted log. The identity before the search.'),
    B('الأربعاء: البيانات الشخصية تتبع النص الحر: رسالة خطأ، وحقل ملاحظات، ونص إلى نموذج. والتنبيه يحمل أرقاماً توصلك، لا البيانات. والإخفاء قبل النموذج: `[EMAIL_1]`، وجدول الربط عندك. ولم نستدعِ مزوّداً ولم نقرأ سياسة: النص يغادر نظامك: فاقرأ شروطه أنت. وكل قطعة في قاعدة المعرفة ببطاقة: وإلا لا تُحذف.', 'Wednesday: personal data follows free text: an error message, a notes field, and a text to a model. The alert carrying numbers leading you, not the data. Masking before the model: `[EMAIL_1]`, the linking table being with you. We called no provider, reading no policy: the text leaves your system: so read its terms yourself. Every chunk in the knowledge base with a label: otherwise not deleted.'),
    B('الخميس: كل اعتماد لخدمة تصلها بيانات أشخاص: معالج: بعقد (المادة 28(3))، وبلد، وستة أسئلة. والنقل إلى الخارج مقيَّد: في مصر محظور إلا بحماية لا تقل وترخيص (المادة 14). وساعة الخرق: 72 ساعة من العلم في القوانين الثلاثة: وفي مصر فوراً إن مسّ الأمن القومي. والمعالج يخبر المتحكم بلا تأخير. وسجل الخروقات يُكتب ولو لم يُبلَّغ أحد.', 'Thursday: every credential for a service people’s data reaches: a processor: with a contract (Article 28(3)), a country, and six questions. Transfer abroad is limited: in Egypt prohibited unless with protection not lower and a licence (Article 14). The breach clock: 72 hours from becoming aware in the three laws: in Egypt immediately when national security is touched. The processor telling the controller without delay. The breach register being written even when nobody was notified.'),
    B('خيط الأسبوع: الخصوصية ليست صفحة سياسة: هي أن تعرف ما عندك، ولماذا، وأين، وكم، ومن يحمله معك: مكتوباً: فتجيب في ساعات. وكتبناه كمهندسين، لا كمحامين: كل جملة قانونية راجعناها على النص الرسمي في 28 ديسمبر 2026، وما لم نراجعه قلنا ذلك. والقوانين تتغير: تعديل أوروبي موقَّع ينتظر النشر. فافتح النص، واسأل المحامي عما بقي.', 'The week’s thread: privacy is no policy page: it is knowing what you hold, why, where, how long, and who holds it with you: written: so you answer in hours. We wrote it as engineers, not as lawyers: every legal sentence we checked against the official text on 28 December 2026, saying so for what we did not check. Laws change: a signed European amendment awaiting publication. So open the text, asking the lawyer about the rest.')
  ],
  project: B('مشروع الأسبوع: «مكتب الطلبات». شخص يطلب أن يرى بياناته أو يصحّحها أو يحذفها: والمكتب يجيب عن سؤال واحد: **ما الخطوة التالية، ومتى الموعد؟** **تنبيه:** المشروع لا يحكم في قانون، ولا يحذف شيئاً، ولا يرسل شيئاً: المدة تصل في الطلب كما قرأها إنسان من النص، والحذف والرد بيد إنسان. **Webhook** (POST، المسار `request-desk`) يستقبل `request`: `kind` (`access` أو `correction` أو `deletion`)، و`received` و`today` (تواريخ `YYYY-MM-DD`)، و`rule`: `{ unit, n }` (`days` أو `months` أو `workingDays`)، و`weekend` و`holidays` (لأيام العمل)، و`role` (`controller` أو `processor`)، و`verified`، و`places`: قائمة `{ place, found, canDelete, keepReason, goneInDays }`. ثم: **Guard**، ومخرج خطئه إلى **Invalid**. **Complete**: أي حقيقة ناقصة؟ (`verified` و`places` تُطلبان من المتحكم فقط.) **Clock**: `due` و`daysLeft` و`late`. **Places**: أين وُجد، وما لم يُبحث فيه: وللحذف: ما يُحذف، وما يبقى بسبب، وما ينتظر مدته، وما لا يُعرف. **Decide**: `forward` (معالج: حوّله لعميلك)، أو `verify` (الهوية لم تُثبت)، أو `search` (مكان لم يُبحث فيه، أو لا يُعرف كيف يُحذف منه)، أو `answer`. **Route** (Switch) بأربع قواعد، ومخرجه الاحتياطي إلى **Review**: حقيقة ناقصة: لا أحد يحسب موعداً من تخمين.',
    'The week project: “The request desk”. A person asks to see their data, correct it or delete it: the desk answering one question: **what is the next step, and when is it due?** **Mind:** the project rules on no law, deletes nothing, and sends nothing: the period arriving in the request as a person read it from the text, deleting and replying being in a person’s hand. A **Webhook** (POST, path `request-desk`) receives `request`: `kind` (`access`, `correction` or `deletion`), `received` and `today` (`YYYY-MM-DD` dates), `rule`: `{ unit, n }` (`days`, `months` or `workingDays`), `weekend` and `holidays` (for working days), `role` (`controller` or `processor`), `verified`, and `places`: a list of `{ place, found, canDelete, keepReason, goneInDays }`. Then: **Guard**, its error output going to **Invalid**. **Complete**: which fact is lacking? (`verified` and `places` being asked of the controller only.) **Clock**: `due`, `daysLeft` and `late`. **Places**: where they were found, and what was not searched: for deletion: what is deleted, what stays with a cause, what awaits its period, and what is not known. **Decide**: `forward` (a processor: forward it to your client), or `verify` (the identity not shown), or `search` (a place not searched, or one nobody knows how to delete from), or `answer`. **Route** (a Switch) has four rules, its fallback output going to **Review**: a lacking fact: nobody computing a date from a guess.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات السبع والعشرين.', 'The “Check every case” button below passes all twenty-seven cases.'),
    B('طلب وصل 1 ديسمبر 2026: بـ30 يوماً: `due` يساوي `2026-12-31`. وبشهر: `2027-01-01`. وبستة أيام عمل (العطلة 5 و6): `2026-12-09`. وبعطلة رسمية يوم 7: `2026-12-10`.', 'A request arriving on 1 December 2026: with 30 days: `due` equal to `2026-12-31`. With a month: `2027-01-01`. With six working days (the weekend 5 and 6): `2026-12-09`. With a public holiday on the 7th: `2026-12-10`.'),
    B('31 يناير وشهر واحد: `2027-02-28`. و«اليوم» بعد الموعد: `daysLeft` سالب و`late` يساوي true. و«اليوم» هو الموعد: صفر، وليس متأخراً.', '31 January and one month: `2027-02-28`. “Today” after the date: `daysLeft` negative, `late` equal to true. “Today” being the date: zero, not late.'),
    B('معالج: `forward` إلى `the client`، مع الموعد: ولا يُطلب منه `verified` ولا `places`.', 'A processor: `forward` to `the client`, with the date: neither `verified` nor `places` being asked of it.'),
    B('هوية لم تُثبت: `verify`: قبل أي بحث، ولو فات الموعد.', 'An identity not shown: `verify`: before any search, even when the date passed.'),
    B('مكان بلا `found`: `search` و`notSearched`. وفي الحذف: مكان وُجد فيه ولا يُحذف منه ولا مدة له: `search` و`unknown`.', 'A place with no `found`: `search` and `notSearched`. In deletion: a place they were found in, not deleted from, with no period: `search` and `unknown`.'),
    B('حذف مكتمل: `answer`: `remove` و`keep` (بالسبب) و`wait` (بالأيام). والمكتب لا يحذف: إنسان ينفّذ.', 'A complete deletion: `answer`: `remove`, `keep` (with the cause) and `wait` (with the days). The desk not deleting: a person carrying it out.'),
    B('في مجلد `w42`: الـ Workflow مصدَّراً ونظيفاً، وحالاته في `tests/request-desk.cases.json`، و`POSITION.md` و`PURPOSES.md` و`DESIGN.md` و`WHERE.md` و`REQUEST.md` و`PROCESSORS.md` و`BREACH-DRILL.md` بما وجدته أنت، وكل البيانات مخترعة، وأسئلتك للمحامي مكتوبة، وكله في Git بوسم.', 'In the folder `w42`: the workflow exported and clean, its cases in `tests/request-desk.cases.json`, `POSITION.md`, `PURPOSES.md`, `DESIGN.md`, `WHERE.md`, `REQUEST.md`, `PROCESSORS.md` and `BREACH-DRILL.md` holding what you found yourself, all data being invented, your questions for the lawyer written, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (طلب حذف وصل 1 ديسمبر، والمدة ستة أيام عمل، والعطلة الجمعة والسبت)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/request-desk -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: كل شيء معروف، والموعد الأربعاء 9 ديسمبر\n{"status":"answer","kind":"deletion","found":["executions","orders table","invoices","database backups"],"remove":["executions","orders table"],"keep":[{"place":"invoices","reason":"tax record: ask the accountant how long"}],"wait":[{"place":"database backups","days":30}],"due":"2026-12-09","daysLeft":6,"late":false}\n\n# ثم اجعل "verified" يساوي false وأرسل ثانية\n{"status":"verify","due":"2026-12-09","daysLeft":6,"late":false}',
    '# the file body.json (a deletion request that arrived on 1 December; the period is six working days; the weekend is Friday and Saturday)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/request-desk -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: everything is known, and it is due on Wednesday 9 December\n{"status":"answer","kind":"deletion","found":["executions","orders table","invoices","database backups"],"remove":["executions","orders table"],"keep":[{"place":"invoices","reason":"tax record: ask the accountant how long"}],"wait":[{"place":"database backups","days":30}],"due":"2026-12-09","daysLeft":6,"late":false}\n\n# then make "verified" equal false and send again\n{"status":"verify","due":"2026-12-09","daysLeft":6,"late":false}'),
  pitfalls: [
    B('المدة تُكتب في الكود: `30`. ثم يأتي عميل زبائنه في مصر: والمكتب يعطيه شهراً لطلب مدته ستة أيام عمل.', 'The period is written in the code: `30`. Then a client comes whose customers are in Egypt: the desk giving a month for a request whose period is six working days.'),
    B('`received` يُملأ بتاريخ اليوم الذي فُتح فيه الطلب، لا يوم وصوله: فالموعد يتأخر بقدر ما نام الطلب في البريد.', '`received` is filled with the date the request was opened, not the day it arrived: so the date slips by as long as the request slept in the mail.'),
    B('`places` تُملأ بثلاثة أماكن «نعرفها»: والمكتب يرد `answer`. وقاعدة المعرفة وجدول البيانات والنسخ ليست في القائمة أصلاً.', '`places` is filled with three places “we know”: the desk replying `answer`. The knowledge base, the spreadsheet and the copies not being on the list at all.'),
    B('`verified` يُكتب true «لأن الرسالة تبدو صادقة»: والمكتب يمضي: ونسخة بيانات شخص تذهب إلى منتحل.', '`verified` is written true “as the message looks honest”: the desk going on: a copy of a person’s data going to an impostor.'),
    B('`answer` يُربط بعقدة تحذف آلياً: طلب واحد خاطئ يحذف حساباً حقيقياً: ولا إنسان رأى الخطة.', '`answer` is joined to a node deleting automatically: one wrong request deleting a real account: no person having seen the plan.'),
    B('المخرج الاحتياطي موصول بـ `Answer`: طلب بلا قاعدة ولا تاريخ يُعامل كمكتمل.', 'The fallback output joined to `Answer`: a request with neither a rule nor a date being treated as complete.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `request-desk`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Complete`، ثم **Code** `Clock`، ثم **Code** `Places`، ثم **Code** `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `forward`، يساوي `verify`، يساوي `search`، يساوي `answer`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Forward`، **Code** `Verify`، **Code** `Search`، **Code** `Answer`. والمخرج الاحتياطي: **Code** `Review`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `request-desk`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Complete`, then a **Code** node `Clock`, then a **Code** node `Places`, then a **Code** node `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `forward`, equals `verify`, equals `search`, equals `answer`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Forward`, a **Code** node `Verify`, a **Code** node `Search`, a **Code** node `Answer`. The fallback output: a **Code** node `Review`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nComplete (Code; the regular output of Guard):\n\n' + COMPLETE + '\n\n\nClock (Code; after Complete):\n\n' + CLOCK + '\n\n\nPlaces (Code; after Clock):\n\n' + PLACES + '\n\n\nDecide (Code; after Places):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals forward · equals verify · equals search · equals answer; Options → Fallback Output = Extra Output\n\n\nForward (Code; output 1):\n\n' + FORWARD + '\n\n\nVerify (Code; output 2):\n\n' + VERIFY + '\n\n\nSearch (Code; output 3):\n\n' + SEARCH + '\n\n\nAnswer (Code; output 4):\n\n' + ANSWER + '\n\n\nReview (Code; the fallback output):\n\n' + REVIEW,
  check: { id: 'w42proj', path: 'request-desk', t: B('مكتب الطلبات', 'The request desk'), sol: SOL, cases: CASES },
  test: [
    T(B('خلال كم ساعة من العلم بالخرق يُبلَّغ المركز المصري، والجهة السعودية، والسلطة الأوروبية؟ (رقم واحد)', 'Within how many hours of becoming aware of the breach are the Egyptian Center, the Saudi authority, and the European authority notified? (One number.)'),
      ['72'], B('72 ساعة في الثلاثة. وفي مصر: فوراً إن تعلّق الخرق بالأمن القومي.', '72 hours in the three. In Egypt: immediately when the breach touches national security.')),
    T(B('طلب وصل الثلاثاء 1 ديسمبر 2026، والمدة ستة أيام عمل، والعطلة الجمعة والسبت. اكتب الموعد بصيغة `YYYY-MM-DD`.', 'A request arrived on Tuesday 1 December 2026, the period being six working days, the weekend Friday and Saturday. Type the date as `YYYY-MM-DD`.'),
      ['2026-12-09'], B('الأربعاء 9 ديسمبر: المدة المصرية. وعدم الرد يُعدّ رفضاً. فمكتب صُمّم على «عندنا شهر» يتأخر في مصر.', 'Wednesday 9 December: the Egyptian period. Not replying counting as refusal. So a desk designed on “we have a month” is late in Egypt.')),
    T(B('كم يوماً تعطي اللائحة التنفيذية السعودية للرد، قبل أي تمديد؟ (رقم)', 'How many days does the Saudi Implementing Regulation give for replying, before any extension? (A number.)'),
      ['30'], B('30 يوماً: وتمديد حتى 30 أخرى بإشعار مسبق وأسباب.', '30 days: an extension up to 30 more with advance notice and reasons.')),
    T(B('كم ساعة يبقى التنفيذ افتراضياً في n8n قبل أن يُعلَّم للحذف؟ (رقم)', 'How many hours does the execution stay by default in n8n before being marked for deleting? (A number.)'),
      ['336'], B('336 ساعة: أربعة عشر يوماً من البيانات الشخصية، بلا أي قرار منك.', '336 hours: fourteen days of personal data, with no decision of yours.')),
    T(B('طلب إلى Webhook جسمه ليس JSON. اكتب رمز الرد الذي قسناه (رقم).', 'A request to a Webhook whose body is no JSON. Type the reply code we measured (a number).'),
      ['422'], B('422: ولم يُصنع تنفيذ: فلا شيء حُفظ في قاعدة البيانات. أما الطلب المقروء فيُحفظ كله: الجسم والترويسات.', '422: no execution being made: so nothing was stored in the database. The readable request being stored whole: the body and the headers.')),
    T(B('سقف الغرامة الأعلى في GDPR: 20 مليون يورو أو كم في المئة من المبيعات السنوية في العالم؟ (رقم)', 'GDPR’s higher fine ceiling: 20 million euros or what percent of the worldwide annual turnover? (A number.)'),
      ['4', '4%'], B('4%: أيهما أعلى (المادة 83(5)). والدرجة الأدنى: 10 ملايين أو 2%. سقوف، لا ما يُحكم به.', '4%: whichever is higher (Article 83(5)). The lower tier: 10 million or 2%. Ceilings, not what is ruled.')),
    T(B('في مكتب الطلبات: `role` يساوي `processor`. اكتب قيمة `status` في الرد.', 'In the request desk: `role` equal to `processor`. Type the `status` value in the reply.'),
      ['forward'], B('`forward`: الشخص زبون عميلك: حوّله في يومه، والساعة تدور.', '`forward`: the person being your client’s customer: forward it on its day, the clock running.'), { cs: 1 }),
    O(B('طلب وصل 1 ديسمبر 2026. رتّب المواعيد من الأقرب.', 'A request arrived on 1 December 2026. Put the dates in order from the nearest.'),
      [B('ستة أيام عمل', 'Six working days'), B('ثلاثون يوماً', 'Thirty days'), B('شهر واحد', 'One month'), B('ستون يوماً', 'Sixty days'), B('ثلاثة أشهر', 'Three months')],
      B('9 ديسمبر، ثم 31 ديسمبر، ثم 1 يناير، ثم 30 يناير، ثم 1 مارس. والمدة تُقرأ من النص، لا تُكتب في الكود.', '9 December, then 31 December, then 1 January, then 30 January, then 1 March. The period being read from the text, not written in the code.')),
    O(B('رتّب عقد مكتب الطلبات.', 'Put the request desk’s nodes in order.'),
      [B('Guard: هل الطلب مقروء؟', 'Guard: is the request readable?'), B('Complete: هل كل الحقائق مكتوبة؟', 'Complete: are all facts written?'), B('Clock: متى الموعد؟', 'Clock: when is it due?'), B('Places: أين الشخص، وما خطة الحذف؟', 'Places: where is the person, and what is the deletion plan?'), B('Decide ثم Route', 'Decide, then Route')],
      B('الحقائق أولاً، ثم الموعد: فالساعة تدور مهما كانت الخطوة التالية.', 'The facts first, then the date: the clock running whatever the next step is.')),
    O(B('رتّب تنفيذ طلب حذف بعد التحقق من الهوية.', 'Put in order carrying out a deletion request after verifying identity.'),
      [B('ابحث في كل مكان بكل معرّف', 'Search every place with every identifier'), B('احذف مما يُحذف منه', 'Delete from what is deleted from'), B('أبلغ من أُرسلت إليهم البيانات', 'Tell whoever the data was sent to'), B('أضف الشخص إلى سجل المحذوفين', 'Add the person to the deleted log'), B('ردّ: ما حُذف، وما بقي ولماذا', 'Reply: what was deleted, what stayed and why')],
      B('البحث قبل الحذف: فلا تحذف نصف الأماكن. وسجل المحذوفين قبل الرد: فالاسترجاع لا يعيده.', 'The search before deleting: so you do not delete half the places. The deleted log before the reply: so a restore does not bring them back.')),
    Q(B('ما البيانات الشخصية في تعريف GDPR؟', 'What is personal data in GDPR’s definition?'),
      [B('أي معلومة تتعلق بشخص معرَّف أو يمكن تعريفه', 'Any information relating to an identified or identifiable person'), B('الاسم الكامل ورقم الهوية الوطنية فقط لا غير', 'The full name and the national identity number only'), B('ما يُحفظ مشفراً', 'What is kept encrypted'), B('الصور فقط', 'Images only')],
      B('المادة 4(1). ورقم طلب مرتبط بزبون يدخل: يصل إلى الشخص بخطوة.', 'Article 4(1). An order number tied to a customer falling within: reaching the person in one step.')),
    Q(B('لماذا قلنا إن هذا الأسبوع «ليس استشارة قانونية»؟', 'Why did we say this week is “no legal advice”?'),
      [B('كتبه مهندس: والملتبس للمحامي', 'An engineer wrote it: the unclear being for the lawyer'), B('لأن القوانين الثلاثة لا تنطبق على أي Workflow', 'As the three laws apply to no workflow whatever'), B('لأنه بلا مصادر', 'As it has no sources'), B('لا سبب', 'For no cause')],
      B('كل جملة قانونية راجعناها على النص الرسمي، وما لم نراجعه قلنا ذلك. والحكم في حالتك لمحامي العميل.', 'Every legal sentence we checked against the official text, saying so for what we did not check. The ruling on your case being for the client’s lawyer.')),
    Q(B('من المتحكم؟', 'Who is the controller?'),
      [B('من يقرر لماذا تُعالَج البيانات وكيف', 'Whoever decides why the data is processed, and how'), B('من يملك الخادم الذي تعمل عليه قاعدة البيانات', 'Whoever owns the server the database runs on'), B('من كتب الكود', 'Whoever wrote the code'), B('الشخص نفسه', 'The person themselves')],
      B('المتجر متحكم. وأنت، تبني له وتشغّل بتعليماته، معالج في الغالب.', 'The shop being a controller. You, building for it and running on its instructions, mostly a processor.')),
    Q(B('وكالة تجمع بريد زبائن عملائها في قائمة لنشرتها هي. ما الخطأ؟', 'An agency gathers its clients’ customers’ mail in a list for its own newsletter. What is wrong?'),
      [B('قررت غرضاً جديداً لبيانات ليست لها', 'It decided a new purpose for data that is not its own'), B('لا خطأ ما دامت القائمة محفوظة في مكان آمن', 'Nothing wrong, as the list is kept in a safe place'), B('القائمة طويلة', 'The list being long'), B('النشرة مملة', 'The newsletter being dull')],
      B('المعالج يعمل بتعليمات المتحكم. ومن يقرر «لماذا» صار متحكماً بكل واجباته.', 'The processor working on the controller’s instructions. Whoever decides “why” having become a controller with all its duties.')),
    Q(B('متى تفتح GDPR وشركتك خارج الاتحاد؟', 'When do you open GDPR, your company being outside the Union?'),
      [B('حين تعرض سلعاً أو خدمات على أشخاص في الاتحاد', 'When you offer goods or services to people in the Union'), B('أبداً: اللائحة لا تخص إلا شركات مقرها هناك', 'Never: the regulation concerning only companies seated there'), B('فقط إن كان خادمك هناك', 'Only when your server is there'), B('فقط للبنوك', 'For banks only')],
      B('المادة 3(2): أو تراقب سلوكهم هناك. و«في الاتحاد»، لا «مواطنو الاتحاد».', 'Article 3(2): or you monitor their behaviour there. “In the Union”, not “citizens of the Union”.')),
    Q(B('كم أساساً للمعالجة في المادة 6(1)، وما موقع الموافقة؟', 'How many bases for processing in Article 6(1), and where does consent stand?'),
      [B('ستة: والموافقة واحد منها', 'Six: consent being one of them'), B('واحد فقط: الموافقة، ولا معالجة بدونها أبداً', 'One only: consent, no processing without it ever'), B('اثنان', 'Two'), B('لا أسس', 'No bases')],
      B('شحن طلب أساسه العقد، والفاتورة أساسها التزام قانوني. وكل غرض يُكتب بجانبه أساسه.', 'Shipping an order standing on the contract, the invoice on a legal obligation. Every purpose having its basis written beside it.')),
    Q(B('عقدة تُبقي `orderId` فقط بعد Webhook. ماذا وجدنا في صف التنفيذ؟', 'A node keeps `orderId` only after a Webhook. What did we find in the execution’s row?'),
      [B('البريد والهاتف والترويسات كلها', 'The mail, the phone and the headers, all'), B('رقم الطلب وحده، كما أبقته العقدة الثانية', 'The order number alone, as the second node kept it'), B('صفاً فارغاً', 'An empty row'), B('لا صف', 'No row')],
      B('n8n يحفظ مخرج كل عقدة، ومخرج الـ Webhook هو الطلب كله. فالتقليل قبل الباب.', 'n8n keeping every node’s output, the Webhook’s output being the whole request. So lessening is before the door.')),
    Q(B('أي هذه ليس غرضاً؟', 'Which of these is no purpose?'),
      [B('«قد نحتاجه لاحقاً»', '“We may need it later”'), B('«لإرسال تأكيد الطلب إلى الزبون بالبريد»', '“To send the order’s confirmation to the customer by mail”'), B('«ليتصل المندوب»', '“So the courier calls”'), B('«للفاتورة الضريبية»', '“For the tax invoice”')],
      B('غياب غرض، لا غرض: مثل «لتحسين الخدمة» و«للتحليلات». والحقل بلا غرض مكتوب، بفعل محدد، لا يدخل.', 'A purpose’s absence, not a purpose: like “to improve the service” and “for analytics”. The field with no written purpose, as a set action, not entering.')),
    Q(B('«لا تحفظ الناجح» على Workflow. ما الجملة الصادقة؟', '“Do not save the successful” on a workflow. What is the honest sentence?'),
      [B('«تبقى نحو ساعة وربع ثم تُحذف»', '“They stay about an hour and a quarter, then deleted”'), B('«لا يُكتب أي شيء عن التنفيذ في قاعدة البيانات»', '“Nothing about the execution is written in the database”'), B('«تبقى سنة»', '“They stay a year”'), B('«تُشفَّر»', '“They are encrypted”')],
      B('الصف كُتب ومعلَّم محذوفاً: مهلة ساعة، ثم مرور كل ربع ساعة. قسناه.', 'The row was written, marked deleted: an hour’s buffer, then a pass every quarter hour. We measured it.')),
    Q(B('ما الذي لا يصل إليه تنظيف التنفيذات؟', 'What does the executions’ pruning not reach?'),
      [B('النسخ الاحتياطية وجداولك وملفات Git', 'The backups, your tables and Git’s files'), B('صفوف `execution_data` المرتبطة بالتنفيذ المحذوف', 'The `execution_data` rows tied to the deleted execution'), B('لا شيء يفلت منه', 'Nothing escaping it'), B('الترويسات', 'The headers')],
      B('قسنا أن صفوف البيانات تذهب مع التنفيذ. وما حول n8n تنظّفه أنت: ومدة النسخ جزء من مدة البيانات.', 'We measured the data rows going with the execution. What is around n8n you prune yourself: the copies’ period being part of the data’s period.')),
    Q(B('الرمز الثابت بدل البريد. هل صارت البيانات مجهولة الهوية؟', 'The stable token where the mail was. Did the data become anonymous?'),
      [B('لا: جدول الربط يعيد الاسم', 'No: the linking table brings the name back'), B('نعم، وخرجت من كل قانون إلى الأبد', 'Yes, and it left every law for ever after that'), B('نعم، بعد أسبوع', 'Yes, after a week'), B('غير معروف', 'Not known')],
      B('تقليل للضرر، لا خروج من القانون. ودالتنا للفكرة: ليست تشفيراً.', 'Lessening the harm, not leaving the law. Our function being for the idea: no encryption.')),
    Q(B('لماذا «لا بيانات حقيقية خارج الإنتاج»؟', 'Why “no real data outside production”?'),
      [B('نسخة التجربة أضعف مكان عند الشركة', 'The staging instance is the company’s weakest place'), B('لأن بيانات الإنتاج أكبر من أن تُنسخ إلى أي مكان', 'As production’s data is too big to copy anywhere'), B('لأنها أبطأ', 'As it is slower'), B('لا سبب', 'For no cause')],
      B('بلا خطوة ثانية، ويدخلها المتعاقدون، ولا تُنظَّف. فبيانات مصنوعة: «Amal Example».', 'With no second step, contractors entering it, not being pruned. So made data: “Amal Example”.')),
    Q(B('ما المشترك بين حقوق الشخص في القوانين الثلاثة؟', 'What do the person’s rights share in the three laws?'),
      [B('أرِني ما عندك، صحّحه، احذفه', 'Show me what you hold, correct it, delete it'), B('أن يحصل على تعويض مالي عن كل طلب يقدّمه', 'Getting a money payment for every request they make'), B('لا مشترك', 'Nothing shared'), B('حق التوظيف', 'A right to be hired')],
      B('ثلاثة أفعال يجب أن يقدر عليها نظامك. وكل طلب يُجاب في موعده، ولو كان الجواب «لا» بسببه.', 'Three actions your system must be able to do. Every request being answered on its date, even when the answer is “no” with its cause.')),
    Q(B('GDPR: مددت الشهر بشهرين. ما الشرط؟', 'GDPR: you extended the month by two months. What is the condition?'),
      [B('تخبر الشخص بالتمديد وسببه خلال الشهر الأول', 'Telling the person of the extension and its cause within the first month'), B('لا شرط: التمديد تلقائي لكل طلب دون إخبار أحد', 'No condition: extending being automatic for every request, telling nobody'), B('دفع رسم', 'Paying a fee'), B('موافقة القاضي', 'A judge’s leave')],
      B('المادة 12(3): شهران آخران على الأكثر. فالتمديد رد يصل الشخص في موعده، لا صمت يطول.', 'Article 12(3): two further months at most. So the extension is a reply reaching the person on its date, not a silence growing longer.')),
    Q(B('لماذا تبحث عن الشخص بالهاتف ورقم الطلب أيضاً، لا بالبريد فقط؟', 'Why do you search for the person by the phone and the order number too, not by the mail only?'),
      [B('تنفيذ قد يحمل الهاتف بلا البريد', 'An execution may hold the phone without the mail'), B('لأن البحث بالبريد ممنوع في قاعدة بيانات n8n', 'As searching by mail is forbidden in n8n’s database'), B('ليكون أبطأ', 'So it is slower'), B('لا حاجة', 'No need')],
      B('البحث نصي في كل الصفوف: فتبحث بكل ما يدل عليه.', 'The search being a text one over all rows: so you search with all that points at them.')),
    Q(B('حُذف شخص في مارس، واستُرجعت نسخة فبراير في يونيو. ما الذي يمنع عودته؟', 'A person was deleted in March, February’s copy being restored in June. What stops them returning?'),
      [B('سجل المحذوفين يُعاد تطبيقه بعد الاسترجاع', 'The deleted log applied again after the restore'), B('لا شيء يمنع ذلك، ولا يمكن فعل شيء حياله', 'Nothing stops that, nothing being possible about it'), B('n8n يمنعه وحده', 'n8n stopping it by itself'), B('كلمة مرور', 'A password')],
      B('النسخ لا تُعدَّل. فالسجل (برموز، لا ببيانات) جزء من إجراء الاسترجاع.', 'Copies are not edited. So the log (with tokens, not data) is part of the restore procedure.')),
    Q(B('لماذا لا يحذف Workflow آلياً عند وصول طلب حذف؟', 'Why does a workflow not delete automatically when a deletion request arrives?'),
      [B('طلب من منتحل يحذف حساب شخص آخر', 'A request from an impostor deletes another person’s account'), B('لأن n8n لا يستطيع تنفيذ أي حذف في أي قاعدة', 'As n8n cannot carry out any deleting in any database'), B('لأنه بطيء', 'As it is slow'), B('لا مانع', 'No bar to it')],
      B('الأتمتة تسجّل وتحسب وتنبّه وتبحث. والحذف والرد بيد إنسان.', 'Automation recording, computing, alerting and searching. Deleting and replying being in a person’s hand.')),
    Q(B('ما القاعدة التي تجمع أماكن تسرّب البيانات الشخصية؟', 'What rule gathers the places personal data leaks?'),
      [B('البيانات الشخصية تتبع النص الحر', 'Personal data follows free text'), B('البيانات تتسرّب فقط من منفذ قاعدة البيانات العام', 'Data leaks only from the database’s public port'), B('لا قاعدة', 'No rule'), B('من الصور', 'From images')],
      B('رسالة خطأ، وحقل ملاحظات، ونص إلى نموذج. فلا يمر، أو يُنظَّف.', 'An error message, a notes field, and a text to a model. So it does not pass, or is cleaned.')),
    Q(B('ما الذي يحمله تنبيه خطأ سليم؟', 'What does a sound error alert carry?'),
      [B('أرقاماً توصلك إلى البيانات', 'Numbers leading you to the data'), B('جسم الطلب كاملاً ليسهل التشخيص من الهاتف', 'The whole request body so looking into it from the phone is easy'), B('كلمة المرور', 'The password'), B('لا شيء', 'Nothing at all')],
      B('رقم التنفيذ ورقم الطلب. ومن يحتاج البيانات يفتح التنفيذ: خلف حساب.', 'The execution’s number and the order’s number. Whoever needs the data opening the execution: behind an account.')),
    Q(B('لماذا يُخفى البريد بـ`[EMAIL_1]` نفسه كل مرة؟', 'Why is the mail masked with the same `[EMAIL_1]` every time?'),
      [B('ليفهم النموذج أنه الشخص نفسه', 'So the model understands it is the same person'), B('لأن النموذج يرفض أي نص فيه رمزان مختلفان', 'As the model refuses any text holding two differing placeholders'), B('ليكون أقصر', 'So it is shorter'), B('بلا سبب', 'For no cause')],
      B('وجدول الربط يبقى عندك ولا يُرسَل: فتعيد القيم في الرد.', 'The linking table staying with you, not sent: so you put the values back in the reply.')),
    Q(B('هل قلنا ماذا يفعل مزوّد النماذج بما ترسله؟', 'Did we say what the model provider does with what you send?'),
      [B('لا: اقرأ شروطه أنت', 'No: read its terms yourself'), B('نعم: يحذف كل شيء خلال ساعة واحدة دائماً', 'Yes: always deleting everything within one hour'), B('نعم: يبيعه', 'Yes: selling it'), B('لا يهم', 'It does not matter')],
      B('لم نستدعِ مزوّداً ولم نقرأ سياسة. وما نعرفه: النص يغادر نظامك.', 'We called no provider, reading no policy. What we know: the text leaves your system.')),
    Q(B('لماذا بطاقة على كل قطعة في قاعدة المعرفة؟', 'Why a label on each chunk in the knowledge base?'),
      [B('لتجد قطع شخص وتحذفها', 'So you find a person’s chunks, deleting them'), B('لأن قاعدة المتجهات ترفض القطع بلا بطاقات', 'As the vector store refuses chunks with no labels'), B('للزينة', 'For show'), B('لتكبر', 'So it grows')],
      B('قطعة بلا بطاقة تبقى بعد طلب الحذف: والمساعد يعيدها لزبون آخر.', 'A chunk with no label staying after the deletion request: the helper returning it to another customer.')),
    Q(B('كيف تعدّ معالجي بيانات عميلك؟', 'How do you count your client’s data processors?'),
      [B('من الاعتمادات: كل خدمة تصلها بيانات أشخاص', 'From the credentials: every service people’s data reaches'), B('من عدد العقد في أكبر Workflow عند العميل', 'From the nodes’ count in the client’s biggest workflow'), B('لا يُعدّون', 'They are not counted'), B('من الفواتير فقط', 'From invoices only')],
      B('ولكل اسم: عقد (المادة 28(3))، وبلد، وجواب عن الأسئلة الستة.', 'For each name: a contract (Article 28(3)), a country, and an answer to the six questions.')),
    Q(B('ماذا تقول المادة 14 من القانون المصري عن نقل البيانات إلى الخارج؟', 'What does Article 14 of the Egyptian law say about transferring data abroad?'),
      [B('محظور إلا بحماية لا تقل وترخيص من المركز', 'Prohibited unless with protection not lower and a licence from the Center'), B('مسموح دائماً ما دام الاتصال مشفراً بـHTTPS', 'Always allowed as long as the connection is encrypted with HTTPS'), B('لا تذكره', 'Not naming it'), B('محظور بلا استثناء', 'Prohibited with no exception')],
      B('والمادة 15 تعدّ استثناءات بموافقة صريحة. وأقصر طريق: ألا تسافر البيانات.', 'Article 15 counting exceptions with explicit consent. The shortest way: the data not travelling.')),
    Q(B('ماذا يقول النص المصري عن خرق يمس الأمن القومي؟', 'What does the Egyptian text say on a breach touching national security?'),
      [B('يُبلَّغ المركز فوراً', 'The Center is notified immediately'), B('يُبلَّغ المركز خلال سبعة أيام عمل كاملة', 'The Center is notified within seven whole working days'), B('لا يُبلَّغ أحد', 'Nobody is notified'), B('خلال شهر', 'Within a month')],
      B('المادة 7: «فوراً»: لا رقم ساعات. وغير ذلك: 72 ساعة. راجعنا النص: فلا تعتمد على رقم من الذاكرة.', 'Article 7: “immediately”: no hours’ number. Otherwise: 72 hours. We checked the text: so rely on no number from memory.')),
    Q(B('اكتشفت تسرّباً يوم الخميس وأنت معالج. متى تخبر عميلك؟', 'You found a leak on Thursday, being a processor. When do you tell your client?'),
      [B('الآن: ساعاته تبدأ حين يعلم منك', 'Now: their hours starting when they hear from you'), B('يوم الاثنين، بعد أن تتأكد من الحجم الدقيق', 'On Monday, after you make sure of the exact size'), B('لا تخبره', 'You do not tell them'), B('بعد شهر', 'After a month')],
      B('المادة 33(2): بلا تأخير غير مبرر. والتحقيق يجري داخل الساعات، لا قبلها.', 'Article 33(2): without undue delay. The investigating running inside the hours, not before them.')),
    Q(B('لماذا لا تُنظَّف التنفيذات «للأمان» في أول ساعة بعد تسرّب؟', 'Why are the executions not pruned “for safety” in the first hour after a leak?'),
      [B('هي الأدلة: منها تعدّ كم شخصاً تأثر', 'They are the evidence: from them you count how many were touched'), B('لأن التنظيف يتوقف عن العمل أثناء أي حادثة', 'As pruning always stops working during any kind of incident'), B('لأنه بطيء', 'As it is slow'), B('لا مانع', 'No bar to it')],
      B('وإلا فالجواب الوحيد «ربما الكل». أوقف التسريب، ولا تحذف الأدلة.', 'Otherwise the only answer being “maybe all”. Stop the leak, not deleting the evidence.')),
    Q(B('ما حال حد «250 موظفاً» لسجل المعالجة في GDPR يوم 28 ديسمبر 2026؟', 'What is the state of the “250 employees” limit for the processing record in GDPR on 28 December 2026?'),
      [B('نافذ: والرفع إلى 1000 موقَّع ولم يُنشر', 'In force: the raise to 1000 being signed, not published'), B('أُلغي: والنافذ 1000 موظف منذ أشهر عديدة', 'Repealed: 1000 employees being in force for many months'), B('صار 10', 'It became 10'), B('لا حد', 'No limit')],
      B('وُقّع في 16 ديسمبر 2026 وينتظر الجريدة الرسمية. فافتح EUR-Lex يوم تقرأ.', 'Signed on 16 December 2026, awaiting the Official Journal. So open EUR-Lex on the day you read.')),
    Q(B('في مكتب الطلبات: لماذا تصل المدة في الطلب ولا تُكتب في الكود؟', 'In the request desk: why does the period arrive in the request, not being written in the code?'),
      [B('المدة حقيقة قانونية تُقرأ من النص', 'The period is a legal fact read from the text'), B('لأن عقدة Code لا تستطيع أن تحفظ الأرقام الثابتة', 'As a Code node cannot hold any fixed numbers at all'), B('ليكون أقصر', 'So it is shorter'), B('بلا سبب', 'For no cause')],
      B('شهر، و30 يوماً، وستة أيام عمل: ثلاثة قوانين، وكود واحد لا يحمل قانوناً.', 'A month, 30 days, and six working days: three laws, one code holding no law.')),
    Q(B('في مكتب الطلبات: هوية لم تُثبت، والموعد فات. ما الرد؟', 'In the request desk: an identity not shown, the date having passed. What is the reply?'),
      [B('`verify` مع `late: true`', '`verify` with `late: true`'), B('`answer`: فالموعد أهم من التحقق من الهوية', '`answer`: the date mattering more than verifying identity'), B('`forward`', '`forward`'), B('`invalid`', '`invalid`')],
      B('لا بحث عن شخص لحساب من قد لا يكون هو. والتأخر يظهر في الرد: ليراه إنسان.', 'No searching for a person on behalf of whoever may not be them. The lateness showing in the reply: so a person sees it.')),
    Q(B('في مكتب الطلبات: طلب حذف، ومكان وُجد فيه الشخص ولا يُعرف كيف يُحذف منه. ما الرد؟', 'In the request desk: a deletion request, a place the person was found in, nobody knowing how to delete from it. What is the reply?'),
      [B('`search` و`unknown` باسم المكان', '`search`, with `unknown` naming the place'), B('`answer`: والمكان يُهمل ما دام واحداً فقط', '`answer`: the place being ignored as it is one only'), B('`review`', '`review`'), B('`verify`', '`verify`')],
      B('«حذفنا كل شيء» ومكان باقٍ: كذبة. فالطلب لا يكتمل حتى يُعرف مصير كل مكان.', '“We deleted everything” with a place remaining: a lie. So the request is not complete until every place’s fate is known.')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('اعرف ما عندك ولماذا وأين وكم: مكتوباً', 'Know what you hold, why, where and how long: written'), B('الخصوصية صفحة سياسة تُنسخ من موقع آخر', 'Privacy is a policy page copied from another site'), B('القوانين لا تخصنا', 'The laws not concerning us'), B('لا خيط', 'No thread')],
      B('فتجيب في ساعات. وكمهندس، لا كمحامٍ: افتح النص، واسأل عما بقي.', 'So you answer in hours. As an engineer, not as a lawyer: open the text, asking about the rest.'))
  ]
};
