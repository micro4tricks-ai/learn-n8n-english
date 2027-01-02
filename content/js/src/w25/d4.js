// JavaScript week 25, day 4 — where data comes in: `any` and `unknown`, what `as` really promises, a question that you write yourself, a list that serves the check and the types, and one description for both with Zod.
// Checked 2027-01-02: TypeScript handbook and the notes of 3.4, 4.9 and 5.5; the examples ran with TypeScript 6.0.3 and 7.0.2, and the Zod ones with Zod 4.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('عند الأبواب', 'At the gates'),
  goal: B('تعرف أين تسكت TypeScript ولماذا، وتستقبل البيانات كـ`unknown`، وتكتب باباً يفحص ما تستعمله، وتجعل قائمة واحدة أو وصفاً واحداً يعطي الفحص والنوع معاً.',
        'You know where TypeScript goes silent and why, take data in as `unknown`, write a gate that checks what you use, and let one list or one description give both the check and the type.'),
  learn: [
    L(B('‏`any` تُطفئ، و`unknown` تسأل', '`any` turns it off, and `unknown` asks'),
      B('كتبت الأنواع كلها، والفحص ساكت. ثم وصل السعر نصاً من الـ API، فصار المجموع `92.5015`. أين كانت TypeScript؟\n\n‏`JSON.parse` تعيد نوعاً اسمه **`any`**، ومعناه «لا تسأل عن شيء». تضعه حيث تشاء، وتقرأ منه أي حقل، ولو بخطأ كتابة. والأسوأ أنه **ينتشر**: حقل من `any` هو `any`، وناتج حسابه غالباً `any` كذلك. كلمة واحدة في أول الملف، ونصف الملف بلا فحص.\n\nو`await response.json()` في المتصفح تفعل الشيء نفسه.\n\n**البديل `unknown`:** «لا أعرف ما هذا». تستطيع أن تضع فيه أي شيء، لكن لا تستطيع أن **تستعمله** قبل أن تسأل، كما تعلمت أمس.\n\n| | `any` | `unknown` |\n|---|---|---|\n| تضع فيه أي قيمة | نعم | نعم |\n| تقرأ منه حقلاً مباشرة | نعم، بلا فحص | لا، اسأل أولاً |\n| تعطيه لمن يريد رقماً | نعم، بلا فحص | لا، اسأل أولاً |\n\nفاكتب: `const data: unknown = JSON.parse(text);`. كلمة واحدة، والفحص عاد إلى العمل.\n\n**والخطأ في `catch`** نوعه `unknown` أيضاً، لأن `throw` تقبل أي شيء، حتى نصاً. فاسأل: `error instanceof Error ? error.message : String(error)`.',
        'You wrote all the types, and the check is silent. Then the price came from the API as text, and the total was `92.5015`. Where was TypeScript?\n\n`JSON.parse` returns a type with the name **`any`**, which means “ask about nothing”. You can put it anywhere, and read any field from it, even one with a typing mistake. And what is worse, it **spreads**: a field of an `any` is an `any`, and what you work out with it mostly is one too. One word at the top of the file, and half of the file is not checked.\n\n`await response.json()` in the browser does the same.\n\n**The other choice is `unknown`:** “I do not know what this is”. You can put anything into it, but you cannot **use** it before you ask, as you learned yesterday.\n\n| | `any` | `unknown` |\n|---|---|---|\n| You can put any value into it | yes | yes |\n| You can read a field at once | yes, without a check | no, ask first |\n| You can hand it to who wants a number | yes, without a check | no, ask first |\n\nSo write `const data: unknown = JSON.parse(text);`. It is one word, and the check is back at work.\n\n**And the error in a `catch`** is `unknown` too, because `throw` takes anything, even text. So ask: `error instanceof Error ? error.message : String(error)`.'),
      `type Order = { id: string; total: number };
const text = '{ "id": "MK-1", "total": "92.50" }';           // the total came as text

const order: Order = JSON.parse(text);                        // any: nobody asks
console.log(order.total + 15);                                // not one message, and a wrong total
console.log(JSON.parse(text).totl);                           // a typing mistake, and no message either

const data: unknown = JSON.parse(text);
console.log(data.total);                                      // now there is a message
if (typeof data === "object" && data !== null && "total" in data) {
  console.log(typeof data.total === "number" ? data.total + 15 : "the total is no number");
}`,
      B('أضفت `: any` لتسكت رسالة واحدة في وسيط دالة. ومن يومها لم يُفحص شيء مما تعيده تلك الدالة، في أحد عشر ملفاً.', 'You added `: any` to a parameter to make one message go away. Since that day nothing that this function returns has been checked, in eleven files.'), { run: 'ts', err: 1 }),
    L(B('‏`as`: وعد لا فحص', '`as`: a promise, and no check'),
      B('أغلب الأمثلة على الإنترنت تكتب: `const order = JSON.parse(text) as Order;`. يبدو كأنه تحويل أو فحص. وليس أياً منهما.\n\n‏**`as Order` تعني «صدّقني، هو `Order`».** تُمحى قبل التشغيل، ولا يبقى منها شيء. لا تسأل عن حقل، ولا تحوّل نصاً إلى رقم. فإن كان كلامك خطأ، عرفت من خطأ **بعيد**، في ملف لا علاقة له بالأمر.\n\nفي المثال ثلاثة طلبات. الأول سليم. والثاني فيه الكمية نص، فالجواب `"02"` بلا خطأ. والثالث يتوقف عند `reduce`، لا حيث دخلت البيانات.\n\nومن العائلة نفسها:\n\n- ‏**`!`**: «صدّقني، ليس `null`».\n- ‏**`as unknown as Order`**: قالت لك TypeScript إن هذا لا يمكن، فرفعت صوتك.\n\n**متى تُقبل؟** حين تعرف شيئاً لا تستطيع TypeScript أن تراه، **وقد تأكدت منه فعلاً**. فيكون معها سطر يقول كيف تأكدت. مثلاً: «أضفنا هذا المفتاح قبل سطرين».\n\n**وفي الصفحة:** ‏`document.querySelector(".phone") as HTMLInputElement` وعد كذلك. والفحص الحقيقي ليس أطول بكثير: `if (!(field instanceof HTMLInputElement)) throw new Error("no phone field");`.\n\nقاعدة سهلة: **كل `as` في المراجعة سؤال: كيف تعرف؟**',
        'Most examples on the internet write `const order = JSON.parse(text) as Order;`. It looks as if it changed something, or checked something. It does neither.\n\n**`as Order` means “believe me, this is an `Order`”.** It is taken away before the program runs, and nothing of it is left. It asks about no field, and turns no text into a number. If you were wrong, you hear about it from an error **far away**, in a file that has nothing to do with it.\n\nThere are three orders in the example. The first is fine. In the second the quantity is text, so the answer is `"02"`, without an error. The third stops at `reduce`, and not where the data came in.\n\nOf the same family:\n\n- **`!`**: “believe me, it is not `null`”.\n- **`as unknown as Order`**: TypeScript told you that this cannot be, and you raised your voice.\n\n**When is it fine?** When you know something that TypeScript cannot see, **and really made sure of it**. Then a line next to it says how. For example: “we added this key two lines above”.\n\n**And in a page:** `document.querySelector(".phone") as HTMLInputElement` is a promise too. The real check is not much longer: `if (!(field instanceof HTMLInputElement)) throw new Error("no phone field");`.\n\nAn easy rule: **each `as` in a review is a question: how do you know?**'),
      `type Order = { id: string; items: { name: string; bags: number }[] };

const load = (text: string) => JSON.parse(text) as Order;      // believe me
const bags = (order: Order): number => order.items.reduce((sum, item) => sum + item.bags, 0);

for (const text of [
  '{ "id": "MK-1", "items": [{ "name": "Decaf", "bags": 2 }] }',
  '{ "id": "MK-2", "items": [{ "name": "Decaf", "bags": "2" }] }',
  '{ "id": "MK-3", "lines": [] }',
]) {
  try { console.log(JSON.stringify(bags(load(text)))); }
  catch (error) { console.log(error instanceof Error ? error.message : String(error)); }
}`,
      B('غيّر مزوّد الـ API اسم `items` إلى `lines`. فحصك أخضر، لأن النوع الذي كتبته أنت لم يتغير. وعند الزبائن صفحة بيضاء.', 'The maker of the API changed the name `items` to `lines`. Your check is green, because the type that you wrote yourself did not change. And your customers see a white page.'), { run: 'ts' }),
    L(B('افحص عند الحدود', 'Check at the edge'),
      B('برنامجك مدينة لها سور. في الداخل كل شيء له نوع، وتثق به. والخطر يدخل من **الأبواب**:\n\n- جواب `fetch`، و`req.body`.\n- ملف، أو `localStorage`.\n- متغيرات البيئة `process.env`: كلها نصوص، أو غير موجودة.\n\nعند كل باب دالة واحدة. تأخذ `unknown`، وتعيد نوعاً أكيداً **أو ترمي خطأ يقول ما الناقص**. وبعدها لا تسأل مرة أخرى في أي مكان.\n\n**كيف تقول لـ TypeScript إن سؤالك كافٍ؟** بدالة تعيد `value is Order` بدل `boolean`. اسمها **type guard**:\n\n```ts\nconst isOrder = (value: unknown): value is Order => …\n```\n\nإن أعادت `true`، صارت القيمة في ذلك الفرع `Order`. وتعمل مع `filter` أيضاً: ‏`list.filter(isOrder)` مصفوفة من `Order`.\n\n**فخ كبير:** TypeScript **تصدّق** هذه الدالة، ولا تفحص ما في داخلها. لو كتبت فيها `"id" in value` فقط، لصدّقتك في `total` أيضاً. فاسأل عن **كل حقل في النوع**، واختبرها ببيانات سيئة.\n\n**وصف ما تستعمله فقط، ثم افحصه.** حقلان من ستين؟ فالنوع فيه حقلان، والفحص سؤالان. وأعد كائناً جديداً فيه هذان الحقلان، فلا يتسلل الباقي إلى الداخل.',
        'Your program is a town with a wall. Inside, everything has a type, and you trust it. Danger comes in through the **gates**:\n\n- the answer of a `fetch`, and `req.body`.\n- a file, or `localStorage`.\n- the environment variables in `process.env`: they are all texts, or not there.\n\nAt each gate stands one function. It takes an `unknown`, and returns a sure type **or throws an error that says what is missing**. After that you never ask again, anywhere.\n\n**How do you tell TypeScript that your question is enough?** With a function that returns `value is Order` in place of `boolean`. It is called a **type guard**:\n\n```ts\nconst isOrder = (value: unknown): value is Order => …\n```\n\nIf it returns `true`, the value is an `Order` in that branch. It works with `filter` too: `list.filter(isOrder)` is an array of `Order`.\n\n**A big trap:** TypeScript **believes** this function, and does not check what is inside it. If it only said `"id" in value`, you would be believed about `total` as well. So ask about **every field of the type**, and test it with bad data.\n\n**Describe only what you use, and then check that.** Two fields out of sixty? Then the type has two fields, and the check has two questions. And return a new object with these two, so that the others do not slip inside.'),
      `type Order = { id: string; total: number };

const isOrder = (value: unknown): value is Order =>
  typeof value === "object" && value !== null &&
  "id" in value && typeof value.id === "string" &&
  "total" in value && typeof value.total === "number" && Number.isFinite(value.total);

function readOrder(value: unknown): Order {
  if (!isOrder(value)) throw new Error("this is no order: " + JSON.stringify(value));
  return { id: value.id, total: value.total };                 // only what we use
}

const answer: unknown = JSON.parse('[{ "id": "MK-1", "total": 92, "ip": "10.0.0.7" }, { "id": "MK-2", "total": "92" }, null]');
if (Array.isArray(answer)) {
  console.log(answer.filter(isOrder).length, "good of", answer.length);
  for (const item of answer) {
    try { console.log(readOrder(item)); }
    catch (error) { console.log(error instanceof Error ? error.message : String(error)); }
  }
}`,
      B('‏`filter(isOrder)` ترك الطلبات السيئة بصمت. فجاء يوم ترك فيه 300 طلب، ولم يعرف أحد. عدّ ما تركته، واكتبه في السجل.', '`filter(isOrder)` left out the bad orders in silence. One day it left out 300 of them, and nobody knew. Count what you leave out, and write it to the log.'), { run: 'ts' }),
    L(B('قائمة واحدة لعملين', 'One list for two jobs'),
      B('الحالات مكتوبة في النوع: `"new" | "paid" | "sent"`. والنوع يُمحى. فكيف تفحص وقت التشغيل أن النص الذي وصل واحد منها؟ كتبت مصفوفة بالكلمات نفسها. صارت قائمتين، وستختلفان.\n\n**اكتب المصفوفة، وخذ النوع منها:**\n\n```ts\nconst STATUSES = ["new", "paid", "sent"] as const;\ntype Status = (typeof STATUSES)[number];\n```\n\n- ‏**`as const`** تعني «هذه القيم كما هي، ولن تتغير». فنوعها الكلمات الثلاث بعينها، لا `string[]`. وهي ليست وعداً كاذباً مثل `as Order`، بل تزيد الدقة.\n- ‏`typeof STATUSES` هنا نوع المصفوفة، و`[number]` «أي عنصر فيها». سيأتي شرحهما الأسبوع القادم، ويكفي الآن أن تعرف السطرين.\n\nأضف كلمة إلى المصفوفة، فيعرفها الفحص والنوع معاً.\n\n**و`satisfies` تفحص ولا توسّع.** جدول رسوم المدن. جرّب الطريقتين:\n\n- ‏`const fees: Record<string, number> = { … }`: كل مفتاح مقبول عند القراءة. فـ`fees.Riyad` بلا رسالة، وقيمتها `undefined`.\n- ‏`const fees = { … } satisfies Record<string, number>`: تفحص أن القيم أرقام، **وتتذكر المفاتيح بعينها**. فخطأ الكتابة يظهر.\n\nاستعمل `satisfies` مع الجداول والإعدادات التي تكتبها بيدك. ومع `Record<Status, …>` تعترض أيضاً إن نسيت حالة.',
        'The statuses are written in a type: `"new" | "paid" | "sent"`. And a type is taken away. So how do you check at run time that the text that came in is one of them? You wrote an array with the same words. Now there are two lists, and they will disagree.\n\n**Write the array, and take the type from it:**\n\n```ts\nconst STATUSES = ["new", "paid", "sent"] as const;\ntype Status = (typeof STATUSES)[number];\n```\n\n- **`as const`** means “these values as they are, and they will not change”. So its type is these three words, and not `string[]`. It is no promise that may be false, like `as Order`; it makes the type more exact.\n- `typeof STATUSES` here is the type of the array, and `[number]` is “any item in it”. Next week explains both. For now it is enough to know the two lines.\n\nAdd a word to the array, and both the check and the type know it.\n\n**And `satisfies` checks without making wider.** Take a table with a delivery fee per city, and try both ways:\n\n- `const fees: Record<string, number> = { … }`: any key is fine when you read. So `fees.Riyad` gives no message, and is `undefined`.\n- `const fees = { … } satisfies Record<string, number>`: it checks that the values are numbers, **and remembers the exact keys**. So a typing mistake shows.\n\nUse `satisfies` for tables and settings that you write by hand. With `Record<Status, …>` it also complains if you forgot a status.'),
      `const STATUSES = ["new", "paid", "sent"] as const;
type Status = (typeof STATUSES)[number];                              // "new" | "paid" | "sent"
const isStatus = (word: string): word is Status => STATUSES.some(status => status === word);
console.log(isStatus("paid"), isStatus("payed"));

const label = { new: "New", paid: "Paid" } satisfies Record<Status, string>;       // one is missing
console.log(label.paid);

const loose: Record<string, number> = { Riyadh: 15, Jeddah: 25 };
console.log(loose.Riyad);                                             // no message
const exact = { Riyadh: 15, Jeddah: 25 } satisfies Record<string, number>;
console.log(exact.Riyad);                                             // a message`,
      B('أُضيفت `"returned"` إلى النوع، ونُسيت في المصفوفة التي يفحص بها الخادم. فرُفض كل طلب راجع، برسالة «حالة غير معروفة».', '`"returned"` was added to the type, and forgotten in the array that the server checks with. So each order that came back was refused, with “unknown status”.'), { run: 'ts', err: 1 }),
    L(B('وصف واحد: الفحص والنوع', 'One description: the check and the type'),
      B('كتبت `type Order`، ثم `isOrder` بالحقول نفسها. حقل جديد يعني تعديلين، ومن ينسى الثاني لا يعرف. هذه قائمتان مرة أخرى.\n\n**‏Zod، التي رأيتها في أسبوع Express، تعطيك الاثنين من وصف واحد.** الوصف كائن JavaScript، فيبقى وقت التشغيل ويفحص. وTypeScript تقرأ منه النوع:\n\n`type Order = z.infer<typeof Order>;`\n\nأضف حقلاً في الوصف، فيعرفه الفحص والنوع والمحرر. والأخطاء تأتي كلها معاً، وفيها مكان كل واحد، مثل `items[0].bags`.\n\n**أي وصف لأي باب؟**\n\n- بيانات يرسلها الناس إليك: ‏`z.strictObject`. الحقل الزائد خطأ، فربما كتبوا اسماً بشكل خطأ.\n- جواب API عند غيرك: ‏`z.object`، بالحقول التي تستعملها فقط. سيضيفون حقولاً يوماً، ولا يجوز أن يتوقف برنامجك لذلك.\n\n**وهل تحتاج إليها دائماً؟** لا. باب واحد بحقلين: دالة صغيرة مثل التي كتبتها تكفي. خمسة أبواب بأشكال متداخلة: الوصف أوضح وأقصر، والأخطاء أفضل.\n\n**والآن تكتمل الصورة:** TypeScript تحرس الداخل قبل التشغيل، والفحص يحرس الأبواب وقت التشغيل. واحد منهما لا يغني عن الآخر.\n\nهذا الملف يحتاج إلى `npm install zod`، فلا يعمل هنا. جرّبه في مشروعك.',
        'You wrote a `type Order`, and then an `isOrder` with the same fields. A new field means two changes, and who forgets the second does not find out. Those are two lists again.\n\n**Zod, which you saw in the week about Express, gives you both from one description.** The description is a JavaScript object, so it is still there at run time, and checks. And TypeScript reads the type from it:\n\n`type Order = z.infer<typeof Order>;`\n\nAdd a field to the description, and the check, the type and the editor know it. The faults come all together, each with its place, such as `items[0].bags`.\n\n**Which description for which gate?**\n\n- Data that people send to you: `z.strictObject`. A field too many is a fault, as they may have written a name wrong.\n- The answer of an API that belongs to others: `z.object`, with only the fields that you use. They will add fields one day, and your program must not stop because of that.\n\n**And do you always need it?** No. One gate with two fields: a small function like the one you wrote is enough. Five gates with shapes inside shapes: the description is clearer and shorter, and its messages are better.\n\n**And now the picture is whole:** TypeScript guards the inside before the program runs, and the check guards the gates while it runs. Neither can do the work of the other.\n\nThis file needs `npm install zod`, so it does not run here. Try it in your own project.'),
      `import { z } from "zod";

const Order = z.strictObject({
  id: z.string().regex(/^MK-\\d+$/),
  items: z.array(z.strictObject({ name: z.string().min(1), bags: z.int().min(1).max(50) })).min(1),
  note: z.string().max(300).optional(),
});
type Order = z.infer<typeof Order>;       // { id: string; items: { name: string; bags: number }[]; note?: string }

export function readOrder(data: unknown): Order {
  const result = Order.safeParse(data);
  if (!result.success) throw new Error("bad order\\n" + z.prettifyError(result.error));
  return result.data;                     // checked, and typed
}

const order = readOrder(JSON.parse('{ "id": "MK-1", "items": [{ "name": "Decaf", "bags": "2" }], "nota": "ring" }'));
console.log(order.items.length);
// Error: bad order
// ✖ Invalid input: expected number, received string
//   → at items[0].bags
// ✖ Unrecognized key: "nota"`,
      B('استعملت `z.strictObject` لجواب شركة التوصيل. أضافت الشركة حقلاً ليلاً، ففشل كل طلب حتى الصباح.', 'You used `z.strictObject` for the answer of the delivery company. The company added a field one night, and every order failed until the morning.'), { show: 1, lang: 'ts' })
  ],
  practice: [
    P('في المثال الأول غيّر `const order: Order = JSON.parse(text)` إلى `const order: Order = data`.', 'In the first example change `const order: Order = JSON.parse(text)` to `const order: Order = data`, and move that line below `data`.', 'رسالة: ‏`unknown` لا تُعطى لمن يريد `Order`.', 'A message: an `unknown` cannot be handed to who wants an `Order`.'),
    P('في المثال الثاني بدّل `as Order` بنوع عائد: ‏`(text: string): Order => JSON.parse(text)`.', 'In the second example replace `as Order` with a return type: `(text: string): Order => JSON.parse(text)`.', 'لم يتغير شيء. ‏`any` تمرّ من النوع العائد أيضاً.', 'Nothing changed. An `any` gets past a return type too.'),
    P('في المثال الثالث احذف السؤال عن `total` من `isOrder`.', 'In the third example remove the questions about `total` from `isOrder`.', 'لا رسالة! والطلب الثاني صار «سليماً»، وسعره نص.', 'No message! And the second order is now “good”, with a total that is text.'),
    P('في المثال الرابع أضف `"returned"` إلى `STATUSES`.', 'In the fourth example add `"returned"` to `STATUSES`.', '‏`label` ينقصه الآن مفتاحان.', '`label` now misses two keys.'),
    P('ابحث في مشاريعك عن `JSON.parse` و`.json()` و`process.env`.', 'Search your projects for `JSON.parse`, `.json()` and `process.env`.', 'هذه أبوابك. كم واحداً منها عليه فحص؟', 'These are your gates. How many of them have a check?'),
    P('في مجلد جديد ثبّت `zod`، وانسخ المثال الخامس، وشغّله.', 'In a new folder install `zod`, copy the fifth example, and run it.', 'الخطآن معاً، ومكان الأول `items[0].bags`.', 'Both faults together, and the place of the first is `items[0].bags`.')
  ],
  drills: [
    X(B('اكتب `reason(error)` ووسيطها `unknown`: خطأ `Error` يعطي `message`، والنص كما هو، وكائن فيه حقل `message` نصي يعطي ذلك الحقل، وأي شيء آخر يعطي `"unknown error"`. بلا `any` وبلا `as`.', 'Write `reason(error)`, with a parameter of type `unknown`: an `Error` gives its `message`, a text stays as it is, an object with a field `message` that is text gives that field, and anything else gives `"unknown error"`. Without `any` and without `as`.'),
      `function reason(error: any): string {
  return error.message;
}`,
      `expect(reason(new TypeError("no network")), "no network");
expect(reason("stopped"), "stopped");
expect(reason({ message: "limit reached", code: 429 }), "limit reached");
expect([null, undefined, 5, {}, { message: 7 }, []].map(reason), Array(6).fill("unknown error"), "all the rest");
const takes: __Same<Parameters<typeof reason>[0], unknown> = true; //: the parameter is unknown
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('‏`error instanceof Error` أولاً، ثم `typeof error === "string"`.', 'First `error instanceof Error`, and then `typeof error === "string"`.'), B('للكائن أربعة أسئلة: ‏`typeof … === "object"`، وليس `null`، و`"message" in error`، ونوع الحقل.', 'An object needs four questions: `typeof … === "object"`, it is not `null`, `"message" in error`, and the type of the field.')],
      `function reason(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  if (typeof error === "object" && error !== null && "message" in error && typeof error.message === "string") return error.message;
  return "unknown error";
}`),
    X(B('اكتب الباب `readCoffee(value)`: يأخذ `unknown`، ويعيد `Coffee` جديداً بالحقلين فقط. الاسم نص غير فارغ، والسعر رقم حقيقي لا يقل عن صفر. وإلا يرمي خطأ فيه اسم الحقل السيئ: ‏`name` أو `price`. وما ليس كائناً يرمي خطأ فيه كلمة `object`.', 'Write the gate `readCoffee(value)`: it takes an `unknown`, and returns a new `Coffee` with only the two fields. The name is a text that is not empty, and the price a real number that is not below zero. Otherwise it throws an error with the name of the bad field in it, `name` or `price`. What is no object throws an error with the word `object`.'),
      `type Coffee = { name: string; price: number };

function readCoffee(value: unknown): Coffee {
  return value as Coffee;
}`,
      `expect(readCoffee({ name: "Decaf", price: 100, farm: "Huila" }), { name: "Decaf", price: 100 }, "only the two fields");
expect(readCoffee({ name: "Sample", price: 0 }), { name: "Sample", price: 0 }, "a price of zero is fine");
const fails = (value: unknown): string => {
  try { readCoffee(value); return "no error"; } catch (error) { return error instanceof Error ? error.message : "no Error object"; }
};
for (const value of [{ price: 5 }, { name: "", price: 5 }, { name: 7, price: 5 }]) assert(/name/.test(fails(value)), JSON.stringify(value) + " must throw an error about name, and gave: " + fails(value));
for (const value of [{ name: "x" }, { name: "x", price: "5" }, { name: "x", price: NaN }, { name: "x", price: Infinity }, { name: "x", price: -1 }]) assert(/price/.test(fails(value)), String(value.price) + " must throw an error about price, and gave: " + fails(value));
for (const value of [null, undefined, "Decaf", 5]) assert(/object/.test(fails(value)), String(value) + " must throw an error about object, and gave: " + fails(value));
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('ابدأ بـ: ‏`if (typeof value !== "object" || value === null) throw new Error("an object was expected");`', 'Begin with `if (typeof value !== "object" || value === null) throw new Error("an object was expected");`'), B('ثم `if (!("name" in value) || typeof value.name !== "string" || …)`.', 'Then `if (!("name" in value) || typeof value.name !== "string" || …)`.'), B('‏`Number.isFinite` ترفض `NaN` و`Infinity`.', '`Number.isFinite` refuses `NaN` and `Infinity`.')],
      `type Coffee = { name: string; price: number };

function readCoffee(value: unknown): Coffee {
  if (typeof value !== "object" || value === null) throw new Error("an object was expected");
  if (!("name" in value) || typeof value.name !== "string" || value.name === "") throw new Error("name: a text was expected");
  if (!("price" in value) || typeof value.price !== "number" || !Number.isFinite(value.price) || value.price < 0) throw new Error("price: a number from 0 up was expected");
  return { name: value.name, price: value.price };
}`),
    X(B('اكتب الحارس `isOrder` لهذا النوع، ثم `readOrders(text)`. تعيد `{ orders, skipped }`: الطلبات السليمة، وعدد ما تُرك. ونص ليس JSON أو ليس مصفوفة يرمي خطأ. بلا `any` وبلا `as`.', 'Write the guard `isOrder` for this type, and then `readOrders(text)`. It returns `{ orders, skipped }`: the good orders, and how many were left out. A text that is no JSON, or no array, throws an error. Without `any` and without `as`.'),
      `type Order = { id: string; bags: number; paid: boolean };

const isOrder = (value: unknown): value is Order =>
  typeof value === "object" && value !== null && "id" in value;

function readOrders(text: string): { orders: Order[]; skipped: number } {
  const list = JSON.parse(text);
  return { orders: list.filter(isOrder), skipped: 0 };
}`,
      `const good = { id: "MK-1", bags: 2, paid: true };
expect([isOrder(good), isOrder({ ...good, paid: false })], [true, true], "good orders");
const bad: unknown[] = [null, "MK-1", { ...good, id: 1 }, { ...good, bags: "2" }, { ...good, paid: "yes" }, { id: "MK-2", bags: 2 }, { id: "MK-2", paid: true }, { bags: 2, paid: true }];
expect(bad.map(isOrder), bad.map(() => false), "bad orders: null, a text, and one wrong field in each");
expect(readOrders(JSON.stringify([good, ...bad])), { orders: [good], skipped: 8 });
expect(readOrders("[]"), { orders: [], skipped: 0 });
for (const text of ["{oops", "{}", "null", '"MK-1"']) {
  let threw = false;
  try { readOrders(text); } catch { threw = true; }
  assert(threw, "readOrders must throw for " + text);
}
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('في الحارس سؤالان لكل حقل: هل هو موجود، وما نوعه؟', 'The guard has two questions per field: is it there, and what type is it?'), B('‏`const list: unknown = JSON.parse(text);` ثم `if (!Array.isArray(list)) throw …`.', '`const list: unknown = JSON.parse(text);`, and then `if (!Array.isArray(list)) throw …`.'), B('‏`skipped` هي طول القائمة ناقص عدد السليم.', '`skipped` is the length of the list minus the number of good ones.')],
      `type Order = { id: string; bags: number; paid: boolean };

const isOrder = (value: unknown): value is Order =>
  typeof value === "object" && value !== null &&
  "id" in value && typeof value.id === "string" &&
  "bags" in value && typeof value.bags === "number" &&
  "paid" in value && typeof value.paid === "boolean";

function readOrders(text: string): { orders: Order[]; skipped: number } {
  const list: unknown = JSON.parse(text);
  if (!Array.isArray(list)) throw new Error("an array was expected");
  const orders = list.filter(isOrder);
  return { orders, skipped: list.length - orders.length };
}`),
    X(B('عندك قائمتان بالمدن نفسها. اجعل المصفوفة `CITIES` الأصل: خذ منها `type City`، واكتب `isCity(text)` كحارس، وافحص الجدول `FEES` بـ`satisfies` ليكون فيه كل مدينة. ثم `fee(text)` تعيد الرسوم، أو `null` لمدينة لا نوصّل إليها. المدينة الجديدة `"Abha"`، ورسومها 30.', 'There are two lists with the same cities. Make the array `CITIES` the source: take `type City` from it, write `isCity(text)` as a guard, and check the table `FEES` with `satisfies`, so that each city is in it. Then `fee(text)` returns the fee, or `null` for a city that we do not deliver to. The new city is `"Abha"`, with a fee of 30.'),
      `const CITIES = ["Riyadh", "Jeddah"];
type City = "Riyadh" | "Jeddah";
const FEES: Record<string, number> = { Riyadh: 15, Jeddah: 25 };

const isCity = (text: string): boolean => CITIES.includes(text);

function fee(text: string): number | null {
  return FEES[text];
}`,
      `const cities: __Same<City, "Riyadh" | "Jeddah" | "Abha"> = true; //: City has exactly these three
const list: __Same<typeof CITIES, readonly ["Riyadh", "Jeddah", "Abha"]> = true; //: CITIES holds its exact words
expect([fee("Riyadh"), fee("Jeddah"), fee("Abha"), fee("Cairo"), fee("toString")], [15, 25, 30, null, null]);
const some: string = ["Abha", "Cairo"][0];
if (isCity(some)) { const sure: City = some; expect(FEES[sure], 30); }
// @ts-expect-error a typing mistake in the table must show
() => FEES.Riyad;
assert(/type\\s+City\\s*=\\s*\\(?\\s*typeof\\s+CITIES/.test(yourCode), "City comes from CITIES, and is not written a second time");
assert(/satisfies/.test(yourCode), "the table is checked with satisfies");`,
      [B('‏`[…] as const`، ثم `type City = (typeof CITIES)[number];`', '`[…] as const`, and then `type City = (typeof CITIES)[number];`'), B('‏`{ … } satisfies Record<City, number>`', '`{ … } satisfies Record<City, number>`'), B('في الحارس: ‏`CITIES.some(city => city === text)`.', 'In the guard: `CITIES.some(city => city === text)`.')],
      `const CITIES = ["Riyadh", "Jeddah", "Abha"] as const;
type City = (typeof CITIES)[number];
const FEES = { Riyadh: 15, Jeddah: 25, Abha: 30 } satisfies Record<City, number>;

const isCity = (text: string): text is City => CITIES.some(city => city === text);

function fee(text: string): number | null {
  return isCity(text) ? FEES[text] : null;
}`),
    X(B('‏`readSettings(env)` تقرأ متغيرات البيئة، وكلها نصوص أو غير موجودة. الآن فيها ثلاثة وعود كاذبة. اكتبها لتفحص: ‏`PORT` رقم صحيح من 1 إلى 65535، و`SHOP` نص غير فارغ، و`DEBUG` هي `true` فقط إن كان النص `"1"`، ويجوز أن تغيب. وإن كان في `PORT` أو `SHOP` خطأ فارمِ خطأ **واحداً** فيه اسم كل متغير سيئ.', '`readSettings(env)` reads the environment variables, which are all texts or not there. Right now it makes three promises that are not true. Write it so that it checks: `PORT` is a whole number from 1 to 65535, `SHOP` is a text that is not empty, and `DEBUG` is `true` only for the text `"1"`, and may be missing. If `PORT` or `SHOP` is wrong, throw **one** error with the name of each bad variable in it.'),
      `type Settings = { port: number; shop: string; debug: boolean };

function readSettings(env: Record<string, string | undefined>): Settings {
  return { port: env.PORT as unknown as number, shop: env.SHOP!, debug: Boolean(env.DEBUG) };
}`,
      `expect(readSettings({ PORT: "8080", SHOP: "Mokha Coffee", DEBUG: "1", PATH: "/bin" }), { port: 8080, shop: "Mokha Coffee", debug: true });
expect(readSettings({ PORT: "1", SHOP: "M" }), { port: 1, shop: "M", debug: false });
expect(readSettings({ PORT: "1", SHOP: "M", DEBUG: "0" }).debug, false, 'DEBUG "0"');
const fault = (env: Record<string, string | undefined>): string => {
  try { readSettings(env); return "no error"; } catch (error) { return error instanceof Error ? error.message : "no Error object"; }
};
for (const PORT of [undefined, "", "abc", "0", "65536", "80.5", " "]) {
  const said = fault({ PORT, SHOP: "M" });
  assert(/PORT/.test(said) && !/SHOP/.test(said), "PORT " + JSON.stringify(PORT) + " must give an error about PORT only, and gave: " + said);
}
for (const SHOP of [undefined, "", "  "]) {
  const said = fault({ PORT: "80", SHOP });
  assert(/SHOP/.test(said) && !/PORT/.test(said), "SHOP " + JSON.stringify(SHOP) + " must give an error about SHOP only, and gave: " + said);
}
assert(/PORT/.test(fault({})) && /SHOP/.test(fault({})), "both are bad, so both names are in the error");
assert(!/\\bany\\b|\\bas\\b|[\\w)\\]]!(?!=)/.test(yourCode), "without any, as and !");`,
      [B('‏`Number(env.PORT)`: غير الموجود يعطي `NaN`، والنص الفارغ يعطي `0`. وكلاهما خارج المدى.', '`Number(env.PORT)`: a missing one gives `NaN`, and an empty text gives `0`. Neither is a port.'), B('‏`const shop = env.SHOP?.trim() ?? "";`', '`const shop = env.SHOP?.trim() ?? "";`'), B('اجمع الأسماء في مصفوفة `bad`، وارمِ مرة واحدة في الآخر.', 'Collect the names in an array `bad`, and throw once at the end.')],
      `type Settings = { port: number; shop: string; debug: boolean };

