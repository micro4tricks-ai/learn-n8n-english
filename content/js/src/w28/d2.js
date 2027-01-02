// JavaScript week 28, day 2 — one look and one command: a formatter and why, what it reads, line endings on Windows, `npm run check`, an old project and two tools that quarrel.
// Checked 2027-01-02: Prettier 3.10.3, ESLint 10.17.0, TypeScript 6.0.3, Vitest 5.0.3 and Git 2.56 were run on the files that are shown; the messages are theirs, shortened where there are dots.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('شكل واحد، وأمر واحد', 'One look, and one command'),
  goal: B('تجعل للكود شكلاً واحداً لا يناقشه أحد، وتعرف فخ نهاية السطر على Windows، وتجمع كل الفحوص في أمر واحد يعرف به الجميع أن العمل انتهى.',
        'You give the code one look that nobody argues about, know the trap of line endings on Windows, and gather all of the checks into one command that tells everybody the work is done.'),
  learn: [
    L(B('خطأ واحد بين تسعة أسطر', 'One mistake among nine lines'),
      B('غيّرت سارة حرفاً واحداً في ملف الأسعار. لكن محررها يضع أربع مسافات، ومحرر عمر يضع اثنتين. فوصل إلى عمر تغيير من **تسعة أسطر**، ووافق بعد نظرة: «مسافات فقط».\n\nشغّل المثال. الأسطر التسعة كلها تغيرت، وفي واحد منها صار `>= 10` هكذا: ‏`> 10`. من طلب عشرة أكياس لا يأخذ خصمه.\n\nثم مرّ الملفان على **أداة تنسيق** (formatter)، وصار الفرق سطراً واحداً. لا مكان يختبئ فيه.\n\nهذا هو السبب الحقيقي للتنسيق. ليس الجمال، بل أن يبقى في كل تغيير **المعنى وحده**.\n\nوأشهر أداة لـJavaScript هي **Prettier**. تقرأ الكود كله ثم **تكتبه من جديد** بشكل واحد. وهي والـlinter عملان مختلفان:\n\n| | ‏ESLint | ‏Prettier |\n|---|---|---|\n| ينظر إلى | المعنى | الشكل |\n| يقول | هذا خطأ معروف | لا يقول، بل يكتب |\n| يحتاج إلى قرارك؟ | نعم، في أغلب ما يبقى | لا |\n| خياراته | مئات القواعد | قليلة عن قصد |\n\nوقلة الخيارات هي الفكرة: لا أحد يحب كل ما تفعله، لكن النقاش حول الأقواس والمسافات انتهى. وقت الفريق للأسئلة التي تغيّر شيئاً.',
        'Sara changed one character in the file with the prices. But Sara\'s editor puts four spaces, and Omar\'s puts two. So a change of **nine lines** reached Omar, who agreed after one look: “only spaces”.\n\nRun the example. All nine lines have changed, and in one of them `>= 10` became `> 10`. Whoever orders ten bags no longer gets the discount.\n\nThen both files went through a **formatter**, and the difference became a single line. There is nowhere left to hide.\n\nThis is the real reason for formatting. Not beauty, but that in every change only **the meaning** is left.\n\nThe best known tool for JavaScript is **Prettier**. It reads all of the code and then **writes it again** in one shape. It and the linter do different work:\n\n| | ESLint | Prettier |\n|---|---|---|\n| looks at | the meaning | the looks |\n| says | this is a known mistake | nothing, it just writes |\n| needs a decision from you? | yes, for most of what is left | no |\n| its options | hundreds of rules | few, on purpose |\n\nAnd the small number of options is the idea: nobody likes everything it does, but the discussion about brackets and spaces is over. The team has its time for the questions that change something.'),
      `const omar = \`export function price(bags, each) {
  const sum = bags * each;
  if (bags >= 10) {
    const off = sum / 10;
    return sum - off;
  }
  // no discount
  return sum;
}\`;
const sara = omar.replaceAll("  ", "    ").replace("price(bags, each) {", "price( bags, each ){").replace("}\\n    //", "};\\n    //").replace(/}$/, "};").replace(">= 10", "> 10");

const changed = (a, b) => b.split("\\n").filter((line, i) => line !== a.split("\\n")[i]);
console.log("lines that changed:", changed(omar, sara).length);

function format(code) {                                    // a toy formatter, good enough for this text
  let depth = 0;
  return code.split("\\n").map((line) => {
    const text = line.trim().replace("( bags, each ){", "(bags, each) {").replace(/^};$/, "}");
    if (text.startsWith("}")) depth--;
    const tidy = "  ".repeat(depth) + text;
    if (text.endsWith("{")) depth++;
    return tidy;
  }).join("\\n");
}
console.log("after formatting both:", changed(format(omar), format(sara)));`,
      B('وصل خصم خاطئ إلى المتجر داخل تغيير عنوانه «تنظيف». 340 سطراً، منها سطر واحد مهم.', 'A wrong discount reached the shop inside a change called “clean-up”. 340 lines, and one of them mattered.'), { run: 'js' }),
    L(B('التثبيت: أمران وملف صغير', 'Installing it: two commands and a small file'),
      B('```text\nnpm install --save-dev --save-exact prettier\nnpx prettier --write .        تكتب كل الملفات من جديد\nnpx prettier --check .        تنظر فقط، وتُفشل الأمر إن وجدت ملفاً مختلفاً\n```\n\n**‏`--write` على جهازك، و`--check` على الخادم.** الخادم يقول «لا»، ولا يغيّر كودك.\n\nولماذا `--save-exact`؟ نسخة جديدة من Prettier قد تكتب شيئاً بشكل آخر قليلاً. فإن أخذ كل جهاز نسخة مختلفة، تبادل الفريق الملفات نفسها ذهاباً وإياباً. نسخة واحدة للكل، وتُرفع عن قصد.\n\n**ملفان بجانبه:**\n\n- ‏`.prettierignore`: ما لا نلمسه، مثل ملفات تكتبها الأدوات. ويترك Prettier وحده ما في `.gitignore` و`node_modules`.\n- ‏`.prettierrc`: خياراتك. وأفضل ملف هو **الفارغ أو الصغير**. إن أردت سطراً أعرض فاكتب `{ "printWidth": 100 }` وتوقف هناك.\n\n**وحين يفسد شكلاً رتبته بيدك**، كجدول أرقام، فاستثنه وحده:\n\n```js\n// prettier-ignore\nconst table = [\n  1, 0, 0,\n  0, 1, 0,\n];\n```\n\nوهل يغيّر المعنى؟ لا: يقرأ الكود كما تقرؤه اللغة. جربنا عليه السطرين الآتيين، وفيهما فخ الفاصلة المنقوطة الذي تعرفه. فكتبهما كما **ستفهمهما** اللغة فعلاً، وظهر الفخ للعين.',
        '```text\nnpm install --save-dev --save-exact prettier\nnpx prettier --write .        writes all of the files again\nnpx prettier --check .        only looks, and fails if it finds a file that differs\n```\n\n**`--write` on your computer, and `--check` on the server.** The server says “no”, and does not change your code.\n\nAnd why `--save-exact`? A new version of Prettier may write something a little differently. If every computer takes another version, the team sends the same files back and forth. One version for everybody, moved on purpose.\n\n**Two files next to it:**\n\n- `.prettierignore`: what we do not touch, such as files written by tools. What is in `.gitignore`, and `node_modules`, Prettier leaves alone by itself.\n- `.prettierrc`: your options. The best one is **empty or small**. If you want longer lines, write `{ "printWidth": 100 }`, and stop there.\n\n**And when it spoils a shape that you made by hand**, such as a table of numbers, leave out just that one:\n\n```js\n// prettier-ignore\nconst table = [\n  1, 0, 0,\n  0, 1, 0,\n];\n```\n\nDoes it change the meaning? No: it reads the code the way the language does. We tried it on the two lines at the end of the example, with the trap of the semicolon that you know. It wrote them the way the language **will really** understand them, and the trap became visible.'),
      `// written in a hurry
const order={id:101,customer:'Sara',items:[{sku:"A1",qty:2},{sku:"B2",qty:1}],total:250}
export function label (o){ if(o.total>100) return \`big order \${o.id}\`
  return 'order '+o.id }

// after: npx prettier --write .
const order = {
  id: 101,
  customer: "Sara",
  items: [
    { sku: "A1", qty: 2 },
    { sku: "B2", qty: 1 },
  ],
  total: 250,
};
export function label(o) {
  if (o.total > 100) return \`big order \${o.id}\`;
  return "order " + o.id;
}

// and the trap with no semicolon               what Prettier makes of it: one line, as the language reads it
//   const first = names                        const first = names[(1, 2)].forEach(show);
//   [1, 2].forEach(show)`,
      B('قضى الفريق نصف اجتماع في السؤال: مسافتان أم أربع؟ بعد شهر لم يتذكر أحد ما القرار، وفي المشروع الشكلان معاً.', 'The team spent half a meeting on the question: two spaces or four? A month later nobody remembered the decision, and the project had both.'), { show: 1, lang: 'text' }),
    L(B('المحرر، ونهاية السطر', 'The editor, and the end of a line'),
      B('**التنسيق عند الحفظ.** في VS Code ثبّت إضافة Prettier، وضع هذا في `.vscode/settings.json` داخل المشروع، فيأخذه كل من يفتحه:\n\n```text\n{\n  "editor.formatOnSave": true,\n  "editor.defaultFormatter": "esbenp.prettier-vscode"\n}\n```\n\nمن الآن تكتب كما تشاء، وتحفظ، فيترتب.\n\n**ولمن لا يستعمل VS Code** ملف `.editorconfig`، تفهمه محررات كثيرة: المسافات، والترميز، ونهاية السطر. ويقرؤه Prettier أيضاً: كتبنا فيه `indent_size = 4`، فكتب أربع مسافات دون أي إعداد آخر.\n\n**ونهاية السطر فخ قديم على Windows.** ما تراه سطراً ينتهي بحرف لا يُرى:\n\n| النظام | ما يُكتب | الاسم |\n|---|---|---|\n| ‏Linux و macOS | `\\n` | LF |\n| ‏Windows قديماً | `\\r\\n` | CRLF |\n\nشغّل المثال: ملف جاء من Windows، فصار اسم البن `"Decaf\\r"`، ولا يساوي `"Decaf"`، ولا ترى الفرق بعينك.\n\nوقد يأتيك هذا من حيث لا تنتظر. جربنا: على Windows ومع الإعداد `core.autocrlf true` يأخذ Git ملفاً فيه LF ويضعه على القرص بـCRLF. فقال `prettier --check` إن الملف خاطئ، ولم يلمسه أحد. والحل سطر في ملف `.gitattributes` في المشروع، فلا يبقى الأمر لإعداد كل جهاز:\n\n```text\n* text=auto eol=lf\n```\n\nأضفناه، فعاد الملف بـLF ونجح الفحص.',
        '**Format on save.** In VS Code install the Prettier extension, and put this into `.vscode/settings.json` inside the project, so that everybody who opens it gets it:\n\n```text\n{\n  "editor.formatOnSave": true,\n  "editor.defaultFormatter": "esbenp.prettier-vscode"\n}\n```\n\nFrom now on you write as you like, save, and it falls into place.\n\n**And for those who do not use VS Code** there is a file `.editorconfig`, understood by many editors: the spaces, the encoding, the end of a line. Prettier reads it too: we wrote `indent_size = 4` in it, and it put four spaces with no other setting.\n\n**And the end of a line is an old trap on Windows.** What you see as a line ends with a character that you do not see:\n\n| The system | what is written | The name |\n|---|---|---|\n| Linux and macOS | `\\n` | LF |\n| Windows, of old | `\\r\\n` | CRLF |\n\nRun the example: a file came from Windows, so the name of the coffee became `"Decaf\\r"`. It is not equal to `"Decaf"`, and your eye sees no difference.\n\nIt may also come from where you do not expect it. We tried: on Windows, with the setting `core.autocrlf true`, Git takes a file with LF and puts it on the disk with CRLF. So `prettier --check` said that the file was wrong, and nobody had touched it. The cure is one line in a file `.gitattributes` in the project, so that it does not depend on the settings of each computer:\n\n```text\n* text=auto eol=lf\n```\n\nWe added it, the file came back with LF, and the check passed.'),
      `const file = "Decaf\\r\\nHouse blend\\r\\n";                  // saved by an old program on Windows
const names = file.split("\\n");

console.log(names[0] === "Decaf");                         // false!
console.log(names[0].length);                              // 6, and you count five letters
console.log(JSON.stringify(names[0]));                     // and there it is

const rightly = file.split(/\\r?\\n/).filter(Boolean);       // with or without the \\r
console.log(rightly, rightly[0] === "Decaf");`,
      B('رفض النظام كلمة مرور صحيحة يومين كاملين: قرأها السكربت من ملف كُتب على Windows، وفي آخرها `\\r`.', 'For two whole days the system refused a password that was right: the script had read it from a file written on Windows, with a `\\r` at its end.'), { run: 'js' }),
    L(B('أمر واحد: `npm run check`', 'One command: `npm run check`'),
      B('عندك الآن أربعة حراس. ومن يتذكر أربعة أوامر قبل كل حفظ؟ لا أحد. فاجمعها في **أمر واحد** كما في المثال.\n\nالعلامة `&&` تعني: نفّذ التالي **فقط إن نجح** ما قبله. والترتيب من الأسرع إلى الأبطأ، لتعرف مبكراً.\n\nجربناه على مشروع صغير بـTypeScript و Vitest: نحو **12 ثانية** على جهاز مشغول. ثم وضعنا خطأ واحداً كل مرة:\n\n| ما أفسدناه | من أوقفه | ماذا قال |\n|---|---|---|\n| مسافتان بدل واحدة | ‏Prettier | `[warn] src/price.ts` |\n| ‏`let` لما لا يتغير | ‏ESLint | `\'sum\' is never reassigned. Use \'const\' instead` |\n| ‏`price * "2"` | ‏TypeScript | `error TS2363: The right-hand side …` |\n| خصم 5% بدل 10% | الاختبار | `expected 9500 to be 9000` |\n\nأربعة أخطاء، وأربعة حراس مختلفون. **لا واحد منهم يغني عن الآخر.**\n\nوأضف إلى `tsconfig.json` الخيار `noUnusedLocals`، فيقول TypeScript أيضاً إن متغيراً لم يُقرأ.\n\n**وهذا الأمر هو العقد.** حين يقول أحد «انتهيت»، فمعناه: ‏`npm run check` ينجح. وغداً يكتبه شخص جديد فيعرف حال المشروع، ويشغّله الخادم نفسه، لا نسخة أخرى منه.\n\n**قاعدتان ليبقى حياً:** أن يبقى أقل من دقيقة، وإلا توقف الناس عن تشغيله. وأن يكون أخضر **دائماً**: أمر أحمر منذ أسبوع لا يقول شيئاً.',
        'You have four guards now. Who remembers four commands before every save? Nobody. So put them into **one command**, as in the example.\n\nThe sign `&&` means: do the next one **only if** the one before went well. And the order is from the fastest to the slowest, so that you learn early.\n\nWe tried it on a small project with TypeScript and Vitest: about **12 seconds** on a busy computer. Then we planted one mistake at a time:\n\n| What we spoiled | Who stopped it | What it said |\n|---|---|---|\n| two spaces in place of one | Prettier | `[warn] src/price.ts` |\n| a `let` for what never changes | ESLint | `\'sum\' is never reassigned. Use \'const\' instead` |\n| `price * "2"` | TypeScript | `error TS2363: The right-hand side …` |\n| a discount of 5% in place of 10% | the test | `expected 9500 to be 9000` |\n\nFour mistakes, four different guards. **None of them replaces another.**\n\nAnd add the option `noUnusedLocals` to `tsconfig.json`, and TypeScript also tells you about a variable that nobody reads.\n\n**This command is the contract.** When somebody says “done”, it means: `npm run check` passes. Tomorrow a newcomer types it and knows how the project is doing, and the server runs the same one, and not another copy of it.\n\n**Two rules that keep it alive:** it stays under a minute, or people stop running it. And it is **always** green: a command that has been red for a week says nothing.'),
      `{
  "name": "mokha-shop",
  "private": true,
  "type": "module",
  "scripts": {
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "lint": "eslint . --max-warnings 0",
    "types": "tsc --noEmit",
    "test": "vitest run",
    "check": "npm run format:check && npm run lint && npm run types && npm run test"
  }
}`,
      B('كان الأمر يأخذ إحدى عشرة دقيقة. فصار الفريق يكتب «فحصته» بدل أن يفحصه، حتى جاء يوم كان فيه أحمر منذ ثلاثة أسابيع.', 'The command took eleven minutes. So the team came to write “checked” in place of checking, until one day it turned out to have been red for three weeks.'), { show: 1, lang: 'text' }),
    L(B('مشروع قديم، وأداتان تتشاجران', 'An old project, and two tools that quarrel'),
      B('**تدخل Prettier في مشروع عمره ثلاث سنوات؟** سيعيد كتابة كل الملفات. فافعلها في **تغيير واحد وحده**، لا شيء فيه غير الشكل:\n\n1. اتفق مع الفريق على يوم لا عمل مفتوحاً فيه.\n2. ‏`npx prettier --write .` ثم شغّل الاختبارات.\n3. احفظ هذا التغيير وحده باسم واضح: «شكل فقط».\n4. ومن الغد: التنسيق عند الحفظ، و`--check` في الأمر الواحد.\n\nلو خلطته بإصلاح، لعدت إلى قصة سارة وعمر: خطأ بين ألف سطر.\n\n**والشجار.** في إعدادات قديمة تجد قواعد **شكل** داخل ESLint، مثل `quotes` و`semi` و`indent`. جربنا قاعدة تطلب علامة مفردة، مع Prettier الذي يكتب مزدوجة:\n\n```text\nnpx prettier --write a.js     يكتب  "x"\nnpx eslint a.js               error  Strings must use singlequote   quotes\nnpx eslint --fix a.js         يكتب  \'x\'\nnpx prettier --check a.js     [warn] a.js\n```\n\nدائرة لا تنتهي. والقاعدة بسيطة: **الشكل لـPrettier وحده**. احذف قواعد الشكل من ESLint. وهي نفسها معلّمة بأنها متروكة (deprecated) منذ النسخة 8.53، و`recommended` لا تشغّل واحدة منها. وإن كانت تأتيك من مجموعة جاهزة، فالحزمة `eslint-config-prettier` تطفئها كلها، وتوضع **آخر** القائمة.\n\n**وما لا تصلحه أي أداة:** الدالتان في المثال منسّقتان تماماً، ولا ملاحظة عليهما. لكنك تفهم واحدة منهما فقط. فالاسم عملك أنت، وهو موضوع اليوم الخامس.',
        '**Bringing Prettier into a project that is three years old?** It will write all of the files again. So do it in **a single change of its own**, with nothing in it but looks:\n\n1. Agree with the team on a day when no work is open.\n2. `npx prettier --write .`, and then run the tests.\n3. Save this change on its own under a clear name: “looks only”.\n4. And from the next day: format on save, and `--check` in the one command.\n\nIf you mix it with a repair, you are back in the story of Sara and Omar: one mistake among a thousand lines.\n\n**And the quarrel.** In old settings you find rules about **looks** inside ESLint, such as `quotes`, `semi` and `indent`. We tried a rule that asks for single quotes, together with Prettier, which writes double ones:\n\n```text\nnpx prettier --write a.js     writes  "x"\nnpx eslint a.js               error  Strings must use singlequote   quotes\nnpx eslint --fix a.js         writes  \'x\'\nnpx prettier --check a.js     [warn] a.js\n```\n\nA circle without an end. The rule is simple: **looks belong to Prettier alone**. Delete the rules about looks from ESLint. They are marked as deprecated since version 8.53 anyway, and `recommended` turns on none of them. If they reach you from a ready set, the package `eslint-config-prettier` switches them all off, and it goes **last** in the list.\n\n**And what no tool repairs:** the two functions in the example are formatted perfectly, and there is no remark about either. Yet you understand only one of them. The name is your work, and the subject of day five.'),
      `const d = (a, b) => {
  const x = a.filter((i) => i.s === 2 && b - i.t > 172800000);
  return x.length;
};

const DAY = 24 * 60 * 60 * 1000;
const PAID = 2;
const countLateOrders = (orders, now) => {
  const late = orders.filter((order) => order.status === PAID && now - order.paidAt > 2 * DAY);
  return late.length;
};

const now = Date.parse("2027-01-10T09:00:00Z");
console.log(d([{ s: 2, t: now - 200000000 }, { s: 1, t: 0 }], now));
console.log(countLateOrders([{ status: PAID, paidAt: now - 200000000 }, { status: 1, paidAt: 0 }], now));`,
      B('شغّل سامي Prettier على المشروع كله داخل إصلاح صغير في آخر ليلة. 214 ملفاً، وثلاثة زملاء قضوا الصباح يحلون التعارض.', 'Late one night Sami ran Prettier on the whole project, inside a small repair. 214 files, and three colleagues spent the morning on the conflicts.'), { run: 'js' })
  ],
  practice: [
    P('شغّل المثال الأول. ثم احذف من `sara` الجزء الأخير ‏`.replace(">= 10", "> 10")`.', 'Run the first example. Then delete the last part of `sara`, the `.replace(">= 10", "> 10")`.', 'السطر الأول يبقى 9. والثاني قائمة فارغة: لم يتغير شيء له معنى.', 'The first line still says 9. The second is an empty list: nothing with a meaning has changed.'),
    P('على جهازك: ثبّت Prettier في مشروع الأمس، وانسخ إليه الكود المكتوب على عجل. شغّل `--check` ثم `--write` ثم `--check`.', 'On your computer: install Prettier in yesterday\'s project, and copy the code written in a hurry into it. Run `--check`, then `--write`, then `--check`.', '‏[warn] باسم الملف، ثم اسم الملف مع وقته، ثم All matched files use Prettier code style!', 'A [warn] with the name of the file, then the name with its time, then All matched files use Prettier code style!'),
    P('شغّل مثال نهاية السطر، ثم غيّر `split(/\\r?\\n/)` إلى `split("\\n")`. ماذا صار في القائمة؟', 'Run the example with the ends of lines, then change the `split(/\\r?\\n/)` into `split("\\n")`. What has the list become?', '‏الأسماء تنتهي بـ\\r، والمقارنة صارت false.', 'The names end with a \\r, and the comparison has become false.'),
    P('شغّل التنسيق عند الحفظ في محررك. اكتب سطراً طويلاً فيه كائن من خمسة حقول واحفظ.', 'Turn on format on save in your editor. Write one long line with an object of five fields, and save.', 'انقسم السطر إلى حقل في كل سطر، دون أن تلمسه.', 'The line has split into one field per line, without your touching it.'),
    P('أضف سكربت `check` إلى مشروع عندك فيه اختبارات. ثم أفسد الأشياء الأربعة في الجدول واحداً بعد واحد، وشغّله كل مرة.', 'Add the `check` script to a project of yours that has tests. Then spoil the four things in the table, one after another, and run it each time.', 'كل مرة يتوقف عند حارس مختلف، ولا يصل إلى ما بعده.', 'Each time it stops at another guard, and does not reach the ones after it.'),
    P('افتح ملفات مشروعك وابحث عن قواعد شكل داخل إعدادات ESLint: ‏`quotes` أو `semi` أو `indent` أو `max-len`.', 'Open the files of your project and look for rules about looks inside the ESLint settings: `quotes`, `semi`, `indent` or `max-len`.', 'إن وجدت واحدة فاحذفها، وشغّل الأداتين بالترتيب: كلتاهما راضية.', 'If you find one, delete it, and run both tools one after the other: both are content.')
  ],
  drills: [
    D(B('اكتب منسّقاً صغيراً. ‏`tidy(text)`: نهاية كل سطر `\\n` لا `\\r\\n`، ولا مسافات في آخر السطر، وكل علامة جدولة (tab) في **أول** السطر تصير مسافتين، وفي آخر الملف `\\n` واحدة فقط. والنص الفارغ أو الذي فيه مسافات فقط يصير فارغاً.', 'Write a little formatter. `tidy(text)`: every line ends with `\\n` and not `\\r\\n`, there are no spaces at the end of a line, every tab at the **beginning** of a line becomes two spaces, and the file ends with exactly one `\\n`. An empty text, or one with nothing but spaces, becomes empty.'),
      `function tidy(text) {
  return text.trim();
}`,
      { test: `expect(tidy("a = 1;  \\r\\nb = 2;\\r\\n"), "a = 1;\\nb = 2;\\n", "the ends of the lines");
expect(tidy("if (x) {\\n\\t\\ty();\\n\\t}"), "if (x) {\\n    y();\\n  }\\n", "tabs at the beginning");
expect(tidy('const t = "a\\tb";\\n'), 'const t = "a\\tb";\\n', "a tab in the middle stays");
expect(tidy("a\\n\\n\\nb\\n\\n\\n"), "a\\n\\n\\nb\\n", "one end of the file");
expect(tidy("  \\n \\r\\n"), "", "nothing but spaces");
expect(tidy("  first line begins with spaces"), "  first line begins with spaces\\n", "the beginning is not touched");
const once = tidy("\\tx \\r\\n\\r\\n");
expect(tidy(once), once, "a second time changes nothing");` },
      [B('قسّم بـ`/\\r?\\n/`، وعالج كل سطر، ثم اجمع.', 'Split with `/\\r?\\n/`, deal with each line, and join them again.'), B('‏`line.replace(/^\\t+/, (tabs) => "  ".repeat(tabs.length))` تمسك ما في أول السطر فقط.', '`line.replace(/^\\t+/, (tabs) => "  ".repeat(tabs.length))` catches only what stands at the beginning.'), B('في النهاية `trimEnd()` تزيل الأسطر الفارغة الأخيرة، ثم أضف `\\n` إن بقي شيء.', 'At the end `trimEnd()` takes the last empty lines away, and then you add a `\\n` if anything is left.')],
      `function tidy(text) {
  const lines = text.split(/\\r?\\n/).map((line) =>
    line.replace(/^\\t+/, (tabs) => "  ".repeat(tabs.length)).trimEnd());
  const body = lines.join("\\n").trimEnd();
  return body && body + "\\n";
}`),
    D(B('هكذا يكتب Prettier جدولاً في ملف README: كل عمود بعرض أطول خلية فيه، و3 على الأقل، والشرطات تملأ العرض. اكتب `table(rows)`: الصف الأول هو العنوان.', 'This is how Prettier writes a table in a README file: each column is as wide as its longest cell, and at least 3, and the dashes fill the width. Write `table(rows)`: the first row is the heading.'),
      `function table(rows) {
  return rows.map((row) => \`| \${row.join(" | ")} |\`).join("\\n");
}`,
      { test: `expect(table([["a", "bbbb"], ["long cell", "x"]]), "| a         | bbbb |\\n| --------- | ---- |\\n| long cell | x    |", "as Prettier 3.10 wrote it");
expect(table([["n", "x"], ["1", "2"]]), "| n   | x   |\\n| --- | --- |\\n| 1   | 2   |", "three at least");
expect(table([["bags", "riyals"]]), "| bags | riyals |\\n| ---- | ------ |", "only a heading");
expect(table([["name", "bags"], ["Decaf", 12]]), "| name  | bags |\\n| ----- | ---- |\\n| Decaf | 12   |", "numbers are cells too");` },
      [B('احسب العرض أولاً: لكل عمود أكبر طول بين الصفوف كلها.', 'Work out the widths first: for each column the greatest length among all rows.'), B('‏`Math.max(3, ...rows.map((row) => String(row[i]).length))`.', '`Math.max(3, ...rows.map((row) => String(row[i]).length))`.'), B('‏`padEnd` تملأ الخلية، و`"-".repeat(width)` تكتب الشرطات.', '`padEnd` fills a cell, and `"-".repeat(width)` writes the dashes.')],
      `function table(rows) {
  const widths = rows[0].map((_, i) => Math.max(3, ...rows.map((row) => String(row[i]).length)));
  const line = (cells) => \`| \${cells.map((cell, i) => String(cell).padEnd(widths[i])).join(" | ")} |\`;
  const [heading, ...rest] = rows;
  return [line(heading), line(widths.map((width) => "-".repeat(width))), ...rest.map(line)].join("\\n");
}`),
    D(B('اكتب `check(steps)` تعمل مثل `&&`: تشغّل الخطوات بالترتيب، وتتوقف عند أول فشل. كل خطوة `{ name, run }`، و`run` تعيد رمز خروج (أو وعداً به)، وقد ترمي خطأ، فيُحسب 1. النتيجة `{ code, ran, failed }`: رمز الخروج، وأسماء ما عمل، واسم ما فشل أو `null`.', 'Write `check(steps)`, which works like `&&`: it runs the steps in order and stops at the first failure. Each step is `{ name, run }`, where `run` returns an exit code (or a promise of one), and may throw, which counts as 1. The result is `{ code, ran, failed }`: the exit code, the names of what was run, and the name of what failed, or `null`.'),
      `async function check(steps) {
  const codes = await Promise.all(steps.map((step) => step.run()));
  return { code: Math.max(...codes), ran: steps.map((step) => step.name), failed: null };
}`,
      { test: `const log = [];
const step = (name, code, ms = 0) => ({ name, run: async () => { log.push("start " + name); await new Promise((done) => setTimeout(done, ms)); log.push("end " + name); return code; } });
expect(await check([step("format", 0, 20), step("lint", 0), step("test", 0)]), { code: 0, ran: ["format", "lint", "test"], failed: null }, "all green");
expect(log, ["start format", "end format", "start lint", "end lint", "start test", "end test"], "one after the other");
log.length = 0;
expect(await check([step("format", 0), step("types", 2), step("test", 0)]), { code: 2, ran: ["format", "types"], failed: "types" }, "stops, and keeps the code");
expect(log.includes("start test"), false, "what comes after is not run");
expect(await check([{ name: "lint", run: () => { throw new Error("not installed"); } }, step("test", 0)]), { code: 1, ran: ["lint"], failed: "lint" }, "a step that throws");
expect(await check([{ name: "plain", run: () => 0 }]), { code: 0, ran: ["plain"], failed: null }, "a step without a promise");
expect(await check([]), { code: 0, ran: [], failed: null }, "no steps");` },
      [B('‏`for … of` مع `await` داخلها تعمل واحدة بعد الأخرى. أما `Promise.all` فتبدأ الكل معاً.', 'A `for … of` with an `await` inside works one after the other. `Promise.all` starts them all together.'), B('ضع `try` حول الخطوة الواحدة، لا حول الحلقة.', 'Put the `try` around the single step, and not around the loop.'), B('عند أول رمز غير الصفر: ‏`return { code, ran, failed: step.name }`.', 'At the first code that is not zero: `return { code, ran, failed: step.name }`.')],
      `async function check(steps) {
  const ran = [];
  for (const step of steps) {
    ran.push(step.name);
    let code;
    try { code = await step.run(); } catch { code = 1; }
    if (code !== 0) return { code, ran, failed: step.name };
  }
  return { code: 0, ran, failed: null };
}`),
    D(B('اقرأ `.editorconfig`. ‏`settings(text, file)` تعيد الإعدادات التي تخص ملفاً: القسم `[*]` لكل الملفات، و`[*.md]` لما ينتهي بـ`.md`، واللاحق يغلب السابق. الأسطر التي تبدأ بـ`#` أو `;` تعليقات. والأرقام تصير أرقاماً، و`true` و`false` قيماً منطقية. وما قبل أول قسم لا يُحسب.', 'Read an `.editorconfig`. `settings(text, file)` returns the settings for one file: the section `[*]` is for all files, `[*.md]` for those that end with `.md`, and the later ones win over the earlier. Lines that begin with `#` or `;` are comments. Numbers become numbers, and `true` and `false` become booleans. What stands before the first section does not count.'),
      `function settings(text, file) {
  const found = {};
  for (const line of text.split("\\n")) {
    const [name, value] = line.split("=");
    found[name] = value;
  }
  return found;
}`,
      { test: `const text = \`root = true

# for everything
[*]
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true

; words are long
[*.md]
indent_size = 4
trim_trailing_whitespace = false
\`;
expect(settings(text, "src/price.js"), { indent_style: "space", indent_size: 2, end_of_line: "lf", insert_final_newline: true }, "a JavaScript file");
expect(settings(text, "README.md"), { indent_style: "space", indent_size: 4, end_of_line: "lf", insert_final_newline: true, trim_trailing_whitespace: false }, "the later section wins");
expect(settings(text, "amd"), settings(text, "x.js"), "a name that only looks like .md");
expect(settings("[*.md]\\nindent_size=8", "a.js"), {}, "nothing for this file");
expect(settings(text.replaceAll("\\n", "\\r\\n"), "README.md").indent_size, 4, "a file from Windows");` },
      [B('احفظ أثناء المرور هل القسم الحالي يخص الملف: ‏`let applies = false`.', 'Remember on the way whether the present section is for this file: `let applies = false`.'), B('القسم `*` للكل. والقسم `*.md`: احذف النجمة واسأل `file.endsWith(".md")`.', 'The section `*` is for all. For the section `*.md` take the star away and ask `file.endsWith(".md")`.'), B('قسّم بـ`/\\r?\\n/`، واستعمل `trim()` على الاسم والقيمة.', 'Split with `/\\r?\\n/`, and use `trim()` on the name and on the value.')],
      `function settings(text, file) {
  const found = {};
  const read = (value) => (value === "true" ? true : value === "false" ? false : /^\\d+$/.test(value) ? Number(value) : value);
  let applies = false;
  for (const raw of text.split(/\\r?\\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#") || line.startsWith(";")) continue;
    const section = /^\\[(.+)\\]$/.exec(line);
    if (section) { applies = file.endsWith(section[1].replace("*", "")); continue; }
    if (!applies) continue;
    const [name, value] = line.split("=").map((part) => part.trim());
    found[name] = read(value);
  }
  return found;
}`),
    M(B('اكتب الأمر الذي **ينظر** إلى شكل كل الملفات ولا يغيّر شيئاً، ويُفشل إن وجد ملفاً مختلفاً.', 'Write the command that **looks** at the shape of all files and changes nothing, and fails if it finds one that differs.'), ['npx prettier --check .', 'npx prettier . --check', 'npx prettier -c .', 'npx prettier . -c'],
      [B('هذا ما يعمل على الخادم. والخيار الآخر يكتب الملفات.', 'This is the one for the server. The other option writes the files.'), B('كلمة معناها: افحص.', 'A word that means: look whether it is right.')], `Checking formatting...
[warn] src/order.js
[warn] Code style issues found in the above file. Run Prettier with --write to fix.`)
  ],
  code: [
    C(B('‏`check.mjs`: الفحوص كلها، واحدة بعد الأخرى، مع الوقت', '`check.mjs`: all of the checks, one after the other, with their times'), `// check.mjs                 node check.mjs          in package.json: "check": "node check.mjs"
import { spawnSync } from "node:child_process";

const steps = [["the looks", "npm run format:check"], ["the rules", "npm run lint"], ["the types", "npm run types"], ["the tests", "npm run test"]];

for (const [name, command] of steps) {
  const began = Date.now();
  const { status, stdout, stderr } = spawnSync(command, { shell: true, encoding: "utf8" });      // fixed texts only: nothing of a user in here
  const time = ((Date.now() - began) / 1000).toFixed(1);
  if (status === 0) { console.log(\`✓ \${name} (\${time} s)\`); continue; }

  console.log(stdout + stderr);                       // the full report, and only of the one that failed
  console.log(\`✗ \${name} (\${time} s): \${command}\`);
  process.exit(1);
}
console.log("ready to hand over");`, { show: 1, lang: 'js' })
  ],
  words: [
    W('formatter', 'أداة تكتب الكود من جديد بشكل واحد دون أن تغيّر معناه', 'a tool that writes code again in one shape, without changing its meaning', 'npx prettier --write .'),
    W('Prettier', 'أشهر أداة تنسيق لـJavaScript، خياراتها قليلة عن قصد', 'the best known formatter for JavaScript, with few options on purpose', 'npm install --save-dev --save-exact prettier'),
    W('format on save', 'أن يرتب المحرر الملف كلما حفظته', 'the editor puts the file in shape whenever you save it', '"editor.formatOnSave": true'),
    W('EditorConfig', 'ملف صغير يقول لكل محرر: المسافات والترميز ونهاية السطر', 'a small file that tells every editor about spaces, encoding and the end of a line', '[*]  indent_size = 2'),
    W('line ending', 'حرف لا يُرى في آخر السطر: LF أو CRLF', 'the character you do not see at the end of a line: LF or CRLF', 'text.split(/\\r?\\n/)'),
    W('check script', 'أمر واحد في package.json يشغّل كل الفحوص بالترتيب', 'one command in package.json that runs all of the checks in order', 'npm run check')
  ],
  read: [
    R('Prettier: why Prettier?', 'https://prettier.io/docs/why-prettier', 'لماذا تكفي خيارات قليلة، بكلمات من كتبوها', 'Why a few options are enough, in the words of its authors'),
    R('EditorConfig', 'https://editorconfig.org/', 'كل الخصائص، وأي محرر يفهمها دون إضافة', 'All of the properties, and which editors understand them without an extension')
  ],
  challenge: B('أدخل Prettier في أقدم مشروع عندك. قبلها شغّل الاختبارات، وبعدها شغّلها ثانية: النتيجة نفسها. ثم عُدّ الملفات التي تغيرت، واكتب: كم ملفاً كان يكفيه التنسيق عند الحفظ منذ البداية؟ وأضف `npm run check`، واجعله أقل من دقيقة.',
        'Bring Prettier into your oldest project. Run the tests before it, and again after it: the same result. Then count the files that changed, and write down how many of them format on save would have spared you from the start. Add `npm run check`, and bring it under a minute.'),
  quiz: [
    Q(B('ما أهم سبب لأداة التنسيق؟', 'What is the most important reason for a formatter?'), [
      B('يبقى في كل تغيير ما له معنى فقط', 'Only what has a meaning is left in each change'),
      B('يصير البرنامج أسرع لأن ملفاته أصغر', 'The program gets faster, as its files are smaller'),
      B('تختفي الأخطاء التي لا يراها الـlinter', 'The mistakes that the linter does not see go away'),
      B('يصير الكود جميلاً في صور الشاشة', 'The code becomes beautiful on screenshots')
    ], B('حين يكون للكود شكل واحد، لا يظهر في المقارنة إلا ما تغيّر معناه. فلا يختبئ خصم خاطئ بين ألف مسافة.', 'When code has a single shape, a comparison shows only what changed its meaning. A wrong discount cannot hide among a thousand spaces.')),
    Q(B('أي أمر يناسب الخادم الذي يفحص كل تغيير؟', 'Which command suits the server that checks every change?'), [
      '`npx prettier --check .`',
      '`npx prettier --write .`',
      '`npx eslint . --fix`',
      '`npm install prettier`'
    ], B('الخادم ينظر ويقول نعم أو لا. ولو كتب الملفات هناك لضاع ما كتبه، ونجح الفحص وكودك ما زال مختلفاً.', 'The server looks, and says yes or no. If it wrote the files there, its work would be lost, and the check would pass while your code is still different.')),
    Q(B('الكلمة في الملف هي `Decaf`، والمقارنة بـ`"Decaf"` تعطي `false`، والملف جاء من Windows. ماذا تفحص؟', 'The word in the file is `Decaf`, comparing it with `"Decaf"` gives `false`, and the file came from Windows. What do you look at?'), [
      B('هل بقي `\\r` في آخر الكلمة', 'Whether a `\\r` is left at the end of the word'),
      B('هل الملف محفوظ بترميز `UTF-8`', 'Whether the file is saved as `UTF-8`'),
      B('هل الحرف الأول كبير أم صغير', 'Whether the first letter is a capital or not'),
      B('هل استعملت `==` بدل `===`', 'Whether you used `==` in place of `===`')
    ], B('السطر على Windows ينتهي بحرفين. إن قسّمت بـ`\\n` وحدها بقي الأول في آخر كل كلمة. واطبع بـJSON.stringify لتراه.', 'A line on Windows ends with two characters. If you split with `\\n` alone, the first of them stays at the end of every word. Print with JSON.stringify to see it.')),
    Q(B('الأمر: ‏`format && lint && types && test`. فشل `lint`. ماذا يحدث لـ`test`؟', 'The command is `format && lint && types && test`. The `lint` failed. What happens to `test`?'), [
      B('لا يعمل أبداً، والأمر كله يفشل', 'It does not run, and the whole command fails'),
      B('يعمل، والأمر كله يفشل في آخره', 'It runs, and the whole command fails at its end'),
      B('يعمل، والنتيجة نتيجة الأخير وحده', 'It runs, and the result is that of the last one alone'),
      B('لا يعمل، والأمر ينجح مع تحذير', 'It does not run, and the command passes with a warning')
    ], B('تعني ‎&&‎: نفّذ التالي إن نجح السابق. لذلك نضع الأسرع أولاً، لتعرف بعد ثانية لا بعد دقيقة.', 'The && means: do the next if the one before went well. That is why the fastest goes first, so that you know after a second, and not after a minute.')),
    Q(B('‏ESLint يطلب علامة مفردة، وPrettier يكتب مزدوجة. ما الحل؟', 'ESLint asks for single quotes, and Prettier writes double ones. What is the cure?'), [
      B('أحذف قاعدة العلامات من ESLint', 'Delete the rule about quotes from ESLint'),
      B('أشغّل ESLint دائماً بعد Prettier', 'Always run ESLint after Prettier'),
      B('أكتب `prettier-ignore` في كل ملف', 'Write `prettier-ignore` in every file'),
      B('أجعل القاعدة `warn` فلا تُفشل', 'Make the rule a `warn`, so that it does not fail')
    ], B('الشكل لأداة واحدة. وإلا كتبت كل أداة ما تفسده الأخرى، وواحدة منهما حمراء دائماً.', 'The looks belong to one tool. Otherwise each writes what the other spoils, and one of them is always red.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst lines = "Decaf\\r\\nMug\\r\\n".split("\\n");\nconsole.log(lines[1].length);\n```', 'What does this code print?\n\n```js\nconst lines = "Decaf\\r\\nMug\\r\\n".split("\\n");\nconsole.log(lines[1].length);\n```'), ['4'], B('ثلاثة أحرف ظاهرة، وبعدها \\r التي بقيت لأننا قسّمنا بـ\\n وحدها.', 'Three letters that you see, and the \\r that stayed behind, as we split with \\n alone.'), {}),
    T(B('ما الخيار الذي يجعل Prettier **يكتب** الملفات؟ اكتبه مع الشرطتين.', 'Which option makes Prettier **write** the files? Write it with its two dashes.'), ['--write', '-w'], B('هذا لجهازك. وعلى الخادم --check التي تنظر فقط ولا تغيّر كودك.', 'This one is for your computer. On the server it is --check, which only looks and does not change your code.'), {}),
    T(B('اسم الملف الذي يقول لـGit أي نهاية سطر يكتب في هذا المشروع؟', 'What is the name of the file that tells Git which ends of lines to write in this project?'), ['.gitattributes', 'gitattributes'], B('فيه السطر: ‎* text=auto eol=lf‎. ولأنه داخل المشروع، لا يعتمد الأمر على إعداد كل جهاز.', 'It holds the line: * text=auto eol=lf. As it is inside the project, nothing depends on the settings of each computer.'), {}),
    O(B('رتّب إدخال Prettier في مشروع قديم.', 'Put the steps of bringing Prettier into an old project in order.'), [
      B('اتفق على يوم لا عمل مفتوحاً فيه', 'Agree on a day when no work is open'),
      B('شغّل الاختبارات وتأكد أنها خضراء', 'Run the tests, and see that they are green'),
      B('‏`npx prettier --write .`', '`npx prettier --write .`'),
      B('شغّل الاختبارات ثانية', 'Run the tests again'),
      B('احفظ التغيير وحده باسم «شكل فقط»', 'Save the change on its own, as “looks only”')
    ], B('الاختبارات قبل وبعد تقول إن المعنى لم يتغير. والتغيير الوحيد النظيف يستطيع الجميع أن يتخطاه.', 'The tests before and after say that the meaning has not changed. And a clean change of its own is one that everybody can skip.'))
  ]
};
