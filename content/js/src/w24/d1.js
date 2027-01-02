// JavaScript week 24, day 1 — before collecting: is it allowed, is there an easier door, robots.txt as RFC 9309 says, who you are, and how little is enough.
// Checked 2027-01-02: RFC 9309 (robots.txt), sitemaps.org, and the examples in Node 24 against guide.mjs, a small practice website of our own. General guidance, and no legal opinion.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('هل يجوز؟ وهل من باب أسهل؟', 'May I, and is there an easier door?'),
  goal: B('تعرف قبل أول سطر هل يجوز أن تجمع، وتجد الأبواب التي وُضعت للبرامج، وتقرأ `robots.txt` كما يقول المعيار، وتعرّف بنفسك بصدق، ولا تأخذ إلا ما تحتاجه.',
        'Before the first line you know whether you may collect, find the doors that were made for programs, read `robots.txt` as the standard says, say honestly who you are, and take no more than you need.'),
  learn: [
    L(B('أربعة أسئلة قبل أول سطر', 'Four questions before the first line'),
      B('عمر يريد كل صباح أسعار 17 نوعاً من البن عند خمس محامص، من موقع عام اسمه Qahwa Guide. لا دخول فيه، ولا كلمة سر. الكود يأخذ ساعة. والأسئلة تأخذ عشر دقائق، وتأتي أولاً.\n\n**1. ماذا تقول شروطهم؟** افتح صفحة Terms وابحث عن `automated` و`program` و«آلي». قالت لا؟ فالجواب لا. لم تقل شيئاً؟ رسالة قصيرة تسأل. في موقعنا تقول: برنامج للاستعمال الداخلي نعم، صفحة في كل ثانية، باسمك، وبلا التعليقات.\n\n**2. ماذا ستأخذ؟** السعر معلومة. والمقال والصورة عمل شخص: لا تنسخهما إلى موقعك. والأسماء والهواتف بيانات شخصية، يحميها النظام **ولو كانت منشورة**، ومنه نظام حماية البيانات الشخصية في السعودية.\n\n**3. كم ستثقل عليهم؟** احسب الطلبات في اليوم قبل أن تكتب. المثال يفعل ذلك.\n\n**4. هل من باب أسهل؟** ملف، أو API، أو رسالة إلى صاحب الموقع. الدرس القادم كله عنه.\n\n**وما وراء الدخول، أو المنع، أو CAPTCHA:** هذا ليس صفحة عامة. ولا تدر حوله.\n\nهذا إرشاد عام، لا رأي قانوني. عمل كبير أو تجاري؟ اسأل من يعرف الأنظمة.\n\n**واكتب الجواب.** سطر في `README`: متى قرأت الشروط، وماذا قالت. بعد سنة يسألك أحدهم «من سمح لنا؟».',
        'Each morning Omar wants the prices of 17 kinds of coffee from five roasters, from a public website called Qahwa Guide. There is no sign-in and no password. The code takes an hour. The questions take ten minutes, and come first.\n\n**1. What do their terms say?** Open the page Terms and search for `automated`, `program` and “scraping”. They say no? Then the answer is no. They say nothing? Ask in a short message. On our website they say: a program for your own use is fine, one page each second, with your name, and without the reviews.\n\n**2. What will you take?** A price is a fact. An article and a photo are somebody\'s work: do not copy them to your website. And names and phone numbers are personal data, which the law protects **even when they are published**; the Personal Data Protection Law in Saudi Arabia is one such law.\n\n**3. How heavy will you be for them?** Work out the requests for a day before you write. The example does that.\n\n**4. Is there an easier door?** A file, an API, or a message to the owner. The next lesson is all about it.\n\n**And what is behind a sign-in, a block or a CAPTCHA** is no public page. Do not walk around it.\n\nThis is general guidance, and no legal opinion. Is the work large, or for business? Ask somebody who knows the law.\n\n**And write the answer down.** One line in the `README`: when you read the terms, and what they said. In a year somebody asks you “who allowed us to?”.'),
      `const pages = 17 + 5;                          // the beans, and the lists that lead to them
const plans = { "each minute": 24 * 60, "each hour": 24, "each night": 1 };

for (const [name, visits] of Object.entries(plans)) {
  const requests = pages * visits, minutes = requests / 60;       // one request each second
  console.log(name.padEnd(12), String(requests).padStart(6), "requests a day,", minutes < 1440 ? \`\${minutes.toFixed(1)} minutes\` : "more than a day has");
}
console.log("How often does a price change? About once a week. So: each night.");`,
      B('شغّلت البرنامج كل دقيقة «لنعرف أولاً». موقع صغير على خادم صغير، فصار بطيئاً على زبائنه، وحظر عنوان المكتب كله.', 'You ran the program each minute, “so that we are the first to know”. It was a small website on a small server. It got slow for its own visitors, and they blocked the address of the whole office.'), { run: 'js' }),
    L(B('أبواب كُتبت للبرامج', 'Doors that were made for programs'),
      B('الصفحة كُتبت للعين. وكثير من المواقع وضع بجانبها شيئاً للبرامج، ولم يخبرك. ابحث بهذا الترتيب:\n\n| الباب | أين تجده | ماذا يعطيك |\n|---|---|---|\n| ملف أو API | ‏`Export` و`Developers` في أسفل الصفحة | كل شيء، بوعد |\n| **feed** | ‏`<link rel="alternate">` في `<head>` | أحدث ما عندهم |\n| **sitemap** | ‏`/sitemap.xml`، أو سطر في `robots.txt` | كل العناوين، ويوم آخر تعديل |\n| **JSON-LD** | ‏`<script type="application/ld+json">` داخل الصفحة | السعر والاسم كبيانات، لا كرسم |\n| ‏JSON داخلي | ‏DevTools ثم Network (الأسبوع الماضي) | بيانات نظيفة، بلا وعد |\n\n**‏JSON-LD هدية.** وضعه صاحب المتجر لمحركات البحث: رقم بلا عملة ملتصقة، و`InStock` بدل جملة. والتصميم يتغير، وهو يبقى غالباً.\n\n**وsitemap توفر نصف الزيارة:** عنوان لم يتغير `lastmod` له منذ أمس لا يحتاج زيارة. لكن جرّبها أولاً: بعض المواقع تكتب تاريخ اليوم لكل الصفحات.\n\n**والباب الأفضل إنسان.** «نستعمل أسعاركم كل صباح. هل ترسلونها ملفاً؟» سطران. وينجح هذا أكثر مما تظن، لأن الملف أخف عليهم أيضاً.',
        'A page is written for the eye. And many websites put something for programs next to it, and never told you. Look in this order:\n\n| The door | Where you find it | What it gives you |\n|---|---|---|\n| a file or an API | `Export` and `Developers` at the foot of the page | everything, with a promise |\n| a **feed** | `<link rel="alternate">` in the `<head>` | the newest that they have |\n| a **sitemap** | `/sitemap.xml`, or a line in `robots.txt` | all addresses, and the day of the last change |\n| **JSON-LD** | `<script type="application/ld+json">` inside the page | the price and the name as data, and not as a drawing |\n| internal JSON | DevTools, then Network (last week) | clean data, without a promise |\n\n**JSON-LD is a gift.** The owner put it there for search engines: a number without a currency stuck to it, and `InStock` in place of a sentence. The design changes, and this mostly stays.\n\n**And a sitemap saves half of the visit:** an address whose `lastmod` has not changed since yesterday needs no visit. But test it first: some websites write the date of today for all pages.\n\n**And the best door is a person.** “We use your prices each morning. Could you send them as a file?” Two lines. It works more often than you think, because a file is lighter for them too.'),
      `import { startGuide } from "./guide.mjs";

const guide = await startGuide(), get = async path => (await fetch(guide.url + path)).text();

const home = await get("/");
const feed = home.match(/<link rel="alternate" type="([^"]+)"[^>]* href="([^"]+)"/);
console.log("feed:   ", feed[1], feed[2]);
console.log("         the newest:", JSON.parse(await get(feed[2])).items[0]);

const robots = await get("/robots.txt"), map = robots.match(/^Sitemap:\\s*(\\S+)/mi)[1];
const urls = [...(await get(new URL(map).pathname)).matchAll(/<loc>(.*?)<\\/loc><lastmod>(.*?)<\\/lastmod>/g)];
console.log("sitemap:", urls.length, "pages,", urls.filter(([, , day]) => day >= "2026-12-20").length, "of them changed since 2026-12-20");

const bean = await get("/beans/gesha-village");
const data = JSON.parse(bean.match(/<script type="application\\/ld\\+json">(.*?)<\\/script>/s)[1]);
console.log("JSON-LD:", data.name, Number(data.offers.price), data.offers.priceCurrency, data.offers.availability.split("/").at(-1));
await guide.close();`,
      B('كتبت يومين من الأنماط لتخرج السعر من التصميم. وكان السعر في أعلى الصفحة نفسها، رقماً نظيفاً في JSON-LD.', 'You wrote patterns for two days to get the price out of the design. And the price was at the top of the same page, a clean number in the JSON-LD.'), { node: 1 }),
    L(B('‏`robots.txt`: ماذا يطلب الموقع؟', '`robots.txt`: what does the website ask for?'),
      B('ملف نصي واحد في جذر الموقع، يقول للبرامج أين لا تذهب. ليس قفلاً، بل **طلب** مكتوب، وله معيار منذ 2022: ‏RFC 9309.\n\n```text\nUser-agent: *\nDisallow: /people/\nAllow: /people/roasters\nDisallow: /*?sort=\n\nUser-agent: GreedyBot\nDisallow: /\n```\n\n**أي مجموعة لك؟** التي فيها اسم برنامجك، بلا فرق في حجم الحروف. لا توجد؟ فمجموعة `*`. ومن له مجموعة باسمه **لا يقرأ `*` أبداً**. ومجموعتان بالاسم نفسه تصيران واحدة.\n\n**وأي سطر يفوز؟** **الأطول**، لا الأول. ‏`/people/roasters` أطول من `/people/`، فهي مسموحة. والمتساويان: `Allow` يفوز. ولا سطر يطابق؟ مسموح.\n\n**والمطابقة من أول المسار،** ومعه ما بعد `?`. ‏`*` أي شيء، و`$` آخر العنوان: ‏`/*.pdf$`. و`/cart` تمنع `/cartoon` أيضاً!\n\n**وما ليس في المعيار:** ‏`Crawl-delay`. بعض البرامج يتجاهله. نحن لا: من كتب «ثانية» يريد ثانية.\n\n**و`Disallow:` فارغة** تعني: لا شيء ممنوع. وليست كـ`Disallow: /`، وهي كل شيء. حرف واحد بينهما.',
        'One text file at the root of the website tells programs where not to go. It is no lock, but a written **request**, and since 2022 there is a standard for it: RFC 9309.\n\n```text\nUser-agent: *\nDisallow: /people/\nAllow: /people/roasters\nDisallow: /*?sort=\n\nUser-agent: GreedyBot\nDisallow: /\n```\n\n**Which group is yours?** The one with the name of your program, in capital or small letters. There is none? Then the group `*`. And whoever has a group by name **never reads the `*`**. Two groups with the same name become one.\n\n**And which line wins?** The **longest**, and not the first. `/people/roasters` is longer than `/people/`, so it is allowed. Two of the same length: `Allow` wins. No line fits? It is allowed.\n\n**And it is matched from the start of the path,** with what comes after the `?`. A `*` is anything, and `$` is the end of the address: `/*.pdf$`. And `/cart` stops `/cartoon` too!\n\n**And what is not in the standard:** `Crawl-delay`. Some programs ignore it. We do not: whoever wrote “one second” wants one second.\n\n**And an empty `Disallow:`** means that nothing is forbidden. It is not like `Disallow: /`, which is everything. One letter lies between them.'),
      `const robots = \`
User-agent: *
Disallow: /people/
Allow: /people/roasters
Disallow: /*?sort=
Disallow: /cart

User-agent: GreedyBot     # we have met
Disallow: /
\`;
function rulesFor(text, bot) {
  const groups = []; let group = null, closed = true;
  for (const line of text.split(/\\r\\n|\\n|\\r/)) {
    const [, key, value] = line.replace(/#.*/, "").match(/^\\s*([\\w-]+)\\s*:\\s*(.*?)\\s*$/) ?? [];
    const name = key?.toLowerCase();
    if (name === "user-agent") {
      if (closed) groups.push(group = { names: [], rules: [] });           // after a rule, a new group begins
      closed = false; group.names.push(value.toLowerCase());
    } else if (group && (name === "allow" || name === "disallow")) {
      closed = true;
      if (value) group.rules.push({ allow: name === "allow", path: value });
    }
  }
  const mine = groups.filter(one => one.names.includes(bot.toLowerCase()));
  return (mine.length ? mine : groups.filter(one => one.names.includes("*"))).flatMap(one => one.rules);
}
function allowed(rules, path) {
  const fits = rule => new RegExp("^" + rule.path.replace(/[.+?^{}()|[\\]\\\\]/g, "\\\\$&").replaceAll("*", ".*").replace(/\\$(?!$)/g, "\\\\$")).test(path);
  const best = rules.filter(fits).sort((a, b) => b.path.length - a.path.length || b.allow - a.allow)[0];
  return best ? best.allow : true;
}
const ours = rulesFor(robots, "MokhaPrices");
for (const path of ["/beans/yafa", "/people/reem", "/people/roasters", "/c/yemen", "/c/yemen?sort=price", "/cartoon"]) console.log(allowed(ours, path) ? "yes" : "no ", path);
console.log("GreedyBot:", allowed(rulesFor(robots, "greedybot"), "/beans/yafa") ? "yes" : "no");`,
      B('قرأت أول سطر مطابق وتوقفت. الموقع سمح لك بـ`/people/roasters`، وأنت تركتها سنة. والعكس أسوأ: سطر منع طويل لم تره.', 'You took the first line that fits, and stopped. The website allows `/people/roasters`, and you left it out for a year. The other way round is worse: a long line that forbids, and you never saw it.'), { run: 'js' }),
    L(B('الملف لا يجيب. ومن أنت؟', 'The file does not answer. And who are you?'),
      B('البرنامج يطلب `robots.txt` أول شيء. والجواب ليس 200 دائماً. المعيار يقول ماذا يعني كل رقم:\n\n| الجواب | المعنى |\n|---|---|\n| ‏200 | اقرأ القواعد واتبعها |\n| ‏404 وكل 4xx | لا ملف، فلا قواعد: لك أن تزور |\n| ‏5xx، أو لا جواب | **لا تزر شيئاً الآن.** الموقع متعب، أو القواعد موجودة ولم تصل |\n\nالثالث يفاجئ الناس. ‏`catch { return [] }` تحوّل «لا أعرف» إلى «كل شيء مسموح».\n\n**واحفظ الملف يوماً، لا أكثر.** لا تطلبه قبل كل صفحة، ولا تعمل بنسخة من الشهر الماضي.\n\n**وقل من أنت.** ‏`fetch` في Node تقول عن نفسها `node` فقط. صاحب الموقع يرى ألف طلب من `node`، فماذا يفعل؟ يحظر. فاكتب اسماً وصفحة:\n\n```js\nheaders: { "user-agent": "MokhaPrices/1.0 (+https://mokha.test/bot)" }\n```\n\n- الاسم حروف و`-` و`_` فقط، وهو نفسه الذي تبحث عنه في `robots.txt`.\n- الصفحة تقول: من، ولماذا، وكم مرة، وكيف توقفوننا.\n\n**ولا تلبس قناع Chrome.** نصائح كثيرة تقول: ضع user-agent متصفح كي لا تُحظر. هذا كذب على صاحب البيت. والحظر بعده يكون لك ولكل من يشبهك. والاسم الصادق يعطيه بديلاً عن الحظر: أن يراسلك.',
        'The program asks for `robots.txt` before anything else. And the answer is not always a 200. The standard says what each number means:\n\n| The answer | What it means |\n|---|---|\n| 200 | read the rules, and follow them |\n| 404 and every 4xx | no file, so no rules: you may visit |\n| 5xx, or no answer | **visit nothing now.** The website is in trouble, or there are rules and they did not arrive |\n\nThe third one surprises people. A `catch { return [] }` turns “I do not know” into “all is allowed”.\n\n**And keep the file for a day, and not longer.** Do not ask for it before each page, and do not work with a copy from last month.\n\n**And say who you are.** In Node, `fetch` only says `node` about itself. The owner of the website sees a thousand requests from `node`, and does what? Blocks it. So write a name and a page:\n\n```js\nheaders: { "user-agent": "MokhaPrices/1.0 (+https://mokha.test/bot)" }\n```\n\n- The name has letters, `-` and `_` only, and it is the one that you look for in `robots.txt`.\n- The page says: who, why, how often, and how to stop us.\n\n**And do not put on the mask of Chrome.** Much advice says: use the user-agent of a browser, so that you are not blocked. That is lying to the owner of the house. And the block that follows is for you and for everybody who looks like you. An honest name gives them another way than blocking: writing to you.'),
      `import { startGuide } from "./guide.mjs";

const AGENT = "MokhaPrices/1.0 (+https://mokha.test/bot)";
const ask = url => fetch(url, { headers: { "user-agent": AGENT }, signal: AbortSignal.timeout(5_000) });

// the text of the rules, "" for no rules, or an error: then we stay at home
async function robotsOf(site) {
  const response = await ask(site + "/robots.txt").catch(error => { throw new Error(\`no robots.txt (\${error.cause?.code ?? error.name}), so no visit\`); });
  if (response.ok) return response.text();
  if (response.status >= 400 && response.status < 500) return "";
  throw new Error(\`robots.txt answered \${response.status}, so no visit\`);
}
for (const robots of [undefined, 404, 503]) {
  const guide = await startGuide({ robots });
  console.log(robots ?? 200, "->", await robotsOf(guide.url).then(text => text ? text.split("\\n")[0] : "no rules", error => error.message));
  if (!robots) { await fetch(guide.url + "/"); console.log("they saw:", guide.seen.map(one => one.agent)); }
  await guide.close();
}
const gone = await startGuide(); await gone.close();
console.log("switched off ->", await robotsOf(gone.url).catch(error => error.message));`,
      B('الخادم كان يعيد التشغيل، فأجاب `robots.txt` بـ503. فهم البرنامج «لا قواعد»، وزار كل شيء في أسوأ دقيقة ممكنة.', 'The server was just starting again, and `robots.txt` answered a 503. The program took that for “no rules”, and visited everything in the worst minute there is.'), { node: 1 }),
    L(B('خذ القليل، واكتب من أين', 'Take little, and write down from where'),
      B('الصفحة أمامك، وفيها عشرون شيئاً. الإغراء: «لنحفظ كل شيء، ربما ينفع». لا.\n\n**قائمة ما تأخذه، لا ما تتركه.** ‏`{ id, name, price, stock }`. ما ليس في القائمة لا يدخل. غداً يضيفون في الصفحة اسم البائع وهاتفه، ولن يصلا إليك.\n\n| خذ | اترك |\n|---|---|\n| السعر، والوزن، والتوفر | اسم كاتب التعليق وهاتفه |\n| رقم المنتج عندهم | الوصف الطويل والصور |\n| عنوان الصفحة | الصفحة كلها «للأرشيف» |\n\nما لا تملكه لا يتسرب منك. وحفظ اسم ريم «لأنه كان في الصفحة» يجعلك مسؤولاً عنه.\n\n**ولكل سطر مصدر ووقت.** ‏`source` و`at`. هذا هو **provenance**: من أين جاء الرقم. هدى تسأل بعد شهر: «من قال إن الحراز بـ155؟». والجواب عنوان ويوم، لا «البرنامج».\n\n**وقل ما هو.** «سعر معروض في موقع عام»، لا «سعر المورّد». المعروض قد يكون قديماً، وبلا ضريبة، ولوزن آخر. يوم خميس اشترت سارة بسعر من ملف، ولم يكن أحد يعرف أنه عمره شهران.\n\n**ومتى ينتهي؟** سعر من السنة الماضية لا يفيد في الشراء. اكتب كم تحفظ، واحذف ما زاد.',
        'The page is in front of you, and there are twenty things on it. It is tempting: “let us keep everything, it may be useful”. No.\n\n**Write a list of what you take, and not of what you leave.** `{ id, name, price, stock }`. What is not on the list does not get in. Tomorrow they add the name and the phone of the seller to the page, and those will not reach you.\n\n| Take | Leave |\n|---|---|\n| the price, the weight, the stock | the name and the phone of who wrote a review |\n| their number of the product | the long description and the photos |\n| the address of the page | the whole page “for the archive” |\n\nWhat you do not have cannot leak from you. And keeping Reem\'s name “because it was on the page” makes you answer for it.\n\n**And each row has a source and a time.** `source` and `at`. That is **provenance**: where a number comes from. In a month Huda asks: “who says that Haraz costs 155?”. The answer is an address and a day, and not “the program”.\n\n**And say what it is.** “A price shown on a public website”, and not “the price of the supplier”. What is shown may be old, without VAT, and for another weight. One Thursday Sara bought at a price from a file, and nobody knew that it was two months old.\n\n**And when does it end?** A price of last year does not help with buying. Write down how long you keep it, and delete the rest.'),
      `const found = {                                       // all that the page had
  id: "QG-109", name: "Haraz & Ismaili", price: 155, stock: true,
  description: "Grown on terraces at 2,300 metres, with notes of …",
  review: { by: "Reem A.", phone: "0500000000", text: "Best with a V60." },
};
const WANTED = ["id", "name", "price", "stock", "weight"];

function row(found, source, at) {
  const kept = Object.fromEntries(WANTED.map(name => [name, found[name] ?? null]));       // a list of what may come in
  return { ...kept, source, at: at.toISOString() };
}
const one = row(found, "https://qahwa.test/beans/haraz-ismaili", new Date("2027-01-04T00:05:00Z"));
console.log(one);
console.log("anything about Reem?", JSON.stringify(one).includes("Reem"));

const age = (now, at) => Math.floor((now - new Date(at)) / 86_400_000);
console.log(\`\${one.name}: \${one.price} SAR, seen \${age(new Date("2027-03-05T08:00:00Z"), one.at)} days ago -> ask again before you buy\`);`,
      B('حفظت الصفحات كاملة «احتياطاً». وحين طلبت زبونة حذف تعليقها من الموقع، بقي اسمها وهاتفها في مجلدك سنتين.', 'You kept the whole pages, “just in case”. A customer asked the website to delete her review, and her name and phone stayed in your folder for two years.'), { run: 'js' })
  ],
  practice: [
    P('شغّل `node guide.mjs`، وافتح الموقع، واكتب خمسة أشياء فيه لا يجوز أن تأخذها أو تزورها.', 'Run `node guide.mjs`, open the website, and write down five things in it that you may not take or visit.', 'أين قال الموقع ذلك: في الشروط، أم في `robots.txt`، أم تعرفه أنت؟', 'Where does the website say so: in the terms, in `robots.txt`, or do you know it yourself?'),
    P('افتح `/robots.txt` في ثلاثة مواقع تستعملها كل يوم.', 'Open `/robots.txt` on three websites that you use each day.', 'هل فيها مجموعة باسم برنامج معين؟ وهل فيها سطر `Sitemap`؟', 'Is there a group with the name of a program? And is there a `Sitemap` line?'),
    P('في مثال القواعد، غيّر ترتيب السطرين `/people/` و`/people/roasters`.', 'In the example with the rules, swap the lines `/people/` and `/people/roasters`.', 'هل تغيّر الجواب؟ ولماذا لا يجب أن يتغير؟', 'Did the answer change? And why should it not?'),
    P('افتح صفحة منتج في متجر كبير، وابحث في مصدرها عن `ld+json`.', 'Open the page of a product in a big shop, and search its source for `ld+json`.', 'هل السعر فيه رقم أم نص؟ وهل يساوي ما تراه على الشاشة؟', 'Is the price in it a number or a text? And is it the one that you see on the screen?'),
    P('اكتب رسالة من أربعة أسطر إلى صاحب موقع، تطلب فيها أسعاره ملفاً.', 'Write a message of four lines to the owner of a website, asking for the prices as a file.', 'هل فيها: من أنت، وماذا تريد، وكم مرة، وماذا يكسب هو؟', 'Does it say who you are, what you want, how often, and what is in it for them?'),
    P('اكتب صفحة `bot` لبرنامج عمر: خمسة أسطر.', 'Write the page `bot` for Omar\'s program: five lines.', 'هل يعرف صاحب الموقع منها كيف يوقف البرنامج خلال دقيقة؟', 'Does the owner of a website learn from it how to stop the program within a minute?')
  ],
  drills: [
    D(B('اكتب `doors(html, base)`: كل `<link>` فيها `rel="alternate"` ونوعها يحتوي `json` أو `rss` أو `atom`. أعد قائمة `{ type, url }`، والعنوان كامل. ترتيب الخصائص داخل الوسم قد يختلف. و`alternate` تُستعمل أيضاً للغات، وليس لها `type`: اتركها.', 'Write `doors(html, base)`: each `<link>` with `rel="alternate"` and a type that contains `json`, `rss` or `atom`. Return a list of `{ type, url }`, with the whole address. The order of the attributes in the tag may differ. And `alternate` is used for languages too, without a `type`: leave those out.'),
      `function doors(html, base) {
  return [...html.matchAll(/<link rel="alternate" type="([^"]+)" href="([^"]+)">/g)].map(([, type, url]) => ({ type, url }));
}`,
      { test: `expect(doors('<link rel="alternate" type="application/json" href="/feed.json">', "https://qahwa.test/c/yemen"), [{ type: "application/json", url: "https://qahwa.test/feed.json" }]);
expect(doors('<link rel="stylesheet" href="a.css">\\n<link href="news.xml" title="News" type="application/rss+xml" rel="alternate">\\n<link rel="alternate" hreflang="ar" href="/ar">', "https://qahwa.test/blog/"), [{ type: "application/rss+xml", url: "https://qahwa.test/blog/news.xml" }], "another order, and a language");
expect(doors('<link rel="alternate" type="application/atom+xml" href="https://feeds.test/a"><link rel="alternate" type="text/html" href="/print">', "https://qahwa.test/"), [{ type: "application/atom+xml", url: "https://feeds.test/a" }]);
expect(doors("<p>nothing</p>", "https://qahwa.test/"), []);` },
      [B('خذ كل وسم `<link …>` أولاً، ثم اسأل عن كل خاصية وحدها: ‏`tag.match(/\\btype="([^"]*)"/)?.[1]`.', 'First take each tag `<link …>`, and then ask for each attribute by itself: `tag.match(/\\btype="([^"]*)"/)?.[1]`.'), B('‏`new URL(href, base).href` تكمل العنوان. و`hreflang=` ليست `href=`: ‏`\\bhref=`.', '`new URL(href, base).href` completes the address. And `hreflang=` is not `href=`: use `\\bhref=`.')],
      `function doors(html, base) {
  const part = (tag, name) => tag.match(new RegExp(\`\\\\b\${name}="([^"]*)"\`))?.[1] ?? "";
  return [...html.matchAll(/<link\\b[^>]*>/g)].map(([tag]) => tag)
    .filter(tag => part(tag, "rel") === "alternate" && /json|rss|atom/.test(part(tag, "type")))
    .map(tag => ({ type: part(tag, "type"), url: new URL(part(tag, "href"), base).href }));
}`),
    D(B('بعض المواقع تكتب `Crawl-delay: 5` (بالثواني) داخل مجموعة. اكتب `pause(text, bot)`: كم ملي ثانية ننتظر بين طلبين. خذه من مجموعة `bot`، فإن لم توجد مجموعة باسمه فمن `*`. الأسماء بلا فرق في حجم الحروف، وقد تأتي عدة أسطر `User-agent` قبل القواعد نفسها. لا رقم صحيحاً، أو أقل من ثانية؟ ‏`1000`. وأكثر من دقيقة؟ ‏`60000`.', 'Some websites write `Crawl-delay: 5` (in seconds) inside a group. Write `pause(text, bot)`: how many milliseconds we wait between two requests. Take it from the group of `bot`, and if there is no group with its name, from `*`. Names are the same in capital and small letters, and several `User-agent` lines may come before the same rules. There is no proper number, or less than a second? `1000`. More than a minute? `60000`.'),
      `function pause(text, bot) {
  return Number(text.match(/Crawl-delay: (\\d+)/)?.[1] ?? 1) * 1000;
}`,
      { test: `const text = "User-agent: *\\nDisallow: /cart\\nCrawl-delay: 2\\n\\nUser-agent: Mokha\\nuser-agent: Camel\\nDisallow:\\ncrawl-delay:  7.5  # please\\n\\nUser-agent: Falcon\\nDisallow: /\\n";
expect(pause(text, "Swift"), 2000, "the group for all");
expect([pause(text, "MOKHA"), pause(text, "camel")], [7500, 7500], "two names over one group");
expect(pause(text, "falcon"), 1000, "a group of its own, without a delay: the star does not count");
expect(pause("User-agent: *\\r\\nCrawl-delay: 0.1\\r\\n", "x"), 1000, "never faster than a second");
expect([pause("User-agent: *\\nCrawl-delay: soon", "x"), pause("User-agent: *\\nCrawl-delay: 86400", "x"), pause("", "x")], [1000, 60000, 1000]);` },
      [B('مجموعة جديدة تبدأ عند `User-agent` جاء بعد سطر آخر. احفظ ذلك في متغير `closed`.', 'A new group begins at a `User-agent` that comes after another kind of line. Keep that in a variable `closed`.'), B('‏`Math.min(60_000, Math.max(1000, seconds * 1000))`، وقبلها اسأل `Number.isFinite`.', '`Math.min(60_000, Math.max(1000, seconds * 1000))`, and before it ask `Number.isFinite`.')],
      `function pause(text, bot) {
  const groups = [];
  let group = null, closed = true;
  for (const line of text.split(/\\r\\n|\\n|\\r/)) {
    const [, key = "", value = ""] = line.replace(/#.*/, "").match(/^\\s*([\\w-]+)\\s*:\\s*(.*?)\\s*$/) ?? [];
    const name = key.toLowerCase();
    if (name === "user-agent") {
      if (closed) groups.push(group = { names: [], seconds: NaN });
      closed = false;
      group.names.push(value.toLowerCase());
    } else if (name && group) {
      closed = true;
      if (name === "crawl-delay") group.seconds = Number(value);
    }
  }
  const named = wanted => groups.find(one => one.names.includes(wanted));
  const seconds = (named(bot.toLowerCase()) ?? named("*"))?.seconds;
  return Number.isFinite(seconds) ? Math.min(60_000, Math.max(1000, seconds * 1000)) : 1000;
}`),
    D(B('القواعد جاهزة: ‏`{ allow, path }`. اكتب `plan(rules, links)`: الروابط مسارات مثل `/c/yemen?sort=price`. أعد `{ visit, skip }`: ‏`visit` قائمة المسارات المسموحة، و`skip` قائمة `{ link, because }`، و`because` مسار القاعدة التي منعته. القاعدة تطابق من أول المسار، و`*` أي شيء، و`$` في الآخر نهاية العنوان. والأطول يفوز، وعند التساوي المسموح.', 'The rules are ready: `{ allow, path }`. Write `plan(rules, links)`: the links are paths such as `/c/yemen?sort=price`. Return `{ visit, skip }`: `visit` is the list of the paths that are allowed, and `skip` a list of `{ link, because }`, where `because` is the path of the rule that stopped it. A rule fits from the start of the path, a `*` is anything, and a `$` at the end is the end of the address. The longest wins, and with the same length the one that allows.'),
      `function plan(rules, links) {
  const stops = link => rules.find(rule => !rule.allow && link.startsWith(rule.path));
  return { visit: links.filter(link => !stops(link)), skip: links.filter(stops).map(link => ({ link, because: stops(link).path })) };
}`,
      { test: `const no = path => ({ allow: false, path }), yes = path => ({ allow: true, path });
const rules = [no("/people/"), yes("/people/roasters"), no("/*?sort="), no("/*.pdf$"), no("/cart")];
expect(plan(rules, ["/people/reem", "/people/roasters", "/beans/yafa"]), { visit: ["/people/roasters", "/beans/yafa"], skip: [{ link: "/people/reem", because: "/people/" }] }, "the longest wins");
expect(plan(rules, ["/c/yemen?sort=price", "/c/yemen?page=2", "/a.pdf", "/a.pdf?x=1", "/axpdf"]), { visit: ["/c/yemen?page=2", "/a.pdf?x=1", "/axpdf"], skip: [{ link: "/c/yemen?sort=price", because: "/*?sort=" }, { link: "/a.pdf", because: "/*.pdf$" }] }, "a star, a question mark, a real dot, the end");
expect(plan(rules, ["/cartoon", "/my/cart"]), { visit: ["/my/cart"], skip: [{ link: "/cartoon", because: "/cart" }] }, "from the start of the path");
expect(plan([no("/a"), yes("/a")], ["/a"]), { visit: ["/a"], skip: [] }, "the same length");
expect(plan([], ["/x"]), { visit: ["/x"], skip: [] });` },
      [B('دالة `best(link)`: رشّح المطابق، ورتّب بـ`b.path.length - a.path.length || b.allow - a.allow`، وخذ الأول.', 'A function `best(link)`: filter those that fit, sort by `b.path.length - a.path.length || b.allow - a.allow`, and take the first.'), B('اهرب من الحروف الخاصة قبل أن تجعل `*` تصير `.*`. والدولار في الآخر فقط يبقى دولاراً.', 'Escape the special letters before you let `*` become `.*`. And only the dollar at the end stays one.')],
      `function plan(rules, links) {
  const fits = (rule, link) => {
    const end = rule.path.endsWith("$"), body = end ? rule.path.slice(0, -1) : rule.path;
    return new RegExp("^" + body.replace(/[.+?^\${}()|[\\]\\\\]/g, "\\\\$&").replaceAll("*", ".*") + (end ? "$" : "")).test(link);
  };
  const best = link => rules.filter(rule => fits(rule, link)).sort((a, b) => b.path.length - a.path.length || b.allow - a.allow)[0];
  const visit = [], skip = [];
  for (const link of links) {
    const rule = best(link);
    if (!rule || rule.allow) visit.push(link);
    else skip.push({ link, because: rule.path });
  }
  return { visit, skip };
}`),
    D(B('اكتب `minimal(rows, wanted, source, at)`: من كل سجل خذ حقول `wanted` فقط وبترتيبها، وما غاب `null`. ثم أضف `source` و`at`. لا تغيّر السجلات الأصلية. وإن كان في `wanted` اسم من `["phone", "email", "reviewer"]`، فارمِ خطأ فيه هذا الاسم.', 'Write `minimal(rows, wanted, source, at)`: from each record take only the fields of `wanted`, in their order, with `null` for what is missing. Then add `source` and `at`. Do not change the records. And if `wanted` has a name out of `["phone", "email", "reviewer"]`, throw an error with that name in it.'),
      `function minimal(rows, wanted, source, at) {
  return rows.map(row => ({ ...row, source, at }));
}`,
      { test: `const rows = [{ name: "Haraz", phone: "0500000000", price: 155, text: "…" }, { price: 0, name: "Gift" }, { name: "Yafa" }];
const got = minimal(rows, ["name", "price"], "https://q.test/", "2027-01-04");
expect(got, [{ name: "Haraz", price: 155, source: "https://q.test/", at: "2027-01-04" }, { name: "Gift", price: 0, source: "https://q.test/", at: "2027-01-04" }, { name: "Yafa", price: null, source: "https://q.test/", at: "2027-01-04" }]);
expect(Object.keys(got[1]), ["name", "price", "source", "at"], "the order of the fields");
expect(Object.keys(rows[0]), ["name", "phone", "price", "text"], "the record itself is not changed");
let message = ""; try { minimal(rows, ["name", "phone"], "", ""); } catch (error) { message = error.message; }
assert(message.includes("phone"), "the error names the field: " + message);` },
      [B('‏`Object.fromEntries(wanted.map(name => [name, row[name] ?? null]))`.', '`Object.fromEntries(wanted.map(name => [name, row[name] ?? null]))`.'), B('الفحص قبل أي سجل: ‏`wanted.find(name => PERSONAL.includes(name))`.', 'The check comes before any record: `wanted.find(name => PERSONAL.includes(name))`.')],
      `function minimal(rows, wanted, source, at) {
  const personal = wanted.find(name => ["phone", "email", "reviewer"].includes(name));
  if (personal) throw new Error(\`“\${personal}” is about a person: leave it on the page\`);
  return rows.map(row => ({ ...Object.fromEntries(wanted.map(name => [name, row[name] ?? null])), source, at }));
}`),
    M(B('قبل أي كود، تريد أن ترى قواعد الموقع `https://qahwa.test` في الطرفية. اكتب الأمر بـ`curl`.', 'Before any code, you want to see the rules of the website `https://qahwa.test` in the terminal. Write the command with `curl`.'), ['curl https://qahwa.test/robots.txt', 'curl -s https://qahwa.test/robots.txt', 'curl -L https://qahwa.test/robots.txt', 'curl -sL https://qahwa.test/robots.txt'],
      [B('الملف في جذر الموقع دائماً.', 'The file is always at the root of the website.'), B('‏`curl` ثم العنوان كاملاً مع `/robots.txt`.', '`curl`, and then the whole address with `/robots.txt`.')])
  ],
  code: [
    C(B('‏`guide.mjs`: موقع الأسبوع على جهازك. احفظه بهذا الاسم، فكل الأمثلة تستورده', '`guide.mjs`: the website of the week on your computer. Save it under this name, for all examples import it'), `// A small public website for your computer: "Qahwa Guide", the prices of coffee beans from many roasters.
// Made for practice. No packages, no internet: Node starts it on 127.0.0.1. All shops, prices and people in it are invented.
//   node guide.mjs             open http://127.0.0.1:4800 and look around
//   startGuide({ ... })        for programs; see the settings below
import { createServer } from "node:http";
import { createHash, randomBytes } from "node:crypto";

const ROWS = \`ethiopia|Yirgacheffe|Wadi Roasters|250 g|68|1
ethiopia|Sidamo|Wadi Roasters|250 g|64.5|1
ethiopia|Guji Natural|Najd Coffee|250 g|79|1|96
ethiopia|Harari|Najd Coffee|1 kg|240|1
ethiopia|Limu|Blue Door|250 g|59|0
ethiopia|Kaffa Forest|Blue Door|500 g|132|1
ethiopia|Bench Maji|Wadi Roasters|250 g|71|1
ethiopia|Gesha Village|Najd Coffee|1 kg|1140|1
yemen|Haraz & Ismaili|Sarawat|250 g|155|1
yemen|Bani Matar|Sarawat|250 g|148|1
yemen|Khawlani|Jazan Hills|500 g|210|1
yemen|Yafa|Sarawat|250 g|139|0
yemen|Hufash|Jazan Hills|250 g|call|1
blends|House Espresso|Blue Door|1 kg|125|1
blends|Morning Blend|Wadi Roasters|500 g|74|1|82
blends|Decaf Nights|Blue Door|250 g|49|1
blends|Saudi Blonde|Jazan Hills|500 g|66|1\`;
const TITLES = { ethiopia: "Ethiopia", yemen: "Yemen", blends: "Blends" }, SIZE = 5;
const escape = text => String(text).replace(/[&<>"]/g, sign => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);
const fixed = amount => amount.toLocaleString("en-US", { minimumFractionDigits: 2 });
const eastern = amount => amount.toFixed(2).replace(/\\d/g, digit => "٠١٢٣٤٥٦٧٨٩"[digit]).replace(".", "٫");

// The settings. Each of them is something that real websites do.
//   look    1 or 2: before and after a new design                 data    false: no JSON-LD in the pages
//   pace    milliseconds; whoever asks faster gets a 429          fail    how many pages of beans answer 503 first
//   robots  the text of robots.txt, or a number: its status       slow    milliseconds before each answer
//   change  (path, html) => another html, for one page            answer  (path) => ({ status, headers, body }), or nothing for the usual page
export async function startGuide({ port = 0, look = 1, data = true, pace = 0, fail = 0, robots, slow = 0, change, answer } = {}) {
  const set = { look, data, pace, fail, robots, slow, change, answer }, seen = [];
  const list = ROWS.split("\\n").map(line => line.split("|")).map(([group, name, roaster, weight, price, stock, before], i) => ({
    id: \`QG-\${101 + i}\`, slug: name.toLowerCase().replace(/[^a-z]+/g, "-"), group, name, roaster, weight, price: price === "call" ? null : Number(price), stock: stock === "1", before: before ? Number(before) : null, changed: \`2026-12-\${String(10 + i).padStart(2, "0")}\` }));
  let open = 0, last = 0;

  const page = (title, body, head = "") => \`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>\${escape(title)} | Qahwa Guide</title>\${head}
<style>body{font:16px system-ui;margin:0 auto;max-width:800px;padding:16px}td,th,dt,dd{padding:4px 10px;text-align:left}li{margin:6px 0}</style></head><body>
<header><a href="/">Qahwa Guide</a> <a href="/c/ethiopia">Ethiopia</a> <a href="/c/yemen">Yemen</a> <a href="/c/blends">Blends</a> <a href="/tastings?month=2027-01">Tastings</a> <a href="/cart">Cart (0)</a></header>
<main><h1>\${escape(title)}</h1>\${body}</main>
<footer><a href="/terms">Terms</a> <a href="mailto:hello@qahwa.test">Write to us</a> <a href="https://partner.test/">Our partner</a> <a href="/price-list.pdf">Price list (PDF)</a></footer></body></html>\`;
  // the same price, written the way that different people write it
  const price = (bean, i) => bean.price === null ? "Call for the price" : \`\${bean.before ? \`<del>\${fixed(bean.before)}</del> \` : ""}\${i % 4 === 1 ? \`SAR&nbsp;\${fixed(bean.price)}\` : i % 4 === 3 ? \`\${eastern(bean.price)} ر.س\` : \`\${fixed(bean.price)} SAR\`}\`;
  const beanPage = (bean, i) => {
    const facts = [["Roaster", bean.roaster], ["Weight", bean.weight.replace(" ", "\\u00a0")], ["Stock", bean.stock ? "In stock" : "Sold out"]];
    const ld = { "@context": "https://schema.org", "@type": "Product", sku: bean.id, name: bean.name, brand: { "@type": "Brand", name: bean.roaster }, ...(bean.price !== null && { offers: { "@type": "Offer", price: bean.price.toFixed(2), priceCurrency: "SAR", availability: \`https://schema.org/\${bean.stock ? "InStock" : "OutOfStock"}\` } }) };
    return page(bean.name, \`<p><a href="/c/\${bean.group}">\${TITLES[bean.group]}</a></p>
\${set.look === 1 ? \`<article class="bean" data-id="\${bean.id}"><p class="price">\${price(bean, i)}</p><table class="facts">\${facts.map(([name, value]) => \`<tr><th>\${name}</th><td>\${escape(value)}</td></tr>\`).join("")}</table></article>\`
    : \`<article class="p-\${randomBytes(2).toString("hex")}"><span>\${price(bean, i)}</span><dl>\${facts.map(([name, value]) => \`<dt>\${name}</dt><dd>\${escape(value)}</dd>\`).join("")}</dl></article>\`}
<h2>You may also like</h2><ul><li><a href="/beans/\${list[(i + 1) % list.length].slug}?utm_source=also">\${escape(list[(i + 1) % list.length].name)}</a> from 12.00 SAR a cup</li></ul>
<section id="reviews"><h2>Reviews</h2><p class="review"><b>Reem A.</b>, 0500000000: “Best with a V60.”</p></section>\`,
    \`<link rel="canonical" href="/beans/\${bean.slug}">\${set.data ? \`<script type="application/ld+json">\${JSON.stringify(ld).replaceAll("<", "\\\\u003c")}</script>\` : ""}\`);
  };
  const groupPage = (group, from) => {
    const beans = list.filter(bean => bean.group === group), shown = beans.slice((from - 1) * SIZE, from * SIZE);
    return page(\`\${TITLES[group]}\${from > 1 ? \`, page \${from}\` : ""}\`, \`<p>\${beans.length} beans. Sort by <a href="/c/\${group}?sort=price">price</a> or <a href="/c/\${group}?sort=name">name</a></p>
<ul class="list">\${shown.map(bean => \`<li><a href="/beans/\${bean.slug}?utm_source=list">\${escape(bean.name)}</a> <a href="/beans/\${bean.slug}#reviews">reviews</a></li>\`).join("")}</ul>
\${from * SIZE < beans.length ? \`<a rel="next" href="?page=\${from + 1}">Next</a>\` : ""}\`);
  };

  const server = createServer(async (request, response) => {
    const url = new URL(request.url, "http://x"), path = url.pathname, now = Date.now(), base = \`http://\${request.headers.host}\`;
    const note = { path: path + url.search, agent: request.headers["user-agent"] ?? "", at: now, status: 200, together: ++open };
    seen.push(note); response.on("close", () => { open--; });
    const send = (status, type, body, headers = {}) => {
      const tag = \`"\${createHash("sha1").update(body).digest("hex").slice(0, 12)}"\`;
      note.status = status === 200 && request.headers["if-none-match"] === tag ? 304 : status;
      response.writeHead(note.status, note.status === 304 ? { etag: tag } : { "content-type": type, ...(status === 200 && { etag: tag }), ...headers }).end(note.status === 304 ? undefined : body);
    };
    const html = (body, status = 200) => send(status, "text/html; charset=utf-8", set.change?.(path, body) ?? body);
    const early = set.pace && now - last < set.pace; last = now;
    if (set.slow) await new Promise(done => setTimeout(done, set.slow));
    if (early) return send(429, "text/plain", "Slow down, please.", { "retry-after": "1" });
    const own = set.answer?.(path);
    if (own) return send(own.status, "text/html; charset=utf-8", own.body ?? "", own.headers);
    if (path === "/robots.txt") {
      if (typeof set.robots === "number") return send(set.robots, "text/plain", "");
      return send(200, "text/plain; charset=utf-8", set.robots ?? \`# Qahwa Guide: you are welcome, within limits
User-agent: *
Disallow: /cart
Disallow: /tastings
Disallow: /*?sort=
Disallow: /people/
Allow: /people/roasters
Crawl-delay: 1

User-agent: GreedyBot
Disallow: /

Sitemap: \${base}/sitemap.xml
\`);
    }
    if (path === "/sitemap.xml") return send(200, "application/xml", \`<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\\n\${list.map(bean => \`<url><loc>\${base}/beans/\${bean.slug}</loc><lastmod>\${bean.changed}</lastmod></url>\`).join("\\n")}\\n</urlset>\\n\`);
    if (path === "/") return html(page("Coffee prices in one place", \`<p>\${list.length} beans from \${new Set(list.map(bean => bean.roaster)).size} roasters.</p><ul>\${Object.entries(TITLES).map(([group, title]) => \`<li><a href="/c/\${group}">\${title}</a></li>\`).join("")}</ul>
<p>New: <a href="/beans/khawlani?ref=\${randomBytes(3).toString("hex")}">Khawlani</a>. Gone: <a href="/beans/old-crop">Old crop</a>. Live: <a href="/live">today's auction</a>. <a href="/ar/yemen">بن اليمن</a></p>\`, \`<link rel="alternate" type="application/json" title="The five newest" href="/feed.json">\`));
    if (path === "/feed.json") return send(200, "application/json", JSON.stringify({ items: list.toSorted((a, b) => b.changed.localeCompare(a.changed)).slice(0, 5).map(({ id, name, price, changed }) => ({ id, name, price, changed })) }));
    if (path === "/terms") return html(page("Terms", "<p>You may read our prices with a program, for your own use: one page at a time, one second apart, with your name in the User-Agent. Do not publish our texts again, and leave the reviews alone: they belong to the people who wrote them.</p>"));
    const [, group] = path.match(/^\\/c\\/(\\w+)$/) ?? [], from = Number(url.searchParams.get("page") ?? 1);
    if (group && TITLES[group]) return html(groupPage(group, from));
    if (path === "/beans/haraz") return response.writeHead(301, { location: "/beans/haraz-ismaili" }).end();
    if (path.startsWith("/beans/")) {
      if (set.fail > 0) { set.fail--; return send(503, "text/html", "<h1>We are busy</h1>"); }
      const i = list.findIndex(bean => path === \`/beans/\${bean.slug}\`);
      return i < 0 ? html(page("Nothing here", "<p>This bean has left us. Look at the others.</p>")) : html(beanPage(list[i], i));          // a 200 for a page that is not there
    }
    if (path === "/tastings") {
      const [year, month] = (url.searchParams.get("month") ?? "2027-01").split("-").map(Number), next = new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 7);
      return html(page(\`Tastings in \${year}-\${String(month).padStart(2, "0")}\`, \`<p>Nothing planned.</p><a rel="next" href="/tastings?month=\${next}">\${next}</a>\`));
    }
    if (path === "/live") return html(page("Today's auction", \`<div id="app"></div><noscript>Please switch on JavaScript.</noscript><script>fetch("/api/live.json").then(r => r.json()).then(all => { app.textContent = all.map(one => one.name + ": " + one.bid + " SAR").join(", "); });</script>\`));
    if (path === "/api/live.json") return send(200, "application/json", JSON.stringify([{ name: "Haraz lot 7", bid: 410 }, { name: "Gesha lot 2", bid: 655 }]));
    if (path === "/ar/yemen") {
      const text = \`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="windows-1256"><title>بن اليمن</title></head><body><h1>بن اليمن</h1><p>حراز: ١٥٥ ر.س</p></body></html>\`, table = new Map();
      for (let code = 128; code < 256; code++) table.set(new TextDecoder("windows-1256").decode(Uint8Array.of(code)), code);
      return send(200, "text/html", Buffer.from(Array.from(text.replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit)), sign => sign.charCodeAt(0) < 128 ? sign.charCodeAt(0) : table.get(sign) ?? 63)));
    }
    if (path === "/price-list.pdf") return send(200, "application/pdf", "%PDF-1.4 (a pretend file)");
    html(page("Not found", "<p>No such page.</p>"), 404);
  });
  await new Promise((ready, problem) => server.once("error", problem).listen(port, "127.0.0.1", ready));
  return { url: \`http://127.0.0.1:\${server.address().port}\`, set, list, seen, close: () => new Promise(done => { server.close(done); server.closeAllConnections(); }) };
}

if (process.argv[1]?.endsWith("guide.mjs")) console.log("The guide is open:", (await startGuide({ port: 4800 })).url, "(stop it with Ctrl+C)");`, { show: 1, lang: 'js' })
  ],
  words: [
    W('scraping', 'أن يقرأ برنامج صفحة كُتبت للناس ويأخذ منها بيانات', 'when a program reads a page that was written for people, and takes data from it', 'We chose scraping because there was no file.'),
    W('robots.txt', 'ملف في جذر الموقع يطلب من البرامج ألا تزور أماكن', 'a file at the root of a website that asks programs not to visit some places', 'The robots.txt does not allow /cart.'),
    W('sitemap', 'قائمة عناوين الموقع للبرامج، ومعها يوم التعديل', 'a list of the addresses of a website for programs, with the day of the change', 'The sitemap has 17 pages.'),
    W('JSON-LD', 'بيانات منظمة داخل الصفحة، وُضعت لمحركات البحث', 'data in order inside a page, put there for search engines', 'The price in the JSON-LD is a clean number.'),
    W('user-agent', 'الاسم الذي يقوله البرنامج عن نفسه في كل طلب', 'the name that a program gives about itself in each request', 'Our user-agent has a page that explains us.'),
    W('personal data', 'كل ما يدل على إنسان بعينه: اسمه، وهاتفه، وصورته', 'all that points to one person: a name, a phone, a photo', 'We collect prices, and no personal data.')
  ],
  read: [
    R('RFC 9309: Robots Exclusion Protocol', 'https://www.rfc-editor.org/rfc/rfc9309.html', 'اقرأ القسم 2.2.2 والمثال في القسم 5', 'Read section 2.2.2, and the example in section 5'),
    R('MDN: User-Agent', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/User-Agent', 'انظر إلى شكل البرامج التي تعرّف بنفسها', 'Look at how crawlers introduce themselves')
  ],
  challenge: B('اختر موقعاً عاماً تريد منه رقماً واحداً كل يوم. **لا تكتب كوداً.** اكتب صفحة واحدة: ماذا تقول شروطه (مع التاريخ)، وماذا في `robots.txt` لاسم برنامجك، وأي أبواب سهلة وجدت، وماذا ستأخذ بالضبط، وكم طلباً في اليوم، وكم تحفظ البيانات. وفي آخرها قرار: نعم، أو لا، أو رسالة إلى صاحبه.',
        'Choose a public website from which you want one number each day. **Write no code.** Write one page: what its terms say (with the date), what `robots.txt` has for the name of your program, which easy doors you found, what exactly you will take, how many requests a day, and how long you keep the data. And at the end a decision: yes, no, or a message to the owner.'),
  quiz: [
    Q(B('الموقع عام بلا دخول، وشروطه تمنع البرامج. ماذا تفعل؟', 'The website is public, without a sign-in, and its terms forbid programs. What do you do?'), [
      B('أطلب إذناً، أو أترك', 'I ask for permission, or leave it'),
      B('أزوره ليلاً فقط', 'I visit it only at night'),
      B('أزوره ببطء شديد', 'I visit it very slowly'),
      B('أزوره باسم متصفح', 'I visit it with the name of a browser')
    ], B('«مفتوح للناس» ليست «مفتوح لكل استعمال». والسؤال رسالة من سطرين.', '“Open to people” is not “open to every use”. And asking is a message of two lines.')),
    Q(B('في الصفحة سعر، ووصف طويل، وتعليق فيه اسم وهاتف. ماذا تحفظ؟', 'The page has a price, a long description, and a review with a name and a phone. What do you keep?'), [
      B('السعر، ومصدره ووقته', 'the price, its source and the time'),
      B('كل شيء، لأنه منشور للجميع', 'everything, for it is public anyway'),
      B('السعر والتعليق بلا الهاتف', 'the price, and the review without the phone'),
      B('الصفحة كاملة للأرشيف', 'the whole page, for the archive')
    ], B('السعر معلومة. والوصف عمل شخص، والاسم بيانات شخصية ولو كان منشوراً.', 'A price is a fact. The description is somebody\'s work, and a name is personal data even when it is published.')),
    Q(B('‏`Disallow: /people/` ثم `Allow: /people/roasters`. هل تزور `/people/roasters`؟', '`Disallow: /people/` and then `Allow: /people/roasters`. Do you visit `/people/roasters`?'), [
      B('نعم، الأطول يفوز', 'yes, the longest wins'),
      B('لا، الأول يفوز', 'no, the first wins'),
      B('لا، المنع أقوى دائماً', 'no, a ban is always stronger'),
      B('نعم، الأخير يفوز دائماً', 'yes, the last always wins')
    ], B('المعيار ينظر إلى طول القاعدة، لا إلى مكانها في الملف.', 'The standard looks at the length of a rule, and not at its place in the file.')),
    Q(B('‏`robots.txt` أجاب 503. ماذا يفعل البرنامج؟', '`robots.txt` answered a 503. What does the program do?'), [
      B('لا يزور شيئاً الآن', 'it visits nothing now'),
      B('يزور كل شيء بلا قواعد', 'it visits everything, without rules'),
      B('يزور الصفحة الأولى فقط', 'it visits only the first page'),
      B('يعمل بملف السنة الماضية', 'it works with the file of last year')
    ], B('‏404 تعني «لا قواعد». أما 5xx فتعني «لا أعرف»، والمعيار يقول: انتظر.', 'A 404 means “no rules”. But a 5xx means “I do not know”, and the standard says: wait.')),
    Q(B('في الملف مجموعة `*` تمنع `/cart`، ومجموعة `MokhaPrices` تمنع `/tmp` فقط. ما الممنوع على MokhaPrices؟', 'The file has a group `*` that forbids `/cart`, and a group `MokhaPrices` that forbids only `/tmp`. What is forbidden to MokhaPrices?'), [
      B('‏`/tmp` وحدها', '`/tmp` only'),
      B('‏`/tmp` و`/cart`', '`/tmp` and `/cart`'),
      B('‏`/cart` وحدها', '`/cart` only'),
      B('لا شيء منهما', 'neither of the two')
    ], B('من له مجموعة باسمه يقرؤها وحدها. والنجمة لمن لا اسم له في الملف.', 'Whoever has a group by name reads only that one. The star is for those without a name in the file.')),
    Q(B('أي user-agent تختار؟', 'Which user-agent do you choose?'), [
      '`MokhaPrices/1.0 (+https://mokha.test/bot)`',
      '`Mozilla/5.0 (Windows NT 10.0) Chrome/143.0`',
      '`node`',
      '`Googlebot/2.1 (+http://www.google.com/bot.html)`'
    ], B('اسم صادق وصفحة تشرح. والقناع يجعل صاحب الموقع يحظر بدل أن يراسلك.', 'An honest name, and a page that explains. A mask makes the owner block you instead of writing to you.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst rules = ["/people/", "/people/roasters", "/p"];\nconst path = "/people/roasters/7";\nconst best = rules.filter(rule => path.startsWith(rule)).sort((a, b) => b.length - a.length)[0];\nconsole.log(best);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst rules = ["/people/", "/people/roasters", "/p"];\nconst path = "/people/roasters/7";\nconst best = rules.filter(rule => path.startsWith(rule)).sort((a, b) => b.length - a.length)[0];\nconsole.log(best);\n\n```'), ['/people/roasters'], B('الثلاث تطابق من أول المسار، والأطول منها هو الذي يقرر.', 'All three fit from the start of the path, and the longest of them decides.'), {}),
    T(B('اكتب السطر الذي يمنع كل البرامج من الموقع كله (بعد `User-agent: *`).', 'Write the line that keeps all programs out of the whole website (after `User-agent: *`).'), ['Disallow: /', 'Disallow:/'], B('الشرطة المائلة أول كل مسار. وبلاها السطر فارغ، ومعناه أن كل شيء مسموح.', 'A slash begins each path. Without it the line is empty, which means that everything is allowed.'), {}),
    O(B('رتّب من الأفضل إلى الأخير: كيف تأخذ سعر بن من موقع عام؟', 'Put in order, from the best to the last: how do you get the price of a coffee from a public website?'), [
      B('ملف أو API من صاحبه', 'a file or an API from its owner'),
      B('‏feed وضعه للبرامج', 'a feed that is there for programs'),
      B('‏JSON-LD داخل الصفحة', 'the JSON-LD inside the page'),
      B('نص السعر في التصميم', 'the text of the price in the design')
    ], B('كلما ابتعدت عن الرسم قلّ ما ينكسر. والأول وحده معه وعد.', 'The further you are from the drawing, the less breaks. And only the first comes with a promise.'))
  ]
};
