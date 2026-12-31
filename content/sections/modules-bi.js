// modules.html: the shape of data for reports: grain, facts, dimensions, history, words, Excel and dashboards
// (type «module», assets/js/modules.js). One small shop is used in every SQL example.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }

var SETUP = R`CREATE TABLE shop(shop_key INTEGER PRIMARY KEY, shop TEXT, city TEXT);
CREATE TABLE product(product_key INTEGER PRIMARY KEY, product TEXT, category TEXT);
CREATE TABLE sales(day TEXT, shop_key INT, product_key INT, order_no INT, quantity INT, revenue INT, cost INT);
INSERT INTO shop VALUES (1, 'North', 'Riyadh'), (2, 'Sea', 'Jeddah');
INSERT INTO product VALUES (1, 'Bread', 'Bakery'), (2, 'Cake', 'Bakery'), (3, 'Juice', 'Drinks'), (-1, 'Unknown', 'Unknown');
INSERT INTO sales VALUES
  ('2026-03-01', 1,  1, 101, 10,  50,  20),
  ('2026-03-01', 1,  2, 101,  1,  80,  50),
  ('2026-03-01', 2,  3, 102,  4,  40,  10),
  ('2026-03-02', 1,  1, 103,  6,  30,  12),
  ('2026-03-02', 2, -1, 104,  1,  25,  25),
  ('2026-03-03', 2,  2, 105,  2, 160, 100);`;

