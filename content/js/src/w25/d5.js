// JavaScript week 25, day 5 — TypeScript in a real project: moving an old project file by file, types in the comments of a .js file, the options that `strict` leaves out, the types of libraries, and the await that was forgotten.
// Checked 2027-01-02: typescriptlang.org/tsconfig, the handbook (JSDoc, declaration files), typescript-eslint.io and the npm registry; tried with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('TypeScript في مشروع حقيقي', 'TypeScript in a real project'),
  goal: B('تنقل مشروعاً قديماً ملفاً بعد ملف بلا توقف، وتفحص ملف JavaScript بتعليقات، وتختار الخيارات التي تنفع، وتعطي مكتبة أنواعاً، وتعرف أي انتظار منسي لا تجده TypeScript.',
        'You move an old project file after file without stopping it, check a JavaScript file with comments, choose the options that help, give types to a library, and know which forgotten await TypeScript does not find.'),
  learn: [
    L(B('مشروع قديم، ملفاً بعد ملف', 'An old project, file after file'),
      B('برنامج المتجر أربعون ملف JavaScript، ويعمل كل يوم. لن تكتبه من جديد، ولن توقفه أسبوعين. **المشروع الواحد يقبل `.js` و`.ts` معاً**، فانقله قطعة قطعة:\n\n1. ‏`tsconfig.json` ومعه ‏`"allowJs": true`. فيستطيع ملف `.ts` أن يستورد من `.js`.\n2. شغّل الاختبارات، واحفظ التزاماً. هذه نقطة الرجوع.\n3. اختر ملفاً **لا يستورد من ملفاتك الأخرى**: حساب السعر مثلاً. غيّر اسمه إلى `.ts`، وعدّل الامتداد حيث يُستورد.\n4. أصلح الرسائل. ثم `npm run check`، ثم الاختبارات، ثم التزام.\n5. الملف التالي. من الأطراف إلى الوسط، والأبواب قبل غيرها.\n\n**قاعدتان تحفظان وقتك:**\n\n- **لا تغيّر ما يفعله الكود وأنت تنقله.** وجدت خطأ حقيقياً؟ اكتبه في قائمة، وأصلحه في التزام وحده. وإلا فلن تعرف أي تغيير كسر ماذا.\n- **رسالة لا تستطيع حلها الآن؟** ‏`// @ts-expect-error` مع السبب، فوق السطر. وهي أفضل من `any`، وأفضل من `// @ts-ignore`: يوم يُصلح السطر **تعترض هي نفسها**، فلا تبقى في المكان إلى الأبد.\n\nوأين يعمل الفحص؟ عندك قبل كل التزام، وعلى الخادم الذي يشغّل اختباراتك. فحص لا يشغّله أحد لا يجد شيئاً.',
        'The program of the shop is forty JavaScript files, and runs every day. You will not write it again, and not stop it for two weeks. **One project can hold `.js` and `.ts` together**, so move it piece by piece:\n\n1. A `tsconfig.json` with `"allowJs": true`. Then a `.ts` file can import from a `.js` one.\n2. Run the tests, and commit. This is the point to go back to.\n3. Choose a file that **imports from none of your other files**, such as the one that works out the price. Rename it to `.ts`, and change the ending where it is imported.\n4. Repair the messages. Then `npm run check`, then the tests, then a commit.\n5. The next file. From the edges to the middle, and the gates before the others.\n\n**Two rules that save you time:**\n\n- **Do not change what the code does while you move it.** You found a real bug? Write it on a list, and repair it in a commit of its own. Otherwise you will not know which change broke what.\n- **A message that you cannot solve now?** Write `// @ts-expect-error` and the reason, above the line. It is better than `any`, and better than `// @ts-ignore`: on the day when the line is repaired, **it complains itself**, so it does not stay there forever.\n\nAnd where does the check run? On your computer before each commit, and on the server that runs your tests. A check that nobody runs finds nothing.'),
      `type Order = { id: string; total: number };

function label(order: Order): string {
  return \`\${order.id}: \${order.total.toFixed(2)}\`;
}

// @ts-expect-error the old export has no total yet, see issue 12
const old: Order = { id: "MK-1" };
console.log(old.id);

// @ts-expect-error the old code took a number here
console.log(label({ id: "MK-2", total: 92 }));`,
      B('نقلت عشرين ملفاً في ليلة واحدة، وأصلحت في الطريق «أشياء صغيرة». في الصباح كانت الفواتير خطأ، وفي الالتزام ألف سطر.', 'You moved twenty files in one night, and repaired some “small things” on the way. In the morning the invoices were wrong, and the commit had a thousand lines.'), { run: 'ts', err: 1 }),
    L(B('أنواع في تعليقات ملف `.js`', 'Types in the comments of a `.js` file'),
      B('أحياناً لا تستطيع أن تغيّر الامتداد: سكربت صغير، أو كود يُنسخ في صفحة أو في عقدة n8n. TypeScript تفحصه أيضاً، إن كتبت الأنواع **في تعليق**.\n\nضع `// @ts-check` في أول الملف. ثم تعليقاً يبدأ بـ `/**` فوق الدالة:\n\n- ‏`@param {number} price`: وسيط ونوعه.\n- ‏`@returns {number}`: ما تعيده.\n- ‏`@typedef {object} Item` ثم `@property` لكل حقل: شكل له اسم. والقوسان `[bags]` يعنيان: قد يغيب.\n\nما بين `{ }` هو كلام TypeScript نفسه الذي تعلمته. والملف يبقى JavaScript: يعمل في كل مكان بلا خطوة إضافية.\n\n**ماذا تكسب؟** المحرر يعرض الشرح والأنواع وأنت تكتب اسم الدالة. والسطر الأخير في المثال يطبع `NaN` هنا، لكن في VS Code تحته خط أحمر:\n\n`\'prise\' does not exist in type \'Item\'. Did you mean to write \'price\'?`\n\n**وكل الملفات مرة واحدة؟** ‏`"checkJs": true` في `tsconfig.json`. وابدأ بملف أو ملفين قبلها.\n\n**وأيهما أختار؟** مشروع جديد: ‏`.ts`، فهو أقصر وأوضح. كود يجب أن يبقى JavaScript: التعليقات.',
        'Sometimes you cannot change the ending: a small script, or code that is copied into a page or an n8n node. TypeScript checks that too, if you write the types **in a comment**.\n\nPut `// @ts-check` at the top of the file. Then a comment that begins with `/**` above the function:\n\n- `@param {number} price`: a parameter and its type.\n- `@returns {number}`: what it returns.\n- `@typedef {object} Item`, and then a `@property` for each field: a shape with a name. The brackets in `[bags]` mean that it may be missing.\n\nWhat stands between `{ }` is the same TypeScript that you have learned. And the file stays JavaScript: it runs everywhere, without another step.\n\n**What do you win?** The editor shows the explanation and the types while you write the name of the function. And the last line of the example prints `NaN` here, but in VS Code it has a red line, and says:\n\n`\'prise\' does not exist in type \'Item\'. Did you mean to write \'price\'?`\n\n**And all files at once?** Write `"checkJs": true` in `tsconfig.json`. Begin with a file or two before that.\n\n**Which one do I take?** A new project: `.ts`, as it is shorter and clearer. Code that has to stay JavaScript: the comments.'),
      `// @ts-check

/**
 * @typedef {object} Item
 * @property {string} name
 * @property {number} price
 * @property {number} [bags] when it is missing, it is one bag
 */

/**
 * The total of an order, with VAT.
 * @param {Item[]} items
 * @returns {number}
 */
function total(items) {
  const sum = items.reduce((sum, item) => sum + item.price * (item.bags ?? 1), 0);
  return Math.round(sum * 115) / 100;
}

console.log(total([{ name: "Decaf", price: 100 }, { name: "House blend", price: 92, bags: 2 }]));
console.log(total([{ name: "Decaf", prise: 100 }]));`,
      B('كتبت `@param {string} price` قبل سنة، ثم تغيّر الكود إلى رقم. بلا `@ts-check` لا أحد يفحص التعليق، فصار يكذب على من يقرؤه.', 'A year ago you wrote `@param {string} price`, and then the code changed to a number. Without `@ts-check` nobody checks the comment, and so it lies to those who read it.'), { run: 'js' }),
    L(B('ما لا يفحصه `strict`', 'What `strict` does not check'),
      B('‏`strict` مجموعة فحوص، وليست كلها. هذه أربعة خيارات تجد أخطاء حقيقية، وتضيفها بنفسك:\n\n| الخيار | ماذا يجد؟ |\n|---|---|\n| ‏`noUncheckedIndexedAccess` | ‏`list[0]` و`prices[name]` قد لا يوجدان |\n| ‏`exactOptionalPropertyTypes` | ‏`note?: string` تعني «غائب»، لا «`undefined` مكتوبة» |\n| ‏`noImplicitReturns` | طريق في الدالة ينتهي بلا `return` |\n| ‏`noFallthroughCasesInSwitch` | ‏`case` نُسي في آخرها `break` |\n\n**الأول أهمها.** بدونه تقول TypeScript إن `words[1]` نص أكيد، ولو كان الاسم كلمة واحدة. هذا أكثر مكان يتوقف فيه برنامج «كله أخضر».\n\nوكيف تصلح رسالته؟ كما تعلمت: ضع القيمة في `const` واسأل عنها، أو أعطِ بديلاً بـ `??`. والحلقة `for (const word of words)` لا تحتاج إلى شيء، لأن كل ما فيها موجود. لذلك هي أفضل من العدّاد.\n\n**مشروع جديد؟** ضعها الأربعة من أول يوم، فلن تشعر بها. **مشروع قديم؟** خيار واحد كل مرة، وأصلح رسائله، ثم التزام.\n\nولا تضف كل خيار تراه. ‏`noUnusedLocals` مثلاً يعترض على متغير لم تستعمله **بعد**، وأنت ما زلت تكتب. هذا عمل أداة أخرى، نراها في الأسبوع 28.',
        '`strict` is a group of checks, and not all of them. Here are four options that find real mistakes, and that you add yourself:\n\n| The option | What does it find? |\n|---|---|\n| `noUncheckedIndexedAccess` | `list[0]` and `prices[name]` may not be there |\n| `exactOptionalPropertyTypes` | `note?: string` means “missing”, and not “`undefined` was written” |\n| `noImplicitReturns` | a way through the function that ends without a `return` |\n| `noFallthroughCasesInSwitch` | a `case` without a `break` at its end |\n\n**The first one matters most.** Without it TypeScript says that `words[1]` is text for sure, even if the name is a single word. This is where a program that is “all green” stops most often.\n\nAnd how do you repair its message? As you have learned: put the value into a `const` and ask about it, or give another value with `??`. The loop `for (const word of words)` needs nothing, because all that is in it is there. That is why it is better than a counter.\n\n**A new project?** Put in all four on the first day, and you will not feel them. **An old project?** One option at a time: repair its messages, and then commit.\n\nAnd do not add each option that you see. `noUnusedLocals`, for example, complains about a variable that you did not use **yet**, while you are still writing. That is the work of another tool, which we see in week 28.'),
      `function initials(name: string): string {
  const words = name.split(" ");
  return words[0][0] + words[1][0];          // who says that there are two words?
}
console.log(initials("Reem Ali"));

function fee(city: string): number | undefined {
  if (city === "Riyadh") return 15;
  if (city === "Jeddah") return 25;
}                                            // and the other cities?
console.log(fee("Abha"));

type Order = { id: string; note?: string };
const order: Order = { id: "MK-1", note: undefined };
console.log("note" in order, Object.keys(order).length);`,
      B('كل الفحوص خضراء منذ أشهر، ثم سجّلت زبونة اسمها «نورة» فقط. توقفت صفحة الطلبات كلها عند `words[1][0]`.', 'All checks had been green for months, and then a customer signed up with one name only, “Noura”. The whole page of orders stopped at `words[1][0]`.'), { run: 'ts', err: 1, ts: { noUncheckedIndexedAccess: true, exactOptionalPropertyTypes: true, noImplicitReturns: true } }),
    L(B('أنواع المكتبات', 'The types of libraries'),
      B('مكتبة ثبّتها مكتوبة بـ JavaScript. من أين تعرف TypeScript أن `label` تأخذ نصاً؟ من ملف بجانبها ينتهي بـ **`.d.ts`**، وفيه الأنواع وحدها بلا كود. ثلاث حالات:\n\n1. **الملف داخل المكتبة.** مثل Zod. لا تفعل شيئاً. في صفحتها على npm علامة `TS` صغيرة.\n2. **الملف في حزمة أخرى**، اسمها `@types/` ثم اسم المكتبة. مثل Express: ‏`npm install -D @types/express`. والعلامة هناك `DT`.\n3. **لا يوجد.** فتظهر الرسالة `TS7016`، وكل ما يأتي من المكتبة `any`. اكتب الملف بنفسك.\n\nوفي الحالة الثالثة لا تصف المكتبة كلها. **صف الدالة التي تستعملها فقط**، كما في المثال: أربعة أسطر. و`declare module` تعني «توجد مكتبة بهذا الاسم، وهذا ما فيها».\n\n**وانتبه:** ملف `.d.ts` **وعد**، مثل `as`. لا أحد يقارنه بالكود الحقيقي. فإن كتبته أنت فجرّب الدالة أولاً، وانظر ماذا تعيد حقاً. وإن كان من `@types` فليكن رقمه الأول مثل رقم المكتبة: ‏Express 5 مع `@types/express` 5.\n\nونقطة أخيرة: المثال بلا أنواع **يعمل**، ويطبع بطاقة بعرض خطأ. `witdh` كُتبت خطأ، والمكتبة لا تشتكي من خيار لا تعرفه. هذا النوع من الأخطاء هو سبب وجود الملف.',
        'A library that you installed is written in JavaScript. How does TypeScript know that `label` takes a text? From a file next to it that ends in **`.d.ts`**, with only the types, and no code. There are three cases:\n\n1. **The file is inside the library.** Zod is like that. You do nothing. Its page on npm has a small sign `TS`.\n2. **The file is in another package**, called `@types/` and then the name of the library. Express is like that: `npm install -D @types/express`. The sign there is `DT`.\n3. **There is none.** Then you see the message `TS7016`, and all that comes from the library is an `any`. Write the file yourself.\n\nIn the third case do not describe the whole library. **Describe only the function that you use**, as in the example: four lines. And `declare module` means “there is a library with this name, and this is in it”.\n\n**And watch out:** a `.d.ts` file is **a promise**, like `as`. Nobody compares it with the real code. If you write it yourself, try the function first, and look at what it really returns. If it comes from `@types`, its first number should be the one of the library: Express 5 with `@types/express` 5.\n\nOne last thing: the example without types **works**, and prints a label with the wrong width. `witdh` is a typing mistake, and the library does not complain about an option that it does not know. This kind of mistake is why the file exists.'),
      `# src/main.ts
import { label } from "old-labels";

console.log(label("House blend", { width: 5 }));
console.log(label("Decaf", { witdh: 5 }));

> npm run check
src/main.ts:1:23 - error TS7016: Could not find a declaration file for module 'old-labels'.
  Try \`npm i --save-dev @types/old-labels\` if it exists or add a new declaration (.d.ts) file
  containing \`declare module 'old-labels';\`

# src/old-labels.d.ts   (the new file)
declare module "old-labels" {
  export function label(name: string, options?: { width?: number }): string;
}

> npm run check
src/main.ts:4:30 - error TS2561: Object literal may only specify known properties, but 'witdh'
  does not exist in type '{ width?: number; }'. Did you mean to write 'width'?`,
      B('كتبت في الملف أن الدالة تعيد `string`، وهي تعيد `null` لاسم فارغ. صدّقتك TypeScript في عشرين مكاناً.', 'In the file you wrote that the function returns a `string`, and for an empty name it returns `null`. TypeScript believed you in twenty places.'), { show: 1, lang: 'text' }),
    L(B('الانتظار المنسي', 'The await that was forgotten'),
      B('نسيت `await`، وهو أكثر خطأ صامت في JavaScript. هل تجده TypeScript؟ **نصفه.**\n\n**تجد** كل مكان تستعمل فيه الوعد كأنه القيمة:\n\n- ‏`load().length`: لا يوجد هذا الحقل في `Promise`. وتسألك: هل نسيت `await`؟\n- ‏`if (isPaid(id))`: الشرط صحيح دائماً، فالوعد كائن.\n- تعطيه لمن يريد رقماً أو نصاً.\n\n**ولا تجد** وعداً لا يستعمله أحد. اسمه **floating promise**:\n\n- ‏`save(order);` وحدها في سطر. انتهت الدالة قبل الحفظ، وإن فشل الحفظ فلا أحد يسمع. وفي Node يوقف البرنامج كله.\n- ‏`orders.forEach(async order => { … })`: ‏`forEach` لا تنتظر أحداً. الحل الذي تعرفه: `for … of` مع `await`، أو `Promise.all` مع `map`.\n\n**لهذا النصف أداة أخرى:** ‏`typescript-eslint`، وفيها القاعدة `no-floating-promises`. تقرأ الأنواع نفسها، وتعترض على كل وعد بلا `await` ولا `.catch`. ولا تريد الانتظار عمداً؟ اكتب `void save(order)`، فيعرف من يقرأ أنك قصدت ذلك، وعالج الفشل داخلها.\n\nنركّبها في الأسبوع 28 مع باقي أدوات الجودة. واعرف من الآن شيئاً: في يناير 2027 تعمل مع TypeScript 6، ولا تعمل بعد مع 7. فمن يحتاجها يكتب `npm install -D typescript@6`.\n\nوحتى ذلك الوقت سؤال واحد لكل سطر فيه نداء: **هل تعيد هذه الدالة وعداً؟**',
        'You forgot an `await`, the most common silent mistake in JavaScript. Does TypeScript find it? **Half of them.**\n\n**It finds** each place where you use the promise as if it were the value:\n\n- `load().length`: a `Promise` has no such field. And it asks: did you forget to use `await`?\n- `if (isPaid(id))`: the condition is always true, as a promise is an object.\n- you hand it to something that wants a number or a text.\n\n**It does not find** a promise that nobody uses. It is called a **floating promise**:\n\n- `save(order);` alone on a line. The function was over before the saving, and if the saving fails, nobody hears it. And in Node.js it stops the whole program.\n- `orders.forEach(async order => { … })`: `forEach` waits for nobody. You know the cure: `for … of` with an `await`, or `Promise.all` with a `map`.\n\n**For this half there is another tool:** `typescript-eslint`, with the rule `no-floating-promises`. It reads the same types, and complains about each promise without an `await` or a `.catch`. You do not want to wait, on purpose? Write `void save(order)`, so that whoever reads knows that you meant it, and deal with a failure inside it.\n\nWe set it up in week 28, with the other tools for quality. One thing to know already: in January 2027 it works with TypeScript 6, and not yet with 7. So whoever needs it writes `npm install -D typescript@6`.\n\nUntil then, one question for each line with a call: **does this function return a promise?**'),
      `const wait = (ms: number) => new Promise<void>(done => setTimeout(done, ms));
const saved: string[] = [];
async function save(id: string): Promise<void> { await wait(20); saved.push(id); }
async function isPaid(id: string): Promise<boolean> { await wait(5); return id === "MK-1"; }
async function load(): Promise<string[]> { await wait(5); return ["MK-1", "MK-2"]; }

async function main() {
  console.log(load().length);                              // found
  if (isPaid("MK-2")) console.log("MK-2 is paid!");        // found

  const ids = await load();
  ids.forEach(async id => { await save(id); });            // not found
  save("MK-3");                                            // not found
  console.log("all saved:", saved.length);

  for (const id of ids) await save(id);                    // this one waits
  console.log("now:", saved.length);
}
main();`,
      B('الرد «حُفظ طلبك» وصل إلى الزبون، والحفظ فشل بعده بلحظة. لم ينتظره أحد، فلم يعرف أحد.', 'The customer got the answer “your order is saved”, and a moment later the saving failed. Nobody waited for it, so nobody knew.'), { run: 'ts', err: 1 })
  ],
  practice: [
    P('في المثال الأول اقرأ الرسالة. أي سطر `@ts-expect-error` لم يعد له سبب؟', 'In the first example read the message. Which `@ts-expect-error` has no reason any more?', 'الثاني. احذفه، فيسكت الفحص.', 'The second. Remove it, and the check is silent.'),
    P('انسخ المثال الثاني إلى ملف `total.js`، وافتحه في VS Code.', 'Copy the second example into a file `total.js`, and open it in VS Code.', 'خط أحمر تحت `prise`. احذف `// @ts-check`، فيختفي.', 'A red line under `prise`. Remove `// @ts-check`, and it is gone.'),
    P('في المثال الثالث أصلح `initials` لتعمل مع اسم من كلمة أو كلمتين.', 'In the third example repair `initials` for a name of one or two words.', 'لا رسالة عنها، و`initials("Noura")` تعطي `N`.', 'No message about it, and `initials("Noura")` gives `N`.'),
    P('افتح صفحة `express` ثم صفحة `zod` على npmjs.com.', 'Open the page of `express` and then the page of `zod` on npmjs.com.', '‏`DT` عند الأولى و`TS` عند الثانية، بجانب الاسم.', 'A `DT` at the first and a `TS` at the second, next to the name.'),
    P('في المثال الخامس ضع `await` في الأماكن الأربعة، وبدّل `forEach` بحلقة.', 'In the fifth example put an `await` into all four places, and replace the `forEach` with a loop.', '‏`all saved: 3`، ثم `now: 5`.', '`all saved: 3`, and then `now: 5`.'),
    P('أضف `noUncheckedIndexedAccess` إلى مشروع `mokha-ts`.', 'Add `noUncheckedIndexedAccess` to your project `mokha-ts`.', 'كم رسالة جديدة؟ أي واحدة منها خطأ حقيقي؟', 'How many new messages? Which of them is a real mistake?')
  ],
  drills: [
    X(B('الخيار `noUncheckedIndexedAccess` يعمل هنا. اكتب `initials(name)`: أول حرف من أول كلمة وأول حرف من آخر كلمة، بحروف كبيرة. اسم من كلمة واحدة يعطي حرفاً واحداً، واسم فارغ يعطي `"?"`. والمسافات الزائدة لا تهم. بلا `!` وبلا `as`.', 'The option `noUncheckedIndexedAccess` is on here. Write `initials(name)`: the first letter of the first word and the first letter of the last word, as capitals. A name of one word gives one letter, and an empty name gives `"?"`. Extra spaces do not matter. Without `!` and without `as`.'),
      `function initials(name: string): string {
  const words = name.split(" ");
  return words[0][0] + words[1][0];
}`,
      `expect(["Reem Ali", "Noura", "omar bin khalid saleh", "  sara   ahmed "].map(initials), ["RA", "N", "OS", "SA"]);
expect([initials(""), initials("   ")], ["?", "?"], "an empty name");
assert(!/\\bas\\b|\\bany\\b|[\\w)\\]]!(?!=)/.test(yourCode), "without as, any and !");`,
      [B('‏`name.trim().split(/\\s+/)` تتخلص من المسافات الزائدة.', '`name.trim().split(/\\s+/)` gets rid of the extra spaces.'), B('‏`words.at(0)?.[0] ?? ""`، ومثلها لآخر كلمة إن كان الطول أكبر من 1.', '`words.at(0)?.[0] ?? ""`, and the same for the last word if the length is above 1.')],
      `function initials(name: string): string {
  const words = name.trim().split(/\\s+/);
  const first = words.at(0)?.[0] ?? "";
  const last = words.length > 1 ? words.at(-1)?.[0] ?? "" : "";
  return (first + last).toUpperCase() || "?";
}`, { ts: { noUncheckedIndexedAccess: true } }),
    M(B('تستعمل `express` في مشروع TypeScript، وظهرت الرسالة `TS7016`. اكتب الأمر الذي يثبّت أنواعها كأداة عمل.', 'You use `express` in a TypeScript project, and got the message `TS7016`. Write the command that installs its types as a tool for work.'), ['npm install -D @types/express', 'npm i -D @types/express', 'npm install --save-dev @types/express', 'npm i --save-dev @types/express', 'npm install @types/express -D', 'npm i @types/express -D', 'npm install @types/express --save-dev', 'npm i @types/express --save-dev', 'npm add -D @types/express'],
      [B('اسم الحزمة `@types/` ثم اسم المكتبة.', 'The name of the package is `@types/` and then the name of the library.'), B('لا تحتاج إليها وقت التشغيل، فأضف `-D`.', 'It is not needed at run time, so add `-D`.')]),
    X(B('كود قديم نُقل من `.js`، بلا أي نوع. أعطه أنواعاً **ولا تغيّر ما يفعله**: ‏`Order` فيه `branch` نص و`total` رقم و`refund` اختياري وهو `true` أو `false`. وتعيد الدالة `Map` من اسم الفرع إلى مجموعه.', 'Old code that was moved from a `.js` file, without a single type. Give it types, **and do not change what it does**: an `Order` has a `branch` that is text, a `total` that is a number, and a `refund` that is optional and `true` or `false`. The function returns a `Map` from the name of a branch to its sum.'),
      `function byBranch(orders, skip = []) {
  const sums = new Map();
  for (const order of orders) {
    if (skip.includes(order.branch)) continue;
    const amount = order.refund ? -order.total : order.total;
    sums.set(order.branch, (sums.get(order.branch) ?? 0) + amount);
  }
  return sums;
}`,
      `const orders = [{ branch: "Olaya", total: 100 }, { branch: "Malqa", total: 50, refund: false }, { branch: "Olaya", total: 30, refund: true }, { branch: "Airport", total: 9 }];
expect([...byBranch(orders, ["Airport"])], [["Olaya", 70], ["Malqa", 50]]);
expect(byBranch(orders).size, 3, "without a second argument");
const gives: __Same<ReturnType<typeof byBranch>, Map<string, number>> = true; //: byBranch returns a Map<string, number>
// @ts-expect-error an order without a total
() => byBranch([{ branch: "Olaya" }]);
// @ts-expect-error a list of numbers to skip
() => byBranch([], [1]);
// @ts-expect-error a refund that is text
() => byBranch([{ branch: "Olaya", total: 1, refund: "yes" }]);
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('ابدأ بـ `type Order = { branch: string; total: number; refund?: boolean };`.', 'Begin with `type Order = { branch: string; total: number; refund?: boolean };`.'), B('‏`skip: string[] = []`، و`new Map<string, number>()`.', '`skip: string[] = []`, and `new Map<string, number>()`.')],
      `type Order = { branch: string; total: number; refund?: boolean };

function byBranch(orders: Order[], skip: string[] = []): Map<string, number> {
  const sums = new Map<string, number>();
  for (const order of orders) {
    if (skip.includes(order.branch)) continue;
    const amount = order.refund ? -order.total : order.total;
    sums.set(order.branch, (sums.get(order.branch) ?? 0) + amount);
  }
  return sums;
}`),
    X(B('‏`saveAll(ids, save)` تقول «حُفظ 3» قبل أن يُحفظ شيء، ولا رسالة من TypeScript. أصلحها: تنتظر الكل، وتعيد `{ saved, failed }`. الأول عدد ما نجح، والثاني أرقام ما فشل بالترتيب. وفشل واحد لا يوقف الباقي. الحفظ واحداً بعد واحد.', '`saveAll(ids, save)` says “3 saved” before anything is saved, and TypeScript has no message. Repair it: it waits for all, and returns `{ saved, failed }`. The first is how many worked, and the second the ids that failed, in order. One failure does not stop the others. Save one after the other.'),
      `async function saveAll(ids: string[], save: (id: string) => Promise<void>): Promise<{ saved: number; failed: string[] }> {
  let saved = 0;
  const failed: string[] = [];
  ids.forEach(async id => {
    try { await save(id); saved += 1; }
    catch { failed.push(id); }
  });
  return { saved: ids.length, failed };
}`,
      `const log: string[] = [];
const save = async (id: string): Promise<void> => {
  log.push("start " + id);
  await new Promise<void>(done => setTimeout(done, 5));
  if (id === "MK-2") throw new Error("no network");
  log.push("end " + id);
};
expect(await saveAll(["MK-1", "MK-2", "MK-3"], save), { saved: 2, failed: ["MK-2"] });
expect(log, ["start MK-1", "end MK-1", "start MK-2", "start MK-3", "end MK-3"], "one after the other, and all of them are over");
expect(await saveAll([], save), { saved: 0, failed: [] });`,
      [B('‏`for (const id of ids)` مع `await` في داخلها.', 'A `for (const id of ids)` with an `await` inside it.'), B('العدد الذي تعيده هو ما عُدّ فعلاً: ‏`saved`، لا `ids.length`.', 'The number that you return is what was really counted: `saved`, and not `ids.length`.')],
      `async function saveAll(ids: string[], save: (id: string) => Promise<void>): Promise<{ saved: number; failed: string[] }> {
  let saved = 0;
  const failed: string[] = [];
  for (const id of ids) {
    try { await save(id); saved += 1; }
    catch { failed.push(id); }
  }
  return { saved, failed };
}`),
    X(B('في `report` ثلاث كلمات `await` منسية. TypeScript تجد اثنتين، والثالثة عليك. التقرير نص مثل `"2 orders, 53.07 USD"` (المجموع × السعر، برقمين بعد الفاصلة). ثم تكتب سطراً في السجل وتنتظره. **وفشل السجل لا يمنع التقرير.**', 'Three words `await` are missing in `report`. TypeScript finds two, and the third is up to you. The report is a text such as `"2 orders, 53.07 USD"` (the sum × the rate, with two digits after the point). Then it writes a line to the log, and waits for it. **If the log fails, the report still comes.**'),
      `type Api = {
  totals(): Promise<number[]>;
  rate(): Promise<number>;
  log(line: string): Promise<void>;
};

async function report(api: Api): Promise<string> {
  const totals = api.totals();
  const sum = totals.reduce((a, b) => a + b, 0);
  const text = \`\${totals.length} orders, \${(sum * api.rate()).toFixed(2)} USD\`;
  api.log(text);
  return text;
}`,
      `const wait = (ms: number) => new Promise<void>(done => setTimeout(done, ms));
const lines: string[] = [];
const api: Api = {
  async totals() { await wait(3); return [100, 99]; },
  async rate() { await wait(3); return 0.2667; },
  async log(line) { await wait(10); lines.push(line); },
};
expect(await report(api), "2 orders, 53.07 USD");
expect(lines, ["2 orders, 53.07 USD"], "the line is in the log before report is over");
expect(await report({ ...api, async totals() { return []; } }), "0 orders, 0.00 USD");
let answer = "";
try { answer = await report({ ...api, async log() { await wait(1); throw new Error("the disk is full"); } }); } catch { answer = "report failed together with the log"; }
expect(answer, "2 orders, 53.07 USD", "the log fails, and the report still comes");`,
      [B('‏`await api.totals()`، و`await api.rate()` في `const` وحدها.', '`await api.totals()`, and `await api.rate()` in a `const` of its own.'), B('السجل: ‏`try { await api.log(text); } catch { … }`.', 'The log: `try { await api.log(text); } catch { … }`.')],
      `type Api = {
  totals(): Promise<number[]>;
  rate(): Promise<number>;
  log(line: string): Promise<void>;
};

async function report(api: Api): Promise<string> {
  const totals = await api.totals();
  const rate = await api.rate();
  const sum = totals.reduce((a, b) => a + b, 0);
  const text = \`\${totals.length} orders, \${(sum * rate).toFixed(2)} USD\`;
  try { await api.log(text); }
  catch (error) { console.warn("the log failed:", error instanceof Error ? error.message : error); }
  return text;
}`)
  ],
  code: [
    C(B('‏`tsconfig.json` لمشروع Node جديد', 'A `tsconfig.json` for a new Node.js project'), `{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,

    "noEmit": true,
    "target": "esnext",
    "module": "nodenext",
    "types": ["node"],
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "allowImportingTsExtensions": true
  },
  "include": ["src", "test"]
}`, { show: 1 })
  ],
  words: [
    W('tsconfig', 'ملف `tsconfig.json`: أي ملفات تفحصها TypeScript، وبأي خيارات.', 'The file `tsconfig.json`: which files TypeScript checks, and with which options.', '{ "compilerOptions": { "strict": true } }'),
    W('JSDoc types', 'أنواع تكتبها في تعليق فوق الدالة، فيبقى الملف JavaScript.', 'Types that you write in a comment above a function, so that the file stays JavaScript.', '/** @param {number} price */'),
    W('noUncheckedIndexedAccess', 'خيار يجعل كل `list[0]` قيمة قد لا توجد، فتسأل عنها.', 'An option that makes each `list[0]` a value that may not be there, so that you ask about it.', 'const first = list[0];  // string | undefined'),
    W('declaration file', 'ملف `.d.ts` فيه أنواع مكتبة وحدها، بلا كود يعمل.', 'A `.d.ts` file with only the types of a library, and no code that runs.', 'declare module "old-labels" { … }'),
    W('@types', 'حزم على npm فيها أنواع المكتبات التي لا تأتي بأنواعها.', 'Packages on npm with the types of libraries that do not bring their own.', 'npm install -D @types/express'),
    W('floating promise', 'وعد بدأ ولا أحد ينتظره، ولا أحد يسمع فشله.', 'A promise that was started, and that nobody waits for; nobody hears it when it fails.', 'save(order);  // no await')
  ],
  read: [
    R('TypeScript: TSConfig Reference', 'https://www.typescriptlang.org/tsconfig/', 'كل خيار مع مثال قصير. ابحث عن اسم الخيار حين تراه في مشروع، ولا تقرأها من أولها.', 'Each option with a short example. Look up the name of an option when you see it in a project, and do not read it from the top.'),
    R('TypeScript: JSDoc Reference', 'https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html', 'ما تفهمه TypeScript من التعليقات في ملف JavaScript.', 'What TypeScript understands in the comments of a JavaScript file.')
  ],
  challenge: B('خذ مشروعاً صغيراً كتبته في هذا المسار وله اختبارات، مثل قارئ CSV أو سجل الطلبات.\n\n1. أضف `tsconfig.json` ومعه `allowJs`، واحفظ التزاماً.\n2. انقل ملفاً واحداً لا يستورد من غيره. كم رسالة؟ وكم منها خطأ حقيقي كان موجوداً من قبل؟\n3. في ملف ثانٍ لا تغيّر الامتداد: `// @ts-check` وتعليقات فقط.\n4. ابحث عن كل نداء يعيد وعداً. هل له `await`؟\n5. اكتب في `README` سطرين: كيف تفحص المشروع، وأي ملفات لم تُنقل بعد.',
        'Take a small project that you wrote in this journey and that has tests, such as the CSV reader or the order log.\n\n1. Add a `tsconfig.json` with `allowJs`, and commit.\n2. Move one file that imports from no other. How many messages are there? And how many are real mistakes that were there before?\n3. In a second file do not change the ending: only `// @ts-check` and comments.\n4. Look for each call that returns a promise. Does it have an `await`?\n5. Write two lines into the `README`: how to check the project, and which files have not been moved yet.'),
  quiz: [
    Q(B('بأي ملف تبدأ نقل مشروع قديم؟', 'With which file do you begin to move an old project?'), [
      B('ملف لا يستورد من ملفاتك الأخرى', 'one that imports from none of your others'),
      B('الملف الرئيسي الذي يستورد الكل', 'the main file, which imports all others'),
      B('أكبر ملف، لأن فيه أكثر الأخطاء', 'the biggest one, as it has most mistakes'),
      B('كل الملفات معاً في التزام واحد', 'all the files together, in one commit')
    ], B('يُفحص وحده، وأنواعه تفيد كل من يستورده بعد ذلك. ثم الملف التالي.', 'It can be checked alone, and its types help each file that imports it later. Then comes the next.')),
    Q(B('لماذا `@ts-expect-error` أفضل من `@ts-ignore`؟', 'Why is `@ts-expect-error` better than `@ts-ignore`?'), [
      B('تعترض حين لا يبقى تحتها خطأ', 'it complains when no error is left'),
      B('تصلح السطر الذي تحتها', 'it repairs the line that is below it'),
      B('تعمل في ملفات `.js` فقط', 'it works in `.js` files only'),
      B('تجعل الفحص أسرع بكثير', 'it makes the whole check much faster')
    ], B('فتُحذف يوم يُصلح السبب. أما الأخرى فتبقى، وتخفي خطأ جديداً في السطر نفسه.', 'So it is removed on the day when the reason is gone. The other one stays, and hides a new mistake on the same line.')),
    Q(B('‏`strict` وحدها تعمل، والاسم `"Noura"`. ماذا يحدث؟\n\n```ts\n\nconst last = (name: string): string => name.split(" ")[1].toUpperCase();\n\n```', 'Only `strict` is on, and the name is `"Noura"`. What happens?\n\n```ts\n\nconst last = (name: string): string => name.split(" ")[1].toUpperCase();\n\n```'), [
      B('الفحص أخضر، والبرنامج يتوقف', 'the check is green, and the program stops'),
      B('رسالة بأن القيمة قد لا توجد', 'a message that the value may be missing'),
      B('الفحص أخضر، وتعيد نصاً فارغاً', 'the check is green, and it returns `""`'),
      B('رسالة بأن `split` تحتاج إلى حد', 'a message that `split` needs a limit')
    ], B('بلا `noUncheckedIndexedAccess` تقول TypeScript إن `[1]` نص أكيد. وهو هنا `undefined`.', 'Without `noUncheckedIndexedAccess` TypeScript says that `[1]` is text for sure. Here it is `undefined`.')),
    Q(B('مكتبة بلا أنواع، ولا توجد لها حزمة `@types`. ماذا تكتب؟', 'A library has no types, and there is no `@types` package for it. What do you write?'), [
      B('ملف `.d.ts` للدالة التي تستعملها', 'a `.d.ts` file for the function you use'),
      B('نسخة من المكتبة كلها بـ TypeScript', 'a copy of the whole library in TypeScript'),
      B('‏`strict: false` في `tsconfig.json`', '`strict: false` in your `tsconfig.json`'),
      B('‏`@ts-ignore` فوق كل نداء لها', 'an `@ts-ignore` above each call to it')
    ], B('أربعة أسطر تكفي. وجرّب الدالة أولاً، فالملف وعد لا يفحصه أحد.', 'Four lines are enough. And try the function first, as the file is a promise that nobody checks.')),
    Q(B('أي خطأ هنا لا تقول عنه TypeScript شيئاً؟\n\n```ts\n\nconst save = async (id: string): Promise<boolean> => id !== "";\nsave("MK-1");                          // A\nif (save("MK-2")) console.log("ok");   // B\nconst done: boolean = save("MK-3");    // C\n\n```', 'About which mistake here does TypeScript say nothing?\n\n```ts\n\nconst save = async (id: string): Promise<boolean> => id !== "";\nsave("MK-1");                          // A\nif (save("MK-2")) console.log("ok");   // B\nconst done: boolean = save("MK-3");    // C\n\n```'), [
      B('‏A: وعد وحده في سطر', 'A: a promise alone on its line'),
      B('‏B: وعد في مكان الشرط', 'B: a promise as a condition'),
      B('‏C: وعد مكان `boolean`', 'C: a promise where a `boolean` goes'),
      B('الثلاثة كلها بلا رسائل', 'all three, there are no messages')
    ], B('في B وC استُعمل الوعد كأنه القيمة. وفي A لم يستعمله أحد، فتجده `no-floating-promises`.', 'In B and C the promise is used as if it were the value. In A nobody uses it, and that one is found by `no-floating-promises`.')),
    T(B('اكتب التعليق الذي يجعل TypeScript تفحص ملف `.js` واحداً. (سطر كامل)', 'Write the comment that makes TypeScript check a single `.js` file. (the whole line)'), ['// @ts-check', '//@ts-check', '@ts-check'], B('في أول الملف. ولكل الملفات معاً: `"checkJs": true`.', 'At the top of the file. For all files together: `"checkJs": true`.'), {}),
    T(B('أي خيار يسمح لملف `.ts` أن يستورد من ملفات `.js` القديمة؟ (الاسم وحده)', 'Which option lets a `.ts` file import from the old `.js` files? (only the name)'), ['allowJs'], B('به يعيش النوعان معاً في مشروع واحد، وتنقل ملفاً بعد ملف.', 'With it both kinds live in one project, and you move file after file.'), {}),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```js\n\nconst saved = [];\nconst save = async id => { await null; saved.push(id); };\n["MK-1", "MK-2"].forEach(async id => { await save(id); });\nconsole.log(saved.length);\n\n```', 'What does this code print? (one line)\n\n```js\n\nconst saved = [];\nconst save = async id => { await null; saved.push(id); };\n["MK-1", "MK-2"].forEach(async id => { await save(id); });\nconsole.log(saved.length);\n\n```'), ['0'], B('‏`forEach` لا تنتظر أحداً. الطباعة تعمل قبل أول حفظ.', '`forEach` waits for nobody. The printing comes before the first saving.'), {}),
    O(B('رتّب نقل ملف واحد من `.js` إلى `.ts`.', 'Put the steps of moving one file from `.js` to `.ts` in order.'), [
      B('شغّل الاختبارات، واحفظ التزاماً', 'run the tests, and commit'),
      B('غيّر الامتداد، وعدّل من يستورده', 'change the ending, and the files that import it'),
      B('أصلح الرسائل بلا تغيير ما يفعله', 'repair the messages without changing what it does'),
      B('شغّل الاختبارات مرة أخرى', 'run the tests again'),
      B('احفظ التزاماً لهذا الملف وحده', 'commit this one file alone')
    ], B('نقطة رجوع قبل، واختبار بعد، والتزام صغير. فإن انكسر شيء عرفت أين.', 'A point to go back to before it, a test after it, and a small commit. If something breaks, you know where.'))
  ]
};
