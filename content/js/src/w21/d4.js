// JavaScript week 21, day 4 — time and memory: which day it is, where a period begins and ends, what a workflow remembers between two nights, doing a thing once, and questions to a large JSON in one line.
// Measured 2027-01-02 in n8n 2.42.5 with GENERIC_TIMEZONE=Asia/Riyadh: all answers of Luxon and JMESPath, and the memory (kept also when a later node failed, never kept in a manual run: seen in the source).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الوقت، والذاكرة بين ليلتين', 'Time, and the memory between two nights'),
  goal: B('تأخذ اليوم الصحيح في المنطقة الصحيحة، وتكتب الفترات بلا فراغ، وتجعل الـworkflow يتذكر ما رآه، وتختار أين تضع علامة «تم»، وتسأل جواباً كبيراً سؤالاً قصيراً.',
        'You take the right day in the right zone, write periods without a gap, let a workflow remember what it saw, choose where to put the mark “done”, and ask a large answer a short question.'),
  learn: [
    L(B('أي يوم هو الآن؟', 'Which day is it now?'),
      B('الساعة الواحدة والنصف ليلاً في الرياض، يوم 6 يناير. اسأل جافاسكريبت:\n\n```js\nnew Date().toISOString().slice(0, 10)      // "2027-01-05"\n```\n\nأمس! لأن `toISOString` تجيب بتوقيت UTC، وهو قبلنا بثلاث ساعات. تقرير يعمل بعد منتصف الليل، وبهذا السطر، **يأخذ يوماً غير الذي تظنه**.\n\nفي عقدة Code عندك أداة أفضل: ‏**Luxon**، وهي جاهزة باسمين: `DateTime`، و`$now` (الآن) و`$today` (أول هذا اليوم). وهي تعرف **منطقة الـworkflow**، من إعداداته. هذا ما أعطته عندنا:\n\n| الكود | الجواب |\n|---|---|\n| `$now.toISODate()` | اليوم في الرياض |\n| `DateTime.fromISO(\'2027-01-05T22:30:00Z\').toISO()` | `2027-01-06T01:30:00.000+03:00` |\n| `DateTime.fromISO(\'2027-01-31\').plus({ months: 1 }).toISODate()` | `2027-02-28` |\n| `DateTime.fromISO(\'2027-02-30\').isValid` | `false`، بلا خطأ |\n| `DateTime.fromFormat(\'05/01/2027\', \'dd/MM/yyyy\').toISODate()` | `2027-01-05` |\n| `d.setLocale(\'ar\').toFormat(\'cccc d LLLL\')` | ‏الأربعاء 6 يناير |\n\n**ثلاثة أفخاخ:**\n\n1. **المنطقة غير مضبوطة.** في نسخة تديرها بنفسك، الافتراضي هو `America/New_York`. اضبط `GENERIC_TIMEZONE`، أو منطقة الـworkflow.\n2. **تاريخ خاطئ لا يرمي خطأ.** يعطي `isValid: false`، ثم `null` في الناتج. افحصه.\n3. **بعد العقدة يصير نصاً.** ‏`$json.day.plus(…)` لا تعمل في العقدة التالية. اقرأه من جديد بـ`DateTime.fromISO`.\n\n**ومن أجل الاختبار:** لا تسأل عن `$now` داخل دوالك. خذها مرة في الأعلى، ومررها. هكذا تجرّب ليلة رأس السنة في أي يوم.',
        'It is half past one at night in Riyadh, on the 6th of January. Ask JavaScript:\n\n```js\nnew Date().toISOString().slice(0, 10)      // "2027-01-05"\n```\n\nYesterday! For `toISOString` answers in UTC, and that is three hours behind us. A report that runs after midnight, with this line, **takes another day than you think**.\n\nIn a Code node you have a better tool: **Luxon**, and it is ready under these names: `DateTime`, and `$now` (now) and `$today` (the beginning of this day). It knows **the time zone of the workflow**, from its settings. This is what it gave us:\n\n| The code | The answer |\n|---|---|\n| `$now.toISODate()` | the day in Riyadh |\n| `DateTime.fromISO(\'2027-01-05T22:30:00Z\').toISO()` | `2027-01-06T01:30:00.000+03:00` |\n| `DateTime.fromISO(\'2027-01-31\').plus({ months: 1 }).toISODate()` | `2027-02-28` |\n| `DateTime.fromISO(\'2027-02-30\').isValid` | `false`, without an error |\n| `DateTime.fromFormat(\'05/01/2027\', \'dd/MM/yyyy\').toISODate()` | `2027-01-05` |\n| `d.setLocale(\'ar\').toFormat(\'cccc d LLLL\')` | the day and the month in Arabic |\n\n**Three traps:**\n\n1. **The zone is not set.** In an n8n that you run yourself, it is `America/New_York` if you say nothing. Set `GENERIC_TIMEZONE`, or the zone of the workflow.\n2. **A wrong date throws no error.** It gives `isValid: false`, and then a `null` in the result. Check it.\n3. **After the node it is a text.** `$json.day.plus(…)` does not work in the next node. Read it again with `DateTime.fromISO`.\n\n**And for the sake of tests:** do not ask for `$now` inside your functions. Take it once at the top, and pass it on. So you can try New Year\'s Eve on any day.'),
      `// the same moment, and the day that each place calls it
const dayIn = (time, zone) => new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(time);
const moment = new Date("2027-01-05T22:30:00Z");

console.log("toISOString:     ", moment.toISOString().slice(0, 10));
for (const zone of ["Asia/Riyadh", "America/New_York", "UTC"]) console.log(zone.padEnd(17), dayIn(moment, zone));

// a date that does not exist: what Luxon does not say loudly, and what you can ask for
function realDay(text) {
  const date = new Date(\`\${text}T00:00:00Z\`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== text) throw new Error(\`“\${text}” is not a day\`);
  return text;
}
for (const text of ["2027-02-28", "2027-02-30", "05/01/2027"]) { try { console.log("✓", realDay(text)); } catch (error) { console.log("✗", error.message); } }

// now comes from outside, so New Year's Eve can be tried on any day
const greeting = now => dayIn(now, "Asia/Riyadh").endsWith("-01-01") ? "Happy new year" : "Good evening";
console.log(greeting(new Date("2026-12-31T20:59:00Z")), "→", greeting(new Date("2026-12-31T21:00:00Z")));`,
      B('كان التقرير يعمل في الواحدة ليلاً ويأخذ «أمس» من `toISOString`. فأخذ كل ليلة يوم أول أمس، ولم ينتبه أحد لأن الأرقام تبدو عادية.', 'The report ran at one at night, and took “yesterday” from `toISOString`. So each night it took the day before yesterday, and nobody noticed, for the numbers looked quite normal.'), { run: 'js' }),
    L(B('أين يبدأ أمس، وأين ينتهي؟', 'Where does yesterday begin, and where does it end?'),
      B('«كل طلبات أمس» سؤال عن **فترة**. اكتبها دائماً هكذا: من البداية **داخلة**، إلى النهاية **غير داخلة**:\n\n```text\nfrom = 2027-01-04T21:00:00Z      (00:00 on the 5th in Riyadh)\nto   = 2027-01-05T21:00:00Z      (00:00 on the 6th in Riyadh)\ncreated >= from && created < to\n```\n\nولماذا لا `<= 23:59:59`؟ لأن طلباً في `23:59:59.500` لا يكون في أي يوم. وبـ`<` لا فراغ ولا تداخل: نهاية يوم هي بداية التالي.\n\n**مع Luxon في العقدة:**\n\n```js\nconst to = $today, from = to.minus({ days: 1 });                     // yesterday\nconst month = $today.startOf("month");                                // last month: month.minus({ months: 1 }) … month\nconst week = $today.minus({ days: $today.weekday % 7 });              // the week that began on Sunday\n```\n\n‏`startOf("week")` تعطي **الاثنين**، فلأسبوع يبدأ الأحد نحسبه كما في السطر الأخير. جرّبناه يوم الثلاثاء 5 يناير: أعطى الأحد 3 يناير.\n\n**واليوم ليس 24 ساعة دائماً.** في الرياض نعم. وفي نيويورك ليلة 14 مارس 2027 فيها 23 ساعة:\n\n| الكود، من 13 مارس 09:00 | الجواب |\n|---|---|\n| `.plus({ days: 1 })` | 14 مارس **09:00** |\n| `.plus({ hours: 24 })` | 14 مارس **10:00** |\n\nإن كان عندك زبائن هناك فقل ما تقصده: يوماً، أو 24 ساعة.\n\n**وعند من تسأل؟** الخدمات تأخذ غالباً وقتاً بـ`Z`. أرسل `from.toUTC().toISO()`. ومن يرسل تاريخاً بلا منطقة يترك الخادم يخمّن.',
        '“All orders of yesterday” is a question about **a period**. Always write it like this: from the beginning, which is **in it**, to the end, which is **not in it**:\n\n```text\nfrom = 2027-01-04T21:00:00Z      (00:00 on the 5th in Riyadh)\nto   = 2027-01-05T21:00:00Z      (00:00 on the 6th in Riyadh)\ncreated >= from && created < to\n```\n\nAnd why not `<= 23:59:59`? Because an order at `23:59:59.500` would then be in no day at all. With a `<` there is no gap and no overlap: the end of one day is the beginning of the next.\n\n**With Luxon in the node:**\n\n```js\nconst to = $today, from = to.minus({ days: 1 });                     // yesterday\nconst month = $today.startOf("month");                                // last month: month.minus({ months: 1 }) … month\nconst week = $today.minus({ days: $today.weekday % 7 });              // the week that began on Sunday\n```\n\n`startOf("week")` gives you a **Monday**, so for a week that begins on Sunday we work it out as in the last line. We tried it with Tuesday, the 5th of January: it gave Sunday, the 3rd.\n\n**And a day does not always have 24 hours.** In Riyadh it does. In New York, the night to the 14th of March 2027 is one hour short:\n\n| The code, from the 13th of March, 09:00 | The answer |\n|---|---|\n| `.plus({ days: 1 })` | the 14th, **09:00** |\n| `.plus({ hours: 24 })` | the 14th, **10:00** |\n\nIf you have customers there, say which one you mean: a day, or 24 hours.\n\n**And what do you send to a service?** Most of them take a time with a `Z`. Send `from.toUTC().toISO()`. Whoever sends a date without a zone leaves it to the server to guess.'),
      `const DAY = 86_400_000, iso = time => new Date(time).toISOString();
const riyadh = day => Date.parse(\`\${day}T00:00:00+03:00\`);               // the moment when that day begins in Riyadh, where the clock never changes
const dayOf = time => iso(time + 3 * 3_600_000).slice(0, 10);

function periods(now) {
  const today = riyadh(dayOf(now)), [year, month] = dayOf(now).split("-").map(Number), weekday = new Date(\`\${dayOf(now)}T00:00:00Z\`).getUTCDay();
  const first = (y, m) => riyadh(iso(Date.UTC(y, m - 1, 1)).slice(0, 10));
  return { yesterday: [today - DAY, today], "this week": [today - weekday * DAY, today + DAY], "last month": [first(year, month - 1), first(year, month)] };
}
const now = Date.parse("2027-01-05T22:30:00Z");                          // 01:30 on the 6th in Riyadh
for (const [name, [from, to]] of Object.entries(periods(now))) console.log(name.padEnd(11), iso(from), "→", iso(to), \` \${dayOf(from)} … \${dayOf(to - 1)}\`);

const orders = ["2027-01-04T20:59:59.999Z", "2027-01-04T21:00:00.000Z", "2027-01-05T20:59:59.500Z", "2027-01-05T21:00:00.000Z"];
const [from, to] = periods(now).yesterday, inside = (time, end) => time >= from && end(time);
console.log("with <          ", orders.filter(one => inside(Date.parse(one), time => time < to)).length);
console.log("with <= 23:59:59", orders.filter(one => inside(Date.parse(one), time => time <= to - 1000)).length, "- one order is in no day");`,
      B('طلب في آخر نصف ثانية من الشهر لم يظهر في تقرير يناير ولا في تقرير فبراير. ووجده مدقق الحسابات.', 'An order in the last half second of the month was neither in the report of January nor in the one of February. The auditor found it.'), { run: 'js' }),
    L(B('ماذا يتذكر الـworkflow؟', 'What does a workflow remember?'),
      B('كل تشغيل يبدأ من الصفر. لكن سؤالاً مثل «ما الجديد منذ المرة الماضية؟» يحتاج إلى ذاكرة. في عقدة Code ذاكرة صغيرة جاهزة:\n\n```js\nconst memory = $getWorkflowStaticData("global");\nmemory.last ??= null;\n```\n\nهو سجل عادي. غيّره، فيحفظه n8n مع الـworkflow ويعطيك إياه في المرة القادمة. ‏`"global"` لكل العقد، و`"node"` لهذه العقدة وحدها.\n\n**خمس حقائق قبل أن تعتمد عليه:**\n\n1. **لا يُحفظ حين تشغّل بيدك من المحرر.** فقط في التشغيل الحقيقي، من الجدول أو من webhook. فلا تستغرب أن العدّاد يبقى 1 وأنت تجرّب.\n2. **يُحفظ حتى إن فشلت عقدة بعدها.** جرّبناه: العدّاد زاد، والـworkflow أحمر. (الدرس القادم كله عن هذا.)\n3. **يُحفظ كنص JSON**: لا `Set` ولا `Map` ولا تاريخ.\n4. **للأشياء الصغيرة.** رقم، ووقت، وبضع مئات من المعرّفات. وللكثير: قاعدة بيانات، أو Data table في n8n.\n5. **ليس قفلاً.** تشغيلان في اللحظة نفسها يقرآن القديم نفسه، والأخير يكتب فوق الأول.\n\n**وضع حداً للحجم:** قائمة تكبر كل ليلة تصير بطيئة بعد سنة. احتفظ بآخر 500:\n\n```js\nmemory.seen = [...memory.seen, ...fresh].slice(-500);\n```\n\n**وأول تشغيل؟** الذاكرة فارغة، فكل شيء «جديد»: ألف رسالة إلى ألف زبون! قرر ما يحدث: احفظ ما هناك، ولا ترسل شيئاً.',
        'Each run begins from nothing. But a question such as “what is new since last time?” needs a memory. In a Code node there is a small one, ready to use:\n\n```js\nconst memory = $getWorkflowStaticData("global");\nmemory.last ??= null;\n```\n\nIt is a plain record. Change it, and n8n stores it with the workflow and gives it back to you the next time. `"global"` is for all nodes, and `"node"` for this node only.\n\n**Five facts before you rely on it:**\n\n1. **It is not stored when you run by hand in the editor.** Only in a real run, from a schedule or a webhook. So do not wonder when the counter stays at 1 while you try things.\n2. **It is stored even if a later node fails.** We tried it: the counter went up, and the workflow was red. (The next lesson is all about that.)\n3. **It is stored as JSON text**: no `Set`, no `Map` and no date.\n4. **It is for small things.** A number, a time, a few hundred ids. For many: a database, or a Data table in n8n.\n5. **It is no lock.** Two runs at the same moment read the same old values, and the last one writes over the first.\n\n**And put a limit on its size:** a list that grows every night is slow after a year. Keep the last 500:\n\n```js\nmemory.seen = [...memory.seen, ...fresh].slice(-500);\n```\n\n**And the first run?** The memory is empty, so everything is “new”: a thousand messages to a thousand customers! Decide what happens: store what is there, and send nothing.'),
      `import { runNode } from "./room.mjs";

const code = \`
const KEEP = 4;
const memory = $getWorkflowStaticData("global");
const first = memory.seen === undefined;
memory.seen ??= [];

const fresh = $input.all().filter(item => !memory.seen.includes(item.json.order));
memory.seen = [...memory.seen, ...fresh.map(item => item.json.order)].slice(-KEEP);

return first ? [] : fresh;                   // the first night: remember them, and tell nobody
\`;
const memory = { global: {}, node: {} };
const nights = [["A", "B"], ["A", "B", "C"], ["B", "C"], ["C", "D", "E"], ["A", "E"]];
for (const [n, orders] of nights.entries()) {
  const { items } = await runNode({ code, memory, items: orders.map(order => ({ json: { order } })) });
  console.log(\`night \${n + 1}: came \${orders.join(" ")}\`.padEnd(22), "new:", items.map(item => item.json.order).join(" ") || "-", " remembers:", memory.global.seen.join(" "));
}
console.log("In night 5 the old A came back, and was new again: the memory is shorter than the list.");`,
      B('شغّلوا workflow جديداً على متجر عمره ثلاث سنوات. في الدقيقة الأولى خرجت رسالة «شكراً على طلبك» إلى أربعة آلاف زبون قديم.', 'They turned on a new workflow in a shop that was three years old. In the first minute a message “thank you for your order” went out to four thousand old customers.'), { node: 1 }),
    L(B('مرة واحدة، لا مرتين ولا صفراً', 'Once, and not twice or never'),
      B('ثلاثة طلبات جديدة. العقدة الأولى كتبت في الذاكرة «رأيتها»، والثانية ترسل رسائل. أرسلت الأولى، ثم انقطع الإنترنت. ماذا يحدث الليلة القادمة؟\n\n**السؤال كله: متى تكتب العلامة؟**\n\n| العلامة | إن انقطع في المنتصف |\n|---|---|\n| **قبل** الإرسال | الثاني والثالث لن تصلهما رسالة أبداً، ولا أحد يعرف |\n| **بعد** كل الإرسال | الأول تصله رسالة ثانية |\n| **بعد كل واحد** | الأسوأ: واحد فقط يتكرر |\n\nلا يوجد سطر رابع اسمه «تماماً مرة واحدة». بين «أُرسلت» و«كُتب أنها أُرسلت» لحظة، وقد ينقطع كل شيء فيها. فاختر **أي خطأ أهون**:\n\n- رسالة «طلبك في الطريق»: مرتان أهون من لا شيء. **العلامة بعد.**\n- سحب مبلغ من بطاقة: **لا هذا ولا ذاك**. هنا تحتاج إلى مساعدة الطرف الآخر.\n\n**والمساعدة هي مفتاح للعملية.** أرسل مع الطلب رقماً ثابتاً، مثل `charge-MK-1042`. إن وصل مرتين تجيب الخدمة بالجواب الأول، ولا تسحب من جديد. رأيت هذا في الأسبوع 14. والرقم **من البيانات**، لا من `Math.random()`: وإلا كان جديداً في كل محاولة.\n\n**وتشغيلان معاً؟** جدول كل خمس دقائق، والعمل أخذ سبعاً. الاثنان يقرآن الذاكرة القديمة ويرسلان. فاجعل الفترة أطول من أطول تشغيل، أو اعتمد على قاعدة بيانات تقول «هذا الرقم موجود» (الأسبوع 33).',
        'Three orders are new. The first node wrote “I saw them” into the memory, and the second one sends messages. It sent the first, and then the internet went down. What happens in the next night?\n\n**The whole question is: when do you write the mark?**\n\n| The mark | If it breaks off halfway |\n|---|---|\n| **before** sending | the second and the third never get a message, and nobody knows |\n| **after** all are sent | the first one gets a second message |\n| **after each one** | at worst, just one of them comes twice |\n\nThere is no fourth line called “exactly once”. Between “it was sent” and “it is written that it was sent” there is a moment, and everything may break off in it. So choose **which mistake is the smaller one**:\n\n- A message “your order is on its way”: twice is better than never. **The mark comes after.**\n- Taking money from a card: **neither of them**. Here you need help from the other side.\n\n**And that help is a key for the operation.** Send a fixed number along, such as `charge-MK-1042`. If it arrives twice, the service gives its first answer again, and takes no money a second time. You saw this in week 14. The number comes **from the data**, and not from `Math.random()`: if not, it would be new with each attempt.\n\n**And two runs at once?** The schedule says every five minutes, and the work took seven. Both read the old memory, and both send. So make the pause longer than the longest run, or rely on a database that says “this number is here already” (week 33).'),
      `const orders = ["MK-1", "MK-2", "MK-3"];

// a service where the line breaks after the second message. With a key it does a thing only once
function makeService() {
  const done = [], keys = new Set(); let calls = 0;
  return { done, send(order, key) { calls += 1; if (calls === 3) throw new Error("the line is down"); if (key && keys.has(key)) return; if (key) keys.add(key); done.push(order); if (calls === 2) throw new Error("no answer came back"); } };
}
const ways = {
  "mark before": (memory, service) => { const fresh = orders.filter(one => !memory.includes(one)); memory.push(...fresh); for (const one of fresh) service.send(one); },
  "mark after all": (memory, service) => { const fresh = orders.filter(one => !memory.includes(one)); for (const one of fresh) service.send(one); memory.push(...fresh); },
  "mark after each": (memory, service) => { for (const one of orders.filter(one => !memory.includes(one))) { service.send(one); memory.push(one); } },
  "after each, and a key": (memory, service) => { for (const one of orders.filter(one => !memory.includes(one))) { service.send(one, \`message-\${one}\`); memory.push(one); } },
};
for (const [name, night] of Object.entries(ways)) {
  const memory = [], service = makeService();
  for (let n = 1; n <= 4; n += 1) try { night(memory, service); } catch { /* red tonight. Tomorrow it runs again */ }
  const times = orders.map(order => service.done.filter(one => one === order).length);
  console.log(name.padEnd(22), orders.map((order, i) => \`\${order}: \${times[i]}×\`).join("  "), times.every(n => n === 1) ? " ✓" : "");
}`,
      B('كان المفتاح `Date.now()`. انقطع الجواب، فأعاد البرنامج المحاولة بمفتاح جديد. وسُحب المبلغ مرتين.', 'The key was `Date.now()`. The answer got lost, so the program tried again with a new key. And the money was taken twice.'), { run: 'js' }),
    L(B('سؤال في سطر: JMESPath', 'A question in one line: JMESPath'),
      B('جواب خدمة التوصيل فيه ستة مستويات، وتريد منه رموز الأصناف فقط. في n8n لغة صغيرة للأسئلة، اسمها **JMESPath**: تكتب الطريق، فتأخذ ما في آخره.\n\n```js\n$jmespath(answer, "orders[].items[].sku")\n```\n\n**البيانات أولاً، ثم السؤال.** هذا ما أعطته على ثلاثة طلبات، أحدها بلا `total`:\n\n| السؤال | الجواب |\n|---|---|\n| `orders[*].id` | `[1, 2, 3]` |\n| `orders[*].total` | `[30, 110]`: **بلا الثالث، وبلا خبر** |\n| ``orders[?total > `100`].id`` | `[2]` |\n| `orders[].{ n: id, first: items[0].sku }` | سجلات جديدة |\n| `sum(orders[].total)` | `140` |\n| `nothing.here` | `null`، بلا خطأ |\n\nالأعداد داخل السؤال بين علامتي `` ` ``. و`[]` تفرد القوائم في قائمة واحدة، و`[*]` لا تفعل.\n\n**وفي جافاسكريبت؟** كل سطر في الجدول تكتبه بما تعرفه، والمثال يقارن. فمتى هذه ومتى تلك؟\n\n- **في خانة عقدة أخرى** (expression): ‏JMESPath قصيرة، ولا مكان لكود طويل.\n- **في عقدة Code**: جافاسكريبت. تعرفها، ولها رسائل خطأ، وتختبرها في غرفتك.\n\n**والصمت هو الفخ هنا.** خدمة غيّرت `items` إلى `lines`؟ الأولى تعطي `[]` إلى الأبد. والكود الذي كتب `order.items.map` يقف ويقول أين. فإن استعملتها، فافحص أن الجواب ليس فارغاً.',
        'The answer of the courier is six levels deep, and all you want from it are the codes of the items. In n8n there is a small language for such questions. It is called **JMESPath**: you write the way, and you get what is at its end.\n\n```js\n$jmespath(answer, "orders[].items[].sku")\n```\n\n**The data comes first, and then the question.** This is what it gave for three orders, one of them without a `total`:\n\n| The question | The answer |\n|---|---|\n| `orders[*].id` | `[1, 2, 3]` |\n| `orders[*].total` | `[30, 110]`: **without the third, and without a word** |\n| ``orders[?total > `100`].id`` | `[2]` |\n| `orders[].{ n: id, first: items[0].sku }` | new records |\n| `sum(orders[].total)` | `140` |\n| `nothing.here` | `null`, and no error |\n\nNumbers inside a question stand between two `` ` ``. And `[]` puts the lists into one list, while `[*]` does not.\n\n**And in JavaScript?** You can write each line of the table with what you know, and the example compares. So when do you take which?\n\n- **In a field of another node** (an expression): JMESPath is short, and there is no room for long code.\n- **In a Code node**: JavaScript. You know it, it has error messages, and you test it in your room.\n\n**And here the trap is the silence.** A service changed `items` to `lines`? The first one gives `[]` for ever. Code with an `order.items.map` in it stops, and says where. So if you do use it, check that the answer is not empty.'),
      `const answer = { orders: [{ id: 1, total: 30, items: [{ sku: "A", q: 2 }, { sku: "B", q: 1 }] }, { id: 2, total: 110, items: [{ sku: "A", q: 5 }] }, { id: 3, items: [] }] };
const { orders } = answer;

// JMESPath in n8n                                 the same in JavaScript
console.log("orders[].items[].sku          ", orders.flatMap(order => order.items.map(item => item.sku)));
console.log("orders[*].total               ", orders.map(order => order.total), "← here you can see that one is missing");
console.log("orders[?total > \`100\`].id     ", orders.filter(order => order.total > 100).map(order => order.id));
console.log("orders[].{n: id, first: …}    ", JSON.stringify(orders.map(order => ({ n: order.id, first: order.items[0]?.sku ?? null }))));
console.log("sum(orders[].total)           ", orders.reduce((sum, order) => sum + (order.total ?? 0), 0));
console.log("nothing.here                  ", answer.nothing?.here);

// the silent way and the loud way, on the day when the service changes a name
const changed = { orders: orders.map(({ items, ...order }) => ({ ...order, lines: items })) };
console.log("silent:", changed.orders.flatMap(order => order.items?.map(item => item.sku) ?? []));
try { changed.orders.flatMap(order => order.items.map(item => item.sku)); } catch (error) { console.log("loud:  ", error.message); }`,
      B('أضافوا `?.` في كل مكان كي «لا ينكسر شيء». غيّرت الخدمة اسماً واحداً، فصار التقرير فارغاً ثلاثة أسابيع، وبلا خطأ واحد.', 'They put a `?.` everywhere, so that “nothing breaks”. The service changed one name, and the report was empty for three weeks, without a single error.'), { run: 'js' })
  ],
  practice: [
    P('في عقدة Code أعد `$now.zoneName` و`$now.toISO()` و`new Date().toISOString()`.', 'In a Code node, return `$now.zoneName`, `$now.toISO()` and `new Date().toISOString()`.', 'هل المنطقة هي التي تريدها؟ إن لم تكن، فغيّرها من إعدادات الـworkflow.', 'Is it the zone that you want? If not, change it in the settings of the workflow.'),
    P('اكتب على ورقة بداية ونهاية «الشهر الماضي» بتوقيت UTC، ثم احسبهما بـLuxon.', 'On paper, write the beginning and the end of “last month” in UTC, and then work them out with Luxon.', 'كم ساعة الفرق بين ما كتبته أولاً والصحيح؟', 'How many hours are there between what you wrote first and what is right?'),
    P('شغّل عدّاداً بـ`$getWorkflowStaticData` ثلاث مرات من المحرر، ثم فعّل الـworkflow بجدول كل دقيقة.', 'Run a counter with `$getWorkflowStaticData` three times in the editor, and then turn the workflow on with a schedule of one minute.', 'في المحرر يبقى 1. ومن الجدول يزيد. الآن تعرف لماذا.', 'In the editor it stays at 1. From the schedule it goes up. Now you know why.'),
    P('اختر workflow يرسل شيئاً، واسأل: أين العلامة، قبل الإرسال أم بعده؟', 'Choose a workflow that sends something, and ask: where is the mark, before the sending or after it?', 'افصل الإنترنت بعد أول رسالة في خيالك. من خسر؟', 'In your mind, pull the plug after the first message. Who lost something?'),
    P('صدّر workflow فيه ذاكرة، وابحث في الملف عن `staticData`.', 'Export a workflow with a memory, and look for `staticData` in the file.', 'ترى كل ما حفظته. هل فيه شيء لا يجوز أن يذهب إلى Git؟', 'You see all that you stored. Is there anything that must not go into Git?'),
    P('خذ جواباً كبيراً من أي خدمة، واكتب ثلاثة أسئلة عنه بـJMESPath وبجافاسكريبت.', 'Take a large answer from any service, and write three questions about it, in JMESPath and in JavaScript.', 'غيّر اسم خانة في البيانات. أيهما أخبرك؟', 'Change the name of a field in the data. Which of the two told you?')
  ],
  drills: [
    D(B('اكتب `yesterday(now)`: ‏`now` وقت ISO بـ`Z`. أعد `{ from, to }` لأمس **في الرياض** (+3 دائماً)، كوقتين ISO بـ`Z` مثل `2027-01-04T21:00:00.000Z`. البداية داخلة والنهاية غير داخلة.', 'Write `yesterday(now)`: `now` is an ISO time with a `Z`. Return `{ from, to }` for yesterday **in Riyadh** (always +3), as two ISO times with a `Z`, such as `2027-01-04T21:00:00.000Z`. The beginning is in it, and the end is not.'),
      `function yesterday(now) {
  const today = now.slice(0, 10);
  return { from: \`\${today}T00:00:00.000Z\`, to: \`\${today}T23:59:59.000Z\` };
}`,
      { test: `expect(yesterday("2027-01-05T22:30:00Z"), { from: "2027-01-04T21:00:00.000Z", to: "2027-01-05T21:00:00.000Z" }, "01:30 on the 6th in Riyadh");
expect(yesterday("2027-01-05T20:59:59Z"), { from: "2027-01-03T21:00:00.000Z", to: "2027-01-04T21:00:00.000Z" }, "one second before midnight");
expect(yesterday("2027-01-05T21:00:00Z").from, "2027-01-04T21:00:00.000Z", "just midnight"); expect(yesterday("2027-03-01T09:00:00Z").from, "2027-02-27T21:00:00.000Z", "over the end of a month");` },
      [B('أضف ثلاث ساعات، وخذ أول عشرة أحرف: هذا هو اليوم في الرياض.', 'Add three hours and take the first ten letters: that is the day in Riyadh.'), B('‏`Date.parse(day + "T00:00:00+03:00")` هي لحظة بدايته، ثم اطرح 86,400,000.', '`Date.parse(day + "T00:00:00+03:00")` is the moment when it begins. Then take 86,400,000 away.')],
      `function yesterday(now) {
  const iso = time => new Date(time).toISOString();
  const today = iso(Date.parse(now) + 3 * 3_600_000).slice(0, 10), to = Date.parse(\`\${today}T00:00:00+03:00\`);
  return { from: iso(to - 86_400_000), to: iso(to) };
}`),
    D(B('اكتب `lastMonths(day, count)`: ‏`day` مثل `2027-02-15`. أعد قائمة بآخر `count` شهور **كاملة**، الأقدم أولاً، وكل واحد `{ from, to }` كأيام: `from` أول يوم فيه، و`to` أول يوم بعده.', 'Write `lastMonths(day, count)`: `day` is like `2027-02-15`. Return a list of the last `count` **full** months, the oldest first, each as `{ from, to }` with days: `from` is its first day, and `to` is the first day after it.'),
      `function lastMonths(day, count) {
  const [year, month] = day.split("-").map(Number);
  return Array.from({ length: count }, (_, i) => ({ from: \`\${year}-0\${month - i - 1}-01\`, to: \`\${year}-0\${month - i - 1}-31\` }));
}`,
      { test: `expect(lastMonths("2027-02-15", 1), [{ from: "2027-01-01", to: "2027-02-01" }], "one month");
expect(lastMonths("2027-02-01", 3), [{ from: "2026-11-01", to: "2026-12-01" }, { from: "2026-12-01", to: "2027-01-01" }, { from: "2027-01-01", to: "2027-02-01" }], "over the new year");
expect(lastMonths("2027-12-31", 2).map(one => one.from), ["2027-10-01", "2027-11-01"], "the last day of a year"); expect(lastMonths("2027-05-05", 0), [], "none");
expect(lastMonths("2027-01-31", 13)[0].from, "2025-12-01", "more than a year back");` },
      [B('‏`new Date(Date.UTC(year, month, 1))` تقبل شهراً سالباً، وتذهب إلى السنة السابقة.', '`new Date(Date.UTC(year, month, 1))` takes a month below zero too, and goes to the year before.'), B('نهاية كل شهر هي بداية الذي بعده: دالة واحدة `first(n)`.', 'The end of a month is the beginning of the next: one function `first(n)` does both.')],
      `function lastMonths(day, count) {
  const [year, month] = day.split("-").map(Number);
  const first = back => new Date(Date.UTC(year, month - 1 - back, 1)).toISOString().slice(0, 10);
  return Array.from({ length: count }, (_, i) => ({ from: first(count - i), to: first(count - i - 1) }));
}`),
    D(B('اكتب `fresh(rows, memory, keep)`: أعد الصفوف التي `id` لها ليس في `memory.seen`، وكل `id` مرة واحدة. ثم اجعل `memory.seen` آخر `keep` معرّفات، كقائمة عادية. في **أول** تشغيل (لا توجد `seen`) احفظها وأعد `[]`.', 'Write `fresh(rows, memory, keep)`: return the rows whose `id` is not in `memory.seen`, each `id` once. Then make `memory.seen` the last `keep` ids, as a plain list. In the **first** run (there is no `seen`), store them and return `[]`.'),
      `function fresh(rows, memory, keep) {
  memory.seen ??= new Set();
  const list = rows.filter(row => !memory.seen.has(row.id));
  list.forEach(row => memory.seen.add(row.id));
  return list;
}`,
      { test: `const rows = (...ids) => ids.map(id => ({ id })), travel = memory => JSON.parse(JSON.stringify(memory));
let memory = {}; expect(fresh(rows(1, 2), memory, 4), [], "the first run tells nobody"); memory = travel(memory); expect(memory, { seen: [1, 2] }, "but it remembers");
expect(fresh(rows(2, 3, 3), memory, 4), rows(3), "one is new, and it came twice"); memory = travel(memory); expect(memory.seen, [1, 2, 3], "the memory");
fresh(rows(4, 5), memory, 4); expect(travel(memory).seen, [2, 3, 4, 5], "only the last four");
memory = {}; fresh([], memory, 4); expect(travel(memory), { seen: [] }, "a first run with nothing"); expect(fresh(rows(9), memory, 4), rows(9), "and after it all are new");` },
      [B('اقرأ أولاً: ‏`const first = memory.seen === undefined`.', 'First of all: `const first = memory.seen === undefined`.'), B('داخل الدالة استعمل `Set`، واحفظ في الآخر `[...set].slice(-keep)`.', 'Use a `Set` inside the function, and store `[...set].slice(-keep)` at the end.')],
      `function fresh(rows, memory, keep) {
  const first = memory.seen === undefined, seen = new Set(memory.seen ?? []);
  const list = rows.filter(row => !seen.has(row.id) && seen.add(row.id));
  memory.seen = [...seen].slice(-keep);
  return first ? [] : list;
}`),
    D(B('بدل ألف معرّف نحفظ **آخر وقت** رأيناه. لكن صفين قد يحملان الوقت نفسه. اكتب `since(rows, memory)`: أعد الصفوف الأحدث من `memory.time`، والتي وقتها يساويه وليست في `memory.ids`، مرتبة بالوقت. ثم احفظ أحدث وقت، ومعرّفات **كل** ما رأيته بذلك الوقت. الأوقات ISO بالشكل نفسه.', 'In place of a thousand ids we store **the last time** that we saw. But two rows may have the same time. Write `since(rows, memory)`: return the rows that are newer than `memory.time`, and those with just that time that are not in `memory.ids`, sorted by time. Then store the newest time, and the ids of **all** that you saw with that time. The times are ISO, all in the same form.'),
      `function since(rows, memory) {
  const list = rows.filter(row => row.time > (memory.time ?? ""));
  memory.time = list.at(-1)?.time;
  return list;
}`,
      { test: `const row = (id, time) => ({ id, time }), ids = list => list.map(one => one.id); let memory = {};
expect(ids(since([row(2, "T2"), row(1, "T1")], memory)), [1, 2], "sorted by time"); expect(memory, { time: "T2", ids: [2] }, "the memory");
expect(ids(since([row(1, "T1"), row(2, "T2"), row(3, "T2")], memory)), [3], "another row with the same time"); expect({ time: memory.time, ids: [...memory.ids].sort() }, { time: "T2", ids: [2, 3] }, "both ids are remembered");
expect(ids(since([row(2, "T2"), row(3, "T2")], memory)), [], "nothing new"); expect(memory.time, "T2", "and the time stays");
expect(ids(since([row(4, "T3"), row(5, "T4"), row(6, "T4")], memory)), [4, 5, 6], "three new ones"); expect(memory, { time: "T4", ids: [5, 6] }, "only the ids of the newest time");
expect(since([], memory), [], "an empty answer"); expect(memory, { time: "T4", ids: [5, 6] }, "does not forget anything");` },
      [B('الشرط: ‏`row.time > time || (row.time === time && !ids.includes(row.id))`.', 'The condition: `row.time > time || (row.time === time && !ids.includes(row.id))`.'), B('إن بقي الوقت كما هو فأضف إلى `ids`. وإن تقدّم فابدأها من جديد.', 'If the time stays the same, add to the `ids`. If it moves on, begin them anew.')],
      `function since(rows, memory) {
  const { time = "", ids = [] } = memory;
  const list = rows.filter(row => row.time > time || (row.time === time && !ids.includes(row.id))).toSorted((a, b) => (a.time < b.time ? -1 : a.time > b.time ? 1 : 0));
  if (list.length === 0) return list;
  const newest = list.at(-1).time, now = list.filter(row => row.time === newest).map(row => row.id);
  memory.time = newest;
  memory.ids = newest === time ? [...ids, ...now] : now;
  return list;
}`),
    D(B('اكتب `ask(data, path)`: لغة أسئلة صغيرة. ‏`a.b` تدخل، و`a[]` تدخل كل عنصر في القائمة وتجمع الأجوبة في قائمة واحدة مفرودة. مثل `orders[].items[].sku`. وبخلاف JMESPath، خانة **غير موجودة** ترمي خطأ فيه اسمها، وكذلك `[]` على ما ليس قائمة.', 'Write `ask(data, path)`: a small language for questions. `a.b` goes in, and `a[]` goes into each element of a list and puts the answers into one flat list. An example is `orders[].items[].sku`. Unlike JMESPath, a field that **is not there** throws an error with its name in it, and so does a `[]` on something that is no list.'),
      `function ask(data, path) {
  return path.split(".").reduce((value, name) => value?.[name], data);
}`,
      { test: `const data = { shop: { name: "Mokha" }, orders: [{ id: 1, items: [{ sku: "A" }, { sku: "B" }] }, { id: 2, items: [] }, { id: 3, items: [{ sku: "C" }] }] };
expect(ask(data, "shop.name"), "Mokha", "two steps in"); expect(ask(data, "orders[].id"), [1, 2, 3], "a list"); expect(ask(data, "orders[].items[].sku"), ["A", "B", "C"], "a list in a list"); expect(ask(data, "orders[].items[]").length, 3, "the last step is a list too");
expect(ask({ a: { b: 0 } }, "a.b"), 0, "a zero is a value"); expect(ask({ a: [] }, "a[].b"), [], "an empty list");
for (const [path, name] of [["shop.city", "city"], ["orders[].lines[].sku", "lines"], ["shop[].name", "shop"]]) { let message = "no error"; try { ask(data, path); } catch (error) { message = error.message; } assert(message.includes(name), \`\${path}: the message was “\${message}”\`); }` },
      [B('احمل دائماً قائمة قيم، وابدأ بـ`[data]`. كل خطوة `flatMap`.', 'Always carry a list of values, and begin with `[data]`. Each step is a `flatMap`.'), B('في الآخر: إن لم يكن في الطريق `[]` فأعد القيمة الأولى وحدها.', 'At the end: if there was no `[]` on the way, return only the first value.')],
      `function ask(data, path) {
  let values = [data];
  for (const step of path.split(".")) {
    const list = step.endsWith("[]"), name = list ? step.slice(0, -2) : step;
    values = values.flatMap(value => {
      if (typeof value !== "object" || value === null || !(name in value)) throw new Error(\`there is no “\${name}” (\${path})\`);
      if (list && !Array.isArray(value[name])) throw new Error(\`“\${name}” is no list (\${path})\`);
      return list ? value[name] : [value[name]];
    });
  }
  return path.includes("[]") ? values : values[0];
}`)
  ],
  code: [
    C(B('عقدة: طلبات أمس، والجديد منها فقط', 'A node: the orders of yesterday, and only the new ones'), `// Code node “New orders of yesterday”, mode: Run Once for All Items
// In:     orders { order, created }, created is a time with its zone
// Out:    those of yesterday in the zone of the workflow that were not given out before
// Memory: the last 500 order numbers. It is stored only in real runs, and not when you press the button in the editor

const KEEP = 500;
const to = $today, from = to.minus({ days: 1 });                         // $today: the beginning of this day, in the zone of the workflow

const times = $input.all().map((item, i) => {
  const created = DateTime.fromISO(item.json.created);
  if (!created.isValid) throw new Error(\`item \${i} (\${item.json.order}): created is "\${item.json.created}"\`);
  return created;
});

const memory = $getWorkflowStaticData("global");
const first = memory.seen === undefined, seen = new Set(memory.seen ?? []);

const fresh = $input.all().filter((item, i) => times[i] >= from && times[i] < to && !seen.has(item.json.order) && seen.add(item.json.order));
memory.seen = [...seen].slice(-KEEP);

return first ? [] : fresh;                                               // the first night only learns`, { show: 1, lang: 'js' })
  ],
  words: [
    W('workflow time zone', 'المنطقة التي يحسب بها الـworkflow الأيام', 'the zone in which a workflow counts its days', 'Set the workflow time zone to Riyadh.'),
    W('half-open range', 'فترة بدايتها داخلة ونهايتها غير داخلة', 'a period with its beginning in it, and its end not in it', 'A half-open range leaves no gap between two days.'),
    W('static data', 'ذاكرة صغيرة تبقى بين تشغيلين', 'a small memory that stays between two runs', 'The last order number is in the static data.'),
    W('high-water mark', 'آخر نقطة وصلنا إليها', 'the last point that we got to', 'We store the newest time as a high-water mark.'),
    W('delivery guarantee', 'وعد: كم مرة تصل الرسالة إن انقطع العمل', 'a promise of how often a message arrives if the work breaks off', 'Our delivery guarantee is once or twice, and never zero.'),
    W('first run', 'أول تشغيل، والذاكرة فارغة', 'the run in which the memory is still empty', 'The first run only learns, and sends nothing.')
  ],
  read: [
    R('n8n: Luxon', 'https://docs.n8n.io/data/specific-data-types/luxon/', 'اقرأ ما يُقال عن المنطقة الافتراضية، ثم جرّب `$now` عندك.', 'Read what it says about the zone that is set at first, and then try `$now` in yours.'),
    R('Luxon: Math', 'https://moment.github.io/luxon/#/math', 'اقرأ الفرق بين وقت التقويم ووقت الساعة: اليوم ليس دائماً 24 ساعة.', 'Read the difference between calendar time and clock time: a day is not always 24 hours.')
  ],
  challenge: B('اكتب عقدة **تذكير**: كل طلب لم يُدفع بعد ثلاثة أيام تصل صاحبه رسالة، وبعد سبعة أيام رسالة ثانية، ثم لا شيء بعدها. القواعد: لا رسالة يوم الجمعة (أجّلها إلى السبت)، ولا رسالة مرتين ولو عمل الـworkflow كل ساعة، ومن دفع يُنسى من الذاكرة. اكتبها في ملف، ومرّر `now` من الخارج، وجرّب في غرفتك **أسبوعين كاملين في ثانية واحدة**: حلقة تقدّم الساعة ساعة كل مرة، وسجل بكل رسالة خرجت. كم رسالة خرجت لكل زبون؟ ثم أوقف الإرسال في منتصف ليلة، وانظر ما الذي يتكرر.',
        'Write a node for **reminders**: whoever has not paid after three days gets a message, after seven days a second one, and nothing after that. The rules: no message on a Friday (leave it for Saturday), no message twice even if the workflow runs every hour, and whoever has paid is taken out of the memory. Write it in a file, pass `now` in from outside, and in your room try **two full weeks in one second**: a loop that moves the clock on by one hour each time, and a list of every message that went out. How many did each customer get? Then break the sending off in the middle of a night, and see what comes twice.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst moment = new Date("2027-01-05T22:30:00Z");\nconsole.log(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" }).format(moment));\n```', 'What is printed?\n\n```js\nconst moment = new Date("2027-01-05T22:30:00Z");\nconsole.log(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh" }).format(moment));\n```'), ['2027-01-06'], B('في الرياض الساعة الواحدة والنصف من اليوم التالي.', 'In Riyadh it is half past one on the next day.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst memory = { seen: [1, 2, 3] };\nmemory.seen = [...memory.seen, 4, 5].slice(-3);\nconsole.log(memory.seen.join(" "));\n```', 'What is printed?\n\n```js\nconst memory = { seen: [1, 2, 3] };\nmemory.seen = [...memory.seen, 4, 5].slice(-3);\nconsole.log(memory.seen.join(" "));\n```'), ['3 4 5'], B('نبقي الآخر فقط، فلا تكبر الذاكرة كل ليلة.', 'We keep only the last ones, so that the memory does not grow every night.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst memory = JSON.parse(JSON.stringify({ seen: new Set(["A", "B"]) }));\nconsole.log(Array.isArray(memory.seen), Object.keys(memory.seen).length);\n```', 'What is printed?\n\n```js\nconst memory = JSON.parse(JSON.stringify({ seen: new Set(["A", "B"]) }));\nconsole.log(Array.isArray(memory.seen), Object.keys(memory.seen).length);\n```'), ['false 0'], B('الذاكرة تُحفظ كنص JSON، والـ`Set` تصير سجلاً فارغاً. احفظ قائمة.', 'The memory is stored as JSON text, and a `Set` becomes an empty record. Store a list.'), {}),
    Q(B('تريد طلبات أمس كلها. أي شرط صحيح؟', 'You want all orders of yesterday. Which condition is right?'), [
      '`created >= from && created < to`',
      '`created > from && created < to`',
      '`created >= from && created <= to`',
      '`created > from && created <= to`'
    ], B('البداية داخلة والنهاية غير داخلة، فكل لحظة في يوم واحد فقط.', 'The beginning is in it and the end is not, so each moment is in just one day.')),
    Q(B('شغّلت العدّاد خمس مرات من المحرر، وبقي 1. ما السبب؟', 'You ran the counter five times in the editor, and it stayed at 1. Why?'), [
      B('التشغيل اليدوي لا يحفظ الذاكرة', 'a run by hand does not store the memory'),
      B('نسيت أن تكتب `return` في آخر الكود', 'you forgot the `return` at the end of the code'),
      B('الذاكرة تُحفظ مرة واحدة في اليوم', 'the memory is stored once a day'),
      B('يجب أن تكتب `save()` بعد التغيير', 'you must call `save()` after a change')
    ], B('فعّل الـworkflow بجدول، فيزيد العدّاد في كل تشغيل.', 'Turn the workflow on with a schedule, and the counter goes up with each run.')),
    Q(B('رسالة «طلبك في الطريق». متى تكتب أنها أُرسلت؟', 'A message “your order is on its way”. When do you write down that it was sent?'), [
      B('بعد كل رسالة مباشرة', 'right after each message'),
      B('قبل أول رسالة في القائمة', 'before the first message of the list'),
      B('في الصباح التالي', 'on the next morning'),
      B('لا حاجة إلى كتابتها', 'there is no need to write it')
    ], B('إن انقطع العمل تتكرر رسالة واحدة على الأكثر، ولا تضيع واحدة.', 'If the work breaks off, one message at most comes twice, and none gets lost.')),
    Q(B('ما المفتاح الجيد لعملية سحب مبلغ طلب؟', 'What is a good key for taking the money of an order?'), [
      '`charge-MK-1042`',
      '`Date.now()`',
      '`crypto.randomUUID()`',
      B('رقم المحاولة: 1 ثم 2 ثم 3', 'the number of the attempt: 1, 2, 3')
    ], B('المحاولة الثانية يجب أن تحمل المفتاح نفسه. وما يأتي من الساعة أو الحظ يختلف كل مرة.', 'The second attempt has to carry the same key. What comes from a clock or from chance is another one each time.')),
    Q(B('سؤال `orders[*].total` أعطى قيمتين من ثلاثة طلبات. لماذا؟', 'The question `orders[*].total` gave two values for three orders. Why?'), [
      B('طلب بلا `total`، وJMESPath تسقطه', 'one order has no `total`, and JMESPath drops it'),
      B('النجمة تأخذ أول قيمتين فقط', 'a star takes only the first two'),
      B('قيمتان متساويتان دُمجتا في واحدة', 'two values that are the same became one'),
      B('الأعداد تحتاج إلى علامتي `` ` ``', 'numbers need the two `` ` ``')
    ], B('تسقطه بلا خبر. لهذا قارن العدد قبل أن تجمع.', 'It drops it without a word. So compare the number of them before you add up.')),
    O(B('رتّب عقدة تعطي الجديد فقط.', 'Put in order a node that gives only what is new.'), [
      B('قراءة الذاكرة', 'read the memory'),
      B('هل هو أول تشغيل؟', 'is it the first run?'),
      B('إبقاء ما ليس في الذاكرة', 'keep what is not in the memory'),
      B('إضافة الجديد إليها', 'add the new ones to it'),
      B('قص الذاكرة عند الحد', 'cut the memory at its limit'),
      B('‏`return`', '`return`')
    ], B('سؤال «أول تشغيل» يجب أن يأتي قبل أن تكتب في الذاكرة أي شيء.', 'The question about the first run has to come before you write anything into the memory.'))
  ]
};
