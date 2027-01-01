// JavaScript week 3, day 6 — review, project (the orders of a day from a text file to a report), test bank.
// Checked 2027-01-02: check.mjs gives 10 of 10 with the solution on Node 24, and the page ran in Edge.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: طلبات اليوم', 'Project: the orders of a day'),
  goal: B('تكتب برنامجاً يقرأ ملف طلبات كما يكتبه الناس، ويحسب كل طلب، ويخرج بتقرير، ويسمّي الأسطر الخاطئة دون أن يتوقف.',
        'Write a program that reads a file of orders as people type them, works out each one, ends with a report, and names the bad lines without stopping.'),
  review: [
    B('أول «نعم» تربح. الأضيق أولاً، ومن الأكبر إلى الأصغر مع `>=`.', 'The first yes wins. The narrowest first, and from the largest to the smallest with `>=`.'),
    B('ارفض أولاً وبرسالة، والعمل في الآخر بلا كتل حوله.', 'Refuse first and with a message, and the work comes last with no blocks around it.'),
    B('قيمة مقابل قيمة؟ جدول، و`fees[city]`. ودائماً جواب للقيمة المجهولة.', 'A value for a value? A table, and `fees[city]`. And always an answer for the unknown value.'),
    B('المجموع يعيش خارج الحلقة. للأماكن: `i = 0` مع `i < length`.', 'The sum lives outside the loop. For places: `i = 0` with `i < length`.'),
    B('في كل `while` شيء يغيّر الجواب، وفي كل محاولة متكررة حد.', 'In each `while` something changes the answer, and each thing that you try again has a limit.'),
    B('الرقم خاطئ بلا رسالة؟ ثلاث دورات بقلم. ثم جدول حالات يبقى مع الكود.', 'A wrong number, and no message? Three rounds with a pencil. Then a table of cases that stays with the code.')
  ],
  project: B('**طلبات اليوم.** كل مساء يرسل سامي لهدى ملفاً نصياً: سطر لكل طلب. وهي تجلس ساعة مع آلة حاسبة. اكتب البرنامج الذي يقرأ الملف ويكتب التقرير، ويقول لها أي سطر يحتاج إلى نظرة.\n\n**الملف `orders.txt`:** خمسة أجزاء بينها `|`:\n\n```\n# customer | city | bags | price of one bag | status\nReem | RYD | 2 | 92.50 | paid\nFahad | jed | 10 | 110 | paid\n\nMaha | RYD | 1 | 92 | PAID\nNoor | TIF | 3 | 92 | paid\nOmar | DMM | 2 | 100 | paid\nSara | RYD | 4 | 92 | new\nAbu Ali | JED | 1 | 110 | cancelled\nReem | RYD | 1.5 | 92 | paid\n```\n\n**أول سطرين في `day.mjs` هدية.** انسخهما كما هما. يقرآن الملف كله في نص واحد، والشرح في الأسبوع 20:\n\n```js\nimport { readFileSync } from "node:fs";\nconst text = readFileSync(process.argv[2] ?? "orders.txt", "utf8");\n```\n\n**والناتج من `node day.mjs orders.txt`:**\n\n```\nReem        RYD    2 bags    210.00\nFahad       JED   10 bags    935.00\nMaha        RYD    1 bag     117.00\nLine 6: no delivery to "TIF"\nOmar        DMM    2 bags    210.00\nLine 10: "1.5" is not a number of bags\n-----------------------------------\nPaid: 4, together 1472.00 SAR\nLargest: Fahad, 935.00 SAR\nRYD: 2\nJED: 1\nDMM: 1\nWaiting: 1, cancelled: 1, refused: 2\n```\n\n**القواعد:**\n\n- الأسطر الفارغة والتي تبدأ بـ`#` تُترك، لكنها **تُعد** في رقم السطر، كما يعدها المحرر.\n- `new` و`cancelled` تُعد فقط، ولا يُنظر إلى باقي سطرها.\n- الخصم على البضاعة: 15% من 500 فأكثر، و10% من 200 فأكثر، مقرّباً إلى هللة.\n- التوصيل: `RYD` 25، و`JED` و`DMM` 30، و`AHB` 45. ومجاني إذا كانت البضاعة **بعد الخصم** 200 أو أكثر.\n- عرض الأعمدة: الاسم 12، والمدينة 3، والعدد 5 إلى اليمين، ومسافة، و`bag` أو `bags` في 4، والمبلغ 10 إلى اليمين. والخط 35 شرطة.\n- السطر الخاطئ: `Line 6:` ثم سبب تكتبه أنت، ويكمل البرنامج. لا شيء يوقفه.\n- إذا لم يوجد طلب مدفوع: `No paid orders.` مكان سطري المجموع والأكبر والمدن.\n\n**الفاحص** `check.mjs` من الأسفل: عشرة ملفات صغيرة. ابدأ بالأول وحده: طلب واحد سليم. ثم أضف الأسئلة واحداً بعد واحد.\n\n**الجزء الثاني، `day.html`:** خانة كبيرة تلصق فيها هدى الأسطر، وزر، وتقرير أقصر: الأسطر التي تحتاج إلى نظرة، وعدد الطلبات المدفوعة، ومجموع البضاعة.\n\nلا تنظر إلى الحل قبل 7 من 10.',
        '**The orders of a day.** Each evening Sami sends Huda a text file with a line for each order. And Huda sits with a calculator for an hour. Write the program that reads the file and writes the report, and that says which lines need a look.\n\n**The file `orders.txt`:** five parts with `|` in between:\n\n```\n# customer | city | bags | price of one bag | status\nReem | RYD | 2 | 92.50 | paid\nFahad | jed | 10 | 110 | paid\n\nMaha | RYD | 1 | 92 | PAID\nNoor | TIF | 3 | 92 | paid\nOmar | DMM | 2 | 100 | paid\nSara | RYD | 4 | 92 | new\nAbu Ali | JED | 1 | 110 | cancelled\nReem | RYD | 1.5 | 92 | paid\n```\n\n**The first two lines of `day.mjs` are a present.** Copy them as they are. They read the whole file into one text, and week 20 explains them:\n\n```js\nimport { readFileSync } from "node:fs";\nconst text = readFileSync(process.argv[2] ?? "orders.txt", "utf8");\n```\n\n**And this is what `node day.mjs orders.txt` prints:**\n\n```\nReem        RYD    2 bags    210.00\nFahad       JED   10 bags    935.00\nMaha        RYD    1 bag     117.00\nLine 6: no delivery to "TIF"\nOmar        DMM    2 bags    210.00\nLine 10: "1.5" is not a number of bags\n-----------------------------------\nPaid: 4, together 1472.00 SAR\nLargest: Fahad, 935.00 SAR\nRYD: 2\nJED: 1\nDMM: 1\nWaiting: 1, cancelled: 1, refused: 2\n```\n\n**The rules:**\n\n- Empty lines and those that begin with `#` are left out, but they **do count** in the number of the line, as an editor counts them.\n- `new` and `cancelled` are only counted, and nobody looks at the rest of the line.\n- The discount is on the goods: 15% from 500 up, and 10% from 200 up, rounded to a halala.\n- Delivery: `RYD` 25, `JED` and `DMM` 30, `AHB` 45. It is free when the goods **after the discount** are 200 or more.\n- The columns: the name 12 wide, the city 3, the number 5 to the right, a space, `bag` or `bags` in 4, and the amount 10 to the right. The rule is 35 dashes.\n- A bad line: `Line 6:` and then a reason that you write, and the program goes on. Nothing stops it.\n- With no paid order: `No paid orders.` in place of the lines for the sum, the largest and the cities.\n\n**The checker** `check.mjs` is below: ten small files. Begin with the first alone: one good order. Then add the questions, one after another.\n\n**Part two, `day.html`:** a large box into which Huda pastes the lines, a button, and a shorter report: the lines that need a look, the number of paid orders, and the sum of the goods.\n\nDo not look at the solution before 7 of 10.'),
  data: `// ----- check.mjs -----
// check.mjs    runs your day.mjs on ten small files and compares.   node check.mjs
// After "Line 6:" you may write what you like, but write something.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const LINE = "-----------------------------------";
const cases = [
  ["one order", ["Reem | RYD | 2 | 92.50 | paid"],
    ["Reem        RYD    2 bags    210.00", LINE, "Paid: 1, together 210.00 SAR", "Largest: Reem, 210.00 SAR", "RYD: 1", "Waiting: 0, cancelled: 0, refused: 0"]],
  ["one bag, small letters, PAID", ["Maha | ryd | 1 | 92 | PAID"],
    ["Maha        RYD    1 bag     117.00", LINE, "Paid: 1, together 117.00 SAR", "Largest: Maha, 117.00 SAR", "RYD: 1", "Waiting: 0, cancelled: 0, refused: 0"]],
  ["exactly 500: 15 percent, free delivery", ["Fahad | JED | 5 | 100 | paid"],
    ["Fahad       JED    5 bags    425.00", LINE, "Paid: 1, together 425.00 SAR", "Largest: Fahad, 425.00 SAR", "JED: 1", "Waiting: 0, cancelled: 0, refused: 0"]],
  ["exactly 200: 180 after the discount, so the delivery is paid", ["Omar | DMM | 2 | 100 | paid"],
    ["Omar        DMM    2 bags    210.00", LINE, "Paid: 1, together 210.00 SAR", "Largest: Omar, 210.00 SAR", "DMM: 1", "Waiting: 0, cancelled: 0, refused: 0"]],
  ["empty lines and remarks are not orders", ["# today", "", "   ", "Noor | AHB | 3 | 19.99 | paid", ""],
    ["Noor        AHB    3 bags    104.97", LINE, "Paid: 1, together 104.97 SAR", "Largest: Noor, 104.97 SAR", "AHB: 1", "Waiting: 0, cancelled: 0, refused: 0"]],
  ["waiting and cancelled are counted only", ["Sara | RYD | 4 | 92 | new", "Abu Ali | TIF | 1 | 110 | cancelled", "Reem | RYD | 1 | 92 | new"],
    [LINE, "No paid orders.", "Waiting: 2, cancelled: 1, refused: 0"]],
  ["bad lines are named, and the good ones go on", ["# remark", "Noor | TIF | 3 | 92 | paid", "Reem | RYD | 1.5 | 92 | paid", "Omar | DMM | 2 | paid", "Maha | RYD | 1 | free | paid", "Sara | RYD | 1 | 92 | send", "Reem | RYD | 2 | 92.50 | paid"],
    ["Line 2:", "Line 3:", "Line 4:", "Line 5:", "Line 6:", "Reem        RYD    2 bags    210.00", LINE, "Paid: 1, together 210.00 SAR", "Largest: Reem, 210.00 SAR", "RYD: 1", "Waiting: 0, cancelled: 0, refused: 5"]],
  ["the first of two equal orders is the largest; cities in the order they came", ["Reem | JED | 1 | 92 | paid", "Fahad | RYD | 1 | 97 | paid", "Maha | JED | 1 | 50 | paid"],
    ["Reem        JED    1 bag     122.00", "Fahad       RYD    1 bag     122.00", "Maha        JED    1 bag      80.00", LINE, "Paid: 3, together 324.00 SAR", "Largest: Reem, 122.00 SAR", "JED: 2", "RYD: 1", "Waiting: 0, cancelled: 0, refused: 0"]],
  ["a discount with half a halala", ["Huda | RYD | 3 | 70.35 | paid"],
    ["Huda        RYD    3 bags    214.94", LINE, "Paid: 1, together 214.94 SAR", "Largest: Huda, 214.94 SAR", "RYD: 1", "Waiting: 0, cancelled: 0, refused: 0"]],
  ["an empty file", [""],
    [LINE, "No paid orders.", "Waiting: 0, cancelled: 0, refused: 0"]],
];
const dir = mkdtempSync(join(tmpdir(), "day-"));
let right = 0;
for (const [title, lines, want] of cases) {
  const file = join(dir, "orders.txt");
  writeFileSync(file, lines.join("\\r\\n"));          // as Windows writes it
  const got = spawnSync(process.execPath, ["day.mjs", file], { encoding: "utf8", timeout: 10000 });
  const out = got.stdout.replaceAll("\\r", "").trimEnd().split("\\n");
  const same = out.length === want.length && want.every((w, i) => w.startsWith("Line ") ? out[i].startsWith(w) && out[i].length > w.length + 3 : out[i].trimEnd() === w);
  if (same) { right++; continue; }
  console.log(\`\\n\${title}\\n--- the file\\n\${lines.join("\\n")}\\n--- should print\\n\${want.join("\\n")}\\n--- printed\\n\${out.join("\\n") || got.stderr.trim().split("\\n").slice(0, 5).join("\\n") || "nothing in ten seconds"}\`);
}
rmSync(dir, { recursive: true });
console.log(\`\\n\${right} of \${cases.length} files\`);`,
  doneIf: [
    B('‏`node check.mjs` يقول `10 of 10 files`.', '`node check.mjs` says `10 of 10 files`.'),
    B('رسوم المدن في جدول في أعلى الملف، ولا توجد `else if` لكل مدينة.', 'The fees are in a table at the top of the file, with no `else if` for each city.'),
    B('كل سطر متروك معدود في آخر التقرير.', 'Each line that was left out is counted at the end of the report.'),
    B('العمل الحقيقي ليس داخل أي `if`.', 'The real work is not inside any `if`.'),
    B('أضفت مدينة جديدة بسطر واحد، وجرّبتها.', 'You added a new city by changing one line, and tried it.'),
    B('كسرت قاعدة عمداً ورأيت الفاحص يعترض.', 'You broke a rule on purpose, and saw the checker complain.')
  ],
  solution: B('**الملف أربع خطوات داخل حلقة واحدة:** فكّك السطر، ثم قرر طريقه، ثم احسب، ثم تذكّر. اقرأ التعليقات الأربعة وحدها وستفهم البرنامج. في الأسبوع 6 تصير كل خطوة دالة.\n\n**رقم السطر يزيد قبل أي `continue`.** لو وضعت `number += 1` في الآخر لقفزت فوقه الأسطر الفارغة، وقلت لهدى «السطر 4» وهو السادس في المحرر.\n\n**سبب واحد لكل سطر.** سلسلة `else if` تملأ `problem` بأول مشكلة. ثم `if` واحدة تطبع وتعد وتكمل. جرّب أن تكتب الطباعة والعد في كل فرع: خمس نسخ من ثلاثة أسطر، وستنسى العد في واحدة.\n\n**لماذا `new` و`cancelled` قبل الأسئلة؟** لأن القاعدة تقول: لا ننظر إلى باقي السطر. طلب ملغى لمدينة `TIF` ليس مشكلة أحد.\n\n**طلب عمر هو أغرب ما في الملف.** بضاعته 200، فأخذ خصم 10% وصارت 180، فخسر التوصيل المجاني ودفع 210. وفي الرياض بضاعة بـ222 تكلّف 224.80 مع التوصيل، وبضاعة بـ223 تكلّف 200.70! البرنامج يتبع القاعدة، لكن اسأل هدى: هل هذا ما أردتِه؟ كثيراً ما يكشف الكود قاعدة لم يفكر فيها أحد.\n\n**`largest = null`** لا صفر. هنا يعمل الصفر أيضاً، لأن كل طلب أكبر منه. والعادة تحميك يوم تكتب الشيء نفسه لأرباح قد تكون خسارة.\n\n**في الصفحة تكرر الكود نفسه،** وهذا يزعجك بحق. ملفان فيهما جدول الرسوم نفسه يعني أن أحدهما سيُنسى. الحل في الأسبوع 6: دالة واحدة يستعملها الاثنان.',
        '**The file is four steps inside one loop:** take the line apart, decide which way it goes, work it out, and remember it. Read the four comments alone, and you understand the program. In week 6 each step becomes a function.\n\n**The number of the line grows before any `continue`.** With `number += 1` at the end, the empty lines would jump over it, and you would tell Huda “line 4” for the one that is sixth in the editor.\n\n**One reason for each line.** The chain of `else if` fills `problem` with the first trouble. Then a single `if` prints, counts and goes on. Try to write the printing and the counting in each branch: five copies of three lines, and in one of them you will forget to count.\n\n**Why do `new` and `cancelled` come before the questions?** Because the rule says that we do not look at the rest. A cancelled order for the city `TIF` is nobody\'s problem.\n\n**The order of Omar is the strangest in the file.** The goods are 200, so they get 10% off and become 180, which loses the free delivery, and Omar pays 210. And in Riyadh goods for 222 cost 224.80 with the delivery, while goods for 223 cost 200.70! The program follows the rule, but ask Huda: is this what you wanted? Code often shows a rule that nobody had thought about.\n\n**`largest = null`**, and not zero. Here a zero would work too, as each order is larger. The habit protects you on the day when you write the same for profits that can be a loss.\n\n**The page repeats the same code,** and it is right that this bothers you. Two files with the same table of fees means that one of them will be forgotten. The answer is in week 6: one function that both of them use.'),
  solutionCode: `// ----- day.mjs -----
// day.mjs    node day.mjs orders.txt
import { readFileSync } from "node:fs";
const text = readFileSync(process.argv[2] ?? "orders.txt", "utf8");

// the data: Huda may change these lines
const fees = { RYD: 25, JED: 30, DMM: 30, AHB: 45 };
const FREE_FROM = 200 * 100;                     // all amounts are in halalas

// what we collect on the way
const counts = {};
let orders = 0;
let sales = 0;
let largest = null;
let largestName = "";
let waiting = 0;
let cancelled = 0;
let refused = 0;

let number = 0;
for (const line of text.split("\\n")) {
  number += 1;
  const clean = line.trim();
  if (clean === "" || clean.startsWith("#")) continue;

  // 1. take it apart
  const parts = clean.split("|");
  if (parts.length !== 5) {
    console.log(\`Line \${number}: needs 5 parts, and has \${parts.length}\`);
    refused += 1;
    continue;
  }
  const name = parts[0].trim();
  const city = parts[1].trim().toUpperCase();
  const bags = Number(parts[2]);
  const price = Math.round(Number(parts[3]) * 100);
  const status = parts[4].trim().toLowerCase();

  // 2. which way does it go?
  if (status === "new") {
    waiting += 1;
    continue;
  }
  if (status === "cancelled") {
    cancelled += 1;
    continue;
  }
  let problem = "";
  if (status !== "paid") {
    problem = \`unknown status "\${status}"\`;
  } else if (name === "") {
    problem = "the name is missing";
  } else if (fees[city] === undefined) {
    problem = \`no delivery to "\${city}"\`;
  } else if (!(Number.isInteger(bags) && bags > 0)) {
    problem = \`"\${parts[2].trim()}" is not a number of bags\`;
  } else if (!(price > 0)) {
    problem = \`"\${parts[3].trim()}" is not a price\`;
  }
  if (problem !== "") {
    console.log(\`Line \${number}: \${problem}\`);
    refused += 1;
    continue;
  }

  // 3. from here on the line is good: the money
  const sum = bags * price;
  let percent = 0;
  if (sum >= 500 * 100) {
    percent = 15;
  } else if (sum >= 200 * 100) {
    percent = 10;
  }
  const goods = sum - Math.round(sum * percent / 100);
  const fee = goods >= FREE_FROM ? 0 : fees[city] * 100;
  const toPay = goods + fee;
  const unit = bags === 1 ? "bag" : "bags";
  console.log(name.padEnd(12) + city + String(bags).padStart(5) + " " + unit.padEnd(4) + (toPay / 100).toFixed(2).padStart(10));

  // 4. remember it for the end
  orders += 1;
  sales += toPay;
  counts[city] = (counts[city] ?? 0) + 1;
  if (largest === null || toPay > largest) {
    largest = toPay;
    largestName = name;
  }
}

console.log("-".repeat(35));
if (orders === 0) {
  console.log("No paid orders.");
} else {
  console.log(\`Paid: \${orders}, together \${(sales / 100).toFixed(2)} SAR\`);
  console.log(\`Largest: \${largestName}, \${(largest / 100).toFixed(2)} SAR\`);
  for (const city of Object.keys(counts)) {
    console.log(\`\${city}: \${counts[city]}\`);
  }
}
console.log(\`Waiting: \${waiting}, cancelled: \${cancelled}, refused: \${refused}\`);

// ----- day.html -----
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Today's orders</title></head>
<body>
  <p><label for="orders">Paste the orders:</label></p>
  <p><textarea id="orders" rows="7" cols="44">Reem | RYD | 2 | 92.50 | paid
Maha | JED | 1 | 92 | paid
Noor | TIF | 3 | 92 | paid
Sara | RYD | 4 | 92 | new</textarea></p>
  <button id="go">Count</button>
  <pre id="report"></pre>
  <script>
    const fees = { RYD: 25, JED: 30, DMM: 30, AHB: 45 };

    document.querySelector("#go").addEventListener("click", () => {
      let report = "";
      let orders = 0;
      let sales = 0;
      let number = 0;
      for (const line of document.querySelector("#orders").value.split("\\n")) {
        number += 1;
        const clean = line.trim();
        if (clean === "" || clean.startsWith("#")) continue;
        const parts = clean.split("|");
        const city = (parts[1] ?? "").trim().toUpperCase();
        const bags = Number(parts[2]);
        const price = Math.round(Number(parts[3]) * 100);
        const status = (parts[4] ?? "").trim().toLowerCase();
        if (status === "new" || status === "cancelled") continue;
        if (status !== "paid" || fees[city] === undefined || !(Number.isInteger(bags) && bags > 0) || !(price > 0)) {
          report += \`Line \${number}: please look at it - \${clean}\\n\`;
          continue;
        }
        orders += 1;
        sales += bags * price;
      }
      report += orders === 0 ? "No paid orders." : \`Paid orders: \${orders}\\nGoods: \${(sales / 100).toFixed(2)} SAR\`;
      document.querySelector("#report").textContent = report;
    });
  </script>
</body>
</html>`,
  pitfalls: [
    B('**نهاية السطر في Windows.** الملف فيه `\\r\\n`، و`split("\\n")` تترك `\\r` في آخر كل سطر. `trim` تحذفها. من نسيها وجد أن `"paid\\r" === "paid"` جوابها لا.', '**The end of a line in Windows.** The file has `\\r\\n`, and `split("\\n")` leaves a `\\r` at the end of each line. `trim` takes it off. Without it, `"paid\\r" === "paid"` is false.'),
    B('**‏`let sum` خارج الحلقة.** مجموع هذا السطر اسمه `const` داخل الحلقة. ومجموع اليوم `let` خارجها. إذا خلطت بينهما دفعت مها ثمن قهوة فهد.', '**A `let sum` outside the loop.** The sum of this line is a `const` inside the loop. The sum of the day is a `let` outside. Mix them, and Maha pays for the coffee of Fahad.'),
    B('**الأعمدة تنزاح.** اطبع السطر وبعده علامة `|` لترى أين ينتهي، أو اطبع `.length`. يجب أن يكون 35.', '**The columns move.** Print a `|` after the line to see where it ends, or print its `.length`. It should be 35.'),
    B('**`process.exit(1)` عند أول سطر خاطئ.** كان صحيحاً في الأسبوعين الماضيين، لأن المدخل كان واحداً. هنا عشرون طلباً سليماً لا ذنب لها.', '**`process.exit(1)` at the first bad line.** It was right in the last two weeks, when there was one input. Here there are twenty good orders that did nothing wrong.')
  ],
  test: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst total = 250;\nif (total >= 200) {\n  console.log(10);\n} else if (total >= 100) {\n  console.log(5);\n} else {\n  console.log(0);\n}\n```', 'What does this code print?\n\n```js\nconst total = 250;\nif (total >= 200) {\n  console.log(10);\n} else if (total >= 100) {\n  console.log(5);\n} else {\n  console.log(0);\n}\n```'), ['10'], B('أول سؤال جوابه نعم، فتُنفَّذ كتلته ولا يُسأل الثاني.', 'The first question gets a yes, so the second is not asked.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst total = 250;\nlet p = 0;\nif (total >= 200) p = 10;\nif (total >= 100) p = 5;\nconsole.log(p);\n```', 'What does this code print?\n\n```js\nconst total = 250;\nlet p = 0;\nif (total >= 200) p = 10;\nif (total >= 100) p = 5;\nconsole.log(p);\n```'), ['5'], B('سؤالان منفصلان، والثاني كتب فوق الأول. هنا تحتاج إلى `else`.', 'Two separate questions, and the second wrote over the first. This needs an `else`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst box = "0";\nif (box) {\n  console.log("yes");\n} else {\n  console.log("no");\n}\n```', 'What does this code print?\n\n```js\nconst box = "0";\nif (box) {\n  console.log("yes");\n} else {\n  console.log("no");\n}\n```'), ['yes'], B('النص `"0"` ليس فارغاً، فهو نعم. الرقم 0 وحده لا.', 'The text `"0"` is not empty, so it is a yes. Only the number 0 is a no.'), {}),
    T(B('ما اسم الخطأ الذي يوقف هذا الكود؟\n\n```js\nfor (const n of [1, 2]) {\n  const double = n * 2;\n}\nconsole.log(double);\n```', 'What is the name of the error that stops this code?\n\n```js\nfor (const n of [1, 2]) {\n  const double = n * 2;\n}\nconsole.log(double);\n```'), ['ReferenceError'], B('‏`double` تعيش داخل الكتلة، وتموت مع كل دورة.', '`double` lives inside the block, and dies with each round.'), {}),
    Q(B('أي سلسلة صحيحة لخصم: 15 من 500، و10 من 200؟', 'Which chain is right for a discount of 15 from 500, and 10 from 200?'), [
      B('‏`>= 500` ثم `>= 200` ثم `else`', '`>= 500`, then `>= 200`, then `else`'),
      B('‏`>= 200` ثم `>= 500` ثم `else`', '`>= 200`, then `>= 500`, then `else`'),
      B('‏`> 200` ثم `> 500` ثم `else`', '`> 200`, then `> 500`, then `else`'),
      B('‏`<= 500` ثم `<= 200` ثم `else`', '`<= 500`, then `<= 200`, then `else`')
    ], B('من الأكبر إلى الأصغر. في الثاني لا أحد يصل إلى سؤال الـ500.', 'From the largest to the smallest. In the second one nobody gets to the question about 500.')),
    Q(B('كود فيه أربع كتل متداخلة، والعمل في العمق. كيف تبسّطه؟', 'Code has four nested blocks, with the work deep inside. How do you make it simple?'), [
      B('أقلب الأسئلة وأخرج عند كل مانع', 'turn the questions round, and leave at each obstacle'),
      B('أحذف المسافات في أول الأسطر ليقصر', 'remove the spaces at the front, to make it shorter'),
      B('أضع كل كتلة في ملف وحدها', 'put each of the blocks into a file of its own'),
      B('أبدّل كل `if` بحلقة `while`', 'replace each `if` with a `while` loop')
    ], B('بعد كل رفض تختفي كتلة، ويبقى العمل في الآخر بلا إزاحة.', 'After each refusal one block is gone, and the work stays at the end with no indentation.')),
    Q(B('قاعدة فيها ثلاثة أسئلة بنعم أو لا، وجرّبت ثلاث حالات. كم بقي؟', 'A rule has three questions with a yes or a no, and you tried three cases. How many are left?'), [
      '5',
      '0',
      '3',
      '6'
    ], B('‏2 × 2 × 2 هي ثمان. قد لا تحتاج إليها كلها، لكن اعرف ما تركت.', '2 × 2 × 2 is eight. You may not need all of them, but know what you left out.')),
    Q(B('لماذا لا تكتب `let percent` داخل الكتلة إذا كان موجوداً فوقها؟', 'Why do you not write `let percent` inside a block, when it exists above it?'), [
      B('تصنع اسماً ثانياً، والأول لا يتغير', 'it makes a second name, and the first does not change'),
      B('جافاسكريبت ترفض الاسم المكرر بخطأ', 'JavaScript refuses a name used twice, with an error'),
      B('‏`let` مسموحة في أول الملف فقط', '`let` is only allowed at the very top of a file'),
      B('القيمة تصير نصاً بدل رقم', 'the value turns into text, and is not a number')
    ], B('والكود يعمل بلا رسالة، والنسبة بعد الكتلة بقيت صفراً.', 'The code runs with no message, and after the block the percentage is still zero.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet m = "";\nswitch ("new") {\n  case "new":\n    m += "A";\n  case "paid":\n    m += "B";\n    break;\n  default:\n    m += "C";\n}\nconsole.log(m);\n```', 'What does this code print?\n\n```js\nlet m = "";\nswitch ("new") {\n  case "new":\n    m += "A";\n  case "paid":\n    m += "B";\n    break;\n  default:\n    m += "C";\n}\nconsole.log(m);\n```'), ['AB'], B('لا `break` بعد `A`، فنزل إلى `B`، وهناك خرج.', 'There is no `break` after `A`, so it fell into `B`, and left there.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst d = "Sat";\nswitch (d) {\n  case "Fri":\n  case "Sat":\n    console.log("weekend");\n    break;\n  default:\n    console.log("work");\n}\n```', 'What does this code print?\n\n```js\nconst d = "Sat";\nswitch (d) {\n  case "Fri":\n  case "Sat":\n    console.log("weekend");\n    break;\n  default:\n    console.log("work");\n}\n```'), ['weekend'], B('‏`case` فارغة فوق أخرى تعني: الجواب نفسه للاثنتين.', 'An empty `case` above another one means the same answer for both.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst price = { house: 92, mug: 45 };\nconst item = "mug";\nconsole.log(price[item]);\n```', 'What does this code print?\n\n```js\nconst price = { house: 92, mug: 45 };\nconst item = "mug";\nconsole.log(price[item]);\n```'), ['45'], B('القوسان يأخذان ما في `item`، أي `mug`، ويبحثان عنه.', 'The brackets take what is in `item`, which is `mug`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst fee = { RYD: 0 };\nconsole.log(fee["RYD"] ?? 40, fee["RYD"] || 40);\n```', 'What does this code print?\n\n```js\nconst fee = { RYD: 0 };\nconsole.log(fee["RYD"] ?? 40, fee["RYD"] || 40);\n```'), ['0 40'], B('‏`??` تترك الصفر، و`||` تراه «لا شيء» وتأخذ البديل.', '`??` leaves the zero, and `||` sees it as nothing and takes the other.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst fee = { RYD: 25 };\nconsole.log(100 + fee["JED"]);\n```', 'What does this code print?\n\n```js\nconst fee = { RYD: 25 };\nconsole.log(100 + fee["JED"]);\n```'), ['NaN'], B('‏`JED` ليست في الجدول، ورقم زائد `undefined` ليس رقماً.', '`JED` is not in the table, and a number plus `undefined` is not a number.'), {}),
    Q(B('خمسون منتجاً ولكل منها سعر. ما الشكل المناسب؟', 'There are fifty products, each with a price. Which form fits?'), [
      B('جدول: مفتاح وقيمة', 'a table: a key and a value'),
      B('‏`switch` بخمسين `case`', 'a `switch` with fifty `case`'),
      B('خمسون `else if` مرتبة', 'fifty `else if` in order'),
      B('حلقة `while` بعدّاد', 'a `while` with a counter')
    ], B('قيمة مقابل قيمة ليست قراراً، بل قائمة. وتضيف صنفاً بسطر.', 'A value for a value is not a decision, it is a list. You add a product with one line.')),
    Q(B('‏`case 2:` لا تعمل مع قيمة من `process.argv`. لماذا؟', '`case 2:` does not work with a value from `process.argv`. Why?'), [
      B('القيمة نص، والمقارنة بـ`===`', 'it is text, and the comparison is `===`'),
      B('‏`switch` تعمل في المتصفح فقط', '`switch` only works in the browser'),
      B('الأرقام تحتاج إلى علامتين حولها', 'numbers need two quotes around them'),
      B('‏`argv` تبدأ من المكان صفر', '`argv` begins at the place zero')
    ], B('‏`"2"` ليست `2`. حوّل بـ`Number` قبل `switch`.', '`"2"` is not `2`. Convert with `Number` before the `switch`.')),
    Q(B('جرّبت `switch` بحالة `new` وعملت. هل انتهيت؟', 'You tried a `switch` with the case `new`, and it works. Are you done?'), [
      B('لا، `break` الناقصة تظهر في حالتها فقط', 'no, a missing `break` only shows in its own case'),
      B('نعم، الحالات كلها لها الشكل نفسه', 'yes, all of the cases have the same form'),
      B('نعم، لأن المحرر لم يعرض أي خط أحمر', 'yes, as the editor did not show a red line'),
      B('لا، يجب أن تُجرّب في متصفحين', 'no, it has to be tried in two browsers')
    ], B('جرّب كل `case` مرة، ومعها قيمة ليست في القائمة.', 'Try each `case` once, and with them a value that is not in the list.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s += i;\n}\nconsole.log(s);\n```', 'What does this code print?\n\n```js\nlet s = 0;\nfor (let i = 1; i <= 4; i++) {\n  s += i;\n}\nconsole.log(s);\n```'), ['10'], B('‏1 + 2 + 3 + 4 هي 10. مع `<=` تدخل الأربعة أيضاً.', '1 + 2 + 3 + 4. With `<=` the four is included.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst list = ["a", "b", "c"];\nlet out = "";\nfor (let i = list.length - 1; i >= 0; i--) {\n  out += list[i];\n}\nconsole.log(out);\n```', 'What does this code print?\n\n```js\nconst list = ["a", "b", "c"];\nlet out = "";\nfor (let i = list.length - 1; i >= 0; i--) {\n  out += list[i];\n}\nconsole.log(out);\n```'), ['cba'], B('تبدأ من آخر مكان، وهو 2، وتنزل إلى المكان 0.', 'From the last place, 2, down to 0.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\nfor (const ch of "banana") {\n  if (ch === "a") n += 1;\n}\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\nfor (const ch of "banana") {\n  if (ch === "a") n += 1;\n}\nconsole.log(n);\n```'), ['3'], B('الحلقة تمر على كل حرف، والعدّاد يزيد عند `a` فقط.', 'The loop goes over each letter, and the counter only grows at `a`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet out = "";\nfor (let m = 30; m > 0; m -= 10) {\n  out += m + " ";\n}\nconsole.log(out.trim());\n```', 'What does this code print?\n\n```js\nlet out = "";\nfor (let m = 30; m > 0; m -= 10) {\n  out += m + " ";\n}\nconsole.log(out.trim());\n```'), ['30 20 10'], B('ينقص عشرة كل دورة، والصفر لا يمر من السؤال `m > 0`.', 'Zero does not pass the question `m > 0`.'), {}),
    Q(B('حلقة على قائمة من 4 كتبت فيها `i <= list.length`. ما الذي تراه في آخر دورة؟', 'In a loop over a list of 4 you wrote `i <= list.length`. What do you see in the last round?'), [
      '`undefined`',
      '`null`',
      '`0`',
      '`SyntaxError`'
    ], B('المكان 4 غير موجود في القائمة، لأن آخر مكان هو 3.', 'There is no place 4, as the last place is 3.')),
    Q(B('المجموع 50 والصحيح 550، وأول طلب كان 500. أين الخطأ؟', 'The sum is 50 and should be 550, and the first order was 500. Where is the mistake?'), [
      B('الحلقة بدأت من المكان 1', 'the loop began at place 1'),
      B('الحلقة دارت مرة زائدة', 'the loop ran one round too many'),
      B('القيم نصوص ولم تُحوّل', 'the values are text, not converted'),
      B('‏`sum` داخل الحلقة', '`sum` is inside the loop')
    ], B('الأول مكانه 0. والرقم الخاطئ المعقول أخطر من رسالة خطأ.', 'The first has the place 0. A wrong number that looks fine is worse than an error.')),
    Q(B('لماذا لا نستعمل `Number(ch) >= 0` لنبقي الأرقام من نص؟', 'To keep the digits of a text, why do we not use `Number(ch) >= 0`?'), [
      B('المسافة تصير صفراً فتمر', 'a space becomes zero, and passes'),
      B('الأصفار لا تمر من السؤال', 'the zeros do not pass the question'),
      B('‏`Number` لا تقبل حرفاً واحداً', '`Number` does not take one letter'),
      B('الناتج رقم ولا يُضاف إلى نص', 'a number can not be added to text')
    ], B('‏`Number(" ")` صفر. اسأل هل الحرف في `"0123456789"`.', '`Number(" ")` is zero. Ask whether the letter is in `"0123456789"`.')),
    Q(B('أي حلقة تختار لتطبع كل اسم في القائمة، بلا ترقيم؟', 'Which loop do you choose to print each name of a list, without numbers?'), [
      '`for (const name of names)`',
      '`for (const name in names)`',
      '`for (let i = 1; i <= names; i++)`',
      '`while (names.length > 0)`'
    ], B('لا بداية ولا نهاية تخطئ فيهما. و`in` تعطي الأماكن.', 'It has no start and no end to get wrong. And `in` gives the places.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 17;\nlet weeks = 0;\nwhile (n >= 7) {\n  n -= 7;\n  weeks += 1;\n}\nconsole.log(weeks, n);\n```', 'What does this code print?\n\n```js\nlet n = 17;\nlet weeks = 0;\nwhile (n >= 7) {\n  n -= 7;\n  weeks += 1;\n}\nconsole.log(weeks, n);\n```'), ['2 3'], B('‏17 ثم 10 ثم 3. أي أسبوعان كاملان وثلاثة أيام.', '17, then 10, then 3. Two weeks and three days.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet s = 0;\nfor (const n of [5, -1, 7]) {\n  if (n < 0) continue;\n  s += n;\n}\nconsole.log(s);\n```', 'What does this code print?\n\n```js\nlet s = 0;\nfor (const n of [5, -1, 7]) {\n  if (n < 0) continue;\n  s += n;\n}\nconsole.log(s);\n```'), ['12'], B('‏`continue` تركت ‎-1 وحدها، والحلقة أكملت.', '`continue` only left out the -1, and the loop went on.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet s = 0;\nfor (const n of [5, -1, 7]) {\n  if (n < 0) break;\n  s += n;\n}\nconsole.log(s);\n```', 'What does this code print?\n\n```js\nlet s = 0;\nfor (const n of [5, -1, 7]) {\n  if (n < 0) break;\n  s += n;\n}\nconsole.log(s);\n```'), ['5'], B('‏`break` أنهت الحلقة كلها، فلم تصل إلى 7.', '`break` ended the whole loop, so it did not get to 7.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet rounds = 0;\nwhile (false) {\n  rounds += 1;\n}\nconsole.log(rounds);\n```', 'What does this code print?\n\n```js\nlet rounds = 0;\nwhile (false) {\n  rounds += 1;\n}\nconsole.log(rounds);\n```'), ['0'], B('‏`while` تسأل أولاً. الجواب لا من البداية، فلا دورة واحدة.', '`while` asks first. The answer is no from the start, so there is not one round.'), {}),
    Q(B('‏`while (n !== 10) { n += 3; }` و`n` تبدأ من 0. ماذا يحدث؟', '`while (n !== 10) { n += 3; }`, with `n` from 0. What happens?'), [
      B('لا تقف، لأنها تقفز من 9 إلى 12', 'it does not stop, as it jumps from 9 to 12'),
      B('تقف عند 10 بعد أربع دورات تماماً', 'it stops at 10, after exactly four rounds'),
      B('تقف عند 9 لأن 12 أكبر من 10', 'it stops at 9, because 12 is above 10'),
      B('لا تبدأ، لأن الصفر يساوي «لا»', 'it does not begin, since zero means no')
    ], B('اكتب `<` بدل `!==`، فلا يهم على أي رقم تهبط.', 'Write `<` in place of `!==`, and it does not matter on which number it lands.')),
    Q(B('برنامج يعيد الإرسال «حتى ينجح». ما الخطر؟', 'A program sends again “until it works”. What is the danger?'), [
      B('يدور بلا نهاية يوم يتعطل الخادم', 'it runs for ever on the day the server is down'),
      B('ينجح من أول مرة ويرسل مرة واحدة', 'it works the first time, and only sends once'),
      B('يحتاج إلى `for` بدل `while`', 'it needs a `for` in place of the `while`'),
      B('يرسل أبطأ من برنامج بلا حلقة', 'it sends slower than one without a loop')
    ], B('ضع حداً، وانتظاراً يكبر، واسأل بعد الحلقة هل نجحت.', 'Add a limit, a wait that grows, and ask after the loop whether it worked.')),
    Q(B('بحثت بـ`found = 0` والقائمة فيها صفر حقيقي. ما المشكلة؟', 'You searched with `found = 0`, and the list has a real zero. What is the trouble?'), [
      B('لا تفرق بين «وجدت صفراً» و«لم أجد»', '“found a zero” and “found nothing” look the same'),
      B('‏`break` لا تعمل إذا كانت القيمة صفراً', 'a `break` does not work when the value is a zero'),
      B('الحلقة تبدأ من بعد الصفر الذي وجدته', 'the loop begins after the zero that it found'),
      B('الصفر يصير نصاً بعد نهاية الحلقة', 'the zero turns into text at the end of the loop')
    ], B('ابدأ بـ`null`. لا تشبه أي جواب حقيقي قد تجده.', 'Begin with `null`. It does not look like any real answer at all.')),
    Q(B('‏`for (let i = 0; i < 3; i++);` ثم كتلة. كم مرة تُنفَّذ الكتلة؟', '`for (let i = 0; i < 3; i++);` and then a block. How often is the block run?'), [
      B('مرة واحدة', 'once'),
      B('ثلاث مرات', 'three times'),
      B('أربع مرات', 'four times'),
      B('ولا مرة', 'not at all')
    ], B('الفاصلة المنقوطة هي جسم الحلقة! والكتلة بعدها عادية.', 'The semicolon is the body of the loop! The block after it is an ordinary one.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet best = null;\nfor (const n of [4, 9, 2, 9]) {\n  if (best === null || n > best) best = n;\n}\nconsole.log(best);\n```', 'What does this code print?\n\n```js\nlet best = null;\nfor (const n of [4, 9, 2, 9]) {\n  if (best === null || n > best) best = n;\n}\nconsole.log(best);\n```'), ['9'], B('الأفضل حتى الآن: 4 ثم 9. ومع `>` لا تأخذ الثانية مكان الأولى.', 'The best so far: 4, and then 9. With `>` the second nine does not take the place of the first.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst c = {};\nfor (const k of ["x", "y", "x", "x"]) {\n  c[k] = (c[k] ?? 0) + 1;\n}\nconsole.log(Object.keys(c).length, c.x);\n```', 'What does this code print?\n\n```js\nconst c = {};\nfor (const k of ["x", "y", "x", "x"]) {\n  c[k] = (c[k] ?? 0) + 1;\n}\nconsole.log(Object.keys(c).length, c.x);\n```'), ['2 3'], B('في الجدول مفتاحان مختلفان، و`x` ظهرت ثلاث مرات.', 'Two different keys, and `x` shows up three times.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nlet n = 0;\nfor (let a = 0; a < 3; a++) {\n  for (let b = 0; b < 4; b++) {\n    if (b === 2) break;\n    n += 1;\n  }\n}\nconsole.log(n);\n```', 'What does this code print?\n\n```js\nlet n = 0;\nfor (let a = 0; a < 3; a++) {\n  for (let b = 0; b < 4; b++) {\n    if (b === 2) break;\n    n += 1;\n  }\n}\nconsole.log(n);\n```'), ['6'], B('‏`break` تنهي الداخلية عند 2، فتعد اثنتين في كل دورة من ثلاث.', '`break` ends the inner loop at 2, so each of the three rounds counts two.'), {}),
    Q(B('مقارنة كل طلب من 30 ألفاً بكل طلب آخر بطيئة. لماذا؟', 'Comparing each of 30 thousand orders with each other one is slow. Why?'), [
      B('الدورات تُضرب: 900 مليون', 'the rounds multiply: 900 million'),
      B('الدورات تُجمع: 60 ألفاً', 'the rounds are added: 60 thousand'),
      B('‏`for` أبطأ من `while` بكثير', '`for` is much slower than `while`'),
      B('الأسماء داخل الحلقة طويلة', 'the names in the loop are long')
    ], B('حلقة داخل حلقة تضرب العدد في نفسه. الأسبوع 7 يحلها بجدول.', 'A loop inside a loop multiplies the number by itself. Week 7 solves it with a table.')),
    Q(B('نسخت ناتج الكود إلى عمود «المنتظر» في جدول الاختبار. ما الذي يختبره الآن؟', 'You copied the output of the code into the column “expected” of the test table. What does it test now?'), [
      B('أن الكود يساوي نفسه، صحيحاً كان أو لا', 'that the code equals itself, right or wrong'),
      B('أن القاعدة التي قالتها هدى مفهومة للجميع', 'that the rule of Huda is clear to everybody'),
      B('أن الحدود كلها فيها `>=` لا `>`', 'that all the limits have `>=`, and not `>`'),
      B('أن الحلقة تدور بعدد الصفوف', 'that the loop has as many rounds as rows')
    ], B('الجواب المنتظر يأتي من القاعدة: من هدى أو من ورقة وقلم.', 'The expected answer comes from the rule: from Huda, or from paper and a pencil.')),
    Q(B('في التقرير: RYD 3، و`ryd` 1. المجموع صحيح. ماذا تصلح؟', 'The report says RYD 3 and `ryd` 1. The sum is right. What do you repair?'), [
      B('أكبّر حروف المدينة قبل العد', 'make the city capitals before counting'),
      B('أجمع السطرين بيدي في كل تقرير', 'add the two lines by hand in each report'),
      B('أضيف `ryd` إلى جدول الرسوم', 'add `ryd` to the table of the fees'),
      B('أبدّل `const counts` بـ`let`', 'replace `const counts` with a `let`')
    ], B('المفتاح يُنظف عند الباب، فتصير كل كتابة للمدينة مفتاحاً واحداً.', 'A key is cleaned at the door, so each way of typing the city becomes one key.')),
    O(B('برنامج يقرأ أسطر الطلبات. رتّب ما يحدث لكل سطر:', 'A program reads the lines with the orders. Put in order what happens to each line.'), [
      B('زد رقم السطر', 'add one to the number of the line'),
      B('اترك الفارغ والتعليق', 'leave out the empty ones and the remarks'),
      B('فكّك السطر ونظّف أجزاءه', 'take the line apart and clean its parts'),
      B('ارفض ما لا يصلح برسالة', 'refuse what is not usable, with a message'),
      B('احسب المبلغ', 'work out the amount'),
      B('أضفه إلى مجموع اليوم', 'add it to the sum of the day')
    ], B('رقم السطر أولاً، وإلا اختلف عن الرقم الذي تراه هدى في المحرر.', 'The number of the line comes first, or it differs from the one that Huda sees in the editor.')),
    O(B('رقم خاطئ من حلقة. رتّب خطواتك:', 'A loop gives a wrong number. Put your steps in order.'), [
      B('اختر مدخلاً صغيراً من ثلاثة', 'choose a small input of three'),
      B('اكتب الجدول بقلم', 'write the table with a pencil'),
      B('اطبع القيم في كل دورة', 'print the values in each round'),
      B('جد أول سطر يختلفان فيه', 'find the first row where they differ'),
      B('أصلح سبباً واحداً وأعد', 'repair one reason and try again')
    ], B('الصغير أولاً: لا أحد يتبع 300 دورة بقلم.', 'The small one first: nobody follows 300 rounds with a pencil.')),
    O(B('محاولة الإرسال بحد. رتّب الكود من الأعلى:', 'Sending again, with a limit. Put the code in order from the top.'), [
      B('‏`let tries = 0;` و`let sent = false;`', '`let tries = 0;` and `let sent = false;`'),
      B('‏`while (!sent && tries < 4)`', '`while (!sent && tries < 4)`'),
      B('أرسل وزد المحاولات', 'send, and add one to the tries'),
      B('ضاعف الانتظار إذا فشلت', 'double the wait when it failed'),
      B('بعد الحلقة: اسأل هل `sent` صحيحة', 'after the loop: ask whether `sent` is true')
    ], B('السؤال بعد الحلقة يفرق بين النجاح وبين انتهاء المحاولات.', 'The question after the loop tells success from tries that are used up.'))
  ]
};
