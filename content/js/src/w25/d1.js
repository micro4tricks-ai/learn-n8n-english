// JavaScript week 25, day 1 — why TypeScript: the mistake that makes no sound, what to write and what TypeScript works out itself, two programs (Node.js removes the types, tsc checks them), how to read a message, and a project on your computer.
// Checked 2027-01-02: TypeScript 6.0 handbook and release notes, the announcements of TypeScript 7.0 and 7.1, nodejs.org/api/typescript; the examples ran with TypeScript 6.0.3 and 7.0.2 and Node 24.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('لماذا TypeScript؟', 'Why TypeScript?'),
  goal: B('تكتب أول أنواعك عند أبواب الدوال، وتترك الباقي يُستنتج، وتقرأ رسائل TypeScript بلا خوف، وتعرف من يمحو الأنواع ومن يفحصها، وتجهّز مشروعاً على جهازك.',
        'You write your first types at the doors of functions, let the rest be worked out, read the messages of TypeScript without fear, know who takes the types away and who checks them, and set up a project on your computer.'),
  learn: [
    L(B('الخطأ الذي لم يصرخ', 'The mistake that made no sound'),
      B('كتب زبون `2` في نموذج الطلب، وطلب معها علبة إضافية. والبرنامج جمع، فأرسل المتجر **21** علبة.\n\nلا رسالة خطأ. ما يأتي من النموذج نص، و`"2" + 1` في JavaScript هو `"21"`. والسطر صحيح تماماً في نظرها.\n\n**‏TypeScript هي JavaScript، ومعها شيء واحد جديد:** تكتب بجانب القيمة ما نوعها. و`bags: number` تعني «هنا رقم». ثم يقرأ برنامج كودك كله **قبل أن تشغّله**، ويقول لك أين كسرت وعدك.\n\nاضغط «شغّل»، وانظر إلى شيئين:\n\n1. الرسالة: أرسلت نصاً إلى مكان رقم، وفي أي سطر.\n2. النتيجة `21`: الكود يعمل مع ذلك! الأنواع **لا توقف البرنامج**. هي تخبرك، وأنت تصلح.\n\n**ماذا تكسب؟** أخطاء الكتابة، والحقل الذي نسيته، و`null` الذي لم تحسب حسابه، والوسيط في المكان الخطأ: تظهر كلها في ثانية، وفي المحرر وأنت تكتب.\n\n**وماذا لا تكسب؟** «السعر سالب» و«الضريبة حُسبت مرتين» أرقام صحيحة النوع. لهذه تبقى الاختبارات.',
        'A customer typed `2` into the order form, and asked for one more box. The program added them up, and the shop sent **21** boxes.\n\nThere was no error. What comes from a form is text, and in JavaScript `"2" + 1` is `"21"`. To the language, this line is perfectly fine.\n\n**TypeScript is JavaScript with one new thing:** next to a value you write what kind it is. `bags: number` means “a number goes here”. Then a program reads all of your code **before you run it**, and tells you where you broke your promise.\n\nPress “Run”, and look at two things:\n\n1. The message: you sent text to a place for a number, and in which line.\n2. The result `21`: the code still runs! Types **do not stop a program**. They tell you, and you repair.\n\n**What do you win?** A typing mistake, a field that you forgot, a `null` that you did not think of, an argument in the wrong place: all of them show within a second, and in the editor while you type.\n\n**And what do you not win?** “The price is below zero” and “the tax was added twice” are numbers, of the right type. For those you still have your tests.'),
      `function boxes(bags: number, extra: number) {
  return bags + extra;
}

const typed = "2";                 // what a form gives is always text
console.log(boxes(typed, 1), "boxes");
console.log(boxes(Number(typed), 1), "boxes");`,
      B('أضفت الأنواع إلى المشروع، ثم حذفت الاختبارات «لأن TypeScript تفحص كل شيء». بعد أسبوع حُسب الخصم مرتين. والرقمان كانا `number`، فلم تقل شيئاً.', 'You added types to the project, and then removed the tests, “because TypeScript checks everything”. A week later the discount was taken off twice. Both were a `number`, so it said nothing.'), { run: 'ts', err: 1 }),
    L(B('ماذا تكتب، وماذا تترك لها', 'What to write, and what to leave to it'),
      B('أول ما يفعله المبتدئ: نوع بجانب كل شيء. فيصير الكود أطول، ولا يصير أأمن.\n\n‏TypeScript تستنتج كثيراً بنفسها. ‏`const shop = "Mokha"` نص، فلماذا تقوله لها؟ وهذا اسمه **type inference**.\n\n| المكان | تكتب النوع؟ | لماذا |\n|---|---|---|\n| وسائط الدالة | **نعم، دائماً** | لا أحد يعرف من سيناديها |\n| ما تعيده دالة يستعملها غيرك | نعم | وعد ثابت، فالخطأ يظهر داخل الدالة لا عند غيرك |\n| متغير له قيمة | لا | القيمة تقول نوعها |\n| دالة داخل `map` و`filter` | لا | تُعرف من المصفوفة |\n| مصفوفة فارغة `[]` | **نعم** | لا شيء فيها يُستنتج منه |\n\n**القاعدة: اكتب الأنواع عند الأبواب.** ما يدخل الدالة وما يخرج منها. وما بينهما يُستنتج.\n\n**الأنواع الأولى:** ‏`string` و`number` و`boolean` بحروف صغيرة. ومصفوفة الأرقام `number[]`. وكائن: `{ name: string; price: number }`.\n\nوكيف ترى ما استنتجته؟ ضع المؤشر فوق الاسم في VS Code. هذه أفضل عادة في هذا الأسبوع كله.\n\nفي المثال نوع واحد مكتوب في السطر الأول، وآخر للمصفوفة الفارغة. والباقي كله مستنتج، ومفحوص.',
        'The first thing that a beginner does is to put a type next to everything. The code gets longer, and not safer.\n\nTypeScript works out much by itself. `const shop = "Mokha"` is text, so why tell it? This is called **type inference**.\n\n| The place | Do you write the type? | Why |\n|---|---|---|\n| the parameters of a function | **yes, always** | nobody knows who will call it |\n| what a function that others use returns | yes | a fixed promise, so a mistake shows inside the function and not at others |\n| a variable with a value | no | the value says its type |\n| a function inside `map` and `filter` | no | it is known from the array |\n| an empty array `[]` | **yes** | there is nothing in it to work it out from |\n\n**The rule: write types at the doors.** What goes into a function, and what comes out of it. What is between them is worked out.\n\n**The first types:** `string`, `number` and `boolean`, in small letters. An array of numbers is `number[]`. And an object: `{ name: string; price: number }`.\n\nAnd how do you see what it has worked out? Put the pointer on a name in VS Code. This is the best habit of this whole week.\n\nIn the example one type is written in the first line, and another for the empty array. All the rest is worked out, and checked.'),
      `function cheapest(coffees: { name: string; price: number }[], most: number): string[] {
  return coffees
    .filter(coffee => coffee.price <= most)       // coffee: known from the array
    .sort((a, b) => a.price - b.price)
    .map(coffee => coffee.name);
}

const menu = [{ name: "Yirgacheffe", price: 110 }, { name: "House blend", price: 92 }, { name: "Decaf", price: 100 }];
const names = cheapest(menu, 100);                // string[]: nobody had to write it

const long: string[] = [];                        // an empty list: say what will go in
for (const name of names) if (name.length > 5) long.push(name);
console.log(names, long);`,
      B('كتبت `const order: any = …` لأن الرسالة الحمراء أزعجتك. سكتت الرسالة، وسكت معها كل فحص بعد هذا السطر. اليوم الرابع كله عن هذا.', 'You wrote `const order: any = …`, because the red message was in your way. The message went quiet, and so did each check after that line. Day four is all about this.'), { run: 'ts' }),
    L(B('برنامجان: واحد يمحو وواحد يفحص', 'Two programs: one removes, one checks'),
      B('هذا ما يحيّر كل من يبدأ، فاعرفه من اليوم الأول:\n\n| | ‏`node main.ts` | ‏`tsc` |\n|---|---|---|\n| ماذا يفعل بالأنواع | يضع مسافات مكانها ويشغّل الباقي | يقرؤها ويقارنها |\n| هل يجد نوعاً خطأ | **لا، أبداً** | نعم، هذا عمله |\n| متى تستعمله | لتشغيل البرنامج | قبل كل حفظ في Git، وفي CI |\n\n‏Node يشغّل ملفات `.ts` مباشرة (من 22.18 و23.6). واسم ما يفعله **type stripping**: محو الأنواع. انظر إلى الدالة في المثال وهي مطبوعة: مكان كل نوع مسافات، فيبقى رقم السطر كما هو.\n\nولأنه يمحو فقط، لا يفهم ما يحتاج إلى **توليد** كود، مثل `enum`. الملف الذي فيه `enum` يتوقف بالخطأ `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`. وما يمكن محوه اسمه **erasable syntax**، وهو كل ما في هذا الأسبوع. والخيار `erasableSyntaxOnly` يجعل `tsc` ينبّهك قبل Node.\n\n**ونتيجة مهمة:** وأنت تشغّل البرنامج لا توجد أنواع. لا تستطيع أن تسأل `if (x is Coffee)`. فما يأتي من ملف أو من API قد يخالف ما كتبته، ولا أحد يمنعه. اليوم الرابع يسدّ هذا الباب.',
        'This puzzles everybody who begins, so know it from the first day:\n\n| | `node main.ts` | `tsc` |\n|---|---|---|\n| what it does with types | puts spaces in their place, and runs the rest | reads and compares them |\n| does it find a wrong type | **no, never** | yes, this is its job |\n| when you use it | to run the program | before each commit, and in CI |\n\nNode.js runs `.ts` files directly (since 22.18 and 23.6). What it does is called **type stripping**: it takes the types away. Look at the function that the example prints: where a type was there are spaces, so each line keeps its number.\n\nAnd as it only takes away, it does not understand what would need code to be **made**, such as an `enum`. A file with an `enum` stops with `ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`. What can be taken away is called **erasable syntax**, and that is all you meet this week. With the option `erasableSyntaxOnly`, `tsc` warns you before Node.js does.\n\n**And this has a consequence:** while the program runs there are no types. You cannot ask `if (x is Coffee)`. So what comes from a file or an API may be different from what you wrote, and nobody stops it. Day four closes this door.'),
      `function label(name: string, qty: number): string {
  return \`\${qty} x \${name}\`;
}
console.log(label.toString());

const price: number = "ninety two";      // wrong, and Node.js does not care
console.log(typeof price, label("Decaf", 2));`,
      B('المشروع كله بـ TypeScript، ولا أحد شغّل `tsc`. في CI سطر واحد: `node main.ts`. ستة أشهر من أنواع لم يقرأها أحد، وفيها 140 خطأ.', 'The whole project was in TypeScript, and nobody ran `tsc`. CI had one line: `node main.ts`. Six months of types that nobody had read, with 140 mistakes in them.'), { node: 1, ts: 1, tsErr: 1 }),
    L(B('كيف تقرأ رسالة', 'How to read a message'),
      B('الرسائل طويلة أحياناً، وشكلها دائماً واحد: أين، ورقم، وماذا. هكذا في الطرفية:\n\n`main.ts:7:13 - error TS2551: Property \'prise\' does not exist…`\n\nالملف، ثم السطر والعمود، ثم رقم ثابت تبحث به. وهذه التي ستراها كل يوم:\n\n| الرقم | ماذا يقول | الدواء المعتاد |\n|---|---|---|\n| ‏`TS2322` | هذه القيمة ليست من هذا النوع | حوّل القيمة، أو صحّح النوع |\n| ‏`TS2345` | الشيء نفسه، وأنت تنادي دالة | انظر ترتيب الوسائط |\n| ‏`TS2339` و`TS2551` | لا يوجد حقل بهذا الاسم | خطأ كتابة غالباً. و2551 تقترح الاسم |\n| ‏`TS2554` | عدد الوسائط خطأ | اقرأ رأس الدالة |\n| ‏`TS18048` | قد تكون `undefined` | افحص قبل الاستعمال (اليوم الثالث) |\n| ‏`TS7006` | وسيط بلا نوع | اكتب نوعه |\n\n**ثلاث عادات:**\n\n1. **أصلح الأولى أولاً.** خطأ في نوع واحد قد يلد عشر رسائل بعده.\n2. **رسالة من خمسة أسطر؟ ابدأ من الأخير.** السطر الأول يقول «الكائنان لا يتفقان»، والأخير يقول أي حقل.\n3. **اسأل: من المخطئ، القيمة أم النوع؟** أحياناً الكود صحيح، والوصف هو الذي نسي شيئاً.',
        'A message is sometimes long, but its form is always the same: where, a number, and what. In a terminal:\n\n`main.ts:7:13 - error TS2551: Property \'prise\' does not exist…`\n\nThe file, then the line and the column, then a fixed number to search for. And these are the ones that you will see each day:\n\n| The number | What it says | The usual cure |\n|---|---|---|\n| `TS2322` | this value is not of this type | convert the value, or correct the type |\n| `TS2345` | the same, while you call a function | look at the order of the arguments |\n| `TS2339` and `TS2551` | there is no field with this name | mostly a typing mistake. 2551 suggests the name |\n| `TS2554` | the number of arguments is wrong | read the head of the function |\n| `TS18048` | it may be `undefined` | check it before you use it (day three) |\n| `TS7006` | a parameter without a type | write its type |\n\n**Three habits:**\n\n1. **Repair the first one first.** One wrong type may give birth to ten messages after it.\n2. **A message of five lines? Begin with the last.** The first line says “the two objects do not agree”, and the last one says in which field.\n3. **Ask who is wrong, the value or the type.** Sometimes the code is right, and it was the description that forgot something.'),
      `function addLine(name: string, qty: number, price: number) {
  return { name, qty, total: qty * price };
}

const line = addLine("House blend", 2, 92);
console.log(line.totl);                                 // 1. a typing mistake
console.log(addLine("Decaf", 100));                     // 2. something is missing
console.log(addLine(3, "Yirgacheffe", 110).total);      // 3. the wrong way round

const menu = [{ name: "Decaf", price: 100 }];
const found = menu.find(coffee => coffee.name === "Decaff");
console.log(found.price);                               // 4. what if nothing was found?`,
      B('ظهرت 60 رسالة بعد تعديل صغير، فأعدت كل شيء كما كان. كانت كلها من حقل واحد غيّرت اسمه. أصلح أول رسالة، وشغّل مرة أخرى.', 'After a small change there were 60 messages, so you put everything back. They all came from a single field that you had renamed. Repair the first message, and run it again.'), { run: 'ts', err: 1 }),
    L(B('مشروع على جهازك', 'A project on your computer'),
      B('في هذا الموقع يفحص TypeScript كودك داخل الصفحة. وعلى جهازك يحتاج إلى خمس دقائق، مرة لكل مشروع.\n\n`typescript` و`@types/node` (أنواع `node:fs` و`process` وأخواتها) أداتان للعمل، لا للتشغيل. لذلك `-D`: يحتاجهما من يكتب، لا من يشغّل.\n\n**‏`tsconfig.json` يقول كيف تفحص.** الأمر `npx tsc --init` يكتب واحداً طويلاً. وهذا أقصر، ويكفي لكل برامج Node في هذا المسار:\n\n- ‏`strict`: كل الفحوص المهمة. هو الوضع العادي من الإصدار 6، ونكتبه ليراه من يقرأ.\n- ‏`noEmit`: افحص فقط، ولا تكتب ملفات. ‏Node يشغّل `.ts` بنفسه.\n- ‏`types: ["node"]`: من الإصدار 6 يجب أن تقولها، وإلا فلن يعرف `process`.\n- ‏`allowImportingTsExtensions`: لأن Node يريد `import "./price.ts"` بالامتداد كاملاً.\n\nثم سكربتان: `npm start` يشغّل، و`npm run check` يفحص.\n\n**أي إصدار؟** السابع هو الحالي. أُعيدت كتابته بلغة Go، فصار أسرع بنحو عشر مرات، والأنواع هي نفسها. وفي هذه الصفحة يعمل السادس، لأنه مكتوب بـ JavaScript فيعمل في المتصفح. ورسائلهما في هذا الأسبوع واحدة.\n\n**وفي VS Code** لا تحتاج إلى شيء: يفهم `.ts` وحده، ويضع خطاً أحمر تحت الخطأ وأنت تكتب.',
        'On this website TypeScript checks your code inside the page. On your computer it takes five minutes, once for each project.\n\n`typescript` and `@types/node` (the types of `node:fs`, `process` and the others) are tools for work, and not for running. So we use `-D`: whoever writes needs them, and whoever runs does not.\n\n**`tsconfig.json` says how to check.** The command `npx tsc --init` writes a long one. This one is shorter, and enough for all Node.js programs of this journey:\n\n- `strict`: all the important checks. It is the normal setting since version 6, and we write it for those who read.\n- `noEmit`: only check, and write no files. Node.js runs `.ts` by itself.\n- `types: ["node"]`: since version 6 you must say this, or else it does not know `process`.\n- `allowImportingTsExtensions`: because Node.js wants `import "./price.ts"`, with the whole ending.\n\nThen two scripts: `npm start` runs, and `npm run check` checks.\n\n**Which version?** The seventh is the current one. It was written again in the language Go, so it is about ten times faster, and the types are the same. In this page the sixth one works, because it is written in JavaScript and so runs in a browser. In this week their messages are the same.\n\n**And in VS Code** you need nothing: it understands `.ts` by itself, and puts a red line under a mistake while you type.'),
      `> mkdir mokha-ts
> cd mokha-ts
> npm init -y
> npm pkg set type=module scripts.start="node main.ts" scripts.check="tsc"
> npm install -D typescript @types/node

# tsconfig.json
{
  "compilerOptions": {
    "strict": true,
    "noEmit": true,
    "target": "esnext",
    "module": "nodenext",
    "types": ["node"],
    "erasableSyntaxOnly": true,
    "verbatimModuleSyntax": true,
    "allowImportingTsExtensions": true
  }
}

# main.ts
const shop: string = 1042;
console.log("Hello from", process.version, shop);

> npm run check
main.ts:1:7 - error TS2322: Type 'number' is not assignable to type 'string'.

1 const shop: string = 1042;
        ~~~~
> npm start
Hello from v24.22.3 1042`,
      B('ثبّتَّ `typescript` على جهازك كله بـ `-g`. بعد سنة صار عندك إصدار وعند زميلك آخر، والرسائل مختلفة. في كل مشروع نسخته، و`npx tsc` يشغّلها.', 'You installed `typescript` for your whole computer with `-g`. A year later you had one version and your colleague another, and the messages were different. Each project has its own copy, and `npx tsc` runs it.'), { show: 1, lang: 'text' })
  ],
  practice: [
    P('في المثال الأول اجعل `typed` تساوي `2` بلا علامتي تنصيص، وشغّل.', 'In the first example make `typed` the number `2`, without the quotes, and run it.', 'ماذا قال TypeScript الآن؟ وهل تحتاج إلى `Number` بعد ذلك؟', 'What does TypeScript say now? And do you still need `Number`?'),
    P('في المثال الثاني احذف `: string[]` من المصفوفة الفارغة، ثم اجعل السطر الذي بعدها يضيف رقماً.', 'In the second example remove the `: string[]` of the empty list, and let the next line add a number.', 'هل اعترض؟ وماذا صار نوع القائمة؟', 'Did it complain? And what is the type of the list now?'),
    P('احفظ المثال الثالث في ملف `main.ts` على جهازك، وشغّله بـ `node main.ts`.', 'Save the third example in a file `main.ts` on your computer, and run it with `node main.ts`.', 'مسافات مكان الأنواع في الدالة المطبوعة، وكلمة `string` لمتغير كتبته `number`.', 'Spaces in the place of the types in the printed function, and the word `string` for a variable that was written as a `number`.'),
    P('في المثال الرابع أصلح الرسالة الأولى وحدها، وشغّل. ثم الثانية.', 'In the fourth example repair only the first message, and run it. Then the second one.', 'كم رسالة بقيت بعد كل إصلاح؟', 'How many messages are left after each repair?'),
    P('أنشئ مشروع `mokha-ts` من المثال الأخير على جهازك، خطوة خطوة.', 'Make the project `mokha-ts` of the last example on your computer, step by step.', 'رسالة `TS2322` من `npm run check`. ثم صحّح السطر، فلا يطبع الفحص أي شيء.', 'The message `TS2322` from `npm run check`. Then correct the line, and the check prints nothing at all.'),
    P('افتح `main.ts` في VS Code، واكتب `const total = 92 * 2`، وضع المؤشر فوق `total`.', 'Open `main.ts` in VS Code, write `const total = 92 * 2`, and put the pointer on `total`.', 'مربع صغير: `const total: number`. لم تكتب النوع، وهو يعرفه.', 'A small box: `const total: number`. You did not write the type, and it knows it.')
  ],
  drills: [
    X(B('هذه الدالة تحسب سطراً في الفاتورة بعد الخصم. اكتب أنواع وسائطها ونوع ما تعيده، ولا تغيّر الحساب. الخصم نسبة مئوية: `10` تعني 10٪.', 'This function works out one line of an invoice after the discount. Write the types of its parameters and of what it returns, and do not change how it works. The discount is a percentage: `10` means 10%.'),
      `function lineTotal(price, qty, discount) {
  return price * qty * (1 - discount / 100);
}`,
      `expect(lineTotal(92, 2, 0), 184);
expect(lineTotal(100, 3, 10), 270);
// @ts-expect-error a price that is text
() => lineTotal("92", 2, 0);
// @ts-expect-error a quantity that is text
() => lineTotal(92, "2", 0);
// @ts-expect-error a discount that is text
() => lineTotal(92, 2, "10");
const gives: __Same<typeof lineTotal, (price: number, qty: number, discount: number) => number> = true; //: three numbers go in, and a number comes out
assert(/\\)\\s*:\\s*number\\s*\\{/.test(yourCode), "write the type of what it returns too");`,
      [B('النوع بعد اسم الوسيط: `price: number`.', 'The type comes after the name of the parameter: `price: number`.'), B('ونوع ما تعيده بعد القوس: `(…): number {`.', 'And the type of what it returns comes after the bracket: `(…): number {`.')],
      `function lineTotal(price: number, qty: number, discount: number): number {
  return price * qty * (1 - discount / 100);
}`),
    X(B('اكتب `longest(names)`: تأخذ مصفوفة نصوص، وتعيد أطولها. وإن تساوى اثنان فالأول. وإن كانت فارغة فأعد `""`. اكتب أنواع ما يدخل وما يخرج.', 'Write `longest(names)`: it takes an array of texts, and returns the longest. If two are the same length, the first one. If it is empty, return `""`. Write the types of what goes in and what comes out.'),
      `function longest(names) {
  return names[0];
}`,
      `expect(longest(["Decaf", "Yirgacheffe", "House blend"]), "Yirgacheffe");
expect(longest(["Huda", "Sami", "Sara"]), "Huda", "the first of two that are the same length");
expect(longest([]), "", "an empty list");
// @ts-expect-error a list of numbers
() => longest([1, 2]);
// @ts-expect-error one text in place of a list
() => longest("Decaf");
const gives: __Same<typeof longest, (names: string[]) => string> = true; //: a list of texts goes in, and a text comes out`,
      [B('مصفوفة نصوص: `string[]`.', 'An array of texts is `string[]`.'), B('ابدأ من `let best = ""`، وبدّلها حين يأتي اسم أطول منها تماماً.', 'Begin with `let best = ""`, and replace it when a name comes that is truly longer.')],
      `function longest(names: string[]): string {
  let best = "";
  for (const name of names) if (name.length > best.length) best = name;
  return best;
}`),
    X(B('في هذا الكود أربعة أخطاء يراها TypeScript. أصلح الكود، **ولا تغيّر الأنواع**. يجب أن تعيد `receipt` نصاً مثل `"2 x Decaf = 200 SAR"`.', 'This code has four mistakes that TypeScript can see. Repair the code, **and do not change the types**. `receipt` must return a text like `"2 x Decaf = 200 SAR"`.'),
      `function total(price: number, qty: number): number {
  return price * qty;
}
function receipt(coffee: { name: string; price: number }, qty: number): string {
  const sum: string = total(qty);
  return qty + " x " + coffee.nmae + " = " + sum;
}
const decaf = { name: "Decaf", price: "100" };
console.log(receipt(decaf, 2));`,
      `expect(receipt({ name: "Decaf", price: 100 }, 2), "2 x Decaf = 200 SAR");
expect(receipt({ name: "House blend", price: 92 }, 1), "1 x House blend = 92 SAR");
const gives: __Same<typeof receipt, (coffee: { name: string; price: number }, qty: number) => string> = true; //: the types of receipt stay as they were
const first: __Same<typeof total, (price: number, qty: number) => number> = true; //: the types of total stay as they were
const given: __Same<typeof decaf, { name: string; price: number }> = true; //: the price of decaf is a number`,
      [B('ابدأ من أول رسالة، ثم شغّل مرة أخرى.', 'Begin with the first message, and then run it again.'), B('‏`total` تحتاج إلى وسيطين. و`sum` رقم، فاترك نوعه يُستنتج.', '`total` needs two arguments. And `sum` is a number, so let its type be worked out.'), B('لا تنسَ ` SAR` في الآخر: هذا لا يراه TypeScript.', 'Do not forget the ` SAR` at the end: TypeScript cannot see that.')],
      `function total(price: number, qty: number): number {
  return price * qty;
}
function receipt(coffee: { name: string; price: number }, qty: number): string {
  const sum = total(coffee.price, qty);
  return qty + " x " + coffee.name + " = " + sum + " SAR";
}
const decaf = { name: "Decaf", price: 100 };
console.log(receipt(decaf, 2));`),
    X(B('كل ما في النموذج نص. اكتب `fromForm(form)`: تأخذ `{ name, qty, price }` وكلها نصوص، وتعيد `{ name, qty, price }` والأخيران رقمان. أزل المسافات من حول الاسم. ومن الآن يجمع باقي البرنامج أرقاماً.', 'Everything in a form is text. Write `fromForm(form)`: it takes `{ name, qty, price }`, all of them texts, and returns `{ name, qty, price }` where the last two are numbers. Remove the spaces around the name. From here on, the rest of the program adds up numbers.'),
      `function fromForm(form) {
  return form;
}`,
      `const order = fromForm({ name: " Reem ", qty: "2", price: "92.5" });
expect(order, { name: "Reem", qty: 2, price: 92.5 });
expect(order.qty + 1, 3, "two and one");
const gives: __Same<typeof order.qty, number> = true; //: the quantity comes out as a number
const price: __Same<typeof order.price, number> = true; //: the price comes out as a number
// @ts-expect-error a form with a number in it: a form has only texts
() => fromForm({ name: "Reem", qty: 2, price: "92" });
// @ts-expect-error a form without a price
() => fromForm({ name: "Reem", qty: "2" });`,
      [B('نوع الوسيط كائن: `form: { name: string; … }`.', 'The type of the parameter is an object: `form: { name: string; … }`.'), B('‏`Number(form.qty)` تعطي رقماً، فيُستنتج نوع ما تعيده.', '`Number(form.qty)` gives a number, so the type of what you return is worked out.')],
      `function fromForm(form: { name: string; qty: string; price: string }) {
  return { name: form.name.trim(), qty: Number(form.qty), price: Number(form.price) };
}`),
    M(B('مشروعك بلا سكربت `check`. اكتب الأمر الذي يشغّل نسخة TypeScript الموجودة **في المشروع**، فتفحص الأنواع ولا تكتب أي ملف.', 'Your project has no script `check`. Write the command that runs the copy of TypeScript **of the project**, to check the types and write no file.'), ['npx tsc --noEmit', 'npx tsc --noEmit -p .', 'npx tsc -p . --noEmit', 'npx tsc --noEmit --project .', 'npm exec tsc -- --noEmit'],
      [B('‏`npx` يشغّل أداة من `node_modules` المشروع.', '`npx` runs a tool from the `node_modules` of the project.'), B('الخيار من كلمتين: `no` و`Emit`.', 'The option has two words: `no` and `Emit`.')])
  ],
  code: [
    C(B('قالب: دالة بأنواع عند الأبواب', 'A template: a function with types at the doors'), `// what goes in and what comes out is written; what is between them is worked out
function report(orders: { id: string; total: number }[], least: number): string {
  const large = orders.filter(order => order.total >= least);
  const sum = large.reduce((all, order) => all + order.total, 0);
  return \`\${large.length} orders of \${least} SAR or more: \${sum} SAR\`;
}

console.log(report([{ id: "MK-1042", total: 184 }, { id: "MK-1043", total: 45 }, { id: "MK-1044", total: 420 }], 100));`, { run: 'ts' })
  ],
  words: [
    W('typescript', '‏JavaScript ومعها أنواع مكتوبة. يقرؤها برنامج ويخبرك بالأخطاء قبل التشغيل.', 'JavaScript with types written in it. A program reads them, and tells you about mistakes before the code runs.', 'npm install -D typescript'),
    W('type annotation', 'النوع الذي تكتبه بيدك بعد الاسم والنقطتين.', 'The type that you write by hand, after a name and a colon.', 'qty: number'),
    W('type inference', 'أن تعرف TypeScript النوع وحدها من القيمة، فلا تكتبه.', 'When TypeScript works out a type from the value by itself, so that you do not write it.', 'const total = 92 * 2   // number'),
    W('tsc', 'البرنامج الذي يفحص الأنواع، ويستطيع أن يكتب JavaScript منها.', 'The program that checks the types, and that can write JavaScript from them.', 'npx tsc --noEmit'),
    W('type stripping', 'ما يفعله Node بملف `.ts`: يمحو الأنواع ويشغّل الباقي، بلا أي فحص.', 'What Node.js does with a `.ts` file: it takes the types away and runs the rest, without any check.', 'node main.ts'),
    W('erasable syntax', 'كتابة TypeScript التي يكفي محوها ليبقى كود سليم. و`enum` ليست منها.', 'The TypeScript that only has to be taken away for the code to be fine. An `enum` is not part of it.', '"erasableSyntaxOnly": true')
  ],
  read: [
    R('TypeScript: for JavaScript programmers', 'https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html', 'جولة قصيرة رسمية لمن يعرف JavaScript. اقرأها بعد هذا اليوم.', 'A short official tour for those who know JavaScript. Read it after this day.'),
    R('Node.js: Modules: TypeScript', 'https://nodejs.org/api/typescript.html', 'ما الذي يمحوه Node من ملفات `.ts`، وما الذي لا يشغّله.', 'What Node.js takes away from `.ts` files, and what it does not run.')
  ],
  challenge: B('خذ أصغر برنامج كتبته في هذا المسار، مثل حاسبة الضريبة. انسخه إلى `mokha-ts` باسم `main.ts`، وشغّل `npm run check`.\n\n1. اكتب أنواع وسائط الدوال فقط.\n2. عُدّ الرسائل بعد ذلك. كم منها خطأ حقيقي، وكم منها نوع ناقص؟\n3. اترك الباقي بلا أنواع، وتأكد من أن المؤشر في VS Code يعرفها.',
        'Take the smallest program that you wrote in this journey, such as the tax calculator. Copy it into `mokha-ts` as `main.ts`, and run `npm run check`.\n\n1. Write only the types of the parameters of its functions.\n2. Count the messages after that. How many are real mistakes, and how many are a type that is missing?\n3. Leave the rest without types, and see with the pointer in VS Code that they are known.'),
  quiz: [
    Q(B('شغّلنا هذا الملف بـ `node main.ts`. ماذا يحدث؟\n\n```ts\n\nconst qty: number = "3";\nconsole.log(qty + 1);\n\n```', 'We run this file with `node main.ts`. What happens?\n\n```ts\n\nconst qty: number = "3";\nconsole.log(qty + 1);\n\n```'), [
      B('يطبع `31`، بلا أي اعتراض', 'it prints `31`, without any complaint'),
      B('يتوقف برسالة `TS2322`', 'it stops with the message `TS2322`'),
      B('يحوّل النص إلى رقم، ويطبع `4`', 'it turns the text into a number, and prints `4`'),
      B('يطبع `NaN`، لأن النوعين مختلفان', 'it prints `NaN`, for the two types differ')
    ], B('‏Node يمحو `: number` ويشغّل الباقي. الذي يجد الخطأ هو `tsc`، لا هو.', 'Node.js takes the `: number` away and runs the rest. It is `tsc` that finds the mistake.')),
    Q(B('أين تكتب النوع **دائماً**؟', 'Where do you **always** write the type?'), [
      B('عند وسائط الدالة', 'at the parameters of a function'),
      B('عند كل `const` لها قيمة', 'at each `const` that has a value'),
      B('داخل الدالة التي في `map`', 'inside the function of a `map`'),
      B('بعد كل `return` في الدالة', 'after each `return` of a function')
    ], B('القيمة تقول نوعها بنفسها. والوسيط لا قيمة له حتى يناديه أحد.', 'A value says its type by itself. A parameter has no value until somebody calls it.')),
    Q(B('‏`tsc` لا يجد أي خطأ. ماذا تعرف الآن؟', '`tsc` finds no mistake. What do you know now?'), [
      B('القيم في أماكن تناسب أنواعها', 'the values are in places that fit their types'),
      B('الحساب صحيح في كل الحالات', 'every sum is right, in all possible cases'),
      B('بيانات الـ API كما وصفتها', 'the data of the API is as you described it'),
      B('البرنامج لن يتوقف بخطأ أبداً', 'the program will never stop with an error')
    ], B('الضريبة المحسوبة مرتين `number` أيضاً. والحساب عمل الاختبارات، وبيانات الـ API تُفحص وقت التشغيل.', 'A tax that is added twice is a `number` too. Sums are the work of tests, and the data of an API is checked while the program runs.')),
    Q(B('لماذا `npm install -D` لحزمة `typescript`؟', 'Why `npm install -D` for the package `typescript`?'), [
      B('يحتاجها من يكتب، لا من يشغّل', 'whoever writes needs it, and whoever runs does not'),
      B('لأنها تعمل على كل مشاريع الجهاز', 'because it then works for all projects of the computer'),
      B('لأن الإصدار القديم أسرع منها', 'because the older version is faster'),
      B('لتُنسخ إلى المتصفح مع الصفحة', 'so that it is copied into the browser with the page')
    ], B('الأنواع تُمحى قبل التشغيل، فلا عمل لها على الخادم. و`-D` تكتبها في `devDependencies`.', 'The types are gone before the program runs, so it has no work on the server. `-D` writes it into `devDependencies`.')),
    Q(B('رسالة من خمسة أسطر عن كائنين لا يتفقان. من أين تبدأ؟', 'A message of five lines says that two objects do not agree. Where do you begin?'), [
      B('من السطر الأخير: فيه الحقل', 'with its last line: it names the field'),
      B('من السطر الأول: فيه طريقة الحل', 'with its first line: it holds the cure'),
      B('بحذف النوع من الكائنين', 'by removing the type of both objects'),
      B('بكتابة `any` ثم التشغيل', 'by writing `any`, and running it')
    ], B('الأول يقول إن الاثنين مختلفان، وكل سطر بعده يدخل أعمق، حتى يصل إلى الحقل نفسه.', 'The first says that the two differ. Each line after it goes deeper, until it reaches the field itself.')),
    T(B('ما رقم رسالة TypeScript لهذا الكود؟ (مثل `TS1234`)\n\n```ts\n\nconst coffee = { name: "Decaf", price: 100 };\nconsole.log(coffee.prize);\n\n```', 'What is the number of the TypeScript message for this code? (such as `TS1234`)\n\n```ts\n\nconst coffee = { name: "Decaf", price: 100 };\nconsole.log(coffee.prize);\n\n```'), ['TS2551', '2551'], B('لا يوجد حقل `prize`. ولأن `price` قريب منه تقترحه عليك، وهذه هي 2551. وبلا اسم قريب تكون 2339.', 'There is no field `prize`. As `price` is close to it, it suggests that, and this is 2551. Without a close name it is 2339.'), {}),
    T(B('اكتب نوع مصفوفة من النصوص.', 'Write the type of an array of texts.'), ['string[]', 'Array<string>'], B('نوع العنصر ثم قوسان مربعان. و`Array<string>` كتابة أخرى للشيء نفسه.', 'The type of one item, and then square brackets. `Array<string>` is another way to write the same.'), {}),
    T(B('اكتب اسم الملف الذي يقول لـ TypeScript كيف تفحص المشروع.', 'Write the name of the file that tells TypeScript how to check a project.'), ['tsconfig.json'], B('في مجلد المشروع، بجانب `package.json`. و`npx tsc` يبحث عنه وحده.', 'It is in the folder of the project, next to `package.json`. `npx tsc` looks for it by itself.'), {}),
    O(B('رتّب خطوات مشروع TypeScript جديد.', 'Put the steps of a new TypeScript project in order.'), [
      B('`npm init -y`', '`npm init -y`'),
      B('`npm install -D typescript @types/node`', '`npm install -D typescript @types/node`'),
      B('اكتب `tsconfig.json`', 'write `tsconfig.json`'),
      B('اكتب `main.ts`', 'write `main.ts`'),
      B('`npx tsc` ثم `node main.ts`', '`npx tsc`, and then `node main.ts`')
    ], B('المشروع أولاً، ثم الأداة، ثم كيف تفحص. والفحص قبل التشغيل.', 'The project first, then the tool, then how it checks. And the check comes before the run.'))
  ]
};
