// JavaScript week 23, day 3 — forms: filling and reading back, the confirm box that says no by itself, files in both directions, a page inside the page and a second tab, and an order that arrives once.
// Measured 2027-01-02 with Playwright 1.64.0 and its own Chromium; facts also checked in the release notes up to 1.66.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('املأ، وأرسل، ونزّل', 'Fill, send, download'),
  goal: B('تملأ نموذجاً وتقرؤه قبل إرساله، وتجيب عن صندوق التأكيد بوعي، وتنزّل الملفات وترفعها، وتدخل iframe وتبويباً جديداً، وترسل الطلب مرة واحدة حتى حين تضيع الإجابة.',
        'You fill in a form and read it before you send it, answer a confirm box knowingly, bring files down and up, go into an iframe and a new tab, and send an order once, even when the answer gets lost.'),
  learn: [
    L(B('املأ، ثم اقرأ ما كتبت', 'Fill it in, then read what you wrote'),
      B('النموذج في الموقع القديم هو مكان المال: رقم خاطئ فيه بن لا تريده. لكل نوع حقل فعله:\n\n| الحقل | الفعل |\n|---|---|\n| نص، أو رقم، أو تاريخ | ‏`getByLabel("Pieces").fill("12")` |\n| قائمة | ‏`getByLabel("Item").selectOption("Decaf")` |\n| مربع، أو دائرة اختيار | ‏`getByLabel("Leave at the gate").check()` أو `uncheck()` |\n| زر في لوحة المفاتيح | ‏`press("Enter")` |\n\n**‏`fill` تكتب النص كله دفعة واحدة، وتمسح القديم.** لا تحتاج أن تفرغ الحقل قبلها. وبعض الحقول تقترح عليك وأنت تكتب، وتريد حرفاً بعد حرف: لها `pressSequentially("Dec")`، ولا تستعملها لغير ذلك.\n\n**وتفاصيل وجدناها:**\n\n- حقل التاريخ يقبل `2027-01-05` فقط، مهما أظهر على الشاشة. ‏`fill("5/1/2027")` خطأ: ‏`Malformed value`.\n- ‏`fill("twelve")` في حقل رقم خطأ أيضاً. هذان خطآن جيدان: يأتيان فوراً.\n- لكن `selectOption("Guji")` **نجحت**، مع أن هذا الخيار معطّل في القائمة لأن الصنف نفد. الإنسان لا يستطيع ذلك. فافحص أنت.\n- وخيار غير موجود ينتظر المهلة كلها ثم يقول: ‏`did not find some options`.\n\n**ثم اقرأ النموذج قبل أن ترسله.** ‏`inputValue()` تعطيك ما في الحقل الآن، وليس ما أردت. موقع يقصّ الرقم، أو يعيد الحقل إلى 1 بعد تغيير الصنف، لا يخبرك. فقارن، وإن اختلف شيء فتوقف.\n\n**والحقول التي لا يرضى عنها المتصفح:** ‏`:invalid` تجدها، و`validationMessage` تقول السبب. من دونها تضغط «أرسل» ولا يحدث شيء، ولا يأتي خطأ: المتصفح أظهر فقاعة صغيرة لا يراها برنامجك.',
        'The form on the old website is where the money is: a wrong number in it is coffee that you do not want. Each kind of field has its action:\n\n| The field | The action |\n|---|---|\n| text, a number, a date | `getByLabel("Pieces").fill("12")` |\n| a list | `getByLabel("Item").selectOption("Decaf")` |\n| a checkbox, or a round button | `getByLabel("Leave at the gate").check()`, or `uncheck()` |\n| a key of the keyboard | `press("Enter")` |\n\n**`fill` writes the whole text at once, and wipes the old one.** You need not empty the field first. And some fields make suggestions while you type, and want one letter after the other: for them there is `pressSequentially("Dec")`, and do not use it for anything else.\n\n**And some details that we found:**\n\n- A date field takes only `2027-01-05`, whatever it shows on the screen. `fill("5/1/2027")` is an error: `Malformed value`.\n- `fill("twelve")` in a number field is an error too. These two are good errors: they come at once.\n- But `selectOption("Guji")` **succeeded**, although this choice is turned off in the list, because the item is sold out. A person cannot do that. So check it yourself.\n- And a choice that is not there waits for the whole time limit, and then says: `did not find some options`.\n\n**Then read the form before you send it.** `inputValue()` gives you what is in the field now, and not what you wanted. A website that cuts the number, or sets the field back to 1 when the item changes, does not tell you. So compare, and stop if anything is different.\n\n**And the fields that the browser is not happy with:** `:invalid` finds them, and `validationMessage` says why. Without it you click “send” and nothing happens, and no error comes: the browser showed a small bubble that your program does not see.'),
      `import { visit } from "./open.mjs";

const order = { "Item": "Decaf", "Pieces": "12", "Delivery day": "2027-01-05", "Your reference": "MK-PO-31" };
await visit({}, async ({ page, url }) => {
  await page.goto(url + "/order");
  const unhappy = () => page.locator("input:invalid, select:invalid").evaluateAll(fields => fields.map(field => \`\${field.name}: \${field.validationMessage}\`));
  console.log("empty:", await unhappy());

  const off = await page.getByRole("option", { name: order.Item, exact: true }).isDisabled();
  if (off) throw new Error(order.Item + " is sold out");
  await page.getByLabel("Item").selectOption(order.Item);
  for (const name of ["Pieces", "Delivery day", "Your reference"]) await page.getByLabel(name).fill(order[name]);
  await page.getByLabel("Leave at the gate").check();
  console.log("filled:", await unhappy());

  for (const [name, wanted] of Object.entries(order)) {
    const shown = await page.getByLabel(name).inputValue();
    console.log(shown === wanted ? "same     " : "DIFFERENT", name, "=", shown);
  }
  console.log("a wrong date:", (await page.getByLabel("Delivery day").fill("5/1/2027").catch(error => error.message)).split("\\n")[0]);
});
// empty: [
//   'item: Please select an item in the list.',
//   'pieces: Please fill out this field.',
//   'day: Please fill out this field.'
// ]
// filled: []
// same      Item = Decaf
// same      Pieces = 12
// same      Delivery day = 2027-01-05
// same      Your reference = MK-PO-31
// a wrong date: locator.fill: Error: Malformed value`,
      B('الموقع يعيد العدد إلى 1 حين تغيّر الصنف. ملأت العدد أولاً ثم الصنف، فوصل كيس واحد من كل شيء.', 'The website sets the number back to 1 when you change the item. You filled in the number first and then the item, and one bag of each arrived.'), { show: 1, lang: 'js' }),
    L(B('«هل أنت متأكد؟»', '“Are you sure?”'),
      B('تضغط `Send order`، فيظهر صندوق المتصفح: «Send 12 x Decaf?»، ومعه «موافق» و«إلغاء». هذا **dialog**: ‏`alert` و`confirm` و`prompt`.\n\n**وPlaywright يجيب عنك إن لم تقل شيئاً: «إلغاء».** لا خطأ، ولا سطر في السجل. الضغطة نجحت، والطلب لم يُرسل. هذا أكثر ما يضيّع ساعات الناس في هذه المكتبة.\n\n**فقل له قبل الضغطة:**\n\n```js\npage.once("dialog", dialog => dialog.accept());\nawait page.getByRole("button", { name: "Send order" }).click();\n```\n\n‏`once` لمرة واحدة. ‏`page.on` تقبل **كل** صندوق إلى آخر الليل، ومنها «هل تحذف الحساب؟».\n\n**والأفضل أن تقرأه.** الموقع يقول لك ماذا فهم. فقارن قبل أن توافق:\n\n```js\npage.once("dialog", dialog => dialog.message() === "Send 12 x Decaf?" ? dialog.accept() : dialog.dismiss());\n```\n\n**وثلاثة أفخاخ:**\n\n- دالة تسمع ولا تجيب: ‏`page.on("dialog", d => console.log(d.message()))`. الصفحة تقف، والضغطة تنتظر إلى الأبد. من يسمع **يجب** أن يجيب.\n- صندوق مرسوم بـHTML داخل الصفحة ليس dialog. دوره `dialog`، لكنه عناصر عادية: اضغط زره (كشريط الكعكات).\n- نافذة الطباعة ونافذة اختيار الملف ليستا منه أيضاً.\n\n**ثم تأكد أن شيئاً حدث.** لا تقل «ضغطت»، بل «رأيت رقم الطلب». الرقم وحده دليل.',
        'You click `Send order`, and the box of the browser comes up: “Send 12 x Decaf?”, with “OK” and “Cancel”. That is a **dialog**: `alert`, `confirm` and `prompt`.\n\n**And if you say nothing, Playwright answers for you: “Cancel”.** No error, and no line in the log. The click succeeded, and the order was not sent. Nothing in this library costs people more hours.\n\n**So tell it before the click:**\n\n```js\npage.once("dialog", dialog => dialog.accept());\nawait page.getByRole("button", { name: "Send order" }).click();\n```\n\n`once` is for one time. `page.on` says yes to **every** box until the end of the night, and one of them is “Delete the account?”.\n\n**And it is better to read it.** The website tells you what it understood. So compare before you agree:\n\n```js\npage.once("dialog", dialog => dialog.message() === "Send 12 x Decaf?" ? dialog.accept() : dialog.dismiss());\n```\n\n**And three traps:**\n\n- A function that listens and does not answer: `page.on("dialog", d => console.log(d.message()))`. The page stands still, and the click waits for ever. Whoever listens **has to** answer.\n- A box that is drawn with HTML inside the page is no dialog of this kind. Its role is `dialog`, but it is made of ordinary elements: click its button (as with the cookie banner).\n- The window for printing and the one for choosing a file do not belong to them either.\n\n**Then make sure that something has happened.** Do not say “I clicked”, but “I saw the number of the order”. Only the number is proof.'),
      `import { visit } from "./open.mjs";

await visit({}, async ({ page, url, portal }) => {
  const fill = async (item, pieces) => {
    await page.goto(url + "/order");
    await page.getByLabel("Item").selectOption(item);
    await page.getByLabel("Pieces").fill(String(pieces));
    await page.getByLabel("Delivery day").fill("2027-01-05");
  };
  const send = page.getByRole("button", { name: "Send order" });

  await fill("Decaf", 12);
  await send.click();
  console.log("no answer given:", portal.orders.length, "orders, and we are still at", new URL(page.url()).pathname);

  const agree = wanted => page.once("dialog", async dialog => {
    const same = dialog.message() === wanted;
    console.log(\`it asks "\${dialog.message()}"\`, same ? "- yes" : "- no, we wanted something else");
    await (same ? dialog.accept() : dialog.dismiss());
  });
  agree("Send 21 x Decaf?"); await send.click();
  agree("Send 12 x Decaf?"); await send.click();
  console.log(await page.getByRole("status").innerText());
  console.log("orders:", portal.orders.length);
});
// no answer given: 0 orders, and we are still at /order
// it asks "Send 12 x Decaf?" - no, we wanted something else
// it asks "Send 12 x Decaf?" - yes
// We received your order: 12 x Decaf, for 2027-01-05.
// orders: 1`,
      B('ثلاثة أسابيع والسجل يقول «أُرسل الطلب». لم يصل طلب واحد: الصندوق كان يُلغى، والكود يكتب «أُرسل» بعد الضغطة.', 'For three weeks the log said “order sent”. Not one had arrived: the box was cancelled, and the code wrote “sent” after the click.'), { show: 1, lang: 'js' }),
    L(B('ملف ينزل وملف يصعد', 'A file comes down, a file goes up'),
      B('**النزول.** الضغطة تبدأ التنزيل، والتنزيل حدث يأتي بعدها. فابدأ بانتظاره **قبل** الضغطة، وبلا `await`:\n\n```js\nconst coming = page.waitForEvent("download");\nawait button.click();\nconst download = await coming;\nawait download.saveAs("invoices/" + download.suggestedFilename());\n```\n\nإن كتبت `await page.waitForEvent(…)` قبل الضغطة، وقف الكود ينتظر ضغطة لن تأتي. وإن كتبتها بعد الضغطة فقد يكون التنزيل سبقك. **هذا النمط نفسه لكل حدث تسببه ضغطة:** ابدأ الانتظار، اضغط، ثم `await`.\n\n**وانتبه لثلاثة:**\n\n1. **الملف يُحذف** حين يُغلق السياق. ‏`saveAs` قبل الإغلاق.\n2. **الاسم من الموقع.** ‏`suggestedFilename()` قد يكون `download.csv` كل يوم، فيكتب اليوم فوق أمس. اصنع الاسم أنت: رقم الفاتورة، والتاريخ.\n3. **افتح الملف وانظر.** موقع انتهت فيه جلستك يعطيك أحياناً صفحة الدخول باسم `INV-880.csv`. فاقرأ أول سطر: هل هو رأس الأعمدة الذي تعرفه؟\n\n**والصعود.** لا تضغط زر «اختر ملفاً»، فنافذته ليست من الصفحة. أعطِ الحقل الملف:\n\n```js\nawait page.getByLabel("Purchase order").setInputFiles("orders/po-31.pdf");\n```\n\nأو بلا ملف على القرص: ‏`{ name, mimeType, buffer }`. مفيد حين يصنع برنامجك الملف في الذاكرة.\n\n**ولا تنزّل ما عندك.** احفظ أرقام الفواتير التي نزلت، واسأل عن الجديدة فقط. عشر فواتير كل ليلة من أجل واحدة جديدة إزعاج بلا فائدة.',
        '**Down.** The click starts the download, and the download is an event that comes after it. So begin to wait for it **before** the click, and without an `await`:\n\n```js\nconst coming = page.waitForEvent("download");\nawait button.click();\nconst download = await coming;\nawait download.saveAs("invoices/" + download.suggestedFilename());\n```\n\nIf you write `await page.waitForEvent(…)` before the click, the code stands there waiting for a click that never comes. And if you write it after the click, the download may have been faster than you. **It is the same pattern for each event that a click causes:** begin to wait, click, and then `await`.\n\n**And mind three things:**\n\n1. **The file is deleted** when the context is closed. So `saveAs` comes before closing.\n2. **The name comes from the website.** `suggestedFilename()` may be `download.csv` every day, and today is written over yesterday. Make the name yourself: the number of the invoice, and the date.\n3. **Open the file and look.** A website where your session has ended sometimes gives you the page for signing in, with the name `INV-880.csv`. So read the first line: is it the head with the columns that you know?\n\n**And up.** Do not click the button “choose a file”, because its window does not belong to the page. Give the file to the field:\n\n```js\nawait page.getByLabel("Purchase order").setInputFiles("orders/po-31.pdf");\n```\n\nOr without a file on the disk: `{ name, mimeType, buffer }`. That helps when your program makes the file in memory.\n\n**And do not download what you have.** Keep the numbers of the invoices that came down, and ask only for new ones. Ten invoices each night for the sake of one new one disturbs them for nothing.'),
      `import { mkdir, readdir, readFile } from "node:fs/promises";
import { visit } from "./open.mjs";

await mkdir("invoices", { recursive: true });
await visit({}, async ({ page, url }) => {
  await page.goto(url + "/invoices");
  const numbers = (await page.getByRole("row").allInnerTexts()).slice(1).map(line => line.split("\\t")[0]);
  const have = ["INV-861", "INV-874"];                                  // from last week
  console.log("on the website:", numbers.join(", "));

  for (const number of numbers.filter(one => !have.includes(one))) {
    const coming = page.waitForEvent("download");                       // no await here
    await page.getByRole("row", { name: number }).getByRole("button", { name: "Download CSV" }).click();
    const file = await coming, path = \`invoices/\${number}.csv\`;
    await file.saveAs(path);
    const [head, ...lines] = (await readFile(path, "utf8")).trim().split("\\n");
    if (head !== "item,pieces,price") throw new Error(\`\${number} is not an invoice: \${head.slice(0, 40)}\`);
    console.log(number, "is here:", lines.length, "lines,", lines[0]);
  }
  await page.goto(url + "/order");
  const field = page.getByLabel("Purchase order");
  await field.setInputFiles({ name: "po-31.csv", mimeType: "text/csv", buffer: Buffer.from("item,pieces\\nDecaf,12\\n") });
  console.log("ready to go up:", await field.evaluate(one => [...one.files].map(file => \`\${file.name}, \${file.size} bytes\`)));
});
console.log("after closing:", await readdir("invoices"));
// on the website: INV-880, INV-874, INV-861
// INV-880 is here: 2 lines, House blend,20,68
// ready to go up: [ 'po-31.csv, 21 bytes' ]
// after closing: [ 'INV-880.csv' ]`,
      B('نزلت الفواتير كل ليلة شهراً. يوم الضريبة فتحها المحاسب: تسع وعشرون منها صفحة الدخول، باسم ينتهي بـ`.csv`.', 'The invoices came down each night for a month. On the day of the taxes the accountant opened them: 29 of them were the page for signing in, with a name that ends in `.csv`.'), { show: 1, lang: 'js' }),
    L(B('صفحة داخل صفحة، وتبويب جديد', 'A page inside a page, and a new tab'),
      B('وصفك صحيح، والزر أمام عينك، وPlaywright يقول: لم أجده. سببان لا يراهما الإنسان:\n\n**1. ‏iframe.** صفحة كاملة داخل مستطيل في الصفحة: خرائط، ودفع، ومواعيد توصيل. لها HTML خاص بها، ولا يدخلها `page.getByLabel(…)`. ادخلها أولاً:\n\n```js\nconst times = page.frameLocator(\'iframe[title="Delivery times"]\');\nawait times.getByLabel("Morning").check();\n```\n\nكيف تعرف؟ في أدوات المتصفح: هل فوق العنصر `<iframe>`؟ ومن 1.63 تبحث `page.frameLocator()` بلا محدِّد في كل الإطارات.\n\n**2. تبويب جديد.** رابط فيه `target="_blank"` يفتح صفحة ثانية. وصفحتك الأولى ما زالت مكانها، وأنت تبحث فيها. انتظر الجديدة بالنمط نفسه:\n\n```js\nconst coming = page.waitForEvent("popup");\nawait page.getByRole("link", { name: "Terms" }).click();\nconst terms = await coming;\n```\n\n‏`terms` صفحة كاملة: ‏`terms.getByRole(…)`. وأغلقها حين تنتهي: ‏`terms.close()`.\n\n**والقاعدة:** حين لا يجد شيئاً وأنت متأكد من الاسم، اسأل أولاً «**أين أنا؟**»: ‏`page.url()`، و`context.pages().length`، و`page.frames().length`. ثلاثة أسطر توفر نصف ساعة.\n\n**وما لا تقربه:** إطار الدفع من بنك. رقم البطاقة لا يكتبه برنامج، بل إنسان.',
        'Your description is right, the button is in front of your eyes, and Playwright says: not found. There are two reasons that a person does not see:\n\n**1. An iframe.** A whole page inside a rectangle in the page: maps, payment, delivery times. It has its own HTML, and `page.getByLabel(…)` does not go in there. Go in first:\n\n```js\nconst times = page.frameLocator(\'iframe[title="Delivery times"]\');\nawait times.getByLabel("Morning").check();\n```\n\nHow do you know? In the tools of the browser: is there an `<iframe>` above the element? And from 1.63 on, `page.frameLocator()` without a selector looks in all frames.\n\n**2. A new tab.** A link with `target="_blank"` opens a second page. Your first page is still where it was, and you are looking in it. Wait for the new one with the same pattern:\n\n```js\nconst coming = page.waitForEvent("popup");\nawait page.getByRole("link", { name: "Terms" }).click();\nconst terms = await coming;\n```\n\n`terms` is a whole page: `terms.getByRole(…)`. And close it when you are done: `terms.close()`.\n\n**And the rule:** when it finds nothing and you are sure of the name, first ask “**where am I?**”: `page.url()`, `context.pages().length`, and `page.frames().length`. Three lines that save half an hour.\n\n**And what you stay away from:** the payment frame of a bank. The number of a card is written by a person, and not by a program.'),
      `import { visit } from "./open.mjs";

await visit({}, async ({ page, context, url }) => {
  await page.goto(url + "/order");
  const outside = await page.getByLabel("Morning").check({ timeout: 700 }).catch(() => "not found");
  console.log("from outside:", outside, "- frames here:", page.frames().length);

  const times = page.frameLocator('iframe[title="Delivery times"]');
  await times.getByLabel("Morning").check();
  console.log("from inside: ", await times.getByLabel("Morning").isChecked());

  const coming = page.waitForEvent("popup");
  await page.getByRole("link", { name: "Terms" }).click();
  const terms = await coming;
  console.log("we are at", new URL(page.url()).pathname, "and the new tab at", new URL(terms.url()).pathname, "- tabs:", context.pages().length);
  const rule = await terms.getByText("Programs may visit").innerText();
  console.log(rule.match(/between \\d\\d:\\d\\d and \\d\\d:\\d\\d/)[0]);
  await terms.close();
  console.log("tabs:", context.pages().length);
});
// from outside: not found - frames here: 2
// from inside:  true
// we are at /order and the new tab at /terms - tabs: 2
// between 01:00 and 05:00
// tabs: 1`,
      B('قضيت ساعة تغيّر الوصف: بالاسم، ثم بالنص، ثم بـCSS. كلها صحيحة، والحقل في iframe.', 'You spent an hour changing the description: by the name, then by the text, then with CSS. All of them were right, and the field was in an iframe.'), { show: 1, lang: 'js' }),
    L(B('هل وصل الطلب أم لا؟', 'Did the order arrive, or not?'),
      B('ضغطت `Send order`، فظهر: «Something went wrong». هل وصل الطلب؟ **لا أحد يعرف من هذه الصفحة.** ربما كُتب الطلب، ثم تعطل الجواب وحده. من يعيد فوراً يطلب مرتين. ومن لا يعيد قد لا يصله بن.\n\nفي الأسبوع 14 حللتها بـ`Idempotency-Key`. هنا لا توجد headers، بل نموذج. لكن فيه حقل: ‏**Your reference**. هذا مفتاحك.\n\n1. **اصنع مرجعاً قبل أي شيء،** واكتبه عندك: ‏`MK-PO-31`. الطلب نفسه يأخذ المرجع نفسه دائماً.\n2. **ابحث قبل أن ترسل:** صفحة `Orders` فيها عمود `Reference`. المرجع هناك؟ إذن وصل من قبل، ولا ترسل.\n3. **أرسل مرة.**\n4. **إن لم تر رقم الطلب، فابحث من جديد.** لا تضغط الزر ثانية. وجدته؟ تمّ. لم تجده؟ الآن يجوز أن تعيد.\n\n**ولا تثق بأن ضغطة واحدة هي طلب واحد.** قطعنا الاتصال بعد أن كتب الخادم الطلب وقبل أن يجيب. ضغطة واحدة، وPlaywright رأى طلباً واحداً، **والخادم استلم طلبين**: أعاد Chromium الإرسال من نفسه. ثلاث مرات من ثلاث. لذلك فالبحث بعد الإرسال ليس زيادة.\n\n**والمبلغ الكبير يحتاج إنساناً.** برنامج يجهز الطلب، ويصوّر الصفحة، ويرسل الصورة إلى هدى، ثم ينتظر «نعم»: هذا ليس نقصاً في الأتمتة، بل أحسن ما فيها.\n\n**وما لا مرجع له؟** موقع بلا حقل مرجع وبلا قائمة طلبات لا يصلح لبرنامج يرسل وحده. اجعله يملأ، ودع الضغطة الأخيرة لإنسان.',
        'You clicked `Send order`, and the page says: “Something went wrong”. Did the order arrive? **Nobody knows from this page.** Perhaps the order was written down, and only the answer broke. Whoever sends again at once orders twice. And whoever does not may get no coffee.\n\nIn week 14 you solved this with an `Idempotency-Key`. Here there are no headers, but a form. Yet there is a field in it: **Your reference**. That is your key.\n\n1. **Make a reference before anything else,** and write it down on your side: `MK-PO-31`. The same order always gets the same reference.\n2. **Look before you send:** the page `Orders` has a column `Reference`. The reference is there? Then it arrived before, and you do not send.\n3. **Send once.**\n4. **If you see no order number, look again.** Do not click the button a second time. You found it? Done. You did not? Now you may send again.\n\n**And do not trust that one click is one order.** We cut the connection after the server had written down the order, and before it answered. One click, and Playwright saw one request, **and the server received two**: Chromium sent it again by itself. Three times out of three. So looking after you have sent is not too much.\n\n**And a large amount needs a person.** A program that prepares the order, takes a picture of the page, sends the picture to Huda, and then waits for a “yes”: that is nothing missing in the automation, but the best part of it.\n\n**And what has no reference?** A website without a field for one, and without a list of orders, is not fit for a program that sends by itself. Let it fill in the form, and leave the last click to a person.'),
      `import { visit } from "./open.mjs";

await visit({ lose: 1 }, async ({ page, url, portal }) => {
  const find = async reference => {
    await page.goto(url + "/orders");
    const row = page.getByRole("row").filter({ has: page.getByRole("cell", { name: reference, exact: true }) });
    const found = await row.count();                                   // this page comes complete: nothing to wait for
    if (found > 1) throw new Error(\`\${reference} is there \${found} times: call them\`);
    return found ? (await row.getByRole("cell").first().innerText()) : null;
  };
  const send = async order => {
    await page.goto(url + "/order");
    await page.getByLabel("Item").selectOption(order.item);
    await page.getByLabel("Pieces").fill(String(order.pieces));
    await page.getByLabel("Delivery day").fill(order.day);
    await page.getByLabel("Your reference").fill(order.reference);
    page.once("dialog", dialog => dialog.accept());
    await page.getByRole("button", { name: "Send order" }).click();
    return page.getByRole("heading", { level: 1 }).innerText();
  };
  const orderOnce = async order => {
    const before = await find(order.reference);
    if (before) return \`\${before}, it was there already\`;
    console.log("the page says:", await send(order));
    return await find(order.reference) ?? "not there: now it may be sent again";
  };
  const order = { item: "Decaf", pieces: 12, day: "2027-01-05", reference: "MK-PO-31" };
  console.log(await orderOnce(order));
  console.log(await orderOnce(order));
  console.log("orders at the supplier:", portal.orders.length);
});
// the page says: Something went wrong
// T-501
// T-501, it was there already
// orders at the supplier: 1`,
      B('«فشل، فأعد المحاولة ثلاث مرات» حول الدالة كلها. في ليلة واحدة بطيئة وصلت أربعة طلبات متساوية، بأربعة أضعاف الثمن.', '“It failed, so try three times more”, around the whole function. On one slow night four equal orders arrived, at four times the price.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('املأ نموذج الطلب وأرسله بيدك في المتصفح، ثم بالبرنامج ومعه `SHOW=1`.', 'Fill in the order form and send it by hand in the browser, and then with the program and `SHOW=1`.', 'كم حقلاً لمست يدك؟ وهل يظهر الصندوق في المرتين؟', 'How many fields did your hand touch? And does the box appear both times?'),
    P('اطلب 500 كيس من Decaf.', 'Order 500 bags of Decaf.', 'ماذا يقول الموقع بعد الإرسال؟ وكيف يعرف برنامجك أن هذا رفض، لا قبول؟', 'What does the website say after sending? And how does your program know that this is a no, and not a yes?'),
    P('اكتب `page.on("dialog", d => console.log(d.message()))` بلا جواب، ثم اضغط.', 'Write `page.on("dialog", d => console.log(d.message()))` without an answer, and then click.', 'متى انتهى البرنامج؟ وماذا قال الخطأ؟', 'When did the program end? And what did the error say?'),
    P('احذف `saveAs` من مثال الفاتورة، واطبع `await file.path()`، ثم ابحث عن الملف بعد الإغلاق.', 'Remove `saveAs` from the example with the invoice, print `await file.path()`, and look for the file after closing.', 'هل ما زال هناك؟', 'Is it still there?'),
    P('ضع `await` أمام `page.waitForEvent("download")` في السطر الأول.', 'Put an `await` before `page.waitForEvent("download")` in the first line.', 'أين وقف البرنامج؟ ولماذا لم تحدث الضغطة أبداً؟', 'Where did the program stop? And why did the click never happen?'),
    P('شغّل مثال الطلب مرتين بـ`lose: 2` ومرجعين مختلفين.', 'Run the example with the order with `lose: 2` and two different references.', 'كم طلباً عند المورّد؟ وكم مرة ضغط البرنامج الزر؟', 'How many orders does the supplier have? And how often did the program click the button?')
  ],
  drills: [
    D(B('اكتب `differences(wanted, shown)`: كائنان من اسم الحقل إلى قيمته. ما في `shown` نصوص دائماً، وما في `wanted` قد يكون رقماً. أعد قائمة بسطر لكل حقل مختلف بترتيب `wanted`: ‏`Pieces: wanted 12, shows 1`. وحقل غير موجود في `shown` يكتب `shows nothing`.', 'Write `differences(wanted, shown)`: two objects from the name of a field to its value. What is in `shown` is always a text, and what is in `wanted` may be a number. Return a list with one line for each field that is different, in the order of `wanted`: `Pieces: wanted 12, shows 1`. And a field that is not in `shown` says `shows nothing`.'),
      `function differences(wanted, shown) {
  return Object.keys(wanted).filter(name => wanted[name] !== shown[name]);
}`,
      { test: `expect(differences({ Item: "Decaf", Pieces: 12 }, { Item: "Decaf", Pieces: "12" }), [], "12 and \\"12\\" are the same here");
expect(differences({ Item: "Decaf", Pieces: 12 }, { Pieces: "1", Item: "Java" }), ["Item: wanted Decaf, shows Java", "Pieces: wanted 12, shows 1"]);
expect(differences({ Day: "2027-01-05", Gate: "yes" }, { Day: "" }), ["Day: wanted 2027-01-05, shows ", "Gate: wanted yes, shows nothing"], "empty is not missing");
expect(differences({}, { Pieces: "1" }), []);` },
      [B('حوّل المطلوب إلى نص قبل المقارنة: ‏`String(value)`.', 'Turn what is wanted into a text before you compare: `String(value)`.'), B('‏`shown[name] ?? "nothing"` تبقي النص الفارغ كما هو.', '`shown[name] ?? "nothing"` leaves an empty text as it is.')],
      `function differences(wanted, shown) {
  return Object.entries(wanted)
    .filter(([name, value]) => String(value) !== shown[name])
    .map(([name, value]) => \`\${name}: wanted \${value}, shows \${shown[name] ?? "nothing"}\`);
}`),
    D(B('اكتب `answer(message, order)`: الصندوق يسأل `Send 12 x Decaf?`. أعد `"accept"` فقط إن كان العدد والصنف فيه هما `order.pieces` و`order.item` بالضبط، وإلا `"dismiss"`. المسافات الزائدة لا تضر.', 'Write `answer(message, order)`: the box asks `Send 12 x Decaf?`. Return `"accept"` only if the number and the item in it are exactly `order.pieces` and `order.item`, and otherwise `"dismiss"`. Additional spaces do no harm.'),
      `function answer(message, order) {
  return message.includes(order.pieces) && message.includes(order.item) ? "accept" : "dismiss";
}`,
      { test: `const order = { item: "Java", pieces: 12 };
expect(answer("Send 12 x Java?", order), "accept");
expect(answer(" Send  12 x  Java? ", order), "accept", "spaces");
expect(answer("Send 112 x Java?", order), "dismiss", "112 has a 12 in it");
expect(answer("Send 12 x Java Estate?", order), "dismiss", "another coffee");
expect(answer("Delete 12 x Java?", order), "dismiss", "another question");
expect(answer("Send 12 x Java? This cannot be undone. Also pay 400 SAR?", order), "dismiss", "more than we asked for");` },
      [B('‏`includes` تقبل الكثير. ابن النص الذي تتوقعه كاملاً وقارن.', '`includes` takes too much. Build the whole text that you expect, and compare.'), B('‏`message.replace(/\\s+/g, " ").trim() === …`.', '`message.replace(/\\s+/g, " ").trim() === …`.')],
      `function answer(message, order) {
  const text = message.replace(/\\s+/g, " ").trim();
  return text === \`Send \${order.pieces} x \${order.item}?\` ? "accept" : "dismiss";
}`),
    D(B('اكتب `readInvoice(text)` لما نزل: أول سطر يجب أن يكون `item,pieces,price`. أعد `{ lines, total }`: عدد الأسطر، ومجموع `pieces * price` مقرباً إلى هللتين. إن لم يكن الأول كذلك فارمِ `Error`: إن بدأ النص بـ`<` فرسالته `a web page, not an invoice`، وإلا `not an invoice: ` ثم أول سطر. وفاتورة بلا أسطر ترمي `an empty invoice`. والأسطر قد تنتهي بـ`\\r\\n`.', 'Write `readInvoice(text)` for what came down: the first line has to be `item,pieces,price`. Return `{ lines, total }`: the number of lines, and the sum of `pieces * price`, rounded to two places. If the first line is something else, throw an `Error`: if the text begins with `<`, it says `a web page, not an invoice`, and otherwise `not an invoice: ` and then the first line. An invoice without lines throws `an empty invoice`. And lines may end with `\\r\\n`.'),
      `function readInvoice(text) {
  const lines = text.split("\\n").slice(1);
  return { lines: lines.length, total: 0 };
}`,
      { test: `expect(readInvoice("item,pieces,price\\nHouse blend,20,68\\nDecaf,6,75\\n"), { lines: 2, total: 1810 });
expect(readInvoice("item,pieces,price\\r\\nFilter paper,3,9.25\\r\\nDrip bags,1,0.1\\r\\n"), { lines: 2, total: 27.85 }, "Windows lines, and rounding");
const said = text => { try { return readInvoice(text); } catch (error) { return error.message; } };
expect(said("<!doctype html><title>Sign in</title>"), "a web page, not an invoice");
expect(said("  <html>"), "a web page, not an invoice", "spaces before it");
expect(said("busy, try later\\n"), "not an invoice: busy, try later");
expect(said("item,pieces,price\\n"), "an empty invoice");
expect(said(""), "not an invoice: ");` },
      [B('ابدأ بـ`text.trim().split(/\\r?\\n/)`.', 'Begin with `text.trim().split(/\\r?\\n/)`.'), B('التقريب: ‏`Math.round(sum * 100) / 100`.', 'Rounding: `Math.round(sum * 100) / 100`.')],
      `function readInvoice(text) {
  const [head, ...lines] = text.trim().split(/\\r?\\n/);
  if (head.startsWith("<")) throw new Error("a web page, not an invoice");
  if (head !== "item,pieces,price") throw new Error("not an invoice: " + head);
  if (!lines.length) throw new Error("an empty invoice");
  const sum = lines.reduce((total, line) => {
    const [, pieces, price] = line.split(",");
    return total + pieces * price;
  }, 0);
  return { lines: lines.length, total: Math.round(sum * 100) / 100 };
}`),
    D(B('اكتب `sendOnce(order, { find, send })`. ‏`await find(reference)` تعيد رقم الطلب أو `null`، و`await send(order)` ترسل وقد ترمي خطأ. 1. موجود من قبل؟ أعد `{ id, sent: false }` بلا إرسال. 2. أرسل مرة واحدة. 3. نجح أو فشل، ابحث من جديد: وجدته؟ أعد `{ id, sent: true }`. 4. لم تجده: ارمِ خطأ `send` إن كان، وإلا `Error` رسالته `sent, but not in the list: ` ثم المرجع.', 'Write `sendOnce(order, { find, send })`. `await find(reference)` returns the number of the order or `null`, and `await send(order)` sends, and may throw an error. 1. It is there already? Return `{ id, sent: false }` without sending. 2. Send once. 3. Whether that succeeded or failed, look again: you found it? Return `{ id, sent: true }`. 4. You did not: throw the error of `send` if there was one, and otherwise an `Error` with the message `sent, but not in the list: ` and the reference.'),
      `async function sendOnce(order, { find, send }) {
  try { return { id: await send(order), sent: true }; }
  catch { return { id: await send(order), sent: true }; }
}`,
      { test: `const shop = ({ arrives, breaks, before = [] }) => {
  const list = [...before]; let clicks = 0;
  return { list, clicks: () => clicks, find: async reference => { const at = list.indexOf(reference); return at < 0 ? null : "T-" + (501 + at); },
    send: async order => { clicks++; if (arrives) list.push(order.reference); if (breaks) throw new Error("502"); } };
};
const order = { reference: "MK-PO-31" };
let s = shop({ arrives: true });
expect([await sendOnce(order, s), s.clicks()], [{ id: "T-501", sent: true }, 1], "a good day");
s = shop({ arrives: true, before: ["MK-PO-30", "MK-PO-31"] });
expect([await sendOnce(order, s), s.clicks()], [{ id: "T-502", sent: false }, 0], "it was there already");
s = shop({ arrives: true, breaks: true });
expect([await sendOnce(order, s), s.clicks()], [{ id: "T-501", sent: true }, 1], "only the answer was lost");
const said = async shop => { try { return await sendOnce(order, shop); } catch (error) { return error.message; } };
s = shop({ arrives: false, breaks: true });
expect([await said(s), s.clicks()], ["502", 1], "it did not arrive: say so, and do not send again");
s = shop({ arrives: false });
expect([await said(s), s.clicks()], ["sent, but not in the list: MK-PO-31", 1]);` },
      [B('احفظ الخطأ في متغير: ‏`catch (error) { problem = error; }`، ثم أكمل.', 'Keep the error in a variable: `catch (error) { problem = error; }`, and then go on.'), B('‏`if (id) return …; throw problem ?? new Error(…)`.', '`if (id) return …; throw problem ?? new Error(…)`.')],
      `async function sendOnce(order, { find, send }) {
  const before = await find(order.reference);
  if (before) return { id: before, sent: false };
  let problem;
  try { await send(order); } catch (error) { problem = error; }
  const id = await find(order.reference);
  if (id) return { id, sent: true };
  throw problem ?? new Error("sent, but not in the list: " + order.reference);
}`),
    G('js', B('ماذا تفعل `fill` من الداخل؟ اكتب `fill(field, value)`: تكتب القيمة في الحقل، ثم تخبر الصفحة بحدثين يصعدان (`bubbles: true`): ‏`input` ثم `change`. وحقل معطّل (`disabled`) أو للقراءة فقط (`readOnly`) ترمي له `Error` رسالته `not editable: ` ثم `field.name`. جرّبها: المجموع في الصفحة يجب أن يتغير.', 'What does `fill` do inside? Write `fill(field, value)`: it puts the value into the field, and then tells the page with two events that bubble (`bubbles: true`): `input`, and then `change`. For a field that is turned off (`disabled`) or only for reading (`readOnly`), throw an `Error` with the message `not editable: ` and then `field.name`. Try it: the total in the page has to change.'),
      `const pieces = document.querySelector("[name=pieces]"), total = document.querySelector("#total");
document.querySelector("form").addEventListener("input", () => { total.textContent = pieces.value * 75 + " SAR"; });

function fill(field, value) {
  field.value = value;
}`,
      `const field = need('[name=pieces]'), heard = [];
for (const kind of ['input', 'change']) need('form').addEventListener(kind, event => heard.push(event.type));
fill(field, '12');
expect(field.value, '12', 'the value');
expect(text('#total'), '900 SAR', 'the page noticed');
expect(heard, ['input', 'change'], 'the events that reached the form');
const said = name => { try { fill(need(\`[name=\${name}]\`), 'x'); return 'no error'; } catch (error) { return error.message; } };
expect(said('account'), 'not editable: account');
expect(said('branch'), 'not editable: branch');
expect(need('[name=account]').value, 'C-77', 'it stays as it was');`,
      [B('‏`field.dispatchEvent(new Event("input", { bubbles: true }))`.', '`field.dispatchEvent(new Event("input", { bubbles: true }))`.'), B('افحص قبل أن تكتب: ‏`if (field.disabled || field.readOnly) throw …`.', 'Check before you write: `if (field.disabled || field.readOnly) throw …`.')],
      `const pieces = document.querySelector("[name=pieces]"), total = document.querySelector("#total");
document.querySelector("form").addEventListener("input", () => { total.textContent = pieces.value * 75 + " SAR"; });

function fill(field, value) {
  if (field.disabled || field.readOnly) throw new Error("not editable: " + field.name);
  field.value = value;
  for (const kind of ["input", "change"]) field.dispatchEvent(new Event(kind, { bubbles: true }));
}`, { html: `<form>
  <label>Account <input name="account" value="C-77" readonly></label>
  <label>Branch <input name="branch" value="Olaya" disabled></label>
  <label>Pieces <input name="pieces" type="number" value="1"></label>
  <p>Total: <b id="total">75 SAR</b></p>
</form>`, h: 170 })
  ],
  code: [
    C(B('املأ نموذجاً من كائن، وتوقف إن اختلف شيء', 'Fill a form from an object, and stop if anything is different'), `// values: { "Item": "Decaf", "Pieces": 12, "Leave at the gate": true }, by the names next to the fields
export async function fillForm(page, values) {
  for (const [name, value] of Object.entries(values)) {
    const field = page.getByLabel(name);
    const kind = await field.evaluate(one => one.tagName === "SELECT" ? "select" : one.type);
    if (kind === "checkbox" || kind === "radio") await field.setChecked(!!value);
    else if (kind === "file") await field.setInputFiles(value);
    else if (kind === "select") {
      if (await field.locator("option:disabled").filter({ hasText: new RegExp(\`^\${RegExp.escape(String(value))}$\`) }).count()) throw new Error(\`\${name}: "\${value}" is turned off\`);
      await field.selectOption(String(value));
    } else await field.fill(String(value));
  }
  const wrong = [];
  for (const [name, value] of Object.entries(values)) {
    if (typeof value === "boolean" || typeof value === "object") continue;
    const shown = await page.getByLabel(name).inputValue();
    if (shown !== String(value)) wrong.push(\`\${name}: wanted \${value}, shows \${shown}\`);
  }
  if (wrong.length) throw new Error("the form is not as we filled it. " + wrong.join("; "));
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('selectOption', 'تختار من قائمة `select` بالاسم أو القيمة', 'chooses from a `select` list, by name or value', 'selectOption took an item that was sold out.'),
    W('dialog', 'صندوق المتصفح الذي يوقف الصفحة ويسأل', 'the box of the browser that stops the page and asks', 'The dialog was cancelled, and nobody noticed.'),
    W('setInputFiles', 'تعطي حقل الملف ملفاً بلا فتح نافذة', 'gives a file to a file field without opening a window', 'setInputFiles sends the purchase order up.'),
    W('frameLocator', 'تدخل الصفحة التي داخل الصفحة', 'goes into the page that is inside the page', 'frameLocator reaches the delivery times.'),
    W('suggestedFilename', 'الاسم الذي يقترحه الموقع للملف النازل', 'the name that the website suggests for a file that comes down', 'suggestedFilename was download.csv every day.'),
    W('waitForEvent', 'تنتظر حدثاً تسببه الضغطة التي بعدها', 'waits for an event that the click after it will cause', 'Call waitForEvent before the click, without await.')
  ],
  read: [
    R('Playwright: Actions', 'https://playwright.dev/docs/input', 'اقرأ Text input حتى Upload files', 'Read from Text input to Upload files'),
    R('Playwright: Dialogs', 'https://playwright.dev/docs/dialogs', 'صفحة قصيرة. انتبه للصندوق الذي لا يجيبه أحد', 'A short page. Mind the box that nobody answers')
  ],
  challenge: B('اكتب `order.mjs orders.csv`: في الملف عدة طلبات، لكل منها مرجع. لكل طلب: ابحث، واملأ، وقارن، واقرأ الصندوق، وأرسل مرة، وتأكد من القائمة. في النهاية سطر لكل طلب: رقمه، أو سبب الرفض كما كتبه الموقع. جرّبه بصنف نفد، وبعدد أكبر من المخزون، وبـ`lose: 1`، وشغّله مرتين: المرة الثانية لا ترسل شيئاً.',
        'Write `order.mjs orders.csv`: the file has several orders, each with a reference. For each of them: look, fill in, compare, read the box, send once, and make sure with the list. At the end one line for each order: its number, or the reason for the no as the website wrote it. Try it with an item that is sold out, with more than there is in stock, and with `lose: 1`, and run it twice: the second time sends nothing.'),
  quiz: [
    Q(B('ضغطت `Send order`، ولا خطأ، ولا طلب عند المورّد. ما أول ما تشك فيه؟', 'You clicked `Send order`: no error, and no order at the supplier. What do you suspect first?'), [
      B('صندوق تأكيد أُلغي وحده', 'a dialog, cancelled by itself'),
      B('الزر كان خارج الشاشة', 'the button was outside the screen'),
      B('الضغطة كانت أسرع من اللازم', 'the click was too fast'),
      B('المتصفح يحتاج نافذة ليرسل', 'the browser needs a window to send')
    ], B('إن لم تسمع `dialog`، أجاب Playwright بـ«إلغاء»، ولم يكتب شيئاً.', 'If you do not listen for a `dialog`, Playwright answers “Cancel” and writes nothing.')),
    Q(B('أين يُكتب `page.waitForEvent("download")`؟', 'Where does `page.waitForEvent("download")` belong?'), [
      B('قبل الضغطة، بلا `await`', 'before the click, without `await`'),
      B('قبل الضغطة، مع `await`', 'before the click, with `await`'),
      B('بعد الضغطة، مع `await`', 'after the click, with `await`'),
      B('بعد إغلاق السياق مباشرة', 'right after closing the context')
    ], B('تبدأ الانتظار، ثم تضغط، ثم تنتظر النتيجة. مع `await` قبلها لا تأتي الضغطة أبداً.', 'You begin to wait, then click, then await the result. With an `await` before it, the click never comes.')),
    Q(B('ظهر «Something went wrong» بعد إرسال الطلب. ما الخطوة التالية؟', '“Something went wrong” appeared after you sent the order. What is the next step?'), [
      B('أبحث عن مرجعي في صفحة الطلبات', 'I look for my reference on the page with the orders'),
      B('أضغط `Send order` مرة ثانية فوراً', 'I click `Send order` a second time right away'),
      B('أكتب في السجل أن الطلب لم يصل', 'I write into the log that the order did not arrive'),
      B('أعيد تحميل الصفحة وأوافق على الإعادة', 'I load the page again and agree to send it again')
    ], B('هذه الصفحة لا تقول إن كان الطلب قد كُتب. القائمة وحدها تقول.', 'This page does not say whether the order was written down. Only the list does.')),
    Q(B('‏`getByLabel("Morning")` لا تجد الحقل، والاسم صحيح، والحقل ظاهر. ما السبب الأقرب؟', '`getByLabel("Morning")` does not find the field. The name is right, and the field shows. What is the most likely reason?'), [
      B('الحقل في iframe', 'the field is in an iframe'),
      B('الحقل بلون فاتح', 'the field has a light colour'),
      B('الاسم بحرف كبير', 'the name has a capital letter'),
      B('المتصفح قديم', 'the browser is old')
    ], B('صفحة داخل الصفحة. ادخلها أولاً: ‏`page.frameLocator(…)`.', 'It is a page inside the page. Go in first: `page.frameLocator(…)`.')),
    Q(B('ماذا يحدث للملف الذي نزل ولم تستدع له `saveAs`؟', 'What happens to a file that came down, if you do not call `saveAs`?'), [
      B('يُحذف حين يُغلق السياق', 'it is deleted when the context is closed'),
      B('يبقى في مجلد Downloads', 'it stays in the folder Downloads'),
      B('يبقى في مجلد البرنامج', 'it stays there, in the folder of the program'),
      B('لا ينزل من الأصل', 'it does not come down at all')
    ], B('مكانه مجلد مؤقت. احفظه باسم من عندك قبل الإغلاق.', 'It is in a temporary folder. Save it with a name of your own before you close.')),
    T(B('حقل تاريخ يظهر على الشاشة `05/01/2027` (الخامس من يناير). اكتب النص الذي تعطيه لـ`fill`.', 'A date field shows `05/01/2027` on the screen (the fifth of January). Write the text that you give to `fill`.'), ['2027-01-05', 'fill("2027-01-05")'], B('الشكل من الأكبر إلى الأصغر دائماً، مهما كانت لغة الجهاز.', 'The form is always from the largest to the smallest, whatever the language of the computer.'), {}),
    T(B('اكتب اسم الفعل الذي يعطي حقل الملف ملفاً، بلا ضغط على زره.', 'Write the name of the action that gives a file to a file field, without clicking its button.'), ['setInputFiles', 'setInputFiles()'], B('نافذة اختيار الملف ليست من الصفحة، فأعطِ الحقل الملف مباشرة.', 'The window for choosing a file does not belong to the page, so give the file to the field directly.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst order = { item: "Java", pieces: 12 };\nconst message = "Send 112 x Java Estate?";\nconsole.log(message.includes(order.pieces), message.includes(order.item));\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst order = { item: "Java", pieces: 12 };\nconst message = "Send 112 x Java Estate?";\nconsole.log(message.includes(order.pieces), message.includes(order.item));\n\n```'), ['true true'], B('‏`includes` ترضى بالجزء. قارن السؤال كله، وإلا وافقت على مئة واثني عشر كيساً.', '`includes` is happy with a part. Compare the whole question, or you agree to a hundred and twelve bags.'), {}),
    O(B('رتّب إرسال طلب يصل مرة واحدة.', 'Put the sending of an order that arrives once in order.'), [
      B('اصنع المرجع واكتبه عندك', 'make the reference, and write it down on your side'),
      B('ابحث عنه في صفحة الطلبات', 'look for it on the page with the orders'),
      B('املأ النموذج وقارنه بالطلب', 'fill in the form, and compare it with the order'),
      B('أرسل مرة', 'send once'),
      B('ابحث عن المرجع من جديد', 'look for the reference again')
    ], B('البحث مرتان: قبل الإرسال لئلا تكرر، وبعده لتتأكد، مهما قالت الصفحة.', 'You look twice: before sending, so that you do not repeat, and after it, to be sure, whatever the page says.'))
  ]
};
