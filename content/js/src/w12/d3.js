// JavaScript week 12, day 3 — events: a function that waits for a press, what the browser does by itself, one listener for a whole list, the keyboard (also with Arabic letters), and waiting until the typing stops.
// Checked 2027-01-02 in Edge.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('الأحداث: الصفحة تسمع وتجيب', 'Events: the page listens and answers'),
  goal: B('تستجيب للضغط والكتابة والمفاتيح، وتمنع ما يفعله المتصفح من نفسه حين يلزم، وتضع مستمعاً واحداً لقائمة تتغير، وتكتب اختصاراً يعمل بالعربية، وتنتظر حتى يتوقف الزائر عن الكتابة.',
        'You answer presses, typing and keys, stop what the browser does by itself when you have to, use one listener for a list that changes, write a shortcut that works with Arabic letters, and wait until the visitor stops typing.'),
  learn: [
    L(B('دالة تنتظر ضغطة', 'A function that waits for a press'),
      B('حتى الآن يعمل برنامجك مرة من أوله إلى آخره. الصفحة تحتاج إلى غير ذلك: «**حين** يُضغط هذا، افعل ذاك».\n\n```js\nbutton.addEventListener("click", addBag);\n```\n\nثلاثة أشياء: **مَن** (الزر)، و**ماذا** (`"click"`)، و**الدالة** التي يناديها المتصفح حين يحدث.\n\n**بلا أقواس.** ‏`addBag` هي الدالة نفسها، تعطيها للمتصفح ليناديها لاحقاً. ‏`addBag()` تناديها **الآن**، وتعطيه ما أعادته: لا شيء.\n\n**والمتصفح يعطي دالتك كائناً** فيه ما حدث:\n\n```js\ninput.addEventListener("input", event => {\n  console.log(event.type, event.target.value);\n});\n```\n\n‏`event.target` هو العنصر الذي حدث فيه الأمر.\n\n| الحدث | متى؟ |\n|---|---|\n| `click` | ضغطة، بالفأرة أو الإصبع أو Enter على زر |\n| `input` | **كل حرف** يُكتب أو يُلصق |\n| `change` | اكتملت القيمة: ترك الخانة، أو اختار من القائمة |\n| `submit` | أُرسل النموذج (غداً) |\n| `keydown` | ضُغط مفتاح |\n| `focusin` و`focusout` | دخل إلى الخانة، أو خرج منها |\n\n**وكل إضافة تزيد.** إن كتبت السطر مرتين بدالتين مختلفتين عملتا معاً. ومن يضع `addEventListener` **داخل** `render()` على عنصر باقٍ، يضيف دالة كل مرة: بعد خمس رسمات، الضغطة الواحدة تضيف خمس علب.\n\n**لمرة واحدة:** ‏`{ once: true }` في آخر السطر. **وللإزالة:** ‏`removeEventListener` بالدالة نفسها، فيجب أن يكون لها اسم.\n\nولا تكتب `onclick="…"` في HTML: البرنامج يتوزع بين ملفين، وسياسات الأمان تمنعه.',
        'Until now your program runs once, from the top to the end. A page needs something else: “**when** this is pressed, do that”.\n\n```js\nbutton.addEventListener("click", addBag);\n```\n\nThree things: **who** (the button), **what** (`"click"`), and the **function** that the browser calls when it happens.\n\n**Without brackets.** `addBag` is the function itself, which you give to the browser to call later. `addBag()` calls it **now**, and gives the browser what it returned: nothing.\n\n**And the browser gives your function an object** with what happened:\n\n```js\ninput.addEventListener("input", event => {\n  console.log(event.type, event.target.value);\n});\n```\n\n`event.target` is the element where it happened.\n\n| The event | When? |\n|---|---|\n| `click` | a press, by mouse, by finger, or by Enter on a button |\n| `input` | **each letter** that is typed or pasted |\n| `change` | the value is complete: the field was left, or something was chosen from a list |\n| `submit` | the form is sent (tomorrow) |\n| `keydown` | a key went down |\n| `focusin` and `focusout` | the field was entered, or left |\n\n**And each one adds.** If you write the line twice with two different functions, both run. Those who put an `addEventListener` **inside** `render()`, on an element that stays, add a function each time: after five drawings, one press adds five bags.\n\n**For one time only:** `{ once: true }` at the end of the line. **To take it away:** `removeEventListener` with the same function, so it must have a name.\n\nAnd do not write `onclick="…"` in the HTML: the program gets spread over two files, and security policies forbid it.'),
      `<button id="add">Add a bag</button> <b id="count">0</b>
<p><label>Name <input id="name"></label></p>

<script>
  const add = document.querySelector("#add"), count = document.querySelector("#count"), name = document.querySelector("#name");
  let bags = 0;
  const addBag = () => { bags += 1; count.textContent = bags; };

  add.addEventListener("click", addBag);
  add.addEventListener("click", addBag);                     // the same function again: ignored
  add.click(); add.click();
  console.log("two presses:", bags);

  add.addEventListener("click", () => addBag());             // a NEW function: one more
  add.click();
  console.log("one press more:", bags);

  add.addEventListener("click", () => console.log("only the first time"), { once: true });
  add.click(); add.click();

  for (const type of ["input", "change"]) name.addEventListener(type, e => console.log(e.type + ":", e.target.value));
  console.log("now press the button, and type your name; leave the field at the end");
</script>`,
      B('كتبت `addEventListener("click", remove())` بقوسين، فحُذف الطلب عند فتح الصفحة، والزر لا يفعل شيئاً. لا خطأ في الكونسول. ما يعمل قبل الضغط: ابحث عن القوسين.', 'You wrote `addEventListener("click", remove())` with brackets. The order was removed when the page opened, and the button does nothing. There is no error in the console. What runs before the press: look for the brackets.'), { run: 'html' }),
    L(B('ما يفعله المتصفح من نفسه', 'What the browser does by itself'),
      B('لبعض الأحداث فعل جاهز: الرابط ينقلك، والمربع ينقلب، والنموذج **يُرسَل وتُعاد تحميل الصفحة**. يعمل المتصفح دالتك أولاً، ثم ينفّذ فعله. ولمنعه:\n\n```js\nform.addEventListener("submit", event => {\n  event.preventDefault();        // first line, before anything can go wrong\n  save(new FormData(form));\n});\n```\n\n**ولماذا أول سطر؟** لو وقع خطأ قبله توقفت الدالة، ونفّذ المتصفح فعله: تُعاد الصفحة، ويختفي الخطأ من الكونسول قبل أن تقرأه.\n\n**الزر داخل نموذج يرسله**، لأن نوعه الأصلي `submit`. زر «أضف سطراً» في النموذج يرسل الطلب! اكتب النوع دائماً:\n\n```html\n<button type="button">Add a line</button>\n```\n\n**لا تمنع ما يحتاجه الناس.** منع الضغط بالزر الأيمن، ومنع اللصق في خانة كلمة السر (فلا يعمل مدير كلمات السر)، وخطف Ctrl+F. كل منع يكسر عادة عند أحد.\n\n**والأفضل ألا تحتاج إليه:** رابط فيه `href="#"` يُمنع ثم يعمل كزر، هو زر. اكتب `<button>`. ويعمل معه Enter والمسافة والقارئ.\n\n**ومتى لا ينفع؟** بعض الأحداث تأتي بعد فوات الأوان ولا تُمنع، مثل `input`: الحرف كُتب. ‏`event.cancelable` تخبرك. ولمنع حروف في خانة، صحّح القيمة أو أظهر رسالة، لا تقاوم المفاتيح.',
        'Some events have something ready that follows: a link takes you away, a checkbox turns, a form **is sent and the page loads again**. The browser runs your function first, and then does its own thing. To stop that:\n\n```js\nform.addEventListener("submit", event => {\n  event.preventDefault();        // first line, before anything can go wrong\n  save(new FormData(form));\n});\n```\n\n**And why the first line?** If there is an error before it, the function stops, and the browser does its own thing: the page loads again, and the error is gone from the console before you read it.\n\n**A button in a form sends it**, as its type is `submit` unless you say otherwise. A button “add a line” in a form sends the order! Always write the type:\n\n```html\n<button type="button">Add a line</button>\n```\n\n**Do not stop what people need.** No right click, no pasting into the field for a password (so the password manager does not work), a stolen Ctrl+F. Each one breaks a habit of somebody.\n\n**And best is not to need it:** a link with `href="#"` that is stopped, and then works like a button, is a button. Write `<button>`. Then Enter, the space bar and a screen reader work with it.\n\n**And when does it not help?** Some events come too late to be stopped, such as `input`: the letter is written. `event.cancelable` tells you. To keep letters out of a field, correct the value or show a message, and do not fight the keys.'),
      `<label><input type="checkbox" id="free"> free delivery</label>
<label><input type="checkbox" id="gift"> gift</label>
<input id="bags" value="2">

<script>
  const at = id => document.querySelector(id);

  at("#gift").addEventListener("click", e => {
    if (!at("#free").checked) { e.preventDefault(); console.log("no gift without free delivery"); }
  });

  at("#gift").click();  console.log("gift:", at("#gift").checked);      // stopped: it stays empty
  at("#free").click();  at("#gift").click();
  console.log("gift:", at("#gift").checked);

  at("#bags").addEventListener("input", e => {
    e.preventDefault();                                                 // too late
    console.log("can it be stopped?", e.cancelable, "| the value:", e.target.value);
  });
  at("#bags").value = "2x";
  at("#bags").dispatchEvent(new Event("input", { bubbles: true }));

  const b = document.createElement("button");
  console.log("the type of a new button:", b.type);
</script>`,
      B('النموذج «لا يعمل أحياناً»: تومض الصفحة وتختفي القيم. السبب خطأ في السطر الأول من الدالة، قبل `preventDefault`. شغّل `Preserve log` في الكونسول لترى ما يسبق إعادة التحميل.', 'The form “sometimes does not work”: the page blinks, and the values are gone. The reason is an error in the first line of the function, before the `preventDefault`. Turn on `Preserve log` in the console to see what came before the page loaded again.'), { run: 'html' }),
    L(B('مستمع واحد لمئة زر', 'One listener for a hundred buttons'),
      B('الضغطة على زر داخل بطاقة داخل قائمة لا تقف عند الزر. يسمعها الزر، ثم البطاقة، ثم القائمة، ثم `body`. تصعد كفقاعة في الماء (bubbling):\n\n```text\ndocument  ▲\n  └ ul    │  the listener is here\n     └ li │\n        └ button   ◄── the press\n```\n\nفبدل مستمع على كل زر، ضع **واحداً على القائمة**، واسأل: من أين جاءت؟\n\n```js\nlist.addEventListener("click", event => {\n  const button = event.target.closest("[data-do]");\n  if (!button) return;                       // pressed between the buttons\n\n  const id = Number(button.closest("li").dataset.id);\n  if (button.dataset.do === "add") add(id);\n  if (button.dataset.do === "remove") remove(id);\n});\n```\n\n**لماذا `closest` لا `target` مباشرة؟** في الزر أيقونة `<svg>`. من ضغط عليها فـ`target` هي الأيقونة، لا الزر. ‏`closest` تصعد إليه.\n\n**وما المكسب؟**\n\n- **البطاقة التي ستُرسم غداً تعمل.** المستمع على القائمة، والقائمة باقية.\n- لا مستمعات تتراكم مع كل `render()`.\n- كل أفعال القائمة في مكان واحد تقرؤه.\n\n**فرّق بين اثنين:** ‏`event.target` حيث وقعت الضغطة. و`event.currentTarget` العنصر الذي وضعت عليه المستمع.\n\n**وما لا يصعد:** ‏`focus` و`blur`. استخدم `focusin` و`focusout`، وهما يصعدان.\n\n**و`stopPropagation()`؟** توقف الصعود. تجنّبها: في مكان آخر قائمة تنغلق حين «يضغط أحد في أي مكان»، ولن تصلها الضغطة. اسأل بـ`closest` بدلاً من أن توقف.',
        'A press on a button in a card in a list does not stop at the button. The button hears it, then the card, then the list, then the `body`. It goes up like a bubble in water:\n\n```text\ndocument  ▲\n  └ ul    │  the listener is here\n     └ li │\n        └ button   ◄── the press\n```\n\nSo in place of a listener on each button, put **one on the list**, and ask: where did it come from?\n\n```js\nlist.addEventListener("click", event => {\n  const button = event.target.closest("[data-do]");\n  if (!button) return;                       // pressed between the buttons\n\n  const id = Number(button.closest("li").dataset.id);\n  if (button.dataset.do === "add") add(id);\n  if (button.dataset.do === "remove") remove(id);\n});\n```\n\n**Why `closest`, and not just the `target`?** There is an `<svg>` icon in the button. If that was pressed, the `target` is the icon and not the button. `closest` goes up to it.\n\n**And what do you win?**\n\n- **The card that is drawn tomorrow works.** The listener is on the list, and the list stays.\n- No listeners pile up with each `render()`.\n- All that the list can do is in one place to read.\n\n**Know these two apart:** `event.target` is where the press was. `event.currentTarget` is the element that you put the listener on.\n\n**What does not go up:** `focus` and `blur`. Use `focusin` and `focusout`, which do.\n\n**And `stopPropagation()`?** It stops the way up. Keep away from it: somewhere else a menu closes when “somebody presses anywhere”, and the press will not get there. Ask with `closest`, and do not stop it.'),
      `<ul id="list">
  <li data-id="1">House <button data-do="add"><b>+</b></button> <button data-do="remove">x</button></li>
  <li data-id="2">Decaf <button data-do="add"><b>+</b></button> <button data-do="remove">x</button></li>
</ul>

<script>
  const list = document.querySelector("#list");

  list.addEventListener("click", e => {
    const button = e.target.closest("[data-do]");
    const where = \`target <\${e.target.tagName.toLowerCase()}>\`;
    if (!button) return console.log(where, "-> nothing to do");
    const li = button.closest("li");
    console.log(where, "->", button.dataset.do, li.dataset.id, "| the listener is on", e.currentTarget.id);
    if (button.dataset.do === "remove") li.remove();
  });

  list.querySelector("b").click();                       // on the sign in the button
  list.querySelector("li").click();                      // next to the buttons
  list.querySelector("[data-do=remove]").click();

  // a row that did not exist when the listener was made
  const late = document.querySelector("li").cloneNode(true);
  late.dataset.id = "3";
  list.append(late);
  late.querySelector("button").click();
</script>`,
      B('وضعت مستمعاً على كل زر بـ`forEach` عند فتح الصفحة. أول خمسة منتجات تعمل، وما يضيفه البحث لا يستجيب. الأزرار الجديدة لم تكن موجودة حين عملت الحلقة.', 'You put a listener on each button with a `forEach` when the page opened. The first five products work, and those that the search brings in do not answer. The new buttons were not there when the loop ran.'), { run: 'html' }),
    L(B('لوحة المفاتيح', 'The keyboard'),
      B('الزر `<button>` يعمل بـEnter والمسافة بلا كود منك. لوحة المفاتيح تحتاجها لأمور أخرى: Escape يغلق، والأسهم تنقل بين الخيارات، واختصار للبحث.\n\n```js\ndocument.addEventListener("keydown", event => {\n  if (event.key === "Escape") closeMenu();\n});\n```\n\n‏`event.key` ما كتبه المفتاح: `"a"` و`"A"` و`"Enter"` و`"ArrowDown"` و`" "` للمسافة.\n\n**وهنا فخ لا يراه من يكتب بالإنجليزية.** اختصار الحفظ Ctrl+S، ولوحة هدى على العربية. المفتاح نفسه يعطي `event.key === "س"`، فلا يعمل الاختصار. المكان على اللوحة في `event.code`، ولا يتغير مع اللغة:\n\n| ضُغط المفتاح نفسه | `event.key` | `event.code` |\n|---|---|---|\n| اللوحة إنجليزية | `"s"` | `"KeyS"` |\n| اللوحة عربية | `"س"` | `"KeyS"` |\n\n**القاعدة:** ‏`key` للمفاتيح ذات الأسماء (Escape، الأسهم) ولما يُكتب. و`code` للاختصارات بحرف.\n\n**ثلاثة شروط للاختصار:**\n\n1. **لا تسرق.** ‏Ctrl+P وCtrl+F وCtrl+T للمتصفح.\n2. **لا يعمل أثناء الكتابة.** اختصار بحرف واحد مثل `/` يجب أن يسأل: هل `event.target` خانة؟\n3. **اكتبه بجانب الزر.** ما لا يُرى لا يُستخدم.\n\n**‏`event.repeat`** صحيحة حين يبقى المفتاح مضغوطاً. افحصها قبل أن تضيف علبة.\n\n**وفي لغات تُركَّب حروفها** كاليابانية، Enter يؤكد الكلمة ولا يرسلها. ‏`event.isComposing` تقول ذلك.\n\nوإن كان على عنصر `<div>` مستمع `click` فقط، فمن لا يستخدم الفأرة لا يصل إليه. اجعله زراً.',
        'A `<button>` works with Enter and the space bar without any code of yours. You need the keyboard for other things: Escape closes, the arrows go from one choice to the next, a shortcut for the search.\n\n```js\ndocument.addEventListener("keydown", event => {\n  if (event.key === "Escape") closeMenu();\n});\n```\n\n`event.key` is what the key wrote: `"a"`, `"A"`, `"Enter"`, `"ArrowDown"`, and `" "` for the space bar.\n\n**And here is a trap that those who type in English do not see.** The shortcut to save is Ctrl+S, and Huda\'s keyboard is set to Arabic. The same key gives another letter in `event.key`, `"س"`, and the shortcut does not work. The place on the keyboard is in `event.code`, and it does not change with the language:\n\n| The same key is pressed | `event.key` | `event.code` |\n|---|---|---|\n| the keyboard is in English | `"s"` | `"KeyS"` |\n| the keyboard is in Arabic | `"س"` | `"KeyS"` |\n\n**The rule:** `key` for the keys with names (Escape, the arrows) and for what is typed. And `code` for shortcuts with a letter.\n\n**Three conditions for a shortcut:**\n\n1. **Do not steal.** Ctrl+P, Ctrl+F and Ctrl+T belong to the browser.\n2. **It does not work while somebody is typing.** A shortcut of one sign, like `/`, has to ask: is the `event.target` a field?\n3. **Write it next to the button.** What is not seen is not used.\n\n**`event.repeat`** is true while a key is held down. Check it before you add a bag.\n\n**And in languages that put letters together**, like Japanese, Enter confirms the word and does not send it. `event.isComposing` tells you.\n\nAnd if a `<div>` has only a `click` listener, those without a mouse do not get to it. Make it a button.'),
      `<label>Search <input id="q"></label> <button id="save">Save (Ctrl+S)</button>

<script>
  const q = document.querySelector("#q");

  document.addEventListener("keydown", e => {
    const typing = e.target.matches("input, textarea, select");
    if (e.ctrlKey && e.code === "KeyS") { e.preventDefault(); return console.log("saved, with the key", e.key); }
    if (e.key === "/" && !typing) { e.preventDefault(); q.focus(); return console.log("go to the search"); }
    if (e.key === "/" && typing) return console.log("a / is typed, and nothing else happens");
    if (e.key === "Escape" && typing) { q.value = ""; return console.log("the search is empty"); }
  });

  // what a keyboard would send
  const press = (el, key, code, more = {}) => el.dispatchEvent(new KeyboardEvent("keydown", { key, code, bubbles: true, cancelable: true, ...more }));
  press(document.body, "s", "KeyS", { ctrlKey: true });
  press(document.body, "س", "KeyS", { ctrlKey: true });      // the same key, the keyboard is in Arabic
  press(document.body, "/", "Slash");
  press(q, "/", "Slash");
  press(q, "Escape", "Escape");
  console.log("now press in the page and try it with your own keyboard");
</script>`,
      B('اختصار الحفظ عمل عند المبرمج، ولم يعمل عند أي موظف في المتجر. ستة أشهر وهم يضغطون الزر، ولم يخبره أحد: ظنوا أن الاختصار «للإنجليزية فقط».', 'The shortcut to save worked for the programmer, and for nobody in the shop. For six months they pressed the button, and nobody told: they thought the shortcut was “only for English”.'), { run: 'html' }),
    L(B('انتظر حتى يتوقف عن الكتابة', 'Wait until the typing stops'),
      B('خانة بحث تسأل الخادم مع كل حرف. من كتب `yirgacheffe` أرسل أحد عشر سؤالاً، عشرة منها لا تعنيه. المطلوب: **اسأل حين يتوقف لحظة**. اسم هذا debounce.\n\nالأداة مؤقت، له دالتان:\n\n```js\nconst timer = setTimeout(search, 300);    // call search after 300 ms\nclearTimeout(timer);                      // no, forget it\n```\n\nوالفكرة: كل حرف يُلغي الموعد السابق ويحجز موعداً جديداً. فلا يصل إلى الموعد إلا من سكت 300 جزء من الألف:\n\n```js\nfunction debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\ninput.addEventListener("input", debounce(search, 300));\n```\n\nهي الإغلاق من الأسبوع السادس: `timer` متغير خاص، تراه الدالة المُعادة في كل نداء.\n\n**كم أنتظر؟**\n\n| العمل | |\n|---|---|\n| بحث في الخادم | 250 – 400 |\n| حفظ مسودة | 500 – 1000 |\n| تصفية قائمة في الصفحة نفسها | **لا تنتظر**، الفرق يُرى |\n\n**اصنعها مرة واحدة.** ‏`input.addEventListener("input", () => debounce(search, 300)())` تصنع مؤقتاً جديداً مع كل حرف، فلا يلغي أحد أحداً، وتُرسل كلها متأخرة.\n\n**ولا تضعها على ما يجب أن يحدث:** زر الشراء لا ينتظر. عطّله أثناء الإرسال (غداً).\n\n**والحرف الأخير؟** كتب ثم ضغط Enter فوراً. اجعل Enter يبحث مباشرة، ولا تجبره على الانتظار.',
        'A search field asks the server with each letter. Somebody who typed `yirgacheffe` sent eleven questions, and ten of them mean nothing. What we want: **ask when the typing stops for a moment**. This is called to debounce.\n\nThe tool is a timer, with two functions:\n\n```js\nconst timer = setTimeout(search, 300);    // call search after 300 ms\nclearTimeout(timer);                      // no, forget it\n```\n\nAnd the idea: each letter cancels the last appointment and makes a new one. So only those who are silent for 300 thousandths of a second get to it:\n\n```js\nfunction debounce(fn, ms) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n}\ninput.addEventListener("input", debounce(search, 300));\n```\n\nIt is the closure of week six: `timer` is a private variable that the returned function sees at each call.\n\n**How long do you wait?**\n\n| The work | |\n|---|---|\n| a search on the server | 250 – 400 |\n| saving a draft | 500 – 1000 |\n| filtering a list in the page itself | **do not wait**, the difference is seen |\n\n**Make it once.** `input.addEventListener("input", () => debounce(search, 300)())` makes a new timer with each letter, so none cancels another, and all are sent, only later.\n\n**And do not put it on what has to happen:** a button to buy does not wait. Turn it off while it sends (tomorrow).\n\n**And the last letter?** Somebody types and presses Enter at once. Let Enter search directly, and do not make them wait.'),
      `<label>Search <input id="q"></label>

<script>
  const q = document.querySelector("#q");
  function debounce(fn, ms) {
    let timer;
    return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
  }

  let every = 0, wrong = 0;
  q.addEventListener("input", () => every++);
  q.addEventListener("input", () => debounce(() => wrong++, 60)());                  // a new timer each time
  q.addEventListener("input", debounce(e => console.log("asked the server for:", e.target.value), 60));

  // somebody types, one letter every 10 ms, and stops
  [..."decaf"].forEach((letter, i) => setTimeout(() => {
    q.value += letter;
    q.dispatchEvent(new Event("input", { bubbles: true }));
  }, i * 10));

  setTimeout(() => console.log("letters:", every, "| questions with a new timer each time:", wrong), 300);
</script>`,
      B('حفظت المسودة بعد ثانيتين من آخر حرف. العميل كتب العنوان وأغلق الصفحة في الثانية الأولى، فضاع. مع كل انتظار اسأل: ماذا لو غادر الآن؟ واحفظ أيضاً عند حدث `visibilitychange`.', 'The draft was saved two seconds after the last letter. A customer typed the address and closed the page in the first second, and it was lost. With each waiting ask: what if they leave now? Save at the event `visibilitychange` too.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول اكتب اسمك في الخانة ثم اضغط في مكان آخر. كم مرة ظهر `input` وكم مرة `change`؟', 'In the first example type your name into the field, and then press somewhere else. How often did `input` show, and how often `change`?', '‏`input` بعدد الحروف، و`change` مرة واحدة عند الخروج.', '`input` once for each letter, and `change` once, when you left.'),
    P('في مثال المربعات احذف `e.preventDefault()` الأول. ماذا تقول أول نتيجة؟', 'In the example of the checkboxes take the first `e.preventDefault()` away. What does the first result say?', '‏`gift: true` مع أن الرسالة ظهرت: الرسالة وحدها لا تمنع.', '`gift: true`, though the message showed: a message alone stops nothing.'),
    P('في مثال القائمة استبدل `e.target.closest("[data-do]")` بـ`e.target`. أي ضغطة لم تعد تعمل؟', 'In the example of the list replace `e.target.closest("[data-do]")` with `e.target`. Which press no longer works?', 'الضغطة على علامة `+`: هي `<b>`، وليس عليها `data-do`.', 'The press on the sign `+`: it is a `<b>`, and has no `data-do`.'),
    P('في مثال لوحة المفاتيح اضغط داخل الصفحة، ثم جرّب `/` وEscape وCtrl+S، ولوحتك على العربية.', 'In the example of the keyboard press in the page, and then try `/`, Escape and Ctrl+S, with your keyboard set to Arabic.', '‏Ctrl+S يعمل باللغتين. و`/` ليست في المكان نفسه على اللوحة العربية.', 'Ctrl+S works in both. And the `/` is not in the same place on an Arabic keyboard.'),
    P('في المثال الأخير غيّر 60 في البحث إلى 5. كم سؤالاً أُرسل؟', 'In the last example change the 60 of the search to 5. How many questions were sent?', 'خمسة تقريباً: الانتظار أقصر من المسافة بين الحروف.', 'About five: the wait is shorter than the time between two letters.'),
    P('افتح موقعاً تشتري منه، واستخدمه دقيقة بلا فأرة: Tab وEnter وEscape فقط. أين علقت؟', 'Open a shop you buy from and use it for a minute without a mouse: only Tab, Enter and Escape. Where did you get stuck?', 'حيث وضعوا `click` على ما ليس زراً.', 'Where they put a `click` on something that is no button.')
  ],
  drills: [
    G('js', B('زر يضيف علبة وزر ينقص علبة، والعدد لا ينزل تحت الصفر. اكتب العدد في `#count`. وعند الصفر يصير زر `#less` معطلاً.', 'One button adds a bag and one takes a bag away, and the number does not go below zero. Write it into `#count`. And at zero the button `#less` is disabled.'),
      `let bags = 0;
const count = document.querySelector("#count");

document.querySelector("#more").addEventListener("click", count.textContent = bags + 1);`,
      `const less = need('#less')
expect([text('#count'), less.disabled], ['0', true], 'at the start: number, and is #less disabled')
click('#more'); click('#more')
expect([text('#count'), less.disabled], ['2', false], 'after two presses on more')
click('#less'); click('#less'); click('#less')
expect([text('#count'), less.disabled], ['0', true], 'after three presses on less')`,
      [B('أعطِ `addEventListener` دالة، لا نتيجة.', 'Give `addEventListener` a function, and not a result.'), B('دالة `render()` واحدة تكتب العدد وتضبط `disabled`، ونادها في البداية أيضاً.', 'One `render()` writes the number and sets `disabled`. Call it at the start too.')],
      `let bags = 0;
const count = document.querySelector("#count"), less = document.querySelector("#less");

function render() {
  count.textContent = bags;
  less.disabled = bags === 0;
}

document.querySelector("#more").addEventListener("click", () => { bags += 1; render(); });
less.addEventListener("click", () => { bags = Math.max(0, bags - 1); render(); });
render();`, { html: `<button id="less">-</button> <b id="count"></b> <button id="more">+</button>`, h: 90 }),
    G('js', B('ضع **مستمعاً واحداً** على `#list`: ‏`data-do="add"` يزيد علب السطر، و`"remove"` يحذف السطر. يجب أن تعمل السطور التي تُرسم لاحقاً، والضغط على `<i>` داخل الزر. ‏`render` جاهزة.', 'Put **one listener** on `#list`: `data-do="add"` adds a bag to the line, and `"remove"` removes the line. Rows that are drawn later must work, and so must a press on the `<i>` in the button. `render` is ready.'),
      `let lines = [{ id: 1, name: "House", bags: 1 }, { id: 2, name: "Decaf", bags: 1 }];
const list = document.querySelector("#list");

function render() {
  list.replaceChildren(...lines.map(line => {
    const li = document.querySelector("#row").content.firstElementChild.cloneNode(true);
    li.dataset.id = line.id;
    li.querySelector("b").textContent = \`\${line.name} \${line.bags}\`;
    return li;
  }));
}
render();

list.querySelectorAll("[data-do=add]").forEach(button => button.addEventListener("click", () => {
  lines[0].bags += 1;
  render();
}));`,
      `const see = () => $$('#list b').map(b => text(b)), b = (row, what) => need('[data-do=' + what + ']', $$('#list li')[row])
click(need('i', b(1, 'add'))); expect(see(), ['House 1', 'Decaf 2'], 'a press on the sign of the second row')
click(b(1, 'add')); expect(see(), ['House 1', 'Decaf 3'], 'the same row after it was drawn again')
click(b(0, 'remove')); expect(see(), ['Decaf 3'], 'remove the first')
click('#list li'); expect(see(), ['Decaf 3'], 'a press between the buttons')
click(b(0, 'remove')); expect(see(), [], 'remove the last')`,
      [B('‏`event.target.closest("[data-do]")`، ثم `closest("li").dataset.id`.', '`event.target.closest("[data-do]")`, and then `closest("li").dataset.id`.'), B('غيّر `lines` ثم نادِ `render()`.', 'Change `lines`, and then call `render()`.')],
      `let lines = [{ id: 1, name: "House", bags: 1 }, { id: 2, name: "Decaf", bags: 1 }];
const list = document.querySelector("#list");

function render() {
  list.replaceChildren(...lines.map(line => {
    const li = document.querySelector("#row").content.firstElementChild.cloneNode(true);
    li.dataset.id = line.id;
    li.querySelector("b").textContent = \`\${line.name} \${line.bags}\`;
    return li;
  }));
}
render();

list.addEventListener("click", event => {
  const button = event.target.closest("[data-do]");
  if (!button) return;
  const id = Number(button.closest("li").dataset.id);
  if (button.dataset.do === "add") lines = lines.map(l => l.id === id ? { ...l, bags: l.bags + 1 } : l);
  if (button.dataset.do === "remove") lines = lines.filter(l => l.id !== id);
  render();
});`, { html: `<ul id="list"></ul>
<template id="row">
  <li><b></b> <button data-do="add"><i>+</i></button> <button data-do="remove">x</button></li>
</template>`, h: 130 }),
    G('js', B('قائمة منسدلة: ضغطة على `#open` تفتح `#menu` أو تغلقها، وEscape يغلقها، والضغط خارجها يغلقها، والضغط داخلها لا. و`aria-expanded` على الزر تتبعها دائماً.', 'A menu: a press on `#open` opens or closes `#menu`, Escape closes it, a press outside closes it, and a press inside does not. And the `aria-expanded` of the button always follows.'),
      `const open = document.querySelector("#open"), menu = document.querySelector("#menu");

open.addEventListener("click", () => { menu.hidden = false; });`,
      `const is = () => [!need('#menu').hidden, need('#open').getAttribute('aria-expanded')]
expect(is(), [false, 'false'], 'at the start: open?, aria-expanded')
click('#open'); expect(is(), [true, 'true'], 'after a press')
click('#menu p'); expect(is(), [true, 'true'], 'after a press inside')
click('#other'); expect(is(), [false, 'false'], 'after a press outside')
click('#open'); click('#open'); expect(is(), [false, 'false'], 'after two presses on the button')
click('#open'); key('#open', 'a'); expect(is(), [true, 'true'], 'after the key a')
key('#open', 'Escape'); expect(is(), [false, 'false'], 'after Escape')`,
      [B('دالة واحدة `set(isOpen)` تغيّر الاثنين معاً.', 'One function `set(isOpen)` changes both together.'), B('مستمع على `document`: إن لم يكن `target.closest("#menu, #open")` فأغلق.', 'A listener on `document`: if there is no `target.closest("#menu, #open")`, close it.')],
      `const open = document.querySelector("#open"), menu = document.querySelector("#menu");

function set(isOpen) {
  menu.hidden = !isOpen;
  open.setAttribute("aria-expanded", String(isOpen));
}

open.addEventListener("click", () => set(menu.hidden));
document.addEventListener("click", event => {
  if (!event.target.closest("#menu, #open")) set(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") set(false);
});`, { html: `<button id="open" aria-expanded="false">Branches</button>
<div id="menu" hidden><p>Olaya, Malqa, Airport</p></div>
<button id="other">Something else</button>`, css: `#menu { border: 1px solid gray; padding: 0 12px; margin: 6px 0; }`, h: 150 }),
    G('js', B('صفّ المنتجات أثناء الكتابة في `#q`: يبقى ما يحتوي اسمه على الكلمة، بلا فرق بين الحروف الكبيرة والصغيرة ولا مسافات في الطرفين. واكتب عدد الظاهر في `#found`. وEscape في الخانة يفرغها ويعيد الكل.', 'Filter the products while somebody types in `#q`: those stay whose name has the word in it, whether the letters are capital or small, and without spaces at the two ends. Write how many show into `#found`. And Escape in the field empties it and brings all back.'),
      `const q = document.querySelector("#q");
const items = [...document.querySelectorAll("#list li")];

q.addEventListener("change", () => {
  for (const li of items) li.hidden = li.textContent !== q.value;
});`,
      `const see = () => $$('#list li').filter(li => !li.hidden).map(li => text(li))
const write = v => { const el = need('#q'); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })) }
write('  BL '); expect(see(), ['House blend', 'Blue bag'], 'for "  BL "'); expect(text('#found'), '2', '#found')
write('zzz'); expect([see(), text('#found')], [[], '0'], 'for zzz')
key('#q', 'Escape')
expect([need('#q').value, see().length, text('#found')], ['', 4, '4'], 'after Escape: value, products, #found')`,
      [B('‏`input` لا `change`، و`trim().toLowerCase()` للكلمة وللاسم.', '`input` and not `change`, and `trim().toLowerCase()` for the word and for the name.'), B('ضع التصفية في دالة، ونادها بعد أن يفرغ Escape الخانة: تغيير `value` من الكود لا يُطلق `input`.', 'Put the filter in a function, and call it after Escape empties the field: a `value` changed by code fires no `input`.')],
      `const q = document.querySelector("#q"), found = document.querySelector("#found");
const items = [...document.querySelectorAll("#list li")];

function filter() {
  const word = q.value.trim().toLowerCase();
  for (const li of items) li.hidden = !li.textContent.toLowerCase().includes(word);
  found.textContent = items.filter(li => !li.hidden).length;
}

q.addEventListener("input", filter);
q.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  q.value = "";
  filter();
});
filter();`, { html: `<label>Search <input id="q"></label> <b id="found"></b>
<ul id="list"><li>House blend</li><li>Yirgacheffe</li><li>Decaf</li><li>Blue bag</li></ul>`, h: 170 }),
    D(B('اكتب `shortcut(event, typing)`: تعيد `"save"` مع Ctrl أو Cmd والمفتاح `KeyS` بأي لغة، و`"search"` مع `/` حين لا يكتب الزائر، و`"close"` مع Escape، وإلا `null`. وما تكرر لأن المفتاح بقي مضغوطاً يعيد `null`.', 'Write `shortcut(event, typing)`: it returns `"save"` for Ctrl or Cmd with the key `KeyS` in any language, `"search"` for `/` when nobody is typing, `"close"` for Escape, and else `null`. What repeats because the key is held down gives `null`.'),
      `function shortcut(event, typing) {
  if (event.ctrlKey && event.key === "s") return "save";
  return null;
}`,
      { test: `const e = (key, code, more) => ({ key, code, ctrlKey: false, metaKey: false, repeat: false, ...more })
expect(shortcut(e('s', 'KeyS', { ctrlKey: true }), false), 'save', 'Ctrl+S')
expect(shortcut(e('\\u0633', 'KeyS', { ctrlKey: true }), true), 'save', 'Ctrl+S with an Arabic keyboard, while typing')
expect(shortcut(e('s', 'KeyS', { metaKey: true }), false), 'save', 'Cmd+S on a Mac')
expect(shortcut(e('s', 'KeyS'), true), null, 'just the letter s')
expect(shortcut(e('/', 'Slash'), false), 'search', 'the sign /')
expect(shortcut(e('/', 'Slash'), true), null, 'the sign / while typing')
expect(shortcut(e('Escape', 'Escape'), true), 'close', 'Escape')
expect(shortcut(e('s', 'KeyS', { ctrlKey: true, repeat: true }), false), null, 'held down')` },
      [B('للحرف `event.code`، وللعلامة والاسم `event.key`.', 'For the letter `event.code`, and for the sign and the name `event.key`.'), B('ابدأ بـ`if (event.repeat) return null`.', 'Start with `if (event.repeat) return null`.')],
      `function shortcut(event, typing) {
  if (event.repeat) return null;
  if ((event.ctrlKey || event.metaKey) && event.code === "KeyS") return "save";
  if (event.key === "/" && !typing) return "search";
  if (event.key === "Escape") return "close";
  return null;
}`)
  ],
  code: [
    C(B('أفعال صفحة كاملة في مكان واحد', 'All that a page can do, in one place'), `// <button type="button" data-do="add">…</button> anywhere in the page, now or later
const actions = {
  add: id => change({ basket: addBag(state.basket, id) }),
  remove: id => change({ basket: state.basket.filter(line => line.id !== id) }),
  clear: () => change({ basket: [] })
};

document.addEventListener("click", event => {
  const button = event.target.closest("[data-do]");
  if (!button) return;
  const id = button.closest("[data-id]")?.dataset.id;      // an id, if it is in a row
  actions[button.dataset.do]?.(id);
});

function debounce(fn, ms) {
  let timer;
  return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), ms); };
}
document.querySelector("#q").addEventListener("input", debounce(search, 300));`, { show: 1, lang: 'js' })
  ],
  words: [
    W('listener', 'دالة تنتظر حدثاً', 'a function that waits for an event', 'Add a click listener to the list.'),
    W('event', 'شيء حدث في الصفحة', 'something that happens in the page: a press, a key, a change', 'The event has a target.'),
    W('bubble', 'يصعد من العنصر إلى آبائه', 'to go up from the element to its parents', 'The click bubbles up to the list.'),
    W('delegation', 'مستمع واحد عن الجميع', 'one listener on the parent for all its children', 'With delegation, new rows work too.'),
    W('debounce', 'ينتظر حتى يتوقف التكرار', 'to act only when something has stopped for a moment', 'Debounce the search by 300 ms.'),
    W('shortcut', 'اختصار لوحة المفاتيح', 'keys that do what a button does', 'The shortcut for save is Ctrl+S.')
  ],
  read: [
    R('MDN: Introduction to events', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events', 'ابدأ بالجزء عن الحدث الذي يصعد، وفيه صندوق وفيديو يوضحان المشكلة.', 'Start with the part on bubbling, which shows the problem with a box and a video.'),
    R('MDN: KeyboardEvent.code', 'https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/code', 'لماذا المكان غير الحرف، مع لوحات مفاتيح بلغات أخرى.', 'Why the place is not the letter, with keyboards of other languages.')
  ],
  challenge: B('اجعل لوحة الأسبوع الماضي تعمل: ضغطة على صف تغيّر حالة الطلب من «ينتظر» إلى «جاهز»، والأرقام الأربعة تتبعها، وخانة بحث تصفّي الجدول، و`/` تذهب إليها. مستمع واحد للنقر في الصفحة كلها. ثم استخدمها دقيقة بلا فأرة.',
        'Make last week\'s board work: a press in a row turns an order from “waiting” to “ready”, and the four numbers follow; a search field filters the table, and `/` goes to it. Use one click listener for the whole page. Then use it for a minute without a mouse.'),
  quiz: [
    T(B('في المستمع، أي خاصية من `event` هي العنصر الذي وقعت عليه الضغطة فعلاً؟', 'In a listener, which property of `event` is the element that was really pressed?'), ['target', 'event.target'], B('وقد تكون أيقونة داخل الزر، فاصعد منها بـ`closest`.', 'It may be an icon in the button, so go up from it with `closest`.'), {}),
    T(B('النموذج يعيد تحميل الصفحة حين يُرسل. أي طريقة من `event` تمنع ذلك؟', 'A form loads the page again when it is sent. Which method of `event` stops that?'), ['preventDefault', 'preventDefault()', 'event.preventDefault()', 'event.preventDefault'], B('واجعلها أول سطر في الدالة، قبل أي شيء قد يخطئ.', 'And make it the first line, before anything that can go wrong.'), {}),
    T(B('اختصار Ctrl+S يجب أن يعمل ولوحة المفاتيح عربية. أي خاصية تقارن: `event.____ === "KeyS"`؟', 'The shortcut Ctrl+S has to work with an Arabic keyboard. Which property do you compare: `event.____ === "KeyS"`?'), ['code'], B('‏`code` مكان المفتاح، و`key` ما يكتبه بلغة اللوحة الآن.', '`code` is the place of the key, and `key` is what it writes in the language of now.'), {}),
    Q(B('‏`button.addEventListener("click", save());` ما الخطأ؟', '`button.addEventListener("click", save());` What is wrong?'), [
      B('تحفظ الآن، لا عند الضغط', 'it saves now, not at the press'),
      B('‏`click` يجب أن تكون `onclick`', '`click` should be `onclick`'),
      B('ينقصها `{ once: true }`', 'it needs `{ once: true }`'),
      B('الأزرار لا تقبل إلا `submit`', 'buttons only take `submit`')
    ], B('القوسان يعنيان «نادِها الآن». أعطِ اسم الدالة فقط: `save`.', 'The brackets call the function at once. Give only its name: `save`.')),
    Q(B('قائمة تُرسم من جديد كثيراً وفي كل صف زر. أين تضع المستمع؟', 'A list is drawn again often, and each row has a button. Where do you put the listener?'), [
      B('على القائمة مرة واحدة', 'on the list, once'),
      B('على كل زر، داخل `render`', 'on each button, inside `render`'),
      B('على كل صف عند فتح الصفحة', 'on each row, when the page opens'),
      B('في `onclick` داخل HTML', 'in an `onclick` in the HTML')
    ], B('القائمة باقية، والضغطات تصعد إليها من صفوف لم تُصنع بعد.', 'The list stays, and presses come up to it from rows that are not made yet.')),
    Q(B('ضغطة واحدة على «أضف» تزيد أربع علب. ما أول ما تبحث عنه؟', 'One press on “add” adds four bags. What do you look for first?'), [
      B('‏`addEventListener` داخل `render`', 'an `addEventListener` in `render`'),
      B('‏`type="button"` ناقص على الزر', 'a missing `type="button"`'),
      B('فأرة معطلة عند المستخدم', 'a broken mouse'),
      B('‏`preventDefault` ناقصة', 'a missing `preventDefault`')
    ], B('كل رسمة أضافت دالة جديدة أخرى إلى الزر نفسه.', 'Each drawing added one more new function to the same button.')),
    Q(B('لماذا `closest("button")` بعد `event.target`؟', 'Why `closest("button")` after `event.target`?'), [
      B('قد تقع الضغطة على ما بداخل الزر', 'what is inside the button may be pressed'),
      B('لأن `target` تكون دائماً الصفحة كلها', 'because `target` is always the whole page'),
      B('لأن الزر لا يُطلق أحداثاً', 'because a button fires no events'),
      B('لتعمل على الهاتف أيضاً', 'so that it works on phones too')
    ], B('أيقونة أو كلمة عريضة داخل الزر تصير هي `target`.', 'An icon or a bold word in the button is then the `target`.')),
    Q(B('أين **لا** تستخدم debounce؟', 'Where do you **not** use debounce?'), [
      B('على زر إرسال الطلب', 'on the button that sends the order'),
      B('على البحث في الخادم', 'on a search on the server'),
      B('على الحفظ التلقائي للمسودة', 'on saving a draft by itself'),
      B('على تغيير حجم النافذة', 'on changing the size of the window')
    ], B('الضغطة قرار ويجب أن تعمل فوراً. لمنع التكرار عطّل الزر.', 'A press is a decision and has to work at once. To stop a second one, disable the button.')),
    O(B('كتب الزائر ثلاثة حروف بسرعة في بحث عليه debounce. رتّب ما حدث:', 'A visitor typed three letters quickly into a search with debounce. Put what happened in order.'), [
      B('الحرف الأول يحجز موعداً', 'the first letter makes an appointment'),
      B('الحرف الثاني يلغيه ويحجز غيره', 'the second cancels it and makes a new one'),
      B('الحرف الثالث يفعل مثله', 'the third does the same'),
      B('يسكت الزائر 300 جزء', 'the visitor is silent for 300 ms'),
      B('يُرسل سؤال واحد', 'one question is sent')
    ], B('لا يصل إلى الموعد إلا آخر حرف، فيُسأل الخادم مرة.', 'Only the last letter gets to its appointment, so the server is asked once.'))
  ]
};
