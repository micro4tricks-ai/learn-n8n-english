// Python week 31, day 6 — review of the week, the project (a pipeline that lives through four weeks of trouble and still agrees with the shop), test bank.
// Checked 2026-12-31 with Python 3.14.10, psycopg 3.3.11, httpx and PostgreSQL 16.15: 76 tests, 69 changes on purpose, all of them noticed (one because the tests never end).
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المشروع: خط الليل', 'The project: the night pipeline'),
  goal: B('تبني خطاً ينقل طلبات متجر إلى PostgreSQL كل ليلة، ثم يعيش أربعة أسابيع من الأعطال: شبكة تنقطع، وبرنامج يُقتل، وخادم يتوقف، وقائمة ناقصة. وفي النهاية تساوي جداولك ما عند المتجر، طلباً بطلب. ثم تختبر نفسك.',
    'You build a pipeline that brings the orders of a shop into PostgreSQL each night, and then lives through four weeks of trouble: a network that breaks off, a program that is killed, a server that stops, a list that is not complete. At the end your tables agree with the shop, order by order. Then test yourself.'),
  review: [
    B('ثلاث غرف: خام لا يُمس، ونظيف بأنواع موثوقة، وجاهز يقرؤه الناس. وكل إصلاح يبدأ من الخام.', 'Three rooms: raw, which nobody touches; clean, with types that you can trust; and ready, which people read. Each repair begins at the raw data.'),
    B('كل خطوة آمنة مرتين: تستبدل أو تدمج، ولا تضيف فقط. فالإعادة علاج، لا خطر.', 'Each step is safe to do twice: it replaces or merges, and does not only add. So running again is a cure, and not a danger.'),
    B('العلامة والصفوف في معاملة واحدة، مع تداخل لما يصل متأخراً، والنسخة الأحدث تفوز.', 'The mark and the rows go into one transaction, with an overlap for what comes late, and the newest version wins.'),
    B('الصف المرفوض محفوظ ومعه سببه. والمجموع قبل العمل يساوي المجموع بعده، وإلا فلا يظهر شيء.', 'A refused row is kept, with its reason. The total before the work is that after it, or else nothing is shown.'),
    B('اكتب ما الذي يعتمد على ماذا. الفشل يوقف ما بعده فقط، والعابر وحده يستحق محاولة أخرى.', 'Write down what stands on what. A failure stops only what comes after it, and only what is passing is worth another try.'),
    B('كل خطوة تحذف لها حد. وكل خط له مراقب من الخارج، يسأل: كم عمر أحدث رقم؟ وهل العدد معقول؟', 'Each step that deletes has a limit. Each pipeline has somebody watching from outside, who asks: how old is the newest number? And is the count reasonable?')
  ],
  project: B(`**المشروع: خط الليل**. متجر على الإنترنت له واجهة فيها الطلبات والعملاء. وصاحبه يريد كل صباح جدولاً واحداً: كم طلباً، وبكم، في كل يوم وكل مدينة. تبني الخط الذي يعمل في الثانية ليلاً.

ومعك \`play.py\`: متجر كامل يعيش شهر يونيو، ويشغّل خطك كل ليلة، ويفتعل كل ما قرأته هذا الأسبوع. وفي النهاية يقارن جداولك بما يعرفه هو. **إن اختلف طلب واحد قال لك أيها.**

\`\`\`
uv add "psycopg[binary]" httpx
uv add --dev pytest
docker start shop-db
docker exec shop-db createdb -U postgres night_practice
docker exec shop-db createdb -U postgres night_test
\`\`\`

ثم العنوانان في البيئة (\`$env:DATABASE_URL = "..."\` في PowerShell، و\`export\` في لينكس وماك):

- \`DATABASE_URL\`: \`postgresql://postgres:practice@127.0.0.1:5440/night_practice\`
- \`TEST_DATABASE_URL\`: العنوان نفسه، وآخره \`night_test\`

**\`play.py\` يمسح القاعدة قبل أن يبدأ**، لذلك يرفض أي قاعدة لا ينتهي اسمها بـ \`_practice\`.

**واجهة المتجر** (العنوان في \`SHOP_URL\`):

| الطلب | الجواب |
|---|---|
| \`/orders?changed_after=…&id_after=…&limit=…\` | ما تغيّر بعد هذا الوقت، مرتباً بوقت التغيير ثم الرقم |
| \`/ids\` | أرقام كل الطلبات الموجودة الآن |
| \`/customers\` | كل عميل ومدينته **اليوم** |

والطلب فيه \`id\` و\`customer\` و\`at\` و\`changed\` و\`status\` (\`paid\` أو \`sent\` أو \`refunded\`) و\`total\` كما كتبه إنسان: \`"1,250.50 SAR"\`.

**ما يحتاج إليه \`play.py\` منك:**

- \`night.py\`: يعمل بلا سؤال، وينتهي بـ 0 إن تم كل شيء، وبـ 1 إن لم يتم. ويقبل \`--now\` (الوقت، للتجربة) و\`--again\` (نظّف الخام كله من جديد). والمتغير \`NIGHT_PAUSE\` ثواني الانتظار الأول قبل المحاولة الثانية.
- \`watch.py\`: يطبع ما يستحق النظر، سطراً لكل مشكلة، ويقبل \`--now\`.
- جدول \`orders\` فيه \`id\` و\`customer\` و\`at\` و\`status\` و\`halalas\` و\`gone_at\`، وجدول \`daily\` فيه \`day\` و\`city\` و\`orders\` و\`halalas\`.

**القواعد التي قررها صاحب المتجر:**

1. اليوم يوم الرياض. والمُعاد (\`refunded\`) والمحذوف لا يُحسبان.
2. المدينة هي مدينة العميل **يوم الطلب**، لا اليوم. والعميل المجهول تحت \`(unknown)\`.
3. مبلغ لا يُفهم يُرفض ويُحفظ مع سببه، والباقي يدخل. وإن صححه المتجر دخل وحده.
4. رقم صحيح من أمس أفضل من رقم خطأ من اليوم.

**اعمل بهذا الترتيب:**

1. الجداول في \`tables.sql\`، ثم \`clean.py\` وأمثلته. بلا شبكة ولا قاعدة.
2. \`source.py\`: الصفحات، ثم إعادة المحاولة. جرّبه بمتجر مزيف في الذاكرة (\`httpx.MockTransport\`).
3. الخطوات الخمس، واحدة واحدة، ولكل منها اختبار «مرتان مثل مرة».
4. \`night.py\`: الترتيب، والقفل، وسطر التشغيل.
5. شغّل \`play.py\`. سيفشل أول مرة، وهذا هو الدرس: اقرأ أول فرق، واكتب له اختباراً، ثم أصلحه.
6. \`watch.py\` في النهاية.

**وإن أردت أكثر:** صِل \`watch.py\` بجدول التنبيهات من الأمس وقناة حقيقية. ثم أضف إلى \`play.py\` عطلاً من عندك، واجعل خطك ينجو منه.`,
`**The project: the night pipeline**. An online shop has a service with its orders and customers. Each morning its owner wants a single table: how many orders, and for how much, on each day and in each city. You build the pipeline that works at two in the morning.

You get \`play.py\`: a whole shop that lives through June, runs your pipeline each night, and makes all of the trouble that you read about this week. At the end it compares your tables with what it knows itself. **If a single order is different, it tells you which.**

\`\`\`
uv add "psycopg[binary]" httpx
uv add --dev pytest
docker start shop-db
docker exec shop-db createdb -U postgres night_practice
docker exec shop-db createdb -U postgres night_test
\`\`\`

Then the two addresses in the environment (\`$env:DATABASE_URL = "..."\` in PowerShell, and \`export\` on Linux and a Mac):

- \`DATABASE_URL\`: \`postgresql://postgres:practice@127.0.0.1:5440/night_practice\`
- \`TEST_DATABASE_URL\`: the same address, with \`night_test\` at its end

**\`play.py\` empties the database before it begins**, and so it refuses any database whose name does not end in \`_practice\`.

**The service of the shop** (its address is in \`SHOP_URL\`):

| The question | The answer |
|---|---|
| \`/orders?changed_after=…&id_after=…&limit=…\` | What has changed after this time, in the order of the change, and then of the number |
| \`/ids\` | The numbers of all orders that are there now |
| \`/customers\` | Each customer and their city **today** |

An order has \`id\`, \`customer\`, \`at\`, \`changed\`, \`status\` (\`paid\`, \`sent\` or \`refunded\`), and a \`total\` as a person wrote it: \`"1,250.50 SAR"\`.

**What \`play.py\` needs from you:**

- \`night.py\`: asks nothing, ends with 0 if everything is done, and with 1 if not. It takes a \`--now\` (the time, for trials) and an \`--again\` (clean all of the raw data once more). The variable \`NIGHT_PAUSE\` holds the seconds of the first wait before a second try.
- \`watch.py\`: prints what is worth a look, one line for each problem, and takes a \`--now\`.
- A table \`orders\` with \`id\`, \`customer\`, \`at\`, \`status\`, \`halalas\` and \`gone_at\`, and a table \`daily\` with \`day\`, \`city\`, \`orders\` and \`halalas\`.

**The rules that the owner of the shop decided:**

1. A day is a day of Riyadh. What was \`refunded\` and what was deleted do not count.
2. The city is that of the customer **on the day of the order**, and not of today. An unknown customer goes under \`(unknown)\`.
3. An amount that cannot be understood is refused and kept with its reason, and the rest goes in. If the shop puts it right, it goes in by itself.
4. A right number of yesterday is better than a wrong one of today.

**Work in this order:**

1. The tables in \`tables.sql\`, and then \`clean.py\` with its examples, without a network and without a database.
2. \`source.py\`: the pages, and then the second tries. Try it with a fake shop in memory (\`httpx.MockTransport\`).
3. The five steps, one by one, each with a test “twice is the same as once”.
4. \`night.py\`: the order, the lock, and the line of the run.
5. Run \`play.py\`. It will fail the first time, and that is the lesson: read the first difference, write a test for it, and then repair it.
6. \`watch.py\` at the end.

**If you want more:** connect \`watch.py\` to the table of alerts of yesterday, and to a real channel. Then add a trouble of your own to \`play.py\`, and let your pipeline live through it.`),
  data: `# ----- play.py -----
"""play.py: a shop that lives through four weeks of June, with every trouble of this week. Your night.py runs each night against it.

At the end it compares your tables with what the shop knows. It needs DATABASE_URL, and EMPTIES that database first, whose name has to end in _practice."""
import json
import os
import random
import subprocess
import sys
import threading
from collections import Counter
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qsl, urlsplit

import psycopg

RIYADH = timezone(timedelta(hours=3))
START, NIGHTS = datetime(2026, 6, 1, tzinfo=RIYADH), 28
OFF = {9, 10}                      # the server of the pipeline is off
KILLED, TWICE, SHORT_LIST, SMALL = 14, 18, 21, 26
NOISE = ["{}", " {}", "{} SAR", "SAR {}"]


class Shop:
    def __init__(self):
        self.random, self.orders, self.deleted = random.Random(7), {}, []
        cities = ["Riyadh", "Jeddah", "Dammam", "Abha", "Taif"]
        self.cities = {n: [(1, self.random.choice(cities))] for n in range(1, 41)}
        for n, day, city in [(3, 5, "Abha"), (8, 12, "Taif"), (11, 12, "Riyadh"), (3, 20, "Jeddah")]:
            self.cities[n].append((day, city))
        self.now, self.night, self.calls, self.on_page = START, 0, Counter(), None

    def put(self, id, at, changed, hidden=False, **more):
        self.orders[id] = self.orders.get(id, {}) | {"id": id, "at": at, "changed": changed, "hidden": hidden} | more

    def new_order(self, at, hidden=False):
        pick, id = self.random, len(self.orders) + len(self.deleted) + 1
        halalas = pick.randrange(500, 250_000)
        text = pick.choice(NOISE).format(f"{halalas / 100:,.2f}")
        self.put(id, at, at + timedelta(seconds=pick.randrange(1, 60)) if not hidden else at, hidden,
                 customer=pick.randrange(1, 41), status="paid", halalas=halalas, total=text)
        return id

    def live(self, day):
        """What happens on a day of June, until two in the morning after it."""
        pick, start = self.random, START + timedelta(days=day - 1)
        for order in self.orders.values():
            order["hidden"] = False
            if order["total"] == "?" and order["id"] % 2:             # the shop puts half of its mistakes right
                order.update(total=f"{order['halalas'] / 100}", changed=start + timedelta(hours=8))
        count = (22 if start.weekday() == 4 else 45) + pick.randrange(-4, 5)
        for n in range(3 if day == SMALL else count):
            self.new_order(start + timedelta(minutes=pick.randrange(9 * 60, 24 * 60)))
        if day == SMALL + 1:                                         # the rest of that day comes a day late
            for n in range(40):
                id = self.new_order(start - timedelta(minutes=pick.randrange(1, 15 * 60)))
                self.orders[id]["changed"] = start + timedelta(hours=10)
        recent = [o for o in self.orders.values() if o["at"] > start - timedelta(days=5) and o["total"] != "?"]
        for order in pick.sample(recent, 15):
            order.update(status=pick.choice(["sent"] * 6 + ["refunded"]), changed=start + timedelta(minutes=pick.randrange(10 * 60, 24 * 60)))
        for order in pick.sample(recent, day % 2):
            self.deleted.append(self.orders.pop(order["id"])["id"])
        if day % 6 == 0:
            self.orders[self.new_order(start + timedelta(hours=20))]["total"] = "?"
        if day == 4:
            self.orders[self.new_order(start + timedelta(hours=21))]["customer"] = 999
        for n in range(3):                                           # after midnight: two that are saved only when our run is over
            self.new_order(start + timedelta(hours=25, minutes=52 + 2 * n), hidden=n < 2 and day < NIGHTS)
        self.now, self.night, self.calls = start + timedelta(hours=26), day, Counter()

    def answer(self, path, query):
        """(status, text). Some calls go wrong, and the shop goes on selling while it is being read."""
        self.calls[path] += 1
        luck = random.Random(f"{self.night} {path} {self.calls[path]}")
        if self.night < NIGHTS and self.calls[path] % 5 and luck.random() < 0.25:
            return luck.choice([(503, "busy"), (500, "sorry"), (429, "slowly"), (200, '{"orders": [{"id": 1, "chan')])
        if path == "/ids":
            ids = [id for id, order in self.orders.items() if not order["hidden"]]
            return 200, {"ids": ids[: len(ids) // 10] if self.night == SHORT_LIST else ids}
        if path == "/customers":
            day = self.night
            rows = [{"id": n, "city": [c for first, c in versions if first <= day][-1]} for n, versions in self.cities.items()]
            return 200, {"customers": [*rows, {"id": "8", "city": f" {rows[7]['city'].upper()} "}]}
        if path != "/orders":
            return 404, "no such page"
        mark = (datetime.fromisoformat(query["changed_after"]), int(query["id_after"]))
        found = sorted((o for o in self.orders.values() if (o["changed"], o["id"]) > mark and not o["hidden"]), key=lambda o: (o["changed"], o["id"]))
        page = [{"id": o["id"], "customer": o["customer"], "at": o["at"].isoformat(), "changed": o["changed"].isoformat(), "status": o["status"],
                 "total": o["total"]} for o in found[: int(query["limit"])]]
        if page and self.night < NIGHTS:                             # somebody changes an order that has just been read
            self.orders[page[0]["id"]].update(status="sent", changed=self.now + timedelta(seconds=self.calls[path]))
        if self.on_page:
            self.on_page, call = None, self.on_page
            call()
        return 200, {"orders": page}


def serve(shop):
    lock = threading.RLock()

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            url = urlsplit(self.path)
            with lock:
                status, body = shop.answer(url.path, dict(parse_qsl(url.query)))
            body = (body if isinstance(body, str) else json.dumps(body)).encode()
            try:
                self.send_response(status)
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            except OSError:
                pass                                                 # the one who asked is dead

        def log_message(self, *args):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return f"http://127.0.0.1:{server.server_port}"


def main():
    with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
        if not conn.info.dbname.endswith("_practice"):
            sys.exit(f"This empties the database, and {conn.info.dbname} does not end in _practice")
        conn.execute("drop schema public cascade")
        conn.execute("create schema public")
    shop = Shop()
    environment = os.environ | {"SHOP_URL": serve(shop), "NIGHT_PAUSE": "0.01"}

    def start(program, *more, **options):
        return subprocess.Popen([sys.executable, program, "--now", shop.now.isoformat(), *more], env=environment, **options)

    def run(*more):
        process = start("night.py", *more, stderr=subprocess.PIPE, text=True, encoding="utf-8")
        text = process.communicate()[1]
        return process.returncode, text

    def watch(why):
        text = start("watch.py", stdout=subprocess.PIPE, text=True, encoding="utf-8").communicate()[0]
        print(f"{shop.night:2} June, {why}:", *text.splitlines(), sep="\\n     ")

    for day in range(1, NIGHTS + 1):
        shop.live(day)
        if day in OFF:
            if day == max(OFF):
                watch("the server has been off for two nights")
            continue
        if day == KILLED:
            process = start("night.py", stderr=subprocess.DEVNULL)
            shop.on_page = process.kill
            process.wait()
            print(f"{day:2} June, killed in the middle, and started again: exit code", run()[0])
        elif day == TWICE:
            second = []
            shop.on_page = lambda: second.append(run()[0])
            print(f"{day:2} June, started twice: exit codes", run()[0], "and", *second)
        elif day == SHORT_LIST:
            print(f"{day:2} June, the list of ids is not complete: exit code", run()[0])
        else:
            code, text = run()
            if code:
                sys.exit(f"{day} June: exit code {code}\\n{text}")
        if day == SMALL:
            watch("a quiet day?")
    compare(shop)
    watch("the end")
    run("--again")
    print("after --again: ", end="")
    compare(shop)


def compare(shop):
    readable = [o for o in shop.orders.values() if o["total"] != "?"]
    want_orders = {(o["id"], o["customer"], o["at"], o["status"], o["halalas"]) for o in readable}
    want_daily = Counter()
    for o in readable:
        if o["status"] != "refunded":
            day = o["at"].astimezone(RIYADH).date()
            city = [c for first, c in shop.cities.get(o["customer"], [(1, "(unknown)")]) if START.date() + timedelta(days=first - 1) <= day][-1]
            want_daily[day, city, "orders"] += 1
            want_daily[day, city, "halalas"] += o["halalas"]
    with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
        orders = set(conn.execute("select id, customer, at, status, halalas from orders where gone_at is null"))
        gone = {id for (id,) in conn.execute("select id from orders where gone_at is not null")}
        daily = Counter()
        for day, city, count, halalas in conn.execute("select * from daily"):
            daily[day, city, "orders"], daily[day, city, "halalas"] = count, int(halalas)
    for what, have, want in (("orders", orders, want_orders), ("deleted orders", gone, set(shop.deleted) & gone), ("daily", daily, want_daily)):
        if have != want:
            extra, missing = (list(have - want), list(want - have))
            sys.exit(f"DIFFERENT: {what}: {len(extra)} too many, such as {extra[:2]}; {len(missing)} missing, such as {missing[:2]}")
    if left := {o[0] for o in orders} & set(shop.deleted):
        sys.exit(f"DIFFERENT: the shop has deleted {left}")
    print(f"the same as the shop: {len(orders)} orders, {len(gone)} deleted, {len({day for day, _, _ in daily})} days")


if __name__ == "__main__":
    main()

# commands
python play.py
# expected answers
10 June, the server has been off for two nights:
     late: the last good night was for 2026-06-08, and yesterday was 2026-06-10
     refused: 1 waiting for a decision, such as: ValueError: not an amount: '?'
14 June, killed in the middle, and started again: exit code 0
18 June, started twice: exit codes 0 and 1
21 June, the list of ids is not complete: exit code 1
26 June, a quiet day?:
     volume: 6 orders on Friday 2026-06-26, and usually it is 22
     refused: 2 waiting for a decision, such as: ValueError: not an amount: '?'
the same as the shop: 1255 orders, 13 deleted, 29 days
28 June, the end:
     refused: 2 waiting for a decision, such as: ValueError: not an amount: '?'
after --again: the same as the shop: 1255 orders, 13 deleted, 29 days`,
  doneIf: [
    B('`play.py` يقول `the same as the shop` مرتين: في آخر الشهر، وبعد `--again`.', '`play.py` says `the same as the shop` twice: at the end of the month, and after `--again`.'),
    B('شغّلت الليلة نفسها ثلاث مرات، ولم يتغير صف واحد في `orders` ولا في `daily`.', 'You ran the same night three times, and not one row of `orders` or `daily` changed.'),
    B('قتلت البرنامج بيدك (`Ctrl+C`) وسط التحميل، والتشغيل التالي أكمل ولم يضيّع شيئاً.', 'You killed the program by hand (`Ctrl+C`) in the middle of the loading, and the next run went on and lost nothing.'),
    B('حين تفشل خطوة العملاء يبقى `daily` كما كان أمس، ويقول سطر التشغيل لماذا.', 'When the step of the customers fails, `daily` stays as it was yesterday, and the line of the run says why.'),
    B('حذفت التداخل (`OVERLAP`) من الكود، فأخبرك `play.py` برقم الطلب الذي ضاع.', 'You took the overlap (`OVERLAP`) out of the code, and `play.py` told you the number of the order that was lost.'),
    B('تستطيع أن تقول لأي رقم في `daily` من أي طلبات جاء، ولأي طلب من أي تشغيل جاء.', 'For any number in `daily` you can say which orders it came from, and for any order which run it came from.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو على PostgreSQL 16: 76 اختباراً في نحو عشر ثوان، ثم \`play.py\` كاملاً في أقل من دقيقة. وغيّرنا الكود عمداً لنرى هل تكشفه الاختبارات: 69 تغييراً، وكشفتها كلها.

**اقرأه بهذا الترتيب:** \`tables.sql\`، ثم \`steps.py\` من آخره (القاموس \`STEPS\` هو الخريطة)، ثم \`night.py\`، ثم \`tests/test_night.py\`.

ولاحظ:

- **الأيام الفائتة لا تحتاج إلى كود.** العلامة تقول أين وقفنا، لا ما تاريخ أمس. بعد ليلتين بلا خادم أحضرت الليلة الثالثة كل شيء وحدها.
- **الخام في القاعدة، لا في ملفات.** لأن الصفحة وعلامتها يجب أن تُحفظا معاً، ولا معاملة تجمع ملفاً وقاعدة. ومع ملايين الصفوف كل ليلة ينتقل الخام إلى ملفات، وتتغير الطريقة.
- **خطأ وقعنا فيه نحن.** أول نسخة من \`orders\` انتظرت صفحة فارغة لتتوقف. والمتجر يبيع وهي تقرأ، فلم تأت الصفحة الفارغة أبداً، ودار الخط بلا نهاية. الآن صفحة غير ممتلئة هي الأخيرة، وما تغيّر بعدها يأتي غداً. وله اختبار: \`test_a_shop_that_never_rests_does_not_keep_us\`.
- **\`bad.pop\` و\`delete from refused\`:** طلب رُفض ثم صححه المتجر يخرج من قائمة المرفوض وحده. بدونهما تبقى القائمة تكبر، ولا يصدقها أحد.
- **\`greatest\` في العلامة:** بسبب التداخل تبدأ أول صفحة من قبل العلامة. لو كتبناها كما هي لرجعت العلامة إلى الوراء.
- **أول مدينة للعميل تبدأ من سنة 2000.** لا نعرف متى سكنها، فنقول «دائماً». وإلا صار طلبه الأول \`(unknown)\` إن فاتت ليلة.
- **\`lost\`:** نحن نملك القفل، فكل \`running\` قديم ميت بالتأكيد. ولولا القفل لما جاز هذا الحكم.
- **29 يوماً في 28 ليلة:** المتجر يبيع بعد منتصف الليل أيضاً، وطلب الواحدة صباحاً من يوم جديد.
- **\`--again\` في معاملة واحدة:** المدير لا يرى جدولاً نصف مبني، وما حُذف يبقى تاريخ حذفه.

**ما ليس فيه:** قائمة العملاء تقول مدينة اليوم فقط. فإن انتقل عميل في ليلة كان خادمنا فيها متوقفاً، عرفنا المدينة الجديدة، ولم نعرف يومها. لا كود يصلح هذا: المعلومة لم تصلنا. والحل عند المتجر، بأن يعطي تاريخ الانتقال. اعرف حدود خطك، واكتبها.`,
`The solution below was tried as it is on PostgreSQL 16: 76 tests, in about ten seconds, and then the whole of \`play.py\` in less than a minute. We changed the code on purpose, to see whether the tests notice: 69 changes, and they noticed each of them.

**Read it in this order:** \`tables.sql\`, then \`steps.py\` from its end (the dictionary \`STEPS\` is the map), then \`night.py\`, and then \`tests/test_night.py\`.

Notice:

- **Missed days need no code.** The mark says where we stopped, and not what the date of yesterday is. After two nights without a server, the third one brought everything by itself.
- **The raw data is in the database, and not in files.** A page and its mark have to be saved together, and no transaction holds both a file and a database. With millions of rows each night, the raw data moves into files, and the method changes.
- **A mistake that we made ourselves.** The first version of \`orders\` waited for an empty page before it stopped. The shop goes on selling while it is read, so the empty page never came, and the pipeline ran for ever. Now a page that is not full is the last one, and what changes after it comes tomorrow. It has a test: \`test_a_shop_that_never_rests_does_not_keep_us\`.
- **\`bad.pop\` and \`delete from refused\`:** an order that was refused and then put right by the shop leaves the list by itself. Without them the list only grows, and nobody believes it.
- **The \`greatest\` in the mark:** because of the overlap, the first page begins before the mark. Written down as it is, it would move the mark backwards.
- **The first city of a customer begins in the year 2000.** We do not know since when they have lived there, so we say “always”. Otherwise their first order would be \`(unknown)\` if a night was missed.
- **\`lost\`:** we have the lock, so any old \`running\` is certainly dead. Without the lock, nobody could say so.
- **29 days in 28 nights:** the shop also sells after midnight, and an order at one in the morning belongs to a new day.
- **\`--again\` in a single transaction:** the manager never sees a table that is half built, and what was deleted keeps its date.

**What is not in it:** the list of customers says only the city of today. If a customer moved on a night when our server was off, we learn the new city, and not the day. No code can repair that, as the information never reached us. The remedy is with the shop, which would have to give the date of the move. Know the limits of your pipeline, and write them down.`),
  solutionCode: `# ----- tables.sql -----
create table if not exists runs (
    id bigint generated always as identity primary key,
    day date not null,
    started timestamptz not null,
    ended timestamptz,
    state text not null default 'running' check (state in ('running', 'done', 'failed', 'lost')),
    steps jsonb not null default '{}'
);
create table if not exists marks (source text primary key, changed timestamptz not null);

-- Room one: what the shop sent, as it sent it.
create table if not exists raw_pages (
    id bigint generated always as identity primary key,
    run_id bigint not null references runs,
    body jsonb not null,
    cleaned boolean not null default false
);
create index if not exists pages_to_clean on raw_pages (id) where not cleaned;

-- Room two: one line for each order, with types that can be trusted.
create table if not exists orders (
    id bigint primary key,
    customer bigint not null,
    at timestamptz not null,
    status text not null check (status in ('paid', 'sent', 'refunded')),
    halalas bigint not null check (halalas >= 0),
    changed timestamptz not null,
    gone_at timestamptz,
    run_id bigint not null references runs
);
create table if not exists refused (
    id text primary key,
    raw jsonb not null,
    reason text not null,
    run_id bigint not null references runs
);
create table if not exists city_history (
    customer bigint not null,
    city text not null,
    valid_from date not null,
    valid_to date check (valid_from < valid_to),
    primary key (customer, valid_from)
);
create unique index if not exists one_open_city on city_history (customer) where valid_to is null;

-- Room three: what people read.
create table if not exists daily (
    day date not null,
    city text not null,
    orders bigint not null,
    halalas bigint not null,
    primary key (day, city)
);

# ----- source.py -----
"""source.py: the only file that talks to the shop."""
import json
import os
import time
from collections.abc import Iterator
from datetime import datetime

import httpx

PASSING = {408, 429, 500, 502, 503, 504}


class Shop:
    def __init__(self, client: httpx.Client, tries: int = 6, pause: float = 2):
        self.client, self.tries, self.pause = client, tries, pause

    @classmethod
    def from_environment(cls) -> "Shop":
        client = httpx.Client(base_url=os.environ["SHOP_URL"], timeout=30)
        return cls(client, pause=float(os.environ.get("NIGHT_PAUSE", "2")))

    def get(self, path: str, **params) -> dict:
        problem = ""
        for attempt in range(self.tries):
            if attempt:
                time.sleep(min(self.pause * 2 ** (attempt - 1), 60))
            try:
                answer = self.client.get(path, params=params)
                if answer.status_code not in PASSING:
                    answer.raise_for_status()
                    return answer.json()
                problem = f"status {answer.status_code}"
            except (httpx.TransportError, json.JSONDecodeError) as error:       # no answer, or half of one
                problem = f"{type(error).__name__}: {error}"
        raise ConnectionError(f"{path}: {self.tries} tries, the last: {problem}")

    def orders(self, after: datetime, size: int = 50) -> Iterator[list[dict]]:
        """What has changed after a moment, page after page. A page begins behind the last row of the one before, wherever that is now.

        A page that is not full is the last one. Waiting for an empty page could take for ever: the shop is open, and there is always news."""
        changed, id = after, 0
        while True:
            rows = self.get("/orders", changed_after=changed.isoformat(), id_after=id, limit=size)["orders"]
            if not rows:
                return
            last = (datetime.fromisoformat(rows[-1]["changed"]), int(rows[-1]["id"]))
            if last <= (changed, id):
                raise ValueError(f"the page after {changed}, {id} ends at {last}")
            changed, id = last
            yield rows
            if len(rows) < size:
                return

    def ids(self) -> set[int]:
        return {int(id) for id in self.get("/ids")["ids"]}

    def customers(self) -> list[dict]:
        return self.get("/customers")["customers"]

# ----- clean.py -----
"""clean.py: the rules, each a small function without a network and without a database."""
import re
from datetime import datetime
from decimal import Decimal
from typing import NamedTuple


class Order(NamedTuple):
    id: int
    customer: int
    at: datetime
    status: str
    halalas: int
    changed: datetime


def halalas(text: str) -> int:
    number = text.upper().replace("SAR", "").replace(",", "").strip()
    if not re.fullmatch(r"[0-9]+(\\.[0-9]{1,2})?", number):
        raise ValueError(f"not an amount: {text!r}")
    return int(Decimal(number) * 100)


def moment(text: str) -> datetime:
    value = datetime.fromisoformat(text)
    if value.tzinfo is None:
        raise ValueError(f"a time without a zone: {text!r}")
    return value


def order(row: dict) -> Order:
    """A row of the shop as an order, or a ValueError, KeyError or TypeError that says why not."""
    if row["status"] not in ("paid", "sent", "refunded"):
        raise ValueError(f"unknown status: {row['status']!r}")
    return Order(int(row["id"]), int(row["customer"]), moment(row["at"]), row["status"], halalas(row["total"]), moment(row["changed"]))


def cities(rows: list[dict]) -> dict[int, str]:
    """One city for each customer. The same twice is fine; two different ones are not."""
    result: dict[int, str] = {}
    for row in rows:
        id, city = int(row["id"]), " ".join(row["city"].split()).title()
        if not city or result.setdefault(id, city) != city:
            raise ValueError(f"customer {id}: {result.get(id)!r} or {city!r}?")
    return result

# ----- steps.py -----
"""steps.py: the five steps. Each may run twice, and each leaves either all of its work or none."""
from dataclasses import dataclass
from datetime import date, datetime, timedelta, timezone

import psycopg
from psycopg.types.json import Jsonb

import clean
from source import Shop

BEGINNING = datetime(2000, 1, 1, tzinfo=timezone.utc)
OVERLAP = timedelta(minutes=10)                                      # longer than the longest transaction of the shop
MOST_REFUSED = 0.1
MOST_GONE = 0.2


@dataclass
class Job:
    conn: psycopg.Connection                                         # with autocommit: each step opens its own transactions
    shop: Shop
    run_id: int
    day: date                                                        # the day that has ended
    now: datetime


def fetch_orders(job: Job) -> str:
    """From the shop into raw_pages. A page and the mark are saved together."""
    row = job.conn.execute("select changed from marks where source = 'orders'").fetchone()
    pages = count = 0
    for rows in job.shop.orders(row[0] - OVERLAP if row else BEGINNING):
        with job.conn.transaction():
            job.conn.execute("insert into raw_pages (run_id, body) values (%s, %s)", (job.run_id, Jsonb(rows)))
            job.conn.execute("""insert into marks values ('orders', %s)
                                on conflict (source) do update set changed = greatest(marks.changed, excluded.changed)""", (rows[-1]["changed"],))
        pages, count = pages + 1, count + len(rows)
    return f"{count} rows in {pages} pages"


MERGE = """
    insert into orders as o (id, customer, at, status, halalas, changed, run_id)
    select distinct on (id) id, customer, at, status, halalas, changed, %s from page order by id, changed desc
    on conflict (id) do update set customer = excluded.customer, at = excluded.at, status = excluded.status, halalas = excluded.halalas,
        changed = excluded.changed, run_id = excluded.run_id, gone_at = null
    where excluded.changed > o.changed"""


def clean_orders(job: Job) -> str:
    """From raw_pages into orders and refused. The newest version wins."""
    good, bad, count = {}, {}, 0
    with job.conn.transaction():
        pages = job.conn.execute("select id, body from raw_pages where not cleaned order by id").fetchall()
        for _, rows in pages:
            for row in rows:
                count += 1
                key = str(row.get("id"))
                try:
                    order = clean.order(row)
                except (KeyError, TypeError, ValueError) as error:
                    bad[key] = (key, Jsonb(row), f"{type(error).__name__}: {error}", job.run_id)
                    continue
                bad.pop(key, None)                                   # the shop has put it right in the meantime
                good[order.id, order.changed] = order
        if len(bad) > max(5, MOST_REFUSED * count):
            raise ValueError(f"{len(bad)} of {count} rows refused. Has the form changed? One of them: {next(iter(bad.values()))[2]}")
        job.conn.execute("create temp table page (like orders) on commit drop")
        with job.conn.cursor() as cursor:
            with cursor.copy("copy page (id, customer, at, status, halalas, changed, run_id) from stdin") as copy:
                for order in good.values():
                    copy.write_row((*order, job.run_id))
            news = cursor.execute(MERGE, (job.run_id,)).rowcount
            cursor.execute("delete from refused where id in (select id::text from page)")
            cursor.executemany("""insert into refused values (%s, %s, %s, %s)
                                  on conflict (id) do update set raw = excluded.raw, reason = excluded.reason, run_id = excluded.run_id""", list(bad.values()))
        job.conn.execute("update raw_pages set cleaned = true where id = any(%s)", ([id for id, _ in pages],))
    return f"{news} news, {len(bad)} refused"


def mark_gone(job: Job) -> str:
    """The shop says nothing about what it has deleted, so we compare the lists."""
    theirs = list(job.shop.ids())
    with job.conn.transaction():
        ours, gone = job.conn.execute("select count(*), count(*) filter (where not id = any(%s)) from orders where gone_at is null", (theirs,)).fetchone()
        if gone > max(3, MOST_GONE * ours):
            raise ValueError(f"{gone} of {ours} orders are gone? More likely, the list is not complete")
        job.conn.execute("update orders set gone_at = %s where gone_at is null and not id = any(%s)", (job.now, theirs))
    return f"{gone} gone"


def remember_cities(job: Job) -> str:
    """Keeps each city of a customer with its period. The day may run again; an earlier day than the last one may not."""
    cities = clean.cities(job.shop.customers())
    if not cities:
        raise ValueError("the list of customers is empty")
    with job.conn.transaction():
        last = job.conn.execute("select max(greatest(valid_from, valid_to)) from city_history").fetchone()[0]
        if last and job.day < last:
            raise ValueError(f"{job.day} is before {last}")
        job.conn.execute("delete from city_history where valid_from = %s", (job.day,))
        job.conn.execute("update city_history set valid_to = null where valid_to = %s", (job.day,))
        job.conn.execute("create temp table today (customer bigint primary key, city text not null) on commit drop")
        with job.conn.cursor().copy("copy today from stdin") as copy:
            for row in cities.items():
                copy.write_row(row)
        moved = job.conn.execute("""update city_history h set valid_to = %s from today t
                                    where h.customer = t.customer and h.valid_to is null and h.city <> t.city""", (job.day,)).rowcount
        job.conn.execute("""insert into city_history (customer, city, valid_from)
                            select customer, city, case when exists (select from city_history h where h.customer = t.customer) then %s else %s end
                            from today t where not exists (select from city_history h where h.customer = t.customer and h.valid_to is null)""",
                         (job.day, BEGINNING.date()))                 # never seen before: since when, we do not know
    return f"{len(cities)} customers, {moved} moved"


COUNTED = "from orders o where o.gone_at is null and o.status <> 'refunded'"
DAILY = f"""
    insert into next select d.day, coalesce(h.city, '(unknown)'), count(*), sum(d.halalas)
    from (select (o.at at time zone 'Asia/Riyadh')::date as day, o.customer, o.halalas {COUNTED}) d
    left join city_history h on h.customer = d.customer and h.valid_from <= d.day and (h.valid_to is null or d.day < h.valid_to)
    group by 1, 2"""


def build_daily(job: Job) -> str:
    """Builds the new rows beside the old ones, and shows them only if the totals are the same."""
    with job.conn.transaction():
        job.conn.execute("set transaction isolation level repeatable read")
        job.conn.execute("create temp table next (like daily) on commit drop")
        rows = job.conn.execute(DAILY).rowcount
        source = job.conn.execute(f"select count(*), coalesce(sum(o.halalas), 0) {COUNTED}").fetchone()
        ready = job.conn.execute("select coalesce(sum(orders), 0), coalesce(sum(halalas), 0) from next").fetchone()
        if source != ready:
            raise ValueError(f"the orders say {source}, and the new rows say {ready}")
        job.conn.execute("delete from daily")
        job.conn.execute("insert into daily table next")
    return f"{rows} rows"


def clean_again(job: Job) -> str:
    """For --again: the rules have changed, so every raw page is read again. All in one transaction, and what is gone stays gone."""
    with job.conn.transaction():
        job.conn.execute("create temp table gone_before on commit drop as select id, gone_at from orders where gone_at is not null")
        job.conn.execute("delete from orders")
        job.conn.execute("delete from refused")
        job.conn.execute("update raw_pages set cleaned = false")
        text = clean_orders(job)
        job.conn.execute("update orders o set gone_at = g.gone_at from gone_before g where g.id = o.id")
    return f"all again: {text}"


# name: (what comes before it, function)
STEPS = {
    "orders": ((), fetch_orders),
    "customers": ((), remember_cities),
    "clean": (("orders",), clean_orders),
    "gone": (("clean",), mark_gone),
    "daily": (("clean", "gone", "customers"), build_daily),
}

# ----- night.py -----
"""night.py: the command for the schedule, some time after midnight.

    python night.py            what is new since the last time, whenever that was
    python night.py --again    the same, and all raw pages once more, after a rule was put right

It ends with 0 only if every step is done."""
import argparse
import logging
import os
import sys
from datetime import datetime, timedelta
from graphlib import TopologicalSorter
from pathlib import Path
from zoneinfo import ZoneInfo

import psycopg
from psycopg.types.json import Jsonb

from source import Shop
from steps import STEPS, Job, clean_again

log = logging.getLogger("night")
RIYADH = ZoneInfo("Asia/Riyadh")
TABLES = (Path(__file__).parent / "tables.sql").read_text(encoding="utf-8")


def run_steps(job: Job, steps: dict) -> dict[str, str]:
    """One failure stops only what stands on it. The result says for each step what it did, or why not."""
    result: dict[str, str] = {}
    for name in TopologicalSorter({name: before for name, (before, _) in steps.items()}).static_order():
        before, function = steps[name]
        if broken := [other for other in before if not result[other].startswith("done")]:
            result[name] = f"skipped, because of {', '.join(broken)}"
        else:
            try:
                result[name] = f"done: {function(job)}"
            except Exception as error:
                log.exception("%s", name)
                result[name] = f"failed: {type(error).__name__}: {error}"[:500]
        log.info("%s %s", name, result[name])
        job.conn.execute("update runs set steps = %s where id = %s", (Jsonb(result), job.run_id))
    return result


def night(conn: psycopg.Connection, shop: Shop, now: datetime, again: bool = False) -> dict[str, str] | None:
    """One run. None means that another one is at work. The connection needs autocommit."""
    if not conn.execute("select pg_try_advisory_lock(hashtext('night'))").fetchone()[0]:
        return None
    try:
        conn.execute(TABLES)
        conn.execute("update runs set state = 'lost', ended = %s where state = 'running'", (now,))       # we have the lock, so they are dead
        day = now.astimezone(RIYADH).date() - timedelta(days=1)
        run_id = conn.execute("insert into runs (day, started) values (%s, %s) returning id", (day, now)).fetchone()[0]
        steps = STEPS | {"clean": (("orders",), clean_again)} if again else STEPS
        result = run_steps(Job(conn, shop, run_id, day, now), steps)
        good = all(text.startswith("done") for text in result.values())
        conn.execute("update runs set state = %s, ended = greatest(started, %s) where id = %s",
                     ("done" if good else "failed", now, run_id))
        return result
    finally:
        conn.execute("select pg_advisory_unlock(hashtext('night'))")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Brings what is new from the shop.")
    parser.add_argument("--again", action="store_true", help="clean all raw pages again")
    parser.add_argument("--now", type=datetime.fromisoformat, help="for trials: another time, with its zone")
    args = parser.parse_args(argv)
    now = args.now or datetime.now(RIYADH)
    if now.tzinfo is None:
        parser.error("--now needs a zone, such as 2026-06-02T02:00+03:00")
    with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
        result = night(conn, Shop.from_environment(), now, args.again)
    if result is None:
        log.warning("another run is at work")
        return 1
    return 0 if all(text.startswith("done") for text in result.values()) else 1


if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    logging.getLogger("httpx").setLevel(logging.WARNING)
    sys.exit(main())

# ----- watch.py -----
"""watch.py: looks at the results from outside, in a line of its own in the schedule. It ends with 1 if somebody has to look."""
import argparse
import os
import sys
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo

import psycopg

RIYADH = ZoneInfo("Asia/Riyadh")

VOLUME = """
    with counts as (select day, sum(orders) as orders from daily group by day)
    select coalesce((select orders from counts where day = %(day)s), 0) as count,
           percentile_cont(0.5) within group (order by orders) as usual, count(*) as weeks
    from counts where day in (select %(day)s - 7 * n from generate_series(1, 6) n)"""


def problems(conn: psycopg.Connection, now: datetime) -> list[str]:
    found = []
    yesterday = now.astimezone(RIYADH).date() - timedelta(days=1)
    last = conn.execute("select max(day) from runs where state = 'done'").fetchone()[0]
    if last is None or last < yesterday:
        found.append(f"late: the last good night was for {last}, and yesterday was {yesterday}")
    for (day, started) in conn.execute("select day, started from runs where state = 'running' and started < %s", (now - timedelta(hours=3),)):
        found.append(f"stuck: the run for {day} began at {started.astimezone(RIYADH):%d %b %H:%M}")
    if last == yesterday:                                            # a late day has no number yet, and one message is enough
        count, usual, weeks = conn.execute(VOLUME, {"day": yesterday}).fetchone()
        if count == 0 or weeks >= 3 and not usual * 0.5 <= count <= usual * 2:
            found.append(f"volume: {count} orders on {yesterday:%A} {yesterday}, and usually it is {usual or 0:.0f}")
    refused = conn.execute("select count(*), min(reason) from refused").fetchone()
    if refused[0]:
        found.append(f"refused: {refused[0]} waiting for a decision, such as: {refused[1]}")
    return found


def main() -> int:
    parser = argparse.ArgumentParser(description="Is everything well?")
    parser.add_argument("--now", type=datetime.fromisoformat, help="for trials: another time, with its zone")
    now = parser.parse_args().now or datetime.now(RIYADH)
    with psycopg.connect(os.environ["DATABASE_URL"], autocommit=True) as conn:
        found = problems(conn, now)
    print("\\n".join(found) or "all is well")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())

# ----- tests/conftest.py -----
import os
from datetime import datetime, timedelta, timezone

import httpx
import psycopg
import pytest

import night
from source import Shop

RIYADH = timezone(timedelta(hours=3))


def at(day, hour=12, minute=0, second=0):
    return datetime(2026, 6, day, hour, minute, second, tzinfo=RIYADH)


class FakeShop:
    """A shop in memory. Change its orders, cities or ids as a test needs it."""

    def __init__(self):
        self.orders, self.ids = {}, None
        self.cities = [{"id": 10, "city": "Riyadh"}, {"id": 20, "city": "Abha"}]
        self.troubles, self.asked, self.on_page = [], [], None

    def sell(self, id, when, total="50", customer=10, status="paid", changed=None):
        self.orders[id] = {"id": id, "customer": customer, "at": when.isoformat(), "status": status, "total": total,
                           "changed": (changed or when).isoformat()}

    def __call__(self, request):
        self.asked.append(request.url.path)
        if self.troubles and (trouble := self.troubles.pop(0)):
            if isinstance(trouble, Exception):
                raise trouble
            return trouble
        if request.url.path == "/ids":
            return httpx.Response(200, json={"ids": list(self.orders) if self.ids is None else self.ids})
        if request.url.path == "/customers":
            return httpx.Response(200, json={"customers": self.cities})
        query = request.url.params
        mark = (datetime.fromisoformat(query["changed_after"]), int(query["id_after"]))
        found = sorted((datetime.fromisoformat(o["changed"]), o["id"]) for o in self.orders.values())
        page = [self.orders[id] for changed, id in found if (changed, id) > mark][: int(query["limit"])]
        if self.on_page:
            self.on_page(page)
        return httpx.Response(200, json={"orders": [dict(order) for order in page]})


@pytest.fixture
def shop():
    return FakeShop()


@pytest.fixture
def client(shop):
    return Shop(httpx.Client(base_url="http://shop", transport=httpx.MockTransport(shop)), pause=0)


@pytest.fixture
def conn():
    with psycopg.connect(os.environ["TEST_DATABASE_URL"], autocommit=True) as conn:
        assert conn.info.dbname.endswith("_test"), "these tests empty their database"
        conn.execute("drop schema public cascade")
        conn.execute("create schema public")
        conn.execute(night.TABLES)
        yield conn


@pytest.fixture
def run(conn, client):
    """run(2) is the night after 1 June, at two in the morning of the second."""
    def one_night(day, hour=2, **options):
        return night.night(conn, client, at(day, hour), **options)
    return one_night


@pytest.fixture
def ask(conn):
    def question(sql):
        return conn.execute(sql).fetchall()
    return question

# ----- tests/test_clean.py -----
import pytest

import clean

ROW = {"id": 7, "customer": 10, "at": "2026-06-01T10:00:00+03:00", "status": "paid", "total": "1,250.50 SAR", "changed": "2026-06-01T10:05:00+03:00"}


@pytest.mark.parametrize("text, halalas", [("99.5", 9950), ("1,250.50 SAR", 125050), ("SAR 20", 2000), (" 7 ", 700), ("0", 0), ("0.29", 29), ("12,000,000.99", 1200000099)])
def test_amounts(text, halalas):
    assert clean.halalas(text) == halalas


@pytest.mark.parametrize("text", ["", "?", "SAR", "-5", "nan", "1.999", "1e3", "free", "1 2", "1.", ".5"])
def test_what_is_no_amount(text):
    with pytest.raises(ValueError, match="not an amount"):
        clean.halalas(text)


def test_a_good_row():
    order = clean.order(ROW)
    assert (order.id, order.customer, order.status, order.halalas) == (7, 10, "paid", 125050)
    assert order.at < order.changed


@pytest.mark.parametrize("change", [{"status": "lost"}, {"id": "x"}, {"customer": None}, {"at": "2026-06-01T10:00:00"}, {"changed": "yesterday"}, {"total": "?"}])
def test_bad_rows_say_why(change):
    with pytest.raises((ValueError, TypeError)):
        clean.order(ROW | change)


def test_a_missing_field():
    with pytest.raises(KeyError, match="total"):
        clean.order({key: value for key, value in ROW.items() if key != "total"})


def test_cities():
    assert clean.cities([{"id": 1, "city": " riyadh "}, {"id": "1", "city": "RIYADH"}, {"id": 2, "city": "al  khobar"}]) == {1: "Riyadh", 2: "Al Khobar"}
    with pytest.raises(ValueError, match="customer 1"):
        clean.cities([{"id": 1, "city": "Abha"}, {"id": 1, "city": "Taif"}])
    with pytest.raises(ValueError, match="customer 3"):
        clean.cities([{"id": 3, "city": "  "}])

# ----- tests/test_source.py -----
import httpx
import pytest

from conftest import at


def read(client, size=2):
    return [[row["id"] for row in page] for page in client.orders(at(1, 0), size)]


def test_pages(shop, client):
    for id in range(1, 6):
        shop.sell(id, at(1, 9))                                      # all in the same second
    assert read(client) == [[1, 2], [3, 4], [5]]
    assert read(client, 5) == [[1, 2, 3, 4, 5]]


def test_an_order_that_changes_while_we_read_pushes_nobody_out(shop, client):
    for id in range(1, 7):
        shop.sell(id, at(1, 9, id))
    shop.on_page = lambda page: page and page[0]["id"] == 1 and shop.sell(1, at(1, 9, 1), status="sent", changed=at(1, 20))
    assert read(client) == [[1, 2], [3, 4], [5, 6], [1]]


def test_a_shop_that_never_rests_does_not_keep_us(shop, client):
    shop.sell(1, at(1, 9))
    minutes = iter(range(1, 60))
    shop.on_page = lambda page: shop.sell(1, at(1, 9), changed=at(1, 20, next(minutes)))
    assert read(client) == [[1]]


def test_passing_troubles(shop, client):
    shop.sell(1, at(1, 9))
    shop.troubles = [httpx.Response(503), httpx.ReadTimeout("slow"), httpx.Response(200, text='{"orders": [{"id'), httpx.Response(429)]
    assert read(client) == [[1]] and len(shop.asked) == 5


def test_after_the_last_try_the_caller_hears_of_it(shop, client):
    shop.troubles = [httpx.Response(503)] * 6
    with pytest.raises(ConnectionError, match="status 503"):
        client.ids()
    assert len(shop.asked) == 6


def test_no_second_try_for_a_wrong_key(shop, client):
    shop.troubles = [httpx.Response(401)]
    with pytest.raises(httpx.HTTPStatusError):
        client.ids()
    assert len(shop.asked) == 1


def test_a_shop_that_gives_the_same_page_again(shop, client, monkeypatch):
    monkeypatch.setattr(client, "get", lambda path, **params: {"orders": [{"id": 1, "changed": at(1, 9).isoformat()}] * 2})
    with pytest.raises(ValueError, match="ends at"):
        read(client)

# ----- tests/test_night.py -----
from datetime import datetime, timezone

import psycopg
import pytest

import night
import steps
from conftest import at

DAILY = "select to_char(day, 'DD'), city, orders, halalas::int from daily order by 1, 2"


def good(result):
    return all(text.startswith("done") for text in result.values())


def test_a_night(shop, run, ask):
    shop.sell(1, at(1, 9), "50")
    shop.sell(2, at(1, 23, 59), "7.5", customer=20)
    shop.sell(3, at(2, 0, 30), "1", customer=20)
    assert good(run(2))
    assert ask(DAILY) == [("01", "Abha", 1, 750), ("01", "Riyadh", 1, 5000), ("02", "Abha", 1, 100)]
    assert ask("select to_char(day, 'DD'), state, ended >= started from runs") == [("01", "done", True)]


def test_twice_is_the_same_as_once(shop, run, ask):
    for id in range(1, 121):
        shop.sell(id, at(1, 9, id % 60), str(id))
    run(2)
    before = ask(DAILY), ask("select id, halalas, changed, run_id from orders order by id")
    assert good(run(2, 3))
    assert (ask(DAILY), ask("select id, halalas, changed, run_id from orders order by id")) == before


def test_the_second_night_asks_only_for_what_is_new(shop, run, ask):
    for id in range(1, 121):
        shop.sell(id, at(1, 9, id % 60))
    run(2)
    shop.sell(500, at(2, 9))
    result = run(3)
    assert result["orders"] == "done: 23 rows in 1 pages", "the new one, and the last ten minutes once more"
    assert result["clean"] == "done: 1 news, 0 refused"
    assert ask("select count(*) from orders") == [(121,)]


def test_an_order_that_was_saved_late(shop, run, ask):
    shop.sell(1, at(2, 1, 59))
    run(2)
    shop.sell(2, at(2, 1, 52))                                       # it was there all the time, but nobody could see it
    run(3)
    assert ask("select id from orders order by id") == [(1,), (2,)]


def test_an_old_version_that_comes_late_does_not_win(shop, run, ask, conn):
    shop.sell(1, at(1, 9), status="sent", changed=at(1, 11))
    run(2)
    shop.sell(1, at(1, 9), status="paid", changed=at(1, 10, 55))
    run(2, 3)
    assert ask("select status from orders") == [("sent",)]


def test_a_changed_order_changes_its_old_day(shop, run, ask):
    shop.sell(1, at(1, 9))
    shop.sell(2, at(1, 9))
    run(2)
    shop.sell(1, at(1, 9), status="refunded", changed=at(3, 9))
    run(4)
    assert ask(DAILY) == [("01", "Riyadh", 1, 5000)]


def test_two_versions_in_one_night(shop, run, ask, monkeypatch):
    shop.sell(1, at(1, 9), "50")
    real = steps.STEPS["clean"]
    monkeypatch.setitem(steps.STEPS, "clean", (("orders",), lambda job: "not tonight"))
    run(2)
    shop.sell(1, at(1, 9), "60", changed=at(2, 9))
    monkeypatch.setitem(steps.STEPS, "clean", real)
    assert run(3)["clean"] == "done: 1 news, 0 refused"
    assert ask("select halalas from orders") == [(6000,)]


def test_put_right_before_we_looked(shop, run, ask, monkeypatch):
    real = steps.STEPS["clean"]
    shop.sell(1, at(1, 9), "?")
    monkeypatch.setitem(steps.STEPS, "clean", (("orders",), lambda job: "not tonight"))
    run(2)
    shop.sell(1, at(1, 9), "60", changed=at(2, 9))
    monkeypatch.setitem(steps.STEPS, "clean", real)
    assert run(3)["clean"] == "done: 1 news, 0 refused" and ask("select id from refused") == []


def test_a_break_in_the_middle_loses_nothing(shop, run, ask, client):
    for id in range(1, 121):
        shop.sell(id, at(1, 9, id % 60))
    pages = []

    def cable(page):
        pages.append(page)
        if len(pages) == 2:
            raise OSError("the cable is out")
    shop.on_page = cable
    result = run(2)
    assert result["orders"].startswith("failed: OSError") and result["clean"] == "skipped, because of orders"
    assert result["customers"].startswith("done")
    assert ask("select state from runs") == [("failed",)] and ask("select count(*) from raw_pages") == [(1,)]
    shop.on_page = None
    assert good(run(2, 3)) and ask("select count(*) from orders") == [(120,)]


def test_the_mark_never_goes_back(shop, run, ask):
    for id in range(1, 121):
        shop.sell(id, at(1, 9, 1, id % 60))                          # two pages and a bit, all inside of the overlap
    run(2)
    before = ask("select changed from marks")

    def cable(page):
        shop.on_page = lambda page: 1 / 0
    shop.on_page = cable
    assert run(3)["orders"].startswith("failed: ZeroDivisionError")
    assert ask("select changed from marks") == before


def test_a_page_and_its_mark_go_together(shop, run, ask, conn):
    shop.sell(1, at(1, 9))
    conn.execute("alter table marks add constraint no check (source <> 'orders')")
    assert "CheckViolation" in run(2)["orders"]
    assert ask("select count(*) from raw_pages") == [(0,)]


def test_refused_and_put_right(shop, run, ask):
    shop.sell(1, at(1, 9), "?")
    shop.sell(2, at(1, 10))
    assert run(2)["clean"] == "done: 1 news, 1 refused"
    assert ask("select id, reason from refused") == [("1", "ValueError: not an amount: '?'")]
    run(2, 3)
    assert ask("select count(*) from refused") == [(1,)]
    shop.sell(1, at(1, 9), "5", changed=at(2, 9))
    run(3)
    assert ask("select id from refused") == [] and ask("select id, halalas from orders order by id") == [(1, 500), (2, 5000)]


def test_a_new_form_stops_the_step_and_keeps_the_old_numbers(shop, run, ask):
    shop.sell(1, at(1, 9))
    run(2)
    for id in range(2, 32):
        shop.sell(id, at(2, 9), "5 riyals" if id < 8 else "5")
    result = run(3)
    assert result["clean"].startswith("failed: ValueError: 6 of 3") and "form" in result["clean"]
    assert result["gone"] == "skipped, because of clean" and result["daily"].startswith("skipped") and ask(DAILY) == [("01", "Riyadh", 1, 5000)]
    assert ask("select count(*) from raw_pages where not cleaned") == [(1,)]


def test_after_a_rule_was_put_right(shop, run, ask, monkeypatch):
    for id in range(1, 7):
        shop.sell(id, at(1, 9 + id), "free" if id == 1 else "5")
    run(2)
    del shop.orders[6]
    run(3)
    assert ask("select count(*) from refused") == [(1,)]
    gone = ask("select id, gone_at from orders where gone_at is not null")
    old = steps.clean.halalas
    monkeypatch.setattr(steps.clean, "halalas", lambda text: 0 if text == "free" else old(text))
    run(3, 3)
    assert ask("select count(*) from refused") == [(1,)], "a page that is clean is not read again by itself"
    assert good(run(3, 4, again=True))
    assert ask("select count(*) from refused") == [(0,)] and ask(DAILY) == [("01", "Riyadh", 5, 2000)]
    assert ask("select id, gone_at from orders where gone_at is not null") == gone and gone[0][0] == 6


def test_deleted_orders(shop, run, ask):
    for id in range(1, 6):
        shop.sell(id, at(1, 9))
    run(2)
    del shop.orders[5]
    assert run(3)["gone"] == "done: 1 gone"
    assert ask("select id from orders where gone_at is not null") == [(5,)] and ask(DAILY) == [("01", "Riyadh", 4, 20000)]
    assert run(4)["gone"] == "done: 0 gone"
    shop.sell(5, at(1, 9), changed=at(4, 9))                         # it was a mistake, and the order is back
    run(5)
    assert ask("select count(*) from orders where gone_at is null") == [(5,)]


def test_a_short_list_of_ids_is_not_believed(shop, run, ask):
    for id in range(1, 21):
        shop.sell(id, at(1, 9))
    run(2)
    shop.ids = list(range(1, 16))
    result = run(3)
    assert "5 of 20 orders are gone?" in result["gone"] and result["daily"] == "skipped, because of gone"
    assert ask("select count(*) from orders where gone_at is not null") == [(0,)]
    shop.ids = list(range(1, 17))
    assert run(3, 3)["gone"] == "done: 4 gone"


def test_a_small_shop_may_lose_most_of_its_orders(shop, run):
    for id in (1, 2, 3):
        shop.sell(id, at(1, 9))
    run(2)
    shop.ids = [1]
    assert run(3)["gone"] == "done: 2 gone"


def test_an_order_that_came_and_went_in_one_night(shop, run, ask):
    shop.sell(1, at(1, 9))
    shop.ids = []
    run(2)
    assert ask("select count(*) from orders where gone_at is null") == [(0,)], "first clean, and only then compare the ids"


def test_the_day_is_that_of_riyadh(shop, client, conn, ask):
    night.night(conn, client, datetime(2026, 6, 1, 23, 0, tzinfo=timezone.utc))           # two in the morning of the second
    assert ask("select day::text from runs") == [("2026-06-01",)]


def test_the_city_of_that_day(shop, run, ask):
    shop.sell(1, at(1, 9))
    run(2)
    shop.cities[0]["city"] = "Taif"
    shop.sell(2, at(2, 9))
    assert run(3)["customers"] == "done: 2 customers, 1 moved"
    shop.sell(3, at(3, 9))
    run(4)
    shop.sell(1, at(1, 9), "9", changed=at(4, 9))
    run(5)
    assert ask(DAILY) == [("01", "Riyadh", 1, 900), ("02", "Taif", 1, 5000), ("03", "Taif", 1, 5000)]


def test_the_same_day_again_with_another_city(shop, run, ask):
    run(2)
    shop.cities[0]["city"] = "Tiaf"
    run(3)
    shop.cities[0]["city"] = "Taif"
    assert good(run(3, 3))
    history = ask("select city, to_char(valid_from, 'MM-DD'), to_char(valid_to, 'MM-DD') from city_history where customer = 10 order by valid_from")
    assert history == [("Riyadh", "01-01", "06-02"), ("Taif", "06-02", None)]
    shop.cities[0]["city"] = "Riyadh"                                # the move was a mistake altogether
    run(3, 4)
    assert ask("select city, valid_to from city_history where customer = 10") == [("Riyadh", None)]


def test_no_way_back_in_time(run):
    run(2)
    run(5)
    assert run(4)["customers"].startswith("done"), "nothing changed on the fifth, so there is nothing to protect"


def test_a_city_that_changed_later_protects_its_day(shop, run):
    run(2)
    shop.cities[0]["city"] = "Taif"
    run(5)
    assert "is before" in run(4)["customers"]


def test_a_customer_without_a_city_is_in_the_report(shop, run, ask):
    shop.sell(1, at(1, 9), customer=999)
    run(2)
    assert ask(DAILY) == [("01", "(unknown)", 1, 5000)]


def test_an_empty_list_of_customers(shop, run):
    shop.cities = []
    result = run(2)
    assert "empty" in result["customers"] and result["daily"] == "skipped, because of customers" and result["gone"].startswith("done")


def test_the_totals_are_compared(shop, run, ask, monkeypatch):
    shop.sell(1, at(1, 9), customer=999)
    shop.sell(2, at(1, 9))
    run(2)
    monkeypatch.setattr(steps, "DAILY", steps.DAILY.replace("left join", "join"))
    assert "(2, Decimal('10000'))" in run(3)["daily"]
    assert len(ask(DAILY)) == 2


def test_only_one_at_a_time(shop, run, ask, conn):
    with psycopg.connect(conn.info.dsn, password="practice", autocommit=True) as other:
        other.execute("select pg_advisory_lock(hashtext('night'))")
        assert run(2) is None and shop.asked == [] and ask("select count(*) from runs") == [(0,)]
        other.execute("select pg_advisory_unlock(hashtext('night'))")
        assert good(run(2)) and good(run(2, 3))
        assert other.execute("select pg_try_advisory_lock(hashtext('night'))").fetchone() == (True,), "we have given it back"


def test_a_run_that_died(run, ask, conn):
    conn.execute("insert into runs (day, started) values ('2026-06-01', %s)", (at(2, 1),))
    run(2)
    assert ask("select state from runs order by id") == [("lost",), ("done",)]


def test_the_command(shop, client, conn, monkeypatch, capsys):
    monkeypatch.setenv("DATABASE_URL", psycopg.conninfo.make_conninfo(conn.info.dsn, password="practice"))
    monkeypatch.setattr(night.Shop, "from_environment", lambda: client)
    assert night.main(["--now", "2026-06-02T02:00+03:00"]) == 0
    shop.cities = []
    assert night.main(["--now", "2026-06-03T02:00+03:00"]) == 1
    with pytest.raises(SystemExit):
        night.main(["--now", "2026-06-03T02:00"])
    conn.execute("select pg_advisory_lock(hashtext('night'))")
    assert night.main(["--now", "2026-06-03T02:00+03:00"]) == 1

# ----- tests/test_watch.py -----
import pytest

import watch
from conftest import at


@pytest.fixture
def four_weeks(shop, run, conn):
    """Nights in June: 10 orders on each day, and 4 on Fridays."""
    id = 0
    for day in range(1, 27):
        for n in range(4 if at(day).weekday() == 4 else 10):
            id += 1
            shop.sell(id, at(day, 9, n))
    run(27)


def test_all_is_well(four_weeks, conn):
    assert watch.problems(conn, at(27, 7)) == []                     # yesterday was a quiet Friday, as always


@pytest.mark.parametrize("count, words", [(1, ["volume: 1 orders on Friday", "usually it is 4"]), (2, []), (8, []), (9, ["volume: 9"]), (0, ["volume: 0 orders"])])
def test_the_volume_of_a_friday(four_weeks, conn, count, words):
    conn.execute("update daily set orders = %s where day = '2026-06-26'", (count,))
    if count == 0:
        conn.execute("delete from daily where day = '2026-06-26'")
    found = watch.problems(conn, at(27, 7))
    assert len(found) == bool(words) and all(word in found[0] for word in words)


def test_a_young_table_is_not_judged(shop, run, conn):
    shop.sell(1, at(1, 9))
    run(2)
    assert watch.problems(conn, at(2, 7)) == []


def test_a_young_table_with_nothing_in_it(run, conn):
    run(2)
    assert watch.problems(conn, at(2, 7)) == ["volume: 0 orders on Monday 2026-06-01, and usually it is 0"]


def test_late(four_weeks, conn):
    assert watch.problems(conn, at(28, 7)) == ["late: the last good night was for 2026-06-26, and yesterday was 2026-06-27"]
    assert len(watch.problems(conn, at(28, 0, 30))) == 1


def test_a_failed_night_is_late(four_weeks, shop, run, conn):
    shop.cities = []
    run(28)
    assert watch.problems(conn, at(28, 7))[0].startswith("late: the last good night was for 2026-06-26")


def test_nothing_ever_ran(conn):
    assert watch.problems(conn, at(2, 7)) == ["late: the last good night was for None, and yesterday was 2026-06-01"]


def test_stuck(four_weeks, conn):
    conn.execute("insert into runs (day, started) values ('2026-06-26', %s)", (at(27, 3),))
    assert watch.problems(conn, at(27, 5)) == []
    assert watch.problems(conn, at(27, 7)) == ["stuck: the run for 2026-06-26 began at 27 Jun 03:00"]


def test_refused(shop, run, conn):
    shop.sell(1, at(1, 9), "?")
    shop.sell(2, at(1, 9))
    run(2)
    assert watch.problems(conn, at(2, 7)) == ["refused: 1 waiting for a decision, such as: ValueError: not an amount: '?'"]`,
  pitfalls: [
    B('كتبت خطوة الحذف أولاً وبلا حد، و`/ids` أعطت عُشر القائمة ليلة واحدة: اختفى معظم الطلبات، والأمر انتهى بـ 0. الحد قبل الحذف.', 'You wrote the deleting step without a limit, and one night `/ids` gave a tenth of the list: most of the orders were gone, and the command ended with a 0. The limit comes before the deleting.'),
    B('استعملت ساعة الحاسوب علامة. في `play.py` التاريخ يونيو، فلن تحضر شيئاً. وفي الحقيقة ستفقد طلباً كل بضع ليال ولن تعرف.', 'You used the clock of the computer as the mark. In `play.py` it is June, so you get nothing at all. In real life you would lose an order every few nights, and never know.'),
    B('ربطت بالمدينة الحالية. كل شيء صحيح حتى ينتقل أول عميل، ثم تتغير تقارير الشهر الماضي وحدها.', 'You joined to the city of today. All is right until the first customer moves, and then the reports of last month change by themselves.'),
    B('أصلحت الفرق الذي أظهره `play.py` بلا اختبار. بعد إصلاحين يعود الأول. كل فرق يصير اختباراً صغيراً قبل أن يصير إصلاحاً.', 'You repaired a difference that `play.py` showed without writing a test. Two repairs later the first is back. Each difference becomes a small test before it becomes a repair.')
  ],
  test: [
    Q(B('اكتشفت خطأ في قاعدة تنظيف كُتبت قبل شهر. من أين تبدأ الإصلاح؟', 'You find a mistake in a cleaning rule from a month ago. Where does the repair begin?'), [B('من الخام المحفوظ', 'At the raw data that was kept'), B('من الجدول الجاهز، بأمر `update`', 'At the ready table, with an `update`'), B('من المتجر، بتحميل الشهر ثانية', 'At the shop, by loading the month again'), B('من الغد، ويبقى الماضي كما هو', 'Tomorrow, and the past stays as it is')], B('أصلح القاعدة، ثم أعد تنظيف الخام كله. والمتجر ربما غيّر الماضي منذ ذلك الحين.', 'Put the rule right, and clean all of the raw data again. The shop may have changed the past since then.')),
    Q(B('أي خطوة آمنة إن عملت مرتين؟', 'Which step is safe if it runs twice?'), [B('تستبدل يوماً كاملاً', 'One that replaces a whole day'), B('تضيف صفوف اليوم إلى الجدول', 'One that adds the rows of the day to the table'), B('تزيد المجموع بمبيعات اليوم', 'One that raises a total by the sales of the day'), B('تكتب في آخر ملف CSV', 'One that writes at the end of a CSV file')], B('بعد الاستبدال الثاني النتيجة نفسها. والباقي يضاعف.', 'After the second replacing, the result is the same. The others double it.')),
    Q(B('لماذا لا تنادي الدالة `load(day)` الدالة `date.today()` في داخلها؟', 'Why does a function `load(day)` not call `date.today()` inside?'), [B('لتستطيع إعادة أي يوم', 'So that you can load any day again'), B('لأنها بطيئة في الحلقات', 'It is slow in a loop'), B('لأنها تعطي توقيت UTC', 'It gives the time in UTC'), B('لأن القاعدة لا تفهم نوعها', 'The database does not understand its type')], B('الساعة تُقرأ مرة في الأمر، واليوم يُمرر. وهذا يجعل الاختبار ممكناً أيضاً.', 'The clock is read once, in the command, and the day is passed on. It is also what makes a test possible.')),
    Q(B('ما الفرق بين ETL وELT؟', 'What is the difference between ETL and ELT?'), [B('مكان التحويل: قبل التحميل أم بعده', 'Where the transforming happens: before loading, or after'), B('الأول لملفات CSV والثاني للواجهات', 'The first is for CSV files, and the second for services'), B('الثاني لا يحفظ البيانات الخام أبداً', 'The second never keeps the raw data'), B('الأول قديم، ولم تعد أي أداة تعمل به', 'The first is an old way, which no tool of today can still work with')], B('مع ELT يدخل الخام إلى القاعدة أولاً، ثم تحوّله أوامر SQL هناك.', 'With ELT the raw data goes into the database first, and SQL transforms it there.')),
    Q(B('البرنامج مات بعد حفظ العلامة وقبل حفظ الصفوف، وكل منهما في معاملة. ماذا يحدث الليلة القادمة؟', 'The program died after the mark was saved and before the rows were, each in a transaction of its own. What happens next night?'), [B('تضيع تلك الصفوف بلا خطأ', 'Those rows are lost, without an error'), B('تأتي الصفوف مرتين', 'The rows come twice'), B('يرفع البرنامج خطأ عند البداية', 'The program raises an error at the start'), B('يبدأ التحميل من أول التاريخ', 'The loading begins from the first day')], B('العلامة تقول «قرأتها». لذلك يُحفظ الاثنان معاً أو لا شيء.', 'The mark says “I have read them”. That is why both are saved together, or neither.')),
    Q(B('من أين تأتي قيمة العلامة الجديدة؟', 'Where does the value of the new mark come from?'), [B('من أكبر وقت تغيير وصلك', 'From the largest time of change that you got'), B('من ساعة حاسوبك بعد التحميل', 'From the clock of your computer, after the loading'), B('من ساعة القاعدة قبل التحميل', 'From the clock of the database, before the loading'), B('من منتصف ليل اليوم', 'From midnight of today')], B('الساعات تختلف، والطلبات تتغير أثناء التحميل. البيانات وحدها تعرف أين وصلت.', 'Clocks differ, and orders change while you load. Only the data knows how far you got.')),
    Q(B('كم يجب أن يكون التداخل؟', 'How long should the overlap be?'), [B('أطول من أطول معاملة عند المصدر', 'Longer than the longest transaction at the source'), B('بقدر الوقت الذي يمر بين تشغيلين متتاليين', 'As long as the time that goes by between two runs'), B('ثانية واحدة تكفي دائماً', 'One second is always enough'), B('أقصر ما يمكن، لتقل الصفوف', 'As short as it can be, to have fewer rows')], B('الطلب يظهر عندما تنتهي معاملته، بوقت أقدم. فابدأ من قبل أقدم وقت ممكن.', 'An order shows up when its transaction ends, with an older time. So begin before the oldest time that is possible.')),
    Q(B('التداخل يعيد صفوفاً رأيتها. ما الذي يجعل هذا غير ضار؟', 'The overlap brings rows again that you have seen. What makes that harmless?'), [B('دمج بالمفتاح، والأحدث يفوز', 'A merge by the key, where the newest wins'), B('حذف الجدول قبل كل تحميل', 'Emptying the table before each load'), B('`select distinct` في كل تقرير', 'A `select distinct` in each report'), B('مقارنة عدد الصفوف بأمس', 'Comparing the number of rows with yesterday')], B('الصف نفسه لا يغيّر شيئاً، والنسخة الأقدم تُهمل، والأحدث تُكتب.', 'The same row changes nothing, an older version is left out, and a newer one is written.')),
    Q(B('لماذا `/orders?page=3` خطرة وأنت تقرأ التغييرات؟', 'Why is `/orders?page=3` dangerous while you read the changes?'), [B('الصفحات تتحرك حين يتغير طلب', 'The pages move when an order changes'), B('رقم الصفحة محدود بعشر', 'There are never more than ten pages'), B('الترتيب يصير بالرقم', 'The rows are then sorted by number'), B('لا يمكن إعادة المحاولة لصفحة فشلت', 'A page that has failed cannot be asked for again')], B('طلب ينتقل إلى الآخر، فيقفز آخر إلى صفحة انتهيت منها. اطلب ما بعد صف معين.', 'One order moves to the end, and another jumps into a page that you have finished. Ask for what comes after a certain row.')),
    Q(B('خطك يقرأ حتى تأتي صفحة فارغة، والمتجر يبيع باستمرار. ما الخطر؟', 'Your pipeline reads until an empty page comes, and the shop sells all the time. What is the danger?'), [B('قد لا يتوقف أبداً', 'It may never stop'), B('يضيع آخر طلب', 'The last order gets lost'), B('تتكرر الصفحة الأولى', 'The first page comes again'), B('ترجع العلامة إلى الوراء', 'The mark goes backwards')], B('هناك دائماً جديد. صفحة غير ممتلئة تكفي للتوقف، والباقي غداً.', 'There is always something new. A page that is not full is reason enough to stop, and the rest comes tomorrow.')),
    Q(B('طلبت «ما تغيّر»، وطلب حُذف من المتجر. ماذا في الجواب؟', 'You ask for “what has changed”, and an order was deleted in the shop. What does the answer say?'), [B('لا شيء عنه', 'Nothing about it'), B('الطلب ومجموعه صفر', 'The order, with a total of zero'), B('الطلب وحالته `deleted`', 'The order, with the status `deleted`'), B('خطأ 404 للصفحة كلها', 'A 404 for the whole page')], B('إلا إن كان المصدر يضع علامة بدل الحذف. وإلا فقارن قائمة الأرقام.', 'Unless the source leaves a sign in place of deleting. If it does not, compare the list of ids.')),
    Q(B('لماذا `gone_at` بدل `delete`؟', 'Why a `gone_at`, and not a `delete`?'), [B('لتعرف متى اختفى، ولترجع عنه', 'You know when it went, and can take it back'), B('لأن `delete` أبطأ من `update`', 'A `delete` is slower than an `update`'), B('لأن المفتاح الأجنبي يمنع الحذف', 'A foreign key of another table does not allow deleting'), B('ليبقى الطلب في التقرير', 'The order then stays in the report')], B('والتقرير يتجاهل من له gone_at. وإن عاد الطلب بنسخة أحدث مُسحت العلامة.', 'The report leaves out what has a gone_at. If the order comes back in a newer version, the sign is wiped.')),
    Q(B('لماذا يكون للخطوة التي تحذف حد، وليس للتي تضيف؟', 'Why does a step that deletes have a limit, more than one that adds?'), [B('الناقص لا يلاحظه أحد', 'Nobody notices what is missing'), B('الحذف يغلق الجدول كله على الجميع', 'Deleting locks the whole table for everybody'), B('الإضافة تتراجع وحدها', 'Adding is rolled back by itself'), B('القاعدة تطلب ذلك', 'The database asks for it')], B('وقائمة ناقصة تجعل خطوة الحذف تمسح معظم ما عندك، بنجاح تام.', 'And an incomplete list makes a deleting step wipe out most of what you have, with complete success.')),
    Q(B('مكان مناسب لقاعدة «الطلب الكبير من ألف ريال»؟', 'Where does the rule “a large order is one from a thousand riyals” belong?'), [B('دالة صغيرة ومعها جدول أمثلة', 'In a small function, with a table of examples'), B('داخل حلقة التحميل، حيث يُقرأ الطلب', 'Inside the loop that loads, where the order is read'), B('في عنوان عمود التقرير', 'In the heading of a column of the report'), B('في ملف السجل', 'In the log file')], B('فتُختبر على الحدود في لحظة، ويقرأ المحاسب الأمثلة ويوافق عليها.', 'So it is tested at its edges in a moment, and the accountant reads the examples and agrees.')),
    Q(B('صفان من ألف لا يُفهمان. ماذا تفعل؟', 'Two rows of a thousand cannot be understood. What do you do?'), [B('أعزلهما مع السبب وأكمل', 'Put them aside with the reason, and go on'), B('أوقف الليلة كلها', 'Stop the whole night'), B('أضع صفراً مكان المبلغ', 'Put a zero in place of the amount'), B('أتجاوزهما بـ `continue`', 'Pass over them with a `continue`, as they are only two')], B('الباقي مفيد. والمعزولان يُسأل عنهما، ويدخلان وحدهما إن صُححا.', 'The rest is useful. The two are asked about, and go in by themselves once they are put right.')),
    Q(B('ربطت 1000 طلب بجدول العملاء، فصارت 1012. ما أول ما تفحصه؟', 'You join 1000 orders to the customers, and get 1012. What do you check first?'), [B('هل رقم العميل فريد في جدوله؟', 'Is the id unique in the table of customers?'), B('هل في الطلبات مبلغ فارغ؟', 'Is there an order without an amount?'), B('هل القاعدة بطيئة الليلة؟', 'Is the database slow tonight?'), B('هل يوجد طلب رقم عميله غير معروف؟', 'Is there an order whose customer is not in the table?')], B('عميل مرتين يعني أن كل طلب له يصير صفين. لا تعالجه بـ distinct.', 'A customer who is there twice turns each of their orders into two rows. Do not treat that with a distinct.')),
    Q(B('عميل انتقل من الرياض إلى أبها في العاشر. طلبه في التاسع يُحسب على أي مدينة؟', 'A customer moved from Riyadh to Abha on the tenth. Which city gets their order of the ninth?'), [B('الرياض، مدينته يومها', 'Riyadh, their city on that day'), B('أبها، مدينته الآن', 'Abha, their city now'), B('المدينتان بالنصف', 'Both cities, half each'), B('لا مدينة، لأنه انتقل', 'None, as they have moved since then')], B('وإلا تغيّر تقرير الشهر الماضي كلما انتقل أحد. لذلك تُحفظ النسخ ومددها.', 'Otherwise the report of last month changes whenever somebody moves. That is why versions and their periods are kept.')),
    Q(B('متى تقارن مجموع الجدول الجديد بالمصدر؟', 'When do you compare the total of the new table with the source?'), [B('بعد بنائه وقبل أن يظهر', 'After it is built, and before it is shown'), B('قبل أن يبدأ بناؤه', 'Before the building begins'), B('في الصباح، حين يفتحه المدير', 'In the morning, when the manager opens it'), B('مرة في نهاية كل شهر', 'Once, at the end of each month')], B('الخطأ الذي يظهر قبل التبديل خبر لك وحدك. وبعده خبر للجميع.', 'A mistake that is found before the change is news for you alone. After it, it is news for everybody.')),
    Q(B('خطوتان لا تعتمد إحداهما على الأخرى، وفشلت الأولى. الثانية؟', 'Two steps do not stand on each other, and the first has failed. The second?'), [B('تعمل', 'It runs'), B('تُتخطى', 'It is skipped'), B('تنتظر إلى الصباح', 'It waits until the morning'), B('تعمل ثم تتراجع', 'It runs, and is rolled back')], B('الفشل يسافر على الأسهم فقط. ولا سهم بينهما.', 'A failure travels only along the arrows, and there is no arrow between them.')),
    Q(B('سطر `cron` للخطوة الثانية بعد الأولى بعشر دقائق. متى ينكسر هذا؟', 'The second step has a line in `cron` ten minutes after the first. When does that break?'), [B('حين تتأخر الأولى ليلة', 'On a night when the first takes longer'), B('حين تنتهي الأولى مبكراً', 'When the first ends early'), B('في أول يوم من الشهر', 'On the first day of the month'), B('لا ينكسر، فعشر دقائق كثيرة', 'It does not, as ten minutes is a lot of time')], B('الوقت تخمين، والاعتماد حقيقة. اكتب ما يسبق ماذا.', 'A time is a guess, and a dependency is a fact. Write down what comes before what.')),
    Q(B('الخادم أعاد 401. كم محاولة؟', 'The server answered with a 401. How many tries?'), [B('واحدة، ثم أخبر أحداً', 'One, and then tell somebody'), B('ثلاث، مع انتظار يتضاعف', 'Three, with a wait that doubles'), B('حتى ينجح', 'Until it works'), B('واحدة كل ساعة إلى الصباح', 'One each hour until the morning')], B('المفتاح لن يصلح وحده، وتكرار الخطأ قد يغلق الحساب.', 'The key will not mend itself, and repeating the mistake may close the account.')),
    Q(B('وجدت في الجدول تشغيلاً حالته `running` منذ أمس، ومعك القفل. ماذا يعني؟', 'In the table you find a run that has been `running` since yesterday, and you hold the lock. What does it mean?'), [B('مات قبل أن يكتب نهايته', 'It died before it could write its end'), B('ما زال يعمل، فأنتظره حتى ينتهي', 'It is still at work, so you wait for its end'), B('نجح ونسي أن يخبرنا', 'It worked, and forgot to say so'), B('الجدول نفسه معطوب', 'The table itself is broken')], B('لو كان حياً لكان القفل معه. لذلك يُكتب lost ويكمل الجديد.', 'If it were alive, it would hold the lock. So it is marked as lost, and the new one goes on.')),
    Q(B('الخط يحضر ما بعد العلامة، والخادم كان متوقفاً ثلاثة أيام. ما الذي تفعله؟', 'The pipeline brings what comes after the mark, and the server was off for three days. What do you do?'), [B('لا شيء، الليلة تحضر الكل', 'Nothing, as tonight brings it all'), B('أشغّله ثلاث مرات', 'Run it three times'), B('أغيّر العلامة بيدي', 'Change the mark by hand'), B('أحمّل الشهر كله من جديد', 'Load the whole of the month again')], B('العلامة تعرف أين وقفنا، لا كم يوماً مضى. ثم راجع المجاميع مرة.', 'The mark knows where we stopped, and not how many days have gone by. Then look at the totals once.')),
    Q(B('متى تختار Airflow أو Prefect بدل `cron`؟', 'When do you choose Airflow or Prefect over `cron`?'), [B('عشرات الخطوط، وفريق', 'With dozens of pipelines, and a team'), B('أول خط تكتبه في حياتك', 'For the first pipeline of your life'), B('حين تفشل خطوة مرة', 'When a step has failed once'), B('حين تزيد الصفوف على ألف', 'When there are more than a thousand rows')], B('الأداة خادم وقاعدة تحتاج إلى رعاية. ثمنها يستحق حين يكثر الناس والخطوط.', 'The tool is a server and a database that need looking after. It is worth that price when there are many people and pipelines.')),
    Q(B('الخط نجح، والتقرير فيه عُشر المبيعات. أي فحص كان سيكشف؟', 'The pipeline ended well, and the report has a tenth of the sales. Which check would have told you?'), [B('العدد مقارنة بالمعتاد', 'The number, against the usual one'), B('رمز الخروج للأمر', 'The exit code of the command'), B('زمن التشغيل بالثواني', 'How many seconds the pipeline ran'), B('أن الجدول ليس فارغاً', 'That the table is not empty')], B('كل شيء أخضر حين تنقص البيانات عند المصدر. العدد وحده يتكلم.', 'Everything is green when the data is missing at the source. Only the number speaks.')),
    Q(B('لماذا الوسيط لا المتوسط في «المعتاد»؟', 'Why the median, and not the mean, for what is “usual”?'), [B('يوم غريب واحد لا يحركه', 'One strange day does not move it'), B('حسابه أسرع في القاعدة', 'The database works it out faster'), B('لأنه دائماً أصغر', 'It is always the smaller one'), B('لأنه لا يحتاج إلى تاريخ', 'It needs no history')], B('تخفيضات الجمعة البيضاء ترفع المتوسط أسابيع، والأوسط بعد الترتيب يبقى.', 'A day of discounts lifts the mean for weeks, while the middle one stays where it was.')),
    Q(B('أي فحص يعمل حتى إن لم يعمل الخط أبداً؟', 'Which check works even if the pipeline never ran?'), [B('عمر أحدث صف، من أمر آخر', 'The age of the newest row, from another command'), B('مقارنة المجموع في آخر خطوة', 'The comparing of the totals in the last step'), B('عدد المرفوض في خطوة التنظيف', 'The number of refused rows in the cleaning step'), B('رسالة النجاح في نهاية الخط', 'The message of success at the end')], B('ما كان داخل الخط يسكت معه. والمراقب يجب أن يكون في الخارج.', 'What is inside the pipeline is silent with it. Whoever watches has to be outside.')),
    Q(B('مشكلة مستمرة منذ ساعات. متى تصل الرسالة الثانية؟', 'A problem has been there for hours. When does the second message come?'), [B('بعد يوم، أو حين تنتهي', 'After a day, or when it is over'), B('مع كل فحص، كل ساعة', 'With each check, every hour'), B('بعد خمس دقائق للتأكيد', 'After five minutes, just to be sure'), B('لا تصل أبداً', 'It never comes')], B('الرسالة خبر. والخبر نفسه عشر مرات يعلّم الناس الكتم.', 'A message is news. The same news ten times teaches people to mute it.')),
    Q(B('ما أهم سطر في رسالة تنبيه؟', 'What is the most important line of an alert?'), [B('ماذا أفعل الآن', 'What to do now'), B('نص الخطأ كاملاً', 'The full text of the error'), B('اسم من كتب الخط', 'The name of who wrote the pipeline'), B('عنوان القاعدة وكلمة المرور', 'The address of the database and its password')], B('ومعه ماذا حدث ومنذ متى ومن ينتظر. والأسرار لا تدخل رسالة أبداً.', 'With it go what happened, since when, and who is waiting. Secrets never go into a message.')),
    Q(B('مدينة جديدة غير معروفة في طلبين. توقف التقرير أم تحذّر؟', 'Two orders have a new city that you do not know. Do you stop the report, or warn?'), [B('أحذّر، فالمجموع صحيح', 'Warn, as the total is right'), B('أوقف، فكل خطأ خطير', 'Stop, as each mistake is a danger'), B('أحذف الطلبين وأكمل', 'Delete the two orders, and go on'), B('لا هذا ولا ذاك، وأنسى', 'Neither, and forget about it')], B('أوقف حين يكذب الرقم الذي يراه الناس. هنا ينقص اسم فقط.', 'Stop when the number that people see is a lie. Here only a name is missing.')),
    Q(B('سأل المحاسب: «من أين جاء هذا الطلب؟» ما الذي يجيبه؟', 'The accountant asks: “where did this order come from?” What gives the answer?'), [B('`run_id` في صف الطلب', 'The `run_id` in the row of the order'), B('تاريخ آخر تعديل للجدول', 'The date of the last change of the table'), B('اسم الحاسوب في السجل', 'The name of the computer in the log'), B('ترتيب الصف في الجدول', 'The place of the row in the table')], B('رقم التشغيل يقود إلى سطره: متى، وبأي نسخة، وأي صفحة خام.', 'The number of the run leads to its line: when it was, with which version, and from which raw page.')),
    T(B('ما اسم الأداة في المكتبة القياسية التي ترتب خطوات يعتمد بعضها على بعض؟ (اسم الصنف)', 'What is the class of the standard library that puts steps which stand on each other in order?'), ['TopologicalSorter', 'graphlib.TopologicalSorter'], B('من الوحدة graphlib. وترفع CycleError إن كانت هناك دائرة.', 'It is in the module graphlib, and raises a CycleError if there is a circle.')),
    T(B('أكمل، ليُهمل التحديثُ النسخة القديمة: ‏`where excluded.changed ____ orders.changed`', 'Complete it, so that an old version is left out: `where excluded.changed ____ orders.changed`'), ['>'], B('ومع >= يُكتب الصف نفسه من جديد في كل تداخل، ويكذب عدد الجديد.', 'With a >= the same row is written again in each overlap, and the number of news is a lie.')),
    T(B('ماذا يطبع هذا؟\n\n```\nfrom statistics import median\nprint(median([4, 4, 90, 5]))\n```', 'What does this print?\n\n```\nfrom statistics import median\nprint(median([4, 4, 90, 5]))\n```'), ['4.5'], B('بعد الترتيب 4 و4 و5 و90، والأوسطان 4 و5، ونصف مجموعهما 4.5.', 'In order they are 4, 4, 5 and 90. The two in the middle are 4 and 5, and half of their sum is 4.5.'), null, 'from statistics import median\nprint(median([4, 4, 90, 5]))'),
    T(B('ماذا يطبع هذا؟\n\n```\ntable = {}\nfor id, changed, status in [(7, 11, "sent"), (7, 10, "paid")]:\n    if id not in table or changed > table[id][0]:\n        table[id] = (changed, status)\nprint(table[7][1])\n```', 'What does this print?\n\n```\ntable = {}\nfor id, changed, status in [(7, 11, "sent"), (7, 10, "paid")]:\n    if id not in table or changed > table[id][0]:\n        table[id] = (changed, status)\nprint(table[7][1])\n```'), ['sent'], B('وصلت paid أخيراً، لكنها أقدم. الأحدث يفوز، لا الأخير وصولاً.', 'The paid came last, but it is older. The newest wins, and not the last to arrive.'), null, 'table = {}\nfor id, changed, status in [(7, 11, "sent"), (7, 10, "paid")]:\n    if id not in table or changed > table[id][0]:\n        table[id] = (changed, status)\nprint(table[7][1])'),
    T(B('الفترة تبدأ في `2026-06-01` و`valid_to` فيها `2026-06-10`. ما آخر يوم يدخل فيها؟ اكتبه بالشكل نفسه.', 'A period begins on `2026-06-01`, and its `valid_to` is `2026-06-10`. What is the last day that belongs to it? Write it in the same form.'), ['2026-06-09'], B('البداية داخلة والنهاية خارجة، والنسخة التالية تبدأ في العاشر.', 'The start is included and the end is not: the next version begins on the tenth.')),
    T(B('ماذا يطبع هذا؟\n\n```\nfrom graphlib import TopologicalSorter\nsteps = {"daily": {"clean"}, "clean": {"raw"}, "mail": {"daily"}}\nprint(list(TopologicalSorter(steps).static_order())[-1])\n```', 'What does this print?\n\n```\nfrom graphlib import TopologicalSorter\nsteps = {"daily": {"clean"}, "clean": {"raw"}, "mail": {"daily"}}\nprint(list(TopologicalSorter(steps).static_order())[-1])\n```'), ['mail'], B('raw ثم clean ثم daily ثم mail. ولم نكتب raw خطوة، فأضافتها الأداة وحدها.', 'It is raw, clean, daily, and then mail. We did not write raw as a step, and the tool added it by itself.'), null, 'from graphlib import TopologicalSorter\nsteps = {"daily": {"clean"}, "clean": {"raw"}, "mail": {"daily"}}\nprint(list(TopologicalSorter(steps).static_order())[-1])'),
    T(B('قرأ الخط 500 صف، ورُفض 12. كم يجب أن يكون الداخل؟', 'The pipeline read 500 rows, and 12 were refused. How many must have gone in?'), ['488'], B('قُرئ = دخل + رُفض. أي رقم آخر يعني أن صفاً ضاع أو تكرر.', 'Read = kept + refused. Any other number means that a row was lost, or came twice.')),
    O(B('رتّب ليلة الخط كاملة.', 'Put the whole night of the pipeline in order.'), [B('آخذ القفل وأكتب سطر التشغيل', 'Take the lock, and write the line of the run'), B('أحضر الصفحات الخام مع العلامة', 'Bring the raw pages, with the mark'), B('أنظف وأدمج وأعزل المرفوض', 'Clean, merge, and put aside what is refused'), B('أبني الجاهز وأقارنه ثم أظهره', 'Build the ready table, compare it, and show it')], B('وفي الصباح يسأل المراقب من الخارج: هل كل شيء جديد ومعقول؟', 'And in the morning, the one who watches asks from outside.')),
    O(B('رتّب التعامل مع فرق وجده `play.py`.', 'Put in order what you do with a difference that `play.py` has found.'), [B('أقرأ رقم الطلب المختلف', 'Read the number of the order that differs'), B('أبحث عنه في الخام ثم النظيف', 'Look for it in the raw data, and then in the clean'), B('أكتب اختباراً يفشل بسببه', 'Write a test that fails because of it'), B('أصلح الكود وأشغّل الكل ثانية', 'Repair the code, and run it all again')], B('الغرفة التي يختفي فيها الطلب تقول لك أي خطوة أخطأت.', 'The room in which it vanishes tells you which step was wrong.')),
    O(B('رتّب من الأقل ضرراً إلى الأكثر، لتقرير الصباح.', 'Put these in order for the report of the morning, from the least harm to the most.'), [B('وصل في موعده وصحيح', 'It came in time, and is right'), B('صحيح، من أمس، ومعه تنبيه', 'It is right, from yesterday, with an alert'), B('من أمس، ولم يخبر أحد بذلك', 'It is from yesterday, and nobody was told'), B('جديد وخطأ، ويبدو سليماً', 'It is new and wrong, and looks fine')], B('الخطأ الصامت يكلّف أكثر من تأخر يعرفه الجميع.', 'A silent mistake costs more than a delay that everybody knows about.')),
    O(B('رتّب حفظ نسخة جديدة من سعر تغيّر اليوم.', 'Put in order how to keep a new version of a price that changed today.'), [B('أقارن سعر اليوم بالنسخة المفتوحة', 'Compare the price of today with the open version'), B('أغلق القديمة بتاريخ اليوم', 'Close the old one with the date of today'), B('أفتح الجديدة بتاريخ اليوم', 'Open the new one with the date of today'), B('أحفظ الاثنتين في معاملة واحدة', 'Save both in one transaction')], B('فلا توجد لحظة بلا سعر، ولا لحظة لها سعران.', 'So there is no moment without a price, and none with two.'))
  ]
};
