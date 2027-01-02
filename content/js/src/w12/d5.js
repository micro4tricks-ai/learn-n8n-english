// JavaScript week 12, day 5 — the page remembers: storage that can be blocked, full, damaged or old; what to keep and for how long, and two tabs; when a database in the browser (IndexedDB) and how it grows version by version; and the three ready windows of HTML: dialog, popover, details.
// Checked 2027-01-02 in Edge. The frame of this site has no storage on purpose, so the examples show a blocked one and use a stand-in; the real storage and the IndexedDB code were run on a page of their own.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الصفحة تتذكر، وتسأل', 'The page remembers, and asks'),
  goal: B('تحفظ السلة والمسودة دون أن تسقط الصفحة حين يُمنع المخزن أو يمتلئ أو يقدم، وتعرف ما لا يُحفظ، ومتى تحتاج إلى قاعدة بيانات، وتفتح نافذة وفقاعة وطيّة من HTML نفسه.',
        'You keep the basket and a draft without the page falling over when the store is blocked, full or old, know what is never kept and when you need a database, and open a window, a bubble and a fold that HTML has ready.'),
  learn: [
    L(B('الصفحة تتذكر', 'The page remembers'),
      B('العميل ملأ السلة، ثم أغلق الصفحة بالخطأ. المتغيرات كلها ذهبت. للمتصفح مخزن صغير يبقى بعد الإغلاق:\n\n```js\nlocalStorage.setItem("basket", JSON.stringify(basket));   // keep\nconst text = localStorage.getItem("basket");               // read: a text, or null\nlocalStorage.removeItem("basket");                         // forget\n```\n\n**نص فقط.** كل قيمة تُحوَّل إلى نص. الرقم `2` يعود `"2"`، والكائن بلا `JSON.stringify` يعود `"[object Object]"`، وقد ضاع. لذلك `stringify` عند الحفظ و`parse` عند القراءة، دائماً.\n\n**‏`null` حين لا يوجد شيء.** أول زيارة ليس فيها سلة:\n\n```js\nconst basket = JSON.parse(localStorage.getItem("basket")) ?? [];\n```\n\n‏`JSON.parse(null)` تعطي `null`، فتأخذ `??` القائمة الفارغة.\n\n**لمن هذا المخزن؟** لعنوان الموقع كله: البروتوكول والاسم والمنفذ. صفحات الموقع تتشاركه، ولا يراه موقع آخر. وهو **في هذا المتصفح وعلى هذا الجهاز**: سلة الهاتف لا تظهر على الحاسوب.\n\n**احفظ في `change`، لا في كل زر.** عندك من الأمس مكان واحد تتغير فيه البيانات. سطر واحد هناك يكفي:\n\n```js\nfunction change(next) { basket = next; save(basket); render(); }\n```\n\n**واحفظ الأصل لا النتيجة:** السلة، لا المجموع. الأسعار تتغير غداً، والمجموع المحفوظ يبقى قديماً.\n\nفي إطار هذا الموقع المخزن **ممنوع عن قصد**، حتى لا يصل كود تجرّبه إلى تقدّمك. فترى في المثال ما يراه زائر منع التخزين في متصفحه.',
        'A customer filled the basket, and then closed the page by mistake. All variables are gone. The browser has a small store that stays after closing:\n\n```js\nlocalStorage.setItem("basket", JSON.stringify(basket));   // keep\nconst text = localStorage.getItem("basket");               // read: a text, or null\nlocalStorage.removeItem("basket");                         // forget\n```\n\n**Only text.** Each value is turned into a text. The number `2` comes back as `"2"`, and an object without `JSON.stringify` comes back as `"[object Object]"`, and is lost. So `stringify` when you keep, and `parse` when you read, always.\n\n**`null` when there is nothing.** At the first visit there is no basket:\n\n```js\nconst basket = JSON.parse(localStorage.getItem("basket")) ?? [];\n```\n\n`JSON.parse(null)` gives `null`, and so the `??` takes the empty list.\n\n**Whose store is it?** That of the whole address of the site: protocol, name and port. The pages of a site share it, and no other site sees it. And it is **in this browser, on this device**: the basket of the phone does not show on the computer.\n\n**Keep it in `change`, and not in each button.** Since this week you have one place where the data change. One line there is enough:\n\n```js\nfunction change(next) { basket = next; save(basket); render(); }\n```\n\n**And keep the source, not the result:** the basket, and not the sum. Prices change tomorrow, and a sum that was kept stays old.\n\nIn the frame of this site the store is **blocked on purpose**, so that code you try cannot reach your progress. So in the example you see what a visitor sees who has blocked storage in the browser.'),
      `<p>Look at the console.</p>

<script>
  try {
    localStorage.setItem("basket", "[]");
    console.log("this page has a store");
  } catch (e) {
    console.log("no store here:", e.name);
  }

  // a stand-in that works like the real one: everything becomes a text
  const box = new Map();
  const store = { setItem: (k, v) => void box.set(k, String(v)), getItem: k => box.get(k) ?? null };

  store.setItem("bags", 2);
  console.log("the number 2 comes back as", JSON.stringify(store.getItem("bags")), "| + 1 =", store.getItem("bags") + 1);

  const basket = [{ id: "house", bags: 2 }];
  store.setItem("wrong", basket[0]);
  store.setItem("right", JSON.stringify(basket));
  console.log("without JSON:", store.getItem("wrong"));
  console.log("with JSON:   ", JSON.parse(store.getItem("right"))[0].bags + 1);
  console.log("first visit: ", store.getItem("nothing"), "->", JSON.parse(store.getItem("nothing")) ?? []);
</script>`,
      B('حفظت المجموع مع السلة لتوفّر سطراً. ارتفع السعر، وفتح العميل صفحته القديمة: السطور بالسعر الجديد، والمجموع بالقديم. احفظ ما لا يُحسب فقط.', 'You kept the sum with the basket to save a line. The price went up, and a customer opened the old page: the lines with the new price, the sum with the old one. Keep only what cannot be worked out.'), { run: 'html' }),
    L(B('أربعة أيام سيئة للمخزن', 'Four bad days of the store'),
      B('السطران أعلاه يعملان على جهازك. وعند الناس يحدث هذا:\n\n| ماذا حدث؟ | ماذا ترى؟ |\n|---|---|\n| **ممنوع:** إعداد خصوصية، أو صفحة داخل إطار | خطأ `SecurityError` من كلمة `localStorage` نفسها |\n| **ممتلئ:** الحد نحو 5 ميجابايت للموقع | `QuotaExceededError` عند `setItem` |\n| **تالف:** نص ناقص أو من برنامج آخر | `SyntaxError` من `JSON.parse` |\n| **قديم:** حفظته نسخة الشهر الماضي بشكل آخر | لا خطأ. `undefined` في مكان بعيد |\n\nالثلاثة الأولى توقف الصفحة **في أول سطر**، فلا يرى الزائر إلا صفحة فارغة. وكل مرة يفتحها: التالف يبقى تالفاً.\n\n**القاعدة: المخزن راحة، والصفحة تعمل بدونه.** ضع الحالات الأربع في مكان واحد:\n\n```js\nfunction load() {\n  try {\n    const saved = JSON.parse(localStorage.getItem(KEY));\n    return saved?.version === VERSION ? saved.basket : [];\n  } catch { return []; }\n}\nfunction save(basket) {\n  try { localStorage.setItem(KEY, JSON.stringify({ version: VERSION, basket })); return true; }\n  catch { return false; }\n}\n```\n\n- **رقم النسخة** يُحفظ مع البيانات. تغيّر شكلها؟ زد الرقم. القديم يُحوَّل كما تعلمت في الأسبوع الخامس، أو يُترك.\n- **‏`save` تقول هل نجحت.** سلة لم تُحفظ أمر صغير، ومسودة رسالة طويلة ليست كذلك: قل للزائر.\n- ‏`catch` بلا كلام مقبولة **هنا** لأن لها جواباً صحيحاً: سلة فارغة.\n\n**والذي قرأته لا تثق به.** الزائر يستطيع تعديل المخزن بيده. افحص كما تفحص أي شيء جاء من الخارج: هل المنتج ما زال يُباع؟',
        'The lines above work on your computer. And with people this happens:\n\n| What happened? | What do you see? |\n|---|---|\n| **blocked:** a privacy setting, or a page in a frame | a `SecurityError`, from the word `localStorage` itself |\n| **full:** the limit is about 5 megabytes for a site | a `QuotaExceededError` at `setItem` |\n| **damaged:** half a text, or one of another program | a `SyntaxError` from `JSON.parse` |\n| **old:** last month\'s version kept it in another shape | no error. An `undefined`, far away |\n\nThe first three stop the page **at its first line**, and the visitor sees only an empty page. And at each opening again: what is damaged stays damaged.\n\n**The rule: the store is a comfort, and the page works without it.** Put the four cases into one place:\n\n```js\nfunction load() {\n  try {\n    const saved = JSON.parse(localStorage.getItem(KEY));\n    return saved?.version === VERSION ? saved.basket : [];\n  } catch { return []; }\n}\nfunction save(basket) {\n  try { localStorage.setItem(KEY, JSON.stringify({ version: VERSION, basket })); return true; }\n  catch { return false; }\n}\n```\n\n- **A version number** is kept with the data. Does their shape change? Make it larger. Old data are turned into the new shape, as you learned in week five, or left alone.\n- **`save` says whether it worked.** A basket that was not kept is a small thing, and the draft of a long message is not: tell the visitor.\n- A `catch` without words is fine **here**, as it has a right answer: an empty basket.\n\n**And do not trust what you have read.** A visitor can change the store by hand. Check it like all that comes from outside: is this product still on sale?'),
      `const KEY = "basket", VERSION = 2;

function load(getStore) {
  try {
    const saved = JSON.parse(getStore().getItem(KEY));
    return saved?.version === VERSION ? saved.basket : [];
  } catch (e) { console.log("   (caught:", e.name + ")"); return []; }
}
function save(getStore, basket) {
  try { getStore().setItem(KEY, JSON.stringify({ version: VERSION, basket })); return true; }
  catch (e) { console.log("   (caught:", e.name + ")"); return false; }
}

const fail = name => { const e = new Error(name); e.name = name; throw e; };
const holds = text => () => ({ getItem: () => text, setItem: () => {} });

const days = {
  "a good day": holds('{"version":2,"basket":[{"id":"house","bags":2}]}'),
  "first visit": holds(null),
  "blocked": () => fail("SecurityError"),
  "damaged": holds('{"version":2,"bask'),
  "old shape": holds('[{"id":"house","qty":2}]'),
  "full": () => ({ getItem: () => null, setItem: () => fail("QuotaExceededError") })
};
for (const [day, getStore] of Object.entries(days))
  console.log(day.padEnd(12), "| load:", JSON.stringify(load(getStore)), "| save:", save(getStore, []));`,
      B('كتبت `if (window.localStorage)` لتفحص هل هو موجود. في المتصفح الذي يمنعه، **هذا السطر نفسه** يرمي الخطأ. لا يُفحص المخزن إلا بـ`try`.', 'You wrote `if (window.localStorage)` to see whether it is there. In a browser that blocks it, **that very line** throws the error. A store can only be checked with a `try`.'), { run: 'js' }),
    L(B('ماذا أحفظ، وإلى متى؟', 'What do I keep, and for how long?'),
      B('| أين | كم يبقى | لماذا |\n|---|---|---|\n| متغير | حتى تُغلق الصفحة | القائمة المفتوحة، الخانات التي زارها |\n| `sessionStorage` | حتى يُغلق **هذا التبويب** | خطوة في طلب من ثلاث صفحات |\n| `localStorage` | حتى يُحذف | السلة، اللغة، الوضع الليلي |\n| الخادم | كما تقرر أنت | كل ما يجب ألا يضيع |\n\nو«حتى يُحذف» ليست وعداً: الزائر يمسح، والنافذة الخاصة تُنسى، وSafari يحذف بعد سبعة أيام بلا زيارة. **ما يؤلمك ضياعه مكانه الخادم.**\n\n**وما لا تحفظه أبداً:** كلمة سر، ومفتاح API، ورقم بطاقة. كل سكربت في صفحتك يقرأ المخزن، ومنها سكربت غريب دخل من باب الأمس. وعلى **جهاز لوحي مشترك** في المتجر: لا اسم عميل ولا هاتف. اكتب وقتاً مع ما تحفظ، واحذف ما مرّ وقته:\n\n```js\n{ version: 2, savedAt: Date.now(), draft }\n```\n\n**المسودة:** احفظ أثناء الكتابة، مع debounce نصف ثانية. ومن يغلق قبل نصف الثانية؟\n\n```js\ndocument.addEventListener("visibilitychange", () => {\n  if (document.visibilityState === "hidden") saveDraft();\n});\n```\n\nهذا آخر حدث تثق به على الهاتف: تبديل التطبيق لا يعطي غيره. وامسح المسودة **بعد** أن يصل الطلب، لا قبل.\n\n**تبويبان مفتوحان.** أضاف في الأول، والثاني ما زال يعرض السلة القديمة. وأول ضغطة فيه تحفظ القديمة **فوق** الجديدة. المتصفح يخبر التبويبات **الأخرى**، لا الذي حفظ:\n\n```js\nwindow.addEventListener("storage", event => {\n  if (event.key === KEY) { basket = load(); render(); }\n});\n```',
        '| Where | How long it stays | What for |\n|---|---|---|\n| a variable | until the page is closed | the open menu, the fields that were visited |\n| `sessionStorage` | until **this tab** is closed | one step of an order with three pages |\n| `localStorage` | until it is deleted | the basket, the language, the dark mode |\n| the server | as you decide | all that must not get lost |\n\nAnd “until it is deleted” is no promise: visitors clean up, a private window is forgotten, and Safari deletes after seven days without a visit. **What would hurt you to lose belongs on the server.**\n\n**And what you never keep:** a password, an API key, the number of a card. Each script in your page can read the store, and that includes a strange one that came in by the door of this week. And on a **shared tablet** in the shop: no name and no phone of a customer. Write a time with what you keep, and delete what is past it:\n\n```js\n{ version: 2, savedAt: Date.now(), draft }\n```\n\n**A draft:** save while they type, with a debounce of half a second. And those who close before that?\n\n```js\ndocument.addEventListener("visibilitychange", () => {\n  if (document.visibilityState === "hidden") saveDraft();\n});\n```\n\nThis is the last event you can rely on, on a phone: changing to another app gives no other one. And delete the draft **after** the order has arrived, and not before.\n\n**Two open tabs.** They added in the first, and the second still shows the old basket. And the first press there keeps the old one **over** the new one. The browser tells the **other** tabs, and not the one that saved:\n\n```js\nwindow.addEventListener("storage", event => {\n  if (event.key === KEY) { basket = load(); render(); }\n});\n```'),
      `<p>Bags: <b id="count">0</b></p>

<script>
  const DAY = 24 * 60 * 60 * 1000, now = Date.UTC(2027, 0, 2);
  const fresh = (saved, days) => saved !== null && now - saved.savedAt <= days * DAY;

  console.log("a draft of yesterday:", fresh({ savedAt: now - DAY, draft: "…" }, 7) ? "bring it back" : "delete it");
  console.log("a draft of 10 days:  ", fresh({ savedAt: now - 10 * DAY, draft: "…" }, 7) ? "bring it back" : "delete it");

  // this tab shows 1 bag
  let basket = [{ id: "house", bags: 1 }];
  const render = () => document.querySelector("#count").textContent = basket.reduce((n, l) => n + l.bags, 0);
  render();
  console.log("this tab shows:", document.querySelector("#count").textContent);

  window.addEventListener("storage", event => {
    if (event.key !== "basket") return console.log("not mine:", event.key);
    basket = JSON.parse(event.newValue) ?? [];
    render();
    console.log("another tab saved, now it shows:", document.querySelector("#count").textContent);
  });

  // what the browser sends here when ANOTHER tab saves
  const other = (key, value) => window.dispatchEvent(new StorageEvent("storage", { key, newValue: value }));
  other("theme", "dark");
  other("basket", JSON.stringify([{ id: "house", bags: 1 }, { id: "decaf", bags: 3 }]));
  other("basket", null);                         // the other tab sent the order and emptied it
</script>`,
      B('حُفظت مسودة الطلب باسم العميل وعنوانه على الجهاز اللوحي في المتجر. العميل التالي فتح الصفحة فوجد بيانات من قبله مكتوبة أمامه.', 'The draft of an order was kept, with name and address, on the tablet in the shop. The next customer opened the page and found the data of the one before, written there.'), { run: 'html' }),
    L(B('قاعدة بيانات داخل المتصفح', 'A database in the browser'),
      B('‏`localStorage` دفتر صغير: كل حفظ يكتب النص **كاملاً** من جديد، والصفحة واقفة حتى ينتهي. لسلة من خمسة أسطر لا تشعر به. ولألفي طلب يحتاجها سامي في مستودع بلا إنترنت؟\n\nهنا **IndexedDB**، قاعدة بيانات في كل متصفح:\n\n| | `localStorage` | `IndexedDB` |\n|---|---|---|\n| الحجم | نحو 5 ميجابايت | مئات الميجابايت غالباً |\n| ماذا تحفظ | نصاً | كائنات، وتواريخ، وصوراً |\n| البحث | اقرأ الكل ثم صفِّ | بفهرس: طلبات هذا اليوم فقط |\n| الصفحة أثناء العمل | تقف | تعمل، والجواب يأتي لاحقاً |\n| الكود | سطر | عشرون سطراً، أو مكتبة صغيرة |\n\n**متى تنتقل؟** حين يصير عندك **قائمة تكبر**، أو ملفات، أو عمل بلا إنترنت. قبل ذلك لا.\n\n**والفكرة التي يخطئ فيها الجميع: رقم النسخة.** القاعدة على جهاز الزائر، لا عندك. بعضهم لم يفتح الموقع منذ سنة. تطلب نسخة، فإن كانت عنده أقدم نادى المتصفح `onupgradeneeded` مرة واحدة:\n\n```text\nvisitor has 0  ──► step 1 ──► step 2 ──► version 2\nvisitor has 1  ─────────────► step 2 ──► version 2\nvisitor has 2  ───────────────────────── nothing to do\n```\n\nخطوات `if (from < 1)` ثم `if (from < 2)`، **بلا `else`**: من عنده 0 يحتاج إلى الاثنتين. ولا تعدّل خطوة نُشرت أبداً، أضف بعدها. هذا ما ستفعله مع قواعد بيانات الخادم في الأسبوع 33.\n\n**وتبويب قديم مفتوح يمنع الترقية.** سطر `onversionchange` في المثال يجعله يفسح المكان.\n\nالمثال كامل، واقرأه للفكرة لا للحفظ. شغّله في الكونسول على صفحة من ملفاتك تفتحها بخادم محلي، ثم انظر `Application ← IndexedDB`.',
        '`localStorage` is a small notebook: each saving writes the **whole** text again, and the page stands still until it is done. With a basket of five lines you do not feel it. And two thousand orders, which Sami needs in a store room without internet?\n\nFor that there is **IndexedDB**, a database in every browser:\n\n| | `localStorage` | `IndexedDB` |\n|---|---|---|\n| Size | about 5 megabytes | mostly hundreds of megabytes |\n| What it keeps | text | objects, dates, pictures |\n| Finding | read all, and then filter | with an index: only the orders of this day |\n| The page while it works | stands still | goes on, and the answer comes later |\n| The code | one line | twenty lines, or a small library |\n\n**When do you move?** When you have a **list that grows**, or files, or work without internet. Not before.\n\n**And the idea that everybody gets wrong: the version number.** The database is on the visitor\'s device, and not with you. Some have not opened the site for a year. You ask for a version, and if theirs is older, the browser calls `onupgradeneeded` once:\n\n```text\nvisitor has 0  ──► step 1 ──► step 2 ──► version 2\nvisitor has 1  ─────────────► step 2 ──► version 2\nvisitor has 2  ───────────────────────── nothing to do\n```\n\nThe steps are `if (from < 1)` and then `if (from < 2)`, **without an `else`**: those who have 0 need both. And never change a step that was published; add one after it. You will do the same with the databases of a server in week 33.\n\n**And an old tab that is still open stops the upgrade.** The line with `onversionchange` in the example lets it make room.\n\nThe example is complete. Read it for the idea, and not to know it by heart. Run it in the console of a page of yours that you open with a local server, and then look at `Application → IndexedDB`.'),
      `function openShop(done) {
  const asked = indexedDB.open("shop", 2);                 // the name, and the version I need

  asked.onupgradeneeded = event => {                       // only when the version here is older
    const db = asked.result, from = event.oldVersion;      // 0: nothing was here before
    if (from < 1) db.createObjectStore("orders", { keyPath: "id" });
    if (from < 2) asked.transaction.objectStore("orders").createIndex("byDay", "day");
  };
  asked.onsuccess = () => {
    const db = asked.result;
    db.onversionchange = () => db.close();                 // another tab wants a newer version: make room
    done(null, db);
  };
  asked.onerror = () => done(asked.error);
}

function saveOrder(db, order, done) {
  const work = db.transaction("orders", "readwrite");
  work.objectStore("orders").put(order);                   // an object, as it is: no JSON
  work.oncomplete = () => done(null);                      // only now is it really written
  work.onabort = () => done(work.error);
}

function ordersOf(db, day, done) {
  const asked = db.transaction("orders").objectStore("orders").index("byDay").getAll(day);
  asked.onsuccess = () => done(null, asked.result);
  asked.onerror = () => done(asked.error);
}

openShop((error, db) => {
  if (error) return console.log("no database here:", error.name);
  saveOrder(db, { id: 1045, day: "2027-01-02", lines: [{ id: "house", bags: 2 }] }, error => {
    if (error) return console.log("not written:", error.name);
    ordersOf(db, "2027-01-02", (error, orders) => console.log("orders of the day:", orders.length));
  });
});`,
      B('غيّرت الخطوة الأولى بدل أن تضيف ثانية، وجرّبت على جهازك بعد مسح البيانات فنجحت. كل زائر قديم عنده النسخة 1، فلم تُناد الخطوة عنده، وظهر `NotFoundError`. جرّب دائماً **من النسخة السابقة**، لا من الصفر فقط.', 'You changed the first step and did not add a second, tried it after deleting your data, and it worked. Every old visitor has version 1, so the step was not called there, and a `NotFoundError` came. Always try it **from the version before**, and not only from nothing.'), { show: 1, lang: 'js' }),
    L(B('نافذة، أو فقاعة، أو طيّة', 'A window, a bubble, or a fold'),
      B('ثلاثة أشياء تُفتح وتُغلق، وكلها **جاهزة في HTML**. لا تبنِها من `<div>`:\n\n| تريد | استخدم | والصفحة خلفها |\n|---|---|---|\n| قراراً قبل أن نكمل: «حذف الطلب؟» | `<dialog>` و`showModal()` | واقفة، لا يُضغط عليها |\n| شيئاً صغيراً بجانب الزر: قائمة، شرح | `popover` | تعمل، والضغط خارجها يغلقها |\n| تفاصيل لمن يريدها: أسئلة شائعة | `<details>` | جزء من الصفحة نفسها |\n\n**‏`<dialog>`:**\n\n```html\n<dialog id="sure" aria-labelledby="t">\n  <h2 id="t">Remove this order?</h2>\n  <form method="dialog">\n    <button value="no">No</button>\n    <button value="yes">Remove</button>\n  </form>\n</dialog>\n```\n\n```js\nsure.showModal();                                   // not show(), and not open = true\nsure.addEventListener("close", () => {\n  if (sure.returnValue === "yes") remove(id);\n});\n```\n\n‏`method="dialog"` تغلق النافذة ولا ترسل شيئاً، وقيمة الزر في `returnValue`. ومن المتصفح مجاناً: التركيز يدخل إليها، وTab لا يخرج منها إلى ما خلفها، وEscape يغلقها، ثم **يعود التركيز إلى الزر الذي فتحها**. وهي فوق كل شيء بلا `z-index`، كما وعدتك الأسبوع الماضي.\n\n**‏`popover` بلا سطر JavaScript:**\n\n```html\n<button popovertarget="how">How do I grind it?</button>\n<div id="how" popover>Medium, like sand.</div>\n```\n\n**‏`<details>`** كذلك، و`name` واحد لعدة منها يعني: افتح واحدة فتُغلق أختها:\n\n```html\n<details name="faq"><summary>Do you deliver on Friday?</summary>Yes, after four.</details>\n```\n\nومحتوى المطويّ يجده البحث Ctrl+F في كثير من المتصفحات.\n\n**والأهم: هل تحتاج إلى نافذة؟** «هل أنت متأكد؟» لكل شيء يضغطها الناس بلا قراءة. للحذف الصغير احذف، وأظهر «حُذف. **تراجع**». والنافذة لما لا رجوع فيه.',
        'Three things that open and close, and all of them are **ready in HTML**. Do not build them from a `<div>`:\n\n| You want | Use | And the page behind it |\n|---|---|---|\n| a decision before we go on: “remove the order?” | `<dialog>` with `showModal()` | stands still and cannot be pressed |\n| something small next to a button: a menu, a few words | `popover` | works, and a press outside closes it |\n| details for those who want them: common questions | `<details>` | it is a part of the page |\n\n**`<dialog>`:**\n\n```html\n<dialog id="sure" aria-labelledby="t">\n  <h2 id="t">Remove this order?</h2>\n  <form method="dialog">\n    <button value="no">No</button>\n    <button value="yes">Remove</button>\n  </form>\n</dialog>\n```\n\n```js\nsure.showModal();                                   // not show(), and not open = true\nsure.addEventListener("close", () => {\n  if (sure.returnValue === "yes") remove(id);\n});\n```\n\n`method="dialog"` closes the window and sends nothing, and the value of the button is in `returnValue`. And from the browser you get for free: the focus goes into it, Tab does not go out to what is behind, Escape closes it, and then **the focus goes back to the button that opened it**. And it is on top of everything without a `z-index`, as I promised last week.\n\n**`popover`, without a line of JavaScript:**\n\n```html\n<button popovertarget="how">How do I grind it?</button>\n<div id="how" popover>Medium, like sand.</div>\n```\n\n**`<details>`** too, and one `name` for several of them means: open one, and its sister closes:\n\n```html\n<details name="faq"><summary>Do you deliver on Friday?</summary>Yes, after four.</details>\n```\n\nAnd in many browsers Ctrl+F finds what is folded away.\n\n**And most important: do you need a window?** “Are you sure?” for everything is pressed away without reading. For a small removal, remove it, and show “Removed. **Undo**”. A window is for what has no way back.'),
      `<button id="ask">Remove 1042</button>
<button popovertarget="how">How do I grind it?</button>
<div id="how" popover>Medium, like sand.</div>
<details name="faq"><summary>Friday?</summary>Yes, after four.</details>
<details name="faq"><summary>Returns?</summary>Within a week.</details>

<dialog id="sure" aria-labelledby="t">
  <h2 id="t">Remove this order?</h2>
  <form method="dialog"><button value="no">No</button> <button value="yes">Remove</button></form>
</dialog>

<script>
  const at = id => document.querySelector(id), sure = at("#sure"), faq = document.querySelectorAll("details");
  const onTop = el => { const r = el.getBoundingClientRect(); return document.elementFromPoint(r.left + 3, r.top + 3); };

  at("#ask").addEventListener("click", () => { sure.returnValue = ""; sure.showModal(); });
  sure.addEventListener("close", () => console.log("closed with:", JSON.stringify(sure.returnValue)));

  at("#ask").click();
  console.log("is it open?", sure.open, "| can the button behind be reached?", onTop(at("#ask")) === at("#ask"));
  sure.querySelector("[value=yes]").click();
  console.log("is it open?", sure.open, "| can the button behind be reached?", onTop(at("#ask")) === at("#ask"));

  at("[popovertarget]").click();
  console.log("the bubble is open:", at("#how").matches(":popover-open"), "| can the page be reached?", onTop(at("#ask")) === at("#ask"));
  at("#how").hidePopover();

  faq[0].open = true; faq[1].open = true;
  setTimeout(() => console.log("open folds:", [...faq].filter(d => d.open).length), 50);
</script>`,
      B('نافذة من `<div>` بدت مثل الأصل. ثم جاء من يستخدم لوحة المفاتيح: ضغط Tab فمشى التركيز في الصفحة **خلفها**، وضغط «اطلب» وهو لا يراه. ‏`showModal()` تمنع هذا بلا كود.', 'A window made of a `<div>` looked just like the real thing. Then came somebody with a keyboard: Tab walked through the page **behind** it, and they pressed “order” without seeing it. `showModal()` stops that without any code.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول احفظ `true` ثم اقرأها. ماذا يقول `if (store.getItem("x"))` لو حفظت `false`؟', 'In the first example keep `true` and read it. What does `if (store.getItem("x"))` say if you keep `false`?', 'يعمل: `"false"` نص غير فارغ.', 'It runs: `"false"` is a text that is not empty.'),
    P('افتح موقع هذه الدورة، واكتب في الكونسول: `Object.keys(localStorage)`. ماذا يحفظ عنك؟', 'Open the site of this course, and write in the console: `Object.keys(localStorage)`. What does it keep about you?', 'تقدّمك ولغتك ومظهرك. في هذا المتصفح وحده.', 'Your progress, your language and your look. Only in this browser.'),
    P('في مثال الأيام السيئة أضف يوماً: `holds(\'5\')`. هل تسقط `load`؟', 'In the example of the bad days add one: `holds(\'5\')`. Does `load` fall over?', 'لا: الرقم ليس له `version`، فتعود سلة فارغة.', 'No: a number has no `version`, and an empty basket comes back.'),
    P('افتح صفحة من مشاريعك في تبويبين بخادم محلي، وأضف مستمع `storage` في الأول، واحفظ من كونسول الثاني.', 'Open a page of your projects in two tabs with a local server, add the `storage` listener in the first, and save from the console of the second.', 'وصل الحدث إلى الأول فقط، لا إلى الذي حفظ.', 'The event came only to the first, and not to the one that saved.'),
    P('في المثال الأخير اضغط الزر بيدك، ثم أغلق النافذة بـEscape. ما قيمة `returnValue`؟', 'In the last example press the button by hand, and close the window with Escape. What is the `returnValue`?', 'نص فارغ، لا `yes`: الهروب ليس موافقة.', 'An empty text, and not `yes`: to get away is not to agree.'),
    P('شغّل كود IndexedDB من الدرس الرابع في كونسول صفحة محلية مرتين. ماذا يطبع في كل مرة؟', 'Run the IndexedDB code of lesson four twice in the console of a local page. What does it print each time?', '‏`1` في المرتين: `put` بالرقم نفسه تكتب فوقه.', '`1` both times: a `put` with the same id writes over it.')
  ],
  drills: [
    D(B('اكتب `makeStore(storage, key, version)`. تعيد `{ load, save }`. ‏`load(fallback)` تعطي ما حُفظ، أو `fallback` إن لم يوجد أو كان تالفاً أو بنسخة أخرى أو كان المخزن يرمي خطأ. و`save(value)` تعيد `true` أو `false`، ولا ترمي أبداً.', 'Write `makeStore(storage, key, version)`. It returns `{ load, save }`. `load(fallback)` gives what was kept, or the `fallback` if there is nothing, if it is damaged or of another version, or if the storage throws. And `save(value)` returns `true` or `false`, and never throws.'),
      `function makeStore(storage, key, version) {
  return {
    load: fallback => JSON.parse(storage.getItem(key)).value,
    save: value => storage.setItem(key, JSON.stringify({ version, value }))
  };
}`,
      { test: `const box = new Map(), good = { getItem: k => box.get(k) ?? null, setItem: (k, v) => { box.set(k, String(v)) } }
const boom = () => { throw new Error('blocked') }
const s = makeStore(good, 'basket', 2)
expect(s.load([]), [], 'the first visit')
expect(s.save([{ id: 1, bags: 2 }]), true, 'save says')
expect(s.load([]), [{ id: 1, bags: 2 }], 'what comes back')
expect(makeStore(good, 'basket', 3).load('none'), 'none', 'kept by another version')
box.set('basket', '{"version":2,"val'); expect(s.load('none'), 'none', 'damaged')
box.set('basket', 'null'); expect(s.load('none'), 'none', 'the text null')
const b = makeStore({ getItem: boom, setItem: boom }, 'basket', 2)
expect([b.load('none'), b.save(1)], ['none', false], 'a storage that throws: load, save')
const z = makeStore(good, 'z', 1); z.save(0); expect(z.load(7), 0, 'a kept 0')` },
      [B('‏`try` في الدالتين، و`saved?.version === version` في القراءة.', 'A `try` in both functions, and `saved?.version === version` when you read.'), B('لا تستخدم `||` مع القيمة: ‏`0` قيمة محفوظة صحيحة.', 'Do not use `||` with the value: a `0` is a good value to keep.')],
      `function makeStore(storage, key, version) {
  return {
    load(fallback) {
      try {
        const saved = JSON.parse(storage.getItem(key));
        return saved?.version === version ? saved.value : fallback;
      } catch {
        return fallback;
      }
    },
    save(value) {
      try {
        storage.setItem(key, JSON.stringify({ version, value }));
        return true;
      } catch {
        return false;
      }
    }
  };
}`),
    G('js', B('زر الحذف يفتح نافذة `#sure` باسم الطلب في `#what`. ‏`Remove` يحذف الصف، و`No` وEscape لا يحذفان شيئاً. والنافذة تعمل للصف التالي كما عملت للأول.', 'The button to remove opens the window `#sure` with the order in `#what`. `Remove` takes the row away, and `No` and Escape remove nothing. And the window works for the next row as for the first.'),
      `const list = document.querySelector("#list"), sure = document.querySelector("#sure");

list.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (button) button.closest("li").remove();
});`,
      `const sure = need('#sure'), ids = () => $$('#list li').map(li => li.dataset.id), x = id => need('[data-id="' + id + '"] button')
click(x(1042)); await wait(30)
expect([sure.open, sure.matches(':modal'), text('#what'), ids().length], [true, true, '1042', 3], 'after a press: open, modal, the order, rows')
click('#sure [value=no]'); await wait(30); expect([sure.open, ids()], [false, ['1041', '1042', '1043']], 'after No')
click(x(1042)); click('#sure [value=yes]'); await wait(30); expect([sure.open, ids()], [false, ['1041', '1043']], 'after Remove')
click(x(1043)); await wait(30); sure.close(); await wait(30); expect(ids(), ['1041', '1043'], 'closed as Escape does, after an earlier Remove')`,
      [B('احفظ الصف في متغير، ثم `sure.returnValue = ""` و`sure.showModal()`.', 'Keep the row in a variable, and then `sure.returnValue = ""` and `sure.showModal()`.'), B('مستمع واحد على `close` يسأل: هل `returnValue` هي `yes`؟', 'One listener for `close` asks: is the `returnValue` `yes`?')],
      `const list = document.querySelector("#list"), sure = document.querySelector("#sure");
let row = null;

list.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  row = button.closest("li");
  document.querySelector("#what").textContent = row.dataset.id;
  sure.returnValue = "";          // forget the answer of the last time
  sure.showModal();
});

sure.addEventListener("close", () => {
  if (sure.returnValue === "yes") row.remove();
});`, { html: `<ul id="list">
  <li data-id="1041">1041 <button>x</button></li>
  <li data-id="1042">1042 <button>x</button></li>
  <li data-id="1043">1043 <button>x</button></li>
</ul>
<dialog id="sure">
  <p>Remove order <b id="what"></b>?</p>
  <form method="dialog"><button value="no">No</button> <button value="yes">Remove</button></form>
</dialog>`, h: 220 }),
    G('html', B('اكتب بلا أي JavaScript: زراً `Grind` يفتح فقاعة فيها `Medium, like sand.`، وسؤالين مطويين `Friday?` و`Returns?`، إذا فُتح أحدهما أُغلق الآخر.', 'Write this without any JavaScript: a button `Grind` that opens a bubble with `Medium, like sand.`, and two folded questions, `Friday?` and `Returns?`, where opening one closes the other.'),
      `<button>Grind</button>
<div hidden>Medium, like sand.</div>

<div>Friday? Yes, after four.</div>
<div>Returns? Within a week.</div>`,
      `expect($$('script').filter(s => s.textContent.includes('addEventListener') && !s.textContent.includes('checked')).length, 0, 'scripts')
const b = $$('button').find(b => text(b) === 'Grind'); assert(b, 'there is no button Grind')
const p = need('[popover]'); expect(text(p), 'Medium, like sand.', 'the words in the bubble')
expect(p.matches(':popover-open'), false, 'the bubble at the start')
click(b); expect(p.matches(':popover-open'), true, 'the bubble after a press')
click(b); expect(p.matches(':popover-open'), false, 'the bubble after a second press')
const d = $$('details'); expect(d.map(x => text(need('summary', x))), ['Friday?', 'Returns?'], 'the folded questions')
expect(d.map(x => x.open), [false, false], 'open at the start')
click(need('summary', d[0])); await wait(50); click(need('summary', d[1])); await wait(50)
expect(d.map(x => x.open), [false, true], 'after opening one and then the other')`,
      [B('‏`popovertarget="g"` على الزر، و`id="g" popover` على الفقاعة.', '`popovertarget="g"` on the button, and `id="g" popover` on the bubble.'), B('‏`<details name="faq">` بالاسم نفسه للاثنين.', '`<details name="faq">` with the same name for both.')],
      `<button popovertarget="g">Grind</button>
<div id="g" popover>Medium, like sand.</div>

<details name="faq"><summary>Friday?</summary>Yes, after four.</details>
<details name="faq"><summary>Returns?</summary>Within a week.</details>`, { h: 170 }),
    G('js', B('تبويب آخر حفظ السلة. اكتب مستمع `storage`: إن كان المفتاح `basket` فخذ الجديد وارسم عدد العلب، وإن كان النص تالفاً فأبقِ ما عندك، وإن حُذف فالسلة فارغة. وتجاهل المفاتيح الأخرى.', 'Another tab kept the basket. Write a `storage` listener: if the key is `basket`, take the new one and draw the number of bags; if the text is damaged, keep what you have; and if it was deleted, the basket is empty. Ignore the other keys.'),
      `let basket = [{ id: 1, bags: 1 }];
const render = () => { document.querySelector("#count").textContent = basket.reduce((n, line) => n + line.bags, 0); };
render();

window.addEventListener("storage", event => {
  basket = JSON.parse(event.newValue);
  render();
});`,
      `const other = (key, newValue) => { window.dispatchEvent(new StorageEvent('storage', { key, newValue })); return text('#count') }
expect(text('#count'), '1', 'at the start')
expect(other('basket', '[{"id":1,"bags":2},{"id":2,"bags":3}]'), '5', 'another tab saved 5 bags')
expect(other('theme', '"dark"'), '5', 'another key')
expect(other('basket', '[{"id":1,'), '5', 'a damaged text')
expect(other('basket', null), '0', 'it was deleted')`,
      [B('‏`if (event.key !== "basket") return;` ثم `try`.', '`if (event.key !== "basket") return;` and then a `try`.'), B('‏`JSON.parse(null) ?? []` تعطي السلة الفارغة.', '`JSON.parse(null) ?? []` gives the empty basket.')],
      `let basket = [{ id: 1, bags: 1 }];
const render = () => { document.querySelector("#count").textContent = basket.reduce((n, line) => n + line.bags, 0); };
render();

window.addEventListener("storage", event => {
  if (event.key !== "basket") return;
  try {
    basket = JSON.parse(event.newValue) ?? [];
  } catch {
    return;                         // damaged: keep what this tab has
  }
  render();
});`, { html: `<p>Bags: <b id="count"></b></p>`, h: 90 }),
    D(B('اكتب `upgrade(saved, steps)`: ‏`steps[0]` تنقل البيانات من النسخة 1 إلى 2، و`steps[1]` من 2 إلى 3، وهكذا. شغّل ما ينقص فقط بالترتيب، وأعد `{ version, data }`. ما كان من نسخة **أحدث** مما تعرف أعد بدله `null`. ولا تغيّر `saved`.', 'Write `upgrade(saved, steps)`: `steps[0]` takes the data from version 1 to 2, `steps[1]` from 2 to 3, and so on. Run only the missing ones, in order, and return `{ version, data }`. For data of a version **newer** than you know, return `null`. Do not change `saved`.'),
      `function upgrade(saved, steps) {
  let data = saved.data;
  for (const step of steps) data = step(data);
  return { version: steps.length + 1, data };
}`,
      { test: `const steps = [d => ({ lines: d }), d => ({ ...d, note: '' }), d => ({ ...d, lines: d.lines.map(l => ({ id: l.id, bags: l.qty })) })]
expect(upgrade({ version: 1, data: [{ id: 7, qty: 2 }] }, steps), { version: 4, data: { lines: [{ id: 7, bags: 2 }], note: '' } }, 'from version 1')
expect(upgrade({ version: 3, data: { lines: [{ id: 7, qty: 2 }], note: 'ring' } }, steps), { version: 4, data: { lines: [{ id: 7, bags: 2 }], note: 'ring' } }, 'from version 3')
expect(upgrade({ version: 4, data: 'x' }, steps), { version: 4, data: 'x' }, 'already new')
expect(upgrade({ version: 5, data: 'x' }, steps), null, 'newer than I know')
const s = { version: 2, data: { lines: [] } }; upgrade(s, steps); expect(s, { version: 2, data: { lines: [] } }, 'the old one is not changed')` },
      [B('النسخة الأخيرة هي `steps.length + 1`.', 'The last version is `steps.length + 1`.'), B('ابدأ من `steps.slice(saved.version - 1)`.', 'Start from `steps.slice(saved.version - 1)`.')],
      `function upgrade(saved, steps) {
  const last = steps.length + 1;
  if (saved.version > last) return null;
  const missing = steps.slice(saved.version - 1);
  return { version: last, data: missing.reduce((data, step) => step(data), saved.data) };
}`)
  ],
  code: [
    C(B('مخزن لا يُسقط الصفحة، ومسودة', 'A store that never breaks the page, and a draft'), `function makeStore(key, version) {
  return {
    load(fallback) {
      try {
        const saved = JSON.parse(localStorage.getItem(key));
        return saved?.version === version ? saved.value : fallback;
      } catch { return fallback; }                       // blocked or damaged
    },
    save(value) {
      try { localStorage.setItem(key, JSON.stringify({ version, value })); return true; }
      catch { return false; }                            // blocked or full
    },
    clear() { try { localStorage.removeItem(key); } catch { /* nothing to clear */ } }
  };
}

const drafts = makeStore("order-draft", 1);
const form = document.querySelector("#order");
const saveDraft = () => drafts.save(Object.fromEntries(new FormData(form)));

for (const [name, value] of Object.entries(drafts.load({}))) {
  if (form.elements[name]) form.elements[name].value = value;      // fields of text; checkboxes need their own line
}
form.addEventListener("input", debounce(saveDraft, 500));           // debounce: from day 3
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveDraft(); });
// and after the order has arrived: drafts.clear();`, { show: 1, lang: 'js' })
  ],
  words: [
    W('storage', 'مخزن المتصفح', 'the place where a browser keeps data of a site', 'The basket is in the storage.'),
    W('quota', 'الحد المسموح', 'how much you may use', 'The storage is over its quota.'),
    W('draft', 'مسودة', 'something written that is not finished or sent', 'We keep a draft of the order.'),
    W('IndexedDB', 'قاعدة بيانات داخل المتصفح', 'the database that every browser has', 'The orders are kept in IndexedDB.'),
    W('modal', 'نافذة توقف ما خلفها', 'a window that stops the page behind it until it is closed', 'Open the dialog as a modal.'),
    W('popover', 'فقاعة فوق الصفحة', 'something small on top of the page that closes when you press outside', 'The help is in a popover.')
  ],
  read: [
    R('MDN: The dialog element', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog', 'الأمثلة: نافذة بزر، ونافذة تعيد قيمة.', 'The examples: a window with a button, and one that gives a value back.'),
    R('MDN: Storage quotas and eviction criteria', 'https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria', 'كم يسمح كل متصفح، ومتى يحذف من نفسه.', 'How much each browser allows, and when it deletes by itself.')
  ],
  challenge: B('أضف إلى نموذج الأسبوع التاسع مسودة: تُحفظ أثناء الكتابة، وتعود بعد إعادة التحميل، وتُمسح بعد الإرسال فقط. ثم اكسرها أربع مرات عن قصد من الكونسول: احذفها، واكتب مكانها `{"ver`، وغيّر رقم النسخة، وامنع التخزين من إعدادات الموقع. في كل مرة يجب أن تفتح الصفحة.',
        'Give the form of week nine a draft: it is saved while typing, comes back after loading again, and is deleted only after the sending. Then break it four times on purpose from the console: delete it, write `{"ver` in its place, change the version number, and block the storage in the settings of the site. Each time the page has to open.'),
  quiz: [
    T(B('حفظت الرقم 2 بـ`setItem("n", 2)`. ماذا يعطي `typeof localStorage.getItem("n")`؟', 'You kept the number 2 with `setItem("n", 2)`. What does `typeof localStorage.getItem("n")` give?'), ['string', '"string"', '\'string\''], B('المخزن لا يعرف إلا النصوص. استخدم JSON في الاتجاهين.', 'The store knows only texts. Use JSON in both directions.'), {}),
    T(B('أي طريقة تفتح `<dialog>` فتوقف الصفحة خلفها؟ أكمل: `dialog.____()`', 'Which method opens a `<dialog>` so that the page behind it stands still? Complete: `dialog.____()`'), ['showModal'], B('‏`show()` تفتحها، وتبقى الصفحة خلفها تعمل.', '`show()` opens it too, and the page behind goes on working.'), {}),
    T(B('زائر عنده النسخة 1 من قاعدة البيانات، وأنت تطلب النسخة 4. كم خطوة يجب أن تعمل؟', 'A visitor has version 1 of the database, and you ask for version 4. How many steps have to run?'), ['3', 'three'], B('‏2 ثم 3 ثم 4، بالترتيب. لهذا لا نكتب `else`.', '2, then 3, then 4, in order. That is why there is no `else`.'), {}),
    Q(B('زائر يمنع التخزين في متصفحه. ماذا يجب أن يحدث؟', 'A visitor blocks storage in the browser. What should happen?'), [
      B('تعمل الصفحة ولا تتذكر', 'the page works and does not remember'),
      B('تظهر صفحة تطلب السماح أولاً', 'a page asks for permission first'),
      B('تتوقف حتى يغيّر الإعداد', 'it stops until the setting changes'),
      B('نحفظ في الرابط بدلاً منه', 'we keep it in the address')
    ], B('المخزن راحة. ضع `try` حوله وارجع إلى قيمة أولى.', 'The store is a comfort. Put a `try` around it and go back to a first value.')),
    Q(B('أي شيء مكانه `localStorage`؟', 'Which of these belongs in `localStorage`?'), [
      B('الوضع الليلي الذي اختاره', 'the dark mode they chose'),
      B('كلمة سر مدير المتجر', 'the password of the manager'),
      B('مفتاح API للخرائط', 'an API key for the maps'),
      B('النسخة الوحيدة من الطلبات', 'the only copy of the orders')
    ], B('كل سكربت في الصفحة يقرؤه، والزائر يمسحه متى شاء.', 'Each script in the page can read it, and visitors delete it when they like.')),
    Q(B('حدث `storage` يصل إلى…', 'The event `storage` arrives in…'), [
      B('التبويبات الأخرى للموقع نفسه', 'the other tabs of the same site'),
      B('التبويب الذي حفظ فقط', 'only the tab that saved'),
      B('كل التبويبات في المتصفح', 'all tabs of the browser'),
      B('الخادم الذي أرسل الصفحة', 'the server that sent the page')
    ], B('الذي حفظ يعرف ما فعل. والمواقع الأخرى لا ترى شيئاً.', 'The one that saved knows what it did. And other sites see nothing.')),
    Q(B('متى تنتقل من `localStorage` إلى IndexedDB؟', 'When do you move from `localStorage` to IndexedDB?'), [
      B('حين تكبر القائمة أو أحفظ صوراً', 'when the list grows, or I keep pictures'),
      B('حين أحفظ أكثر من مفتاحين', 'when I keep more than two keys'),
      B('دائماً، فهي أحدث وأسهل في الكتابة', 'always, as it is newer and easier to write'),
      B('حين أحتاج إلى أن يراها الخادم', 'when the server has to see it')
    ], B('كل حفظ في الأول يكتب النص كله ويوقف الصفحة. والثانية كودها أطول.', 'Each saving in the first writes the whole text and stops the page. And the second needs more code.')),
    Q(B('شرح قصير يظهر بجانب زر، ويُغلق بالضغط خارجه، والصفحة تبقى تعمل. ما الأنسب؟', 'A short explanation shows next to a button, closes with a press outside, and the page goes on working. What fits best?'), [
      '`popover`',
      '`<dialog>`',
      '`<details>`',
      '`alert()`'
    ], B('بلا أي JavaScript. والنافذة للقرارات التي توقف العمل.', 'It needs no JavaScript at all. A window is for decisions that stop the work.')),
    O(B('رتّب ما يحدث للمسودة:', 'Put the life of a draft in order.'), [
      B('يكتب العميل ويسكت نصف ثانية', 'the customer types, and is silent for half a second'),
      B('تُحفظ المسودة', 'the draft is saved'),
      B('تُغلق الصفحة بالخطأ', 'the page is closed by mistake'),
      B('تُفتح فتعود القيم', 'it is opened, and the values come back'),
      B('يُرسل الطلب ويصل', 'the order is sent and arrives'),
      B('تُمسح المسودة', 'the draft is deleted')
    ], B('لا تُمسح عند الضغط، بل بعد أن يصل الطلب.', 'It is not deleted at the press, but after the order has arrived.'))
  ]
};
