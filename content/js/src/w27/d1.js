// JavaScript week 27, day 1 — the first tests: what a test is for, Vitest on the computer, reading a failure, the matchers, names and tables and edges.
// Checked 2027-01-02: Vitest 5 documentation (guide, expect, test API, CLI) and the npm registry (5.1.2). The examples run on the page's own small copy and gave the same answers in the real Vitest 5.0.3.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أول اختبار', 'Your first test'),
  goal: B('تكتب اختبارات بـ Vitest لدوال نقية، وتقرأ رسالة الفشل قراءة صحيحة، وتختار القيم التي تكشف الأخطاء، وتشغّل كل ذلك في الصفحة وعلى جهازك.',
        'You write tests with Vitest for pure functions, read the message of a failure the right way, choose the values that uncover mistakes, and run it all on the page and on your computer.'),
  learn: [
    L(B('لماذا نكتب اختباراً؟', 'Why write a test?'),
      B('سامي غيّر علامة واحدة في دالة الخصم: ‏`>=` صارت `>`. جرّب عشرين كيساً فوجد الخصم صحيحاً، فنشر. ويوم الجمعة دفع كل من اشترى **عشرة أكياس بالضبط** السعر الكامل، واتصل أحد عشر زبوناً.\n\nلم يخطئ سامي لأنه لا يعرف. أخطأ لأن أحداً لا يجرّب كل شيء بيده بعد كل تغيير.\n\n**الاختبار** كود صغير ينادي دالتك بقيم تعرف جوابها، ويصرخ إن جاء غيره. وأنت كتبت ما يشبهه في الأسبوعين 6 و8: جدول حالات و`assert`. والآن تأخذ أداة صُنعت لهذا، اسمها **Vitest**، وفيها ثلاث كلمات:\n\n- ‏`describe("total", …)`: مجموعة عن شيء واحد.\n- ‏`it("takes ten percent off from ten bags", …)`: اختبار واحد، واسمه جملة.\n- ‏`expect(total(100, 10)).toBe(900)`: ما أتوقعه.\n\nوالملف بجانب الكود: ‏`price.js` واختباره `price.test.js`.\n\n**فائدته الحقيقية ليست اليوم، بل غداً.** اليوم تعرف أن الكود يعمل لأنك كتبته الآن. وبعد ستة أشهر ستحتاج إلى تغييره، ولن تتذكر أن العشرة بالضبط تستحق الخصم. الاختبار يتذكر، ويخبرك في ثانية. فهو إذن بالتغيير دون خوف.\n\nاضغط «شغّل». وبعدها غيّر `>=` إلى `>` في المثال، وشغّل مرة أخرى.',
        'Sami changed one character in the discount function: `>=` became `>`. He tried twenty bags, the discount was right, and he published it. On Friday everybody who bought **exactly ten bags** paid the full price, and eleven customers called.\n\nSami did not go wrong for lack of knowledge. He went wrong because nobody tries everything by hand after each change.\n\nA **test** is a small piece of code that calls your function with values whose answer you know, and that shouts when another answer comes. You wrote something like it in weeks 6 and 8: a table of cases, and `assert`. Now you take a tool that was made for it, called **Vitest**, with three words:\n\n- `describe("total", …)`: a group about one thing.\n- `it("takes ten percent off from ten bags", …)`: one test, and its name is a sentence.\n- `expect(total(100, 10)).toBe(900)`: what I expect.\n\nThe file stands next to the code: `price.js`, and its test `price.test.js`.\n\n**Its real value is not today. It is tomorrow.** Today you know that the code works, since you have just written it. In six months you will need to change it, and you will not remember that exactly ten deserves the discount. The test remembers, and it tells you within a second. So it is your permission to change things without fear.\n\nPress “Run”. Then change the `>=` into `>` in the example, and run it again.'),
      `// price.js
export function total(price, bags) {
  const sum = price * bags;
  return bags >= 10 ? sum * 0.9 : sum;
}

// price.test.js
import { describe, expect, it } from "vitest";
import { total } from "./price.js";

describe("total", () => {
  it("multiplies the price by the bags", () => {
    expect(total(25, 3)).toBe(75);
  });
  it("takes ten percent off from ten bags", () => {
    expect(total(100, 10)).toBe(900);
  });
  it("is zero for no bags", () => {
    expect(total(25, 0)).toBe(0);
  });
});`,
      B('«جرّبته بيدي وهو يعمل» صحيحة لدقيقة واحدة. بعد التغيير التالي لا أحد يعيد التجربة كلها، والخطأ يكتشفه الزبون.', '“I tried it by hand, and it works” is true for one minute. After the next change nobody repeats the whole trial, and it is the customer who finds the mistake.'), { run: 'test' }),
    L(B('Vitest على جهازك', 'Vitest on your computer'),
      B('ثلاث خطوات، مرة واحدة لكل مشروع:\n\n1. ‏`npm install --save-dev vitest`. وهي أداة عمل، لا جزء من البرنامج، فمكانها `devDependencies`.\n2. في `package.json`: ‏`"test": "vitest"`.\n3. ‏`npm test`.\n\n**كيف يجد الاختبارات؟** بالاسم. كل ملف فيه `.test.` أو `.spec.`، مثل `price.test.js`. فملف اسمه `price-tests.js` لن يعمل أبداً، ولن يشتكي أحد.\n\n**طريقتان للتشغيل:**\n\n| الأمر | ماذا يفعل | متى |\n|---|---|---|\n| ‏`npx vitest` | يبقى مفتوحاً، ويعيد الاختبارات التي يمسها ما حفظته | وأنت تكتب |\n| ‏`npx vitest run` | مرة واحدة ثم ينتهي، برمز خروج 1 إن فشل شيء | قبل النشر، وفي الخادم |\n\nو`npx vitest run price` يشغّل الملفات التي في اسمها `price` فقط. و`-t "ten bags"` الاختبارات التي في اسمها هذه الكلمات.\n\n**وفي هذه الصفحة** نسخة صغيرة كتبناها تتصرف مثله فيما نشرحه، وتعرض الأسماء كلها دائماً. أما Vitest على جهازك فيكتفي بسطر واحد لكل ملف ناجح. ومن أراد الأسماء: ‏`--reporter=tree`.\n\n**ودون تثبيت شيء:** في Node أداة مدمجة بالأسماء نفسها تقريباً: ‏`import { describe, it } from "node:test"` والتأكيد بـ`node:assert`، والأمر `node --test`. تكفي لمكتبة صغيرة. ونستعمل Vitest لأن رسائله أوضح، ويفهم TypeScript والصفحات، ويعيد التشغيل عند الحفظ.',
        'Three steps, once per project:\n\n1. `npm install --save-dev vitest`. It is a tool for the work and no part of the program, so it belongs in `devDependencies`.\n2. In `package.json`: `"test": "vitest"`.\n3. `npm test`.\n\n**How does it find the tests?** By name. Every file with `.test.` or `.spec.` in it, like `price.test.js`. So a file called `price-tests.js` will never run, and nobody will complain.\n\n**Two ways to run it:**\n\n| Command | What it does | When |\n|---|---|---|\n| `npx vitest` | stays open, and runs again the tests that your last save touches | while you write |\n| `npx vitest run` | once, and then it ends, with exit code 1 when something failed | before publishing, and on the server |\n\nAnd `npx vitest run price` runs only the files with `price` in their name. `-t "ten bags"` runs the tests with these words in their name.\n\n**On this page** there is a small copy that we wrote. It behaves like the real one in all that we explain, and it always shows every name. Vitest on your computer makes do with one line for each file that passes. If you want the names: `--reporter=tree`.\n\n**And without installing anything:** Node.js has a built-in tool with nearly the same words: `import { describe, it } from "node:test"`, with `node:assert` for the claims, and the command `node --test`. It is enough for a small library. We use Vitest because its messages are clearer, it understands TypeScript and web pages, and it runs again when you save.'),
      `> npm install --save-dev vitest
> npx vitest run

 ❯ price.test.js (3 tests | 1 failed) 8ms
   ❯ total (3)
     ✓ multiplies the price by the bags 2ms
     × takes ten percent off from ten bags 5ms
     ✓ is zero for no bags 0ms

 FAIL  price.test.js > total > takes ten percent off from ten bags
AssertionError: expected 1000 to be 900 // Object.is equality

- Expected
+ Received

- 900
+ 1000

 ❯ price.test.js:9:28
      8|   it("takes ten percent off from ten bags", () => {
      9|     expect(total(100, 10)).toBe(900);
       |                            ^

 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)

> echo $?
1`,
      B('سُمّي ملف `order.tests.js`، بحرف زائد. بقي أربعين اختباراً لا يعمل منها شيء شهرين، والتقرير أخضر. انظر دائماً إلى **عدد** الاختبارات، لا إلى اللون وحده.', 'A file was called `order.tests.js`, with one letter too many. For two months its forty tests did not run at all, and the report was green. Always look at the **number** of tests, not at the colour alone.'), { show: 1, lang: 'text' }),
    L(B('اقرأ الفشل', 'Read a failure'),
      B('الاختبار الأحمر ليس توبيخاً. هو جملة فيها كل ما تحتاج إليه. اقرأها بهذا الترتيب:\n\n1. **الاسم:** ‏`price.test.js > total > takes ten percent off…`. ما الذي انكسر؟ لهذا نكتب الاسم جملة.\n2. **الرسالة:** ‏`expected 900 to be 990`. الأول ما **جاء** من كودك، والثاني ما **كتبته** أنت.\n3. **المقارنة:** السطر الذي يبدأ بـ`-` هو المتوقع، وبـ`+` هو ما جاء. وفي كائن كبير ترى السطر المختلف وحده.\n\n**ثم اسأل: من المخطئ؟** لا تفترض أنه الكود.\n\nهذا حدث فعلاً ونحن نكتب هذا الدرس: كتبنا أن عشرة أكياس بمئة تساوي 990 بعد خصم عشرة بالمئة. وقال الاختبار 900. والكود كان على حق: عشرة بالمئة من 1000 هي 100، لا 10. فالاختبار أيضاً كود، ويخطئ.\n\n- **إن كان الكود مخطئاً** فأصلحه، ولا تلمس الاختبار.\n- **إن كان الاختبار مخطئاً** فأصلح الرقم، لكن بعد أن تحسبه بيدك.\n- **ولا تنسخ أبداً** ما جاء من الكود إلى مكان المتوقع كي يخضرّ. عندها يقول الاختبار: «الكود يفعل ما يفعله».\n\nولا يتوقف Vitest عند أول فشل: كل اختبار يعمل وحده. لكن داخل الاختبار الواحد، أول `expect` يفشل ينهيه، وما بعده لا يُنظر فيه.',
        'A red test is no scolding. It is a sentence with all you need in it. Read it in this order:\n\n1. **The name:** `price.test.js > total > takes ten percent off…`. What broke? That is why the name is a sentence.\n2. **The message:** `expected 900 to be 990`. The first is what **came** from your code, and the second is what **you wrote**.\n3. **The comparison:** the line that begins with `-` is what was expected, and the one with `+` is what came. With a large object you see just the line that differs.\n\n**Then ask: who is wrong?** Do not assume that it is the code.\n\nThis really happened while we were writing this lesson: we wrote that ten bags at a hundred come to 990 after ten percent off. The test said 900. And the code was right: ten percent of 1000 is 100, not 10. A test is code too, and it can be wrong.\n\n- **If the code is wrong**, repair it, and do not touch the test.\n- **If the test is wrong**, repair the number, but only after working it out by hand.\n- **And never copy** what came from the code into the place of what was expected, to make it green. Then the test says: “the code does what it does”.\n\nVitest does not stop at the first failure: each test runs on its own. But inside one test, the first `expect` that fails ends it, and nobody looks at what comes after.'),
      `// price.js
export function total(price, bags) {
  const sum = price * bags;
  return bags >= 10 ? sum * 0.9 : sum;
}
export function line(name, price, bags) {
  return { name, bags, sum: total(price, bags), vat: 15 };
}

// price.test.js
import { expect, it } from "vitest";
import { line, total } from "./price.js";

it("takes ten percent off from ten bags", () => {
  expect(total(100, 10)).toBe(990);                 // our own mistake
});
it("makes a line for the receipt", () => {
  expect(line("Decaf", 28, 2)).toEqual({ name: "Decaf", bags: 2, sum: 65, vat: 15 });
});
it("still runs, though the others failed", () => {
  expect(total(25, 1)).toBe(25);
});`,
      B('نسخ أحدهم الرقم الذي جاء من الكود إلى أربعة عشر اختباراً كي تخضرّ قبل الاجتماع. وكان الكود يحسب الضريبة مرتين، فصارت الاختبارات تحرس الخطأ وتمنع إصلاحه.', 'Somebody copied the number that came from the code into fourteen tests, to have them green before a meeting. The code was adding the tax twice. So now the tests guarded the mistake, and stood in the way of repairing it.'), { run: 'test', err: 1 }),
    L(B('أي سؤال تسأل؟', 'Which question do you ask?'),
      B('ما بعد `expect(…)` اسمه **matcher**، أي «مُطابِق». وهي كثيرة، وهذه تكفيك شهوراً:\n\n| تريد أن تقول | اكتب |\n|---|---|\n| هو هذا الرقم، أو النص، أو `true` | ‏`toBe(900)` |\n| كائن أو قائمة **بالمحتوى نفسه** | ‏`toEqual({ id: 1 })` |\n| فيه هذه الحقول على الأقل | ‏`toMatchObject({ id: 1 })` |\n| كسر عشري قريب من هذا | ‏`toBeCloseTo(0.3)` |\n| القائمة فيها هذا، أو النص فيه هذه الكلمة | ‏`toContain("Decaf")` |\n| عددها ثلاثة | ‏`toHaveLength(3)` |\n| غير موجود | ‏`toBeUndefined()`، ‏`toBeNull()` |\n| ترمي خطأ | ‏`toThrow("no bags")` |\n| عكس أي منها | ‏`.not` قبلها |\n\n**ثلاث ملاحظات تمنع أكثر الحيرة:**\n\n- ‏`toBe` مثل `===`، فكائنان بالمحتوى نفسه ليسا «هو». تعلمت هذا في الأسبوع 5. وعندما تخطئ يقترح عليك Vitest البديل.\n- ‏`toEqual` لا تنظر إلى حقل قيمته `undefined`. و`toStrictEqual` تنظر.\n- ‏`toThrow` تحتاج إلى **دالة** لا إلى نتيجة: ‏`expect(() => parse("x")).toThrow()`. لو كتبت `expect(parse("x"))` لرمت الدالة الخطأ قبل أن تصل `expect` إلى شيء.\n\nواختر المطابق الذي يقول قصدك. ‏`expect(list.length === 3).toBe(true)` يعمل، وعند الفشل يقول: ‏`expected false to be true`. و`toHaveLength(3)` يقول كم كان العدد.',
        'What comes after `expect(…)` is called a **matcher**. There are many, and these will last you for months:\n\n| You want to say | Write |\n|---|---|\n| it is this number, or text, or `true` | `toBe(900)` |\n| an object or a list **with the same content** | `toEqual({ id: 1 })` |\n| it has at least these fields | `toMatchObject({ id: 1 })` |\n| a decimal number close to this | `toBeCloseTo(0.3)` |\n| the list has this in it, or the text has this word | `toContain("Decaf")` |\n| there are three of them | `toHaveLength(3)` |\n| it is not there | `toBeUndefined()`, `toBeNull()` |\n| it throws an error | `toThrow("no bags")` |\n| the opposite of any of these | `.not` in front |\n\n**Three notes that prevent most of the confusion:**\n\n- `toBe` is like `===`, so two objects with the same content are not “it”. You learned this in week 5. When you get it wrong, Vitest suggests the other one.\n- `toEqual` does not look at a field whose value is `undefined`. `toStrictEqual` does.\n- `toThrow` needs a **function**, not a result: `expect(() => parse("x")).toThrow()`. Had you written `expect(parse("x"))`, the function would have thrown before `expect` got anything.\n\nAnd choose the matcher that says what you mean. `expect(list.length === 3).toBe(true)` works, and when it fails it says: `expected false to be true`. `toHaveLength(3)` says how many there were.'),
      `// order.js
export const order = { id: "MK-1042", lines: [{ name: "Decaf", bags: 2 }], note: undefined };
export function parseBags(text) {
  const bags = Number(text);
  if (!Number.isInteger(bags) || bags < 1) throw new RangeError("not a number of bags: " + text);
  return bags;
}

// order.test.js
import { expect, it } from "vitest";
import { order, parseBags } from "./order.js";

it("has the same content", () => {
  expect(order).toEqual({ id: "MK-1042", lines: [{ name: "Decaf", bags: 2 }] });
  expect(order).toMatchObject({ id: "MK-1042" });
  expect(order.lines).toHaveLength(1);
});
it("adds decimals", () => {
  expect(0.1 + 0.2).toBeCloseTo(0.3);
});
it("refuses a word", () => {
  expect(() => parseBags("two")).toThrow("not a number of bags");
  expect(() => parseBags("2")).not.toThrow();
});
it("is not the same object", () => {
  expect(order.lines[0]).toBe({ name: "Decaf", bags: 2 });
});`,
      B('‏`expect(total)` وحدها، دون مطابق بعدها، لا تفحص شيئاً، والاختبار أخضر. كتبها أحدهم في آخر اختبار الدفع، وظل مطمئناً.', 'An `expect(total)` alone, with no matcher after it, checks nothing, and the test is green. Somebody wrote it at the end of the payment test, and felt safe.'), { run: 'test', err: 1 }),
    L(B('اسم، وثلاث خطوات، وجدول حواف', 'A name, three steps, and a table of edges'),
      B('**الاسم جملة عن السلوك.** ‏`it("works")` و`it("test 3")` لا يقولان شيئاً حين يحمرّ أحدهما. اكتب ما يحدث ومتى: «يرفض طلباً دون أكياس».\n\n**الجسم ثلاث خطوات**، اسمها arrange و act و assert:\n\n1. **جهّز** ما تحتاج إليه.\n2. **نفّذ** شيئاً واحداً.\n3. **تأكد** من النتيجة.\n\nفإن وجدت «نفّذ» مرتين، فهما على الأرجح اختباران.\n\n**وأي قيم تختار؟** ليس عشرين قيمة عشوائية من الوسط، فكلها تقول الشيء نفسه. الأخطاء تسكن **الحواف**:\n\n- **الحد نفسه وجاراه:** الخصم من عشرة، فجرّب 9 و10 و11.\n- **لا شيء:** صفر، ونص فارغ، وقائمة فارغة.\n- **واحد**، فكثير من الأخطاء بين الواحد والكثير.\n- **الخاطئ:** سالب، وكلمة مكان رقم.\n\nوإن تكرر الجسم وتغيرت القيم، فاكتب **جدولاً** بـ`it.each`. كل سطر يصير اختباراً باسمه: ‏`%i` رقم، و`%s` نص، و`$bags` حقل من كائن.\n\nوانظر إلى السطرين 9 و10 في المثال: تسعة أكياس **بالسعر نفسه** كعشرة. الكود يفعل ما طُلب، لكن الجدول كشف سؤالاً لهدى: هل نخبر من يشتري تسعة أن العاشر مجاناً؟ كتابة الحواف تكشف مثل هذا قبل الزبائن.',
        '**The name is a sentence about behaviour.** `it("works")` and `it("test 3")` say nothing on the day when one of them is red. Write what happens, and when: “refuses an order without bags”.\n\n**The body is three steps**, called arrange, act and assert:\n\n1. **Arrange** what you need.\n2. **Act**: do one thing.\n3. **Assert**: check the result.\n\nIf you find two “acts”, they are probably two tests.\n\n**And which values do you choose?** Not twenty random ones from the middle, since they all say the same. Mistakes live at the **edges**:\n\n- **The border itself and its neighbours:** the discount begins at ten, so try 9, 10 and 11.\n- **Nothing:** zero, an empty text, an empty list.\n- **One**, since many mistakes live between one and many.\n- **The wrong thing:** a negative number, a word in place of a number.\n\nIf the body repeats and only the values change, write a **table** with `it.each`. Each row becomes a test with a name of its own: `%i` is a number, `%s` a text, and `$bags` a field of an object.\n\nAnd look at the rows for 9 and 10 in the example: nine bags cost **the same** as ten. The code does what was asked, but the table uncovered a question for Huda: do we tell someone who buys nine that the tenth is free? Writing down the edges uncovers such things before the customers do.'),
      `// price.js
export function total(price, bags) {
  if (!Number.isInteger(bags) || bags < 0) throw new RangeError("bags: " + bags);
  const sum = price * bags;
  return bags >= 10 ? sum * 0.9 : sum;
}

// price.test.js
import { describe, expect, it } from "vitest";
import { total } from "./price.js";

describe("total of bags at 100 riyals", () => {
  it.each([
    [0, 0],
    [1, 100],
    [9, 900],
    [10, 900],
    [11, 990],
  ])("%i bags cost %i", (bags, want) => {
    expect(total(100, bags)).toBe(want);
  });

  it.each([-1, 2.5, "3"])("refuses %s bags", (bags) => {
    expect(() => total(100, bags)).toThrow(RangeError);
  });
});

it("gives the customer one line to read", () => {
  const cart = [{ name: "Decaf", bags: 2 }, { name: "House blend", bags: 1 }];          // arrange
  const text = cart.map((line) => \`\${line.bags} × \${line.name}\`).join(", ");            // act
  expect(text).toBe("2 × Decaf, 1 × House blend");                                      // assert
});`,
      B('ثلاثون اختباراً للخصم: 20 و30 و40 كيساً وهكذا. ولا واحد للعشرة. والخطأ الذي كلّف يوم الجمعة كان عند العشرة.', 'Thirty tests for the discount: 20 bags, 30 bags, 40 bags, and so on. Not one for ten. And the mistake that cost a Friday was at ten.'), { run: 'test' })
  ],
  practice: [
    P('شغّل المثال الأول. ثم غيّر `>=` إلى `>` واقرأ التقرير. أي اختبار لاحظ، وماذا قال؟', 'Run the first example. Then change the `>=` into `>`, and read the report. Which test noticed, and what did it say?', 'اختبار العشرة أكياس وحده: ‏expected 1000 to be 900.', 'The test about ten bags alone: expected 1000 to be 900.'),
    P('على جهازك: أنشئ مجلداً، ثم `npm init -y` و`npm install --save-dev vitest`. انسخ الملفين من المثال الأول، واجعل `"type": "module"` في `package.json`، ثم شغّل `npx vitest run`.', 'On your computer: make a folder, then `npm init -y` and `npm install --save-dev vitest`. Copy the two files of the first example, put `"type": "module"` into `package.json`, and run `npx vitest run`.', 'سطر فيه price.test.js (3 tests)، ثم Tests 3 passed (3).', 'A line with price.test.js (3 tests), and then Tests 3 passed (3).'),
    P('شغّل `npx vitest` دون `run` واتركه. افتح `price.js` وأفسد الخصم واحفظ، ثم أصلحه واحفظ. واخرج بـ`q`.', 'Run `npx vitest` without `run`, and leave it open. Open `price.js`, spoil the discount and save, then repair it and save. Leave with `q`.', 'يعيد الاختبارات وحده بعد كل حفظ: أحمر ثم أخضر، دون أن تكتب أمراً.', 'It repeats the tests by itself after every save: red and then green, with no command from you.'),
    P('غيّر اسم الملف إلى `price-tests.js` وشغّل `npx vitest run`. ثم أعده.', 'Rename the file to `price-tests.js` and run `npx vitest run`. Then rename it back.', '‏No test files found: لم يجد شيئاً، لأن الاسم ليس فيه ‎.test.‎', 'No test files found: it found nothing, since the name has no .test. in it.'),
    P('في المثال الثالث أصلح الاختبارين الأحمرين. احسب الرقمين بيدك أولاً، واكتب الحساب في تعليق.', 'In the third example repair the two red tests. Work out both numbers by hand first, and write the sum in a comment.', '‏1000 ناقص 100 يساوي 900، و28 ضرب 2 يساوي 56. ثم Tests 3 passed (3).', '1000 minus 100 is 900, and 28 times 2 is 56. Then Tests 3 passed (3).'),
    P('خذ دالة كتبتها في الأسابيع الأولى، مثل دالة السعر أو التاريخ. اكتب لها جدول `it.each` فيه خمس حواف على الأقل، قبل أن تفتح كودها.', 'Take a function that you wrote in the first weeks, such as one for prices or dates. Write an `it.each` table with at least five edges for it, before you open its code.', 'خمسة أسطر خضراء. أو سطر أحمر: حافة نسيتها يومها، وهذا أفضل ما يعطيك إياه اختبار.', 'Five green lines. Or a red one: an edge that you forgot at the time, which is the best thing a test can give you.')
  ],
  drills: [
    V(B('التوصيل مجاني **من** 200 ريال، وقبلها 20 ريالاً. اكتب اختبارات تمر على الكود الصحيح، وتلاحظ كل نسخة فيها خطأ. سنجرّبها على أربع نسخ.', 'Delivery is free **from** 200 riyals, and costs 20 riyals below that. Write tests that pass on the right code, and that notice every version with a mistake in it. We will try them on four versions.'),
      `// delivery.js
export function delivery(total) {
  return total >= 200 ? 0 : 20;
}`, 'delivery.test.js',
      `import { expect, it } from "vitest";
import { delivery } from "./delivery.js";

it("is free for a large order", () => {
  expect(delivery(500)).toBe(0);
});`,
      [[B('عند 200 بالضبط يدفع الزبون 20', 'at exactly 200 the customer pays 20'), `>= 200`, `> 200`],
       [B('التوصيل 25 بدل 20', 'delivery costs 25, not 20'), `: 20`, `: 25`],
       [B('الطلب الصغير مجاني أيضاً', 'a small order is free as well'), `? 0 : 20`, `? 0 : 0`],
       [B('مجاني من 150', 'free from 150 on'), `>= 200`, `>= 150`]],
      [B('جرّب الحد وجاره: 200 و199.', 'Try the border and its neighbour: 200 and 199.'), B('اختبار 199 يكشف من جعل الحد 150، ومن غيّر الأجرة.', 'A test with 199 uncovers whoever moved the border to 150, and whoever changed the fee.')],
      `import { expect, it } from "vitest";
import { delivery } from "./delivery.js";

it("is free from exactly 200 riyals", () => {
  expect(delivery(200)).toBe(0);
});
it("costs 20 riyals just below it", () => {
  expect(delivery(199)).toBe(20);
});`),
    V(B('بالعكس الآن: الاختبارات جاهزة، واكتب أنت الكود. اقرأها أولاً، فهي الوصف الكامل للمطلوب.', 'Now the other way round: the tests are ready, and you write the code. Read them first, since they are the whole description of what is asked.'),
      `// bags.test.js
import { expect, it } from "vitest";
import { bagsText } from "./bags.js";

it.each([
  [1, "1 bag"],
  [2, "2 bags"],
  [12, "12 bags"],
])("says %i as text", (bags, want) => {
  expect(bagsText(bags)).toBe(want);
});
it("says it in words when there is nothing", () => {
  expect(bagsText(0)).toBe("no bags");
});
it("refuses a negative number", () => {
  expect(() => bagsText(-1)).toThrow(RangeError);
});`, 'bags.js',
      `export function bagsText(bags) {
  return bags + " bags";
}`,
      null,
      [B('ثلاث حالات خاصة قبل الحالة العامة: أقل من صفر، وصفر، وواحد.', 'Three special cases before the general one: below zero, zero, and one.'), B('`throw new RangeError("…")`، والنص حر لأن الاختبار ينظر إلى النوع فقط.', '`throw new RangeError("…")`. The text is up to you, since the test looks only at the kind of error.')],
      `export function bagsText(bags) {
  if (bags < 0) throw new RangeError("bags cannot be negative: " + bags);
  if (bags === 0) return "no bags";
  return bags === 1 ? "1 bag" : bags + " bags";
}`),
    V(B('`line` تعيد كائناً لسطر الفاتورة. اكتب اختباراً يفحص الكائن **كله**، فيلاحظ حقلاً ناقصاً ومجموعاً خاطئاً واسماً مغيّراً.', '`line` returns an object for a line of the receipt. Write a test that checks the **whole** object, so that it notices a missing field, a wrong sum and a changed name.'),
      `// line.js
export function line(name, price, bags) {
  return { name, bags, sum: price * bags };
}`, 'line.test.js',
      `import { expect, it } from "vitest";
import { line } from "./line.js";

it("makes a line for the receipt", () => {
  expect(line("Decaf", 28, 2)).toBe({ name: "Decaf", bags: 2, sum: 56 });
});`,
      [[B('عدد الأكياس غير موجود', 'the number of bags is missing'), `name, bags, sum`, `name, sum`],
       [B('المجموع جمع بدل ضرب', 'the sum adds in place of multiplying'), `price * bags`, `price + bags`],
       [B('الاسم بأحرف كبيرة', 'the name in capital letters'), `{ name, `, `{ name: name.toUpperCase(), `]],
      [B('اقرأ الرسالة: يقترح Vitest مطابقاً آخر.', 'Read the message: Vitest suggests another matcher.'), B('‏`toEqual` تقارن المحتوى كله.', '`toEqual` compares all of the content.')],
      `import { expect, it } from "vitest";
import { line } from "./line.js";

it("makes a line for the receipt", () => {
  expect(line("Decaf", 28, 2)).toEqual({ name: "Decaf", bags: 2, sum: 56 });
});`),
    V(B('`parseBags` تحوّل ما كتبه الزبون إلى عدد من 1 إلى 50، وترفض غيره بخطأ. اكتب اختبارات للمقبول وللمرفوض. ست نسخ تنتظرك.', '`parseBags` turns what the customer typed into a number from 1 to 50, and refuses anything else with an error. Write tests for what is accepted and for what is refused. Six versions are waiting for you.'),
      `// parse.js
export function parseBags(text) {
  const bags = Number(text.trim());
  if (text.trim() === "" || !Number.isInteger(bags)) throw new TypeError("not a number: " + text);
  if (bags < 1 || bags > 50) throw new RangeError("from 1 to 50, please");
  return bags;
}`, 'parse.test.js',
      `import { expect, it } from "vitest";
import { parseBags } from "./parse.js";

it("reads a number", () => {
  expect(parseBags("3")).toBe(3);
});
it("refuses a word", () => {
  expect(parseBags("two")).toThrow();
});`,
      [[B('يقبل الصفر', 'zero is accepted'), `bags < 1`, `bags < 0`],
       [B('يقبل 51', '51 is accepted'), `bags > 50`, `bags > 51`],
       [B('يرفض 50', '50 is refused'), `bags > 50`, `bags >= 50`],
       [B('يقبل نصف كيس', 'half a bag is accepted'), `!Number.isInteger(bags)`, `Number.isNaN(bags)`],
       [B('يعيد نصاً بدل عدد', 'it returns a text, not a number'), `return bags;`, `return text.trim();`],
       [B('يرفض 1', '1 is refused'), `bags < 1`, `bags < 2`]],
      [B('‏`toThrow` تحتاج إلى دالة: ‏`expect(() => parseBags("two")).toThrow()`.', '`toThrow` needs a function: `expect(() => parseBags("two")).toThrow()`.'), B('جدولان: المقبول 1 و50، والمرفوض 0 و51 و2.5 وكلمة.', 'Two tables: accepted are 1 and 50, and refused are 0, 51, 2.5 and a word.'), B('القيم نصوص: ‏`"50"`، والمتوقع عدد: ‏`50`.', 'The values are texts: `"50"`. What you expect is a number: `50`.')],
      `import { expect, it } from "vitest";
import { parseBags } from "./parse.js";

it.each([["1", 1], ["50", 50], [" 3 ", 3]])("reads %s", (text, want) => {
  expect(parseBags(text)).toBe(want);
});
it.each(["0", "51", "2.5", "two", ""])("refuses '%s'", (text) => {
  expect(() => parseBags(text)).toThrow();
});`),
    V(B('حجم الكيس من وزنه: أقل من 250 غراماً `small`، ومن 250 إلى أقل من 1000 `medium`، ومن 1000 فأكثر `large`. اكتب جدولاً واحداً بـ`it.each` يلاحظ كل النسخ الخاطئة.', 'The size of a bag from its weight: below 250 grams is `small`, from 250 to below 1000 is `medium`, and from 1000 on is `large`. Write one `it.each` table that notices all of the wrong versions.'),
      `// size.js
export function size(grams) {
  if (grams < 250) return "small";
  if (grams < 1000) return "medium";
  return "large";
}`, 'size.test.js',
      `import { expect, it } from "vitest";
import { size } from "./size.js";

it.each([
  [100, "small"],
  [500, "medium"],
  [5000, "large"],
])("%i grams are %s", (grams, want) => {
  expect(size(grams)).toBe(want);
});`,
      [[B('‏250 بالضبط صارت small', 'exactly 250 became small'), `grams < 250`, `grams <= 250`],
       [B('‏1000 بالضبط صارت medium', 'exactly 1000 became medium'), `grams < 1000`, `grams <= 1000`],
       [B('الحد الأول 200', 'the first border is 200'), `grams < 250`, `grams < 200`],
       [B('الحد الثاني 900', 'the second border is 900'), `grams < 1000`, `grams < 900`]],
      [B('كل حد يحتاج إلى سطرين: هو، والرقم الذي قبله.', 'Each border needs two rows: the border itself, and the number before it.'), B('‏249 و250 و999 و1000.', '249, 250, 999 and 1000.')],
      `import { expect, it } from "vitest";
import { size } from "./size.js";

it.each([
  [249, "small"],
  [250, "medium"],
  [999, "medium"],
  [1000, "large"],
])("%i grams are %s", (grams, want) => {
  expect(size(grams)).toBe(want);
});`)
  ],
  code: [
    C(B('هيكل ملف اختبار تبدأ منه دائماً', 'The skeleton of a test file to begin with, always'), `// slug.js
export function slug(text) {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// slug.test.js
import { describe, expect, it } from "vitest";
import { slug } from "./slug.js";

describe("slug", () => {
  it.each([
    ["House blend", "house-blend"],        // the usual
    ["  Decaf  ", "decaf"],                // spaces at the ends
    ["Brava 2.0!", "brava-2-0"],           // signs
    ["", ""],                              // nothing
  ])("turns '%s' into '%s'", (text, want) => {
    expect(slug(text)).toBe(want);
  });

  it("gives the same again for what is already a slug", () => {
    expect(slug(slug("House blend"))).toBe("house-blend");
  });
});`, { run: 'test' })
  ],
  words: [
    W('unit test', 'اختبار لقطعة صغيرة واحدة، كدالة، وحدها', 'a test of one small piece, such as a function, on its own', 'expect(total(25, 3)).toBe(75);'),
    W('test suite', 'كل الاختبارات التي تعمل معاً في مشروع', 'all of the tests that run together in a project', 'npx vitest run'),
    W('Vitest', 'أداة تجد ملفات الاختبار وتشغّلها وتكتب التقرير', 'the tool that finds the test files, runs them and writes the report', 'npm install --save-dev vitest'),
    W('matcher', 'ما بعد expect: يقول كيف نقارن', 'what comes after expect: it says how to compare', '.toBe(900)  .toEqual({ id: 1 })'),
    W('watch mode', 'التشغيل الذي يبقى مفتوحاً ويعيد الاختبارات عند الحفظ', 'running that stays open, and repeats the tests when you save', 'npx vitest'),
    W('arrange act assert', 'ثلاث خطوات الاختبار: جهّز، نفّذ، تأكد', 'the three steps of a test: prepare, do, check', 'const cart = […]; const text = show(cart); expect(text).toBe(…);')
  ],
  read: [
    R('Vitest: getting started', 'https://vitest.dev/guide/', 'التثبيت وأول اختبار من المصدر', 'Installing it and the first test, from the source'),
    R('Vitest: expect', 'https://vitest.dev/api/expect.html', 'كل المطابقات، ومثال لكل واحد. للبحث لا للحفظ', 'All the matchers, with an example for each. For looking things up, not for learning by heart')
  ],
  challenge: B('خذ `slug` من الكود الجاهز، وجرّب عليها نصاً عربياً: ‏`slug("بن عدني")`. ماذا تعيد؟ اكتب أولاً اختباراً بما **تريده** أنت أن يحدث، وانظر إليه أحمر، ثم غيّر الدالة حتى يخضرّ وتبقى الاختبارات الأخرى خضراء.',
        'Take `slug` from the ready code, and try an Arabic text on it, such as the word for coffee. What does it return? First write a test for what **you want** to happen, see it red, and then change the function until it is green and the other tests stay green.'),
  quiz: [
    Q(B('ما أكبر فائدة للاختبارات؟', 'What is the greatest use of tests?'), [
      B('تغيّر الكود بعد شهور وتعرف فوراً ما انكسر', 'You change the code months later, and know at once what broke'),
      B('تثبت للزبون أن البرنامج خالٍ تماماً من الأخطاء', 'They prove to the customer that the program has no mistakes at all'),
      B('تجعل البرنامج أسرع حين يعمل على الخادم', 'They make the program faster when it runs on the server'),
      B('تغني عن قراءة الكود وعن مراجعة الزملاء له', 'They replace reading the code, and the review by colleagues')
    ], B('الاختبارات لا تثبت الخلو من الأخطاء، لكنها تتذكر ما نسيته أنت، وتخبرك في ثانية حين يغيّره أحد.', 'Tests do not prove that there are no mistakes, but they remember what you have forgotten, and tell you within a second when somebody changes it.')),
    Q(B('ملف الاختبارات اسمه `price-tests.js`. ماذا يفعل `npx vitest run`؟', 'The file with the tests is called `price-tests.js`. What does `npx vitest run` do?'), [
      B('لا يشغّله، لأن اسمه ليس فيه `.test.`', 'It does not run it, as the name has no `.test.` in it'),
      B('يشغّله، لأن فيه كلمة `tests` على كل حال', 'It runs it, as the word `tests` is in there anyway'),
      B('يسألك هل تريد أن تضيفه إلى القائمة', 'It asks whether you want to add it to the list'),
      B('يشغّله ويحذّرك من أن الاسم غير معتاد', 'It runs it, and warns that the name is unusual')
    ], B('يبحث Vitest عن الأسماء التي فيها ‎.test.‎ أو ‎.spec.‎ فقط. والملف الذي لا يُشغّل لا يشتكي، فراقب عدد الاختبارات.', 'Vitest looks only for names with .test. or .spec. in them. A file that never runs does not complain, so keep an eye on the number of tests.')),
    Q(B('الرسالة: ‏`expected 900 to be 990`. ماذا تفعل أولاً؟', 'The message is `expected 900 to be 990`. What do you do first?'), [
      B('أحسب الجواب بيدي لأعرف أيهما المخطئ', 'Work the answer out by hand, to learn which one is wrong'),
      B('أغيّر 990 إلى 900 في الاختبار ليخضرّ', 'Change the 990 into 900 in the test, to make it green'),
      B('أغيّر الكود حتى يعيد 990 كما في الاختبار', 'Change the code until it returns 990, as the test says'),
      B('أحذف الاختبار وأكتب غيره من جديد', 'Delete the test, and write a new one from nothing')
    ], B('قد يخطئ الكود وقد يخطئ الاختبار. من ينسخ ما جاء من الكود يجعل الاختبار يحرس الخطأ بدل أن يكشفه.', 'The code may be wrong, and the test may be wrong. Whoever copies what came from the code makes the test guard the mistake, in place of uncovering it.')),
    Q(B('الخصم يبدأ من 10 أكياس. أي ثلاثة أعداد تكشف أكثر؟', 'The discount begins at 10 bags. Which three numbers uncover the most?'), [
      B('9 و10 و11', '9, 10 and 11'),
      B('20 و30 و40', '20, 30 and 40'),
      B('10 و100 و1000', '10, 100 and 1000'),
      B('1 و2 و3', '1, 2 and 3')
    ], B('الأخطاء عند الحد: أكبر أم أكبر أو يساوي؟ والأعداد البعيدة كلها تقول الشيء نفسه، فتكفي واحدة منها.', 'Mistakes live at the border: is it greater, or greater or equal? The numbers far away all say the same, so one of them is enough.')),
    Q(B('تريد أن تتأكد أن `parse("x")` ترمي خطأ. ما الصحيح؟', 'You want to be sure that `parse("x")` throws an error. Which one is right?'), [
      '`expect(() => parse("x")).toThrow()`',
      '`expect(parse("x")).toThrow()`',
      '`expect(parse("x")).toBe(Error)`',
      '`expect(parse).toThrow("x")`'
    ], B('تحتاج toThrow إلى دالة تناديها بنفسها وتمسك خطأها. أما النداء المباشر فيرمي قبل أن تبدأ expect.', 'toThrow needs a function, which it calls itself, and whose error it catches. A direct call throws before expect has begun.')),
    T(B('ماذا يقول سطر الفشل؟ اكتب ما بعد `AssertionError:` حتى `//`.\n\n```js\nimport { expect, it } from "vitest";\n\nit("adds the delivery", () => {\n  expect(72 + 20).toBe(90);\n});\n```', 'What does the line about the failure say? Write what stands after `AssertionError:` up to the `//`.\n\n```js\nimport { expect, it } from "vitest";\n\nit("adds the delivery", () => {\n  expect(72 + 20).toBe(90);\n});\n```'), ['expected 92 to be 90'], B('الأول ما جاء من الكود، والثاني ما كتبته أنت في المطابق.', 'The first is what came from the code, and the second is what you wrote in the matcher.'), {}),
    T(B('اكتب المطابق الذي يقارن محتوى كائنين، مع النقطة قبله ودون أقواس.', 'Write the matcher that compares the content of two objects, with the dot in front and without brackets.'), ['.toEqual', 'toEqual', '.toStrictEqual', 'toStrictEqual'], B('أما toBe فتسأل: هل هو الكائن نفسه؟ وكائنان كُتبا في مكانين ليسا الكائن نفسه أبداً.', 'toBe asks: is it the very same object? Two objects that were written in two places are never the same one.'), {}),
    T(B('ما الأمر الذي يشغّل الاختبارات مرة واحدة ثم ينتهي؟', 'Which command runs the tests once, and then ends?'), ['npx vitest run', 'vitest run', 'npx vitest --run'], B('دون run يبقى مفتوحاً ينتظر الحفظ. وفي الخادم نريد أن ينتهي برمز خروج يقول نجح أم فشل.', 'Without the run it stays open and waits for you to save. On a server we want it to end, with an exit code that says whether it passed.'), {}),
    O(B('رتّب عمل الاختبار الواحد.', 'Put the work of one test in order.'), [
      B('جهّز السلة والأسعار', 'Prepare the cart and the prices'),
      B('نادِ الدالة مرة واحدة', 'Call the function once'),
      B('قارن ما جاء بما توقعته', 'Compare what came with what you expected'),
      B('اقرأ الرسالة إن كان أحمر، واسأل من المخطئ', 'Read the message if it is red, and ask who is wrong')
    ], B('جهّز، نفّذ، تأكد. وإن وجدت «نفّذ» مرتين في اختبار واحد فاجعله اختبارين.', 'Arrange, act, assert. If you find two acts in one test, make it two tests.'))
  ]
};
