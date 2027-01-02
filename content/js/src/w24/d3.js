// JavaScript week 24, day 3 — a whole website: a queue and what was seen, one address for one page, fences against endless pages, the sitemap as a list, and a visit that can go on after it was cut off.
// Measured 2027-01-02 in Node 24 against guide.mjs. The examples take links with a small pattern, so that they run without packages; the text says that a real program uses cheerio for it.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('موقع كامل بلا ضياع', 'A whole website, without getting lost'),
  goal: B('تمشي في موقع كامل من باب واحد، وتزور كل صفحة مرة ولو كان لها عشرة عناوين، ولا تقع في صفحات لا تنتهي، وتستعمل خريطة الموقع حين توجد، وتكمل بعد الانقطاع من حيث وقفت.',
        'You walk through a whole website from one door, visit each page once even if it has ten addresses, do not fall into pages without an end, use the sitemap when there is one, and go on after a break from where you were.'),
  learn: [
    L(B('قائمة انتظار، ودفتر لما رأيت', 'A queue, and a book of what you have seen'),
      B('كل صفحة فيها روابط، وكل رابط صفحة فيها روابط. هذا هو **crawler**: يبدأ من باب واحد، ويمشي.\n\nوكله شيئان فقط:\n\n- **قائمة انتظار** (queue): عناوين لم نزرها بعد.\n- **دفتر** (`Set`): كل عنوان **دخل** القائمة يوماً.\n\n```js\nconst queue = [start], seen = new Set(queue);\nwhile (queue.length) {\n  const url = queue.shift();\n  // visit, and for each new link: seen.add(link); queue.push(link);\n}\n```\n\n**سجّل في الدفتر عند الدخول إلى القائمة، لا عند الزيارة.** صفحتان تشيران إلى `/beans/yafa` قبل أن تصل إليها، فتدخل القائمة مرتين، وتزورها مرتين.\n\n**ومن الأمام أم من الخلف؟** ‏`shift()` تأخذ الأقدم: تزور القريب من الباب أولاً (بالعرض). ‏`pop()` تأخذ الأحدث: تنزل في فرع واحد إلى آخره. للمواقع خذ الأول: إن توقفت في المنتصف، عندك الأهم.\n\n**والروابط في المثال بنمط صغير** ليعمل بلا حزم. في برنامجك: ‏`$("a[href]")` من cheerio، فهي تعرف `&amp;` في العنوان والتعليقات المخفية.\n\n**وما ليس صفحة:** ‏`mailto:` و`tel:` و`javascript:`. و`new URL(href, page)` تكمل النسبي، وترمي خطأ على التالف. ‏`URL.parse(href, page)` تعيد `null` بدل الخطأ.',
        'Each page has links, and each link is a page with links. That is a **crawler**: it begins at one door, and walks.\n\nAnd all of it is only two things:\n\n- A **queue**: addresses that we have not visited yet.\n- A **book** (a `Set`): each address that ever **went into** the queue.\n\n```js\nconst queue = [start], seen = new Set(queue);\nwhile (queue.length) {\n  const url = queue.shift();\n  // visit, and for each new link: seen.add(link); queue.push(link);\n}\n```\n\n**Write into the book when it goes into the queue, and not when you visit.** Two pages point to `/beans/yafa` before you get there, so it is in the queue twice, and you visit it twice.\n\n**And from the front or from the back?** `shift()` takes the oldest: you visit what is near the door first (in breadth). `pop()` takes the newest: you go down one branch to its end. For websites take the first: if you stop in the middle, you have what matters most.\n\n**And the example takes the links with a small pattern,** so that it runs without packages. In your program use `$("a[href]")` of cheerio, which knows an `&amp;` in an address, and comments that hide a link.\n\n**And what is no page:** `mailto:`, `tel:` and `javascript:`. `new URL(href, page)` completes a relative one, and throws an error for a broken one. `URL.parse(href, page)` returns a `null` in place of the error.'),
      `import { startGuide } from "./guide.mjs";

const linksOf = (html, page) => [...html.matchAll(/<a\\b[^>]*\\bhref="([^"]*)"/g)]
  .map(([, href]) => URL.parse(href, page)).filter(url => url?.protocol.startsWith("http"));

const guide = await startGuide(), start = guide.url + "/c/yemen";
const queue = [start], seen = new Set(queue), names = [];
while (queue.length && names.length < 12) {                        // 12 for now: the fences come later
  const page = queue.shift();
  const html = await (await fetch(page)).text();
  names.push(html.match(/<h1>(.*?)<\\/h1>/)?.[1] ?? "(no heading)");
  for (const { href, host } of linksOf(html, page)) {
    if (host !== new URL(start).host || seen.has(href)) continue;  // our website only, and each address once
    seen.add(href); queue.push(href);
  }
}
console.log(names.length, "visited,", queue.length, "are waiting");
console.log(names.join(" | "));
console.log("for Bani Matar:", guide.seen.map(one => one.path).filter(path => path.startsWith("/beans/bani-matar")));
await guide.close();`,
      B('كتبت `seen.add` بعد الزيارة. موقع من 200 صفحة صار 1,400 طلب، لأن كل صفحة تشير إلى القائمة نفسها.', 'You wrote `seen.add` after the visit. A website of 200 pages became 1,400 requests, for each page points to the same menu.'), { node: 1 }),
    L(B('عنوان واحد لكل صفحة', 'One address for each page'),
      B('في المثال السابق زرت Bani Matar مرتين، مع أن الدفتر يعمل. السبب: هذه كلها **الصفحة نفسها**:\n\n```text\n/beans/yafa\n/beans/yafa#reviews\n/beans/yafa?utm_source=list\n/beans/yafa/?ref=8f2a\n```\n\nللدفتر أربعة نصوص مختلفة. فاجعل لكل صفحة شكلاً واحداً **قبل** أن تسأل الدفتر. هذا **URL normalization**:\n\n- **احذف ما بعد `#`:** لا يصل إلى الخادم أصلاً.\n- **احذف علامات التتبع:** ‏`utm_*`، و`ref`، و`gclid`، و`fbclid`.\n- **رتّب المعاملات:** ‏`?a=1&b=2` و`?b=2&a=1` واحد. ‏`searchParams.sort()`.\n- **اسم الموقع** بحروف صغيرة، والمنفذ الافتراضي يُحذف: ‏`URL` تفعل هذا وحدها.\n\n**وما لا تلمسه بلا تجربة:** الشرطة في الآخر (`/yafa` و`/yafa/` قد تكونان صفحتين)، وحروف المسار الكبيرة، ومعامل لا تعرفه. ‏`?page=2` صفحة أخرى فعلاً! لذلك: **قائمة بما تحذفه**، لا «احذف كل المعاملات».\n\n**والموقع نفسه يقول لك:** ‏`<link rel="canonical" href="…">` هو العنوان الذي يريده صاحبه. اقرأه بعد الزيارة، وضعه في الدفتر أيضاً، واجعله مفتاح الصف في بياناتك.\n\n**وإعادة التوجيه:** طلبت `/beans/haraz` ووصلت إلى `/beans/haraz-ismaili`. سجّل الاثنين.',
        'In the last example you visited Bani Matar twice, although the book works. The reason: all of these are **the same page**:\n\n```text\n/beans/yafa\n/beans/yafa#reviews\n/beans/yafa?utm_source=list\n/beans/yafa/?ref=8f2a\n```\n\nFor the book they are four different texts. So give each page one form **before** you ask the book. That is **URL normalization**:\n\n- **Remove what follows the `#`:** it never gets to the server.\n- **Remove the marks for tracking:** `utm_*`, `ref`, `gclid`, `fbclid`.\n- **Sort the parameters:** `?a=1&b=2` and `?b=2&a=1` are one. `searchParams.sort()`.\n- **The host** in small letters, and the usual port removed: `URL` does that by itself.\n\n**And what you do not touch without a test:** the slash at the end (`/yafa` and `/yafa/` may be two pages), capital letters in the path, and a parameter that you do not know. `?page=2` really is another page! So keep **a list of what you remove**, and not “remove all parameters”.\n\n**And the website tells you itself:** `<link rel="canonical" href="…">` is the address that its owner wants. Read it after the visit, put it into the book as well, and let it be the key of the row in your data.\n\n**And redirects:** you asked for `/beans/haraz` and got to `/beans/haraz-ismaili`. Write down both.'),
      `import { startGuide } from "./guide.mjs";

const TRACKING = /^(utm_\\w+|ref|gclid|fbclid)$/;
function normal(address, base) {
  const url = new URL(address, base);
  url.hash = "";
  for (const name of [...url.searchParams.keys()]) if (TRACKING.test(name)) url.searchParams.delete(name);
  url.searchParams.sort();
  return url.href;
}
const at = "HTTPS://Qahwa.test:443/c/";
console.log(new Set(["/beans/yafa", "../beans/yafa#reviews", "/beans/yafa?utm_source=list", "/beans/yafa?ref=8f2a"].map(link => normal(link, at))));
console.log(normal("?sort=name&page=2&utm_medium=x", at));

async function crawl(start, one) {
  const queue = [one(start)], seen = new Set(queue);
  while (queue.length) {
    const page = queue.shift(), html = await (await fetch(page)).text();
    for (const [, href] of html.matchAll(/<a\\b[^>]*\\bhref="([^"]*)"/g)) {
      const link = one(href, page);
      if (/\\/(beans|c)\\/[^?]*(\\?page=\\d+|\\?utm_\\w+=\\w+|\\?ref=\\w+)?(#.*)?$/.test(link) && !seen.has(link)) { seen.add(link); queue.push(link); }
    }
  }
  return seen.size;
}
const guide = await startGuide();
for (const [name, one] of [["as written", (href, base) => new URL(href, base).href], ["one form  ", normal]]) {
  const before = guide.seen.length; await crawl(guide.url + "/c/ethiopia", one);
  console.log(name, guide.seen.length - before, "requests");
}
await guide.close();`,
      B('حذفت كل المعاملات «لننتهي منها». ‏`?page=2` صارت الصفحة الأولى، فجاءك خمسة أصناف من كل قسم، وكل شيء بدا سليماً.', 'You removed all parameters, “to be done with them”. `?page=2` became the first page, so you got five items out of each group, and all looked well.'), { node: 1 }),
    L(B('سياج حول الزيارة', 'A fence around the visit'),
      B('في الموقع صفحة `Tastings`، فيها رابط إلى الشهر القادم. وفي الشهر القادم رابط إلى الذي بعده. إلى سنة 9999. هذا **crawler trap**: صفحات لا نهاية لها، وكل واحدة عنوان جديد لم يره الدفتر.\n\nومثلها: ترتيب ومرشّحات تتجمع (`?color=…&size=…&sort=…`)، ورقم جلسة في كل رابط، ومسار يكبر: ‏`/a/b/a/b/a/b`.\n\n**فلا تمش بلا سياج. خمسة حدود معاً:**\n\n| الحد | مثال | ماذا يوقف |\n|---|---|---|\n| الموقع | `host` نفسه بالضبط | الخروج إلى الإنترنت كله |\n| ما يُسمح | ‏`/c/` و`/beans/` | السلة، والتقويم، والبحث |\n| `robots.txt` | قواعد الأمس | ما طلبوا تركه |\n| العمق | ثلاث خطوات من الباب | السلاسل الطويلة |\n| العدد | مئة صفحة | كل ما لم تفكر فيه |\n\n**والحد الثاني أهمها: قائمة بما تزوره، لا بما تتركه.** أنت تعرف ما تريد. ولا تعرف ما سيضيفونه غداً.\n\n**‏`host` لا نهاية النص:** ‏`evil-qahwa.test` تنتهي بـ`qahwa.test`، وليست هي.\n\n**والحد الذي بلغته خبر، لا نهاية عادية.** توقفت عند مئة والقائمة فيها تسعون؟ قل ذلك بصوت عالٍ: إما أن الموقع كبر، وإما أنك في فخ. والتقرير الذي يقول «100 صفحة، تم» يكذب.',
        'The website has a page `Tastings`, with a link to the next month. And the next month has a link to the one after it. Up to the year 9999. That is a **crawler trap**: pages without an end, and each one a new address that the book has not seen.\n\nAnd there are others: filters and orders that pile up (`?color=…&size=…&sort=…`), the number of a session in each link, and a path that grows: `/a/b/a/b/a/b`.\n\n**So do not walk without a fence. Five limits together:**\n\n| The limit | For example | What it stops |\n|---|---|---|\n| the website | exactly the same `host` | walking out into the whole internet |\n| what is allowed | `/c/` and `/beans/` | the cart, the calendar, the search |\n| `robots.txt` | the rules of day one | what they asked you to leave |\n| the depth | three steps from the door | long chains |\n| the number | a hundred pages | all that you did not think of |\n\n**And the second one matters most: a list of what you visit, and not of what you leave.** You know what you want. You do not know what they will add tomorrow.\n\n**The `host`, and not the end of the text:** `evil-qahwa.test` ends with `qahwa.test`, and is not the same.\n\n**And a limit that you reached is news, and no ordinary end.** You stopped at a hundred, and there are ninety in the queue? Say so aloud: either the website has grown, or you are in a trap. A report that says “100 pages, done” is lying.'),
      `import { startGuide } from "./guide.mjs";

async function crawl(start, { follow = () => true, depth = Infinity, pages = 100 }) {
  const { host } = new URL(start), queue = [{ url: start, steps: 0 }], seen = new Set([start]), visited = [];
  while (queue.length && visited.length < pages) {
    const { url, steps } = queue.shift(), html = await (await fetch(url)).text();
    visited.push({ path: new URL(url).pathname, steps });
    if (steps === depth) continue;
    for (const [, href] of html.matchAll(/<a\\b[^>]*\\bhref="([^"]*)"/g)) {
      const link = URL.parse(href, url);
      if (!link || link.host !== host || !follow(link)) continue;
      link.hash = ""; for (const name of ["utm_source", "ref"]) link.searchParams.delete(name);
      if (!seen.has(link.href)) { seen.add(link.href); queue.push({ url: link.href, steps: steps + 1 }); }
    }
  }
  return { visited, left: queue.length };
}
const guide = await startGuide(), count = (visited, start) => visited.filter(one => one.path.startsWith(start)).length;
const tell = (name, { visited, left }) => console.log(\`\${name}: \${visited.length} pages (\${count(visited, "/beans/")} beans, \${count(visited, "/tastings")} tastings), \${left ? \`STOPPED with \${left} waiting\` : "finished"}\`);

tell("no fence, at most 100  ", await crawl(guide.url + "/", {}));
const wanted = url => /^\\/(c|beans)\\/[\\w-]+$/.test(url.pathname) && !url.searchParams.has("sort");
tell("only what we want      ", await crawl(guide.url + "/", { follow: wanted }));
tell("and one step deep      ", await crawl(guide.url + "/", { follow: wanted, depth: 1 }));
await guide.close();`,
      B('تركت البرنامج يعمل في إجازة العيد. في التقويم وصل إلى سنة 2391، و40 ألف صفحة «لا شيء مخطط».', 'You left the program running over the holidays. In the calendar it got to the year 2391, with 40 thousand pages of “Nothing planned”.'), { node: 1 }),
    L(B('أو خذ القائمة جاهزة', 'Or take the list as it is'),
      B('مشينا في 23 صفحة لنجد 17 نوعاً. و`/sitemap.xml` فيها السبعة عشر في طلب واحد، مع يوم آخر تعديل. فابدأ بها، وامش فقط حين لا توجد.\n\n```xml\n<url><loc>https://…/beans/yafa</loc><lastmod>2026-12-21</lastmod></url>\n```\n\n**وقد تكون فهرساً:** ‏`<sitemapindex>` فيه عناوين خرائط أخرى. الواحدة حدها 50,000 عنوان و50 ميغابايت. فاقرأ الفهرس، ثم كل خريطة فيه.\n\n**و`lastmod` يقول من تزور الليلة.** احفظ آخر يوم رأيته لكل عنوان:\n\n- عنوان جديد، أو `lastmod` أحدث مما عندك: زره.\n- عنوان اختفى من الخريطة: لا تحذف الصف. اكتب «اختفى يوم كذا».\n- بلا `lastmod`: زره كل مرة.\n\n**ولا تصدّقه قبل أسبوع من التجربة.** ثلاث كذبات معروفة: تاريخ اليوم لكل الصفحات، وتاريخ لم يتغير منذ سنة والسعر تغيّر، وخريطة قديمة تنقصها الأصناف الجديدة. فزر كل شيء مرة في الأسبوع، وقارن.\n\n**وXML ليس HTML.** ‏cheerio تقرؤه بخيار: ‏`cheerio.load(xml, { xml: true })`. والنمط في المثال يكفي لخريطة بسيطة. و`&amp;` في العناوين تحتاج تحويلاً.',
        'We walked over 23 pages to find 17 coffees. And `/sitemap.xml` has all seventeen in one request, with the day of the last change. So begin with it, and walk only when there is none.\n\n```xml\n<url><loc>https://…/beans/yafa</loc><lastmod>2026-12-21</lastmod></url>\n```\n\n**And it may be an index:** a `<sitemapindex>` has the addresses of other maps. The limit for one is 50,000 addresses and 50 megabytes. So read the index, and then each map in it.\n\n**And `lastmod` says whom to visit tonight.** Keep the last day that you saw for each address:\n\n- A new address, or a `lastmod` that is newer than yours: visit it.\n- An address that has gone from the map: do not delete the row. Write “gone since this day”.\n- Without a `lastmod`: visit it each time.\n\n**And do not believe it before a week of trying.** There are three well-known lies: the date of today for all pages, a date that has not moved for a year while the price did, and an old map without the new items. So visit everything once a week, and compare.\n\n**And XML is not HTML.** cheerio reads it with an option: `cheerio.load(xml, { xml: true })`. The pattern in the example is enough for a simple map. And an `&amp;` in an address has to be turned back.'),
      `import { startGuide } from "./guide.mjs";

async function addresses(map, get, depth = 0) {
  const xml = await get(map), plain = text => text.trim().replaceAll("&amp;", "&");
  if (xml.includes("<sitemapindex")) {
    if (depth) throw new Error("an index inside an index");
    const maps = [...xml.matchAll(/<loc>(.*?)<\\/loc>/gs)].map(([, loc]) => plain(loc));
    return (await Promise.all(maps.map(one => addresses(one, get, 1)))).flat();
  }
  return [...xml.matchAll(/<url>(.*?)<\\/url>/gs)].map(([, one]) => ({ url: plain(one.match(/<loc>(.*?)<\\/loc>/s)[1]), day: one.match(/<lastmod>(.*?)<\\/lastmod>/s)?.[1].trim().slice(0, 10) ?? null }));
}
function tonight(now, known) {
  const old = new Map(Object.entries(known)), there = new Set(now.map(one => one.url));
  return { visit: now.filter(({ url, day }) => !old.has(url) || !day || day > old.get(url)).map(one => one.url), gone: [...old.keys()].filter(url => !there.has(url)) };
}
const guide = await startGuide(), name = url => url.split("/").at(-1);
const all = await addresses(guide.url + "/sitemap.xml", async url => (await fetch(url)).text());
console.log(all.length, "addresses in", guide.seen.length, "request");

const known = Object.fromEntries(all.map(({ url, day }) => [url, day]));       // what we kept last night
known[guide.url + "/beans/old-crop"] = "2026-11-02";
guide.list[3].changed = "2027-01-03";                                          // Harari has a new price
guide.list.push({ ...guide.list[0], name: "Jimma", slug: "jimma", changed: "2027-01-03" });
const { visit, gone } = tonight(await addresses(guide.url + "/sitemap.xml", async url => (await fetch(url)).text()), known);
console.log("tonight:", visit.map(name), "gone:", gone.map(name));
await guide.close();`,
      B('صدّقت `lastmod` من أول يوم. كان الموقع يكتبه يوم إنشاء الصفحة فقط، فبقيت أسعارك كما هي شهرين، بلا خطأ واحد.', 'You believed `lastmod` from the first day. The website only wrote the day on which the page was made, so your prices stood still for two months, without a single error.'), { node: 1 }),
    L(B('توقف، ثم أكمل من حيث وقفت', 'Stop, and go on from where you were'),
      B('800 صفحة، واحدة كل ثانية، وفي الدقيقة العاشرة انقطع النت. من أين تبدأ؟ إن كانت القائمة والدفتر في الذاكرة، فمن الصفر: 600 طلب آخر للموقع، بلا ذنب له.\n\n**احفظ الحالة بعد كل صفحة:** القائمة، والدفتر، وما وجدت. هذا **checkpoint** الذي عرفته في الأسبوع 19.\n\n**وبأي ترتيب؟** اكتب **النتيجة أولاً**، ثم احذف العنوان من القائمة. انقطع بينهما؟ تُزار الصفحة مرة ثانية، والصف يُكتب فوق نفسه. بالعكس: ضاعت صفحة ولا أحد يعرف.\n\n**فاجعل الكتابة مرتين كالكتابة مرة:** مفتاح الصف عنوان الصفحة، لا رقم جديد كل مرة.\n\n**والملف** يُكتب إلى اسم آخر ثم `rename`، كما في الأسبوع الماضي. وإلا كان ملف الحالة نفسه نصف ملف.\n\n**وما فشل؟** ثلاثة أنواع:\n\n- ‏404 أو 410: انتهت. اكتب «غير موجودة»، ولا تعد.\n- ‏503 أو مهلة: أعدها إلى **آخر** القائمة، مع عدد المحاولات. ثلاث، ثم سجّلها فاشلة.\n- خمس صفحات متتالية فاشلة: المشكلة ليست في الصفحات. **أوقف الزيارة كلها.**\n\n**ومتى تبدأ من جديد؟** حالة عمرها يومان ليست «تكملة»: الموقع تغيّر. اكتب في الملف متى بدأت، وارمه إن كان قديماً.',
        '800 pages, one each second, and in minute ten the connection broke. Where do you begin? If the queue and the book are in the memory, then from nothing: 600 more requests for the website, which did nothing wrong.\n\n**Keep the state after each page:** the queue, the book, and what you found. That is the **checkpoint** that you know from week 19.\n\n**And in which order?** Write **the result first**, and then take the address out of the queue. It broke in between? The page is visited a second time, and the row is written over itself. The other way round: a page is lost, and nobody knows.\n\n**So let writing twice be like writing once:** the key of the row is the address of the page, and not a new number each time.\n\n**And the file** is written under another name, and then a `rename`, as last week. Otherwise the file with the state is itself half a file.\n\n**And what failed?** There are three kinds:\n\n- 404 or 410: that is the end. Write “not there”, and do not repeat it.\n- 503 or a time limit: put it **at the end** of the queue, with the number of tries. Three, and then write it down as failed.\n- Five pages in a row that failed: the trouble is not in the pages. **Stop the whole visit.**\n\n**And when do you start afresh?** A state that is two days old is no “going on”: the website has changed. Write into the file when you began, and throw it away if it is old.'),
      `import { existsSync } from "node:fs";
import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { startGuide } from "./guide.mjs";

const FILE = "state.json", HOUR = 3_600_000;
async function load(urls, now) {
  const old = existsSync(FILE) ? JSON.parse(await readFile(FILE, "utf8")) : null;
  if (old && now - old.began < 12 * HOUR) return old;
  return { began: now, queue: urls.map(url => ({ url, tries: 0 })), rows: {} };
}
async function save(state) { await writeFile(FILE + ".new", JSON.stringify(state)); await rename(FILE + ".new", FILE); }

async function run(urls, { cutAfter = Infinity } = {}) {
  const state = await load(urls, Date.now()); let bad = 0, done = 0;
  while (state.queue.length) {
    const { url, tries } = state.queue[0], response = await fetch(url);
    if (response.ok) { state.rows[url] = (await response.text()).match(/<h1>(.*?)<\\/h1>/)[1]; bad = 0; }
    else if (response.status < 500) { state.rows[url] = null; bad = 0; }
    else {
      if (++bad === 5) throw new Error("five in a row: this is not about the pages");
      if (tries < 2) state.queue.push({ url, tries: tries + 1 }); else state.rows[url] = "failed";
    }
    state.queue.shift(); await save(state);                          // the row and the shorter queue, in one write
    if (++done === cutAfter) throw new Error("the power went off");
  }
  return Object.values(state.rows);
}
const guide = await startGuide(), urls = guide.list.slice(0, 8).map(bean => \`\${guide.url}/beans/\${bean.slug}\`);
await run(urls, { cutAfter: 5 }).catch(error => console.log(error.message, "after", guide.seen.length, "requests"));
guide.set.fail = 1;                                                  // and now one of them is busy for a moment
console.log((await run(urls)).join(", "));
console.log(guide.seen.length, "requests in all, for", urls.length, "pages and one 503");

await rm(FILE); guide.set.fail = 99;
await run(urls).catch(error => console.log(error.message, "- stopped after", guide.seen.length - 9, "requests"));
await rm(FILE); await guide.close();`,
      B('الموقع تعطل في الصفحة 40. البرنامج أكمل إلى 800، وسجّل 760 «فاشلة»، وأرسل 760 طلباً إلى خادم يحاول أن يقوم.', 'The website went down at page 40. The program went on to 800, wrote down 760 as “failed”, and sent 760 requests to a server that was trying to get up.'), { node: 1 })
  ],
  practice: [
    P('في المثال الأول غيّر `shift` إلى `pop`.', 'In the first example change `shift` into `pop`.', 'أي الصفحات جاءت أولاً الآن؟ وهل وصلت إلى كل أنواع اليمن؟', 'Which pages came first now? And did you get to all coffees from Yemen?'),
    P('ارسم على ورقة خريطة الموقع: الصفحات، والأسهم بينها.', 'Draw a map of the website on paper: the pages, and the arrows between them.', 'أين الدوائر؟ وأين السلسلة التي لا تنتهي؟', 'Where are the circles? And where is the chain that has no end?'),
    P('خذ عشرة روابط من متجر حقيقي، واكتب بجانب كل معامل: يُحذف أم يبقى.', 'Take ten links from a real shop, and write next to each parameter: remove it, or keep it.', 'كيف تتأكد من معامل لا تعرفه؟', 'How do you make sure about a parameter that you do not know?'),
    P('احذف `follow` من المثال الثالث وضع `depth: 2` فقط.', 'Remove `follow` from the third example, and use only `depth: 2`.', 'كم صفحة من التقويم؟ وهل وصلت إلى كل الأنواع؟', 'How many pages of the calendar? And did you get to all of the coffees?'),
    P('في مثال الإكمال، اجعل الانقطاع يأتي بعد كل صفحة واحدة، وشغّله ثماني مرات.', 'In the example that goes on, let it be cut off after each single page, and run it eight times.', 'كم طلباً وصل إلى الموقع في المجموع؟', 'How many requests did the website get in all?'),
    P('افتح `/sitemap.xml` في موقع كبير.', 'Open `/sitemap.xml` on a large website.', 'هل هي خريطة أم فهرس؟ وهل تصدّق `lastmod` فيها؟', 'Is it a map or an index? And do you believe the `lastmod` in it?')
  ],
  drills: [
    D(B('اكتب `normal(address, base)`: العنوان الكامل بشكل واحد، أو `null` إن لم يكن `http` أو `https` أو كان تالفاً. احذف `#…`، واحذف المعاملات `utm_…` و`ref` و`gclid` و`fbclid` (بلا فرق في حجم الحروف)، ورتّب الباقي. ولا تبق `?` وحيدة في الآخر. والشرطة الأخيرة والمعاملات الأخرى كما هي.', 'Write `normal(address, base)`: the whole address in one form, or `null` if it is not `http` or `https`, or is broken. Remove the `#…`, and the parameters `utm_…`, `ref`, `gclid` and `fbclid` (in capital or small letters), and sort the rest. And leave no lonely `?` at the end. A slash at the end and the other parameters stay as they are.'),
      `function normal(address, base) {
  return new URL(address, base).href.split("?")[0];
}`,
      { test: `const base = "https://qahwa.test/c/yemen?page=2";
expect(normal("/beans/yafa?utm_source=list#reviews", base), "https://qahwa.test/beans/yafa");
expect(normal("?page=3&UTM_Medium=x", base), "https://qahwa.test/c/yemen?page=3", "the page is another page");
expect(normal("../x/?b=2&a=1&ref=8f", base), "https://qahwa.test/x/?a=1&b=2", "sorted, and the slash stays");
expect(normal("HTTPS://QAHWA.test:443/A", base), "https://qahwa.test/A", "the path keeps its letters");
expect(normal("/x?reference=7&href=1", base), "https://qahwa.test/x?href=1&reference=7", "a longer name is another name");
expect(["mailto:hello@qahwa.test", "javascript:void(0)", "http://[broken", "tel:0500000000"].map(link => normal(link, base)), [null, null, null, null]);
expect(normal("/beans/yafa?", base), "https://qahwa.test/beans/yafa", "a lonely question mark");` },
      [B('‏`URL.parse(address, base)` تعيد `null` للتالف. وقبل الحذف انسخ الأسماء: ‏`[...url.searchParams.keys()]`.', '`URL.parse(address, base)` returns a `null` for a broken one. And copy the names before you delete: `[...url.searchParams.keys()]`.'), B('العلامة الوحيدة: ‏`if (!url.search) url.search = ""` تزيلها.', 'The lonely sign: `if (!url.search) url.search = ""` removes it.')],
      `function normal(address, base) {
  let url;
  try { url = new URL(address, base); } catch { return null; }
  if (!/^https?:$/.test(url.protocol)) return null;
  url.hash = "";
  for (const name of [...url.searchParams.keys()]) if (/^(utm_.*|ref|gclid|fbclid)$/i.test(name)) url.searchParams.delete(name);
  url.searchParams.sort();
  if (!url.search) url.search = "";
  return url.href;
}`),
    D(B('اكتب `crawl(start, links, { follow, depth, pages })`. ‏`await links(url)` تعيد روابط الصفحة كاملة. زر بالعرض (القريب أولاً)، وكل عنوان مرة، وما تقبله `follow(url)` فقط، وعلى بعد `depth` خطوات على الأكثر، و`pages` صفحة على الأكثر. أعد `{ visited, left }`: المزار بترتيبه، وعدد ما بقي ينتظر. ولا تسأل صفحة عند آخر العمق عن روابطها.', 'Write `crawl(start, links, { follow, depth, pages })`. `await links(url)` returns the links of a page as whole addresses. Visit in breadth (the near ones first), each address once, only what `follow(url)` accepts, at most `depth` steps away, and at most `pages` pages. Return `{ visited, left }`: what was visited in its order, and how many are still waiting. And do not ask a page at the last depth for its links.'),
      `async function crawl(start, links, { follow, depth, pages }) {
  const visited = [];
  async function visit(url) {
    visited.push(url);
    for (const link of await links(url)) if (!visited.includes(link)) await visit(link);
  }
  await visit(start);
  return { visited, left: 0 };
}`,
      { test: `const site = { a: ["b", "c", "x"], b: ["d", "a", "c"], c: ["d", "e"], d: ["a"], e: ["f"], f: ["g"], g: [], x: ["x1"] };
let asked = []; const links = async url => { asked.push(url); return site[url] ?? []; };
const all = { follow: () => true, depth: 99, pages: 99 };
expect(await crawl("a", links, { ...all, follow: url => !url.startsWith("x") }), { visited: ["a", "b", "c", "d", "e", "f", "g"], left: 0 }, "near ones first, and no x");
expect(asked.length, new Set(asked).size, "each page is asked once");
asked = [];
expect(await crawl("a", links, { ...all, depth: 1 }), { visited: ["a", "b", "c", "x"], left: 0 }, "one step");
expect(asked, ["a"], "who was asked for links");
expect(await crawl("a", links, { ...all, pages: 3 }), { visited: ["a", "b", "c"], left: 3 }, "three pages, and x, d, e are waiting");
const endless = async url => [String(Number(url) + 1)];
expect((await crawl("1", endless, { ...all, pages: 5 })).visited, ["1", "2", "3", "4", "5"], "a trap");` },
      [B('القائمة فيها `{ url, steps }`، والدفتر `Set` يُكتب فيه عند الدخول إلى القائمة.', 'The queue has `{ url, steps }`, and the book is a `Set` that is written when something goes into the queue.'), B('الصفحة التي بلغت `steps === depth` تُسجل مزارة، ثم `continue` قبل `links`.', 'A page with `steps === depth` is written down as visited, and then `continue` before `links`.')],
      `async function crawl(start, links, { follow, depth, pages }) {
  const queue = [{ url: start, steps: 0 }], seen = new Set([start]), visited = [];
  while (queue.length && visited.length < pages) {
    const { url, steps } = queue.shift();
    visited.push(url);
    if (steps >= depth) continue;
    for (const link of await links(url)) {
      if (seen.has(link) || !follow(link)) continue;
      seen.add(link);
      queue.push({ url: link, steps: steps + 1 });
    }
  }
  return { visited, left: queue.length };
}`),
    D(B('اكتب `tonight(map, known, today)`. ‏`map` قائمة `{ url, day }` من الخريطة (`day` قد تكون `null`). و`known` كائن: لكل عنوان `{ day, visited }`، أي آخر `lastmod` ويوم آخر زيارة. أعد `{ visit, gone }`. زر الجديد، وما `day` له أحدث، وما ليس له `day`، **وما مضى على زيارته سبعة أيام أو أكثر** مهما قالت الخريطة. و`gone` ما غاب عن الخريطة. والأيام نصوص مثل `2027-01-04`.', 'Write `tonight(map, known, today)`. The `map` is a list of `{ url, day }` from the sitemap (a `day` may be `null`). `known` is an object: for each address `{ day, visited }`, the last `lastmod` and the day of the last visit. Return `{ visit, gone }`. Visit what is new, what has a newer `day`, what has no `day`, **and what was visited seven or more days ago**, whatever the map says. And `gone` is what the map no longer has. The days are texts such as `2027-01-04`.'),
      `function tonight(map, known, today) {
  return { visit: map.filter(one => one.day !== known[one.url]?.day).map(one => one.url), gone: [] };
}`,
      { test: `const known = { a: { day: "2026-12-01", visited: "2027-01-03" }, b: { day: "2026-12-01", visited: "2027-01-03" }, c: { day: "2026-12-01", visited: "2026-12-28" }, d: { day: null, visited: "2027-01-03" }, e: { day: "2026-12-01", visited: "2026-12-29" }, z: { day: "2026-12-01", visited: "2027-01-03" } };
const map = [["a", "2026-12-01"], ["b", "2027-01-02"], ["c", "2026-12-01"], ["d", null], ["e", "2026-12-01"], ["f", "2020-01-01"]].map(([url, day]) => ({ url, day }));
expect(tonight(map, known, "2027-01-04"), { visit: ["b", "c", "d", "f"], gone: ["z"] }, "newer, seven days, no day, new");
expect(tonight([{ url: "a", day: "2026-11-01" }], { a: known.a }, "2027-01-04"), { visit: [], gone: [] }, "an older day is no news");
expect(tonight([], known, "2027-01-04").gone, ["a", "b", "c", "d", "e", "z"]);
expect(tonight(map, {}, "2027-01-04").visit.length, 6, "the first night");` },
      [B('النصوص بهذا الشكل تُقارن بـ`>` مباشرة. ولفرق الأيام: ‏`(new Date(today) - new Date(visited)) / 86_400_000`.', 'Texts of this form can be compared with `>` as they are. For a number of days: `(new Date(today) - new Date(visited)) / 86_400_000`.'), B('أربعة شروط بـ`||`، أولها `!known[url]`، فيحمي الباقي.', 'Four conditions with `||`, and the first one is `!known[url]`, which protects the others.')],
      `function tonight(map, known, today) {
  const age = visited => (new Date(today) - new Date(visited)) / 86_400_000;
  const due = ({ url, day }) => {
    const old = known[url];
    return !old || !day || day > old.day || age(old.visited) >= 7;
  };
  const there = new Set(map.map(one => one.url));
  return { visit: map.filter(due).map(one => one.url), gone: Object.keys(known).filter(url => !there.has(url)) };
}`),
    D(B('بعد كل صفحة تأتي نتيجة. اكتب `next(state, status)`: ‏`state` فيه `{ queue: [{ url, tries }], rows, bad }`، والصفحة هي الأولى في القائمة. أعد حالة **جديدة** ولا تغيّر القديمة. ‏2xx: ‏`rows[url] = "ok"` و`bad = 0`. و404 و410: ‏`"gone"` و`bad = 0`. وغيرها، ومنه 0 (انقطاع): ‏`bad + 1`، وإلى آخر القائمة بـ`tries + 1`، وفي المحاولة الثالثة `"failed"` بدل الإعادة. وإن وصلت `bad` إلى 5 أضف `stop: true`.', 'After each page there is a result. Write `next(state, status)`: the `state` has `{ queue: [{ url, tries }], rows, bad }`, and the page is the first in the queue. Return a **new** state, and do not change the old one. 2xx: `rows[url] = "ok"` and `bad = 0`. 404 and 410: `"gone"` and `bad = 0`. All others, and also 0 (no connection): `bad + 1`, and to the end of the queue with `tries + 1`; at the third try it is `"failed"` and is not repeated. And if `bad` gets to 5, add `stop: true`.'),
      `function next(state, status) {
  const { url } = state.queue.shift();
  state.rows[url] = status === 200 ? "ok" : "failed";
  return state;
}`,
      { test: `const state = (queue, more = {}) => ({ queue: queue.map(([url, tries = 0]) => ({ url, tries })), rows: {}, bad: 0, ...more });
const first = state([["a"], ["b"]], { bad: 2 });
expect(next(first, 200), { queue: [{ url: "b", tries: 0 }], rows: { a: "ok" }, bad: 0 });
expect(first, state([["a"], ["b"]], { bad: 2 }), "the old state is as it was");
expect(next(state([["a"]]), 410).rows, { a: "gone" });
expect(next(state([["a"], ["b"]]), 503), { queue: [{ url: "b", tries: 0 }, { url: "a", tries: 1 }], rows: {}, bad: 1 }, "to the end of the queue");
expect(next(state([["a", 2], ["b"]]), 0), { queue: [{ url: "b", tries: 0 }], rows: { a: "failed" }, bad: 1 }, "the third try");
expect(next(state([["a"]], { bad: 4 }), 429).stop, true, "five in a row");
expect("stop" in next(state([["a"]]), 503), false);
expect(next(state([["a"]]), 204).rows, { a: "ok" });` },
      [B('ابدأ بـ`const [page, ...rest] = state.queue`، فلا تلمس القائمة القديمة.', 'Begin with `const [page, ...rest] = state.queue`, and you do not touch the old queue.'), B('ثلاثة مخارج، كل واحد يعيد كائناً جديداً. و`...(bad === 5 && { stop: true })` تضيف الحقل عند الحاجة.', 'Three ways out, each with a new object. And `...(bad === 5 && { stop: true })` adds the field when it is needed.')],
      `function next(state, status) {
  const [page, ...rest] = state.queue;
  const done = word => ({ queue: rest, rows: { ...state.rows, [page.url]: word }, bad: 0 });
  if (status >= 200 && status < 300) return done("ok");
  if (status === 404 || status === 410) return done("gone");
  const bad = state.bad + 1, stop = bad >= 5 && { stop: true };
  if (page.tries >= 2) return { ...done("failed"), bad, ...stop };
  return { queue: [...rest, { url: page.url, tries: page.tries + 1 }], rows: state.rows, bad, ...stop };
}`),
    D(B('اكتب `canonical(html, url)`: العنوان الذي يريده صاحب الصفحة من `<link rel="canonical" href="…">`، كاملاً. ترتيب الخصائص قد يختلف. لا توجد، أو تالفة، أو تشير إلى موقع آخر (`host` مختلف)؟ أعد `url` نفسه بلا `#…`. و`&amp;` في العنوان هي `&`.', 'Write `canonical(html, url)`: the address that the owner of the page wants, from `<link rel="canonical" href="…">`, as a whole address. The order of the attributes may differ. There is none, it is broken, or it points to another website (another `host`)? Return the `url` itself, without the `#…`. And an `&amp;` in the address is an `&`.'),
      `function canonical(html, url) {
  return html.match(/<link rel="canonical" href="(.*)">/)[1];
}`,
      { test: `const url = "https://qahwa.test/beans/yafa?utm_source=list#reviews";
expect(canonical('<link rel="canonical" href="/beans/yafa">', url), "https://qahwa.test/beans/yafa");
expect(canonical('<link rel="icon" href="/i.png"><link href="https://qahwa.test/c/yemen?page=2&amp;lang=ar" rel="canonical" />', url), "https://qahwa.test/c/yemen?page=2&lang=ar", "another order, and an &amp;");
expect(canonical("<h1>Yafa</h1>", url), "https://qahwa.test/beans/yafa?utm_source=list", "none");
expect(canonical('<link rel="canonical" href="https://partner.test/yafa">', url), "https://qahwa.test/beans/yafa?utm_source=list", "another website");
expect(canonical('<link rel="canonical" href="http://[oops">', url), "https://qahwa.test/beans/yafa?utm_source=list", "broken");
expect(canonical('<link rel="canonical" href="">', url), "https://qahwa.test/beans/yafa?utm_source=list", "empty");` },
      [B('خذ كل `<link …>`، واختر التي فيها `rel="canonical"`، ثم اقرأ `href` منها.', 'Take each `<link …>`, choose the one with `rel="canonical"`, and then read the `href` of it.'), B('‏`URL.parse` أو `new URL` داخل `try`، ثم قارن `host`.', '`URL.parse`, or a `new URL` inside a `try`, and then compare the `host`.')],
      `function canonical(html, url) {
  const own = new URL(url);
  own.hash = "";
  const tag = [...html.matchAll(/<link\\b[^>]*>/gi)].map(([one]) => one).find(one => /\\brel="canonical"/i.test(one));
  const href = tag?.match(/\\bhref="([^"]*)"/i)?.[1].replaceAll("&amp;", "&");
  if (!href) return own.href;
  try {
    const wanted = new URL(href, url);
    return wanted.host === own.host ? wanted.href : own.href;
  } catch {
    return own.href;
  }
}`)
  ],
  code: [
    C(B('‏`crawl.mjs`: زحف بكل الحدود، يعمل مع أي قارئ صفحات', '`crawl.mjs`: a crawl with all of the limits, for any reader of pages'), `const TRACKING = /^(utm_.*|ref|gclid|fbclid)$/i;
export function normal(address, base) {
  const url = URL.parse(address, base);
  if (!url || !/^https?:$/.test(url.protocol)) return null;
  url.hash = "";
  for (const name of [...url.searchParams.keys()]) if (TRACKING.test(name)) url.searchParams.delete(name);
  url.searchParams.sort();
  return url.href;
}
// visit: async url => { links: ["…"], row: {…} or null }. An error with .again === false ends only this page
// follow: url => true for the pages that you want. report.why says how it ended
export async function crawl(start, { visit, follow, depth = 4, pages = 200, badInARow = 5 }) {
  const first = normal(start), { host } = new URL(first);
  const queue = [{ url: first, steps: 0, tries: 0 }], seen = new Set([first]);
  const report = { rows: [], failed: [], visits: 0, left: 0, why: "finished" };
  let bad = 0;
  while (queue.length) {
    if (report.visits === pages) { report.why = \`stopped at \${pages} pages\`; break; }
    const page = queue.shift(); report.visits++;
    try {
      const { links, row } = await visit(page.url);
      bad = 0;
      if (row) report.rows.push(row);
      if (page.steps === depth) continue;
      for (const href of links) {
        const url = normal(href, page.url);
        if (!url || seen.has(url) || new URL(url).host !== host || !follow(new URL(url))) continue;
        seen.add(url); queue.push({ url, steps: page.steps + 1, tries: 0 });
      }
    } catch (error) {
      if (error.again !== false && page.tries < 2) queue.push({ ...page, tries: page.tries + 1 });
      else report.failed.push({ url: page.url, why: error.message });
      if (error.again !== false && ++bad === badInARow) { report.why = \`stopped: \${bad} failures in a row\`; break; }
    }
  }
  return { ...report, left: queue.length };
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('crawler', 'برنامج يمشي من صفحة إلى صفحة عبر الروابط', 'a program that walks from page to page along the links', 'Our crawler visits 21 pages each night.'),
    W('frontier', 'العناوين التي وجدها الزاحف ولم يزرها بعد', 'the addresses that a crawler has found and not yet visited', 'There are 90 addresses in the frontier.'),
    W('canonical', 'العنوان الذي يختاره صاحب الصفحة لها', 'the address that the owner chose for a page', 'We use the canonical address as the key.'),
    W('crawler trap', 'صفحات لا تنتهي، كل واحدة تقود إلى أخرى', 'pages without an end, each of which leads to another', 'The calendar was a crawler trap.'),
    W('allowlist', 'قائمة بما يُسمح به، وكل ما عداها ممنوع', 'a list of what is allowed, while all else is not', 'The allowlist has two kinds of pages.'),
    W('lastmod', 'يوم آخر تعديل لصفحة في خريطة الموقع', 'the day of the last change of a page, in a sitemap', 'We do not trust lastmod before we have tested it.')
  ],
  read: [
    R('sitemaps.org: Protocol', 'https://www.sitemaps.org/protocol.html', 'اقرأ أوصاف الوسوم، وجزء Sitemap index', 'Read the descriptions of the tags, and the part about the sitemap index'),
    R('MDN: URLSearchParams', 'https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams', 'انظر إلى `delete` و`sort` و`keys`', 'Look at `delete`, `sort` and `keys`')
  ],
  challenge: B('ضع `crawl.mjs` مع `getPage` من أمس وقواعد `robots.txt` من أول أمس. ابدأ من `/`، واجمع الأنواع السبعة عشر كلها، بلا طلب واحد ممنوع، وبأقل من 25 طلباً. ثم أعد الشيء نفسه من الخريطة. اكتب جدولاً صغيراً: كم طلباً في كل طريقة، وأي أنواع فاتت كل واحدة حين تضيف نوعاً إلى `guide.list`.',
        'Put `crawl.mjs` together with `getPage` from yesterday, and the rules of `robots.txt` from the day before. Begin at `/`, and collect all seventeen coffees, without one request that is forbidden, and with fewer than 25 requests. Then do the same from the sitemap. Write a small table: how many requests each way takes, and which coffees each one misses when you add one to `guide.list`.'),
  quiz: [
    Q(B('متى يُكتب العنوان في الدفتر `seen`؟', 'When is an address written into the book `seen`?'), [
      B('حين يدخل القائمة', 'when it goes into the queue'),
      B('بعد أن تُزار الصفحة', 'after the page was visited'),
      B('حين تنجح الزيارة فقط', 'only when the visit succeeds'),
      B('في آخر الليل كله', 'at the end of the night')
    ], B('وإلا دخل العنوان نفسه القائمة مرات قبل أن يأتي دوره، وزرته كل مرة.', 'Otherwise the same address goes into the queue many times before its turn comes, and you visit it each time.')),
    Q(B('أي معامل تحذفه من العنوان بلا خوف؟', 'Which parameter can you remove from an address without fear?'), [
      '`utm_source=mail`',
      '`category=yemen`',
      '`language=ar`',
      '`product=118`'
    ], B('علامة لمن يحسب الزيارات، ولا تغيّر الصفحة. والباقي يختار أي صفحة تأتي.', 'It is a mark for those who count visits, and does not change the page. The others choose which page comes.')),
    Q(B('الزاحف زار 100 صفحة وتوقف عند الحد، وفي القائمة 90. ماذا يقول التقرير؟', 'The crawler visited 100 pages and stopped at the limit, with 90 in the queue. What does the report say?'), [
      B('توقف عند الحد، وبقي 90', 'stopped at the limit, with 90 left'),
      B('تم بنجاح، 100 صفحة', 'finished well, with 100 pages'),
      B('لا شيء، فهذا طبيعي', 'nothing, for this is normal'),
      B('فشل، وتُحذف النتائج', 'failed, and the results are deleted')
    ], B('الحد حماية، وبلوغه خبر: كبر الموقع، أو وقعت في فخ. وإنسان ينظر.', 'The limit is a protection, and reaching it is news: the website grew, or you are in a trap. And a person looks.')),
    Q(B('في الموقع تقويم، لكل شهر رابط إلى الذي بعده. ما أفضل حماية؟', 'The website has a calendar, and each month has a link to the next. What is the best protection?'), [
      B('قائمة بأنواع الصفحات التي أريدها', 'a list of the kinds of pages that I want'),
      B('دفتر `seen` أكبر من السابق', 'a book `seen` that is larger than before'),
      B('حذف المعاملات من كل العناوين', 'removing the parameters from all addresses'),
      B('مهلة أقصر لكل طلب وحده', 'a shorter time limit for each request')
    ], B('كل شهر عنوان جديد، فلا ينفع الدفتر. أما القائمة فلا تدخله أصلاً.', 'Each month is a new address, so the book does not help. The list never goes in there.')),
    Q(B('‏`lastmod` لكل الصفحات هو تاريخ اليوم، كل يوم. ماذا تفعل؟', 'The `lastmod` of all pages is the date of today, each day. What do you do?'), [
      B('لا أعتمد عليه هنا', 'I do not rely on it here'),
      B('أزور الصفحات مرتين', 'I visit the pages twice'),
      B('أزور الأولى فقط', 'I visit only the first one'),
      B('أطرح منه يوماً كل مرة', 'I take a day off it each time')
    ], B('لا يقول شيئاً عن التغيير. والخريطة ما زالت مفيدة قائمة عناوين.', 'It says nothing about a change. But the map is still useful as a list of addresses.')),
    Q(B('خمس صفحات متتالية أجابت 503. ماذا يفعل الزاحف؟', 'Five pages in a row answered with a 503. What does the crawler do?'), [
      B('يوقف الزيارة كلها', 'it stops the whole visit'),
      B('يكمل إلى آخر القائمة', 'it goes on to the end of the queue'),
      B('يزيد عدد الطلبات معاً', 'it sends more requests at once'),
      B('يحذف الصفحات الخمس', 'it deletes the five pages')
    ], B('المشكلة في الخادم، لا في الصفحات. وكل طلب آخر يؤخر عودته.', 'The trouble is with the server, and not with the pages. Each further request delays its return.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst url = new URL("../beans/yafa?b=2&a=1#top", "https://qahwa.test/c/yemen");\nurl.hash = "";\nurl.searchParams.sort();\nconsole.log(url.pathname + url.search);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst url = new URL("../beans/yafa?b=2&a=1#top", "https://qahwa.test/c/yemen");\nurl.hash = "";\nurl.searchParams.sort();\nconsole.log(url.pathname + url.search);\n\n```'), ['/beans/yafa?a=1&b=2'], B('‏`..` من `/c/yemen` تعيدك إلى الجذر. ثم حُذف `#top` ورُتبت المعاملات.', 'From `/c/yemen` the `..` takes you back to the root. Then the `#top` was removed, and the parameters sorted.'), {}),
    T(B('اكتب قيمة `rel` في الوسم الذي يقول فيه صاحب الصفحة أي عنوان هو الأصلي.', 'Write the value of `rel` in the tag with which the owner of a page says which address is the right one.'), ['canonical', 'rel="canonical"'], B('اقرأه بعد الزيارة، واجعله مفتاح الصف، فلا يتكرر البن بعنوانين.', 'Read it after the visit, and let it be the key of the row, so that no coffee is there twice with two addresses.'), {}),
    O(B('رتّب حياة رابط في الزاحف.', 'Put the life of a link in the crawler in order.'), [
      B('أكمله بعنوان الصفحة', 'complete it with the address of the page'),
      B('اجعله في شكل واحد', 'bring it into its one form'),
      B('اسأل السياج والدفتر', 'ask the fence and the book'),
      B('أدخله القائمة', 'put it into the queue'),
      B('زره حين يأتي دوره', 'visit it when its turn comes')
    ], B('الشكل الواحد قبل السؤال، وإلا لم يعرف الدفتر أنه رآه.', 'The one form comes before the question, or the book does not know that it has seen it.'))
  ]
};
