// JavaScript week 14, day 2 — when the answer is not good: what the numbers ask you to do, an error that carries its facts, a reply that is not JSON, no reply at all (clear and unclear), and trying again as the server asks.
// Checked 2027-01-02 in Node 24 and Edge, against the practice API of the week (files.js).
const { B, L, P, C, W, D, G, M, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('حين لا يكون الجواب جيداً', 'When the answer is not good'),
  goal: B('تعرف من الرقم من عليه أن يتصرف، وتفرّق بين سؤال لم يصل وجواب ضاع، وتعيد المحاولة كما يطلب الخادم.',
        'You know from the number whose turn it is, tell a question that never arrived from an answer that got lost, and try again as the server asks.'),
  learn: [
    L(B('الرقم يقول: من يتصرف الآن؟', 'The number says: whose turn is it now?'),
      B('توجد عشرات الأرقام، ولا تحتاج إلى حفظها. **الرقم الأول يكفي لتعرف من عليه أن يتصرف:**\n\n| | المعنى | من يتصرف |\n| --- | --- | --- |\n| **2xx** | تم | لا أحد |\n| **3xx** | انتقل إلى مكان آخر | `fetch` تتبعه وحدها |\n| **4xx** | في سؤالك خطأ | **أنت.** السؤال نفسه سيأخذ الجواب نفسه |\n| **5xx** | الخطأ عند الخادم | **الخادم.** قد ينجح السؤال نفسه بعد قليل |\n\n**والتي ستقابلها كل أسبوع:**\n\n| | يقول | ماذا تفعل |\n| --- | --- | --- |\n| `400` | لم أفهم سؤالك | راجع شكل JSON |\n| `401` | من أنت؟ | المفتاح غائب أو انتهى |\n| `403` | أعرفك، وهذا ليس لك | اطلب صلاحية |\n| `404` | لا يوجد | العنوان خطأ، أو حُذف الشيء |\n| `409` | يتعارض مع ما عندي | اقرأ الجديد ثم قرر |\n| `422` | فهمت، والبيانات غير مقبولة | أظهر الحقول الخاطئة |\n| `429` | أسئلة كثيرة | **انتظر ثم أعد** |\n| `500` | تعطلت | خطأ عندهم. أعد إن كان السؤال لا يضر تكراره |\n| `502` `503` `504` | مشغول أو يُصلَح أو لم يرد من خلفي | انتظر ثم أعد |\n\n**لاحظ `429`.** هي وحدها في العائلة 4 التي تنفع معها الإعادة، فالسؤال سليم والسرعة هي الخطأ. ومثلها `408`، ونادراً ما تراها.\n\nقسّم كل جواب إلى ثلاثة: **تم، أعد لاحقاً، لا تُعد.** وكل برنامج يتكلم مع خادم يحتاج إلى هذه الدالة الصغيرة.',
        'There are dozens of numbers, and you need not learn them by heart. **The first digit is enough to know whose turn it is:**\n\n| | What it means | Whose turn |\n| --- | --- | --- |\n| **2xx** | it is done | nobody\'s |\n| **3xx** | it moved to another place | `fetch` follows by itself |\n| **4xx** | there is a fault in your question | **yours.** The same question will get the same answer |\n| **5xx** | the fault is at the server | **the server\'s.** The same question may work a little later |\n\n**And these you will meet each week:**\n\n| | It says | What you do |\n| --- | --- | --- |\n| `400` | I did not understand you | look at the shape of your JSON |\n| `401` | who are you? | the key is missing, or its time is over |\n| `403` | I know you, and this is not for you | ask for permission |\n| `404` | there is none | the address is wrong, or the thing was removed |\n| `409` | it clashes with what I have | read the new state, then decide |\n| `422` | I understood, and I do not accept these data | show the fields that are wrong |\n| `429` | too many questions | **wait, and try again** |\n| `500` | I broke down | a fault over there. Try again if asking twice does no harm |\n| `502` `503` `504` | busy, under repair, or the one behind me is silent | wait, and try again |\n\n**Look at `429`.** It is the one in the family of 4 where trying again helps, as the question is fine and the speed is the fault. So is `408`, which you will rarely see.\n\nPut each answer into one of three boxes: **done, try later, do not try again.** Each program that talks to a server needs this small function.'),
      `const turn = status =>
  status < 400 ? "done" :
  status === 408 || status === 429 || status >= 500 ? "try later" :
  "do not try again";

for (const status of [200, 201, 204, 400, 401, 404, 409, 422, 429, 500, 503]) {
  console.log(status, turn(status));
}`,
      B('إعادة السؤال كل ثانية بعد `401` لا تجعل المفتاح صحيحاً. وكثير من الخدمات تقفل الحساب بعد محاولات فاشلة متتالية.', 'Asking again each second after a `401` does not make the key right. And many services lock an account after a row of failed tries.'), { run: 'js' }),
    L(B('خطأ يحمل معلوماته', 'An error that carries its facts'),
      B('كتبنا أمس `throw new Error("404 for …")`. هذه رسالة للإنسان. والبرنامج الذي يلتقطها يريد أن يقرر: هل أعيد؟ هل أظهر «غير موجود»؟ **لا تجعله يبحث عن `404` داخل نص.**\n\nضع الحقائق على الخطأ نفسه:\n\n```js\nconst error = new Error(`${response.status} for ${response.url}`);\nerror.status = response.status;\nerror.temporary = turn(response.status) === "try later";\nthrow error;\n```\n\nوتكتب `Object.assign` ذلك في سطر واحد، كما في المثال. ثم يقرر من يلتقط:\n\n```js\ncatch (error) {\n  if (error.status === 404) return null;      // none: that is an answer here\n  throw error;                                 // the rest is not for me\n}\n```\n\n**والخادم قال السبب، فلا ترمه.** معظم الـAPIs ترسل مع الرقم جسماً فيه الشرح: `{ "error": "no such product" }`. اقرأه قبل أن ترمي، وضعه في الرسالة. فرق كبير بين «422» و«422: phone is missing».\n\n**ولكل API شكل مختلف:** ‏`error` أو `message` أو `detail` أو `errors[0].message`. انظر إلى جواب خاطئ حقيقي مرة واحدة، واكتب ما يناسبه.\n\n**من يرى ماذا؟** الرسالة التقنية للسجل. والزائر يقرأ جملة تقول ما حدث وماذا يفعل: «لم نجد هذا المنتج. ابحث باسمه.»',
        'Yesterday we wrote `throw new Error("404 for …")`. That is a message for people. The program that catches it wants to decide: do I try again? Do I show “not found”? **Do not make it search for `404` inside a text.**\n\nPut the facts on the error itself:\n\n```js\nconst error = new Error(`${response.status} for ${response.url}`);\nerror.status = response.status;\nerror.temporary = turn(response.status) === "try later";\nthrow error;\n```\n\n`Object.assign` writes that in one line, as in the example. And then the one who catches it decides:\n\n```js\ncatch (error) {\n  if (error.status === 404) return null;      // none: that is an answer here\n  throw error;                                 // the rest is not for me\n}\n```\n\n**And the server told you why, so do not throw it away.** Most APIs send a body with the number that explains it: `{ "error": "no such product" }`. Read it before you throw, and put it into the message. “422” and “422: phone is missing” are far apart.\n\n**And each API has its own shape:** `error`, or `message`, or `detail`, or `errors[0].message`. Look at a real bad answer once, and write what fits it.\n\n**Who sees what?** The technical message is for the log. The visitor reads a sentence that says what happened and what to do: “We did not find this product. Try its name in the search.”'),
      `import { BASE } from "./api.mjs";

async function getJson(url) {
  const response = await fetch(url);
  const data = await response.json();
  if (response.ok) return data;
  const { status } = response;
  throw Object.assign(new Error(\`\${status} \${data.error}, for \${url}\`), {
    status, temporary: status === 408 || status === 429 || status >= 500
  });
}

async function findProduct(id) {
  try { return await getJson(\`\${BASE}/products/\${id}\`); }
  catch (error) { if (error.status === 404) return null; throw error; }
}

console.log(await findProduct("house"));
console.log(await findProduct("tea"));
for (const path of ["/sales", "/busy"]) {
  try { await getJson(BASE + path); }
  catch (error) { console.log(error.message, "| temporary:", error.temporary); }
}`,
      B('‏`catch { return null; }` بلا شرط تحوّل «الخادم معطل» إلى «المنتج غير موجود». التقط ما تعرفه فقط، وارمِ الباقي.', 'A `catch { return null; }` without a condition turns “the server is down” into “there is no such product”. Catch only what you know, and throw the rest.'), { node: 1 }),
    L(B('الجواب ليس JSON', 'The answer is not JSON'),
      B('هذه الرسالة ستراها في أول شهر عمل:\n\n```text\nUnexpected token \'<\', "<html><h1>"... is not valid JSON\n```\n\n**معناها: طلبت بيانات، ووصلت صفحة ويب.** الحرف `<` بداية HTML. والأسباب المعتادة:\n\n- الخادم معطّل، ومن أمامه أرسل صفحة «Bad gateway».\n- العنوان خطأ، فوصلت صفحة «غير موجود» الجميلة.\n- انتهى دخولك، فحُوّلت إلى صفحة الدخول، **والرقم 200**.\n- صفحة صيانة، **والرقم 200** أيضاً.\n\nالحالتان الأخيرتان تمرّان من `response.ok`. والرسالة الأصلية لا تذكر العنوان ولا الرقم. لذلك اقرأ النص أولاً، ثم حاول:\n\n```js\nconst text = await response.text();\nlet data;\ntry { data = text === "" ? null : JSON.parse(text); }\ncatch { throw new Error(`${response.status}, not JSON, for ${url}: ${text.slice(0, 80)}`); }\n```\n\n- **أول 80 حرفاً** تكفي لتعرف أي صفحة وصلت. ولا تكتب الصفحة كلها في السجل.\n- **النص الفارغ ليس خطأ:** الجواب `204` معناه «تم، ولا شيء أقوله». و`response.json()` ترمي خطأ معه.\n- **هل هو مؤقت؟** إن كان الرقم 5xx فنعم. وإن كان 200 فلا تعرف، فلا تُعد إلى الأبد.\n\n**والعكس يحدث أيضاً:** بعض الخدمات ترد بـ`200` وفي الجسم `{"ok": false, "error": "…"}`. الرقم يقول نعم، والجسم يقول لا. اقرأ وثائق الخدمة، وافحص الجسم.',
        'You will see this message in your first month of work:\n\n```text\nUnexpected token \'<\', "<html><h1>"... is not valid JSON\n```\n\n**It means: you asked for data, and a web page came.** The sign `<` is the beginning of HTML. The usual reasons:\n\n- The server is down, and the one in front of it sent a page “Bad gateway”.\n- The address is wrong, and the nice page “not found” came.\n- Your login is over, and you were sent on to the login page, **with the number 200**.\n- A page about repairs, **with the number 200** too.\n\nThe last two get past `response.ok`. And the message above names no address and no number. So read the text first, and then try:\n\n```js\nconst text = await response.text();\nlet data;\ntry { data = text === "" ? null : JSON.parse(text); }\ncatch { throw new Error(`${response.status}, not JSON, for ${url}: ${text.slice(0, 80)}`); }\n```\n\n- **The first 80 letters** are enough to know which page came. And do not write the whole page into the log.\n- **An empty text is no fault:** the answer `204` means “done, and I have nothing to say”. `response.json()` throws an error with it.\n- **Is it temporary?** With a 5xx, yes. With a 200 you do not know, so do not try for ever.\n\n**The opposite happens too:** some services answer `200` and the body says `{"ok": false, "error": "…"}`. The number says yes, and the body says no. Read the documentation of the service, and check the body.'),
      `import { BASE } from "./api.mjs";

for (const path of ["/down", "/repair"]) {
  const response = await fetch(BASE + path);
  try { await response.json(); }
  catch (error) { console.log(response.status, error.message); }
}

async function read(response) {
  const text = await response.text();
  try { return text === "" ? null : JSON.parse(text); }
  catch { throw new Error(\`\${response.status}, not JSON, for \${response.url}: \${text.slice(0, 40)}\`); }
}
console.log("removed:", await read(await fetch(\`\${BASE}/orders/1005\`, { method: "DELETE" })));
try { await read(await fetch(\`\${BASE}/repair\`)); } catch (error) { console.log(error.message); }`,
      B('لا تحذف الرسالة وتكتب «خطأ غير معروف». أول ثمانين حرفاً من النص هي الفرق بين دقيقة ويوم.', 'Do not drop the message and write “unknown error”. The first eighty letters of the text are the difference between a minute and a day.'), { node: 1 }),
    L(B('لا جواب: واضح أم غامض؟', 'No answer: is it clear or unclear?'),
      B('حين ترمي `fetch` خطأ لم يصل جواب. لكن **هل وصل السؤال؟** هذا هو السؤال المهم قبل أي إعادة.\n\nفي Node تجد السبب في `error.cause.code`:\n\n| `error.cause.code` | ماذا حدث | هل وصل السؤال؟ |\n| --- | --- | --- |\n| `ENOTFOUND` | لا يوجد جهاز بهذا الاسم | **لا، بالتأكيد** |\n| `ECONNREFUSED` | الجهاز موجود، ولا أحد عند هذا الباب | **لا، بالتأكيد** |\n| `UND_ERR_CONNECT_TIMEOUT` | طرقنا الباب ولم يُفتح | **لا، بالتأكيد** |\n| `UND_ERR_SOCKET` أو `ECONNRESET` | انقطع الخط في المنتصف | **لا نعرف** |\n| انتهت مهلتك (`TimeoutError`) | لم يصل الجواب في الوقت | **لا نعرف** |\n\n**وماذا تعني «لا نعرف»؟** ربما ضاع السؤال في الطريق. وربما وصل، وصُنع الطلب، وضاع **الجواب** في طريق العودة. من مكانك تبدو الحالتان شيئاً واحداً.\n\n| | فشل واضح | فشل غامض |\n| --- | --- | --- |\n| `GET` (قراءة) | أعد | أعد. القراءة مرتين لا تضر |\n| `POST` (إنشاء، دفع) | أعد | **فقط مع مفتاح** يعرفه الخادم، وهو درس الغد |\n\nوالأرقام 500 و502 و504 مع `POST` من النوع الغامض أيضاً: تعطّل الخادم قبل أن يكتب أم بعده؟\n\n**وفي المتصفح؟** الرسالة `Failed to fetch` ولا شيء معها. المتصفح يخفي السبب عن الصفحة للأمان، وتراه أنت في `Network`. فاعتبر كل فشل هناك غامضاً.\n\nهل تذكر بوليصة الأسبوع الماضي التي «لا نعرف» عنها؟ هذا هو مصدرها في الحياة.',
        'When `fetch` throws, no answer came. But **did the question arrive?** That is what matters before you try again.\n\nIn Node the reason is in `error.cause.code`:\n\n| `error.cause.code` | What happened | Did the question arrive? |\n| --- | --- | --- |\n| `ENOTFOUND` | there is no computer with this name | **no, for sure** |\n| `ECONNREFUSED` | the computer is there, and nobody is at this door | **no, for sure** |\n| `UND_ERR_CONNECT_TIMEOUT` | we knocked, and nobody opened | **no, for sure** |\n| `UND_ERR_SOCKET` or `ECONNRESET` | the line broke in the middle | **we do not know** |\n| your time limit is up (`TimeoutError`) | the answer did not come in time | **we do not know** |\n\n**And what does “we do not know” mean?** The question may have been lost on the way. Or it arrived, the order was made, and the **answer** was lost on the way back. From where you are, both look the same.\n\n| | A clear failure | An unclear failure |\n| --- | --- | --- |\n| `GET` (reading) | try again | try again. Reading twice does no harm |\n| `POST` (making, paying) | try again | **only with a key** that the server knows, which is the lesson of tomorrow |\n\nThe numbers 500, 502 and 504 with a `POST` are of the unclear kind too: did the server break before it wrote, or after?\n\n**And in the browser?** The message is `Failed to fetch`, with nothing else. The browser hides the reason from the page for safety, and you see it in `Network`. So take each failure there as unclear.\n\nDo you remember the label of last week that “we do not know” about? This is where it comes from in real life.'),
      `import { BASE } from "./api.mjs";

const CLEAR = ["ENOTFOUND", "ECONNREFUSED", "UND_ERR_CONNECT_TIMEOUT"];

async function ask(url, options) {
  try { return (await fetch(url, options)).status; }
  catch (error) {
    const code = error.cause?.code ?? error.name;
    return \`\${code}: \${CLEAR.includes(code) ? "it never arrived" : "we do not know"}\`;
  }
}

console.log(await ask(\`\${BASE}/products\`));
console.log(await ask("http://localhost:3999/products"));          // a closed door
console.log(await ask("http://no-such-shop.invalid/products"));     // no such name
console.log(await ask(\`\${BASE}/cut\`));                              // the line breaks
console.log(await ask(\`\${BASE}/slow?ms=3000\`, { signal: AbortSignal.timeout(200) }));`,
      B('دفع عميل، وانقطع الخط، فأعاد البرنامج `POST` وحده، ودُفع المبلغ مرتين. الإعادة التلقائية للدفع بلا مفتاح أسوأ من رسالة خطأ.', 'A customer paid, the line broke, the program sent the `POST` again by itself, and the sum was paid twice. Trying a payment again without a key is worse than an error message.'), { node: 1 }),
    L(B('أعد كما يطلب الخادم', 'Try again as the server asks'),
      B('كتبت في الأسبوع الماضي إعادة بانتظار يتضاعف. الآن عرفنا من أين تأتي كلمة `temporary`، وبقي أمر واحد: **الخادم قد يقول لك كم تنتظر.**\n\nمع `429` و`503` يأتي أحياناً في الجواب `retry-after`، وله شكلان:\n\n```text\nretry-after: 30\nretry-after: Sat, 02 Jan 2027 21:00:00 GMT\n```\n\nالأول ثوانٍ، والثاني موعد. والدالة التي تفهم الاثنين:\n\n```js\nfunction waitFor(response, guess) {\n  const value = response.headers.get("retry-after");\n  if (value === null) return guess;\n  const ms = /^\\d+$/.test(value) ? value * 1000 : new Date(value) - Date.now();\n  return ms >= 0 ? ms : guess;\n}\n```\n\n‏(`/^\\d+$/` تعني «أرقام فقط». هذه الرموز درس الأسبوع العشرين.)\n\n**قواعد الإعادة في مكان واحد:**\n\n1. فقط إن كان الخطأ مؤقتاً.\n2. فقط إن كان التكرار لا يضر: `GET`، أو `POST` معه مفتاح.\n3. عدد محدود: ثلاث أو أربع.\n4. انتظر ما طلبه الخادم. وإن لم يطلب فضاعف، مع عشوائية.\n5. **وإن طلب أكثر مما تقدر؟** ساعة مثلاً، والزائر ينظر. لا تنتظر، وارمِ الخطأ في الحال.\n6. في آخر محاولة لا تنتظر. ارمِ.\n\nمن يعيد قبل الموعد لا يكسب شيئاً: يأخذ `429` أخرى، وبعض الخدمات تزيد المدة عقاباً.',
        'Last week you wrote a second try with a wait that doubles. Now we know where the word `temporary` comes from, and one thing is left: **the server may tell you how long to wait.**\n\nWith a `429` and a `503` there is sometimes a `retry-after` in the answer, in one of two shapes:\n\n```text\nretry-after: 30\nretry-after: Sat, 02 Jan 2027 21:00:00 GMT\n```\n\nThe first is seconds, and the second is a time. This function understands both:\n\n```js\nfunction waitFor(response, guess) {\n  const value = response.headers.get("retry-after");\n  if (value === null) return guess;\n  const ms = /^\\d+$/.test(value) ? value * 1000 : new Date(value) - Date.now();\n  return ms >= 0 ? ms : guess;\n}\n```\n\n(`/^\\d+$/` means “nothing but digits”. These signs are the lesson of week twenty.)\n\n**The rules of trying again, in one place:**\n\n1. Only if the error is temporary.\n2. Only if asking twice does no harm: a `GET`, or a `POST` with a key.\n3. A fixed number of times: three or four.\n4. Wait as long as the server asks. If it does not say, double the wait, with a little chance.\n5. **What if it asks for more than you can give?** An hour, and a visitor is looking. Do not wait, and throw the error at once.\n6. After the last try there is no wait. Throw.\n\nThose who come back too early gain nothing: they get another `429`, and some services make the time longer.'),
      `import { BASE } from "./api.mjs";
const pause = ms => new Promise(ready => setTimeout(ready, ms));

async function getJson(url, { tries = 4, first = 200, longest = 10_000 } = {}) {
  for (let n = 1; ; n += 1) {
    const response = await fetch(url);
    if (response.ok) return response.json();
    const temporary = response.status === 429 || response.status >= 500;
    const asked = Number(response.headers.get("retry-after") ?? NaN) * 1000;   // seconds only, to keep it short
    const ms = Number.isNaN(asked) ? first * 2 ** (n - 1) : asked;
    if (!temporary || n === tries || ms > longest) throw new Error(\`\${response.status} for \${url}, after \${n}\`);
    console.log(\`  \${response.status}: waiting \${ms} ms\`);
    await pause(ms);
  }
}

const start = Date.now();
console.log(await getJson(\`\${BASE}/busy\`));
console.log("about", Math.round((Date.now() - start) / 1000), "seconds");
try { await getJson(\`\${BASE}/products/tea\`); } catch (error) { console.log(error.message); }`,
      B('وضعت الإعادة في `getJson`، ووضعها سامي حول من يناديها. أربع في أربع: ست عشرة محاولة على خادم متعب. مكان الإعادة واحد.', 'You put the second try into `getJson`, and Sami put one around those who call it. Four times four is sixteen tries on a tired server. There is one place for it.'), { node: 1 })
  ],
  practice: [
    P('شغّل `node api.mjs` في نافذة، ثم مثال الدرس الأخير في نافذة أخرى. راقب نافذة الخادم.', 'Run `node api.mjs` in one window, and the example of the last lesson in another. Watch the window of the server.', 'ثلاثة أسئلة عن `/busy`: ‏503 ثم 503 ثم 200، وبينها ثانية. وسؤال واحد عن `/products/tea`.', 'Three questions for `/busy`: 503, 503 and 200, with a second between them. And one question for `/products/tea`.'),
    P('في مثال «الجواب ليس JSON» احذف سطر `try` الأخير واترك النداء وحده، وشغّله.', 'In the example “the answer is not JSON”, take the last `try` away, leave the call alone, and run it.', 'يتوقف البرنامج، وفي الرسالة الرقم والعنوان وبداية الصفحة.', 'The program stops, and the message has the number, the address and the beginning of the page.'),
    P('افتح أدوات المطور في أي موقع، ثم `Network`، واختر `Offline` من قائمة السرعة، وأعد التحميل.', 'Open the developer tools on any site, go to `Network`, choose `Offline` in the list of speeds, and load the page again.', 'كل سطر أحمر بلا رقم. أعد الاختيار إلى `No throttling`.', 'Each line is red and has no number. Set the choice back to `No throttling`.'),
    P('في كونسول المتصفح على صفحة فارغة (`about:blank`) اكتب: `fetch("http://localhost:3999").catch(e => console.log(e.message, e.cause))`', 'In the browser console of an empty page (`about:blank`) type: `fetch("http://localhost:3999").catch(e => console.log(e.message, e.cause))`', '‏`Failed to fetch undefined`: المتصفح لا يقول السبب، بعكس Node.', '`Failed to fetch undefined`: the browser does not say why, and Node does.'),
    P('افتح وثائق خدمة تستعملها، وابحث فيها عن صفحة `Errors`. اكتب شكل الخطأ عندها في سطر.', 'Open the documentation of a service that you use, and look for its page `Errors`. Write the shape of an error there in one line.', 'اسم الحقل الذي فيه الرسالة، مثل `error.message` أو `detail`.', 'The name of the field with the message, such as `error.message` or `detail`.'),
    P('في n8n افتح عقدة HTTP Request، ثم `Settings`. جد `Retry On Fail` وخيار `On Error`.', 'In n8n open an HTTP Request node and go to `Settings`. Find `Retry On Fail` and the choice `On Error`.', 'عدد المحاولات والانتظار بينها. هي قواعد الدرس الأخير، مكتوبة كأزرار.', 'The number of tries and the wait between them. They are the rules of the last lesson, made into buttons.')
  ],
  drills: [
    D(B('اكتب `turn(status)`: تعيد `"done"` أو `"later"` أو `"never"` كما في الدرس الأول.', 'Write `turn(status)`: it returns `"done"`, `"later"` or `"never"`, as in the first lesson.'),
      `function turn(status) {
  return status === 200 ? "done" : "later";
}`,
      { test: `for (const [status, want] of [[200, "done"], [201, "done"], [204, "done"], [400, "never"], [401, "never"], [404, "never"], [408, "later"], [409, "never"], [422, "never"], [429, "later"], [500, "later"], [503, "later"]]) {
  expect(turn(status), want, String(status));
}` },
      [B('كل ما هو أقل من 400 تم.', 'All below 400 is done.'), B('‏408 و429، وكل ما هو 500 فأكثر، لاحقاً.', '408 and 429, and all from 500 up, are for later.')],
      `function turn(status) {
  if (status < 400) return "done";
  return status === 408 || status === 429 || status >= 500 ? "later" : "never";
}`),
    D(B('اكتب `readAnswer(response)`: تعيد البيانات، أو `null` إن كان الجسم فارغاً. وإن لم ينجح السؤال ترمي خطأ رسالته `<الرقم>: <error من الجسم>` ومعه `status`. وإن لم يكن الجسم JSON ففي الرسالة الرقم و`not JSON` وبداية النص.', 'Write `readAnswer(response)`: it returns the data, or `null` if the body is empty. If the question did not go well, it throws an error with the message `<number>: <error of the body>` and a `status`. If the body is not JSON, the message has the number, `not JSON` and the beginning of the text.'),
      `async function readAnswer(response) {
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}`,
      { test: `const caught = async response => { try { return { data: await readAnswer(response) }; } catch (e) { return { message: e.message, status: e.status }; } };
expect(await caught(Response.json({ id: 1 })), { data: { id: 1 } }, "a good answer");
expect(await caught(new Response(null, { status: 204 })), { data: null }, "204, and an empty body");
expect(await caught(Response.json({ error: "phone is missing" }, { status: 422 })), { message: "422: phone is missing", status: 422 }, "422");
for (const status of [502, 200]) {
  const got = await caught(new Response("<html><h1>Back soon</h1></html>", { status }));
  assert(got.message?.includes(String(status)) && got.message.includes("not JSON") && got.message.includes("<html>"), "a web page with " + status + " gives the message: " + got.message);
  expect(got.status, status, "error.status of a web page");
}` },
      [B('اقرأ `text()` أولاً، ثم `JSON.parse` داخل `try`.', 'Read `text()` first, and then `JSON.parse` inside a `try`.'), B('‏`Object.assign(new Error(…), { status: response.status })` للخطأين.', '`Object.assign(new Error(…), { status: response.status })` for both errors.')],
      `async function readAnswer(response) {
  const { status } = response, text = await response.text();
  let data = null;
  try { if (text !== "") data = JSON.parse(text); }
  catch { throw Object.assign(new Error(\`\${status}, not JSON: \${text.slice(0, 80)}\`), { status }); }
  if (!response.ok) throw Object.assign(new Error(\`\${status}: \${data?.error}\`), { status });
  return data;
}`),
    D(B('اكتب `mayRepeat(method, hasKey, error)`: هل نعيد السؤال؟ ‏`GET` تُعاد دائماً. وغيرها إن كان معها مفتاح، أو كان الفشل واضحاً (لم يصل السؤال). السبب في `error.cause?.code`.', 'Write `mayRepeat(method, hasKey, error)`: do we ask again? A `GET` always. The others if they have a key, or if the failure is clear (the question never arrived). The reason is in `error.cause?.code`.'),
      `function mayRepeat(method, hasKey, error) {
  return true;
}`,
      { test: `const failed = code => Object.assign(new TypeError("fetch failed"), { cause: { code } });
expect(mayRepeat("GET", false, failed("UND_ERR_SOCKET")), true, "GET, and the line broke");
expect(mayRepeat("POST", false, failed("UND_ERR_SOCKET")), false, "POST without a key, and the line broke");
expect(mayRepeat("POST", true, failed("UND_ERR_SOCKET")), true, "POST with a key, and the line broke");
expect(mayRepeat("POST", false, failed("ECONNREFUSED")), true, "POST, and nobody at the door");
expect(mayRepeat("POST", false, failed("ENOTFOUND")), true, "POST, and no such name");
expect(mayRepeat("PATCH", false, new TypeError("Failed to fetch")), false, "a browser says nothing about the reason");` },
      [B('ثلاثة أسباب تكفي أي منها: قراءة، أو مفتاح، أو فشل واضح.', 'Any one of three reasons is enough: reading, a key, or a clear failure.'), B('قائمة بالأكواد الواضحة، ثم `includes(error.cause?.code)`.', 'A list of the clear codes, and then `includes(error.cause?.code)`.')],
      `const CLEAR = ["ENOTFOUND", "ECONNREFUSED", "UND_ERR_CONNECT_TIMEOUT"];
function mayRepeat(method, hasKey, error) {
  return method === "GET" || hasKey || CLEAR.includes(error.cause?.code);
}`),
    D(B('اكتب `waitFor(response, guess, now)`: كم جزءاً من الألف ننتظر؟ ‏`retry-after` ثوانٍ أو موعد، و`now` هو الوقت الحالي بالأجزاء. إن غاب أو كان غير مفهوم أو في الماضي فالجواب `guess`.', 'Write `waitFor(response, guess, now)`: how many milliseconds do we wait? `retry-after` is in seconds or a time, and `now` is the time now in milliseconds. If it is missing, not clear or in the past, the answer is `guess`.'),
      `function waitFor(response, guess, now) {
  return response.headers.get("retry-after") * 1000;
}`,
      { test: `const now = Date.UTC(2027, 0, 2, 12, 0, 0), reply = value => new Response("", { status: 429, headers: value === undefined ? {} : { "Retry-After": value } });
expect(waitFor(reply("30"), 500, now), 30000, "30");
expect(waitFor(reply("0"), 500, now), 0, "0");
expect(waitFor(reply("Sat, 02 Jan 2027 12:00:05 GMT"), 500, now), 5000, "a time in five seconds");
expect(waitFor(reply("Sat, 02 Jan 2027 11:00:00 GMT"), 500, now), 500, "a time in the past");
expect(waitFor(reply(undefined), 500, now), 500, "nothing");
expect(waitFor(reply("soon"), 500, now), 500, "soon");` },
      [B('‏`Number("Sat, …")` تعطي `NaN`، فتعرف أنه موعد.', '`Number("Sat, …")` gives `NaN`, so you know that it is a time.'), B('‏`ms >= 0 ? ms : guess` تكفي لثلاث حالات: المقارنة مع `NaN` غير صحيحة دائماً.', '`ms >= 0 ? ms : guess` is enough for three cases: a comparison with `NaN` is never true.')],
      `function waitFor(response, guess, now) {
  const value = response.headers.get("retry-after");
  if (value === null) return guess;
  const seconds = Number(value);
  const ms = Number.isNaN(seconds) ? new Date(value).getTime() - now : seconds * 1000;
  return ms >= 0 ? ms : guess;
}`),
    D(B('أكمل `getJson(url, { tries, wait })`: تعيد السؤال حتى `tries` مرات إن كان الرقم 429 أو 5xx، وتنادي `await wait(ms)` بينها: من `retry-after` بالثواني، وإلا 500 ثم 1000 ثم 2000. لا انتظار بعد الأخيرة. والخطأ فيه `status`.', 'Complete `getJson(url, { tries, wait })`: it asks up to `tries` times if the number is 429 or 5xx, and calls `await wait(ms)` between them: from `retry-after` in seconds, or else 500, then 1000, then 2000. There is no wait after the last. The error has a `status`.'),
      `async function getJson(url, { tries, wait }) {
  const response = await fetch(url);
  if (response.ok) return response.json();
  throw Object.assign(new Error(\`\${response.status} for \${url}\`), { status: response.status });
}`,
      { test: `let answers, asked;
globalThis.fetch = async () => { const [status, after] = answers[Math.min(asked, answers.length - 1)]; asked += 1; return Response.json({ n: asked }, { status, headers: after ? { "retry-after": after } : {} }); };
const run = async (list, tries = 4) => { answers = list; asked = 0; const waits = []; let result; try { result = await getJson("https://shop.example/", { tries, wait: async ms => { waits.push(ms); } }); } catch (e) { result = e.status; } return [result, asked, waits]; };
expect(await run([[200]]), [{ n: 1 }, 1, []], "fine at once");
expect(await run([[503], [503], [200]]), [{ n: 3 }, 3, [500, 1000]], "503, 503, 200");
expect(await run([[429, "7"], [200]]), [{ n: 2 }, 2, [7000]], "429 with retry-after 7");
expect(await run([[404]]), [404, 1, []], "404");
expect(await run([[500]], 3), [500, 3, [500, 1000]], "always 500, and three tries");` },
      [B('حلقة `for (let n = 1; ; n += 1)`، وفيها `return` عند النجاح و`throw` عند الاستسلام.', 'A loop `for (let n = 1; ; n += 1)`, with a `return` when it works and a `throw` when you give up.'), B('‏`500 * 2 ** (n - 1)` تعطي 500 و1000 و2000.', '`500 * 2 ** (n - 1)` gives 500, 1000 and 2000.')],
      `async function getJson(url, { tries, wait }) {
  for (let n = 1; ; n += 1) {
    const response = await fetch(url), { status } = response;
    if (response.ok) return response.json();
    const temporary = status === 429 || status >= 500;
    if (!temporary || n === tries) throw Object.assign(new Error(\`\${status} for \${url}\`), { status });
    const after = response.headers.get("retry-after");
    await wait(after === null ? 500 * 2 ** (n - 1) : Number(after) * 1000);
  }
}`)
  ],
  code: [
    C(B('قراءة جواب بلا مفاجآت', 'Reading an answer without surprises'), `// gives the data, null for an empty body, or an error that says what, where and whether to try later
export async function readAnswer(response) {
  const { status, url } = response, text = await response.text();
  const fail = why => { throw Object.assign(new Error(\`\${status} \${why}, for \${url}\`), { status, temporary: status === 408 || status === 429 || status >= 500 }); };
  let data = null;
  try { if (text !== "") data = JSON.parse(text); }
  catch { fail(\`not JSON (\${text.slice(0, 80)})\`); }
  if (!response.ok) fail(data?.error ?? data?.message ?? "no reason was given");
  return data;
}`, { node: 1 })
  ],
  words: [
    W('network error', 'لم يصل أي جواب من الخادم', 'no answer came from the server at all', 'fetch throws only on a network error.'),
    W('client error', 'رقم من 400 إلى 499: الخطأ في السؤال', 'a number from 400 to 499: the fault is in the question', 'A 404 is a client error.'),
    W('server error', 'رقم من 500: الخطأ عند الخادم', 'a number from 500 up: the fault is at the server', 'We try again after a server error.'),
    W('refused', 'لا أحد ينتظر عند هذا الباب', 'nobody is waiting at this door', 'The connection was refused: the server is closed.'),
    W('Retry-After', 'كم ننتظر قبل السؤال التالي', 'how long to wait before the next question', 'Retry-After says thirty seconds.'),
    W('unclear', 'لا نعرف هل وصل السؤال', 'we do not know if the question arrived', 'A broken line is an unclear failure.')
  ],
  read: [
    R('MDN: HTTP response status codes', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status', 'مرجع للأرقام. افتحه حين يقابلك رقم جديد، ولا تحفظه.', 'A reference for the numbers. Open it when you meet a new one, and do not learn it by heart.'),
    R('MDN: Retry-After', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After', 'صفحة قصيرة فيها الشكلان: الثواني والموعد.', 'A short page with both shapes: the seconds and the time.')
  ],
  challenge: B('اكتب `health.mjs`: يسأل سبعة عناوين من متجر التدريب (`/products` و`/products/tea` و`/sales` و`/down` و`/repair` و`/cut` وباب مغلق)، ويطبع لكل منها سطراً بالعربية أو الإنجليزية يفهمه غير المبرمج: ماذا حدث، ومن يتصرف، وهل تنفع الإعادة. لا سطر فيه «خطأ غير معروف».',
        'Write `health.mjs`: it asks seven addresses of the practice shop (`/products`, `/products/tea`, `/sales`, `/down`, `/repair`, `/cut` and a closed door), and prints one line for each that somebody who is no programmer understands: what happened, whose turn it is, and whether trying again helps. No line says “unknown error”.'),
  quiz: [
    T(B('أي رقم من العائلة 4 يعني «أسئلة كثيرة، انتظر ثم أعد»؟', 'Which number of the 4 family means “too many questions, wait and try again”?'), ['429'], B('السؤال سليم والسرعة هي الخطأ، فتنفع الإعادة بعد انتظار.', 'The question is fine and the speed is the fault, so trying again after a wait helps.'), {}),
    T(B('ماذا يُطبع؟\n\n```js\nconst error = Object.assign(new Error("503 for /busy"), { status: 503 });\nconsole.log(error.status >= 500 ? "later" : "never");\n```', 'What is printed?\n\n```js\nconst error = Object.assign(new Error("503 for /busy"), { status: 503 });\nconsole.log(error.status >= 500 ? "later" : "never");\n```'), ['later'], B('الحقيقة على الخطأ نفسه، فلا نبحث عن رقم داخل رسالة.', 'The fact is on the error itself, so nobody searches for a number inside a message.'), {}),
    T(B('في Node، أي كود يقول إن الجهاز موجود ولا أحد عند هذا الباب؟', 'In Node, which code says that the computer is there and nobody is at this door?'), ['ECONNREFUSED'], B('تجده في `error.cause.code`. والسؤال لم يصل، فالإعادة آمنة.', 'It is in `error.cause.code`. The question never arrived, so it is safe to ask again.'), {}),
    Q(B('ظهر `Unexpected token \'<\'` عند قراءة جواب. ما الذي وصل؟', 'You see `Unexpected token \'<\'` when you read an answer. What came?'), [
      B('صفحة ويب بدل البيانات', 'a web page in place of data'),
      B('بيانات فيها علامة «أصغر من»', 'data with a “less than” sign in them'),
      B('جواب فارغ بلا أي حرف', 'an empty answer without a letter'),
      B('بيانات مشفّرة تحتاج إلى مفتاح', 'encrypted data that need a key')
    ], B('‏HTML تبدأ بـ`<`. اطبع أول ثمانين حرفاً تعرف أي صفحة هي.', 'HTML begins with a `<`. Print the first eighty letters, and you know which page it is.')),
    Q(B('‏`POST /payments` وانقطع الخط. ماذا يفعل البرنامج؟', 'A `POST /payments`, and the line broke. What does the program do?'), [
      B('يعيد بالمفتاح نفسه، أو يسأل إنساناً', 'tries again with the same key, or asks a person'),
      B('يعيد في الحال، فالدفع لم يحدث', 'tries again at once, as no payment was made'),
      B('يعرض «تم الدفع» ويكمل', 'shows “paid” and goes on'),
      B('يعيد كل ثانية حتى ينجح', 'tries again each second until it works')
    ], B('ربما وصل السؤال وضاع الجواب. والإعادة بلا مفتاح قد تدفع مرتين.', 'The question may have arrived, and the answer got lost. Trying again without a key may pay twice.')),
    Q(B('الجواب `401`. ما الذي ينفع؟', 'The answer is `401`. What helps?'), [
      B('مفتاح دخول صحيح', 'a login key that is right'),
      B('الانتظار دقيقة', 'a wait of a minute'),
      B('عنوان آخر للسؤال', 'another address to ask'),
      B('إعادة السؤال مرتين', 'asking twice more')
    ], B('‏401 تعني «من أنت؟». والسؤال نفسه سيأخذ الجواب نفسه.', '401 means “who are you?”. The same question will get the same answer.')),
    Q(B('الخادم قال `retry-after: 3600` والزائر ينتظر أمام الصفحة. ماذا تفعل؟', 'The server says `retry-after: 3600`, and a visitor is waiting at the page. What do you do?'), [
      B('تقول له الآن إنها ستعود بعد ساعة', 'say now that it will be back in an hour'),
      B('تنتظر ساعة والصفحة مفتوحة', 'wait for an hour with the page open'),
      B('تعيد بعد ثانية، فالرقم مبالغ فيه', 'try again after a second, as the number is too high'),
      B('تعيد أربع مرات بلا انتظار', 'try four times without a wait')
    ], B('انتظار أطول مما يحتمله الموقف هو فشل. قله في الحال بكلام مفهوم.', 'A wait that is longer than people can bear is a failure. Say so at once, in clear words.')),
    Q(B('في `findProduct` كتبت `catch { return null; }`. ما الخطر؟', 'In `findProduct` you wrote `catch { return null; }`. What is the danger?'), [
      B('خادم معطّل يبدو كمنتج غير موجود', 'a server that is down looks like a product that does not exist'),
      B('المنتج الموجود يعود `null` أحياناً بلا سبب', 'a product that exists comes back as `null` now and then for no reason'),
      B('الذاكرة تمتلئ بالأخطاء التي لم تُعرض', 'the memory fills with errors that were never shown'),
      B('تبقى الدالة تنتظر إلى الأبد', 'the function goes on waiting for ever')
    ], B('التقط 404 وحدها، وارمِ الباقي ليراه من يستطيع أن يتصرف.', 'Catch the 404 alone, and throw the rest, so that those who can act will see it.')),
    O(B('رتّب القرار بعد جواب سيئ في دالة تعيد المحاولة.', 'Put in order how a function that tries again decides after a bad answer.'), [
      B('هل الخطأ مؤقت؟', 'is the error temporary?'),
      B('هل التكرار لا يضر؟', 'does asking twice do no harm?'),
      B('هل بقيت محاولات؟', 'are there tries left?'),
      B('كم طلب الخادم أن ننتظر؟', 'how long does the server want us to wait?'),
      B('ننتظر', 'we wait'),
      B('نسأل من جديد', 'we ask again')
    ], B('أي «لا» في الثلاثة الأولى تعني: ارمِ الخطأ الآن.', 'A “no” to any of the first three means: throw the error now.'))
  ]
};
