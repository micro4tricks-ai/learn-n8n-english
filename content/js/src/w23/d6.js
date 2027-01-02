// JavaScript week 23, day 6 — review, the project (the night visit to the supplier: prices, invoices and orders, with one sign-in, evidence, and nothing sent twice) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 with Playwright 1.64.0, in its own Chromium and in Edge: the solution gets 26 of 26, a folder with only the given files does not start, and each of 66 single mistakes put in on purpose gets less than 26. It ran against portal.mjs, and not against a real website.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع: زيارة الليل', 'Review, and a project: the night visit'),
  goal: B('تبني برنامجاً يزور موقع المورّد كل ليلة: يدخل مرة واحدة، ويقرأ الأسعار ويشك فيها، وينزّل الفواتير الجديدة، ويرسل كل طلب مرة، ويترك صورة حين يفشل وتقريراً في كل حال.',
        'You build a program that visits the website of the supplier each night: it signs in once, reads the prices and doubts them, downloads the new invoices, sends each order once, leaves a picture when it fails, and a report in any case.'),
  review: [
    B('المتصفح آخر حل، لا أوله: API، ثم ملف يرسلونه، ثم `fetch`، ثم متصفح. واقرأ الشروط قبل أول زيارة.', 'A browser is the last way, and not the first: an API, then a file that they send, then `fetch`, and then a browser. And read the terms before the first visit.'),
    B('صف العنصر كما يراه إنسان: دوره واسمه. واحد بالضبط، وإلا فخطأ. ولا تنتظر وقتاً، بل شيئاً يظهر.', 'Describe an element the way a person sees it: its role and its name. Exactly one, or an error. And do not wait for a time, but for something to appear.'),
    B('اسمع ما تسببه الضغطة قبل الضغطة: الصندوق، والتنزيل، والجواب. وبلا جواب منك يُلغى الصندوق وحده.', 'Listen for what a click causes before the click: the dialog, the download, the answer. Without an answer from you, the dialog is cancelled by itself.'),
    B('ادخل مرة واحفظ المفتاح، وهو سر ككلمة السر. والدخول المرفوض لا يُعاد أبداً.', 'Sign in once and keep the key, which is as secret as a password. And a sign-in that was refused is never repeated.'),
    B('اقرأ، ثم شك، ثم احفظ، ثم اكتب. وكل طلب له مرجع تبحث عنه قبل أن ترسل وبعد أن ترسل.', 'Read, then doubt, then keep, then write. And each order has a reference that you look for before you send and after you sent.'),
    B('أعد الزيارة كلها في سياق نظيف. والصفحة في ملف، والقرار في ملف. وكل فشل يترك صورة وعنواناً.', 'Repeat the whole visit in a clean context. The page is in one file, and the decisions in another. And each failure leaves a picture and an address.')
  ],
  project: B('**مشروع الأسبوع: زيارة الليل.** كل صباح تدخل سارة موقع المورّد Tihama Beans: تقرأ 22 سعراً وتقارنها بورقة أمس، وتنزّل الفواتير الجديدة، وتكتب طلبات اليوم. ساعة كاملة، وفيها خطأ كل أسبوع. ستكتب برنامجاً يفعل ذلك في الثالثة فجراً، ويترك لها تقريراً.\n\n```text\nnight-visit/\n  portal.mjs     from day 1: the website of the supplier, on your computer\n  open.mjs       from day 1: for your own tries\n  check.mjs      given: the checker, 26 nights\n  tihama.mjs     <- yours: the only file that knows the page\n  night.mjs      <- yours: when, in which order, what is believable\n```\n\nيحتاج المجلد إلى Playwright كما ثبّتّها في اليوم الأول.\n\n**دالة واحدة يناديها الفاحص، في `night.mjs`:**\n\n```js\nexport async function night({ browser, url, email, password, key, folder,\n  orders = [], now = new Date(), waits = [60_000, 300_000], timeout = 30_000 })\n```\n\n‏`key` مسار ملف الدخول المحفوظ. و`folder` مجلد النتائج. و`waits` الانتظار بين المحاولات: اثنان يعنيان ثلاث محاولات. والمتصفح يأتيك مفتوحاً، فلا تغلقه.\n\n**والتقرير:** الدالة تعيده دائماً، ولا ترمي خطأ.\n\n```js\n{ ok: true, tries: 1, prices: 22, changes: ["House blend: 66 -> 68", "new: Haraz", "gone: Java"],\n  invoices: ["INV-880"], orders: { "MK-PO-7": "T-501", "MK-PO-8": "refused: sold out" } }\n{ ok: false, tries: 3, why: "…", look: "path of the last picture" }\n```\n\n**قواعد الضيف:**\n\n1. من 01:00 إلى ما قبل 05:00 بتوقيت الرياض، حسب `now`. في غيرها: ‏`tries: 0`، و`why` يبدأ بـ`hours`، ولا طلب واحد إلى الموقع.\n2. صفحة واحدة، بلا صور ولا خطوط. والزيارة بلا طلبات شراء تكفيها 14 طلباً إلى الخادم.\n3. شريط الكعكات قد يظهر في أي صفحة: ‏`Only necessary`.\n\n**قواعد الدخول:**\n\n4. المفتاح يُحفظ في `key` ويُستعمل في الليلة التالية. ادخل بكلمة السر حين لا يعمل المفتاح فقط.\n5. كلمة سر مرفوضة، أو رمز من الهاتف: توقف من أول مرة، والسبب في `why`.\n\n**قواعد القراءة:**\n\n6. ‏`folder/prices.json`: قائمة `{ item, price, stock }`. السعر رقم، ولو كان `1,140.00 SAR`، و`stock` إما `true` وإما `false`. من كل الصفحات، وبالتصميمين.\n7. **لا تصدّق بسهولة.** قارن بالملف السابق: أقل من 80% من الأصناف، أو سعر تغيّر أكثر من 30%، أو سعر ليس أكبر من صفر. عندها توقف بلا إعادة، واسم الصنف في `why`، ولا تكتب شيئاً، ولا ترسل شيئاً.\n8. ‏`folder/invoices/INV-880.csv`: كل فاتورة مرة، كما جاءت.\n\n**قواعد الطلبات:** كل طلب `{ reference, item, pieces, day }`.\n\n9. بعد القراءة والحفظ. وابحث عن المرجع في صفحة الطلبات **قبل** الإرسال و**بعده**: موجود يعني رقمه، بلا إرسال جديد.\n10. ما يرفضه الموقع: ‏`refused: ` ثم السبب. ‏`sold out`، أو `no such item`، أو كلام الموقع نفسه. والطلب التالي يكمل.\n\n**قواعد الفشل:**\n\n11. صفحة `Notice` تعني أن الموقع مغلق: محاولة واحدة، ونصها في `why`. وما قد يصلح وحده (503، أو خروج في المنتصف، أو مهلة) يُعاد كله في سياق نظيف.\n12. كل محاولة فاشلة تترك في `folder/evidence` صورة `.png`، ونصاً `.txt` فيه عنوان الصفحة والخطأ.\n13. محاولة حفظت الأسعار ثم فشلت: لا يضيع خبر التغيير من التقرير الأخير.\n14. كل سياق يُغلق، مهما حدث. ولا كلمة سر في أي ملف.\n\n**طريقة العمل:**\n\n1. شغّل `node portal.mjs` وتجول في الموقع بيدك عشر دقائق. اكتب ما تراه: أي أسماء، وأي رسائل.\n2. اكتب `tihama.mjs` دالة بعد دالة، وجرّب كل واحدة بـ`visit` من `open.mjs`، و`SHOW=1`.\n3. ثم `night.mjs`: القراءة أولاً، ثم الشك، ثم الفواتير، ثم الطلبات، ثم الإعادة.\n4. ‏`node check.mjs` بعد كل خطوة. و`node check.mjs invoice` يشغّل ما فيه هذه الكلمة فقط.\n\nالمجموع `26 of 26`، في نحو دقيقة.',
        '**The project of the week: the night visit.** Each morning Sara opens the website of the supplier Tihama Beans: she reads 22 prices and compares them with the sheet of yesterday, downloads the new invoices, and writes the orders of the day. It takes a whole hour, and there is a mistake in it each week. You will write a program that does it at three in the night, and leaves her a report.\n\n```text\nnight-visit/\n  portal.mjs     from day 1: the website of the supplier, on your computer\n  open.mjs       from day 1: for your own tries\n  check.mjs      given: the checker, 26 nights\n  tihama.mjs     <- yours: the only file that knows the page\n  night.mjs      <- yours: when, in which order, what is believable\n```\n\nThe folder needs Playwright, the way you installed it on day one.\n\n**The checker calls one function, in `night.mjs`:**\n\n```js\nexport async function night({ browser, url, email, password, key, folder,\n  orders = [], now = new Date(), waits = [60_000, 300_000], timeout = 30_000 })\n```\n\n`key` is the path of the file with the kept sign-in. `folder` is the folder for the results. `waits` are the pauses between the tries: two of them mean three tries. The browser comes to you open, so do not close it.\n\n**And the report:** the function always returns it, and never throws.\n\n```js\n{ ok: true, tries: 1, prices: 22, changes: ["House blend: 66 -> 68", "new: Haraz", "gone: Java"],\n  invoices: ["INV-880"], orders: { "MK-PO-7": "T-501", "MK-PO-8": "refused: sold out" } }\n{ ok: false, tries: 3, why: "…", look: "path of the last picture" }\n```\n\n**Rules for a guest:**\n\n1. From 01:00 until just before 05:00 in Riyadh, by `now`. Otherwise: `tries: 0`, a `why` that begins with `hours`, and not a single request to the website.\n2. One page, without pictures and fonts. And for a visit without orders, 14 requests to the server are enough.\n3. The cookie banner may come up on any page: `Only necessary`.\n\n**Rules for signing in:**\n\n4. The key is kept in `key`, and used in the next night. Sign in with the password only when the key does not work.\n5. A password that was refused, or a code from the phone: stop the first time, with the reason in `why`.\n\n**Rules for reading:**\n\n6. `folder/prices.json`: a list of `{ item, price, stock }`. The price is a number, even for `1,140.00 SAR`, and `stock` is `true` or `false`. From all pages, and with both designs.\n7. **Do not believe easily.** Compare with the last file: fewer than 80% of the items, a price that changed by more than 30%, or a price that is not above zero. Then stop without another try, with the name of the item in `why`, write nothing, and send nothing.\n8. `folder/invoices/INV-880.csv`: each invoice once, as it came.\n\n**Rules for orders:** each order is `{ reference, item, pieces, day }`.\n\n9. After reading and keeping. And look for the reference on the page with the orders **before** you send and **after** it: if it is there, you have its number, and do not send again.\n10. What the website refuses: `refused: ` and then the reason. `sold out`, `no such item`, or the words of the website. And the next order goes on.\n\n**Rules for failing:**\n\n11. A page `Notice` means that the website is closed: one try, with its text in `why`. And what may heal by itself (a 503, being signed out in the middle, a time limit) is done again as a whole, in a clean context.\n12. Each try that failed leaves a picture `.png` in `folder/evidence`, and a text `.txt` with the address of the page and the error.\n13. If a try kept the prices and failed after that, the news of the change is not missing in the last report.\n14. Each context is closed, whatever happens. And there is no password in any file.\n\n**How to work:**\n\n1. Run `node portal.mjs` and walk around the website by hand for ten minutes. Write down what you see: which names, and which messages.\n2. Write `tihama.mjs` one function after the other, and try each one with `visit` from `open.mjs`, and `SHOW=1`.\n3. Then `night.mjs`: first the reading, then the doubts, then the invoices, then the orders, and then the tries.\n4. Run `node check.mjs` after each step. And `node check.mjs invoice` runs only those with this word.\n\nThe full score is `26 of 26`, in about a minute.'),
  data: `// ----- check.mjs (given) -----
// node check.mjs: twenty-six nights with your night.mjs. Each one has a portal of its own on this computer, and a clean folder. Takes about a minute
//   node check.mjs banner        only the checks with this word          CHANNEL=msedge node check.mjs     with the Edge that you have
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { chromium } from "playwright";
import { INVOICES, startPortal } from "./portal.mjs";
const { night } = await import("./night.mjs").catch(error => { console.log("✗ night.mjs:", error.message); process.exit(1); });

const EMAIL = "buyer@mokha.test", PASSWORD = "coffee-4711", NIGHT = new Date("2027-01-04T03:00:00+03:00");
const LIST = [["House blend", 68, 20], ["Decaf", 75, 26], ["Guji", 96, 0], ["Khawlani", 1140, 71], ["Filter paper", 9.25, 80], ["Huila", 71, 38], ["Java", 78, 62], ["Santos", 62, 53], ["Haraz", 155, 74], ["Harari", 88, 35], ["Drip bags", 31, 83]].map(([item, price, stock]) => ({ item, price, stock }));
const order = (reference, more = {}) => ({ reference, item: "Decaf", pieces: 12, day: "2027-01-10", ...more });
const same = (got, want, what) => (isDeepStrictEqual(got, want) ? "" : \`\${what} should be \${JSON.stringify(want)}, and is \${JSON.stringify(got)}\`);
const has = (text, part, what) => (String(text).toLowerCase().includes(part.toLowerCase()) ? "" : \`\${what} should have “\${part}” in it: \${JSON.stringify(text)}\`);
const all = (...notes) => notes.flat().filter(Boolean)[0] ?? "";
const files = folder => (existsSync(folder) ? readdirSync(folder, { recursive: true }).map(name => join(folder, name)).filter(path => statSync(path).isFile()) : []);
const good = report => (report?.ok === true ? "" : \`the night should be ok, and says: \${JSON.stringify(report)}\`);
const bad = (report, tries, part) => all(report?.ok === false ? "" : \`ok should be false: \${JSON.stringify(report)}\`, same(report.tries, tries, "tries"), part && has(report.why, part, "why"));

const browser = await chromium.launch({ channel: process.env.CHANNEL || undefined }), results = [], wanted = process.argv[2] ?? "";
// a portal, a folder, and night() with everything filled in
async function room(settings = {}) {
  let closed = false;
  const portal = await startPortal({ slow: 20, prices: structuredClone(LIST), ...settings }), home = mkdtempSync(join(tmpdir(), "night-")), folder = join(home, "data"), key = join(home, "key.json");
  return {
    portal, folder, key,
    night: (more = {}) => night({ browser, url: portal.url, email: EMAIL, password: PASSWORD, key, folder, orders: [], now: NIGHT, waits: [20, 20], timeout: 3_000, ...more }),
    prices: () => JSON.parse(readFileSync(join(folder, "prices.json"), "utf8")),
    asked: (method, path) => portal.seen.filter(one => one.method === method && one.path.startsWith(path)).length,
    async when(path, work) { while (!closed && !portal.seen.some(one => one.path.startsWith(path))) await new Promise(ready => setTimeout(ready, 3)); if (!closed) work(); },
    async close() { closed = true; await portal.close(); rmSync(home, { recursive: true, force: true, maxRetries: 5 }); },
  };
}
async function check(title, settings, test) {
  if (!title.includes(wanted)) return;
  const here = await room(settings); let why, timer;
  const late = new Promise((_, no) => { timer = setTimeout(no, 60_000, new Error("it did not end within a minute")); });
  try { why = await Promise.race([test(here), late]); } catch (error) { why = String(error?.message ?? error).split("\\n")[0]; }
  clearTimeout(timer);
  for (const left of browser.contexts()) { why ||= "a context was left open"; await left.close(); }
  await here.close();
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

await check("the files: only tihama.mjs knows the page", {}, () => {
  const mine = ["night.mjs"], text = {};                                // and what it imports from this folder
  for (const name of mine) {
    text[name] = readFileSync(name, "utf8").replace(/^\\s*\\/\\/.*$/gm, "");
    for (const [, next] of text[name].matchAll(/from "\\.\\/([\\w-]+\\.mjs)"/g)) if (!mine.includes(next)) mine.push(next);
  }
  return all(!text["tihama.mjs"] && "night.mjs does not import tihama.mjs",
    mine.map(name => name !== "tihama.mjs" && /\\.(getBy\\w+|locator|click|fill|selectOption)\\(/.test(text[name]) && \`\${name} touches the page: that belongs into tihama.mjs\`),
    mine.map(name => /waitForTimeout|force: *true|coffee-4711|buyer@|127\\.0\\.0\\.1/.exec(text[name])).filter(Boolean).map(found => \`“\${found[0]}” is in your code\`));
});

// reading
await check("the first night: all prices, as numbers", {}, async ({ night, prices }) => {
  const report = await night();
  return all(good(report), same(report.tries, 1, "tries"), same(report.prices, 11, "prices"), same(report.changes, [], "changes"), same(prices(), LIST.map(({ item, price, stock }) => ({ item, price, stock: stock > 0 })), "prices.json"));
});
await check("22 prices on three pages, and a slow website", { prices: undefined, slow: 900 }, async ({ night, prices }) => {
  const report = await night();
  return all(good(report), same(report.tries, 1, "tries"), same(new Set(prices().map(row => row.item)).size, 22, "the number of different items"));
});
await check("the new design: the same numbers", { look: 2, slow: 300 }, async ({ night, prices }) => all(good(await night()), same(prices().map(row => row.price), LIST.map(row => row.price), "the prices")));
await check("the invoices are kept as they came, each one once", {}, async ({ night, folder, asked }) => {
  const first = await night(), second = await night(), text = readFileSync(join(folder, "invoices", "INV-874.csv"), "utf8");
  return all(good(first), good(second), same([...first.invoices].sort(), INVOICES.map(one => one.id).sort(), "the invoices of the first night"), same(second.invoices, [], "the invoices of the second night"), same(text, "item,pieces,price\\nYirgacheffe,12,84\\nFilter paper,40,9.25\\n", "INV-874.csv"), same(asked("POST", "/invoices/"), 3, "the number of downloads"));
});
await check("two nights, one sign-in", {}, async ({ night, asked }) => all(good(await night()), good(await night()), same(asked("POST", "/login"), 1, "the number of sign-ins")));
await check("the morning knows what changed", {}, async ({ night, portal }) => {
  await night(); portal.list[0].price = 70; portal.list.splice(1, 1); portal.list.push({ item: "Sidamo", price: 79.5, stock: 5 });
  return same([...(await night()).changes].sort(), ["House blend: 68 -> 70", "gone: Decaf", "new: Sidamo"], "changes");
});

// strange nights
await check("closed: one try, and the notice is the reason", {}, async ({ night, portal, prices }) => {
  await night(); portal.set.closed = "We are closed until 06:00.";
  return all(bad(await night(), 1, "closed until 06:00"), same(prices().length, 11, "what is left in prices.json"));
});
await check("a price that jumped: nothing is written, nothing is ordered", {}, async ({ night, portal, prices }) => {
  await night(); portal.list[1].price = 7.5;
  return all(bad(await night({ orders: [order("MK-PO-1")] }), 1, "Decaf"), same(prices()[1].price, 75, "the price in prices.json"), same(portal.orders.length, 0, "the number of orders"));
});
await check("30% is believable, and 31% is not", {}, async ({ night, portal }) => {
  await night(); portal.list[1].price = 97.5; const first = await night(); portal.list[1].price = 128;
  return all(good(first), bad(await night(), 1, "Decaf"));
});
await check("three items instead of eleven: nothing is written", {}, async ({ night, portal, prices }) => {
  await night(); portal.list.splice(3);
  return all(bad(await night(), 1), same(prices().length, 11, "what is left in prices.json"));
});
await check("a price of zero, on the very first night", {}, async ({ night, portal, folder }) => { portal.list[4].price = 0; return all(bad(await night(), 1, "Filter paper"), existsSync(join(folder, "prices.json")) && "prices.json was written"); });

// another try, and no other try
await check("busy once: the second try works", { fail: 1 }, async ({ night, asked }) => { const report = await night(); return all(good(report), same(report.tries, 2, "tries"), same(asked("POST", "/login"), 1, "the number of sign-ins")); });
await check("busy all night: three tries, and a picture for the morning", { fail: 99 }, async ({ night, folder }) => {
  const report = await night(), found = files(join(folder, "evidence"));
  return all(bad(report, 3), !/not available|503/.test(report.why) && \`why does not say what the website said: \${report.why}\`, found.filter(path => path.endsWith(".png")).length !== 3 && "three pictures should be in the folder evidence", !existsSync(String(report.look)) && "look should be the path of the last picture", !found.some(path => path.endsWith(".txt") && /^\\S*http:/m.test(readFileSync(path, "utf8"))) && "a text with the address of the page is missing");
});
await check("signed out in the middle: signs in again, and forgets no news", {}, async ({ night, portal, when }) => {
  await night(); portal.list[0].price = 70; portal.seen.length = 0; when("/orders", () => portal.signOutAll());
  const report = await night({ orders: [order("MK-PO-1"), order("MK-PO-2")] });
  return all(good(report), same(report.tries, 2, "tries"), same(report.changes, ["House blend: 68 -> 70"], "changes"), same(portal.orders.map(one => one.reference), ["MK-PO-1", "MK-PO-2"], "the orders"));
});
await check("a wrong password is tried once", {}, async ({ night, asked }) => all(bad(await night({ password: "coffee-4712" }), 1, "password is wrong"), same(asked("POST", "/login"), 1, "the number of sign-ins")));
await check("a code from the phone: a person is needed", { code: "246810" }, async ({ night, asked }) => all(bad(await night(), 1, "code"), same(asked("POST", "/login"), 1, "the number of sign-ins"), same(asked("POST", "/code"), 0, "the number of codes sent")));

// orders
await check("an order arrives as it is", {}, async ({ night, portal }) => {
  const report = await night({ orders: [order("MK-PO-7", { item: "Huila", pieces: 9 })] }), [{ item, pieces, day, reference, gate } = {}] = portal.orders;
  return all(good(report), same({ item, pieces, day, reference, gate }, { item: "Huila", pieces: 9, day: "2027-01-10", reference: "MK-PO-7", gate: false }, "the order"), same(report.orders, { "MK-PO-7": "T-501" }, "orders in the report"));
});
await check("the same order on the second night: not sent again", {}, async ({ night, portal }) => {
  const orders = [order("MK-PO-7")]; await night({ orders });
  return all(same((await night({ orders })).orders, { "MK-PO-7": "T-501" }, "orders in the report"), same(portal.orders.length, 1, "the number of orders"));
});
await check("the answer is lost: the order is there once", { lose: 1 }, async ({ night, portal }) => {
  const report = await night({ orders: [order("MK-PO-7")] });
  return all(good(report), same(report.orders, { "MK-PO-7": "T-501" }, "orders in the report"), same(portal.orders.length, 1, "the number of orders"));
});
await check("a refused order does not stop the next one", {}, async ({ night, portal }) => {
  const { ok, orders = {}, why } = await night({ orders: [order("MK-PO-1", { item: "Guji" }), order("MK-PO-2", { pieces: 500 }), order("MK-PO-3", { item: "Gold" }), order("MK-PO-4")] });
  return all(!ok && \`the night should be ok: \${why}\`, has(orders["MK-PO-1"], "refused: sold out", "MK-PO-1"), has(orders["MK-PO-2"], "refused: only 26 left", "MK-PO-2"), has(orders["MK-PO-3"], "refused: no such item", "MK-PO-3"), same(orders["MK-PO-4"], "T-501", "MK-PO-4"), same(portal.orders.length, 1, "the number of orders"));
});

// a good guest
await check("a cookie banner lies over everything", { banner: true }, async ({ night, portal }) => { const report = await night({ orders: [order("MK-PO-7")] }); return all(good(report), same(report.tries, 1, "tries"), same(portal.orders.length, 1, "the number of orders")); });
await check("no pictures, and few requests", { crowd: true }, async ({ night, portal, asked }) => { const report = await night(); return all(good(report), same(asked("GET", "/ad/"), 0, "the number of pictures"), portal.seen.length > 14 && \`\${portal.seen.length} requests, and 14 are enough\`); });
await check("only between 01:00 and 05:00 in Riyadh", {}, async ({ night, portal }) => {
  const at = time => night({ now: new Date(\`2027-01-04T\${time}:00+03:00\`) }), early = await at("00:59"), late = await at("05:00"), asked = portal.seen.length;
  return all(bad(early, 0, "hours"), bad(late, 0, "hours"), same(asked, 0, "the number of requests"), good(await at("01:00")), good(await at("04:59")));
});
await check("the password is in no file", { fail: 1 }, async ({ night, folder, key }) => { await night(); return all(!existsSync(key) && "the key was not kept", files(folder).length < 4 && "files are missing", [key, ...files(folder)].map(path => readFileSync(path).includes(PASSWORD) && \`the password is in \${path}\`)); });
await check("everything is closed, also after a failure", { closed: "No." }, async ({ night }) => { await night(); return browser.contexts().length ? \`\${browser.contexts().length} contexts are still open\` : ""; });

await browser.close();
console.log(\`\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `26 of 26`، مرتين متتاليتين.', '`node check.mjs` says `26 of 26`, two times in a row.'),
    B('لا `getByRole` ولا `locator` في `night.mjs`، ولا قرار من قرارات المتجر في `tihama.mjs`.', 'There is no `getByRole` and no `locator` in `night.mjs`, and no decision of the shop in `tihama.mjs`.'),
    B('تشير إلى السطرين اللذين يمنعان أن يصل طلب مرتين، وتشرح لماذا لا يكفي واحد.', 'You can point to the two lines that stop an order from arriving twice, and explain why one is not enough.'),
    B('شغّلت ليلة كاملة بـ`look: 2` و`banner: true` والنافذة ظاهرة، ورأيت كل خطوة بعينك.', 'You ran a whole night with `look: 2`, `banner: true` and the window shown, and saw each step with your own eyes.'),
    B('فتحت صورة من `evidence`، وعرفت منها السبب بلا أن تقرأ الخطأ.', 'You opened a picture from `evidence`, and knew the reason from it without reading the error.'),
    B('غيّرت اسم عمود في `portal.mjs` بيدك، وقال التقرير أي عمود غاب، بلا إعادة.', 'You changed the name of a column in `portal.mjs` by hand, and the report said which one is missing, without another try.'),
    B('كتبت ورقة لهدى: بأي حساب يعمل، ومتى، وأين الدليل، وكيف يوقفه إنسان.', 'You wrote a page for Huda: which account it uses, when it runs, where the evidence is, and how a person stops it.')
  ],
  solution: B('ملفان: `tihama.mjs` يعرف الأزرار ولا يعرف المتجر، و`night.mjs` يعرف المتجر ولا يعرف زراً واحداً.\n\n**سبعة قرارات تستحق النظر:**\n\n1. **نوعان من الخطأ.** ‏`stop(…)` لما لن يصلح وحده، و`new Error(…)` لما قد يصلح. من يرمي الخطأ يعرف نوعه، ومن يمسكه لا يبحث في النص.\n2. **كل صفحة تبدأ بسؤال.** ‏`open(path, wanted)` تقرأ العنوان الكبير بعد كل `goto`. سطران فقط، ويكشفان الموقع المغلق والخروج من الحساب معاً.\n3. **العلامة تقول أي صفحة هذه.** في الصفحة الثانية ننتظر نصاً يبدأ بـ`11 to`. لو انتظرنا أي علامة لقرأنا الأولى مرتين. ثم نقارن العدد بالمجموع المكتوب.\n4. **الطلب يُبحث عنه مرتين.** قبل الإرسال: ربما أرسلته ليلة أمس أو محاولة سابقة. وبعده: الرقم في القائمة هو الدليل، لا الضغطة.\n5. **‏`isDisabled()` لم تنفع مع القائمة.** جرّبناها على `<option disabled>` فقالت `false`. أما `getByRole("option", { disabled: true })` فوجدته. ظهر هذا في الفحص، لا في القراءة.\n6. **‏`done` تعيش خارج المحاولة.** المحاولة الأولى حفظت الأسعار الجديدة ثم فشلت. الثانية تقارن الجديد بالجديد فلا ترى تغييراً. فما عُرف يُكتب فوراً في مكان لا يضيع.\n7. **الملف القديم يبقى حتى يكتمل الجديد.** كتابة إلى `.new`، ثم `rename`. انقطاع الكهرباء في الوسط يترك لك أسعار أمس، لا نصف ملف.\n\n**وما لا يفعله:** لا قفل فيه، فزيارتان معاً ممكنتان: خذ القفل من اليوم الخامس. ويسأل عن الساعة مرة واحدة في البداية: ثلاث محاولات طويلة قد تتجاوز 05:00. ولا يخبر أحداً: من يناديه يرسل التقرير إلى n8n موقّعاً. ولا يحذف الأدلة القديمة. ويرسل بلا سؤال طلباً من صنف تغيّر سعره 29%. إن لم يعجبك هذا، فالحد قرار هدى، لا قرار الكود.',
        'Two files: `tihama.mjs` knows the buttons and not the shop, and `night.mjs` knows the shop and not a single button.\n\n**Seven decisions are worth a look:**\n\n1. **Two kinds of error.** `stop(…)` for what will not heal by itself, and `new Error(…)` for what may. Whoever throws the error knows its kind, and whoever catches it does not search in the text.\n2. **Each page begins with a question.** `open(path, wanted)` reads the big heading after each `goto`. Only two lines, and they find both a closed website and a lost sign-in.\n3. **The sign says which page this is.** On the second page we wait for a text that begins with `11 to`. If we waited for just any sign, we would read the first one twice. Then we compare the count with the total that is written there.\n4. **An order is looked for twice.** Before sending: perhaps last night sent it, or an earlier try. And after it: the number in the list is the proof, and not the click.\n5. **`isDisabled()` did not help with the list.** We tried it on an `<option disabled>`, and it said `false`. But `getByRole("option", { disabled: true })` did find it. That came out while checking, and not while reading.\n6. **`done` lives outside of the try.** The first try kept the new prices, and then failed. The second compares new with new, and sees no change. So what is known is written at once into a place where it does not get lost.\n7. **The old file stays until the new one is complete.** It writes to `.new`, and then does a `rename`. If the power goes off in the middle, you have the prices of yesterday, and not half a file.\n\n**And what it does not do:** there is no lock in it, so two visits at once are possible: take the lock from day five. It asks for the hour only once, at the beginning: three long tries may go past 05:00. It tells nobody: whoever calls it sends the report to n8n, signed. It does not delete old evidence. And it sends an order for an item whose price changed by 29% without asking. If you do not like that: the limit is a decision for Huda, and not for the code.'),
  solutionCode: `// ----- tihama.mjs -----
