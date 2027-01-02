// JavaScript week 27, day 5 — the pieces together: a seam between two sound pieces, a real server on a free port with a folder of its own, a page as the reader reads it, what coverage says and does not say, the checks on every push.
// Checked 2027-01-02: Vitest 5 documentation (guide, CLI, coverage) and the npm registry. The server test ran with the real Vitest 5.0.3; the coverage table is the output of `node --test --experimental-test-coverage` (Node 24.22);
// @vitest/coverage-v8 and Testing Library are not on this PC: what is said about them follows their documentation.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('القطع معاً', 'The pieces together'),
  goal: B('تختبر الوصلات بين القطع، وخادماً كاملاً على منفذ حر، وصفحة كما يقرؤها الزبون، وتقرأ جدول التغطية بعين ناقدة، وتجعل كل ذلك يعمل وحده عند كل رفع.',
        'You test the seams between the pieces, a whole server on a free port, and a page as the customer reads it. You read the table of coverage with a critical eye, and make all of this run by itself on every push.'),
  learn: [
    L(B('قطعتان سليمتان، وبينهما خطأ', 'Two sound pieces, and a mistake between them'),
      B('كتب عمر دالة المجموع، واختباراتها خضراء. وكتبت سارة دالة الدفع، واختباراتها خضراء. وفي أول طلب حقيقي دفع الزبون **92 هللة** بدل 92 ريالاً.\n\nالمجموع يعيد **ريالات**. وشركة الدفع تأخذ **هللات**، كما في أغلب هذه الخدمات. كل دالة على حق وحدها، والخطأ في **الوصلة** بينهما. لا يراه أي اختبار وحدة أبداً، لأن كل واحد ينظر إلى قطعة.\n\nفنحتاج إلى أنواع، لكل منها نظر مختلف:\n\n| النوع | ماذا يرى | السرعة | كم واحداً |\n|---|---|---|---|\n| **وحدة** (unit) | قراراً واحداً بكل حوافه | آلاف في الثانية | كثير |\n| **تكامل** (integration) | قطعك معاً، والبديل عند الحدود فقط | أجزاء من الثانية | بعض: واحد لكل وصلة |\n| **من أوله إلى آخره** (end-to-end) | متصفحاً حقيقياً يشتري | ثوان لكل واحد | قليل: أهم ثلاثة طرق |\n\nيرسمونها **هرماً**: قاعدة عريضة وقمة صغيرة. وليست قانوناً، بل حساب: اختبار القمة يرى أكثر، لكنه بطيء، وحين يحمرّ لا يقول أين الخطأ.\n\n**كيف تختار؟** اسأل عن كل خطأ تخافه: ما **أصغر** اختبار يستطيع أن يراه؟ حد الخصم: وحدة. الريال والهللة: تكامل. الزر مخفي تحت شريط الكوكيز: متصفح. والثالث تعلمته بـPlaywright في الأسبوع 23.\n\nفي المثال ثلاثة اختبارات: قطعتان خضراوان، والوصلة حمراء. أصلحها في المكان الصحيح.',
        'Omar wrote the function for the total, and its tests are green. Sara wrote the function that pays, and its tests are green. With the first real order the customer paid **92 halalas**, and not 92 riyals.\n\nThe total returns **riyals**. The payment company takes **halalas**, the hundredth part, as most of these services do. Each function is right on its own, and the mistake is in the **seam** between them. No unit test will ever see it, as each of them looks at one piece.\n\nSo we need several kinds, and each has eyes of its own:\n\n| Kind | What it sees | Speed | How many |\n|---|---|---|---|\n| **unit** | one decision with all its edges | thousands in a second | many |\n| **integration** | your pieces together, with a stand-in only at the border | fractions of a second | some: one for each seam |\n| **end-to-end** | a real browser that buys something | seconds for each one | few: the three most important ways |\n\nPeople draw it as a **pyramid**: a broad base and a small top. It is no law but a sum: a test at the top sees more, but it is slow, and when it goes red it does not say where the mistake is.\n\n**How do you choose?** Ask about each mistake that you fear: what is the **smallest** test that can see it? The border of the discount: unit. Riyals and halalas: integration. The button is hidden under the cookie bar: a browser. You learned that one with Playwright in week 23.\n\nThere are three tests in the example: two pieces that are green, and the seam, which is red. Repair it in the right place.'),
      `// total.js
export const total = (lines) => lines.reduce((sum, line) => sum + line.price * line.bags, 0);      // riyals

// pay.js
export async function pay(amount, company) {                                  // amount: in halalas
  if (!Number.isInteger(amount)) throw new TypeError("whole halalas, please");
  const answer = await company({ amount, currency: "SAR" });
  return answer.status === "paid";
}

// checkout.js
import { pay } from "./pay.js";
import { total } from "./total.js";
export const checkout = (cart, company) => pay(total(cart.lines), company);

// checkout.test.js
import { expect, it, vi } from "vitest";
import { checkout } from "./checkout.js";
import { pay } from "./pay.js";
import { total } from "./total.js";

it("total, alone: 92 riyals", () => {
  expect(total([{ price: 46, bags: 2 }])).toBe(92);
});
it("pay, alone: passes the halalas on", async () => {
  const company = vi.fn().mockResolvedValue({ status: "paid" });
  expect(await pay(9200, company)).toBe(true);
  expect(company).toHaveBeenCalledWith({ amount: 9200, currency: "SAR" });
});
it("together: 92 riyals leave the customer's card", async () => {
  const company = vi.fn().mockResolvedValue({ status: "paid" });
  await checkout({ lines: [{ price: 46, bags: 2 }] }, company);
  expect(company).toHaveBeenCalledWith({ amount: 9200, currency: "SAR" });
});`,
      B('اختبرت شركة كل شاشة وحدها 1,900 اختبار، ولم يختبر أحد أن الشاشة الأولى تفتح الثانية. فُتح المتجر، ولا أحد استطاع أن يصل إلى الدفع.', 'A company had 1,900 tests, one screen at a time, and nobody had tested that the first screen opens the second. The shop opened, and nobody could get as far as paying.'), { run: 'test', err: 1 }),
    L(B('الخادم كله، بعنوان مؤقت', 'The whole server, at an address for a moment'),
      B('خادم الأسبوع 18 فيه وصلات كثيرة: عنوان، وطريقة، وجسم يأتي قطعاً، ورمز حالة، وملف يُكتب. أفضل اختبار له أن **تطرق بابه** بـ`fetch` حقيقية، كما يفعل الزبائن. لا شيء مزيّف هنا إلا ما هو خارج برنامجك.\n\n**أربع عادات تجعله هادئاً:**\n\n1. **المنفذ 0.** لا تكتب 3000، فقد يكون مشغولاً، أو يعمل ملفا اختبار معاً. اطلب المنفذ **صفر**، فيعطيك النظام منفذاً حراً، وتقرؤه من `server.address().port`.\n2. **‏`127.0.0.1`** لا كل العناوين، كي لا يصل إليه غيرك على الشبكة.\n3. **مجلد جديد لكل اختبار:** ‏`mkdtemp` في مجلد النظام المؤقت، واحذفه بعد الاختبار. فلا يرى اختبار ملف غيره، ولا تلمس ملفاتك الحقيقية.\n4. **أغلقه** في `afterEach`. خادم مفتوح يُبقي البرنامج حياً بعد آخر اختبار.\n\nولهذا يجب أن يكون `app.js` **تطبيقاً بلا باب** كما تعلمت يومها: يعيد الخادم ولا يفتحه. وملف آخر من سطرين يفتحه في الحقيقة.\n\n**وماذا تفحص؟** ما يراه من يطرق: رمز الحالة، والجسم، وما بقي في الملف. ولا تنسَ الطارق السيئ: جسم ليس JSON، وعدد سالب، وعنوان غير موجود. ولا شيء يُكتب في هذه الحالات.\n\nهذا المثال لجهازك، لأن الصفحة لا تفتح منافذ. وهو سريع: الثلاثة معاً في أقل من ثانية.',
        'The server of week 18 has many seams in it: an address, a method, a body that comes in pieces, a status, a file that is written. The best test for it is to **knock on its door** with a real `fetch`, as customers do. Nothing is false here, except what is outside your program.\n\n**Four habits that keep it calm:**\n\n1. **Port 0.** Do not write 3000, which may be taken, or two test files may run at once. Ask for port **zero**, and the system gives you one that is free. You read it from `server.address().port`.\n2. **`127.0.0.1`**, and not all addresses, so that nobody else on the network can reach it.\n3. **A new folder for each test:** `mkdtemp`, in the temporary folder of the system, and delete it after the test. So no test sees the file of another, and your real files are not touched.\n4. **Close it** in `afterEach`. An open server keeps the program alive after the last test.\n\nThis is why `app.js` has to be **an app without a door**, as you learned back then: it returns the server, and does not open it. Another file of two lines opens it in real life.\n\n**And what do you check?** What someone who knocks can see: the status, the body, and what was left in the file. And do not forget the bad visitor: a body that is not JSON, a negative number, an address that does not exist. In those cases nothing is written.\n\nThis example is for your computer, as a page cannot open ports. It is fast: the three together take less than a second.'),
      `// app.js
import { appendFile } from "node:fs/promises";
import { createServer } from "node:http";

export function makeApp(file) {                                   // an app without a door
  return createServer(async (request, response) => {
    const answer = (status, body) => response.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
    if (request.method !== "POST" || request.url !== "/orders") return answer(404, { error: "not here" });
    let text = "", order;
    for await (const piece of request) text += piece;
    try { order = JSON.parse(text); } catch { return answer(400, { error: "this is not JSON" }); }
    if (!Number.isInteger(order?.bags) || order.bags < 1) return answer(422, { error: "bags: 1 or more" });
    await appendFile(file, JSON.stringify({ name: order.name, bags: order.bags }) + "\\n");
    answer(201, { ok: true });
  });
}

// app.test.js
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it } from "vitest";
import { makeApp } from "./app.js";

let folder, file, server, post;
beforeEach(async () => {
  folder = await mkdtemp(join(tmpdir(), "orders-"));
  file = join(folder, "orders.jsonl");
  server = makeApp(file);
  await new Promise((ready) => server.listen(0, "127.0.0.1", ready));      // 0: any port that is free
  const address = \`http://127.0.0.1:\${server.address().port}\`;
  post = (path, body) => fetch(address + path, { method: "POST", body });
});
afterEach(async () => {
  await new Promise((closed) => server.close(closed));
  await rm(folder, { recursive: true });
});

it("takes an order, and writes it down", async () => {
  const answer = await post("/orders", JSON.stringify({ name: "Decaf", bags: 2, price: 1 }));
  expect(answer.status).toBe(201);
  expect(await readFile(file, "utf8")).toBe('{"name":"Decaf","bags":2}\\n');    // and not the price they sent
});
it.each([["not JSON", "hello", 400], ["minus one bag", '{"bags":-1}', 422], ["nothing", "null", 422]])("refuses %s, and writes nothing", async (name, body, status) => {
  expect((await post("/orders", body)).status).toBe(status);
  await expect(readFile(file)).rejects.toThrow("ENOENT");
});
it("knows no other address", async () => {
  expect((await post("/admin", "{}")).status).toBe(404);
});`,
      B('كتبت الاختبارات في `data/orders.json` الحقيقي. بعد شهر كان نصف «الطلبات» في تقرير هدى لزبون اسمه Test.', 'The tests wrote into the real `data/orders.json`. A month later half of the “orders” in Huda\'s report were from a customer called Test.'), { show: 1, lang: 'js' }),
    L(B('الصفحة كما تُقرأ', 'The page, as it is read'),
      B('كيف تختبر بطاقة منتج؟ كثيرون يكتبون: جد العنصر ذا الصنف `btn-primary` واضغطه. ثم يغيّر المصمم اسم الصنف، فيحمرّ الاختبار، والصفحة سليمة. وفي يوم آخر يختفي **نص** الزر، فيبقى الاختبار أخضر، ولا أحد يعرف ما هذا الزر.\n\nالزبون لا يرى أصنافاً. يرى عنواناً، ونصاً، وزراً مكتوباً عليه «Add to cart». **فابحث عما يبحث عنه**، بهذا الترتيب:\n\n1. **الدور والاسم:** الزر الذي اسمه «Add to cart». وهذا ما يسمعه من يستعمل قارئ الشاشة أيضاً.\n2. **التسمية:** الحقل الذي بجانبه «Bags».\n3. **النص** الظاهر.\n4. وآخر الحلول: ‏`data-testid`، علامة وُضعت للاختبار وحده.\n\nإن لم تجد الزر بدوره واسمه، فغالباً **الصفحة هي المخطئة**: هو `div` لا زر، أو صورة بلا اسم.\n\n**على جهازك** مكتبة **Testing Library** تعطيك هذا جاهزاً:\n\n```js\nawait userEvent.click(screen.getByRole("button", { name: "Add to cart" }));\nexpect(screen.getByRole("status").textContent).toBe("1 × Decaf added");\n```\n\n**وأين تعمل الصفحة في الاختبار؟** خياران: ‏**jsdom**، صفحة مقلّدة داخل Node: سريعة، لكن بلا رسم، فلا عرض ولا ارتفاع ولا «هل يغطيه شيء؟». أو **متصفح حقيقي**، بـVitest نفسه (Browser Mode) أو Playwright.\n\nفي المثال مكوّن صغير، واختباران له تحته: أحدهما بالصنف، والآخر بما يُقرأ. المصمم غيّر الأصناف أمس. انظر من اشتكى.',
        'How do you test the card of a product? Many people write: find the element with the class `btn-primary`, and press it. Then the designer renames the class, and the test goes red while the page is fine. On another day the **text** of the button disappears: the test stays green, and nobody knows what that button is.\n\nCustomers see no classes. They see a heading, a text, and a button that says “Add to cart”. **So look for what they look for**, in this order:\n\n1. **Role and name:** the button whose name is “Add to cart”. It is also what somebody with a screen reader hears.\n2. **The label:** the field that has “Bags” next to it.\n3. **The text** that shows.\n4. And as the last resort: `data-testid`, a mark that was put there for the test alone.\n\nIf you cannot find the button by its role and name, it is usually **the page that is wrong**: it is a `div` and no button, or a picture without a name.\n\n**On your computer** the library **Testing Library** gives you this ready-made:\n\n```js\nawait userEvent.click(screen.getByRole("button", { name: "Add to cart" }));\nexpect(screen.getByRole("status").textContent).toBe("1 × Decaf added");\n```\n\n**And where does the page live during a test?** There are two choices. **jsdom** is an imitation of a page inside Node.js: it is fast but draws nothing, so there is no width or height, and no “is something covering it?”. The other is a **real browser**, with Vitest itself (Browser Mode) or with Playwright.\n\nIn the example there is a small component with two tests below it: one goes by the class, and the other by what can be read. The designer changed the classes yesterday. See which one complained.'),
      `<div id="shop"></div>
<h3>Tests</h3>
<ul id="report"></ul>

<script>
  // the component
  function card(root, name, price) {
    root.innerHTML = \`<article class="tile">
      <h2></h2> <p class="tile-price"></p>
      <label>Bags <input type="number" value="1" min="1"></label>
      <button class="cta">Add to cart</button>
      <p role="status"></p>
    </article>\`;
    root.querySelector("h2").textContent = name;
    root.querySelector(".tile-price").textContent = price + " SAR";
    root.querySelector("button").addEventListener("click", () => {
      root.querySelector("[role=status]").textContent = \`\${root.querySelector("input").value} × \${name} added\`;
    });
  }

  // two helpers that look for what a person looks for
  const button = (name) => [...document.querySelectorAll("button")].find((b) => b.textContent.trim() === name)
    ?? fail(\`no button with the name "\${name}"\`);
  const field = (name) => [...document.querySelectorAll("input")].find((i) => i.labels[0]?.textContent.trim() === name)
    ?? fail(\`no field with the label "\${name}"\`);
  const fail = (why) => { throw new Error(why); };

  function test(name, body) {
    const root = document.querySelector("#shop"), line = document.createElement("li");
    card(root, "Decaf", 28);
    try { body(root); line.textContent = "✓ " + name; } catch (error) { line.textContent = "× " + name + ": " + error.message; }
    document.querySelector("#report").append(line);
    console.log(line.textContent);
  }

  test("by the class (yesterday it was btn-primary)", (root) => {
    root.querySelector(".btn-primary").click();
  });
  test("by what is read", (root) => {
    field("Bags").value = "3";
    button("Add to cart").click();
    const said = root.querySelector("[role=status]").textContent;
    if (said !== "3 × Decaf added") fail("it says: " + said);
  });
</script>`,
      B('بقي اختبار «السلة» أخضر شهراً بـ`data-testid="pay"`. وكان على الزر نفسه نص فارغ منذ آخر ترجمة: لا أحد ضغطه.', 'The cart test stayed green for a month, thanks to `data-testid="pay"`. The text on that button had been empty since the last translation: nobody pressed it.'), { run: 'html' }),
    L(B('التغطية: ما لم يعمل أبداً', 'Coverage: what has never run'),
      B('اختبار واحد لملف `price.js`، وهو أخضر. كم من الملف عمل أثناءه؟ **التغطية** (coverage) تجيب سطراً بسطر.\n\nفي Vitest: ‏`npm install --save-dev @vitest/coverage-v8` مرة، ثم `npx vitest run --coverage`. وفي Node دون تثبيت شيء: ‏`node --test --experimental-test-coverage`، ومنه الجدول في المثال.\n\n**كيف تقرؤه؟**\n\n- **line %**: الأسطر التي عملت.\n- **branch %**: الطرق: كل `if` طريقان، نعم ولا. وهو أصدق من الأسطر، لأن `return a ? b : c` سطر واحد وطريقان.\n- **uncovered lines**: أنفع عمود في الجدول: أين لم يذهب أحد قط. هنا 7 و8: خصم العضو. و12 إلى 14: الإرجاع كله. والآن تقرر أنت: أيهما يكلّف خطؤه؟\n\n**وماذا لا يقول؟** لا يقول إن شيئاً **فُحص**. سطر عمل وليس بعده `expect` محسوب «مغطى». فالأربعة العمياء من اليوم الثاني تغطي 100%.\n\nإذن:\n\n- **الرقم المنخفض خبر صحيح:** هنا ثقب.\n- **الرقم المرتفع ليس خبراً.**\n\nفاستعمله كي تجد الثقوب، لا هدفاً. يوم يقول المدير «85% وإلا لا ننشر» يكتب الناس اختبارات بلا `expect`. إن أردت رقماً، فاجعله «لا ينزل عما كان»، وانظر إلى الملفات المهمة وحدها: المال، والصلاحيات.',
        'There is one test for the file `price.js`, and it is green. How much of the file has run in it? **Coverage** answers that, line by line.\n\nIn Vitest: `npm install --save-dev @vitest/coverage-v8` once, and then `npx vitest run --coverage`. In Node.js, without installing anything: `node --test --experimental-test-coverage`, and the table in the example comes from there.\n\n**How do you read it?**\n\n- **line %**: the lines that have run.\n- **branch %**: the ways. Each `if` has two of them, yes and no. It is more honest than the lines, since `return a ? b : c` is one line and two ways.\n- **uncovered lines**: the most useful column of the table: where nobody has ever been. Here it is 7 and 8, the members\' discount, and 12 to 14, the whole of the refund. Now you decide: where would a mistake be expensive?\n\n**And what does it not say?** It does not say that anything was **checked**. A line that ran, with no `expect` after it, counts as “covered”. So the four blind tests of day two cover 100%.\n\nTherefore:\n\n- **A low number is true news:** there is a hole here.\n- **A high number is no news.**\n\nSo use it to find the holes, and not as a goal. On the day when a manager says “85%, or we do not publish”, people begin to write tests without an `expect`. If you want a number, make it “never lower than it was”, and look only at the files that matter: money, and who may do what.'),
      `> node --test --experimental-test-coverage

✔ ten bags are cheaper (2.4802ms)
ℹ tests 1
ℹ pass 1
ℹ fail 0
ℹ start of coverage report
ℹ ----------------------------------------------------------
ℹ file      | line % | branch % | funcs % | uncovered lines
ℹ ----------------------------------------------------------
ℹ price.js  |  64.29 |    66.67 |   50.00 | 7-8 12-14
ℹ ----------------------------------------------------------
ℹ all files |  64.29 |    66.67 |   50.00 | 
ℹ ----------------------------------------------------------
ℹ end of coverage report

----- price.js -----
 1  export function total(price, bags, member = false) {
 2    let sum = price * bags;
 3    if (bags >= 10) {
 4      sum = sum * 0.9;
 5    }
 6    if (member) {
 7      sum = sum - 5;
 8    }
 9    return sum;
10  }
11  export function refund(order) {
12    if (order.opened) return 0;
13    return order.total;
14  }`,
      B('وصل مشروع إلى 100% بملف واحد ينادي كل الدوال في حلقة، ولا `expect` فيه. فرحوا بالرقم، وبقيت ثلاثة أخطاء في الضريبة.', 'A project reached 100% with a single file that called every function in a loop, without one `expect`. They were proud of the number, and three mistakes in the tax stayed.'), { show: 1, lang: 'text' }),
    L(B('عند كل رفع، دون أن تتذكر', 'On every push, without remembering'),
      B('الاختبار الذي ينتظر من يتذكره سيُنسى يوم الاستعجال، وهو اليوم الذي تحتاج إليه. فاجعل جهازاً يشغّله عند كل رفع. اسمه **CI**، وفي GitHub ملف واحد: ‏`.github/workflows/test.yml`.\n\nالمثال كامل. واقرأ منه:\n\n- **متى:** ‏`pull_request` لكل اقتراح تغيير، و`push` إلى `main`.\n- **‏`npm ci`** لا `npm install`: يثبّت ما في `package-lock.json` بالضبط، ويفشل إن اختلف.\n- **الترتيب من السريع إلى البطيء:** الأنواع، ثم الوحدات والتكامل، ثم المتصفح. فتعرف الخبر السيئ في أول نصف دقيقة.\n- **‏`timeout-minutes`**: كي لا يعلق ساعات.\n- **‏`TZ`**: منطقة غير منطقتك، فتكشف ما يعتمد على مكانه.\n\nويعرف Vitest أنه في CI، فيعمل مرة وينتهي، ويرفض `it.only` نسيتها. ومن إعدادات المستودع تمنع الدمج والعلامة حمراء.\n\n**وثلاث قواعد للفريق:**\n\n1. **الأحمر يوقف الجميع.** إصلاحه قبل أي عمل جديد. فمستودع أحمر دائماً لا يخبر أحداً بشيء.\n2. **اختبار flaky يُصلح أو يُعزل في اليوم نفسه**، مع مهمة باسم شخص. لا «أعد التشغيل».\n3. **لا مفاتيح حقيقية** في الاختبارات. البدائل عند الحدود لا تحتاج إلى مفتاح.\n\nوبعد النشر اختبار أخير صغير اسمه **smoke test**: افتح الصفحة الحقيقية، واقرأ سعراً واحداً. هل الباب مفتوح؟\n\nوتعود إلى CI كله في الأسبوع 46.',
        'A test that waits for somebody to remember it will be forgotten on the day of the great hurry, and that is the day when you need it. So let a machine run it on every push. It is called **CI**, and on GitHub it is one file: `.github/workflows/test.yml`.\n\nThe example is complete. Read from it:\n\n- **When:** `pull_request`, for each change that somebody proposes, and `push` to `main`.\n- **`npm ci`**, and not `npm install`: it installs exactly what is in `package-lock.json`, and fails if the two differ.\n- **From fast to slow:** the types, then units and integration, then the browser. So the bad news reaches you within the first half minute.\n- **`timeout-minutes`**: so that it does not hang for hours.\n- **`TZ`**: a time zone that is not yours, which uncovers whatever depends on where it is.\n\nVitest knows when it is in CI: it runs once and ends, and it refuses an `it.only` that you forgot. And in the settings of the repository you can forbid merging while the mark is red.\n\n**And three rules for the team:**\n\n1. **Red stops everybody.** Repairing it comes before any new work. A repository that is always red tells nobody anything.\n2. **A flaky test is repaired or set aside on the same day**, with a task in somebody\'s name. No “run it again”.\n3. **No real keys** in tests. Stand-ins at the border need no key.\n\nAnd after publishing there is one last small test, called a **smoke test**: open the real page, and read one price. Is the door open?\n\nYou will come back to all of CI in week 46.'),
      `# .github/workflows/test.yml
name: test
on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  test:
    runs-on: ubuntu-24.04
    timeout-minutes: 10
    env:
      TZ: America/New_York          # far away from Riyadh, on purpose
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npx tsc --noEmit       # seconds
      - run: npx vitest run         # seconds
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test    # minutes`,
      B('كانت الاختبارات تعمل على جهاز سامي وحده. سافر أسبوعين، ونشر الفريق تسع مرات، ولم يعرف أحد أنها حمراء منذ الثانية.', 'The tests ran on Sami\'s computer and nowhere else. Sami went away for two weeks, the team published nine times, and nobody knew that they had been red since the second time.'), { show: 1, lang: 'yaml' })
  ],
  practice: [
    P('في المثال الأول أصلح الوصلة بتغيير `checkout.js` وحده. ثم جرّب أن تصلحها داخل `total.js`، وانظر من احمرّ.', 'In the first example repair the seam by changing just `checkout.js`. Then try to repair it inside `total.js`, and see who goes red.', '‏`Math.round(total(…) * 100)` في الوصلة تخضّر الثلاثة. وفي total تكسر اختبارها وكل من يعرض المجموع.', '`Math.round(total(…) * 100)` in the seam makes all three green. Inside total it breaks the test of the total, and everybody who shows it.'),
    P('انسخ مثال الخادم إلى جهازك في ملفين وشغّل `npx vitest run`. ثم احذف `await rm(…)` وشغّل مرتين، وابحث عن `orders-` في مجلد النظام المؤقت.', 'Copy the server example to your computer into two files, and run `npx vitest run`. Then delete the `await rm(…)`, run it twice, and look for `orders-` in the temporary folder of your system.', '‏Tests 5 passed (5). وبلا الحذف خمسة مجلدات جديدة بعد كل تشغيل.', 'Tests 5 passed (5). Without the deleting, five new folders after each run.'),
    P('في مثال الصفحة غيّر الزر إلى `<div class="cta">Add to cart</div>`. ماذا يقول الاختبار الثاني، ومن سيلاحظ أيضاً؟', 'In the page example change the button into `<div class="cta">Add to cart</div>`. What does the second test say, and who else would notice?', '‏no button with the name "Add to cart". ومثله من يستعمل لوحة المفاتيح أو قارئ الشاشة.', 'no button with the name "Add to cart". And so would anybody who uses a keyboard or a screen reader.'),
    P('خذ اختباراتك من اليوم الأول وشغّل عليها التغطية: بـVitest بعد تثبيت الإضافة، أو بـ`node --test --experimental-test-coverage` إن كتبتها بـ`node:test`.', 'Take your tests of day one and run coverage on them: with Vitest after installing the add-on, or with `node --test --experimental-test-coverage` if you wrote them with `node:test`.', 'انظر إلى أسماء الأسطر غير المغطاة قبل النسبة. اختر واحداً يكلّف خطؤه واكتب له اختباراً.', 'Look at the uncovered lines before the percentage. Choose one where a mistake would be expensive, and write a test for it.'),
    P('في مستودع من مستودعاتك أضف ملف CI من المثال الخامس، دون سطري Playwright. ارفع في فرع، وافتح طلب دمج، ثم أفسد دالة وارفع مرة أخرى.', 'Add the CI file of the fifth example to one of your repositories, without the two Playwright lines. Push it in a branch, open a pull request, then spoil a function and push again.', 'علامة خضراء بجانب الطلب، ثم حمراء، وفيها اسم الاختبار الذي لاحظ.', 'A green mark next to the request, and then a red one, with the name of the test that noticed.'),
    P('اكتب قائمة بأسوأ خمسة أخطاء قد تحدث في برنامج من برامجك. وبجانب كل واحد: ما أصغر اختبار يراه؟', 'Write a list of the five worst mistakes that could happen in one of your programs. Next to each of them: what is the smallest test that can see it?', 'أغلبها وحدة أو تكامل، وواحد أو اثنان يحتاجان إلى متصفح. هذا هرمك أنت.', 'Most of them are unit or integration, and one or two need a browser. That is your own pyramid.')
  ],
  drills: [
    V(B('هذا التطبيق دالة تأخذ `Request` وتعيد `Response`، فتطرق بابه دون منفذ. اكتب اختبارات تلاحظ ست نسخ: الجواب، **وما دخل المخزن**.', 'This app is a function that takes a `Request` and returns a `Response`, so you can knock on its door without a port. Write tests that notice six versions: look at the answer, **and at what went into the store**.'),
      `// app.js
const say = (status, body) => new Response(JSON.stringify(body), { status });
export async function app(request, store) {
  if (new URL(request.url).pathname !== "/orders") return say(404, { error: "not here" });
  if (request.method !== "POST") return say(405, { error: "POST, please" });
  let order;
  try { order = await request.json(); } catch { return say(400, { error: "not JSON" }); }
  if (!Number.isInteger(order.bags) || order.bags < 1) return say(422, { error: "bags: 1 or more" });
  store.push({ name: order.name, bags: order.bags });
  return say(201, { number: store.length });
}`, 'app.test.js',
      `import { expect, it } from "vitest";
import { app } from "./app.js";

const post = (body, path = "/orders") => new Request("http://shop.test" + path, { method: "POST", body });

it("takes an order", async () => {
  const store = [];
  const answer = await app(post(JSON.stringify({ name: "Decaf", bags: 2 })), store);
  expect(answer.ok).toBe(true);
});`,
      [[B('يقبل صفر أكياس', 'zero bags are accepted'), `order.bags < 1`, `order.bags < 0`],
       [B('يحفظ السعر الذي أرسله الزبون', 'it stores the price that the customer sent'), `{ name: order.name, bags: order.bags }`, `order`],
       [B('يجيب 200 بدل 201', 'it answers 200, and not 201'), `say(201`, `say(200`],
       [B('ينهار مع ما ليس JSON', 'it falls over when it is not JSON'), `try { order = await request.json(); } catch { return say(400, { error: "not JSON" }); }`, `order = await request.json();`],
       [B('يقبل أي عنوان', 'it accepts any address'), `if (new URL(request.url).pathname !== "/orders") return say(404, { error: "not here" });`, ``],
       [B('الرقم ناقص واحداً', 'the number is one too low'), `number: store.length`, `number: store.length - 1`]],
      [B('أرسل سعراً مع الطلب، ثم: ‏`expect(store).toEqual([{ name: "Decaf", bags: 2 }])`.', 'Send a price along with the order, and then: `expect(store).toEqual([{ name: "Decaf", bags: 2 }])`.'), B('‏`expect(await answer.json()).toEqual({ number: 1 })`.', '`expect(await answer.json()).toEqual({ number: 1 })`.'), B('جدول للمرفوض: النص، والعنوان، ورمز الحالة. وبعد كل واحد `store` فارغ.', 'A table for what is refused: the text, the address and the status. After each of them the `store` is empty.')],
      `import { expect, it } from "vitest";
import { app } from "./app.js";

const post = (body, path = "/orders") => new Request("http://shop.test" + path, { method: "POST", body });

it("takes an order, and stores only what it knows", async () => {
  const store = [];
  const answer = await app(post(JSON.stringify({ name: "Decaf", bags: 2, price: 1 })), store);
  expect(answer.status).toBe(201);
  expect(await answer.json()).toEqual({ number: 1 });
  expect(store).toEqual([{ name: "Decaf", bags: 2 }]);
});
it.each([
  ["no bags", '{"name":"Decaf","bags":0}', "/orders", 422],
  ["no JSON", "hello", "/orders", 400],
  ["another address", '{"name":"Decaf","bags":2}', "/admin", 404],
])("refuses %s", async (name, body, path, status) => {
  const store = [];
  expect((await app(post(body, path), store)).status).toBe(status);
  expect(store).toEqual([]);
});`),
    V(B('اختبارات القطع موجودة وخضراء. اكتب **اختبار تكامل** لـ`buy` ببديلين عند الحدود فقط (`company` و`send`)، يلاحظ خمسة أخطاء في الوصلات.', 'The tests of the single pieces exist and are green. Write an **integration test** for `buy`, with just two stand-ins at the border (`company` and `send`), that notices five mistakes in the seams.'),
      `// pieces.js
export const total = (lines) => lines.reduce((sum, line) => sum + line.price * line.bags, 0);   // riyals
export const text = (sum, name) => \`\${name}, we have received \${sum.toFixed(2)} SAR.\`;           // riyals

// buy.js
import { text, total } from "./pieces.js";
export async function buy(order, { company, send }) {
  const sum = total(order.lines);
  const answer = await company({ amount: Math.round(sum * 100), reference: order.id });           // halalas
  if (answer.status !== "paid") return false;
  await send(order.phone, text(sum, order.name));
  return true;
}`, 'buy.test.js',
      `import { expect, it, vi } from "vitest";
import { buy } from "./buy.js";

const order = { id: "MK-1042", name: "Reem", phone: "0500000001", lines: [{ price: 28.5, bags: 2 }] };

it("buys", async () => {
  const company = vi.fn().mockResolvedValue({ status: "paid" });
  expect(await buy(order, { company, send: vi.fn() })).toBe(true);
});`,
      [[B('يرسل ريالات إلى شركة الدفع', 'the payment company gets riyals'), `Math.round(sum * 100)`, `sum`],
       [B('الرسالة بالهللات', 'the message is in halalas'), `text(sum, order.name)`, `text(sum * 100, order.name)`],
       [B('الاسم والرقم مكان بعضهما', 'the phone and the text have changed places'), `send(order.phone, text(sum, order.name))`, `send(text(sum, order.name), order.phone)`],
       [B('يشكر من رُفضت بطاقته', 'it thanks someone whose card was refused'), `if (answer.status !== "paid") return false;`, ``],
       [B('رقم الطلب لا يصل إلى الشركة', 'the company does not get the order number'), `reference: order.id`, `reference: order.number`]],
      [B('كيسان بـ28.50 يساويان 57 ريالاً، أي 5700 هللة.', 'Two bags at 28.50 are 57 riyals, or 5700 halalas.'), B('افحص ما وصل إلى البديلين: ‏`toHaveBeenCalledWith`.', 'Check what reached the two stand-ins: `toHaveBeenCalledWith`.'), B('واختبار ثان: الشركة ترفض، و`send` لم تُنادَ.', 'And a second test: the company refuses, and `send` was not called.')],
      `import { expect, it, vi } from "vitest";
import { buy } from "./buy.js";

const order = { id: "MK-1042", name: "Reem", phone: "0500000001", lines: [{ price: 28.5, bags: 2 }] };

it("charges halalas, and writes riyals", async () => {
  const company = vi.fn().mockResolvedValue({ status: "paid" }), send = vi.fn();
  expect(await buy(order, { company, send })).toBe(true);
  expect(company).toHaveBeenCalledExactlyOnceWith({ amount: 5700, reference: "MK-1042" });
  expect(send).toHaveBeenCalledExactlyOnceWith("0500000001", "Reem, we have received 57.00 SAR.");
});
it("says nothing when the card is refused", async () => {
  const company = vi.fn().mockResolvedValue({ status: "refused" }), send = vi.fn();
  expect(await buy(order, { company, send })).toBe(false);
  expect(send).not.toHaveBeenCalled();
});`),
    G('js', B('اكتب المكوّن `counter(root, price)`. والاختبار لا ينظر إلا إلى ما يُقرأ: زران اسمهما `One more` و`One less`، وعنصر `role="status"` نصه مثل `2 bags, 56 SAR` (و`1 bag, 28 SAR`). عند كيس واحد يكون `One less` معطّلاً.', 'Write the component `counter(root, price)`. The test looks only at what can be read: two buttons called `One more` and `One less`, and an element with `role="status"` that says something like `2 bags, 56 SAR` (and `1 bag, 28 SAR`). With one bag, `One less` is disabled.'),
      `function counter(root, price) {
  root.innerHTML = '<button>-</button> <span>1</span> <button>+</button>';
}
counter(document.querySelector("#bags"), 28);`,
      `const button = name => $$('#bags button').find(b => (b.getAttribute('aria-label') ?? b.textContent).trim() === name);
const names = $$('#bags button').map(b => (b.getAttribute('aria-label') ?? b.textContent).trim());
assert(button('One more') && button('One less'), 'buttons called One more and One less (now: ' + names.join(', ') + ')');
const said = () => text('#bags [role=status]');
expect(said(), '1 bag, 28 SAR', 'at the beginning');
expect(button('One less').disabled, true, 'One less is disabled with one bag');
button('One more').click(); button('One more').click();
expect(said(), '3 bags, 84 SAR', 'after One more, twice');
expect(button('One less').disabled, false, 'One less works now');
button('One less').click(); button('One less').click(); button('One less').click();
expect(said(), '1 bag, 28 SAR', 'it never goes below one bag');
const other = document.createElement('div');
document.body.append(other);
counter(other, 10);
expect(said(), '1 bag, 28 SAR', 'a second counter does not touch the first');`,
      [B('اجعل `show()` تكتب النص وتعطّل الزر من رقم واحد، ونادها بعد كل ضغطة.', 'Let a `show()` write the text and disable the button from one number, and call it after every press.'), B('الاسم يمكن أن يكون `aria-label="One more"` على زر مكتوب عليه `+`.', 'The name may be an `aria-label="One more"` on a button that says `+`.'), B('ابحث داخل `root` لا في `document`، فقد يكون في الصفحة عدّادان.', 'Search inside `root` and not in the `document`, as there may be two counters on the page.')],
      `function counter(root, price) {
  let bags = 1;
  root.innerHTML = \`<button aria-label="One less">−</button>
    <span role="status"></span>
    <button aria-label="One more">+</button>\`;
  const [less, more] = root.querySelectorAll("button"), status = root.querySelector("[role=status]");
  function show() {
    status.textContent = \`\${bags} \${bags === 1 ? "bag" : "bags"}, \${bags * price} SAR\`;
    less.disabled = bags === 1;
  }
  less.addEventListener("click", () => { bags--; show(); });
  more.addEventListener("click", () => { bags++; show(); });
  show();
}
counter(document.querySelector("#bags"), 28);`, { html: `<h3>Decaf</h3>
<div id="bags"></div>`, h: 150 }),
    G('js', B('الآن أنت الاختبار. اكتب `checkCard(card)`: ترمي خطأ إن لم يستطع الزبون أن يشتري من البطاقة، ولا تشتكي من تصميم جديد. الموجود يبحث بالأصناف. سنجرّبها على بطاقة سليمة، وعلى السليمة بعد تغيير كل أصنافها، وعلى أربع مكسورة.', 'Now you are the test. Write `checkCard(card)`: it throws an error if the customer cannot buy from the card, and it does not complain about a new design. The one that is there goes by classes. We try it on a sound card, on the sound one after all its classes were changed, and on four broken ones.'),
      `function checkCard(card) {
  card.querySelector(".btn-primary").click();
  if (!card.querySelector(".message").textContent) throw new Error("nothing happened");
}`,
      `function build(html, works = true) {
  const card = document.createElement('article');
  card.innerHTML = html;
  document.body.append(card);
  const press = card.querySelector('button, .cta, .btn-primary');
  press.addEventListener('click', () => { if (works) card.querySelector('[role=status]').textContent = 'Decaf added'; });
  return card;
}
const said = card => { try { checkCard(card); return 'fine'; } catch { return 'broken'; } };
const good = '<h2>Decaf</h2><p class="price">28 SAR</p><button class="btn-primary">Add to cart</button><p role="status" class="message"></p>';
expect(said(build(good)), 'fine', 'the sound card');
expect(said(build('<h3 class="t">Decaf</h3><div><b>28 SAR</b></div><div><button class="cta"><span>Add to cart</span></button></div><p role="status"></p>')), 'fine', 'the same card with a new design');
expect(said(build(good.replace('Add to cart', ''))), 'broken', 'the button has no text');
expect(said(build(good.replace('<button class="btn-primary">Add to cart</button>', '<div class="btn-primary">Add to cart</div>'))), 'broken', 'the button is a div');
expect(said(build(good.replace('28 SAR', 'undefined SAR'))), 'broken', 'the price is not a number');
expect(said(build(good, false)), 'broken', 'pressing it does nothing');`,
      [B('الزر: من كل `button` في البطاقة، ذاك الذي نصه `Add to cart`.', 'The button: of all the `button`s in the card, the one whose text is `Add to cart`.'), B('السعر: ‏`/\\d+ SAR/.test(card.textContent)`.', 'The price: `/\\d+ SAR/.test(card.textContent)`.'), B('اضغط، ثم اقرأ `[role=status]`.', 'Press it, and then read `[role=status]`.')],
      `function checkCard(card) {
  const button = [...card.querySelectorAll("button")].find((b) => b.textContent.trim() === "Add to cart");
  if (!button) throw new Error("no button called Add to cart");
  if (!/\\d+ SAR/.test(card.textContent)) throw new Error("no price");
  button.click();
  const said = card.querySelector("[role=status]").textContent;
  if (!said.includes("added")) throw new Error("nothing happened");
}`, { html: `<h1>Mokha Coffee</h1>`, h: 260 }),
    M(B('أنت على جهازك، وإضافة التغطية مثبتة. اكتب الأمر الذي يشغّل الاختبارات مرة واحدة مع جدول التغطية.', 'You are on your computer, and the add-on for coverage is installed. Write the command that runs the tests once, with the table of coverage.'), ['npx vitest run --coverage', 'npx vitest --run --coverage', 'npx vitest --coverage run', 'npx vitest --coverage --run'],
      [B('الأمر الذي يشغّل مرة واحدة من اليوم الأول، ثم خيار.', 'The command of day one that runs them once, and then an option.'), B('‏`--coverage`.', '`--coverage`.')])
  ],
  code: [
    C(B('اختبار دخان بعد النشر، بلا أي مكتبة', 'A smoke test after publishing, without any library'), `// smoke.mjs — node smoke.mjs https://your-shop.example
const site = process.argv[2];
const checks = [
  ["the home page opens", "/", (text) => text.includes("<h1")],
  ["a product has a price", "/coffee/decaf", (text) => /\\d+(\\.\\d\\d)? SAR/.test(text)],
  ["the server says it is well", "/health", (text) => JSON.parse(text).ok === true],
];
let bad = 0;
for (const [name, path, good] of checks) {
  let why = "";
  try {
    const answer = await fetch(new URL(path, site), { signal: AbortSignal.timeout(10_000) });
    if (!answer.ok) why = "status " + answer.status;
    else if (!good(await answer.text())) why = "it opened, but the content is wrong";
  } catch (error) {
    why = error.message;
  }
  if (why) bad++;
  console.log(why ? "×" : "✓", name, why);
}
process.exitCode = bad ? 1 : 0;              // so that the pipeline stops, or goes back to the last version`, { show: 1, lang: 'js' })
  ],
  words: [
    W('integration test', 'اختبار لقطعك وهي تعمل معاً', 'a test of your pieces working together', 'await checkout(cart, company); expect(company).toHaveBeenCalledWith(…);'),
    W('test pyramid', 'كثير من الوحدات، وبعض التكامل، وقليل من المتصفح', 'many unit tests, some integration tests, a few in the browser', '400 unit · 40 integration · 5 end-to-end'),
    W('port 0', 'اطلبه فيعطيك النظام منفذاً حراً', 'ask for it, and the system gives you a port that is free', 'server.listen(0, "127.0.0.1"); server.address().port'),
    W('testing library', 'مكتبة تجد عناصر الصفحة كما يجدها الناس', 'a library that finds the parts of a page as people do', 'screen.getByRole("button", { name: "Add to cart" })'),
    W('code coverage', 'كم من الكود عمل أثناء الاختبارات', 'how much of the code has run during the tests', 'price.js | 64.29 | 66.67 | uncovered 7-8 12-14'),
    W('smoke test', 'فحص قصير بعد النشر: هل الباب مفتوح؟', 'a short check after publishing: is the door open?', 'node smoke.mjs https://shop.example')
  ],
  read: [
    R('Testing Library: which query should I use?', 'https://testing-library.com/docs/queries/about/#priority', 'ترتيب الطرق للعثور على عنصر، ولماذا', 'The order of ways to find an element, and why'),
    R('Vitest: coverage', 'https://vitest.dev/guide/coverage.html', 'التثبيت والخيارات وما يستثنى من الجدول', 'Installing it, the options, and what to leave out of the table')
  ],
  challenge: B('خذ خادم الأسبوع 18 (بوابة الطلبات) كاملاً. اكتب له ملف اختبار واحداً على المنفذ 0: طلب صحيح، وطلب بتوقيع خاطئ، والطلب نفسه مرتين بمفتاح واحد. يجب ألا يمس ملفاتك الحقيقية، وأن ينجح حين تشغّله عشر مرات متتالية.',
        'Take the whole server of week 18 (the gateway for orders). Write one test file for it on port 0: a good order, an order with a wrong signature, and the same order twice with one key. It must not touch your real files, and it has to pass when you run it ten times in a row.'),
  quiz: [
    Q(B('المجموع يعيد ريالات، والدفع يأخذ هللات، واختبارات كل منهما خضراء. من يكشف الخطأ؟', 'The total returns riyals, paying takes halalas, and the tests of both are green. Who uncovers the mistake?'), [
      B('اختبار تكامل يشغّل الاثنين معاً', 'An integration test that runs both of them together'),
      B('المزيد من اختبارات الوحدة للمجموع', 'More unit tests for the total'),
      B('تغطية 100% لملف المجموع وملف الدفع', 'Coverage of 100% for the file of the total and the file for paying'),
      B('بديل للمجموع داخل اختبار الدفع', 'A stand-in for the total inside the test for paying')
    ], B('كل قطعة صحيحة وحدها، والخطأ في الوصلة. وما ينظر إلى قطعة واحدة لا يرى الوصلة مهما كثر.', 'Each piece is right by itself, and the mistake is in the seam. Whatever looks at a single piece cannot see the seam, however much of it there is.')),
    Q(B('لماذا نطلب المنفذ 0 في اختبار الخادم؟', 'Why do we ask for port 0 in the test of a server?'), [
      B('يعطينا النظام منفذاً حراً كل مرة', 'The system gives us a free port each time'),
      B('لأنه أسرع من المنافذ الأخرى', 'It is faster than the other ports'),
      B('لأن `fetch` لا تقبل غيره محلياً', '`fetch` accepts no other port locally'),
      B('لأنه مغلق أمام الأجهزة الأخرى', 'It is closed to other computers')
    ], B('لا تصادم مع خادم مفتوح ولا مع ملف اختبار آخر. أما إغلاقه أمام الآخرين فعمل العنوان 127.0.0.1.', 'No clash with a server that is open, or with another test file. Keeping others out is the work of the address 127.0.0.1.')),
    Q(B('كيف يجد الاختبار زر الشراء بأفضل طريقة؟', 'What is the best way for a test to find the button for buying?'), [
      B('بدوره واسمه: زر اسمه «Add to cart»', 'By its role and name: a button called “Add to cart”'),
      B('بصنفه `btn-primary` لأنه قصير وواضح', 'By its class `btn-primary`, as it is short and clear'),
      B('بمكانه: ثاني زر داخل البطاقة الأولى', 'By its place: the second button in the first card'),
      B('بلونه، لأن الزبون يراه قبل النص', 'By its colour, which the customer sees before the text')
    ], B('الصنف والمكان يتغيران مع التصميم. والاسم هو ما يقرؤه الزبون ويسمعه من يستعمل قارئ الشاشة.', 'Class and place change with the design. The name is what the customer reads, and what somebody with a screen reader hears.')),
    Q(B('التغطية 100%. ماذا تعرف بيقين؟', 'Coverage is 100%. What do you know for certain?'), [
      B('كل سطر عمل مرة على الأقل', 'Every line has run at least once'),
      B('كل سطر فُحصت نتيجته', 'The result of every line was checked'),
      B('لا توجد أخطاء في هذه الملفات', 'There are no mistakes in these files'),
      B('كل الحواف جُرّبت', 'All of the edges were tried')
    ], B('التغطية تعدّ ما عمل، لا ما فُحص. والرقم المنخفض خبر صحيح عن ثقب، أما المرتفع فليس خبراً.', 'Coverage counts what ran, and not what was checked. A low number is true news of a hole, while a high one is no news.')),
    Q(B('اختبار في CI يفشل مرة من كل عشر. ما الصواب؟', 'A test in CI fails one time in ten. What is right?'), [
      B('إصلاحه أو عزله اليوم، بمهمة باسم شخص', 'Repair it or set it aside today, with a task in a name'),
      B('إعادة التشغيل حتى يخضرّ ثم الدمج', 'Run it again until it is green, and then merge'),
      B('حذف كل اختبارات هذا الملف نهائياً', 'Delete all of the tests in that file for good'),
      B('السماح بالدمج والعلامة حمراء دائماً', 'Always allow merging while the mark is red')
    ], B('من يعتاد إعادة التشغيل يعيده أيضاً يوم يكون الأحمر حقيقياً. والعزل مع مهمة يحمي ثقة الفريق بالباقي.', 'Whoever gets used to running it again will do so on the day when the red is real. Setting it aside with a task protects the trust in all the others.')),
    T(B('أي رقم منفذ تطلبه كي يختار النظام منفذاً حراً؟', 'Which port number do you ask for, so that the system picks a free one?'), ['0'], B('ثم تقرأ الرقم الحقيقي من `server.address().port` بعد أن يفتح الخادم.', 'And then you read the real number from `server.address().port`, after the server has opened.'), {}),
    T(B('ماذا وصل إلى شركة الدفع؟ اكتب الرقم الذي جاء من الكود.\n\n```js\nimport { expect, it, vi } from "vitest";\nconst total = (price, bags) => price * bags;                    // riyals\nconst pay = (sum, company) => company(Math.round(sum));         // who turns them into halalas?\n\nit("charges 57 riyals, in halalas", () => {\n  const company = vi.fn();\n  pay(total(28.5, 2), company);\n  expect(company.mock.calls[0][0]).toBe(5700);\n});\n```', 'What reached the payment company? Write the number that came from the code.\n\n```js\nimport { expect, it, vi } from "vitest";\nconst total = (price, bags) => price * bags;                    // riyals\nconst pay = (sum, company) => company(Math.round(sum));         // who turns them into halalas?\n\nit("charges 57 riyals, in halalas", () => {\n  const company = vi.fn();\n  pay(total(28.5, 2), company);\n  expect(company.mock.calls[0][0]).toBe(5700);\n});\n```'), ['57'], B('الرسالة: expected 57 to be 5700. كل دالة صحيحة وحدها، ولم يضرب أحد في 100 عند الوصلة.', 'The message is: expected 57 to be 5700. Each function is right by itself, and nobody multiplied by 100 at the seam.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst answer = new Response(\'{"error":"not here"}\', { status: 404 });\nconsole.log(answer.ok, answer.status);\n```', 'What is printed?\n\n```js\nconst answer = new Response(\'{"error":"not here"}\', { status: 404 });\nconsole.log(answer.ok, answer.status);\n```'), ['false 404'], B('‏`new Response` تعطيك جواباً حقيقي الشكل دون خادم، فتصلح بديلاً وتصلح لتطبيق يُختبر بلا منفذ.', '`new Response` gives you an answer of the real shape without a server, so it is good for a stand-in, and for an app that is tested without a port.'), {}),
    O(B('رتّب خطوات CI من الأسرع إلى الأبطأ.', 'Put the steps of CI in order, from the fastest to the slowest.'), [
      B('ثبّت ما في `package-lock.json` بـ`npm ci`', 'Install what is in `package-lock.json`, with `npm ci`'),
      B('افحص الأنواع', 'Check the types'),
      B('شغّل اختبارات الوحدة والتكامل', 'Run the unit and integration tests'),
      B('شغّل اختبارات المتصفح', 'Run the tests in the browser'),
      B('انشر، ثم اختبار الدخان على الموقع الحقيقي', 'Publish, and then the smoke test on the real site')
    ], B('الخبر السيئ الرخيص أولاً. من يبدأ بالمتصفح ينتظر دقائق كي يعرف أن حرفاً ناقص.', 'Cheap bad news first. Whoever begins with the browser waits minutes to learn that one letter is missing.'))
  ]
};
