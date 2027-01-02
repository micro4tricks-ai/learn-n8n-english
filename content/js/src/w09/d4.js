// JavaScript week 9, day 4 — forms: a label for each field, the right kind of field, checks that the browser does by itself (and its own words), what is really sent, and a form that is easy to fill in.
// Checked 2027-01-02 in Edge: the validity states, the values that a browser refuses, and the text that FormData and a GET address carry.
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('نماذج يملؤها الناس حتى النهاية', 'Forms that people fill in to the end'),
  goal: B('تكتب نموذجاً لكل حقل فيه اسم يُقرأ ونوع صحيح، يفحصه المتصفح وحده، وتعرف بالضبط ماذا يُرسل وماذا لا يُرسل، وتحذف كل حقل لا تحتاجه.',
        'Write a form in which each field has a name that is read and the right kind, let the browser check it, know exactly what is sent and what is not, and remove each field that you do not need.'),
  learn: [
    L(B('حقل له اسم يُقرأ', 'A field with a name that is read'),
      B('النموذج هو المكان الذي يعطيك فيه الزائر شيئاً: طلباً، أو رسالة، أو بريداً. وكل خطأ فيه يكلفك عميلاً.\n\n```html\n<form>\n  <label for="name">Your name</label>\n  <input id="name" name="name">\n  <button>Send</button>\n</form>\n```\n\nثلاثة أسماء تبدو متشابهة:\n\n| | لمن؟ |\n|---|---|\n| `id` | ليربط به `<label for="…">` |\n| `name` | **المفتاح** الذي يُرسل مع القيمة. بلا `name` لا يُرسل الحقل أصلاً |\n| نص `<label>` | للإنسان |\n\n**ماذا يعطيك `<label>`؟** تضغط الكلام فيقف المؤشر في الحقل، وهذا مهم جداً مع المربعات الصغيرة على الهاتف. وقارئ الشاشة يقول الاسم حين يصل إلى الحقل.\n\n**و`placeholder` ليس بديلاً.** الكلام الرمادي داخل الحقل يختفي مع أول حرف. فيسأل الناس: «ماذا كان هذا الحقل؟». استخدمه لمثال على الشكل: `05XXXXXXXX`.\n\n**أسئلة لها عدة أجوبة** تُجمع في `<fieldset>`، وسؤالها في `<legend>`:\n\n```html\n<fieldset>\n  <legend>How is it ground?</legend>\n  <label><input type="radio" name="grind" value="whole"> Whole beans</label>\n  <label><input type="radio" name="grind" value="fine"> Fine</label>\n</fieldset>\n```\n\nالحقل داخل الـ`label` يغني عن `for` و`id`. والـ`name` **واحد** للاثنين، فلا يُختار إلا واحد منهما.',
        'A form is where a visitor gives you something: an order, a message, an address. And each mistake in it costs you a customer.\n\n```html\n<form>\n  <label for="name">Your name</label>\n  <input id="name" name="name">\n  <button>Send</button>\n</form>\n```\n\nThree names that look alike:\n\n| | For whom? |\n|---|---|\n| `id` | for the `<label for="…">` to hold on to |\n| `name` | the **key** that is sent with the value. Without a `name` the field is not sent at all |\n| the words of the `<label>` | for the person |\n\n**What does a `<label>` give you?** You press the words, and the cursor stands in the field. That matters a lot with small boxes on a phone. And a screen reader says the name when it comes to the field.\n\n**And a `placeholder` does not replace it.** The grey words in the field go away with the first letter. Then people ask: “what was this field?”. Use it for an example of the form: `05XXXXXXXX`.\n\n**A question with several answers** goes into a `<fieldset>`, with the question in the `<legend>`:\n\n```html\n<fieldset>\n  <legend>How is it ground?</legend>\n  <label><input type="radio" name="grind" value="whole"> Whole beans</label>\n  <label><input type="radio" name="grind" value="fine"> Fine</label>\n</fieldset>\n```\n\nA field inside the `label` needs no `for` and no `id`. And the two have **one** `name`, so only one of them can be chosen.'),
      `<form>
  <p><label for="who">Your name</label> <input id="who" name="customer" value="Reem"></p>
  <p>Phone <input id="phone" name="phone" placeholder="05XXXXXXXX"></p>
  <p><label>City <input id="city" value="Riyadh"></label></p>
  <fieldset>
    <legend>How is it ground?</legend>
    <label><input type="radio" name="grind" value="whole" checked> Whole beans</label>
    <label><input type="radio" name="grind" value="fine"> Fine</label>
  </fieldset>
</form>

<script>
  for (const field of document.querySelectorAll("input")) {
    const label = field.labels[0]?.textContent.trim() ?? "NO LABEL";
    console.log((field.id || field.value).padEnd(6), "| label:", label.padEnd(12), "| sent as:", field.name || "NOT SENT");
  }
</script>`,
      B('حقل المدينة يظهر سليماً ومكتوباً فيه `Riyadh`، لكنه بلا `name`. تصل الطلبات كلها بلا مدينة، والشاشة لا تقول شيئاً. افحص ما **يُرسل**، لا ما يظهر.', 'The field of the city looks fine and has `Riyadh` in it, but it has no `name`. All orders arrive without a city, and the screen says nothing. Check what is **sent**, and not what shows.'), { run: 'html' }),
    L(B('النوع الصحيح لكل حقل', 'The right kind for each field'),
      B('تكتب `type`، فيعطيك المتصفح لوحة المفاتيح المناسبة على الهاتف، وأحياناً الفحص، وأحياناً أداة كاملة.\n\n| `type` | ماذا تكسب؟ |\n|---|---|\n| `text` | الافتراضي |\n| `email` | لوحة فيها `@`، وفحص للشكل |\n| `tel` | لوحة أرقام كبيرة. **بلا فحص** |\n| `number` | أرقام مع `min` و`max` و`step` |\n| `date` | تقويم جاهز |\n| `password` | نقاط بدل الحروف |\n| `checkbox` | نعم أو لا، أو اختيار أكثر من واحد |\n| `radio` | واحد من عدة |\n| `file` | ملف من الجهاز |\n| `hidden` | قيمة لا يراها الزائر، لكنه **يستطيع تغييرها** |\n\nوهناك عنصران آخران: ‏`<textarea>` لكلام من عدة أسطر، و`<select>` لقائمة طويلة. إذا كانت الخيارات أقل من خمسة، فـ`radio` أسرع: تُرى كلها بضغطة واحدة.\n\n**رقم الجوال ليس رقماً.** لن تجمعه ولن تضربه. و`type="number"` يحذف الصفر في أوله حين تحوله إلى رقم، ويضع سهمين للزيادة والنقصان. القاعدة: إذا كان السؤال «كم؟» فهو `number`. وإلا فهو `tel` أو `text` مع `inputmode="numeric"`.\n\n**‏`autocomplete`** تخبر المتصفح بما في الحقل، فيكتبه عن الزائر: `name` و`email` و`tel` و`street-address`. دقيقة كاملة تُوفّر على كل عميل بخاصية واحدة.',
        'You write the `type`, and the browser gives you the right keyboard on a phone, sometimes a check, and sometimes a whole tool.\n\n| `type` | What do you gain? |\n|---|---|\n| `text` | what you get without one |\n| `email` | a keyboard with `@`, and a check of the form |\n| `tel` | a large keyboard of digits. **No check** |\n| `number` | numbers with `min`, `max` and `step` |\n| `date` | a calendar that is ready |\n| `password` | dots in place of letters |\n| `checkbox` | yes or no, or more than one choice |\n| `radio` | one of several |\n| `file` | a file from the computer |\n| `hidden` | a value that the visitor does not see, but **can change** |\n\nThere are two more elements: a `<textarea>` for words on several lines, and a `<select>` for a long list. With fewer than five choices a `radio` is faster: all are seen, and it takes one press.\n\n**A phone number is not a number.** You will not add it or multiply it. With `type="number"` the zero at its start goes when you turn it into a number, and it gets two arrows to count up and down. The rule: when the question is “how much?”, it is a `number`. If not, it is a `tel`, or a `text` with `inputmode="numeric"`.\n\n**`autocomplete`** tells the browser what belongs in the field, and it writes it for the visitor: `name`, `email`, `tel`, `street-address`. One attribute saves a whole minute for each customer.'),
      `<form>
  <p><label>Bags <input name="bags" type="number" min="1" max="20" value="2"></label></p>
  <p><label>Phone <input name="phone" type="tel" autocomplete="tel" value="0500000000"></label></p>
  <p><label>Deliver on <input name="day" type="date" value="2027-01-10"></label></p>
  <p><label>Notes <textarea name="notes" rows="2">Ring the bell</textarea></label></p>
  <p><label>Branch <select name="branch"><option>Olaya</option><option selected>Malqa</option></select></label></p>
</form>

<script>
  for (const field of document.querySelectorAll("input, textarea, select"))
    console.log(field.name.padEnd(7), field.type.padEnd(11), JSON.stringify(field.value), typeof field.value);

  console.log("phone as a number:", Number("0500000000"));
  const trial = document.createElement("input");
  trial.type = "number";  trial.value = "twelve";  console.log("number, given a word:", JSON.stringify(trial.value));
  trial.type = "date";    trial.value = "10/01/2027";  console.log("date, given 10/01/2027:", JSON.stringify(trial.value));
</script>`,
      B('القيمة **نص دائماً**، حتى في `number`. ‏`"2" + 1` تساوي `"21"`. حوّلها عند الباب. والتاريخ يصل دائماً بشكل `2027-01-10`، مهما كان شكله على شاشة الزائر.', 'The value is **always text**, even in a `number`. `"2" + 1` makes `"21"`. Turn it into a number at the door. And a date always arrives as `2027-01-10`, whatever it looks like on the visitor\'s screen.'), { run: 'html' }),
    L(B('المتصفح يفحص قبلك', 'The browser checks before you'),
      B('بلا سطر JavaScript واحد، يرفض المتصفح الإرسال ويقول لماذا:\n\n| الخاصية | ترفض |\n|---|---|\n| `required` | الفارغ |\n| `min` `max` `step` | رقماً خارج المدى |\n| `minlength` `maxlength` | كلاماً أقصر أو أطول |\n| `type="email"` | ما لا يشبه بريداً |\n| `pattern="05[0-9]{8}"` | ما لا يطابق الشكل |\n\n‏`pattern` نمط: هذا معناه «‏05، ثم ثمانية أرقام». الأنماط في الأسبوع العشرين، ويكفيك الآن هذا الواحد. واكتب معه `title`: يظهر الشرح في رسالة الرفض.\n\n**حين يُرفض حقل، عند المتصفح السبب:** كل حقل له `validity`، وفيها اسم المشكلة:\n\n- ‏`valueMissing`: فارغ وهو مطلوب.\n- ‏`typeMismatch`: ليس بريداً.\n- ‏`patternMismatch`: الشكل لا يطابق.\n- ‏`rangeOverflow` و`rangeUnderflow`: أكبر أو أصغر.\n\n**والرسالة؟** بلغة المتصفح لا بلغة صفحتك. وتستطيع كتابة رسالتك أنت: `field.setCustomValidity("…")`. ما دام فيها كلام فالحقل مرفوض، ونص فارغ يقبله من جديد. ستستخدمها في الأسبوع الثاني عشر.\n\n**كل هذا راحة للزائر، لا حماية لك.** أي شخص يستطيع فتح أدوات المطور وحذف `required`، أو الإرسال بلا صفحة أصلاً. فالخادم يفحص **مرة أخرى**، دائماً.',
        'Without one line of JavaScript the browser refuses to send, and says why:\n\n| The attribute | Refuses |\n|---|---|\n| `required` | what is empty |\n| `min` `max` `step` | a number out of range |\n| `minlength` `maxlength` | words that are too short or too long |\n| `type="email"` | what does not look like an address |\n| `pattern="05[0-9]{8}"` | what does not have that form |\n\nA `pattern` is a form for text: this one says “05, and then eight digits”. Patterns come in week 20, and this one is enough for now. Write a `title` with it: its words show in the message.\n\n**When a field is refused, the browser knows the reason:** each field has a `validity`, with the name of the problem in it:\n\n- `valueMissing`: empty, but required.\n- `typeMismatch`: no mail address.\n- `patternMismatch`: the form does not fit.\n- `rangeOverflow` and `rangeUnderflow`: too large or too small.\n\n**And the message?** It is in the language of the browser, and not in that of your page. You can write your own: `field.setCustomValidity("…")`. As long as there are words in it the field is refused, and an empty text accepts it again. You will use it in week 12.\n\n**All this is a comfort for the visitor, and no protection for you.** Anybody can open the developer tools and remove `required`, or send without any page at all. So the server checks **again**, always.'),
      `<form>
  <p><label>Name <input name="name" required></label></p>
  <p><label>Mail <input name="mail" type="email" value="reem at mokha"></label></p>
  <p><label>Phone <input name="phone" type="tel" pattern="05[0-9]{8}" title="10 digits, and it begins with 05" value="512345"></label></p>
  <p><label>Bags <input name="bags" type="number" min="1" max="20" value="200"></label></p>
  <p><label>City <input name="city" required value="Riyadh"></label></p>
  <button>Order</button>
</form>

<script>
  const reasons = ["valueMissing", "typeMismatch", "patternMismatch", "rangeOverflow", "rangeUnderflow"];
  for (const field of document.querySelectorAll("input")) {
    const reason = reasons.find(r => field.validity[r]);
    console.log(field.name.padEnd(6), reason ? "refused: " + reason : "ok");
  }
  console.log("the form can be sent:", document.querySelector("form").checkValidity());
</script>`,
      B('‏`pattern` على حقل **فارغ** لا ترفض شيئاً: الفحص لما كُتب فقط. إذا كان الجوال لازماً فاكتب `required` معها. وكذلك `min` و`type="email"`.', 'A `pattern` on an **empty** field refuses nothing: only what was written is checked. When the phone is needed, write `required` next to it. The same holds for `min` and `type="email"`.'), { run: 'html' }),
    L(B('ماذا يُرسل حقاً؟', 'What is really sent?'),
      B('```html\n<form action="/orders" method="post">\n```\n\n- **‏`action`**: إلى أي عنوان. وبلا `action` يُرسل إلى الصفحة نفسها.\n- **‏`method`**: بأي طريقة.\n\n| | `get` (الافتراضية) | `post` |\n|---|---|---|\n| أين تذهب القيم؟ | في **العنوان**: `?q=grinder&page=2` | في جسم الطلب، لا تظهر في العنوان |\n| متى؟ | بحث وتصفية: تسأل ولا تغيّر | طلب، وتسجيل، وحذف: تغيّر شيئاً |\n| رابط يُحفظ؟ | نعم، وهذا مفيد | لا |\n\nكلمة مرور بـ`get` تظهر في العنوان، وتُحفظ في سجل المتصفح وسجلات الخادم. لا تفعلها أبداً.\n\n**قواعد تفاجئ الناس:**\n\n1. حقل بلا `name`: لا يُرسل.\n2. ‏`checkbox` غير محدد: **لا يُرسل**. لا يصل `false`، بل لا يصل شيء.\n3. ‏`checkbox` محدد بلا `value`: يصل `on`.\n4. حقل `disabled`: لا يُرسل. و`readonly`: يُرسل.\n5. اسم متكرر: يُرسل **أكثر من مرة**: `extra=cups&extra=filter`.\n6. الزر الذي ضُغط يُرسل أيضاً إن كان له `name`.\n\n**والزر:** ‏`<button>` داخل نموذج يرسله، لأن نوعه الافتراضي `submit`. وزر «احسب» أو «أضف سطراً» يحتاج `type="button"`.',
        '```html\n<form action="/orders" method="post">\n```\n\n- **`action`**: to which address. Without an `action` it is sent to the same page.\n- **`method`**: in which way.\n\n| | `get` (if you write nothing) | `post` |\n|---|---|---|\n| Where do the values go? | into the **address**: `?q=grinder&page=2` | into the body of the request, not seen in the address |\n| When? | to search and to filter: you ask and change nothing | an order, a sign-up, a deletion: you change something |\n| A link that can be saved? | yes, and that is useful | no |\n\nA password with `get` shows in the address, and it is kept in the browser\'s history and in the server\'s logs. Never do it.\n\n**Rules that surprise people:**\n\n1. A field without a `name`: not sent.\n2. A `checkbox` that is not ticked: **not sent**. No `false` arrives, but nothing at all.\n3. A ticked `checkbox` without a `value`: `on` arrives.\n4. A `disabled` field: not sent. A `readonly` one: sent.\n5. A name that repeats: sent **more than once**: `extra=cups&extra=filter`.\n6. The button that was pressed is sent too, if it has a `name`.\n\n**And the button:** a `<button>` in a form sends it, as its kind is `submit` if you write none. A button to “calculate” or to “add a line” needs `type="button"`.'),
      `<form id="order">
  <input name="customer" value="Reem & Fahad">
  <input value="I have no name">
  <input name="branch" value="Olaya" disabled>
  <input name="total" value="184" readonly>
  <label><input type="checkbox" name="gift"> Gift</label>
  <label><input type="checkbox" name="news" checked> News</label>
  <label><input type="checkbox" name="extra" value="cups" checked> Cups</label>
  <label><input type="checkbox" name="extra" value="filter" checked> Filter</label>
</form>

<script>
  const data = new FormData(document.getElementById("order"));
  for (const [name, value] of data) console.log(name, "=", value);
  console.log("\\nas an address:", "?" + new URLSearchParams(data));
  console.log("gift:", data.get("gift"));
  console.log("extra, one:", data.get("extra"), "| all:", data.getAll("extra"));
</script>`,
      B('البحث عن `gift === false` في الطلب: لن تجده أبداً، لأنه لا يصل. الغائب هنا معناه «لا». وكثير من المتاجر أرسلت هدايا أو رسائل لمن لم يطلبها بسبب هذا الفرق.', 'Looking for `gift === false` in an order: you will never find it, as it does not arrive. What is missing means “no” here. Many a shop has sent gifts or messages to people who did not ask, because of this difference.'), { run: 'html' }),
    L(B('نموذج يكمله الناس', 'A form that people finish'),
      B('كل حقل زائد سبب آخر ليترك الزائر الصفحة. قبل أن تكتب حقلاً اسأل: **ماذا سأفعل بهذا الجواب اليوم؟** إذا لا شيء، فاحذفه.\n\n| المشكلة | الحل |\n|---|---|\n| الاسم الأول، والأوسط، والأخير | حقل واحد: الاسم |\n| «الرجاء إدخال رقم الهاتف المحمول الخاص بك» | «الجوال» |\n| الكل مطلوب ولا أحد قال ذلك | اكتب «(اختياري)» بجانب القليل الذي ليس لازماً |\n| نجمة حمراء وحدها | كلام، لا لون فقط |\n| زر `Send` | ما سيحدث: `Place the order` |\n| «قيمة غير صحيحة» | كيف تُصلح: «10 أرقام، وتبدأ بـ05» |\n\n**الشرح الطويل** ضعه تحت الحقل، واربطه به ليُقرأ معه:\n\n```html\n<label for="phone">Phone</label>\n<input id="phone" name="phone" type="tel" required aria-describedby="phone-help">\n<small id="phone-help">The courier calls this number. 10 digits.</small>\n```\n\n**والترتيب:** ابدأ بالسهل، وضع المطلوب الثقيل في الآخر. واجعل كل شيء في عمود واحد: العين تنزل ولا تقفز.\n\n**وبعد الإرسال:** قل ما حدث وما بعده: «وصل طلبك. يتصل بك المندوب اليوم قبل السادسة». الصمت يجعل الناس يضغطون مرة ثانية، فيصلك الطلب مرتين.',
        'Each extra field is one more reason for a visitor to leave. Before you write a field, ask: **what will I do with this answer today?** If nothing, remove it.\n\n| The problem | The answer |\n|---|---|\n| First name, middle name, last name | one field: name |\n| “Please enter your mobile telephone number” | “Phone” |\n| All are required and nobody said so | write “(optional)” next to the few that are not |\n| Only a red star | words, and not just a colour |\n| A button `Send` | what will happen: `Place the order` |\n| “Wrong value” | how to repair it: “10 digits, and it begins with 05” |\n\n**A longer explanation** goes below the field. Tie it to the field, so that it is read with it:\n\n```html\n<label for="phone">Phone</label>\n<input id="phone" name="phone" type="tel" required aria-describedby="phone-help">\n<small id="phone-help">The courier calls this number. 10 digits.</small>\n```\n\n**And the order:** begin with what is easy, and put the heavy question last. Keep everything in one column: the eye goes down and does not jump.\n\n**After it was sent:** say what happened and what comes next: “We have your order. The courier calls you today before six”. Silence makes people press again, and you get the order twice.'),
      `<form>
  <p><label for="name">Name</label><br><input id="name" name="name" autocomplete="name" required></p>
  <p><label for="phone">Phone</label><br>
    <input id="phone" name="phone" type="tel" autocomplete="tel" required pattern="05[0-9]{8}" title="10 digits, and it begins with 05" aria-describedby="phone-help"><br>
    <small id="phone-help">The courier calls this number. 10 digits.</small></p>
  <p><label for="notes">Notes (optional)</label><br><textarea id="notes" name="notes" rows="2"></textarea></p>
  <button>Place the order</button>
</form>

<script>
  const fields = [...document.querySelectorAll("input, textarea, select")];
  const check = {
    "every field has a label": fields.every(f => f.labels.length > 0),
    "every field has a name": fields.every(f => f.name),
    "what is not required says so": fields.filter(f => !f.required).every(f => f.labels[0].textContent.includes("optional")),
    "the help is tied to a field": [...document.querySelectorAll("small[id]")].every(s => document.querySelector(\`[aria-describedby="\${s.id}"]\`)),
    "the button says what happens": !["send", "submit", "ok"].includes(document.querySelector("button").textContent.toLowerCase())
  };
  for (const [rule, ok] of Object.entries(check)) console.log(ok ? "ok  " : "FAIL", rule);
</script>`,
      B('طلب معلومات «قد نحتاجها»: تاريخ الميلاد، ورقم الهوية. غير أنها تطرد الناس، فأنت الآن مسؤول عن حفظها، وفي أكثر البلاد قانون يحاسبك إن تسربت. أسلم بيانات هي التي لم تطلبها.', 'Asking for facts that you “may need”: a date of birth, an identity number. Besides driving people away, you now have to guard them, and most countries have a law that holds you to it if they leak. The safest data is what you never asked for.'), { run: 'html' })
  ],
  practice: [
    P('في المثال الأول اجعل كل حقل له `label` واسم يُرسل به.', 'In the first example give each field a `label` and a name that it is sent as.', 'لا `NO LABEL` ولا `NOT SENT`.', 'No `NO LABEL` and no `NOT SENT`.'),
    P('في مثال الأنواع اكتب 50 في `Bags`، ثم اضغط السهم لأعلى. ماذا يحدث؟', 'In the example of the kinds write 50 in `Bags`, and then press the arrow up. What happens?', 'تستطيع كتابة 50، والسهم وحده يحترم `max`. الرفض يأتي عند الإرسال.', 'You can write 50, and only the arrow respects the `max`. The refusal comes when you send.'),
    P('في مثال الفحص أصلح القيم الأربع حتى تصير كلها `ok`.', 'In the example of the checks repair the four values until all are `ok`.', 'والسطر الأخير: `the form can be sent: true`.', 'And the last line: `the form can be sent: true`.'),
    P('في مثال الإرسال حدد `Gift` بإضافة `checked`، واحذف `disabled`. ما الذي زاد؟', 'In the example of sending tick `Gift` by adding `checked`, and remove `disabled`. What was added?', '‏`gift = on` و`branch = Olaya`.', '`gift = on` and `branch = Olaya`.'),
    P('في المثال الأخير غيّر `Place the order` إلى `Send`، واحذف `(optional)`.', 'In the last example change `Place the order` to `Send`, and remove `(optional)`.', 'سطران `FAIL`.', 'Two `FAIL` lines.'),
    P('افتح نموذج تسجيل في أي موقع على هاتفك. عُدّ الحقول، وكم منها كنت ستحذف؟', 'Open a sign-up form of any site on your phone. Count the fields. How many would you remove?', 'لاحظ أيضاً هل تغيّرت لوحة المفاتيح مع البريد والهاتف.', 'See as well whether the keyboard changed for the mail and for the phone.')
  ],
  drills: [
    G('html', B('اربط كل كلام بحقله: `Name` يُرسل باسم `name`، و`Phone` يُرسل باسم `phone` ونوعه `tel`. استخدم `label`.', 'Tie each word to its field: `Name` is sent as `name`, and `Phone` is sent as `phone` and is of the kind `tel`. Use a `label`.'),
      `<form>
  <p>Name <input></p>
  <p>Phone <input></p>
</form>`,
      `const field = words => { const l = $$('label').find(x => text(x) === words); assert(l, 'there is no label with the word ' + words); assert(l.control, \`the label \${words} is not tied to a field\`); return l.control }
expect(field('Name').name, 'name', 'the name of the first field')
expect(field('Phone').name, 'phone', 'the name of the second field')
expect(field('Phone').type, 'tel', 'the kind of the phone')
expect($$('form input').length, 2, 'fields in the form')`,
      [B('ضع الحقل داخل `<label>`، أو اربطهما بـ`for` و`id`.', 'Put the field inside the `<label>`, or tie them with `for` and `id`.'), B('‏`<label>Name <input name="name"></label>`.', '`<label>Name <input name="name"></label>`.')],
      `<form>
  <p><label>Name <input name="name"></label></p>
  <p><label for="phone">Phone</label> <input id="phone" name="phone" type="tel"></p>
</form>`, { h: 150 }),
    G('html', B('أضف خصائص الفحص بلا JavaScript: الاسم لازم، والبريد من نوعه وهو لازم، والعدد رقم من 1 إلى 20.', 'Add the checks without JavaScript: the name is a must, the mail has its own kind and is a must, and the number of bags is a number from 1 to 20.'),
      `<form>
  <label>Name <input name="name"></label>
  <label>Mail <input name="mail"></label>
  <label>Bags <input name="bags" value="1"></label>
</form>`,
      `const f = n => need(\`[name="\${n}"]\`), ok = (n, v) => { f(n).value = v; return f(n).checkValidity() }
expect(ok('name', ''), false, 'an empty name is accepted')
expect(ok('name', 'Reem'), true, 'the name Reem is accepted')
expect(ok('mail', ''), false, 'an empty mail is accepted')
expect(ok('mail', 'reem'), false, 'the mail reem is accepted')
expect(ok('mail', 'reem@mokha.example'), true, 'a right mail is accepted')
expect(f('bags').type, 'number', 'the kind of bags')
expect([ok('bags', '0'), ok('bags', '1'), ok('bags', '20'), ok('bags', '21')], [false, true, true, false], 'bags: 0, 1, 20, 21')`,
      [B('‏`required` للاثنين الأولين، و`type="email"` للبريد.', '`required` for the first two, and `type="email"` for the mail.'), B('‏`type="number" min="1" max="20"`.', '`type="number" min="1" max="20"`.')],
      `<form>
  <label>Name <input name="name" required></label>
  <label>Mail <input name="mail" type="email" required></label>
  <label>Bags <input name="bags" type="number" min="1" max="20" value="1"></label>
</form>`, { h: 150 }),
    G('html', B('سؤال واحد بجواب واحد: `How is it ground?` وخياران `Whole beans` بقيمة `whole` و`Fine` بقيمة `fine`. الاسم `grind`، والأول محدد من البداية. اجمعها في `fieldset`.', 'One question with one answer: `How is it ground?`, and two choices: `Whole beans` with the value `whole`, and `Fine` with the value `fine`. The name is `grind`, and the first is chosen from the start. Put them in a `fieldset`.'),
      `<form>
  <p>How is it ground?</p>
  <input type="checkbox"> Whole beans
  <input type="checkbox"> Fine
</form>`,
      `expect(text('fieldset > legend'), 'How is it ground?', 'the question in the legend')
const r = $$('fieldset input[type="radio"]')
expect(r.length, 2, 'radio fields')
expect(r.map(x => x.name), ['grind', 'grind'], 'their names')
expect(r.map(x => x.value), ['whole', 'fine'], 'their values')
expect(r.map(x => x.labels[0] ? text(x.labels[0]) : 'no label'), ['Whole beans', 'Fine'], 'their labels')
expect(r.map(x => x.checked), [true, false], 'chosen at the start')
click(r[1])
expect(new FormData(need('form')).getAll('grind'), ['fine'], 'sent after a press on Fine')`,
      [B('النوع `radio`، والاسم نفسه للاثنين، وإلا اختير الاثنان معاً.', 'The kind is `radio`, with the same name for both, or both can be chosen.'), B('‏`<label><input type="radio" name="grind" value="whole" checked> Whole beans</label>`.', '`<label><input type="radio" name="grind" value="whole" checked> Whole beans</label>`.')],
      `<form>
  <fieldset>
    <legend>How is it ground?</legend>
    <label><input type="radio" name="grind" value="whole" checked> Whole beans</label>
    <label><input type="radio" name="grind" value="fine"> Fine</label>
  </fieldset>
</form>`, { h: 170 }),
    G('html', B('حقل الجوال يقبل أي شيء. اجعله لازماً وعلى شكل `05` ثم ثمانية أرقام، واربط به الشرح الموجود تحته ليُقرأ معه.', 'The phone field takes anything. Make it a must, in the form `05` and then eight digits, and tie the help below it to the field so that it is read with it.'),
      `<label for="phone">Phone</label>
<input id="phone" name="phone" type="tel">
<small>The courier calls this number. 10 digits.</small>`,
      `const f = need('#phone'), ok = v => { f.value = v; return f.checkValidity() }
expect(ok(''), false, 'an empty phone is accepted')
expect(ok('0512345678'), true, '0512345678 is accepted')
expect([ok('512345678'), ok('05123456789'), ok('05 1234 567'), ok('0612345678')], [false, false, false, false], 'four wrong phones')
const help = document.getElementById(f.getAttribute('aria-describedby') || '-')
assert(help && help.tagName === 'SMALL', 'aria-describedby has to name the id of the small element')
expect(text(help), 'The courier calls this number. 10 digits.', 'the help')`,
      [B('‏`pattern="05[0-9]{8}"` مع `required`.', '`pattern="05[0-9]{8}"` with `required`.'), B('أعطِ `small` ‏`id`، واكتبه في `aria-describedby` على الحقل.', 'Give the `small` an `id`, and write it in the `aria-describedby` of the field.')],
      `<label for="phone">Phone</label>
<input id="phone" name="phone" type="tel" required pattern="05[0-9]{8}" title="10 digits, and it begins with 05" aria-describedby="phone-help">
<small id="phone-help">The courier calls this number. 10 digits.</small>`, { h: 130 }),
    D(B('اكتب `readOrder(pairs)`: ما وصل من النموذج قائمة أزواج `[name, value]`. أعد `{ customer, bags, gift, extras }`: الاسم بلا مسافات حوله، و`bags` رقم، و`gift` صحيح إن وصل، و`extras` كل قيم `extra`.', 'Write `readOrder(pairs)`: what came from the form is a list of pairs `[name, value]`. Give `{ customer, bags, gift, extras }`: the name without spaces around it, `bags` as a number, `gift` true if it came, and `extras` all the values of `extra`.'),
      `function readOrder(pairs) {
  const o = Object.fromEntries(pairs);
  return { customer: o.customer, bags: o.bags, gift: o.gift, extras: [o.extra] };
}`,
      { test: `expect(readOrder([['customer', ' Reem '], ['bags', '2'], ['gift', 'on'], ['extra', 'cups'], ['extra', 'filter']]), { customer: 'Reem', bags: 2, gift: true, extras: ['cups', 'filter'] }, 'a full order')
expect(readOrder([['customer', 'Fahad'], ['bags', '10']]), { customer: 'Fahad', bags: 10, gift: false, extras: [] }, 'nothing ticked')` },
      [B('‏`Object.fromEntries` تُبقي آخر `extra` فقط. اقرأها من `pairs` بـ`filter`.', '`Object.fromEntries` keeps only the last `extra`. Read them from `pairs` with `filter`.'), B('‏`gift`: هل وصل؟ ‏`"gift" in o`.', '`gift`: did it come? `"gift" in o`.')],
      `function readOrder(pairs) {
  const o = Object.fromEntries(pairs);
  const extras = pairs.filter(([name]) => name === 'extra').map(([, value]) => value);
  return { customer: o.customer.trim(), bags: Number(o.bags), gift: 'gift' in o, extras };
}`)
  ],
  code: [
    C(B('نموذج طلب كامل', 'A whole order form'), `<form action="/orders" method="post">
  <p><label for="name">Name</label>
     <input id="name" name="name" autocomplete="name" required></p>

  <p><label for="phone">Phone</label>
     <input id="phone" name="phone" type="tel" autocomplete="tel" required
            pattern="05[0-9]{8}" title="10 digits, and it begins with 05" aria-describedby="phone-help">
     <small id="phone-help">The courier calls this number. 10 digits.</small></p>

  <p><label for="bags">Bags</label>
     <input id="bags" name="bags" type="number" min="1" max="20" value="1" required></p>

  <fieldset>
    <legend>How is it ground?</legend>
    <label><input type="radio" name="grind" value="whole" checked> Whole beans</label>
    <label><input type="radio" name="grind" value="fine"> Fine</label>
  </fieldset>

  <p><label><input type="checkbox" name="gift" value="yes"> Wrap it as a gift</label></p>
  <p><label for="notes">Notes (optional)</label>
     <textarea id="notes" name="notes" rows="3" maxlength="300"></textarea></p>

  <button>Place the order</button>
</form>`, { run: 'html' })
  ],
  words: [
    W('form', 'نموذج يملؤه الزائر', 'the part of a page that people fill in and send', 'The form has only four fields.'),
    W('label', 'اسم الحقل', 'the words that say what a field is for', 'Press the label and the field is ready.'),
    W('input type', 'نوع الحقل', 'what kind of value a field takes', 'The input type changes the keyboard on a phone.'),
    W('required', 'مطلوب، لازم', 'must not be empty', 'The phone is required, and the notes are not.'),
    W('pattern', 'شكل يجب أن يطابقه النص', 'a form that a text has to fit', 'The pattern accepts ten digits.'),
    W('autocomplete', 'إكمال تلقائي', 'the browser fills in what it knows', 'With autocomplete the address takes one press.')
  ],
  read: [
    R('MDN: HTML forms', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_forms', 'النماذج والحقول والأسماء، مع تمرين.', 'Forms, fields and labels, with a task.'),
    R('web.dev: Learn Forms', 'https://web.dev/learn/forms', 'دورة كاملة قصيرة الفصول عن نماذج سهلة الملء.', 'A whole course in short parts about forms that are easy to fill in.')
  ],
  challenge: B('اكتب نموذج حجز طاولة بأقل عدد من الحقول. أعطه لشخص على هاتفه ولا تساعده، وسجّل الوقت وكل مرة توقف فيها. ثم احذف أو غيّر شيئاً واحداً، وجرّب مع شخص ثانٍ.',
        'Write a form to book a table with as few fields as you can. Give it to somebody on their phone and do not help. Note the time, and each place where they stopped. Then remove or change one thing, and try with a second person.'),
  quiz: [
    T(B('أي خاصية يجب أن تكون على الحقل حتى يُرسل؟ اكتب اسمها.', 'Which attribute must a field have to be sent at all? Write its name.'), ['name'], B('هي المفتاح الذي تُرسل معه القيمة. و`id` وحده لا يكفي.', 'It is the key that the value is sent with. An `id` alone is not enough.'), {}),
    T(B('‏`checkbox` محدد، واسمه `news`، وليس له `value`. ما القيمة التي تصل؟', 'A `checkbox` is ticked, its name is `news`, and it has no `value`. Which value arrives?'), ['on'], B('هذا ما يرسله المتصفح حين لا تكتب `value`.', 'That is what the browser sends when you write no `value`.'), {}),
    T(B('حقل `required` فارغ. ما اسم المشكلة في `validity`؟', 'A `required` field is empty. What is the name of the problem in its `validity`?'), ['valueMissing'], B('القيمة غائبة. ولكل سبب اسم، فتستطيع أن تقول للزائر ما ينقصه.', 'The value is missing. Each reason has a name, so you can tell the visitor what is wrong.'), {}),
    Q(B('ما النوع المناسب لرقم الجوال؟', 'What is the right kind for a mobile number?'), [
      '`tel`',
      '`number`',
      '`text`',
      '`hidden`'
    ], B('لوحة أرقام على الهاتف، والصفر في أوله يبقى لأنه نص.', 'It gives the keyboard of digits on a phone, and the zero at the start stays, as it is text.')),
    Q(B('لماذا لا يكفي `placeholder` بدل `label`؟', 'Why is a `placeholder` not enough in place of a `label`?'), [
      B('يختفي حين تبدأ الكتابة', 'it goes when you start to write'),
      B('لا يعمل إلا على الحاسوب', 'it only works on a computer'),
      B('يُرسل مع قيمة الحقل', 'it is sent with the field\'s value'),
      B('يمنع الإكمال التلقائي', 'it stops the autocomplete')
    ], B('فيبقى حقل مكتوب فيه شيء، ولا أحد يذكر ما كان السؤال.', 'Then there is a field with something in it, and nobody remembers the question.')),
    Q(B('نموذج فيه كلمة مرور. أي طريقة إرسال؟', 'A form has a password in it. Which method?'), [
      B('‏`post`، فلا تظهر في العنوان', '`post`, so it is not in the address'),
      B('‏`get`، لأنها هي الافتراضية', '`get`, as you get it without writing'),
      B('لا فرق، ما دام الموقع `https`', 'no difference, as the site is `https`'),
      B('‏`get` مع حقل `hidden`', '`get` with a `hidden` field')
    ], B('العنوان يُحفظ في سجل المتصفح وسجلات الخادم، حتى مع `https`.', 'The address is kept in the browser\'s history and in the server\'s logs, even with `https`.')),
    Q(B('كل الحقول فيها `required` و`pattern`. هل يفحص الخادم أيضاً؟', 'All fields have `required` and `pattern`. Does the server check too?'), [
      B('نعم، فأي أحد يستطيع تجاوز الصفحة', 'yes, anybody can go around the page'),
      B('لا، لا يصل إليه إلا السليم', 'no, only good values reach it'),
      B('فقط إذا كان النموذج طويلاً', 'only if the form is long'),
      B('فقط في متصفحات الهاتف', 'only for browsers on phones')
    ], B('فحص المتصفح راحة للزائر. والطلب يمكن إرساله بلا صفحة.', 'The check in the browser is a comfort for the visitor. A request can be sent without any page.')),
    Q(B('زر «أضف كيساً» داخل النموذج يرسل الطلب كله. ما السبب؟', 'A button “add a bag” inside the form sends the whole order. Why?'), [
      B('نوعه الافتراضي `submit`', 'its kind is `submit` by default'),
      B('ليس له `name`', 'it has no `name`'),
      B('النموذج بلا `action`', 'the form has no `action`'),
      B('مكتوب بعد زر الإرسال', 'it stands after the send button')
    ], B('كل زر داخل نموذج يرسله ما لم تقل غير ذلك. اكتب `type="button"` لما لا يرسل.', 'Each button in a form sends it unless you say otherwise. Write `type="button"` on those that do not send.')),
    O(B('نموذج يضغط فيه الزائر زر الإرسال. رتّب ما يحدث:', 'A visitor presses the button of a form. Put what happens in order.'), [
      B('يفحص المتصفح الحقول', 'the browser checks the fields'),
      B('يجمع الحقول التي لها `name`', 'it collects the fields that have a `name`'),
      B('يرسلها إلى عنوان `action`', 'it sends them to the address in `action`'),
      B('يفحصها الخادم مرة أخرى', 'the server checks them again'),
      B('يعرض ما حدث وما بعده', 'the page says what happened and what comes next')
    ], B('إذا فشل الفحص الأول فلا يُرسل شيء، ويقف المؤشر على أول حقل مرفوض.', 'If the first check fails nothing is sent, and the cursor goes to the first field that was refused.'))
  ]
};
