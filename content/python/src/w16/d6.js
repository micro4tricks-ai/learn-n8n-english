// Python week 16, day 6 — review, the month 4 project (a price watcher that reads a shop politely, checks what it read, and tells only what is worth it), test bank.
// Checked 2026-12-29 on Python 3.14 with requests 2.34.2 and beautifulsoup4 4.15.0: the tests, six walks over shop_site.py, one real walk over HTTP for each day of the shop,
// sending to a local receiver (accepted, refused with a 500, nobody there), a lock left by another copy, the report at 390 and 900 pixels and as a PDF (2 pages). Not sent to a real Telegram chat or n8n.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مراجعة ومشروع الشهر والاختبار', 'Review, month project and test'),
  goal: B('تبني مراقب أسعار كاملاً: يزور المتجر باحترام، ولا يصدق كل ما يقرأ، ولا يرسل إلا ما يستحق، ثم تختبر نفسك في الأسبوع كله.', 'Build a complete price watcher: it visits the shop with respect, does not believe all that it reads, and sends only what is worth it. Then test yourself on the whole week.'),
  review: [
    B('ملف تصدير أو API رسمي أولاً. وجمع البيانات من الصفحات آخر الحلول.', 'An export file or an official API comes first. Reading pages is the last resort.'),
    B('اسأل `robots.txt`، وعرّف بنفسك في `User-Agent`، وانتظر بين الطلبات، وتوقف عند 403.', 'Ask `robots.txt`, say who you are in the `User-Agent`, wait between requests, and stop at a 403.'),
    B('مرّر `r.content` إلى Beautiful Soup، وابدأ من البطاقة، وتوقع أن يكون أي عنصر ناقصاً.', 'Pass `r.content` to Beautiful Soup, start from the card, and expect any element to be missing.'),
    B('اتبع «التالي» بحد أعلى وبمجموعة لما زرته، واحفظ الصفحات، وسجل ما فشل.', 'Follow “next” with a limit and a set of what you visited, keep the pages, and write down what failed.'),
    B('البيانات ليست في المصدر؟ الرابط الخفي، ثم JSON داخل الصفحة، ثم Playwright.', 'Is the data not in the source? The hidden address, then JSON inside the page, then Playwright.'),
    B('افحص قبل أن تحفظ، وقارن بآخر ما أخبرت به، واصمت حين لا جديد.', 'Check before you save, compare with what you told last, and be silent when there is nothing new.')
  ],
  project: B('**مشروع الشهر الرابع: مراقب الأسعار** (`price_watch/`). محل صغير يشتري من متجر على الإنترنت ليس له API. وفي كل يوم يفتح أحدهم صفحاته ليرى هل تغير سعر. اجعل برنامجاً يفعل ذلك أربع مرات في اليوم.\n\nوفيه كل ما تعلمته هذا الشهر: طلبات تصمد (13)، وتقرير HTML يُطبع (14)، وإرسال إلى n8n (13 و15)، وقراءة الصفحات (16).\n\nالملفات: `config.toml` ما يتغير من متجر إلى آخر، و`shop.py` وحده يعرف شكل الموقع، و`report.py` التقرير، و`watch.py` المقارنة والأوامر، و`test_watch.py`. والموقع `shop_site.py` من اليوم الأول، انسخه إلى المجلد.\n\nالمطلوب:\n\n1. زيارة مهذبة: `robots.txt` من الكود، و`User-Agent` صادق، وانتظار لا يقل عن `Crawl-delay`.\n2. نصف قائمة لا تُستعمل: إذا فشلت صفحة، فهذا المرور كله لا يُحفظ.\n3. حارس قبل الحفظ: عدد أقل من نصف المعتاد، أو أكثر من خُمس الأسعار مفقود.\n4. المقارنة بـ**آخر ما أُخبر به**، بحدين معاً: نسبة ومبلغ. و«اختفى» بعد غيابين متتاليين.\n5. رسالة واحدة في المرور على الأكثر. والعطل يُقال مرة حين يبدأ ومرة حين ينتهي. وسطر في الأسبوع يقول إن البرنامج حي.\n6. إذا رُفضت الرسالة، لا يُحفظ أنها قيلت، فتعود في المرور التالي.\n7. `report.html` فيه أرخص عشرة برسم، وكل المنتجات وأقل سعر رأيته لكل منها.\n8. `--practice 1 2 2 3 3 2` يمر على ستة أيام من موقع التدريب في عشرين ثانية تقريباً.\n9. فحوص بلا شبكة: `get` تأتي من الخارج، فيعطيها الفحص صفحات من عنده.\n\nابدأ بـ `read_page` وفحصها، ثم `compare` وفحوصها، ثم `walk`. والشبكة أخيراً.',
    '**The month 4 project: a price watcher** (`price_watch/`). A small shop buys from an online store that has no API. Every day someone opens its pages to see if a price has changed. Make a program that does it four times a day.\n\nAll that you learned this month is in it: requests that last (13), an HTML report that prints (14), sending to n8n (13 and 15), and reading pages (16).\n\nThe files: `config.toml` has what changes from one shop to another, `shop.py` is the only one that knows how the site looks, `report.py` is the report, `watch.py` has the comparison and the commands, and then `test_watch.py`. The site is `shop_site.py` of day 1: copy it into the folder.\n\nWhat is needed:\n\n1. A polite visit: `robots.txt` from the code, an honest `User-Agent`, and a wait of at least the `Crawl-delay`.\n2. Half a list is not used: if one page fails, nothing of this walk is saved.\n3. A guard before the saving: a count under half of the usual, or more than a fifth of the prices lost.\n4. The comparison is with **what was told last**, with two limits together: a percentage and an amount. A product is “gone” after two misses in a row.\n5. One message for a walk at most. Trouble is told once when it starts and once when it ends. A line each week says that the program is alive.\n6. If the message is refused, it is not kept as told, so it comes again on the next walk.\n7. `report.html` has the ten cheapest with a chart, and all products with the lowest price you have seen for each.\n8. `--practice 1 2 2 3 3 2` walks over six days of the practice site in about twenty seconds.\n9. Tests with no network: `get` comes from outside, so the test gives it pages of its own.\n\nStart with `read_page` and its test, then `compare` and its tests, then `walk`. The network comes last.'),
  data: `# ----- config.toml -----
# price_watch/config.toml: everything that changes from one shop to another
start = "http://127.0.0.1:8200/catalogue/page-1.html"
agent = "price-watch/1.0 (+https://example.com/bot)"   # your own page or address, so that they can reach you
wait = 1.0                 # seconds between requests; a longer Crawl-delay in robots.txt wins
max_pages = 30
prices = [".price"]        # tried in this order; the second layout of the shop needs "[data-role=amount]"
percent = "2"              # a change is told when it reaches both limits
amount = "1.00"
# shop_site.py: copy the practice shop of day 1 into the same folder

# commands
python test_watch.py
python watch.py --practice 1 2 2 3 3 2

# expected answers
ok test_reading
ok test_half_a_list_is_refused
ok test_threshold
ok test_guard
ok test_slow_rise_is_told
ok test_gone_needs_two_full_walks
ok test_message_that_fails_comes_again
ok test_weekly_line
ok test_message_and_report
all tests passed
--- walk 1: day 1 of the shop
The watch has started: 20 products, 19 with a price.
--- walk 2: day 2 of the shop
Prices changed: 2, new: 1, gone: 0
down 20%: حقيبة ظهر, 42.50 -> 34.00
up 11%: كرسي مكتب, 117.50 -> 129.90
new: Headset
--- walk 3: day 2 of the shop
Prices changed: 0, new: 0, gone: 1
gone: Envelope
--- walk 4: day 3 of the shop
The watch cannot trust the shop page: 19 of 20 products lost their price. Nothing was saved. Look at shop.py and config.toml.
--- walk 5: day 3 of the shop
(no message)
--- walk 6: day 2 of the shop
The shop page can be read again.
snapshots: 4`,
  doneIf: [
    B('الناتج يطابق المتوقع، والمرور الخامس صامت مع أن العطل مستمر.', 'The output matches the expected one, and the fifth walk is silent although the trouble goes on.'),
    B('أضفت `"[data-role=amount]"` إلى `prices` في `config.toml`، فمر اليوم الثالث دون عطل ودون رسالة أسعار.', 'You added `"[data-role=amount]"` to `prices` in `config.toml`, and day 3 went by with no trouble and no message about prices.'),
    B('فتحت `practice/report.html` في المتصفح وعلى عرض الهاتف، وطبعته PDF: الأسماء العربية سليمة، و`Pen <blue>` ظاهرة كما هي.', 'You opened `practice/report.html` in the browser and at the width of a phone, and printed it to a PDF: the Arabic names are right, and `Pen <blue>` shows as it is.'),
    B('شغّلت `python shop_site.py 1` في نافذة و`python watch.py` في أخرى مرتين: الأولى تبدأ المراقبة، والثانية صامتة.', 'You ran `python shop_site.py 1` in one window and `python watch.py` in another, twice: the first starts the watch, and the second is silent.'),
    B('أرسلت بـ `--send` إلى Webhook تجريبي في n8n، ثم أوقفت n8n وغيّرت اليوم: الخبر لم يضع، ووصل بعد أن عاد n8n.', 'You sent with `--send` to a test Webhook in n8n, then stopped n8n and changed the day: the news was not lost, and came after n8n was back.'),
    B('تستطيع أن تشرح لماذا `shop.py` هو الملف الوحيد الذي تغيره لمتجر آخر.', 'You can explain why `shop.py` is the only file that you change for another shop.')
  ],
  solution: B('**ثلاث طبقات.** `shop.py` يعرف الموقع والشبكة. والدوال `guard` و`worth_telling` و`compare` و`message` تفكر فقط: قواميس تدخل وتخرج، بلا ملف ولا شبكة، ولهذا فحوصها أسطر قليلة. و`walk` تجمع الاثنين، وتأخذ `read` و`send` و`now` من الخارج. ففي الفحص تعطيها دالة تفشل، وفي التدريب موقعاً على جهازك، وفي العمل الموقع الحقيقي.\n\n**`state.json` يحفظ ما قيل، لا ما رُئي.** اللقطات لما رُئي. ولهذا يُكشف الارتفاع البطيء، ولا يُقال الخبر مرتين.\n\n**ترتيب الأسطر الأخيرة في `walk` مقصود:** اللقطة، ثم التقرير، ثم الرسالة، ثم الحالة. إذا فشل الإرسال فالحالة قديمة، ويعود الخبر في المرور التالي. ولو عكست الأخيرين لضاع.\n\n**`CannotRead` بدل نصف قائمة.** كل ما يمنع القراءة الكاملة يصير خطأ واحداً: صفحة فشلت، أو حلقة، أو `robots.txt` مغلق. ولا يوجد طريق يعيد قائمة ناقصة دون أن تعلم.\n\n**سجل بلا سر.** نص خطأ `requests` فيه العنوان، وعنوان Telegram فيه الرمز. فيُكتب نوع الخطأ وحده.\n\n**ما بقي لك:** المجدول في الأسبوع العشرين، ورسم تاريخ السعر من اللقطات في الأسبوع نفسه.',
    '**Three layers.** `shop.py` knows the site and the network. The functions `guard`, `worth_telling`, `compare` and `message` only think: dictionaries go in and come out, with no file and no network, which is why their tests are a few lines. `walk` puts the two together, and gets `read`, `send` and `now` from outside. In a test you give it a function that fails, in practice a site on your computer, and at work the real one.\n\n**`state.json` keeps what was told, not what was seen.** The snapshots are for what was seen. This is why a slow rise is found, and news is not told twice.\n\n**The order of the last lines of `walk` is on purpose:** the snapshot, the report, the message, and then the state. If the sending fails, the state is still the old one, and the news comes again on the next walk. With the last two the other way round, it would be lost.\n\n**`CannotRead` in place of half a list.** All that keeps you from a full reading becomes one error: a page that failed, a ring, or a closed `robots.txt`. There is no way to get a list with parts missing and not know it.\n\n**A log with no secret.** The text of a `requests` error has the address in it, and the address of Telegram has the token. So only the kind of the error is written.\n\n**What is left for you:** the scheduler in week 20, and a chart of the price history from the snapshots in the same week.'),
  solutionCode: `# ----- shop.py -----
"""The only file that knows this shop: visiting it politely, and reading its pages."""
import re
import time
from decimal import Decimal
from urllib.parse import urljoin, urlsplit
from urllib.robotparser import RobotFileParser

import requests
from bs4 import BeautifulSoup
from requests.adapters import HTTPAdapter
from urllib3.util import Retry


class CannotRead(Exception):
    """The list was not read to its end. What was read is not used."""


class Visitor:
    """One session, the rules of robots.txt, and a wait between two requests."""
    def __init__(self, start, agent, wait):
        self.agent, self.last = agent, 0.0
        self.session = requests.Session()
        self.session.headers["User-Agent"] = agent
        tries = HTTPAdapter(max_retries=Retry(total=2, backoff_factor=1, status_forcelist=(429, 502, 503, 504)))
        self.session.mount("http://", tries)
        self.session.mount("https://", tries)
        self.rules = RobotFileParser()
        answer = self.session.get(urljoin(start, "/robots.txt"), timeout=15)
        if answer.status_code >= 500 or answer.status_code in (401, 403):
            raise CannotRead(f"robots.txt answered {answer.status_code}: the shop is closed to us for now")
        self.rules.parse(answer.text.splitlines() if answer.ok else [])
        self.wait = max(wait, self.rules.crawl_delay(agent) or 0)

    def get(self, url):
        if not self.rules.can_fetch(self.agent, url):
            raise CannotRead(f"robots.txt closes {url}")
        time.sleep(max(0.0, self.last + self.wait - time.monotonic()))
        answer = self.session.get(url, timeout=15)
        self.last = time.monotonic()
        answer.raise_for_status()
        return answer.content


def read_page(html, url, selectors):
    """The products of one page as {key: {"name", "price"}}, and the address of the next page or None."""
    soup = BeautifulSoup(html, "html.parser")
    items = {}
    for card in soup.select("article.product"):
        link = card.select_one("h3 a[href]")
        tag = next((found for found in map(card.select_one, selectors) if found), None)
        number = re.search(r"\\d[\\d,]*(?:\\.\\d+)?", tag.get_text()) if tag else None
        items[urlsplit(urljoin(url, link["href"])).path] = {      # the path: a new name or place changes nothing
            "name": link.get("title") or link.get_text(strip=True),
            "price": Decimal(number[0].replace(",", "")) if number else None}
    after = soup.select_one("li.next a[href]")
    return items, urljoin(url, after["href"]) if after else None


def read_shop(get, start, selectors, max_pages):
    """All of the products, or CannotRead. Half of a list would look like products that are gone."""
    items, seen, url = {}, set(), start
    try:
        while url:
            if url in seen or len(seen) == max_pages or urlsplit(url).netloc != urlsplit(start).netloc:
                raise CannotRead(f"stopped after {len(seen)} pages at {url}")
            seen.add(url)
            found, url = read_page(get(url), url, selectors)
            items |= found
    except requests.RequestException as e:
        raise CannotRead(f"page {len(seen)} failed: {type(e).__name__}") from e
    return items

# ----- report.py -----
"""One HTML page from the last walk. Every text from the shop goes through escape."""
from html import escape

PAGE = """<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Prices {when}</title>
<style>
@page {{ size: A4; margin: 15mm }}
body {{ font: 16px/1.5 system-ui, sans-serif; color: #1d2733; max-width: 46rem; margin: 2rem auto; padding: 0 1rem }}
table {{ border-collapse: collapse; width: 100% }}
th, td {{ padding: .4rem .6rem; border-bottom: 1px solid #d5dbe1; text-align: start }}
.number {{ text-align: end; font-variant-numeric: tabular-nums; white-space: nowrap }}
thead {{ display: table-header-group }}
tr {{ break-inside: avoid }}
.bar {{ background: #2f6f8f; height: .8rem; min-width: 2px; print-color-adjust: exact }}
</style></head><body>
<h1>Prices on {when}</h1>
<p>{summary}</p>
<h2>The ten cheapest</h2>
<table><thead><tr><th>Product</th><th class="number">Price</th><th style="width: 40%"><span aria-hidden="true"></span></th></tr></thead><tbody>
{cheapest}
</tbody></table>
<h2>All products</h2>
<table><thead><tr><th>Product</th><th class="number">Price</th><th class="number">Lowest so far</th></tr></thead><tbody>
{rows}
</tbody></table>
</body></html>
"""


def money(price):
    return "—" if price is None else f"{price:,.2f}"


def build(items, lowest, message, when):
    """items: {key: {"name", "price"}}; lowest: {key: Decimal}; message: the text that was told, or None."""
    priced = sorted((i for i in items.values() if i["price"] is not None), key=lambda i: i["price"])[:10]
    top = max((i["price"] for i in priced), default=0) or 1
    cheapest = "\\n".join(
        f'<tr><td><bdi>{escape(i["name"])}</bdi></td><td class="number">{money(i["price"])}</td>'
        f'<td><div class="bar" style="width: {i["price"] / top * 100:.0f}%"></div></td></tr>' for i in priced)
    rows = "\\n".join(
        f'<tr><td><bdi>{escape(item["name"])}</bdi></td><td class="number">{money(item["price"])}</td>'
        f'<td class="number">{money(lowest.get(key))}</td></tr>' for key, item in items.items())
    summary = "<br>".join(escape(line) for line in (message or "Nothing new since the last message.").splitlines())
    return PAGE.format(when=escape(when), summary=summary, cheapest=cheapest, rows=rows)

# ----- watch.py -----
"""python watch.py              one walk; the message is only printed
python watch.py --send       the message goes to WATCH_WEBHOOK (n8n), or to Telegram
python watch.py --practice 1 2 2 3 3 2    one walk for each of these days of shop_site.py"""
import argparse
import json
import logging
import os
import shutil
import sys
import threading
import time
import tomllib
from contextlib import contextmanager
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from pathlib import Path

import requests

import report
from shop import CannotRead, Visitor, read_shop

HERE = Path(__file__).parent
log = logging.getLogger("watch")


# ---- files

def write(path, text):
    draft = path.with_suffix(".tmp")
    draft.write_text(text, encoding="utf-8")
    os.replace(draft, path)


def dump(data):
    return json.dumps(data, ensure_ascii=False, indent=1, default=str)      # a Decimal becomes a text


def price_of(text):
    return None if text is None else Decimal(text)


def load_state(path):
    """What was told last, how often a product was missing, and the trouble that was told."""
    if not path.exists():
        return {"told": None, "missing": {}, "trouble": None, "walks": 0, "week": None}
    state = json.loads(path.read_text(encoding="utf-8"))
    for item in (state["told"] or {}).values():
        item["price"] = price_of(item["price"])
    return state


def lowest_prices(folder):
    """The lowest price of each product in all of the snapshots."""
    lowest = {}
    for path in folder.glob("*.json"):
        for key, item in json.loads(path.read_text(encoding="utf-8"))["items"].items():
            if item["price"] is not None:
                lowest[key] = min(lowest.get(key, Decimal("Infinity")), Decimal(item["price"]))
    return lowest


@contextmanager
def only_one(path, too_old=3600):
    if path.exists() and time.time() - path.stat().st_mtime > too_old:
        path.unlink(missing_ok=True)
    with open(path, "x", encoding="utf-8") as f:                            # FileExistsError: another copy is working
        f.write(str(os.getpid()))
    try:
        yield
    finally:
        path.unlink(missing_ok=True)


# ---- thinking: no network and no files, so the tests are easy

def guard(now, told):
    """Why this reading cannot be true, or None."""
    if not now or len(now) * 2 < len(told):
        return f"{len(now)} products, usually {len(told)}"
    lost = sum(item["price"] is None and told.get(key, item)["price"] is not None for key, item in now.items())
    if lost * 5 > len(now):
        return f"{lost} of {len(now)} products lost their price"
    return None


def worth_telling(before, after, percent, amount):
    if before == after:
        return False
    if before is None or after is None:
        return True
    change = abs(after - before)
    return change >= amount and change * 100 >= before * percent


def compare(state, now, percent, amount):
    """What to tell: changed, added, gone. It also returns the state after this has been told."""
    told = state["told"]
    changed = [(key, told[key]["price"], now[key]["price"]) for key in now
               if key in told and worth_telling(told[key]["price"], now[key]["price"], percent, amount)]
    added = [key for key in now if key not in told]
    missing = {key: state["missing"].get(key, 0) + 1 for key in told if key not in now}
    gone = [key for key, times in missing.items() if times == 2]
    after = {key: item for key, item in told.items() if key not in gone}
    for key in added + [key for key, _, _ in changed]:
        after[key] = now[key]
    return changed, added, gone, state | {"told": after, "missing": {k: n for k, n in missing.items() if k not in gone}}


def message(changed, added, gone, names, limit=10):
    """One short text with the biggest change first, or None."""
    def percent(row):
        return (row[2] - row[1]) * 100 / row[1] if row[1] and row[2] is not None else Decimal("Infinity")
    lines = []
    for row in sorted(changed, key=lambda row: -abs(percent(row))):
        key, before, after = row
        if percent(row).is_finite():
            lines.append(f"{'down' if after < before else 'up'} {abs(percent(row)):.0f}%: {names[key]}, {before} -> {after}")
        else:
            lines.append(f"{names[key]}: {before or 'no price'} -> {after or 'no price'}")
    lines += [f"new: {names[key]}" for key in added] + [f"gone: {names[key]}" for key in gone]
    if not lines:
        return None
    rest = [f"and {len(lines) - limit} more, see the report"] if len(lines) > limit else []
    return "\\n".join([f"Prices changed: {len(changed)}, new: {len(added)}, gone: {len(gone)}", *lines[:limit], *rest])


# ---- one walk

def walk(folder, config, read, send, now):
    """Reads, checks, saves, compares, tells. Returns True if the shop was read."""
    folder.mkdir(exist_ok=True)
    state = load_state(folder / "state.json")
    told = state["told"] or {}
    try:
        items = read()
        trouble = guard(items, told)
    except (CannotRead, requests.RequestException) as e:
        items, trouble = {}, str(e) if isinstance(e, CannotRead) else type(e).__name__
    if trouble:
        if state["trouble"] is None:                                       # told once, not at every walk
            send(f"The watch cannot trust the shop page: {trouble}. Nothing was saved. Look at shop.py and config.toml.")
        write(folder / "state.json", dump(state | {"trouble": trouble}))
        return False

    snapshots = folder / "snapshots"
    snapshots.mkdir(exist_ok=True)
    write(snapshots / now.strftime("%Y-%m-%dT%H%M%SZ.json"), dump({"taken_at": now.isoformat(), "items": items}))

    week = now.strftime("%G-W%V")
    if state["told"] is None:                                              # the first walk: nothing to compare with
        text = f"The watch has started: {len(items)} products, {sum(i['price'] is not None for i in items.values())} with a price."
        after = state | {"told": items}
    else:
        changed, added, gone, after = compare(state, items, Decimal(config["percent"]), Decimal(config["amount"]))
        names = {key: item["name"] for key, item in (told | items).items()}
        text = message(changed, added, gone, names)
        if state["trouble"]:
            text = "The shop page can be read again." + (f"\\n{text}" if text else "")
        elif text is None and week != state["week"]:
            text = f"Nothing new, and the watch is working: {state['walks'] + 1} walks so far."
    write(folder / "report.html", report.build(items, lowest_prices(snapshots), text, now.strftime("%Y-%m-%d %H:%M UTC")))
    if text:
        send(text)                                                         # if this fails, the state stays old and the news comes again
    write(folder / "state.json", dump(after | {"trouble": None, "walks": state["walks"] + 1, "week": week}))
    return True


def send_out(text):
    """To n8n if WATCH_WEBHOOK is set, or else to Telegram."""
    if url := os.environ.get("WATCH_WEBHOOK"):
        answer = requests.post(url, json={"text": text}, timeout=15)
    else:
        token, chat = os.environ["TELEGRAM_TOKEN"], os.environ["TELEGRAM_CHAT"]
        answer = requests.post(f"https://api.telegram.org/bot{token}/sendMessage", json={"chat_id": chat, "text": text}, timeout=15)
    if not answer.ok:                                                      # no address in the text: it holds the token
        raise RuntimeError(f"the message was refused: {answer.status_code}")


def practice(config, days):
    """Walks over shop_site.py on a free port, six hours apart on the calendar."""
    from http.server import ThreadingHTTPServer
    import shop_site
    folder = HERE / "practice"
    shutil.rmtree(folder, ignore_errors=True)                              # only this folder of our own
    shop_site.Shop.quiet = True
    server = ThreadingHTTPServer(("127.0.0.1", 0), shop_site.Shop)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    start = f"http://127.0.0.1:{server.server_port}/catalogue/page-1.html"
    for number, day in enumerate(days):
        shop_site.Shop.day = day
        print(f"--- walk {number + 1}: day {day} of the shop")
        said = []
        read = lambda: read_shop(Visitor(start, config["agent"], config["wait"]).get, start, config["prices"], config["max_pages"])
        walk(folder, config, read, said.append, datetime(2027, 1, 4, 6, 17, tzinfo=timezone.utc) + timedelta(hours=6 * number))
        print("\\n".join(said) or "(no message)")
    server.shutdown()
    print("snapshots:", len(list((folder / "snapshots").glob("*.json"))))


def main():
    options = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    options.add_argument("--send", action="store_true")
    options.add_argument("--practice", type=int, nargs="+", choices=(1, 2, 3), metavar="DAY")
    args = options.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")                                # or an Arabic name stops the program when its output goes to a file
    config = tomllib.loads((HERE / "config.toml").read_text(encoding="utf-8"))
    if args.practice:
        return practice(config, args.practice)

    if args.send and not (os.environ.get("WATCH_WEBHOOK") or (os.environ.get("TELEGRAM_TOKEN") and os.environ.get("TELEGRAM_CHAT"))):
        sys.exit("--send needs WATCH_WEBHOOK, or TELEGRAM_TOKEN and TELEGRAM_CHAT")
    logging.basicConfig(filename=HERE / "watch.log", encoding="utf-8", level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
    start = config["start"]
    read = lambda: read_shop(Visitor(start, config["agent"], config["wait"]).get, start, config["prices"], config["max_pages"])
    try:
        with only_one(HERE / "watch.lock"):
            good = walk(HERE / "data", config, read, send_out if args.send else print, datetime.now(timezone.utc))
        log.info("walk finished, shop read: %s", good)
        return 0 if good else 1
    except FileExistsError:
        log.warning("another copy is working")
        return 1
    except Exception as e:
        # the text of a requests error holds the address, and the address of Telegram holds the token
        log.error("the walk failed: %s", type(e).__name__ if isinstance(e, requests.RequestException) else repr(e))
        print("failed, see watch.log", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())

# ----- test_watch.py -----
"""python test_watch.py: no network, and only a temporary folder."""
import tempfile
from datetime import datetime, timedelta, timezone
from decimal import Decimal as D
from pathlib import Path

import requests

import report
import shop_site
from shop import CannotRead, read_page, read_shop
from watch import guard, load_state, message, walk, worth_telling

START = "http://shop.example/catalogue/page-1.html"
CONFIG = {"percent": "2", "amount": "1.00"}


def site(day, broken=None):
    """get(url) that answers from shop_site.py without a server."""
    def get(url):
        path = url.removeprefix("http://shop.example")
        if path == broken:
            raise requests.ConnectionError(url)
        status, _, body = shop_site.answer(path, {}, day)
        assert status == 200, url
        return body.encode()
    return get


def read(day, selectors=(".price",), **kw):
    return read_shop(site(day, **kw), START, selectors, 30)


def item(price, name="x"):
    return {"name": name, "price": None if price is None else D(price)}


def test_reading():
    items = read(1)
    assert len(items) == 20
    assert items["/item/3.html"] == {"name": "حقيبة ظهر", "price": D("42.50")}
    assert items["/item/7.html"]["price"] is None and items["/item/2.html"]["name"] == "Pen <blue>"
    assert read(2)["/item/21.html"]["price"] == D("1249.00"), "a comma in the number"
    assert all(i["price"] is None for i in read(3).values())
    assert read(3, (".price", "[data-role=amount]")) == read(2), "the second selector saves the day"


def test_half_a_list_is_refused():
    for problem in (lambda: read(1, broken="/catalogue/page-2.html"), lambda: read_shop(site(1), START, [".price"], 2)):
        try:
            problem()
        except CannotRead:
            continue
        raise AssertionError("half a list was accepted")
    ring = b'<li class="next"><a href="page-1.html">next</a></li>'
    try:
        read_shop(lambda url: ring, START, [".price"], 30)
    except CannotRead as e:
        assert "after 1 pages" in str(e)


def test_threshold():
    ask = lambda before, after: worth_telling(before and D(before), after and D(after), D(2), D(1))
    assert ask("100", "98") and ask("100", "102") and not ask("100", "98.01")
    assert not ask("10", "10.50"), "5%, but less than one riyal"
    assert ask(None, "5") and ask("5", None) and not ask(None, None)


def test_guard():
    told = {str(n): item(5) for n in range(10)}
    assert guard(told, told) is None and guard(told, {}) is None
    assert guard({}, told) and guard({}, {}) and guard(dict(list(told.items())[:4]), told)
    assert guard({key: item(None) for key in told}, told)
    assert guard({key: item(None) for key in told}, {key: item(None) for key in told}) is None


def run(readings):
    """One walk for each reading; the messages of each walk."""
    out = []
    with tempfile.TemporaryDirectory() as folder:
        for number, reading in enumerate(readings):
            said = []
            walk(Path(folder), CONFIG, reading, said.append, datetime(2027, 1, 4, tzinfo=timezone.utc) + timedelta(hours=number))
            out.append(said[0] if said else None)
            assert len(said) < 2, "one message for a walk"
    return out


def test_slow_rise_is_told():
    prices = [D(100) + n for n in range(5)]
    said = run([lambda p=p: {"a": item(p)} for p in prices])
    assert said[1] is None and "100 -> 102" in said[2] and said[3] is None and said[4] is None


def test_gone_needs_two_full_walks():
    both, one = (lambda: {"a": item(5), "b": item(6, "Pen")}), (lambda: {"a": item(5)})
    def fails():
        raise CannotRead("page 2 failed")
    assert run([both, one, both, one, one])[1:] == [None, None, None, "Prices changed: 0, new: 0, gone: 1\\ngone: Pen"]
    said = run([both, one, fails, fails, one, one])
    assert "page 2 failed" in said[2] and said[3] is None, "trouble is told once"
    assert said[4].startswith("The shop page can be read again.") and "gone: Pen" in said[4] and said[5] is None


def test_message_that_fails_comes_again():
    with tempfile.TemporaryDirectory() as name:
        folder, now = Path(name), datetime(2027, 1, 4, tzinfo=timezone.utc)
        walk(folder, CONFIG, lambda: {"a": item(5)}, print_nothing, now)
        def refuse(text):
            raise RuntimeError("refused")
        try:
            walk(folder, CONFIG, lambda: {"a": item(9)}, refuse, now + timedelta(hours=1))
        except RuntimeError:
            pass
        said = []
        walk(folder, CONFIG, lambda: {"a": item(9)}, said.append, now + timedelta(hours=2))
        assert said == ["Prices changed: 1, new: 0, gone: 0\\nup 80%: x, 5 -> 9"]
        assert load_state(folder / "state.json")["told"]["a"]["price"] == D(9)


def print_nothing(text):
    pass


def test_weekly_line():
    with tempfile.TemporaryDirectory() as name:
        said, now = [], datetime(2027, 1, 4, tzinfo=timezone.utc)
        for days in (0, 1, 6, 7, 8):
            walk(Path(name), CONFIG, lambda: {"a": item(5)}, said.append, now + timedelta(days=days))
        assert len(said) == 2 and "4 walks so far" in said[1], said


def test_message_and_report():
    rows = [(str(n), D(100), D(100 + n)) for n in range(2, 16)]
    text = message(rows, [], [], {str(n): f"P{n}" for n in range(2, 16)})
    assert text.splitlines()[1] == "up 15%: P15, 100 -> 115" and text.endswith("and 4 more, see the report")
    page = report.build({"a": item("1249", "</td><b>Pen")}, {"a": D("999.5")}, "new: <b>Pen", "2027-01-04")
    assert "<b>Pen" not in page and "1,249.00" in page and "999.50" in page
    assert "100%" in page and report.build({"a": item(None)}, {}, None, "x")


if __name__ == "__main__":
    tests = [value for name, value in list(globals().items()) if name.startswith("test_")]
    for test in tests:
        test()
        print("ok", test.__name__)
    print("all tests passed")`,
  pitfalls: [
    B('**يعمل في النافذة ويقف حين يعمل وحده.** حين جرّبنا المشروع وحوّلنا ناتجه إلى ملف، توقف بخطأ `UnicodeEncodeError` عند أول اسم عربي: ويندوز يختار ترميزاً قديماً حين لا توجد نافذة. والعلاج سطر واحد في `main`: `sys.stdout.reconfigure(encoding="utf-8")`. جرّب برنامجك هكذا قبل أن تجدوله: `python watch.py > out.txt`.', '**It works in the window and stops when it runs alone.** When we tried the project with its output going to a file, it stopped with a `UnicodeEncodeError` at the first Arabic name: Windows chooses an old encoding when there is no window. The cure is one line in `main`: `sys.stdout.reconfigure(encoding="utf-8")`. Try your program like this before you schedule it: `python watch.py > out.txt`.'),
    B('**حفظ الحالة قبل إرسال الرسالة.** تنقطع الشبكة عند الإرسال، والبرنامج يظن أنه أخبرك. لا رسالة، ولا خطأ في المرور التالي.', '**Saving the state before sending the message.** The network goes during the sending, and the program thinks that it told you. There is no message, and no error on the next walk.'),
    B('**تجربة البرنامج على موقع حقيقي من أول يوم.** خطأ في الحلقة يرسل آلاف الطلبات، ويُحظر عنوان بيتك. موقع التدريب أولاً، ثم صفحة واحدة، ثم الكل.', '**Trying the program on a real site from day one.** A mistake in the loop sends thousands of requests, and the address of your home is blocked. The practice site first, then one page, and then all.'),
    B('**نسخ `robots.txt` إلى الكود بيدك.** يتغير الملف بعد شهر وأنت على النسخة القديمة. يُقرأ في كل مرور، وهو طلب واحد.', '**Copying `robots.txt` into the code by hand.** The file changes after a month, and you have the old copy. It is read on every walk, which is a single request.')
  ],
  test: [
    Q(B('المتجر الذي تراقبه أعلن API رسمياً بمفتاح مجاني. ماذا تفعل ببرنامجك؟', 'The shop that you watch announced an official API with a free key. What do you do with your program?'), [B('تنتقل إليه وتترك قراءة الصفحات', 'Move to it and stop reading pages'), B('تبقى كما أنت ما دام البرنامج يعمل', 'Stay as you are while the program works'), B('تستعمل الاثنين معاً وتأخذ متوسط السعر', 'Use both and take the middle price'), B('تنتظر حتى ينكسر المحدد ثم تنتقل', 'Wait until the selector breaks, and then move')], B('بيانات بشكل متفق عليه وبإذن صريح. ولن تتغير بلا إعلان كما يتغير التصميم.', 'Data in an agreed shape and with clear permission. It will not change without notice, as a layout does.')),
    Q(B('أي هذه أخطر من ناحية القانون؟', 'Which of these is the most dangerous before the law?'), [B('جمع أسماء الناس وأرقام هواتفهم', 'Gathering names and phone numbers'), B('جمع أسعار منتجات معلنة مرة في اليوم', 'Gathering public prices once a day'), B('قراءة `robots.txt` بلا إذن من صاحبه', 'Reading a `robots.txt` with no permission'), B('حفظ نسخة من الصفحة على جهازك ليوم', 'Keeping a page on your computer for a day')], B('البيانات الشخصية محمية ولو كانت الصفحة مفتوحة. وكونها ظاهرة لا يعني أنها لك.', 'Personal data is protected even on an open page. That it shows does not make it yours.')),
    Q(B('ما `User-Agent` الأفضل لبرنامجك؟', 'Which `User-Agent` is best for your program?'), [B('اسمه وإصداره وعنوان تُراسَل عليه', 'Its name, version and an address to write to'), B('نص منسوخ من Chrome كاملاً حتى لا يُكشف', 'A text copied from Chrome, so as not to be found'), B('نص عشوائي يتغير مع كل طلب ترسله', 'A random text that changes with every request'), B('فارغ، فلا يُسجل شيء عنك في الخادم', 'Empty, so that nothing about you is written')], B('صاحب الموقع الذي يعرفك يراسلك. والذي يرى زائراً متخفياً يحظره.', 'An owner who knows who you are writes to you. One who sees a hidden visitor blocks them.')),
    T(B('في `robots.txt` سطر `Crawl-delay: 5`. تريد 12 صفحة. كم ثانية تنتظر على الأقل بين أولها وآخرها؟', '`robots.txt` has the line `Crawl-delay: 5`. You want 12 pages. How many seconds do you wait at least between the first and the last?'), ['55', '55 seconds', '55 s'], B('بين 12 صفحة 11 فاصلاً، وكل فاصل خمس ثوان.', 'There are 11 gaps between 12 pages, and each gap is five seconds.'), {}, 'print((12 - 1) * 5)'),
    T(B('ما اسم الصنف في `urllib.robotparser` الذي يقرأ `robots.txt`؟', 'What is the name of the class in `urllib.robotparser` that reads `robots.txt`?'), ['RobotFileParser', 'robotfileparser', 'RobotFileParser()'], B('ثم `can_fetch` تسأله عن عنوان، و`crawl_delay` عن الانتظار.', 'Then `can_fetch` asks it about an address, and `crawl_delay` about the wait.'), {}, 'from urllib.robotparser import RobotFileParser\nprint(RobotFileParser.__name__)'),
    Q(B('`robots.txt` نفسه يعيد 500. ماذا يفعل برنامجك؟', '`robots.txt` itself returns a 500. What does your program do?'), [B('لا يزور الموقع الآن', 'It does not visit the site now'), B('يكمل، فلا يوجد ما يمنعه', 'It goes on, as nothing stops it'), B('يزور الصفحة الأولى وحدها', 'It visits the first page alone'), B('يضاعف الانتظار ثم يكمل', 'It doubles the wait and goes on')], B('لا تعرف ما المسموح. والملف غير الموجود (404) شيء آخر: معناه لا قيود.', 'You do not know what is allowed. A file that is not there (404) is another thing: it means no limits.')),
    Q(B('جاء الرد 429 ومعه `Retry-After: 120`. ما الأصح؟', 'A 429 came with `Retry-After: 120`. What is right?'), [B('الانتظار دقيقتين قبل المحاولة', 'Wait two minutes before a new try'), B('تغيير `User-Agent` والمحاولة فوراً', 'Change the `User-Agent` and try at once'), B('محاولة 120 مرة أخرى على الأكثر', 'Try again 120 more times at most'), B('حذف الصفحة من القائمة نهائياً', 'Take the page off the list for good')], B('الخادم قال لك متى تعود، بالثواني. ثم أبطئ البرنامج كله بعد ذلك.', 'The server told you when to come back, in seconds. After that, slow the whole program down.')),
    Q(B('لماذا نمرر `r.content` لا `r.text` إلى Beautiful Soup؟', 'Why do we pass `r.content` and not `r.text` to Beautiful Soup?'), [B('لتقرأ هي الترميز من الصفحة', 'It then reads the encoding from the page'), B('لأن `r.text` بلا وسوم HTML', 'Because `r.text` has no HTML tags in it at all'), B('لأن `r.content` أصغر حجماً دائماً', 'As `r.content` is always smaller in size'), B('لأنها لا تقبل نصوص بايثون', 'As it does not take Python texts at all')], B('حين لا يذكر الخادم الترميز، تخمّن `r.text` فتخطئ مع العربية. والصفحة تقول ترميزها في `<meta charset>`.', 'When the server does not name the encoding, `r.text` guesses and is wrong with Arabic. The page names it in `<meta charset>`.')),
    Q(B('ماذا تعيد `soup.select_one(".gone")` إذا لم يوجد العنصر؟', 'What does `soup.select_one(".gone")` return if the element is not there?'), ['`None`', '`[]`', '`""`', B('خطأ `KeyError`', 'A `KeyError`')], B('ثم أي `.get_text()` بعدها ترفع `AttributeError`. افحصها أولاً.', 'Then any `.get_text()` after it raises an `AttributeError`. Check it first.')),
    Q(B('لماذا تمر على البطاقات، وتأخذ الاسم والسعر من داخل كل بطاقة؟', 'Why do you go through the cards, and take the name and price from inside each one?'), [B('سعر ناقص لا يزيح ما بعده', 'A missing price does not move the rest'), B('المحددات الطويلة لا تعمل في `select`', 'Long selectors do not work in `select`'), B('الصفحة تُطلب مرة واحدة بدل مرتين', 'The page is asked for once and not twice'), B('الأسماء تُرتب أبجدياً داخل البطاقة', 'The names are sorted inside the card')], B('قائمتان منفصلتان مع `zip` تعطيان منتجاً سعر جاره، بلا خطأ واحد.', 'Two separate lists with `zip` give a product the price of its neighbour, with no error at all.')),
    T(B('الصفحة `http://s.example/shop/list.html` فيها `href="../item/5.html"`. ما العنوان الكامل؟', 'The page `http://s.example/shop/list.html` has `href="../item/5.html"`. What is the whole address?'), ['http://s.example/item/5.html', 's.example/item/5.html'], B('`..` تصعد من مجلد `shop` إلى الجذر. و`urljoin` تفعل ذلك عنك.', '`..` goes up from the folder `shop` to the root. `urljoin` does it for you.'), {}, 'from urllib.parse import urljoin\nprint(urljoin("http://s.example/shop/list.html", "../item/5.html"))'),
    T(B('ما ناتج هذا الكود؟\n\n```\nimport re\nprint(re.search(r"\\d[\\d,]*\\.\\d\\d", "SAR 1,249.00 (new)")[0].replace(",", ""))\n```', 'What does this code print?\n\n```\nimport re\nprint(re.search(r"\\d[\\d,]*\\.\\d\\d", "SAR 1,249.00 (new)")[0].replace(",", ""))\n```'), ['1249.00'], B('الفاصلة تُحذف قبل `Decimal`، وإلا رفع خطأ.', 'The comma is taken out before `Decimal`, which would raise an error.'), {}, 'import re\nprint(re.search(r"\\d[\\d,]*\\.\\d\\d", "SAR 1,249.00 (new)")[0].replace(",", ""))'),
    Q(B('الاسم في القائمة مقطوع: `Desk lam…`. أين تجد الاسم كاملاً غالباً دون طلب آخر؟', 'The name in the list is cut: `Desk lam…`. Where do you often find the whole name with no other request?'), [B('في `title` على الرابط نفسه', 'In the `title` of the link'), B('في `robots.txt` الخاص بالمتجر', 'In the `robots.txt` of the shop'), B('في ترويسات الرد القادم من الخادم', 'In the headers of the server’s response'), B('في اسم الصنف `class` للبطاقة', 'In the `class` name of the card')], B('كثير من المواقع تقطع النص للعين وتترك الكامل في `title`. انظر في السمات قبل أن تطلب صفحة أخرى.', 'Many sites cut the text for the eye and leave the whole one in `title`. Look at the attributes before asking for another page.')),
    Q(B('أي محدد الأقرب إلى أن يبقى صحيحاً بعد سنة؟', 'Which selector is the most likely to be right after a year?'), ['`[itemprop=price]`', '`.css-1x9ab > b`', '`div:nth-child(4) > p`', '`body > main > div > div > p`'], B('يصف المعنى، لا الشكل ولا المكان. والأسماء العشوائية تتغير مع كل نشر للموقع.', 'It describes the meaning, and not the look or the place. Random names change each time the site is published.')),
    O(B('رتّب رحلة سعر واحد من الموقع إلى `Decimal`.', 'Put in order the way of one price from the site to a `Decimal`.'), [B('طلب الصفحة', 'Ask for the page'), B('فحص رمز الرد', 'Check the status code'), B('بناء الشجرة', 'Build the tree'), B('إيجاد البطاقة', 'Find the card'), B('إيجاد السعر داخلها', 'Find the price inside it'), B('استخراج الرقم من النص', 'Take the number out of the text'), B('تحويله إلى `Decimal`', 'Turn it into a `Decimal`')], B('كل خطوة قد تفشل وحدها. فإذا عرفت الترتيب عرفت أين تنظر.', 'Each step may fail by itself. If you know the order, you know where to look.')),
    Q(B('ما الذي يمنع الزاحف من الدوران بلا نهاية؟', 'What keeps a crawler from turning around for ever?'), [B('حد أعلى للصفحات ومجموعة لما زرته', 'A page limit and a set of visited pages'), B('مهلة `timeout` في كل طلب ترسله', 'A `timeout` on every request that it sends'), B('انتظار ثانية بين كل طلبين متتاليين', 'A wait of a second between two requests'), B('مخزن للصفحات لا تنتهي مدته أبداً', 'A cache of pages that never gets old')], B('المهلة تحمي من طلب معلق، لا من حلقة كل ردودها سريعة.', 'The time limit protects from a request that hangs, and not from a ring where every response is quick.')),
    Q(B('برنامجك وصل إلى الحد الأعلى للصفحات. ماذا يفعل؟', 'Your program got to the limit on pages. What does it do?'), [B('يقول ذلك، ولا يسلّم ناقصاً بصمت', 'It says so, and does not hide the gap'), B('يسلّم ما جمعه كأنه القائمة الكاملة', 'It hands over what it has as the whole list'), B('يرفع الحد وحده ويكمل حتى النهاية', 'It raises the limit by itself and goes on'), B('يحذف ما جمعه ويبدأ من الصفحة الأولى', 'It deletes what it has and starts over')], B('قد يكون الموقع كبر فعلاً، أو صار حلقة. وإنسان يقرر أيهما.', 'The site may really have grown, or become a ring. A person decides which.')),
    Q(B('ما الفائدة الأولى لمخزن الصفحات وأنت تكتب البرنامج؟', 'What is the first use of a page cache while you write the program?'), [B('تشغله كثيراً دون طلب جديد', 'You run it often with no new request'), B('يصلح الترميز الخاطئ في الصفحات', 'It repairs a wrong encoding in the pages'), B('يتجاوز ما أغلقه `robots.txt`', 'It gets past what `robots.txt` closes'), B('يجعل الأسعار المحفوظة أحدث', 'It makes the saved prices more recent')], B('التشغيل الخمسون لا يصل إلى الموقع. وأنت أسرع، والموقع مستريح.', 'The fiftieth run does not get to the site. You are faster, and the site is at rest.')),
    Q(B('اثنتا عشرة ساعة مدة المخزن، والمراقب يعمل كل ست ساعات. ما المشكلة؟', 'The cache is good for twelve hours, and the watcher runs every six. What is the problem?'), [B('يقرأ نسخة قديمة في كل مرور ثان', 'Every second walk reads an old copy'), B('يمتلئ القرص بعد يومين من العمل', 'The disk is full after two days of work'), B('تختلط صفحات متجرين في المجلد', 'The pages of two shops get mixed'), B('لا مشكلة، والمخزن يوفر الطلبات', 'None, as the cache saves requests')], B('تغير السعر، وبرنامجك يقرأ صفحة الصباح. مدة المخزن أقصر من الفترة بين مرورين.', 'The price changed, and your program reads the page of the morning. The cache has to be shorter than the time between two walks.')),
    T(B('لديك 45 منتجاً، وفي كل صفحة 8. كم صفحة قائمة؟', 'You have 45 products, with 8 on each page. How many list pages are there?'), ['6'], B('خمس صفحات كاملة فيها 40، والسادسة فيها 5. و`-(-45 // 8)` تعطيها.', 'Five full pages have 40, and the sixth has 5. `-(-45 // 8)` gives it.'), {}, 'print(-(-45 // 8))'),
    Q(B('`except Exception: continue` حول قراءة كل صفحة. ما أسوأ ما فيها؟', '`except Exception: continue` around the reading of each page. What is the worst about it?'), [B('تخفي خطأ في كودك أنت', 'It hides a mistake in your own code'), B('تبطئ البرنامج بعد كل صفحة', 'It slows the program after each page'), B('توقف الحلقة عند أول خطأ', 'It ends the loop at the first error'), B('تعيد طلب الصفحة بلا نهاية', 'It asks for the page again for ever')], B('خطأ إملائي في اسم مفتاح يصير «كل الصفحات فشلت بصمت». أمسك `requests.RequestException` وحدها.', 'A misspelt key becomes “every page failed in silence”. Catch `requests.RequestException` alone.')),
    Q(B('لماذا JSONL أنسب من ملف JSON واحد لجمع طويل؟', 'Why does JSONL fit a long gathering better than one JSON file?'), [B('ما كُتب يبقى إذا توقف البرنامج', 'What was written stays after a stop'), B('حجمه نصف حجم ملف JSON الواحد', 'It is half the size of a single JSON file'), B('يقبل التعليقات بين السجلات فيه', 'It takes comments between its records'), B('يفتحه Excel مباشرة بضغطتين', 'Excel opens it at once with a double click')], B('سطر لكل سجل فور انتهائه. وملف JSON الواحد لا يصح إلا بعد القوس الأخير.', 'A line for each record as soon as it is done. A single JSON file is right only after its last bracket.')),
    Q(B('آخر سطر في ملف JSONL مقطوع، والباقي سليم. ما التفسير الأقرب؟', 'The last line of a JSONL file is cut, and the rest is fine. What is the likely reason?'), [B('توقف البرنامج في أثناء كتابته', 'The program stopped while writing it'), B('الموقع أرسل JSON غير صحيح في رده', 'The site sent a JSON that was not right'), B('السطر أطول مما يسمح به JSONL', 'The line is longer than JSONL allows'), B('ترميز الملف ليس UTF-8 في آخره', 'The end of the file is not in UTF-8')], B('تجاوز السطر الأخير وحده، وأعد سجله. أما سطر خراب في الوسط فمشكلة أخرى تُقال.', 'Pass over the last line alone, and do its record again. A broken line in the middle is another problem, and is said.')),
    T(B('ما الترميز الذي تعطيه لـ `open` حتى يعرض Excel العربية في ملف CSV؟', 'Which encoding do you give to `open` so that Excel shows Arabic in a CSV file?'), ['utf-8-sig', '"utf-8-sig"', 'utf_8_sig', 'utf8-sig'], B('تضيف علامة في أول الملف، فيعرف Excel أنه UTF-8.', 'It adds a mark at the start of the file, so that Excel knows it is UTF-8.')),
    Q(B('تفتح مصدر الصفحة بـ Ctrl+U، فتجد اسم المنتج داخل `<script type="application/json">` فقط. ما الأخف؟', 'You open the page source with Ctrl+U, and find the product name only inside a `<script type="application/json">`. What is the lightest way?'), [B('أخذ نص الوسم وإعطاؤه لـ `json.loads`', 'Give the text of the tag to `json.loads`'), B('فتح الصفحة بـ Playwright وانتظار العناصر', 'Open the page with Playwright and wait'), B('تعبير نمطي لكل حقل من حقول المنتج', 'A pattern for each field of the product'), B('طلب الصفحة مرتين حتى يعمل السكربت', 'Ask for the page twice, so the script runs')], B('البيانات وصلت أصلاً مع الصفحة، وبشكل جاهز. فلا متصفح ولا محددات.', 'The data already came with the page, in a form that is ready. So there is no browser and no selector.')),
    Q(B('أين تجد في المتصفح طلبات JSON التي ترسلها الصفحة؟', 'Where in the browser do you find the JSON requests that a page sends?'), ['Network → Fetch/XHR', 'Elements → Computed', 'Console → Warnings', 'Sources → Snippets'], B('ثم **Response** لترى البيانات، و**Headers** لترى ما أرسله المتصفح.', 'Then **Response** shows the data, and **Headers** shows what the browser sent.')),
    Q(B('رابط خفي عمل ستة أشهر، ثم صار يعيد شكلاً آخر. هل أخطأ الموقع في حقك؟', 'A hidden address worked for six months, and then returned another shape. Did the site do you wrong?'), [B('لا، فلم يعدك أحد بشيء', 'No, as nobody promised you anything'), B('نعم، فعليه أن يعلن قبل شهر', 'Yes, it has to announce it a month before'), B('نعم، والعنوان القديم حق لك', 'Yes, the old address is yours by right'), B('لا، والسبب مخزن في متصفحك', 'No, the reason is a cache in your browser')], B('ولهذا تفحص شكل الرد في كل مرة، وتقف برسالة واضحة إذا تغير.', 'This is why you check the shape of the response each time, and stop with a clear message if it changed.')),
    Q(B('أي هذه الأوامر في Playwright **لا** تنتظر ظهور العنصر؟', 'Which of these in Playwright does **not** wait for the element to show?'), ['`locator.count()`', '`locator.click()`', '`locator.inner_text()`', '`locator.wait_for()`'], B('تعد ما هو موجود الآن. فاطلب `.first.wait_for()` قبلها.', 'It counts what is there now. So call `.first.wait_for()` before it.')),
    Q(B('كتبت `time.sleep(3)` بدل انتظار العنصر. ما الذي سيحدث؟', 'You wrote `time.sleep(3)` in place of waiting for the element. What will happen?'), [B('يفشل في يوم بطيء ويضيع وقتاً في السريع', 'It fails on slow days, wastes time on fast'), B('يعمل دائماً لأن ثلاث ثوان كافية لأي صفحة', 'It always works, as three seconds are enough for any page'), B('يرفع خطأ لأن Playwright تمنع `sleep`', 'It raises an error, as Playwright forbids it'), B('يجعل الصفحة نفسها ترسم أبطأ بثلاث ثوان', 'It makes the page itself draw more slowly')], B('انتظر الشرط لا الزمن: يعود فور تحققه، ويصبر حين يتأخر.', 'Wait for the condition and not for the time: it returns as soon as it is met, and is patient when it is late.')),
    Q(B('ما أفضل وصف لزر في الصفحة؟', 'What is the best way to describe a button on a page?'), ['`get_by_role("button", name="Next")`', '`locator("main > div > div:nth-child(7)")`', '`locator(".btn-a83f")`', '`locator("body *").nth(212)`'], B('كما يراه الإنسان: زر مكتوب عليه Next. ويبقى صحيحاً ولو تغير التصميم.', 'As a person sees it: a button that says Next. It stays right even if the layout changes.')),
    Q(B('الموقع يعرض اختبار «أنا لست روبوتاً». ماذا يفعل برنامجك؟', 'The site shows an “I am not a robot” test. What does your program do?'), [B('يتوقف، وتبحث أنت عن طريق رسمي', 'It stops, and you look for an official way'), B('يحله بمكتبة تتعرف على الصور', 'It solves it with a library that reads pictures'), B('يعيد الطلب من عنوان إنترنت آخر', 'It asks again from another internet address'), B('ينتظر ساعة كاملة ثم يكمل من حيث توقف', 'It waits an hour and goes on where it stopped')], B('هذا رد صريح: البرامج غير مرحب بها هنا. راسل الموقع، أو اتركه.', 'This is a clear answer: programs are not welcome here. Write to the site, or leave it.')),
    Q(B('لماذا تكون لقطات الأسعار بأسماء مثل `2027-01-04T061700Z.json`؟', 'Why do price snapshots have names such as `2027-01-04T061700Z.json`?'), [B('ترتيب الأسماء هو ترتيب الزمن', 'The order of names is the order of time'), B('ويندوز لا يقبل أسماء بلا تاريخ', 'Windows takes no names without a date'), B('ليقرأ `json` الوقت من اسم الملف', 'So that `json` reads the time from the name'), B('ليصير حجم الملف أصغر على القرص', 'So that the file is smaller on the disk')], B('فآخر لقطة هي `sorted(files)[-1]`. وحرف Z يقول إن الوقت UTC.', 'So the last snapshot is `sorted(files)[-1]`. The Z says that the time is UTC.')),
    T(B('ما ناتج هذا الكود؟\n\n```\nold = {"a": 5, "b": 7}\nnew = {"b": 7, "c": 1}\nprint(sorted(new.keys() - old.keys()))\n```', 'What does this code print?\n\n```\nold = {"a": 5, "b": 7}\nnew = {"b": 7, "c": 1}\nprint(sorted(new.keys() - old.keys()))\n```'), ["['c']", '["c"]', 'c'], B('ما هو في الجديد وليس في القديم: ظهر الآن.', 'What is in the new and not in the old: it came now.'), {}, 'old = {"a": 5, "b": 7}\nnew = {"b": 7, "c": 1}\nprint(sorted(new.keys() - old.keys()))'),
    Q(B('الحد 2% **و**ريال معاً. أي تغير يُقال؟', 'The threshold is 2% **and** one riyal together. Which change is told?'), ['100.00 → 103.00', '10.00 → 10.90', '100.00 → 101.50', '500.00 → 504.00'], B('الثاني نسبته كبيرة ومبلغه أقل من ريال، والأخيران نسبتهما أقل من 2%.', 'The second is a big percentage and less than a riyal, and the last two are under 2%.'), 'told = lambda b, a: abs(a - b) >= 1 and abs(a - b) * 100 >= b * 2\nfor b, a in ((100, 103), (10, 10.9), (100, 101.5), (500, 504)):\n    if told(b, a):\n        print(f"{b:.2f} → {a:.2f}")'),
    Q(B('بم يقارن المراقب السعر الجديد حتى لا يفوته ارتفاع بطيء؟', 'With what does the watcher compare a new price, so as not to miss a slow rise?'), [B('آخر سعر أخبر به', 'The last price that it told'), B('سعر آخر لقطة محفوظة', 'The price in the last snapshot'), B('متوسط الأسعار كلها', 'The middle of all the prices'), B('أقل سعر رآه من قبل', 'The lowest price that it saw')], B('الفروق الصغيرة تتجمع حتى تبلغ الحد، ثم يُقال الخبر مرة.', 'Small differences add up until they get to the threshold, and then the news is told once.')),
    Q(B('كان للمنتج سعر، وصار «السعر عند الطلب». ماذا تكتب الرسالة؟', 'A product had a price, and is now “price on request”. What does the message say?'), [B('لم يعد له سعر', 'It has no price any more'), B('انخفض 100% إلى صفر', 'It went down 100% to zero'), B('اختفى من المتجر', 'It is gone from the shop'), B('لا شيء، فالسعر ناقص', 'Nothing, as the price is missing')], B('`None` ليست صفراً، والمنتج ما زال موجوداً. خبر من نوع آخر، فقله كما هو.', '`None` is not zero, and the product is still there. It is news of another kind, so say it as it is.')),
    Q(B('متى يقول المراقب إن منتجاً اختفى؟', 'When does the watcher say that a product is gone?'), [B('بعد غيابين متتاليين كاملين', 'After two misses in a row'), B('فور غيابه عن أي صفحة من القائمة', 'As soon as it is not on a page'), B('بعد فشل صفحته بخطأ 500', 'After its page fails with a 500'), B('حين يصير مخزونه صفراً', 'When none are left in stock')], B('ربما انتقل بين صفحتين وأنت تقرأ، أو فشلت صفحة. والمرة الثانية تؤكد.', 'It may have moved between two pages while you were reading, or a page failed. The second time makes it sure.')),
    Q(B('أول تشغيل للمراقب على متجر فيه ألف منتج. ماذا يرسل؟', 'The first run of the watcher on a shop with a thousand products. What does it send?'), [B('سطراً واحداً: بدأت المراقبة', 'One line: the watch has started'), B('ألف سطر عن المنتجات الجديدة', 'A thousand lines about new products'), B('خطأ، فلا توجد لقطة سابقة', 'An error, as there is no earlier snapshot'), B('أول عشرة منتجات على أنها جديدة', 'The first ten products as new ones')], B('لا يوجد ما يقارن به. فيحفظ، ويقول العدد، وتبدأ الأخبار من المرور الثاني.', 'There is nothing to compare with. So it saves, says the count, and the news starts with the second walk.')),
    Q(B('المجدول شغّل برنامجك، فلم يجد `config.toml` وهو بجانبه. ما السبب؟', 'The scheduler ran your program, which did not find the `config.toml` beside it. Why?'), [B('بدأ من مجلد آخر، والمسار نسبي', 'The path is relative to another folder'), B('المجدول لا يقرأ ملفات TOML في ويندوز', 'The scheduler reads no TOML files in Windows'), B('الملف مفتوح في المحرر منذ الصباح', 'The file has been open in the editor all day'), B('المجدول يعمل بلا إذن قراءة الملفات', 'The scheduler has no permission to read files')], B('ابنِ المسارات من `Path(__file__).parent`، فتصح من أي مكان.', 'Build the paths from `Path(__file__).parent`, and they are right from any place.')),
    Q(B('مرور طويل لم ينته، وبدأ المجدول نسخة ثانية. ما الذي يحميك؟', 'A long walk is not over, and the scheduler started a second copy. What protects you?'), [B('ملف قفل يُفتح بالوضع `x`', 'A lock file opened with the mode `x`'), B('انتظار عشوائي في أول البرنامج', 'A random wait at the start'), B('كتابة اللقطة بالوضع `a`', 'Writing the snapshot with the mode `a`'), B('سجلان منفصلان، لكل نسخة سجل', 'Two logs, with one for each copy')], B('النسخة الثانية تفشل في صنع الملف فتخرج. والصنع والفحص خطوة واحدة.', 'The second copy fails to make the file and leaves. Making it and checking for it are one step.')),
    T(B('انتقل سعر من 40 إلى 50. كم في المئة زاد؟ اكتب الرقم فقط.', 'A price went from 40 to 50. By how many per cent did it go up? Write only the number.'), ['25', '25%', '+25', '+25%'], B('الفرق 10 على القديم 40. والقسمة على الجديد تعطي 20، وهي خطأ.', 'The difference of 10 over the old 40. Dividing by the new one gives 20, which is wrong.'), {}, 'print((50 - 40) * 100 // 40)'),
    O(B('رتّب آخر أربع خطوات في المرور حتى لا يضيع خبر.', 'Put the last four steps of a walk in order, so that no news is lost.'), [B('فحص ما قُرئ', 'Check what was read'), B('حفظ اللقطة', 'Save the snapshot'), B('إرسال الرسالة', 'Send the message'), B('حفظ أن الخبر قيل', 'Save that the news was told')], B('إذا فشل الإرسال يبقى الخبر «لم يُقل»، فيعود في المرور التالي.', 'If the sending fails, the news stays “not told”, and comes again on the next walk.'))
  ]
};
