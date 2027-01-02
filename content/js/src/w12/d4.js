// JavaScript week 12, day 4 — a form that works: what FormData gives (and loses), from the fields to a clean order, a message at the right moment, one press that sends once, and what the other side (n8n) must not believe.
// Checked 2027-01-02 in Edge; the sending to a Webhook node was tried with a local n8n.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نموذج يعمل ويرسل مرة واحدة', 'A form that works, and sends once'),
  goal: B('تأخذ كل ما كتبه العميل دون أن تضيع منه شيئاً، وتنظّفه، وتقول له ما الخطأ في وقته، وترسل الطلب مرة واحدة ولو ضغط خمساً، وتعرف ما الذي يعيد n8n فحصه.',
        'You take all that the customer wrote without losing any of it, clean it, say what is wrong at the right time, send the order once even if they press five times, and know what n8n has to check again.'),
  learn: [
    L(B('كل الخانات مرة واحدة', 'All fields at once'),
      B('نموذج الطلب من الأسبوع التاسع ينتظر من يقرؤه. لا تجمع الخانات واحدة واحدة. استمع إلى **النموذج**، وخذها معاً:\n\n```js\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  data.get("name");           // one field\n  data.getAll("extras");      // all with this name, as an array\n});\n```\n\n**لماذا `submit` لا `click` على الزر؟** من يضغط Enter داخل خانة يرسل أيضاً. و`submit` لا يأتي إلا **بعد** أن تنجح فحوص HTML: ‏`required` و`type="email"` و`min`.\n\n**ماذا في `FormData`؟** كل خانة لها `name`، وقيمتها. وما يفاجئ الناس:\n\n| الخانة | ما يصل |\n|---|---|\n| بلا `name` | **لا شيء**. والـ`id` لا يكفي |\n| `type="number"` | نص: `"2"` |\n| مربع غير مختار | لا يصل أبداً، لا `false` |\n| مربع مختار بلا `value` | `"on"` |\n| خانة `disabled` | لا تصل. و`readonly` تصل |\n| ثلاثة مربعات بالاسم نفسه | ثلاث قيم |\n\n**والسطر الأخير فخ مشهور.** تحويل سريع تراه في كل مكان:\n\n```js\nObject.fromEntries(data)      // { name: "Reem", extras: "gift" }\n```\n\nالعميل اختار تغليفاً وبطاقة وطحناً، والكائن فيه **آخر واحد فقط**: المفتاح لا يتكرر في كائن. لكل اسم يتكرر اكتب `getAll`:\n\n```js\nconst order = { ...Object.fromEntries(data), extras: data.getAll("extras") };\n```\n\nو`getAll` تعيد `[]` إن لم يُختر شيء، فلا تحتاج إلى فحص.\n\n**ولإفراغ النموذج:** ‏`form.reset()` تعيده إلى ما كتبته في HTML، لا إلى الفراغ.',
        'The order form of week nine is waiting for somebody to read it. Do not collect the fields one by one. Listen to the **form**, and take them together:\n\n```js\nform.addEventListener("submit", event => {\n  event.preventDefault();\n  const data = new FormData(form);\n  data.get("name");           // one field\n  data.getAll("extras");      // all with this name, as an array\n});\n```\n\n**Why `submit`, and not `click` on the button?** Those who press Enter in a field send it too. And `submit` comes only **after** the checks of the HTML have passed: `required`, `type="email"`, `min`.\n\n**What is in a `FormData`?** Each field that has a `name`, with its value. And what surprises people:\n\n| The field | What arrives |\n|---|---|\n| without a `name` | **nothing**. An `id` is not enough |\n| `type="number"` | a text: `"2"` |\n| a checkbox that is not ticked | it never arrives, not even as `false` |\n| a ticked checkbox without a `value` | `"on"` |\n| a field that is `disabled` | it does not arrive. One that is `readonly` does |\n| three checkboxes with one name | three values |\n\n**And the last line is a well known trap.** A quick way that you see everywhere:\n\n```js\nObject.fromEntries(data)      // { name: "Reem", extras: "gift" }\n```\n\nThe customer chose wrapping, a card and grinding, and the object has **only the last**: a key does not repeat in an object. For each name that repeats, write `getAll`:\n\n```js\nconst order = { ...Object.fromEntries(data), extras: data.getAll("extras") };\n```\n\nAnd `getAll` returns `[]` if nothing was chosen, so there is nothing to check.\n\n**To empty a form:** `form.reset()` brings back what you wrote in the HTML, and not empty fields.'),
      `<form>
  <p><label>Name <input name="name" value="Reem"></label> <label>Bags <input name="bags" type="number" value="2"></label></p>
  <p><label>Note, without a name <input id="note" value="ring twice"></label></p>
  <p><label><input type="checkbox" name="extras" value="wrapping" checked> wrapping</label>
     <label><input type="checkbox" name="extras" value="card" checked> card</label>
     <label><input type="checkbox" name="news"> news</label></p>
  <button>Order</button>
</form>

<script>
  const form = document.querySelector("form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(form);
    console.log("all that arrived:", [...data].map(([k, v]) => \`\${k}=\${v}\`).join(", "));
    console.log("bags + 1 =", data.get("bags") + 1, "| news:", data.get("news"), "| note:", data.get("note"));
    console.log("one object:   ", Object.fromEntries(data));
    console.log("with getAll:  ", { ...Object.fromEntries(data), extras: data.getAll("extras") });
  });
  form.requestSubmit();          // as if somebody pressed the button
</script>`,
      B('اشتكى العملاء أن التغليف لا يصل مع البطاقة. النموذج صحيح، والبريد صحيح. وبينهما سطر واحد، `Object.fromEntries`، رمى كل اختيار إلا الأخير. لم يظهر أي خطأ.', 'Customers said that the wrapping does not come when they also choose a card. The form is right, and so is the email. Between them was one line, `Object.fromEntries`, that threw away all choices but the last. There was no error.'), { run: 'html' }),
    L(B('من خانات إلى طلب نظيف', 'From fields to a clean order'),
      B('ما كتبه الناس ليس ما تريد حفظه. ‏`"  Reem "`، و`"٠٥٠ ١٢٣ ٤٥٦٧"`، و`"2"`. اكتب دالة واحدة بين النموذج وبقية البرنامج: يدخلها نص، ويخرج منها طلب.\n\n```js\nfunction toOrder(data) {\n  return {\n    name: data.get("name").trim(),\n    phone: digits(data.get("phone")),\n    bags: Number(data.get("bags")),\n    extras: data.getAll("extras"),\n    news: data.has("news")             // ticked or not: true or false\n  };\n}\n```\n\n**الأرقام العربية.** من يكتب من هاتف عربي يكتب ٠٥٠، و`Number("٢")` تعطي `NaN`. حوّل كل رقم بمكانه:\n\n```js\nconst ARABIC = "٠١٢٣٤٥٦٧٨٩";\nconst digits = text => [...text]\n  .map(c => ARABIC.includes(c) ? String(ARABIC.indexOf(c)) : c)\n  .filter(c => c >= "0" && c <= "9")\n  .join("");\n```\n\nفصار `"٠٥٠ ١٢٣-٤٥٦٧"` هو `"0501234567"`. **وابقَ نصاً:** رقم الهاتف ليس عدداً، و`Number` تأكل الصفر الأول.\n\n**أين تضع هذا؟** الفحص يأتي **بعد** التنظيف. من يفحص طول الهاتف قبله يرفض رقماً صحيحاً لأن فيه مسافات. ولا تعاقب أحداً على مسافة: أنت تستطيع حذفها.\n\n**ولا تأخذ السعر من الصفحة.** خانة مخفية فيها `price=25` يغيّرها أي إنسان من `Elements` إلى 1. ضع في الطلب **رقم المنتج والعدد**، والسعر يأتي من قائمتك.\n\n**ودالة بلا صفحة تُختبر وحدها.** ‏`toOrder` لا تعرف شيئاً عن العناصر. أعطها `FormData` تبنيها أنت في سطرين، وافحص ما يخرج.',
        'What people typed is not what you want to keep. `"  Reem "`, a phone in Arabic digits with spaces, and `"2"`. Write one function between the form and the rest of the program: text goes in, and an order comes out.\n\n```js\nfunction toOrder(data) {\n  return {\n    name: data.get("name").trim(),\n    phone: digits(data.get("phone")),\n    bags: Number(data.get("bags")),\n    extras: data.getAll("extras"),\n    news: data.has("news")             // ticked or not: true or false\n  };\n}\n```\n\n**Arabic digits.** Those who type on an Arabic phone may use other signs for the numbers, and `Number` of such a sign gives `NaN`. Change each digit by its place:\n\n```js\nconst ARABIC = "٠١٢٣٤٥٦٧٨٩";\nconst digits = text => [...text]\n  .map(c => ARABIC.includes(c) ? String(ARABIC.indexOf(c)) : c)\n  .filter(c => c >= "0" && c <= "9")\n  .join("");\n```\n\nSo every way to write it becomes `"0501234567"`. **And let it stay a text:** a phone number is not an amount, and `Number` eats the first zero.\n\n**Where do you put this?** The check comes **after** the cleaning. Those who check the length of a phone before it refuse a right number because it has spaces. And do not punish anybody for a space: you can take it out.\n\n**And do not take the price from the page.** A hidden field with `price=25` can be changed to 1 by anybody, in `Elements`. Put the **product and how many** into the order, and the price comes from your own list.\n\n**A function without a page can be tried alone.** `toOrder` knows nothing about elements. Give it a `FormData` that you build in two lines, and look at what comes out.'),
      `const ARABIC = "٠١٢٣٤٥٦٧٨٩";
const digits = text => [...text].map(c => ARABIC.includes(c) ? String(ARABIC.indexOf(c)) : c).filter(c => c >= "0" && c <= "9").join("");

const PRICES = { house: 25, decaf: 28 };

function toOrder(data) {
  const product = data.get("product"), bags = Number(digits(data.get("bags")));
  return {
    name: data.get("name").trim(),
    phone: digits(data.get("phone")),
    product, bags,
    extras: data.getAll("extras"),
    news: data.has("news"),
    total: PRICES[product] * bags            // from my list, and not from the page
  };
}

// a form without a page: good for trying the function
const data = new FormData();
for (const [key, value] of [["name", "  Reem "], ["phone", "٠٥٠ ١٢٣-٤٥٦٧"], ["product", "house"], ["bags", "٢"], ["extras", "card"], ["price", "1"]]) data.append(key, value);

console.log("before:", Number("٢"), "| a phone as a number:", Number("0501234567"));
console.log(toOrder(data));`,
      B('فحص الهاتف قال «عشرة أرقام بالضبط»، ولصق العميل رقمه من جهات الاتصال بمسافات. رُفض ثلاث مرات، فاشترى من غيركم. لا أحد يتصل ليخبرك أن نموذجك رفضه.', 'The check of the phone said “exactly ten digits”, and a customer pasted the number from the contacts, with spaces. It was refused three times, and they bought somewhere else. Nobody calls to tell you that your form refused them.'), { run: 'js' }),
    L(B('رسالة في وقتها وفي مكانها', 'A message at the right time and place'),
      B('نموذج يصرخ بالأحمر قبل أن تكتب حرفاً، وآخر يسكت حتى النهاية ثم يقول «خطأ». الوقت الصحيح بينهما:\n\n| متى؟ | ماذا؟ |\n|---|---|\n| لم يدخل الخانة بعد | لا شيء |\n| يكتب فيها أول مرة | لا شيء، دعه يكمل |\n| **خرج منها** وفيها خطأ | رسالة تحتها |\n| يصلحها الآن | **تختفي فور أن تصح** |\n| ضغط إرسال | كل الرسائل، والمؤشر على أول خطأ |\n\nيحتاج هذا إلى أن تتذكر: أي الخانات زارها؟\n\n```js\nconst visited = new Set();\nform.addEventListener("focusout", e => { visited.add(e.target.name); show(); });\nform.addEventListener("input", show);\n```\n\n**ومن أين تأتي القواعد؟** من HTML كما كتبتها. كل خانة تعرف حالها:\n\n```js\ninput.validity.valid            // true if all is well\ninput.validity.valueMissing     // required, and empty\ninput.validity.rangeUnderflow   // below min\n```\n\n**وقاعدة ليست في HTML؟** أخبر المتصفح بها، فتصير كبقية القواعد:\n\n```js\nphone.setCustomValidity(digits(phone.value).length === 10 ? "" : "Ten digits, please");\n```\n\nنص يعني خطأ، و`""` تعني سليم. **من ينسى إعادته إلى `""`** يقفل النموذج إلى الأبد.\n\n**رسائلك بدل فقاعات المتصفح:** أضف `novalidate` إلى `<form>`، فلا يمنع المتصفح الإرسال، وتسأل أنت `form.checkValidity()`.\n\n**ومن يسمع الصفحة؟** اربط الرسالة بالخانة: ‏`aria-describedby` في HTML يشير إلى الرسالة، و`aria-invalid="true"` مع الخطأ. والكلمات تقول **ما العمل**: «اكتب عشرة أرقام، مثل 0501234567» لا «قيمة غير صالحة».',
        'One form shouts in red before you have typed a letter, and another is silent until the end and then says “error”. The right time is between them:\n\n| When? | What? |\n|---|---|\n| the field was not entered yet | nothing |\n| it is being filled in for the first time | nothing, let them finish |\n| it was **left**, and is wrong | a message below it |\n| it is being corrected now | it **goes as soon as the value is right** |\n| “send” was pressed | all messages, and the cursor goes to the first error |\n\nFor that you have to remember which fields were visited:\n\n```js\nconst visited = new Set();\nform.addEventListener("focusout", e => { visited.add(e.target.name); show(); });\nform.addEventListener("input", show);\n```\n\n**And where do the rules come from?** From the HTML, as you wrote them. Each field knows how it is:\n\n```js\ninput.validity.valid            // true if all is well\ninput.validity.valueMissing     // required, and empty\ninput.validity.rangeUnderflow   // below min\n```\n\n**And a rule that HTML does not have?** Tell the browser, and it becomes like the others:\n\n```js\nphone.setCustomValidity(digits(phone.value).length === 10 ? "" : "Ten digits, please");\n```\n\nA text means wrong, and `""` means right. **Those who forget to set it back to `""`** lock the form for ever.\n\n**Your own messages, and not the bubbles of the browser:** add `novalidate` to the `<form>`. Then the browser does not stop the sending, and you ask `form.checkValidity()` yourself.\n\n**And those who hear the page?** Tie the message to its field: an `aria-describedby` in the HTML points to the message, and `aria-invalid="true"` comes with the error. And the words say **what to do**: “Write ten digits, like 0501234567”, and not “invalid value”.'),
      `<style> .error { color: #b3261e; } </style>
<form novalidate>
  <p><label>Name <input name="name" required aria-describedby="e-name"></label> <span class="error" id="e-name"></span></p>
  <p><label>Bags <input name="bags" type="number" min="1" value="1" aria-describedby="e-bags"></label> <span class="error" id="e-bags"></span></p>
  <button>Order</button>
</form>

<script>
  const form = document.querySelector("form"), visited = new Set();
  const fields = [...form.querySelectorAll("input")];
  const words = input => input.validity.valueMissing ? "Write your name, please" : input.validity.rangeUnderflow ? "One bag or more" : "";

  function show() {
    for (const input of fields) {
      const wrong = visited.has(input.name) && !input.validity.valid;
      document.querySelector("#e-" + input.name).textContent = wrong ? words(input) : "";
      input.setAttribute("aria-invalid", String(wrong));
    }
  }
  form.addEventListener("focusout", e => { visited.add(e.target.name); show(); });
  form.addEventListener("input", show);
  form.addEventListener("submit", e => {
    e.preventDefault();
    fields.forEach(f => visited.add(f.name)); show();
    console.log(form.checkValidity() ? "sent" : "first error: " + fields.find(f => !f.validity.valid).name);
  });

  const say = when => console.log(when.padEnd(20), fields.map(f => document.querySelector("#e-" + f.name).textContent || "-").join(" | "));
  const fire = (el, type) => el.dispatchEvent(new Event(type, { bubbles: true }));
  const [name, bags] = fields;
  say("at the start");
  bags.value = "0"; fire(bags, "input");    say("typing a 0");
  fire(bags, "focusout");                   say("left the field");
  bags.value = "2"; fire(bags, "input");    say("corrected");
  form.requestSubmit();                     say("pressed Order");
</script>`,
      B('كتبت `setCustomValidity("…")` عند الخطأ، ونسيت مسحها عند الصواب. من أخطأ مرة لا يستطيع الإرسال مهما كتب، إلا إذا أعاد تحميل الصفحة. جرّب دائماً: أخطئ، ثم أصلح، ثم أرسل.', 'You wrote a `setCustomValidity("…")` for the error, and forgot to clear it when the value is right. Those who made one mistake cannot send, whatever they type, until they load the page again. Always try this: make a mistake, correct it, and send.'), { run: 'html' }),
    L(B('ضغطة واحدة، طلب واحد', 'One press, one order'),
      B('الإنترنت بطيء، والعميل ضغط «اطلب» ولم يحدث شيء. فضغط مرة أخرى. وصل طلبان. من المخطئ؟ الزر الذي سكت.\n\nللإرسال **أربع حالات**، لا اثنتان. ارسم الصفحة منها كما رسمت السلة:\n\n| الحالة | الزر | الكلام |\n|---|---|---|\n| `ready` | «اطلب» | |\n| `sending` | معطّل، «يُرسل…» | |\n| `sent` | مخفي | «وصل طلبك، رقمه 1045» |\n| `failed` | «حاول مرة أخرى» | «لم يصل الطلب. ما كتبته محفوظ» |\n\n```js\nfunction submit(event) {\n  event.preventDefault();\n  if (state === "sending") return;        // the second press ends here\n  set("sending");\n  sendOrder(order, error => set(error ? "failed" : "sent"));\n}\n```\n\nالإرسال يأخذ وقتاً، فلا تستطيع أن تنتظر نتيجته بـ`return`. تعطي `sendOrder` دالة **تناديها حين تعرف**. الأسبوع القادم طريقة أجمل للأمر نفسه.\n\n**لا تمسح النموذج قبل أن تعرف.** من مسحه عند الضغط، ثم فشل الإرسال، أضاع خمس دقائق من وقت العميل.\n\n**وتعطيل الزر لا يكفي وحده.** انقطع الاتصال بعد أن وصل الطلب وقبل أن يصل الرد. الصفحة تقول «فشل»، والعميل يضغط مرة أخرى، **وهو على حق**. لذلك يحمل الطلب رقماً يُصنع **مرة واحدة** ويبقى نفسه في كل محاولة:\n\n```js\norder.key ??= crypto.randomUUID();     // made once for this order\n```\n\nوالذي يستقبل يقول: هذا الرقم عندي، فلا أسجله مرة ثانية.\n\n‏`crypto.randomUUID` تعمل في صفحات `https` و`localhost` فقط.\n\n**وأخبر من يسمع:** ضع مكان الرسالة في HTML من البداية مع `role="status"`، فيقرأ القارئ كل تغيير فيه.',
        'The internet is slow. A customer pressed “order”, and nothing happened. So they pressed again. Two orders arrived. Whose mistake is it? That of the button that said nothing.\n\nSending has **four states**, and not two. Draw the page from them, as you drew the basket:\n\n| The state | The button | The words |\n|---|---|---|\n| `ready` | “Order” | |\n| `sending` | disabled, “Sending…” | |\n| `sent` | hidden | “We have your order, number 1045” |\n| `failed` | “Try again” | “The order did not arrive. What you wrote is still here” |\n\n```js\nfunction submit(event) {\n  event.preventDefault();\n  if (state === "sending") return;        // the second press ends here\n  set("sending");\n  sendOrder(order, error => set(error ? "failed" : "sent"));\n}\n```\n\nSending takes time, so you cannot wait for its result with a `return`. You give `sendOrder` a function that it **calls when it knows**. Next week has a nicer way for the same thing.\n\n**Do not empty the form before you know.** Those who empty it at the press, and then the sending fails, have lost five minutes of a customer\'s time.\n\n**And a disabled button is not enough alone.** The connection broke after the order arrived and before the answer came back. The page says “failed”, the customer presses again, **and is right to do so**. So the order carries a key that is made **once**, and stays the same at each try:\n\n```js\norder.key ??= crypto.randomUUID();     // made once for this order\n```\n\nAnd the one who receives it says: I have this key, so I do not write it down twice.\n\n`crypto.randomUUID` works only on pages from `https` and from `localhost`.\n\n**And tell those who listen:** put the place of the message into the HTML from the start, with `role="status"`, and a screen reader reads each change in it.'),
      `<form><button>Order</button> <span role="status"></span></form>

<script>
  const form = document.querySelector("form"), button = form.querySelector("button"), status = form.querySelector("[role=status]");
  const WORDS = { ready: ["Order", ""], sending: ["Sending…", ""], sent: ["Order", "We have your order"], failed: ["Try again", "It did not arrive. What you wrote is still here"] };
  let state = "ready", tries = 0;
  const order = { name: "Reem", bags: 2 }, arrived = [];

  function set(next) {
    state = next;
    [button.textContent, status.textContent] = WORDS[state];
    button.disabled = state === "sending";
    button.hidden = state === "sent";
    console.log(state.padEnd(8), "|", button.hidden ? "(no button)" : button.textContent, "|", status.textContent);
  }

  // stands in for the internet: the first answer gets lost on its way back
  function sendOrder(o, done) {
    tries += 1;
    arrived.push(o.key);
    const lost = tries === 1;
    setTimeout(() => done(lost ? new Error("no answer") : null), 40);
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (state === "sending") return console.log("a second press: nothing happens");
    order.key ??= "order-" + Date.now();                // made once
    set("sending");
    sendOrder(order, error => set(error ? "failed" : "sent"));
  });

  form.requestSubmit(); form.requestSubmit();          // an impatient customer
  setTimeout(() => form.requestSubmit(), 80);          // and "try again"
  setTimeout(() => console.log("arrived:", arrived.length, "times, different orders:", new Set(arrived).size), 200);
</script>`,
      B('عطّلت الزر عند الضغط ولم تُعِده عند الفشل. انقطع الإنترنت ثانية واحدة، فبقي «يُرسل…» إلى الأبد، وأغلق العميل الصفحة. لكل بداية نهايتان، فاكتب الاثنتين.', 'You disabled the button at the press, and did not bring it back when the sending failed. The internet was gone for one second, the button said “Sending…” for ever, and the customer closed the page. Each start has two ends: write both.'), { run: 'html' }),
    L(B('ما لا يصدّقه الطرف الآخر', 'What the other side does not believe'),
      B('الطلب يصل إلى n8n، في عقدة Webhook. وهنا تتغير القاعدة: كل فحص كتبته في الصفحة **راحة للعميل، لا حماية لك**. عنوان الـWebhook ظاهر في كود الصفحة، ومن يعرفه يرسل إليه ما يشاء بلا صفحة ولا أزرار.\n\nفالطرف الذي يستقبل يعيد العمل كله:\n\n1. **الشكل:** هل وصل ما أنتظره؟ المنتج موجود، والعدد رقم صحيح بين 1 و20.\n2. **السعر:** من قائمتي. إن جاء في الطلب سعر فلا أنظر إليه.\n3. **التكرار:** هذا الـ`key` عندي؟ أعيد الرد نفسه، ولا أسجل طلباً ثانياً.\n4. **الزحام:** عشرة طلبات في دقيقة من رقم واحد؟ أوقفها لينظر فيها إنسان.\n\n**ولا سرّ في الصفحة.** لا مفتاح API ولا كلمة سر. كل ما في JavaScript يقرؤه الزائر من `Sources`. المفاتيح عند n8n.\n\n**كيف ترسل إليه؟** الدالة جاهزة في كود اليوم، و`fetch` درس الأسبوع بعد القادم. تحتاج إلى أمرين في n8n:\n\n- عنوان **Production**، والـworkflow منشور. عنوان Test يعمل لمرة واحدة بعد أن تضغط Listen.\n- خيار **Allowed Origins (CORS)** في عقدة Webhook. الأصل `*` يقبل من أي موقع. اكتب عنوان موقعك. هذا يمنع **صفحات** المواقع الأخرى، ولا يمنع برنامجاً.\n\n**الكونسول يلوم CORS، والسبب غيره؟** إن كان المسار خطأ أو الـworkflow غير منشور يكتب المتصفح سطراً أحمر عن `CORS policy`. جرّبناها: العنوان نفسه نجح فور النشر. افحص النشر والمسار قبل خيار CORS.\n\n**صفحتك تحتاج إلى رد مفهوم.** الأصل في Webhook أن يرد فوراً «بدأ العمل»، قبل أن يفحص شيئاً. لترد برقم الطلب أو بسبب الرفض اختر **Using \'Respond to Webhook\' node**.',
        'The order arrives in n8n, at a Webhook node. And here the rule changes: each check that you wrote in the page is **a help for the customer, and no protection for you**. The address of the webhook can be read in the code of the page, and those who know it can send what they like, without a page and without buttons.\n\nSo the side that receives does all the work again:\n\n1. **The shape:** is it what I expect? The product exists, and the number of bags is a whole number from 1 to 20.\n2. **The price:** from my list. If the order has a price in it, I do not look at it.\n3. **The repeat:** do I have this `key`? I give the same answer again, and write no second order.\n4. **The crowd:** ten orders in a minute from one phone? Stop them, and let a person look.\n\n**And no secret in the page.** No API key, no password. All that is in JavaScript can be read by the visitor in `Sources`. The keys are with n8n.\n\n**How do you send to it?** The function is ready in the code of today, and `fetch` is the lesson of the week after next. In n8n it needs two things:\n\n- The **Production** address, with the workflow published. The Test address works once, after you press Listen.\n- The option **Allowed Origins (CORS)** of the Webhook node. The default `*` takes from any site. Write the address of yours. That stops the **pages** of other sites, and it does not stop a program.\n\n**The console blames CORS, and the reason is another one?** If the path is wrong or the workflow is not published, the browser writes a red line about the `CORS policy`. We tried it: the same address worked as soon as the workflow was published. Check the publishing and the path before the CORS option.\n\n**Your page needs an answer it can use.** By default a Webhook answers at once that the work has started, before anything is checked. To answer with the number of the order, or with the reason for a no, choose **Using \'Respond to Webhook\' node**.'),
      `// what the workflow does with an order: the same work again, without believing the page
const PRICES = { house: 25, decaf: 28 };
const seen = new Map();                        // key -> the answer that was given
let next = 1045;

function receive(order) {
  if (seen.has(order.key)) return seen.get(order.key);
  const errors = [];
  if (!order.key) errors.push("no key");
  if (!Object.hasOwn(PRICES, order.product)) errors.push("no such product");
  if (!Number.isInteger(order.bags) || order.bags < 1 || order.bags > 20) errors.push("1 to 20 bags");
  if (errors.length) return { ok: false, errors };
  const answer = { ok: true, id: next++, total: PRICES[order.product] * order.bags };
  seen.set(order.key, answer);
  return answer;
}

console.log("honest:     ", receive({ key: "a1", product: "house", bags: 2 }));
console.log("sent again: ", receive({ key: "a1", product: "house", bags: 2 }));
console.log("own price:  ", receive({ key: "b2", product: "house", bags: 2, total: 1 }));
console.log("no page:    ", receive({ key: "c3", product: "gold", bags: "1000" }));
console.log("minus:      ", receive({ key: "d4", product: "decaf", bags: -3 }));`,
      B('كان `max="20"` في HTML هو الفحص الوحيد. أرسل أحدهم `bags: -3` من الكونسول، فصار المجموع سالباً، وخصم التقرير من مبيعات اليوم.', 'A `max="20"` in the HTML was the only check. Somebody sent `bags: -3` from the console, the total went below zero, and the report took it off the sales of the day.'), { run: 'js' })
  ],
  practice: [
    P('في المثال الأول أعطِ خانة الملاحظة `name="note"`، واضغط الزر. ما الذي ظهر؟', 'In the first example give the field of the note a `name="note"`, and press the button. What shows?', 'وصلت `note=ring twice`. كلمة واحدة كانت تنقصها.', '`note=ring twice` arrives. One word was missing.'),
    P('في المثال الأول اضغط داخل خانة الاسم ثم Enter. هل أُرسل النموذج دون الزر؟', 'In the first example press in the field of the name, and then Enter. Is the form sent without the button?', 'نعم. لهذا نستمع إلى `submit`.', 'Yes. That is why we listen to `submit`.'),
    P('في مثال الطلب أرسل الهاتف `"+966 50 123 4567"`. ماذا يخرج؟ اكتب سطراً يجعله مثل غيره.', 'In the example of the order send the phone `"+966 50 123 4567"`. What comes out? Write a line that makes it like the others.', '‏`966501234567`: إن بدأ بـ`966` فاجعل مكانها `0`.', '`966501234567`: if it starts with `966`, put a `0` in its place.'),
    P('في مثال الرسائل استخدم النموذج بيدك: اخرج من الاسم فارغاً، ثم اكتب حرفاً واحداً.', 'In the example of the messages use the form by hand: leave the name empty, and then type one letter.', 'ظهرت الرسالة عند الخروج، واختفت مع أول حرف.', 'The message came when you left, and went with the first letter.'),
    P('في مثال الإرسال اجعل `lost` صحيحة دائماً. هل يستطيع العميل أن يحاول إلى ما لا نهاية؟', 'In the example of sending let `lost` always be true. Can the customer try without end?', 'نعم، والزر يعود كل مرة، والـ`key` نفسه.', 'Yes, the button comes back each time, and the `key` is the same.'),
    P('افتح نموذجاً في موقع حقيقي وأخطئ عن قصد. متى ظهرت الرسالة؟ وهل قالت ما العمل؟', 'Open a form on a real site and make a mistake on purpose. When did the message come? And did it say what to do?', 'اكتب كلمات أفضل منها في سطر واحد.', 'Write better words for it, in one line.')
  ],
  drills: [
    G('js', B('عند الإرسال اكتب في `#out` الطلب كـJSON: ‏`name` بلا مسافات في الطرفين، و`bags` رقم، و`extras` مصفوفة **كل** ما اختير، و`gift` صحيح أو خطأ. والصفحة لا تُعاد.', 'When the form is sent, write the order into `#out` as JSON: `name` without spaces at the ends, `bags` a number, `extras` an array of **all** that was ticked, and `gift` true or false. And the page does not load again.'),
      `const form = document.querySelector("form");
form.addEventListener("submit", () => {
  document.querySelector("#out").textContent = JSON.stringify(Object.fromEntries(new FormData(form)));
});`,
      `const out = () => JSON.parse(text('#out'))
let stopped = null; document.addEventListener('submit', e => { stopped = e.defaultPrevented })
submit('form')
expect(stopped, true, 'was the sending of the browser stopped')
expect(out(), { name: 'Reem', bags: 2, extras: ['card', 'grind'], gift: false }, 'the first order')
for (const b of $$('[name=extras]')) b.checked = false
need('[name=gift]').checked = true; need('[name=bags]').value = '5'
submit('form')
expect(out(), { name: 'Reem', bags: 5, extras: [], gift: true }, 'nothing ticked but the gift')`,
      [B('‏`getAll("extras")` للمصفوفة، و`has("gift")` للمربع الواحد.', '`getAll("extras")` for the array, and `has("gift")` for the single checkbox.'), B('‏`event.preventDefault()` أول سطر.', '`event.preventDefault()` is the first line.')],
      `const form = document.querySelector("form");
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const order = {
    name: data.get("name").trim(),
    bags: Number(data.get("bags")),
    extras: data.getAll("extras"),
    gift: data.has("gift")
  };
  document.querySelector("#out").textContent = JSON.stringify(order);
});`, { html: `<form>
  <p><label>Name <input name="name" value="  Reem "></label> <label>Bags <input name="bags" type="number" value="2"></label></p>
  <p><label><input type="checkbox" name="extras" value="card" checked> card</label>
  <label><input type="checkbox" name="extras" value="wrap"> wrapping</label>
  <label><input type="checkbox" name="extras" value="grind" checked> grinding</label></p>
  <p><label><input type="checkbox" name="gift"> a gift</label></p>
  <button>Order</button>
</form>
<pre id="out"></pre>`, h: 230 }),
    D(B('اكتب `phone(text)`: تعيد رقم الجوال `05xxxxxxxx` نصاً من أي كتابة: مسافات، شرطات، أرقام عربية، `+966` أو `00966` أو `966`. وإن لم يكن جوالاً من عشرة أرقام يبدأ بـ05 فأعد `null`.', 'Write `phone(text)`: it returns the mobile number `05xxxxxxxx` as a text from any way of writing it: spaces, dashes, Arabic digits, `+966`, `00966` or `966`. If it is not a mobile of ten digits that starts with 05, return `null`.'),
      `function phone(text) {
  return String(Number(text));
}`,
      { test: `expect(phone('0501234567'), '0501234567', 'as it should be')
expect(phone(' 050 123-4567 '), '0501234567', 'with spaces and a dash')
expect(phone('\\u0660\\u0665\\u0660\\u0661\\u0662\\u0663\\u0664\\u0665\\u0666\\u0667'), '0501234567', 'in Arabic digits')
expect(phone('+966 50 123 4567'), '0501234567', 'with +966')
expect(phone('00966501234567'), '0501234567', 'with 00966')
expect(phone('050123456'), null, 'one digit short')
expect(phone('0112345678'), null, 'a landline')
expect(phone(''), null, 'empty')` },
      [B('نظّف الأرقام أولاً، ثم عالج البداية: `00966` قبل `966`.', 'First clean the digits, and then treat the start: `00966` before `966`.'), B('‏`"0" + d.slice(3)` بعد حذف `966`.', '`"0" + d.slice(3)` after the `966` is gone.')],
      `const ARABIC = "\\u0660\\u0661\\u0662\\u0663\\u0664\\u0665\\u0666\\u0667\\u0668\\u0669";

function phone(text) {
  let d = [...text]
    .map(c => ARABIC.includes(c) ? String(ARABIC.indexOf(c)) : c)
    .filter(c => c >= "0" && c <= "9")
    .join("");
  if (d.startsWith("00966")) d = d.slice(2);
  if (d.startsWith("966")) d = "0" + d.slice(3);
  return d.length === 10 && d.startsWith("05") ? d : null;
}`),
    G('js', B('أظهر رسالة كل خانة في مكانها (`#e-name` و`#e-phone`) **بعد أن تُترك** الخانة أو يُضغط الزر، وأخفها فور أن تصح. الهاتف عشرة أرقام. و`aria-invalid` تتبع الرسالة. وعند إرسال سليم اكتب `sent` في الكونسول.', 'Show the message of each field in its place (`#e-name`, `#e-phone`) **after the field was left** or the button was pressed, and hide it as soon as the value is right. The phone has ten digits. `aria-invalid` follows the message. And when a good form is sent, log `sent`.'),
      `const form = document.querySelector("form");
const fields = [...form.querySelectorAll("input")];
const check = {
  name: value => value.trim() ? "" : "Write your name, please",
  phone: value => value.length === 10 ? "" : "Ten digits, like 0501234567"
};

form.addEventListener("input", () => {
  for (const f of fields) document.querySelector("#e-" + f.name).textContent = check[f.name](f.value);
});`,
      `const see = () => ['name', 'phone'].map(n => [text('#e-' + n) !== '', need('[name=' + n + ']').getAttribute('aria-invalid') === 'true'])
const write = (n, v) => { const el = need('[name=' + n + ']'); el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })) }
const leave = n => need('[name=' + n + ']').dispatchEvent(new FocusEvent('focusout', { bubbles: true }))
write('phone', '050'); expect(see(), [[false, false], [false, false]], 'while the phone is being typed: [message, aria-invalid] of name and phone')
leave('phone'); expect(see(), [[false, false], [true, true]], 'after the phone was left')
write('phone', '0501234567'); expect(see(), [[false, false], [false, false]], 'the phone is right now')
submit('form'); expect(see(), [[true, true], [false, false]], 'sent with an empty name'); expect(logs, [], 'the console')
write('name', 'Reem'); submit('form'); expect([see(), logs], [[[false, false], [false, false]], ['sent']], 'all is right')`,
      [B('‏`Set` لما زاره، ودالة `show()` واحدة ينادیها `focusout` و`input` و`submit`.', 'A `Set` of what was visited, and one `show()` that `focusout`, `input` and `submit` call.'), B('عند الإرسال أضف كل الأسماء إلى ما زاره، ثم `show()`.', 'At the sending add all names to what was visited, and then `show()`.')],
      `const form = document.querySelector("form");
const fields = [...form.querySelectorAll("input")], visited = new Set();
const check = {
  name: value => value.trim() ? "" : "Write your name, please",
  phone: value => value.length === 10 ? "" : "Ten digits, like 0501234567"
};

function show() {
  for (const f of fields) {
    const words = visited.has(f.name) ? check[f.name](f.value) : "";
    document.querySelector("#e-" + f.name).textContent = words;
    f.setAttribute("aria-invalid", String(words !== ""));
  }
}

form.addEventListener("focusout", event => { visited.add(event.target.name); show(); });
form.addEventListener("input", show);
form.addEventListener("submit", event => {
  event.preventDefault();
  fields.forEach(f => visited.add(f.name));
  show();
  if (fields.every(f => check[f.name](f.value) === "")) console.log("sent");
});`, { html: `<form novalidate>
  <p><label>Name <input name="name" required></label> <span class="error" id="e-name"></span></p>
  <p><label>Phone <input name="phone" required></label> <span class="error" id="e-phone"></span></p>
  <button>Order</button>
</form>`, css: `.error { color: #b3261e; }`, h: 170 }),
    G('js', B('أرسل الطلب **مرة واحدة** مهما ضُغط: أثناء الإرسال الزر معطل وفيه `Sending…`. إن فشل يعود `Try again` والرسالة `It did not arrive`. وإن نجح يختفي الزر والرسالة `Thank you`. الدالة `sendOrder(done)` جاهزة، وتنادي `done(error)` أو `done(null)`.', 'Send the order **once**, however often it is pressed: while it is sending, the button is disabled and says `Sending…`. If it fails, the button says `Try again` and the message is `It did not arrive`. If it works, the button is hidden and the message is `Thank you`. The function `sendOrder(done)` is ready, and calls `done(error)` or `done(null)`.'),
      `const form = document.querySelector("form"), button = form.querySelector("button"), status = form.querySelector("[role=status]");

form.addEventListener("submit", event => {
  event.preventDefault();
  sendOrder(() => { status.textContent = "Thank you"; });
});`,
      `const b = need('form button'), s = need('[role=status]')
const see = () => [b.hidden ? 'hidden' : text(b), b.disabled, text(s)]
submit('form'); form.dispatchEvent(new Event('submit', { cancelable: true }))
expect(see().slice(0, 2), ['Sending…', true], 'while sending: button, disabled')
expect(calls.length, 1, 'how often sendOrder was called after two presses')
calls[0](new Error('no answer'))
expect(see(), ['Try again', false, 'It did not arrive'], 'after it failed: button, disabled, message')
submit('form'); expect([calls.length, text(s)], [2, ''], 'the second try: calls, and the old message')
calls[1](null)
expect([b.hidden, text(s)], [true, 'Thank you'], 'after it worked: hidden, message')`,
      [B('متغير `state` واحد، ودالة `set(state)` ترسم الثلاثة منه.', 'One variable `state`, and a function `set(state)` that draws all three from it.'), B('أول سطر بعد `preventDefault`: ‏`if (state === "sending") return;`', 'The first line after `preventDefault`: `if (state === "sending") return;`')],
      `const form = document.querySelector("form"), button = form.querySelector("button"), status = form.querySelector("[role=status]");
const WORDS = { sending: ["Sending…", ""], sent: ["", "Thank you"], failed: ["Try again", "It did not arrive"] };
let state = "ready";

function set(next) {
  state = next;
  [button.textContent, status.textContent] = WORDS[state];
  button.disabled = state === "sending";
  button.hidden = state === "sent";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  if (state === "sending") return;
  set("sending");
  sendOrder(error => set(error ? "failed" : "sent"));
});`, { html: `<form>
  <button>Order</button> <span role="status"></span>
</form>
<script>
  // ready for you: it keeps your function, and the check calls it later
  const calls = [];
  function sendOrder(done) { calls.push(done); }
</script>`, h: 100 }),
    D(B('اكتب `receive(order, prices, seen)` للطرف الآخر. ‏`seen` هي `Map` من `key` إلى الرد. مكرر: الرد نفسه. منتج مجهول، أو `bags` ليس عدداً صحيحاً من 1 إلى 20: ‏`{ ok: false }` ولا يُحفظ. وإلا `{ ok: true, total }` من `prices`، ويُحفظ.', 'Write `receive(order, prices, seen)` for the other side. `seen` is a `Map` from a `key` to the answer. A repeat: the same answer. An unknown product, or `bags` that is not a whole number from 1 to 20: `{ ok: false }`, which is not kept. Else `{ ok: true, total }` from `prices`, which is kept.'),
      `function receive(order, prices, seen) {
  return { ok: true, total: order.total };
}`,
      { test: `const P = { house: 25, decaf: 28 }, seen = new Map()
expect(receive({ key: 'a', product: 'house', bags: 2, total: 1 }, P, seen), { ok: true, total: 50 }, 'with its own price')
expect(receive({ key: 'a', product: 'house', bags: 9 }, P, seen), { ok: true, total: 50 }, 'the same key again')
expect(seen.size, 1, 'orders that were kept')
expect(receive({ key: 'b', product: 'gold', bags: 1 }, P, seen), { ok: false }, 'an unknown product')
expect(receive({ key: 'c', product: 'toString', bags: 1 }, P, seen), { ok: false }, 'the product toString')
for (const bags of [0, -3, 21, 1.5, '2']) expect(receive({ key: 'd', product: 'decaf', bags }, P, seen), { ok: false }, 'bags: ' + JSON.stringify(bags))
expect(receive({ key: 'd', product: 'decaf', bags: 1 }, P, seen), { ok: true, total: 28 }, 'the same key, now right')` },
      [B('‏`Object.hasOwn(prices, order.product)` و`Number.isInteger(order.bags)`.', '`Object.hasOwn(prices, order.product)` and `Number.isInteger(order.bags)`.'), B('احفظ الرد الناجح فقط، فيستطيع من أخطأ أن يصلح ويعيد.', 'Keep only the good answer, so that those who made a mistake can correct it and try again.')],
      `function receive(order, prices, seen) {
  if (seen.has(order.key)) return seen.get(order.key);
  const good = Object.hasOwn(prices, order.product) && Number.isInteger(order.bags) && order.bags >= 1 && order.bags <= 20;
  if (!good) return { ok: false };
  const answer = { ok: true, total: prices[order.product] * order.bags };
  seen.set(order.key, answer);
  return answer;
}`)
  ],
  code: [
    C(B('دالة الإرسال إلى n8n', 'The function that sends to n8n'), `// The address of your Webhook node (Production). fetch is explained in week 14; use the function as it is.
const WEBHOOK = "https://n8n.example.com/webhook/orders";

// calls done(null, answer) when the order was accepted, and done(error) when it was not
function sendOrder(order, done) {
  fetch(WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(order),
    signal: AbortSignal.timeout(10000)            // no answer in 10 seconds is an error
  })
    .then(answer => {
      if (!answer.ok) throw new Error("the other side said " + answer.status);
      return answer.json();
    })
    .then(answer => done(null, answer), done);
}

// in the page
sendOrder(order, (error, answer) => {
  if (error) { console.error(error); return set("failed"); }
  set("sent");
});`, { show: 1, lang: 'js' })
  ],
  words: [
    W('submit', 'يرسل النموذج', 'to send a form', 'Submit the form with Enter.'),
    W('checkbox', 'مربع اختيار', 'a small box that is ticked or not', 'An empty checkbox sends nothing.'),
    W('validity', 'صحة القيمة حسب القواعد', 'whether the value follows the rules of its field', 'The validity of the phone is checked.'),
    W('normalize', 'يوحّد طرق الكتابة', 'to turn many ways of writing into one', 'Normalize the phone before the check.'),
    W('busy', 'مشغول بعمل لم ينتهِ', 'working on something that is not finished', 'The button is busy until the answer comes.'),
    W('reject', 'يرفض', 'to say no to something that was sent', 'n8n rejects an order without a key.')
  ],
  read: [
    R('MDN: Client-side form validation', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation', 'الجزء عن JavaScript وفيه نموذج كامل برسائله.', 'The part on JavaScript has a whole form with its messages.'),
    R('n8n: Webhook node', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/', 'العنوانان Test وProduction، وخيارات الرد وCORS.', 'The two addresses, Test and Production, and the options for the answer and for CORS.')
  ],
  challenge: B('شغّل نموذج الأسبوع التاسع: نظّف الهاتف، وأظهر الرسائل في وقتها، واعرض الطلب كـJSON في الصفحة. ثم إن كان n8n عندك يعمل فأرسله إلى عقدة Webhook واقرأه في Executions. جرّب أن تطفئ n8n وترسل: ماذا ترى؟ وهل بقي ما كتبته؟',
        'Make the form of week nine work: clean the phone, show the messages at the right time, and show the order as JSON in the page. Then, if you have n8n running, send it to a Webhook node and read it in Executions. Turn n8n off and send again: what do you see? And is what you typed still there?'),
  quiz: [
    T(B('ثلاثة مربعات كلها `name="extras"`. أي طريقة من `FormData` تعطي كل ما اختير؟', 'Three checkboxes all have `name="extras"`. Which method of `FormData` gives all that were ticked?'), ['getAll', 'getAll()', 'getAll("extras")', 'data.getAll("extras")'], B('‏`get` تعطي الأول، و`Object.fromEntries` تُبقي الأخير.', '`get` gives the first, and `Object.fromEntries` keeps the last.'), {}),
    T(B('بأي نص تنادي `setCustomValidity` لتقول إن الخانة صارت سليمة؟ اكتبه كما يُكتب في الكود.', 'With which text do you call `setCustomValidity` to say that the field is right now? Write it as in the code.'), ['""', '\'\'', '``'], B('النص الفارغ يعني لا خطأ. ومن ينساه يقفل النموذج.', 'An empty text means no error. Those who forget it lock the form.'), {}),
    T(B('أي خاصية في HTML يجب أن تكون على الخانة حتى تدخل في `FormData`؟', 'Which attribute must a field have in the HTML to get into the `FormData`?'), ['name'], B('‏`id` للوسم `<label>` ولـCSS، ولا يُرسل أبداً.', 'An `id` is for the `<label>` and the CSS, and it is never sent.'), {}),
    Q(B('لماذا نستمع إلى `submit` لا إلى `click` على الزر؟', 'Why do we listen to `submit`, and not to `click` on the button?'), [
      B('يشمل Enter، ويأتي بعد فحوص HTML', 'it covers Enter, and comes after the checks'),
      B('لأن الزر داخل النموذج لا يُطلق `click`', 'because a button in a form fires no `click`'),
      B('لأنه يمنع إعادة التحميل وحده', 'because it stops the loading by itself'),
      B('لأنه يعمل على الهاتف فقط', 'because it works only on phones')
    ], B('من يكتب ثم يضغط Enter أرسل النموذج أيضاً، دون أن يلمس الزر.', 'Those who type and press Enter send the form too, without touching the button.')),
    Q(B('متى تظهر رسالة الخطأ تحت خانة الهاتف أول مرة؟', 'When does the message below the phone field come for the first time?'), [
      B('حين يترك الخانة وهي خطأ', 'when the field is left and is wrong'),
      B('مع أول رقم يكتبه', 'with the first digit that is typed'),
      B('عند فتح الصفحة', 'when the page opens'),
      B('بعد الرد من الخادم فقط', 'only after the server answers')
    ], B('قبل ذلك هو ما زال يكتب. ثم تختفي فور أن تصح.', 'Before that they are still typing. And it goes as soon as the value is right.')),
    Q(B('انقطع الاتصال، والصفحة قالت «فشل»، والطلب كان قد وصل. ما الذي يمنع التسجيل مرتين؟', 'The connection broke, the page said “failed”, but the order had arrived. What stops it from being written down twice?'), [
      B('رقم واحد يبقى مع كل محاولة', 'one key that stays for every try'),
      B('تعطيل الزر أثناء الإرسال', 'a button that is disabled while sending'),
      B('‏`preventDefault` في أول سطر', 'a `preventDefault` on the first line'),
      B('رسالة تطلب من العميل الانتظار', 'a message that asks them to wait')
    ], B('الطرف الآخر يرى الرقم نفسه فيعيد الرد الأول. والزر لا يعرف ما وصل.', 'The other side sees the same key and gives its first answer. The button does not know what arrived.')),
    Q(B('في النموذج `max="20"`. هل يفحص n8n العدد مرة أخرى؟', 'The form has `max="20"`. Does n8n check the number again?'), [
      B('نعم، فقد يأتي الطلب بلا صفحة', 'yes, an order can come without the page'),
      B('لا، فالمتصفح منع ما فوقها', 'no, the browser stopped what is above it'),
      B('لا، ما دام الموقع `https`', 'no, as long as the site is `https`'),
      B('نعم، لأن n8n أبطأ من المتصفح', 'yes, because n8n is slower')
    ], B('فحص الصفحة راحة للعميل. وعنوان الـWebhook يعرفه كل من فتح الكود.', 'The check in the page is a help for the customer. All who open the code know the address of the webhook.')),
    Q(B('ماذا تفعل بالنموذج حين يضغط العميل «اطلب»؟', 'What do you do with the form when the customer presses “order”?'), [
      B('أُبقيه حتى أعرف أنه وصل', 'keep it until I know it arrived'),
      B('أفرغه فوراً ليرى أن شيئاً حدث', 'empty it at once, to show that it worked'),
      B('أعيد تحميل الصفحة', 'load the page again'),
      B('أخفيه وأنتظر في صمت', 'hide it and wait in silence')
    ], B('إن فشل الإرسال وجد كل ما كتبه في مكانه، وضغط مرة أخرى.', 'If the sending fails, all they wrote is still in its place, and they press again.')),
    O(B('رتّب رحلة الطلب من الضغط إلى الحفظ:', 'Put the way of an order in order, from the press to its keeping.'), [
      B('أمنع إعادة التحميل', 'I stop the loading of the page'),
      B('أنظّف القيم', 'I clean the values'),
      B('أفحصها وأظهر الأخطاء', 'I check them and show the errors'),
      B('أعطّل الزر وأرسل', 'I disable the button and send'),
      B('يفحصها الطرف الآخر من جديد', 'the other side checks them again'),
      B('يحفظ الطلب ويرد برقمه', 'it keeps the order and answers with its number')
    ], B('التنظيف قبل الفحص، والثقة لا تنتقل مع الطلب.', 'Cleaning comes before checking, and trust does not travel with the order.'))
  ]
};
