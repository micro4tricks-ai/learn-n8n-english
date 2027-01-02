// JavaScript week 13, day 6 — review, the project (labels for forty parcels: three companies, each slow, busy or silent in its own way), and the test of the week.
// The project was checked 2027-01-02 in Node 24: the solution gets 20 of 20, an empty file does not start, and each of 46 single mistakes put in on purpose gets less than 20. Stopping and going on was tried too.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('أربعون طرداً، ولا بوليصة مرتين', 'Forty parcels, and no label twice'),
  goal: B('تجمع الأسبوع كله في دالة واحدة تعمل مع ثلاث شركات لا يُعتمد عليها: بسرعة، وبلا تكرار، وتقول بصدق ما لا تعرفه. ثم اختبار الأسبوع.',
        'You bring the whole week together in one function that works with three companies you cannot rely on: fast, never twice, and honest about what it does not know. Then the test of the week.'),
  review: [
    B('خيط واحد: ما دامت دالة تعمل لا يعمل شيء آخر. والانتظار ليس عملاً، فلا يوقف أحداً.', 'One thread: while a function works, nothing else does. And waiting is not work, so it holds nobody up.'),
    B('الوعد جواب لم يصل بعد. يُحسم مرة واحدة، و`then` تأخذ ما أعادته الخطوة قبلها، و`catch` واحدة في الآخر تكفي.', 'A promise is an answer that is not there yet. It settles once, a `then` gets what the step before returned, and one `catch` at the end is enough.'),
    B('‏`await` توقف دالتها وحدها. والوعد بلا `await` كائن، والكائن في `if` صحيح دائماً.', 'An `await` stops only its own function. A promise without `await` is an object, and an object in an `if` is always true.'),
    B('المستقل يبدأ معاً: `all` إن احتجت إلى الجميع، و`allSettled` إن كفاك ما نجح. وما يعتمد على غيره يبقى بالدور.', 'What does not need the others starts together: `all` if you need everybody, `allSettled` if what worked is enough. What needs another stays in turn.'),
    B('الحد يوضع على البدء وليس على الانتظار: عمّال قليلون، وكل منهم يأخذ التالي حين يفرغ.', 'A limit belongs on the starting, and not on the waiting: a few workers, and each takes the next job when it is free.'),
    B('لا انتظار بلا مهلة، ولا إعادة بلا مفتاح، ولا إعادة لمن قال «لا». والمهلة تعني: لا أعرف.', 'No wait without a time limit, no second try without a key, and none after a clear “no”. And a time limit that is up means: I do not know.')
  ],
  project: B('**مشروع الأسبوع: أربعون بوليصة.** سارة تجهّز طرود الغد. لكل طرد شركة اختارها العميل، ولكل شركة طبع: Swift سريعة، وتحظر من يفتح أكثر من أربعة طلبات معاً. وCamel مشغولة كثيراً. وFalcon تصنع البوليصة أحياناً ولا ترد. كانت سارة تضغط الزر أربعين مرة، وفي يوم سيئ طبعت بوليصتين لطرد واحد ودفعت ثمنهما.\n\nاكتب ملفاً واحداً: `labels.mjs`. **لا تغيّر بقية الملفات.**\n\n```text\nlabels/\n  orders.mjs      ORDERS: forty orders\n  couriers.mjs    COURIERS: three companies that stand in for the internet\n  main.mjs        runs your function and keeps labels.json\n  labels.mjs      <- you write this one\n  check.mjs       the checker\n```\n\n**الدالة:** ‏`export async function makeLabels(orders, couriers, options)`\n\n| في `options` | المعنى | إن لم يُعطَ |\n| --- | --- | --- |\n| `limit` | أقصى عدد مفتوح معاً **لكل شركة** | `4` |\n| `ms` | مهلة كل نداء | `5000` |\n| `tries` | عدد المحاولات كلها | `4` |\n| `first` | الانتظار الأول قبل الإعادة | `500` |\n| `wait` | الدالة التي تنتظر: `wait(ms)` | مؤقت عادي |\n| `done` | بوالص المرة السابقة: `{ 1101: "SW-1101" }` | `{}` |\n| `save` | دالة تحفظ: `save(labels)` | لا تفعل شيئاً |\n| `signal` | إشارة التوقف | لا يوجد |\n\n**وتعيد:** ‏`{ labels, failed, unknown, left, saved }`\n\n- `labels`: رقم الطلب ثم البوليصة، ومنها ما كان في `done`.\n- `failed`: من قيل له «لا»، أو بقيت الشركة مشغولة حتى النهاية: `{ id, courier, reason }`. والسبب `error.message`.\n- `unknown`: ضاع رد واحد على الأقل، ولم يأت بعده جواب واضح: `{ id, courier }`. **ربما صُنعت البوليصة.**\n- `left`: لم يبدأ، أو توقفنا قبل أن يُعاد: `{ id, courier }`.\n- `saved`: هل نجح آخر حفظ؟\n\n**المطلوب:**\n\n1. **الدخول:** ‏`login()` مرة واحدة لكل شركة لها طلبات، ولو بدأ أربعة معاً. ودخول فشل لا يُحفظ. وله المهلة نفسها.\n2. **الحد:** لكل شركة حدها، والشركات تعمل معاً. طلب بطيء لا يوقف ما بعده.\n3. **المهلة:** من لا يرد خلال `ms` نتركه ونحاول من جديد. ولا يبقى مؤقت يعمل بعد الجواب.\n4. **المفتاح:** نفسه في كل محاولة للطلب نفسه، ومختلف بين طلبين.\n5. **الإعادة:** فقط إن كان في الخطأ `temporary: true`، أو انتهت المهلة. والانتظار يتضاعف: حتى `first`، ثم ضعفه، ثم ضعف الضعف. والمدة الفعلية عشوائية بين نصف ذلك وكله.\n6. **شركة غير معروفة:** الطلب في `failed` بالسبب `no such courier`، والبقية تكمل.\n7. **ما سبق لا يُعاد.** ولا تغيّر الكائن `done` الذي أُعطيته.\n8. **الحفظ:** بعد كل بوليصة، وحفظ واحد في اللحظة، وآخرها فيه الجميع. والدالة لا تنتهي قبله. وفشل الحفظ لا يوقف شيئاً، ولا يُخفى.\n9. **التوقف:** بعد الإشارة لا يبدأ جديد، وما بدأ يكتمل، ومن كان ينتظر الإعادة لا يعيد.\n\n**طريقة العمل:** ابدأ بحلقة `for` بسيطة تصنع كل البوالص بالدور، وشغّل الفاحص. ثم أضف الأجزاء بترتيب القائمة، واحفظ في git بعد كل جزء. المهلة والعمّال والإعادة كتبتها في اليومين الرابع والخامس. لا تنظر إلى الحل قبل 15 من 20.\n\n```bash\nnode check.mjs\nnode main.mjs\n```\n\n**جرّب التوقف بعينك:** اضغط Ctrl+C أثناء عمل `main.mjs`، ثم شغّله مرة أخرى.',
        '**The project of the week: forty labels.** Sara gets the parcels of tomorrow ready. Each has a company that the customer chose, and each company has its ways: Swift is fast, and blocks those who open more than four requests at once. Camel is often busy. And Falcon sometimes makes the label and does not answer. Sara used to press the button forty times, and on a bad day two labels were printed for one parcel, and both were paid.\n\nWrite one file: `labels.mjs`. **Do not change the other files.**\n\n```text\nlabels/\n  orders.mjs      ORDERS: forty orders\n  couriers.mjs    COURIERS: three companies that stand in for the internet\n  main.mjs        runs your function and keeps labels.json\n  labels.mjs      <- you write this one\n  check.mjs       the checker\n```\n\n**The function:** `export async function makeLabels(orders, couriers, options)`\n\n| In `options` | What it means | If it is not given |\n| --- | --- | --- |\n| `limit` | how many may be open at once, **for each company** | `4` |\n| `ms` | the time limit of each call | `5000` |\n| `tries` | the number of tries in all | `4` |\n| `first` | the first wait before another try | `500` |\n| `wait` | the function that waits: `wait(ms)` | a plain timer |\n| `done` | the labels of last time: `{ 1101: "SW-1101" }` | `{}` |\n| `save` | a function that keeps them: `save(labels)` | does nothing |\n| `signal` | the signal to stop | there is none |\n\n**It returns:** `{ labels, failed, unknown, left, saved }`\n\n- `labels`: the order number and its label, with those that were in `done`.\n- `failed`: those that got a “no”, or a company that stayed busy to the end: `{ id, courier, reason }`. The reason is the `error.message`.\n- `unknown`: at least one answer got lost, and no clear answer came after it: `{ id, courier }`. **The label may have been made.**\n- `left`: not begun, or we stopped before it was tried again: `{ id, courier }`.\n- `saved`: did the last save work?\n\n**What it has to do:**\n\n1. **The login:** `login()` once for each company that has orders, even if four begin together. A login that failed is not kept. It has the same time limit.\n2. **The limit:** each company has its own, and the companies work at the same time. A slow order does not hold up the next ones.\n3. **The time limit:** who does not answer within `ms` is left, and we try again. And no timer stays behind after the answer.\n4. **The key:** the same in each try of the same order, and different between two orders.\n5. **Trying again:** only if the error has `temporary: true`, or the time was up. The wait doubles: up to `first`, then twice that, then twice again. The real wait is by chance between half of it and all of it.\n6. **A company that nobody knows:** the order goes to `failed` with the reason `no such courier`, and the others go on.\n7. **What is done is not done again.** And do not change the object `done` that you were given.\n8. **The saving:** after each label, one save at a time, and the last one has them all. The function does not end before it. A save that fails stops nothing, and is not hidden.\n9. **The stop:** after the signal nothing new begins, what has begun is finished, and who was waiting for another try does not try again.\n\n**How to work:** begin with a plain `for` loop that makes all labels in turn, and run the checker. Then add the parts in the order of the list, and save in git after each. You wrote the time limit, the workers and the second try in days four and five. Do not look at the solution before 15 of 20.\n\n```bash\nnode check.mjs\nnode main.mjs\n```\n\n**See the stop with your own eyes:** press Ctrl+C while `main.mjs` works, and then run it again.'),
  data: `// ----- orders.mjs -----
// Forty orders that leave tomorrow. Each has chosen a courier.
const WHO = ["Reem", "Fahad", "Maha", "Abu Ali", "Noor"], DISTRICTS = ["Olaya", "Malqa", "Yasmin", "Nakheel"];
export const ORDERS = Array.from({ length: 40 }, (_, i) => ({
  id: 1101 + i,
  name: WHO[i % WHO.length],
  address: i === 12 || i === 29 ? "" : \`\${DISTRICTS[i % DISTRICTS.length]}, street \${i + 3}\`,
  courier: ["Swift", "Camel", "Falcon"][i % 3]
}));

// ----- couriers.mjs -----
// Three companies, as they are in real life. They stand in for the internet; nothing is sent.
//   courier.login()                       → a promise of a token. Ask for it once, and use it for all orders.
//   courier.makeLabel(order, key, token)  → a promise of a label. The same key always gives the same label.
// An error with temporary: true may pass. Any other error is an answer: no.
const wait = ms => new Promise(ready => setTimeout(ready, ms));
const no = (text, temporary = false) => Object.assign(new Error(text), { temporary });

function company({ letter, speed, most, mood }) {
  const made = new Map(), tries = new Map();
  let open = 0;
  const courier = {
    logins: 0,
    async login() { courier.logins += 1; await wait(speed); return \`\${letter}-token\`; },
    async makeLabel(order, key, token) {
      if (token !== \`\${letter}-token\`) throw no("please log in first");
      if (open >= most) throw no("blocked: too many at once");
      open += 1;
      try {
        await wait(speed + order.id % 7 * 5);
        const n = (tries.get(order.id) ?? 0) + 1, today = mood(order.id, n);
        tries.set(order.id, n);
        if (!order.address) throw no("the address is empty");
        if (today === "busy") throw no("busy, please try later", true);
        if (!made.has(key)) made.set(key, \`\${letter}-\${order.id}\`);
        if (today === "silent") await wait(3000);            // the label is made, and the answer gets lost
        return made.get(key);
      } finally { open -= 1; }
    }
  };
  return courier;
}

export const COURIERS = {
  Swift: company({ letter: "SW", speed: 40, most: 4, mood: () => "fine" }),
  Camel: company({ letter: "CA", speed: 60, most: 4, mood: (id, n) => id % 2 === 0 && n <= 2 ? "busy" : "fine" }),
  Falcon: company({ letter: "FA", speed: 90, most: 8, mood: (id, n) => id === 1112 || (id % 5 === 0 && n === 1) ? "silent" : "fine" })
};

// ----- main.mjs -----
// node main.mjs         makes the labels that are still missing, and keeps them in labels.json
// Press Ctrl+C in the middle, and run it again: it goes on where it stopped.
import { readFile, rename, writeFile } from "node:fs/promises";
import { ORDERS } from "./orders.mjs";
import { COURIERS } from "./couriers.mjs";
import { makeLabels } from "./labels.mjs";

const FILE = "labels.json", control = new AbortController(), start = Date.now();
process.once("SIGINT", () => { console.log("stopping after the labels that have begun…"); control.abort(); });

let done = {};
try { done = JSON.parse(await readFile(FILE, "utf8")); }
catch (error) { if (error.code !== "ENOENT") throw error; }     // no file yet: the first run

async function save(labels) {                                   // a new file first, then the name: never half a file
  await writeFile(\`\${FILE}.new\`, JSON.stringify(labels, null, 2));
  await rename(\`\${FILE}.new\`, FILE);
}

const result = await makeLabels(ORDERS, COURIERS, {
  limit: 4, ms: 400, tries: 4, first: 100, done, signal: control.signal, save
});

const say = (title, list) => list.length && console.log(\`\${title}:\\n\` + list.map(o => \`  \${o.id} \${o.courier}\${o.reason ? \`: \${o.reason}\` : ""}\`).join("\\n"));
console.log(\`\${Object.keys(result.labels).length} of \${ORDERS.length} labels, \${((Date.now() - start) / 1000).toFixed(1)} s\`);
say("Refused, a person has to look", result.failed);
say("We do not know, ask the courier", result.unknown);
say("Not begun", result.left);
if (!result.saved) console.log("The file labels.json is not up to date!");
if (result.failed.length || result.unknown.length || !result.saved) process.exitCode = 1;

// ----- check.mjs -----
// node check.mjs: twenty checks of your labels.mjs. Each brings companies of its own; nothing is sent, and labels.json is not touched.
import { makeLabels } from "./labels.mjs";

const pause = ms => new Promise(ready => setTimeout(ready, ms));
const show = value => JSON.stringify(value), same = (got, want, what) => show(got) === show(want) ? "" : \`\${what}: I expected \${show(want)} and found \${show(got)}\`;
const no = (text, temporary) => Object.assign(new Error(text), { temporary });
const list = (n, courier = "Swift") => Array.from({ length: n }, (_, i) => ({ id: i + 1, name: "Reem", address: "Olaya", courier }));
const ids = entries => entries?.map(entry => entry.id);

// a company that does what \`plan(id, n)\` says at the n-th try: "ok", "busy", "bad", "silent" (made, and no answer), or a promise to wait for
function company(plan = () => "ok", more = {}) {
  const c = { open: 0, most: 0, logins: 0, calls: [], keys: {}, made: {}, log: [],
    async login() { c.logins += 1; await (more.mute ? new Promise(() => {}) : pause(2)); if (more.login?.(c.logins)) throw more.login(c.logins); return "token"; },
    async makeLabel(order, key, token) {
      if (token !== "token") throw no(\`the token is \${show(token)}\`);
      const n = c.calls.filter(id => id === order.id).length + 1, what = plan(order.id, n);
      c.calls.push(order.id); (c.keys[order.id] ??= []).push(key); c.log.push(\`+\${order.id}\`);
      c.open += 1; c.most = Math.max(c.most, c.open);
      try {
        await (what?.then ? what : pause(3));
        if (what === "busy") throw no("busy", true);
        if (what === "bad") throw no("the address is empty");
        c.made[key] ??= \`L-\${order.id}\`;
        if (what === "silent") { await new Promise(() => {}); }
        return c.made[key];
      } finally { c.open -= 1; c.log.push(\`-\${order.id}\`); }
    } };
  return c;
}
const run = async (orders, couriers, more = {}) => {
  const waits = [], result = await makeLabels(orders, couriers, { limit: 4, ms: 40, tries: 4, first: 100, wait: async ms => { waits.push(ms); }, ...more });
  return { ...result, waits };
};
const door = () => { let open; const shut = new Promise(ready => { open = ready; }); return { shut, open }; };

const results = [], loose = [];
process.on("unhandledRejection", error => loose.push(error?.message ?? String(error)));
async function check(title, test) {
  let why, timer;
  try { why = await Promise.race([test(), new Promise(ready => { timer = setTimeout(ready, 4000, "it did not end in 4 seconds"); })]); }
  catch (error) { why = \`\${error.name}: \${error.message}\`; }
  clearTimeout(timer);
  await pause(1);
  if (!why && loose.length) why = \`an error that nobody caught: \${loose[0]}\`;
  loose.length = 0;
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}
const all = (...tests) => tests.find(Boolean) || "";

await check("a label for each order, and no timer is left behind", async () => { const timers = () => process.getActiveResourcesInfo().filter(kind => kind === "Timeout").length; await pause(1); const before = timers(), r = await run(list(3), { Swift: company() }, { ms: 60_000 }); return all(same(timers() - before, 0, "timers that are still waiting"), same(r.labels, { 1: "L-1", 2: "L-2", 3: "L-3" }, "labels"), same([r.failed, r.unknown, r.left, r.saved], [[], [], [], true], "failed, unknown, left, saved")); });
await check("no orders: an empty answer, and no login", async () => { const c = company(), r = await run([], { Swift: c }); return all(same([r.labels, r.failed, r.unknown, r.left], [{}, [], [], []], "the answer"), same(c.logins, 0, "logins")); });
await check("never more than the limit at a moment, and not fewer than you could", async () => { const a = company(), b = company(); await run(list(12), { Swift: a }); await run(list(12), { Swift: b }, { limit: 2 }); return same([a.most, b.most], [4, 2], "most at once, with a limit of 4 and of 2"); });
await check("a slow order does not hold up the next ones", async () => { const d = door(), c = company(id => id === 1 ? d.shut : "ok"); const p = run(list(8), { Swift: c }, { limit: 2, ms: 2000 }); await pause(150); const begun = c.calls.length; d.open(); await p; return same(begun, 8, "orders that had begun while number 1 was waiting"); });
await check("each company has a limit of its own", async () => { const d = door(), a = company(() => d.shut), b = company(); const p = run([...list(6), ...list(6, "Camel").map(o => ({ ...o, id: o.id + 10 }))], { Swift: a, Camel: b }, { ms: 2000 }); await pause(150); const got = [a.calls.length, b.calls.length]; d.open(); await p; return same(got, [4, 6], "begun with Swift (all waiting) and with Camel"); });
await check("one login for all orders of a company", async () => { const a = company(), b = company(); const r = await run([...list(6), { id: 9, courier: "Camel" }], { Swift: a, Camel: b }); return all(same([a.logins, b.logins], [1, 1], "logins"), same(Object.keys(r.labels).length, 7, "labels")); });
await check("a login that failed is not kept, and one without an answer ends too", async () => { const mute = company(undefined, { mute: true }), m = await run(list(1), { Swift: mute }); const c = company(undefined, { login: n => n === 1 && no("the login is busy", true) }); const r = await run(list(3), { Swift: c }); return all(same(Object.keys(r.labels).length, 3, "labels"), same(c.logins, 2, "logins"), same([m.unknown, ids(m.failed)], [[], [1]], "a login that never answers (no label was asked for): unknown, failed")); });
await check("busy: it tries again, and waits longer each time", async () => { const c = company((id, n) => n < 4 ? "busy" : "ok"), r = await run(list(1), { Swift: c }); const ok = r.waits.length === 3 && r.waits.every((ms, i) => ms >= 50 * 2 ** i && ms <= 100 * 2 ** i); return all(same(r.labels, { 1: "L-1" }, "labels"), !ok && \`the waits were \${show(r.waits.map(Math.round))}; they should be up to 100, 200 and 400, and at least half of that\`); });
await check("the waits differ by a little chance", async () => { const c = company((id, n) => n < 2 ? "busy" : "ok"), r = await run(list(12), { Swift: c }); return all(same(r.waits.length, 12, "waits"), new Set(r.waits).size < 6 && \`twelve orders waited \${show([...new Set(r.waits)])}: they all come back together\`); });
await check("busy each time: four tries, and then it is a failure", async () => { const c = company(id => id === 2 ? "busy" : "ok"), r = await run(list(3), { Swift: c }); return all(same(c.calls.filter(id => id === 2).length, 4, "tries"), same(r.failed, [{ id: 2, courier: "Swift", reason: "busy" }], "failed"), same(Object.keys(r.labels), ["1", "3"], "labels of")); });
await check("a clear no is not asked again", async () => { const c = company(id => id === 1 ? "bad" : "ok"), r = await run(list(2), { Swift: c }); return all(same(c.calls.filter(id => id === 1).length, 1, "tries"), same(r.failed, [{ id: 1, courier: "Swift", reason: "the address is empty" }], "failed")); });
await check("no answer: it stops waiting, and asks with the same key", async () => { const c = company((id, n) => n === 1 ? "silent" : "ok"), r = await run(list(2), { Swift: c }); return all(same(r.labels, { 1: "L-1", 2: "L-2" }, "labels"), same([c.keys[1]?.length, new Set(c.keys[1]).size, c.keys[1]?.[0] === c.keys[2]?.[0]], [2, 1, false], "tries of order 1, its keys, and do orders 1 and 2 share a key")); });
await check("never an answer: that is “we do not know”, and not a failure", async () => { const c = company(id => id === 1 ? "silent" : "ok"), r = await run(list(2), { Swift: c }); return same([r.unknown, r.failed], [[{ id: 1, courier: "Swift" }], []], "unknown, failed"); });
await check("no answer once, and then always busy: we still do not know", async () => { const c = company((id, n) => n === 1 ? "silent" : "busy"), r = await run(list(1), { Swift: c }); return same([ids(r.unknown), ids(r.failed)], [[1], []], "unknown, failed"); });
await check("no answer once, and then a clear no: now we know", async () => { const c = company((id, n) => n === 1 ? "silent" : "bad"), r = await run(list(1), { Swift: c }); return same([ids(r.unknown), ids(r.failed)], [[], [1]], "unknown, failed"); });
await check("a company that nobody knows stops nothing", async () => { const r = await run([{ id: 1, courier: "Rocket" }, { id: 2, courier: "Swift" }], { Swift: company() }); return all(same(r.failed, [{ id: 1, courier: "Rocket", reason: "no such courier" }], "failed"), same(r.labels, { 2: "L-2" }, "labels")); });
await check("what is done already is not made again", async () => { const c = company(), done = { 1: "OLD-1" }, r = await run(list(3), { Swift: c }, { done }); return all(same(c.calls, [2, 3], "orders that were sent"), same(r.labels, { 1: "OLD-1", 2: "L-2", 3: "L-3" }, "labels"), same(done, { 1: "OLD-1" }, "the object done, which is not yours")); });
await check("it saves after each label, one save at a time, and the last one has them all", async () => { let open = 0, most = 0, last; const sizes = []; const r = await run(list(6), { Swift: company() }, { save: async labels => { open += 1; most = Math.max(most, open); const text = show(labels); await pause(4); last = text; sizes.push(Object.keys(labels).length); open -= 1; } }); return all(sizes.length < 2 && \`there were \${sizes.length} saves\`, same(most, 1, "saves at the same time"), same(last, show(r.labels), "the last save"), same(r.saved, true, "saved")); });
await check("a save that fails stops nothing, and is told", async () => { let n = 0; const a = await run(list(3), { Swift: company() }, { save: async () => { n += 1; if (n === 1) throw new Error("disk full"); } }), b = await run(list(3), { Swift: company() }, { save: async () => { throw new Error("disk full"); } }); return same([Object.keys(a.labels).length, a.saved, Object.keys(b.labels).length, b.saved], [3, true, 3, false], "labels and saved, when only the first save failed, and when all did"); });
await check("stopped: nothing new begins, what has begun is finished, and the rest is told", async () => { const control = new AbortController(), d = door(), c = company(() => d.shut); const p = run(list(6), { Swift: c }, { limit: 2, ms: 2000, signal: control.signal }); await pause(60); control.abort(); d.open(); const r = await p; const e = company(() => "busy"), control2 = new AbortController(), r2 = await run(list(1), { Swift: e }, { signal: control2.signal, wait: async () => control2.abort() }); return all(same([c.calls, Object.keys(r.labels), ids(r.left), r.failed], [[1, 2], ["1", "2"], [3, 4, 5, 6], []], "begun, labels, left, failed"), same([e.calls.length, ids(r2.left)], [1, [1]], "stopped during a wait: tries, left")); });

console.log(\`\${results.filter(Boolean).length} of \${results.length}\`);
process.exit(results.every(Boolean) ? 0 : 1);`,
  doneIf: [
    B('الفاحص يقول 20 من 20، ثلاث مرات متتالية.', 'The checker says 20 of 20, three times in a row.'),
    B('‏`node main.mjs` يقول 37 من 40، ويذكر اثنين مرفوضين وواحداً لا نعرف عنه.', '`node main.mjs` says 37 of 40, and names two that were refused and one that we do not know about.'),
    B('أوقفته بـCtrl+C في المنتصف، ثم شغّلته فأكمل من حيث توقف.', 'You stopped it with Ctrl+C in the middle, then ran it again, and it went on where it had stopped.'),
    B('شغّلته مرة ثالثة: لم يطلب إلا الثلاثة الباقية.', 'You ran it a third time: it asked for nothing but the three that were missing.'),
    B('غيّرت `limit` إلى 5 في `main.mjs` ورأيت Swift تحظرك، ثم أعدته إلى 4.', 'You changed the `limit` to 5 in `main.mjs`, saw Swift block you, and set it back to 4.'),
    B('كتبت في سطرين ما الذي تفعله سارة مع طلب في قائمة `unknown`.', 'You wrote in two lines what Sara does with an order on the list `unknown`.'),
    B('حفظت العمل في git، بدون `labels.json`.', 'You saved the work in git, without `labels.json`.')
  ],
  solution: B('**خمس قطع صغيرة، ولكل منها عمل واحد:** ‏`within` للمهلة، و`pool` للحد، و`tokenOf` للدخول، و`saveInTurn` للحفظ، و`make` للمحاولات. لا تعرف قطعة شيئاً عن الأخرى، فيمكن فهم كل منها وحدها. والأربعون تأخذ نحو ثانيتين، وكانت تأخذ بالدور أكثر من إحدى عشرة.\n\n**‏`tokenOf` تحفظ الوعد وليس الجواب.** الأربعة الأوائل يسألون قبل أن يصل أي جواب، فيجدون الوعد نفسه. ولو حفظنا الجواب بعد `await` لدخلنا أربع مرات.\n\n**الدخول خارج `try` التي تكتب في `unsure`.** إن لم يرد الدخول فلم تُطلب بوليصة بعد، فهذا فشل معروف وليس شكاً.\n\n**‏`unsure` تبقى حتى يأتي جواب واضح.** رد ضائع ثم «مشغول» ثلاث مرات: ما زلنا لا نعرف ماذا حدث في المرة الأولى. أما «العنوان فارغ» فجواب، فيذهب الشك.\n\n**الحفظ طابور من وعد واحد:** كل حفظ يبدأ بعد الذي قبله، ويأخذ البوالص كما هي **حينها**. ونتيجته لا تدخل `make`، وإلا أعاد قرصٌ ممتلئ صنعَ البوليصة.\n\n**النتيجة تُبنى في الآخر من `orders`.** لذلك لها ترتيب الطلبات دائماً، ولا يضيع طلب: ما ليس له بوليصة ولا سبب فهو في `left`.\n\n**وحدّان صريحان لهذا الحل:**\n\n- **من تركناه لا يتوقف هناك.** بعد المهلة نبدأ محاولة جديدة، والقديمة ما زالت مفتوحة عند الشركة. نحن نعدّ أربعة، وقد تعدّ هي خمسة أو ستة. إلغاء الطلب نفسه يحتاج إلى أداة تقبل إشارة، وهذه تأتي مع `fetch` في الأسبوع القادم.\n- **المفتاح من رقم الطلب وحده.** لو صُنعت البوليصة ثم صحّح العميل عنوانه، فالمفتاح نفسه يعيد البوليصة القديمة بالعنوان القديم. على سارة أن تلغيها عند الشركة أولاً، ويصير للطلب مفتاح جديد.',
        '**Five small parts, and each has one job:** `within` for the time limit, `pool` for the number at once, `tokenOf` for the login, `saveInTurn` for the saving, and `make` for the tries. No part knows anything about another, so each can be understood alone. The forty take about two seconds, and one after another they took more than eleven.\n\n**`tokenOf` keeps the promise, and not the answer.** The first four ask before any answer is there, and they find the same promise. If we kept the answer after an `await`, we would log in four times.\n\n**The login is outside the `try` that writes into `unsure`.** If the login does not answer, no label has been asked for. So that is a failure that we know, and not a doubt.\n\n**`unsure` stays until a clear answer comes.** An answer that got lost, and then “busy” three times: we still do not know what happened the first time. But “the address is empty” is an answer, and the doubt is gone.\n\n**The saving is a queue made of one promise:** each save begins after the one before, and takes the labels as they are **then**. Its result does not come into `make`, or a full disk would make the label again.\n\n**The result is built at the end, from `orders`.** So it always has the order of the list, and nothing gets lost: what has no label and no reason is in `left`.\n\n**And two honest limits of this solution:**\n\n- **The one that we left does not stop over there.** After the time limit we begin a new try, and the old one is still open at the company. We count four, and they may count five or six. To cancel the request itself you need a tool that takes a signal, and that comes with `fetch` next week.\n- **The key is made of the order number alone.** If the label was made and the customer then corrects the address, the same key gives the old label with the old address. Sara has to cancel it at the company first, and the order gets a new key.'),
  solutionCode: `// ----- labels.mjs -----
// makeLabels(orders, couriers, options) → { labels, failed, unknown, left, saved }
const pause = ms => new Promise(ready => setTimeout(ready, ms));

async function within(ms, promise) {
  let timer;
  const late = new Promise((_, reject) => {
    timer = setTimeout(() => reject(Object.assign(new Error(\`no answer in \${ms} ms\`), { temporary: true, late: true })), ms);
  });
  try { return await Promise.race([promise, late]); }
  finally { clearTimeout(timer); }
}

async function pool(items, limit, work, signal) {
  let next = 0;
  async function worker() {
    while (next < items.length && !signal?.aborted) await work(items[next++]);
  }
  await Promise.all(Array.from({ length: limit }, worker));
}

export async function makeLabels(orders, couriers, options = {}) {
  const { limit = 4, ms = 5000, tries = 4, first = 500, wait = pause, done = {}, save = async () => {}, signal } = options;
  const labels = { ...done }, reasons = new Map(), unsure = new Set();

  // one login for each company; a failed one is forgotten
  const tokens = new Map();
  function tokenOf(name) {
    if (!tokens.has(name)) {
      tokens.set(name, within(ms, couriers[name].login()).catch(error => { tokens.delete(name); throw error; }));
    }
    return tokens.get(name);
  }

  // one save at a time, each with all that is there by then
  let line = Promise.resolve(), saved = true;
  function saveInTurn() {
    line = line.then(() => save({ ...labels })).then(() => { saved = true; }, () => { saved = false; });
  }

  async function once(order) {
    const token = await tokenOf(order.courier);
    try { return await within(ms, couriers[order.courier].makeLabel(order, \`label-\${order.id}\`, token)); }
    catch (error) {
      if (error.late) unsure.add(order.id);          // it may have been made
      throw error;
    }
  }

  async function make(order) {
    for (let n = 1; ; n += 1) {
      try {
        labels[order.id] = await once(order);
        return saveInTurn();
      } catch (error) {
        if (!error.temporary) unsure.delete(order.id);               // a clear no
        else if (n < tries) {
          const most = first * 2 ** (n - 1);
          if (!signal?.aborted) await wait(most / 2 + Math.random() * most / 2);
          if (!signal?.aborted) continue;
          return;                                                     // stopped: left, or unknown
        }
        reasons.set(order.id, error.message);
        return;
      }
    }
  }

  const todo = [];
  for (const order of orders) {
    if (Object.hasOwn(labels, order.id)) continue;
    if (couriers[order.courier]) todo.push(order);
    else reasons.set(order.id, "no such courier");
  }
  const groups = Map.groupBy(todo, order => order.courier);          // each company has a limit of its own
  await Promise.all([...groups.values()].map(list => pool(list, limit, make, signal)));
  await line;

  const result = { labels, failed: [], unknown: [], left: [], saved };
  for (const { id, courier } of orders) {
    if (Object.hasOwn(labels, id)) continue;
    if (unsure.has(id)) result.unknown.push({ id, courier });
    else if (reasons.has(id)) result.failed.push({ id, courier, reason: reasons.get(id) });
    else result.left.push({ id, courier });
  }
  return result;
}`,
  pitfalls: [
    B('‏`does not provide an export named \'makeLabels\'`: نسيت كلمة `export`، أو الاسم مكتوب بحرف مختلف.', '`does not provide an export named \'makeLabels\'`: the word `export` is missing, or the name has a different letter.'),
    B('‏`blocked: too many at once` مع Swift: بدأت كل الطلبات بـ`map` قبل أن تضع الحد. العامل هو من يبدأ الطلب، وليس القائمة.', '`blocked: too many at once` from Swift: a `map` started all the orders before the limit came in. A worker starts an order, and not the list.'),
    B('الفاحص يقول `it did not end in 4 seconds`: يوجد `await` بلا مهلة. ابحث عن الدخول أيضاً.', 'The checker says `it did not end in 4 seconds`: there is an `await` without a time limit. Look at the login too.'),
    B('‏`an error that nobody caught`: وعد فشل ولا أحد ينتظره. غالباً هو وعد الدخول أو وعد الحفظ.', '`an error that nobody caught`: a promise failed and nobody waits for it. Mostly it is the promise of the login, or that of the save.'),
    B('عدد المحاولات خمسة وليس أربعة: `tries` هو عدد المحاولات كلها، وليس عدد الإعادات بعد الأولى.', 'There are five tries and not four: `tries` is the number of tries in all, and not of those after the first.')
  ],
  test: [
    T(B('ماذا يُطبع؟\n\n```js\nconst list = [];\nsetTimeout(() => { list.push("C"); console.log(list.join("")); }, 5);\nPromise.resolve().then(() => list.push("B"));\nlist.push("A");\n```', 'What is printed?\n\n```js\nconst list = [];\nsetTimeout(() => { list.push("C"); console.log(list.join("")); }, 5);\nPromise.resolve().then(() => list.push("B"));\nlist.push("A");\n```'), ['ABC'], B('السكربت أولاً، ثم `then` الجاهزة، ثم المؤقت.', 'First the script, then the `then` that is ready, and then the timer.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst stock = async () => 7;\nconsole.log(typeof stock());\n```', 'What is printed?\n\n```js\nconst stock = async () => 7;\nconsole.log(typeof stock());\n```'), ['object'], B('دالة `async` تعيد وعداً دائماً، والوعد كائن. والـ7 في داخله.', 'An `async` function always returns a promise, and a promise is an object. The 7 is inside it.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst steps = [];\nPromise.resolve(2)\n  .then(n => n * 10)\n  .finally(() => 99)\n  .then(n => console.log(n));\n```', 'What is printed?\n\n```js\nconst steps = [];\nPromise.resolve(2)\n  .then(n => n * 10)\n  .finally(() => 99)\n  .then(n => console.log(n));\n```'), ['20'], B('ما تعيده `finally` يُهمل، والجواب يمر كما هو.', 'What a `finally` returns is dropped, and the answer goes on as it is.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nasync function total() {\n  try { return await Promise.reject(new Error("down")); }\n  catch { return 0; }\n}\ntotal().then(n => console.log(n + 25));\n```', 'What is printed?\n\n```js\nasync function total() {\n  try { return await Promise.reject(new Error("down")); }\n  catch { return 0; }\n}\ntotal().then(n => console.log(n + 25));\n```'), ['25'], B('‏`await` أبقت الخطأ داخل `try`، فأعادت `catch` صفراً.', 'The `await` kept the error inside the `try`, so the `catch` returned zero.'), {}),
    T(B('كم مرة بدأ العمل؟\n\n```js\nlet begun = 0;\nconst job = async () => { begun += 1; };\nconst waiting = [job(), job(), job()];\nPromise.all(waiting.slice(0, 1)).then(() => console.log(begun));\n```', 'How often was the job started?\n\n```js\nlet begun = 0;\nconst job = async () => { begun += 1; };\nconst waiting = [job(), job(), job()];\nPromise.all(waiting.slice(0, 1)).then(() => console.log(begun));\n```'), ['3'], B('النداء هو الذي يبدأ العمل. و`all` تنتظر فقط.', 'The call is what starts the job. And `all` only waits.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst results = [Promise.resolve(1), Promise.reject(new Error("no")), Promise.resolve(3)];\nPromise.allSettled(results)\n  .then(list => console.log(list.filter(r => r.status === "fulfilled").length));\n```', 'What is printed?\n\n```js\nconst results = [Promise.resolve(1), Promise.reject(new Error("no")), Promise.resolve(3)];\nPromise.allSettled(results)\n  .then(list => console.log(list.filter(r => r.status === "fulfilled").length));\n```'), ['2'], B('كل نتيجة تحمل `status`، فنعدّ ما نجح دون أن يوقفنا ما فشل.', 'Each result carries a `status`, so we count what worked, and what failed does not stop us.'), {}),
    T(B('أكمل بكلمة واحدة لتنتظر الحلقة كل إرسال: `for (const c of customers) ____ send(c);`', 'Complete it with one word so that the loop waits for each message: `for (const c of customers) ____ send(c);`'), ['await'], B('وتُكتب `async` قبل الدالة التي فيها الحلقة، وإلا رفض المحرك السطر.', 'And the function around the loop needs the word `async`, or the engine refuses the line.'), {}),
    T(B('ما اسم الكائن الذي يصنع الإشارة `signal` ويوقف العمل؟ أكمل: `const control = new ____();`', 'What is the object called that makes a `signal` and stops the work? Complete: `const control = new ____();`'), ['AbortController', 'AbortController()'], B('‏`control.signal` تُعطى للعمل، و`control.abort()` يضغطها صاحب القرار.', '`control.signal` is given to the work, and `control.abort()` is pressed by the one who decides.'), {}),
    T(B('محاولة أولى ثم ثلاث إعادات، والانتظار 500 ثم يتضاعف، بلا عشوائية. كم جزءاً من الألف ننتظر في المجموع؟', 'There is a first try and three more. The wait is 500 and doubles each time, without any chance. How many milliseconds do we wait in all?'), ['3500', '3500 ms', '3,500'], B('‏500 + 1000 + 2000، فوق زمن النداءات نفسها.', '500 + 1000 + 2000, on top of the time of the calls themselves.'), {}),
    T(B('عشرون عملاً، كل منها 100، والحد 4، ولا شيء آخر ينتظر. كم يستغرق الكل تقريباً؟', 'There are twenty jobs of 100 each, the limit is 4, and nothing else has to wait. About how long does it all take?'), ['500', '500 ms'], B('أربعة عمّال، ولكل منهم خمسة أعمال: 5 × 100.', 'Four workers with five jobs each: 5 × 100.'), {}),
    O(B('رتّب حياة طلب واحد: انتهت المهلة في المحاولة الأولى، ثم نجحت الثانية.', 'Put in order the life of one order: the time was up in the first try, and the second worked.'), [
      B('يُصنع مفتاح الطلب', 'the key of the order is made'),
      B('يُرسل الطلب أول مرة', 'the order is sent for the first time'),
      B('تنتهي المهلة بلا جواب', 'the time is up without an answer'),
      B('ننتظر قليلاً', 'we wait a little'),
      B('يُرسل مرة أخرى بالمفتاح نفسه', 'it is sent again with the same key'),
      B('تُحفظ البوليصة', 'the label is saved')
    ], B('المفتاح قبل الإرسال الأول، وإلا فلا فائدة منه.', 'The key comes before the first sending, or it is of no use.')),
    O(B('رتّب ما يحدث عند `const a = await first(); const b = await second(a);`', 'Put in order what happens at `const a = await first(); const b = await second(a);`'), [
      B('تبدأ `first`', '`first` begins'),
      B('تتوقف دالتنا، ويعمل غيرها', 'our function stops, and others work'),
      B('يصل جواب `first`', 'the answer of `first` comes'),
      B('تبدأ `second`', '`second` begins'),
      B('يُحفظ الجواب في `b`', 'the answer is kept in `b`')
    ], B('الثانية تحتاج إلى جواب الأولى، فالدور هنا صحيح.', 'The second needs the answer of the first, so one after the other is right here.')),
    O(B('رتّب من الأسرع إلى الأبطأ: عشرون عملاً متساوياً، والخدمة تسمح بأي عدد.', 'Put in order from the fastest to the slowest: twenty equal jobs, and the service allows any number.'), [
      '`Promise.all(jobs.map(run))`',
      B('عشرة عمّال', 'ten workers'),
      B('أربعة عمّال', 'four workers'),
      B('‏`for` مع `await`', 'a `for` with `await`')
    ], B('كلما قلّ ما يعمل معاً طال الوقت. والحد تضعه الخدمة وليس رغبتنا.', 'The fewer work together, the longer it takes. And the service sets the limit, and not our wish.')),
    O(B('رتّب ما يُطبع: السطر الأول يطبع `1`، ثم `setTimeout` بصفر تطبع `4`، ثم `then` على وعد جاهز تطبع `3`، والسطر الأخير يطبع `2`.', 'Put in order what is printed: the first line prints `1`, then a `setTimeout` of 0 prints `4`, then a `then` on a ready promise prints `3`, and the last line prints `2`.'), [
      '`1`',
      '`2`',
      '`3`',
      '`4`'
    ], B('السكربت يكمل، ثم الوعود الجاهزة، ثم المؤقتات.', 'The script ends, then the promises that are ready, and then the timers.')),
    Q(B('الصفحة لا تستجيب أربع ثوانٍ بعد ضغط «احسب». ما السبب الأقرب؟', 'The page does not react for four seconds after a press on “work it out”. What is the most likely reason?'), [
      B('حساب طويل يشغل الخيط', 'a long calculation keeps the thread busy'),
      B('وعد لم يصل جوابه بعد', 'a promise has not got its answer yet'),
      B('مؤقت مدته أربع ثوانٍ كاملة', 'a timer that is set to four full seconds'),
      B('خادم بطيء في الطرف الآخر', 'a slow server at the other end')
    ], B('الانتظار لا يجمّد شيئاً. العمل الطويل وحده يمنع الضغط والرسم.', 'Waiting freezes nothing. Only long work keeps presses and drawing out.')),
    Q(B('‏`setTimeout(f, 1000)` يعني أن `f` تعمل…', '`setTimeout(f, 1000)` means that `f` runs…'), [
      B('بعد ثانية أو أكثر', 'after a second or more'),
      B('بعد ثانية تماماً', 'after exactly a second'),
      B('خلال ثانية', 'within a second'),
      B('كل ثانية', 'each second')
    ], B('هو أقل انتظار. إن كان الخيط مشغولاً تأخرت أكثر.', 'It is the shortest wait. If the thread is busy, it comes later.')),
    Q(B('لماذا نفضّل `setTimeout` يعيد نفسه بعد الجواب على `setInterval` عند سؤال خادم؟', 'When you ask a server again and again, why is a `setTimeout` that starts itself after the answer better than a `setInterval`?'), [
      B('لا يبدأ سؤال قبل أن ينتهي السابق', 'no question begins before the last one is done'),
      B('‏`setInterval` تتوقف وحدها بعد أول خطأ', '`setInterval` stops by itself after the first error'),
      B('‏`setTimeout` أدق في قياس الوقت', '`setTimeout` measures the time more exactly'),
      B('‏`setInterval` لا تقبل دوال `async`', '`setInterval` does not take `async` functions')
    ], B('إن أبطأ الخادم تراكمت أسئلة `setInterval` فوقه.', 'If the server gets slow, the questions of a `setInterval` pile up on it.')),
    Q(B('سلسلة فيها `.then(order => { save(order); })` ثم `.then(() => show("saved"))`. ظهرت «saved» والحفظ فشل. لماذا؟', 'A chain has `.then(order => { save(order); })` and then `.then(() => show("saved"))`. “saved” was shown, and the save had failed. Why?'), [
      B('لم يُعَد وعد الحفظ بـ`return`', 'the promise of the save was not returned'),
      B('‏`show` تعمل دائماً قبل أي `then`', '`show` always runs before any `then`'),
      B('‏`save` لا تصلح داخل سلسلة وعود', '`save` cannot be used in a chain of promises'),
      B('تنقص `finally` في آخر السلسلة', 'a `finally` is missing at the end of the chain')
    ], B('بلا `return` لا تعرف السلسلة أن هناك ما يُنتظر، ولا أنه فشل.', 'Without `return` the chain does not know that there is something to wait for, nor that it failed.')),
    Q(B('ناديت `resolve(5)` ثم `reject(new Error())` في الوعد نفسه. ما حالته؟', 'In the same promise you called `resolve(5)` and then `reject(new Error())`. What is its state?'), [
      B('نجح بالقيمة 5', 'fulfilled with 5'),
      B('فشل بالخطأ الأخير', 'rejected with the last error'),
      B('يعود إلى الانتظار', 'it is pending again'),
      B('يرمي خطأ في الحال', 'it throws an error at once')
    ], B('الوعد يُحسم مرة واحدة، وما بعدها يُهمل بصمت.', 'A promise settles once, and what comes after is dropped in silence.')),
    Q(B('أي دالة قديمة تستحق أن تغلّفها في `new Promise`؟', 'Which old function is worth a `new Promise` around it?'), [
      B('تنادي دالتك مرة واحدة حين تنتهي', 'one that calls your function once, when it is done'),
      B('تعيد وعداً من قبل أن تلمسها أنت', 'one that returned a promise before you touched it'),
      B('تنادي دالتك مع كل ضغطة على الزر', 'one that calls your function at each press of a button'),
      B('تحسب المجموع وتعيده في الحال', 'one that works out the total and returns it at once')
    ], B('الوعد جواب واحد. ومن يعيد وعداً لا يحتاج إلى غلاف.', 'A promise is one answer. And what returns a promise needs no wrapping.')),
    Q(B('‏`const price = getPrice("house"); show(price * 2);` و`getPrice` دالة `async`. ماذا يظهر؟', '`const price = getPrice("house"); show(price * 2);`, and `getPrice` is an `async` function. What is shown?'), [
      '`NaN`',
      '`undefined`',
      B('ضعف السعر', 'twice the price'),
      B('لا شيء، ويقف السكربت', 'nothing, and the script stops')
    ], B('الوعد مضروباً في 2 ليس رقماً. تنقص `await`.', 'A promise times 2 is not a number. An `await` is missing.')),
    Q(B('طلب العميل وأوراقه وتقييمه، ثلاثة نداءات لا يعتمد أحدها على آخر. ما الصواب؟', 'The orders, the papers and the rating of a customer are three calls, and none needs another. What is right?'), [
      B('نبدأها معاً ثم ننتظرها', 'start them together and then wait'),
      B('ثلاثة أسطر `await` متتالية', 'three lines with `await`, one by one'),
      B('‏`await` داخل `forEach`', 'an `await` inside a `forEach`'),
      B('مؤقت بين كل اثنين منها', 'a timer between each two of them')
    ], B('الزمن يصير زمن أبطئها بدل مجموع الثلاثة.', 'The time is then that of the slowest, instead of the sum of the three.')),
    Q(B('بدأت وعدين، ثم كتبت `await a; await b;`. فشل `b` بينما ننتظر `a`. ما الخطر؟', 'You started two promises and then wrote `await a; await b;`. `b` fails while we wait for `a`. What is the danger?'), [
      B('خطأ لا ينتظره أحد بعد، وقد يوقف Node', 'an error that nobody waits for yet, and it may end Node'),
      B('يُعاد تشغيل `b` من البداية حين نصل إليها', '`b` is started again from the beginning when we get to it'),
      B('تأخذ `a` خطأ `b` بدل جوابها الصحيح', '`a` gets the error of `b` in place of its own right answer'),
      B('لا خطر، فالأخطاء تُحفظ دائماً إلى حينها', 'there is none, as errors are always kept until then')
    ], B('‏`Promise.all([a, b])` تسمع الاثنين من اللحظة الأولى.', '`Promise.all([a, b])` listens to both from the first moment.')),
    Q(B('أين لا يجوز أن تعمل النداءات معاً؟', 'Where must the calls not run at the same time?'), [
      B('خصم كيسين من الرصيد نفسه', 'taking two bags from the same stock'),
      B('قراءة أسعار عشرة منتجات', 'reading the prices of ten products'),
      B('تحميل صور الرف كلها', 'loading all pictures of the shelf'),
      B('سؤال ثلاث شركات عن السعر', 'asking three companies for a price')
    ], B('كل نداء يقرأ الرقم القديم ثم يكتب فوق الآخر، فيضيع خصم.', 'Each call reads the old number and then writes over the other, so one is lost.')),
    Q(B('تفشل إحدى القوائم الست، والمدير يريد رؤية البقية. ماذا تستعمل؟', 'One of six lists fails, and the manager wants to see the others. What do you use?'), [
      '`Promise.allSettled`',
      '`Promise.all`',
      B('‏`Promise.race` مع مؤقت', '`Promise.race` with a timer'),
      '`Promise.any`'
    ], B('تعيد حالة كل واحدة، فتعرض الخمس وتكتب «غير متاح» مكان السادسة.', 'It returns the state of each, so you show five and write “not available” in place of the sixth.')),
    Q(B('في `Promise.race` بين النداء ومؤقت فاز المؤقت. ماذا عن النداء؟', 'In a `Promise.race` between a call and a timer, the timer won. What about the call?'), [
      B('ما زال يعمل هناك', 'it is still going on over there'),
      B('أُلغي مع المؤقت', 'it was cancelled with the timer'),
      B('سيُعاد تلقائياً', 'it will be tried again by itself'),
      B('لم يبدأ أصلاً', 'it had never begun')
    ], B('‏`race` تختار جواباً ولا توقف أحداً. الإلغاء يحتاج إلى إشارة.', 'A `race` chooses an answer and stops nobody. To cancel you need a signal.')),
    Q(B('مجموعات من أربعة مع `Promise.all`، وفي كل مجموعة عمل بطيء. ما العيب؟', 'You work in groups of four with `Promise.all`, and each group has one slow job. What is the drawback?'), [
      B('ثلاثة أماكن فارغة تنتظر البطيء', 'three free places wait for the slow one'),
      B('أكثر من أربعة يعملون معاً', 'more than four work at the same time'),
      B('العمل البطيء يُلغى في النهاية', 'the slow job is cancelled in the end'),
      B('ترتيب الأجوبة يضيع كل مرة', 'the order of the answers is lost each time')
    ], B('العمّال لا ينتظرون بعضهم: من فرغ أخذ التالي.', 'Workers do not wait for each other: the one that is free takes the next.')),
    Q(B('ثلاث شركات، وكل منها تسمح بأربعة معاً. أي تصميم أسرع ولا يخالف أحداً؟', 'Three companies each allow four at once. Which design is fastest and breaks no rule?'), [
      B('أربعة عمّال لكل شركة', 'four workers for each company'),
      B('أربعة عمّال للجميع', 'four workers for all of them'),
      B('اثنا عشر عاملاً للجميع', 'twelve workers for all of them'),
      B('شركة بعد أخرى بأربعة', 'one company after another, with four')
    ], B('اثنا عشر للجميع قد يجتمعون كلهم عند شركة واحدة.', 'Twelve for all of them may all come to one company at the same time.')),
    Q(B('لماذا تأخذ `pool` قائمة أعمال لم تبدأ، وليس قائمة وعود؟', 'Why does a `pool` take a list of jobs that have not begun, and not a list of promises?'), [
      B('الوعد يعني أن العمل بدأ', 'a promise means that the job has begun'),
      B('الوعود لا توضع في مصفوفة', 'promises cannot be put into an array'),
      B('الوعد يُقرأ مرة واحدة فقط', 'a promise can be read only once'),
      B('الوعود تأخذ ذاكرة كبيرة', 'promises take a lot of memory')
    ], B('لا يمكن أن تحدّ ما بدأ كله قبل أن يصل إليك.', 'You cannot limit what had all begun before it came to you.')),
    Q(B('بعد المهلة أعدت الطلب بمفتاح جديد. ما الذي قد يحدث؟', 'After the time was up you sent the order again with a new key. What may happen?'), [
      B('بوليصتان لطرد واحد', 'two labels for one parcel'),
      B('ترفض الشركة المفتاح', 'the company refuses the key'),
      B('تُلغى البوليصة الأولى', 'the first label is cancelled'),
      B('لا شيء، فالمفتاح للعرض', 'nothing, as the key is only for show')
    ], B('ربما صُنعت الأولى وضاع الرد. المفتاح نفسه هو ما يقول إنهما طلب واحد.', 'The first may have been made, and the answer got lost. The same key is what says that they are one request.')),
    Q(B('انقطعت الشبكة عن ألف جهاز، ثم عادت. ما الذي تمنعه العشوائية في الانتظار؟', 'A thousand devices lost the network, and it came back. What does a little chance in the wait prevent?'), [
      B('أن تسأل كلها في اللحظة نفسها', 'that they all ask at the same moment'),
      B('أن يضيع مفتاح أحد الطلبات', 'that the key of an order gets lost'),
      B('أن تطول مدة الانتظار كثيراً', 'that the wait becomes very long'),
      B('أن يُحظر جهاز كتب كلمة خاطئة', 'that a device with a wrong password is blocked')
    ], B('الخادم الذي عاد للتو يسقط من جديد تحت ألف سؤال معاً.', 'A server that has just come back falls again under a thousand questions at once.')),
    Q(B('أي خطأ لا تنفع معه الإعادة؟', 'With which error is it of no use to try again?'), [
      B('رقم الجوال ناقص', 'the mobile number is short'),
      B('الخادم مشغول', 'the server is busy'),
      B('انتهت المهلة', 'the time was up'),
      B('انقطعت الشبكة', 'the network was down for a bit')
    ], B('السؤال نفسه يأخذ الجواب نفسه. يجب أن يصلحه إنسان.', 'The same question gets the same answer. A person has to correct it.')),
    Q(B('تكتب في البحث بسرعة، والأجوبة تصل بترتيب مختلف. ما أبسط حماية؟', 'You type fast into a search, and the answers come in a different order. What is the simplest protection?'), [
      B('نتجاهل جواباً لم يعد الأحدث', 'drop an answer that is no longer the newest'),
      B('ننتظر ثانية بعد كل جواب يصل', 'wait a second after each answer that comes'),
      B('نمنع الكتابة حتى يصل الجواب', 'allow no typing until the answer is there'),
      B('نرتّب الأجوبة حسب طولها', 'sort the answers by their length')
    ], B('رقم يزيد مع كل سؤال، ويُقارن حين يصل الجواب.', 'A number goes up with each question, and is compared when the answer comes.')),
    Q(B('حفظت وعد قائمة الأسعار لتُسأل مرة واحدة. ماذا تفعل إن فشل؟', 'You keep the promise of the price list, so that it is asked for once. What do you do if it fails?'), [
      B('أنساه ليُسأل من جديد', 'forget it, so that it is asked again'),
      B('أحفظ الخطأ بدل الجواب', 'keep the error in place of the answer'),
      B('أعيد الصفحة من البداية', 'load the whole page again'),
      B('أتركه، فسيصلح وحده', 'leave it, as it repairs itself')
    ], B('وعد فاشل محفوظ يعطي الخطأ نفسه لكل من يسأل بعده.', 'A failed promise that is kept gives the same error to all who ask later.')),
    Q(B('برنامجك انتهى عمله لكن Node لا يخرج إلا بعد خمس ثوانٍ. ما السبب الأقرب؟', 'Your program has done its work, but Node ends only five seconds later. What is the most likely reason?'), [
      B('مؤقت المهلة لم يُلغَ', 'the timer of the time limit was not cleared'),
      B('الذاكرة تُنظّف قبل الخروج', 'the memory is cleaned before the end'),
      B('وعد نجح ولم يقرأه أحد', 'a promise worked and nobody read it'),
      B('‏`console.log` بطيئة هنا', '`console.log` is slow here')
    ], B('‏Node تبقى ما دام هناك مؤقت ينتظر. فنلغيه في `finally`.', 'Node stays as long as a timer is waiting. So we clear it in a `finally`.')),
    Q(B('لماذا نحفظ الملف بعد كل بوليصة وليس في آخر العمل؟', 'Why do we save the file after each label, and not at the end of the work?'), [
      B('قد يتوقف البرنامج في المنتصف', 'the program may stop in the middle'),
      B('الملف الصغير أسرع في القراءة', 'a small file is faster to read'),
      B('الشركة تطلب رؤية الملف', 'the company asks to see the file'),
      B('‏`writeFile` تقبل سطراً واحداً', '`writeFile` takes only one line')
    ], B('بعد انقطاع الكهرباء نعرف ما صُنع، ونكمل الباقي فقط.', 'After a power cut we know what was made, and go on with just the rest.')),
    Q(B('لماذا يكتب `main.mjs` ملفاً جديداً ثم يغيّر اسمه، بدل الكتابة فوق القديم؟', 'Why does `main.mjs` write a new file and then change its name, and not write over the old one?'), [
      B('التوقف أثناء الكتابة يترك نصف ملف', 'a stop during the writing leaves half a file'),
      B('تغيير الاسم يضغط محتوى الملف', 'changing the name makes the file smaller'),
      B('لا يُكتب فوق ملف موجود في Node', 'Node cannot write over a file that exists'),
      B('ليبقى الملف القديم نسخة احتياطية', 'so that the old file stays as a backup')
    ], B('نصف ملف JSON لا يُقرأ، فتضيع كل البوالص. والاسم يتغير دفعة واحدة.', 'Half a JSON file cannot be read, and all labels are lost. The name changes in one step.')),
    Q(B('رد ضائع، ثم جاء «مشغول» حتى انتهت المحاولات. ماذا تقول لسارة؟', 'One answer got lost, and then “busy” came until the tries were used up. What do you tell Sara?'), [
      B('لا نعرف، ويجب سؤال الشركة', 'we do not know, so ask the company'),
      B('لم تُصنع، فلتُطلب من شركة أخرى', 'it was not made, so use another company'),
      B('صُنعت، والبوليصة جاهزة للطباعة', 'it was made, so print the label'),
      B('الشركة مشغولة، ولا شيء غير ذلك', 'the company is busy, and that is all')
    ], B('«مشغول» تصف المحاولات الأخيرة، ولا تقول شيئاً عن الأولى.', '“Busy” tells about the last tries, and says nothing about the first.')),
    Q(B('وصلت إشارة التوقف وأربعة طلبات مفتوحة. لماذا نتركها تكتمل؟', 'The signal to stop comes while four requests are open. Why do we let them finish?'), [
      B('لنعرف ما صُنع ونحفظه', 'to learn what was made, and keep it'),
      B('الإشارة لا تصل إلا بعد دقيقة', 'the signal arrives only after a minute'),
      B('الوعد لا ينتهي إلا بالنجاح', 'a promise ends only when it works'),
      B('لتكتمل الأربعون كلها', 'so that all forty get done')
    ], B('لو خرجنا في الحال لضاعت أجوبة بوالص دُفع ثمنها.', 'If we left at once, we would lose the answers of labels that were paid.')),
    Q(B('أين تضع المهلة إن كان النداء يحتاج إلى دخول قبله؟', 'Where do you put the time limit if a call needs a login before it?'), [
      B('على الدخول وعلى النداء', 'on the login and on the call'),
      B('على النداء وحده', 'on the call alone'),
      B('على الدخول وحده', 'on the login alone'),
      B('على أول نداء في اليوم', 'on the first call of the day')
    ], B('كل `await` على الشبكة قد لا ينتهي. والدخول الصامت يوقف كل ما بعده.', 'Each `await` on the network may never end. And a silent login stops all that comes after it.')),
    Q(B('رأيت `new Promise(async (resolve, reject) => { … await … })` في كود قديم. ما مشكلته؟', 'In old code you see `new Promise(async (resolve, reject) => { … await … })`. What is wrong with it?'), [
      B('خطأ في الداخل لا يصل إلى `reject`', 'an error inside does not get to `reject`'),
      B('‏`await` لا تعمل داخل الأقواس', '`await` does not work inside the brackets'),
      B('‏`resolve` تُنادى مرتين دائماً', '`resolve` is always called twice'),
      B('يبدأ العمل متأخراً ثانية كاملة', 'the work begins a full second late')
    ], B('فيبقى الوعد معلقاً إلى الأبد. الدالة `async` تعيد وعداً، فلا حاجة إلى الغلاف.', 'So the promise is pending for ever. An `async` function returns a promise, so there is no need for the wrapping.'))
  ]
};
