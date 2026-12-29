// Python week 13, day 5 — Python with n8n and Telegram: calling a Webhook node, a small service that n8n calls, the bot API, a message worth sending, Python or n8n.
// Checked 2026-12-29 on Python 3.14 with requests 2.34.2, core.telegram.org (sendMessage, limits) and the notes measured for week 16 of the n8n track (n8n 2.42.5).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('بايثون مع n8n وTelegram', 'Python with n8n and Telegram'),
  goal: B('يسلم برنامجك نتيجته إلى n8n، ويناديه n8n عند الحاجة، ويرسل إلى هاتفك رسالة واحدة مفيدة، وتعرف أي عمل يناسب أي أداة.',
    'Have your program hand its result to n8n, let n8n call it when needed, send one useful message to your phone, and know which work suits which tool.'),
  learn: [
    L(B('من بايثون إلى n8n', 'From Python to n8n'),
      B('برنامجك حلل ملف المبيعات. والآن تريد صفاً في Google Sheets ورسالة إلى المدير. لا تكتب ذلك في بايثون: سلم النتيجة إلى n8n، وهو يوزعها.\n\nفي n8n: عقدة **Webhook** بالفعل POST. ولها رابطان:\n\n- **Test URL:** يعمل بعد أن تضغط Listen for test event، لتجربة واحدة.\n- **Production URL:** يعمل دائماً بعد نشر سير العمل.\n\nومن بايثون: `requests.post(url, json=data, timeout=15)`. وتجد البيانات في n8n داخل `$json.body`.\n\nثلاث عادات:\n\n1. **الرابط في `.env`**، لأن من يعرفه يستطيع أن يرسل إليه. وأضف مفتاحاً من Header Auth في العقدة، وترسله في عنوان.\n2. **أرسل رقماً مميزاً للتشغيل** (`run_id`)، فيتجاوز سير العمل المكرر.\n3. **أرسل الخلاصة لا الملف.** عشرة أرقام أفضل من خمسين ألف صف.\n\nوخادم التدريب يستقبل `/webhook/...`، فتجرب دون n8n. والكود نفسه يعمل مع الحقيقي عندما تغير الرابط.',
        'Your program worked through the sales file. Now you want a row in Google Sheets and a message to the manager. Do not write that in Python: hand the result to n8n, and it passes it on.\n\nIn n8n, a **Webhook** node with the method POST. It has two URLs:\n\n- **Test URL:** works after you press Listen for test event, for one trial.\n- **Production URL:** always works, once the workflow is published.\n\nFrom Python: `requests.post(url, json=data, timeout=15)`. In n8n you find the data in `$json.body`.\n\nThree habits:\n\n1. **The URL goes in `.env`**, as whoever knows it can send to it. Add a key with Header Auth in the node, and send it in a header.\n2. **Send a unique number for the run** (`run_id`), so that the workflow can skip a repeat.\n3. **Send the summary and not the file.** Ten numbers are better than fifty thousand rows.\n\nThe practice server takes `/webhook/...`, so you can try with no n8n. The same code works with the real one when you change the URL.'),
      `# first run shop_api.py in another window
import os
import requests

# in .env:  N8N_WEBHOOK=https://your-n8n.example.com/webhook/sales-report   and   N8N_KEY=...
URL = os.environ.get("N8N_WEBHOOK", "http://127.0.0.1:8100/webhook/sales-report")
KEY = os.environ.get("N8N_KEY", "demo-key")

def hand_over(result):
    r = requests.post(URL, json=result, headers={"X-Webhook-Key": KEY}, timeout=15)
    if r.status_code == 404:
        raise SystemExit("404: is the workflow published? A test URL works only while n8n is listening")
    r.raise_for_status()
    return r.status_code

result = {"run_id": "sales-2026-11", "month": "2026-11", "orders": 154, "revenue": 45210.5,
          "top_city": "Riyadh", "problems": 2}
print("n8n answered:", hand_over(result))

# prints
# n8n answered: 200`),
    L(B('من n8n إلى بايثون: خدمة صغيرة', 'From n8n to Python: a small service'),
      B('الاتجاه الآخر: سير عمل في n8n يحتاج إلى شيء تجيده بايثون، مثل استخراج نص من PDF.\n\nالطريق الذي يعمل على كل تركيب هو **خدمة صغيرة**: برنامج بايثون ينتظر، وعقدة HTTP Request تناديه. أما تشغيل بايثون داخل عقدة Code أو بعقدة Execute Command فيحتاج إلى إعداد على الخادم، وقد لا يسمح به.\n\nوالتصميم الذي يبقى سهلاً:\n\n1. **دالة نقية** `handle(payload)`: قاموس يدخل وقاموس يخرج، ولا تعرف شيئاً عن الشبكة. تختبرها بـ `assert`.\n2. **غلاف رقيق** يقرأ الجسم، ويناديها، ويعيد JSON.\n\nوالبيانات من الخارج، فافحصها، وأعد 422 مع السبب. وضع حداً أعلى لحجم القائمة.\n\nالمثال يجرب الدالة وحدها. والغلاف في القالب الأول تحت الدروس بالمكتبة المدمجة، وهو يكفي لجهازك. وللعمل الحقيقي تتعلم FastAPI في الأشهر القادمة.',
        'The other direction: a workflow in n8n needs something that Python is good at, such as taking the text out of a PDF.\n\nThe road that works on every install is a **small service**: a Python program waits, and an HTTP Request node calls it. Running Python inside the Code node or with an Execute Command node needs a setup on the server, and may not be allowed.\n\nThe design that stays easy:\n\n1. **A pure function** `handle(payload)`: a dictionary in and a dictionary out, knowing nothing of the network. You test it with an `assert`.\n2. **A thin wrapper** that reads the body, calls it and returns JSON.\n\nThe data comes from outside, so check it, and return a 422 with the reason. Set a limit on the length of the list.\n\nThe example tries the function by itself. The wrapper is in the first template below the lessons, with the built-in library, which is enough for your own computer. For real work you learn FastAPI in the coming months.'),
      `def handle(payload):
    """Returns (status, answer). In: {"orders": [{"city": ..., "total": ...}]}"""
    orders = payload.get("orders") if isinstance(payload, dict) else None
    if not isinstance(orders, list):
        return 422, {"error": "orders must be a list"}
    if len(orders) > 5000:
        return 422, {"error": "send at most 5000 orders at a time"}
    cities, skipped = {}, 0
    for o in orders:
        total = o.get("total") if isinstance(o, dict) else None
        if not isinstance(total, (int, float)) or isinstance(total, bool):
            skipped += 1
            continue
        city = str(o.get("city") or "unknown").strip().title()
        cities[city] = round(cities.get(city, 0) + total, 2)
    ranked = dict(sorted(cities.items(), key=lambda kv: -kv[1]))
    return 200, {"cities": ranked, "skipped": skipped}

print(handle({"orders": [{"city": "riyadh", "total": 100}, {"city": "Abha ", "total": 250.5},
                         {"city": "Riyadh", "total": 40}, {"total": "12"}]}))
print(handle({"orders": "none"}))
print(handle([]))`, null, { run: 1 }),
    L(B('رسالة إلى هاتفك من Telegram', 'A message to your phone through Telegram'),
      B('أسهل تنبيه مجاني:\n\n1. في Telegram افتح `@BotFather`، وأرسل `/newbot`، واختر اسماً. يعطيك **رمزاً** (token). مكانه `.env`.\n2. أرسل أي رسالة إلى البوت الجديد. البوت لا يستطيع أن يبدأ الكلام معك.\n3. افتح `getUpdates` لتعرف **رقم المحادثة** (`chat_id`).\n4. أرسل بـ `sendMessage`: `chat_id` و`text`.\n\nوما يجب أن تعرفه:\n\n- الرد فيه `ok`. وعند الخطأ `description` يقول السبب، ومع 429 تجد الانتظار في `parameters.retry_after`.\n- النص حتى **4096** حرفاً.\n- مع `parse_mode="HTML"` تعمل `<b>`، وعليك أن تهرب `<` و`>` و`&` في كل قيمة من الخارج.\n- رسالة في الثانية للمحادثة الواحدة.\n- **الرمز جزء من الرابط**، فرسالة أي خطأ من requests فيها الرمز كاملاً. لا تسجلها كما هي.\n\nوالمثال يرسل إلى خادم التدريب. وعندما تضع رمزك في `.env` وتحذف `TELEGRAM_BASE`، يصل إلى هاتفك.',
        'The easiest free alert:\n\n1. In Telegram open `@BotFather`, send `/newbot`, and choose a name. It gives you a **token**. Its place is `.env`.\n2. Send any message to the new bot. A bot cannot start a conversation with you.\n3. Open `getUpdates` to find the **number of the chat** (`chat_id`).\n4. Send with `sendMessage`: a `chat_id` and a `text`.\n\nWhat you need to know:\n\n- The response has an `ok`. On an error, `description` says why, and with a 429 the wait is in `parameters.retry_after`.\n- The text goes up to **4096** characters.\n- With `parse_mode="HTML"` a `<b>` works, and you must escape `<`, `>` and `&` in each value from outside.\n- One message a second for one chat.\n- **The token is a part of the URL**, so the message of any error from requests has the whole token in it. Do not log it as it is.\n\nThe example sends to the practice server. When you put your token in `.env` and drop `TELEGRAM_BASE`, it reaches your phone.'),
      `# first run shop_api.py in another window
import os
from html import escape
import requests

BASE = os.environ.get("TELEGRAM_BASE", "http://127.0.0.1:8100")     # the real one: https://api.telegram.org
TOKEN = os.environ.get("TELEGRAM_TOKEN", "123:demo")
CHAT = os.environ.get("TELEGRAM_CHAT", "42")

def notify(text):
    """True if the message went out. An alert that fails must not stop the work it reports on."""
    try:
        r = requests.post(f"{BASE}/bot{TOKEN}/sendMessage", timeout=10,
                          json={"chat_id": CHAT, "text": text[:4096], "parse_mode": "HTML"})
        data = r.json()
    except (requests.RequestException, ValueError) as e:
        print("telegram failed:", type(e).__name__)                 # not str(e): the URL has the token
        return False
    if not data.get("ok"):
        print("telegram refused:", data.get("description"))
    return bool(data.get("ok"))

customer = "Pens <&> Co"
print(notify(f"<b>New order</b> from {escape(customer)}: 575.00 SAR"))
BASE = "http://127.0.0.1:8199"                                      # nobody is there
print(notify("test"))

# prints
# True
# telegram failed: ConnectionError
# False`),
    L(B('رسالة تستحق أن تُقرأ', 'A message worth reading'),
      B('بوت يرسل خمسين رسالة في اليوم يُكتم صوته في الأسبوع الأول، ثم لا يرى أحد الرسالة المهمة.\n\nقبل أن ترسل، اسأل: **ماذا سيفعل من يقرأ؟** إذا كان الجواب «لا شيء» فمكانها السجل.\n\n- **اجمع.** رسالة واحدة فيها عشرة أسطر، لا عشر رسائل.\n- **ابدأ بالنتيجة:** `3 products are out of stock`، لا `Report of the stock check job`.\n- **لا تكرر.** المشكلة نفسها كل ساعة؟ أرسل عند ظهورها، وعند انتهائها.\n- **قل من أين وماذا تفعل:** اسم البرنامج، ورابط أو أمر.\n- **النجاح صامت** أو مرة في اليوم. لكن رسالة يومية قصيرة «كل شيء سليم» مفيدة، لأن غيابها يخبرك أن البرنامج نفسه توقف.\n\nالمثال يقارن مشاكل الآن بمشاكل المرة السابقة، ويرسل الفرق فقط.',
        'A bot that sends fifty messages a day is muted in its first week, and then nobody sees the one that matters.\n\nBefore you send, ask: **what will the reader do?** If the answer is “nothing”, its place is the log.\n\n- **Group.** One message with ten lines, not ten messages.\n- **Start with the result:** `3 products are out of stock`, and not `Report of the stock check job`.\n- **Do not repeat.** The same problem each hour? Send when it appears and when it ends.\n- **Say where it comes from and what to do:** the name of the program, and a link or a command.\n- **Success is silent**, or once a day. But a short daily “all is well” is useful, as its absence tells you that the program itself has stopped.\n\nThe example compares the problems of now with those of the last time, and sends only the difference.'),
      `def message(now, before, limit=5):
    """now and before: {product: stock}. Returns the text, or None if there is nothing to say."""
    new = {p: n for p, n in now.items() if p not in before}
    solved = [p for p in before if p not in now]
    if not new and not solved:
        return None
    lines = []
    if new:
        lines.append(f"{len(new)} product{'s' * (len(new) > 1)} low in stock")
        lines += [f"- {p}: {n} left" for p, n in sorted(new.items(), key=lambda kv: kv[1])[:limit]]
        if len(new) > limit:
            lines.append(f"... and {len(new) - limit} more")
    if solved:
        lines.append("back in stock: " + ", ".join(sorted(solved)))
    lines.append("run: python stock.py --list")
    return "\\n".join(lines)

monday = {"Black ink": 2, "Bag": 0}
print(message(monday, {}))
print("--- an hour later:", message(monday, monday))
print("--- tuesday")
print(message({"Bag": 0, "Pen": 4}, monday))`, null, { run: 1 }),
    L(B('بايثون أم n8n؟', 'Python or n8n?'),
      B('تعرف الأداتين الآن. والسؤال ليس أيهما أفضل، بل أيهما **أرخص في الصيانة** لهذا العمل:\n\n| العمل | الأنسب |\n|---|---|\n| وصل خدمات لها عقد جاهزة | n8n |\n| انتظار حدث: نموذج، رسالة، موعد | n8n |\n| سير عمل يعدله زميل لا يبرمج | n8n |\n| تنظيف ملف فيه خمسون ألف صف | بايثون |\n| PDF وصور وExcel منسق | بايثون |\n| حساب معقد يحتاج إلى اختبارات | بايثون |\n| منطق فيه عشرة شروط متداخلة | بايثون |\n\nوأكثر المشاريع تستعمل الاثنين: **n8n يعرف متى ولمن، وبايثون تعرف كيف.** والحد بينهما JSON قصير وواضح.\n\nوعلامتان على أن الحد في المكان الخاطئ: سير عمل فيه خمس عقد Code طويلة متتالية (انقلها إلى بايثون)، أو برنامج بايثون نصفه تسجيل دخول إلى خدمات (انقله إلى n8n).',
        'Now you know both tools. The question is not which one is better, but which is **cheaper to look after** for this work:\n\n| The work | The better fit |\n|---|---|\n| joining services that have ready nodes | n8n |\n| waiting for an event: a form, a message, a time | n8n |\n| a workflow that a colleague edits without programming | n8n |\n| cleaning a file of fifty thousand rows | Python |\n| PDF, images and formatted Excel | Python |\n| a hard calculation that needs tests | Python |\n| logic with ten conditions inside each other | Python |\n\nMost projects use both: **n8n knows when and for whom, and Python knows how.** The line between them is a short and clear JSON.\n\nTwo signs that the line is in the wrong place: a workflow with five long Code nodes in a row (move them to Python), or a Python program half of which is signing in to services (move that to n8n).'),
      `jobs = [
    ("new form entry -> a row in Sheets and a mail", {"event": True, "services": 3, "rows": 1, "rules": 1}),
    ("clean the monthly export of 50,000 rows",      {"event": False, "services": 0, "rows": 50_000, "rules": 12}),
    ("PDF arrives by mail -> read it -> CRM",         {"event": True, "services": 2, "rows": 1, "rules": 9, "files": True}),
    ("rename 300 photos on my computer",             {"event": False, "services": 0, "rows": 300, "rules": 2, "files": True}),
]

def advise(job):
    n8n = job["event"] or job["services"] >= 2
    python = job["rows"] > 5000 or job["rules"] > 5 or job.get("files", False)
    if n8n and python:
        return "both: n8n calls a Python service"
    return "n8n" if n8n else "Python"

for name, job in jobs:
    print(f"{name:<48}{advise(job)}")`, null, { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول وراقب نافذة `shop_api.py`.', 'Run the first example and watch the window of `shop_api.py`.', 'يظهر `received:` ومعه البيانات التي سيراها n8n في `$json.body`.', '`received:` shows, with the data that n8n will see in `$json.body`.'),
    P('إذا كان عندك n8n، فأنشئ عقدة Webhook وأرسل إلى Test URL.', 'If you have n8n, make a Webhook node and send to its Test URL.', 'اضغط Listen أولاً. والمحاولة الثانية دون ضغط ترد 404.', 'Press Listen first. A second try without pressing it answers 404.'),
    P('أنشئ بوتاً وأرسل رسالة إلى نفسك.', 'Make a bot and send yourself a message.', 'إذا رأيت `chat not found` فأنت لم تكتب إلى البوت أولاً، أو الرقم خاطئ.', 'If you see `chat not found`, you did not write to the bot first, or the number is wrong.'),
    P('أرسل النص `5 < 7` مع `parse_mode="HTML"` دون `escape`.', 'Send the text `5 < 7` with `parse_mode="HTML"` and no `escape`.', 'البوت الحقيقي يرفضها ويقول إنه لم يفهم الوسوم. مع `escape` تصل.', 'The real bot refuses it and says that it could not read the tags. With `escape` it arrives.'),
    P('خذ آخر عشر رسائل تلقائية وصلتك، واسأل عن كل واحدة: ماذا فعلت بعدها؟', 'Take the last ten automatic messages that you got, and ask of each: what did I do after it?', 'ما لم تفعل بعده شيئاً كان يجب أن يبقى في السجل.', 'What you did nothing about should have stayed in the log.'),
    P('ارسم مشروعاً من عملك في جدول: أي جزء لـ n8n وأي جزء لبايثون؟', 'Put a project of your own in a table: which part for n8n, and which for Python?', 'اكتب شكل JSON الذي يمر بينهما. إذا كان طويلاً فالحد في المكان الخاطئ.', 'Write the form of the JSON that passes between them. If it is long, the line is in the wrong place.')
  ],
  drills: [
    D(B('اكتب `split_message(text, limit=4096)`: قسم نصاً طويلاً إلى رسائل لا تزيد واحدة على الحد، عند نهايات الأسطر. وسطر أطول من الحد يُقطع. ولا رسالة فارغة.', 'Write `split_message(text, limit=4096)`: cut a long text into messages that are not above the limit, at the ends of lines. A line above the limit is cut. No message is empty.'),
      'def split_message(text, limit=4096):\n    return [text[:limit]]\n', { test: 'assert split_message("ab\\ncd\\nef", 5) == ["ab\\ncd", "ef"], str(split_message("ab\\ncd\\nef", 5))\nassert split_message("abcdefgh\\nxy", 3) == ["abc", "def", "gh", "xy"], str(split_message("abcdefgh\\nxy", 3))\nassert split_message("") == [] and split_message("hi") == ["hi"]\nlong = "\\n".join(f"line {n}" for n in range(3000))\nparts = split_message(long)\nassert all(0 < len(p) <= 4096 for p in parts) and "\\n".join(parts) == long' },
      [B('قطع كل سطر أولاً إلى قطع لا تزيد على الحد.', 'First cut each line into pieces that are not above the limit.'), B('أضف القطعة إلى آخر رسالة إذا كان الطول مع `"\\n"` ضمن الحد. والسطر المقطوع لا تُجمع قطعه.', 'Add a piece to the last message if the length with a `"\\n"` is within the limit. The pieces of a cut line are not joined again.')],
      'def split_message(text, limit=4096):\n    parts = []\n    for line in text.split("\\n") if text else []:\n        if parts and len(parts[-1]) + 1 + len(line) <= limit:\n            parts[-1] += "\\n" + line\n        else:\n            parts += [line[i:i + limit] for i in range(0, len(line), limit)] or [""]\n    return [p for p in parts if p]\n'),
    D(B('اكتب `handle(payload)` لخدمة يناديها n8n: `{"text": "..."}`. أعد `(200, {"emails": [...], "phones": [...]})` دون تكرار وبترتيب الظهور. الجوال `05` وبعده ثمانية أرقام. وإذا لم يكن `text` نصاً أو كان أطول من 10000 فأعد `(422, {"error": ...})`.', 'Write `handle(payload)` for a service that n8n calls: `{"text": "..."}`. Return `(200, {"emails": [...], "phones": [...]})` with no repeats, in the order they appear. A mobile is `05` and eight digits. If `text` is not a text or is above 10000 characters, return `(422, {"error": ...})`.'),
      'def handle(payload):\n    return 200, {"emails": [], "phones": []}\n', { test: 's, a = handle({"text": "Sara 0551234567, sara@example.com. Again: sara@example.com or omar.k@shop.example.com / 0509876543 and 05512345678"})\nassert s == 200 and a == {"emails": ["sara@example.com", "omar.k@shop.example.com"], "phones": ["0551234567", "0509876543"]}, str(a)\nassert handle({"text": ""}) == (200, {"emails": [], "phones": []})\nfor bad in ({}, {"text": 5}, [], None, {"text": "a" * 10001}):\n    s, a = handle(bad)\n    assert s == 422 and a["error"], str(bad)[:30]' },
      [B('`payload.get("text") if isinstance(payload, dict) else None`', '`payload.get("text") if isinstance(payload, dict) else None`'), B('الجوال: `\\b05\\d{8}\\b`. والبريد لا ينتهي بنقطة: `[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+`.', 'The mobile: `\\b05\\d{8}\\b`. An email does not end with a dot: `[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+`.')],
      'import re\n\ndef handle(payload):\n    text = payload.get("text") if isinstance(payload, dict) else None\n    if not isinstance(text, str):\n        return 422, {"error": "text must be a string"}\n    if len(text) > 10000:\n        return 422, {"error": "text is longer than 10000 characters"}\n    emails = re.findall(r"[\\w.+-]+@[\\w-]+(?:\\.[\\w-]+)+", text)\n    phones = re.findall(r"\\b05\\d{8}\\b", text)\n    return 200, {"emails": list(dict.fromkeys(emails)), "phones": list(dict.fromkeys(phones))}\n'),
    D(B('اكتب `safe_error(error, *secrets)`: نص الخطأ للسجل، وكل سر فيه يصبح `***`. الأسرار الفارغة لا تُستبدل. وأطول سر أولاً، لأن واحداً قد يكون جزءاً من آخر.', 'Write `safe_error(error, *secrets)`: the text of the error for the log, with each secret turned into `***`. Empty secrets are not replaced. Take the longest first, as one may be a part of another.'),
      'def safe_error(error, *secrets):\n    return str(error)\n', { test: 'e = ValueError("404 for url: https://api.telegram.org/bot123:ABC/sendMessage")\nassert safe_error(e, "123:ABC") == "404 for url: https://api.telegram.org/bot***/sendMessage", safe_error(e, "123:ABC")\nassert safe_error("key=abcdef", "abc", "abcdef") == "key=***"\nassert safe_error("plain", "", None) == "plain"' },
      [B('`sorted(filter(None, secrets), key=len, reverse=True)`', '`sorted(filter(None, secrets), key=len, reverse=True)`'), B('`text.replace(secret, "***")` في حلقة.', '`text.replace(secret, "***")` in a loop.')],
      'def safe_error(error, *secrets):\n    text = str(error)\n    for secret in sorted(filter(None, secrets), key=len, reverse=True):\n        text = text.replace(secret, "***")\n    return text\n'),
    D(B('اكتب `alerts(now, before)`: مجموعتان من أسماء المشاكل. أعد قائمة رسائل: `NEW: a, b` ثم `SOLVED: c`، بترتيب أبجدي، ولا رسالة لما لم يتغير.', 'Write `alerts(now, before)`: two sets of names of problems. Return a list of messages: `NEW: a, b` and then `SOLVED: c`, in alphabetical order, with no message for what did not change.'),
      'def alerts(now, before):\n    return [f"NEW: {p}" for p in now]\n', { test: 'assert alerts({"disk", "api", "mail"}, {"mail", "db"}) == ["NEW: api, disk", "SOLVED: db"], str(alerts({"disk", "api", "mail"}, {"mail", "db"}))\nassert alerts({"a"}, {"a"}) == []\nassert alerts(set(), {"b", "a"}) == ["SOLVED: a, b"]' },
      [B('`now - before` هو الجديد، و`before - now` هو المنتهي.', '`now - before` is what is new, and `before - now` what ended.'), B('أضف الرسالة فقط إذا كانت المجموعة غير فارغة.', 'Add a message only if the set is not empty.')],
      'def alerts(now, before):\n    out = []\n    for word, names in (("NEW", now - before), ("SOLVED", before - now)):\n        if names:\n            out.append(f"{word}: {\', \'.join(sorted(names))}")\n    return out\n'),
    D(B('اكتب `telegram_result(status, data)`: رد البوت. أعد `("ok", 0)`، أو `("wait", الثواني)` مع 429 من `parameters.retry_after` (وإن غابت فـ 5)، أو `("fix", description)` لغيرهما.', 'Write `telegram_result(status, data)`: the answer of a bot. Return `("ok", 0)`, or `("wait", seconds)` with a 429, from `parameters.retry_after` (5 if it is missing), or `("fix", description)` for anything else.'),
      'def telegram_result(status, data):\n    return "ok", 0\n', { test: 'assert telegram_result(200, {"ok": True, "result": {}}) == ("ok", 0)\nassert telegram_result(429, {"ok": False, "description": "Too Many Requests", "parameters": {"retry_after": 17}}) == ("wait", 17)\nassert telegram_result(429, {"ok": False}) == ("wait", 5)\nassert telegram_result(400, {"ok": False, "description": "chat not found"}) == ("fix", "chat not found")\nassert telegram_result(502, {}) == ("fix", "status 502")' },
      [B('`data.get("parameters", {}).get("retry_after", 5)`', '`data.get("parameters", {}).get("retry_after", 5)`'), B('إذا غابت `description` فأعد `status 502`.', 'If there is no `description`, return `status 502`.')],
      'def telegram_result(status, data):\n    if data.get("ok"):\n        return "ok", 0\n    if status == 429:\n        return "wait", data.get("parameters", {}).get("retry_after", 5)\n    return "fix", data.get("description", f"status {status}")\n')
  ],
  code: [
    C(B('خدمة صغيرة يناديها n8n على جهازك: احفظها باسم service.py', 'A small service for n8n to call on your computer: save it as service.py'),
      `"""python service.py   then in n8n: HTTP Request, POST http://127.0.0.1:8200/cities with a JSON body
(n8n in Docker Desktop: host.docker.internal in place of 127.0.0.1)"""
import json
import os
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

KEY = os.environ.get("SERVICE_KEY", "demo-key")          # n8n sends it in the header X-Service-Key

def cities(payload):
    orders = payload.get("orders") if isinstance(payload, dict) else None
    if not isinstance(orders, list) or len(orders) > 5000:
        return 422, {"error": "orders must be a list of at most 5000"}
    totals = {}
    for o in orders:
        totals[o["city"]] = totals.get(o["city"], 0) + o["total"]
    return 200, {"cities": totals}

ROUTES = {"/cities": cities}                             # add your own functions here

class Service(BaseHTTPRequestHandler):
    def do_POST(self):
        try:
            size = int(self.headers.get("Content-Length", 0))
            if self.headers.get("X-Service-Key") != KEY:
                status, answer = 401, {"error": "wrong key"}
            elif self.path not in ROUTES:
                status, answer = 404, {"error": "no such address"}
            elif size > 2_000_000:
                status, answer = 413, {"error": "too big"}
            else:
                status, answer = ROUTES[self.path](json.loads(self.rfile.read(size)))
        except (ValueError, KeyError, TypeError) as e:
            status, answer = 400, {"error": f"bad data: {type(e).__name__}"}
        body = json.dumps(answer, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

if __name__ == "__main__":
    print("listening on http://127.0.0.1:8200 — stop with Ctrl+C")
    ThreadingHTTPServer(("127.0.0.1", 8200), Service).serve_forever()`, { show: 1 }),
    C(B('أخبرني إذا فشل البرنامج', 'Tell me if the program fails'),
      `import traceback

def run_and_report(name, work, notify, secrets=()):
    """Runs work(). On a failure sends one short message, and still ends with an error code."""
    try:
        work()
        return 0
    except Exception as e:                                  # the one place where catching all is right
        where = traceback.extract_tb(e.__traceback__)[-1]
        text = f"{name} failed: {type(e).__name__}: {e}\\nat {where.name}, line {where.lineno}"
        for secret in secrets:
            text = text.replace(secret, "***")
        try:
            notify(text[:1000])
        except Exception as second:                         # a broken alert must not hide the first error
            print("the alert failed too:", type(second).__name__)
        return 1

# ---- try it with a job that breaks, and print in place of Telegram ----
def job():
    prices = {"Pen": 5}
    return prices["Bag"]

print("exit code", run_and_report("night-report", job, print))
def broken_job():
    raise ConnectionError("no answer from https://api.example.com/bot123:ABC/x")
print("exit code", run_and_report("night-report", broken_job, print, secrets=["123:ABC"]))
# in a real program: sys.exit(run_and_report("night-report", main, notify, [TOKEN]))`)
  ],
  words: [
    W('Webhook node', 'عقدة في n8n تنتظر طلباً من الخارج', 'a node of n8n that waits for a request from outside', '$json.body'),
    W('payload', 'البيانات التي يحملها الطلب', 'the data that a request carries', '{"run_id": "sales-2026-11"}'),
    W('BotFather', 'بوت Telegram الذي تنشئ منه بوتاتك وتأخذ رمزها', 'the Telegram bot where you make your own bots and get their token', '/newbot'),
    W('chat id', 'رقم المحادثة التي يكتب فيها البوت', 'the number of the chat that a bot writes to', '"chat_id": 42'),
    W('noisy alert', 'تنبيه يتكرر ولا يحتاج إلى فعل', 'an alert that repeats and needs no action', 'the same message each hour'),
    W('thin wrapper', 'طبقة رقيقة حول دالة نقية', 'a thin layer around a pure function', 'handle(json.loads(body))')
  ],
  read: [
    R('Telegram Bot API: sendMessage', 'https://core.telegram.org/bots/api#sendmessage', 'كل خيار، ثم اقرأ HTML style في الصفحة نفسها.', 'Each option; then read HTML style on the same page.'),
    R('n8n: Webhook node', 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/', 'الرابطان، وطرق التحقق، وما الذي ترد به.', 'The two URLs, the ways to authenticate, and what it answers with.')
  ],
  challenge: B('اكتب `watch_price.py`: يسأل خادم التدريب عن سعر منتج كل دقيقة، ويرسل رسالة عند أول تغير فقط وعند عودته. غيّر السعر في `shop_api.py` وشغّله من جديد لتجرب. ثم اجعل n8n يناديه بدلاً من الحلقة.',
    'Write `watch_price.py`: it asks the practice server for the price of a product each minute, and sends a message only at the first change and when it goes back. Change the price in `shop_api.py` and restart it to try. Then have n8n call it in place of the loop.'),
  quiz: [
    Q(B('أرسلت إلى رابط n8n وجاء 404، والرابط منسوخ من العقدة. ما السبب الأقرب؟', 'You sent to an n8n URL copied from the node, and got a 404. What is the likely cause?'), [B('رابط تجربة و n8n لا ينتظر', 'A test URL, and n8n is not listening'), B('البيانات أكبر من الحد المسموح به', 'The data is above the allowed size'), B('بايثون لا تستطيع مناداة n8n', 'Python cannot call n8n'), B('نسيت `timeout` في الطلب', 'You forgot the `timeout`')], B('رابط التجربة يعمل بعد Listen مرة واحدة. ورابط الإنتاج يعمل بعد النشر.', 'A test URL works once after Listen. A production URL works after publishing.')),
    T(B('أين تجد في عقدة Webhook البيانات التي أرسلتها بـ `json=`؟ اكتب التعبير.', 'Where in the Webhook node do you find the data that you sent with `json=`? Write the expression.'), ['$json.body', '{{ $json.body }}', '{{$json.body}}', 'json.body', 'body'], B('ومعها `headers` و`query` في المكان نفسه.', 'Next to it are `headers` and `query`, in the same place.')),
    Q(B('أي طريقة لتشغيل بايثون من n8n تعمل على كل تركيب؟', 'Which way to run Python from n8n works on every install?'), [B('خدمة يناديها HTTP Request', 'A service called by HTTP Request'), B('بايثون داخل عقدة Code مباشرة', 'Python straight in the Code node'), B('عقدة Execute Command', 'The Execute Command node'), B('لصق الكود في عقدة Webhook', 'Pasting the code in a Webhook node')], B('الطريقتان الأخريان تحتاجان إلى إعداد من مدير الخادم.', 'The two other ways need a setup by whoever runs the server.')),
    Q(B('لماذا لا تسجل نص خطأ requests كما هو مع Telegram؟', 'Why do you not log the text of a requests error as it is, with Telegram?'), [B('فيه رمز البوت', 'It has the bot token'), B('فيه حروف عربية', 'It has Arabic letters'), B('طوله أكثر من 4096', 'It is over 4096 long'), B('يوقف البرنامج', 'It stops the program')], B('الرمز جزء من الرابط، ورسالة الخطأ تعرض الرابط كاملاً.', 'The token is a part of the URL, and the error message shows the whole URL.')),
    T(B('ما أكبر عدد حروف في رسالة Telegram واحدة؟', 'What is the largest number of characters in one Telegram message?'), ['4096', '4,096'], B('الأطول منها يُرفض، فقسمه عند نهايات الأسطر.', 'Anything longer is refused, so cut it at the ends of lines.')),
    Q(B('القرص ممتلئ منذ ثلاثة أيام، والبرنامج يفحص كل ساعة. كم رسالة ترسل؟', 'The disk has been full for three days, and the program checks each hour. How many messages do you send?'), [B('واحدة عند ظهورها', 'One, when it appears'), B('واحدة كل ساعة', 'One each hour of them'), B('72 مجمعة في ملف', '72, in one file'), B('لا شيء أبداً', 'None at all')], B('ثم واحدة عند انتهائها. التكرار يعلم الناس أن يتجاهلوا الرسائل.', 'Then one when it ends. Repeating teaches people to ignore the messages.')),
    Q(B('أي عمل يناسب بايثون أكثر من n8n؟', 'Which work suits Python more than n8n?'), [B('تنظيف ملف فيه 50 ألف صف', 'Cleaning a file of 50,000 rows'), B('إرسال بريد عند وصول نموذج جديد', 'Sending a mail when a form comes'), B('نقل صف من Sheets إلى CRM', 'Moving a row from Sheets to a CRM'), B('تذكير يومي في السابعة', 'A daily reminder at seven')], B('الثلاثة الأخرى أحداث ووصل خدمات، وهذا ما يجيده n8n.', 'The other three are events and joining services, which n8n is good at.')),
    Q(B('لماذا تجعل `handle` دالة نقية وحولها غلاف؟', 'Why do you make `handle` a pure function with a wrapper around it?'), [B('لتختبرها دون خادم', 'To test it with no server'), B('لأن n8n يطلب هذا الاسم بالذات', 'n8n asks for that very name'), B('ليصبح الرد أصغر حجماً', 'To make the response smaller'), B('لتعمل دون بايثون', 'To make it work with no Python')], B('وإذا انتقلت إلى FastAPI يتغير الغلاف وحده.', 'And if you move to FastAPI, only the wrapper changes.')),
    O(B('رتّب إعداد تنبيه Telegram من البداية.', 'Put in order the setting up of a Telegram alert.'), [B('أنشئ البوت عند `@BotFather`', 'Make the bot with `@BotFather`'), B('ضع الرمز في `.env`', 'Put the token in `.env`'), B('اكتب إلى البوت من هاتفك', 'Write to the bot from your phone'), B('خذ رقم المحادثة من `getUpdates`', 'Take the chat number from `getUpdates`'), B('أرسل بـ `sendMessage`', 'Send with `sendMessage`')], B('دون رسالة منك أولاً لا يظهر رقم المحادثة، ولا يستطيع البوت أن يكتب إليك.', 'With no message from you first, the chat number does not show and the bot cannot write to you.'))
  ]
};