// The only file that knows what the website of Tihama Beans looks like. No decision is made here.
import { readFile } from "node:fs/promises";

export const stop = why => Object.assign(new Error(why), { again: false });      // an error that is not worth another try
const clean = text => text.replace(/\\s+/g, " ").trim();
const money = text => {
  const match = text.match(/^([\\d,]+(?:\\.\\d+)?)\\s*SAR$/);
  if (!match) throw stop(\`not a price: "\${text}"\`);
  return Number(match[1].replaceAll(",", ""));
};

export async function makeTihama(context, url) {
  await context.route("**/*", route => ["image", "font", "media"].includes(route.request().resourceType()) ? route.abort() : route.continue());
  const page = await context.newPage();
  await page.addLocatorHandler(page.getByRole("dialog", { name: "Cookies" }), () => page.getByRole("button", { name: "Only necessary" }).click());
  const title = () => page.getByRole("heading", { level: 1 }).innerText();
  const inside = page.getByRole("navigation", { name: "Main" }), says = page.getByRole("alert");

  async function open(path, wanted) {
    await page.goto(url + path);
    const shown = await title();
    if (shown === "Notice") throw stop("the website says: " + clean(await page.locator("main p").first().innerText()));
    if (wanted && shown !== wanted) throw new Error(\`this is not "\${wanted}", but "\${shown}"\`);
  }
  // rows of a table by the names of its columns
  async function table(...names) {
    const [head = [], ...lines] = (await page.getByRole("row").allInnerTexts()).map(line => line.split("\\t").map(clean));
    const places = names.map(name => { if (!head.includes(name)) throw stop(\`the page has changed: no column "\${name}"\`); return head.indexOf(name); });
    return lines.map(cells => places.map(at => cells[at]));
  }

  return {
    page,
    async signedIn() { await open("/"); return inside.isVisible(); },
    async signIn(email, password) {
      await open("/login", "Sign in");
      await page.getByLabel("Email").fill(email);
      await page.getByLabel("Password").fill(password);
      await page.getByRole("button", { name: "Sign in" }).click();
      const code = page.getByLabel("Code from your phone");
      await inside.or(says).or(code).first().waitFor();
      if (await says.isVisible()) throw stop("sign-in: " + clean(await says.innerText()));
      if (await code.isVisible()) throw stop("sign-in: the website asks for a code, a person has to do it once");
    },
    async prices() {
      await open("/prices", "Prices");
      const rows = [], next = page.getByRole("button", { name: "Next page" });
      for (;;) {
        const sign = page.getByText(new RegExp(\`^\${rows.length ? rows.length + 1 : "[01]"} to \\\\d+ of \\\\d+$\`));
        await sign.or(says).first().waitFor();
        if (await says.isVisible()) throw new Error("the website says: " + clean(await says.innerText()));
        const total = Number((await sign.innerText()).split(" of ")[1]);
        for (const [item, price, stock] of await table("Item", "Price", "Stock")) rows.push({ item, price: money(price), stock: stock === "In stock" });
        if (await next.isDisabled()) {
          if (rows.length !== total) throw new Error(\`\${rows.length} prices, and the page says \${total}\`);
          return rows;
        }
        await next.click();
      }
    },
    async invoices() { await open("/invoices", "Invoices"); return (await table("Number")).map(([number]) => number); },
    async invoice(number) {
      const coming = page.waitForEvent("download");
      coming.catch(() => {});                                            // if the click fails, its own error is enough
      await page.getByRole("row").filter({ has: page.getByRole("cell", { name: number, exact: true }) }).getByRole("button", { name: "Download CSV" }).click();
      const text = await readFile(await (await coming).path(), "utf8");
      if (!text.startsWith("item,pieces,price")) throw new Error(\`\${number} is not an invoice: \${clean(text).slice(0, 40)}\`);
      return text;
    },
    async findOrder(reference) {
      await open("/orders", "Orders");
      if (!await page.getByRole("table").isVisible()) return null;
      const found = (await table("Number", "Reference")).filter(([, one]) => one === reference);
      if (found.length > 1) throw stop(\`\${reference} is there \${found.length} times\`);
      return found[0]?.[0] ?? null;
    },
    // returns the reason if the website does not want the order
    async sendOrder({ item, pieces, day, reference }) {
      await open("/order", "New order");
      const option = { name: item, exact: true };
      if (!await page.getByRole("option", option).count()) return "no such item";
      if (await page.getByRole("option", { ...option, disabled: true }).count()) return "sold out";       // isDisabled() says false for an option
      await page.getByLabel("Item").selectOption(item);
      for (const [name, value] of [["Pieces", pieces], ["Delivery day", day], ["Your reference", reference]]) {
        await page.getByLabel(name).fill(String(value));
      }
      let question = "";
      page.once("dialog", async dialog => {
        question = dialog.message();
        await (question === \`Send \${pieces} x \${item}?\` ? dialog.accept() : dialog.dismiss());
      });
      await page.getByRole("button", { name: "Send order" }).click();
      if (question !== \`Send \${pieces} x \${item}?\`) throw stop(\`the website asked "\${question}"\`);
      await page.getByRole("heading", { level: 1 }).filter({ hasNotText: "New order" }).or(says).first().waitFor();    // the next page, or a refusal
      return await says.isVisible() ? clean(await says.innerText()) : "";
    },
  };
}

// ----- night.mjs -----
// The night: when, in which order, what is believable, what is kept. It does not know a single button.
import { mkdir, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { makeTihama, stop } from "./tihama.mjs";

const readJson = async path => existsSync(path) ? JSON.parse(await readFile(path, "utf8")) : null;
async function keep(path, text) {                                        // the old file stays until the new one is complete
  await writeFile(path + ".new", text);
  await rename(path + ".new", path);
}

export function doubts(today, before) {
  const old = new Map(before.map(row => [row.item, row.price]));
  const say = today.length * 10 < before.length * 8 ? [\`\${today.length} items, \${before.length} yesterday\`] : [];
  for (const { item, price } of today) {
    if (!(price > 0)) say.push(\`\${item}: \${price}\`);
    else if (old.has(item) && Math.abs(price - old.get(item)) * 10 > old.get(item) * 3) say.push(\`\${item}: \${old.get(item)} -> \${price}\`);
  }
  return say;
}
export function changes(today, before) {
  const old = new Map(before.map(row => [row.item, row.price])), now = new Set(today.map(row => row.item));
  return [
    ...today.filter(({ item, price }) => old.has(item) && old.get(item) !== price).map(({ item, price }) => \`\${item}: \${old.get(item)} -> \${price}\`),
    ...today.filter(({ item }) => !old.has(item)).map(({ item }) => \`new: \${item}\`),
    ...before.filter(({ item }) => !now.has(item)).map(({ item }) => \`gone: \${item}\`),
  ];
}

async function visit(tihama, context, { email, password, key, folder, orders, done }) {
  if (!await tihama.signedIn()) {
    await tihama.signIn(email, password);
    await context.storageState({ path: key });
  }
  // 1. read
  const file = join(folder, "prices.json"), before = await readJson(file), prices = await tihama.prices();
  const say = doubts(prices, before ?? []);
  if (say.length) throw stop("not believable: " + say.join("; "));
  // 2. keep
  done.changes.push(...before ? changes(prices, before) : []);
  await keep(file, JSON.stringify(prices, null, 1));
  await mkdir(join(folder, "invoices"), { recursive: true });
  const have = await readdir(join(folder, "invoices")), fresh = (await tihama.invoices()).filter(number => !have.includes(number + ".csv"));
  for (const number of fresh) {
    await keep(join(folder, "invoices", number + ".csv"), await tihama.invoice(number));
    done.invoices.push(number);
  }
  // 3. write, at the end
  const sent = {};
  for (const order of orders) {
    let id = await tihama.findOrder(order.reference), no = "";
    if (!id) {
      no = await tihama.sendOrder(order);
      id = no ? null : await tihama.findOrder(order.reference);
    }
    if (!id && !no) throw new Error(\`\${order.reference} was sent, and is not in the list\`);
    sent[order.reference] = id ?? "refused: " + no;
  }
  return { prices: prices.length, ...done, orders: sent };
}

export async function night({ browser, url, email, password, key, folder, orders = [], now = new Date(), waits = [60_000, 300_000], timeout = 30_000 }) {
  const hour = (now.getUTCHours() + 3) % 24;                             // Riyadh
  if (hour < 1 || hour >= 5) return { ok: false, tries: 0, why: \`hours: it is \${hour}:00 in Riyadh, and we may come from 1 to 5\` };
  await mkdir(folder, { recursive: true });
  const done = { changes: [], invoices: [] };                            // what an earlier try has kept already
  for (let i = 0; ; i++) {
    let context, tihama;
    try {
      context = await browser.newContext(existsSync(key) ? { storageState: key } : {});
      context.setDefaultTimeout(timeout);
      tihama = await makeTihama(context, url);
      const report = await visit(tihama, context, { email, password, key, folder, orders, done });
      return { ok: true, tries: i + 1, ...report };
    } catch (error) {
      const why = error.message.split("\\n")[0], name = join(folder, "evidence", \`\${new Date().toISOString().slice(0, 19).replaceAll(":", "-")}-try-\${i + 1}\`);
      await mkdir(join(folder, "evidence"), { recursive: true });
      await tihama?.page.screenshot({ path: name + ".png", fullPage: true }).catch(() => {});
      await writeFile(name + ".txt", \`\${tihama?.page.url()}\\n\\n\${error.stack}\\n\`);
      if (error.again === false || i === waits.length) return { ok: false, tries: i + 1, why, look: name + ".png" };
    } finally { await context?.close(); }
    await new Promise(ready => setTimeout(ready, waits[i]));
  }
}`,
  pitfalls: [
    B('تكتب `night.mjs` كله قبل أن تجرّب دالة واحدة من `tihama.mjs`. أول خطأ يأتي من خمسة أماكن معاً.', 'Writing all of `night.mjs` before you try a single function of `tihama.mjs`. The first error then comes from five places at once.'),
    B('تضع `page.once("dialog", …)` بعد الضغطة. الصندوق أُلغي، والطلب لم يُرسل، ولا خطأ.', 'Putting `page.once("dialog", …)` after the click. The dialog was cancelled, the order was not sent, and there is no error.'),
    B('تضغط «أرسل» ثم تفتح صفحة الطلبات فوراً. الانتقال الجديد قد يقطع الإرسال. انتظر أولاً الصفحة التي بعده.', 'Clicking on “send” and opening the page with the orders at once. The new navigation may cut off the sending. First wait for the page that comes after it.'),
    B('تحفظ الأسعار ثم تفحصها. الفحص نجح في كشف الخطأ، والملف الجيد ضاع.', 'Keeping the prices, and then checking them. The check did find the mistake, and the good file is gone.'),
    B('تعيد كل خطأ ثلاث مرات. كلمة سر قديمة ثلاث مرات هي حساب مقفل.', 'Trying three times after any error. An old password three times is a locked account.'),
    B('تجرّب على موقع مورّد حقيقي من أول يوم. الفاحص يرسل طلبات كثيرة، والبن يصل فعلاً.', 'Trying it on the website of a real supplier from the first day. The trials send many orders, and the coffee really arrives.')
  ],
  test: [
    Q(B('مورّد عنده API رسمي وموقع جميل. من أين تأخذ الأسعار؟', 'A supplier has an official API and a pretty website. Where do you get the prices?'), [
      B('من الـAPI', 'from the API'),
      B('من الموقع بـPlaywright', 'from the website with Playwright'),
      B('من الاثنين، ثم أقارن', 'from both, and I compare'),
      B('من صورة للصفحة', 'from a picture of the page')
    ], B('وعد مكتوب، وبيانات نظيفة، وطلب واحد صغير. المتصفح لمن لا باب عنده غيره.', 'A written promise, clean data, and one small request. A browser is for those who have no other door.')),
    Q(B('ما أول شيء تفعله قبل أن تكتب سطراً لموقع ليس لك؟', 'What do you do first, before writing a line for a website that is not yours?'), [
      B('أقرأ شروطه', 'I read its terms'),
      B('أفتح DevTools', 'I open DevTools'),
      B('أثبّت Playwright', 'I install Playwright'),
      B('أجرّب سرعته', 'I try out its speed')
    ], B('قد تمنع البرامج، أو تحدد ساعات. والسؤال قبل العمل أرخص من الاعتذار بعده.', 'They may forbid programs, or name the hours. Asking before the work is cheaper than an apology after it.')),
    Q(B('لماذا سياق جديد في كل محاولة، لا متصفح جديد؟', 'Why a new context for each try, and not a new browser?'), [
      B('نظيف مثله، وأرخص كثيراً', 'as clean, and much cheaper'),
      B('لأن المتصفح لا يُفتح مرتين', 'because a browser does not open twice'),
      B('لأن السياق يحفظ الخطأ السابق', 'because a context keeps the last error'),
      B('لأن المتصفح يشارك الكعكات', 'because a browser shares its cookies')
    ], B('السياق زائر بلا كعكات ولا ذاكرة. وفتح المتصفح وإغلاقه يأخذان ثواني.', 'A context is a visitor without cookies or a memory. Opening and closing a browser takes seconds.')),
    Q(B('أين يكون إغلاق السياق؟', 'Where does closing the context belong?'), [
      B('في `finally`', 'in the `finally`'),
      B('في آخر `try`', 'at the end of the `try`'),
      B('في `catch`', 'in the `catch`'),
      B('بعد الدالة', 'after the function')
    ], B('وإلا بقي مفتوحاً في الليلة التي تفشل، وهي الليلة التي تهم.', 'Otherwise it stays open in the night that fails, and that is the night that matters.')),
    Q(B('‏`waitForTimeout(3000)` قبل قراءة الجدول. ما العيب؟', '`waitForTimeout(3000)` before reading the table. What is wrong with it?'), [
      B('قصير أحياناً وطويل دائماً غير ذلك', 'it is too short at times, and otherwise too long'),
      B('لا يعمل إلا مع نافذة ظاهرة للعين', 'it only works while the window can be seen'),
      B('يوقف الشبكة في أثناء الانتظار كله', 'it stops the network during the whole wait'),
      B('يحتاج إلى صلاحية خاصة من الموقع', 'it needs a special permission of the website')
    ], B('الليلة البطيئة تحتاج خمس ثوان، والسريعة عُشر ثانية. انتظر ما تريد قراءته.', 'A slow night needs five seconds, and a fast one a tenth. Wait for what you want to read.')),
    T(B('اكتب متغير البيئة وقيمته اللذين يجعلان `open.mjs` يُظهر النافذة.', 'Write the environment variable, with its value, that makes `open.mjs` show the window.'), ['SHOW=1'], B('‏`SHOW=1 node main.mjs`. ترى أين تقف الزيارة، بدل أن تخمّن من رسالة.', '`SHOW=1 node main.mjs`. You see where the visit stands still, instead of guessing from a message.'), {}),
    Q(B('أي وصف يكسره مصمم غيّر الألوان فقط؟', 'Which description is broken by a designer who only changed the colours?'), [
      '`locator(".btn-brown")`',
      '`getByRole("button", { name: "Send" })`',
      '`getByLabel("Pieces")`',
      '`getByText("Basket: 0")`'
    ], B('اسم الصنف من شأن المصمم. والدور والاسم والنص من شأن الناس، فتبقى.', 'The class belongs to the designer. The role, the name and the text belong to people, and so they stay.')),
    Q(B('‏`strict mode violation: … resolved to 3 elements`. ما الإصلاح الصحيح؟', '`strict mode violation: … resolved to 3 elements`. What is the right repair?'), [
      B('أصف الصف الذي فيه الزر', 'I describe the row with the button'),
      B('أضيف `.first()` في آخره', 'I add `.first()` at its end'),
      B('أضيف `force: true` للضغطة', 'I add `force: true` to the click'),
      B('أزيد المهلة إلى دقيقة', 'I raise the time limit to a minute')
    ], B('‏`first` تضغط زراً ما، وقد يكون لصنف آخر. ابدأ بالصف، ثم الزر داخله.', '`first` clicks on some button, perhaps of another item. Begin with the row, and then the button inside it.')),
    Q(B('أي سطر يجد زر الفاتورة INV-874؟', 'Which line finds the button of the invoice INV-874?'), [
      '`getByRole("row", { name: "INV-874" }).getByRole("button")`',
      '`getByRole("button", { name: "INV-874" }).first()`',
      '`getByText("INV-874").getByRole("row")`',
      '`getByRole("button").nth(874)`'
    ], B('اسم الزر `Download CSV` في كل الصفوف. والذي يميزه هو الصف الذي يسكنه.', 'The name of the button is `Download CSV` in all rows. What sets it apart is the row that it lives in.')),
    Q(B('‏`isVisible()` أعادت `false` لتنبيه ظهر بعدها بلحظة. ما الذي نسيته؟', '`isVisible()` returned `false` for an alert that came up a moment later. What did you forget?'), [
      B('الانتظار قبل السؤال', 'to wait before asking'),
      B('كلمة `exact`', 'the word `exact`'),
      B('‏`page.bringToFront()`', '`page.bringToFront()`'),
      B('مهلة داخل `isVisible`', 'a time limit in `isVisible`')
    ], B('تصف هذه اللحظة فقط. انتظر أحد الأمرين بـ`or`، ثم اسأل أيهما ظهر.', 'It describes this moment only. Wait for one of the two with `or`, and then ask which one it was.')),
    T(B('نص صف من الجدول. ماذا يُطبع؟\n\n```js\nconst line = "Khawlani\\t1,140.00 SAR\\tIn stock";\nconst [item, price] = line.split("\\t");\nconsole.log(item, Number(price.replace(/[^\\d.]/g, "")));\n```', 'The text of a row of the table. What is printed?\n\n```js\nconst line = "Khawlani\\t1,140.00 SAR\\tIn stock";\nconst [item, price] = line.split("\\t");\nconsole.log(item, Number(price.replace(/[^\\d.]/g, "")));\n```'), ['Khawlani 1140'], B('الخلايا مفصولة بـTab. ونحذف كل ما ليس رقماً ولا نقطة، ومنه الفاصلة.', 'The cells are parted by a tab. And all that is not a digit or a dot goes away, the comma too.'), {}),
    T(B('السعر نفسه بـ`parseFloat`. ماذا يُطبع؟\n\n```js\nconsole.log(parseFloat("1,140.00 SAR"));\n```', 'The same price with `parseFloat`. What is printed?\n\n```js\nconsole.log(parseFloat("1,140.00 SAR"));\n```'), ['1'], B('تقف عند الفاصلة بلا خطأ. بن بألف ريال صار بريال واحد في التقرير.', 'It stops at the comma, without an error. Coffee for a thousand became coffee for one in the report.'), {}),
    Q(B('التصميم الجديد فيه عمود `New price` فارغ قبل `Price`. كيف لا تخطئ؟', 'The new design has an empty column `New price` in front of `Price`. How do you avoid a mistake?'), [
      B('اسم العمود كاملاً، كما هو', 'the whole name of the column'),
      B('أول عمود فيه `price`', 'the first column with `price`'),
      B('العمود الثاني دائماً', 'always the second column'),
      B('أول خلية فيها رقم', 'the first cell with a number')
    ], B('التطابق الكامل أو خطأ واضح. والتشابه يأخذ العمود الفارغ بلا أن يخبرك.', 'A full match, or a clear error. Something similar takes the empty column without telling you.')),
    Q(B('قرأت كل الصفحات. ما آخر فحص قبل أن تعيد الصفوف؟', 'You read all pages. What is the last check before you return the rows?'), [
      B('عددها يساوي المجموع المكتوب', 'their number equals the total on the page'),
      B('أن آخر صف ليس فارغاً أبداً', 'that the last row is not an empty one'),
      B('أن الأسماء مرتبة أبجدياً كلها', 'that all names are in alphabetical order'),
      B('أن الصفحة ما زالت مفتوحة', 'that the page is still open')
    ], B('الموقع قال `of 22`. فإن كان عندك 30 أو 12، فأنت قرأت صفحة مرتين أو تركت واحدة.', 'The website said `of 22`. If you have 30 or 12, you read a page twice or left one out.')),
    O(B('رتّب قراءة صفحة ثانية من الأسعار.', 'Put the reading of a second page of prices in order.'), [
      B('اضغط `Next page`', 'click on `Next page`'),
      B('انتظر علامة تبدأ بـ`11 to`', 'wait for a sign that begins with `11 to`'),
      B('خذ نصوص الصفوف', 'take the texts of the rows'),
      B('أضفها إلى ما عندك', 'add them to what you have'),
      B('قارن العدد بالمجموع', 'compare the count with the total')
    ], B('العلامة بين الضغطة والقراءة. بلاها تقرأ الصفحة القديمة من جديد.', 'The sign comes between the click and the reading. Without it you read the old page again.')),
    Q(B('ماذا تعطي `fill` لحقل تاريخ؟', 'What do you give to `fill` for a date field?'), [
      '`2027-01-05`',
      '`05/01/2027`',
      '`5 January 2027`',
      '`new Date()`'
    ], B('الشكل نفسه دائماً: سنة، وشهر، ويوم. وما يظهر على الشاشة يتبع لغة الجهاز.', 'Always the same form: year, month, day. What shows on the screen follows the language of the computer.')),
    Q(B('لم تكتب شيئاً عن `dialog`. ماذا يفعل Playwright بـ`confirm`؟', 'You wrote nothing about the `dialog`. What does Playwright do with a `confirm`?'), [
      B('يلغيه بصمت', 'it cancels it quietly'),
      B('يوافق عليه', 'it agrees to it'),
      B('يرمي خطأ', 'it throws an error'),
      B('ينتظر إنساناً', 'it waits for a person')
    ], B('لا خطأ ولا طلب. فاسمع قبل الضغطة، واقرأ الرسالة، ثم أجب عنها.', 'No error, and no order. So listen before the click, read the message, and then answer.')),
    Q(B('الصندوق يقول «Send 1 x Decaf?»، وأنت أردت 12. ماذا يفعل الكود؟', 'The dialog says “Send 1 x Decaf?”, and you wanted 12. What does the code do?'), [
      B('يلغي، ويتوقف بخطأ', 'it cancels, and stops with an error'),
      B('يوافق، ويكتب ذلك في السجل', 'it agrees, and writes it into the log'),
      B('يوافق، ثم يرسل 11 أخرى', 'it agrees, and then sends 11 more'),
      B('يلغي، ويكمل كأنه أُرسل', 'it cancels, and goes on as if it was sent')
    ], B('الموقع فهم شيئاً آخر. وهذا آخر مكان يوقف الخطأ قبل أن يصير شاحنة.', 'The website understood something else. This is the last place that stops the mistake before it turns into a truck.')),
    T(B('اكتب اسم الحدث الذي تعطيه لـ`waitForEvent` لتأخذ ملف CSV بعد الضغطة.', 'Write the name of the event that you give to `waitForEvent` to get the CSV file after the click.'), ['download', '"download"'], B('ابدأ الانتظار قبل الضغطة وبلا `await`، ثم خذ الملف بعدها.', 'Begin to wait before the click and without `await`, and take the file after it.'), {}),
    Q(B('نزل ملف `INV-880.csv`، وأوله `<!doctype html>`. ما الذي حدث غالباً؟', '`INV-880.csv` came down, and begins with `<!doctype html>`. What has most likely happened?'), [
      B('صفحة دخول أو خطأ باسم ملف', 'a sign-in page or an error, named as a file'),
      B('الملف مضغوط ويجب أن يُفك', 'the file is compressed and has to be opened'),
      B('‏Excel كتبه بطريقة أخرى', 'Excel wrote it in another way'),
      B('الترميز ليس UTF-8 بل غيره', 'the encoding is not UTF-8 but another one')
    ], B('افحص أول الملف قبل أن تحفظه. الاسم لا يقول شيئاً عما في الداخل.', 'Check the beginning of a file before you keep it. The name says nothing about what is inside.')),
    Q(B('أين تبحث عن حقل داخل iframe؟', 'Where do you look for a field inside an iframe?'), [
      B('في `page.frameLocator(…)`', 'in `page.frameLocator(…)`'),
      B('في `page.locator(…)` بمهلة أطول', 'in `page.locator(…)` with more time'),
      B('في `context.newPage()`', 'in `context.newPage()`'),
      B('في `page.content()`', 'in `page.content()`')
    ], B('صفحة داخل صفحة. ادخلها أولاً، ثم استعمل الأوصاف المعتادة نفسها.', 'A page inside a page. Go into it first, and then use the same descriptions as always.')),
    Q(B('أرسلت الطلب، وجاء 502. ما الذي تعرفه يقيناً؟', 'You sent the order, and a 502 came. What do you know for sure?'), [
      B('لا شيء: قد يكون وصل', 'nothing: it may have arrived'),
      B('لم يصل، فأعد الإرسال', 'it did not arrive, so send again'),
      B('وصل، لأن الخادم أجاب', 'it arrived, for the server answered'),
      B('وصل مرتين، فاتصل بهم', 'it arrived twice, so call them')
    ], B('الجواب ضاع، لا الطلب بالضرورة. ابحث عن مرجعك في صفحة الطلبات.', 'The answer was lost, and not always the order. Look for your reference on the page with the orders.')),
    Q(B('لماذا تبحث عن المرجع **قبل** الإرسال أيضاً؟', 'Why do you look for the reference **before** sending, too?'), [
      B('ربما أرسلته محاولة سابقة', 'an earlier try may have sent it'),
      B('ليتأكد الموقع من المرجع', 'so that the website checks the reference'),
      B('لأن صفحة الطلبات تفتح أسرع', 'because the page with the orders is faster'),
      B('ليأخذ الطلب رقماً أصغر', 'so that the order gets a smaller number')
    ], B('البرنامج قُتل بعد الإرسال وقبل الكتابة. الليلة التالية لا تعرف ذلك إلا من الموقع.', 'The program was killed after sending and before writing. The next night only learns of it from the website.')),
    T(B('صفحة الطلبات، ومرجع تبحث عنه. ماذا يُطبع؟\n\n```js\nconst rows = [["T-501", "MK-PO-7"], ["T-502", "MK-PO-9"]];\nconst find = wanted => rows.find(([, reference]) => reference === wanted)?.[0] ?? "send it";\nconsole.log(find("MK-PO-9"), find("MK-PO-8"));\n```', 'The page with the orders, and a reference to look for. What is printed?\n\n```js\nconst rows = [["T-501", "MK-PO-7"], ["T-502", "MK-PO-9"]];\nconst find = wanted => rows.find(([, reference]) => reference === wanted)?.[0] ?? "send it";\nconsole.log(find("MK-PO-9"), find("MK-PO-8"));\n```'), ['T-502 send it'], B('الموجود يعطيك رقمه بلا إرسال. وغير الموجود هو وحده ما يُرسل.', 'What is there gives you its number, and is not sent. Only what is not there is sent.'), {}),
    O(B('رتّب طلباً واحداً في الليل.', 'Put one order of the night in order.'), [
      B('ابحث عن المرجع', 'look for the reference'),
      B('املأ النموذج', 'fill in the form'),
      B('اسمع للصندوق', 'listen for the dialog'),
      B('اضغط `Send order`', 'click on `Send order`'),
      B('انتظر الصفحة التالية', 'wait for the next page'),
      B('ابحث عن المرجع من جديد', 'look for the reference again')
    ], B('البحث في الطرفين، والسماع قبل الضغطة. وآخر خطوة هي الدليل.', 'The looking is at both ends, and the listening comes before the click. The last step is the proof.')),
    Q(B('ما الذي في ملف `storageState`؟', 'What is in the file of `storageState`?'), [
      B('كعكات الدخول وlocalStorage', 'the cookies of the sign-in and localStorage'),
      B('كلمة السر والبريد بلا تشفير', 'the password and the mail address in plain text'),
      B('صور الصفحات التي زرتها كلها', 'pictures of all the pages that you visited'),
      B('إعدادات المتصفح والنافذة', 'the settings of the browser and its window')
    ], B('لا كلمة سر فيه، لكنه يفتح الباب مكانها. فمكانه خارج Git وخارج المحادثات.', 'There is no password in it, but it opens the door in its place. So it stays out of Git and out of chats.')),
    Q(B('كيف يعرف البرنامج أن المفتاح المحفوظ ما زال يعمل؟', 'How does the program know that the kept key still works?'), [
      B('يفتح صفحة ويبحث عن القائمة', 'it opens a page and looks for the menu'),
      B('ينظر إلى عمر الملف بالأيام', 'it looks at the age of the file in days'),
      B('يقرأ تاريخ انتهاء الكعكة فقط', 'it only reads the end date of the cookie'),
      B('يدخل بكلمة السر في كل ليلة', 'it signs in with the password each night')
    ], B('الموقع وحده يعرف: قد يُخرجك قبل الموعد. والقائمة لا تظهر إلا لمن دخل.', 'Only the website knows: it may sign you out early. And the menu shows only to those who are in.')),
    Q(B('«This account is locked». كم مرة يعيد البرنامج؟', '“This account is locked”. How many times does the program try again?'), [
      B('ولا مرة', 'not once'),
      B('مرة واحدة', 'one time'),
      B('ثلاث مرات', 'three times'),
      B('حتى الخامسة', 'until five')
    ], B('الحل مكالمة هاتف. وكل محاولة أخرى تجعل الموقع يشك فيك أكثر.', 'What helps is a phone call. And each further try makes the website more suspicious of you.')),
    Q(B('أين تكتب كلمة سر المورّد؟', 'Where do you write the password of the supplier?'), [
      B('في متغير بيئة على الخادم', 'in an environment variable on the server'),
      B('في أعلى `night.mjs` مع العنوان', 'at the top of `night.mjs`, with the address'),
      B('في `package.json` تحت `config`', 'in `package.json` under `config`'),
      B('في ملف الأدلة ليجدها من يصلح', 'in the evidence, for whoever repairs it')
    ], B('الكود يُنسخ ويُرسل. والبيئة تبقى في الجهاز الذي يعمل عليه البرنامج.', 'Code is copied and sent around. The environment stays on the computer where the program runs.')),
    Q(B('أخذت الأسعار من JSON الداخلي. ما الذي **لا** تكسبه؟', 'You took the prices from the internal JSON. What do you **not** win?'), [
      B('وعداً بأنه لن يتغير', 'a promise that it will not change'),
      B('أرقاماً بلا `SAR`', 'numbers without `SAR`'),
      B('حياة بعد تصميم جديد', 'a life after a new design'),
      B('طلبات أقل إلى الخادم', 'fewer requests to the server')
    ], B('عنوان داخلي، لا وعد فيه. فافحص شكل البيانات في كل ليلة قبل استعمالها.', 'It is an internal address without a promise. So check the form of the data each night before you use it.')),
    Q(B('‏`route.abort()` للصور والخطوط. لمن هذا الأدب؟', '`route.abort()` for pictures and fonts. Who is this good for?'), [
      B('للخادم ولوقتك معاً', 'the server and your time'),
      B('للصور التي تحفظها', 'the pictures that you keep'),
      B('لمن يرى النافذة', 'whoever watches the window'),
      B('لمصمم الموقع', 'the designer of the website')
    ], B('قسنا صفحة من 32 طلباً فصارت طلبين. والأرقام التي تقرؤها لم تنقص.', 'We measured a page with 32 requests, and it became two. And none of the numbers that you read was missing.')),
    Q(B('كيف تختبر ماذا يفعل برنامجك حين يجيب الموقع 503؟', 'How do you test what your program does when the website answers 503?'), [
      B('‏`route.fulfill` بجواب 503', '`route.fulfill` with a 503'),
      B('أنتظر ليلة سيئة حقيقية', 'I wait for a night that is really bad'),
      B('أطلب من المورّد أن يوقفه', 'I ask the supplier to switch it off'),
      B('أفصل كابل الشبكة بيدي', 'I pull the network cable by hand')
    ], B('تصنع الليلة السيئة متى شئت، ولا يصل شيء إلى الموقع الحقيقي.', 'You make the bad night whenever you like, and nothing gets to the real website.')),
    T(B('حد الثلاثين بالمئة. ماذا يُطبع؟\n\n```js\nconst jumped = (price, old) => Math.abs(price - old) * 10 > old * 3;\nconsole.log(jumped(97.5, 75), jumped(98, 75), jumped(50, 75));\n```', 'The limit of thirty percent. What is printed?\n\n```js\nconst jumped = (price, old) => Math.abs(price - old) * 10 > old * 3;\nconsole.log(jumped(97.5, 75), jumped(98, 75), jumped(50, 75));\n```'), ['false true true'], B('‏97.5 هي 30% بالضبط، وهي مقبولة. والنزول الكبير مشكوك فيه كالصعود.', '97.5 is exactly 30%, and that is fine. And a big fall is as doubtful as a big rise.'), {}),
    Q(B('لماذا يأتي الشك قبل حفظ `prices.json`؟', 'Why do the doubts come before keeping `prices.json`?'), [
      B('ليبقى ملف أمس الجيد', 'so that the good file of yesterday stays'),
      B('لأن الحفظ بطيء في الليل', 'because keeping is slow at night'),
      B('لأن الفحص يحتاج إلى المتصفح', 'because the check needs the browser'),
      B('ليصغر حجم الملف الجديد', 'so that the new file gets smaller')
    ], B('إن كُتب الخطأ فوقه ضاعت المقارنة أيضاً: الليلة التالية ستقارن بالخطأ.', 'If the mistake is written over it, the comparison is lost too: the next night compares with the mistake.')),
    Q(B('أول ليلة، ولا ملف من أمس. أي شك ما زال يعمل؟', 'The first night, and there is no file of yesterday. Which doubt still works?'), [
      B('سعر ليس أكبر من صفر', 'a price that is not above zero'),
      B('سعر تغيّر أكثر من 30%', 'a price that changed by more than 30%'),
      B('أقل من 80% من الأصناف', 'fewer than 80% of the items'),
      B('صنف اختفى منذ أمس', 'an item that has gone since yesterday')
    ], B('الباقي كله مقارنة. لذلك ينظر إنسان إلى نتيجة الليلة الأولى بعينه.', 'All the others are comparisons. That is why a person looks at the result of the first night.')),
    Q(B('‏`no column "Price"`. لماذا لا يُعاد؟', '`no column "Price"`. Why is it not tried again?'), [
      B('الصفحة لن تتغير بعد دقيقة', 'the page will not change in a minute'),
      B('لأن الخطأ من الشبكة', 'because the error is from the network'),
      B('لأن العمود سيعود وحده', 'because the column comes back by itself'),
      B('لأن المتصفح يخزن الصفحة', 'because the browser keeps the page')
    ], B('يحتاج إنساناً يفتح `tihama.mjs`. والإعادة تؤخر الخبر ولا تغيّره.', 'It needs a person who opens `tihama.mjs`. Trying again delays the news, and does not change it.')),
    Q(B('المحاولة الأولى حفظت الأسعار ثم فشلت، والثانية نجحت وقالت «لا تغيير». ما السبب؟', 'The first try kept the prices and failed, and the second succeeded and said “no change”. Why?'), [
      B('قارنت الجديد بالجديد', 'it compared new with new'),
      B('الموقع أعاد السعر القديم', 'the website put the old price back'),
      B('السياق النظيف نسي الأسعار', 'the clean context forgot the prices'),
      B('الفحص لا يعمل بعد إعادة', 'the check does not work after a second try')
    ], B('احفظ ما عرفته خارج المحاولة، فيبقى حين تُرمى المحاولة كلها.', 'Keep what you learned outside of the try, and it stays when the whole try is thrown away.')),
    T(B('ماذا يبقى من محاولتين؟ ماذا يُطبع؟\n\n```js\nconst done = [];\nlet kept = 66;\nfor (const fails of [true, false]) {\n  try {\n    if (kept !== 68) done.push(`${kept} -> 68`);\n    kept = 68;\n    if (fails) throw new Error("signed out");\n  } catch {}\n}\nconsole.log(done.join(), done.length);\n```', 'What is left of two tries? What is printed?\n\n```js\nconst done = [];\nlet kept = 66;\nfor (const fails of [true, false]) {\n  try {\n    if (kept !== 68) done.push(`${kept} -> 68`);\n    kept = 68;\n    if (fails) throw new Error("signed out");\n  } catch {}\n}\nconsole.log(done.join(), done.length);\n```'), ['66 -> 68 1'], B('الخبر كُتب خارج المحاولة في الأولى، فلم يضع، ولم يتكرر في الثانية.', 'The news was written outside of the try in the first one, so it was not lost, and not told twice.'), {}),
    O(B('رتّب ما يحدث حين تفشل محاولة.', 'Put in order what happens when a try fails.'), [
      B('صورة وعنوان ونص الخطأ', 'a picture, the address and the error'),
      B('إغلاق السياق', 'close the context'),
      B('انتظار دقيقة', 'wait a minute'),
      B('سياق جديد', 'a new context'),
      B('الزيارة من أولها', 'the visit from its beginning')
    ], B('الدليل أولاً: بعد الإغلاق لا توجد صفحة تصوّرها.', 'The evidence comes first: after closing there is no page to take a picture of.')),
    Q(B('لماذا `.catch(() => {})` بعد `screenshot` في معالجة الخطأ؟', 'Why is there a `.catch(() => {})` after the `screenshot` when you handle an error?'), [
      B('كي لا تُضيع الصورة الخطأ الأول', 'so that the picture does not hide the first error'),
      B('كي تُلتقط الصورة بسرعة أكبر', 'so that the picture is taken faster than before'),
      B('لأن الصورة لا تعيد أي وعد', 'because the picture does not return a promise'),
      B('كي تُحذف الصورة بعد الليلة', 'so that the picture is deleted after the night')
    ], B('قد تكون الصفحة مغلقة. خطأ الصورة لا يهم أحداً، وخطأ الزيارة يهم.', 'The page may be closed. Nobody cares for the error of the picture, but they do for the one of the visit.')),
    Q(B('أين يسكن «السعر ارتفع كثيراً، فتوقف»؟', 'Where does “the price rose a lot, so stop” live?'), [
      B('في `night.mjs`', 'in `night.mjs`'),
      B('في `tihama.mjs`', 'in `tihama.mjs`'),
      B('في `portal.mjs`', 'in `portal.mjs`'),
      B('في `package.json`', 'in `package.json`')
    ], B('قرار للمتجر، بلا متصفح. فتجرّبه بمئة حالة في ثانية واحدة.', 'It is a decision of the shop, without a browser. So you try it with a hundred cases in one second.')),
    Q(B('نجح البرنامج على Windows، وعلى خادم Linux قال إن مكتبات تنقصه. ما الأمر؟', 'The program worked on Windows, and on a Linux server it says that libraries are missing. Which command helps?'), [
      '`npx playwright install --with-deps chromium`',
      '`npx playwright show-trace chromium`',
      '`npx playwright codegen --with-deps`',
      '`npm install chromium --save-dev`'
    ], B('المتصفح نفسه ينزل، ومعه ما يحتاجه من مكتبات النظام.', 'The browser itself is downloaded, and with it the libraries of the system that it needs.')),
    Q(B('بدأت زيارة الثالثة، وزيارة الثانية ما زالت عالقة. ما الذي يمنع التصادم؟', 'The visit of three o\'clock began, and the one of two o\'clock is still stuck. What stops them from getting in each other\'s way?'), [
      B('قفل يأخذه واحد فقط', 'a lock that only one can take'),
      B('سياق جديد لكل زيارة', 'a new context for each visit'),
      B('مهلة أطول لكل ضغطة', 'a longer time limit for each click'),
      B('حذف المفتاح المحفوظ', 'deleting the kept key')
    ], B('حساب واحد لزيارتين: كل منهما تُخرج الأخرى. ومجلد يُنشأ مرة واحدة هو قفل يكفي.', 'One account for two visits: each throws out the other. A folder that can be made only once is lock enough.')),
    Q(B('البرنامج لم يعمل الليلة أصلاً، فلا خطأ ولا تقرير. من يلاحظ؟', 'The program did not run at all tonight, so there is no error and no report. Who notices?'), [
      B('‏n8n الذي ينتظر التقرير', 'n8n, which waits for the report'),
      B('‏`evidence`، ففيه صورة', '`evidence`, for there is a picture in it'),
      B('‏`catch` في آخر البرنامج', 'the `catch` at the end of the program'),
      B('الموقع، فهو يعد الزيارات', 'the website, for it counts the visits')
    ], B('ما لم يعمل لا يقول شيئاً. فيجب أن ينتظره أحد من الخارج حتى ساعة معروفة.', 'What did not run says nothing. So somebody outside has to wait for it until a known hour.'))
  ]
};
