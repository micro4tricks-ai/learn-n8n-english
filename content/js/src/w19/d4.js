// JavaScript week 19, day 4 — Excel files: what is inside an .xlsx, types and dates, writing a file that needs no repair, formulas and their stored values, and changing a file of somebody else without spoiling it.
// Checked 2027-01-02: the files were written by Node 24 and opened in Excel 16 on Windows 11, and read with openpyxl 3.1.5 and SheetJS 0.20.3. Versions of the packages were looked up the same day.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('Excel: ما داخل الملف', 'Excel: what is inside the file'),
  goal: B('تعرف ما داخل ملف `.xlsx`، وتقرأ التواريخ والصيغ بلا خداع، وتكتب ملفاً مريحاً بلا مكتبة، وتغيّر ملف غيرك دون أن تفسده.',
        'You know what is inside an `.xlsx`, read dates and formulas without being fooled, write a pleasant file without a library, and change a file of somebody else without spoiling it.'),
  learn: [
    L(B('افتح العلبة', 'Open the box'),
      B('غيّر اسم أي ملف `.xlsx` (نسخة منه) إلى `.zip` وافتحه. ليس سحراً: **مجلد مضغوط فيه ملفات XML**، أي نصوص.\n\n```text\nxl/workbook.xml             the names of the sheets\nxl/worksheets/sheet1.xml    the cells of the first sheet\nxl/sharedStrings.xml        all texts, each of them once\nxl/styles.xml               bold, colours, and how a number is shown\nxl/charts/chart1.xml        a chart\n```\n\nوخلية واحدة في `sheet1.xml`:\n\n```xml\n<c r="B4" s="2"><f>SUM(B2:B3)</f><v>15</v></c>\n<c r="A2" t="s"><v>2</v></c>\n```\n\n‏`r` مكانها. ‏`s` رقم شكلها. ‏`t` نوعها. ‏`<f>` الصيغة، و`<v>` القيمة. **والثانية ليست العدد 2:** ‏`t="s"` تعني «النص رقم 2 في `sharedStrings`»، والعد من صفر.\n\n**وثلاثة أشياء يخطئ فيها كل قارئ يُكتب في ساعة:**\n\n1. الخلية الفارغة **غير موجودة**. بعد `A2` تأتي `C2`. من يضيف الخلايا بالترتيب يضع السعر في عمود الكمية.\n2. صفوف فارغة تختفي أيضاً.\n3. أكثر من ورقة، وقد تكون الأولى مخفية. اختر الورقة **باسمها**.\n\nومن يعرف هذا لا يخاف من رسالة مكتبة. أما `.xls` القديم فشيء آخر تماماً، وليس zip.',
        'Change the name of any `.xlsx` (a copy of it) to `.zip` and open it. There is no magic: it is **a packed folder with XML files in it**, and those are texts.\n\n```text\nxl/workbook.xml             the names of the sheets\nxl/worksheets/sheet1.xml    the cells of the first sheet\nxl/sharedStrings.xml        all texts, each of them once\nxl/styles.xml               bold, colours, and how a number is shown\nxl/charts/chart1.xml        a chart\n```\n\nAnd one cell in `sheet1.xml`:\n\n```xml\n<c r="B4" s="2"><f>SUM(B2:B3)</f><v>15</v></c>\n<c r="A2" t="s"><v>2</v></c>\n```\n\nThe `r` is its place. The `s` is the number of its look. The `t` is its type. The `<f>` is the formula, and the `<v>` the value. **And the second one is not the number 2:** a `t="s"` means “text number 2 in `sharedStrings`”, counted from zero.\n\n**And there are three things that each reader gets wrong that was written in an hour:**\n\n1. An empty cell **is not there**. After `A2` comes `C2`. Whoever adds the cells one after another puts the price into the column of the quantity.\n2. Empty rows are left out too.\n3. There may be several sheets, and the first may be hidden. Choose the sheet **by its name**.\n\nWhoever knows this has no fear of the message of a library. The old `.xls` is something quite different, and no zip.'),
      `const columnOf = ref => [...ref].filter(c => c >= "A" && c <= "Z").reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);      // A is 1, Z is 26, AA is 27
const rowOf = ref => Number([...ref].filter(c => c >= "0" && c <= "9").join(""));
const letters = n => (n > 26 ? letters(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + (n - 1) % 26);

const shared = ["item", "price", "House blend", "Decaf", "note", "007"];
const cells = [["A1", "s", "0"], ["B1", "s", "4"], ["C1", "s", "1"], ["A2", "s", "2"], ["C2", "", "92.5"], ["A4", "s", "3"], ["B4", "s", "5"], ["C4", "", "100"]];
const valueOf = (type, text) => type === "s" ? shared[Number(text)] : type === "b" ? text === "1" : type === "e" ? \`error \${text}\` : Number(text);

const table = [];
for (const [ref, type, text] of cells) {
  const r = rowOf(ref) - 1, c = columnOf(ref) - 1;
  while (table.length <= r) table.push([]);                         // rows that were left out
  while (table[r].length < c) table[r].push("");                    // cells that were left out
  table[r][c] = valueOf(type, text);
}
console.log(table);
const careless = cells.filter(([ref]) => rowOf(ref) === 2).map(([, type, text]) => valueOf(type, text));
console.log("one after another:", careless, "<- the price is in the column of the note");
console.log(["A", "Z", "AA", "AZ", "BA", "ZZ"].map(name => \`\${name}=\${columnOf(name)}\`).join(" "), "| and back:", [1, 26, 27, 52, 53, 702].map(letters).join(" "));`,
      B('كان في أول كل ملف من مورّد ورقة مخفية فيها أسعار قديمة. أخذ البرنامج «الورقة الأولى» ستة أشهر.', 'Each file of a supplier began with a hidden sheet with old prices. For six months the program took “the first sheet”.'), { run: 'js' }),
    L(B('التاريخ رقم متنكر', 'A date is a number in disguise'),
      B('قرأت عمود التاريخ فجاءك `46389`. لا خطأ في الملف. Excel يحفظ التاريخ **عدد أيام**، والشكل وحده يجعله «2 يناير». الكسر هو الوقت: ‏`46389.5` ظهر ذلك اليوم.\n\n```js\nconst toSerial = day => Date.parse(`${day}T00:00:00Z`) / 86_400_000 + 25569;\nconst toDay = serial => new Date((Math.floor(serial) - 25569) * 86_400_000).toISOString().slice(0, 10);\n```\n\n‏`25569` عدد الأيام من بداية عد Excel إلى 1970. صحيحة لكل تاريخ منذ مارس 1900 (قبله في Excel خطأ قديم محفوظ: يوم 29 فبراير 1900 لم يوجد قط).\n\n**كلها بـUTC، عمداً.** كتبنا `new Date("2027-01-02")` عبر مكتبة على جهاز بتوقيت الرياض، فصار في الملف `46389.125`: الثالثة صباحاً. وبتوقيت نيويورك صار `46388.792`: **مساء اليوم السابق**. التاريخ نص `"2027-01-02"` إلى آخر لحظة، ثم رقم.\n\n**وبقية الأنواع:**\n\n| ما تراه | ما في الملف |\n|---|---|\n| ‏`92.50` | ‏`92.5`، والصفر من الشكل |\n| ‏`15%` | ‏`0.15` |\n| ‏`TRUE` | ‏`1` ومعها `t="b"` |\n| ‏`#N/A` | نص خطأ ومعه `t="e"` |\n| ‏`007` | نص، **إن** كتبه صاحبه نصاً، وإلا فهو 7 |\n\n‏`#N/A` تدخل بيانات كثير من الناس كاسم صنف. ارفضها كأي قيمة خاطئة.\n\nوكيف تعرف أن 46389 تاريخ لا ثمن؟ من `s`، أي من الشكل. المكتبات تفعل ذلك بخيار. أو اعرف عمودك، وحوّله أنت: هذا أوضح.',
        'You read the column with the date and got `46389`. There is nothing wrong with the file. Excel keeps a date as **a number of days**, and only the look makes it “2 January”. The part behind the dot is the time: `46389.5` is noon of that day.\n\n```js\nconst toSerial = day => Date.parse(`${day}T00:00:00Z`) / 86_400_000 + 25569;\nconst toDay = serial => new Date((Math.floor(serial) - 25569) * 86_400_000).toISOString().slice(0, 10);\n```\n\nThe `25569` is the number of days from where Excel begins to count up to 1970. It is right for each date since March 1900 (before that Excel keeps an old mistake: a 29 February 1900 that never was).\n\n**All of it in UTC, on purpose.** We wrote `new Date("2027-01-02")` through a library, on a computer with the time of Riyadh, and in the file it became `46389.125`: three in the morning. With the time of New York it became `46388.792`: **the evening of the day before**. A date is the text `"2027-01-02"` until the last moment, and then a number.\n\n**And the other types:**\n\n| What you see | What is in the file |\n|---|---|\n| `92.50` | `92.5`, and the zero comes from the look |\n| `15%` | `0.15` |\n| `TRUE` | a `1` with `t="b"` |\n| `#N/A` | the text of an error, with `t="e"` |\n| `007` | a text, **if** its author wrote it as one, and if not, it is 7 |\n\nThe `#N/A` gets into the data of many people as the name of an item. Refuse it like any other wrong value.\n\nAnd how do you know that 46389 is a date and no price? By the `s`, which is the look. Libraries do that with an option. Or you know your column, and turn it yourself: that is clearer.'),
      `const DAY = 86_400_000;
const toSerial = day => Date.parse(\`\${day}T00:00:00Z\`) / DAY + 25569;
const toDay = serial => new Date((Math.floor(serial) - 25569) * DAY).toISOString().slice(0, 10);
const toTime = serial => { const minutes = Math.round((serial % 1) * 24 * 60); return \`\${String(Math.floor(minutes / 60)).padStart(2, "0")}:\${String(minutes % 60).padStart(2, "0")}\`; };

for (const day of ["2027-01-02", "2024-02-29", "1970-01-01", "1900-03-01"]) console.log(day, "->", toSerial(day), "->", toDay(toSerial(day)));
console.log("46389.604166 is", toDay(46389.604166), "at", toTime(46389.604166));

const midnight = Date.parse("2027-01-02T00:00:00Z");                    // what new Date("2027-01-02") is: midnight in UTC
for (const [city, hours] of [["Riyadh", 3], ["New York", -5]]) {         // and the library wrote the time of the clock on the wall
  const inFile = (midnight + hours * 3_600_000) / DAY + 25569;
  console.log(\`written in \${city}: \${inFile.toFixed(3)} -> \${toDay(inFile)} \${toTime(inFile)}\`);
}
const readDay = value => typeof value === "number" && value > 36526 && value < 73051 ? toDay(value) : \`"\${value}" is no date between 2000 and 2100\`;
console.log(readDay(46389), "|", readDay("02/01/2027"), "|", readDay(92.5));`,
      B('كُتبت تواريخ الاستحقاق من خادم في بلد آخر. كل فاتورة صارت قبل موعدها بيوم، ووصل إنذار التأخير إلى من دفع في موعده.', 'The due dates were written by a server in another country. Each invoice fell due a day early, and people who had paid on time got a reminder.'), { run: 'js' }),
    L(B('اكتب ملفاً لا يحتاج إلى إصلاح', 'Write a file that needs no repair'),
      B('هدى تريد ملف Excel كل صباح. CSV يأكل الأصفار. ماذا نستعمل؟ بحثنا عن المكتبات كما تعلمت في الأسبوع 15، في 2 يناير 2027:\n\n| المكتبة | ما وجدناه |\n|---|---|\n| ‏`xlsx` من npm | ‏0.18.5 من مارس 2022. **أصحابها تركوا npm**، وينشرون 0.20.3 من موقعهم |\n| ‏`exceljs` | ‏4.4.0 من أكتوبر 2023. تكتب الأشكال أيضاً |\n| بلا مكتبة | الملف zip من خمسة نصوص. في Node كل ما يلزم |\n\nمن يكتب `npm install xlsx` يأخذ نسخة قديمة، **ولا رسالة تخبره**. الأمر الصحيح في صفحة أصحابها:\n\n```bash\nnpm install --save https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz\n```\n\n**ولتقرير يومي بسيط** كتبنا القالب في آخر هذا الدرس: 60 سطراً بلا أي اعتماد. فتحه Excel بلا أي رسالة، وقرأته مكتبتان أخريان.\n\n**وما الذي يجعل الملف مريحاً؟** قارن ملفين، في أحدهما هذه الخمسة:\n\n1. الهاتف والرمز **نص**. و`=1+1` نص أيضاً: لا حقن هنا.\n2. المبلغ رقم، وشكله `#,##0.00`. لا تكتب `"184.00 SAR"` نصاً، فلن يُجمع.\n3. التاريخ تاريخ، يُرتّب ويُصفّى.\n4. العناوين عريضة، **ومجمّدة**: تبقى ظاهرة حين تنزل.\n5. أعمدة بعرض يكفي. ‏`#####` ليست خطأ، بل عمود ضيق.\n\nولورقة عربية `rightToLeft`: يصير العمود A على اليمين.',
        'Huda wants an Excel file each morning. A CSV eats the zeros. What do we use? We looked at the libraries as you learned in week 15, on 2 January 2027:\n\n| The library | What we found |\n|---|---|\n| `xlsx` from npm | 0.18.5 of March 2022. **Its makers have left npm,** and publish 0.20.3 on their own site |\n| `exceljs` | 4.4.0 of October 2023. It writes the looks too |\n| no library | the file is a zip of five texts. Node has all that is needed |\n\nWhoever types `npm install xlsx` gets an old version, **and no message says so**. The right command is on the page of its makers:\n\n```bash\nnpm install --save https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz\n```\n\n**And for a simple daily report** we wrote the template at the end of this day: 60 lines, and it depends on nothing. Excel opened the file without any message, and two other libraries read it.\n\n**And what makes a file pleasant?** Compare two of them, where one has these five things:\n\n1. A phone and a code are **text**. And `=1+1` is a text too: there is no injection here.\n2. An amount is a number, with the look `#,##0.00`. Do not write `"184.00 SAR"` as a text, for nobody can add that up.\n3. A date is a date: it can be sorted and filtered.\n4. The header is bold, **and frozen**: it stays when you scroll down.\n5. The columns are wide enough. A `#####` is no error, but a narrow column.\n\nAnd for a sheet in Arabic there is `rightToLeft`: then column A is on the right.'),
      `const esc = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const serial = day => Date.parse(\`\${day}T00:00:00Z\`) / 86_400_000 + 25569;
const STYLE = { text: 0, head: 1, money: 2, date: 3 };                  // the places in styles.xml

function cell(value, type, ref) {
  if (value === null || value === "") return "";                        // an empty cell is not there
  if (type === "date") return \`<c r="\${ref}" s="\${STYLE.date}"><v>\${serial(value)}</v></c>\`;
  if (type === "money") {
    if (!Number.isInteger(value)) throw new Error(\`\${ref}: halalas are whole numbers, and not \${value}\`);
    return \`<c r="\${ref}" s="\${STYLE.money}"><v>\${value / 100}</v></c>\`;
  }
  return \`<c r="\${ref}" s="\${STYLE[type]}" t="inlineStr"><is><t xml:space="preserve">\${esc(String(value))}</t></is></c>\`;
}
const row = (values, types, r) => \`<row r="\${r}">\${values.map((value, i) => cell(value, types[i], "ABCDEFGH"[i] + r)).join("")}</row>\`;

console.log(row(["phone", "name", "day", "total"], ["head", "head", "head", "head"], 1));
console.log(row(["0500000000", "=1+1 <Reem & Co>", "2027-01-02", 18400], ["text", "text", "date", "money"], 2));
console.log(row(["", "sum", "", 18400], ["text", "text", "date", "money"], 3));
try { row([92.5], ["money"], 4); } catch (error) { console.log(error.message); }
console.log("letters that XML does not take at all:", ["a\\u0000b", "a\\u0008b", "a\\tb"].map(text => [...text].some(c => c < " " && !"\\t\\n\\r".includes(c))));`,
      B('اسم شركة فيه `&` كُتب كما هو داخل XML. كل صباح رسالة: «وجدنا مشكلة في المحتوى، هل نحاول الإصلاح؟»، وبعد الإصلاح صفوف ناقصة.', 'The name of a company with an `&` was written into the XML as it was. Each morning there was a message: “We found a problem with some content. Shall we try to recover?”, and after that rows were missing.'), { run: 'js' }),
    L(B('الصيغة وظلها', 'A formula and its shadow'),
      B('خلية فيها صيغة تحمل **شيئين**: الصيغة، وآخر ناتج حسبه Excel. المكتبة تقرأ الناتج. **ولا تحسب شيئاً أبداً.**\n\nجربنا: ملف فيه `B4 = SUM(B2:B3)`، والناتج المحفوظ 15. غيّرنا `B2` من 3 إلى 30 بمكتبة وحفظنا. ثم قرأنا الملف:\n\n```text\nthe library says  B4 = 15\nExcel says        B4 = 42        (it worked it out when it opened the file)\n```\n\nالملف نفسه، وجوابان. من يأخذ الأول في برنامج آخر يأخذ مجموع الأمس.\n\n**ثلاث قواعد تكفي:**\n\n1. **تكتب؟** اكتب الصيغة **ومعها** الناتج الذي حسبته أنت: ‏`{ formula: "SUM(D2:D3)", value: 276.5 }`. من يقرأ بلا Excel يجد رقماً. ومن يفتحه في Excel يجد صيغة حية. ومع `fullCalcOnLoad` يحسب Excel كل شيء عند الفتح.\n2. **تقرأ؟** احسب مجموعك بنفسك من الصفوف، وقارنه بالخلية. اختلفا؟ أخبر إنساناً.\n3. **صيغة بلا ناتج** خلية تبدو فارغة في المكتبة: لا خطأ، بل حقل ناقص. ميّزها عن الفارغة حقاً.\n\n**ومجال المجموع يتبع عدد الصفوف.** ‏`SUM(D2:D3)` مكتوبة بيدك تنسى الصف الرابع غداً. ابنها من `rows.length`. وانتبه: المجموع نفسه ليس داخل مجاله.\n\n**ومتى صيغة ومتى رقم؟** إن كانت هدى ستغيّر الأرقام في الملف فصيغة. وإن كان تقريراً للقراءة فالرقم أبسط، ولا يتغيّر وحده.',
        'A cell with a formula carries **two things**: the formula, and the last result that Excel worked out. A library reads the result. **And it never works anything out.**\n\nWe tried it: a file with `B4 = SUM(B2:B3)`, and the stored result is 15. We changed `B2` from 3 to 30 with a library, and saved. And then we read the file:\n\n```text\nthe library says  B4 = 15\nExcel says        B4 = 42        (it worked it out when it opened the file)\n```\n\nOne file, and two answers. A program that takes the first one takes the sum of yesterday.\n\n**Three rules are enough:**\n\n1. **Do you write?** Write the formula **together with** the result that you worked out: `{ formula: "SUM(D2:D3)", value: 276.5 }`. Whoever reads it without Excel finds a number. Whoever opens it in Excel finds a formula that lives. And with `fullCalcOnLoad` Excel works everything out when it opens the file.\n2. **Do you read?** Add up the rows yourself, and compare with the cell. Are they different? Tell a person.\n3. **A formula without a result** looks empty in a library: no error, but a field that is missing. Tell it apart from one that really is empty.\n\n**And the range of the sum follows the number of rows.** A `SUM(D2:D3)` typed by hand forgets the fourth row tomorrow. Build it from `rows.length`. And take care: the sum itself is not within its range.\n\n**And when a formula, and when a number?** If Huda will change numbers in the file, a formula. If it is a report to be read, the number is simpler, and does not change by itself.'),
      `const sheet = new Map([["B2", { value: 3 }], ["B3", { value: 12 }], ["B4", { formula: "SUM(B2:B3)", value: 15 }], ["B5", { formula: "B4*0.15" }]]);      // as a library shows it
const read = ref => sheet.get(ref)?.value;
const state = ref => { const cell = sheet.get(ref); return !cell ? "empty" : cell.value !== undefined ? "a value" : \`a formula that nobody has worked out: \${cell.formula}\`; };

sheet.get("B2").value = 30;                                             // a program changes one number
const mine = ["B2", "B3"].reduce((sum, ref) => sum + read(ref), 0);
console.log(\`the cell says \${read("B4")}, and the rows say \${mine}:\`, read("B4") === mine ? "fine" : "the file was changed after Excel last worked it out");
for (const ref of ["B4", "B5", "B6"]) console.log(ref, "->", state(ref));

const report = totals => {                                              // halalas
  const first = 2, last = first + totals.length - 1;
  return { formula: totals.length ? \`SUM(D\${first}:D\${last})\` : "0", value: totals.reduce((sum, one) => sum + one, 0) / 100, at: \`D\${last + 1}\` };
};
console.log(report([18400, 9250]), report([18400, 9250, 15000]), report([]));`,
      B('أخذ برنامج الرواتب خانة «المجموع» من ملف عدّله برنامج آخر. دُفعت رواتب الشهر الماضي لثلاثة أيام، إلى أن فتح أحدهم الملف في Excel وحفظه.', 'The payroll program took the cell “Total” from a file that another program had changed. For three days it paid the salaries of last month, until somebody opened the file in Excel and saved it.'), { run: 'js' }),
    L(B('ملف ليس لك', 'A file that is not yours'),
      B('«خذ ملف الأسعار وضع فيه الأرقام الجديدة». ملف فيه رسم بياني، وألوان، وقوائم اختيار، عمل عليه سامي أسبوعاً. ماذا تفعل المكتبة به؟ جربنا: ملف صنعه Excel، قرأته SheetJS 0.20.3 وكتبته، ولم نغيّر إلا خلية:\n\n| | قبل | بعد |\n|---|---|---|\n| رسم بياني | 1 | **0** |\n| خط العناوين عريض | نعم | لا |\n| لون الخلايا وعرض الأعمدة | موجود | اختفى |\n| قائمة الاختيار | `yes,no` | اختفت |\n| الأرقام | سليمة | سليمة |\n\n**لا خطأ، ولا تحذير.** المكتبة قرأت ما تعرفه، وكتبت ما قرأت. والباقي ضاع. غيرها يحفظ أكثر، ولا تعرف ماذا حتى تجرب.\n\n**أربعة طرق، بالترتيب:**\n\n1. **لا تكتب في ملفه.** أعطه ملف بيانات، واجعل ملفه يقرأ منه. الأفضل إن قبل.\n2. **رقّع ولا تعد الكتابة:** افتح الـzip، وغيّر `<v>` واحدة في `sheet1.xml`، وأعد الباقي كما هو بايتاً بايتاً. جربناها على الملف نفسه: الرسم والألوان والقائمة كلها بقيت، والمجموع صار 42. القالب الثاني يفعل هذا.\n3. مكتبة، على ملف بلا أشكال.\n4. ‏Excel نفسه عبر برنامج. يعمل، ويحتاج إلى Excel على ذلك الجهاز.\n\n**وفي كل الطرق: اسم جديد.** ‏`prices.xlsx` لا يُلمس، والناتج `prices 2027-01-02.xlsx`.\n\n**وقبل أن تقول «تم»:** كم سطراً غيّرت؟ وأي تصحيح لم يجد مكانه؟ **وهل تغيّر الصف الأخير؟** الحلقة التي تقف قبله بواحد أشهر خطأ في هذا الباب.',
        '“Take the file with the prices and put the new numbers in.” It has a chart, colours and lists to choose from, and Sami worked on it for a week. What does a library do with it? We tried: a file made by Excel was read and written by SheetJS 0.20.3, and we changed only one cell:\n\n| | Before | After |\n|---|---|---|\n| a chart | 1 | **0** |\n| the header is bold | yes | no |\n| colour of cells, width of columns | there | gone |\n| the list to choose from | `yes,no` | gone |\n| the numbers | fine | fine |\n\n**No error, and no warning.** The library read what it knows, and wrote what it read. The rest is lost. Others keep more, and you do not know what until you try.\n\n**Four ways, in this order:**\n\n1. **Do not write into that file.** Hand over a file with data, and let theirs read from it. The best, if they agree.\n2. **Patch it, and do not write it anew:** open the zip, change one `<v>` in `sheet1.xml`, and put the rest back as it is, byte for byte. We tried it on the same file: the chart, the colours and the list all stayed, and the sum became 42. The second template does this.\n3. A library, for a file without any looks.\n4. Excel itself, driven by a program. It works, and it needs Excel on that computer.\n\n**And in all of them: a new name.** The `prices.xlsx` is not touched, and the result is `prices 2027-01-02.xlsx`.\n\n**And before you say “done”:** how many lines did you change? Which correction found no place? **And did the last row change?** A loop that stops one short of it is the best-known mistake here.'),
      `function applyPrices(rows, prices) {                                     // rows: [item, price] as they are in the sheet, from row 2 on
  const used = new Set(), changes = [];
  rows.forEach(([item, price], i) => {
    const key = item.trim().toLowerCase();
    if (!prices.has(key)) return;
    used.add(key);
    if (prices.get(key) !== price) changes.push({ ref: \`B\${i + 2}\`, from: price, to: prices.get(key) });
  });
  return { changes, unused: [...prices.keys()].filter(key => !used.has(key)) };
}
const rows = [["House blend", 92], ["Yirgacheffe ", 110], ["Mug", 45], ["Decaf", 100]];
const prices = new Map([["house blend", 95], ["yirgacheffe", 110], ["decaf", 104], ["decafe", 104]]);
const { changes, unused } = applyPrices(rows, prices);
console.log(changes);
console.log("no row for:", unused, "| is the last row among them?", changes.some(one => one.ref === \`B\${rows.length + 1}\`));

const setNumber = (xml, ref, value) => {                                 // one number in the text of a sheet. All else stays as it is
  const from = xml.indexOf(\`<c r="\${ref}"\`), to = xml.indexOf("</c>", from), cell = from < 0 ? "" : xml.slice(from, to);
  if (!cell.includes("<v>") || cell.includes("<f") || cell.includes(' t="') || cell.includes("/>")) throw new Error(\`\${ref} has no plain number in it\`);
  return \`\${xml.slice(0, from)}\${cell.slice(0, cell.indexOf("<v>"))}<v>\${value}</v>\${xml.slice(to)}\`;
};
const xml = '<row r="2"><c r="A2" t="s"><v>2</v></c><c r="B2" s="2"><v>92</v></c></row><row r="6"><c r="B6"><f>SUM(B2:B5)</f><v>347</v></c></row>';
console.log(setNumber(xml, "B2", 95));
for (const ref of ["A2", "B6", "B9"]) { try { setNumber(xml, ref, 1); } catch (error) { console.log(error.message); } }`,
      B('حُفظ الملف فوق نفسه بعد تغيير سعر واحد. الرسوم الستة التي يعرضها المدير كل أحد اختفت، والنسخة الوحيدة كانت هذه.', 'The file was saved over itself after one price was changed. The six charts that the manager shows each Sunday were gone, and this had been the only copy.'), { run: 'js' })
  ],
  practice: [
    P('انسخ ملف `.xlsx` عندك، وغيّر اسم النسخة إلى `.zip`، وافتح `sheet1.xml` بمحرر نصوص.', 'Copy an `.xlsx` of yours, change the name of the copy to `.zip`, and open `sheet1.xml` in a text editor.', 'ابحث عن خلية تعرفها. إن كانت نصاً فستجد رقماً، فافتح `sharedStrings.xml` وعدّ من صفر.', 'Look for a cell that you know. If it is a text you find a number, so open `sharedStrings.xml` and count from zero.'),
    P('شغّل القالب الأول، وافتح `orders.xlsx`، وأضف عموداً للهاتف.', 'Run the first template, open `orders.xlsx`, and add a column for the phone.', 'الصفر بقي في أوله. جرّب الآن أن تجعل نوع العمود `number`.', 'The zero stays at its front. Now try `number` as the type of the column.'),
    P('ضع `&` في اسم، واحذف `esc` من القالب، وافتح الملف.', 'Put an `&` into a name, take `esc` out of the template, and open the file.', 'هكذا تبدو رسالة «وجدنا مشكلة في المحتوى». تذكّرها.', 'That is what “We found a problem with some content” looks like. Remember it.'),
    P('اكتب في Excel تاريخ اليوم في خلية، ثم غيّر شكلها إلى رقم عام (General).', 'Type the date of today into a cell in Excel, and then change its format to General.', 'قارن الرقم بـ`toSerial`. واكتب وقتاً في خلية أخرى وانظر إلى الكسر.', 'Compare the number with `toSerial`. And type a time into another cell, and look at the part behind the dot.'),
    P('اصنع ملفاً فيه رسم بياني، ومرّره على القالب الثاني، وغيّر رقماً.', 'Make a file with a chart, let the second template change a number in it, and open the result.', 'الرسم تغيّر مع الرقم. الآن افتح الملف الأصلي: لم يُلمس.', 'The chart changed with the number. Now open the original: it was not touched.'),
    P('اسأل من يستعمل ملفاتك: أي خمسة أشياء يفعلها كل صباح بعد أن يفتح الملف؟', 'Ask somebody who uses your files: which five things do they do each morning after opening one?', 'توسيع عمود، وتلوين، وترتيب، وجمع. كلها أسطر في برنامجك.', 'Widen a column, colour it, sort, add up. All of these are lines in your program.')
  ],
  drills: [
    D(B('اكتب `toSerial(day)` و`toDay(serial)` و`column(n)`: الأولى من `"2027-01-02"` إلى رقم Excel، والثانية تعود (والكسر وقت يُتجاهل)، والثالثة من 1 إلى `"A"`، و27 إلى `"AA"`. ويوم لا وجود له يرمي خطأ.', 'Write `toSerial(day)`, `toDay(serial)` and `column(n)`: the first goes from `"2027-01-02"` to the number of Excel, the second goes back (and ignores the part behind the dot, which is the time), and the third goes from 1 to `"A"`, and from 27 to `"AA"`. A day that does not exist throws an error.'),
      `function toSerial(day) {
  return Date.parse(day) / 86_400_000;
}
function toDay(serial) {
  return new Date(serial * 86_400_000).toISOString();
}
function column(n) {
  return String.fromCharCode(64 + n);
}`,
      { test: `expect(["2027-01-02", "1970-01-01", "2024-02-29", "1900-03-01"].map(toSerial), [46389, 25569, 45351, 61], "toSerial");
expect([46389, 46389.99, 25569, 61].map(toDay), ["2027-01-02", "2027-01-02", "1970-01-01", "1900-03-01"], "toDay");
for (let s = 36526; s < 47000; s += 37) if (toSerial(toDay(s)) !== s) { expect(toSerial(toDay(s)), s, "there and back"); break; }
expect([1, 2, 26, 27, 28, 52, 53, 702, 703, 16384].map(column), ["A", "B", "Z", "AA", "AB", "AZ", "BA", "ZZ", "AAA", "XFD"], "column");
for (const bad of ["2027-02-31", "02/01/2027", "", "2027-1-2"]) { let said; try { said = \`got \${toSerial(bad)}\`; } catch { said = "refused"; } expect(said, "refused", JSON.stringify(bad)); }` },
      [B('الفرق 25569 يوماً. وفي `column` لا يوجد صفر: اطرح 1 قبل القسمة وقبل الباقي.', 'The difference is 25569 days. And in `column` there is no zero: take 1 away before the division and before the remainder.'), B('للفحص: حوّل إلى رقم، ثم عد بـ`toDay`، وقارن بالنص.', 'For the check: turn it into a number, go back with `toDay`, and compare with the text.')],
      `const DAY = 86_400_000;
function toSerial(day) {
  const serial = Date.parse(\`\${day}T00:00:00Z\`) / DAY + 25569;
  if (Number.isNaN(serial) || toDay(serial) !== day) throw new Error(\`there is no day "\${day}"\`);
  return serial;
}
function toDay(serial) {
  return new Date((Math.floor(serial) - 25569) * DAY).toISOString().slice(0, 10);
}
function column(n) {
  const rest = (n - 1) % 26, before = Math.floor((n - 1) / 26);
  return (before > 0 ? column(before) : "") + String.fromCharCode(65 + rest);
}`),
    D(B('اكتب `toTable(cells, shared)`: ‏`cells` قائمة `{ ref, type, text }` كما في XML، والفارغة غائبة. الأنواع: `"s"` رقم في `shared`، و`"inlineStr"` و`"str"` نص، و`"b"` منطقي، و`"e"` خطأ يصير `null`، وبلا نوع رقم. أعد قائمة صفوف **متساوية الطول**، والغائب نص فارغ، والصفوف الغائبة موجودة.', 'Write `toTable(cells, shared)`: `cells` is a list of `{ ref, type, text }` as in the XML, and the empty ones are missing. The types: `"s"` is a number in `shared`, `"inlineStr"` and `"str"` are texts, `"b"` is true or false, `"e"` is an error and becomes `null`, and without a type it is a number. Return a list of rows **of the same length**: what is missing is an empty text, and the rows that are missing are there.'),
      `function toTable(cells, shared) {
  const rows = {};
  for (const { ref, text } of cells) (rows[ref.slice(1)] ??= []).push(shared[text] ?? text);
  return Object.values(rows);
}`,
      { test: `const c = (ref, type, text) => ({ ref, type, text }), shared = ["item", "price", "Decaf", "007"];
expect(toTable([c("A1", "s", "0"), c("C1", "s", "1"), c("A3", "s", "2"), c("C3", undefined, "92.5")], shared), [["item", "", "price"], ["", "", ""], ["Decaf", "", 92.5]], "cells and a row that are not there");
expect(toTable([c("A1", "s", "3"), c("B1", "b", "1"), c("C1", "b", "0"), c("D1", "e", "#N/A"), c("E1", "inlineStr", "12"), c("F1", "str", "x"), c("G1", undefined, "0")], shared), [["007", true, false, null, "12", "x", 0]], "the types");
const wide = toTable([c("A1", undefined, "1"), c("AB12", undefined, "5")], []); expect([wide.length, wide[0].length, wide[11].length, wide[11][27], wide[11][26]], [12, 28, 28, 5, ""], "AB12 is row 12, column 28");
expect(toTable([], shared), [], "an empty sheet");` },
      [B('قسّم `ref` إلى حروف وأرقام بـ`filter`. والعمود: لكل حرف `n * 26 + code - 64`.', 'Split the `ref` into letters and digits with `filter`. And the column: `n * 26 + code - 64` for each letter.'), B('اعرف أولاً أكبر صف وأكبر عمود، ثم اصنع جدولاً من نصوص فارغة، ثم املأه.', 'First find the largest row and the largest column, then make a table of empty texts, and then fill it.')],
      `function toTable(cells, shared) {
  const placed = cells.map(({ ref, type, text }) => {
    const column = [...ref].filter(c => c >= "A").reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0), row = Number([...ref].filter(c => c < "A").join(""));
    const value = type === "s" ? shared[Number(text)] : type === "b" ? text === "1" : type === "e" ? null : type ? text : Number(text);
    return { row, column, value };
  });
  const width = Math.max(0, ...placed.map(one => one.column)), height = Math.max(0, ...placed.map(one => one.row));
  const table = Array.from({ length: height }, () => Array(width).fill(""));
  for (const { row, column, value } of placed) table[row - 1][column - 1] = value;
  return table;
}`),
    D(B('اكتب `cell(value, ref)` لملف Excel: نص يصير `<c r="A1" t="inlineStr"><is><t>…</t></is></c>` بعد استبدال `&` و`<` و`>`، وحذف الحروف تحت المسافة عدا `\\t` و`\\n`. رقم منته يصير `<c r="A1"><v>5</v></c>`. ومنطقي `t="b"` مع 1 أو 0. و`{ formula, value }` يصير `<f>…</f><v>…</v>`، وبلا `value` فـ`<f>` وحدها. ‏`null` و`""` نص فارغ. و`NaN` يرمي خطأ فيه المكان.', 'Write `cell(value, ref)` for an Excel file: a text becomes `<c r="A1" t="inlineStr"><is><t>…</t></is></c>` with `&`, `<` and `>` replaced, and without the signs below the space, except `\\t` and `\\n`. A finite number becomes `<c r="A1"><v>5</v></c>`. True or false is `t="b"` with 1 or 0. And `{ formula, value }` becomes `<f>…</f><v>…</v>`, and without a `value` only the `<f>`. `null` and `""` are an empty text. And `NaN` throws an error with the place in it.'),
      `function cell(value, ref) {
  return \`<c r="\${ref}"><v>\${value}</v></c>\`;
}`,
      { test: `expect(cell("Reem & <Co>", "A1"), '<c r="A1" t="inlineStr"><is><t>Reem &amp; &lt;Co&gt;</t></is></c>', "a text"); expect(cell("&lt;", "A1"), '<c r="A1" t="inlineStr"><is><t>&amp;lt;</t></is></c>', "a text that looks replaced already");
expect(cell("007", "B2"), '<c r="B2" t="inlineStr"><is><t>007</t></is></c>', "a code stays a text"); expect(cell("=1+1", "B2"), '<c r="B2" t="inlineStr"><is><t>=1+1</t></is></c>', "and this is no formula");
expect(cell("a\\u0000b\\u001fc\\td\\ne", "B2"), '<c r="B2" t="inlineStr"><is><t>abc\\td\\ne</t></is></c>', "signs that XML does not take"); expect([cell(5, "C3"), cell(-0.5, "C3"), cell(0, "C3")], ['<c r="C3"><v>5</v></c>', '<c r="C3"><v>-0.5</v></c>', '<c r="C3"><v>0</v></c>'], "numbers");
expect([cell(true, "D1"), cell(false, "D1")], ['<c r="D1" t="b"><v>1</v></c>', '<c r="D1" t="b"><v>0</v></c>'], "true and false"); expect([cell(null, "E1"), cell(undefined, "E1"), cell("", "E1")], ["", "", ""], "empty");
expect([cell({ formula: 'IF(A1<5,"x","y")', value: 3 }, "F1"), cell({ formula: "A1&A2" }, "F1")], ['<c r="F1"><f>IF(A1&lt;5,"x","y")</f><v>3</v></c>', '<c r="F1"><f>A1&amp;A2</f></c>'], "formulas");
for (const bad of [NaN, Infinity]) { let said = "no error"; try { cell(bad, "G7"); } catch (error) { said = error.message.includes("G7") ? "names G7" : error.message; } expect(said, "names G7", String(bad)); }` },
      [B('ابدأ بـ`&`، وإلا استبدلت `&` التي كتبتها أنت.', 'Begin with the `&`, or you replace the one that you wrote yourself.'), B('رتّب الأسئلة: فارغ، نص، منطقي، رقم، ثم الكائن.', 'Ask in this order: empty, a text, true or false, a number, and then the object.')],
      `function cell(value, ref) {
  const esc = text => [...text].filter(c => c >= " " || c === "\\t" || c === "\\n").join("").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  if (value === null || value === undefined || value === "") return "";
  if (typeof value === "string") return \`<c r="\${ref}" t="inlineStr"><is><t>\${esc(value)}</t></is></c>\`;
  if (typeof value === "boolean") return \`<c r="\${ref}" t="b"><v>\${value ? 1 : 0}</v></c>\`;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new Error(\`\${ref}: \${value} is no number for a cell\`);
    return \`<c r="\${ref}"><v>\${value}</v></c>\`;
  }
  return \`<c r="\${ref}"><f>\${esc(value.formula)}</f>\${value.value === undefined ? "" : \`<v>\${value.value}</v>\`}</c>\`;
}`),
    D(B('اكتب `setNumbers(xml, changes)`: ‏`changes` كائن مثل `{ B2: 95 }`. غيّر ما داخل `<v>` لهذه الخلايا وحدها، وكل حرف آخر يبقى كما هو. خلية غائبة، أو فارغة `<c r="B2"/>`، أو فيها صيغة، أو لها نوع `t=`: اجمعها **كلها** وارمِ خطأ واحداً يذكرها، ولا تغيّر شيئاً.', 'Write `setNumbers(xml, changes)`: `changes` is an object such as `{ B2: 95 }`. Change what is inside `<v>` for these cells only, and every other letter stays as it is. A cell that is missing, or empty like `<c r="B2"/>`, or has a formula, or has a type `t=`: collect **all** of them and throw one error that names them, and change nothing.'),
      `function setNumbers(xml, changes) {
  for (const [ref, value] of Object.entries(changes)) xml = xml.replace(ref, value);
  return xml;
}`,
      { test: `const xml = '<row r="2" spans="1:3"><c r="A2" t="s"><v>2</v></c><c r="B2" s="2"><v>92</v></c><c r="C2"/><c r="D2" s="1"><v>5</v></c></row><row r="22"><c r="B22"><v>7</v></c><c r="D22"><f>SUM(B2:B22)</f><v>99</v></c></row>';
expect(setNumbers(xml, { B2: 95.5 }), xml.replace("<v>92</v>", "<v>95.5</v>"), "one cell"); expect(setNumbers(xml, { B22: 0, D2: -1 }), xml.replace("<v>7</v>", "<v>0</v>").replace("<v>5</v>", "<v>-1</v>"), "two cells, and B2 is not B22"); expect(setNumbers(xml, {}), xml, "nothing to do");
const said = changes => { try { setNumbers(xml, changes); return "no error"; } catch (error) { return ["A2", "B2", "C2", "D2", "D22", "B9", "B22"].filter(ref => error.message.split(/[^A-Z0-9]+/).includes(ref)).join(" "); } };
expect(said({ B2: 1, A2: 1, C2: 1, D22: 1, B9: 1 }), "A2 C2 D22 B9", "all faulty ones, and no others"); expect(said({ B2: NaN }), "B2", "and what is no number");` },
      [B('ابحث عن `<c r="B2"` مع علامة الاقتباس الأخيرة، كي لا تجد B22. ونهاية وسم البداية أول `>` بعده.', 'Look for `<c r="B2"` with its last quotation mark, so that you do not find B22. And the opening tag ends at the first `>` after it.'), B('مرة أولى للفحص وحده: اجمع الأخطاء. ومرة ثانية للتغيير.', 'Go through once only to check, and collect the faults. And go through a second time to change.')],
      `function setNumbers(xml, changes) {
  const find = ref => {
    const from = xml.indexOf(\`<c r="\${ref}"\`);
    if (from < 0) return null;
    const open = xml.slice(from, xml.indexOf(">", from) + 1), start = from + open.length, end = xml.indexOf("</c>", start), inside = xml.slice(start, end);
    if (open.endsWith("/>") || open.includes(' t="') || !inside.startsWith("<v>")) return null;
    return { start, end };
  };
  const faulty = Object.entries(changes).filter(([ref, value]) => !find(ref) || !Number.isFinite(value)).map(([ref]) => ref);
  if (faulty.length > 0) throw new Error(\`no plain number in: \${faulty.join(", ")}\`);
  for (const [ref, value] of Object.entries(changes)) {
    const { start, end } = find(ref);
    xml = \`\${xml.slice(0, start)}<v>\${value}</v>\${xml.slice(end)}\`;
  }
  return xml;
}`),
    D(B('اكتب `planPrices(rows, prices, { priceColumn, firstRow })`: ‏`rows` صفوف `[item, price]` من الورقة، و`prices` كائن من اسم إلى سعر. الأسماء تُقارن بلا مسافات طرفية ولا حالة أحرف. أعد `{ changes, same, missing, unused }`: ‏`changes` كائن `{ "B2": 95 }` لما يختلف فقط، و`same` عدد ما لم يتغيّر، و`missing` أصناف الورقة التي لا سعر لها، و`unused` أسماء من `prices` لا صف لها (كما كُتبت). ولا تغيّر المدخلات.', 'Write `planPrices(rows, prices, { priceColumn, firstRow })`: `rows` are `[item, price]` from the sheet, and `prices` is an object from a name to a price. Names are compared without spaces at the ends and without regard to capitals. Return `{ changes, same, missing, unused }`: `changes` is an object `{ "B2": 95 }` with only what differs, `same` is how many did not change, `missing` has the items of the sheet without a price, and `unused` has the names of `prices` without a row (as they were written). And do not change what you were given.'),
      `function planPrices(rows, prices, { priceColumn, firstRow }) {
  const changes = {};
  for (let i = 0; i < rows.length - 1; i += 1) changes[priceColumn + (i + firstRow)] = prices[rows[i][0]];
  return { changes, same: 0, missing: [], unused: [] };
}`,
      { test: `const rows = Object.freeze([["House blend", 92], [" decaf ", 100], ["Mug", 45], ["Tea", 20], ["HOUSE BLEND", 90]].map(Object.freeze)), prices = Object.freeze({ "house blend": 95, Decaf: 100, "Gift box": 150, mug: 47 });
expect(planPrices(rows, prices, { priceColumn: "B", firstRow: 2 }), { changes: { B2: 95, B4: 47, B6: 95 }, same: 1, missing: ["Tea"], unused: ["Gift box"] }, "the plan: also for the last row");
expect(planPrices([["Mug", 45]], { Mug: 46 }, { priceColumn: "AC", firstRow: 11 }).changes, { AC11: 46 }, "another column, and another first row"); expect(planPrices([], { Mug: 1 }, { priceColumn: "B", firstRow: 2 }), { changes: {}, same: 0, missing: [], unused: ["Mug"] }, "an empty sheet");
expect(planPrices([["constructor", 1]], {}, { priceColumn: "B", firstRow: 2 }).missing, ["constructor"], "a name that each object has");` },
      [B('‏`Map` من الاسم المنظّف إلى السعر. وتمنع `constructor`.', 'A `Map` from the cleaned name to the price. That also takes care of `constructor`.'), B('‏`Set` لما استُعمل. ثم `Object.keys(prices).filter(…)` للباقي.', 'A `Set` for what was used. And then `Object.keys(prices).filter(…)` for the rest.')],
      `function planPrices(rows, prices, { priceColumn, firstRow }) {
  const clean = name => name.trim().toLowerCase();
  const wanted = new Map(Object.entries(prices).map(([name, price]) => [clean(name), price])), used = new Set();
  const changes = {}, missing = [];
  let same = 0;
  rows.forEach(([item, price], i) => {
    const key = clean(item);
    if (!wanted.has(key)) { missing.push(item); return; }
    used.add(key);
    if (wanted.get(key) === price) same += 1; else changes[\`\${priceColumn}\${firstRow + i}\`] = wanted.get(key);
  });
  return { changes, same, missing, unused: Object.keys(prices).filter(name => !used.has(clean(name))) };
}`)
  ],
  code: [
    C(B('‏write.mjs: ملف Excel بلا أي مكتبة', 'write.mjs: an Excel file without any library'), `// write.mjs      an .xlsx without any library: a zip with five small XML files
import { crc32, deflateRawSync } from "node:zlib";

const esc = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const letters = n => (n > 26 ? letters(Math.floor((n - 1) / 26)) : "") + String.fromCharCode(65 + (n - 1) % 26);      // 1 is A, 27 is AA
const serial = day => Date.parse(\`\${day}T00:00:00Z\`) / 86_400_000 + 25_569;                                              // days since 1899-12-30
const STYLES = { text: 0, number: 0, head: 1, money: 2, date: 3 };

function zip(files) {                                                    // files: { "name": "text" }
  const parts = [], list = [];
  let at = 0;
  for (const [name, text] of Object.entries(files)) {
    const raw = Buffer.from(text), packed = deflateRawSync(raw), title = Buffer.from(name), head = Buffer.alloc(26);
    head.writeUInt16LE(20, 0); head.writeUInt16LE(0x0800, 2); head.writeUInt16LE(8, 4); head.writeUInt16LE(0x21, 8);      // version, UTF-8 names, deflate, a date
    head.writeUInt32LE(crc32(raw), 10); head.writeUInt32LE(packed.length, 14); head.writeUInt32LE(raw.length, 18); head.writeUInt16LE(title.length, 22);
    const end = Buffer.alloc(14); end.writeUInt32LE(at, 10);
    parts.push(Buffer.from("PK\\x03\\x04"), head, title, packed);
    list.push(Buffer.from("PK\\x01\\x02"), Buffer.from([20, 0]), head, end, title);
    at += 4 + head.length + title.length + packed.length;
  }
  const count = Object.keys(files).length, index = Buffer.concat(list), last = Buffer.alloc(18);
  last.writeUInt16LE(count, 4); last.writeUInt16LE(count, 6); last.writeUInt32LE(index.length, 8); last.writeUInt32LE(at, 12);
  return Buffer.concat([...parts, index, Buffer.from("PK\\x05\\x06"), last]);
}
function cell(value, type, ref) {
  if (value === null || value === undefined || value === "") return "";
  const s = \`r="\${ref}" s="\${STYLES[type]}"\`;
  if (typeof value === "object") return \`<c \${s}><f>\${esc(value.formula)}</f>\${value.value === undefined ? "" : \`<v>\${value.value}</v>\`}</c>\`;
  if (type === "date") return \`<c \${s}><v>\${serial(value)}</v></c>\`;
  if (typeof value === "number") return \`<c \${s}><v>\${value}</v></c>\`;
  return \`<c \${s} t="inlineStr"><is><t xml:space="preserve">\${esc(value)}</t></is></c>\`;      // a text stays a text: 007 and =1+1 too
}
// columns: [{ title, type: "text" | "number" | "money" | "date", width }]      rows: lists of values, or { formula, value }
export function toXlsx({ name = "Sheet1", columns, rows, rightToLeft = false }) {
  const X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\\n', M = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"', R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", P = "http://schemas.openxmlformats.org/package/2006";
  const line = (values, r, typeOf) => \`<row r="\${r}">\${values.map((value, i) => cell(value, typeOf(i), \`\${letters(i + 1)}\${r}\`)).join("")}</row>\`;
  const body = [line(columns.map(one => one.title), 1, () => "head"), ...rows.map((row, i) => line(row, i + 2, c => columns[c].type ?? "text"))].join("");
  return zip({
    "[Content_Types].xml": \`\${X}<Types xmlns="\${P}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>\`,
    "_rels/.rels": \`\${X}<Relationships xmlns="\${P}/relationships"><Relationship Id="rId1" Type="\${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>\`,
    "xl/_rels/workbook.xml.rels": \`\${X}<Relationships xmlns="\${P}/relationships"><Relationship Id="rId1" Type="\${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="\${R}/styles" Target="styles.xml"/></Relationships>\`,
    "xl/workbook.xml": \`\${X}<workbook \${M} xmlns:r="\${R}"><sheets><sheet name="\${esc(name)}" sheetId="1" r:id="rId1"/></sheets><calcPr fullCalcOnLoad="1"/></workbook>\`,
    "xl/styles.xml": \`\${X}<styleSheet \${M}><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="4"><xf/><xf fontId="1" applyFont="1"/><xf numFmtId="4" applyNumberFormat="1"/><xf numFmtId="14" applyNumberFormat="1"/></cellXfs></styleSheet>\`,
    "xl/worksheets/sheet1.xml": \`\${X}<worksheet \${M}><sheetViews><sheetView workbookViewId="0"\${rightToLeft ? ' rightToLeft="1"' : ""}><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>\${columns.map((one, i) => \`<col min="\${i + 1}" max="\${i + 1}" width="\${one.width ?? 14}" customWidth="1"/>\`).join("")}</cols><sheetData>\${body}</sheetData></worksheet>\`,
  });
}
if (import.meta.main) {
  const { writeFile } = await import("node:fs/promises");
  const sales = [["007", "ريم", "2027-01-02", 184], ["1-2", "=1+1", "2027-01-03", 92.5]], last = sales.length + 1;
  await writeFile("orders.xlsx", toXlsx({ name: "Orders", rightToLeft: true, columns: [{ title: "code" }, { title: "name", width: 24 }, { title: "day", type: "date" }, { title: "total", type: "money" }], rows: [...sales, ["", "sum", "", { formula: \`SUM(D2:D\${last})\`, value: 276.5 }]] }));
  console.log("orders.xlsx is written");
}`, { node: 1 }),
    C(B('‏patch.mjs: غيّر رقماً واترك الباقي كما هو', 'patch.mjs: change a number, and leave the rest as it is'), `// patch.mjs      change a few numbers in an .xlsx and leave everything else as it is: charts, colours, lists
import { crc32, deflateRawSync, inflateRawSync } from "node:zlib";

export function unzip(buffer) {                                          // Map: name -> { raw(), entry }
  let end = buffer.length - 22;
  while (end >= 0 && buffer.readUInt32LE(end) !== 0x06054b50) end -= 1;      // the last block of a zip: where the index is
  if (end < 0) throw new Error("this is no zip, and so no .xlsx (is it an old .xls, or a web page?)");
  const files = new Map();
  let at = buffer.readUInt32LE(end + 16);
  for (let n = buffer.readUInt16LE(end + 10); n > 0; n -= 1) {
    const method = buffer.readUInt16LE(at + 10), size = buffer.readUInt32LE(at + 20), long = buffer.readUInt16LE(at + 28), start = buffer.readUInt32LE(at + 42);
    const name = buffer.toString("utf8", at + 46, at + 46 + long), from = start + 30 + buffer.readUInt16LE(start + 26) + buffer.readUInt16LE(start + 28), data = buffer.subarray(from, from + size);
    files.set(name, method === 0 ? data : inflateRawSync(data));
    at += 46 + long + buffer.readUInt16LE(at + 30) + buffer.readUInt16LE(at + 32);
  }
  return files;
}
export function zip(files) {
  const parts = [], list = [];
  let at = 0;
  for (const [name, raw] of files) {
    const packed = deflateRawSync(raw), title = Buffer.from(name), head = Buffer.alloc(26);
    head.writeUInt16LE(20, 0); head.writeUInt16LE(0x0800, 2); head.writeUInt16LE(8, 4); head.writeUInt16LE(0x21, 8);
    head.writeUInt32LE(crc32(raw), 10); head.writeUInt32LE(packed.length, 14); head.writeUInt32LE(raw.length, 18); head.writeUInt16LE(title.length, 22);
    const tail = Buffer.alloc(14); tail.writeUInt32LE(at, 10);
    parts.push(Buffer.from("PK\\x03\\x04"), head, title, packed);
    list.push(Buffer.from("PK\\x01\\x02"), Buffer.from([20, 0]), head, tail, title);
    at += 30 + title.length + packed.length;
  }
  const index = Buffer.concat(list), last = Buffer.alloc(18);
  last.writeUInt16LE(files.size, 4); last.writeUInt16LE(files.size, 6); last.writeUInt32LE(index.length, 8); last.writeUInt32LE(at, 12);
  return Buffer.concat([...parts, index, Buffer.from("PK\\x05\\x06"), last]);
}
export function setNumber(xml, ref, value) {                             // only a cell that has a number already
  const from = xml.indexOf(\`<c r="\${ref}"\`), to = xml.indexOf("</c>", from), cell = from < 0 ? "" : xml.slice(from, to);
  if (!cell.includes("<v>") || cell.includes("<f") || cell.includes(' t="') || cell.includes("/>")) throw new Error(\`\${ref} has no plain number in it\`);
  return \`\${xml.slice(0, from)}\${cell.slice(0, cell.indexOf("<v>"))}<v>\${value}</v>\${xml.slice(to)}\`;
}
if (import.meta.main) {                                                  // node patch.mjs prices.xlsx "prices 2027-01-02.xlsx" B2=95 B7=104
  const { readFile, writeFile } = await import("node:fs/promises");
  const [from, to, ...changes] = process.argv.slice(2), SHEET = "xl/worksheets/sheet1.xml", BOOK = "xl/workbook.xml";      // sheet1 is the first that was made: look into workbook.xml if there are more
  if (!to || changes.length === 0 || from === to) { console.error("node patch.mjs old.xlsx new.xlsx B2=95 ...      (two different names)"); process.exit(2); }
  const files = unzip(await readFile(from));
  let xml = files.get(SHEET).toString("utf8"), book = files.get(BOOK).toString("utf8");
  for (const change of changes) { const [ref, value] = change.split("="); if (!value || !Number.isFinite(Number(value))) throw new Error(\`I do not understand \${change}\`); xml = setNumber(xml, ref, Number(value)); }
  if (!book.includes("fullCalcOnLoad")) book = book.includes("<calcPr") ? book.replace("<calcPr", '<calcPr fullCalcOnLoad="1"') : book.replace("</sheets>", '</sheets><calcPr fullCalcOnLoad="1"/>');      // Excel works the sums out again
  files.set(SHEET, Buffer.from(xml)).set(BOOK, Buffer.from(book));
  await writeFile(to, zip(files), { flag: "wx" });                        // wx: never over a file that is there
  console.log(\`\${to}: \${changes.length} numbers changed, and \${files.size - 2} of \${files.size} parts as they were\`);
}`, { show: 1, lang: 'js' })
  ],
  words: [
    W('workbook', 'ملف Excel كامل', 'a whole Excel file', 'The workbook has three sheets.'),
    W('worksheet', 'ورقة واحدة داخل الملف', 'one sheet inside the file', 'Choose the worksheet by its name.'),
    W('cell reference', 'مكان الخلية: حروف العمود ورقم الصف', 'the place of a cell: letters for the column, a number for the row', 'The cell reference is B4.'),
    W('serial date', 'تاريخ محفوظ كعدد أيام', 'a date that is kept as a number of days', 'The serial date 46389 is 2 January 2027.'),
    W('frozen row', 'صف يبقى ظاهراً حين تنزل', 'a row that stays when you scroll down', 'Keep the header in a frozen row.'),
    W('cached value', 'آخر ناتج حُفظ بجانب الصيغة', 'the last result that is kept next to a formula', 'The library reads the cached value.')
  ],
  read: [
    R('SheetJS: Installation for Node.js', 'https://docs.sheetjs.com/docs/getting-started/installation/nodejs', 'ابحث عن السبب الذي يكتبونه بأنفسهم: لماذا ليس من npm.', 'Look for the reason in their own words: why not from npm.'),
    R('Microsoft: Structure of a SpreadsheetML document', 'https://learn.microsoft.com/en-us/office/open-xml/spreadsheet/structure-of-a-spreadsheetml-document', 'انظر إلى المثال الأصغر. كم ملفاً فيه؟', 'Look at the smallest example. How many files does it have?')
  ],
  challenge: B('خذ أبشع ملف Excel في عملك: خلايا مدمجة، وعنوان في الصف الرابع، ومجاميع في الوسط، وأربع أوراق. اكتب قارئاً يعطي سجلات نظيفة، **ويرفض** الملف إن تغيّر شكله. ثم اكتب لصاحبه صفحة واحدة: ثلاثة تغييرات في الملف تجعل البرنامج نصف حجمه. هل وافق؟ هذا جزء من العمل أيضاً.',
        'Take the ugliest Excel file at your work: cells that are joined, a header in row four, sums in the middle, and four sheets. Write a reader that gives clean records, **and refuses** the file when its form has changed. Then write one page for its owner: three changes in the file that would make your program half as long. Did they agree? That is a part of the work too.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst serial = Date.parse("1970-01-03T00:00:00Z") / 86_400_000 + 25569;\nconsole.log(serial);\n```', 'What is printed?\n\n```js\nconst serial = Date.parse("1970-01-03T00:00:00Z") / 86_400_000 + 25569;\nconsole.log(serial);\n```'), ['25571'], B('يومان بعد بداية 1970، و25569 هو يومها الأول.', 'Two days after the start of 1970, and 25569 is its first day.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst column = [..."AB"].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);\nconsole.log(column);\n```', 'What is printed?\n\n```js\nconst column = [..."AB"].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0);\nconsole.log(column);\n```'), ['28'], B('الحرف A الأول يساوي 26، والحرف B يساوي 2.', 'The first A is worth 26, and the B is worth 2.'), {}),
    T(B('في `sheet1.xml`: ‏`<c r="A2" t="s"><v>0</v></c>`. وأول نصوص `sharedStrings`: ‏`Decaf` ثم `Mug`. ماذا يظهر في الخلية؟', 'In `sheet1.xml`: `<c r="A2" t="s"><v>0</v></c>`. And `sharedStrings` begins with `Decaf`, and then `Mug`. What shows in the cell?'), ['Decaf'], B('النوع `s` يعني رقماً في قائمة النصوص، والعد من صفر.', 'The type `s` means a number in the list of texts, and we count from zero.'), {}),
    Q(B('قرأت عمود التاريخ فجاء `46389.125`. ما الأقرب؟', 'You read the column with the date and got `46389.125`. What is likeliest?'), [
      B('كُتب من `Date` بتوقيت محلي', 'a local `Date` was written'),
      B('الملف من إصدار قديم جداً', 'the file is from a very old version'),
      B('العمود ثمن وليس تاريخاً', 'the column is a price, and no date'),
      B('المكتبة أخطأت في الضرب', 'the library has multiplied wrongly')
    ], B('ثلاث ساعات هي فرق الرياض عن UTC. التاريخ وحده رقم صحيح.', 'Three hours is how far Riyadh is from UTC. A date alone is a whole number.')),
    Q(B('غيّر برنامج خلية في ملف فيه `SUM`، ثم قرأت مكتبة المجموع. ماذا تجد؟', 'A program changed a cell in a file with a `SUM`, and then a library reads the sum. What does it find?'), [
      B('المجموع القديم', 'the old sum'),
      B('المجموع الجديد', 'the new sum'),
      B('خطأ `#REF!`', 'an error `#REF!`'),
      B('صفراً', 'a zero')
    ], B('المكتبة تقرأ ما حُفظ ولا تحسب. وExcel يحسب حين يفتح.', 'A library reads what was stored, and works nothing out. Excel does, when it opens the file.')),
    Q(B('لماذا لا يكفي `npm install xlsx`؟', 'Why is `npm install xlsx` not enough?'), [
      B('تأخذ نسخة قديمة بلا أي تنبيه', 'you get an old version, with no warning'),
      B('لأن الاسم محجوز لمكتبة أخرى', 'because the name belongs to another library'),
      B('لأنها لا تعمل إلا في المتصفح', 'because it works in a browser only'),
      B('لأنها تحتاج إلى Excel على الجهاز', 'because it needs Excel on the computer')
    ], B('أصحابها ينشرون في موقعهم. اقرأ صفحة التثبيت قبل الأمر.', 'Its makers publish on their own site. Read the page on installing before you type.')),
    Q(B('ملف فيه رسوم وألوان، وتريد تغيير رقمين كل صباح. ما الأسلم؟', 'A file has charts and colours, and you want to change two numbers each morning. What is safest?'), [
      B('ترقيع الرقمين في نسخة جديدة', 'patch the two numbers in a new copy'),
      B('قراءته بمكتبة ثم كتابته فوق نفسه', 'read it with a library, and write it over itself'),
      B('تحويله إلى CSV ثم العودة', 'turn it into a CSV, and back'),
      B('بناء كل الرسوم من جديد بالكود', 'build all charts anew with code')
    ], B('جربنا الثاني: اختفى الرسم والألوان والقائمة بلا أي خطأ.', 'We tried the second: the chart, the colours and the list were gone, without any error.')),
    Q(B('لماذا نختار الورقة باسمها، لا «الأولى»؟', 'Why do we choose the sheet by its name, and not “the first”?'), [
      B('قد تسبقها ورقة أخرى أو مخفية', 'a hidden one may come before it'),
      B('الاسم أسرع في القراءة بكثير', 'a name is a lot faster to read'),
      B('الأرقام تبدأ من صفر دائماً', 'the numbers always begin at zero'),
      B('المكتبات لا تعرف الترتيب', 'libraries do not know the order')
    ], B('من يضيف ورقة لا يخبرك. والاسم الغائب يعطي خطأ واضحاً.', 'Whoever adds a sheet does not tell you. And a name that is missing gives a clear error.')),
    O(B('رتّب تحديث ملف أسعار يملكه غيرك.', 'Put in order how to update a price file of somebody else.'), [
      B('قراءة الملف الأصلي', 'read the original'),
      B('خطة: ما يتغيّر وما لا مكان له', 'a plan: what changes, and what has no place'),
      B('عرض الخطة على إنسان', 'show the plan to a person'),
      B('كتابة نسخة باسم جديد', 'write a copy with a new name'),
      B('فتحها وفحص الصف الأخير', 'open it, and check the last row')
    ], B('الأصل لا يُلمس، فالعودة ممكنة في أي خطوة.', 'The original is not touched, so you can go back at any step.'))
  ]
};
