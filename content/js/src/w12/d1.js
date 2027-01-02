// JavaScript week 12, day 1 — the page in the hands of JavaScript: the tree, finding an element (and not finding it), text, properties and data-, classes instead of styles, and where a thing is on the screen.
// Checked 2027-01-02 in Edge.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الصفحة في يد JavaScript', 'The page in the hands of JavaScript'),
  goal: B('تعرف الفرق بين الملف والشجرة، وتجد أي عنصر أو تفهم لماذا لم تجده، وتغيّر النص والخصائص، وتترك الشكل لـCSS، وتعرف أين يقف كل شيء على الشاشة.',
        'You know the file from the tree, find any element or understand why you did not, change text and properties, leave the look to CSS, and know where each thing stands on the screen.'),
  learn: [
    L(B('الصفحة شجرة من الكائنات', 'The page is a tree of objects'),
      B('كتبت HTML نصاً. قرأه المتصفح مرة واحدة، وبنى منه في الذاكرة **شجرة كائنات** اسمها DOM. ما تراه على الشاشة هو الشجرة، لا الملف.\n\n```text\nbody\n├─ h1            "Orders"\n└─ ul\n    ├─ li        "1041"\n    └─ li        "1042"\n```\n\nكل عنصر كائن مثل الكائنات التي عرفتها في الأسبوع الخامس: له خصائص تقرؤها وتغيّرها. غيّر واحدة، **وتتغير الشاشة في الحال**.\n\n| الكلمة | من هو؟ | كيف تصل إليه |\n|---|---|---|\n| الأب | ما يحيط بالعنصر | `el.parentElement` |\n| الأبناء | ما في داخله مباشرة | `el.children` |\n| الأخ التالي | الذي بعده عند الأب نفسه | `el.nextElementSibling` |\n\nوالبداية دائماً من `document`.\n\n**الملف والشجرة شيئان.** «عرض مصدر الصفحة» يُظهر الملف كما وصل. و`Elements` في أدوات المطور تُظهر الشجرة **الآن**. إن بنى JavaScript القائمة فلن تجدها في الملف، وستجدها في `Elements`.\n\n**وبين العناصر نصوص أيضاً.** المسافة والسطر الجديد بين وسمين «عقدة نص» في الشجرة. لذلك استخدم الأسماء التي فيها كلمة `Element` و`children`. أما `childNodes` و`nextSibling` فتعطيك تلك المسافات.',
        'You wrote HTML as text. The browser read it once, and built from it a **tree of objects** in memory, called the DOM. What you see on the screen is the tree, and not the file.\n\n```text\nbody\n├─ h1            "Orders"\n└─ ul\n    ├─ li        "1041"\n    └─ li        "1042"\n```\n\nEach element is an object like those of week five: it has properties that you read and change. Change one, **and the screen changes at once**.\n\n| The word | Who is it? | How you get to it |\n|---|---|---|\n| the parent | what is around the element | `el.parentElement` |\n| the children | what is directly in it | `el.children` |\n| the next sibling | the one after it, with the same parent | `el.nextElementSibling` |\n\nAnd you always start from `document`.\n\n**The file and the tree are two things.** “View page source” shows the file as it came. `Elements` in the developer tools shows the tree **as it is now**. If JavaScript built the list, you do not find it in the file, and you do find it in `Elements`.\n\n**And there is text between the elements too.** The space and the new line between two tags are a “text node” in the tree. So use the names with the word `Element` in them, and `children`. `childNodes` and `nextSibling` give you those spaces.'),
      `<h1>Orders</h1>
<ul>
  <li>1041</li>
  <li>1042</li>
</ul>

<script>
  const list = document.querySelector("ul");
  console.log("parent:", list.parentElement.tagName, "| before it:", list.previousElementSibling.tagName);
  console.log("children:", list.children.length, "| with the spaces:", list.childNodes.length);

  // change the object, and the page follows
  list.lastElementChild.textContent = "1042, paid";
  console.log([...list.children].map(li => li.textContent));

  // walk down the tree
  const draw = (el, depth = 0) => {
    console.log("  ".repeat(depth) + el.tagName.toLowerCase());
    for (const child of el.children) draw(child, depth + 1);
  };
  draw(list);
</script>`,
      B('فتحت «مصدر الصفحة» لتعرف لماذا القائمة فارغة، ووجدت `<ul></ul>`، فظننت أن الخادم أخطأ. القائمة يبنيها JavaScript، وكان الخطأ في الكونسول. انظر إلى `Elements` أولاً.', 'You opened the “page source” to see why the list is empty, found `<ul></ul>`, and thought the server was wrong. JavaScript builds the list, and the error was in the console. Look at `Elements` first.'), { run: 'html' }),
    L(B('أجد العنصر، أو لا أجده', 'I find the element, or I do not'),
      B('أداتان تكفيان، وتأخذان محدِّدات CSS التي تعرفها:\n\n```js\nconst total = document.querySelector("#total");       // the first one, or null\nconst rows  = document.querySelectorAll(".order");    // all of them, maybe none\n```\n\n**لا شيء مطابق؟** الأولى تعيد `null`، والثانية قائمة فارغة بلا خطأ. ومن `null` يأتي أشهر سطر أحمر في المتصفح:\n\n```text\nTypeError: Cannot set properties of null (setting \'textContent\')\n```\n\nمعناه: **لم أجد العنصر**. ثلاثة أسباب:\n\n1. خطأ في المحدِّد: `total` بدل `#total`.\n2. السكربت اشتغل **قبل** أن يُبنى العنصر. ضع `defer`: ‏`<script src="app.js" defer></script>`.\n3. العنصر في صفحة أخرى، والملف نفسه يعمل في الصفحتين.\n\n**النتيجة ليست مصفوفة.** فيها `forEach` و`length`، وليس فيها `map` ولا `filter`. حوّلها: `[...rows]`.\n\n**وابحث داخل جزء:** كل عنصر له الأداتان أيضاً. ‏`card.querySelector(".price")` تبحث في هذه البطاقة وحدها.\n\n**وإلى الأعلى:** ‏`closest` تصعد من العنصر نفسه إلى أول أب يطابق:\n\n```js\nconst card = button.closest(".card");     // the card around this button\n```\n\nستكتبها كل يوم: ضُغط زر داخل بطاقة، فأي بطاقة هي؟\n\n**اسم للشكل واسم للبرنامج.** إن بحثت بـ`.btn-brown` ثم غيّر المصمم اللون، توقف برنامجك. للبرنامج `id` أو خاصية `data-`، مثل `[data-do="remove"]`.',
        'Two tools are enough, and they take the CSS selectors that you know:\n\n```js\nconst total = document.querySelector("#total");       // the first one, or null\nconst rows  = document.querySelectorAll(".order");    // all of them, maybe none\n```\n\n**Nothing fits?** The first returns `null`, and the second an empty list, without an error. And from `null` comes the best known red line of the browser:\n\n```text\nTypeError: Cannot set properties of null (setting \'textContent\')\n```\n\nIt means: **I did not find the element**. Three reasons:\n\n1. A mistake in the selector: `total` and not `#total`.\n2. The script ran **before** the element was built. Write `defer`: `<script src="app.js" defer></script>`.\n3. The element is on another page, and the same file works on both.\n\n**The result is not an array.** It has `forEach` and `length`, and no `map` or `filter`. Turn it into one: `[...rows]`.\n\n**And search in a part:** each element has both tools too. `card.querySelector(".price")` looks only in this card.\n\n**And upwards:** `closest` goes up, from the element itself to the first parent that fits:\n\n```js\nconst card = button.closest(".card");     // the card around this button\n```\n\nYou will write it every day: a button in a card was pressed, so which card is it?\n\n**One name for the look, one for the program.** If you search for `.btn-brown` and the designer changes the colour, your program stops. For the program use an `id` or a `data-` attribute, such as `[data-do="remove"]`.'),
      `<section class="card" data-id="7"><h3>House blend</h3><b class="price">25</b> <button>Add</button></section>
<section class="card" data-id="9"><h3>Decaf</h3><b class="price">28</b> <button>Add</button></section>

<script>
  const prices = document.querySelectorAll(".price");
  console.log("found", prices.length, "| is it an array?", Array.isArray(prices), "| has map?", "map" in prices);
  console.log("sum:", [...prices].map(el => Number(el.textContent)).reduce((a, b) => a + b, 0));

  const button = document.querySelectorAll("button")[1];
  const card = button.closest(".card");
  console.log("this button is in card", card.dataset.id, "|", card.querySelector("h3").textContent);

  console.log("no such thing:", document.querySelector("#total"), "|", document.querySelectorAll("#total").length);
  try { document.querySelector("#total").textContent = "53"; }
  catch (e) { console.log(e.message); }
</script>`,
      B('وضعت `if (el) …` حول كل سطر حتى تختفي الأخطاء الحمراء. ثم غيّر أحدهم `id`، فتوقف الحساب بصمت أسبوعاً. ما لا تقوم الصفحة بدونه: دعه يصرخ.', 'You put an `if (el) …` around each line so that the red errors go away. Then somebody changed an `id`, and the sum stopped in silence for a week. If the page cannot do without it, let it shout.'), { run: 'html' }),
    L(B('النص والخصائص و`data-`', 'Text, properties and `data-`'),
      B('**النص:**\n\n```js\ntitle.textContent = "3 orders";\n```\n\nيضع ما أعطيته **كما هو**. لو كان فيه `<b>` ظهر `<b>` مكتوباً. هذا هو الآمن، وغداً ترى ما يحدث بغيره.\n\n**خصائص العنصر** صارت خصائص للكائن، وبأنواعها:\n\n| في HTML | في JavaScript | النوع |\n|---|---|---|\n| `<input value="2">` | `input.value` | **نص** دائماً |\n| `<input type="checkbox" checked>` | `box.checked` | `true` أو `false` |\n| `<button disabled>` | `button.disabled = true` | `true` أو `false` |\n| `<p hidden>` | `p.hidden = false` | `true` أو `false` |\n| `<a href="/order">` | `a.href` | الرابط **كاملاً** |\n\nوما ليس له خاصية، مثل `aria-`: ‏`el.setAttribute("aria-expanded", "true")` و`getAttribute`.\n\n**ما كُتب وما هو الآن.** ‏`getAttribute("value")` تعطي ما في HTML: القيمة الأولى. و`input.value` ما كتبه الزائر الآن. تريد الثانية.\n\n**ومعلومة تخصك أنت؟** رقم الطلب على صفّه. اكتبها بخاصية تبدأ بـ`data-`:\n\n```html\n<li data-order-id="1042" data-paid="false">…</li>\n```\n\n```js\nli.dataset.orderId      // "1042": the dash becomes a capital letter\nli.dataset.paid         // "false": a text, and a text is true in an if\n```\n\n**كل ما في `dataset` نص.** قارن بالنص: `li.dataset.paid === "true"`. وحوّل الرقم بـ`Number`.\n\nضع هناك **الرقم المعرّف** فقط، لا السعر ولا الطلب كله. البيانات مكانها في JavaScript، والرقم هو الطريق إليها.',
        '**The text:**\n\n```js\ntitle.textContent = "3 orders";\n```\n\nIt puts in what you give it, **as it is**. If there is a `<b>` in it, a `<b>` is seen as text. This is the safe way, and tomorrow you see what happens with the other one.\n\n**The attributes of an element** have become properties of the object, with their types:\n\n| In HTML | In JavaScript | The type |\n|---|---|---|\n| `<input value="2">` | `input.value` | always a **text** |\n| `<input type="checkbox" checked>` | `box.checked` | `true` or `false` |\n| `<button disabled>` | `button.disabled = true` | `true` or `false` |\n| `<p hidden>` | `p.hidden = false` | `true` or `false` |\n| `<a href="/order">` | `a.href` | the **whole** address |\n\nAnd for what has no property, such as `aria-`: `el.setAttribute("aria-expanded", "true")`, and `getAttribute`.\n\n**What was written, and what is now.** `getAttribute("value")` gives what the HTML says: the first value. `input.value` is what the visitor has typed by now. You want the second.\n\n**And something of your own?** The number of an order, on its row. Write it in an attribute that begins with `data-`:\n\n```html\n<li data-order-id="1042" data-paid="false">…</li>\n```\n\n```js\nli.dataset.orderId      // "1042": the dash becomes a capital letter\nli.dataset.paid         // "false": a text, and a text is true in an if\n```\n\n**All that is in `dataset` is text.** Compare it as text: `li.dataset.paid === "true"`. And turn a number into one with `Number`.\n\nPut only the **id** there, and not the price or the whole order. The data live in JavaScript, and the id is the way to them.'),
      `<ul><li data-order-id="1042" data-paid="false">Order 1042</li></ul>
<label>Bags <input value="2"></label>

<script>
  const li = document.querySelector("li"), input = document.querySelector("input");

  input.value = "5";                      // as if a visitor typed it
  console.log("now:", input.value, "| in the HTML:", input.getAttribute("value"), "| type:", typeof input.value);
  console.log("2 bags more:", input.value + 2, "| and as a number:", Number(input.value) + 2);

  console.log("id:", li.dataset.orderId, "| paid:", li.dataset.paid);
  if (li.dataset.paid) console.log("the if says: paid!   (any text that is not empty is true)");
  console.log("compared as text:", li.dataset.paid === "true");

  li.textContent = "Order <b>1042</b>";
  console.log("bold elements in it:", li.querySelectorAll("b").length, "| text:", li.textContent);
</script>`,
      B('‏`if (row.dataset.paid)` على كل الطلبات، فظهرت كلها مدفوعة، وشُحنت ثلاثة لم يُدفع ثمنها. ‏`"false"` نص غير فارغ، فهو صحيح في `if`.', '`if (row.dataset.paid)` on every order: all showed as paid, and three went out that nobody had paid for. `"false"` is a text that is not empty, so in an `if` it is true.'), { run: 'html' }),
    L(B('الشكل لـCSS، والقرار لـJavaScript', 'The look is for CSS, the decision for JavaScript'),
      B('الطلب تأخر ويجب أن يُحمَّر. طريقتان:\n\n```js\nrow.style.color = "#b3261e";            // the look is now in two files\nrow.classList.add("late");              // the decision here, the look in the CSS\n```\n\nاختر الثانية. غداً يريد سامي لوناً آخر وخطاً عريضاً: سطر في ملف CSS، ولا تلمس البرنامج. والوضع الليلي يعمل كما كان.\n\n| | |\n|---|---|\n| `classList.add("late")` | أضفه. إن كان موجوداً فلا شيء |\n| `classList.remove("late")` | احذفه |\n| `classList.toggle("open")` | اقلبه: إن وُجد حُذف، وإلا أُضيف |\n| `classList.toggle("late", days > 2)` | **موجود إن كان الشرط صحيحاً، وإلا لا** |\n| `classList.contains("late")` | هل هو موجود؟ |\n\nالرابعة أنفعها. تكتب الشرط مرة واحدة، وتصح الحالتان. من يكتب `if … add` وينسى `else … remove` يبقى الطلب أحمر بعد أن يصل.\n\n**حالة يجب أن يسمعها القارئ أيضاً؟** قائمة مفتوحة، خيار مختار. لها خصائص `aria-`، ونلوّن منها مباشرة، فلا يفترق ما يُرى عما يُسمع:\n\n```css\nbutton[aria-pressed="true"] { background: var(--brand); color: white; }\n```\n\n**ومتى `style`؟** لقيمة **محسوبة** لا يعرفها CSS مسبقاً: عرض شريط التقدم. والأنظف أن تعطيه رقماً:\n\n```js\nbar.style.setProperty("--done", "70%");     // the CSS says: width: var(--done)\n```',
        'An order is late and has to become red. There are two ways:\n\n```js\nrow.style.color = "#b3261e";            // the look is now in two files\nrow.classList.add("late");              // the decision here, the look in the CSS\n```\n\nChoose the second. Tomorrow Sami wants another colour and bold letters: one line in the CSS, and you do not touch the program. And the dark mode works as it did.\n\n| | |\n|---|---|\n| `classList.add("late")` | add it. If it is there, nothing happens |\n| `classList.remove("late")` | take it away |\n| `classList.toggle("open")` | turn it: if it is there it goes, if not it comes |\n| `classList.toggle("late", days > 2)` | **there if the condition is true, and not there if it is false** |\n| `classList.contains("late")` | is it there? |\n\nThe fourth is the most useful. You write the condition once, and both cases are right. Those who write `if … add` and forget the `else … remove` keep an order red after it has arrived.\n\n**A state that a screen reader has to tell too?** An open menu, a chosen option. They have `aria-` attributes, and we take the colour right from them, so that what is seen and what is heard never differ:\n\n```css\nbutton[aria-pressed="true"] { background: var(--brand); color: white; }\n```\n\n**And when `style`?** For a value that was **worked out**, and that the CSS cannot know: how wide a progress bar is. It is cleanest to give it only a number:\n\n```js\nbar.style.setProperty("--done", "70%");     // the CSS says: width: var(--done)\n```'),
      `<style>
  .late { color: #b3261e; font-weight: bold; }
  .bar { width: 200px; background: #eee; }
  .bar i { display: block; height: 10px; width: var(--done); background: #704214; }
  button[aria-pressed="true"] { background: #704214; color: white; }
</style>
<ul><li data-days="1">1041</li><li data-days="4">1042</li><li data-days="3">1043</li></ul>
<div class="bar"><i></i></div><br>
<button aria-pressed="false">Only late</button>

<script>
  const rows = [...document.querySelectorAll("li")], bar = document.querySelector(".bar i"), button = document.querySelector("button");
  const paint = () => rows.forEach(li => li.classList.toggle("late", Number(li.dataset.days) > 2));

  paint();
  console.log("late:", rows.filter(li => li.classList.contains("late")).map(li => li.textContent));
  rows[1].dataset.days = "0";                 // it arrived
  paint();                                    // the same line takes the red away
  console.log("late:", rows.filter(li => li.classList.contains("late")).map(li => li.textContent));

  bar.style.setProperty("--done", Math.round(2 / 3 * 100) + "%");
  console.log("the bar:", Math.round(bar.getBoundingClientRect().width), "of 200");
  button.setAttribute("aria-pressed", "true");
  console.log("the button:", getComputedStyle(button).backgroundColor);
</script>`,
      B('كتبت `el.className = "late"` لتضيف كلاساً، فمسحت كل كلاسات العنصر، وطارت البطاقة من مكانها. ‏`className` تستبدل كل شيء، و`classList.add` تضيف.', 'You wrote `el.className = "late"` to add a class. It wiped out all the others, and the card lost its place. `className` replaces everything, and `classList.add` adds.'), { run: 'html' }),
    L(B('أين هو على الشاشة؟', 'Where is it on the screen?'),
      B('تريد تلميحاً فوق الزر، أو خطاً من بطاقة إلى أخرى، أو أن تعرف: هل يرى الزائر هذا الآن؟ اسأل العنصر عن صندوقه:\n\n```js\nconst r = button.getBoundingClientRect();\nr.left, r.top, r.right, r.bottom, r.width, r.height\n```\n\nالأرقام بالبكسل **من الزاوية العليا اليسرى للنافذة**. وفيها ما يخالف الرياضيات التي درستها:\n\n```text\n(0,0) ───────────► x\n  │\n  │      ┌────────┐ top 40\n  │      │ button │\n  ▼      └────────┘ bottom 80\n  y                          y grows DOWN\n```\n\n**‏y تزيد إلى الأسفل.** «أعلى بعشرة» تعني `top - 10`. ومن ينسى يضع التلميح تحت الزر.\n\n**والمنتصف** هو البداية مع نصف المقاس:\n\n```js\nconst x = r.left + r.width / 2, y = r.top + r.height / 2;\n```\n\nللتوسيط فوق شيء: ضع منتصف التلميح عند منتصف الزر، أي `left = x - tip.width / 2`.\n\n**من النافذة، لا من الصفحة.** مرّر 300 بكسل إلى الأسفل، وتنقص `top` بمقدار 300، وقد تصير سالبة. للمكان في الصفحة كلها: `r.top + scrollY`.\n\n**هل يُرى الآن؟** ‏`r.bottom > 0 && r.top < innerHeight`. ولإظهاره: `el.scrollIntoView({ block: "center" })`.\n\n**متى لا تقيس؟** حين يقدر CSS وحده: التوسيط، والالتصاق، والزاوية. القياس لما لا يعرفه إلا وقت التشغيل. وقِس **بعد** أن يظهر العنصر: المخفي كل أرقامه صفر.',
        'You want a hint above a button, or a line from one card to another, or to know: does the visitor see this now? Ask the element for its box:\n\n```js\nconst r = button.getBoundingClientRect();\nr.left, r.top, r.right, r.bottom, r.width, r.height\n```\n\nThe numbers are pixels **from the top left corner of the window**. And one thing is not as in the mathematics of your school:\n\n```text\n(0,0) ───────────► x\n  │\n  │      ┌────────┐ top 40\n  │      │ button │\n  ▼      └────────┘ bottom 80\n  y                          y grows DOWN\n```\n\n**y gets larger downwards.** “Ten higher” is `top - 10`. Those who forget it put the hint below the button.\n\n**And the middle** is the start with half of the size:\n\n```js\nconst x = r.left + r.width / 2, y = r.top + r.height / 2;\n```\n\nTo center something above another: the middle of the hint goes to the middle of the button, so `left = x - tip.width / 2`.\n\n**From the window, and not from the page.** Scroll 300 pixels down, and `top` gets smaller by 300, and may be below zero. For the place on the whole page: `r.top + scrollY`.\n\n**Is it seen now?** `r.bottom > 0 && r.top < innerHeight`. And to show it: `el.scrollIntoView({ block: "center" })`.\n\n**When do you not measure?** When CSS can do it alone: centering, sticking, a corner. Measuring is for what is known only while the page runs. And measure **after** the element shows: what is hidden has only zeros.'),
      `<style>
  button { margin: 60px 0 0 90px; width: 140px; height: 40px; }
  .tip { position: fixed; width: 100px; height: 24px; background: #234f3b; color: white; text-align: center; }
</style>
<button>Order now</button>
<div class="tip" hidden>free today</div>

<script>
  const button = document.querySelector("button"), tip = document.querySelector(".tip");
  console.log("hidden, its width is", tip.getBoundingClientRect().width);

  tip.hidden = false;                                   // first show it, then measure
  const b = button.getBoundingClientRect(), t = tip.getBoundingClientRect();
  const middle = b.left + b.width / 2;
  tip.style.left = middle - t.width / 2 + "px";         // middle on middle
  tip.style.top = b.top - t.height - 8 + "px";          // higher is LESS

  const now = tip.getBoundingClientRect();
  console.log("the middle of the button:", middle, "| of the hint:", now.left + now.width / 2);
  console.log("space between them:", b.top - now.bottom);
  console.log("is the button seen?", b.bottom > 0 && b.top < innerHeight);
</script>`,
      B('حسبت مكان التلميح مرة عند فتح الصفحة، وكان مضبوطاً. ثم مرّر الزائر الصفحة فبقي معلقاً في الهواء. ما يُقاس من النافذة يفسد مع أول تمرير: قِس حين تُظهره، لا قبل ذلك.', 'You worked out the place of a hint once, when the page opened, and it was exact. Then the visitor scrolled, and it hung in the air. What is measured from the window is wrong after the first scroll: measure when you show it, and not before.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول اكتب في آخر السكربت `list.firstElementChild.remove()`. ماذا ترى في الصفحة؟', 'In the first example write `list.firstElementChild.remove()` at the end of the script. What do you see on the page?', 'اختفى 1041، مع أن HTML في المحرر لم يتغير.', '1041 is gone, though the HTML in the editor did not change.'),
    P('في مثال البحث غيّر `closest(".card")` إلى `closest(".basket")`. اقرأ الخطأ كلمة كلمة.', 'In the example of finding change `closest(".card")` to `closest(".basket")`. Read the error word by word.', '‏`null` مرة أخرى: لم يجد أباً بهذا الاسم.', '`null` again: it found no parent with that name.'),
    P('في مثال `data-` أضف إلى `li` في HTML ‏`data-ready-at="9:30"`، ثم اطبعها من `dataset`.', 'In the example of `data-` add `data-ready-at="9:30"` to the `li` in the HTML, and print it from `dataset`.', '‏`li.dataset.readyAt`: حرف كبير بدل الشرطة.', '`li.dataset.readyAt`: a capital letter in place of the dash.'),
    P('في مثال الكلاسات غيّر الحد من 2 إلى 3. كم سطراً غيّرت ليصح اللون والإزالة معاً؟', 'In the example of the classes change the limit from 2 to 3. How many lines did you change for the colour and its removal to be right?', 'سطر واحد: الشرط مكتوب في مكان واحد.', 'One line: the condition is written in one place.'),
    P('في المثال الأخير ضع التلميح **تحت** الزر بمسافة 8. أي علامة تغيرت؟', 'In the last example put the hint **below** the button, 8 away. Which sign changed?', '‏`b.bottom + 8`: إلى الأسفل يعني أكثر.', '`b.bottom + 8`: downwards is more.'),
    P('افتح موقعاً تزوره كثيراً، واكتب في الكونسول: `[...document.querySelectorAll("img")].filter(i => !i.hasAttribute("alt")).length`', 'Open a site you visit often, and write this in the console: `[...document.querySelectorAll("img")].filter(i => !i.hasAttribute("alt")).length`', 'عدد الصور بلا وصف. سطر واحد فحص صفحة كاملة.', 'The number of pictures without a description. One line checked a whole page.')
  ],
  drills: [
    G('js', B('اكتب في `#title` عدد الطلبات هكذا: `3 orders`. واكتب في `#total` مجموع ما **لم يُدفع**، رقماً فقط.', 'Write the number of orders into `#title`, like this: `3 orders`. And write into `#total` the sum of what is **not paid**, only the number.'),
      `const orders = document.querySelectorAll(".order");`,
      `expect(text('#title'), '3 orders', 'the title')
expect(text('#total'), '175', 'to collect')
expect($$('.order').length, 3, 'the orders are still there')`,
      [B('حوّل القائمة إلى مصفوفة: `[...orders]`.', 'Turn the list into an array: `[...orders]`.'), B('‏`dataset.paid === "false"`، ثم `Number(el.dataset.total)`.', '`dataset.paid === "false"`, and then `Number(el.dataset.total)`.')],
      `const orders = [...document.querySelectorAll(".order")];
document.querySelector("#title").textContent = orders.length + " orders";

const open = orders.filter(el => el.dataset.paid === "false");
document.querySelector("#total").textContent = open.reduce((sum, el) => sum + Number(el.dataset.total), 0);`, { html: `<h2 id="title">Orders</h2>
<ul>
  <li class="order" data-id="1041" data-total="90" data-paid="true">Order 1041</li>
  <li class="order" data-id="1042" data-total="25" data-paid="false">Order 1042</li>
  <li class="order" data-id="1043" data-total="150" data-paid="false">Order 1043</li>
</ul>
<p>To collect: <b id="total">?</b> SAR</p>`, h: 190 }),
    G('js', B('اكتب `mark(limit)`: كل طلب `data-days` فيه **أكثر** من `limit` يأخذ الكلاس `late`، وغيره يخسره. ستُستدعى أكثر من مرة. لا تلمس الكلاسات الأخرى.', 'Write `mark(limit)`: each order whose `data-days` is **more** than `limit` gets the class `late`, and the others lose it. It will be called more than once. Do not touch the other classes.'),
      `function mark(limit) {
  for (const el of document.querySelectorAll(".order")) {
    if (el.dataset.days > limit) el.className = "late";
  }
}`,
      `const late = () => $$('[data-days]').filter(el => el.classList.contains('late')).map(el => el.textContent)
mark(2); expect(late(), ['1042', '1044'], 'late with a limit of 2')
mark(9); expect(late(), ['1044'], 'late with a limit of 9')
mark(20); expect(late(), [], 'late with a limit of 20')
expect($$('.order').length, 4, 'elements that still have the class order')`,
      [B('‏`classList.toggle(اسم, شرط)` تكفي للحالتين.', '`classList.toggle(name, condition)` is enough for both cases.'), B('حوّل بـ`Number` قبل المقارنة.', 'Turn it into a `Number` before you compare.')],
      `function mark(limit) {
  for (const el of document.querySelectorAll(".order")) {
    el.classList.toggle("late", Number(el.dataset.days) > limit);
  }
}`, { html: `<ul>
  <li class="order" data-days="1">1041</li>
  <li class="order" data-days="4">1042</li>
  <li class="order" data-days="2">1043</li>
  <li class="order" data-days="11">1044</li>
</ul>`, css: `.late { color: #b3261e; font-weight: bold; }`, h: 150 }),
    G('js', B('اكتب `cardOf(button)`: تعيد `{ id, name, price }` للبطاقة التي فيها الزر. ‏`id` و`price` رقمان. وإن لم يكن الزر في بطاقة فأعد `null`.', 'Write `cardOf(button)`, which returns `{ id, name, price }` of the card that the button is in. `id` and `price` are numbers. And if the button is in no card, return `null`.'),
      `function cardOf(button) {
  const card = document.querySelector(".card");
  return { id: card.dataset.id, name: card.querySelector("h3").textContent, price: card.querySelector(".price").textContent };
}`,
      `const b = $$('button')
expect(cardOf(b[0]), { id: 7, name: 'House blend', price: 25 }, 'the first card')
expect(cardOf(b[1]), { id: 9, name: 'Decaf', price: 28 }, 'the second card, with its button deeper')
expect(cardOf(b[2]), null, 'a button outside all cards')`,
      [B('ابدأ من الزر لا من الصفحة: `button.closest(".card")`.', 'Start from the button and not from the page: `button.closest(".card")`.'), B('افحص `null` قبل أن تقرأ `dataset`.', 'Check for `null` before you read `dataset`.')],
      `function cardOf(button) {
  const card = button.closest(".card");
  if (!card) return null;
  return {
    id: Number(card.dataset.id),
    name: card.querySelector("h3").textContent,
    price: Number(card.querySelector(".price").textContent)
  };
}`, { html: `<section class="card" data-id="7"><h3>House blend</h3><b class="price">25</b> SAR <button>Add</button></section>
<section class="card" data-id="9"><h3>Decaf</h3><b class="price">28</b> SAR <div class="foot"><button>Add</button></div></section>
<button>Help</button>`, h: 260 }),
    G('js', B('اكتب `place(tip, button)`: تُظهر التلميح المخفي، وتضعه **فوق** الزر بمسافة 6، ومنتصفه على منتصف الزر. التلميح `position: fixed`.', 'Write `place(tip, button)`: it shows the hidden hint and puts it 6 **above** the button, with its middle on the middle of the button. The hint is `position: fixed`.'),
      `function place(tip, button) {
  const b = button.getBoundingClientRect();
  tip.hidden = false;
  tip.style.left = b.left + "px";
  tip.style.top = b.bottom + "px";
}`,
      `const tip = need('.tip')
for (const b of $$('button')) {
  tip.hidden = true; place(tip, b); const r = box(b), t = box(tip)
  expect(tip.hidden, false, 'the hint shows')
  near(r.top - t.bottom, 6, 'space above ' + b.textContent, 0.6)
  near(t.left + t.width / 2, r.left + r.width / 2, 'the middle over ' + b.textContent, 0.6)
}`,
      [B('أظهره أولاً، ثم قِس: المخفي عرضه صفر.', 'Show it first, and then measure: what is hidden is 0 wide.'), B('الأعلى: `b.top - t.height - 6`. واليسار: منتصف الزر ناقص نصف عرض التلميح.', 'The top is `b.top - t.height - 6`. And the left is the middle of the button less half the width of the hint.')],
      `function place(tip, button) {
  tip.hidden = false;
  const b = button.getBoundingClientRect(), t = tip.getBoundingClientRect();
  tip.style.left = b.left + b.width / 2 - t.width / 2 + "px";
  tip.style.top = b.top - t.height - 6 + "px";
}`, { html: `<div class="row"><button>Pay</button> <button class="wide">Order by phone</button></div>
<div class="tip" hidden>free today</div>`, css: `.row { padding: 60px 0 0 60px; }
.wide { width: 220px; height: 50px; }
.tip { position: fixed; background: #234f3b; color: white; padding: 2px 10px; }`, h: 170 }),
    D(B('اكتب `seen(rect, height)`: تعيد `"all"` إن ظهر الصندوق كله بين 0 و`height`، و`"part"` إن ظهر بعضه، و`"no"` إن لم يظهر منه شيء. لمس الحافة فقط لا يُعد ظهوراً.', 'Write `seen(rect, height)`: it returns `"all"` if the whole box is between 0 and `height`, `"part"` if some of it is seen, and `"no"` if nothing is. Only touching the edge is not being seen.'),
      `function seen(rect, height) {
  return rect.top > 0 ? "all" : "no";
}`,
      { test: `expect(seen({ top: 10, bottom: 50 }, 600), 'all', 'in the middle')
expect(seen({ top: 0, bottom: 600 }, 600), 'all', 'exactly as high as the window')
expect(seen({ top: -20, bottom: 30 }, 600), 'part', 'cut off at the top')
expect(seen({ top: 580, bottom: 640 }, 600), 'part', 'cut off at the bottom')
expect(seen({ top: -50, bottom: 700 }, 600), 'part', 'higher than the window')
expect(seen({ top: -80, bottom: 0 }, 600), 'no', 'above')
expect(seen({ top: 600, bottom: 650 }, 600), 'no', 'below')` },
      [B('ابدأ بـ`no`: ‏`bottom <= 0` أو `top >= height`.', 'Start with `no`: `bottom <= 0` or `top >= height`.'), B('ثم `all`، وما بقي فهو `part`.', 'Then `all`, and what is left is `part`.')],
      `function seen(rect, height) {
  if (rect.bottom <= 0 || rect.top >= height) return "no";
  if (rect.top >= 0 && rect.bottom <= height) return "all";
  return "part";
}`)
  ],
  code: [
    C(B('أدوات صغيرة لكل صفحة', 'Small tools for every page'), `const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];   // a real array

// for what the page cannot do without: a clear error, at once
function need(selector, root = document) {
  const el = root.querySelector(selector);
  if (!el) throw new Error("not in the page: " + selector);
  return el;
}

need("#total").textContent = "175";
$$(".order").forEach(el => el.classList.toggle("late", Number(el.dataset.days) > 2));

const r = need("#order").getBoundingClientRect();
const onScreen = r.bottom > 0 && r.top < innerHeight;`, { show: 1, lang: 'js' })
  ],
  words: [
    W('DOM', 'الصفحة كشجرة كائنات', 'the page as a tree of objects that a program can change', 'The DOM has changed, and the file has not.'),
    W('node', 'عقدة في الشجرة', 'one point of a tree: an element or a piece of text', 'The space is a text node.'),
    W('parent', 'الأب: ما يحيط بالعنصر', 'the element that another one is directly in', 'The parent of this button is the card.'),
    W('sibling', 'أخ: عنصر له الأب نفسه', 'an element with the same parent', 'The price is a sibling of the title.'),
    W('dataset', 'خصائص `data-` كما يراها JavaScript', 'your own values on an element, always as text', 'The id is in the dataset.'),
    W('toggle', 'يقلب الحالة', 'to turn on what is off, and off what is on', 'Toggle the class late.')
  ],
  read: [
    R('MDN: DOM scripting introduction', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting', 'الشجرة والبحث والتغيير، مع مثال قائمة تسوّق صغيرة.', 'The tree, finding and changing, with a small shopping list as the example.'),
    R('MDN: getBoundingClientRect', 'https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect', 'الرسم الأول يكفي: ما الذي يقيسه كل رقم ومن أين.', 'The first drawing is enough: what each number measures, and from where.')
  ],
  challenge: B('افتح لوحة الأسبوع الماضي، واكتب في الكونسول (لا في الملف) ما يجيب عن ثلاثة أسئلة من الصفحة نفسها: كم طلباً في الجدول، وما مجموعها، وأيها متأخر؟ ثم لوّن صف الطلب المتأخر بكلاس، واجعله يظهر في وسط الشاشة. خمسة أسطر تكفي.',
        'Open last week\'s board, and write in the console (not in the file) what answers three questions from the page itself: how many orders are in the table, what is their sum, and which one is late? Then give the row of the late one a class, and bring it to the middle of the screen. Five lines are enough.'),
  quiz: [
    T(B('ماذا تعيد `document.querySelector("#none")` إن لم يكن في الصفحة عنصر كهذا؟', 'What does `document.querySelector("#none")` return when the page has no such element?'), ['null'], B('ومن `null` يأتي خطأ `Cannot set properties of null` في السطر التالي.', 'And from `null` comes the error `Cannot set properties of null` on the next line.'), {}),
    T(B('في HTML: ‏`<li data-order-id="7">`. أكمل: `li.dataset.____`', 'The HTML says `<li data-order-id="7">`. Complete: `li.dataset.____`'), ['orderId'], B('الشرطة تختفي، والحرف الذي بعدها يصير كبيراً.', 'The dash goes away, and the letter after it becomes a capital.'), {}),
    T(B('زر أعلاه عند 200 وارتفاعه 40. كم `y` منتصفه؟', 'The top of a button is at 200, and it is 40 high. What is the `y` of its middle?'), ['220', '220px'], B('البداية مع نصف المقاس. و`y` تزيد إلى الأسفل.', 'The start with half of the size. And `y` gets larger downwards.'), {}),
    Q(B('بنى JavaScript قائمة في الصفحة. أين تراها؟', 'JavaScript built a list in the page. Where do you see it?'), [
      B('في `Elements` لا في مصدر الصفحة', 'in `Elements`, not in the page source'),
      B('في مصدر الصفحة لا في `Elements`', 'in the page source, not in `Elements`'),
      B('في الاثنين معاً دائماً', 'always in both of them'),
      B('في ملف HTML على القرص', 'in the HTML file on the disk')
    ], B('المصدر هو الملف كما وصل، و`Elements` هي الشجرة كما هي الآن.', 'The source is the file as it came, and `Elements` is the tree as it is now.')),
    Q(B('‏`Cannot set properties of null (setting \'textContent\')`. ماذا يقول لك؟', '`Cannot set properties of null (setting \'textContent\')`. What does it tell you?'), [
      B('العنصر لم يوجد', 'the element was not found'),
      B('النص فارغ', 'the text is empty'),
      B('العنصر مخفي', 'the element is hidden'),
      B('النص طويل جداً', 'the text is too long')
    ], B('راجع المحدِّد، ثم هل يعمل السكربت قبل بناء الصفحة.', 'Check the selector, and then whether the script runs before the page is built.')),
    Q(B('‏`<li data-paid="false">`. أي شرط صحيح لمعرفة أنه دُفع؟', '`<li data-paid="false">`. Which condition is right for “it is paid”?'), [
      '`li.dataset.paid === "true"`',
      '`li.dataset.paid`',
      '`li.dataset.paid === true`',
      '`Boolean(li.dataset.paid)`'
    ], B('كل ما في `dataset` نص، و`"false"` نص غير فارغ فهو صحيح.', 'All in `dataset` is text, and `"false"` is a text that is not empty, so it is true.')),
    Q(B('لماذا `classList.toggle("late", days > 2)` أفضل من `if (days > 2) add`؟', 'Why is `classList.toggle("late", days > 2)` better than `if (days > 2) add`?'), [
      B('تزيل الكلاس حين يبطل الشرط', 'it also removes the class'),
      B('تعمل أسرع في الصفحات الكبيرة جداً', 'it is faster on large pages'),
      B('تضيف الكلاس مرتين للتأكيد', 'it adds the class twice'),
      B('لا تحتاج إلى ملف CSS بعدها', 'it needs no CSS file')
    ], B('شرط واحد للحالتين، فلا يبقى الطلب أحمر بعد وصوله.', 'One condition for both cases, so an order is not red after it has arrived.')),
    Q(B('قِست عنصراً فكانت كل أرقامه صفراً. ما السبب الأغلب؟', 'You measured an element, and all its numbers are zero. What is the most likely reason?'), [
      B('هو مخفي وقت القياس', 'it is hidden when you measure'),
      B('هو في أعلى الصفحة', 'it is at the top of the page'),
      B('الصفحة بالعربية', 'the page is in Arabic'),
      B('له هامش سالب', 'it has a negative margin')
    ], B('أظهره أولاً ثم قِس. والمخفي بـ`hidden` لا صندوق له.', 'Show it first and then measure. What is `hidden` has no box.')),
    O(B('ضُغط زر «حذف» في بطاقة. رتّب ما يفعله البرنامج:', 'The button “remove” in a card was pressed. Put what the program does in order.'), [
      B('يصعد من الزر إلى بطاقته', 'it goes up from the button to its card'),
      B('يقرأ الرقم من `dataset`', 'it reads the id from the `dataset`'),
      B('يجد المنتج في البيانات', 'it finds the product in the data'),
      B('يغيّر البيانات ثم الصفحة', 'it changes the data, and then the page')
    ], B('الصفحة تعطيك الرقم فقط، والحقيقة في البيانات.', 'The page gives you only the id, and the truth is in the data.'))
  ]
};
