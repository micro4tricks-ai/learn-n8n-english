// Sections of modules.html: topics shared by the journeys (type «module», assets/js/modules.js).
// Every example with `run` was run when it was written and `out` is what it printed: py, node, sql (SQLite).
// Check them again with: node tools/check_modules.js [--docker]
// Regex and SQL are here; Docker and Git in modules-ops.js; freelancing in modules-work.js.
SECTIONS.add({
  page: 'modules', id: 'regex', order: 1, kind: 'ls', type: 'module',
  title: { ar: 'التعبيرات النمطية (Regex)', en: 'Regular expressions (Regex)' },
  nav: 'Regex',
  desc: { ar: 'نمط يصف شكل النص، فتبحث به أو تستخرج منه أو تغيّره. الفكرة نفسها في `Python` و`JavaScript` و`n8n` مع فروق صغيرة.', en: 'A pattern that describes the shape of text, so you can find it, extract it or change it. The idea is the same in `Python`, `JavaScript` and `n8n`, with small differences.' },
  items: [
    { t: { ar: 'الرموز الأساسية', en: 'The basic symbols' },
      body: { ar: '- `\\d` رقم، `\\w` حرف أو رقم أو `_`، `\\s` مسافة، و`.` أي حرف ما عدا سطراً جديداً.\n- `+` مرة أو أكثر، `*` صفر أو أكثر، `?` صفر أو مرة، `{4}` أربع مرات بالضبط.\n- `[abc]` حرف واحد من هذه، `^` بداية النص، `$` نهايته.\n\nفي `Python` اكتب النمط كـ raw string: `r"..."` لكي تصل الـ `\\` إلى الـ regex كما هي.', en: '- `\\d` a digit, `\\w` a letter, digit or `_`, `\\s` whitespace, and `.` any character except a newline.\n- `+` one or more, `*` zero or more, `?` zero or one, `{4}` exactly four.\n- `[abc]` one of these characters, `^` the start of the text, `$` its end.\n\nIn `Python` write the pattern as a raw string, `r"..."`, so every `\\` reaches the regex unchanged.' },
      ex: [{ run: 'py', code: String.raw`import re

text = "Order 2041 shipped on 2026-03-15 to Cairo"
print(re.findall(r"\d+", text))
print(re.search(r"\d{4}-\d{2}-\d{2}", text).group())`, out: "['2041', '2026', '03', '15']\n2026-03-15" }] },
    { t: { ar: 'المجموعات', en: 'Groups' },
      body: { ar: 'القوسان `( )` ينشئان **group** تستطيع أخذها وحدها، و`(?P<name>…)` تعطيها اسماً. و`(?:…)` تجمّع دون أن تحفظ. انتبه: `re.search` تعيد `None` إذا لم تجد شيئاً.', en: 'Parentheses `( )` make a **group** you can read on its own, and `(?P<name>…)` names it. `(?:…)` groups without capturing. Note that `re.search` returns `None` when nothing matches.' },
      ex: [{ run: 'py', code: String.raw`import re

m = re.search(r"(?P<user>[\w.+-]+)@(?P<domain>[\w-]+(?:\.[\w-]+)+)",
              "Contact: sara.ali@example.com, thanks")
print(m.group("user"))
print(m.group("domain"))
print(re.search(r"\d+", "no numbers here"))`, out: 'sara.ali\nexample.com\nNone' }] },
    { t: { ar: 'الاستبدال والتحقق', en: 'Replacing and validating' },
      body: { ar: '`re.sub` تبدّل كل التطابقات، و`\\1` معناها «ما التقطته المجموعة الأولى». للتحقق من قيمة كاملة استخدم `re.fullmatch` لا `re.search`.', en: '`re.sub` replaces every match, and `\\1` means «what the first group captured». To validate a whole value use `re.fullmatch`, not `re.search`.' },
      ex: [{ run: 'py', code: String.raw`import re

print(re.sub(r"\s+", " ", "  too    many\t spaces  ").strip())
print(re.sub(r"(\d{4})-(\d{2})-(\d{2})", r"\3/\2/\1", "2026-03-15"))
print(bool(re.search(r"\d{5}", "123456")), bool(re.fullmatch(r"\d{5}", "123456")))`, out: 'too many spaces\n15/03/2026\nTrue False' }] },
    { t: { ar: 'في JavaScript وn8n', en: 'In JavaScript and n8n' },
      body: { ar: 'يُكتب النمط بين `/ /`، والـ flag `g` تعني «كل التطابقات» و`i` تعني تجاهل حالة الحروف. المجموعة المسمّاة هنا `(?<name>…)` دون `P`. هذا ما ستكتبه في `Code node`.', en: 'The pattern goes between `/ /`; the `g` flag means «every match» and `i` ignores letter case. A named group here is `(?<name>…)`, without the `P`. This is what you write in a `Code node`.' },
      ex: [{ run: 'node', code: String.raw`const text = "SKU: AB-104, SKU: CD-77";
const found = [...text.matchAll(/(?<code>[A-Z]{2}-\d+)/g)];
console.log(found.map(m => m.groups.code));
console.log("a.b.c".replace(/\./g, "/"));`, out: "[ 'AB-104', 'CD-77' ]\na/b/c" }] }
  ],
  mistakes: [
    { t: { ar: 'النمط الجشع', en: 'Greedy matching' },
      body: { ar: '`+` و`*` تأخذان أكبر جزء ممكن. أضف `?` بعدهما لكي تأخذا أصغر جزء.', en: '`+` and `*` take as much as they can. Add `?` after them to take as little as possible.' },
      ex: [{ run: 'py', code: String.raw`import re

html = "<b>one</b> and <b>two</b>"
print(re.findall(r"<b>.*</b>", html))
print(re.findall(r"<b>.*?</b>", html))`, out: "['<b>one</b> and <b>two</b>']\n['<b>one</b>', '<b>two</b>']" }] },
    { t: { ar: 'نسيان تهريب النقطة', en: 'Forgetting to escape the dot' },
      body: { ar: '`.` دون `\\` معناها «أي حرف»، لا نقطة.', en: 'A `.` without `\\` means «any character», not a dot.' },
      ex: [{ run: 'py', code: String.raw`import re

print(bool(re.fullmatch(r"example.com", "exampleXcom")))
print(bool(re.fullmatch(r"example\.com", "exampleXcom")))`, out: 'True\nFalse' }] },
    { t: { ar: 'التكرار المتداخل', en: 'Nested repetition' },
      body: { ar: 'نمط مثل `(a+)+$` قد يستغرق وقتاً طويلاً جداً على نص غير مطابق (اسمه ReDoS). لا تكرر مجموعة داخلها تكرار على نفس الحروف، وحدد طول المدخلات القادمة من المستخدم.', en: 'A pattern like `(a+)+$` can take a very long time on text that does not match (called ReDoS). Do not repeat a group that itself repeats the same characters, and limit the length of user input.' } },
    { t: { ar: 'استخدامه في غير موضعه', en: 'Using it for the wrong job' },
      body: { ar: 'إذا كان النص `JSON` أو `HTML` أو `CSV` فاستخدم الـ parser الخاص به. والبريد: النمط يتأكد من الشكل فقط، لا من أن العنوان موجود.', en: 'For `JSON`, `HTML` or `CSV` use its parser. And for email, a pattern only checks the shape, not that the address exists.' } }
  ],
  tasks: [
    { q: { ar: 'استخرج كل الأسعار من `"Pen EGP 15, bag EGP 1,250, cap EGP 90"` كأرقام صحيحة.', en: 'Extract every price from `"Pen EGP 15, bag EGP 1,250, cap EGP 90"` as integers.' },
      ex: [{ run: 'py', code: String.raw`import re

text = "Pen EGP 15, bag EGP 1,250, cap EGP 90"
print([int(p.replace(",", "")) for p in re.findall(r"EGP (\d+(?:,\d{3})*)", text)])`, out: '[15, 1250, 90]' }] },
    { q: { ar: 'تأكد من أن رقم محمول مصرياً 11 رقماً ويبدأ بـ `010` أو `011` أو `012` أو `015`.', en: 'Check that an Egyptian mobile number has 11 digits and starts with `010`, `011`, `012` or `015`.' },
      ex: [{ run: 'py', code: String.raw`import re

for n in ["01012345678", "01312345678", "0101234567"]:
    print(n, bool(re.fullmatch(r"01[0125]\d{8}", n)))`, out: '01012345678 True\n01312345678 False\n0101234567 False' }] },
    { q: { ar: 'أخفِ كل أرقام `1234567890123456` ما عدا آخر 4.', en: 'Hide every digit of `1234567890123456` except the last 4.' },
      a: { ar: '`(?=\\d{4})` اسمها lookahead: تتأكد من وجود 4 أرقام بعد الحرف دون أن تأخذها.', en: '`(?=\\d{4})` is a lookahead: it checks that 4 digits follow without consuming them.' },
      ex: [{ run: 'py', code: String.raw`import re

print(re.sub(r"\d(?=\d{4})", "*", "1234567890123456"))`, out: '************3456' }] }
  ],
  weeks: [['n8n', 10, 1], ['python', 10, 1], ['js', 20, 1]],
  links: [
    { t: 'Python: Regular expression HOWTO', url: 'https://docs.python.org/3/howto/regex.html' },
    { t: 'Python: re', url: 'https://docs.python.org/3/library/re.html' },
    { t: 'MDN: Regular expressions', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions' }
  ]
});

(function(){
  // the tables every SQL example on this page starts from
  var SETUP = String.raw`CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY,
                     customer_id INTEGER NOT NULL REFERENCES customers(id),
                     total INTEGER NOT NULL);
INSERT INTO customers VALUES (1, 'Mona', 'Cairo'), (2, 'Omar', 'Giza'), (3, 'Sara', NULL);
INSERT INTO orders VALUES (1, 1, 300), (2, 1, 150), (3, 2, 500);`;
  window.MODULES_SQL_SETUP = SETUP;
  function sql(query, out){ return { run: 'sql', code: query, out: out }; }

  SECTIONS.add({
    page: 'modules', id: 'sql', order: 2, kind: 'ls', type: 'module',
    title: { ar: 'قواعد البيانات بلغة SQL', en: 'Databases with SQL' },
    nav: 'SQL',
    desc: { ar: 'اللغة التي تسأل بها قاعدة البيانات. الأمثلة هنا على `SQLite`، والأساسيات نفسها في `PostgreSQL`.', en: 'The language you ask a database with. The examples use `SQLite`; the basics are the same in `PostgreSQL`.' },
    items: [
      { t: { ar: 'الجداول وSELECT', en: 'Tables and SELECT' },
        body: { ar: 'الجدول صفوف وأعمدة، و`PRIMARY KEY` يميّز كل صف. ابدأ بهذين الجدولين (كل أمثلة القسم عليهما)، وتستطيع تشغيلهما في صفحة المعمل. `WHERE` تفلتر، و`ORDER BY` ترتب، و`LIMIT` تحدد العدد. النواتج مكتوبة وفاصل الأعمدة `|`.', en: 'A table has rows and columns, and a `PRIMARY KEY` identifies each row. Start with these two tables (every example in this section uses them); you can run them on the Lab page. `WHERE` filters, `ORDER BY` sorts and `LIMIT` caps the count. Output columns are separated by `|`.' },
        ex: [{ run: 'sql', code: SETUP }, sql(`SELECT name, city FROM customers WHERE city = 'Cairo';`, 'Mona|Cairo'), sql(`SELECT id, total FROM orders ORDER BY total DESC LIMIT 2;`, '3|500\n1|300')] },
      { t: { ar: 'ربط الجداول بـ JOIN', en: 'Joining tables with JOIN' },
        body: { ar: '`JOIN` تعيد الصفوف التي لها مقابل في الجدولين. `LEFT JOIN` تُبقي كل صفوف الجدول الأيسر حتى لو لم يكن لها مقابل، وتكون قيم الآخر `NULL`.', en: '`JOIN` returns the rows that match in both tables. `LEFT JOIN` keeps every row of the left table even without a match, and the other side is `NULL`.' },
        ex: [sql(`SELECT c.name, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
ORDER BY c.id, o.id;`, 'Mona|300\nMona|150\nOmar|500\nSara|NULL')] },
      { t: { ar: 'التجميع', en: 'Aggregation' },
        body: { ar: '`COUNT` و`SUM` و`AVG` مع `GROUP BY` تُخرج رقماً لكل مجموعة. `WHERE` تفلتر الصفوف قبل التجميع، و`HAVING` تفلتر المجموعات بعده.', en: '`COUNT`, `SUM` and `AVG` with `GROUP BY` give one number per group. `WHERE` filters rows before grouping, `HAVING` filters groups after it.' },
        ex: [sql(`SELECT c.name, COUNT(o.id), SUM(o.total)
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id
HAVING SUM(o.total) > 400
ORDER BY SUM(o.total) DESC;`, 'Omar|1|500\nMona|2|450')] },
      { t: { ar: 'الاستعلام من الكود بأمان', en: 'Querying safely from code' },
        body: { ar: 'لا تلصق قيمة قادمة من المستخدم داخل نص الاستعلام. استخدم `?` وأرسل القيمة وحدها، فتُعامل كبيانات لا كأوامر.', en: 'Never paste a value from a user into the query text. Use `?` and pass the value separately, so it is treated as data, not as commands.' },
        ex: [{ run: 'py', code: String.raw`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE users (name TEXT)")
db.execute("INSERT INTO users VALUES ('Mona'), ('Omar')")

typed = "x' OR '1'='1"
unsafe = f"SELECT name FROM users WHERE name = '{typed}'"
print("unsafe:", db.execute(unsafe).fetchall())
print("safe:  ", db.execute("SELECT name FROM users WHERE name = ?", (typed,)).fetchall())`, out: "unsafe: [('Mona',), ('Omar',)]\nsafe:   []" }] },
      { t: { ar: 'المعاملات (Transactions)', en: 'Transactions' },
        body: { ar: 'مجموعة أوامر إما أن تُنفَّذ كلها وإما ألا يُنفَّذ أي منها. في `Python`، `with db:` تنفّذ `commit` إذا تم كل شيء و`rollback` إذا حدث خطأ.', en: 'A group of statements that all happen or none do. In `Python`, `with db:` commits when all is well and rolls back on an error.' },
        ex: [{ run: 'py', code: String.raw`import sqlite3

db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE acc (name TEXT, money INTEGER CHECK (money >= 0))")
db.execute("INSERT INTO acc VALUES ('a', 100), ('b', 0)")
db.commit()

try:
    with db:
        db.execute("UPDATE acc SET money = money + 150 WHERE name = 'b'")
        db.execute("UPDATE acc SET money = money - 150 WHERE name = 'a'")
except sqlite3.IntegrityError:
    print("transfer refused")
print(db.execute("SELECT * FROM acc").fetchall())`, out: "transfer refused\n[('a', 100), ('b', 0)]" }] }
    ],
    mistakes: [
      { t: { ar: 'تنفيذ UPDATE أو DELETE دون WHERE', en: 'UPDATE or DELETE without WHERE' },
        body: { ar: 'سيغيّر أو يمسح **كل** الصفوف. جرّب الشرط نفسه بـ `SELECT` أولاً، واحتفظ بنسخة احتياطية.', en: 'It changes or deletes **every** row. Try the same condition with `SELECT` first, and keep a backup.' } },
      { t: { ar: 'المقارنة بـ NULL', en: 'Comparing with NULL' },
        body: { ar: '`= NULL` لا تطابق أبداً. استخدم `IS NULL`.', en: '`= NULL` never matches. Use `IS NULL`.' },
        ex: [sql(`SELECT COUNT(*) FROM customers WHERE city = NULL;
SELECT COUNT(*) FROM customers WHERE city IS NULL;`, '0\n1')] },
      { t: { ar: 'شرط في WHERE يُبطل LEFT JOIN', en: 'A WHERE condition that undoes a LEFT JOIN' },
        body: { ar: 'شرط على الجدول الأيمن في `WHERE` يحذف الصفوف التي قيمها `NULL`. ضعه في `ON`.', en: 'A condition on the right table in `WHERE` removes the `NULL` rows. Put it in `ON`.' },
        ex: [sql(`SELECT COUNT(*) FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.total > 200;
SELECT COUNT(*) FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.total > 200;`, '2\n3')] },
      { t: { ar: 'المفاتيح الأجنبية في SQLite', en: 'Foreign keys in SQLite' },
        body: { ar: 'في `SQLite` فحص `REFERENCES` مغلق افتراضياً. فعّله في كل اتصال بـ `PRAGMA foreign_keys = ON;`.', en: 'In `SQLite` the `REFERENCES` check is off by default. Turn it on for each connection with `PRAGMA foreign_keys = ON;`.' } }
    ],
    tasks: [
      { q: { ar: 'اعرض اسم كل عميل ليس له أي طلب.', en: 'List the customers who have no orders.' },
        ex: [sql(`SELECT c.name FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;`, 'Sara')] },
      { q: { ar: 'اعرض إجمالي المبيعات لكل مدينة، وإذا كانت المدينة فارغة فاكتب `unknown`، والأكبر أولاً، والعميل الذي ليس له طلبات يُحسب 0.', en: 'Show total sales per city, write `unknown` for an empty city, largest first. Count customers with no orders as 0.' },
        ex: [sql(`SELECT COALESCE(c.city, 'unknown'), COALESCE(SUM(o.total), 0) AS sales
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.city
ORDER BY sales DESC;`, 'Giza|500\nCairo|450\nunknown|0')] },
      { q: { ar: 'اعرض أكبر طلب لكل عميل لديه طلبات: الاسم وقيمة الطلب.', en: 'Show the largest order of each customer who has orders: name and amount.' },
        ex: [sql(`SELECT c.name, MAX(o.total)
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.id
ORDER BY c.id;`, 'Mona|300\nOmar|500')] }
    ],
    weeks: [['n8n', 13, 1], ['python', 18, 1], ['python', 30, 1], ['js', 33, 1]],
    links: [
      { t: 'SQLite: SELECT', url: 'https://www.sqlite.org/lang_select.html' },
      { t: 'SQLite: Foreign keys', url: 'https://www.sqlite.org/foreignkeys.html' },
      { t: 'PostgreSQL: Joins between tables', url: 'https://www.postgresql.org/docs/current/tutorial-join.html' },
      { t: 'Python: sqlite3', url: 'https://docs.python.org/3/library/sqlite3.html' }
    ]
  });
})();
