// Python week 34, day 6 — review of the week, the project (one night's program over three shops: polite, able to go on after a power cut, with a history of prices and a report), test bank for the week.
// Checked 2027-01-01 with Python 3.14.10: 47 tests, 80 changes on purpose, 10 wrong programs against play.py.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: مرصد الأسعار', 'Project: the price watch'),
  goal: B('تجمع أدوات الأسبوع في برنامج واحد يزور ثلاثة متاجر كل ليلة، ثم يعيش تسع ليالٍ من المتاعب: انقطاع كهرباء، ومتجر بشكل جديد، ومتجر متعب، ومنتجات تختفي. وفي كل صباح يقول كتابك الحقيقة، ولا يشكو منك أي متجر. ثم تختبر نفسك في الأسبوع كله.',
    'You put the tools of the week together into one program that visits three shops each night. Then it lives through nine nights of trouble: a power cut, a shop with a new look, a tired shop, and products that vanish. Each morning your book tells the truth, and no shop has a complaint about you. Then test yourself on the whole week.'),
  review: [
    B('احسب قبل أول طلب: كم صفحة، وكم ثانية بينها؟ وابحث عن باب أقصر: API، ثم خريطة الموقع، ثم القوائم.', 'Count before the first request: how many pages, and how many seconds between them? And look for a shorter door: an API, then the sitemap, then the lists.'),
    B('`robots.txt` أول ما تقرأ، ولا يكفي وحده: اسم صريح وعنوان للتواصل، وحقائق عن المنتجات لا عن الناس.', '`robots.txt` is the first thing that you read, and it is not enough: a plain name with a way to reach you, and facts about products and not about people.'),
    B('سريع مع الجميع، هادئ مع كل واحد: مسار ودلو لكل موقع. و`429` تعني: انتظر، ثم امشِ أبطأ.', 'Fast with all of them, and gentle with each: a lane and a bucket for every site. A `429` means: wait, and then go slower.'),
    B('ما بقي لتزوره في SQLite، بعنوان واحد لكل صفحة، وحد للعمق وللعدد. و`done` آخر ما يُكتب.', 'What is left to visit is in SQLite, with one address for each page, and a limit for the depth and for the number. The `done` is written last.'),
    B('كل حقل يُقرأ وحده، ونسبة القراءة تكشف الشكل الجديد في ليلته. والصفحة الأصلية محفوظة لتقرأها ثانية بلا طلب.', 'Each field is read on its own, and the parse rate shows a new look on the same night. The original page is kept, to be read again without a request.'),
    B('صف جديد حين يتغير شيء فقط. و«اختفى» تحتاج إلى ليلتين. والتقرير يصل كل يوم، حتى في الهادئ.', 'A new row only when something changes. To be “gone” takes two nights. And the report comes each day, even on a quiet one.')
  ],
  project: B(`**مرصد الأسعار**. صاحب متجر صغير يريد كل صباح ورقة واحدة: ماذا تغيّر عند المتاجر الثلاثة التي تبيع ما يبيع؟ عندك من أيام الأسبوع كل القطع. والمطلوب اليوم ملف واحد يجمعها، \`watch.py\`، وهو برنامج ليلة واحدة.

الجمع هو الصعب هنا، لا القطع. **متى** تكتب في الكتاب؟ وماذا يحدث إن انقطع التيار بين سطرين؟ وكيف تفرق بين متجر أغلق ومنتج اختفى؟

ومعك \`play.py\`: يلعب دور تسع ليالٍ. يشغّل \`shops.py\` (متاجر اليوم الأول نفسها)، ثم برنامجك، ثم يفسد شيئاً. وبعد كل ليلة يسأل سؤالين: **هل ما في كتابك هو ما قاله المتجر حقاً؟ وهل كان برنامجك ضيفاً مهذباً؟**

ضع \`play.py\` في مجلد جديد مع ملفات الأسبوع التي في أول القائمة أدناه. وهو ينسخها إلى مجلد \`play\` ويعمل هناك، ويمسح هذا المجلد في كل مرة. وأغلق \`shops.py\` قبل أن تبدأ.

\`\`\`
uv add requests beautifulsoup4
uv add --dev pytest
\`\`\`

**القواعد:**

1. القوائم تُزار كل ليلة، أما صفحة المنتج فحين يأتي موعدها فقط، ومعها بصمتها. ولا تُطلب صفحة مرتين في ليلة واحدة.
2. الصفحة التي لم تُقرأ كلها لا تدخل الكتاب. ما في الكتاب صحيح يوم كُتب، ولو كان قديماً.
3. المنتج «اختفى» بعد \`404\` في ليلتين. وإن غاب أكثر من خُمس المتجر دفعة واحدة (وأكثر من خمسة منتجات)، فلا تكتب شيئاً، وقل ذلك.
4. متجر لا يجيب لا يوقف الآخرين، ولا يصير أي منتج عنده «مختفياً».
5. إن انقطع التيار، فالتشغيل التالي في اليوم نفسه يكمل من حيث وقف.
6. الصفحات الأصلية تبقى سبعة أيام، ثم تُمسح. والكتاب يبقى.

**ما يحتاج إليه \`play.py\` منك، والباقي حر:**

- \`watch.py --day 2027-01-04\`: ليلة كاملة على المتاجر التي في \`shops.toml\`.
- \`watch.py --day 2027-01-04 --reread palm\`: يقرأ صفحات تلك الليلة المحفوظة مرة ثانية، بلا أي طلب، ويكتب التقرير من جديد.
- \`book.sqlite\` بجداول \`book.py\` من اليوم الخامس، والصفحات في \`raw/2027-01-04/\`.
- \`reports/2027-01-04.txt\` كما تكتبه \`text\` من \`report.py\`: وكل متاعب الليلة أسطر تبدأ بـ \`!\` وفيها اسم المتجر.
- ينتهي بـ 0 إن كانت الليلة سليمة، وبـ 1 إن وجب أن ينظر إنسان.

**متجر palm فيه فخ:** روابط قوائمه من شكل \`/p/7\`، وكل منها يحوّلك إلى \`/item/7-…\`. الكتاب يعرف العنوان الثاني فقط. فإن لم تتذكر إلى أين يؤدي كل رابط، دفعت طلبين لكل منتج كل ليلة. المفتاح \`leads\` في \`shops.toml\` يقول لك ما شكل هذه الروابط.

**اعمل بهذا الترتيب:**

1. ارسم على ورقة طريق صفحة واحدة: من القائمة إلى التقرير. وعند كل سهم اسأل: لو انقطع التيار هنا، ماذا يبقى؟
2. متجر واحد، ليلة واحدة، بلا بصمات ولا تقرير: \`Frontier\` و\`Caller\` و\`read\` و\`Book\` في حلقة واحدة. جرّبه على \`dune\` بيدك.
3. اكتب متجراً صغيراً في قاموس، واختبر به الحلقة بلا شبكة ولا انتظار.
4. الليلة الثانية: ما الذي حان موعده؟ وما الذي تعرفه، فلا تطلبه؟
5. المتاعب: المتجر المغلق، والصفحة التي لم تُقرأ، والمنتجات التي غابت.
6. المتاجر الثلاثة معاً، ثم التقرير، ثم \`--reread\`، ثم المسح.
7. \`python play.py --until 1\`، ثم ليلة بعد ليلة. وحين تفشل واحدة، اكتب لها اختباراً قبل أن تصلحها.

**وإن أردت أكثر:** أضف جدولاً يقول إن «أرز 5 كجم» في متجر هو نفسه في متجر آخر، واكتب في التقرير أين هو الأرخص.`,
`**The price watch**. The owner of a small shop wants one sheet of paper each morning: what has changed at the three shops that sell the same things? You have all of the parts from the days of this week. Today we want the one file that puts them together, \`watch.py\`, and it is the program of a single night.

What is hard here is the putting together, and not the parts. **When** do you write into the book? What if the power fails between two lines? How do you tell a shop that is closed from a product that is gone?

You get \`play.py\`: it plays nine nights. It starts \`shops.py\` (the shops of day 1), runs your program, and breaks something. After each night it asks two questions: **is what your book says what the shop really said? And was your program a polite guest?**

Put \`play.py\` into a new folder, with the files of the week that are listed below. It copies them into a folder \`play\` and works there, and it wipes that folder each time. Stop \`shops.py\` before you begin.

\`\`\`
uv add requests beautifulsoup4
uv add --dev pytest
\`\`\`

**The rules:**

1. The lists are visited each night, and the page of a product only when it is due, with its fingerprint. No page is asked for twice in one night.
2. A page that was not read whole does not get into the book. What is in the book was true on the day it was written, even if it is old.
3. A product is “gone” after a \`404\` on two nights. If more than a fifth of a shop is missing all at once (and more than five products), write nothing, and say so.
4. A shop that does not answer does not stop the others, and none of its products become “gone”.
5. If the power fails, the next run on the same day goes on from where it stopped.
6. The original pages stay for seven days, and are wiped after that. The book stays.

**What \`play.py\` needs from you, and the rest is free:**

- \`watch.py --day 2027-01-04\`: a whole night, over the shops that are in \`shops.toml\`.
- \`watch.py --day 2027-01-04 --reread palm\`: reads the saved pages of that night again, without any request, and writes the report anew.
- \`book.sqlite\` with the tables of \`book.py\` of day 5, and the pages in \`raw/2027-01-04/\`.
- \`reports/2027-01-04.txt\` as the \`text\` of \`report.py\` writes it: all troubles of the night are lines that begin with \`!\` and have the name of the shop in them.
- It ends with 0 if it was a sound night, and with 1 if a person has to look.

**There is a trap in palm:** the links in its lists look like \`/p/7\`, and each of them sends you on to \`/item/7-…\`. The book only knows the second address. If you do not remember where each link leads, you pay two requests for each product on each night. The key \`leads\` in \`shops.toml\` tells you what such links look like.

**Work in this order:**

1. Draw the way of a single page on paper: from the list to the report. At each arrow ask: if the power fails here, what is left?
2. One shop, one night, without fingerprints and without a report: \`Frontier\`, \`Caller\`, \`read\` and \`Book\` in a single loop. Try it on \`dune\` by hand.
3. Write a small shop in a dictionary, and test the loop with it, without a network and without waiting.
4. The second night: what is due? And what do you know already, so that you do not ask for it?
5. The troubles: a closed shop, a page that was not read, and products that are missing.
6. The three shops together, then the report, then \`--reread\`, and then the wiping.
7. \`python play.py --until 1\`, and then night after night. When one fails, write a test for it before you repair it.

**If you want more:** add a table that says that “rice, 5 kg” in one shop is the same as in another, and let the report say where it is cheapest.`),
  data: `# ----- play.py -----
"""play.py: nine nights with your watch.py. It starts the shops, breaks things, and compares your book with the truth.
Stop shops.py first. Then: python play.py            only some nights: python play.py --until 3            (about four minutes for all)"""
import argparse
import json
import shutil
import socket
import sqlite3
import subprocess
import sys
import time
import urllib.request
from datetime import date
from pathlib import Path

HERE, PLAY = Path(__file__).resolve().parent, Path(__file__).resolve().parent / "play"
FILES = ["shops.py", "door.py", "polite.py", "frontier.py", "crawl.py", "reading.py", "reread.py", "book.py", "report.py", "watch.py", "shops.toml"]
PORTS = {"dune": 8401, "palm": 8402, "coral": 8403}
FREE = {"/robots.txt", "/sitemap.xml"}                             # these may be asked for again
OLD = '[palm.fields]\\nname = { css = ["h1"] }\\nprice = { parts = [".cost .riyals", ".cost sup"], kind = "money", between = [5, 5000] }\\nstock = { absent = "em.out", beside = "div.cost" }'
NEW = '[palm.fields]\\nname = { css = ["h2.name"] }\\nprice = { css = ["b.now"], kind = "money", between = [5, 5000] }\\nstock = { css = ["main i"], yes = "Available", no = "Not available" }'

sys.argv, args = sys.argv[:1], sys.argv[1:]
import shops as truth                                              # noqa: E402  the shops themselves say what is right


def real(day: int, shop: str) -> dict[str, tuple[int, int]]:
    """{address: (halalas, stock)} of all that the shop has on this day."""
    truth.OPTIONS.day = day
    home, there = next(s for s, _ in truth.SHOPS.values() if s.name == shop), {}
    for n in range(1, home.size + 1):
        if p := home.product(n):
            path = {"dune": f"/product/{n}", "palm": f"/item/{n}-{p['slug']}", "coral": f"/goods/{n}"}[shop]
            there[home.home + path] = (round(p["price"] * 100), int(p["stock"]))
    return there


class Night:
    def __init__(self, day: int, *options: str) -> None:
        self.day, self.wrong, self.date = day, [], date(2027, 1, day).isoformat()
        self.shops = subprocess.Popen([sys.executable, "shops.py", "--day", str(day), *options], cwd=PLAY, stdout=subprocess.DEVNULL)
        for port in PORTS.values():
            for _ in range(100):
                with socket.socket() as line:
                    if line.connect_ex(("127.0.0.1", port)) == 0:
                        break
                time.sleep(0.1)

    def __enter__(self) -> "Night":
        return self

    def __exit__(self, *error: object) -> None:
        self.shops.kill()
        self.shops.wait()

    def check(self, right: bool, message: str) -> None:
        if not right:
            self.wrong.append(message)

    def watch(self, *options: str, cut_after: float | None = None) -> None:
        """Your program. With cut_after the power fails after so many requests at dune."""
        run = subprocess.Popen([sys.executable, "-X", "utf8", "watch.py", "--day", self.date, *options], cwd=PLAY, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE, text=True, encoding="utf-8")
        if cut_after:
            until = time.monotonic() + 60
            while run.poll() is None and time.monotonic() < until and self.state("dune")["counts"].get("requests", 0) < cut_after:
                time.sleep(0.05)
            self.check(run.poll() is None, "your program was done before the power failed")
            run.kill()
            run.communicate()
            return
        try:
            _, errors = run.communicate(timeout=150)
        except subprocess.TimeoutExpired:
            run.kill()
            return self.check(False, "watch.py was still running after 150 seconds")
        self.check("Traceback" not in errors, "watch.py broke: " + (errors.strip().splitlines() or [""])[-1][:160])

    def state(self, shop: str) -> dict:
        with urllib.request.urlopen(f"http://127.0.0.1:{PORTS[shop]}/_state", timeout=10) as answer:
            return json.load(answer)

    def manners(self, twice: int = 0) -> None:
        for shop in PORTS:
            counts, again = self.state(shop)["counts"], [p for p in self.state(shop)["twice"] if p not in FREE]
            self.check(not counts.get("too fast"), f"{shop}: {counts.get('too fast')} requests were too fast")
            self.check(not counts.get("forbidden"), f"{shop}: {counts.get('forbidden')} requests went where robots.txt says no")
            self.check(not counts.get("without a name"), f"{shop}: {counts.get('without a name')} requests had no name")
            self.check(len(again) <= twice, f"{shop}: {len(again)} pages were asked for twice, such as {again[:2]}")

    def requests(self, shop: str) -> int:
        return self.state(shop)["counts"].get("requests", 0)

    def report(self) -> str:
        file = PLAY / "reports" / f"{self.date}.txt"
        self.check(file.exists(), f"there is no reports/{self.date}.txt")
        return file.read_text(encoding="utf-8") if file.exists() else ""

    def ask(self, sql: str, *values: object) -> int:
        """One number from your book."""
        db = sqlite3.connect(PLAY / "book.sqlite")
        try:
            return db.execute(sql, values).fetchone()[0]
        except sqlite3.Error as error:
            self.check(False, f"the book cannot be read: {error}")
            return 0
        finally:
            db.close()

    def book(self, *open_shops: str) -> None:
        """What is in the book has to be what the shop said on the day it was last seen."""
        try:
            db = sqlite3.connect(PLAY / "book.sqlite")
            rows = db.execute("""SELECT shop, url, last_seen, gone_on, (SELECT halalas || ' ' || stock FROM seen WHERE product = id ORDER BY day DESC LIMIT 1) FROM product""").fetchall()
            db.close()
        except sqlite3.Error as error:
            return self.check(False, f"the book cannot be read: {error}")
        for shop in PORTS:
            mine = {url: (last, gone, now) for name, url, last, gone, now in rows if name == shop}
            now = real(self.day, shop)
            if shop in open_shops:
                new = [url for url in now if url not in mine or mine[url][1]]
                self.check(not new, f"{shop}: {len(new)} products are not in the book, such as {new[:1]}")
            false_gone = [url for url, (_, gone, _) in mine.items() if gone and url in now]
            self.check(not false_gone, f"{shop}: {len(false_gone)} products are “gone” and are in the shop, such as {false_gone[:1]}")
            days: dict[str, dict] = {}
            wrong = []
            for url, (last, _, value) in mine.items():
                then = days.setdefault(last, real(int(last[-2:]), shop))
                if url not in then or value != "{} {}".format(*then[url]):
                    wrong.append(f"{url} on {last}: {value}, and it was {then.get(url)}")
            self.check(not wrong, f"{shop}: {len(wrong)} wrong rows in the book, such as {wrong[:1]}")


def nights():
    total = sum(len(real(1, shop)) for shop in PORTS)

    yield "1. the first night"
    with Night(1) as night:
        night.watch()
        night.book(*PORTS)
        night.manners()
        night.report()
        before = {shop: night.requests(shop) for shop in PORTS}
        night.watch()
        more = sum(night.requests(shop) - before[shop] for shop in PORTS)
        night.check(more <= 6, f"once more on the same day: {more} new requests, and there was nothing left to do")
    yield night

    yield "2. a night like the one before"
    with Night(2) as night:
        night.watch()
        night.book(*PORTS)
        night.manners()
        same = sum(night.state(shop)["counts"].get("not changed", 0) for shop in PORTS)
        night.check(same > total * 0.7, f"only {same} of {total} pages were asked for with their fingerprint")
        night.check(night.requests("palm") < 75, f"palm: {night.requests('palm')} requests for 53 products. Do you still go through /p/ each time?")
        old, now = ({url: price for shop in PORTS for url, (price, _) in real(day, shop).items()} for day in (1, 2))
        moved = sum(price != now.get(url, price) for url, price in old.items())
        said = night.ask("SELECT count(*) FROM event WHERE day = ? AND what = 'price'", night.date)
        night.check(said == moved, f"{moved} prices have changed, and your book has {said} of them as events")
        night.check("->" in night.report(), "prices have changed, and your report does not say so")
    yield night

    yield "3. new products, and the power fails"
    with Night(3) as night:
        night.watch(cut_after=12)
        night.watch()
        night.book(*PORTS)
        night.manners(twice=2)
        night.report()
    yield night

    yield "4. palm has a new look"
    with Night(4, "--new-look") as night:
        night.watch()
        night.book("dune", "coral")
        night.manners()
        night.check("palm" in "".join(line for line in night.report().splitlines() if line.startswith("!")), "your report has no line with ! about palm")
        requests = night.requests("palm")
        night.check(requests > 20, "palm was not visited")
        (PLAY / "shops.toml").write_text((PLAY / "shops.toml").read_text(encoding="utf-8").replace(OLD, NEW), encoding="utf-8")
        night.watch("--reread", "palm")
        night.book(*PORTS)
        night.check(night.requests("palm") == requests, "--reread has sent requests")
        again = night.ask("SELECT count(*) FROM product WHERE shop = 'palm' AND last_seen = ?", night.date)
        night.check(again > 10, f"--reread has read {again} products of palm. Are the pages of the night in raw/?")
        night.check(not any(line.startswith("!") for line in night.report().splitlines()), "after the repair, the report still has a line with !")
    yield night

    yield "5. dune is tired, and seventeen products are gone"
    with Night(5, "--new-look", "--tired", "dune") as night:
        night.watch()
        night.book("palm", "coral")
        night.manners(twice=1)
        night.check(any(line.startswith("!") and "dune" in line for line in night.report().splitlines()), "your report has no line with ! about dune")
        night.check(night.requests("dune") < 12, f"dune said 503, and you asked {night.requests('dune')} times")
        night.check("\\n0 gone" not in night.report() and " gone: " not in night.report(), "one 404 is no proof yet, and your report says “gone”")
    yield night

    for number, day in ((6, 6), (7, 7), (8, 8)):
        yield f"{number}. an ordinary night"
        with Night(day, "--new-look") as night:
            night.watch()
            night.book(*PORTS)
            night.manners()
            asked = sum(night.requests(shop) for shop in PORTS)
            night.check(not any(line.startswith("!") for line in night.report().splitlines()), "a night without trouble, and your report has a line with !")
            night.check(day < 7 or asked < total, f"{asked} requests for {total} products: do you come back to the quiet ones each night?")
        yield night

    yield "9. nine days later"
    with Night(17, "--new-look") as night:
        night.watch()
        night.book(*PORTS)
        night.manners()
        gone = {url for shop in PORTS for url in real(3, shop)} - {url for shop in PORTS for url in real(17, shop)}
        db = sqlite3.connect(PLAY / "book.sqlite")
        said = {url for (url,) in db.execute("SELECT url FROM product WHERE gone_on IS NOT NULL")}
        db.close()
        night.check(len(said & gone) >= len(gone) * 0.7, f"{len(gone)} products are gone, and your book knows of {len(said & gone)}")
        old = [folder.name for folder in (PLAY / "raw").glob("2027-01-0[1-8]")] if (PLAY / "raw").exists() else []
        night.check(not old, f"raw/ still has the pages of {', '.join(old[:3])}")
    yield night


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--until", type=int, default=9)
    until = parser.parse_args(args).until
    for port in PORTS.values():
        with socket.socket() as line:
            if line.connect_ex(("127.0.0.1", port)) == 0:
                raise SystemExit(f"Something runs on port {port}. Stop shops.py first: I start it myself.")
    missing = [name for name in FILES if not (HERE / name).exists()]
    if missing:
        raise SystemExit(f"Not here yet: {', '.join(missing)}")
    shutil.rmtree(PLAY, ignore_errors=True)
    PLAY.mkdir()
    for name in FILES:
        shutil.copy(HERE / name, PLAY)
    good, steps = 0, nights()
    for number, title in enumerate(steps, 1):
        print(f"{title:52}", end="", flush=True)
        night = next(steps)
        good += not night.wrong
        print("good" if not night.wrong else "not yet")
        for line in night.wrong[:4]:
            print("      ", line)
        if number == until:
            break
    print(f"\\n{good} of {number} nights")
    raise SystemExit(good != number)

# shops.py: copy the one of day 1
# door.py: copy the one of day 1
# polite.py: copy the one of day 2
# frontier.py: copy the one of day 3
# crawl.py: copy the one of day 3
# shops.toml: copy the one of day 4
# reading.py: copy the one of day 4
# reread.py: copy the one of day 4
# book.py: copy the one of day 5
# report.py: copy the one of day 5
# commands
python play.py
# expected answers
1. the first night                                  good
2. a night like the one before                      good
3. new products, and the power fails                good
4. palm has a new look                              good
5. dune is tired, and seventeen products are gone   good
6. an ordinary night                                good
7. an ordinary night                                good
8. an ordinary night                                good
9. nine days later                                  good

9 of 9 nights`,
  doneIf: [
    B('`play.py` يقول `9 of 9 nights`.', '`play.py` says `9 of 9 nights`.'),
    B('شغّلت `watch.py` مرتين في اليوم نفسه، ولم تطلب المرة الثانية أي صفحة منتج.', 'You ran `watch.py` twice on the same day, and the second run asked for no page of a product.'),
    B('أوقفت البرنامج بيدك (Ctrl+C) في منتصف ليلة ثم شغّلته، فأكمل، ولم ينقص منتج.', 'You stopped the program by hand (Ctrl+C) in the middle of a night and ran it again: it went on, and no product was missing.'),
    B('اختبارات الحلقة تعمل بلا شبكة وبلا انتظار، في ثوانٍ قليلة.', 'The tests of the loop need no network and no waiting, and take a few seconds.'),
    B('غيّرت شيئاً في `shops.toml` بحيث لا يُقرأ السعر، فجاء سطر `!`، وبقي الكتاب كما كان.', 'You changed something in `shops.toml` so that the price is not read: a line with `!` came, and the book stayed as it was.'),
    B('قرأ شخص آخر تقرير ليلة سيئة، وعرف ماذا حدث وماذا يفعل.', 'Somebody else has read the report of a bad night, and knew what had happened and what to do.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو: 47 اختباراً في ثوانٍ قليلة، ثم \`play.py\` كاملاً: 9 ليالٍ من 9. ثم غيّرنا الكود عمداً 80 مرة، في \`watch.py\` وفي أدوات الأسبوع، لنرى هل تكشف الاختبارات كل تغيير. في أول تشغيل مرّت 5 تغييرات بلا أن يلاحظها أحد، فكتبنا لها اختبارات، والآن تُكشف كلها. وجرّبنا أيضاً 10 برامج خاطئة أمام \`play.py\`، فلم ينجح واحد منها.

**اقرأه بهذا الترتيب:** \`visit\` أولاً (هي الليلة كلها في متجر واحد)، ثم \`plan\` و\`settle\`، وهما ما قبلها وما بعدها، ثم \`tests/test_watch.py\`، ثم \`main\`. أما \`tests/test_tools.py\` فيحرس أدوات الأيام الماضية: شغّله حين تغيّر واحدة منها.

ولاحظ:

- **ترتيب أربعة أسطر هو قلب البرنامج.** تُحفظ الصفحة، ثم تُقرأ وتدخل الكتاب، ثم يُكتب إلى أين أدى الرابط، ثم \`done\`. اقطع التيار بين أي اثنين منها: أسوأ ما يحدث أن تُطلب صفحة واحدة مرة ثانية.
- **القائمة في ملف باسم اليوم والمتجر.** \`nights/2027-01-04/palm.sqlite\`. التشغيل الثاني في اليوم نفسه يجدها ويكمل، واليوم التالي يبدأ بقائمة جديدة. لم نكتب سطراً واحداً عن «الإكمال».
- **ثلاثة أبواب إلى المنتج، وكل منتج من باب واحد.** ما حان موعده يأتي من الكتاب، والجديد من القوائم أو من خريطة الموقع. و\`book.knows\` تمنع القوائم من إعادة ما نعرفه.
- **الحكم بعد آخر صفحة.** \`settle\` لا تكتب عن أي منتج غائب حتى تعرف كم غاب معه. وتقارن بكل ما نعرفه من المتجر، لا بما حان موعده الليلة: في ليلة هادئة قد يكون الموعد لستة فقط، فيبدو اثنان منها ثلث المتجر.
- **وإن أُغلق المتجر، لا نصل إلى \`settle\` أصلاً.** \`Closed\` تخرج من الحلقة، فلا أحد يختفي. وهذا هو الخطأ الوحيد الذي نلتقطه: أي خطأ آخر عيب في برنامجنا، ونريد أن نراه.
- **لكل مسار اتصاله بالكتاب.** اتصال SQLite لا يُستعمل من خيطين، لذلك تفتح \`visit\` كتابها بنفسها. و\`timeout=30\` في \`Book\` يجعل مساراً ينتظر الآخر بدل أن يفشل.
- **\`reread\` قصيرة جداً**، لأن \`take\` لا تعرف من أين جاءت الصفحة: من الشبكة أم من القرص.
- **المتجر في الاختبارات قاموس.** نبدل \`knock\` و\`Caller\` فقط، وكل الباقي حقيقي: القائمة والقراءة والكتاب. لذلك تمر سبع ليالٍ في جزء من الثانية.

**ما جرّبناه من برامج خاطئة، وما حدث:**

- البرنامج بلا انتظار من الدلو: في الليلة الأولى شكا متجران من السرعة، وأجابا بـ \`429\`، فطُلبت 14 صفحة مرتين.
- لا يتذكر إلى أين يؤدي \`/p/7\`: في الليلة الثانية 163 طلباً لـ 53 منتجاً.
- يبدأ من جديد بعد انقطاع التيار: كُشف في الليلة الأولى، حين شغّله \`play.py\` مرتين في اليوم نفسه، ثم في الثالثة.
- لا ينظر إلى نسبة القراءة: تغيّر شكل palm في الليلة الرابعة، ولم يقل التقرير كلمة.
- «اختفى» بعد \`404\` واحد: كُشف في الليلة الخامسة.
- **ومر اثنان في البداية**، لأن \`play.py\` لم يكن يسأل السؤال الصحيح: برنامج لا يحفظ الصفحات، وبرنامج لا يكتب انخفاض السعر حدثاً. أضفنا السؤالين، فكُشفا. الحَكَم أيضاً برنامج، ويحتاج إلى من يختبره.

**ما ليس فيه:** لا يعمل برنامجان معاً على اليوم نفسه، فكلاهما سيأخذ الصفحة نفسها من القائمة. ومتجر تُكتب صفحاته بـ JavaScript يحتاج إلى Playwright من الأسبوع الماضي، أو أفضل: إلى الطلب الذي وراء صفحته. ولا يعرف البرنامج أن منتجين في متجرين هما شيء واحد. وقبل أن توجهه إلى متجر حقيقي، ارجع إلى اليوم الأول: اقرأ الشروط، واكتب عنوانك الحقيقي في اسم البرنامج، واسأل صاحب المتجر أولاً.`,
`The solution below was tried as it is: 47 tests in a few seconds, and then the whole of \`play.py\`: 9 nights of 9. Then we changed the code on purpose 80 times, in \`watch.py\` and in the tools of the week, to see whether the tests notice each change. In the first run 5 of them got through and nobody noticed, so we wrote tests for those, and now each one is found. We also tried 10 wrong programs against \`play.py\`, and not one of them got through.

**Read it in this order:** \`visit\` first (it is the whole night in one shop), then \`plan\` and \`settle\`, which are what comes before it and after it, then \`tests/test_watch.py\`, and then \`main\`. The file \`tests/test_tools.py\` guards the tools of the days before: run it when you change one of them.

Notice:

- **The order of four lines is the heart of the program.** The page is saved, then it is read and goes into the book, then we write where the link has led, and then \`done\`. Let the power fail between any two of them: the worst that happens is that one page is asked for a second time.
- **The list is in a file with the name of the day and of the shop.** \`nights/2027-01-04/palm.sqlite\`. A second run on the same day finds it and goes on, and the next day begins with a new list. We have not written a single line about “going on”.
- **There are three doors to a product, and each product comes through one of them.** What is due comes from the book, and what is new from the lists or from the sitemap. \`book.knows\` keeps the lists from bringing back what we know.
- **The judgement comes after the last page.** \`settle\` writes about no missing product until it knows how many went missing with it. It compares with all that we know of the shop, and not with what is due tonight: on a quiet night only six may be due, and two of those would look like a third of the shop.
- **If a shop is closed, we do not even get to \`settle\`.** A \`Closed\` leaves the loop, and so nobody is gone. It is the only error that we catch: any other is a fault in our own program, and we want to see it.
- **Each lane has its own connection to the book.** A connection of SQLite is not used from two threads, so \`visit\` opens the book itself. The \`timeout=30\` in \`Book\` lets one lane wait for another, where it would fail otherwise.
- **\`reread\` is very short**, because \`take\` does not know where a page came from: the network or the disk.
- **The shop in the tests is a dictionary.** We replace only \`knock\` and \`Caller\`, and all the rest is real: the list, the reading and the book. That is why seven nights pass in a part of a second.

**The wrong programs that we tried, and what happened:**

- No waiting for the bucket: in night 1 two shops complained about the speed and answered with a \`429\`, and so 14 pages were asked for twice.
- It does not remember where \`/p/7\` leads: in night 2 there were 163 requests for 53 products.
- It begins again after a power cut: found in night 1, when \`play.py\` ran it twice on the same day, and once more in night 3.
- It does not look at the parse rate: palm had a new look in night 4, and the report did not say a word.
- “Gone” after a single \`404\`: found in night 5.
- **Two got through at first**, because \`play.py\` did not ask the right question: a program that saves no pages, and one that does not write a fall of a price as an event. We added both questions, and they were found. A judge is a program as well, and needs somebody who tests it.

**What is not in it:** two programs cannot work on the same day at the same time, as both would take the same page from the list. A shop whose pages are written by JavaScript needs the Playwright of last week or, better, the request behind its page. The program does not know that two products in two shops are the same thing. And before you point it at a real shop, go back to day 1: read the terms, write your real address into the name of the program, and ask the owner first.`),
  solutionCode: `# ----- watch.py -----
"""watch.py: one night. Visits each shop at its own pace, writes what is new into the book, and leaves a report.
python watch.py --day 2027-01-02                     run it again after a power cut: it goes on from where it was
python watch.py --day 2027-01-04 --reread palm       after a repair of shops.toml: reads the saved pages again, without a request"""
import argparse
import gzip
import json
import re
import shutil
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from dataclasses import dataclass, field
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urlsplit

from book import Book
from crawl import links
from door import Door, knock
from frontier import Frontier, form
from polite import Caller, Closed
from reading import SHOPS, read
from report import text
from reread import alarms

KEEP_RAW, TOO_MANY_GONE = 7, 0.2                                   # days, and the share of a shop that cannot vanish in one night


@dataclass
class Lane:
    """What happened tonight in one shop."""
    shop: str
    asked: int = 0
    read: int = 0
    unread: Counter = field(default_factory=Counter)
    trouble: list[str] = field(default_factory=list)


def raw_folder(day: date, shop: str) -> Path:
    return Path("raw") / day.isoformat() / shop


def keep(folder: Path, url: str, etag: str, html: str) -> None:
    """The page as it came, with its address."""
    folder.mkdir(parents=True, exist_ok=True)
    name = re.sub(r"\\W+", "_", urlsplit(url).path).strip("_") or "home"
    (folder / f"{name}.json.gz").write_bytes(gzip.compress(json.dumps({"url": url, "etag": etag, "html": html}).encode()))


def take(book: Book, lane: Lane, url: str, etag: str, html: str, day: date) -> None:
    """Reads one page of a product. Only a page that is read whole gets into the book."""
    values, unread = read(html, lane.shop)
    lane.read += 1
    lane.unread.update(unread.keys())
    if not unread:
        book.saw(lane.shop, url, values, etag, day)


def plan(book: Book, door: Door, frontier: Frontier, shop: str, day: date) -> dict[str, str]:
    """Puts tonight's pages on the list: the lists of the shop, what is due, and what the sitemap has that we do not know."""
    known, due = {url for (url,) in book.db.execute("SELECT url FROM product WHERE shop = ? AND gone_on IS NULL", (shop,))}, book.due(shop, day)
    frontier.add([door.home + SHOPS[shop]["lists"][0].replace("#", "1")], rank=0)
    frontier.add(due, rank=1)
    frontier.add([url for url in door.pages if url not in known and door.may(url) and form(url) == SHOPS[shop]["goods"]], rank=1)
    return due


def visit(shop: str, day: date) -> Lane:
    lane, rule, book = Lane(shop), SHOPS[shop], Book("book.sqlite")
    book.db.execute("CREATE TABLE IF NOT EXISTS lead (url TEXT PRIMARY KEY, final TEXT NOT NULL)")
    door = knock(rule["home"])
    if not door.open:
        lane.trouble.append(f"{shop}: robots.txt did not come, so we stayed outside")
        return lane
    folder = Path("nights") / day.isoformat()
    folder.mkdir(parents=True, exist_ok=True)
    frontier, caller = Frontier(str(folder / f"{shop}.sqlite")), Caller(door)
    due, leads = plan(book, door, frontier, shop, day), dict(book.db.execute("SELECT url, final FROM lead"))
    try:
        while page := frontier.next():
            url, depth = page
            answer = caller.get(url, due.get(url, ""))
            if answer.status == 200 and form(answer.url) == rule["goods"]:
                keep(raw_folder(day, shop), answer.url, answer.etag, answer.html)
                take(book, lane, answer.url, answer.etag, answer.html, day)
                if answer.url != url:
                    with book.db:
                        book.db.execute("INSERT OR REPLACE INTO lead VALUES (?, ?)", (url, answer.url))
            elif answer.status == 200:
                for link in links(answer.html, answer.url):
                    kind = form(link)
                    if not door.may(link) or book.knows(leads.get(link, link)):
                        continue                                   # what we know comes when it is due, and not because it is in a list
                    if kind in rule["lists"]:
                        frontier.add([link], depth, rank=0)
                    elif kind in (rule["goods"], rule.get("leads")):
                        frontier.add([link], depth + 1, rank=1)
            elif answer.same:
                book.same(url, day)
            frontier.done(url, answer.url if answer.status == 200 else "", "done" if answer.status in (200, 304) else str(answer.status))
        settle(book, frontier, lane, due, day)
    except Closed as error:
        lane.trouble.append(f"{shop}: {error}; {frontier.count("state = 'new'")} pages were not visited")
    lane.asked = caller.requests
    lane.trouble += [f"{shop}: {kind} refused, {why}" for kind, why in frontier.refused.items()]
    lane.trouble += [f"{shop}: {line}" for line in alarms(lane.read, lane.unread, {}, list(rule["fields"]))]
    return lane


def settle(book: Book, frontier: Frontier, lane: Lane, due: dict[str, str], day: date) -> None:
    """What answered with a 404 or a 410? A few are news. A large part of the shop is a fault, and nothing is written."""
    known = book.db.execute("SELECT count(*) FROM product WHERE shop = ? AND gone_on IS NULL", (lane.shop,)).fetchone()[0]
    missing = [url for (url,) in frontier.db.execute("SELECT url FROM page WHERE state IN ('404', '410')") if url in due]
    if len(missing) > max(5, TOO_MANY_GONE * known):
        lane.trouble.append(f"{lane.shop}: {len(missing)} of {known} products are missing all at once. Look at the shop: I have written nothing.")
        return
    for url in missing:
        book.missing(url, day)


def reread(shop: str, day: date) -> Lane:
    lane, book = Lane(shop), Book("book.sqlite")
    for file in sorted(raw_folder(day, shop).glob("*.json.gz")):
        page = json.loads(gzip.decompress(file.read_bytes()))
        take(book, lane, page["url"], page["etag"], page["html"], day)
    lane.trouble += [f"{shop}: {line}" for line in alarms(lane.read, lane.unread, {}, list(SHOPS[shop]["fields"]))]
    return lane


def tidy(day: date) -> None:
    """Pages and lists of old nights go. The book stays."""
    for folder in [*Path("raw").glob("????-??-??"), *Path("nights").glob("????-??-??")]:
        if date.fromisoformat(folder.name) < day - timedelta(days=KEEP_RAW):
            shutil.rmtree(folder)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--day", type=date.fromisoformat, default=date.today())
    parser.add_argument("--reread", choices=list(SHOPS))
    args = parser.parse_args()
    if args.reread:
        lanes = [reread(args.reread, args.day)]
    else:
        with ThreadPoolExecutor(max_workers=8) as pool:            # a lane for each shop
            lanes = list(pool.map(lambda shop: visit(shop, args.day), SHOPS))
    book, day = Book("book.sqlite"), args.day.isoformat()
    checked = book.db.execute("SELECT count(*) FROM product WHERE last_seen = ?", (day,)).fetchone()[0]
    trouble = [line for lane in lanes for line in lane.trouble]
    Path("reports").mkdir(exist_ok=True)
    Path("reports", f"{day}.txt").write_text(text(args.day, book.events(args.day), checked, trouble), encoding="utf-8")
    print(Path("reports", f"{day}.txt").read_text(encoding="utf-8"))
    print("requests:", ", ".join(f"{lane.shop} {lane.asked}" for lane in lanes))
    tidy(args.day)
    return 1 if trouble else 0


if __name__ == "__main__":
    raise SystemExit(main())

# ----- tests/test_watch.py -----
"""One night against a shop that lives in a dictionary: no network, no waiting."""
import gzip
import json
from datetime import date, timedelta
from pathlib import Path
from urllib.robotparser import RobotFileParser

import pytest

import watch
from book import Book
from door import Door
from polite import Answer, Closed

DAY = date(2027, 1, 1)
DUNE, PALM = "http://127.0.0.1:8401", "http://127.0.0.1:8402"


def dune(name: str = "Honey", price: str = "84.50", stock: str = "In stock") -> str:
    return f'<h1 class="title">{name}</h1><p class="price">SAR {price}</p><p class="stock">{stock}</p>'


def palm(name: str = "Tea", whole: str = "21", part: str = "00") -> str:
    return f'<h1>{name}</h1><div class="cost"><span class="riyals">{whole}</span><sup>{part}</sup></div>'


def item(*numbers: int) -> str:
    return "".join(f'<a href="/product/{n}?utm_source=list">x</a>' for n in numbers)


class Shop:
    """\`pages\` is the shop. \`asked\` is what our program did to it."""

    def __init__(self, home: str, monkeypatch: pytest.MonkeyPatch) -> None:
        self.home, self.pages, self.moved, self.sitemap, self.asked, self.breaks_at = home, {}, {}, [], [], 0
        self.open, self.rules = True, RobotFileParser()
        self.rules.parse(["User-agent: *", "Disallow: /cart"])
        monkeypatch.setattr(watch, "knock", lambda _: Door(home, self.open, 0.001, self.rules, [home + path for path in self.sitemap]))
        monkeypatch.setattr(watch, "Caller", lambda _: self)

    @property
    def requests(self) -> int:
        return len(self.asked)

    def get(self, url: str, etag: str = "") -> Answer:
        path = url.removeprefix(self.home)
        self.asked.append(path)
        if self.breaks_at and len(self.asked) >= self.breaks_at:
            raise Closed("503, 4 times")
        path = self.moved.get(path, path)
        if path not in self.pages:
            return Answer(self.home + path, 404)
        now = f'"{hash(self.pages[path])}"'
        return Answer(self.home + path, 304, "", now) if etag == now else Answer(self.home + path, 200, self.pages[path], now)


@pytest.fixture(autouse=True)
def folder(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> Path:
    monkeypatch.chdir(tmp_path)
    return tmp_path


@pytest.fixture
def shop(monkeypatch: pytest.MonkeyPatch) -> Shop:
    shop = Shop(DUNE, monkeypatch)
    shop.pages = {"/products?page=1": item(1, 2) + '<a rel="next" href="/products?page=2">Next</a><a href="/cart">c</a><a href="/about">a</a>', "/products?page=2": item(3, 1),
                  "/product/1": dune("Honey"), "/product/2": dune("Rice", "30.00"), "/product/3": dune("Tea", "1,021.00", "Sold out")}
    return shop


def prices() -> dict[str, tuple]:
    rows = Book("book.sqlite").db.execute("SELECT url, halalas, stock FROM product JOIN seen ON product = id ORDER BY day")
    return {url.rsplit("/", 1)[1]: (halalas, stock) for url, halalas, stock in rows}


def what(day: date) -> list[tuple[str, str]]:
    return [(event.name, event.what) for event in Book("book.sqlite").events(day)]


def test_the_first_night_finds_all(shop: Shop) -> None:
    lane = watch.visit("dune", DAY)
    assert prices() == {"1": (8450, 1), "2": (3000, 1), "3": (102100, 0)}
    assert sorted(shop.asked) == ["/product/1", "/product/2", "/product/3", "/products?page=1", "/products?page=2"]
    assert (lane.asked, lane.read, lane.trouble) == (5, 3, [])


def test_what_only_the_sitemap_has_is_found_too(shop: Shop) -> None:
    shop.sitemap, shop.pages["/product/9"] = ["/product/9", "/product/1", "/cart", "/about"], dune("Oil", "9.00")
    watch.visit("dune", DAY)
    assert prices()["9"] == (900, 1) and len(shop.asked) == 6


def test_the_same_day_again_asks_for_no_product(shop: Shop) -> None:
    watch.visit("dune", DAY)
    shop.asked.clear()
    watch.visit("dune", DAY)
    assert shop.asked == []


def test_the_next_night_sends_the_fingerprints(shop: Shop) -> None:
    watch.visit("dune", DAY)
    shop.pages["/product/2"] = dune("Rice", "25.00")
    lane = watch.visit("dune", DAY + timedelta(days=1))
    assert lane.read == 1, "only one page has changed, and only that one came"
    assert what(DAY + timedelta(days=1)) == [("Rice", "price")] and prices()["2"] == (2500, 1)


def test_a_quiet_page_is_left_alone(shop: Shop) -> None:
    for n in range(5):
        shop.asked.clear()
        watch.visit("dune", DAY + timedelta(days=n))
    asked = []
    for n in range(5, 12):
        shop.asked.clear()
        watch.visit("dune", DAY + timedelta(days=n))
        asked += [path for path in shop.asked if path.startswith("/product/")]
        assert "/products?page=1" in shop.asked and "/products?page=2" in shop.asked, "the lists come each night"
    assert len(asked) <= 6, "three products, seven nights"


def test_a_power_cut_costs_no_page_twice(shop: Shop, monkeypatch: pytest.MonkeyPatch) -> None:
    get = shop.get

    def fail(url: str, etag: str = "") -> Answer:
        if len(shop.asked) == 3:
            raise KeyboardInterrupt
        return get(url, etag)

    monkeypatch.setattr(shop, "get", fail)
    with pytest.raises(KeyboardInterrupt):
        watch.visit("dune", DAY)
    monkeypatch.setattr(shop, "get", get)
    watch.visit("dune", DAY)
    assert len(shop.asked) == len(set(shop.asked)) == 5 and len(prices()) == 3


def test_a_page_that_breaks_the_program_is_asked_for_again(shop: Shop, monkeypatch: pytest.MonkeyPatch) -> None:
    saw, times = Book.saw, []

    def full(self: Book, *args: object) -> list[str]:
        times.append(1)
        if len(times) == 2:
            raise OSError("the disk is full")
        return saw(self, *args)

    monkeypatch.setattr(Book, "saw", full)
    with pytest.raises(OSError):
        watch.visit("dune", DAY)
    watch.visit("dune", DAY)
    assert len(prices()) == 3, "nothing is “done” before it is in the book"


def test_a_closed_shop_is_trouble_and_nothing_is_gone(shop: Shop) -> None:
    watch.visit("dune", DAY)
    shop.breaks_at = len(shop.asked) + 1
    for n in (1, 2, 3):
        lane = watch.visit("dune", DAY + timedelta(days=n))
        assert "503" in lane.trouble[0] and "not visited" in lane.trouble[0]
        assert what(DAY + timedelta(days=n)) == []


def test_no_robots_no_visit(shop: Shop) -> None:
    shop.open = False
    assert "robots.txt" in watch.visit("dune", DAY).trouble[0] and shop.asked == []


def test_gone_only_after_two_nights(shop: Shop) -> None:
    watch.visit("dune", DAY)
    del shop.pages["/product/2"]
    watch.visit("dune", DAY + timedelta(days=1))
    watch.visit("dune", DAY + timedelta(days=1))
    assert what(DAY + timedelta(days=1)) == [], "twice on one day counts once"
    watch.visit("dune", DAY + timedelta(days=2))
    assert what(DAY + timedelta(days=2)) == [("Rice", "gone")]
    shop.pages["/product/2"] = dune("Rice", "30.00")
    watch.visit("dune", DAY + timedelta(days=3))
    assert what(DAY + timedelta(days=3)) == [("Rice", "back")], "it is in the list again"


def test_half_a_shop_cannot_vanish(shop: Shop) -> None:
    shop.sitemap = [f"/product/{n}" for n in range(1, 31)]
    shop.pages |= {f"/product/{n}": dune(f"Nr {n}") for n in range(1, 31)}
    watch.visit("dune", DAY)
    for n in range(1, 16):
        del shop.pages[f"/product/{n}"]
    for n in (1, 2, 3):
        lane = watch.visit("dune", DAY + timedelta(days=n))
        assert "15 of" in lane.trouble[0], lane.trouble
        assert what(DAY + timedelta(days=n)) == []


def test_a_new_look_changes_nothing_in_the_book_until_it_is_repaired(shop: Shop, monkeypatch: pytest.MonkeyPatch) -> None:
    shop.sitemap = [f"/product/{n}" for n in range(1, 13)]
    shop.pages |= {f"/product/{n}": dune(f"Nr {n}") for n in range(1, 13)}
    watch.visit("dune", DAY)
    before, next_day = prices(), DAY + timedelta(days=1)
    shop.pages |= {f"/product/{n}": f'<h1 class="title">Nr {n}</h1><b>70.00</b><p class="stock">In stock</p>' for n in range(1, 13)}
    lane = watch.visit("dune", next_day)
    assert prices() == before and what(next_day) == []
    assert len(lane.trouble) == 1 and lane.trouble[0].startswith("dune: price: 0%")
    asked = len(shop.asked)
    monkeypatch.setitem(watch.SHOPS["dune"]["fields"], "price", {"css": ["b"], "kind": "money", "between": [5, 5000]})
    assert watch.reread("dune", next_day).trouble == [] and len(shop.asked) == asked
    assert set(prices().values()) == {(7000, 1)} and len(what(next_day)) == 12


def test_a_page_that_is_half_read_is_not_written(shop: Shop) -> None:
    shop.pages["/product/2"] = dune("Rice", "30.00", "Ask us")
    lane = watch.visit("dune", DAY)
    assert sorted(prices()) == ["1", "3"] and lane.unread == {"stock": 1}


def test_a_quiet_page_is_not_fetched_because_the_sitemap_has_it(shop: Shop) -> None:
    shop.sitemap = ["/product/1", "/product/2", "/product/3"]
    asked = []
    for n in range(12):
        shop.asked.clear()
        watch.visit("dune", DAY + timedelta(days=n))
        asked.append(sum(path.startswith("/product/") for path in shop.asked))
    assert asked[0] == 3 and 0 in asked[2:], asked


def test_the_page_is_kept_with_its_address(shop: Shop) -> None:
    watch.visit("dune", DAY)
    page = json.loads(gzip.decompress(Path("raw/2027-01-01/dune/product_2.json.gz").read_bytes()))
    assert page["url"] == f"{DUNE}/product/2" and page["html"] == shop.pages["/product/2"] and page["etag"]


def test_a_link_that_leads_on_is_followed_once(monkeypatch: pytest.MonkeyPatch) -> None:
    shop = Shop(PALM, monkeypatch)
    shop.pages = {"/": '<a href="/p/7">a</a><a href="/p/8">b</a><a href="/shop?p=2">More</a><a href="/account/x">c</a>', "/shop?p=2": '<a href="/p/9">c</a><a href="/p/7">a</a>',
                  "/item/7-tea": palm("Tea"), "/item/8-oil": palm("Oil", "9", "50"), "/item/9-nut": palm("Nut")}
    shop.moved = {"/p/7": "/item/7-tea", "/p/8": "/item/8-oil", "/p/9": "/item/9-nut"}
    watch.visit("palm", DAY)
    assert sorted(prices()) == ["7-tea", "8-oil", "9-nut"] and "/account/x" not in shop.asked
    shop.asked.clear()
    watch.visit("palm", DAY + timedelta(days=1))
    assert sorted(shop.asked) == ["/", "/item/7-tea", "/item/8-oil", "/item/9-nut", "/shop?p=2"], "straight to the page"


def test_old_pages_are_wiped_and_the_book_stays(shop: Shop) -> None:
    for days in (0, 1, 8):
        for name in ("raw", "nights"):
            Path(name, (DAY + timedelta(days=days)).isoformat(), "dune").mkdir(parents=True)
    Path("book.sqlite").touch()
    watch.tidy(DAY + timedelta(days=8))
    assert sorted(path.name for path in Path("raw").iterdir()) == ["2027-01-02", "2027-01-09"]
    assert len(list(Path("nights").iterdir())) == 2 and Path("book.sqlite").exists()


def test_the_whole_program(shop: Shop, monkeypatch: pytest.MonkeyPatch, capsys: pytest.CaptureFixture[str]) -> None:
    monkeypatch.setattr(watch, "SHOPS", {"dune": watch.SHOPS["dune"]})
    monkeypatch.setattr("sys.argv", ["watch.py", "--day", "2027-01-01"])
    assert watch.main() == 0
    report = Path("reports/2027-01-01.txt").read_text(encoding="utf-8")
    assert "3 products checked" in report and "3 new" in report and "dune 5" in capsys.readouterr().out
    shop.open = False
    monkeypatch.setattr("sys.argv", ["watch.py", "--day", "2027-01-02"])
    assert watch.main() == 1, "trouble has to be seen by whoever started the program"
    assert "! dune" in Path("reports/2027-01-02.txt").read_text(encoding="utf-8")

# ----- tests/test_tools.py -----
"""The parts of the week, each on its own: addresses, the list, reading, the book, the pace, the report."""
from collections.abc import Callable
from datetime import date, timedelta
from decimal import Decimal
from pathlib import Path
from urllib.robotparser import RobotFileParser

import pytest
import requests

import polite
from book import Book, Event
from door import Door
from frontier import Frontier, clean, form
from reading import read
from report import text

HOME, DAY = "https://a.example", date(2027, 1, 1)


@pytest.mark.parametrize(("url", "expected"), [
    ("/p/7?utm_source=list#top", "/p/7"), ("/p/7?b=2&a=1", "/p/7?a=1&b=2"), ("?page=3", "/list?page=3"), ("HTTPS://A.example:443/P/7", "/P/7"), ("/عسل", "/%D8%B9%D8%B3%D9%84"), ("/%D8%B9%D8%B3%D9%84", "/%D8%B9%D8%B3%D9%84"), ("/s?q=", "/s?q=")])
def test_one_form_for_an_address(url: str, expected: str) -> None:
    assert clean(url, HOME + "/list?page=2") == HOME + expected


def test_what_is_no_page_has_no_address() -> None:
    assert clean("mailto:a@a.example", HOME) == clean("tel:0551234567", HOME) == clean("javascript:void(0)", HOME) == ""


def test_pages_of_one_form() -> None:
    assert form(HOME + "/item/7-honey-najd?size=5") == "/item/#?size=#" and form(HOME + "/about") == "/about"


def test_the_list_has_an_order_and_a_memory(tmp_path: Path) -> None:
    frontier = Frontier(str(tmp_path / "f"))
    assert frontier.add([HOME + "/b", HOME + "/a", HOME + "/b", ""]) == 2
    frontier.add([HOME + "/list"], rank=0)
    assert frontier.next() == frontier.next() == (HOME + "/list", 0), "it stays until it is done"
    frontier.done(HOME + "/list")
    again = Frontier(str(tmp_path / "f"))
    assert again.next() == (HOME + "/b", 0) and again.add([HOME + "/list"]) == 0


def test_two_ways_to_one_page(tmp_path: Path) -> None:
    frontier = Frontier(str(tmp_path / "f"))
    frontier.add([HOME + "/p/7", HOME + "/old", HOME + "/item/7"])
    assert frontier.done(HOME + "/p/7", HOME + "/item/7") is True and frontier.done(HOME + "/old", HOME + "/item/7") is False
    assert frontier.next() is None, "/item/7 has been visited on the way"


@pytest.mark.parametrize(("limits", "urls", "depth", "taken", "why"), [
    ({"most_of_a_form": 3}, [f"/events?month={n}" for n in range(9)], 1, 3, "more than 3"), ({"most_depth": 2}, ["/a"], 3, 0, "deeper than 2"),
    ({"most_pages": 4}, [f"/{letter}" for letter in "abcdefg"], 1, 4, "more than 4 pages"), ({}, ["/sale" * 80], 1, 0, "longer than 300")])
def test_limits_are_written_down(tmp_path: Path, limits: dict, urls: list[str], depth: int, taken: int, why: str) -> None:
    frontier = Frontier(str(tmp_path / "f"), **limits)
    assert frontier.add([HOME + url for url in urls], depth) == taken and why in str(frontier.refused)


def test_each_field_on_its_own() -> None:
    values, unread = read('<h1 class="title">Honey</h1><p class="price">was 60.00, now 49.00</p><p class="stock">In stock</p>', "dune")
    assert values == {"name": "Honey", "stock": True} and "2 numbers" in unread["price"]
    values, unread = read('<h1 class="title">Honey</h1><p class="price">SAR 1,234.50</p><p class="price">SAR 9</p><p class="stock">Coming soon</p>', "dune")
    assert values == {"name": "Honey"} and "2 ×" in unread["price"] and "Coming soon" in unread["stock"]
    assert read('<p class="price">SAR 1,234.50</p>', "dune")[0] == {"price": Decimal("1234.50")}
    assert "not between" in read('<p class="price">SAR 0.00</p>', "dune")[1]["price"]


def test_nothing_there_only_counts_on_a_page_that_we_know() -> None:
    assert read('<div class="cost"><span class="riyals">84</span><sup>50</sup></div>', "palm")[0] == {"price": Decimal("84.50"), "stock": True}
    assert read('<div class="cost"><span class="riyals">84</span></div><em class="out">x</em>', "palm")[0] == {"stock": False}
    assert read("<main><b>84.50</b></main>", "palm")[0] == {}


def test_what_is_written_for_machines() -> None:
    page = """<script type="application/ld+json">{broken</script><script type="application/ld+json">{"@graph": [{"@type": "ProductGroup", "name": "All"},
        {"@type": ["Product"], "name": "Tea", "offers": [{"price": 21, "availability": "InStock"}]}]}</script>"""
    assert read(page, "coral") == ({"name": "Tea", "price": Decimal(21), "stock": True}, {})
    assert len(read("<h1>Tea</h1>", "coral")[1]) == 3


def saw(book: Book, price: str, days: int, stock: bool = True) -> list[str]:
    return book.saw("dune", HOME + "/1", {"name": "Tea", "price": Decimal(price), "stock": stock}, '"x"', DAY + timedelta(days=days))


def test_a_row_only_when_something_is_different(tmp_path: Path) -> None:
    book = Book(str(tmp_path / "b"))
    assert [saw(book, "8.29", 0), saw(book, "8.29", 0), saw(book, "8.29", 1), saw(book, "7.99", 2), saw(book, "7.99", 3, False)] == [["new"], [], [], ["price"], ["stock"]]
    assert book.db.execute("SELECT day, halalas, stock FROM seen ORDER BY day").fetchall() == [("2027-01-01", 829, 1), ("2027-01-03", 799, 1), ("2027-01-04", 799, 0)]
    assert book.db.execute("SELECT first_seen, last_seen FROM product").fetchall() == [("2027-01-01", "2027-01-04")]
    assert book.events(DAY + timedelta(days=2)) == [Event("dune", "Tea", "price", "8.29", "7.99")]


def test_a_quiet_page_waits_longer_and_a_restless_one_does_not(tmp_path: Path) -> None:
    book, day, visits = Book(str(tmp_path / "b")), 0, []
    saw(book, "8.00", 0)
    for day in range(1, 41):
        if book.due("dune", DAY + timedelta(days=day)):
            visits.append(day)
            book.same(HOME + "/1", DAY + timedelta(days=day))
    gaps = [b - a for a, b in zip(visits, visits[1:])]
    assert visits[0] == 1 and gaps == sorted(gaps) and gaps[-1] == 8, visits
    saw(book, "9.00", 48)
    saw(book, "8.00", 52)
    saw(book, "9.00", 54)
    assert book.due("dune", DAY + timedelta(days=55)) == {HOME + "/1": '"x"'}


def test_gone_and_back(tmp_path: Path) -> None:
    book = Book(str(tmp_path / "b"))
    saw(book, "8.00", 0)
    assert book.missing(HOME + "/1", DAY + timedelta(days=1)) is False and book.knows(HOME + "/1")
    book.same(HOME + "/1", DAY + timedelta(days=2))
    assert book.missing(HOME + "/1", DAY + timedelta(days=4)) is False, "it was there in between"
    assert book.missing(HOME + "/1", DAY + timedelta(days=5)) is True and not book.knows(HOME + "/1")
    assert book.due("dune", DAY + timedelta(days=99)) == {} and saw(book, "8.00", 9) == ["back"] and book.knows(HOME + "/1")


class Clock:
    now = 0.0

    def monotonic(self) -> float:
        return self.now

    def sleep(self, seconds: float) -> None:
        self.now += seconds


@pytest.fixture
def clock(monkeypatch: pytest.MonkeyPatch) -> Clock:
    clock = Clock()
    monkeypatch.setattr(polite, "time", clock)
    return clock


def caller(clock: Clock, monkeypatch: pytest.MonkeyPatch, answers: Callable[[str, int], tuple]) -> tuple[polite.Caller, list]:
    rules, log = RobotFileParser(), []
    rules.parse(["User-agent: *", "Disallow: /account"])
    visitor = polite.Caller(Door(HOME, True, 0.5, rules, []))

    def get(url: str, headers: dict, timeout: tuple, allow_redirects: bool) -> requests.Response:
        assert timeout and not allow_redirects
        log.append((clock.now, url.removeprefix(HOME), headers))
        status, extra = answers(url.removeprefix(HOME), len(log))
        if status == 0:
            raise requests.ConnectionError("no line")
        answer = requests.Response()
        answer.status_code, answer._content = status, "عسل".encode()
        answer.headers.update({"Content-Type": "text/html", **extra})
        answer.encoding = requests.utils.get_encoding_from_headers(answer.headers)
        return answer

    monkeypatch.setattr(visitor.session, "get", get)
    return visitor, log


def test_two_a_second_and_never_more(clock: Clock, monkeypatch: pytest.MonkeyPatch) -> None:
    visitor, log = caller(clock, monkeypatch, lambda path, n: (200, {"ETag": '"1"'}))
    for n in range(4):
        answer = visitor.get(f"{HOME}/{n}", '"1"')
    assert [when for when, _, _ in log] == [0, 0.5, 1.0, 1.5] and answer.html == "عسل" and answer.etag == '"1"'
    assert log[0][2] == {"If-None-Match": '"1"'} and polite.AGENT == visitor.session.headers["User-Agent"]


def test_a_redirect_waits_for_its_turn_and_asks_robots_again(clock: Clock, monkeypatch: pytest.MonkeyPatch) -> None:
    visitor, log = caller(clock, monkeypatch, lambda path, n: {"/p/7": (301, {"Location": "/item/7"}), "/old": (302, {"Location": "/account"})}.get(path, (200, {})))
    assert visitor.get(HOME + "/p/7").url == HOME + "/item/7" and [when for when, _, _ in log] == [0, 0.5] and visitor.requests == 2
    assert visitor.get(HOME + "/old").status == 0 and "/account" not in [path for _, path, _ in log]


def test_it_waits_and_then_goes_slower(clock: Clock, monkeypatch: pytest.MonkeyPatch) -> None:
    visitor, log = caller(clock, monkeypatch, lambda path, n: (429, {"Retry-After": "7"}) if n == 1 else (200, {}))
    for n in range(3):
        assert visitor.get(f"{HOME}/{n}").status == 200
    times = [when for when, _, _ in log]
    assert times[1] >= 7 and times[3] - times[2] == 1.0, "one a second now, and no longer two"
    for n in range(300):
        visitor.get(f"{HOME}/{n}")
    assert visitor.bucket.rate == 2.0, "back at the best speed, and not above it"


@pytest.mark.parametrize("bad", [(503, {}), (0, {}), (500, {"Retry-After": "soon"})])
def test_after_four_tries_the_lane_is_closed(clock: Clock, monkeypatch: pytest.MonkeyPatch, bad: tuple) -> None:
    visitor, log = caller(clock, monkeypatch, lambda path, n: bad)
    with pytest.raises(polite.Closed):
        visitor.get(HOME + "/1")
    assert len(log) == 4 and clock.now < 60


def test_an_hour_is_too_long(clock: Clock, monkeypatch: pytest.MonkeyPatch) -> None:
    visitor, log = caller(clock, monkeypatch, lambda path, n: (429, {"Retry-After": "3600"}))
    with pytest.raises(polite.Closed):
        visitor.get(HOME + "/1")
    assert len(log) == 1 and clock.now == 0


def test_the_report_begins_with_what_broke() -> None:
    events = [Event("dune", "Rice", "price", "100.00", "97.00"), Event("dune", "Tea", "price", "10.00", "15.00"), Event("palm", "Salt", "price", "4.00", "3.50"), Event("palm", "Oil", "gone", None, None),
              Event("dune", "Nuts", "price", "900.00", "905.00"), Event("dune", "Dates", "price", "100.00", "80.00")]
    lines = text(DAY, events, 142, ["coral: 503"]).splitlines()
    assert "142" in lines[0] and lines[1] == "! coral: 503"
    assert [line.split()[2] for line in lines if "->" in line] == ["Tea", "Dates", "Rice"], "the largest first, up or down"
    assert "2 smaller" in "\\n".join(lines) and "1 gone: palm Oil" in lines
    assert "Nothing has changed." in text(DAY, [], 142, [])`,
  pitfalls: [
    B('كتبت `done` بعد الطلب وقبل الحفظ. انقطع التيار بينهما، فصارت الصفحة «مزورة» ولا أحد عنده ما فيها. اكتب `done` آخر شيء.', 'You wrote `done` after the request and before the saving. The power failed in between, and the page counts as visited while nobody has what was on it. Write the `done` last.'),
    B('قارنت قائمة الليلة بقائمة أمس، وما نقص كتبته «اختفى». في الليلة التي أجاب فيها المتجر بـ `503` اختفى كل شيء. «اختفى» تأتي من جواب صريح عن المنتج نفسه.', 'You compared the list of tonight with that of yesterday, and wrote “gone” for what was missing. On the night the shop answered with a `503`, all of it was gone. To be “gone” takes a plain answer about the product itself.'),
    B('قرأت القوائم وطلبت كل رابط فيها. فصار الموعد الذي حسبته لكل منتج بلا فائدة، وعدت إلى 140 صفحة كل ليلة. ما تعرفه لا يُطلب إلا في موعده.', 'You read the lists and asked for each link in them. The date that you had worked out for each product was of no use, and you were back at 140 pages a night. What you know is asked for only when it is due.'),
    B('كتبت `date.today()` داخل الحلقة. ليلة بدأت في 23:50 انتهت بيومين في الكتاب، ولم تستطع أن تختبر «بعد أسبوع». أعطِ اليوم للبرنامج من الخارج.', 'You wrote `date.today()` inside the loop. A night that began at 23:50 ended with two days in the book, and you could not test “a week later”. Give the day to the program from outside.')
  ],
  test: [
    Q(B('زحف على 9,000 صفحة بثانية بينها لا ينتهي قبل الصباح. ما أول سؤال تسأله؟', 'A crawl of 9,000 pages with a second between them is not done by the morning. What do you ask first?'), [B('أي هذه الصفحات أحتاج الليلة؟', 'Which of these pages do I need tonight?'), B('كم خادماً أستأجر لهذا العمل؟', 'How many servers do I rent for this?'), B('هل يقبل الموقع نصف ثانية؟', 'Would the site take half a second?'), B('أي لغة أسرع من Python هنا؟', 'Which language is faster than Python here?')], B('الوقت انتظار، لا حساب. وأكبر توفير يأتي من الصفحات التي لا تطلبها: ما لم يتغير، وما تكفي عنه القائمة.', 'The time is waiting, and not computing. Most is saved by the pages that you do not ask for: those that have not changed, and those that a list can stand in for.')),
    Q(B('المتجر يبيع ملفاً يومياً بأسعاره بمبلغ صغير، وصفحاته مفتوحة للجميع. ما الأفضل؟', 'A shop sells a daily file of its prices for a small sum, and its pages are open to all. What is better?'), [B('الملف: فيه وعد، ولا ينكسر', 'The file: it is a promise, and does not break'), B('الصفحات: فهي مجانية بلا أي ثمن', 'The pages: they are free and cost nothing'), B('الاثنان كل ليلة، ثم نأخذ المتوسط', 'Both each night, and then the average'), B('لا هذا ولا ذاك، فالأسعار سر', 'Neither, as prices are a secret')], B('الصفحات ليست مجانية: ثمنها كل ليلة يتغير فيها الشكل. احسب ساعات إصلاحك مع السعر.', 'The pages are not free: you pay on each night that the look changes. Count the hours of your repairs with the price.')),
    Q(B('طلبت `robots.txt` فجاء `404`. ما معنى ذلك؟', 'You ask for `robots.txt`, and a `404` comes. What does that mean?'), [B('لا قواعد مكتوبة هنا', 'There are no written rules here'), B('الموقع يمنع كل البرامج', 'The site forbids all programs'), B('الموقع معطل هذه الليلة', 'The site is broken tonight'), B('اسم برنامجك غير معروف', 'The name of your program is not known')], B('الملف غير موجود، فلا قاعدة تمنع. لكن الشروط والأدب والسرعة باقية. أما 503 فتعني: لا نعرف.', 'The file is not there, so no rule forbids anything. The terms, good manners and the pace are still there. A 503 would mean that we do not know.')),
    Q(B('في الملف: `Disallow: /private/` و`Allow: /private/press`. لماذا قد يختلف جواب Python بين جهازين؟', 'A file has `Disallow: /private/` and `Allow: /private/press`. Why may Python answer differently on two computers?'), [B('النسخ القديمة تأخذ أول قاعدة', 'Old versions take the first rule'), B('الموقع يرسل ملفين مختلفين', 'The site sends two different files'), B('أحد الجهازين بلا إنترنت', 'One of the computers is offline'), B('الترتيب عشوائي في كل مرة', 'The order is random each time')], B('المعيار يقول: الأطول تفوز. والنسخ الأقدم من `robotparser` تقف عند أول قاعدة تناسب. اختبر نسختك بسطرين.', 'The standard says that the longest wins. Older versions of `robotparser` stop at the first rule that fits. Test yours with two lines.')),
    Q(B('صاحب موقع كتب إليك: «توقفوا». وليس في `robots.txt` شيء يمنعك. ماذا تفعل؟', 'The owner of a site writes to you: “stop”. Nothing in `robots.txt` forbids you. What do you do?'), [B('أتوقف اليوم، ثم أكلمه', 'Stop today, and then talk to them'), B('أكمل، فالملف يسمح بذلك', 'Go on, as the file allows it'), B('أغيّر الاسم وعنوان الخادم', 'Change the name and the address of the server'), B('أبطئ إلى النصف ولا أرد', 'Go half as fast, and do not answer')], B('الملف إعداد عام كُتب قبل أن يعرفك. والرسالة جواب عنك أنت. كثيراً ما ينتهي الحديث بملف أو بوقت يناسبه.', 'The file is a general setting from before they knew of you. The message is about you. Such a talk often ends with a file, or with an hour that suits them.')),
    Q(B('أي هذه الحقول لا تحفظه من صفحة منتج، حتى لو كان ظاهراً للجميع؟', 'Which of these do you not save from the page of a product, even though everybody can see it?'), [B('اسم كاتب التقييم', 'The name of who wrote a review'), B('السعر قبل الخصم', 'The price before the discount'), B('حالة التوفر', 'Whether it is in stock'), B('وزن العبوة', 'The weight of the pack')], B('الثلاثة الأخرى حقائق عن المنتج. أما الاسم فيخص شخصاً، وظهوره لا يعطيك حق جمعه.', 'The other three are facts about the product. A name belongs to a person, and that it can be seen gives you no right to collect it.')),
    Q(B('ثلاثون موقعاً، وثلاثون مساراً، وفي كل مسار `Session`. ما فائدة الجلسة هنا؟', 'Thirty sites, thirty lanes, and a `Session` in each. What is the session good for here?'), [B('اتصال واحد لصفحات الموقع', 'One connection for the pages of a site'), B('تخفي الاسم عن صاحب الموقع', 'It hides the name from the owner'), B('تحفظ الصفحات على القرص', 'It saves the pages on the disk'), B('ترفع الحد الذي يقبله الموقع', 'It raises the limit of the site')], B('فتح الاتصال والتشفير يأخذان وقتاً من الطرفين. الجلسة تفعل ذلك مرة، وتضع الاسم في كل طلب.', 'Opening a connection and its encryption take time on both sides. A session does that once, and puts the name into each request.')),
    Q(B('دلو معدله 2 في الثانية وسعته 1. الصفحة تأخذ 3 ثوانٍ لتصل. كم ينتظر البرنامج بين الصفحة والتي بعدها؟', 'A bucket gives 2 turns a second and holds 1. A page takes 3 seconds to arrive. How long does the program wait between one page and the next?'), [B('لا ينتظر، فالقطعة نزلت', 'Not at all, as the token has dropped'), B('نصف ثانية كاملة كل مرة', 'A full half a second each time'), B('ثلاث ثوانٍ، مثل الصفحة', 'Three seconds, like the page'), B('ثانيتين، وهو معدل الدلو', 'Two seconds, the rate of the bucket')], B('الدلو يحسب من طلب إلى طلب. في ثلاث ثوانٍ امتلأ، لكن سعته 1، فلا تخرج دفعة أيضاً.', 'A bucket counts from request to request. In three seconds it has filled up, but it holds only 1, so there is no burst either.')),
    Q(B('جاء `Retry-After: Fri, 01 Jan 2027 03:00:00 GMT`، وبرنامجك يكتب `float(...)`. ماذا يحدث؟', 'A `Retry-After: Fri, 01 Jan 2027 03:00:00 GMT` comes, and your program does a `float(...)`. What happens?'), [B('خطأ، في الليلة التي تعب فيها الموقع', 'An error, on the very night the site is tired'), B('ينتظر 2027 ثانية ثم يكمل', 'It waits for 2027 seconds, and goes on'), B('ينتظر صفراً، ويكمل بلا خطأ', 'It waits for zero, and goes on without an error'), B('تحوّله `requests` إلى ثوانٍ وحدها', '`requests` turns it into seconds on its own')], B('للترويسة شكلان. والذي لا تجربه في النهار تلقاه في الليل: اختبر الاثنين.', 'The header has two forms. The one that you do not try by day meets you at night: test both.')),
    Q(B('بعد `429` انتظر البرنامج دقيقة، ثم عاد بالسرعة نفسها، وتكرر هذا 40 مرة في الليلة. ما الإصلاح؟', 'After a `429` a program waits a minute and returns at the same speed. That happens 40 times a night. What is the repair?'), [B('نصف السرعة بعد كل `429`', 'Half the speed after each `429`'), B('انتظار دقيقتين بدل دقيقة', 'A wait of two minutes, not one'), B('تجاهل `429` وإكمال الصفحات', 'To ignore the `429`, and go on'), B('جلسة جديدة بعد كل انتظار', 'A new session after each wait')], B('الانتظار يعالج ما مضى، والسرعة تعالج ما يأتي. انزل دفعة واحدة، واصعد قليلاً قليلاً.', 'The wait is about what has happened, and the speed about what comes. Go down in one step, and up bit by bit.')),
    Q(B('متجر واحد من ثلاثين يجيب `503` أربع مرات. ماذا يفعل البرنامج؟', 'One shop out of thirty answers with a `503` four times. What does the program do?'), [B('يغلق مساره وحده، ويكتب ذلك', 'Close that lane only, and write it down'), B('يوقف الثلاثين حتى يعود المتجر', 'Stop all thirty until the shop is back'), B('يعيد المحاولة حتى الصباح', 'Go on trying until the morning'), B('يكتب أن منتجاته اختفت كلها', 'Write that all of its products are gone')], B('بقية المتاجر لا ذنب لها. والسطر في التقرير يفرق بين «لا تغيير» و«لم ننظر».', 'The others have done nothing wrong. The line in the report tells “no change” from “we did not look”.')),
    Q(B('كيف تعرف أن الصفحة كما هي دون أن تنزّلها؟', 'How do you learn that a page is as it was, without downloading it?'), [B('أرسل بصمتها، فيجيب 304', 'Send its fingerprint, and get a 304'), B('أنظر إلى حجمها في القائمة', 'Look at its size in the list'), B('أطلب نصفها الأول فقط', 'Ask for its first half only'), B('أسأل `robots.txt` عن التاريخ', 'Ask `robots.txt` for the date')], B('البصمة جاءت مع الصفحة في `ETag`، وتعود في `If-None-Match`.', 'The fingerprint came with the page, in the `ETag`, and goes back in `If-None-Match`.')),
    Q(B('كل صفحات موقع لها `ETag` جديد كل دقيقة. ماذا تفعل؟', 'All pages of a site have a new `ETag` each minute. What do you do?'), [B('أقارن القيم بعد قراءتها', 'Compare the values once they are read'), B('أحفظ كل البصمات في جدول', 'Save all of the fingerprints in a table'), B('أكتب كل صفحة «تغيّرت»', 'Write “changed” for each page'), B('أطلبها أسرع من الدقيقة', 'Ask for them faster than each minute')], B('في الصفحة ساعة أو إعلان. الطلب الشرطي لا يفيد هنا، والمقارنة بما يهمك تبقى صحيحة.', 'There is a clock or an advertisement on the page. A conditional request is of no use here, and comparing what matters to you still works.')),
    Q(B('رابط «سياسة الخصوصية» زاره برنامجك 600 مرة. أين الخطأ غالباً؟', 'Your program has visited the link “privacy policy” 600 times. Where is the mistake, most likely?'), [B('يُسجَّل بعد الزيارة، لا عند الإضافة', 'It is noted after the visit, not when added'), B('الموقع يغيّر عنوان الصفحة كل مرة', 'The site changes the address each time'), B('حد العمق أصغر مما يجب', 'The limit of the depth is too small'), B('الدلو يعطي الدور للصفحة نفسها', 'The bucket gives its turns to one page')], B('الرابط في أسفل كل صفحة، ودخل القائمة من كل واحدة قبل أن يأتي دوره.', 'The link is at the bottom of each page, and got onto the list from every one of them before its turn.')),
    Q(B('أي تنظيف للعنوان قد يخفي عنك صفحات؟', 'Which way of tidying an address may hide pages from you?'), [B('حذف كل ما بعد `?`', 'Taking out all after the `?`'), B('حذف كل ما بعد `#`', 'Taking out all after the `#`'), B('المضيف بحروف صغيرة', 'The host in small letters'), B('ترتيب الأسماء بعد `?`', 'Sorting the names after the `?`')], B('ما بعد `#` لا يصل إلى الخادم أصلاً. وما بعد `?` قد يكون رقم الصفحة أو القسم.', 'What comes after the `#` does not even reach the server. What comes after the `?` may be the number of a page, or a category.')),
    Q(B('شكل الصفحات في التقرير: `/product/#` 800، و`/filter?colour=#&size=#` 64,000. ماذا تفعل؟', 'The forms in a report: `/product/#` 800, and `/filter?colour=#&size=#` 64,000. What do you do?'), [B('أترك المرشحات وأكتفي بالقوائم', 'Leave the filters, and keep to the lists'), B('أزيد السقف إلى مئة ألف صفحة', 'Raise the ceiling to a hundred thousand'), B('أزور المرشحات أولاً، فهي أكثر', 'Visit the filters first, as there are more'), B('أشغّل خمسة برامج لتنتهي أسرع', 'Run five programs, to be done sooner')], B('المرشحات طرق أخرى إلى المنتجات الثمانمئة نفسها. والقوائم توصلك إليها كلها بأربعين صفحة.', 'The filters are other ways to the same eight hundred products. The lists take you to all of them with forty pages.')),
    Q(B('وصل الزحف إلى سقف 2,000 صفحة وتوقف. ما أهم شيء يفعله؟', 'A crawl reached its ceiling of 2,000 pages and stopped. What matters most now?'), [B('أن يقول ذلك في التقرير', 'That the report says so'), B('أن يحذف آخر مئة صفحة', 'That the last hundred pages are deleted'), B('أن يبدأ من الأول غداً', 'That it begins from the start tomorrow'), B('أن ينتهي بالرمز صفر', 'That it ends with the code zero')], B('زحف ناقص بصمت يبدو كاملاً، ويُبنى عليه «المتجر عنده 2,000 منتج بالضبط».', 'A crawl that is cut short in silence looks complete, and people build on it: “the shop has exactly 2,000 products”.')),
    Q(B('انقطع التيار بين حفظ الصفحة وكتابة `done`. ماذا يحدث في التشغيل التالي؟', 'The power fails between saving a page and writing `done`. What happens in the next run?'), [B('تُطلب صفحة واحدة مرة ثانية', 'One page is asked for a second time'), B('تضيع الصفحة ولا يعرف أحد', 'The page is lost, and nobody knows'), B('يبدأ الزحف كله من الأول', 'The whole crawl begins again'), B('يرفض SQLite فتح الملف', 'SQLite refuses to open the file')], B('هذا هو الثمن الذي اخترناه. ولو كان الترتيب معكوساً لكانت الثانية هي ما يحدث.', 'This is the price that we chose. With the order the other way round, the second answer would be true.')),
    Q(B('في أي ترتيب تزور صفحات متجر، إن كان الوقت قد لا يكفي؟', 'In what order do you visit the pages of a shop, if there may not be enough time?'), [B('القوائم أولاً، ثم المنتجات', 'The lists first, and then the products'), B('الأبجدي، ليسهل الإكمال', 'By the alphabet, as it is easy to go on'), B('الأبعد عن الباب أولاً', 'What is furthest from the door first'), B('عشوائي، ليكون عادلاً', 'At random, to be fair')], B('القوائم قليلة، ومنها تعرف كل ما في المتجر. فإن توقفت بعدها فأنت تعرف ما الذي لم تره.', 'There are few lists, and they tell you all that the shop has. If you stop after them, you know what you have not seen.')),
    Q(B('متى تحتاج إلى مرشح Bloom بدل جدول العناوين؟', 'When do you need a Bloom filter in place of a table of addresses?'), [B('مع مئات الملايين من العناوين', 'With hundreds of millions of addresses'), B('حين يكون الموقع بلا `robots.txt`', 'When a site has no `robots.txt`'), B('حين تريد جواباً مؤكداً دائماً', 'When you want an answer that is always sure'), B('مع أي موقع فيه أكثر من مئة صفحة', 'With any site of more than a hundred pages')], B('ثمنه خطأ نادر: «رأيته» لصفحة لم ترها. ومع مليون عنوان يكفيك SQLite بلا خطأ.', 'Its price is a rare mistake: “seen” for a page that you have not seen. With a million addresses SQLite will do, and makes none.')),
    Q(B('متجر له قالب غريب: السعر في صورة. كيف يدخل هذا في `shops.toml`؟', 'A shop has a strange template: its price is in a picture. How does that go into `shops.toml`?'), [B('لا يدخل: أكتب له دالة صغيرة', 'It does not: I write a small function for it'), B('أضيف شروطاً وحلقات إلى الملف', 'I add conditions and loops to the file'), B('أترك السعر فارغاً في كل المتاجر', 'I leave the price empty in all shops'), B('أضع عنوان الصورة مكان السعر', 'I put the address of the picture as the price')], B('الوصف للشائع. وحين يصير الملف لغة برمجة فقد خسرت الاثنين: بساطة الوصف، وقوة الكود.', 'A description is for what is common. When the file becomes a programming language, you have lost both: the simplicity of the one and the strength of the other.')),
    Q(B('ما الفرق بين `unread` و`None` في القيم؟', 'What is the difference between `unread` and a `None` among the values?'), [B('`unread` يقول لماذا', '`unread` says why'), B('`None` أدق في الحساب', '`None` is better for sums'), B('لا فرق، فكلاهما فارغ', 'There is none, as both are empty'), B('`unread` للنصوص فقط', '`unread` is for texts only')], B('«0 عناصر» و«رقمان» و«كلمة لا نعرفها» ثلاثة إصلاحات مختلفة. و`None` تخفيها كلها.', '“0 elements”, “two numbers” and “a word that we do not know” are three different repairs. A `None` hides all of them.')),
    Q(B('السعر في JSON-LD ‏120، وعلى الصفحة 96. أيهما تحفظ؟', 'The price in the JSON-LD is 120, and on the page it is 96. Which one do you save?'), [B('ما يراه المشتري: 96', 'What a buyer sees: 96'), B('ما كُتب للآلات: 120', 'What is written for machines: 120'), B('المتوسط بينهما: 108', 'The average of the two: 108'), B('الأكبر، فهو أكثر أماناً', 'The larger one, as it is safer')], B('الخصم يُضاف أحياناً في الصفحة فقط. لذلك تقارن المصدرين على عشرين صفحة قبل أن تختار أحدهما.', 'A discount is at times only added on the page. That is why you compare both on twenty pages before you choose one.')),
    Q(B('نسبة قراءة السعر نزلت من 97% إلى 91% في أسبوع، نقطة كل يوم. ما الأقرب؟', 'The parse rate of the price fell from 97% to 91% within a week, a point each day. What is most likely?'), [B('الموقع ينقل صفحاته بالتدريج', 'The site is moving its pages bit by bit'), B('القارئ يبطؤ كل يوم قليلاً', 'The reader gets a little slower each day'), B('المتجر يرفع أسعاره بالتدريج', 'The shop is raising its prices bit by bit'), B('القرص يمتلئ كل يوم أكثر', 'The disk gets fuller each day')], B('إنذار «10 نقاط في ليلة» لن يرى هذا. قارن أيضاً بما كان قبل شهر.', 'An alarm for “10 points in a night” does not see this. Compare with a month ago, too.')),
    Q(B('لماذا لا نكتب السعر الفارغ فوق سعر أمس حين تفشل القراءة؟', 'Why do we not write an empty price over that of yesterday when the reading fails?'), [B('لأننا لا نعرف، ولم يتغير شيء', 'We do not know, and that is no change'), B('لأن SQLite يرفض القيم الفارغة', 'SQLite refuses empty values'), B('لأن سعر أمس صحيح الليلة أيضاً', 'The price of yesterday is right today, too'), B('لأن الكتابة أبطأ من القراءة', 'Writing is slower than reading')], B('سعر أمس يبقى مع تاريخه: «آخر ما رأيناه، يوم كذا». وهذا صحيح، ولا يدّعي شيئاً عن الليلة.', 'The price of yesterday stays, with its date: “the last that we saw, on that day”. That is true, and says nothing about tonight.')),
    Q(B('كم يوماً تحتفظ بالصفحات الأصلية؟', 'For how many days do you keep the original pages?'), [B('أياماً، حتى تطمئن إلى القراءة', 'A few, until you are sure of the reading'), B('إلى الأبد، فقد تنفع يوماً ما', 'For ever, as they may be useful some day'), B('لا أحفظها، فهي كبيرة جداً', 'None, as they are far too large'), B('سنة، كما في نظام الضرائب', 'A year, as with the tax rules')], B('تكفي لإصلاح ليلة سيئة. وبعدها فيها عمل غيرك وربما بيانات ناس، بلا فائدة لك.', 'That is enough to repair a bad night. After that they hold the work of others, and perhaps the data of people, and are of no use to you.')),
    Q(B('في جدول `seen` صف جديد فقط حين يتغير السعر. كيف تعرف سعر يوم ليس له صف؟', 'The table `seen` gets a new row only when the price changes. How do you find the price of a day without a row?'), [B('آخر صف قبل ذلك اليوم', 'The last row before that day'), B('أول صف بعد ذلك اليوم', 'The first row after that day'), B('المتوسط بين الصفين', 'The average of the two rows'), B('لا يمكن أن يُعرف', 'It cannot be known')], B('السعر بقي كما هو حتى الصف التالي. وتأكد من `last_seen` أن أحداً كان ينظر في تلك الأيام.', 'The price stayed as it was until the next row. Look at `last_seen`, to be sure that somebody was watching on those days.')),
    Q(B('منتج يتغير سعره كل يوم، ومنتج لم يتغير منذ سنة. ماذا تفعل بهما الفترة المتكيفة؟', 'One product changes its price each day, and another has not changed for a year. What does an adaptive interval do with them?'), [B('الأول كل يوم، والثاني عند الحد الأعلى', 'The first each day, the second at the longest interval'), B('الاثنان كل يوم، حتى يكون ذلك عادلاً', 'Both of them each day, so that it is fair'), B('الأول عند الحد الأعلى، والثاني كل يوم', 'The first at the longest interval, the second each day'), B('الثاني يُحذف من القائمة نهائياً', 'The second is taken off the list for good')], B('الساكن لا يُنسى: يُزار عند الحد الأعلى، لأن الذي لم يتغير سنة قد يتغير غداً.', 'The quiet one is not forgotten: it is visited at the longest interval, as what has not changed for a year may change tomorrow.')),
    Q(B('أي هذه يكفي لتكتب أن منتجاً «اختفى»؟', 'Which of these is enough to write that a product is “gone”?'), [B('`404` في ليلتين، والموقع بخير', 'A `404` on two nights, with the site well'), B('أنه ليس في قائمة الليلة', 'That it is not in the list of tonight'), B('`503` في أربع محاولات', 'A `503` in four tries'), B('أن سعره لم يُقرأ منذ يومين', 'That its price was not read for two days')], B('القائمة قد تخفي ما نفد، و503 لا تقول شيئاً عن المنتج، والسعر غير المقروء مشكلة عندك أنت.', 'A list may hide what is sold out, a 503 says nothing about the product, and a price that was not read is a problem on your side.')),
    Q(B('لماذا يصل التقرير في اليوم الهادئ أيضاً؟', 'Why does the report come on a quiet day, too?'), [B('ليعني الصمت أن البرنامج لم يعمل', 'So that silence means it did not run'), B('ليتعود الناس على شكل الرسالة', 'So that people get used to its look'), B('لأن الإرسال مجاني في كل يوم', 'As sending it is free each day'), B('ليبدو البرنامج مفيداً للمدير', 'So that the manager finds it useful')], B('بلا هذا يبدو أسبوع معطل كأسبوع هادئ. وهذا هو الخطأ الذي يُكتشف بعد شهر.', 'Without it, a broken week looks like a quiet one. That is the kind of fault that is found a month later.')),
    T(B('كم دقيقة يأخذ زحف 3,000 صفحة بمعدل 5 طلبات في الثانية؟', 'How many minutes does a crawl of 3,000 pages take, at 5 requests a second?'), ['10'], B('3,000 ÷ 5 = 600 ثانية، أي عشر دقائق، مهما كان جهازك سريعاً.', '3,000 ÷ 5 = 600 seconds. That is ten minutes, however fast your computer is.'), null, 'print(3000 // 5 // 60)'),
    T(B('أكمل: نقرأ الثواني التي يطلبها الموقع لبرنامجنا بـ `rules.____("PriceBot")`.', 'Complete it: we read the seconds that a site asks our program for with `rules.____("PriceBot")`.'), ['crawl_delay'], B('وتعيد `None` إن لم يطلب شيئاً في قسمك، حتى لو طلب ذلك من الجميع في `*`.', 'It returns `None` if your own part does not ask for any, even when the part for `*` does.')),
    T(B('ما رقم الحالة الذي يقول: «الصفحة كما هي عندك»؟', 'Which status code says: “the page is as you have it”?'), ['304'], B('ويأتي بلا صفحة. الطلب نفسه حدث، ويُحسب في حدك.', 'It comes without a page. The request itself did happen, and counts towards your limit.')),
    T(B('السرعة 8 طلبات في الثانية. جاء `429` مرتين متتابعتين. كم صارت بقاعدتنا؟', 'The speed is 8 requests a second. Two `429` come one after the other. What is it now, by our rule?'), ['2'], B('نصف ثم نصف: من 8 إلى 4، ثم إلى 2. والصعود بعدها قليلاً قليلاً.', 'Half, and half again: from 8 to 4, and then to 2. After that it goes up bit by bit.'), null, 'print(8 // 2 // 2)'),
    T(B('كم صفحة مختلفة هنا؟\n\n```python\nurls = ["/p?a=1&b=2", "/p?b=2&a=1", "/p?a=1&b=2#top", "/P?a=1&b=2"]\n```', 'How many different pages are there?\n\n```python\nurls = ["/p?a=1&b=2", "/p?b=2&a=1", "/p?a=1&b=2#top", "/P?a=1&b=2"]\n```'), ['2'], B('الثلاثة الأولى واحدة. والأخيرة بحرف كبير في المسار، وقد تكون صفحة أخرى: لا ندمجها.', 'The first three are one. The last has a capital letter in its path, and may be another page: we do not merge it.')),
    T(B('ما اسم دالة `urllib.parse` التي تحوّل رابطاً ناقصاً إلى عنوان كامل؟', 'Which function of `urllib.parse` makes a whole address of an incomplete link?'), ['urljoin', 'urljoin()'], B('أعطها عنوان الصفحة التي وجدت فيها الرابط، لا عنوان الموقع فقط.', 'Give it the address of the page on which you found the link, and not only that of the site.')),
    T(B('60 صفحة منتج، وفي 57 منها قُرئ السعر. ما نسبة القراءة بالمئة؟', 'There are 60 pages of products, and the price was read on 57. What is the parse rate, in percent?'), ['95', '95%'], B('57 ÷ 60. هل هذا جيد؟ يتوقف على ما كان الأسبوع الماضي.', '57 ÷ 60. Is that good? It depends on what it was last week.'), null, 'print(round(57 / 60 * 100))'),
    T(B('تطبع كم؟\n\n```python\nrows = [("2027-01-01", 50), ("2027-01-10", 45)]\nprint([p for d, p in rows if d <= "2027-01-09"][-1])\n```', 'What does this print?\n\n```python\nrows = [("2027-01-01", 50), ("2027-01-10", 45)]\nprint([p for d, p in rows if d <= "2027-01-09"][-1])\n```'), ['50'], B('السعر يوم 9 هو آخر ما كُتب قبله: يوم 1. والتغيير جاء في اليوم التالي.', 'The price on the 9th is the last one written before it, on the 1st. The change came a day later.'), null, 'rows = [("2027-01-01", 50), ("2027-01-10", 45)]\nprint([p for d, p in rows if d <= "2027-01-09"][-1])'),
    T(B('ما اسم إعداد Scrapy الذي يجعله يلتزم بـ `robots.txt`؟', 'Which setting of Scrapy makes it keep to `robots.txt`?'), ['ROBOTSTXT_OBEY', 'ROBOTSTXT_OBEY = True', 'ROBOTSTXT_OBEY=True'], B('قيمته الأصلية `False`، فاكتبه بنفسك في كل عنكبوت من ملف واحد.', 'It is `False` by default, so write it yourself in each spider that is a single file.')),
    O(B('رتّب هذه الأبواب من الأفضل إلى الأخير.', 'Put these doors in order, the best one first.'), [B('API أو ملف باتفاق', 'An API or a file, by agreement'), B('خريطة الموقع مع القوائم', 'The sitemap, with the lists'), B('صفحة كل منتج', 'The page of each product'), B('متصفح يفتح كل صفحة', 'A browser that opens each page')], B('كل باب بعد الأول يكلف الموقع ويكلفك أكثر، وينكسر أسهل.', 'Each door after the first costs the site and you more, and breaks more easily.')),
    O(B('رتّب ما يحدث لصفحة منتج من وصولها إلى التقرير.', 'Put in order what happens to the page of a product, from its arrival to the report.'), [B('تُحفظ كما وصلت', 'It is saved as it came'), B('يُقرأ كل حقل وحده', 'Each field is read on its own'), B('تُقارن بآخر ما في الكتاب', 'It is compared with the last in the book'), B('يُكتب الصف والحدث', 'The row and the event are written'), B('تصير `done` في القائمة', 'It becomes `done` on the list'), B('يظهر التغيير في التقرير', 'The change shows up in the report')], B('الحفظ أولاً ليبقى شيء تعود إليه إن فشلت القراءة. و`done` بعد الكتابة، لا قبلها.', 'The saving comes first, so that there is something to return to if the reading fails. The `done` comes after the writing, and not before it.')),
    O(B('رتّب أسئلة «هل اختفى المنتج؟».', 'Put the questions of “is the product gone?” in order.'), [B('هل أجاب الموقع أصلاً؟', 'Did the site answer at all?'), B('هل قال `404` أو `410`؟', 'Did it say `404` or `410`?'), B('هل قالها في ليلتين؟', 'Did it say so on two nights?'), B('كم منتجاً غاب معه؟', 'How many went missing with it?')], B('كل سؤال يحميك من نوع من الإنذار الكاذب: موقع واقع، ثم لحظة تحديث، ثم عناوين تغيّرت كلها.', 'Each question protects you from one kind of false alarm: a site that is down, a moment of updating, and addresses that have all changed.'))
  ]
};
