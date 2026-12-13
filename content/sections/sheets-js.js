// JavaScript cheat sheets, shown on sheets.html (track «js»). Each sheet: id, t, sub, groups [{t, rows [[code, meaning]]}].
(function(){
function R(code, ar, en){ return [code, { ar: ar, en: en }]; }
function S(id, ar, en, subAr, subEn, groups){ return { id: id, t: { ar: ar, en: en }, sub: { ar: subAr, en: subEn }, groups: groups }; }
function G(ar, en, rows){ return { t: { ar: ar, en: en }, rows: rows }; }
var SHEETS = [
    S('basics', 'أساسيات جافاسكريبت', 'JavaScript basics', 'المتغيرات والأنواع والعمليات والشروط والتكرار والدوال.', 'Variables, types, operators, conditions, loops and functions.', [
      G('المتغيرات والأنواع', 'Variables and types', [
        R('const rate = 0.14;  let count = 0;', 'const افتراضيًا، let إذا كنت ستغيّر القيمة', 'const by default, let when the value changes'),
        R('typeof 5 → "number"   typeof "a" → "string"   typeof null → "object"', 'تعرف النوع (null استثناء قديم)', 'Checking the type (null is an old quirk)'),
        R('Number("42")  String(42)  Boolean("")  parseInt("08", 10)', 'تحويل بين الأنواع', 'Converting between types'),
        R('Number.isNaN(x)  Number.isInteger(x)  Number.isFinite(x)', 'فحص الأرقام', 'Checking numbers'),
        R('`Total: ${total.toFixed(2)} EGP`', 'نص فيه قيم (template literal)', 'Text with values (a template literal)'),
        R('0.1 + 0.2 → 0.30000000000000004', 'الكسور العشرية غير دقيقة: قرّب', 'Decimals are not exact: round them')
      ]),
      G('المقارنة والمنطق', 'Comparison and logic', [
        R('a === b   a !== b', 'قارن دائماً بـ === و!==', 'Always compare with === and !=='),
        R('a && b   a || b   !a', 'و، أو، ليس', 'and, or, not'),
        R('x ?? "default"', 'بديل إذا كان null أو undefined فقط', 'A fallback for null or undefined only'),
        R('user?.address?.city', 'اقرأ خاصية قد تكون ناقصة', 'Read a property that may be missing'),
        R('const label = n > 1000 ? "big" : "small";', 'شرط في سطر', 'A one-line condition'),
        R('falsy: false 0 "" null undefined NaN', 'القيم التي تُعدّ false', 'The values that count as false')
      ]),
      G('التكرار', 'Loops', [
        R('for (const item of items) { … }', 'المرور على العناصر', 'Loop over the items'),
        R('for (let i = 0; i < n; i++) { … }', 'التكرار بعدّاد', 'Loop with a counter'),
        R('for (const [key, value] of Object.entries(obj)) { … }', 'المرور على كائن', 'Loop over an object'),
        R('while (queue.length) { const job = queue.shift(); … }', 'كرّر حتى تنتهي', 'Repeat until done'),
        R('break   continue', 'اخرج من الحلقة / انتقل إلى التالي', 'Leave the loop / skip to the next one'),
        R('items.forEach((item, i) => …)', 'المرور بدالة (دون break)', 'Loop with a function (no break)')
      ]),
      G('الدوال', 'Functions', [
        R('function addVat(price, rate = 0.14) { return price * (1 + rate); }', 'دالة بقيمة افتراضية', 'A function with a default value'),
        R('const double = x => x * 2;', 'arrow function في سطر', 'A one-line arrow function'),
        R('function sum(...nums) { return nums.reduce((a, b) => a + b, 0); }', 'عدد مفتوح من القيم', 'Any number of arguments'),
        R('const { name, city = "Cairo" } = customer;', 'فك الخصائص بقيمة افتراضية', 'Destructuring with a default'),
        R('function counter() { let n = 0; return () => ++n; }', 'closure: دالة تتذكر متغيرها', 'A closure: a function that remembers its variable'),
        R('try { … } catch (err) { console.error(err.message); } finally { … }', 'امسك الأخطاء', 'Catching errors')
      ])
    ]),
    S('arrays', 'المصفوفات والكائنات', 'Arrays and objects', 'map وfilter وreduce والنسخ والدمج والترتيب وJSON.', 'map, filter, reduce, copying, merging, sorting and JSON.', [
      G('methods المصفوفات', 'Array methods', [
        R('items.map(x => x.total)', 'مصفوفة جديدة متحوّلة', 'A new, transformed array'),
        R('items.filter(x => x.paid)', 'أبقِ ما يحقق الشرط', 'Keep what matches'),
        R('items.reduce((sum, x) => sum + x.total, 0)', 'لخّص لقيمة واحدة', 'Summarise to one value'),
        R('items.find(x => x.id === 7)  items.findIndex(…)', 'أول عنصر مطابق', 'The first match'),
        R('items.some(x => x.late)  items.every(x => x.ok)', 'هل يوجد واحد؟ / كلهم؟', 'Any? / All?'),
        R('items.includes("vip")  items.indexOf("vip")', 'هل هو موجود؟ أين؟', 'Is it there? Where?'),
        R('items.slice(0, 10)  items.at(-1)', 'جزء منها / آخر عنصر', 'A part / the last item'),
        R('items.flat()  items.flatMap(x => x.lines)', 'فك المصفوفات المتداخلة', 'Flatten nested arrays')
      ]),
      G('الترتيب والتجميع', 'Sorting and grouping', [
        R('[...items].sort((a, b) => b.total - a.total)', 'رتّب أرقام تنازلي على نسخة', 'Sort numbers descending, on a copy'),
        R('names.sort((a, b) => a.localeCompare(b, "ar"))', 'رتّب الأسماء العربية', 'Sort Arabic names'),
        R('items.toSorted(…)  items.toReversed()', 'ترتيب دون أن تغيّر الأصل', 'Sort without changing the original'),
        R('Object.groupBy(orders, o => o.city)', 'جمّع حسب قيمة', 'Group by a value'),
        R('[...new Set(emails)]', 'احذف المكرر', 'Remove duplicates'),
        R('Array.from({ length: 5 }, (_, i) => i + 1)', 'مصفوفة من 1 إلى 5', 'An array from 1 to 5')
      ]),
      G('الكائنات', 'Objects', [
        R('Object.keys(o)  Object.values(o)  Object.entries(o)', 'المفاتيح / القيم / الأزواج', 'Keys / values / pairs'),
        R('Object.fromEntries(pairs)', 'من أزواج إلى كائن', 'From pairs to an object'),
        R('const copy = { ...order, status: "paid" };', 'نسخة معدّلة', 'An edited copy'),
        R('structuredClone(data)', 'نسخة عميقة كاملة', 'A full deep copy'),
        R('"phone" in customer   customer.hasOwnProperty("phone")', 'هل الخاصية موجودة؟', 'Is the property there?'),
        R('delete o.secret', 'احذف خاصية', 'Delete a property')
      ]),
      G('JSON', 'JSON', [
        R('JSON.stringify(obj)  JSON.stringify(obj, null, 2)', 'من كائن إلى نص (ومنسّق)', 'Object to text (and indented)'),
        R('JSON.parse(text)', 'من نص إلى كائن', 'Text to object'),
        R('try { data = JSON.parse(text); } catch { data = null; }', 'نص قد لا يكون JSON', 'Text that may not be JSON'),
        R('JSON.stringify({ d: new Date() })  → "2026-10-03T08:00:00.000Z"', 'التواريخ تتحوّل إلى نص ISO', 'Dates become ISO text')
      ])
    ]),
    S('strings', 'النصوص وRegex', 'Strings and regex', 'تقطيع وتنظيف ونصوص عربية وتعبيرات منتظمة.', 'Slicing, cleaning, Arabic text and regular expressions.', [
      G('methods النصوص', 'String methods', [
        R('s.trim()  s.toLowerCase()  s.toUpperCase()', 'تنظيف وحالة الحروف', 'Cleaning and letter case'),
        R('s.split(",")  parts.join(" | ")', 'قطّع / اجمع', 'Split / join'),
        R('s.slice(0, 3)  s.slice(-4)', 'جزء من النص', 'Part of the text'),
        R('s.startsWith("010")  s.endsWith(".pdf")  s.includes("@")', 'فحص سريع', 'Quick checks'),
        R('s.replaceAll("-", "")', 'استبدال كل مرة', 'Replace every occurrence'),
        R('String(n).padStart(5, "0")', 'أكمل بأصفار من اليسار', 'Pad with zeros on the left'),
        R('s.normalize("NFC")', 'وحّد شكل الحروف قبل المقارنة', 'Normalise characters before comparing')
      ]),
      G('Regex', 'Regex', [
        R('/\\d+/g   /^\\w+@\\w+\\.\\w+$/i', 'أرقام / إيميل بسيط', 'Digits / a simple email'),
        R('text.match(/\\d+/g)', 'كل الأرقام في مصفوفة', 'Every number in an array'),
        R('/(?<year>\\d{4})-(?<month>\\d{2})/.exec(s).groups.year', 'مجموعات بأسماء', 'Named groups'),
        R('s.replace(/\\s+/g, " ")', 'وحّد المسافات', 'Collapse spaces'),
        R('[...s.matchAll(/#(\\w+)/g)].map(m => m[1])', 'كل الهاشتاجات', 'Every hashtag'),
        R('/[\\u064B-\\u0652]/g', 'التشكيل العربي (لكي تحذفه)', 'Arabic diacritics (to remove them)')
      ]),
      G('الأرقام والتواريخ للعرض', 'Numbers and dates for display', [
        R('new Intl.NumberFormat("ar-EG").format(1234567)', 'رقم بالعربية ١٬٢٣٤٬٥٦٧', 'A number in Arabic digits'),
        R('new Intl.NumberFormat("en", { style: "currency", currency: "EGP" }).format(99.5)', 'عملة', 'A currency'),
        R('new Date().toISOString()', 'التاريخ والوقت بصيغة ISO', 'Date and time in ISO form'),
        R('new Intl.DateTimeFormat("ar-EG", { dateStyle: "long", timeZone: "Africa/Cairo" }).format(d)', 'تاريخ مكتوب بتوقيت القاهرة', 'A written date in Cairo time')
      ])
    ]),
    S('async', 'الكود غير المتزامن وfetch', 'Async code and fetch', 'Promises وasync/await وfetch والأخطاء والتوازي.', 'Promises, async/await, fetch, errors and running in parallel.', [
      G('async / await', 'async / await', [
        R('async function load() { const r = await fetch(url); return r.json(); }', 'دالة غير متزامنة', 'An async function'),
        R('const [a, b] = await Promise.all([getA(), getB()]);', 'شغّل معاً وانتظر الكل', 'Run together, wait for all'),
        R('const results = await Promise.allSettled(jobs);', 'الكل حتى إذا وُجد فشل', 'All of them, even with failures'),
        R('await new Promise(r => setTimeout(r, 1000));', 'انتظر ثانية', 'Wait one second'),
        R('try { await job(); } catch (err) { … }', 'امسك خطأ await', 'Catch an await error')
      ]),
      G('fetch', 'fetch', [
        R('const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });', 'GET بتوكن', 'A GET with a token'),
        R('if (!r.ok) throw new Error(`HTTP ${r.status}`);', 'fetch لا يرمي خطأ لـ 404 أو 500', 'fetch does not throw on 404 or 500'),
        R('await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });', 'POST بـ JSON', 'A JSON POST'),
        R('new URLSearchParams({ q: "laptop", page: 2 }).toString()', 'query string آمن', 'A safe query string'),
        R('fetch(url, { signal: AbortSignal.timeout(10000) })', 'إيقاف الطلب بعد 10 ثوانٍ', 'Stop the request after 10 s')
      ]),
      G('أنماط الأتمتة', 'Automation patterns', [
        R('for (let i = 1; i <= 3; i++) { try { return await job(); } catch { await sleep(2 ** i * 500); } }', 'إعادة محاولة بانتظار متزايد', 'Retry with growing waits'),
        R('for (const chunk of chunks) await Promise.all(chunk.map(send));', 'دفعات بدلاً من الكل مرة واحدة', 'Batches instead of all at once'),
        R('let page = 1; while (true) { const d = await get(page++); if (!d.length) break; }', 'Pagination', 'Pagination'),
        R('const cache = new Map();', 'خزّن النتائج لكي لا تطلبها مرة أخرى', 'Cache results so you do not ask twice')
      ])
    ]),
    S('dom', 'الـ DOM والأحداث', 'The DOM and events', 'تختار العناصر وتغيّرها وتستمع للأحداث والنماذج.', 'Selecting and changing elements, events and forms.', [
      G('اختيار العناصر', 'Selecting elements', [
        R('document.querySelector("#total")', 'أول عنصر مطابق', 'The first match'),
        R('document.querySelectorAll(".row")', 'كل العناصر المطابقة', 'Every match'),
        R('el.closest(".card")   el.querySelector("button")', 'اصعد إلى الأب / انزل إلى الابن', 'Up to a parent / down to a child'),
        R('el.dataset.id  ←  <div data-id="7">', 'قراءة data-*', 'Reading data-*')
      ]),
      G('التغيير', 'Changing', [
        R('el.textContent = "Saved ✓";', 'نص آمن (ليس HTML)', 'Safe text (not HTML)'),
        R('el.classList.add("on")  .remove  .toggle', 'الكلاسات', 'Classes'),
        R('el.setAttribute("aria-pressed", "true")', 'الخصائص', 'Attributes'),
        R('const li = document.createElement("li"); list.append(li);', 'عنصر جديد', 'A new element'),
        R('el.hidden = true;   el.remove();', 'إخفاء / حذف', 'Hide / remove'),
        R('el.innerHTML = html;  // only HTML you wrote yourself', 'innerHTML فقط لـ HTML كتبته أنت', 'innerHTML only for HTML you wrote')
      ]),
      G('الأحداث', 'Events', [
        R('btn.addEventListener("click", e => { … });', 'استمع إلى ضغطة', 'Listen for a click'),
        R('list.addEventListener("click", e => { const b = e.target.closest("button"); });', 'حدث واحد لعناصر كثيرة', 'One listener for many elements'),
        R('form.addEventListener("submit", e => { e.preventDefault(); … });', 'منع إعادة تحميل الصفحة', 'Stop the page from reloading'),
        R('input.addEventListener("input", …)', 'مع كل حرف', 'On every keystroke'),
        R('document.addEventListener("keydown", e => e.key === "Escape" && close());', 'لوحة المفاتيح', 'The keyboard')
      ]),
      G('النماذج والتخزين', 'Forms and storage', [
        R('Object.fromEntries(new FormData(form))', 'كل حقول النموذج في كائن', 'Every form field in an object'),
        R('input.checkValidity()  input.setCustomValidity("…")', 'التحقق من الحقول', 'Field validation'),
        R('localStorage.setItem("prefs", JSON.stringify(p));', 'حفظ في المتصفح', 'Saving in the browser'),
        R('JSON.parse(localStorage.getItem("prefs") || "{}")', 'قراءة مع قيمة افتراضية', 'Reading with a default')
      ])
    ]),
    S('html', 'HTML', 'HTML', 'هيكل الصفحة والعناصر الدلالية والنماذج والجداول والصور.', 'Page structure, semantic elements, forms, tables and images.', [
      G('هيكل الصفحة', 'Page structure', [
        R('<!doctype html><html lang="ar" dir="rtl">', 'أول سطرين في كل صفحة', 'The first two lines of every page'),
        R('<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">', 'العربية والجوال', 'Arabic and mobile'),
        R('<header> <nav> <main> <section> <article> <aside> <footer>', 'العناصر الدلالية', 'Semantic elements'),
        R('<h1>…</h1> once, then <h2>, <h3> in order', 'العناوين بترتيبها', 'Headings in order'),
        R('<script src="app.js" defer></script>', 'السكربت بعد قراءة الصفحة', 'The script after the page is read')
      ]),
      G('المحتوى', 'Content', [
        R('<a href="https://…" target="_blank" rel="noopener">', 'رابط في تبويب جديد', 'A link in a new tab'),
        R('<img src="shop.jpg" alt="Shop front at night" width="320" height="200">', 'صورة بوصف ومقاس', 'An image with a description and size'),
        R('<ul><li>…</li></ul>  <ol>  <dl><dt><dd>', 'القوائم', 'Lists'),
        R('<table><thead><tr><th scope="col">…</th></tr></thead><tbody>…</tbody></table>', 'جدول بيانات صحيح', 'A proper data table'),
        R('<figure><img …><figcaption>…</figcaption></figure>', 'صورة بتعليق', 'An image with a caption'),
        R('<details><summary>…</summary>…</details>', 'جزء يُفتح ويُغلق دون JS', 'A section that opens and closes with no JS')
      ]),
      G('النماذج', 'Forms', [
        R('<label for="email">Email</label><input id="email" type="email" required>', 'حقل بعنوان', 'A labelled field'),
        R('type="tel" "number" "date" "url" "password" "search"', 'أنواع الحقول', 'Field types'),
        R('required minlength="3" maxlength="40" pattern="01[0-9]{9}"', 'تحقق دون JS', 'Validation with no JS'),
        R('<select><option value="cairo">Cairo</option></select>', 'اختيار من قائمة', 'Picking from a list'),
        R('<button type="submit">  <button type="button">', 'زر إرسال / زر عادي', 'A submit button / a plain button')
      ])
    ]),
    S('css', 'CSS والتخطيط', 'CSS and layout', 'المحددات والـ box model وFlexbox وGrid والتصميم المتجاوب والمتغيرات.', 'Selectors, the box model, Flexbox, Grid, responsive design and variables.', [
      G('المحددات', 'Selectors', [
        R('p  .card  #total  [type="email"]', 'عنصر / كلاس / id / خاصية', 'Element / class / id / attribute'),
        R('.card h3   .menu > li   h2 + p', 'داخل / ابن مباشر / الذي بعده', 'Inside / direct child / next sibling'),
        R('a:hover  input:focus-visible  li:nth-child(odd)', 'حالات العناصر', 'Element states'),
        R('.card:has(img)  :is(h1, h2)', 'محددات حديثة', 'Modern selectors')
      ]),
      G('الـ Box model', 'The box model', [
        R('*, *::before, *::after { box-sizing: border-box; }', 'المقاس يشمل الـ padding والـ border', 'Sizes include padding and border'),
        R('margin  border  padding  content', 'من الخارج إلى الداخل', 'From outside in'),
        R('margin-inline: auto;  padding-block: 1rem;', 'خصائص منطقية تعمل مع RTL وLTR', 'Logical properties that work in RTL and LTR'),
        R('rem  em  %  vw  vh  ch', 'الوحدات', 'Units')
      ]),
      G('Flexbox وGrid', 'Flexbox and Grid', [
        R('display: flex; gap: 1rem; align-items: center; justify-content: space-between;', 'صف عناصر', 'A row of items'),
        R('flex-wrap: wrap;  flex: 1 1 200px;', 'تنتقل إلى سطر جديد عندما تضيق الشاشة', 'Wrap onto new lines on small screens'),
        R('display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem;', 'بطاقات متجاوبة دون media query', 'Responsive cards with no media query'),
        R('grid-template-areas: "head head" "side main";', 'تخطيط بالأسماء', 'Layout by names'),
        R('place-items: center;', 'في المنتصف تماماً', 'Dead centre')
      ]),
      G('متجاوب ومتغيرات', 'Responsive and variables', [
        R('@media (max-width: 640px) { … }', 'للشاشات الصغيرة', 'For small screens'),
        R(':root { --accent: #3f8f63; }  color: var(--accent);', 'متغيرات CSS', 'CSS variables'),
        R('@media (prefers-color-scheme: dark) { :root { … } }', 'الوضع الليلي', 'Dark mode'),
        R('font-size: clamp(1rem, 2.5vw, 1.5rem);', 'خط يكبر مع الشاشة بحدود', 'A font that grows with the screen, within limits'),
        R('transition: background .2s ease;', 'حركة ناعمة', 'A smooth change')
      ])
    ]),
    S('node', 'Node.js', 'Node.js', 'الملفات والمسارات والمتغيرات والعمليات وخادم HTTP.', 'Files, paths, environment variables, processes and an HTTP server.', [
      G('الملفات', 'Files', [
        R('import { readFile, writeFile } from "node:fs/promises";', 'الملفات بـ async', 'Files with async'),
        R('const text = await readFile("data.csv", "utf8");', 'اقرأ ملف نص', 'Read a text file'),
        R('await writeFile("out.json", JSON.stringify(data, null, 2));', 'اكتب JSON', 'Write JSON'),
        R('await mkdir("reports", { recursive: true });', 'مجلد حتى لو كان موجوداً', 'A folder, even if it exists'),
        R('for (const f of await readdir("in")) …', 'المرور على ملفات مجلد', 'Loop over a folder’s files')
      ]),
      G('المسارات والبيئة', 'Paths and environment', [
        R('import path from "node:path";  path.join(dir, "a.txt")', 'مسار صحيح في كل الأنظمة', 'A path that works on every system'),
        R('path.extname(f)  path.basename(f, ".pdf")', 'الامتداد والاسم', 'Extension and name'),
        R('process.env.API_KEY', 'متغير بيئة (الأسرار هنا لا في الكود)', 'An environment variable (secrets go here, not in code)'),
        R('node --env-file=.env app.js', 'تحميل .env دون مكتبة', 'Load .env with no library'),
        R('process.argv.slice(2)', 'خيارات سطر الأوامر', 'Command-line arguments'),
        R('process.exitCode = 1;', 'أخبر النظام أن هناك فشلاً', 'Tell the system something failed')
      ]),
      G('الشبكة والعمليات', 'Network and processes', [
        R('import http from "node:http"; http.createServer((req, res) => res.end("ok")).listen(3000);', 'أصغر خادم', 'The smallest server'),
        R('import express from "express"; app.post("/hook", express.json(), (req, res) => …)', 'Webhook بـ Express', 'A webhook with Express'),
        R('import { execFile } from "node:child_process";', 'شغّل برنامجاً آخر بأمان', 'Run another program safely'),
        R('setInterval(job, 60 * 60 * 1000);', 'كرّر كل ساعة (والسكربت يعمل)', 'Repeat hourly (while the script runs)'),
        R('node --watch app.js', 'إعادة تشغيل مع كل حفظ', 'Restart on every save')
      ])
    ]),
    S('ts', 'TypeScript', 'TypeScript', 'الأنواع والواجهات والأنواع العامة والمساعدة.', 'Types, interfaces, generics and utility types.', [
      G('الأنواع الأساسية', 'Basic types', [
        R('let n: number; let s: string; let ok: boolean;', 'أنواع بسيطة', 'Simple types'),
        R('let ids: number[];  let pair: [string, number];', 'مصفوفة / tuple', 'An array / a tuple'),
        R('type Status = "new" | "paid" | "shipped";', 'قيم محددة فقط', 'Only certain values'),
        R('let x: string | null = null;', 'نوع أو null', 'A type or null'),
        R('let data: unknown = JSON.parse(text);  // safer than any', 'unknown بدل any', 'unknown instead of any')
      ]),
      G('الكائنات والدوال', 'Objects and functions', [
        R('interface Order { id: number; total: number; note?: string }', 'شكل كائن (note اختياري)', 'An object shape (note is optional)'),
        R('function total(lines: Line[]): number { … }', 'دالة بأنواع', 'A typed function'),
        R('const save = async (o: Order): Promise<void> => { … };', 'دالة async بأنواع', 'A typed async function'),
        R('readonly id: number;', 'خاصية لا تتغير', 'A property that cannot change'),
        R('if ("email" in user) { … }  if (typeof x === "string") { … }', 'تضييق النوع', 'Narrowing the type')
      ]),
      G('العام والمساعد', 'Generic and utility', [
        R('function first<T>(items: T[]): T | undefined { return items[0]; }', 'دالة عامة', 'A generic function'),
        R('Partial<Order>  Required<Order>  Readonly<Order>', 'نسخ من نوع', 'Versions of a type'),
        R('Pick<Order, "id" | "total">  Omit<Order, "note">', 'اختر / احذف خصائص', 'Pick / drop properties'),
        R('Record<string, number>', 'قاموس مفاتيح وقيم', 'A key-value dictionary'),
        R('npx tsc --noEmit', 'افحص الأنواع دون أن تبني', 'Type-check without building')
      ])
    ]),
    S('n8n', 'جافاسكريبت في n8n', 'JavaScript in n8n', 'الـ Code node والـ items والـ expressions والتواريخ.', 'The Code node, items, expressions and dates.', [
      G('الـ Code node', 'The Code node', [
        R('const items = $input.all();', 'كل الـ items الداخلة (Run Once for All Items)', 'Every incoming item (Run Once for All Items)'),
        R('return items.map(i => ({ json: { ...i.json, total: i.json.qty * i.json.price } }));', 'أعد items بالشكل نفسه', 'Return items in the same shape'),
        R('const item = $input.item;  return { json: { … } };', 'Run Once for Each Item', 'Run Once for Each Item'),
        R('$("Get orders").all()', 'بيانات نود سابقة بالاسم', 'Data from an earlier node, by name'),
        R('return [{ json: { count: items.length } }];', 'item واحد ملخّص', 'One summary item')
      ]),
      G('الـ Expressions', 'Expressions', [
        R('{{ $json.customer.name }}', 'خاصية من الـ item الحالي', 'A property of the current item'),
        R('{{ $json.email?.toLowerCase() ?? "" }}', 'آمن إذا كان الحقل ناقصاً', 'Safe when the field is missing'),
        R('{{ $now.setZone("Africa/Cairo").toFormat("yyyy-MM-dd") }}', 'تاريخ اليوم بتوقيت القاهرة', 'Today in Cairo time'),
        R('{{ $json.items.length }}  {{ $json.tags.join(", ") }}', 'methods جافاسكريبت عادية', 'Ordinary JavaScript methods'),
        R('{{ $if($json.total > 1000, "VIP", "normal") }}', 'شرط في expression', 'A condition in an expression')
      ]),
      G('نصائح', 'Tips', [
        R('console.log(x)  // shows in the browser console while testing', 'الـ debugging', 'Debugging'),
        R('DateTime.fromISO(s).plus({ days: 3 })', 'Luxon متاح دون import', 'Luxon is there with no import'),
        R('throw new Error("Missing email in item " + i);', 'أوقف الـ workflow برسالة واضحة', 'Stop the workflow with a clear message'),
        R('$getWorkflowStaticData("global")', 'بيانات تبقى بين مرات التشغيل', 'Data that survives between runs')
      ])
    ]),
    S('playwright', 'Playwright', 'Playwright', 'تفتح المتصفح وتضغط وتملأ النماذج وتسحب البيانات وتلتقط الصور.', 'Open a browser, click, fill forms, pull data and take screenshots.', [
      G('البداية', 'Getting started', [
        R('npm i -D playwright  &&  npx playwright install chromium', 'التثبيت', 'Installing'),
        R('import { chromium } from "playwright"; const browser = await chromium.launch();', 'افتح متصفح', 'Open a browser'),
        R('const page = await browser.newPage(); await page.goto(url);', 'افتح صفحة', 'Open a page'),
        R('await browser.close();', 'أغلق في الآخر دائماً', 'Always close at the end')
      ]),
      G('التحكم', 'Driving the page', [
        R('page.getByRole("button", { name: "Save" })', 'اختر العنصر كما يراه المستخدم', 'Pick an element the way a user sees it'),
        R('await page.getByLabel("Email").fill("a@b.com");', 'املأ حقلاً', 'Fill a field'),
        R('await page.getByText("Next").click();', 'اضغط', 'Click'),
        R('await page.waitForURL("**/dashboard");', 'انتظر صفحة', 'Wait for a page'),
        R('await page.screenshot({ path: "shot.png", fullPage: true });', 'صورة للصفحة', 'A screenshot')
      ]),
      G('سحب البيانات', 'Pulling data', [
        R('await page.locator(".price").allTextContents()', 'كل النصوص', 'All the texts'),
        R('await page.$$eval("tr", rows => rows.map(r => r.innerText))', 'شغّل كوداً داخل الصفحة', 'Run code inside the page'),
        R('page.on("response", r => …)', 'اقرأ ردود الـ API التي تطلبها الصفحة', 'Read the API responses the page asks for'),
        R('robots.txt + the site terms + await page.waitForTimeout(1500)', 'الأخلاق', 'Ethics')
      ])
    ]),
    S('tools', 'npm وGit والأدوات', 'npm, Git and tools', 'الحزم والـ scripts وGit والفحص والتنسيق.', 'Packages, scripts, Git, linting and formatting.', [
      G('npm', 'npm', [
        R('npm init -y', 'مشروع جديد (package.json)', 'A new project (package.json)'),
        R('npm i express   npm i -D vitest', 'حزمة / حزمة للتطوير فقط', 'A package / a dev-only package'),
        R('"scripts": { "start": "node app.js", "test": "vitest" }', 'أوامر المشروع', 'Project commands'),
        R('npm run test   npx eslint .', 'شغّل script / أداة دون تثبيت عام', 'Run a script / a tool without a global install'),
        R('"type": "module"', 'استخدم import بدلاً من require', 'Use import instead of require'),
        R('npm ci   npm audit   npm outdated', 'تثبيت ثابت / ثغرات / تحديثات', 'Clean install / vulnerabilities / updates')
      ]),
      G('Git', 'Git', [
        R('git status   git diff', 'ما الذي تغيّر', 'What changed'),
        R('git add -p   git commit -m "feat: add invoice export"', 'commit بأجزاء واضحة', 'Commit in clear pieces'),
        R('git switch -c fix/phone-format', 'فرع جديد', 'A new branch'),
        R('git log --oneline --graph', 'التاريخ', 'The history'),
        R('git restore file.js   git stash', 'استرجع ملفاً / أبعد التغييرات مؤقتًا', 'Restore a file / park changes'),
        R('.gitignore: node_modules/ .env dist/', 'لا تضع هذه في Git أبداً', 'Never put these in Git')
      ]),
      G('الجودة', 'Quality', [
        R('npx eslint . --fix', 'الأخطاء والكود المريب', 'Mistakes and suspicious code'),
        R('npx prettier . --write', 'تنسيق موحّد', 'Consistent formatting'),
        R('npx vitest run --coverage', 'الاختبارات ونسبة التغطية', 'Tests and coverage'),
        R('node --test', 'اختبارات Node المدمجة', 'Node’s built-in tests')
      ])
    ])
];
SECTIONS.extend('sheets', 'sheets', { items: SHEETS.map(function(x){ x.id = 'js-' + x.id; x.track = 'js'; return x; }) });
})();
