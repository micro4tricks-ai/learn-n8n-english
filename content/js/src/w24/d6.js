// JavaScript week 24, day 6 — review, the project of the month (the market watch: a polite visit to a price guide each night, rows that one can trust, a history, a comparison, and a signed message to n8n) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 with cheerio 1.1.0: the solution gets 34 of 34, a folder with only the given files does not start, and each of 104 single mistakes put in on purpose gets less than 34. It ran against guide.mjs, and not against a real website.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع الشهر: مراقب السوق', 'Review, and the project of the month: the market watch'),
  goal: B('تبني برنامجاً يزور موقع أسعار كل ليلة بأدب، ولا يطلب إلا ما تغيّر، ويشك فيما قرأ، ويحفظ تاريخ الأسعار، ويقارنها بأسعارك، ويرسل إلى n8n رسالة موقّعة حين يوجد خبر.',
        'You build a program that visits a website with prices politely each night, asks only for what has changed, doubts what it has read, keeps the history of the prices, compares them with yours, and sends n8n a signed message when there is news.'),
  review: [
    B('قبل أول طلب: الشروط، ثم `robots.txt`، ثم باب للبرامج: ‏API، أو feed، أو خريطة الموقع. وعرّف بنفسك دائماً.', 'Before the first request: the terms, then `robots.txt`, then a door for programs: an API, a feed, or the sitemap. And always say who you are.'),
    B('‏200 لا تعني أنها الصفحة التي طلبتها. افحص النوع، والعنوان النهائي، وشيئاً لا يوجد إلا في هذه الصفحة.', 'A 200 does not mean that it is the page you asked for. Check the type, the final address, and something that only this page has.'),
    B('البيانات المكتوبة للبرامج أولاً (JSON-LD)، ثم النص بجانب اسمه. والذي لا تجده `null`، لا صفر.', 'First the data that are written for programs (JSON-LD), and then the text next to its name. What you do not find is a `null`, and not a zero.'),
    B('قائمة انتظار ودفتر، وعنوان واحد لكل صفحة، وقائمة بما تزوره. والحد الذي بلغته خبر.', 'A queue and a book, one address for each page, and a list of what you visit. And a limit that you reached is news.'),
    B('واحد في كل مرة، وراحة بعد كل جواب. و429 للموقع كله، و403 جواب نهائي. واسأل عما تغيّر فقط.', 'One at a time, and a rest after each answer. A 429 is about the whole website, and a 403 is final. And ask only for what has changed.'),
    B('عقد لكل صف، وإنذار لليلة كلها، ثم الكتابة. وتاريخ يُضاف إليه ولا يُعدّل.', 'A contract for each row, an alarm for the whole night, and then the writing. And a history that one adds to and never changes.')
  ],
  project: B('**مشروع الشهر: مراقب السوق.** تسأل هدى كل أسبوع: «هل أسعارنا ما زالت معقولة؟». تفتح سارة موقع Qahwa Guide، وتنسخ 17 سعراً، وتحسب الكيلو بيدها. ستبني برنامجاً يزور الموقع كل ليلة بأدب، ويحفظ ما تغيّر، ويقارن بأسعار Mokha، ويرسل إلى n8n رسالة موقّعة حين يوجد خبر.\n\nفيه الشهر كله: دالة تُلصق في عقدة Code (الأسبوع 21)، وبرنامج ليل يشك فيما قرأ (23)، وموقع يُقرأ بلا متصفح (24)، ومعها التوقيع من الأسبوع 18.\n\n```text\nmarket-watch/\n  guide.mjs      from day 1: the website, on your computer\n  check.mjs      given: the checker, 34 checks\n  guest.mjs      <- yours: every request goes through here\n  reader.mjs     <- yours: the only file that knows the page\n  compare.mjs    <- yours: one pure function\n  watch.mjs      <- yours: the night\n```\n\nيحتاج المجلد إلى `cheerio`، كما ثبّتّها في اليوم الثاني. والفاحص ينادي دالتين فقط، والملفان الآخران كما تشاء:\n\n```js\nexport async function watch({ url, folder, agent, hook, secret, ours = [], allow = [], now = new Date(),\n  gap = 1000, wait = 30_000, maxWait = 600_000, timeout = 15_000 })\n\nexport function compare(ours, market)\n```\n\n**الضيف:**\n\n1. أول طلب `/robots.txt`، ثم الخريطة: سطر `Sitemap` منه، وإلا `/sitemap.xml`. ومن الخريطة عناوين `/beans/` في هذا الموقع فقط.\n2. المجموعة التي باسم برنامجك (ما قبل `/` في `agent`)، وإلا `*`. وما مُنع يظهر في `skipped` بلا طلب. ‏404 تعني «لا قواعد»، و503 تعني «ليس الليلة»، وكلمة `robots` في `why`.\n3. طلب واحد في كل مرة، باسم `agent`، وبعد **نهاية** كل جواب راحة: الأكبر من `gap` و`Crawl-delay`.\n4. ‏429 و5xx وانقطاع الشبكة: كل الزيارة تنتظر `Retry-After`، وإلا `wait` ثم ضعفه. ثلاث مرات متتالية، أو انتظار أطول من `maxWait`، أو 401 أو 403: توقف، و`why` يبدأ بـ`stopped`، ولا يُكتب شيء.\n5. خطأ يخص صفحة واحدة لا يوقف الليلة: أكثر من مليوني بايت، أو تحويل إلى موقع آخر (لا تتبعه)، أو حلقة. يظهر في `failed`، ويبقى صفها القديم.\n6. في الليلة التالية اسأل بـ`If-None-Match`. ‏17 صفحة بلا تغيير: ‏17 جواباً 304، و17 صفاً كاملاً.\n\n**القارئ:**\n\n7. الصف: ‏`{ id, name, roaster, grams, price, stock, url }`. و`id` آخر جزء من `canonical`، و`url` العنوان الكامل بلا معاملات. ‏`price` رقم بالريال أو `null`. من JSON-LD بأي شكل، ومن الصفحة حين تغيب، وبالتصميمين.\n8. صفحة 200 بلا بن ليست صفاً. ولا اسم ولا هاتف ولا تعليق في أي ملف أو رسالة.\n\n**ما تصدّقه:**\n\n9. إلى الحجر: وزن غير 250 و500 و1000، أو سعر كيلو خارج 40 إلى 6000، أو سعران مختلفان في صفحة واحدة، أو تغيّر أكثر من 40٪ عن آخر سعر في التاريخ (إلا إن كان المعرّف في `allow`). سطر في `quarantine.jsonl`، والباقي يكمل، والصف القديم يبقى. وفي الليلة التالية يُفحص من جديد.\n10. إنذار، ولا يُكتب **أي** ملف، و`why` يبدأ بـ`alarm`: صفوف أقل من 80٪ من السوق السابق، أو زيادة أكثر من عشر نقاط في الأسعار الفارغة، أو تغيّر أكثر من نصف الأسعار. وفي الليلة الأولى: أكثر من النصف بلا سعر.\n\n**ما تكتبه في `folder`:**\n\n11. ‏`market.json`: الصفوف مرتبة بـ`id`، ومع كل صف `seen`: آخر يوم رأيته فيه، بتوقيت الرياض.\n12. ‏`history.jsonl`: ‏`{ id, at, price, url }` عند تغيّر السعر فقط. بلا `null`. وسطر مكسور في آخره لا يوقفك.\n13. وملف حالة باسم تختاره، للبصمات.\n\n**الخبر:**\n\n14. ‏`changes`: ‏`"yafa: 139 -> 129"`، و`"hufash: ? -> 130"`، و`"new: jimma"`، و`"gone: limu"`. الليلة الأولى بلا أخبار.\n15. خبر أو حجر جديد؟ ‏POST إلى `hook`: ‏`{ id: "market-2027-01-06", at, changes, quarantine, compare }`، و`x-signature: t=…,v1=…` كما في الأسبوع 18. ‏5xx: ثلاث محاولات. و4xx: واحدة. لم تصل؟ تُحفظ، وتُرسل في الليلة التالية **قبل** غيرها وبالمعرّف نفسه.\n\n**المقارنة:** ‏`ours` قائمة `{ item, grams, price, like: ["yafa"] }`، و`like` قرار إنسان. لكل صنف `{ item, ours, lowest, from, gap }`: سعر الكيلو عندنا، وأرخص كيلو **متوفر** عندهم، ومن يبيعه، وكم نزيد عنه بالمئة. بلا `import`.\n\n**والتقرير:** الدالة تعيده دائماً، ولا ترمي خطأ:\n\n```js\n{ ok: true, at: "2027-01-06", pages: 17, same: 16, requests: 19, changes: ["yafa: 139 -> 129"],\n  quarantine: [{ id, why }], failed: [], skipped: [], compare: [...], hook: "sent" | "kept" | "nothing new" }\n{ ok: false, at, requests, why: "alarm: …" }\n```\n\n**طريقة العمل:** ابدأ بـ`compare.mjs`، فهو بلا شبكة. ثم `reader.mjs` على صفحات محفوظة. ثم `guest.mjs`، ثم `watch.mjs`. وشغّل `node check.mjs reading` أو `guest` أو `data` أو `message` وحدها. وانتبه: الموقع نفسه يطلب ثانية بين كل صفحتين، فليلة كاملة عليه نحو عشرين ثانية. مواقع الفاحص لا تطلب ذلك، إلا في فحص واحد.\n\nالمجموع `34 of 34`، في نحو نصف دقيقة.',
        '**The project of the month: the market watch.** Each week Huda asks: “Are our prices still reasonable?” Sara opens the website Qahwa Guide, copies 17 prices, and works out the kilo by hand. You will build a program that visits the website politely each night, keeps what has changed, compares it with the prices of Mokha, and sends a signed message to n8n when there is news.\n\nThe whole month is in it: a function that is pasted into a Code node (week 21), a program of the night that doubts what it has read (23), and a website that is read without a browser (24), together with the signature from week 18.\n\n```text\nmarket-watch/\n  guide.mjs      from day 1: the website, on your computer\n  check.mjs      given: the checker, 34 checks\n  guest.mjs      <- yours: every request goes through here\n  reader.mjs     <- yours: the only file that knows the page\n  compare.mjs    <- yours: one pure function\n  watch.mjs      <- yours: the night\n```\n\nThe folder needs `cheerio`, the way you installed it on day two. The checker calls only two functions, and the other two files are as you like:\n\n```js\nexport async function watch({ url, folder, agent, hook, secret, ours = [], allow = [], now = new Date(),\n  gap = 1000, wait = 30_000, maxWait = 600_000, timeout = 15_000 })\n\nexport function compare(ours, market)\n```\n\n**The guest:**\n\n1. The first request is `/robots.txt`, and then the map: the `Sitemap` line in it, or else `/sitemap.xml`. And out of the map only addresses under `/beans/` on this website.\n2. The group with the name of your program (what comes before the `/` in the `agent`), or else `*`. What is forbidden is in `skipped`, without a request. A 404 means “no rules”, and a 503 means “not tonight”, with the word `robots` in `why`.\n3. One request at a time, under the name `agent`, and after the **end** of each answer a pause: the larger one of `gap` and `Crawl-delay`.\n4. A 429, a 5xx or no connection: the whole visit waits for the `Retry-After`, or else for `wait`, and then for twice as long. Three times in a row, a wait that is longer than `maxWait`, a 401 or a 403: stop, `why` begins with `stopped`, and nothing is written.\n5. A fault of one single page does not stop the night: more than two million bytes, a redirect to another website (do not follow it), or a circle. It is in `failed`, and its old row stays.\n6. On the next night ask with `If-None-Match`. 17 pages without a change are 17 answers with a 304, and 17 whole rows.\n\n**The reader:**\n\n7. A row: `{ id, name, roaster, grams, price, stock, url }`. The `id` is the last part of the `canonical`, and the `url` is the whole address without parameters. `price` is a number in riyals or a `null`. From the JSON-LD in any form, from the page when that is missing, and in both designs.\n8. A 200 without a coffee is no row. And no name, no phone and no review in any file or message.\n\n**What you believe:**\n\n9. Into quarantine: a weight other than 250, 500 and 1000, a price for a kilo outside 40 to 6000, two different prices on one page, or a change of more than 40% from the last price in the history (unless the id is in `allow`). It is a line in `quarantine.jsonl`, the others go on, and the old row stays. On the next night it is checked again.\n10. An alarm, and **no** file is written, and `why` begins with `alarm`: fewer rows than 80% of the last market, more than ten points more empty prices, or more than half of the prices changed. And on the first night: more than half without a price.\n\n**What you write into the `folder`:**\n\n11. `market.json`: the rows sorted by `id`, and with each one `seen`: the last day on which you saw it, in the time of Riyadh.\n12. `history.jsonl`: `{ id, at, price, url }`, only when the price has changed. Without a `null`. And a broken line at its end does not stop you.\n13. And a file with the state, under a name that you choose, for the fingerprints.\n\n**The news:**\n\n14. `changes`: `"yafa: 139 -> 129"`, `"hufash: ? -> 130"`, `"new: jimma"` and `"gone: limu"`. The first night has no news.\n15. There is news, or something in quarantine? A POST to the `hook`: `{ id: "market-2027-01-06", at, changes, quarantine, compare }`, with an `x-signature: t=…,v1=…` as in week 18. A 5xx: three tries. A 4xx: one. It did not arrive? It is kept, and is sent on the next night **before** any other, with the same id.\n\n**The comparison:** `ours` is a list of `{ item, grams, price, like: ["yafa"] }`, and `like` is the decision of a person. For each item `{ item, ours, lowest, from, gap }`: our price for a kilo, their cheapest kilo that is **in stock**, who sells it, and by how many percent we are above it. Without an `import`.\n\n**And the report:** the function always returns it, and never throws an error:\n\n```js\n{ ok: true, at: "2027-01-06", pages: 17, same: 16, requests: 19, changes: ["yafa: 139 -> 129"],\n  quarantine: [{ id, why }], failed: [], skipped: [], compare: [...], hook: "sent" | "kept" | "nothing new" }\n{ ok: false, at, requests, why: "alarm: …" }\n```\n\n**How to work:** begin with `compare.mjs`, which needs no network. Then `reader.mjs` on saved pages. Then `guest.mjs`, and then `watch.mjs`. And run `node check.mjs reading`, or `guest`, `data` or `message`, by themselves. And take care: the website itself asks for one second between two pages, so a whole night on it takes about twenty seconds. The websites of the checker do not ask for that, except in one check.\n\nThe total is `34 of 34`, in about half a minute.'),
  data: `// ----- check.mjs (given) -----
// node check.mjs: nights on the practice website with your watch.mjs. Each check has a website, an n8n and a clean folder of its own
//   node check.mjs alarm        only the checks with this word
import { createHmac } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, appendFileSync } from "node:fs";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isDeepStrictEqual } from "node:util";
import { startGuide } from "./guide.mjs";
const load = name => import(name).catch(error => { console.log(\`✗ \${name}:\`, error.message); process.exit(1); });
const { watch } = await load("./watch.mjs"), { compare } = await load("./compare.mjs");

const AGENT = "MokhaPrices/1.0 (+https://mokha.test/bot)", SECRET = "only-for-the-checker";
const OURS = [{ item: "Yirgacheffe", grams: 250, price: 30, like: ["yirgacheffe"] }, { item: "House blend", grams: 250, price: 25, like: ["house-espresso", "morning-blend"] }];
const day = number => new Date(\`2027-01-\${String(number).padStart(2, "0")}T03:00:00+03:00\`);
const same = (got, want, what) => (isDeepStrictEqual(got, want) ? "" : \`\${what} should be \${JSON.stringify(want)}, and is \${JSON.stringify(got)}\`.slice(0, 400));
const all = (...notes) => notes.flat().filter(Boolean)[0] ?? "";
const good = report => (report?.ok === true ? "" : \`the night should be ok, and says \${JSON.stringify(report)}\`);
const bad = (report, word) => (report?.ok === false && String(report.why).toLowerCase().includes(word) ? "" : \`ok should be false, with “\${word}” in why: \${JSON.stringify(report)}\`.slice(0, 400));
const sorted = list => [...(list ?? [])].sort(), ids = list => sorted(list?.map(one => one.id));
const truth = ({ slug, name, roaster, weight, price, stock }, url) => ({ id: slug, name, roaster, grams: { "250 g": 250, "500 g": 500, "1 kg": 1000 }[weight], price, stock, url: \`\${url}/beans/\${slug}\` });
const results = [], wanted = process.argv[2] ?? "";

// the guide asks for one second between two pages. Here it does not, or this would take an hour
const ROBOTS = "User-agent: *\\nDisallow: /cart\\nDisallow: /tastings\\n";
async function room(settings = {}) {
  const guide = await startGuide({ robots: ROBOTS, ...settings }), home = mkdtempSync(join(tmpdir(), "market-")), folder = join(home, "data"), mail = [], n8n = { status: 200 };
  const hook = createServer(async (request, response) => {
    const parts = []; for await (const part of request) parts.push(part);
    const raw = Buffer.concat(parts).toString("utf8"), [, t, v1] = (request.headers["x-signature"] ?? "").match(/^t=(\\d+),v1=(\\w+)$/) ?? [];
    mail.push({ raw, data: JSON.parse(raw), status: n8n.status, real: v1 === createHmac("sha256", SECRET).update(\`\${t}.\${raw}\`).digest("hex") && Math.abs(Date.now() / 1000 - t) < 60 });
    response.writeHead(n8n.status).end();
  });
  await new Promise(ready => hook.listen(0, "127.0.0.1", ready));
  mkdirSync(folder);
  const files = () => readdirSync(folder, { recursive: true }).map(name => join(folder, name)).filter(path => statSync(path).isFile());
  return {
    guide, folder, mail, n8n, files,
    bean: slug => guide.list.find(one => one.slug === slug),
    night: (number, more = {}) => watch({ url: guide.url, folder, agent: AGENT, hook: \`http://127.0.0.1:\${hook.address().port}/webhook/market\`, secret: SECRET, ours: OURS, now: day(number), gap: 0, wait: 15, maxWait: 5_000, timeout: 3_000, ...more }),
    market: () => JSON.parse(readFileSync(join(folder, "market.json"), "utf8")),
    history: () => readFileSync(join(folder, "history.jsonl"), "utf8").split("\\n").flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } }),
    picture: () => JSON.stringify(files().sort().map(path => [path, readFileSync(path, "utf8")])),
    asked: word => guide.seen.filter(one => one.path.startsWith(word)).length,
    async close() { await guide.close(); hook.close(); hook.closeAllConnections(); rmSync(home, { recursive: true, force: true, maxRetries: 5 }); },
  };
}
async function check(title, settings, test) {
  if (!title.includes(wanted)) return;
  const here = await room(settings); let why, timer;
  const late = new Promise((_, no) => { timer = setTimeout(no, 30_000, new Error("it did not end within 30 seconds")); });
  try { why = await Promise.race([test(here), late]); } catch (error) { why = String(error?.message ?? error).split("\\n")[0]; }
  clearTimeout(timer);
  if (!why && here.guide.seen.some(one => one.together > 1)) why = "two requests at the same moment";
  if (!why && here.guide.seen.some(one => one.agent !== AGENT)) why = "a request without our name";
  await here.close();
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}
// what every reader of this website has to find
const whole = ({ guide, market }) => same(market().map(({ seen, ...row }) => row), guide.list.map(one => truth(one, guide.url)).sort((a, b) => a.id.localeCompare(b.id)), "market.json");

// compare.mjs
await check("compare: the cheapest one that they have", {}, () => {
  const row = (id, price, grams, stock = true) => ({ id, name: id, roaster: "R-" + id, price, grams, stock }), market = [row("a", 68, 250), row("b", 240, 1000), row("c", 20, 250, false), row("d", null, 250), row("e", 60, 250)];
  return same(compare([{ item: "One", grams: 250, price: 66, like: ["a", "b", "c", "d"] }, { item: "Two", grams: 500, price: 100, like: ["e", "b"] }, { item: "Three", grams: 250, price: 25, like: ["c", "d", "x"] }, { item: "Four", grams: 300, price: 25 }], market), [
    { item: "One", ours: 264, lowest: 240, from: "R-b", gap: 10 }, { item: "Two", ours: 200, lowest: 240, from: "R-b", gap: -17 }, { item: "Three", ours: 100, lowest: null, from: null, gap: null }, { item: "Four", ours: 83.33, lowest: null, from: null, gap: null }], "the comparison");
});
await check("compare: it can be pasted into a Code node", {}, () => {
  const text = readFileSync("compare.mjs", "utf8").replace(/^\\s*\\/\\/.*$/gm, "");
  if (/\\bimport\\b|\\brequire\\b|\\bfetch\\b|\\bprocess\\b/.test(text)) return "there is an import, or something that only works outside";
  const market = Object.freeze([Object.freeze({ id: "b", roaster: "B", price: 20, grams: 250, stock: true }), Object.freeze({ id: "a", roaster: "A", price: 20, grams: 250, stock: true })]);
  const pasted = new Function(text.replace(/\\bexport\\s+/g, "") + "\\nreturn compare;")();
  return same(pasted([{ item: "One", grams: 250, price: 30, like: ["b", "a"] }], market), [{ item: "One", ours: 120, lowest: 80, from: "A", gap: 50 }], "the pasted function");
});

// a page, and a row
for (const [name, settings] of [["the first night: 17 rows", {}], ["the new design", { look: 2 }], ["no data for programs", { data: false }], ["the new design, and no data for programs", { look: 2, data: false, change: (path, html) => html.replace("١١٤٠٫٠٠ ر.س", "1,140.00 SAR") }]]) {
  await check("reading: " + name, settings, async here => { const report = await here.night(4); return all(good(report), same([report.pages, report.same, report.changes], [17, 0, []], "pages, same and changes"), same(here.market()[0].seen, "2027-01-04", "seen"), whole(here)); });
}
await check("reading: JSON-LD in other forms", { change: (path, html) => html.replace(/<script type="application\\/ld\\+json">(.*?)<\\/script>/, (_, text) => {
  const tag = one => \`<script type="application/ld+json">\${one}</script>\`, product = JSON.parse(text), number = path.length % 3;
  if (product.offers) product.offers = number ? [product.offers] : { ...product.offers, price: Number(product.offers.price) };
  return tag('{"@type":"Organization",}') + tag('{"@type":"BreadcrumbList","name":"way"}') + tag(JSON.stringify(number === 1 ? { "@graph": [{ "@type": "WebPage" }, product] } : number === 2 ? [product] : product));
}).replace(/<p class="price">.*?<\\/p>/, '<p class="price">Ask us</p>') }, async here => all(good(await here.night(4)), whole(here)));
await check("reading: a page that is gone, and one with two addresses", {}, async here => {
  const plain = here.guide.list.slice(); here.guide.list.push({ ...plain[0], slug: "old-crop?from=map" }, { ...plain[0], slug: "haraz" }, { ...plain[0], slug: "../live" });
  const report = await here.night(4); here.guide.list.length = plain.length;
  return all(good(report), same(here.asked("/live"), 0, "requests for a page that is no coffee"), same([report.pages, report.failed, report.quarantine], [17, [], []], "pages, failed and quarantine"), whole(here));
});
await check("reading: nothing of the people who wrote reviews", {}, async here => {
  await here.night(4); here.bean("haraz-ismaili").price = 15; here.bean("yafa").price = 129; const report = await here.night(5), text = here.picture() + JSON.stringify(here.mail) + JSON.stringify(report);
  return all(!here.mail.length && "no message came", /Reem|0500000000|V60/.test(text) && "a name, a phone or a review was kept");
});

// a light guest
await check("guest: robots.txt first, and then the map", {}, async ({ night, guide }) => { const report = await night(4); return all(good(report), same(guide.seen.slice(0, 2).map(one => one.path), ["/robots.txt", "/sitemap.xml"], "the first two requests"), same([guide.seen.length, report.requests], [19, 19], "requests")); });
await check("guest: a pause after the end of each answer", { slow: 60 }, async ({ night, guide }) => {
  guide.list.length = 6; const report = await night(4, { gap: 60 }), least = Math.min(...guide.seen.slice(1).map((one, i) => one.at - guide.seen[i].at));
  return all(good(report), least < 110 && \`an answer takes 60 ms and the pause is 60, and a request came \${least} ms after the one before\`);
});
await check("guest: a longer pause, for they asked for it", { robots: "User-agent: *\\nCrawl-delay: 0.12\\n" }, async ({ night, guide }) => {
  guide.list.length = 4; const report = await night(4, { gap: 10 }), gaps = guide.seen.slice(1).map((one, i) => one.at - guide.seen[i].at).slice(1);
  return all(good(report), Math.min(...gaps) < 110 && \`a pause of \${Math.min(...gaps)} ms, and they want 120\`);
});
await check("guest: the rules of robots.txt", { robots: "User-agent: *\\nDisallow: /\\n\\nUser-agent: mokhaprices\\nUser-agent: OtherBot\\nDisallow: /beans/*-\\nDisallow: /beans/ya\\nAllow: /beans/guji-\\nDisallow: /beans/limu$\\nDisallow: /beans/sida$\\nDisallow: /beans/haraz-ismaili\\nAllow: /beans/haraz-ismaili\\nDisallow:\\n" }, async here => {
  const report = await here.night(4), left = ["/beans/bani-matar", "/beans/bench-maji", "/beans/decaf-nights", "/beans/gesha-village", "/beans/house-espresso", "/beans/kaffa-forest", "/beans/limu", "/beans/morning-blend", "/beans/saudi-blonde", "/beans/yafa"];
  return all(good(report), same(sorted(report.skipped), left, "skipped"), same(left.filter(path => here.asked(path)), [], "asked all the same"), same(report.pages, 7, "pages"));
});
await check("guest: robots.txt does not answer", { robots: 503 }, async ({ night, guide, files }) => { const report = await night(4); return all(bad(report, "robots"), same(guide.seen.filter(one => one.path !== "/robots.txt").length, 0, "other requests"), guide.seen.length > 3 && "asked too often", same(files().length, 0, "files")); });
await check("guest: there is no robots.txt", { robots: 404 }, async here => all(good(await here.night(4)), whole(here)));
await check("guest: the second night asks only for what is new", {}, async here => {
  await here.night(4); here.guide.seen.length = 0; here.bean("yafa").price = 129; const report = await here.night(5);
  return all(good(report), same([report.pages, report.same, report.requests], [17, 16, 19], "pages, same and requests"), same(here.guide.seen.filter(one => one.status === 304).length, 16, "the number of 304"), whole(here), same(new Set(here.market().map(row => row.seen)).size, 1, "days in seen"));
});
await check("guest: busy, and then not", { fail: 2 }, async here => {
  const tired = new Set(["/beans/limu", "/beans/yafa", "/beans/decaf-nights"]); here.guide.set.answer = path => (tired.delete(path) ? { status: 500 } : undefined);      // once each
  return all(good(await here.night(4)), whole(here));
});
await check("guest: they say how long", {}, async here => {
  let told = 0; here.guide.set.answer = path => path === "/beans/limu" && !told ? ((told = Date.now()), { status: 429, headers: { "retry-after": "1" } }) : undefined;
  const report = await here.night(4), next = here.guide.seen.find(one => one.at > told && here.guide.seen.indexOf(one) > here.guide.seen.findIndex(two => two.status === 429));
  return all(good(report), next.at - told < 980 && \`the next request came after \${next.at - told} ms, and they said one second\`, same(next.path, "/beans/limu", "the next request"), whole(here));
});
for (const [name, answer] of [["in two hours", { status: 503, headers: { "retry-after": "7200" } }], ["no", { status: 403 }]]) {
  await check(\`guest: they say \${name}\`, {}, async here => {
    await here.night(4); const before = here.picture(); here.guide.seen.length = 0; here.bean("sidamo").price = 60;
    here.guide.set.answer = path => (path === "/beans/harari" ? answer : undefined); const report = await here.night(5);
    return all(bad(report, "stopped"), same(here.guide.seen.at(-1).path, "/beans/harari", "the last request"), same(here.asked("/beans/harari"), 1, "how often it was asked"), same(here.picture() === before, true, "the folder is as it was"));
  });
}
await check("guest: the website does not answer", { slow: 400 }, async ({ night, guide, files }) => { const report = await night(4, { timeout: 80 }); return all(report?.ok !== false && "ok should be false", !report.why && "there is no why", guide.seen.length > 3 && "asked too often", same(files().length, 0, "files")); });
await check("guest: one page has a fault of its own", {}, async here => {
  await here.night(4); const other = await startGuide(); here.bean("limu").price = 61;
  here.guide.set.answer = path => ({ "/beans/sidamo": { status: 302, headers: { location: other.url + "/beans/yafa" } }, "/beans/harari": { status: 200, body: "<h1>Harari</h1>" + "x".repeat(3_000_000) }, "/beans/yafa": { status: 302, headers: { location: "/beans/yafa" } } })[path];
  const report = await here.night(5), strangers = other.seen.length; await other.close();
  const day = id => here.market().find(row => row.id === id)?.seen;
  return all(good(report), same(report.failed?.length, 3, "the number of failed pages"), same(strangers, 0, "requests to the other website"), same(report.changes, ["limu: 59 -> 61"], "changes"), same(["sidamo", "harari", "yafa", "limu"].map(day), ["2027-01-04", "2027-01-04", "2027-01-04", "2027-01-05"], "the last day on which they were seen"), here.asked("/beans/yafa") > 8 && "round in a circle");
});

// what we believe
await check("data: a doubtful price goes into quarantine", {}, async here => {
  await here.night(4); here.bean("haraz-ismaili").price = 15; here.bean("bench-maji").price = 5; here.bean("yafa").price = 129; const report = await here.night(5), again = await here.night(6), row = here.market().find(one => one.id === "haraz-ismaili");
  return all(good(report), same(ids(report.quarantine), ["bench-maji", "haraz-ismaili"], "quarantine"), report.quarantine.some(one => !one.why) && "there is no reason", same([row?.price, row?.seen], [155, "2027-01-04"], "the row that we keep"), same(report.changes, ["yafa: 139 -> 129"], "changes"),
    same(here.history().filter(line => line.price < 20).length, 0, "doubtful prices in the history"), same(ids(again.quarantine), ["bench-maji", "haraz-ismaili"], "quarantine on the night after"), same(existsSync(join(here.folder, "quarantine.jsonl")), true, "quarantine.jsonl"));
});
await check("data: a person has looked at it", {}, async here => {
  await here.night(4); here.bean("yafa").price = 210; await here.night(5); const report = await here.night(6, { allow: ["yafa"] });
  return all(good(report), same([report.quarantine, report.changes], [[], ["yafa: 139 -> 210"]], "quarantine and changes"), whole(here));
});
await check("data: two prices on one page", { change: (path, html) => (path === "/beans/khawlani" ? html.replace('"price":"210.00"', '"price":"190.00"') : html) }, async here => { const report = await here.night(4); return all(good(report), same(ids(report.quarantine), ["khawlani"], "quarantine"), same(here.market().length, 16, "rows")); });
await check("data: a weight that we do not know", {}, async here => { here.bean("limu").weight = "25 g"; const report = await here.night(4); return all(good(report), same(ids(report.quarantine), ["limu"], "quarantine")); });
await check("data: an alarm, and nothing is written", {}, async here => {
  await here.night(4); const before = here.picture(); here.bean("yafa").price = 129;
  here.guide.set.change = (path, html) => html.replace(/<script type="application.*?<\\/script>/, "").replace(/<p class="price">.*?<\\/p>/, "<p>Sign in to see the price</p>");
  const one = await here.night(5), two = await here.night(6), still = here.picture() === before; here.guide.set.change = undefined; const three = await here.night(7);
  return all(bad(one, "alarm"), bad(two, "alarm"), same(still, true, "the folder is as it was"), good(three), same(three.changes, ["yafa: 139 -> 129"], "changes on the night after"), whole(here));
});
await check("data: an alarm when rows are missing, or all of them move", {}, async here => {
  await here.night(4); const list = here.guide.list.splice(5), one = await here.night(5); here.guide.list.push(...list); for (const bean of here.guide.list) if (bean.price) bean.price = Math.round(bean.price * 1.15); const two = await here.night(6);
  return all(bad(one, "alarm"), bad(two, "alarm"), same(here.history().length, 16, "lines in the history"));
});
await check("data: an alarm on the first night, when there are no prices", { data: false, change: (path, html) => html.replace(/<p class="price">.*?<\\/p>/, "") }, async ({ night, files }) => all(bad(await night(4), "alarm"), same(files().length, 0, "files")));
await check("data: the history has only what changed", {}, async here => {
  await here.night(4); await here.night(5); appendFileSync(join(here.folder, "history.jsonl"), '{"id":"yafa","at":"20'); here.bean("yafa").price = 129; here.bean("hufash").price = 130; here.bean("guji-natural").price = null;
  const report = await here.night(6, { now: new Date("2027-01-06T22:30:00Z") }), lines = here.history(), yafa = lines.filter(line => line.id === "yafa");
  return all(good(report), same(lines.length, 18, "whole lines"), same(yafa, [{ id: "yafa", at: "2027-01-04", price: 139, url: here.guide.url + "/beans/yafa" }, { id: "yafa", at: "2027-01-07", price: 129, url: here.guide.url + "/beans/yafa" }], "the lines for yafa"), same(sorted(report.changes), ["guji-natural: 79 -> ?", "hufash: ? -> 130", "yafa: 139 -> 129"], "changes"));
});
await check("data: new, and gone", {}, async here => {
  await here.night(4); here.guide.list.splice(here.guide.list.indexOf(here.bean("limu")), 1); here.guide.list.push({ ...here.bean("yafa"), name: "Jimma", slug: "jimma", price: 62 }); const report = await here.night(5);
  return all(good(report), same(sorted(report.changes), ["gone: limu", "new: jimma"], "changes"), whole(here));
});

// n8n
await check("message: one, signed, and only when there is news", {}, async here => {
  const first = await here.night(4), second = await here.night(5), none = here.mail.length; here.bean("yirgacheffe").price = 64; const third = await here.night(6), [one] = here.mail;
  return all(same([none, first.hook, second.hook], [0, "nothing new", "nothing new"], "messages on quiet nights"), same([here.mail.length, third.hook], [1, "sent"], "messages on the third night"), !one.real && "the signature is not right",
    same(one.data, { id: "market-2027-01-06", at: "2027-01-06", changes: ["yirgacheffe: 68 -> 64"], quarantine: [], compare: third.compare }, "the message"), same(third.compare, [{ item: "Yirgacheffe", ours: 120, lowest: 256, from: "Wadi Roasters", gap: -53 }, { item: "House blend", ours: 100, lowest: 125, from: "Blue Door", gap: -20 }], "compare"));
});
await check("message: n8n is down, and gets it on the next night", {}, async here => {
  await here.night(4); here.n8n.status = 503; here.bean("yafa").price = 129; const second = await here.night(5), tries = here.mail.length; here.n8n.status = 200; here.mail.length = 0; here.bean("sidamo").price = 60; const third = await here.night(6), after = await here.night(7);
  return all(good(second), same([second.hook, tries], ["kept", 3], "the night when it was down"), same(here.mail.map(one => [one.data.id, one.data.changes, one.real]), [["market-2027-01-05", ["yafa: 139 -> 129"], true], ["market-2027-01-06", ["sidamo: 64.5 -> 60"], true]], "what came later"), same([third.hook, after.hook], ["sent", "nothing new"], "hook"));
});
await check("message: n8n does not want it", {}, async here => { await here.night(4); here.n8n.status = 401; here.bean("yafa").price = 129; const report = await here.night(5); return all(good(report), same([report.hook, here.mail.length], ["kept", 1], "hook and tries")); });

console.log(\`\${results.filter(Boolean).length} of \${results.length}\`);
process.exitCode = results.every(Boolean) ? 0 : 1;`,
  doneIf: [
    B('‏`node check.mjs` يقول `34 of 34`، مرتين متتاليتين.', '`node check.mjs` says `34 of 34`, two times in a row.'),
    B('‏`fetch` إلى الموقع في `guest.mjs` وحده، ولا اسم وسم أو صنف HTML خارج `reader.mjs`.', 'Only `guest.mjs` has a `fetch` to the website, and there is no tag and no class of HTML outside of `reader.mjs`.'),
    B('لصقت `compare` في عقدة Code في n8n، وأعطت الجواب نفسه.', 'You pasted `compare` into a Code node in n8n, and it gave the same answer.'),
    B('شغّلت ليلة كاملة على `node guide.mjs`، ورأيت في `seen` ثانية بين كل صفحتين.', 'You ran a whole night against `node guide.mjs`, and saw in `seen` a second between each two pages.'),
    B('تشرح لغيرك لماذا لا تُحفظ بصمة صفحة ذهبت إلى الحجر.', 'You can explain to somebody why the fingerprint of a page that went into quarantine is not kept.'),
    B('كتبت صفحة واحدة: أي موقع حقيقي تريد زيارته، وماذا تقول شروطه و`robots.txt` فيه، وهل سألت أصحابه.', 'You wrote one page: which real website you want to visit, what its terms and its `robots.txt` say, and whether you asked its owners.')
  ],
  solution: B('أربعة ملفات، وكل واحد يجهل شيئاً: `guest` لا يعرف البن، و`reader` لا يعرف الشبكة، و`compare` لا يعرف من أين جاء السوق، و`watch` لا يعرف وسماً واحداً.\n\n**سبعة قرارات تستحق النظر:**\n\n1. **ثلاثة أنواع من الخطأ، لا نوع واحد.** ما يخص صفحة (`page`)، وما ينهي الليلة (`stop`)، وما ينتظر ثم يعيد. ‏`guest` يقررها، و`watch` لا تقرأ نص الخطأ.\n2. **البصمة تُحفظ مع صف مقبول فقط.** لو حفظنا بصمة صفحة في الحجر، لأجاب الموقع غداً «لم تتغير»، ولاختفى السعر الغريب من التقرير وهو ما زال هناك.\n3. **الإنذار قبل أول سطر يُكتب.** حتى ملف الحالة. وإلا كانت الليلة المكسورة الثانية تُقارن بالأولى، فتبدو طبيعية.\n4. **‏`seen` مع كل صف.** صفحة فشلت الليلة يبقى صفها، لكن بتاريخ آخر مرة رأيناها. فلا ندّعي أننا رأينا ما لم نره.\n5. **الرسالة تُكتب قبل أن تُرسل.** إلى `outbox`، ثم الإرسال، ثم الحذف. انقطاع بينهما يعني رسالة مرتين بالمعرّف نفسه، لا رسالة ضائعة. و`n8n` تتجاهل المعرّف المكرر كما في الأسبوع 14.\n6. **‏`READER` رقم للقارئ.** غيّرت `reader.mjs`؟ زد الرقم، فتُقرأ الصفحات كلها من جديد. بدونه تبقى صفوف الأمس كما قرأها القارئ القديم.\n7. **آخر سعر من التاريخ، لا من السوق.** سعر صار `null` ليلة ثم عاد بعشر قيمته: السوق لا يتذكر، والتاريخ يتذكر.\n\n**خطأ وقعنا فيه:** أول تشغيل للفاحص بدا عالقاً. بحثنا في الذاكرة والمعالج، وكان السبب سطر `Crawl-delay: 1` في الموقع، وبرنامجنا يطيعه: 17 ثانية لكل ليلة. حين يكون برنامجك «بطيئاً»، اسأل أولاً: هل طُلب منه ذلك؟\n\n**وما لا يفعله:** لا يزور المواقع معاً: موقع واحد لكل نداء، فنادِه لكل موقع ومعه مجلده. ولا يكمل ليلة انقطعت: يبدأ من جديد، والبصمات تجعلها خفيفة إن سبقتها ليلة ناجحة. ولا قفل فيه يمنع تشغيلين معاً: خذه من الأسبوع 23. ولا يحذف القديم من `quarantine.jsonl`. ويقرأ خريطة بسيطة، لا فهرس خرائط. ونفاد الكمية يظهر في `market.json`، لا في `changes`. و`403` على `robots.txt` نتوقف عندها، مع أن المعيار يسمح بالمتابعة: من قال «لا» للملف قد يقولها للباقي.',
        'Four files, and each of them does not know something: `guest` does not know coffee, `reader` does not know the network, `compare` does not know where the market came from, and `watch` does not know a single tag.\n\n**Seven decisions are worth a look:**\n\n1. **Three kinds of error, and not one.** What is about one page (`page`), what ends the night (`stop`), and what waits and repeats. `guest` decides that, and `watch` does not read the text of an error.\n2. **A fingerprint is kept only with a row that was accepted.** If we kept the fingerprint of a page in quarantine, the website would answer “not changed” tomorrow, and the strange price would vanish from the report while it is still there.\n3. **The alarm comes before the first line that is written.** Even before the file with the state. Otherwise the second broken night is compared with the first one, and looks normal.\n4. **A `seen` with each row.** When a page failed tonight its row stays, but with the date on which we last saw it. So we do not claim to have seen what we have not.\n5. **The message is written before it is sent.** Into the `outbox`, then sent, then removed. If it breaks in between, a message comes twice with the same id, and none is lost. And n8n leaves out an id that it knows, as in week 14.\n6. **`READER` is a number for the reader.** You changed `reader.mjs`? Add one, and all pages are read again. Without it the rows of yesterday stay as the old reader read them.\n7. **The last price comes from the history, and not from the market.** A price became a `null` for one night, and came back as a tenth: the market does not remember, and the history does.\n\n**A mistake that we made:** the first run of the checker seemed to hang. We looked at the memory and at the processor, and the reason was the line `Crawl-delay: 1` of the website, which our program obeyed: 17 seconds for each night. When your program is “slow”, first ask: did somebody ask it to be?\n\n**And what it does not do:** it does not visit websites together: one website for each call, so call it for each one, with a folder of its own. It does not go on with a night that was cut off: it begins again, and the fingerprints make that light if there was a good night before. There is no lock in it against two runs at once: take it from week 23. It does not remove old lines from `quarantine.jsonl`. It reads a simple map, and not an index of maps. A coffee that is sold out shows in `market.json`, and not in `changes`. And at a `403` for `robots.txt` we stop, although the standard allows to go on: whoever says no to that file may say it to the rest.'),
  solutionCode: `// ----- guest.mjs -----
// The guest: every request to the website goes through here. One at a time, with a pause after each answer.
import { setTimeout as sleep } from "node:timers/promises";

const MAX = 2_000_000;
export const stop = why => Object.assign(new Error(why), { stop: true });                     // not about one page: the night is over
const about = (page, why) => Object.assign(new Error(\`\${new URL(page).pathname}: \${why}\`), { page: true });

export function createGuest({ agent, gap, wait, maxWait, timeout }) {
  let until = 0, strikes = 0, pause = gap, requests = 0;
  async function once(url, etag) {
    requests++;
    const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(timeout), headers: { "user-agent": agent, ...(etag && { "if-none-match": etag }) } });
    const parts = []; let size = 0;
    for await (const part of response.body ?? []) { parts.push(part); size += part.length; if (size > MAX) throw about(url, \`more than \${MAX} bytes\`); }
    return { url, status: response.status, headers: response.headers, text: Buffer.concat(parts).toString("utf8") };
  }
  // → { url, status, headers, text }. An error with .stop ends the night, one with .page only this page
  async function get(url, { etag, hops = 0 } = {}) {
    for (;;) {
      await sleep(Math.max(0, until - Date.now()));
      let answer;
      try { answer = await once(url, etag); }
      catch (error) { if (error.page) throw error; answer = { status: 0, why: error.cause?.code ?? error.name }; }
      finally { until = Date.now() + pause; }
      const { status, headers } = answer, where = \`\${status || answer.why} for \${new URL(url).pathname}\`;
      if (status === 401 || status === 403) throw stop(\`stopped: they said no, \${where}\`);
      if (status === 0 || status === 429 || status >= 500) {
        const after = headers?.get("retry-after") ?? "", asked = /^\\d+$/.test(after) ? Number(after) * 1000 : Date.parse(after) - Date.now();
        const rest = asked > 0 ? asked : wait * 2 ** strikes;
        if (++strikes === 3 || rest > maxWait) throw stop(\`stopped: not tonight, \${where}\`);
        until = Date.now() + Math.max(pause, rest);
        continue;
      }
      strikes = 0;
      if (status < 300 || status === 304 || status >= 400) return answer;
      const to = URL.parse(headers.get("location") ?? "", url);
      if (to?.host !== new URL(url).host || hops === 4) throw about(url, \`sends us to \${to?.href ?? "nowhere"}\`);
      return get(to.href, { etag, hops: hops + 1 });
    }
  }
  return { get, slower(ms) { pause = Math.max(pause, ms); }, get requests() { return requests; } };
}

// the text of robots.txt → what it says to this program
export function readRobots(text, name) {
  const groups = [], maps = []; let group = null;
  for (const line of text.split(/\\r\\n|\\r|\\n/)) {
    const [, field, value] = line.replace(/#.*/, "").match(/^\\s*([\\w-]+)\\s*:\\s*(.*?)\\s*$/) ?? [], word = field?.toLowerCase();
    if (word === "sitemap") maps.push(value);
    else if (word === "user-agent") {
      if (!group || group.begun) groups.push((group = { names: [], rules: [], delay: 0, begun: false }));
      group.names.push(value.toLowerCase());
    } else if (group && word) {
      group.begun = true;
      if ((word === "allow" || word === "disallow") && value) group.rules.push({ allow: word === "allow", path: value });
      if (word === "crawl-delay") group.delay = Number(value) * 1000 || 0;
    }
  }
  const called = wanted => groups.filter(one => one.names.includes(wanted)), mine = called(name.toLowerCase()), use = mine.length ? mine : called("*");
  const rules = use.flatMap(one => one.rules).sort((a, b) => b.path.length - a.path.length || b.allow - a.allow);      // the longest first, and "allow" on a tie
  const fits = (rule, path) => new RegExp("^" + rule.replace(/[.+?^{}()|[\\]\\\\]/g, "\\\\$&").replaceAll("*", ".*").replace(/\\$(?!$)/g, "\\\\$")).test(path);
  return { maps, delay: Math.max(0, ...use.map(one => one.delay)), allows: path => rules.find(rule => fits(rule.path, path))?.allow ?? true };
}

// ----- reader.mjs -----
// The reader: the only file that knows what a page looks like. Text in, a row out. It asks for nothing and decides nothing.
import * as cheerio from "cheerio";

const clean = text => text.replace(/\\s+/g, " ").trim(), listOf = value => (value == null ? [] : Array.isArray(value) ? value : [value]);

// "68.00 SAR", "SAR 64.50", "٢٤٠٫٠٠ ر.س" → a number. No currency, or more than one number: null
export function money(text) {
  const plain = text.replace(/[٠-٩۰-۹]/g, digit => digit.charCodeAt(0) % 16).replaceAll("٫", ".").replaceAll("٬", ","), numbers = plain.match(/\\d[\\d,]*(\\.\\d+)?/g) ?? [];
  return /SAR|ر\\.?\\s?س|﷼|\\u20C1/.test(plain) && numbers.length === 1 ? Number(numbers[0].replaceAll(",", "")) : null;
}
function fromData($) {
  for (const script of $('script[type="application/ld+json"]').get()) {
    let data; try { data = JSON.parse($(script).html()); } catch { continue; }
    const product = listOf(data).flatMap(one => one?.["@graph"] ?? one).find(one => listOf(one?.["@type"]).includes("Product"));
    const offer = listOf(product?.offers)[0], price = offer?.price ?? offer?.lowPrice;
    if (price != null && offer.priceCurrency === "SAR") return Number(price);
  }
  return null;
}
// → { row, twice }, or null when this is not the page of a coffee. twice: the two prices of a page that does not agree with itself
export function read(html, url) {
  const $ = cheerio.load(html), article = $("main article").first();
  if (!article.length) return null;
  const beside = name => clean(article.find("th, dt").filter((i, el) => clean($(el).text()) === name).first().next().text());
  const shown = article.clone(); shown.find("del, s, table, dl").remove();
  const data = fromData($), page = money(clean(shown.text())), [, size, unit] = beside("Weight").match(/^([\\d.]+) ?(kg|g)$/) ?? [];
  const address = URL.parse($('link[rel="canonical"]').attr("href") ?? "", url) ?? new URL(url);
  return {
    row: { id: address.pathname.split("/").at(-1), name: clean($("h1").first().text()), roaster: beside("Roaster"), grams: unit ? Number(size) * (unit === "kg" ? 1000 : 1) : null, price: data ?? page, stock: beside("Stock") === "In stock", url: new URL(address.pathname, url).href },
    twice: data !== null && page !== null && data !== page ? [data, page] : null,
  };
}

// ----- compare.mjs -----
// Our coffees next to the market. No import, no clock, no network: this function can be pasted into a Code node as it is
export function compare(ours, market) {
  const kilo = ({ price, grams }) => Math.round((price / grams) * 100_000) / 100;
  return ours.map(({ item, like = [], ...bag }) => {
    const found = market.filter(row => like.includes(row.id) && row.stock && row.price !== null).sort((a, b) => kilo(a) - kilo(b) || a.id.localeCompare(b.id))[0];
    return { item, ours: kilo(bag), lowest: found ? kilo(found) : null, from: found?.roaster ?? null, gap: found ? Math.round((kilo(bag) / kilo(found) - 1) * 100) : null };
  });
}

// ----- watch.mjs -----
// The night: whom to visit, what to believe, what to keep, and whom to tell
import { createHmac } from "node:crypto";
import { appendFile, mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { compare } from "./compare.mjs";
import { createGuest, readRobots, stop } from "./guest.mjs";
import { read } from "./reader.mjs";

const READER = 1;                                            // one more whenever reader.mjs changes: then nothing is taken as "as last time"
const LIMITS = { grams: [250, 500, 1000], kilo: [40, 6000], jump: 0.4, rows: 0.8, empty: 0.1, moved: 0.5 };
const json = async (path, other) => readFile(path, "utf8").then(JSON.parse, () => other);
async function save(path, data) { await writeFile(path + ".new", JSON.stringify(data, null, 1)); await rename(path + ".new", path); }
const lines = text => text.split("\\n").flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });      // a broken line is stepped over

function problems({ row, twice }, before, looked) {
  const why = [], kilo = (row.price / row.grams) * 1000;
  if (!row.id || !row.name) why.push("no id or no name");
  if (!LIMITS.grams.includes(row.grams)) why.push(\`a weight of \${row.grams} g\`);
  if (twice) why.push(\`two prices on one page: \${twice.join(" and ")}\`);
  if (row.price === null) return why;
  if (!Number.isFinite(row.price)) why.push("the price is no number");
  else if (kilo < LIMITS.kilo[0] || kilo > LIMITS.kilo[1]) why.push(\`\${Math.round(kilo)} for a kilo\`);
  if (before && !looked && Math.abs(row.price - before) > before * LIMITS.jump) why.push(\`from \${before} to \${row.price} in one night\`);
  return why;
}
function alarm(rows, last) {
  if (!rows.length) return "not a single row";
  const empty = all => all.filter(row => row.price === null).length / all.length;
  if (!last.length) return empty(rows) > 0.5 ? "more than half of the rows have no price" : "";
  const old = new Map(last.map(row => [row.id, row.price])), known = rows.filter(row => old.has(row.id));
  if (rows.length < last.length * LIMITS.rows) return \`only \${rows.length} rows, and \${last.length} last time\`;
  if (empty(rows) > empty(last) + LIMITS.empty) return \`\${Math.round(empty(rows) * 100)}% have no price, and \${Math.round(empty(last) * 100)}% last time\`;
  if (known.filter(row => row.price !== old.get(row.id)).length > known.length * LIMITS.moved) return "more than half of the prices changed in one night";
  return "";
}
async function send(hook, secret, text, wait) {
  for (let tries = 0; tries < 3; tries++) {
    if (tries) await sleep(wait * 2 ** tries);
    const t = Math.floor(Date.now() / 1000), v1 = createHmac("sha256", secret).update(\`\${t}.\${text}\`).digest("hex");
    const status = await fetch(hook, { method: "POST", body: text, headers: { "content-type": "application/json", "x-signature": \`t=\${t},v1=\${v1}\` }, signal: AbortSignal.timeout(10_000) }).then(async response => (await response.body?.cancel(), response.status), () => 0);
    if (status >= 200 && status < 300) return true;
    if (status >= 400 && status < 500 && status !== 429) return false;                       // they understood, and do not want it: once is enough
  }
  return false;
}

export async function watch({ url, folder, agent, hook, secret, ours = [], allow = [], now = new Date(), gap = 1000, wait = 30_000, maxWait = 600_000, timeout = 15_000 }) {
  const at = new Date(now.getTime() + 3 * 3_600_000).toISOString().slice(0, 10);              // the day in Riyadh
  const guest = createGuest({ agent, gap, wait, maxWait, timeout }), path = name => join(folder, name), { host } = new URL(url);
  try {
    // 1. may we, and where
    const answer = await guest.get(new URL("/robots.txt", url).href).catch(error => { throw stop("robots: " + error.message); });
    const robots = readRobots(answer.status === 200 ? answer.text : "", agent.split("/")[0]);
    guest.slower(robots.delay);
    const map = await guest.get(robots.maps.find(one => URL.parse(one)?.host === host) ?? new URL("/sitemap.xml", url).href);
    if (map.status !== 200) throw stop(\`sitemap: \${map.status}\`);
    const wanted = [...map.text.matchAll(/<loc>\\s*(.*?)\\s*<\\/loc>/gs)].map(([, loc]) => URL.parse(loc.replaceAll("&amp;", "&"), url)).filter(one => one?.host === host && one.pathname.startsWith("/beans/"));

    // 2. the visit
    const last = await json(path("market.json"), []), old = await json(path("state.json"), {}), known = old.reader === READER ? old.pages : {};
    const prices = new Map(lines(await readFile(path("history.jsonl"), "utf8").catch(() => "")).map(line => [line.id, line.price]));
    const rows = new Map(), pages = {}, doubtful = [], failed = [], skipped = [], kept = new Set(); let same = 0;
    for (const address of new Set(wanted.map(one => one.href))) {
      const { pathname, search } = new URL(address), before = known[address], keep = () => { if (before) { kept.add(before.row.id); pages[address] = before; } };
      if (!robots.allows(pathname + search)) { skipped.push(pathname); keep(); continue; }
      let page;
      try { page = await guest.get(address, { etag: before?.etag }); } catch (error) { if (error.stop) throw error; failed.push(error.message); keep(); continue; }
      if (page.status === 304 && before) { same++; rows.set(before.row.id, { ...before.row, seen: at }); pages[address] = before; continue; }
      if (page.status === 404 || page.status === 410) continue;
      if (page.status !== 200) { failed.push(\`\${pathname}: \${page.status}\`); keep(); continue; }
      const found = read(page.text, page.url);
      if (!found) continue;                                                                   // a 200, and no coffee on it
      const { row } = found, why = problems(found, prices.get(row.id), allow.includes(row.id));
      if (why.length) { doubtful.push({ id: row.id, why: why.join("; "), row }); kept.add(row.id); if (before) pages[address] = before; continue; }
      rows.set(row.id, { ...row, seen: at }); pages[address] = { etag: page.headers.get("etag"), row };
    }

    // 3. do we believe the night as a whole?
    const bad = alarm([...rows.values()], last);
    if (bad) throw stop("alarm: " + bad);

    // 4. what is new, and only now the files
    const before = new Map(last.map(row => [row.id, row])), changes = [], news = [];
    for (const row of rows.values()) {
      if (last.length && !before.has(row.id)) changes.push("new: " + row.id);
      else if (last.length && before.get(row.id).price !== row.price) changes.push(\`\${row.id}: \${before.get(row.id).price ?? "?"} -> \${row.price ?? "?"}\`);
      if (row.price !== null && row.price !== prices.get(row.id)) news.push({ id: row.id, at, price: row.price, url: row.url });
    }
    for (const id of before.keys()) if (!rows.has(id) && !kept.has(id)) changes.push("gone: " + id);
    const market = [...rows.values(), ...last.filter(row => !rows.has(row.id) && kept.has(row.id))].sort((a, b) => a.id.localeCompare(b.id));
    const comparison = compare(ours, market), quarantine = doubtful.map(({ id, why }) => ({ id, why }));
    await mkdir(path("outbox"), { recursive: true });
    const text = all => all.map(one => JSON.stringify(one) + "\\n").join(""), whole = await readFile(path("history.jsonl"), "utf8").then(old => old === "" || old.endsWith("\\n"), () => true);
    if (news.length) await appendFile(path("history.jsonl"), (whole ? "" : "\\n") + text(news));
    if (doubtful.length) await appendFile(path("quarantine.jsonl"), text(doubtful.map(one => ({ at, ...one }))));
    if (changes.length || quarantine.length) await save(path(\`outbox/market-\${at}.json\`), { id: \`market-\${at}\`, at, changes, quarantine, compare: comparison });
    await save(path("market.json"), market);
    await save(path("state.json"), { reader: READER, pages });

    // 5. tell n8n, the oldest first. What is not accepted stays in the outbox for tomorrow
    let told = "nothing new";
    for (const name of (await readdir(path("outbox"))).filter(name => name.endsWith(".json")).sort()) {
      if (!(await send(hook, secret, JSON.stringify(await json(path("outbox/" + name))), wait))) { told = "kept"; break; }
      await rm(path("outbox/" + name)); told = "sent";
    }
    return { ok: true, at, pages: rows.size, same, requests: guest.requests, changes, quarantine, failed, skipped, compare: comparison, hook: told };
  } catch (error) {
    return { ok: false, at, requests: guest.requests, why: error.message };
  }
}`,
  pitfalls: [
    B('تكتب `watch.mjs` أولاً. لا تعرف بعدها هل الخطأ من الشبكة أم من القراءة أم من القرار.', 'Writing `watch.mjs` first. Then you do not know whether a mistake comes from the network, the reading or the deciding.'),
    B('ترى 304 خطأً لأن `response.ok` هي `false`. فتصبح كل صفحة لم تتغير صفحة فاشلة.', 'Taking a 304 for an error because `response.ok` is `false`. So each page that has not changed becomes a page that failed.'),
    B('تكتب الملفات صفاً بعد صف أثناء الزيارة. حين يأتي الإنذار يكون نصف الليلة المكسورة قد كُتب.', 'Writing the files row by row during the visit. When the alarm comes, half of the broken night is already written.'),
    B('تعتبر الصفحة التي فشلت محذوفة. فتصل إلى هدى رسالة `gone` عن بن ما زال يُباع.', 'Taking a page that failed for one that is gone. So Huda gets a message `gone` about a coffee that is still sold.'),
    B('تحسب التوقيع على كائن تحوّله إلى نص مرة ثانية للإرسال. وقّع النص الذي ترسله نفسه.', 'Signing one text and sending another, which was made from the object a second time. Sign the very text that you send.'),
    B('تجرّب على موقع حقيقي قبل `34 of 34`. الليالي المكسورة في التجارب كثيرة، وهو من يدفع ثمنها.', 'Trying it on a real website before `34 of 34`. There are many broken nights while you try, and that website pays for them.')
  ],
  test: [
    Q(B('ما أول طلب يرسله زاحف مهذب إلى موقع جديد؟', 'What is the first request of a polite crawler to a new website?'), [
      '`/robots.txt`',
      '`/sitemap.xml`',
      '`/`',
      '`/terms`'
    ], B('فيه ما يُطلب منك، وفيه غالباً عنوان الخريطة. والشروط تقرؤها أنت قبل البرنامج.', 'It has what they ask of you, and often the address of the map. The terms are read by you, before there is a program.')),
    Q(B('‏`robots.txt` يجيب 503. ماذا تفعل؟', '`robots.txt` answers with a 503. What do you do?'), [
      B('لا أزور شيئاً الليلة', 'I visit nothing tonight'),
      B('أزور كل شيء بلا قواعد', 'I visit everything, without rules'),
      B('أزور الصفحة الأولى فقط', 'I visit only the front page'),
      B('أستعمل قواعد موقع آخر', 'I use the rules of another website')
    ], B('القواعد موجودة ولا نعرفها، فنعاملها كمنع كامل. أما 404 فتعني: لا قواعد.', 'There are rules, and we do not know them, so we treat it as a full no. A 404 means that there are none.')),
    Q(B('‏`Disallow: /beans/` و`Allow: /beans/yafa`. هل تزور `/beans/yafa`؟', '`Disallow: /beans/` and `Allow: /beans/yafa`. Do you visit `/beans/yafa`?'), [
      B('نعم، القاعدة الأطول تفوز', 'yes, the longer rule wins'),
      B('لا، المنع يفوز دائماً على السماح', 'no, a disallow always wins'),
      B('لا، القاعدة الأولى تفوز', 'no, the first rule wins'),
      B('نعم، مرة واحدة في اليوم', 'yes, but once a day')
    ], B('الأطول أدق، فهو الذي يقرر. وعند التساوي يفوز السماح.', 'The longer one is more exact, so it decides. And when they are equal, the allow wins.')),
    Q(B('في الملف مجموعة `*` ومجموعة باسم برنامجك. أيهما لك؟', 'The file has a group `*`, and a group with the name of your program. Which is yours?'), [
      B('مجموعة اسمي وحدها', 'only the group with my name'),
      B('الاثنتان معاً دائماً', 'both of them, one after the other'),
      B('مجموعة `*` وحدها', 'only the group `*`'),
      B('الأقل في عدد القواعد', 'the one with fewer rules')
    ], B('اسمك موجود، فالكلام لك. و`*` لمن لم يُذكر اسمه.', 'Your name is there, so that is for you. The `*` is for those who are not named.')),
    Q(B('ماذا يجب أن يكون في `User-Agent`؟', 'What should be in the `User-Agent`?'), [
      B('اسم البرنامج وعنوان للتواصل', 'the name of the program, and how to reach you'),
      B('اسم متصفح معروف مع رقم نسخته', 'the name and the version of a well-known browser'),
      B('نص يتغير مع كل طلب', 'a text that changes with each request'),
      B('كلمة السر الخاصة بالموقع', 'the password for the website')
    ], B('من يرى زيارتك في السجل يعرف من يسأل، فيكتب إليك قبل أن يحظرك.', 'Whoever sees your visit in the log knows whom to ask, and writes to you before they block you.')),
    Q(B('المنتج في JSON-LD بـ155، وفي الصفحة بـ129. ماذا تكتب؟', 'The product is 155 in the JSON-LD, and 129 on the page. What do you write?'), [
      B('الاثنين، مع علامة «انظر»', 'both of them, with a mark “look”'),
      B('الأقل، فهو العرض الحالي غالباً', 'the lower one, for that is the offer'),
      B('المتوسط بين السعرين', 'the average of the two prices'),
      B('ما في JSON-LD دائماً', 'always what is in the JSON-LD')
    ], B('أحدهما نُسي، ولا تعرف أيهما. والاختيار بلا دليل اختراع.', 'One of them was forgotten, and you do not know which. To choose without evidence is to invent.')),
    Q(B('‏cheerio لم تجد السعر، وهو ظاهر في المتصفح. ما السبب الأرجح؟', 'cheerio does not find the price, and you see it in the browser. What is the likely reason?'), [
      B('رسمته جافاسكريبت بعد التحميل', 'JavaScript drew it after the page came'),
      B('لأن cheerio لا تقرأ الأرقام', 'because cheerio does not read numbers'),
      B('لأن الصفحة أطول من الحد المسموح', 'because the page is too long for it'),
      B('لأن المتصفح يترجم الصفحة', 'because the browser translates the page')
    ], B('افتح «مصدر الصفحة»: غير موجود فيه؟ إذن جاء من طلب آخر. ابحث عنه في Network.', 'Open the source of the page: it is not in there? Then it came with another request. Look for that in Network.')),
    Q(B('الصفحة العربية جاءت `�����`. ماذا تفحص أولاً؟', 'An Arabic page came as `�����`. What do you check first?'), [
      B('الـcharset في الرأس وفي الصفحة', 'the charset in the header and in the page'),
      B('الخط المثبت على الجهاز', 'the font that is installed on the computer'),
      B('لغة الموقع المختارة في المتصفح', 'the language of the website in the browser'),
      B('سرعة الاتصال بالموقع', 'the speed of the connection')
    ], B('البايتات سليمة، وقُرئت بالجدول الخطأ. ‏`windows-1256` ما زالت في مواقع قديمة.', 'The bytes are fine, and were read with the wrong table. Old websites still use `windows-1256`.')),
    Q(B('لماذا تبحث عن «القيمة بجانب `Weight`» لا عن «الخلية الثانية»؟', 'Why do you look for “the value next to `Weight`”, and not for “the second cell”?'), [
      B('لأن الترتيب يتغير بلا إنذار', 'because the order changes without a warning'),
      B('لأن الخلية الثانية أبطأ في القراءة', 'because the second cell is slower for cheerio'),
      B('لأن cheerio تعد من الصفر', 'because cheerio counts from zero'),
      B('لأن الجدول قد يكون فارغاً', 'because the table may be empty')
    ], B('صف جديد في الأعلى، فيصير الوزن اسم المحمصة. والاسم يبقى مع قيمته.', 'A new row at the top, and the weight becomes the name of the roaster. But a name stays with its value.')),
    Q(B('أي عنوانين هما الصفحة نفسها غالباً؟', 'Which two addresses are most likely the same page?'), [
      B('‏`/a?ref=7` و`/a`', '`/a?ref=7` and `/a`'),
      B('‏`/a?page=2` و`/a`', '`/a?page=2` and `/a`'),
      B('‏`/a?id=7` و`/a?id=8`', '`/a?id=7` and `/a?id=8`'),
      B('‏`/en/a` و`/ar/a`', '`/en/a` and `/ar/a`')
    ], B('‏`ref` يقول من أين جاء الزائر فقط. والبقية تغيّر ما يُعرض.', '`ref` only says where a visitor came from. The others change what is shown.')),
    Q(B('أين تحفظ أن العنوان «رأيناه»: قبل الزيارة أم بعدها؟', 'When do you write down that an address is “seen”: before the visit or after it?'), [
      B('عند دخوله القائمة', 'when it goes into the queue'),
      B('بعد قراءة الصفحة', 'after the page was read'),
      B('بعد حفظ الصف', 'after the row was saved'),
      B('في نهاية الزيارة كلها', 'at the end of the visit')
    ], B('بين الدخول والزيارة قد تجده في عشر صفحات أخرى.', 'Between going in and being visited, you may find it on ten other pages.')),
    Q(B('أي حد يحميك من تقويم لا ينتهي حتى لو نسيت كل شيء آخر؟', 'Which limit protects you from an endless calendar, even if you forgot all else?'), [
      B('أكبر عدد من الصفحات', 'the largest number of pages'),
      B('فحص اسم الموقع وحده', 'checking only the host'),
      B('راحة أطول بين الطلبات', 'a longer pause between requests'),
      B('حذف ما بعد `#`', 'removing what follows the `#`')
    ], B('هو الحد الذي لا يحتاج أن تتوقع الفخ. والباقي أدق، لكنه يعرف ما تعرفه أنت فقط.', 'It is the limit that need not foresee the trap. The others are more exact, but only know what you know.')),
    Q(B('اختفى عنوان من خريطة الموقع. ماذا تفعل بصفّه؟', 'An address is gone from the sitemap. What do you do with its row?'), [
      B('أكتب متى اختفى، وأبقي تاريخه', 'I write when it went, and keep its history'),
      B('أحذفه مع كل أسعاره السابقة', 'I delete it with all of its old prices'),
      B('أجعل سعره صفراً', 'I set its price to zero'),
      B('لا شيء، وأبقيه كأنه موجود', 'nothing, and keep it as if it were there')
    ], B('اختفاؤه خبر، وأسعاره السابقة ما زالت صحيحة لأيامها.', 'That it went is news, and its old prices are still right for their days.')),
    Q(B('الخادم يجيب ببطء شديد الليلة. ماذا يحدث لراحة تبدأ بعد **نهاية** الجواب؟', 'The server is very slow tonight. What happens to a pause that begins after the **end** of an answer?'), [
      B('يقل عدد طلباتك وحده', 'you send fewer requests by yourself'),
      B('يزيد عدد طلباتك وحده', 'you send many more requests by yourself'),
      B('يبقى العدد كما هو', 'the number stays as it is'),
      B('تتوقف الزيارة فوراً', 'the visit stops at once')
    ], B('الوقت بين طلبين = زمن الجواب + الراحة. فتصير أخف على من تعب.', 'The time between two requests is the answer plus the pause. So you become lighter for one who is tired.')),
    Q(B('‏429 مع `Retry-After: 120` في الصفحة 40. ماذا يفعل الباقي في الصف؟', 'A 429 with `Retry-After: 120` at page 40. What do the others in the line do?'), [
      B('ينتظر كله دقيقتين', 'they all wait for two minutes'),
      B('يكمل، وتنتظر الصفحة 40 وحدها', 'they go on, and only page 40 waits'),
      B('يكمل بنصف السرعة السابقة', 'they go on at half the speed'),
      B('يُلغى كله حتى الغد', 'they are all cancelled until tomorrow')
    ], B('الجواب عن سرعتك أنت، لا عن الصفحة 40. فمن بعدها ينتظر معها.', 'The answer is about how fast you are, and not about page 40. So those behind it wait with it.')),
    Q(B('لماذا لا تكفي `response.ok` مع الطلب المشروط؟', 'Why is `response.ok` not enough with a conditional request?'), [
      B('لأن 304 نجاح، و`ok` فيها `false`', 'because a 304 is a success, and its `ok` is `false`'),
      B('لأن `ok` تأتي متأخرة عن المحتوى', 'because `ok` comes later than the content'),
      B('لأن `ok` لا تعمل إلا في المتصفح', 'because `ok` only works inside of a real browser'),
      B('لأن 304 فيها `ok` تساوي `null`', 'because the `ok` of a 304 is a `null`')
    ], B('‏`ok` هي 200 إلى 299. و304 تقول: ما عندك ما زال صحيحاً.', '`ok` is 200 to 299. And a 304 says: what you have is still right.')),
    Q(B('صفحة فيها «الساعة الآن». ماذا عن ETag فيها؟', 'A page has “the time is now” on it. What about its ETag?'), [
      B('تتغير كل مرة، فلا توفر شيئاً', 'it changes each time, and saves nothing'),
      B('لا تتغير أبداً، فتخفي الجديد', 'it never changes, and hides what is new'),
      B('تتغير مرة كل يوم واحد فقط', 'it changes only once a day'),
      B('تمنع `fetch` من قراءة الصفحة', 'it stops `fetch` from reading the page')
    ], B('البصمة لكل الصفحة، لا للسعر. عندها قارن **الصف** بعد القراءة.', 'The fingerprint is for the whole page, and not for the price. Then compare the **row** after reading it.')),
    Q(B('غيّرت القارئ ليقرأ الوزن أيضاً، وكل الصفحات تجيب 304. ماذا تفعل؟', 'You changed the reader so that it reads the weight too, and all pages answer with a 304. What do you do?'), [
      B('أطلبها مرة بلا بصمات', 'I ask once without fingerprints'),
      B('أنتظر حتى تتغير الصفحات', 'I wait until all pages have changed'),
      B('أكتب الأوزان بيدي', 'I write the weights by hand'),
      B('أزيد الراحة بين الطلبات', 'I make the pause longer')
    ], B('الصفحة لم تتغير، لكن ما تأخذه منها تغيّر. فالصف المحفوظ صار ناقصاً.', 'The page has not changed, but what you take from it has. So the row that you kept is not complete any more.')),
    Q(B('تحويل من `qahwa.test` إلى `partner.test`. لماذا لا تتبعه؟', 'A redirect from `qahwa.test` to `partner.test`. Why do you not follow it?'), [
      B('لم أقرأ قواعد ذلك الموقع', 'I have not read the rules of that website'),
      B('لأن `fetch` لا تقدر عليه', 'because `fetch` is not able to follow it there'),
      B('لأن كل تحويل خطأ', 'because each redirect is an error'),
      B('لأنه يضيع ETag المحفوظة', 'because the kept ETag gets lost')
    ], B('موقع آخر، وشروط أخرى، وبيانات ليست ما طلبت. إنسان ينظر أولاً.', 'Another website, other terms, and data that you did not ask for. A person looks first.')),
    Q(B('أي سطر يقرأ `٢٤٠٫٥٠` على أنها 240.5؟', 'Which line reads `٢٤٠٫٥٠` as 240.5?'), [
      B('‏`Number` بعد تحويل العلامات', '`Number`, after turning the signs'),
      B('‏`Number(text)` على النص كما هو', '`Number(text)`, with the text as it is'),
      B('‏`parseFloat(text)` على النص كما هو', '`parseFloat(text)`, with the text as it is'),
      B('‏`text * 1` على النص كما هو', '`text * 1`, with the text as it is')
    ], B('جافاسكريبت لا تفهم إلا `0-9` والنقطة. والثلاثة الأخرى تعطي `NaN`.', 'JavaScript only understands `0-9` and the point. The other three give a `NaN`.')),
    Q(B('في الصفحة: `96.00 79.00 SAR`. ماذا تعيد دالة السعر الحذرة؟', 'The page says: `96.00 79.00 SAR`. What does a careful function for prices return?'), [
      '`null`',
      '`79`',
      '`96`',
      '`87.5`'
    ], B('رقمان، ولا تعرف أيهما السعر. اجعل القارئ يزيل المشطوب **قبل** أن يسأل.', 'There are two numbers, and it does not know which is the price. Let the reader remove the crossed-out one **before** it asks.')),
    Q(B('لماذا تقارن بسعر الكيلو؟', 'Why do you compare by the price for a kilo?'), [
      B('لأن الأكياس مختلفة الوزن', 'because the bags differ in weight'),
      B('لأن الكيلو أرخص دائماً', 'because a kilo is always cheaper'),
      B('لأن الضريبة على الكيلو', 'because the tax is for each kilo'),
      B('لأن المواقع تكتبه هكذا غالباً', 'because websites write it in that way')
    ], B('‏68 لربع كيلو أغلى من 240 لكيلو. والرقم على الكيس لا يقول ذلك.', '68 for a quarter of a kilo is more than 240 for a kilo. The number on the bag does not say so.')),
    Q(B('أين يذهب صف تغيّر سعره 90٪ في ليلة؟', 'Where does a row go whose price changed by 90% in one night?'), [
      B('إلى الحجر ومعه السبب', 'into quarantine, with the reason'),
      B('إلى السوق مع علامة حمراء', 'into the market, with a red mark'),
      B('إلى سلة المحذوفات', 'into the bin'),
      B('يُصلح ثم يُحفظ', 'it is repaired and then saved')
    ], B('قد يكون صحيحاً وقد يكون خطأ قراءة. وإنسان واحد يقرر في دقيقة.', 'It may be right, and it may be a reading mistake. One person decides that in a minute.')),
    Q(B('إنسان قال إن السعر الجديد صحيح. كيف يعرف البرنامج؟', 'A person said that the new price is right. How does the program know?'), [
      B('معرّف الصنف في قائمة `allow`', 'the id of the item is in the list `allow`'),
      B('يُرفع الحد إلى 100٪ للجميع', 'the limit is raised to 100% for all'),
      B('يُحذف الفحص من الكود', 'the check is removed from the code'),
      B('يُكتب السعر في الكود', 'the price is written into the code')
    ], B('استثناء واحد باسمه. ورفع الحد للجميع يفتح الباب لكل خطأ قادم.', 'One exception, by its name. Raising the limit for all opens the door to each mistake that is still to come.')),
    Q(B('لماذا لا تحفظ بصمة صفحة ذهبت إلى الحجر؟', 'Why do you not keep the fingerprint of a page that went into quarantine?'), [
      B('لتُقرأ وتُفحص غداً من جديد', 'so that it is read and checked again tomorrow'),
      B('لأن بصمتها غير صحيحة', 'because its fingerprint is not right'),
      B('لأن الموقع يمنع حفظها', 'because the website does not allow us to keep it'),
      B('لتوفير مساحة في ملف الحالة', 'to save some room in the file')
    ], B('مع البصمة يجيب الموقع 304، فيختفي الشك من التقرير وسببه باقٍ.', 'With the fingerprint the website answers with a 304, and the doubt vanishes from the report while its reason stays.')),
    Q(B('17 صفاً، وكلها بسعر 12.00. أي فحص يكشفها؟', '17 rows, and all of them cost 12.00. Which check finds that?'), [
      B('تكرار قيمة واحدة في الليلة', 'one value that is there again and again'),
      B('هل السعر رقم أم نص', 'whether the price is a number or a text'),
      B('عدد الصفوف مقارنة بأمس', 'the number of rows against yesterday'),
      B('حصة الأسعار الفارغة', 'the share of empty prices')
    ], B('كل صف سليم الشكل، والعدد صحيح، ولا شيء فارغ. لكن سوقاً بسعر واحد غير معقول.', 'Each row has the right form, the number is right, and nothing is empty. But a market with a single price is not likely.')),
    Q(B('ماذا تقول الصفحات المحفوظة، ولا يقوله الإنذار؟', 'What do saved pages tell you that the alarm does not?'), [
      B('أن تعديلي لم يكسر القديم', 'that my change did not break the old'),
      B('أن الموقع تغيّر الليلة', 'that the website changed tonight'),
      B('أن الأسعار ارتفعت', 'that the prices went up'),
      B('أن الخادم كان بطيئاً', 'that the server was slow')
    ], B('هي عن قارئك. والإنذار عن الموقع. تحتاج الاثنين.', 'They are about your reader. The alarm is about the website. You need both.')),
    Q(B('انقطعت الكهرباء أثناء إضافة سطر إلى JSONL. ماذا خسرت؟', 'The power went off while a line was added to a JSONL file. What did you lose?'), [
      B('السطر الأخير فقط', 'only the last line'),
      B('الملف كله', 'the whole file'),
      B('النصف الثاني منه', 'the second half of it'),
      B('السطر الأول فقط', 'only the first line')
    ], B('كل سطر يُقرأ وحده. تجاوز المكسور، وابدأ سطراً جديداً قبل الإضافة التالية.', 'Each line is read by itself. Step over the broken one, and begin a new line before you add the next.')),
    Q(B('ما الذي **لا** تأخذه من صفحة منتج عامة؟', 'What do you **not** take from a public page of a product?'), [
      B('أسماء من كتبوا التعليقات', 'the names of those who wrote reviews'),
      B('السعر والعملة', 'the price and the currency'),
      B('الوزن واسم المحمصة وبلد البن', 'the weight, the roaster and the country'),
      B('هل هو متوفر الآن', 'whether it is in stock now')
    ], B('بيانات ناس، ولا تحتاجها للسؤال «هل سعرنا معقول؟». وأسهل حماية لها ألا تأخذها.', 'They are data about people, and you do not need them for “is our price reasonable?”. The easiest protection is not to take them.')),
    Q(B('لماذا تُحفظ الرسالة في `outbox` قبل إرسالها؟', 'Why is the message kept in the `outbox` before it is sent?'), [
      B('لئلا تضيع إن انقطع كل شيء', 'so that it is not lost if everything breaks off'),
      B('لأن `fetch` تقرأ من ملف فقط', 'because `fetch` only reads a message from a file'),
      B('لأن التوقيع يحتاج إلى ملف', 'because a signature needs a file'),
      B('لتكون الرسالة أصغر حجماً', 'so that the message is smaller')
    ], B('الملفات حُفظت وفيها الجديد، فالليلة القادمة لن ترى خبراً. والرسالة هي الأثر الوحيد.', 'The files already have the new prices, so the next night sees no news. The message is the only trace.')),
    Q(B('‏n8n أجابت 401 على الرسالة. كم مرة تعيد الليلة؟', 'n8n answered the message with a 401. How often do you repeat it tonight?'), [
      B('ولا مرة', 'not at all'),
      B('مرتين', 'two times'),
      B('حتى تنجح', 'until it works'),
      B('كل دقيقة لساعة', 'each minute for an hour')
    ], B('السر خطأ أو التوقيع. الإعادة لا تصلح ذلك، وإنسان يصلحه غداً.', 'The secret or the signature is wrong. Repeating does not repair that, and a person does so tomorrow.')),
    Q(B('الصنف نفسه نفد عند أرخص بائع. ماذا يقول `compare`؟', 'The cheapest seller is sold out. What does `compare` say?'), [
      B('أرخص بائع عنده الصنف الآن', 'the cheapest seller who has it now'),
      B('السعر عند البائع الذي نفد عنده', 'the price of the one who is sold out'),
      B('‏`null` لكل المقارنة', 'a `null` for the whole comparison'),
      B('متوسط كل البائعين', 'the average of all sellers')
    ], B('لا ينافسك سعر لا يستطيع أحد أن يشتري به.', 'A price at which nobody can buy does not compete with you.')),
    Q(B('من يقرر أن `Guji Natural` عندنا هي `guji-natural` عندهم؟', 'Who decides that our `Guji Natural` is their `guji-natural`?'), [
      B('إنسان، مرة، في `like`', 'a person, once, in `like`'),
      B('تشابه حروف الاسمين', 'how alike the letters are'),
      B('أقرب سعر إلى سعرنا', 'the price that is nearest to ours'),
      B('الموقع في JSON-LD', 'the website, in its JSON-LD')
    ], B('مفتاح المقارنة يقترح، والإنسان يؤكد، والقرار يُحفظ فلا يُسأل مرتين.', 'A match key makes a proposal, a person confirms it, and the decision is kept, so that nobody is asked twice.')),
    Q(B('زاحفك «بطيء»: 17 ثانية لـ17 صفحة. ما أول شيء تفحصه؟', 'Your crawler is “slow”: 17 seconds for 17 pages. What do you check first?'), [
      B('‏`Crawl-delay` في `robots.txt`', 'the `Crawl-delay` in `robots.txt`'),
      B('ذاكرة الجهاز وسرعة المعالج فيه', 'the memory and the speed of the processor'),
      B('نسخة Node المثبتة', 'the version of Node'),
      B('حجم الصفحات بالبايت', 'the size of the pages in bytes')
    ], B('ثانية لكل صفحة بالضبط رقم مريب. غالباً طُلب منك ذلك، وأنت تطيع.', 'Exactly one second for each page is a suspicious number. Most likely somebody asked for it, and you obey.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst seen = new Set(["/a"]), queue = ["/a"], links = { "/a": ["/b", "/c", "/b"], "/b": ["/a", "/c"], "/c": [] };\nlet visits = 0;\nwhile (queue.length) {\n  visits++;\n  for (const link of links[queue.shift()]) if (!seen.has(link)) { seen.add(link); queue.push(link); }\n}\nconsole.log(visits);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst seen = new Set(["/a"]), queue = ["/a"], links = { "/a": ["/b", "/c", "/b"], "/b": ["/a", "/c"], "/c": [] };\nlet visits = 0;\nwhile (queue.length) {\n  visits++;\n  for (const link of links[queue.shift()]) if (!seen.has(link)) { seen.add(link); queue.push(link); }\n}\nconsole.log(visits);\n\n```'), ['3'], B('ثلاث صفحات، وكل واحدة مرة، مع أن `/b` و`/c` ظهرتا أكثر من مرة في الروابط.', 'Three pages, each of them once, although `/b` and `/c` came up in the links more than once.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst rules = [["Disallow", "/beans/"], ["Allow", "/beans/yafa"], ["Disallow", "/"]];\nconst path = "/beans/yafa";\nconst [word] = rules.filter(([, start]) => path.startsWith(start)).sort((a, b) => b[1].length - a[1].length)[0];\nconsole.log(word);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst rules = [["Disallow", "/beans/"], ["Allow", "/beans/yafa"], ["Disallow", "/"]];\nconst path = "/beans/yafa";\nconst [word] = rules.filter(([, start]) => path.startsWith(start)).sort((a, b) => b[1].length - a[1].length)[0];\nconsole.log(word);\n\n```'), ['Allow'], B('القواعد الثلاث تنطبق، والأطول `/beans/yafa` هي التي تقرر.', 'All three rules fit, and the longest one, `/beans/yafa`, decides.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst before = [139, 155, 68, null], now = [129, 155, null, 130];\nconst news = now.filter((price, i) => price !== null && price !== before[i]);\nconsole.log(news.join(" "));\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst before = [139, 155, 68, null], now = [129, 155, null, 130];\nconst news = now.filter((price, i) => price !== null && price !== before[i]);\nconsole.log(news.join(" "));\n\n```'), ['129 130'], B('‏155 لم تتغير، و`null` ليست سعراً فلا تُكتب. ويبقى تغيّر واحد وسعر جديد.', '155 has not changed, and a `null` is no price and is not written. One change and one new price are left.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst url = new URL("/beans/yafa?utm_source=list&page=2&ref=7#reviews", "https://qahwa.test");\nurl.hash = "";\nfor (const name of [...url.searchParams.keys()]) if (/^(utm_|ref$)/.test(name)) url.searchParams.delete(name);\nconsole.log(url.pathname + url.search);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst url = new URL("/beans/yafa?utm_source=list&page=2&ref=7#reviews", "https://qahwa.test");\nurl.hash = "";\nfor (const name of [...url.searchParams.keys()]) if (/^(utm_|ref$)/.test(name)) url.searchParams.delete(name);\nconsole.log(url.pathname + url.search);\n\n```'), ['/beans/yafa?page=2'], B('ذهب ما بعد `#` وعلامتا التتبع، وبقيت `page` لأنها تغيّر ما يُعرض.', 'What follows the `#` and the two marks for tracking are gone, and `page` stays, because it changes what is shown.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst ours = { price: 25, grams: 250 }, theirs = { price: 125, grams: 1000 };\nconst kilo = ({ price, grams }) => price / grams * 1000;\nconsole.log(Math.round((kilo(ours) / kilo(theirs) - 1) * 100));\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst ours = { price: 25, grams: 250 }, theirs = { price: 125, grams: 1000 };\nconst kilo = ({ price, grams }) => price / grams * 1000;\nconsole.log(Math.round((kilo(ours) / kilo(theirs) - 1) * 100));\n\n```'), ['-20'], B('‏100 مقابل 125 للكيلو، أي نحن أقل بـ20٪. والسالب يعني أرخص.', '100 against 125 a kilo, so we are 20% below. The minus means cheaper.'), {}),
    T(B('اكتب رقم الحالة الذي يعني «لم تتغير، عندك النسخة الصحيحة».', 'Write the number of the status that means “not changed, you have the right copy”.'), ['304'], B('يأتي بلا محتوى، جواباً على `If-None-Match` أو `If-Modified-Since`.', 'It comes without content, as the answer to an `If-None-Match` or an `If-Modified-Since`.'), {}),
    T(B('اكتب اسم السطر في `robots.txt` الذي يدل على خريطة الموقع (الكلمة قبل النقطتين).', 'Write the name of the line in `robots.txt` that points to the map of the website (the word before the colon).'), ['Sitemap', 'sitemap', 'Sitemap:', 'sitemap:'], B('بعده عنوان كامل، وقد يتكرر السطر. وهو خارج المجموعات، فيخص الجميع.', 'A whole address follows it, and there may be several of these lines. It is outside the groups, so it is for everyone.'), {}),
    T(B('اكتب قيمة `redirect` في `fetch` التي تجعلك ترى `location` ولا تتبعها.', 'Write the value of `redirect` in `fetch` with which you see the `location` and do not follow it.'), ['manual', '"manual"', '\'manual\''], B('ترى الرقم 301 أو 302 والعنوان، ثم تقرر أنت: الموقع نفسه أم موقع آخر.', 'You see the 301 or 302 and the address, and then you decide: the same website, or another one.'), {}),
    O(B('رتّب ليلة مراقب السوق.', 'Put a night of the market watch in order.'), [
      B('اقرأ `robots.txt`', 'read `robots.txt`'),
      B('خذ العناوين من الخريطة', 'take the addresses from the map'),
      B('زر كل صفحة ببصمتها', 'visit each page with its fingerprint'),
      B('افحص كل صف وحده', 'check each row by itself'),
      B('افحص الليلة كلها', 'check the night as a whole'),
      B('اكتب الملفات', 'write the files'),
      B('أرسل الخبر الموقّع', 'send the signed news')
    ], B('لا يُكتب شيء قبل الفحصين، ولا يُرسل شيء قبل أن يُكتب.', 'Nothing is written before the two checks, and nothing is sent before it is written.')),
    O(B('تغيّر تصميم الموقع، وانطلق الإنذار. رتّب ما تفعله.', 'The website has a new design, and the alarm went off. Put what you do in order.'), [
      B('افتح الصفحة وانظر ما تغيّر', 'open the page, and look at what changed'),
      B('احفظها مثالاً ومعها الجواب الصحيح', 'save it as an example, with the right answer'),
      B('شاهد القارئ يخطئ فيها', 'see the reader fail on it'),
      B('أصلح القارئ', 'repair the reader'),
      B('جرّبه على كل الأمثلة القديمة', 'try it on all of the old examples'),
      B('شغّل الليلة بلا بصمات', 'run the night without fingerprints')
    ], B('المثال قبل الإصلاح، فتعرف أن الإصلاح هو الذي نجح. والقديم ما زال يجب أن يُقرأ.', 'The example comes before the repair, so you know that it was the repair that helped. And the old pages must still be read.'))
  ]
};
