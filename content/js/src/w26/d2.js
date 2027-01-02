// JavaScript week 26, day 2 — one type and the others from it: new, changed and short forms of an order, what Omit does not check, one shape or some words out of a union, types out of a function, and when two types should not be linked.
// Checked 2027-01-02: TypeScript handbook (utility types); the examples ran with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نوع واحد، والباقي منه', 'One type, and the others from it'),
  goal: B('تشتق من نوع واحد أشكال الجديد والمعدّل والمعروض، وتعرف ما تسكت عنه `Omit`، وتأخذ شكلاً من اتحاد ونوعاً من دالة، وتقرر متى لا يجوز ربط نوعين.',
        'You derive the new, the changed and the shown form from one type, know where `Omit` is silent, take a shape out of a union and a type out of a function, and decide when two types should not be linked.'),
  learn: [
    L(B('نوع واحد، والباقي منه', 'One type, and the others from it'),
      B('عندك `Order` بسبعة حقول. ثم احتجت إلى أشكال قريبة منه:\n\n- **طلب جديد** من النموذج: كله إلا `id` و`at`، فالخادم يضعهما.\n- **تعديل**: بعض الحقول فقط.\n- **سطر في قائمة**: ‏`id` و`total` و`status` وحدها.\n\nفكتبت أربعة أنواع بيدك. وبعد شهر أُضيف `branch` إلى `Order`، ونُسي في «طلب جديد». لم تظهر رسالة، لأن النوعين لا يعرف أحدهما الآخر. وصارت طلبات النموذج بلا فرع.\n\n**اشتق الأنواع بدل نسخها.** ‏TypeScript فيها أدوات جاهزة، تأخذ نوعاً وتعطي نوعاً:\n\n| تريد | تكتب |\n|---|---|\n| هذه الحقول وحدها | ‏`Pick<Order, "id" \\| "total">` |\n| كل شيء إلا هذه | ‏`Omit<Order, "id" \\| "at">` |\n| كل شيء، وقد يغيب | ‏`Partial<Order>` |\n| كل شيء، ولا يغيب | ‏`Required<Order>` |\n| كل شيء، للقراءة فقط | ‏`Readonly<Order>` |\n\nوتُركّب: ‏`Partial<Omit<Order, "id">>` هي «أي تعديل، إلا الرقم». تُقرأ من الداخل إلى الخارج.\n\nوالآن أضف `branch` إلى `Order`، فتظهر رسالة في النموذج. هذا ما أردناه.\n\nوأعطِ كل شكل **اسماً** في مكان واحد بجانب `Order`: ‏`type NewOrder = …`. ولا تكتب `Partial<Omit<…>>` في وسيط كل دالة.',
        'You have an `Order` with seven fields. Then you needed shapes that are close to it:\n\n- **A new order** from the form: all of it, except `id` and `at`, which the server sets.\n- **A change**: only some of the fields.\n- **A line in a list**: only `id`, `total` and `status`.\n\nSo you wrote four types by hand. A month later `branch` was added to `Order`, and forgotten in the “new order”. There was no message, because the two types do not know each other. And the orders from the form had no branch.\n\n**Derive types, and do not copy them.** TypeScript brings ready tools that take a type and give a type:\n\n| You want | You write |\n|---|---|\n| only these fields | `Pick<Order, "id" \\| "total">` |\n| all but these | `Omit<Order, "id" \\| "at">` |\n| all, and each may be missing | `Partial<Order>` |\n| all, and none may be missing | `Required<Order>` |\n| all, and only for reading | `Readonly<Order>` |\n\nThey go together: `Partial<Omit<Order, "id">>` is “any change, except for the number”. Read it from the inside to the outside.\n\nNow add `branch` to `Order`, and a message shows at the form. That is what we wanted.\n\nAnd give each shape **a name**, in one place next to `Order`: `type NewOrder = …`. Do not write `Partial<Omit<…>>` at the parameter of each function.'),
      `type Order = { id: string; at: string; branch: string; customer: string; total: number; status: "new" | "paid"; note?: string };
type NewOrder = Omit<Order, "id" | "at">;
type OrderRow = Pick<Order, "id" | "total" | "status">;

let next = 1101;
const create = (order: NewOrder): Order => ({ ...order, id: "MK-" + next++, at: "2027-01-02" });
const row = ({ id, total, status }: OrderRow): string => \`\${id} \${total.toFixed(2)} \${status}\`;

const first = create({ branch: "Olaya", customer: "Reem", total: 184, status: "new" });
console.log(row(first));
console.log(row({ id: "MK-7", total: 5, status: "paid" }));       // a row needs no customer

create({ customer: "Fahad", total: 92, status: "new" });          // the form forgot the branch
create({ id: "MK-1", branch: "Malqa", customer: "Maha", total: 5, status: "new" });    // the server gives the number`,
      B('كتبت `OrderRow` بيدك، وفيه `total: string` لأنه كان يُعرض كنص. ثم صار رقماً في `Order`، وبقي السطر نصاً، وصار الترتيب حسب الحروف.', 'You wrote `OrderRow` by hand, with `total: string`, because it was shown as text. Then it became a number in `Order`, and stayed text in the row, and the list was sorted by letters.'), { run: 'ts', err: 1 }),
    L(B('‏`Partial` للتعديل', '`Partial` for a change'),
      B('يضغط عمر «تم الدفع»، فيتغير حقل واحد. والدالة تأخذ الطلب **وما تغيّر فقط**:\n\n`const change = (order: Order, patch: OrderPatch): Order => ({ ...order, ...patch });`\n\nو`type OrderPatch = Partial<Omit<Order, "id">>`. فالرقم لا يُعدّل، وكل شيء آخر يجوز أن يأتي أو يغيب.\n\n**وهنا فخ من الأسبوع الماضي.** ‏`{ customer: undefined }`: هل هي «لا تعديل» أم «امسح الاسم»؟ النشر `...` **ينسخ الـ `undefined`**، فيُمسح الاسم بصمت. وهذا يحدث كثيراً: حقل فارغ في نموذج يعطيك `undefined`.\n\nعلاجان، واستعمل الاثنين:\n\n1. الخيار `exactOptionalPropertyTypes`: تصير `undefined` المكتوبة رسالة.\n2. احذفها قبل النشر، فقد تأتي من JSON أو من كود بلا أنواع.\n\n**ولا تستعمل `Partial` لبناء شيء خطوة خطوة.** ‏`const order: Partial<Order> = {}` ثم تملأ الحقول في عشرة أسطر: لا تعرف TypeScript متى اكتمل، فتنتهي بـ`as Order`. اجمع القيم في متغيرات، ثم اكتب الكائن مرة واحدة.\n\n**و`Required` عكسها.** مفيدة للإعدادات: من ينادي يكتب القليل (`Partial`)، وفي الداخل بعد ملء القيم البديلة كل شيء موجود (`Required`).',
        'Omar presses “paid”, and one field changes. The function takes the order **and only what has changed**:\n\n`const change = (order: Order, patch: OrderPatch): Order => ({ ...order, ...patch });`\n\nAnd `type OrderPatch = Partial<Omit<Order, "id">>`. So the number is never changed, and everything else may come or be missing.\n\n**And here is a trap from last week.** `{ customer: undefined }`: does it mean “no change” or “wipe out the name”? The spread `...` **copies the `undefined`**, so the name is wiped out in silence. And this happens a lot: an empty field in a form gives you an `undefined`.\n\nThere are two cures, and you use both:\n\n1. The option `exactOptionalPropertyTypes`: an `undefined` that was written becomes a message.\n2. Take them out before you spread, as they may come from JSON or from code without types.\n\n**And do not use `Partial` to build something step by step.** `const order: Partial<Order> = {}`, and then the fields are filled in over ten lines: TypeScript does not know when it is complete, and you end with an `as Order`. Collect the values in variables, and then write the object once.\n\n**`Required` is the opposite.** It is useful for settings: whoever calls writes little (`Partial`), and inside, after the fallbacks are filled in, all is there (`Required`).'),
      `type Order = { id: string; customer: string; total: number; status: "new" | "paid" };
type OrderPatch = Partial<Omit<Order, "id">>;

const change = (order: Order, patch: OrderPatch): Order => ({ ...order, ...patch });
const order: Order = { id: "MK-1", customer: "Reem", total: 184, status: "new" };

console.log(change(order, { status: "paid" }));
console.log(order.status);                                        // the old one did not change
console.log(change(order, JSON.parse('{ "total": 92 }')).total);

const field: string | undefined = undefined;                      // an empty field of a form
console.log(change(order, { customer: field }));                  // the name is gone
change(order, { id: "MK-2" });                                    // and a number is not changed`,
      B('نافذة «تعديل الهاتف» أرسلت كل حقول النموذج، والفارغ منها `undefined`. فمُسحت عناوين 200 زبون في أسبوع.', 'The window “change the phone” sent all fields of its form, and the empty ones as `undefined`. So the addresses of 200 customers were wiped out within a week.'), { run: 'ts', err: 1, ts: { exactOptionalPropertyTypes: true } }),
    L(B('ما لا تقوله لك `Omit`', 'What `Omit` does not tell you'),
      B('‏`Pick` و`Omit` تبدوان توأمين. وليستا كذلك في أمرين، وكلاهما صامت.\n\n**1. ‏`Omit` لا تفحص الاسم.** ‏`Pick<Order, "totl">` رسالة فوراً. و`Omit<Order, "totl">` **بلا رسالة**: «احذف حقلاً لا وجود له» تعني «لا تحذف شيئاً». فأردت أن تخفي `cost` عن الزبون، وكتبتها خطأ، فبقيت. أو كتبتها صحيحة، ثم تغيّر اسم الحقل.\n\nالعلاج سطر تكتبه مرة في مشروعك:\n\n`type Without<T, Key extends keyof T> = Omit<T, Key>;`\n\nالشرط يقول: هذا الاسم يجب أن يكون من حقول `T`. و`keyof` موضوع الغد.\n\n**2. ‏`Omit` تهدم اتحاد الأشكال.** ‏`Payment` ثلاثة أشكال بحقل `kind`. و`Omit<Payment, "at">` تعطي **شكلاً واحداً** فيه الحقول المشتركة وحدها، وضاع `last4` و`ref`. السبب أنها تنظر إلى الاتحاد كأنه نوع واحد.\n\nالعلاج: احذف الحقل قبل أن تجمع. اكتب الأجزاء المختلفة `PaymentWay`، ثم `type Payment = PaymentWay & { at: string }`. والعلامة `&` تعني «هذا **و**ذاك معاً».\n\n**وأهم من الاثنين:** الأنواع لا تحذف شيئاً وقت التشغيل. ‏`const shown: Without<Coffee, "cost"> = coffee` مقبولة، و`cost` ما زالت في الكائن، **وتصل إلى الزبون في JSON**. اكتب دالة تبني كائناً جديداً.',
        '`Pick` and `Omit` look like twins. They are not, in two ways, and both are silent.\n\n**1. `Omit` does not check the name.** `Pick<Order, "totl">` is a message at once. `Omit<Order, "totl">` gives **no message**: “leave out a field that does not exist” means “leave out nothing”. So you wanted to hide the `cost` from the customer, wrote it wrong, and it stayed. Or you wrote it right, and later the field got another name.\n\nThe cure is a line that you write once in your project:\n\n`type Without<T, Key extends keyof T> = Omit<T, Key>;`\n\nThe condition says: this name has to be one of the fields of `T`. `keyof` is for tomorrow.\n\n**2. `Omit` breaks a union of shapes.** `Payment` has three shapes with a field `kind`. `Omit<Payment, "at">` gives **one shape** with only the fields that they share, and `last4` and `ref` are lost. The reason is that it looks at the union as if it were one type.\n\nThe cure: leave the field out before you put things together. Write the parts that differ as `PaymentWay`, and then `type Payment = PaymentWay & { at: string }`. The sign `&` means “this **and** that, together”.\n\n**And more important than both:** types remove nothing at run time. `const shown: Without<Coffee, "cost"> = coffee` is fine, and the `cost` is still in the object, **and reaches the customer in the JSON**. Write a function that builds a new object.'),
      `type Coffee = { name: string; price: number; cost: number };
type Shown = Omit<Coffee, "costs">;                               // a typing mistake, and no message
const a: Shown = { name: "Decaf", price: 100, cost: 61 };
console.log(a.cost);

type Without<T, Key extends keyof T> = Omit<T, Key>;
type Right = Without<Coffee, "costs">;                            // the same mistake, and a message

const coffee: Coffee = { name: "Decaf", price: 100, cost: 61 };
const shown: Without<Coffee, "cost"> = coffee;                    // allowed: one field too many, in a variable
console.log(JSON.stringify(shown));                               // what the customer gets
const publicOf = ({ name, price }: Coffee): Without<Coffee, "cost"> => ({ name, price });
console.log(JSON.stringify(publicOf(coffee)));

type PaymentWay = { kind: "cash"; given: number } | { kind: "card"; last4: string };
type Payment = PaymentWay & { at: string };
const payment: Payment = { kind: "card", last4: "6411", at: "2027-01-02" };
if (payment.kind === "card") console.log(payment.last4);
const flat = (way: Omit<Payment, "at">) => way.kind === "card" ? way.last4 : "";      // the shapes are gone`,
      B('‏`res.json(user)` ونوعها `Omit<User, "passwordHash">`. الأنواع خضراء، وبصمات كلمات السر في المتصفح عند الجميع.', 'It was `res.json(user)`, with the type `Omit<User, "passwordHash">`. The types were green, and the hashes of the passwords were in everybody\'s browser.'), { run: 'ts', err: 1 }),
    L(B('شكل من اتحاد، وكلمات من قائمة', 'One shape out of a union, some words out of a list'),
      B('السابقة تعمل على **حقول** كائن. وهاتان تعملان على **اختيارات** اتحاد:\n\n- ‏`Exclude<Status, "done" | "cancelled">`: كل الكلمات إلا هاتين.\n- ‏`Extract<Payment, { kind: "card" }>`: الأشكال التي تناسب هذا الوصف فقط.\n- ‏`NonNullable<T>`: النوع بلا `null` وبلا `undefined`.\n\nأين تنفع؟ دالة تقبل **بعض** الحالات. لا يجوز إلغاء طلب سُلّم. فبدل أن تفحص في الداخل وترمي خطأ، قل ذلك في الباب:\n\n`function cancel(status: Exclude<Status, "done" | "cancelled">)`\n\nومن ينادي بطلب حالته `Status` يجب أن يسأل أولاً. فتنتقل المشكلة إلى المكان الذي يعرف ماذا يقول للزبون.\n\n**‏`Extract` توفّر عليك اسماً لكل شكل.** ‏`type Card = Extract<Payment, { kind: "card" }>` يعطيك الشكل كاملاً ومعه `last4`. وإن أضيف حقل إلى شكل البطاقة عرفه.\n\n**وفخ صغير:** ‏`Exclude<Status, "don">` مثل `Omit`: خطأ الكتابة بلا رسالة. جرّب النتيجة بسطر، أو ضع المؤشر فوق الاسم في المحرر وانظر ما فيه.\n\nلتتذكر: ‏`Pick` و`Omit` لحقول كائن. ‏`Extract` و`Exclude` لاختيارات اتحاد. الأول من كل زوج يُبقي، والثاني يحذف.',
        'The ones before work on the **fields** of an object. These work on the **choices** of a union:\n\n- `Exclude<Status, "done" | "cancelled">`: all the words except for these two.\n- `Extract<Payment, { kind: "card" }>`: only the shapes that fit this description.\n- `NonNullable<T>`: the type without `null` and without `undefined`.\n\nWhere is that useful? In a function that takes **some** of the cases. An order that was delivered cannot be cancelled. So in place of checking inside and throwing an error, say so at the door:\n\n`function cancel(status: Exclude<Status, "done" | "cancelled">)`\n\nWhoever calls it with an order whose status is a `Status` has to ask first. So the problem moves to the place that knows what to tell the customer.\n\n**`Extract` saves you a name for each shape.** `type Card = Extract<Payment, { kind: "card" }>` gives you the whole shape, with its `last4`. And if a field is added to the card, it knows.\n\n**And a small trap:** `Exclude<Status, "don">` is like `Omit`: a typing mistake gives no message. Try the result with a line, or put the pointer on the name in the editor, and look at what is in it.\n\nTo remember it: `Pick` and `Omit` are for the fields of an object. `Extract` and `Exclude` are for the choices of a union. The first of each pair keeps, and the second takes away.'),
      `type Status = "new" | "paid" | "sent" | "done" | "cancelled";
type Open = Exclude<Status, "done" | "cancelled">;                // "new" | "paid" | "sent"
type Payment = { kind: "cash"; given: number } | { kind: "card"; last4: string };
type Card = Extract<Payment, { kind: "card" }>;

const isOpen = (status: Status): status is Open => status !== "done" && status !== "cancelled";
const cancel = (status: Open): string => status === "sent" ? "call the courier" : "cancelled at once";
const masked = (card: Card): string => "**** " + card.last4;

const status: Status = JSON.parse('"sent"');
if (isOpen(status)) console.log(cancel(status));
console.log(masked({ kind: "card", last4: "6411" }));

cancel(status);                                                   // it may be done already
masked({ kind: "cash", given: 200 });`,
      B('‏`cancel` فيها في الداخل `if (status === "done") return;`. فضغطت سارة «إلغاء»، ولم يحدث شيء، ولم تعرف أن الطلب وصل أمس.', 'Inside `cancel` was `if (status === "done") return;`. So Sara pressed “cancel”, nothing happened, and she never learned that the order had arrived yesterday.'), { run: 'ts', err: 1 }),
    L(B('نوع من دالة، ومتى لا تربط', 'A type out of a function, and when not to link'),
      B('مكتبة فيها دالة تعيد كائناً بعشرين حقلاً، ولا تصدّر له نوعاً. أو دالة كتبتها أنت، ونوع جوابها يتغير معها. خذ النوع **من الدالة**:\n\n- ‏`ReturnType<typeof loadDay>`: ما تعيده.\n- ‏`Parameters<typeof send>`: وسائطها، كزوج أو أكثر بالترتيب.\n- ‏`Awaited<…>`: ما داخل الوعد، بعد `await`.\n\nوغالباً معاً: ‏`type Day = Awaited<ReturnType<typeof loadDay>>`. اقرأها من الداخل: الدالة، ما تعيده، ما بعد الانتظار.\n\n**وأنفع ما فيها: تغليف دالة بلا أن تفقد شيئاً.** كل وسائطها، مهما كان عددها، في مكان واحد:\n\n`function logged<Args extends unknown[], R>(work: (...args: Args) => R): (...args: Args) => R`\n\nفتعيد دالة بالنوع نفسه تماماً، ومن يستعملها لا يعرف أنها مغلّفة.\n\n**ومتى لا تربط نوعين؟** حين يتشابهان **اليوم** فقط. ما يرسله الزبون في النموذج، وما تحفظه في قاعدة البيانات: الحقول نفسها الآن. لكن الأول يتغير حين تتغير الصفحة، والثاني حين يتغير المتجر. لو ربطتهما، لفتح حقل داخلي جديد، مثل `discountByHuda`، باباً في النموذج.\n\nالسؤال: **إن تغيّر الأول، فهل أريد أن يتغير الثاني معه؟** نعم: اشتق. لا: اكتبه مرة أخرى، ولا تخجل من سطرين متشابهين.',
        'A library has a function that returns an object with twenty fields, and it exports no type for it. Or you wrote a function, and the type of its answer changes with it. Take the type **from the function**:\n\n- `ReturnType<typeof loadDay>`: what it returns.\n- `Parameters<typeof send>`: its parameters, in order.\n- `Awaited<…>`: what is inside the promise, after the `await`.\n\nOften they go together: `type Day = Awaited<ReturnType<typeof loadDay>>`. Read it from the inside: the function, what it returns, what it is after waiting.\n\n**And the best use of it: wrap a function without losing anything.** All its parameters, however many, in one place:\n\n`function logged<Args extends unknown[], R>(work: (...args: Args) => R): (...args: Args) => R`\n\nIt returns a function of exactly the same type, and whoever uses it does not know that it was wrapped.\n\n**And when do you not link two types?** When they are alike only **today**. What a customer sends in the form, and what you keep in the database: they have the same fields now. But the first changes when the page changes, and the second when the shop changes. If you linked them, a new inner field, such as `discountByHuda`, would open a door in the form.\n\nThe question is: **if the first one changes, do I want the second to change with it?** Yes: derive it. No: write it again, and do not be ashamed of two lines that look alike.'),
      `async function loadDay(day: string, limit = 50) {
  return { day, orders: [{ id: "MK-1", total: 184 }].slice(0, limit), open: true };      // nobody wrote a type
}
type Day = Awaited<ReturnType<typeof loadDay>>;
const title = (day: Day): string => \`\${day.day}: \${day.orders.length} (\${day.open ? "open" : "closed"})\`;

function logged<Args extends unknown[], R>(name: string, work: (...args: Args) => R): (...args: Args) => R {
  return (...args) => { console.log(name, JSON.stringify(args)); return work(...args); };
}
const load = logged("loadDay", loadDay);                          // (day: string, limit?: number) => Promise<…>
console.log(title(await load("2027-01-02", 10)));

const again: Parameters<typeof loadDay> = ["2027-01-03"];
console.log((await loadDay(...again)).open);
load(20270102);                                                   // still checked, after it was wrapped`,
      B('نوع النموذج كان `Omit<Order, "id">`. أُضيف إلى `Order` حقل `paidBySupplier`، فصار الزبون يستطيع أن يرسله، وأرسله أحدهم.', 'The type of the form was `Omit<Order, "id">`. A field `paidBySupplier` was added to `Order`, so customers could send it, and somebody did.'), { run: 'ts', err: 1 })
  ],
  practice: [
    P('في المثال الأول أضف حقلاً `phone: string` إلى `Order`.', 'In the first example add a field `phone: string` to `Order`.', 'رسالة في كل نداء لـ`create`، ولا رسالة عند `row`.', 'A message at each call of `create`, and none at `row`.'),
    P('في المثال الثاني اكتب `change` لتتجاهل الحقول التي قيمتها `undefined`.', 'In the second example write `change` so that it ignores fields that are `undefined`.', 'يبقى الاسم `Reem`. أما الرسالة فتبقى، وهذا جيد.', 'The name stays `Reem`. The message stays too, and that is good.'),
    P('في المثال الثالث غيّر اسم الحقل `cost` إلى `buyPrice` في `Coffee` وحدها.', 'In the third example rename the field `cost` to `buyPrice` in `Coffee` only.', 'أي الأسطر اعترض؟ وأيها أخفى المشكلة؟', 'Which lines complained? And which of them hid the problem?'),
    P('في المثال الرابع أضف حالة `"returned"` إلى `Status`.', 'In the fourth example add a status `"returned"` to `Status`.', 'لا رسالة، و`Open` صارت تشملها. هل هذا ما تريده؟', 'No message, and `Open` has it now. Is that what you want?'),
    P('في المثال الخامس أضف `total: 184` إلى ما تعيده `loadDay`، واستعملها في `title`.', 'In the fifth example add `total: 184` to what `loadDay` returns, and use it in `title`.', '‏`Day` عرفت الحقل وحدها.', '`Day` knew the field by itself.'),
    P('ابحث في كودك عن نوعين متشابهين كتبتهما بيدك.', 'Look in your code for two types that are alike, and that you wrote by hand.', 'إن تغيّر الأول، فهل تريد أن يتغير الثاني؟', 'If the first one changes, do you want the second to change?')
  ],
  drills: [
    X(B('اشتق من `Customer` ثلاثة أنواع: ‏`NewCustomer` كله إلا `id` و`since`، و`CustomerPatch` أي تعديل إلا في `id` و`since`، و`CustomerCard` فيه `name` و`city` وحدهما للقراءة فقط. لا تكتب أي حقل مع نوعه مرة ثانية.', 'Derive three types from `Customer`: `NewCustomer` is all of it except `id` and `since`, `CustomerPatch` is any change except to `id` and `since`, and `CustomerCard` has only `name` and `city`, for reading. Write no field with its type a second time.'),
      `type Customer = { id: number; since: string; name: string; city: string; phone?: string };

type NewCustomer = Customer;
type CustomerPatch = Customer;
type CustomerCard = Customer;`,
      `const t1: __Same<NewCustomer, { name: string; city: string; phone?: string }> = true; //: NewCustomer has name, city, and a phone that may be missing
const t2: __Same<CustomerPatch, { name?: string; city?: string; phone?: string }> = true; //: in CustomerPatch each of the three may be missing
const t3: __Same<CustomerCard, { readonly name: string; readonly city: string }> = true; //: CustomerCard has only name and city, readonly
assert((yourCode.match(/\\bcity\\s*\\??\\s*:/g) ?? []).length === 1, "the field city is described once, in Customer");`,
      [B('‏`Omit<Customer, "id" | "since">`، ثم `Partial<NewCustomer>`.', '`Omit<Customer, "id" | "since">`, and then `Partial<NewCustomer>`.'), B('‏`Readonly<Pick<Customer, …>>`', '`Readonly<Pick<Customer, …>>`')],
      `type Customer = { id: number; since: string; name: string; city: string; phone?: string };

type NewCustomer = Omit<Customer, "id" | "since">;
type CustomerPatch = Partial<NewCustomer>;
type CustomerCard = Readonly<Pick<Customer, "name" | "city">>;`),
    X(B('اكتب `change(order, patch)`: تعيد طلباً جديداً فيه التعديل، ولا تغيّر القديم. حقل قيمته `undefined` يعني «لا تعديل». و`id` لا يُعدّل، لا في النوع ولا إن جاء من كود بلا أنواع.', 'Write `change(order, patch)`: it returns a new order with the change, and leaves the old one as it is. A field that is `undefined` means “no change”. And the `id` is never changed, neither by the type nor when it comes from code without types.'),
      `type Order = { id: string; customer: string; total: number; note?: string };
type OrderPatch = Partial<Order>;

function change(order: Order, patch: OrderPatch): Order {
  return { ...order, ...patch };
}`,
      `const order: Order = Object.freeze({ id: "MK-1", customer: "Reem", total: 184 });
expect(change(order, { total: 92 }), { id: "MK-1", customer: "Reem", total: 92 });
expect(change(order, { note: "ring the bell" }), { id: "MK-1", customer: "Reem", total: 184, note: "ring the bell" });
expect(change(order, { total: 0, customer: "" }), { id: "MK-1", customer: "", total: 0 }, "a 0 and an empty text are changes");
expect(change(order, JSON.parse('{ "id": "MK-9", "total": 5 }')), { id: "MK-1", customer: "Reem", total: 5 }, "an id from outside");
const loose: any = { customer: undefined, total: 7 };
expect(change(order, loose), { id: "MK-1", customer: "Reem", total: 7 }, "a field that is undefined");
const t1: __Same<OrderPatch, { customer?: string; total?: number; note?: string }> = true; //: OrderPatch has no id, and all the others may be missing
// @ts-expect-error the number is never changed
() => change(order, { id: "MK-2" });`,
      [B('‏`type OrderPatch = Partial<Omit<Order, "id">>;`', '`type OrderPatch = Partial<Omit<Order, "id">>;`'), B('‏`Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined))`', '`Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined))`'), B('اكتب `id: order.id` في آخر الكائن.', 'Write `id: order.id` at the end of the object.')],
      `type Order = { id: string; customer: string; total: number; note?: string };
type OrderPatch = Partial<Omit<Order, "id">>;

function change(order: Order, patch: OrderPatch): Order {
  const given = Object.fromEntries(Object.entries(patch).filter(([, value]) => value !== undefined));
  return { ...order, ...given, id: order.id };
}`),
    X(B('اشتق `Card` من `Payment`، و`Open` من `Status` (كلها إلا `done` و`cancelled`). ثم اكتب `cardsOf(payments)` تعيد مدفوعات البطاقة وحدها بنوعها، و`next(status)` تأخذ `Open` وتعيد الحالة التالية: ‏`new` ثم `paid` ثم `sent` ثم `done`.', 'Derive `Card` from `Payment`, and `Open` from `Status` (all but `done` and `cancelled`). Then write `cardsOf(payments)`, which returns only the payments by card, with their type, and `next(status)`, which takes an `Open` and returns the status that follows: `new`, `paid`, `sent`, `done`.'),
      `type Status = "new" | "paid" | "sent" | "done" | "cancelled";
type Payment = { kind: "cash"; given: number } | { kind: "card"; last4: string } | { kind: "transfer"; ref: string };

type Card = Payment;
type Open = Status;

function cardsOf(payments: readonly Payment[]): Card[] {
  return payments.filter(payment => payment.kind);
}
function next(status: Open): Status {
  return status === "new" ? "paid" : "done";
}`,
      `const t1: __Same<Card, { kind: "card"; last4: string }> = true; //: Card is only the shape with last4
const t2: __Same<Open, "new" | "paid" | "sent"> = true; //: Open has three words
const cards = cardsOf([{ kind: "cash", given: 5 }, { kind: "card", last4: "6411" }, { kind: "transfer", ref: "T" }, { kind: "card", last4: "0042" }]);
expect(cards.map(card => card.last4), ["6411", "0042"]);
const open: Open[] = ["new", "paid", "sent"];
expect(open.map(next), ["paid", "sent", "done"]);
// @ts-expect-error nothing follows after done
() => next("done");
assert(/Extract\\s*</.test(yourCode) && /Exclude\\s*</.test(yourCode), "derive them with Extract and Exclude");
assert(!/\\bas\\b|\\bany\\b/.test(yourCode), "without as and any");`,
      [B('‏`Extract<Payment, { kind: "card" }>` و`Exclude<Status, "done" | "cancelled">`', '`Extract<Payment, { kind: "card" }>` and `Exclude<Status, "done" | "cancelled">`'), B('‏`filter(payment => payment.kind === "card")` تضيّق وحدها.', '`filter(payment => payment.kind === "card")` narrows by itself.'), B('جدول: ‏`Record<Open, Status>`.', 'A table: `Record<Open, Status>`.')],
      `type Status = "new" | "paid" | "sent" | "done" | "cancelled";
type Payment = { kind: "cash"; given: number } | { kind: "card"; last4: string } | { kind: "transfer"; ref: string };

type Card = Extract<Payment, { kind: "card" }>;
type Open = Exclude<Status, "done" | "cancelled">;

function cardsOf(payments: readonly Payment[]): Card[] {
  return payments.filter(payment => payment.kind === "card");
}
function next(status: Open): Status {
  const after: Record<Open, Status> = { new: "paid", paid: "sent", sent: "done" };
  return after[status];
}`),
    X(B('‏`findOrder` من مكتبة لا تصدّر أنواعاً. لا تغيّرها. خذ `Found` منها: ما تعيده بعد الانتظار، بلا `null`. ثم اكتب `line(found)` تعيد مثل `"MK-1: 2 items, Riyadh"`، و`report(id)` تنتظر الطلب، وتعيد سطره أو `"MK-9: not found"`.', '`findOrder` comes from a library that exports no types. Do not change it. Take `Found` from it: what it returns after waiting, without the `null`. Then write `line(found)`, which returns something like `"MK-1: 2 items, Riyadh"`, and `report(id)`, which waits for the order, and returns its line or `"MK-9: not found"`.'),
      `async function findOrder(id: string) {
  const all = [{ id: "MK-1", items: ["Decaf", "House blend"], to: { city: "Riyadh", fee: 15 } }];
  return all.find(order => order.id === id) ?? null;
}

type Found = unknown;

function line(found: Found): string {
  return found.id;
}
async function report(id: string): Promise<string> {
  return line(await findOrder(id));
}`,
      `expect(await report("MK-1"), "MK-1: 2 items, Riyadh");
expect(await report("MK-9"), "MK-9: not found");
const t1: __Same<Found, { id: string; items: string[]; to: { city: string; fee: number } }> = true; //: Found is the order, without null and without the promise
expect(line({ id: "MK-2", items: [], to: { city: "Abha", fee: 30 } }), "MK-2: 0 items, Abha");
assert(/typeof\\s+findOrder/.test(yourCode), "take the type from the function");
assert(!/\\bas\\b|\\bany\\b/.test(yourCode), "without as and any");`,
      [B('من الداخل: ‏`ReturnType<typeof findOrder>`، ثم `Awaited<…>`، ثم `NonNullable<…>`.', 'From the inside: `ReturnType<typeof findOrder>`, then `Awaited<…>`, and then `NonNullable<…>`.'), B('في `report`: ضعه في `const`، واسأل عن `null`.', 'In `report`: put it into a `const`, and ask about `null`.')],
      `async function findOrder(id: string) {
  const all = [{ id: "MK-1", items: ["Decaf", "House blend"], to: { city: "Riyadh", fee: 15 } }];
  return all.find(order => order.id === id) ?? null;
}

type Found = NonNullable<Awaited<ReturnType<typeof findOrder>>>;

function line({ id, items, to }: Found): string {
  return \`\${id}: \${items.length} items, \${to.city}\`;
}
async function report(id: string): Promise<string> {
  const found = await findOrder(id);
  return found === null ? \`\${id}: not found\` : line(found);
}`),
    X(B('اكتب `counted(work)`: تعيد `{ run, calls }`. ‏`run` دالة بنوع `work` نفسه تماماً، وتفعل ما تفعله. و`calls()` تعيد كم مرة نوديت `run`، حتى لو رمت خطأ.', 'Write `counted(work)`: it returns `{ run, calls }`. `run` is a function with exactly the type of `work`, and does what that does. `calls()` returns how many times `run` was called, even if it threw an error.'),
      `function counted(work: Function) {
  return { run: work, calls: () => 0 };
}`,
      `const total = (price: number, bags = 1): number => { if (bags < 1) throw new Error("no bags"); return price * bags; };
const it = counted(total);
expect([it.run(92, 2), it.run(100), it.calls()], [184, 100, 2]);
try { it.run(92, 0); } catch { /* it has to throw */ }
expect(it.calls(), 3, "a call that failed counts too");
const t1: __Same<Parameters<typeof it.run>, [price: number, bags?: number]> = true; //: run has the parameters of the work
const t2: __Same<ReturnType<typeof it.run>, number> = true; //: run returns what the work returns
const other = counted(async (id: string) => id + "!");
expect([await other.run("MK-1"), other.calls(), it.calls()], ["MK-1!", 1, 3], "each has a count of its own");
// @ts-expect-error a text where the work wants a number
() => it.run("92");
assert(!/\\bany\\b|\\bas\\b|\\bFunction\\b/.test(yourCode), "without any, as and Function");`,
      [B('‏`<Args extends unknown[], R>(work: (...args: Args) => R)`', '`<Args extends unknown[], R>(work: (...args: Args) => R)`'), B('زد العدد **قبل** أن تنادي `work`.', 'Add to the count **before** you call `work`.'), B('‏`run: (...args: Args): R => { count++; return work(...args); }`', '`run: (...args: Args): R => { count++; return work(...args); }`')],
      `function counted<Args extends unknown[], R>(work: (...args: Args) => R) {
  let count = 0;
  return {
    run: (...args: Args): R => { count++; return work(...args); },
    calls: (): number => count,
  };
}`)
  ],
  code: [
    C(B('قالب: أشكال الطلب كلها في مكان واحد', 'A template: all the shapes of an order in one place'), `type Without<T, Key extends keyof T> = Omit<T, Key>;               // Omit that checks the name

type Order = { id: string; at: string; customer: string; total: number; cost: number; note?: string };
type NewOrder = Without<Order, "id" | "at">;
type OrderPatch = Partial<Without<Order, "id" | "at">>;
type PublicOrder = Readonly<Without<Order, "cost">>;

const toPublic = ({ cost, ...order }: Order): PublicOrder => order;  // the cost is really left out

const draft: NewOrder = { customer: "Reem", total: 184, cost: 120 };
const order: Order = { ...draft, id: "MK-1", at: "2027-01-02" };
const patch: OrderPatch = { note: "ring the bell" };
console.log(JSON.stringify(toPublic({ ...order, ...patch })));`, { run: 'ts' })
  ],
  words: [
    W('utility type', 'أداة جاهزة في TypeScript تأخذ نوعاً وتعطي نوعاً آخر.', 'A ready tool of TypeScript that takes a type and gives another one.', 'Partial<Order>'),
    W('Partial', 'النوع نفسه، وكل حقل فيه قد يغيب.', 'The same type, where each field may be missing.', 'const patch: Partial<Order> = { total: 92 };'),
    W('Pick', 'نوع فيه الحقول التي تسمّيها وحدها.', 'A type with only the fields that you name.', 'Pick<Order, "id" | "total">'),
    W('Omit', 'نوع فيه كل الحقول إلا التي تسمّيها.', 'A type with all fields except for those that you name.', 'Omit<Order, "id">'),
    W('ReturnType', 'نوع ما تعيده دالة.', 'The type of what a function returns.', 'ReturnType<typeof total>'),
    W('Awaited', 'نوع ما يعطيك الوعد بعد `await`.', 'The type of what a promise gives you after an `await`.', 'Awaited<Promise<number>>  // number')
  ],
  read: [
    R('TypeScript: Utility Types', 'https://www.typescriptlang.org/docs/handbook/utility-types.html', 'كل الأدوات الجاهزة، ولكل واحدة مثال قصير. اقرأ حتى `Awaited`، والباقي حين تحتاجه.', 'All the ready tools, each with a short example. Read up to `Awaited`, and the rest when you need it.'),
    R('TypeScript: Intersection Types', 'https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types', 'العلامة `&`: هذا وذاك معاً. صفحة قصيرة.', 'The sign `&`: this and that, together. A short page.')
  ],
  challenge: B('اختر أهم نوع في مشروعك، مثل الطلب أو الزبون.\n\n1. اكتب قائمة بكل الأشكال القريبة منه: ما يدخل من النموذج، وما يُعدّل، وما يُعرض في القائمة، وما يُرسل إلى الزبون، وما يُحفظ.\n2. لكل شكل أجب عن السؤال: إن تغيّر الأصل، فهل أريد أن يتغير معه؟\n3. اشتق ما جوابه نعم، واكتب الباقي بيدك.\n4. للشكل الذي يُرسل إلى الزبون اكتب الدالة التي تبنيه، واطبع JSON، وتأكد أن الحقل السري ليس فيه.',
        'Choose the most important type of your project, such as the order or the customer.\n\n1. Write a list of all the shapes that are close to it: what comes in from the form, what is changed, what is shown in a list, what is sent to the customer, and what is saved.\n2. Answer the question for each shape: if the original changes, do I want this to change with it?\n3. Derive those where the answer is yes, and write the others by hand.\n4. For the shape that is sent to the customer write the function that builds it, print the JSON, and make sure that the secret field is not in it.'),
  quiz: [
    Q(B('طلب جديد من النموذج: كل حقول `Order` إلا `id`. ماذا تكتب؟', 'A new order from the form: all fields of `Order` but the `id`. What do you write?'), [
      '`Omit<Order, "id">`',
      '`Pick<Order, "id">`',
      '`Partial<Order>`',
      '`Exclude<Order, "id">`'
    ], B('‏`Omit` تحذف حقولاً من كائن. و`Exclude` تحذف اختيارات من اتحاد.', '`Omit` leaves fields of an object out. `Exclude` takes choices out of a union.')),
    Q(B('ماذا في `shown` وقت التشغيل؟\n\n```ts\n\ntype Coffee = { name: string; cost: number };\nconst coffee: Coffee = { name: "Decaf", cost: 61 };\nconst shown: Omit<Coffee, "cost"> = coffee;\n\n```', 'What is in `shown` at run time?\n\n```ts\n\ntype Coffee = { name: string; cost: number };\nconst coffee: Coffee = { name: "Decaf", cost: 61 };\nconst shown: Omit<Coffee, "cost"> = coffee;\n\n```'), [
      B('الاسم والتكلفة معاً', 'the name and the cost'),
      B('الاسم وحده', 'only the name'),
      B('الاسم، و`cost` فارغة', 'the name, and an empty `cost`'),
      B('لا شيء، فالسطر مرفوض', 'nothing, as the line is refused')
    ], B('الأنواع لا تحذف شيئاً. لتخفي حقلاً ابنِ كائناً جديداً بلا هذا الحقل.', 'Types remove nothing. To hide a field, build a new object without it.')),
    Q(B('كتبت `Omit<Coffee, "csot">` بخطأ. ماذا يحدث؟', 'You wrote `Omit<Coffee, "csot">`, with a mistake. What happens?'), [
      B('لا رسالة، ولا يُحذف شيء', 'no message, and nothing is left out'),
      B('رسالة: لا يوجد هذا الحقل', 'a message: there is no such field'),
      B('يُحذف أقرب اسم إليه', 'the closest name is left out'),
      B('يصير النوع `never`', 'the type becomes `never`')
    ], B('‏`Pick` تفحص الاسم، و`Omit` لا. لذلك نكتب `Without` بشرط `keyof`.', '`Pick` checks the name, and `Omit` does not. That is why we write a `Without` with the condition `keyof`.')),
    Q(B('‏`change(order, { customer: undefined })` مع النشر. ماذا يصير الاسم؟', '`change(order, { customer: undefined })`, with a spread. What becomes of the name?'), [
      '`undefined`',
      '`"Reem"`',
      '`null`',
      '`""`'
    ], B('النشر ينسخ كل مفتاح موجود، ولو كانت قيمته `undefined`. احذفها أولاً.', 'A spread copies each key that is there, even if it is `undefined`. Take those out first.')),
    Q(B('النموذج وقاعدة البيانات فيهما الحقول نفسها اليوم. هل تشتق أحدهما من الآخر؟', 'The form and the database have the same fields today. Do you derive one from the other?'), [
      B('لا، فكل واحد يتغير لسبب مختلف', 'no, they change for different reasons'),
      B('نعم، فالتكرار خطأ دائماً', 'yes, writing it twice is always wrong'),
      B('نعم، لأن ذلك أسرع عند التشغيل', 'yes, as it is faster at run time'),
      B('لا، لأن `Omit` لا تعمل هنا', 'no, as `Omit` does not work here')
    ], B('لو ربطتهما، لصار كل حقل داخلي جديد مقبولاً من الزبون.', 'If you linked them, each new inner field would be accepted from a customer.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\ntype Settings = { tries: number; wait: number };\nconst full = (given: Partial<Settings>): Required<Settings> => ({ tries: 3, wait: 1000, ...given });\nconst { tries, wait } = full({ wait: 50 });\nconsole.log(tries * wait);\n\n```', 'What does this code print? (one line)\n\n```ts\n\ntype Settings = { tries: number; wait: number };\nconst full = (given: Partial<Settings>): Required<Settings> => ({ tries: 3, wait: 1000, ...given });\nconst { tries, wait } = full({ wait: 50 });\nconsole.log(tries * wait);\n\n```'), ['150'], B('‏`tries` من القيم البديلة وهي 3، و`wait` مما أُعطي وهو 50.', '`tries` is the fallback, 3, and `wait` is what was given, 50.'), {}),
    T(B('أي أداة تأخذ من اتحاد الأشكال التي تناسب وصفاً، مثل `{ kind: "card" }`؟', 'Which tool takes the shapes that fit a description, such as `{ kind: "card" }`, out of a union?'), ['Extract'], B('‏`Extract` تُبقي، و`Exclude` تحذف. وكلاهما لاختيارات الاتحاد.', '`Extract` keeps, and `Exclude` takes away. Both are for the choices of a union.'), {}),
    T(B('اكتب نوع ما تعطيه `load()` بعد `await`، مأخوذاً من الدالة `load` نفسها.', 'Write the type of what `load()` gives after an `await`, taken from the function `load` itself.'), ['Awaited<ReturnType<typeof load>>'], B('من الداخل: الدالة، ثم ما تعيده، ثم ما داخل الوعد.', 'From the inside: the function, what it returns, and what is in the promise.'), { sp: 0 }),
    O(B('رتّب قراءة `Partial<Omit<Order, "id">>` كما تُبنى.', 'Put the reading of `Partial<Omit<Order, "id">>` in the order in which it is built.'), [
      B('نبدأ بـ`Order`', 'begin with `Order`'),
      B('نحذف منه `id`', 'leave out the `id`'),
      B('نجعل كل ما بقي قد يغيب', 'let each of the others be missing'),
      B('فيصير نوع أي تعديل على طلب', 'and it is the type of any change to an order')
    ], B('من الداخل إلى الخارج، مثل نداء دالة داخل دالة.', 'From the inside to the outside, like a function call inside another one.'))
  ]
};
