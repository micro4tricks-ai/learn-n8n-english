// JavaScript week 8, day 5 — a program that tells the truth when it fails: falling early and near the reason, the exit code and the two outputs, a log that helps tomorrow, defaults that lie, and checks with node:assert.
// Checked 2027-01-02 on Node 24.
const { B, L, P, C, W, D, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج يقول الحقيقة حين يفشل', 'A program that tells the truth when it fails'),
  goal: B('تفحص عند الباب، وتترك رمز خروج صحيحاً، وتفصل النتيجة عن الكلام، وتكتب سجلاً ينفع غداً، ولا تضع قيمة بديلة تكذب، وتشغّل فحوصك بأمر واحد.',
        'Check at the door, leave a true exit code, keep the result apart from the talk, write a log that helps tomorrow, use no default that lies, and run your checks with one command.'),
  learn: [
    L(B('اسقط مبكراً، قريباً من السبب', 'Fall early, near the reason'),
      B('المنتج بلا سعر. متى تعرف؟\n\n- **في السطر الأول:** «الصف 3: السعر ناقص». تصلحه في دقيقة.\n- **بعد خمس خطوات:** المجموع `NaN` في آخر التقرير. تبحث ساعة.\n- **بعد شهر:** المحاسب يسأل لماذا لا تتطابق الأرقام.\n\nالخطأ واحد، والمسافة بين السبب والعرض هي ثمنه. فاجعلها قصيرة: **افحص كل ما يدخل عند الباب.**\n\nالباب هو كل مكان تأتي منه بيانات لم تصنعها أنت: ملف، ووسيط في الأمر، وحقل يملؤه عميل، ورد من خادم. افحص هناك **مرة واحدة**، واجمع كل المشكلات معاً، ثم قف.\n\nوفي الداخل؟ **ثق.** إذا فحصت كل دالة من جديد صار نصف الكود أسئلة. الدوال في الوسط تعمل على بيانات نظيفة، لأن الباب لا يمرّر غيرها.\n\n**اجمع المشكلات كلها.** من يصلح ملفاً يكره أن يشغّل عشر مرات، ويُخبَر في كل مرة بخطأ واحد.\n\n**وسمِّ المكان كما يراه صاحبه.** هو ينظر إلى ملف، فقل له «السطر 3»، لا «العنصر 2».',
        'A product has no price. When do you find out?\n\n- **On the first line:** “row 3: the price is missing”. You repair it in a minute.\n- **Five steps later:** the total is `NaN` at the end of the report. You search for an hour.\n- **A month later:** the accountant asks why the numbers do not match.\n\nIt is the same mistake, and the distance between the reason and the symptom is its price. So make it short: **check all that comes in, at the door.**\n\nA door is each place where data comes in that you did not make: a file, an argument of a command, a field that a customer fills in, an answer from a server. Check there **once**, collect all the problems together, and then stop.\n\nAnd inside? **Trust.** When each function checks again, half of the code is questions. The functions in the middle work with clean data, as the door lets nothing else pass.\n\n**Collect all the problems.** Whoever repairs a file hates to run it ten times, and to hear about one mistake each time.\n\n**And name the place as its owner sees it.** They look at a file, so say “line 3” and not “element 2”.'),
      `const readPrices = text => {
  const problems = [], prices = new Map();
  text.trim().split("\\n").forEach((line, i) => {
    const [sku, price] = line.split(",").map(part => part.trim());
    const at = \`line \${i + 1}\`;
    if (!sku) problems.push(\`\${at}: no product code\`);
    else if (prices.has(sku)) problems.push(\`\${at}: \${sku} is there twice\`);
    if (!price) problems.push(\`\${at}: no price\`);
    else if (!(Number(price) > 0)) problems.push(\`\${at}: the price is "\${price}"\`);
    else prices.set(sku, Number(price));
  });
  if (problems.length > 0) throw new Error(\`prices.txt has \${problems.length} problems:\\n  \` + problems.join("\\n  "));
  return prices;
};
console.log(readPrices("HB,92\\nYG,110"));
try {
  readPrices("HB,92\\nYG\\nGIFT,abc\\nHB,95\\n,40");
} catch (error) {
  console.log(error.message);
}

const late = new Map([["YG", undefined]]);
console.log("without the door, much later:", 92 * 2 + late.get("YG") * 1);`,
      B('‏`Number("")` تعطي 0، و`Number(" ")` كذلك. لو فحصت الرقم وحده لمرّ السعر الفارغ مجاناً إلى متجرك. لهذا يأتي سؤال «هل هو فارغ؟» أولاً، ثم `> 0`.', '`Number("")` gives 0, and `Number(" ")` does too. If you checked only the number, an empty price would come into your shop as free. That is why “is it empty?” is asked first, and then `> 0`.'), { run: 'js' }),
    L(B('قل للجهاز أيضاً إنك فشلت', 'Tell the computer too that you failed'),
      B('برنامجك لا يشغّله إنسان دائماً. يشغّله n8n كل صباح، أو مهمة مجدولة في الليل. لا أحد يقرأ الشاشة. كيف يعرف من شغّله أنه فشل؟\n\n**رمز الخروج (exit code):** رقم يتركه كل برنامج عند انتهائه.\n\n- **0:** نجح.\n- **أي شيء آخر:** فشل. المعتاد 1.\n\nNode تترك 1 وحدها إذا صعد خطأ إلى الأعلى ولم يمسكه أحد. لكن إذا أمسكته أنت وطبعت رسالة جميلة، **فالرمز صفر**، والجميع يظن أنك نجحت! فاكتب معها `process.exitCode = 1`.\n\n**ولكل برنامج مخرجان لا واحد:**\n\n| تكتب | تذهب إلى | لماذا |\n|---|---|---|\n| `console.log` | المخرج العادي (stdout) | **النتيجة** التي طُلبت |\n| `console.error` | مخرج الأخطاء (stderr) | الكلام **عن** العمل: تحذير، وتقدم، وخطأ |\n\nعلى الشاشة يظهران معاً. والفرق حين يحفظ أحد النتيجة: `node report.mjs > report.csv`. ما كتبته بـ`console.error` يبقى على الشاشة، ولا يدخل إلى الملف. ولو كتبت «أقرأ 500 طلب…» بـ`console.log` لصارت أول سطر في جدول هدى.\n\nولترى الرمز بعد أن ينتهي: `echo $?` في Bash، و`$LASTEXITCODE` في PowerShell.',
        'It is not always a person who runs your program. n8n runs it each morning, or a scheduled task at night. Nobody reads the screen. How does the one who started it know that it failed?\n\n**The exit code:** a number that each program leaves when it ends.\n\n- **0:** it worked.\n- **Anything else:** it failed. Mostly it is 1.\n\nNode leaves a 1 by itself when an error climbs to the top and nobody catches it. But when you catch it and print a nice message, **the code is zero**, and everybody thinks that you succeeded! So write `process.exitCode = 1` with it.\n\n**And each program has two outputs, not one:**\n\n| You write | It goes to | What for |\n|---|---|---|\n| `console.log` | the normal output (stdout) | **the result** that was asked for |\n| `console.error` | the output for errors (stderr) | talk **about** the work: a warning, the progress, an error |\n\nOn the screen they show together. The difference comes when somebody saves the result: `node report.mjs > report.csv`. What you wrote with `console.error` stays on the screen, and does not go into the file. If you had written “reading 500 orders…” with `console.log`, it would be the first row of Huda\'s table.\n\nTo see the code after the end: `echo $?` in Bash, and `$LASTEXITCODE` in PowerShell.'),
      `import { spawnSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const body = last => \`
  console.error("reading 3 orders...");
  try {
    console.log("id,total");
    console.log("7,184");
    throw new Error("order 8 has no price");
  } catch (error) {
    console.error("Stopped:", error.message);
    \${last}
  }\`;
writeFileSync("quiet.mjs", body(""));
writeFileSync("honest.mjs", body("process.exitCode = 1;"));

for (const file of ["quiet.mjs", "honest.mjs"]) {
  const run = spawnSync(process.execPath, [file], { encoding: "utf8" });
  console.log(\`== \${file}: exit code \${run.status} -> \${run.status === 0 ? "n8n thinks: all is well" : "n8n sends Huda a message"}\`);
  if (file === "honest.mjs") {
    console.log("would go into report.csv:", JSON.stringify(run.stdout));
    console.log("stays on the screen:     ", JSON.stringify(run.stderr));
  }
}`,
      B('‏`process.exit(1)` تقطع البرنامج **في مكانها**: لا `finally`، وقد يضيع كلام لم يُكتب بعد. ‏`process.exitCode = 1` تضع الرقم فقط، وتترك البرنامج ينتهي وحده. الثانية هي الأصل.', '`process.exit(1)` cuts the program off **where it is**: there is no `finally`, and words that were not written yet may be lost. `process.exitCode = 1` only sets the number, and lets the program end by itself. Use the second one as a rule.'), { node: 1 }),
    L(B('سجل ينفعك غداً', 'A log that helps you tomorrow'),
      B('الثامنة صباحاً. «تقرير أمس ناقص». البرنامج عمل في الليل وانتهى. ما الذي عندك الآن؟ فقط ما كتبه وهو يعمل. هذا هو **السجل** (log).\n\nسطر السجل الجيد يجيب عن أربعة أسئلة:\n\n```\n2027-01-02T03:00:07.000Z WARN order.refused id=8 why="no price"\n```\n\n**متى؟** الوقت كاملاً، بصيغة `toISOString`. **كم هو مهم؟** المستوى. **ماذا حدث؟** اسم ثابت تبحث عنه. **مع من؟** الرقم.\n\n**المستويات:**\n\n| المستوى | متى | من ينظر |\n|---|---|---|\n| `INFO` | حدث عادي يستحق الذكر: بدأ، انتهى، 97 طلباً | من يبحث لاحقاً |\n| `WARN` | غريب، والعمل أكمل: طلب رُفض | شخص، هذا الأسبوع |\n| `ERROR` | العمل لم يتم | شخص، الآن |\n\nإذا كان كل شيء `ERROR` فلا شيء كذلك. بعد أسبوع لن ينظر أحد.\n\n**واكتب البداية والنهاية بالأعداد.** «انتهى: 97 قُبلت و3 رُفضت». والسجل الذي فيه بداية بلا نهاية يقول لك إنه مات في الوسط.\n\n**وما لا يُكتب أبداً:** كلمات السر والمفاتيح، وأرقام البطاقات، والطلب كله بما فيه الهاتف والعنوان. السجل يُنسخ ويُرسل ويبقى سنوات. رقم الطلب يكفي، ومن له حق يبحث عنه في مكانه.',
        'It is eight in the morning. “Yesterday\'s report has a part missing.” The program ran in the night, and is over. What do you have now? Only what it wrote while it ran. That is the **log**.\n\nA good line of a log answers four questions:\n\n```\n2027-01-02T03:00:07.000Z WARN order.refused id=8 why="no price"\n```\n\n**When?** The full time, in the form of `toISOString`. **How much does it matter?** The level. **What happened?** A fixed name that you can search for. **With whom?** The number.\n\n**The levels:**\n\n| Level | When | Who looks |\n|---|---|---|\n| `INFO` | a normal event worth a word: began, ended, 97 orders | whoever searches later |\n| `WARN` | strange, and the work went on: an order was refused | a person, this week |\n| `ERROR` | the work was not done | a person, now |\n\nIf everything is an `ERROR`, nothing is. After a week nobody looks.\n\n**And write the start and the end, with numbers.** “Ended: 97 taken, 3 refused.” A log that has a start and no end tells you that it died in the middle.\n\n**And what is never written:** passwords and keys, the numbers of cards, and the whole order with its phone and address. A log is copied and sent, and it stays for years. The order\'s number is enough, and those who have the right look it up in its place.'),
      `const makeLog = (now, write, from = "INFO") => {
  const levels = ["INFO", "WARN", "ERROR"];
  const line = level => (event, data = {}) => {
    if (levels.indexOf(level) < levels.indexOf(from)) return;
    const facts = Object.entries(data).map(([key, value]) => \`\${key}=\${typeof value === "string" ? JSON.stringify(value) : value}\`);
    write([now().toISOString(), level, event, ...facts].join(" "));
  };
  return { info: line("INFO"), warn: line("WARN"), error: line("ERROR") };
};
let second = 0;
const clock = () => new Date(Date.UTC(2027, 0, 2, 3, 0, second++));

const nightly = (orders, log) => {
  log.info("report.start", { orders: orders.length });
  let taken = 0;
  for (const order of orders) {
    if (order.price > 0) taken += 1;
    else log.warn("order.refused", { id: order.id, why: "no price" });
  }
  log.info("report.end", { taken, refused: orders.length - taken });
};
const orders = [{ id: 7, price: 92, phone: "05..." }, { id: 8, phone: "05..." }, { id: 9, price: 110 }];
nightly(orders, makeLog(clock, line => console.log(line)));
console.log("--- and when only the strange things matter:");
nightly(orders, makeLog(clock, line => console.log(line), "WARN"));`,
      B('‏`console.log(order)` «مؤقتاً» في برنامج يعمل كل ليلة: بعد سنة عندك ملف فيه كل هواتف عملائك، ولا أحد يتذكر أنه موجود. مرّر إلى السجل الحقول التي تختارها بالاسم، لا السجل كله.', 'A `console.log(order)` “for now” in a program that runs each night: after a year you have a file with the phone of every customer, and nobody remembers that it is there. Give the log the fields that you choose by name, and not the whole record.'), { run: 'js' }),
    L(B('القيمة البديلة قد تكذب', 'A default may lie'),
      B('```js\nconst price = item.price ?? 0;\n```\n\nسطر بريء. لا `NaN` بعد اليوم، والتقرير جميل. والمنتج بلا سعر يُباع **مجاناً**، ولن تعرف.\n\nالبديل جيد حين يكون **صحيحاً**، وكذبة حين يكون مجرد مسكّن. اسأل: لو عرف صاحب المتجر هذه القيمة، هل يوافق عليها؟\n\n| البديل | رأيك |\n|---|---|\n| بلا ملاحظة ← `""` | صحيح: لم يكتب العميل شيئاً |\n| بلا خصم ← `0` | صحيح: لا خصم |\n| بلا سعر ← `0` | **كذبة:** لا نعرف السعر |\n| بلا مدينة ← `"RYD"` | **كذبة:** طرد يذهب إلى الرياض |\n| فشل قراءة المخزون ← `0` | **كذبة:** «نفد»، وهو على الرف |\n\nما لا تعرفه قل إنك لا تعرفه: ارفض، أو ضع `null` وأظهره «غير معروف».\n\n**والفشل الهادئ (graceful)** هو أن يبقى الباقي يعمل **بصدق**: صفحة المتجر تعرض المنتجات، ومكان التقييمات «لا تتوفر الآن». لا تسقط الصفحة كلها، ولا تكتب «0 تقييمات».\n\nوالمجموع الناقص يحمل تحذيره معه: «المجموع 294، **ولا يشمل طلبين بلا سعر**». رقم بلا هذه الجملة أسوأ من لا رقم، لأن أحداً سيبني عليه قراراً.',
        '```js\nconst price = item.price ?? 0;\n```\n\nIt is an innocent line. There is no `NaN` any more, and the report looks nice. And a product with no price is sold **for free**, and you will not know.\n\nA default is good when it is **true**, and it is a lie when it is only a painkiller. Ask: if the owner of the shop knew about this value, would they agree to it?\n\n| The default | What you think |\n|---|---|\n| no note -> `""` | true: the customer wrote nothing |\n| no discount -> `0` | true: there is none |\n| no price -> `0` | **a lie:** we do not know the price |\n| no city -> `"RYD"` | **a lie:** a parcel goes to Riyadh |\n| the stock can not be read -> `0` | **a lie:** “sold out”, and it is on the shelf |\n\nWhen you do not know, say that you do not know: refuse it, or put `null` and show it as “not known”.\n\n**To fail in a graceful way** means that the rest goes on working, and stays **honest**: the shop\'s page shows the products, and in the place of the reviews it says “not available now”. The whole page does not fall, and it does not say “0 reviews” either.\n\nAnd a sum with a part missing carries its warning with it: “the sum is 294, **without two orders that have no price**”. A number without this sentence is worse than no number, because somebody will build a decision on it.'),
      `const orders = [
  { id: 1, bags: 2, price: 92 },
  { id: 2, bags: 5 },
  { id: 3, bags: 1, price: 110 },
  { id: 4, bags: 3, price: null },
];
const lying = orders.reduce((sum, o) => sum + o.bags * (o.price ?? 0), 0);
console.log("a default of zero:", lying, "SAR <- 8 bags are free, and nobody was told");

const honest = list => {
  const known = list.filter(o => typeof o.price === "number");
  const unknown = list.filter(o => typeof o.price !== "number");
  return { sum: known.reduce((sum, o) => sum + o.bags * o.price, 0), missing: unknown.map(o => o.id) };
};
const { sum, missing } = honest(orders);
console.log(\`the sum is \${sum} SAR\` + (missing.length ? \`, without \${missing.length} orders that have no price: \${missing.join(", ")}\` : ""));

const stockLabel = stock => stock === null ? "ask us" : stock > 0 ? "in stock" : "sold out";
console.log([12, 0, null].map(stockLabel));`,
      B('‏`||` أسوأ من `??` هنا: ‏`stock || null` تحوّل الصفر **الحقيقي** إلى «غير معروف». الصفر جواب، والفراغ سؤال. لا تخلط بينهما في أي اتجاه.', '`||` is worse than `??` here: `stock || null` turns a **real** zero into “not known”. A zero is an answer, and an empty value is a question. Do not mix them up in either direction.'), { run: 'js' }),
    L(B('فحوص تشغّلها بأمر واحد', 'Checks that you run with one command'),
      B('كتبت جداول حالات بيدك منذ الأسبوع السادس. في Node أداة جاهزة لذلك، بلا تنزيل: `node:assert`.\n\n```js\nimport assert from "node:assert/strict";\n\nassert.equal(feeFor("RYD", 100), 25);\nassert.deepEqual(byCity(orders), { RYD: 2, JED: 1 });\nassert.throws(() => feeFor("PAR", 100), /unknown city/);\n```\n\n- `equal`: للأرقام والنصوص، بـ`===`.\n- `deepEqual`: للقوائم والكائنات، بما في داخلها. ‏`equal` ترفض كائنين متطابقين، لأنهما اثنان.\n- `throws`: **يجب** أن تقع. أعطها دالة لا نتيجة، وبعدها كلمات يجب أن تكون في الرسالة. ما بين الشرطتين نمط بحث، وتتعلمه في الأسبوع 20. الآن اكتب فيه كلمات فقط.\n\nإذا صحّ الفحص لم يُطبع شيء. وإذا فشل رُمي خطأ فيه القيمتان، ووقف البرنامج برمز 1. فينفع هذا:\n\n```\nnode check.mjs && node report.mjs\n```\n\n‏`&&` تعني: شغّل الثاني **فقط إذا** ترك الأول صفراً. التقرير لا يخرج والفحوص حمراء.\n\n**ماذا تضع في الملف؟** الحالات العادية، والحدود (199 و200)، والفارغ، وما يجب أن يُرفض، و**حالة لكل خطأ أصلحته**. هذه الأخيرة هي التي تجعل الملف يكبر في المكان الصحيح.\n\nفي الأسبوع 27 تأتي أداة كاملة للاختبار. هذه تكفيك حتى ذلك اليوم.',
        'You have written tables of cases by hand since week 6. Node has a tool for it, with nothing to download: `node:assert`.\n\n```js\nimport assert from "node:assert/strict";\n\nassert.equal(feeFor("RYD", 100), 25);\nassert.deepEqual(byCity(orders), { RYD: 2, JED: 1 });\nassert.throws(() => feeFor("PAR", 100), /unknown city/);\n```\n\n- `equal`: for numbers and texts, with `===`.\n- `deepEqual`: for lists and objects, with what is inside. `equal` refuses two objects that look the same, as they are two.\n- `throws`: it **has to** fall. Give it a function and not a result, and after it some words that have to be in the message. What is between the slashes is a search pattern, and you learn it in week 20. For now put only words in it.\n\nWhen a check is right, nothing is printed. When it fails, an error is thrown with both values, and the program stops with the code 1. And so this works:\n\n```\nnode check.mjs && node report.mjs\n```\n\n`&&` means: run the second one **only if** the first left a zero. No report goes out while the checks are red.\n\n**What do you put into the file?** The normal cases, the limits (199 and 200), the empty one, what has to be refused, and **one case for each mistake that you repaired**. It is the last kind that makes the file grow in the right place.\n\nIn week 27 a full tool for testing comes. This one is enough for you until that day.'),
      `import assert from "node:assert/strict";

const feeFor = (city, goods) => {
  const fees = { RYD: 25, JED: 35 };
  if (!Object.hasOwn(fees, city)) throw new Error(\`unknown city: \${city}\`);
  return goods > 200 ? 0 : fees[city];
};
const check = (name, run) => {
  try {
    run();
    console.log("ok  ", name);
  } catch (error) {
    console.log("FAIL", name, "| got", error.actual, "| wanted", error.expected);
    process.exitCode = 1;
  }
};
check("a normal order", () => assert.equal(feeFor("RYD", 100), 25));
check("just below the limit", () => assert.equal(feeFor("JED", 199), 35));
check("at the limit it is free", () => assert.equal(feeFor("JED", 200), 0));
check("an unknown city is refused", () => assert.throws(() => feeFor("PAR", 100), /unknown city/));
check("BUG 12: a city named like a built-in", () => assert.throws(() => feeFor("toString", 100), /unknown city/));
check("two lists that look the same", () => assert.deepEqual(["RYD", "JED"].map(c => feeFor(c, 50)), [25, 35]));`,
      B('‏`assert.throws(feeFor("PAR", 100))` بلا `() =>` تقع **قبل** أن يبدأ الفحص، فترى خطأ غريباً وتظن أن الأداة مكسورة. أعطها دالة لم تُنادَ بعد.', '`assert.throws(feeFor("PAR", 100))` without the `() =>` falls **before** the check begins, and you see a strange error and think that the tool is broken. Give it a function that was not called yet.'), { node: 1, err: 1 })
  ],
  practice: [
    P('في المثال الأول أضف سطراً سعره `-5` وآخر سعره `0`. ماذا تقول الرسالة عن كل منهما؟', 'In the first example add a line with the price `-5`, and one with the price `0`. What does the message say about each?', 'السعر «-5»، والسعر «0». كلاهما ليس أكبر من صفر.', 'The price is “-5”, and the price is “0”. Neither is above zero.'),
    P('شغّل أي برنامج ناجح ثم اعرض رمز خروجه. بعد ذلك شغّل ملفاً غير موجود واعرض الرمز مرة أخرى.', 'Run any program that works, and show its exit code. Then run a file that is not there, and show the code again.', '0 ثم 1. في Bash ‏`echo $?` وفي PowerShell ‏`$LASTEXITCODE`.', '0, and then 1. In Bash it is `echo $?`, and in PowerShell `$LASTEXITCODE`.'),
    P('في مثال السجل غيّر الطلب 9 حتى يُرفض أيضاً. أي سطرين يتغيران؟', 'In the example of the log change order 9 so that it is refused too. Which lines change?', 'سطر `WARN` جديد، والنهاية تصبح `taken=1 refused=2`.', 'There is a new `WARN` line, and the end becomes `taken=1 refused=2`.'),
    P('في المثال الرابع أضف طلباً سعره 0 لأنه هدية. هل يدخل في `missing`؟', 'In the fourth example add an order with the price 0, as it is a gift. Does it get into `missing`?', 'لا. الصفر سعر معروف.', 'No. A zero is a known price.'),
    P('في المثال الخامس أصلح الحد (`>=`). ماذا يحدث لرمز الخروج؟', 'In the fifth example repair the limit (`>=`). What happens to the exit code?', 'كل الفحوص ok، والرمز 0.', 'All the checks are ok, and the code is 0.'),
    P('ابحث في مشاريعك عن `|| 0` و`?? 0`. أيها صحيح وأيها كذبة؟', 'Search your projects for `|| 0` and `?? 0`. Which ones are true, and which are a lie?', 'العدّاد الذي يبدأ من صفر صحيح. السعر الناقص كذبة.', 'A count that starts at zero is true. A missing price is a lie.')
  ],
  drills: [
    D(B('اكتب `checkOrder(order)`: قائمة **كل** المشكلات: `no id` و`bags must be 1 or more` (عدد صحيح) و`no city`. فارغة إذا كان سليماً.', 'Write `checkOrder(order)`: a list of **all** the problems: `no id`, `bags must be 1 or more` (a whole number) and `no city`. Empty when it is fine.'),
      `function checkOrder(order) {
  if (!order.id) return ['no id'];
  if (!order.bags) return ['bags must be 1 or more'];
  return [];
}`,
      { test: `expect(checkOrder({ id: 7, bags: 2, city: 'RYD' }), [], 'a good one')
expect(checkOrder({}), ['no id', 'bags must be 1 or more', 'no city'], 'all three')
expect(checkOrder({ id: 7, bags: '2', city: 'RYD' }), ['bags must be 1 or more'], 'a text')
expect(checkOrder({ id: 7, bags: 1.5, city: '' }), ['bags must be 1 or more', 'no city'], 'a half and an empty city')` },
      [B('لا تُعد عند أول مشكلة. ابدأ بقائمة فارغة وأضف إليها.', 'Do not return at the first problem. Begin with an empty list, and add to it.'), B('‏`Number.isInteger(order.bags) && order.bags >= 1`', '`Number.isInteger(order.bags) && order.bags >= 1`')],
      `function checkOrder(order) {
  const problems = [];
  if (!order.id) problems.push('no id');
  if (!(Number.isInteger(order.bags) && order.bags >= 1)) problems.push('bags must be 1 or more');
  if (!order.city) problems.push('no city');
  return problems;
}`),
    D(B('اكتب `sumKnown(orders)`: كائن فيه `sum` لما له سعر (رقم)، و`missing` أرقام الطلبات التي بلا سعر. الصفر سعر.', 'Write `sumKnown(orders)`: an object with `sum` for those that have a price (a number), and `missing` with the ids of those without one. Zero is a price.'),
      `function sumKnown(orders) {
  return { sum: orders.reduce((s, o) => s + (o.price || 0), 0), missing: [] };
}`,
      { test: `expect(sumKnown([{ id: 1, price: 92 }, { id: 2 }, { id: 3, price: 0 }, { id: 4, price: null }]), { sum: 92, missing: [2, 4] }, 'two are missing')
expect(sumKnown([]), { sum: 0, missing: [] }, 'an empty list')
expect(sumKnown([{ id: 5, price: '92' }]), { sum: 0, missing: [5] }, 'a text is not a price')` },
      [B('السؤال: `typeof o.price === \'number\'`.', 'The question is `typeof o.price === \'number\'`.'), B('حلقة واحدة: إما يزيد المجموع أو يُضاف الرقم.', 'One loop: either the sum grows, or the id is added.')],
      `function sumKnown(orders) {
  const out = { sum: 0, missing: [] };
  for (const o of orders) {
    if (typeof o.price === 'number') out.sum += o.price;
    else out.missing.push(o.id);
  }
  return out;
}`),
    D(B('اكتب `logLine(time, level, event, data)`: أجزاء بينها مسافة، والحقول `key=value`. واستبدل قيمة `phone` و`key` بـ `***`.', 'Write `logLine(time, level, event, data)`: parts with a space between them, and the fields as `key=value`. Put `***` in place of the value of `phone` and `key`.'),
      `function logLine(time, level, event, data = {}) {
  return [time, level, event, JSON.stringify(data)].join(' ');
}`,
      { test: `expect(logLine('03:00', 'WARN', 'order.refused', { id: 8, why: 'price' }), '03:00 WARN order.refused id=8 why=price', 'two facts')
expect(logLine('03:00', 'INFO', 'start'), '03:00 INFO start', 'no facts')
expect(logLine('03:01', 'INFO', 'order', { id: 7, phone: '0500000000', key: 'abc' }), '03:01 INFO order id=7 phone=*** key=***', 'private facts')` },
      [B('‏`Object.entries(data)` تعطي أزواجاً.', '`Object.entries(data)` gives pairs.'), B('قائمة `[\'phone\', \'key\']` و`includes`.', 'A list `[\'phone\', \'key\']`, and `includes`.')],
      `function logLine(time, level, event, data = {}) {
  const secret = ['phone', 'key'];
  const facts = Object.entries(data).map(([k, v]) => \`\${k}=\${secret.includes(k) ? '***' : v}\`);
  return [time, level, event, ...facts].join(' ');
}`),
    M(B('احفظ نتيجة `report.mjs` في `report.csv`، وتبقى رسائل الخطأ على الشاشة.', 'Save the result of `report.mjs` in `report.csv`, and let the messages about errors stay on the screen.'), ['node report.mjs > report.csv', 'node report.mjs >report.csv', 'node ./report.mjs > report.csv', 'node report.mjs 1> report.csv'],
      [B('علامة واحدة ترسل المخرج العادي إلى ملف.', 'A single sign sends the normal output to a file.'), B('‏`>` ثم اسم الملف، بعد الأمر.', '`>` and the file\'s name, after the command.')], `reading 500 orders...`),
    M(B('شغّل `check.mjs`، ثم `report.mjs` فقط إذا نجح الأول.', 'Run `check.mjs`, and then `report.mjs` only if the first one succeeded.'), ['node check.mjs && node report.mjs', 'node ./check.mjs && node ./report.mjs'],
      [B('علامتان بين الأمرين، وليست الفاصلة المنقوطة.', 'Two signs between the commands, and it is not the semicolon.'), B('‏`&&` تقرأ رمز الخروج.', '`&&` reads the exit code.')], `26 of 26
id,total
7,184`)
  ],
  code: [
    C(B('قالب برنامج صادق: باب، وعمل، ونهاية', 'A template for an honest program: a door, the work, and an end'), `import { readFileSync } from "node:fs";

const say = (level, event, data = {}) =>
  console.error(new Date().toISOString(), level, event, JSON.stringify(data));   // talk goes to stderr

const readOrders = file => {
  const orders = JSON.parse(readFileSync(file, "utf8"));
  if (!Array.isArray(orders)) throw new Error(\`\${file} has to be a list\`);
  return orders;
};

const main = () => {
  const [, , file] = process.argv;
  if (!file) throw new Error("usage: node report.mjs <orders.json>");
  const orders = readOrders(file);
  say("INFO", "report.start", { orders: orders.length });

  const refused = [];
  for (const order of orders) {
    if (typeof order.price !== "number") { refused.push(order.id); continue; }
    console.log(\`\${order.id},\${order.bags * order.price}\`);                       // the result goes to stdout
  }
  if (refused.length > 0) say("WARN", "orders.refused", { ids: refused });
  say("INFO", "report.end", { taken: orders.length - refused.length, refused: refused.length });
};

try {
  main();
} catch (error) {
  say("ERROR", "report.stopped", { why: error.message });
  process.exitCode = 1;
}`, { node: 1, args: ['orders.json'], files: { 'orders.json': '[{"id":7,"bags":2,"price":92},{"id":8,"bags":1}]' } })
  ],
  words: [
    W('assert', 'تأكد، وإلا فارمِ خطأ', 'to say that a thing must be true, and fall when it is not', 'Assert that the sum is not below zero.'),
    W('log', 'سجل ما حدث', 'a list of what happened, with the time', 'The log says that it stopped at three.'),
    W('graceful', 'يفشل بهدوء وصدق', 'failing in a calm and honest way', 'A graceful page still shows the products.'),
    W('severity', 'درجة الأهمية', 'how much a problem matters', 'The severity of this line is ERROR.'),
    W('warning', 'تحذير', 'a message that something is strange', 'One warning for each order that was refused.'),
    W('exit code', 'رمز الخروج', 'the number that a program leaves when it ends', 'An exit code of 0 means that it worked.')
  ],
  read: [
    R('Node.js: assert', 'https://nodejs.org/api/assert.html', 'كل الفحوص الجاهزة. اقرأ `strict` و`deepEqual` و`throws` فقط.', 'All the ready checks. Read only `strict`, `deepEqual` and `throws`.'),
    R('Node.js: process.exitCode', 'https://nodejs.org/api/process.html#processexitcode_1', 'لماذا تضع الرمز بدل أن تقطع البرنامج.', 'Why you set the code and do not cut the program off.')
  ],
  challenge: B('خذ برنامجاً من برامجك يقرأ ملفاً، واجعله صادقاً: باب يجمع كل المشكلات، والنتيجة في المخرج العادي والكلام في مخرج الأخطاء، ورمز 1 عند الفشل، وسطر نهاية بالأعداد. ثم اختبره بأربعة ملفات: سليم، وفارغ، ومكسور، وغير موجود. ماذا يقول رمز الخروج في كل مرة؟',
        'Take one of your programs that reads a file, and make it honest: a door that collects all the problems, the result in the normal output and the talk in the one for errors, the code 1 for a failure, and an end line with numbers. Then try it with four files: a good one, an empty one, a broken one, and one that is not there. What does the exit code say each time?'),
  quiz: [
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst prices = [92, undefined, 0, null];\nconsole.log(prices.filter(p => typeof p === "number").length);\n```', 'What does this code print?\n\n```js\nconst prices = [92, undefined, 0, null];\nconsole.log(prices.filter(p => typeof p === "number").length);\n```'), ['2'], B('الرقمان 92 و0. الصفر سعر معروف، والاثنان الآخران غير معروفين.', 'The numbers 92 and 0. Zero is a known price, and the other two are not known.'), {}),
    T(B('أي رمز خروج يعني أن البرنامج نجح؟', 'Which exit code means that the program worked?'), ['0', 'zero'], B('أي رقم آخر يعني الفشل، والمعتاد هو الرقم 1.', 'Any other number is a failure, and mostly it is a 1.'), {}),
    T(B('بأي دالة من `console` تكتب رسالة لا تدخل إلى `report.csv` حين يُحفظ المخرج بـ`>`؟ اكتب الاسم كاملاً.', 'With which function of `console` do you write a message that does not go into `report.csv` when the output is saved with `>`? Write the full name.'), ['console.error', 'console.error()', 'console.warn', 'console.warn()'], B('تذهب إلى stderr، والعلامة `>` تأخذ ما في stdout وحده.', 'It goes to stderr, and `>` takes only stdout.'), {}),
    Q(B('أين تفحص أن للمنتج سعراً؟', 'Where do you check that a product has a price?'), [
      B('عند قراءة ملف الأسعار', 'when the price file is read'),
      B('في كل دالة تستخدم السعر', 'in each function that uses a price'),
      B('عند طباعة مجموع التقرير', 'when the sum of the report is printed'),
      B('حين يسأل المحاسب عن الفرق', 'when the accountant asks about it')
    ], B('عند الباب ومرة واحدة، فتكون الرسالة قريبة من السبب.', 'At the door and once, so that the message is near the reason.')),
    Q(B('أمسكت الخطأ وطبعت رسالة جميلة، وانتهى البرنامج. ماذا يظن n8n؟', 'You caught the error and printed a nice message, and the program ended. What does n8n think?'), [
      B('نجح، فالرمز 0', 'it worked, as the code is 0'),
      B('فشل، لأن في المخرج رسالة', 'it failed, as there is a message'),
      B('فشل، لأن `catch` تضع 1', 'it failed, as a `catch` sets a 1'),
      B('لا شيء حتى يسأله أحد', 'nothing, until somebody asks it')
    ], B('الإمساك يمنع الرمز 1. اكتب `process.exitCode = 1` بنفسك.', 'Catching keeps the 1 from being set. Write `process.exitCode = 1` yourself.')),
    Q(B('طلب واحد من مئة بلا سعر، والتقرير اكتمل بدونه. أي مستوى؟', 'One order of a hundred has no price, and the report was finished without it. Which level?'), [
      B('`WARN`', '`WARN`'),
      B('`INFO`', '`INFO`'),
      B('`ERROR`', '`ERROR`'),
      B('بلا سطر في السجل', 'no line in the log')
    ], B('غريب، والعمل أكمل. ‏`ERROR` حين لا يتم العمل.', 'It is strange, and the work went on. `ERROR` is for work that was not done.')),
    Q(B('لم نستطع قراءة المخزون الآن. ماذا تعرض صفحة المنتج؟', 'We can not read the stock now. What does the product\'s page show?'), [
      B('«اسألنا عن التوفر»', '“please ask us”'),
      B('«نفد من المخزون»', '“sold out today”'),
      B('«متوفر الآن»', '“in stock”'),
      B('صفحة بيضاء', 'a white page')
    ], B('لا تعرف، فقل ذلك. ‏«نفد» و«متوفر» كلاهما ادعاء بلا دليل.', 'You do not know, so say so. “Sold out” and “in stock” are both claims without evidence.')),
    Q(B('‏`assert.equal([1, 2], [1, 2])` من `node:assert/strict`. ماذا يحدث؟', '`assert.equal([1, 2], [1, 2])` from `node:assert/strict`. What happens?'), [
      B('يفشل، لأنهما قائمتان', 'it fails, as they are two lists'),
      B('ينجح، فالقيم متساوية', 'it passes, as the values are equal'),
      B('ينجح مع تحذير فقط', 'it passes, and only warns'),
      B('يقارن الطول وحده', 'it compares only the length')
    ], B('‏`equal` تسأل بـ`===`. لما في الداخل استخدم `deepEqual`.', '`equal` asks with `===`. For what is inside use `deepEqual`.')),
    O(B('رتّب برنامجاً صادقاً من أول سطر إلى آخره:', 'Put an honest program in order, from its first line to its last.'), [
      B('اقرأ اسم الملف من الأمر', 'read the file\'s name from the command'),
      B('افحص البيانات عند الباب', 'check the data at the door'),
      B('احسب على بيانات نظيفة', 'work with clean data'),
      B('اكتب النتيجة في المخرج العادي', 'write the result to the normal output'),
      B('اكتب سطر النهاية بالأعداد', 'write the end line with the numbers')
    ], B('لا تُكتب نتيجة قبل أن يُفحص ما دخل، ولا ينتهي السجل بلا أعداد.', 'No result is written before what came in was checked, and no log ends without numbers.'))
  ]
};
