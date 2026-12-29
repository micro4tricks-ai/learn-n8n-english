// Python week 15, day 4 — events: listening, one listener for many elements, forms, live search and sorting, waiting, and keeping choices in the browser.
// Checked 2026-12-29: every example ran in jsdom and in Chromium. In the preview of the site a form never sends its "submit" event (the frame is sealed), so the form is tried in a file on your computer.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const JS = (task, starter, check, hints, solution, opts) => Object.assign(D(task, starter, check, hints, solution, opts), { kind: 'js' });
module.exports = {
  title: B('الأحداث والنماذج والبحث الحي', 'Events, forms and live search'),
  goal: B('تجعل الصفحة تستجيب: بحث أثناء الكتابة، وترتيب بضغطة على العنوان، ونموذج تفحصه قبل إرساله، واختيارات تبقى بعد إغلاق الصفحة.',
    'You make the page answer: a search as you type, sorting with a press on the heading, a form that you check before it is sent, and choices that stay after the page is closed.'),
  learn: [
    L(B('الحدث والمستمع', 'The event and the listener'),
      B('برنامج بايثون يبدأ من الأعلى وينتهي. وكود الصفحة يجهز نفسه ثم **ينتظر**. وما ينتظره أحداث: ضغطة، وكتابة، وتغيير، وإرسال.\n\n`button.addEventListener("click", save)`\n\n**مررنا الدالة ولم ننادها.** لو كتبت `save()` بقوسين لعملت الآن، مرة، ومُرر ناتجها. وهذا أكثر أخطاء هذا الدرس.\n\n**والدالة تستلم الحدث:**\n\n- `event.target` العنصر الذي وقع عليه الحدث.\n- `event.key` المفتاح، مثل `"Escape"`.\n- `event.preventDefault()` تلغي ما كان المتصفح سيفعله.\n\nأسماء تحتاجها:\n\n| الحدث | متى |\n|---|---|\n| `click` | ضغطة، ومن لوحة المفاتيح أيضاً على `<button>` |\n| `input` | مع كل حرف |\n| `change` | بعد الانتهاء من الخانة، أو عند الاختيار من القائمة |\n| `submit` | على `<form>` لا على الزر |\n| `keydown` | عند ضغط مفتاح |\n\nاستعمل `<button>` لا `<div>`. الزر يعمل بمفتاح Enter والمسافة، ويصل إليه Tab، دون سطر منك.',
        'A Python program starts at the top and ends. The code of a page gets ready and then **waits**. What it waits for is events: a press, some typing, a change, a sending.\n\n`button.addEventListener("click", save)`\n\n**We passed the function and did not call it.** If you write `save()` with parentheses it runs now, once, and its result is what is passed. This is the most common mistake of this lesson.\n\n**The function is given the event:**\n\n- `event.target` is the element that the event was on.\n- `event.key` is the key, such as `"Escape"`.\n- `event.preventDefault()` stops what the browser was about to do.\n\nNames that you need:\n\n| The event | When |\n|---|---|\n| `click` | a press, from the keyboard too on a `<button>` |\n| `input` | at every letter |\n| `change` | when a box is finished with, or a choice is made in a list |\n| `submit` | on the `<form>`, not on the button |\n| `keydown` | when a key goes down |\n\nUse a `<button>` and not a `<div>`. The button works with Enter and Space, and Tab gets to it, with no line from you.'),
      `const count = document.querySelector("#count");
const button = document.querySelector("#add");
let n = 0;

function add() {
  n += 1;
  count.textContent = n;
}

button.addEventListener("click", add);           // the function, with no ()
button.click(); button.click();                  // the code can press it too
console.log(count.textContent);                  // → 2

const box = document.querySelector("#name");
box.addEventListener("input", (event) => {
  document.querySelector("#hello").textContent = "Hello " + event.target.value;
});
box.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { box.value = ""; document.querySelector("#hello").textContent = ""; }
});

try { button.addEventListener("click", add()); } catch (error) { console.log(error.message); }
console.log(n);                                  // → 3`,
      B('إضافة المستمع داخل `render()`، على عنصر لا يتغير. مع كل رسم يُضاف مستمع آخر، فتعمل الضغطة الواحدة خمس مرات.', 'Adding the listener inside `render()`, on an element that stays. Each drawing adds one more, and a single press works five times.'),
      { run: 'js', html: '<button type="button" id="add">Add</button> <b id="count">0</b><p><label>Name <input id="name"></label> <span id="hello"></span></p>' }),
    L(B('مستمع واحد لصفوف كثيرة', 'One listener for many rows'),
      B('في الجدول زر حذف في كل صف. هل تضيف مستمعاً لكل زر؟ الصفوف تُرسم من جديد كل مرة، فتضيع مستمعاتها، وتبدأ مشكلة.\n\nالحل أن الحدث **يصعد**: ضغطة على الزر تصل إلى الصف، ثم `<tbody>`، ثم الجدول، ثم الصفحة. فضع مستمعاً واحداً على `<tbody>` الذي لا يتغير، واسأل: من أين جاءت؟\n\n```\nrows.addEventListener("click", (event) => {\n  const button = event.target.closest("button[data-action]");\n  if (!button) return;\n  const id = Number(button.closest("tr").dataset.id);\n  ...\n});\n```\n\n**`closest`** تصعد من العنصر حتى تجد ما يطابق المحدد، أو تعيد `null`. وتحتاجها لأن `event.target` قد يكون أيقونة داخل الزر، لا الزر نفسه.\n\nو`Number(...)` لأن `dataset` نص، و`"7" === 7` خاطئة، فلا يُحذف شيء، ولا يظهر خطأ.\n\nوبعد الحذف من القائمة: `render()`. لا تحذف الصف بيدك.',
        'In the table each row has a delete button. Do you add a listener to each button? The rows are drawn again each time, so their listeners are lost, and trouble begins.\n\nThe answer is that an event **goes up**: a press on the button gets to the row, then the `<tbody>`, then the table, then the page. So put one listener on the `<tbody>`, which stays, and ask: where did it come from?\n\n```\nrows.addEventListener("click", (event) => {\n  const button = event.target.closest("button[data-action]");\n  if (!button) return;\n  const id = Number(button.closest("tr").dataset.id);\n  ...\n});\n```\n\n**`closest`** goes up from the element until it finds what matches the selector, or returns `null`. You need it as `event.target` may be an icon inside the button, and not the button.\n\n`Number(...)` is there as `dataset` is text, and `"7" === 7` is false, so nothing is deleted and no error shows.\n\nAfter taking it out of the list: `render()`. Do not remove the row by hand.'),
      `let orders = [{ id: 7, customer: "Sara" }, { id: 8, customer: "Omar" }, { id: 9, customer: "Huda" }];
const rows = document.querySelector("#rows");

function render() {
  rows.replaceChildren(...orders.map((o) => {
    const tr = document.createElement("tr");
    tr.dataset.id = o.id;
    tr.insertCell().textContent = o.customer;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.action = "delete";
    button.textContent = "Delete";
    button.setAttribute("aria-label", "Delete the order of " + o.customer);
    tr.insertCell().append(button);
    return tr;
  }));
}

rows.addEventListener("click", (event) => {
  const button = event.target.closest('button[data-action="delete"]');
  if (!button) return;
  const id = Number(button.closest("tr").dataset.id);
  orders = orders.filter((o) => o.id !== id);
  render();
});

render();
rows.querySelector('tr[data-id="8"] button').click();
console.log(orders.map((o) => o.customer));               // → ["Sara","Huda"]
rows.querySelector("button").click();                     // still works on rows drawn later
console.log(orders.map((o) => o.customer));               // → ["Huda"]`,
      B('نسيان `Number`: `orders.filter((o) => o.id !== "8")` تبقي الكل، لأن العدد لا يساوي النص أبداً.', 'Forgetting `Number`: `orders.filter((o) => o.id !== "8")` keeps all of them, as a number never equals a text.'),
      { run: 'js', html: '<table><tbody id="rows"></tbody></table>' }),
    L(B('النموذج', 'The form'),
      B('استمع إلى `submit` **على النموذج**، لا إلى `click` على الزر. فالإرسال يحدث بمفتاح Enter أيضاً، ويحدث بعد أن يفحص المتصفح `required` و`type` و`min`.\n\nأول سطر `event.preventDefault()`، وإلا أرسل المتصفح الصفحة وأعاد تحميلها، وضاع كل شيء.\n\n**اقرأ كل الخانات دفعة واحدة:**\n\n`const data = Object.fromEntries(new FormData(event.target));`\n\nوهي تأخذ الخانات التي لها `name`. والقيم **نصوص**: حوّل الأعداد. ومربع الاختيار غير المحدد **لا يأتي أصلاً**، كما رأيت في الأسبوع الماضي.\n\nفحوصك التي لا يعرفها HTML، مثل «تاريخ التسليم بعد اليوم»: `input.setCustomValidity("...")` تضع رسالة المتصفح، و`setCustomValidity("")` تمحوها.\n\n**والفحص في الصفحة راحة لا حماية.** من يفتح F12 يرسل ما يريد. فالخادم أو n8n يفحص من جديد دائماً.\n\nمعاينة هذا الموقع مغلقة لسلامتك، والنماذج فيها لا ترسل `submit`. لذلك يقرأ المثال النموذج بزر عادي. وفي التطبيق الثالث تجرب النموذج الكامل في ملف على جهازك.',
        'Listen for `submit` **on the form**, and not for `click` on the button. A sending also comes from the Enter key, and it comes after the browser has checked `required`, `type` and `min`.\n\nThe first line is `event.preventDefault()`, or the browser sends the page and loads it again, and everything is lost.\n\n**Read all of the boxes at once:**\n\n`const data = Object.fromEntries(new FormData(event.target));`\n\nIt takes the boxes that have a `name`. The values are **text**: turn the numbers. A box that is not ticked **does not come at all**, as you saw last week.\n\nFor checks that HTML does not know, such as “the delivery date is after today”: `input.setCustomValidity("...")` sets the message of the browser, and `setCustomValidity("")` clears it.\n\n**A check in the page is a comfort and not a protection.** Whoever opens F12 sends what they like. So the server or n8n always checks again.\n\nThe preview of this site is sealed for your safety, and forms in it do not send `submit`. That is why the example reads the form with a plain button. In the third practice you try the whole form in a file on your computer.'),
      `const form = document.querySelector("form");

function read(form) {
  const data = Object.fromEntries(new FormData(form));
  return { customer: data.customer.trim(), qty: Number(data.qty), urgent: "urgent" in data };
}

// in a file of yours: form.addEventListener("submit", (event) => { event.preventDefault(); ... });
document.querySelector("#check").addEventListener("click", () => {
  const phone = form.elements.phone;
  phone.setCustomValidity(/^05\\d{8}$/.test(phone.value) ? "" : "Ten digits that begin with 05");
  if (!form.reportValidity()) {
    document.querySelector("#result").textContent = "Not ready: " + phone.validationMessage;
    return;
  }
  document.querySelector("#result").textContent = JSON.stringify(read(form));
});

document.querySelector("#check").click();
console.log(document.querySelector("#result").textContent);     // → Not ready: Ten digits that begin with 05
form.elements.phone.value = "0500000001";
document.querySelector("#check").click();
console.log(document.querySelector("#result").textContent);     // → {"customer":"Sara","qty":3,"urgent":false}`,
      B('خانة دون `name`: تظهر وتُملأ، ولا تصل أبداً إلى `FormData`. وهذا أول ما تفحصه حين تنقص قيمة.', 'A box with no `name`: it shows, it is filled in, and it never gets to `FormData`. It is the first thing to check when a value is missing.'),
      { run: 'js', html: '<form><p><label>Customer <input name="customer" value="Sara " required></label></p><p><label>Mobile <input name="phone" value="123"></label></p><p><label>Quantity <input name="qty" type="number" min="1" value="3"></label></p><p><label><input name="urgent" type="checkbox"> Urgent</label></p><button type="button" id="check">Check</button></form><p id="result"></p>' }),
    L(B('بحث حي وترتيب بالعنوان', 'Live search, and sorting by the heading'),
      B('الآن تجمع ما تعلمته: حالة، ودالة ترسم، وحدثان.\n\n**البحث:** حدث `input` يضع النص في `state.search` ثم يرسم.\n\n**الترتيب:** ضع في كل عنوان زراً يحمل اسم الحقل: `<th><button data-sort="total">Total</button></th>`. والضغطة الأولى ترتب، والثانية على العنوان نفسه تعكس. وضع على `<th>` الخاصية `aria-sort="ascending"` أو `"descending"`، ليعرف قارئ الشاشة، وتضع لها سهماً من CSS.\n\n**ومتى تنتظر؟** إذا كان الرسم يبحث في مئات الصفوف، فلا تنتظر. وإذا كان كل حرف **يرسل طلباً إلى خادم**، فانتظر حتى يتوقف المستخدم عن الكتابة 300 جزء من الألف من الثانية. اسم هذه الطريقة **debounce**:\n\n```\nlet timer;\nfunction later() {\n  clearTimeout(timer);\n  timer = setTimeout(search, 300);\n}\n```\n\nكل حرف يلغي الموعد السابق ويضع موعداً جديداً، فلا يعمل إلا الأخير.\n\nوتغير الجدول لا يراه من يستعمل قارئ الشاشة. ضع عدد النتائج في عنصر عليه `role="status"`، فيُقرأ عند تغيره.',
        'Now you bring together what you learned: a state, a function that draws, and two events.\n\n**The search:** an `input` event puts the text in `state.search`, and draws.\n\n**The sorting:** put a button in each heading that carries the name of the field: `<th><button data-sort="total">Total</button></th>`. The first press sorts, and a second on the same heading turns it around. Put `aria-sort="ascending"` or `"descending"` on the `<th>`, so that a screen reader knows, and so you can give it an arrow in the CSS.\n\n**When do you wait?** If the drawing searches in some hundreds of rows, do not wait. If each letter **sends a request to a server**, wait until the user stops typing for 300 thousandths of a second. This way is called **debounce**:\n\n```\nlet timer;\nfunction later() {\n  clearTimeout(timer);\n  timer = setTimeout(search, 300);\n}\n```\n\nEach letter cancels the last appointment and makes a new one, so only the last one runs.\n\nWho uses a screen reader does not see the table change. Put the number of results in an element with `role="status"`, and it is read out when it changes.'),
      `const orders = [
  { customer: "Sara", total: 1200 }, { customer: "Omar", total: 450 },
  { customer: "Huda", total: 5100 }, { customer: "Samir", total: 90 },
];
const state = { search: "", sort: "customer", down: false };

function visible() {
  const text = state.search.trim().toLowerCase();
  const order = (a, b) => typeof a === "number" ? a - b : a.localeCompare(b);
  const rows = orders.filter((o) => o.customer.toLowerCase().includes(text))
    .sort((a, b) => order(a[state.sort], b[state.sort]));
  return state.down ? rows.reverse() : rows;
}

function render() {
  document.querySelector("#rows").replaceChildren(...visible().map((o) => {
    const tr = document.createElement("tr");
    for (const text of [o.customer, o.total]) tr.insertCell().textContent = text;
    return tr;
  }));
  document.querySelector("#count").textContent = visible().length + " of " + orders.length;
  for (const button of document.querySelectorAll("[data-sort]")) {
    const th = button.closest("th");
    if (button.dataset.sort === state.sort) th.setAttribute("aria-sort", state.down ? "descending" : "ascending");
    else th.removeAttribute("aria-sort");
  }
}

document.querySelector("#search").addEventListener("input", (event) => { state.search = event.target.value; render(); });
document.querySelector("thead").addEventListener("click", (event) => {
  const button = event.target.closest("[data-sort]");
  if (!button) return;
  state.down = state.sort === button.dataset.sort ? !state.down : false;
  state.sort = button.dataset.sort;
  render();
});

render();
const names = () => [...document.querySelectorAll("#rows tr")].map((tr) => tr.cells[0].textContent).join(" ");
console.log(names());                                            // → Huda Omar Samir Sara
document.querySelector('[data-sort="total"]').click();
document.querySelector('[data-sort="total"]').click();
console.log(names(), document.querySelector("[aria-sort]").getAttribute("aria-sort"));   // → Huda Sara Omar Samir descending`,
      B('وضع خانة البحث داخل ما يُرسم من جديد. مع كل حرف تُصنع خانة جديدة، فيخرج المؤشر منها. الخانة ثابتة في HTML، والصفوف وحدها تُرسم.', 'Putting the search box inside what is drawn again. Each letter makes a new box, and the cursor leaves it. The box is fixed in the HTML, and only the rows are drawn.'),
      { run: 'js', html: '<style>th button{font:inherit;border:0;background:none;cursor:pointer}[aria-sort=ascending] button::after{content:" ▲"}[aria-sort=descending] button::after{content:" ▼"}</style><label>Search <input id="search" type="search"></label> <span id="count" role="status"></span><table><thead><tr><th><button type="button" data-sort="customer">Customer</button></th><th><button type="button" data-sort="total">Total</button></th></tr></thead><tbody id="rows"></tbody></table>' }),
    L(B('اختيارات تبقى: localStorage', 'Choices that stay: localStorage'),
      B('أغلقت الصفحة وعدت، فضاع البحث والترتيب. `localStorage` دفتر صغير في المتصفح، خاص بالموقع، يبقى بعد الإغلاق:\n\n- `localStorage.setItem("filters", JSON.stringify(state))`\n- `localStorage.getItem("filters")` تعيد نصاً، أو `null` في أول مرة.\n\nيحفظ **نصوصاً فقط**، فتمر البيانات بـ JSON.\n\n**ثلاثة أشياء تتذكرها:**\n\n1. **قد يرفض.** في بعض أوضاع الخصوصية، وفي معاينة هذا الموقع، مجرد لمسه يرفع خطأ. فضعه في `try`، واجعل الصفحة تعمل دونه.\n2. **ما فيه قد يكون قديماً.** حفظت الشهر الماضي حقلاً حذفته اليوم. فخذ منه ما تعرفه فقط، وضع القيم المبدئية تحته.\n3. **ليس مكان الأسرار.** كل كود يعمل في صفحتك يقرؤه. لا كلمة مرور، ولا مفتاح، ولا بيانات عملاء.\n\nوهو في هذا المتصفح وحده. لن تراه على هاتفك.\n\n**وللفلاتر طريق أجمل: العنوان نفسه.** `?city=Riyadh&sort=total`. تقرؤه بـ `new URLSearchParams(location.search)`، ويرسل المستخدم الرابط إلى زميله فيرى ما يراه.',
        'You closed the page and came back, and the search and the sorting are gone. `localStorage` is a small notebook in the browser, for this site alone, that stays after closing:\n\n- `localStorage.setItem("filters", JSON.stringify(state))`\n- `localStorage.getItem("filters")` returns a text, or `null` the first time.\n\nIt keeps **only text**, so data goes through JSON.\n\n**Three things to remember:**\n\n1. **It may refuse.** In some privacy modes, and in the preview of this site, just touching it raises an error. So put it in a `try`, and let the page work without it.\n2. **What is in it may be old.** Last month you saved a field that you took out today. So take from it only what you know, with the defaults under it.\n3. **It is not a place for secrets.** All code that runs in your page reads it. No password, no key, no customer data.\n\nIt is in this browser alone. You will not see it on your phone.\n\n**For filters there is a nicer way: the address itself.** `?city=Riyadh&sort=total`. You read it with `new URLSearchParams(location.search)`, and the user sends the link to a colleague who sees the same thing.'),
      `const defaults = { search: "", sort: "customer", down: false };

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem("filters")) ?? {};
    const state = { ...defaults };
    for (const key of Object.keys(defaults)) {
      if (typeof saved[key] === typeof defaults[key]) state[key] = saved[key];
    }
    return state;
  } catch (error) {
    return { ...defaults };                 // refused, or a broken text
  }
}

function save(state) {
  try { localStorage.setItem("filters", JSON.stringify(state)); return true; }
  catch (error) { return false; }
}

console.log(load());
console.log("kept in this browser:", save({ ...defaults, sort: "total" }));   // false in the sealed preview

const params = new URLSearchParams("?city=Riyadh&sort=total&page=2");
console.log(params.get("city"), Number(params.get("page")), params.get("none"));   // → Riyadh 2 null
params.set("city", "مكة"); params.delete("page");
console.log("?" + params);`,
      B('`localStorage.setItem("x", state)` دون JSON يحفظ النص `"[object Object]"`، ولا تكتشف ذلك إلا عند القراءة.', '`localStorage.setItem("x", state)` with no JSON saves the text `"[object Object]"`, and you find out only when you read it.'),
      { run: 'js' })
  ],
  practice: [
    P('أضف زراً إلى صفحتك، واكتب `addEventListener("click", save())` بالقوسين، ثم احذفهما.', 'Add a button to your page, and write `addEventListener("click", save())` with the parentheses, then take them out.', 'في الأولى تعمل الدالة مع فتح الصفحة ولا تعمل بالضغط.', 'In the first, the function runs when the page opens and not when you press.'),
    P('شغّل مثال الدرس الثاني، واضغط أزرار الحذف في المعاينة.', 'Run the example of lesson 2, and press the delete buttons in the preview.', 'الصف يختفي كل مرة، بمستمع واحد.', 'The row goes away each time, with one listener.'),
    P('أنشئ `order.html` على جهازك، فيه نموذج و`submit` مع `preventDefault`، ويعرض البيانات في `<pre>` بـ `JSON.stringify(data, null, 2)`.', 'Make an `order.html` on your computer, with a form and a `submit` with `preventDefault`, that shows the data in a `<pre>` with `JSON.stringify(data, null, 2)`.',
      'جرّب الزر، ثم Enter داخل خانة. كلاهما يصل إلى دالتك، والصفحة لا تُحمل من جديد.', 'Try the button, and then Enter inside a box. Both get to your function, and the page does not load again.'),
    P('في الملف نفسه احذف `event.preventDefault()`، وأرسل، وانظر إلى العنوان.', 'In the same file take out `event.preventDefault()`, send, and look at the address.', 'الصفحة تُحمل من جديد، والقيم في العنوان بعد `?`. أعد السطر.', 'The page loads again, with the values in the address after a `?`. Put the line back.'),
    P('مرّ على صفحتك بمفتاح Tab وحده: ابحث، ورتب، واحذف.', 'Go through your page with the Tab key alone: search, sort, and delete.', 'كل شيء يعمل دون فأرة إذا استعملت `<button>`. وإذا علقت، فهناك `<div>` يتظاهر بأنه زر.', 'Everything works with no mouse if you used `<button>`. If you get stuck, there is a `<div>` that makes believe it is a button.'),
    P('في F12 افتح Application ثم Local Storage، وانظر إلى ما حفظته صفحتك.', 'In F12 open Application and then Local Storage, and look at what your page has saved.', 'المفتاح ونص JSON. عدّل النص ليصير خاطئاً، وحدّث: يجب أن تعمل الصفحة.', 'The key and the JSON text. Edit the text to break it, and reload: the page has to work.')
  ],
  drills: [
    JS(B('اكتب `press(state, field)`: ما يحدث للترتيب عند الضغط على عنوان. العنوان نفسه يعكس `down`. وعنوان جديد يصير هو `sort`، ويبدأ بـ `down: true` إذا كان `"total"` أو `"date"` (الأكبر أولاً)، و`false` لغيرهما. أعد حالة جديدة.', 'Write `press(state, field)`: what happens to the sorting when a heading is pressed. The same heading turns `down` around. A new heading becomes the `sort`, and starts with `down: true` if it is `"total"` or `"date"` (the biggest first), and `false` for others. Return a new state.'),
      'function press(state, field) {\n  state.sort = field;\n  return state;\n}\n',
      { test: 'const s = { sort: "customer", down: false, search: "a" };\nexpect(press(s, "customer"), { sort: "customer", down: true, search: "a" }, "the same heading");\nexpect(press(s, "total"), { sort: "total", down: true, search: "a" }, "total");\nexpect(press({ sort: "total", down: true }, "customer"), { sort: "customer", down: false }, "back to a text");\nexpect(s, { sort: "customer", down: false, search: "a" }, "the old state");' },
      [B('`{ ...state, sort: field, down: ... }`', '`{ ...state, sort: field, down: ... }`'), B('`["total", "date"].includes(field)`', '`["total", "date"].includes(field)`')],
      'function press(state, field) {\n  const down = state.sort === field ? !state.down : ["total", "date"].includes(field);\n  return { ...state, sort: field, down };\n}\n'),
    JS(B('اكتب `checkForm(data, today)`: `data` فيها نصوص من نموذج. تعيد كائن أخطاء، مفتاحه اسم الحقل: `customer` إذا كان فارغاً بعد حذف المسافات، و`qty` إذا لم يكن عدداً صحيحاً من 1 إلى 1000، و`delivery` (تاريخ مثل `"2026-10-05"`) إذا كان فارغاً أو قبل `today`. ولا أخطاء تعني `{}`. نص كل خطأ من عندك.', 'Write `checkForm(data, today)`: `data` has the texts of a form. It returns an object of errors by the name of the field: `customer` if it is empty without its spaces, `qty` if it is not a whole number from 1 to 1000, and `delivery` (a date such as `"2026-10-05"`) if it is empty or before `today`. No errors means `{}`. The text of each error is yours.'),
      'function checkForm(data, today) {\n  const errors = {};\n  return errors;\n}\n',
      { test: 'const keys = (d) => Object.keys(checkForm({ customer: "Sara", qty: "3", delivery: "2026-10-05", ...d }, "2026-10-05")).sort();\nexpect(keys({}), [], "all well, and today is allowed");\nexpect(keys({ customer: "  " }), ["customer"]);\nfor (const qty of ["", "0", "1001", "2.5", "x", "-1"]) expect(keys({ qty }), ["qty"], "qty " + JSON.stringify(qty));\nexpect(keys({ delivery: "2026-09-30" }), ["delivery"]);\nexpect(keys({ customer: "", qty: "", delivery: "" }), ["customer", "delivery", "qty"]);\nassert(Object.values(checkForm({ customer: "", qty: "", delivery: "" }, "2026-10-05")).every((t) => typeof t === "string" && t), "each error needs a text");' },
      [B('`Number.isInteger(Number(data.qty))`، والفارغ يصير 0 فيمسكه الحد الأدنى.', '`Number.isInteger(Number(data.qty))`; an empty one becomes 0, and the lower limit catches it.'), B('التواريخ بهذه الصورة تُقارن نصوصاً: `data.delivery < today`، والفارغ أصغر من كل نص.', 'Dates in this form compare as text: `data.delivery < today`, and an empty one is less than any text.')],
      'function checkForm(data, today) {\n  const errors = {};\n  if (!data.customer.trim()) errors.customer = "Write the name of the customer";\n  const qty = Number(data.qty);\n  if (!Number.isInteger(qty) || qty < 1 || qty > 1000) errors.qty = "A whole number from 1 to 1000";\n  if (data.delivery < today) errors.delivery = "Choose today or a later day";\n  return errors;\n}\n'),
    JS(B('اكتب `debounce(work, ms)`: تعيد دالة. كلما نوديت ألغت الموعد السابق ووضعت موعداً جديداً، فتعمل `work` مرة واحدة بعد آخر نداء، **وبقيم آخر نداء**.', 'Write `debounce(work, ms)`: it returns a function. Each time that one is called, it cancels the last appointment and makes a new one, so `work` runs once after the last call, **with the values of the last call**.'),
      'function debounce(work, ms) {\n  return (...values) => setTimeout(() => work(...values), ms);\n}\n',
      { test: 'const calls = [];\nconst search = debounce((text) => calls.push(text), 30);\nsearch("s"); search("sa"); search("sar");\nexpect(calls, [], "nothing at once");\nawait new Promise((done) => setTimeout(done, 90));\nexpect(calls, ["sar"], "one call, with the last text");\nsearch("x");\nawait new Promise((done) => setTimeout(done, 90));\nexpect(calls, ["sar", "x"], "and it works again");' },
      [B('المتغير `timer` يعلن في `debounce`، خارج الدالة التي تعيدها.', 'The name `timer` is declared in `debounce`, outside of the function that you return.'), B('`clearTimeout(timer)` ثم `timer = setTimeout(...)`.', '`clearTimeout(timer)` and then `timer = setTimeout(...)`.')],
      'function debounce(work, ms) {\n  let timer;\n  return (...values) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => work(...values), ms);\n  };\n}\n'),
    JS(B('اكتب `restore(text, defaults)`: `text` ما أعادته `localStorage.getItem`. تعيد `defaults` ومعها القيم المحفوظة، بشرط أن يكون المفتاح في `defaults` ونوعه مثل نوعه هناك. وأي نص خاطئ أو `null` يعطي `defaults` كما هي.', 'Write `restore(text, defaults)`: `text` is what `localStorage.getItem` returned. It returns the `defaults` with the saved values over them, but only for a key that is in `defaults` and has the same type as it has there. Any wrong text or `null` gives the `defaults` as they are.'),
      'function restore(text, defaults) {\n  return { ...defaults, ...JSON.parse(text) };\n}\n',
      { test: 'const d = { search: "", down: false, page: 1 };\nexpect(restore(\'{"search":"sa","down":true}\', d), { search: "sa", down: true, page: 1 }, "saved values");\nexpect(restore(\'{"page":"9","old":5}\', d), d, "another type, and an old key");\nfor (const bad of [null, "", "{broken", "5", "null", "[1]"]) expect(restore(bad, d), d, String(bad));' },
      [B('`JSON.parse(null)` تعيد `null`، و`JSON.parse("")` ترفع خطأ. كلاهما يجب أن يمر.', '`JSON.parse(null)` returns `null`, and `JSON.parse("")` raises an error. Both have to pass.'), B('مرّ على مفاتيح `defaults` لا على مفاتيح المحفوظ.', 'Go over the keys of `defaults`, and not of what was saved.')],
      'function restore(text, defaults) {\n  let saved = null;\n  try { saved = JSON.parse(text); } catch (error) { /* a broken text: use the defaults */ }\n  const state = { ...defaults };\n  for (const key of Object.keys(defaults)) {\n    if (typeof saved?.[key] === typeof defaults[key]) state[key] = saved[key];\n  }\n  return state;\n}\n'),
    JS(B('اكتب `toQuery(state)`: نص للعنوان من الحالة، يبدأ بـ `?`، وفيه المفاتيح التي لها قيمة فقط (لا الفارغ ولا `false` ولا `null`). وإذا لم يبق شيء فالناتج نص فارغ. استعمل `URLSearchParams` لتعمل العربية والمسافات.', 'Write `toQuery(state)`: a text for the address from the state, that begins with `?` and has only the keys with a value (not an empty one, `false` or `null`). If nothing is left, the result is an empty text. Use `URLSearchParams`, so that Arabic and spaces work.'),
      'function toQuery(state) {\n  return "?" + Object.keys(state).join("&");\n}\n',
      { test: 'expect(toQuery({ search: "Al Noor & Co", city: "", sort: "total", down: false }), "?search=Al+Noor+%26+Co&sort=total");\nexpect(toQuery({ search: "", down: false, city: null }), "");\nexpect(new URLSearchParams(toQuery({ city: "\\u0645\\u0643\\u0629" })).get("city"), "\\u0645\\u0643\\u0629", "Arabic goes and comes back");' },
      [B('`Object.entries(state).filter(([, value]) => value)`', '`Object.entries(state).filter(([, value]) => value)`'), B('`new URLSearchParams(pairs).toString()`', '`new URLSearchParams(pairs).toString()`')],
      'function toQuery(state) {\n  const pairs = Object.entries(state).filter(([, value]) => value);\n  const text = new URLSearchParams(pairs).toString();\n  return text ? "?" + text : "";\n}\n')
  ],
  code: [
    C(B('نموذج كامل: للتجربة في ملف على جهازك', 'A whole form: to try in a file on your computer'), `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>New order</title>
<form id="order">
  <p><label>Customer <input name="customer" required></label></p>
  <p><label>Quantity <input name="qty" type="number" min="1" max="1000" value="1" required></label></p>
  <p><label><input name="urgent" type="checkbox"> Urgent</label></p>
  <button>Save</button>
  <p id="message" role="status"></p>
</form>
<script>
const form = document.querySelector("#order");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();                                   // stay on the page
  const data = Object.fromEntries(new FormData(form));
  const order = { customer: data.customer.trim(), qty: Number(data.qty), urgent: "urgent" in data };
  if (!order.customer) { message.textContent = "Write the name of the customer"; return; }
  message.textContent = "Ready to send: " + JSON.stringify(order);
  form.reset();
  form.elements.customer.focus();                           // ready for the next one
});
</script>
</html>`, { lang: 'html' }),
    C(B('سؤال قبل الحذف، وتراجع بعده', 'A question before deleting, and an undo after it'), `let orders = [{ id: 7, customer: "Sara" }, { id: 8, customer: "Omar" }];
let removed = null;
const bar = document.querySelector("#bar");

function render() {
  document.querySelector("#list").textContent = orders.map((o) => o.customer).join(", ") || "(none)";
  bar.hidden = !removed;
  if (removed) bar.querySelector("span").textContent = "Deleted " + removed.order.customer;
}

function remove(id) {                       // no question, but a way back: kinder than confirm()
  const place = orders.findIndex((o) => o.id === id);
  if (place < 0) return;
  removed = { order: orders[place], place };
  orders = orders.toSpliced(place, 1);
  render();
}

bar.querySelector("button").addEventListener("click", () => {
  orders = orders.toSpliced(removed.place, 0, removed.order);
  removed = null;
  render();
});

document.querySelector("#delete").addEventListener("click", () => remove(7));
render();
remove(7);
console.log(document.querySelector("#list").textContent, bar.hidden);     // → Omar false
bar.querySelector("button").click();
console.log(document.querySelector("#list").textContent, bar.hidden);     // → Sara, Omar true`, { run: 'js', html: '<p id="list"></p><button type="button" id="delete">Delete Sara</button><p id="bar" hidden><span></span> <button type="button">Undo</button></p>' })
  ],
  words: [
    W('event', 'شيء حدث في الصفحة، مثل ضغطة أو كتابة', 'something that happened in the page, like a press or some typing', 'The click event gets to the table.'),
    W('listener', 'دالة تنتظر حدثاً', 'a function that waits for an event', 'Add one listener to the table body.'),
    W('to prevent', 'أن تمنع شيئاً من الحدوث', 'to stop something from happening', 'Prevent the default sending of the form.'),
    W('debounce', 'أن تنتظر حتى يتوقف المستخدم ثم تعمل مرة واحدة', 'to wait until the user stops, and then run once', 'Debounce the search before calling the server.'),
    W('ascending', 'من الصغير إلى الكبير', 'from the small to the big', 'Sort the names in ascending order.'),
    W('descending', 'من الكبير إلى الصغير', 'from the big to the small', 'Sort the totals in descending order.')
  ],
  read: [
    R('MDN: Introduction to events', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events', 'المستمع والحدث، ولماذا يصعد.', 'The listener, the event, and why it goes up.'),
    R('MDN: Window.localStorage', 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage', 'ماذا يحفظ، ومتى يرفض.', 'What it keeps, and when it refuses.')
  ],
  challenge: B('أضف إلى صفحة أمس: بحثاً حياً، وترتيباً بالعناوين، وزر حذف مع تراجع، وحفظ الاختيارات. ثم افتح ملف HTML على هاتفك أو صغّر النافذة، وجرّب كل ميزة بإصبع واحدة. ما الذي كان أصعب من الفأرة؟ أصلحه.',
    'Add to yesterday’s page: a live search, sorting by the headings, a delete button with an undo, and choices that are kept. Then open the HTML file on your phone or make the window small, and try each feature with one finger. What was harder than with a mouse? Repair it.'),
  quiz: [
    Q(B('كتبت `button.addEventListener("click", save())`. ماذا يحدث؟', 'You wrote `button.addEventListener("click", save())`. What happens?'), [B('تعمل `save` الآن، ولا تعمل بالضغط', '`save` runs now, and not at a press'), B('تعمل `save` مع كل ضغطة كما تريد', '`save` runs at each press, as you want'), B('تعمل `save` مرتين مع كل ضغطة', '`save` runs twice at each press'), B('يرفض المتصفح الصفحة كلها بخطأ', 'The browser refuses the whole page')], B('القوسان نداء. وما مُرر هو ناتج الدالة، وغالباً `undefined`.', 'The parentheses are a call. What is passed is the result of the function, mostly `undefined`.')),
    Q(B('لماذا مستمع واحد على `<tbody>` أفضل من مستمع على كل زر؟', 'Why is one listener on the `<tbody>` better than one on each button?'), [B('الصفوف تُرسم من جديد فتضيع مستمعاتها', 'The rows are drawn again and lose theirs'), B('الأزرار داخل الجداول لا تقبل مستمعاً', 'Buttons in a table do not take a listener'), B('الحدث لا يصل إلى الزر نفسه أبداً', 'An event never gets to the button itself'), B('المتصفح يسمح بمستمع واحد للصفحة', 'The browser allows one listener for a page')], B('والحدث يصعد إلى `<tbody>` من أي صف، قديم أو جديد.', 'The event goes up to the `<tbody>` from any row, old or new.')),
    Q(B('زر الحذف لا يحذف، ولا خطأ في Console. السطر: `orders.filter((o) => o.id !== row.dataset.id)`. ما السبب؟', 'The delete button deletes nothing, with no error in the Console. The line: `orders.filter((o) => o.id !== row.dataset.id)`. What is the cause?'), [B('`dataset.id` نص والرقم عدد', '`dataset.id` is text, `o.id` a number'), B('`filter` لا تحذف من القوائم', '`filter` does not take items out'), B('`dataset` لا تعمل داخل الجداول', '`dataset` does not work in a table'), B('يجب أن تكون العلامة `==` هنا', 'The sign here should be `==`')], B('العدد 8 لا يساوي النص `"8"` مع `!==`، فيبقى الكل. حوّل بـ `Number`.', 'The number 8 is not equal to the text `"8"` with `!==`, so all of them stay. Turn it with `Number`.')),
    Q(B('إلى أي حدث تستمع لإرسال نموذج؟', 'Which event do you listen for to send a form?'), [B('`submit` على النموذج', '`submit` on the form'), B('`click` على الزر', '`click` on the button'), B('`change` على كل خانة', '`change` on each box'), B('`keydown` لمفتاح Enter', '`keydown` for the Enter key')], B('يأتي من الزر ومن Enter، وبعد أن يفحص المتصفح الخانات.', 'It comes from the button and from Enter, and after the browser has checked the boxes.')),
    Q(B('فحصت الكمية في JavaScript قبل الإرسال. هل يحتاج n8n إلى فحصها أيضاً؟', 'You checked the quantity in JavaScript before sending. Does n8n need to check it too?'), [B('نعم، فأي شخص يستطيع إرسال ما يريد', 'Yes, anybody can send what they like'), B('لا، الفحص مرتين يبطئ الإرسال', 'No, two checks slow the sending down'), B('لا، إذا كانت الخانة `type="number"`', 'No, if the box is a `type="number"`'), B('نعم، لأن JavaScript تخطئ في الأعداد', 'Yes, as JavaScript gets numbers wrong')], B('الصفحة على جهازه هو، ويغيرها من F12 أو يرسل دونها.', 'The page is on their machine, and they can change it in F12 or send without it.')),
    Q(B('أي شيء لا يوضع في `localStorage`؟', 'What does not go in `localStorage`?'), [B('مفتاح خدمة أو كلمة مرور', 'A service key or a password'), B('اللون الذي اختاره المستخدم', 'The colour the user picked'), B('آخر ترتيب للجدول', 'The last sorting of the table'), B('اللغة المختارة', 'The chosen language')], B('كل كود في الصفحة يقرؤه، ومنه ما يدخل من ثغرة أو إضافة.', 'All code in the page reads it, and so does what gets in through a hole or an extension.')),
    T(B('ما السطر الذي يمنع الصفحة من إعادة التحميل عند إرسال النموذج؟ `event.___()`', 'Which line keeps the page from loading again when the form is sent? `event.___()`'), ['preventDefault', 'preventDefault()', 'event.preventDefault()', 'event.preventDefault();'], B('وهو أول سطر في الدالة، حتى يعمل ولو وقع خطأ بعده.', 'It is the first line of the function, so that it works even if an error comes after it.')),
    T(B('ما الدالة التي تصعد من عنصر حتى تجد ما يطابق محدداً؟', 'Which function goes up from an element until it finds what matches a selector?'), ['closest', 'closest()', '.closest', '.closest()'], B('تبدأ بالعنصر نفسه، ثم أبيه، وهكذا، وتعيد `null` إذا لم تجد.', 'It starts with the element itself, then its parent, and so on, and returns `null` if there is none.')),
    O(B('كتب المستخدم `s` ثم `a` ثم `r` بسرعة، والبحث بـ debounce 300. رتّب.', 'The user typed `s`, `a`, `r` quickly, with a debounce of 300 on the search. Put in order.'), [B('الحرف `s` يضع موعداً', 'The letter `s` makes an appointment'), B('الحرف `a` يلغيه ويضع آخر', 'The letter `a` cancels it and makes another'), B('الحرف `r` يلغيه ويضع آخر', 'The letter `r` cancels that and makes another'), B('تمر 300 جزء دون كتابة', '300 thousandths go by with no typing'), B('يُرسل طلب واحد عن `sar`', 'One request goes out for `sar`')], B('ثلاثة أحرف وطلب واحد. ودون ذلك ثلاثة طلبات، وقد يصل الأول أخيراً.', 'Three letters and one request. Without it there are three requests, and the first may come back last.'))
  ]
};
