// JavaScript week 27, day 4 — what comes later: a forgotten await, fake timers, timers together with promises, the system clock, and every test alone.
// Checked 2027-01-02: Vitest 5 documentation (vi: fake timers, setSystemTime; migration guide; CLI: sequence.shuffle). The examples gave the same answers in the real Vitest 5.0.3.
const { B, L, P, C, W, D, G, X, V, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الوقت والوعود', 'Time and promises'),
  goal: B('تختبر كوداً ينتظر ويعيد المحاولة ويسأل «أي يوم هذا؟» في أجزاء من الثانية وبالنتيجة نفسها كل مرة، وتضمن أن كل اختبار ينجح وحده وبأي ترتيب.',
        'You test code that waits, tries again and asks “which day is it?”, in fractions of a second and with the same result each time. And you make sure that every test passes alone and in any order.'),
  learn: [
    L(B('الاختبار الذي انتهى مبكراً', 'The test that ended too early'),
      B('كتب سامي اختباراً لخدمة الأسعار، وتوقّع فيه 99 بدل 28 بخطأ في الكتابة. وظهرت علامة ✓. لماذا؟\n\nلأنه نسي أن **ينتظر**. الاختبار دالة، وينتهي حين تنتهي. ناداها، فبدأت وعداً وخرجت فوراً، فقال Vitest: لم يفشل شيء. ثم وصل السعر، وفشلت `expect`، ولم يعد أحد يستمع.\n\n**القاعدة:** كل اختبار فيه وعد يبدأ بـ`async`، وقبل كل وعد فيه `await`.\n\nيساعدك Vitest مرتين، فلا تهمل ما يقوله:\n\n- وعد فشل بلا منتظر يظهر في آخر التقرير: ‏`Unhandled Rejection`، و`Errors 1 error`، ورمز الخروج 1. والاختبار نفسه يبقى ✓، فمن ينظر إلى العلامات وحدها لا يرى شيئاً.\n- ‏`expect(…).resolves` أو `.rejects` بلا `await` قبلها تجعل الاختبار أحمر وحدها، منذ الإصدار 5.\n\n**وماذا عن الخطأ المتوقع؟** «اسم غير موجود يجب أن يُرفض». الطريق الذي يأتي أولاً إلى الذهن `try` و`catch`، وفيه فخ: إن **لم** يُرفض، لم تدخل `catch`، ولم يُفحص شيء، والاختبار أخضر. اكتب:\n\n```js\nawait expect(priceOf("Mocha")).rejects.toThrow("no such coffee");\n```\n\nوهذه تفشل في الحالتين: إن لم يُرفض، وإن رُفض لسبب آخر.\n\nولاحظ الفرق عن أول يوم: مع `rejects` تعطيها **الوعد** نفسه، لا دالة.',
        'Sami wrote a test for the price service, and expected 99 in place of 28, by a slip of the hand. And a ✓ appeared. Why?\n\nBecause he forgot to **wait**. A test is a function, and it is over when that function is over. It was called, started a promise and left at once. So Vitest said: nothing failed. Then the price arrived, the `expect` failed, and nobody was listening any more.\n\n**The rule:** every test with a promise in it begins with `async`, and there is an `await` in front of each promise.\n\nVitest helps you twice, so do not pass over what it says:\n\n- A promise that failed with nobody waiting for it shows at the end of the report: `Unhandled Rejection`, `Errors 1 error`, and exit code 1. The test itself keeps its ✓, so whoever looks only at the marks sees nothing.\n- An `expect(…).resolves` or `.rejects` without an `await` in front of it turns the test red by itself, since version 5.\n\n**And what about an error that you expect?** “A name that does not exist has to be refused.” The way that comes to mind first is `try` and `catch`, and there is a trap in it: if it is **not** refused, the `catch` is never entered, nothing is checked, and the test is green. Write:\n\n```js\nawait expect(priceOf("Mocha")).rejects.toThrow("no such coffee");\n```\n\nThis one fails in both cases: when it is not refused, and when it is refused for another reason.\n\nAnd notice the difference from day one: with `rejects` you hand over the **promise** itself, and not a function.'),
      `// price.js
export async function priceOf(name) {
  if (name !== "Decaf") throw new Error("no such coffee: " + name);
  return 28;
}

// price.test.js
import { expect, it } from "vitest";
import { priceOf } from "./price.js";

it("1. nobody waits (✓, and the error comes at the end)", () => {
  priceOf("Decaf").then((price) => { expect(price).toBe(99); });
});
it("2. the same, with await", async () => {
  expect(await priceOf("Decaf")).toBe(99);
});
it("3. try and catch: green, though nothing was refused", async () => {
  try { await priceOf("Decaf"); } catch (error) { expect(error.message).toContain("no such coffee"); }
});
it("4. the same with rejects", async () => {
  await expect(priceOf("Decaf")).rejects.toThrow("no such coffee");
});
it("5. as it should be", async () => {
  expect(await priceOf("Decaf")).toBe(28);
  await expect(priceOf("Mocha")).rejects.toThrow("no such coffee: Mocha");
});`,
      B('اثنا عشر اختباراً بلا `await` بقيت خضراء، والخدمة التي تفحصها أُغلقت قبل شهرين.', 'Twelve tests without an `await` stayed green, and the service that they were checking had been closed two months earlier.'), { run: 'test', err: 1 }),
    L(B('لا تنتظر: أدر الساعة', 'Do not wait: turn the clock'),
      B('مربع البحث ينتظر 300 جزء من الثانية بعد آخر حرف (الأسبوع 14). كيف تختبره؟ من ينتظر فعلاً يدفع مرتين: الاختبارات بطيئة، و«300 تكفي» تصير كذبة يوم يكون الجهاز مشغولاً. فهذا هو السبب الرابع لـflaky.\n\n**خذ الساعة في يدك:**\n\n| الأمر | ماذا يفعل |\n|---|---|\n| ‏`vi.useFakeTimers()` | من الآن، ‏`setTimeout` و`setInterval` و`Date` تتبع ساعة واقفة عندك |\n| ‏`vi.advanceTimersByTime(300)` | أدرها 300 جزء من الثانية إلى الأمام، ونفّذ كل ما حان وقته بالترتيب |\n| ‏`vi.runAllTimers()` | إلى أن لا يبقى موعد. لا تستعملها مع `setInterval`، فهو لا ينتهي |\n| ‏`vi.getTimerCount()` | كم موعداً ما زال ينتظر؟ للتأكد أن شيئاً نُظّف |\n| ‏`vi.useRealTimers()` | أعد الساعة الحقيقية، ومكانها `afterEach` |\n\nوالآن تفحص **الحد نفسه وجاره** كما في اليوم الأول: عند 299 لا شيء، وعند 300 نداء واحد. لا أحد يستطيع هذا بساعة حقيقية.\n\n**والترتيب مهم:** شغّل الساعة المزيّفة **قبل** أن تنادي الكود. فموعد وُضع بالساعة الحقيقية لا تحركه المزيّفة.\n\nوخطة من ثلاثين دقيقة، مثل «امسح السلة المهجورة»، تُختبر بسطر واحد: ‏`advanceTimersByTime(30 * 60 * 1000)`.',
        'The search box waits 300 milliseconds after the last letter (week 14). How do you test that? Whoever really waits pays twice: the tests are slow, and “300 will do” becomes a lie on the day when the computer is busy. That is the fourth cause of a flaky test.\n\n**Take the clock into your own hand:**\n\n| The command | What it does |\n|---|---|\n| `vi.useFakeTimers()` | from now on `setTimeout`, `setInterval` and `Date` follow a clock of yours, which stands still |\n| `vi.advanceTimersByTime(300)` | turn it 300 milliseconds forward, and run all that has come due, in order |\n| `vi.runAllTimers()` | until no appointment is left. Not with a `setInterval`, which never ends |\n| `vi.getTimerCount()` | how many appointments are still waiting? To be sure that something was cleared |\n| `vi.useRealTimers()` | bring back the real clock. Its place is `afterEach` |\n\nNow you can check **the border itself and its neighbour**, as on day one: at 299 nothing, and at 300 one call. Nobody can do that with a real clock.\n\n**And the order matters:** start the fake clock **before** you call the code. An appointment that was made with the real clock is not moved by the fake one.\n\nA plan of thirty minutes, such as “empty the cart that was left behind”, is tested with one line: `advanceTimersByTime(30 * 60 * 1000)`.'),
      `// debounce.js
export function debounce(work, ms) {
  let timer;
  return (...values) => {
    clearTimeout(timer);
    timer = setTimeout(() => work(...values), ms);
  };
}

// debounce.test.js
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { debounce } from "./debounce.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it("asks once, 300 ms after the last letter", () => {
  const search = vi.fn(), type = debounce(search, 300);
  type("d");
  vi.advanceTimersByTime(200);
  type("de");                                        // the waiting begins anew
  vi.advanceTimersByTime(299);
  expect(search).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(search).toHaveBeenCalledExactlyOnceWith("de");
});
it("asks again for a word that comes later", () => {
  const search = vi.fn(), type = debounce(search, 300);
  type("decaf");
  vi.advanceTimersByTime(300);
  type("mug");
  vi.advanceTimersByTime(300);
  expect(search.mock.calls).toEqual([["decaf"], ["mug"]]);
  expect(vi.getTimerCount()).toBe(0);
});`,
      B('كانت الاختبارات تنتظر فعلاً: ثانيتين هنا وخمساً هناك، حتى صارت أربع عشرة دقيقة. فتوقف الناس عن تشغيلها قبل النشر.', 'The tests really waited: two seconds here and five there, until it was fourteen minutes. So people stopped running them before they published.'), { run: 'test' }),
    L(B('مواعيد ووعود معاً', 'Appointments and promises together'),
      B('دالة `retry` من الأسبوع 13: تحاول، فتفشل، فتنتظر ثانية، ثم ثانيتين، ثم أربعاً. فيها **وعد وموعد** متشابكان. وهنا يتعثر الجميع مرتين.\n\n**العثرة الأولى: تنتظر شيئاً لن يأتي.**\n\n```js\nconst answer = await retry(work);          // stands here for ever\nawait vi.advanceTimersByTimeAsync(3000);   // and never reaches this\n```\n\nالساعة واقفة، ولن يديرها أحد، لأن السطر الذي يديرها بعد `await`. والنتيجة: ‏`Test timed out in 5000ms`. الحل: **ابدأ دون انتظار، ثم أدر الساعة، ثم انتظر.**\n\n**العثرة الثانية: الأمر بلا `Async`.** ‏`advanceTimersByTime` تنفّذ ما هو موجود في هذه اللحظة. لكن الموعد الثاني لم يُوضع بعد: يضعه الكود **بعد** أن يكمل الوعد خطوته. والأوامر المنتهية بـ`Async` تفسح للوعود بين موعد وآخر. فالقاعدة السهلة: إن كان في الكود `await`، فاستعمل `advanceTimersByTimeAsync` ومعها `await`.\n\n**وحين تتوقع أن يفشل في النهاية**، ضع الفحص قبل إدارة الساعة:\n\n```js\nconst check = expect(retry(work)).rejects.toThrow("503");\nawait vi.advanceTimersByTimeAsync(7000);\nawait check;\n```\n\nلو فشل الوعد وأنت تدير الساعة ولا أحد يمسكه بعد، لقال Vitest: ‏`Unhandled Rejection`.\n\nوفي المثال الاختبار الأخير أحمر عمداً: هو العثرة الأولى. أعطيناه مهلة 300 كي لا تنتظر أنت خمس ثوان.',
        'The function `retry` from week 13: it tries, fails, waits a second, then two, then four. In it **a promise and an appointment** are woven together, and everybody stumbles here twice.\n\n**The first time: you wait for something that will never come.**\n\n```js\nconst answer = await retry(work);          // stands here for ever\nawait vi.advanceTimersByTimeAsync(3000);   // and never reaches this\n```\n\nThe clock stands still, and nobody is going to turn it, as the line that turns it comes after the `await`. The result: `Test timed out in 5000ms`. The remedy: **begin without waiting, then turn the clock, then wait.**\n\n**The second time: the command without `Async`.** `advanceTimersByTime` runs what is there at this moment. But the second appointment has not been made yet: the code makes it **after** the promise has taken its next step. The commands that end in `Async` make room for the promises between one appointment and the next. So the easy rule is: if there is an `await` in the code, use `advanceTimersByTimeAsync`, with an `await` of its own.\n\n**And when you expect it to fail in the end**, put the check before you turn the clock:\n\n```js\nconst check = expect(retry(work)).rejects.toThrow("503");\nawait vi.advanceTimersByTimeAsync(7000);\nawait check;\n```\n\nIf the promise failed while you were turning the clock and nobody had hold of it yet, Vitest would say: `Unhandled Rejection`.\n\nIn the example the last test is red on purpose: it is the first stumble. We gave it a limit of 300, so that you do not have to wait five seconds.'),
      `// retry.js
export async function retry(work, times = 4) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await work();
    } catch (error) {
      if (attempt === times) throw error;
      await new Promise((go) => setTimeout(go, 1000 * 2 ** (attempt - 1)));
    }
  }
}

// retry.test.js
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { retry } from "./retry.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });
const busy = new Error("503");

it("waits one second, and then two", async () => {
  const work = vi.fn().mockRejectedValueOnce(busy).mockRejectedValueOnce(busy).mockResolvedValue("done");
  const answer = retry(work);                        // begin, without waiting
  await vi.advanceTimersByTimeAsync(999);
  expect(work).toHaveBeenCalledTimes(1);
  await vi.advanceTimersByTimeAsync(1);
  expect(work).toHaveBeenCalledTimes(2);
  await vi.advanceTimersByTimeAsync(2000);
  expect(await answer).toBe("done");
});
it("gives up after the fourth time", async () => {
  const work = vi.fn().mockRejectedValue(busy);
  const check = expect(retry(work)).rejects.toThrow("503");
  await vi.advanceTimersByTimeAsync(1000 + 2000 + 4000);
  await check;
  expect(work).toHaveBeenCalledTimes(4);
});
it("stumbles: it waits before it turns the clock", async () => {
  const work = vi.fn().mockRejectedValueOnce(busy).mockResolvedValue("done");
  expect(await retry(work)).toBe("done");
}, 300);`,
      B('رأى أحدهم `timed out in 5000ms`، فرفع المهلة إلى ستين ثانية. صار الاختبار يفشل بعد دقيقة بدل خمس ثوان.', 'Somebody saw `timed out in 5000ms`, and raised the limit to sixty seconds. Now the test failed after a minute, and not after five seconds.'), { run: 'test', err: 1 }),
    L(B('أي يوم هو اليوم؟', 'Which day is it today?'),
      B('«العرض حتى نهاية يناير» بتوقيت الرياض. والخادم يعمل بتوقيت UTC، متأخراً ثلاث ساعات. فبين التاسعة مساءً ومنتصف الليل عنده، بدأ في الرياض يوم جديد.\n\nإن كان الكود لك، فأدخل `now` من الباب كما في اليوم الثاني. فهو أبسط ولا يحتاج إلى أداة. لكن أحياناً ينادي `new Date()` كود لا تملكه، أو دالة في عمق خمس طبقات. عندها:\n\n```js\nvi.useFakeTimers();\nvi.setSystemTime(new Date("2027-01-31T21:00:00Z"));\n```\n\nومن الآن يعيد `new Date()` و`Date.now()` هذه اللحظة، في كل مكان.\n\n**أربع لحظات يجب أن تجربها مع كل كود فيه «اليوم»:**\n\n1. آخر ثانية من اليوم **في الرياض**: ‏`20:59:59Z`.\n2. أول ثانية من اليوم التالي: ‏`21:00:00Z`.\n3. آخر يوم من الشهر، وآخر يوم من السنة.\n4. ‏29 فبراير: ‏2028 القادمة.\n\n**واكتب اللحظة دائماً بـ`Z` في آخرها.** ‏`new Date("2027-01-31T21:00")` دون `Z` تعني توقيت الجهاز، فيختلف الجواب بين جهازك والخادم.\n\n**وجرّب الكل في منطقتين**، فهذا أسرع ما يكشف كوداً يعتمد على مكانه. ‏`TZ=UTC npx vitest run` في Linux وmacOS، وفي PowerShell: ‏`$env:TZ = "UTC"; npx vitest run`.\n\nفي المثال ثلاث لحظات. غيّر `today` إلى `new Date().toISOString().slice(0, 10)`، وهو السطر الذي يكتبه الجميع، وانظر أيها يلاحظ.',
        '“The offer lasts until the end of January”, in Riyadh time. And the server works in UTC, which is three hours behind. So between nine in the evening and midnight over there, a new day has begun in Riyadh.\n\nIf the code is yours, let `now` in by the door, as on day two. That is simpler, and needs no tool. But sometimes `new Date()` is called by code that is not yours, or by a function five layers down. Then:\n\n```js\nvi.useFakeTimers();\nvi.setSystemTime(new Date("2027-01-31T21:00:00Z"));\n```\n\nFrom now on `new Date()` and `Date.now()` return this moment, everywhere.\n\n**Four moments to try with every piece of code that has a “today” in it:**\n\n1. The last second of the day **in Riyadh**: `20:59:59Z`.\n2. The first second of the next day: `21:00:00Z`.\n3. The last day of a month, and the last day of the year.\n4. 29 February: the next one is in 2028.\n\n**And always write the moment with a `Z` at the end.** `new Date("2027-01-31T21:00")` without the `Z` means the time of the computer, so the answer differs between yours and the server.\n\n**Try everything in two time zones**, which is the fastest way to uncover code that depends on where it is. `TZ=UTC npx vitest run` on Linux and macOS, and in PowerShell: `$env:TZ = "UTC"; npx vitest run`.\n\nThere are three moments in the example. Change `today` into `new Date().toISOString().slice(0, 10)`, the line that everybody writes, and see which of them notices.'),
      `// offer.js
const riyadh = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Riyadh", year: "numeric", month: "2-digit", day: "2-digit" });
export const today = () => riyadh.format(new Date());               // 2027-01-31
export const offerIsOn = () => today() <= "2027-01-31";

// offer.test.js
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { offerIsOn, today } from "./offer.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it.each([
  ["at noon on the last day", "2027-01-31T09:00:00Z", "2027-01-31", true],
  ["in the last second", "2027-01-31T20:59:59Z", "2027-01-31", true],
  ["at midnight in Riyadh", "2027-01-31T21:00:00Z", "2027-02-01", false],
])("%s", (name, moment, day, on) => {
  vi.setSystemTime(new Date(moment));
  expect(today()).toBe(day);
  expect(offerIsOn()).toBe(on);
});`,
      B('أُغلق العرض في الثالثة صباحاً بدل منتصف الليل. طلب 46 زبوناً بالسعر القديم بعد نهايته، واحترمت هدى السعر لهم جميعاً.', 'The offer closed at three in the morning, and not at midnight. 46 customers ordered at the old price after it had ended, and Huda kept to that price for every one of them.'), { run: 'test' }),
    L(B('كل اختبار وحده', 'Every test alone'),
      B('اختبارات سارة خضراء. حذفت الأول منها لأنه قديم، فاحمرّ الثالث. كان يعتمد على كيس وضعه الأول في السلة.\n\n**كل اختبار يجب أن ينجح وحده، وبأي ترتيب.** وما يكسر ذلك شيء واحد دائماً: **حالة مشتركة** بقيت من اختبار سابق. سلة في أعلى الملف، أو ذاكرة داخل الكود، أو ملف على القرص، أو ساعة لم تُعَد.\n\n**كيف تبني من جديد لكل اختبار؟** طريقتان:\n\n1. **الخطاف `beforeEach`:** دالة تعمل قبل كل اختبار في مجموعتها، و`afterEach` بعده، ولو فشل. وهناك `beforeAll` و`afterAll` مرة للمجموعة كلها: لما هو بطيء **ولا يتغير**، مثل خادم.\n2. **دالة تبني ما تحتاج إليه**، وهي أوضح في أغلب الأحيان:\n\n```js\nconst order = (more) => ({ id: "MK-1042", total: 92, status: "new", ...more });\nmayCancel(order({ status: "sent" }));\n```\n\nانظر ماذا يقول السطر الثاني: لا يهم هنا إلا أن الحالة `sent`. أما طلب من اثني عشر حقلاً مكتوب في كل اختبار، فيخفي الحقل المهم بين أحد عشر.\n\n**والمشكلة قد تكون في الكود نفسه:** ‏`const cache = new Map()` في أعلى ملف من ملفاتك يعيش ما عاش البرنامج. اجعلها `makeCache()` تبني واحدة جديدة، فيرتاح الاختبار، ويرتاح الكود.\n\n**كيف تكشفها قبل أن تؤذي؟** ‏`npx vitest run --sequence.shuffle.tests` يخلط الترتيب. ما احمرّ فهو يعتمد على غيره. وVitest يعزل **الملفات** بعضها عن بعض، لا الاختبارات داخل الملف الواحد.',
        'Sara\'s tests are green. She deleted the first one, since it was old, and the third one went red. It had been relying on a bag that the first one put into the cart.\n\n**Every test has to pass alone, and in any order.** What breaks that is always one thing: **shared state** that was left over from an earlier test. A cart at the top of the file, a memory inside the code, a file on the disk, a clock that was not put back.\n\n**How do you build anew for each test?** Two ways:\n\n1. **The hook `beforeEach`:** a function that runs before each test of its group, with `afterEach` after it, even if it failed. There are also `beforeAll` and `afterAll`, once for the whole group: for what is slow **and does not change**, such as a server.\n2. **A function that builds what you need**, which is clearer most of the time:\n\n```js\nconst order = (more) => ({ id: "MK-1042", total: 92, status: "new", ...more });\nmayCancel(order({ status: "sent" }));\n```\n\nSee what the second line says: all that matters here is that the status is `sent`. An order with twelve fields, written out in each test, hides the one that matters among the other eleven.\n\n**And the trouble may be in the code itself:** a `const cache = new Map()` at the top of one of your files lives as long as the program does. Make it a `makeCache()` that builds a new one, and both the test and the code will breathe more easily.\n\n**How do you uncover it before it hurts?** `npx vitest run --sequence.shuffle.tests` mixes up the order. Whatever goes red depends on something else. Vitest keeps **files** apart from each other, but not the tests inside one file.'),
      `// cart.js
export function makeCart() {
  const names = [];
  return { add: (name) => { names.push(name); }, count: () => names.length };
}

// cart.test.js
import { beforeEach, describe, expect, it } from "vitest";
import { makeCart } from "./cart.js";

describe("one cart for everybody", () => {
  const cart = makeCart();
  it("counts what was put in", () => {
    cart.add("Decaf");
    expect(cart.count()).toBe(1);
  });
  it("is empty at the beginning", () => {
    expect(cart.count()).toBe(0);                    // red, and the code is right
  });
});

describe("a new cart for each test", () => {
  let cart;
  beforeEach(() => { cart = makeCart(); });
  it("counts what was put in", () => {
    cart.add("Decaf");
    expect(cart.count()).toBe(1);
  });
  it("is empty at the beginning", () => {
    expect(cart.count()).toBe(0);
  });
});`,
      B('اعتمد اختبار «حذف الزبون» على اختبار «إضافة الزبون» قبله. شغّله أحدهم وحده على قاعدة البيانات المشتركة، فحذف زبوناً حقيقياً من زبائن التجربة لفريق آخر.', 'The test “deletes the customer” relied on “adds the customer” before it. Somebody ran it alone against the shared database, and it deleted a record that another team was using for its trial.'), { run: 'test', err: 1 })
  ],
  practice: [
    P('في المثال الأول اقرأ آخر التقرير: أين ظهر خطأ الاختبار 1؟ ثم أضف `return` قبل `priceOf` في الاختبار 1 وشغّل.', 'In the first example read the end of the report: where did the error of test 1 show up? Then add `return` in front of `priceOf` in test 1, and run it.', 'كان تحت Unhandled Rejection. ومع return ينتظر Vitest الوعد، فيصير الاختبار نفسه أحمر.', 'It was under Unhandled Rejection. With return Vitest waits for the promise, and the test itself is red.'),
    P('في مثال `debounce` احذف `clearTimeout(timer);` وشغّل. كم مرة نوديت `search`؟', 'In the `debounce` example take out `clearTimeout(timer);` and run it. How often was `search` called?', 'عند 299 كانت قد نوديت مرة بحرف d وحده، فقال الاختبار: كان يجب ألا تُنادى.', 'By 299 it had been called once, with just the letter d, so the test said: it should not have been called.'),
    P('في مثال `retry` أصلح الاختبار الأخير بالقاعدة: ابدأ، أدر الساعة، انتظر. واحذف المهلة 300.', 'In the `retry` example repair the last test with the rule: begin, turn the clock, wait. And take the limit of 300 away.', '‏Tests 3 passed (3)، دون أن تنتظر سبع ثوان.', 'Tests 3 passed (3), and you did not wait seven seconds.'),
    P('في المثال نفسه احذف `Async` و`await` من أول سطرين يديران الساعة. ما الرقم الذي يتوقف عنده؟', 'In the same example take `Async` and `await` out of the first two lines that turn the clock. At which number does it stop?', '‏expected to be called 2 times, but got 1 times: الوعد لم يأخذ فرصته ليضع الموعد.', 'expected to be called 2 times, but got 1 times: the promise had no chance to make its appointment.'),
    P('في مثال العرض غيّر `today` إلى `new Date().toISOString().slice(0, 10)`.', 'In the offer example change `today` into `new Date().toISOString().slice(0, 10)`.', 'يلاحظه «منتصف الليل في الرياض» وحده: ‏expected \'2027-01-31\' to be \'2027-02-01\'.', 'Only “midnight in Riyadh” notices: expected \'2027-01-31\' to be \'2027-02-01\'.'),
    P('على جهازك: شغّل اختبارات مشروع كامل بـ`--sequence.shuffle.tests` ثلاث مرات. وإن احمرّ شيء فانظر إلى رقم `seed` في أول التقرير، وأعد به الترتيب نفسه: ‏`--sequence.seed=…`.', 'On your computer: run the tests of a whole project with `--sequence.shuffle.tests`, three times. If something goes red, look at the number after `seed` at the beginning of the report, and repeat that same order with it: `--sequence.seed=…`.', 'إما أخضر ثلاث مرات، أو اختبار يعتمد على جاره وصار عندك ترتيب يكشفه كل مرة.', 'Either green three times, or a test that relies on its neighbour, and now you have an order that uncovers it every time.')
  ],
  drills: [
    V(B('اختبارات `stockOf` خضراء ولا ترى شيئاً: لا أحد فيها ينتظر فعلاً. أصلح الثلاثة حتى تلاحظ النسخ الأربع.', 'The tests of `stockOf` are green and see nothing: nobody in them really waits. Repair all three, until they notice the four versions.'),
      `// stock.js
const bags = { Decaf: 7, "House blend": 0 };
export async function stockOf(name) {
  await null;
  if (!(name in bags)) throw new Error("no such coffee: " + name);
  return bags[name];
}`, 'stock.test.js',
      `import { expect, it } from "vitest";
import { stockOf } from "./stock.js";

it("knows the number of bags", () => {
  expect(stockOf("Decaf")).toBeTruthy();
});
it("says zero, and not nothing", () => {
  expect(stockOf("House blend")).not.toBeUndefined();
});
it("refuses a name that is not there", async () => {
  try { await stockOf("Mocha"); } catch (error) { expect(error).toBeDefined(); }
});`,
      [[B('يعيد رقماً خاطئاً', 'it returns a wrong number'), `return bags[name];`, `return bags[name] && 1;`],
       [B('يعيد undefined بدل صفر', 'it returns undefined, and not zero'), `return bags[name];`, `return bags[name] || undefined;`],
       [B('لا يرفض اسماً غير موجود', 'it does not refuse an unknown name'), `throw new Error("no such coffee: " + name)`, `return 0`],
       [B('الخطأ لا يقول أي اسم', 'the error does not say which name'), ` + name);`, `);`]],
      [B('‏`expect(await stockOf("Decaf")).toBe(7)`، والدالة `async`.', '`expect(await stockOf("Decaf")).toBe(7)`, in an `async` function.'), B('الوعد نفسه دائماً «موجود»، لذلك كانت خضراء.', 'The promise itself is always “there”, which is why they were green.'), B('‏`await expect(stockOf("Mocha")).rejects.toThrow("Mocha")`.', '`await expect(stockOf("Mocha")).rejects.toThrow("Mocha")`.')],
      `import { expect, it } from "vitest";
import { stockOf } from "./stock.js";

it("knows the number of bags", async () => {
  expect(await stockOf("Decaf")).toBe(7);
});
it("says zero, and not nothing", async () => {
  expect(await stockOf("House blend")).toBe(0);
});
it("refuses a name that is not there", async () => {
  await expect(stockOf("Mocha")).rejects.toThrow("Mocha");
});`),
    V(B('رسالة «أُضيف إلى السلة» تظهر ثلاث ثوان ثم تختفي، وإن جاءت رسالة جديدة بدأ العدّ من جديد. اختبرها بساعة مزيّفة.', 'The note “added to the cart” shows for three seconds and then disappears, and when a new note comes the counting begins anew. Test it with a fake clock.'),
      `// toast.js
export function makeToast(ms = 3000) {
  let text = "", timer;
  return {
    show(next) {
      text = next;
      clearTimeout(timer);
      timer = setTimeout(() => { text = ""; }, ms);
    },
    read: () => text,
  };
}`, 'toast.test.js',
      `import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { makeToast } from "./toast.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it("shows the note", () => {
  const toast = makeToast();
  toast.show("Added: Decaf");
  expect(toast.read()).toBe("Added: Decaf");
});`,
      [[B('لا تختفي أبداً', 'it never disappears'), `text = ""; }, ms`, `}, ms`],
       [B('تختفي بعد ثانيتين', 'it disappears after two seconds'), `ms = 3000`, `ms = 2000`],
       [B('تبقى خمس ثوان', 'it stays for five seconds'), `ms = 3000`, `ms = 5000`],
       [B('الرسالة الثانية تختفي بموعد الأولى', 'the second note disappears at the time of the first'), `clearTimeout(timer);`, ``]],
      [B('عند 2999 ما زالت، وعند 3000 اختفت.', 'At 2999 it is still there, and at 3000 it is gone.'), B('للرسالة الثانية: أظهر الأولى، أدر 2000، أظهر الثانية، أدر 2000، ثم اقرأ.', 'For the second note: show the first, turn 2000, show the second, turn 2000, and then read.')],
      `import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { makeToast } from "./toast.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it("shows the note for exactly three seconds", () => {
  const toast = makeToast();
  toast.show("Added: Decaf");
  vi.advanceTimersByTime(2999);
  expect(toast.read()).toBe("Added: Decaf");
  vi.advanceTimersByTime(1);
  expect(toast.read()).toBe("");
});
it("counts anew for a new note", () => {
  const toast = makeToast();
  toast.show("Added: Decaf");
  vi.advanceTimersByTime(2000);
  toast.show("Added: Mug");
  vi.advanceTimersByTime(2000);
  expect(toast.read()).toBe("Added: Mug");
});`),
    V(B('الاختبارات جاهزة: اكتب `withLimit`. تعيد جواب الوعد إن جاء في الوقت، وترفض بـ`too slow` بعده، ولا تترك موعداً خلفها.', 'The tests are ready: write `withLimit`. It returns the answer of the promise if it comes in time, rejects with `too slow` after that, and leaves no appointment behind.'),
      `// limit.test.js
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { withLimit } from "./limit.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });
const after = (ms, value) => new Promise((done) => setTimeout(() => done(value), ms));

it("gives the answer when it comes in time", async () => {
  const answer = withLimit(after(1999, "28.00"), 2000);
  await vi.advanceTimersByTimeAsync(1999);
  expect(await answer).toBe("28.00");
  expect(vi.getTimerCount()).toBe(0);
});
it("is too slow after the limit", async () => {
  const check = expect(withLimit(after(9000, "28.00"), 2000)).rejects.toThrow("too slow");
  await vi.advanceTimersByTimeAsync(2000);
  await check;
});
it("passes an error on as it is, and clears up", async () => {
  await expect(withLimit(Promise.reject(new Error("503")), 2000)).rejects.toThrow("503");
  expect(vi.getTimerCount()).toBe(0);
});`, 'limit.js',
      `export async function withLimit(promise, ms) {
  return promise;
}`,
      null,
      [B('‏`Promise.race` بين الوعد ووعد آخر يرفض بعد `ms` (الأسبوع 13).', '`Promise.race` between the promise and another one that rejects after `ms` (week 13).'), B('‏`clearTimeout` في `finally`، فتعمل في الحالات الثلاث.', '`clearTimeout` in a `finally`, so that it runs in all three cases.')],
      `export async function withLimit(promise, ms) {
  let timer;
  const limit = new Promise((_, refuse) => {
    timer = setTimeout(() => refuse(new Error("too slow")), ms);
  });
  try {
    return await Promise.race([promise, limit]);
  } finally {
    clearTimeout(timer);
  }
}`),
    V(B('‏`makeCache` تتذكر الجواب عشر دقائق بـ`Date.now()`. اكتب اختبارات تلاحظ خمس نسخ. لا تنسَ: اسمان مختلفان، وفشل.', '`makeCache` remembers an answer for ten minutes, with `Date.now()`. Write tests that notice five versions. Do not forget: two different names, and a failure.'),
      `// cache.js
export function makeCache(load, ms = 10 * 60 * 1000) {
  const kept = new Map();
  return async function get(name) {
    const old = kept.get(name);
    if (old && Date.now() - old.at < ms) return old.value;
    const value = await load(name);
    kept.set(name, { value, at: Date.now() });
    return value;
  };
}`, 'cache.test.js',
      `import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { makeCache } from "./cache.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it("gives what was loaded", async () => {
  const get = makeCache(async (name) => name + "!");
  expect(await get("Decaf")).toBe("Decaf!");
});`,
      [[B('لا تتذكر شيئاً', 'it remembers nothing'), `kept.set(name, { value, at: Date.now() });`, ``],
       [B('لا تنسى أبداً', 'it never forgets'), `old && Date.now() - old.at < ms`, `old`],
       [B('تنسى بعد خمس دقائق', 'it forgets after five minutes'), `10 * 60`, `5 * 60`],
       [B('جواب واحد لكل الأسماء', 'one answer for all names'), `kept.get(name)`, `[...kept.values()][0]`],
       [B('تحفظ قبل أن يصل الجواب', 'it keeps something before the answer is there'), `const value = await load(name);`, `kept.set(name, { value: undefined, at: Date.now() }); const value = await load(name);`]],
      [B('‏`const load = vi.fn(async (name) => name + "!")`، ثم عُدّ نداءاته.', '`const load = vi.fn(async (name) => name + "!")`, and then count its calls.'), B('بعد تسع دقائق و59 ثانية: نداء واحد. وبعد عشر: اثنان.', 'After nine minutes and 59 seconds: one call. After ten: two.'), B('للفشل: ‏`mockRejectedValueOnce` ثم `mockResolvedValue`. المحاولة الثانية يجب أن تسأل من جديد.', 'For the failure: `mockRejectedValueOnce`, and then `mockResolvedValue`. The second try has to ask again.')],
      `import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { makeCache } from "./cache.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });
const MINUTE = 60 * 1000;

it("asks once in ten minutes", async () => {
  const load = vi.fn(async (name) => name + "!"), get = makeCache(load);
  await get("Decaf");
  vi.advanceTimersByTime(10 * MINUTE - 1);
  expect(await get("Decaf")).toBe("Decaf!");
  expect(load).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(1);
  await get("Decaf");
  expect(load).toHaveBeenCalledTimes(2);
});
it("keeps the names apart", async () => {
  const get = makeCache(async (name) => name + "!");
  await get("Decaf");
  expect(await get("Mug")).toBe("Mug!");
});
it("does not keep a failure", async () => {
  const load = vi.fn().mockRejectedValueOnce(new Error("503")).mockResolvedValue(28), get = makeCache(load);
  await expect(get("Decaf")).rejects.toThrow("503");
  expect(await get("Decaf")).toBe(28);
});`),
    V(B('هذا النص ينادي `new Date()` في الداخل، والعرض ينتهي مع آخر 31 يناير **في الرياض** (منتصف الليل هو ‎21:00Z‎). ثبّت الساعة واكتب جدولاً يلاحظ النسخ الأربع.', 'This text calls `new Date()` inside, and the offer ends with 31 January **in Riyadh** (midnight is 21:00Z). Fix the clock, and write a table that notices the four versions.'),
      `// banner.js
const END = Date.parse("2027-01-31T21:00:00Z"), HOUR = 60 * 60 * 1000;
export function banner() {
  const hours = Math.ceil((END - new Date().getTime()) / HOUR);
  if (hours <= 0) return "";
  if (hours > 48) return "Offer until 31 January";
  return hours === 1 ? "Last hour!" : hours + " hours left";
}`, 'banner.test.js',
      `import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { banner } from "./banner.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it.each([
  ["2027-01-10T12:00:00Z", "Offer until 31 January"],
])("at %s it says '%s'", (moment, want) => {
  vi.setSystemTime(new Date(moment));
  expect(banner()).toBe(want);
});`,
      [[B('ينتهي في 21 UTC من اليوم السابق', 'it ends a day early'), `2027-01-31T21`, `2027-01-30T21`],
       [B('ينتهي بمنتصف الليل في UTC', 'it ends at midnight in UTC'), `2027-01-31T21:00:00Z`, `2027-02-01T00:00:00Z`],
       [B('«1 hours left» في آخر ساعة', '“1 hours left” in the last hour'), `hours === 1 ? "Last hour!" : hours`, `hours`],
       [B('عند 48 ساعة بالضبط ما زال النص العام', 'at exactly 48 hours it is still the general text'), `hours > 48`, `hours >= 48`]],
      [B('‏48 ساعة بالضبط قبل النهاية: ‎2027-01-29T21:00:00Z‎.', 'Exactly 48 hours before the end: 2027-01-29T21:00:00Z.'), B('آخر ثانية: ‎2027-01-31T20:59:59Z‎، والنهاية نفسها: نص فارغ.', 'The last second: 2027-01-31T20:59:59Z. And the end itself: an empty text.')],
      `import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { banner } from "./banner.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

it.each([
  ["2027-01-10T12:00:00Z", "Offer until 31 January"],
  ["2027-01-29T21:00:00Z", "48 hours left"],
  ["2027-01-31T20:59:59Z", "Last hour!"],
  ["2027-01-31T21:00:00Z", ""],
])("at %s it says '%s'", (moment, want) => {
  vi.setSystemTime(new Date(moment));
  expect(banner()).toBe(want);
});`)
  ],
  code: [
    C(B('ملف اختبار لكود فيه وقت ووعود: هيكل كامل', 'A test file for code with time and promises: a whole skeleton'), `// poll.js
export async function waitUntilPaid(ask, { every = 2000, limit = 10000 } = {}) {
  const end = Date.now() + limit;
  while (true) {
    if ((await ask()) === "paid") return true;
    if (Date.now() + every > end) return false;
    await new Promise((go) => setTimeout(go, every));
  }
}

// poll.test.js
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { waitUntilPaid } from "./poll.js";

beforeEach(() => { vi.useFakeTimers(); });                       // before the code is called
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });  // always, even after a failure

it("sees the payment at the third question", async () => {
  const ask = vi.fn().mockResolvedValueOnce("open").mockResolvedValueOnce("open").mockResolvedValue("paid");
  const answer = waitUntilPaid(ask);                             // 1. begin, without waiting
  await vi.advanceTimersByTimeAsync(4000);                       // 2. turn the clock
  expect(await answer).toBe(true);                               // 3. and now wait
  expect(ask).toHaveBeenCalledTimes(3);
});
it("gives up after ten seconds", async () => {
  const ask = vi.fn().mockResolvedValue("open");
  const answer = waitUntilPaid(ask);
  await vi.advanceTimersByTimeAsync(10000);
  expect(await answer).toBe(false);
  expect(vi.getTimerCount()).toBe(0);                            // nothing is left behind
});`, { run: 'test' })
  ],
  words: [
    W('unhandled rejection', 'وعد فشل ولم يكن أحد ينتظره', 'a promise that failed while nobody was waiting for it', 'Unhandled Rejection … Errors  1 error'),
    W('rejects', 'تفحص أن الوعد فشل، ولماذا', 'checks that a promise failed, and why', 'await expect(priceOf("Mocha")).rejects.toThrow("no such");'),
    W('fake timers', 'ساعة واقفة في الاختبار تديرها بيدك', 'a clock in the test that stands still until you turn it', 'vi.useFakeTimers(); vi.advanceTimersByTime(300);'),
    W('setSystemTime', 'يجعل «الآن» لحظة تختارها', 'makes “now” a moment that you choose', 'vi.setSystemTime(new Date("2027-01-31T21:00:00Z"));'),
    W('beforeEach', 'خطاف يعمل قبل كل اختبار في مجموعته', 'a hook that runs before each test of its group', 'beforeEach(() => { cart = makeCart(); });'),
    W('shared state', 'شيء واحد يغيّره أكثر من اختبار', 'one thing that more than one test changes', 'const cart = makeCart();   // at the top of the file')
  ],
  read: [
    R('Vitest: timers', 'https://vitest.dev/guide/mocking/timers.html', 'الساعة المزيّفة في صفحة واحدة', 'The fake clock on one page'),
    R('Vitest: test hooks', 'https://vitest.dev/api/hooks.html', '‏`beforeEach` وأخواتها، ومتى تعمل كل واحدة', '`beforeEach` and its sisters, and when each of them runs')
  ],
  challenge: B('خذ `retry` من المثال الثالث، واجعلها تحترم `Retry-After`: إن كان في الخطأ حقل `wait` فانتظر هذه المدة بدل المدة المحسوبة (الأسبوع 14). اكتب الاختبار **أولاً**: خطأ يطلب 5 ثوان، فعند 4999 نداء واحد، وعند 5000 اثنان. انظر إليه أحمر، ثم اكتب السطر.',
        'Take `retry` from the third example, and make it respect `Retry-After`: if the error has a field `wait`, then wait that long, and not the time that was worked out (week 14). Write the test **first**: an error that asks for 5 seconds, so at 4999 there is one call, and at 5000 there are two. See it red, and then write the line.'),
  quiz: [
    Q(B('اختبار ✓، وفي آخر التقرير `Errors 1 error` و`Unhandled Rejection`. ما السبب الأغلب؟', 'A test has its ✓, and at the end of the report there is `Errors 1 error` and `Unhandled Rejection`. What is the most likely cause?'), [
      B('وعد في الاختبار ليس قبله `await`', 'A promise in the test without an `await` in front of it'),
      B('خطأ في Vitest نفسه، فأعيد تثبيته', 'A fault in Vitest itself, so I install it again'),
      B('الاختبار سليم، والخطأ من ملف آخر', 'The test is sound, and the error is from another file'),
      B('الجهاز بطيء، فأرفع مهلة الاختبار', 'The computer is slow, so I raise the limit of the test')
    ], B('انتهى الاختبار قبل أن يصل الجواب، ثم فشلت expect ولا أحد يستمع. كلمة await تعيد الفشل إلى مكانه.', 'The test was over before the answer came, and then the expect failed with nobody listening. The word await puts the failure where it belongs.')),
    Q(B('تريد أن تتأكد أن الكود ينتظر 300 جزء من الثانية بالضبط. ما الأفضل؟', 'You want to be sure that the code waits exactly 300 milliseconds. What is best?'), [
      B('ساعة مزيّفة: لا شيء عند 299، ونداء عند 300', 'A fake clock: nothing at 299, and a call at 300'),
      B('انتظار حقيقي 300 ثم فحص النداء مباشرة', 'Really waiting 300, and then checking for the call'),
      B('انتظار ثانية كاملة كي أكون في أمان', 'Waiting a whole second, to be on the safe side'),
      B('قراءة الرقم 300 من نص ملف الكود', 'Reading the number 300 from the text of the code')
    ], B('الانتظار الحقيقي بطيء ويتقلب مع حمل الجهاز، والثانية الكاملة لا تلاحظ أن المدة صارت 800.', 'Real waiting is slow, and changes with the load of the computer. And the whole second does not notice that the time has become 800.')),
    Q(B('السطر الأول: ‏`const answer = await retry(work);` والثاني يدير الساعة المزيّفة. ماذا يحدث؟', 'The first line is `const answer = await retry(work);` and the second one turns the fake clock. What happens?'), [
      B('يقف حتى تنتهي المهلة: لا أحد يدير الساعة', 'It stands until the limit is over: nobody turns the clock'),
      B('يعمل، لكنه ينتظر الوقت الحقيقي كله', 'It works, but it waits for all of the real time'),
      B('يعمل، لأن `await` تدير الساعة وحدها', 'It works, as `await` turns the clock by itself'),
      B('يفشل فوراً برسالة من `retry` نفسها', 'It fails at once, with a message from `retry` itself')
    ], B('الساعة واقفة، والسطر الذي يديرها لا يُصل إليه. ابدأ دون await، ثم أدر الساعة، ثم انتظر الجواب.', 'The clock stands still, and the line that turns it is never reached. Begin without await, then turn the clock, and then wait for the answer.')),
    Q(B('الاختبار الثالث يفشل حين تشغّله وحده، وينجح مع الباقي. ماذا يعني؟', 'The third test fails when you run it alone, and passes with the others. What does it mean?'), [
      B('يعتمد على شيء تركه اختبار قبله', 'It relies on something that an earlier test left behind'),
      B('يجب أن نشغّل الملف كله معاً دائماً', 'We always have to run the whole file together'),
      B('الأول مخطئ، لأنه يعمل قبل الثالث', 'The first one is wrong, as it runs before the third'),
      B('‏Vitest يحتاج إلى اختبارين على الأقل', 'Vitest needs at least two tests in a file')
    ], B('حالة مشتركة. ابنِ ما يحتاج إليه داخل الاختبار أو في beforeEach، فينجح وحده وبأي ترتيب.', 'Shared state. Build what it needs inside the test or in beforeEach, and it will pass alone and in any order.')),
    Q(B('الخادم في UTC والعرض ينتهي بمنتصف ليل الرياض. أي لحظتين تجرب أولاً؟', 'The server is in UTC, and the offer ends at midnight in Riyadh. Which two moments do you try first?'), [
      '`20:59:59Z`, `21:00:00Z`',
      '`23:59:59Z`, `00:00:00Z`',
      '`02:59:59Z`, `03:00:00Z`',
      '`11:59:59Z`, `12:00:00Z`'
    ], B('الرياض تسبق UTC بثلاث ساعات، فمنتصف ليلها هو التاسعة مساءً في UTC. والحد وجاره يكشفان الخطأ.', 'Riyadh is three hours ahead of UTC, so its midnight is nine in the evening in UTC. The border and its neighbour uncover the mistake.')),
    T(B('كم مرة نوديت `tick` فعلاً؟ اكتب الرقم.\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("ticks", () => {\n  vi.useFakeTimers();\n  const tick = vi.fn();\n  setInterval(tick, 250);\n  vi.advanceTimersByTime(999);\n  expect(tick).toHaveBeenCalledTimes(4);\n});\n```', 'How often was `tick` really called? Write the number.\n\n```js\nimport { expect, it, vi } from "vitest";\n\nit("ticks", () => {\n  vi.useFakeTimers();\n  const tick = vi.fn();\n  setInterval(tick, 250);\n  vi.advanceTimersByTime(999);\n  expect(tick).toHaveBeenCalledTimes(4);\n});\n```'), ['3'], B('عند 250 و500 و750، والرابعة عند 1000، أي بعد جزء واحد من الثانية. والرسالة تقول: but got 3 times.', 'At 250, 500 and 750. The fourth would be at 1000, one millisecond later. The message says: but got 3 times.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nasync function priceOf(name) { return 28; }\nconst price = priceOf("Decaf");\nconsole.log(price === 28);\n```', 'What is printed?\n\n```js\nasync function priceOf(name) { return 28; }\nconst price = priceOf("Decaf");\nconsole.log(price === 28);\n```'), ['false'], B('‏`price` وعد بالرقم، لا الرقم. لذلك لا تقول `expect` شيئاً مفيداً عنه قبل `await`.', '`price` is a promise of the number, and not the number. That is why an `expect` says nothing useful about it before an `await`.'), {}),
    T(B('أي كلمة بين `expect(promise)` و`toThrow` تفحص أن الوعد فشل؟', 'Which word between `expect(promise)` and `toThrow` checks that the promise failed?'), ['rejects', '.rejects'], B('وقبل السطر كله await. وهي أفضل من try وcatch، لأنها تفشل أيضاً حين لا يُرفض الوعد.', 'With an await in front of the whole line. It is better than try and catch, as it also fails when the promise was not refused.'), {}),
    O(B('رتّب اختبار دالة فيها انتظار ووعود.', 'Put in order the test of a function with waiting and promises in it.'), [
      B('شغّل الساعة المزيّفة', 'Start the fake clock'),
      B('نادِ الدالة دون `await`، واحفظ الوعد', 'Call the function without `await`, and keep the promise'),
      B('أدر الساعة بالأمر المنتهي بـ`Async`', 'Turn the clock, with the command that ends in `Async`'),
      B('انتظر الوعد وافحص الجواب', 'Wait for the promise, and check the answer'),
      B('أعد الساعة الحقيقية في `afterEach`', 'Bring the real clock back in `afterEach`')
    ], B('من ينتظر قبل أن يدير الساعة يقف إلى الأبد، ومن يشغّل المزيّفة بعد النداء لا تحرّك مواعيده.', 'Whoever waits before turning the clock stands there for ever, and a fake clock that starts after the call does not move its appointments.'))
  ]
};
