// JavaScript week 17, day 4 — the log: what you will ask in the morning, one line of JSON for each event, levels, secrets that stay out, a file for each day, and somebody who is told (and told once).
// Checked 2027-01-02 in Node 24: JSON.stringify of an Error gives {}, a BigInt and a circle throw, and 500 appendFile calls at once gave 500 whole lines, but not in order.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('سجل يجيب في الصباح', 'A log that answers in the morning'),
  goal: B('يكتب برنامجك ما حدث بحيث تجد جواب أي سؤال في دقيقة، بلا سر فيه، ويصل الخبر إلى إنسان مرة واحدة حين يلزم.',
        'Your program writes down what happened so that you find the answer to any question in a minute, with no secret in it, and the news reaches a person once, when it has to.'),
  learn: [
    L(B('ماذا ستسأل في الصباح؟', 'What will you ask in the morning?'),
      B('الساعة الثامنة، وتقول هدى: «رسالة ريم لم تصل أمس». تفتح السجل:\n\n```text\nstarting...\nsending\ndone\nerror\nsending\n```\n\nخمسة أسطر لا تجيب عن شيء. **السجل يُكتب لسؤال سيأتي:** من؟ وماذا؟ ومتى؟ وكم؟ ولماذا؟\n\n```text\n2027-01-02T16:00:02.114Z info  run=k3f9 sms.sent    order=1016 name=Reem ms=212\n2027-01-02T16:00:02.398Z error run=k3f9 sms.failed  order=1017 name=Fahad status=402 tries=3\n2027-01-02T16:00:02.401Z info  run=k3f9 run.end     sent=41 failed=1 ms=9120\n```\n\n**في كل سطر:**\n\n- **الوقت** كاملاً بـUTC: ‏`toISOString()`. فتستطيع أن تقارن سجل جهازين.\n- **المستوى** (الدرس القادم).\n- **رقم التشغيل** `run`: قيمة واحدة في كل أسطر المرة الواحدة. به تفصل بين نسخة بيدك ونسخة الموعد.\n- **اسم الحدث**، ثابت لا يتغيّر: ‏`sms.failed`. تبحث عنه وتعدّه.\n- **الأشياء بأسمائها:** ‏`order=1017`، وليس «الطلب».\n\n**وثلاثة أسطر في كل تشغيل، دائماً:** البداية وما فيها من إعدادات، والنهاية وفيها الأرقام، وكل ما فشل.\n\n**وما لا يُكتب:** ‏«دخلت الدالة»، و«هنا 2». سجل فيه كل شيء لا يُقرأ. اسأل عن كل سطر: أي سؤال يجيب عنه؟',
        'It is eight o\'clock, and Huda says: “Reem\'s message did not arrive yesterday.” You open the log:\n\n```text\nstarting...\nsending\ndone\nerror\nsending\n```\n\nFive lines that answer nothing. **A log is written for a question that is going to come:** who, what, when, how many, and why?\n\n```text\n2027-01-02T16:00:02.114Z info  run=k3f9 sms.sent    order=1016 name=Reem ms=212\n2027-01-02T16:00:02.398Z error run=k3f9 sms.failed  order=1017 name=Fahad status=402 tries=3\n2027-01-02T16:00:02.401Z info  run=k3f9 run.end     sent=41 failed=1 ms=9120\n```\n\n**In each line there is:**\n\n- **the time**, whole and in UTC: `toISOString()`. So you can compare the logs of two computers.\n- **the level** (the next lesson).\n- **the number of the run**: one value in all lines of one run. It keeps a run by hand apart from the one on the schedule.\n- **the name of the event**, which never changes: `sms.failed`. You search for it and count it.\n- **things by their names:** `order=1017`, and not “the order”.\n\n**And three lines in each run, always:** the start with its settings, the end with its numbers, and everything that failed.\n\n**And what is not written:** “entered the function”, “here 2”. A log with everything in it is not read. Ask of each line: which question does it answer?'),
      `const run = Math.random().toString(36).slice(2, 6);
const lines = [];
const log = (level, event, data = {}) => lines.push({ time: new Date().toISOString(), level, run, event, ...data });

async function evening(orders, send) {
  const began = Date.now(), count = { sent: 0, failed: 0 };
  log("info", "run.start", { orders: orders.length });
  for (const order of orders) {
    try { await send(order); count.sent += 1; log("info", "sms.sent", { order: order.id }); }
    catch (error) { count.failed += 1; log("error", "sms.failed", { order: order.id, why: error.message }); }
  }
  log(count.failed ? "warn" : "info", "run.end", { ...count, ms: Date.now() - began });
}
await evening([{ id: 1016 }, { id: 1017 }, { id: 1018 }], async ({ id }) => { if (id === 1017) throw new Error("no credit left (402)"); });

for (const { time, run, level, event, ms, ...data } of lines) console.log(level.padEnd(5), event.padEnd(10), JSON.stringify(data));
console.log("one run number in all lines:", new Set(lines.map(line => line.run)).size === 1);`,
      B('«حدث خطأ في إرسال الرسالة». أي رسالة؟ ولمن؟ عُرف الجواب بعد يومين، من العميل.', '“An error happened while sending the message.” Which message, and to whom? The answer came two days later, from the customer.'), { node: 1 }),
    L(B('سطر JSON، ومستويات', 'A line of JSON, and levels'),
      B('السجل يقرؤه اثنان: أنت اليوم، وبرنامج غداً. فاكتب **كل سطر JSON**: تجد فيه بالعين، ويقرؤه أي برنامج بلا تقطيع نصوص. وهذا ما يسمى سجلاً منظماً.\n\n```js\nconsole.log(JSON.stringify({ time, level, event, ...data }));\n```\n\n**وأربعة مستويات تكفي:**\n\n| المستوى | متى؟ | من يهتم؟ |\n| --- | --- | --- |\n| `debug` | تفاصيل تفيد وأنت تبحث عن خطأ | أنت، اليوم فقط |\n| `info` | حدث عادي يستحق أن يُذكر | من يراجع |\n| `warn` | غريب، والعمل استمر | ينظر إليه أحد هذا الأسبوع |\n| `error` | شيء لم يتم | ينظر إليه أحد الآن |\n\n**والحد يأتي من البيئة:** ‏`LOG_LEVEL=debug node evening.mjs`. المعتاد `info`.\n\n**إن كان كل شيء `error` فلا شيء `error`.** رقم هاتف خاطئ كتبه عميل ليس خطأ في برنامجك. هو `warn`، أو `info`.\n\n**ثلاث مفاجآت في `JSON.stringify`، جرّبناها:**\n\n- ‏`JSON.stringify(new Error("no paper"))` تعطي **`{}`**. السجل يقول إن خطأ حدث، ولا يقول ما هو! اكتب أجزاءه بنفسك: ‏`{ message, stack, cause }`.\n- ‏`Map` و`Set` تصير `{}`، و`NaN` تصير `null`.\n- ‏`BigInt`، أو كائن يشير إلى نفسه: **ترمي خطأ.** سطر سجل يوقف برنامجاً كان يعمل! فاحرس دالة السجل نفسها.',
        'A log has two readers: you today, and a program tomorrow. So write **each line as JSON**: your eye finds things in it, and every program reads it without cutting texts apart. This is what people call a structured log.\n\n```js\nconsole.log(JSON.stringify({ time, level, event, ...data }));\n```\n\n**And four levels are enough:**\n\n| The level | When? | Who cares? |\n| --- | --- | --- |\n| `debug` | details that help while you hunt a mistake | you, and only today |\n| `info` | an ordinary event worth a line | whoever looks things up |\n| `warn` | something strange, and the work went on | somebody looks at it this week |\n| `error` | something was not done | somebody looks at it now |\n\n**And the limit comes from the environment:** `LOG_LEVEL=debug node evening.mjs`. The usual is `info`.\n\n**If everything is an `error`, nothing is an `error`.** A wrong phone number that a customer typed is no mistake of your program. It is a `warn`, or an `info`.\n\n**Three surprises in `JSON.stringify`, which we tried:**\n\n- `JSON.stringify(new Error("no paper"))` gives **`{}`**. The log says that there was an error, and not which! Write its parts yourself: `{ message, stack, cause }`.\n- A `Map` and a `Set` become `{}`, and `NaN` becomes `null`.\n- A `BigInt`, or an object that points to itself: **it throws an error.** A line of the log stops a program that was working! So guard the log function itself.'),
      `const LEVELS = ["debug", "info", "warn", "error"];

function createLog({ level = "info", write = line => console.log(line), now = () => new Date() } = {}) {
  const plain = (key, value) => value instanceof Error ? { message: value.message, ...(value.code && { code: value.code }), ...(value.cause && { cause: value.cause }) }
    : typeof value === "bigint" ? String(value)
    : value instanceof Map ? Object.fromEntries(value) : value instanceof Set ? [...value] : value;
  const put = (name, event, data) => {
    if (LEVELS.indexOf(name) < LEVELS.indexOf(level)) return;
    const head = { time: now().toISOString(), level: name, event };
    let line;
    try { line = JSON.stringify({ ...head, ...data }, plain); }
    catch (error) { line = JSON.stringify({ ...head, unreadable: error.message.split("\\n")[0] }); }      // a log never stops the work
    write(line);
  };
  return Object.fromEntries(LEVELS.map(name => [name, (event, data) => put(name, event, data)]));
}
console.log("as it is:", JSON.stringify({ error: new Error("no paper") }));

const log = createLog({ now: () => new Date(0) });
log.debug("cache.hit", { key: 7 });
log.info("run.end", { sent: 41, stock: new Map([["house", 12]]) });
log.error("print.failed", { error: new Error("no label", { cause: Object.assign(new Error("no paper"), { code: 3 }) }) });
const order = { id: 7 }; order.self = order;
log.warn("strange", { order });`,
      B('‏`log.error("failed", { error })` في مئة مكان. وفي السجل مئة `{}`.', '`log.error("failed", { error })` in a hundred places. And in the log there are a hundred `{}`.'), { node: 1 }),
    L(B('ما لا يدخل السجل', 'What stays out of the log'),
      B('السجل يُنسخ: يرسله زميل في محادثة، ويُحفظ عاماً، ويدخل أداة بحث. فما فيه يخرج من يدك. **لا تكتب فيه ما لا تقبل أن يُرسل بالبريد:**\n\n- مفتاح أو كلمة مرور أو `Authorization`. وانتبه إلى عنوان فيه `?token=…`.\n- رقم بطاقة أو هوية.\n- هاتف كامل، أو عنوان، أو نص رسالة. **رقم الطلب يكفي** لتجد الباقي في مكانه.\n\n**والخطر ليس السطر الذي تكتبه عن قصد.** هو هذا:\n\n```js\nlog.error("request failed", { options });         // and options.headers.authorization is inside\nlog.info("settings", process.env);                // every key that you have\n```\n\nلذلك لا تعتمد على الانتباه. ضع الحارس **داخل دالة السجل**: كل اسم فيه `token` أو `password` أو `secret` أو `authorization` تُخفى قيمته، مهما كان عمقه.\n\n```js\nconst HIDE = ["token", "password", "secret", "authorization", "cookie", "apikey"];\n```\n\n**وللهاتف** اترك آخر رقمين: ‏`********00`. يكفيان لتقول «نعم، هذا هو»، ولا يكفيان ليتصل به أحد.\n\n**والحارس شبكة أخيرة، وليس إذناً.** لا يعرف مفتاحاً داخل نص: ‏`"failed with key abc123"`. اكتب الأشياء التي تحتاجها بأسمائها، لا الكائن كله.\n\n**وإن دخل مفتاح السجل؟** ما تعلمته في الأسبوع 15: غيّر المفتاح. مسح السطر لا يكفي.',
        'A log gets copied: a colleague sends it in a chat, it is kept for a year, it goes into a search tool. So what is in it leaves your hands. **Write nothing into it that you would not send by mail:**\n\n- a key, a password, or an `Authorization`. And mind an address with a `?token=…` in it.\n- the number of a card or an identity.\n- a whole phone number, an address, or the text of a message. **The number of the order is enough** to find the rest in its own place.\n\n**And the danger is not the line that you write on purpose.** It is this:\n\n```js\nlog.error("request failed", { options });         // and options.headers.authorization is inside\nlog.info("settings", process.env);                // every key that you have\n```\n\nSo do not rely on care. Put the guard **inside the log function**: each name with `token`, `password`, `secret` or `authorization` in it has its value hidden, however deep it is.\n\n```js\nconst HIDE = ["token", "password", "secret", "authorization", "cookie", "apikey"];\n```\n\n**And of a phone number** leave the last two digits: `********00`. They are enough to say “yes, that is the one”, and not enough for anybody to call.\n\n**And the guard is a last net, and no permission.** It does not know a key inside a text: `"failed with key abc123"`. Write the things that you need by their names, and not the whole object.\n\n**And if a key got into the log?** It is what you learned in week 15: change the key. To wipe the line is not enough.'),
      `const HIDE = ["token", "password", "secret", "authorization", "cookie", "apikey"];
const simple = name => name.toLowerCase().replaceAll("_", "").replaceAll("-", "");

function guard(value, name = "") {
  if (HIDE.some(word => simple(name).includes(word)) && value != null) return "[hidden]";
  if (simple(name).includes("phone")) return \`\${"*".repeat(Math.max(0, String(value).length - 2))}\${String(value).slice(-2)}\`;
  if (Array.isArray(value)) return value.map(item => guard(item));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, guard(item, key)]));
  return value;
}
console.log(guard({
  order: 1017,
  customer: { name: "Fahad", phone: "0500000000" },
  options: { method: "POST", headers: { Authorization: "Bearer practice-key", "x-api-key": "k-1", accept: "application/json" } },
  tries: [{ status: 402, refresh_token: "r-9" }]
}));
console.log(guard({ note: "failed with key practice-key" }), "<- the guard cannot see into a text");`,
      B('أرسلت السجل إلى شركة الرسائل لتساعدك. وفيه مفتاحك عند شركة الدفع.', 'You sent the log to the company of the messages, so that they could help you. And your key for the payment company was in it.'), { node: 1 }),
    L(B('ملف لكل يوم', 'A file for each day'),
      B('سجل واحد يكبر إلى الأبد: بعد سنة لا يفتحه أي محرر، ولا يجرؤ أحد على حذفه. اجعل اليوم في الاسم:\n\n```text\nlogs/\n  2027-01-01.jsonl\n  2027-01-02.jsonl\n```\n\nالملف الجديد يبدأ وحده، والقديم يُحذف كاملاً. وتجد يوم الأربعاء بلا بحث. هذا أبسط أنواع **التدوير**.\n\n**واكتب بـ`appendFile`،** فهي تضيف في الآخر ولا تمس ما سبق. جرّبنا خمسمئة كتابة معاً من برنامج واحد: خمسمئة سطر سليم، **لكن ترتيبها تغيّر.** فاكتبها بالدور إن كان الترتيب مهماً، أو رتّب بالوقت حين تقرأ.\n\n**وانتظرها قبل النهاية.** ‏`process.exit()` بعد سطر سجل مباشرة قد يضيع السطر، وهو غالباً أهم سطر: سبب الخروج.\n\n**والسطر الأخير قد يكون نصفاً** بعد انقطاع الكهرباء. من يقرأ السجل يتخطى ما لا يُفهم ويعدّه، ولا يتوقف.\n\n**كم نحتفظ؟** ثلاثون يوماً بداية جيدة. واحذف بالاسم، لا بتاريخ الملف: النسخ يغيّر تاريخ الملف. ولا تحذف إلا ما اسمه تاريخ صحيح، فقد وضع أحدهم في المجلد ملفاً مهماً.\n\n**وهنا وقعنا نحن:** أول نسخة من مثال هذه الصفحة فحصت الاسم بـ`Date.parse` وحدها، وحذفت `contract-2020.jsonl`. فهي تقبل كلاماً كثيراً، و`contract-2020` عندها أول يناير 2020! الفحص السليم ذهاب وعودة: نص إلى تاريخ، ثم إلى نص، ويجب أن يعود كما كان.\n\n**وعلى خادم** كثيراً ما تكتفي بـ`console.log`، والنظام يجمع ويدوّر (Docker و`journald`). فاسأل أولاً من يجمع، كي لا يُحفظ كل شيء مرتين.',
        'One log grows for ever: after a year no editor opens it, and nobody dares to delete it. Put the day into the name:\n\n```text\nlogs/\n  2027-01-01.jsonl\n  2027-01-02.jsonl\n```\n\nThe new file begins by itself, and an old one is deleted whole. And you find Wednesday without a search. This is the simplest kind of **rotation**.\n\n**And write with `appendFile`,** which adds at the end and does not touch what came before. We tried five hundred writings at once from one program: five hundred whole lines, **but their order had changed.** So write them in turn if the order matters, or sort by the time when you read.\n\n**And wait for it before the end.** A `process.exit()` right after a line of the log may lose the line, and it is mostly the most important one: the reason for leaving.\n\n**And the last line may be a half** after a power cut. Whoever reads the log skips what makes no sense and counts it, and does not stop.\n\n**How long do we keep them?** Thirty days is a good beginning. Delete by the name, and not by the date of the file: copying changes that date. And delete only what has a right date as its name, as somebody may have put an important file into the folder.\n\n**And here we fell in ourselves:** the first version of the example on this page checked the name with `Date.parse` alone, and deleted `contract-2020.jsonl`. It accepts a great deal, and takes `contract-2020` for the first of January 2020! The right check goes there and back: text to date, and then to text again, and it has to come back as it was.\n\n**And on a server** a `console.log` is often enough, and the system gathers and rotates (Docker, `journald`). So ask first who gathers, or everything will be kept twice.'),
      `import { appendFile, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const folder = "logs", DAY = 86_400_000;
await mkdir(folder, { recursive: true });
for (const name of ["2026-11-20.jsonl", "2026-12-28.jsonl", "contract-2020.jsonl"]) await writeFile(join(folder, name), "{}\\n");

let last = Promise.resolve();                                            // one after another, so the order stays
const day = moment => moment.toLocaleDateString("sv-SE", { timeZone: "Asia/Riyadh" });
const write = (data, now = new Date("2027-01-02T10:00:00+03:00")) => last = last.then(() => appendFile(join(folder, \`\${day(now)}.jsonl\`), \`\${JSON.stringify(data)}\\n\`));
for (let n = 1; n <= 5; n += 1) write({ n });
await last;                                                              // before the end
await appendFile(join(folder, "2027-01-02.jsonl"), '{"n":6,"ev');         // the power went here

const good = [], text = await readFile(join(folder, "2027-01-02.jsonl"), "utf8");
let broken = 0;
for (const line of text.split("\\n").filter(Boolean)) { try { good.push(JSON.parse(line).n); } catch { broken += 1; } }
console.log("in order:", good, "broken lines:", broken);

for (const name of await readdir(folder)) {
  const stem = name.slice(0, -".jsonl".length), date = Date.parse(stem);
  const isDay = !Number.isNaN(date) && new Date(date).toISOString().slice(0, 10) === stem;      // there and back: the same text?
  if (!isDay) console.log(\`\${name} is no day, so it stays. Date.parse alone says:\`, date);
  else if (Date.parse("2027-01-02") - date > 30 * DAY) { await rm(join(folder, name)); console.log("deleted", name); }
}
console.log("left:", await readdir(folder));`,
      B('دوّرت السجل بحذف ما عمره ثلاثون يوماً بتاريخ الملف. نُقل المجلد إلى خادم جديد، فصار كل شيء «من اليوم».', 'You rotated the log by deleting files with a date older than thirty days. The folder was moved to a new server, and everything was “from today”.'), { node: 1 }),
    L(B('من سيعرف؟', 'Who will know?'),
      B('سجل ممتاز لا يفتحه أحد. عندما يفشل شيء يجب أن **يصل** الخبر. ولكن جرّب الطريقة السهلة: رسالة مع كل خطأ. انقطعت خدمة الرسائل ساعة، فوصلت هدى مئتا رسالة. وفي اليوم التالي أسكتت هاتفها. **التنبيه الذي يتكرر يُقتل.**\n\n**قواعد تنبيه يُقرأ:**\n\n1. **مرة واحدة لكل مشكلة.** ثم مرة حين تُحل. وتذكير واحد كل بضع ساعات إن بقيت.\n2. **فيه ما يُفعل:** ماذا توقف، ومنذ متى، وما أول خطوة.\n3. **لما يحتاج إنساناً فقط.** ما أصلحته المحاولة الثانية مكانه السجل.\n4. **فشل التنبيه لا يُسقط العمل.** ضعه في `try`، وله مهلة.\n\n```text\nbad:   Error: ECONNREFUSED 127.0.0.1:443\ngood:  The evening copy failed at 19:02 (the shop does not answer).\n       The last good copy is from yesterday. Nothing is lost: it goes on by itself tomorrow.\n       If it fails again, call the shop company.\n```\n\n**والأخطر لا يرسل شيئاً: برنامج لم يبدأ.** لا خطأ ولا سطر. من ينبّهك أن شيئاً لم يحدث؟\n\nاقلب السؤال: البرنامج يقول كل يوم «**أنا بخير**»، وغيره ينتبه حين يسكت. له اسم قديم من القطارات: dead man\'s switch.\n\n```js\nif (code === 0) await fetch("https://alive.example/evening-copy", { signal: AbortSignal.timeout(5000) }).catch(() => {});\n```\n\nخدمات كثيرة تفعل ذلك. وأبسط منها برنامج ثانٍ، **على جهاز آخر**، يقرأ تاريخ آخر نجاح ويشتكي بعد 26 ساعة.\n\nولماذا جهاز آخر؟ لأن الجهاز المطفأ لا يقول إنه مطفأ.',
        'An excellent log that nobody opens. When something fails, the news has to **arrive**. But try the easy way, a message for each error: the message service was down for an hour, and Huda got two hundred messages. The next day she muted them all. **An alarm that repeats itself gets killed.**\n\n**Rules for an alarm that is read:**\n\n1. **Once for each problem.** Then once when it is solved. And one reminder every few hours if it stays.\n2. **It says what to do:** what has stopped, since when, and what the first step is.\n3. **Only for what needs a person.** What the second try has mended belongs in the log.\n4. **If the alarm fails, the work does not.** Put it into a `try`, with a limit of time.\n\n```text\nbad:   Error: ECONNREFUSED 127.0.0.1:443\ngood:  The evening copy failed at 19:02 (the shop does not answer).\n       The last good copy is from yesterday. Nothing is lost: it goes on by itself tomorrow.\n       If it fails again, call the shop company.\n```\n\n**And the worst one sends nothing: a program that did not begin.** There is no error and no line. Who tells you that something did not happen?\n\nTurn the question round: the program says each day “**I am well**”, and somebody else takes notice when it is silent. It has an old name from the railways, the dead man\'s switch.\n\n```js\nif (code === 0) await fetch("https://alive.example/evening-copy", { signal: AbortSignal.timeout(5000) }).catch(() => {});\n```\n\nMany services do this. Simpler still is a second program, **on another computer**, which reads the date of the last success and complains after 26 hours.\n\nAnd why another computer? Because a computer that is off does not say that it is off.'),
      `const HOUR = 3_600_000;

function createBell({ send, hours = 6 }) {
  const open = new Map();                                                // the problems that somebody knows of
  return async (name, problem, now) => {
    const known = open.get(name);
    let text = null;
    if (problem && !known) text = \`\${name}: \${problem}\`;
    else if (problem && now - known.told >= hours * HOUR) text = \`\${name}: still not working, for \${Math.round((now - known.since) / HOUR)} hours\`;
    else if (!problem && known) text = \`\${name}: works again, after \${Math.round((now - known.since) / HOUR)} hours\`;
    if (problem) open.set(name, { since: known?.since ?? now, told: text ? now : known.told }); else open.delete(name);
    if (text) try { await send(text); } catch { /* the log has it; the work goes on */ }
  };
}
const sent = [], bell = createBell({ send: async text => sent.push(text) });
for (let hour = 0; hour < 12; hour += 0.25) {                            // the program runs each quarter of an hour
  await bell("sms", hour >= 2 && hour < 10 ? "the service does not answer" : null, hour * HOUR);
}
console.log("runs: 48, failed: 32, messages:", sent.length);
console.log(sent.join("\\n"));`,
      B('كل يوم رسالة «تم بنجاح». بعد شهر لا يقرؤها أحد، ويوم لم تصل لم ينتبه أحد.', 'Each day a message says “all went well”. After a month nobody reads it, and on the day when it did not come nobody noticed.'), { node: 1 })
  ],
  practice: [
    P('خذ برنامجاً من برامجك، واكتب خمسة أسئلة قد تُسأل عنه في الصباح. ثم اجعل سجله يجيب عنها.', 'Take one of your programs, and write five questions that somebody may ask of it in the morning. Then let its log answer them.', 'اقرأ السجل وحده، بلا الكود، وأجب عن الخمسة.', 'Read the log alone, without the code, and answer all five.'),
    P('اطبع `JSON.stringify` لخطأ، و`Map`، و`NaN`، و`undefined`، وتاريخ.', 'Print the `JSON.stringify` of an error, a `Map`, a `NaN`, an `undefined` and a date.', '‏`{}` مرتان، و`null`، ويختفي `undefined`، والتاريخ نص كامل.', 'There is a `{}` twice, a `null`, the `undefined` is gone, and the date is a whole text.'),
    P('ابحث في سجلاتك الموجودة عن كلمات `token` و`Bearer` و`password`.', 'Search the logs that you have for the words `token`, `Bearer` and `password`.', 'لا نتيجة. وإن وجدت فغيّر المفتاح اليوم.', 'There is no result. And if there is one, change that key today.'),
    P('اجعل `LOG_LEVEL=debug` يظهر أسطراً أكثر، وشغّل البرنامج بالطريقتين.', 'Let `LOG_LEVEL=debug` show more lines, and run the program in both ways.', 'النتيجة على `stdout` لا تتغيّر. وأسطر السجل وحدها تزيد.', 'The result on `stdout` does not change. Only the lines of the log become more.'),
    P('اكتب `report.mjs` يقرأ سجل الأمس، ويطبع: كم مرة عمل، وكم خطأ، وأكثر خطأ تكرر.', 'Write a `report.mjs` that reads the log of yesterday and prints: how many runs, how many errors, and the most frequent error.', 'أضف سطراً تالفاً بيدك: يعدّه، ولا يتوقف.', 'Add a broken line by hand: it counts it, and does not stop.'),
    P('أعد كتابة ثلاث رسائل خطأ عندك لهدى: ماذا توقف، وهل ضاع شيء، وما أول خطوة.', 'Rewrite three of your error messages for Huda: what has stopped, whether anything is lost, and what the first step is.', 'لا اسم دالة فيها، ولا كلمة `undefined`.', 'There is no name of a function in them, and no word `undefined`.')
  ],
  drills: [
    D(B('اكتب `line(level, event, data, now)`: سطر JSON يبدأ بـ`time` ثم `level` ثم `event` ثم البيانات. الخطأ في البيانات يصير `{ message, code }`، و`code` فقط إن وُجد. وإن كان في البيانات اسم `level` أو `time` فلا يكتب فوق الأصل.', 'Write `line(level, event, data, now)`: a line of JSON that begins with `time`, then `level`, then `event`, and then the data. An error in the data becomes `{ message, code }`, and the `code` only if there is one. And if the data has a name such as `level` or `time`, it does not write over the real one.'),
      `function line(level, event, data, now) {
  return JSON.stringify({ time: now.toISOString(), level, event, ...data });
}`,
      { test: `const now = new Date("2027-01-02T16:00:00Z"), head = '{"time":"2027-01-02T16:00:00.000Z",';
expect(line("info", "run.end", { sent: 3 }, now), head + '"level":"info","event":"run.end","sent":3}', "an ordinary line");
expect(line("error", "print", { error: new Error("no paper") }, now), head + '"level":"error","event":"print","error":{"message":"no paper"}}', "an error");
expect(line("error", "print", { error: Object.assign(new Error("gone"), { code: "ENOENT" }) }, now), head + '"level":"error","event":"print","error":{"message":"gone","code":"ENOENT"}}', "an error with a code");
expect(JSON.parse(line("warn", "stock", { level: 3, time: "soon", item: "Decaf" }, now)), { time: "2027-01-02T16:00:00.000Z", level: "warn", event: "stock", item: "Decaf" }, "names that clash");
expect(line("info", "x", undefined, now), head + '"level":"info","event":"x"}', "no data");` },
      [B('‏`JSON.stringify(value, (key, value) => …)` تسأل دالتك عن كل قيمة.', '`JSON.stringify(value, (key, value) => …)` asks your function about each value.'), B('‏`{ ...head, ...data, ...head }`: الأول يحفظ الترتيب، والأخير يغلب.', '`{ ...head, ...data, ...head }`: the first keeps the order, and the last one wins.'), B('قيمة `undefined` لا تُكتب، فـ`code: error.code` تكفي.', 'An `undefined` is not written, so `code: error.code` is enough.')],
      `function line(level, event, data, now) {
  const head = { time: now.toISOString(), level, event };
  return JSON.stringify({ ...head, ...data, ...head }, (key, value) =>
    value instanceof Error ? { message: value.message, code: value.code } : value);
}`),
    D(B('اكتب `guard(value)`: نسخة تُخفى فيها قيمة كل اسم يحتوي `token` أو `password` أو `secret` (بأي حجم للحروف) فتصير `"[hidden]"`، في أي عمق، وداخل القوائم أيضاً. لا تغيّر الأصل. و`null` تبقى `null`.', 'Write `guard(value)`: a copy in which the value of each name that contains `token`, `password` or `secret` (in letters of any size) becomes `"[hidden]"`, at any depth, and inside lists too. Do not change the original. A `null` stays a `null`.'),
      `function guard(value) {
  const copy = { ...value };
  if (copy.token) copy.token = "[hidden]";
  return copy;
}`,
      { test: `const data = { order: 7, smsToken: "abc", user: { name: "Reem", Password: "x", tags: ["a", "b"] }, calls: [{ SECRET: 1, ok: true }, null] }, before = structuredClone(data);
expect(guard(data), { order: 7, smsToken: "[hidden]", user: { name: "Reem", Password: "[hidden]", tags: ["a", "b"] }, calls: [{ SECRET: "[hidden]", ok: true }, null] }, "deep inside");
expect(data, before, "the original");
expect([guard("text"), guard(5), guard(null), guard([1])], ["text", 5, null, [1]], "what is no object");
expect(guard({ tokens: { a: 1 } }), { tokens: "[hidden]" }, "a whole object is hidden");` },
      [B('دالة تنادي نفسها: قائمة، ثم كائن، ثم غير ذلك كما هو.', 'A function that calls itself: a list, then an object, and everything else as it is.'), B('‏`Object.fromEntries(Object.entries(value).map(([name, item]) => …))`.', '`Object.fromEntries(Object.entries(value).map(([name, item]) => …))`.'), B('‏`typeof null` هي `"object"`.', '`typeof null` is `"object"`.')],
      `function guard(value) {
  const words = ["token", "password", "secret"];
  if (Array.isArray(value)) return value.map(guard);
  if (value === null || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([name, item]) =>
    [name, words.some(word => name.toLowerCase().includes(word)) ? "[hidden]" : guard(item)]));
}`),
    D(B('اكتب `summary(text)`: ‏`text` سجل، في كل سطر JSON فيه `level` و`event`. أعد `{ lines, errors, broken, worst }`: عدد الأسطر السليمة، وعدد `error`، وعدد الأسطر التي لا تُفهم، و`worst` اسم الحدث الأكثر تكراراً بين الأخطاء أو `null`. الأسطر الفارغة لا تُعدّ.', 'Write `summary(text)`: `text` is a log, and each line is JSON with a `level` and an `event`. Return `{ lines, errors, broken, worst }`: how many sound lines, how many with `error`, how many that cannot be read, and `worst`, the event most frequent among the errors, or `null`. Empty lines are not counted.'),
      `function summary(text) {
  const all = text.split("\\n").map(line => JSON.parse(line));
  return { lines: all.length, errors: all.filter(one => one.level === "error").length, broken: 0, worst: null };
}`,
      { test: `const row = (level, event) => JSON.stringify({ level, event });
expect(summary([row("info", "a"), row("error", "sms"), row("error", "print"), row("error", "sms"), ""].join("\\n")), { lines: 4, errors: 3, broken: 0, worst: "sms" }, "a day");
expect(summary([row("info", "a"), '{"level":"err'].join("\\r\\n")), { lines: 1, errors: 0, broken: 1, worst: null }, "the power went");
expect(summary(""), { lines: 0, errors: 0, broken: 0, worst: null }, "an empty file");
expect(summary([row("warn", "x"), row("warn", "x"), row("error", "y")].join("\\n")).worst, "y", "only errors count for the worst");` },
      [B('‏`try { … JSON.parse … } catch { broken += 1; }` لكل سطر.', '`try { … JSON.parse … } catch { broken += 1; }` for each line.'), B('‏`Map` من اسم الحدث إلى العدد، ثم الأكبر.', 'A `Map` from the event to its count, and then the largest.')],
      `function summary(text) {
  const counts = new Map();
  let lines = 0, errors = 0, broken = 0, worst = null;
  for (const line of text.split("\\n").map(part => part.trim()).filter(Boolean)) {
    let one;
    try { one = JSON.parse(line); } catch { broken += 1; continue; }
    lines += 1;
    if (one.level !== "error") continue;
    errors += 1;
    counts.set(one.event, (counts.get(one.event) ?? 0) + 1);
    if (worst === null || counts.get(one.event) > counts.get(worst)) worst = one.event;
  }
  return { lines, errors, broken, worst };
}`),
    D(B('اكتب `createBell(send, wait)`: تعيد دالة `bell(name, problem, now)`. مشكلة جديدة: ترسل `name: problem`. المشكلة نفسها ما زالت: لا ترسل إلا بعد مرور `wait` منذ آخر رسالة عنها. انتهت (`problem` هي `null`) وكانت معروفة: ترسل `name: works again`. وكل اسم وحده. وإن رمت `send` خطأ فلا يخرج من `bell`.', 'Write `createBell(send, wait)`: it returns a function `bell(name, problem, now)`. A new problem: it sends `name: problem`. The same problem is still there: it sends only when `wait` has passed since the last message about it. It is over (the `problem` is `null`) and it was known: it sends `name: works again`. Each name is on its own. And if `send` throws an error, it does not come out of `bell`.'),
      `function createBell(send, wait) {
  return (name, problem, now) => {
    if (problem) send(\`\${name}: \${problem}\`);
  };
}`,
      { test: `const sent = [], bell = createBell(text => sent.push(text), 100);
bell("sms", "down", 0); bell("sms", "down", 50); bell("sms", "down", 99);
expect(sent, ["sms: down"], "once");
bell("sms", "down", 100); bell("sms", "down", 150);
expect(sent, ["sms: down", "sms: down"], "a reminder");
bell("print", "no paper", 160); bell("sms", null, 170); bell("sms", null, 180); bell("mail", null, 190);
expect(sent.slice(2), ["print: no paper", "sms: works again"], "another name, and the end");
bell("sms", "down", 200);
expect(sent.at(-1), "sms: down", "it comes back");
const bad = createBell(() => { throw new Error("no network"); }, 100);
expect(bad("x", "y", 0), undefined, "the bell is broken, and the work goes on");` },
      [B('‏`Map` من الاسم إلى وقت آخر رسالة.', 'A `Map` from the name to the time of the last message.'), B('رتّب الأسئلة: هل انتهت؟ هل هي معروفة ووقتها لم يأتِ؟', 'Put the questions in order: is it over? Is it known, and not yet due?')],
      `function createBell(send, wait) {
  const told = new Map();
  const say = text => { try { send(text); } catch { /* the work goes on */ } };
  return (name, problem, now) => {
    if (!problem) {
      if (told.delete(name)) say(\`\${name}: works again\`);
      return;
    }
    if (told.has(name) && now - told.get(name) < wait) return;
    told.set(name, now);
    say(\`\${name}: \${problem}\`);
  };
}`),
    D(B('اكتب `silent(jobs, now)`: ‏`jobs` قائمة `{ name, every, last }`: كل كم ساعة يجب أن يعمل، ووقت آخر نجاح بالميلي ثانية (أو `null` إن لم ينجح أبداً). أعد جملة لكل من سكت أكثر من موعده بساعتين: ‏`copy: silent for 30 hours`، بالتقريب إلى الأسفل. و`report: never worked` لمن لم ينجح. الأطول سكوتاً أولاً، ومن لم ينجح أبداً قبل الجميع.', 'Write `silent(jobs, now)`: `jobs` is a list of `{ name, every, last }`: how many hours may pass between two runs, and the time of the last success in milliseconds (or `null` if there was none). Return a sentence for each that is silent for more than two hours beyond its time: `copy: silent for 30 hours`, rounded down. And `report: never worked` for one without a success. The longest silence comes first, and those that never worked before all.'),
      `function silent(jobs, now) {
  return jobs.filter(job => now - job.last > job.every * 3600000).map(job => \`\${job.name}: silent for \${(now - job.last) / 3600000} hours\`);
}`,
      { test: `const HOUR = 3600000, now = 100 * HOUR;
expect(silent([{ name: "copy", every: 24, last: 69.5 * HOUR }], now), ["copy: silent for 30 hours"], "one is silent");
expect(silent([{ name: "copy", every: 24, last: 74 * HOUR }, { name: "sms", every: 1, last: 97 * HOUR }], now), [], "26 hours are still allowed");
expect(silent([{ name: "a", every: 1, last: 90 * HOUR }, { name: "b", every: 24, last: 10 * HOUR }, { name: "c", every: 1, last: null }], now), ["c: never worked", "b: silent for 90 hours", "a: silent for 10 hours"], "the order");
expect(silent([{ name: "z", every: 24, last: 99 * HOUR }], now), [], "all is well");` },
      [B('احسب الساعات أولاً: ‏`last === null ? Infinity : (now - last) / HOUR`.', 'Work out the hours first: `last === null ? Infinity : (now - last) / HOUR`.'), B('‏`every + 2` هو الحد، و`>` وليس `>=`.', '`every + 2` is the limit, and it is a `>` and not a `>=`.')],
      `function silent(jobs, now) {
  return jobs
    .map(({ name, every, last }) => ({ name, every, hours: last === null ? Infinity : (now - last) / 3_600_000 }))
    .filter(({ every, hours }) => hours > every + 2)
    .toSorted((a, b) => b.hours > a.hours ? 1 : -1)
    .map(({ name, hours }) => hours === Infinity ? \`\${name}: never worked\` : \`\${name}: silent for \${Math.floor(hours)} hours\`);
}`)
  ],
  code: [
    C(B('‏log.mjs: سجل لكل يوم، بلا أسرار', 'log.mjs: a log for each day, without secrets'), `// log.mjs      one line of JSON for each event, a file for each day, and no secrets
import { appendFile, mkdir, readdir, rm } from "node:fs/promises";
import { join } from "node:path";

const LEVELS = ["debug", "info", "warn", "error"], HIDE = ["token", "password", "secret", "authorization", "cookie", "apikey"];

function plain(name, value) {                                          // JSON asks this function about each value
  const short = name.toLowerCase().replaceAll("_", "").replaceAll("-", "");
  if (value != null && HIDE.some(word => short.includes(word))) return "[hidden]";
  if (value instanceof Error) return { message: value.message, code: value.code, stack: value.stack, cause: value.cause };
  return typeof value === "bigint" ? String(value) : value;
}

export function createLog(folder, { level = process.env.LOG_LEVEL ?? "info", zone = "Asia/Riyadh", screen = true } = {}) {
  const run = Math.random().toString(36).slice(2, 8);
  let last = mkdir(folder, { recursive: true }).catch(error => console.error(\`no log: \${error.message}\`));

  const put = (name, event, data = {}) => {
    if (LEVELS.indexOf(name) < LEVELS.indexOf(level)) return;
    const now = new Date(), head = { time: now.toISOString(), level: name, run, event };
    let line;
    try { line = JSON.stringify({ ...head, ...data, ...head }, plain); }
    catch (error) { line = JSON.stringify({ ...head, unreadable: error.message }); }
    if (screen) console.error(line);
    const file = join(folder, \`\${now.toLocaleDateString("sv-SE", { timeZone: zone })}.jsonl\`);
    last = last.then(() => appendFile(file, \`\${line}\\n\`)).catch(error => console.error(\`no log: \${error.message}\`));
  };
  return { ...Object.fromEntries(LEVELS.map(name => [name, (event, data) => put(name, event, data)])), done: () => last };
}

export async function cleanLogs(folder, { days = 30, now = Date.now() } = {}) {
  for (const name of await readdir(folder)) {
    const stem = name.slice(0, -6), date = Date.parse(stem);
    if (Number.isNaN(date) || \`\${new Date(date).toISOString().slice(0, 10)}.jsonl\` !== name) continue;      // only what is named after a day
    if (now - date > days * 86_400_000) await rm(join(folder, name));
  }
}

// const log = createLog(join(import.meta.dirname, "logs"));
// log.info("run.start", { orders: 41 });
// await log.done();                                                    // the last line of your program`, { node: 1 })
  ],
  words: [
    W('log entry', 'سطر واحد في السجل عن حدث واحد', 'one line of a log about one event', 'Each log entry has a time and a name.'),
    W('structured log', 'سجل كل سطر فيه بيانات، لا جملة', 'a log in which each line is data and not a sentence', 'A structured log can be counted by a program.'),
    W('run ID', 'قيمة واحدة في كل أسطر التشغيل الواحد', 'one value in all lines of a single run', 'Search for the run ID to see that evening alone.'),
    W('log rotation', 'ملف جديد كل يوم، والقديم يُحذف كاملاً', 'a new file each day, while old ones are deleted whole', 'With log rotation the disk never fills up.'),
    W('false alarm', 'تنبيه بلا مشكلة حقيقية', 'an alarm without a real problem', 'After ten false alarms nobody looks.'),
    W('silence', 'غياب خبر كان يجب أن يأتي', 'the absence of news that should have come', 'Silence for 26 hours is a problem too.')
  ],
  read: [
    R('The Twelve-Factor App: Logs', 'https://12factor.net/logs', 'صفحة قصيرة: لماذا يكتب البرنامج على `stdout`، ويجمع غيره.', 'A short page: why a program writes to `stdout`, and somebody else gathers.'),
    R('OWASP: Logging', 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html', 'اقرأ قائمة «ما لا يُكتب»، وقارنها بسجلك.', 'Read the list of what to leave out, and compare it with your log.')
  ],
  challenge: B('أضف `log.mjs` إلى مشروع النسخة، ثم أعط السجل وحده لزميل، بلا الكود، واسأله عشرة أسئلة: متى عمل آخر مرة؟ وكم طلباً نسخ؟ وهل انتظر المتجر؟ وكم مرة؟ وهل توقف أحد في الوسط؟ كل سؤال لا يجد له جواباً ينقصك به سطر. وكل سطر لم يحتج إليه في سؤال احذفه.',
        'Add `log.mjs` to the project of the copy, and then give a colleague the log alone, without the code, and ask ten questions: when did it run last, how many orders did it copy, did it wait for the shop, how many times, did anybody stop it in the middle? For each question without an answer you lack a line. And each line that no question needed you delete.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst error = new Error("no paper");\nconsole.log(JSON.stringify(error));\n```', 'What is printed?\n\n```js\nconst error = new Error("no paper");\nconsole.log(JSON.stringify(error));\n```'), ['{}'], B('رسالة الخطأ ليست من الأجزاء التي يكتبها JSON. خذها بنفسك.', 'The message of an error is not among the parts that JSON writes. Take it out yourself.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst levels = ["debug", "info", "warn", "error"];\nconst shown = levels.filter(l => levels.indexOf(l) >= levels.indexOf("warn"));\nconsole.log(shown.length);\n```', 'What is printed?\n\n```js\nconst levels = ["debug", "info", "warn", "error"];\nconst shown = levels.filter(l => levels.indexOf(l) >= levels.indexOf("warn"));\nconsole.log(shown.length);\n```'), ['2'], B('مع الحد `warn` يظهر هذا المستوى وما فوقه فقط: ‏`warn` و`error`.', 'With the limit `warn` only `warn` and `error` are shown.'), {}),
    T(B('أكمل اسم المتغير الذي يرفع تفاصيل السجل: `____=debug node evening.mjs`', 'Complete the name of the variable that raises the detail of the log: `____=debug node evening.mjs`'), ['LOG_LEVEL'], B('نرفع التفاصيل يوم البحث عن خطأ، بلا أن نغيّر الكود.', 'We raise the detail on the day when we hunt a mistake, without changing the code.'), {}),
    Q(B('عميل كتب رقم هاتف خاطئاً. أي مستوى؟', 'A customer typed a wrong phone number. Which level?'), [
      '`warn`',
      '`error`',
      '`debug`',
      '`fatal`'
    ], B('برنامجك سليم، والعمل استمر. ‏`error` لما يحتاج إنساناً الآن.', 'Your program is sound, and the work went on. An `error` is for what needs a person now.')),
    Q(B('ما فائدة رقم التشغيل في كل سطر؟', 'What is the use of a run number in each line?'), [
      B('يجمع أسطر مرة واحدة', 'it brings the lines of one run together'),
      B('يرتب الملفات في المجلد', 'it sorts the files in the folder'),
      B('يمنع تشغيل نسختين', 'it stops two copies from running'),
      B('يجعل السطر أقصر', 'it makes the line shorter')
    ], B('عملت نسختان متقاربتان، فاختلطت أسطرهما. به تفصلهما.', 'Two copies ran close together, and their lines are mixed. With it you take them apart.')),
    Q(B('أي سطر هو الخطر على مفاتيحك؟', 'Which line is the danger to your keys?'), [
      '`log.error("failed", { options })`',
      '`log.error("failed", { order: 7 })`',
      '`log.info("run.end", { sent: 41 })`',
      '`log.warn("slow", { ms: 9100 })`'
    ], B('الكائن الكامل يحمل معه `headers`، وفيها المفتاح.', 'The whole object carries its `headers` with it, and the key is in them.')),
    Q(B('الخدمة متوقفة منذ ساعة، والبرنامج يعمل كل دقيقة. كم رسالة تصل إلى هدى؟', 'The service has been down for an hour, and the program runs each minute. How many messages does Huda get?'), [
      B('واحدة', 'one'),
      B('ستون', 'sixty'),
      B('لا شيء حتى الصباح', 'none until the morning'),
      B('واحدة كل عشر دقائق', 'one every ten minutes')
    ], B('ثم رسالة حين تعمل. التنبيه الذي يتكرر يُسكته الناس.', 'And then another when it works again. An alarm that repeats itself gets muted.')),
    Q(B('البرنامج لم يبدأ أصلاً منذ ثلاثة أيام. من يعرف؟', 'The program has not even begun for three days. Who knows?'), [
      B('برنامج آخر ينتظر خبره', 'another program that waits for it'),
      B('البرنامج نفسه، في سجله', 'the program itself, in its log'),
      B('‏`uncaughtException` فيه', 'its own `uncaughtException`'),
      B('من يقرأ رقم الخروج', 'whoever reads the exit code')
    ], B('ما لم يعمل لا يكتب شيئاً. فالسكوت نفسه هو الخبر.', 'What did not run writes nothing. So the silence itself is the news.')),
    O(B('رتّب ما تفعله حين يقول أحدهم: «لم تصلني الرسالة أمس».', 'Put in order what you do when somebody says: “I did not get the message yesterday.”'), [
      B('تفتح سجل يوم أمس', 'open the log of yesterday'),
      B('تبحث عن رقم الطلب', 'search for the number of the order'),
      B('تقرأ كل أسطر ذلك التشغيل', 'read all lines of that run'),
      B('تجد السبب في سطر الفشل', 'find the reason in the line of the failure'),
      B('تعيد الإرسال وتخبره', 'send it again, and tell them')
    ], B('الملف باليوم، ثم الطلب، ثم التشغيل: كل خطوة تضيّق البحث.', 'The file by the day, then the order, and then the run: each step makes the search smaller.'))
  ]
};