SECTIONS.add({
  page: 'modules', id: 'bi', order: 14, kind: 'ls', type: 'module', sqlSetup: SETUP,
  title: T('شكل البيانات للتقارير', 'The shape of data for reports'),
  nav: T('بيانات التقارير', 'Data for reports'),
  desc: T('أغلب التقارير الخاطئة صحيحة الكود وخاطئة **الشكل**: صف لا أحد يعرف ما هو، وربط يخترع مالاً، ومتوسط لا يجوز جمعه، وماضٍ تغيّر وحده. متجر صغير واحد يعلّمك الطريقة كلها، ثم Excel و Power BI واللوحة التي لها سؤال واحد.',
    'Most wrong reports have correct code and a wrong **shape**: a row nobody can explain, a join that invents money, an average that may not be added, a past that changed by itself. One small shop teaches you the whole method, and then Excel, Power BI, and the dashboard with one question.'),
  items: [
    C(['ما هو الصف الواحد؟', 'What is one row?'],
      ['قبل أي مجموع أكمل هذه الجملة: «الصف الواحد هو … واحد لكل …». من لا يستطيع إكمالها لا يستطيع أن يثق بمجموع. هذا اسمه **grain**.\n\nفي جدول `sales`: الصف الواحد **منتج واحد في طلب واحد**. لذلك `COUNT(*)` ليس عدد الطلبات.\n\n- احفظ أدق مستوى تستطيعه. والملخص في جدول **آخر**، لا في الجدول نفسه.\n- صف «الإجمالي» بين صفوف التفاصيل يكسر الجدول كله.',
       'Before any total, finish this sentence: «one row is one … for each …». Whoever cannot finish it cannot trust a total. This is called the **grain**.\n\nIn the table `sales`, one row is **one product in one order**. So `COUNT(*)` is not the number of orders.\n\n- Keep the finest level you can. A summary goes in **another** table, not in the same one.\n- A «total» row among detail rows breaks the whole table.'],
      [{ run: 'sql', code: SETUP }, { run: 'sql', code: R`SELECT COUNT(*) AS rows_, COUNT(DISTINCT order_no) AS orders,
       COUNT(DISTINCT order_no || '/' || product_key) AS order_and_product
FROM sales;`, out: '6|5|6' }]),
    C(['أرقام تقطعها أوصاف: النجمة', 'Numbers cut by descriptions: the star'],
      ['التقرير دائماً جملة: «الإيراد **حسب** المدينة **حسب** الصنف». الرقم في جدول **الحقائق** (fact): طويل وضيق، مفاتيح وأرقام. وما بعد كل «حسب» في جدول **أبعاد** (dimension): قصير وعريض، كلمات.\n\nالحقائق في الوسط والأبعاد حولها: هذه **النجمة**.\n\nاختبار سريع: هل لجمع الرقم معنى؟ إذاً هو قياس. رقم الهاتف رقم، لكنه وصف. والسعر قد يكون الاثنين: سعر القائمة يصف المنتج، والسعر المدفوع يخص البيع.',
       'A report is always a sentence: «revenue **by** city **by** category». The number lives in a **fact** table: long and narrow, keys and numbers. What follows each «by» lives in a **dimension** table: short and wide, words.\n\nFacts in the middle and dimensions around them: that is the **star**.\n\nA quick test: does adding the number up make sense? Then it is a measure. A phone number is a number, but it is a description. A price can be both: the list price describes the product, the price paid belongs to the sale.'],
      [{ run: 'sql', code: R`SELECT s.city, p.category, SUM(f.revenue) AS revenue
FROM sales f
JOIN shop s    ON s.shop_key = f.shop_key
JOIN product p ON p.product_key = f.product_key
GROUP BY s.city, p.category
ORDER BY s.city, revenue DESC;`, out: 'Jeddah|Bakery|160\nJeddah|Drinks|40\nJeddah|Unknown|25\nRiyadh|Bakery|160' }]),
    C(['شكل للكتابة وشكل للقراءة', 'A shape for writing and a shape for reading'],
      ['| | البرنامج الذي يكتب | التقرير الذي يقرأ |\n|---|---|---|\n| الهدف | كل حقيقة في مكان واحد | روابط قليلة وكلمات واضحة |\n| الشكل | جداول كثيرة صغيرة (3NF) | نجمة |\n| التكرار | ممنوع: تعديل واحد يكفي | مقبول في الأبعاد |\n\nلذلك لا تبنِ التقارير فوق جداول البرنامج مباشرة. انسخها ليلاً إلى نجمة صغيرة **تجيب سؤالاً واحداً**، واجعل جدول العملاء وجدول الأيام مشتركين من اليوم الأول.\n\nوالجدول العريض الواحد مفيد لـ Excel أو لأداة ذكاء اصطناعي، بشرط أن **يُولّد** من النجمة، لا أن يكون الأصل.',
       '| | The program that writes | The report that reads |\n|---|---|---|\n| Aim | each fact in one place | few joins and plain words |\n| Shape | many small tables (3NF) | a star |\n| Repetition | forbidden: one change is enough | accepted in dimensions |\n\nSo do not build reports straight on the program’s tables. Copy them each night into a small star that **answers one question**, and share the customer table and the table of days from day one.\n\nOne wide table is useful for Excel or for an AI tool, provided that it is **generated** from the star and is not the original.']),
    C(['صف اسمه «غير معروف»', 'A row called «Unknown»'],
      ['الطلب 104 وصل دون منتج معروف. لو كان مفتاحه `NULL` لأسقطه الربط في صمت، ونقص المجموع دون رسالة. لذلك في كل بُعد صف `-1` اسمه Unknown: البيع يبقى في المجموع، و**يراه الناس** فيصلحه أحد.\n\nوالمفتاح نفسه رقم بلا معنى يصدره المستودع (**surrogate key**)، لا رمز المنتج من البرنامج. الرموز يُعاد استعمالها، والأنظمة تُدمج، وقد تحتاج نسختين للعميل نفسه.\n\nو«غير معروف»، و«لا يوجد»، و«لا ينطبق» ثلاثة أجوبة مختلفة. لا تدمجها.',
       'Order 104 arrived without a known product. If its key were `NULL`, the join would drop it in silence and the total would shrink with no message. So every dimension has a row `-1` called Unknown: the sale stays in the total, and **people see it**, so somebody repairs it.\n\nThe key itself is a meaningless number issued by the warehouse (a **surrogate key**), not the product code from the program. Codes are used again, systems are merged, and you may need two versions of one customer.\n\n«Unknown», «none» and «does not apply» are three different answers. Do not merge them.'],
      [{ run: 'sql', code: R`WITH raw AS (SELECT revenue, NULLIF(product_key, -1) AS product_key FROM sales)   -- as it came from the source
SELECT (SELECT SUM(revenue) FROM raw)                                          AS truth,
       (SELECT SUM(revenue) FROM raw JOIN product USING (product_key))         AS lost_by_the_join,
       (SELECT SUM(f.revenue) FROM sales f JOIN product USING (product_key))   AS with_unknown_row;`, out: '385|360|385' }]),
    C(['ربط يخترع المال', 'A join that invents money'],
      ['عميل له طلبان وثلاث شكاوى. لو ربطت الجدولين به تكرر كل طلب ثلاث مرات. لا رسالة خطأ، والإيراد أكبر. وعميل بلا شكاوى يختفي.\n\n**القاعدة:** اجمع كل جدول حقائق وحده إلى المستوى المشترك (صف لكل عميل)، **ثم** اربط. وقارن المجموع قبل الربط وبعده، دائماً.\n\nعلاقات Power BI تحميك من هذا في الغالب. لكن SQL الذي تكتبه بيدك، وعملية Merge في Power Query، لا يحميانك.',
       'A customer has two orders and three complaints. If you join both tables to the customer, every order repeats three times. No error message, and the revenue is larger. And a customer without complaints disappears.\n\n**The rule:** bring each fact table by itself to the shared level (one row per customer), **then** join. And compare the total before and after the join, always.\n\nRelationships in Power BI mostly protect you from this. SQL that you write by hand, and Merge in Power Query, do not.'],
      [{ run: 'sql', code: R`CREATE TABLE orders(customer TEXT, amount INT);  INSERT INTO orders VALUES ('A', 10), ('A', 20), ('B', 50);
CREATE TABLE tickets(customer TEXT, id INT);     INSERT INTO tickets VALUES ('A', 1), ('A', 2), ('A', 3);

SELECT 'wrong' AS way, o.customer, SUM(amount) AS revenue, COUNT(*) AS tickets
FROM orders o JOIN tickets t ON t.customer = o.customer GROUP BY o.customer;

SELECT 'right' AS way, o.customer, o.revenue, COALESCE(t.n, 0) AS tickets
FROM (SELECT customer, SUM(amount) AS revenue FROM orders GROUP BY customer) o
LEFT JOIN (SELECT customer, COUNT(*) AS n FROM tickets GROUP BY customer) t ON t.customer = o.customer;`, out: 'wrong|A|90|6\nright|A|30|3\nright|B|50|0' }]),
    C(['هل يجوز جمع هذا الرقم؟', 'May this number be added?'],
      ['اسأل دائماً: أجمعه **عبر ماذا؟**\n\n| النوع | مثال | الجمع |\n|---|---|---|\n| يُجمع | الإيراد | عبر كل شيء |\n| يُجمع بعضه | المخزون، الرصيد | عبر الفروع نعم، عبر الأيام **لا** |\n| لا يُجمع | نسبة، متوسط، عدد عملاء مختلفين | أبداً |\n\n**القاعدة:** خزّن الأجزاء (الربح والإيراد)، واجمعها، و**اقسم في النهاية**. متوسط النسب يجعل بيعاً بمئة يزن مثل بيع بألف.\n\nولا تقلق إذا كان الإجمالي أصغر من مجموع الأشهر في «عدد العملاء»: العميل نفسه اشترى في شهرين.',
       'Always ask: add it **across what?**\n\n| Kind | Example | Adding |\n|---|---|---|\n| additive | revenue | across everything |\n| partly | stock, a balance | across shops yes, across days **no** |\n| never | a ratio, an average, a count of different customers | not at all |\n\n**The rule:** store the parts (profit and revenue), add them, and **divide last**. An average of ratios lets a sale of a hundred weigh as much as a sale of a thousand.\n\nAnd do not worry if the grand total is smaller than the sum of the months in «number of customers»: the same customer bought in two months.'],
      [{ run: 'sql', code: R`SELECT ROUND(AVG(100.0 * (revenue - cost) / revenue), 1)       AS average_of_ratios,
       ROUND(100.0 * SUM(revenue - cost) / SUM(revenue), 1)    AS true_margin
FROM sales;`, out: '45.0|43.6' },
       { run: 'sql', code: R`CREATE TABLE stock(day TEXT, shop TEXT, pieces INT);
INSERT INTO stock VALUES ('03-01','A',10), ('03-02','A',8), ('03-03','A',5), ('03-01','B',4), ('03-02','B',4), ('03-03','B',7);
SELECT SUM(pieces) AS meaningless,
       (SELECT SUM(pieces) FROM stock WHERE day = '03-03') AS now_in_stock,
       ROUND(1.0 * SUM(pieces) / COUNT(DISTINCT day), 1)   AS daily_average
FROM stock;`, out: '38|12|12.7' }]),
    C(['حالة الآن، أم ما حدث؟', 'The state now, or what happened?'],
      ['عمود `status` يقول كيف الأمور **الآن**، وينسى الطريق. وجدول الأحداث يقول **ماذا** حدث و**متى**. من الأحداث تبني الحالة، والعكس مستحيل.\n\nسؤال «كم طلباً شُحن في مارس؟» يحتاج أحداثاً: الطلب الذي شُحن ثم أُعيد حالته الآن `returned`.\n\nإذا كان برنامجك يحفظ الحالة فقط، فأضف جدول أحداث **اليوم**. الأسئلة ستأتي بعد سنة، ولن تستطيع أن تعود.',
       'A `status` column says how things are **now**, and forgets the road. A table of events says **what** happened and **when**. From events you can build the state; the reverse is impossible.\n\nThe question «how many orders were shipped in March?» needs events: an order that was shipped and then came back has the status `returned` today.\n\nIf your program keeps only the state, add a table of events **today**. The questions will come in a year, and you cannot go back.'],
      [{ run: 'sql', code: R`CREATE TABLE events(order_no INT, day TEXT, what TEXT);
INSERT INTO events VALUES (1,'03-01','placed'), (1,'03-02','shipped'), (1,'03-09','returned'),
                          (2,'03-04','placed'), (2,'03-05','shipped'), (3,'03-06','placed');
WITH state AS (SELECT order_no, what, MAX(day) FROM events GROUP BY order_no)
SELECT (SELECT COUNT(*) FROM state  WHERE what = 'shipped') AS by_status,
       (SELECT COUNT(*) FROM events WHERE what = 'shipped') AS by_events;`, out: '1|2' }]),
    C(['الماضي يحتفظ باسمه القديم', 'The past keeps its old label'],
      ['انتقل سائق من منطقة «شمال» إلى «جنوب» في أول مارس. هل تنتقل طرود فبراير معه؟ **هذا قرار**، لكل عمود، قبل البداية:\n\n- **استبدل** (type 1): لتصحيح خطأ إملائي.\n- **صف جديد بفترة** (type 2): إذا كان السؤال «حسب المنطقة **وقتها**».\n\nوللفترة قاعدة واحدة: **من (داخلة) إلى (خارجة)**. مع `BETWEEN` يُحسب يوم التغيير مرتين، كما ترى: المجموع 7 بدل 6. والصف الحالي ينتهي في `9999-12-31`، لا في `NULL`.',
       'A driver moved from «North» to «South» on the first of March. Do the February parcels move too? **That is a decision**, for each column, before you start:\n\n- **Overwrite** (type 1): to correct a spelling mistake.\n- **A new row with a period** (type 2): if the question is «by the zone **at that time**».\n\nThe period has one rule: **from (included) to (excluded)**. With `BETWEEN` the day of the change is counted twice, as you see: the total is 7 instead of 6. And the current row ends on `9999-12-31`, not on `NULL`.'],
      [{ run: 'sql', code: R`CREATE TABLE driver(key INT, code TEXT, zone TEXT, valid_from TEXT, valid_to TEXT);
INSERT INTO driver VALUES (1,'D7','North','2025-01-01','2026-03-01'), (2,'D7','South','2026-03-01','9999-12-31');
CREATE TABLE parcels(day TEXT, code TEXT, n INT);
INSERT INTO parcels VALUES ('2026-02-27','D7',2), ('2026-03-01','D7',1), ('2026-03-02','D7',3);

SELECT zone, SUM(n) FROM parcels p JOIN driver d ON d.code = p.code AND p.day >= valid_from AND p.day < valid_to GROUP BY zone;
SELECT 'with BETWEEN', SUM(n) FROM parcels p JOIN driver d ON d.code = p.code AND p.day BETWEEN valid_from AND valid_to;`, out: 'North|2\nSouth|4\nwith BETWEEN|7' }]),
    C(['الميزانية والمبيعات: مستويان مختلفان', 'Budget and sales: two different levels'],
      ['الميزانية لكل صنف في الشهر، والمبيعات لكل منتج في اليوم. هما جدولا حقائق، ويُقارنان عند **أخشن مستوى مشترك**: الصنف والشهر.\n\n- اجمع التفاصيل إلى أعلى. ولا توزّع الميزانية إلى أسفل إلا إذا كان لقاعدة التوزيع صاحب.\n- لا تبدأ من المبيعات: صنف له ميزانية وبلا مبيعات سيختفي، وهو أهم سطر في التقرير.\n\n`UNION ALL` ثم `GROUP BY` يحفظ الجانبين في كل قاعدة بيانات.',
       'The budget is per category per month; sales are per product per day. They are two fact tables, and they are compared at the **coarsest shared level**: category and month.\n\n- Add the detail up. Do not spread the budget down unless somebody owns the spreading rule.\n- Do not start from sales: a category with a budget and no sales would disappear, and it is the most important line of the report.\n\n`UNION ALL` followed by `GROUP BY` keeps both sides in every database.'],
      [{ run: 'sql', code: R`CREATE TABLE budget(category TEXT, amount INT);
INSERT INTO budget VALUES ('Bakery', 300), ('Drinks', 50), ('Gifts', 90);
SELECT category, SUM(b) AS budget, SUM(a) AS actual, SUM(a) - SUM(b) AS difference
FROM (SELECT category, amount AS b, 0 AS a FROM budget
      UNION ALL
      SELECT p.category, 0, f.revenue FROM sales f JOIN product p USING (product_key))
GROUP BY category ORDER BY category;`, out: 'Bakery|300|320|20\nDrinks|50|40|-10\nGifts|90|0|-90\nUnknown|0|25|25' }]),
    C(['أكثر من عملة', 'More than one currency'],
      ['مجموع ريالات ويورو رقم بلا معنى، ولن يخبرك أحد. احتفظ بثلاثة أشياء: المبلغ **الأصلي** وعملته، والمبلغ المحوّل، و**السعر المستعمل**.\n\nوجدول الأسعار فيه أيام ناقصة، فخذ آخر سعر **في ذلك اليوم أو قبله**. وإذا لم يوجد سعر فلا تكتب 0 ولا 1: اعرضه كمشكلة.\n\nوسعر يوم العملية لما حدث فعلاً، وسعر واحد ثابت لمقارنة السنوات دون ضجيج الصرف. اكتب على التقرير أيهما استعملت.',
       'A total of riyals and euros is a number without a meaning, and nobody will tell you. Keep three things: the **original** amount with its currency, the converted amount, and **the rate used**.\n\nA table of rates has missing days, so take the last rate **on that day or before it**. If there is no rate, do not write 0 or 1: show it as a problem.\n\nThe rate of the day for what really happened; one fixed rate for comparing years without the noise of exchange. Write on the report which one you used.'],
      [{ run: 'sql', code: R`CREATE TABLE rate(currency TEXT, day TEXT, sar REAL);      -- made-up rates
INSERT INTO rate VALUES ('SAR','2000-01-01',1), ('EUR','2026-01-05',4.0), ('EUR','2026-01-12',4.2);
CREATE TABLE invoice(id INT, day TEXT, amount REAL, currency TEXT);
INSERT INTO invoice VALUES (1,'2026-01-06',100,'SAR'), (2,'2026-01-10',50,'EUR'), (3,'2026-01-12',50,'EUR'), (4,'2026-01-02',10,'EUR');

WITH priced AS (SELECT i.*, (SELECT sar FROM rate r WHERE r.currency = i.currency AND r.day <= i.day ORDER BY r.day DESC LIMIT 1) AS used
                FROM invoice i)
SELECT id, amount, currency, used, amount * used AS sar FROM priced;`, out: '1|100.0|SAR|1.0|100.0\n2|50.0|EUR|4.0|200.0\n3|50.0|EUR|4.2|210.0\n4|10.0|EUR|NULL|NULL' }]),
    C(['فاتورة لها بائعان', 'One invoice, two sellers'],
      ['عندما تكون العلاقة كثير إلى كثير ضع **جدول جسر**: صف لكل زوج، ومعه الحصة. وقرر كتابةً:\n\n- كل بائع يأخذ المبلغ **كاملاً**؟ إذاً مجموع البائعين أكبر من الإيراد، ويقول التقرير ذلك.\n- أم **حصص** مجموعها 100%؟\n\nوللحصص فخ صغير: الهللة الأخيرة. نصف 10001 هللة ليس عدداً صحيحاً. اكتب قاعدة لمن يأخذ الباقي، وإلا لن يطابق التقرير الحسابات أبداً.',
       'When the relation is many to many, use a **bridge table**: one row per pair, with the share. And decide in writing:\n\n- Does each seller get the **full** amount? Then the sellers’ total is larger than revenue, and the report says so.\n- Or **shares** that add up to 100%?\n\nShares have a small trap: the last halala. Half of 10001 halalas is not a whole number. Write a rule for who takes the remainder; otherwise the report will never agree with the accounts.'],
      [{ run: 'py', code: R`invoices = {1: 10001, 2: 20000}                          # in halalas, always whole numbers
bridge = [(1, "Huda", 50), (1, "Omar", 50), (2, "Huda", 100)]

pay = {}
for number, amount in invoices.items():
    people = [(who, share) for n, who, share in bridge if n == number]
    parts = [amount * share // 100 for _, share in people]
    parts[0] += amount - sum(parts)                      # the written rule: the first seller takes the remainder
    for (who, _), part in zip(people, parts): pay[who] = pay.get(who, 0) + part
print(pay, "total", sum(pay.values()), "of", sum(invoices.values()))
print("counted in full for each:", sum(invoices[n] for n, *_ in bridge))`, out: '{\'Huda\': 25001, \'Omar\': 5000} total 30001 of 30001\ncounted in full for each: 40002' }]),
    C(['الكلمات قبل الأعمدة', 'Words before columns'],
      ['أغلب الخلاف على الأرقام خلاف على **الكلمات**. ثلاثة أمراض، ولكل منها علاج:\n\n- **كلمة بمعنيين** («عميل» عند المبيعات وعند المحاسبة): اسمان مختلفان.\n- **كلمة بلا حد** («متأخر»، «عميل كبير»): حد بالرقم، وله صاحب وتاريخ.\n- **لا نعرف**: احفظ المصدر ودرجة الثقة، ولا تملأ الفراغ بصفر.\n\nوالتعريف الجيد يقول ما هو الواحد منه، ولا يستعمل اسمه، ويذكر ما **لا** يدخل: «عميل نشط: من دفع فاتورة في آخر 90 يوماً، ولا يدخل الموظفون ولا الفواتير الملغاة».\n\nو«مورّد» و«عميل» **أدوار**، لا أشخاص. ضع الأشخاص والشركات في جدول، والأدوار بتواريخها في آخر، فتعرف أن المورّد هو العميل نفسه.',
       'Most quarrels over numbers are quarrels over **words**. Three illnesses, each with its cure:\n\n- **One word with two meanings** («customer» for sales and for accounting): two different names.\n- **A word with no edge** («late», «large customer»): a limit in figures, with an owner and a date.\n- **We do not know**: store the source and how sure you are, and do not fill the gap with zero.\n\nA good definition says what one of them is, does not use its own name, and says what does **not** count: «active customer: paid an invoice in the last 90 days; staff and cancelled invoices do not count».\n\n«Supplier» and «customer» are **roles**, not people. Put people and companies in one table and their roles, with dates, in another; then you know that the supplier is the same party as the customer.']),
    C(['العمود يُحسب مرة، والقياس يُحسب في كل خلية', 'A column is worked out once, a measure in every cell'],
      ['في Power BI وفي PivotTable الجملة نفسها «مجموع المبيعات» تعطي رقماً مختلفاً في كل خلية، لأن كل خلية تحمل **مرشحاتها**: هذه المدينة، وهذا الشهر. هذا اسمه filter context.\n\n- **عمود محسوب:** يُحسب لكل صف ويُخزَّن. للتجميع والفرز.\n- **قياس** (measure): يُحسب عند السؤال. لكل ما يُجمع أو يُقسم.\n\nونسبة الفرع من الكل تحتاج أن **تزيل** المرشح من المقام. هذا عمل `CALCULATE` في DAX، والمثال يفعله بأربعة أسطر من بايثون.',
       'In Power BI and in a PivotTable, the same words «total sales» give a different number in each cell, because each cell carries its own **filters**: this city, this month. That is called the filter context.\n\n- **A calculated column:** worked out for each row and stored. For grouping and slicing.\n- **A measure:** worked out when asked. For anything that is added or divided.\n\nA shop’s share of the whole needs you to **remove** the filter from the lower part of the fraction. That is the job of `CALCULATE` in DAX, and the example does it in a few lines of Python.'],
      [{ run: 'py', code: R`rows = [("North", 50), ("North", 80), ("Sea", 40), ("North", 30), ("Sea", 25), ("Sea", 160)]
def sales(shop=None): return sum(v for s, v in rows if shop in (None, s))        # one measure
def share(shop=None): return sales(shop) / sales()                               # the filter is removed below the line
for cell in ("North", "Sea", None): print(f"{cell or 'Total':6} {sales(cell):4} {share(cell):.0%}")`, out: 'North   160 42%\nSea     225 58%\nTotal   385 100%' },
       { code: R`-- the same two measures in DAX (Power BI, or Power Pivot in Excel)
Sales := SUM ( sales[revenue] )
Share := DIVIDE ( [Sales], CALCULATE ( [Sales], REMOVEFILTERS ( shop ) ) )` }]),
    C(['Excel جيداً، ومتى تتركه', 'Excel done well, and when to leave it'],
      ['- **جدول حقيقي** (`Ctrl+T`): الصيغة `=SUM(Orders[Amount])` تكبر وحدها مع كل صف جديد. نطاق ثابت `C2:C50` ينسى الصف 51.\n- ورقة للخام، وورقة للنظيف، وورقة للتقرير. ولا خلايا مدمجة داخل البيانات.\n- عمل كررته مرتين بيدك يصبح خطوة في **Power Query**: يحفظ الخطوات ويعيدها عند Refresh، والأصل لا يُمس.\n- أشهر في رؤوس الأعمدة؟ «Unpivot **Other** Columns» يلتقط شهر الغد أيضاً.\n\n**اتركه إلى قاعدة بيانات** عندما يعدّل اثنان معاً، أو يجب أن تُفرض قاعدة، أو يهم التاريخ، أو يعتمد عليه برنامج مجدول، أو تقترب من 1,048,576 صفاً. ويبقى Excel نافذة تقرأ منها.',
       '- **A real Table** (`Ctrl+T`): the formula `=SUM(Orders[Amount])` grows by itself with each new row. A fixed range `C2:C50` forgets row 51.\n- One sheet for raw, one for clean, one for the report. No merged cells inside data.\n- Work you did twice by hand becomes a step in **Power Query**: it records the steps and repeats them on Refresh, and the original is not touched.\n- Months in the column headings? «Unpivot **Other** Columns» also catches next month.\n\n**Leave it for a database** when two people edit at once, a rule must be enforced, history matters, a scheduled program depends on it, or you get near 1,048,576 rows. Excel stays as the window you read through.'],
      [{ code: R`=XLOOKUP(E2, Orders[Id], Orders[Shop], "no such id")     a missing id says so, no #N/A
=UNIQUE(Orders[Shop])                                    a live list that spills down
=FILTER(Orders[Id], Orders[Amount] > 500, "none")        without "none" an empty answer is #CALC!
#SPILL!   the cells below are not empty` }]),
    C(['لوحة لها سؤال واحد', 'A dashboard with one question'],
      ['اكتب في العنوان السؤال والقرار: «أي الأصناف تحت الميزانية هذا الشهر، فنراجع شراءها؟». رسم لا يغيّر القرار ينتقل إلى صفحة التفاصيل.\n\n| تريد أن تري | استعمل |\n|---|---|\n| مقارنة أصناف | أعمدة من الصفر، مرتبة |\n| تغيراً مع الوقت | خطاً، بمحور تاريخ متصل |\n| علاقة رقمين | نقاطاً |\n| حصة من الكل | أعمدة، أو دائرة بقطعتين أو ثلاث |\n\nواكتب دائماً: الفترة، والوحدة، والتعريف، و**آخر تحديث**. والشهر الذي لا بيع فيه يجب أن يظهر صفراً، لا أن يقفز الخط فوقه: ابدأ من جدول الأيام.',
       'Write the question and the decision in the title: «Which categories are under budget this month, so that we review their purchases?». A chart that does not change the decision moves to the detail page.\n\n| You want to show | Use |\n|---|---|\n| a comparison of categories | bars from zero, sorted |\n| change over time | a line, on a continuous date axis |\n| two numbers together | points |\n| a share of the whole | bars, or a pie with two or three slices |\n\nAlways write: the period, the unit, the definition, and **the last refresh**. A month with no sales must appear as zero, not be jumped over by the line: start from the table of days.']),
    C(['ثلاثة فحوص كل ليلة، وورقة تعريف', 'Three checks every night, and a definition sheet'],
      ['بعد كل تحميل، قبل أن يراه أحد:\n\n1. لا مفتاح مكرر في مستوى الصف.\n2. لا مفتاح يتيم بلا وصف.\n3. المجموع يساوي مجموع المصدر.\n\nوإذا كان مساعد ذكي سيسأل هذه البيانات فأعطه ما تعطيه لزميل جديد: ما الصف الواحد؟ وما الوحدات؟ وأي ربط مسموح؟ و**قياسات جاهزة** في views، ليختار الرقم لا أن يخترع معادلته. واحتفظ بعشرة أسئلة تعرف أجوبتها، وأعدها بعد كل تغيير.',
       'After each load, before anybody sees it:\n\n1. No repeated key at the level of the row.\n2. No orphan key without a description.\n3. The total equals the source’s total.\n\nIf an AI assistant will question this data, give it what you would give a new colleague: what is one row? what are the units? which joins are allowed? And give it **finished measures** as views, so that it chooses the number instead of inventing the formula. Keep ten questions whose answers you know, and ask them again after each change.'],
      [{ run: 'sql', code: R`INSERT INTO sales VALUES ('2026-03-03', 2, 2, 105, 2, 160, 100), ('2026-03-03', 2, 9, 106, 1, 15, 5);   -- a bad load
SELECT 'repeated rows' AS check_, COUNT(*) AS found FROM (SELECT 1 FROM sales GROUP BY order_no, product_key HAVING COUNT(*) > 1)
UNION ALL SELECT 'orphan products', COUNT(*) FROM sales f LEFT JOIN product p USING (product_key) WHERE p.product IS NULL
UNION ALL SELECT 'difference from the source', SUM(revenue) - 385 FROM sales;`, out: 'repeated rows|1\norphan products|1\ndifference from the source|175' }])
  ],
  mistakes: [
    C(['«مجهول» يعرفه زميله', '«Anonymous», and a colleague recognises them'],
      ['حذفت الاسم، وبقي العمر والحي وتاريخ الزيارة. إذا كانت المجموعة شخصاً واحداً فهو مكشوف. والأصعب: مجموعة من ثلاثة لهم **التشخيص نفسه**، فعرفته دون أن تعرف أيهم. شارك الأعداد قبل الصفوف، وأخفِ المجموعات الصغيرة.',
       'You removed the name; age, district and visit date remained. If a group is one person, they are exposed. Harder: a group of three with the **same diagnosis**, so you know it without knowing which of them it is. Share counts before rows, and hide the small groups.'],
      [{ run: 'py', code: R`from collections import defaultdict
rows = [("30s", "North", "F", "flu")] * 3 + [("40s", "South", "M", "asthma"), ("40s", "South", "M", "flu"), ("70s", "North", "M", "rare")]
groups = defaultdict(list)
for *who, illness in rows: groups[tuple(who)].append(illness)
for who, ill in groups.items():
    print(*who, "|", len(ill), "|", "one person stands alone" if len(ill) == 1 else "all have the same illness" if len(set(ill)) == 1 else "ok")`, out: '30s North F | 3 | all have the same illness\n40s South M | 2 | ok\n70s North M | 1 | one person stands alone' }]),
    C(['حذفنا المكرر فضاع بيع حقيقي', 'We removed the repeats and lost a real sale'],
      ['صفان متشابهان قد يكونان بيعين. اعرف أولاً **لماذا** تكرر الصف، ثم احتفظ بما حذفته في جدول آخر مع السبب.',
       'Two identical rows may be two sales. Find out first **why** the row repeats, then keep what you removed in another table, with the reason.']),
    C(['الأشهر مرتبة: أبريل، أغسطس، ديسمبر', 'Months in order: April, August, December'],
      ['اسم الشهر نص، فرُتّب بالحروف. أضف رقم الشهر إلى جدول الأيام ورتّب به. وانتبه للأسبوع: 1 يناير 2027 يقع في الأسبوع 53 من **2026**، فخذ السنة من نظام الأسابيع نفسه.',
       'A month’s name is text, so it was sorted by letters. Add the month’s number to the table of days and sort by it. Watch the week too: 1 January 2027 falls in week 53 of **2026**, so take the year from the week system itself.'],
      [{ run: 'py', code: R`from datetime import date
for d in (date(2026, 12, 31), date(2027, 1, 1), date(2027, 1, 4)): print(d, "-> year", d.isocalendar().year, "week", d.isocalendar().week)`, out: '2026-12-31 -> year 2026 week 53\n2027-01-01 -> year 2026 week 53\n2027-01-04 -> year 2027 week 1' }]),
    C(['تقريران و«عميلان نشطان»', 'Two reports, two «active customers»'],
      ['قسم يحسب 90 يوماً وقسم يحسب 30. إن كان الاختلاف مقصوداً فهما **اسمان**، لا رقم واحد فيه خطأ. وإن لم يكن فتعريف واحد وقياس واحد مشترك.',
       'One department counts 90 days, another 30. If the difference is intended, they are **two names**, not one number with an error. If it is not, use one definition and one shared measure.'])
  ],
  tasks: [
    K(['عيادة تريد تقرير «عدد المواعيد حسب الطبيب حسب الشهر، ونسبة من لم يحضر». ما الصف الواحد؟ وما الأبعاد؟ وأين النسبة؟', 'A clinic wants «appointments by doctor by month, and the share of no-shows». What is one row? What are the dimensions? Where does the share live?'],
      ['**الصف:** موعد واحد. الأعمدة: مفتاح اليوم، والطبيب، والعيادة، والمريض، و`booked` = 1، و`no_show` = 0 أو 1.\n\n**الأبعاد:** الطبيب، واليوم، والعيادة.\n\n**النسبة** لا تُخزَّن: قياس `SUM(no_show) / SUM(booked)`. لو خزنتها لكل طبيب ثم أخذت المتوسط، لوزن طبيب له 5 مواعيد مثل طبيب له 500.\n\nوأي يوم؟ يوم الحجز أم يوم الموعد؟ دوران للتقويم نفسه. اكتب أيهما في عنوان التقرير.',
       '**One row:** one appointment. Columns: keys for day, doctor, clinic and patient, `booked` = 1, and `no_show` = 0 or 1.\n\n**Dimensions:** doctor, day, clinic.\n\n**The share** is not stored: it is the measure `SUM(no_show) / SUM(booked)`. If you stored it for each doctor and took the average, a doctor with 5 appointments would weigh as much as one with 500.\n\nWhich day: the day of booking or the day of the visit? They are two roles of one calendar. Write which one in the report’s title.']),
    K(['أضفت جدول الشحنات إلى تقرير الإيراد فارتفع الإيراد 18%. ما الخطوات؟', 'You added the shipments table to the revenue report and revenue rose by 18%. What are the steps?'],
      ['1. قارن: مجموع الإيراد قبل الربط وبعده.\n2. عدّ الشحنات لكل طلب: `GROUP BY order_no HAVING COUNT(*) > 1`. طلبات شُحنت على دفعتين تكررت.\n3. اجمع الشحنات إلى صف لكل طلب، ثم `LEFT JOIN`.\n4. أضف الفحص الثالث (المجموع يساوي المصدر) إلى التشغيل الليلي، فلا يعود الخطأ.',
       '1. Compare: total revenue before the join and after it.\n2. Count shipments per order: `GROUP BY order_no HAVING COUNT(*) > 1`. Orders sent in two parts were repeated.\n3. Bring shipments to one row per order, then `LEFT JOIN`.\n4. Add the third check (total equals source) to the nightly run, so that the fault does not return.']),
    K(['حوّل هذه الورقة إلى صفوف: الفرع في عمود، و`Jan` و`Feb` في عمودين، و`Total` في الأخير. ثم أثبت أنك لم تفقد شيئاً.', 'Turn this sheet into rows: the shop in one column, `Jan` and `Feb` in two, `Total` in the last. Then prove that you lost nothing.'],
      ['عمود الإجمالي القديم هو الدليل: قارن به، ثم احذفه. والخلية الفارغة تبقى `None`، لأنها قد تعني «لم يصل الرقم»، لا «صفر».',
       'The old total column is your proof: compare with it, then drop it. The empty cell stays `None`, because it may mean «the figure did not arrive», not «zero».'],
      [{ run: 'py', code: R`import csv, io
sheet = list(csv.DictReader(io.StringIO("shop,Jan,Feb,Total\nA,10,20,30\nB,5,,5\n")))
rows = [(r["shop"], month, int(r[month]) if r[month] else None) for r in sheet for month in ("Jan", "Feb")]
print(*rows, sep="\n")
print("same total:", sum(v or 0 for *_, v in rows) == sum(int(r["Total"]) for r in sheet))`, out: '(\'A\', \'Jan\', 10)\n(\'A\', \'Feb\', 20)\n(\'B\', \'Jan\', 5)\n(\'B\', \'Feb\', None)\nsame total: True' }]),
    K(['اكتب تعريفاً من سطرين لـ«طلب متأخر» يصلح لبرنامج وزميل ومساعد ذكي.', 'Write a two-line definition of «late order» that suits a program, a colleague and an AI assistant.'],
      ['«**طلب متأخر**: طلب مدفوع لم يُسجَّل له حدث `delivered` بعد 3 أيام عمل من حدث `paid`، بتوقيت الرياض. لا يدخل: الملغى، وما طلب العميل تأجيله. **صاحب التعريف:** مدير العمليات. **منذ:** 2026-03-01.»\n\nفيه حد بالرقم، ومن أي حدث يبدأ العد، وما لا يدخل، وصاحب، وتاريخ. وإذا تغيّر الحد غداً فلا تعدّل الماضي: تعريف جديد بتاريخ جديد.',
       '«**Late order**: a paid order with no `delivered` event 3 working days after its `paid` event, Riyadh time. Not included: cancelled orders, and those the customer asked to postpone. **Owner:** the operations manager. **Since:** 2026-03-01.»\n\nIt has a limit in figures, the event from which counting starts, what is left out, an owner and a date. If the limit changes tomorrow, do not edit the past: a new definition with a new date.'])
  ],
  quiz: [
    Q(['ما أول سؤال عن أي جدول؟', 'What is the first question about any table?'],
      [['كم صفاً فيه؟', 'How many rows does it have?'], ['ما هو الصف الواحد؟', 'What is one row?'], ['من كتبه؟', 'Who wrote it?']], 1,
      ['دون جوابه لا معنى لأي مجموع.', 'Without its answer no total has a meaning.']),
    Q(['أين تضع «المدينة» في النجمة؟', 'Where does «city» go in a star?'],
      [['جدول الحقائق', 'The fact table'], ['جدول أبعاد', 'A dimension table'], ['قياس', 'A measure']], 1,
      ['كل ما يأتي بعد «حسب» وصف.', 'Everything that follows «by» is a description.']),
    Q(['رصيد البنك في 30 يوماً. كيف تعرض رصيد الشهر؟', 'A bank balance on 30 days. How do you show the month’s balance?'],
      [['مجموع الأيام', 'The sum of the days'], ['آخر يوم، أو المتوسط اليومي', 'The last day, or the daily average'], ['أكبر يوم', 'The largest day']], 1,
      ['الرصيد يُجمع عبر الحسابات، لا عبر الأيام.', 'A balance adds across accounts, not across days.']),
    Q(['متى تختار «صفاً جديداً بفترة» (type 2)؟', 'When do you choose «a new row with a period» (type 2)?'],
      [['تصحيح خطأ إملائي', 'To correct a spelling mistake'], ['عندما يهم الوصف كما كان وقتها', 'When the description as it was at that time matters'], ['لكل عمود', 'For every column']], 1,
      ['الخطأ الإملائي لم يكن صحيحاً في أي وقت، فيُستبدل.', 'A spelling mistake was never right, so it is overwritten.']),
    Q(['«هامش الربح» في Power BI يجب أن يكون…', 'A «profit margin» in Power BI should be…'],
      [['عموداً محسوباً ثم متوسطه', 'a calculated column, then its average'], ['قياساً يقسم مجموعين', 'a measure that divides two sums'], ['رقماً مكتوباً', 'a typed number']], 1,
      ['اقسم في النهاية، داخل مرشحات كل خلية.', 'Divide last, inside the filters of each cell.']),
    Q(['فاتورة لا يوجد سعر صرف ليومها. ماذا تعرض؟', 'An invoice has no exchange rate for its day. What do you show?'],
      [['صفراً', 'Zero'], ['سعر 1', 'A rate of 1'], ['مشكلة ظاهرة تحتاج حلاً', 'A visible problem that needs solving']], 2,
      ['الصفر والواحد كلاهما رقم خاطئ يبدو صحيحاً.', 'Zero and one are both wrong numbers that look right.'])
  ],
  weeks: [['n8n', 13, 4], ['n8n', 26, 3], ['python', 18, 4], ['python', 20, 2], ['python', 31, 3]],
  links: [
    { t: 'Power BI: Star schema guidance', url: 'https://learn.microsoft.com/en-us/power-bi/guidance/star-schema' },
    { t: 'DAX: CALCULATE', url: 'https://learn.microsoft.com/en-us/dax/calculate-function-dax' },
    { t: 'Power Query: Unpivot columns', url: 'https://learn.microsoft.com/en-us/power-query/unpivot-column' },
    { t: 'Excel: XLOOKUP function', url: 'https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929' },
    { t: 'DuckDB: Documentation', url: 'https://duckdb.org/docs/stable/' },
    { t: 'SQLite: SELECT', url: 'https://www.sqlite.org/lang_select.html' }
  ]
});
})();
