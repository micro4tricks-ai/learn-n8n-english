// JavaScript week 22, day 1 — Apps Script: where the code lives and what is not there, the grid and its types, the price of each call, columns by name, and what a cell makes of what you write.
// Checked against the Apps Script documentation on 2027-01-02 (limits of the V8 runtime, types of getValues, batch operations). The examples run in google.mjs, a small model of our own; they were not run in a Google account.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الجدول من الداخل', 'The sheet from the inside'),
  goal: B('تكتب JavaScript يعمل داخل جدول Google: تقرأ الشبكة بأنواعها، وتخرج من الكود مرتين لا ألف مرة، وتجد العمود باسمه، وتكتب هاتفاً يبقى هاتفاً.',
        'You write JavaScript that runs inside a Google sheet: you read the grid and its types, leave your code twice and not a thousand times, find a column by its name, and write a phone that stays a phone.'),
  learn: [
    L(B('برنامج يسكن في جدول', 'A program that lives in a sheet'),
      B('كل صباح يفتح سامي جدول الطلبات في Google Sheets، ويجمع بيده، ويكتب المجموع في رسالة. لا خادم عند المتجر، ولا أحد يريد خادماً. لكن الجدول نفسه يستطيع أن يشغّل JavaScript.\n\nافتح أي جدول، ثم **Extensions ‏> Apps Script**. ما تكتبه هناك يعمل عند Google، لا على جهازك: يبقى يعمل وجهازك مغلق.\n\n**مكانان للكود:**\n\n- **مربوط بملف** (container-bound): يسكن داخل الجدول، ويذهب معه حين تنسخه. هذا ما نستعمله هذا الأسبوع.\n- **مستقل** (standalone): ملف وحده في Drive، ويفتح أي جدول برقمه.\n\n**اللغة هي التي تعرفها.** لكن الغرفة ليست Node ولا متصفحاً:\n\n| اعتدت على | هنا |\n|---|---|\n| `fetch` | `UrlFetchApp.fetch`، بلا `await` |\n| `setTimeout` | `Utilities.sleep`: يوقف كل شيء |\n| `URL`، و`TextEncoder`، و`crypto` | غير موجودة. بعضها في `Utilities` |\n| `import` و`export` | كل الملفات في **مكان واحد مشترك** |\n| `#private` و`static x = 0` في الأصناف | خطأ عند الحفظ |\n\n**ولا شيء ينتظر.** ‏`getValues` و`fetch` تعيدان الجواب مباشرة، والكود يقف حتى يصل. لا تكتب `async` هنا: لا تربح شيئاً.\n\n**وكل تشغيل يبدأ من الصفر.** ‏`let count = 0` في الأعلى تعود صفراً في كل مرة. ما تريد أن يبقى ضعه في خلية، أو في Properties (غداً).\n\n**وكيف تجرّب بلا حساب؟** في آخر هذه الصفحة ملف `google.mjs`: ‏Google صغيرة على جهازك، كتبناها من الوثائق. لم نقارنها بالحقيقية، فجرّب كودك مرة عند Google قبل أن تعتمد عليه.',
        'Each morning Sami opens the sheet of orders in Google Sheets, adds up by hand, and writes the total into a message. The shop has no server, and nobody wants one. But the sheet itself can run JavaScript.\n\nOpen any sheet, and then **Extensions > Apps Script**. What you write there runs at Google, and not on your computer: it goes on while yours is switched off.\n\n**There are two places for the code:**\n\n- **Bound to a file** (container-bound): it lives inside the sheet, and goes along when you copy it. That is what we use this week.\n- **Standalone**: a file of its own in Drive, which opens any sheet by its id.\n\n**The language is the one you know.** But the room is neither Node nor a browser:\n\n| You are used to | In here |\n|---|---|\n| `fetch` | `UrlFetchApp.fetch`, without an `await` |\n| `setTimeout` | `Utilities.sleep`: it stops everything |\n| `URL`, `TextEncoder`, `crypto` | not there. Some of it is in `Utilities` |\n| `import` and `export` | all files share **one place** |\n| `#private` and `static x = 0` in classes | an error when you save |\n\n**And nothing is waited for.** `getValues` and `fetch` give you the answer itself, and the code stands still until it is there. Do not write `async` here: you gain nothing.\n\n**And each run begins from nothing.** A `let count = 0` at the top is zero again each time. What has to stay goes into a cell, or into Properties (tomorrow).\n\n**And how do you try it without an account?** At the end of this page there is a file `google.mjs`: a small Google for your computer, which we wrote from the documentation. We did not compare it with the real one, so try your code once at Google before you rely on it.'),
      `import { makeGoogle } from "./google.mjs";

const sheets = { Orders: [["order", "total"], ["MK-1", 50], ["MK-2", 92], ["MK-3", 30]] };
const google = makeGoogle({ sheets });

const code = \`
let runs = 0;
function sumUp() {
  runs += 1;
  const sheet = SpreadsheetApp.getActive().getSheetByName("Orders");
  const totals = sheet.getDataRange().getValues().slice(1).map(([, total]) => total);
  return "run " + runs + ": " + totals.reduce((sum, n) => sum + n, 0) + " SAR";
}
function whatIsThere() {
  return [typeof fetch, typeof URL, typeof setTimeout, typeof process, typeof Map, typeof UrlFetchApp].join(" ");
}\`;
console.log(google.run(code, "sumUp"));
console.log(google.run(code, "sumUp"), "<- the variable began again");
console.log(google.run(code, "whatIsThere"));

// two files, and both have a VAT: they share one place
try { google.run({ "prices.gs": "const VAT = 0.15;", "report.gs": "const VAT = 15; function report() {}" }, "report"); } catch (error) { console.log(error.name + ":", error.message); }
try { google.run("class Box { #n = 1; get() { return this.#n; } } function open() {}", "open"); } catch (error) { console.log(error.name + ":", error.message); }`,
      B('نسخوا الجدول ليجرّبوا فيه. والكود المربوط نُسخ معه، وظل يرسل الرسائل إلى الزبائن الحقيقيين.', 'They made a copy of the sheet to try things in. The code that was bound to it was copied too, and went on writing to the real customers.'), { node: 1 }),
    L(B('شبكة من الصفوف', 'A grid of rows'),
      B('الجدول يعطيك شيئاً واحداً: **قائمة صفوف، وكل صف قائمة خلايا**.\n\n```js\nconst sheet = SpreadsheetApp.getActive().getSheetByName("Orders");\nconst values = sheet.getDataRange().getValues();      // [["order", "pieces"], ["MK-1", 2], …]\n```\n\n**العد يبدأ من مكانين مختلفين.** في الجدول الصف الأول 1. وفي القائمة 0. فالخلية `B3` هي `values[2][1]`. أغلب الأخطاء في أول يوم هي هذا.\n\n| تكتب | تأخذ |\n|---|---|\n| `sheet.getRange("A2:C10")` | بالاسم الذي يراه الناس |\n| `sheet.getRange(2, 1, 9, 3)` | من الصف 2، العمود 1: **9 صفوف و3 أعمدة** |\n| `sheet.getDataRange()` | كل ما فيه شيء |\n| `sheet.getLastRow()` | رقم آخر صف فيه شيء |\n| `sheet.getRange("B2:B")` | إلى **قاع الورقة**، ومعه مئات الخلايا الفارغة |\n\nفي السطر الثاني، الرقمان الأخيران **عدد**، لا مكان النهاية. ‏`getRange(2, 1, 10, 3)` تأخذ حتى الصف 11.\n\n**وما نوع ما في الخلية؟**\n\n| في الجدول | في الكود |\n|---|---|\n| عدد، أو مبلغ، أو 10% | `Number`: ‏`0.1` لا `"10%"` |\n| تاريخ، أو وقت | `Date` |\n| مربع اختيار | `true` أو `false` |\n| فارغة | `""`، لا `null` ولا `undefined` |\n| نص، ومنه هاتف | `String`، إن كُتب نصاً |\n\nوعمود واحد قد يحمل كل ذلك: 9 خلايا أعداد، وعاشرة كتب فيها أحدهم «كيسان». فافحص كما تعودت.\n\n**وما يراه الناس؟** ‏`getDisplayValues()` تعيد النص كما يظهر على الشاشة: `"1,250.00"`. جيدة للرسائل، وسيئة للحساب.',
        'A sheet gives you one thing: **a list of rows, and each row is a list of cells**.\n\n```js\nconst sheet = SpreadsheetApp.getActive().getSheetByName("Orders");\nconst values = sheet.getDataRange().getValues();      // [["order", "pieces"], ["MK-1", 2], …]\n```\n\n**The counting begins at two different places.** In the sheet the first row is 1. In the list it is 0. So the cell `B3` is `values[2][1]`. Most mistakes of the first day are this one.\n\n| You write | You get |\n|---|---|\n| `sheet.getRange("A2:C10")` | by the name that people see |\n| `sheet.getRange(2, 1, 9, 3)` | from row 2, column 1: **9 rows and 3 columns** |\n| `sheet.getDataRange()` | everything that has something in it |\n| `sheet.getLastRow()` | the number of the last row with something in it |\n| `sheet.getRange("B2:B")` | down to the **bottom of the sheet**, with hundreds of empty cells |\n\nIn the second line, the last two numbers are **how many**, and not where it ends. `getRange(2, 1, 10, 3)` goes down to row 11.\n\n**And what kind of thing is in a cell?**\n\n| In the sheet | In the code |\n|---|---|\n| a number, an amount, or 10% | a `Number`: `0.1`, and not `"10%"` |\n| a date, or a time | a `Date` |\n| a checkbox | `true` or `false` |\n| empty | `""`, and neither `null` nor `undefined` |\n| a text, such as a phone | a `String`, if it was written as a text |\n\nAnd one column may have all of them: nine cells with numbers, and a tenth in which somebody wrote “two bags”. So check, as you are used to.\n\n**And what do people see?** `getDisplayValues()` gives the text as it stands on the screen: `"1,250.00"`. It is good for messages, and bad for calculating.'),
      `import { makeGoogle } from "./google.mjs";

const google = makeGoogle({ sheets: { Orders: [["order", "pieces", "paid", "day"], ["MK-1", 2, true, new Date("2027-01-05T09:00:00+03:00")], ["MK-2", "two", "", ""], ["MK-3", 4, false, new Date("2027-01-05T21:30:00+03:00")]] } });
const code = \`
function look() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Orders");
  const values = sheet.getDataRange().getValues();
  console.log("B4 by its name:", sheet.getRange("B4").getValue(), "| in the list:", values[3][1]);
  console.log("rows:", values.length, "| last row:", sheet.getLastRow(), "| getRange(2, 1, 3, 2) is", sheet.getRange(2, 1, 3, 2).getA1Notation());
  for (const row of values.slice(1)) console.log(row.map(cell => cell instanceof Date ? "Date" : cell === "" ? "empty text" : typeof cell).join(", "));
  console.log("as people see it:", sheet.getRange("A2:D2").getDisplayValues()[0].join(" | "));

  const pieces = values.slice(1).map(row => row[1]);
  console.log("added up without a check:", pieces.reduce((sum, n) => sum + n, 0));
  const bad = values.findIndex((row, i) => i > 0 && !Number.isInteger(row[1]));
  console.log("row " + (bad + 1) + " of the sheet: pieces is “" + values[bad][1] + "”");
}\`;
google.run(code, "look");
console.log(google.logs.join("\\n"));`,
      B('كتب `getRange(2, 1, 100, 3)` وظن أنه يتوقف عند الصف 100. والصف 101 كان سطر المجموع، فتضاعف الرقم.', 'Somebody wrote `getRange(2, 1, 100, 3)` and thought that it stops at row 100. Row 101 was the line with the sum, and the number came out twice as large.'), { node: 1 }),
    L(B('كل سؤال له ثمن', 'Each question has a price'),
      B('اكتب حلقة على ألف صف، وفيها `getRange(i, 3).getValue()` ثم `setValue(…)`. ستنتظر دقائق، ثم قد يأتي: ‏`Exceeded maximum execution time`. الحد **ست دقائق** لكل تشغيل.\n\nالحساب في JavaScript يكاد لا يكلف شيئاً. الذي يكلف هو **كل مرة تخرج فيها من الكود**: إلى الجدول، أو إلى Gmail، أو إلى موقع. في وثائق Google مثال: تلوين عشرة آلاف خلية، واحدة بعد أخرى، أخذ نحو **70 ثانية**. ودفعة واحدة: **ثانية**.\n\n**القاعدة ثلاث خطوات:**\n\n```js\nconst range = sheet.getDataRange();\nconst values = range.getValues();                       // 1. read, once\nconst result = values.map(row => …);                    // 2. work in JavaScript\nsheet.getRange(2, 5, result.length, 1).setValues(result);   // 3. write, once\n```\n\n**والمستطيل يجب أن يطابق.** ‏`setValues` لا تقبل إلا الشكل نفسه:\n\n- عمود واحد من ثلاثة صفوف: `[["a"], ["b"], ["c"]]`، لا `["a", "b", "c"]`.\n- صف زائد أو ناقص: خطأ يقول العددين.\n- قائمة فارغة: ‏`getRange(2, 5, 0, 1)` خطأ أيضاً. اسأل `if (result.length)` أولاً.\n\n**واكتب ما حسبته أنت فقط.** قرأت الجدول كله ثم كتبته كله؟ في الثواني بينهما عدّل سامي خلية، فمحوتها. اكتب عمودك وحده.\n\n**وصيغ الناس:** ‏`getValues` تعطي **نتيجة** الصيغة. فإن كتبت الصف كاملاً، صارت `=B2*C2` رقماً ثابتاً، ولن تتغير بعد ذلك.',
        'Write a loop over a thousand rows with a `getRange(i, 3).getValue()` and then a `setValue(…)` in it. You will wait for minutes, and then you may see: `Exceeded maximum execution time`. The limit is **six minutes** for each run.\n\nCalculating in JavaScript costs next to nothing. What costs is **each time that you leave your code**: to the sheet, to Gmail, or to a website. In its documentation Google has an example: to colour ten thousand cells one by one took about **70 seconds**. All at once: **one second**.\n\n**The rule has three steps:**\n\n```js\nconst range = sheet.getDataRange();\nconst values = range.getValues();                       // 1. read, once\nconst result = values.map(row => …);                    // 2. work in JavaScript\nsheet.getRange(2, 5, result.length, 1).setValues(result);   // 3. write, once\n```\n\n**And the rectangle has to fit.** `setValues` takes only the same form:\n\n- One column of three rows is `[["a"], ["b"], ["c"]]`, and not `["a", "b", "c"]`.\n- A row too many or too few: an error that says both numbers.\n- An empty list: `getRange(2, 5, 0, 1)` is an error too. Ask `if (result.length)` first.\n\n**And write only what you worked out yourself.** You read the whole sheet and wrote the whole of it back? In the seconds between, Sami changed a cell, and you wiped it out. Write your own column only.\n\n**And the formulas of people:** `getValues` gives the **result** of a formula. So if you write the whole row back, `=B2*C2` becomes a fixed number, and never changes again.'),
      `import { makeGoogle } from "./google.mjs";

const rows = Array.from({ length: 300 }, (_, i) => [\`MK-\${i}\`, (i % 5) + 1, 25, ""]);
const code = \`
const sheet = () => SpreadsheetApp.getActive().getSheetByName("Orders");
function cellByCell() {
  const orders = sheet();
  for (let row = 2; row <= orders.getLastRow(); row += 1) orders.getRange(row, 4).setValue(orders.getRange(row, 2).getValue() * orders.getRange(row, 3).getValue());
}
function allAtOnce() {
  const [, ...rows] = sheet().getDataRange().getValues();
  const totals = rows.map(([, pieces, price]) => [pieces * price]);
  if (totals.length > 0) sheet().getRange(2, 4, totals.length, 1).setValues(totals);
}
function wrongForm() { sheet().getRange(2, 4, 3, 1).setValues([[1], [2]]); }
function noRows() { sheet().getRange(2, 4, 0, 1).setValues([]); }\`;

for (const way of ["cellByCell", "allAtOnce"]) {
  const google = makeGoogle({ sheets: { Orders: [["order", "pieces", "price", "total"], ...rows] } }), start = google.clock.time;
  google.run(code, way);
  console.log(way.padEnd(11), \`reads \${google.calls.read}, writes \${google.calls.write}, on the clock of the model \${(google.clock.time - start) / 1000} s, the last total \${google.grid("Orders").at(-1)[3]}\`);
}
const google = makeGoogle({ sheets: { Orders: [["order", "pieces", "price", "total"], ...rows] } });
for (const way of ["wrongForm", "noRows"]) try { google.run(code, way); } catch (error) { console.log(\`\${way}: \${error.message}\`); }`,
      B('كان يعمل في ثلاث ثوان على مئة صف. بعد سنة صارت الصفوف تسعة آلاف، فتوقف كل يوم في منتصف الطريق، عند صف مختلف.', 'It took three seconds with a hundred rows. A year later there were nine thousand, and each day it stopped halfway, at another row each time.'), { node: 1 }),
    L(B('العمود باسمه، لا برقمه', 'The column by its name, not its number'),
      B('كتبت `row[3]` لأن السعر في العمود الرابع. بعد شهر أضافت هدى عمود «ملاحظات» في المنتصف. الكود يعمل بلا خطأ، ويجمع الملاحظات.\n\nالجدول ليس لك وحدك. الناس يضيفون أعمدة وينقلونها. لكنهم نادراً ما يغيّرون **اسم** العمود. فاقرأ الأسماء من الصف الأول:\n\n```js\nconst [names, ...rows] = sheet.getDataRange().getValues();\nconst at = name => { const i = names.indexOf(name); if (i === -1) throw new Error(`There is no column “${name}”`); return i; };\n```\n\nوالأفضل: حوّل الشبكة إلى **سجلات**، كما فعلت مع CSV في الأسبوع 19. ومع كل سجل رقم صفه:\n\n```js\n{ row: 2, order: "MK-1", pieces: 2, price: 25 }\n```\n\n**لماذا `row`؟** لأنك ستحتاج إلى أن تكتب في الصف نفسه بعد أن تصفّي وترتّب. ومكانه في القائمة لم يعد يدل عليه.\n\n**ثلاث قواعد للصف الأول:**\n\n1. **قص المسافات** حول الاسم: `"pieces "` و`"pieces"` تبدوان سواء على الشاشة.\n2. **اسم غائب؟ توقف وقل أي اسم.** الأسوأ أن تكمل و`undefined` في كل صف.\n3. **اسم مرتين؟** توقف أيضاً. أيهما تقصد؟\n\n**والصفوف الفارغة:** الناس يتركون سطراً فارغاً ليرتاح النظر. تخطّه، لكن **بعد** أن تأخذ رقم الصف، وإلا كتبت في الصف الخطأ.\n\n**وإن رتّب أحدهم الجدول وأنت تعمل؟** رقم الصف يصير لطلب آخر. فقبل أن تكتب شيئاً مهماً اقرأ خانة `order` من جديد وتأكد أنها هي، أو اجعل عمرَ العمل ثواني معدودة.',
        'You wrote `row[3]`, for the price is in the fourth column. A month later Huda put a column “notes” in the middle. The code runs without an error, and adds up the notes.\n\nThe sheet is not yours alone. People add columns and move them. But they seldom change the **name** of a column. So read the names from the first row:\n\n```js\nconst [names, ...rows] = sheet.getDataRange().getValues();\nconst at = name => { const i = names.indexOf(name); if (i === -1) throw new Error(`There is no column “${name}”`); return i; };\n```\n\nBetter still: turn the grid into **records**, as you did with CSV in week 19. And each record has the number of its row:\n\n```js\n{ row: 2, order: "MK-1", pieces: 2, price: 25 }\n```\n\n**Why the `row`?** Because you will have to write into the same row after you have filtered and sorted. Its place in the list does not tell you any more.\n\n**Three rules for the first row:**\n\n1. **Cut off the spaces** around a name: `"pieces "` and `"pieces"` look the same on the screen.\n2. **A name is missing? Stop, and say which one.** The worst is to go on with an `undefined` in every row.\n3. **A name is there twice?** Stop as well. Which of them do you mean?\n\n**And empty rows:** people leave a line empty to rest their eyes. Step over it, but **after** you took the number of the row, or you will write into the wrong one.\n\n**And if somebody sorts the sheet while you work?** Then the number of the row belongs to another order. So before you write something important, read the field `order` again and make sure that it is the same, or keep the work to a few seconds.'),
      `import { makeGoogle } from "./google.mjs";

const code = \`
function toRecords(grid, needed) {
  const names = grid[0].map(name => String(name).trim());
  for (const name of needed) {
    const times = names.filter(one => one === name).length;
    if (times !== 1) throw new Error("the column “" + name + "” is there " + times + " times");
  }
  return grid.slice(1)
    .map((cells, i) => ({ row: i + 2, ...Object.fromEntries(names.map((name, c) => [name, cells[c]])) }))
    .filter(record => record[needed[0]] !== "");
}
function markLarge() {
  const sheet = SpreadsheetApp.getActive().getSheetByName("Orders");
  const grid = sheet.getDataRange().getValues(), orders = toRecords(grid, ["order", "total", "note"]);
  const column = grid[0].map(name => name.trim()).indexOf("note") + 1;
  for (const order of orders.filter(one => one.total > 90)) sheet.getRange(order.row, column).setValue("large");
  return orders.length + " orders";
}\`;
const before = { Orders: [["order", "total", "note"], ["MK-1", 50, ""], ["", "", ""], ["MK-2", 92, ""]] };
const moved = { Orders: [["note", "order", "branch", "total "], ["", "MK-1", "Olaya", 50], ["", "", "", ""], ["", "MK-2", "Malqa", 92]] };
for (const sheets of [before, moved]) {
  const google = makeGoogle({ sheets });
  console.log(google.run(code, "markLarge"), JSON.stringify(google.grid("Orders")));
}
try { makeGoogle({ sheets: { Orders: [["order", "sum", "note"], ["MK-1", 50, ""]] } }).run(code, "markLarge"); } catch (error) { console.log(error.message); }`,
      B('حذف أحدهم الصفوف الفارغة من القائمة قبل أن يحسب رقم الصف. ذهبت «دُفع» إلى الطلب الذي فوقه.', 'Somebody dropped the empty rows from the list before working out the number of the row. The word “paid” went to the order above it.'), { node: 1 }),
    L(B('الخلية تفهم ما كتبت', 'A cell makes sense of what you write'),
      B('كتبت الهاتف `"0501234567"` بـ`setValues`. في الجدول ظهر `501234567`. الصفر ضاع.\n\n**حين تكتب نصاً، تتصرف الخلية كأن إنساناً كتبه بيده.** تقرأه وتقرر ما هو:\n\n| تكتب | يصير |\n|---|---|\n| `"0501234567"` | العدد 501234567 |\n| `"00123"` | العدد 123 |\n| `"=A1+1"` | **صيغة تعمل** |\n| `"3-4"` أو `"1/2"` | تاريخ، في كثير من الإعدادات |\n| `"TRUE"` | القيمة `true` |\n\n**الحل الأول: قل للخلية إنها نص، قبل أن تكتب.** صيغة العرض `"@"` تعني «نص كما هو»:\n\n```js\nsheet.getRange(2, 4, rows.length, 1).setNumberFormat("@").setValues(phones);\n```\n\nالترتيب مهم: الصيغة أولاً. بعد الكتابة يكون الصفر قد ضاع.\n\n**والثاني للنص الغريب.** الاسم كتبه زبون في نموذج. وإن كان `=IMPORTXML(…)` فأنت الذي وضعت صيغته في جدول الشركة، وقد ترسل ما فيه إلى موقعه. كل نص من الخارج: عمود بصيغة `"@"`، أو علامة `\'` في أوله.\n\n**والتواريخ:** اكتب `Date`، لا نصاً. نص مثل `"05/01/2027"` يُقرأ 5 يناير في جدول، و1 مايو في آخر، حسب لغة الجدول. و`Date` لحظة واحدة، وتظهر بمنطقة الجدول.\n\n**ومنطقتان:** للجدول منطقة (File ‏> Settings)، وللكود منطقة (Project Settings). اجعلهما واحدة. وحين تحوّل تاريخاً إلى نص، قل المنطقة بنفسك:\n\n```js\nUtilities.formatDate(date, "Asia/Riyadh", "yyyy-MM-dd");\n```',
        'You wrote the phone `"0501234567"` with `setValues`. In the sheet there is `501234567`. The zero is gone.\n\n**When you write a text, the cell behaves as if a person had typed it.** It reads it, and decides what it is:\n\n| You write | It becomes |\n|---|---|\n| `"0501234567"` | the number 501234567 |\n| `"00123"` | the number 123 |\n| `"=A1+1"` | **a formula that runs** |\n| `"3-4"` or `"1/2"` | a date, with many settings |\n| `"TRUE"` | the value `true` |\n\n**The first answer: tell the cell that it is a text, before you write.** The number format `"@"` means “a text, as it is”:\n\n```js\nsheet.getRange(2, 4, rows.length, 1).setNumberFormat("@").setValues(phones);\n```\n\nThe order matters: the format comes first. After the writing, the zero is gone already.\n\n**The second is for the text of a stranger.** A customer wrote the name into a form. If it is `=IMPORTXML(…)`, it was you who put their formula into the sheet of the company, and it may send what is in there to their website. For each text from outside: a column with the format `"@"`, or a `\'` in front of it.\n\n**And dates:** write a `Date`, and not a text. A text such as `"05/01/2027"` is the 5th of January in one sheet and the 1st of May in another, as the language of the sheet says. A `Date` is one moment, and shows up in the zone of the sheet.\n\n**And there are two zones:** the sheet has one (File > Settings), and the code has one (Project Settings). Make them the same. And when you turn a date into a text, say the zone yourself:\n\n```js\nUtilities.formatDate(date, "Asia/Riyadh", "yyyy-MM-dd");\n```'),
      `import { makeGoogle } from "./google.mjs";

const google = makeGoogle({ sheets: { Customers: [["name", "phone", "code", "since"]] } });
const code = \`
const rows = [["Reem", "0501234567", "00123"], ["=1+1", "0507654321", "TRUE"]];
function careless() {
  SpreadsheetApp.getActive().getSheetByName("Customers").getRange(2, 1, 2, 3).setValues(rows);
}
function careful() {
  const range = SpreadsheetApp.getActive().getSheetByName("Customers").getRange(4, 1, 2, 3);
  range.setNumberFormat("@").setValues(rows);
}
function tooLate() {
  const range = SpreadsheetApp.getActive().getSheetByName("Customers").getRange(2, 1, 2, 3);
  range.setNumberFormat("@");
  return JSON.stringify(range.getValues());
}
function days() {
  const late = new Date("2027-01-05T22:30:00Z");
  return [Utilities.formatDate(late, "Asia/Riyadh", "yyyy-MM-dd HH:mm"), Utilities.formatDate(late, "America/New_York", "yyyy-MM-dd HH:mm"), late.toISOString().slice(0, 10)].join("  |  ");
}\`;
google.run(code, "careless");
google.run(code, "careful");
for (const row of google.grid("Customers").slice(1)) console.log(row.map(cell => JSON.stringify(cell)).join("  "));
console.log("the format came after:", google.run(code, "tooLate"));
console.log(google.run(code, "days"));`,
      B('كل هواتف الزبائن بلا صفر. ولم ينتبه أحد حتى رفضت خدمة الرسائل ألف رقم في صباح واحد.', 'All phones of the customers were without their zero. Nobody noticed until the message service refused a thousand numbers in one morning.'), { node: 1 })
  ],
  practice: [
    P('افتح جدولاً جديداً، ثم Extensions ‏> Apps Script، واكتب دالة تكتب اسمك في `A1`. شغّلها.', 'Open a new sheet, then Extensions > Apps Script, and write a function that writes your name into `A1`. Run it.', 'ما الذي يطلب Google موافقتك عليه؟ اقرأ قبل أن تضغط.', 'What does Google ask you to agree to? Read it before you click.'),
    P('اكتب في الجدول عدداً وتاريخاً و10% ومربع اختيار ونصاً، واترك خلية فارغة. اطبع `typeof` كل منها.', 'In the sheet, write a number, a date, 10%, a checkbox and a text, and leave one cell empty. Print the `typeof` of each.', 'أي واحد فاجأك؟', 'Which one surprised you?'),
    P('املأ 300 صف، واحسب العمود الرابع بالطريقتين: خلية خلية، ودفعة واحدة.', 'Fill 300 rows, and work out the fourth column in both ways: cell by cell, and all at once.', 'اقرأ المدة في صفحة Executions. كم ضعفاً؟', 'Read the time on the page Executions. How many times longer was it?'),
    P('اكتب `"0501234567"` في خلية عادية، ثم في خلية صيغتها `"@"`.', 'Write `"0501234567"` into a normal cell, and then into a cell with the format `"@"`.', 'انظر إلى جهة النص في الخلية: العدد في جهة، والنص في الأخرى.', 'Look at the side on which it stands in the cell: a number is on one side, and a text on the other.'),
    P('أضف عموداً في منتصف جدولك، وشغّل الكود الذي كتبته أمس.', 'Add a column in the middle of your sheet, and run the code that you wrote before.', 'هل اشتكى، أم أعطى رقماً خاطئاً بهدوء؟', 'Did it complain, or did it quietly give a wrong number?'),
    P('شغّل مثال الدرس الثالث على جهازك مع `google.mjs`، واجعل الصفوف 2000.', 'Run the example of lesson three on your computer with `google.mjs`, and make it 2000 rows.', 'ماذا حدث للطريقة الأولى؟ في أي صف توقفت؟', 'What happened to the first way? At which row did it stop?')
  ],
  drills: [
    D(B('اكتب `toRecords(grid, needed)`: الصف الأول أسماء (قص مسافاتها). أعد سجلاً لكل صف غير فارغ تماماً، وفيه `row`: رقمه في الجدول. إن غاب اسم من `needed` أو جاء مرتين فارمِ خطأ فيه الاسم.', 'Write `toRecords(grid, needed)`: the first row has the names (cut off their spaces). Return a record for each row that is not entirely empty, with `row`: its number in the sheet. If a name of `needed` is missing or there twice, throw an error that has the name in it.'),
      `function toRecords(grid, needed) {
  const [names, ...rows] = grid.filter(line => line.some(cell => cell !== ""));
  return rows.map((cells, i) => ({ row: i + 2, ...Object.fromEntries(names.map((name, c) => [name, cells[c]])) }));
}`,
      { test: `expect(toRecords([["order ", "pieces"], ["MK-1", 2], ["", ""], ["MK-2", 0]], ["order", "pieces"]), [{ row: 2, order: "MK-1", pieces: 2 }, { row: 4, order: "MK-2", pieces: 0 }], "an empty row in the middle");
expect(toRecords([["a", "b"], ["", 5]], ["a"]), [{ row: 2, a: "", b: 5 }], "a row that is only half empty"); expect(toRecords([["a"]], ["a"]), [], "only names");
for (const [grid, name] of [[[["order", "sum"], ["MK-1", 2]], "total"], [[["total", "order", "total"], [1, "MK-1", 2]], "total"]]) { let message = "no error"; try { toRecords(grid, ["order", "total"]); } catch (error) { message = error.message; } assert(message.includes(name), \`the message was “\${message}”\`); }
expect(toRecords([["a", "x", "x"], [1, 2, 3]], ["a"]).length, 1, "a name that you do not need may be there twice");` },
      [B('رقم الصف أولاً، ثم `filter`: ‏`.map((cells, i) => ({ cells, row: i + 2 }))`.', 'First the number of the row, and then the `filter`: `.map((cells, i) => ({ cells, row: i + 2 }))`.'), B('لكل اسم مطلوب: ‏`names.filter(one => one === name).length !== 1` خطأ.', 'For each name that is needed: `names.filter(one => one === name).length !== 1` is a mistake.')],
      `function toRecords(grid, needed) {
  const names = grid[0].map(name => String(name).trim());
  for (const name of needed) {
    const times = names.filter(one => one === name).length;
    if (times !== 1) throw new Error(\`the column “\${name}” is there \${times} times\`);
  }
  return grid.slice(1).map((cells, i) => ({ cells, row: i + 2 })).filter(({ cells }) => cells.some(cell => cell !== ""))
    .map(({ cells, row }) => ({ row, ...Object.fromEntries(names.map((name, c) => [name, cells[c]])) }));
}`),
    D(B('اكتب `toGrid(records, names)`: أعد شبكة جاهزة لـ`setValues`: كل صف بترتيب `names`. خانة غائبة أو `null` تصير `""`. والصفر و`false` يبقيان. وسجل فيه خانة ليست في `names` يرمي خطأ فيه اسمها (اترك `row`).', 'Write `toGrid(records, names)`: return a grid that is ready for `setValues`: each row in the order of `names`. A missing field or a `null` becomes `""`. A zero and a `false` stay. A record with a field that is not in `names` throws an error with its name in it (leave out `row`).'),
      `function toGrid(records, names) {
  return records.map(record => Object.values(record).map(value => value || ""));
}`,
      { test: `expect(toGrid([{ b: 2, a: 1 }, { a: 0, b: false }], ["a", "b"]), [[1, 2], [0, false]], "the order of the names, a zero and a false");
expect(toGrid([{ a: 1 }, { a: null, b: undefined }], ["a", "b", "c"]), [[1, "", ""], ["", "", ""]], "missing ones are empty texts"); expect(toGrid([{ row: 7, a: 1 }], ["a"]), [[1]], "the row is no column"); expect(toGrid([], ["a"]), [], "no records");
let message = "no error"; try { toGrid([{ a: 1 }, { a: 2, totl: 5 }], ["a", "total"]); } catch (error) { message = error.message; } assert(message.includes("totl"), \`the message was “\${message}”\`);` },
      [B('الصف يُبنى من الأسماء: ‏`names.map(name => record[name] ?? "")`.', 'A row is built from the names: `names.map(name => record[name] ?? "")`.'), B('قبل ذلك: ‏`Object.keys(record).find(key => key !== "row" && !names.includes(key))`.', 'Before that: `Object.keys(record).find(key => key !== "row" && !names.includes(key))`.')],
      `function toGrid(records, names) {
  return records.map(record => {
    const strange = Object.keys(record).find(key => key !== "row" && !names.includes(key));
    if (strange) throw new Error(\`there is no column “\${strange}”\`);
    return names.map(name => record[name] ?? "");
  });
}`),
    D(B('اكتب `blocks(changes)`: ‏`changes` قائمة `{ row, value }` بأي ترتيب. أعد أقل عدد من الكتابات: كتل من صفوف متتالية `{ row, values }`، و`values` شبكة بعمود واحد. إن تكرر الصف فالقيمة الأخيرة هي الصحيحة.', 'Write `blocks(changes)`: `changes` is a list of `{ row, value }` in any order. Return as few writes as possible: blocks of rows that follow each other, `{ row, values }`, where `values` is a grid of one column. If a row comes twice, its last value is the right one.'),
      `function blocks(changes) {
  return changes.map(({ row, value }) => ({ row, values: [[value]] }));
}`,
      { test: `expect(blocks([{ row: 5, value: "c" }, { row: 2, value: "a" }, { row: 3, value: "b" }]), [{ row: 2, values: [["a"], ["b"]] }, { row: 5, values: [["c"]] }], "two blocks");
expect(blocks([{ row: 2, value: 1 }, { row: 3, value: 2 }, { row: 2, value: 9 }]), [{ row: 2, values: [[9], [2]] }], "a row that comes twice"); expect(blocks([]), [], "nothing to write");
expect(blocks([{ row: 10, value: "x" }, { row: 9, value: "y" }, { row: 2, value: "z" }]).map(one => one.row), [2, 9], "by number, and not as texts");
const many = Array.from({ length: 1000 }, (_, i) => ({ row: i + 2, value: i })); expect(blocks(many).length, 1, "a thousand rows in one write"); const given = [{ row: 3, value: 1 }, { row: 2, value: 2 }]; blocks(given); expect(given[0].row, 3, "the given list stays as it is");` },
      [B('‏`new Map(changes.map(one => [one.row, one.value]))` تبقي القيمة الأخيرة. ثم رتّب بالعدد.', '`new Map(changes.map(one => [one.row, one.value]))` keeps the last value. Then sort by number.'), B('الصف يكمل الكتلة إن كان `row === last.row + last.values.length`.', 'A row goes on with the block if `row === last.row + last.values.length`.')],
      `function blocks(changes) {
  const result = [];
  for (const [row, value] of [...new Map(changes.map(one => [one.row, one.value]))].sort(([a], [b]) => a - b)) {
    const last = result.at(-1);
    if (last && row === last.row + last.values.length) last.values.push([value]);
    else result.push({ row, values: [[value]] });
  }
  return result;
}`),
    D(B('اكتب `columnName(n)`: ‏1 هو `A`، و26 هو `Z`، و27 هو `AA`. و`columnNumber(name)` عكسها.', 'Write `columnName(n)`: 1 is `A`, 26 is `Z` and 27 is `AA`. And `columnNumber(name)` does the opposite.'),
      `function columnName(n) {
  return String.fromCharCode(64 + n);
}
function columnNumber(name) {
  return name.charCodeAt(0) - 64;
}`,
      { test: `expect([1, 2, 26, 27, 52, 53, 702, 703].map(columnName), ["A", "B", "Z", "AA", "AZ", "BA", "ZZ", "AAA"], "names"); expect(["A", "Z", "AA", "BA", "ZZ", "AAA"].map(columnNumber), [1, 26, 27, 53, 702, 703], "numbers");
assert(Array.from({ length: 1000 }, (_, i) => i + 1).every(n => columnNumber(columnName(n)) === n), "there and back for 1 to 1000"); expect(columnNumber("aa"), 27, "small letters");` },
      [B('الحرف الأخير: ‏`(n - 1) % 26`. والباقي: ‏`Math.floor((n - 1) / 26)`، إلى أن يصير صفراً.', 'The last letter: `(n - 1) % 26`. What is left: `Math.floor((n - 1) / 26)`, until it is zero.'), B('في العكس: ‏`n * 26 + letter`، حرفاً بعد حرف.', 'The other way: `n * 26 + letter`, letter by letter.')],
      `function columnName(n) {
  return n === 0 ? "" : columnName(Math.floor((n - 1) / 26)) + String.fromCharCode(65 + (n - 1) % 26);
}
function columnNumber(name) {
  return [...name.toUpperCase()].reduce((n, letter) => n * 26 + letter.charCodeAt(0) - 64, 0);
}`),
    D(B('اكتب `formats(grid)`: أعد شبكة بالشكل نفسه لـ`setNumberFormats`: ‏`"@"` لكل نص **قد تغيّره** الخلية: يبدأ بـ`=`، أو كله أرقام (ومعها نقطة أو `-` أو `/` أو `:`)، أو `TRUE`/`FALSE` بأي حروف. ولغيره `"General"`، ومنه الأعداد والتواريخ والفارغ.', 'Write `formats(grid)`: return a grid of the same form for `setNumberFormats`: `"@"` for each text that a cell **might change**: it begins with a `=`, or is all digits (with a dot, a `-`, a `/` or a `:` among them), or is `TRUE`/`FALSE` in any letters. All else is `"General"`, such as numbers, dates and empty ones.'),
      `function formats(grid) {
  return grid.map(row => row.map(cell => (Number.isNaN(Number(cell)) ? "General" : "@")));
}`,
      { test: `const one = cell => formats([[cell]])[0][0];
for (const text of ["0501234567", "00123", "=1+1", "3-4", "1/2", "05/01/2027", "12:30", "TRUE", "false", "-5", "2.50", " 7 "]) expect(one(text), "@", \`“\${text}”\`);
for (const cell of [501234567, 0, true, new Date(0), "", "MK-1042", "Reem", "7 bags", "a=b", "-", "True story"]) expect(one(cell), "General", typeof cell === "string" ? \`“\${cell}”\` : "no text");
expect(formats([["a", "01"], [1, "x"]]), [["General", "@"], ["General", "General"]], "the form of the grid");` },
      [B('أولاً: ‏`typeof cell !== "string"` هي `"General"`.', 'First: `typeof cell !== "string"` is `"General"`.'), B('النمط: ‏`/^\\s*(=.*|[\\d.\\/:-]*\\d[\\d.\\/:-]*|true|false)\\s*$/is`: رقم واحد على الأقل.', 'The pattern: `/^\\s*(=.*|[\\d.\\/:-]*\\d[\\d.\\/:-]*|true|false)\\s*$/is`: at least one digit.')],
      `function formats(grid) {
  const changes = /^\\s*(=.*|[\\d.\\/:-]*\\d[\\d.\\/:-]*|true|false)\\s*$/is;
  return grid.map(row => row.map(cell => (typeof cell === "string" && changes.test(cell) ? "@" : "General")));
}`)
  ],
  code: [
    C(B('google.mjs: ‏Google صغيرة على جهازك', 'google.mjs: a small Google on your computer'), `// google.mjs: a small Google for your computer, to try Apps Script code without an account.
// Written from the documentation (January 2027), and not compared with the real Google. It knows one spreadsheet, mail, files, documents, one calendar, properties, cache, lock, triggers and UrlFetchApp. What it cannot show: real speed, permissions that people click, and everything that is not in this file.
import { createHash, createHmac, randomUUID } from "node:crypto";
import vm from "node:vm";

const SIX_MINUTES = 360_000, HALF_A_MINUTE = 30_000, CALL = 100;         // each question to a service takes 100 ms of the clock in here
const plain = (text, set) => { if (typeof text !== "string") return Buffer.from(text); if (set !== "UTF_8" && /[^\\x00-\\x7f]/.test(text)) throw new Error("The room: this text has letters outside of ASCII. Say which character set: Utilities.Charset.UTF_8"); return text; };
const isDate = value => Object.prototype.toString.call(value) === "[object Date]";
const letters = n => (n > 26 ? letters(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + (n - 1) % 26);
const column = text => [...text].reduce((n, letter) => n * 26 + letter.charCodeAt(0) - 64, 0);

export function formatDate(date, zone, pattern) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).formatToParts(date).map(one => [one.type, one.value]));
  return pattern.replace(/yyyy|MM|dd|HH|mm|ss|'([^']*)'/g, (key, text) => text ?? { yyyy: parts.year, MM: parts.month, dd: parts.day, HH: parts.hour, mm: parts.minute, ss: parts.second }[key]);
}
function understood(value, format) {                                     // what a cell makes of what you write into it
  if (value === undefined) throw new Error("The room: you write undefined into a cell. Write \\"\\" if you mean an empty one");
  if (value === null) return "";
  if (isDate(value)) return new Date(value.getTime());
  if (typeof value !== "string" || format === "@") return value;
  if (value.startsWith("=")) return { formula: value };
  if (/^-?\\d+(\\.\\d+)?$/.test(value.trim())) return Number(value);       // "0501234567" becomes 501234567
  if (/^(true|false)$/i.test(value)) return value.toLowerCase() === "true";
  return value;
}

export function makeGoogle({ sheets = {}, now = new Date(), zone = "Asia/Riyadh", me = "huda@mokha.test", properties = {}, mailsLeft = 100, answer = () => ({ status: 200, body: "{}" }), lockedUntil = 0, inbox = [], files = {}, events = [], fetchTime = 300 } = {}) {
  const clock = { time: +now }, grids = new Map(), formats = new Map(), cache = new Map(), notes = [];
  const google = { calls: { read: 0, write: 0, fetch: 0 }, mails: [], drafts: [], alerts: [], logs: [], triggers: [], requests: [], properties: new Map(Object.entries(properties)), menu: [], clock, mailsLeft };
  for (const [name, grid] of Object.entries(sheets)) grids.set(name, grid.map(line => [...line]));
  let limit = Infinity, limited = false, holder = null, RoomDate = Date;
  const others = () => { if (!holder && google.between) { const run = google.between; google.between = null; run(); } };   // google.between = () => …: what somebody else does, right after your next read

  const spend = (ms = CALL) => { clock.time += ms; if (clock.time > limit) throw new Error("Exceeded maximum execution time"); };
  const needsYes = what => { if (limited) throw new Error(\`You do not have permission to call \${what}\`); };   // simple triggers run without any permission

  const shown = value => (isDate(value) ? formatDate(value, zone, "yyyy-MM-dd") : value?.formula ? \`(\${value.formula})\` : value === true ? "TRUE" : value === false ? "FALSE" : String(value));
  function makeRange(sheet, row, col, rows, cols) {
    for (const [n, what] of [[row, "starting row"], [col, "starting column"], [rows, "number of rows"], [cols, "number of columns"]]) if (!(n >= 1)) throw new Error(\`The \${what} \${what.startsWith("number") ? "in the range must be at least 1" : "of the range is too small"}.\`);
    const grid = grids.get(sheet.getName()), key = (r, c) => \`\${sheet.getName()}!\${r}:\${c}\`;
    const all = read => Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => read(grid[row - 1 + r]?.[col - 1 + c] ?? "", row + r, col + c)));
    const put = values => values.forEach((line, r) => line.forEach((value, c) => {
      while (grid.length < row + r) grid.push([]);
      const target = grid[row - 1 + r]; while (target.length < col + c) target.push("");
      target[col - 1 + c] = understood(value, formats.get(key(row + r, col + c)));
    }));
    const range = {
      getRow: () => row, getColumn: () => col, getNumRows: () => rows, getNumColumns: () => cols, getLastRow: () => row + rows - 1, getLastColumn: () => col + cols - 1, getSheet: () => sheet,
      getA1Notation: () => \`\${letters(col)}\${row}\${rows * cols > 1 ? \`:\${letters(col + cols - 1)}\${row + rows - 1}\` : ""}\`,
      getValues() { google.calls.read += 1; spend(); const values = all(value => (isDate(value) ? new RoomDate(+value) : value?.formula ? \`(\${value.formula})\` : value)); others(); return values; },
      getDisplayValues() { google.calls.read += 1; spend(); return all(shown); },
      getValue: () => range.getValues()[0][0], getDisplayValue: () => range.getDisplayValues()[0][0],
      setValues(values) {
        if (values.length !== rows) throw new Error(\`The number of rows in the data does not match the number of rows in the range. The data has \${values.length} but the range has \${rows}.\`);
        const wrong = values.find(line => line.length !== cols);
        if (wrong) throw new Error(\`The number of columns in the data does not match the number of columns in the range. The data has \${wrong.length} but the range has \${cols}.\`);
        google.calls.write += 1; spend(); put(values); return range;
      },
      setValue(value) { google.calls.write += 1; spend(); put(Array.from({ length: rows }, () => Array(cols).fill(value))); return range; },
      setNumberFormat(format) { google.calls.write += 1; spend(); all((_, r, c) => formats.set(key(r, c), format)); return range; },
      clearContent() { google.calls.write += 1; spend(); put(Array.from({ length: rows }, () => Array(cols).fill(""))); return range; },
      setNote(text) { google.calls.write += 1; spend(); notes.push({ at: \`\${sheet.getName()}!\${range.getA1Notation()}\`, text }); return range; },
      setBackground() { google.calls.write += 1; spend(); return range; },
    };
    return range;
  }
  function makeSheet(name) {
    const used = () => grids.get(name).map(line => line.findLastIndex(cell => cell !== "") + 1);
    const sheet = {
      getName: () => name, getLastRow: () => used().findLastIndex(n => n > 0) + 1, getLastColumn: () => Math.max(0, ...used()),
      getRange(first, col, rows = 1, cols = 1) {
        if (typeof first === "number") return makeRange(sheet, first, col, rows, cols);
        const [, a, b, c, e] = String(first).toUpperCase().match(/^([A-Z]+)(\\d+)?(?::([A-Z]+)(\\d+)?)?$/) ?? [], d = e ?? (c ? String(Math.max(1000, sheet.getLastRow())) : b);   // "B2:B" goes down to the last row of the sheet, and not of the data
        if (!a) throw new Error("Range not found");
        return makeRange(sheet, Number(b ?? 1), column(a), Number(d) - Number(b ?? 1) + 1, column(c ?? a) - column(a) + 1);
      },
      getDataRange: () => makeRange(sheet, 1, 1, Math.max(1, sheet.getLastRow()), Math.max(1, sheet.getLastColumn())),
      appendRow(line) { makeRange(sheet, sheet.getLastRow() + 1, 1, 1, line.length).setValues([line]); return sheet; },
      deleteRow(n) { google.calls.write += 1; spend(); grids.get(name).splice(n - 1, 1); return sheet; },
      clearContents() { google.calls.write += 1; spend(); grids.set(name, []); return sheet; },
      setFrozenRows: () => sheet,
    };
    return sheet;
  }
  const book = {
    getSheetByName: name => (grids.has(name) ? makeSheet(name) : null), getSheets: () => [...grids.keys()].map(makeSheet), getSpreadsheetTimeZone: () => zone, getUrl: () => "https://docs.google.test/orders", getId: () => "orders",
    insertSheet(name) { if (grids.has(name)) throw new Error(\`A sheet with the name "\${name}" already exists. Please enter another name.\`); grids.set(name, []); return makeSheet(name); },
    toast: text => { google.alerts.push(text); },
  };
  const menu = title => { const items = [], one = { addItem: (text, name) => { items.push([text, name]); return one; }, addSeparator: () => one, addToUi: () => { google.menu.push({ title, items }); } }; return one; };
  const store = { getProperty: key => google.properties.get(key) ?? null, getProperties: () => Object.fromEntries(google.properties), getKeys: () => [...google.properties.keys()], deleteProperty: key => { google.properties.delete(key); return store; }, setProperties: all => { Object.entries(all).forEach(([key, value]) => store.setProperty(key, value)); return store; },
    setProperty(key, value) { if (Buffer.byteLength(String(value)) > 9 * 1024) throw new Error("Argument too large: value"); spend(20); google.properties.set(key, String(value)); return store; } };
  const box = { get: key => (cache.get(key)?.until > clock.time ? cache.get(key).value : null), remove: key => { cache.delete(key); }, put(key, value, seconds = 600) { if (Buffer.byteLength(value) > 100 * 1024) throw new Error("Argument too large: value"); cache.set(key, { value: String(value), until: clock.time + Math.min(seconds, 21_600) * 1000 }); } };
  const lock = () => { let mine = false; const one = { tryLock(ms) { if (lockedUntil > clock.time + ms) { clock.time += ms; return false; } clock.time = Math.max(clock.time, lockedUntil); mine = true; holder = one; return true; }, waitLock(ms) { if (!one.tryLock(ms)) throw new Error("Lock timeout: another process was holding the lock for too long."); }, hasLock: () => mine, releaseLock: () => { mine = false; holder = null; others(); } }; return one; };

  function ask(request) {
    const { url, method = "get", headers = {}, contentType = "application/x-www-form-urlencoded", payload, muteHttpExceptions = false } = typeof request === "string" ? { url: request } : request;
    const form = typeof payload === "object" && payload !== null ? new URLSearchParams(payload).toString() : payload;
    const sent = { url, method: method.toUpperCase(), headers: { ...headers }, contentType, body: form }; google.requests.push(sent); google.calls.fetch += 1;
    const { status = 200, body = "", headers: back = {} } = answer(sent);
    if (status >= 400 && !muteHttpExceptions) throw new Error(\`Request failed for \${new URL(url).origin} returned code \${status}. Truncated server response: \${(typeof body === "string" ? body : JSON.stringify(body)).slice(0, 100)} (use muteHttpExceptions option to examine full response)\`);
    return { getResponseCode: () => status, getContentText: () => (typeof body === "string" ? body : JSON.stringify(body)), getAllHeaders: () => back, getHeaders: () => back };
  }
  const mail = (list, max) => (to, subject, body, options = {}) => {
    const one = typeof to === "object" ? to : { to, subject, body, ...options }, people = String(one.to).split(",").length;
    needsYes("MailApp.sendEmail"); spend();
    if (max && people > google.mailsLeft) throw new Error("Service invoked too many times for one day: email.");
    if (max) google.mailsLeft -= people;
    list.push(one);
  };
  function newTrigger(handler) {
    const one = { id: randomUUID(), handler, every: 0, hour: null, next: 0 };
    const build = { timeBased: () => build, everyMinutes(n) { if (![1, 5, 10, 15, 30].includes(n)) throw new Error("The value you passed to everyMinutes was invalid. It must be one of 1, 5, 10, 15 or 30."); one.every = n * 60_000; return build; }, everyHours: n => { one.every = n * 3_600_000; return build; }, everyDays: n => { one.every = n * 86_400_000; return build; }, atHour: hour => { one.hour = hour; return build; }, nearMinute: () => build, inTimezone: () => build, after: ms => { one.next = clock.time + ms; return build; },
      create() {
        if (google.triggers.length >= 20) throw new Error("This script has too many triggers. Triggers must be deleted from the script before more can be added.");
        if (one.every) { one.next = clock.time + one.every; if (one.hour !== null) for (one.next = clock.time; Number(formatDate(one.next, zone, "HH")) !== one.hour;) one.next += 600_000; }
        google.triggers.push(one); return asTrigger(one);
      } };
    return build;
  }
  const asTrigger = one => ({ getHandlerFunction: () => one.handler, getUniqueId: () => one.id, one });


  // mail. The search knows from:, subject:, label:, is:unread, has:attachment, newer_than:3d, and a minus in front of each
  const labels = new Map(), blob = ({ name, type = "text/plain", text = "" }) => { const one = { getName: () => name, setName: other => blob({ name: other, type, text }), getContentType: () => type, getDataAsString: () => text, getBytes: () => [...Buffer.from(text)], getAs: other => blob({ name: name.replace(/(\\.\\w+)?$/, ".pdf"), type: other, text }), getBlob: () => one, copyBlob: () => one }; return one; };
  let letterId = 0;
  function makeThread(list) {
    const marks = new Set(), messages = [], newest = () => Math.max(...messages.map(one => +one.getDate()));
    const add = letter => {
      const id = \`m\${letterId += 1}\`, date = new Date(letter.date ?? clock.time); let unread = letter.unread !== false;
      (letter.labels ?? []).forEach(name => { marks.add(name); labels.set(name, true); });
      const message = { getId: () => id, getFrom: () => letter.from, getSubject: () => letter.subject, getPlainBody: () => letter.body ?? "", getBody: () => letter.body ?? "", getDate: () => new Date(date), isUnread: () => unread, markRead: () => { unread = false; return message; }, getAttachments: () => (letter.files ?? []).map(blob), getThread: () => thread, letter,
        createDraftReply: (body, options = {}) => { needsYes("GmailApp"); spend(); google.drafts.push({ to: letter.from, subject: \`Re: \${letter.subject}\`, body, ...options }); } };
      messages.push(message);
    };
    const thread = { getId: () => \`t\${threads.indexOf(thread) + 1}\`, getMessages: () => { spend(); return [...messages]; }, getMessageCount: () => messages.length, getFirstMessageSubject: () => messages[0].getSubject(), getLastMessageDate: () => new Date(newest()), getLabels: () => [...marks].map(asLabel), addLabel: label => { spend(); marks.add(label.getName()); return thread; }, removeLabel: label => { spend(); marks.delete(label.getName()); return thread; }, markRead: () => { messages.forEach(one => one.markRead()); return thread; }, messages, marks, add, newest };
    list.forEach(add); return thread;
  }
  const asLabel = name => ({ getName: () => name });
  function search(query, start = 0, max = 500) {
    needsYes("GmailApp.search"); spend();
    const tests = [...query.matchAll(/(-?)(\\w+):("[^"]*"|\\S+)|(\\S+)/g)].map(([, minus, key, value, word]) => {
      const text = (value ?? word).replaceAll('"', "").toLowerCase();
      const some = test => ({ messages }) => messages.some(test);                 // a thread is found if one of its messages fits
      const test = { from: some(one => one.getFrom().toLowerCase().includes(text)), subject: some(one => one.getSubject().toLowerCase().includes(text)), label: ({ marks }) => [...marks].some(name => name.toLowerCase().replaceAll(/[ /]/g, "-") === text.replaceAll(/[ /]/g, "-")), is: some(one => one.isUnread() === (text === "unread")), has: some(one => one.getAttachments().length > 0), newer_than: some(one => one.getDate() > clock.time - parseInt(text) * 86_400_000) }[key] ?? some(one => \`\${one.getSubject()} \${one.getPlainBody()}\`.toLowerCase().includes(text));
      return one => test(one) !== (minus === "-");
    });
    return threads.filter(one => tests.every(test => test(one))).sort((a, b) => b.newest() - a.newest()).slice(start, start + max);
  }
  const threads = []; inbox.forEach(one => threads.push(makeThread([one].flat())));      // a list is one thread with several messages
  google.arrive = (letter, place) => { if (place === undefined) threads.push(makeThread([letter])); else threads[place].add(letter); };

  // files: a folder is a name, and two files may have the same name. A document is a file with a text
  const shelf = [], folders = new Map();
  const walk = list => { let i = 0; return { hasNext: () => i < list.length, next: () => { if (i >= list.length) throw new Error("Cannot retrieve the next object: iterator has reached the end."); return list[i++]; } }; };
  function makeFile(folder, name, text, type) {
    const data = { id: \`f\${shelf.length + 1}\`, folder, name, text, type, trashed: false }, one = { getId: () => data.id, getName: () => data.name, setName: other => { data.name = other; return one; }, getUrl: () => \`https://drive.google.test/\${data.id}\`, getMimeType: () => type, getBlob: () => blob(data), getAs: other => blob({ ...data, type: other, name: \`\${data.name}.pdf\` }), isTrashed: () => data.trashed, setTrashed: yes => { data.trashed = yes; return one; }, moveTo: to => { data.folder = to.getName(); return one; },
      makeCopy: (other = \`Copy of \${data.name}\`, to) => { spend(); return makeFile(to?.getName() ?? data.folder, other, data.text, type); }, data };
    shelf.push(one); return one;
  }
  function makeFolder(name) {
    if (!folders.has(name)) { const inside = () => shelf.filter(one => one.data.folder === name && !one.data.trashed); folders.set(name, { getName: () => name, getId: () => name, getUrl: () => \`https://drive.google.test/\${name}\`, getFiles: () => walk(inside()), getFilesByName: other => { spend(); return walk(inside().filter(one => one.data.name === other)); }, createFile: (what, text, type) => { spend(); return typeof what === "string" ? makeFile(name, what, text, type ?? "text/plain") : makeFile(name, what.getName(), what.getDataAsString(), what.getContentType()); } }); }
    return folders.get(name);
  }
  for (const [path, text] of Object.entries(files)) { const [folder, name] = path.split("/"); makeFolder(folder); makeFile(folder, name, text, "application/vnd.google-apps.document"); }
  const byId = id => { needsYes("DriveApp"); spend(); const one = shelf.find(file => file.data.id === id); if (!one) throw new Error("No item with the given ID could be found. Possibly because you have not edited this item or you do not have permission to access it."); return one; };
  const openDocument = id => { const { data } = byId(id), body = { getText: () => data.text, replaceText: (pattern, text) => { spend(); data.text = data.text.replace(new RegExp(pattern, "g"), () => text); return body; }, appendParagraph: text => { data.text += \`\\n\${text}\`; } }; return { getBody: () => body, getId: () => id, getName: () => data.name, saveAndClose: () => {} }; };

  // one calendar
  const days = [];
  function makeEvent(title, start, end, options = {}) {
    if (!(end > start)) throw new Error("Event start time must be before event end time.");
    const data = { id: \`e\${days.length + 1}@google.test\`, title, start: new Date(start), end: new Date(end), tags: {}, ...options }, one = { getId: () => data.id, getTitle: () => data.title, setTitle: text => { spend(); data.title = text; return one; }, getStartTime: () => new Date(data.start), getEndTime: () => new Date(data.end), setTime: (from, to) => { spend(); data.start = new Date(from); data.end = new Date(to); return one; }, setTag: (key, value) => { spend(); data.tags[key] = value; return one; }, getTag: key => data.tags[key] ?? null, deleteEvent: () => { spend(); days.splice(days.indexOf(one), 1); }, data };
    days.push(one); return one;
  }
  events.forEach(one => makeEvent(one.title, new Date(one.start), new Date(one.end)));
  const calendar = { getName: () => me, getTimeZone: () => zone, createEvent: (...all) => { needsYes("CalendarApp"); spend(); return makeEvent(...all); }, getEvents: (from, to) => { spend(); return days.filter(one => one.data.start < to && one.data.end > from).sort((a, b) => a.data.start - b.data.start); }, getEventById: id => { spend(); return days.find(one => one.data.id === id) ?? null; } };
  google.files = () => shelf.filter(one => !one.data.trashed).map(({ data }) => \`\${data.folder}/\${data.name} (\${data.type.split("/").at(-1).split(".").at(-1)}): \${data.text}\`);
  google.events = () => days.map(({ data }) => \`\${formatDate(data.start, zone, "yyyy-MM-dd HH:mm")} \${data.title}\`);
  google.labels = () => threads.map(one => [...one.marks]);

  function makeRoom() {                                                  // each run begins with an empty room: nothing stays in a variable
    const say = (...words) => { google.logs.push(words.map(word => (typeof word === "string" ? word : JSON.stringify(word))).join(" ")); };
    const room = vm.createContext({
      console: { log: say, info: say, warn: say, error: say }, Logger: { log: say }, Session: { getActiveUser: () => ({ getEmail: () => me }), getEffectiveUser: () => ({ getEmail: () => me }), getScriptTimeZone: () => zone },
      SpreadsheetApp: { getActive: () => book, getActiveSpreadsheet: () => book, getActiveSheet: () => book.getSheets()[0], openById: () => { needsYes("SpreadsheetApp.openById"); return book; }, flush: () => {}, getUi: () => ({ createMenu: menu, alert: text => { google.alerts.push(text); } }) },
      PropertiesService: { getScriptProperties: () => store, getDocumentProperties: () => store }, CacheService: { getScriptCache: () => box }, LockService: { getScriptLock: lock, getDocumentLock: lock },
      UrlFetchApp: { fetch: (url, params = {}) => { needsYes("UrlFetchApp.fetch"); spend(fetchTime); return ask({ ...params, url }); }, fetchAll: list => { needsYes("UrlFetchApp.fetchAll"); spend(fetchTime); return list.map(ask); } },
      MailApp: { sendEmail: mail(google.mails, true), getRemainingDailyQuota: () => google.mailsLeft }, GmailApp: { sendEmail: mail(google.mails, true), createDraft: mail(google.drafts, false), search, getUserLabelByName: name => (labels.has(name) ? asLabel(name) : null), createLabel: name => { labels.set(name, true); return asLabel(name); } },
      DriveApp: { getFileById: byId, getFolderById: makeFolder, getFoldersByName: name => walk(folders.has(name) ? [folders.get(name)] : []), createFolder: makeFolder }, DocumentApp: { openById: openDocument }, CalendarApp: { getDefaultCalendar: () => calendar, getCalendarById: () => calendar }, MimeType: { PDF: "application/pdf", CSV: "text/csv", PLAIN_TEXT: "text/plain" },
      ScriptApp: { newTrigger: name => { needsYes("ScriptApp.newTrigger"); return newTrigger(name); }, getProjectTriggers: () => google.triggers.map(asTrigger), deleteTrigger: ({ one }) => { google.triggers = google.triggers.filter(other => other.id !== one.id); } },
      ContentService: { MimeType: { JSON: "application/json", TEXT: "text/plain" }, createTextOutput: text => { const one = { text, type: "text/plain", setMimeType: type => { one.type = type; return one; }, getContent: () => text }; return one; } },
      Utilities: { sleep: ms => { spend(ms); }, getUuid: () => randomUUID(), formatDate, base64Encode: (data, set) => Buffer.from(plain(data, set)).toString("base64"), base64Decode: text => [...new Int8Array(Buffer.from(text, "base64"))], newBlob: (text, type, name) => blob({ text, type, name }), Charset: { UTF_8: "UTF_8", US_ASCII: "US_ASCII" }, DigestAlgorithm: { SHA_256: "sha256", MD5: "md5" },
        computeDigest: (kind, text, set) => [...new Int8Array(createHash(kind).update(plain(text, set)).digest())], computeHmacSha256Signature: (text, key, set) => [...new Int8Array(createHmac("sha256", plain(key, set)).update(plain(text, set)).digest())] },
    });
    room.clock = clock;
    vm.runInContext("{ const RealDate = Date, time = clock; globalThis.Date = class Date extends RealDate { constructor(...all) { if (all.length === 0) super(time.time); else super(...all); } static now() { return time.time; } }; delete globalThis.clock; }", room);
    RoomDate = vm.runInContext("Date", room);                            // so that a date from a cell is a Date of this room
    return room;
  }
  // code: a text, or { "name of a file": text }. All files share one global scope, in this order
  google.run = (code, name, ...args) => {
    const outside = RoomDate, room = makeRoom(), before = limit;
    limit = clock.time + (limited ? HALF_A_MINUTE : SIX_MINUTES);
    try {
      for (const [file, text] of Object.entries(typeof code === "string" ? { code } : code)) {
        if (/\\bthis\\.#\\w/.test(text)) throw new SyntaxError(\`\${file}: private fields (#name) do not exist in Apps Script\`);
        vm.runInContext(text, room, { filename: file });
      }
      return vm.runInContext(\`(\${name})\`, room)(...args);
    } finally { limit = before; RoomDate = outside; if (holder && before === Infinity) { holder = null; others(); } }   // a lock opens by itself when the run is over
  };
  // a person writes into cells. Then onEdit runs, as a simple trigger: without permissions, and for thirty seconds at most
  google.edit = (code, sheetName, a1, value) => {
    const range = makeSheet(sheetName).getRange(a1), many = Array.isArray(value), before = range.getValues()[0][0];
    range.setValues(many ? value : [[value]]);
    limited = true;
    try { return google.run(code, "onEdit", { range, source: book, ...(!many && { value: String(value), ...(before !== "" && { oldValue: String(before) }) }) }); } finally { limited = false; }
  };
  // a program sends something to the web app. It always answers 200: a script cannot choose the number, and does not see the headers
  google.post = (code, body, parameter = {}) => {
    const text = typeof body === "string" ? body : JSON.stringify(body), result = google.run(code, "doPost", { parameter, postData: { contents: text, type: "application/json", length: Buffer.byteLength(text) } });
    return { status: 200, type: result.type, body: result.text };
  };
  // time passes, and the triggers run. A mistake in a trigger stops only this one run, and is written down
  google.pass = (code, ms) => {
    const end = clock.time + ms, failures = [];
    for (;;) {
      const due = google.triggers.filter(one => one.next <= end).sort((a, b) => a.next - b.next)[0];
      if (!due) break;
      clock.time = Math.max(clock.time, due.next);
      if (due.every) while (due.next <= clock.time) due.next += due.every; else due.next = Infinity;
      try { google.run(code, due.handler, { triggerUid: due.id }); } catch (error) { failures.push(\`\${due.handler}: \${error.message}\`); }
    }
    clock.time = Math.max(clock.time, end);
    return failures;
  };
  google.grid = name => grids.get(name).map(line => line.map(cell => (cell?.formula ? \`(\${cell.formula})\` : cell)));
  google.notes = notes;
  return google;
}`, { show: 1, lang: 'js' }),
    C(B('نهاية كل كود في هذا الأسبوع: قراءة وكتابة بالأسماء', 'For all code of this week: reading and writing by name'), `// sheet.gs: the only file that knows where things stand in the sheet. All others work with records

function readSheet(name, needed) {
  const sheet = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sheet) throw new Error(\`There is no sheet “\${name}”\`);
  const grid = sheet.getDataRange().getValues(), names = grid[0].map(one => String(one).trim());
  for (const one of needed) {
    const times = names.filter(other => other === one).length;
    if (times !== 1) throw new Error(\`Sheet “\${name}”: the column “\${one}” is there \${times} times\`);
  }
  const records = grid.slice(1).map((cells, i) => ({ row: i + 2, ...Object.fromEntries(names.map((one, c) => [one, cells[c]])) })).filter(record => record[needed[0]] !== "");
  return { sheet, names, records };
}

// changes: [{ row, value }]. One write for all rows that follow each other, and no other cell is touched
function writeColumn({ sheet, names }, column, changes, format) {
  const place = names.indexOf(column) + 1, blocks = [];
  if (place === 0) throw new Error(\`There is no column “\${column}”\`);
  for (const { row, value } of [...changes].sort((a, b) => a.row - b.row)) {
    const last = blocks[blocks.length - 1];
    if (last && row === last.row + last.values.length) last.values.push([value]);
    else blocks.push({ row, values: [[value]] });
  }
  for (const { row, values } of blocks) {
    const range = sheet.getRange(row, place, values.length, 1);
    if (format) range.setNumberFormat(format);                            // "@" for texts from outside: first the format, and then the value
    range.setValues(values);
  }
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('container-bound script', 'كود يسكن داخل ملف، ويُنسخ معه', 'code that lives inside a file and is copied with it', 'A container-bound script belongs to one sheet.'),
    W('bound to a sheet', 'يعمل مع هذا الجدول وحده', 'works with this one sheet only', 'The code is bound to a sheet of the shop.'),
    W('display value', 'النص كما يظهر في الخلية', 'the text as it is shown in the cell', 'The display value of 1250 may be 1,250.00.'),
    W('batch operation', 'عمل واحد على خلايا كثيرة', 'one piece of work on many cells', 'A batch operation reads the whole sheet at once.'),
    W('execution', 'تشغيل واحد للكود، من أوله إلى آخره', 'one run of the code, from its beginning to its end', 'An execution may take six minutes at most.'),
    W('number format', 'كيف تُعرض القيمة في الخلية', 'how a value is shown in its cell', 'The number format @ keeps a text as it is.')
  ],
  read: [
    R('Apps Script: V8 runtime', 'https://developers.google.com/apps-script/guides/v8-runtime', 'اقرأ قسم الحدود في الآخر: ما ليس موجوداً من JavaScript.', 'Read the part about limits at the end: what of JavaScript is not there.'),
    R('Apps Script: best practices', 'https://developers.google.com/apps-script/guides/support/best-practices', 'انظر إلى مثال الألوان: سبعون ثانية، ثم ثانية.', 'Look at the example with the colours: seventy seconds, and then one.')
  ],
  challenge: B('خذ جدولاً حقيقياً من عملك (أو اصنع واحداً فيه 200 صف)، واكتب له كوداً يضيف عمود `check`: لكل صف كلمة `ok`، أو ما الخطأ فيه. القواعد من عندك: عدد موجب، وتاريخ ليس في المستقبل، وهاتف من عشرة أرقام يبدأ بـ`05`، ورقم طلب لا يتكرر. الشروط: قراءة واحدة وكتابة واحدة، والأعمدة بأسمائها، ولا تُمس خلية غير عمودك. جرّبه أولاً في `google.mjs`، واطبع `google.calls`. ثم انقل عموداً في الجدول، وأضف صفاً فارغاً، وشغّله من جديد. هل بقي صحيحاً؟',
        'Take a real sheet from your work (or make one with 200 rows), and write code for it that fills a column `check`: for each row the word `ok`, or what is wrong with it. The rules are yours: a number above zero, a date that is not in the future, a phone of ten digits that begins with `05`, and an order number that does not come twice. The conditions: one read and one write, the columns by their names, and no cell is touched apart from your column. Try it in `google.mjs` first, and print `google.calls`. Then move a column in the sheet, add an empty row, and run it again. Is it still right?'),
  quiz: [
    T(B('الشبكة من `getValues`. ماذا في الخلية `B3`؟\n\n```js\nconst values = [["order", "pieces"], ["MK-1", 2], ["MK-2", 7], ["MK-3", 9]];\nconsole.log(values[3 - 1][2 - 1]);\n```', 'The grid comes from `getValues`. What is in the cell `B3`?\n\n```js\nconst values = [["order", "pieces"], ["MK-1", 2], ["MK-2", 7], ["MK-3", 9]];\nconsole.log(values[3 - 1][2 - 1]);\n```'), ['7'], B('الجدول يعد من 1، والقائمة من 0. اطرح واحداً من الاثنين.', 'The sheet counts from 1, and the list from 0. Take one away from both.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst column = [2, "", 3].reduce((sum, cell) => sum + cell, 0);\nconsole.log(typeof column, column.length);\n```', 'What is printed?\n\n```js\nconst column = [2, "", 3].reduce((sum, cell) => sum + cell, 0);\nconsole.log(typeof column, column.length);\n```'), ['string 2'], B('الخلية الفارغة نص فارغ، فصار الجمع لصقاً: `"23"`.', 'An empty cell is an empty text, so adding became gluing: `"23"`.'), {}),
    T(B('عمود من ثلاث قيم لـ`setValues`. ماذا يُطبع؟\n\n```js\nconst totals = [50, 92, 30];\nconst grid = totals.map(total => [total]);\nconsole.log(grid.length, grid[0].length);\n```', 'A column of three values for `setValues`. What is printed?\n\n```js\nconst totals = [50, 92, 30];\nconst grid = totals.map(total => [total]);\nconsole.log(grid.length, grid[0].length);\n```'), ['3 1'], B('ثلاثة صفوف، وفي كل صف خلية واحدة. هكذا يُكتب عمود.', 'Three rows, with one cell in each of them. That is how a column is written.'), {}),
    Q(B('ماذا تأخذ `sheet.getRange(2, 1, 10, 3)`؟', 'What does `sheet.getRange(2, 1, 10, 3)` take?'), [
      B('عشرة صفوف، من 2 إلى 11', 'ten rows, from 2 to 11'),
      B('تسعة صفوف، من 2 إلى 10', 'nine rows, from 2 to 10'),
      B('الصف 2 حتى العمود 10', 'row 2, up to column 10'),
      B('عشرة أعمدة في ثلاثة صفوف', 'ten columns in three rows')
    ], B('الثالث والرابع عدد الصفوف وعدد الأعمدة، لا مكان النهاية.', 'The third and the fourth are how many rows and columns, and not where it ends.')),
    Q(B('لماذا تبقى حلقة `getValue` بطيئة ولو كان الحساب سهلاً؟', 'Why is a loop of `getValue` slow, even if the calculation is easy?'), [
      B('كل مرة سؤال جديد إلى الجدول', 'each time it is a new question to the sheet'),
      B('الحلقات بطيئة في Apps Script', 'loops are slow in Apps Script'),
      B('الخلية تُحسب من جديد كل مرة', 'the cell is calculated again each time'),
      B('‏V8 لا يعمل مع الجداول', 'V8 does not work with sheets')
    ], B('الخروج من الكود هو الذي يكلف. اقرأ مرة، واعمل في الذاكرة، واكتب مرة.', 'Leaving the code is what costs. Read once, work in the memory, and write once.')),
    Q(B('قرأت الجدول كله وكتبته كله بعد دقيقة. ما الخطر؟', 'You read the whole sheet, and wrote all of it back a minute later. What is the danger?'), [
      B('تمحو ما كتبه الناس بينهما', 'you wipe out what people wrote in between'),
      B('يرفض الجدول الكتابة مرتين', 'the sheet refuses to be written twice'),
      B('تضيع أسماء الأعمدة', 'the names of the columns get lost'),
      B('يصير كل شيء نصاً', 'everything becomes a text')
    ], B('والصيغ تصير أرقاماً ثابتة أيضاً. اكتب عمودك وحده.', 'And the formulas become fixed numbers too. Write your own column only.')),
    Q(B('كيف تكتب الهاتف `0501234567` فيبقى الصفر؟', 'How do you write the phone `0501234567` so that the zero stays?'), [
      B('‏`setNumberFormat("@")` ثم `setValues`', '`setNumberFormat("@")`, and then `setValues`'),
      B('‏`setValues` ثم `setNumberFormat("@")`', '`setValues`, and then `setNumberFormat("@")`'),
      B('‏`setValue(Number(phone))` لكل خلية', '`setValue(Number(phone))` for each cell'),
      B('‏`setValues([[String(phone)]])` وحدها', '`setValues([[String(phone)]])` alone')
    ], B('الصيغة أولاً: بعد الكتابة يكون الصفر قد ضاع.', 'The format comes first: after the writing, the zero is gone already.')),
    Q(B('‏`let count = 0` في أعلى الملف، والدالة تزيدها. شُغّلت ثلاث مرات. كم هي في الثالثة؟', 'There is a `let count = 0` at the top of the file, and the function adds one. It ran three times. What is it in the third?'), [
      '1',
      '3',
      '2',
      '0'
    ], B('كل تشغيل يبدأ من الصفر، ولا يبقى شيء في المتغيرات.', 'Each run begins from nothing, and nothing stays in the variables.')),
    O(B('رتّب كوداً يحسب عموداً جديداً.', 'Put in order code that works out a new column.'), [
      B('قراءة كل الصفوف مرة', 'read all rows once'),
      B('إيجاد الأعمدة بأسمائها', 'find the columns by their names'),
      B('الحساب في قائمة جديدة', 'calculate into a new list'),
      B('هل القائمة فارغة؟', 'is the list empty?'),
      B('كتابة العمود مرة', 'write the column once')
    ], B('السؤال عن الفراغ قبل الكتابة: مستطيل بلا صفوف خطأ.', 'The question about an empty list comes before the writing: a rectangle without rows is an error.'))
  ]
};
