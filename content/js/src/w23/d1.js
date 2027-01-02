// JavaScript week 23, day 1 — a browser that obeys: when a browser is the right way, the first script, browser/context/page and closing, "loaded" is not "ready", and watching what it does.
// Measured 2027-01-02 with Playwright 1.64.0 (its own Chromium, and Edge 159) in Node 24 on Windows; facts also checked in the release notes up to 1.66. The website is portal.mjs, our own, on 127.0.0.1.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('متصفح يطيعك', 'A browser that obeys'),
  goal: B('تعرف متى تحتاج متصفحاً ومتى لا، وتشغّله من كودك، وتنتظر الصفحة حتى تجهز، وتغلقه مهما حدث، وترى ما يفعله.',
        'You know when you need a browser and when you do not, start it from your code, wait until a page is ready, close it whatever happens, and see what it does.'),
  learn: [
    L(B('متى تحتاج متصفحاً؟', 'When do you need a browser?'),
      B('مورّد البن «Tihama Beans» له موقع قديم. الأسعار فيه، والفواتير، وصفحة الطلب. ولا API. كل صباح تفتح سارة الموقع، وتنسخ الأسعار إلى الجدول، وتنزّل الفاتورة. عشر دقائق كل يوم.\n\n**Playwright** مكتبة تقود متصفحاً حقيقياً من كودك: تفتح صفحة، وتكتب في حقل، وتضغط زراً، وتقرأ ما ظهر. كل ما تفعله سارة بيدها.\n\n**لكنه آخر الطرق، لا أولها.** المتصفح بطيء، وكبير، وينكسر حين يتغير الموقع. فاسأل بهذا الترتيب:\n\n1. **هل لهم API؟** اسأل المورّد. رسالة واحدة قد توفر عليك أسبوعاً.\n2. **هل يرسلون ملفاً؟** ‏CSV كل ليلة بالبريد يكفي (الأسبوع 22).\n3. **هل البيانات في HTML الذي يأتي أولاً؟** إذن `fetch` تكفي، وهذا الأسبوع القادم.\n4. **وإلا فالمتصفح:** صفحة تملأ نفسها بجافاسكريبت، أو دخول بكلمة سر، أو زر يجب أن يُضغط.\n\n**وقبل الكود سؤال أهم: هل يجوز؟**\n\n- حساب **لك**، وموقع **يعرف** أنك تفعل هذا. اسأل، واحفظ الجواب المكتوب.\n- اقرأ صفحة الشروط. في موقعنا مثلاً: «البرامج تزور ليلاً، بين 01:00 و05:00، صفحة واحدة في كل مرة».\n- ما يمنع البرامج، مثل CAPTCHA، جوابه واضح: **لا**. لا تبحث عن حيلة. اتصل بهم.\n\n**وسنتدرب على موقع لنا.** ملف `portal.mjs` (في آخر هذه الصفحة) موقع مورّد كامل على جهازك: دخول، وأسعار، وطلبات، وفواتير. اكسره كما تشاء، فلن تزعج أحداً.',
        'The coffee supplier “Tihama Beans” has an old website. The prices are in it, the invoices, and a page for orders. And no API. Each morning Sara opens the website, copies the prices into the sheet, and downloads the invoice. Ten minutes each day.\n\n**Playwright** is a library that drives a real browser from your code: it opens a page, writes into a field, presses a button, and reads what has appeared. All that Sara does by hand.\n\n**But it is the last way, and not the first.** A browser is slow and big, and your code breaks when the website changes. So ask in this order:\n\n1. **Do they have an API?** Ask the supplier. One message may save you a week.\n2. **Do they send a file?** A CSV by mail each night is enough (week 22).\n3. **Is the data in the HTML that comes first?** Then `fetch` is enough, and that is next week.\n4. **Otherwise the browser:** a page that fills itself with JavaScript, a sign-in with a password, or a button that has to be pressed.\n\n**And before the code there is a bigger question: is it allowed?**\n\n- An account of **your own**, and a website that **knows** that you do this. Ask, and keep the written answer.\n- Read the page with the terms. On our website it says for example: “Programs may visit at night, between 01:00 and 05:00, with one page at a time”.\n- Where something keeps programs out, such as a CAPTCHA, the answer is clear: **no**. Do not look for a trick. Call them.\n\n**And we practise on a website of our own.** The file `portal.mjs` (at the end of this page) is a whole supplier website on your computer: sign-in, prices, orders, invoices. Break it as you like, and you disturb nobody.'),
      `function bestWay({ api, file, allowed, inFirstHtml, signIn }) {
  if (!allowed) return "stop: ask them first";
  if (api) return "the API";
  if (file) return "the file that they send";
  if (inFirstHtml && !signIn) return "fetch, without a browser";
  return "a browser";
}

const wishes = {
  "prices of Tihama Beans": { allowed: true, signIn: true },
  "the exchange rate":      { allowed: true, api: true },
  "the list of holidays":   { allowed: true, inFirstHtml: true },
  "prices of a rival":      { allowed: false, inFirstHtml: true },
};
for (const [wish, facts] of Object.entries(wishes)) console.log(wish.padEnd(24), bestWay(facts));`,
      B('كتبت برنامجاً يقود المتصفح شهراً، ثم قال المورّد في مكالمة: «عندنا ملف CSV كل ليلة، لم يسأل أحد».', 'You wrote a program that drives a browser for a month, and then the supplier said on the phone: “We have a CSV file each night. Nobody asked.”'), { run: 'js' }),
    L(B('أول سكربت', 'The first script'),
      B('مجلد جديد، وأربعة أوامر:\n\n```bash\nnpm init -y\nnpm pkg set type=module\nnpm install playwright\nnpx playwright install chromium\n```\n\nالأمر الأخير ينزّل متصفحاً خاصاً بـPlaywright، مئات من الميغابايت. **ولا تريد التنزيل؟** استعمل الذي عندك:\n\n```js\nchromium.launch({ channel: "msedge" })   // or "chrome"\n```\n\nوكلاهما يكفي لهذا الأسبوع: جربنا الاثنين. الذي عندك يحدّث نفسه متى شاء، والمنزَّل يبقى كما هو حتى تحدّثه أنت. لذلك نختار المنزَّل للخادم.\n\n**ثلاث كلمات في كل سكربت:**\n\n- ‏`launch()` يشغّل المتصفح. بلا نافذة: هذا هو **headless**، وهو الأصل.\n- ‏`newPage()` تفتح صفحة.\n- ‏`goto(url)` يذهب إلى عنوان، وينتظر حتى تُحمَّل الصفحة.\n\n**وكل شيء يحتاج `await`.** المتصفح برنامج آخر، والكلام معه رسائل تذهب وتعود. ‏`await` منسية تعني ضغطة على صفحة لم تُفتح بعد.\n\n**وتذكّر صورة الشاشة:** ‏`page.screenshot({ path: "home.png" })`. حين لا ترى نافذة، فهذه عينك.\n\n**والإصدار.** جربنا هذا الأسبوع كله في 1.64، والأحدث اليوم 1.66. المكتبة تخرج نسخة كل شهر تقريباً، ولكل نسخة متصفحها. لذلك بعد كل تحديث: ‏`npx playwright install chromium` من جديد.',
        'A new folder, and four commands:\n\n```bash\nnpm init -y\nnpm pkg set type=module\nnpm install playwright\nnpx playwright install chromium\n```\n\nThe last one downloads a browser just for Playwright, some hundreds of megabytes. **And you do not want to download it?** Use the one that you have:\n\n```js\nchromium.launch({ channel: "msedge" })   // or "chrome"\n```\n\nBoth are enough for this week: we tried the two. The one that you have updates itself whenever it likes, and the downloaded one stays as it is until you update it. So for a server we take the downloaded one.\n\n**Three words in every script:**\n\n- `launch()` starts the browser. Without a window: that is **headless**, and it is what you get if you say nothing.\n- `newPage()` opens a page.\n- `goto(url)` goes to an address, and waits until the page has loaded.\n\n**And everything needs an `await`.** The browser is another program, and talking to it means messages that go and come back. A forgotten `await` is a click on a page that is not open yet.\n\n**And remember the picture:** `page.screenshot({ path: "home.png" })`. When you see no window, this is your eye.\n\n**And the version.** We tried all of this week in 1.64, and the newest today is 1.66. There is a new one about every month, and each has its own browser. So after every update: `npx playwright install chromium` once more.'),
      `import { chromium } from "playwright";
import { startPortal } from "./portal.mjs";

const portal = await startPortal();                    // our website, on this computer
const browser = await chromium.launch();               // without a window
const page = await browser.newPage();

await page.goto(portal.url);
console.log("title:  ", await page.title());
console.log("heading:", await page.getByRole("heading", { level: 1 }).textContent());
console.log("we are at", new URL(page.url()).pathname);

await page.screenshot({ path: "home.png" });
await browser.close();
await portal.close();
// title:   Sign in - Tihama Beans
// heading: Sign in
// we are at /login`,
      B('نسيت `await` أمام `page.goto`. مرة يعمل ومرة لا، فأضفت «انتظر ثلاث ثوان». صار بطيئاً، وما زال مرة يعمل ومرة لا.', 'You forgot the `await` before `page.goto`. Sometimes it worked and sometimes not, so you added “wait three seconds”. Now it is slow, and it still works only sometimes.'), { show: 1, lang: 'js' }),
    L(B('متصفح، وسياق، وصفحة', 'Browser, context, page'),
      B('ثلاثة صناديق، واحد داخل الآخر:\n\n| | ما هو | كم يكلّف |\n|---|---|---|\n| ‏**browser** | البرنامج نفسه | ذاكرة كثيرة، ونحو نصف ثانية ليبدأ، وعلى جهازنا من ثانية إلى 15 ليُغلق: واحد يكفي |\n| ‏**context** | زائر: كعكاته، ودخوله، ولغته | شيء قليل: واحد لكل حساب |\n| ‏**page** | تبويب | شيء قليل |\n\n**السياق (browser context) هو الأهم.** كل سياق نظيف تماماً، كأنه نافذة خفية جديدة. سياقان معاً هما زائران لا يعرف أحدهما الآخر: هدى داخلة في الأول، والثاني ما زال عند باب الدخول. والمثال يريك ذلك.\n\n**وفيه إعداداتك:** ‏`browser.newContext({ locale: "en-GB", timezoneId: "Asia/Riyadh" })`. الموقع يرى هذه اللغة وهذه الساعة، لا لغة الخادم وساعته. تذكّرها حين ينتقل البرنامج إلى خادم في بلد آخر: «اليوم» قد يصير أمس.\n\n**وأغلق دائماً.** خطأ في السطر العاشر، ولم يصل الكود إلى `browser.close()`. يبقى المتصفح مفتوحاً في الذاكرة، بلا نافذة تراها. بعد أسبوع من الليالي: أربعون متصفحاً، وخادم واقف. فالإغلاق في `finally`، وهو يعمل مهما حدث.\n\n**لذلك كتبنا لك `open.mjs`.** يشغّل الموقع والمتصفح، ويدخل بالحساب، ويعطيك الصفحة، ثم يغلق الكل في `finally`. كل أمثلة الأسبوع تبدأ به:\n\n```js\nawait visit({ slow: 500 }, async ({ page, url, portal }) => { … });\n```\n\nما في `{ }` الأولى إعدادات الموقع: كم هو بطيء، وهل تغيّر تصميمه. اقرأ الملف الآن، فهو ثلاثون سطراً.',
        'Three boxes, one inside the other:\n\n| | What it is | What it costs |\n|---|---|---|\n| **browser** | the program itself | much memory, about half a second to start, and on our computer one to 15 seconds to close: one is enough |\n| **context** | a visitor: cookies, sign-in, language | very little: one for each account |\n| **page** | a tab | very little |\n\n**The context (browser context) matters most.** Each one is completely clean, as if it were a new private window. Two contexts at once are two visitors who do not know each other: Huda is signed in with the first, and the second still stands at the door. The example shows it.\n\n**And your settings are in it:** `browser.newContext({ locale: "en-GB", timezoneId: "Asia/Riyadh" })`. The website sees this language and this clock, and not those of the server. Think of it when the program moves to a server in another country: “today” may turn into yesterday.\n\n**And always close.** An error in line ten, and the code never got to `browser.close()`. The browser stays open in memory, without a window that you could see. After some weeks of nights: forty browsers, and a server that stands still. So closing belongs into `finally`, which runs whatever happens.\n\n**That is why we wrote `open.mjs` for you.** It starts the website and the browser, signs in, gives you the page, and then closes everything in `finally`. All examples of the week begin with it:\n\n```js\nawait visit({ slow: 500 }, async ({ page, url, portal }) => { … });\n```\n\nWhat is in the first `{ }` are settings of the website: how slow it is, and whether it has a new design. Read the file now. It has thirty lines.'),
      `import { visit } from "./open.mjs";

await visit({}, async ({ page, browser, url }) => {
  const stranger = await (await browser.newContext()).newPage();   // a second visitor in the same browser

  for (const [name, one] of [["Huda", page], ["stranger", stranger]]) {
    await one.goto(url + "/invoices");
    console.log(name.padEnd(9), await one.getByRole("heading", { level: 1 }).textContent());
  }
  const rome = await browser.newContext({ locale: "it-IT", timezoneId: "Europe/Rome" });
  const tab = await rome.newPage();
  console.log(await tab.evaluate(() => [navigator.language, new Date(0).getHours()].join(", ")));
});

const failed = await visit({}, async () => { throw new Error("line ten"); }).catch(error => error.message);
console.log("failed in", failed, "- and the browser is closed");
// Huda      Invoices
// stranger  Sign in
// it-IT, 1
// failed in line ten - and the browser is closed`,
      B('حسابان لفرعين، وسياق واحد. دخل الثاني فخرج الأول، ونزلت فواتير الملقا في مجلد العليا.', 'Two accounts for two branches, and one context. The second sign-in threw out the first, and the invoices of Malqa landed in the folder of Olaya.'), { show: 1, lang: 'js' }),
    L(B('«حُمّلت» لا تعني «جاهزة»', '“Loaded” does not mean “ready”'),
      B('‏`goto` انتهى. فهل تقرأ الأسعار الآن؟ **لا.** الصفحة وصلت فارغة، وفيها كلمة `Loading…`. ثم تسأل جافاسكريبت الخادم، وتنتظر، وترسم الجدول. الإنسان يرى ذلك ويصبر. والبرنامج يقرأ في اللحظة نفسها، فيجد صفر أسعار، **بلا خطأ**.\n\n**والحل السيئ** أول ما يخطر: ‏`page.waitForTimeout(3000)`. في يوم سريع ضاعت ثلاث ثوان. وفي يوم بطيء لا تكفي. رقم لا يصح أبداً.\n\n**والحل الصحيح: انتظر الشيء نفسه، لا الوقت.** ماذا يرى الإنسان حين تجهز الصفحة؟ سطر يقول «1 إلى 10 من 22»:\n\n```js\nawait page.getByText("1 to 10 of 22").waitFor();\n```\n\nتنتهي في اللحظة التي يظهر فيها. وإن لم يظهر، تفشل بعد المهلة وتقول لك ماذا كانت تنتظر.\n\n**ولا تحتاج أن تفعل هذا قبل كل ضغطة.** ‏`click` و`fill` تنتظران بأنفسهما، وهذا درس الغد. أما **القراءة** فأكثرها لا ينتظر: ‏`allTextContents()` و`count()` تجيبان عن هذه اللحظة. فالقاعدة: **قبل أن تقرأ قائمة، انتظر علامة أنها اكتملت.**\n\n**و`networkidle`؟** ستجده في مقالات كثيرة: «انتظر حتى تهدأ الشبكة». موقع فيه إعلان يتجدد لا يهدأ أبداً، والهدوء لا يعني أن الجدول رُسم. توثيق Playwright نفسه ينصح بتركه.\n\n**والمهلة.** ثلاثون ثانية إن لم تقل شيئاً. في ملفنا خمس: ‏`context.setDefaultTimeout(5_000)`. فشل سريع أفضل أثناء التعلّم. وفي الليل أعطه أكثر.',
        '`goto` has finished. So do you read the prices now? **No.** The page arrived empty, with the word `Loading…` in it. Then JavaScript asks the server, waits, and draws the table. A person sees that and is patient. The program reads in the same moment, and finds no prices at all, **without an error**.\n\n**The bad solution** is the first that comes to mind: `page.waitForTimeout(3000)`. On a fast day, three seconds are lost. On a slow day, they are not enough. A number that is never right.\n\n**And the right solution: wait for the thing, and not for the time.** What does a person see when the page is ready? A line that says “1 to 10 of 22”:\n\n```js\nawait page.getByText("1 to 10 of 22").waitFor();\n```\n\nIt ends in the moment in which the line appears. And if it does not appear, it fails after the time limit, and tells you what it was waiting for.\n\n**And you need not do that before each click.** `click` and `fill` wait by themselves, and that is the lesson of tomorrow. But most ways of **reading** do not wait: `allTextContents()` and `count()` answer for this moment. So here is the rule: **before you read a list, wait for a sign that it is complete.**\n\n**And `networkidle`?** You will find it in many articles: “wait until the network is quiet”. A website with advertising that keeps changing is never quiet, and quiet does not mean that the table was drawn. The documentation of Playwright itself advises against it.\n\n**And the time limit.** Thirty seconds, if you say nothing. In our file it is five: `context.setDefaultTimeout(5_000)`. Failing fast is better while you learn. At night, give it more.'),
      `import { visit } from "./open.mjs";

for (const slow of [0, 400, 1500]) await visit({ slow }, async ({ page, url }) => {
  await page.goto(url + "/prices");
  const early = await page.getByRole("row").count();          // right after goto

  await page.goto(url + "/prices");
  await page.waitForTimeout(600);                             // "that will be enough"
  const guessed = await page.getByRole("row").count();

  await page.goto(url + "/prices");
  await page.getByText("1 to 10 of 22").waitFor();            // what a person waits for
  const ready = await page.getByRole("row").count();

  console.log(\`the server needs \${slow} ms: after 600 ms \${guessed} rows, when ready \${ready} rows\`);
  if (slow > 100) console.log("   right after goto:", early, "rows, and no error");
});
// the server needs 0 ms: after 600 ms 11 rows, when ready 11 rows
// the server needs 400 ms: after 600 ms 11 rows, when ready 11 rows
//    right after goto: 0 rows, and no error
// the server needs 1500 ms: after 600 ms 0 rows, when ready 11 rows
//    right after goto: 0 rows, and no error`,
      B('قرأ البرنامج صفر أسعار في ليلة بطيئة، وكتب في الجدول أن كل شيء نفد. لم يكن في السجل خطأ واحد.', 'On a slow night the program read no prices at all, and wrote into the sheet that everything was sold out. There was not one error in the log.'), { show: 1, lang: 'js' }),
    L(B('انظر ماذا يفعل', 'Watch what it does'),
      B('برنامج بلا نافذة يفشل، وأنت تخمّن. لا تخمّن. عندك أربع طرق لتراه:\n\n1. **بنافذة:** ‏`launch({ headless: false, slowMo: 400 })`. هذا هو **headed**: ترى كل ضغطة، وبينها 400 ملي ثانية. في ملفنا: ‏`SHOW=1 node main.mjs`، وفي PowerShell: ‏`$env:SHOW=1; node main.mjs`.\n2. **توقّف هنا:** ‏`await page.pause()` يوقف البرنامج ويفتح **Inspector**: تضغط على عنصر في الصفحة فيعطيك السطر الذي يجده. يحتاج نافذة.\n3. **سجّل ما تفعله يدك:** هذا هو **codegen**:\n\n```bash\nnode portal.mjs\nnpx playwright codegen http://127.0.0.1:4700\n```\n\n   (كل أمر في نافذة أوامر.) تضغط وتكتب، وهو يكتب الكود. بداية جيدة، لا نهاية: يكتب كل ضغطة زائدة، ويكتب كلمة السر التي كتبتها. احذف الاثنين.\n4. **صورة:** ‏`page.screenshot({ path, fullPage: true })`. الوحيدة التي تعمل ليلاً.\n\n**واسمع ما تقوله الصفحة:**\n\n```js\npage.on("console", message => console.log("page says:", message.text()));\npage.on("pageerror", error => console.log("page broke:", error.message));\npage.on("request", request => …);\n```\n\nخطأ في كود الموقع يفسر كثيراً مما تظنه خطأ في كودك.\n\n**والمثال يعدّ الطلبات.** افتح صفحة الأسعار وفيها إعلانات: كم طلباً خرج من أجل عشرة أسعار؟ تذكّر الرقم. هو ثمن المتصفح على جهازك، وعلى خادمهم أيضاً. في اليوم الرابع نخفضه.',
        'A program without a window fails, and you guess. Do not guess. There are four ways to see it:\n\n1. **With a window:** `launch({ headless: false, slowMo: 400 })`. That is **headed**: you see every click, with 400 milliseconds in between. In our file: `SHOW=1 node main.mjs`, and in PowerShell: `$env:SHOW=1; node main.mjs`.\n2. **Stop here:** `await page.pause()` stops the program and opens the **Inspector**: you click on something in the page, and it gives you the line that finds it. It needs a window.\n3. **Record what your hand does:** that is **codegen**:\n\n```bash\nnode portal.mjs\nnpx playwright codegen http://127.0.0.1:4700\n```\n\n   (Each command in a terminal of its own.) You click and type, and it writes the code. A good start, and not an end: it writes down every click too many, and the password that you typed. Delete both.\n4. **A picture:** `page.screenshot({ path, fullPage: true })`. The only one that works at night.\n\n**And listen to what the page says:**\n\n```js\npage.on("console", message => console.log("page says:", message.text()));\npage.on("pageerror", error => console.log("page broke:", error.message));\npage.on("request", request => …);\n```\n\nAn error in the code of the website explains much that you take for an error in yours.\n\n**And the example counts requests.** Open the page with the prices, with advertising on it: how many requests went out for ten prices? Remember the number. It is what a browser costs on your computer, and on their server too. On day four we bring it down.'),
      `import { stat } from "node:fs/promises";
import { visit } from "./open.mjs";

await visit({ crowd: true }, async ({ page, url }) => {
  const kinds = {};
  page.on("request", request => { kinds[request.resourceType()] = (kinds[request.resourceType()] ?? 0) + 1; });
  page.on("pageerror", error => console.log("page broke:", error.message));

  await page.goto(url + "/prices");
  await page.getByText("1 to 10 of 22").waitFor();
  console.log("requests for ten prices:", kinds);

  await page.evaluate(() => setTimeout(() => { nowhere.click(); }));       // a mistake of the website, made by us
  await page.screenshot({ path: "prices.png", fullPage: true });
  console.log("the picture is there:", (await stat("prices.png")).size > 1000);
});
// requests for ten prices: { document: 1, image: 30, fetch: 1 }
// page broke: nowhere is not defined
// the picture is there: true`,
      B('رفعت إلى Git ما كتبه codegen كما هو. في السطر السابع كلمة سر المورّد، بحروف واضحة.', 'You pushed to Git what codegen wrote, as it was. In line seven there was the password of the supplier, in clear letters.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('انسخ `portal.mjs`، وشغّله بـ`node portal.mjs`، وافتح العنوان في متصفحك.', 'Copy `portal.mjs`, start it with `node portal.mjs`, and open the address in your browser.', 'ادخل، وانظر إلى الصفحات الخمس. ماذا يغطي أسفل الصفحة؟', 'Sign in, and look at the five pages. What covers the lower part of the page?'),
    P('ثبّت Playwright، وشغّل أول سكربت.', 'Install Playwright, and run the first script.', 'افتح `home.png`: هل هي صفحة الدخول؟', 'Open `home.png`: is it the page for signing in?'),
    P('شغّل المثال الثالث ومعه `SHOW=1`.', 'Run the third example with `SHOW=1`.', 'كم نافذة ظهرت؟ وهل أُغلقت كلها بعد الخطأ؟', 'How many windows appeared? And were they all closed after the error?'),
    P('غيّر `waitForTimeout(600)` في المثال الرابع إلى 2000.', 'Change the `waitForTimeout(600)` of the fourth example to 2000.', 'كم ثانية ضاعت حين كان الخادم سريعاً؟ وكم تحتاج إن صار يأخذ أربع ثوان؟', 'How many seconds were lost when the server was fast? And how many do you need if it takes four seconds?'),
    P('سجّل بـcodegen: دخول، ثم الأسعار، ثم بحث عن `Decaf`.', 'Record with codegen: signing in, then the prices, then a search for `Decaf`.', 'عُدّ الأسطر التي تحذفها. وهل كلمة السر فيها؟', 'Count the lines that you delete. And is the password in there?'),
    P('اكتب ثلاثة أعمال تفعلها أنت أو زميلك في موقع كل أسبوع.', 'Write down three things that you or a colleague do on a website every week.', 'لكل واحد: API، أم ملف، أم متصفح؟ وهل سألت إن كان يجوز؟', 'For each: an API, a file, or a browser? And did you ask whether it is allowed?')
  ],
  drills: [
    D(B('اكتب `withBrowser(launch, work)`: شغّل المتصفح بـ`await launch()`، وأعطه لـ`work`، وأعد ما تعيده. أغلقه بـ`await browser.close()` دائماً، حتى لو رمت `work` خطأ. والخطأ يجب أن يصل إلى من ناداك.', 'Write `withBrowser(launch, work)`: start the browser with `await launch()`, give it to `work`, and return what it returns. Always close it with `await browser.close()`, even if `work` throws an error. And the error has to reach whoever called you.'),
      `async function withBrowser(launch, work) {
  const browser = await launch();
  const result = await work(browser);
  await browser.close();
  return result;
}`,
      { test: `let open = 0;
const launch = async () => { open++; return { name: "b", close: async () => { open--; } }; };
expect(await withBrowser(launch, async browser => browser.name + "1"), "b1", "the result comes back");
expect(open, 0, "closed after good work");
let message = "no error";
try { await withBrowser(launch, async () => { throw new Error("line ten"); }); } catch (error) { message = error.message; }
expect(open, 0, "closed after an error");
expect(message, "line ten", "the error reaches the caller");
message = "no error";
try { await withBrowser(async () => { throw new Error("no browser here"); }, async () => 1); } catch (error) { message = error.message; }
expect(message, "no browser here", "if it never started, there is nothing to close");` },
      [B('‏`try { … } finally { … }` بلا `catch`: الخطأ يمر، والإغلاق يحدث.', '`try { … } finally { … }` without a `catch`: the error passes, and the closing happens.'), B('اكتب `return await work(browser)`. بلا `await` يُغلق المتصفح قبل أن ينتهي العمل.', 'Write `return await work(browser)`. Without the `await`, the browser is closed before the work is done.')],
      `async function withBrowser(launch, work) {
  const browser = await launch();
  try {
    return await work(browser);
  } finally {
    await browser.close();
  }
}`),
    D(B('اكتب `shotName(title, at)` لاسم صورة: الوقت من `at.toISOString()` حتى الثانية، مع `-` مكان `:`، ثم `-`، ثم العنوان بحروف صغيرة: كل ما ليس `a-z` أو `0-9` يصير `-` واحدة، بلا `-` في الطرفين، و40 حرفاً على الأكثر. ثم `.png`. وإن لم يبق من العنوان شيء فاكتب `page`.', 'Write `shotName(title, at)` for the name of a picture: the time from `at.toISOString()` up to the second, with `-` in place of `:`, then `-`, then the title in small letters: all that is not `a-z` or `0-9` becomes a single `-`, with no `-` at the ends, and at most 40 characters. Then `.png`. And if nothing is left of the title, write `page`.'),
      `function shotName(title, at) {
  return at.toISOString() + "-" + title + ".png";
}`,
      { test: `const at = new Date("2027-01-02T09:05:07.123Z");
expect(shotName("New order: 3 bags?", at), "2027-01-02T09-05-07-new-order-3-bags.png");
expect(shotName("  Prices / Tihama Beans ", at), "2027-01-02T09-05-07-prices-tihama-beans.png");
expect(shotName("طلب", at), "2027-01-02T09-05-07-page.png", "nothing left of the title");
const long = shotName("a".repeat(39) + " bcd", at);
expect(long, "2027-01-02T09-05-07-" + "a".repeat(39) + ".png", "cut at 40, and no - at the end");` },
      [B('الوقت: ‏`at.toISOString().slice(0, 19).replaceAll(":", "-")`.', 'The time: `at.toISOString().slice(0, 19).replaceAll(":", "-")`.'), B('اقطع عند 40 أولاً، ثم احذف `-` من الطرفين. وإلا بقيت واحدة في آخر الاسم.', 'Cut at 40 first, and then remove the `-` at the ends. Otherwise one may stay at the end of the name.')],
      `function shotName(title, at) {
  const time = at.toISOString().slice(0, 19).replaceAll(":", "-");
  const name = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-/, "").slice(0, 40).replace(/-$/, "");
  return \`\${time}-\${name || "page"}.png\`;
}`),
    D(B('شروط الموقع: «البرامج تزور بين 01:00 و05:00 بتوقيت الرياض». اكتب `mayVisit(at)`: ‏`true` من 01:00 تماماً إلى ما قبل 05:00. ‏`at` لحظة `Date`، والخادم قد يكون في أي بلد. الرياض دائماً UTC+3.', 'The terms of the website: “Programs may visit between 01:00 and 05:00, Riyadh time”. Write `mayVisit(at)`: `true` from exactly 01:00 until just before 05:00. `at` is a moment, a `Date`, and the server may be in any country. Riyadh is always UTC+3.'),
      `function mayVisit(at) {
  return at.getHours() >= 1 && at.getHours() <= 5;
}`,
      { test: `expect(mayVisit(new Date("2027-01-02T01:00:00+03:00")), true, "01:00 exactly");
expect(mayVisit(new Date("2027-01-02T04:59:59+03:00")), true, "a second before five");
expect(mayVisit(new Date("2027-01-02T05:00:00+03:00")), false, "05:00 exactly");
expect(mayVisit(new Date("2027-01-02T00:59:00+03:00")), false, "a minute early");
expect(mayVisit(new Date("2027-01-01T22:30:00Z")), true, "22:30 UTC is 01:30 in Riyadh");
expect(mayVisit(new Date("2027-01-02T03:00:00Z")), false, "03:00 UTC is 06:00 in Riyadh");` },
      [B('لا تستعمل `getHours()`: تجيب بساعة الجهاز.', 'Do not use `getHours()`: it answers with the clock of the computer.'), B('‏`(at.getUTCHours() + 3) % 24` هي ساعة الرياض.', '`(at.getUTCHours() + 3) % 24` is the hour in Riyadh.')],
      `function mayVisit(at) {
  const hour = (at.getUTCHours() + 3) % 24;
  return hour >= 1 && hour < 5;
}`),
    D(B('اكتب `readWhenReady(read, ready, tries, pause)`: ناد `await read()`. إن كانت `ready(value)` صحيحة فأعد القيمة. وإلا انتظر `pause` ملي ثانية وحاول من جديد، `tries` مرات في الكل. ثم ارمِ `Error` رسالته `never ready: ` ثم آخر قيمة بـ`JSON.stringify`.', 'Write `readWhenReady(read, ready, tries, pause)`: call `await read()`. If `ready(value)` is true, return the value. Otherwise wait `pause` milliseconds and try again, `tries` times in all. Then throw an `Error` with the message `never ready: ` and the last value as `JSON.stringify` writes it.'),
      `async function readWhenReady(read, ready, tries, pause) {
  return read();
}`,
      { test: `let asked = 0;
const read = async () => (++asked < 3 ? "Loading…" : "1 to 10 of 22");
expect(await readWhenReady(read, text => text !== "Loading…", 5, 5), "1 to 10 of 22", "the third answer");
expect(asked, 3, "and not one question more");
asked = 0; let message = "no error";
try { await readWhenReady(async () => { asked++; return []; }, list => list.length > 0, 4, 1); } catch (error) { message = error.message; }
expect(message, "never ready: []", "the error says what it saw");
expect(asked, 4, "four tries, and no more");
expect(await readWhenReady(async () => 0, value => value === 0, 1, 1), 0, "a zero may be the right answer");` },
      [B('احفظ آخر قيمة في متغير خارج الحلقة، كي تقولها في الخطأ.', 'Keep the last value in a variable outside the loop, so that the error can say it.'), B('الانتظار: ‏`await new Promise(done => setTimeout(done, pause))`.', 'Waiting: `await new Promise(done => setTimeout(done, pause))`.')],
      `async function readWhenReady(read, ready, tries, pause) {
  let value;
  for (let i = 0; i < tries; i++) {
    value = await read();
    if (ready(value)) return value;
    await new Promise(done => setTimeout(done, pause));
  }
  throw new Error("never ready: " + JSON.stringify(value));
}`),
    M(B('حدّثت Playwright، فقال البرنامج إن المتصفح غير موجود. اكتب الأمر الذي ينزّل Chromium وحده لهذه النسخة.', 'You updated Playwright, and the program said that the browser is missing. Write the command that downloads only Chromium for this version.'), ['npx playwright install chromium', 'npx playwright install chromium --only-shell', 'npx playwright install --only-shell chromium', 'npx playwright install chromium --with-deps', 'npx playwright install --with-deps chromium'],
      [B('يبدأ بـ`npx playwright`.', 'It starts with `npx playwright`.'), B('بلا اسم ينزّل ثلاثة متصفحات. اكتب اسم واحد.', 'Without a name it downloads three browsers. Write the name of one.')])
  ],
  code: [
    C(B('‏`portal.mjs`: موقع المورّد على جهازك. انسخه إلى مجلد الأسبوع', '`portal.mjs`: the website of the supplier on your computer. Copy it into the folder of the week'), `// A small supplier portal for your computer: "Tihama Beans", an old website without an API for its customers.
// Made for practice. No packages, no internet: Node starts it on 127.0.0.1 and it forgets everything when it stops.
//   node portal.mjs            open http://127.0.0.1:4700 and look around (buyer@mokha.test, the password is coffee-4711)
//   startPortal({ ... })       for programs; see the settings below
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const NAMES = ["House blend", "Yirgacheffe", "Decaf", "Sidamo", "Guji", "Harari", "Huila", "Narino", "Antigua", "Cobán",
  "Tarrazu", "Santos", "Cerrado", "Mandheling", "Java", "Kenya AA", "Kilimanjaro", "Khawlani", "Haraz", "Bani Matar", "Filter paper", "Drip bags"];
const PRICES = [68, 84, 75, 79.5, 96, 88, 71, 73, 82, 77, 91, 62, 64.5, 80, 78, 99, 87, 140, 155, 148, 9.25, 31];
const escape = text => String(text).replace(/[&<>"]/g, sign => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);
const money = amount => amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " SAR";

export const PEOPLE = { "buyer@mokha.test": "coffee-4711" };
export const INVOICES = [
  { id: "INV-880", date: "2027-01-02", lines: [["House blend", 20, 68], ["Decaf", 6, 75]] },
  { id: "INV-874", date: "2026-12-26", lines: [["Yirgacheffe", 12, 84], ["Filter paper", 40, 9.25]] },
  { id: "INV-861", date: "2026-12-12", lines: [["House blend", 16, 66]] },
];

// The settings. Each of them is something that real websites do.
//   slow      milliseconds before the prices arrive             look      1 or 2: before and after a new design. 2 shows the old rows until the new ones are there
//   session   milliseconds until you are signed out             code      a text: the second step asks for this code
//   banner    a cookie banner lies over the page                fail      how many times the prices answer 503 first
//   lose      how many orders are kept, but the answer is lost  prices    your own list [{ item, price, stock }]
//   closed    a text: every page shows it, with the status 200  crowd     true: 30 pieces of advertising on every page
export async function startPortal({ port = 0, slow = 300, look = 1, session = 3_600_000, code = "", banner = false, fail = 0, lose = 0, closed = "", crowd = false, prices } = {}) {
  const set = { slow, look, session, code, banner, fail, lose, closed, crowd };
  const list = prices ?? NAMES.map((item, i) => ({ item, price: PRICES[i], stock: i % 7 === 4 ? 0 : 20 + i * 3 }));
  const signedIn = new Map(), orders = [], seen = [], wrong = {};
  const odd = () => "c" + randomBytes(3).toString("hex");           // class names that change each time, as build tools make them

  const page = (title, body, { user = "", script = "" } = {}) => \`<!doctype html><html lang="en"><meta charset="utf-8"><title>\${title} - Tihama Beans</title>
<style>body{font:16px system-ui;margin:0 auto;max-width:900px;padding:16px}nav a{margin-right:14px}td,th{padding:6px 12px;text-align:left;border-bottom:1px solid #ddd}
label{display:block;margin:10px 0}[role=alert]{color:#a11}.over{position:fixed;inset:auto 0 0 0;height:70%;background:#fffbe9;border-top:2px solid #704214;padding:20px}[hidden]{display:none}</style>
\${user ? \`<nav aria-label="Main"><a href="/">Home</a><a href="/prices">Prices</a><a href="/orders">Orders</a><a href="/order">New order</a><a href="/invoices">Invoices</a><a href="/terms" target="_blank">Terms</a></nav>\` : ""}
<main><h1>\${title}</h1>\${body}</main>
\${set.crowd ? Array.from({ length: 30 }, (_, i) => \`<img alt="" width="8" height="8" src="/ad/\${i}.svg">\`).join("") : ""}
\${set.banner && user ? \`<div class="over" role="dialog" aria-label="Cookies"><p>We use cookies.</p><button onclick="this.parentElement.remove()">Accept all</button> <button onclick="this.parentElement.remove()">Only necessary</button></div>\` : ""}
<script>\${script}</script></html>\`;

  const pricesPage = () => page("Prices", \`
<form role="search" onsubmit="event.preventDefault();from=0;load()"><label>Search <input type="search" id="q"></label></form>
<p role="status" id="s">Loading…</p><div id="list"></div><button id="next" disabled>Next page</button><p id="basket">Basket: 0</p>\`, { user: "x", script: \`
let from = 0, basket = 0; const $ = id => document.getElementById(id);
async function load() {
  \${set.look === 1 ? '$("s").textContent = "Loading…"; ' : ""}$("next").disabled = true;
  const response = await fetch("/api/prices?from=" + from + "&q=" + encodeURIComponent($("q").value));
  if (!response.ok) { $("s").textContent = "The prices are not available right now."; $("s").setAttribute("role", "alert"); return; }
  $("s").setAttribute("role", "status");
  const { rows, total } = await response.json();
  const price = row => row.price.toLocaleString("en-US", { minimumFractionDigits: 2 }) + " SAR", stock = row => row.stock ? "In stock" : "Sold out";
  const button = row => '<button ' + (row.stock ? "" : "disabled") + ' onclick="add()">Add to basket</button>';
  $("list").innerHTML = \${set.look === 1}
    ? '<table class="\${odd()}"><thead><tr><th>Item</th><th>Price</th><th>Stock</th><th></th></tr></thead><tbody>' + rows.map(row => '<tr class="\${odd()}"><td>' + row.item + "</td><td>" + price(row) + "</td><td>" + stock(row) + "</td><td>" + button(row) + "</td></tr>").join("") + "</tbody></table>"
    : '<div class="\${odd()}"><table><thead><tr><th>Stock</th><th>Item</th><th>New price</th><th>Price</th><th></th></tr></thead><tbody>' + rows.map(row => "<tr><td>" + stock(row) + "</td><td><b>" + row.item + "</b></td><td></td><td><span>" + price(row) + "</span></td><td>" + button(row) + "</td></tr>").join("") + "</tbody></table></div>";
  $("s").textContent = (total ? from + 1 : 0) + " to " + (from + rows.length) + " of " + total; $("next").disabled = from + rows.length >= total;
}
function add() { basket++; $("basket").textContent = "Basket: " + basket; }
$("next").onclick = () => { from += 10; load(); }; load();\` });

  const orderPage = (problem = "") => page("New order", \`\${problem ? \`<p role="alert">\${escape(problem)}</p>\` : ""}
<form method="post" action="/order" enctype="multipart/form-data" onsubmit="return confirm('Send ' + this.pieces.value + ' x ' + this.item.value + '?')">
<label>Item <select name="item" required><option value="">Choose…</option>\${list.map(row => \`<option \${row.stock ? "" : "disabled"}>\${escape(row.item)}</option>\`).join("")}</select></label>
<label>Pieces <input name="pieces" type="number" min="1" required></label>
<label>Delivery day <input name="day" type="date" required></label>
<label>Your reference <input name="reference" maxlength="20"></label>
<label><input name="gate" type="checkbox" value="yes"> Leave at the gate</label>
<label>Purchase order <input name="file" type="file"></label>
<iframe title="Delivery times" src="/times" width="400" height="90"></iframe>
<p><button>Send order</button></p></form>\`, { user: "x" });

  const server = createServer(async (request, response) => {
    const url = new URL(request.url, "http://x"), path = url.pathname, chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString("utf8");
    if (path === "/favicon.ico") return response.writeHead(204).end();
    seen.push({ method: request.method, path: path + url.search, agent: request.headers["user-agent"] ?? "", at: Date.now() });
    const send = (status, text, headers = {}) => response.writeHead(status, { "content-type": "text/html; charset=utf-8", ...headers }).end(text);
    const go = (to, headers = {}) => response.writeHead(303, { location: to, ...headers }).end();
    if (path.startsWith("/ad/")) return send(200, '<svg xmlns="http://www.w3.org/2000/svg"><rect width="8" height="8"/></svg>', { "content-type": "image/svg+xml" });
    if (set.closed) return send(200, page("Notice", \`<p>\${escape(set.closed)}</p>\`));

    const cookie = Object.fromEntries((request.headers.cookie ?? "").split("; ").filter(Boolean).map(part => part.split("=")));
    const visit = signedIn.get(cookie.sid), user = visit && visit.ends > Date.now() && !visit.waits ? visit.email : "";
    const fields = new URLSearchParams(body);
    if (path === "/login" && request.method === "GET") return send(200, page("Sign in", \`<form method="post"><label>Email <input name="email" type="email"></label><label>Password <input name="password" type="password"></label><button>Sign in</button></form>\${url.searchParams.has("bye") ? "<p>You were signed out.</p>" : ""}\`));
    if (path === "/login") {
      const email = fields.get("email") ?? "";
      if ((wrong[email] ?? 0) >= 3) return send(200, page("Sign in", \`<p role="alert">This account is locked. Call us.</p>\`));
      if (!PEOPLE[email] || PEOPLE[email] !== fields.get("password")) { wrong[email] = (wrong[email] ?? 0) + 1; return send(200, page("Sign in", \`<p role="alert">Email or password is wrong.</p><form method="post"><label>Email <input name="email" type="email"></label><label>Password <input name="password" type="password"></label><button>Sign in</button></form>\`)); }
      const sid = randomBytes(12).toString("hex"); signedIn.set(sid, { email, ends: Date.now() + set.session, waits: !!set.code }); wrong[email] = 0;
      return go(set.code ? "/code" : "/", { "set-cookie": \`sid=\${sid}; HttpOnly; Path=/; SameSite=Lax\` });
    }
    if (path === "/code" && visit?.waits) {
      if (request.method === "POST" && fields.get("code") === set.code) { visit.waits = false; return go("/"); }
      return send(200, page("One more step", \`\${request.method === "POST" ? '<p role="alert">This code is wrong.</p>' : ""}<form method="post"><label>Code from your phone <input name="code" autocomplete="one-time-code"></label><button>Continue</button></form>\`));
    }
    if (!user) return path.startsWith("/api/") ? send(401, '{"error":"sign in first"}', { "content-type": "application/json" }) : go("/login?bye=1");

    if (path === "/") return send(200, page("Welcome, Mokha Coffee", \`<p>Your last invoice: \${INVOICES[0].id}</p><p><a href="/prices">See the prices</a></p>\`, { user }));
    if (path === "/prices") return send(200, pricesPage());
    if (path === "/api/prices") {
      await new Promise(done => setTimeout(done, set.slow));
      if (set.fail > 0) { set.fail--; return send(503, '{"error":"busy"}', { "content-type": "application/json" }); }
      const q = (url.searchParams.get("q") ?? "").toLowerCase(), from = Number(url.searchParams.get("from") ?? 0), found = list.filter(row => row.item.toLowerCase().includes(q));
      return send(200, JSON.stringify({ rows: found.slice(from, from + 10), total: found.length }), { "content-type": "application/json" });
    }
    if (path === "/times") return send(200, \`<!doctype html><title>Times</title><fieldset><legend>Delivery time</legend><label><input type="radio" name="t" onclick="parent.picked='morning'"> Morning</label><label><input type="radio" name="t" onclick="parent.picked='evening'"> Evening</label></fieldset>\`);
    if (path === "/terms") return send(200, page("Terms", "<p>Programs may visit at night, between 01:00 and 05:00, with one page at a time. Do not publish our prices.</p>", { user }));
    if (path === "/invoices") return send(200, page("Invoices", \`<table><thead><tr><th>Number</th><th>Date</th><th>Total</th><th></th></tr></thead><tbody>\${INVOICES.map(one => \`<tr><td>\${one.id}</td><td>\${one.date}</td><td>\${money(one.lines.reduce((sum, [, n, p]) => sum + n * p, 0))}</td><td><form method="post" action="/invoices/\${one.id}"><button>Download CSV</button></form></td></tr>\`).join("")}</tbody></table>\`, { user }));
    if (path.startsWith("/invoices/")) {
      const one = INVOICES.find(invoice => invoice.id === path.slice(10)); if (!one) return send(404, page("Not found", "", { user }));
      return send(200, "item,pieces,price\\n" + one.lines.map(line => line.join(",")).join("\\n") + "\\n", { "content-type": "text/csv", "content-disposition": \`attachment; filename="\${one.id}.csv"\` });
    }
    if (path === "/order" && request.method === "GET") return send(200, orderPage());
    if (path === "/order") {
      const field = name => body.match(new RegExp(\`name="\${name}"(?:; filename="([^"]*)")?[^]*?\\\\r\\\\n\\\\r\\\\n([^]*?)\\\\r\\\\n--\`))?.slice(1) ?? [];
      const order = { id: "T-" + (501 + orders.length), item: field("item")[1], pieces: Number(field("pieces")[1]), day: field("day")[1], reference: field("reference")[1] ?? "", gate: field("gate")[1] === "yes", file: field("file")[0] ?? "" };
      const row = list.find(one => one.item === order.item);
      if (!row || !(order.pieces > 0)) return send(200, orderPage("Choose an item and a number of pieces."));
      if (order.pieces > row.stock) return send(200, orderPage(\`Only \${row.stock} left of \${order.item}.\`));
      orders.push(order);
      if (set.lose > 0) { set.lose--; return send(502, page("Something went wrong", "<p>The server did not answer in time.</p>")); }
      return go(\`/orders/\${order.id}\`);
    }
    if (path === "/orders") return send(200, page("Orders", orders.length ? \`<table><thead><tr><th>Number</th><th>Reference</th><th>Item</th><th>Pieces</th></tr></thead><tbody>\${orders.map(one => \`<tr><td>\${one.id}</td><td>\${escape(one.reference)}</td><td>\${escape(one.item)}</td><td>\${one.pieces}</td></tr>\`).join("")}</tbody></table>\` : "<p>No orders yet.</p>", { user }));
    const order = orders.find(one => path === \`/orders/\${one.id}\`);
    if (order) return send(200, page(\`Order \${order.id}\`, \`<p role="status">We received your order: \${order.pieces} x \${escape(order.item)}, for \${order.day}.</p>\`, { user }));
    send(404, page("Not found", "<p>No such page.</p>", { user }));
  });
  await new Promise((ready, problem) => server.once("error", problem).listen(port, "127.0.0.1", ready));
  return { url: \`http://127.0.0.1:\${server.address().port}\`, set, list, orders, seen, signOutAll: () => signedIn.clear(),
    close: () => new Promise(done => { server.close(done); server.closeAllConnections(); }) };
}

if (process.argv[1]?.endsWith("portal.mjs")) console.log("The portal is open:", (await startPortal({ port: 4700, slow: 700, banner: true })).url, "(stop it with Ctrl+C)");`, { lang: 'js', show: 1 }),
    C(B('‏`open.mjs`: يفتح الموقع والمتصفح، ويغلق كل شيء', '`open.mjs`: opens the website and the browser, and closes everything'), `// Opens the portal and a browser, lets you work, and closes both, whatever happens.
//   SHOW=1 node main.mjs     shows the window, and goes slowly
import { chromium } from "playwright";
import { startPortal } from "./portal.mjs";

export async function signIn(page, url, email = "buyer@mokha.test", password = "coffee-4711") {
  await page.goto(url + "/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
}

export async function visit(settings, work) {
  const show = !!process.env.SHOW;
  const portal = await startPortal(settings);
  const browser = await chromium.launch({ headless: !show, slowMo: show ? 400 : 0 });   // { channel: "msedge" } uses the Edge that you have
  try {
    const context = await browser.newContext();
    context.setDefaultTimeout(5_000);                    // 30 seconds, if you say nothing
    const page = await context.newPage();
    if (settings.signIn !== false) await signIn(page, portal.url);
    return await work({ page, context, browser, portal, url: portal.url });
  } finally {
    await browser.close();
    await portal.close();
  }
}`, { lang: 'js', show: 1 })
  ],
  words: [
    W('Playwright', 'مكتبة تقود متصفحاً حقيقياً من الكود', 'a library that drives a real browser from code', 'Playwright downloads the invoice each night.'),
    W('browser automation', 'أن يستعمل برنامج المتصفح مكان الإنسان', 'a program that uses the browser in place of a person', 'Use browser automation only when there is no API.'),
    W('browser context', 'زائر نظيف له كعكاته ودخوله وحده', 'a clean visitor with cookies and a sign-in of its own', 'Each branch gets its own browser context.'),
    W('headless', 'متصفح يعمل بلا نافذة', 'a browser that runs without a window', 'On the server the browser is headless.'),
    W('headed', 'متصفح تظهر نافذته', 'a browser with its window shown', 'I ran it headed to see the click.'),
    W('codegen', 'أداة تكتب الكود وأنت تضغط', 'a tool that writes the code while you click', 'I started from codegen, and then cleaned it up.')
  ],
  read: [
    R('Playwright: Library', 'https://playwright.dev/docs/library', 'اقرأ First script. وانظر إلى الفرق بين المكتبة وأداة الاختبار', 'Read First script. And look at the difference between the library and the test tool'),
    R('Playwright: Navigations', 'https://playwright.dev/docs/navigations', 'اقرأ When is the page loaded، وHydration', 'Read When is the page loaded, and Hydration')
  ],
  challenge: B('اكتب `tour.mjs`: يدخل، ويمر على الصفحات الخمس، ويحفظ صورة كاملة لكل واحدة باسم `shotName`، ويطبع لكل صفحة: عنوانها، وكم طلباً خرج، وكم ملي ثانية أخذت. ثم اجعل صفحة منها غير موجودة: يجب أن تكتمل الباقية، وأن يُغلق المتصفح، وأن يكون `exitCode` واحداً.',
        'Write `tour.mjs`: it signs in, goes through the five pages, keeps a full picture of each with a name from `shotName`, and prints for each page: its title, how many requests went out, and how many milliseconds it took. Then let one of them be a page that does not exist: the others have to be completed, the browser has to be closed, and the `exitCode` has to be 1.'),
  quiz: [
    Q(B('يرسل المورّد ملف CSV بالبريد كل ليلة، وفيه كل الأسعار. وموقعه فيه الأسعار نفسها خلف دخول. ماذا تستعمل؟', 'The supplier sends a CSV file by mail each night, with all prices in it. The website has the same prices behind a sign-in. What do you use?'), [
      B('الملف الذي يصل بالبريد', 'the file that comes by mail'),
      B('متصفحاً يدخل كل ليلة', 'a browser that signs in nightly'),
      B('الاثنين معاً دائماً', 'always both of them'),
      B('‏`fetch` مع كلمة السر', '`fetch` with the password')
    ], B('الملف أبسط، ولا ينكسر حين يتغير التصميم. المتصفح آخر الطرق.', 'The file is simpler, and does not break when the design changes. A browser is the last way.')),
    Q(B('حسابان لفرعين عند المورّد نفسه، في الليلة نفسها. ما أقل ما يفصل بينهما؟', 'Two accounts for two branches at the same supplier, in the same night. What is the least that keeps them apart?'), [
      B('سياق لكل حساب', 'one context for each account'),
      B('متصفح لكل حساب', 'one browser for each account'),
      B('صفحة لكل حساب', 'one page for each account'),
      B('جهاز لكل حساب', 'one computer for each account')
    ], B('الكعكات في السياق. صفحتان في سياق واحد لهما الدخول نفسه.', 'Cookies belong to the context. Two pages in one context share the same sign-in.')),
    Q(B('‏`goto` انتهى، و`count()` على صفوف الجدول أعادت 0، بلا خطأ. ما أقرب سبب؟', '`goto` has finished, and `count()` for the rows of the table gave 0, without an error. What is the most likely reason?'), [
      B('الجدول لم يُرسم بعد', 'the table is not drawn yet'),
      B('الموقع حظر البرنامج', 'the website blocked the program'),
      B('‏`count()` تحتاج نافذة', '`count()` needs a window'),
      B('المتصفح أُغلق قبلها', 'the browser was closed before')
    ], B('‏`goto` تنتظر تحميل الصفحة، لا ما تطلبه بعدها. و`count()` تجيب عن هذه اللحظة.', '`goto` waits for the page to load, and not for what it asks for afterwards. And `count()` answers for this moment.')),
    Q(B('أي سطر ينتظر جدول الأسعار كما يجب؟', 'Which line waits for the table of prices in the right way?'), [
      '`await page.getByText("1 to 10 of 22").waitFor()`',
      '`await page.waitForTimeout(3000)`',
      '`await page.goto(url, { waitUntil: "networkidle" })`',
      '`await page.reload()`'
    ], B('ينتهي لحظة يظهر ما يدل على اكتمال الجدول، ويفشل بوضوح إن لم يظهر.', 'It ends in the moment in which the sign of a complete table appears, and fails clearly if it does not.')),
    Q(B('عند باب المورّد CAPTCHA جديد. ماذا تفعل؟', 'There is a new CAPTCHA at the door of the supplier. What do you do?'), [
      B('أتوقف وأتصل بهم', 'I stop, and I call them'),
      B('أبحث عن خدمة تحله', 'I look for a service that solves it'),
      B('أبطئ البرنامج حتى لا يظهر', 'I slow down so that it does not appear'),
      B('أشغّله بنافذة ظاهرة', 'I run it with a window')
    ], B('‏CAPTCHA تقول إن البرامج غير مرحب بها. الجواب اتفاق معهم، لا حيلة.', 'A CAPTCHA says that programs are not welcome. The answer is an agreement with them, and not a trick.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nlet open = 0;\nasync function work() {\n  open++;\n  try { throw new Error("x"); }\n  finally { open--; }\n}\nwork().catch(error => console.log(error.message, open));\n\n```', 'What does this code print? (one line)\n\n```js\n\nlet open = 0;\nasync function work() {\n  open++;\n  try { throw new Error("x"); }\n  finally { open--; }\n}\nwork().catch(error => console.log(error.message, open));\n\n```'), ['x 0'], B('‏`finally` أغلقت قبل أن يصل الخطأ إلى `catch` عند من ناداها.', '`finally` closed it before the error reached the `catch` of the caller.'), {}),
    T(B('اكتب اسم الخيار في `launch` الذي يجعل بين كل خطوة وأخرى وقتاً تراه العين.', 'Write the name of the option of `launch` that puts some time between one step and the next, so that the eye can follow.'), ['slowMo', 'slowMo: 400'], B('مع `headless: false` ترى كل ضغطة. وفي الليل لا تستعمله.', 'Together with `headless: false` you see each click. At night you do not use it.'), { sp: 0 }),
    T(B('اكتب الكلمة الإنجليزية الواحدة للمتصفح الذي يعمل بلا نافذة.', 'Write the one English word for a browser that runs without a window.'), ['headless'], B('وهو الأصل في `launch()`. ونافذة ظاهرة اسمها headed.', 'It is what `launch()` gives you if you say nothing. With a window, it is called headed.'), {}),
    O(B('رتّب من الأفضل إلى الأخير: كيف تأخذ الأسعار من مورّد؟', 'Put them in order, from the best to the last: how do you get the prices from a supplier?'), [
      B('API رسمي', 'an official API'),
      B('ملف يرسلونه كل ليلة', 'a file that they send each night'),
      B('‏`fetch` لصفحة مفتوحة للجميع', '`fetch` for a page that is open to all'),
      B('متصفح يدخل ويضغط', 'a browser that signs in and clicks')
    ], B('كلما نزلت صار أبطأ وأسهل كسراً. فلا تنزل درجة قبل أن تسأل عن التي فوقها.', 'Each step down is slower and breaks more easily. So do not go down before you have asked about the one above.'))
  ]
};
