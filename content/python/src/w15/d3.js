// Python week 15, day 3 — the page as objects: finding elements, textContent against innerHTML, classes and attributes, state and render, tables, and the null error.
// Checked 2026-12-29: every example ran in jsdom and in Chromium, in the same sandboxed frame as the site.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const JS = (task, starter, check, hints, solution, opts) => Object.assign(D(task, starter, check, hints, solution, opts), { kind: 'js' });
module.exports = {
  title: B('الصفحة بين يديك: DOM', 'The page in your hands: the DOM'),
  goal: B('تقرأ عناصر الصفحة وتغيرها وتبني جدولاً كاملاً من بيانات، بطريقة لا تفتح باباً لكود غريب.',
    'You read the elements of a page, change them, and build a whole table from data, in a way that opens no door to foreign code.'),
  learn: [
    L(B('ما هو DOM، وكيف تجد عنصراً', 'What the DOM is, and how to find an element'),
      B('عندما يقرأ المتصفح HTML يبني منه شجرة كائنات في الذاكرة، اسمها **DOM**. وما تراه على الشاشة هو هذه الشجرة، لا الملف. غيّر كائناً فيها، فتتغير الشاشة فوراً، والملف كما هو.\n\nوهذا سبب شيئين رأيتهما: «عرض المصدر» يريك الملف، وElements في F12 تريك الشجرة الآن.\n\n**لتجد عنصراً تستعمل محددات CSS التي تعرفها:**\n\n- `document.querySelector("#total")` أول ما يطابق، أو `null`.\n- `document.querySelectorAll("tbody tr")` كل ما يطابق، وتمر عليه بـ `for...of`.\n- وتبحث داخل عنصر: `row.querySelector(".num")`.\n\nوما يعود من `querySelectorAll` ليس قائمة كاملة: فيه `length` و`forEach`، وليس فيه `map`. حوّله بـ `[...rows]`.\n\n**ثم تقرأ وتغير:** `el.textContent` النص، و`el.id`، و`el.href`، و`input.value` ما كتبه المستخدم. و`value` **نص دائماً**، حتى في `type="number"`.',
        'When the browser reads HTML, it builds a tree of objects from it in memory, called the **DOM**. What you see on the screen is this tree and not the file. Change an object in it and the screen changes at once, with the file as it was.\n\nThis is the reason for two things you have seen: “view source” shows you the file, and Elements in F12 shows you the tree as it is now.\n\n**To find an element you use the CSS selectors that you know:**\n\n- `document.querySelector("#total")` is the first that matches, or `null`.\n- `document.querySelectorAll("tbody tr")` is all that match, and you go over it with `for...of`.\n- You can search inside an element: `row.querySelector(".num")`.\n\nWhat `querySelectorAll` returns is not a full array: it has `length` and `forEach` and no `map`. Turn it with `[...rows]`.\n\n**Then you read and change:** `el.textContent` is the text, then there are `el.id`, `el.href`, and `input.value`, what the user wrote. A `value` is **always text**, even in a `type="number"`.'),
      `const title = document.querySelector("h1");
console.log(title.textContent);                        // → Orders
title.textContent = "Late orders";

const cells = document.querySelectorAll("tbody .num");
console.log(cells.length, typeof cells.map);           // → 3 undefined

const totals = [...cells].map((cell) => Number(cell.textContent));
console.log(totals);                                   // → [1200,450,5100]

document.querySelector("#sum").textContent = totals.reduce((a, b) => a + b, 0);

const qty = document.querySelector("#qty");
console.log(qty.value + 1, Number(qty.value) + 1);     // → 51 6
console.log(document.querySelector(".nothing"));       // → null`,
      B('`document.querySelector("total")` دون `#`: يبحث عن وسم اسمه `<total>`، فيعيد `null`. المحدد هنا كما في CSS تماماً.', '`document.querySelector("total")` with no `#`: it looks for a tag named `<total>` and returns `null`. The selector is just as it is in CSS.'),
      { run: 'js', html: '<h1>Orders</h1><table><tbody><tr><td>Sara</td><td class="num">1200</td></tr><tr><td>Omar</td><td class="num">450</td></tr><tr><td>Huda</td><td class="num">5100</td></tr></tbody></table><p>Total: <b id="sum">?</b></p><input id="qty" type="number" value="5">' }),
    L(B('`textContent` آمنة، و`innerHTML` باب', '`textContent` is safe, `innerHTML` is a door'),
      B('هناك خاصيتان تضعان محتوى في عنصر:\n\n- **`textContent`**: ما تعطيه نص، ويظهر نصاً، ولو كان فيه `<b>`.\n- **`innerHTML`**: ما تعطيه يُقرأ HTML، فتُبنى عناصره وتعمل.\n\nوالثانية قصيرة ومغرية: `` box.innerHTML = `<b>${name}</b>` ``. لكن اسم العميل كتبه شخص في نموذج. فإذا كتب فيه وسماً، صار جزءاً من صفحتك.\n\nيقال: «وسم `<script>` المضاف بـ `innerHTML` لا يُنفذ». هذا صحيح، ولا يحميك: صورة بعنوان خاطئ ومعها `onerror` تنفذ ما فيها. وستراها في المثال.\n\nوهذه هي الثغرة نفسها التي رأيتها الأسبوع الماضي في بايثون (XSS). هناك عالجتها `html.escape`، وهنا العلاج أبسط: **لا تبنِ HTML من نص أصلاً.**\n\n**القاعدة:** البيانات تدخل بـ `textContent`. والعناصر تُصنع بـ `document.createElement`. و`innerHTML` لنص ثابت كتبته أنت، وليس فيه متغير.',
        'There are two properties that put content in an element:\n\n- **`textContent`**: what you give it is text, and shows as text, even with a `<b>` in it.\n- **`innerHTML`**: what you give it is read as HTML, and its elements are built and work.\n\nThe second is short and tempting: `` box.innerHTML = `<b>${name}</b>` ``. But the name of the customer was written in a form by somebody. If they wrote a tag in it, it is now part of your page.\n\nPeople say: “a `<script>` added with `innerHTML` does not run”. That is right, and does not protect you: an image with a wrong address and an `onerror` runs what is in it. You will see it in the example.\n\nThis is the same hole you saw last week in Python (XSS). There, `html.escape` cured it, and here the cure is simpler: **do not build HTML from text at all.**\n\n**The rule:** data goes in with `textContent`. Elements are made with `document.createElement`. `innerHTML` is for a fixed text that you wrote, with no variable in it.'),
      `const name = 'Sara <img src="data:," onerror="window.stolen = 1; document.querySelector(\\'#note\\').textContent = \\'foreign code ran\\'">';

const good = document.querySelector("#good");
const bad = document.querySelector("#bad");

good.textContent = name;          // shows the text, tag and all
console.log(good.children.length);                  // → 0

bad.innerHTML = name;             // builds an image, and its onerror runs
console.log(bad.children.length, bad.firstElementChild.tagName);   // → 1 IMG

// the way to do it with elements
const strong = document.createElement("strong");
strong.textContent = name;
strong.className = "customer";
document.querySelector("#made").append("Customer: ", strong);`,
      B('تنظيف النص بنفسك، مثل `name.replace("<script>", "")`. طرق الالتفاف كثيرة، والصورة في المثال ليس فيها الكلمة أصلاً.', 'Cleaning the text yourself, as in `name.replace("<script>", "")`. There are many ways around it, and the image in the example does not even have the word.'),
      { run: 'js', html: '<p>textContent: <span id="good"></span></p><p>innerHTML: <span id="bad"></span></p><p id="made"></p><p id="note" style="color:#b3261e;font-weight:bold"></p>' }),
    L(B('الأصناف والخصائص والبيانات', 'Classes, attributes and data'),
      B('**لا تكتب ألواناً في JavaScript.** اكتبها في CSS باسم صنف، ودع الكود يضيف الاسم أو يحذفه:\n\n- `el.classList.add("late")` و`remove` و`contains`.\n- `el.classList.toggle("late", days > 7)`: يضيفه إذا كان الشرط صحيحاً، ويحذفه إذا كان خاطئاً. سطر واحد مكان `if` و`else`.\n\n**للإخفاء:** `el.hidden = true`. لا تحتاج إلى CSS، وقارئ الشاشة يتجاهله أيضاً. لكن `display: flex` في CSS تغلبه، فأضف `[hidden] { display: none !important; }`.\n\n**للخصائص:** `button.disabled = true` و`img.alt = "..."`. ولما لا خاصية له: `el.setAttribute("aria-busy", "true")`.\n\n**ولتحمل بياناتك مع العنصر:** في HTML `data-id="7"`، وفي JavaScript `row.dataset.id`، وهي نص. واسم من كلمتين `data-order-id` يصير `dataset.orderId`.\n\nالبيانات هنا **للربط** بين الصف وسجله، لا لحفظ الحقيقة. الحقيقة في القائمة عندك، وهذا موضوع الدرس القادم.',
        '**Do not write colours in JavaScript.** Write them in CSS under the name of a class, and let the code add the name or take it off:\n\n- `el.classList.add("late")`, `remove` and `contains`.\n- `el.classList.toggle("late", days > 7)`: adds it if the condition is true, and takes it off if it is false. One line in place of an `if` and an `else`.\n\n**To hide:** `el.hidden = true`. It needs no CSS, and a screen reader passes over it too. But a `display: flex` in the CSS wins over it, so add `[hidden] { display: none !important; }`.\n\n**For attributes:** `button.disabled = true`, `img.alt = "..."`. For what has no property: `el.setAttribute("aria-busy", "true")`.\n\n**To carry your data with the element:** `data-id="7"` in the HTML, and `row.dataset.id` in JavaScript, which is text. A name of two words, `data-order-id`, becomes `dataset.orderId`.\n\nThe data here is to **tie** the row to its record, and not to hold the truth. The truth is in your list, which is the subject of the next lesson.'),
      `const days = { 1: 3, 2: 12, 3: 9 };

for (const row of document.querySelectorAll("li")) {
  const late = days[row.dataset.orderId] > 7;
  row.classList.toggle("late", late);
  if (late) row.append(" (" + days[row.dataset.orderId] + " days)");
}
console.log(document.querySelectorAll(".late").length);                  // → 2

const first = document.querySelector("li");
console.log(first.dataset.orderId, typeof first.dataset.orderId);        // → 1 string
console.log(first.classList.contains("late"));                           // → false

const button = document.querySelector("button");
button.disabled = document.querySelectorAll(".late").length === 0;
button.textContent = "Remind 2 customers";
document.querySelector("#empty").hidden = true;`,
      B('`el.className = "late"` تمحو كل الأصناف الأخرى. استعمل `classList` للإضافة.', '`el.className = "late"` wipes out all of the other classes. Use `classList` to add one.'),
      { run: 'js', html: '<style>.late{color:#b3261e;font-weight:bold}</style><ul><li class="row" data-order-id="1">Sara</li><li class="row" data-order-id="2">Omar</li><li class="row" data-order-id="3">Huda</li></ul><p id="empty">No late orders.</p><button disabled>Remind</button>' }),
    L(B('البيانات هي الأصل، والصفحة ترسمها', 'The data is the source, and the page draws it'),
      B('أول ما يكتبه المبتدئ: عند كل حدث يغير الصفحة قليلاً. يخفي صفاً هنا، ويزيد عدداً هناك. وبعد خمس ميزات لا يعرف أحد لماذا اختفى الصف.\n\n**الطريقة التي تبقى واضحة ثلاثة أجزاء:**\n\n1. **الحالة**: كائن واحد فيه كل ما قد يتغير: `const state = { search: "", sort: "total" }`.\n2. **دالة ترسم** كل شيء من الحالة: `render()`. لا تقرأ الصفحة لتعرف أين نحن.\n3. **الأحداث** تغير الحالة، ثم تنادي `render()`. ولا تلمس الصفحة.\n\nفإذا ظهر خطأ، تنظر في مكان واحد: هل الحالة صحيحة؟ إذن الخطأ في الرسم. خاطئة؟ إذن في الحدث. وهذه هي الفكرة التي بُنيت عليها React وغيرها.\n\n**ولإعادة الرسم:** `list.replaceChildren(...rows)` تحذف القديم وتضع الجديد في خطوة. وإذا نسيت الحذف واستعملت `append` وحدها، تضاعفت الصفوف مع كل رسم.\n\nولا تنس **الحالة الفارغة**. جدول دون صفوف يبدو كصفحة معطلة. اكتب جملة تقول لماذا هو فارغ.',
        'What a beginner writes first: at each event, change the page a little. Hide a row here, add to a number there. After five features nobody knows why the row went away.\n\n**The way that stays clear has three parts:**\n\n1. **The state**: one object with everything that may change: `const state = { search: "", sort: "total" }`.\n2. **A function that draws** everything from the state: `render()`. It does not read the page to know where we are.\n3. **The events** change the state, and then call `render()`. They do not touch the page.\n\nIf there is a mistake, you look in one place: is the state right? Then it is in the drawing. Wrong? Then in the event. This is the idea that React and others are built on.\n\n**To draw again:** `list.replaceChildren(...rows)` takes out the old and puts in the new in one step. If you forget to take out the old and use `append` alone, the rows double at each drawing.\n\nDo not forget the **empty state**. A table with no rows looks like a broken page. Write a sentence that says why it is empty.'),
      `const orders = [
  { id: 1, customer: "Sara", total: 1200 },
  { id: 2, customer: "Omar", total: 450 },
  { id: 3, customer: "Huda", total: 5100 },
];
const state = { search: "", least: 0 };

function visible() {                       // data in, data out: easy to check
  return orders.filter((o) =>
    o.customer.toLowerCase().includes(state.search.toLowerCase()) && o.total >= state.least);
}

function render() {
  const rows = visible().map((o) => {
    const li = document.createElement("li");
    li.textContent = o.customer + ": " + o.total;
    return li;
  });
  document.querySelector("#list").replaceChildren(...rows);
  document.querySelector("#count").textContent = rows.length + " of " + orders.length;
  document.querySelector("#empty").hidden = rows.length > 0;
}

render();
state.least = 1000; render();
console.log(document.querySelector("#count").textContent);       // → 2 of 3
state.search = "zz"; render();
console.log(document.querySelector("#empty").hidden);            // → false
state.search = ""; render();
console.log(document.querySelectorAll("li").length);             // → 2`,
      B('قراءة العدد من الصفحة لتزيده: `Number(count.textContent) + 1`. الصفحة ناتج لا مصدر. زد العدد في الحالة، وارسم.', 'Reading the number from the page to add to it: `Number(count.textContent) + 1`. The page is a result and not a source. Add to the number in the state, and draw.'),
      { run: 'js', html: '<p id="count"></p><ul id="list"></ul><p id="empty" hidden>No order matches. Clear the search to see all of them.</p>' }),
    L(B('جدول كامل، والخطأ الذي ستراه كثيراً', 'A whole table, and the error you will see often'),
      B('الجدول أكثر ما ستبنيه. اكتب هيكله ثابتاً في HTML: العنوان و`<thead>` و`<tbody id="rows">` فارغاً. وترسم أنت الصفوف فقط.\n\nوللصفوف توجد `row.insertCell()` التي تضيف خلية وتعيدها. ودالة صغيرة تجعل الباقي أقصر:\n\n`cell(row, text, className)`.\n\nوصانع التنسيق `Intl.NumberFormat` يُصنع **مرة** خارج الحلقة.\n\n**والخطأ الذي ستراه كل أسبوع:**\n\n> `Cannot set properties of null (setting \'textContent\')`\n\nمعناه أن `querySelector` أعادت `null`، ثم كتبت أنت فيها. الأسباب بترتيب كثرتها:\n\n1. **نُفذ الكود قبل العنصر.** السكربت في `<head>` دون `defer`.\n2. **الاسم مختلف**: `#total` في الكود و`id="totals"` في الصفحة. أو نسيت `#`.\n3. **العنصر في صفحة أخرى**، وملف `app.js` واحد لكل الصفحات. اسأل أولاً: `if (box) ...`.\n4. **العنصر رُسم لاحقاً**، وأنت تبحث عنه قبل `render()`.\n\nوالرقم الأخير في الخطأ، مثل `app.js:12`، هو السطر. اضغطه في Console يفتحه لك.',
        'A table is what you will build most. Write its frame as fixed HTML: the caption, the `<thead>`, and an empty `<tbody id="rows">`. You draw only the rows.\n\nFor the rows there is `row.insertCell()`, which adds a cell and returns it. A small function makes the rest shorter:\n\n`cell(row, text, className)`.\n\nThe formatter `Intl.NumberFormat` is made **once**, outside of the loop.\n\n**And the error that you will see every week:**\n\n> `Cannot set properties of null (setting \'textContent\')`\n\nIt means that `querySelector` returned `null`, and then you wrote to it. The causes, the most common first:\n\n1. **The code ran before the element.** The script is in the `<head>` with no `defer`.\n2. **The name is different**: `#total` in the code and `id="totals"` in the page. Or you forgot the `#`.\n3. **The element is on another page**, with one `app.js` for all of the pages. Ask first: `if (box) ...`.\n4. **The element is drawn later**, and you look for it before `render()`.\n\nThe number at the end of the error, such as `app.js:12`, is the line. Press it in the Console and it opens for you.'),
      `const orders = [
  { id: 1, customer: "Sara <b>Ali</b>", total: 1200.5, days: 3 },
  { id: 2, customer: "Omar", total: 450, days: 12 },
];
const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2 });

function cell(row, text, className = "") {
  const td = row.insertCell();
  td.textContent = text;
  td.className = className;
  return td;
}

const rows = orders.map((o) => {
  const tr = document.createElement("tr");
  tr.dataset.id = o.id;
  tr.classList.toggle("late", o.days > 7);
  cell(tr, o.customer);
  cell(tr, money.format(o.total), "num");
  return tr;
});
document.querySelector("#rows").replaceChildren(...rows);
document.querySelector("#sum").textContent = money.format(orders.reduce((sum, o) => sum + o.total, 0));

console.log(document.querySelectorAll("#rows tr").length);            // → 2
console.log(document.querySelector("#rows td").textContent);          // → Sara <b>Ali</b>
try {
  document.querySelector("#totals").textContent = "x";
} catch (error) {
  console.log(error.message);
}`,
      B('إصلاح الخطأ بـ `el?.remove()` أو بشرط صامت في كل مكان. الخطأ يختفي والميزة لا تعمل، ولا يعرف أحد. اسأل لماذا هو `null` أولاً.', 'Curing the error with `el?.remove()` or a silent condition everywhere. The error goes away, the feature does not work, and nobody knows. Ask first why it is `null`.'),
      { run: 'js', html: '<style>table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:.3rem .6rem}.num{text-align:right}.late{background:#fdecea}</style><table><caption>Orders</caption><thead><tr><th scope="col">Customer</th><th scope="col">Total</th></tr></thead><tbody id="rows"></tbody><tfoot><tr><th scope="row">Sum</th><td class="num" id="sum"></td></tr></tfoot></table>' })
  ],
  practice: [
    P('افتح أي موقع، واكتب في Console `document.querySelectorAll("a").length`، ثم `document.body.style.background = "gold"`.', 'Open any site, and in the Console write `document.querySelectorAll("a").length`, then `document.body.style.background = "gold"`.', 'عدد الروابط، ثم صفحة ذهبية عندك وحدك. حدّث الصفحة فتعود، لأن الملف لم يتغير.', 'The number of links, and then a golden page for you alone. Reload and it is back, as the file did not change.'),
    P('في Console: `[...document.querySelectorAll("h2")].map(h => h.textContent.trim())`.', 'In the Console: `[...document.querySelectorAll("h2")].map(h => h.textContent.trim())`.', 'عناوين الصفحة في قائمة. هذه الفكرة نفسها أساس الأسبوع القادم.', 'The headings of the page in a list. The very same idea is the ground of next week.'),
    P('اختر عنصراً في Elements، ثم اكتب `$0.textContent` في Console.', 'Pick an element in Elements, and then write `$0.textContent` in the Console.', '`$0` هو العنصر المختار. أسرع طريقة لتجربة سطر على عنصر.', '`$0` is the element you picked. It is the quickest way to try a line on an element.'),
    P('انقل السكربت في صفحتك إلى `<head>` دون `defer`، وانظر إلى Console، ثم أعد `defer`.', 'Move the script of your page to the `<head>` with no `defer`, look at the Console, and then put `defer` back.', 'خطأ `null` في المرة الأولى، ثم يختفي.', 'A `null` error the first time, and then it is gone.'),
    P('شغّل مثال الدرس الثاني، وغيّر `innerHTML` إلى `textContent`.', 'Run the example of lesson 2, and change the `innerHTML` to `textContent`.', 'الجملة الحمراء لا تظهر، ويظهر الوسم نصاً.', 'The red sentence does not show, and the tag shows as text.'),
    P('في مثال الدرس الرابع، بدّل `replaceChildren` بـ `append`، وشغّل.', 'In the example of lesson 4, put `append` in place of `replaceChildren`, and run it.', 'صفوف مكررة، وعدد لا يطابق ما تراه.', 'Repeated rows, and a number that does not match what you see.')
  ],
  drills: [
    JS(B('الجزء الذي لا يلمس الصفحة هو الذي يُفحص بسهولة. اكتب `visible(orders, state)`: تعيد الطلبات التي فيها نص `state.search` داخل `customer` (دون فرق بين حرف كبير وصغير، ودون مسافات الأطراف)، والتي مدينتها `state.city` إلا إذا كانت فارغة.', 'The part that does not touch the page is the one that is easy to check. Write `visible(orders, state)`: it returns the orders with the text `state.search` inside `customer` (small or capital, without the spaces at the ends), and whose city is `state.city`, unless that is empty.'),
      'function visible(orders, state) {\n  return orders;\n}\n',
      { test: 'const list = [{ customer: "Sara Ali", city: "Riyadh" }, { customer: "Omar", city: "Jeddah" }, { customer: "Asara", city: "Jeddah" }];\nconst names = (state) => visible(list, state).map((o) => o.customer);\nexpect(names({ search: "", city: "" }), ["Sara Ali", "Omar", "Asara"], "nothing chosen");\nexpect(names({ search: " SARA ", city: "" }), ["Sara Ali", "Asara"], "search");\nexpect(names({ search: "sara", city: "Jeddah" }), ["Asara"], "both");\nexpect(names({ search: "x", city: "" }), [], "none");' },
      [B('جهز نص البحث مرة قبل `filter`: `trim().toLowerCase()`.', 'Get the search text ready once before the `filter`: `trim().toLowerCase()`.'), B('`(!state.city || o.city === state.city)`', '`(!state.city || o.city === state.city)`')],
      'function visible(orders, state) {\n  const text = state.search.trim().toLowerCase();\n  return orders.filter((o) =>\n    o.customer.toLowerCase().includes(text) && (!state.city || o.city === state.city));\n}\n'),
    JS(B('اكتب `rowsFor(orders)`: تعيد لكل طلب قائمة نصوص جاهزة للعرض: رقمه بصورة `#0007`، والعميل أو `-` إذا نقص، والمجموع بفواصل الآلاف وخانتين.', 'Write `rowsFor(orders)`: for each order it returns a list of texts ready to show: its number as `#0007`, the customer or `-` if missing, and the total with thousands commas and two decimals.'),
      'function rowsFor(orders) {\n  return orders.map((o) => [o.id, o.customer, o.total]);\n}\n',
      { test: 'expect(rowsFor([{ id: 7, customer: "Sara", total: 12850.5 }, { id: 12345, total: 0 }]), [["#0007", "Sara", "12,850.50"], ["#12345", "-", "0.00"]]);\nexpect(rowsFor([]), []);' },
      [B('`String(o.id).padStart(4, "0")`', '`String(o.id).padStart(4, "0")`'), B('`minimumFractionDigits` و`maximumFractionDigits` كلتاهما 2.', '`minimumFractionDigits` and `maximumFractionDigits` are both 2.')],
      'const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });\n\nfunction rowsFor(orders) {\n  return orders.map((o) => [\n    "#" + String(o.id).padStart(4, "0"),\n    o.customer || "-",\n    money.format(o.total),\n  ]);\n}\n'),
    JS(B('اكتب `countText(shown, all, search)`: الجملة فوق الجدول. إذا كانت `all` صفراً: `No orders yet.` وإذا كانت `shown` صفراً: `No order matches "x".` وإذا ظهر الكل: `3 orders` (ومع واحد `1 order`). وغير ذلك: `2 of 3 orders`.', 'Write `countText(shown, all, search)`: the sentence over the table. If `all` is zero: `No orders yet.` If `shown` is zero: `No order matches "x".` If all of them show: `3 orders` (and `1 order` for one). Otherwise: `2 of 3 orders`.'),
      'function countText(shown, all, search) {\n  return shown + " of " + all + " orders";\n}\n',
      { test: 'expect(countText(0, 0, ""), "No orders yet.");\nexpect(countText(0, 3, "zz"), \'No order matches "zz".\');\nexpect(countText(3, 3, ""), "3 orders");\nexpect(countText(1, 1, ""), "1 order");\nexpect(countText(2, 3, "a"), "2 of 3 orders");' },
      [B('ابدأ بالحالات الخاصة، وكل واحدة `return` وحدها.', 'Begin with the special cases, each with its own `return`.')],
      'function countText(shown, all, search) {\n  if (all === 0) return "No orders yet.";\n  if (shown === 0) return `No order matches "${search}".`;\n  if (shown === all) return all === 1 ? "1 order" : `${all} orders`;\n  return `${shown} of ${all} orders`;\n}\n'),
    JS(B('اكتب `change(state, part)`: تعيد حالة **جديدة** فيها ما في `state` مع ما في `part`. وإذا تغير `search` أو `city` عن القيمة السابقة، تعود `page` إلى 1. ولا تغير `state` نفسها.', 'Write `change(state, part)`: it returns a **new** state with what is in `state` and what is in `part`. If `search` or `city` is different from what it was, `page` goes back to 1. Do not change `state` itself.'),
      'function change(state, part) {\n  return Object.assign(state, part);\n}\n',
      { test: 'const s = { search: "", city: "", page: 4 };\nexpect(change(s, { search: "sa" }), { search: "sa", city: "", page: 1 }, "a new search");\nexpect(change(s, { page: 5 }), { search: "", city: "", page: 5 }, "only the page");\nexpect(change(s, { city: "" }), { search: "", city: "", page: 4 }, "the same city");\nexpect(s, { search: "", city: "", page: 4 }, "the old state");' },
      [B('`const next = { ...state, ...part };`', '`const next = { ...state, ...part };`'), B('ثم قارن `next.search` بـ `state.search`.', 'Then compare `next.search` with `state.search`.')],
      'function change(state, part) {\n  const next = { ...state, ...part };\n  if (next.search !== state.search || next.city !== state.city) next.page = 1;\n  return next;\n}\n'),
    { kind: 'css', html: '<style>#list { display: flex; }</style><p class="count">2 orders</p><ul id="list" hidden><li class="row late">Omar</li><li class="row">Sara</li></ul>',
      task: B('السكربت يضع `hidden` على القائمة، وهي تظهر رغم ذلك لأن لها `display: flex`. اكتب محدداً يختار **كل عنصر عليه `hidden`** في أي صفحة، لتكتب بعده `{ display: none !important; }`.', 'The script puts `hidden` on the list, and it shows all the same, as it has a `display: flex`. Write a selector that picks **every element with `hidden` on it** in any page, to be followed by `{ display: none !important; }`.'),
      starter: '.hidden', solution: '[hidden]',
      hints: [B('هي خاصية في الوسم وليست صنفاً.', 'It is an attribute on the tag, and not a class.'), B('محدد الخاصية بين قوسين مربعين.', 'An attribute selector goes in square brackets.')] }
  ],
  code: [
    C(B('دالة صغيرة تصنع العناصر', 'A small function that makes elements'), `// el("td", { className: "num", dataset: { id: 7 } }, "1,200.00")
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  const { dataset, ...rest } = props;
  Object.assign(node, rest);
  Object.assign(node.dataset, dataset);
  node.append(...children);           // texts go in as text, never as HTML
  return node;
}

const card = el("article", { className: "card", dataset: { id: 7 } },
  el("h2", {}, "Sara <Ali>"),
  el("p", {}, "Total: ", el("strong", {}, "1,200.00"), " SAR"),
  el("button", { type: "button", disabled: true }, "Sent"));

document.querySelector("#here").replaceChildren(card);
console.log(card.outerHTML);`, { run: 'js', html: '<div id="here"></div>' }),
    C(B('هيكل صفحة تفاعلية صغيرة', 'The skeleton of a small interactive page'), `// 1. the data and the state
const orders = [{ id: 1, customer: "Sara", total: 1200 }, { id: 2, customer: "Omar", total: 450 }];
const state = { sort: "customer" };

// 2. pure functions: data in, data out
const sorted = () => orders.toSorted((a, b) =>
  typeof a[state.sort] === "number" ? b[state.sort] - a[state.sort] : a[state.sort].localeCompare(b[state.sort]));

// 3. one place that draws
const list = document.querySelector("#list");
function render() {
  list.replaceChildren(...sorted().map((o) => {
    const li = document.createElement("li");
    li.textContent = \`\${o.customer}: \${o.total}\`;
    return li;
  }));
}

// 4. events change the state and draw (tomorrow's subject)
document.querySelector("#sort").addEventListener("change", (event) => {
  state.sort = event.target.value;
  render();
});

render();
console.log(list.textContent);`, { run: 'js', html: '<label>Sort by <select id="sort"><option value="customer">customer</option><option value="total">total</option></select></label><ol id="list"></ol>' })
  ],
  words: [
    W('DOM', 'شجرة الكائنات التي يبنيها المتصفح من الصفحة', 'the tree of objects that the browser builds from a page', 'JavaScript changes the DOM, not the file.'),
    W('to render', 'أن ترسم الصفحة من البيانات', 'to draw the page from the data', 'Change the state, then render.'),
    W('page state', 'كل ما قد يتغير في الصفحة، محفوظاً في مكان واحد', 'everything that may change in the page, kept in one place', 'The search text is part of the page state.'),
    W('empty state', 'ما تعرضه الصفحة حين لا توجد بيانات', 'what the page shows when there is no data', 'The empty state says how to clear the search.'),
    W('data attribute', 'خاصية تبدأ بـ data- تحمل بياناتك مع العنصر', 'an attribute that starts with data- and carries your data with the element', 'The row has the data attribute data-id.'),
    W('to append', 'أن تضيف في الآخر', 'to add at the end', 'Append a cell to the row.')
  ],
  read: [
    R('MDN: DOM scripting introduction', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting', 'درس عملي عن إيجاد العناصر وتغييرها.', 'A practical lesson on finding elements and changing them.'),
    R('MDN: Element.innerHTML', 'https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML', 'اقرأ قسم الأمان فيها.', 'Read the part on security in it.')
  ],
  challenge: B('ابنِ صفحة تعرض طلباتك من قائمة في `app.js`: جدول، ومجموع، وعدد المتأخر، وجملة للحالة الفارغة. لا تكتب `innerHTML` مرة واحدة. ثم ضع في اسم أحد العملاء `<img src=x onerror=alert(1)>`، وتأكد أن الصفحة تعرضه كما هو ولا يحدث شيء.',
    'Build a page that shows your orders from a list in `app.js`: a table, a sum, the number of late ones, and a sentence for the empty state. Do not write `innerHTML` even once. Then put `<img src=x onerror=alert(1)>` in the name of a customer, and make sure that the page shows it as it is and nothing happens.'),
  quiz: [
    Q(B('ماذا تعيد `document.querySelector("#total")` إذا لم يوجد العنصر؟', 'What does `document.querySelector("#total")` return if there is no such element?'), ['null', 'undefined', B('خطأ في السطر نفسه', 'An error in that very line'), B('عنصراً فارغاً جديداً', 'A new empty element')], B('والخطأ يأتي في السطر التالي، حين تكتب فيها. لذلك تبدو الرسالة بعيدة عن السبب.', 'The error comes in the next line, when you write to it. That is why the message looks far from the cause.')),
    Q(B('اسم العميل يأتي من نموذج. كيف تضعه في الصفحة؟', 'The name of the customer comes from a form. How do you put it in the page?'), ['el.textContent = name', 'el.innerHTML = name', 'el.innerHTML = "<b>" + name + "</b>"', 'document.write(name)'], B('كل ما عداها يقرأ الاسم HTML، وقد يكون فيه كود.', 'All of the others read the name as HTML, and there may be code in it.')),
    Q(B('حذفت `<script>` من النص ثم وضعته بـ `innerHTML`. هل صار آمناً؟', 'You took `<script>` out of the text and then put it in with `innerHTML`. Is it safe now?'), [B('لا، صورة فيها `onerror` تكفي لتنفيذ كود', 'No, an image with an `onerror` is enough to run code'), B('نعم، فالكود لا يعمل إلا داخل وسم `<script>`', 'Yes, code only runs inside a `<script>` tag'), B('نعم، إذا حذفت معه الوسم `</script>` أيضاً', 'Yes, if you take out the `</script>` as well'), B('لا، لأن `innerHTML` لا تعمل مع النصوص', 'No, `innerHTML` does not work with text')], B('طرق التنفيذ كثيرة. لا تنظف، بل اجعل البيانات نصاً.', 'There are many ways to run code. Do not clean, make the data text.')),
    Q(B('كل ضغطة تضاعف صفوف الجدول. ما السبب الأقرب؟', 'Each press doubles the rows of the table. What is the likely cause?'), [B('الرسم يضيف ولا يحذف القديم', 'The drawing adds and never clears'), B('القائمة فيها طلبات مكررة', 'The list itself has repeated orders'), B('السكربت دون `defer`', 'The script has no `defer`'), B('الجدول دون `<tbody>`', 'The table has no `<tbody>`')], B('`append` وحدها تضيف. و`replaceChildren` تبدل الكل.', '`append` alone adds. `replaceChildren` puts new in place of all.')),
    Q(B('تريد لوناً أحمر للصف المتأخر فقط. أي سطر أفضل؟', 'You want only a late row to be red. Which line is best?'), ['row.classList.toggle("late", days > 7)', 'if (days > 7) row.className = "late"', 'if (days > 7) row.style = "color: red"', 'row.classList.add(days > 7)'], B('سطر واحد يضيف ويحذف، واللون يبقى في CSS، والأصناف الأخرى سليمة.', 'One line that adds and takes off, the colour stays in the CSS, and the other classes are safe.')),
    Q(B('لماذا لا تقرأ العدد من الصفحة لتزيده واحداً؟', 'Why do you not read the number from the page to add one to it?'), [B('الصفحة ناتج، والحقيقة في الحالة', 'The page is a result, the truth is in the state'), B('قراءة الصفحة ممنوعة في المتصفح', 'The browser does not allow reading the page'), B('الأرقام في الصفحة تُحفظ مقربة', 'Numbers in the page are kept rounded'), B('لأنها أبطأ من `querySelector`', 'It is slower than `querySelector`')], B('وقد يكون فيها فواصل أو كلمة أو لغة أخرى. زد في الحالة وارسم.', 'It may have commas, a word or another language in it. Add in the state, and draw.')),
    T(B('الوسم فيه `data-order-id="7"`. أكمل: `row.dataset.___`', 'The tag has `data-order-id="7"`. Complete: `row.dataset.___`'), ['orderId'], B('الشرطة تختفي، والحرف الذي بعدها يصير حرفاً كبيراً.', 'The dash goes away, and the letter after it becomes a capital.'), { cs: 1 }),
    T(B('ما الخاصية التي تخفي العنصر دون CSS؟ `el.___ = true`', 'Which property hides an element with no CSS? `el.___ = true`'), ['hidden', 'el.hidden', '.hidden'], B('ويتجاهله قارئ الشاشة أيضاً، فلا يسمع أحد ما أخفيته.', 'A screen reader passes over it as well, so nobody hears what you hid.')),
    O(B('رتّب ما يحدث عندما يكتب المستخدم في خانة البحث، بالطريقة التي تعلمتها.', 'Put in order what happens when the user types in the search box, in the way you learned.'), [B('يصل الحدث إلى دالتك', 'The event gets to your function'), B('تتغير `state.search`', '`state.search` changes'), B('تُنادى `render()`', '`render()` is called'), B('تُبدل صفوف الجدول', 'The rows of the table are replaced')], B('الحدث لا يلمس الجدول بنفسه، فيبقى مكان الرسم واحداً.', 'The event does not touch the table itself, so there stays one place that draws.'))
  ]
};
