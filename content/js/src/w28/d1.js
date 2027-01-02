// JavaScript week 28, day 1 — ESLint: a reader that never tires; the settings file, a promise nobody waits for, --fix and what it leaves, silence with a reason, an old project, a rule of your own.
// Checked 2027-01-02: every report in this lesson is the output of ESLint 10.17.0 with typescript-eslint 8.79.0 and TypeScript 6.0.3 on the code that is shown (only the folder names are shortened).
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أداة تقرأ الكود قبل أن يعمل', 'A tool that reads the code before it runs'),
  goal: B('تضيف ESLint إلى مشروع، وتقرأ تقريره، وتصلح الوعد الذي لا ينتظره أحد، وتسكت قاعدة بسبب مكتوب، وتكتب قاعدة من عندك.',
        'You add ESLint to a project, read its report, repair the promise that nobody waits for, silence a rule with a written reason, and write a rule of your own.'),
  learn: [
    L(B('سليم في اللغة، وخاطئ في المعنى', 'Right in the language, and wrong in the meaning'),
      B('سألت هدى: كم دفع الزبائن اليوم؟ قال التقرير: **صفر**. وكان الدرج ممتلئاً.\n\nشغّل المثال. لا رسالة خطأ، ولا شيء أحمر. في السطر `if (order.total = 0)` علامة `=` واحدة: فلم **نسأل** هل المجموع صفر، بل **جعلناه** صفراً. والأسوأ أن الطلبات نفسها فسدت.\n\nجرّبنا الكود نفسه على TypeScript: لا يقول شيئاً، فالنوع `number` صحيح. اللغة تسمح بهذا. لكن لا أحد يقصده.\n\n**الـlinter** أداة تقرأ الكود **دون أن تشغّله**، وتبحث عن أشكال يعرف الناس أنها أخطاء. وأشهرها لـJavaScript هي **ESLint**. هذا ما قالته عن ملف فيه هذه الدالة:\n\n```text\n  3:7   error  \'count\' is assigned a value but never used                       no-unused-vars\n  5:9   error  Expected a conditional expression and instead saw an assignment  no-cond-assign\n  6:22  error  Expected \'===\' and instead saw \'==\'                              eqeqeq\n  9:3   error  Unreachable code                                                 no-unreachable\n```\n\nصار عندك ثلاثة حراس، وكل واحد يرى ما لا يراه غيره:\n\n| الحارس | السؤال الذي يجيب عنه |\n|---|---|\n| ‏TypeScript | هل تتوافق القطع؟ نص مكان رقم، وحقل غير موجود |\n| ‏ESLint | هل هذا الشكل خطأ معروف؟ متغير منسي، ووعد لم ينتظره أحد |\n| الاختبارات | هل الجواب **صحيح**؟ الخصم 10% لا 15% |',
        'Huda asked: how much did the customers pay today? The report said **zero**. And the drawer was full.\n\nRun the example. No error message, nothing red. In the line `if (order.total = 0)` there is a single `=`: we did not **ask** whether the total is zero, we **made** it zero. Worse still, the orders themselves are spoiled.\n\nWe tried the same code with TypeScript: it says nothing, as the type `number` is right. The language allows this. But nobody means it.\n\n**A linter** is a tool that reads code **without running it**, and looks for shapes that people know to be mistakes. The best known one for JavaScript is **ESLint**. This is what it said about a file with this function:\n\n```text\n  3:7   error  \'count\' is assigned a value but never used                       no-unused-vars\n  5:9   error  Expected a conditional expression and instead saw an assignment  no-cond-assign\n  6:22  error  Expected \'===\' and instead saw \'==\'                              eqeqeq\n  9:3   error  Unreachable code                                                 no-unreachable\n```\n\nNow you have three guards, and each sees what the others do not:\n\n| The guard | The question it answers |\n|---|---|\n| TypeScript | Do the pieces fit? A text in place of a number, a field that is not there |\n| ESLint | Is this shape a known mistake? A forgotten variable, a promise that nobody waits for |\n| The tests | Is the answer **right**? The discount is 10%, and not 15% |'),
      `function totalPaid(orders) {
  let total = 0;
  let count = 0;                                        // nobody ever reads it
  for (const order of orders) {
    if (order.total = 0) continue;                      // one sign is missing
    if (order.status == "paid") total += order.total;
  }
  return total;
  console.log("done");                                  // nobody ever gets here
}

const orders = [{ status: "paid", total: 250 }, { status: "paid", total: 90 }];
console.log("paid today:", totalPaid(orders), "(the drawer says 340)");
console.log("and the orders are now:", orders);`,
      B('ظهر المجموع صفراً في التقرير ثلاثة أيام. ظن الجميع أن الخطأ في قاعدة البيانات، لأن البرنامج «يعمل دون أخطاء».', 'The report showed zero for three days. Everybody suspected the database, as the program was “running without errors”.'), { run: 'js' }),
    L(B('التثبيت، وملف القواعد', 'Installing it, and the file with the rules'),
      B('في مجلد المشروع:\n\n```text\nnpm install --save-dev eslint @eslint/js globals typescript-eslint typescript@6\n```\n\nثم ملف واحد في أعلى المشروع: `eslint.config.js`. اسمه في الوثائق **flat config**، وهو **قائمة** من الأجزاء تُقرأ من أعلى إلى أسفل، وما جاء لاحقاً يغلب ما قبله. اقرأ المثال سطراً سطراً:\n\n- ‏`globalIgnores`: مجلدات لا ننظر فيها أبداً. فيها ملفات تكتبها الأدوات لا أنت.\n- ‏`files`: على أي ملفات يعمل هذا الجزء.\n- ‏`extends`: مجموعة قواعد جاهزة. تبدأ بـ**recommended**: ما اتفق الناس على أنه خطأ، لا مسألة ذوق.\n- ‏`globals.node`: أسماء موجودة دون أن تعرّفها، مثل `process`. دونها يظنها ESLint كلمة كُتبت خطأ.\n- ‏`rules`: ما تزيده أنت أو تغيّره، قاعدة قاعدة.\n\nلكل قاعدة **درجة**: ‏`"error"` تُفشل الأمر، و`"warn"` تكتب ولا تُفشل، و`"off"` تصمت.\n\nثم `npx eslint .` والنقطة تعني: هذا المجلد كله. كل سطر في التقرير يقول: **السطر:العمود، الدرجة، الرسالة، اسم القاعدة**. واسم القاعدة هو ما تبحث عنه في الوثائق.\n\nلماذا `typescript@6`؟ في يناير 2027 تعمل القواعد التي تعرف الأنواع مع TypeScript الأقدم من 6.1 فقط. اقرأ سطر **peerDependencies** في صفحة الحزمة قبل أن ترفع النسخة.',
        'In the folder of the project:\n\n```text\nnpm install --save-dev eslint @eslint/js globals typescript-eslint typescript@6\n```\n\nThen a single file at the top of the project: `eslint.config.js`. The documentation calls it the **flat config**, and it is a **list** of parts that is read from top to bottom, where the later ones win over the earlier. Read the example line by line:\n\n- `globalIgnores`: folders that we never look into. They hold files written by tools, and not by you.\n- `files`: which files this part is for.\n- `extends`: a ready set of rules. Begin with **recommended**: what people agree is a mistake, and not a matter of taste.\n- `globals.node`: names that exist without your defining them, such as `process`. Without this, ESLint takes them for a typing mistake.\n- `rules`: what you add or change yourself, rule by rule.\n\nEvery rule has a **level**: `"error"` makes the command fail, `"warn"` writes and does not fail, and `"off"` is silent.\n\nThen `npx eslint .`, where the dot means: this whole folder. Each line of the report says: **line:column, level, message, name of the rule**. The name of the rule is what you look up in the documentation.\n\nWhy `typescript@6`? In January 2027 the rules that know about types work only with a TypeScript older than 6.1. Read the line **peerDependencies** on the page of the package before you move to a newer version.'),
      `// eslint.config.js
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist/", "coverage/"]),

  {                                                            // for every JavaScript file
    files: ["**/*.js"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
    rules: { eqeqeq: "error", "prefer-const": "error" },
  },

  {                                                            // and for every TypeScript file
    files: ["**/*.ts"],
    extends: [js.configs.recommended, tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true } },      // read the types of the project
    rules: { eqeqeq: "error" },
  },
]);`,
      B('نسخ عمر ملف قواعد من الإنترنت فيه 180 قاعدة. ظهرت 2,300 رسالة في أول يوم، فأطفأ الجميع الأداة في اليوم الثاني.', 'Omar copied a file with 180 rules from the internet. On the first day there were 2,300 messages, and on the second day everybody had switched the tool off.'), { show: 1, lang: 'js' }),
    L(B('الوعد الذي لا ينتظره أحد', 'The promise that nobody waits for'),
      B('وعدناك بهذا في الأسبوع 25: TypeScript يجد **نصف** أخطاء `await` المنسية. والنصف الآخر لـESLint.\n\nشغّل المثال. يقول البرنامج للزبون «شكراً» و«حُفظ الكل»، والقائمة **فارغة**. الكود لم ينتظر، فلم يُحفظ شيء بعد. ولو فشل الحفظ لما عرف أحد، لأن `try` حول نداء بلا `await` لا تمسك شيئاً.\n\nهذا ما قاله ESLint عن النسخة المكتوبة بـTypeScript:\n\n```text\n   8:3   error  Promises must be awaited, end with a call to .catch, …   no-floating-promises\n  13:18  error  Promise returned in function argument where a void\n                return was expected                                      no-misused-promises\n  23:7   error  Expected non-Promise value in a boolean conditional       no-misused-promises\n```\n\n- **‏`no-floating-promises`**: ناديت دالة تعيد وعداً، وتركته يطفو.\n- **‏`no-misused-promises`**: وضعت وعداً حيث لا ينتظره أحد: ‏`forEach(async …)`، أو `if (isSaved(order))` وهي دائماً «نعم».\n\nهذه القواعد تحتاج إلى **الأنواع**: لا يعرف أن `save()` تعيد وعداً إلا من يعرف نوعها. لذلك كتبنا `recommendedTypeChecked` و`projectService`. وهي أبطأ قليلاً: أخذت على مثالنا نحو أربع ثوان.\n\n**أربعة إصلاحات، واختر بقصد:**\n\n1. ‏`await save(order)`: تحتاج إلى النتيجة. هذا هو الغالب.\n2. ‏`await Promise.all(orders.map(accept))`: كثيرة معاً. أو `for … of` مع `await` إن أردتها بالترتيب.\n3. ‏`return save(order)`: الانتظار على من ناداني.\n4. ‏`void log(order)`: لا أنتظر **عن قصد**، والدالة تعالج فشلها في داخلها.',
        'We promised you this in week 25: TypeScript finds **half** of the mistakes with a forgotten `await`. The other half belongs to ESLint.\n\nRun the example. The program tells the customer “thank you” and “all saved”, and the list is **empty**. The code did not wait, so nothing is saved yet. And had the saving failed, nobody would know, as a `try` around a call without an `await` catches nothing.\n\nThis is what ESLint said about the version written in TypeScript:\n\n```text\n   8:3   error  Promises must be awaited, end with a call to .catch, …   no-floating-promises\n  13:18  error  Promise returned in function argument where a void\n                return was expected                                      no-misused-promises\n  23:7   error  Expected non-Promise value in a boolean conditional       no-misused-promises\n```\n\n- **`no-floating-promises`**: you called a function that returns a promise, and let it float away.\n- **`no-misused-promises`**: you put a promise where nobody waits for one: `forEach(async …)`, or `if (isSaved(order))`, which is always “yes”.\n\nThese rules need **the types**: only somebody who knows the type of `save()` knows that it returns a promise. That is why we wrote `recommendedTypeChecked` and `projectService`. They are a little slower: they took about four seconds on our example.\n\n**Four repairs, and choose on purpose:**\n\n1. `await save(order)`: you need the result. This is the usual one.\n2. `await Promise.all(orders.map(accept))`: many at the same time. Or a `for … of` with an `await`, if you want them in order.\n3. `return save(order)`: the waiting is for whoever called me.\n4. `void log(order)`: I do not wait, **on purpose**, and the function deals with its own failure inside.'),
      `const saved = [];
const wait = (ms) => new Promise((done) => setTimeout(done, ms));

async function save(order) {
  await wait(20);                                     // the disk needs a moment
  saved.push(order.id);
}

function acceptAll(orders) {
  orders.forEach(async (order) => {                   // forEach throws the promises away
    await save(order);
  });
  console.log("all saved! saved so far:", saved);
}

async function acceptAllRightly(orders) {
  for (const order of orders) await save(order);
  console.log("all saved! saved so far:", saved);
}

acceptAll([{ id: "MK-1042" }, { id: "MK-1043" }]);
setTimeout(() => { saved.length = 0; acceptAllRightly([{ id: "MK-1044" }, { id: "MK-1045" }]); }, 60);`,
      B('أُغلق الخادم كل ليلة بعد «حُفظ الكل» مباشرة. ضاع آخر طلب في اليوم أربعة أشهر، ولم يلاحظ إلا زبون واحد اتصل مرتين.', 'Every night the server was stopped right after “all saved”. For four months the last order of the day was lost, and the only one who noticed was a customer who phoned twice.'), { run: 'js' }),
    L(B('‏`--fix`: ماذا يصلح، وماذا يترك', '`--fix`: what it repairs, and what it leaves'),
      B('كتبنا ملفاً فيه سبع ملاحظات، ثم طلبنا من ESLint أن يصلحها:\n\n```text\nnpx eslint .          ✖ 7 problems (5 errors, 2 warnings)\nnpx eslint . --fix    ✖ 2 problems (1 error, 1 warning)\n```\n\nأصلح خمساً: ‏`var` صارت `const`، و`{ total: total }` صارت `{ total }`. فهذه **تغيّر الشكل لا المعنى**.\n\nثم جربناه على دالة `totalPaid` من الدرس الأول، وفيها خمسة أخطاء حقيقية:\n\n```text\nnpx eslint . --fix    ✖ 5 problems (5 errors, 0 warnings)\n```\n\n**لم يصلح ولا واحداً.** وهذا صحيح تماماً. هل أردت `===` أم أردت فعلاً أن تضع صفراً؟ وهل السطر الذي لا يصل إليه أحد زائد، أم أن `return` في مكان خاطئ؟ لا تعرف الأداة، فتسألك.\n\n**فخذها قاعدة:** ما أصلحه `--fix` لم يكن خطراً. اقرأ **ما بقي**، فهو العمل الحقيقي.\n\n**والأمر الذي يعمل في كل مكان:** تحذير يبقى شهراً يصير أثاثاً، ولا يراه أحد. إما أن تكون القاعدة مهمة فتُفشل الأمر، أو لا فأطفئها. والأمر التالي يجعل كل تحذير يُفشل:\n\n```text\nnpx eslint . --max-warnings 0\n```\n\nيعيد رمز خروج 1 إن وُجدت ملاحظة واحدة. ورمز الخروج هو ما يراه الخادم (الأسبوع 17).',
        'We wrote a file with seven remarks in it, and then asked ESLint to repair them:\n\n```text\nnpx eslint .          ✖ 7 problems (5 errors, 2 warnings)\nnpx eslint . --fix    ✖ 2 problems (1 error, 1 warning)\n```\n\nIt repaired five: a `var` became a `const`, and `{ total: total }` became `{ total }`. Those **change the looks and not the meaning**.\n\nThen we tried it on `totalPaid` from the first lesson, with its five real mistakes:\n\n```text\nnpx eslint . --fix    ✖ 5 problems (5 errors, 0 warnings)\n```\n\n**It repaired not one of them.** And that is quite right. Did you want `===`, or did you really want to put a zero there? Is the line that nobody reaches one too many, or is the `return` in the wrong place? The tool does not know, so it asks you.\n\n**So take this as a rule:** what `--fix` repaired was never dangerous. Read **what is left**, as that is the real work.\n\n**And the command that works everywhere:** a warning that stays for a month turns into furniture, and nobody sees it. Either the rule matters, and then it makes the command fail, or it does not, and then switch it off. This command makes every warning fail:\n\n```text\nnpx eslint . --max-warnings 0\n```\n\nIt gives exit code 1 if there is even one remark. And the exit code is what a server looks at (week 17).'),
      `// before                                                    what ESLint says
var TAX = 15;                                             // no-var                 --fix repairs it
let names = ["House blend", "Decaf"];                     // prefer-const           --fix repairs it

export function vat(total) {
  const rounded = (total * TAX / (100 + TAX)).toFixed(2); // our own rule           it waits for you
  return { total: total, vat: rounded, names: names };    // object-shorthand (x2)  --fix repairs them
}
export function log(order) {
  console.log(order);                                     // no-console, a warning  it waits for you
}`,
      B('أضاف سامي `--fix` إلى الخادم ولم يقرأ ما بقي. كان الأمر «أخضر» لأن الباقي تحذيرات: 41 تحذيراً، وثالثها وعد لا ينتظره أحد.', 'Sami added `--fix` on the server and never read what was left. The command was “green”, as the rest were warnings: 41 of them, and the third was a promise that nobody waited for.'), { show: 1, lang: 'js' }),
    L(B('أسكته بسبب، واكتب قاعدتك', 'Silence it with a reason, and write a rule of your own'),
      B('أحياناً تعرف أنت ما لا تعرفه القاعدة. فأسكتها **لسطر واحد، وباسمها، ومع السبب** بعد `--`:\n\n```js\n// eslint-disable-next-line no-console -- this is a command-line tool, it talks to people\nconsole.log(report);\n```\n\nولا تكتب `/* eslint-disable */` في أعلى الملف: هذا يطفئ **كل** القواعد فيه، ولكل من يأتي بعدك. وحين يزول السبب يقول لك ESLint: ‏`Unused eslint-disable directive`، فاحذف السطر.\n\n**مشروع قديم فيه 400 ملاحظة؟** لا تصلحها في يوم، ولا تترك الأداة:\n\n```text\nnpx eslint . --suppress-all\n```\n\nيكتب ملفاً اسمه `eslint-suppressions.json` فيه **عدد** الأخطاء الحالية لكل قاعدة في كل ملف، ويسكت عنها. جربناه: نجح الأمر. ثم أضفنا خطأ جديداً واحداً، ففشل. لا يزيد الدين، وتسدده ملفاً ملفاً.\n\n**وقاعدة من عندك.** عندكم في المتجر اتفاق: المال بالهللات، و`toFixed` تعيد نصاً يفسد الجمع. اكتبه في `no-restricted-syntax` كما في المثال، فيقوله ESLint لكل من ينسى، وبكلماتك:\n\n```text\n  6:19  error  toFixed gives a text. Count in halalas, and format with money()\n```\n\nالملاحظة التي كتبتها ثلاث مرات في مراجعات الكود تستحق أن تصير قاعدة.\n\n**وما لا يراه أبداً:** خصم 15% بدل 10%، ورسالة أُرسلت إلى الزبون الخطأ. الشكل سليم والمعنى خاطئ. فهذا عمل الاختبارات وعيون الناس.',
        'Sometimes you know what the rule does not. So silence it **for one line, by its name, and with the reason** after `--`:\n\n```js\n// eslint-disable-next-line no-console -- this is a command-line tool, it talks to people\nconsole.log(report);\n```\n\nAnd do not write `/* eslint-disable */` at the top of a file: that switches off **all** rules in it, for everybody who comes after you. When the reason is gone, ESLint tells you: `Unused eslint-disable directive`, and you delete the line.\n\n**An old project with 400 remarks?** Do not repair them in a day, and do not give up the tool either:\n\n```text\nnpx eslint . --suppress-all\n```\n\nIt writes a file called `eslint-suppressions.json` with the **number** of mistakes there are now, for each rule in each file, and stays silent about them. We tried it: the command passed. Then we added a single new mistake, and it failed. The debt does not grow, and you pay it back file by file.\n\n**And a rule of your own.** In the shop you have an agreement: money is counted in halalas, and `toFixed` gives a text that spoils a sum. Write it into `no-restricted-syntax`, as in the example, and ESLint says it to everybody who forgets, in your words:\n\n```text\n  6:19  error  toFixed gives a text. Count in halalas, and format with money()\n```\n\nA remark that you have written three times in code reviews deserves to become a rule.\n\n**And what it never sees:** a discount of 15% in place of 10%, a message sent to the wrong customer. The shape is right and the meaning is wrong. That is work for the tests, and for the eyes of people.'),
      `// eslint.config.js: one more part in the list
export const ourRules = {
  files: ["src/**/*.js"],
  rules: {
    "no-restricted-syntax": ["error", {
      selector: "CallExpression[callee.property.name='toFixed']",      // a call of something.toFixed(…)
      message: "toFixed gives a text. Count in halalas, and format with money().",
    }],
  },
};`,
      B('في مشروع قديم 212 سطراً فيها `eslint-disable` دون سبب. لا أحد تجرأ أن يحذف واحداً، وكان خلف أربعة منها أخطاء حقيقية.', 'In an old project there were 212 lines with `eslint-disable` and no reason. Nobody dared to delete one, and behind four of them there were real mistakes.'), { show: 1, lang: 'js' })
  ],
  practice: [
    P('شغّل المثال الأول. أصلح السطر الذي يجعل المجموع صفراً بإضافة علامات فقط، ثم شغّله ثانية.', 'Run the first example. Repair the line that makes the total zero by adding signs only, and run it again.', '‏paid today: 340، والطلبات بقيت 250 و90.', 'paid today: 340, and the orders still say 250 and 90.'),
    P('على جهازك: أنشئ مجلداً جديداً، ثبّت `eslint` و`@eslint/js` و`globals`، واكتب جزء JavaScript من ملف القواعد. ضع دالة `totalPaid` في `src/report.js` وشغّل `npx eslint .`.', 'On your computer: make a new folder, install `eslint`, `@eslint/js` and `globals`, and write the JavaScript part of the file with the rules. Put `totalPaid` into `src/report.js`, and run `npx eslint .`.', 'خمس ملاحظات، منها no-cond-assign وno-unreachable، والأمر ينتهي برمز 1.', 'Five remarks, among them no-cond-assign and no-unreachable, and the command ends with code 1.'),
    P('شغّل بعدها `npx eslint . --fix`. كم أصلح؟ ثم اكتب في ملف آخر `var a = 1; export { a };` وأضف القاعدة `"no-var": "error"` وأعد الأمر.', 'Then run `npx eslint . --fix`. How many did it repair? Next write `var a = 1; export { a };` in another file, add the rule `"no-var": "error"`, and repeat the command.', 'لا شيء في الملف الأول، و`var` صارت `const` في الثاني.', 'None in the first file, and in the second one the `var` has become a `const`.'),
    P('في المثال الثالث غيّر `forEach(async …)` في `acceptAll` إلى `Promise.all` مع `map`، واجعل الدالة `async`.', 'In the third example change the `forEach(async …)` of `acceptAll` into a `Promise.all` with `map`, and make the function `async`.', 'السطر الأول صار: ‏all saved! saved so far: وفيه MK-1042 وMK-1043.', 'The first line has become: all saved! saved so far: with MK-1042 and MK-1043 in it.'),
    P('أسكت `no-console` لسطر واحد مع سبب بعد `--`. ثم احذف سطر `console.log` نفسه واترك التعليق، وشغّل ESLint.', 'Silence `no-console` for one line, with a reason after the `--`. Then delete the `console.log` itself, leave the comment, and run ESLint.', '‏Unused eslint-disable directive: التعليق لم يعد يسكت شيئاً.', 'Unused eslint-disable directive: the comment no longer silences anything.'),
    P('افتح مشروع أسبوع سابق وشغّل عليه ESLint بـ`recommended` فقط. اختر ثلاث ملاحظات، واكتب لكل واحدة: خطأ حقيقي، أم شكل، أم أسكته بسبب؟', 'Open the project of an earlier week and run ESLint on it with `recommended` only. Choose three remarks, and write for each: a real mistake, a matter of looks, or silence it with a reason?', 'قائمة من ثلاثة أسطر. في أغلب المشاريع متغير منسي واحد على الأقل.', 'A list of three lines. In most projects there is at least one forgotten variable.')
  ],
  drills: [
    D(B('ESLint قال عن هذه الدالة ثلاثة أشياء: ‏`no-cond-assign` و`eqeqeq` و`no-unused-vars`. أصلحها، وانتبه: بعض الطلبات مجموعها النص `"0"`، وهي ليست مجانية بل مكتوبة خطأ، فيجب أن تُعد في `broken`. المجاني مجموعه الرقم 0 فقط. ولا تغيّر الطلبات نفسها.', 'ESLint said three things about this function: `no-cond-assign`, `eqeqeq` and `no-unused-vars`. Repair them, and take care: some orders have the text `"0"` as their total. Those are not free, they are written wrongly, and have to be counted in `broken`. A free order has the number 0 and nothing else. Leave the orders themselves as they are.'),
      `function countOrders(orders) {
  let free = 0, broken = 0, paid = 0, last = null;
  for (const order of orders) {
    if (order.total = 0) { free++; continue; }
    if (typeof order.total == "string") { broken++; continue; }
    paid++;
  }
  return { free, paid };
}`,
      { test: `const list = [{ total: 0 }, { total: 250 }, { total: "0" }, { total: 90 }, { total: "12" }];
const before = JSON.stringify(list);
expect(countOrders(list), { free: 1, broken: 2, paid: 2 }, "one free, two written wrongly, two paid");
expect(JSON.stringify(list), before, "the orders are as they were");
expect(countOrders([]), { free: 0, broken: 0, paid: 0 }, "no orders");
assert(!/\\blast\\b/.test(countOrders.toString()), "no variable is left that nobody reads");
assert(!/[^=!]==[^=]/.test(countOrders.toString()), "three signs, and not two");` },
      [B('السؤال «هل يساوي؟» يُكتب بثلاث علامات. والعلامة الواحدة تضع قيمة.', 'The question “is it equal?” has three signs. A single sign puts a value in.'), B('ثلاث علامات تفرّق بين الرقم 0 والنص "0"، فلا تحتاج إلى ترتيب خاص.', 'Three signs tell the number 0 from the text "0", so the order of the two questions does not matter.'), B('المتغير الذي لا يقرؤه أحد قد يكون زائداً، وقد يكون منسياً من النتيجة. هنا واحد من كل نوع.', 'A variable that nobody reads may be one too many, or it may be missing from the result. Here there is one of each kind.')],
      `function countOrders(orders) {
  let free = 0, broken = 0, paid = 0;
  for (const order of orders) {
    if (order.total === 0) { free++; continue; }
    if (typeof order.total === "string") { broken++; continue; }
    paid++;
  }
  return { free, broken, paid };
}`),
    D(B('يعطيك `npx eslint . -f json` قائمة ملفات، في كل منها `messages`، ولكل ملاحظة `ruleId` و`severity` (‏2 خطأ، و1 تحذير). اكتب `worst(report)`: أزواج `[rule, count]` للأخطاء **فقط**، الأكثر أولاً، وعند التساوي حسب الاسم. والملف الذي لا يُقرأ أصلاً له ملاحظة `ruleId` فيها `null`: سمّها `"cannot read"`.', '`npx eslint . -f json` gives you a list of files, each with `messages`, and each message has a `ruleId` and a `severity` (2 is an error, 1 is a warning). Write `worst(report)`: pairs of `[rule, count]` for the errors **only**, the most frequent first, and by name when they are equal. A file that cannot be read at all has a message whose `ruleId` is `null`: call that one `"cannot read"`.'),
      `function worst(report) {
  return [];
}`,
      { test: `const report = [
  { filePath: "a.js", messages: [{ ruleId: "no-unused-vars", severity: 2 }, { ruleId: "eqeqeq", severity: 2 }, { ruleId: "no-console", severity: 1 }] },
  { filePath: "b.js", messages: [] },
  { filePath: "c.js", messages: [{ ruleId: "no-unused-vars", severity: 2 }, { ruleId: null, severity: 2 }, { ruleId: "no-console", severity: 1 }, { ruleId: "no-console", severity: 1 }] },
];
expect(worst(report), [["no-unused-vars", 2], ["cannot read", 1], ["eqeqeq", 1]], "errors only, sorted");
expect(worst([]), [], "no files");
expect(worst([{ filePath: "x.js", messages: [{ ruleId: "no-console", severity: 1 }] }]), [], "warnings are not counted");
expect(worst([{ messages: [{ ruleId: "constructor", severity: 2 }] }]), [["constructor", 1]], "a rule with an odd name");` },
      [B('اجمع الملاحظات كلها أولاً: ‏`report.flatMap((file) => file.messages)`.', 'Put all messages together first: `report.flatMap((file) => file.messages)`.'), B('عُدّ في `Map`، لا في كائن عادي: الكائن يعرف أسماء مثل constructor قبل أن تبدأ.', 'Count in a `Map`, and not in a plain object: an object knows names like constructor before you begin.'), B('للفرز سؤالان: ‏`b[1] - a[1] || a[0].localeCompare(b[0])`.', 'The sorting has two questions: `b[1] - a[1] || a[0].localeCompare(b[0])`.')],
      `function worst(report) {
  const counts = new Map();
  for (const { ruleId, severity } of report.flatMap((file) => file.messages)) {
    if (severity !== 2) continue;
    const name = ruleId ?? "cannot read";
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}`),
    D(B('قال ESLint: ‏`no-misused-promises`. الدالة تقول «انتهيت» قبل أن يُحفظ شيء، ولا تعرف ما فشل. أصلح `saveAll(orders, save)`: تنتظر الكل، وتعيد `{ saved, failed }` بأرقام الطلبات حسب ترتيبها، ولا يوقف طلبٌ فاشل الباقي.', 'ESLint said `no-misused-promises`. The function says “finished” before anything is saved, and does not know what failed. Repair `saveAll(orders, save)`: it waits for all of them, returns `{ saved, failed }` with the numbers of the orders in their order, and one order that fails does not stop the others.'),
      `async function saveAll(orders, save) {
  const saved = [], failed = [];
  orders.forEach(async (order) => {
    try {
      await save(order);
      saved.push(order.id);
    } catch {
      failed.push(order.id);
    }
  });
  return { saved, failed };
}`,
      { test: `const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const save = async (order) => { await wait(order.ms); if (order.bad) throw new Error("disk"); };
const orders = [{ id: "A", ms: 40 }, { id: "B", ms: 5, bad: true }, { id: "C", ms: 10 }, { id: "D", ms: 1 }];
const began = Date.now();
expect(await saveAll(orders, save), { saved: ["A", "C", "D"], failed: ["B"] }, "all of them, in the order of the list");
expect(await saveAll([], save), { saved: [], failed: [] }, "no orders");
expect(await saveAll([{ id: "X", ms: 1, bad: true }], save), { saved: [], failed: ["X"] }, "only a failure");` },
      [B('‏`forEach` لا تنتظر أبداً. استعمل `for … of` أو `map` مع شيء ينتظر الكل.', '`forEach` never waits. Use `for … of`, or `map` together with something that waits for all.'), B('‏`Promise.allSettled` تعيد جواباً لكل واحد بالترتيب نفسه، نجح أم فشل.', '`Promise.allSettled` returns an answer for each, in the same order, whether it went well or not.'), B('‏`results[i].status === "fulfilled"` تقابل `orders[i]`.', '`results[i].status === "fulfilled"` belongs to `orders[i]`.')],
      `async function saveAll(orders, save) {
  const results = await Promise.allSettled(orders.map((order) => save(order)));
  const ids = (status) => orders.filter((_, i) => results[i].status === status).map((order) => order.id);
  return { saved: ids("fulfilled"), failed: ids("rejected") };
}`),
    D(B('اكتب قاعدة صغيرة بيدك لترى كيف تعمل هذه الأدوات. ‏`forgotten(text)` تعيد أرقام الأسطر (من 1) التي فيها `debugger` أو `console.log(` أو `it.only(`. السطر الذي كله تعليق لا يُحسب. ولا يُحسب سطر قبله مباشرة تعليق `// keep -- سبب`، بشرط أن يكون بعد `--` سبب غير فارغ.', 'Write a little rule by hand, to see how these tools work. `forgotten(text)` returns the numbers of the lines (from 1) that hold `debugger`, `console.log(` or `it.only(`. A line that is nothing but a comment does not count. Nor does a line that has a comment `// keep -- reason` right before it, provided that there is a reason after the `--`.'),
      `function forgotten(text) {
  return text.split("\\n").map((line, i) => i + 1);
}`,
      { test: `expect(forgotten('const a = 1;\\nconsole.log(a);\\ndebugger;\\nit.only("x", () => {});'), [2, 3, 4], "the three of them");
expect(forgotten('// console.log(a)\\n  // debugger\\nconst b = 2;'), [], "lines that are only a comment");
expect(forgotten('// keep -- a tool for the command line\\nconsole.log(report);\\nconsole.log(more);'), [2 + 1], "silence holds for one line");
expect(forgotten('// keep --  \\nconsole.log(1);\\n// keep\\nconsole.log(2);'), [2, 4], "without a reason it does not count");
expect(forgotten('const debuggerName = "x";\\nlimit.only(3);'), [], "a word inside another word is something else");
expect(forgotten(''), [], "nothing");` },
      [B('التعبير النمطي (الأسبوع 20): ‏`\\b` تعني حد الكلمة، فلا تمسك `debuggerName`.', 'The regular expression (week 20): `\\b` is the edge of a word, so it does not catch `debuggerName`.'), B('اسأل السطر ثلاثة أسئلة: هل فيه الكلمة؟ هل هو تعليق؟ هل السطر الذي قبله `keep` مع سبب؟', 'Ask the line three questions: does it hold the word? Is it a comment? Is the line before it a `keep` with a reason?'), B('للسبب: ‏`/^\\s*\\/\\/ keep -- *\\S/` تطلب حرفاً واحداً على الأقل.', 'For the reason: `/^\\s*\\/\\/ keep -- *\\S/` asks for at least one character.')],
      `function forgotten(text) {
  const found = [];
  const lines = text.split("\\n");
  for (const [i, line] of lines.entries()) {
    if (!/\\bdebugger\\b|\\bconsole\\.log\\(|\\bit\\.only\\(/.test(line)) continue;
    if (/^\\s*\\/\\//.test(line)) continue;
    if (i > 0 && /^\\s*\\/\\/ keep -- *\\S/.test(lines[i - 1])) continue;
    found.push(i + 1);
  }
  return found;
}`),
    M(B('اكتب الأمر الذي يفحص المشروع كله، ويُفشل الأمر ولو كان هناك **تحذير** واحد.', 'Write the command that checks the whole project, and fails even if there is a single **warning**.'), ['npx eslint . --max-warnings 0', 'npx eslint . --max-warnings=0', 'npx eslint --max-warnings 0 .', 'npx eslint --max-warnings=0 .'],
      [B('يبدأ بـ`npx eslint` ثم نقطة تعني هذا المجلد.', 'It begins with `npx eslint`, and then a dot that means this folder.'), B('اسم الخيار: أكبر عدد من التحذيرات.', 'The name of the option is: the greatest number of warnings.')], `✖ 1 problem (0 errors, 1 warning)

ESLint found too many warnings (maximum: 0).`)
  ],
  code: [
    C(B('ملف القواعد لمشروع JavaScript صغير: ابدأ به كل مرة', 'The file with the rules for a small JavaScript project: begin with it every time'), `// eslint.config.js        npm install --save-dev eslint @eslint/js globals        npx eslint . --max-warnings 0
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

export default defineConfig([
  globalIgnores(["dist/", "coverage/"]),
  {
    files: ["**/*.js"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },              // globals.browser for the code of a page
    rules: {
      eqeqeq: "error",                                       // === and !==, always
      "prefer-const": "error",
      "no-var": "error",
      "no-restricted-syntax": ["error", {                    // an agreement of our shop
        selector: "CallExpression[callee.property.name='toFixed']",
        message: "toFixed gives a text. Count in halalas, and format with money().",
      }],
    },
  },
]);`, { show: 1, lang: 'js' })
  ],
  words: [
    W('linter', 'أداة تقرأ الكود دون تشغيله وتبحث عن أخطاء معروفة', 'a tool that reads code without running it, and looks for known mistakes', 'npx eslint .'),
    W('lint rule', 'فحص واحد له اسم ودرجة: خطأ أو تحذير أو مطفأ', 'one check with a name and a level: error, warn or off', 'eqeqeq: "error"'),
    W('flat config', 'ملف قواعد ESLint: قائمة أجزاء واللاحق يغلب السابق', 'the file with the rules of ESLint: a list of parts, where the later ones win', 'eslint.config.js'),
    W('no-floating-promises', 'قاعدة تجد وعداً لم ينتظره أحد', 'the rule that finds a promise nobody waits for', 'await save(order);'),
    W('autofix', 'إصلاح تكتبه الأداة بنفسها حين لا يتغير المعنى', 'a repair that the tool writes itself, when the meaning stays the same', 'npx eslint . --fix'),
    W('disable comment', 'تعليق يسكت قاعدة واحدة لسطر واحد، مع السبب', 'a comment that silences one rule for one line, with the reason', '// eslint-disable-next-line no-console -- a command-line tool')
  ],
  read: [
    R('ESLint: getting started', 'https://eslint.org/docs/latest/use/getting-started', 'التثبيت وملف القواعد من المصدر', 'Installing it and the file with the rules, from the source'),
    R('typescript-eslint: no-floating-promises', 'https://typescript-eslint.io/rules/no-floating-promises/', 'ما الذي تعده القاعدة «انتظاراً»، مع أمثلة صحيحة وخاطئة', 'What the rule accepts as “waiting”, with right and wrong examples')
  ],
  challenge: B('شغّل ESLint على أكبر مشروع كتبته حتى الآن، واكتب عدد الملاحظات. استعمل `--suppress-all`، ثم أصلح قاعدة واحدة في كل الملفات، وشغّل `npx eslint . --prune-suppressions` ليصغر الملف. ثم حوّل ملاحظة واحدة تتكرر في كودك إلى قاعدة من عندك برسالة واضحة.',
        'Run ESLint on the largest project that you have written so far, and note the number of remarks. Use `--suppress-all`, then repair one rule in all of the files, and run `npx eslint . --prune-suppressions` to make the file smaller. Then turn one thing that keeps coming back in your code into a rule of your own, with a clear message.'),
  quiz: [
    Q(B('كود فيه `if (order.total = 0)`. من يلاحظه دون أن يعمل البرنامج؟', 'The code says `if (order.total = 0)`. Who notices it without the program running?'), [
      B('‏ESLint، فهذا الشكل خطأ معروف', 'ESLint, as this shape is a known mistake'),
      B('‏TypeScript، لأن الصفر ليس من نوع المجموع', 'TypeScript, as a zero is not of the type of the total'),
      B('‏Node، فهي ترفض الملف قبل أن تبدأ', 'Node, which refuses the file before it starts'),
      B('لا أحد، فلا بد من اختبار يعمل', 'Nobody, so there has to be a test that runs')
    ], B('اللغة تسمح بوضع قيمة داخل الشرط، والنوع رقم فلا يشتكي TypeScript. أما الـlinter فيعرف أن أحداً لا يقصده.', 'The language allows putting a value inside a condition, and the type is a number, so TypeScript is content. The linter knows that nobody means it.')),
    Q(B('شغّلت `npx eslint . --fix` وبقيت ثلاث ملاحظات. ماذا تعني؟', 'You ran `npx eslint . --fix`, and three remarks are left. What does that mean?'), [
      B('تحتاج إلى قرار منك، فاقرأها واحدة واحدة', 'They need a decision from you, so read them one by one'),
      B('الأداة لم تكمل، فأعد الأمر حتى تختفي', 'The tool has not finished, so repeat the command until they go'),
      B('هي مسائل ذوق، ولذلك لم تلمسها الأداة', 'They are matters of taste, and so the tool did not touch them'),
      B('نسختك قديمة ولا تعرف كيف تصلحها', 'Your version is old, and does not know how to repair them')
    ], B('يصلح ‎--fix‎ ما لا يغيّر المعنى فقط. وما بقي هو الأهم عادة: شرط يضع قيمة، أو كود لا يصل إليه أحد.', 'The option repairs only what does not change the meaning. What is left is usually what matters: a condition that puts a value in, or code that nobody reaches.')),
    Q(B('لماذا تحتاج `no-floating-promises` إلى الأنواع؟', 'Why does `no-floating-promises` need the types?'), [
      B('ليعرف أن الدالة المناداة تعيد وعداً', 'To know that the function you call returns a promise'),
      B('لأنها لا تعمل إلا في المتصفح', 'Because it works in the browser and nowhere else'),
      B('لتستطيع أن تضيف `await` بنفسها', 'So that it can add the `await` by itself'),
      B('لأن الوعود جاءت مع TypeScript', 'Because promises came with TypeScript')
    ], B('السطر `save(order);` يبدو كأي نداء. لا يعرف أن خلفه وعداً إلا من قرأ نوع الدالة في الملف الآخر.', 'The line `save(order);` looks like any other call. Only somebody who has read the type of the function, in the other file, knows that there is a promise behind it.')),
    Q(B('كيف تسكت قاعدة في مكان واحد بشكل جيد؟', 'What is a good way to silence a rule in one place?'), [
      '`// eslint-disable-next-line no-console -- a tool`',
      B('‏`/* eslint-disable */` في أعلى الملف كله', '`/* eslint-disable */` at the top of the whole file'),
      B('‏`// eslint-disable-next-line` وحدها دون اسم', '`// eslint-disable-next-line` alone, with no name'),
      B('‏`"no-console": "off"` في ملف القواعد', '`"no-console": "off"` in the file with the rules')
    ], B('سطر واحد، واسم القاعدة، والسبب. من يأتي بعدك يعرف لماذا، ويعرف متى يستطيع أن يحذفه.', 'One line, the name of the rule, and the reason. Whoever comes after you knows why, and knows when it may be deleted.')),
    Q(B('مشروع قديم فيه 400 ملاحظة، وتريد أن تبدأ اليوم. ما أفضل طريق؟', 'An old project has 400 remarks, and you want to begin today. What is the best way?'), [
      B('أسجّل الموجود بـ`--suppress-all`', 'Record what there is with `--suppress-all`'),
      B('أصلح الكل في طلب تغيير واحد كبير اليوم', 'Repair all of them today, in one large change'),
      B('أجعل كل القواعد `warn` حتى ينتهي العمل', 'Turn every rule into `warn` until the work is done'),
      B('أنتظر حتى نكتب المشروع من جديد', 'Wait until we write the project again from nothing')
    ], B('يكتب الأمر عدد الأخطاء الحالية في ملف. لا يزيد الدين بعد اليوم، وتسدده ملفاً ملفاً دون أن يتوقف أحد.', 'The command writes the number of mistakes there are now into a file. From today the debt does not grow, and you pay it back file by file, with nobody having to stop.')),
    T(B('ماذا يطبع هذا الكود؟\n\n```js\nconst order = { total: 250 };\nif (order.total = 0) console.log("free");\nconsole.log(order.total);\n```', 'What does this code print?\n\n```js\nconst order = { total: 250 };\nif (order.total = 0) console.log("free");\nconsole.log(order.total);\n```'), ['0'], B('العلامة الواحدة وضعت صفراً، وقيمة الشرط صارت صفراً أي «لا». فلم تُطبع free، وضاع المجموع.', 'The single sign put a zero there, and the value of the condition became zero, which is a “no”. So free was not printed, and the total is gone.'), {}),
    T(B('اكتب اسم القاعدة التي تقول إن وعداً لم ينتظره أحد، دون اسم الحزمة.', 'Write the name of the rule that says that nobody waits for a promise, without the name of the package.'), ['no-floating-promises', '@typescript-eslint/no-floating-promises'], B('الوعد «يطفو»: بدأ العمل، ولا أحد يعرف متى انتهى أو هل فشل.', 'The promise “floats”: the work has begun, and nobody knows when it ended or whether it failed.'), {}),
    T(B('قاعدة درجتها `"warn"` وجدت ملاحظة واحدة، ولا شيء غيرها. ما رمز خروج `npx eslint .`؟', 'A rule at the level `"warn"` found one thing, and there is nothing else. What is the exit code of `npx eslint .`?'), ['0'], B('التحذير لا يُفشل الأمر. لذلك نضيف ‎--max-warnings 0‎ في الخادم، أو نجعل القاعدة error.', 'A warning does not make the command fail. That is why we add --max-warnings 0 on the server, or turn the rule into an error.'), {}),
    O(B('رتّب إدخال ESLint في مشروع قديم.', 'Put the steps of bringing ESLint into an old project in order.'), [
      B('ثبّت الأداة واكتب ملف القواعد بـrecommended', 'Install the tool, and write the file with recommended'),
      B('شغّلها واقرأ أكثر القواعد تكراراً', 'Run it, and read which rules come up most'),
      B('أطفئ ما لا يناسبك، واكتب السبب', 'Switch off what does not suit you, and write the reason'),
      B('سجّل الباقي بـ`--suppress-all`', 'Record the rest with `--suppress-all`'),
      B('سدد الدين ملفاً ملفاً', 'Pay back the debt, file by file')
    ], B('لا تسجل الدين قبل أن تختار القواعد، وإلا سجلت ضجيجاً لا دَيناً.', 'Do not record the debt before you have chosen the rules, or you record noise and not debt.'))
  ]
};