function readSettings(env: Record<string, string | undefined>): Settings {
  const port = Number(env.PORT);
  const shop = env.SHOP?.trim() ?? "";
  const bad: string[] = [];
  if (!Number.isInteger(port) || port < 1 || port > 65535) bad.push("PORT (a whole number from 1 to 65535)");
  if (shop === "") bad.push("SHOP (a text)");
  if (bad.length > 0) throw new Error("bad settings: " + bad.join(", "));
  return { port, shop, debug: env.DEBUG === "1" };
}`)
  ],
  code: [
    C(B('قالب: باب بأسئلة صغيرة', 'A template: a gate made of small questions'), `type Order = { id: string; items: { name: string; bags: number }[] };

const fail = (where: string, what: string): never => { throw new Error(\`\${where}: \${what} was expected\`); };
const text = (value: unknown, where: string): string => typeof value === "string" && value !== "" ? value : fail(where, "a text");
const whole = (value: unknown, where: string): number => typeof value === "number" && Number.isInteger(value) ? value : fail(where, "a whole number");
const list = (value: unknown, where: string): unknown[] => Array.isArray(value) ? value : fail(where, "a list");
const fields = (value: unknown, where: string): Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value) ? { ...value } : fail(where, "an object");

function readOrder(value: unknown): Order {
  const order = fields(value, "order");
  return {
    id: text(order.id, "id"),
    items: list(order.items, "items").map((value, index) => {
      const item = fields(value, \`items[\${index}]\`);
      return { name: text(item.name, \`items[\${index}].name\`), bags: whole(item.bags, \`items[\${index}].bags\`) };
    }),
  };
}

for (const answer of ['{ "id": "MK-1", "items": [{ "name": "Decaf", "bags": 2 }] }', '{ "id": "MK-2", "items": [{ "name": "Decaf", "bags": "2" }] }']) {
  try { console.log(JSON.stringify(readOrder(JSON.parse(answer)))); }
  catch (error) { console.log(error instanceof Error ? error.message : String(error)); }
}`, { run: 'ts' })
  ],
  words: [
    W('any', 'نوع معناه «لا تفحص هذه القيمة، ولا ما يخرج منها».', 'A type that means “do not check this value, nor what comes out of it”.', 'JSON.parse(text)  // any'),
    W('unknown', 'نوع معناه «لا أعرف ما هذا»: عليك أن تسأل قبل أن تستعمله.', 'A type that means “I do not know what this is”: you have to ask before you use it.', 'const data: unknown = JSON.parse(text);'),
    W('type assertion', 'كتابة `as` بعد قيمة: وعد منك بنوعها، بلا أي فحص.', 'Writing `as` after a value: you promise what type it is, and nothing is checked.', 'JSON.parse(text) as Order'),
    W('type guard', 'دالة تفحص قيمة وقت التشغيل، وتقول لـ TypeScript ما نوعها.', 'A function that checks a value at run time, and tells TypeScript its type.', '(value: unknown): value is Order => …'),
    W('satisfies', 'كلمة تفحص أن القيمة تناسب نوعاً، وتُبقي نوعها الدقيق كما هو.', 'A word that checks that a value fits a type, and keeps its own exact type.', '{ Riyadh: 15 } satisfies Record<string, number>'),
    W('as const', 'تجعل نوع القيمة هو القيمة نفسها بالضبط، وللقراءة فقط.', 'Makes the type of a value exactly that value, and readonly.', '["new", "paid"] as const')
  ],
  read: [
    R('TypeScript: Using type predicates', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#using-type-predicates', 'الحارس `value is …` كما تشرحه الوثائق، ومعه `filter`.', 'The guard `value is …` as the documentation explains it, together with `filter`.'),
    R('Zod: Basic usage', 'https://zod.dev/basics', 'صفحة واحدة: وصف، وفحص، وأخطاء، ونوع يُؤخذ من الوصف.', 'One page: a description, a check, the faults, and the type that is taken from the description.')
  ],
  challenge: B('اختر API عاماً بلا مفتاح تعرفه من أسبوع `fetch`، واحفظ جوابه في ملف.\n\n1. أي حقول تستعملها فعلاً؟ اكتب نوعاً لها وحدها.\n2. اكتب الباب `read…(value: unknown)`، وكل خطأ فيه مكان الحقل.\n3. جرّبه بستة ملفات سيئة: حقل ناقص، ورقم نصاً، و`null`، ومصفوفة مكان كائن، ونص فارغ، و`NaN` لا يأتي من JSON، فمن أين قد يأتي؟\n4. اختياري: اكتب الشيء نفسه بـ Zod. أيهما أوضح في هذه الحالة؟',
        'Take a public API without a key that you know from the week about `fetch`, and save its answer in a file.\n\n1. Which fields do you really use? Write a type for those only.\n2. Write the gate `read…(value: unknown)`, and put the place of the field into each error.\n3. Try it with six bad inputs: a missing field, a number as text, `null`, an array in place of an object, an empty text, and `NaN`, which cannot come from JSON, so where might it come from?\n4. If you like: write the same with Zod. Which one is clearer in this case?'),
  quiz: [
    Q(B('لا توجد أي رسالة. لماذا؟\n\n```ts\n\nconst order: { total: number } = JSON.parse(\'{ "total": "92" }\');\n\n```', 'There is not one message. Why?\n\n```ts\n\nconst order: { total: number } = JSON.parse(\'{ "total": "92" }\');\n\n```'), [
      B('‏`JSON.parse` تعيد `any`', '`JSON.parse` returns an `any`'),
      B('النص `"92"` يُحوَّل إلى رقم', 'the text `"92"` is made a number'),
      B('‏TypeScript تتجاهل الأقواس', 'TypeScript skips the braces'),
      B('السطر لم يُفحص لأنه قصير', 'the line is too short to check')
    ], B('‏`any` تُقبل في أي مكان بلا سؤال. اكتب `unknown`، فتضطر إلى الفحص.', 'An `any` is taken anywhere without a question. Write `unknown`, and you have to check.')),
    Q(B('ماذا تفعل `as Order` وقت تشغيل البرنامج؟', 'What does `as Order` do while the program runs?'), [
      B('لا شيء، فقد مُحيت', 'nothing, as it was taken away'),
      B('تفحص كل حقل في الكائن', 'it checks each field of the object'),
      B('تحوّل النصوص إلى أرقام', 'it turns the texts into numbers'),
      B('تحذف الحقول الزائدة', 'it removes the fields too many')
    ], B('هي كلام موجّه إلى TypeScript فقط. ولا يبقى منها شيء في JavaScript.', 'It is a word to TypeScript only. Nothing of it is left in the JavaScript.')),
    Q(B('كتبت حارساً يسأل عن `id` فقط، والنوع فيه `id` و`total`. ماذا تقول TypeScript؟', 'You wrote a guard that asks only about `id`, and the type has an `id` and a `total`. What does TypeScript say?'), [
      B('لا شيء، فهي تصدّق الحارس', 'nothing, as it believes the guard'),
      B('رسالة بأن `total` لم يُفحص', 'a message that `total` was not checked'),
      B('تضيف الفحص الناقص وحدها', 'it adds the missing check by itself'),
      B('تجعل `total` اختيارياً', 'it makes `total` optional')
    ], B('ما داخل الحارس مسؤوليتك. لذلك نختبره ببيانات سيئة، حقلاً حقلاً.', 'What is inside the guard is up to you. That is why we test it with bad data, field by field.')),
    Q(B('ماذا يعطي هذا السطر الأخير؟\n\n```ts\n\nconst fees = { Riyadh: 15, Jeddah: 25 } satisfies Record<string, number>;\nconsole.log(fees.Riyad);\n\n```', 'What does the last line give?\n\n```ts\n\nconst fees = { Riyadh: 15, Jeddah: 25 } satisfies Record<string, number>;\nconsole.log(fees.Riyad);\n\n```'), [
      B('رسالة: لا يوجد مفتاح بهذا الاسم', 'a message: there is no such key'),
      B('لا رسالة، لأن المفتاح نص', 'no message, as the key is a text'),
      B('رسالة عن `satisfies` نفسها', 'a message about `satisfies` itself'),
      B('لا رسالة، ويطبع الرقم 15', 'no message, and it prints 15')
    ], B('‏`satisfies` تفحص القيم وتتذكر المفاتيح. ولو كتبت `: Record<string, number>` لضاعت المفاتيح.', '`satisfies` checks the values and remembers the keys. With `: Record<string, number>` the keys would be lost.')),
    Q(B('جواب شركة التوصيل فيه 40 حقلاً، وأنت تستعمل ثلاثة. أي وصف Zod تكتب؟', 'The answer of the delivery company has 40 fields, and you use three. Which Zod description do you write?'), [
      B('‏`z.object` بالحقول الثلاثة', 'a `z.object` with the three fields'),
      B('‏`z.strictObject` بالحقول الثلاثة', 'a `z.strictObject` with the three'),
      B('‏`z.strictObject` بالأربعين كلها', 'a `z.strictObject` with all forty'),
      B('‏`z.any()`، فالشركة موثوقة', '`z.any()`, as you trust them')
    ], B('‏`z.object` لا تهتم بالباقي، فلا يتوقف برنامجك حين يضيفون حقلاً. والثلاثة مفحوصة.', 'A `z.object` does not mind the others, so your program goes on when they add a field. And your three are checked.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\nconst isPrice = (value: unknown): value is number => typeof value === "number" && value >= 0;\nconst answer: unknown = JSON.parse(\'[92, "110", null, 0, -5]\');\nif (Array.isArray(answer)) console.log(answer.filter(isPrice).length);\n\n```', 'What does this code print? (one line)\n\n```ts\n\nconst isPrice = (value: unknown): value is number => typeof value === "number" && value >= 0;\nconst answer: unknown = JSON.parse(\'[92, "110", null, 0, -5]\');\nif (Array.isArray(answer)) console.log(answer.filter(isPrice).length);\n\n```'), ['2'], B('‏`92` و`0` فقط. ‏`"110"` نص، و`null` ليس رقماً، و`-5` أقل من صفر.', 'Only `92` and `0`. `"110"` is text, `null` is no number, and `-5` is below zero.'), {}),
    T(B('بأي نوع تستقبل جواب `JSON.parse`، حتى تضطر إلى السؤال؟ (كلمة واحدة)', 'Which type do you give to the answer of `JSON.parse`, so that you have to ask? (one word)'), ['unknown'], B('تضع فيه أي شيء، ولا تستعمله قبل أن تسأل عنه.', 'You can put anything into it, and cannot use it before you ask about it.'), {}),
    T(B('اكتب الكلمتين اللتين تجعلان نوع `["new", "paid"]` هو هاتين الكلمتين بعينهما.', 'Write the two words that make the type of `["new", "paid"]` these exact words.'), ['as const'], B('بعدها تأخذ النوع من المصفوفة: `(typeof STATUSES)[number]`. قائمة واحدة لعملين.', 'After that you take the type from the array: `(typeof STATUSES)[number]`. One list for two jobs.'), {}),
    O(B('رتّب طريق البيانات من الـ API إلى الداخل.', 'Put the way of the data, from the API to the inside, in order.'), [
      B('يصل النص من الخادم', 'the text arrives from the server'),
      B('‏`JSON.parse` إلى قيمة من نوع `unknown`', '`JSON.parse` makes an `unknown` of it'),
      B('الباب يفحص الحقول التي نستعملها', 'the gate checks the fields that we use'),
      B('يعيد كائناً جديداً بنوع أكيد', 'it returns a new object with a sure type'),
      B('باقي البرنامج يستعمله بلا أسئلة', 'the rest of the program uses it without questions')
    ], B('الفحص مرة واحدة عند الباب. وبعده تحرسك الأنواع وحدها.', 'The check is done once, at the gate. After that the types alone guard you.'))
  ]
};
