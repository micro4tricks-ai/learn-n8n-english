// JavaScript week 23, day 2 — finding the right element: role, name and label; exactly one; what a click waits for and how to read its message; a table into objects; one of two outcomes.
// Measured 2027-01-02 with Playwright 1.64.0 and its own Chromium; facts also checked in the release notes up to 1.66.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('جد العنصر كما يجده الناس', 'Find it the way people do'),
  goal: B('تصف الزر والحقل والصف كما يصفها إنسان، وتفهم لماذا لم تنجح ضغطة، وتحوّل جدولاً إلى بيانات تثق بها، وتعرف أي النتيجتين جاءت.',
        'You describe a button, a field and a row as a person does, understand why a click did not succeed, turn a table into data that you can trust, and know which of two results came.'),
  learn: [
    L(B('بالاسم والدور، لا بالمكان', 'By name and role, and not by place'),
      B('كيف تصف لزميل أين يضغط؟ «زر تسجيل الدخول»، لا «الزر الثاني في المربع الثالث». افعل الشيء نفسه مع البرنامج.\n\n**‏locator** وصف لعنصر. لا يبحث حين تكتبه، بل كل مرة تستعمله. فإن رسمت الصفحة نفسها من جديد، وجد العنصر الجديد.\n\n| ماذا ترى | كيف تقوله |\n|---|---|\n| زر، أو رابط، أو عنوان، أو صف | ‏`getByRole("button", { name: "Sign in" })` |\n| حقل بجانبه اسم | ‏`getByLabel("Password")` |\n| كلام عادي | ‏`getByText("We received your order")` |\n| لا شيء يميّزه، والموقع موقعك | ‏`getByTestId("total")` |\n| لا شيء مما سبق | ‏`locator("css")`، آخر حل |\n\n**‏`getByRole` هي الأولى.** الدور (role) هو ما يراه قارئ الشاشة: ‏`<button>` دوره `button`، و`<a href>` دوره `link`، و`<tr>` دوره `row`. والاسم هو النص الظاهر أو الـlabel. وكل ما تعلمته عن HTML السليم في الأسبوع 9 ينفعك هنا: موقع يفهمه قارئ الشاشة يفهمه برنامجك.\n\n**والمكان ينكسر.** أدوات البناء تصنع أسماء class عشوائية: ‏`c3fa91b`، وغداً غيرها. و«الخلية الثانية في الصف الأول» تصير شيئاً آخر حين يضيفون عموداً. في المثال غيّر المورّد التصميم (`look: 2`)، فقرأ الطريق القديم كلمة مكان السعر. **لم يفشل. قرأ خطأ.** وهذا أسوأ.\n\n**ومن أين تعرف الأدوار؟** اطبعها: ‏`console.log(await page.locator("main").ariaSnapshot())` تعطيك شجرة الصفحة كما يراها `getByRole`. أو اضغط على العنصر في Inspector.',
        'How do you tell a colleague where to click? “The button Sign in”, and not “the second button in the third box”. Do the same with a program.\n\n**A locator** is a description of an element. It does not search when you write it, but each time you use it. So if the page draws itself again, it finds the new element.\n\n| What you see | How you say it |\n|---|---|\n| a button, a link, a heading, a row | `getByRole("button", { name: "Sign in" })` |\n| a field with a name next to it | `getByLabel("Password")` |\n| ordinary words | `getByText("We received your order")` |\n| nothing special about it, and the website is yours | `getByTestId("total")` |\n| none of these | `locator("css")`, the last way |\n\n**`getByRole` comes first.** The role is what a screen reader sees: a `<button>` has the role `button`, an `<a href>` has `link`, and a `<tr>` has `row`. And the name is the text that shows, or the label. All that you learned about proper HTML in week 9 helps you here: a website that a screen reader understands is understood by your program too.\n\n**And places break.** Build tools make class names at random: `c3fa91b`, and a different one tomorrow. And “the second cell in the first row” turns into something else when they add a column. In the example the supplier changed the design (`look: 2`), and the old way read a word in place of the price. **It did not fail. It read something wrong.** And that is worse.\n\n**And how do you know the roles?** Print them: `console.log(await page.locator("main").ariaSnapshot())` gives you the tree of the page as `getByRole` sees it. Or click on the element in the Inspector.'),
      `import { visit } from "./open.mjs";

for (const look of [1, 2]) await visit({ look }, async ({ page, url }) => {
  await page.goto(url + "/prices");
  await page.getByText("1 to 10 of 22").waitFor();

  const byPlace = await page.locator("tbody tr:nth-child(1) td:nth-child(2)").innerText();
  const row = page.getByRole("row", { name: "House blend" });
  const byName = await row.getByText("SAR").innerText();

  console.log(\`design \${look}:  by place "\${byPlace}"   by name "\${byName}"\`);
  if (look === 2) console.log((await page.getByRole("search").ariaSnapshot()).trim());
});
// design 1:  by place "68.00 SAR"   by name "68.00 SAR"
// design 2:  by place "House blend"   by name "68.00 SAR"
// - search:
//   - text: Search
//   - searchbox "Search"`,
      B('نسخت الطريق من أدوات المتصفح: ‏`#app > div:nth-child(3) > div > span`. عاش أحد عشر يوماً، حتى أضافوا شريط عيد.', 'You copied the path from the tools of the browser: `#app > div:nth-child(3) > div > span`. It lived for eleven days, until they added a line for the holidays.'), { show: 1, lang: 'js' }),
    L(B('واحد بالضبط، وإلا فخطأ', 'Exactly one, or an error'),
      B('في الصفحة عشرة أزرار اسمها `Add to basket`. أيها تضغط؟ Playwright لا يخمّن:\n\n```\nstrict mode violation: getByRole(\'button\', { name: \'Add to basket\' }) resolved to 10 elements:\n    1) <button>…</button> aka getByRole(\'row\', { name: \'House blend 68.00 SAR In\' }).getByRole(\'button\')\n```\n\nهذا **strict mode**: كل ما يعمل على عنصر واحد يرفض أن يكونوا اثنين. ثم يقترح عليك طريقاً لكل واحد. **هذا الخطأ هدية.** من دونه كنت ستطلب بناً لا تريده.\n\n**فضيّق الوصف كما يضيّقه الإنسان:** «زر الإضافة **في صف Decaf**».\n\n```js\npage.getByRole("row", { name: "Decaf" }).getByRole("button", { name: "Add to basket" })\npage.getByRole("row").filter({ hasText: "In stock" })\npage.getByRole("row").filter({ has: page.getByRole("button", { disabled: true }) })\n```\n\n**والاسم جزء من النص، وبلا فرق بين الحروف الكبيرة والصغيرة.** فـ`{ name: "order" }` تجد `Orders` و`New order`. تريد الاسم كله؟ ‏`{ name: "Orders", exact: true }`.\n\n**لكن `exact` لا تنفع مع الصف:** اسم الصف كل ما فيه، من الصنف حتى الزر. فكيف تفرق بين `Java` و`Java Estate`؟ بالخلية: صف **فيه خلية** اسمها `Java` بالضبط. انظر إلى آخر سطر في المثال.\n\n**ولا تسكت الخطأ بـ`.first()`.** تقول بها: «أي واحد». اليوم الأول هو الصحيح، وغداً يضيفون صنفاً فوقه. استعملها فقط حين لا فرق حقاً بينهم.',
        'There are ten buttons with the name `Add to basket` in the page. Which one do you click? Playwright does not guess:\n\n```\nstrict mode violation: getByRole(\'button\', { name: \'Add to basket\' }) resolved to 10 elements:\n    1) <button>…</button> aka getByRole(\'row\', { name: \'House blend 68.00 SAR In\' }).getByRole(\'button\')\n```\n\nThat is **strict mode**: whatever works on one element refuses to take two. And then it suggests a way to each of them. **This error is a gift.** Without it you would have ordered coffee that you do not want.\n\n**So make the description narrower, as a person does:** “the button for adding, **in the row of Decaf**”.\n\n```js\npage.getByRole("row", { name: "Decaf" }).getByRole("button", { name: "Add to basket" })\npage.getByRole("row").filter({ hasText: "In stock" })\npage.getByRole("row").filter({ has: page.getByRole("button", { disabled: true }) })\n```\n\n**And a name is a part of the text, and capital letters make no difference.** So `{ name: "order" }` finds `Orders` and `New order`. You want the whole name? `{ name: "Orders", exact: true }`.\n\n**But `exact` is of no use for a row:** the name of a row is all that is in it, from the item to the button. So how do you tell `Java` from `Java Estate`? By the cell: a row **that has a cell** with exactly the name `Java`. Look at the last line of the example.\n\n**And do not silence the error with `.first()`.** It says: “any of them”. Today the first one is right, and tomorrow they add an item above it. Use it only if there is really no difference between them.'),
      `import { visit } from "./open.mjs";

const prices = [{ item: "Java Estate", price: 120, stock: 9 }, { item: "Java", price: 78, stock: 40 }, { item: "Decaf", price: 75, stock: 0 }];
await visit({ prices }, async ({ page, url }) => {
  await page.goto(url + "/prices");
  await page.getByText("1 to 3 of 3").waitFor();

  const problem = await page.getByRole("button", { name: "Add to basket" }).click().catch(error => error);
  console.log(problem.message.split("\\n")[0].replace("locator.click: Error: ", ""));

  console.log("order:       ", await page.getByRole("link", { name: "order" }).allInnerTexts());
  console.log("order, exact:", await page.getByRole("link", { name: "Orders", exact: true }).allInnerTexts());

  console.log("rows with Java:  ", await page.getByRole("row", { name: "Java" }).count());
  const java = page.getByRole("row").filter({ has: page.getByRole("cell", { name: "Java", exact: true }) });
  await java.getByRole("button", { name: "Add to basket" }).click();
  console.log("the right Java:  ", await java.getByText("SAR").innerText(), "-", await page.getByText("Basket:").innerText());
});
// strict mode violation: getByRole('button', { name: 'Add to basket' }) resolved to 3 elements:
// order:        [ 'Orders', 'New order' ]
// order, exact: [ 'Orders' ]
// rows with Java:   2
// the right Java:   78.00 SAR - Basket: 1`,
      B('وضعت `.first()` كي يسكت الخطأ. وصلت ثلاثون كيلو من Java Estate بسعر 120، مكان Java بسعر 78.', 'You added `.first()` to silence the error. Thirty kilos of Java Estate arrived at 120, in place of Java at 78.'), { show: 1, lang: 'js' }),
    L(B('ماذا تنتظر الضغطة؟', 'What does a click wait for?'),
      B('كتبت أمس انتظاراً قبل القراءة. فلماذا لم تكتبه قبل `click`؟ لأن `click` تنتظر بنفسها. هذا **auto-waiting**. قبل أن تضغط تتأكد أن العنصر:\n\n1. موجود، وواحد فقط.\n2. ظاهر، وثابت في مكانه (لا يتحرك).\n3. غير معطّل: ليس `disabled`.\n4. **يصل إليه الضغط:** لا شيء فوقه.\n\nتعيد الفحص حتى يصح الكل، أو تنتهي المهلة. و`fill` تفعل مثلها، وتتأكد أن الحقل يقبل الكتابة.\n\n**وحين تنتهي المهلة، اقرأ الرسالة.** أكثر الناس يقرأ أول سطر (`Timeout 5000ms exceeded`) ويزيد المهلة. السبب **تحته**:\n\n| في السجل | المعنى | الحل |\n|---|---|---|\n| ‏`waiting for getByRole(…)` ولا شيء بعدها | لم يجده أبداً | الاسم خطأ، أو لست في الصفحة التي تظن |\n| ‏`element is not enabled` | وجده، وهو معطّل | شيء ناقص قبله، أو نفد الصنف |\n| ‏`… intercepts pointer events` | وجده، وفوقه شيء | أغلق النافذة التي فوقه |\n| ‏`element is not stable` | وجده، وهو يتحرك | انتظر نهاية الحركة |\n\n**وشريط الكعكات مثال كل يوم.** غطى نصف الصفحة، فلا يصل الضغط. والصحيح أن تفعل ما يفعله الإنسان: اضغط `Only necessary` أولاً.\n\n**ولا تكتب `{ force: true }`.** تقول: «اضغط ولو كان فوقه شيء». تذهب الضغطة إلى الشريط، ولا يحدث شيء، ولا ترى خطأ.',
        'Yesterday you wrote a wait before reading. So why did you not write one before `click`? Because `click` waits by itself. That is **auto-waiting**. Before it clicks, it makes sure that the element:\n\n1. is there, and only one of it.\n2. is visible, and stands still.\n3. is not turned off: not `disabled`.\n4. **can be reached by the click:** nothing lies over it.\n\nIt checks again until all of it is true, or until the time limit is over. And `fill` does the same, and makes sure that the field can be written into.\n\n**And when the time limit is over, read the message.** Most people read the first line (`Timeout 5000ms exceeded`), and give it more time. The reason is **below it**:\n\n| In the log | What it means | What to do |\n|---|---|---|\n| `waiting for getByRole(…)`, and nothing after it | it never found it | the name is wrong, or you are not on the page that you think |\n| `element is not enabled` | found, and turned off | something is missing before it, or the item is sold out |\n| `… intercepts pointer events` | found, and something lies over it | close the window on top |\n| `element is not stable` | found, and it is moving | wait for the end of the movement |\n\n**And a cookie banner is the example of every day.** It covers half of the page, and the click does not get through. The right thing is to do what a person does: click `Only necessary` first.\n\n**And do not write `{ force: true }`.** It says: “click even if something lies over it”. The click goes to the banner, nothing happens, and you see no error.'),
      `import { visit } from "./open.mjs";

const why = error => {
  const log = error.message;
  if (/intercepts pointer events/.test(log)) return "something lies over it: " + log.match(/aria-label="([^"]+)"/)?.[1];
  if (/not enabled/.test(log)) return "it is turned off";
  if (!/resolved to/.test(log)) return "it was never found";
  return log;
};
await visit({ banner: true }, async ({ page, url }) => {
  await page.goto(url + "/prices");
  await page.getByText("1 to 10 of 22").waitFor();
  const add = item => page.getByRole("row", { name: item }).getByRole("button", { name: "Add to basket" });
  const press = (item, more) => add(item).click({ timeout: 1000, ...more }).then(() => "clicked", why);

  console.log("Antigua:", await press("Antigua"));
  console.log("Antigua, with force:", await press("Antigua", { force: true }), "-", await page.getByText("Basket:").innerText());
  await page.getByRole("button", { name: "Only necessary" }).click();
  console.log("Antigua:", await press("Antigua"), "-", await page.getByText("Basket:").innerText());
  console.log("Guji:   ", await press("Guji"));
  console.log("Mocha:  ", await press("Mocha"));
});
// Antigua: something lies over it: Cookies
// Antigua, with force: clicked - Basket: 0
// Antigua: clicked - Basket: 1
// Guji:    it is turned off
// Mocha:   it was never found`,
      B('زدت المهلة من 30 ثانية إلى دقيقتين. صار البرنامج يفشل بعد دقيقتين، والشريط ما زال فوق الزر.', 'You raised the time limit from 30 seconds to two minutes. Now the program fails after two minutes, and the banner still lies over the button.'), { show: 1, lang: 'js' }),
    L(B('من جدول إلى بيانات', 'From a table to data'),
      B('الجدول أمامك، وتريده `[{ item, price, stock }]`. ثلاث خطوات:\n\n1. **انتظر العلامة** أنه اكتمل (أمس).\n2. **خذ النصوص كلها مرة واحدة.** ‏`allInnerTexts()` على الصفوف رسالة واحدة إلى المتصفح. أما حلقة تسأل كل خلية فمئات الرسائل، والجدول قد يتغير في وسطها.\n3. **افهمها عندك،** بدوال عادية تختبرها بلا متصفح.\n\n**والأعمدة باسمها.** اقرأ رأس الجدول، وابحث عن `Price` فيه. في التصميم الثاني عمود جديد اسمه `New price` قبل `Price`، فمن يبحث بـ`includes` يأخذ الخطأ. قارن الاسم كله.\n\n**والسعر نص.** ‏`"1,104.00 SAR"` فيه فاصلة آلاف وعملة. و`Number("1,104.00 SAR")` هي `NaN`. والأسوأ `parseFloat("1,104.00")`، فهي 1. حوّل، ثم **تأكد**، وارمِ خطأ إن لم يكن رقماً.\n\n**والصفحات.** عشرة في كل صفحة، وزر `Next page`. كرر حتى يتعطل الزر. وفي كل مرة انتظر العلامة **الجديدة**: بعد الضغط ما زال الجدول القديم أمامك لحظة. نحن نعرف ماذا يجب أن يُكتب: ‏`11 to 20 of 22`.\n\n**ثم عُدّ.** الصفحة تقول 22، فهل جمعت 22؟ سطر واحد يكشف صفحة ضاعت. لا تحفظ قبل أن يتساوى الرقمان.',
        'The table is in front of you, and you want `[{ item, price, stock }]`. Three steps:\n\n1. **Wait for the sign** that it is complete (yesterday).\n2. **Take all the texts at once.** `allInnerTexts()` on the rows is one message to the browser. A loop that asks each cell is hundreds of messages, and the table may change in the middle.\n3. **Understand them on your side,** with ordinary functions that you test without a browser.\n\n**And columns by their name.** Read the head of the table, and look for `Price` in it. The second design has a new column `New price` before `Price`, so whoever looks with `includes` takes the wrong one. Compare the whole name.\n\n**And a price is a text.** `"1,104.00 SAR"` has a comma for the thousands, and a currency. And `Number("1,104.00 SAR")` is `NaN`. Worse is `parseFloat("1,104.00")`, which is 1. Convert it, then **make sure**, and throw an error if it is not a number.\n\n**And the pages.** Ten on each page, and a button `Next page`. Repeat until the button is turned off. And each time wait for the **new** sign: after the click, the old table is still in front of you for a moment. We know what has to be written there: `11 to 20 of 22`.\n\n**Then count.** The page says 22, and did you collect 22? One line shows that a page was lost. Do not save anything before the two numbers are the same.'),
      `import { visit } from "./open.mjs";

const money = text => {
  const amount = Number(text.replace("SAR", "").replaceAll(",", "").trim() || NaN);
  if (Number.isNaN(amount)) throw new Error(\`not a price: "\${text}"\`);
  return amount;
};
const toRows = ([head, ...lines]) => {
  const names = head.split("\\t").map(name => name.trim()), at = name => {
    if (!names.includes(name)) throw new Error(\`no column "\${name}" in: \${names.join(", ")}\`);
    return names.indexOf(name);
  };
  const [item, price, stock] = ["Item", "Price", "Stock"].map(at);
  return lines.map(line => line.split("\\t")).map(cells => ({ item: cells[item], price: money(cells[price]), stock: cells[stock] === "In stock" }));
};

for (const look of [1, 2]) await visit({ look, slow: 100 }, async ({ page, url }) => {
  await page.goto(url + "/prices");
  const all = [], next = page.getByRole("button", { name: "Next page" });
  for (let from = 1; ; from += 10) {
    const sign = page.getByText(new RegExp(\`^\${from} to \\\\d+ of \\\\d+$\`));
    const total = Number((await sign.innerText()).split(" of ")[1]);        // innerText waits for it
    all.push(...toRows(await page.getByRole("row").allInnerTexts()));
    if (await next.isDisabled()) { console.log(\`design \${look}: \${all.length} of \${total}\`); break; }
    await next.click();
  }
  console.log(all[0], all.at(-1), "sold out:", all.filter(row => !row.stock).length);
});
// design 1: 22 of 22
// { item: 'House blend', price: 68, stock: true } { item: 'Drip bags', price: 31, stock: true } sold out: 3
// design 2: 22 of 22
// { item: 'House blend', price: 68, stock: true } { item: 'Drip bags', price: 31, stock: true } sold out: 3`,
      B('ضغطت `Next page` وقرأت فوراً. جمعت الصفحة الأولى ثلاث مرات، والعدد 30، ولم يعدّه أحد.', 'You clicked `Next page` and read right away. You collected the first page three times, 30 rows, and nobody counted.'), { show: 1, lang: 'js' }),
    L(B('إما هذا وإما ذاك', 'Either this or that'),
      B('ضغطت «بحث». قد تظهر النتائج، وقد تظهر «الأسعار غير متاحة الآن». تنتظر النتائج وحدها؟ حين تأتي الرسالة تقف حتى تنتهي المهلة، ثم تقول «لم أجد»، والسبب مكتوب على الشاشة.\n\n**انتظر أيهما يأتي أولاً:**\n\n```js\nconst good = page.getByText(/^\\d+ to \\d+ of \\d+$/), bad = page.getByRole("alert");\nawait good.or(bad).first().waitFor();\nif (await bad.isVisible()) throw new Error("the website says: " + await bad.innerText());\n```\n\n‏`or` تجمع وصفين. و`first()` هنا في مكانها الصحيح: قد يظهر الاثنان معاً، ونريد أن نستيقظ فقط.\n\n**و`isVisible()` لا تنتظر.** تجيب عن هذه اللحظة بـ`true` أو `false`. لذلك تأتي **بعد** الانتظار، لا مكانه.\n\n**و`expect` تنتظر أيضاً.** من مكتبة الاختبار داخل الحزمة نفسها:\n\n```js\nimport { expect } from "playwright/test";\nawait expect(page.getByText("Basket:")).toHaveText("Basket: 1");\n```\n\nتسأل مرة بعد مرة حتى يصح، أو ترمي خطأ يقول ماذا توقّعت وماذا وجدت. **بعد كل ضغطة مهمة، اكتب ماذا يجب أن يتغير.** ضغطة بلا تأكد أمنية.\n\n**وما هو `flaky`؟** برنامج يعمل مرة ولا يعمل مرة، والكود هو نفسه. السبب في الغالب واحد: قرأ أو ضغط قبل أن تجهز الصفحة. والعلاج ليس «أعد المحاولة»، بل: ما الذي كان يجب أن أنتظره؟',
        'You clicked “search”. Results may appear, or “The prices are not available right now”. You wait only for the results? When the message comes you stand there until the time limit is over, and then you say “not found”, while the reason is written on the screen.\n\n**Wait for whichever comes first:**\n\n```js\nconst good = page.getByText(/^\\d+ to \\d+ of \\d+$/), bad = page.getByRole("alert");\nawait good.or(bad).first().waitFor();\nif (await bad.isVisible()) throw new Error("the website says: " + await bad.innerText());\n```\n\n`or` joins two descriptions. And here `first()` is in its right place: both may appear together, and all that we want is to wake up.\n\n**And `isVisible()` does not wait.** It answers for this moment, with `true` or `false`. That is why it comes **after** the wait, and not in its place.\n\n**And `expect` waits too.** It comes from the test library inside the same package:\n\n```js\nimport { expect } from "playwright/test";\nawait expect(page.getByText("Basket:")).toHaveText("Basket: 1");\n```\n\nIt asks again and again until it is true, or it throws an error that says what you expected and what it found. **After every click that matters, write down what has to change.** A click without a check is a wish.\n\n**And what is `flaky`?** A program that works one time and not the next, with the same code. Mostly there is one reason: it read or clicked before the page was ready. And the cure is not “try again”, but: what should I have waited for?'),
      `import { expect } from "playwright/test";
import { visit } from "./open.mjs";

await visit({ fail: 1, slow: 200 }, async ({ page, url }) => {
  const good = page.getByText(/^\\d+ to \\d+ of \\d+$/), bad = page.getByRole("alert");
  const open = async () => {
    await page.goto(url + "/prices");
    console.log("right away, is the message there?", await bad.isVisible());
    await good.or(bad).first().waitFor();
    return await bad.isVisible() ? "the website says: " + await bad.innerText() : "fine: " + await good.innerText();
  };
  console.log(await open());
  console.log(await open());

  await page.getByRole("row", { name: "Decaf" }).getByRole("button").click();
  const basket = page.getByText("Basket:");
  await expect(basket).toHaveText("Basket: 1");
  const wrong = await expect(basket).toHaveText("Basket: 2", { timeout: 500 }).catch(error => error.message);
  console.log(wrong.split("\\n").filter(line => /Expected|Received/.test(line)).join("\\n"));
});
// right away, is the message there? false
// the website says: The prices are not available right now.
// right away, is the message there? false
// fine: 1 to 10 of 22
// Expected: "Basket: 2"
// Received: "Basket: 1"`,
      B('كتبت `if (await bad.isVisible())` بعد الضغطة مباشرة. كانت `false` دائماً، فالرسالة تأتي بعد خُمس ثانية.', 'You wrote `if (await bad.isVisible())` right after the click. It was always `false`, because the message comes a fifth of a second later.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('اطبع `ariaSnapshot()` لصفحة `New order`.', 'Print the `ariaSnapshot()` of the page `New order`.', 'ما دور `Pieces`؟ وما دور `Item`؟ وأي حقل بلا اسم؟', 'Which role does `Pieces` have? And `Item`? And is there a field without a name?'),
    P('في المثال الأول، أضف طريقاً ثالثاً: الخلية التي تحت الرأس `Price`.', 'In the first example, add a third way: the cell under the head `Price`.', 'هل يصح في التصميمين؟ وماذا لو غيّروا `Price` إلى `Unit price`؟', 'Is it right in both designs? And what if they change `Price` to `Unit price`?'),
    P('اضغط `Add to basket` للصنف الأول بلا أن تكتب اسمه: أول صف فيه `In stock`.', 'Click `Add to basket` for the first item without writing its name: the first row with `In stock`.', 'هل `first()` مقبولة هنا؟ لماذا؟', 'Is `first()` all right here? Why?'),
    P('شغّل مثال الضغطة بمهلة 5000، واطبع `error.message` كاملة للشريط.', 'Run the example about clicking with a time limit of 5000, and print the whole `error.message` for the banner.', 'كم مرة حاول؟ وكم انتظر بين المحاولات؟', 'How often did it try? And how long did it wait in between?'),
    P('اجعل الأسعار `slow: 3000`، وشغّل مثال الجدول.', 'Make the prices `slow: 3000`, and run the example with the table.', 'هل احتجت إلى تغيير سطر؟ وكم ثانية أخذ؟', 'Did you have to change a line? And how many seconds did it take?'),
    P('في صفحة الدخول اكتب كلمة سر خاطئة، واستعمل `or` لتعرف النتيجة.', 'On the page for signing in, write a wrong password, and use `or` to find out what came.', 'ماذا تقول الصفحة؟ ولماذا لا تجرّب أربع مرات؟ (الجواب في اليوم الرابع)', 'What does the page say? And why not try it four times? (The answer comes on day four.)')
  ],
  drills: [
    D(B('اكتب `money(text)`: تحوّل `"1,104.50 SAR"` إلى الرقم `1104.5`. المسافات حوله لا تضر، ومنها `\\u00a0`. وكل ما ليس رقماً ثم `SAR` ترمي له `Error` رسالته `not a price: "…"` وفيها النص كما جاء.', 'Write `money(text)`: it turns `"1,104.50 SAR"` into the number `1104.5`. Spaces around it do no harm, and `\\u00a0` is one of them. For all that is not a number and then `SAR`, throw an `Error` with the message `not a price: "…"`, with the text in it as it came.'),
      `function money(text) {
  return parseFloat(text);
}`,
      { test: `expect(money("68.00 SAR"), 68);
expect(money(" 1,104.50 SAR "), 1104.5, "thousands");
expect(money("12,345,678.00 SAR"), 12345678, "two commas");
expect(money("9.25\\u00a0SAR"), 9.25, "a space that does not break");
for (const bad of ["Sold out", "", "SAR", "68.00 USD"]) {
  let message = "no error";
  try { money(bad); } catch (error) { message = error.message; }
  expect(message, \`not a price: "\${bad}"\`);
}` },
      [B('تحقق من الشكل أولاً بـregex: أرقام وفواصل، ثم كسر إن وُجد، ثم `SAR`. و`\\s` تشمل `\\u00a0`.', 'Check the form first with a regex: digits and commas, then a fraction if there is one, then `SAR`. And `\\s` includes `\\u00a0`.'), B('‏`/^\\s*([\\d,]+(?:\\.\\d+)?)\\s*SAR\\s*$/`، ثم احذف الفواصل.', '`/^\\s*([\\d,]+(?:\\.\\d+)?)\\s*SAR\\s*$/`, and then remove the commas.')],
      `function money(text) {
  const match = text.match(/^\\s*([\\d,]+(?:\\.\\d+)?)\\s*SAR\\s*$/);
  if (!match) throw new Error(\`not a price: "\${text}"\`);
  return Number(match[1].replaceAll(",", ""));
}`),
    D(B('اكتب `toObjects(lines, wanted)`: ‏`lines` صفوف نصها مفصول بـ`\\t`، وأولها الرأس. ‏`wanted` من اسم العمود إلى اسم الحقل، مثل `{ Price: "price" }`. أعد كائناً لكل صف، بالحقول المطلوبة فقط، بأي ترتيب كانت الأعمدة. وإن غاب عمود فارمِ `Error` رسالته `no column: Price`.', 'Write `toObjects(lines, wanted)`: `lines` are rows with their texts joined by `\\t`, and the first is the head. `wanted` leads from the name of a column to the name of a field, such as `{ Price: "price" }`. Return an object for each row, only with the fields that are wanted, in whatever order the columns are. And if a column is missing, throw an `Error` with the message `no column: Price`.'),
      `function toObjects(lines, wanted) {
  return lines.slice(1).map(line => {
    const [item, price] = line.split("\\t");
    return { item, price };
  });
}`,
      { test: `const wanted = { Item: "item", Price: "price" };
expect(toObjects(["Item\\tPrice\\tStock", "Decaf\\t75.00 SAR\\tIn stock"], wanted), [{ item: "Decaf", price: "75.00 SAR" }], "design 1");
expect(toObjects(["Stock\\tItem\\tNew price\\tPrice", "In stock\\tDecaf\\t\\t75.00 SAR", "Sold out\\tGuji\\t90.00 SAR\\t96.00 SAR"], wanted), [{ item: "Decaf", price: "75.00 SAR" }, { item: "Guji", price: "96.00 SAR" }], "design 2: New price is another column");
expect(toObjects(["Price \\t Item"], wanted), [], "only a head, with spaces");
let message = "no error";
try { toObjects(["Item\\tUnit price", "Decaf\\t75.00 SAR"], wanted); } catch (error) { message = error.message; }
expect(message, "no column: Price");` },
      [B('حوّل الرأس إلى قائمة أسماء بلا مسافات، ثم `indexOf` لكل اسم مطلوب.', 'Turn the head into a list of names without spaces, and then use `indexOf` for each name that is wanted.'), B('افحص الأعمدة مرة واحدة قبل الصفوف، لا داخل الحلقة: جدول فارغ بعمود ناقص خطأ أيضاً.', 'Check the columns once before the rows, and not inside the loop: an empty table with a missing column is an error too.')],
      `function toObjects(lines, wanted) {
  const head = lines[0].split("\\t").map(name => name.trim());
  const places = Object.entries(wanted).map(([name, field]) => {
    if (!head.includes(name)) throw new Error("no column: " + name);
    return [field, head.indexOf(name)];
  });
  return lines.slice(1).map(line => {
    const cells = line.split("\\t");
    return Object.fromEntries(places.map(([field, at]) => [field, cells[at]]));
  });
}`),
    D(B('اكتب `whyNot(log)`: ‏`log` رسالة خطأ من Playwright. أعد: ‏`covered` إن كان فيها `intercepts pointer events`، و`disabled` إن كان فيها `not enabled`، و`many` إن كان فيها `strict mode violation`، و`missing` إن لم يجد العنصر قط (ليس فيها `resolved to`)، وإلا `other`.', 'Write `whyNot(log)`: `log` is an error message of Playwright. Return `covered` if it has `intercepts pointer events`, `disabled` if it has `not enabled`, `many` if it has `strict mode violation`, `missing` if the element was never found (there is no `resolved to` in it), and otherwise `other`.'),
      `function whyNot(log) {
  if (log.includes("Timeout")) return "missing";
  return "other";
}`,
      { test: `const start = "locator.click: Timeout 1000ms exceeded.\\nCall log:\\n  - waiting for getByRole('button')\\n";
expect(whyNot(start), "missing");
expect(whyNot(start + "    - locator resolved to <button disabled>Add</button>\\n      - element is not enabled"), "disabled");
expect(whyNot(start + "    - locator resolved to <button>Add</button>\\n      - element is visible, enabled and stable\\n      - <div>…</div> intercepts pointer events"), "covered", "enabled is in there too");
expect(whyNot("locator.click: Error: strict mode violation: getByRole('button') resolved to 10 elements:"), "many");
expect(whyNot(start + "    - locator resolved to <div>Add</div>\\n      - element is not stable"), "other");` },
      [B('الترتيب ليس مهماً بين الثلاثة الأولى، لكن `missing` تأتي بعدها.', 'The order of the first three does not matter, but `missing` comes after them.'), B('‏`log.includes("…")` لكل واحدة.', '`log.includes("…")` for each of them.')],
      `function whyNot(log) {
  if (log.includes("intercepts pointer events")) return "covered";
  if (log.includes("not enabled")) return "disabled";
  if (log.includes("strict mode violation")) return "many";
  if (!log.includes("resolved to")) return "missing";
  return "other";
}`),
    G('html', B('لا يجد أي برنامج هذه الحقول باسمها، ولا قارئ الشاشة. أصلح الصفحة: ‏`getByLabel("Email")` و`getByLabel("Pieces")` تجدان الحقلين، و`getByRole("button", { name: "Send order" })` تجد الزر.', 'No program finds these fields by their name, and no screen reader does. Repair the page: `getByLabel("Email")` and `getByLabel("Pieces")` find the two fields, and `getByRole("button", { name: "Send order" })` finds the button.'),
      `<form>
  <div>Email</div> <input type="email">
  <div>Pieces</div> <input type="number">
  <div class="button">Send order</div>
</form>`,
      `const byLabel = name => $$('input').filter(input => [...input.labels].some(label => label.textContent.trim() === name));
expect(byLabel('Email').map(input => input.type), ['email'], 'fields with the label Email');
expect(byLabel('Pieces').map(input => input.type), ['number'], 'fields with the label Pieces');
expect($$('button, input[type=submit]').map(button => (button.textContent || button.value).trim()), ['Send order'], 'the buttons of the page');`,
      [B('ضع الاسم والحقل معاً داخل `<label>`.', 'Put the name and the field together into a `<label>`.'), B('‏`<div class="button">` ليست زراً. ‏`<button>` زر.', 'A `<div class="button">` is no button. A `<button>` is one.')],
      `<form>
  <label>Email <input type="email"></label>
  <label>Pieces <input type="number"></label>
  <button>Send order</button>
</form>`, { h: 150 }),
    G('js', B('ماذا يفعل Playwright حين تكتب `row` ثم `button`؟ اكتب `pressInRow(name)`: تجد الصف الذي **فيه خلية** نصها `name` بالضبط، وتضغط الزر فيه. إن لم يوجد صف أو وُجد أكثر من واحد فارمِ `Error` رسالته عدد الصفوف ثم ` rows: ` ثم الاسم، مثل `0 rows: Mocha`.', 'What does Playwright do when you write `row` and then `button`? Write `pressInRow(name)`: it finds the row **that has a cell** with exactly the text `name`, and clicks the button in it. If there is no such row, or more than one, throw an `Error` with the number of rows, then ` rows: `, then the name, such as `0 rows: Mocha`.'),
      `function pressInRow(name) {
  const row = [...document.querySelectorAll("tbody tr")].find(row => row.textContent.includes(name));
  row.querySelector("button").click();
}`,
      `const pressed = [];
document.addEventListener('click', event => pressed.push(event.target.closest('tr').cells[0].textContent));
pressInRow('Java');
expect(pressed, ['Java'], 'Java, and not Java Estate');
const said = name => { try { pressInRow(name); return 'no error'; } catch (error) { return error.message; } };
expect(said('Mocha'), '0 rows: Mocha');
expect(said('Decaf'), '2 rows: Decaf');
expect(pressed.length, 1, 'clicks in all');`,
      [B('صفّ الصفوف بـ`filter`: هل واحدة من `row.cells` نصها هو الاسم؟', 'Use `filter` on the rows: is one of the `row.cells` exactly the name?'), B('‏`[...row.cells].some(cell => cell.textContent.trim() === name)`، ثم افحص `length`.', '`[...row.cells].some(cell => cell.textContent.trim() === name)`, and then check the `length`.')],
      `function pressInRow(name) {
  const rows = [...document.querySelectorAll("tbody tr")].filter(row => [...row.cells].some(cell => cell.textContent.trim() === name));
  if (rows.length !== 1) throw new Error(\`\${rows.length} rows: \${name}\`);
  rows[0].querySelector("button").click();
}`, { html: `<table><tbody>
<tr><td>Java Estate</td><td>120</td><td><button>Add</button></td></tr>
<tr><td>Java</td><td>78</td><td><button>Add</button></td></tr>
<tr><td>Decaf</td><td>75</td><td><button>Add</button></td></tr>
<tr><td>Decaf</td><td>69</td><td><button>Add</button></td></tr>
</tbody></table>`, h: 170 })
  ],
  code: [
    C(B('قراءة أي جدول بأسماء أعمدته، والتأكد من العدد', 'Reading any table by the names of its columns, and making sure of the number'), `// table: a locator of the table. wanted: { "Price": "price", … }   total: how many rows the page says that there are
export async function readTable(table, wanted, total) {
  const [head, ...lines] = (await table.getByRole("row").allInnerTexts()).map(line => line.split("\\t").map(cell => cell.trim()));
  if (!head) throw new Error("the table has no rows at all");
  const places = Object.entries(wanted).map(([name, field]) => {
    if (!head.includes(name)) throw new Error(\`no column "\${name}" in: \${head.join(", ")}\`);
    return [field, head.indexOf(name)];
  });
  const rows = lines.map(cells => Object.fromEntries(places.map(([field, at]) => [field, cells[at] ?? ""])));
  if (total !== undefined && rows.length !== total) throw new Error(\`\${rows.length} rows, and the page says \${total}\`);
  return rows;
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('locator', 'وصف لعنصر يُبحث عنه كل مرة تستعمله', 'a description of an element, looked for each time you use it', 'The locator finds the new button after the page is drawn again.'),
    W('getByRole', 'تجد عنصراً بدوره واسمه الظاهر', 'finds an element by its role and the name that shows', 'getByRole finds the button named Sign in.'),
    W('getByLabel', 'تجد حقلاً باسمه المكتوب بجانبه', 'finds a field by the name next to it', 'getByLabel finds the field Password.'),
    W('auto-waiting', 'أن تنتظر الضغطة بنفسها حتى يجهز العنصر', 'a click that waits by itself until the element is ready', 'Thanks to auto-waiting there is no sleep before a click.'),
    W('strict mode', 'رفض العمل حين يطابق الوصف أكثر من عنصر', 'refusing to act when a description fits more than one element', 'Strict mode stopped us from ordering the wrong coffee.'),
    W('flaky', 'يعمل مرة ولا يعمل مرة، والكود لم يتغير', 'works one time and not the next, with the same code', 'The script was flaky because it read too early.')
  ],
  read: [
    R('Playwright: Locators', 'https://playwright.dev/docs/locators', 'اقرأ حتى Filtering Locators، ثم Strictness', 'Read up to Filtering Locators, and then Strictness'),
    R('Playwright: Auto-waiting', 'https://playwright.dev/docs/actionability', 'انظر إلى الجدول: أي فعل ينتظر ماذا', 'Look at the table: which action waits for what')
  ],
  challenge: B('اكتب `find.mjs "Java"`: يدخل، ويكتب الاسم في حقل البحث بـ`fill`، ثم يضغط `Enter`، وينتظر النتيجة **الجديدة** لا القديمة، ويطبع السعر والحالة للصنف الذي اسمه هذا بالضبط. إن لم يوجد، يطبع الأسماء القريبة ويخرج بـ1. جرّبه مع `look: 2`، ومع `slow: 2000`، ومع `fail: 1`.',
        'Write `find.mjs "Java"`: it signs in, writes the name into the search field with `fill`, then presses `Enter`, waits for the **new** result and not the old one, and prints the price and the state of the item with exactly this name. If there is none, it prints the names that are close, and ends with 1. Try it with `look: 2`, with `slow: 2000`, and with `fail: 1`.'),
  quiz: [
    Q(B('أي وصف يعيش أطول بعد تغيير التصميم؟', 'Which description lives longest after a change of the design?'), [
      '`getByRole("button", { name: "Sign in" })`',
      '`locator("form > button:nth-child(3)")`',
      '`locator(".btn.c3fa91b")`',
      '`locator("button").first()`'
    ], B('يصف ما يراه الإنسان. والبقية تصف المكان أو اسماً عشوائياً، وكلاهما يتغير.', 'It describes what a person sees. The others describe a place or a random name, and both of them change.')),
    Q(B('‏`getByRole("link", { name: "order" })` وجدت رابطين: `Orders` و`New order`. لماذا؟', '`getByRole("link", { name: "order" })` found two links: `Orders` and `New order`. Why?'), [
      B('الاسم جزء من النص، بلا فرق في حجم الحروف', 'a name is a part of the text, in any letters'),
      B('لأنهما في القائمة نفسها في أعلى الصفحة', 'because both are in the same menu at the top'),
      B('لأن Playwright يصحّح الأخطاء الإملائية', 'because Playwright corrects wrong spelling'),
      B('لأن `link` تشمل الأزرار أيضاً', 'because `link` includes buttons as well')
    ], B('لتطابق الاسم كله، بالحروف نفسها، أضف `exact: true`.', 'For the whole name, and only that: `exact: true`.')),
    Q(B('انتهت المهلة، وفي السجل: ‏`<div role="dialog"> intercepts pointer events`. ماذا تفعل؟', 'The time limit is over, and the log says: `<div role="dialog"> intercepts pointer events`. What do you do?'), [
      B('أغلق ما فوق الزر، ثم أضغط', 'I close what lies over the button, and then click'),
      B('أزيد المهلة إلى دقيقتين كاملتين', 'I raise the time limit to two whole minutes'),
      B('أضيف `{ force: true }` إلى الضغطة', 'I add `{ force: true }` to the click'),
      B('أعيد تشغيل البرنامج من أوله', 'I start the program from the beginning')
    ], B('الزر موجود وجاهز، لكن شيئاً فوقه. افعل ما يفعله الإنسان.', 'The button is there and ready, but something lies over it. Do what a person does.')),
    Q(B('ما الذي **لا** ينتظر ظهور العنصر؟', 'Which of these does **not** wait for the element to appear?'), [
      '`isVisible()`',
      '`click()`',
      '`fill()`',
      '`innerText()`'
    ], B('تجيب عن هذه اللحظة بـ`true` أو `false`. لذلك تأتي بعد الانتظار، لا مكانه.', 'It answers for this moment with `true` or `false`. So it comes after the wait, and not in its place.')),
    Q(B('قرأت ثلاث صفحات في الأسعار، وعندك 30 صفاً، والصفحة تقول 22. ما الذي حدث غالباً؟', 'You read three pages of prices and have 30 rows, and the page says 22. What has most likely happened?'), [
      B('قرأت قبل أن تصل الصفحة الجديدة', 'you read before the page changed'),
      B('المورّد أضاف ثمانية أصناف جديدة', 'the supplier added eight new items'),
      B('رأس الجدول حُسب مع الصفوف', 'the head was counted with the rows'),
      B('‏`allInnerTexts` تكرر الصفوف', '`allInnerTexts` repeats the rows')
    ], B('بعد الضغط يبقى الجدول القديم لحظة. انتظر العلامة الجديدة: ‏`11 to 20`.', 'After the click the old table stays for a moment. Wait for the new sign: `11 to 20`.')),
    Q(B('بعد البحث قد تظهر نتائج أو رسالة خطأ. ما أفضل انتظار؟', 'After a search, results may appear or an error message. What is the best way to wait?'), [
      B('أيهما يظهر أولاً، بـ`or`', 'for either of them, with `or`'),
      B('النتائج وحدها، بمهلة أطول', 'only for the results, for longer'),
      B('ثانيتان، ثم أنظر ما ظهر', 'two seconds, and then I look'),
      B('حتى تهدأ الشبكة تماماً', 'until the network is quiet')
    ], B('تستيقظ في الحالين فوراً، وتستطيع أن تقول ما الذي كتبه الموقع.', 'You wake up at once in both cases, and can say what the website wrote.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst text = "1,104.00 SAR";\nconsole.log(parseFloat(text), Number(text));\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst text = "1,104.00 SAR";\nconsole.log(parseFloat(text), Number(text));\n\n```'), ['1 NaN'], B('‏`parseFloat` تقف عند الفاصلة، و`Number` ترفض الكل. احذف الفاصلة والعملة أولاً.', '`parseFloat` stops at the comma, and `Number` refuses all of it. Remove the comma and the currency first.'), {}),
    T(B('اكتب الخيار الذي يجعل `getByText("Java")` لا تقبل `Java Estate` (مع قيمته).', 'Write the option, with its value, that stops `getByText("Java")` from taking `Java Estate`.'), ['exact: true', '{ exact: true }'], B('عندها يجب أن يكون النص كله هو `Java`، والحروف كما كتبتها.', 'Then the whole text has to be `Java`, with the letters as you wrote them.'), { sp: 0 }),
    O(B('رتّب قراءة جدول من عدة صفحات.', 'Put the reading of a table with several pages in order.'), [
      B('انتظر العلامة التي فيها رقم هذه الصفحة', 'wait for the sign with the number of this page'),
      B('خذ نصوص كل الصفوف مرة واحدة', 'take the texts of all rows at once'),
      B('اضغط `Next page` إن لم يكن معطلاً', 'click `Next page` if it is not turned off'),
      B('بعد آخر صفحة قارن العدد بما تقوله الصفحة', 'after the last page, compare the number with what the page says'),
      B('احفظ', 'save')
    ], B('الانتظار قبل القراءة في كل صفحة، والعدّ قبل الحفظ مرة واحدة.', 'Waiting comes before reading on each page, and counting comes once, before saving.'))
  ]
};
