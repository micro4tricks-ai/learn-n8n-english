// Python week 13, day 6 — review, project (a collector for the practice shop API: pages, cursor, retries, what changed, files, a hand-over to n8n), test bank.
// Checked 2026-12-29 on Python 3.14 with requests 2.34.2, urllib3 2.7.0, python-dotenv 1.2.4 and openpyxl 3.1.5; the solution was run against shop_api.py of day 1.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
  goal: B('تبني جامع بيانات يأخذ كل شيء من خدمة، ويقول ما تغير، ولا يكتب تقريراً ناقصاً أبداً، ثم تختبر نفسك.', 'Build a data collector that takes everything from a service, says what changed, and never writes a short report, and then test yourself.'),
  review: [
    B('الطلب فعل ومسار وعناوين وجسم، والرد رقم حالة وعناوين وجسم. 4xx خطؤك، و5xx خطأ الخادم.', 'A request is a method, a path, headers and a body; a response is a status code, headers and a body. A 4xx is your fault, a 5xx is the server’s.'),
    B('`timeout` في كل طلب، ثم فحص الحالة، ثم `json()`.', 'A `timeout` in every request, then a check of the status, then `json()`.'),
    B('السر في `.env`، ولا يظهر في الكود ولا الرابط ولا السجل. وإذا تسرب فالإلغاء أولاً.', 'A secret lives in `.env`, and shows neither in the code, nor the URL, nor the log. If it leaked, cancel it first.'),
    B('التوقيع يُحسب من البايتات كما وصلت، ويُقارن بـ `compare_digest`.', 'A signature is computed from the bytes as they came, and compared with `compare_digest`.'),
    B('خذ كل الصفحات، وقارن العدد بـ `total`، وضع حداً أعلى للحلقة.', 'Take all of the pages, compare the count with `total`, and set a limit on the loop.'),
    B('أعد المحاولة مع 429 و5xx فقط، بانتظار يزيد، ولا تعد POST دون مفتاح تكرار.', 'Retry only on 429 and 5xx, with a wait that grows, and never a POST without an idempotency key.')
  ],
  project: B('**جامع بيانات المتجر** (`collector/`). كل صباح تريد صورة كاملة من خدمة المتجر: المنتجات والطلبات، والمجموع لكل مدينة، وما تغير منذ آخر مرة.\n\nالخادم هو `shop_api.py` من اليوم الأول، يعمل في نافذة أخرى. والأمر: `python collector.py`.\n\nثلاثة ملفات: `api.py` يعرف الخدمة وحده، و`report.py` دوال نقية وحفظ الملفات، و`collector.py` يجمعهما.\n\nالمطلوب:\n\n1. الإعدادات في `config.toml`، والمفتاح `SHOP_TOKEN` في `.env`. وإذا غاب، فرسالة واضحة.\n2. session فيها إعادة محاولة، و`timeout` في كل طلب.\n3. كل المنتجات بأرقام الصفحات، والعدد يساوي `total`. وكل الطلبات بالمؤشر، مع حد أعلى للصفحات.\n4. **خذ كل شيء أولاً، ثم اكتب.** إذا فشل أي طلب فلا يتغير ملف واحد، والخروج برمز خطأ ورسالة ليس فيها المفتاح.\n5. قارن المنتجات بـ `state.json`: الجديد، والمختفي، وما تغير سعره.\n6. الناتج في `out`: `orders.csv` و`report.xlsx` بمجموع بمعادلة و`summary.json`. والكتابة في ملف مؤقت ثم استبدال.\n7. مع `--send` تُسلم الخلاصة إلى n8n. وهذا الطلب **لا يحمل مفتاح المتجر**.\n8. `--test` بـ session وهمية: الصفحات، والتغيرات، وفشل في المنتصف لا يغير التقرير.\n\nابدأ بـ `api.py` واطبع عدد المنتجات.',
    '**The shop collector** (`collector/`). Each morning you want a full picture from the shop service: products and orders, the total of each city, and what changed since the last time.\n\nThe server is `shop_api.py` of day 1, running in another window. The command: `python collector.py`.\n\nThree files: `api.py` is the only one that knows the service, `report.py` has pure functions and the saving of files, and `collector.py` joins them.\n\nWhat is needed:\n\n1. Settings in `config.toml`, and the key `SHOP_TOKEN` in `.env`. If it is missing, a clear message.\n2. A session with retries, and a `timeout` in every request.\n3. All of the products by page numbers, with a count equal to `total`. All of the orders by the cursor, with a limit on the pages.\n4. **Take everything first, then write.** If any request fails, not one file changes, and the program ends with an error code and a message without the key in it.\n5. Compare the products with `state.json`: the new, the gone, and those with a new price.\n6. The output is in `out`: `orders.csv`, `report.xlsx` with a formula for the total, and `summary.json`. Write to a temporary file and then replace.\n7. With `--send` the summary is handed to n8n. That request does **not carry the key of the shop**.\n8. `--test` with a fake session: the pages, the changes, and a failure in the middle that does not change the report.\n\nStart with `api.py` and print the number of products.'),
  data: `# ----- config.toml -----
base_url = "http://127.0.0.1:8100/v1"
webhook = "http://127.0.0.1:8100/webhook/shop-summary"
per_page = 100
max_pages = 200

# ----- .env -----
SHOP_TOKEN=demo-token

# commands
python collector.py
python collector.py --test

# expected answers (shop_api.py runs in another window)
23 products, 12 orders, 1,650.00 SAR
  Riyadh      3 orders    480.00
  Hail        3 orders    435.00
  Abha        3 orders    390.00
  Jeddah      3 orders    345.00
  changes: 23 added, 0 gone, 0 new prices
3 products, 2 orders, 40.00 SAR
  Hail        1 orders     30.00
  Abha        1 orders     10.00
  changes: 3 added, 0 gone, 0 new prices
3 products, 2 orders, 40.00 SAR
  Hail        1 orders     30.00
  Abha        1 orders     10.00
  changes: 0 added, 0 gone, 0 new prices
stopped as it should: /products: got 3 of 4
stopped as it should: /orders: 503 busy
3 products, 2 orders, 40.00 SAR
  Hail        1 orders     30.00
  Abha        1 orders     10.00
  changes: 0 added, 0 gone, 1 new prices
    Pen: 5 -> 6
all tests passed`,
  doneIf: [
    B('الناتج يطابق المتوقع، والتشغيل الثاني يقول `0 added`.', 'The output matches the expected one, and a second run says `0 added`.'),
    B('أوقفت الخادم وشغلته: `nothing was changed`، والملفات في `out` كما هي.', 'You stopped the server and ran it: `nothing was changed`, and the files in `out` are as they were.'),
    B('غيرت سعراً في `shop_api.py` وشغلت الخادم من جديد: ظهر السعران القديم والجديد.', 'You changed a price in `shop_api.py` and restarted the server: the old and new prices showed.'),
    B('وضعت مفتاحاً خاطئاً في `.env`: الرسالة فيها 401 وليس فيها المفتاح.', 'You put a wrong key in `.env`: the message has the 401 and not the key.'),
    B('مع `--send` ظهرت الخلاصة في نافذة الخادم بعد `received:`. ومع رابط webhook خاطئ: التقرير محفوظ، والرسالة تقول ذلك.', 'With `--send` the summary showed in the window of the server after `received:`. With a wrong webhook URL the report is saved, and the message says so.'),
    B('مجموع `report.xlsx` في Excel هو 1,650.00.', 'The total of `report.xlsx` in Excel is 1,650.00.')
  ],
  solution: B('**حدود واضحة بين الملفات.** لو غيرت الخدمة شكل صفحاتها، لتغير `api.py` وحده. ولو طلب المدير ورقة أخرى، لتغير `report.py` وحده.\n\n**السطر الأول في `run` هو الأهم:** `products, orders = shop.products(), shop.orders()`. كل الطلبات قبل أي كتابة، فلا يوجد تقرير فيه منتجات اليوم وطلبات أمس.\n\n**`state.json` يُكتب في النهاية.** لو انقطع البرنامج قبله، أو لم يستلم n8n الخلاصة، فالتشغيل التالي يقارن بالحالة القديمة ولا يضيع أي تغير. ولأن `run_id` هو نفسه طوال اليوم، يعرف n8n الخلاصة المكررة.\n\n**مفاتيح JSON نصوص**، ولذلك `int(k)` عند القراءة. دونها يظهر كل منتج جديداً ومختفياً في كل مرة. وهذا خطأ لا يكشفه إلا التشغيل الثاني، وهو أول اختبار بعد التشغيل الأول.\n\n**الإرسال بـ `requests.post` لا بالـ session**، لأن مفتاح المتجر في عناوين الـ session، ولا شأن لـ n8n به.\n\n**رسائل الخطأ** فيها المسار ونوع الخطأ، لا نص الخطأ الأصلي.',
    '**Clear lines between the files.** If the service changes the form of its pages, only `api.py` changes. If the manager asks for another sheet, only `report.py` does.\n\n**The first line of `run` matters most:** `products, orders = shop.products(), shop.orders()`. All of the requests come before any writing, so there is no report with the products of today and the orders of yesterday.\n\n**`state.json` is written last.** If the program breaks off before it, or n8n does not take the summary, the next run compares with the old state and no change is lost. And as the `run_id` is the same all day, n8n can tell a summary that it already has.\n\n**The keys of JSON are text**, which is why there is an `int(k)` in the reading. Without it every product shows as new and as gone each time. Only a second run finds this mistake, and that is the first test after the first run.\n\n**It sends with `requests.post` and not with the session**, as the key of the shop is in the headers of the session and is no business of n8n.\n\n**The error messages** have the path and the kind of error, and not the text of the original one.'),
  solutionCode: `# ----- api.py -----
"""Everything that knows about the shop API. The session comes from outside, so tests need no network."""
import requests
from requests.adapters import HTTPAdapter
from urllib3.util import Retry


class ApiError(Exception):
    pass


def make_session(token):
    retry = Retry(total=4, backoff_factor=0.5, status_forcelist=[429, 500, 502, 503, 504], raise_on_status=False)
    session = requests.Session()
    session.mount("http://", HTTPAdapter(max_retries=retry))
    session.mount("https://", HTTPAdapter(max_retries=retry))
    session.headers.update({"Authorization": f"Bearer {token}", "User-Agent": "collector/1.0"})
    return session


class Shop:
    def __init__(self, session, config):
        self.session, self.base = session, config["base_url"]
        self.per_page, self.max_pages = config["per_page"], config["max_pages"]

    def get(self, path, **params):
        try:
            r = self.session.get(self.base + path, params=params, timeout=(5, 30))
            data = r.json()
        except requests.JSONDecodeError:
            raise ApiError(f"{path}: {r.status_code}, and not JSON") from None
        except requests.RequestException as e:
            raise ApiError(f"{path}: {type(e).__name__}") from None
        if r.status_code >= 400:
            raise ApiError(f"{path}: {r.status_code} {data.get('error', '') if isinstance(data, dict) else ''}")
        return data

    def products(self):
        items = {}
        for page in range(1, self.max_pages + 1):
            data = self.get("/products", page=page, per_page=self.per_page)
            items.update((p["id"], p) for p in data["items"])
            if page >= data["pages"]:
                break
        if len(items) != data["total"]:
            raise ApiError(f"/products: got {len(items)} of {data['total']}")
        return items

    def orders(self):
        items, cursor, seen = {}, None, set()
        for _ in range(self.max_pages):
            data = self.get("/orders", cursor=cursor)
            items.update((o["id"], o) for o in data["data"])
            cursor = data["next_cursor"]
            if cursor is None:
                return items
            if cursor in seen:
                break
            seen.add(cursor)
        raise ApiError("/orders: the pages do not end")

# ----- report.py -----
"""Pure functions on the data, and the files that come out of it."""
import csv
import json
import os

from openpyxl import Workbook
from openpyxl.styles import Font


def compare(old, new):
    """old and new: {id: product}. What changed since the last run?"""
    return {"added": sorted(new.keys() - old.keys()),
            "gone": sorted(old.keys() - new.keys()),
            "price": [(i, old[i]["price"], new[i]["price"]) for i in sorted(old.keys() & new.keys())
                      if old[i]["price"] != new[i]["price"]]}


def summary(products, orders):
    cities = {}
    for o in orders.values():
        count, total = cities.get(o["city"], (0, 0))
        cities[o["city"]] = (count + 1, total + o["total"])
    ranked = dict(sorted(cities.items(), key=lambda kv: (-kv[1][1], kv[0])))
    return {"products": len(products), "orders": len(orders), "revenue": sum(o["total"] for o in orders.values()),
            "cities": {city: {"orders": n, "total": total} for city, (n, total) in ranked.items()}}


def replace(path, write):
    """Writes to a temporary file first, so the old report stays if anything fails."""
    tmp = path.with_name(path.name + ".tmp")
    try:
        write(tmp)
        os.replace(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def save_json(path, data):
    replace(path, lambda tmp: tmp.write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8"))


def save_csv(path, rows, fields):
    def write(tmp):
        with open(tmp, "w", encoding="utf-8-sig", newline="") as f:
            writer = csv.DictWriter(f, fields, extrasaction="ignore")
            writer.writeheader()
            writer.writerows(rows)
    replace(path, write)


def save_excel(path, result):
    wb = Workbook()
    ws = wb.active
    ws.title = "Cities"
    ws.append(["City", "Orders", "Total"])
    for city, row in result["cities"].items():
        ws.append([city, row["orders"], row["total"]])
    end = ws.max_row
    ws.append(["Total", f"=SUM(B2:B{end})", f"=SUM(C2:C{end})"])
    for cell in ws[1] + ws[end + 1]:
        cell.font = Font(bold=True)
    for row in ws.iter_rows(min_row=2, min_col=3, max_col=3):
        row[0].number_format = "#,##0.00"
    ws.column_dimensions["A"].width = 18
    ws.freeze_panes = "A2"
    replace(path, wb.save)

# ----- collector.py -----
"""Collects the products and orders of the shop, and reports what changed.

python collector.py           writes the files in out/
python collector.py --send    also hands the summary to n8n
python collector.py --test    no network needed
"""
import json
import os
import sys
import tempfile
import tomllib
from datetime import date
from pathlib import Path

import requests
from dotenv import load_dotenv

from api import ApiError, Shop, make_session
from report import compare, save_csv, save_excel, save_json, summary


def run(folder, session, config, send=False):
    shop = Shop(session, config)
    products, orders = shop.products(), shop.orders()                # everything first: no half reports

    state_file, out = folder / "state.json", folder / "out"
    old = json.loads(state_file.read_text(encoding="utf-8")) if state_file.exists() else {"products": {}}
    changes = compare({int(k): v for k, v in old["products"].items()}, products)
    result = summary(products, orders) | {"run_id": f"shop-{date.today()}", "changes": changes}

    out.mkdir(exist_ok=True)
    save_csv(out / "orders.csv", orders.values(), ["id", "city", "total"])
    save_excel(out / "report.xlsx", result)
    save_json(out / "summary.json", result)

    print(f"{result['products']} products, {result['orders']} orders, {result['revenue']:,.2f} SAR")
    for city, row in result["cities"].items():
        print(f"  {city:<10}{row['orders']:>3} orders{row['total']:>10,.2f}")
    print(f"  changes: {len(changes['added'])} added, {len(changes['gone'])} gone, {len(changes['price'])} new prices")
    for i, before, after in changes["price"]:
        print(f"    {products[i]['name']}: {before} -> {after}")
    if send:
        try:
            r = requests.post(config["webhook"], json=result, timeout=15)   # its own request: no shop token in it
            r.raise_for_status()
        except requests.RequestException as e:
            raise SystemExit(f"the report is saved, but n8n did not take it ({type(e).__name__}): run again")
        print("  handed to n8n")
    save_json(state_file, {"products": products})                    # last: a broken run is compared again
    return result


class FakeResponse:
    def __init__(self, status_code, data):
        self.status_code, self.data = status_code, data

    def json(self):
        return self.data


class FakeSession:
    """Two pages of products and two of orders; prices and failures are set by the test."""
    def __init__(self, price=5, total=3, fail=None):
        self.price, self.total, self.fail = price, total, fail

    def get(self, url, params, timeout):
        assert timeout, "every request needs a time limit"
        path = url.rsplit("/", 1)[1]
        if path == self.fail:
            return FakeResponse(503, {"error": "busy"})
        if path == "products":
            items = [[{"id": 1, "name": "Pen", "price": self.price}, {"id": 2, "name": "Bag", "price": 90}],
                     [{"id": 3, "name": "Ink", "price": 40}]][params["page"] - 1]
            return FakeResponse(200, {"items": items, "pages": 2, "total": self.total})
        if params["cursor"] is None:
            return FakeResponse(200, {"data": [{"id": 7, "city": "Abha", "total": 10}], "next_cursor": "x"})
        return FakeResponse(200, {"data": [{"id": 8, "city": "Hail", "total": 30}], "next_cursor": None})


def test():
    config = {"base_url": "https://shop.test", "per_page": 100, "max_pages": 10}
    with tempfile.TemporaryDirectory() as tmp:
        folder = Path(tmp)
        first = run(folder, FakeSession(), config)
        assert first["revenue"] == 40 and list(first["cities"]) == ["Hail", "Abha"]
        assert first["changes"]["added"] == [1, 2, 3]
        assert run(folder, FakeSession(), config)["changes"] == {"added": [], "gone": [], "price": []}
        before = (folder / "out/summary.json").read_bytes()
        for broken in (FakeSession(total=4), FakeSession(fail="orders")):
            try:
                run(folder, broken, config)
            except ApiError as e:
                print("stopped as it should:", e)
            else:
                raise AssertionError("a broken run passed")
        assert (folder / "out/summary.json").read_bytes() == before, "a broken run changed the report"
        assert run(folder, FakeSession(price=6), config)["changes"]["price"] == [(1, 5, 6)]
        assert not list(folder.rglob("*.tmp"))
    print("all tests passed")


def main(args):
    if args == ["--test"]:
        return test()
    if args not in ([], ["--send"]):
        raise SystemExit(__doc__)
    load_dotenv()
    token = os.environ.get("SHOP_TOKEN", "").strip()
    if not token:
        raise SystemExit("SHOP_TOKEN is not set: put it in .env")
    config = tomllib.loads(Path("config.toml").read_text(encoding="utf-8"))
    try:
        with make_session(token) as session:
            run(Path("."), session, config, send=bool(args))
    except ApiError as e:
        raise SystemExit(f"nothing was changed: {e}")


if __name__ == "__main__":
    main(sys.argv[1:])`,
  pitfalls: [
    B('**أول صفحة فقط.** البرنامج يعمل والتقرير جميل، وفيه 10 منتجات من 23. قارن دائماً بـ `total`.', '**The first page only.** The program works and the report looks good, with 10 products of 23. Always compare with `total`.'),
    B('**`params={"cursor": None}`** لا ترسل المؤشر، وهذا ما نريده في أول طلب. أما النص `"None"` فيصل إلى الخادم ويرفضه.', '**`params={"cursor": None}`** does not send the cursor, which is what we want in the first request. The text `"None"` does reach the server, which refuses it.'),
    B('**`.env` في Git.** أضف `.env` و`state.json` و`out/` إلى `.gitignore` قبل أول حفظ.', '**The `.env` in Git.** Add `.env`, `state.json` and `out/` to `.gitignore` before your first commit.'),
    B('**التجربة على خدمة حقيقية.** حلقة فيها خطأ ترسل ألف طلب في دقيقة. جرّب على خادم التدريب أو بـ `FakeSession` أولاً.', '**Trying on a real service.** A loop with a mistake sends a thousand requests in a minute. Try on the practice server or with a `FakeSession` first.')
  ],
  test: [
    T(B('ما الذي يفصل بين عناوين طلب HTTP وجسمه؟ (كلمتان بالإنجليزية)', 'What separates the headers of an HTTP request from its body? (three words: an … …)'), ['an empty line', 'empty line', 'a blank line', 'blank line'], B('سطر فارغ، أي `\\r\\n\\r\\n` في النص الخام، وبعده يبدأ الجسم.', 'An empty line, which is `\\r\\n\\r\\n` in the raw text.')),
    Q(B('طلبت حذف منتج فجاء `204`، ثم رفعت `r.json()` خطأً. لماذا؟', 'You deleted a product and got a `204`, and then `r.json()` raised an error. Why?'), [B('الرد بلا جسم', 'The response has no body'), B('الحذف فشل في الخادم', 'The deletion failed'), B('الجسم HTML وليس JSON', 'The body is HTML, not JSON'), B('المفتاح انتهت مدته', 'The key has expired')], B('204 تعني نجح ولا محتوى. لا تستدع `json()` معها.', '204 means that it worked and there is no content. Do not call `json()` with it.')),
    Q(B('أي سطر يبني رابط بحث سليماً عن `حقيبة & قلم`؟', 'Which line builds a correct URL for a search with spaces and an `&`?'), ['"/search?" + urlencode({"q": text})', '"/search?q=" + text', '"/search?q=" + str(text.split())', 'f"/search?q=\'{text}\'"'], B('`urlencode` ترمز المسافة والعلامة والحروف العربية. وفي requests يكفي `params=`.', '`urlencode` encodes the space, the sign and any letters. In requests `params=` is enough.')),
    Q(B('الرد 403 والمفتاح صحيح. ما التفسير؟', 'The response is a 403, and the key is right. What does it mean?'), [B('المفتاح ليس له هذه الصلاحية', 'The key lacks this permission'), B('الخادم متوقف للصيانة', 'The server is down for maintenance'), B('الرابط فيه حرف ناقص', 'A letter is missing in the URL'), B('أرسلت طلبات كثيرة في دقيقة', 'You sent too many in a minute')], B('الخادم عرفك ورفض. اطلب الصلاحية من صاحب الحساب.', 'The server knew you and refused. Ask the owner of the account for the permission.')),
    T(B('أي فعل HTTP يستعمل للقراءة ولا يغير شيئاً؟', 'Which HTTP method is used to read and changes nothing?'), ['GET', 'get'], B('لذلك يجوز تكراره بلا خوف، وتحفظه المتصفحات.', 'So it may be repeated without fear, and browsers may cache it.')),
    Q(B('ماذا يعني أن العملية idempotent؟', 'What does it mean that an operation is idempotent?'), [B('تكرارها لا يغير النتيجة', 'Repeating it does not change the result'), B('تنفذ مرة واحدة ثم ترفض', 'It runs once and is then refused'), B('لا تحتاج إلى مفتاح أبداً', 'It never needs a key'), B('ترد خلال ثانية واحدة فقط', 'It answers within one second')], B('PUT وDELETE وGET كذلك. وPOST ليس كذلك إلا بمفتاح تكرار.', 'So are PUT, DELETE and GET. A POST is not, unless it has an idempotency key.')),
    Q(B('خادم التدريب يستمع على `127.0.0.1`. من يستطيع أن يصل إليه؟', 'The practice server listens on `127.0.0.1`. Who can reach it?'), [B('البرامج على جهازك وحده', 'Programs on your own computer'), B('كل من في شبكة المكتب', 'Everybody in the office network'), B('كل من يعرف رقم الباب 8100', 'Whoever knows the port 8100'), B('المتصفح فقط دون بايثون', 'The browser but not Python')], B('هذا العنوان لا يخرج من الجهاز، فهو مناسب للتدريب.', 'This address does not leave the computer, which suits training.')),

    Q(B('أي سطر يضع مهلة ويرسل الخيارات بشكل سليم؟', 'Which line sets a time limit and sends the options correctly?'), ['requests.get(url, params=p, timeout=10)', 'requests.get(url + str(p), timeout=10)', 'requests.get(url, json=p, wait=10)', 'requests.get(url, p, sleep=10)'], B('`params` تُرمز وتضاف إلى الرابط، و`timeout` ليس لها قيمة مبدئية.', '`params` is encoded and added to the URL, and `timeout` has no default.')),
    T(B('أي دالة في الرد ترفع `HTTPError` مع 4xx و5xx؟', 'Which method of a response raises an `HTTPError` with 4xx and 5xx?'), ['raise_for_status', 'raise_for_status()', 'r.raise_for_status()'], B('لا تفعل شيئاً مع النجاح، فضعها بعد كل طلب.', 'It does nothing on success, so put it after each request.')),
    Q(B('الخادم يرد `400: the body is not JSON`، وكتبت `requests.post(url, data=order)`. ما الإصلاح؟', 'The server answers `400: the body is not JSON`, and you wrote `requests.post(url, data=order)`. What is the cure?'), ['json=order', 'data=str(order)', 'params=order', 'files=order'], B('`data=` مع قاموس ترسل نموذجاً. و`str` تكتب علامات تنصيص مفردة، وليست JSON.', '`data=` with a dictionary sends a form, and `str` writes single quotes, which is not JSON.')),
    Q(B('أي خطأ تراه عندما يكون الخادم متوقفاً تماماً؟', 'Which error do you see when the server is not running at all?'), ['ConnectionError', 'HTTPError', 'JSONDecodeError', 'KeyError'], B('لم يصل أي رد من الخادم، فلا يوجد رقم حالة ولا جسم.', 'No response came, so there is no status code and no body.')),
    Q(B('الرد 200، و`r.json()` ترفع خطأً. ما أول ما تطبعه؟', 'The status is 200, and `r.json()` raises an error. What do you print first?'), ['r.text[:200]', 'r.status_code', 'len(r.json())', 'r.ok'], B('سترى غالباً صفحة دخول أو صيانة بصيغة HTML.', 'You will mostly see a sign-in or maintenance page in HTML.')),
    Q(B('تنزل ملفاً حجمه 2 جيجابايت. ما الخيار الذي يمنع امتلاء الذاكرة؟', 'You download a file of 2 GB. Which option keeps the memory from filling?'), ['stream=True', 'timeout=None', 'json=False', 'verify=False'], B('ثم `iter_content` قطعة قطعة، إلى ملف `.part` أولاً.', 'Then `iter_content` piece by piece, into a `.part` file first.')),
    Q(B('كيف تختبر تصرف برنامجك مع 503 دون أن يتعطل أي خادم؟', 'How do you test what your program does with a 503, with no server failing?'), [B('تمرر session وهمية ترد 503', 'Pass a fake session that answers 503'), B('تنتظر ساعات الضغط على الخدمة', 'Wait for the busy hours of the service'), B('ترسل طلبات كثيرة حتى يتعطل', 'Send so many requests that it fails'), B('تكتب رقم 503 في الرابط', 'Write the number 503 in the URL')], B('لذلك تأخذ أصنافك الـ session من الخارج ولا تنشئها في داخلها.', 'This is why your classes take the session from outside.')),

    Q(B('أين يكتب برنامجك مفتاح الخدمة؟', 'Where does your program keep the key of a service?'), [B('في متغير بيئة من `.env`', 'In an environment variable from `.env`'), B('في ثابت أول الملف', 'In a constant at the top'), B('في رابط كل طلب', 'In the URL of each request'), B('في اسم المستودع الخاص', 'In the name of a private repository')], B('و`.env` في `.gitignore`، ومعه `.env.example` بلا قيم.', 'With `.env` in `.gitignore`, and next to it a `.env.example` with no values.')),
    Q(B('`c2FyYTpkZW1vLXBhc3M=` في عنوان `Basic`. هل كلمة المرور محمية؟', '`c2FyYTpkZW1vLXBhc3M=` is in a `Basic` header. Is the password protected?'), [B('لا، base64 تُفك دون مفتاح', 'No, base64 opens with no key'), B('نعم، لأنها غير مقروءة بالعين', 'Yes, as the eye cannot read it'), B('نعم، إذا كانت أطول من 8', 'Yes, if it is longer than 8'), B('لا، لأن علامة `=` ناقصة', 'No, as an `=` is missing')], B('الترميز ليس تشفيراً. الحماية من `https` فقط.', 'Encoding is not encryption. The protection comes from `https` alone.')),
    T(B('الخدمة تعطي رمزاً عمره 3600 ثانية، وتجدده قبل 60 ثانية من نهايته. في أي ثانية تطلب الجديد؟', 'A service gives a token that lives 3600 seconds, and you renew it 60 seconds before the end. At which second do you ask?'), ['3540'], B('3600 − 60 = 3540. الهامش يمنع انتهاءه في منتصف طلب.', '3600 − 60 = 3540. The margin keeps it from ending in the middle of a request.')),
    Q(B('وصل webhook بلا عنوان توقيع. ماذا ترد؟', 'A webhook came with no signature header. What do you answer?'), ['401', '200', '302', '500'], B('مجهول المصدر. ارفض قبل أن تقرأ المحتوى، ولا تشرح السبب.', 'It comes from a stranger. Refuse before reading the content, and do not explain why.')),
    Q(B('التوقيع لا يطابق أبداً مع أن السر صحيح. ما الخطأ المشهور؟', 'The signature never agrees, though the secret is right. What is the famous mistake?'), [B('حسبته بعد تحويل JSON وكتابته', 'It was computed after rewriting the JSON'), B('استعملت `compare_digest`', '`compare_digest` was used for it'), B('أرسلت الخدمة الطلب بـ POST', 'The service sent it as a POST'), B('السر أطول من 32 حرفاً', 'The secret is over 32 letters')], B('احسبه من البايتات كما وصلت، فمسافة واحدة تغير الناتج كله.', 'Compute it from the bytes as they came, since one space changes the whole result.')),
    Q(B('تحتاج إلى قراءة الطلبات فقط، ولوحة الخدمة تعرض مفتاحاً بكل الصلاحيات. ماذا تختار؟', 'You only need to read orders, and the panel offers a key with all permissions. What do you choose?'), [B('مفتاحاً للقراءة وحدها', 'A key for reading alone'), B('المفتاح الكامل احتياطاً للمستقبل', 'The full key, just in case'), B('مفتاح زميلك لأنه يعمل', 'The key of a colleague, as it works'), B('مفتاحين كاملين للتبديل', 'Two full keys to switch between')], B('إذا تسرب مفتاح القراءة فلا أحد يستطيع أن يحذف به شيئاً.', 'If a reading key leaks, nobody can delete anything with it.')),
    O(B('تسرب مفتاح إلى GitHub. رتّب.', 'A key leaked to GitHub. Put in order.'), [B('ألغه من لوحة الخدمة', 'Cancel it in the panel of the service'), B('أنشئ جديداً وضعه في `.env`', 'Make a new one and put it in `.env`'), B('راجع ما حدث بالمفتاح القديم', 'Look at what was done with the old one'), B('أضف فحصاً يمنع تكرار ذلك', 'Add a check so that it does not happen again')], B('الإلغاء أولاً، لأن كل دقيقة والمفتاح يعمل فيها ضرر محتمل.', 'Cancelling comes first, as harm is possible each minute that the key works.')),

    Q(B('متى تنتهي الصفحات المرقمة؟ أي شرط هو الأسلم؟', 'When do numbered pages end? Which condition is the safest?'), ['page >= data["pages"]', 'len(data["items"]) < 100', 'page == 10', 'data["items"] is None'], B('الطول لا يكفي، لأن الخادم قد يعطي أقل مما طلبت.', 'The length is not enough, as the server may give less than you asked for.')),
    T(B('23 سجلاً و10 في الصفحة. كم طلباً تحتاج؟', '23 records with 10 on a page. How many requests do you need?'), ['3', 'three'], B('10 ثم 10 ثم 3. وبالحساب: `-(-23 // 10)`.', '10, then 10, then 3. As a sum: `-(-23 // 10)`.'), null, 'print(-(-23 // 10))'),
    Q(B('لماذا تحفظ المؤشرات التي مرت في مجموعة؟', 'Why do you keep the cursors that went by in a set?'), [B('لتكشف حلقة لا تنتهي', 'To find a loop that never ends'), B('لتعود إلى الصفحة السابقة', 'To go back to the page before'), B('لترسلها كلها في آخر طلب', 'To send them all in the last request'), B('لتعد المنتجات', 'To count the products')], B('خطأ في الخدمة قد يعيد المؤشر نفسه، فيدور برنامجك إلى الأبد.', 'A fault in the service may return the same cursor, and your program turns forever.')),
    Q(B('جاء `429` ومعه `Retry-After: 30`. ماذا يفعل برنامج مهذب؟', 'A `429` came with `Retry-After: 30`. What does a polite program do?'), [B('ينتظر 30 ثانية ثم يكمل', 'Waits 30 seconds and goes on'), B('يعيد 30 مرة بسرعة', 'Tries 30 times quickly'), B('يستعمل مفتاحاً آخر فوراً', 'Uses another key at once'), B('يتجاهل الطلب ويكمل الباقي', 'Drops that request and goes on')], B('تجاهله قد يمنع مفتاحك ساعات. وتجاوز الطلب يعني بيانات ناقصة.', 'Ignoring it may shut your key out for hours, and dropping the request means missing data.')),
    Q(B('أي قائمة سليمة لـ `status_forcelist`؟', 'Which list is right for `status_forcelist`?'), ['[429, 500, 502, 503, 504]', '[400, 401, 404, 422, 429]', '[200, 201, 204, 301, 302]', '[404, 500, 501, 505, 511]'], B('الحالات العابرة فقط. 401 و404 و422 لا تتغير بالتكرار.', 'Only the passing ones. 401, 404 and 422 do not change by repeating.')),
    Q(B('لماذا لا تعيد `Retry` طلبات POST من نفسها؟', 'Why does `Retry` not repeat a POST by itself?'), [B('قد يكون الأول نُفذ فعلاً', 'The first may have been done'), B('POST لا يرد بأخطاء 5xx أبداً', 'A POST never gets a 5xx'), B('جسم الطلب يُحذف بعد الإرسال', 'The body is deleted after sending'), B('الخوادم تمنع POST مرتين', 'Servers forbid two of them')], B('التكرار قد ينشئ طلبين. اسمح به فقط مع مفتاح تكرار.', 'Repeating may create two orders. Allow it only with an idempotency key.')),
    T(B('أي خيار في `Retry` يجعل الانتظار يزيد بين المحاولات؟', 'Which option of `Retry` makes the wait grow between tries?'), ['backoff_factor', 'backoff_factor='], B('قيمته المبدئية صفر، فلا انتظار إذا نسيته.', 'Its default is zero, so there is no wait if you forget it.')),
    Q(B('المزامنة التزايدية تعتمد `created_at`. أي تغير يضيع؟', 'An incremental sync goes by `created_at`. Which change is lost?'), [B('طلب قديم أُلغي اليوم', 'An old order cancelled today'), B('طلب جديد وصل قبل دقيقة', 'A new order from a minute ago'), B('أول طلب في السنة', 'The first order of the year'), B('طلب مبلغه صفر', 'An order with a total of zero')], B('تاريخ إنشائه قديم، فلا يدخل في الجديد. استعمل `updated_at`.', 'It was created long ago, so it is not among the new. Use `updated_at`.')),
    Q(B('كيف تعرف بالسجلات المحذوفة من الخدمة؟', 'How do you learn of records that were deleted in the service?'), [B('مزامنة كاملة بين وقت وآخر', 'A full sync from time to time'), B('تطلب `?since=` بتاريخ أقدم', 'Ask with an older `?since=`'), B('تنتظر رداً فيه الحالة 404', 'Wait for a response with a 404'), B('تزيد `per_page` إلى الحد', 'Raise `per_page` to the limit')], B('ما حُذف لا يظهر في «ما تغير»، إلا إذا أعطتك الخدمة قائمة بالمحذوف.', 'What was deleted does not show in “what changed”, unless the service gives you a list of deletions.')),

    Q(B('ما أفضل ما ترسله إلى n8n بعد تحليل ملف كبير؟', 'What is best to send to n8n after working through a big file?'), [B('خلاصة قصيرة ومعها رقم التشغيل', 'A short summary with the run number'), B('كل الصفوف في قائمة واحدة طويلة', 'All of the rows in one long list'), B('الملف الأصلي بصيغة نص', 'The original file as text'), B('كود بايثون لينفذه هناك', 'The Python code to run there')], B('الخلاصة تكفي للتوزيع، ورقم التشغيل يمنع n8n من إرسالها مرتين.', 'And the run number keeps n8n from passing it on twice.')),
    T(B('ما اسم البوت الذي تنشئ عنده بوتات Telegram؟', 'What is the name of the bot where you make Telegram bots?'), ['BotFather', '@BotFather', 'botfather'], B('يعطيك رمز البوت، ومكانه ملف `.env` مثل أي سر آخر.', 'It gives you the token, whose place is `.env` like any secret.')),
    Q(B('اسم عميل فيه `&` في رسالة `parse_mode="HTML"`. ماذا تفعل به؟', 'A customer name has an `&` in a message with `parse_mode="HTML"`. What do you do to it?'), ['escape(name)', 'name.encode()', 'urlencode(name)', 'repr(name)'], B('`html.escape` تحوله إلى `&amp;`، ودونها قد ترفض الخدمة الرسالة.', '`html.escape` turns it into `&amp;`; without it the service may refuse the message.')),
    Q(B('أي رسالة تنبيه أفضل؟', 'Which alert message is the best?'), ['"3 products are out of stock. Run: stock.py --list"', '"The stock check job has now been completed on the server"', '"WARNING!!! Problem in the system, please check it"', '"Traceback (most recent call last): File stock.py..."'], B('تبدأ بالنتيجة، ثم تقول للقارئ ماذا يفعل بعدها.', 'It starts with the result, and says what to do next.')),
    Q(B('إرسال التنبيه نفسه فشل. ماذا يحدث للبرنامج؟', 'The alert itself failed to go out. What happens to the program?'), [B('يكمل ويسجل ذلك', 'It goes on and logs it'), B('يتوقف ويلغي ما حفظه', 'It stops and undoes its work'), B('يرسل حتى تنجح المحاولة', 'It sends until one works'), B('يعيد العمل كله من البداية', 'It does all the work again')], B('التنبيه يخبر عن العمل، ولا يجوز أن يفسده.', 'An alert tells about the work, and must not spoil it.')),
    Q(B('سير عمل في n8n فيه خمس عقد Code طويلة متتالية. ماذا تقترح؟', 'An n8n workflow has five long Code nodes in a row. What do you suggest?'), [B('خدمة بايثون واحدة يناديها', 'One Python service that it calls'), B('عقدة سادسة تجمع نتائج الخمس', 'A sixth node to join the five'), B('نقل كل سير العمل إلى بايثون', 'Moving the whole workflow to Python'), B('تركها، فالعدد لا يهم', 'Leaving it, as the number does not matter')], B('المنطق الطويل يحتاج إلى اختبارات. و n8n يبقى للحدث والتوزيع.', 'Long logic needs tests. n8n stays for the event and for passing things on.')),

    Q(B('في المشروع، لماذا تُطلب كل البيانات قبل كتابة أي ملف؟', 'In the project, why is all the data asked for before any file is written?'), [B('حتى لا يخرج تقرير نصفه قديم', 'So no report is half old'), B('لأن Excel لا يقبل كتابة متأخرة', 'Because Excel refuses late writing'), B('لتكون الطلبات أسرع', 'To make the requests faster'), B('لأن الخادم يغلق بعد الكتابة', 'Because the server closes after it')], B('إما كل شيء من التشغيل نفسه، وإما لا شيء يتغير.', 'Either everything is of the same run, or nothing changes.')),
    Q(B('بعد `json.loads` ظهر كل منتج جديداً ومختفياً معاً. ما السبب؟', 'After a `json.loads` each product shows as both new and gone. Why?'), [B('مفاتيح JSON نصوص لا أعداد', 'The keys of JSON are text, not numbers'), B('الخادم غيّر أرقام المنتجات كلها', 'The server changed all of the numbers'), B('الملف حُفظ مرتين في التشغيل', 'The file was saved twice in one run'), B('المقارنة تحتاج إلى ترتيب', 'The comparison needs sorting')], B('`"7"` ليست `7`. حولها بـ `int(k)` عند القراءة.', '`"7"` is not `7`. Turn them with `int(k)` when you read.')),
    T(B('أي ملف في المشروع يعرف شكل صفحات الخدمة وحده؟', 'Which file of the project is the only one that knows the form of the pages?'), ['api.py', 'api'], B('إذا غيرت الخدمة شيئاً فالتعديل في مكان واحد.', 'If the service changes something, the edit is in one place.')),
    Q(B('لماذا يُرسل إلى n8n بـ `requests.post` لا بـ session المتجر؟', 'Why does it send to n8n with `requests.post` and not with the session of the shop?'), [B('مفتاح المتجر في عناوينها', 'It has the shop key in its headers'), B('الـ session لا ترسل POST', 'A session cannot send a POST'), B('n8n لا يقبل اتصالاً مفتوحاً', 'n8n refuses open connections'), B('الـ session انتهت مدتها', 'The session has expired')], B('session لكل خدمة، وإلا ذهب السر إلى من لا يحتاجه.', 'One session for each service, or a secret goes to somebody who does not need it.')),
    O(B('رتّب عمل الجامع.', 'Put in order the work of the collector.'), [B('اقرأ الإعدادات والمفتاح', 'Read the settings and the key'), B('خذ المنتجات والطلبات', 'Take the products and orders'), B('قارن بالحالة السابقة', 'Compare with the last state'), B('اكتب التقارير', 'Write the reports'), B('سلّم الخلاصة إلى n8n', 'Hand the summary to n8n'), B('احفظ الحالة الجديدة', 'Save the new state')], B('الحالة في النهاية، فلا يضيع تغير إذا انقطع قبلها.', 'The state comes last, so no change is lost if it breaks off before.')),
    Q(B('شغّلت الجامع والخادم متوقف. ما الناتج السليم؟', 'You ran the collector while the server is down. What is the right outcome?'), [B('رسالة، ورمز خطأ، وملفات كما هي', 'A message, an error code, files as they were'), B('تقرير فارغ، ورسالة نجاح', 'An empty report and a success message'), B('حذف `out` ثم رسالة خطأ على الشاشة', 'A deleted `out` and then an error message'), B('انتظار حتى يعود الخادم مهما طال', 'Waiting for the server, however long')], B('تقرير فارغ يقنع المدير أنه لا توجد مبيعات. الصمت أو الكذب أسوأ من التوقف.', 'An empty report tells the manager that there were no sales. A lie is worse than a stop.'))
  ]
};
