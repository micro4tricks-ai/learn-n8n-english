// JavaScript week 23, day 4 — signing in once and keeping the session as a key, never repeating a sign-in, the requests under the page, the same session without a page, and leaving out or making up answers.
// Measured 2027-01-02 with Playwright 1.64.0 and its own Chromium; facts also checked in the release notes up to 1.66.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('المفتاح، وما تحت الصفحة', 'The key, and what is under the page'),
  goal: B('تحفظ الدخول وتحميه، ولا تقفل الحساب بالإعادة، وتأخذ البيانات من الشبكة بدل الرسم، وبطلبات قليلة، وتصنع ليلة سيئة لتختبر برنامجك.',
        'You keep a sign-in and protect it, do not lock the account by trying again, take the data from the network in place of the drawing and with few requests, and make a bad night to test your program.'),
  learn: [
    L(B('ادخل مرة، واحفظ المفتاح', 'Sign in once, and keep the key'),
      B('كل ليلة يكتب البرنامج كلمة السر من جديد. وفي التجربة عشر مرات في الساعة. مواقع كثيرة ترى هذا فتشك، وترسل رمزاً إلى هاتف هدى في الثانية ليلاً.\n\n**الدخول يترك كعكة.** احفظها، وابدأ بها المرة القادمة:\n\n```js\nawait context.storageState({ path: ".auth/tihama.json" });\nconst context = await browser.newContext({ storageState: ".auth/tihama.json" });\n```\n\nهذا **storage state**: الكعكات وlocalStorage في ملف JSON. لا كلمة سر فيه.\n\n**لكنه مفتاح.** من يأخذ الملف يدخل مكان هدى، بلا كلمة سر وبلا رمز. فعامله كما تعامل كلمة السر:\n\n- ‏`.auth/` في `.gitignore` **قبل** أول تشغيل.\n- لا في بريد، ولا في مجلد مشترك، ولا في مخرجات n8n.\n- ضاع؟ اخرج من الحساب في الموقع، فيموت المفتاح.\n\n**وكلمة السر نفسها** من `process.env`، كما في الأسبوع 16، لا من الكود.\n\n**والجلسة تنتهي.** بعد ساعة أو شهر، والموقع لا يرمي خطأ: يرسلك إلى صفحة الدخول، والرقم 200. فاسأل **بعد كل `goto`**: هل أنا حيث أردت؟ علامة لا تظهر إلا لمن دخل، مثل رابط `Invoices` في القائمة. لا تظهر؟ ادخل **مرة واحدة**، واحفظ المفتاح الجديد، وأكمل.',
        'Each night the program writes the password again. And while you try things, ten times an hour. Many websites see that and grow suspicious, and send a code to Huda\'s phone at two in the night.\n\n**Signing in leaves a cookie.** Keep it, and begin with it next time:\n\n```js\nawait context.storageState({ path: ".auth/tihama.json" });\nconst context = await browser.newContext({ storageState: ".auth/tihama.json" });\n```\n\nThat is the **storage state**: the cookies and the localStorage in a JSON file. There is no password in it.\n\n**But it is a key.** Whoever takes the file goes in as Huda, without a password and without a code. So treat it as you treat the password:\n\n- `.auth/` in the `.gitignore`, **before** the first run.\n- Not in a mail, not in a shared folder, and not in what n8n puts out.\n- It got lost? Sign out on the website, and the key is dead.\n\n**And the password itself** comes from `process.env`, as in week 16, and not from the code.\n\n**And a session ends.** After an hour or a month, and the website throws no error: it sends you to the page for signing in, with the number 200. So ask **after each `goto`**: am I where I wanted to be? By a sign that only shows for somebody who is signed in, such as the link `Invoices` in the menu. It does not show? Sign in **once**, keep the new key, and go on.'),
      `import { mkdir, readFile } from "node:fs/promises";
import { existsSync, rmSync } from "node:fs";
import { visit, signIn } from "./open.mjs";

const KEY = ".auth/tihama.json";
await mkdir(".auth", { recursive: true });
rmSync(KEY, { force: true });                                      // for this example: begin without a key

await visit({ signIn: false }, async ({ browser, url, portal }) => {
  const night = async name => {
    const context = await browser.newContext(existsSync(KEY) ? { storageState: KEY } : {});
    const page = await context.newPage();
    await page.goto(url + "/invoices");
    let typed = 0;
    if (!await page.getByRole("link", { name: "Invoices" }).isVisible()) {        // not signed in
      await signIn(page, url); typed = 1;
      await page.getByRole("link", { name: "Invoices" }).waitFor();               // throws if that did not work
      await context.storageState({ path: KEY });
      await page.goto(url + "/invoices");
    }
    console.log(name.padEnd(8), await page.getByRole("heading", { level: 1 }).innerText(), "- password typed:", typed);
    await context.close();
  };
  await night("Monday");
  await night("Tuesday");
  portal.signOutAll();                                                            // the session ends at the supplier
  await night("Friday");
});
const kept = JSON.parse(await readFile(KEY, "utf8"));
console.log("in the file:", kept.cookies.map(cookie => \`\${cookie.name}, \${cookie.value.length} letters\`), "- the password:", JSON.stringify(kept).includes("coffee-4711"));
// Monday   Invoices - password typed: 1
// Tuesday  Invoices - password typed: 0
// Friday   Invoices - password typed: 1
// in the file: [ 'sid, 24 letters' ] - the password: false`,
      B('رفعت `state.json` إلى Git مع المشروع. لا كلمة سر فيه، فظننته آمناً. من فتحه كان داخلاً باسم هدى.', 'You pushed `state.json` to Git with the project. There is no password in it, so you thought it was safe. Whoever opened it was signed in as Huda.'), { show: 1, lang: 'js' }),
    L(B('الدخول لا يُعاد', 'A sign-in is not repeated'),
      B('تعلمت أن تعيد ما فشل. الدخول هو الاستثناء. كلمة سر خاطئة ثلاث مرات، فيُقفل الحساب. وبرنامجك يعيد كل دقيقة، فتصل سارة صباحاً ولا تستطيع الدخول بيدها.\n\n**أربع نتائج للدخول، ولكل واحدة جواب:**\n\n| ماذا ظهر | ماذا تفعل |\n|---|---|\n| القائمة | أكمل |\n| ‏`Email or password is wrong` | **توقف الليلة كلها**، وأخبر إنساناً |\n| ‏`This account is locked` | توقف، والحل مكالمة |\n| رمز من الهاتف | توقف، واطلب من صاحب الحساب |\n| لا شيء، أو 503 | هذه وحدها تُعاد، بعد دقائق |\n\n**والرمز من الهاتف** (الخطوة الثانية، 2FA) وُضع كي لا يدخل برنامج وحده. فلا تأخذه من البريد بكود، ولا من رسائل الهاتف. الطرق الصحيحة:\n\n1. **إنسان يدخل مرة** بنافذة ظاهرة، وتحفظ المفتاح، ويعيش أسابيع. ‏`page.pause()` توقف البرنامج حتى يكتب الرمز.\n2. **حساب خاص بالبرنامج** يعطيك إياه المورّد: صلاحياته قليلة (يقرأ ولا يطلب)، واسمه ظاهر عندهم. هذا أفضل شيء تطلبه منهم بعد API.\n\n**وحساب واحد، برنامج واحد.** مواقع كثيرة تُخرج الأول حين يدخل الثاني. إن عمل البرنامج بحساب سارة نهاراً أخرجها وهي تكتب طلباً.',
        'You learned to try again what has failed. Signing in is the exception. A wrong password three times, and the account is locked. And your program tries every minute, so Sara comes in the morning and cannot even sign in by hand.\n\n**There are several results of a sign-in, and an answer to each:**\n\n| What appeared | What you do |\n|---|---|\n| the menu | go on |\n| `Email or password is wrong` | **stop for the whole night**, and tell a person |\n| `This account is locked` | stop, and what helps is a phone call |\n| a code from the phone | stop, and ask the owner of the account |\n| nothing, or a 503 | only this one is tried again, after some minutes |\n\n**And the code from the phone** (the second step, 2FA) is there so that no program gets in by itself. So do not fetch it from the mailbox with code, nor from the messages of the phone. These are the right ways:\n\n1. **A person signs in once** with the window shown, you keep the key, and it lives for weeks. `page.pause()` holds the program until they have typed the code.\n2. **An account of its own for the program**, given to you by the supplier: it may do little (read, and not order), and they see its name. After an API, this is the best thing that you can ask them for.\n\n**And one account, one program.** Many websites throw out the first when the second signs in. If the program works with Sara\'s account during the day, it throws her out while she writes an order.'),
      `import { visit, signIn } from "./open.mjs";

async function tryToSignIn(page, url, password) {
  await signIn(page, url, "buyer@mokha.test", password);
  const inside = page.getByRole("navigation", { name: "Main" }), says = page.getByRole("alert"), code = page.getByLabel("Code from your phone");
  await inside.or(says).or(code).first().waitFor();
  if (await inside.isVisible()) return { ok: true };
  if (await code.isVisible()) return { ok: false, again: false, tell: "a person has to sign in once: the website asks for a code" };
  return { ok: false, again: false, tell: await says.innerText() };
}
await visit({ signIn: false }, async ({ page, url }) => {
  console.log("the old password:", await tryToSignIn(page, url, "coffee-4710"));
  for (let i = 2; i <= 3; i++) await tryToSignIn(page, url, "coffee-4710");        // "just try again"
  console.log("and now the right one:", (await tryToSignIn(page, url, "coffee-4711")).tell);
});
await visit({ signIn: false, code: "220914" }, async ({ page, url }) => {
  console.log("with a second step:", (await tryToSignIn(page, url, "coffee-4711")).tell);
});
// the old password: { ok: false, again: false, tell: 'Email or password is wrong.' }
// and now the right one: This account is locked. Call us.
// with a second step: a person has to sign in once: the website asks for a code`,
      B('غيّرت هدى كلمة السر يوم الخميس. أعاد البرنامج الدخول كل خمس دقائق حتى الأحد، فأقفل الموقع الحساب، وأوقف عنوان المكتب كله.', 'Huda changed the password on Thursday. The program tried to sign in every five minutes until Sunday, so the website locked the account, and shut out the address of the whole office.'), { show: 1, lang: 'js' }),
    L(B('ما تحت الصفحة', 'What is under the page'),
      B('الجدول الذي قرأته بصعوبة أمس لم يأت مع الصفحة. جافاسكريبت طلبته من عنوان، وجاء JSON نظيفاً: أرقام بلا `SAR`، وكل الحقول. فلماذا تقرأ الرسم والأصل يمر أمامك؟\n\n**اسمع ما يمر:**\n\n```js\npage.on("response", response => console.log(response.status(), response.url()));\n```\n\nأو في المتصفح: ‏DevTools، ثم Network، ثم Fetch/XHR.\n\n**وخذ الجواب الذي تريده** بالنمط الذي تعرفه: ابدأ الانتظار، ثم افعل ما يسببه:\n\n```js\nconst coming = page.waitForResponse(response => response.url().includes("/api/prices"));\nawait page.goto(url + "/prices");\nconst response = await coming;\nif (!response.ok()) throw new Error("prices: " + response.status());\nconst { rows, total } = await response.json();\n```\n\n**ما الذي ربحته؟** السعر `68` لا `"68.00 SAR"`. والمخزون 20 لا كلمة `In stock`. وتصميم جديد لا يكسر شيئاً.\n\n**وما الذي خسرته؟** الصفحة وعد للناس: إن غيّروها علم الزبائن. أما هذا العنوان فداخلي، يتغير في أي يوم بلا خبر. لذلك:\n\n- **افحص الشكل** قبل أن تستعمله: هل `rows` قائمة؟ وهل كل `price` رقم؟ (الأسبوع القادم نتوسع فيه.)\n- لا تأخذ أكثر مما يراه الإنسان في الصفحة. عنوان نسوا حمايته ليس دعوة، بل خطأ تخبرهم به.\n- والسؤال «هل يجوز؟» ما زال قائماً. الطريق تغيّر، لا الإذن.',
        'The table that you read with so much trouble yesterday did not come with the page. JavaScript asked an address for it, and it came as clean JSON: numbers without `SAR`, and all of the fields. So why read the drawing, when the original passes in front of you?\n\n**Listen to what passes:**\n\n```js\npage.on("response", response => console.log(response.status(), response.url()));\n```\n\nOr in the browser: DevTools, then Network, then Fetch/XHR.\n\n**And take the answer that you want,** with the pattern that you know: begin to wait, and then do what causes it:\n\n```js\nconst coming = page.waitForResponse(response => response.url().includes("/api/prices"));\nawait page.goto(url + "/prices");\nconst response = await coming;\nif (!response.ok()) throw new Error("prices: " + response.status());\nconst { rows, total } = await response.json();\n```\n\n**What have you won?** The price is `68`, and not `"68.00 SAR"`. The stock is 20, and not the words `In stock`. And a new design breaks nothing.\n\n**And what have you lost?** The page is a promise to people: if they change it, customers hear of it. But this address is internal, and changes on any day without a word. So:\n\n- **Check the form** before you use it: is `rows` a list? And is each `price` a number? (We go further with that next week.)\n- Do not take more than a person sees in the page. An address that they forgot to protect is no invitation, but a mistake that you tell them about.\n- And the question “is it allowed?” is still there. The way has changed, and not the permission.'),
      `import { visit } from "./open.mjs";

function checked({ rows, total }) {
  if (!Array.isArray(rows) || !Number.isInteger(total)) throw new Error("prices: this is not the form that we know");
  const bad = rows.find(row => typeof row.item !== "string" || typeof row.price !== "number" || !Number.isInteger(row.stock));
  if (bad) throw new Error("prices: a strange row: " + JSON.stringify(bad));
  return { rows, total };
}
await visit({ look: 2, fail: 1 }, async ({ page, url }) => {
  page.on("response", response => console.log("  ", response.status(), response.request().resourceType(), new URL(response.url()).pathname));
  const open = async () => {
    const coming = page.waitForResponse(response => response.url().includes("/api/prices"));
    await page.goto(url + "/prices");
    const response = await coming;
    if (!response.ok()) return "prices: " + response.status();
    const { rows, total } = checked(await response.json());
    return \`\${rows.length} of \${total}, the first: \${JSON.stringify(rows[0])}\`;
  };
  console.log(await open());
  console.log(await open());
});
//    200 document /prices
//    503 fetch /api/prices
// prices: 503
//    200 document /prices
//    200 fetch /api/prices
// 10 of 22, the first: {"item":"House blend","price":68,"stock":20}`,
      B('اكتفيت بالعنوان الداخلي ولم تفحص الشكل. غيّروا `price` إلى `net_price`، فصارت كل الأسعار `undefined`، وكتبها البرنامج فوق الأسعار الصحيحة.', 'You took the internal address and did not check the form. They changed `price` to `net_price`, so all prices were `undefined`, and the program wrote them over the right ones.'), { show: 1, lang: 'js' }),
    L(B('بالدخول نفسه، بلا صفحة', 'The same sign-in, without a page'),
      B('عرفت العنوان. فهل تحتاج الصفحة؟ ‏`context.request` ترسل طلباً عادياً، ومعه **كعكات السياق نفسه**:\n\n```js\nconst response = await context.request.get(url + "/api/prices?from=10");\nconst { rows } = await response.json();\n```\n\nلا HTML، ولا صور، ولا انتظار رسم. الدخول بالمتصفح مرة، ثم البيانات بالطلبات. هذا أحسن توزيع لأكثر المواقع القديمة.\n\n**وقسناه على موقعنا:** الأصناف الـ22 كلها، والصفحة فيها ثلاثون إعلاناً. انظر إلى الأرقام تحت المثال. عدد الطلبات هو المهم، لأنه ما يدفعه خادمهم أيضاً. أما الوقت فيختلف من جهاز إلى آخر.\n\n**وفرقان عن `fetch` التي تعرفها:**\n\n- ‏`response.ok()` و`response.status()` دوال، بأقواس.\n- لا ترمي خطأ عند 401 أو 503. فافحص بنفسك، أو اطلب ذلك: ‏`{ failOnStatusCode: true }`.\n\n**وصفحة بلا متصفح؟** إن كان الدخول نموذجاً بسيطاً، فقد تكفيك `fetch` وحدها من أوله، بلا Playwright. جرّبها. المتصفح لما لا يقدر عليه غيره.\n\n**وكن ضيفاً خفيفاً.** ثلاثة طلبات بدل مئة شيء جيد. لكن الآن صار سهلاً أن ترسل ألفاً في دقيقة. طلب واحد في كل مرة، وبينها نصف ثانية، في الساعات التي سمحوا بها.',
        'You know the address. So do you need the page? `context.request` sends an ordinary request, with **the cookies of the same context**:\n\n```js\nconst response = await context.request.get(url + "/api/prices?from=10");\nconst { rows } = await response.json();\n```\n\nNo HTML, no pictures, no waiting for the drawing. Sign in with the browser once, and then fetch the data with requests. For most old websites this is the best way to share the work.\n\n**And we measured it on our website:** all 22 items, with thirty pieces of advertising in the page. Look at the numbers under the example. The number of requests is what matters, because their server pays for it too. The time is different from computer to computer.\n\n**And two differences from the `fetch` that you know:**\n\n- `response.ok()` and `response.status()` are functions, with brackets.\n- It throws no error for a 401 or a 503. So check it yourself, or ask for it: `{ failOnStatusCode: true }`.\n\n**And no browser at all?** If signing in is a simple form, `fetch` alone may be enough from the start, without Playwright. Try it. The browser is for what nothing else can do.\n\n**And be a light guest.** Three requests in place of a hundred is a good thing. But now it has become easy to send a thousand in a minute. One request at a time, with half a second in between, in the hours that they allowed.'),
      `import { visit } from "./open.mjs";

await visit({ crowd: true, slow: 50 }, async ({ page, context, browser, url, portal }) => {
  const count = async (name, work) => {
    const before = portal.seen.length, items = await work();
    console.log(name.padEnd(13), items.length, "items,", portal.seen.length - before, "requests, the last:", items.at(-1));
  };
  await page.getByRole("navigation").waitFor(); await page.waitForLoadState();      // let the first page finish, so that we count only our own
  await count("with pages", async () => {
    await page.goto(url + "/prices");
    const items = [];
    for (let from = 1; ; from += 10) {
      await page.getByText(new RegExp(\`^\${from} to \`)).waitFor();
      items.push(...(await page.getByRole("row").allInnerTexts()).slice(1).map(line => line.split("\\t")[0]));
      if (await page.getByRole("button", { name: "Next page" }).isDisabled()) return items;
      await page.getByRole("button", { name: "Next page" }).click();
    }
  });
  await count("with requests", async () => {
    const items = [];
    for (let total = 1; items.length < total;) {
      const response = await context.request.get(\`\${url}/api/prices?from=\${items.length}\`, { failOnStatusCode: true });
      const answer = await response.json();
      if (!answer.rows.length) throw new Error(\`only \${items.length} of \${answer.total} came\`);
      total = answer.total; items.push(...answer.rows.map(row => row.item));
      await new Promise(done => setTimeout(done, 200));                       // a light guest
    }
    return items;
  });
  const stranger = await browser.newContext();
  const refused = await stranger.request.get(url + "/api/prices");
  console.log("another context:", refused.status(), await refused.text());
});
// with pages    22 items, 34 requests, the last: Drip bags
// with requests 22 items, 3 requests, the last: Drip bags
// another context: 401 {"error":"sign in first"}`,
      B('صار سهلاً، فأطلقت 400 طلب معاً بـ`Promise.all`. تعطل موقع المورّد عشر دقائق في الصباح، واتصل بك مديره.', 'It had become easy, so you let loose 400 requests at once with `Promise.all`. The website of the supplier was down for ten minutes in the morning, and its manager called you.'), { show: 1, lang: 'js' }),
    L(B('اترك ما لا تحتاج، واصنع ما لا يحدث', 'Leave out what you do not need, make up what does not happen'),
      B('‏`page.route` تضعك بين الصفحة والشبكة. كل طلب يمر عليك، ولك ثلاثة أجوبة:\n\n| | ماذا يحدث |\n|---|---|\n| ‏`route.continue()` | يمر كما هو |\n| ‏`route.abort()` | لا يخرج أبداً |\n| ‏`route.fulfill({ status, json })` | تجيب أنت، والشبكة لا تعلم |\n\n**الأول: أخف.** الصور والخطوط والإعلانات لا تقرؤها. امنعها:\n\n```js\nawait context.route("**/*", route =>\n  ["image", "font", "media"].includes(route.request().resourceType()) ? route.abort() : route.continue());\n```\n\nفي موقعنا نزلت الطلبات من 32 إلى 2. لا تمنع `stylesheet` بلا تجربة: من دونه قد يظهر المخفي، وتتغير أماكن الأشياء.\n\n**الثاني: اختبر ما لا يحدث اليوم.** ماذا يفعل برنامجك حين تعود الأسعار فارغة؟ أو 503؟ أو بسعر صفر؟ لا تنتظر ليلة سيئة. اصنعها بـ`fulfill`. هذا هو **mock**: جواب مصنوع مكان الحقيقي. موقعنا فيه إعدادات لذلك، أما موقع المورّد الحقيقي فلا، وهذه طريقك معه.\n\n**والترتيب:** القاعدة **الأخيرة** التي أضفتها تُسأل أولاً. فضع العام أولاً، ثم الخاص بعده.\n\n**واكتب القاعدة ضيقة.** ‏`**/api/prices*` لا `**/*`. والنمط يقارن **العنوان كله**: ‏`/api/prices` وحدها لا تطابق شيئاً، بلا خطأ. فاجعل القاعدة تعدّ نفسها، وتأكد أنها عملت.\n\n**ولا تستعملها لتزوّر ما يراه الموقع عنك.** إخفاء أنك برنامج، أو حذف ما يراقبك به، خروج عن الاتفاق.',
        '`page.route` puts you between the page and the network. Each request passes by you, and you have three answers:\n\n| | What happens |\n|---|---|\n| `route.continue()` | it passes as it is |\n| `route.abort()` | it never goes out |\n| `route.fulfill({ status, json })` | you answer, and the network knows nothing |\n\n**First: lighter.** You do not read pictures, fonts and advertising. Stop them:\n\n```js\nawait context.route("**/*", route =>\n  ["image", "font", "media"].includes(route.request().resourceType()) ? route.abort() : route.continue());\n```\n\nOn our website the requests went down from 32 to 2. Do not stop the `stylesheet` without trying it: without it, what is hidden may show, and things change their places.\n\n**Second: test what does not happen today.** What does your program do when the prices come back empty? Or with a 503? Or with a price of zero? Do not wait for a bad night. Make one with `fulfill`. That is a **mock**: an answer that you made, in place of the real one. Our website has settings for this, but the one of the real supplier has not, and this is your way there.\n\n**And the order:** the **last** rule that you added is asked first. So put the general one first, and the special one after it.\n\n**And write narrow rules.** `**/api/prices*`, and not `**/*`. And the pattern is compared with the **whole address**: `/api/prices` alone matches nothing, without an error. So let the rule count itself, and make sure that it worked.\n\n**And do not use it to fake what the website sees of you.** Hiding that you are a program, or removing what they watch you with, breaks the agreement.'),
      `import { visit } from "./open.mjs";

const shown = async page => {
  const good = page.getByText(/^\\d+ to \\d+ of \\d+$/), bad = page.getByRole("alert");
  await good.or(bad).first().waitFor();
  return await bad.isVisible() ? "the website says: " + await bad.innerText() : await good.innerText();
};
await visit({ crowd: true, slow: 0 }, async ({ page, context, url, portal }) => {
  const requests = async () => { const before = portal.seen.length; await page.goto(url + "/prices"); await shown(page); return portal.seen.length - before; };
  console.log("everything:", await requests());
  await context.route("**/*", route => ["image", "font", "media"].includes(route.request().resourceType()) ? route.abort() : route.continue());
  console.log("without pictures:", await requests());

  const nights = {
    "no prices at all": { json: { rows: [], total: 0 } },
    "a busy server": { status: 503, json: { error: "busy" } },
    "one price is free": { json: { rows: [{ item: "House blend", price: 0, stock: 20 }], total: 1 } },
  };
  for (const [night, answer] of Object.entries(nights)) {
    let used = 0;
    await context.route("**/api/prices*", route => { used++; return route.fulfill(answer); });       // the last rule is asked first
    await page.goto(url + "/prices");
    console.log(\`\${night}: \${await shown(page)} (the rule was used \${used} time)\`);
    await context.unroute("**/api/prices*");
  }
});
// everything: 32
// without pictures: 2
// no prices at all: 0 to 0 of 0 (the rule was used 1 time)
// a busy server: the website says: The prices are not available right now. (the rule was used 1 time)
// one price is free: 1 to 1 of 1 (the rule was used 1 time)`,
      B('كتبت القاعدة `/api/prices` بلا `**`. لم تطابق شيئاً، والاختبار نجح: كان يقرأ الموقع الحقيقي طول الوقت.', 'You wrote the rule as `/api/prices`, without the `**`. It matched nothing, and the test passed: it had been reading the real website all the time.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('شغّل مثال المفتاح، وافتح `.auth/tihama.json`.', 'Run the example with the key, and open `.auth/tihama.json`.', 'ما الذي فيه؟ وهل `.auth/` في `.gitignore` عندك؟', 'What is in it? And do you have `.auth/` in your `.gitignore`?'),
    P('شغّل الموقع بـ`session: 2000`، واقرأ صفحة كل ثانية.', 'Run the website with `session: 2000`, and read a page every second.', 'متى تظهر صفحة الدخول؟ وما رقم الجواب؟', 'When does the page for signing in appear? And what is the number of the answer?'),
    P('اكتب `page.on("response", …)` على صفحة تستعملها كل يوم.', 'Write `page.on("response", …)` for a page that you use every day.', 'كم طلباً خرج؟ وكم موقعاً غير الذي فتحته؟', 'How many requests went out? And to how many other websites?'),
    P('في مثال `context.request` ضع عنواناً غير موجود، مع `failOnStatusCode` وبلا.', 'In the example with `context.request`, use an address that does not exist, with `failOnStatusCode` and without.', 'أيهما أخبرك؟ وماذا قال الآخر عند `json()`؟', 'Which one told you? And what did the other one say at `json()`?'),
    P('امنع `stylesheet` و`script` أيضاً، وافتح صفحة الأسعار.', 'Stop `stylesheet` and `script` too, and open the page with the prices.', 'ماذا بقي في الصفحة؟ ولماذا وقف البرنامج؟', 'What is left in the page? And why did the program stop?'),
    P('اكتب رسالة إلى مورّد تطلب فيها حساباً خاصاً بالبرنامج.', 'Write a message to a supplier asking for an account for the program.', 'هل قلت ماذا يقرأ، ومتى، وكم طلباً، ومن يسأل عنه؟', 'Did you say what it reads, when, how many requests, and whom to ask about it?')
  ],
  drills: [
    D(B('اكتب `afterSignIn(screen)`: ‏`screen` فيها `menu` و`code` (منطقيان) و`alert` (نص أو `""`) و`status`. أعد: ‏`"go on"` إن ظهرت القائمة، و`"ask a person"` إن طُلب رمز، و`"stop: "` ثم نص التنبيه إن وُجد، و`"later"` إن كان `status` 429 أو 500 فما فوق، وإلا `"stop: unknown page"`. والترتيب كما كُتب.', 'Write `afterSignIn(screen)`: `screen` has `menu` and `code` (true or false), `alert` (a text or `""`) and `status`. Return `"go on"` if the menu shows, `"ask a person"` if a code is asked for, `"stop: "` and the text of the alert if there is one, `"later"` if the `status` is 429, or 500 and above, and otherwise `"stop: unknown page"`. In the order as written.'),
      `function afterSignIn(screen) {
  return screen.status === 200 ? "go on" : "later";
}`,
      { test: `const screen = { menu: false, code: false, alert: "", status: 200 };
expect(afterSignIn({ ...screen, menu: true }), "go on");
expect(afterSignIn({ ...screen, code: true, alert: "This code is wrong." }), "ask a person");
expect(afterSignIn({ ...screen, alert: "Email or password is wrong." }), "stop: Email or password is wrong.", "a 200, and still a no");
expect(afterSignIn({ ...screen, status: 503 }), "later");
expect(afterSignIn({ ...screen, status: 429 }), "later");
expect(afterSignIn({ ...screen, status: 404 }), "stop: unknown page");
expect(afterSignIn(screen), "stop: unknown page", "an empty 200 is not a yes");` },
      [B('الرقم 200 لا يعني شيئاً هنا. انظر إلى ما ظهر.', 'The number 200 means nothing here. Look at what appeared.'), B('سلسلة من `if … return`، والأخيرة هي المجهول: عندها نتوقف ولا نعيد.', 'A row of `if … return`, and the last one is the unknown: there we stop, and do not try again.')],
      `function afterSignIn({ menu, code, alert, status }) {
  if (menu) return "go on";
  if (code) return "ask a person";
  if (alert) return "stop: " + alert;
  if (status === 429 || status >= 500) return "later";
  return "stop: unknown page";
}`),
    D(B('اكتب `keyIsGood(state, host, now)`: ‏`state` مثل `{ cookies: [{ name, domain, expires }] }`. أعد `true` إن كانت فيها كعكة اسمها `sid`، و`domain` هو `host` أو `.` ثم `host`، ولم تنته. ‏`expires` بالثواني، و`-1` تعني بلا موعد. ‏`now` بالملي ثانية. والكعكة التي تنتهي خلال خمس دقائق لا تكفي.', 'Write `keyIsGood(state, host, now)`: `state` is such as `{ cookies: [{ name, domain, expires }] }`. Return `true` if it has a cookie with the name `sid` whose `domain` is `host`, or `.` and then `host`, and which has not ended. `expires` is in seconds, and `-1` means no date. `now` is in milliseconds. And a cookie that ends within five minutes is not good enough.'),
      `function keyIsGood(state, host, now) {
  return state.cookies.some(cookie => cookie.name === "sid" && cookie.expires > now);
}`,
      { test: `const now = Date.parse("2027-01-02T01:00:00Z"), at = minutes => now / 1000 + minutes * 60;
const good = (...cookies) => keyIsGood({ cookies }, "tihama.test", now);
expect(good({ name: "sid", domain: "tihama.test", expires: -1 }), true, "no date");
expect(good({ name: "sid", domain: ".tihama.test", expires: at(60) }), true, "an hour left");
expect(good({ name: "sid", domain: "tihama.test", expires: at(4) }), false, "four minutes left");
expect(good({ name: "sid", domain: "tihama.test", expires: at(-60) }), false, "it has ended");
expect(good({ name: "lang", domain: "tihama.test", expires: -1 }), false, "another cookie");
expect(good({ name: "sid", domain: "not-tihama.test", expires: -1 }), false, "another website");
expect(good(), false, "nothing at all");` },
      [B('وحّد الوحدة أولاً: ‏`now / 1000` ثوان.', 'Use one unit first: `now / 1000` is in seconds.'), B('‏`expires === -1 || expires > now / 1000 + 300`.', '`expires === -1 || expires > now / 1000 + 300`.')],
      `function keyIsGood(state, host, now) {
  return state.cookies.some(({ name, domain, expires }) =>
    name === "sid" && (domain === host || domain === "." + host) && (expires === -1 || expires > now / 1000 + 300));
}`),
    D(B('اكتب `checkPrices(data)`: الشكل المطلوب `{ rows: [{ item, price, stock }], total }`. أعد قائمة مشكلات، أو `[]`: ‏`"rows is not a list"` (وعندها لا شيء بعدها)، و`"total is not a number"`، ولكل صف من رقم 0: ‏`"row 3: price"` إن لم يكن `price` رقماً أكبر من صفر، و`"row 3: item"` إن لم يكن نصاً غير فارغ. و`data` قد تكون `null`.', 'Write `checkPrices(data)`: the form that we need is `{ rows: [{ item, price, stock }], total }`. Return a list of problems, or `[]`: `"rows is not a list"` (and then nothing after it), `"total is not a number"`, and for each row, counted from 0: `"row 3: item"` if it is not a text with something in it, and `"row 3: price"` if `price` is not a number above zero. And `data` may be `null`.'),
      `function checkPrices(data) {
  return data.rows.filter(row => !row.price).map((row, i) => \`row \${i}: price\`);
}`,
      { test: `const row = { item: "Decaf", price: 75, stock: 0 };
expect(checkPrices({ rows: [row], total: 1 }), [], "sold out is fine");
expect(checkPrices({ rows: [], total: 0 }), []);
expect(checkPrices(null), ["rows is not a list"]);
expect(checkPrices({ error: "busy" }), ["rows is not a list"]);
expect(checkPrices({ rows: { 0: row }, total: 1 }), ["rows is not a list"]);
expect(checkPrices({ rows: [row, { item: "Java", net_price: 78 }, { item: " ", price: "75" }, { item: "Guji", price: NaN }], total: "4" }), ["total is not a number", "row 1: price", "row 2: item", "row 2: price", "row 3: price"]);
expect(checkPrices({ rows: [null, { item: "Haraz", price: 0 }], total: 2 }), ["row 0: item", "row 0: price", "row 1: price"], "a hole in the list, and a free coffee");` },
      [B('‏`data?.rows` مع `Array.isArray`. و`Number.isFinite(x)` ترفض النص و`NaN`.', '`data?.rows` with `Array.isArray`. And `Number.isFinite(x)` says no to a text and to `NaN`.'), B('‏`forEach((row, i) => …)` على كل الصفوف، لا على المصفّاة، كي يبقى الرقم صحيحاً.', '`forEach((row, i) => …)` over all rows, and not over the filtered ones, so that the number stays right.')],
      `function checkPrices(data) {
  if (!Array.isArray(data?.rows)) return ["rows is not a list"];
  const problems = Number.isFinite(data.total) ? [] : ["total is not a number"];
  data.rows.forEach((row, i) => {
    if (typeof row?.item !== "string" || !row.item.trim()) problems.push(\`row \${i}: item\`);
    if (!Number.isFinite(row?.price) || row.price <= 0) problems.push(\`row \${i}: price\`);
  });
  return problems;
}`),
    D(B('قاعدة `route` تقارن العنوان كله. اكتب `matches(pattern, url)`: ‏`**` أي شيء، و`*` أي شيء إلا `/`، وما سواهما حرف كما هو (ومنه `?` و`.`). لا حاجة إلى `{}`.', 'A rule of `route` is compared with the whole address. Write `matches(pattern, url)`: `**` is anything, `*` is anything but `/`, and all else is a letter as it stands (and so are `?` and `.`). There is no need for `{}`.'),
      `function matches(pattern, url) {
  return url.includes(pattern.replaceAll("*", ""));
}`,
      { test: `const url = "https://tihama.test/api/prices?from=10";
expect(matches("**/api/prices*", url), true);
expect(matches("/api/prices*", url), false, "the whole address, and not a part");
expect(matches("**/api/prices", url), false, "the end is missing");
expect(matches("**/api/prices?from=10", url), true, "? is only a question mark");
expect(matches("https://tihama.test/*", url), false, "one star does not pass a /");
expect(matches("https://tihama.test/**", url), true);
expect(matches("**/*.png", "https://tihama.test/a/logo.png"), true);
expect(matches("**/*.png", "https://tihama.test/a/logoXpng"), false, "a dot is a dot");` },
      [B('ابن regex: اهرب من الحروف الخاصة بـ`RegExp.escape`، لكن قطّع النص عند النجوم أولاً.', 'Build a regex: use `RegExp.escape` for the special signs, but cut the text at the stars first.'), B('‏`pattern.split(/(\\*\\*|\\*)/)` تبقي النجوم في القائمة. ثم `^…$`.', '`pattern.split(/(\\*\\*|\\*)/)` keeps the stars in the list. Then `^…$`.')],
      `function matches(pattern, url) {
  const parts = pattern.split(/(\\*\\*|\\*)/).map(part => (part === "**" ? ".*" : part === "*" ? "[^/]*" : RegExp.escape(part)));
  return new RegExp(\`^\${parts.join("")}$\`).test(url);
}`),
    M(B('مجلد `.auth` فيه المفاتيح. اكتب أمر bash الذي يضيف السطر `.auth/` إلى آخر `.gitignore` بلا أن يمسح ما فيه.', 'The folder `.auth` holds the keys. Write the bash command that adds the line `.auth/` to the end of `.gitignore`, without wiping what is in it.'), ['echo ".auth/" >> .gitignore', 'echo \'.auth/\' >> .gitignore', 'echo .auth/ >> .gitignore'],
      [B('‏`echo` تطبع، وعلامتان `>>` تضيفان إلى آخر الملف.', '`echo` prints, and the two signs `>>` add to the end of a file.'), B('علامة واحدة `>` تمسح الملف.', 'A single `>` wipes the file.')])
  ],
  code: [
    C(B('صفحة داخلة دائماً: مفتاح محفوظ، ودخول واحد عند الحاجة', 'A page that is always signed in: a kept key, and one sign-in when it is needed'), `import { mkdir, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname } from "node:path";

// site: { home, key, inside: page => locator that only shows when signed in, signIn: async page => … }
export async function openSignedIn(browser, { home, key, inside, signIn }) {
  const fresh = async options => {
    const context = await browser.newContext(options), page = await context.newPage();
    await page.goto(home);
    return { context, page };
  };
  if (existsSync(key)) {
    const kept = await fresh({ storageState: key });
    if (await inside(kept.page).isVisible()) return kept;
    await kept.context.close();
    await rm(key);                                       // it does not open the door any more
  }
  const visit = await fresh({});
  try {
    await signIn(visit.page);                            // once, and never in a loop
    await inside(visit.page).waitFor();
  } catch (error) {
    await visit.context.close();
    throw new Error("not signed in, and we do not try again: " + error.message.split("\\n")[0], { cause: error });
  }
  await mkdir(dirname(key), { recursive: true });
  await visit.context.storageState({ path: key });
  return visit;
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('storage state', 'الكعكات وlocalStorage محفوظة في ملف: مفتاح للدخول', 'cookies and localStorage kept in a file: a key to get in', 'The storage state is as secret as the password.'),
    W('2FA', 'خطوة ثانية عند الدخول، كرمز من الهاتف', 'a second step when signing in, such as a code from the phone', '2FA needs a person, so sign in once and keep the key.'),
    W('waitForResponse', 'تنتظر جواباً من الشبكة يطابق شرطك', 'waits for an answer from the network that fits your condition', 'waitForResponse gave us the prices as JSON.'),
    W('context.request', 'طلب عادي بكعكات السياق نفسه، بلا صفحة', 'an ordinary request with the cookies of the context, without a page', 'context.request needed three requests in place of 34.'),
    W('page.route', 'قاعدة تقف بين الصفحة والشبكة', 'a rule that stands between the page and the network', 'page.route stops the pictures.'),
    W('route.fulfill', 'تجيب الصفحة بجواب صنعته أنت', 'answers the page with something that you made', 'route.fulfill showed us what happens when no price comes.')
  ],
  read: [
    R('Playwright: Authentication', 'https://playwright.dev/docs/auth', 'اقرأ Core concepts والتحذير الذي فيها', 'Read Core concepts, and the warning in it'),
    R('Playwright: Network', 'https://playwright.dev/docs/network', 'اقرأ Network events، وAbort requests، وGlob URL patterns', 'Read Network events, Abort requests, and Glob URL patterns')
  ],
  challenge: B('اكتب `prices.mjs`: يدخل بالمفتاح المحفوظ إن كان صالحاً، ويأخذ كل الأسعار بـ`context.request` بنصف ثانية بين طلب وآخر، ويفحص الشكل، ويحفظ `prices-2027-01-02.json`. ثم اكتب ثلاث ليال سيئة بـ`fulfill` أو بإعدادات الموقع: جلسة انتهت، و503 مرة واحدة، وسعر مفقود. في كل واحدة: ملف أمس يبقى كما هو، والخطأ يقول السبب.',
        'Write `prices.mjs`: it goes in with the kept key if that is still good, fetches all prices with `context.request` and half a second between one request and the next, checks the form, and saves `prices-2027-01-02.json`. Then write three bad nights with `fulfill` or with the settings of the website: a session that has ended, a 503 that comes once, and a missing price. In each of them the file of yesterday stays as it is, and the error says why.'),
  quiz: [
    Q(B('ملف `state.json` ليس فيه كلمة سر. فلماذا لا يدخل Git؟', 'There is no password in the file `state.json`. So why does it not go into Git?'), [
      B('من يملكه يدخل مكان صاحب الحساب', 'whoever has it gets in as the owner'),
      B('لأنه كبير، ويبطئ المشروع', 'because it is large, and slows things down'),
      B('لأنه يتغير مع كل صفحة تُفتح', 'because it changes with each page'),
      B('لأن Git لا يقبل ملفات JSON', 'because Git does not take JSON files')
    ], B('فيه كعكة الجلسة، وهي تكفي للدخول بلا كلمة سر وبلا رمز.', 'It has the cookie of the session, and that is enough to get in without a password and without a code.')),
    Q(B('الموقع قال «Email or password is wrong» الليلة. ماذا يفعل البرنامج؟', 'The website said “Email or password is wrong” tonight. What does the program do?'), [
      B('يتوقف ويخبر إنساناً', 'it stops, and tells a person'),
      B('يعيد المحاولة بعد دقيقة', 'it tries again after a minute'),
      B('يعيد ثلاث مرات فقط', 'it tries again three times only'),
      B('يجرّب كلمة السر القديمة', 'it tries the old password')
    ], B('الإعادة لن تصحح كلمة السر، وبعد ثلاث محاولات يُقفل الحساب على الجميع.', 'Trying again does not make the password right, and after three times the account is locked for all.')),
    Q(B('صفحة الفواتير أعادت 200، وفيها نموذج دخول. ما الذي حدث؟', 'The page with the invoices answered 200, and there is a form for signing in on it. What happened?'), [
      B('انتهت الجلسة', 'the session has ended'),
      B('لا توجد فواتير جديدة', 'there are no new invoices'),
      B('الخادم متعطل', 'the server is down'),
      B('العنوان خطأ', 'the address is wrong')
    ], B('الموقع أرسلك إلى صفحة أخرى، وهي سليمة. الرقم وحده لا يقول أين أنت.', 'The website sent you to another page, and that one is fine. The number alone does not say where you are.')),
    Q(B('أخذت الأسعار من `/api/prices` الداخلي بدل الجدول. ما الذي يجب أن تضيفه؟', 'You took the prices from the internal `/api/prices` in place of the table. What do you have to add?'), [
      B('فحص شكل البيانات قبل استعمالها', 'a check of the form of the data before use'),
      B('صورة للصفحة بعد كل طلب', 'a picture of the page after each request'),
      B('متصفحاً ثانياً للمقارنة بينهما', 'a second browser to compare the two'),
      B('انتظار ثلاث ثوان قبل كل طلب', 'a wait of three seconds before each one')
    ], B('عنوان داخلي يتغير بلا خبر. الفحص يكشفه قبل أن تُكتب الأسعار.', 'An internal address changes without a word. The check shows it before the prices are written.')),
    Q(B('الموقع يطلب رمزاً من هاتف هدى. ما الحل الصحيح لبرنامج الليل؟', 'The website asks for a code from Huda\'s phone. What is right for the program of the night?'), [
      B('هدى تدخل مرة، ونحفظ المفتاح', 'Huda signs in once, and we keep the key'),
      B('نقرأ الرمز من بريدها بالكود', 'we read the code from her mail with code'),
      B('نجرّب كل الرموز الممكنة', 'we try all codes that are possible'),
      B('نوقف الرمز من إعداداتها', 'we turn the code off in her settings')
    ], B('والأفضل منه حساب خاص بالبرنامج من المورّد، بصلاحيات القراءة فقط.', 'Better still is an account for the program from the supplier, that may only read.')),
    T(B('أي فعل في `route` يجيب الصفحة بجواب من عندك؟ اكتب اسمه.', 'Which action of `route` answers the page with an answer of your own? Write its name.'), ['fulfill', 'route.fulfill', 'fulfill()', 'route.fulfill()'], B('‏`abort` تمنع، و`continue` تمرر، و`fulfill` تجيب بلا شبكة.', '`abort` stops it, `continue` lets it pass, and `fulfill` answers without the network.'), {}),
    T(B('القاعدة `/api/prices` لم تطابق شيئاً. اكتب النمط الذي يطابق `https://tihama.test/api/prices` في أي موقع.', 'The rule `/api/prices` matched nothing. Write the pattern that fits `https://tihama.test/api/prices` on any website.'), ['**/api/prices', '**/api/prices*', '**/api/prices**'], B('النمط يقارن العنوان كله، فيحتاج `**` لما قبل المسار.', 'The pattern is compared with the whole address, so it needs the `**` for what comes before the path.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst expires = 1798851600;            // seconds\nconst now = 1798848000000;             // milliseconds\nconsole.log(expires > now, (expires - now / 1000) / 60);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst expires = 1798851600;            // seconds\nconst now = 1798848000000;             // milliseconds\nconsole.log(expires > now, (expires - now / 1000) / 60);\n\n```'), ['false 60'], B('بقيت ساعة كاملة، والمقارنة قالت «انتهت»: ثوان مع ملي ثوان.', 'A whole hour is left, and the comparison said “ended”: seconds against milliseconds.'), {}),
    O(B('رتّب أخذ الأسعار من موقع قديم بأقل الطلبات.', 'Put it in order: getting the prices from an old website with the fewest requests.'), [
      B('افتح سياقاً بالمفتاح المحفوظ', 'open a context with the kept key'),
      B('تأكد أنك داخل', 'make sure that you are signed in'),
      B('اطلب JSON بـ`context.request`', 'ask for the JSON with `context.request`'),
      B('افحص الشكل والعدد', 'check the form and the number'),
      B('احفظ', 'save')
    ], B('المتصفح للدخول فقط، والفحص قبل الحفظ دائماً.', 'The browser is only for signing in, and checking always comes before saving.'))
  ]
};
