// JavaScript week 10, day 6 — review, the project (one style.css for last week's page, without a change in its HTML, with a checker that measures what the browser shows), and the test of the week.
// The project was checked 2027-01-02 in Edge: the solution gets 20 of 20 in the light and in the dark look and with dir="rtl", an empty file gets 7, and each of 24 single mistakes put in on purpose gets 19.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع: شكل المتجر', 'Review and project: the look of the shop'),
  goal: B('تعطي صفحة الأسبوع الماضي شكلها بملف واحد، دون أن تغيّر كلمة في HTML: ألوان في متغيرات، وكلام مريح، ونموذج بحجم الإصبع، وشكل داكن. ويقيس فاحص ما يعرضه المتصفح.',
        'You give last week\'s page its look with one file, without changing a word of its HTML: colours in variables, words that are easy to read, a form for a finger, and a dark look. A checker measures what the browser shows.'),
  review: [
    B('السطر الخطأ يتجاوزه المتصفح بلا كلمة. افتح `Styles` في أدوات المتصفح قبل أن تغيّر شيئاً.', 'A browser passes over a wrong line without a word. Open `Styles` in its tools before you change anything.'),
    B('الأصناف للشكل، وبقوة قليلة ومتساوية. و`!important` علامة على مشكلة في مكان آخر.', 'Classes are for the look, with a small and equal strength. And an `!important` is the sign of a problem elsewhere.'),
    B('‏`box-sizing: border-box` على كل شيء، ومسافات من سلّم واحد، والقريب لما يخصه.', '`box-sizing: border-box` on everything, spaces from one scale, and things stand near to what they belong to.'),
    B('كل لون متغير له اسم يقول عمله: `--brand` و`--text`. فيتغير الموقع من مكان واحد.', 'Each colour is a variable with a name that says its work: `--brand`, `--text`. The site then changes in one place.'),
    B('تباين 4.5 على الأقل، ولا معنى بلون وحده، وتركيز يُرى.', 'A contrast of 4.5 at least, no meaning by colour alone, and a focus that can be seen.'),
    B('الكلام 16 بكسل أو أكثر، بـ`rem`، وسطر من 45 إلى 75 حرفاً، وجهات `inline-start` لا `left`.', 'Words of 16 pixels or more, in `rem`, lines of 45 to 75 letters, and sides like `inline-start`, not `left`.')
  ],
  project: B('**المشروع: الشكل.** صفحة المتجر من الأسبوع الماضي تعمل، لكنها بلا شكل. اكتب لها ملفاً واحداً، `style.css`، **ولا تغيّر كلمة في الـHTML**. هكذا تعرف أن الشكل منفصل حقاً عن الكلام. ويبقى كل شيء في عمود واحد: الأعمدة في الأسبوع القادم.\n\n**عندك في الأسفل:** `look.txt` (رسائل هدى)، و`check-css.js`، وصفحة الأسبوع الماضي كاملة مع صورتيها. صفحتك أنت أفضل إن كانت قد نجحت في فحصها.\n\n**جهّز المجلد:**\n\n```text\nmokha/\n  index.html\n  style.css         <- you write this one\n  check-css.js\n  img/cup.svg\n  img/shop.svg\n```\n\nوفي `index.html` سطران فقط: الأول في `<head>`، والثاني قبل `</body>`:\n\n```html\n<link rel="stylesheet" href="style.css">\n<script src="check-css.js"></script>\n```\n\nافتح الصفحة في Chrome أو Edge بنافذة أعرض من 1000 بكسل. يظهر في آخرها عدد ما نجح من 20. الفاحص **لا يقرأ ملفك**: يقيس ما يعرضه المتصفح فعلاً، بعرض الحاسوب وبعرض 360 وبالاتجاهين.\n\n**المطلوب:**\n\n1. لون المتجر في متغير واحد، يتبعه الزر والعناوين والروابط.\n2. كلام مريح: حجم، وارتفاع سطر، وطول سطر، وأحجام بينها فرق واضح.\n3. صفحة في الوسط على الحاسوب، ولا يخرج منها شيء على الهاتف.\n4. قائمة في سطر بلا نقاط، ورابط تخطٍّ لا يُرى إلا عند التركيز.\n5. جدول سهل القراءة، وحقول وزر بحجم الإصبع، والخيار المحدد واضح.\n6. شكل داكن لمن اختاره في جهازه، وجهات تدور مع العربية.\n\n**انتبه للرسائل:** سامي يريد شيئاً، وعمر يريد شيئاً. قرر أنت، واكتب لهدى سطراً لكل منهما. وأجب عن سؤال اللون الأخضر **بالتجربة**.\n\n**طريقة العمل:** اكتب المتغيرات أولاً، ثم القواعد على العناصر نفسها (`body` و`h1` و`a`)، ثم الأجزاء من أعلى إلى أسفل. احفظ في git بعد كل جزء. لا تنظر إلى الحل قبل 15 من 20.',
        '**The project: the look.** Last week\'s page of the shop works, but it has no look. Write one file for it, `style.css`, **and do not change a word of the HTML**. That is how you know that the look is really apart from the words. And everything stays in one column: columns come next week.\n\n**You have, below:** `look.txt` (Huda\'s messages), `check-css.js`, and last week\'s whole page with its two pictures. Your own page is the better one, if it passed its checker.\n\n**Make the folder:**\n\n```text\nmokha/\n  index.html\n  style.css         <- you write this one\n  check-css.js\n  img/cup.svg\n  img/shop.svg\n```\n\nAnd two lines only in `index.html`: the first in the `<head>`, the second before `</body>`:\n\n```html\n<link rel="stylesheet" href="style.css">\n<script src="check-css.js"></script>\n```\n\nOpen the page in Chrome or Edge, in a window wider than 1000 pixels. At its end you see how many of the 20 passed. The checker **does not read your file**: it measures what the browser really shows, at the width of a computer, at 360, and in both directions.\n\n**What is asked:**\n\n1. The shop\'s colour in one variable, followed by the button, the headings and the links.\n2. Words that are easy to read: their size, the height and the length of a line, and sizes with clear steps.\n3. A page in the middle on a computer, with nothing running out on a phone.\n4. A menu in one row without dots, and a skip link that shows only with the focus.\n5. A table that is easy to read, fields and a button for a finger, and a chosen answer that stands out.\n6. A dark look for those who chose it on their device, and sides that turn with Arabic.\n\n**Mind the messages:** Sami wants something, and Omar wants something. Decide yourself, and write one line to Huda about each. And answer the question about the green **by trying it**.\n\n**How to work:** write the variables first, then the rules on the elements themselves (`body`, `h1`, `a`), and then the parts from top to bottom. Save to git after each part. Do not look at the solution before 15 of 20.'),
  data: `// ----- look.txt -----
Messages from Huda about the look, in the order in which they came

Sun 08:50  The page works, but it looks like a letter from 1995. Give it a look, please. The words stay as they are.
Sun 08:55  Our brown is #704214. It is on the cups and on the bags. The soft colour is #f3e9dc.
Sun 09:10  Most people open it on a phone, in the sun, with one hand.
Sun 09:30  Sami wants the notes in a fine light gray, small, "like the big brands". What do you think?
Sun 10:15  The button must be seen at once. There is only one thing to press on this page.
Sun 11:00  In winter we may take a green instead of the brown, for one month. How much work is that?
Sun 11:40  Noor reads at night and says that white pages hurt.
Sun 12:05  The Arabic page comes next month. It will use the same file.
Sun 12:30  Omar has a beautiful font for the titles. He sends it by WhatsApp. He does not know whose it is.

// ----- check-css.js -----
// The checker of week 10. Put this line just before </body>, and take it out when you have finished:
//   <script src="check-css.js"></script>
// It measures what the browser really shows. It does not read your file.
addEventListener("load", async () => {
  const $ = sel => document.querySelector(sel), $$ = sel => [...document.querySelectorAll(sel)];
  const root = document.documentElement, css = (el, name) => getComputedStyle(el).getPropertyValue(name), px = (el, name) => parseFloat(css(el, name)) || 0, box = el => el.getBoundingClientRect();
  const results = [], first = pairs => (pairs.find(([wrong]) => wrong) ?? [])[1];
  const check = (name, test) => { let why; try { why = test(); } catch (error) { why = error.message; } results.push({ name, why: why || "" }); };

  // any way to write a colour becomes [red, green, blue, how clear]
  const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const rgba = color => { pen.clearRect(0, 0, 1, 1); pen.fillStyle = color; pen.fillRect(0, 0, 1, 1); const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data; return [r, g, b, a / 255]; };
  const behind = el => { for (let e = el; e; e = e.parentElement) { const c = rgba(css(e, "background-color")); if (c[3] > 0.95) return c; } return [255, 255, 255, 1]; };
  const light = ([r, g, b]) => { const f = c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const contrast = (a, b) => { const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
  const shown = $$("body *").filter(el => !el.closest("script") && box(el).width > 0), name = el => el.tagName.toLowerCase() + (el.id ? "#" + el.id : "");
  const main = $("main"), h1 = $("h1"), h2 = $("main h2"), p = $$("main p").find(x => x.textContent.trim().length > 30), button = $("form button"), nav = $$("nav li");
  const probe = (parent, width) => { const d = document.createElement("div"); d.style.cssText = \`width:\${width};height:0;max-width:none;margin:0\`; parent.append(d); const w = box(d).width; d.remove(); return w; };

  check("style.css arrives, and the HTML stays clean", () => first([[!$("link[rel=stylesheet]")?.sheet, "no stylesheet came: look at the address in the link"], [$("style, [style]"), "no style element and no style attribute"]]));
  check("border-box everywhere", () => { const bad = shown.find(el => css(el, "box-sizing") !== "border-box"); return bad && name(bad) + " still measures in the old way"; });
  check("one place for the brand's colour", () => { const look = () => [button, h1, h2, ...$$("main a, nav a, th")].map(el => css(el, "color") + css(el, "background-color") + css(el, "border-bottom-color")); if (!css(root, "--brand").trim()) return "there is no --brand on :root"; const before = look(); root.style.setProperty("--brand", "rgb(1, 2, 3)"); const after = look(); root.style.removeProperty("--brand"); return first([[before[0] === after[0], "the button does not follow --brand"], [before.filter((x, i) => x !== after[i]).length < 3, "fewer than three things follow --brand"]]); });
  check("all words can be read (contrast 4.5)", () => { const bad = shown.filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim())).map(el => [el, contrast(rgba(css(el, "color")), behind(el))]).filter(([, c]) => c < 4.5); return bad.length && bad.slice(0, 3).map(([el, c]) => \`\${name(el)} has \${c.toFixed(1)}\`).join(", "); });
  check("the page has a colour of its own", () => { const c = rgba(css(document.body, "background-color")), r = rgba(css(root, "background-color")); return c[3] === 0 && r[3] === 0 && "body has no background"; });
  check("a font for the screen, and fields that take it", () => { const f = css(document.body, "font-family"); return first([[!/sans-serif|system-ui|monospace/.test(f.split(",").pop()), "the list of fonts has to end with a general family"], [$$("input:not([type=radio]), select, textarea, button").some(el => css(el, "font-family") !== f), "a field or the button has another font"], [$$("input:not([type=radio]), select, textarea").some(el => px(el, "font-size") < 16), "letters in a field are below 16 pixels"]]); });
  check("sizes with clear steps", () => { const [a, b, c] = [h1, h2, p].map(el => px(el, "font-size")); return first([[c < 16, \`the words are \${c} pixels: 16 at least\`], [b < c * 1.2 || a < b * 1.15, \`h1 \${a}, h2 \${b}, words \${c}: the steps are not clear\`], [root.style.fontSize || px(root, "font-size") !== 16 && px(root, "font-size") < 16, "leave the letters of html as they are"]]); });
  check("lines that rest the eye", () => { const line = el => px(el, "line-height") / px(el, "font-size"); return first([[!(line(p) >= 1.5), "a line of words is at least 1.5 high"], [!(line(h1) <= 1.42 && line(h1) >= 1), \`a line of the h1 is \${line(h1).toFixed(2)} high: 1.1 to 1.4\`], [box(p).width > probe(p, "76ch"), "a line is longer than 75 letters"]]); });
  check("the page stands in the middle, and is not too wide", () => { if (innerWidth < 1000) return "make the window wider than 1000 pixels, and load again"; const b = box(main), w = root.clientWidth; return first([[b.width > 1200, \`main is \${Math.round(b.width)} wide\`], [Math.abs(b.left - (w - b.right)) > 2, "the two sides are not equal"]]); });
  check("nothing runs out on a phone", () => { root.style.width = "360px"; const phone = box(root), wide = shown.filter(el => !el.closest("table") || el.tagName === "TABLE").filter(el => box(el).bottom > 0 && (box(el).right > phone.right + 1 || box(el).left < phone.left - 1)), img = $("img"), shape = box(img).width / box(img).height, edge = Math.min(...$$("main p, main h2").flatMap(el => [box(el).left - phone.left, phone.right - box(el).right])); root.style.width = ""; return first([[wide.length, "too wide at 360: " + [...new Set(wide.map(name))].slice(0, 4).join(", ")], [Math.abs(shape - img.naturalWidth / img.naturalHeight) > 0.05, "a picture loses its shape when it gets smaller"], [edge < 12, "the words touch the edge of the phone: 12 pixels at least"]]); });
  check("nearer to what belongs to it", () => { const bad = $$("main section").slice(1).find(s => { const h = s.querySelector("h2"), before = s.previousElementSibling, inner = [...before.children].pop() ?? before; return box(h).top - box(inner).bottom < 1.5 * (box(h.nextElementSibling).top - box(h).bottom); }); return bad && \`the h2 of #\${bad.id} is not clearly nearer to its own words than to the part above\`; });
  check("a few spaces, and not a new one each time", () => { const used = new Set(); for (const el of shown) for (const side of ["margin-top", "margin-bottom", "padding-top", "padding-bottom", "padding-left"]) { const v = Math.round(px(el, side)); if (v > 2) used.add(v); } return used.size > 9 && \`\${used.size} different spaces: \${[...used].sort((a, b) => a - b).join(", ")}\`; });
  check("the menu is a row without dots", () => first([[css(nav[0].parentElement, "list-style-type") !== "none", "the dots are still there"], [innerWidth > 700 && Math.abs(box(nav[0]).top - box(nav[1]).top) > 2, "the points of the menu stand below each other"], [px(nav[0].parentElement, "padding-inline-start") > 16, "the list still has its space at the start"]]));
  check("the skip link waits for the keyboard", () => { const a = $('a[href^="#"]'), seen = () => { const b = box(a); return b.bottom > 0 && b.right > 0 && b.width > 2 && b.height > 2 && css(a, "opacity") !== "0"; }; const before = seen(), gone = css(a, "display") === "none" || css(a, "visibility") === "hidden"; a.focus({ focusVisible: true }); const after = !a.matches(":focus") || seen(); a.blur(); return first([[gone, "display: none takes it away from the keyboard too"], [before, "it can be seen all the time"], [!after, "it does not show when it has the focus"]]); });
  check("the focus can be seen", () => { const bad = [button, $("form input"), $("nav a")].find(el => { const rest = css(el, "outline-style") + css(el, "box-shadow") + css(el, "border-color"); el.focus({ focusVisible: true }); if (!el.matches(":focus-visible")) return false; const now = css(el, "outline-style") + css(el, "box-shadow") + css(el, "border-color"); el.blur(); return now === rest; }); return bad && name(bad) + " looks the same with and without the focus"; });
  check("a button that is easy to press", () => first([[box(button).height < 44, \`it is \${Math.round(box(button).height)} high: 44 at least\`], [px(button, "padding-left") < 16, "16 pixels at the sides at least"], [css(button, "cursor") !== "pointer", "the hand does not show over it"]]));
  check("the chosen answer stands out", () => { const on = $("fieldset label:has(:checked)"), off = $("fieldset label:not(:has(:checked))"); return ["background-color", "border-top-color", "box-shadow", "outline-style"].every(n => css(on, n) === css(off, n)) && "the chosen label looks like the others"; });
  check("a table that is easy to read", () => { const td = $("tbody td"), rows = $$("tbody tr"); return first([[px(td, "padding-left") < 8 || px(td, "padding-top") < 6, "the cells need room: 8 at the sides, 6 above"], [!["right", css(td, "direction") === "rtl" ? "start" : "end"].includes(css(td, "text-align")), "the ones of the numbers stand below each other only on the right"], [!css(td, "font-variant-numeric").includes("tabular-nums"), "all digits equally wide: tabular-nums"], [css(rows[0], "background-color") === css(rows[1], "background-color") && !px(td, "border-bottom-width") && !px(rows[0], "border-bottom-width"), "stripes, or a line between the rows"]]); });
  check("the page turns with the language", () => { const pairs = [["padding-left", "padding-right"], ["border-left-width", "border-right-width"], ["margin-left", "margin-right"]], sides = el => pairs.map(([l, r]) => [px(el, l), px(el, r)]), els = shown.filter(el => !["OPTION", "SELECT"].includes(el.tagName)), before = els.map(sides), dir = root.dir; root.dir = dir === "rtl" ? "ltr" : "rtl"; const bad = els.find((el, i) => sides(el).some(([l, r], k) => Math.abs(l - before[i][k][1]) > 2 || Math.abs(r - before[i][k][0]) > 2)); root.dir = dir; return bad && \`\${name(bad)} keeps a side: use inline-start and inline-end\`; });
  check("ready for the dark look", () => !css(root, "color-scheme").includes("dark") && "color-scheme: light dark on :root, and a block for prefers-color-scheme: dark");

  const good = results.filter(r => !r.why).length, panel = document.createElement("section");
  panel.id = "check-panel"; panel.dir = "ltr"; panel.lang = "en"; panel.style.cssText = "all:initial;display:block;font:16px/1.6 system-ui;padding:16px;background:#fff;color:#111;border-top:4px solid #111";
  panel.innerHTML = \`<b>Checker: \${good} of \${results.length}</b>\`;
  for (const r of results) { const line = document.createElement("div"); line.textContent = r.why ? \`✗ \${r.name}: \${r.why}\` : \`✓ \${r.name}\`; panel.append(line); }
  document.body.append(panel);
  console.log(\`Checker: \${good} of \${results.length}\`); results.filter(r => r.why).forEach(r => console.log(\`✗ \${r.name}: \${r.why}\`));
});

// ----- index.html -----
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Fresh coffee in Riyadh: prices and orders – Mokha Coffee</title>
  <meta name="description" content="House blend, Yirgacheffe and decaf, roasted in Riyadh. See the prices, order before 4 and get it the same day.">
  <meta property="og:title" content="Mokha Coffee: fresh coffee, the same day">
  <meta property="og:description" content="Three coffees from 25 SAR. Delivery in Riyadh is free from 200 SAR on.">
  <meta property="og:image" content="https://mokha.example/img/share.jpg">
  <meta property="og:url" content="https://mokha.example/">
</head>
<body>
<a href="#main">Skip to the content</a>

<header>
  <p><strong>Mokha Coffee</strong></p>
  <nav aria-label="Main">
    <ul>
      <li><a href="#prices">Coffee and prices</a></li>
      <li><a href="#order">Order</a></li>
      <li><a href="#questions">Questions</a></li>
      <li><a href="#branches">Our branches</a></li>
    </ul>
  </nav>
</header>

<main id="main">
  <h1>Fresh coffee, at your door the same day</h1>
  <p>Order before 4 in the afternoon, and it comes today. Anywhere in Riyadh.</p>
  <p><img src="img/cup.svg" alt="A full cup of coffee with steam above it" width="480" height="240"></p>

  <section id="prices">
    <h2>Coffee and prices</h2>
    <table>
      <caption>Prices in SAR, with VAT</caption>
      <thead>
        <tr><th scope="col">Coffee</th><th scope="col">250 g</th><th scope="col">1 kg</th></tr>
      </thead>
      <tbody>
        <tr><th scope="row">House blend</th><td>25</td><td>92</td></tr>
        <tr><th scope="row">Yirgacheffe</th><td>30</td><td>110</td></tr>
        <tr><th scope="row">Decaf</th><td>28</td><td>100</td></tr>
      </tbody>
    </table>
    <dl>
      <dt>House blend</dt><dd>Chocolate and nuts. Roasted on Sunday.</dd>
      <dt>Yirgacheffe</dt><dd>Flowers and lemon.</dd>
    </dl>
  </section>

  <section id="order">
    <h2>Order</h2>
    <form action="/orders" method="post">
      <p><label for="name">Name</label><br>
        <input id="name" name="name" autocomplete="name" required></p>
      <p><label for="phone">Phone</label><br>
        <input id="phone" name="phone" type="tel" autocomplete="tel" required
               pattern="05[0-9]{8}" title="10 digits, and it begins with 05" aria-describedby="phone-help"><br>
        <small id="phone-help">The courier calls this number. 10 digits.</small></p>
      <p><label for="coffee">Coffee</label><br>
        <select id="coffee" name="coffee" required>
          <option value="house-blend">House blend</option>
          <option value="yirgacheffe">Yirgacheffe</option>
          <option value="decaf">Decaf</option>
        </select></p>
      <p><label for="bags">Bags of 250 g</label><br>
        <input id="bags" name="bags" type="number" min="1" max="20" value="1" required></p>
      <fieldset>
        <legend>How is it ground?</legend>
        <label><input type="radio" name="grind" value="whole" checked> Whole beans</label>
        <label><input type="radio" name="grind" value="filter"> For a filter</label>
        <label><input type="radio" name="grind" value="espresso"> For an espresso</label>
      </fieldset>
      <p><label for="notes">Notes (optional)</label><br>
        <textarea id="notes" name="notes" rows="3" maxlength="300"></textarea></p>
      <button>Place the order</button>
    </form>
  </section>

  <section id="questions">
    <h2>Questions</h2>
    <details><summary>What does delivery cost?</summary>
      <p>25 SAR in Riyadh, and nothing from 200 SAR on.</p></details>
    <details><summary>When does it come?</summary>
      <p>The same day, if you order before 4. If not, the next day.</p></details>
    <details><summary>Can I give it back?</summary>
      <p>Yes, within 7 days, if the bag is closed.</p></details>
  </section>

  <section id="branches">
    <h2>Our branches</h2>
    <figure>
      <img src="img/shop.svg" alt="A small shop with a green roof and a wooden door" width="480" height="240" loading="lazy">
      <figcaption>Olaya, Malqa and Airport. Every day from 7 to 23.</figcaption>
    </figure>
  </section>
</main>

<footer>
  <p><a href="tel:+966500000000">Call us: 050 000 0000</a> | <a href="mailto:hello@mokha.example">hello@mokha.example</a></p>
  <p><small>Mokha Coffee, Riyadh</small></p>
</footer>
</body>
</html>

// ----- cup.svg -----
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240">
  <rect width="480" height="240" fill="#f3e9dc"/>
  <path d="M150 80h150v60a60 60 0 0 1-60 60h-30a60 60 0 0 1-60-60z" fill="#704214"/>
  <path d="M300 95h20a28 28 0 0 1 0 56h-22" fill="none" stroke="#704214" stroke-width="12"/>
  <path d="M190 60q-12-14 0-28M225 60q-12-14 0-28M260 60q-12-14 0-28" fill="none" stroke="#a58a6f" stroke-width="6"/>
</svg>

// ----- shop.svg -----
<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240">
  <rect width="480" height="240" fill="#dfe8e3"/>
  <rect x="90" y="90" width="300" height="130" fill="#fff"/>
  <path d="M80 90h320l-24-44H104z" fill="#234f3b"/>
  <rect x="120" y="120" width="130" height="70" fill="#b9d3c6"/>
  <rect x="290" y="120" width="60" height="100" fill="#704214"/>
</svg>`,
  doneIf: [
    B('الفاحص يقول 20 من 20 بالشكل الفاتح، ثم بالداكن.', 'The checker says 20 of 20 in the light look, and then in the dark one.'),
    B('‏`index.html` لم يتغير فيه إلا سطران. رأيت ذلك بـ`git diff`.', 'Only two lines of `index.html` changed. You saw that with `git diff`.'),
    B('غيّرت `--brand` إلى `#234f3b` فتغيّر كل شيء، ثم أعدته. وكتبت لهدى كم سطراً يحتاج الأخضر.', 'You changed `--brand` to `#234f3b` and everything followed, and you put it back. And you wrote to Huda how many lines the green takes.'),
    B('فتحت الصفحة بعرض هاتف وبتكبير 200%، ولا تتحرك إلى الجانب.', 'You opened the page at the width of a phone and at 200%, and it does not move sideways.'),
    B('مررت بـTab على الصفحة كلها، وترى دائماً أين أنت.', 'You went through the whole page with Tab, and always see where you are.'),
    B('كتبت لهدى سطراً عن الرمادي وسطراً عن الخط.', 'You wrote Huda a line about the gray and a line about the font.'),
    B('حذفت سطر `check-css.js`، وحفظت العمل في git.', 'You took out the line of `check-css.js`, and saved the work in git.')
  ],
  solution: B('**الرمادي الفاتح:** لا. الناس يقرؤون على الهاتف في الشمس، والملاحظات فيها «السائق يتصل بهذا الرقم». رمادي بتباين 2.3 لا يقرؤه أحد هناك. في الحل لون هادئ اسمه `--soft`، وتباينه فوق 4.5 على الخلفيتين. جملة لهدى: «أبقيناه أهدأ من الكلام، لكنه يُقرأ في الشمس».\n\n**خط عمر:** لا، حتى نعرف صاحبه. الخط برنامج له رخصة، والصفحة التي تستخدمه تنشر ملفه للعالم. وخط النظام سريع وفيه العربية.\n\n**كم يحتاج الأخضر؟** سطران في الشكل الفاتح: `--brand` و`--brand-dark`. ومثلهما في الداكن. هذه فائدة الأسماء: لو كتبت `#704214` في خمسة أماكن لنسيت واحداً.\n\n**العمود بعرض `48rem`:** الكلام داخله يقف عند `65ch`. والمساحة الفارغة على اليمين في الحاسوب مقصودة: الأسبوع القادم تملؤها بالأعمدة.\n\n**لماذا `right` في خلايا الأرقام، ونحن نوصي بـ`end`؟** لأن الرقم يُكتب من اليسار إلى اليمين في العربية أيضاً. فلا تقف الآحاد تحت الآحاد إلا حين تنتهي الأرقام كلها من اليمين. هذا استثناء له سبب، ومعه تعليق في الملف.\n\n**رابط التخطي:** أُخرج من الشاشة بـ`top: -80px` ولم يُخفَ. `display: none` تأخذه من لوحة المفاتيح أيضاً. و`position` موضوع الأسبوع القادم، فلا تقلق إن نقلت هذين السطرين كما هما.\n\n**‏`body:lang(ar)`:** الحروف العربية تحتاج إلى سطر أعلى. ولم أكتب `:lang(ar)` وحدها، لأنها تصيب **كل** عنصر، ومنها `h1`، وهي أقوى من قاعدته.\n\n**وما لا يراه الفاحص:** هل الزر أول ما تقع عليه العين؟ هل الصفحة تشبه متجراً تشتري منه؟ اعرضها على إنسان خمس ثوان، ثم أغلقها واسأله: ماذا يبيعون؟ وأين تضغط؟',
        '**The light gray:** no. People read this on a phone in the sun, and one of the notes says “the courier calls this number”. Nobody reads a gray with a contrast of 2.3 there. The solution has a quiet colour called `--soft`, with more than 4.5 on both backgrounds. A line to Huda: “We kept it quieter than the words, but it can be read in the sun”.\n\n**Omar\'s font:** no, until we know whose it is. A font is a program with a licence, and a page that uses it publishes its file to the world. And the font of the system is fast and has Arabic.\n\n**How much work is the green?** Two lines in the light look: `--brand` and `--brand-dark`. And the same two in the dark one. That is what the names are for: with `#704214` written in five places you would forget one.\n\n**A column of `48rem`:** the words in it stop at `65ch`. The empty place on the right of a computer is meant: next week you fill it with columns.\n\n**Why `right` in the cells with numbers, when we advise `end`?** Because a number is written from left to right in Arabic too. So the ones stand below the ones only when all numbers finish on the right. It is an exception with a reason, and the file says so in a comment.\n\n**The skip link:** it was moved off the screen with `top: -80px`, and not hidden. `display: none` takes it away from the keyboard too. `position` is a subject of next week, so do not worry if you copied these two lines as they are.\n\n**`body:lang(ar)`:** Arabic letters need a higher line. I did not write `:lang(ar)` alone, as that reaches **each** element, the `h1` too, and is stronger than the rule of the `h1`.\n\n**And what the checker does not see:** is the button the first thing that the eye finds? Does it look like a shop you would buy from? Show it to somebody for five seconds, close it, and ask: what do they sell? Where do you press?'),
  solutionCode: `// ----- style.css -----
/* Mokha Coffee. Spaces: 4 8 12 16 24 32 48. Letters: 1rem, and the step 1.25. */
:root {
  color-scheme: light dark;
  --brand: hsl(30 70% 26%);
  --brand-dark: hsl(30 70% 18%);
  --on-brand: white;
  --text: hsl(30 25% 13%);
  --soft: hsl(30 12% 36%);
  --page: hsl(33 50% 97%);
  --panel: hsl(34 47% 91%);
  --line: hsl(30 25% 76%);
  --radius: 8px;
}
@media (prefers-color-scheme: dark) {
  :root {
    --brand: hsl(30 60% 65%);
    --brand-dark: hsl(30 60% 75%);
    --on-brand: hsl(30 25% 10%);
    --text: hsl(33 40% 90%);
    --soft: hsl(33 15% 72%);
    --page: hsl(28 23% 9%);
    --panel: hsl(28 20% 15%);
    --line: hsl(30 15% 32%);
  }
}

/* ---------- the base ---------- */
*, *::before, *::after { box-sizing: border-box; }
body {
  margin: 0;
  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;
  line-height: 1.6;
  color: var(--text);
  background: var(--page);
}
body:lang(ar) { line-height: 1.8; }
h1, h2 { margin: 0 0 12px; line-height: 1.25; color: var(--brand); text-wrap: balance; }
h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 2.75rem); }
h2 { font-size: 1.563rem; }
p, dl, figure, table, fieldset, details { margin: 0 0 16px; }
p { max-width: 65ch; }
small { color: var(--soft); font-size: 0.875rem; }
img { display: block; max-width: 100%; height: auto; border-radius: var(--radius); }
a { color: var(--brand); text-underline-offset: 3px; }
button, input, select, textarea { font: inherit; color: inherit; }
:focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }

/* ---------- the page ---------- */
header, main, footer { max-width: 48rem; margin-inline: auto; padding-inline: 16px; }
header { padding-block: 16px; }
main { padding-block: 24px; }
main section { padding-top: 48px; }
footer { padding-block: 24px; border-top: 1px solid var(--line); }

a[href="#main"] { position: absolute; top: -80px; padding: 8px 16px; background: var(--page); }
a[href="#main"]:focus { top: 8px; }

/* ---------- the menu ---------- */
header p { margin: 0; font-size: 1.25rem; }
nav ul { margin: 0; padding: 0; list-style: none; }
nav li { display: inline-block; }
nav a { display: inline-block; padding-block: 8px; margin-inline-end: 16px; }

/* ---------- the prices ---------- */
table { width: 100%; max-width: 28rem; border-collapse: collapse; }
caption { padding-bottom: 8px; text-align: start; color: var(--soft); }
th, td { padding: 8px 12px; border-bottom: 1px solid var(--line); }
th { text-align: start; }
thead th { background: var(--panel); }
/* digits run from left to right in Arabic too: right, and not end */
td, thead th + th { text-align: right; font-variant-numeric: tabular-nums; }
dt { font-weight: 700; }
dd { margin: 0 0 8px; }

/* ---------- the form ---------- */
form { padding: 16px; background: var(--panel); border-radius: var(--radius); }
form small { display: inline-block; }
input:not([type="radio"]), select, textarea {
  width: 100%;
  max-width: 24rem;
  min-height: 44px;
  padding: 8px 12px;
  border: 1px solid var(--soft);
  border-radius: var(--radius);
  background: var(--page);
}
input:user-invalid { border: 2px solid hsl(3 65% 45%); }
fieldset { padding: 12px 16px; border: 1px solid var(--line); border-radius: var(--radius); }
fieldset label { display: inline-block; margin-block: 4px; padding: 8px 12px; border: 1px solid transparent; border-radius: var(--radius); }
fieldset label:has(:checked) { background: var(--page); border-color: var(--brand); }
button {
  min-height: 48px;
  padding: 12px 24px;
  border: 0;
  border-radius: var(--radius);
  font-weight: 700;
  color: var(--on-brand);
  background: var(--brand);
  cursor: pointer;
}
button:hover, button:focus-visible { background: var(--brand-dark); }

/* ---------- the questions ---------- */
details { border-bottom: 1px solid var(--line); margin: 0; }
summary { padding-block: 12px; cursor: pointer; font-weight: 700; }
figcaption { padding-top: 8px; color: var(--soft); }`,
  pitfalls: [
    B('لا شيء يتغير: افتح `Network` وابحث عن `style.css`. ‏404 يعني أن الاسم أو المجلد غير صحيح. واسم `style.css.txt` شائع في ويندوز.', 'Nothing changes: open `Network` and look for `style.css`. A 404 means that the name or the folder is wrong. And `style.css.txt` is common on Windows.'),
    B('كل ما بعد سطر معين لا يعمل: قوس `}` ناقص قبله. ارجع إلى آخر قاعدة تعمل وانظر في نهايتها.', 'Nothing works after some line: a `}` is missing above it. Go back to the last rule that works and look at its end.'),
    B('الشكل الداكن فيه كلام لا يُقرأ: لون كُتب مباشرة في قاعدة، لا بمتغير. ابحث في الملف عن `#` و`hsl(` خارج `:root`.', 'In the dark look some words cannot be read: a colour was written into a rule and not as a variable. Search the file for `#` and `hsl(` outside `:root`.'),
    B('الفاحص يقول «مسافات كثيرة»: منها هوامش المتصفح نفسه على `dl` و`figure` و`fieldset`. اكتب لها هامشاً من سلّمك.', 'The checker says “different spaces”: some are the browser\'s own margins on `dl`, `figure` and `fieldset`. Give them one from your scale.'),
    B('لتجربة الداكن دون تغيير جهازك: في أدوات المتصفح افتح `Rendering`، واختر `prefers-color-scheme: dark`.', 'To try the dark look without changing your device: open `Rendering` in the browser\'s tools and choose `prefers-color-scheme: dark`.')
  ],
  test: [
    T(B('كم بكسلاً يأخذ هذا الصندوق من عرض الشاشة؟\n\n```css\n* { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; border: 2px solid; }\n```', 'How many pixels of the screen\'s width does this box take?\n\n```css\n* { box-sizing: border-box; }\n.card { width: 300px; padding: 20px; border: 2px solid; }\n```'), ['300', '300px'], B('مع `border-box` العرض يشمل الحشوة والإطار، فيبقى 256 للكلام.', 'With `border-box` the width includes padding and border, so 256 are left for the words.'), {}),
    T(B('صندوق عرضه `200px` بالقاعدة القديمة. كم بكسلاً بين الحافة الخارجية لإطاره الأيسر والأيمن؟\n\n```css\n.box { width: 200px; padding: 0 15px; border: 3px solid; margin: 0 40px; }\n```', 'A box is measured in the old way. How many pixels are between the outer edges of its left and right border?\n\n```css\n.box { width: 200px; padding: 0 15px; border: 3px solid; margin: 0 40px; }\n```'), ['236', '236px'], B('‏200 + 30 + 6. الهامش خارج الصندوق فلا يُحسب.', '200 + 30 + 6. The margin is outside the box and does not count.'), {}),
    T(B('اكتب قوة المحدِّد `.menu a:hover` بثلاثة أرقام بينها فاصلة.', 'Write the strength of the selector `.menu a:hover` as three numbers with commas.'), ['0,2,1', '0, 2, 1'], B('الحالة `:hover` تُحسب مثل الصنف، فهما اثنان، ومعهما نوع واحد.', 'The state `:hover` counts like a class, which makes two, and one kind.'), {}),
    T(B('ما لون الكلمة؟ اكتب اسمه.\n\n```html\n<style>\n  #box p { color: blue; }\n  .note { color: green; }\n</style>\n<div id="box"><p class="note">Hi</p></div>\n```', 'What colour is the word? Write its name.\n\n```html\n<style>\n  #box p { color: blue; }\n  .note { color: green; }\n</style>\n<div id="box"><p class="note">Hi</p></div>\n```'), ['blue'], B('فيه `#` واحد، ولا يغلبه أي عدد من الأصناف.', 'It has one `#`, and no number of classes wins over that.'), {}),
    T(B('ما لون الكلمة؟ اكتب اسمه.\n\n```html\n<style>\n  section { color: red !important; }\n  b { color: green; }\n</style>\n<section><b>Hi</b></section>\n```', 'What colour is the word? Write its name.\n\n```html\n<style>\n  section { color: red !important; }\n  b { color: green; }\n</style>\n<section><b>Hi</b></section>\n```'), ['green'], B('الأحمر على الأب وصل بالوراثة، وأي قاعدة على العنصر نفسه تغلب الموروث.', 'The red is on the parent and is only inherited, and any rule on the element itself wins over that.'), {}),
    T(B('كم بكسلاً ارتفاع السطر في `.note`؟\n\n```css\nbody { font-size: 20px; line-height: 1.5; }\n.note { font-size: 12px; }\n```', 'How many pixels high is a line in `.note`?\n\n```css\nbody { font-size: 20px; line-height: 1.5; }\n.note { font-size: 12px; }\n```'), ['18', '18px'], B('الرقم بلا وحدة يُورَث كما هو، فيُضرب في 12 لا في 20.', 'A number without a unit is inherited as it is, and is multiplied by 12, not by 20.'), {}),
    T(B('خط الصفحة 16. كم بكسلاً الحشوة؟\n\n```css\n.chip { font-size: 20px; padding: 0.5em; }\n```', 'The letters of the page are 16. How many pixels is the padding?\n\n```css\n.chip { font-size: 20px; padding: 0.5em; }\n```'), ['10', '10px'], B('‏`em` في الحشوة نسبة إلى خط العنصر نفسه: 20 × 0.5.', 'In a padding an `em` goes by the letters of the element itself: 20 × 0.5.'), {}),
    T(B('اكتب محدِّداً يختار كل رابط يبدأ عنوانه بـ`https`.', 'Write a selector for each link with an address that begins with `https`.'), ['a[href^="https"]', 'a[href^=\'https\']', 'a[href^=https]', '[href^="https"]', '[href^=\'https\']', '[href^=https]'], B('العلامة `^=` تعني «يبدأ بـ»، و`$=` «ينتهي بـ».', 'The sign `^=` means “begins with”, and `$=` means “ends with”.'), {}),
    T(B('أي خاصية تجعل كل الأرقام بعرض واحد مع `tabular-nums`؟', 'Which property makes all digits equally wide, with `tabular-nums`?'), ['font-variant-numeric'], B('فتقف الآحاد تحت الآحاد في عمود الأسعار، ولا يرقص العدّاد.', 'So the ones stand below the ones in a column of prices, and a counter does not dance.'), {}),
    T(B('اكتب اسم الخاصية التي تضع مسافة خارج الصندوق من جهة بداية السطر، في العربية والإنجليزية.', 'Write the property that puts space outside a box at the start of the line, in Arabic and in English.'), ['margin-inline-start'], B('اليمين في العربية واليسار في الإنجليزية، بسطر واحد.', 'On the right in Arabic and on the left in English, with one line.'), {}),
    T(B('ما قيمة `--gap` داخل `.small`؟ اكتبها كما هي.\n\n```css\n:root { --gap: 16px; }\n.small { --gap: 8px; }\n```', 'What is the value of `--gap` in `.small`? Write it as it is.\n\n```css\n:root { --gap: 16px; }\n.small { --gap: 8px; }\n```'), ['8px'], B('أقرب قيمة من الأعلى تفوز، وهنا القيمة على العنصر نفسه.', 'The nearest one going up wins, and here it is on the element itself.'), {}),
    T(B('كم بكسلاً بين الصندوقين؟\n\n```css\n.first { margin-bottom: 24px; }\n.second { margin-top: 24px; }\n```', 'How many pixels are between the two boxes?\n\n```css\n.first { margin-bottom: 24px; }\n.second { margin-top: 24px; }\n```'), ['24', '24px'], B('هامشان عموديان متجاوران يصيران واحداً، بالأكبر منهما.', 'Two vertical margins that meet become one, and the larger one counts.'), {}),
    Q(B('زميلك كتب `.card { background-color: #fff3; }` فظهر الأبيض شفافاً. لماذا؟', 'A colleague wrote `.card { background-color: #fff3; }`, and the white came out clear. Why?'), [
      B('الرقم الرابع هو مقدار الوضوح', 'the fourth digit says how solid it is'),
      B('الرمز خطأ، فيختار المتصفح شيئاً قريباً منه', 'the code is wrong, and the browser takes something near'),
      B('الأبيض لا يظهر على خلفية بيضاء', 'white does not show on a white page'),
      B('‏`background-color` لا تقبل `#`', '`background-color` takes no `#`')
    ], B('‏`#fff3` هي `#ffffff33`، أي أبيض بوضوح 20%.', '`#fff3` is `#ffffff33`, a white that is 20% solid.')),
    Q(B('غيّرت اسم صنف في CSS من `.btn` إلى `.button`. ما الخطوة التالية؟', 'You renamed a class in the CSS from `.btn` to `.button`. What comes next?'), [
      B('أبحث عن `btn` في كل الملفات', 'I search all files for `btn`'),
      B('لا شيء، فالمتصفح يربط بينهما', 'nothing, the browser connects the two'),
      B('أحذف الملف القديم من المتصفح', 'I delete the old file in the browser'),
      B('أضيف `!important` إلى القاعدة', 'I add an `!important` to the rule')
    ], B('الاسم في HTML، وفي CSS، وأحياناً في JavaScript. ومكان واحد منسي يبقى بلا شكل.', 'The name is in the HTML, in the CSS and sometimes in JavaScript. One forgotten place is left without a look.')),
    Q(B('عندك 30 زراً، وتريد أن يكون اثنان منها للحذف باللون الأحمر. ماذا تكتب؟', 'You have 30 buttons, and two of them delete and should be red. What do you write?'), [
      B('‏`.button` للكل، ومعه `.danger` لاثنين', '`.button` for all, and `.danger` on two'),
      B('‏`.button-red` بنسخة من كل القاعدة', '`.button-red`, with a copy of the whole rule'),
      B('‏`style="background: red"` على الاثنين', '`style="background: red"` on the two'),
      B('‏`button:nth-of-type(7)` ثم الثاني', '`button:nth-of-type(7)`, and then the other')
    ], B('الصنف الثاني يغيّر شيئاً واحداً، والباقي يأتي من الأول. والاسم يقول المعنى.', 'The second class changes one thing, and the rest comes from the first. And its name says what it means.')),
    Q(B('في `<div>` عنصر `<h3>` ثم `<p>` ثم `<p>`. كتبت `p:first-child` فلم يُختر شيء. لماذا؟', 'A `<div>` has an `<h3>`, then a `<p>` and a `<p>`. You wrote `p:first-child`, and nothing was chosen. Why?'), [
      B('أول ابن هو `<h3>`', 'the first child is the `<h3>`'),
      B('الفقرات ليست أبناء', 'paragraphs are no children'),
      B('تحتاج إلى صنف', 'it needs a class'),
      B('تعمل في القوائم وحدها', 'it is for lists alone')
    ], B('المعنى: فقرة **وهي** أول ابن. لأول فقرة اكتب `p:first-of-type`.', 'It means: a paragraph that **is** the first child. For the first paragraph write `p:first-of-type`.')),
    Q(B('تريد خطاً بين عناصر القائمة، وليس قبل الأول. أي محدِّد؟', 'You want a line between the points of a list, and none before the first. Which selector?'), [
      '`li + li`',
      '`li > li`',
      '`li, li`',
      '`li:hover`'
    ], B('‏`+` تعني «عنصر قبله مباشرة عنصر»، والأول ليس قبله أحد.', 'The `+` means “one that comes right after another”, and nothing is before the first.')),
    Q(B('الزر يتغير لونه مع `:hover`. ماذا يرى من يستخدم الهاتف؟', 'A button changes its colour with `:hover`. What does somebody on a phone see?'), [
      B('لا فأرة، فلا تعتمد عليه في المعنى', 'no mouse: do not put a meaning there'),
      B('يرى اللون ما دام الإصبع فوق الشاشة بلا لمس', 'the colour, while a finger is above the screen'),
      B('يرى اللون الثاني دائماً في كل الأزرار', 'always the second colour, on all buttons'),
      B('لا يعمل الزر أصلاً على الهاتف', 'the button does not work at all there')
    ], B('التغيير زينة لمن عنده فأرة. ولا تُخفِ خلفه معلومة يحتاجها الجميع.', 'The change is an extra for those with a mouse. Hide nothing behind it that everybody needs.')),
    Q(B('في `Styles` ترى السطر بعلامة تحذير صفراء ومشطوباً. ما معنى ذلك غالباً؟', 'In `Styles` a line has a yellow warning sign and is crossed out. What does it mostly mean?'), [
      B('الاسم أو القيمة مكتوبة خطأ', 'the name or the value is misspelt'),
      B('قاعدة أقوى غلبته في مكان آخر', 'a stronger rule elsewhere won'),
      B('الملف قديم ويحتاج إلى تحديث', 'the file is old, load it again'),
      B('الخاصية لا تُورَث من الأب', 'the property is not inherited')
    ], B('المشطوب **بلا** تحذير سطر صحيح غلبه غيره. ومع التحذير لم يفهمه المتصفح أصلاً.', 'Crossed out **without** a sign is a right line that lost. With the sign, the browser did not understand it at all.')),
    Q(B('مكتبة جاهزة فيها محدِّدات قوية، وتريد أن تغلبها أصنافك دائماً. ما الأفضل؟', 'A ready library has strong selectors, and you want your classes always to win. What is best?'), [
      B('أضع المكتبة في `@layer`', 'I put the library in a `@layer`'),
      B('أكتب `!important` في كل سطر', 'I write `!important` on each line'),
      B('أكرر الصنف: `.a.a.a.a`', 'I repeat the class: `.a.a.a.a`'),
      B('أحمّل ملفي قبل ملفها', 'I load my file before its file')
    ], B('ما هو خارج الطبقات يغلب كل ما في داخلها، مهما كانت قوته.', 'What stands outside the layers wins over all that is in them, however strong it is.')),
    Q(B('في `@media (prefers-color-scheme: dark)` غيّرت المتغيرات وحدها. لماذا يكفي هذا؟', 'In `@media (prefers-color-scheme: dark)` you changed only the variables. Why is that enough?'), [
      B('كل القواعد تقرأ ألوانها منها', 'all rules read their colours from them'),
      B('المتصفح يعكس كل الألوان وحده', 'the browser turns all colours around by itself'),
      B('المتغيرات أقوى من أي قاعدة', 'variables are stronger than any rule'),
      B('الشكل الداكن لا يحتاج إلا إلى لونين', 'a dark look needs just two colours')
    ], B('لهذا لا نكتب لوناً مباشراً في قاعدة: سيبقى فاتحاً في الليل.', 'That is why no colour is written straight into a rule: it would stay light at night.')),
    Q(B('أي اسم متغير يبقى صحيحاً حين يتحول المتجر إلى الأخضر؟', 'Which name of a variable stays true when the shop turns green?'), [
      '`--brand`',
      '`--brown`',
      '`--dark-brown-2`',
      '`--color704214`'
    ], B('الاسم يقول العمل لا القيمة. و`--brown: green` تضحك من يقرأ بعدك.', 'The name says the work and not the value. `--brown: green` makes the next reader laugh.')),
    Q(B('كتبت `:root { color-scheme: light dark; }`. ماذا تغيّر؟', 'You wrote `:root { color-scheme: light dark; }`. What does it change?'), [
      B('الحقول وشريط التمرير تتبع شكل الجهاز', 'fields and scroll bars follow the device'),
      B('كل ألوانك تنعكس وحدها في الليل', 'all of your own colours turn around at night'),
      B('يظهر زر للتبديل في أعلى الصفحة', 'a button to change it comes at the top'),
      B('تُمنع الصفحة من الشكل الداكن', 'the page is kept from going dark')
    ], B('يقول للمتصفح إن الصفحة جاهزة للشكلين. أما ألوانك فتكتبها أنت.', 'It tells the browser that the page is ready for both. Your own colours you write yourself.')),
    Q(B('عنوان أبيض فوق صورة، ومرة يُقرأ ومرة لا، حسب الصورة. ما الحل الثابت؟', 'A white title on a photo can be read on some and not on others. What is a repair that holds?'), [
      B('طبقة داكنة بين الصورة والكلام', 'a dark layer between photo and words'),
      B('أختار صوراً داكنة فقط من اليوم', 'only dark photos from today on'),
      B('أجعل العنوان أكبر وأعرض', 'make the title larger and bolder'),
      B('أجعل الصورة نصف شفافة بـ`opacity`', 'make everything half clear with `opacity`')
    ], B('الصورة تتغير، والطبقة `linear-gradient(rgb(0 0 0 / 60%), …)` تبقى.', 'The photo changes, and the layer `linear-gradient(rgb(0 0 0 / 60%), …)` stays.')),
    Q(B('‏`background-size: cover` أم `contain`؟ شعار يجب أن يظهر كاملاً.', '`background-size: cover` or `contain`? A logo has to show whole.'), [
      B('‏`contain`، ولو بقي فراغ حوله', '`contain`, even with space around it'),
      B('‏`cover`، فهي لا تقص شيئاً من الصورة', '`cover`, as it cuts nothing off a picture'),
      B('كلاهما سواء في الشعارات', 'the two are the same for logos'),
      B('لا هذه ولا تلك، بل `repeat`', 'neither of them, but `repeat`')
    ], B('‏`cover` تملأ الصندوق وتقص ما زاد، و`contain` تُظهر الصورة كلها.', '`cover` fills the box and cuts what is too much, `contain` shows the whole picture.')),
    Q(B('كلام الزر أبيض على برتقالي فاتح، والتباين 2.1. من يتضرر؟', 'The words of a button are white on a light orange, with a contrast of 2.1. Who suffers?'), [
      B('الجميع في الشمس، وكثيرون دائماً', 'all people in the sun, many at any time'),
      B('من لا يرى إطلاقاً، وهؤلاء وحدهم', 'those who see nothing at all, and only those'),
      B('من يستخدم الشكل الداكن فقط', 'only those with the dark look'),
      B('لا أحد، ما دام الخط عريضاً', 'nobody, as long as it is bold')
    ], B('مع العمر يقل ما تراه العين من فروق، والشاشة في الشمس تفقد أكثرها.', 'With age the eye sees less of a difference, and a screen in the sun loses most of it.')),
    Q(B('أزال زميلك إطار التركيز: `:focus { outline: none; }`، «لأنه قبيح». ماذا تكتب بدلاً منه؟', 'A colleague removed the focus ring, `:focus { outline: none; }`, “because it is ugly”. What do you write instead?'), [
      '`:focus-visible { outline: 3px solid var(--brand); }`',
      '`:focus { opacity: 0.99; }`',
      '`:focus { cursor: pointer; }`',
      '`:hover { outline: 3px solid var(--brand); }`'
    ], B('يظهر لمن يستخدم اللوحة، وبلون المتجر. ومن غيره يضيع من لا فأرة معه.', 'It shows for those with a keyboard, in the shop\'s colour. Without it somebody with no mouse is lost.')),
    Q(B('صورة عرضها 800 في بطاقة عرضها 300. أي قاعدة على `img`؟', 'A picture of 800 is in a card of 300. Which rule for the `img`?'), [
      '`max-width: 100%; height: auto;`',
      '`width: 300px; height: 300px;`',
      '`overflow: hidden;`',
      '`max-width: 800px;`'
    ], B('لا تزيد عن مكانها، ويبقى شكلها. والصورة الصغيرة لا تُمط.', 'It is never wider than its place, and keeps its shape. And a small one is not stretched.')),
    Q(B('‏`width: 100%` و`margin: 0 20px` على صندوق. ماذا يحدث؟', 'A box has `width: 100%` and `margin: 0 20px`. What happens?'), [
      B('يخرج 40 بكسلاً من أبيه', 'it is 40 pixels too wide for its parent'),
      B('يصغر ليتسع له المكان', 'it gets smaller to fit its place'),
      B('تختفي الهوامش وحدها', 'the margins go away by themselves'),
      B('يقع الهامشان في بعضهما', 'the two margins fall into one')
    ], B('الهامش خارج العرض حتى مع `border-box`. والكتلة بلا `width` تملأ الباقي وحدها.', 'A margin is outside the width, even with `border-box`. A block without a `width` fills what is left by itself.')),
    Q(B('تريد أن يقف الصندوق في وسط الصفحة، وعرضه لا يزيد على 700. ماذا تكتب؟', 'You want a box in the middle of the page, never wider than 700. What do you write?'), [
      '`max-width: 700px; margin-inline: auto;`',
      '`width: 700px; text-align: center;`',
      '`max-width: 700px; padding: auto;`',
      '`margin-inline: 700px;`'
    ], B('‏`auto` تقسم الفراغ الباقي على الجهتين. و`max-width` تترك الهاتف بعرضه.', '`auto` shares what is left between the two sides. And `max-width` leaves a phone its own width.')),
    Q(B('أي الثلاثة يخفي الشيء عن العين **وعن** قارئ الشاشة ولا يترك مكانه؟', 'Which one hides a thing from the eye **and** from a screen reader, and keeps no place for it?'), [
      '`display: none`',
      '`opacity: 0`',
      '`visibility: hidden`',
      '`color: transparent`'
    ], B('‏`visibility: hidden` تترك مكانه فارغاً، و`opacity: 0` تتركه يعمل ولا يُرى.', '`visibility: hidden` leaves an empty place, and with `opacity: 0` it still works but is not seen.')),
    Q(B('كبّر الزائر خط المتصفح إلى 24. أي كلام في موقعك لن يكبر؟', 'A visitor set the letters of the browser to 24. Which words of your site do not grow?'), [
      B('المكتوب حجمه بـ`px`', 'those with a size in `px`'),
      B('المكتوب حجمه بـ`rem`', 'those with a size in `rem`'),
      B('ما لم تكتب له حجماً', 'those without any size'),
      B('المكتوب حجمه بـ`em`', 'those with a size in `em`')
    ], B('‏`px` رقم ثابت. والباقي كله يبدأ من حجم خط الصفحة.', 'A `px` is fixed. All the others start from the letters of the page.')),
    Q(B('العنوان أقرب إلى الفقرة التي فوقه من التي تحته. ماذا يظن القارئ؟', 'A heading stands nearer to the paragraph above than to the one below. What does a reader think?'), [
      B('أنه يتبع ما فوقه', 'that it belongs to what is above'),
      B('أنه أهم عنوان في الصفحة', 'that it is the main one of the page'),
      B('أنه رابط يُضغط عليه', 'that it is a link to press'),
      B('لا شيء، فالحجم يكفي وحده', 'nothing, its size says it all')
    ], B('القرب يقول «هذان معاً» قبل أن تُقرأ كلمة. اجعل ما فوقه ضعف ما تحته على الأقل.', 'Being near says “these two are together” before a word is read. Put at least twice as much above it as below.')),
    Q(B('في الملف 13 مسافة مختلفة: 5 و7 و9 و11 و13 وغيرها. ما الضرر؟', 'A file has 13 different spaces: 5, 7, 9, 11, 13 and more. What is the harm?'), [
      B('الصفحة تبدو غير مرتبة بلا سبب ظاهر', 'the page looks untidy, and no one sees why'),
      B('المتصفح لا يقبل الأرقام الفردية في المسافات', 'a browser does not take odd numbers for spaces'),
      B('الملف يصير أبطأ في الفتح على الهاتف', 'the file opens more slowly on a phone'),
      B('لا ضرر، فالفرق بكسلان', 'none, they differ by two pixels')
    ], B('وكل زميل يضيف رقماً جديداً. سلّم من ستة أرقام يقرر بدلاً منك.', 'And each colleague adds a new number. A scale of six numbers decides for you.')),
    Q(B('‏`font-family: "Cairo"` وحدها. الملف لم يصل. ماذا يرى الزائر؟', '`font-family: "Cairo"` stands alone, and the file did not come. What does a visitor see?'), [
      B('خط المتصفح الأصلي، وقد لا يناسب', 'the browser\'s own font, fitting or not'),
      B('صفحة بيضاء بلا أي كلام إلى الأبد', 'a white page without any words, for ever'),
      B('رسالة تطلب تنزيل الخط', 'a message that asks to fetch the font'),
      B('مربعات فارغة مكان الحروف', 'empty squares in place of the letters')
    ], B('اكتب بعده خطاً تختاره أنت، ثم عائلة عامة مثل `sans-serif`.', 'Write a font of your choice after it, and then a general family like `sans-serif`.')),
    Q(B('صاحب المتجر أرسل خطاً «وجده على جهازه». ما أول سؤال؟', 'The owner sends a font that was “on the computer”. What is your first question?'), [
      B('هل تسمح رخصته بالنشر على موقع؟', 'does its licence allow use on a site?'),
      B('هل يعجب كل من يعمل في المتجر؟', 'does everybody in the shop like the look?'),
      B('هل حجمه أقل من صورة؟', 'is it smaller than a picture?'),
      B('هل فيه حرف إنجليزي؟', 'does it have English letters?')
    ], B('الملف يُنزَّل إلى جهاز كل زائر، وهذا نشر له. ورخصة الجهاز ليست رخصة الموقع.', 'The file goes to each visitor\'s device, and that is publishing it. A licence for a computer is not one for a site.')),
    Q(B('سطور الفقرة عرضها 130 حرفاً على شاشة كبيرة. ما المشكلة؟', 'On a large screen the lines of a paragraph are 130 letters long. What is the problem?'), [
      B('تضيع العين في طريقها إلى السطر التالي', 'the eye gets lost on its way to the next line'),
      B('لا تعرض الشاشات أكثر من مئة حرف', 'no screen shows more than a hundred letters'),
      B('يحتاج المتصفح إلى وقت أطول لرسمها', 'a browser takes more time to draw them'),
      B('لا مشكلة، فالسطور أقل', 'none, as there are fewer lines')
    ], B('‏`max-width: 65ch` على الفقرة تكفي، مهما كبرت الشاشة.', 'A `max-width: 65ch` on the paragraph is enough, however large the screen.')),
    Q(B('في سطر عربي يظهر الرقم `+966 50 000 0000` والعلامة في الجهة الخطأ. ما الحل؟', 'In a line of Arabic the number `+966 50 000 0000` shows its plus on the wrong side. What is the repair?'), [
      B('عنصر حوله عليه `dir="ltr"`', 'an element around it with `dir="ltr"`'),
      B('أكتب الرقم معكوساً في الملف', 'write the number backwards in the file'),
      B('‏`text-align: left` على الفقرة', '`text-align: left` on the paragraph'),
      B('أحذف علامة الزائد من الرقم', 'take the plus out of the number')
    ], B('الرقم له اتجاه، والسطر له اتجاه. و`text-align` تحرك الكلام ولا ترتبه.', 'The number has a direction, and the line has its own. `text-align` moves words and does not put them in order.')),
    Q(B('صفحة عربية تستخدم `style.css` نفسه. أي سطر سيظهر في الجهة الخطأ؟', 'An Arabic page uses the same `style.css`. Which line will be on the wrong side?'), [
      '`border-left: 4px solid`',
      '`margin-block: 16px`',
      '`padding-inline: 16px`',
      '`border-inline-start: 4px solid`'
    ], B('‏`left` يسار في كل لغة. و`inline-start` تدور مع اتجاه الصفحة.', '`left` is left in any language. `inline-start` turns with the direction of the page.')),
    Q(B('غيّرت الشكل كله ولم تلمس HTML. ماذا يثبت هذا؟', 'You changed the whole look and did not touch the HTML. What does that prove?'), [
      B('أن العناصر اختيرت بمعناها', 'that the elements were chosen by meaning'),
      B('أن الـHTML لا تأثير له في شكل الصفحة', 'that HTML has nothing to do with the look'),
      B('أن الصفحة صارت أسرع من قبل', 'that the page is faster than before'),
      B('أن CSS تكفي وحدها لأي صفحة', 'that CSS alone is enough for a page')
    ], B('ولو كتبت `<h4>` لأن حجمه أعجبك لاضطررت الآن إلى تعديله.', 'Had you written an `<h4>` for its size, you would have to change it now.')),
    O(B('رتّب كتابة ملف الشكل لصفحة جديدة:', 'Put the writing of a style file for a new page in order.'), [
      B('المتغيرات: ألوان ومسافات', 'the variables: colours and spaces'),
      B('قواعد العناصر: `body` و`h1` و`a`', 'rules for elements: `body`, `h1`, `a`'),
      B('الأجزاء: القائمة ثم الجدول ثم النموذج', 'the parts: the menu, the table, the form'),
      B('الحالات: تركيز، ومرور، وخيار محدد', 'the states: focus, hover, a chosen answer'),
      B('تجربة الهاتف والداكن واللوحة', 'trying a phone, the dark look and the keyboard')
    ], B('العام قبل الخاص، فيرث الجزء ما كتبته من قبل ولا تعيده.', 'The general comes before the special, so a part takes what is there and you do not write it again.')),
    O(B('الزر ما زال أزرق وقد كتبت له لون المتجر. رتّب البحث:', 'A button is still blue, and you wrote the shop\'s colour for it. Put the search in order.'), [
      B('أفتح الزر في `Elements`', 'I open the button in `Elements`'),
      B('أبحث عن قاعدتي في `Styles`', 'I look for my rule in `Styles`'),
      B('أقرأ القاعدة التي غلبتها', 'I read the rule that won over it'),
      B('أخفّف القوية أو أنقل قاعدتي', 'I weaken the strong one or move mine'),
      B('أنظر إلى الأزرار الأخرى أيضاً', 'I look at the other buttons too')
    ], B('ترى السبب أولاً ثم تغيّر سطراً واحداً. وآخر خطوة تحمي ما كان يعمل.', 'First you see the reason, and then you change one line. The last step guards what was working.'))
  ]
};
