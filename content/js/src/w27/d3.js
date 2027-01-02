// JavaScript week 27, day 3 — stand-ins: stub, spy and fake by hand, vi.fn, only at the border, the stand-in that lies and the contract test, vi.spyOn and cleaning up.
// Checked 2027-01-02: Vitest 5 documentation (vi, mocking guide, migration guide: clearMocks is on by default). The examples gave the same answers in the real Vitest 5.0.3.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بدائل تحل محل العالم', 'Stand-ins for the world'),
  goal: B('تختبر كوداً يرسل ويدفع ويسأل الشبكة دون أن يلمسها: ببدائل تسجّل وتفشل بالطلب، عند الحدود فقط، ومن أجوبة حقيقية، وتنظّف بعدك.',
        'You test code that sends, pays and asks the network without touching any of them: with stand-ins that record and that fail on demand, only at the border, taken from real answers, and you clean up after yourself.'),
  learn: [
    L(B('بديل مكان الحقيقي', 'A stand-in for the real thing'),
      B('أمس أخرجت القرار، وبقيت قشرة رقيقة: «أرسل رسالة التأكيد، إلا إذا لم يكن هناك رقم». هذا أيضاً قد ينكسر. لكن لا أحد يريد أن تصل رسالة إلى زبون كلما شغّل سامي الاختبارات.\n\nفي السينما يقفز من النافذة **بديل** يشبه الممثل من بعيد. وفي الاختبار كذلك: تمرّر إلى الدالة بديلاً مكان `send` الحقيقية. وهذا ممكن لأنها تدخل من الباب.\n\n**ثلاثة أنواع تكفيك:**\n\n| النوع | ماذا يفعل | متى |\n|---|---|---|\n| **stub** | يعيد جواباً أعددته | «ماذا لو قالت الخدمة 503؟» |\n| **spy** | يسجّل بماذا نودي | «هل أُرسلت رسالة واحدة، إلى الرقم الصحيح؟» |\n| **fake** | نسخة صغيرة تعمل فعلاً | متجر في `Map` بدل قاعدة بيانات |\n\nويقول الناس **mock** عن أي منها، فلا تنشغل بالاسم.\n\n**وكلها تُكتب بيدك في سطر.** انظر إلى المثال قبل أن تتعلم أي أداة:\n\n- المسجّل: قائمة، ودالة تضيف إليها.\n- الفاشل: ‏`async () => { throw new Error("503") }`.\n\nوهنا أكبر فائدة للبديل: **الفشل بالطلب**. لا تستطيع أن تقول لشركة الرسائل «تعطّلي الآن من فضلك». أما البديل فيتعطّل متى أردت، فتعرف ماذا يفعل برنامجك تلك الليلة قبل أن تأتي.',
        'Yesterday you moved the decision out, and a thin shell was left: “send the confirmation, unless there is no number”. That can break too. But nobody wants a message to reach a customer each time Sami runs the tests.\n\nIn the cinema it is a **stand-in** who jumps out of the window, someone who looks like the actor from far away. It is the same in a test: you pass the function a stand-in where the real `send` would go. And you can, since it comes in by the door.\n\n**Three kinds are enough for you:**\n\n| Kind | What it does | When |\n|---|---|---|\n| **stub** | returns an answer that you prepared | “what if the service says 503?” |\n| **spy** | writes down what it was called with | “was one message sent, and to the right number?” |\n| **fake** | a small version that really works | a shop kept in a `Map` in place of a database |\n\nPeople say **mock** for any of them, so do not worry about the name.\n\n**And you can write each of them by hand, in one line.** Look at the example before you learn any tool:\n\n- The one that records: a list, and a function that adds to it.\n- The one that fails: `async () => { throw new Error("503") }`.\n\nAnd here is the greatest use of a stand-in: **failure on demand**. You cannot say to the message company “please break down now”. A stand-in breaks down whenever you like. So you learn what your program does on that night before the night comes.'),
      `// confirm.js
export async function confirmOrder(order, send) {
  if (!order.phone) return "no phone";
  try {
    await send({ to: order.phone, text: \`Thank you! Order \${order.id} is confirmed.\` });
    return "sent";
  } catch {
    return "try later";
  }
}

// confirm.test.js
import { expect, it } from "vitest";
import { confirmOrder } from "./confirm.js";

const order = { id: "MK-1042", phone: "0500000001" };

it("sends one message to the customer", async () => {
  const sent = [];                                                  // a spy, by hand
  const answer = await confirmOrder(order, async (message) => { sent.push(message); });
  expect(answer).toBe("sent");
  expect(sent).toEqual([{ to: "0500000001", text: "Thank you! Order MK-1042 is confirmed." }]);
});
it("sends nothing when there is no number", async () => {
  const sent = [];
  expect(await confirmOrder({ id: "MK-1043" }, async (m) => { sent.push(m); })).toBe("no phone");
  expect(sent).toEqual([]);
});
it("says «try later» when the company is down", async () => {
  const send = async () => { throw new Error("503"); };             // a stub that fails
  expect(await confirmOrder(order, send)).toBe("try later");
});`,
      B('كان متغير «وضع التجربة» يمنع الإرسال في الاختبارات. نسيه أحدهم في الخادم الحقيقي، فلم تصل رسالة واحدة إلى أي زبون أسبوعاً. البديل الذي يدخل من الباب لا يُنسى في الداخل.', 'A “test mode” variable kept messages from going out during the tests. Somebody forgot it on the real server, and for a week not one message reached a customer. A stand-in that comes in by the door cannot be forgotten inside.'), { run: 'test' }),
    L(B('مسجّل جاهز: `vi.fn`', 'A ready recorder: `vi.fn`'),
      B('ما كتبته بيدك موجود جاهزاً: ‏`vi.fn()` دالة لا تفعل شيئاً، وتتذكر كل نداء.\n\n**تجهّزه:**\n\n| تريد أن | اكتب |\n|---|---|\n| يعيد قيمة | ‏`vi.fn().mockReturnValue(20)` |\n| يعيد وعداً بقيمة | ‏`vi.fn().mockResolvedValue({ id: 7 })` |\n| يفشل | ‏`vi.fn().mockRejectedValue(new Error("503"))` |\n| يفشل **مرة** ثم ينجح | أضف `Once` إلى الأول، ثم الثاني بعده |\n| يحسب شيئاً | ‏`vi.fn((price) => price * 2)` |\n\n**ثم تسأله:**\n\n| السؤال | اكتب |\n|---|---|\n| نودي بهذا؟ | ‏`toHaveBeenCalledWith("0500000001")` |\n| كم مرة؟ | ‏`toHaveBeenCalledTimes(2)` |\n| لم يُنادَ أبداً؟ | ‏`.not.toHaveBeenCalled()` |\n| بماذا بالضبط؟ | ‏`send.mock.calls`: قائمة النداءات، وكل نداء قائمة ما أُعطي |\n\nورسالة الفشل هي الفائدة على ما كتبته بيدك: تعرض كل نداء ومقارنته بما توقعته.\n\n**وانتبه إلى `toHaveBeenCalledWith`:** تنجح إن كان **أحد** النداءات هكذا. فرسالتان للزبون نفسه تنجحان معها. أضف العدد، أو استعمل `toHaveBeenCalledExactlyOnceWith`.\n\n**والسؤال «لم يُنادَ» ينساه أكثر الناس**، وهو غالباً أغلاها: لم يُحفظ الطلب **لأن** البطاقة رُفضت.',
        'What you wrote by hand exists ready-made: `vi.fn()` is a function that does nothing, and remembers every call.\n\n**You prepare it:**\n\n| You want it to | Write |\n|---|---|\n| return a value | `vi.fn().mockReturnValue(20)` |\n| return a promise of a value | `vi.fn().mockResolvedValue({ id: 7 })` |\n| fail | `vi.fn().mockRejectedValue(new Error("503"))` |\n| fail **once**, and then work | add `Once` to the first, and put the second after it |\n| work something out | `vi.fn((price) => price * 2)` |\n\n**And then you ask it:**\n\n| The question | Write |\n|---|---|\n| was it called with this? | `toHaveBeenCalledWith("0500000001")` |\n| how many times? | `toHaveBeenCalledTimes(2)` |\n| was it never called? | `.not.toHaveBeenCalled()` |\n| with what, exactly? | `send.mock.calls`: the list of calls, and each call is the list of what it was given |\n\nWhat you gain over your own version is the message of a failure: it shows each call, compared with what you expected.\n\n**And mind `toHaveBeenCalledWith`:** it passes if **one** of the calls was like that. So two messages to the same customer pass. Add the number, or use `toHaveBeenCalledExactlyOnceWith`.\n\n**Most people forget to ask “was it never called?”**, and that is often the dearest question of all: the order was not saved, **because** the card was refused.'),
      `// buy.js
export async function buy(order, { charge, save, send }) {
  const paid = await charge(order.total);
  if (!paid.ok) return { ok: false, reason: paid.reason };
  await save({ ...order, payment: paid.id });
  for (let attempt = 1; attempt <= 3; attempt++) {
    try { await send(order.phone, "Thank you!"); break; } catch { /* once more */ }
  }
  return { ok: true };
}

// buy.test.js
import { expect, it, vi } from "vitest";
import { buy } from "./buy.js";

const order = { id: "MK-1042", total: 92, phone: "0500000001" };

it("charges the total, and saves the order with the payment", async () => {
  const charge = vi.fn().mockResolvedValue({ ok: true, id: "pay_7" });
  const save = vi.fn(), send = vi.fn();
  expect(await buy(order, { charge, save, send })).toEqual({ ok: true });
  expect(charge).toHaveBeenCalledExactlyOnceWith(92);
  expect(save).toHaveBeenCalledWith({ ...order, payment: "pay_7" });
  expect(send.mock.calls).toEqual([["0500000001", "Thank you!"]]);
});
it("saves nothing and says nothing when the card is refused", async () => {
  const charge = vi.fn().mockResolvedValue({ ok: false, reason: "no money" });
  const save = vi.fn(), send = vi.fn();
  expect(await buy(order, { charge, save, send })).toEqual({ ok: false, reason: "no money" });
  expect(save).not.toHaveBeenCalled();
  expect(send).not.toHaveBeenCalled();
});
it("sends the message again after one failure, but charges only once", async () => {
  const charge = vi.fn().mockResolvedValue({ ok: true, id: "pay_7" });
  const send = vi.fn().mockRejectedValueOnce(new Error("503")).mockResolvedValue(undefined);
  await buy(order, { charge, save: vi.fn(), send });
  expect(send).toHaveBeenCalledTimes(2);
  expect(charge).toHaveBeenCalledTimes(1);
});`,
      B('نسي أحدهم `await` قبل `charge`. ‏`paid` صار وعداً، و`paid.ok` ‏`undefined`، فرُفض كل شيء. اختبار واحد بـ`mockResolvedValue` كشفها. ولو كتب `mockReturnValue` بدلاً منها لنجح الاختبار وفشل الدفع.', 'Somebody forgot the `await` before `charge`. `paid` was a promise, `paid.ok` was `undefined`, and everything was refused. One test with `mockResolvedValue` uncovered it. With `mockReturnValue` in its place the test would have passed, and the payment would have failed.'), { run: 'test' }),
    L(B('عند الحدود فقط', 'Only at the border'),
      B('تعلّم سامي `vi.fn` فأحبها، ووضع بديلاً لكل شيء: للمجموع، وللخصم، وللضريبة. صار عنده اختبار أخضر يقول: «إن أعاد البديل 115، فسيعيد البرنامج 115». لم يعمل فيه سطر حقيقي واحد.\n\n**ضع البديل حيث ينتهي كودك ويبدأ غيره:**\n\n| بديل | الحقيقي |\n|---|---|\n| الشبكة والدفع والرسائل | دوالك أنت: مجموع، خصم، ترتيب |\n| الساعة والحظ | القوائم والكائنات والتواريخ |\n| ما هو بطيء أو يكلّف مالاً | المكتبات النقية مثل Zod |\n\n**ثلاث علامات على أنك تجاوزت:**\n\n1. تجهيز البدائل أطول من الاختبار.\n2. المتوقع في آخر الاختبار رقم أعطيته أنت لبديل في أوله.\n3. غيّرت ترتيب النداءات في الداخل، فاحمرّ كل شيء (درس أمس).\n\nفي المثال خطأ حقيقي: الضريبة تُحسب **قبل** الخصم. والاختبار الأول، الذي أبدل الحساب، أخضر. والثاني يترك الحساب حقيقياً، ويبدل الدفع وحده، فيرى.\n\n**وكلما قلّ البدلاء زاد ما يثبته الاختبار.** إن وجدت أنك تحتاج إلى خمسة كي تختبر دالة واحدة، فالرسالة عن الدالة: إنها تعرف أكثر مما يجب. أخرج منها القلب كما فعلت أمس، ولن تحتاج لاختباره إلى بديل واحد.',
        'Sami learned `vi.fn` and loved it, and put in a stand-in for everything: for the total, for the discount, for the tax. Now he had a green test that said: “if the stand-in returns 115, then the program returns 115”. Not one real line had run in it.\n\n**Put the stand-in where your code ends and somebody else\'s begins:**\n\n| A stand-in | The real one |\n|---|---|\n| the network, payments, messages | your own functions: total, discount, sorting |\n| the clock and chance | lists, objects and dates |\n| what is slow, or costs money | pure libraries such as Zod |\n\n**Three signs that you have gone too far:**\n\n1. Preparing the stand-ins is longer than the test.\n2. What you expect at the end is a number that you gave to a stand-in at the beginning.\n3. You changed the order of the calls inside, and everything went red (the lesson of yesterday).\n\nThere is a real mistake in the example: the tax is taken **before** the discount. The first test, which replaced the calculation, is green. The second leaves the calculation real and replaces only the payment, and it sees.\n\n**The fewer stand-ins, the more a test proves.** If you find that you need five of them to test one function, the message is about the function: it knows more than it should. Move its core out, as you did yesterday, and to test that you will not need a single stand-in.'),
      `// checkout.js
export const sum = (lines) => lines.reduce((all, line) => all + line.price * line.bags, 0);
export function toPay(lines, discount, add = sum) {
  return (add(lines) * 115) / 100 - discount;       // wrong: the discount comes before the tax
}
export async function checkout(cart, charge, pay = toPay) {
  return charge(pay(cart.lines, cart.discount));
}

// checkout.test.js
import { expect, it, vi } from "vitest";
import { checkout } from "./checkout.js";

const cart = { lines: [{ price: 50, bags: 2 }], discount: 20 };

it("replaces everything, and proves nothing", async () => {
  const charge = vi.fn(), pay = vi.fn().mockReturnValue(92);
  await checkout(cart, charge, pay);
  expect(charge).toHaveBeenCalledWith(92);
});
it("replaces only the payment, and sees the mistake", async () => {
  const charge = vi.fn();
  await checkout(cart, charge);
  expect(charge).toHaveBeenCalledWith(92);          // (100 - 20) + 15 percent
});`,
      B('مشروع فيه 60 اختباراً للدفع، وكلها تبدل دالة الحساب. غيّر أحدهم الضريبة إلى 51% بخطأ في الكتابة، وبقيت الستون خضراء.', 'A project had 60 tests for the checkout, and every one of them replaced the calculation. Somebody mistyped the tax as 51%, and all sixty stayed green.'), { run: 'test', err: 1 }),
    L(B('البديل الذي يكذب', 'The stand-in that lies'),
      B('كتبت نور بديلاً لخدمة الأسعار يعيد `{ price: 25 }`. والخدمة الحقيقية تعيد `{ "price": "25.00" }`: **نصاً**. كل الاختبارات خضراء، وفي المتجر ظهر المجموع `25.0025.00`.\n\nالبديل هو **ظنك** عن الحقيقي. فإن كان الظن خطأ، فاختباراتك تثبت أن برنامجك يعمل مع ظنك.\n\n**أربع طرق تبقيه صادقاً:**\n\n1. **خذه من الحقيقة.** نادِ الخدمة مرة واحدة، واحفظ جوابها في ملف كما هو، وابنِ البديل منه. واحفظ جواب خطأ أيضاً، لا النجاح وحده.\n2. **استعمل الشكل الأصلي.** بديل `fetch` يعيد `new Response(text, { status: 503 })`، لا كائناً من خيالك فيه `json` فقط. فإن نسي كودك أن ينظر إلى `ok`، ظهر ذلك.\n3. **اجعل الواقع يُفحص عند الباب** بـZod (الأسبوع 18)، فيقول لك الإنتاج في أول دقيقة إن تغيّر الشكل.\n4. **العقد:** إن كتبت fake، فاكتب قائمة اختبارات واحدة، وشغّلها **على الاثنين**: على الـfake، وعلى الحقيقي. اسمه **contract test**، وهو في Vitest سطر: ‏`describe.each`.\n\nفي المثال متجران: واحد يحفظ الطلبات **نصاً** كما يفعل ملف أو قاعدة بيانات، وfake يحفظها في `Map`. والعقد من ثلاثة بنود. اقرأ التقرير: البند الثالث أحمر عند الـfake وحده. من يستعمله في اختباراته لن يرى أبداً أن تعديله بعد الحفظ لا يُحفظ.',
        'Noor wrote a stand-in for the price service that returns `{ price: 25 }`. The real service returns `{ "price": "25.00" }`: a **text**. All of the tests are green, and in the shop the total read `25.0025.00`.\n\nA stand-in is what you **believe** about the real thing. If the belief is wrong, your tests prove that your program works with your belief.\n\n**Four ways to keep it honest:**\n\n1. **Take it from the real world.** Call the service once, save its answer in a file as it is, and build the stand-in from that. Save an answer with an error too, and not only the good one.\n2. **Use the original shape.** A stand-in for `fetch` returns `new Response(text, { status: 503 })`, and not an object out of your head with just a `json` in it. If your code forgets to look at `ok`, it will show.\n3. **Have reality checked at the door** with Zod (week 18). Then the live program tells you within a minute when the shape has changed.\n4. **The contract:** if you wrote a fake, write one list of tests and run it **on both**: on the fake and on the real one. It is called a **contract test**, and in Vitest it is one line: `describe.each`.\n\nIn the example there are two shops: one keeps the orders as **text**, as a file or a database does, and a fake keeps them in a `Map`. The contract has three points. Read the report: the third one is red for the fake alone. Whoever uses it in their tests will never find out that changing an order after saving it does not save the change.'),
      `// stores.js
export function textStore() {                       // stands for the real one: everything becomes text
  const rows = new Map();
  return {
    save: (order) => { rows.set(order.id, JSON.stringify(order)); },
    find: (id) => (rows.has(id) ? JSON.parse(rows.get(id)) : null),
  };
}
export function fakeStore() {
  const rows = new Map();
  return {
    save: (order) => { rows.set(order.id, order); },
    find: (id) => rows.get(id) ?? null,
  };
}

// stores.test.js
import { describe, expect, it } from "vitest";
import { fakeStore, textStore } from "./stores.js";

describe.each([["the real store", textStore], ["the fake", fakeStore]])("%s", (name, makeStore) => {
  it("gives back what was saved", () => {
    const store = makeStore();
    store.save({ id: "MK-1042", total: 92 });
    expect(store.find("MK-1042")).toEqual({ id: "MK-1042", total: 92 });
  });
  it("says null for an order that is not there", () => {
    expect(makeStore().find("MK-9999")).toBeNull();
  });
  it("keeps what was saved, and not what happened to the object later", () => {
    const store = makeStore(), order = { id: "MK-1042", total: 92 };
    store.save(order);
    order.total = 0;
    expect(store.find("MK-1042").total).toBe(92);
  });
});`,
      B('غيّرت شركة التوصيل اسم حقل من `status` إلى `state`. الاختبارات خضراء أسبوعين، لأن البديل ما زال يقول `status`. والزبائن يرون «غير معروف».', 'The courier company renamed a field from `status` to `state`. The tests stayed green for two weeks, as the stand-in went on saying `status`. The customers saw “unknown”.'), { run: 'test', err: 1 }),
    L(B('بديل لشيء موجود، ثم التنظيف', 'A stand-in for what exists, and cleaning up'),
      B('أحياناً لا يدخل الشيء من الباب: كود قديم ينادي `console.error` أو `Math.random` أو `fetch` مباشرة. وعندك لذلك أداتان:\n\n- ‏`vi.spyOn(console, "error")` يضع مسجّلاً **فوق** الدالة الموجودة. وما زالت تعمل، إلا إن أضفت `.mockImplementation(() => {})`.\n- ‏`vi.stubGlobal("fetch", vi.fn(…))` يبدل اسماً عاماً كله.\n\n**لكنك هنا غيّرت شيئاً مشتركاً**، وسيبقى متغيراً للاختبار التالي. هذا السبب الثالث من أسباب flaky: الترتيب. في المثال أوقف الاختبار الأول الحظ عند الصفر، فاحمرّ الثاني، ولا ذنب له. والأصعب أن تشغّل الثاني وحده فيخضرّ.\n\n**فنظّف دائماً، في مكان واحد:**\n\n```js\nafterEach(() => {\n  vi.restoreAllMocks();       // whatever spyOn has changed\n  vi.unstubAllGlobals();      // whatever stubGlobal has changed\n});\n```\n\nولا تنظّف في آخر سطر من الاختبار نفسه، فإن فشل قبله لن يصل إليه. أما `afterEach` فتعمل دائماً.\n\nويمسح Vitest 5 قائمة **النداءات** وحده قبل كل اختبار. لكنه لا يعيد الدالة الأصلية.\n\n**و`vi.mock("./send.js")`؟** يبدل ملفاً كاملاً قبل أن يُستورد. هو آخر حل، لكود لا تستطيع تغييره. وعيبه أنه يربط الاختبار باسم ملف، لا بسلوك. وإن كان الكود لك، فأدخل الشيء من الباب في خمس دقائق، ولن تحتاج إليه. وهو لا يعمل في هذه الصفحة، بل على جهازك.',
        'Sometimes the thing does not come in by the door: old code calls `console.error` or `Math.random` or `fetch` directly. You have two tools for that:\n\n- `vi.spyOn(console, "error")` puts a recorder **on top of** the function that is there. The function still works, unless you add `.mockImplementation(() => {})`.\n- `vi.stubGlobal("fetch", vi.fn(…))` replaces a global name altogether.\n\n**But now you have changed something shared**, and for the next test it will still be changed. That is the third cause of a flaky test: the order. In the example the first test stopped chance at zero, and the second one is red, through no fault of its own. What makes it harder: when you run the second one alone, it is green.\n\n**So always clean up, in one place:**\n\n```js\nafterEach(() => {\n  vi.restoreAllMocks();       // whatever spyOn has changed\n  vi.unstubAllGlobals();      // whatever stubGlobal has changed\n});\n```\n\nDo not clean up in the last line of the test itself: if it fails before that, it never gets there. `afterEach` always runs.\n\nVitest 5 wipes the list of **calls** by itself before each test. But it does not bring the original function back.\n\n**And `vi.mock("./send.js")`?** It replaces a whole file before it is imported. It is the last resort, for code that you cannot change. Its fault is that it ties the test to the name of a file, and not to a behaviour. If the code is yours, let the thing in by the door, which takes five minutes, and you will not need it. It does not work on this page, only on your computer.'),
      `// code.js
export const couponCode = () => "MK-" + Math.floor(Math.random() * 1e6);

// code.test.js
import { expect, it, vi } from "vitest";
import { couponCode } from "./code.js";

it("is MK-0 when chance says zero", () => {
  vi.spyOn(Math, "random").mockReturnValue(0);
  expect(couponCode()).toBe("MK-0");
});
it("gives two customers two different codes", () => {
  expect(couponCode()).not.toBe(couponCode());      // red: chance is still stopped
});
it("is quiet, and remembers what was written", () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  console.error("row 3 is broken");
  expect(log).toHaveBeenCalledWith("row 3 is broken");
});`,
      B('أبدل اختبار `fetch` ولم ينظّف. ونجحت بعده ثلاثون اختباراً بالجواب المزيّف نفسه، شهوراً. ويوم أضاف أحدهم التنظيف احمرّ تسعة منها، وكلها كانت على حق.', 'One test replaced `fetch` and did not clean up. Thirty tests after it passed with that same false answer, for months. On the day somebody added the cleaning, nine of them went red, and all nine were right.'), { run: 'test', err: 1 })
  ],
  practice: [
    P('في المثال الأول احذف `if (!order.phone)` من `confirmOrder` وشغّل. ماذا كان سيحدث في الحقيقة؟', 'In the first example take `if (!order.phone)` out of `confirmOrder`, and run it. What would have happened in real life?', 'اختبار «لا رقم» أحمر: ‏expected \'sent\' to be \'no phone\'. وفي الحقيقة رسالة إلى undefined.', 'The “no number” test is red: expected \'sent\' to be \'no phone\'. In real life, a message to undefined.'),
    P('في المثال الثاني احذف كلمة `await` قبل `charge`. اقرأ أي الاختبارات لاحظ. ثم أعدها، وانقل سطر `save` فوق سطر `if`.', 'In the second example take out the word `await` before `charge`. Read which tests noticed. Then put it back, and move the `save` line above the `if` line.', 'في المرة الثانية يقول اختبار الرفض إن save نوديت مرة، ولم يكن يجب.', 'The second time the test about the refused card says that save was called once, and it should not have been.'),
    P('في المثال الثالث أصلح `toPay`، ثم احذف الاختبار الأول ولا تأسف عليه.', 'In the third example repair `toPay`, and then delete the first test without regret.', '‏`((add(lines) - discount) * 115) / 100` يساوي 92، والاختبار الثاني أخضر.', '`((add(lines) - discount) * 115) / 100` is 92, and the second test is green.'),
    P('في المثال الرابع أصلح الـfake بأقل تغيير حتى يلتزم بالعقد كله.', 'In the fourth example repair the fake with the smallest change that makes it keep the whole contract.', '‏`structuredClone(order)` عند الحفظ يكفي لهذا العقد. ثم Tests 6 passed (6).', '`structuredClone(order)` when saving is enough for this contract. Then Tests 6 passed (6).'),
    P('في المثال الخامس أضف `afterEach` إلى الاستيراد، واكتب التنظيف تحته. ثم جرّب أن تنقله إلى آخر سطر من الاختبار الأول وأفسد ذلك الاختبار.', 'In the fifth example add `afterEach` to the import, and write the cleaning below it. Then try moving it into the last line of the first test, and spoil that test.', 'مع afterEach كله أخضر. وفي آخر السطر: يفشل الأول فلا ينظّف، فيفشل الثاني معه.', 'With afterEach all is green. In the last line: the first test fails and does not clean up, and so the second fails with it.'),
    P('افتح خدمة ناديتها في الأسبوع 14. احفظ جوابها الصحيح وجواب خطأ واحد في مجلد `saved` كما جاءا، ثم اكتب بديل `fetch` من الملفين بـ`new Response`.', 'Open a service that you called in week 14. Save its good answer and one answer with an error in a folder `saved`, just as they came. Then write a stand-in for `fetch` from the two files, with `new Response`.', 'ستجد على الأغلب حقلاً واحداً ليس كما تذكرته.', 'You will most likely find one field that is not as you remembered it.')
  ],
  drills: [
    V(B('اكتب اختبارات لـ`notifyReady` ببديل يسجّل. يجب أن تلاحظ خمس نسخ. لا تنسَ ما يجب **ألا** يحدث.', 'Write tests for `notifyReady` with a stand-in that records. They have to notice five versions. Do not forget what must **not** happen.'),
      `// ready.js
export async function notifyReady(orders, send) {
  let count = 0;
  for (const order of orders) {
    if (order.status !== "ready" || order.told) continue;
    await send(order.phone, \`Order \${order.id} is ready at \${order.branch}.\`);
    count++;
  }
  return count;
}`, 'ready.test.js',
      `import { expect, it, vi } from "vitest";
import { notifyReady } from "./ready.js";

const order = { id: "MK-1042", phone: "0500000001", branch: "Olaya", status: "ready" };

it("tells the customer", async () => {
  const send = vi.fn();
  await notifyReady([order], send);
  expect(send).toHaveBeenCalled();
});`,
      [[B('يرسل لمن أُخبر من قبل', 'it tells those who were told before'), ` || order.told`, ``],
       [B('يرسل لكل الطلبات', 'it tells everybody, ready or not'), `order.status !== "ready" || order.told`, `order.told`],
       [B('يرسل إلى رقم الطلب لا الهاتف', 'it sends to the order number, and not to the phone'), `send(order.phone,`, `send(order.id,`],
       [B('الفرع غير موجود في النص', 'the branch is missing from the text'), ` at \${order.branch}`, ``],
       [B('يعدّ خطأ', 'it counts wrongly'), `return count;`, `return orders.length;`]],
      [B('‏`toHaveBeenCalledExactlyOnceWith("0500000001", "…")` تفحص الرقم والنص والعدد معاً.', '`toHaveBeenCalledExactlyOnceWith("0500000001", "…")` checks the number, the text and how often, all at once.'), B('قائمة فيها ثلاثة طلبات: جاهز، وجاهز أُخبر صاحبه، وغير جاهز.', 'A list with three orders: one ready, one ready where the customer was told, and one not ready.'), B('والقيمة التي تعود: 1.', 'And the value that comes back: 1.')],
      `import { expect, it, vi } from "vitest";
import { notifyReady } from "./ready.js";

const order = { id: "MK-1042", phone: "0500000001", branch: "Olaya", status: "ready" };

it("tells only those whose order is ready, and only once", async () => {
  const send = vi.fn();
  const orders = [order, { ...order, id: "MK-1043", told: true }, { ...order, id: "MK-1044", status: "new" }];
  expect(await notifyReady(orders, send)).toBe(1);
  expect(send).toHaveBeenCalledExactlyOnceWith("0500000001", "Order MK-1042 is ready at Olaya.");
});`),
    V(B('الاختبارات جاهزة: اكتب `refund`. اقرأ منها الترتيب، وماذا يحدث حين ترفض شركة الدفع، وحين تتعطّل.', 'The tests are ready: write `refund`. Read from them the order of things, what happens when the payment company says no, and what happens when it is down.'),
      `// refund.test.js
import { expect, it, vi } from "vitest";
import { refund } from "./refund.js";

const order = { id: "MK-1042", payment: "pay_7", total: 92 };

it("gives the money back first, and then marks the order", async () => {
  const log = [];
  const giveBack = async (payment, sum) => { log.push(["giveBack", payment, sum]); return { ok: true }; };
  const mark = async (id, status) => { log.push(["mark", id, status]); };
  expect(await refund(order, { giveBack, mark })).toBe("done");
  expect(log).toEqual([["giveBack", "pay_7", 92], ["mark", "MK-1042", "refunded"]]);
});
it("marks nothing when the company says no", async () => {
  const mark = vi.fn();
  expect(await refund(order, { giveBack: async () => ({ ok: false }), mark })).toBe("refused");
  expect(mark).not.toHaveBeenCalled();
});
it("asks a person when it is not clear whether the money went", async () => {
  const giveBack = vi.fn().mockRejectedValue(new Error("timeout"));
  const mark = vi.fn();
  expect(await refund(order, { giveBack, mark })).toBe("ask a person");
  expect(giveBack).toHaveBeenCalledTimes(1);
  expect(mark).toHaveBeenCalledExactlyOnceWith("MK-1042", "unclear");
});`, 'refund.js',
      `export async function refund(order, { giveBack, mark }) {
  mark(order.id, "refunded");
  await giveBack(order.payment, order.total);
  return "done";
}`,
      null,
      [B('‏`try` حول `giveBack` وحدها. وفي `catch`: علّم الطلب `unclear`.', 'A `try` around `giveBack` alone. In the `catch`: mark the order as `unclear`.'), B('لا تعد المحاولة: قد يكون المال قد خرج فعلاً (الأسبوع 14).', 'Do not try again: the money may have gone already (week 14).'), B('‏`await` قبل `mark` أيضاً.', 'An `await` before `mark` as well.')],
      `export async function refund(order, { giveBack, mark }) {
  let answer;
  try {
    answer = await giveBack(order.payment, order.total);
  } catch {
    await mark(order.id, "unclear");
    return "ask a person";
  }
  if (!answer.ok) return "refused";
  await mark(order.id, "refunded");
  return "done";
}`),
    V(B('البديل في هذا الاختبار من خيال كاتبه. في `saved.js` جوابان حقيقيان كما جاءا من الخدمة. ابنِ البديل منهما بـ`new Response`، ولاحظ أربع نسخ خاطئة.', 'The stand-in in this test came out of its writer\'s head. In `saved.js` there are two real answers, just as they came from the service. Build the stand-in from them with `new Response`, and notice four wrong versions.'),
      `// saved.js
export const good = { status: 200, text: '{"data":{"name":"Decaf","price":"28.50"}}' };
export const missing = { status: 404, text: '{"error":"no such coffee"}' };

// price.js
export async function getPrice(name, get = fetch) {
  const answer = await get("https://prices.example/v1/" + encodeURIComponent(name));
  if (!answer.ok) throw new Error("prices: " + answer.status);
  const body = await answer.json();
  return Number(body.data.price);
}`, 'price.test.js',
      `import { expect, it, vi } from "vitest";
import { getPrice } from "./price.js";
import { good, missing } from "./saved.js";

it("reads the price", async () => {
  const get = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { price: 28.5 } }) });
  expect(await getPrice("Decaf", get)).toBe(28.5);
});`,
      [[B('السعر نص، لا رقم', 'the price is a text, and not a number'), `Number(body.data.price)`, `body.data.price`],
       [B('لا ينظر إلى رمز الحالة', 'it does not look at the status'), `if (!answer.ok) throw new Error("prices: " + answer.status);`, ``],
       [B('لا يرمّز المسافة في العنوان', 'it does not encode a space in the address'), `encodeURIComponent(name)`, `name`],
       [B('رسالة الخطأ بلا رمز', 'the error does not say the status'), `"prices: " + answer.status`, `"prices"`]],
      [B('‏`const answer = ({ status, text }) => new Response(text, { status });` ثم `mockResolvedValue(answer(good))`.', '`const answer = ({ status, text }) => new Response(text, { status });`, and then `mockResolvedValue(answer(good))`.'), B('اسم فيه مسافة يكشف الترميز: ‏`House blend` يصير `House%20blend`.', 'A name with a space in it uncovers the encoding: `House blend` becomes `House%20blend`.'), B('للخطأ: ‏`await expect(getPrice("X", get)).rejects.toThrow("404")`.', 'For the error: `await expect(getPrice("X", get)).rejects.toThrow("404")`.')],
      `import { expect, it, vi } from "vitest";
import { getPrice } from "./price.js";
import { good, missing } from "./saved.js";

const answer = ({ status, text }) => new Response(text, { status });

it("reads the price as a number", async () => {
  const get = vi.fn().mockResolvedValue(answer(good));
  expect(await getPrice("House blend", get)).toBe(28.5);
  expect(get).toHaveBeenCalledWith("https://prices.example/v1/House%20blend");
});
it("says which status came back", async () => {
  const get = vi.fn().mockResolvedValue(answer(missing));
  await expect(getPrice("X", get)).rejects.toThrow("404");
});`),
    V(B('هذا الاختبار أبدل كل شيء، فلا يلاحظ شيئاً. أبقِ بديلاً واحداً، لما هو خارج البرنامج، واترك الحساب حقيقياً. أربع نسخ تنتظر.', 'This test has replaced everything, so it notices nothing. Keep one stand-in, for what is outside the program, and leave the calculation real. Four versions are waiting.'),
      `// pay.js
export const sum = (lines) => lines.reduce((all, line) => all + line.price * line.bags, 0);
export const withDelivery = (total) => (total >= 200 ? total : total + 20);

export async function pay(lines, { charge, add = sum, deliver = withDelivery }) {
  if (lines.length === 0) throw new RangeError("the cart is empty");
  return charge(deliver(add(lines)));
}`, 'pay.test.js',
      `import { expect, it, vi } from "vitest";
import { pay } from "./pay.js";

it("charges the customer", async () => {
  const charge = vi.fn();
  const add = vi.fn().mockReturnValue(100), deliver = vi.fn().mockReturnValue(120);
  await pay([{ price: 1, bags: 1 }], { charge, add, deliver });
  expect(charge).toHaveBeenCalledWith(120);
});`,
      [[B('عدد الأكياس لا يُحسب', 'the number of bags is not counted'), `line.price * line.bags`, `line.price`],
       [B('التوصيل مجاني دائماً', 'delivery is always free'), `total + 20`, `total`],
       [B('التوصيل لا يصير مجانياً', 'delivery never becomes free'), `(total >= 200 ? total : total + 20)`, `(total + 20)`],
       [B('يخصم صفراً لسلة فارغة', 'an empty cart is charged'), `if (lines.length === 0) throw new RangeError("the cart is empty");`, ``]],
      [B('مرّر `charge` وحدها: ‏`pay(lines, { charge })`.', 'Pass just `charge`: `pay(lines, { charge })`.'), B('كيسان بـ50 ثم كيسان بـ100: ‏120 و200.', 'Two bags at 50, and then two bags at 100: 120 and 200.'), B('والسلة الفارغة: ‏`rejects.toThrow()`، ثم `charge` لم تُنادَ.', 'And the empty cart: `rejects.toThrow()`, and then `charge` was not called.')],
      `import { expect, it, vi } from "vitest";
import { pay } from "./pay.js";

it.each([[50, 120], [100, 200]])("two bags at %i are charged as %i", async (price, want) => {
  const charge = vi.fn();
  await pay([{ price, bags: 2 }], { charge });
  expect(charge).toHaveBeenCalledExactlyOnceWith(want);
});
it("charges nothing for an empty cart", async () => {
  const charge = vi.fn();
  await expect(pay([], { charge })).rejects.toThrow("empty");
  expect(charge).not.toHaveBeenCalled();
});`),
    V(B('هذا الكود القديم يكتب في `console.error` مباشرة. اختبر أن السطر المكسور لا يوقف الباقي، وأنه يُذكر في السجل برقمه. واكتب التنظيف.', 'This old code writes to `console.error` directly. Test that a broken row does not stop the others, and that it is named in the log with its number. And write the cleaning.'),
      `// rows.js
export function readRows(rows) {
  const good = [];
  rows.forEach((row, i) => {
    const price = Number(row.price);
    if (!row.name || Number.isNaN(price)) { console.error("row " + (i + 1) + " is broken"); return; }
    good.push({ name: row.name, price });
  });
  return good;
}`, 'rows.test.js',
      `import { afterEach, expect, it, vi } from "vitest";
import { readRows } from "./rows.js";

it("reads the good rows", () => {
  expect(readRows([{ name: "Decaf", price: "28" }])).toEqual([{ name: "Decaf", price: 28 }]);
});`,
      [[B('السطر المكسور يختفي بلا كلمة', 'a broken row disappears without a word'), `console.error("row " + (i + 1) + " is broken"); return;`, `return;`],
       [B('الرقم ينقص واحداً', 'the number is one too low'), `(i + 1)`, `i`],
       [B('السطر المكسور يدخل مع الجيدة', 'the broken row goes in with the good ones'), `is broken"); return; }`, `is broken"); }`],
       [B('سطر بلا اسم مقبول', 'a row without a name is accepted'), `!row.name || `, ``]],
      [B('‏`vi.spyOn(console, "error").mockImplementation(() => {})` في أول الاختبار.', '`vi.spyOn(console, "error").mockImplementation(() => {})` at the beginning of the test.'), B('ثلاثة أسطر: جيد، وسعره كلمة، وبلا اسم. ثم انظر إلى `log.mock.calls`.', 'Three rows: a good one, one whose price is a word, and one without a name. Then look at `log.mock.calls`.'), B('والتنظيف: ‏`afterEach(() => { vi.restoreAllMocks(); })`.', 'And the cleaning: `afterEach(() => { vi.restoreAllMocks(); })`.')],
      `import { afterEach, expect, it, vi } from "vitest";
import { readRows } from "./rows.js";

afterEach(() => { vi.restoreAllMocks(); });

it("leaves out the broken rows, and says which", () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const rows = [{ name: "Decaf", price: "28" }, { name: "Mug", price: "many" }, { price: "45" }];
  expect(readRows(rows)).toEqual([{ name: "Decaf", price: 28 }]);
  expect(log.mock.calls).toEqual([["row 2 is broken"], ["row 3 is broken"]]);
});`)
  ],
  code: [
    C(B('بديل صادق لـ`fetch`، من أجوبة محفوظة', 'An honest stand-in for `fetch`, from saved answers'), `// fake-fetch.js
// answers: { "GET /v1/orders": { status: 200, body: […] }, … }  saved from the real service
export function fakeFetch(answers) {
  const calls = [];
  async function get(address, { method = "GET", body } = {}) {
    const url = new URL(address), key = method + " " + url.pathname;
    calls.push({ key, query: Object.fromEntries(url.searchParams), body: body && JSON.parse(body) });
    const answer = answers[key];
    if (!answer) throw new Error("nobody prepared an answer for " + key);
    return new Response(JSON.stringify(answer.body), { status: answer.status });   // a new one for each call
  }
  return Object.assign(get, { calls });
}

// orders.test.js
import { expect, it } from "vitest";
import { fakeFetch } from "./fake-fetch.js";

async function openOrders(get) {                    // this would be your own code, in a file of its own
  const answer = await get("https://shop.example/v1/orders?status=open");
  if (!answer.ok) throw new Error("orders: " + answer.status);
  return (await answer.json()).map((order) => order.id);
}

it("asks for the open orders only", async () => {
  const get = fakeFetch({ "GET /v1/orders": { status: 200, body: [{ id: "MK-1042" }] } });
  expect(await openOrders(get)).toEqual(["MK-1042"]);
  expect(get.calls).toEqual([{ key: "GET /v1/orders", query: { status: "open" } }]);
});
it("says so when the service is down", async () => {
  const get = fakeFetch({ "GET /v1/orders": { status: 503, body: { error: "busy" } } });
  await expect(openOrders(get)).rejects.toThrow("503");
});`, { run: 'test' })
  ],
  words: [
    W('stub', 'بديل يعيد جواباً أعددته مسبقاً', 'a stand-in that returns an answer which you prepared', 'const charge = async () => ({ ok: false });'),
    W('spy', 'بديل يسجّل كم مرة نودي وبماذا', 'a stand-in that records how often it was called, and with what', 'expect(send).toHaveBeenCalledTimes(1);'),
    W('fake', 'نسخة صغيرة تعمل فعلاً، كمتجر في الذاكرة', 'a small version that really works, such as a store in memory', 'const store = fakeStore();'),
    W('vi.fn', 'دالة جاهزة تسجّل نداءاتها وتعيد ما تطلبه منها', 'a ready function that records its calls, and returns what you tell it to', 'const send = vi.fn().mockResolvedValue({ id: 7 });'),
    W('vi.spyOn', 'مسجّل يوضع فوق دالة موجودة في كائن', 'a recorder that is put on top of a function that an object already has', 'vi.spyOn(console, "error").mockImplementation(() => {});'),
    W('contract test', 'اختبارات واحدة تعمل على البديل وعلى الحقيقي', 'the same tests, run on the stand-in and on the real thing', 'describe.each([["real", textStore], ["fake", fakeStore]])(…)')
  ],
  read: [
    R('Vitest: mocking', 'https://vitest.dev/guide/mocking.html', 'ورقة سريعة: «أريد أن…» ثم الكود', 'A quick sheet: “I want to…”, and then the code'),
    R('Martin Fowler: TestDouble', 'https://martinfowler.com/bliki/TestDouble.html', 'الأسماء الخمسة للبدائل، في صفحة قصيرة', 'The five names for stand-ins, on one short page')
  ],
  challenge: B('خذ عميل الخدمات الذي كتبته في الأسبوع 14. اكتب له أربعة اختبارات ببديل `fetch` من الكود الجاهز: جواب جيد، و404، و503 مرة ثم نجاح، وجواب ليس JSON. ثم أفسد العميل: اجعله يعيد المحاولة بعد 404 أيضاً، وتأكد أن اختباراً لاحظ.',
        'Take the client for services that you wrote in week 14. Write four tests for it with the stand-in for `fetch` from the ready code: a good answer, a 404, a 503 once and then success, and an answer that is not JSON. Then spoil the client: let it try again after a 404 as well, and make sure that a test noticed.'),
  quiz: [
    Q(B('تريد أن تعرف ماذا يفعل برنامجك حين تتعطّل شركة الرسائل. ما الأسهل؟', 'You want to know what your program does when the message company is down. What is easiest?'), [
      B('أمرّر بديلاً يرمي خطأ بدل `send`', 'Pass a stand-in that throws an error, in place of `send`'),
      B('أنتظر ليلة تتعطّل فيها الشركة فعلاً', 'Wait for a night when the company really is down'),
      B('أفصل جهازي عن الشبكة وقت الاختبار', 'Take my computer off the network during the test'),
      B('أطلب من الشركة أن توقف خدمتها قليلاً', 'Ask the company to stop its service for a while')
    ], B('الفشل بالطلب أكبر فائدة للبديل: سطر واحد، ويعمل في كل مرة بالطريقة نفسها.', 'Failure on demand is the greatest use of a stand-in: one line, and it works the same way every time.')),
    Q(B('نوديت `send` مرتين بالقيم نفسها خطأً. أي فحص يلاحظ؟', 'By mistake `send` was called twice with the same values. Which check notices?'), [
      '`toHaveBeenCalledTimes(1)`',
      '`toHaveBeenCalledWith(phone, text)`',
      '`toHaveBeenCalled()`',
      '`not.toHaveBeenCalledWith(null)`'
    ], B('الثلاثة الأخرى يكفيها نداء واحد مناسب، ولا تهتم بالباقي. والزبون الذي وصلته رسالتان يهتم.', 'The other three are content with one call that fits, and do not care about the rest. A customer who got two messages does care.')),
    Q(B('أي هذه تبدلها في اختبار الدفع؟', 'Which of these do you replace in a test of the checkout?'), [
      B('شركة الدفع التي تسحب المال', 'The payment company that takes the money'),
      B('دالة المجموع التي كتبتها أنت', 'The function for the total that you wrote'),
      B('دالة الخصم في الملف المجاور', 'The discount function in the next file'),
      B('مكتبة نقية تقرّب الأرقام فقط', 'A pure library that only rounds numbers')
    ], B('البديل عند الحدود: حيث ينتهي كودك ويبدأ غيره. وإن أبدلت حسابك أنت فلن يلاحظ الاختبار خطأه.', 'The stand-in goes at the border, where your code ends and somebody else\'s begins. If you replace your own calculation, the test will not notice a mistake in it.')),
    Q(B('كل الاختبارات خضراء، والبرنامج ينكسر مع الخدمة الحقيقية: السعر فيها نص لا رقم. ما السبب؟', 'All of the tests are green, and the program breaks with the real service, where the price is a text and not a number. What is the cause?'), [
      B('البديل كُتب من الظن، لا من جواب حقيقي', 'The stand-in was written from belief, not from a real answer'),
      B('الخدمة مخطئة، فالأسعار يجب أن تكون أرقاماً', 'The service is wrong, as prices have to be numbers'),
      B('عدد الاختبارات قليل، ولو كانت مئة لظهر', 'There were too few tests, and with a hundred it would show'),
      B('أداة الاختبار لا تفرّق بين نص ورقم', 'The test tool cannot tell a text from a number')
    ], B('مئة اختبار مع البديل نفسه تقول الشيء نفسه. احفظ جواباً حقيقياً وابنِ منه.', 'A hundred tests with the same stand-in say the same thing. Save a real answer, and build from that.')),
    Q(B('اختبار يستعمل `vi.spyOn(Math, "random")`. أين تكتب التنظيف؟', 'A test uses `vi.spyOn(Math, "random")`. Where do you write the cleaning?'), [
      B('في `afterEach`، فتعمل ولو فشل الاختبار', 'In `afterEach`, which runs even if the test fails'),
      B('في آخر سطر من الاختبار نفسه دائماً', 'In the last line of the test itself, always'),
      B('لا أكتبه، لأن Vitest 5 يعيد كل شيء', 'Nowhere, since Vitest 5 brings everything back'),
      B('في أول سطر من الاختبار الذي يليه', 'In the first line of the test that comes next')
    ], B('يمسح Vitest 5 قائمة النداءات، ولا يعيد الدالة الأصلية. وآخر سطر لا يُصل إليه إن فشل شيء قبله.', 'Vitest 5 wipes the list of calls, but does not bring the original function back. And the last line is never reached if something failed before it.')),
    T(B('ماذا يُطبع؟\n\n```js\nconst sent = [];\nconst send = async (to) => { sent.push(to); };\nasync function tell(orders, send) {\n  for (const order of orders) if (order.phone) await send(order.phone);\n}\ntell([{ phone: "0500000001" }, {}, { phone: "0500000002" }], send).then(() => console.log(sent.length));\n```', 'What is printed?\n\n```js\nconst sent = [];\nconst send = async (to) => { sent.push(to); };\nasync function tell(orders, send) {\n  for (const order of orders) if (order.phone) await send(order.phone);\n}\ntell([{ phone: "0500000001" }, {}, { phone: "0500000002" }], send).then(() => console.log(sent.length));\n```'), ['2'], B('مسجّل كُتب بيدك: قائمة ودالة تضيف إليها. والطلب الذي بلا رقم لم يصل إليه.', 'A recorder written by hand: a list, and a function that adds to it. The order without a number never reached it.'), {}),
    T(B('ما الرقم الذي جاء من الكود، لا المتوقع؟\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("asks for the price again", () => {\n  const price = vi.fn().mockReturnValueOnce(25).mockReturnValue(30);\n  price();\n  expect(price()).toBe(25);\n});\n```', 'Which number came from the code, and not from the test?\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("asks for the price again", () => {\n  const price = vi.fn().mockReturnValueOnce(25).mockReturnValue(30);\n  price();\n  expect(price()).toBe(25);\n});\n```'), ['30'], B('كلمة Once لنداء واحد فقط، وبعده تأتي القيمة الدائمة. والرسالة تقول: expected 30 to be 25.', 'The word Once is for a single call, and after it comes the lasting value. The message says: expected 30 to be 25.'), {}),
    T(B('أي أمر في `vi` يعيد الدوال التي غيّرها `spyOn` إلى أصلها؟', 'Which command of `vi` brings the functions that `spyOn` changed back to what they were?'), ['vi.restoreAllMocks', 'vi.restoreAllMocks()', 'restoreAllMocks', 'restoreAllMocks()'], B('أما clearAllMocks فتمسح سجل النداءات وحده، وتبقى الدالة المزيّفة في مكانها.', 'clearAllMocks wipes only the record of the calls, and the false function stays where it is.'), {}),
    O(B('رتّب بناء بديل صادق لخدمة.', 'Put the building of an honest stand-in for a service in order.'), [
      B('نادِ الخدمة الحقيقية مرة واحدة', 'Call the real service once'),
      B('احفظ جوابها وجواب خطأ كما جاءا', 'Save its answer, and one with an error, as they came'),
      B('ابنِ البديل من المحفوظ بـ`new Response`', 'Build the stand-in from what you saved, with `new Response`'),
      B('اكتب الاختبارات عليه', 'Write the tests with it'),
      B('افحص شكل الجواب الحقيقي عند الباب في الإنتاج', 'Check the shape of the real answer at the door, in the live program')
    ], B('البداية من الحقيقة لا من الذاكرة، والنهاية حارس يخبرك يوم تتغير.', 'It begins with reality and not with memory, and ends with a guard that tells you on the day when it changes.'))
  ]
};
