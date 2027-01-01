// JavaScript week 4, day 6 — review, project of the month (the sales of the branches from a CSV file to a report), test bank for the whole month.
// Checked 2027-01-02: check.mjs gives 12 of 12 with the solution on Node 24, and the page ran in Edge.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع الشهر: مبيعات الفروع', 'Project of the month: the sales of the branches'),
  goal: B('تكتب برنامجاً كاملاً يقرأ ملفاً فيه أخطاء الناس، ويصنع منه تقريراً مرتباً صادقاً، ثم تشرح بثلاث جمل ماذا يعني. وبعده اختبار الشهر كله.',
        'Write a complete program that reads a file with the mistakes that people make, turns it into a sorted and honest report, and then say in three sentences what it means. After it comes the test of the whole month.'),
  review: [
    B('القائمة للأشياء المتشابهة، والسجل لما نعرفه عن شيء واحد. الأول مكانه 0، والأخير `at(-1)`.', 'A list is for things that are alike, and a record for what we know about one. The first has the place 0, and the last is `at(-1)`.'),
    B('لا تحذف وأنت تمر. ابنِ قائمة جديدة مما يبقى. واسأل عن ‎-1 قبل `splice`.', 'Do not remove while you go over a list. Build a new one of what stays. And ask about -1 before `splice`.'),
    B('‏`=` تعطي القائمة اسماً ثانياً. النسخة `[...list]`، وبكل الطبقات `structuredClone`.', '`=` gives a list a second name. A copy is `[...list]`, and with all layers `structuredClone`.'),
    B('‏`toSorted` مع دالة دائماً: `a - b` للأرقام، و`Intl.Collator` للأسماء، و`||` للمفتاح الثاني.', '`toSorted`, always with a function: `a - b` for numbers, `Intl.Collator` for names, and `||` for the second key.'),
    B('الوسيط مع المتوسط، والعدد بجانب النسبة، والمكرر يُعد ولا يُخفى.', 'The median with the mean, the count next to a share, and repeats are counted and not hidden.'),
    B('اقرأ الأعمدة بعناوينها، واسأل عن الناقص قبل أول صف.', 'Read the columns by their headings, and ask what is missing before the first row.')
  ],
  project: B('**مشروع الشهر: مبيعات الفروع.** كل أحد يصل لهدى ملف من ثلاثة فروع، جمعه سامي من ثلاثة أجهزة. فيه طلب مكرر، واسم فرع بثلاث كتابات، وصف ناقص. وعليها أن تقرر: أي فرع يحتاج إلى مساعدة؟ اكتب البرنامج الذي يجيب عنها، ولا يخفي شيئاً.\n\n**الملف `sales.csv`:**\n\n```\nid,date,branch,item,bags,price\n101,2027-01-03,Olaya,House blend,2,92.00\n102,2027-01-03,Malqa,Yirgacheffe,1,110.00\n103,2027-01-03,olaya,House blend,5,92.00\n104,2027-01-04,Airport,House blend,1,99.50\n102,2027-01-03,Malqa,Yirgacheffe,1,110.00\n105,2027-01-04,Airport,Yirgacheffe,3,118.00\n106,2027-01-04,Malqa,House blend,0,92.00\n\n107,2027-01-05, Olaya ,Yirgacheffe,2,110.00\n108,2027-01-05,Airport,House blend,12,95.00\n109,2027-01-05,Malqa,House blend,2\n104,2027-01-05,Airport,House blend,2,99.50\n```\n\n**والناتج من `node branches.mjs sales.csv`:**\n\n```\nLine 8: "0" is not a number of bags\nLine 12: needs 6 columns, and has 5\nLine 13: order 104 is there already, with other values\n1. Airport      3     1593.50   62.1%\n2. Olaya        3      864.00   33.7%\n3. Malqa        1      110.00    4.3%\n-------------------------------------\nOrders: 7, together 2567.50 SAR\nMean 366.79, median 220.00\nBest day: 2027-01-05, 1360.00 SAR\nLeft out: 1 repeated, 3 bad\n```\n\nابدأ بالسطرين اللذين يقرآن الملف، من مشروع الأسبوع الماضي.\n\n**القواعد:**\n\n- **العناوين** تسمّي الخانات، بأي ترتيب، وبأي حالة حروف، وقد تزيد. تحتاج إلى `id` و`date` و`branch` و`bags` و`price`. إذا نقص شيء: `console.error` بأسماء **كل** الناقص، و`process.exit(1)`، ولا سطر من التقرير.\n- **الفرع:** بلا مسافات، وأول حرف كبير والباقي صغير. ثلاث كتابات تصير فرعاً واحداً.\n- **المكرر:** الرقم `id` نفسه، مع التاريخ والفرع والمبلغ أنفسها: يُعد ولا يُحسب. وإذا اختلف شيء منها: سطر خاطئ يُسمّى، ويقرر إنسان.\n- **السطر الخاطئ:** عدد أعمدة مختلف، أو خانة ناقصة، أو أكياس ليست عدداً صحيحاً فوق الصفر، أو سعر ليس فوق الصفر. `Line 8:` وسبب. وسطر العناوين هو السطر 1، والأسطر الفارغة تُترك وتُعد.\n- **الترتيب:** الأكثر مبيعاً أولاً. وعند التساوي بالاسم، و`Branch 2` قبل `Branch 10`.\n- **الأعمدة:** `1. ` ثم الاسم 10، والعدد 4، والمبلغ 12، والنسبة 8، وكلها إلى اليمين إلا الاسم. والخط 37 شرطة.\n- **أفضل يوم** بالمبلغ، وعند التساوي الأقدم.\n- بلا أي طلب سليم: `No orders.` ثم سطر المتروك فقط.\n\n**الفاحص** `check.mjs` من الأسفل، اثنا عشر ملفاً، ويعرض لك خطأ واحداً في المرة.\n\n**الجزء الثاني، `branches.html`:** خانة للصق، وقائمة اختيار للترتيب (المبيعات، الاسم، العدد)، وجدول الفروع.\n\n**والجزء الثالث بلا كود:** اكتب لهدى ثلاث جمل. أي فرع يحتاج إلى مساعدة، وما الذي لا تعرفه من هذا الملف، وما الذي يجب أن يراجعه سامي.\n\nلا تنظر إلى الحل قبل 9 من 12.',
        '**The project of the month: the sales of the branches.** Each Sunday Huda gets a file from three branches, which Sami collected from three computers. It has an order that came twice, the name of a branch typed in three ways, and a row that is not complete. And a decision is waiting: which branch needs help? Write the program that answers it, and that hides nothing.\n\n**The file `sales.csv`:**\n\n```\nid,date,branch,item,bags,price\n101,2027-01-03,Olaya,House blend,2,92.00\n102,2027-01-03,Malqa,Yirgacheffe,1,110.00\n103,2027-01-03,olaya,House blend,5,92.00\n104,2027-01-04,Airport,House blend,1,99.50\n102,2027-01-03,Malqa,Yirgacheffe,1,110.00\n105,2027-01-04,Airport,Yirgacheffe,3,118.00\n106,2027-01-04,Malqa,House blend,0,92.00\n\n107,2027-01-05, Olaya ,Yirgacheffe,2,110.00\n108,2027-01-05,Airport,House blend,12,95.00\n109,2027-01-05,Malqa,House blend,2\n104,2027-01-05,Airport,House blend,2,99.50\n```\n\n**And this is what `node branches.mjs sales.csv` prints:**\n\n```\nLine 8: "0" is not a number of bags\nLine 12: needs 6 columns, and has 5\nLine 13: order 104 is there already, with other values\n1. Airport      3     1593.50   62.1%\n2. Olaya        3      864.00   33.7%\n3. Malqa        1      110.00    4.3%\n-------------------------------------\nOrders: 7, together 2567.50 SAR\nMean 366.79, median 220.00\nBest day: 2027-01-05, 1360.00 SAR\nLeft out: 1 repeated, 3 bad\n```\n\nBegin with the two lines that read the file, from the project of last week.\n\n**The rules:**\n\n- **The headings** name the fields, in any order, in capitals or not, and there may be more of them. You need `id`, `date`, `branch`, `bags` and `price`. When something is missing: `console.error` with the names of **all** that is missing, `process.exit(1)`, and not one line of the report.\n- **The branch:** no spaces around it, the first letter a capital and the rest small. Three ways of typing become one branch.\n- **A repeat:** the same `id` with the same date, branch and amount is counted, and left out of the sums. When any of them differs, it is a bad line that is named, and a person decides.\n- **A bad line:** another number of columns, an empty field, bags that are not a whole number above zero, or a price that is not above zero. `Line 8:` and a reason. The headings are line 1, and empty lines are left out but do count.\n- **The order:** the best sales first. For equals go by the name, with `Branch 2` before `Branch 10`.\n- **The columns:** `1. `, then the name in 10, the count in 4, the amount in 12 and the share in 8, all to the right except for the name. The rule is 37 dashes.\n- **The best day** goes by the amount, and for equals it is the earlier one.\n- With no good order at all: `No orders.`, and then only the line with what was left out.\n\n**The checker** `check.mjs` is below, with twelve files, and it shows you one mistake at a time.\n\n**Part two, `branches.html`:** a box to paste into, a list to choose the order (sales, name, count), and the table of the branches.\n\n**And part three has no code:** write three sentences to Huda. Which branch needs help, what you do not know from this file, and what Sami has to look at.\n\nDo not look at the solution before 9 of 12.'),
  data: `// ----- check.mjs -----
// check.mjs    runs your branches.mjs on twelve small files and compares.   node check.mjs
// After "Line 3:" you may write what you like, but write something.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const HEAD = "id,date,branch,item,bags,price", LINE = "-------------------------------------";
const cases = [
  ["one order", [HEAD, "1,2027-01-03,Olaya,House,2,92.50"],
    ["1. Olaya        1      185.00  100.0%", LINE, "Orders: 1, together 185.00 SAR", "Mean 185.00, median 185.00", "Best day: 2027-01-03, 185.00 SAR", "Left out: 0 repeated, 0 bad"]],
  ["two branches, the larger first; an even number of orders", [HEAD, "1,2027-01-03,Malqa,House,1,100", "2,2027-01-04,Olaya,House,3,100"],
    ["1. Olaya        1      300.00   75.0%", "2. Malqa        1      100.00   25.0%", LINE, "Orders: 2, together 400.00 SAR", "Mean 200.00, median 200.00", "Best day: 2027-01-04, 300.00 SAR", "Left out: 0 repeated, 0 bad"]],
  ["the columns in another order, and one more", ["Price, Branch ,id,note,BAGS,date", "50,Olaya,1,gift,2,2027-01-03"],
    ["1. Olaya        1      100.00  100.0%", LINE, "Orders: 1, together 100.00 SAR", "Mean 100.00, median 100.00", "Best day: 2027-01-03, 100.00 SAR", "Left out: 0 repeated, 0 bad"]],
  ["one branch typed in three ways", [HEAD, "1,2027-01-03,olaya,House,1,10", "2,2027-01-03, OLAYA ,House,1,20", "3,2027-01-03,Olaya,House,1,60"],
    ["1. Olaya        3       90.00  100.0%", LINE, "Orders: 3, together 90.00 SAR", "Mean 30.00, median 20.00", "Best day: 2027-01-03, 90.00 SAR", "Left out: 0 repeated, 0 bad"]],
  ["equal sales: in order of the name, 2 before 10", [HEAD, "1,2027-01-03,Branch 10,House,1,50", "2,2027-01-03,Branch 2,House,1,50"],
    ["1. Branch 2     1       50.00   50.0%", "2. Branch 10    1       50.00   50.0%", LINE, "Orders: 2, together 100.00 SAR", "Mean 50.00, median 50.00", "Best day: 2027-01-03, 100.00 SAR", "Left out: 0 repeated, 0 bad"]],
  ["the same order twice, and one that was changed", [HEAD, "7,2027-01-03,Olaya,House,1,50", "7,2027-01-03,Olaya,House,1,50", "7,2027-01-03,Olaya,House,2,50"],
    ["Line 4:", "1. Olaya        1       50.00  100.0%", LINE, "Orders: 1, together 50.00 SAR", "Mean 50.00, median 50.00", "Best day: 2027-01-03, 50.00 SAR", "Left out: 1 repeated, 1 bad"]],
  ["bad rows are named by their line, and the good ones go on", [HEAD, "1,2027-01-03,Olaya,House,0,50", "", "2,2027-01-03,Olaya,House,1,free", "3,2027-01-03,Olaya,House,1", "4,2027-01-03,,House,1,50", "5,2027-01-03,Olaya,House,1,50"],
    ["Line 2:", "Line 4:", "Line 5:", "Line 6:", "1. Olaya        1       50.00  100.0%", LINE, "Orders: 1, together 50.00 SAR", "Mean 50.00, median 50.00", "Best day: 2027-01-03, 50.00 SAR", "Left out: 0 repeated, 4 bad"]],
  ["amounts that are wrong when they are sorted as text", [HEAD, "1,2027-01-03,Olaya,House,1,9", "2,2027-01-03,Olaya,House,1,1000", "3,2027-01-03,Olaya,House,1,45"],
    ["1. Olaya        3     1054.00  100.0%", LINE, "Orders: 3, together 1054.00 SAR", "Mean 351.33, median 45.00", "Best day: 2027-01-03, 1054.00 SAR", "Left out: 0 repeated, 0 bad"]],
  ["two days that are equal: the earlier one; cents that do not get lost", [HEAD, "1,2027-01-05,Olaya,House,3,0.10", "2,2027-01-04,Olaya,House,1,0.30"],
    ["1. Olaya        2        0.60  100.0%", LINE, "Orders: 2, together 0.60 SAR", "Mean 0.30, median 0.30", "Best day: 2027-01-04, 0.30 SAR", "Left out: 0 repeated, 0 bad"]],
  ["a file as Excel writes it, with a hidden mark at the front", ["\\uFEFF" + HEAD, "1,2027-01-03,Olaya,House,2,92.50"],
    ["1. Olaya        1      185.00  100.0%", LINE, "Orders: 1, together 185.00 SAR", "Mean 185.00, median 185.00", "Best day: 2027-01-03, 185.00 SAR", "Left out: 0 repeated, 0 bad"]],
  ["only headings", [HEAD], ["No orders.", "Left out: 0 repeated, 0 bad"]],
  ["two headings are missing: refused, with both names", ["id,date,item,bags,cost", "1,2027-01-03,House,2,92.50"], null],
];
const dir = mkdtempSync(join(tmpdir(), "branches-"));
let right = 0;
let wrong = 0;
for (const [title, lines, want] of cases) {
  const file = join(dir, "sales.csv");
  writeFileSync(file, lines.join("\\r\\n") + "\\r\\n");          // as Windows writes it
  const got = spawnSync(process.execPath, ["branches.mjs", file], { encoding: "utf8", timeout: 10000 });
  const text = got.stdout.replaceAll("\\r", "").trimEnd(), out = text.split("\\n");
  const same = want === null
    ? got.status === 1 && text === "" && got.stderr.includes("branch") && got.stderr.includes("price")
    : out.length === want.length && want.every((w, i) => w.startsWith("Line ") ? out[i].startsWith(w) && out[i].length > w.length + 3 : out[i].trimEnd() === w);
  if (same) { right++; continue; }
  wrong += 1;
  if (wrong > 1) { console.log(\`also wrong: \${title}\`); continue; }         // one at a time
  console.log(\`\\n\${title}\\n--- the file\\n\${lines.join("\\n")}\\n--- should print\\n\${want === null ? "nothing; console.error with the names of both columns, and process.exit(1)" : want.join("\\n")}\\n--- printed\\n\${text || got.stderr.trim().split("\\n").slice(0, 5).join("\\n") || "nothing in ten seconds"}\\n\`);
}
rmSync(dir, { recursive: true });
console.log(\`\\n\${right} of \${cases.length} files\`);`,
  doneIf: [
    B('‏`node check.mjs` يقول `12 of 12 files`.', '`node check.mjs` says `12 of 12 files`.'),
    B('نقلت عمود السعر إلى الأول في الملف، ولم تغيّر الكود.', 'You moved the column with the price to the front of the file, and did not change the code.'),
    B('كل صف متروك مسمّى أو معدود.', 'Each row that was left out is named or counted.'),
    B('لا يوجد `sort()` بلا دالة إلا للتواريخ.', 'There is no `sort()` without a function, except for the dates.'),
    B('الصفحة ترتّب بثلاث طرق من القائمة نفسها.', 'The page sorts in three ways from the same list.'),
    B('كتبت الجمل الثلاث، وقرأها شخص لم ير الملف وفهمها.', 'You wrote the three sentences, and somebody who did not see the file read and understood them.')
  ],
  solution: B('**خمس خطوات، وكل واحدة تسلّم للتالية شيئاً أنظف:** العناوين، ثم سجلات سليمة، ثم مجموعات، ثم سجل لكل فرع مرتب، ثم الطباعة. لا حساب داخل الطباعة، ولا طباعة داخل الحساب، إلا الأسطر الخاطئة.\n\n**الناقص كله في رسالة واحدة.** من يقول أول ناقص فقط يرسل سامي ثلاث مرات إلى الملف. اجمع الأسماء في قائمة ثم `join`.\n\n**المكرر والمعدّل.** نبحث بـ`find` عن الرقم بين السليم. إذا تطابقت القيم فهو ضغطة ثانية. وإذا اختلفت فلا نعرف أيهما الصحيح. في الملف الطلب 104 جاء مرة بكيس ومرة بكيسين. لو أخذنا الأخير بصمت لغيّرنا مبيعات المطار بلا أن يعرف أحد.\n\n**النسب 62.1 و33.7 و4.3 مجموعها 100.1!** هذا هو التقريب من أمس. لم نصلحه ولم نخبئه.\n\n**`sort()` بلا دالة مرة واحدة:** لأيام مثل `2027-01-03`. هذا الشكل وحده يجعل ترتيب النص هو ترتيب الزمن. وهو سبب كتابة التواريخ هكذا في كل الأنظمة.\n\n**ماذا تقول لهدى؟** الملقا باعت 4.3%، لكن من أربعة أسطر لها في الملف حُسب واحد: اثنان خاطئان وواحد مكرر. فقد تكون المشكلة في إدخال البيانات لا في البيع! والمطار أولاً بفضل طلب واحد من 12 كيساً: بلا هذا الطلب يصير بعد العليا. والوسيط 220 مقابل متوسط 366.79 يقول لك هذا قبل أن تفتح الملف. الجمل الثلاث هي التقرير، والأرقام دليلها.\n\n**`find` داخل حلقة بطيئة مع الكثير:** لكل صف تمر على كل ما قبله. مع ألف صف لا تشعر بها، ومع مئة ألف تنتظر. الحل `Map` في الأسبوع 7.',
        '**Five steps, and each hands something cleaner to the next:** the headings, then good records, then groups, then a sorted record for each branch, and then the printing. There is no calculation inside the printing, and no printing inside the calculation, except for the bad lines.\n\n**All that is missing in one message.** Whoever names only the first missing column sends Sami back to the file three times. Collect the names in a list, and then `join`.\n\n**A repeat and a change.** With `find` we look for the number among the good ones. When the values are the same, it was a second press. When they differ, we do not know which is right. In the file order 104 came once with one bag and once with two. With a silent “take the last one” we would change the sales of the airport, and nobody would know.\n\n**The shares 62.1, 33.7 and 4.3 add up to 100.1!** This is the rounding from yesterday. We did not repair it, and we did not hide it.\n\n**A `sort()` without a function, once:** for days like `2027-01-03`. Only in this form is the order of the text the order of time. It is the reason why all systems write dates in this way.\n\n**What do you tell Huda?** Malqa sold 4.3%, but of its four lines in the file only one was counted: two are bad and one is a repeat. So the trouble may be in the typing, and not in the selling! And the airport is first because of a single order of 12 bags: without it, it would come after Olaya. The median of 220 next to a mean of 366.79 tells you this before you open the file. The three sentences are the report, and the numbers are the proof.\n\n**A `find` inside a loop is slow for many rows:** for each row you go over all the ones before it. With a thousand rows you do not feel it, and with a hundred thousand you wait. The answer is a `Map`, in week 7.'),
  solutionCode: `// ----- branches.mjs -----
// branches.mjs    node branches.mjs sales.csv
import { readFileSync } from "node:fs";
const text = readFileSync(process.argv[2] ?? "sales.csv", "utf8");

// 1. the headings: where is what?
const [head, ...rows] = text.split("\\n");
const fields = [];
for (const name of head.split(",")) {
  fields.push(name.trim().toLowerCase());
}
const missing = [];
for (const need of ["id", "date", "branch", "bags", "price"]) {
  if (!fields.includes(need)) missing.push(need);
}
if (missing.length > 0) {
  console.error(\`Missing columns: \${missing.join(", ")}\`);
  process.exit(1);
}

// 2. each row becomes a record, or is named
const orders = [];
let repeated = 0;
let bad = 0;
for (let i = 0; i < rows.length; i++) {
  if (rows[i].trim() === "") continue;
  const line = i + 2;                                    // the headings are line 1
  const parts = rows[i].split(",");
  const record = {};
  for (let f = 0; f < fields.length; f++) {
    record[fields[f]] = (parts[f] ?? "").trim();
  }
  const bags = Number(record.bags);
  const price = Math.round(Number(record.price) * 100);
  const branch = record.branch.slice(0, 1).toUpperCase() + record.branch.slice(1).toLowerCase();
  const order = { id: record.id, date: record.date, branch, total: bags * price };
  const before = orders.find(o => o.id === order.id);

  let problem = "";
  if (parts.length !== fields.length) {
    problem = \`needs \${fields.length} columns, and has \${parts.length}\`;
  } else if (order.id === "" || order.date === "" || branch === "") {
    problem = "the id, the date or the branch is empty";
  } else if (!(Number.isInteger(bags) && bags > 0)) {
    problem = \`"\${record.bags}" is not a number of bags\`;
  } else if (!(price > 0)) {
    problem = \`"\${record.price}" is not a price\`;
  } else if (before !== undefined) {
    if (before.date === order.date && before.branch === branch && before.total === order.total) {
      repeated += 1;
      continue;
    }
    problem = \`order \${order.id} is there already, with other values\`;
  }
  if (problem !== "") {
    console.log(\`Line \${line}: \${problem}\`);
    bad += 1;
    continue;
  }
  orders.push(order);
}
if (orders.length === 0) {
  console.log("No orders.");
  console.log(\`Left out: \${repeated} repeated, \${bad} bad\`);
  process.exit(0);
}

// 3. groups, and the sums that we need
const groups = {};
const days = {};
const totals = [];
let all = 0;
for (const order of orders) {
  groups[order.branch] ??= [];
  groups[order.branch].push(order);
  days[order.date] = (days[order.date] ?? 0) + order.total;
  totals.push(order.total);
  all += order.total;
}

// 4. one record for each branch, and then the order of the report
const branches = [];
for (const [name, list] of Object.entries(groups)) {
  let sum = 0;
  for (const order of list) sum += order.total;
  branches.push({ name, count: list.length, sum });
}
const names = new Intl.Collator("en", { numeric: true });
branches.sort((a, b) => b.sum - a.sum || names.compare(a.name, b.name));

// 5. print
for (let i = 0; i < branches.length; i++) {
  const { name, count, sum } = branches[i];
  const share = (sum / all * 100).toFixed(1) + "%";
  console.log(\`\${i + 1}. \${name.padEnd(10)}\${String(count).padStart(4)}\${(sum / 100).toFixed(2).padStart(12)}\${share.padStart(8)}\`);
}
let bestDay = null;
for (const day of Object.keys(days).sort()) {
  if (bestDay === null || days[day] > days[bestDay]) bestDay = day;
}
const sorted = totals.toSorted((a, b) => a - b);
const middle = Math.floor(sorted.length / 2);
const median = sorted.length % 2 === 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
console.log("-".repeat(37));
console.log(\`Orders: \${orders.length}, together \${(all / 100).toFixed(2)} SAR\`);
console.log(\`Mean \${(all / orders.length / 100).toFixed(2)}, median \${(median / 100).toFixed(2)}\`);
console.log(\`Best day: \${bestDay}, \${(days[bestDay] / 100).toFixed(2)} SAR\`);
console.log(\`Left out: \${repeated} repeated, \${bad} bad\`);

// ----- branches.html -----
<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Branches</title></head>
<body>
  <p><label for="csv">Paste the sales:</label></p>
  <p><textarea id="csv" rows="7" cols="44">id,date,branch,bags,price
101,2027-01-03,Olaya,2,92.00
102,2027-01-03,Malqa,1,110.00
103,2027-01-04,Olaya,5,92.00
104,2027-01-04,Airport,1,99.50</textarea></p>
  <p>
    <label for="by">Sort by</label>
    <select id="by"><option value="sum">sales</option><option value="name">name</option><option value="count">orders</option></select>
    <button id="go">Show</button>
  </p>
  <pre id="report"></pre>
  <script>
    const names = new Intl.Collator("en", { numeric: true });

    document.querySelector("#go").addEventListener("click", () => {
      const report = document.querySelector("#report");
      const [head, ...rows] = document.querySelector("#csv").value.trim().split("\\n");
      const fields = [];
      for (const name of head.split(",")) fields.push(name.trim().toLowerCase());
      for (const need of ["branch", "bags", "price"]) {
        if (!fields.includes(need)) {
          report.textContent = \`The column "\${need}" is missing.\`;
          return;
        }
      }

      const branches = [];
      let bad = 0;
      for (const row of rows) {
        const parts = row.split(",");
        const name = (parts[fields.indexOf("branch")] ?? "").trim();
        const total = Number(parts[fields.indexOf("bags")]) * Math.round(Number(parts[fields.indexOf("price")]) * 100);
        if (name === "" || !(total > 0)) {
          bad += 1;
          continue;
        }
        let branch = branches.find(b => b.name.toLowerCase() === name.toLowerCase());
        if (branch === undefined) {
          branch = { name, count: 0, sum: 0 };
          branches.push(branch);
        }
        branch.count += 1;
        branch.sum += total;
      }

      const by = document.querySelector("#by").value;
      const sorted = by === "name"
        ? branches.toSorted((a, b) => names.compare(a.name, b.name))
        : branches.toSorted((a, b) => b[by] - a[by] || names.compare(a.name, b.name));
      let text = "";
      for (const branch of sorted) {
        text += branch.name.padEnd(12) + String(branch.count).padStart(4) + (branch.sum / 100).toFixed(2).padStart(12) + "\\n";
      }
      report.textContent = text + \`Left out: \${bad}\`;
    });
  </script>
</body>
</html>`,
  pitfalls: [
    B('**رقم السطر خاطئ بواحد أو اثنين.** `rows[0]` هو السطر 2 في الملف، لأن العناوين أخذت الأول والأماكن تبدأ من صفر: `i + 2`. وإذا حذفت الفارغة قبل الحلقة ضاع العد.', '**The number of the line is off by one or two.** `rows[0]` is line 2 of the file, as the headings took the first and places begin at zero: `i + 2`. And when you remove the empty lines before the loop, the count is lost.'),
    B('**`undefined.trim()` في صف ناقص.** الخانة غير موجودة فيتوقف البرنامج قبل أن تسمّي السطر. اكتب `(parts[f] ?? "").trim()`.', '**`undefined.trim()` in a row that is too short.** The field is not there, and the program stops before you can name the line. Write `(parts[f] ?? "").trim()`.'),
    B('**تسأل عن المكرر قبل الخطأ.** صف خاطئ برقم موجود يُحسب مكرراً أو معدّلاً. افحص الصف أولاً، ثم اسأل هل رأيته.', '**Asking about a repeat before asking about mistakes.** A bad row with a known number is then counted as a repeat. Check the row first, and then ask whether you have seen it.'),
    B('**مجموع الكل من قائمة فيها المتروك.** يجب أن يكون مجموع الفروع هو مجموع الكل تماماً. اجمعهما وقارن، وهذا أرخص فحص لأي تقرير.', '**The sum of all comes from a list that still has what was left out.** The sums of the branches must be exactly the sum of all. Add them and compare: it is the cheapest check for any report.')
  ],
  test: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = ["x", "y", "z"];\nconsole.log(a.at(-1) + a[0]);\n```', 'What does this code print?\n\n```js\nconst a = ["x", "y", "z"];\nconsole.log(a.at(-1) + a[0]);\n```'), ['zx'], B('العنصر الأخير ثم الأول، ملتصقان لأنهما نصان.', 'The last and then the first, joined as both are text.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [1, 2];\na[4] = 5;\nconsole.log(a.length);\n```', 'What does this code print?\n\n```js\nconst a = [1, 2];\na[4] = 5;\nconsole.log(a.length);\n```'), ['5'], B('آخر مكان رقمه 4، فالطول 5، وفي الوسط فراغان.', 'The last place is 4, so the length is 5, with two holes in between.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst o = { name: "Reem", items: ["mug", "filter"] };\nconsole.log(o.items[1]);\n```', 'What does this code print?\n\n```js\nconst o = { name: "Reem", items: ["mug", "filter"] };\nconsole.log(o.items[1]);\n```'), ['filter'], B('الخانة `items` قائمة، ومكانها الثاني رقمه 1.', 'The field `items` is a list, and its second place has the number 1.'), {}),
    T(B('ما اسم الخطأ الذي يوقف هذا الكود؟\n\n```js\nconst a = [1, 2];\na = [3];\nconsole.log(a);\n```', 'What is the name of the error that stops this code?\n\n```js\nconst a = [1, 2];\na = [3];\nconsole.log(a);\n```'), ['TypeError'], B('‏`const` تمنع نقل الاسم إلى قائمة أخرى، ولا تمنع تغيير ما في القائمة.', 'A `const` does not let the name move to another list, but what is in the list may change.'), {}),
    Q(B('قائمة من 50 عميلاً، لكل منهم اسم وجوال ومدينة. ما الشكل؟', 'There are 50 customers, each with a name, a phone and a city. Which form?'), [
      B('قائمة سجلات', 'a list of records'),
      B('ثلاث قوائم متوازية', 'three lists side by side'),
      B('سجل فيه 150 خانة', 'a record with 150 fields'),
      B('نص فيه 50 سطراً', 'a text with 50 lines')
    ], B('كل عميل شيء واحد، والعملاء متشابهون وعددهم يتغير.', 'Each customer is one thing, and they are alike, with a count that changes.')),
    Q(B('‏`if (list)` لا تكشف القائمة الفارغة. ماذا تكتب؟', '`if (list)` does not find an empty list. What do you write?'), [
      '`list.length === 0`',
      '`list === []`',
      '`list === null`',
      '`list[0] === ""`'
    ], B('‏`list === []` تقارن عنوانين، فجوابها لا دائماً.', '`list === []` compares two addresses, so its answer is always no.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst s = [];\ns.push(1);\ns.push(2);\ns.push(3);\nconsole.log(s.pop() - s.shift());\n```', 'What does this code print?\n\n```js\nconst s = [];\ns.push(1);\ns.push(2);\ns.push(3);\nconsole.log(s.pop() - s.shift());\n```'), ['2'], B('‏`pop` أخذت 3 من الآخر، و`shift` أخذت 1 من الأول.', '`pop` took 3 from the end, and `shift` took 1 from the front.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = ["a", "b", "c", "d"];\na.splice(1, 2, "X");\nconsole.log(a.join(""));\n```', 'What does this code print?\n\n```js\nconst a = ["a", "b", "c", "d"];\na.splice(1, 2, "X");\nconsole.log(a.join(""));\n```'), ['aXd'], B('من المكان 1 خرج اثنان، ودخل `X` مكانهما.', 'At place 1 two went out, and `X` came in for them.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst list = [{ id: 1 }, { id: 2 }];\nconsole.log(list.find(x => x.id === 3)?.id ?? "none");\n```', 'What does this code print?\n\n```js\nconst list = [{ id: 1 }, { id: 2 }];\nconsole.log(list.find(x => x.id === 3)?.id ?? "none");\n```'), ['none'], B('لا يوجد رقم 3، فـ`find` تعطي `undefined`، و`??` تأخذ البديل.', 'There is no number 3, so `find` gives `undefined`, and `??` takes the other value.'), {}),
    Q(B('‏`list = list.push("Noor")` مع `let`. ما الذي صار في `list`؟', '`list = list.push("Noor")`, with a `let`. What is in `list` now?'), [
      B('رقم هو الطول الجديد', 'a number, the new length'),
      B('القائمة وفيها نور', 'the list, with Noor in it'),
      B('كلمة `Noor` وحدها', 'the word `Noor` alone'),
      B('القيمة `undefined`', 'the value `undefined`')
    ], B('‏`push` تغيّر القائمة وتعطي طولها. اكتبها وحدها في السطر.', '`push` changes the list and gives its length. Write it alone on the line.')),
    Q(B('تريد إلغاء طلب في سجل، وقد تسأل هدى لاحقاً عن الملغى. ما الأصح؟', 'An order is cancelled, and Huda may ask about cancelled orders later. What is best?'), [
      B('أكتب فيه `cancelled: true`', 'write `cancelled: true` into it'),
      B('أحذفه من القائمة بـ`splice`', 'remove it with a `splice`'),
      B('أجعل مبلغه صفراً وأتركه', 'set its amount to zero and leave it'),
      B('أنقله إلى أول القائمة', 'move it to the front of the list')
    ], B('ما حُذف لا يُسأل عنه. والصفر يغيّر المتوسط ويكذب.', 'Nobody can ask about what was removed. And a zero changes the mean, and is not true.')),
    Q(B('حلقة بـ`i++` وفيها `splice(i, 1)`. أي عنصر تتركه؟', 'A loop with `i++` has a `splice(i, 1)` in it. Which element does it leave out?'), [
      B('الذي يأتي بعد كل محذوف', 'the one that follows each removal'),
      B('أول عنصر في القائمة دائماً', 'always the first one of the list'),
      B('آخر عنصر في القائمة دائماً', 'always the last one of the list'),
      B('لا تترك شيئاً إذا بدأت من 0', 'none of them, when it begins at 0')
    ], B('الباقي يقترب خطوة و`i` تتقدم خطوة، فيقفز فوق واحد.', 'The others move up by one, and `i` moves on by one, so one is jumped over.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log([1, 2, 3, 4, 5].slice(1, 3).join());\n```', 'What does this code print?\n\n```js\nconsole.log([1, 2, 3, 4, 5].slice(1, 3).join());\n```'), ['2,3'], B('من المكان 1 إلى ما قبل المكان 3، أي عنصران.', 'From place 1 up to before place 3.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = { n: 1 };\nconst b = a;\nconst c = { ...a };\na.n = 9;\nconsole.log(b.n, c.n);\n```', 'What does this code print?\n\n```js\nconst a = { n: 1 };\nconst b = a;\nconst c = { ...a };\na.n = 9;\nconsole.log(b.n, c.n);\n```'), ['9 1'], B('‏`b` اسم ثانٍ للسجل، و`c` نسخة صُنعت قبل التغيير.', '`b` is a second name for the record, and `c` is a copy that was made before the change.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst [first, ...rest] = [4, 5, 6];\nconsole.log(first, rest.length);\n```', 'What does this code print?\n\n```js\nconst [first, ...rest] = [4, 5, 6];\nconsole.log(first, rest.length);\n```'), ['4 2'], B('الأول في اسم وحده، والباقي يُجمع في قائمة.', 'The first by itself, and the rest is collected in a list.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log({ ...{ a: 1, b: 2 }, b: 5 }.b);\n```', 'What does this code print?\n\n```js\nconsole.log({ ...{ a: 1, b: 2 }, b: 5 }.b);\n```'), ['5'], B('القيمة الأخيرة تربح، فضع التغيير بعد النقاط.', 'The last one wins, so the change stands after the dots.'), {}),
    Q(B('نسخت قائمة سجلات بـ`[...orders]` لتخفّض الأسعار في النسخة، فتغيّر الأصل. ما الحل؟', 'You copied a list of records with `[...orders]` to lower the prices in the copy, and the original changed. What do you do?'), [
      '`structuredClone(orders)`',
      '`[...[...orders]]`',
      '`orders.slice()`',
      '`const copy = orders`'
    ], B('النقاط و`slice` تنسخان طبقة واحدة، والسجلات تبقى مشتركة.', 'The dots and `slice` copy one layer, and the records are still shared.')),
    Q(B('‏25 صورة، في الصفحة 10. الصفحة 3 تبدأ من أي مكان؟', 'There are 25 pictures, 10 on a page. At which place does page 3 begin?'), [
      '20',
      '30',
      '21',
      '3'
    ], B('‏`(3 - 1) * 10`. الأماكن تبدأ من صفر، والصفحات من واحد.', '`(3 - 1) * 10`. Places begin at zero, and pages at one.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log([8, 70, 600].sort().join());\n```', 'What does this code print?\n\n```js\nconsole.log([8, 70, 600].sort().join());\n```'), ['600,70,8'], B('بلا دالة تُقارن كنصوص: `6` ثم `7` ثم `8`.', 'Without a function they are compared as text: `6`, then `7`, then `8`.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [2, 3, 1];\na.sort((x, y) => x - y);\nconsole.log(a.join());\n```', 'What does this code print?\n\n```js\nconst a = [2, 3, 1];\na.sort((x, y) => x - y);\nconsole.log(a.join());\n```'), ['1,2,3'], B('‏`sort` رتبت القائمة نفسها، ولو لم تأخذ ناتجها.', '`sort` put the list itself in order, although you did not take its result.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst c = new Intl.Collator("en", { numeric: true });\nconsole.log(["v10", "v9"].toSorted(c.compare)[0]);\n```', 'What does this code print?\n\n```js\nconst c = new Intl.Collator("en", { numeric: true });\nconsole.log(["v10", "v9"].toSorted(c.compare)[0]);\n```'), ['v9'], B('‏`numeric` تقرأ 9 و10 كرقمين، مع أنهما داخل نص.', '`numeric` reads 9 and 10 as numbers inside the text.'), {}),
    Q(B('كيف ترتب بالمدينة ثم بالمبلغ من الأكبر؟', 'How do you sort by city, and then by amount from the largest?'), [
      '`cmp(a.city, b.city) || b.total - a.total`',
      '`cmp(a.city, b.city) && b.total - a.total`',
      '`b.total - a.total || cmp(a.city, b.city)`',
      '`cmp(a.city, b.city) + b.total - a.total`'
    ], B('عند المدينة نفسها الناتج صفر، فتنتقل `||` إلى المبلغ.', 'For the same city the result is zero, and `||` moves on to the amount.')),
    Q(B('لماذا نصنع `Intl.Collator` مرة واحدة خارج الترتيب؟', 'Why do we make the `Intl.Collator` once, outside the sorting?'), [
      B('تحضير القواعد يأخذ وقتاً في كل مرة', 'preparing the rules takes time each time'),
      B('لا يمكن صنع أكثر من واحد في الملف', 'a file can not have more than one of them'),
      B('يجب أن يكون اسمه في أول الملف', 'its name has to be at the top of the file'),
      B('يعطي ناتجاً مختلفاً داخل الترتيب', 'it gives another result inside the sorting')
    ], B('جرّبنا 20 ألف اسم: 3.1 ثانية مقابل 0.1 على جهازنا.', 'We tried 20 thousand names: 3.1 seconds against 0.1, on our computer.')),
    Q(B('أربعة باعوا 50 و40 و40 و40، والجائزة «للأفضل ثلاثة». ما الخطوة؟', 'Four people sold 50, 40, 40 and 40, and the prize is “for the best three”. What is the next step?'), [
      B('أسأل هدى ماذا يحدث للمتساوين', 'ask Huda what happens with equals'),
      B('آخذ أول ثلاثة أماكن في القائمة', 'take the first three places in the list'),
      B('أرتب بالاسم وآخذ أول ثلاثة منهم', 'sort by name, and take three of them'),
      B('ألغي الجائزة لأن العدد ليس ثلاثة', 'drop the prize, as there are not three')
    ], B('هذه قاعدة عمل، لا قرار كود. و`slice` كانت ستظلم واحداً بصمت.', 'This is a rule of the business, and not of the code. A `slice` would have wronged one of them in silence.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst a = [10, 2, 30, 4].toSorted((x, y) => x - y);\nconsole.log((a[1] + a[2]) / 2);\n```', 'What does this code print?\n\n```js\nconst a = [10, 2, 30, 4].toSorted((x, y) => x - y);\nconsole.log((a[1] + a[2]) / 2);\n```'), ['7'], B('بعد الترتيب 2 و4 و10 و30، والوسطان 4 و10.', 'Sorted they are 2, 4, 10 and 30, and the two in the middle are 4 and 10.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst s = new Set([3, 3, 3, 1]);\nconsole.log(s.size, s.has(2));\n```', 'What does this code print?\n\n```js\nconst s = new Set([3, 3, 3, 1]);\nconsole.log(s.size, s.has(2));\n```'), ['2 false'], B('القيم المختلفة اثنتان، 3 و1، و2 ليست بينهما.', 'There are only two different values, 3 and 1, and 2 is not one of them.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst g = {};\nfor (const n of [1, 2, 3, 4, 5]) {\n  const key = n % 2 === 0 ? "even" : "odd";\n  g[key] ??= [];\n  g[key].push(n);\n}\nconsole.log(g.odd.join(), g.even.length);\n```', 'What does this code print?\n\n```js\nconst g = {};\nfor (const n of [1, 2, 3, 4, 5]) {\n  const key = n % 2 === 0 ? "even" : "odd";\n  g[key] ??= [];\n  g[key].push(n);\n}\nconsole.log(g.odd.join(), g.even.length);\n```'), ['1,3,5 2'], B('مجموعتان: الفردية 1 و3 و5، والزوجية اثنان.', 'Two groups: the odd ones 1, 3 and 5, and two that are even.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst f = ["city", "total"];\nconst p = ["RYD", "185"];\nconst r = {};\nfor (let i = 0; i < f.length; i++) r[f[i]] = p[i];\nconsole.log(r.total + 1);\n```', 'What does this code print?\n\n```js\nconst f = ["city", "total"];\nconst p = ["RYD", "185"];\nconst r = {};\nfor (let i = 0; i < f.length; i++) r[f[i]] = p[i];\nconsole.log(r.total + 1);\n```'), ['1851'], B('القيمة نص من الملف، فالتصقت. حوّل بـ`Number`.', 'The value is text from the file, so it was joined. Convert it with `Number`.'), {}),
    Q(B('المتوسط 900 والوسيط 120. ماذا تقول عن الطلبات؟', 'The mean is 900, and the median 120. What do you say about the orders?'), [
      B('قليل منها كبير جداً', 'a few of them are very large'),
      B('أكثرها حول 900', 'most of them are about 900'),
      B('نصفها فوق 900', 'half of them are above 900'),
      B('كلها متقاربة', 'they are all nearly alike')
    ], B('نصف الطلبات 120 أو أقل، وقلة كبيرة ترفع المتوسط.', 'Half of the orders are 120 or less, and a few large ones lift the mean.')),
    Q(B('الطلب 104 جاء مرتين، بمبلغين مختلفين. ماذا يفعل البرنامج؟', 'Order 104 came twice, with two different amounts. What does the program do?'), [
      B('يسمّيه ويتركه لإنسان يقرر', 'names it, and leaves it to a person'),
      B('يأخذ الأخير لأنه الأحدث', 'takes the last one, as it is newer'),
      B('يجمع المبلغين في طلب واحد', 'adds both amounts into one order'),
      B('يأخذ الأول ويعدّه مكرراً', 'takes the first and calls it a repeat')
    ], B('قد يكون تعديلاً أو خطأ كتابة. التخمين هنا يغيّر المال بصمت.', 'It may be a change, or a typing mistake. A guess here changes money in silence.')),
    Q(B('نسب ثلاثة فروع مجموعها 100.1%. ماذا تفعل؟', 'The shares of three branches add up to 100.1%. What do you do?'), [
      B('أتركها، وأذكر أنها مقرّبة', 'leave them, and say that they are rounded'),
      B('أنقص 0.1 من أكبر فرع فيها', 'take 0.1 away from the largest branch'),
      B('أحذف الخانة العشرية من كل نسبة', 'remove the decimal from each of them'),
      B('أعيد الحساب حتى تصير 100.0', 'work it out again until it is 100.0')
    ], B('كل نسبة صحيحة وحدها. تعديل واحدة ليجمل المجموع كذب صغير.', 'Each share is right by itself. Changing one so that the sum looks nice is a small lie.')),
    Q(B('لماذا تكفي `sort()` بلا دالة مع `2027-01-03`؟', 'Why is `sort()` without a function enough for `2027-01-03`?'), [
      B('السنة أولاً، والطول واحد دائماً', 'the year comes first, and the length is fixed'),
      B('‏`sort` تعرف التواريخ وتحوّلها وحدها', '`sort` knows dates, and converts them by itself'),
      B('الشرطات تجعل النص رقماً', 'the dashes turn the text into a number'),
      B('لأن كل الأيام في شهر واحد', 'since all the days are in one month')
    ], B('من الأكبر إلى الأصغر: سنة، شهر، يوم. فترتيب الحروف ترتيب الزمن.', 'From the largest to the smallest: year, month, day. So the order of letters is the order of time.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst typed = " 0501234567 ";\nconsole.log(typed.trim().slice(-4).padStart(8, "*"));\n```', 'What does this code print?\n\n```js\nconst typed = " 0501234567 ";\nconsole.log(typed.trim().slice(-4).padStart(8, "*"));\n```'), ['****4567'], B('نظّفنا، وأخذنا آخر أربعة، وملأنا اليسار حتى ثمانية.', 'We cleaned it, took the last four, and filled the left up to eight.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log("12" + 3, "12" - 3);\n```', 'What does this code print?\n\n```js\nconsole.log("12" + 3, "12" - 3);\n```'), ['123 9'], B('الزائد يلصق مع النص، والناقص يحوّل إلى رقم.', 'Plus joins when there is text, and minus converts into a number.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconsole.log(Math.round(19.99 * 100) * 3);\n```', 'What does this code print?\n\n```js\nconsole.log(Math.round(19.99 * 100) * 3);\n```'), ['5997'], B('السعر بالهللات 1999، وثلاثة منه 5997 بلا كسر.', 'The price in halalas is 1999, and three of them are 5997 with no fraction.'), {}),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst phone = "";\nconsole.log(phone || "no phone", phone ?? "no phone");\n```', 'What does this code print?\n\n```js\nconst phone = "";\nconsole.log(phone || "no phone", phone ?? "no phone");\n```'), ['no phone'], B('‏`||` ترى النص الفارغ «لا شيء»، و`??` تتركه فارغاً كما هو.', '`||` sees the empty text as nothing, and `??` leaves it empty as it is.'), {}),
    Q(B('تحسب خصماً من 200 ومن 500. أين الخطأ في: `if (t >= 200) … else if (t >= 500) …`؟', 'A discount from 200 and from 500. What is wrong with `if (t >= 200) … else if (t >= 500) …`?'), [
      B('طلب بـ600 يأخذ خصم الـ200', 'an order of 600 gets the one for 200'),
      B('طلب بـ200 لا يأخذ أي خصم', 'an order of 200 gets no discount'),
      B('طلب بـ600 يأخذ الخصمين معاً', 'an order of 600 gets both of them'),
      B('الكود لا يعمل بلا `else` أخيرة', 'it does not run without a last `else`')
    ], B('أول «نعم» تربح. ابدأ بالأكبر ليأخذ طلب 600 خصمه.', 'The first yes wins. Begin with the largest, so that 600 gets its own discount.')),
    Q(B('برنامج يقرأ قيمة من `process.argv` ويقول إن 9 أكبر من 10. ما السبب؟', 'A program reads values from `process.argv` and says that 9 is more than 10. Why?'), [
      B('القيم نصوص ولم تُحوّل', 'they are text, and were not converted'),
      B('‏`argv` تقلب ترتيب القيم', '`argv` turns their order round'),
      B('المقارنة تحتاج إلى `===`', 'the comparison needs a `===`'),
      B('‏10 أكبر من الحد المسموح', '10 is above the limit allowed')
    ], B('النصوص تُقارن حرفاً بحرف: `9` بعد `1`. حوّل بـ`Number` عند الباب.', 'Text is compared letter by letter, and `9` comes after `1`. Convert with `Number` at the door.')),
    Q(B('الحلقة: `while (left !== 0) { left -= 3; }` و`left` تبدأ من 10. ماذا يحدث؟', 'The loop `while (left !== 0) { left -= 3; }` begins with `left` at 10. What happens?'), [
      B('لا تتوقف: تقفز من 1 إلى ‎-2', 'it does not stop: it jumps from 1 to -2'),
      B('تتوقف عند 1 لأنها أقل من 3', 'it stops at 1, which is less than 3'),
      B('تتوقف بعد عشر دورات تماماً', 'it stops after exactly ten rounds'),
      B('تعطي خطأ عند أول رقم سالب', 'it is an error at the first number below 0')
    ], B('اكتب `while (left >= 3)`: سؤال لا يمكن القفز فوقه.', 'Write `while (left >= 3)`: that is a question which can not be jumped over.')),
    O(B('من ملف CSV إلى تقرير. رتّب الخطوات:', 'From a CSV file to a report. Put the steps in order.'), [
      B('اقرأ العناوين وتأكد منها', 'read the headings and check them'),
      B('اصنع السجلات وسمّ الخاطئ', 'make the records, and name what is bad'),
      B('اترك المكرر وعُدّه', 'leave out the repeats, and count them'),
      B('اجمع حسب الفرع', 'group by branch'),
      B('رتّب الفروع بالمبيعات', 'sort the branches by their sales'),
      B('اطبع التقرير', 'print the report')
    ], B('الطباعة آخر شيء، ولا ترتيب قبل أن تكتمل المجاميع.', 'The printing comes last, and nothing is sorted before the sums are complete.')),
    O(B('تقرير هدى يقول رقماً يبدو خاطئاً. رتّب ما تفعله:', 'The report shows Huda a number that looks wrong. Put in order what you do.'), [
      B('اسأل أي رقم وما المتوقع', 'ask which number, and what was expected'),
      B('خذ أصغر ملف يُظهر المشكلة', 'take the smallest file that shows the trouble'),
      B('تتبع القيم دورة دورة', 'follow the values round by round'),
      B('أصلح السبب', 'repair the reason'),
      B('أضف الملف الصغير إلى الفاحص', 'add the small file to the checker')
    ], B('الخطوة الأخيرة تضمن ألا يعود الخطأ نفسه دون أن تعرف.', 'The last step makes sure that the same mistake does not come back without your knowing.'))
  ]
};
