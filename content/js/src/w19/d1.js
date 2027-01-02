// JavaScript week 19, day 1 — reading CSV properly: quotes, separators, the letters behind the bytes, a header with names of its own, and how to know that all of it arrived.
// Checked 2027-01-02 in Node 24; the separator line `sep=;` and the two encodings were also opened in Excel 16 on Windows 11. The package example: csv-parse 7.0.2 (the newest was 7.0.3).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('قراءة CSV بشكل صحيح', 'Reading CSV properly'),
  goal: B('تقرأ ملف CSV من أي مورّد: فواصل داخل النص، وفاصل مختلف، وترميز قديم، وعناوين غريبة، وتعرف بالأرقام أن كل شيء وصل.',
        'You read a CSV file from any supplier: commas inside a text, another separator, an old encoding, strange headers, and you know by numbers that all of it arrived.'),
  learn: [
    L(B('فاصلة داخل الاسم', 'A comma inside a name'),
      B('يصلك من كل مورّد ملف، واسمه ينتهي بـ`.csv`. افتحه بمحرر نصوص: سطور، وبينها فواصل. فتكتب `line.split(",")`، ويعمل. يعمل إلى أن يصل هذا السطر:\n\n```text\n1002,"Maha, Olaya branch","she said ""before noon""",230.00\n```\n\n‏`split` تعطي خمسة أجزاء لا أربعة، والمبلغ صار في عمود آخر. **ولا يظهر أي خطأ.**\n\n**قواعد CSV أربع:**\n\n1. الفاصلة تفصل بين الحقول، ونهاية السطر تفصل بين الصفوف.\n2. حقل فيه فاصلة أو سطر جديد أو علامة اقتباس **يُحاط بعلامتي اقتباس**.\n3. علامة اقتباس **داخل** الحقل تُكتب مرتين: `""`.\n4. سطر جديد داخل الاقتباس جزء من الحقل. فصف واحد قد يمتد على سطرين في الملف.\n\n**فلا يكفي أن نقطّع. يجب أن نمشي.** حرفاً حرفاً، ومعنا معلومة واحدة: **هل نحن داخل اقتباس؟** الفاصلة نفسها تعني شيئاً هنا وشيئاً هناك.\n\nاقرأ الدالة في المثال ببطء مرة واحدة. هي قصيرة، وتفهم بعدها كل خطأ في ملف CSV.\n\n**ولاحظ سطرها الأخير:** إن انتهى النص ونحن ما زلنا داخل اقتباس، فالملف مقطوع. ارمِ خطأ، ولا تُعد نصف صف كأنه صف.',
        'Each supplier sends you a file, and its name ends in `.csv`. Open it in a text editor: lines, with commas in them. So you write `line.split(",")`, and it works. It works until this line arrives:\n\n```text\n1002,"Maha, Olaya branch","she said ""before noon""",230.00\n```\n\nThe `split` gives five parts and not four, and the amount is in another column now. **And no error shows up.**\n\n**CSV has four rules:**\n\n1. A comma separates fields, and the end of a line separates rows.\n2. A field with a comma, a line break or a quotation mark in it is **put into quotation marks**.\n3. A quotation mark **inside** a field is written twice: `""`.\n4. A line break inside the quotes is part of the field. So one row may go over two lines of the file.\n\n**So it is not enough to cut. We have to walk.** Letter by letter, with one piece of knowledge: **are we inside quotes?** The same comma means one thing here and another there.\n\nRead the function in the example slowly, once. It is short, and afterwards you understand every fault in a CSV file.\n\n**And look at its last line:** if the text ends while we are still inside quotes, the file was cut off. Throw an error, and do not return half a row as if it were a row.'),
      `function parseCsv(text, separator = ",") {
  const rows = [];
  let row = [], field = "", quoted = false;
  const endField = () => { row.push(field); field = ""; };
  const endRow = () => { endField(); rows.push(row); row = []; };
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;                          // anything at all: a comma and a line break too
      else if (text[i + 1] === '"') { field += '"'; i += 1; }      // "" is one quotation mark
      else quoted = false;
    }
    else if (c === '"' && field === "") quoted = true;
    else if (c === separator) endField();
    else if (c === "\\n") endRow();
    else if (c !== "\\r") field += c;
  }
  if (quoted) throw new Error("the file ends inside quotes: it was cut off");
  if (field !== "" || row.length > 0) endRow();                     // a last line without a line break
  return rows;
}
const line = '1002,"Maha, Olaya branch","she said ""before noon""",230.00';
console.log("split :", line.split(",").length, "fields, and the fourth is", line.split(",")[3]);
console.log("parser:", parseCsv(line)[0]);
console.log(parseCsv('id,note\\r\\n1,"first line\\nsecond line"\\r\\n2,').map(row => row.length), "fields in each row");
try { parseCsv('id,note\\n1,"this was'); } catch (error) { console.log(error.message); }`,
      B('عمل `split` ثمانية أشهر. ثم أضاف مورّد فاصلة إلى عنوانه، فدخل رقم الشارع في عمود السعر، ودُفعت الفاتورة.', 'The `split` worked for eight months. Then a supplier put a comma into the address, the number of the street got into the column of the price, and the invoice was paid.'), { run: 'js' }),
    L(B('الفاصل ليس فاصلة دائماً', 'The separator is not always a comma'),
      B('ملف اسمه CSV، وفيه `;` بين الحقول. ليس خطأ: برنامج الجداول يكتب بحسب إعدادات الجهاز. حيث الفاصلة علامة الكسور (`12,50`)، يفصل بين الحقول بـ`;`. وتجد أيضاً علامة الجدولة `\\t`.\n\n**فتحنا الملف نفسه في Excel، وفاصل القوائم في الجهاز هو الفاصلة:**\n\n| الملف | ما رآه Excel |\n|---|---|\n| فاصلة | سبعة أعمدة |\n| `;` | **عمود واحد** فيه كل شيء |\n| `;`، وأول سطر فيه `sep=;` | سبعة أعمدة |\n\nفقد يبدأ ملف بسطر `sep=;`. هو رسالة إلى Excel، لا صف من البيانات. اقرأه واحذفه.\n\n**كيف نعرف الفاصل؟** لا تعدّ الفواصل في السطر الأول وحده، فقد تكون داخل اقتباس. جرّب كل مرشح على عدة صفوف، واسأل: **هل خرجت الصفوف كلها بعدد واحد من الحقول، وأكثر من واحد؟**\n\n```text\n;    4 4 4 4      all alike, and more than one: this is it\n,    1 2 1 3      no\n\\t    1 1 1 1      no\n```\n\n**وإن نجح اثنان، أو لم ينجح أحد؟** لا تخمّن. قل للإنسان ما رأيت، ودعه يكتب `--separator`. ملف يُقرأ خطأ أسوأ من ملف لم يُقرأ.\n\n**والأفضل من كل تخمين:** مورّد تعرفه له سطر في الإعدادات: الفاصل، والترميز، وأسماء الأعمدة. فإن تغيّر شيء توقف وقل.',
        'A file is called CSV, and there is a `;` between the fields. That is no mistake: a spreadsheet writes by the settings of the computer. Where the comma is the sign for decimals (`12,50`), the fields are separated by `;`. And you meet the tab `\\t` as well.\n\n**We opened the same file in Excel, on a computer whose list separator is the comma:**\n\n| The file | What Excel saw |\n|---|---|\n| a comma | seven columns |\n| a `;` | **one column** with everything in it |\n| a `;`, with `sep=;` as the first line | seven columns |\n\nSo a file may begin with the line `sep=;`. It is a message to Excel, and no row of data. Read it, and take it away.\n\n**How do we find out the separator?** Do not count the commas in the first line alone, for they may be inside quotes. Try each candidate on several rows, and ask: **did all rows come out with one number of fields, and more than one?**\n\n```text\n;    4 4 4 4      all alike, and more than one: this is it\n,    1 2 1 3      no\n\\t    1 1 1 1      no\n```\n\n**And if two of them fit, or none?** Do not guess. Tell the person what you saw, and let them write a `--separator`. A file that is read wrongly is worse than one that is not read.\n\n**And better than every guess:** a supplier whom you know has a line in the settings: the separator, the encoding and the names of the columns. If something changes, stop and say so.'),
      `function countFields(line, separator) {                     // commas inside quotes do not count
  let count = 1, quoted = false;
  for (const c of line) {
    if (c === '"') quoted = !quoted;                        // "" turns twice: that is no change
    else if (c === separator && !quoted) count += 1;
  }
  return count;
}
function findSeparator(text) {
  let [first, ...lines] = text.split("\\n").map(line => line.replace("\\r", "")).filter(Boolean);
  if (first.startsWith("sep=")) return { separator: first[4], why: "the file says so" };
  const sample = [first, ...lines].slice(0, 20);
  const fits = [",", ";", "\\t"].filter(one => {
    const counts = new Set(sample.map(line => countFields(line, one)));
    return counts.size === 1 && !counts.has(1);
  });
  if (fits.length !== 1) throw new Error(\`I cannot tell the separator: \${fits.length} of 3 fit. Please say it\`);
  return { separator: fits[0], why: \`each row has \${countFields(first, fits[0])} fields\` };
}
console.log(findSeparator('id;item;price\\n1;House blend;92,50\\n2;"Decaf; 250 g";100,00\\n'));
console.log(findSeparator("sep=;\\nid;price\\n1;92,50"));
console.log(findSeparator('id,item\\n1,"Yirgacheffe, washed"\\n2,Decaf'));
for (const text of ["id\\n1\\n2", "a,b;c\\n1,2;3"]) { try { findSeparator(text); } catch (error) { console.log(error.message); } }`,
      B('خمّن البرنامج الفاصلة في ملف كل أسعاره مثل `92,50`. صار السعر 92، والباقي 50 في عمود الكمية.', 'The program guessed a comma, in a file where all prices looked like `92,50`. The price became 92, and the other 50 went into the column for the quantity.'), { run: 'js' }),
    L(B('الحروف خلف البايتات', 'The letters behind the bytes'),
      B('الملف على القرص بايتات، لا حروف. ومن كتبه اختار جدولاً يحوّل الحروف إلى بايتات. اليوم أكثر العالم على **UTF-8**. لكن برامج قديمة تكتب العربية بجدول **windows-1256**. والبايتات نفسها تُقرأ هكذا:\n\n```text\nbytes         D1 ED E3\nwindows-1256  ريم\nutf-8         ���           <- this order of bytes does not exist in UTF-8\n```\n\n**والعكس يحدث في Excel:** ملف UTF-8 سليم بلا علامة في أوله، فتحناه فظهر الاسم حروفاً لاتينية غريبة. والملف نفسه وفي أوله **BOM** ظهر سليماً. ‏BOM ثلاثة بايتات غير مرئية تقول «أنا UTF-8». غداً نكتبها، واليوم نحذفها حين نقرأ.\n\n**وأين تختبئ المشكلة؟** ‏`readFile(path, "utf8")` لا تشتكي أبداً. تضع `�` مكان كل بايت لا تفهمه، وتمضي. الاسم ضاع، ولن يعود. لذلك:\n\n```js\nnew TextDecoder("utf-8", { fatal: true }).decode(bytes)      // throws instead of inventing\n```\n\n**والترتيب مهم:** جرّب UTF-8 الصارم أولاً. إن نجح فهو هو، فيكاد يستحيل أن ينجح نص عربي قديم صدفة. وإن رمى خطأ فجرّب `windows-1256`. **ولا تعكس:** ‏`windows-1256` يقبل أي بايتات في الدنيا، ويعطيك شيئاً دائماً.\n\nولأنه يقبل أي شيء فهو ظن لا يقين: اكتب في التقرير أي ترميز استعملت، وانظر إلى أول اسم بعينك.',
        'On the disk a file is bytes, and not letters. Whoever wrote it chose a table that turns letters into bytes. Today most of the world is on **UTF-8**. But old programs write Arabic with the table **windows-1256**. And the same bytes are then read like this:\n\n```text\nbytes         D1 ED E3\nwindows-1256  three Arabic letters: the name Reem\nutf-8         ���           <- this order of bytes does not exist in UTF-8\n```\n\n**And the other way round happens in Excel:** we opened a sound UTF-8 file without a mark at its start, and the name came out as strange Latin letters. The same file with a **BOM** at its start was fine. The BOM is three invisible bytes that say “I am UTF-8”. Tomorrow we write them, and today we take them away when we read.\n\n**And where does the trouble hide?** `readFile(path, "utf8")` never complains. It puts a `�` in place of each byte that it does not understand, and goes on. The name is lost, and will not come back. So:\n\n```js\nnew TextDecoder("utf-8", { fatal: true }).decode(bytes)      // throws instead of inventing\n```\n\n**And the order matters:** try the strict UTF-8 first. If it works, that is it, for an old Arabic text almost never passes by chance. If it throws, try `windows-1256`. **And not the other way round:** `windows-1256` takes any bytes in the world, and always gives you something.\n\nAnd because it takes anything, it is a belief and no certainty: write into the report which encoding you used, and look at the first name with your own eyes.'),
      `function decode(bytes) {
  try { return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), encoding: "utf-8" }; }      // it takes the BOM away too
  catch { return { text: new TextDecoder("windows-1256").decode(bytes), encoding: "windows-1256, I believe" }; }
}
const old = new Uint8Array([0x31, 0x2c, 0xd1, 0xed, 0xe3]);                          // 1, a comma, and three letters from an old program
const modern = new TextEncoder().encode("\\uFEFF1,\\u0631\\u064a\\u0645");                // the same text in UTF-8, with a BOM

for (const bytes of [old, modern]) {
  const { text, encoding } = decode(bytes), codes = [...text].map(c => c.codePointAt(0).toString(16)).join(" ");
  console.log(\`\${bytes.length} bytes -> \${text.length} letters (\${encoding}): \${codes}\`);
}
const careless = new TextDecoder().decode(old);
console.log("careless:", [...careless].filter(c => c === "\\uFFFD").length, "letters are lost, and there was no error");
console.log("the wrong table never complains:", new TextDecoder("windows-1256").decode(modern).length, "letters instead of 5");`,
      B('قُرئ ملف العملاء القديم كـUTF-8 وحُفظ فوق نفسه. أربعة آلاف اسم صارت كلها علامات استفهام، ولا نسخة أخرى.', 'The old file of customers was read as UTF-8 and saved over itself. Four thousand names became question marks, and there was no other copy.'), { run: 'js' }),
    L(B('من صفوف إلى سجلات', 'From rows to records'),
      B('عندك صفوف من نصوص. والكود بعدها لا يريد `row[3]`، بل `sale.price`. الأسماء في السطر الأول. فيبدو الأمر سطراً واحداً، إلى أن ترى ما يأتي:\n\n```text\n" Item ", "PRICE", "price", "", "السعر"\n```\n\nمسافات، وحروف كبيرة، واسم مكرر، واسم فارغ، واسم بلغة أخرى. فاكتب **ما تقبله لكل حقل** في جدول:\n\n```js\nconst NAMES = { item: ["item", "product", "الصنف"], price: ["price", "unit price", "السعر"] };\n```\n\n**ثم ثلاثة أسئلة قبل أول صف:**\n\n1. أي حقل نحتاج إليه وليس في الملف؟ **قف.** لا معنى لألف سجل بلا سعر.\n2. هل وجد حقل عمودين؟ **قف.** أيهما السعر؟ لا تأخذ الأخير صدفة.\n3. وعمود لا نعرفه؟ اذكره وامضِ. قد يكون تغييراً مهماً عندهم.\n\n**وعدد الحقول في كل صف.** أقل أو أكثر من العناوين: هذا الصف مشكوك فيه كله، فقد انزلقت الأعمدة. لا تملأ الناقص بالفراغ وتسكت.\n\n**ورقم السطر مع كل سجل.** من سيصلح الملف يفتحه ويبحث عن السطر 318، لا عن «السجل رقم 311». احفظه وأنت تقرأ: الصف الذي فيه سطر جديد يزيح كل ما بعده.\n\n**والقيم تبقى نصوصاً اليوم.** تحويل `"1,840.00"` و`"٣"` و`"2/1/2027"` عمل غد، وله أخطاؤه.',
        'You have rows of texts. And the code after this does not want `row[3]`, but `sale.price`. The names are in the first line. So it looks like one line of code, until you see what arrives:\n\n```text\n" Item ", "PRICE", "price", "", "Unit price (SAR)"\n```\n\nSpaces, capital letters, a name that comes twice, an empty name, and a name in other words or in another language. So write down in a table **what you accept for each field**:\n\n```js\nconst NAMES = { item: ["item", "product"], price: ["price", "unit price"] };      // and the Arabic names too\n```\n\n**And then three questions before the first row:**\n\n1. Which field do we need that is not in the file? **Stop.** A thousand records without a price make no sense.\n2. Did a field find two columns? **Stop.** Which one is the price? Do not take the last one by chance.\n3. And a column that we do not know? Mention it and go on. It may be an important change on their side.\n\n**And the number of fields in each row.** With fewer or more than the header, the whole row is in doubt, for the columns may have slipped. Do not fill up what is missing with nothing and stay silent.\n\n**And the number of the line with each record.** Whoever repairs the file opens it and looks for line 318, and not for “record number 311”. Note it while you read: a row with a line break in it moves everything after it.\n\n**And the values stay texts today.** To turn `"1,840.00"`, `"2/1/2027"` or Arabic digits into numbers is the work of tomorrow, and it has mistakes of its own.'),
      `const NAMES = { id: ["id", "no"], item: ["item", "product"], price: ["price", "unit price"] };

function toRecords([header, ...rows], names, firstLine = 2) {
  const clean = header.map(name => name.trim().toLowerCase()), at = {}, problems = [];
  for (const [field, accepted] of Object.entries(names)) {
    const places = clean.flatMap((name, i) => accepted.includes(name) ? [i] : []);
    if (places.length === 0) throw new Error(\`I miss the column "\${field}". The file has: \${clean.join(", ")}\`);
    if (places.length > 1) throw new Error(\`two columns could be "\${field}": \${places.map(i => i + 1).join(" and ")}\`);
    at[field] = places[0];
  }
  const known = new Set(Object.values(at)), unknown = header.filter((_, i) => !known.has(i));
  const records = [];
  let line = firstLine;
  for (const row of rows) {
    if (row.length === header.length) records.push({ line, ...Object.fromEntries(Object.entries(at).map(([field, i]) => [field, row[i].trim()])) });
    else if (row.some(Boolean)) problems.push(\`line \${line}: \${row.length} fields, and not \${header.length}\`);
    line += 1 + row.join("").split("\\n").length - 1;        // a field with a line break takes two lines of the file
  }
  return { records, problems, unknown };
}
console.log(toRecords([[" No", "Product ", "Unit Price", "colour"], ["1", "House blend", "92", ""], ["2", "two\\nlines", "5", ""], ["3", "Decaf"], [""], ["4", "Gift box", "150", "red"]], NAMES));
for (const header of [["id", "item"], ["id", "item", "price", "PRICE"]]) { try { toRecords([header], NAMES); } catch (error) { console.log(error.message); } }`,
      B('أضاف المورّد عمود «السعر القديم» بجانب «السعر»، وسمّاه بالاسم نفسه. أخذ البرنامج الأخير، وهو القديم، ثلاثة أسابيع.', 'The supplier added the old price next to the price, under the same name. The program took the last one, which was the old, for three weeks.'), { run: 'js' }),
    L(B('هل وصل كله؟', 'Did all of it arrive?'),
      B('قرأت 1,204 سجلاً بلا خطأ. كم كان في الملف عند من أرسله؟ إن لم تعرف فأنت **تظن**.\n\n**ثلاثة أرقام تكشف أغلب ما يضيع:**\n\n| الرقم | يكشف |\n|---|---|\n| عدد الصفوف | ملف مقطوع، أو صفوف تُخطّيت بصمت |\n| مجموع المبالغ | عمود انزلق، أو رقم قُرئ خطأ |\n| أول صف وآخر صف | الحلقة التي تنسى الطرف |\n\nاطلبها من المرسل: سطر في البريد، أو صف أخير `TOTAL`. ويسمى **مجموع الضبط**. وإن لم يرسل شيئاً فاحسبها أنت، واعرضها على من يعرف: «384 صنفاً بمجموع 41,220 ريالاً، هل هذا معقول؟»\n\n**والصف `TOTAL` ليس بيعاً.** إن دخل مع البيانات تضاعف المجموع. افصله أولاً، ثم قارن به.\n\n**وكل صف له مصير واحد:**\n\n```text\nrows in the file  =  records  +  rejected  +  blank  +  header and total\n```\n\nإن لم تتساوَ الجهتان فصف ضاع بلا أن يقول أحد. هذا السطر أفضل اختبار في البرنامج كله.\n\n**ومتى تستعمل مكتبة؟** كتبت القارئ كي تفهمه. في عمل يومي خذ `csv-parse`: فيها الفاصل، والعناوين، والملفات الضخمة، وعمرها سنوات. **لكن الدرسين الثالث والرابع وهذا الدرس عملك أنت معها أيضاً.** لا توجد مكتبة تعرف كم صفاً أرسل المورّد.',
        'You read 1,204 records without an error. How many were in the file where it was sent? If you do not know, you **believe**.\n\n**Three numbers find most of what gets lost:**\n\n| The number | What it finds |\n|---|---|\n| how many rows | a file that was cut off, or rows that were skipped in silence |\n| the sum of the amounts | a column that slipped, or a number that was read wrongly |\n| the first row and the last | the loop that forgets the edge |\n\nAsk the sender for them: a line in the mail, or a last row `TOTAL`. This is called a **control total**. And if they send nothing, work them out yourself and show them to somebody who knows: “384 items with a sum of 41,220 riyals, does that sound right?”\n\n**And the row `TOTAL` is no sale.** If it goes in with the data, the sum is doubled. Take it out first, and then compare with it.\n\n**And each row has one fate:**\n\n```text\nrows in the file  =  records  +  rejected  +  blank  +  header and total\n```\n\nIf the two sides are not equal, a row got lost and nobody said so. This line is the best test of the whole program.\n\n**And when do you use a library?** You wrote the reader to understand it. For daily work take `csv-parse`: it has the separator, the header and the huge files, and it is years old. **But lessons three, four and this one stay your own work with it too.** No library knows how many rows the supplier sent.'),
      `import { parse } from "csv-parse/sync";                                     // npm install csv-parse

const text = 'id;item;sum\\n1;"Decaf; 250 g";320.50\\n2;House blend;1840.00\\n\\n3;Gift box\\nTOTAL;;2160.50\\n';
const rows = parse(text, { delimiter: ";", bom: true, relax_column_count: true, skip_empty_lines: false, info: true });      // info: with the number of the line

const count = { records: 0, rejected: 0, blank: 0, other: 1 }, problems = [];      // other: the header, and the total below
let sum = 0, control;
for (const { record, info } of rows.slice(1)) {
  if (record.every(field => field === "")) { count.blank += 1; continue; }
  if (record[0] === "TOTAL") { control = Math.round(Number(record[2]) * 100); count.other += 1; continue; }
  if (record.length !== 3) { count.rejected += 1; problems.push(\`line \${info.lines}: \${record.length} fields\`); continue; }
  count.records += 1;
  sum += Math.round(Number(record[2]) * 100);                               // halalas: whole numbers
}
console.log(count, problems);
console.log("rows:", rows.length, "=", Object.values(count).reduce((a, b) => a + b, 0), "| sum:", sum / 100, sum === control ? "= the control total" : \`and not \${control / 100}\`);
// { records: 2, rejected: 1, blank: 1, other: 2 } [ 'line 5: 2 fields' ]
// rows: 6 = 6 | sum: 2160.5 = the control total`,
      B('الحلقة `i < rows.length - 1` كانت تتخطى صف المجموع. ثم توقف المورّد عن إرسال المجموع، فصارت تتخطى آخر بيع كل يوم.', 'The loop `i < rows.length - 1` was there to skip the row with the total. Then the supplier stopped sending a total, and it skipped the last sale of each day.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('افتح أي ملف CSV عندك بمحرر نصوص لا ببرنامج جداول، واقرأ أول خمسة أسطر.', 'Open any CSV file of yours in a text editor, and not in a spreadsheet, and read the first five lines.', 'ما الفاصل؟ هل فيه اقتباس؟ برنامج الجداول يخفي هذا كله عنك.', 'What is the separator? Are there quotes? A spreadsheet hides all of this from you.'),
    P('احذف من دالة الدرس الأول السطر الذي يرمي خطأ في الآخر، وأعطها ملفاً مقطوعاً داخل اقتباس.', 'Take the line that throws at the end out of the function of lesson one, and give it a file that is cut off inside quotes.', 'كل ما بعد علامة الاقتباس صار حقلاً واحداً، وعدد الصفوف أقل، ولا كلمة.', 'Everything after the quotation mark became one field, there are fewer rows, and not a word about it.'),
    P('اكتب اسمك في ملف واحفظه من المفكرة (Notepad) مرتين: ‏UTF-8، ثم ANSI. واقرأ الاثنين بـ`decode`.', 'Write a name in Arabic letters into a file and save it from Notepad twice: as UTF-8, and then as ANSI. Read both with `decode`.', '‏ANSI هو جدول الجهاز: إن كانت لغته العربية فهو windows-1256، وإلا فلن تُحفظ الحروف أصلاً.', 'ANSI is the table of the computer: with Arabic as its language it is windows-1256, and otherwise the letters are not saved at all.'),
    P('أضف إلى مثال الدرس الرابع عمود `price` ثانياً، ثم عموداً اسمه فارغ.', 'Add a second column `price` to the example of lesson four, and then a column with an empty name.', 'الأول يوقف كل شيء، والثاني يُذكر فقط. هل توافق على الفرق؟', 'The first stops everything, and the second is only mentioned. Do you agree with the difference?'),
    P('احسب لملف عندك الأرقام الثلاثة: عدد الصفوف، والمجموع، وآخر صف. ثم قارنها بما يقوله برنامج الجداول.', 'Work out the three numbers for a file of yours: the rows, the sum, and the last row. Then compare them with what the spreadsheet says.', 'إن اختلف عدد الصفوف بواحد فابحث عن العناوين، أو عن سطر فارغ في الآخر.', 'If the rows differ by one, look for the header, or for an empty line at the end.'),
    P('اكتب «بطاقة مورّد» لملف يصلك كثيراً: الفاصل، والترميز، والأعمدة، والمجموع، ومن تتصل به.', 'Write a “card” for a file that often reaches you: the separator, the encoding, the columns, the total, and whom to call.', 'خمسة أسطر توفر على من بعدك ساعة. ضعها بجانب الكود.', 'Five lines that save the next person an hour. Put them next to the code.')
  ],
  drills: [
    D(B('اكتب `parseCsv(text, separator)` كاملة: تعيد قائمة صفوف. اقتباس، و`""`، وسطر جديد داخل اقتباس، و`\\r\\n` أو `\\n`، وسطر أخير بلا نهاية. علامة اقتباس في وسط حقل لم يبدأ بها حرف عادي. والسطر الفارغ صف فيه حقل فارغ واحد. ونص ينتهي داخل اقتباس يرمي خطأ فيه `"cut off"`.', 'Write the whole `parseCsv(text, separator)`: it returns a list of rows. Quotes, `""`, a line break inside quotes, `\\r\\n` or `\\n`, and a last line without an end. A quotation mark in the middle of a field that did not begin with one is an ordinary letter. An empty line is a row with one empty field. And a text that ends inside quotes throws an error with `"cut off"` in it.'),
      `function parseCsv(text, separator = ",") {
  return text.split("\\n").map(line => line.split(separator));
}`,
      { test: `expect(parseCsv("a,b\\r\\n1,2\\r\\n"), [["a", "b"], ["1", "2"]], "two rows, with the line ends of Windows");
expect(parseCsv('1,"Maha, Olaya","say ""hi"""'), [["1", "Maha, Olaya", 'say "hi"']], "quotes");
expect(parseCsv('"two\\nlines",x\\n3,'), [["two\\nlines", "x"], ["3", ""]], "a line break in a field, and an empty last field");
expect(parseCsv('a;"b;c"\\n"";""""', ";"), [["a", "b;c"], ["", '"']], "another separator, an empty quoted field, and a field that is one quotation mark");
expect(parseCsv('12" cup,5\\n\\nx'), [['12" cup', "5"], [""], ["x"]], "a quotation mark in the middle, and an empty line"); expect(parseCsv(""), [], "nothing");
let said = ""; try { parseCsv('a\\n"b'); } catch (error) { said = error.message; } assert(said.includes("cut off"), "a text that ends inside quotes");` },
      [B('متغير `quoted`، وفي كل حرف سؤال واحد: هل نحن داخل؟', 'A variable `quoted`, and one question at each letter: are we inside?'), B('داخل الاقتباس: علامة بعدها علامة تضيف واحدة وتتقدم خطوة، وغير ذلك تنهيه.', 'Inside quotes: a mark followed by a mark adds one and steps on, and otherwise it ends them.')],
      `function parseCsv(text, separator = ",") {
  const rows = [];
  let row = [], field = "", quoted = false;
  const endField = () => { row.push(field); field = ""; };
  const endRow = () => { endField(); rows.push(row); row = []; };
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') { field += '"'; i += 1; }
      else quoted = false;
    }
    else if (c === '"' && field === "") quoted = true;
    else if (c === separator) endField();
    else if (c === "\\n") endRow();
    else if (c !== "\\r") field += c;
  }
  if (quoted) throw new Error("the text was cut off inside quotes");
  if (field !== "" || row.length > 0) endRow();
  return rows;
}`),
    D(B('اكتب `findSeparator(text)`: تعيد `{ separator, text }`. إن كان أول سطر `sep=X` فالفاصل `X`، و`text` ما بعد ذلك السطر. وإلا جرّب `","` و`";"` و`"\\t"` على أول 20 سطراً غير فارغ: الصحيح من يعطي كل الأسطر العدد نفسه من الحقول، وأكثر من واحد. ما داخل الاقتباس لا يُعدّ. إن لم ينجح واحد بالضبط فأعد `separator: null` مع النص كما هو.', 'Write `findSeparator(text)`: it returns `{ separator, text }`. If the first line is `sep=X`, the separator is `X`, and `text` is what comes after that line. Otherwise try `","`, `";"` and `"\\t"` on the first 20 lines that are not empty: the right one gives all lines the same number of fields, and more than one. What is inside quotes does not count. If not exactly one fits, return `separator: null` with the text as it is.'),
      `function findSeparator(text) {
  const first = text.split("\\n")[0];
  return { separator: first.includes(";") ? ";" : ",", text };
}`,
      { test: `const of = text => findSeparator(text).separator;
expect([of("a,b\\n1,2"), of("a;b\\r\\n1;2\\r\\n"), of("a\\tb\\n1\\t2")], [",", ";", "\\t"], "the three");
expect(of("id;price\\n1;92,50\\n2;100,00"), ";", "a comma for the decimals: the header has none, so it does not fit");
expect(of('id,item\\n1,"a;b"\\n2,"c, d"'), ",", "separators inside quotes do not count");
expect(findSeparator("sep=;\\r\\nid;x\\r\\n1;2"), { separator: ";", text: "id;x\\r\\n1;2" }, "the line for Excel is taken away");
expect([of("id\\n1\\n2"), of("a,b;c\\n1,2;3"), of("")], [null, null, null], "one column, two that fit, and nothing");
expect(findSeparator("x\\n1"), { separator: null, text: "x\\n1" }, "the text comes back as it was"); expect(of("a,b\\n\\n1,2\\n"), ",", "empty lines do not count");
expect(of(["a,b", ...Array(19).fill("1,2"), "1,2,3"].join("\\n")), ",", "only the first 20 lines are asked");` },
      [B('دالة `count(line, separator)` تقلب `quoted` عند كل علامة اقتباس.', 'A function `count(line, separator)` that flips `quoted` at each quotation mark.'), B('اجمع الأعداد في `Set`: حجمها 1، وليس فيها 1.', 'Collect the counts in a `Set`: its size is 1, and there is no 1 in it.')],
      `function findSeparator(text) {
  const lines = text.split("\\n").map(line => line.replace("\\r", ""));
  if (lines[0].startsWith("sep=") && lines[0].length === 5) return { separator: lines[0][4], text: text.slice(text.indexOf("\\n") + 1) };
  const count = (line, separator) => {
    let n = 1, quoted = false;
    for (const c of line) {
      if (c === '"') quoted = !quoted;
      else if (c === separator && !quoted) n += 1;
    }
    return n;
  };
  const sample = lines.filter(Boolean).slice(0, 20);
  const fits = [",", ";", "\\t"].filter(separator => {
    const counts = new Set(sample.map(line => count(line, separator)));
    return counts.size === 1 && !counts.has(1);
  });
  return { separator: fits.length === 1 ? fits[0] : null, text };
}`),
    D(B('اكتب `decode(bytes)`: ‏`bytes` من نوع `Uint8Array`. أعد `{ text, encoding, sure }`. ‏UTF-8 الصارم أولاً: ‏`"utf-8"` و`sure: true`. وإلا `"windows-1256"` و`sure: false`. وإن بدأ الملف بالبايتين `FF FE` فهو `"utf-16le"` و`sure: true`. والنص بلا BOM في كل الأحوال.', 'Write `decode(bytes)`: `bytes` is a `Uint8Array`. Return `{ text, encoding, sure }`. The strict UTF-8 comes first: `"utf-8"` and `sure: true`. Otherwise `"windows-1256"` and `sure: false`. And if the file begins with the two bytes `FF FE`, it is `"utf-16le"` and `sure: true`. The text is without a BOM in every case.'),
      `function decode(bytes) {
  return { text: new TextDecoder().decode(bytes), encoding: "utf-8", sure: true };
}`,
      { test: `const bytes = text => new TextEncoder().encode(text), name = "\\u0631\\u064a\\u0645";
expect(decode(bytes(\`1,\${name}\`)), { text: \`1,\${name}\`, encoding: "utf-8", sure: true }, "UTF-8");
expect(decode(bytes(\`\\uFEFF1,\${name}\`)), { text: \`1,\${name}\`, encoding: "utf-8", sure: true }, "UTF-8 with a BOM");
expect(decode(new Uint8Array([0x31, 0x2c, 0xd1, 0xed, 0xe3])), { text: \`1,\${name}\`, encoding: "windows-1256", sure: false }, "the old table");
expect(decode(new Uint8Array([0xff, 0xfe, 0x31, 0, 0x2c, 0, 0x31, 0x06, 0x4a, 0x06, 0x45, 0x06])), { text: \`1,\${name}\`, encoding: "utf-16le", sure: true }, "Unicode text, as Excel calls it");
expect(decode(bytes("id,sum")), { text: "id,sum", encoding: "utf-8", sure: true }, "only digits and Latin letters"); expect(decode(new Uint8Array()).text, "", "an empty file");` },
      [B('افحص أول بايتين قبل كل شيء: ‏`bytes[0] === 0xff && bytes[1] === 0xfe`.', 'Check the first two bytes before all else: `bytes[0] === 0xff && bytes[1] === 0xfe`.'), B('‏`{ fatal: true }` داخل `try`، والباقي في `catch`. و`TextDecoder` تحذف BOM وحدها.', 'The `{ fatal: true }` goes into a `try`, and the rest into the `catch`. A `TextDecoder` takes the BOM away by itself.')],
      `function decode(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return { text: new TextDecoder("utf-16le").decode(bytes), encoding: "utf-16le", sure: true };
  try { return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), encoding: "utf-8", sure: true }; }
  catch { return { text: new TextDecoder("windows-1256").decode(bytes), encoding: "windows-1256", sure: false }; }
}`),
    D(B('اكتب `readHeader(header, names)`: ‏`names` مثل `{ price: ["price", "unit price"] }`. المقارنة بلا مسافات في الطرفين، وبلا فرق في حالة الأحرف، وعدة مسافات في الوسط كواحدة. أعد `{ at, unknown, errors }`: ‏`at` رقم العمود لكل حقل وُجد مرة واحدة، و`unknown` أسماء الأعمدة الباقية كما كُتبت (والفارغ `"column 3"`)، و`errors` مثل `"price: missing"` أو `"price: columns 2, 4"` بترتيب `names`.', 'Write `readHeader(header, names)`: `names` is for example `{ price: ["price", "unit price"] }`. Compare without spaces at the ends, without a difference for capital letters, and with several spaces in the middle as one. Return `{ at, unknown, errors }`: `at` is the number of the column for each field that was found once, `unknown` has the names of the other columns as they were written (an empty one is `"column 3"`), and `errors` has for example `"price: missing"` or `"price: columns 2, 4"`, in the order of `names`.'),
      `function readHeader(header, names) {
  const at = {};
  for (const field of Object.keys(names)) at[field] = header.indexOf(field);
  return { at, unknown: [], errors: [] };
}`,
      { test: `const NAMES = { id: ["id", "no"], item: ["item", "product"], price: ["price", "unit price"] };
expect(readHeader(["id", "item", "price"], NAMES), { at: { id: 0, item: 1, price: 2 }, unknown: [], errors: [] }, "the plain case");
expect(readHeader([" Unit   PRICE ", "No", "Colour", "", "Product"], NAMES), { at: { id: 1, item: 4, price: 0 }, unknown: ["Colour", "column 4"], errors: [] }, "other names, in another order");
expect(readHeader(["id", "price", "item", "Price"], NAMES), { at: { id: 0, item: 2 }, unknown: [], errors: ["price: columns 2, 4"] }, "two columns for one field: neither of them is unknown");
expect(readHeader(["product"], NAMES), { at: { item: 0 }, unknown: [], errors: ["id: missing", "price: missing"] }, "two are missing");
expect(readHeader(["constructor"], NAMES).unknown, ["constructor"], "a name from Object");` },
      [B('لتوحيد المسافات بلا أدوات جديدة: ‏`name.split(" ").filter(Boolean).join(" ")`.', 'To even out the spaces without new tools: `name.split(" ").filter(Boolean).join(" ")`.'), B('لكل حقل اجمع أرقام أعمدته كلها، ثم انظر إلى العدد: 0 أو 1 أو أكثر.', 'For each field collect the numbers of all its columns, and then look at how many there are: 0, 1 or more.')],
      `function readHeader(header, names) {
  const plain = name => name.toLowerCase().split(" ").filter(Boolean).join(" ");
  const at = {}, errors = [], used = new Set();
  for (const [field, accepted] of Object.entries(names)) {
    const places = header.flatMap((name, i) => accepted.includes(plain(name)) ? [i] : []);
    for (const i of places) used.add(i);
    if (places.length === 1) at[field] = places[0];
    else errors.push(places.length === 0 ? \`\${field}: missing\` : \`\${field}: columns \${places.map(i => i + 1).join(", ")}\`);
  }
  const unknown = header.flatMap((name, i) => used.has(i) ? [] : [name.trim() === "" ? \`column \${i + 1}\` : name]);
  return { at, unknown, errors };
}`),
    D(B('اكتب `balance(rows, { width, sumAt })`: ‏`rows` صفوف بلا عناوين، وآخر صف غير فارغ قد يكون `["TOTAL", …]` ومجموعه في العمود `sumAt`. أعد `{ records, blank, rejected, sum, control, ok }`: الثلاثة الأولى أعداد. المرفوض صف عدد حقوله ليس `width` أو مبلغه ليس رقماً. ‏`sum` مجموع السليم بالهللات، و`control` مثله من صف المجموع أو `null`. و`ok`: لا مرفوض، والمجموعان متساويان إن وُجد `control`.', 'Write `balance(rows, { width, sumAt })`: `rows` has no header, and its last row that is not blank may be `["TOTAL", …]` with its sum in the column `sumAt`. Return `{ records, blank, rejected, sum, control, ok }`: the first three are counts. A rejected row has a number of fields that is not `width`, or an amount that is no number. `sum` is the sum of the good ones in halalas, and `control` the same from the row with the total, or `null`. And `ok`: nothing is rejected, and the two sums are equal if there is a `control`.'),
      `function balance(rows, { width, sumAt }) {
  let sum = 0;
  for (const row of rows) sum += Number(row[sumAt]);
  return { records: rows.length, blank: 0, rejected: 0, sum, control: null, ok: true };
}`,
      { test: `const how = { width: 3, sumAt: 2 }, a = ["1", "Decaf", "320.50"], b = ["2", "House blend", "1840.10"];
expect(balance([a, b, ["TOTAL", "", "2160.60"]], how), { records: 2, blank: 0, rejected: 0, sum: 216060, control: 216060, ok: true }, "all is well");
expect(balance([a, b], how), { records: 2, blank: 0, rejected: 0, sum: 216060, control: null, ok: true }, "without a total: the last sale counts too");
expect(balance([a, [""], b, ["TOTAL", "", "2160.50"], ["", "", ""]], how), { records: 2, blank: 2, rejected: 0, sum: 216060, control: 216050, ok: false }, "ten halalas are missing");
expect(balance([a, ["3", "Gift box"], ["4", "Cup", ""], ["5", "Mug", "ten"], ["TOTAL", "", "320.50"]], how), { records: 1, blank: 0, rejected: 3, sum: 32050, control: 32050, ok: false }, "three are rejected");
expect(balance([["TOTAL", "a product with that name", "5.00"], a], how), { records: 2, blank: 0, rejected: 0, sum: 32550, control: null, ok: true }, "TOTAL in the middle is a product");
expect(balance([["1", "x", "0.10"], ["2", "x", "0.20"]], how).sum, 30, "halalas are whole numbers"); expect(balance([], how), { records: 0, blank: 0, rejected: 0, sum: 0, control: null, ok: true }, "nothing");` },
      [B('جد رقم آخر صف غير فارغ أولاً: ‏`rows.findLastIndex(row => row.some(Boolean))`.', 'Find the last row that is not blank first: `rows.findLastIndex(row => row.some(Boolean))`.'), B('‏`Number("")` صفر، فاسأل عن النص الفارغ قبله.', '`Number("")` is zero, so ask for the empty text before that.')],
      `function balance(rows, { width, sumAt }) {
  const halalas = text => (text ?? "").trim() === "" ? NaN : Math.round(Number(text) * 100);
  const last = rows.findLastIndex(row => row.some(Boolean));
  const out = { records: 0, blank: 0, rejected: 0, sum: 0, control: null, ok: false };
  rows.forEach((row, i) => {
    if (!row.some(Boolean)) { out.blank += 1; return; }
    const amount = halalas(row[sumAt]);
    if (i === last && row[0] === "TOTAL") { out.control = amount; return; }
    if (row.length !== width || Number.isNaN(amount)) { out.rejected += 1; return; }
    out.records += 1;
    out.sum += amount;
  });
  out.ok = out.rejected === 0 && (out.control === null || out.control === out.sum);
  return out;
}`)
  ],
  code: [
    C(B('‏csv.mjs: قارئ CSV صغير بلا حزم', 'csv.mjs: a small reader for CSV without packages'), `// csv.mjs      const { records, problems, notes } = await readCsv("supplier.csv", { names: { id: ["id", "no"], price: ["price"] } });
// The values stay texts. Each record knows its line in the file.
import { readFile } from "node:fs/promises";

export function decode(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe) return { text: new TextDecoder("utf-16le").decode(bytes), encoding: "utf-16le" };
  try { return { text: new TextDecoder("utf-8", { fatal: true }).decode(bytes), encoding: "utf-8" }; }
  catch { return { text: new TextDecoder("windows-1256").decode(bytes), encoding: "windows-1256, I believe: look at a name" }; }
}
export function parseCsv(text, separator = ",", firstLine = 1) {          // [{ line, fields }]
  const rows = [];
  let fields = [], field = "", quoted = false, line = firstLine, start = firstLine;
  const endRow = () => { fields.push(field); rows.push({ line: start, fields }); fields = []; field = ""; };
  for (let i = 0; i < text.length; i += 1) {
    const c = text[i];
    if (c === "\\n") line += 1;
    if (quoted) {
      if (c !== '"') field += c;
      else if (text[i + 1] === '"') { field += '"'; i += 1; }
      else quoted = false;
    }
    else if (c === '"' && field === "") quoted = true;
    else if (c === separator) { fields.push(field); field = ""; }
    else if (c === "\\n") { endRow(); start = line; }
    else if (c !== "\\r") field += c;
  }
  if (quoted) throw new Error(\`the row in line \${start} ends inside quotes: the file was cut off\`);
  if (field !== "" || fields.length > 0) endRow();
  return rows;
}
function findSeparator(text) {
  const count = (line, separator) => { let n = 1, quoted = false; for (const c of line) { if (c === '"') quoted = !quoted; else if (c === separator && !quoted) n += 1; } return n; };
  const sample = text.split("\\n").map(line => line.replace("\\r", "")).filter(Boolean).slice(0, 20);
  const fits = [",", ";", "\\t"].filter(one => { const counts = new Set(sample.map(line => count(line, one))); return counts.size === 1 && !counts.has(1); });
  if (fits.length !== 1) throw new Error("I cannot tell the separator. Please say it: { separator: \\";\\" }");
  return fits[0];
}
export async function readCsv(path, { names, separator }) {
  let { text, encoding } = decode(await readFile(path)), firstLine = 1;
  if (text.startsWith("sep=")) { separator ??= text[4]; text = text.slice(text.indexOf("\\n") + 1); firstLine = 2; }
  separator ??= findSeparator(text);
  const [header, ...rows] = parseCsv(text, separator, firstLine);
  if (!header) throw new Error("the file is empty");

  const plain = header.fields.map(name => name.toLowerCase().split(" ").filter(Boolean).join(" ")), at = {};
  for (const [field, accepted] of Object.entries(names)) {
    const places = plain.flatMap((name, i) => accepted.includes(name) ? [i] : []);
    if (places.length !== 1) throw new Error(places.length === 0 ? \`I miss the column "\${field}". There are: \${plain.join(", ")}\` : \`columns \${places.map(i => i + 1).join(" and ")} could both be "\${field}"\`);
    at[field] = places[0];
  }
  const used = new Set(Object.values(at)), records = [], problems = [];
  let blank = 0;
  for (const { line, fields } of rows) {
    if (!fields.some(field => field.trim())) blank += 1;
    else if (fields.length !== header.fields.length) problems.push({ line, why: \`\${fields.length} fields, and not \${header.fields.length}\` });
    else records.push({ line, ...Object.fromEntries(Object.entries(at).map(([field, i]) => [field, fields[i].trim()])) });
  }
  return { records, problems, notes: { encoding, separator, rows: rows.length, blank, unknown: header.fields.filter((_, i) => !used.has(i)) } };
}

if (import.meta.main) {                                                  // node csv.mjs: a short trial
  const { mkdtemp, rm, writeFile } = await import("node:fs/promises"), { tmpdir } = await import("node:os"), { join } = await import("node:path");
  const folder = await mkdtemp(join(tmpdir(), "csv-")), path = join(folder, "trial.csv");
  await writeFile(path, '\\uFEFFsep=;\\r\\nNo;Product;Unit  Price;colour\\r\\n1;"Decaf; 250 g";92,50;\\r\\n2;"two\\nlines";5;\\r\\n\\r\\n3;Mug\\r\\n4;Gift box;150;red');
  console.log(await readCsv(path, { names: { id: ["id", "no"], item: ["item", "product"], price: ["price", "unit price"] } }));
  await rm(folder, { recursive: true });
}`, { node: 1 })
  ],
  words: [
    W('delimiter', 'العلامة التي تفصل بين الحقول', 'the sign that separates the fields', 'The delimiter here is a semicolon.'),
    W('quoted field', 'حقل بين علامتي اقتباس، وقد تكون فيه فواصل', 'a field in quotation marks, which may have commas in it', 'A quoted field can hold a line break.'),
    W('BOM', 'ثلاثة بايتات غير مرئية في أول الملف تقول إنه UTF-8', 'three invisible bytes at the start that say the file is UTF-8', 'Excel needs the BOM to read Arabic names.'),
    W('header row', 'الصف الأول الذي فيه أسماء الأعمدة', 'the first row, which has the names of the columns', 'The header row has a name that comes twice.'),
    W('control total', 'مجموع يرسله المصدر لنتأكد أن كل شيء وصل', 'a sum from the sender, to check that all of it arrived', 'Our sum is not the control total.'),
    W('truncated', 'مقطوع قبل نهايته', 'cut off before its end', 'The file is truncated: it ends inside quotes.')
  ],
  read: [
    R('RFC 4180: Common Format for CSV Files', 'https://www.rfc-editor.org/rfc/rfc4180', 'القسم الثاني وحده: سبع قواعد في صفحة. قارنها بدالتك.', 'Only section 2: seven rules on one page. Compare them with your function.'),
    R('csv-parse: Options', 'https://csv.js.org/parse/options/', 'اقرأ أسماء الخيارات، وابحث عن خمسة كتبتها اليوم بيدك.', 'Read the names of the options, and find five that you wrote by hand today.')
  ],
  challenge: B('اطلب من ثلاثة أشخاص أن يصدّروا الجدول نفسه إلى CSV، كل واحد من جهازه وبرنامجه. اقرأ الملفات الثلاثة بالقالب **بلا أن تغيّر فيها حرفاً**. واكتب لكل ملف: الفاصل، والترميز، ونهاية السطر، وما فاجأك. ثم أضف إلى القالب اختباراً لكل مفاجأة، كي لا تفاجئك مرتين.',
        'Ask three people to export the same table as CSV, each from their own computer and program. Read the three files with the template **without changing a letter in them**. Write down for each: the separator, the encoding, the line ends, and what surprised you. Then add a test to the template for each surprise, so that none surprises you twice.'),
  quiz: [
    T(B('ماذا يُطبع؟\n\n```js\nconst line = \'7,"Maha, Olaya",230\';\nconsole.log(line.split(",").length);\n```', 'What is printed?\n\n```js\nconst line = \'7,"Maha, Olaya",230\';\nconsole.log(line.split(",").length);\n```'), ['4'], B('الفاصلة داخل الاقتباس قُطعت أيضاً، فانزلق المبلغ إلى العمود الرابع.', 'The comma inside the quotes was cut too, so the amount slipped into the fourth column.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst bytes = new Uint8Array([0xd1, 0xed, 0xe3]);\nconst text = new TextDecoder().decode(bytes);\nconsole.log(text.includes("\\uFFFD"));\n```', 'What is printed?\n\n```js\nconst bytes = new Uint8Array([0xd1, 0xed, 0xe3]);\nconst text = new TextDecoder().decode(bytes);\nconsole.log(text.includes("\\uFFFD"));\n```'), ['true'], B('بايتات جدول قديم قُرئت كـUTF-8. الحروف ضاعت، ولم يُرمَ خطأ.', 'The bytes of an old table were read as UTF-8. The letters are lost, and no error was thrown.'), {}),
    T(B('علامة اقتباس داخل حقل محاط باقتباس: كم مرة تُكتب؟ اكتب الرقم.', 'A quotation mark inside a quoted field: how many times is it written? Write the digit.'), ['2'], B('علامة واحدة تعني أن الحقل انتهى. لذلك نكتبها اثنتين.', 'A single one means that the field has ended. That is why we write two of them.'), {}),
    Q(B('أول سطر في الملف `sep=;`. ما هو؟', 'The first line of the file is `sep=;`. What is it?'), [
      B('رسالة إلى Excel، نحذفها', 'a message to Excel, which we take away'),
      B('اسم أول عمود في الجدول كله', 'the name of the first column in the whole table'),
      B('علامة على ملف تالف', 'a sign that the file is broken'),
      B('صف بيانات بلا قيمة', 'a row of data without a value')
    ], B('تقول له أي فاصل يستعمل. ونستفيد منها نحن أيضاً.', 'It tells Excel which separator to use. And we can make use of it too.')),
    Q(B('لماذا نجرّب UTF-8 الصارم قبل windows-1256؟', 'Why do we try the strict UTF-8 before windows-1256?'), [
      B('الثاني يقبل أي بايتات', 'the second takes any bytes at all'),
      B('الأول أسرع في القراءة', 'the first is faster to read'),
      B('الثاني لا يعرف الأرقام', 'the second does not know digits'),
      B('الأول يصلح الحروف الناقصة', 'the first repairs missing letters')
    ], B('لو بدأنا به لنجح دائماً، وأعطانا نصاً خاطئاً بلا كلمة.', 'If we began with it, it would always work, and give us a wrong text without a word.')),
    Q(B('في الملف عمودان اسمهما `price`. ماذا يفعل البرنامج؟', 'The file has two columns called `price`. What does the program do?'), [
      B('يقف ويذكر رقميهما', 'it stops and names both numbers'),
      B('يأخذ الأخير منهما', 'it takes the last one of them'),
      B('يأخذ الأكبر في كل صف', 'it takes the larger one in each row'),
      B('يجمعهما في عمود واحد', 'it adds them up into one column')
    ], B('لا يعرف الكود أيهما السعر. إنسان ينظر دقيقة، وينتهي الشك.', 'The code does not know which is the price. A person looks for a minute, and the doubt is over.')),
    Q(B('صف فيه ثلاثة حقول، والعناوين أربعة. ما الصواب؟', 'A row has three fields, and the header four. What is right?'), [
      B('يُرفض ويُذكر رقم سطره', 'it is rejected, and its line is named'),
      B('يُملأ الرابع بالفراغ', 'the fourth is filled with nothing'),
      B('يُحذف بلا كلام', 'it is deleted without a word'),
      B('يُضاف إلى الصف الذي قبله', 'it is joined to the row before it')
    ], B('لا نعرف أي حقل هو الناقص، فقد انزلقت كل القيم بعده.', 'We do not know which field is missing, and all values after it may have slipped.')),
    Q(B('المجموع عندك يساوي ضعف مجموع المورّد بالضبط. ما السبب غالباً؟', 'Your sum is exactly twice that of the supplier. What is the reason, most likely?'), [
      B('دخل صف المجموع مع البيانات', 'the row with the total went in with the data'),
      B('الترميز خاطئ في الأسماء', 'the encoding of the names is wrong'),
      B('الفاصل هو `;`', 'the separator is a `;`'),
      B('الضريبة محسوبة مرتين', 'the VAT was counted two times')
    ], B('كل المبالغ، ثم مجموعها فوقها: الضعف تماماً. افصله أولاً.', 'All the amounts, and then their sum on top: exactly twice. Take it out first.')),
    O(B('رتّب قراءة ملف من مورّد.', 'Put in order how a file of a supplier is read.'), [
      B('قراءة البايتات', 'reading the bytes'),
      B('معرفة الترميز', 'finding out the encoding'),
      B('معرفة الفاصل', 'finding out the separator'),
      B('تقسيمه إلى صفوف وحقول', 'splitting it into rows and fields'),
      B('مطابقة العناوين', 'matching the header'),
      B('صنع السجلات', 'making the records'),
      B('مقارنة العدد والمجموع', 'comparing the count and the sum')
    ], B('كل خطوة تحتاج إلى التي قبلها. لا فاصل قبل أن توجد حروف.', 'Each step needs the one before it. There is no separator before there are letters.'))
  ]
};
