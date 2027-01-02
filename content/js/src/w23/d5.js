// JavaScript week 23, day 5 — a visit every night: the right page and believable numbers, a whole visit again in a clean context, pictures and traces when it fails, the page apart from the decisions, and where it runs.
// Measured 2027-01-02 with Playwright 1.64.0 and its own Chromium on Windows. Not run by us: the Docker image and a Linux server; what is said about them is from the documentation of 1.66.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('زيارة كل ليلة', 'A visit every night'),
  goal: B('تجعل برنامجك يعرف الليلة الغريبة، ويعيد الزيارة حين تنفع الإعادة فقط، ويترك دليلاً حين يفشل، ويعيش بعد تغيير التصميم، ويعمل على خادم كضيف مهذب.',
        'You let your program notice a strange night, repeat a visit only when that helps, leave evidence when it fails, survive a new design, and run on a server as a polite guest.'),
  learn: [
    L(B('200، وكل شيء خطأ', 'A 200, and everything is wrong'),
      B('الثالثة فجراً. الموقع مغلق للصيانة، ويقول ذلك في صفحة جميلة رقمها 200. برنامجك لم يجد الجدول، أو أسوأ: وجد جدولاً فارغاً، وكتب «لا أصناف». وفي الصباح باع الفرع كأن البن نفد.\n\nالمتصفح لا يعرف أن هذه ليلة غريبة. أنت تعلّمه، بسؤالين:\n\n**1. هل أنا في الصفحة الصحيحة؟** بعد كل `goto`: العنوان الكبير هو الذي أريده. إن لم يكن، فاقرأ ما كُتب وضعه في الخطأ:\n\n```js\nconst title = await page.getByRole("heading", { level: 1 }).innerText();\nif (title !== "Prices") throw new Error(`this is not Prices, but "${title}": ${text}`);\n```\n\n«مغلق حتى 06:00» في الرسالة توفر على سارة عشر دقائق من البحث.\n\n**2. هل الأرقام معقولة؟** قارنها بأمس. هذا **sanity check**:\n\n- أمس 22 صنفاً، واليوم 3؟ توقف.\n- سعر تغيّر أكثر من 30%؟ اعرضه على إنسان، ولا تكتبه.\n- سعر صفر أو فارغ؟ خطأ دائماً.\n\n**والقاعدة: لا تكتب فوق الجيد ما تشك فيه.** أسعار أمس أفضل من أسعار خاطئة. فاحفظ اليوم في ملف جديد، وانقله مكان القديم حين يجتاز الفحص.\n\n**ومن أين تأتي الأرقام 30% و80%؟** من بياناتك: انظر إلى شهر مضى، كم تغيّر فيه؟ ابدأ ضيقاً، ووسّع حين يزعجك إنذار كاذب.',
        'Three in the night. The website is closed for repairs, and says so on a pretty page with the number 200. Your program did not find the table, or worse: it found an empty one, and wrote “no items”. And in the morning the branch sold as if the coffee had run out.\n\nThe browser does not know that this is a strange night. You teach it, with two questions:\n\n**1. Am I on the right page?** After each `goto`: the large heading is the one that I want. If it is not, read what is written there and put it into the error:\n\n```js\nconst title = await page.getByRole("heading", { level: 1 }).innerText();\nif (title !== "Prices") throw new Error(`this is not Prices, but "${title}": ${text}`);\n```\n\n“Closed until 06:00” in the message saves Sara ten minutes of searching.\n\n**2. Are the numbers believable?** Compare them with yesterday. That is a **sanity check**:\n\n- 22 items yesterday, and 3 today? Stop.\n- A price changed by more than 30%? Show it to a person, and do not write it.\n- A price of zero, or none? Always an error.\n\n**And the rule: do not write what you doubt over what is good.** The prices of yesterday are better than wrong ones. So save today into a new file, and move it into the place of the old one when it has passed the check.\n\n**And where do 30% and 80% come from?** From your data: look at the past month, and how much changed in it. Begin narrow, and widen it when a false alarm disturbs you.'),
      `import { visit } from "./open.mjs";

const yesterday = [{ item: "House blend", price: 68 }, { item: "Decaf", price: 75 }, { item: "Java", price: 78 }, { item: "Guji", price: 96 }];
function doubts(today, before) {
  const say = [], old = new Map(before.map(row => [row.item, row.price]));
  if (today.length < before.length * 0.8) say.push(\`\${today.length} items, and there were \${before.length} yesterday\`);
  for (const { item, price } of today) {
    if (!(price > 0)) say.push(\`\${item} costs \${price}\`);
    else if (old.has(item) && Math.abs(price / old.get(item) - 1) > 0.3) say.push(\`\${item}: from \${old.get(item)} to \${price}\`);
  }
  return say;
}
const night = async (name, settings, before) => visit({ slow: 50, ...settings }, async ({ page, url, portal }) => {
  Object.assign(portal.set, before);                                  // it happens after we have signed in
  await page.goto(url + "/prices");
  const title = await page.getByRole("heading", { level: 1 }).innerText();
  if (title !== "Prices") throw new Error(\`this is not Prices, but "\${title}": \${await page.locator("main p").first().innerText()}\`);
  await page.getByText(/^\\d+ to \\d+ of \\d+$/).waitFor();
  const today = (await page.getByRole("row").allInnerTexts()).slice(1).map(line => line.split("\\t")).map(([item, price]) => ({ item, price: parseFloat(price.replace(",", "")) }));
  const say = doubts(today, yesterday);
  console.log(name + ":", say.length ? "keep yesterday. " + say.join("; ") : "fine, save it");
}).catch(error => console.log(name + ":", error.message));

await night("a good night", { prices: yesterday.map(row => ({ ...row, price: row.price + 2, stock: 9 })) });
await night("a wrong comma", { prices: yesterday.map(row => ({ ...row, price: row.item === "Java" ? 7800 : row.price, stock: 9 })) });
await night("half a list", { prices: [{ item: "Decaf", price: 75, stock: 9 }] });
await night("repairs", {}, { closed: "We are closed until 06:00." });
// a good night: fine, save it
// a wrong comma: keep yesterday. Java: from 78 to 7800
// half a list: keep yesterday. 1 items, and there were 4 yesterday
// repairs: this is not Prices, but "Notice": We are closed until 06:00.`,
      B('الرقم 200، والجدول فارغ، والبرنامج كتب الفراغ فوق أسعار سنة. كان الفحص سطراً واحداً: «أقل من أمس بكثير؟».', 'The number was 200, the table was empty, and the program wrote the emptiness over the prices of a year. The check would have been one line: “much less than yesterday?”'), { show: 1, lang: 'js' }),
    L(B('أعد الزيارة كلها', 'Do the whole visit again'),
      B('الشبكة تسقط، والموقع يبطئ. خطأ واحد في الليل لا يستحق أن يوقظ أحداً. فأعد، لكن **ماذا** تعيد؟\n\n**لا الضغطة، بل الزيارة.** بعد خطأ في السطر السابع لا تعرف أين أنت: نافذة مفتوحة، أو نموذج نصف مملوء. فأغلق السياق كله، وابدأ من باب الموقع، في سياق نظيف.\n\n**وما الذي يُعاد؟**\n\n| الخطأ | أعد؟ |\n|---|---|\n| ‏`TimeoutError`، أو انقطاع، أو 503 | نعم، بعد دقيقة ثم خمس |\n| كلمة سر خاطئة، أو رمز، أو حساب مقفل | **لا** |\n| ‏`no column "Price"`: الموقع تغيّر | لا. في المرة العاشرة سيكون متغيراً أيضاً |\n| أرقام غير معقولة | لا. إنسان ينظر |\n| بعد ضغطة «أرسل» | لا، بل ابحث عن المرجع أولاً (اليوم الثالث) |\n\nفاجعل الخطأ يقول نوعه: ‏`error.again = false`، أو `name` خاص به. لا تبحث في نص الرسالة.\n\n**والقراءة تُعاد بأمان، والكتابة لا.** رتّب الزيارة هكذا: اقرأ كل شيء، ثم احفظ، ثم اكتب في آخرها.\n\n**وحدّ للكل.** ثلاث محاولات، كل واحدة قد تأخذ عشر دقائق، فتصل إلى وقت عمل الناس. ضع ساعة أخيرة: «لا محاولة بعد 04:30». الشروط قالت 05:00.\n\n**والنجاح بعد إعادة ليس كالنجاح.** اكتب في السجل «نجح في المحاولة الثالثة». ثلاث ليال كذلك متتالية: شيء يسوء ببطء.',
        'The network drops, and the website gets slow. One error in a night is not worth waking anybody. So try again, but try **what** again?\n\n**Not the click, but the visit.** After an error in line seven you do not know where you are: a window is open, or a form is half filled in. So close the whole context, and begin at the door of the website, in a clean one.\n\n**And what is tried again?**\n\n| The error | Again? |\n|---|---|\n| a `TimeoutError`, a lost connection, a 503 | yes, after one minute, and then five |\n| a wrong password, a code, a locked account | **no** |\n| `no column "Price"`: the website has changed | no. It will have changed the tenth time too |\n| numbers that are not believable | no. A person looks |\n| after the click on “send” | no, first look for the reference (day three) |\n\nSo let the error say its kind: `error.again = false`, or a `name` of its own. Do not search in the text of the message.\n\n**And reading is safe to repeat, and writing is not.** So order the visit like this: read everything, then save, and write at its end.\n\n**And a limit for all of it.** Three tries, each of which may take ten minutes, and you are in the hours when people work. Set a last time: “no try after 04:30”. The terms said 05:00.\n\n**And success after a second try is not the same as success.** Write into the log “succeeded at the third try”. Three nights like that in a row: something is getting worse, slowly.'),
      `import { chromium } from "playwright";
import { startPortal } from "./portal.mjs";
import { signIn } from "./open.mjs";

const stop = message => Object.assign(new Error(message), { again: false });

async function tries(browser, work, { waits = [50, 200] } = {}) {
  for (let i = 0; ; i++) {
    const context = await browser.newContext();                        // clean, each time
    context.setDefaultTimeout(1500);
    try {
      const result = await work(await context.newPage());
      return { result, tries: i + 1 };
    } catch (error) {
      if (error.again === false || i === waits.length) { error.tries = i + 1; throw error; }
      console.log(\`   try \${i + 1}: \${error.message.split("\\n")[0]}\`);
    } finally { await context.close(); }
    await new Promise(done => setTimeout(done, waits[i]));
  }
}
const visitPrices = (url, password) => async page => {
  await signIn(page, url, "buyer@mokha.test", password);
  const inside = page.getByRole("navigation"), no = page.getByRole("alert");
  await inside.or(no).first().waitFor();
  if (await no.isVisible()) throw stop(await no.innerText());
  await page.goto(url + "/prices");
  const list = page.getByText(/^\\d+ to \\d+ of \\d+$/);
  await list.or(no).first().waitFor();
  if (await no.isVisible()) throw new Error(await no.innerText());
  return list.innerText();
};
const browser = await chromium.launch(), say = error => \`stopped after \${error.tries}: \${error.message.split("\\n")[0]}\`;
for (const [name, settings, password] of [["busy twice", { fail: 2 }, "coffee-4711"], ["busy all night", { fail: 99 }, "coffee-4711"], ["a new password", {}, "old"]]) {
  const portal = await startPortal({ slow: 20, ...settings });
  console.log(name); console.log("  ", await tries(browser, visitPrices(portal.url, password)).catch(say));
  await portal.close();
}
await browser.close();
// busy twice
//    try 1: The prices are not available right now.
//    try 2: The prices are not available right now.
//    { result: '1 to 10 of 22', tries: 3 }
// busy all night
//    try 1: The prices are not available right now.
//    try 2: The prices are not available right now.
//    stopped after 3: The prices are not available right now.
// a new password
//    stopped after 1: Email or password is wrong.`,
      B('أعدت `click` ثلاث مرات في مكانها. في الثانية كانت نافذة الخطأ فوق الزر، وفي الثالثة أيضاً، والسبب الأول ضاع من السجل.', 'You repeated the `click` three times on the spot. The second time the window with the error lay over the button, and the third time too, and the first reason was lost from the log.'), { show: 1, lang: 'js' }),
    L(B('دليل من الليل', 'Evidence from the night'),
      B('السابعة صباحاً، وفي السجل: ‏`Timeout 30000ms exceeded`. ماذا كان على الشاشة؟ لا أحد يعرف، والموقع الآن يعمل. فاجمع الدليل **لحظة الخطأ**:\n\n1. **صورة:** ‏`page.screenshot({ path, fullPage: true })`. تسعة أسباب من عشرة تُرى فيها.\n2. **العنوان والرسالة:** ‏`page.url()` و`error.message` كاملة.\n3. **‏trace:** تسجيل الزيارة كلها. كل خطوة، وصورة قبلها وبعدها، والشبكة:\n\n```js\nawait context.tracing.start({ screenshots: true, snapshots: true });\n// … the visit …\nawait context.tracing.stop({ path: "trace.zip" });\n```\n\n```bash\nnpx playwright show-trace trace.zip\n```\n\nتفتح نافذة فيها خط زمني، وترجع إلى أي لحظة، وترى الصفحة كما كانت.\n\n**سجّل دائماً، واحفظ عند الفشل فقط.** ‏`tracing.stop()` بلا `path` ترمي التسجيل.\n\n**وفيه أسرار.** كتبنا كلمة السر والتسجيل يعمل، ثم فتحنا `trace.zip`: وجدناها فيه بحروفها. وفيه الكعكات أيضاً. لذلك:\n\n- ابدأ التسجيل **بعد** الدخول.\n- لا ترسل الملف في محادثة. ولا ترفعه إلى موقع غريب.\n- احذف ما عمره أكثر من أسبوعين. وصورة صفحة العملاء فيها أسماؤهم وأرقامهم.\n\n**وخطأ داخل الخطأ.** الصفحة قد تكون أُغلقت، فتفشل الصورة، ويضيع الخطأ الأول. فاجعل كل دليل في `catch` صغير له وحده: ‏`await page.screenshot(…).catch(() => {})`. هذا من الأماكن القليلة التي يُقبل فيها.',
        'Seven in the morning, and the log says: `Timeout 30000ms exceeded`. What was on the screen? Nobody knows, and the website works now. So collect the evidence **in the moment of the error**:\n\n1. **A picture:** `page.screenshot({ path, fullPage: true })`. Most reasons can be seen in it.\n2. **The address and the message:** `page.url()`, and the whole `error.message`.\n3. **A trace:** a recording of the whole visit. Each step, a picture before and after it, and the network:\n\n```js\nawait context.tracing.start({ screenshots: true, snapshots: true });\n// … the visit …\nawait context.tracing.stop({ path: "trace.zip" });\n```\n\n```bash\nnpx playwright show-trace trace.zip\n```\n\nIt opens a window with a line of time, and you go back to any moment and see the page as it was.\n\n**Always record, and keep it only when it fails.** `tracing.stop()` without a `path` throws the recording away.\n\n**And there are secrets in it.** We typed the password while it was recording, and then opened `trace.zip`: it was in there, letter by letter. And so are the cookies. So:\n\n- Begin the recording **after** signing in.\n- Do not send the file in a chat. And do not put it on a strange website.\n- Delete what is older than two weeks. And a picture of the page with the customers has their names and numbers on it.\n\n**And an error inside the error.** The page may be closed already, so the picture fails, and the first error is lost. So give each piece of evidence a small `catch` of its own: `await page.screenshot(…).catch(() => {})`. This is one of the few places where that is all right.'),
      `import { mkdir, readdir, writeFile, stat } from "node:fs/promises";
import { visit } from "./open.mjs";

async function withEvidence({ page, context }, folder, name, work) {
  await context.tracing.start({ screenshots: true, snapshots: true });      // after signing in
  try {
    const result = await work();
    await context.tracing.stop();                                           // all went well: throw it away
    return result;
  } catch (error) {
    await mkdir(folder, { recursive: true });
    const path = \`\${folder}/\${name}\`;
    await page.screenshot({ path: path + ".png", fullPage: true }).catch(() => {});
    await writeFile(path + ".txt", \`\${page.url()}\\n\\n\${error.stack}\\n\`);
    await context.tracing.stop({ path: path + ".zip" }).catch(() => {});
    throw new Error(\`\${error.message.split("\\n")[0]} (look at \${path}.png)\`, { cause: error });
  }
}
await visit({ banner: true }, async room => {
  const { page, url } = room;
  const open = async () => { await page.goto(url + "/prices"); return page.getByText(/ of 22$/).innerText(); };
  console.log("good:", await withEvidence(room, "evidence", "good", open));
  const press = async () => { await open(); await page.getByRole("row", { name: "Antigua" }).getByRole("button").click({ timeout: 800 }); };
  console.log("bad: ", await withEvidence(room, "evidence", "basket", press).catch(error => error.message));
});
console.log(await readdir("evidence"));
console.log("the trace has something in it:", (await stat("evidence/basket.zip")).size > 10_000);
// good: 1 to 10 of 22
// bad:  locator.click: Timeout 800ms exceeded. (look at evidence/basket.png)
// [ 'basket.png', 'basket.txt', 'basket.zip' ]
// the trace has something in it: true`,
      B('أرسلت `trace.zip` إلى منتدى لتسأل عن خطأ. كان فيه الدخول كله: كلمة السر، والكعكة، وأسعار المورّد التي وعدت ألا تنشرها.', 'You sent `trace.zip` to a forum to ask about an error. The whole sign-in was in it: the password, the cookie, and the prices of the supplier that you had promised not to publish.'), { show: 1, lang: 'js' }),
    L(B('الصفحة في مكان، والقرار في مكان', 'The page in one place, the decision in another'),
      B('المورّد غيّر `Price` إلى `Unit price`. في كم ملف كتبتها؟ إن كان الجواب سبعة، فالليلة طويلة.\n\n**كل ما يعرف شكل الموقع في ملف واحد.** هذا **page object**: لكل صفحة دوال بأسماء العمل، لا بأسماء الأزرار.\n\n```js\nconst tihama = makeTihama(page, url);\nconst rows = await tihama.prices();\nconst file = await tihama.invoice("INV-880");\n```\n\nمن يقرأ البرنامج لا يرى `getByRole` واحدة. ومن يصلحه بعد تغيير التصميم يفتح ملفاً واحداً.\n\n**وثلاث قواعد تبقيه بسيطاً:**\n\n- الدالة **تعيد بيانات** نظيفة: أرقاماً وتواريخ. لا locator، ولا `"68.00 SAR"`.\n- الدالة **تتأكد** أنها في الصفحة الصحيحة قبل أن تعمل.\n- **لا قرار فيها.** «السعر ارتفع، فأخبر هدى» ليس هنا.\n\n**والقرار دالة عادية:** تأخذ قائمتين وتعيد قائمة. بلا متصفح، وبلا `await`. تختبرها بمئة حالة في ثانية واحدة. أما الصفحة فبطيئة، فاختبرها بحالات قليلة: التصميمان، والفارغة، والمتعطلة.\n\nهذا تقسيم اليوم الخامس في الأسبوع الماضي نفسه: قلب بلا Google، وقشرة رقيقة. تغيّر الاسم فقط.\n\n**وللتغيير إنذار.** شغّل كل صباح زيارة صغيرة تقرأ ثلاثة أشياء تعرف جوابها، مثل عناوين الأعمدة. تنكسر هي أولاً، قبل طلب الليل.',
        'The supplier changed `Price` to `Unit price`. In how many files did you write it? If the answer is seven, it will be a long night.\n\n**All that knows what the website looks like belongs into one file.** That is a **page object**: for each page, functions with the names of the work, and not of the buttons.\n\n```js\nconst tihama = makeTihama(page, url);\nconst rows = await tihama.prices();\nconst file = await tihama.invoice("INV-880");\n```\n\nWhoever reads the program does not see a single `getByRole`. And whoever repairs it after a new design opens one file.\n\n**And three rules keep it simple:**\n\n- A function **returns clean data**: numbers and dates. No locator, and no `"68.00 SAR"`.\n- A function **makes sure** that it is on the right page before it works.\n- **There is no decision in it.** “The price went up, so tell Huda” does not belong here.\n\n**And the decision is an ordinary function:** it takes two lists and returns one. Without a browser, and without an `await`. You test it with a hundred cases in one second. But the page is slow, so test it with a few cases: both designs, the empty one, and the one that is down.\n\nIt is the same division as on day five of last week: a core without Google, and a thin shell. Only the name has changed.\n\n**And there is an alarm for changes.** Each morning, run a small visit that reads three things whose answer you know, such as the heads of the columns. It breaks first, before the order of the night.'),
      `import { visit } from "./open.mjs";

// 1. the only place that knows what the website looks like
const makeTihama = (page, url) => ({
  async prices() {
    await page.goto(url + "/prices");
    const sign = page.getByText(/^\\d+ to \\d+ of \\d+$/), rows = [];
    await sign.waitFor();
    const [head, ...lines] = (await page.getByRole("row").allInnerTexts()).map(line => line.split("\\t").map(cell => cell.trim()));
    const at = name => { if (!head.includes(name)) throw new Error(\`the page has changed: no column "\${name}"\`); return head.indexOf(name); };
    const [item, price] = [at("Item"), at("Price")];
    for (const cells of lines) rows.push({ item: cells[item], price: Number(cells[price].replace(/[^\\d.]/g, "")) });
    return rows;
  },
});

// 2. the decision: no browser, no await
function changes(today, before) {
  const old = new Map(before.map(row => [row.item, row.price])), now = new Set(today.map(row => row.item));
  return [
    ...today.filter(({ item, price }) => old.has(item) && old.get(item) !== price).map(({ item, price }) => \`\${item}: \${old.get(item)} -> \${price}\`),
    ...today.filter(({ item }) => !old.has(item)).map(({ item, price }) => \`new: \${item}, \${price}\`),
    ...before.filter(({ item }) => !now.has(item)).map(({ item }) => \`gone: \${item}\`),
  ];
}

// 3. the program reads like a sentence
const before = [{ item: "House blend", price: 66 }, { item: "Decaf", price: 75 }, { item: "Bourbon", price: 90 }];
const prices = [{ item: "House blend", price: 68, stock: 9 }, { item: "Decaf", price: 75, stock: 9 }, { item: "Haraz", price: 1155, stock: 2 }];
for (const look of [1, 2]) await visit({ look, prices }, async ({ page, url }) => {
  const tihama = makeTihama(page, url);
  console.log(\`design \${look}:\`, changes(await tihama.prices(), before));
});
// design 1: [ 'House blend: 66 -> 68', 'new: Haraz, 1155', 'gone: Bourbon' ]
// design 2: [ 'House blend: 66 -> 68', 'new: Haraz, 1155', 'gone: Bourbon' ]`,
      B('ثلاثة برامج تقرأ الموقع نفسه، نُسخ أولها مرتين. تغيّر زر، فأصلحت اثنين، ونسيت الثالث حتى آخر الشهر.', 'Three programs read the same website, and the first was copied twice. A button changed, you repaired two of them, and forgot the third until the end of the month.'), { show: 1, lang: 'js' }),
    L(B('أين يعمل، ومع من؟', 'Where does it run, and with whom?'),
      B('على جهازك يعمل. والليل يحتاج جهازاً لا ينام.\n\n**على خادم Linux** ينقص المتصفح مكتبات كثيرة. أمر واحد ينزّله مع ما يحتاجه:\n\n```bash\nnpx playwright install --with-deps chromium\n```\n\n**أو حاوية جاهزة** من Microsoft، فيها المتصفحات: ‏`mcr.microsoft.com/playwright:v1.66.0-noble`. ورقم الصورة **يجب أن يساوي** رقم المكتبة في `package.json`، وإلا لم تجد متصفحها. التوثيق يطلب معها `--init` و`--ipc=host`، ومستخدماً غير root لمواقع لا تثق بها. لم نشغّل هذه الصورة في هذا الأسبوع.\n\n**ومع n8n؟** عقدة Code لا تشغّل متصفحاً، وExecute Command مغلقة في الأصل في n8n 2. فاجعلهما جارين:\n\n1. ‏cron على الخادم (الأسبوع 17) يشغّل `node night.mjs`.\n2. في آخره يرسل البرنامج النتيجة إلى Webhook في n8n: ‏JSON موقّع (الأسبوع 18).\n3. ‏n8n يقرر: يكتب في الجدول، ويراسل هدى. **وينتظر:** لم يصل شيء حتى 04:30؟ هذا خبر أيضاً.\n\n**وواحد فقط في كل وقت.** زيارة الأمس علقت، وزيارة اليوم بدأت: حساب واحد، ومتصفحان، وكل منهما يُخرج الآخر. قفل بسيط: مجلد يُنشأ في أول البرنامج ويُحذف في آخره. ‏`mkdir` تفشل إن كان موجوداً، وهذا هو القفل.\n\n**وكن ضيفاً معروفاً:**\n\n- في الساعات المسموحة فقط، وصفحة في كل مرة.\n- قل من أنت: ‏`newContext({ extraHTTPHeaders: { "x-visitor": "Mokha Coffee, night prices" } })`. من يرى اسماً يتصل، ومن يرى غريباً يحظر.\n- قال الموقع 429؟ توقف الليلة.\n\n**والمثال يعمل بلا متصفح:** القفل، والساعة، والتقرير. الزيارة نفسها دالة تعطيه إياها.',
        'It works on your computer. And the night needs a computer that does not sleep.\n\n**On a Linux server** the browser is missing many libraries. One command downloads it with all that it needs:\n\n```bash\nnpx playwright install --with-deps chromium\n```\n\n**Or a ready container** from Microsoft, with the browsers in it: `mcr.microsoft.com/playwright:v1.66.0-noble`. And the number of the image **has to be the same** as the one of the library in `package.json`, or it does not find its browser. The documentation asks for `--init` and `--ipc=host` with it, and for a user that is not root when you do not trust the websites. We did not run this image this week.\n\n**And with n8n?** The Code node does not run a browser, and Execute Command is closed from the start in n8n 2. So let them be neighbours:\n\n1. cron on the server (week 17) runs `node night.mjs`.\n2. At its end the program sends the result to a Webhook in n8n: signed JSON (week 18).\n3. n8n decides: it writes into the sheet, and tells Huda. **And it waits:** nothing came until 04:30? That is news too.\n\n**And only one at any time.** The visit of yesterday got stuck, and the one of today began: one account, two browsers, and each throws the other out. A simple lock: a folder that is made at the start of the program, and removed at its end. `mkdir` fails if it is there already, and that is the lock.\n\n**And be a guest that they know:**\n\n- Only in the hours that are allowed, and one page at a time.\n- Say who you are: `newContext({ extraHTTPHeaders: { "x-visitor": "Mokha Coffee, night prices" } })`. Whoever sees a name calls you, and whoever sees a stranger shuts them out.\n- The website said 429? Stop for this night.\n\n**And the example runs without a browser:** the lock, the clock, and the report. The visit itself is a function that you give to it.'),
      `import { mkdir, rm, stat } from "node:fs/promises";

const LOCK = "night.lock", HOUR = 3_600_000;
async function runNight({ visit, now = new Date(), tell }) {
  const hour = (now.getUTCHours() + 3) % 24;                             // Riyadh
  if (hour < 1 || hour >= 5) return tell({ ok: false, why: \`it is \${hour}:00, and we may come from 1 to 5\` });
  try { await mkdir(LOCK); } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const age = now - (await stat(LOCK)).mtime;
    if (age < 2 * HOUR) return tell({ ok: false, why: "another visit is still running" });
    await rm(LOCK, { recursive: true }); await mkdir(LOCK);              // left behind by a program that was killed
  }
  const start = Date.now();
  try {
    const items = await visit();
    return await tell({ ok: true, items, seconds: Math.round((Date.now() - start) / 1000) });
  } catch (error) {
    return await tell({ ok: false, why: error.message });
  } finally { await rm(LOCK, { recursive: true, force: true }); }
}

const tell = report => console.log(JSON.stringify(report));              // in real life: a signed POST to n8n
const today = new Date(), at = hour => new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate(), hour - 3));
const slow = () => new Promise(done => setTimeout(() => done(22), 100));

await runNight({ visit: slow, now: at(9), tell });
await Promise.all([runNight({ visit: slow, now: at(3), tell }), runNight({ visit: slow, now: at(3), tell })]);
await runNight({ visit: async () => { throw new Error("the page has changed: no column \\"Price\\""); }, now: at(3), tell });
await runNight({ visit: slow, now: new Date(at(3).getTime() + 24 * HOUR), tell });`,
      B('عمل البرنامج بحساب سارة في العاشرة صباحاً «للتجربة». خرجت من الموقع ثلاث مرات وهي تكتب طلب العيد.', 'The program ran with Sara\'s account at ten in the morning, “just to try it”. She was thrown out of the website three times while writing the order for the holidays.'), { node: 1 })
  ],
  practice: [
    P('أضف إلى `doubts`: أكثر من نصف الأصناف تغيّر سعرها في ليلة واحدة.', 'Add to `doubts`: more than half of the items changed their price in one night.', 'هل هذا خطأ في القراءة، أم قائمة أسعار جديدة؟ من يقرر؟', 'Is this a mistake in reading, or a new price list? Who decides?'),
    P('شغّل مثال الإعادة بـ`fail: 1`، وبمهلة 300 ملي ثانية و`slow: 1000`.', 'Run the example with the tries with `fail: 1`, and with a time limit of 300 milliseconds and `slow: 1000`.', 'ما الخطأ هذه المرة؟ وهل نفعت الإعادة؟', 'Which error is it this time? And did trying again help?'),
    P('افتح `evidence/basket.zip` بـ`npx playwright show-trace`.', 'Open `evidence/basket.zip` with `npx playwright show-trace`.', 'اضغط على آخر خطوة. هل ترى ما الذي غطى الزر؟', 'Click on the last step. Do you see what covered the button?'),
    P('أضف إلى `makeTihama` دالة `invoice(number)`.', 'Add a function `invoice(number)` to `makeTihama`.', 'ماذا تعيد؟ وهل يعرف من يناديها أن هناك زراً؟', 'What does it return? And does whoever calls it know that there is a button?'),
    P('شغّل مثال القفل، واقتله في وسط الزيارة بـ`process.exit()`، ثم شغّله من جديد.', 'Run the example with the lock, kill it in the middle of the visit with `process.exit()`, and run it again.', 'ماذا قال؟ وبعد كم ساعة يعمل من نفسه؟', 'What did it say? And after how many hours does it work again by itself?'),
    P('اكتب لهدى ورقة من خمسة أسطر عن برنامج الليل.', 'Write a page of five lines about the program of the night for Huda.', 'هل فيها: بأي حساب، ومتى، وأين الدليل، وكيف نوقفه؟', 'Does it say: which account, when, where the evidence is, and how to stop it?')
  ],
  drills: [
    D(B('اكتب `doubts(today, before)`: قائمتان من `{ item, price }`. أعد قائمة نصوص: أولاً `3 items, 22 yesterday` إن كانت `today` أقل من 80% من `before`. ثم لكل صنف في `today`: ‏`Java: 0` إن لم يكن السعر رقماً أكبر من صفر، أو `Java: 78 -> 7800` إن تغيّر أكثر من 30% عن أمس. وصنف جديد لا شك فيه.', 'Write `doubts(today, before)`: two lists of `{ item, price }`. Return a list of texts: first `3 items, 22 yesterday` if `today` has less than 80% of `before`. Then for each item of `today`: `Java: 0` if the price is not a number above zero, or `Java: 78 -> 7800` if it changed by more than 30% since yesterday. There is no doubt about a new item.'),
      `function doubts(today, before) {
  return today.length ? [] : ["nothing came"];
}`,
      { test: `const before = [["A", 100], ["B", 50], ["C", 10], ["D", 78], ["E", 9]].map(([item, price]) => ({ item, price }));
const change = more => before.map(row => ({ ...row, price: row.item in more ? more[row.item] : row.price }));
expect(doubts(before, before), []);
expect(doubts(change({ A: 130, B: 35 }), before), [], "exactly 30% is still fine");
expect(doubts(change({ A: 131, D: 7800, B: 20 }), before), ["A: 100 -> 131", "B: 50 -> 20", "D: 78 -> 7800"]);
expect(doubts(change({ C: 0, E: NaN }), before), ["C: 0", "E: NaN"]);
expect(doubts(before.slice(0, 4), before), [], "four of five is 80%");
expect(doubts(before.slice(0, 3), before), ["3 items, 5 yesterday"]);
expect(doubts([...before, { item: "New", price: 900 }], before), [], "a new item");
expect(doubts([], before), ["0 items, 5 yesterday"]);
expect(doubts(before, []), [], "the first night");` },
      [B('‏`new Map(before.map(row => [row.item, row.price]))` تعطيك سعر أمس.', '`new Map(before.map(row => [row.item, row.price]))` gives you the price of yesterday.'), B('للحدود بلا كسور عشرية غريبة: ‏`Math.abs(price - old) * 10 > old * 3`.', 'For a limit without strange fractions: `Math.abs(price - old) * 10 > old * 3`.')],
      `function doubts(today, before) {
  const old = new Map(before.map(row => [row.item, row.price]));
  const say = today.length * 10 < before.length * 8 ? [\`\${today.length} items, \${before.length} yesterday\`] : [];
  for (const { item, price } of today) {
    if (!(price > 0)) say.push(\`\${item}: \${price}\`);
    else if (old.has(item) && Math.abs(price - old.get(item)) * 10 > old.get(item) * 3) say.push(\`\${item}: \${old.get(item)} -> \${price}\`);
  }
  return say;
}`),
    D(B('اكتب `tryVisit(visit, { waits, pause })`: ناد `await visit()`. نجحت؟ أعد `{ result, tries }`. فشلت: إن كان `error.again === false`، أو انتهت `waits`، فارمِ الخطأ نفسه. وإلا `await pause(waits[i])` ثم حاول. قائمة `waits` من اثنين تعني ثلاث محاولات على الأكثر.', 'Write `tryVisit(visit, { waits, pause })`: call `await visit()`. It succeeded? Return `{ result, tries }`. It failed: if `error.again === false`, or if the `waits` are used up, throw the same error. Otherwise `await pause(waits[i])`, and try again. A list `waits` of two means three tries at most.'),
      `async function tryVisit(visit, { waits, pause }) {
  for (const wait of waits) {
    try { return { result: await visit(), tries: 1 }; } catch { await pause(wait); }
  }
}`,
      { test: `const room = (...answers) => { const slept = []; let calls = 0; return { slept, calls: () => calls, pause: async ms => { slept.push(ms); }, visit: async () => { const answer = answers[calls++]; if (answer instanceof Error) throw answer; return answer; } }; };
const busy = () => new Error("busy"), wrong = Object.assign(new Error("wrong password"), { again: false });
let r = room(22);
expect([await tryVisit(r.visit, { waits: [1, 5], pause: r.pause }), r.slept], [{ result: 22, tries: 1 }, []]);
r = room(busy(), busy(), 22);
expect([await tryVisit(r.visit, { waits: [1, 5], pause: r.pause }), r.slept], [{ result: 22, tries: 3 }, [1, 5]], "the third try");
const said = async (r, waits) => { try { return await tryVisit(r.visit, { waits, pause: r.pause }); } catch (error) { return error.message; } };
r = room(busy(), busy(), busy(), 22);
expect([await said(r, [1, 5]), r.calls(), r.slept], ["busy", 3, [1, 5]], "three tries, and no wait after the last");
r = room(wrong, 22);
expect([await said(r, [1, 5]), r.calls()], ["wrong password", 1], "this one is not tried again");
r = room(0);
expect(await tryVisit(r.visit, { waits: [], pause: r.pause }), { result: 0, tries: 1 }, "a zero is a result too");` },
      [B('حلقة بعدّاد: ‏`for (let i = 0; ; i++)`، وداخلها `try`.', 'A loop with a counter: `for (let i = 0; ; i++)`, with a `try` in it.'), B('في `catch`: ‏`if (error.again === false || i === waits.length) throw error;`.', 'In the `catch`: `if (error.again === false || i === waits.length) throw error;`.')],
      `async function tryVisit(visit, { waits, pause }) {
  for (let i = 0; ; i++) {
    try {
      return { result: await visit(), tries: i + 1 };
    } catch (error) {
      if (error.again === false || i === waits.length) throw error;
      await pause(waits[i]);
    }
  }
}`),
    D(B('الأدلة تكبر. أسماؤها مثل `2027-01-02T03-15-00-basket.png`. اكتب `tooOld(names, now, days)`: أعد الأسماء التي عمرها أكثر من `days` يوماً، بترتيبها. الوقت في الاسم UTC. واسم ليس بهذا الشكل لا يُحذف أبداً.', 'The evidence grows. Its names are such as `2027-01-02T03-15-00-basket.png`. Write `tooOld(names, now, days)`: return the names that are older than `days` days, in their order. The time in the name is UTC. And a name that does not have this form is never deleted.'),
      `function tooOld(names, now, days) {
  return names.filter(name => now - new Date(name.slice(0, 10)) > days * 86_400_000);
}`,
      { test: `const now = new Date("2027-01-16T03:15:00Z");
expect(tooOld(["2027-01-02T03-15-00-a.png", "2027-01-02T03-14-59-b.zip", "2027-01-15T00-00-00-c.txt"], now, 14), ["2027-01-02T03-14-59-b.zip"], "to the second");
expect(tooOld(["readme.txt", "2026-old.png", "2026-13-45T99-99-99-x.png", "my-2020-01-01T00-00-00-plan.txt"], now, 14), [], "names of another form stay");
expect(tooOld(["2026-01-01T00-00-00-a.png", "2025-01-01T00-00-00-a.zip"], now, 14), ["2026-01-01T00-00-00-a.png", "2025-01-01T00-00-00-a.zip"]);
expect(tooOld([], now, 14), []);` },
      [B('‏`/^(\\d{4}-\\d\\d-\\d\\d)T(\\d\\d)-(\\d\\d)-(\\d\\d)-/` تلتقط الأجزاء.', '`/^(\\d{4}-\\d\\d-\\d\\d)T(\\d\\d)-(\\d\\d)-(\\d\\d)-/` takes the parts.'), B('أعد بناء `…T03:15:00Z`. والشهر 13 يعطي `NaN`، والمقارنة معها `false` دائماً، وهذا ما نريده.', 'Put `…T03:15:00Z` together again. And a month 13 gives `NaN`, and comparing with that is always `false`, which is what we want.')],
      `function tooOld(names, now, days) {
  return names.filter(name => {
    const match = name.match(/^(\\d{4}-\\d\\d-\\d\\d)T(\\d\\d)-(\\d\\d)-(\\d\\d)-/);
    if (!match) return false;
    const [, day, h, m, s] = match;
    return now - new Date(\`\${day}T\${h}:\${m}:\${s}Z\`) > days * 86_400_000;
  });
}`),
    D(B('اكتب `changes(today, before)`: أعد `{ up, down, added, gone }`، وكل منها قائمة أسماء أصناف: ارتفع سعرها، وانخفض، وجديدة، واختفت. الثلاث الأولى بترتيب `today`، والأخيرة بترتيب `before`. والاسم نفسه بحروف أو مسافات مختلفة هو الصنف نفسه، ويُكتب كما في قائمته.', 'Write `changes(today, before)`: return `{ up, down, added, gone }`, each a list of names of items: the price went up, went down, the item is new, or it has gone. The first three in the order of `today`, and the last in the order of `before`. And the same name in other letters or with other spaces is the same item, and is written as in its own list.'),
      `function changes(today, before) {
  const names = before.map(row => row.item);
  return { up: [], down: [], added: today.filter(row => !names.includes(row.item)).map(row => row.item), gone: [] };
}`,
      { test: `const list = rows => rows.map(([item, price]) => ({ item, price }));
expect(changes(list([["House blend", 68], ["Decaf", 70], ["Haraz", 155], ["Java", 78]]), list([["Java", 78], ["Bourbon", 90], ["Decaf", 75], ["House blend", 66]])), { up: ["House blend"], down: ["Decaf"], added: ["Haraz"], gone: ["Bourbon"] });
expect(changes(list([["HOUSE  Blend ", 68]]), list([["House blend", 68]])), { up: [], down: [], added: [], gone: [] }, "the same item, written in another way");
expect(changes([], list([["A", 1], ["B", 2]])), { up: [], down: [], added: [], gone: ["A", "B"] });
expect(changes(list([["A", 1]]), []), { up: [], down: [], added: ["A"], gone: [] });` },
      [B('مفتاح واحد للاسم: ‏`item.trim().replace(/\\s+/g, " ").toLowerCase()`.', 'One key for a name: `item.trim().replace(/\\s+/g, " ").toLowerCase()`.'), B('‏`Map` لأمس و`Set` لليوم، والمفتاح فيهما هو الاسم الموحّد.', 'A `Map` for yesterday and a `Set` for today, and in both the key is the name in its one form.')],
      `function changes(today, before) {
  const key = ({ item }) => item.trim().replace(/\\s+/g, " ").toLowerCase();
  const old = new Map(before.map(row => [key(row), row.price])), now = new Set(today.map(key));
  const names = (rows, test) => rows.filter(test).map(row => row.item);
  return {
    up: names(today, row => row.price > old.get(key(row))),
    down: names(today, row => row.price < old.get(key(row))),
    added: names(today, row => !old.has(key(row))),
    gone: names(before, row => !now.has(key(row))),
  };
}`),
    M(B('فشلت زيارة الليل، والتسجيل في `evidence/basket.zip`. اكتب الأمر الذي يفتحه.', 'The visit of the night failed, and the recording is in `evidence/basket.zip`. Write the command that opens it.'), ['npx playwright show-trace evidence/basket.zip', 'npx playwright show-trace ./evidence/basket.zip', 'npx playwright show-trace evidence\\basket.zip'],
      [B('يبدأ بـ`npx playwright`.', 'It starts with `npx playwright`.'), B('‏`show-trace` ثم المسار.', '`show-trace`, and then the path.')])
  ],
  code: [
    C(B('عقدة الليل كاملة: محاولات، ودليل، وتقرير موقّع إلى n8n', 'The whole night: tries, evidence, and a signed report to n8n'), `import { chromium } from "playwright";
import { createHmac } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";

const { PORTAL_URL, N8N_URL, N8N_SECRET } = process.env;
for (const [name, value] of Object.entries({ PORTAL_URL, N8N_URL, N8N_SECRET })) if (!value) throw new Error("missing: " + name);

async function tell(report) {
  const body = JSON.stringify(report), time = String(Date.now());
  const signature = createHmac("sha256", N8N_SECRET).update(\`\${time}.\${body}\`).digest("hex");
  const response = await fetch(N8N_URL, { method: "POST", body, signal: AbortSignal.timeout(15_000),
    headers: { "content-type": "application/json", "x-mokha-time": time, "x-mokha-signature": signature } });
  if (!response.ok) throw new Error("n8n answered " + response.status);
}

// visit: async (page, context) => data. It signs in, reads, and returns. It is safe to repeat.
export async function night(visit, { waits = [60_000, 300_000], folder = "evidence" } = {}) {
  const browser = await chromium.launch();
  try {
    for (let i = 0; ; i++) {
      const context = await browser.newContext({ extraHTTPHeaders: { "x-visitor": "Mokha Coffee, night visit" } });
      const page = await context.newPage();
      try {
        return await tell({ ok: true, tries: i + 1, data: await visit(page, context) });
      } catch (error) {
        const name = \`\${folder}/\${new Date().toISOString().slice(0, 19).replaceAll(":", "-")}-try-\${i + 1}\`;
        await mkdir(folder, { recursive: true });
        await page.screenshot({ path: name + ".png", fullPage: true }).catch(() => {});
        await writeFile(name + ".txt", \`\${page.url()}\\n\\n\${error.stack}\\n\`);
        if (error.again === false || i === waits.length) {
          process.exitCode = 1;
          return await tell({ ok: false, tries: i + 1, why: error.message.split("\\n")[0], look: name + ".png" });
        }
      } finally { await context.close(); }
      await new Promise(done => setTimeout(done, waits[i]));
    }
  } finally { await browser.close(); }
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('sanity check', 'سؤال بسيط: هل هذه الأرقام معقولة؟', 'a simple question: are these numbers believable?', 'The sanity check stopped a price of 7,800.'),
    W('trace', 'تسجيل لكل خطوة في الزيارة، تفتحه بعد الفشل', 'a recording of each step of a visit, opened after it has failed', 'The trace showed the banner over the button.'),
    W('show-trace', 'الأمر الذي يفتح تسجيل الزيارة', 'the command that opens the recording of a visit', 'Run show-trace in the morning to see the night.'),
    W('fullPage', 'خيار الصورة التي تشمل الصفحة كلها حتى آخرها', 'the option for a picture of the whole page, down to its end', 'With fullPage we saw the error at the bottom.'),
    W('page object', 'الملف الوحيد الذي يعرف شكل الموقع', 'the only file that knows what the website looks like', 'After the new design we changed one page object.'),
    W('--with-deps', 'ينزّل المتصفح ومعه مكتبات النظام التي يحتاجها', 'downloads the browser with the system libraries that it needs', 'On the server we used --with-deps.')
  ],
  read: [
    R('Playwright: Trace viewer', 'https://playwright.dev/docs/trace-viewer', 'انظر إلى الصور: خط الزمن، والخطوات، والشبكة', 'Look at the pictures: the line of time, the steps, the network'),
    R('Playwright: Docker', 'https://playwright.dev/docs/docker', 'اقرأ Crawling and scraping، وRecommended Docker Configuration', 'Read Crawling and scraping, and Recommended Docker Configuration')
  ],
  challenge: B('خذ برنامج الأسعار من أمس، واجعله برنامج ليل: قفل، وساعات، وثلاث محاولات في سياق نظيف، ودليل عند الفشل، وفحص مقابل أمس، وتقرير JSON واحد في آخره. ثم اصنع خمس ليال بإعدادات الموقع: جيدة، ومشغولة مرة، ومغلقة، وكلمة سر خاطئة، ونصف القائمة. اكتب لكل ليلة ماذا تتوقع **قبل** أن تشغّلها.',
        'Take the program with the prices from yesterday, and make it a program of the night: a lock, hours, three tries in a clean context, evidence when it fails, a check against yesterday, and one JSON report at its end. Then make five nights with the settings of the website: a good one, busy once, closed, a wrong password, and half of the list. Write down what you expect of each night **before** you run it.'),
  quiz: [
    Q(B('أمس 22 صنفاً، واليوم 3، ولا خطأ. ماذا يفعل البرنامج؟', 'Yesterday there were 22 items, today 3, and no error. What does the program do?'), [
      B('يبقي أمس ويخبر إنساناً', 'it keeps yesterday and tells a person'),
      B('يحفظ الثلاثة فوق أمس', 'it saves the three over yesterday'),
      B('يدمج الثلاثة مع أمس', 'it joins the three with yesterday'),
      B('يعيد حتى يأتي 22', 'it tries until there are 22')
    ], B('أسعار أمس أفضل من قائمة ناقصة. والسبب يراه إنسان في الصورة.', 'The prices of yesterday are better than a list with holes. And a person sees the reason in the picture.')),
    Q(B('فشلت الضغطة في السطر السابع. من أين تعيد؟', 'The click in line seven failed. Where do you begin again?'), [
      B('من باب الموقع، في سياق نظيف', 'at the door of the website, in a clean context'),
      B('من السطر السابع، في الصفحة نفسها', 'at line seven, on the same page as before'),
      B('من السطر السادس، بمهلة أطول', 'at line six, with a longer time limit'),
      B('من السطر الثامن، كأنها نجحت', 'at line eight, as if it had succeeded')
    ], B('بعد الخطأ لا تعرف ما الذي على الشاشة. الزيارة كلها تبدأ من مكان معروف.', 'After an error you do not know what is on the screen. A whole visit begins in a place that you know.')),
    Q(B('أي خطأ يستحق إعادة بعد دقيقة؟', 'Which error is worth another try after a minute?'), [
      B('الموقع أجاب 503', 'the website answered 503'),
      B('لا عمود اسمه `Price`', 'there is no column `Price`'),
      B('كلمة السر خاطئة', 'the password is wrong'),
      B('الحساب مقفل', 'the account is locked')
    ], B('‏503 حالة عابرة. والبقية ستكون كما هي بعد دقيقة وبعد عشر.', 'A 503 passes. The others will be the same after a minute, and after ten.')),
    Q(B('متى يبدأ تسجيل الـtrace؟', 'When does the recording of the trace begin?'), [
      B('بعد الدخول', 'after signing in'),
      B('قبل فتح المتصفح', 'before the browser opens'),
      B('عند أول خطأ', 'at the first error'),
      B('قبل كتابة كلمة السر', 'before the password is typed')
    ], B('التسجيل يحفظ ما يُكتب، ومنه كلمة السر. وعند الخطأ يكون الوقت قد فات.', 'The recording keeps what is typed, and the password is part of that. And at the error it is too late to begin.')),
    Q(B('كيف يصل برنامج المتصفح إلى n8n؟', 'How does the program with the browser reach n8n?'), [
      B('يعمل وحده، ويرسل النتيجة إلى Webhook', 'it runs by itself, and sends the result to a Webhook'),
      B('يُكتب كله داخل عقدة Code', 'all of it is written inside a Code node'),
      B('عقدة HTTP Request تفتح الصفحة وتضغط الزر', 'an HTTP Request node opens the page and clicks the button'),
      B('يُرفع `trace.zip` إلى n8n ليشغّله', '`trace.zip` is uploaded to n8n, which then plays it')
    ], B('عقدة Code لا تشغّل متصفحاً. وn8n ينتظر التقرير، ويخبر إن لم يأت.', 'The Code node does not run a browser. And n8n waits for the report, and speaks up if it does not come.')),
    T(B('رقم المكتبة في `package.json` هو 1.66.0. اكتب وسم صورة Docker الذي يناسبها (ما بعد `playwright:`)، على Ubuntu noble.', 'The library in `package.json` is 1.66.0. Write the tag of the Docker image that fits it (what comes after `playwright:`), on Ubuntu noble.'), ['v1.66.0-noble', 'mcr.microsoft.com/playwright:v1.66.0-noble'], B('الرقمان متساويان دائماً. وإلا بحثت المكتبة عن متصفح ليس في الصورة.', 'The two numbers are always the same. Otherwise the library looks for a browser that is not in the image.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst waits = [60, 300];\nlet tries = 0;\nfor (let i = 0; i <= waits.length; i++) tries++;\nconsole.log(tries, waits[waits.length]);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst waits = [60, 300];\nlet tries = 0;\nfor (let i = 0; i <= waits.length; i++) tries++;\nconsole.log(tries, waits[waits.length]);\n\n```'), ['3 undefined'], B('فترتا انتظار بين ثلاث محاولات. وبعد الأخيرة لا انتظار، بل الخطأ.', 'Two waits between three tries. And after the last one there is no wait, but the error.'), {}),
    T(B('اكتب اسم الفعل الذي يأخذ صورة للصفحة (بلا أقواس).', 'Write the name of the action that takes a picture of the page (without brackets).'), ['screenshot', 'page.screenshot'], B('لحظة الخطأ، ومع `fullPage: true`. فأكثر الأسباب تُرى في الصورة.', 'In the moment of the error, with `fullPage: true`. Most reasons can be seen in the picture.'), {}),
    O(B('رتّب ليلة كاملة.', 'Put a whole night in order.'), [
      B('تأكد من الساعة والقفل', 'make sure of the hour and the lock'),
      B('ادخل في سياق نظيف', 'sign in, in a clean context'),
      B('اقرأ كل شيء', 'read everything'),
      B('قارن بأمس', 'compare with yesterday'),
      B('احفظ', 'save'),
      B('أرسل التقرير وارفع القفل', 'send the report, and take the lock away')
    ], B('لا كتابة قبل الفحص، والتقرير يخرج في الحالين: نجاح أو فشل.', 'Nothing is written before the check, and the report goes out either way, for success and for failure.'))
  ]
};
