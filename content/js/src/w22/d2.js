// JavaScript week 22, day 2 — Apps Script: a menu for people, what runs by itself (simple and installable triggers), a job that takes longer than six minutes, and two runs at the same time.
// Checked against the Apps Script documentation on 2027-01-02 (triggers, quotas, properties, locks). The examples run in google.mjs, a small model of our own; they were not run in a Google account.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('يعمل وحده', 'It runs by itself'),
  goal: B('تعطي الناس قائمة يضغطونها، وكوداً يستيقظ وحده كل صباح باسم حساب معروف، وعملاً أطول من ست دقائق يكمل من حيث وقف، وقفلاً يمنع رقمين متشابهين.',
        'You give people a menu to click, code that wakes up each morning in the name of a known account, work longer than six minutes that goes on where it stopped, and a lock against two equal numbers.'),
  learn: [
    L(B('زر للناس، لا محرّر', 'A button for people, and not an editor'),
      B('كودك يعمل. لكن هدى لن تفتح محرّر الكود وتختار دالة من قائمة. تريد كلمة في أعلى الجدول تضغطها.\n\nدالة اسمها `onOpen` تعمل وحدها حين يُفتح الجدول:\n\n```js\nfunction onOpen() {\n  SpreadsheetApp.getUi().createMenu("Mokha")\n    .addItem("Check the orders", "checkOrders")\n    .addToUi();\n}\n```\n\nالثاني **اسم الدالة نصاً**. إن غيّرت اسم الدالة ونسيته هنا، فلن يظهر خطأ إلا عندما يضغط أحد.\n\n**وكل دالة في الملفات تظهر في قوائم المحرّر**، إلا ما انتهى اسمه بـ`_`:\n\n- `checkOrders`: للناس.\n- `toRecords_`: لك وحدك. لا تظهر، ولا تُستدعى من قائمة ولا من خلية.\n\n**والدالة التي يضغطها إنسان تحتاج ثلاثة أشياء:**\n\n1. **جواب.** ضغط، ثم صمت؟ سيضغط ثانية. قل: «فُحص 42 طلباً. في 3 خطأ».\n2. **خطأ بلغته.** رسالة Google إنجليزية وفيها رقم سطر. أمسك الخطأ، وقل ما الذي يفعله الآن.\n3. **أن يكون الضغط مرتين آمناً.** سيحدث.\n\n**وأول مرة** سيطلب Google من هدى أن توافق على ما يفعله الكود. والضغطة الأولى قد تضيع في الموافقة، فأخبرها أن تضغط مرة أخرى بعدها.',
        'Your code works. But Huda will not open a code editor and choose a function from a list. She wants a word at the top of the sheet that can be clicked.\n\nA function with the name `onOpen` runs by itself when the sheet is opened:\n\n```js\nfunction onOpen() {\n  SpreadsheetApp.getUi().createMenu("Mokha")\n    .addItem("Check the orders", "checkOrders")\n    .addToUi();\n}\n```\n\nThe second one is **the name of the function, as a text**. If you rename the function and forget it here, there is no error until somebody clicks.\n\n**And each function in the files shows up in the lists of the editor**, apart from those whose name ends with a `_`:\n\n- `checkOrders`: for people.\n- `toRecords_`: for you only. It is not shown, and can be called neither from a menu nor from a cell.\n\n**And a function that a person clicks needs three things:**\n\n1. **An answer.** A click, and then silence? It will be clicked again. Say: “42 orders checked. 3 have a mistake.”\n2. **An error in their language.** The message of Google is in English and has the number of a line. Catch the error, and say what to do now.\n3. **Two clicks have to be safe.** It will happen.\n\n**And the first time** Google asks Huda to agree to what the code does. The first click may get lost in that, so tell her to click once more afterwards.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
function onOpen() {
  SpreadsheetApp.getUi().createMenu("Mokha").addItem("Check the orders", "checkOrders").addItem("Send the report", "sendReport").addToUi();
}
function forPeople_(work) {
  const book = SpreadsheetApp.getActive();
  try { book.toast(work()); } catch (error) {
    console.error(error.stack || error.message);          // everything, for you
    book.toast("It did not work: " + error.message);      // one sentence, for the person
  }
}
function checkOrders() {
  forPeople_(() => {
    const sheet = SpreadsheetApp.getActive().getSheetByName("Orders");
    if (!sheet) throw new Error("the sheet “Orders” is missing. Did somebody rename it?");
    const [, ...rows] = sheet.getDataRange().getValues(), bad = rows.filter(([, pieces]) => !Number.isInteger(pieces) || pieces < 1);
    return rows.length + " orders checked, " + bad.length + " with a mistake";
  });
}\`;
for (const name of ["Orders", "Orders 2"]) {
  const google = makeGoogle({ sheets: { [name]: [["order", "pieces"], ["MK-1", 2], ["MK-2", "two"]] } });
  google.run(code, "onOpen");
  const [{ title, items }] = google.menu;
  google.run(code, items[0][1]);
  console.log(title, "|", items[0][0], "->", google.alerts[0]);
}
// a name in the menu without a function: is there one?
const google = makeGoogle({ sheets: { Orders: [["order"]] } });
google.run(code, "onOpen");
for (const [text, name] of google.menu[0].items) console.log(text.padEnd(17), google.run(code, \`() => typeof \${name}\`));`,
      B('ضغط سامي «أرسل التقرير»، ولم يظهر شيء. فضغط أربع مرات. ووصلت هدى أربع رسائل.', 'Sami clicked “Send the report”, and nothing was to be seen. So it was clicked four times. Huda got four messages.'), { node: 1 }),
    L(B('حين يكتب أحد في خلية', 'When somebody writes into a cell'),
      B('تريد أن يُكتب الوقت وحده حين تصير الحالة «شُحن». دالة اسمها `onEdit` تعمل بعد كل تعديل يفعله **إنسان**:\n\n```js\nfunction onEdit(e) {\n  const { range, value, oldValue } = e;\n}\n```\n\n**تعمل مع كل تعديل في كل ورقة.** فأول ما تفعله أن تخرج سريعاً:\n\n```js\nif (range.getSheet().getName() !== "Orders") return;\nif (range.getRow() === 1 || range.getColumn() !== 3) return;\n```\n\n**وهذه حدودها.** كلها من الوثائق، وكل واحد منها أضاع يوماً من عمر أحدهم:\n\n| الحد | المعنى |\n|---|---|\n| لا إذن لها | لا رسالة، ولا `UrlFetchApp` |\n| 30 ثانية | لا عمل طويل |\n| تعديلات الناس فقط | ما يكتبه كود آخر، أو n8n، لا يوقظها |\n| ‏`value` لخلية واحدة فقط | لُصقت عشر خلايا؟ هي `undefined` |\n| لا تنتظر دورها طويلاً | تعديلات سريعة كثيرة قد يضيع بعضها |\n\nفلا تبنِ عليها شيئاً **يجب** أن يحدث. اجعلها للراحة: ختم وقت، أو تنبيه.\n\n**وللصق:** ‏`range.getValues()` تعطيك كل الخلايا. اكتب الكود لها دائماً، وخلية واحدة حالة منها.\n\n**والخطأ فيها صامت.** لا يرى من كتب في الخلية شيئاً. ستجده في صفحة Executions فقط.\n\n**ولماذا لا تدور بلا نهاية؟** كتبت `onEdit` في الجدول، فهل تستدعي نفسها؟ لا: هي لا تستيقظ بما يكتبه الكود.',
        'You want the time to be written by itself when the state becomes “sent”. A function with the name `onEdit` runs after each change that **a person** makes:\n\n```js\nfunction onEdit(e) {\n  const { range, value, oldValue } = e;\n}\n```\n\n**It runs with each change in every sheet.** So the first thing that it does is to leave quickly:\n\n```js\nif (range.getSheet().getName() !== "Orders") return;\nif (range.getRow() === 1 || range.getColumn() !== 3) return;\n```\n\n**And these are its limits.** All are in the documentation, and each has cost somebody a day:\n\n| The limit | What it means |\n|---|---|\n| it has no permission | no message, and no `UrlFetchApp` |\n| 30 seconds | no long work |\n| changes by people only | what other code writes, or n8n, does not wake it |\n| `value` for a single cell only | ten cells were pasted? It is `undefined` |\n| it does not queue for long | of many quick changes, some may be lost |\n\nSo build nothing on it that **has to** happen. Use it for comfort: a time stamp, or a hint.\n\n**And for pasting:** `range.getValues()` gives you all cells. Always write the code for them, and one cell is a case of it.\n\n**And a mistake in it is silent.** The person who wrote into the cell sees nothing. You will only find it on the page Executions.\n\n**And why does it not go round for ever?** Your `onEdit` wrote into the sheet, so does it call itself? No: what code writes does not wake it.'),
      `import { makeGoogle } from "./google.mjs";

const fresh = () => makeGoogle({ now: new Date("2027-01-05T09:00:00+03:00"), sheets: { Orders: [["order", "total", "state", "sent at"], ["MK-1", 50, "new", ""], ["MK-2", 92, "new", ""], ["MK-3", 30, "new", ""]], Notes: [["text"]] } });
const one = \`
function onEdit(e) {                                          // works for one cell only
  if (e.range.getColumn() === 3 && e.value === "sent") e.range.getSheet().getRange(e.range.getRow(), 4).setValue(new Date());
}\`;
const many = \`
function onEdit({ range }) {
  const sheet = range.getSheet(), STATE = 3, first = Math.max(2, range.getRow());
  if (sheet.getName() !== "Orders" || range.getColumn() > STATE || range.getLastColumn() < STATE || range.getLastRow() < 2) return;
  const place = sheet.getRange(first, STATE, range.getLastRow() - first + 1, 2), now = new Date();
  const stamps = place.getValues().map(([state, at]) => [state === "sent" ? at || now : ""]);      // a stamp that is there stays
  sheet.getRange(first, STATE + 1, stamps.length, 1).setValues(stamps);
}\`;
const show = google => google.grid("Orders").slice(1).map(([order, , state, at]) => \`\${order} \${state}\${at ? " " + at.toISOString().slice(11, 16) : ""}\`).join(", ");
for (const [name, code] of [["one cell", one], ["many cells", many]]) {
  const google = fresh();
  google.edit(code, "Orders", "C2", "sent");
  google.edit(code, "Orders", "C3:C4", [["sent"], ["sent"]]);           // pasted
  console.log(name.padEnd(10), show(google));
}
const google = fresh();
try { google.edit(\`function onEdit() { UrlFetchApp.fetch("https://n8n.mokha.test/webhook/sent"); }\`, "Orders", "C2", "sent"); } catch (error) { console.log(error.message); }
google.run(\`function program() { SpreadsheetApp.getActive().getSheetByName("Orders").getRange("C2").setValue("sent"); }\`, "program");
console.log("written by a program:", show(google));`,
      B('أرسلوا الطلب إلى شركة التوصيل من `onEdit`. ولم يصل شيء ليومين، ولم يظهر خطأ لأحد.', 'They sent the order to the courier from `onEdit`. For two days nothing got there, and nobody saw an error.'), { node: 1 }),
    L(B('كود يستيقظ وحده', 'Code that wakes up by itself'),
      B('تريد تقريراً كل صباح، والجدول مغلق. هذا **موعد** (installable trigger): تصنعه مرة، فيعمل بعدها وحده. تصنعه بيدك من صورة الساعة في المحرّر، أو بالكود:\n\n```js\nScriptApp.newTrigger("morning").timeBased().everyDays(1).atHour(7).create();\n```\n\n**ليس منبهاً دقيقاً.** ‏`atHour(7)` تعني **بين 7 و8**. وكل يوم في الدقيقة نفسها تقريباً. و`everyMinutes` تقبل 1 و5 و10 و15 و30 فقط.\n\n**وهو يعمل باسم من صنعه.** رسائله تخرج من بريده، وصلاحياته هي صلاحياته. ولا يرى غيره أنه موجود.\n\n- صنعه سامي، ثم أُغلق حسابه؟ توقف التقرير.\n- صنعه سامي ثم هدى؟ **تقريران كل صباح**، وكل منهما يرى واحداً فقط.\n\nفاتفقوا على **حساب واحد** يصنع كل المواعيد، واكتبوا اسمه في الجدول.\n\n**وموعد يُصنع مرتين:** دالة التركيب تُضغط مرة ثانية يوماً ما. فاحذف القديم قبل أن تصنع:\n\n```js\nfor (const one of ScriptApp.getProjectTriggers()) if (one.getHandlerFunction() === "morning") ScriptApp.deleteTrigger(one);\n```\n\n**وحصة اليوم:** مجموع وقت المواعيد **90 دقيقة** في حساب عادي، و6 ساعات في حساب عمل. كود من 20 ثانية كل خمس دقائق يأخذ 96 دقيقة، فيتوقف كل مساء.\n\n**وحين يفشل؟** يرسل Google ملخصاً إلى صاحب الموعد، لا إلى من يهمه الأمر. غداً وبعده نبني تنبيهاً من عندنا.\n\n**وموعد من نوع آخر:** تعديل أو فتح، لكن بصلاحيات: ‏`newTrigger("sendWhenSent").forSpreadsheet(book).onEdit()`. هذا يستطيع أن يرسل.',
        'You want a report each morning, with the sheet closed. That is an **installable trigger**: you make it once, and it runs by itself from then on. You make it by hand with the picture of a clock in the editor, or with code:\n\n```js\nScriptApp.newTrigger("morning").timeBased().everyDays(1).atHour(7).create();\n```\n\n**It is no exact alarm clock.** `atHour(7)` means **between 7 and 8**. And each day it is about the same minute. `everyMinutes` takes only 1, 5, 10, 15 and 30.\n\n**And it runs as the person who made it.** Its messages go out from their mailbox, and it may do what they may do. And nobody else sees that it is there.\n\n- Sami made it, and then that account was closed? The report stops.\n- Sami made it, and then Huda did too? **Two reports each morning**, and each of them sees only one trigger.\n\nSo agree on **one account** that makes all triggers, and write its name into the sheet.\n\n**And a trigger that is made twice:** some day the function that sets it up is clicked a second time. So delete the old one before you make it:\n\n```js\nfor (const one of ScriptApp.getProjectTriggers()) if (one.getHandlerFunction() === "morning") ScriptApp.deleteTrigger(one);\n```\n\n**And there is a share for each day:** all triggers together may run for **90 minutes** with a normal account, and 6 hours with a work account. Code of 20 seconds every five minutes takes 96 minutes, and so it stops each evening.\n\n**And when it fails?** Google sends a summary to the owner of the trigger, and not to the person who needs to know. In the coming days we build an alarm of our own.\n\n**And there is another kind:** for changes or opening, but with permissions: `newTrigger("sendWhenSent").forSpreadsheet(book).onEdit()`. This one is able to send.'),
      `import { makeGoogle } from "./google.mjs";

const HOUR = 3_600_000, code = \`
function careless() { ScriptApp.newTrigger("morning").timeBased().everyDays(1).atHour(7).create(); }
function setUp() {
  for (const one of ScriptApp.getProjectTriggers()) if (one.getHandlerFunction() === "morning") ScriptApp.deleteTrigger(one);
  ScriptApp.newTrigger("morning").timeBased().everyDays(1).atHour(7).create();
}
function morning() {
  const day = Utilities.formatDate(new Date(), "Asia/Riyadh", "yyyy-MM-dd HH:mm");
  const sheet = SpreadsheetApp.getActive().getSheetByName("Orders");
  if (sheet.getLastRow() < 2) throw new Error("there are no orders");
  MailApp.sendEmail("huda@mokha.test", "Orders " + day, (sheet.getLastRow() - 1) + " orders");
}\`;
for (const way of ["careless", "setUp"]) {
  const google = makeGoogle({ now: new Date("2027-01-05T15:00:00+03:00"), sheets: { Orders: [["order"], ["MK-1"], ["MK-2"]] } });
  google.run(code, way); google.run(code, way);                            // somebody clicked twice
  google.pass(code, 48 * HOUR);
  console.log(way.padEnd(9), \`\${google.triggers.length} trigger(s), mails in two days: \${google.mails.length}\`, google.mails.at(-1).subject);
}
const google = makeGoogle({ now: new Date("2027-01-05T15:00:00+03:00"), sheets: { Orders: [["order"]] } });
google.run(code, "setUp");
console.log("what Google would tell the owner:", google.pass(code, 48 * HOUR));
for (const n of [5, 7]) try { google.run(\`function f() { ScriptApp.newTrigger("x").timeBased().everyMinutes(\${n}).create(); }\`, "f"); console.log(n, "minutes: fine"); } catch (error) { console.log(n, "minutes:", error.message); }
console.log("20 seconds, every five minutes:", 20 * 12 * 24 / 60, "minutes a day");`,
      B('ترك موظف العمل، وأُغلق حسابه. وبعد أسبوعين سأل أحدهم: أين تقرير الصباح؟', 'Somebody left the company, and the account was closed. Two weeks later one of the others asked: where is the morning report?'), { node: 1 }),
    L(B('أطول من ست دقائق', 'Longer than six minutes'),
      B('عندك 900 زبون، ولكل منهم سؤال إلى خدمة أخرى. هذا يأخذ نصف ساعة، ولك ست دقائق.\n\nلا يوجد مفتاح يطيلها. الحل: **اعمل قليلاً، واكتب أين وصلت، وعُد بعد دقيقة.**\n\n```js\nfunction work() {\n  const start = Date.now(), store = PropertiesService.getScriptProperties();\n  let next = Number(store.getProperty("next") ?? 2);\n  while (next <= last && Date.now() - start < 4 * 60_000) { … next += 50; store.setProperty("next", String(next)); }\n}\n```\n\n**`PropertiesService` درج صغير يبقى بين التشغيلات.** كل ما فيه **نص**: اكتب `String`، واقرأ `Number`. والقيمة حتى 9 كيلوبايت، فهو للأرقام الصغيرة لا للبيانات.\n\n**أربع قواعد:**\n\n1. **توقف قبل الحد بنفسك**، عند أربع دقائق مثلاً. إن قطعك Google، فقد قطعك في منتصف شيء.\n2. **اكتب مكانك بعد كل دفعة**، لا في الآخر. القطع قد يأتي في أي لحظة.\n3. **اكتب النتائج مع المكان.** نتائج في قائمة في الذاكرة تضيع مع التشغيل.\n4. **الدفعة قد تُعاد.** انقطع بعد كتابة النتائج وقبل كتابة المكان؟ ستعمل الدفعة مرتين. فاجعل الكتابة في الخلية نفسها، لا إضافة صف.\n\n**ومن يوقظه ثانية؟** موعد بعد دقيقة: ‏`newTrigger("work").timeBased().after(60_000).create()`. والموعد الذي عمل لا يُمحى وحده، والحد **20 موعداً**. فاحذفه في أول التشغيل التالي.\n\n**والأبسط أحياناً:** عمود `done` في الجدول، وموعد ثابت كل عشر دقائق: «خذ أول خمسين صفاً بلا علامة». لا مكان ولا مواعيد تُصنع، ويراه الناس.',
        'You have 900 customers, and for each of them a question to another service. That takes half an hour, and you have six minutes.\n\nThere is no switch that makes it longer. The answer: **work a little, write down how far you got, and come back in a minute.**\n\n```js\nfunction work() {\n  const start = Date.now(), store = PropertiesService.getScriptProperties();\n  let next = Number(store.getProperty("next") ?? 2);\n  while (next <= last && Date.now() - start < 4 * 60_000) { … next += 50; store.setProperty("next", String(next)); }\n}\n```\n\n**`PropertiesService` is a small drawer that stays from run to run.** Everything in it is a **text**: write a `String`, and read a `Number`. One value may have up to 9 kilobytes, so it is for small numbers, and not for the data.\n\n**Four rules:**\n\n1. **Stop by yourself before the limit**, after four minutes for example. If Google cuts you off, it does so in the middle of something.\n2. **Write down your place after each batch**, and not at the end. The cut may come at any moment.\n3. **Write the results together with the place.** Results in a list in the memory are gone with the run.\n4. **A batch may be done again.** It was cut off after the results were written, and before the place was? Then the batch runs twice. So write into the same cell, and do not add a row.\n\n**And who wakes it up again?** A trigger in one minute: `newTrigger("work").timeBased().after(60_000).create()`. A trigger that has done its work does not go away by itself, and the limit is **20 triggers**. So delete it at the beginning of the next run.\n\n**And sometimes this is simpler:** a column `done` in the sheet, and a fixed trigger every ten minutes: “take the first fifty rows without a mark”. There is no place to remember and there are no triggers to make, and people can see it.'),
      `import { makeGoogle } from "./google.mjs";

const rows = Array.from({ length: 900 }, (_, i) => [\`C-\${i + 1}\`, ""]), code = \`
const ask = id => JSON.parse(UrlFetchApp.fetch("https://points.mokha.test/" + id).getContentText()).points;
function atOnce() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Customers"), [, ...rows] = sheet.getDataRange().getValues();
  sheet.getRange(2, 2, rows.length, 1).setValues(rows.map(([id]) => [ask(id)]));
}
function inParts() {
  const start = Date.now(), store = PropertiesService.getScriptProperties(), BATCH = 50;
  for (const one of ScriptApp.getProjectTriggers()) if (one.getHandlerFunction() === "inParts") ScriptApp.deleteTrigger(one);      // the one that woke us
  const sheet = SpreadsheetApp.getActive().getSheetByName("Customers"), ids = sheet.getDataRange().getValues().slice(1).map(([id]) => id);
  let next = Number(store.getProperty("next") ?? 0);
  while (next < ids.length && Date.now() - start < 2 * 60_000) {
    const part = ids.slice(next, next + BATCH);
    sheet.getRange(next + 2, 2, part.length, 1).setValues(part.map(id => [ask(id)]));       // first the results …
    next += part.length;
    store.setProperty("next", String(next));                                                // … and then the place
  }
  if (next < ids.length) { ScriptApp.newTrigger("inParts").timeBased().after(60_000).create(); return console.log("so far", next); }
  store.deleteProperty("next");
  console.log("all", next, "are done");
}\`;
const slow = { fetchTime: 1000, sheets: { Customers: [["id", "points"], ...rows] }, answer: () => ({ body: { points: 7 } }) };      // a service that takes a second for each answer
const done = google => google.grid("Customers").filter(row => row[1] === 7).length;

const first = makeGoogle(slow);
try { first.run(code, "atOnce"); } catch (error) { console.log("at once: ", error.message, "| rows with a result:", done(first)); }
const second = makeGoogle(slow);
second.run(code, "inParts");
second.pass(code, 3_600_000);                                     // an hour goes by
console.log("in parts:", second.logs.join(", "), "| rows with a result:", done(second), "| triggers left:", second.triggers.length);`,
      B('جمعوا النتائج في قائمة ليكتبوها في الآخر. وكل ليلة قطعهم الحد قبل السطر الأخير: ست دقائق من العمل، ولا خلية واحدة.', 'They collected the results in a list, to write them at the end. And each night the limit cut them off before the last line: six minutes of work, and not one cell.'), { node: 1 }),
    L(B('اثنان في اللحظة نفسها', 'Two at the same moment'),
      B('كودك يقرأ آخر رقم طلب، ويضيف واحداً، ويكتب صفاً. جرّبته مئة مرة. ثم جاء طلبان في الثانية نفسها:\n\n1. الأول قرأ: آخر رقم 41.\n2. الثاني قرأ: آخر رقم 41.\n3. الأول كتب 42.\n4. الثاني كتب 42.\n\nطلبان برقم واحد. وهذا يحدث كلما **قرأت ثم كتبت بحسب ما قرأت**، وقد يعمل اثنان معاً: موعد وضغطة، أو رسالتان من n8n، أو هدى وسامي.\n\n**القفل:** واحد يدخل، والباقون ينتظرون على الباب.\n\n```js\nconst lock = LockService.getScriptLock();\nif (!lock.tryLock(20_000)) throw new Error("busy. Please try again in a minute");\ntry {\n  …read, work out, write…\n  SpreadsheetApp.flush();\n} finally { lock.releaseLock(); }\n```\n\n- **‏`tryLock(ms)`** تعيد `false` إن لم يأتِ الدور. اسأل عن جوابها! و`waitLock(ms)` ترمي خطأ بدل ذلك.\n- **القراءة داخل القفل.** أكثر خطأ انتشاراً: قرأ قبله، ثم قفل، ثم كتب ما حسبه من قراءة قديمة.\n- **‏`flush()` قبل أن تفتح.** Google قد يؤخر كتاباتك قليلاً ليجمعها. إن فتحت قبل أن تصل، قرأ التالي القديم.\n- **قصير.** لا ترسل رسالة ولا تسأل موقعاً وأنت تمسك القفل: كل الآخرين واقفون.\n- **‏`finally`** ليُفتح ولو حدث خطأ. وينفتح وحده في آخر التشغيل على كل حال.\n\n**ولا يمنع القفل يد إنسان.** سامي يكتب في الخلية متى شاء. القفل بين الأكواد فقط.\n\n**وموعد كل خمس دقائق أخذ سبعاً؟** النسخة الثانية تبدأ والأولى تعمل. ‏`if (!lock.tryLock(0)) return;` تكفي: هناك من يعمل، فلا حاجة إليّ.',
        'Your code reads the last order number, adds one, and writes a row. You tried it a hundred times. Then two orders came in the same second:\n\n1. The first one read: the last number is 41.\n2. The second one read: the last number is 41.\n3. The first one wrote 42.\n4. The second one wrote 42.\n\nTwo orders with one number. And this happens whenever you **read, and then write as a result of what you read**, and two may be at work together: a trigger and a click, two messages from n8n, or Huda and Sami.\n\n**A lock:** one goes in, and the others wait at the door.\n\n```js\nconst lock = LockService.getScriptLock();\nif (!lock.tryLock(20_000)) throw new Error("busy. Please try again in a minute");\ntry {\n  …read, work out, write…\n  SpreadsheetApp.flush();\n} finally { lock.releaseLock(); }\n```\n\n- **`tryLock(ms)`** returns `false` if your turn did not come. Ask for its answer! `waitLock(ms)` throws an error instead.\n- **The reading is inside the lock.** The most common mistake: read before it, then lock, and then write what came from an old reading.\n- **`flush()` before you open it.** Google may hold your writes back for a moment, to collect them. If you open the door before they arrive, the next one reads the old state.\n- **Keep it short.** Do not send a message or ask a website while you hold the lock: all others stand still.\n- **`finally`**, so that it opens even after an error. It opens by itself at the end of the run in any case.\n\n**And a lock does not stop the hand of a person.** Sami writes into the cell at any time. The lock is between pieces of code only.\n\n**And a trigger every five minutes took seven?** The second copy begins while the first is still at work. `if (!lock.tryLock(0)) return;` is enough: somebody is on it already, and I am not needed.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
const orders = () => SpreadsheetApp.getActive().getSheetByName("Orders");
const lastNumber = () => orders().getRange(orders().getLastRow(), 1).getValue();
function careless(who) { orders().appendRow([lastNumber() + 1, who]); }
function lockedTooLate(who) {
  const last = lastNumber(), lock = LockService.getScriptLock();
  lock.waitLock(20000);
  orders().appendRow([last + 1, who]);
  SpreadsheetApp.flush(); lock.releaseLock();
}
function careful(who) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) throw new Error("busy. Please try again in a minute");
  try { orders().appendRow([lastNumber() + 1, who]); SpreadsheetApp.flush(); } finally { lock.releaseLock(); }
}\`;
for (const way of ["careless", "lockedTooLate", "careful"]) {
  const google = makeGoogle({ sheets: { Orders: [[41, "Maha"]] } });
  google.between = () => google.run(code, way, "Reem");            // right after the reading of the first, a second order comes
  google.run(code, way, "Fahad");
  console.log(way.padEnd(14), google.grid("Orders").slice(1).map(row => row.join(" ")).join(", "));
}
const google = makeGoogle({ sheets: { Orders: [[41, "Maha"]] }, now: new Date("2027-01-05T09:00:00Z"), lockedUntil: Date.parse("2027-01-05T09:01:00Z") });
try { google.run(code, "careful", "Omar"); } catch (error) { console.log("somebody holds it for a minute:", error.message); }`,
      B('كتبوا `lock.tryLock(10000);` في سطر وحده، ولم يسألوا عن الجواب. في الزحام كان `false`، وأكمل الكود كأن الباب له.', 'They wrote `lock.tryLock(10000);` on a line of its own, and did not ask for the answer. On busy days it was `false`, and the code went on as if the door were its own.'), { node: 1 })
  ],
  practice: [
    P('أضف إلى جدولك قائمة فيها عملان: فحص، وعدّ. وأعد تحميل الجدول.', 'Give your sheet a menu with two jobs: check, and count. Load the sheet again.', 'أين ظهرت القائمة؟ وماذا طلب Google عند أول ضغطة؟', 'Where did the menu appear? And what did Google ask for with the first click?'),
    P('اكتب `onEdit` تختم الوقت، ثم الصق خمس خلايا دفعة واحدة.', 'Write an `onEdit` that stamps the time, and then paste five cells at once.', 'كم ختماً ظهر؟ ولو كتبت الكود لخلية واحدة؟', 'How many stamps appeared? And if you had written it for one cell?'),
    P('اصنع موعداً كل دقيقة يزيد خلية، وراقبه خمس دقائق. ثم **احذفه**.', 'Make a trigger that adds one to a cell each minute, and watch it for five minutes. Then **delete it**.', 'افتح صفحة Triggers: هل بقي شيء تركته؟', 'Open the page Triggers: is there anything that you left behind?'),
    P('شغّل دالة التركيب ثلاث مرات، ثم عدّ المواعيد.', 'Run the function that sets up the trigger three times, and count the triggers.', 'يجب أن يبقى واحد.', 'There should be one.'),
    P('شغّل مثال الست دقائق، واجعل الدفعة 400 بدل 50.', 'Run the example about the six minutes, and make the batch 400 instead of 50.', 'هل وصل إلى الآخر؟ ولماذا لا ينقذك الفحص بين الدفعات؟', 'Did it get to the end? And why does the check between the batches not save you?'),
    P('في مثال القفل، انقل القراءة إلى ما قبل `tryLock` في `careful`.', 'In the example with the lock, move the reading in front of `tryLock` in `careful`.', 'عاد الرقم المكرر، والقفل ما زال هناك.', 'The repeated number is back, and the lock is still there.')
  ],
  drills: [
    D(B('اكتب `stamps(rows, now)`: ‏`rows` قائمة `[state, at]`. أعد عمود الأوقات شبكة: ‏`now` لمن صار `sent` ولا وقت له، والوقت القديم يبقى، و`""` لغير المرسَل. قارن الحالة بلا فرق في الحروف والمسافات حولها.', 'Write `stamps(rows, now)`: `rows` is a list of `[state, at]`. Return the column of times as a grid: `now` for one that became `sent` and has no time, an old time stays, and `""` for one that is not sent. Compare the state without regard to capital letters and the spaces around it.'),
      `function stamps(rows, now) {
  return rows.map(([state]) => (state === "sent" ? now : ""));
}`,
      { test: `expect(stamps([["sent", ""], ["new", ""], ["sent", "old"]], "now"), [["now"], [""], ["old"]], "a grid, and the old time stays"); expect(stamps([[" Sent ", ""], ["SENT", ""]], 5), [[5], [5]], "letters and spaces");
expect(stamps([["new", "old"]], "now"), [[""]], "it was taken back"); expect(stamps([["", ""], [7, ""]], "now"), [[""], [""]], "an empty cell and a number"); expect(stamps([], "now"), [], "no rows");` },
      [B('كل صف قائمة بخلية واحدة: ‏`[at || now]`.', 'Each row is a list with one cell: `[at || now]`.'), B('الخلية قد تكون عدداً: ‏`String(state).trim().toLowerCase()`.', 'A cell may be a number: `String(state).trim().toLowerCase()`.')],
      `function stamps(rows, now) {
  return rows.map(([state, at]) => [String(state).trim().toLowerCase() === "sent" ? at || now : ""]);
}`),
    D(B('اكتب `touches(edit, sheet, column)`: ‏`edit` فيه `{ sheet, row, col, rows, cols }`. هل مسّ التعديل صفاً من البيانات (2 فما بعد) في هذا العمود؟ أعد `{ first, count }` من الصفوف، أو `null`.', 'Write `touches(edit, sheet, column)`: `edit` has `{ sheet, row, col, rows, cols }`. Did the change touch a row of data (2 and below) in this column? Return `{ first, count }` of the rows, or `null`.'),
      `function touches(edit, sheet, column) {
  if (edit.sheet !== sheet || edit.col !== column) return null;
  return { first: edit.row, count: edit.rows };
}`,
      { test: `const edit = (row, col, rows = 1, cols = 1, sheet = "Orders") => touches({ sheet, row, col, rows, cols }, "Orders", 3);
expect(edit(5, 3), { first: 5, count: 1 }, "one cell"); expect(edit(5, 2, 4, 3), { first: 5, count: 4 }, "the column is inside what was pasted"); expect(edit(1, 1, 10, 5), { first: 2, count: 9 }, "with the header");
expect(edit(1, 3), null, "only the header"); expect(edit(5, 4, 2, 2), null, "to the right of it"); expect(edit(5, 1, 2, 2), null, "to the left of it"); expect(edit(5, 3, 1, 1, "Notes"), null, "another sheet"); expect(edit(2, 3, 2, 1), { first: 2, count: 2 }, "the first row of data");` },
      [B('العمود بين `col` و`col + cols - 1`.', 'The column lies between `col` and `col + cols - 1`.'), B('‏`first = Math.max(2, row)`، والآخر `row + rows - 1`. إن كان الآخر قبل الأول فلا شيء.', '`first = Math.max(2, row)`, and the last one is `row + rows - 1`. If the last is before the first, there is nothing.')],
      `function touches({ sheet: where, row, col, rows, cols }, sheet, column) {
  const first = Math.max(2, row), last = row + rows - 1;
  return where === sheet && col <= column && column < col + cols && first <= last ? { first, count: last - first + 1 } : null;
}`),
    D(B('اكتب `inParts({ items, next, work, save, clock, limit, batch })`: اعمل من `next`، دفعة `batch` في كل مرة: ‏`work(part, next)` ثم `save(المكان الجديد)`. لا تبدأ دفعة إن مضى `limit` أو أكثر منذ البداية (`clock()`)، إلا الأولى: اعمل واحدة دائماً. أعد `{ next, done }`.', 'Write `inParts({ items, next, work, save, clock, limit, batch })`: work from `next` on, a `batch` at a time: `work(part, next)`, and then `save(the new place)`. Do not begin a batch if `limit` or more has passed since the beginning (`clock()`), apart from the first: always do one. Return `{ next, done }`.'),
      `function inParts({ items, next, work, save, clock, limit, batch }) {
  const start = clock();
  while (next < items.length && clock() - start < limit) {
    next += batch;
    save(next);
    work(items.slice(next, next + batch), next);
  }
  return { next, done: true };
}`,
      { test: `function go({ n = 10, next = 0, limit = 100, batch = 4, cost = 10, fail } = {}) { let time = 0; const log = []; const items = Array.from({ length: n }, (_, i) => i); let result; try { result = inParts({ items, next, limit, batch, clock: () => time, work: (part, at) => { time += cost; if (at === fail) throw new Error("x"); log.push([at, ...part]); }, save: at => log.push("save " + at) }); } catch { result = "error"; } return { result, log }; }
expect(go(), { result: { next: 10, done: true }, log: [[0, 0, 1, 2, 3], "save 4", [4, 4, 5, 6, 7], "save 8", [8, 8, 9], "save 10"] }, "ten in three batches, and the place never goes past the end");
expect(go({ cost: 60 }), { result: { next: 8, done: false }, log: [[0, 0, 1, 2, 3], "save 4", [4, 4, 5, 6, 7], "save 8"] }, "the time is over"); expect(go({ next: 8 }).log, [[8, 8, 9], "save 10"], "from the middle");
expect(go({ cost: 100 }).result, { next: 4, done: false }, "exactly the limit is over"); expect(go({ limit: 0 }).result.next, 4, "one batch always runs, or it would never get anywhere"); expect(go({ n: 0 }), { result: { next: 0, done: true }, log: [] }, "nothing to do"); expect(go({ fail: 4 }), { result: "error", log: [[0, 0, 1, 2, 3], "save 4"] }, "a mistake in a batch: its place is not saved");` },
      [B('أولاً `work`، ثم `next += part.length`، ثم `save(next)`.', 'First `work`, then `next += part.length`, and then `save(next)`.'), B('‏`do … while` تعمل مرة قبل أن تسأل. لكن اسأل أولاً إن كان هناك عمل أصلاً.', 'A `do … while` works once before it asks. But ask first whether there is any work at all.')],
      `function inParts({ items, next, work, save, clock, limit, batch }) {
  const start = clock();
  for (let first = true; next < items.length && (first || clock() - start < limit); first = false) {
    const part = items.slice(next, next + batch);
    work(part, next);
    next += part.length;
    save(next);
  }
  return { next, done: next >= items.length };
}`),
    D(B('اكتب `withLock(lock, ms, work, flush)`: إن لم يأتِ الدور فارمِ خطأ فيه `busy` ولا تعمل شيئاً. وإلا شغّل `work()` ثم `flush()`، وأعد نتيجة `work`. ويُفتح القفل دائماً بعد أن أخذته، ولو حدث خطأ. لا تفتح قفلاً ليس لك.', 'Write `withLock(lock, ms, work, flush)`: if your turn did not come, throw an error with `busy` in it and do nothing. Otherwise run `work()` and then `flush()`, and return the result of `work`. The lock is always opened after you got it, even after an error. Do not open a lock that is not yours.'),
      `function withLock(lock, ms, work, flush) {
  lock.tryLock(ms);
  const result = work();
  lock.releaseLock();
  flush();
  return result;
}`,
      { test: `function room(free, work) { const log = []; const lock = { tryLock: ms => { log.push("try " + ms); return free; }, releaseLock: () => { log.push("open"); } }; let result; try { result = withLock(lock, 500, () => { log.push("work"); return work(); }, () => { log.push("flush"); }); } catch (error) { result = "error: " + error.message; } return { result, log }; }
expect(room(true, () => 42), { result: 42, log: ["try 500", "work", "flush", "open"] }, "the order"); expect(room(true, () => { throw new Error("no sheet"); }), { result: "error: no sheet", log: ["try 500", "work", "open"] }, "a mistake in the work: the same message, and the lock is open");
const busy = room(false, () => 1); assert(/busy/i.test(busy.result), \`the message was “\${busy.result}”\`); expect(busy.log, ["try 500"], "not your turn: nothing was done, and nothing opened"); expect(room(true, () => 0).result, 0, "a zero is a result");` },
      [B('‏`if (!lock.tryLock(ms)) throw …` **قبل** `try`.', '`if (!lock.tryLock(ms)) throw …` comes **before** the `try`.'), B('داخل `try`: العمل ثم `flush` ثم `return`. وفي `finally`: الفتح.', 'Inside the `try`: the work, then the `flush`, then the `return`. In the `finally`: open it.')],
      `function withLock(lock, ms, work, flush) {
  if (!lock.tryLock(ms)) throw new Error("busy. Please try again in a minute");
  try {
    const result = work();
    flush();
    return result;
  } finally { lock.releaseLock(); }
}`),
    D(B('اكتب `minutesADay(triggers)`: ‏`triggers` قائمة `{ every, seconds }`: كل كم دقيقة، وكم ثانية يأخذ. أعد `{ minutes, normal, work, problems }`: مجموع دقائق اليوم، وهل يكفيه حساب عادي (90 دقيقة) وحساب عمل (360). و`problems`: رسالة لكل `every` تحت الساعة لا يقبله Google (المقبول 1 و5 و10 و15 و30)، وفيها الرقم.', 'Write `minutesADay(triggers)`: `triggers` is a list of `{ every, seconds }`: every how many minutes, and how many seconds it takes. Return `{ minutes, normal, work, problems }`: the minutes of a day together, whether a normal account (90 minutes) and a work account (360) are enough, and `problems`: a message for each `every` below an hour that Google does not take (it takes 1, 5, 10, 15 and 30), with the number in it.'),
      `function minutesADay(triggers) {
  const minutes = triggers.reduce((sum, { every, seconds }) => sum + every * seconds, 0);
  return { minutes, normal: minutes < 90, work: minutes < 360, problems: [] };
}`,
      { test: `expect(minutesADay([{ every: 5, seconds: 20 }]), { minutes: 96, normal: false, work: true, problems: [] }, "20 seconds every five minutes"); expect(minutesADay([{ every: 1440, seconds: 300 }, { every: 60, seconds: 30 }]), { minutes: 17, normal: true, work: true, problems: [] }, "once a day, and each hour");
expect(minutesADay([{ every: 1, seconds: 15 }]).work, true, "exactly 360 is allowed"); expect(minutesADay([{ every: 1, seconds: 16 }]).work, false, "384 minutes"); expect(minutesADay([]), { minutes: 0, normal: true, work: true, problems: [] }, "no triggers");
const { problems } = minutesADay([{ every: 7, seconds: 1 }, { every: 30, seconds: 1 }, { every: 120, seconds: 1 }, { every: 20, seconds: 1 }]); expect(problems.length, 2, "7 and 20"); assert(problems[0].includes("7") && problems[1].includes("20"), "the numbers are in the messages");` },
      [B('مرات اليوم: ‏`1440 / every`. والدقائق: المرات × الثواني ÷ 60.', 'Times a day: `1440 / every`. The minutes: times × seconds ÷ 60.'), B('الفحص لما تحت 60 فقط: ‏`every < 60 && ![1, 5, 10, 15, 30].includes(every)`.', 'The check is for those below 60 only: `every < 60 && ![1, 5, 10, 15, 30].includes(every)`.')],
      `function minutesADay(triggers) {
  const minutes = triggers.reduce((sum, { every, seconds }) => sum + (1440 / every) * seconds, 0) / 60;
  const problems = triggers.filter(({ every }) => every < 60 && ![1, 5, 10, 15, 30].includes(every)).map(({ every }) => \`Google does not take “every \${every} minutes”\`);
  return { minutes, normal: minutes <= 90, work: minutes <= 360, problems };
}`)
  ],
  code: [
    C(B('setup.gs: القائمة، والمواعيد، والعمل الطويل، والقفل', 'setup.gs: the menu, the triggers, the long job and the lock'), `// setup.gs. Names that end with _ are not shown to people

const TRIGGERS = [                                            // all triggers of the sheet in one place. Change them here, and click “Set up” again
  { name: "morning", make: one => one.everyDays(1).atHour(7) },
  { name: "sendNew", make: one => one.everyMinutes(10) },
];
function onOpen() {
  SpreadsheetApp.getUi().createMenu("Mokha").addItem("Check the orders", "checkOrders").addSeparator().addItem("Set up (shop account only)", "setUp").addToUi();
}
function setUp() {
  forPeople_(() => {
    const ours = new Set(TRIGGERS.map(one => one.name));
    for (const one of ScriptApp.getProjectTriggers()) if (ours.has(one.getHandlerFunction())) ScriptApp.deleteTrigger(one);
    for (const { name, make } of TRIGGERS) make(ScriptApp.newTrigger(name).timeBased()).create();
    return \`\${TRIGGERS.length} triggers run as \${Session.getEffectiveUser().getEmail()}\`;      // you only see the triggers of your own account
  });
}
function forPeople_(work) {
  const book = SpreadsheetApp.getActive();
  try { book.toast(work()); } catch (error) { console.error(error.stack || error.message); book.toast(\`It did not work: \${error.message}\`); }
}
function withLock_(work, ms = 20_000) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(ms)) throw new Error("busy. Please try again in a minute");
  try { const result = work(); SpreadsheetApp.flush(); return result; } finally { lock.releaseLock(); }
}
// work(part, place) for batch after batch. Returns true when all are done; if not, call it again with the next trigger: it goes on from there
function inParts_(key, items, batch, work, minutes = 4) {
  const start = Date.now(), store = PropertiesService.getScriptProperties();
  let next = Number(store.getProperty(key) ?? 0);
  for (let first = true; next < items.length && (first || Date.now() - start < minutes * 60_000); first = false) {
    const part = items.slice(next, next + batch);
    work(part, next);
    next += part.length;
    store.setProperty(key, String(next));
  }
  if (next < items.length) return false;
  store.deleteProperty(key);
  return true;
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('simple trigger', 'دالة باسم معروف تعمل وحدها، بلا أي إذن', 'a function with a known name that runs by itself, without any permission', 'onEdit is a simple trigger.'),
    W('installable trigger', 'موعد يُصنع مرة، ويعمل باسم صانعه', 'a trigger that is made once and runs as its maker', 'The report has an installable trigger at seven.'),
    W('script properties', 'درج صغير من النصوص يبقى بين التشغيلات', 'a small drawer of texts that stays from run to run', 'The last row is kept in the script properties.'),
    W('daily quota', 'نصيب اليوم من خدمة', 'the share of a service for one day', 'The daily quota of mails was used up.'),
    W('script lock', 'باب يدخله تشغيل واحد فقط', 'a door that only one run can go through', 'Take the script lock before you read the last number.'),
    W('private function', 'دالة لك، لا يراها الناس', 'a function for yourself, which people do not see', 'A name with an underscore at the end is a private function.')
  ],
  read: [
    R('Apps Script: simple triggers', 'https://developers.google.com/apps-script/guides/triggers', 'اقرأ قائمة الحدود: كل سطر منها قصة.', 'Read the list of restrictions: each line of it is a story.'),
    R('Apps Script: installable triggers', 'https://developers.google.com/apps-script/guides/triggers/installable', 'باسم من يعمل، ومتى، وماذا يحدث حين يفشل.', 'As whom it runs, when, and what happens if it fails.')
  ],
  challenge: B('ابنِ «عدّاد المخزون» في جدول: ورقة `Stock` (صنف وكمية)، وورقة `Moves` (وقت، وصنف، وتغيير). ضغطة من القائمة تأخذ كل الحركات الجديدة وتطبقها على المخزون، وتعلّم كل حركة بوقت التطبيق. الشروط: ضغطتان معاً لا تطبقان الحركة مرتين (جرّبها بـ`google.between`)، وكمية تصير تحت الصفر لا تُطبق ويُكتب السبب في صفها، وموعد كل عشر دقائق يفعل الأمر نفسه. ثم اصنع 3000 حركة، وتأكد أنها تنتهي ولو احتاجت أكثر من تشغيل. اكتب في ورقة: ماذا يحدث لو انقطع الكود بين تغيير المخزون وتعليم الحركة؟',
        'Build a “stock counter” in a sheet: a sheet `Stock` (an item and its number), and a sheet `Moves` (a time, an item, and a change). One click in the menu takes all new moves, applies them to the stock, and marks each move with the time. The conditions: two clicks at the same moment do not apply a move twice (try it with `google.between`), a number that would go below zero is not applied and the reason is written into its row, and a trigger every ten minutes does the same. Then make 3000 moves, and make sure that they get done, even if it takes more than one run. Write down on paper: what happens if the code is cut off between the change of the stock and the mark on the move?'),
  quiz: [
    T(B('كل ما في Properties نص. ماذا يُطبع؟\n\n```js\nconst stored = "9";\nconsole.log(stored + 1, Number(stored) + 1);\n```', 'Everything in Properties is a text. What is printed?\n\n```js\nconst stored = "9";\nconsole.log(stored + 1, Number(stored) + 1);\n```'), ['91 10'], B('نص زائد عدد لصق. حوّل إلى عدد عند القراءة، لا بعدها.', 'A text plus a number is gluing. Turn it into a number when you read it, and not later.'), {}),
    T(B('20 ثانية كل 5 دقائق. كم دقيقة في اليوم؟\n\n```js\nconst times = 24 * 60 / 5;\nconsole.log(times * 20 / 60);\n```', '20 seconds, every 5 minutes. How many minutes a day is that?\n\n```js\nconst times = 24 * 60 / 5;\nconsole.log(times * 20 / 60);\n```'), ['96'], B('288 مرة. وحصة الحساب العادي 90 دقيقة في اليوم.', '288 times. And the share of a normal account is 90 minutes a day.'), {}),
    T(B('قرأ الاثنان قبل أن يكتب أي منهما. ماذا يُطبع؟\n\n```js\nlet last = 41;\nconst a = last, b = last;\nlast = a + 1;\nlast = b + 1;\nconsole.log(last);\n```', 'Both of them read before either one wrote. What is printed?\n\n```js\nlet last = 41;\nconst a = last, b = last;\nlast = a + 1;\nlast = b + 1;\nconsole.log(last);\n```'), ['42'], B('طلبان، والرقم زاد واحداً. القراءة والكتابة يجب أن تكونا معاً داخل القفل.', 'Two orders, and the number went up by one. Reading and writing have to be inside the lock together.'), {}),
    Q(B('كتب n8n كلمة `sent` في خلية. ماذا تفعل `onEdit`؟', 'n8n wrote the word `sent` into a cell. What does `onEdit` do?'), [
      B('لا شيء: هي لتعديل إنسان', 'nothing: it is for changes by people'),
      B('تعمل كما لو كتبها إنسان', 'it runs as if a person had written it'),
      B('تعمل بعد دقيقة على الأكثر', 'it runs a minute later at most'),
      B('تعمل بلا `value`', 'it runs without a `value`')
    ], B('ما يكتبه كود أو API لا يوقظ `onEdit`. من يكتب بالكود يكمل العمل بنفسه.', 'What code or an API writes does not wake `onEdit`. Whoever writes with code finishes the work too.')),
    Q(B('لُصقت عشر خلايا معاً. ما `e.value`؟', 'Ten cells were pasted together. What is `e.value`?'), [
      '`undefined`',
      B('قائمة من عشر قيم', 'a list of ten values'),
      B('قيمة الخلية الأولى', 'the value of the first cell'),
      B('نص فيه فواصل', 'a text with commas')
    ], B('القيمة لخلية واحدة فقط. استعمل `range.getValues()` دائماً.', 'The value is there for a single cell only. Always use `range.getValues()`.')),
    Q(B('صنع سامي موعد التقرير، ثم صنعته هدى. ماذا يحدث كل صباح؟', 'Sami made the trigger of the report, and then Huda made it too. What happens each morning?'), [
      B('يخرج التقرير مرتين', 'the report goes out twice'),
      B('يعمل موعد هدى وحده', 'only the trigger of Huda runs'),
      B('يرفض Google الثاني', 'Google refuses the second one'),
      B('يعمل مرة باسم صاحب الجدول', 'it runs once, as the owner of the sheet')
    ], B('كل موعد لصاحبه، ولا يرى أحدهما موعد الآخر. اتفقوا على حساب واحد.', 'Each trigger belongs to its maker, and neither sees that of the other. Agree on one account.')),
    Q(B('‏`atHour(7)` و`everyDays(1)`. متى يعمل؟', '`atHour(7)` and `everyDays(1)`. When does it run?'), [
      B('بين 7 و8', 'between 7 and 8'),
      B('في 7:00:00 تماماً', 'at 7:00:00 exactly'),
      B('قبل 7 بقليل', 'shortly before 7'),
      B('كل 7 ساعات', 'every 7 hours')
    ], B('الساعة بداية المدى. إن احتجت إلى دقيقة معينة فهذا ليس المكان.', 'The hour is where the range begins. If you need a certain minute, this is not the place.')),
    Q(B('‏`lock.tryLock(10000);` في سطر وحده. ما الخطأ؟', '`lock.tryLock(10000);` is on a line of its own. What is wrong?'), [
      B('لم تُسأل عن جوابها', 'nobody asks for its answer'),
      B('الوقت قصير جداً للجداول', 'the time is much too short for sheets'),
      B('يجب أن تكون بعد `flush`', 'it has to come after `flush`'),
      B('لا شيء: ترمي خطأ وحدها', 'nothing: it throws an error by itself')
    ], B('قد تعيد `false`، فيكمل الكود بلا قفل. ‏`waitLock` هي التي ترمي.', 'It may be `false`, and the code goes on without the lock. It is `waitLock` that throws.')),
    O(B('رتّب كوداً يضيف طلباً برقم جديد.', 'Put in order code that adds an order with a new number.'), [
      B('خذ القفل', 'take the lock'),
      B('اقرأ آخر رقم', 'read the last number'),
      B('اكتب الصف الجديد', 'write the new row'),
      B('‏`SpreadsheetApp.flush()`', '`SpreadsheetApp.flush()`'),
      B('افتح القفل', 'open the lock'),
      B('أرسل الرسالة', 'send the message')
    ], B('القراءة داخل القفل، والرسالة خارجه: لا تُوقف الآخرين لأجل بريد.', 'The reading is inside the lock, and the message outside: do not hold up the others for a mail.'))
  ]
};
