// Python week 34, day 2 — polite and fast at once: a lane for each site, a token bucket, slowing down when the site asks, asking only for what has changed, and what a single request costs.
// Checked 2027-01-01 with Python 3.14.10 and requests 2.34.2 against shops.py; polite.py also against a server that answers 429, 503, 500, and with redirects without an end.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('سريع مع الجميع، هادئ مع كل واحد', 'Fast with all of them, and gentle with each'),
  goal: B('تزور متاجر كثيرة في وقت واحد، ولا تزيد السرعة على أي منها: مسار لكل موقع، ودلو يوزع الدور، وإبطاء حين يُطلب منك، وسؤال «هل تغيّرت؟» بدل تنزيل الصفحة ثانية.',
    'You visit many shops at the same time, and go no faster at any of them: a lane for each site, a bucket that gives out the turns, slowing down when you are asked to, and the question “has it changed?” in place of a second download.'),
  learn: [
    L(B('مسار لكل موقع', 'A lane for each site'),
      B('عندك خمسون متجراً، وكل واحد يتحمل طلباً في الثانية. لو زرتها واحداً بعد الآخر لاحتجت خمسين ضعف الوقت. ولو أطلقت خمسين عاملاً على قائمة واحدة مختلطة، فقد يقع عشرون منهم على المتجر نفسه في اللحظة نفسها.\n\nالحل: **التوازي بين المواقع، لا داخل الموقع.** لكل موقع مسار (lane): داخله كل شيء واحداً بعد الآخر، وبين المسارات لا أحد ينتظر أحداً. انظر إلى المثال: الوقت صار وقت أبطأ موقع، ولم يشعر أي موقع بفرق.\n\nالحد إذن **لكل موقع** (per-domain limit)، لا للبرنامج كله. وانتبه لثلاثة أشياء:\n\n- **ما الموقع؟** ‏`www.shop.example` و`shop.example` و`m.shop.example` غالباً خادم واحد. احسبها موقعاً واحداً.\n- **برنامجان من جهاز واحد** يراهما الموقع زائراً واحداً. حد كل منهما صحيح، والمجموع ضعف المسموح.\n- **خمسة خوادم لتخفي العدد** ليست سرعة، بل تحايل. إن كان الحد لا يكفيك فاطلب إذناً أو ملفاً.',
        'You have fifty shops, and each can bear one request a second. If you visit them one after the other, you need fifty times as long. If you let fifty workers loose on one mixed list, twenty of them may meet at the same shop in the same moment.\n\nThe answer: **parallel across the sites, and not within a site.** Each site has a lane. Within it everything goes one after the other, and between the lanes nobody waits for anybody. Look at the example: it now takes as long as the slowest site, and no site has noticed a difference.\n\nSo the limit is **for each site** (a per-domain limit), and not for the whole program. Mind three things:\n\n- **What is a site?** `www.shop.example`, `shop.example` and `m.shop.example` are often one server. Count them as one.\n- **Two programs on one computer** are a single visitor to the site. Each keeps its limit, and together they are at twice what is allowed.\n- **Five servers, to hide how many you are**, is no speed but a trick. If the limit is not enough for you, ask for permission or for a file.'),
      `import asyncio
import time

SITES = {"dune": (6, 0.05), "palm": (4, 0.1), "coral": (3, 0.2)}                    # pages, and the wait of each site in seconds


async def lane(name, pages, wait):
    for _ in range(pages):
        await asyncio.sleep(wait)                                                 # in place of a request
    return f"{name}: {pages} pages, one after the other"


async def main():
    start = time.monotonic()
    for name, (pages, wait) in SITES.items():
        await lane(name, pages, wait)
    print(f"one lane for all:  {time.monotonic() - start:.1f} s")

    start = time.monotonic()
    for line in await asyncio.gather(*(lane(name, *site) for name, site in SITES.items())):
        print("  ", line)
    print(f"a lane for each:   {time.monotonic() - start:.1f} s, as long as the slowest site")

asyncio.run(main())`,
      B('كان عند الشركة 12 برنامجاً، لكل عميل برنامج، وكلها تقرأ سوقاً واحداً كبيراً من عنوان واحد. كل برنامج مؤدب وحده. والسوق رأى زائراً يطلب 12 مرة في الثانية، فمنع الشركة كلها.', 'The company had 12 programs, one for each client, and all of them read one large market from one address. Each program was polite on its own. The market saw one visitor with 12 requests a second, and shut out the whole company.'), { run: 1 }),
    L(B('الدلو: من يأخذ الدور الآن؟', 'The bucket: whose turn is it now?'),
      B('`time.sleep(0.2)` بعد كل صفحة تبدو كأنها 5 صفحات في الثانية. لكن الصفحة نفسها تأخذ 0.3 ثانية لتصل، فهي في الحقيقة صفحتان. وفي يوم سريع تصير أربعاً. أنت تحدد **الراحة**، لا السرعة.\n\n**الدلو** (token bucket) يحدد السرعة نفسها:\n\n- في الدلو قطع. تنزل فيه قطعة كل 0.2 ثانية، ولا يتسع إلا لعدد قليل.\n- كل طلب يأخذ قطعة. إن وجدها خرج فوراً، وإلا انتظر حتى تنزل.\n- وصلت الصفحة ببطء؟ نزلت القطعة في أثناء ذلك، فلا انتظار بعدها.\n\nفي المثال سعة الدلو 3: خرجت الثلاثة الأولى معاً، ثم واحد كل 0.05 ثانية. وهذه السعة هي كم طلباً تسمح به **دفعة واحدة**. مع موقع غريب اجعلها 1، فلا دفعات.\n\nولاحظ في الكود سطر `self.tokens -= 1`: يأخذ دوره قبل أن ينتظر، فيصير الرصيد سالباً، ومن يأتي بعده يحسب انتظاره من هناك. واستعملنا `time.monotonic()` لا `time.time()`، لأن ساعة الجهاز قد تُضبط إلى الوراء في منتصف الليل.',
        'A `time.sleep(0.2)` after each page looks like 5 pages a second. But the page itself takes 0.3 seconds to arrive, so in truth it is two. On a quick day it becomes four. You have set the **rest**, and not the speed.\n\nA **token bucket** sets the speed itself:\n\n- There are tokens in the bucket. A new one drops into it every 0.2 seconds, and it only holds a few.\n- Each request takes a token. If there is one, it leaves at once, and if not, it waits until the next one drops.\n- Was the page slow to arrive? The token has dropped in the meantime, and there is no wait after it.\n\nThe bucket in the example holds 3: the first three leave together, and then one every 0.05 seconds. What it holds is how many requests you allow **in one go**. With a site that you do not know, make that 1, and nothing comes in a burst.\n\nLook at the line `self.tokens -= 1` in the code: it takes its turn before it waits. The balance goes below zero, and whoever comes next counts from there. We use `time.monotonic()` and not `time.time()`, as the clock of a computer may be set back in the middle of the night.'),
      `import time


class Bucket:
    """At most \`rate\` requests a second, with a little store of \`most\` for a quick start."""

    def __init__(self, rate: float, most: int = 1) -> None:
        self.rate, self.most, self.tokens, self.last = rate, most, float(most), time.monotonic()

    def wait(self) -> float:
        """How long until it is my turn? Takes the turn, too."""
        now = time.monotonic()
        self.tokens = min(self.most, self.tokens + (now - self.last) * self.rate)
        self.last = now
        self.tokens -= 1                                           # below zero: somebody is ahead of me
        return max(0.0, -self.tokens / self.rate)


bucket, start = Bucket(rate=20, most=3), time.monotonic()
for n in range(1, 9):
    time.sleep(bucket.wait())
    print(n, f"{time.monotonic() - start:.2f} s")`,
      B('كان البرنامج ينام ثانية بعد كل صفحة. في يوم العروض صار الموقع بطيئاً: 4 ثوانٍ للصفحة. لم يكتمل الزحف قبل الصباح، فحذف أحدهم سطر النوم. وفي الليلة التالية عاد الموقع سريعاً، وذهب إليه 40 طلباً في الثانية.', 'A program slept for a second after each page. On the day of the sales the site was slow: 4 seconds for a page. The crawl was not done by the morning, and somebody took out the line with the sleep. The next night the site was quick again, and got 40 requests a second.'), { run: 1 }),
    L(B('حين يقول الموقع: على مهلك', 'When the site says: not so fast'),
      B('الحد الذي حسبته تخمين. والموقع هو الذي يعرف كم يتحمل الآن، وله كلمتان:\n\n- **`429`**: أنت سريع.\n- **`503`**: أنا متعب، منك أو من غيرك.\n\nوقد تأتي معهما ترويسة `Retry-After`: عدد ثوانٍ (`120`)، أو تاريخ (`Fri, 01 Jan 2027 03:00:00 GMT`). اقرأ الشكلين.\n\nوالقاعدة بعد أن تنتظر: **أبطئ دفعة واحدة، وأسرع قليلاً قليلاً.** خطأ واحد: نصف السرعة، فوراً. ونجاح طويل: زيادة صغيرة، ولا تتجاوز أبداً السرعة التي بدأت بها. انظر كيف تنزل الأرقام في المثال وكيف ترجع. من ينتظر ثم يعود بالسرعة نفسها سيُطلب منه الانتظار ثانية.\n\n**ومتى تتوقف؟** إن طلب ساعة، أو تكرر الخطأ أربع مرات لصفحة واحدة، فالموقع لا يريدك الآن. أغلق **مساره وحده**، واكتب ذلك في التقرير، وعد في الليلة التالية. بقية المتاجر لا ذنب لها.\n\nو`403` على كل شيء فجأة ليس عطلاً تعالجه بالإعادة، ولا باسم جديد. هذا جواب: توقف واسأل.',
        'The limit that you worked out is a guess. The site knows how much it can bear right now, and has two words for it:\n\n- **`429`**: you are too fast.\n- **`503`**: I am tired, of you or of somebody else.\n\nA header called `Retry-After` may come with them: a number of seconds (`120`), or a date (`Fri, 01 Jan 2027 03:00:00 GMT`). Read both forms.\n\nThe rule for the time after the wait: **slow down in one step, and speed up bit by bit.** One error: half the speed, at once. A long run of good answers: a small step up, and never above the speed that you began with. Watch in the example how the numbers fall and how they come back. Whoever waits and then returns at the same speed will be told to wait again.\n\n**And when do you stop?** If it asks for an hour, or the error comes four times for one page, the site does not want you now. Close **that lane only**, write it into the report, and come back the next night. The other shops have done nothing wrong.\n\nA sudden `403` for everything is no fault that goes away when you try again, or with a new name. It is an answer: stop, and ask.'),
      `best = rate = 8.0                                                                 # requests in a second
good = 0
answers = [200] * 3 + [429, 429] + [200] * 12 + [503] + [200] * 4                   # what the site says tonight
for status in answers:
    if status == 200:
        good += 1
        if good % 4 == 0 and rate < best:                                         # four good ones in a row: a little faster
            rate = min(best, rate * 1.25)
            print(f"200, for the {good}th time   -> {rate:.1f} a second")
    else:
        good, rate = 0, rate / 2                                                  # one bad one: half as fast, now
        print(f"{status}: wait, and then    -> {rate:.1f} a second")`,
      B('أعاد البرنامج كل طلب فاشل خمس مرات فوراً. حين تعب الموقع وصار نصف الطلبات يفشل، صار البرنامج يرسل ثلاثة أضعاف ما كان يرسله. ساعد في إسقاط الموقع وهو يظن أنه «يحاول».', 'A program sent each failed request again five times, at once. When the site grew tired and half of the requests failed, the program sent three times as many as before. It helped to bring the site down, and thought that it was “trying”.'), { run: 1 }),
    L(B('«هل تغيّرت؟» بدل «أرسلها»', '“Has it changed?” in place of “send it”'),
      B('أمس قرأت 5,000 صفحة. الليلة 4,850 منها كما هي. لا تستطيع أن تعرف ذلك دون أن تسأل، لكنك تستطيع أن تسأل **بثمن أقل**.\n\nمع الصفحة تأتي أحياناً ترويسة `ETag`: بصمة هذه النسخة. احفظها مع العنوان. وفي المرة القادمة أرسلها:\n\n- أنت: «أريد هذه الصفحة، **إلا إن كانت** `c8d03f8c780c`» (`If-None-Match`).\n- الموقع: `304`، وبلا صفحة. أو `200` ومعها الصفحة الجديدة وبصمتها.\n\nهذا **الطلب الشرطي** (conditional request). وبعض المواقع تعطي تاريخاً بدل البصمة: `Last-Modified`، وتعيده أنت في `If-Modified-Since`.\n\nماذا وفّرت؟ الحجم، وعمل القراءة عندك، وغالباً عمل الخادم. **ولم توفّر الطلب نفسه**: السؤال يأخذ دوره في الدلو كغيره. لتوفّر الطلب يجب أن تعرف أي صفحة لا تستحق السؤال الليلة، وهذا موضوع بعد بعد غد.\n\nوثلاثة تنبيهات: بعض المواقع لا ترسل بصمة. وبعضها يغيّرها كل مرة لأن في الصفحة ساعة أو إعلاناً. و`304` تعني أن الصفحة كما هي، لا أنك قرأتها جيداً أمس: إن أصلحت القارئ فأنت تحتاج إلى الصفحة المحفوظة.',
        'Yesterday you read 5,000 pages. Tonight 4,850 of them are as they were. You cannot know that without asking, but you can ask **for less**.\n\nA header called `ETag` sometimes comes with a page: the fingerprint of this version. Save it with the address, and send it along the next time:\n\n- You: “I want this page, **unless it is** `c8d03f8c780c`” (`If-None-Match`).\n- The site: `304`, and no page. Or a `200` with the new page and its new fingerprint.\n\nThis is a **conditional request**. Some sites give a date in place of a fingerprint: `Last-Modified`, and you return it as `If-Modified-Since`.\n\nWhat have you saved? The size, the reading on your side, and often work for the server. **You have not saved the request itself**: the question takes its turn in the bucket like any other. To save that, you have to know which page is not worth a question tonight. That comes on day 5.\n\nThree warnings: some sites send no fingerprint. Some have a new one each time, as there is a clock or an advertisement on the page. And a `304` means that the page is as it was, and not that you read it well yesterday: if you have repaired your reader, you need the page that you saved.'),
      `from door import knock
from polite import Caller

caller = Caller(knock("http://127.0.0.1:8401"))
first = caller.get("http://127.0.0.1:8401/product/7")
print(first.status, first.etag, len(first.html), "characters")

again = caller.get(first.url, etag=first.etag)                      # “send it only if it is not this one”
print(again.status, "the same:", again.same, len(again.html), "characters")

moved = Caller(knock("http://127.0.0.1:8402")).get("http://127.0.0.1:8402/p/7")
print(moved.status, moved.url)
print(caller.get("http://127.0.0.1:8401/cart").status, "<- robots.txt says no, and nothing was sent")`,
      B('أصلح المبرمج قارئ السعر، وشغّل الزحف، ولم يتغير شيء في الجدول. كل الصفحات أجابت `304`، والبرنامج يتخطى ما لم يتغير. بقي السعر الخاطئ أسبوعين، حتى حذف أحدهم ملف البصمات.', 'The programmer repaired the reader of the prices, ran the crawl, and nothing changed in the table. All pages had answered with `304`, and the program skipped what had not changed. The wrong prices stayed for two weeks, until somebody deleted the file with the fingerprints.'), { show: 1 }),
    L(B('ثمن الطلب الواحد', 'What a single request costs'),
      B('حين يكون عندك آلاف الطلبات، تظهر أشياء لا تراها مع عشرة:\n\n**1. التحويل طلبان.** ‏`requests` تتبع التحويل وحدها ولا تخبرك. فإن كان كل رابط في القائمة يحوّلك إلى عنوان آخر، ذهب إلى الموقع ضعف ما في حسابك، وتجاوزت حدّه وأنت تظن أنك مؤدب. لذلك في `polite.py`: ‏`allow_redirects=False`، وكل خطوة تأخذ دورها وتسأل `robots.txt` من جديد. ثم **احفظ العنوان الأخير**، وابدأ به في المرة القادمة.\n\n**2. الاتصال.** ‏`requests.get` تفتح اتصالاً جديداً كل مرة: تحية، ثم تشفير، ثم الطلب. و`Session` تفتحه مرة وتستعمله لكل صفحات الموقع. جلسة لكل مسار.\n\n**3. الضغط (gzip).** النص الذي يتكرر ينضغط جيداً: انظر إلى المثال. ‏`requests` تطلب الضغط وتفكّه وحدها. إن كتبت ترويسة `Accept-Encoding` بنفسك فقد تلغي ذلك.\n\n**4. ما لا تحتاجه.** أنت تطلب HTML فقط، بلا صور ولا خطوط. هذه ميزة على المتصفح (الأسبوع 33): صفحة واحدة فيه قد تكون مئة طلب.\n\n**5. المهلة رقمان:** ‏`timeout=(5, 30)`: خمس ثوانٍ لفتح الاتصال، وثلاثون بين كل قطعة والتي تليها. بلا مهلة، صفحة واحدة معلّقة توقف مسارها حتى الصباح.',
        'With thousands of requests, things show up that you do not see with ten:\n\n**1. A redirect is two requests.** `requests` follows a redirect on its own and does not tell you. If each link in a list sends you on to another address, the site gets twice what you have counted, and you are over its limit while you think you are polite. So `polite.py` has `allow_redirects=False`: each step takes its turn, and asks `robots.txt` again. Then **save the last address**, and begin with it the next time.\n\n**2. The connection.** `requests.get` opens a new connection each time: a greeting, the encryption, and then the request. A `Session` opens it once and uses it for all pages of the site. One session for each lane.\n\n**3. Compression (gzip).** Text that repeats itself gets very small: look at the example. `requests` asks for it and unpacks it on its own. If you write an `Accept-Encoding` header yourself, you may switch that off.\n\n**4. What you do not need.** You only ask for the HTML, without pictures and fonts. That is where you are ahead of a browser (week 33): one page in it may be a hundred requests.\n\n**5. A timeout has two numbers:** `timeout=(5, 30)`: five seconds to open the connection, and thirty between one piece and the next. Without it, a single page that hangs stops its lane until the morning.'),
      `import gzip

row = '<li class="card"><a href="/product/{0}">Honey Najd {0}</a><p class="price">SAR {0}.50</p></li>\\n'
page = "<ul>\\n" + "".join(row.format(n) for n in range(1, 301)) + "</ul>"
small = gzip.compress(page.encode())
print(f"the page: {len(page) / 1000:.1f} KB   as it travels: {len(small) / 1000:.1f} KB   {len(small) / len(page):.0%} of it")

pages, wait = 5_000, 0.2
for name, requests_each in [("straight to the page", 1), ("with a redirect each time", 2)]:
    print(f"{name:26} {pages * requests_each:6,} requests {pages * requests_each * wait / 60:4.0f} minutes")`,
      B('حدّ المتجر 10 طلبات في الثانية، والبرنامج مضبوط على 6. ومع ذلك جاء `429` كل ليلة. كل رابط كان من الشكل القديم `/p/123`، فيه تحويل. الموقع يرى 12، والبرنامج يعدّ 6.', 'The limit of the shop was 10 requests a second, and the program was set to 6. Even so there was a `429` each night. Each link had the old form `/p/123`, with a redirect. The site saw 12, and the program counted 6.'), { run: 1 })
  ],
  practice: [
    P('شغّل `lanes.py` على المتاجر الثلاثة، ومعها `http://127.0.0.1:8499`.', 'Run `lanes.py` with the three shops, and with `http://127.0.0.1:8499`.', 'المتجر الثالث نحو طلب في الثانية، والأولان نحو خمسة، والوقت كله هو وقت الأبطأ. وفي الآخر عدّ كل متجر: `too fast` و`forbidden` صفر.', 'The third shop gets about one request a second and the first two about five, and all of it takes as long as the slowest. At the end there is the count of each shop: `too fast` and `forbidden` are zero.'),
    P('في المثال الثاني اجعل `most=1`، ثم ضع `time.sleep(0.12)` بعد طلب واحد في الوسط.', 'In the second example, make it `most=1`, and then put a `time.sleep(0.12)` after one request in the middle.', 'الأول وحده يخرج عند الصفر. وبعد الطلب البطيء يخرج التالي فوراً، ولا يخرج اثنان معاً لأن الدلو لا يتسع إلا لقطعة.', 'Only the first leaves at zero. After the slow request the next one leaves at once, and there are never two together, as the bucket holds only a single token.'),
    P('شغّل المتاجر بحد أشد: غيّر `20` في سطر `SHOPS` من `shops.py` إلى `3`، ثم `lanes.py` ثانية.', 'Give the first shop a tighter limit: change the `20` in the `SHOPS` line of `shops.py` to `3`, and run `lanes.py` again.', 'ستجد `too fast` أكبر من صفر، والوقت أطول، والصفحات كلها وصلت: انتظر، ثم صار أبطأ. أعد الرقم بعد ذلك.', 'Now `too fast` is above zero and it takes longer, and still all pages came: it waited, and then went slower. Put the number back afterwards.'),
    P('في `polite.py` ضع `allow_redirects=True`، واطلب `/p/7` من المتجر الثاني، ثم انظر إلى `/_state`.', 'In `polite.py`, put `allow_redirects=True`, ask the second shop for `/p/7`, and then look at its `/_state`.', 'المتجر عدّ طلبين، و`caller.requests` يقول واحداً. هذا هو الفرق الذي يجلب `429`. أعد السطر كما كان.', 'The shop has counted two, and `caller.requests` says one. This is the difference that brings a `429`. Put the line back as it was.'),
    P('اطلب صفحة منتج، واحفظ `ETag`، ثم أوقف المتاجر وشغّلها مع `--day 9`، واطلبها بالبصمة نفسها.', 'Ask for the page of a product and save the `ETag`. Then stop the shops, start them with `--day 9`, and ask again with the same fingerprint.', 'جرّب مع `/product/10`: سعره يتحرك كثيراً، فتأتي `200` وبصمة جديدة. ومع `/product/1` و`/product/3` تأتي `304`: لم يتغير فيهما شيء منذ أسبوع.', 'Try it with `/product/10`, whose price moves often: a `200` comes, with a new fingerprint. With `/product/1` and `/product/3` it is a `304`: nothing on them has changed for a week.'),
    P('افتح أدوات المطور (F12) على موقع تعرفه، واختر الصفحة نفسها في Network، واقرأ ترويسات الرد.', 'Open the developer tools (F12) on a site that you know, pick the page itself in the tab Network, and read the headers of the answer.', 'ابحث عن `etag` و`last-modified` و`content-encoding`. وقارن الرقمين تحت Size: ما انتقل، وما صار بعد فك الضغط.', 'Look for `etag`, `last-modified` and `content-encoding`. Compare the two numbers for the size: what has travelled, and what it is once it is unpacked.')
  ],
  drills: [
    D(B('اكتب `lanes(urls)`: قاموس من الموقع إلى قائمة عناوينه، بترتيب ظهورها. الموقع هو المضيف بحروف صغيرة، بلا المنفذ، وبلا `www.` أو `m.` في أوله.', 'Write `lanes(urls)`: a dictionary from each site to the list of its addresses, in the order in which they come. The site is the host in small letters, without the port, and without a `www.` or an `m.` at its beginning.'),
      `from urllib.parse import urlsplit

def lanes(urls):
    found = {}
    for url in urls:
        found[urlsplit(url).netloc] = [url]
    return found`,
      { test: `urls = ["https://www.dune.example/1", "https://palm.example/1", "http://DUNE.example:8080/2", "https://m.dune.example/3", "https://mail.palm.example/"]
got = lanes(urls)
assert got == {"dune.example": [urls[0], urls[2], urls[3]], "palm.example": [urls[1]], "mail.palm.example": [urls[4]]}, got
assert list(got)[0] == "dune.example"
assert lanes([]) == {}
assert list(lanes(["https://wwwshop.example/"])) == ["wwwshop.example"]` },
      [B('`urlsplit(url).hostname` بحروف صغيرة وبلا منفذ.', '`urlsplit(url).hostname` is in small letters, and without the port.'), B('`removeprefix` تحذف من الأول فقط، و`setdefault(site, []).append(url)` تجمع.', '`removeprefix` only takes from the beginning, and `setdefault(site, []).append(url)` gathers.')],
      `from urllib.parse import urlsplit

def lanes(urls):
    found = {}
    for url in urls:
        site = urlsplit(url).hostname.removeprefix("www.").removeprefix("m.")
        found.setdefault(site, []).append(url)
    return found`),
    D(B('اكتب `turns(rate, most, arrivals)`: أوقات وصول الطلبات بالثواني، مرتبة. أعد متى يخرج كل طلب من دلو يبدأ ممتلئاً بعدد `most` من القطع وينزل فيه `rate` قطعة في الثانية. الطلبات تخرج بترتيب وصولها. قرّب إلى 3 خانات. لا تستعمل الساعة: الأوقات كلها معطاة.', 'Write `turns(rate, most, arrivals)`: the times at which requests arrive, in seconds and in order. Return when each leaves a bucket that begins full, with `most` tokens, and gets `rate` tokens a second. They leave in the order in which they came. Round to 3 places. Do not use the clock: all of the times are given.'),
      `def turns(rate, most, arrivals):
    out, last = [], -1 / rate
    for at in arrivals:
        last = max(at, last + 1 / rate)
        out.append(round(last, 3))
    return out`,
      { test: `assert turns(5, 1, [0, 0, 0]) == [0, 0.2, 0.4]
assert turns(5, 3, [0, 0, 0, 0, 0]) == [0, 0, 0, 0.2, 0.4], "a full bucket lets three go at once"
assert turns(5, 1, [0, 0.35, 0.36]) == [0, 0.35, 0.55]
assert turns(2, 2, [0, 0, 10, 10, 10]) == [0, 0, 10, 10, 10.5], "it never holds more than \`most\`"
assert turns(1, 1, []) == []` },
      [B('كما في `Bucket`: عند كل وصول أضف `(at - last) * rate`، ولا تتجاوز `most`، ثم اطرح 1.', 'As in `Bucket`: at each arrival add `(at - last) * rate`, but not above `most`, and then take 1 away.'), B('إن صار الرصيد سالباً فالانتظار `-tokens / rate`. واجعل `last = at`، لا وقت الخروج.', 'If the balance is below zero, the wait is `-tokens / rate`. Set `last = at`, and not the time at which it leaves.')],
      `def turns(rate, most, arrivals):
    out, tokens, last = [], float(most), 0.0
    for at in arrivals:
        tokens = min(most, tokens + (at - last) * rate) - 1
        last = at
        out.append(round(at + max(0.0, -tokens / rate), 3))
    return out`),
    D(B('اكتب `pace(answers, best)`: تبدأ السرعة عند `best`. كل `429` أو `503` ينصّفها فوراً ويصفّر العدّاد. وكل 10 أجوبة أخرى متتالية تضربها في 1.2، ولا تتجاوز `best`. ولا تنزل تحت 0.1. أعد السرعة في النهاية مقربة إلى 3 خانات.', 'Write `pace(answers, best)`: the speed begins at `best`. Each `429` or `503` halves it at once, and sets the count to zero. Each run of 10 other answers makes it 1.2 times as fast, but not above `best`. It never goes below 0.1. Return the speed at the end, rounded to 3 places.'),
      `def pace(answers, best):
    rate = best
    for status in answers:
        rate = rate / 2 if status == 429 else rate * 1.2
    return rate`,
      { test: `assert pace([200] * 100, 4) == 4, "never faster than the best"
assert pace([429], 4) == 2 and pace([503, 429], 4) == 1
assert pace([429] + [200] * 10, 4) == 2.4 and pace([429] + [200] * 9, 4) == 2
assert pace([429] + [200] * 9 + [503] + [200] * 9, 4) == 1, "the count begins again after an error"
assert pace([429] + [200, 404, 304] * 10, 4) == round(2 * 1.2 ** 3, 3), "a 404 is no sign of being tired"
assert pace([429] * 50, 4) == 0.1` },
      [B('عدّاد `good` يزيد مع كل جواب ليس 429 ولا 503.', 'A count `good` goes up with each answer that is no 429 and no 503.'), B('`max(0.1, rate / 2)` و`min(best, rate * 1.2)`', '`max(0.1, rate / 2)` and `min(best, rate * 1.2)`')],
      `def pace(answers, best):
    rate, good = best, 0
    for status in answers:
        if status in (429, 503):
            rate, good = max(0.1, rate / 2), 0
        else:
            good += 1
            if good % 10 == 0:
                rate = min(best, rate * 1.2)
    return round(rate, 3)`),
    D(B('اكتب `fetch(ask, url, saved)`: ‏`saved` قاموس من العنوان إلى `{"etag": …, "html": …}`، و`ask(url, etag)` تعيد `(status, etag, html)`. أرسل البصمة إن كانت محفوظة، وإلا نصاً فارغاً. مع `200` احفظ الجديد وأعد `(html, True)`. ومع `304` أعد `(المحفوظ, False)`. ومع غير ذلك أعد `(None, False)` ولا تمس المحفوظ.', 'Write `fetch(ask, url, saved)`: `saved` is a dictionary from an address to `{"etag": …, "html": …}`, and `ask(url, etag)` returns `(status, etag, html)`. Send the fingerprint if there is one, and else an empty text. With a `200`, save the new page and return `(html, True)`. With a `304`, return `(what was saved, False)`. With anything else, return `(None, False)` and leave alone what was saved.'),
      `def fetch(ask, url, saved):
    status, etag, html = ask(url, "")
    saved[url] = {"etag": etag, "html": html}
    return html, True`,
      { test: `sent = []
def ask(url, etag, now={"/a": ('"1"', "old")}):
    sent.append(etag)
    if url not in now:
        return 500, "", "<h1>Error</h1>"
    return (304, "", "") if etag == now[url][0] else (200, *now[url])
saved = {}
assert fetch(ask, "/a", saved) == ("old", True) and saved == {"/a": {"etag": '"1"', "html": "old"}}
assert fetch(ask, "/a", saved) == ("old", False) and sent == ["", '"1"'], sent
ask.__defaults__[0]["/a"] = ('"2"', "new")
assert fetch(ask, "/a", saved) == ("new", True) and saved["/a"] == {"etag": '"2"', "html": "new"}
del ask.__defaults__[0]["/a"]
assert fetch(ask, "/a", saved) == (None, False) and saved["/a"]["html"] == "new", "an error page is no new version"
assert fetch(ask, "/b", saved) == (None, False) and "/b" not in saved` },
      [B('`saved.get(url, {}).get("etag", "")`', '`saved.get(url, {}).get("etag", "")`'), B('ثلاثة طرق للخروج: 200، و304، وغيرهما.', 'There are three ways out: 200, 304, and the rest.')],
      `def fetch(ask, url, saved):
    status, etag, html = ask(url, saved.get(url, {}).get("etag", ""))
    if status == 200:
        saved[url] = {"etag": etag, "html": html}
        return html, True
    if status == 304 and url in saved:
        return saved[url]["html"], False
    return None, False`),
    D(B('اكتب `follow(ask, url, may, most=5)`: ‏`ask(url)` تعيد `(status, location)`. اتبع التحويلات (301، 302، 303، 307، 308) بنفسك، واسأل `may(url)` قبل **كل** طلب. أعد `(آخر عنوان، حالته، عدد الطلبات)`. عنوان غير مسموح: حالته 0 ولا يُطلب. و`location` قد يكون مساراً فقط. وإن بلغت `most` طلبات ولم تصل فالحالة 310.', 'Write `follow(ask, url, may, most=5)`: `ask(url)` returns `(status, location)`. Follow the redirects (301, 302, 303, 307, 308) yourself, and ask `may(url)` before **each** request. Return `(the last address, its status, the number of requests)`. An address that is not allowed has the status 0, and is not asked for. The `location` may be a path only. If you have made `most` requests and are not there yet, the status is 310.'),
      `def follow(ask, url, may, most=5):
    status, location = ask(url)
    while status == 301:
        url = location
        status, location = ask(url)
    return url, status, 1`,
      { test: `site = {"https://a.example/p/7": (301, "/item/7"), "https://a.example/item/7": (200, None), "https://a.example/old": (302, "https://a.example/account/login"),
        "https://a.example/x": (307, "/y"), "https://a.example/y": (308, "/x")}
asked = []
def ask(url):
    asked.append(url)
    return site.get(url, (404, None))
may = lambda url: url.startswith("https://a.example/") and "/account/" not in url
assert follow(ask, "https://a.example/p/7", may) == ("https://a.example/item/7", 200, 2)
assert follow(ask, "https://a.example/none", may) == ("https://a.example/none", 404, 1)
asked.clear()
assert follow(ask, "https://a.example/old", may) == ("https://a.example/account/login", 0, 1) and len(asked) == 1, asked
assert follow(ask, "https://a.example/account/me", may) == ("https://a.example/account/me", 0, 0)
got = follow(ask, "https://a.example/x", may, 4)
assert got[1:] == (310, 4), got` },
      [B('حلقة `for n in range(most)`، وفيها السؤال ثم الطلب.', 'A loop `for n in range(most)`: first the question, and then the request.'), B('`urljoin(url, location)` يقبل المسار والعنوان الكامل.', '`urljoin(url, location)` takes a path as well as a whole address.')],
      `from urllib.parse import urljoin

def follow(ask, url, may, most=5):
    for n in range(most):
        if not may(url):
            return url, 0, n
        status, location = ask(url)
        if status not in (301, 302, 303, 307, 308):
            return url, status, n + 1
        url = urljoin(url, location)
    return url, 310, most`)
  ],
  code: [
    C(B('`polite.py`: زائر واحد مؤدب لكل موقع', '`polite.py`: one polite visitor for each site'), `"""polite.py: one caller for each site. It waits for its turn, gives its name, slows down when it is asked to, and does not fetch again what has not changed."""
import time
from dataclasses import dataclass
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from urllib.parse import urljoin

import requests

from door import AGENT, Door


class Closed(Exception):
    """This site does not want us now. Leave it alone until the next run."""


class Bucket:
    """At most \`rate\` requests a second, with a small store of \`most\` for a quick start."""

    def __init__(self, rate: float, most: int = 1) -> None:
        self.rate, self.most, self.tokens, self.last = rate, most, float(most), time.monotonic()

    def wait(self) -> float:
        """Takes the next turn, and says how many seconds it is until then."""
        now = time.monotonic()
        self.tokens = min(self.most, self.tokens + (now - self.last) * self.rate) - 1
        self.last = now
        return max(0.0, -self.tokens / self.rate)


@dataclass
class Answer:
    url: str                                                       # where we were in the end, after the redirects
    status: int                                                    # 0: not sent: robots.txt says no, or it is another site
    html: str = ""
    etag: str = ""

    @property
    def same(self) -> bool:
        return self.status == 304


def seconds(text: str | None, usual: float) -> float:
    """Retry-After is a number of seconds, or a date."""
    try:
        return max(0.0, float(text))
    except (TypeError, ValueError):
        pass
    try:
        return max(0.0, (parsedate_to_datetime(text) - datetime.now(timezone.utc)).total_seconds())
    except (TypeError, ValueError):
        return usual


class Caller:
    def __init__(self, door: Door, patience: int = 4, longest: float = 60) -> None:
        self.door, self.patience, self.longest = door, patience, longest
        self.best = 1 / door.wait                                  # never faster than this
        self.bucket, self.good, self.requests = Bucket(self.best), 0, 0
        self.session = requests.Session()                          # one connection for all of the pages, and the name in each request
        self.session.headers["User-Agent"] = AGENT

    def get(self, url: str, etag: str = "") -> Answer:
        """One page. A redirect is one more request: it waits for its turn, and robots.txt is asked again."""
        for _ in range(5):
            if not self.door.may(url):
                return Answer(url, 0)
            answer = self._ask(url, etag)
            if answer.status_code not in (301, 302, 303, 307, 308):
                answer.encoding = answer.encoding if "charset" in answer.headers.get("Content-Type", "") else "utf-8"
                return Answer(url, answer.status_code, answer.text if answer.ok else "", answer.headers.get("ETag", ""))
            url = urljoin(url, answer.headers.get("Location", ""))
        return Answer(url, 310)                                    # round and round

    def _ask(self, url: str, etag: str) -> requests.Response:
        for attempt in range(1, self.patience + 1):
            time.sleep(self.bucket.wait())
            self.requests += 1
            try:
                answer = self.session.get(url, headers={"If-None-Match": etag} if etag else {}, timeout=(5, 30), allow_redirects=False)
            except (requests.ConnectionError, requests.Timeout) as error:
                pause, why = 2.0 ** attempt, type(error).__name__
            else:
                if answer.status_code != 429 and answer.status_code < 500:
                    self.good += 1
                    if self.good % 50 == 0:                        # it goes well: a little faster, up to the best
                        self.bucket.rate = min(self.best, self.bucket.rate * 1.2)
                    return answer
                pause, why = seconds(answer.headers.get("Retry-After"), 2.0 ** attempt), str(answer.status_code)
            self.good = 0
            self.bucket.rate /= 2                                  # it goes badly: half as fast, at once
            if pause > self.longest:
                raise Closed(f"{self.door.home} asks for {pause:.0f} seconds")
            if attempt < self.patience:
                time.sleep(pause)
        raise Closed(f"{self.door.home}: {why}, {self.patience} times")`, { show: 1 }),
    C(B('`lanes.py`: كل المتاجر معاً، وكل واحد بسرعته', '`lanes.py`: all of the shops at once, each at its own pace'), `"""lanes.py: the first pages of a few shops, all at the same time, and each at its own pace.        python lanes.py http://127.0.0.1:8401 …"""
import re
import sys
import time
from concurrent.futures import ThreadPoolExecutor

import requests

from door import knock
from polite import Caller, Closed


def lane(home: str, most: int = 15) -> str:
    """One site, one lane: here everything goes one after the other."""
    start, door = time.monotonic(), knock(home)
    if not door.open:
        return f"{home}  we do not know the rules, so we stay outside"
    caller, seen, todo = Caller(door), 0, [home + "/"]
    try:
        links = re.findall(r'href="(/(?:products|product|p|goods)[/?][^"#]+)"', caller.get(home + "/").html)
        if door.pages:
            links = door.pages
        todo += [link if link.startswith("http") else home + link for link in dict.fromkeys(links)]
        for url in todo[1:most]:
            seen += caller.get(url).status == 200
    except Closed as error:
        return f"{home}  closed: {error}"
    took = time.monotonic() - start
    return f"{home}  {seen} pages, {caller.requests} requests in {took:.1f} s: {caller.requests / took:.1f} a second"


if __name__ == "__main__":
    start = time.monotonic()
    with ThreadPoolExecutor(max_workers=8) as pool:                # as many lanes as there are sites, and never two for one site
        for line in pool.map(lane, dict.fromkeys(sys.argv[1:])):
            print(line)
    print(f"all together: {time.monotonic() - start:.1f} s")
    for home in dict.fromkeys(sys.argv[1:]):
        try:
            print(home, requests.get(home + "/_state", timeout=5).json()["counts"])
        except requests.RequestException:
            print(home, "nobody is there")`, { show: 1 })
  ],
  words: [
    W('polite crawling', 'زحف لا يشعر به الموقع: ببطء، وباسم، وبإذن', 'crawling that a site does not feel: slow, with a name, and allowed', 'Polite crawling is slower, and lasts for years.'),
    W('token bucket', 'دلو تنزل فيه قطعة كل فترة، وكل طلب يأخذ واحدة', 'a bucket that gets a token every so often, and each request takes one', 'The token bucket gives out five turns a second.'),
    W('per-domain limit', 'أقصى سرعة مع موقع واحد، مهما كثرت المواقع', 'the greatest speed for one site, however many sites there are', 'The per-domain limit is one request a second.'),
    W('conditional request', 'طلب يقول: أرسلها إن كانت غير التي عندي', 'a request that says: send it if it is not the one I have', 'The conditional request came back with a 304.'),
    W('etag', 'بصمة نسخة من الصفحة، يعطيها الموقع', 'the fingerprint of one version of a page, given by the site', 'We save the etag next to the address.'),
    W('gzip', 'ضغط النص قبل إرساله أو حفظه', 'making text small before it is sent or saved', 'With gzip the page is a tenth of its size.')
  ],
  read: [
    R('MDN: HTTP conditional requests', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Conditional_requests', '`ETag` و`If-None-Match` بالرسم. اقرأ حتى نهاية قسم «Cache update».', '`ETag` and `If-None-Match` with drawings. Read to the end of the section “Cache update”.'),
    R('MDN: Retry-After', 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After', 'صفحة قصيرة: الشكلان، ومع أي أجوبة تأتي.', 'A short page: the two forms, and the answers it comes with.')
  ],
  challenge: B('أضف إلى `lanes.py` سطراً لكل متجر: كم ثانية قضاها في انتظار الدور، وكم في انتظار الموقع. ثم قرر من الأرقام: أي متجر يستفيد من سرعة أعلى لو سُمح بها، وأي متجر لا تنفعه؟',
    'Add a line to `lanes.py` for each shop: how many seconds it spent waiting for its turn, and how many waiting for the site. Then decide from the numbers: which shop would gain from a higher speed if it were allowed, and for which would it make no difference?'),
  quiz: [
    Q(B('خمسون متجراً، وكل متجر يتحمل طلباً في الثانية. كيف تسرع دون أن تؤذي أحداً؟', 'Fifty shops, and each bears one request a second. How do you get faster without harming anybody?'), [B('مسار لكل متجر، وكلها معاً', 'A lane for each shop, all at once'), B('خمسون عاملاً على قائمة مختلطة', 'Fifty workers on one mixed list'), B('خمسة عمال لكل متجر في الليل', 'Five workers for each shop at night'), B('متجر واحد كل ليلة، بأقصى سرعة', 'One shop each night, at full speed')], B('كل متجر يرى طلباً واحداً في الثانية، وأنت ترسل خمسين. القائمة المختلطة قد تضع عشرين عاملاً عند متجر واحد.', 'Each shop sees one request a second, and you send fifty. With a mixed list, twenty workers may end up at a single shop.')),
    Q(B('ثلاثة برامج على خادم واحد، كل منها يرسل طلباً في الثانية إلى الموقع نفسه. ماذا يرى الموقع؟', 'Three programs on one server each send one request a second to the same site. What does the site see?'), [B('زائراً واحداً، بثلاثة طلبات', 'One visitor, with three requests'), B('ثلاثة زوار مؤدبين لا يعرف بعضهم بعضاً', 'Three polite visitors who do not know each other'), B('طلباً واحداً، لأن العنوان واحد', 'One request, as there is one address'), B('لا شيء، فالحد لكل برنامج', 'Nothing, as the limit is for a program')], B('الموقع يعدّ بالعنوان الذي يأتي منه الطلب. اجمع القراءة في برنامج واحد يعطي النتيجة للثلاثة.', 'A site counts by the address that the requests come from. Let one program do the reading, and give the result to all three.')),
    Q(B('ما عيب `time.sleep(1)` بعد كل صفحة؟', 'What is wrong with a `time.sleep(1)` after each page?'), [B('يحدد الراحة، لا السرعة', 'It sets the rest, not the speed'), B('يوقف البرامج الأخرى على الجهاز', 'It stops the other programs on the computer'), B('لا يعمل داخل حلقة طويلة', 'It does not work in a long loop'), B('يغيّر ساعة الجهاز قليلاً', 'It changes the clock of the computer')], B('الوقت بين طلبين = الراحة + زمن وصول الصفحة، وهذا يتغير. والدلو يحسب من بداية الطلب إلى بداية الذي بعده.', 'The time between two requests is the rest and the time a page takes to arrive, and that changes. A bucket counts from the start of one to the start of the next.')),
    Q(B('جاء `429` ومعه `Retry-After: 30`. انتظرت 30 ثانية. وبعدها؟', 'A `429` came with `Retry-After: 30`, and you have waited 30 seconds. And then?'), [B('أكمل بنصف السرعة', 'Go on at half the speed'), B('أكمل بالسرعة نفسها، فقد انتظرت', 'Go on at the same speed, as I have waited'), B('أسرع لأعوّض ما فات', 'Go faster, to make up for it'), B('أبدأ من الصفحة الأولى', 'Begin again at the first page')], B('السرعة هي التي أوقفتك. إن عدت بها فستقف ثانية بعد دقيقة. ثم ارفعها قليلاً قليلاً ما دام كل شيء بخير.', 'The speed was what stopped you. If you return with it, you will be stopped again in a minute. Then bring it up bit by bit, as long as all is well.')),
    Q(B('ماذا يوفّر جواب `304`؟', 'What does an answer of `304` save?'), [B('تنزيل الصفحة، لا الطلب', 'The download, but not the request'), B('الطلب نفسه ودوره في الدلو', 'The request itself, and its turn in the bucket'), B('كل شيء، فلا يصل إلى الموقع شيء', 'All of it, as nothing gets to the site'), B('لا شيء، فهو نوع من الأخطاء', 'Nothing, as it is a kind of error')], B('سألت، والموقع أجاب بسطر بدل صفحة. السؤال نفسه وصل إليه، ويُحسب عليك في حد السرعة.', 'You asked, and the site answered with a line in place of a page. The question did get there, and counts towards your limit.')),
    Q(B('أصلحت القارئ، وأعدت الزحف، فأجابت كل الصفحات `304`. كيف تصحح الجدول؟', 'You have repaired the reader and crawled again, and each page answered with `304`. How do you correct the table?'), [B('أقرأ الصفحات المحفوظة من جديد', 'Read the saved pages again'), B('أنتظر حتى تتغير كل الصفحات', 'Wait until all of the pages change'), B('أطلب من الموقع أن يغيّر بصماته', 'Ask the site to change its fingerprints'), B('الجدول صحيح، فلا شيء تغيّر', 'The table is right, as nothing has changed')], B('`304` تتكلم عن الصفحة، لا عن قراءتك لها. لذلك نحفظ الصفحة الأصلية أياماً، وموعدنا معها بعد غد.', 'A `304` is about the page, and not about how you read it. That is why we save the original page for some days: more on day 4.')),
    T(B('حد الموقع 10 طلبات في الثانية، وكل رابط عندك فيه تحويل واحد تتبعه `requests` وحدها. كم رابطاً في الثانية على الأكثر؟', 'The limit of a site is 10 requests a second, and each of your links has one redirect that `requests` follows on its own. How many links a second, at most?'), ['5'], B('كل رابط طلبان. واحفظ العنوان الأخير، فتصير عشرة في الليلة القادمة.', 'Each link is two requests. Save the last address, and tomorrow night it is ten.'), null, 'print(10 // 2)'),
    T(B('ما اسم الترويسة التي ترسل فيها البصمة المحفوظة؟', 'What is the name of the header in which you send the saved fingerprint?'), ['If-None-Match', 'If-None-Match:'], B('«إن لم تطابق أي واحدة من هذه، فأرسلها». أما `ETag` فهي ترويسة الرد.', '“If it matches none of these, send it.” `ETag` is the header of the answer.')),
    O(B('رتّب ما يفعله `Caller.get` لصفحة واحدة.', 'Put in order what `Caller.get` does for one page.'), [B('يسأل: هل `robots.txt` يسمح؟', 'It asks whether `robots.txt` allows it'), B('ينتظر دوره في الدلو', 'It waits for its turn in the bucket'), B('يرسل الطلب ومعه البصمة', 'It sends the request with the fingerprint'), B('إن جاء تحويل بدأ من الأول', 'If a redirect comes, it begins again from the top'), B('يعيد العنوان الأخير والصفحة', 'It returns the last address and the page')], B('التحويل يعود إلى السؤال الأول، لأن العنوان الجديد قد يكون ممنوعاً. والعنوان الأخير هو الذي يُحفظ.', 'A redirect goes back to the first question, as the new address may be forbidden. The last address is the one to save.'))
  ]
};
