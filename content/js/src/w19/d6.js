// JavaScript week 19, day 6 — review, the project (the statements of all suppliers in one form, with a report for Excel) and the test of the week.
// The project was checked 2027-01-02 in Node 24 on Windows 11 and in Node 26 in a Linux container: the solution gets 24 of 24, a folder with only the given files gets 0, and each of 107 single mistakes put in on purpose gets less than 24.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة، ومشروع: كشوف الموردين', 'Review, and the project: the statements of the suppliers'),
  goal: B('تبني برنامجاً يأخذ كشوفاً بثلاثة أشكال، ويجمعها في ملف واحد وتقرير Excel، ويقول بصدق ما الذي رفضه ولماذا.',
        'You build a program that takes statements in three forms, puts them into one file and a report for Excel, and says honestly what it refused, and why.'),
  review: [
    B('‏CSV ليس `split(",")`: فاصلة داخل اقتباس، وسطر جديد داخل حقل، وعلامة مضاعفة. اقرأه حرفاً حرفاً، أو بمكتبة.', 'A CSV is not a `split(",")`: there are commas in quotes, line breaks in fields, and doubled marks. Read it letter by letter, or with a library.'),
    B('الترميز والفاصل وشكل التاريخ وعلامة الكسور **تُقال لك**. من يخمّنها يخطئ في اليوم الذي لا ينظر فيه أحد.', 'The encoding, the separator, the form of a date and the decimal sign are **told to you**. Whoever guesses them is wrong on the day when nobody looks.'),
    B('كل صف له مكان: إما في الناتج، وإما في قائمة المرفوض ومعه سطره وسببه. لا صف يختفي.', 'Each row has a place: in the result, or in the list of rejected rows with its line and the reason. No row vanishes.'),
    B('الملف الكبير يمر ولا يُجمع: قطعة، ثم حروف، ثم صف، ثم مجموعة. واسأل دائماً: ما الذي أحتفظ به؟', 'A large file passes through and is not collected: a chunk, then letters, a row, and a group. And always ask: what do I keep?'),
    B('‏Excel علبة من ملفات XML. التاريخ فيها عدد أيام، والصيغة بجانبها ناتج قديم، والمكتبة قد تُضيع ما لا تعرفه.', 'An Excel file is a box of XML files. A date in it is a number of days, a formula has an old result next to it, and a library may lose what it does not know.'),
    B('‏PDF رسم: قطع نص في أماكن. اجمعها بالمكان، وافحص المجموع، ولا تصدّق رقم حساب جديداً.', 'A PDF is a drawing: pieces of text at places. Put them together by their place, check the sum, and do not believe a new bank account.')
  ],
  project: B('**مشروع الأسبوع: كشوف الموردين.** في أول كل شهر تصل الكشوف بالبريد. «هاربور» يرسل CSV بفواصل. و«نور» يرسله بفاصلة منقوطة وحروف نظام قديم وعناوين عربية. و«هيل توب» يرسل جدولاً عريضاً فيه عمود لكل فرع. كان عمر يجمعها بيده في يومين، ويخطئ. المطلوب برنامج يجمعها في دقيقة، و**يقول بصدق ما الذي لم يفهمه**.\n\n```text\nstatements/\n  sample.mjs     given: makes inbox/ with four statements (one was cut off)\n  check.mjs      given: the checker. It wants  node collect.mjs <inbox> <out>\n  collect.mjs    <- yours. Split it into files as you like\n```\n\nبمكتبة أو بلا مكتبة، كما تحب. الحل هنا بلا أي حزمة. وملف Excel في هذا المشروع صغير: يمكنك أن تأخذ كاتب اليوم الرابع.\n\n**ما في `inbox/`:**\n\n- **‏`cards.json`:** ‏`items` و`branches` هما الأسماء الصحيحة، و`limit` نسبة الصفوف الخاطئة التي نحتملها، و`suppliers` فيه **بطاقة** لكل مورّد.\n- **‏`fixes.csv`:** جدول التصحيح `field,wrong,right`. و`field` هو `item` أو `branch`. وقد يغيب الملف.\n- **الكشوف:** كل ملف `.csv` أو `.tsv` آخر. وما قبل أول `-` في اسمه هو مفتاح البطاقة. وما عدا ذلك، مع المجلدات، لا يخصك.\n\n**البطاقة:**\n\n| الحقل | المعنى |\n| --- | --- |\n| `name` | اسم المورّد في الناتج |\n| `separator` و`encoding` | الفاصل، والترميز |\n| `decimal` | علامة الكسور: `.` أو `,`. والأخرى للآلاف |\n| `dates` | ترتيب التاريخ: `ymd` أو `dmy` أو `mdy` |\n| `columns` | لكل حقل، الأسماء التي قد يحملها عموده |\n| `total` | النص في أول حقل من سطر المجموع. إن غاب، فلا مجموع لهذا المورّد |\n| `wide` و`check` | جدول عريض: أعمدة الفروع، والعمود الذي فيه مجموعها |\n\n**ما تكتبه في `<out>`:**\n\n| الملف | ما فيه |\n| --- | --- |\n| `lines.csv` | ‏`supplier,day,item,branch,bags,price,sum`. للبرامج: بلا BOM، والتاريخ `2027-01-02`، والمبلغ `1840.00` |\n| `rejected.csv` | ‏`file,line,why,text`. للناس: بـBOM، ولا صيغة فيه تعمل |\n| `summary.json` | ‏`files` و`total` و`bags` و`branches` و`unusedFixes` |\n| `report.xlsx` | ورقة `Summary`: ‏`supplier,item,bags,sum`، وفي آخرها `Total` |\n\nفي `summary.json` لكل ملف: `file` و`supplier` (أو `null`) و`state` (‏`taken` أو `refused`) و`why` و`rows` و`taken` و`rejected` و`sum` و`control`. والمبالغ فيه بالهللة. و`unusedFixes` نصوص مثل `item|Dekaf`.\n\n**القواعد:**\n\n1. **رقم الخروج:** ‏0 أُخذت كل الملفات، و1 رُفض بعضها والباقي كُتب، و2 لا أستطيع العمل. ومع 2 سطر على `stderr` بلا مكدس أخطاء، ونتائج الأمس كما هي.\n2. **يُرفض الملف كله**، ويُذكر السبب، إن كان: بلا بطاقة، أو بترميز آخر، أو فيه عمود ناقص أو مرتان، أو فارغاً، أو مقطوعاً (لا سطر مجموع، أو اقتباس لم يُغلق)، أو مجموعه مختلف، أو هو ملف أخذناه باسم آخر، أو صفوفه الخاطئة أكثر من `limit`.\n3. **المجموع** يقارن بكل الصفوف، حتى المرفوض منها. فهو يجيب عن سؤال واحد: هل وصل كل شيء؟\n4. **يُرفض الصف وحده** إن كان فيه حقل لا يُفهم، أو عدد حقوله مختلف، أو `bags` × `price` لا يساوي `sum`. و`why` يذكر **كل** الحقول الخاطئة بأسمائها، و`text` هو الصف كما جاء، وبين حقوله ` | `.\n5. **‏`line`** رقم السطر في الملف حيث يبدأ الصف. وقد يمتد الصف على عدة أسطر.\n6. **المبالغ:** ‏`1,234.50` و`(5.00)` و`5-` والأرقام العربية تُفهم. و`1.234` بثلاث منازل، و`12 x`، والفراغ: لا. والأعداد سالبة حين ترجع البضاعة.\n7. **الأيام حقيقية:** لا 31 فبراير، ولا سنة برقمين.\n8. **الجدول العريض يصير طويلاً:** سطر لكل فرع بترتيب البطاقة. والخانة الفارغة والصفر لا يعطيان سطراً.\n9. **‏`report.xlsx`:** سطر لكل مورّد وصنف، مرتبة. الأعداد أعداد، و`007` نص، والعناوين ثابتة، والمجموع صيغة `SUM` ومعها ناتجها.\n10. **ثلاثمئة ألف صف** في ذاكرة 40 ميغابايت (‏`node --max-old-space-size=40`). فلا تحتفظ بالصفوف.\n11. **لا نصف نتيجة:** الملفات تُكتب باسم `.part`، ثم تأخذ أسماءها معاً. و`inbox/` للقراءة فقط.\n\n**طريقة العمل:**\n\n1. ‏`node sample.mjs`، وافتح الكشوف الأربعة في محرر نصوص. اعرف بعينك ما فيها.\n2. مورّد واحد سهل، إلى `lines.csv`. ثم `node check.mjs`، واقرأ أول علامة ✗.\n3. ثم المرفوض والمجموع، قبل المورّد الثاني. فهما اللذان سيخبرانك أين أخطأت فيه.\n4. ثم البطاقة الثانية والثالثة. إن كتبت اسم مورّد داخل الكود، فقف: مكانه البطاقة.\n5. وفي الآخر التقرير، ثم الذاكرة.\n\n**وفي النهاية** خذ كشفاً حقيقياً من عملك، واكتب له بطاقة، بلا أن تغيّر سطراً من الكود.',
        '**The project of the week: the statements of the suppliers.** At the start of each month the statements come by mail. Harbour sends a CSV with commas. Nour sends one with semicolons, in the letters of an old system, with a header in Arabic. Hilltop sends a wide table with a column for each branch. Omar used to put them together by hand in two days, with mistakes. What we need is a program that does it in a minute, and **says honestly what it did not understand**.\n\n```text\nstatements/\n  sample.mjs     given: makes inbox/ with four statements (one was cut off)\n  check.mjs      given: the checker. It wants  node collect.mjs <inbox> <out>\n  collect.mjs    <- yours. Split it into files as you like\n```\n\nWith a library or without, as you like. The solution here uses no package at all. And the Excel file of this project is a small one: you may take the writer of day four.\n\n**What is in `inbox/`:**\n\n- **`cards.json`:** `items` and `branches` are the right names, `limit` is the share of faulty rows that we put up with, and `suppliers` has a **card** for each supplier.\n- **`fixes.csv`:** the correction table `field,wrong,right`. The `field` is `item` or `branch`. The file may be missing.\n- **The statements:** every other `.csv` or `.tsv` file. What comes before the first `-` in its name is the key of the card. All else, and folders too, is none of your business.\n\n**The card:**\n\n| The field | What it means |\n| --- | --- |\n| `name` | the name of the supplier in the result |\n| `separator` and `encoding` | the separator, and the encoding |\n| `decimal` | the decimal sign: `.` or `,`. The other one is for thousands |\n| `dates` | the order in a date: `ymd`, `dmy` or `mdy` |\n| `columns` | for each field, the names that its column may have |\n| `total` | the text in the first field of the line with the total. Without it, this supplier sends no total |\n| `wide` and `check` | a wide table: the columns of the branches, and the column with their sum |\n\n**What you write into `<out>`:**\n\n| The file | What is in it |\n| --- | --- |\n| `lines.csv` | `supplier,day,item,branch,bags,price,sum`. For programs: no BOM, a day is `2027-01-02`, an amount is `1840.00` |\n| `rejected.csv` | `file,line,why,text`. For people: with a BOM, and no formula in it works |\n| `summary.json` | `files`, `total`, `bags`, `branches` and `unusedFixes` |\n| `report.xlsx` | a sheet `Summary`: `supplier,item,bags,sum`, and a `Total` at the end |\n\nIn `summary.json` each file has `file`, `supplier` (or `null`), `state` (`taken` or `refused`), `why`, `rows`, `taken`, `rejected`, `sum` and `control`. Its amounts are in halalas. And `unusedFixes` are texts such as `item|Dekaf`.\n\n**The rules:**\n\n1. **The exit code:** 0 means that all files were taken, 1 that some were refused and the others written, and 2 that I cannot work. With a 2 there is a line on `stderr` without any stack, and the results of yesterday stay as they are.\n2. **A whole file is refused**, with the reason, if it has no card, is in another encoding, lacks a column or has it twice, is empty, was cut off (no line with the total, or quotes that are still open), has another total, is a file that we took under another name, or has more faulty rows than `limit`.\n3. **The total** is compared with all rows, also the rejected ones. It answers one question: did all of it arrive?\n4. **Only the row is rejected** if a field is not understood, if it has another number of fields, or if `bags` × `price` is not `sum`. The `why` names **all** the faulty fields, and `text` is the row as it came, with ` | ` between its fields.\n5. **`line`** is the line of the file where the row begins. A row may go over several lines.\n6. **Amounts:** `1,234.50`, `(5.00)`, `5-` and Arabic digits are understood. `1.234` with three decimals, `12 x` and an empty field are not. And bags are below zero when something comes back.\n7. **Days are real:** no 31 February, and no year with two digits.\n8. **A wide table becomes long:** a line for each branch, in the order of the card. An empty cell and a zero give no line.\n9. **`report.xlsx`:** a line for each supplier and item, sorted. Numbers are numbers, `007` is a text, the header is frozen, and the total is a `SUM` formula with its result.\n10. **Three hundred thousand rows** in 40 MB of memory (`node --max-old-space-size=40`). So do not keep the rows.\n11. **No half result:** the files are written with the ending `.part`, and then get their names together. And `inbox/` is only read.\n\n**How to work:**\n\n1. `node sample.mjs`, and open the four statements in a text editor. Know with your own eyes what is in them.\n2. One easy supplier, as far as `lines.csv`. Then `node check.mjs`, and read the first ✗.\n3. Then the rejected rows and the total, before the second supplier. They are what will tell you where you went wrong with it.\n4. Then the second card and the third. If you write the name of a supplier into the code, stop: its place is the card.\n5. And last the report, and then the memory.\n\n**At the end** take a real statement from your own work, and write a card for it, without changing a line of the code.'),
  data: `// ----- sample.mjs (given) -----
// sample.mjs: makes the folder inbox/ with a small, honest month. Run it again at any time: it writes only into inbox/
import { mkdir, writeFile } from "node:fs/promises";

const cards = {
  items: ["House blend", "Yirgacheffe", "Decaf", "Cups & lids", "007"],
  branches: ["Olaya", "Malqa", "Airport"],
  limit: 0.2,
  suppliers: {
    harbour: { name: "Harbour Beans", separator: ",", encoding: "utf-8", decimal: ".", dates: "ymd", total: "TOTAL", columns: { day: ["date", "day"], item: ["item", "product"], branch: ["branch"], bags: ["bags", "qty"], price: ["price"], sum: ["sum", "amount"] } },
    nour: { name: "Nour Trading", separator: ";", encoding: "windows-1256", decimal: ",", dates: "dmy", total: "المجموع", columns: { day: ["التاريخ"], item: ["الصنف"], branch: ["الفرع"], bags: ["العدد"], price: ["السعر"], sum: ["القيمة"] } },
    hilltop: { name: "Hilltop Coffee", separator: "\\t", encoding: "utf-8", decimal: ".", dates: "ymd", columns: { day: ["day"], item: ["item"], price: ["price"] }, wide: ["Olaya", "Malqa", "Airport"], check: "Total" },
  },
};
const fixes = \`field,wrong,right
item,Yirgachefe,Yirgacheffe
item,قهوة البيت,House blend
item,بلا كافيين,Decaf
branch,العليا,Olaya
branch,الملقا,Malqa
branch,Olaia,Olaya
\`;
const files = {
  "harbour-2027-01.csv": '\\uFEFFDate,Item,Branch,Qty,Price,Amount,Note\\r\\n2027-01-02,House blend,Olaya,20,92.00,"1,840.00","call first, then bring"\\r\\n2027-01-03,Yirgachefe,Malqa,2,110.00,220.00,"two lines\\r\\nin one field"\\r\\n2027-01-03,Cups & lids,Airport,10,4.50,45.00,\\r\\n2027-01-05,Decaf,Malqa,-1,100.00,(100.00),"came back ""open"""\\r\\n\\r\\nTOTAL,,,,,"2,005.00",\\r\\n',
  "nour-2027-01.csv": "sep=;\\r\\nالتاريخ;الصنف;الفرع;العدد;السعر;القيمة\\r\\n02/01/2027;قهوة البيت;العليا;20;92,00;1.840,00\\r\\n25/01/2027;بلا كافيين;الملقا;٣;100,00;300,00\\r\\nالمجموع;;;;;2.140,00\\r\\n",
  "hilltop-2027-01.tsv": "day\\titem\\tprice\\tOlaya\\tMalqa\\tAirport\\tTotal\\n2027-01-04\\tDecaf\\t98.00\\t3\\t\\t5\\t8\\n2027-01-04\\t007\\t12.50\\t\\t10\\t\\t10\\n",
  "harbour-2026-12.csv": "Date,Item,Branch,Qty,Price,Amount,Note\\r\\n2026-12-30,Decaf,Olaya,1,100.00,100.00,\\r\\n2026-12-31,House blend,Mal",
};
const table = new Map(Array.from({ length: 256 }, (_, byte) => [new TextDecoder("windows-1256").decode(new Uint8Array([byte])), byte]));      // letter -> byte, for the old program of Nour
const inOldLetters = text => Buffer.from([...text].map(c => table.get(c) ?? 0x3f));

const plain = text => [...text].map(c => "٠١٢٣٤٥٦٧٨٩".includes(c) ? String("٠١٢٣٤٥٦٧٨٩".indexOf(c)) : c).join("");      // the old table has no Arabic digits
await mkdir("inbox", { recursive: true });
await writeFile("inbox/cards.json", \`\${JSON.stringify(cards, null, 2)}\\n\`);
await writeFile("inbox/fixes.csv", fixes);
for (const [name, text] of Object.entries(files)) await writeFile(\`inbox/\${name}\`, name.startsWith("nour") ? inOldLetters(plain(text)) : text);
console.log(\`inbox/ has \${Object.keys(files).length} statements. Three of them are good, and one was cut off\`);

// ----- check.mjs (given) -----
// node check.mjs: twenty-four checks of collect.mjs. It works in a folder of its own in the temp folder: your inbox/ and out/ are not touched
import { spawnSync } from "node:child_process";
import { closeSync, existsSync, mkdirSync, mkdtempSync, openSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, writeSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";

const root = mkdtempSync(join(tmpdir(), "mokha check "));
const CARDS = {
  items: ["House blend", "Yirgacheffe", "Decaf", "Cups & lids <L>", "007", "=1+1"], branches: ["Olaya", "Malqa", "Airport"], limit: 0.25,
  suppliers: {
    alpha: { name: "Alpha Beans", separator: ",", encoding: "utf-8", decimal: ".", dates: "ymd", total: "TOTAL", columns: { day: ["date", "day"], item: ["item"], branch: ["branch"], bags: ["bags", "qty"], price: ["price"], sum: ["sum", "amount"] } },
    beta: { name: "Beta, Sons", separator: ";", encoding: "windows-1256", decimal: ",", dates: "dmy", total: "المجموع", columns: { day: ["التاريخ"], item: ["الصنف"], branch: ["الفرع"], bags: ["العدد"], price: ["السعر"], sum: ["القيمة"] } },
    gamma: { name: "Gamma", separator: "\\t", encoding: "utf-8", decimal: ".", dates: "mdy", columns: { day: ["day"], item: ["item"], price: ["price"] }, wide: ["Olaya", "Malqa", "Airport"], check: "Total" },
  },
};
const HEAD = "date,item,branch,bags,price,sum", FIRST = "supplier,day,item,branch,bags,price,sum\\r\\n";
const row = (day = "2027-01-02", item = "Decaf", branch = "Olaya", bags = 1, price = "100.00", sum = (bags * Number(price)).toFixed(2)) => [day, item, branch, bags, price, sum].join(",");
const alpha = (rows, total, head = HEAD) => [head, ...rows, \`TOTAL,,,,,\${total}\`].join("\\n") + "\\n";
const table = new Map(Array.from({ length: 256 }, (_, byte) => [new TextDecoder("windows-1256").decode(new Uint8Array([byte])), byte]));
const old = text => Buffer.from([...text].map(c => table.get(c)));

let folders = 0;
function make(files, { cards = CARDS, fixes } = {}) {
  const inbox = join(root, \`inbox \${folders += 1}\`); mkdirSync(inbox);
  if (cards !== null) writeFileSync(join(inbox, "cards.json"), typeof cards === "string" ? cards : JSON.stringify(cards));
  if (fixes) writeFileSync(join(inbox, "fixes.csv"), \`field,wrong,right\\n\${fixes}\`);
  for (const [name, text] of Object.entries(files)) writeFileSync(join(inbox, name), text);
  return { inbox, out: join(root, \`out \${folders}\`) };
}
function run({ inbox, out }, env = {}) {
  const done = spawnSync(process.execPath, [join(import.meta.dirname, "collect.mjs"), ...[inbox, out].filter(Boolean)], { cwd: root, encoding: "utf8", timeout: 90_000, maxBuffer: 1e9, env: { ...process.env, ...env } });
  if (done.error?.code === "ETIMEDOUT") throw new Error("it did not end within 90 seconds");
  const text = name => { const path = join(out, name); return existsSync(path) ? readFileSync(path, "utf8") : undefined; };
  return { code: done.status, said: done.stdout, err: done.stderr, get lines() { return text("lines.csv"); }, get rejected() { return text("rejected.csv"); }, get summary() { try { return JSON.parse(text("summary.json")); } catch { throw new Error("there is no summary.json in JSON"); } }, get sheet() { return readXlsx(join(out, "report.xlsx")); } };
}
const go = (files, options) => run(make(files, options));

function readXlsx(path) {                                                // also of a library: texts in a shared list, or in the cell
  if (!existsSync(path)) throw new Error("there is no report.xlsx");
  const b = readFileSync(path), parts = new Map(); let end = b.length - 22;
  while (end >= 0 && b.readUInt32LE(end) !== 0x06054b50) end -= 1;
  if (end < 0) throw new Error("report.xlsx is no zip");
  for (let n = b.readUInt16LE(end + 10), at = b.readUInt32LE(end + 16); n > 0; n -= 1) {
    const long = b.readUInt16LE(at + 28), start = b.readUInt32LE(at + 42), from = start + 30 + b.readUInt16LE(start + 26) + b.readUInt16LE(start + 28), data = b.subarray(from, from + b.readUInt32LE(at + 20));
    parts.set(b.toString("utf8", at + 46, at + 46 + long), (b.readUInt16LE(at + 10) ? inflateRawSync(data) : data).toString("utf8")); at += 46 + long + b.readUInt16LE(at + 30) + b.readUInt16LE(at + 32);
  }
  const un = text => text.replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&apos;", "'").replaceAll("&amp;", "&"), texts = xml => un([...xml.matchAll(/<t(?: [^>]*)?>([^<]*)<\\/t>/g)].map(one => one[1]).join(""));
  const shared = [...(parts.get("xl/sharedStrings.xml") ?? "").matchAll(/<si>(.*?)<\\/si>/gs)].map(one => texts(one[1])), xml = parts.get("xl/worksheets/sheet1.xml") ?? "", cells = new Map();
  for (const [, head, body = ""] of xml.matchAll(/<c ([^>]*?)(?:\\/>|>(.*?)<\\/c>)/gs)) {
    const type = /\\bt="(\\w+)"/.exec(head)?.[1] ?? "n", value = /<v>([^<]*)<\\/v>/.exec(body)?.[1], formula = /<f[^>]*>([^<]*)<\\/f>/.exec(body)?.[1];
    cells.set(/\\br="(\\w+)"/.exec(head)[1], { value: type === "s" ? shared[value] : type === "inlineStr" ? texts(body) : type === "n" && value !== undefined ? Number(value) : value === undefined ? undefined : un(value), formula: formula && un(formula) });
  }
  const bare = xml.replaceAll(/&(amp|lt|gt|quot|apos|#\\d+|#x[\\da-fA-F]+);/g, "");
  return { cells, frozen: xml.includes('state="frozen"'), broken: bare.includes("&") ? "there is a bare & in the XML: Excel will want to repair it" : "", at: ref => cells.get(ref)?.value, formula: ref => cells.get(ref)?.formula, rows: Math.max(0, ...[...cells.keys()].map(ref => Number(ref.replace(/\\D+/, "")))) };
}

// --- compare
const show = value => JSON.stringify(value) ?? "nothing";
const same = (got, want, what) => { if (show(got) === show(want)) return ""; const [a, b] = [show(got), show(want)]; let i = 0; while (a[i] === b[i]) i += 1; return \`\${what}: I expected …\${b.slice(Math.max(0, i - 25), i + 90)} and found …\${a.slice(Math.max(0, i - 25), i + 90)}\`; };
const all = (...tests) => tests.find(Boolean) || "";
const states = summary => Object.fromEntries(summary.files.map(one => [one.file, one.state]));
const mentions = (text, words, what) => words.filter(word => !String(text).toLowerCase().includes(word.toLowerCase())).map(word => \`\${what} does not mention \${show(word)}: \${show(text)}\`)[0];
const reasons = result => { const lines = (result.rejected ?? "").split("\\r\\n").slice(1).filter(Boolean); return lines.map(line => line.split(",").slice(0, 2).join(",")); };

const results = [];
function check(title, test) {
  let why;
  try { why = test(); } catch (error) { why = error.message.split("\\n")[0]; }
  results.push(!why); console.log(why ? \`✗ \${title}: \${why}\` : \`✓ \${title}\`);
}

check("without folders, or without cards.json, it ends with 2, says why, and makes nothing", () => {
  const none = run({}), one = make({}, { cards: null }), two = make({ "alpha-1.csv": alpha([row()], "100.00") }, { cards: "{ half" }), [a, b, c] = [none, run(one), run(two)], gone = run({ inbox: join(root, "nowhere"), out: join(root, "out x") });
  return all(same([a.code, b.code, c.code, gone.code], [2, 2, 2, 2], "the exit codes: no folders, no cards.json, a broken cards.json, no inbox"), [a, b, c, gone].some(one => !one.err.trim()) && "nothing on stderr", [a, b, c, gone].some(one => one.err.includes("\\n    at ")) && "there is a stack on stderr", [one, two].some(({ out }) => existsSync(out)) && "it made an out folder");
});
check("one good file: lines.csv to the letter, and 0", () => {
  const { code, lines, rejected } = go({ "alpha-2027-01.csv": alpha([row("2027-01-02", "House blend", "Olaya", 20, "92.00"), row("2027-01-03", "007", "Malqa", 3, "4.5", "13.5")], '"1,853.50"') });
  return all(same(code, 0, "the exit code"), same(lines, \`\${FIRST}Alpha Beans,2027-01-02,House blend,Olaya,20,92.00,1840.00\\r\\nAlpha Beans,2027-01-03,007,Malqa,3,4.50,13.50\\r\\n\`, "lines.csv"), same(rejected, "\\uFEFFfile,line,why,text\\r\\n", "rejected.csv without a rejected row"));
});
check("summary.json: the numbers of the file, and the sums of all", () => {
  const { summary } = go({ "alpha-1.csv": alpha([row(undefined, "House blend", "Olaya", 20, "92.00"), row(undefined, "Decaf", "Malqa", 2), row(undefined, "Tea"), row(undefined, "Decaf", "Malqa", 1)], "2240.00"), "alpha-2.csv": alpha([row(undefined, "Decaf", "Airport", 1)], "100.00") });
  return all(same({ ...summary.files[0], why: "" }, { file: "alpha-1.csv", supplier: "Alpha Beans", state: "taken", why: "", rows: 4, taken: 3, rejected: 1, sum: 214000, control: 224000 }, "the first file"), same([summary.total, summary.bags, summary.branches], [224000, 24, { Olaya: 184000, Malqa: 30000, Airport: 10000 }], "total, bags and branches"));
});
check("another separator, comma decimals, the day first, old letters, and a header in Arabic", () => {
  const { code, lines } = go({ "beta-jan.csv": old("التاريخ;الصنف;الفرع;العدد;السعر;القيمة\\r\\n2/1/2027;دلة;العليا;20;92,00;1.840,00\\r\\n25.01.2027;Decaf;Malqa;1;100;100\\r\\nالمجموع;;;;;1.940,00\\r\\n") }, { fixes: "item,دلة,House blend\\nbranch,العليا,Olaya\\n" });
  return all(same(code, 0, "the exit code"), same(lines, \`\${FIRST}"Beta, Sons",2027-01-02,House blend,Olaya,20,92.00,1840.00\\r\\n"Beta, Sons",2027-01-25,Decaf,Malqa,1,100.00,100.00\\r\\n\`, "lines.csv"));
});
check("a wide table becomes long: nothing for an empty cell or a 0, and the check column is checked", () => {
  const result = go({ "gamma-1.tsv": "Total\\tday\\titem\\tprice\\tAirport\\tOlaya\\tMalqa\\n8\\t01/25/2027\\tDecaf\\t98.50\\t5\\t3\\t\\n0\\t1/2/2027\\tDecaf\\t98.50\\t\\t0\\t\\n4\\t1/2/2027\\t007\\t2\\t\\t1\\t2\\n2\\t1/2/2027\\t007\\t2\\t2\\t\\t\\n" });
  return all(same(result.code, 0, "the exit code"), same(result.lines, \`\${FIRST}Gamma,2027-01-25,Decaf,Olaya,3,98.50,295.50\\r\\nGamma,2027-01-25,Decaf,Airport,5,98.50,492.50\\r\\nGamma,2027-01-02,007,Airport,2,2.00,4.00\\r\\n\`, "lines.csv, with the branches in the order of the card"), same(reasons(result), ["gamma-1.tsv,4"], "the row whose Total is wrong"), mentions(result.rejected, ["Total"], "the why"), same(result.summary.files[0].control, null, "control of a file without a total"));
});
check("quotes: a comma, a mark and a line break inside a field, also where the disk cuts the file", () => {
  const odd = ',"said ""soon"", and\\r\\n\\r\\nleft"', rows = Array.from({ length: 4000 }, (_, i) => \`2027-01-02,"House blend",Olaya,1,92.00,92.00\${i % 3 ? "," : odd}\`), result = go({ "alpha-1.csv": [\`\${HEAD},note\`, ...rows, '2027-01-02,Tea,Olaya,1,92.00,92.00,""', \`TOTAL,,,,,"\${(4001 * 92).toLocaleString("en-US")}.00",\`].join("\\r\\n") });
  const at = 2 + 4000 + 2 * Math.ceil(4000 / 3), marks = (first, second) => alpha([\`\${row()},"\${first}\${'""'.repeat(40_000)}, x"\`, \`\${row()},\${second}"\${'""'.repeat(40_000)}, x"\`], "200.00").replace("sum\\n", "sum,note\\n").replace("200.00\\n", "200.00,\\n"), cut = go({ "alpha-1.csv": marks("", ""), "alpha-2.csv": marks("a", "") });
  return all(same(cut.summary.files.map(one => one.taken), [2, 2], "two rows with very many marks, read in pieces"), same(result.summary.files[0].rows, 4001, "rows"), same(result.lines.split("\\r\\n").length, 4002, "lines in lines.csv"), same(reasons(result), [\`alpha-1.csv,\${at}\`], "the line of the faulty row, counted in the file"));
});
check("sep=, a BOM, capitals and spaces in the header, and empty lines", () => {
  const result = go({ "alpha-1.csv": \`\\uFEFFsep=,\\r\\n Item ,BRANCH,Date, Qty,colour,PRICE,Amount\\r\\n\\r\\nDecaf,Olaya,2027-01-02, 2 ,red,100.00,200.00\\r\\n,,,,,,\\r\\nDecaf,Nowhere,2027-01-02,1,red,0,0\\r\\nDecaf,Olaya,2027-01-02,1,,1,1\\r\\nDecaf,Olaya,2027-01-02,1,,1,1\\r\\nTOTAL,,,,,,202.00\` });
  return all(same(result.summary.files[0].rows, 4, "rows"), same(result.lines?.split("\\r\\n")[1], "Alpha Beans,2027-01-02,Decaf,Olaya,2,100.00,200.00", "the first line"), same(reasons(result), ["alpha-1.csv,6"], "the line of the faulty row"));
});
check("a column that is missing or that comes twice refuses the file, and the others go on: 1", () => {
  const result = go({ "alpha-1.csv": alpha([row()], "100.00", "date,item,branch,bags,cost,sum"), "alpha-2.csv": alpha([row()], "100.00", "date,item,branch,bags,price,sum,Amount"), "alpha-3.csv": alpha([row()], "100.00") }, { cards: { ...CARDS, limit: 1 } }), [one, two] = result.summary.files;
  return all(same(result.code, 1, "the exit code"), same(states(result.summary), { "alpha-1.csv": "refused", "alpha-2.csv": "refused", "alpha-3.csv": "taken" }, "the states"), mentions(one.why, ["price"], "the why of the first"), mentions(two.why, ["sum"], "the why of the second"), same(result.lines?.split("\\r\\n").length, 3, "lines in lines.csv"), same(result.summary.total, 10000, "total"));
});
check("a file without a card is refused, and what is no statement is left alone", () => {
  const where = make({ "delta-1.csv": "a,b\\n", "constructor-1.csv": "a,b\\n", "alpha-1.csv": alpha([row()], "100.00"), "alpha-notes.txt": "call them" }, { fixes: "item,a,b\\n" }); mkdirSync(join(where.inbox, "alpha-old.csv"));
  const result = run(where);
  return all(same(states(result.summary), { "alpha-1.csv": "taken", "constructor-1.csv": "refused", "delta-1.csv": "refused" }, "the files, by name"), same(result.summary.files[2].supplier, null, "the supplier of a file without a card"), same(result.code, 1, "the exit code"));
});
check("wrong letters refuse the file: no � gets through", () => {
  const result = go({ "alpha-1.csv": Buffer.concat([Buffer.from(\`\${HEAD},note\\n\${row()},\`), Buffer.from([0xd1, 0xed]), Buffer.from("\\nTOTAL,,,,,100.00,\\n")]), "alpha-2.csv": alpha([row()], "100.00") });
  return all(same(states(result.summary), { "alpha-1.csv": "refused", "alpha-2.csv": "taken" }, "the states"), mentions(result.summary.files[0].why, ["utf-8"], "the why"));
});
check("a file that was cut off is refused: no total, or open quotes, or nothing at all", () => {
  const result = go({ "alpha-1.csv": \`\${HEAD}\\n\${row()}\\n\`, "alpha-2.csv": \`\${HEAD},note\\n\${row()},"this was\\n\`, "alpha-3.csv": "", "gamma-1.tsv": 'day\\titem\\tprice\\tOlaya\\tMalqa\\tAirport\\tTotal\\n1/2/2027\\tDecaf\\t1.50\\t1\\t\\t\\t1\\n1/2/2027\\tDecaf\\t1.50\\t1\\t\\t\\t"1', "gamma-2.tsv": "" });
  return all(same(Object.values(states(result.summary)), ["refused", "refused", "refused", "refused", "refused"], "the states"), mentions(result.summary.files[0].why, ["TOTAL"], "the why of the first"), same(result.lines, FIRST, "lines.csv"), same(result.code, 1, "the exit code"));
});
check("the total has to agree: with every row, also the rejected ones", () => {
  const rows = [row(), row(), row(), row(undefined, "Tea", "Olaya", 7)], result = go({ "alpha-1.csv": alpha(rows, "1,000.00".replace(/.*/, '"$&"')), "alpha-2.csv": alpha(rows, "300.00"), "alpha-3.csv": alpha([row()], "100.01") }), { files } = result.summary;
  return all(same(files.map(one => one.state), ["taken", "refused", "refused"], "the states"), mentions(files[1].why, ["300", "1000"], "the why, with both numbers"), same(result.lines?.split("\\r\\n").length, 5, "lines in lines.csv"));
});
check("a faulty row goes to rejected.csv with every reason, and as it came", () => {
  const good = Array.from({ length: 9 }, () => row()), result = go({ "alpha-1.csv": alpha([...good, "2027-01-02,Tea,Nowhere,x,1.234,5", ...good, "2027-01-02,Decaf,Olaya,3,100.00,200.00", "2027-01-02,Decaf,Olaya", '2027-01-02,"Tea ""green"", hot",Olaya,1,1,0', "2027-01-02,Decaf,Olaya,1,100.00,100.00,more"], "2,005.00".replace(/.*/, '"$&"')).replaceAll("\\n", "\\r\\n") });
  const lines = (result.rejected ?? "").split("\\r\\n");
  return all(same(lines.length, 7, "lines in rejected.csv"), same(reasons(result), ["alpha-1.csv,11", "alpha-1.csv,21", "alpha-1.csv,22", "alpha-1.csv,23", "alpha-1.csv,24"], "the lines"), mentions(lines[1], ["item", "branch", "bags", "price", "2027-01-02 | Tea | Nowhere | x | 1.234 | 5"], "the first"), ["day:", "sum:"].some(word => lines[1].includes(word)) && "the first names a field that is fine", mentions(lines[2], ["sum"], "the second"), !lines[4].endsWith('2027-01-02 | Tea ""green"", hot | Olaya | 1 | 1 | 0"') && \`the text of the last row: \${lines[4]}\`, same(result.summary.total, 180000, "total"));
});
check("amounts: what may be read, and what may not", () => {
  const ok = [['"1,234,567.89"', 123456789], ["(5.00)", -500], ["5-", -500], ["-5.5", -550], ["٥٫٥", 550], ["0", 0]], bad = ["", "5.", "1.234", "12 x", '"92,50"', '"1,84,000"', '"1234,567.00"', "1.2.3", "SAR"], rows = ok.map(([text]) => \`2027-01-02,Decaf,Olaya,1,\${text},\${text}\`);
  const result = go({ "alpha-1.csv": alpha(rows, '"1,234,557.89"'), ...Object.fromEntries(bad.map((text, i) => [\`alpha-bad\${i}.csv\`, alpha([row(), row(), row(), row(), \`2027-01-02,Decaf,Olaya,1,\${text},\${text}\`], "400.00")])) });
  return all(same(result.lines?.split("\\r\\n").slice(1, 7).map(line => line.split(",").at(-1)), ["1234567.89", "-5.00", "-5.00", "-5.50", "5.50", "0.00"], "the sums"), ...bad.map((text, i) => !reasons(result).includes(\`alpha-bad\${i}.csv,6\`) && \`the price \${text || "(nothing)"} was taken\`));
});
check("days and bags: 31/02, a month 13, two numbers, 1.5 bags and nothing are refused", () => {
  const day = text => \`\${text};Decaf;Olaya;1;1;1\`, bags = (text, sum = 1) => \`1/1/2027;Decaf;Olaya;\${text};1;\${sum}\`, good = day("29/2/2028"), bad = [day("31/02/2027"), day("29/2/2027"), day("1/13/2027"), day("1/2027"), day("1/1/27"), day(""), bags("1,5"), bags("", 0), bags("one")];
  const result = go(Object.fromEntries(bad.map((line, i) => [\`beta-\${i}.csv\`, old(["التاريخ;الصنف;الفرع;العدد;السعر;القيمة", good, good, good, line, \`المجموع;;;;;\${3 + Number(line.at(-1))}\`].join("\\n"))])));
  return all(same(result.code, 0, "the exit code"), ...bad.map((line, i) => !reasons(result).includes(\`beta-\${i}.csv,5\`) && \`this row was taken: \${line}\`), same(result.lines?.split("\\r\\n")[1], '"Beta, Sons",2028-02-29,Decaf,Olaya,1,1.00,1.00', "a real 29 February"));
});
check("too many faulty rows refuse the file, and just at the limit they do not", () => {
  const bad = row(undefined, "Tea"), result = go({ "alpha-1.csv": alpha([row(), row(), row(), bad], "400.00"), "alpha-2.csv": alpha([bad, row(), row(), bad, row()], "500.00") });
  return all(same(states(result.summary), { "alpha-1.csv": "taken", "alpha-2.csv": "refused" }, "the states: 1 of 4, and 2 of 5, with a limit of 0.25"), mentions(result.summary.files[1].why, ["2", "5", "item"], "the why, with the first fault"), same(reasons(result), ["alpha-1.csv,5"], "rejected.csv: only rows of files that were taken"));
});
check("nobody gets a formula into Excel through rejected.csv", () => {
  const good = Array.from({ length: 16 }, () => row()), result = go({ "alpha-1.csv": alpha(['=HYPERLINK("x"),Decaf,Olaya,1,1,1', ...good, "+1,Decaf,Olaya,1,1,1", "@x,Decaf,Olaya,1,1,1", "-1,Decaf,Olaya,1,1,1", '"x;""=6+6;y",Decaf,Olaya,1,1,1'], "1605.00") }), texts = (result.rejected ?? "").split("\\r\\n").slice(1, 6).map(line => line.slice(line.lastIndexOf(" | Decaf") - 20));
  return all(same(reasons(result).length, 5, "rejected rows"), ["'=HYPERLINK", "'+1 |", "'@x |", "'-1 |", ";'\\"\\"=6"].map(start => !result.rejected.includes(start) && \`I miss \${start}\`).find(Boolean), texts.length !== 5 && "five lines");
});
check("the same statement under two names counts once", () => {
  const text = alpha([row()], "100.00"), result = go({ "alpha-1.csv": text, "alpha-1 (1).csv": text, "alpha-2.csv": alpha([row(), row()], "200.00") });
  return all(same(states(result.summary), { "alpha-1 (1).csv": "taken", "alpha-1.csv": "refused", "alpha-2.csv": "taken" }, "the states"), mentions(result.summary.files[1].why, ["alpha-1 (1).csv"], "the why"), same(result.summary.total, 30000, "total"));
});
check("fixes.csv: each correction works, also in the last row, and the unused ones are named", () => {
  const files = { "alpha-1.csv": alpha([row(undefined, "Dekaf"), row(undefined, "Decaf", "Olaia"), row(undefined, "Dekaf", "Olaia")], "300.00") }, result = go(files, { fixes: 'item,Dekaf,Decaf\\nbranch,Olaia,Olaya\\nitem,"Tea, green",Decaf\\nbranch,Dekaf,Malqa\\n' });
  return all(same(result.lines?.split("\\r\\n").slice(1, 4), Array(3).fill("Alpha Beans,2027-01-02,Decaf,Olaya,1,100.00,100.00"), "the three lines"), same(result.summary.unusedFixes, ["item|Tea, green", "branch|Dekaf"], "unusedFixes"), same(go(files).code, 1, "the exit code without fixes.csv: all rows are faulty"));
});
check("report.xlsx: one line for each supplier and item, numbers as numbers, and a live total", () => {
  const sheet = go({ "gamma-1.tsv": "day\\titem\\tprice\\tOlaya\\tMalqa\\tAirport\\tTotal\\n1/2/2027\\tDecaf\\t1.50\\t1\\t2\\t\\t3\\n", "alpha-1.csv": alpha([row(undefined, "House blend", "Olaya", 2, "92.00"), row(undefined, "Decaf", "Malqa", 1), row(undefined, "House blend", "Airport", 1, "90.00")], "374.00") }).sheet, line = r => ["A", "B", "C", "D"].map(c => sheet.at(c + r));
  return all(same([1, 2, 3, 4].map(line), [["supplier", "item", "bags", "sum"], ["Alpha Beans", "Decaf", 1, 100], ["Alpha Beans", "House blend", 3, 274], ["Gamma", "Decaf", 3, 4.5]], "the lines, in order"), same([sheet.at("A5"), sheet.at("C5"), sheet.at("D5"), sheet.rows], ["Total", 7, 378.5, 5], "the last line, with the stored values"), same([sheet.formula("C5"), sheet.formula("D5")], ["SUM(C2:C4)", "SUM(D2:D4)"], "its formulas"), !sheet.frozen && "the header is not frozen");
});
check("report.xlsx: 007 and =1+1 stay texts, and & and < do not break it", () => {
  const sheet = go({ "alpha-1.csv": alpha(["007", "=1+1", "Cups & lids <L>"].map(item => row(undefined, item)), "300.00") }).sheet;
  return all(sheet.broken, same(["B2", "B3", "B4"].map(sheet.at), ["007", "=1+1", "Cups & lids <L>"], "the items"), sheet.formula("B3") !== undefined && "=1+1 became a formula");
});
check("twice gives the same, and the inbox is not touched", () => {
  const where = make({ "alpha-1.csv": alpha([row(), row()], "200.00") }, { fixes: "item,a,b\\n" }), look = () => readdirSync(where.inbox).map(name => [name, statSync(join(where.inbox, name)).mtimeMs, readFileSync(join(where.inbox, name), "utf8")]), before = look(), one = run(where).lines, two = run(where).lines;
  return all(!one && "there is no lines.csv", same(two, one, "the second lines.csv"), same(look(), before, "the inbox"), same(readdirSync(where.out).sort(), ["lines.csv", "rejected.csv", "report.xlsx", "summary.json"], "what is in the out folder"));
});
check("when it cannot work, yesterday's results stay as they were", () => {
  const where = make({ "alpha-1.csv": alpha([row()], "100.00") }), first = run(where), before = first.lines; if (!before) return "there is no lines.csv";
  writeFileSync(join(where.inbox, "cards.json"), "{"); const broken = run(where), kept = broken.lines;
  writeFileSync(join(where.inbox, "cards.json"), JSON.stringify(CARDS)); writeFileSync(join(where.inbox, "alpha-2.csv"), alpha([row()], "100.00").replace("Decaf", "007")); rmSync(join(where.out, "summary.json")); mkdirSync(join(where.out, "summary.json.part", "x"), { recursive: true }); mkdirSync(join(where.out, "summary.json", "x"), { recursive: true });
  const stuck = run(where);
  return all(same(broken.code, 2, "the exit code with a broken cards.json"), same(kept, before, "lines.csv after it"), same(stuck.code, 2, "the exit code when summary.json cannot be written"), !stuck.err.trim() && "nothing on stderr about it");
});
check("three hundred thousand rows with little memory", () => {
  const where = make({}), file = openSync(join(where.inbox, "alpha-big.csv"), "w"); writeSync(file, \`\${HEAD},note\\n\`);
  for (let i = 0; i < 300; i += 1) writeSync(file, \`\${row("2027-01-02", "House blend", "Malqa", 2, "92.00")},"\${"a long, long note ".repeat(4)}"\\n\`.repeat(1000)); writeSync(file, "TOTAL,,,,,55200000.00,\\n"); closeSync(file);
  const result = run(where, { NODE_OPTIONS: "--max-old-space-size=40" });
  return all(result.code !== 0 && \`the exit code is \${result.code}\${result.err.includes("heap") ? ": it ran out of its 40 MB. Do you keep every row?" : \`: \${result.err.slice(0, 120)}\`}\`, same([result.summary.files[0].taken, result.summary.total], [300000, 5520000000], "rows and total"), same(statSync(join(where.out, "lines.csv")).size, FIRST.length + 300000 * "Alpha Beans,2027-01-02,House blend,Malqa,2,92.00,184.00\\r\\n".length, "the size of lines.csv"));
});

rmSync(root, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
const right = results.filter(Boolean).length;
console.log(\`\\n\${right} of \${results.length}\${right === results.length ? ": every riyal has a place" : ""}\`);
process.exit(right === results.length ? 0 : 1);`,
  doneIf: [
    B('‏`node check.mjs` يقول `24 of 24`.', '`node check.mjs` says `24 of 24`.'),
    B('شغّلته على `inbox/`، وعرفت قبل أن تقرأ الناتج أي ملف سيُرفض ولماذا.', 'You ran it on `inbox/`, and knew before you read the result which file would be refused, and why.'),
    B('فتحت `report.xlsx` في برنامج جداول: لا رسالة إصلاح، والمجموع يتغيّر حين تغيّر رقماً.', 'You opened `report.xlsx` in a spreadsheet program: no word about a repair, and the total changes when you change a number.'),
    B('فتحت `rejected.csv`، ويستطيع موظف المورّد أن يصلح كل سطر فيه بلا أن يسألك.', 'You opened `rejected.csv`, and somebody at the supplier could repair each line of it without asking you.'),
    B('لا يوجد اسم مورّد واحد داخل الكود.', 'There is not one name of a supplier in the code.'),
    B('تستطيع أن تقول لهدى، بلا كود، كيف تعرف أن شيئاً لم يضع.', 'You can tell Huda, without any code, how you know that nothing was lost.')
  ],
  solution: B('الحل خمسة ملفات، ولكل ملف سؤال واحد:\n\n- **‏`csv.mjs`: أين يبدأ الصف وأين ينتهي؟** يقرأ أي حجم، ويعطي صفاً بعد صف ومعه رقم سطره.\n- **‏`values.mjs`: ما معنى هذا النص؟** عدد، أو مبلغ، أو يوم. وما لا يفهمه يرميه خطأً، ولا يخمّن.\n- **‏`statement.mjs`: هل هذا الكشف سليم؟** يعرف البطاقة، ولا يعرف أي مورّد.\n- **‏`xlsx.mjs`:** ملف Excel الصغير من اليوم الرابع.\n- **‏`collect.mjs`:** يجمع الكل، ويكتب النتائج.\n\n**خمسة قرارات تستحق النظر:**\n\n1. **نقرأ كل ملف مرتين.** لا نعرف أن الملف مقطوع إلا في آخره، وحينها تكون سطوره قد كُتبت. فالمرة الأولى للحكم، والثانية للكتابة. القراءة مرتين أرخص من حذف ما كُتب.\n2. **الدالة `take` تمسك الخطأ وتكمل.** لذلك يعرف المورّد الأخطاء الأربعة في صفه مرة واحدة، لا واحداً كل شهر.\n3. **المجموع يُحسب من كل الصفوف، حتى المرفوضة.** لو حسبناه من المقبول فقط، لرُفض كل ملف فيه صف واحد خاطئ.\n4. **علامة الاقتباس لا تنظر إلى الأمام.** الحرف التالي قد يكون في قطعة لم تصل بعد. فنتذكر أننا رأينا علامة، ونقرر عند الحرف القادم.\n5. **الأسماء الأربعة تأتي معاً في الآخر.** حتى ذلك الحين لا يرى أحد إلا ملفات `.part`، ونتيجة الأمس سليمة.\n\n**وما لا يفعله:** المرفوض كله في الذاكرة، وهذا يكفي لأن `limit` يرفض الملف إن كثر. لكن ملفاً ضخماً كل صفوفه خاطئة سيملأ الذاكرة قبل أن يُرفض. وإن انقطعت الكهرباء بين اسم واسم، بقي ملفان من اليوم وملفان من الأمس. ومن يدفع بناءً على هذا الناتج يحتاج إلى إنسان ينظر قبل الدفع.',
        'The solution is five files, and each has one question:\n\n- **`csv.mjs`: where does a row begin, and where does it end?** It reads any size, and gives one row after another with its line.\n- **`values.mjs`: what does this text mean?** A number, an amount or a day. What it does not understand it throws as an error, and it does not guess.\n- **`statement.mjs`: is this statement sound?** It knows the card, and knows no supplier.\n- **`xlsx.mjs`:** the small Excel file of day four.\n- **`collect.mjs`:** puts all of it together, and writes the results.\n\n**Five decisions are worth a look:**\n\n1. **We read each file twice.** Only at its end do we know that a file was cut off, and by then its lines would be written. So the first time is for judging, and the second for writing. Reading twice is cheaper than taking back what was written.\n2. **The function `take` catches the error and goes on.** So the supplier hears of all four faults in a row at once, and not of one each month.\n3. **The total is worked out from all rows, also the rejected ones.** If we took only the good ones, every file with a single faulty row would be refused.\n4. **A quotation mark does not look ahead.** The next letter may be in a chunk that has not arrived. So we remember that we saw a mark, and decide at the next letter.\n5. **The four names come together at the end.** Until then there are only `.part` files to see, and the result of yesterday is whole.\n\n**And what it does not do:** the rejected rows are all in memory, which is enough because `limit` refuses a file with many of them. But a huge file in which every row is faulty would fill the memory before it is refused. If the power goes between one name and the next, two files are from today and two from yesterday. And whoever pays by this result needs a person to look before the payment.'),
  solutionCode: `// ----- collect.mjs -----
// node collect.mjs <inbox> <out>: the statements of all suppliers in one form. 0: all were taken, 1: some were refused, 2: I could not work
import { createHash } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { rowsOf, toLine } from "./csv.mjs";
import { inspect, readStatement } from "./statement.mjs";
import { money } from "./values.mjs";
import { toXlsx } from "./xlsx.mjs";

async function readFixes(path) {                                         // "item|Dekaf" -> Decaf
  const fixes = new Map();
  try { for await (const { line, fields: [field, wrong, right] } of rowsOf(path, { separator: "," })) if (line > 1) fixes.set(\`\${field}|\${wrong}\`, right); }
  catch (error) { if (error.code !== "ENOENT") throw error; }            // no corrections: that is fine
  return fixes;
}
async function collect(inbox, out) {
  const { items, branches, limit, suppliers } = JSON.parse(await readFile(join(inbox, "cards.json"), "utf8"));
  const fixes = await readFixes(join(inbox, "fixes.csv")), used = new Set();
  const correct = (field, text) => { const key = \`\${field}|\${text}\`; if (!fixes.has(key)) return text; used.add(key); return fixes.get(key); };
  const tools = { items, branches, correct };
  const names = (await readdir(inbox, { withFileTypes: true })).filter(one => one.isFile() && one.name !== "fixes.csv" && (one.name.endsWith(".csv") || one.name.endsWith(".tsv"))).map(one => one.name).sort();

  // the first time through: look at each file, and decide
  const files = [], seen = new Map();
  for (const file of names) {
    const path = join(inbox, file), key = file.split("-")[0], card = Object.hasOwn(suppliers, key) ? suppliers[key] : null;
    let found = { rows: 0, taken: 0, rejected: [], sum: 0, control: null, why: "" };
    try {
      if (!card) throw new Error(\`there is no card for "\${key}"\`);
      const hash = createHash("sha256");
      for await (const chunk of createReadStream(path)) hash.update(chunk);
      const print = hash.digest("hex");
      if (seen.has(print)) throw new Error(\`it is the same as \${seen.get(print)}\`);
      found = await inspect(path, card, tools, limit);
      if (!found.why) seen.set(print, file);
    } catch (error) { found.why = error.code === "ERR_ENCODING_INVALID_ENCODED_DATA" ? \`it is not written in \${card.encoding}\` : error.message; }
    files.push({ file, path, card, ...found });
    console.log(found.why ? \`REFUSED  \${file}: \${found.why}\` : \`taken    \${file}: \${found.taken} of \${found.rows} rows, \${money(found.sum)}\`);
  }
  const good = files.filter(one => !one.why);

  // the second time: write the good ones
  await mkdir(out, { recursive: true });
  const parts = ["lines.csv", "rejected.csv", "summary.json", "report.xlsx"], part = name => join(out, \`\${name}.part\`);
  const groups = new Map(), perBranch = Object.fromEntries(branches.map(name => [name, 0]));
  let total = 0, bags = 0;
  async function* lines() {
    yield toLine(["supplier", "day", "item", "branch", "bags", "price", "sum"]);
    for (const { path, card } of good) for await (const row of readStatement(path, card, tools)) for (const one of row.lines ?? []) {
      const key = JSON.stringify([card.name, one.item]), group = groups.get(key) ?? { bags: 0, sum: 0 };
      groups.set(key, { bags: group.bags + one.bags, sum: group.sum + one.sum });
      perBranch[one.branch] += one.sum; total += one.sum; bags += one.bags;
      yield toLine([card.name, one.day, one.item, one.branch, one.bags, money(one.price), money(one.sum)]);
    }
  }
  try {
    await pipeline(lines, createWriteStream(part("lines.csv")));
    await writeFile(part("rejected.csv"), \`\\uFEFF\${toLine(["file", "line", "why", "text"])}\${good.flatMap(one => one.rejected.map(({ line, why, fields }) => toLine([one.file, line, why, fields.join(" | ")], { forExcel: true }))).join("")}\`);
    const rows = [...groups].map(([key, sums]) => [...JSON.parse(key), sums.bags, sums.sum / 100]).sort(([a, b], [c, d]) => a < c ? -1 : a > c ? 1 : b < d ? -1 : 1), last = rows.length + 1;
    const sumOf = (letter, value) => rows.length ? { formula: \`SUM(\${letter}2:\${letter}\${last})\`, value } : 0;
    await writeFile(part("report.xlsx"), toXlsx({ name: "Summary", columns: [{ title: "supplier", type: "text", width: 24 }, { title: "item", type: "text", width: 24 }, { title: "bags", type: "number", width: 10 }, { title: "sum", type: "money", width: 16 }], rows: [...rows, ["Total", "", sumOf("C", bags), sumOf("D", total / 100)]] }));
    await writeFile(part("summary.json"), \`\${JSON.stringify({ files: files.map(({ file, card, why, rows, taken, rejected, sum, control }) => ({ file, supplier: card?.name ?? null, state: why ? "refused" : "taken", why, rows, taken, rejected: rejected.length, sum, control })), total, bags, branches: perBranch, unusedFixes: [...fixes.keys()].filter(key => !used.has(key)) }, null, 2)}\\n\`);
    for (const name of parts) await rename(part(name), join(out, name));      // all four are whole: now they get their names
  } finally { for (const name of parts) await rm(part(name), { force: true }); }
  console.log(\`\${good.length} of \${files.length} files, \${money(total)}\`);
  return good.length === files.length ? 0 : 1;
}

const [inbox, out] = process.argv.slice(2);
if (!out) { console.error("node collect.mjs <inbox> <out>"); process.exit(2); }
try { process.exitCode = await collect(inbox, out); }
catch (error) { console.error(\`I could not work: \${error.message}\`); process.exitCode = 2; }

// ----- statement.mjs -----
// statement.mjs: one file of one supplier. The card says how to read it
import { rowsOf } from "./csv.mjs";
import { money, toDay, toHalalas, toWhole } from "./values.mjs";

function findColumns(header, card) {                                     // name -> place
  const clean = header.map(name => name.trim().toLowerCase()), wanted = { ...card.columns, ...Object.fromEntries((card.wide ?? []).map(name => [name, [name]])), ...(card.check && { [card.check]: [card.check] }) };
  return Object.fromEntries(Object.entries(wanted).map(([field, names]) => {
    const places = clean.flatMap((name, i) => names.some(one => one.toLowerCase() === name) ? [i] : []);
    if (places.length !== 1) throw new Error(places.length === 0 ? \`there is no column for \${field}\` : \`\${places.length} columns could be \${field}\`);
    return [field, places[0]];
  }));
}
// gives { line, fields, lines, sum } for a good row, { line, fields, why, sum } for a faulty one, and { control } for the total
export async function* readStatement(path, card, { items, branches, correct }) {
  let header, at;
  for await (const { line, fields } of rowsOf(path, card)) {
    if (!header) { header = fields; at = findColumns(header, card); continue; }
    if (card.total && fields[0].trim() === card.total) { yield { control: toHalalas(fields[at.sum] ?? "", card.decimal) }; continue; }
    if (fields.length !== header.length) { yield { line, fields, sum: 0, why: \`\${fields.length} fields, and not \${header.length}\` }; continue; }

    const why = [], take = (field, read) => { try { return read(fields[at[field]].trim()); } catch (error) { why.push(\`\${field}: \${error.message}\`); return NaN; } };
    const oneOf = (field, list) => text => { const right = correct(field, text); if (!list.includes(right)) throw new Error(\`I do not know "\${text}"\`); return right; };
    const day = take("day", text => toDay(text, card.dates)), item = take("item", oneOf("item", items)), price = take("price", text => toHalalas(text, card.decimal));
    let parts, sum = 0;
    if (card.wide) {
      parts = card.wide.filter(name => fields[at[name]].trim() !== "").map(name => ({ branch: name, bags: take(name, toWhole) })).filter(one => one.bags !== 0);
      const bags = parts.reduce((all, one) => all + one.bags, 0);
      if (card.check && !parts.some(one => Number.isNaN(one.bags))) take(card.check, text => { if (toWhole(text) !== bags) throw new Error(\`it says \${text}, and I count \${bags}\`); });
    } else {
      const branch = take("branch", oneOf("branch", branches)), bags = take("bags", toWhole);
      sum = take("sum", text => toHalalas(text, card.decimal)) || 0;
      if (Number.isInteger(bags * price) && !why.some(one => one.startsWith("sum")) && bags * price !== sum) why.push(\`sum: \${bags} x \${money(price)} is not \${money(sum)}\`);
      parts = [{ branch, bags }];
    }
    if (why.length > 0) yield { line, fields, sum, why: why.join("; ") };
    else yield { line, fields, sum, lines: parts.map(({ branch, bags }) => ({ day, item, branch, bags, price, sum: bags * price })) };
  }
  if (!header) throw new Error("the file is empty");
}
export async function inspect(path, card, tools, limit) {                // the first time through: may we take this file?
  const found = { rows: 0, taken: 0, rejected: [], sum: 0, control: null };
  let all = 0;
  for await (const one of readStatement(path, card, tools)) {
    if (one.control !== undefined) { found.control = one.control; continue; }
    found.rows += 1; all += one.sum;
    if (one.why) { found.rejected.push(one); continue; }
    found.taken += 1;
    for (const line of one.lines) found.sum += line.sum;
  }
  let why = "";
  if (card.total && found.control === null) why = \`there is no line \${card.total}: it was cut off\`;
  else if (card.total && found.control !== all) why = \`\${card.total} says \${money(found.control)}, and the rows give \${money(all)}\`;
  else if (found.rejected.length > found.rows * limit) why = \`\${found.rejected.length} of \${found.rows} rows are faulty. The first is line \${found.rejected[0].line}: \${found.rejected[0].why}\`;
  return { ...found, why };
}

// ----- csv.mjs -----
// csv.mjs: a CSV of any size, row by row, and the way back
import { createReadStream } from "node:fs";

export async function* rowsOf(path, { separator, encoding = "utf-8" }) {  // gives { line, fields }: the line where the row begins
  const decoder = new TextDecoder(encoding, { fatal: true });
  let row = [], field = "", quoted = false, mark = false, line = 1, start = 1, first = true;
  function* walk(text) {
    for (let i = 0; i < text.length; i += 1) {
      const c = text[i];
      if (c === "\\n") line += 1;
      if (mark) { mark = false; if (c === '"') { field += '"'; continue; } quoted = false; }
      if (quoted) { if (c === '"') mark = true; else field += c; }
      else if (c === '"' && field === "") quoted = true;
      else if (c === separator) { row.push(field); field = ""; }
      else if (c === "\\n") { yield* end(); start = line; }
      else if (c !== "\\r") field += c;
    }
  }
  function* end() {
    row.push(field);
    const message = first && row[0].startsWith("sep=");                 // a word to Excel, and no row
    if (!message && row.some(one => one.trim() !== "")) yield { line: start, fields: row };
    first = false; row = []; field = "";
  }
  for await (const chunk of createReadStream(path)) yield* walk(decoder.decode(chunk, { stream: true }));
  yield* walk(decoder.decode());
  if (quoted && !mark) throw new Error("it ends inside quotes: it was cut off");
  if (field !== "" || row.length > 0) yield* end();
}
export function toLine(values, { forExcel = false } = {}) {
  return \`\${values.map(value => {
    let text = String(value ?? "");
    if (forExcel && typeof value === "string") text = text.replace(/(^|[;\\t\\r\\n])(?="*[=+@\\t\\r-])/g, "$1'");      // no formulas of others. In some countries Excel cuts at a ; too, and drops a " behind it
    return [",", '"', "\\n", "\\r"].some(c => text.includes(c)) ? \`"\${text.replaceAll('"', '""')}"\` : text;
  }).join(",")}\\r\\n\`;
}

// ----- values.mjs -----
// values.mjs: from a text to a value. They are told, and do not guess. What they do not understand is an error
const digits = text => [...text].map(c => { const n = c.codePointAt(0) - 0x0660; return n >= 0 && n <= 9 ? String(n) : c === "\\u066B" ? "." : c === "\\u066C" ? "," : c; }).join("").replaceAll("\\u00A0", " ").trim();
const onlyDigits = text => text !== "" && [...text].every(c => c >= "0" && c <= "9");

function signed(text) {                                                  // (5), -5 and 5- are all minus five
  if (text.startsWith("(") && text.endsWith(")")) return [-1, text.slice(1, -1).trim()];
  if (text.startsWith("-")) return [-1, text.slice(1).trim()];
  if (text.endsWith("-")) return [-1, text.slice(0, -1).trim()];
  return [1, text];
}
export function toWhole(text) {
  const [sign, rest] = signed(digits(text));
  if (!onlyDigits(rest)) throw new Error(\`"\${text}" is no whole number\`);
  return sign * Number(rest) + 0;                                        // + 0: there is no -0
}
export function toHalalas(text, decimal) {
  const [sign, rest] = signed(digits(text)), thousands = decimal === "." ? "," : ".";
  const [whole, part = "0", ...more] = rest.split(decimal), groups = whole.split(thousands);
  const wrong = more.length > 0 || !groups.every(onlyDigits) || !onlyDigits(part) || part.length > 2 || (groups.length > 1 && (groups[0].length > 3 || groups.slice(1).some(group => group.length !== 3)));
  if (wrong) throw new Error(\`"\${text}" is no amount\`);
  return sign * (Number(groups.join("")) * 100 + Number(part.padEnd(2, "0"))) + 0;
}
export function toDay(text, order) {
  const values = digits(text).replaceAll("/", "-").replaceAll(".", "-").split("-"), [y, m, d] = ["y", "m", "d"].map(letter => values[order.indexOf(letter)] ?? "");
  const day = \`\${y}-\${m.padStart(2, "0")}-\${d.padStart(2, "0")}\`, date = new Date(\`\${day}T00:00:00Z\`);
  if (values.length !== 3 || y.length !== 4 || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== day) throw new Error(\`there is no day "\${text}"\`);
  return day;
}
export const money = halalas => \`\${halalas < 0 ? "-" : ""}\${Math.floor(Math.abs(halalas) / 100)}.\${String(Math.abs(halalas) % 100).padStart(2, "0")}\`;

// ----- xlsx.mjs -----
// xlsx.mjs: a small report for Excel: a zip with a few XML files, and no library
import { crc32, deflateRawSync } from "node:zlib";

const esc = text => [...String(text)].filter(c => c >= " ").join("").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const STYLES = { text: 0, number: 0, head: 1, money: 2 };

function zip(files) {
  const parts = [], list = [];
  let at = 0;
  for (const [name, text] of Object.entries(files)) {
    const raw = Buffer.from(text), packed = deflateRawSync(raw), title = Buffer.from(name), head = Buffer.alloc(26), tail = Buffer.alloc(14);
    head.writeUInt16LE(20, 0); head.writeUInt16LE(0x0800, 2); head.writeUInt16LE(8, 4); head.writeUInt16LE(0x21, 8);
    head.writeUInt32LE(crc32(raw), 10); head.writeUInt32LE(packed.length, 14); head.writeUInt32LE(raw.length, 18); head.writeUInt16LE(title.length, 22);
    tail.writeUInt32LE(at, 10);
    parts.push(Buffer.from("PK\\x03\\x04"), head, title, packed);
    list.push(Buffer.from("PK\\x01\\x02"), Buffer.from([20, 0]), head, tail, title);
    at += 30 + title.length + packed.length;
  }
  const count = Object.keys(files).length, index = Buffer.concat(list), last = Buffer.alloc(18);
  last.writeUInt16LE(count, 4); last.writeUInt16LE(count, 6); last.writeUInt32LE(index.length, 8); last.writeUInt32LE(at, 12);
  return Buffer.concat([...parts, index, Buffer.from("PK\\x05\\x06"), last]);
}
function cell(value, type, ref) {
  const open = \`<c r="\${ref}" s="\${STYLES[type]}"\`;
  if (value === "") return "";
  if (typeof value === "object") return \`\${open}><f>\${esc(value.formula)}</f><v>\${value.value}</v></c>\`;
  if (typeof value === "number") return \`\${open}><v>\${value}</v></c>\`;
  return \`\${open} t="inlineStr"><is><t xml:space="preserve">\${esc(value)}</t></is></c>\`;
}
export function toXlsx({ name, columns, rows }) {                        // columns: [{ title, type, width }], at most 26 of them
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\\n', O = "http://schemas.openxmlformats.org", M = \`xmlns="\${O}/spreadsheetml/2006/main"\`, R = \`\${O}/officeDocument/2006/relationships\`, P = \`\${O}/package/2006\`, T = "application/vnd.openxmlformats-officedocument.spreadsheetml";
  const line = (values, r, head) => \`<row r="\${r}">\${values.map((value, i) => cell(value, head ? "head" : columns[i].type, String.fromCharCode(65 + i) + r)).join("")}</row>\`;
  return zip({
    "[Content_Types].xml": \`\${X}<Types xmlns="\${P}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="\${T}.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="\${T}.styles+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="\${T}.worksheet+xml"/></Types>\`,
    "_rels/.rels": \`\${X}<Relationships xmlns="\${P}/relationships"><Relationship Id="rId1" Type="\${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>\`,
    "xl/_rels/workbook.xml.rels": \`\${X}<Relationships xmlns="\${P}/relationships"><Relationship Id="rId1" Type="\${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="\${R}/styles" Target="styles.xml"/></Relationships>\`,
    "xl/workbook.xml": \`\${X}<workbook \${M} xmlns:r="\${R}"><sheets><sheet name="\${esc(name)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>\`,
    "xl/styles.xml": \`\${X}<styleSheet \${M}><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf/><xf fontId="1" applyFont="1"/><xf numFmtId="4" applyNumberFormat="1"/></cellXfs></styleSheet>\`,
    "xl/worksheets/sheet1.xml": \`\${X}<worksheet \${M}><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>\${columns.map((one, i) => \`<col min="\${i + 1}" max="\${i + 1}" width="\${one.width}" customWidth="1"/>\`).join("")}</cols><sheetData>\${line(columns.map(one => one.title), 1, true)}\${rows.map((row, i) => line(row, i + 2)).join("")}</sheetData></worksheet>\`,
  });
}`,
  pitfalls: [
    B('‏`if (file.startsWith("nour"))` داخل الكود. الشهر القادم مورّد رابع، وأنت في إجازة.', 'An `if (file.startsWith("nour"))` in the code. Next month there is a fourth supplier, and you are on holiday.'),
    B('تحويل الخانة الفارغة بـ`Number("")`. تصير صفراً، ويصير الصنف مجاناً، ولا خطأ يظهر.', 'Converting an empty field with `Number("")`. It becomes a zero, the goods become free, and no error shows up.'),
    B('صف المجموع يدخل مع البيانات، فيتضاعف كل شيء. والرقم يبدو معقولاً لمن لا يقارن.', 'The row with the total goes in with the data, and everything doubles. And the number looks fine to whoever does not compare.'),
    B('عدّ الصفوف بدل الأسطر في `rejected.csv`. يفتح المورّد السطر 12، فيجد صفاً سليماً.', 'Counting rows and not lines in `rejected.csv`. The supplier opens line 12, and finds a sound row there.'),
    B('مبالغ بالريال والكسور: ‏`0.1 + 0.2`. المجموع يختلف بهللة، ويُرفض ملف سليم.', 'Amounts in riyals with decimals: `0.1 + 0.2`. The sum is off by a little, and a sound file is refused.'),
    B('‏`new TextDecoder(encoding)` بلا `fatal`. يمر الملف بالترميز الخطأ، وفي الأسماء علامات �.', 'A `new TextDecoder(encoding)` without `fatal`. A file in the wrong encoding gets through, with � in its names.')
  ],
  test: [
    T(B('ماذا يُطبع؟\n\n```js\nconst line = \'"Cups, large",3\';\nconsole.log(line.split(",")[1]);\n```', 'What is printed?\n\n```js\nconst line = \'"Cups, large",3\';\nconsole.log(line.split(",")[1]);\n```'), [' large"', 'large"'], B('القطع داخل الاقتباس يعطي نصف الاسم، والعدد صار في العمود الثالث.', 'The cut inside the quotes gives half of the name, and the number has moved to the third column.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst quoted = \'say ""hi""\';\nconsole.log(quoted.replaceAll(\'""\', \'"\'));\n```', 'What is printed?\n\n```js\nconst quoted = \'say ""hi""\';\nconsole.log(quoted.replaceAll(\'""\', \'"\'));\n```'), ['say "hi"'], B('داخل الحقل المقتبس، كل علامتين تعنيان علامة واحدة.', 'Inside a quoted field, each pair of marks stands for a single mark.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "\\uFEFFdate";\nconsole.log(text === "date", text.length);\n```', 'What is printed?\n\n```js\nconst text = "\\uFEFFdate";\nconsole.log(text === "date", text.length);\n```'), ['false 5'], B('علامة BOM لا تُرى، لكنها تجعل اسم أول عمود غير موجود.', 'The BOM cannot be seen, but because of it the name of the first column is not found.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "1.840,00";\nconsole.log(Number(text.replaceAll(".", "").replace(",", ".")));\n```', 'What is printed?\n\n```js\nconst text = "1.840,00";\nconsole.log(Number(text.replaceAll(".", "").replace(",", ".")));\n```'), ['1840'], B('النقطة هنا للآلاف والفاصلة للكسور. والبطاقة هي التي تقول ذلك.', 'Here the dot is for thousands and the comma for decimals. It is the card that tells us so.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconsole.log(parseInt("12 x 250 g"));\n```', 'What is printed?\n\n```js\nconsole.log(parseInt("12 x 250 g"));\n```'), ['12'], B('‏`parseInt` تأخذ ما تفهمه وتسكت عن الباقي. ولذلك لا نستعملها للفحص.', '`parseInt` takes what it understands and is silent about the rest. So we do not use it for checking.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst day = new Date("2027-02-31T00:00:00Z");\nconsole.log(day.toISOString().slice(0, 10) === "2027-02-31");\n```', 'What is printed?\n\n```js\nconst day = new Date("2027-02-31T00:00:00Z");\nconsole.log(day.toISOString().slice(0, 10) === "2027-02-31");\n```'), ['false'], B('‏V8 يقبل 31 فبراير ويجعله 3 مارس. فاذهب وعُد، ثم قارن.', 'V8 takes 31 February and makes it 3 March. So go there and back, and then compare.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst row = { item: "Decaf", Olaya: 3, Malqa: 0, Airport: 5 };\nconst lines = ["Olaya", "Malqa", "Airport"].filter(name => row[name] !== 0);\nconsole.log(lines.length);\n```', 'What is printed?\n\n```js\nconst row = { item: "Decaf", Olaya: 3, Malqa: 0, Airport: 5 };\nconst lines = ["Olaya", "Malqa", "Airport"].filter(name => row[name] !== 0);\nconsole.log(lines.length);\n```'), ['2'], B('صف عريض واحد صار سطرين. والصفر لا يعطي سطراً.', 'One wide row became two lines. A zero does not give a line.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nfunction* rows() { yield "a"; yield "b"; }\nconst all = rows();\nall.next();\nconsole.log(all.next().value);\n```', 'What is printed?\n\n```js\nfunction* rows() { yield "a"; yield "b"; }\nconst all = rows();\nall.next();\nconsole.log(all.next().value);\n```'), ['b'], B('المولّد يكمل من حيث وقف، ولا يبدأ من جديد.', 'A generator goes on from where it stopped, and does not start again.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst bytes = new TextEncoder().encode("بن");\nconsole.log(new TextDecoder().decode(bytes.slice(0, 3)).includes("\\uFFFD"));\n```', 'What is printed?\n\n```js\nconst bytes = new TextEncoder().encode("بن");\nconsole.log(new TextDecoder().decode(bytes.slice(0, 3)).includes("\\uFFFD"));\n```'), ['true'], B('الحرف العربي بايتان، والقطع بعد الثالث يكسر الحرف الثاني.', 'An Arabic letter is two bytes, and a cut after the third breaks the second letter.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst serial = 25569 + 10;\nconsole.log(new Date((serial - 25569) * 86_400_000).toISOString().slice(0, 10));\n```', 'What is printed?\n\n```js\nconst serial = 25569 + 10;\nconsole.log(new Date((serial - 25569) * 86_400_000).toISOString().slice(0, 10));\n```'), ['1970-01-11'], B('‏25569 هو أول أيام 1970 عند Excel، وبعده عشرة أيام.', 'For Excel, 25569 is the first day of 1970, and this is ten days later.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst text = "=1+1";\nconsole.log(["=", "+", "-", "@"].includes(text[0]) ? `\'${text}` : text);\n```', 'What is printed?\n\n```js\nconst text = "=1+1";\nconsole.log(["=", "+", "-", "@"].includes(text[0]) ? `\'${text}` : text);\n```'), ['\'=1+1'], B('علامة واحدة في أوله، فيبقى نصاً في برنامج الجداول.', 'One mark at its front, and it stays a text in a spreadsheet program.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst key = "constructor", cards = { nour: {} };\nconsole.log(key in cards, Object.hasOwn(cards, key));\n```', 'What is printed?\n\n```js\nconst key = "constructor", cards = { nour: {} };\nconsole.log(key in cards, Object.hasOwn(cards, key));\n```'), ['true false'], B('اسم الملف يأتي من غيرك. اسأل بـ`hasOwn` عن بطاقاتك أنت فقط.', 'The name of a file comes from others. Ask with `hasOwn`, and only for your own cards.'), {}),
    T(B('أكمل: قارئ صارم يرمي خطأ مع الترميز الخطأ: ‏`new TextDecoder("utf-8", { ____: true })`', 'Complete a strict reader, which throws with a wrong encoding: `new TextDecoder("utf-8", { ____: true })`'), ['fatal'], B('بدونها توضع � مكان كل حرف ضائع، ويكمل البرنامج راضياً.', 'Without it a � takes the place of each lost letter, and the program goes on happily.'), {}),
    T(B('أي كلمة داخل `function*` تعطي قيمة واحدة وتقف؟', 'Which word inside a `function*` gives one value and then stops there?'), ['yield'], B('ويكمل الكود الذي بعدها حين يُطلب التالي، لا قبل ذلك.', 'And the code after it goes on when the next value is asked for.'), {}),
    T(B('بأي عنصر من أسطر CSS تمنع صف الجدول من أن ينقسم بين صفحتين؟ أكمل: ‏`tr { break-inside: ____; }`', 'Complete the CSS that keeps a row of a table from being split between two pages: `tr { break-inside: ____; }`'), ['avoid', 'avoid-page'], B('ومعها `thead` تتكرر وحدها في أول كل صفحة مطبوعة.', 'And the `thead` comes again by itself at the top of each printed page.'), {}),
    T(B('ما امتداد الملفات التي داخل علبة `xlsx`، والتي فيها الخلايا؟', 'Which ending do the files inside the `xlsx` box have, those with the cells in them?'), ['xml', '.xml'], B('غيّر الاسم إلى `.zip` وافتحه، وسترى `sheet1.xml` بعينك.', 'Change the name to `.zip` and open it, and you will see `sheet1.xml` yourself.'), {}),
    Q(B('ملف CSV يفتح سليماً في Excel، وبرنامجك يقرأ الأسماء العربية رموزاً. ما أول شيء تفحصه؟', 'A CSV looks right in Excel, and your program reads the Arabic names as strange signs. What do you check first?'), [
      B('ترميز الملف', 'the encoding of the file'),
      B('إصدار Node عندك', 'your version of Node'),
      B('عدد أعمدة الجدول', 'how many columns the table has'),
      B('حجم الملف على القرص', 'the size of the file on the disk')
    ], B('الأنظمة القديمة تحفظ بـwindows-1256، وExcel على جهاز عربي يتوقعه.', 'Old systems save in windows-1256, and an Excel on an Arabic computer expects just that.')),
    Q(B('لماذا نبحث عن العمود باسمه، لا برقمه؟', 'Why do we look for a column by its name, and not by its number?'), [
      B('قد يضيف المورّد عموداً في الوسط', 'the supplier may add one in the middle'),
      B('الاسم أقصر في الكود', 'a name is shorter in the code'),
      B('الأرقام لا تعمل بعد العمود 26', 'numbers do not work after column 26'),
      B('لأن الأسماء لا تتغيّر أبداً', 'because names never change at all')
    ], B('وإن تغيّر الاسم نفسه، وقف البرنامج وقال ذلك. أما الرقم فيقرأ العمود الخطأ وهو ساكت.', 'And if the name itself changes, the program stops and says so. A number reads the wrong column in silence.')),
    Q(B('ملف فيه 412 صفاً سليماً، وآخره `2026-12-31,House blend,Mal`. ماذا تفعل؟', 'A file has 412 sound rows, and ends with `2026-12-31,House blend,Mal`. What do you do?'), [
      B('ترفضه كله وتطلبه من جديد', 'refuse all of it, and ask for it again'),
      B('تأخذ 412 وتترك الأخير', 'take the 412, and leave the last one'),
      B('تكمل الكلمة إلى Malqa', 'complete the word to Malqa'),
      B('تأخذه وتكتب ملاحظة في السجل', 'take it, and write a note into the log')
    ], B('لا أحد يعرف كم صفاً كان بعده. قد يكون واحداً، وقد يكون ألفاً.', 'Nobody knows how many rows came after it. It may be one, and it may be a thousand.')),
    Q(B('الخانة فيها `1.234` والبطاقة تقول إن الكسور بنقطة. ماذا يفعل برنامجنا؟', 'A field has `1.234`, and the card says that decimals have a dot. What does our program do?'), [
      B('يرفض الصف، فلا مبلغ بثلاث منازل', 'rejects the row: no amount has three decimals'),
      B('يقرؤها ألفاً ومئتين وأربعة وثلاثين', 'reads it as one thousand two hundred and thirty-four'),
      B('يقرّبها إلى 1.23 ويكمل', 'rounds it to 1.23 and goes on'),
      B('يقرؤها صفراً ويكتب تحذيراً', 'reads it as zero, with a warning')
    ], B('على الأغلب كُتبت النقطة للآلاف هذه المرة. والفرق بين القراءتين ألف ضعف.', 'Most likely the dot stood for thousands this time. And the two readings are a thousand times apart.')),
    Q(B('كل التواريخ في الكشف `03/04/2027` وما يشبهها. من يقرر أيها اليوم؟', 'All dates in a statement are like `03/04/2027`. Who decides which part is the day?'), [
      B('البطاقة، بعد السؤال', 'the card, after we asked'),
      B('‏`new Date()` وحدها', 'a `new Date()` by itself'),
      B('لغة جهازك وإعداداته', 'the language of your computer'),
      B('أول صف في الملف', 'the first row of the file')
    ], B('‏`new Date()` تختار الطريقة الأمريكية بلا أن تسأل أحداً، ولا ترمي خطأ.', 'A `new Date()` takes the American way without asking anybody, and throws no error.')),
    Q(B('لمن نكتب BOM في أول الملف؟', 'For whom do we write a BOM at the start of a file?'), [
      B('لمن يفتحه في Excel', 'for whoever opens it in Excel'),
      B('للبرامج التي تقرؤه', 'for the programs that read it'),
      B('لقاعدة البيانات', 'for the database'),
      B('للمتصفح عند التنزيل', 'for the browser at the download')
    ], B('بدونه يقرأ Excel العربية بترميز آخر. أما البرامج فقد تراه جزءاً من اسم العمود الأول.', 'Without it Excel reads Arabic in another encoding. But a program may see it as part of the first column\'s name.')),
    Q(B('لماذا يذكر `rejected.csv` **كل** أخطاء الصف، لا أولها؟', 'Why does `rejected.csv` name **all** the faults of a row, and not the first?'), [
      B('كي يُصلح الصف في مرة واحدة', 'so that the row is repaired in one go'),
      B('كي يكبر الملف ويُلاحظ', 'so that the file is large and gets noticed'),
      B('لأن الخطأ الأول غالباً خاطئ', 'because the first fault is often the wrong one'),
      B('لأن Excel يحتاج إليها كلها', 'because Excel needs all of them')
    ], B('المورّد يرد مرة في الشهر. أربعة أخطاء بأربع رسائل تعني أربعة أشهر.', 'The supplier answers once a month. Four faults in four messages mean four months.')),
    Q(B('برنامج يقرأ ملفاً كبيراً بـ`for await` ثم يضع كل صف في قائمة. كيف الذاكرة؟', 'A program reads a large file with `for await`, and puts each row into a list. How is its memory?'), [
      B('تنمو مع حجم الملف', 'it grows with the size of the file'),
      B('صغيرة، فالقراءة قطعة بعد قطعة', 'small, for it reads one chunk after another'),
      B('صغيرة حتى مليون صف', 'small, up to a million rows'),
      B('ثابتة عند 64 كيلوبايت', 'it stays at 64 kilobytes')
    ], B('القراءة بالقطع توفّر فقط ما لا تحتفظ به. والقائمة تحتفظ بكل شيء.', 'Reading in chunks saves only what you do not keep. And the list keeps everything.')),
    Q(B('لماذا تنظر علامة الاقتباس إلى ما **قبلها**، لا إلى الحرف التالي؟', 'Why does the reader remember the mark **before**, and not look at the next letter?'), [
      B('قد يكون التالي في قطعة لم تصل', 'the next may be in a chunk that is not here yet'),
      B('النظر إلى الأمام أبطأ بكثير', 'looking ahead is a lot slower'),
      B('لأن العربية تُكتب من اليمين', 'because Arabic is written from the right'),
      B('لأن `text[i + 1]` ترمي خطأ في الآخر', 'because `text[i + 1]` throws an error at the end')
    ], B('يحدث هذا مرة في كل آلاف المرات، في ملف كبير، عند الزبون، لا عندك.', 'It happens once in some thousand times, in a large file, at the customer\'s, and not at yours.')),
    Q(B('لماذا يقرأ الحل كل ملف مرتين؟', 'Why does the solution read each file twice?'), [
      B('لا نحكم عليه إلا في آخره', 'we can judge it only at its end'),
      B('المرة الثانية أسرع دائماً', 'the second time is always faster'),
      B('كي يتأكد أن القرص سليم', 'to make sure that the disk is sound'),
      B('لأن المولّد يعمل مرتين على الأقل', 'because a generator has to run twice')
    ], B('سطر المجموع هو الأخير. ولو كتبنا أثناء القراءة، لكتبنا ملفاً سنرفضه.', 'The line with the total is the last. If we wrote while reading, we would write a file that we are going to refuse.')),
    Q(B('ماذا تضيف `pipeline` إلى وصل القارئ بالكاتب؟', 'What does `pipeline` add when you connect a reader to a writer?'), [
      B('الانتظار، والإغلاق عند الخطأ', 'waiting, and closing after an error'),
      B('ضغط الملف أثناء الكتابة', 'compressing the file while it is written'),
      B('قراءة عدة ملفات كبيرة في الوقت نفسه', 'reading several large files at the same time'),
      B('تصحيح الصفوف الخاطئة', 'putting faulty rows right')
    ], B('الكاتب البطيء يوقف القارئ، والخطأ في أي حلقة يصل إليك.', 'A slow writer stops the reader, and an error in any part of the chain reaches you.')),
    Q(B('رمز الصنف `007` ظهر في Excel `7`. أين الخطأ؟', 'The code `007` shows as `7` in Excel. Where is the mistake?'), [
      B('كُتب كعدد، وهو نص', 'a text was written as a number'),
      B('عرض العمود صغير', 'the column is too narrow'),
      B('الملف ينقصه BOM', 'the file has no BOM'),
      B('الصنف غير موجود في القائمة', 'the item is not in the list of items')
    ], B('كل ما لا تجمعه نص: رموز، وهواتف، وأرقام حسابات.', 'Whatever you never add up is a text: codes, phones and account numbers.')),
    Q(B('لماذا نكتب ناتج `SUM` بجانب الصيغة في `report.xlsx`؟', 'Why do we write the result of the `SUM` next to the formula in `report.xlsx`?'), [
      B('برامج كثيرة تقرؤه ولا تحسب', 'many programs only read the result'),
      B('‏Excel لا يستطيع حسابها', 'Excel cannot work it out'),
      B('كي لا يغيّرها أحد', 'so that nobody changes it'),
      B('لأن الصيغة وحدها تفسد الملف كله', 'because a formula alone spoils the whole file')
    ], B('معاينة البريد والهاتف والمكتبات ترى الظل فقط. فإن غاب رأت خانة فارغة أو صفراً.', 'The preview in the mail, the phone and libraries see only the shadow. Without it they see an empty cell, or a zero.')),
    Q(B('صنف اسمه `Cups & lids`. فتح Excel الملف وقال إنه يحتاج إلى إصلاح. لماذا؟', 'An item is called `Cups & lids`. Excel opens the file and says that it needs a repair. Why?'), [
      B('‏`&` كُتبت كما هي داخل XML', 'the `&` was written into the XML as it is'),
      B('الاسم فيه مسافتان', 'the name has two spaces'),
      B('الاسم أطول من عرض العمود', 'the name is longer than the column is wide'),
      B('‏Excel يمنع هذه العلامة في الأسماء', 'Excel does not allow this sign in a name')
    ], B('في XML تُكتب `&amp;`. ومثلها علامة أصغر من.', 'In XML it is written `&amp;`. The same goes for the sign for less than.')),
    Q(B('ملف Excel من هدى فيه رسم بياني. قرأته مكتبة وحفظته. ماذا تفحص؟', 'An Excel file from Huda has a chart. A library read it and saved it. What do you check?'), [
      B('هل بقي الرسم والألوان', 'whether the chart is still there'),
      B('هل صار الملف أصغر قليلاً فقط', 'whether the file got only a little smaller'),
      B('هل تغيّر اسم الملف', 'whether the name of the file changed'),
      B('لا شيء، فالمكتبة تحفظ كل ما قرأت', 'nothing, for a library saves all that it read')
    ], B('في تجربة هذا الأسبوع ضاع الرسم والخط العريض وعرض الأعمدة، بلا أي رسالة.', 'In this week\'s trial the chart, the bold letters and the widths were lost, without a word.')),
    Q(B('كشف يأتي PDF، والمورّد يستطيع أن يرسله CSV. ماذا تختار؟', 'A statement comes as a PDF, and the supplier could send a CSV. Which do you choose?'), [
      B('تطلب CSV', 'ask for the CSV'),
      B('تكتب قارئاً للـPDF', 'write a reader for the PDF'),
      B('تنسخ الأرقام بيدك', 'copy the numbers by hand'),
      B('تحوّل PDF إلى صورة ثم تقرؤها', 'turn the PDF into a picture, and read that')
    ], B('رسالة واحدة توفّر أسبوعاً. وقارئ PDF يحتاج إلى إصلاح كلما تغيّر التصميم.', 'One message saves a week. And a PDF reader needs a repair whenever the design changes.')),
    Q(B('قرأت فاتورة من PDF، ومجموع السطور لا يساوي المجموع المكتوب. ماذا تفعل؟', 'You read an invoice from a PDF, and the sum of its lines is not the total on it. What do you do?'), [
      B('تتركها لإنسان ينظر إليها', 'leave it for a person to look at'),
      B('تأخذ المجموع المكتوب', 'take the total that is written there'),
      B('تأخذ مجموع السطور', 'take the sum of the lines'),
      B('تأخذ الرقم الأصغر، فهو أسلم لك', 'take the smaller number, for it is safer')
    ], B('أحد الرقمين قُرئ خطأ، ولا تعرف أيهما. وربما ضاع سطر بين صفحتين.', 'One of the numbers was read wrongly, and you do not know which. Or a line was lost between two pages.')),
    Q(B('لماذا يدخل الصف المرفوض في مقارنة المجموع؟', 'Why does a rejected row count when the total is compared?'), [
      B('السؤال هناك: هل وصل كل شيء؟', 'the question there is: did all of it arrive?'),
      B('لأن الصف المرفوض سيُدفع', 'because a rejected row will be paid too'),
      B('كي يكبر المجموع عندنا', 'so that our sum gets larger'),
      B('لأننا لا نعرف أنه مرفوض بعد', 'because we do not know yet that it is rejected')
    ], B('الوصول شيء، والصحة شيء آخر. نسأل عن الأول بالمجموع، وعن الثاني صفاً صفاً.', 'Arriving is one thing, and being right another. The total answers the first, and each row by itself the second.')),
    Q(B('الملف نفسه وصل باسم `alpha-1.csv` و`alpha-1 (1).csv`. كيف تكشفه؟', 'The same file came as `alpha-1.csv` and `alpha-1 (1).csv`. How do you find out?'), [
      B('ببصمة المحتوى', 'by a fingerprint of the content'),
      B('بالاسم المتشابه', 'by the names, which are alike'),
      B('بتاريخ الملف على القرص', 'by the date of the file on the disk'),
      B('بعدد صفوفه', 'by the number of its rows')
    ], B('كشفان مختلفان قد يتساوى عدد صفوفهما. أما البصمة فلا تتساوى إلا للمحتوى نفسه.', 'Two different statements may have as many rows. But the fingerprint is the same only for the same content.')),
    Q(B('ثلاثون صفاً من مئة خاطئة، والحد 20%. لماذا نرفض الملف كله، لا الثلاثين فقط؟', 'Thirty of a hundred rows are faulty, and the limit is 20%. Why do we refuse the whole file, and not just the thirty?'), [
      B('غالباً تغيّر شكل الملف', 'its form has probably changed'),
      B('لأن البرنامج لا يعدّ فوق 20', 'because the program cannot count above 20'),
      B('كي نعاقب المورّد', 'to punish the supplier for it'),
      B('لأن السبعين الباقية ناقصة', 'because the other seventy have gaps')
    ], B('وحينها قد تكون السبعون «السليمة» خطأ أيضاً، لكن بلا علامة تظهر.', 'And then the seventy “sound” ones may be wrong as well, only without any sign of it.')),
    Q(B('ما فائدة `unusedFixes` في الملخص؟', 'What is the use of `unusedFixes` in the summary?'), [
      B('نعرف أي تصحيح بلا عمل', 'we see which ones have no work'),
      B('نعرف أي مورّد تأخر', 'we see which supplier is late'),
      B('يجعل التشغيل التالي أسرع بكثير', 'it makes the next run a lot faster'),
      B('يصلح الصفوف المرفوضة', 'it repairs the rejected rows')
    ], B('أو أن فيه خطأ كتابة، فلم يعمل قط. والجدول الذي لا ينظفه أحد يكبر إلى أن لا يثق به أحد.', 'Or one has a typing mistake, and never worked. A table that nobody cleans grows until nobody trusts it.')),
    Q(B('البرنامج انتهى برقم 1. ماذا تفعل المهمة الليلية التي شغّلته؟', 'The program ended with a 1. What does the nightly task that started it do?'), [
      B('تأخذها، وتنبّه إنساناً', 'takes it, and tells a person'),
      B('تحذف النتيجة وتعيد التشغيل', 'deletes the result and runs it again'),
      B('لا شيء، فكل شيء سليم', 'nothing, for all is well'),
      B('ترسل التقرير بلا أي ملاحظة', 'sends the report without any remark')
    ], B('الباقي كُتب وهو صحيح، لكن كشفاً ناقص. ورقم 2 وحده يعني: لا نتيجة جديدة.', 'The rest was written and is right, but a statement is missing. Only a 2 means that there is no new result.')),
    O(B('رتّب ما يفعله البرنامج بكشف واحد.', 'Put in order what the program does with one statement.'), [
      B('البطاقة من اسم الملف', 'the card, from the name of the file'),
      B('البصمة: هل رأيناه؟', 'the fingerprint: did we see it before?'),
      B('الأعمدة من صف العناوين', 'the columns, from the header row'),
      B('فحص كل صف', 'checking each row'),
      B('مقارنة المجموع', 'comparing the total'),
      B('القراءة الثانية، والكتابة', 'the second reading, and the writing')
    ], B('لا يُكتب سطر قبل أن نعرف أن الملف كله مقبول.', 'No line is written before we know that the whole file is taken.')),
    O(B('رتّب إضافة مورّد رابع.', 'Put in order how a fourth supplier is added.'), [
      B('طلب كشف حقيقي واحد', 'ask for one real statement'),
      B('النظر فيه بمحرر نصوص', 'look at it in a text editor'),
      B('كتابة بطاقته', 'write its card'),
      B('تشغيل البرنامج وقراءة المرفوض', 'run the program, and read what was rejected'),
      B('إضافة التصحيحات التي وافق عليها إنسان', 'add the corrections that a person agreed to'),
      B('مقارنة المجموع بفاتورته', 'compare the total with their invoice')
    ], B('لا خطوة هنا تفتح الكود. وهذا هو معنى البطاقة.', 'No step here opens the code. That is what the card is for.')),
    O(B('رتّب كتابة النتائج بلا نصف نتيجة.', 'Put in order how the results are written, without a half result.'), [
      B('كتابة `lines.csv.part`', 'write `lines.csv.part`'),
      B('كتابة بقية الملفات بـ`.part`', 'write the other files with `.part`'),
      B('التأكد أنها كلها انتهت', 'see that all of them are finished'),
      B('إعطاء كل ملف اسمه', 'give each file its name'),
      B('رقم الخروج', 'the exit code')
    ], B('إن وقع خطأ قبل الأسماء، بقيت نتيجة الأمس كما هي.', 'If an error comes before the names, the result of yesterday is still as it was.'))
  ]
};
