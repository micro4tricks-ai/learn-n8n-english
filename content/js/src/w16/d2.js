// JavaScript week 16, day 2 — where is the file? The folder you stand in and the folder of the program, building and taking apart paths, names made from what people type, names that climb out of a folder, and finding files.
// Checked 2027-01-02 in Node 24 on Windows 11; the Linux side is shown with path.posix, which works the same on every computer.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أين الملف؟', 'Where is the file?'),
  goal: B('تكتب برنامجاً يجد ملفاته من أي مكان شُغّل، وتصنع اسم ملف آمناً من كلام الناس، وتمنع اسماً يخرج من مجلده.',
        'You write a program that finds its files wherever it is started, make a safe file name from what people type, and stop a name that climbs out of its folder.'),
  learn: [
    L(B('لكلمة «هنا» معنيان', 'There are two kinds of “here”'),
      B('كتب سامي `readFile("orders.csv")`. عنده يعمل. وفي الليل شغّله مجدول المهام، فجاء `ENOENT`. الملف في مكانه، فماذا تغيّر؟ **المكان الذي يقف فيه البرنامج.**\n\n| «هنا» | كيف تعرفه | من يحدده |\n| --- | --- | --- |\n| المجلد الذي تقف فيه | `process.cwd()` | **من شغّل البرنامج**، ومن أين |\n| مجلد الملف نفسه | `import.meta.dirname` | أنت، حين حفظت الملف |\n\nاسم بلا بداية، مثل `"orders.csv"`، يُحسب دائماً من الأول:\n\n```text\nC:\\shop> node report.mjs                 looks for  C:\\shop\\orders.csv\nC:\\>     node shop\\report.mjs            looks for  C:\\orders.csv          <- ENOENT\n```\n\n**والقاعدة سهلة:**\n\n- **ملف من البرنامج** (قالب، إعداد، قاعدة بيانات صغيرة): ابنِ مساره من مكان البرنامج.\n- **ملف من المستخدم** (كتب اسمه في الأمر): اتركه يُحسب من حيث يقف، فهذا ما يقصده.\n\n```js\nimport { join, resolve } from "node:path";\n\nconst template = join(import.meta.dirname, "templates", "report.txt");     // ours\nconst input = resolve(process.argv[2] ?? "orders.csv");                    // theirs, now as a full path\n```\n\n**واكتب المسار الكامل في رسالة الخطأ.** ‏`I cannot find C:\\orders.csv` تحل المشكلة في خمس ثوانٍ. و`I cannot find orders.csv` تضيّع ساعة، لأن الملف أمامك.',
        'Sami wrote `readFile("orders.csv")`. At Sami\'s desk it works. At night the scheduler ran it, and an `ENOENT` came. The file is in its place, so what changed? **The place where the program stands.**\n\n| “Here” | How you find out | Who decides |\n| --- | --- | --- |\n| the folder you stand in | `process.cwd()` | **whoever started the program**, and from where |\n| the folder of the file itself | `import.meta.dirname` | you, when you saved the file |\n\nA name without a beginning, such as `"orders.csv"`, is always worked out from the first one:\n\n```text\nC:\\shop> node report.mjs                 looks for  C:\\shop\\orders.csv\nC:\\>     node shop\\report.mjs            looks for  C:\\orders.csv          <- ENOENT\n```\n\n**And the rule is easy:**\n\n- **A file of the program** (a template, a setting, a small database): build its path from the place of the program.\n- **A file of the user** (who typed its name in the command): let it be worked out from where they stand, as that is what they mean.\n\n```js\nimport { join, resolve } from "node:path";\n\nconst template = join(import.meta.dirname, "templates", "report.txt");     // ours\nconst input = resolve(process.argv[2] ?? "orders.csv");                    // theirs, now as a full path\n```\n\n**And write the full path into the error message.** `I cannot find C:\\orders.csv` solves the problem in five seconds. `I cannot find orders.csv` costs an hour, as the file is right there in front of you.'),
      `import { join, resolve, relative } from "node:path";
import { mkdirSync } from "node:fs";

const start = process.cwd();
console.log("same folder now:", start === import.meta.dirname);

mkdirSync("night", { recursive: true });
process.chdir("night");                                         // as if somebody started us from another folder
console.log("same folder now:", process.cwd() === import.meta.dirname);

console.log("orders.csv     :", relative(start, resolve("orders.csv")));                          // follows the person
console.log("from the file  :", relative(start, join(import.meta.dirname, "orders.csv")));          // stays with the program`,
      B('أصلحت الخطأ بكتابة `C:\\Users\\Sami\\orders.csv` في الكود. يعمل الآن من كل مكان، على جهاز سامي وحده.', 'You repaired the error by writing `C:\\Users\\Sami\\orders.csv` into the code. Now it works from everywhere, on Sami\'s computer only.'), { node: 1 }),
    L(B('ابنِ المسار ولا تلصقه', 'Build a path, and do not glue it'),
      B('لصق النصوص يخطئ في الشرطة: تنقص، أو تتكرر، أو تكون من النوع الخطأ. ‏Windows يكتب `\\`، وكل ما عداه يكتب `/`. الوحدة `node:path` تعرف ذلك:\n\n| الدالة | المثال | الناتج |\n| --- | --- | --- |\n| `join` | `join("reports", "2027", "january.txt")` | تلصق بالشرطة الصحيحة |\n| `resolve` | `resolve("january.txt")` | مسار كامل من حيث تقف |\n| `relative` | `relative("/shop", "/shop/in/a.csv")` | `in/a.csv`: ما يُكتب للناس |\n| `dirname` | `dirname("/shop/a.csv")` | `/shop` |\n| `basename` | `basename("/shop/a.csv", ".csv")` | `a` |\n| `extname` | `extname("photo.final.JPG")` | `.JPG`، كما كُتبت |\n| `parse` | `parse("/shop/a.csv")` | كل الأجزاء في كائن واحد |\n\n**ولا واحدة منها تلمس القرص.** هي دوال نصوص فقط. ‏`join("no", "such.txt")` تعمل، والملف غير موجود.\n\n**والفرق بين `join` و`resolve` مهم حين يبدأ الجزء الثاني بشرطة:**\n\n```text\njoin("/data", "/etc/hosts")        /data/etc/hosts\nresolve("/data", "/etc/hosts")     /etc/hosts              <- the second one wins, and /data is gone\n```\n\n‏`resolve` تفهمها كأنك قلت: اذهب إلى `/data`، ثم اذهب إلى `/etc/hosts`.\n\n**وفي Node تعمل `/` في Windows أيضاً،** فيمكنك أن تكتب `"in/a.csv"` في الكود في كل مكان. لكن ما **يعود إليك** من Windows فيه `\\`. فلا تقسّم مساراً بـ`split("/")` أبداً.\n\n**ونصيحة في الكود:** النص `"C:\\new"` ليس ما تظن: `\\n` سطر جديد. اكتب `"C:/new"`، أو اترك `join` تبنيه.',
        'Gluing texts goes wrong at the slash: it is missing, or there twice, or of the wrong kind. Windows writes `\\`, and all others write `/`. The module `node:path` knows that:\n\n| The function | An example | What comes out |\n| --- | --- | --- |\n| `join` | `join("reports", "2027", "january.txt")` | joined with the right slash |\n| `resolve` | `resolve("january.txt")` | a full path, from where you stand |\n| `relative` | `relative("/shop", "/shop/in/a.csv")` | `in/a.csv`: what you write for people |\n| `dirname` | `dirname("/shop/a.csv")` | `/shop` |\n| `basename` | `basename("/shop/a.csv", ".csv")` | `a` |\n| `extname` | `extname("photo.final.JPG")` | `.JPG`, as it was written |\n| `parse` | `parse("/shop/a.csv")` | all parts in one object |\n\n**And none of them touches the disk.** They work on texts, and that is all. `join("no", "such.txt")` works, and there is no such file.\n\n**And the difference between `join` and `resolve` matters when the second part begins with a slash:**\n\n```text\njoin("/data", "/etc/hosts")        /data/etc/hosts\nresolve("/data", "/etc/hosts")     /etc/hosts              <- the second one wins, and /data is gone\n```\n\n`resolve` takes it as if you said: go to `/data`, and then go to `/etc/hosts`.\n\n**And in Node the `/` works on Windows too,** so you can write `"in/a.csv"` in your code everywhere. But what **comes back** from Windows has `\\` in it. So never cut a path with `split("/")`.\n\n**And a tip for your code:** the text `"C:\\new"` is not what you think: `\\n` is a new line. Write `"C:/new"`, or let `join` build it.'),
      `import { posix, win32 } from "node:path";          // both kinds, to compare them; in your programs import from "node:path"

console.log(posix.join("reports", "2027", "january.txt"), "|", win32.join("reports", "2027", "january.txt"));
console.log(posix.join("reports/", "/2027"), "|", posix.join("reports", "..", "orders.csv"));
console.log(posix.join("/data", "/etc/hosts"), "|", posix.resolve("/data", "/etc/hosts"));
console.log(posix.relative("/shop", "/shop/in/a.csv"), "|", posix.relative("/shop/reports", "/shop/in/a.csv"));

const { dir, name, ext } = win32.parse("C:\\\\shop\\\\in\\\\orders.december.CSV");
console.log(dir, "|", name, "|", ext.toLowerCase());
console.log("C:\\\\shop\\\\in\\\\a.csv".split("/").length, "part: nothing was cut");`,
      B('‏`folder + name` حيث `folder` هي `"reports"`. لا خطأ، وصار عندك ملف اسمه `reportsjanuary.txt` بجوار المجلد.', '`folder + name`, where `folder` is `"reports"`. There is no error, and you have a file called `reportsjanuary.txt` next to the folder.'), { node: 1 }),
    L(B('اسم ملف من كلام الناس', 'A file name from what people type'),
      B('تحفظ سارة فاتورة لكل عميل، والاسم من الاسم: ‏`Reem.txt`. ثم جاء عميل اسمه `Abu Ali / Jeddah?`، فتوقف البرنامج: الشرطة مجلد، و`?` ممنوعة.\n\n**ما لا يُسمح به في Windows:**\n\n- **تسعة حروف:** ‏`\\ / : * ? " < > |`. وفي Linux الشرطة `/` وحدها.\n- **نقطة أو مسافة في الآخر.** ‏Node يستطيع أن يصنع ملفاً اسمه `report.`، ثم لا يستطيع مستكشف الملفات أن يفتحه أو يحذفه.\n- **أسماء محجوزة** من أيام قديمة: ‏`CON` و`NUL` و`PRN` و`AUX` و`COM1` و`LPT1`.\n- **اسم طويل:** أكثر من 255 حرفاً. وفي Linux الحد بالبايتات، فالعربي نصف ذلك تقريباً.\n\n**والعربية والمسافات مسموحة في الاثنين.** لا تحذف حروف الناس.\n\n```js\nconst BAD = \'\\\\/:*?"<>|\';\n\nfunction safeName(text, id) {\n  const clean = [...text].map(letter => BAD.includes(letter) || letter < " " ? " " : letter).join("");\n  const short = clean.split(" ").filter(Boolean).join(" ").slice(0, 60);\n  return `${id} ${short}`.trim();\n}\n```\n\n**والأهم هو `id` في الأول.** بدونه:\n\n- عميلان اسمهما `Reem` يكتب أحدهما فوق الآخر.\n- ‏`Reem` و`reem` اسمان في Linux، **وملف واحد في Windows وMac.**\n- اسم كله علامات يصير فارغاً، و`NUL` يبقى `NUL`. ومع الرقم يصير `1007 NUL`، وهو مسموح.\n\n**فالقاعدة:** الرقم يميّز، والاسم للناس فقط. ولا تقرأ بيانات من اسم ملف إن كان لك مكان آخر.',
        'Sara saves an invoice for each customer, and calls the file by the name: `Reem.txt`. Then a customer called `Abu Ali / Jeddah?` came, and the program stopped: the slash is a folder, and a `?` is not allowed.\n\n**What Windows does not allow:**\n\n- **Nine letters:** `\\ / : * ? " < > |`. On Linux it is only the `/`.\n- **A dot or a space at the end.** Node can make a file called `report.`, and then the file explorer can neither open nor delete it.\n- **Reserved names** from old days: `CON`, `NUL`, `PRN`, `AUX`, `COM1` and `LPT1`.\n- **A long name:** over 255 letters. On Linux the limit is in bytes, so for Arabic it is about half of that.\n\n**And Arabic and spaces are allowed on both.** Do not take away the letters of people.\n\n```js\nconst BAD = \'\\\\/:*?"<>|\';\n\nfunction safeName(text, id) {\n  const clean = [...text].map(letter => BAD.includes(letter) || letter < " " ? " " : letter).join("");\n  const short = clean.split(" ").filter(Boolean).join(" ").slice(0, 60);\n  return `${id} ${short}`.trim();\n}\n```\n\n**And what matters most is the `id` in front.** Without it:\n\n- of two customers called `Reem`, one is written over the other.\n- `Reem` and `reem` are two names on Linux, **and one file on Windows and Mac.**\n- a name that is all signs becomes empty, and `NUL` stays `NUL`. With the number it is `1007 NUL`, and that is allowed.\n\n**So the rule is:** the number tells them apart, and the name is only for people. And do not read data out of a file name if you have it in another place.'),
      `const BAD = '\\\\/:*?"<>|';

function safeName(text, id) {
  const clean = [...text].map(letter => BAD.includes(letter) || letter < " " ? " " : letter).join("");
  const short = clean.split(" ").filter(Boolean).join(" ").slice(0, 60);
  return \`\${id} \${short}\`.trim();
}

const customers = [[1001, "Reem"], [1002, "reem"], [1003, "Abu Ali / Jeddah?"], [1004, "???"], [1005, "NUL"], [1006, "ريم  العلي"], [1007, "..\\\\..\\\\orders"]];
for (const [id, name] of customers) console.log(\`\${safeName(name, id)}.txt\`);

const plain = new Set(customers.map(([, name]) => name.toLowerCase()));
console.log(customers.length, "customers, and with the name alone only", plain.size, "files on Windows");`,
      B('حذفت كل حرف غير إنجليزي «للأمان». صار كل عميل عربي ملفاً اسمه `.txt`، واحداً فوق الآخر.', 'You took out all letters that are not English, “to be safe”. Each Arabic customer became a file called `.txt`, one over the other.'), { run: 'js' }),
    L(B('اسم يخرج من المجلد', 'A name that climbs out of the folder'),
      B('صفحة في المتجر تعرض الفواتير: ‏`/invoice?file=1001.txt`. والكود: ‏`readFile(join("invoices", file))`. فكتب أحدهم:\n\n```text\n/invoice?file=../.env\n```\n\n‏`join` تفعل ما طُلب: ‏`invoices/../.env` هي `.env`. **فأرسل الخادم كل مفاتيح المتجر.** هذا الهجوم اسمه path traversal، وهو من أقدم الهجمات، ويعمل حتى اليوم.\n\n**ما لا يكفي:**\n\n| الفكرة | لماذا تفشل |\n| --- | --- |\n| أحذف `../` من النص | ‏`....//` تصير `../` بعد الحذف |\n| ‏`join` تنظف المسار | تنظفه، فيخرج بأدب |\n| الامتداد `.txt` دائماً | ‏`../../customers.txt` |\n| ‏`path.startsWith("/shop/in")` | ‏`/shop/in-secret/a.txt` يبدأ بها أيضاً |\n\n**ما يكفي: احسب المسار النهائي، ثم اسأل هل هو في الداخل.**\n\n```js\nimport { resolve, sep } from "node:path";\n\nfunction inside(folder, name) {\n  const root = resolve(folder), full = resolve(root, name);\n  if (!full.startsWith(root + sep)) throw new Error("this file is not in the folder");\n  return full;\n}\n```\n\nو`sep` في الآخر هي التي تفرّق بين `in` و`in-secret`.\n\n**والأفضل من الفحص ألا تأخذ اسماً أصلاً.** خذ رقم الطلب، وابحث عن ملفه في قائمتك: ‏`/invoice?order=1001`. ولا يوجد شيء يخرج منه أحد.\n\nمتى تحتاج إلى هذا؟ حين يأتي الاسم **من خارجك**: من عنوان، أو نموذج، أو ملف مضغوط، أو رد من نموذج ذكاء يقترح أسماء ملفات.',
        'A page of the shop shows invoices: `/invoice?file=1001.txt`. And the code is `readFile(join("invoices", file))`. Then somebody typed:\n\n```text\n/invoice?file=../.env\n```\n\n`join` does what it was asked: `invoices/../.env` is `.env`. **So the server sent all the keys of the shop.** This attack is called path traversal. It is one of the oldest, and it works to this day.\n\n**What is not enough:**\n\n| The idea | Why it fails |\n| --- | --- |\n| I take `../` out of the text | `....//` becomes `../` after that |\n| `join` cleans the path | it does, and climbs out politely |\n| it always ends with `.txt` | `../../customers.txt` |\n| `path.startsWith("/shop/in")` | `/shop/in-secret/a.txt` begins with it too |\n\n**What is enough: work out the final path, and then ask whether it is inside.**\n\n```js\nimport { resolve, sep } from "node:path";\n\nfunction inside(folder, name) {\n  const root = resolve(folder), full = resolve(root, name);\n  if (!full.startsWith(root + sep)) throw new Error("this file is not in the folder");\n  return full;\n}\n```\n\nAnd the `sep` at the end is what tells `in` from `in-secret`.\n\n**And better than a check is not to take a name at all.** Take the number of the order, and look up its file in a list of yours: `/invoice?order=1001`. Then there is nothing to climb out of.\n\nWhen do you need this? When the name comes **from outside**: from an address, a form, a zip file, or an answer of an AI model that suggests file names.'),
      `import { posix } from "node:path";
const { resolve, join, sep } = posix;              // the Linux side, as on a server

function inside(folder, name) {
  const root = resolve(folder), full = resolve(root, name);
  if (!full.startsWith(root + sep)) throw new Error("this file is not in the folder");
  return full;
}

console.log("join alone:", join("/shop/in", "../.env"));
console.log("taken out :", "....//.env".replaceAll("../", ""));
for (const name of ["1001.txt", "2027/1001.txt", "../.env", "/etc/hosts", "../in-secret/a.txt", "x/../1001.txt"]) {
  try { console.log("ok  ", name, "->", inside("/shop/in", name)); }
  catch (error) { console.log("no  ", name, "->", error.message); }
}`,
      B('فكّ برنامجك ملفاً مضغوطاً من مورّد، وفيه ملف اسمه `../../start.bat`. كُتب خارج المجلد، في مكان يعمل وحده عند بدء الجهاز.', 'Your program unpacked a zip file from a supplier, with a file called `../../start.bat` in it. It was written outside the folder, to a place where it runs by itself when the computer starts.'), { node: 1 }),
    L(B('جد الملفات كلها، والصحيح منها', 'Find all the files, and the right ones'),
      B('شركة الشحن تضع كل يوم ملفاً في مجلد. لا تعرف الأسماء مسبقاً، فتسأل القرص:\n\n```js\nimport { readdir, glob } from "node:fs/promises";\n\nconst names = await readdir("in");                              // the names in one folder\nconst all = await readdir("in", { recursive: true });           // and in all folders below\nconst csv = await Array.fromAsync(glob("in/**/*.csv"));         // a pattern\n```\n\n**النمط (glob)** فيه علامتان: ‏`*` تعني أي حروف داخل اسم واحد، و`**` تعني أي عدد من المجلدات.\n\n**وما يعود ليس جاهزاً. أربعة أشياء قبل أن تعمل:**\n\n1. **الترتيب غير مضمون.** رتّب بنفسك. والترتيب العادي يضع `10.csv` قبل `2.csv`. لذلك: ‏`names.sort((a, b) => a.localeCompare(b, "en", { numeric: true }))`.\n2. **ليس كل ما تجده لك.** ‏Excel يصنع `~$orders.xlsx` حين يفتح الملف. وهناك `.tmp` لملف لم يكتمل، و`Thumbs.db` و`.DS_Store`.\n3. **الحروف الكبيرة:** ‏`Orders.CSV` من جهاز آخر. في Windows يجدها النمط `*.csv`، **وفي Linux لا.** افحص أنت بـ`toLowerCase`.\n4. **ملف ما زال يُكتب.** إن كان الآخرون ينسخون إلى المجلد الآن فقد تقرأ نصفه. اتفق معهم: يكتبون باسم `.tmp` ثم يغيّرونه (درس أمس)، أو لا تأخذ ملفاً تغيّر في الدقيقة الأخيرة (`stat` تقول متى).\n\n**وأخطر فرق بين جهازك والخادم هو هذا:** كتبت `readFile("Data/Orders.csv")`، والملف اسمه `data/orders.csv`. في Windows يعمل. وعلى خادم Linux ‏`ENOENT`. **اكتب كل أسماء مشروعك بحروف صغيرة، وانتهى الأمر.**\n\n**وبعد أن تعالج ملفاً انقله إلى `done`.** المجلد نفسه يصير دفترك: ما بقي فيه لم يُعالج. واصنع `done` أولاً بـ`mkdir`، وإلا صار «done» اسم ملفك.',
        'The courier puts a file into a folder each day. You do not know the names before, so you ask the disk:\n\n```js\nimport { readdir, glob } from "node:fs/promises";\n\nconst names = await readdir("in");                              // the names in one folder\nconst all = await readdir("in", { recursive: true });           // and in all folders below\nconst csv = await Array.fromAsync(glob("in/**/*.csv"));         // a pattern\n```\n\n**A pattern (glob)** has two signs: `*` means any letters within one name, and `**` means any number of folders.\n\n**And what comes back is not ready. Four things before you work:**\n\n1. **No order is promised.** Sort them yourself. And the plain order puts `10.csv` before `2.csv`. So: `names.sort((a, b) => a.localeCompare(b, "en", { numeric: true }))`.\n2. **Not all you find is for you.** Excel makes a `~$orders.xlsx` when it opens the file. And there is a `.tmp` for a file that is not finished, and `Thumbs.db` and `.DS_Store`.\n3. **Capital letters:** an `Orders.CSV` from another computer. On Windows the pattern `*.csv` finds it, **and on Linux it does not.** Check it yourself with `toLowerCase`.\n4. **A file that is still being written.** If others copy into the folder right now, you may read half of it. Agree with them: they write under a `.tmp` name and then rename it (the lesson of yesterday), or you leave a file alone that changed in the last minute (`stat` says when).\n\n**And this is the most dangerous difference between your computer and a server:** you wrote `readFile("Data/Orders.csv")`, and the file is called `data/orders.csv`. On Windows it works. On a Linux server it is an `ENOENT`. **Write all names of your project in small letters, and that is that.**\n\n**And when you are done with a file, move it into `done`.** The folder itself becomes your notebook: what is left in it was not done. Make `done` first with a `mkdir`, or else “done” becomes the name of your file.'),
      `import { mkdir, writeFile, readdir, rename, glob } from "node:fs/promises";
import { join, extname } from "node:path";

await mkdir("in/2026", { recursive: true });
for (const name of ["day-10.csv", "day-2.csv", "day-1.CSV", "~$day-2.csv", "day-11.csv.tmp", "2026/day-365.csv"]) await writeFile(join("in", name), "id\\n");

const isForUs = name => extname(name).toLowerCase() === ".csv" && !name.startsWith("~$");
const names = (await readdir("in")).filter(isForUs);
console.log("plain order  :", [...names].sort().join("  "));
console.log("as people do :", names.sort((a, b) => a.localeCompare(b, "en", { numeric: true })).join("  "));
console.log("all folders  :", (await Array.fromAsync(glob("in/**/day-3*.csv"))).length);

await mkdir("in/done", { recursive: true });                          // first the folder
for (const name of names) await rename(join("in", name), join("in", "done", name));
console.log("left         :", (await readdir("in")).sort().join("  "));`,
      B('‏`rename("day-1.csv", "done")` والمجلد `done` غير موجود. لا خطأ: صار الملف نفسه اسمه `done`، واليوم التالي كتب فوقه ملف اليوم الثاني.', '`rename("day-1.csv", "done")`, and there is no folder `done`. There is no error: the file itself is now called `done`, and the next day the file of day two was written over it.'), { node: 1 })
  ],
  practice: [
    P('اكتب `where.mjs` يطبع `process.cwd()` و`import.meta.dirname`. شغّله من مجلده، ثم من المجلد الذي فوقه.', 'Write a `where.mjs` that prints `process.cwd()` and `import.meta.dirname`. Run it from its folder, and then from the folder above.', 'الأول تغيّر، والثاني لم يتغير.', 'The first one changed, and the second did not.'),
    P('في برنامجك الأخير اكتب المسار الكامل في رسالة `ENOENT` بـ`resolve`.', 'In your last program, write the full path into the message for `ENOENT` with `resolve`.', 'حين تشغّله من مكان خاطئ تقول لك الرسالة أين بحث.', 'When you start it from the wrong place, the message says where it looked.'),
    P('حاول أن تصنع في Windows ملفاً اسمه `a?.txt` من برنامج، ثم من مستكشف الملفات.', 'On Windows, try to make a file called `a?.txt` from a program, and then in the file explorer.', 'في البرنامج `ENOENT`، وهو اسم مضلل. والمستكشف يقول لك الحروف الممنوعة.', 'In the program it is an `ENOENT`, which is misleading. The explorer tells you which letters are not allowed.'),
    P('افتح ملف Excel، واتركه مفتوحاً، واطبع `readdir` لمجلده.', 'Open an Excel file, leave it open, and print the `readdir` of its folder.', 'ملف زائد يبدأ بـ`~$`. أغلق Excel فيختفي.', 'One more file, which begins with `~$`. Close Excel, and it is gone.'),
    P('اكتب برنامجاً يطبع أكبر عشرة ملفات في مجلد التنزيلات، بـ`readdir` و`stat`. لا تحذف شيئاً.', 'Write a program that prints the ten largest files of your downloads folder, with `readdir` and `stat`. Delete nothing.', 'الحجم في `stat` بالبايتات. اقسم على 1048576 لتحصل على الميغابايت.', 'The size in `stat` is in bytes. Divide it by 1048576 for megabytes.'),
    P('جرّب `inside` من الدرس الرابع مع خمسة أسماء سيئة من عندك.', 'Try the `inside` of lesson four with five bad names of your own.', 'لا يمر أي منها. إن مرّ واحد فاكتبه في فحوصك.', 'None of them gets through. If one does, write it into your checks.')
  ],
  drills: [
    D(B('اكتب `safeName(text, id)`: ضع مسافة مكان كل حرف من `\\ / : * ? " < > |`، واجعل المسافات المتتالية واحدة، واقطع إلى 20 حرفاً، وضع الرقم ومسافة في الأول. ولا مسافة ولا نقطة في الآخر.', 'Write `safeName(text, id)`: put a space in place of each of `\\ / : * ? " < > |`, make several spaces into one, cut to 20 letters, and put the number and a space in front. There is no space and no dot at the end.'),
      `function safeName(text, id) {
  return \`\${id} \${text}\`;
}`,
      { test: `expect(safeName("Reem", 7), "7 Reem", "a plain name");
expect(safeName("Abu Ali / Jeddah?", 8), "8 Abu Ali Jeddah", "a slash and a question mark");
expect(safeName('a\\\\b:c*d"e<f>g|h', 1), "1 a b c d e f g h", "all the bad letters");
expect(safeName("ريم  العلي", 9), "9 ريم العلي", "Arabic stays");
expect([safeName("???", 4), safeName("Sara Ltd.", 5), safeName("", 6)], ["4", "5 Sara Ltd", "6"], "only signs, a dot at the end, and nothing");
expect(safeName("A very long name of a customer", 3), "3 A very long name of", "a long name");` },
      [B('‏`[...text].map(letter => BAD.includes(letter) ? " " : letter).join("")`.', '`[...text].map(letter => BAD.includes(letter) ? " " : letter).join("")`.'), B('‏`split(" ").filter(Boolean).join(" ")` تجعل المسافات واحدة.', '`split(" ").filter(Boolean).join(" ")` makes several spaces into one.'), B('في الآخر حلقة: ما دام الاسم ينتهي بمسافة أو نقطة فاقطع حرفاً.', 'At the end, a loop: as long as the name ends with a space or a dot, cut off a letter.')],
      `function safeName(text, id) {
  const clean = [...text].map(letter => '\\\\/:*?"<>|'.includes(letter) ? " " : letter).join("");
  let name = \`\${id} \${clean.split(" ").filter(Boolean).join(" ").slice(0, 20)}\`;
  while (name.endsWith(" ") || name.endsWith(".")) name = name.slice(0, -1);
  return name;
}`),
    D(B('كن `resolve`: اكتب `walk(folder, name)` لمسارات `/` فقط. ابدأ من `folder`، إلا إن بدأ `name` بـ`/`. و`.` لا تفعل شيئاً، و`..` تصعد مجلداً، ولا شيء فوق `/`.', 'Be `resolve`: write `walk(folder, name)`, for paths with `/` only. Begin at `folder`, unless `name` begins with a `/`. A `.` does nothing, a `..` goes up one folder, and there is nothing above `/`.'),
      `function walk(folder, name) {
  return folder + "/" + name;
}`,
      { test: `expect(walk("/shop", "in/a.csv"), "/shop/in/a.csv", "down");
expect(walk("/shop/in", "../.env"), "/shop/.env", "one up");
expect(walk("/shop/in/", "./2027//a.csv"), "/shop/in/2027/a.csv", "a dot and two slashes");
expect(walk("/shop", "/etc/hosts"), "/etc/hosts", "a name that begins with a slash");
expect([walk("/shop", "../../.."), walk("/a/b", "x/../../c")], ["/", "/a/c"], "above the top, and down and up");` },
      [B('اجمع المسارين، ثم `split("/")`، ومرّ على الأجزاء.', 'Put the two together, `split("/")`, and go through the parts.'), B('قائمة: الجزء العادي `push`، و`..` هي `pop`، والفارغ و`.` لا شيء.', 'A list: a plain part is a `push`, a `..` is a `pop`, and an empty one or a `.` is nothing.'), B('‏`"/" + list.join("/")`.', '`"/" + list.join("/")`.')],
      `function walk(folder, name) {
  const way = [];
  for (const part of (name.startsWith("/") ? name : \`\${folder}/\${name}\`).split("/")) {
    if (part === "..") way.pop();
    else if (part !== "" && part !== ".") way.push(part);
  }
  return \`/\${way.join("/")}\`;
}`),
    D(B('الدالة `walk` معطاة. اكتب `inside(folder, name)`: تعيد المسار الكامل إن كان ملفاً داخل `folder`، وإلا ترمي `not in the folder`. المجلد نفسه ليس ملفاً داخله.', 'The function `walk` is given. Write `inside(folder, name)`: it returns the full path if that is a file inside `folder`, and throws `not in the folder` otherwise. The folder itself is not a file inside it.'),
      `const walk = (folder, name) => {
  const way = [];
  for (const part of (name.startsWith("/") ? name : \`\${folder}/\${name}\`).split("/")) part === ".." ? way.pop() : part && part !== "." && way.push(part);
  return \`/\${way.join("/")}\`;
};

function inside(folder, name) {
  const full = walk(folder, name);
  if (!full.startsWith(folder)) throw new Error("not in the folder");
  return full;
}`,
      { test: `const ask = (folder, name) => { try { return inside(folder, name); } catch (error) { return error.message; } };
expect([ask("/shop/in", "a.txt"), ask("/shop/in", "x/../b.txt"), ask("/shop/in/", "2027/c.txt")], ["/shop/in/a.txt", "/shop/in/b.txt", "/shop/in/2027/c.txt"], "three good ones");
expect(["../.env", "/etc/hosts", "../in-secret/a.txt", "../../shop/a.txt"].map(name => ask("/shop/in", name)), Array(4).fill("not in the folder"), "four that climb out");
expect([ask("/shop/in", ""), ask("/shop/in", "x/..")], ["not in the folder", "not in the folder"], "the folder itself");` },
      [B('‏`/shop/in-secret` يبدأ بـ`/shop/in`. ما الذي ينقص المقارنة؟', '`/shop/in-secret` begins with `/shop/in`. What does the comparison miss?'), B('نظّف المجلد أولاً: `const root = walk(folder, "")`، ثم قارن مع `root + "/"`.', 'Clean the folder first: `const root = walk(folder, "")`, and then compare with `root + "/"`.')],
      `const walk = (folder, name) => {
  const way = [];
  for (const part of (name.startsWith("/") ? name : \`\${folder}/\${name}\`).split("/")) part === ".." ? way.pop() : part && part !== "." && way.push(part);
  return \`/\${way.join("/")}\`;
};

function inside(folder, name) {
  const root = walk(folder, ""), full = walk(root, name);
  if (!full.startsWith(\`\${root}/\`)) throw new Error("not in the folder");
  return full;
}`),
    D(B('اكتب `pick(names)`: أسماء ملفات CSV التي لنا، بترتيب الناس (2 قبل 10). الامتداد بأي حجم للحروف. واترك ما يبدأ بـ`~$` أو بنقطة. ولا تغيّر القائمة المعطاة.', 'Write `pick(names)`: the names of the CSV files that are for us, in the order of people (2 before 10). The ending may have capital letters. Leave out what begins with `~$` or with a dot. Do not change the list that you got.'),
      `function pick(names) {
  return names.sort();
}`,
      { test: `const names = Object.freeze(["day-10.csv", "day-2.csv", "Day-1.CSV", "~$day-2.csv", ".hidden.csv", "day-3.csv.tmp", "notes.txt", "csv"]);
expect(pick(names), ["Day-1.CSV", "day-2.csv", "day-10.csv"], "a mixed folder");
expect(pick([]), [], "an empty folder");` },
      [B('‏`filter` تعيد قائمة جديدة، فالترتيب بعدها لا يمس الأصل.', 'A `filter` returns a new list, so sorting after it does not touch the original.'), B('‏`name.toLowerCase().endsWith(".csv")`.', '`name.toLowerCase().endsWith(".csv")`.'), B('‏`a.localeCompare(b, "en", { numeric: true })`.', '`a.localeCompare(b, "en", { numeric: true })`.')],
      `function pick(names) {
  return names
    .filter(name => name.toLowerCase().endsWith(".csv") && !name.startsWith("~$") && !name.startsWith("."))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}`),
    D(B('اكتب `freeName(name, taken)`: إن كان الاسم مأخوذاً فأعد `report (2).txt`، ثم `report (3).txt` وهكذا. الأسماء التي تختلف في حجم الحروف فقط هي اسم واحد. والملف بلا امتداد يعمل أيضاً.', 'Write `freeName(name, taken)`: if the name is taken, return `report (2).txt`, then `report (3).txt` and so on. Names that differ only in capital letters are one name. It also works for a file without an ending.'),
      `function freeName(name, taken) {
  return name;
}`,
      { test: `expect(freeName("report.txt", ["a.txt"]), "report.txt", "it is free");
expect(freeName("report.txt", ["Report.TXT"]), "report (2).txt", "taken, in capitals");
expect(freeName("report.txt", ["report.txt", "report (2).txt", "REPORT (3).txt"]), "report (4).txt", "three are taken");
expect(freeName("orders.2026.csv", ["orders.2026.csv"]), "orders.2026 (2).csv", "two dots");
expect([freeName("README", ["readme"]), freeName(".env", [".env"])], ["README (2)", ".env (2)"], "no ending, and only an ending");` },
      [B('‏`const used = new Set(taken.map(one => one.toLowerCase()));`.', '`const used = new Set(taken.map(one => one.toLowerCase()));`.'), B('‏`const dot = name.lastIndexOf(".")`. إن كانت 0 أو -1 فلا امتداد.', '`const dot = name.lastIndexOf(".")`. If it is 0 or -1, there is no ending.'), B('‏`for (let n = 2; used.has(free.toLowerCase()); n += 1) free = …`.', '`for (let n = 2; used.has(free.toLowerCase()); n += 1) free = …`.')],
      `function freeName(name, taken) {
  const used = new Set(taken.map(one => one.toLowerCase())), dot = name.lastIndexOf(".");
  const [stem, ending] = dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
  let free = name;
  for (let n = 2; used.has(free.toLowerCase()); n += 1) free = \`\${stem} (\${n})\${ending}\`;
  return free;
}`)
  ],
  code: [
    C(B('صندوق الوارد: خذ الملفات بالدور، وانقل ما انتهى', 'The inbox: take the files in turn, and move what is done'), `// inbox.mjs      every CSV file in a folder, one after another; what is done moves to done/, what fails to failed/
import { mkdir, readdir, rename, stat } from "node:fs/promises";
import { join, resolve, extname } from "node:path";

export async function workThrough(folder, work, { quiet = 60_000 } = {}) {
  const root = resolve(folder), counts = { done: 0, failed: 0, waiting: 0 };
  for (const box of ["done", "failed"]) await mkdir(join(root, box), { recursive: true });

  const names = (await readdir(root, { withFileTypes: true }))
    .filter(entry => entry.isFile() && extname(entry.name).toLowerCase() === ".csv" && !entry.name.startsWith("~$"))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

  for (const name of names) {
    const path = join(root, name);
    if (Date.now() - (await stat(path)).mtimeMs < quiet) { counts.waiting += 1; continue; }      // somebody may still write it
    let box = "done";
    try { await work(path, name); }
    catch (error) { box = "failed"; console.error(\`\${name}: \${error.message}\`); }
    await rename(path, join(root, box, \`\${Date.now()} \${name}\`));                                 // the time in front: no name twice
    counts[box] += 1;
  }
  return counts;
}

// console.log(await workThrough("in", async path => { … }));`, { node: 1 })
  ],
  words: [
    W('working directory', 'المجلد الذي يقف فيه البرنامج حين يعمل', 'the folder in which a program stands while it runs', 'The scheduler used another working directory.'),
    W('absolute path', 'مسار كامل يبدأ من أول القرص', 'a full path that begins at the top of the disk', 'Write the absolute path into the error message.'),
    W('natural sort', 'ترتيب الناس: 2 قبل 10', 'the order of people: 2 before 10', 'With a natural sort, day-2 comes before day-10.'),
    W('glob', 'نمط يجد ملفات كثيرة باسم واحد', 'a pattern that finds many files with one name', 'The glob in/**/*.csv looks into all folders.'),
    W('path traversal', 'اسم ملف يصعد خارج مجلده ليقرأ غيره', 'a file name that climbs out of its folder to read others', 'The check stops a path traversal.'),
    W('reserved name', 'اسم يحتفظ به النظام لنفسه', 'a name that the system keeps for itself', 'NUL is a reserved name on Windows.')
  ],
  read: [
    R('Node.js: Path', 'https://nodejs.org/api/path.html', 'كل دالة بمثال قصير. اقرأ `join` و`resolve` و`relative`.', 'Each function with a short example. Read `join`, `resolve` and `relative`.'),
    R('OWASP: Path Traversal', 'https://owasp.org/www-community/attacks/Path_Traversal', 'كيف يبدو هذا الهجوم، وبأي أشكال يُكتب.', 'What this attack looks like, and in which forms it is written.')
  ],
  challenge: B('اكتب `tidy.mjs`: تأخذ اسم مجلد، وتقول أين سيذهب كل ملف حسب امتداده (`images` و`documents` و`data` و`other`)، **ولا تنقل شيئاً** إلا إن كتبت كلمة `move` بعد الاسم. اصنع نسخة من مجلد فيه ملفات عادية وجرّبها عليها. استعمل `freeName`، واكتب في سطرين أي اسم ملف كاد يضيع.',
        'Write a `tidy.mjs`: it takes the name of a folder and says where each file would go by its ending (`images`, `documents`, `data` and `other`), **and moves nothing** unless you type the word `move` after the name. Make a copy of a folder with ordinary files, and try it on that. Use `freeName`, and write in two lines which file name was nearly lost.'),
  quiz: [
    T(B('أي تعبير يعطيك المجلد الذي شُغّل منه البرنامج؟ أكمل: `process.____()`', 'Which expression gives you the folder that the program was started from? Complete: `process.____()`'), ['cwd', 'process.cwd()', 'cwd()'], B('يتغير حسب من شغّلك. و`import.meta.dirname` لا يتغير.', 'It changes with whoever starts you. And `import.meta.dirname` does not change.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst names = ["10.csv", "9.csv", "100.csv"];\nconsole.log(names.sort()[0]);\n```', 'What is printed?\n\n```js\nconst names = ["10.csv", "9.csv", "100.csv"];\nconsole.log(names.sort()[0]);\n```'), ['10.csv'], B('الترتيب العادي يقارن حرفاً بحرف، و`1` قبل `9`. ثم النقطة قبل الصفر.', 'The plain order compares letter by letter, and a `1` comes before a `9`. Then the dot comes before the zero.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst path = "C:\\\\shop\\\\in\\\\a.csv";\nconsole.log(path.split("/").length);\n```', 'What is printed?\n\n```js\nconst path = "C:\\\\shop\\\\in\\\\a.csv";\nconsole.log(path.split("/").length);\n```'), ['1'], B('لا توجد `/` في مسار Windows، فلم يُقطع شيء. استعمل `basename`.', 'There is no `/` in a path of Windows, so nothing was cut. Use `basename`.'), {}),
    Q(B('يعمل البرنامج حين تشغّله، ويفشل بـ`ENOENT` حين يشغّله المجدول. ما الأقرب؟', 'The program works when you start it, and gives an `ENOENT` when the scheduler does. What is most likely?'), [
      B('يقف في مجلد آخر حين يبدأ', 'it stands in another folder when it starts'),
      B('المجدول لا يقرأ ملفات CSV', 'the scheduler cannot read CSV files'),
      B('الملف يُحذف كل ليلة ثم يعود', 'the file is deleted each night'),
      B('نسخة Node عند المجدول أقدم', 'the scheduler has an older Node')
    ], B('ابنِ المسار من `import.meta.dirname` لملفات البرنامج نفسه.', 'Build the path from `import.meta.dirname` for the files of the program itself.')),
    Q(B('ما ناتج `resolve("/data", "/etc/hosts")` في Linux؟', 'What does `resolve("/data", "/etc/hosts")` give on Linux?'), [
      '`/etc/hosts`',
      '`/data/etc/hosts`',
      '`/data`',
      '`/data//etc/hosts`'
    ], B('الجزء الذي يبدأ بشرطة يبدأ من جديد، وينسى ما قبله.', 'A part that begins with a slash begins anew, and forgets what came before it.')),
    Q(B('لماذا نضع رقم العميل في أول اسم الملف؟', 'Why do we put the number of the customer at the start of the file name?'), [
      B('لأن عميلين قد يحملان اسماً واحداً', 'because two customers may have one name'),
      B('لأن الملفات لا تبدأ بحرف عربي', 'because no file begins with an Arabic letter'),
      B('لأن Windows يرتب بالأرقام فقط', 'because Windows sorts only by numbers'),
      B('لأن الرقم يجعل الملف أصغر', 'because a number makes the file smaller')
    ], B('ولأن `Reem` و`reem` ملف واحد في Windows وMac.', 'And because `Reem` and `reem` are one file on Windows and Mac.')),
    Q(B('أي فحص يمنع `../.env` و`../in-secret/a.txt` معاً؟', 'Which check stops both `../.env` and `../in-secret/a.txt`?'), [
      B('‏`full.startsWith(root + sep)`', '`full.startsWith(root + sep)`'),
      B('‏`!name.includes(".env")`', '`!name.includes(".env")`'),
      B('‏`full.startsWith(root)`', '`full.startsWith(root)`'),
      B('‏`name.endsWith(".txt")`', '`name.endsWith(".txt")`')
    ], B('وقبله يُحسب المسار النهائي بـ`resolve`. والشرطة تفرّق بين الاسمين.', 'Before it, the final path is worked out with `resolve`. And the slash tells the two names apart.')),
    Q(B('كتبت `readFile("Data/Orders.csv")`، والملف `data/orders.csv`. أين تظهر المشكلة؟', 'You wrote `readFile("Data/Orders.csv")`, and the file is `data/orders.csv`. Where does the trouble show?'), [
      B('على خادم Linux بعد النشر', 'on a Linux server, after you publish'),
      B('على جهازك، في أول تشغيل', 'on your computer, at the first run'),
      B('في المتصفح حين تُفتح الصفحة', 'in the browser when the page opens'),
      B('في Excel حين يفتح الملف', 'in Excel when it opens the file')
    ], B('‏Windows لا يفرّق بين الحروف الكبيرة والصغيرة، وLinux يفرّق.', 'Windows does not tell capital letters from small ones, and Linux does.')),
    O(B('رتّب معالجة مجلد فيه ملفات جديدة كل يوم.', 'Put in order how to work through a folder that gets new files each day.'), [
      B('تقرأ أسماء الملفات', 'read the names of the files'),
      B('تترك ما ليس لك، مثل `~$`', 'leave out what is not for you, such as `~$`'),
      B('ترتّب الباقي بترتيب الناس', 'sort the rest in the order of people'),
      B('تعالج ملفاً واحداً', 'work on one file'),
      B('تنقله إلى `done`', 'move it into `done`')
    ], B('النقل بعد المعالجة، فإن توقفت بقي الملف في مكانه.', 'The move comes after the work, so if you stop, the file is still in its place.'))
  ]
};
