// JavaScript week 24, day 4 — a light guest: one at a time and a pause for each website, what an answer means for the whole website, asking only for what has changed, keeping pages while you develop, limits for time and size, and a report of the visit.
// Measured 2027-01-02 in Node 24 against guide.mjs and small servers on 127.0.0.1.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('ضيف خفيف', 'A light guest'),
  goal: B('تزور موقعاً واحداً بعد واحد مع راحة، وتفهم كل جواب على أنه عن الموقع كله، ولا تنزّل إلا ما تغيّر، وتكتب القارئ على صفحات محفوظة، وتضع حداً للوقت والحجم، وتخرج بتقرير عن الزيارة.',
        'You visit a website one page at a time with a pause, read each answer as one about the whole website, download only what has changed, write the reader on pages that you kept, set limits for time and size, and leave with a report of the visit.'),
  learn: [
    L(B('لكل موقع صف خاص به', 'A line of its own for each website'),
      B('قال الموقع في شروطه: واحدة في كل مرة، وبينهما ثانية. كيف تكتب هذا؟\n\n`Promise.all` على 17 عنواناً ترسل 17 طلباً في لحظة واحدة. ومجموعة العمّال من الأسبوع 13 ترسل أربعة. والمطلوب **واحد، ثم راحة، ثم واحد**.\n\n**والراحة لكل موقع وحده.** عندك خمسة مواقع؟ موقع ينتظر لا يؤخر الأربعة الباقية. فلكل `host` صف، والصفوف تمشي معاً:\n\n```js\nlines.set(host, mine);                   // the last one in this line\nconst mine = before.then(pause).then(work);\n```\n\n**ومتى تبدأ الراحة؟** بعد **نهاية** الجواب، لا بعد إرسال الطلب. موقع بطيء يحتاج أربع ثوانٍ للصفحة يعني أنه متعب: هكذا تصير أبطأ وحدك كلما تعب.\n\n**كم؟** هذا هو الترتيب:\n\n1. ما كتبوه في الشروط.\n2. ‏`Crawl-delay` في `robots.txt`. ليس في المعيار، لكنه طلب واضح.\n3. لا شيء؟ ثانية إلى ثلاث.\n\n**واحسبها قبل أن تبدأ:** 800 صفحة بثانيتين، نحو 27 دقيقة. هل هذا كثير؟ أنت نائم. والموقع لا يشعر بك.\n\nوعندك سبب آخر: 17 صفحة في ثانية تشبه هجوماً. وصفحة كل ثانيتين تشبه قارئاً.',
        'The website said in its terms: one at a time, one second apart. How do you write that?\n\n`Promise.all` over 17 addresses sends 17 requests in one moment. The pool of workers from week 13 sends four. What is wanted is **one, then a rest, then one**.\n\n**And the rest is for each website alone.** You have five websites? One that waits does not hold up the other four. So each `host` has a line, and the lines move together:\n\n```js\nlines.set(host, mine);                   // the last one in this line\nconst mine = before.then(pause).then(work);\n```\n\n**And when does the rest begin?** After the **end** of the answer, and not after the request was sent. A slow website that needs four seconds for a page is tired: in this way you become slower by yourself when it is.\n\n**How long?** In this order:\n\n1. What they wrote in their terms.\n2. The `Crawl-delay` in `robots.txt`. It is not in the standard, but it is a clear request.\n3. Nothing? One to three seconds.\n\n**And count it before you begin:** 800 pages with two seconds each are about 27 minutes. Is that much? You are asleep. And the website does not feel you.\n\nAnd you have another reason: 17 pages in a second look like an attack. A page every two seconds looks like a reader.'),
      `import { setTimeout as wait } from "node:timers/promises";
import { startGuide } from "./guide.mjs";

function createLine(gap) {
  const lines = new Map();                                       // host → the last one in its line
  return (url, work) => {
    const { host } = new URL(url), before = lines.get(host);
    const mine = before ? before.then(() => wait(gap)).then(work) : Promise.resolve().then(work);
    lines.set(host, mine.catch(() => {}));                       // a failure does not block the ones behind it
    return mine;
  };
}
const ask = url => fetch(url).then(async response => (await response.text(), response.status));
const tell = (name, { seen }) => console.log(name, seen.map(one => one.status).join(" "), "| at once:", Math.max(...seen.map(one => one.together)));

const a = await startGuide({ pace: 1000 }), b = await startGuide({ pace: 30 });        // the first one wants a second
const pages = guide => guide.list.slice(0, 6).map(bean => \`\${guide.url}/beans/\${bean.slug}\`);
for (const url of pages(a)) await ask(url);
tell("one after the other:", a); a.seen.length = 0; a.set.pace = 30; await wait(60);      // from here on 30 ms, so that we need not wait

const line = createLine(60), started = performance.now();
await Promise.all([...pages(a), ...pages(b)].map(url => line(url, () => ask(url))));
const time = performance.now() - started;
tell("website a, in line: ", a); tell("website b, in line: ", b);
console.log("ten pauses of 60 ms, and the two lines needed", time < 590 ? "less, for they moved together" : "all of it");
await a.close(); await b.close();`,
      B('«واحدة بعد الأخرى» بـ`for` و`await` كانت تبدو مهذبة. الموقع سريع، فأرسلت 40 طلباً في الثانية، وكلها بالدور.', '“One after the other”, with `for` and `await`, looked polite. The website is fast, so it sent 40 requests a second, all of them in turn.'), { node: 1 }),
    L(B('الجواب للموقع كله، لا للصفحة', 'The answer is about the whole website, not the page'),
      B('جاءك 429. في الأسبوع 14 انتظرت ثم أعدت **هذا** السؤال. هنا لا يكفي: وراءه في الصف 300 صفحة، ولن ينتظر منها أحد.\n\n**فالانتظار حالة للموقع:** ‏`until`، لا أحد يسأل قبلها.\n\n| الجواب | المعنى | ماذا تفعل |\n|---|---|---|\n| ‏200 | تفضّل | خذ، وصفّر العدّاد |\n| ‏304 | كما هي | خذ ما عندك |\n| ‏404، 410 | ذهبت | اكتبها، وامضِ |\n| ‏429، 503 | الآن لا | كل الصف ينتظر |\n| ‏401، 403 | لا | أوقف الموقع، وأخبر إنساناً |\n\n**كم تنتظر؟** ‏`Retry-After` ثوانٍ أو موعد. غير موجود؟ ثلاثون ثانية، ثم ستون، ثم مئة وعشرون.\n\n**وانتظار أطول من عشر دقائق يعني «ليس الليلة».** لا تترك برنامجاً نائماً ساعتين. اكتب ما عندك، وقل «توقفنا عند الصفحة 40»، وأكمل غداً من ملف الحالة.\n\n**و403 ليست مشكلة تقنية تحلها.** هي جواب. تغيير `User-Agent` إلى اسم متصفح، أو شراء عناوين كثيرة، أو حل «لست روبوتاً» ببرنامج: كلها التفاف على «لا» واضحة، وقد تكون مخالفة للقانون. اكتب لهم، أو اطلب واجهة برمجية، أو اترك.',
        'You got a 429. In week 14 you waited, and then repeated **this** question. Here that is not enough: behind it in the line there are 300 pages, and none of them will wait.\n\n**So the waiting is a state of the website:** `until`, and nobody asks before it.\n\n| The answer | It means | What you do |\n|---|---|---|\n| 200 | here you are | take it, and set the counter to zero |\n| 304 | as it was | take what you have |\n| 404, 410 | it is gone | write it down, and go on |\n| 429, 503 | not now | the whole line waits |\n| 401, 403 | no | stop this website, and tell a person |\n\n**How long?** `Retry-After` has seconds or a date. It is not there? Thirty seconds, then sixty, then a hundred and twenty.\n\n**And a wait of more than ten minutes means “not tonight”.** Do not leave a program asleep for two hours. Write what you have, say “we stopped at page 40”, and go on tomorrow from the file with the state.\n\n**And a 403 is no technical problem for you to solve.** It is an answer. Changing the `User-Agent` into the name of a browser, buying many addresses, having a program solve “I am not a robot”: all of these are ways around a clear no, and may be against the law. Write to them, ask for an API, or leave it.'),
      `function createHost({ now, sleep, maxWait = 600_000 }) {
  let until = 0, strikes = 0, closed = "";
  return async ask => {
    for (;;) {
      if (closed) return { closed };
      if (until > now()) await sleep(until - now());
      const response = await ask(), { status } = response;
      if (status === 401 || status === 403) { closed = \`they said no (\${status})\`; continue; }
      if (status !== 429 && status < 500) { strikes = 0; return { status }; }
      const after = response.headers.get("retry-after"), seconds = /^\\d+$/.test(after ?? "") ? Number(after) * 1000 : Date.parse(after ?? "") - now();
      const wait = seconds > 0 ? seconds : 30_000 * 2 ** strikes++;
      if (wait > maxWait || strikes > 3) closed = \`not tonight (\${status}, \${Math.round(wait / 60_000)} minutes)\`;
      else until = now() + wait;
    }
  };
}
// a clock that we can turn by hand, and a website whose answers we know
async function night(name, answers) {
  let clock = Date.parse("2027-01-04T01:00:00Z"), asked = 0; const slept = [];
  const visit = createHost({ now: () => clock, sleep: async ms => { slept.push(ms / 1000); clock += ms; } });
  const ask = async () => { const [status, after] = answers[asked++] ?? [200]; return new Response(null, { status, headers: after ? { "retry-after": after } : {} }); };
  const got = []; for (let page = 0; page < 3; page++) { const { status, closed } = await visit(ask); got.push(closed ?? status); }
  console.log(name, got, "| asked", asked, "| slept", slept);
}
await night("busy twice:   ", [[200], [503], [503]]);
await night("they say when:", [[429, "90"], [200], [429, "Mon, 04 Jan 2027 01:05:00 GMT"]]);
await night("in two hours: ", [[200], [503, "7200"]]);
await night("no:           ", [[200], [403]]);`,
      B('جاء 403 فغيّر أحدهم `User-Agent` إلى Chrome، وعمل البرنامج. بعد شهر حُظر عنوان الشركة كلها، ومعه موظفو المشتريات.', 'A 403 came, and somebody changed the `User-Agent` into Chrome, and it worked. A month later the address of the whole company was blocked, and with it the people who buy there.'), { node: 1 }),
    L(B('هل تغيّرت؟ اسأل عن هذا فقط', 'Has it changed? Ask only that'),
      B('كل ليلة تنزّل 17 صفحة، و16 منها كما كانت أمس. في الويب طريقة للسؤال عن التغيير وحده.\n\nمع الصفحة يأتي رأس **ETag**: نص قصير هو بصمة هذه النسخة. تحفظه، وفي المرة القادمة ترسله:\n\n```http\nGET /beans/yafa\nIf-None-Match: "abce2dbdbb2a"\n```\n\nلم تتغير؟ الجواب **304** بلا محتوى. هذا **conditional request**. ومثله `Last-Modified` مع `If-Modified-Since`، وهو تاريخ بدل البصمة. جاءك الاثنان؟ أرسل الاثنين.\n\n- **ETag نص كما هو:** بعلامات التنصيص، و`W/` في أوله إن وُجدت. لا تفهمه، فقط أعده.\n- **‏`fetch` في Node لا تحفظ شيئاً** بنفسها، وتعطيك 304 كما جاءت. و`response.ok` فيها `false`! فافحص 304 أولاً.\n- **احفظ الصف مع البصمة.** ‏304 تقول «كما عندك». فماذا عندك؟ بصمة بلا صف لا تنفع.\n- **غيّرت قارئك؟** تجاهل البصمات مرة واحدة. الصفحة لم تتغير، وأنت تغيّرت.\n\n**وأين لا تنفع؟** صفحة فيها شيء مختلف كل مرة: رقم عشوائي في رابط، أو «الساعة الآن». بصمتها تتغير دائماً. الصفحة الأولى في موقعنا كذلك، كما ترى في المثال.\n\nالطلب ما زال طلباً: يدخل الصف، وينتظر دوره.',
        'Each night you download 17 pages, and 16 of them are as they were yesterday. The web has a way to ask only about the change.\n\nWith the page comes a header, the **ETag**: a short text, the fingerprint of this version. You keep it, and the next time you send it:\n\n```http\nGET /beans/yafa\nIf-None-Match: "abce2dbdbb2a"\n```\n\nIt has not changed? The answer is a **304**, without content. That is a **conditional request**. And there is also `Last-Modified` with `If-Modified-Since`, a date in place of the fingerprint. You got both? Send both.\n\n- **The ETag is a text as it is:** with its quotation marks, and with the `W/` in front if there is one. Do not read it, only send it back.\n- **`fetch` in Node keeps nothing** by itself, and gives you the 304 as it came. And its `response.ok` is `false`! So check for the 304 first.\n- **Keep the row with the fingerprint.** A 304 says “as you have it”. And what do you have? A fingerprint without a row is no use.\n- **You changed your reader?** Leave out the fingerprints once. The page has not changed, but you have.\n\n**And where is it no use?** On a page that has something different each time: a random number in a link, or “the time is now”. Its fingerprint always changes. The front page of our website is like that, as you see in the example.\n\nThe request is still a request: it goes into the line, and waits for its turn.'),
      `import { startGuide } from "./guide.mjs";

const store = new Map();                                       // url → { etag, modified, row }; at home this is a file
async function look(url, read) {
  const old = store.get(url), headers = {};
  if (old?.etag) headers["if-none-match"] = old.etag;
  if (old?.modified) headers["if-modified-since"] = old.modified;
  const response = await fetch(url, { headers });
  if (response.status === 304 && old) return { row: old.row, news: false, size: 0 };
  if (!response.ok) throw new Error(\`\${url}: \${response.status}\`);
  const html = await response.text(), row = read(html);
  store.set(url, { etag: response.headers.get("etag"), modified: response.headers.get("last-modified"), row });
  return { row, news: true, size: html.length };
}
const read = html => ({ name: html.match(/<h1>(.*?)<\\/h1>/)[1], price: html.match(/"price":"([\\d.]+)"/)?.[1] ?? null });

const guide = await startGuide(), urls = guide.list.map(bean => \`\${guide.url}/beans/\${bean.slug}\`);
async function night(name) {
  const all = []; for (const url of urls) all.push(await look(url, read));
  const news = all.filter(one => one.news), size = all.reduce((sum, one) => sum + one.size, 0);
  console.log(\`\${name}: \${all.length} rows, \${news.length} new, \${size} characters\`, news.length < 3 ? news.map(one => one.row) : "");
}
await night("Monday   ");
await night("Tuesday  ");
guide.list.find(bean => bean.slug === "yafa").price = 129;
await night("Wednesday");

for (const day of ["first ", "second"]) console.log("the front page,", day, "time:", (await look(guide.url + "/", html => html.length)).news ? "new" : "as it was");
await guide.close();`,
      B('أرسلت `If-None-Match`، وجاءت 304، والكود يقول `if (!response.ok) throw`. ففشلت كل صفحة لم تتغير، أي كلها تقريباً.', 'You sent `If-None-Match`, a 304 came, and the code says `if (!response.ok) throw`. So each page that had not changed failed, and that is nearly all of them.'), { node: 1 }),
    L(B('وأنت تكتب القارئ: صفحة محفوظة', 'While you write the reader: a page that you kept'),
      B('كتابة قارئ صحيح تحتاج ثلاثين تجربة. وكل تجربة تطلب الصفحة من جديد؟ ثلاثون زيارة لأنك نسيت نقطة في محدد.\n\n**اطلبها مرة، واحفظها في ملف، واقرأ من الملف.** هذا **cache**:\n\n- **الاسم:** بصمة العنوان، لا العنوان نفسه. ففيه `/` و`?`، وهما ممنوعان في أسماء الملفات.\n- **ومعه ملف صغير:** العنوان، ومتى جاء. وإلا كان عندك مجلد من الأسماء الغامضة.\n- **العمر:** يوم أثناء الكتابة. ثم تُطلب من جديد.\n- **زر للتجاوز:** ‏`--fresh`.\n\n**ولا تحفظ الفشل.** صفحة 503 محفوظة يوماً كاملاً تعني يوماً كاملاً من «نحن مشغولون».\n\n**وفي الليل؟** أغلقه. برنامج الأسعار الذي يقرأ من ملف عمره يوم يعطيك أسعار أمس، بتاريخ اليوم. أما في الليل فاستعمل الطلب المشروط من الدرس السابق: هو يسأل صاحب الصفحة كل مرة.\n\n**وللمجلد فائدة ثانية:** الصفحات المحفوظة هي **أمثلة الاختبار** غداً. وحين يتغير الموقع، عندك القديمة والجديدة جنباً إلى جنب.\n\nضعه في `.gitignore`. هذه صفحات غيرك، وفيها أسماء ناس.',
        'Writing a reader that is right takes thirty tries. And each try asks for the page again? Thirty visits, because you forgot a dot in a selector.\n\n**Ask for it once, keep it in a file, and read from the file.** That is a **cache**:\n\n- **The name:** a fingerprint of the address, and not the address itself. It has a `/` and a `?`, and these are not allowed in the names of files.\n- **With it a small file:** the address, and when it came. Otherwise you have a folder full of riddles.\n- **The age:** one day while you write. Then it is asked for again.\n- **A way past it:** `--fresh`.\n\n**And do not keep a failure.** A 503 that is kept for a whole day means a whole day of “we are busy”.\n\n**And at night?** Switch it off. A program for prices that reads from a file which is a day old gives you the prices of yesterday with the date of today. For the night take the conditional request of the last lesson: it asks the owner of the page each time.\n\n**And the folder has a second use:** the pages that you kept are the **examples for your tests** tomorrow. And when the website changes, you have the old one and the new one side by side.\n\nPut it into `.gitignore`. These are the pages of others, with names of people in them.'),
      `import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { startGuide } from "./guide.mjs";

const DAY = 86_400_000, FOLDER = "pages";
async function kept(url, { maxAge = DAY, fresh = process.argv.includes("--fresh"), now = Date.now() } = {}) {
  const file = \`\${FOLDER}/\${createHash("sha256").update(url).digest("hex").slice(0, 16)}\`;
  if (!fresh) {
    const note = await readFile(file + ".json", "utf8").then(JSON.parse, () => null);
    if (note && now - note.when < maxAge) return readFile(file + ".html", "utf8");
  }
  const response = await fetch(url), html = await response.text();
  if (!response.ok) throw new Error(\`\${response.status}, and it is not kept\`);
  await mkdir(FOLDER, { recursive: true });
  await writeFile(file + ".html", html);
  await writeFile(file + ".json", JSON.stringify({ url, when: now }));          // last: no note, no page
  return html;
}
const guide = await startGuide({ fail: 1 }), url = guide.url + "/beans/khawlani";
await kept(url).catch(error => console.log("first try:", error.message));

const tries = [/<span class="price">(.*?)</, /class="price">(\\d+)</, /class="price">([^<]+)</];   // three ways to look for the price
for (const [i, pattern] of tries.entries()) console.log("pattern", i + 1, (await kept(url)).match(pattern)?.[1] ?? "nothing");
console.log(guide.seen.length, "requests, one of them the 503");

await kept(url, { now: Date.now() + 2 * DAY }); await kept(url, { fresh: true });
console.log("two days later, and with fresh:", guide.seen.length, "requests,", (await readdir(FOLDER)).length, "files");
await rm(FOLDER, { recursive: true }); await guide.close();`,
      B('نسيت الحفظ مفتوحاً في برنامج الليل. أسبوع كامل والتقرير يقول «لا تغيير»، والأسعار تتحرك.', 'You left the keeping switched on in the program of the night. For a whole week the report said “no change”, while the prices moved.'), { node: 1 }),
    L(B('حدود لكل طلب، وتقرير للزيارة', 'Limits for each request, and a report of the visit'),
      B('أربعة أشياء تعلّق برنامج الليل إلى الصباح. ولكل واحد سطر:\n\n- **لا جواب.** ‏`fetch` في Node تنتظر دقائق. ‏`signal: AbortSignal.timeout(15_000)` تغطي الجواب **والمحتوى** معاً.\n- **محتوى بلا نهاية.** ‏`content-length` قد لا يأتي، وقد يكون حجم المضغوط. فعُدّ ما تقرؤه فعلاً، وتوقف عند حدّك.\n- **إعادة توجيه إلى موقع آخر.** ‏`fetch` تتبعها وحدها حتى 20 مرة. فتصل إلى موقع لم تقرأ له `robots.txt`. اكتب `redirect: "manual"`، وانظر إلى `location` قبل أن تمضي.\n- **حلقة.** ‏`/a` تحوّل إلى `/b`، و`/b` إلى `/a`. خمس قفزات تكفي.\n\n**وفي آخر الليل سطر واحد للتقرير:** كم طلباً، وكم من كل رقم، وكم حجماً، وكم من الوقت، **وأصغر راحة بين طلبين**.\n\nلماذا الأخير؟ لأن `pace` التي كتبتها قد لا تعمل كما تظن. والموقع لا يرى نيتك. يرى الأوقات.\n\n**واحتفظ بالتقارير.** كتب إليك صاحب الموقع: «أنت تثقل علينا». تفتح السجل وتجيب بالأرقام: 17 طلباً، في 03:00، بين كل اثنين ثانية. وإن كان هو المحق، رأيت ذلك قبله.',
        'Four things can hang a program of the night until the morning. And there is a line for each:\n\n- **No answer.** `fetch` in Node waits for minutes. `signal: AbortSignal.timeout(15_000)` covers the answer **and the content** together.\n- **Content without an end.** The `content-length` may not come, and it may be the packed size. So count what you really read, and stop at your limit.\n- **A redirect to another website.** `fetch` follows it by itself, up to 20 times. So you get to a website whose `robots.txt` you have not read. Write `redirect: "manual"`, and look at the `location` before you go on.\n- **A circle.** `/a` sends you to `/b`, and `/b` to `/a`. Five steps are enough.\n\n**And at the end of the night one line for the report:** how many requests, how many of each number, what size, how long, **and the smallest pause between two requests**.\n\nWhy the last one? Because the pace that you wrote may not work as you think. The website does not see what you meant. It sees the times.\n\n**And keep the reports.** The owner of the website writes to you: “You are a burden on us.” You open the log, and answer with numbers: 17 requests, at 03:00, a second between each two. And if they are right, you saw it before they did.'),
      `import { createServer } from "node:http";

async function get(url, { time = 15_000, size = 2_000_000, log = [] } = {}) {
  const signal = AbortSignal.timeout(time), { host } = new URL(url);
  for (let hops = 0; hops < 5; hops++) {
    const note = { url, start: Date.now(), status: 0, bytes: 0 }; log.push(note);
    const response = await fetch(url, { signal, redirect: "manual" });
    note.status = response.status;
    const to = response.status >= 300 && response.status < 400 && response.headers.get("location");
    if (!to) {
      const parts = [];
      for await (const part of response.body ?? []) { parts.push(part); note.bytes += part.length; if (note.bytes > size) throw new Error(\`more than \${size} bytes\`); }
      return { url, status: note.status, text: Buffer.concat(parts).toString("utf8") };
    }
    await response.body?.cancel();
    url = new URL(to, url).href;
    if (new URL(url).host !== host) throw new Error("it sends us to " + new URL(url).hostname);
  }
  throw new Error("too many redirects");
}
const server = createServer((request, response) => {
  const go = location => response.writeHead(302, { location }).end();
  if (request.url === "/old") return go("/new");
  if (request.url === "/new") return response.end("the new page");
  if (request.url === "/circle") return go("/circle");
  if (request.url === "/away") return go("https://partner.test/prices");
  response.write("<h1>");                                                      // "/silent" says no more than that
  if (request.url === "/endless") { const timer = setInterval(() => response.write("again ".repeat(500)), 1); response.on("close", () => clearInterval(timer)); }
});
await new Promise(ready => server.listen(0, "127.0.0.1", ready));
const base = \`http://127.0.0.1:\${server.address().port}\`, log = [];
for (const path of ["/old", "/circle", "/away", "/endless", "/silent"]) {
  await get(base + path, { time: 400, size: 20_000, log }).then(page => console.log(path.padEnd(9), "->", new URL(page.url).pathname, page.text), error => console.log(path.padEnd(9), error.name === "TimeoutError" ? "no end within 400 ms" : error.message));
}
const count = Object.entries(Object.groupBy(log, note => note.status)).map(([status, all]) => \`\${all.length} × \${status}\`).join(", ");
console.log(\`\${log.length} requests: \${count}\`);
server.close(); server.closeAllConnections();`,
      B('‏موقع باع اسمه. صار يحوّل كل صفحة إلى موقع إعلانات، وبرنامجك تبعه 17 مرة كل ليلة، وكتب صفحاته في جدول الأسعار.', 'A website sold its name. It now sent each page to a website with advertisements, and your program followed 17 times each night, and wrote those pages into the table of prices.'), { node: 1 })
  ],
  practice: [
    P('افتح أدوات المتصفح، Network، وزر `http://127.0.0.1:4800/beans/yafa` مرتين.', 'Open the tools of the browser, Network, and visit `http://127.0.0.1:4800/beans/yafa` twice.', 'أين `ETag`؟ وأي رقم جاء في المرة الثانية؟', 'Where is the `ETag`? And which number came the second time?'),
    P('في المثال الأول اجعل `gap` تساوي 10.', 'In the first example let the `gap` be 10.', 'كم 429؟ ومن الذي يرى أنك سريع: أنت أم الخادم؟', 'How many 429? And who sees that you are too fast: you, or the server?'),
    P('احسب ليلة كاملة: ثلاثة مواقع، 120 و40 و800 صفحة، ثانيتان لكل راحة.', 'Count a whole night: three websites with 120, 40 and 800 pages, and a pause of two seconds.', 'متى تنتهي إن بدأت الثالثة صباحاً؟ وأي موقع يحدد ذلك؟', 'When does it end if it begins at three in the morning? And which website decides that?'),
    P('في مثال 304 اجعل القارئ يقرأ الوزن أيضاً، بعد ليلة الاثنين.', 'In the example with the 304, let the reader read the weight as well, after Monday.', 'لماذا لا يظهر الوزن يوم الثلاثاء؟ وكيف تحل ذلك؟', 'Why is there no weight on Tuesday? And how do you solve that?'),
    P('اكتب رسالة قصيرة إلى صاحب موقع تزوره كل ليلة.', 'Write a short letter to the owner of a website that you visit each night.', 'هل فيها: من أنت، وماذا تقرأ، وكم مرة، وكيف يوقفك؟', 'Does it say who you are, what you read, how often, and how they can stop you?'),
    P('في المثال الأخير احذف `signal` وشغّله على `/silent` وحدها.', 'In the last example remove the `signal`, and run it on `/silent` alone.', 'كم انتظرت قبل أن تضغط `Ctrl+C`؟', 'How long did you wait before you pressed `Ctrl+C`?')
  ],
  drills: [
    D(B('اكتب `createLine(gap, sleep)`. تعيد `line(url, work)`: لكل `host` صف، يعمل فيه `work` واحد في كل مرة، وبعد **نهايته** `await sleep(gap)` ثم التالي. أول واحد في الصف بلا انتظار. الصفوف المختلفة تمشي معاً. تعيد `line` ما يعيده `work`، أو ترمي خطأه، وفشل واحد لا يوقف من بعده.', 'Write `createLine(gap, sleep)`. It returns `line(url, work)`: each `host` has a line in which one `work` runs at a time, and after its **end** there is an `await sleep(gap)`, and then the next one. The first in a line does not wait. Different lines move together. `line` returns what the `work` returns, or throws its error, and one failure does not stop those behind it.'),
      `function createLine(gap, sleep) {
  return async (url, work) => {
    await sleep(gap);
    return work();
  };
}`,
      { test: `const log = [], tick = globalThis.setTimeout.bind(globalThis), pause = ms => new Promise(done => tick(done, ms));
const line = createLine(500, async ms => { log.push("sleep " + ms); await pause(1); });
const work = (name, ms, fails) => async () => { log.push(name + " in"); await pause(ms); log.push(name + " out"); if (fails) throw new Error("no " + name); return name; };
const first = line("https://a.test/1", work("a1", 12));
await first;
expect(log.splice(0), ["a1 in", "a1 out"], "the first one does not wait");
const two = [line("https://a.test/2", work("a2", 12, true)).catch(error => error.message), line("https://a.test/3?x=1", work("a3", 2))];
expect(await Promise.all(two), ["no a2", "a3"], "the error, and the next one all the same");
expect(log.splice(0), ["sleep 500", "a2 in", "a2 out", "sleep 500", "a3 in", "a3 out"], "one at a time, with a rest after the end");
await Promise.all([line("https://b.test/", work("b", 15)), line("https://c.test/", work("c", 15))]);
expect(log, ["b in", "c in", "b out", "c out"], "two websites together");` },
      [B('‏`Map` من `host` إلى وعد آخر واحد في الصف.', 'A `Map` from the `host` to the promise of the last one in the line.'), B('احفظ في `Map` نسخة لا ترمي: ‏`mine.catch(() => {})`، وأعد `mine` نفسها.', 'Keep a copy in the `Map` that does not throw: `mine.catch(() => {})`, and return `mine` itself.')],
      `function createLine(gap, sleep) {
  const lines = new Map();
  return (url, work) => {
    const { host } = new URL(url), before = lines.get(host);
    const mine = before ? before.then(() => sleep(gap)).then(() => work()) : Promise.resolve().then(() => work());
    lines.set(host, mine.catch(() => {}));
    return mine;
  };
}`),
    D(B('اكتب `decide(status, retryAfter, now, strikes)`. ‏2xx: ‏`{ do: "take" }`. و304: ‏`"same"`. و404 و410: ‏`"gone"`. و401 و403: ‏`"stop"`. و429 و5xx: ‏`{ do: "wait", until }`، والانتظار من `retryAfter` (ثوانٍ أو موعد قادم، أو `null`)، وإلا `30_000 * 2 ** strikes`. وإن زاد على عشر دقائق: ‏`"stop"`. وأي رقم آخر: ‏`"ask a person"`. و`now` و`until` بأجزاء الألف.', 'Write `decide(status, retryAfter, now, strikes)`. 2xx: `{ do: "take" }`. 304: `"same"`. 404 and 410: `"gone"`. 401 and 403: `"stop"`. 429 and 5xx: `{ do: "wait", until }`, with the wait out of `retryAfter` (seconds, or a date that is still to come, or `null`), and otherwise `30_000 * 2 ** strikes`. If it is more than ten minutes: `"stop"`. And any other number: `"ask a person"`. `now` and `until` are in milliseconds.'),
      `function decide(status, retryAfter, now, strikes) {
  if (status < 400) return { do: "take" };
  return { do: "wait", until: now + retryAfter * 1000 };
}`,
      { test: `const now = Date.UTC(2027, 0, 4, 1, 0, 0), word = (...all) => decide(...all).do;
expect([200, 204, 304, 404, 410, 401, 403].map(status => word(status, null, now, 0)), ["take", "take", "same", "gone", "gone", "stop", "stop"]);
expect(decide(429, "90", now, 2), { do: "wait", until: now + 90_000 });
expect(decide(503, "Mon, 04 Jan 2027 01:05:00 GMT", now, 0), { do: "wait", until: now + 300_000 }, "a date");
expect([0, 1, 2].map(strikes => decide(503, null, now, strikes).until - now), [30_000, 60_000, 120_000], "no header");
expect(decide(500, "soon", now, 1), { do: "wait", until: now + 60_000 }, "a header that says nothing");
expect(decide(429, "Mon, 04 Jan 2027 00:00:00 GMT", now, 0), { do: "wait", until: now + 30_000 }, "a date that has passed");
expect([word(429, "600", now, 0), word(429, "601", now, 0), word(503, null, now, 5)], ["wait", "stop", "stop"], "ten minutes");
expect([word(418, null, now, 0), word(302, null, now, 0)], ["ask a person", "ask a person"]);` },
      [B('احسب الانتظار في دالة صغيرة: نص من أرقام فقط، ثم `Date.parse`، ثم التخمين.', 'Work out the wait in a small function: a text of digits only, then `Date.parse`, then the guess.'), B('‏`Date.parse` قد تعطي `NaN` أو وقتاً مضى. والشرط `wait > 0` يمسك الاثنين.', '`Date.parse` may give a `NaN`, or a time that has passed. The condition `wait > 0` catches both.')],
      `function decide(status, retryAfter, now, strikes) {
  if (status >= 200 && status < 300) return { do: "take" };
  if (status === 304) return { do: "same" };
  if (status === 404 || status === 410) return { do: "gone" };
  if (status === 401 || status === 403) return { do: "stop" };
  if (status !== 429 && status < 500) return { do: "ask a person" };
  const text = retryAfter ?? "", asked = /^\\d+$/.test(text) ? Number(text) * 1000 : Date.parse(text) - now;
  const wait = asked > 0 ? asked : 30_000 * 2 ** strikes;
  return wait > 600_000 ? { do: "stop" } : { do: "wait", until: now + wait };
}`),
    D(B('اكتب `lookAgain(url, old, ask, read)`. ‏`old` إما `undefined` وإما `{ etag, modified, row }`. نادِ `await ask(url, headers)` بالرأسين `if-none-match` و`if-modified-since` لما عندك فقط. ‏304 ومعك `old`: أعد `{ ...old, changed: false }`. و200: اقرأ الصف بـ`read(text)`، وأعد البصمة والتاريخ الجديدين (أو `null`)، و`changed` تكون `true` فقط إن اختلف **الصف** عن القديم. وغيرهما: خطأ فيه الرقم.', 'Write `lookAgain(url, old, ask, read)`. `old` is either `undefined` or `{ etag, modified, row }`. Call `await ask(url, headers)` with the headers `if-none-match` and `if-modified-since`, only for what you have. A 304 and there is an `old`: return `{ ...old, changed: false }`. A 200: read the row with `read(text)`, and return the new fingerprint and date (or `null`), and `changed` is `true` only if the **row** differs from the old one. Anything else: an error with the number in it.'),
      `async function lookAgain(url, old, ask, read) {
  const response = await ask(url, { "if-none-match": old.etag });
  if (!response.ok) throw new Error("failed");
  return { etag: response.headers.get("etag"), row: read(await response.text()), changed: true };
}`,
      { test: `const sent = []; let answer;
const ask = async (url, headers) => { sent.push(headers); return answer(); }, read = text => ({ price: Number(text.match(/\\d+/)[0]) });
const page = (text, headers = {}) => () => new Response(text, { headers });
answer = page("now 139 <i>a1</i>", { ETag: 'W/"a1"' });
const first = await lookAgain("u", undefined, ask, read);
expect(first, { etag: 'W/"a1"', modified: null, row: { price: 139 }, changed: true }, "the first time");
answer = () => new Response(null, { status: 304 });
expect(await lookAgain("u", first, ask, read), { etag: 'W/"a1"', modified: null, row: { price: 139 }, changed: false }, "a 304");
expect(sent, [{}, { "if-none-match": 'W/"a1"' }], "only what you have, and as it was");
answer = page("now 139 <i>b2</i>", { ETag: '"b2"', "Last-Modified": "Sun, 03 Jan 2027 05:00:00 GMT" });
const third = await lookAgain("u", first, ask, read);
expect(third, { etag: '"b2"', modified: "Sun, 03 Jan 2027 05:00:00 GMT", row: { price: 139 }, changed: false }, "a new page with the same row");
answer = page("now 129");
expect((await lookAgain("u", third, ask, read)).changed, true, "a new price");
expect(sent.at(-1), { "if-none-match": '"b2"', "if-modified-since": "Sun, 03 Jan 2027 05:00:00 GMT" });
for (const [status, old] of [[503, first], [304, undefined]]) {
  answer = () => new Response(null, { status });
  expect(await lookAgain("u", old, ask, read).then(() => "fine", error => error.message.includes(String(status))), true, "an error for " + status);
}` },
      [B('افحص 304 قبل `response.ok`، فهي فيها `false`.', 'Check for the 304 before `response.ok`, which is `false` for it.'), B('قارن الصفين بـ`JSON.stringify`، فالقارئ نفسه يكتب الحقول بالترتيب نفسه.', 'Compare the two rows with `JSON.stringify`, for the same reader writes the fields in the same order.')],
      `async function lookAgain(url, old, ask, read) {
  const headers = { ...(old?.etag && { "if-none-match": old.etag }), ...(old?.modified && { "if-modified-since": old.modified }) };
  const response = await ask(url, headers);
  if (response.status === 304 && old) return { ...old, changed: false };
  if (!response.ok) throw new Error(\`\${url}: \${response.status}\`);
  const row = read(await response.text());
  return { etag: response.headers.get("etag"), modified: response.headers.get("last-modified"), row, changed: JSON.stringify(row) !== JSON.stringify(old?.row) };
}`),
    D(B('اكتب `createKeep(get, { maxAge, now })`. تعيد `keep(url)`: تجيب من الذاكرة إن كان عمر الصفحة أقل من `maxAge`، وإلا `await get(url)` وتحفظ. طلبان للعنوان نفسه في اللحظة نفسها: `get` واحدة. والفشل لا يُحفظ. **وإن فشلت `get` وعندك نسخة قديمة، فأعد القديمة.** النتيجة دائماً `{ text, old }`، و`old` تكون `true` في هذه الحالة وحدها. و`now()` تعطي الوقت.', 'Write `createKeep(get, { maxAge, now })`. It returns `keep(url)`: it answers from the memory if the page is younger than `maxAge`, and otherwise does an `await get(url)` and keeps it. Two requests for the same address at the same moment: one `get`. A failure is not kept. **And if `get` fails and you have an old copy, return the old one.** The result is always `{ text, old }`, and `old` is `true` only in that case. `now()` gives the time.'),
      `function createKeep(get, { maxAge, now }) {
  const pages = {};
  return async url => {
    pages[url] ??= await get(url);
    return { text: pages[url], old: false };
  };
}`,
      { test: `let clock = 1000, calls = 0, broken = false;
const get = async url => { calls += 1; const mine = calls; await null; if (broken) throw new Error("busy"); return \`\${url} \${mine}\`; };
const keep = createKeep(get, { maxAge: 100, now: () => clock });
expect(await Promise.all([keep("a"), keep("a"), keep("b")]), [{ text: "a 1", old: false }, { text: "a 1", old: false }, { text: "b 2", old: false }], "the same page at the same moment");
clock += 99; expect(await keep("a"), { text: "a 1", old: false }, "99 is young");
clock += 1; expect(await keep("a"), { text: "a 3", old: false }, "100 is not");
broken = true; clock += 200;
expect(await keep("a"), { text: "a 3", old: true }, "they are busy, and we have an old one");
expect(await keep("c").catch(error => error.message), "busy", "and nothing for c");
broken = false;
expect([await keep("c"), await keep("a")], [{ text: "c 6", old: false }, { text: "a 7", old: false }], "a failure is not kept");
expect(calls, 7);` },
      [B('خريطتان: ما عندك `{ text, when }`، وما هو في الطريق الآن (وعود).', 'Two maps: what you have, `{ text, when }`, and what is on its way now (promises).'), B('احذف من «في الطريق» في `finally`، سواء نجح أم فشل.', 'Remove it from “on its way” in a `finally`, whether it succeeds or fails.')],
      `function createKeep(get, { maxAge, now }) {
  const have = new Map(), coming = new Map();
  async function renew(url) {
    try {
      const text = await get(url);
      have.set(url, { text, when: now() });
      return { text, old: false };
    } catch (error) {
      if (have.has(url)) return { text: have.get(url).text, old: true };
      throw error;
    } finally {
      coming.delete(url);
    }
  }
  return async url => {
    const page = have.get(url);
    if (page && now() - page.when < maxAge) return { text: page.text, old: false };
    if (!coming.has(url)) coming.set(url, renew(url));
    return coming.get(url);
  };
}`),
    D(B('اكتب `visitReport(log)`: في كل سطر `{ url, start, ms, status }`، والأسطر بلا ترتيب. أعد كائناً مفتاحه `host`، وفيه `{ requests, codes, pause, together }`: العدد، وكم من كل رقم، وأصغر راحة من **نهاية** طلب إلى بداية الذي بعده (`null` إن كان واحداً، و0 إن تداخلا)، وأكثر عدد كان مفتوحاً في لحظة واحدة. طلب بدأ في لحظة انتهاء آخر لا يتداخل معه.', 'Write `visitReport(log)`: each line is `{ url, start, ms, status }`, in no order. Return an object with the `host` as the key, and `{ requests, codes, pause, together }`: the number, how many of each status, the smallest pause from the **end** of a request to the start of the next one (`null` if there is only one, and 0 if they overlap), and how many were open at one moment at most. A request that begins at the moment when another one ends does not overlap with it.'),
      `function visitReport(log) {
  const report = {};
  for (const { url, status } of log) {
    const { host } = new URL(url);
    report[host] = { requests: (report[host]?.requests ?? 0) + 1, codes: { [status]: 1 }, pause: 0, together: 1 };
  }
  return report;
}`,
      { test: `const one = (path, start, ms, status = 200) => ({ url: "https://" + path, start, ms, status });
expect(visitReport([one("a.test/3", 5000, 300, 304), one("a.test/1", 0, 400), one("a.test/2", 1400, 2000), one("b.test/1", 100, 50, 503)]), { "a.test": { requests: 3, codes: { 200: 2, 304: 1 }, pause: 1000, together: 1 }, "b.test": { requests: 1, codes: { 503: 1 }, pause: null, together: 1 } });
expect(visitReport([one("a.test/1", 0, 1000), one("a.test/2", 200, 100), one("a.test/3", 900, 50), one("a.test/4", 940, 500)])["a.test"], { requests: 4, codes: { 200: 4 }, pause: 0, together: 3 }, "a long one under all of the others");
expect(visitReport([one("a.test/1", 0, 1000), one("a.test/2", 200, 100), one("a.test/3", 1500, 50)])["a.test"].pause, 0, "the long one is still open");
expect(visitReport([one("a.test/1", 0, 100), one("a.test/2", 100, 100)])["a.test"], { requests: 2, codes: { 200: 2 }, pause: 0, together: 1 }, "end and start at one moment");
expect(visitReport([]), {});` },
      [B('رتّب طلبات كل موقع بالبداية. والراحة: البداية ناقص **أبعد نهاية** حتى الآن، لا نهاية السابق فقط.', 'Sort the requests of each website by their start. The pause is the start minus the **latest end** so far, and not only the end of the one before.'), B('للعدد المفتوح: عند كل بداية، كم طلباً فيه `start <= t` و`end > t`؟', 'For the number that are open: at each start `t`, how many have `start <= t` and `end > t`?')],
      `function visitReport(log) {
  const report = {};
  for (const [host, all] of Object.entries(Object.groupBy(log, one => new URL(one.url).host))) {
    const sorted = all.toSorted((a, b) => a.start - b.start), codes = {};
    let end = null, pause = null, together = 0;
    for (const { start, ms, status } of sorted) {
      codes[status] = (codes[status] ?? 0) + 1;
      if (end !== null) pause = Math.min(pause ?? Infinity, Math.max(0, start - end));
      end = Math.max(end ?? 0, start + ms);
      together = Math.max(together, sorted.filter(one => one.start <= start && one.start + one.ms > start).length);
    }
    report[host] = { requests: all.length, codes, pause, together };
  }
  return report;
}`)
  ],
  code: [
    C(B('‏`guest.mjs`: ضيف مهذب يجمع دروس اليوم، مع تجربة على موقع التدريب', '`guest.mjs`: a polite guest with all lessons of today, and a try on the practice website'), `import { setTimeout as sleep } from "node:timers/promises";

// const guest = createGuest({ agent: "MokhaPrices/1.0 (+https://mokha.test/bot)", gap: 2000 });
// await guest.get(url) → { status, same, url, text }. same: true means "as last time", and the text is empty
export function createGuest({ agent, gap = 2000, time = 15_000, size = 2_000_000, maxWait = 600_000, tags = {} }) {
  const hosts = new Map(), log = [];
  const hostOf = host => hosts.get(host) ?? hosts.set(host, { line: Promise.resolve(), until: 0, strikes: 0, closed: "" }).get(host);
  async function once(url) {
    const note = { url, start: Date.now(), ms: 0, status: 0, bytes: 0 }; log.push(note);
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(time), redirect: "manual", headers: { "user-agent": agent, ...(tags[url] && { "if-none-match": tags[url] }) } });
      note.status = response.status; const parts = [];
      for await (const part of response.body ?? []) { parts.push(part); note.bytes += part.length; if (note.bytes > size) throw new Error(\`\${url}: too large\`); }
      return { status: note.status, headers: response.headers, text: Buffer.concat(parts).toString("utf8") };
    } finally { note.ms = Date.now() - note.start; }
  }
  async function visit(url, state, hops = 0) {
    for (;;) {
      if (state.closed) throw Object.assign(new Error(state.closed), { closed: true });
      await sleep(Math.max(0, state.until - Date.now()));
      const { status, headers, text } = await once(url).finally(() => { state.until = Date.now() + gap; });
      if (status === 401 || status === 403) { state.closed = \`\${new URL(url).host} said no (\${status})\`; continue; }
      if (status === 429 || status >= 500) {
        const after = headers.get("retry-after") ?? "", asked = /^\\d+$/.test(after) ? after * 1000 : Date.parse(after) - Date.now(), wait = asked > 0 ? asked : 30_000 * 2 ** state.strikes;
        if (++state.strikes > 3 || wait > maxWait) state.closed = \`\${new URL(url).host}: not tonight (\${status})\`;
        else state.until = Date.now() + Math.max(gap, wait);
        continue;
      }
      state.strikes = 0;
      if (status === 304) return { status, same: true, url, text: "" };
      if (status >= 300 && status < 400) {
        const to = new URL(headers.get("location") ?? "", url);
        if (to.host !== new URL(url).host || hops === 4) throw new Error(\`\${url} sends us to \${to.href}\`);
        return visit(to.href, state, hops + 1);
      }
      if (status === 200 && headers.get("etag")) tags[url] = headers.get("etag");
      return { status, same: false, url, text };
    }
  }
  return { log, tags, get(url) { const state = hostOf(new URL(url).host), mine = state.line.then(() => visit(url, state)); state.line = mine.catch(() => {}); return mine; } };
}

// a try: the practice website wants 30 ms between two requests
const { startGuide } = await import("./guide.mjs"), site = await startGuide({ pace: 30 });
const guest = createGuest({ agent: "MokhaPrices/1.0 (+https://mokha.test/bot)", gap: 60 });
const pages = ["/beans/haraz", "/beans/yafa", "/beans/haraz", "/beanz"].map(path => guest.get(site.url + path));
for (const { status, same, url, text } of await Promise.all(pages)) console.log(status, same ? "as last time" : text.match(/<h1>(.*?)<\\/h1>/)?.[1], new URL(url).pathname);
console.log(guest.log.length, "requests, at once:", Math.max(...site.seen.map(one => one.together)));
await site.close();`, { node: 1 })
  ],
  words: [
    W('conditional request', 'طلب يقول: أرسلها فقط إن تغيّرت', 'a request that says: send it only if it has changed', 'With conditional requests the second night had no content at all.'),
    W('ETag', 'بصمة قصيرة لنسخة من الصفحة', 'a short fingerprint of one version of a page', 'Send the ETag back exactly as it came.'),
    W('cache', 'نسخة محفوظة تغني عن الطلب من جديد', 'a copy that is kept, so that you need not ask again', 'While you write the reader, read from the cache.'),
    W('redirect', 'جواب يقول: الصفحة في عنوان آخر', 'an answer that says: the page is at another address', 'The redirect went to another website, so we stopped.'),
    W('politeness', 'ألا تثقل على الموقع الذي تزوره', 'not being a burden on the website that you visit', 'Politeness means one request at a time, and a pause.'),
    W('bandwidth', 'كمية البيانات التي تمر في الشبكة', 'the amount of data that goes through the network', 'Images take most of the bandwidth, so we never ask for them.')
  ],
  read: [
    R('MDN: HTTP conditional requests', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests', 'اقرأ البداية، وجزء Cache update', 'Read the beginning, and the part about the update of a cache'),
    R('MDN: Request.redirect', 'https://developer.mozilla.org/en-US/docs/Web/API/Request/redirect', 'ثلاث قيم، وماذا تعني `manual`', 'The three values, and what `manual` means')
  ],
  challenge: B('اكتب `night.mjs`: يأخذ العناوين من خريطة الموقع، ويزورها بـ`guest.mjs`، ويحفظ `tags` والصفوف في ملف. شغّله مرتين على `startGuide({ pace: 30 })`. في المرة الثانية يجب أن ترى 17 جواباً 304، و17 صفاً كاملاً. ثم اجعل `guide.set.fail = 2` وشاهد الصف كله ينتظر. اطبع في الآخر تقرير الزيارة بـ`visitReport(guest.log)`.',
        'Write `night.mjs`: it takes the addresses from the sitemap, visits them with `guest.mjs`, and keeps the `tags` and the rows in a file. Run it twice against `startGuide({ pace: 30 })`. The second time you should see 17 answers with a 304, and 17 whole rows. Then set `guide.set.fail = 2`, and watch the whole line wait. At the end print the report of the visit with `visitReport(guest.log)`.'),
  quiz: [
    Q(B('عندك خمسة مواقع، وراحة ثانيتين. كيف تنظم الطلبات؟', 'You have five websites, and a pause of two seconds. How do you arrange the requests?'), [
      B('صف لكل موقع، والصفوف معاً', 'a line for each website, all moving together'),
      B('صف واحد طويل للجميع', 'one long line for all of them'),
      B('خمسة طلبات معاً لكل موقع', 'five requests at once for each website'),
      B('كل الطلبات معاً ثم راحة', 'all requests at once, and then a pause')
    ], B('الراحة لمن تزوره. والموقع الثاني لا يعرف شيئاً عن زيارتك للأول.', 'The pause is for the one whom you visit. The second website knows nothing about your visit to the first.')),
    Q(B('‏`for` مع `await`، بلا راحة. الموقع يجيب في 20 جزءاً من الألف. كم طلباً في الثانية؟', 'A `for` with an `await`, and no pause. The website answers in 20 milliseconds. How many requests a second?'), [
      B('نحو خمسين', 'about fifty'),
      B('واحد فقط', 'only one'),
      B('نحو خمسة', 'about five'),
      B('عشرون تماماً', 'exactly twenty')
    ], B('‏1000 ÷ 20 = 50. «واحد بعد الآخر» ليست «واحد كل ثانية».', '1000 ÷ 20 = 50. “One after the other” is not “one each second”.')),
    Q(B('جاء 304، و`response.ok` هي `false`. ماذا يعني؟', 'A 304 came, and `response.ok` is `false`. What does it mean?'), [
      B('لم تتغير، خذ الصف المحفوظ', 'it has not changed, so take the row that you kept'),
      B('الصفحة حُذفت من الموقع', 'the page was removed from the website'),
      B('الموقع يرفض برنامجك', 'the website refuses your program'),
      B('خطأ في الشبكة، أعد بعد قليل', 'a fault of the network, so try again in a while')
    ], B('هذا نجاح، لا فشل. و`ok` تعني 200 إلى 299 فقط، فافحص 304 قبلها.', 'This is a success, and no failure. `ok` only means 200 to 299, so check for the 304 before it.')),
    Q(B('بدأ الموقع يجيب 403 لكل شيء. ما الخطوة الصحيحة؟', 'The website now answers everything with a 403. What is the right step?'), [
      B('أتوقف وأكتب لهم', 'I stop, and write to them'),
      B('أغيّر اسم برنامجي', 'I change the name of my program'),
      B('أستعمل عناوين أخرى', 'I use other addresses'),
      B('أعيد كل دقيقة', 'I try again each minute')
    ], B('قالوا لا. الالتفاف على ذلك يجعل الأمر أسوأ، وقد يكون مخالفاً للقانون.', 'They said no. Going around it makes things worse, and may be against the law.')),
    Q(B('أين تستعمل الصفحات المحفوظة في ملفات؟', 'Where do you use the pages that are kept in files?'), [
      B('أثناء كتابة القارئ واختباره', 'while the reader is written and tested'),
      B('في برنامج الأسعار كل ليلة', 'in the program for the prices each night'),
      B('بدل الطلب المشروط دائماً', 'always in place of a conditional request'),
      B('حين يجيب الموقع بـ403', 'when the website answers with a 403')
    ], B('في الليل تريد سعر الليلة. والملف يعطيك سعر يوم حفظه.', 'At night you want the price of that night. The file gives you the price of the day when it was kept.')),
    Q(B('لماذا لا تكفي `content-length` لحماية الذاكرة؟', 'Why is the `content-length` not enough to protect the memory?'), [
      B('قد تغيب، أو تكون للمضغوط', 'it may be missing, or mean the packed size'),
      B('لأنها تأتي بعد المحتوى دائماً', 'because it always comes after the content'),
      B('لأنها بالحروف لا بالبايتات', 'because it counts letters and not bytes'),
      B('لأن المتصفح وحده يقرؤها', 'because only a browser can read it')
    ], B('هي وعد من الخادم. والعدّ أثناء القراءة هو الحماية الحقيقية.', 'It is a promise of the server. Counting while you read is the real protection.')),
    T(B('اكتب اسم الرأس الذي ترسل فيه ETag المحفوظة.', 'Write the name of the header in which you send the ETag that you kept.'), ['if-none-match', 'If-None-Match', 'if-none-match:'], B('معناه: أرسل الصفحة إن لم تطابق هذه البصمة أي نسخة عندك.', 'It means: send the page if this fingerprint matches none that you have now.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst now = Date.parse("2027-01-04T01:00:00Z");\nconst waits = ["90", "Mon, 04 Jan 2027 01:02:00 GMT"].map(text =>\n  /^\\d+$/.test(text) ? Number(text) : (Date.parse(text) - now) / 1000);\nconsole.log(waits.join(" "));\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst now = Date.parse("2027-01-04T01:00:00Z");\nconst waits = ["90", "Mon, 04 Jan 2027 01:02:00 GMT"].map(text =>\n  /^\\d+$/.test(text) ? Number(text) : (Date.parse(text) - now) / 1000);\nconsole.log(waits.join(" "));\n\n```'), ['90 120'], B('الأول ثوانٍ كما هو. والثاني موعد بعد دقيقتين، أي 120 ثانية.', 'The first one is seconds as it is. The second one is a date two minutes ahead, which is 120 seconds.'), {}),
    O(B('رتّب طلباً واحداً لضيف مهذب.', 'Put one request of a polite guest in order.'), [
      B('انتظر دورك في صف الموقع', 'wait for your turn in the line of the website'),
      B('انتظر حتى تنتهي الراحة', 'wait until the pause is over'),
      B('أرسل الطلب مع ETag المحفوظة', 'send the request with the ETag that you kept'),
      B('انظر إلى الرقم قبل المحتوى', 'look at the number before the content'),
      B('اكتب الطلب في السجل', 'write the request into the log')
    ], B('الراحة بعد الدور، لأنها تبدأ من نهاية الطلب السابق.', 'The pause comes after the turn, for it begins at the end of the request before.'))
  ]
};
