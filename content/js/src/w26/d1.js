// JavaScript week 26, day 1 — generics: a type that the caller decides, what TypeScript fills in itself and what it cannot, a condition on the type, a function that takes a function, and when a generic is too much.
// Checked 2027-01-02: TypeScript handbook (generics, more on functions); the examples ran with TypeScript 6.0.3 and 7.0.2.
const { B, L, P, C, W, D, G, X, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نوع يقرره من ينادي', 'A type that the caller decides'),
  goal: B('تكتب دالة تعمل مع أي نوع ولا تنساه، وتضع شرطاً على النوع حين تحتاج إلى حقل، وتربط ما يدخل بما يخرج في دوال تأخذ دوال، وتعرف متى يكون هذا كله كثيراً.',
        'You write a function that works with any type and does not forget it, set a condition when you need a field, link what goes in with what comes out in functions that take functions, and know when all this is too much.'),
  learn: [
    L(B('النوع الذي ضاع', 'The type that got lost'),
      B('كتبت دالة صغيرة `last(list)` تعيد آخر عنصر. تريدها للطلبات، وللأسعار، وللأسماء. فأي نوع تكتب؟\n\n- ‏`(list: any[]): any`: تعمل مع الكل، وما يخرج منها بلا فحص.\n- ‏`(list: unknown[]): unknown`: آمنة، لكن من يناديها عليه أن يسأل عن كل شيء من جديد، وهو يعرف أن قائمته أرقام.\n- ثلاث نسخ من الدالة، واحدة لكل نوع: الكود نفسه ثلاث مرات.\n\nما تريد قوله فعلاً هو: «**أياً كان نوع ما في القائمة، فهذا نوع ما يخرج**». اكتب ذلك:\n\n`function last<T>(list: T[]): T | undefined`\n\n‏`<T>` تعني: لهذه الدالة وسيط من نوع آخر، وقيمته **نوع**. ‏`list` تأخذ قائمة، و`T` تأخذ اسم ما فيها. وTypeScript تملؤه وحدها حين تنادي: قائمة أرقام؟ فـ`T` هو `number`.\n\nهذا اسمه **generic**. ولا شيء منه يبقى وقت التشغيل: الدالة تعمل كما كانت.\n\n**وقد استعملته من قبل.** ‏`Map<string, number>` و`Promise<Order>` و`Record<string, string>` كلها كذلك. من كتبها لا يعرف طلباتك، وترك لك مكاناً تقول فيه.\n\nوالاسم `T` عادة قديمة. مع نوعين أو أكثر، اسم واضح أفضل: ‏`Item` و`Key`.',
        'You wrote a small function `last(list)` that returns the last item. You want it for orders, for prices and for names. So which type do you write?\n\n- `(list: any[]): any`: works for all of them, and what comes out is not checked.\n- `(list: unknown[]): unknown`: safe, but whoever calls it has to ask about everything again, although they know that their list holds numbers.\n- Three copies of the function, one for each type: the same code three times.\n\nWhat you really want to say is: “**whatever type the things in the list have, that is the type of what comes out**”. So write that:\n\n`function last<T>(list: T[]): T | undefined`\n\nThe `<T>` means: this function has a parameter of another kind, and its value is **a type**. `list` takes a list, and `T` takes the name of what is in it. And TypeScript fills it in by itself when you call: a list of numbers? Then `T` is `number`.\n\nThis is called a **generic**. Nothing of it is left at run time: the function works as it did before.\n\n**And you have used it already.** `Map<string, number>`, `Promise<Order>` and `Record<string, string>` are all like this. Whoever wrote them does not know your orders, and left you a place to say so.\n\nThe name `T` is an old habit. With two types or more, a clear name is better: `Item` and `Key`.'),
      `function lastAny(list: any[]): any { return list[list.length - 1]; }
function last<T>(list: T[]): T | undefined { return list[list.length - 1]; }

const prices = [92, 110, 100];
console.log(lastAny(prices).toUpperCase);         // a number has no toUpperCase, and nobody says so

const price = last(prices);                       // T is number, so price is number | undefined
if (price !== undefined) console.log(price.toFixed(2));

const name = last(["Reem", "Fahad"]);             // the same function, and now T is string
console.log(name?.toUpperCase());
console.log(last(prices)?.toUpperCase());         // and here the mistake shows`,
      B('نسخت `last` باسم `lastOrder` ثم `lastPrice` لأن الأنواع لم تتفق. بعد شهر أُصلح خطأ القائمة الفارغة في نسخة واحدة فقط.', 'You copied `last` to `lastOrder`, and then to `lastPrice`, because the types did not fit. A month later a mistake with empty lists was repaired in only one of the copies.'), { run: 'ts', err: 1 }),
    L(B('من يملأ النوع؟', 'Who fills in the type?'),
      B('غالباً لا تكتب شيئاً: تنظر TypeScript إلى ما أعطيته، وتعرف `T`. وأحياناً **لا يوجد شيء تنظر إليه**:\n\n- ‏`new Map()` فارغة. ماذا سيكون فيها؟ فتصير `Map<any, any>`، والفحص نائم. قل: `new Map<string, number>()`.\n- ‏`new Set()` مثلها، لكنها `Set<unknown>`.\n- ‏`new Promise(done => …)`: لا تعرف بماذا ستنادي `done`. قل: `new Promise<string>(…)`.\n\nما بين `<` و`>` عند النداء هو **type argument**: أنت تملأ المكان بيدك.\n\n**ومكان خطير.** دالة منتشرة جداً:\n\n`async function load<T>(url: string): Promise<T>`\n\nثم تنادى: `load<Order[]>("/orders")`. تبدو أنيقة. لكن انظر أين يظهر `T`: **في الجواب فقط**. لا شيء في الوسائط يقول ما هو. فمن يقرر؟ من ينادي، بالتخمين. ولو كتب `load<Invoice>` لقُبلت أيضاً. هذه `as Order[]` من الأسبوع الماضي، بملابس أفضل.\n\n**القاعدة:** ‏`T` يجب أن يدخل من باب قبل أن يخرج. أعطِ الدالة ما يعرف النوع: الباب الذي يفحص.\n\n`async function load<T>(url: string, read: (data: unknown) => T): Promise<T>`\n\nالآن يأتي `T` من `readOrders`، وهي فحصت فعلاً.',
        'Mostly you write nothing: TypeScript looks at what you handed over, and knows the `T`. Sometimes **there is nothing to look at**:\n\n- An empty `new Map()`. What will be in it? So it becomes a `Map<any, any>`, and the check is asleep. Say `new Map<string, number>()`.\n- `new Set()` is the same, only that it is a `Set<unknown>`.\n- `new Promise(done => …)`: it does not know what you will call `done` with. Say `new Promise<string>(…)`.\n\nWhat stands between `<` and `>` in a call is a **type argument**: you fill in the place by hand.\n\n**And a dangerous place.** This function is seen everywhere:\n\n`async function load<T>(url: string): Promise<T>`\n\nAnd then the call: `load<Order[]>("/orders")`. It looks elegant. But see where the `T` is: **only in the answer**. Nothing in the parameters tells what it is. So who decides? Whoever calls, by guessing. If they wrote `load<Invoice>`, that would be fine too. This is the `as Order[]` of last week, in better clothes.\n\n**The rule:** a `T` has to come in before it can go out. Give the function something that knows the type: the gate that checks.\n\n`async function load<T>(url: string, read: (data: unknown) => T): Promise<T>`\n\nNow the `T` comes from `readOrders`, and that one did check.'),
      `const sums = new Map();                                    // Map<any, any>
sums.set("Olaya", "92");
console.log(sums.get("Olaya") + 15);                       // 9215, and no message

const answer = '{ "id": "MK-1", "total": "92" }';           // the total is text

const guess = <T>(text: string): T => JSON.parse(text);     // T only goes out
console.log(guess<{ total: number }>(answer).total + 15);   // believed, and wrong

const load = <T>(text: string, read: (data: unknown) => T): T => read(JSON.parse(text));   // T comes in with read
const readTotal = (data: unknown): number => {
  if (typeof data === "object" && data !== null && "total" in data && typeof data.total === "number") return data.total;
  throw new Error("total: a number was expected");
};
try { console.log(load(answer, readTotal) + 15); }
catch (error) { console.log(error instanceof Error ? error.message : error); }`,
      B('في المشروع 40 نداء مثل `load<Customer>(…)`، ولا فحص واحد. غيّرت الخدمة اسم حقل، وبقي كل شيء أخضر.', 'There were 40 calls like `load<Customer>(…)` in the project, and not one check. The service renamed a field, and all stayed green.'), { run: 'ts' }),
    L(B('شرط على النوع', 'A condition on the type'),
      B('تريد `cheapest(list)`: أرخص شيء في القائمة. للبن، وللطواحين، ولعلب الهدايا. فتكتب `<T>` وتقرأ `item.price`، وتعترض TypeScript: من قال إن `T` له سعر؟ قد تكون قائمة أسماء.\n\nقل الشرط بعد كلمة `extends`:\n\n`function cheapest<T extends { price: number }>(list: readonly T[]): T | null`\n\nومعناها: أي نوع، **بشرط أن يكون فيه `price` رقماً على الأقل**. فتستطيع أن تقرأ `price` في الداخل، ومن ينادي بأسماء يرى رسالة.\n\n**ولماذا لا تكتب `{ price: number }[]` وحدها، بلا `T`؟** تعمل! لكن انظر إلى ما يخرج: ‏`{ price: number } | null`. ضاع الاسم والوزن، مع أنهما في القائمة. ومع `T` يخرج كائنك كله كما دخل.\n\nفالسؤال الذي يقرر: **هل يخرج النوع من الدالة؟** ‏`total(list)` تعيد رقماً، فلا تحتاج إلى `T`. و`cheapest` تعيد واحداً منهم، فتحتاج.\n\n**شرط آخر مفيد:** ‏`<Key extends string>`: أي نص، لكن تذكّر الكلمة بعينها.\n\nولا تضع شرطاً أكبر من حاجتك. ‏`<T extends Coffee>` تعمل مع البن فقط، والدالة لا تقرأ منه إلا السعر.',
        'You want `cheapest(list)`: the cheapest thing in a list. For coffees, for grinders and for gift boxes. So you write `<T>` and read `item.price`, and TypeScript complains: who said that a `T` has a price? It may be a list of names.\n\nSay the condition after the word `extends`:\n\n`function cheapest<T extends { price: number }>(list: readonly T[]): T | null`\n\nIt means: any type, **as long as it has at least a `price` that is a number**. So inside you can read `price`, and whoever calls it with names gets a message.\n\n**And why not only `{ price: number }[]`, without a `T`?** It works! But look at what comes out: `{ price: number } | null`. The name and the weight are lost, although they are in the list. With a `T` your whole object comes out as it went in.\n\nSo this question decides: **does the type come out of the function?** `total(list)` returns a number, and needs no `T`. `cheapest` returns one of them, and needs it.\n\n**Another useful condition:** `<Key extends string>`: any text, but remember the exact word.\n\nAnd do not ask for more than you need. `<T extends Coffee>` works for coffee only, and the function reads nothing but the price.'),
      `type Priced = { price: number };
function plain(list: readonly Priced[]): Priced | null {
  return list.toSorted((a, b) => a.price - b.price)[0] ?? null;
}
function cheapest<T extends Priced>(list: readonly T[]): T | null {
  return list.toSorted((a, b) => a.price - b.price)[0] ?? null;
}

const coffees = [{ name: "Yirgacheffe", price: 110, grams: 1000 }, { name: "House blend", price: 92, grams: 1000 }];
const grinders = [{ model: "Brava", price: 420 }];

console.log(cheapest(coffees)?.name, cheapest(grinders)?.model);     // each keeps its own fields
console.log(plain(coffees)?.name);                                   // the name is in there, and its type forgot it
console.log(cheapest(["Reem", "Fahad"]));                            // names have no price`,
      B('كتبت `<T extends object>` لتسكت الرسالة، ثم `(item as any).price`. الشرط الصحيح سطر واحد، ويقول لمن ينادي ما المطلوب.', 'You wrote `<T extends object>` to make the message go away, and then `(item as any).price`. The right condition is one line, and tells the caller what is needed.'), { run: 'ts', err: 1 }),
    L(B('دالة تأخذ دالة', 'A function that takes a function'),
      B('أنفع الأدوات العامة تأخذ **دالة منك**: كيف أجد المفتاح؟ ماذا أفعل بكل عنصر؟ وهنا نوعان: ما يدخل، وما يخرج منها.\n\n`function indexBy<Item, Key>(items: readonly Item[], keyOf: (item: Item) => Key): Map<Key, Item>`\n\nاقرأها ببطء: قائمة من `Item`. ودالة تأخذ `Item` وتعيد `Key`. والجواب `Map` من `Key` إلى `Item`. وعند النداء لا تكتب نوعاً واحداً:\n\n`indexBy(orders, order => order.id)`\n\n‏`Item` عُرف من القائمة، **فصار نوع `order` في دالتك الصغيرة معروفاً**، والمحرر يعرض حقولها. و`Key` عُرف مما تعيده: نص.\n\nأشكال ستراها كل يوم:\n\n| الأداة | نوعها |\n|---|---|\n| ‏`map` | ‏`<T, R>(work: (item: T) => R): R[]` |\n| ‏`Map.groupBy` | ‏`<K, T>(items: Iterable<T>, keyOf: (item: T, index: number) => K): Map<K, T[]>` |\n| ‏`retry` | ‏`<T>(work: () => Promise<T>, tries: number): Promise<T>` |\n\nفي الأخير لا تعرف `retry` شيئاً عن عملك: تناديه، وتعيد ما أعاده. هذه **دالة تغليف**، ومن دون `T` كان كل ما يمر بها سيفقد نوعه.\n\n**وقيمة بديلة للنوع:** ‏`<T, Key = string>`. إن لم يقل أحد ما `Key`، فهو `string`. تراها في المكتبات، ونادراً ما تحتاج إليها.',
        'The most useful general tools take **a function of yours**: how do I find the key? What do I do with each item? And then there are two types: what goes into it, and what comes out.\n\n`function indexBy<Item, Key>(items: readonly Item[], keyOf: (item: Item) => Key): Map<Key, Item>`\n\nRead it slowly: a list of `Item`. A function that takes an `Item` and returns a `Key`. And the answer is a `Map` from `Key` to `Item`. In the call you do not write a single type:\n\n`indexBy(orders, order => order.id)`\n\n`Item` is known from the list, **so the type of `order` in your small function is known too**, and the editor shows its fields. And `Key` is known from what that returns: text.\n\nHere are shapes that you will see every day:\n\n| The tool | Its type |\n|---|---|\n| `map` | `<T, R>(work: (item: T) => R): R[]` |\n| `Map.groupBy` | `<K, T>(items: Iterable<T>, keyOf: (item: T, index: number) => K): Map<K, T[]>` |\n| `retry` | `<T>(work: () => Promise<T>, tries: number): Promise<T>` |\n\nIn the last one `retry` knows nothing about your work: it calls it, and returns what came back. This is a **wrapper function**, and without a `T` all that passes through it would lose its type.\n\n**And a fallback for a type:** `<T, Key = string>`. If nobody says what `Key` is, it is `string`. You see it in libraries, and seldom need it yourself.'),
      `function indexBy<Item, Key>(items: readonly Item[], keyOf: (item: Item) => Key): Map<Key, Item> {
  const found = new Map<Key, Item>();
  for (const item of items) found.set(keyOf(item), item);
  return found;
}
async function retry<T>(work: () => Promise<T>, tries: number): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try { return await work(); }
    catch (error) { if (attempt >= tries) throw error; }
  }
}

const orders = [{ id: "MK-1", total: 184 }, { id: "MK-2", total: 92 }];
const byId = indexBy(orders, order => order.id);            // Map<string, { id: string; total: number }>
console.log(byId.get("MK-2")?.total);

let calls = 0;
const rate = await retry(async () => { calls++; if (calls < 3) throw new Error("no network"); return 0.2667; }, 5);
console.log(rate.toFixed(2), calls);                        // rate is a number, as the work returns one
console.log(indexBy(orders, order => order.ID).size);       // the small function is checked too`,
      B('كتبت `work: Function` لأنها أسهل. فقبلت أي دالة بأي وسائط، وأعادت `any`، واختفت كل الأنواع بعد أول `retry`.', 'You wrote `work: Function` because it is easier. It took any function with any parameters, returned an `any`, and all types were gone after the first `retry`.'), { run: 'ts', err: 1 }),
    L(B('متى يكون كثيراً؟', 'When is it too much?'),
      B('تعلمت أداة جديدة، فتريدها في كل مكان. هذا ما يحدث للجميع، ونتيجته كود لا يقرؤه أحد.\n\n**سؤال واحد يكفي: كم مرة يظهر `T`؟**\n\n- **مرة واحدة:** لا تحتاج إليه. ‏`function log<T>(value: T): void` هي `(value: unknown): void`.\n- **مرتين أو أكثر:** هو **رابط** بين شيئين: القائمة والجواب، أو الوسيط الأول والثاني. لهذا وُجد.\n\nوسؤال ثانٍ: **كم نوعاً يستعمل هذه الدالة اليوم؟** واحد فقط؟ اكتب `Order`. حين يأتي النوع الثاني تحوّلها في دقيقتين، وTypeScript ترشدك.\n\n**وما الذي يستحق؟** أدوات صغيرة بلا كلام عن متجرك: ترتيب، وتجميع، وإعادة محاولة، وحد للعمل المتوازي. هذه تكتبها مرة، وتنقلها من مشروع إلى مشروع. وهذا بالضبط مشروع هذا الأسبوع.\n\n**وقبل أن تكتب، ابحث:** ‏`Map.groupBy` و`list.at(-1)` و`toSorted` موجودة في JavaScript، بأنواعها.\n\nعلامة أخيرة: إن احتجت إلى `as` داخل دالة عامة، فتوقف. غالباً الشرط ناقص، أو تَعِد بما لا تستطيع الدالة أن تفعله.',
        'You learned a new tool, so you want it everywhere. That happens to everybody, and it ends in code that nobody can read.\n\n**One question is enough: how many times is there a `T`?**\n\n- **Once:** you do not need it. `function log<T>(value: T): void` is the same as `(value: unknown): void`.\n- **Twice or more:** it is **a link** between two things: the list and the answer, or the first parameter and the second. That is what it is for.\n\nAnd a second question: **how many types use this function today?** Only one? Write `Order`. When the second type comes you change it in two minutes, and TypeScript leads you.\n\n**And what is worth it?** Small tools that say nothing about your shop: sorting, grouping, trying again, a limit for work done in parallel. You write them once, and take them from project to project. That is exactly the project of this week.\n\n**And look before you write:** `Map.groupBy`, `list.at(-1)` and `toSorted` are in JavaScript, with their types.\n\nA last sign: if you need an `as` inside a generic function, stop. Mostly the condition is missing something, or you promise what the function cannot do.'),
      `// one T that links nothing
function logT<T>(value: T): void { console.log("log:", value); }
const log = (value: unknown): void => console.log("log:", value);       // the same, and easier to read
logT(5); log(5);

// two T, and they link: what you look for has to be of the type of the list
function position<T>(list: readonly T[], wanted: T): number { return list.indexOf(wanted); }
console.log(position(["Olaya", "Malqa"], "Malqa"));
console.log(position([92, 110], "110"));                 // it would be -1 forever, and now you know why

// a promise that the function cannot keep: where should a T come from?
function make<T>(): T { return {}; }`,
      B('دالة بأربعة أنواع عامة وشرطين، تُستعمل في مكان واحد. من يقرؤها يحتاج إلى ربع ساعة ليعرف أنها تجمع أرقاماً.', 'A function with four type parameters and two conditions, used in one place. Whoever reads it needs a quarter of an hour to find out that it adds up numbers.'), { run: 'ts', err: 1 })
  ],
  practice: [
    P('انسخ المثال الأول إلى VS Code، وضع المؤشر على `last` في سطر `name`.', 'Copy the first example into VS Code, and put the pointer on `last` in the line of `name`.', '‏`last<string>(list: string[]): string | undefined`. امتلأ المكان.', '`last<string>(list: string[]): string | undefined`. The place is filled in.'),
    P('في المثال الثاني غيّر `new Map()` إلى `new Map<string, number>()`.', 'In the second example change `new Map()` to `new Map<string, number>()`.', 'رسالتان الآن: النص `"92"`، و`get` قد تعيد `undefined`.', 'Two messages now: the text `"92"`, and `get` may return `undefined`.'),
    P('في المثال الثالث احذف `extends Priced`.', 'In the third example remove `extends Priced`.', 'الرسالة داخل الدالة: لا يوجد `price` في `T`.', 'The message is inside the function: there is no `price` in a `T`.'),
    P('في المثال الرابع بدّل المفتاح بـ`order => order.total > 100`.', 'In the fourth example use `order => order.total > 100` as the key.', 'نوع `byId` صار `Map<boolean, …>`، و`get("MK-2")` خطأ.', '`byId` is now a `Map<boolean, …>`, and `get("MK-2")` is a mistake.'),
    P('في المثال الخامس اكتب `position<string | number>([92, 110], "110")`.', 'In the fifth example write `position<string | number>([92, 110], "110")`.', 'سكتت الرسالة، لأنك قلت إن الاثنين مقبولان. والجواب `-1`.', 'The message is gone, because you said that both are fine. And the answer is `-1`.'),
    P('ابحث في كودك عن ثلاث دوال صغيرة تعمل مع أي نوع.', 'Look in your code for three small functions that work with any type.', 'كم مرة يظهر `T` في كل واحدة لو كتبتها؟', 'How many times would a `T` be in each of them?')
  ],
  drills: [
    X(B('اكتب `firstOr(list, other)`: أول عنصر في القائمة، أو `other` إن كانت فارغة. تعمل مع أي نوع، والبديل من نوع القائمة نفسه، والقائمة للقراءة فقط.', 'Write `firstOr(list, other)`: the first item of the list, or `other` if it is empty. It works with any type, the fallback has the type of the list, and the list is only read.'),
      `function firstOr(list: any[], other: any): any {
  return list[0] || other;
}`,
      `expect([firstOr([92, 110], 0), firstOr([], 5), firstOr(["Reem"], "-")], [92, 5, "Reem"]);
expect([firstOr([0, 1], 7), firstOr(["", "x"], "-")], [0, "", ], "a first item of 0 or of empty text is an item");
const price = firstOr([92, 110], 0);
const t1: __Same<typeof price, number> = true; //: a list of numbers gives a number
const frozen: readonly string[] = ["Olaya"];
const t2: __Same<ReturnType<typeof firstOr<string>>, string> = true; //: a list of texts gives a text
expect(firstOr(frozen, "-"), "Olaya");
// @ts-expect-error a list of numbers with a text as the fallback
() => firstOr([92], "nothing").toFixed(2);
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('‏`function firstOr<T>(list: readonly T[], other: T): T`', '`function firstOr<T>(list: readonly T[], other: T): T`'), B('‏`list.length > 0` أو `??`، لا `||`.', '`list.length > 0` or `??`, and not `||`.')],
      `function firstOr<T>(list: readonly T[], other: T): T {
  return list[0] ?? other;
}`),
    X(B('اكتب `indexBy(items, keyOf)`: تعيد `Map` من المفتاح إلى العنصر. إن تكرر المفتاح يبقى **الأول**. ولا يكتب من ينادي أي نوع.', 'Write `indexBy(items, keyOf)`: it returns a `Map` from the key to the item. If a key comes twice, the **first** one stays. Whoever calls it writes no type.'),
      `function indexBy(items: unknown[], keyOf: (item: unknown) => unknown) {
  return new Map();
}`,
      `const orders = [{ id: "MK-1", total: 184 }, { id: "MK-2", total: 92 }, { id: "MK-1", total: 5 }];
const byId = indexBy(orders, order => order.id);
expect([...byId], [["MK-1", { id: "MK-1", total: 184 }], ["MK-2", { id: "MK-2", total: 92 }]]);
const t1: __Same<typeof byId, Map<string, { id: string; total: number }>> = true; //: the type of the answer is Map<string, your item>
const byLength = indexBy(["a", "bb", "c"] as const, word => word.length);
expect([...byLength.keys()], [1, 2]);
expect(indexBy([undefined, 1], item => String(item)).has("undefined"), true, "an item that is undefined counts too");
// @ts-expect-error the key of this map is text
() => byId.get(1);
// @ts-expect-error there is no such field
() => indexBy(orders, order => order.ID);`,
      [B('نوعان: ‏`<Item, Key>`، و`keyOf: (item: Item) => Key`.', 'Two types: `<Item, Key>`, and `keyOf: (item: Item) => Key`.'), B('‏`if (!found.has(key)) found.set(key, item);`', '`if (!found.has(key)) found.set(key, item);`')],
      `function indexBy<Item, Key>(items: readonly Item[], keyOf: (item: Item) => Key): Map<Key, Item> {
  const found = new Map<Key, Item>();
  for (const item of items) {
    const key = keyOf(item);
    if (!found.has(key)) found.set(key, item);
  }
  return found;
}`),
    X(B('اكتب `newest(list)` لأي شيء فيه `at` نص تاريخ مثل `"2027-01-02"`: تعيد الأحدث كما هو بكل حقوله، أو `null` لقائمة فارغة. إن تساوى اثنان فالأول. ولا تغيّر القائمة.', 'Write `newest(list)` for anything that has an `at`, a date as text such as `"2027-01-02"`: it returns the newest one with all its fields, or `null` for an empty list. If two are equal, it is the first. And it does not change the list.'),
      `type Dated = { at: string };

function newest(list: Dated[]): Dated | null {
  return list.sort((a, b) => b.at.localeCompare(a.at))[0] ?? null;
}`,
      `const visits: readonly { at: string; city: string }[] = Object.freeze([{ at: "2026-12-30", city: "Jeddah" }, { at: "2027-01-02", city: "Riyadh" }, { at: "2027-01-02", city: "Abha" }]);
const found = newest(visits);
expect(found, { at: "2027-01-02", city: "Riyadh" });
const t1: __Same<typeof found, { at: string; city: string } | null> = true; //: the city is still in the type of the answer
expect(newest([]), null);
expect(newest([{ at: "2027-01-01", total: 5 }])?.total, 5);
// @ts-expect-error a list of texts has no at
() => newest(["2027-01-02"]);
// @ts-expect-error at is a number here
() => newest([{ at: 5 }]);
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('‏`<T extends { at: string }>(list: readonly T[]): T | null`', '`<T extends { at: string }>(list: readonly T[]): T | null`'), B('‏`toSorted` تعطي نسخة. أو حلقة تحفظ أفضل ما رأت.', '`toSorted` gives a copy. Or use a loop that keeps the best one so far.')],
      `type Dated = { at: string };

function newest<T extends Dated>(list: readonly T[]): T | null {
  let best: T | null = null;
  for (const item of list) if (best === null || item.at > best.at) best = item;
  return best;
}`),
    X(B('أعطِ `retry` نوعاً يحفظ ما يعيده العمل. ‏`work` تأخذ رقم المحاولة (من 1)، و`tries` عدد المحاولات. ينجح؟ أعد الجواب. فشلت كلها؟ ارمِ **آخر** خطأ.', 'Give `retry` a type that keeps what the work returns. `work` takes the number of the try (from 1), and `tries` is how many there are. It works? Return the answer. All of them failed? Throw the **last** error.'),
      `async function retry(work: Function, tries: number) {
  return await work(1);
}`,
      `const seen: number[] = [];
const rate = await retry(async attempt => { seen.push(attempt); if (attempt < 3) throw new Error("try " + attempt); return 0.5; }, 4);
expect([rate, seen], [0.5, [1, 2, 3]]);
const t1: __Same<typeof rate, number> = true; //: the work returns a number, and so does retry
let said = "", count = 0;
try { await retry(async attempt => { count++; throw new Error("try " + attempt); }, 2); } catch (error) { said = error instanceof Error ? error.message : ""; }
expect([said, count], ["try 2", 2], "all tries failed");
const names = await retry(async () => ["Reem"], 1);
expect(names[0]?.length, 4);
// @ts-expect-error the work has to return a promise
() => retry(() => 5, 2);
// @ts-expect-error the number of the try is no text
() => retry(async attempt => attempt.toUpperCase(), 2);
assert(!/\\bany\\b|\\bas\\b|\\bFunction\\b/.test(yourCode), "without any, as and Function");`,
      [B('‏`<T>(work: (attempt: number) => Promise<T>, tries: number): Promise<T>`', '`<T>(work: (attempt: number) => Promise<T>, tries: number): Promise<T>`'), B('حلقة بلا نهاية مكتوبة: ‏`for (let attempt = 1; ; attempt++)`. فتعرف TypeScript أنها لا تنتهي بلا جواب أو خطأ.', 'A loop without an end in its head: `for (let attempt = 1; ; attempt++)`. Then TypeScript knows that it does not end without an answer or an error.'), B('‏`catch (error) { if (attempt >= tries) throw error; }`', '`catch (error) { if (attempt >= tries) throw error; }`')],
      `async function retry<T>(work: (attempt: number) => Promise<T>, tries: number): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try { return await work(attempt); }
    catch (error) { if (attempt >= tries) throw error; }
  }
}`),
    X(B('اكتب `mapLimit(items, limit, work)` بأنواعها: تعمل `work(item, index)` على كل عنصر، ولا يعمل أكثر من `limit` في اللحظة، وتعيد الأجوبة بترتيب العناصر. كتبت مثلها في الأسبوع 13 بلا أنواع.', 'Write `mapLimit(items, limit, work)` with its types: it does `work(item, index)` for each item, with no more than `limit` at one moment, and returns the answers in the order of the items. You wrote one like it in week 13, without types.'),
      `async function mapLimit(items: unknown[], limit: number, work: (item: unknown, index: number) => Promise<unknown>): Promise<unknown[]> {
  return Promise.all(items.map(work));
}`,
      `let now = 0, most = 0;
const slow = async (ms: number, index: number): Promise<string> => {
  most = Math.max(most, ++now); await new Promise<void>(done => setTimeout(done, ms)); now--; return \`\${index}:\${ms}\`;
};
const labels = await mapLimit([30, 5, 10, 5, 1], 2, slow);
expect(labels, ["0:30", "1:5", "2:10", "3:5", "4:1"], "the answers, in order");
expect(most, 2, "at most at one moment");
const t1: __Same<typeof labels, string[]> = true; //: the work returns texts, so the answer is string[]
expect(await mapLimit([], 3, slow), []);
expect(await mapLimit([1, 2], 10, async n => n * 2), [2, 4], "a limit above the number of items");
let said = "";
try { await mapLimit([1, 2, 3], 2, async n => { if (n === 2) throw new Error("no 2"); return n; }); } catch (error) { said = error instanceof Error ? error.message : ""; }
expect(said, "no 2", "a failure comes out");
// @ts-expect-error the items are numbers, and the work wants a text
() => mapLimit([1, 2], 2, async (word: string) => word);
assert(!/\\bany\\b|\\bas\\b/.test(yourCode), "without any and as");`,
      [B('نوعان: ‏`<Item, Result>`، و`work: (item: Item, index: number) => Promise<Result>`.', 'Two types: `<Item, Result>`, and `work: (item: Item, index: number) => Promise<Result>`.'), B('عدة عمال يأخذون من `items.entries()` نفسها: ‏`for (const [index, item] of todo)`. كل واحد يأخذ التالي.', 'Several workers take from the same `items.entries()`: `for (const [index, item] of todo)`. Each takes the next one.'), B('‏`const answers: Result[] = [];` ثم `answers[index] = await work(item, index);`', '`const answers: Result[] = [];` and then `answers[index] = await work(item, index);`')],
      `async function mapLimit<Item, Result>(items: readonly Item[], limit: number, work: (item: Item, index: number) => Promise<Result>): Promise<Result[]> {
  const answers: Result[] = [], todo = items.entries();
  const worker = async (): Promise<void> => {
    for (const [index, item] of todo) answers[index] = await work(item, index);
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return answers;
}`)
  ],
  code: [
    C(B('قالب: ذاكرة مؤقتة لأي نوع', 'A template: a cache for any type'), `function cache<Key, Value>(ms: number, load: (key: Key) => Promise<Value>, now: () => number = Date.now) {
  const kept = new Map<Key, { value: Promise<Value>; until: number }>();
  return (key: Key): Promise<Value> => {
    const old = kept.get(key);
    if (old && old.until > now()) return old.value;
    const value = load(key);
    kept.set(key, { value, until: now() + ms });
    value.catch(() => kept.delete(key));                  // a failure is not kept
    return value;
  };
}

let asked = 0, clock = 0;
const rateOf = cache(60_000, async (currency: string) => { asked++; return currency === "USD" ? 0.2667 : 0.24; }, () => clock);
await rateOf("USD"); await rateOf("USD"); await rateOf("EUR");
console.log(asked);                                       // 2: the second USD came from the cache
clock = 61_000;
console.log((await rateOf("USD")).toFixed(2), asked);`, { run: 'ts' })
  ],
  words: [
    W('generics', 'أنواع فيها مكان فارغ يملؤه من يستعملها.', 'Types with an empty place that is filled in by whoever uses them.', 'Map<string, number>'),
    W('type parameter', 'اسم المكان الفارغ في التعريف، مثل `T`.', 'The name of the empty place in a definition, such as `T`.', 'function last<T>(list: T[]): T | undefined'),
    W('type argument', 'النوع الذي يملأ المكان عند الاستعمال.', 'The type that fills in the place when it is used.', 'new Map<string, number>()'),
    W('generic constraint', 'شرط على النوع: ما يجب أن يكون فيه على الأقل.', 'A condition on the type: what it has to have at least.', '<T extends { price: number }>'),
    W('wrapper function', 'دالة تنادي دالة أخرى، وتضيف شيئاً حولها.', 'A function that calls another one, and adds something around it.', 'retry(() => fetchRate(), 3)'),
    W('default type parameter', 'نوع يُستعمل في المكان الفارغ إن لم يملأه أحد.', 'The type that is used for the empty place if nobody fills it in.', 'type Box<T = string> = { value: T };')
  ],
  read: [
    R('TypeScript: Generics', 'https://www.typescriptlang.org/docs/handbook/2/generics.html', 'من دالة تعيد ما أخذت إلى الشروط. اترك جزء الأصناف (classes) الآن.', 'From a function that returns what it took up to conditions. Leave the part about classes for now.'),
    R('TypeScript: Guidelines for Writing Good Generic Functions', 'https://www.typescriptlang.org/docs/handbook/2/functions.html#guidelines-for-writing-good-generic-functions', 'ثلاث نصائح قصيرة عما يكون كثيراً. فيها قاعدة «مرتين أو أكثر».', 'Three short pieces of advice about what is too much. The rule “twice or more” is in there.')
  ],
  challenge: B('خذ من أسابيعك السابقة ثلاث أدوات بلا أنواع: واحدة للقوائم، وواحدة للوقت، وواحدة لإعادة المحاولة.\n\n1. لكل واحدة اكتب السطر الأول وحده، بأنواعه. ماذا يدخل، وماذا يخرج، وما الرابط بينهما؟\n2. اكتب لكل واحدة نداءين بنوعين مختلفين، وسطراً واحداً يجب أن يُرفض، وفوقه `// @ts-expect-error`.\n3. أي واحدة لم تحتج إلى `T` أصلاً؟',
        'Take three tools without types from your earlier weeks: one for lists, one for time, and one for trying again.\n\n1. For each of them write only the first line, with its types. What goes in, what comes out, and what links the two?\n2. For each of them write two calls with two different types, and one line that must be refused, with a `// @ts-expect-error` above it.\n3. Which of them did not need a `T` at all?'),
  quiz: [
    Q(B('ما نوع `first`؟\n\n```ts\n\nfunction head<T>(list: T[]): T | undefined { return list[0]; }\nconst first = head(["Olaya", "Malqa"]);\n\n```', 'What is the type of `first`?\n\n```ts\n\nfunction head<T>(list: T[]): T | undefined { return list[0]; }\nconst first = head(["Olaya", "Malqa"]);\n\n```'), [
      '`string | undefined`',
      '`T | undefined`',
      '`string[] | undefined`',
      '`unknown`'
    ], B('امتلأ المكان من القائمة: ‏`T` هو `string`. ولم تكتب أنت شيئاً.', 'The place was filled in from the list: `T` is `string`. And you wrote nothing.')),
    Q(B('ما المشكلة في هذه الدالة؟\n\n```ts\n\nconst load = async <T>(url: string): Promise<T> => (await fetch(url)).json();\n\n```', 'What is wrong with this function?\n\n```ts\n\nconst load = async <T>(url: string): Promise<T> => (await fetch(url)).json();\n\n```'), [
      B('‏`T` يخرج ولم يدخل من أي مكان', 'a `T` goes out, and never came in'),
      B('‏`fetch` لا تعمل داخل دالة عامة', '`fetch` cannot be used in a generic'),
      B('‏`T` يحتاج إلى شرط `extends`', 'the `T` needs a condition, `extends`'),
      B('‏`async` لا تقبل الأنواع العامة', 'an `async` function takes no generics')
    ], B('من ينادي يخمّن النوع، ولا أحد يفحص. هي `as T` بشكل آخر. أعطها دالة تقرأ وتفحص.', 'Whoever calls it guesses the type, and nobody checks. It is an `as T` in another form. Give it a function that reads and checks.')),
    Q(B('‏`cheapest(list)` تعيد أحد عناصر القائمة. لماذا `<T extends { price: number }>` وليس `{ price: number }[]` فقط؟', '`cheapest(list)` returns one of the items. Why `<T extends { price: number }>`, and not only `{ price: number }[]`?'), [
      B('ليخرج العنصر بكل حقوله', 'so that the item keeps all its fields'),
      B('لتعمل الدالة مع قائمة فارغة', 'so that it works for an empty list'),
      B('ليُفحص السعر وقت التشغيل', 'so that the price is checked at run time'),
      B('لتصير الدالة أسرع قليلاً', 'so that the function is a little faster')
    ], B('بلا `T` يعرف من ينادي أن للجواب سعراً، وينسى اسمه ووزنه.', 'Without the `T` the caller knows that the answer has a price, and its name and weight are forgotten.')),
    Q(B('أي دالة لا تحتاج إلى `T`؟', 'Which function needs no `T`?'), [
      '`count<T>(list: T[]): number`',
      '`last<T>(list: T[]): T | undefined`',
      '`same<T>(a: T, b: T): boolean`',
      '`copy<T>(list: T[]): T[]`'
    ], B('‏`T` فيها مرة واحدة، فلا يربط شيئاً. ‏`unknown[]` تكفي.', 'It has a `T` only once, so it links nothing. `unknown[]` is enough.')),
    Q(B('‏`const sums = new Map();` ثم `sums.set("Olaya", "92")`، ولا رسالة. لماذا؟', '`const sums = new Map();`, and then `sums.set("Olaya", "92")`, without a message. Why?'), [
      B('لا شيء يملأ النوعين، فصارا `any`', 'nothing fills in its types: they are `any`'),
      B('‏`Map` تقبل النصوص فقط دائماً', 'a `Map` takes only texts anyway'),
      B('‏`set` لا تُفحص في TypeScript', 'TypeScript does not check `set`'),
      B('النص `"92"` يُقرأ كرقم', 'the text `"92"` is read as a number')
    ], B('قل ما سيكون فيها: ‏`new Map<string, number>()`. فيُرفض النص.', 'Say what will be in it: `new Map<string, number>()`. Then the text is refused.')),
    T(B('ماذا يطبع هذا الكود؟ (سطر واحد)\n\n```ts\n\nfunction pairs<A, B>(left: readonly A[], right: readonly B[]): [A, B][] {\n  return left.slice(0, right.length).map((a, i) => [a, right[i]]);\n}\nconsole.log(pairs(["Reem", "Fahad", "Maha"], [184, 92]).flat().join(" "));\n\n```', 'What does this code print? (one line)\n\n```ts\n\nfunction pairs<A, B>(left: readonly A[], right: readonly B[]): [A, B][] {\n  return left.slice(0, right.length).map((a, i) => [a, right[i]]);\n}\nconsole.log(pairs(["Reem", "Fahad", "Maha"], [184, 92]).flat().join(" "));\n\n```'), ['Reem 184 Fahad 92'], B('القائمة الأولى تُقطع بطول الثانية، فلا زوج لـMaha.', 'The first list is cut to the length of the second, so there is no pair for Maha.'), {}),
    T(B('أي كلمة تأتي بعد `T` لتقول ما يجب أن يكون فيه؟', 'Which word comes after the `T` to say what it must have?'), ['extends'], B('‏`<T extends { price: number }>`: أي نوع، بشرط أن يكون فيه سعر.', '`<T extends { price: number }>`: any type, as long as it has a price.'), {}),
    T(B('اكتب ما يُنشئ `Set` فارغة ستكون فيها نصوص. (من `new` إلى آخرها)', 'Write what makes an empty `Set` that will hold texts. (from `new` to its end)'), ['new Set<string>()', 'new Set<string>([])', 'new Set<string>'], B('فارغة، فلا شيء تنظر إليه TypeScript. بلا `<string>` تكون `Set<unknown>`.', 'It is empty, so TypeScript has nothing to look at. Without the `<string>` it is a `Set<unknown>`.'), {}),
    O(B('رتّب كيف تعرف TypeScript الأنواع في `indexBy(orders, order => order.id)`.', 'Put how TypeScript finds the types in `indexBy(orders, order => order.id)` in order.'), [
      B('تنظر إلى القائمة، فتعرف `Item`', 'it looks at the list, and knows `Item`'),
      B('فتعرف نوع `order` في الدالة الصغيرة', 'so it knows the type of `order` in the small function'),
      B('تنظر إلى ما تعيده، فتعرف `Key`', 'it looks at what that returns, and knows `Key`'),
      B('فتعرف نوع الـ`Map` كله', 'so it knows the type of the whole `Map`')
    ], B('لذلك تأتي القائمة أولاً والدالة بعدها. ولا تكتب أنت نوعاً واحداً.', 'That is why the list comes first and the function after it. And you do not write a single type.'))
  ]
};
