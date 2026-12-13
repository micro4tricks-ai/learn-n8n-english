// Python cheat sheets, shown on sheets.html (track «python»). Each sheet: id, t, sub, groups [{t, rows [[code, meaning]]}].
(function(){
function R(code, ar, en){ return [code, { ar: ar, en: en }]; }
function S(id, ar, en, subAr, subEn, groups){ return { id: id, t: { ar: ar, en: en }, sub: { ar: subAr, en: subEn }, groups: groups }; }
function G(ar, en, rows){ return { t: { ar: ar, en: en }, rows: rows }; }
var SHEETS = [
    S('basics', 'أساسيات Python', 'Python basics', 'المتغيرات والأنواع والشروط والتكرار والدوال والأخطاء.', 'Variables, types, conditions, loops, functions and errors.', [
      G('الأنواع والتحويل', 'Types and conversion', [
        R('x = 5; y = 2.5; s = "hi"; ok = True; n = None', 'int وfloat وstr وbool وNone', 'int, float, str, bool and None'),
        R('int("42"); float("3.5"); str(42); bool("")', 'تحويل بين الأنواع', 'Converting between types'),
        R('type(x); isinstance(x, int)', 'تعرف النوع', 'Checking the type'),
        R('17 // 5  →  3     17 % 5  →  2     2 ** 10', 'قسمة صحيحة وباقي وأس', 'Floor division, remainder and power'),
        R('round(x, 2); abs(x); min(a, b); max(a, b)', 'دوال أرقام جاهزة', 'Built-in number functions'),
        R('f"{total:,.2f} EGP  {pct:.0%}  {n:05}"', 'f-string منسّق', 'A formatted f-string')
      ]),
      G('الشروط والتكرار', 'Conditions and loops', [
        R('if x > 0: … elif x == 0: … else: …', 'شروط بفروع', 'Branching conditions'),
        R('label = "big" if total > 1000 else "small"', 'شرط في سطر', 'A one-line condition'),
        R('for i, item in enumerate(items, 1):', 'المرور برقم', 'Loop with a number'),
        R('for a, b in zip(names, prices):', 'المرور على قائمتين معاً', 'Loop over two lists together'),
        R('while True: … if done: break', 'كرّر حتى', 'Repeat until'),
        R('match cmd:  case "add": …  case _: …', 'اختيارات كثيرة', 'Many choices')
      ]),
      G('الدوال', 'Functions', [
        R('def f(a, b=2, *args, **kwargs) -> int:', 'معاملات وافتراضي وأي عدد', 'Parameters, defaults and any number'),
        R('return lo, hi          # a tuple', 'أكثر من قيمة مُعادة', 'Several return values'),
        R('sorted(rows, key=lambda r: r["total"], reverse=True)', 'ترتيب بدالة', 'Sorting with a function'),
        R('if __name__ == "__main__": main()', 'نقطة البداية', 'The entry point')
      ]),
      G('الأخطاء', 'Errors', [
        R('try: … except ValueError as e: … else: … finally: …', 'امسك خطأً معيّناً', 'Catch a specific error'),
        R('raise ValueError(f"qty must be positive, got {qty}")', 'ارمِ خطأً واضحاً', 'Raise a clear error'),
        R('logging.basicConfig(level=logging.INFO)', 'لوج بدل print', 'Logging instead of print'),
        R('breakpoint()   # n, s, p x, c, q', 'أوقف وافحص', 'Pause and inspect')
      ])
    ]),
    S('data', 'النصوص والقوائم والـ dict', 'Strings, lists and dicts', 'أكثر methods تستخدمها في تنظيف البيانات وتجميعها.', 'The methods you use most to clean and group data.', [
      G('النصوص', 'Strings', [
        R('s.strip().lower().title()', 'تنظيف وحروف', 'Trim and case'),
        R('s.split(","); ", ".join(parts)', 'تقسيم وتجميع', 'Split and join'),
        R('s.replace("-", ""); s.startswith("INV"); "@" in s', 'تبديل وبحث', 'Replace and search'),
        R('s[0]; s[-1]; s[2:5]; s[::-1]', 'فهرسة وتقطيع', 'Indexing and slicing'),
        R('s.isdigit(); len(s)', 'فحص وطول', 'Checks and length')
      ]),
      G('القوائم', 'Lists', [
        R('items.append(x); items.extend(more); items.pop(0)', 'إضافة وإزالة', 'Add and remove'),
        R('[p * 1.14 for p in prices if p > 0]', 'list comprehension بفلتر', 'A filtered list comprehension'),
        R('sum(xs); min(xs); max(xs, key=len); sorted(xs)', 'تلخيص وترتيب', 'Summarise and sort'),
        R('any(x == 0 for x in xs); all(…)', 'أي واحد / كلهم', 'Any / all'),
        R('first, *rest = row; a, b = b, a', 'فك وتبديل', 'Unpack and swap'),
        R('b = a.copy()     # b = a is NOT a copy', 'نسخة حقيقية', 'A real copy')
      ]),
      G('الـ dict والـ set', 'Dicts and sets', [
        R('d.get("k", default); d["k"] = v; del d["k"]', 'قراءة آمنة وتعديل', 'Safe read and change'),
        R('for k, v in d.items():', 'المرور على المفتاح والقيمة', 'Loop over keys and values'),
        R('counts[w] = counts.get(w, 0) + 1', 'نمط العدّاد', 'The counter pattern'),
        R('Counter(xs).most_common(3); defaultdict(list)', 'عد وتجميع جاهز', 'Ready counting and grouping'),
        R('{k: v * 2 for k, v in d.items()}', 'dict comprehension', 'A dict comprehension'),
        R('a | b; a & b; a - b; list(dict.fromkeys(xs))', 'مجموعات وحذف المكرر', 'Sets and de-duplicating')
      ]),
      G('JSON', 'JSON', [
        R('json.dumps(d, ensure_ascii=False, indent=2)', 'Python → نص JSON', 'Python → JSON text'),
        R('json.loads(text)', 'نص JSON → Python', 'JSON text → Python'),
        R('json.dump(d, f); json.load(f)', 'من وإلى ملف', 'To and from a file'),
        R('d.get("user", {}).get("phone")', 'بيانات متداخلة بأمان', 'Nested data safely')
      ])
    ]),
    S('files', 'الملفات والأتمتة', 'Files and automation', 'pathlib وcsv وopenpyxl وshutil والتواريخ والجدولة.', 'pathlib, csv, openpyxl, shutil, dates and scheduling.', [
      G('المسارات', 'Paths', [
        R('Path("reports") / "2026" / "sales.xlsx"', 'بناء مسار', 'Build a path'),
        R('p.name; p.stem; p.suffix; p.parent', 'أجزاء المسار', 'The parts of a path'),
        R('p.mkdir(parents=True, exist_ok=True)', 'مجلد بأمان', 'A folder, safely'),
        R('p.read_text(encoding="utf-8"); p.write_text(t, encoding="utf-8")', 'قراءة وكتابة', 'Read and write'),
        R('Path(".").rglob("*.pdf")', 'ابحث في المجلدات', 'Search the folders'),
        R('shutil.copy2(a, b); shutil.move(a, b)', 'نسخ ونقل', 'Copy and move')
      ]),
      G('CSV وExcel', 'CSV and Excel', [
        R('csv.DictReader(open(p, newline="", encoding="utf-8"))', 'CSV كـ dicts', 'CSV as dicts'),
        R('csv.DictWriter(f, fieldnames=cols); w.writeheader()', 'كتابة CSV', 'Write CSV'),
        R('encoding="utf-8-sig"', 'CSV عربي يفتح في Excel', 'Arabic CSV that opens in Excel'),
        R('load_workbook(p, data_only=True)["Sales"]', 'قراءة شيت', 'Read a sheet'),
        R('ws.iter_rows(min_row=2, values_only=True)', 'المرور على الصفوف', 'Loop over rows'),
        R('cell.number_format = "#,##0.00"; ws.freeze_panes = "A2"', 'تنسيق', 'Formatting')
      ]),
      G('التواريخ', 'Dates', [
        R('date.today(); datetime.now(ZoneInfo("Africa/Cairo"))', 'اليوم والآن', 'Today and now'),
        R('d + timedelta(days=30); (d2 - d1).days', 'حساب مدد', 'Duration arithmetic'),
        R('d.strftime("%Y-%m-%d"); datetime.strptime(t, "%d/%m/%Y")', 'تنسيق وقراءة', 'Format and parse'),
        R('date.fromisoformat("2026-09-30")', 'من ISO', 'From ISO')
      ]),
      G('سطر الأوامر والجدولة', 'Command line and scheduling', [
        R('argparse.ArgumentParser(); p.add_argument("--dry-run", action="store_true")', 'أداة بخيارات', 'A tool with options'),
        R('sys.exit(1)', 'خروج بكود فشل', 'Exit with a failure code'),
        R('0 8 1 * *   /path/.venv/bin/python /path/report.py', 'cron: 8 أول كل شهر', 'cron: 08:00 on the 1st'),
        R('subprocess.run(["git", "status"], capture_output=True, text=True)', 'تشغيل أمر', 'Run a command')
      ])
    ]),
    S('regex', 'Regex', 'Regex', 'الرموز والمجموعات والدوال والأنماط الجاهزة.', 'Symbols, groups, functions and ready patterns.', [
      G('الرموز', 'Symbols', [
        R('\\d  \\w  \\s  .', 'رقم، حرف، مسافة، أي حرف', 'digit, word character, space, any'),
        R('+  *  ?  {3}  {2,4}', 'كميات', 'Quantities'),
        R('[A-Z]  [0-9]  [^0-9]', 'مجموعات حروف', 'Character classes'),
        R('^  $  \\b', 'أول وآخر وحدود كلمة', 'Start, end and word boundary'),
        R('(…)  (?P<name>…)  (?:…)  a|b', 'مجموعات وبدائل', 'Groups and alternatives'),
        R('.*?', 'كسول: أقل ما يمكن', 'Lazy: as little as possible')
      ]),
      G('الدوال', 'Functions', [
        R('re.search(p, s); re.fullmatch(p, s)', 'أول تطابق / النص كله', 'First match / whole text'),
        R('re.findall(p, s); re.finditer(p, s)', 'كل التطابقات', 'Every match'),
        R('re.sub(p, r"\\2-\\1", s); re.sub(p, func, s)', 'استبدال', 'Replace'),
        R('re.split(r"\\s*[,;]\\s*", s)', 'تقسيم بنمط', 'Split by a pattern'),
        R('re.I  re.M  re.S  re.X', 'flags', 'Flags')
      ]),
      G('أنماط جاهزة', 'Ready patterns', [
        R('\\b01[0125]\\d{8}\\b', 'جوال مصري', 'Egyptian mobile'),
        R('[\\w.+-]+@[\\w-]+\\.[\\w.-]+', 'إيميل', 'Email'),
        R('\\b\\d{4}-\\d{2}-\\d{2}\\b', 'تاريخ ISO', 'ISO date'),
        R('\\d{1,3}(?:,\\d{3})*(?:\\.\\d+)?', 'رقم بفواصل', 'A number with separators'),
        R('[\\u064B-\\u0652]', 'التشكيل العربي', 'Arabic diacritics')
      ])
    ]),
    S('web', 'الويب والـ APIs', 'The web and APIs', 'requests وBeautiful Soup وPlaywright وFastAPI.', 'requests, Beautiful Soup, Playwright and FastAPI.', [
      G('requests', 'requests', [
        R('r = requests.get(url, params={…}, headers={…}, timeout=10)', 'GET بأمان', 'A safe GET'),
        R('r.raise_for_status(); r.json(); r.status_code', 'الرد', 'The response'),
        R('requests.post(url, json=data, timeout=10)', 'POST بـ JSON', 'POST with JSON'),
        R('s = requests.Session(); s.headers["Authorization"] = f"Bearer {token}"', 'Session بمفتاح', 'A Session with a key'),
        R('HTTPAdapter(max_retries=Retry(total=5, backoff_factor=1, status_forcelist=[429, 503]))', 'إعادة محاولة', 'Retries')
      ]),
      G('الـ status codes', 'Status codes', [
        R('200 201 204', 'نجح', 'Success'),
        R('400 401 403 404 409 422', 'خطأ في الطلب أو الصلاحية', 'A request or permission problem'),
        R('429', 'طلبات كثيرة: انتظر Retry-After', 'Too many: wait for Retry-After'),
        R('500 502 503 504', 'الخادم: أعد المحاولة لاحقاً', 'The server: retry later')
      ]),
      G('Scraping', 'Scraping', [
        R('RobotFileParser(url + "/robots.txt").can_fetch(agent, url)', 'هل هو مسموح؟', 'Allowed?'),
        R('soup = BeautifulSoup(html, "html.parser")', 'تحليل HTML', 'Parse HTML'),
        R('soup.select(".item"); el.select_one("h3 a")', 'CSS selectors', 'CSS selectors'),
        R('el.get_text(strip=True); el["href"]; urljoin(page, href)', 'نص وروابط', 'Text and links'),
        R('page.goto(url); page.wait_for_selector(".x"); page.locator(".x")', 'Playwright', 'Playwright')
      ]),
      G('FastAPI', 'FastAPI', [
        R('@app.get("/items/{id}")  def f(id: int, q: str = ""):', 'path وquery', 'Path and query'),
        R('class ItemIn(BaseModel): qty: int = Field(gt=0)', 'تحقق بـ Pydantic', 'Validation with Pydantic'),
        R('raise HTTPException(404, "not found")', 'خطأ HTTP', 'An HTTP error'),
        R('FastAPI(dependencies=[Depends(require_key)])', 'حماية بمفتاح', 'Key protection'),
        R('fastapi dev main.py      → /docs', 'تشغيل وتوثيق', 'Run and docs')
      ])
    ]),
    S('pandas', 'pandas', 'pandas', 'قراءة وفلترة وتنظيف وتجميع وتصدير.', 'Reading, filtering, cleaning, grouping and exporting.', [
      G('قراءة وفحص', 'Read and inspect', [
        R('df = pd.read_csv(p, parse_dates=["day"])', 'قراءة CSV', 'Read a CSV'),
        R('pd.read_excel(p, sheet_name="Sales")', 'قراءة Excel', 'Read Excel'),
        R('df.head(); df.info(); df.describe(); df.shape', 'فحص', 'Inspect'),
        R('df["col"].value_counts(); df["col"].unique()', 'القيم', 'Values')
      ]),
      G('اختيار وفلترة', 'Select and filter', [
        R('df[["a", "b"]]; df.loc[i, "a"]; df.iloc[0:3]', 'اختيار', 'Select'),
        R('df[(df.qty > 3) & (df.city == "Cairo")]', 'فلترة بشروط', 'Filter with conditions'),
        R('df[df.city.isin(["Cairo", "Giza"])]; df.query("qty > 3")', 'isin وquery', 'isin and query'),
        R('df.sort_values("revenue", ascending=False); df.nlargest(5, "revenue")', 'ترتيب', 'Sort'),
        R('df.assign(revenue=lambda d: d.qty * d.price)', 'عمود جديد', 'A new column')
      ]),
      G('تنظيف', 'Clean', [
        R('df.isna().sum(); df.fillna({"city": "unknown"}); df.dropna(subset=["price"])', 'الناقص', 'Gaps'),
        R('pd.to_numeric(s, errors="coerce"); pd.to_datetime(s, errors="coerce")', 'أنواع', 'Types'),
        R('df.drop_duplicates(subset=["email"])', 'مكرر', 'Duplicates'),
        R('df.col.str.strip().str.lower(); df.day.dt.month', '.str و.dt', '.str and .dt')
      ]),
      G('تجميع ودمج وتصدير', 'Group, merge and export', [
        R('df.groupby("branch").agg(n=("qty", "size"), rev=("revenue", "sum"))', 'تجميع', 'Group'),
        R('pd.pivot_table(df, index="branch", columns="month", values="revenue", aggfunc="sum")', 'pivot', 'Pivot'),
        R('df.set_index("day").resample("MS")["revenue"].sum()', 'بالشهر', 'By month'),
        R('pd.merge(a, b, on="id", how="left", validate="many_to_one")', 'دمج', 'Merge'),
        R('df.to_csv(p, index=False, encoding="utf-8-sig"); df.to_excel(w, sheet_name="S")', 'تصدير', 'Export'),
        R('df.to_json(orient="records", force_ascii=False)', 'JSON للوحة', 'JSON for a dashboard')
      ])
    ]),
    S('sql', 'SQL وsqlite3', 'SQL and sqlite3', 'الاستعلامات والتجميع والربط وPython بأمان.', 'Queries, grouping, joins and Python safely.', [
      G('الاستعلامات', 'Queries', [
        R('SELECT name, city FROM customers WHERE city = \'Cairo\' ORDER BY name LIMIT 10;', 'اختيار بشرط', 'Select with a condition'),
        R('WHERE total BETWEEN 100 AND 500 AND status IN (\'paid\', \'new\')', 'شروط', 'Conditions'),
        R('WHERE name LIKE \'%Pro%\'   ·   WHERE phone IS NULL', 'بحث وناقص', 'Search and missing'),
        R('UPDATE t SET status = \'paid\' WHERE id = 4;   DELETE FROM t WHERE …;', 'تعديل ومسح (ولا تنسَ WHERE)', 'Change and delete (never forget WHERE)')
      ]),
      G('التجميع والربط', 'Grouping and joins', [
        R('SELECT status, COUNT(*), SUM(total) FROM orders GROUP BY status HAVING SUM(total) > 1000;', 'تجميع', 'Grouping'),
        R('FROM orders o JOIN customers c ON c.id = o.customer_id', 'JOIN', 'JOIN'),
        R('LEFT JOIN orders o ON … WHERE o.id IS NULL', 'ما ليس له مقابل', 'Rows with no match'),
        R('WITH paid AS (SELECT …) SELECT … FROM paid;', 'خطوات بأسماء', 'Named steps'),
        R('strftime(\'%Y-%m\', day)', 'الشهر من تاريخ', 'The month from a date')
      ]),
      G('Python', 'Python', [
        R('db = sqlite3.connect("shop.db"); db.row_factory = sqlite3.Row', 'اتصال وصفوف بالأسماء', 'Connect, rows by name'),
        R('db.execute("SELECT … WHERE id = ?", (oid,))', 'parameters ضد injection', 'Parameters against injection'),
        R('with db: db.executemany("INSERT … VALUES (?, ?)", rows)', 'transaction ودفعة', 'A transaction and a batch'),
        R('INSERT … ON CONFLICT(email) DO UPDATE SET name = excluded.name', 'upsert', 'Upsert'),
        R('CREATE INDEX idx_orders_customer ON orders(customer_id);', 'سرعة البحث', 'Faster lookups')
      ])
    ]),
    S('front', 'HTML وCSS وJavaScript', 'HTML, CSS and JavaScript', 'الهيكل والتنسيق والـ DOM والأحداث وfetch.', 'Structure, styling, the DOM, events and fetch.', [
      G('HTML', 'HTML', [
        R('<!doctype html><html lang="ar" dir="rtl">', 'بداية الصفحة', 'The page start'),
        R('<meta name="viewport" content="width=device-width, initial-scale=1">', 'الموبايل', 'Phones'),
        R('<header> <nav> <main> <section> <article> <footer>', 'tags لها معنى', 'Meaningful tags'),
        R('<img src="a.png" alt="description">', 'صورة بوصف', 'An image with a description'),
        R('<label for="e">Email</label><input id="e" name="email" type="email" required>', 'حقل نموذج', 'A form field')
      ]),
      G('CSS', 'CSS', [
        R('.card { padding: 16px; border-radius: 12px; }   #total { }   a:hover { }', 'selectors', 'Selectors'),
        R('* { box-sizing: border-box; }', 'العرض يشمل الـ padding', 'Width includes padding'),
        R('display: flex; gap: 12px; justify-content: space-between; flex-wrap: wrap;', 'flexbox', 'Flexbox'),
        R('display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));', 'grid متجاوب', 'A responsive grid'),
        R('@media (min-width: 700px) { … }', 'شاشات أكبر', 'Bigger screens'),
        R('margin-inline-start; padding-inline-end; text-align: start;', 'العربية والإنجليزية بالـ CSS نفسها', 'Arabic and English with one CSS')
      ]),
      G('JavaScript', 'JavaScript', [
        R('const x = 1; let y = 2;   `Total: ${t}`;   a === b', 'أساسيات', 'Basics'),
        R('arr.map(x => x * 2).filter(x => x > 2).reduce((s, x) => s + x, 0)', 'arrays', 'Arrays'),
        R('const { name, city = "Cairo" } = obj;  { ...obj, paid: true }', 'فك وspread', 'Destructure and spread'),
        R('obj.customer?.phone ?? "none"', 'قراءة آمنة', 'Safe reads'),
        R('document.querySelector("#t").textContent = name;', 'DOM بأمان', 'The DOM, safely'),
        R('btn.addEventListener("click", e => { … });', 'حدث', 'An event'),
        R('const r = await fetch(url); if (!r.ok) throw …; const d = await r.json();', 'fetch', 'fetch')
      ])
    ]),
    S('tools', 'الأدوات والنشر', 'Tools and deployment', 'البيئات والجودة وGit وDocker وCI.', 'Environments, quality, Git, Docker and CI.', [
      G('البيئة والحزم', 'Environment and packages', [
        R('python -m venv .venv  →  .venv\\Scripts\\Activate.ps1  |  source .venv/bin/activate', 'بيئة افتراضية', 'A virtual environment'),
        R('python -m pip install -r requirements.txt; pip freeze > requirements.txt', 'الحزم', 'Packages'),
        R('uv init; uv add requests; uv run main.py', 'uv', 'uv'),
        R('load_dotenv(); os.environ["API_KEY"]', 'الأسرار من .env', 'Secrets from .env')
      ]),
      G('الجودة', 'Quality', [
        R('pytest -q; pytest -k phone -x; pytest --cov=app', 'اختبارات', 'Tests'),
        R('@pytest.mark.parametrize("a, b", [(1, 2)])', 'حالات كثيرة', 'Many cases'),
        R('ruff check . --fix; ruff format .', 'فحص وتنسيق', 'Lint and format'),
        R('mypy app/', 'الأنواع', 'Types'),
        R('pre-commit install', 'فحص قبل كل commit', 'Checks before each commit')
      ]),
      G('Git', 'Git', [
        R('git status; git add -p; git commit -m "…"; git push', 'اليومي', 'Day to day'),
        R('git switch -c feature/x; git merge feature/x', 'فروع', 'Branches'),
        R('git log --oneline -10; git diff', 'التاريخ والفرق', 'History and changes')
      ]),
      G('Docker والنشر', 'Docker and deployment', [
        R('docker build -t app:1.0 .; docker run -d -p 8000:8000 --env-file .env app:1.0', 'image وcontainer', 'Image and container'),
        R('docker compose up -d; docker compose logs -f api; docker compose down', 'compose', 'compose'),
        R('docker compose exec -T postgres pg_dump -U n8n n8n | gzip > backup.sql.gz', 'نسخة احتياطية', 'A backup'),
        R('.github/workflows/ci.yml   on: [push, pull_request]', 'CI', 'CI')
      ])
    ])
];
SECTIONS.extend('sheets', 'sheets', { items: SHEETS.map(function(x){ x.id = 'py-' + x.id; x.track = 'python'; return x; }) });
})();
