// JavaScript week 12, day 2 — a page built from data: new elements, why the name of a customer can become a program, templates, one function that draws all, and how not to wipe out what the visitor typed.
// Checked 2027-01-02 in Edge. The "attack" in lesson 2 only writes a line to the console of its own frame.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('صفحة تُبنى من البيانات', 'A page that is built from data'),
  goal: B('تصنع عناصر من مصفوفة، وتمنع اسم عميل من أن يصير برنامجاً، وتكتب شكل البطاقة مرة في قالب، وترسم كل شيء بدالة واحدة، ولا تمسح ما يكتبه الزائر.',
        'You make elements from an array, stop the name of a customer from becoming a program, write the look of a card once in a template, draw everything with one function, and do not wipe out what the visitor is typing.'),
  learn: [
    L(B('عنصر جديد من لا شيء', 'A new element out of nothing'),
      B('عندك مصفوفة من ثلاثة طلبات، والصفحة فيها `<ul></ul>` فارغة. ثلاث خطوات لكل طلب:\n\n```js\nconst li = document.createElement("li");    // 1. make it; nobody sees it yet\nli.textContent = order.name;                // 2. fill it\nlist.append(li);                            // 3. put it into the page\n```\n\nالعنصر الذي صنعته كائن عادي في متغير. **لا يظهر حتى تضعه في الشجرة.**\n\n| | أين يذهب |\n|---|---|\n| `list.append(a, b)` | في آخر القائمة |\n| `list.prepend(a)` | في أولها |\n| `row.before(a)` و`row.after(a)` | قبل الصف أو بعده |\n| `list.replaceChildren(a, b)` | بدلاً من **كل** ما كان فيها |\n| `row.remove()` | يخرج من الصفحة |\n\n**‏`append` تقبل النص أيضاً:** ‏`p.append("Total: ", b)`. نص ثم عنصر، بلا أي HTML.\n\n**العنصر في مكان واحد.** أضف عنصراً موجوداً في الصفحة إلى قائمة أخرى، **فينتقل** ولا يُنسخ. وهذا مفيد: نقل طلب من «جديد» إلى «جاهز» سطر واحد.\n\n**وكثرة الأسطر؟** اكتب مساعداً مرة:\n\n```js\nfunction make(tag, props = {}, ...children) {\n  const el = Object.assign(document.createElement(tag), props);\n  el.append(...children);\n  return el;\n}\nmake("li", { className: "order" }, "1042 ", make("b", {}, "25"));\n```\n\n‏`Object.assign` تضع كل خاصية على الكائن، وقد عرفتها. و`className` لأن `class` كلمة محجوزة.',
        'You have an array of three orders, and the page has an empty `<ul></ul>`. Three steps for each order:\n\n```js\nconst li = document.createElement("li");    // 1. make it; nobody sees it yet\nli.textContent = order.name;                // 2. fill it\nlist.append(li);                            // 3. put it into the page\n```\n\nThe element you made is a plain object in a variable. **It does not show until you put it into the tree.**\n\n| | Where it goes |\n|---|---|\n| `list.append(a, b)` | to the end of the list |\n| `list.prepend(a)` | to its start |\n| `row.before(a)` and `row.after(a)` | before the row, or after it |\n| `list.replaceChildren(a, b)` | in place of **all** that was there |\n| `row.remove()` | out of the page |\n\n**`append` takes text too:** `p.append("Total: ", b)`. A text and then an element, without any HTML.\n\n**An element is in one place.** Add one that is already in the page to another list, and it **moves**; it is not copied. That is useful: to move an order from “new” to “ready” is one line.\n\n**And so many lines?** Write a helper once:\n\n```js\nfunction make(tag, props = {}, ...children) {\n  const el = Object.assign(document.createElement(tag), props);\n  el.append(...children);\n  return el;\n}\nmake("li", { className: "order" }, "1042 ", make("b", {}, "25"));\n```\n\n`Object.assign` puts each property on the object, as you know. And it is `className`, as `class` is a word of the language.'),
      `<h3>New</h3><ul id="new"></ul>
<h3>Ready</h3><ul id="ready"></ul>

<script>
  const orders = [{ id: 1041, item: "House blend", total: 50 }, { id: 1042, item: "Decaf", total: 28 }];
  const fresh = document.querySelector("#new"), ready = document.querySelector("#ready");

  function make(tag, props = {}, ...children) {
    const el = Object.assign(document.createElement(tag), props);
    el.append(...children);
    return el;
  }

  const first = make("li", {}, "waiting");
  console.log("made, but is it in the page?", first.isConnected);

  for (const o of orders) fresh.append(make("li", { id: "o" + o.id }, \`\${o.item}, \`, make("b", {}, o.total + " SAR")));
  console.log("new:", fresh.children.length, "ready:", ready.children.length);

  ready.append(document.querySelector("#o1041"));        // the same element: it moves
  console.log("new:", fresh.children.length, "ready:", ready.children.length);
  console.log(ready.textContent);
</script>`,
      B('صنعت صفاً واحداً قبل الحلقة، وأضفته داخلها ثلاث مرات. ظهر صف واحد فيه آخر طلب: العنصر نفسه انتقل ثلاث مرات. اصنعه **داخل** الحلقة.', 'You made one row before the loop, and added it three times inside. One row showed, with the last order: the same element moved three times. Make it **inside** the loop.'), { run: 'html' }),
    L(B('اسم عميل يصير برنامجاً', 'The name of a customer becomes a program'),
      B('هناك طريق أقصر، وستراه في كل مكان:\n\n```js\nlist.innerHTML += `<li>${order.name}</li>`;      // do not do this\n```\n\n‏`innerHTML` تأخذ نصاً و**تقرؤه كـHTML**. ما دام الاسم «ريم» فكل شيء بخير. لكن خانة الاسم يكتب فيها أي إنسان ما يشاء. وأحدهم كتب:\n\n```text\nReem<img src=x onerror="…any program…">\n```\n\nصورة لا توجد، فيعمل `onerror`: برنامج كتبه غريب، يعمل **في صفحة هدى، وبصلاحياتها**. يقرأ أسماء العملاء وهواتفهم ويرسلها. اسم هذا XSS، وهو من أقدم ثغرات الويب وما زال من أكثرها.\n\n**القاعدة قصيرة:** كل ما لم تكتبه أنت في الكود يدخل الصفحة **نصاً**.\n\n| من أين جاء؟ | كيف يدخل؟ |\n|---|---|\n| خانة كتب فيها زائر | `textContent` |\n| رد من API أو n8n أو ملف CSV | `textContent` |\n| رابط الصفحة نفسه، بعد `?` | `textContent` |\n| HTML ثابت كتبته أنت، بلا `${}` | `innerHTML` مقبولة |\n\n**وللروابط باب آخر.** ‏`a.href = review.site` والعميل كتب `javascript:…`. الضغط يشغّل برنامجه. اقبل ما يبدأ بـ`https://` فقط.\n\n**وحين يجب أن تكتب HTML كنص؟** رسالة بريد تبنيها في n8n لا فيها `textContent`. هناك تحوّل الرموز الخمسة بنفسك، و`&` أولاً:\n\n```text\n&  →  &amp;      <  →  &lt;      >  →  &gt;      "  →  &quot;      \'  →  &#39;\n```\n\n**«لكن `<script>` لا تعمل داخل `innerHTML`»**: صحيح، والصورة أعلاه تعمل. لا تعتمد على ما يمنعه المتصفح مصادفة.',
        'There is a shorter way, and you will see it everywhere:\n\n```js\nlist.innerHTML += `<li>${order.name}</li>`;      // do not do this\n```\n\n`innerHTML` takes a text and **reads it as HTML**. While the name is “Reem”, all is well. But in a field for a name, anybody writes what they like. And somebody wrote:\n\n```text\nReem<img src=x onerror="…any program…">\n```\n\nThere is no such picture, so the `onerror` runs: a program by a stranger, running **in Huda\'s page, with Huda\'s rights**. It reads the names and phones of the customers, and sends them away. This is called XSS. It is one of the oldest holes of the web, and still one of the most common.\n\n**The rule is short:** all that you did not write in the code goes into the page as **text**.\n\n| Where does it come from? | How does it go in? |\n|---|---|\n| a field that a visitor filled in | `textContent` |\n| an answer of an API, of n8n, a CSV file | `textContent` |\n| the address of the page itself, after the `?` | `textContent` |\n| fixed HTML that you wrote, without a `${}` | `innerHTML` is fine |\n\n**Links are another door.** `a.href = review.site`, and the customer wrote `javascript:…`. A press runs their program. Take only what starts with `https://`.\n\n**And when you have to write HTML as a text?** An email that you build in n8n has no `textContent`. There you change the five signs yourself, and `&` comes first:\n\n```text\n&  →  &amp;      <  →  &lt;      >  →  &gt;      "  →  &quot;      \'  →  &#39;\n```\n\n**“But a `<script>` does not run in `innerHTML`”**: that is true, and the picture above does. Do not lean on what a browser stops by chance.'),
      `<ul id="bad"></ul>
<ul id="good"></ul>

<script>
  // three customers filled in the form
  const names = ["Reem", "Fahad & Sons", \`Maha<img src=x onerror="console.log('!! a stranger runs a program in your page')">\`];
  const bad = document.querySelector("#bad"), good = document.querySelector("#good");

  for (const name of names) {
    const li = document.createElement("li");
    li.textContent = name;
    good.append(li);
  }
  console.log("as text:", good.children.length, "names, and", good.querySelectorAll("img").length, "pictures");

  bad.innerHTML = names.map(name => \`<li>\${name}</li>\`).join("");
  console.log("as HTML:", bad.children.length, "names, and", bad.querySelectorAll("img").length, "picture");

  // for an email, where the whole thing is a text
  const esc = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
  console.log("<p>" + esc("Fahad & Sons <ltd>") + "</p>");
</script>`,
      B('راجعت خانة الاسم في نموذج الطلب ومنعت `<`. وبعد شهر جاء البرنامج الغريب من عمود في ملف CSV أرسله المورّد. لا تحرس الأبواب واحداً واحداً: اجعل **الدخول إلى الصفحة** نصاً دائماً.', 'You checked the name in the order form and forbade `<`. A month later the strange program came from a column of a CSV file that the supplier sent. Do not guard the doors one by one: let **what goes into the page** always be text.'), { run: 'html' }),
    L(B('القالب: HTML جاهز للنسخ', 'The template: HTML that is ready to copy'),
      B('بطاقة المنتج فيها صورة وعنوان وسعر وزر. بناؤها بـ`createElement` عشرون سطراً لا ترى فيها شكل البطاقة. اكتب الشكل **في HTML**، داخل `<template>`:\n\n```html\n<template id="card">\n  <article class="card">\n    <h3></h3>\n    <p><b class="price"></b> SAR</p>\n    <button type="button" data-do="add">Add</button>\n  </article>\n</template>\n```\n\n‏`<template>` لا يظهر، ولا تُحمَّل صوره. هو مخزن للنسخ:\n\n```js\nconst box = document.querySelector("#card");\n\nfunction card(product) {\n  const el = box.content.firstElementChild.cloneNode(true);   // a deep copy\n  el.dataset.id = product.id;\n  el.querySelector("h3").textContent = product.name;\n  el.querySelector(".price").textContent = product.price;\n  return el;\n}\n\nshelf.replaceChildren(...products.map(card));\n```\n\n- **‏`content`**: ما في داخل القالب. العنصر `<template>` نفسه يبدو فارغاً من الخارج.\n- **‏`cloneNode(true)`**: نسخة **بكل ما في داخلها**. بدون `true` تنسخ الغلاف فارغاً.\n- **‏`textContent`**: ما زالت هي التي تملأ. القالب آمن لأن البيانات لا تُقرأ كـHTML أبداً.\n\n**وماذا كسبت؟** من يعرف HTML فقط يغيّر شكل البطاقة دون أن يفتح JavaScript. والترجمة في HTML مع بقية الكلام.\n\n**لا `id` داخل القالب.** ستصير عشر نسخ بالرقم نفسه. استخدم كلاسات أو `data-`.',
        'The card of a product has a picture, a title, a price and a button. With `createElement` that is twenty lines in which you cannot see the card. Write how it looks **in the HTML**, inside a `<template>`:\n\n```html\n<template id="card">\n  <article class="card">\n    <h3></h3>\n    <p><b class="price"></b> SAR</p>\n    <button type="button" data-do="add">Add</button>\n  </article>\n</template>\n```\n\nA `<template>` does not show, and its pictures are not loaded. It is a store to copy from:\n\n```js\nconst box = document.querySelector("#card");\n\nfunction card(product) {\n  const el = box.content.firstElementChild.cloneNode(true);   // a deep copy\n  el.dataset.id = product.id;\n  el.querySelector("h3").textContent = product.name;\n  el.querySelector(".price").textContent = product.price;\n  return el;\n}\n\nshelf.replaceChildren(...products.map(card));\n```\n\n- **`content`**: what is in the template. The `<template>` element itself looks empty from outside.\n- **`cloneNode(true)`**: a copy **with all that is in it**. Without the `true` you copy an empty cover.\n- **`textContent`**: it is still what fills it in. A template is safe because the data are never read as HTML.\n\n**And what did you win?** Somebody who knows only HTML can change the look of the card without opening the JavaScript. And the words to translate are in the HTML with all the others.\n\n**No `id` in a template.** You would get ten copies with the same one. Use classes or `data-`.'),
      `<template id="card">
  <article class="card"><h3></h3><p><b class="price"></b> SAR</p><button type="button" data-do="add">Add</button></article>
</template>
<div id="shelf"></div>

<script>
  const products = [{ id: 1, name: "House blend", price: 25 }, { id: 2, name: "Yirgacheffe", price: 30 }, { id: 3, name: "Decaf <new>", price: 28 }];
  const box = document.querySelector("#card"), shelf = document.querySelector("#shelf");
  console.log("the template from outside:", box.children.length, "children | inside:", box.content.children.length);

  function card(product) {
    const el = box.content.firstElementChild.cloneNode(true);
    el.dataset.id = product.id;
    el.querySelector("h3").textContent = product.name;
    el.querySelector(".price").textContent = product.price;
    return el;
  }
  shelf.replaceChildren(...products.map(card));

  console.log("cards:", shelf.children.length, "| the third:", shelf.children[2].querySelector("h3").textContent);
  const flat = box.content.firstElementChild.cloneNode();
  console.log("a copy without true has", flat.children.length, "children");
</script>`,
      B('نسيت `cloneNode` وأضفت `box.content` نفسه. ظهرت البطاقة الأولى، ثم صار القالب فارغاً فلم تظهر الثانية: العنصر انتقل، كما في الدرس الأول.', 'You forgot the `cloneNode` and added `box.content` itself. The first card came, and then the template was empty and there was no second: the elements moved, as in the first lesson.'), { run: 'html' }),
    L(B('الشاشة صورة من البيانات', 'The screen is a picture of the data'),
      B('زر «أضف» يزيد العدد، والمجموع، ورقماً على السلة، ويخفي رسالة «السلة فارغة». وزر «احذف» يفعل العكس. وزر «أفرغ»… بعد ثلاثة أزرار تنسى واحداً منها، فيقول الرأس 3 والقائمة 2.\n\n**الحل ترتيب لا حيلة:**\n\n```text\npress ──► change the data ──► render()\n                                 │\n          the screen  ◄──────────┘\n```\n\n**1. الحقيقة في مكان واحد**، متغير:\n\n```js\nlet basket = [];        // [{ id: 1, bags: 2 }]\n```\n\n**2. دالة واحدة ترسم كل شيء منه**، من الصفر:\n\n```js\nfunction render() {\n  const bags = basket.reduce((n, line) => n + line.bags, 0);\n  count.textContent = bags;\n  empty.hidden = bags > 0;\n  list.replaceChildren(...basket.map(row));\n  total.textContent = sum(basket);\n}\n```\n\n**3. كل زر يغيّر البيانات ثم ينادي `render()`.** ولا يلمس الشاشة.\n\n**لا تحفظ ما يُحسب.** المجموع والعدد يأتيان من السلة في كل مرة. لو حفظت `total` في متغير ثانٍ لصار عندك حقيقتان، وستختلفان يوماً.\n\n**ولا تقرأ الحقيقة من الشاشة.** ‏`Number(total.textContent)` تعمل حتى يكتب أحدهم `1,153.00` أو يترجم الصفحة.\n\n**وما الفائدة بعد شهر؟** شيء خطأ على الشاشة: إما البيانات خطأ وإما `render`. اطبع `basket` فتعرف أيهما في ثانية. هذه هي الفكرة التي بُنيت عليها React، وستلقاها في الأسبوع 32.',
        'The button “add” changes the number, the sum, the mark on the basket, and hides the words “the basket is empty”. “Remove” does the opposite. And then “empty it”… After three buttons you forget one thing, and the top says 3 and the list says 2.\n\n**The cure is an order, not a trick:**\n\n```text\npress ──► change the data ──► render()\n                                 │\n          the screen  ◄──────────┘\n```\n\n**1. The truth is in one place**, a variable:\n\n```js\nlet basket = [];        // [{ id: 1, bags: 2 }]\n```\n\n**2. One function draws everything from it**, from nothing:\n\n```js\nfunction render() {\n  const bags = basket.reduce((n, line) => n + line.bags, 0);\n  count.textContent = bags;\n  empty.hidden = bags > 0;\n  list.replaceChildren(...basket.map(row));\n  total.textContent = sum(basket);\n}\n```\n\n**3. Each button changes the data and then calls `render()`.** It does not touch the screen.\n\n**Do not keep what can be worked out.** The sum and the number come from the basket each time. If you kept a `total` in a second variable, you would have two truths, and one day they will differ.\n\n**And do not read the truth from the screen.** `Number(total.textContent)` works until somebody writes `1,153.00`, or translates the page.\n\n**And what is the use a month later?** Something on the screen is wrong: it is either the data or `render`. Print the `basket`, and in a second you know which. This is the idea that React is built on, and you will meet it in week 32.'),
      `<p>Basket: <b id="count"></b></p>
<p id="empty">Nothing here yet.</p>
<ul id="list"></ul>
<p>Total: <b id="total"></b> SAR</p>

<script>
  const PRICES = { house: 25, decaf: 28 };
  const at = id => document.querySelector(id);
  let basket = [];                                      // the only truth

  function render() {
    const bags = basket.reduce((n, line) => n + line.bags, 0);
    at("#count").textContent = bags;
    at("#empty").hidden = bags > 0;
    at("#list").replaceChildren(...basket.map(line => {
      const li = document.createElement("li");
      li.textContent = \`\${line.id} × \${line.bags}\`;
      return li;
    }));
    at("#total").textContent = basket.reduce((n, line) => n + line.bags * PRICES[line.id], 0);
  }
  function add(id) {
    const line = basket.find(l => l.id === id);
    basket = line ? basket.map(l => l === line ? { ...l, bags: l.bags + 1 } : l) : [...basket, { id, bags: 1 }];
    render();
  }
  function remove(id) { basket = basket.filter(l => l.id !== id); render(); }

  const say = what => console.log(what.padEnd(12), "| count", at("#count").textContent, "| rows", at("#list").children.length, "| total", at("#total").textContent, "| empty?", !at("#empty").hidden);
  render();          say("start");
  add("house"); add("house"); add("decaf"); say("three adds");
  remove("house");   say("remove");
  remove("decaf");   say("remove");
</script>`,
      B('أضفت زراً جديداً «ضاعف الطلب» وغيّر الشاشة مباشرة ولم يغيّر البيانات. بدا صحيحاً. وعند أول ضغطة على زر آخر رجعت الأرقام القديمة. ما ليس في البيانات **ليس موجوداً**.', 'You added a new button, “order twice as much”, which changed the screen and not the data. It looked right. At the first press on another button the old numbers came back. What is not in the data **does not exist**.'), { run: 'html' }),
    L(B('حين يمسح الرسم ما كتبه الزائر', 'When drawing wipes out what the visitor typed'),
      B('‏`replaceChildren` ترمي كل الصفوف وتضع صفوفاً جديدة. الزائر يكتب ملاحظة في الصف الثاني، وتصل بيانات جديدة، فيُرسم كل شيء: **خانته صارت عنصراً آخر**. ضاع ما كتبه، ومكان المؤشر، ومكان التمرير.\n\nثلاث درجات للعلاج. ابدأ من الأولى:\n\n**1. لا ترسم ما يُكتب فيه.** النموذج خارج الجزء الذي يُرسم. وهذا يكفي في أغلب الصفحات.\n\n**2. غيّر ما تغيّر فقط.** لكل صف رقم معرّف. إن كان الصف موجوداً فاكتب فيه، وإلا فاصنعه:\n\n```js\nfunction update(list, orders) {\n  const old = new Map([...list.children].map(li => [li.dataset.id, li]));\n  const rows = orders.map(order => {\n    const li = old.get(String(order.id)) ?? newRow(order);   // the same element again\n    li.querySelector(".state").textContent = order.state;\n    return li;\n  });\n  list.replaceChildren(...rows);      // the gone ones go, and the order is right\n}\n```\n\nانتبه إلى `String`: ما في `dataset` نص، ومفاتيح `Map` تفرّق بين `7` و`"7"`.\n\nوهذا أيضاً ينقل العناصر لحظة من مكانها، **فيضيع التركيز** وإن بقي النص. احفظ العنصر الذي عليه التركيز وأعده إليه:\n\n```js\nconst active = document.activeElement;\nlist.replaceChildren(...rows);\nif (active !== document.activeElement) active.focus();\n```\n\n**3. مكتبة تفعل ذلك لك.** ‏`key` في React هو هذا الرقم المعرّف نفسه.\n\n**بِمَ تعرّف الصف؟** برقم الطلب، لا بمكانه. لو عرّفته بترتيبه وحُذف الأول، لبست الملاحظة صف طلب آخر.\n\n**وهل الرسم الكامل بطيء؟** لمئة صف: لا تشعر به. ولآلاف الصفوف: اعرض خمسين، وزر «المزيد».',
        '`replaceChildren` throws all rows away and puts in new ones. A visitor is typing a note in the second row, new data come, and everything is drawn again: **the field is now another element**. What was typed is lost, and so are the cursor and the place of the scrolling.\n\nThere are three steps of cure. Start with the first:\n\n**1. Do not draw what is typed in.** The form is outside the part that is drawn. On most pages that is enough.\n\n**2. Change only what changed.** Each row has an id. If the row is there, write into it, and if not, make it:\n\n```js\nfunction update(list, orders) {\n  const old = new Map([...list.children].map(li => [li.dataset.id, li]));\n  const rows = orders.map(order => {\n    const li = old.get(String(order.id)) ?? newRow(order);   // the same element again\n    li.querySelector(".state").textContent = order.state;\n    return li;\n  });\n  list.replaceChildren(...rows);      // the gone ones go, and the order is right\n}\n```\n\nMind the `String`: what is in `dataset` is text, and a `Map` knows `7` from `"7"`.\n\nThis too takes the elements out of their place for a moment, so the **focus is lost**, though the text stays. Keep the element that has the focus, and give it back:\n\n```js\nconst active = document.activeElement;\nlist.replaceChildren(...rows);\nif (active !== document.activeElement) active.focus();\n```\n\n**3. A library that does it for you.** The `key` of React is this same id.\n\n**By what do you know a row?** By the number of its order, and not by its place. If you knew it by its place and the first one went away, the note would sit on the row of another order.\n\n**And is drawing everything slow?** For a hundred rows you do not feel it. For thousands: show fifty, and a button “more”.'),
      `<ul id="all"></ul>
<ul id="some"></ul>

<script>
  const orders = [{ id: 1041, state: "new" }, { id: 1042, state: "new" }, { id: 1043, state: "new" }];
  const all = document.querySelector("#all"), some = document.querySelector("#some");

  function newRow(order) {
    const li = document.createElement("li"), state = document.createElement("b"), note = document.createElement("input");
    li.dataset.id = order.id;
    state.className = "state"; state.textContent = order.state;
    li.append(order.id + " ", state, " ", note);
    return li;
  }
  const drawAll = data => all.replaceChildren(...data.map(newRow));
  function update(data) {
    const old = new Map([...some.children].map(li => [li.dataset.id, li]));
    some.replaceChildren(...data.map(order => {
      const li = old.get(String(order.id)) ?? newRow(order);
      li.querySelector(".state").textContent = order.state;
      return li;
    }));
  }

  drawAll(orders); update(orders);
  for (const list of [all, some]) list.children[1].querySelector("input").value = "no sugar";   // somebody types

  // new data: 1041 is gone, 1042 is ready, 1044 is new
  const next = [{ id: 1042, state: "ready" }, { id: 1043, state: "new" }, { id: 1044, state: "new" }];
  drawAll(next); update(next);

  for (const list of [all, some])
    console.log(list.id.padEnd(4), [...list.children].map(li => \`\${li.dataset.id} \${li.querySelector(".state").textContent} "\${li.querySelector("input").value}"\`).join(" | "));
</script>`,
      B('لوحة الطلبات تحدّث نفسها كل عشر ثوانٍ. اشتكى سامي أن الملاحظات «تختفي أحياناً». لم يصدقه أحد، لأن من جرّبها كتب كلمة قصيرة في ثلاث ثوانٍ.', 'The board of orders draws itself again every ten seconds. Sami said that the notes “sometimes go away”. Nobody believed it, as those who tried it typed a short word in three seconds.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول استبدل `ready.append(…)` بـ`ready.append(document.querySelector("#o1041").cloneNode(true))`. كم صفاً صار؟', 'In the first example replace `ready.append(…)` with `ready.append(document.querySelector("#o1041").cloneNode(true))`. How many rows are there now?', 'ثلاثة، واثنان منها بـ`id` واحد. لهذا لا `id` في ما يُنسخ.', 'Three, and two of them have one `id`. That is why what is copied has no `id`.'),
    P('في مثال الاسم الخطر اقرأ ترتيب الأسطر في المخرجات. هل عمل البرنامج الغريب قبل آخر سطر أم بعده؟', 'In the example of the dangerous name read the order of the lines. Did the strange program run before the last line or after it?', 'بعده: الصورة تُطلب أولاً ثم تفشل. الثغرة لا تظهر في السطر الذي سببها.', 'After it: the picture is asked for first, and then fails. The hole does not show at the line that made it.'),
    P('في مثال القالب أضف في HTML سطر `<p class="note">Fresh this week</p>` داخل القالب. هل لمست JavaScript؟', 'In the example of the template add the line `<p class="note">Fresh this week</p>` to the template in the HTML. Did you touch the JavaScript?', 'لا، وظهر السطر في البطاقات الثلاث.', 'No, and the line shows in all three cards.'),
    P('في مثال السلة اكتب دالة `clear()` تُفرغها، ثم نادها واطبع بـ`say`.', 'In the example of the basket write a function `clear()` that empties it, call it, and print with `say`.', 'سطران: `basket = []` ثم `render()`. والأربعة على الشاشة صحيحة.', 'Two lines: `basket = []` and then `render()`. And all four things on the screen are right.'),
    P('في المثال الأخير احذف `String(…)` من `old.get`. ماذا حدث للملاحظة؟ ولماذا لم يظهر خطأ؟', 'In the last example take the `String(…)` out of `old.get`. What happened to the note? And why is there no error?', 'ضاعت: لم يجد أي صف قديم، فصنع كل الصفوف من جديد.', 'It is lost: it found no old row, and made all rows anew.'),
    P('ابحث عن `innerHTML` في أي مشروع عندك، أو في مثال من الإنترنت. لكل سطر اسأل: من كتب ما بين `${ }`؟', 'Look for `innerHTML` in any project you have, or in an example from the internet. For each line ask: who wrote what is in the `${ }`?', 'إن كان الجواب «لا أعرف» فهو `textContent`.', 'If the answer is “I do not know”, it should be `textContent`.')
  ],
  drills: [
    G('js', B('ارسم المنتجات في `#shelf`: لكل منتج `<li>` فيها الاسم ثم `<b>` فيها السعر، هكذا: `Decaf: 28`. وإن كانت المصفوفة فارغة فلتظهر `#empty`، وإلا فلتختفِ. الدالة `show(products)` تُستدعى أكثر من مرة.', 'Draw the products into `#shelf`: for each an `<li>` with the name and then a `<b>` with the price, like this: `Decaf: 28`. If the array is empty, `#empty` shows, and otherwise it does not. The function `show(products)` is called more than once.'),
      `function show(products) {
  const shelf = document.querySelector("#shelf");
  for (const p of products) {
    shelf.innerHTML += \`<li>\${p.name}: <b>\${p.price}</b></li>\`;
  }
}`,
      `const rows = () => $$('#shelf li').map(li => text(li))
show([{ name: 'House', price: 25 }, { name: 'Decaf', price: 28 }])
expect(rows(), ['House: 25', 'Decaf: 28'], 'two products'); expect($$('#shelf b').map(b => text(b)), ['25', '28'], 'the prices in b')
expect(need('#empty').hidden, true, '#empty is hidden')
show([{ name: 'A <i>b</i>', price: 1 }])
expect(rows(), ['A <i>b</i>: 1'], 'called again, with a name that looks like HTML')
show([])
expect([rows(), need('#empty').hidden], [[], false], 'with no products')`,
      [B('‏`replaceChildren(...)` تحل مشكلة النداء الثاني.', '`replaceChildren(...)` cures the second call.'), B('‏`li.append(p.name + ": ", b)`: النص يبقى نصاً.', '`li.append(p.name + ": ", b)`: text stays text.')],
      `function show(products) {
  const rows = products.map(p => {
    const li = document.createElement("li"), b = document.createElement("b");
    b.textContent = p.price;
    li.append(p.name + ": ", b);
    return li;
  });
  document.querySelector("#shelf").replaceChildren(...rows);
  document.querySelector("#empty").hidden = products.length > 0;
}`, { html: `<ul id="shelf"></ul>
<p id="empty" hidden>Sold out today.</p>`, h: 130 }),
    G('js', B('هذه الدالة تعرض مراجعات العملاء، وفيها ثغرتان. أصلحها: الاسم والنص **نص**، والرابط يظهر فقط إن بدأ بـ`https://`، وإلا فلا رابط في البطاقة أبداً.', 'This function shows the reviews of customers, and has two holes. Repair it: the name and the words are **text**, and the link shows only if it starts with `https://`; if not, the card has no link at all.'),
      `function review(r) {
  const el = document.createElement("article");
  el.innerHTML = \`<h3>\${r.name}</h3><p>\${r.words}</p><a href="\${r.site}">site</a>\`;
  return el;
}`,
      `const a = review({ name: 'Reem', words: 'Good & fast', site: 'https://reem.example' })
expect([text(need('h3', a)), text(need('p', a)), a.querySelector('a')?.getAttribute('href')], ['Reem', 'Good & fast', 'https://reem.example'], 'an honest review')
const b = review({ name: '<img src=x>', words: '<b>big</b>', site: 'javascript:alert(1)' })
expect([text(need('h3', b)), text(need('p', b))], ['<img src=x>', '<b>big</b>'], 'tags in a review stay text')
expect([b.querySelectorAll('img, b').length, b.querySelectorAll('a').length], [0, 0], 'pictures, bold and links in the bad one')
expect(review({ name: 'F', words: '', site: 'http://x.example' }).querySelectorAll('a').length, 0, 'a link without https')`,
      [B('اصنع `h3` و`p` بـ`createElement` واملأهما بـ`textContent`.', 'Make the `h3` and the `p` with `createElement`, and fill them with `textContent`.'), B('‏`r.site.startsWith("https://")` قبل أن تصنع `a`.', '`r.site.startsWith("https://")` before you make the `a`.')],
      `function review(r) {
  const el = document.createElement("article");
  const name = document.createElement("h3"), words = document.createElement("p");
  name.textContent = r.name;
  words.textContent = r.words;
  el.append(name, words);

  if (r.site.startsWith("https://")) {
    const link = document.createElement("a");
    link.href = r.site;
    link.textContent = "site";
    el.append(link);
  }
  return el;
}

document.body.append(review({ name: "Reem", words: "Good & fast", site: "https://reem.example" }));`, { html: `<h2>Reviews</h2>`, h: 170 }),
    G('js', B('املأ `#rows` من `orders` بالقالب `#row`. كل صف يأخذ `data-id`، وما كان `late` يأخذ الكلاس `late`. والقالب يبقى صالحاً للمرة القادمة.', 'Fill `#rows` from `orders` with the template `#row`. Each row gets its `data-id`, and those that are `late` get the class `late`. And the template stays good for the next time.'),
      `const orders = [
  { id: 1041, who: "Reem", total: 90, late: false },
  { id: 1042, who: "Abu Ali", total: 25, late: true },
  { id: 1043, who: "Maha", total: 150, late: false }
];
const row = document.querySelector("#row");
document.querySelector("#rows").append(row.content);`,
      `const tr = $$('#rows tr')
expect(tr.map(r => text(r).split(' ').join('')), ['Reem90', 'AbuAli25', 'Maha150'], 'the rows')
expect(tr.map(r => r.dataset.id), ['1041', '1042', '1043'], 'their data-id')
expect(tr.map(r => r.classList.contains('late')), [false, true, false], 'late')
expect(need('#row').content.querySelectorAll('td').length, 2, 'cells that are still in the template')`,
      [B('‏`row.content.firstElementChild.cloneNode(true)` لكل طلب.', '`row.content.firstElementChild.cloneNode(true)` for each order.'), B('‏`classList.toggle("late", o.late)`.', '`classList.toggle("late", o.late)`.')],
      `const orders = [
  { id: 1041, who: "Reem", total: 90, late: false },
  { id: 1042, who: "Abu Ali", total: 25, late: true },
  { id: 1043, who: "Maha", total: 150, late: false }
];
const row = document.querySelector("#row");

document.querySelector("#rows").replaceChildren(...orders.map(o => {
  const tr = row.content.firstElementChild.cloneNode(true);
  tr.dataset.id = o.id;
  tr.classList.toggle("late", o.late);
  tr.querySelector(".who").textContent = o.who;
  tr.querySelector(".total").textContent = o.total;
  return tr;
}));`, { html: `<table>
  <tbody id="rows"></tbody>
</table>
<template id="row">
  <tr><td class="who"></td><td class="total"></td></tr>
</template>`, css: `.late { color: #b3261e; font-weight: bold; }
td { padding: 2px 12px; }`, h: 130 }),
    G('js', B('اكتب `update(orders)`: الصف الموجود **يبقى العنصر نفسه** وتتغير حالته، والجديد يُصنع، والذي ذهب يُحذف، والترتيب كترتيب المصفوفة. ‏`newRow` جاهزة.', 'Write `update(orders)`: a row that exists **stays the same element** and its state changes, a new one is made, one that is gone is removed, and the order is that of the array. `newRow` is ready.'),
      `const list = document.querySelector("#list");
function newRow(order) {
  const li = document.createElement("li"), state = document.createElement("b"), note = document.createElement("input");
  li.dataset.id = order.id;
  li.append(order.id + " ", state, " ", note);
  return li;
}

function update(orders) {
  list.replaceChildren(...orders.map(order => {
    const li = newRow(order);
    li.querySelector("b").textContent = order.state;
    return li;
  }));
}`,
      `const see = () => $$('li').map(li => li.dataset.id + ' ' + text(need('b', li)))
update([{ id: 1, state: 'new' }, { id: 2, state: 'new' }, { id: 3, state: 'new' }])
expect(see(), ['1 new', '2 new', '3 new'], 'the first time')
const two = $$('li')[1]; need('input', two).value = 'no sugar'
update([{ id: 4, state: 'new' }, { id: 3, state: 'new' }, { id: 2, state: 'ready' }])
expect(see(), ['4 new', '3 new', '2 ready'], 'the second time')
assert($$('li')[2] === two, 'the row of order 2 is another element now')
expect(need('input', $$('li')[2]).value, 'no sugar', 'the note of order 2')`,
      [B('ابنِ `Map` من `dataset.id` إلى العنصر قبل الرسم.', 'Before you draw, build a `Map` from `dataset.id` to the element.'), B('‏`old.get(String(order.id)) ?? newRow(order)`.', '`old.get(String(order.id)) ?? newRow(order)`.')],
      `const list = document.querySelector("#list");
function newRow(order) {
  const li = document.createElement("li"), state = document.createElement("b"), note = document.createElement("input");
  li.dataset.id = order.id;
  li.append(order.id + " ", state, " ", note);
  return li;
}

function update(orders) {
  const old = new Map([...list.children].map(li => [li.dataset.id, li]));
  list.replaceChildren(...orders.map(order => {
    const li = old.get(String(order.id)) ?? newRow(order);
    li.querySelector("b").textContent = order.state;
    return li;
  }));
}`, { html: `<ul id="list"></ul>`, h: 150 }),
    D(B('اكتب `changes(before, after)`: مصفوفتان من أرقام الطلبات. أعد `{ added, removed, kept }`، وكل واحدة بترتيب ظهورها في مصفوفتها، و`kept` بترتيب `after`.', 'Write `changes(before, after)`: two arrays of order numbers. Return `{ added, removed, kept }`, each in the order of its own array, and `kept` in the order of `after`.'),
      `function changes(before, after) {
  return { added: after, removed: before, kept: [] };
}`,
      { test: `expect(changes([1, 2, 3], [3, 4, 2]), { added: [4], removed: [1], kept: [3, 2] }, 'one came, one went')
expect(changes([], [7, 8]), { added: [7, 8], removed: [], kept: [] }, 'the first drawing')
expect(changes([7, 8], []), { added: [], removed: [7, 8], kept: [] }, 'all gone')
expect(changes([5], [5]), { added: [], removed: [], kept: [5] }, 'nothing changed')` },
      [B('ابنِ `Set` من كل مصفوفة.', 'Build a `Set` from each array.'), B('ثلاثة `filter` تكفي.', 'Three times `filter` is enough.')],
      `function changes(before, after) {
  const old = new Set(before), now = new Set(after);
  return {
    added: after.filter(id => !old.has(id)),
    removed: before.filter(id => !now.has(id)),
    kept: after.filter(id => old.has(id))
  };
}`)
  ],
  code: [
    C(B('صفحة ترسم نفسها من بياناتها', 'A page that draws itself from its data'), `function make(tag, props = {}, ...children) {          // text stays text
  const el = Object.assign(document.createElement(tag), props);
  el.append(...children);
  return el;
}

let state = { products: [], basket: [] };              // the only truth

function change(part) {                                // the only way to change it
  state = { ...state, ...part };
  render();
}

function render() {                                    // the only place that writes to the page
  const bags = state.basket.reduce((n, line) => n + line.bags, 0);
  document.querySelector("#count").textContent = bags;
  document.querySelector("#empty").hidden = bags > 0;
  document.querySelector("#list").replaceChildren(
    ...state.basket.map(line => make("li", { className: "line" }, line.name, " × ", make("b", {}, String(line.bags))))
  );
}

change({ basket: [{ name: "House blend", bags: 2 }] });`, { show: 1, lang: 'js' })
  ],
  words: [
    W('append', 'يضيف في الآخر', 'to put at the end of a list or an element', 'Append the row to the table.'),
    W('clone', 'نسخة مطابقة', 'an exact copy, and the act of making it', 'We clone the template for each order.'),
    W('injection', 'إدخال كود غريب مع البيانات', 'code that comes in with the data and is run', 'The name field was open to injection.'),
    W('XSS', 'برنامج غريب يعمل في صفحتك', 'a stranger\'s script that runs in your page, with your visitor\'s rights', 'This line is open to XSS.'),
    W('sanitize', 'ينظّف نصاً من HTML الخطر', 'to take what is dangerous out of a piece of HTML', 'We sanitize the HTML of the newsletter.'),
    W('redraw', 'يرسم من جديد', 'to draw again from the data as they are now', 'We redraw the list after each change.')
  ],
  read: [
    R('MDN: The template element', 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/template', 'مثال الجدول: القالب والنسخ والملء في صفحة واحدة.', 'The example with the table: the template, the copy and the filling on one page.'),
    R('OWASP: DOM based XSS prevention', 'https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html', 'اقرأ القاعدة الأولى والجدول، وعد إليها حين تكتب رابطاً من بيانات.', 'Read the first rule and the table, and come back when you write a link from data.')
  ],
  challenge: B('خذ صفحة الأسبوع الماضي، واحذف صفوف جدولها من HTML، وضع صفاً واحداً في `<template>`، واكتب الطلبات مصفوفة في JavaScript. ارسم الجدول والأرقام الأربعة فوقه من المصفوفة وحدها. ثم أضف طلباً في الكونسول ونادِ `render()`: إن تغيّر رقم واحد ولم يتغير غيره، ففي الصفحة حقيقتان.',
        'Take last week\'s page, remove the rows of its table from the HTML, put one row into a `<template>`, and write the orders as an array in JavaScript. Draw the table and the four numbers above it from the array alone. Then add an order in the console and call `render()`: if one number changes and another does not, the page has two truths.'),
  quiz: [
    T(B('أي طريقة تصنع عنصراً جديداً؟ أكمل: `document.____("li")`', 'Which method makes a new element? Complete: `document.____("li")`'), ['createElement'], B('لا يظهر في الصفحة حتى تضعه فيها بـ`append` مثلاً.', 'It does not show until you put it into the page, for instance with `append`.'), {}),
    T(B('في `#a` ثلاثة عناصر وفي `#b` لا شيء. كتبت: `b.append(a.firstElementChild)`. كم بقي في `#a`؟', '`#a` has three elements and `#b` has none. You wrote `b.append(a.firstElementChild)`. How many are left in `#a`?'), ['2', 'two'], B('العنصر يكون في مكان واحد فقط، فانتقل ولم يُنسخ.', 'An element is in one place, so it moved and was not copied.'), {}),
    T(B('أي كلمة بين القوسين تجعل النسخة تشمل ما في الداخل؟ `el.cloneNode(____)`', 'Which word in the brackets makes the copy include what is inside? `el.cloneNode(____)`'), ['true'], B('بدونها تحصل على الغلاف وحده، فارغاً بلا أبناء.', 'Without it you get an empty cover.'), {}),
    Q(B('اسم عميل وصل من n8n. كيف يدخل الصفحة؟', 'The name of a customer came from n8n. How does it go into the page?'), [
      '`el.textContent = name`',
      '`el.innerHTML = name`',
      '`el.outerHTML = name`',
      '`document.write(name)`'
    ], B('الثلاثة الأخرى تقرأ الاسم كـHTML، ولا تعرف من كتبه.', 'The other three read the name as HTML, and you do not know who wrote it.')),
    Q(B('لماذا لا يكفي أن نمنع `<` في خانة الاسم؟', 'Why is it not enough to forbid `<` in the field for the name?'), [
      B('البيانات تأتي من أبواب أخرى أيضاً', 'data come in by other doors too'),
      B('الناس يحتاجون إلى `<` في أسمائهم كثيراً', 'people often need a `<` in their names'),
      B('المتصفح يضيفها من جديد', 'the browser adds it again'),
      B('المنع يبطئ الصفحة', 'forbidding it slows the page')
    ], B('ملف CSV، وAPI، والرابط نفسه. احمِ الدخول إلى الصفحة لا الخانة.', 'A CSV file, an API, the address itself. Guard the way into the page, not the field.')),
    Q(B('أين يجب أن يكون مجموع السلة؟', 'Where should the sum of the basket be kept?'), [
      B('لا يُحفظ، يُحسب عند الرسم', 'nowhere, it is worked out when drawn'),
      B('في متغير `total` يتغير مع كل زر', 'in a `total` that each button changes'),
      B('في الصفحة، ونقرؤه منها', 'in the page, and we read it there'),
      B('في `data-total` على السلة', 'in a `data-total` on the basket')
    ], B('ما يُحسب من غيره إن حُفظ صار حقيقة ثانية، وستختلفان.', 'What follows from something else becomes a second truth when you keep it, and they will differ.')),
    Q(B('لوحة تُرسم كل عشر ثوانٍ، وفي كل صف خانة ملاحظة. ما أفضل علاج لضياع ما يُكتب؟', 'A board is drawn every ten seconds, and each row has a field for a note. What is the best cure for lost notes?'), [
      B('أُبقي عنصر الصف نفسه حسب رقمه', 'keep each row\'s element by its id'),
      B('أرسم كل دقيقة بدل عشر ثوانٍ', 'draw once a minute, not every ten seconds'),
      B('أكتب تنبيهاً للموظفين بجانب اللوحة', 'put a warning next to the board'),
      B('أستخدم `innerHTML` لأنها أسرع', 'use `innerHTML`, as it is faster')
    ], B('التأخير يقلل الضياع ولا يمنعه. والعنصر الباقي يحفظ ما فيه.', 'A longer wait makes it rarer and does not stop it. An element that stays keeps what is in it.')),
    Q(B('بِمَ نعرف صف الطلب حين نحدّث القائمة؟', 'By what do we know the row of an order when we update the list?'), [
      B('برقم الطلب', 'by the order number'),
      B('بمكانه في القائمة', 'by its place in the list'),
      B('باسم العميل', 'by the customer\'s name'),
      B('بوقت الرسم', 'by the time of drawing')
    ], B('المكان يتغير، والاسم يتكرر، والرقم لا يفعل هذا ولا ذاك.', 'Places change and names repeat, and the number does neither.')),
    O(B('رتّب ما يحدث حين يُضغط «أضف إلى السلة»:', 'Put in order what happens when “add to basket” is pressed.'), [
      B('نعرف أي منتج', 'we find out which product'),
      B('نغيّر مصفوفة السلة', 'we change the array of the basket'),
      B('ننادي `render()`', 'we call `render()`'),
      B('يُحسب المجموع من السلة', 'the sum is worked out from the basket'),
      B('يُكتب المجموع على الشاشة', 'the sum is written on the screen')
    ], B('البيانات تتغير أولاً، ثم تُرسم الشاشة صورة منها.', 'First the data, and the screen is a picture of them.'))
  ]
};
