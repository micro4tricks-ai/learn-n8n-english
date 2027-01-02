// JavaScript week 27, day 2 — code that lets itself be tested, and tests that are worth something: decision and doing apart, clock and chance through the door,
// behaviour and not the inside, tests that cannot fail, a mistake becomes a test.
// Checked 2027-01-02: Vitest 5 documentation (expect, CLI, config) and the npm registry. The examples gave the same answers in the real Vitest 5.0.3.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('اختبار له قيمة', 'A test that is worth something'),
  goal: B('تفصل القرار عن التنفيذ كي يُختبر، وتُدخل الساعة والحظ من الباب، وتفحص السلوك لا الداخل، وتتأكد أن اختبارك يلاحظ الخطأ، وتحوّل كل شكوى إلى اختبار.',
        'You keep the decision apart from the doing so that it can be tested, let the clock and chance in by the door, check behaviour and not the inside, make sure that your test notices a mistake, and turn each complaint into a test.'),
  learn: [
    L(B('القرار وحده، والتنفيذ وحده', 'The decision apart, and the doing apart'),
      B('تريد هدى أن يرسل البرنامج تذكيراً لكل طلب دُفع ولم يُشحن منذ يومين. كتب عمر دالة واحدة: تقرأ الطلبات من الشبكة، وتنظر إلى الساعة، وتقرر، وترسل رسالة. كيف تختبرها؟ تحتاج إلى خادم، وطلب عمره يومان، ورقم هاتف حقيقي. فلم يختبرها أحد.\n\n**الصعوبة ليست في الاختبار، بل في شكل الكود.** كل ما يهم هنا سؤال واحد: أي طلبات متأخرة؟ وهذا لا يحتاج إلى شبكة. فاقسم البرنامج اثنين:\n\n| | **القلب** | **القشرة** |\n|---|---|---|\n| ماذا يفعل | يقرر ويحسب | يقرأ ويكتب ويرسل |\n| من أين بياناته | من الأقواس فقط | من الشبكة والملفات والساعة |\n| كم فيه من `if` | كلها | لا شيء تقريباً |\n| كيف نختبره | بعشرات الاختبارات، في أجزاء من الثانية | بتجربة أو اثنتين (اليوم الخامس) |\n\n**كيف تقسم دالة موجودة؟** ضع علامة على كل سطر فيه `fetch` أو ملف أو `new Date()` أو `console.log`. ما بقي هو القلب. انقله إلى دالة تأخذ ما تحتاج إليه وتعيد **ماذا يجب أن يحدث**، لا أن تفعله. ثم تبقى القشرة ثلاثة أسطر: اقرأ، اسأل القلب، نفّذ.\n\nفي المثال ملف القشرة `job.js` موجود كي تراه، ولا يلمسه أي اختبار. وفيه سطر لكل خطوة، فلا مكان يختبئ فيه خطأ.',
        'Huda wants the program to send a reminder for every order that was paid and has not been shipped for two days. Omar wrote one function: it reads the orders from the network, looks at the clock, decides, and sends a message. How do you test it? You need a server, an order that is two days old, and a real phone number. So nobody tested it.\n\n**The difficulty is not in the testing but in the shape of the code.** All that matters here is one question: which orders are late? And that needs no network. So split the program in two:\n\n| | **The core** | **The shell** |\n|---|---|---|\n| What it does | decides and calculates | reads, writes and sends |\n| Where its data comes from | only from the brackets | the network, files, the clock |\n| How many `if`s are in it | all of them | hardly any |\n| How we test it | with dozens of tests, in a fraction of a second | with one or two trials (day 5) |\n\n**How do you split a function that is there already?** Put a mark on every line with `fetch`, a file, `new Date()` or `console.log`. What remains is the core. Move it into a function that takes what it needs, and returns **what should happen**, without doing it. Then three lines are left for the shell: read, ask the core, do it.\n\nIn the example the shell, `job.js`, is there for you to see, and no test touches it. It has one line for each step, so there is no place for a mistake to hide.'),
      `// late.js
const DAY = 24 * 60 * 60 * 1000;
export function lateOrders(orders, now) {
  return orders.filter((order) => !order.sentAt && now - Date.parse(order.paidAt) >= 2 * DAY);
}
export function reminder(order) {
  return { to: order.phone, text: \`Order \${order.id} is on its way to you soon. Sorry for the wait!\` };
}

// job.js
import { lateOrders, reminder } from "./late.js";
export async function remindAll(send) {
  const orders = await (await fetch("https://shop.example/orders")).json();
  for (const order of lateOrders(orders, Date.now())) await send(reminder(order));
}

// late.test.js
import { expect, it } from "vitest";
import { lateOrders, reminder } from "./late.js";

const now = Date.parse("2027-01-10T12:00:00Z");
const paid = (paidAt, more) => ({ id: "MK-1042", phone: "0500000001", paidAt, ...more });

it("is late after exactly two days", () => {
  expect(lateOrders([paid("2027-01-08T12:00:00Z")], now)).toHaveLength(1);
});
it("is not late one second before that", () => {
  expect(lateOrders([paid("2027-01-08T12:00:01Z")], now)).toEqual([]);
});
it("leaves out what was sent", () => {
  expect(lateOrders([paid("2027-01-01T12:00:00Z", { sentAt: "2027-01-02T08:00:00Z" })], now)).toEqual([]);
});
it("writes to the customer of the order", () => {
  expect(reminder(paid("2027-01-08T12:00:00Z"))).toMatchObject({ to: "0500000001", text: expect.stringContaining("MK-1042") });
});`,
      B('اختبر أحدهم الدالة الكبيرة على الخادم الحقيقي «مرة واحدة فقط». فوصل التذكير إلى 214 زبوناً في منتصف الليل.', 'Somebody tested the big function against the real server, “just this once”. The reminder reached 214 customers in the middle of the night.'), { run: 'test' }),
    L(B('الساعة والحظ يدخلان من الباب', 'The clock and chance come in by the door'),
      B('كتبت نور اختباراً في العاشرة صباحاً: ‏`expect(greeting("Reem")).toBe("Good morning, Reem")`. أخضر. وبعد الظهر شغّله سامي: أحمر. لم يتغير حرف.\n\nهذا اسمه **flaky**: اختبار يتغير لونه دون أن يتغير الكود. وهو أسوأ من عدم وجوده، لأن الناس يتعلمون منه أن يقولوا «أعد التشغيل وسيخضرّ». ويوم يكون الأحمر حقيقياً يعيدون التشغيل أيضاً.\n\n**أسبابه أربعة**، وكلها شيء يدخل من النافذة لا من الباب:\n\n- **الساعة:** ‏`new Date()` داخل الدالة، والمنطقة الزمنية للجهاز.\n- **الحظ:** ‏`Math.random()` داخلها.\n- **الترتيب:** اختبار ترك شيئاً بعده، والذي يليه يعتمد عليه.\n- **الخارج:** شبكة، أو انتظار «نصف ثانية ستكفي».\n\n**والحل للأولين تعرفه منذ الأسبوع 6:** مرّرهما. وبقيمة افتراضية لا يتغير شيء على من ينادي الدالة كل يوم:\n\n```js\nexport function greeting(name, now = new Date()) { … }\nexport function couponCode(random = Math.random) { … }\n```\n\nلاحظ الفرق: الساعة **قيمة**، والحظ **دالة** نمررها دون أقواس، لأننا سنناديها مرات.\n\nوالآن يستطيع الاختبار أن يجعل الساعة 11:59، وأن يجعل الحظ في أقصى طرفيه: ‏`0`، و`0.9999`. وعند الطرف الثاني بالذات يظهر خطأ «حرف ناقص» الذي قد تنتظره سنة بالتجربة.\n\nواختر في الاختبار تاريخاً ثابتاً مكتوباً، لا «اليوم». فاختبار فيه «اليوم» يفشل في آخر يوم من الشهر.',
        'Noor wrote a test at ten in the morning: `expect(greeting("Reem")).toBe("Good morning, Reem")`. Green. In the afternoon Sami ran it: red. Not one character had changed.\n\nThis is called **flaky**: a test that changes colour when the code does not. It is worse than having none, because it teaches people to say “run it again, and it will be green”. On the day when the red is real, they run it again too.\n\n**There are four causes**, and each of them is something that comes in by the window and not by the door:\n\n- **The clock:** a `new Date()` inside the function, and the time zone of the computer.\n- **Chance:** a `Math.random()` inside it.\n- **The order:** one test left something behind, and the next one depends on it.\n- **The outside:** a network, or waiting because “half a second will do”.\n\n**You have known the remedy for the first two since week 6:** pass them in. With a default value nothing changes for those who call the function every day:\n\n```js\nexport function greeting(name, now = new Date()) { … }\nexport function couponCode(random = Math.random) { … }\n```\n\nNotice the difference: the clock is a **value**, and chance is a **function**, which we pass without brackets, since we are going to call it several times.\n\nNow the test can make it 11:59, and it can push chance to both of its ends: `0`, and `0.9999`. It is at that second end that the “one letter is missing” mistake shows, for which you might wait a year by trying.\n\nAnd in a test choose a fixed date, written out, and not “today”. A test with “today” in it fails on the last day of some month.'),
      `// shop.js
export function greeting(name, now = new Date()) {
  return (now.getHours() < 12 ? "Good morning, " : "Good evening, ") + name;
}
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";     // without O and 0, I, L and 1
export function couponCode(random = Math.random) {
  let code = "MK-";
  for (let i = 0; i < 4; i++) code += LETTERS[Math.floor(random() * LETTERS.length)];
  return code;
}

// shop.test.js
import { expect, it } from "vitest";
import { couponCode, greeting } from "./shop.js";

it.each([
  [11, 59, "Good morning, Reem"],
  [12, 0, "Good evening, Reem"],
])("greets at %i:%i", (hour, minute, want) => {
  expect(greeting("Reem", new Date(2027, 0, 10, hour, minute))).toBe(want);
});
it("uses the first letter when chance gives 0", () => {
  expect(couponCode(() => 0)).toBe("MK-AAAA");
});
it("uses the last one at the other end, and nothing beyond it", () => {
  expect(couponCode(() => 0.9999)).toBe("MK-9999");
});
it("takes a new number for each letter", () => {
  const numbers = [0, 0.5, 0, 0.5];
  expect(couponCode(() => numbers.shift())).toBe("MK-ASAS");
});
it("works without help too", () => {
  expect(couponCode()).toMatch(/^MK-[A-Z2-9]{4}$/);
});`,
      B('بقي اختبار «عرض نهاية الشهر» أخضر من فبراير إلى ديسمبر. ثم احمرّ في 31 ديسمبر وعطّل النشر ليلة العرض نفسه. كان يستعمل «اليوم زائد واحد».', 'The test for the “end of the month offer” was green from February to December. Then it went red on 31 December, and blocked publishing on the night of the offer itself. It used “today plus one”.'), { run: 'test' }),
    L(B('افحص السلوك، لا الداخل', 'Check the behaviour, not the inside'),
      B('كانت السلة تحفظ أسطرها في قائمة. جعلتها سارة `Map` كي يزيد العدد بدل أن يتكرر السطر. جرّبت الصفحة: كل شيء سليم. وشغّلت الاختبارات: تسعة عشر حمراء.\n\nلم ينكسر شيء. الاختبارات كانت تنظر **داخل** السلة: ‏`cart.lines[0].name`. والداخل ملك من يكتب السلة، وله أن يغيّره متى شاء.\n\n**اسأل: من يستعمل هذا الشيء، وماذا يرى؟** من يستعمل السلة يضيف، ويقرأ المجموع، ويقرأ النص. فافحص هذه:\n\n- **ما يعود** من الدالة.\n- **ما يتغير** ويُرى من الباب نفسه: أضفت، فزاد المجموع.\n- **ما يخرج** إلى غيرك: رسالة أُرسلت، سطر كُتب.\n\nولا تفحص اسم متغير في الداخل، ولا ترتيب الدوال المساعدة، ولا كم مرة نودي شيء لا يراه أحد.\n\n**وكيف تعرف أن اختبارك من النوع الجيد؟** سؤالان:\n\n1. لو أعدت كتابة الداخل كله وبقي السلوك، فهل يبقى أخضر؟ **يجب نعم.**\n2. لو انكسر السلوك وبقي الداخل كما هو، فهل يحمرّ؟ **يجب نعم.**\n\nالاختبار الذي يجيب بلا عن الأول يعاقبك على التحسين. والذي يجيب بلا عن الثاني لا فائدة منه.\n\nولا تصدّر دالة داخلية كي تختبرها فقط. اختبرها من خلال الباب. وإن كان ذلك صعباً لأن فيها الكثير، فهي تستحق ملفاً وباباً خاصين بها.',
        'The cart used to keep its lines in a list. Sara turned it into a `Map`, so that the number goes up and the line does not repeat. She tried the page: all is well. She ran the tests: nineteen are red.\n\nNothing was broken. The tests were looking **inside** the cart: `cart.lines[0].name`. And the inside belongs to whoever writes the cart, who may change it at any time.\n\n**Ask: who uses this thing, and what do they see?** Whoever uses the cart adds to it, reads the total, and reads the text. So check these:\n\n- **What comes back** from the function.\n- **What changes**, as seen through the same door: you added something, and the total went up.\n- **What goes out** to others: a message was sent, a line was written.\n\nDo not check the name of a variable inside, or the order of the helper functions, or how many times something was called that nobody sees.\n\n**How do you know that your test is one of the good ones?** Two questions:\n\n1. If you wrote the inside anew and the behaviour stayed, would it stay green? **It has to be yes.**\n2. If the behaviour broke and the inside stayed as it is, would it go red? **It has to be yes.**\n\nA test that says no to the first one punishes you for improving things. One that says no to the second is of no use.\n\nAnd do not export a function from the inside just to test it. Test it through the door. If that is hard because there is so much in it, then it deserves a file and a door of its own.'),
      `// cart.js
export function makeCart() {
  const lines = new Map();                          // it was a list until last week
  return {
    lines,
    add(name, price, bags = 1) {
      lines.set(name, { price, bags: (lines.get(name)?.bags ?? 0) + bags });
    },
    total() {
      let sum = 0;
      for (const line of lines.values()) sum += line.price * line.bags;
      return sum;
    },
    text() {
      return [...lines].map(([name, line]) => \`\${line.bags} × \${name}\`).join(", ");
    },
  };
}

// cart.test.js
import { expect, it } from "vitest";
import { makeCart } from "./cart.js";

it("looks inside (red, though nothing is broken)", () => {
  const cart = makeCart();
  cart.add("Decaf", 28);
  expect(cart.lines[0].name).toBe("Decaf");
});
it("adds up what was put in", () => {
  const cart = makeCart();
  cart.add("Decaf", 28, 2);
  cart.add("House blend", 25);
  expect(cart.total()).toBe(81);
});
it("counts the same coffee on one line", () => {
  const cart = makeCart();
  cart.add("Decaf", 28);
  cart.add("Decaf", 28);
  expect(cart.text()).toBe("2 × Decaf");
});`,
      B('بعد ثلاث مرات كهذه قال الفريق: «الاختبارات تعطّلنا»، وحذفوها. لم تكن المشكلة في الاختبارات، بل في المكان الذي تنظر إليه.', 'After three times like this the team said “the tests are holding us up”, and deleted them. The trouble was not with having tests, but with where they were looking.'), { run: 'test', err: 1 }),
    L(B('هل سيلاحظ؟', 'Would it notice?'),
      B('اختبار أخضر يقول أحد أمرين: الكود سليم، أو **الاختبار لا يرى شيئاً**. واللون واحد.\n\nانظر إلى المثال. الضريبة في السعودية 15%، والكود يحسب 5%. وفوقه أربعة اختبارات خضراء. هذه عيوبها، وستراها كثيراً، خاصة في اختبارات كتبها برنامج ذكاء اصطناعي على عجل:\n\n1. **سؤال لا يهم:** «هل هو رقم؟». نعم، والرقم خطأ.\n2. **الحساب نفسه مرتين:** المتوقع منسوخ من الكود، فالخطأ فيهما معاً. اكتب **القيمة** التي حسبتها بيدك: 115.\n3. **حلقة لا تدخل:** المرشّح لم يجد شيئاً، فلم يُفحص شيء.\n4. **‏`try` يبلع الفشل:** ‏`expect` ترمي خطأ حين تفشل، و`catch` أمسكته.\n\n**كيف تتأكد من اختبار كتبته؟ أفسد الكود عمداً.** غيّر 1.15 إلى 1.05، أو `>=` إلى `>`، أو احذف سطراً. إن بقي كل شيء أخضر فقد وجدت ثقباً. يأخذ هذا عشر ثوان، وهو ما تفعله تمارين هذا الأسبوع بك: كل تمرين يجرّب اختباراتك على نسخ فيها أخطاء.\n\nوهناك برامج تفعله بالآلة على المشروع كله، مثل **Stryker**: تغيّر علامة، وتشغّل الاختبارات، وتخبرك بكل تغيير لم يلاحظه أحد. اسم الطريقة mutation testing.\n\nوللعيب الثالث حماية جاهزة: ‏`expect.hasAssertions()` في أول الاختبار تجعله يفشل إن لم تعمل أي `expect`. ولجعلها قاعدة للمشروع كله: ‏`expect: { requireAssertions: true }` في إعدادات Vitest.',
        'A green test says one of two things: the code is right, or **the test sees nothing**. The colour is the same.\n\nLook at the example. The tax in Saudi Arabia is 15%, and the code takes 5%. Above it there are four green tests. These are their faults, and you will meet them often, above all in tests that an AI program wrote in a hurry:\n\n1. **A question that does not matter:** “is it a number?” Yes, and the number is wrong.\n2. **The same sum twice:** what is expected was copied from the code, so the mistake is in both. Write the **value** that you worked out by hand: 115.\n3. **A loop that is never entered:** the filter found nothing, so nothing was checked.\n4. **A `try` that swallows the failure:** `expect` throws an error when it fails, and the `catch` caught it.\n\n**How do you make sure of a test that you wrote? Spoil the code on purpose.** Change 1.15 into 1.05, or `>=` into `>`, or take a line out. If everything stays green, you have found a hole. It takes ten seconds, and it is what the exercises of this week do to you: each of them tries your tests on versions with mistakes in them.\n\nThere are programs that do this by machine for a whole project, such as **Stryker**: it changes one sign, runs the tests, and tells you of each change that nobody noticed. The method is called mutation testing.\n\nAnd for the third fault there is ready protection: `expect.hasAssertions()` at the beginning of a test makes it fail when no `expect` has run. To make that a rule for the whole project: `expect: { requireAssertions: true }` in the settings of Vitest.'),
      `// vat.js
export function withVat(price) {
  return Math.round(price * 1.05 * 100) / 100;      // wrong: it should be 1.15
}

// vat.test.js
import { expect, it } from "vitest";
import { withVat } from "./vat.js";

it("1. gives a number", () => {
  expect(typeof withVat(100)).toBe("number");
});
it("2. gives the right sum", () => {
  expect(withVat(100)).toBe(Math.round(100 * 1.05 * 100) / 100);
});
it("3. is right for every dear thing", () => {
  const prices = [25, 28, 30];
  for (const price of prices.filter((p) => p > 400)) expect(withVat(price)).toBe(price * 1.15);
});
it("4. adds fifteen percent", () => {
  try {
    expect(withVat(100)).toBe(115);
  } catch (error) {
    console.log("something is odd here");
  }
});
it("5. makes 115 out of 100", () => {
  expect(withVat(100)).toBe(115);
});`,
      B('مشروع فيه 400 اختبار أخضر. حذف أحدهم جسم دالة الخصم كله للتجربة، فبقي 400 اختبار أخضر.', 'A project had 400 green tests. As a trial somebody deleted the whole body of the discount function, and 400 tests stayed green.'), { run: 'test', err: 1 }),
    L(B('الخطأ يصير اختباراً', 'A mistake becomes a test'),
      B('كتب أبو علي: «طلبت ماكينة بـ1,250.50 ريالاً، فخصمتم **ريالاً واحداً**». خبر جيد له، وسيئ لك. ماذا تفعل؟\n\nالطريق السريع: تجد السطر، وتصلحه، وتنشر. وبعد خمسة أشهر يعيد أحدهم كتابة الدالة، ويعود الخطأ، لأن لا شيء يتذكره.\n\n**الطريق الذي يبقى:**\n\n1. **اختبار أحمر أولاً.** اكتب اختباراً يعيد ما حدث للزبون: النص `"1,250.50"` يجب أن يصير 1250.5. إن كان أخضر فأنت لم تفهم الخطأ بعد.\n2. **أصلح** أقل ما يجعله أخضر.\n3. **شغّل الكل**، فربما كسر الإصلاح شيئاً آخر.\n4. **اتركه إلى الأبد**، وفي اسمه رقم الطلب.\n\nاسمه **regression test**: يمنع الرجوع إلى خطأ قديم. وهو أفضل اختبار في مشروعك، لأنه يحرس شيئاً انكسر **فعلاً**.\n\nوالمثال الآن عند الخطوة الأولى: أحمر. أصلح `amount` أنت.\n\n**ويمكن أن تبدأ بالأحمر في الكود الجديد أيضاً:** اكتب اختباراً لما لا يوجد بعد، ثم أقل كود يخضّره، ثم رتّب الكود والاختبارات تحرسك، ثم أعد. اسمه **TDD**، وإيقاعه: أحمر، أخضر، ترتيب. ينفع كثيراً حين تعرف الجواب ولا تعرف الطريق: حساب، أو قراءة نص. وينفع قليلاً وأنت ما زلت تجرّب كيف يجب أن يبدو الشيء.\n\n**ولا تختبر كل شيء.** ابدأ بما يكلّف خطؤه:\n\n| أولاً | أخيراً، أو لا داعي |\n|---|---|\n| المال والكميات | سطر ليس فيه قرار |\n| التواريخ والمناطق الزمنية | مكتبة غيرك: لها اختباراتها |\n| من يُسمح له بماذا | لون وشكل |\n| كل ما انكسر مرة | كود سترميه غداً |',
        'Abu Ali wrote: “I ordered a machine for 1,250.50 riyals, and you took **one riyal** from me.” Good news for the customer, and bad news for you. What do you do?\n\nThe fast way: you find the line, repair it and publish. Five months later somebody writes the function anew, and the mistake is back, as nothing remembers it.\n\n**The way that lasts:**\n\n1. **A red test first.** Write a test that repeats what happened to the customer: the text `"1,250.50"` has to become 1250.5. If it is green, you have not understood the mistake yet.\n2. **Repair** the least that makes it green.\n3. **Run them all**, since the repair may have broken something else.\n4. **Keep it for ever**, with the number of the order in its name.\n\nIt is called a **regression test**: it keeps you from going back to an old mistake. It is the best test in your project, because it guards something that **really** broke.\n\nThe example is at step one now: red. Repair `amount` yourself.\n\n**You can begin with red for new code too:** write a test for what does not exist yet, then the least code that makes it green, then tidy the code while the tests guard you, and again. It is called **TDD**, and its rhythm is: red, green, tidy. It helps a lot when you know the answer and not the way: a calculation, or reading a text. It helps little while you are still trying out how a thing should look.\n\n**And do not test everything.** Begin where a mistake is expensive:\n\n| First | Last, or no need |\n|---|---|\n| money and amounts | a line with no decision in it |\n| dates and time zones | somebody else\'s library: it has its own tests |\n| who is allowed to do what | colour and shape |\n| whatever broke once | code that you throw away tomorrow |'),
      `// amount.js
export function amount(text) {
  return Number.parseFloat(text);                   // stops at the first thing it does not know
}

// amount.test.js
import { expect, it } from "vitest";
import { amount } from "./amount.js";

it("reads a plain number", () => {
  expect(amount("92")).toBe(92);
});
it("reads a comma between the thousands (MK-1042 paid 1 riyal)", () => {
  expect(amount("1,250.50")).toBe(1250.5);
});
it("reads a number with the currency behind it", () => {
  expect(amount("92 SAR")).toBe(92);
});`,
      B('أصلح أحدهم الخطأ بـ`Number(text.replace(",", ""))` ونشر دون أن يشغّل بقية الاختبارات. صار `"92 SAR"` ‏`NaN`، وتوقف الدفع كله.', 'Somebody repaired it with `Number(text.replace(",", ""))`, and published without running the other tests. Now `"92 SAR"` was `NaN`, and no payment went through at all.'), { run: 'test', err: 1 })
  ],
  practice: [
    P('افتح برنامجاً كتبته من قبل، مثل بوابة الأسبوع 18 أو تقرير الليل. ضع علامة على كل سطر فيه شبكة أو ملف أو ساعة أو طباعة. كم `if` بقي بين هذه الأسطر؟', 'Open a program that you wrote earlier, such as the gateway of week 18 or the night report. Put a mark on every line with a network, a file, the clock or printing. How many `if`s are left between those lines?', 'كل `if` بين العلامات قرار يستحق أن يخرج إلى دالة في القلب.', 'Each `if` between the marks is a decision that deserves to move out into a function of the core.'),
    P('في المثال الثاني احذف `now` من أقواس `greeting` واكتب `const now = new Date();` في أول الدالة. شغّل.', 'In the second example take the `now` out of the brackets of `greeting`, and write `const now = new Date();` as its first line. Run it.', 'واحد من الاختبارين أحمر، وأيهما يتوقف على الساعة عندك الآن. هكذا يبدو flaky.', 'One of the two tests is red, and which one depends on the time where you are now. This is what flaky looks like.'),
    P('في المثال الثالث أصلح الاختبار الأحمر بحيث يفحص السلوك. ثم أعد السلة إلى قائمة في الداخل، ولا تلمس الاختبارات.', 'In the third example repair the red test so that it checks behaviour. Then turn the inside of the cart back into a list, without touching the tests.', 'كلها خضراء قبل التغيير وبعده: لم تعد تعرف ما في الداخل.', 'All of them are green before the change and after it: they no longer know what is inside.'),
    P('في المثال الرابع أضف `expect.hasAssertions();` أول سطر في الاختبار 3.', 'In the fourth example add `expect.hasAssertions();` as the first line of test 3.', 'صار أحمر: expected any number of assertion, but got none.', 'Now it is red: expected any number of assertion, but got none.'),
    P('في المثال الأخير أصلح `amount`. ابدأ بأول فكرة تخطر لك، وشغّل الاختبارات الثلاثة كلها في كل مرة.', 'In the last example repair `amount`. Begin with the first idea that comes to you, and run all three tests each time.', 'Tests 3 passed (3). والحل سطر واحد: احذف الفواصل كلها، ثم parseFloat.', 'Tests 3 passed (3). The solution is one line: take out all of the commas, and then parseFloat.'),
    P('خذ اختباراً كتبته أمس. أفسد الكود خمس مرات، كل مرة علامة واحدة، وعدّ كم مرة لاحظ. ثم أعد الكود كما كان.', 'Take a test that you wrote yesterday. Spoil the code five times, one sign at a time, and count how often it noticed. Then put the code back as it was.', 'خمسة من خمسة. وإلا فقد عرفت أي سطر ينقص جدولك.', 'Five out of five. If not, you know which row your table is missing.')
  ],
  drills: [
    V(B('طلب الإرجاع مقبول حتى 7 أيام بعد الوصول، لا أكثر، وفقط إن لم يُفتح الكيس. اكتب اختبارات تلاحظ النسخ الست الخاطئة. الساعة تدخل من الباب، فاختر أنت «الآن».', 'A return is accepted up to 7 days after the order arrived, not longer, and only if the bag was not opened. Write tests that notice the six wrong versions. The clock comes in by the door, so you choose what “now” is.'),
      `// returns.js
const DAY = 24 * 60 * 60 * 1000;
export function mayReturn(order, now) {
  if (order.opened) return false;
  if (!order.arrivedAt) return false;
  return now - Date.parse(order.arrivedAt) <= 7 * DAY;
}`, 'returns.test.js',
      `import { expect, it } from "vitest";
import { mayReturn } from "./returns.js";

const now = Date.parse("2027-01-10T12:00:00Z");

it("accepts a bag that came yesterday", () => {
  expect(mayReturn({ opened: false, arrivedAt: "2027-01-09T12:00:00Z" }, now)).toBe(true);
});`,
      [[B('يقبل كيساً مفتوحاً', 'an opened bag is accepted'), `if (order.opened) return false;`, ``],
       [B('يقبل ما لم يصل بعد', 'what has not arrived is accepted'), `if (!order.arrivedAt) return false;`, `if (!order.arrivedAt) return true;`],
       [B('المهلة 14 يوماً', 'the limit is 14 days'), `7 * DAY`, `14 * DAY`],
       [B('يرفض بعد 7 أيام بالضبط', 'after exactly 7 days it is refused'), `<= 7`, `< 7`],
       [B('المهلة 6 أيام', 'the limit is 6 days'), `7 * DAY`, `6 * DAY`],
       [B('يقبل الثانية الأولى بعد المهلة', 'the first second after the limit is accepted'), `<= 7 * DAY`, `< 7 * DAY + 2000`]],
      [B('‏7 أيام بالضبط قبل «الآن» هي ‎2027-01-03T12:00:00Z‎.', 'Exactly 7 days before “now” is 2027-01-03T12:00:00Z.'), B('والثانية التي قبلها متأخرة: ‎2027-01-03T11:59:59Z‎.', 'And one second earlier is too late: 2027-01-03T11:59:59Z.'), B('طلب دون `arrivedAt` لم يصل بعد.', 'An order without an `arrivedAt` has not arrived yet.')],
      `import { expect, it } from "vitest";
import { mayReturn } from "./returns.js";

const now = Date.parse("2027-01-10T12:00:00Z");

it("accepts it after exactly seven days", () => {
  expect(mayReturn({ opened: false, arrivedAt: "2027-01-03T12:00:00Z" }, now)).toBe(true);
});
it("refuses it one second later", () => {
  expect(mayReturn({ opened: false, arrivedAt: "2027-01-03T11:59:59Z" }, now)).toBe(false);
});
it("refuses an opened bag", () => {
  expect(mayReturn({ opened: true, arrivedAt: "2027-01-09T12:00:00Z" }, now)).toBe(false);
});
it("refuses what has not arrived", () => {
  expect(mayReturn({ opened: false }, now)).toBe(false);
});`),
    V(B('هذه الدالة تقرأ الساعة بنفسها، فلا يستطيع أحد اختبارها. الاختبارات جاهزة: غيّر الدالة حتى تمر، وتبقى تعمل لمن يناديها دون شيء.', 'This function reads the clock itself, so nobody can test it. The tests are ready: change the function until they pass, and so that it still works for those who call it with nothing.'),
      `// open.test.js
import { expect, it } from "vitest";
import { isOpen } from "./open.js";

it.each([
  ["Sunday 7:59", new Date(2027, 0, 10, 7, 59), false],
  ["Sunday 8:00", new Date(2027, 0, 10, 8, 0), true],
  ["Sunday 22:59", new Date(2027, 0, 10, 22, 59), true],
  ["Sunday 23:00", new Date(2027, 0, 10, 23, 0), false],
  ["Friday 15:59", new Date(2027, 0, 8, 15, 59), false],
  ["Friday 16:00", new Date(2027, 0, 8, 16, 0), true],
])("%s", (name, now, want) => {
  expect(isOpen(now)).toBe(want);
});
it("needs no date from those who ask about now", () => {
  expect(typeof isOpen()).toBe("boolean");
});`, 'open.js',
      `export function isOpen() {
  const hour = new Date().getHours();
  return hour >= 8 && hour <= 23;
}`,
      null,
      [B('قيمة افتراضية في الأقواس: ‏`now = new Date()`.', 'A default value in the brackets: `now = new Date()`.'), B('في الساعة 22:59 تعيد `getHours()` ‏22، وفي 23:00 تعيد 23.', 'At 22:59 `getHours()` gives 22, and at 23:00 it gives 23.'), B('‏`getDay()` يوم الجمعة 5، وفيه يبدأ العمل 16.', 'On a Friday `getDay()` is 5, and then the shop opens at 16.')],
      `export function isOpen(now = new Date()) {
  const from = now.getDay() === 5 ? 16 : 8;
  return now.getHours() >= from && now.getHours() < 23;
}`),
    V(B('ثلاثة اختبارات خضراء لا ترى شيئاً، وفي الكود خمسة أخطاء لا يلاحظها أحد. أصلح الاختبارات الثلاثة.', 'Three green tests that see nothing, and five mistakes in the code that nobody notices. Repair the three tests.'),
      `// points.js
export function points(order) {
  if (order.cancelled) return 0;
  const base = Math.floor(order.total / 10);
  return order.member ? base * 2 : base;
}`, 'points.test.js',
      `import { expect, it } from "vitest";
import { points } from "./points.js";

it("gives one point for ten riyals", () => {
  const order = { total: 95 };
  expect(points(order)).toBe(points(order));
});
it("gives members the double", () => {
  const orders = [{ total: 95, member: true }];
  for (const order of orders.filter((o) => o.total > 100)) expect(points(order)).toBe(18);
});
it("gives nothing for a cancelled order", () => {
  expect(points({ total: 95, cancelled: true })).toBeDefined();
});`,
      [[B('تقرّب إلى أعلى', 'it rounds upwards'), `Math.floor`, `Math.ceil`],
       [B('نقطة لكل ريال', 'one point for each riyal'), `order.total / 10`, `order.total`],
       [B('العضو لا يأخذ الضعف', 'members do not get the double'), `base * 2`, `base`],
       [B('الكل يأخذ الضعف', 'everybody gets the double'), `order.member ? base * 2 : base`, `base * 2`],
       [B('الملغى يأخذ نقاطاً', 'a cancelled order gets points'), `return 0;`, `return 5;`]],
      [B('اكتب القيمة التي حسبتها بيدك: من 95 ريالاً 9 نقاط.', 'Write the value that you worked out by hand: 95 riyals give 9 points.'), B('الحلقة لا تدخل، لأن 95 ليست فوق 100. لا تحتاج إلى حلقة.', 'The loop is never entered, since 95 is not above 100. You need no loop.'), B('‏`toBeDefined` صحيحة لأي رقم. والمطلوب صفر.', '`toBeDefined` is true for any number. What we want is zero.')],
      `import { expect, it } from "vitest";
import { points } from "./points.js";

it("gives one point for ten riyals", () => {
  expect(points({ total: 95 })).toBe(9);
});
it("gives members the double", () => {
  expect(points({ total: 95, member: true })).toBe(18);
});
it("gives nothing for a cancelled order", () => {
  expect(points({ total: 95, cancelled: true })).toBe(0);
});`),
    V(B('‏`pickWinner` تختار اسماً بالحظ لهدية الأسبوع. الحظ يدخل من الباب، فتستطيع أن تقرر أنت ما يقوله. اكتب اختبارات تلاحظ النسخ الأربع.', '`pickWinner` picks a name by chance for the present of the week. Chance comes in by the door, so you decide what it says. Write tests that notice the four versions.'),
      `// winner.js
export function pickWinner(names, random = Math.random) {
  if (names.length === 0) return null;
  return names[Math.floor(random() * names.length)];
}`, 'winner.test.js',
      `import { expect, it } from "vitest";
import { pickWinner } from "./winner.js";

const names = ["Reem", "Fahad", "Maha"];

it("picks one of the names", () => {
  expect(names).toContain(pickWinner(names, () => 0));
});`,
      [[B('الأخير لا يفوز أبداً', 'the last one never wins'), `* names.length)`, `* (names.length - 1))`],
       [B('يفوز الأول دائماً', 'the first one always wins'), `Math.floor(random() * names.length)`, `0`],
       [B('قد يعيد undefined', 'it may return undefined'), `Math.floor(`, `Math.round(`],
       [B('القائمة الفارغة تعيد undefined', 'an empty list returns undefined'), `return null`, `return undefined`]],
      [B('‏`() => 0.99` تعني آخر اسم.', '`() => 0.99` means the last name.'), B('والوسط: ‏`() => 0.5`.', 'And the middle one: `() => 0.5`.'), B('والقائمة الفارغة: ‏`toBeNull()`.', 'And the empty list: `toBeNull()`.')],
      `import { expect, it } from "vitest";
import { pickWinner } from "./winner.js";

const names = ["Reem", "Fahad", "Maha"];

it.each([[0, "Reem"], [0.5, "Fahad"], [0.99, "Maha"]])("with chance at %f it is %s", (chance, want) => {
  expect(pickWinner(names, () => chance)).toBe(want);
});
it("has no winner when nobody takes part", () => {
  expect(pickWinner([])).toBeNull();
});`),
    V(B('ثلاث شكاوى وصلت هذا الشهر، والكود مُصلح الآن. اكتب اختباراً لكل شكوى كي لا تعود:\n\n1. «كتبت الكوبون بحروف صغيرة فرفضه.»\n2. «استعملت الكوبون وقيمة طلبي 20 ريالاً، فصار المجموع ‎-10‎!»\n3. «بقيت مسافة بعد الكوبون حين نسخته، فلم يعمل.»', 'Three complaints came in this month, and the code is repaired by now. Write a test for each complaint, so that it never returns:\n\n1. “I typed the coupon in small letters, and it was refused.”\n2. “I used the coupon on an order of 20 riyals, and the total became -10!”\n3. “There was a space after the coupon when I copied it, and it did not work.”'),
      `// coupon.js
const COUPONS = { WELCOME: 30, YEMEN: 15 };
export function useCoupon(total, code) {
  const off = COUPONS[code.trim().toUpperCase()] ?? 0;
  return Math.max(0, total - off);
}`, 'coupon.test.js',
      `import { expect, it } from "vitest";
import { useCoupon } from "./coupon.js";

it("takes thirty riyals off", () => {
  expect(useCoupon(100, "WELCOME")).toBe(70);
});`,
      [[B('الشكوى 1: حروف صغيرة', 'complaint 1: small letters'), `.toUpperCase()`, ``],
       [B('الشكوى 2: مجموع تحت الصفر', 'complaint 2: a total below zero'), `Math.max(0, total - off)`, `total - off`],
       [B('الشكوى 3: مسافة بعد الكوبون', 'complaint 3: a space after the coupon'), `.trim()`, ``]],
      [B('أعد ما فعله الزبون حرفياً: ‏`useCoupon(100, "welcome")`.', 'Repeat exactly what the customer did: `useCoupon(100, "welcome")`.'), B('في الثانية: المجموع 20 والخصم 30، فالجواب 0.', 'In the second one the total is 20 and the discount 30, so the answer is 0.')],
      `import { expect, it } from "vitest";
import { useCoupon } from "./coupon.js";

it("takes small letters as well", () => {
  expect(useCoupon(100, "welcome")).toBe(70);
});
it("never goes below zero", () => {
  expect(useCoupon(20, "WELCOME")).toBe(0);
});
it("forgives a space that was copied along", () => {
  expect(useCoupon(100, "WELCOME ")).toBe(70);
});`)
  ],
  code: [
    C(B('قلب يقرر وقشرة تنفّذ: هيكل تبدأ منه', 'A core that decides and a shell that does: a skeleton to begin with'), `// plan.js
// the core: data in, decisions out
export function planNight(stock, now) {
  const jobs = [];
  for (const item of stock) {
    if (item.bags === 0) jobs.push({ do: "hide", name: item.name });
    else if (item.bags < item.min) jobs.push({ do: "order", name: item.name, bags: item.min * 2 - item.bags });
  }
  if (now.getDay() === 0) jobs.push({ do: "report" });
  return jobs;
}

// run.js
// the shell: no if, only reading and doing
import { planNight } from "./plan.js";
export async function runNight({ readStock, doers, now = new Date() }) {
  for (const job of planNight(await readStock(), now)) await doers[job.do](job);
}

// plan.test.js
import { expect, it } from "vitest";
import { planNight } from "./plan.js";

const sunday = new Date(2027, 0, 10), monday = new Date(2027, 0, 11);

it("hides what is gone, and orders what is low", () => {
  const stock = [{ name: "Decaf", bags: 0, min: 10 }, { name: "House blend", bags: 4, min: 10 }, { name: "Mug", bags: 10, min: 10 }];
  expect(planNight(stock, monday)).toEqual([
    { do: "hide", name: "Decaf" },
    { do: "order", name: "House blend", bags: 16 },
  ]);
});
it("writes the report on Sundays only", () => {
  expect(planNight([], sunday)).toEqual([{ do: "report" }]);
  expect(planNight([], monday)).toEqual([]);
});`, { run: 'test' })
  ],
  words: [
    W('pure core', 'الجزء الذي يقرر ويحسب ولا يلمس الخارج', 'the part that decides and calculates, and touches nothing outside', 'lateOrders(orders, now)'),
    W('dependency injection', 'أن تعطي الدالة ما تحتاج إليه بدل أن تأتي به هي', 'giving a function what it needs, so that it does not fetch it itself', 'greeting("Reem", new Date(2027, 0, 10, 11, 59));'),
    W('flaky test', 'اختبار يتغير لونه دون أن يتغير الكود', 'a test that changes colour when the code has not changed', 'expect(greeting("Reem")).toBe("Good morning, Reem"); // red after noon'),
    W('regression test', 'اختبار يحرس خطأ أُصلح كي لا يعود', 'a test that guards a repaired mistake, so that it does not come back', 'it("reads a comma between the thousands (MK-1042)", …);'),
    W('TDD', 'أن تكتب الاختبار قبل الكود: أحمر، أخضر، ترتيب', 'writing the test before the code: red, green, tidy', 'red → green → tidy → red → …'),
    W('mutation testing', 'إفساد الكود عمداً لمعرفة هل تلاحظ الاختبارات', 'spoiling the code on purpose, to learn whether the tests notice', '>=  →  >   survived: no test noticed')
  ],
  read: [
    R('Vitest: expect.hasAssertions', 'https://vitest.dev/api/expect.html#expect-hasassertions', 'حماية من اختبار لا يفحص شيئاً', 'Protection against a test that checks nothing'),
    R('Stryker: what is mutation testing?', 'https://stryker-mutator.io/docs/', 'برنامج يفسد الكود بدلاً منك ويعدّ ما لم يُلاحظ', 'A program that spoils the code for you, and counts what nobody noticed')
  ],
  challenge: B('خذ قراراً من برنامج الأسبوع 18 (البوابة) أو 21 (تقرير الليل) ما زال مختلطاً بالشبكة أو الساعة. أخرجه إلى دالة في ملف وحدها، واكتب له خمسة اختبارات، ثم أفسد الدالة ثلاث مرات وتأكد أن كل مرة لوحظت.',
        'Take a decision from the program of week 18 (the gateway) or 21 (the night report) that is still mixed up with the network or the clock. Move it out into a function in a file of its own, write five tests for it, and then spoil the function three times and make sure that it was noticed each time.'),
  quiz: [
    Q(B('دالة تقرأ الطلبات من الشبكة وتقرر أيها متأخر وترسل رسائل. ما أول خطوة لاختبارها؟', 'A function reads the orders from the network, decides which are late, and sends messages. What is the first step towards testing it?'), [
      B('أُخرج القرار إلى دالة تأخذ الطلبات والوقت', 'Move the decision into a function that takes the orders and the time'),
      B('أشغّلها على الخادم الحقيقي مرة واحدة ليلاً', 'Run it against the real server, once, at night'),
      B('أكتب خادماً كاملاً يشبه الحقيقي تماماً', 'Write a whole server that is just like the real one'),
      B('أتركها، لأن ما فيه شبكة لا يُختبر أبداً', 'Leave it alone, since a function with a network in it can never be tested')
    ], B('القرار هو ما يخطئ، وهو لا يحتاج إلى شبكة. بعد إخراجه تبقى قشرة من ثلاثة أسطر بلا قرار.', 'It is the decision that goes wrong, and it needs no network. Once it has moved out, a shell of three lines without any decision is left.')),
    Q(B('اختبار أخضر صباحاً وأحمر مساءً، ولم يتغير الكود. ما أفضل علاج؟', 'A test is green in the morning and red in the evening, and the code has not changed. What is the best remedy?'), [
      B('أمرّر الوقت إلى الدالة وأثبّته في الاختبار', 'Pass the time to the function, and fix it in the test'),
      B('أعيد تشغيل الاختبارات حتى يخضرّ كله', 'Run the tests again until all of it is green'),
      B('أشغّل الاختبارات في الصباح فقط كل يوم', 'Run the tests only in the morning, every day'),
      B('أجعل الاختبار يقبل الجوابين معاً', 'Let the test accept both of the answers')
    ], B('السبب ساعة تدخل من النافذة. والاختبار الذي يقبل الجوابين لن يلاحظ أن الدالة تعكسهما.', 'The cause is a clock that comes in by the window. And a test that accepts both answers will not notice when the function swaps them.')),
    Q(B('أعدت ترتيب الكود من الداخل، والبرنامج يعمل كما كان، لكن اختبارات كثيرة احمرّت. ماذا يعني هذا غالباً؟', 'You tidied the inside of the code, and the program works as before, but many tests went red. What does this usually mean?'), [
      B('كانت تفحص الداخل بدل السلوك', 'They were checking the inside, and not the behaviour'),
      B('كان الترتيب خطأ، فيجب إرجاعه فوراً', 'The tidying was wrong, and has to be undone at once'),
      B('الاختبارات قديمة، فنحذفها كلها الآن', 'The tests are old, so we delete them all now'),
      B('يجب أن يبقى الكود كما كُتب أول مرة', 'Code should stay as it was first written')
    ], B('الاختبار الجيد يبقى أخضر ما دام السلوك باقياً. فانقل نظره إلى ما يعود من الدالة وما يراه من يستعملها.', 'A good test stays green as long as the behaviour stays. So move its eyes to what comes back from the function, and to what its users see.')),
    Q(B('كيف تعرف أن اختباراً أخضر يلاحظ فعلاً؟', 'How do you know that a green test really notices something?'), [
      B('أفسد الكود عمداً وأنظر هل يحمرّ', 'Spoil the code on purpose, and see whether it goes red'),
      B('أشغّله مرات كثيرة وأنظر هل يبقى أخضر', 'Run it many times in a row, and see whether it stays green'),
      B('أعدّ أسطره، فالطويل يلاحظ أكثر', 'Count its lines, since a long one notices more'),
      B('أقرأ اسمه، فالاسم يقول ما يفحصه', 'Read its name, since the name says what it checks')
    ], B('الأخضر وحده لا يفرّق بين كود سليم واختبار أعمى. أما إفساد علامة واحدة فيكشف ذلك في عشر ثوان.', 'Green alone does not tell sound code from a blind test. Spoiling a single sign shows it within ten seconds.')),
    Q(B('وصلت شكوى من زبون عن مجموع خاطئ. ما الترتيب الأفضل؟', 'A customer complains about a wrong total. Which order is best?'), [
      B('اختبار أحمر يعيد الشكوى، ثم الإصلاح', 'A red test that repeats the complaint, and then the repair'),
      B('الإصلاح والنشر، ثم اختبار إن بقي وقت', 'The repair and publishing, and then a test if there is time'),
      B('إصلاح السطر فقط، فالخطأ لن يتكرر', 'Just repairing the line, as it will not happen again'),
      B('اختبارات لكل الدوال الأخرى، ثم الإصلاح', 'Tests for all the other functions, and then the repair')
    ], B('الأحمر أولاً يثبت أنك فهمت الخطأ، ثم يثبت الأخضر أنك أصلحته، ثم يبقى الاختبار حارساً.', 'Red first proves that you have understood the mistake. Green then proves that you repaired it, and the test stays on as a guard.')),
    T(B('كم اختباراً نجح؟ اكتب سطر `Tests` من التقرير، مثل: ‏`2 passed (2)`.\n\n```js\nimport { expect, it } from "vitest";\nconst withVat = (price) => price * 1.05;            // wrong: it should be 1.15\n\nit("is right for dear things", () => {\n  for (const price of [25, 28].filter((p) => p > 400)) expect(withVat(price)).toBe(price * 1.15);\n});\n```', 'How many tests passed? Write what the `Tests` line of the report says, such as `2 passed (2)`.\n\n```js\nimport { expect, it } from "vitest";\nconst withVat = (price) => price * 1.05;            // wrong: it should be 1.15\n\nit("is right for dear things", () => {\n  for (const price of [25, 28].filter((p) => p > 400)) expect(withVat(price)).toBe(price * 1.15);\n});\n```'), ['1 passed (1)', '1 passed'], B('المرشّح لم يجد سعراً فوق 400، فلم تدخل الحلقة ولم تعمل أي expect. والاختبار الذي لا يفحص شيئاً أخضر.', 'The filter found no price above 400, so the loop was never entered and no expect ran. A test that checks nothing is green.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst LETTERS = "ABCD";\nfunction code(random = Math.random) {\n  return LETTERS[Math.floor(random() * LETTERS.length)] + LETTERS[Math.floor(random() * LETTERS.length)];\n}\nconst numbers = [0.99, 0.25];\nconsole.log(code(() => numbers.shift()));\n```', 'What is printed?\n\n```js\nconst LETTERS = "ABCD";\nfunction code(random = Math.random) {\n  return LETTERS[Math.floor(random() * LETTERS.length)] + LETTERS[Math.floor(random() * LETTERS.length)];\n}\nconst numbers = [0.99, 0.25];\nconsole.log(code(() => numbers.shift()));\n```'), ['DB'], B('‏0.99 ضرب 4 يقارب 3.96 فيصير 3 أي D، و0.25 ضرب 4 يساوي 1 أي B. حين تملك الحظ تعرف الجواب.', '0.99 times 4 is 3.96, which becomes 3, or D. And 0.25 times 4 is 1, or B. When you own chance, you know the answer.'), {}),
    T(B('ما الاسم المختصر لكتابة الاختبار قبل الكود؟ ثلاثة أحرف.', 'What is the short name for writing the test before the code? Three letters.'), ['TDD', 'tdd'], B('أحرفه الأولى من test-driven development، وإيقاعه أحمر ثم أخضر ثم ترتيب.', 'Its letters stand for test-driven development, and its rhythm is red, then green, then tidy.'), {}),
    O(B('جاءت شكوى عن خطأ. رتّب الطريق الذي يبقى.', 'A complaint about a mistake came in. Put the way that lasts in order.'), [
      B('اكتب اختباراً يعيد ما حدث للزبون', 'Write a test that repeats what happened to the customer'),
      B('تأكد أنه أحمر للسبب نفسه', 'Make sure that it is red, for that same reason'),
      B('أصلح أقل ما يجعله أخضر', 'Repair the least that makes it green'),
      B('شغّل كل الاختبارات الأخرى', 'Run all of the other tests'),
      B('انشر، واترك الاختبار في المشروع', 'Publish, and leave the test in the project')
    ], B('الأحمر قبل الإصلاح هو الدليل أن الاختبار يرى الخطأ. ومن يكتبه بعد الإصلاح لا يعرف هل كان سيلاحظ.', 'Red before the repair is the proof that the test sees the mistake. Whoever writes it after the repair does not know whether it would have noticed.'))
  ]
};
