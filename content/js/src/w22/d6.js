// JavaScript week 22, day 6 — review, the project (the orders sheet of the shop: a menu, signed sending to n8n, a door for states, a morning mail) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 and in Node 26 in a Linux container: the solution gets 26 of 26, a folder with only the given files gets 0, and each of 0 single mistakes put in on purpose gets less than 26. It ran in google.mjs, and not in a Google account.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع: جدول الطلبات', 'Review, and a project: the orders sheet'),
  goal: B('تبني جدولاً يعمل كبرنامج: يفحص ما يكتبه الناس، ويرسل كل طلب مرة واحدة موقّعاً، ويستقبل الحالة من باب مغلق على الغرباء، ويكتب إلى هدى كل صباح، ويقول حين يفشل.',
        'You build a sheet that works like a program: it checks what people write, sends each order once and signed, receives the states through a door that is shut to strangers, writes to Huda each morning, and says when it fails.'),
  review: [
    B('الكود يسكن في الجدول، ويعمل عند Google. كل تشغيل يبدأ من الصفر، وله ست دقائق. ولا `fetch` ولا `setTimeout` هناك.', 'The code lives in the sheet and runs at Google. Each run begins from nothing, and has six minutes. There is neither `fetch` nor `setTimeout`.'),
    B('اقرأ مرة، واحسب في الذاكرة، واكتب عمودك مرة. وابحث عن العمود باسمه، لا برقمه.', 'Read once, calculate in the memory, and write your own column once. And find a column by its name, not by its number.'),
    B('‏`onEdit` بلا إذن، وللناس فقط. والموعد يعمل باسم من صنعه. والقفل يجعل القراءة والكتابة شيئاً واحداً.', '`onEdit` has no permission, and is for people only. A trigger runs as its maker. A lock makes one thing out of reading and writing.'),
    B('الباب `doPost` لا يرى headers، ويجيب 200 دائماً. فالتوقيع والوقت داخل الجسم، والحقيقة في `ok`.', 'The door `doPost` sees no headers, and always answers 200. So the signature and the time are inside the body, and the truth is in `ok`.'),
    B('ما يخرج إلى إنسان يخرج مرة: مسوّدة أو تجربة أولاً، وعلامة بعد كل رسالة، ورقم الرسالة لا علامة المحادثة.', 'What goes out to a person goes out once: a draft or a trial first, a mark after each mail, and the id of the message, not the label of the thread.'),
    B('قلب بلا Google تختبره على جهازك، وقشرة رقيقة. وما يعمل وحده يقول حين يفشل، وغيره يلاحظ حين يصمت.', 'A core without Google that you test on your computer, and a thin shell. What runs by itself says when it fails, and somebody else notices when it is silent.')
  ],
  project: B('**مشروع الأسبوع: جدول الطلبات.** سامي وسارة يكتبان طلبات الهاتف في جدول واحد. اليوم ينقلها أحدهم إلى n8n بيده، ويسأل الفرع عن الحالة بالهاتف. ستجعل الجدول يفعل ذلك: يفحص، ويحسب، ويرسل، ويستقبل الحالة، ويكتب إلى هدى كل صباح.\n\n```text\norders-sheet/\n  google.mjs     from day 1: the small Google\n  orders.mjs     given: the sheet as people left it, and the settings\n  check.mjs      given: the checker. It reads all .gs files of this folder\n  core.gs        <- yours: all decisions, without a word of Google\n  google.gs      <- yours: reading, writing, settings, the log\n  main.gs        <- yours: the menu, the triggers, the door\n```\n\nأسماء الملفات لك، لكن هذه الدوال يناديها الفاحص باسمها: `onOpen`، `setUp`، `checkOrders`، `sendNew`، `doPost`، `morning`.\n\n**ورقة `Orders`:** ‏`order`، `at`، `customer`، `phone`، `item`، `pieces`، `total`، `problem`، `state`، `sent`. وورقة `Items`: ‏`item`، `price`. وورقة `Log`: ‏`at`، `job`، `seconds`، `result`، `text`. الناس ينقلون الأعمدة ويتركون صفوفاً فارغة.\n\n**الإعدادات (Script Properties):** ‏`N8N_URL`، `N8N_SECRET`، `SHEET_SECRET`، `TELL` (بريد هدى). لا عنوان ولا سر في الكود.\n\n**قواعد الفحص (`checkOrders`، من القائمة):**\n\n1. لكل طلب لم يُرسل: ‏`total`، أو `problem` يبدأ بكلمة واحدة: ‏`number` أو `phone` أو `item` أو `pieces`. أول خطأ فقط، بهذا الترتيب.\n2. الرقم `MK-` وأرقام، ولا يتكرر: الأول صحيح، والثاني `number`.\n3. الهاتف عشرة أرقام تبدأ بـ`05`. المسافات و`-` لا تضر. والخلية التي صارت **عدداً** من تسعة أرقام يبدأ بـ5 ضاع صفرها: أعده.\n4. الصنف من `Items`، بلا فرق في الحروف والمسافات. والقطع عدد صحيح من 1 إلى 50، لا نص.\n5. لا تُمس خلية غير `total` و`problem`. و300 طلب في بضع قراءات وبضع كتابات.\n6. الضغطة لها جواب دائماً: كم طلباً فُحص، وكم فيه مشكلة. أو ما الذي ينقص، باسمه.\n\n**قواعد الإرسال (`sendNew`، كل عشر دقائق):**\n\n7. يرسل الصحيح الذي لم يُرسل، 20 على الأكثر في المرة: ‏`{ order, customer, phone, item, pieces, total }`، والهاتف والصنف **بعد التنظيف**. لا يعتمد على عمود `problem`: يفحص بنفسه.\n8. ‏`POST` و JSON، وثلاث headers: ‏`Idempotency-Key` رقم الطلب، و`X-Mokha-Time` بالملي ثانية، و`X-Mokha-Signature`: ‏HMAC-SHA256 ست عشري لـ`time + "." + body`.\n9. ‏2xx: الوقت في `sent`. و429 و5xx وانقطاع الشبكة (0): ‏`try 1: 503`، وفي الخامسة `stopped: 503`. وغيرها `stopped: 422` فوراً.\n10. العلامة بعد كل طلب. ولا يبدأ طلباً بعد الدقيقة الرابعة. وإن كان غيره يرسل، خرج بهدوء وبلا انتظار.\n\n**قواعد الباب (`doPost`):**\n\n11. الظرف `{ at, payload, signature }`، و`payload` نص قائمة `[{ order, state }, …]`. التوقيع كما في 8، بـ`SHEET_SECRET`، والعمر خمس دقائق إلى أي جهة.\n12. الحالات `packed` ثم `sent` ثم `delivered`. **لا تعود إلى الوراء.**\n13. الجواب `{ "ok": true, "written": 2, "refused": ["MK-9"] }`، أو `{ "ok": false, "error": "…" }`. المرفوض: طلب غير موجود، أو حالة غير معروفة. والباقي يُكتب.\n\n**قواعد ما يعمل وحده:**\n\n14. ‏`setUp`: موعدان فقط (`sendNew` كل 10 دقائق، و`morning` في السابعة)، ولو ضُغطت مرتين. ولا تُمس مواعيد غيرك.\n15. ‏`morning`: رسالة واحدة إلى `TELL` عن أمس في الرياض. اليوم في العنوان. وفيها عدد الطلبات، والمجموع بمنزلتين، وكل مشكلة في الجدول، وكل ما توقف. ويوم بلا طلبات له رسالة أيضاً. و`htmlBody` مهرَّبة.\n16. كل عمل فشل: سطر في `Log` في كل مرة، ورسالة إلى `TELL` **مرة في اليوم** فيها السبب، ويبقى أحمر في صفحة Executions.\n\n**طريقة العمل:**\n\n1. اكتب `core.gs` أولاً، وجرّب كل دالة وحدها: ‏`makeGoogle().run({ "core.gs": text }, "checkOrders_", …)`.\n2. ثم الفحص من القائمة، ثم الإرسال، ثم الباب، ثم الصباح. شغّل `node check.mjs` بعد كل خطوة.\n3. **وفي الآخر فقط، إن أردت:** انقله إلى جدول حقيقي **فيه بيانات تجربة**، و`N8N_URL` لعنوان تجربة. لم نجرّب هذا الجزء في حساب Google، فتوقع فرقاً صغيراً، واكتبه.\n\nالمجموع `26 of 26`.',
        '**The project of the week: the orders sheet.** Sami and Sara write the orders from the phone into one sheet. Today somebody carries them over to n8n by hand, and asks the branch for the state on the phone. You will make the sheet do that: it checks, calculates, sends, receives the state, and writes to Huda each morning.\n\n```text\norders-sheet/\n  google.mjs     from day 1: the small Google\n  orders.mjs     given: the sheet as people left it, and the settings\n  check.mjs      given: the checker. It reads all .gs files of this folder\n  core.gs        <- yours: all decisions, without a word of Google\n  google.gs      <- yours: reading, writing, settings, the log\n  main.gs        <- yours: the menu, the triggers, the door\n```\n\nThe names of the files are up to you, but the checker calls these functions by name: `onOpen`, `setUp`, `checkOrders`, `sendNew`, `doPost`, `morning`.\n\n**The sheet `Orders`:** `order`, `at`, `customer`, `phone`, `item`, `pieces`, `total`, `problem`, `state`, `sent`. The sheet `Items`: `item`, `price`. The sheet `Log`: `at`, `job`, `seconds`, `result`, `text`. People move the columns and leave empty rows.\n\n**The settings (Script Properties):** `N8N_URL`, `N8N_SECRET`, `SHEET_SECRET`, `TELL` (the mail address of Huda). No address and no secret is in the code.\n\n**Rules for checking (`checkOrders`, from the menu):**\n\n1. For each order that was not sent: a `total`, or a `problem` that begins with one word: `number`, `phone`, `item` or `pieces`. Only the first mistake, in this order.\n2. The number is `MK-` and digits, and does not come twice: the first one is right, and the second is a `number`.\n3. The phone has ten digits that begin with `05`. Spaces and `-` do no harm. A cell that became a **number** of nine digits beginning with a 5 has lost its zero: put it back.\n4. The item is one of `Items`, without regard to capital letters and spaces. The pieces are a whole number from 1 to 50, and not a text.\n5. No cell is touched apart from `total` and `problem`. And 300 orders take a few reads and a few writes.\n6. A click always gets an answer: how many orders were checked, and how many have a problem. Or what is missing, by its name.\n\n**Rules for sending (`sendNew`, every ten minutes):**\n\n7. It sends the good ones that were not sent, 20 at most in one run: `{ order, customer, phone, item, pieces, total }`, with the phone and the item **after cleaning**. It does not rely on the column `problem`: it checks for itself.\n8. `POST` and JSON, and three headers: `Idempotency-Key` is the order number, `X-Mokha-Time` is in milliseconds, and `X-Mokha-Signature` is the hex HMAC-SHA256 of `time + "." + body`.\n9. 2xx: the time goes into `sent`. 429, 5xx and a broken network (0): `try 1: 503`, and with the fifth one `stopped: 503`. All else is `stopped: 422` at once.\n10. The mark is written after each order. No order is begun after the fourth minute. And if somebody else is sending, it leaves quietly and does not wait.\n\n**Rules for the door (`doPost`):**\n\n11. The envelope is `{ at, payload, signature }`, and the `payload` is the text of a list `[{ order, state }, …]`. The signature is made as in 8, with `SHEET_SECRET`, and the age is five minutes either way.\n12. The states are `packed`, then `sent`, then `delivered`. **They never go back.**\n13. The answer is `{ "ok": true, "written": 2, "refused": ["MK-9"] }`, or `{ "ok": false, "error": "…" }`. Refused are an order that is not there and a state that is not known. The rest is written.\n\n**Rules for what runs by itself:**\n\n14. `setUp`: two triggers only (`sendNew` every 10 minutes, and `morning` at seven), even after two clicks. The triggers of others are not touched.\n15. `morning`: one mail to `TELL` about yesterday in Riyadh. The day is in the subject. In it are the number of orders, the total with two digits, each problem in the sheet, and all that stopped. A day without orders gets a mail too. The `htmlBody` is escaped.\n16. Each job that failed: a line in `Log` each time, a mail to `TELL` **once a day** with the reason, and it stays red on the page Executions.\n\n**How to work:**\n\n1. Write `core.gs` first, and try each function alone: `makeGoogle().run({ "core.gs": text }, "checkOrders_", …)`.\n2. Then the check from the menu, then sending, then the door, and then the morning. Run `node check.mjs` after each step.\n3. **And only at the end, if you like:** move it into a real sheet **with trial data**, with an `N8N_URL` for trying. We did not try this part in a Google account, so expect a small difference, and write it down.\n\nThe full score is `26 of 26`.'),
  data: `// ----- orders.mjs (given) -----
// orders.mjs: the sheet of the shop, as people left it. The checker makes a small Google from it
const at = (day, hour) => new Date(\`2027-01-0\${day}T\${hour}:00+03:00\`);
export const NOW = at(5, "09:00");
export const SHEETS = {
  Orders: [
    ["order", "at", "customer", "phone", "item", "pieces", "total", "problem", "state", "sent"],
    ["MK-1040", at(3, "18:20"), "Maha", "0501110040", "House blend", 2, 50, "", "delivered", at(3, "18:30")],
    ["MK-1041", at(4, "00:10"), "Reem", "0501110041", "Yirgacheffe", 1, "", "", "", ""],
    ["MK-1042", at(4, "11:05"), "Fahad", 501110042, "House blend", 3, "", "", "", ""],                // typed as a number: the zero is gone
    ["MK-1043", at(4, "12:40"), "Abu Ali", "0501110043", "Decaf", 10, "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", ""],
    ["MK-1044", at(4, "15:00"), "<b>Noura & co", "0501110044", "Mocha", 1, "", "", "", ""],                   // no such item
    ["MK-1045", at(4, "16:30"), "Maha", "05011100", "Decaf", 1, "", "", "", ""],                   // the phone is too short
    ["MK-1046", at(4, "23:50"), "Reem", "0501110041", "House blend", "two", "", "", "", ""],
    ["MK-1042", at(5, "08:10"), "Maha", "0501110040", "Yirgacheffe", 1, "", "", "", ""],              // this number is taken
    ["MK-1047", at(5, "08:45"), "Fahad", "0501110042", " house blend ", 1, "", "", "", ""],
  ],
  Items: [["item", "price"], ["House blend", 25], ["Yirgacheffe", 30], ["Decaf", 28.5]],
  Log: [["at", "job", "seconds", "result", "text"]],
};
export const SETTINGS = { N8N_URL: "https://n8n.mokha.test/webhook/orders", N8N_SECRET: "test-secret-to-n8n", SHEET_SECRET: "test-secret-to-sheet", TELL: "huda@mokha.test" };

// ----- check.mjs (given) -----
// node check.mjs: twenty-six checks of the .gs files in this folder. Each one makes a small Google with a sheet of its own. Nothing is sent, and no account is needed
import { createHmac } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { makeGoogle } from "./google.mjs";
import { NOW, SETTINGS, SHEETS } from "./orders.mjs";

const MINUTE = 60_000, HOUR = 60 * MINUTE, code = Object.fromEntries(readdirSync(".").filter(name => name.endsWith(".gs")).sort().map(name => [name, readFileSync(name, "utf8")]));
const NAMES = ["order", "at", "customer", "phone", "item", "pieces", "total", "problem", "state", "sent"];
const at = text => new Date(\`\${text}+03:00\`), isDate = value => Object.prototype.toString.call(value) === "[object Date]";
const one = (order, more = {}) => ({ order, at: at("2027-01-04T12:00:00"), customer: "Reem", phone: "0501112233", item: "House blend", pieces: 2, total: "", problem: "", state: "", sent: "", ...more });
const table = (orders, names = NAMES) => [names, ...orders.map(order => names.map(name => order[name.trim()] ?? ""))];
const google = (orders, more = {}, names) => makeGoogle({ now: NOW, properties: SETTINGS, sheets: { ...SHEETS, ...(orders && { Orders: table(orders, names) }) }, ...more });
const run = (room, name, ...all) => room.run(code, name, ...all);
const column = (room, name) => { const [names, ...rows] = room.grid("Orders"), place = names.findIndex(one => String(one).trim() === name); return rows.map(row => row[place] ?? ""); };
const kinds = list => list.map(value => (isDate(value) ? "time" : value));
const sent = room => room.requests.map(one => JSON.parse(one.body));
const sign = (text, secret) => createHmac("sha256", secret).update(text).digest("hex");
const pack = (room, list, { secret = SETTINGS.SHEET_SECRET, minutes = 0 } = {}) => { const payload = JSON.stringify(list), time = String(room.clock.time - minutes * MINUTE); return { at: time, payload, signature: sign(\`\${time}.\${payload}\`, secret) }; };
const post = (room, body) => JSON.parse(room.post(code, body).body);
const fails = work => { try { work(); return null; } catch (error) { return error.message; } };
const same = (got, want, what) => (isDeepStrictEqual(got, want) ? "" : \`\${what} should be \${JSON.stringify(want)}, and is \${JSON.stringify(got)}\`);
const has = (text, part, what) => (String(text).includes(part) ? "" : \`\${what} should have “\${part}” in it: \${JSON.stringify(text)}\`);
const all = (...notes) => notes.flat().filter(Boolean)[0] ?? "";

const results = [];
function check(title, test) {
  let why;
  try { why = test(); } catch (error) { why = error.message; }
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

// the files and the menu
check("the files: no secret and no address in them, and no name twice", () => {
  const text = Object.values(code).join("\\n"), names = [...text.matchAll(/^(?:function|const|let|class) (\\w+)/gm)].map(one => one[1]);
  const named = Object.keys(SETTINGS).filter(name => name !== "TELL" && !text.includes(name));
  return all(Object.keys(code).length < 2 && "at least two .gs files are needed: a core, and the rest", named.length > 0 && \`nobody asks for the setting \${named[0]}\`, /https?:\\/\\/(?!docs)|[\\w.]+@[\\w.]+\\.\\w+/.test(text) && "an address is written in the code: it belongs into the Script Properties", names.find((name, i) => names.indexOf(name) !== i) && \`a name is there twice: \${names.find((name, i) => names.indexOf(name) !== i)}\`);
});
check("one file works out everything without Google", () => {
  const core = Object.entries(code).filter(([, text]) => !/\\b\\w+App\\b|\\b(Properties|Lock|Cache|Content)Service\\b|\\bUtilities\\b/.test(text.replace(/\\/\\/.*$/gm, "")));
  return core.some(([, text]) => text.split("\\n").length >= 30) ? "" : "no file of thirty lines or more is free of Google";
});
check("the menu: each line calls a function that is there", () => {
  const room = google(); run(room, "onOpen");
  const items = room.menu.flatMap(menu => menu.items);
  return all(items.length < 3 && "the menu needs three lines", items.filter(([, name]) => run(room, \`() => typeof \${name}\`) !== "function").map(([text, name]) => \`“\${text}” calls \${name}, which does not exist\`), items.filter(([, name]) => name.endsWith("_")).map(([, name]) => \`\${name} is private: a menu cannot call it\`), same(["checkOrders", "setUp"].filter(name => !items.some(item => item[1] === name)), [], "what is missing in the menu"));
});
check("set up: two triggers, and still two after a second click", () => {
  const room = google(); run(room, "setUp"); run(room, "setUp");
  const found = room.triggers.map(one => \`\${one.handler} \${one.every / MINUTE}\`).sort();
  return all(same(found, ["morning 1440", "sendNew 10"], "the triggers"), same(room.triggers.find(one => one.handler === "morning").hour, 7, "the hour of the report"));
});
check("set up leaves the triggers of others alone", () => {
  const room = google(); room.run("function add() { ScriptApp.newTrigger('backup').timeBased().everyDays(7).create(); }", "add"); run(room, "setUp");
  return same(room.triggers.filter(one => one.handler === "backup").length, 1, "the trigger “backup”");
});

// checking
check("the sheet of the shop: each total and each problem", () => {
  const room = google(); run(room, "checkOrders");
  const words = column(room, "problem").map(text => String(text).split(/\\W/)[0]);
  return all(same(column(room, "total"), [50, 30, 75, 285, "", "", "", "", "", 25], "the totals"), same(words, ["", "", "", "", "", "item", "phone", "pieces", "number", ""], "the first words of the problems"), has(room.alerts.at(-1), "4", "the answer to the click"), has(room.alerts.at(-1), "8", "the answer to the click"));
});
check("no other cell is touched: names, phones, states, formulas", () => {
  const room = google(), before = room.grid("Orders"); run(room, "checkOrders"); const after = room.grid("Orders");
  const wrong = before.flatMap((row, r) => row.map((cell, c) => (c === 6 || c === 7 || isDeepStrictEqual(+cell || cell, +after[r][c] || after[r][c]) ? "" : \`row \${r + 1}, \${NAMES[c]}\`)));
  return all(wrong, same(google().grid("Items"), room.grid("Items"), "the sheet Items"));
});
check("the columns may be moved, and a name may have a space", () => {
  const names = ["sent", "note", "pieces ", "item", "phone", "customer", "problem", "total", "at", "state", "order"], room = google([one("MK-1"), one("MK-2", { pieces: 0 })], {}, names);
  run(room, "checkOrders");
  return all(same(column(room, "total"), [50, ""], "the totals"), has(column(room, "problem")[1], "pieces", "the problem"));
});
check("a column with a new name: an answer, and nothing is written", () => {
  const room = google([one("MK-1")], {}, NAMES.map(name => (name === "pieces" ? "how many" : name))), why = fails(() => run(room, "checkOrders"));
  return all(why && \`a click should never end in an error: \${why}\`, has(room.alerts.at(-1), "pieces", "the answer"), same(room.calls.write, 0, "the number of writes"));
});
check("300 orders: read at once and written at once", () => {
  const room = google(Array.from({ length: 300 }, (_, i) => one(\`MK-\${i + 1}\`))); run(room, "checkOrders");
  return all(room.calls.read > 4 && \`\${room.calls.read} reads\`, room.calls.write > 4 && \`\${room.calls.write} writes\`, same(column(room, "total").filter(total => total === 50).length, 300, "how many totals"));
});
check("each rule at its edge", () => {
  const cases = [[{ pieces: 1 }, ""], [{ pieces: 50 }, ""], [{ pieces: 51 }, "pieces"], [{ pieces: 1.5 }, "pieces"], [{ pieces: "2" }, "pieces"], [{ pieces: "" }, "pieces"], [{ phone: "050 111 2233" }, ""], [{ phone: 501112233 }, ""], [{ phone: 601112233 }, "phone"], [{ phone: "501112233" }, "phone"], [{ phone: "0601112233" }, "phone"], [{ phone: "05011122334" }, "phone"], [{ item: "DECAF " }, ""], [{ item: "" }, "item"], [{ order: "mk 7" }, "number"], [{ order: 1042 }, "number"]];
  const room = google(cases.map(([more], i) => one(\`MK-\${i + 1}\`, more))); run(room, "checkOrders");
  return all(column(room, "problem").map((text, i) => (String(text).split(/\\W/)[0] === cases[i][1] ? "" : \`\${JSON.stringify(cases[i][0])} should give “\${cases[i][1]}”, and gives “\${text}”\`)), same(column(room, "total")[12], 57, "two of an item for 28.50"));
});
check("a problem that was put right goes away", () => {
  const room = google([one("MK-1", { problem: "pieces: old", total: "" }), one("MK-2", { pieces: 0, total: 50 })]); run(room, "checkOrders");
  return all(same(column(room, "problem")[0], "", "the problem of a good order"), same(column(room, "total"), [50, ""], "the totals"));
});

// sending
check("only good orders go out, once, and each is marked with its time", () => {
  const room = google(); run(room, "sendNew"); run(room, "sendNew"); const list = sent(room);
  return all(same(list.map(order => order.order), ["MK-1041", "MK-1042", "MK-1043", "MK-1047"], "what was sent"), same(list[1], { order: "MK-1042", customer: "Fahad", phone: "0501110042", item: "House blend", pieces: 3, total: 75 }, "the second order"), same(list[3].item, "House blend", "the item, as the price list writes it"), same(kinds(column(room, "sent")), ["time", "time", "time", "time", "", "", "", "", "", "time"], "the column “sent”"));
});
check("each request: signed, JSON, and with a key that never changes", () => {
  const room = google([one(" MK-1 ", { customer: "\\u0631\\u064a\\u0645" })]); run(room, "sendNew"); const [{ url, method, body, headers, contentType }] = room.requests;
  return all(same([url, method, contentType], [SETTINGS.N8N_URL, "POST", "application/json"], "the address, the method and the type"), same([headers["Idempotency-Key"], JSON.parse(body).order], ["MK-1", "MK-1"], "the key and the number, without spaces"), same(headers["X-Mokha-Signature"], sign(\`\${headers["X-Mokha-Time"]}.\${body}\`, SETTINGS.N8N_SECRET), "the signature"), !(Math.abs(headers["X-Mokha-Time"] - room.clock.time) < MINUTE) && "X-Mokha-Time is not the time of sending");
});
check("a service that is down: five tries, and then it waits for a person", () => {
  const room = google([one("MK-1"), one("MK-2")], { answer: ({ body }) => ({ status: JSON.parse(body).order === "MK-1" ? 503 : 200 }) }), seen = [];
  for (let i = 0; i < 7; i += 1) { run(room, "sendNew"); seen.push(kinds(column(room, "sent"))); }
  return all(same(seen.map(one => String(one[0]).split(":")[0]), ["try 1", "try 2", "try 3", "try 4", "stopped", "stopped", "stopped"], "the first order, run by run"), has(seen[4][0], "503", "the mark"), same(seen[0][1], "time", "the second order, in the first run"), same(room.calls.fetch, 6, "the number of requests"));
});
check("422 stops at once, and 429 and a broken network do not", () => {
  const answers = { "MK-1": 422, "MK-2": 429, "MK-3": 0, "MK-4": 201, "MK-5": 401 }, room = google(Object.keys(answers).map(order => one(order)), { answer: ({ body }) => { const status = answers[JSON.parse(body).order]; if (!status) throw new Error("the network broke"); return { status }; } });
  run(room, "sendNew");
  return same(kinds(column(room, "sent")), ["stopped: 422", "try 1: 429", "try 1: 0", "time", "stopped: 401"], "the column “sent”");
});
check("the run is cut off: what went out does not go out again", () => {
  let n = 0;
  const cut = google([one("MK-1"), one("MK-2"), one("MK-3")], { answer: () => { n += 1; if (n === 3) cut.clock.time += 10 * MINUTE; return { status: 200 }; } });
  fails(() => run(cut, "sendNew"));
  const marks = kinds(column(cut, "sent"));
  return all(same(marks.slice(0, 2), ["time", "time"], "the first two after a run that was cut off during the third"), marks[2] === "time" && "the third is marked as sent, and nobody knows whether it was");
});
check("45 orders with a slow service: several runs, and none is cut off", () => {
  const room = google(Array.from({ length: 45 }, (_, i) => one(\`MK-\${i + 1}\`)), { fetchTime: 25_000 }); run(room, "setUp");
  const problems = room.pass(code, 100 * MINUTE), list = sent(room).map(order => order.order);
  return all(same(problems, [], "what failed"), same([list.length, new Set(list).size], [45, 45], "how many requests, and how many orders"));
});
check("somebody else is sending: leave, and do not complain", () => {
  const room = google([one("MK-1")], { lockedUntil: +NOW + 5 * MINUTE }), why = fails(() => run(room, "sendNew"));
  return all(why && \`it should not fail: \${why}\`, same([room.calls.fetch, room.mails.length], [0, 0], "requests and mails"), room.clock.time - NOW > MINUTE && "it waited for the lock");
});

// the door
check("n8n writes states: many at once, with one answer", () => {
  const many = () => { const room = google(Array.from({ length: 40 }, (_, i) => one(\`MK-\${i + 1}\`))); post(room, pack(room, Array.from({ length: 40 }, (_, i) => ({ order: \`MK-\${40 - i}\`, state: "sent" })))); return all(same(column(room, "state").filter(state => state === "sent").length, 40, "40 states in one message"), room.calls.write > 2 && \`\${room.calls.write} writes for 40 rows that follow each other\`); };
  const room = google([one("MK-1"), one("MK-2"), one("MK-3")]), answer = post(room, pack(room, [{ order: "MK-3", state: "sent" }, { order: "MK-9", state: "sent" }, { order: "MK-1", state: "packed" }, { order: "MK-2", state: "=IMPORTXML(1)" }]));
  return all(same(column(room, "state"), ["packed", "", "sent"], "the column “state”"), same(answer, { ok: true, written: 2, refused: ["MK-9", "MK-2"] }, "the answer"), many());
});
check("a state never goes back, and the same message twice does no harm", () => {
  const room = google([one("MK-1", { state: "sent" }), one("MK-2")]), list = [{ order: "MK-1", state: "packed" }, { order: "MK-2", state: "delivered" }, { order: "MK-2", state: "packed" }], first = post(room, pack(room, list)), second = post(room, pack(room, list));
  return all(same(column(room, "state"), ["sent", "delivered"], "the column “state”"), same([first, second], [{ ok: true, written: 1, refused: [] }, { ok: true, written: 0, refused: [] }], "the two answers"));
});
check("the door stays shut: a wrong signature, an old message, no JSON", () => {
  const room = google([one("MK-1")]), list = [{ order: "MK-1", state: "sent" }], good = pack(room, list);
  const tries = [pack(room, list, { secret: "guess" }), pack(room, list, { minutes: 6 }), pack(room, list, { minutes: -6 }), { ...good, payload: good.payload.replace("sent", "packed") }, { at: good.at, payload: good.payload }, "hello", "null", pack(room, null), pack(room, "MK-1")];
  const answers = tries.map(body => post(room, body)), noSecret = google([one("MK-1")], { properties: { ...SETTINGS, SHEET_SECRET: "" } });
  return all(answers.map((answer, i) => (answer.ok === false && answer.error ? "" : \`message \${i + 1} got \${JSON.stringify(answer)}\`)), same(post(noSecret, pack(noSecret, list, { secret: "null" })).ok, false, "“ok” without a secret"), same(room.calls.write, 0, "the number of writes"), same(post(room, pack(room, list, { minutes: 4 })).ok, true, "“ok” of a message of four minutes ago"));
});

// the morning
check("the report: yesterday in Riyadh, with the problems, and escaped", () => {
  const room = google(); run(room, "sendNew"); run(room, "morning"); const [mail] = room.mails;
  return all(same([room.mails.length, mail?.to], [1, SETTINGS.TELL], "how many mails, and to whom"), has(mail.subject, "2027-01-04", "the subject"), [": 6", "390.00", "Mocha", "phone", "pieces", "MK-1042"].map(part => has(mail.body, part, "the mail")), has(mail.htmlBody, "&lt;b&gt;Noura &amp; co", "the HTML"), /<b>Noura/.test(mail.htmlBody) && "the name <b>Noura is not escaped", has(room.grid("Log").at(-1).join(" "), "morning", "the log"));
});
check("a quiet day still gets its mail, and what stopped is named", () => {
  const room = google([one("MK-1", { at: at("2027-01-02T10:00:00"), sent: "stopped: 422" })]); run(room, "morning"); const [mail] = room.mails;
  return all(!mail && "no mail went out", has(mail?.body, ": 0", "the mail"), has(mail?.body, "0.00", "the mail"), has(mail?.body, "MK-1", "the mail"), has(mail?.body, "422", "the mail"));
});
check("it fails at night: a line in the log each time, and one mail a day", () => {
  const room = google([one("MK-1")], { properties: { ...SETTINGS, N8N_URL: "" } }); run(room, "setUp");
  const red = room.pass(code, 3 * HOUR), lines = room.grid("Log").filter(row => row.includes("sendNew")), mails = room.mails.filter(mail => /sendNew/.test(mail.subject));
  return all(same(red.length, 18, "how often it was red on the page Executions"), same(lines.length, 18, "the lines in the log"), same(mails.length, 1, "the mails"), has(mails[0]?.body, "N8N_URL", "the mail"));
});
check("a click with a missing setting gets an answer", () => {
  const room = google([one("MK-1")], { properties: { TELL: SETTINGS.TELL } }); run(room, "onOpen");
  const names = room.menu.flatMap(menu => menu.items.map(item => item[1])).filter(name => name !== "setUp");
  const why = names.map(name => fails(() => run(room, name))).filter(Boolean);
  return all(why.map(text => \`a click should never end in an error: \${text}\`), room.alerts.length < names.length && "a click got no answer", room.alerts.some(text => /N8N_/.test(text)) ? "" : "no answer names the setting");
});

const good = results.filter(Boolean).length;
console.log(\`\\n\${good} of \${results.length}\`);
process.exit(good === results.length ? 0 : 1);`,
  doneIf: [
    B('‏`node check.mjs` يقول `26 of 26`.', '`node check.mjs` says `26 of 26`.'),
    B('لا كلمة `App` في `core.gs`، ولا قاعدة من قواعد المتجر خارجه.', 'There is no word with `App` in `core.gs`, and no rule of the shop outside of it.'),
    B('تستطيع أن تشير إلى السطر الذي يمنع طلباً من أن يُرسل مرتين، وتقول ما الحالة التي لا يمنعها.', 'You can point to the line that stops an order from being sent twice, and say which case it does not stop.'),
    B('غيّرت اسم عمود بيدك في `orders.mjs`، وقال الجدول لك أي اسم ينقص.', 'You changed the name of a column by hand in `orders.mjs`, and the sheet told you which name is missing.'),
    B('جعلت n8n يتعطل يوماً كاملاً في الغرفة، ووصلت رسالة واحدة، لا 144.', 'You let n8n be down for a whole day in the room, and one mail came, and not 144.'),
    B('كتبت ورقة `About`: ما يعمل وحده، وباسم من، وكيف يوقفه إنسان بلا مبرمج.', 'You wrote the sheet `About`: what runs by itself, as whom, and how a person stops it without a programmer.'),
    B('تعرف الأذونات التي يطلبها الكود، ولماذا ليس بينها كل البريد.', 'You know which permissions the code asks for, and why all mail is not among them.')
  ],
  solution: B('ثلاثة ملفات: `core.gs` يقرر، و`google.gs` يقرأ ويكتب، و`main.gs` يبدأ. أطولها هو الذي لا يعرف Google.\n\n**ستة قرارات تستحق النظر:**\n\n1. **الفحص دالة واحدة لثلاثة.** ‏`checkOrders_` تنادى من القائمة، ومن الإرسال، ومن التقرير. فلا يرسل الكود ما يراه التقرير خطأ. وعمود `problem` للناس فقط: قد يكون من أمس.\n2. **العلامة بعد كل طلب، والكتابة غالية.** عشرون كتابة صغيرة تأخذ ثواني. وطلب مكرر يأخذ مكالمة اعتذار.\n3. **ثلاث نتائج، لا اثنتان:** وصل، أو سنحاول، أو ينتظر إنساناً. بلا الثالثة يحاول الكود طلباً خاطئاً إلى الأبد، ويأكل حصة اليوم.\n4. **قفلان.** الإرسال يأخذ قفل الكود (`getScriptLock`) دقائق، والباب يأخذ قفل الملف (`getDocumentLock`) لحظة. لو كان واحداً لرُفضت رسائل n8n كلما كان الجدول يرسل.\n5. **الحالة لا تعود.** الرسائل تصل بأي ترتيب. ‏`packed` بعد `delivered` رسالة تأخرت، لا خبر جديد. ولا تُحسب مرفوضة: لا يحتاج n8n أن يفعل شيئاً.\n6. **غلافان مختلفان.** ‏`forPeople_` تجيب الإنسان وتبلع الخطأ. و`job_` تكتبه وترسله **وترميه من جديد**. من استعمل الأول للموعد جعل كل فشل أخضر.\n\n**وما لا يفعله:** إن رتّب أحدهم الجدول في أثناء الإرسال، ذهبت العلامة إلى صف آخر: القفل لا يوقف يد إنسان. الأسلم قبل كل كتابة أن تقرأ رقم الطلب في ذلك الصف من جديد. وإن وصل الطلب وانقطع الكود قبل العلامة، أُرسل ثانية بالمفتاح نفسه، وعلى n8n أن يعرفه. والصمت لا يلاحظه: لذلك يحتاج من يسأل من الخارج. وطلب أُرسل ثم عدّله إنسان لا يُرسل تعديله.',
        'Three files: `core.gs` decides, `google.gs` reads and writes, and `main.gs` begins. The longest is the one that does not know Google.\n\n**Six decisions are worth a look:**\n\n1. **The check is one function for three.** `checkOrders_` is called by the menu, by the sending and by the report. So the code never sends what the report calls a mistake. And the column `problem` is for people only: it may be from yesterday.\n2. **The mark comes after each order, although writing is expensive.** Twenty small writes take seconds. One order that went out twice takes a call to say sorry.\n3. **There are three results, and not two:** it got there, we will try again, or it waits for a person. Without the third one the code tries a wrong order for ever, and eats up the share of the day.\n4. **Two locks.** Sending holds the lock of the script (`getScriptLock`) for minutes, and the door holds the lock of the file (`getDocumentLock`) for a moment. With a single one, messages from n8n would be refused whenever the sheet is sending.\n5. **A state never goes back.** Messages come in any order. A `packed` after a `delivered` is a message that was late, and no news. And it does not count as refused: there is nothing for n8n to do.\n6. **Two different wrappers.** `forPeople_` answers the person and swallows the error. `job_` writes it down, sends it, **and throws it again**. Whoever uses the first one for a trigger makes each failure green.\n\n**And what it does not do:** if somebody sorts the sheet while it is sending, the mark goes to another row: a lock does not stop the hand of a person. It is safer to read the order number of that row again before each write. If the order got there and the code was cut off before the mark, it goes out again with the same key, and n8n has to know it. It does not notice silence: for that somebody has to ask from outside. And an order that was sent, and then changed by a person, is not sent again.'),
  solutionCode: `// ----- core.gs -----
// core.gs: all decisions. No Google in here, so it can be tried on your computer

const STATES = ["packed", "sent", "delivered"];
const MAX_TRIES = 5;

// a grid → { names, records }. Each record knows its row. The columns may stand in any order
function toRecords_(title, grid, needed) {
  const names = grid[0].map(name => String(name).trim());
  for (const name of needed) {
    const times = names.filter(one => one === name).length;
    if (times !== 1) throw new Error(\`The sheet “\${title}” has the column “\${name}” \${times} times. It needs it once\`);
  }
  const records = grid.slice(1).map((cells, i) => ({ row: i + 2, ...Object.fromEntries(names.map((name, c) => [name, cells[c]])) }));
  return { names, records: records.filter(record => String(record[needed[0]]).trim() !== "") };
}
const key_ = text => String(text).trim().toLowerCase();

// what people type: 501110042 is a phone that lost its zero
function phone_(value) {
  const digits = String(value).replace(/[\\s-]/g, ""), whole = typeof value === "number" && /^5\\d{8}$/.test(digits) ? \`0\${digits}\` : digits;
  return /^05\\d{8}$/.test(whole) ? whole : null;
}
// → [{ …order, problem, total }]. An order with a problem has no total
function checkOrders_(orders, items) {
  const prices = new Map(items.map(({ item, price }) => [key_(item), { item: String(item).trim(), price }])), seen = new Set();
  return orders.map(order => {
    const number = String(order.order).trim(), twice = seen.has(number), phone = phone_(order.phone), known = prices.get(key_(order.item));
    seen.add(number);
    const problem = !/^MK-\\d+$/.test(number) ? "number: it has to look like MK-1042"
      : twice ? \`number: \${number} is there already\`
      : !phone ? "phone: ten digits that begin with 05"
      : !known || typeof known.price !== "number" ? \`item: “\${order.item}” has no price\`
      : !Number.isInteger(order.pieces) || order.pieces < 1 || order.pieces > 50 ? "pieces: a whole number from 1 to 50"
      : "";
    return { ...order, order: number, phone, item: known?.item, problem, total: problem ? "" : Math.round(known.price * 100) * order.pieces / 100 };
  });
}
const waiting_ = order => order.sent === "" || /^try \\d/.test(order.sent);

function nextSent_(before, status, now) {
  if (status >= 200 && status < 300) return now;
  const tries = Number(/^try (\\d+)/.exec(before)?.[1] ?? 0) + 1;
  return (status === 0 || status === 429 || status >= 500) && tries < MAX_TRIES ? \`try \${tries}: \${status}\` : \`stopped: \${status}\`;
}
// the envelope from n8n → the list inside it. sign: (text) → hex
function openEnvelope_(text, sign, now) {
  const { at, payload, signature } = JSON.parse(text);
  if (typeof payload !== "string" || signature !== sign(\`\${at}.\${payload}\`)) throw new Error("the signature is wrong");
  if (!(Math.abs(now - Number(at)) <= 5 * 60_000)) throw new Error("the message is too old");
  const list = JSON.parse(payload);
  if (!Array.isArray(list)) throw new Error("a list of { order, state } is needed");
  return list;
}
// → { changes: [{ row, value }], refused: [order] }. A state never goes back
function newStates_(list, orders) {
  const places = new Map(), changes = new Map(), refused = [];
  for (const order of orders) if (!places.has(String(order.order).trim())) places.set(String(order.order).trim(), order);
  for (const one of list) {
    const order = places.get(one?.order), now = STATES.indexOf(changes.get(order?.row) ?? order?.state), next = STATES.indexOf(one?.state);
    if (!order || next === -1) refused.push(String(one?.order));
    else if (next > now) changes.set(order.row, one.state);
  }
  return { changes: [...changes].map(([row, value]) => ({ row, value })), refused };
}
// day: "yyyy-MM-dd". dayOf: (Date) → the same form
function report_(orders, day, dayOf) {
  const mine = orders.filter(order => order.at instanceof Date && dayOf(order.at) === day), good = mine.filter(order => !order.problem);
  return [
    \`Orders on \${day}: \${mine.length}\`,
    \`Total: \${(good.reduce((sum, order) => sum + Math.round(order.total * 100), 0) / 100).toFixed(2)} SAR\`,
    ...orders.filter(order => order.problem).map(order => \`Problem in row \${order.row}, \${order.customer}: \${order.problem}\`),
    ...orders.filter(order => /^stopped/.test(order.sent)).map(order => \`\${order.order} did not get to n8n (\${order.sent})\`),
  ];
}
const blocks_ = changes => [...changes].sort((a, b) => a.row - b.row).reduce((blocks, { row, value }) => {
  const last = blocks[blocks.length - 1];
  if (last && row === last.row + last.values.length) last.values.push([value]); else blocks.push({ row, values: [[value]] });
  return blocks;
}, []);
const escape_ = text => String(text).replace(/[&<>"']/g, letter => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[letter]);
const hex_ = bytes => bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join("");

// ----- google.gs -----
// google.gs: how we talk to the sheet, to the settings and to the log. No rules of the shop in here

const ORDERS = ["order", "at", "customer", "phone", "item", "pieces", "total", "problem", "state", "sent"];

function readSheet_(title, needed) {
  const sheet = SpreadsheetApp.getActive().getSheetByName(title);
  if (!sheet) throw new Error(\`The sheet “\${title}” is missing\`);
  return { sheet, ...toRecords_(title, sheet.getDataRange().getValues(), needed) };
}
function readOrders_() {
  const table = readSheet_("Orders", ORDERS), items = readSheet_("Items", ["item", "price"]).records;
  return { ...table, orders: checkOrders_(table.records, items) };
}
function writeColumn_({ sheet, names }, name, changes) {
  for (const { row, values } of blocks_(changes)) sheet.getRange(row, names.indexOf(name) + 1, values.length, 1).setValues(values);
}
function setting_(name) {
  const value = PropertiesService.getScriptProperties().getProperty(name);
  if (!value) throw new Error(\`The setting “\${name}” is missing. Project Settings > Script Properties\`);
  return value;
}
const sign_ = (text, secret) => hex_(Utilities.computeHmacSha256Signature(text, secret, Utilities.Charset.UTF_8));
const dayOf_ = date => Utilities.formatDate(date, "Asia/Riyadh", "yyyy-MM-dd");

// for what a person clicks: always an answer, and never a red page
function forPeople_(work) {
  const book = SpreadsheetApp.getActive();
  try { book.toast(work()); } catch (error) { console.error(error.stack || error.message); book.toast(\`It did not work: \${error.message}\`); }
}
// for what a trigger runs: a line in the log, and one mail a day if it fails
function job_(name, work) {
  const start = Date.now(), store = PropertiesService.getScriptProperties();
  const line = (result, text) => { SpreadsheetApp.getActive().getSheetByName("Log").appendRow([new Date(start), name, Math.round((Date.now() - start) / 1000), result, text]); };
  try { const text = work(); if (text) line("ok", text); return text; } catch (error) {
    console.error(error.stack || error.message);
    try {
      line("FAILED", error.message);
      const today = dayOf_(new Date());
      if (store.getProperty(\`told:\${name}\`) !== today) {
        MailApp.sendEmail(setting_("TELL"), \`“\${name}” did not work\`, \`\${error.message}\\n\\nSee the sheet “Log”. This is the only mail about it today.\`);
        store.setProperty(\`told:\${name}\`, today);
      }
    } catch (second) { console.error(second.message); }
    throw error;
  }
}

// ----- main.gs -----
// main.gs: what people click, what runs by itself, and the door for n8n

const BATCH = 20, MINUTES = 4;

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Mokha").addItem("Check the orders", "checkOrders").addItem("Send new orders now", "sendNow").addSeparator().addItem("Set up (shop account only)", "setUp").addToUi();
}
function setUp() {
  forPeople_(() => {
    for (const one of ScriptApp.getProjectTriggers()) if (["sendNew", "morning"].includes(one.getHandlerFunction())) ScriptApp.deleteTrigger(one);
    ScriptApp.newTrigger("sendNew").timeBased().everyMinutes(10).create();
    ScriptApp.newTrigger("morning").timeBased().everyDays(1).atHour(7).inTimezone("Asia/Riyadh").create();
    return \`Two triggers run as \${Session.getEffectiveUser().getEmail()}\`;
  });
}
function checkOrders() {
  forPeople_(() => {
    const table = readOrders_(), open = table.orders.filter(waiting_);
    writeColumn_(table, "total", open.map(({ row, total }) => ({ row, value: total })));
    writeColumn_(table, "problem", open.map(({ row, problem }) => ({ row, value: problem })));
    return \`\${open.length} orders checked, \${open.filter(order => order.problem).length} with a problem\`;
  });
}
function sendNow() { forPeople_(() => send_() || "There is nothing to send"); }
function sendNew() { job_("sendNew", send_); }

function send_() {
  const url = setting_("N8N_URL"), secret = setting_("N8N_SECRET"), lock = LockService.getScriptLock(), start = Date.now();
  if (!lock.tryLock(0)) return "";                                          // somebody is on it
  try {
    const table = readOrders_(), ready = table.orders.filter(order => waiting_(order) && !order.problem).slice(0, BATCH);
    let good = 0, tried = 0;
    for (const { row, order, customer, phone, item, pieces, total, sent } of ready) {
      if (Date.now() - start > MINUTES * 60_000) break;
      const body = JSON.stringify({ order, customer: String(customer), phone, item, pieces, total }), at = String(Date.now());
      let status = 0;
      try {
        status = UrlFetchApp.fetch(url, { method: "post", contentType: "application/json", payload: body, muteHttpExceptions: true, timeoutSeconds: 30, headers: { "Idempotency-Key": order, "X-Mokha-Time": at, "X-Mokha-Signature": sign_(\`\${at}.\${body}\`, secret) } }).getResponseCode();
      } catch (error) { console.warn(order, error.message); }
      const next = nextSent_(sent, status, new Date());
      writeColumn_(table, "sent", [{ row, value: next }]);                   // after each one: what went out does not come back
      SpreadsheetApp.flush();
      tried += 1; if (next instanceof Date) good += 1;
    }
    return tried ? \`\${good} of \${tried} orders sent\` : "";
  } finally { lock.releaseLock(); }
}
// n8n sends { at, payload, signature }, and the payload is the text of a list of { order, state }
function doPost(e) {
  let answer;
  try {
    const secret = setting_("SHEET_SECRET"), list = openEnvelope_(e.postData.contents, text => sign_(text, secret), Date.now()), lock = LockService.getDocumentLock();
    if (!lock.tryLock(20_000)) throw new Error("busy. Please try again in a minute");
    try {
      const table = readSheet_("Orders", ORDERS), { changes, refused } = newStates_(list, table.records);
      writeColumn_(table, "state", changes);
      SpreadsheetApp.flush();
      answer = { ok: true, written: changes.length, refused };
    } finally { lock.releaseLock(); }
  } catch (error) { console.error(error.stack || error.message); answer = { ok: false, error: error.message }; }
  return ContentService.createTextOutput(JSON.stringify(answer)).setMimeType(ContentService.MimeType.JSON);
}
function morning() {
  job_("morning", () => {
    const day = dayOf_(new Date(Date.now() - 86_400_000)), lines = report_(readOrders_().orders, day, dayOf_);
    MailApp.sendEmail({ to: setting_("TELL"), subject: \`Mokha: orders on \${day}\`, body: lines.join("\\n"), htmlBody: lines.map(line => \`<p>\${escape_(line)}</p>\`).join(""), name: "Mokha Coffee" });
    return lines[0];
  });
}`,
  pitfalls: [
    B('تكتب القواعد مرتين: في الفحص، وفي الإرسال. وبعد شهر تختلفان، ويصل إلى n8n ما يراه الجدول خطأ.', 'Writing the rules twice: in the check, and in the sending. A month later they differ, and n8n gets what the sheet calls a mistake.'),
    B('تعلّم الصفوف كلها في آخر الإرسال. انقطع الكود مرة، فأُرسل كل شيء من جديد.', 'Marking all rows at the end of the sending. The code was cut off once, and everything went out again.'),
    B('تجرّب الباب بالمحرّر، وهو يعمل. والعنوان المنشور ما زال على النسخة القديمة.', 'Trying the door in the editor, where it works. The published address is still on the old version.'),
    B('تحذف كل المواعيد في `setUp`، ومعها موعد النسخ الاحتياطي الذي وضعه غيرك.', 'Deleting all triggers in `setUp`, and with them the one for the backup that somebody else made.'),
    B('تبلع الخطأ في دالة الموعد لتبقى الصفحة خضراء. لا أحد يعرف أن الليل فشل.', 'Swallowing the error in a function of a trigger so that the page stays green. Nobody knows that the night failed.'),
    B('تضع بريدك الحقيقي وعنوان n8n الحقيقي وأنت تجرّب. أول تجربة وصلت إلى المستودع.', 'Using the real mail address and the real address of n8n while you try. The first trial got to the warehouse.')
  ],
  test: [
    Q(B('أين يعمل كود Apps Script؟', 'Where does Apps Script code run?'), [
      B('عند Google', 'at Google'),
      B('في المتصفح', 'in the browser'),
      B('على جهازك', 'on your computer'),
      B('في n8n', 'inside n8n')
    ], B('لذلك يعمل وجهازك مغلق، ولا `window` ولا `process` هناك.', 'That is why it runs while your computer is off, and why there is neither a `window` nor a `process`.')),
    Q(B('كيف تسأل موقعاً من داخل الجدول؟', 'How do you ask a website from inside a sheet?'), [
      '`UrlFetchApp.fetch(url)`',
      '`await fetch(url)`',
      '`new XMLHttpRequest()`',
      '`import axios from "axios"`'
    ], B('الجواب يأتي في السطر نفسه، بلا `await` وبلا وعد ينتظر.', 'The answer comes on the same line, without an `await`.')),
    Q(B('ما حد التشغيل الواحد؟', 'What is the limit for one run?'), [
      B('ست دقائق', 'six minutes'),
      B('ثلاثون ثانية', 'thirty seconds'),
      B('ساعة واحدة', 'one hour'),
      B('لا حد له', 'there is none')
    ], B('وثلاثون ثانية لـ`onEdit` ولدالة الخلية. والعمل الأطول يُقسم.', 'And thirty seconds for `onEdit` and for a function in a cell. Longer work is split up.')),
    Q(B('ماذا تعطي `getValues` لخلية فارغة؟', 'What does `getValues` give for an empty cell?'), [
      '`""`',
      '`null`',
      '`undefined`',
      '`0`'
    ], B('نص فارغ. فجمع عمود فيه فراغ قد يصير لصق نصوص.', 'An empty text. So adding up a column with gaps may turn into gluing texts.')),
    Q(B('عمود من ثلاث قيم. ماذا تعطي `setValues`؟', 'A column of three values. What do you give to `setValues`?'), [
      '`[[1], [2], [3]]`',
      '`[1, 2, 3]`',
      '`[[1, 2, 3], []]`',
      '`"1,2,3"`'
    ], B('قائمة صفوف، وكل صف قائمة خلايا. والثالث صف من ثلاث خلايا، وبعده صف فارغ.', 'A list of rows, and each row is a list of cells. The third one is a row of three cells, and then an empty row.')),
    Q(B('أضافت هدى عموداً في المنتصف، فصارت الأرقام خاطئة بلا خطأ. ما السبب؟', 'Huda put a column in the middle, and the numbers were wrong without an error. Why?'), [
      B('الكود يعرف العمود برقمه', 'the code knows columns by number'),
      B('الجدول يحتاج إلى إعادة تحميل', 'the sheet has to be loaded again'),
      B('الأعمدة الجديدة لا تُقرأ في Apps Script', 'new columns are not read in Apps Script'),
      B('الموعد يعمل على نسخة قديمة', 'the trigger works on an old copy')
    ], B('اقرأ الأسماء من الصف الأول، وتوقف إن غاب واحد.', 'Read the names from the first row, and stop if one is missing.')),
    Q(B('رشّحت الصفوف الفارغة أولاً، ثم حسبت رقم الصف من المكان. ما الذي يحدث؟', 'You filtered out the empty rows first, and then worked out the row number from the place. What happens?'), [
      B('تكتب في صف آخر', 'you write into another row'),
      B('يرمي Google خطأ', 'Google throws an error'),
      B('لا شيء، الرقم صحيح', 'nothing, the number is right'),
      B('تُحذف الصفوف الفارغة', 'the empty rows are deleted')
    ], B('الرقم أولاً، ثم الترشيح. وإلا انزاح كل ما بعد الفراغ.', 'First the number, and then the filter. Otherwise all after the gap has moved.')),
    T(B('الصف الثاني في الجدول هو الأول في البيانات. ماذا يُطبع؟\n\n```js\nconst rows = ["MK-1", "MK-2", "MK-3"];\nconsole.log(rows.indexOf("MK-3") + 2);\n```', 'The second row of the sheet is the first of the data. What is printed?\n\n```js\nconst rows = ["MK-1", "MK-2", "MK-3"];\nconsole.log(rows.indexOf("MK-3") + 2);\n```'), ['4'], B('المكان 2، وزد 2: واحد لأن الجدول يعد من 1، وواحد للأسماء.', 'The place is 2, and you add 2: one because the sheet counts from 1, and one for the names.'), {}),
    T(B('هاتف ضاع صفره. ماذا يُطبع؟\n\n```js\nconst cell = 501110042;\nconsole.log(/^5\\d{8}$/.test(cell) ? "0" + cell : "?");\n```', 'A phone that lost its zero. What is printed?\n\n```js\nconst cell = 501110042;\nconsole.log(/^5\\d{8}$/.test(cell) ? "0" + cell : "?");\n```'), ['0501110042'], B('تسعة أرقام تبدأ بـ5: نعرف ما ضاع، فنعيده.', 'Nine digits that begin with a 5: we know what was lost, so we put it back.'), {}),
    Q(B('أي نص تحوّله الخلية إلى صيغة؟', 'Which text does a cell turn into a formula?'), [
      '`=A1+1`',
      '`A1+1`',
      '`\'=A1+1`',
      '`"A1" + 1`'
    ], B('ما يبدأ بـ`=`. والعلامة `\'` في أوله، أو الصيغة `@`، تبقيه نصاً.', 'One that begins with a `=`. A `\'` in front of it, or the format `@`, keeps it a text.')),
    Q(B('متى تضع `setNumberFormat("@")`؟', 'When do you set `setNumberFormat("@")`?'), [
      B('قبل الكتابة', 'before writing'),
      B('بعد الكتابة', 'after writing'),
      B('عند القراءة', 'when reading'),
      B('في آخر التشغيل', 'at the end of the run')
    ], B('بعدها يكون الصفر قد ضاع، ولا تعيده الصيغة.', 'After it the zero is gone, and the format does not bring it back.')),
    Q(B('دالة اسمها `format_`. ما معنى الشرطة في الآخر؟', 'A function is called `format_`. What does the line at the end mean?'), [
      B('خاصة: لا تظهر للناس', 'private: people do not see it'),
      B('تعمل وحدها عند فتح الجدول', 'it runs by itself when the sheet opens'),
      B('تحتاج إلى إذن خاص', 'it needs a special permission'),
      B('قديمة ولا تُستعمل', 'it is old and not in use')
    ], B('لا تُستدعى من قائمة ولا من خلية. للأدوات الداخلية.', 'It can be called neither from a menu nor from a cell. It is for tools inside.')),
    Q(B('لماذا لا ترسل `onEdit` بريداً؟', 'Why does `onEdit` not send a mail?'), [
      B('تعمل بلا أي إذن', 'it runs without any permission'),
      B('البريد يحتاج أكثر من 30 ثانية', 'a mail takes more than 30 seconds'),
      B('لا تعمل إلا في الورقة الأولى', 'it only runs in the first sheet'),
      B('لأن `MailApp` تحتاج إلى `await`', 'because `MailApp` needs an `await`')
    ], B('المواعيد التي تُصنع لها إذن صانعها، ومنها نوع للتعديل.', 'Triggers that are made have the permission of their maker, and there is a kind for changes.')),
    Q(B('لُصقت عشرون خلية في عمود الحالة. ماذا تقرأ؟', 'Twenty cells were pasted into the column of the state. What do you read?'), [
      '`e.range.getValues()`',
      '`e.value`',
      '`e.oldValue`',
      '`e.source.getName()`'
    ], B('‏`value` لخلية واحدة فقط. والمدى فيه الكل.', 'The `value` is for a single cell only. The range has all of them.')),
    Q(B('صُنع موعد التقرير مرتين من الحساب نفسه. كيف تمنع ذلك؟', 'The trigger of the report was made twice from the same account. How do you prevent it?'), [
      B('احذف القديم قبل أن تصنع', 'delete the old one before making it'),
      B('استعمل `everyDays(1)` بدل `atHour`', 'use `everyDays(1)` instead of `atHour`'),
      B('ضع قفلاً داخل التقرير نفسه', 'put a lock inside the report itself'),
      B('أخبر الناس ألا يضغطوا مرتين أبداً', 'tell people never to click twice')
    ], B('بالاسم، لا كل المواعيد: قد يكون فيها ما صنعه غيرك.', 'By its name, and not all triggers: there may be one that somebody else made.')),
    Q(B('عمل من ساعة يجب أن يبقى في Apps Script. كيف؟', 'Work of an hour has to stay in Apps Script. How?'), [
      B('دفعات، ومكان محفوظ، وموعد', 'batches, a saved place, and a trigger'),
      B('‏`Utilities.sleep` بين الأجزاء', '`Utilities.sleep` between the parts'),
      B('قفل طويل يمنع أن يُقطع', 'a long lock that stops the cut'),
      B('تشغيل الدالة في `onOpen`', 'running the function in `onOpen`')
    ], B('يتوقف بنفسه قبل الحد، ويكتب أين وصل، ويعود بعد دقيقة.', 'It stops by itself before the limit, writes down how far it got, and comes back in a minute.')),
    T(B('المكان محفوظ نصاً. ماذا يُطبع؟\n\n```js\nconst next = "50";\nconsole.log(next + 50, Number(next) + 50);\n```', 'The place is kept as a text. What is printed?\n\n```js\nconst next = "50";\nconsole.log(next + 50, Number(next) + 50);\n```'), ['5050 100'], B('كل ما في Properties نص. حوّله عند القراءة.', 'Everything in Properties is a text. Turn it into a number when you read it.'), {}),
    Q(B('أين تكون قراءة آخر رقم طلب؟', 'Where does the reading of the last order number belong?'), [
      B('داخل القفل', 'inside the lock'),
      B('قبل القفل', 'before the lock'),
      B('بعد فتح القفل', 'after the lock was opened'),
      B('في أعلى الملف', 'at the top of the file')
    ], B('وإلا قرأ اثنان الرقم نفسه قبل أن يكتب أحدهما.', 'Otherwise two read the same number before one of them writes.')),
    Q(B('لماذا `SpreadsheetApp.flush()` قبل فتح القفل؟', 'Why `SpreadsheetApp.flush()` before opening the lock?'), [
      B('لتصل الكتابة قبل الذي بعدنا', 'so that the writing arrives before the next one reads'),
      B('لتفريغ الذاكرة المؤقتة', 'to empty the cache'),
      B('لأن القفل لا يُفتح بلا ذلك', 'because the lock does not open without it'),
      B('لمسح محتوى الورقة', 'to wipe the sheet')
    ], B('قد يؤخر Google الكتابة ليجمعها. والتالي يجب أن يرى الجديد.', 'Google may hold writes back to collect them. The next one has to see the new state.')),
    O(B('رتّب إضافة صف برقم جديد.', 'Put in order how to add a row with a new number.'), [
      B('‏`tryLock`، واسأل عن جوابها', '`tryLock`, and ask for its answer'),
      B('قراءة آخر رقم', 'read the last number'),
      B('كتابة الصف', 'write the row'),
      B('‏`flush`', '`flush`'),
      B('‏`releaseLock`', '`releaseLock`')
    ], B('كل ما يعتمد بعضه على بعض بين أخذ القفل وفتحه.', 'All that depends on each other lies between taking the lock and opening it.')),
    Q(B('‏404 من `UrlFetchApp.fetch` بلا خيارات. ماذا يحدث؟', 'A 404 from `UrlFetchApp.fetch` without options. What happens?'), [
      B('يرمي خطأ', 'it throws an error'),
      B('تعيد الجواب و`ok` هي `false`', 'it returns the answer, with an `ok` of `false`'),
      B('تعيد `null`', 'it returns `null`'),
      B('تحاول ثلاث مرات أخرى', 'it tries three more times')
    ], B('‏`muteHttpExceptions: true` تعطيك الجواب، فتقرأ السبب.', '`muteHttpExceptions: true` gives you the answer, so that you can read the reason.')),
    Q(B('الجواب 200 ونصه `<!doctype html>…`. ما الأصح؟', 'The answer is a 200, and its text is `<!doctype html>…`. What is right?'), [
      B('فشل: الخدمة أعادت صفحة', 'a failure: the service sent a page'),
      B('نجاح: الرقم 200', 'a success: the number is 200'),
      B('أعد المحاولة بلا headers', 'try again without headers'),
      B('احذف الوسوم واقرأ الباقي', 'drop the tags and read the rest')
    ], B('الرقم وحده لا يكفي. جرّب `JSON.parse`، وضع أول النص في الخطأ.', 'The number alone is not enough. Try `JSON.parse`, and put the beginning of the text into the error.')),
    Q(B('أين تضع سر التوقيع؟', 'Where do you put the secret for signing?'), [
      B('في Script Properties', 'in the Script Properties'),
      B('في خلية مخفية', 'in a hidden cell'),
      B('في أعلى `main.gs`', 'at the top of `main.gs`'),
      B('في اسم الجدول', 'in the name of the sheet')
    ], B('الخلية والكود يُنسخان مع الجدول، ويراهما كل من يعدّله.', 'A cell and the code are copied with the sheet, and seen by all who may edit it.')),
    T(B('بايتات التوقيع من Google. ماذا يُطبع؟\n\n```js\nconst bytes = [-1, 10];\nconsole.log(bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join(""));\n```', 'Bytes of a signature from Google. What is printed?\n\n```js\nconst bytes = [-1, 10];\nconsole.log(bytes.map(b => (b & 255).toString(16).padStart(2, "0")).join(""));\n```'), ['ff0a'], B('كل بايت يُكتب بحرفين، ولو كان صغيراً أو سالباً.', 'Each byte is two letters, even if it is small or negative.'), {}),
    Q(B('ما الذي لا تراه `doPost`؟', 'What does `doPost` not see?'), [
      B('الـ headers', 'the headers'),
      B('الجسم', 'the body'),
      B('المعاملات في العنوان', 'the parameters in the address'),
      B('طول الجسم', 'the length of the body')
    ], B('ولهذا يأتي التوقيع والوقت داخل جسم الطلب نفسه.', 'So the signature and the time come inside the body.')),
    Q(B('رفضت `doPost` رسالة. كيف يعرف المرسل؟', '`doPost` refused a message. How does the sender know?'), [
      B('يقرأ `ok` في الجواب', 'it reads `ok` in the answer'),
      B('يأتيه الرقم 403', 'it gets the number 403'),
      B('لا يأتيه جواب أصلاً', 'it gets no answer at all'),
      B('يصله بريد من Google', 'it gets a mail from Google')
    ], B('الرقم 200 دائماً. فمن يسأل عن الرقم وحده يظن أن كل شيء بخير.', 'The number is always 200. So whoever asks only for the number thinks that all is well.')),
    Q(B('«Execute as me» و«Anyone». ماذا يعني الاثنان معاً؟', '“Execute as me” and “Anyone”. What do the two mean together?'), [
      B('غريب يشغّل كوداً بإذنك', 'a stranger runs code with your permission'),
      B('كل إنسان يدخل بحسابه أولاً', 'each person signs in with an account first'),
      B('أنت وحدك تستطيع فتحه', 'only you are able to open it'),
      B('يعمل في أثناء وجودك فقط', 'it only works while you are there')
    ], B('لذلك التوقيع، وقائمة ما يُكتب، وألا تعيد صفوفاً.', 'That is why there is a signature, a list of what may be written, and why it returns no rows.')),
    Q(B('حفظت إصلاحاً. أي عنوان يعمل به فوراً؟', 'You saved a fix. Which address runs it at once?'), [
      B('‏`/dev`، للمحررين', '`/dev`, for editors'),
      B('‏`/exec`، للجميع', '`/exec`, for all'),
      B('الاثنان معاً', 'both of them'),
      B('لا واحد منهما', 'neither of them')
    ], B('‏`/exec` يعمل بنسخة ثابتة. اصنع نسخة جديدة للنشر نفسه.', '`/exec` is a fixed version. Make a new version for the same deployment.')),
    O(B('رتّب فحص ظرف وصل من n8n.', 'Put in order the check of an envelope from n8n.'), [
      B('فتح الظرف', 'open the envelope'),
      B('حساب التوقيع ومقارنته', 'work out the signature and compare it'),
      B('عمر الرسالة', 'the age of the message'),
      B('فتح `payload`', 'open the `payload`'),
      B('كل طلب وحالته', 'each order and its state')
    ], B('ما في الداخل لا يُقرأ قبل أن تعرف ممن جاء.', 'What is inside is not read before you know who it is from.')),
    Q(B('خمس مرات 503. ماذا تكتب في `sent`؟', 'Five times 503. What do you write into `sent`?'), [
      '`stopped: 503`',
      '`try 6: 503`',
      B('الوقت الحالي', 'the time of now'),
      B('خلية فارغة', 'an empty cell')
    ], B('لا يحاول إلى الأبد. ينتظر إنساناً، والتقرير يسميه.', 'It does not try for ever. It waits for a person, and the report names it.')),
    Q(B('‏422 في أول محاولة. ماذا يفعل الكود؟', 'A 422 with the first try. What does the code do?'), [
      B('يتوقف عن هذا الطلب', 'it stops with this order'),
      B('يعيده بعد عشر دقائق', 'it tries again in ten minutes'),
      B('يعيده فوراً ثلاث مرات', 'it tries three times at once'),
      B('يوقف كل الطلبات الأخرى', 'it stops all other orders')
    ], B('لن يتغير الجواب بالإعادة. وباقي الطلبات تكمل طريقها.', 'The answer will not change by asking again. The others go on.')),
    Q(B('وصل الطلب إلى n8n، وانقطع الكود قبل العلامة. ما الذي يمنع أن يُعمل مرتين؟', 'The order got to n8n, and the code was cut off before the mark. What stops it from being done twice?'), [
      B('المفتاح الثابت عند n8n', 'the fixed key, at n8n'),
      B('القفل في الجدول', 'the lock in the sheet'),
      B('التوقيع داخل الطلب', 'the signature in the request'),
      B('حد الدقائق الأربع', 'the limit of four minutes')
    ], B('الجدول لا يعرف أنه وصل. الطرف الآخر يرى الرقم نفسه ويقول: عندي.', 'The sheet does not know that it got there. The other side sees the same number and says: I have it.')),
    T(B('الحالات بالترتيب. ماذا يُطبع؟\n\n```js\nconst STATES = ["packed", "sent", "delivered"];\nconst newer = (now, next) => STATES.indexOf(next) > STATES.indexOf(now);\nconsole.log(newer("", "packed"), newer("sent", "packed"));\n```', 'The states in their order. What is printed?\n\n```js\nconst STATES = ["packed", "sent", "delivered"];\nconst newer = (now, next) => STATES.indexOf(next) > STATES.indexOf(now);\nconsole.log(newer("", "packed"), newer("sent", "packed"));\n```'), ['true false'], B('الفارغ مكانه ‎-1، فكل حالة بعده. ورسالة متأخرة لا تعيد الحالة.', 'An empty one has the place -1, so each state comes after it. A late message does not bring a state back.'), {}),
    Q(B('80 رسالة، والباقي من حصة اليوم 50. ما الأفضل؟', '80 mails, and 50 are left for today. What is best?'), [
      B('لا تبدأ، وقل لماذا', 'do not begin, and say why'),
      B('أرسل حتى يأتي الخطأ', 'send until the error comes'),
      B('ضع الجميع في `to` واحدة', 'put all of them into one `to`'),
      B('أرسل من `onEdit`', 'send from `onEdit`')
    ], B('وإلا وصل إلى بعضهم، ولا تعرف من. والعد بالمستلمين.', 'Otherwise some get it, and you do not know who. What counts is the receivers.')),
    Q(B('رسالة جديدة في محادثة عليها `done`. لماذا لم تُقرأ؟', 'A new message in a thread with the label `done`. Why was it not read?'), [
      B('العلامة على المحادثة كلها', 'the label is on the whole thread'),
      B('وصلت قبل البحث بدقيقة', 'it came a minute before the search'),
      B('المرفقات الجديدة لا تُقرأ', 'new attachments are not read'),
      B('البحث يعيد رسالة واحدة', 'the search returns one message')
    ], B('تذكّر رقم كل رسالة عندك، واترك العلامة للناس.', 'Remember the id of each message, and leave the label to people.')),
    Q(B('لماذا تنسخ القالب قبل أن تملأه؟', 'Why do you copy the template before you fill it?'), [
      B('ليبقى القالب كما هو', 'so that the template stays as it is'),
      B('لأن القالب لا يُفتح بالكود', 'because code cannot open a template'),
      B('لأن PDF يحتاج إلى ملفين', 'because a PDF needs two files'),
      B('ليعمل `replaceText` أسرع', 'so that `replaceText` runs faster')
    ], B('وإلا صار عرض ريم هو القالب لكل من يأتي بعدها.', 'Otherwise “Offer for Reem” is the template for all.')),
    Q(B('كيف يبقى التقويم مطابقاً للجدول كل ليلة؟', 'How does the calendar stay in line with the sheet each night?'), [
      B('اعمل ما ينقص فقط', 'do only what is missing'),
      B('احذف الكل واصنعه من جديد', 'delete all and make them again'),
      B('اصنع موعداً لكل صف كل ليلة', 'make an event for each row each night'),
      B('ابحث بالعنوان، واحذف القديم', 'search by the title and delete the old')
    ], B('المطابقة: اصنع، أو انقل، أو احذف، أو لا شيء. والرقم محفوظ في الصف.', 'Reconciling: make, move, delete, or nothing. The id is kept in the row.')),
    Q(B('كود يرسل فقط، فلماذا `MailApp`؟', 'The code only sends, so why `MailApp`?'), [
      B('يطلب إذناً أصغر', 'it asks for less'),
      B('حصته أكبر', 'its share is larger'),
      B('يرسل أسرع', 'it sends faster'),
      B('يعمل في `onEdit`', 'it works in `onEdit`')
    ], B('‏`GmailApp` يطلب كل البريد، ومن يعدّل الكود يصل إليه.', '`GmailApp` asks for all mail, and whoever gets hold of the code gets that too.')),
    Q(B('ما الذي يجعل `core.gs` سهل الاختبار؟', 'What makes `core.gs` easy to test?'), [
      B('لا Google فيه', 'there is no Google in it'),
      B('دواله قصيرة الأسماء', 'its functions have short names'),
      B('يعمل قبل الملفات الأخرى', 'it runs before the other files'),
      B('فيه اختبارات في آخره', 'it has tests at its end')
    ], B('قيم تدخل وقيم تخرج، فتجرّبه على جهازك في ثانية.', 'Values go in and values come out, so you try it on your computer in a second.')),
    T(B('سؤال الخلية عن مدى. ماذا يُطبع؟\n\n```js\nconst each = (value, work) => Array.isArray(value) ? value.map(row => each(row, work)) : work(value);\nconsole.log(JSON.stringify(each([[1], [2]], n => n * 10)));\n```', 'A cell asks about a range. What is printed?\n\n```js\nconst each = (value, work) => Array.isArray(value) ? value.map(row => each(row, work)) : work(value);\nconsole.log(JSON.stringify(each([[1], [2]], n => n * 10)));\n```'), ['[[10],[20]]'], B('الدالة تنادي نفسها: شبكة، ثم صف، ثم خلية. والشكل يبقى.', 'The function calls itself: a grid, then a row, then a cell. The form stays.'), {}),
    Q(B('فشل موعد الليل، وصفحة Executions خضراء. ما السبب؟', 'The night trigger failed, and the page Executions is green. Why?'), [
      B('الكود بلع الخطأ', 'the code swallowed the error'),
      B('الصفحة تتأخر يوماً', 'the page is a day late'),
      B('المواعيد لا تظهر فيها', 'triggers do not show up there'),
      B('الخطأ في ورقة أخرى', 'the error is in another sheet')
    ], B('اكتبه في السجل، وأخبر من يهمه الأمر، ثم ارمه من جديد.', 'Write it into the log, tell somebody, and then throw it again.')),
    Q(B('n8n متعطل يوماً، والموعد كل عشر دقائق. كم رسالة تريد؟', 'n8n is down for a day, and the trigger runs every ten minutes. How many mails do you want?'), [
      B('واحدة، والباقي في السجل', 'one, and the rest in the log'),
      B('144، لئلا تفوت واحدة', '144, so that none is missed'),
      B('لا شيء، فالسجل يكفي', 'none, for the log is enough'),
      B('واحدة لكل طلب ينتظر', 'one for each order that waits')
    ], B('رسالة واحدة تُقرأ أفضل من مئة رسالة تُحذف معاً.', 'One mail that is read is better than a hundred that are deleted together.')),
    T(B('قسم العمل في حصة اليوم. ماذا يُطبع؟\n\n```js\nconst minutes = (every, seconds) => 24 * 60 / every * seconds / 60;\nconsole.log(minutes(10, 30), minutes(1, 30));\n```', 'Does the work fit into the share of the day? What is printed?\n\n```js\nconst minutes = (every, seconds) => 24 * 60 / every * seconds / 60;\nconsole.log(minutes(10, 30), minutes(1, 30));\n```'), ['72 720'], B('‏72 دقيقة تكفيها حصة 90. و720 لا تكفيها حصة أي حساب.', '72 minutes fit into a share of 90. And 720 fit into no account.'), {}),
    O(B('رتّب نقل تعديل إلى الجدول الحقيقي.', 'Put in order how a change gets into the real sheet.'), [
      B('اختبار القلب على جهازك', 'test the core on your computer'),
      B('حفظه في Git', 'commit it in Git'),
      B('سحب ما عند Google والنظر في الفرق', 'pull what is at Google and look at the difference'),
      B('دفعه إلى جدول التجربة', 'push it to the trial sheet'),
      B('دفعه إلى الجدول الحقيقي', 'push it to the real sheet'),
      B('نسخة جديدة للنشر', 'a new version for the deployment')
    ], B('الفرق قبل الدفع: قد يكون هناك إصلاح كتبه غيرك.', 'The difference comes before the push: there may be a fix that somebody else wrote.')),
    Q(B('عشرون إنساناً يكتبون معاً، ولا يجوز أن يضيع صف. ما المكان الصحيح؟', 'Twenty people write at once, and no row may get lost. What is the right place?'), [
      B('قاعدة بيانات', 'a database'),
      B('جدول مع قفل', 'a sheet with a lock'),
      B('‏Properties', 'Properties'),
      B('ذاكرة مؤقتة', 'a cache')
    ], B('القفل لا يوقف يد إنسان. والجدول يبقى جيداً للقراءة والتقارير.', 'A lock does not stop the hand of a person. The sheet stays good for reading and reports.'))
  ]
};
