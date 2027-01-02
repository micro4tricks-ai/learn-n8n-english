// JavaScript week 26, day 5 — a library that is hard to use wrongly: an error class of your own, results in place of thrown errors, stamped ids, named choices in place of true and false, and a typed client for an API.
// Checked 2027-01-02: MDN (Error, instanceof), TypeScript handbook (classes); the examples ran with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('مكتبة يصعب استعمالها خطأ', 'A library that is hard to use wrongly'),
  goal: B('تصنع خطأ يحمل بيانات، وتعيد الفشل كنتيجة، وتختم الأرقام المتشابهة، وتستبدل `true` و`false` بأسماء، وتكتب عميلاً بأنواع لواجهة برمجية.',
        'You make an error that carries data, return failure as a result, stamp ids that look alike, replace `true` and `false` with names, and write a typed client for an API.'),
  learn: [
    L(B('خطأ له اسم وبيانات', 'An error with a name and data'),
      B('نداء الواجهة فشل. الرد 404 يعني «لا يوجد هذا الطلب»، و429 يعني «انتظر ثم أعد». والكود يرمي `new Error("failed with 404")`، ومن يمسكه يكتب: ‏`if (error.message.includes("404"))`. ثم حسّن أحدهم الرسالة فصارت «order not found»، وتوقف كل شيء يعتمد على نصها.\n\n**الرسالة للناس، والبيانات للكود.** اصنع نوع خطأ خاصاً بك يحمل الرقم في حقل. ولهذا نحتاج إلى `class`، وهي وصف تُصنع منه كائنات بالشكل نفسه:\n\n- ‏`class ApiError extends Error`: خطأ عادي **وزيادة**. فيه `message` و`stack` كأي خطأ.\n- ‏`readonly status: number;`: الحقل الزائد.\n- ‏`constructor(…)`: ما يعمل حين تكتب `new ApiError(…)`.\n- ‏`super(message)`: شغّل ما يفعله `Error` أولاً. ويجب أن تأتي قبل `this`.\n- ‏`this.status = status`: ‏`this` هو الكائن الذي يُصنع الآن.\n\nوعند الإمساك: ‏`if (error instanceof ApiError)`، أي «هل صُنع هذا من `ApiError`؟». وهي تضيّق النوع أيضاً، فتعرف TypeScript أن فيه `status`.\n\n**احفظ السبب الأصلي:** ‏`new ApiError("…", 500, { cause: error })`. فلا يضيع الخطأ الأول حين تغلّفه.\n\n**وما لا تعرفه أعد رميه.** ‏`throw error` في آخر `catch`. فخطأ الكتابة في كودك ليس «لا يوجد طلب».\n\nهذا كل ما تحتاج إليه من `class` الآن. ونعود إليها في الأسبوع 31.',
        'A call to an API failed. The answer 404 means “there is no such order”, and 429 means “wait, and try again”. The code throws `new Error("failed with 404")`, and whoever catches it writes: `if (error.message.includes("404"))`. Then somebody made the message nicer, “order not found”, and all that depended on its text stopped.\n\n**The message is for people, and the data is for code.** Make a kind of error of your own, that carries the number in a field. For this we need a `class`, which is a description from which objects of the same shape are made:\n\n- `class ApiError extends Error`: an ordinary error, **and more**. It has a `message` and a `stack` like any other.\n- `readonly status: number;`: the additional field.\n- `constructor(…)`: what runs when you write `new ApiError(…)`.\n- `super(message)`: first do what `Error` does. It has to come before any `this`.\n- `this.status = status`: `this` is the object that is being made now.\n\nWhen you catch it: `if (error instanceof ApiError)`, which is “was this made from `ApiError`?”. It narrows the type too, so TypeScript knows that there is a `status`.\n\n**Keep the first cause:** `new ApiError("…", 500, { cause: error })`. So the first error is not lost when you wrap it.\n\n**And what you do not know, throw again.** Put a `throw error` at the end of the `catch`. A typing mistake in your code is not “there is no such order”.\n\nThis is all you need of `class` for now. We come back to it in week 31.'),
      `class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number, options?: ErrorOptions) {
    super(message, options);
    this.name = "ApiError";
    this.status = status;
  }
}

function load(id: string): string {
  if (id === "MK-9") throw new ApiError("order not found", 404);
  if (id === "MK-8") throw new ApiError("the shop did not answer", 503, { cause: new Error("socket closed") });
  return id.toUpperCase();
}
function show(id: string): string {
  try {
    return load(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return "There is no order " + id;
    if (error instanceof ApiError) return \`Try again later (\${error.message}, because: \${String(error.cause)})\`;
    throw error;                                                  // not ours: do not hide it
  }
}
console.log(show("mk-1"));
console.log(show("MK-9"));
console.log(show("MK-8"));
console.log(String(new ApiError("slow down", 429)));`,
      B('‏`catch { return "لا يوجد طلب" }` أخفت خطأ كتابة في الكود نفسه. بقي الزبائن يومين يسمعون أن طلباتهم غير موجودة.', 'A `catch { return "no such order" }` hid a typing mistake in the code itself. For two days customers were told that their orders did not exist.'), { run: 'ts' }),
    L(B('نتيجة بدل خطأ مرمي', 'A result in place of a thrown error'),
      B('`function parseBags(text: string): number`. ماذا تفعل بـ`"two"`؟ ترمي خطأ. لكن النوع لا يقول ذلك: من يناديها يرى `number`، ولا ينبهه شيء إلى أنها قد ترمي. **‏TypeScript لا تفحص ما يُرمى.**\n\nوزبون يكتب `two` ليس حالة نادرة. هذا يحدث كل يوم. فأعد الفشل كقيمة:\n\n`type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };`\n\nهذا اتحاد الأسبوع الماضي، مع نوعين عامين من أول هذا الأسبوع. ولا يستطيع أحد أن يصل إلى `value` قبل أن يسأل عن `ok`. فالنسيان صار رسالة.\n\n**متى هذه ومتى تلك؟**\n\n| ما حدث | استعمل |\n|---|---|\n| متوقع، ومن ينادي يعرف ماذا يفعل: حقل خاطئ، كمية غير متوفرة | ‏`Result` |\n| خطأ في البرنامج، أو لا يمكن الإكمال: إعداد ناقص، قاعدة بيانات مغلقة | ‏`throw` |\n\nولا تخلط في دالة واحدة: دالة تعيد `Result` **وترمي** أحياناً تتعب من يناديها مرتين.\n\n**وعند الحدود حوّل.** مكتبة ترمي، وأنت تريد نتيجة: غلّفها مرة بدالة صغيرة `attempt`. وفي الباب الخارجي للبرنامج، حيث لا أحد بعدك، افتح النتيجة واعرض الرسالة.\n\nولا تجعل كل دالة تعيد `Result`. إن كان كل من ينادي يكتب `if (!result.ok) return result;` في خمس طبقات، فقد كان الرمي أبسط.',
        '`function parseBags(text: string): number`. What does it do with `"two"`? It throws an error. But the type does not say so: whoever calls it sees a `number`, and nothing warns them that it may throw. **TypeScript does not check what is thrown.**\n\nAnd a customer who writes `two` is no rare case. It happens every day. So return the failure as a value:\n\n`type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };`\n\nIt is the union of last week, with two generic types from the beginning of this week. Nobody can get at the `value` before asking about `ok`. So forgetting it has become a message.\n\n**When do you use which?**\n\n| What happened | Use |\n|---|---|\n| It is expected, and the caller knows what to do: a wrong field, not enough in stock | a `Result` |\n| The program is wrong, or cannot go on: a missing setting, a closed database | a `throw` |\n\nAnd do not mix them in one function: one that returns a `Result`, **and** sometimes throws, makes work twice for its callers.\n\n**Change one into the other at the border.** A library throws, and you want a result: wrap it once with a small function `attempt`. At the outer door of the program, where nobody comes after you, open the result, and show the message.\n\nAnd do not let every function return a `Result`. If each caller writes `if (!result.ok) return result;` through five layers, throwing was simpler.'),
      `type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
const ok = <T,>(value: T): Result<T, never> => ({ ok: true, value });
const fail = <E,>(error: E): Result<never, E> => ({ ok: false, error });

function parseBags(text: string): Result<number> {
  const bags = Number(text);
  if (text.trim() === "" || !Number.isInteger(bags)) return fail(\`"\${text}" is not a number of bags\`);
  return bags < 1 || bags > 50 ? fail("from 1 to 50, please") : ok(bags);
}
for (const text of ["3", "two", "80"]) {
  const bags = parseBags(text);
  console.log(bags.ok ? bags.value * 92 : "Sorry: " + bags.error);
}

function attempt<T>(work: () => T): Result<T, Error> {            // for a library that throws
  try { return ok(work()); }
  catch (error) { return fail(error instanceof Error ? error : new Error(String(error))); }
}
console.log(attempt(() => JSON.parse("{ broken")).ok);

console.log(parseBags("3").value);                                // nobody asked whether it is ok`,
      B('‏`parseFloat` أعادت `NaN` بصمت، فحُفظ المجموع `NaN`، وصار تقرير الشهر كله `NaN`. نتيجة فيها سبب كانت ستتوقف عند السطر الأول.', 'A `parseFloat` returned `NaN` in silence, the total was saved as `NaN`, and the report of the whole month became `NaN`. A result with a reason would have stopped at the first line.'), { run: 'ts', err: 1 }),
    L(B('أرقام مختومة', 'Stamped ids'),
      B('`function move(orderId: string, branchId: string)`. ونداء من مكان بعيد: ‏`move(branchId, orderId)`. كلاهما نص، فلا رسالة. والأسوأ حين يكونان رقمين، فقد **يوجد** طلب بهذا الرقم، وهو ليس الطلب المقصود.\n\nلأن TypeScript تنظر إلى الشكل لا إلى الاسم، فـ`type OrderId = string` اسم ثانٍ فقط. نحتاج إلى ختم:\n\n`type OrderId = string & { readonly __brand: "OrderId" };`\n\nوقت التشغيل هو نص عادي، لا زيادة فيه. ووقت الفحص لا يستطيع أي نص أن يصير `OrderId` وحده. اسمه **نوع مختوم**.\n\nفمن أين يأتي؟ من **باب واحد**: دالة تفحص النص، ثم تختمه:\n\n`function orderId(text: string): OrderId | undefined`\n\nوفيها `as OrderId` واحدة، وهي المكان الوحيد المسموح. وبذلك يعني الختم شيئاً حقيقياً: «هذا النص **فُحص**». وكل دالة في الداخل تأخذ `OrderId`، فلا تفحص مرة ثانية.\n\n**أين يستحق؟** لأرقام تتشابه وتُمرر معاً: الطلب، والزبون، والفرع. ولمبالغ بوحدات مختلفة: هللات وريالات. ولنص صار آمناً بعد تنظيفه.\n\n**ولا تختم كل شيء.** اسم الزبون نص، ولا يُخلط بغيره. كل ختم له ثمن: باب، واستيراد، وشرح لمن يأتي بعدك.',
        '`function move(orderId: string, branchId: string)`. And a call from somewhere far away: `move(branchId, orderId)`. Both are a text, so there is no message. It is worse if they are numbers, as there may **be** an order with this number, and it is not the one that was meant.\n\nTypeScript looks at the shape and not at the name, so `type OrderId = string` is just a second name. We need a stamp:\n\n`type OrderId = string & { readonly __brand: "OrderId" };`\n\nAt run time it is an ordinary text, with nothing added. While checking, no text can become an `OrderId` by itself. This is called a **branded type**.\n\nWhere does it come from, then? From **one door**: a function that checks the text, and then stamps it:\n\n`function orderId(text: string): OrderId | undefined`\n\nIt has one `as OrderId`, and that is the only place where it is allowed. So the stamp really means something: “this text **was checked**”. And every function inside takes an `OrderId`, and does not check again.\n\n**Where is it worth it?** For ids that look alike and are passed together: order, customer, branch. For amounts in different units: halalas and riyals. For a text that is safe after it was cleaned.\n\n**And do not stamp everything.** The name of a customer is a text, and is not taken for something else. Each stamp has a price: a door, an import, and an explanation for whoever comes after you.'),
      `type OrderId = string & { readonly __brand: "OrderId" };
type BranchId = string & { readonly __brand: "BranchId" };

const orderId = (text: string): OrderId | undefined =>            // the only door
  /^MK-[1-9]\\d{0,6}$/.test(text) ? text as OrderId : undefined;
const branchId = (text: string): BranchId | undefined =>
  /^BR-\\d{2}$/.test(text) ? text as BranchId : undefined;

const move = (order: OrderId, branch: BranchId): string => \`\${order} goes to \${branch}\`;

const order = orderId("MK-1042");
const branch = branchId("BR-07");
if (order && branch) {
  console.log(move(order, branch));
  console.log(typeof order, order.length);                        // an ordinary text
  move(branch, order);                                            // the wrong way round
}
console.log(orderId("mk-1042"));
move("MK-1042", "BR-07");                                         // nobody checked these`,
      B('حذف الطلب 1042 بدل الزبون 1042: الدالة `remove(id: number)` تأخذ أي رقم. ولم يُعرف ذلك إلا حين سأل الزبون عن قهوته.', 'Order 1042 was deleted in place of customer 1042: the function `remove(id: number)` takes any number. Nobody knew until the customer asked where the coffee was.'), { run: 'ts', err: 1 }),
    L(B('اختيار له اسم، بدل صح وخطأ', 'A choice with a name, in place of true and false'),
      B('اقرأ هذا السطر في ملف لم تكتبه: ‏`createOrder(cart, true, false, true)`.\n\nما معنى الثانية؟ عليك أن تفتح ملف الدالة، وتعدّ الوسائط. ولو بدّل أحدهم اثنين لم تظهر رسالة. اسمه **فخ الصح والخطأ**.\n\nأعطِ كل اختيار اسماً وكلمات:\n\n`createOrder(cart, { delivery: "courier", payment: "later", receipt: "email" })`\n\nثلاثة مكاسب:\n\n1. **السطر يشرح نفسه**، والترتيب لا يهم.\n2. **يكبر بلا كسر.** غداً `delivery: "locker"`. أما `true` و`false` فليس بينهما مكان ثالث، فيُضاف وسيط رابع.\n3. **المستحيل يختفي.** ‏`{ isSent: false, isDelivered: true }` طلب وصل ولم يُرسل. أربع حالات لاثنين من الصح والخطأ، وواحدة منها كذب. أما `status: "new" | "sent" | "done"` فثلاث، وكلها حقيقية.\n\n**وللقيم المعتادة:** اجعلها اختيارية، واكتب القيمة البديلة في مكان واحد، عند فتح الكائن:\n\n`{ delivery = "pickup", receipt = "print" }: Options = {}`\n\n**ومتى يكفي `boolean`؟** حين يكون السؤال نعم أو لا حقاً، واسمه ظاهر عند النداء: ‏`{ gift: true }`، أو حقل مثل `paid`. المشكلة في الـ`true` العارية بين وسائط أخرى.',
        'Read this line in a file that you did not write: `createOrder(cart, true, false, true)`.\n\nWhat does the second one mean? You have to open the file of the function, and count the parameters. And if somebody swaps two of them, no message shows. This is called the **boolean trap**.\n\nGive each choice a name, and words:\n\n`createOrder(cart, { delivery: "courier", payment: "later", receipt: "email" })`\n\nYou gain three things:\n\n1. **The line explains itself**, and the order does not matter.\n2. **It grows without breaking.** Tomorrow there is a `delivery: "locker"`. Between `true` and `false` there is no third place, so a fourth parameter is added.\n3. **What is impossible goes away.** `{ isSent: false, isDelivered: true }` is an order that has arrived, and was never sent. Two booleans give four cases, and one of them is a lie. But `status: "new" | "sent" | "done"` gives three, and all are real.\n\n**For the usual values:** let them be optional, and write the fallback in one place, where the object is opened:\n\n`{ delivery = "pickup", receipt = "print" }: Options = {}`\n\n**When is a `boolean` enough?** When the question is really yes or no, and its name can be seen at the call: `{ gift: true }`, or a field such as `paid`. The problem is a bare `true` among other parameters.'),
      `function createOld(cart: string[], courier: boolean, later: boolean, email: boolean): string {
  return \`\${cart.length} bags, \${courier ? "courier" : "pickup"}, pay \${later ? "later" : "now"}, \${email ? "email" : "print"}\`;
}
console.log(createOld(["Decaf", "House blend"], false, true, true));             // was it meant like this?

type Options = {
  delivery?: "pickup" | "courier" | "locker";
  payment?: "now" | "later";
  receipt?: "print" | "email";
};
function create(cart: string[], { delivery = "pickup", payment = "now", receipt = "print" }: Options = {}): string {
  return \`\${cart.length} bags, \${delivery}, pay \${payment}, \${receipt}\`;
}
console.log(create(["Decaf", "House blend"], { delivery: "courier", receipt: "email" }));
console.log(create(["Decaf", "House blend"]));
console.log(create(["Decaf", "House blend"], { delivery: "locker" }));           // the third choice broke nothing

create(["Decaf", "House blend"], { delivery: "currier" });
create(["Decaf", "House blend"], true, false);`,
      B('‏`export(rows, true)` كانت تعني «مع العناوين». ثم أضيف وسيط قبلها، فصارت `true` تعني «احذف القديم». ولم تظهر أي رسالة.', '`export(rows, true)` used to mean “with titles”. Then a parameter was added before it, and the `true` came to mean “delete the old ones”. And there was no message.'), { run: 'ts', err: 1 }),
    L(B('عميل بأنواع لواجهة برمجية', 'A typed client for an API'),
      B('في المشروع عشرون مكاناً فيه `fetch`. وفي كل واحد: عنوان مكتوب بيدك، وفحص لـ`response.ok` قد يُنسى، و`await response.json() as Order`. وحين غيّر الخادم اسم حقل، كان عليك أن تجد العشرين.\n\nاجمع كل ما تعلمته هذا الأسبوع في مكان واحد:\n\n1. **خريطة** فيها كل عنوان: ما يُطلب به، وما يعود. هي الأصل الوحيد.\n2. **قارئ لكل عنوان** يفحص ما وصل. ونوع الجدول يمر على الخريطة، فلا يُنسى عنوان.\n3. **دالة واحدة `call`**، يتبع فيها نوع السؤال ونوع الجواب العنوانَ.\n4. **خطأ واحد `ApiError`** لكل فشل.\n\n`call("/orders/one", { id: "MK-1" })` تعيد `Order`، و`call("/orders/day", …)` تعيد قائمة. والمحرر يقترح العناوين.\n\n**والقارئ هو أهم سطر.** بدونه الخريطة وعد بلا فحص: ‏`as` كبيرة في مكان واحد. الأنواع لا ترى الخادم. استعمل Zod كما في الأسبوع الماضي، أو دالة صغيرة كما هنا.\n\n**ولاحظ `send`.** الدالة لا تنادي `fetch` مباشرة، بل تأخذه كوسيط. فتستطيع أن تجربها بلا شبكة، كما يفعل هذا المثال. الأسبوع القادم كله عن هذا.\n\nوفي الواقع كثيراً ما تأتي الخريطة جاهزة: واجهات كثيرة تنشر وصفاً اسمه OpenAPI، وأدوات تصنع منه الأنواع. والآن تعرف ما في داخلها.',
        'The project has twenty places with a `fetch`. Each has an address written by hand, a check of `response.ok` that may be forgotten, and an `await response.json() as Order`. When the server renamed a field, you had to find all twenty.\n\nPut all that you learned this week into one place:\n\n1. **A map** with each address: what you ask with, and what comes back. It is the only original.\n2. **A reader for each address**, that checks what has come. The type of the table walks through the map, so no address is forgotten.\n3. **One function `call`**, in which the type of the question and that of the answer follow the address.\n4. **One error `ApiError`** for each failure.\n\n`call("/orders/one", { id: "MK-1" })` gives an `Order`, and `call("/orders/day", …)` gives a list. And the editor offers the addresses.\n\n**The reader is the most important line.** Without it the map is a promise that nobody checks: one big `as` in one place. Types do not see the server. Use Zod as you did last week, or a small function like the one here.\n\n**And look at `send`.** The function does not call `fetch` directly, but takes it as a parameter. So you can try it without a network, as this example does. All of next week is about that.\n\nIn real work the map often comes ready: many APIs publish a description called OpenAPI, and there are tools that make the types from it. Now you know what is inside them.'),
      `class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) { super(message); this.name = "ApiError"; this.status = status; }
}
type Order = { id: string; total: number };
type Api = {
  "/orders/one": { ask: { id: string }; answer: Order };
  "/orders/day": { ask: { day: string }; answer: Order[] };
};
function readOrder(data: unknown): Order {
  if (typeof data === "object" && data !== null && "id" in data && typeof data.id === "string"
    && "total" in data && typeof data.total === "number") return { id: data.id, total: data.total };
  throw new ApiError("this is not an order: " + JSON.stringify(data), 200);
}
const readers: { [Path in keyof Api]: (data: unknown) => Api[Path]["answer"] } = {
  "/orders/one": readOrder,
  "/orders/day": data => Array.isArray(data) ? data.map(readOrder) : [],
};
const makeClient = (send: (url: string) => Promise<Response>) =>
  async <Path extends keyof Api>(path: Path, ask: Api[Path]["ask"]): Promise<Api[Path]["answer"]> => {
    const response = await send(\`https://mokha.test\${path}?\${new URLSearchParams(ask)}\`);
    if (!response.ok) throw new ApiError(path + " answered " + response.status, response.status);
    return readers[path](await response.json());
  };

const call = makeClient(async url => {                            // a stand-in for fetch
  console.log("GET", url);
  if (url.includes("MK-9")) return new Response("", { status: 404 });
  return Response.json(url.includes("day") ? [{ id: "MK-1", total: 184 }] : { id: "MK-1", total: url.includes("MK-8") ? "184" : 184 });
});
console.log((await call("/orders/one", { id: "MK-1" })).total.toFixed(2));
console.log((await call("/orders/day", { day: "2027-01-02" })).length);
for (const id of ["MK-9", "MK-8"]) await call("/orders/one", { id }).catch(error => console.log(String(error)));
call("/orders/one", { day: "2027-01-02" }).catch(() => {});       // the question of another address`,
      B('الخادم صار يعيد `total` كنص `"184"`. و`as Order` صدّقته، فصار مجموع طلبين `"18492"`، وطُبع على الفاتورة.', 'The server began to return `total` as the text `"184"`. An `as Order` believed it, the total of two orders became `"18492"`, and it was printed on the invoice.'), { run: 'ts', err: 1 })
  ],
  practice: [
    P('في المثال الأول غيّر نص الرسالة «order not found».', 'In the first example change the text of the message “order not found”.', 'لم يتغير ما تعيده `show`. فهي تسأل عن الرقم.', 'What `show` returns did not change. It asks about the number.'),
    P('في المثال الثاني أصلح السطر الأخير.', 'In the second example mend the last line.', 'اسأل عن `ok` أولاً، وقرر ماذا تفعل إن كانت خطأ.', 'Ask about `ok` first, and decide what to do if it is false.'),
    P('في المثال الثالث اجعل النوعين `type OrderId = string` و`type BranchId = string`.', 'In the third example change the two types to `type OrderId = string` and `type BranchId = string`.', 'اختفت الرسالتان، وعاد الخطأ صامتاً.', 'Both messages are gone, and the mistake is silent again.'),
    P('في المثال الرابع أضف اختياراً `gift: true` أو `false`.', 'In the fourth example add a choice `gift`, which is `true` or `false`.', 'اسمه ظاهر عند النداء، فـ`boolean` هنا مناسب.', 'Its name can be seen at the call, so a `boolean` is fine here.'),
    P('في المثال الخامس أضف عنواناً `"/stock"` إلى `Api`.', 'In the fifth example add an address `"/stock"` to `Api`.', 'رسالة فوراً: ينقص قارئه في `readers`.', 'A message at once: its reader is missing in `readers`.'),
    P('ابحث في كودك عن نداء فيه `true` أو `false` عارية.', 'Look in your code for a call with a bare `true` or `false`.', 'هل تعرف معناها بلا فتح ملف الدالة؟', 'Do you know what it means without opening the file of the function?')
  ],
  drills: [
    X(B('اكتب خطأ `OutOfStock` يحمل `coffee` و`left`، ورسالته `"Decaf: 2 left"`. ثم `take(stock, coffee, bags)` تُنقص المخزون أو ترميه، و`sentence(error)` تعيد جملة لهذا الخطأ، وتعيد رمي أي خطأ آخر.', 'Write an error `OutOfStock` that carries `coffee` and `left`, with the message `"Decaf: 2 left"`. Then `take(stock, coffee, bags)` lowers the stock or throws it, and `sentence(error)` returns a sentence for this error, and throws any other again.'),
      `class OutOfStock extends Error {
}

function take(stock: Map<string, number>, coffee: string, bags: number): number {
  const left = stock.get(coffee) ?? 0;
  if (left < bags) throw new Error("not enough");
  stock.set(coffee, left - bags);
  return left - bags;
}
function sentence(error: unknown): string {
  return "Sorry";
}`,
      `const stock = new Map([["Decaf", 2]]);
let caught: unknown;
try { take(stock, "Decaf", 3); } catch (error) { caught = error; }
assert(caught instanceof OutOfStock, "take throws an OutOfStock");
assert(caught instanceof Error, "which is an Error too");
if (caught instanceof OutOfStock) expect([caught.name, caught.message, caught.coffee, caught.left], ["OutOfStock", "Decaf: 2 left", "Decaf", 2]);
expect(stock.get("Decaf"), 2, "the stock is as before when it fails");
expect([take(stock, "Decaf", 2), stock.get("Decaf")], [0, 0]);
expect(sentence(new OutOfStock("Decaf", 2)), "Sorry, only 2 of Decaf left");
let other: unknown;
try { sentence(new TypeError("a mistake in the code")); } catch (error) { other = error; }
assert(other instanceof TypeError, "any other error is thrown again");
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('حقلان `readonly`، ثم `constructor(coffee: string, left: number)`.', 'Two `readonly` fields, and then `constructor(coffee: string, left: number)`.'), B('‏`super(`${coffee}: ${left} left`)` أولاً، ثم `this.name = "OutOfStock"`.', '`super(`${coffee}: ${left} left`)` first, and then `this.name = "OutOfStock"`.'), B('‏`if (error instanceof OutOfStock) return …; throw error;`', '`if (error instanceof OutOfStock) return …; throw error;`')],
      `class OutOfStock extends Error {
  readonly coffee: string;
  readonly left: number;
  constructor(coffee: string, left: number) {
    super(\`\${coffee}: \${left} left\`);
    this.name = "OutOfStock";
    this.coffee = coffee;
    this.left = left;
  }
}

function take(stock: Map<string, number>, coffee: string, bags: number): number {
  const left = stock.get(coffee) ?? 0;
  if (left < bags) throw new OutOfStock(coffee, left);
  stock.set(coffee, left - bags);
  return left - bags;
}
function sentence(error: unknown): string {
  if (error instanceof OutOfStock) return \`Sorry, only \${error.left} of \${error.coffee} left\`;
  throw error;
}`),
    X(B('اكتب النوع `Result<T, E>` (و`E` نص إن لم يُذكر). ثم `attempt(work)` تعيد نتيجة بدل الرمي، ويكون الخطأ فيها `Error` دائماً، و`orElse(result, fallback)` تعيد القيمة أو البديل.', 'Write the type `Result<T, E>` (where `E` is a text if it is not given). Then `attempt(work)`, which returns a result in place of throwing, and in which the error is always an `Error`, and `orElse(result, fallback)`, which returns the value or the fallback.'),
      `type Result<T, E> = { ok: boolean; value?: T; error?: E };

function attempt<T>(work: () => T): Result<T, Error> {
  return { ok: true, value: work() };
}
function orElse<T>(result: Result<T, unknown>, fallback: T): T {
  return fallback;
}`,
      `expect(attempt(() => 184), { ok: true, value: 184 });
const bad = attempt(() => JSON.parse("{ broken"));
assert(!bad.ok && bad.error instanceof SyntaxError, "the error of the work is in the result");
const text = attempt(() => { throw "just a text"; });
assert(!text.ok && text.error instanceof Error && text.error.message === "just a text", "a thrown text becomes an Error");
expect([orElse(attempt(() => 184), 0), orElse<number>(bad, 7)], [184, 7]);
expect([orElse(attempt(() => 0), 5), orElse(attempt(() => ""), "x")], [0, ""], "a 0 and an empty text are good values");
const t1: __Same<Result<number>, { ok: true; value: number } | { ok: false; error: string }> = true; //: Result is a union of two shapes, and the error is a text by default
// @ts-expect-error nobody asked whether it is ok
() => attempt(() => 184).value;
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('‏`type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };`', '`type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };`'), B('‏`error instanceof Error ? error : new Error(String(error))`', '`error instanceof Error ? error : new Error(String(error))`'), B('اسأل عن `result.ok`، لا عن القيمة.', 'Ask about `result.ok`, and not about the value.')],
      `type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };

function attempt<T>(work: () => T): Result<T, Error> {
  try {
    return { ok: true, value: work() };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error : new Error(String(error)) };
  }
}
function orElse<T>(result: Result<T, unknown>, fallback: T): T {
  return result.ok ? result.value : fallback;
}`),
    X(B('المبالغ في هذا المتجر بالهللات أو بالريالات، واختلطت مرة. اختم النوعين `Riyals` و`Halalas`، ولكل واحد باب: ‏`riyals(n)` و`halalas(n)` (عدد صحيح، وإلا `RangeError`). ثم `toHalalas(r)`، و`pay(amount)` تأخذ هللات وحدها وتعيد مثل `"18400 halalas"`.', 'Amounts in this shop are in halalas or in riyals, and they were mixed up once. Brand the two types `Riyals` and `Halalas`, each with a door: `riyals(n)` and `halalas(n)` (a whole number, or a `RangeError`). Then `toHalalas(r)`, and `pay(amount)`, which takes only halalas, and returns something like `"18400 halalas"`.'),
      `type Riyals = number;
type Halalas = number;

const riyals = (n: number): Riyals => n;
const halalas = (n: number): Halalas => n;
const toHalalas = (amount: Riyals): Halalas => amount;
const pay = (amount: Halalas): string => amount + " halalas";`,
      `expect(pay(halalas(500)), "500 halalas");
expect(pay(toHalalas(riyals(184))), "18400 halalas");
expect([toHalalas(riyals(19.99)), toHalalas(riyals(1.15))].map(Number), [1999, 115], "no lost halala");
let wrong: unknown;
try { halalas(5.5); } catch (error) { wrong = error; }
assert(wrong instanceof RangeError, "half a halala is a RangeError");
expect(typeof halalas(5), "number", "at run time it is an ordinary number");
// @ts-expect-error riyals are no halalas
() => pay(riyals(184));
// @ts-expect-error a number that nobody stamped
() => pay(18400);
// @ts-expect-error already in halalas
() => toHalalas(halalas(5));
assert((yourCode.match(/\\bas\\b/g) ?? []).length === 2, "one as at each of the two doors, and nowhere else");`,
      [B('‏`type Halalas = number & { readonly __brand: "Halalas" };`', '`type Halalas = number & { readonly __brand: "Halalas" };`'), B('‏`toHalalas` تستعمل الباب: ‏`halalas(Math.round(amount * 100))`.', '`toHalalas` uses the door: `halalas(Math.round(amount * 100))`.')],
      `type Riyals = number & { readonly __brand: "Riyals" };
type Halalas = number & { readonly __brand: "Halalas" };

const riyals = (n: number): Riyals => n as Riyals;
const halalas = (n: number): Halalas => {
  if (!Number.isInteger(n)) throw new RangeError("halalas are whole: " + n);
  return n as Halalas;
};
const toHalalas = (amount: Riyals): Halalas => halalas(Math.round(amount * 100));
const pay = (amount: Halalas): string => amount + " halalas";`),
    X(B('‏`receipt(total, true, false)` لا يفهمها أحد. غيّرها إلى اختيارات لها أسماء: ‏`vat` هي `"included"` أو `"added"`، و`form` هي `"long"` أو `"short"`. المعتاد: ‏`included` و`long`، ويجوز ألا يُرسل أي اختيار. والناتج مثل القديم تماماً.', 'Nobody understands `receipt(total, true, false)`. Change it to choices with names: `vat` is `"included"` or `"added"`, and `form` is `"long"` or `"short"`. The usual ones are `included` and `long`, and the choices may be left out. The output is exactly as before.'),
      `function receipt(total: number, addVat: boolean, short: boolean): string {
  const amount = addVat ? total * 1.15 : total;
  return short ? amount.toFixed(2) : \`Total with VAT: \${amount.toFixed(2)} SAR\`;
}`,
      `expect(receipt(184), "Total with VAT: 184.00 SAR", "the usual choices");
expect(receipt(160, { vat: "added" }), "Total with VAT: 184.00 SAR");
expect(receipt(184, { form: "short" }), "184.00");
expect(receipt(160, { form: "short", vat: "added" }), "184.00", "in any order");
expect(receipt(160, { form: "short", vat: "included" }), "160.00");
// @ts-expect-error a bare true says nothing
() => receipt(160, true);
// @ts-expect-error a typing mistake
() => receipt(160, { vat: "add" });
// @ts-expect-error there is no such choice
() => receipt(160, { short: true });
assert(!/\\bboolean\\b|\\bany\\b|\\bas\\b/.test(yourCode), "without boolean, any and as");`,
      [B('‏`type Options = { vat?: "included" | "added"; form?: … };`', '`type Options = { vat?: "included" | "added"; form?: … };`'), B('‏`{ vat = "included", form = "long" }: Options = {}`', '`{ vat = "included", form = "long" }: Options = {}`')],
      `type Options = { vat?: "included" | "added"; form?: "long" | "short" };

function receipt(total: number, { vat = "included", form = "long" }: Options = {}): string {
  const amount = vat === "added" ? total * 1.15 : total;
  return form === "short" ? amount.toFixed(2) : \`Total with VAT: \${amount.toFixed(2)} SAR\`;
}`),
    X(B('أكمل العميل: ‏`makeClient(send)` تعيد `call(path, ask)`. نوع السؤال والجواب يتبعان العنوان. الرد الفاشل يرمي `ApiError` برقمه، والجواب يمر على قارئه في `readers`. والعنوان مثل `/price?coffee=Decaf`.', 'Finish the client: `makeClient(send)` returns `call(path, ask)`. The types of the question and the answer follow the address. An answer that failed throws an `ApiError` with its number, and a good one goes through its reader in `readers`. The address is like `/price?coffee=Decaf`.'),
      `class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) { super(message); this.name = "ApiError"; this.status = status; }
}
type Api = {
  "/price": { ask: { coffee: string }; answer: number };
  "/branches": { ask: { city: string }; answer: string[] };
};
const readers: { [Path in keyof Api]: (data: unknown) => Api[Path]["answer"] } = {
  "/price": data => { if (typeof data !== "number") throw new ApiError("not a price", 200); return data; },
  "/branches": data => Array.isArray(data) ? data.map(String) : [],
};

function makeClient(send: (url: string) => Promise<Response>) {
  return async function call(path: string, ask: object): Promise<unknown> {
    return (await send(path)).json();
  };
}`,
      `const urls: string[] = [];
const call = makeClient(async url => {
  urls.push(url);
  if (url.includes("Mars")) return new Response("no", { status: 404 });
  return Response.json(url.startsWith("/price") ? (url.includes("Broken") ? "92" : 92) : ["Olaya", "Malqa"]);
});
const price = await call("/price", { coffee: "House blend" });
const t1: __Same<typeof price, number> = true; //: the answer of /price is a number
const branches = await call("/branches", { city: "Riyadh" });
const t2: __Same<typeof branches, string[]> = true; //: the answer of /branches is a list of texts
expect([price, branches], [92, ["Olaya", "Malqa"]]);
expect(urls[0], "/price?coffee=House+blend");
const failed = await call("/price", { coffee: "Mars" }).then(() => undefined, (error: unknown) => error);
assert(failed instanceof ApiError && failed.status === 404, "a 404 is an ApiError with the status 404");
const broken = await call("/price", { coffee: "Broken" }).then(() => undefined, (error: unknown) => error);
assert(broken instanceof ApiError, "a price that is a text does not come in");
// @ts-expect-error the question of another address
() => call("/price", { city: "Riyadh" });
// @ts-expect-error there is no such address
() => call("/prices", { coffee: "Decaf" });
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('‏`call<Path extends keyof Api>(path: Path, ask: Api[Path]["ask"]): Promise<Api[Path]["answer"]>`', '`call<Path extends keyof Api>(path: Path, ask: Api[Path]["ask"]): Promise<Api[Path]["answer"]>`'), B('‏`` `${path}?${new URLSearchParams(ask)}` ``', '`` `${path}?${new URLSearchParams(ask)}` ``'), B('‏`return readers[path](await response.json());`', '`return readers[path](await response.json());`')],
      `class ApiError extends Error {
  readonly status: number;
  constructor(message: string, status: number) { super(message); this.name = "ApiError"; this.status = status; }
}
type Api = {
  "/price": { ask: { coffee: string }; answer: number };
  "/branches": { ask: { city: string }; answer: string[] };
};
const readers: { [Path in keyof Api]: (data: unknown) => Api[Path]["answer"] } = {
  "/price": data => { if (typeof data !== "number") throw new ApiError("not a price", 200); return data; },
  "/branches": data => Array.isArray(data) ? data.map(String) : [],
};

function makeClient(send: (url: string) => Promise<Response>) {
  return async function call<Path extends keyof Api>(path: Path, ask: Api[Path]["ask"]): Promise<Api[Path]["answer"]> {
    const response = await send(\`\${path}?\${new URLSearchParams(ask)}\`);
    if (!response.ok) throw new ApiError(path + " answered " + response.status, response.status);
    return readers[path](await response.json());
  };
}`)
  ],
  code: [
    C(B('قالب: نتيجة، وخطأ، ورقم مختوم', 'A template: a result, an error and a stamped id'), `type Result<T, E = string> = { ok: true; value: T } | { ok: false; error: E };
type Brand<T, Name extends string> = T & { readonly __brand: Name };

type OrderId = Brand<string, "OrderId">;
function orderId(text: string): Result<OrderId> {                 // the only door, and it says why
  const clean = text.trim().toUpperCase();
  return /^MK-[1-9]\\d{0,6}$/.test(clean) ? { ok: true, value: clean as OrderId } : { ok: false, error: \`"\${text}" is not an order number\` };
}

class NotFound extends Error {
  readonly id: OrderId;
  constructor(id: OrderId, options?: ErrorOptions) { super(\`no order \${id}\`, options); this.name = "NotFound"; this.id = id; }
}
for (const text of [" mk-1042 ", "1042"]) {
  const id = orderId(text);
  console.log(id.ok ? String(new NotFound(id.value)) : id.error);
}`, { run: 'ts' })
  ],
  words: [
    W('error class', 'نوع خطأ تصنعه أنت، يحمل بيانات فوق الرسالة.', 'A kind of error that you make, and that carries data besides the message.', 'class ApiError extends Error { … }'),
    W('result type', 'نوع يعيد النجاح بقيمته، أو الفشل بسببه، بدل الرمي.', 'A type that returns success with a value, or failure with a reason, in place of throwing.', '{ ok: true, value } | { ok: false, error }'),
    W('branded type', 'نوع مختوم: نص أو رقم لا يُخلط بغيره وقت الفحص.', 'A stamped type: a text or number that is not taken for another one while checking.', 'string & { readonly __brand: "OrderId" }'),
    W('boolean trap', 'نداء فيه `true` أو `false` عارية لا يعرف القارئ معناها.', 'A call with a bare `true` or `false` whose meaning a reader cannot see.', 'createOrder(cart, true, false)'),
    W('type-safe client', 'دالة واحدة لنداء واجهة، يتبع فيها السؤال والجواب العنوان.', 'One function to call an API, where question and answer follow the address.', 'call("/orders/one", { id })'),
    W('single source of truth', 'مكان واحد فيه الأصل، وكل ما عداه يُشتق منه.', 'The one place that has the original, from which all others are derived.', 'type Status = keyof typeof LABELS;')
  ],
  read: [
    R('MDN: Error', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error', 'انظر قسم الأخطاء الخاصة بك، وقسم `cause`.', 'Look at the part about custom error types, and the one about `cause`.'),
    R('TypeScript: Narrowing', 'https://www.typescriptlang.org/docs/handbook/2/narrowing.html#instanceof-narrowing', 'قسم `instanceof` القصير، ثم راجع قسم الاتحاد المميَّز تحته.', 'The short part about `instanceof`, and then look again at the part about discriminated unions below it.')
  ],
  challenge: B('خذ أكثر دالة يناديها مشروعك، واجعل استعمالها الخاطئ صعباً.\n\n1. اكتب ثلاث طرق يستطيع بها شخص مستعجل أن يناديها خطأ: وسيطان معكوسان، اختيار بلا معنى، فشل لا يلاحظه.\n2. لكل طريقة اختر أداة من هذا الأسبوع: اسم للاختيار، ختم، نتيجة، أو خريطة.\n3. غيّر الدالة، وأصلح كل نداء تظهر فيه رسالة. كم نداء كان خاطئاً فعلاً؟\n4. لكل طريقة اكتب سطراً فوقه `// @ts-expect-error`، يثبت أنها صارت مرفوضة.\n5. أعطِ الدالة لزميل بلا شرح. هل استعملها صحيحة من أول مرة؟',
        'Take the function that your project calls most, and make it hard to use wrongly.\n\n1. Write down three ways in which somebody in a hurry can call it wrongly: two parameters the wrong way round, a choice without a meaning, a failure that is not noticed.\n2. For each way choose a tool of this week: a name for the choice, a stamp, a result, or a map.\n3. Change the function, and mend each call that shows a message. How many calls were really wrong?\n4. For each way write a line with `// @ts-expect-error` above it, which proves that it is refused now.\n5. Give the function to a colleague without an explanation. Did they use it correctly the first time?'),
  quiz: [
    Q(B('لماذا لا نفحص `error.message.includes("404")`؟', 'Why do we not check `error.message.includes("404")`?'), [
      B('لأن النص للناس وقد يتغير في أي يوم', 'the text is for people, and may change any day'),
      B('لأن `message` لا تُقرأ داخل `catch`', 'a `message` cannot be read inside a `catch`'),
      B('لأن `includes` بطيئة مع النصوص الطويلة', '`includes` is slow with texts that are long'),
      B('لأن الرسالة تُحذف قبل التشغيل', 'the message is taken away before the code runs')
    ], B('ضع ما يحتاجه الكود في حقل، مثل `status`، في نوع خطأ خاص بك.', 'Put what the code needs into a field, such as `status`, in an error class of your own.')),
    Q(B('زبون كتب `two` في خانة الكمية. ما الأنسب؟', 'A customer wrote `two` into the field for the amount. What is the best way?'), [
      B('نتيجة فيها سبب الفشل', 'a result with the reason'),
      B('رمي خطأ يوقف البرنامج', 'an error that stops the program'),
      B('إعادة `NaN` والإكمال', 'a `NaN`, and going on'),
      B('إعادة 0 بدل الكمية', 'a 0 in place of the amount')
    ], B('هذا متوقع كل يوم، ومن ينادي يعرف ماذا يفعل: يعرض الرسالة بجانب الحقل.', 'It is expected every day, and the caller knows what to do: show the message next to the field.')),
    Q(B('ماذا في `id` وقت التشغيل؟\n\n```ts\n\ntype OrderId = string & { readonly __brand: "OrderId" };\nconst id = "MK-1" as OrderId;\n\n```', 'What is in `id` at run time?\n\n```ts\n\ntype OrderId = string & { readonly __brand: "OrderId" };\nconst id = "MK-1" as OrderId;\n\n```'), [
      '`"MK-1"`',
      '`{ __brand: "OrderId" }`',
      '`["MK-1", "OrderId"]`',
      '`undefined`'
    ], B('الختم للفحص فقط، ويُحذف مع الأنواع. فيبقى نص عادي.', 'The stamp is only for checking, and goes away with the types. An ordinary text is left.')),
    Q(B('أين تكتب `as OrderId`؟', 'Where do you write `as OrderId`?'), [
      B('في الدالة التي تفحص النص وحدها', 'only in the function that checks the text'),
      B('في كل مكان تظهر فيه رسالة', 'in each place where a message shows'),
      B('في كل دالة تأخذ رقم طلب', 'in each function that takes an order id'),
      B('بعد كل `JSON.parse` مباشرة', 'directly after each `JSON.parse`')
    ], B('عندها يعني الختم أن النص فُحص. ولو وُضع في كل مكان لم يعنِ شيئاً.', 'Then the stamp means that the text was checked. If it is everywhere, it means nothing.')),
    Q(B('في العميل المكتوب بأنواع، لماذا نحتاج إلى قارئ لكل عنوان؟', 'Why does the typed client need a reader for each address?'), [
      B('لأن الأنواع لا ترى ما يرسله الخادم', 'types do not see what the server sends'),
      B('لأن `fetch` لا تعيد JSON', '`fetch` does not return any JSON'),
      B('لأن الخريطة تُحذف عند أول نداء', 'the map is deleted at the first call'),
      B('ليعمل الكود أسرع', 'the code runs faster with it')
    ], B('بلا فحص تكون الخريطة وعداً فقط، مثل `as` كبيرة واحدة.', 'Without a check the map is only a promise, like one big `as`.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\nclass NoStock extends Error {\n  readonly left: number;\n  constructor(left: number) { super(`only ${left} left`); this.left = left; }\n}\nconst error: unknown = new NoStock(2);\nconsole.log(error instanceof NoStock ? error.left * 10 : "other");\n\n```', 'What does this code print? (one line)\n\n```ts\n\nclass NoStock extends Error {\n  readonly left: number;\n  constructor(left: number) { super(`only ${left} left`); this.left = left; }\n}\nconst error: unknown = new NoStock(2);\nconsole.log(error instanceof NoStock ? error.left * 10 : "other");\n\n```'), ['20'], B('صُنع من `NoStock`، فالجواب نعم، وفي حقل `left` الرقم 2.', 'It was made from `NoStock`, so the answer is yes, and the field `left` has a 2.'), {}),
    T(B('أي كلمة تشغّل ما يفعله `Error` في أول `constructor`؟', 'Which word runs what `Error` does, at the beginning of a `constructor`?'), ['super', 'super()'], B('يجب أن تأتي قبل أي استعمال لـ`this`، وإلا فالخطأ عند التشغيل.', 'It has to come before any use of `this`, or there is an error at run time.'), {}),
    T(B('أي كلمة تسأل: هل صُنع هذا الخطأ من `ApiError`؟ أكمل: ‏`error ___ ApiError`.', 'Which word asks: was this error made from `ApiError`? Complete it: `error ___ ApiError`.'), ['instanceof'], B('وهي تضيّق النوع أيضاً، فتعرف TypeScript حقول هذا الخطأ.', 'It narrows the type too, so TypeScript knows the fields of this error.'), {}),
    O(B('رتّب ما يحدث داخل `call` في العميل.', 'Put what happens inside the client\'s `call` in order.'), [
      B('يبني العنوان من المسار والسؤال', 'it builds the address from the path and the question'),
      B('يرسل وينتظر الرد', 'it sends, and waits for the answer'),
      B('يرمي `ApiError` إن فشل الرد', 'it throws an `ApiError` if the answer failed'),
      B('يمرر JSON على قارئ هذا العنوان', 'it gives the JSON to the reader of this address'),
      B('يعيد جواباً نوعه يتبع العنوان', 'it returns an answer whose type follows the address')
    ], B('فحص الرد قبل قراءته: صفحة خطأ ليست JSON دائماً.', 'The status is checked before reading: an error page is not always JSON.'))
  ]
};
