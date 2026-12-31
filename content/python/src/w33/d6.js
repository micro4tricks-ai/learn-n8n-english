// Python week 33, day 6 — review of the week, the project (a robot that brings the orders of twelve nights into the portal of a supplier, each of them once), test bank for the week.
// Checked 2026-12-31 with Python 3.14.10 and Playwright 1.63.0 (Microsoft Edge): 71 tests, 47 changes on purpose, 11 wrong robots against play.py.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('مشروع: روبوت البوابة', 'Project: the robot at the portal'),
  goal: B('تبني روبوتاً يُدخل طلبات كل يوم في بوابة مورد لا API لها، ثم يعيش اثنتي عشرة ليلة من المتاعب: انقطاع كهرباء، وجلسات تنتهي، وتصميم جديد، وملف مليء بالأخطاء. وفي الصباح يكون كل طلب هناك مرة واحدة. ثم تختبر نفسك في الأسبوع كله.',
    'You build a robot that brings the orders of each day into the portal of a supplier who has no API. Then it lives through twelve nights of trouble: a power cut, sessions that end, a new design, and a file full of mistakes. In the morning each order is there, once. Then test yourself on the whole week.'),
  review: [
    B('صِل إلى العنصر بدوره واسمه، كما يصل إليه إنسان. وإن ناسب الاسم عشرة عناصر، فأمسك بالصف أولاً.', 'Reach an element by its role and its name, as a person does. If the name fits ten of them, take hold of the row first.'),
    B('انتظر حالة لا وقتاً: `expect` على ما يجب أن يظهر، و`or_` حين يمكن أن يظهر أحد أمرين.', 'Wait for a state and not for a time: an `expect` on what has to show up, and an `or_` when it may be one of two things.'),
    B('ادخل مرة واحفظ الجلسة، وعامل ملفها ككلمة مرور. والرفض لا يُعاد أبداً، ورمز الهاتف عمل إنسان.', 'Sign in once, save the session, and treat its file like a password. A refusal is never tried again, and a code on the phone is the work of a person.'),
    B('بعد انقطاع لا يعرف أحد هل حُفظ الطلب، إلا البوابة. اسألها بالمرجع، قبل كل إدخال وبعده.', 'After a break nobody knows whether the order was saved, except the portal. Ask it by the reference, before you enter anything and afterwards.'),
    B('خذ البيانات من جواب الخادم، لا من الشاشة. واليوم المعطل يجب ألا يشبه اليوم الهادئ.', 'Take data from the answer of the server, and not from the screen. A broken day must not look like a quiet one.'),
    B('مع كل فشل صورة ونص وأثر، والأثر يبدأ بعد الدخول. وثلاثة فشلت متتابعة تعني الموقع، لا الطلبات.', 'With each failure there is a picture, a text and a trace, and the trace begins after signing in. Three failures in a row are about the site, and not about the orders.')
  ],
  project: B(`**روبوت البوابة**. متجر يشتري من مورد لا يملك إلا بوابة على الويب. وكل مساء تخرج من نظام المتجر قائمة طلبات. ويجلس موظف ساعة ينقلها إلى البوابة واحداً واحداً. المطلوب روبوت ينقلها ليلاً، ويترك للموظف في الصباح ورقة قصيرة: ما الذي يحتاج إلى إنسان؟

طلب يدخل مرتين يعني شحنتين. وطلب ينقص يعني رفاً فارغاً. فالمقياس واحد: **كل طلب هناك، مرة واحدة، كما في الملف.**

ومعك \`play.py\`: يلعب دور اثنتي عشرة ليلة. يشغّل \`portal.py\` (بوابة اليوم الأول نفسها)، ويكتب ملف اليوم، ويشغّل روبوتك، ثم يقطع الكهرباء، أو يغيّر التصميم، أو يوقف البوابة. وفي كل صباح يقارن البوابة بما يجب أن يكون فيها. **إن اختلف طلب واحد قال لك أيها.**

\`\`\`
uv add playwright
uv add --dev pytest
\`\`\`

ضع \`play.py\` و\`portal.py\` في مجلد جديد، ومعهما \`session.py\` من اليوم الثاني و\`evidence.py\` من اليوم الخامس. و\`play.py\` **يمسح** من هذا المجلد \`orders\` و\`out\` و\`reports\` و\`state\` و\`evidence\` قبل أن يبدأ.

**ملف اليوم** \`orders/2027-01-10.csv\` أعمدته: \`action\` و\`reference\` و\`customer\` و\`city\` و\`quantity\` و\`date\` و\`express\`. والعمل \`action\` إما \`enter\` (أدخل) وإما \`cancel\` (ألغ).

**القواعد التي قررها صاحب المتجر:**

1. المرجع هو هوية الطلب. ما هو موجود كما هو لا يُلمس، حتى لو جاء في الملف كل يوم.
2. المرجع نفسه وبيانات أخرى: إنسان يقرر. وكذلك سطر بلا عميل أو بلا مرجع، ومدينة لا تعرفها البوابة، وتاريخ لا يوجد، وكمية صفر، ومرجع مرتين في الملف.
3. ما له معنى واحد نفهمه: \`1,200\` عدد، و\`28/01/2027\` تاريخ، والمسافات حول الاسم لا تهم. أما \`1,5\` فسؤال.
4. إلغاء طلب غير موجود ليس خطأ: المطلوب ألا يكون هناك، وهو ليس هناك.
5. كلمة مرور رُفضت لا تُجرّب مرة أخرى. وثلاثة أسطر متتابعة بلا جواب توقف الليلة، والباقي للتشغيل التالي.
6. التقرير الذي تعطيه البوابة كامل، أو لا يوجد تقرير.

**ما يحتاج إليه \`play.py\` منك، والباقي حر:**

- \`night.py orders/2027-01-10.csv\`، والعنوان والحساب في البيئة: \`PORTAL_URL\` و\`PORTAL_USER\` و\`PORTAL_PASSWORD\`.
- ينتهي بـ 0 إن دخل كل شيء، وبـ 1 إن وجب أن ينظر إنسان، وبـ 2 إن لم تسمح البوابة بالدخول.
- \`out/2027-01-10.json\`: فيه \`done\` و\`ask\` و\`left\`، وفي كل منها المرجع ومعه جملة. وكل سطر في واحد منها فقط. والسطر الذي بلا مرجع اسمه \`line 10\`: رقمه في الملف، والعناوين هي السطر 1.
- \`reports/2027-01-10.csv\`: كل طلبات البوابة، من \`/export.csv\`.

**اعمل بهذا الترتيب:**

1. شغّل \`play.py\` الآن، قبل أن تكتب شيئاً. ثم افتح \`orders/2027-01-10.csv\`، وشغّل \`python portal.py\` وأدخل طلباً واحداً منه بيدك.
2. \`clean.py\`: ماذا يطلب الملف، وأي أسطره لإنسان؟ بلا متصفح.
3. \`robot.py\`: القرارات فقط. ماذا أفعل بسطر، ومتى أعيد، ومتى أتوقف؟ اختبره ببوابة صغيرة في الذاكرة، واقطعها عند كل خطوة.
4. \`supplier.py\`: كل ما يعرف صفحة أو زراً: \`find\` و\`enter\` و\`cancel\` و\`report\`.
5. \`night.py\` يجمعها. جرّب ليلة واحدة: \`python play.py 1\`.
6. ثم ليلة بعد ليلة. وحين تفشل واحدة، اكتب لها اختباراً قبل أن تصلحها.

**وإن أردت أكثر:** افتح \`permission.toml\` من اليوم الثاني، واجعل الروبوت يرفض أي صفحة ليست فيه.`,
`**The robot at the portal**. A shop buys from a supplier who has nothing but a portal on the web. Each evening the system of the shop writes a list of orders, and somebody sits for an hour and types them into the portal, one after another. We want a robot that does it at night, and leaves a short note for the morning: what needs a person?

An order that goes in twice means two deliveries. One that is missing means an empty shelf. So there is a single measure: **each order is there, once, as it is in the file.**

You get \`play.py\`: it plays twelve nights. It starts \`portal.py\` (the portal of day 1), writes the file of the day and runs your robot. Then it cuts the power, changes the design, or stops the portal. Each morning it compares the portal with what should be in it. **If a single order is different, it tells you which.**

\`\`\`
uv add playwright
uv add --dev pytest
\`\`\`

Put \`play.py\` and \`portal.py\` into a new folder, together with \`session.py\` of day 2 and \`evidence.py\` of day 5. Before it begins, \`play.py\` **wipes** \`orders\`, \`out\`, \`reports\`, \`state\` and \`evidence\` in that folder.

**The file of a day**, \`orders/2027-01-10.csv\`, has the columns \`action\`, \`reference\`, \`customer\`, \`city\`, \`quantity\`, \`date\` and \`express\`. The \`action\` is \`enter\` or \`cancel\`.

**The rules that the owner of the shop decided:**

1. The reference says which order it is. What is there as it should be is not touched, even if it is in the file each day.
2. The same reference with something else in it: a person decides. So it is with a line that has no customer or no reference, a city that the portal does not know, a date that does not exist, a quantity of zero, and a reference that is in the file twice.
3. What has only one meaning we understand: \`1,200\` is a number, \`28/01/2027\` is a date, and spaces around a name do not matter. But \`1,5\` is a question.
4. To cancel an order that is not there is no mistake: it should not be there, and it is not.
5. A password that was refused is not tried again. Three lines in a row without an answer stop the night, and the rest is for the next run.
6. The report that the portal gives you is complete, or there is no report.

**What \`play.py\` needs from you, and the rest is free:**

- \`night.py orders/2027-01-10.csv\`, with the address and the account in the environment: \`PORTAL_URL\`, \`PORTAL_USER\` and \`PORTAL_PASSWORD\`.
- It ends with 0 if all is in, with 1 if a person has to look, and with 2 if the portal did not let you in.
- \`out/2027-01-10.json\` has \`done\`, \`ask\` and \`left\`, and in each of them there are references with a sentence. Every line is in exactly one of them. A line without a reference is called \`line 10\`: its number in the file, where the headings are line 1.
- \`reports/2027-01-10.csv\`: all orders of the portal, from \`/export.csv\`.

**Work in this order:**

1. Run \`play.py\` now, before you write anything. Then open \`orders/2027-01-10.csv\`, run \`python portal.py\`, and enter one of the orders by hand.
2. \`clean.py\`: what does the file ask for, and which of its lines are for a person? No browser.
3. \`robot.py\`: only the decisions. What do I do with a line, when do I try again, and when do I stop? Test it with a small portal in memory, and break that at every step.
4. \`supplier.py\`: all that knows a page or a button: \`find\`, \`enter\`, \`cancel\` and \`report\`.
5. \`night.py\` puts them together. Try a single night: \`python play.py 1\`.
6. Then night after night. When one fails, write a test for it before you repair it.

**If you want more:** open the \`permission.toml\` of day 2, and let the robot refuse each page that is not in it.`),
  data: `# ----- play.py -----
"""play.py: twelve nights in the life of your robot, with everything that goes wrong in real life. Needs portal.py next to it.
It uses only:   night.py orders/<day>.csv,   its exit code,   out/<day>.json   and   reports/<day>.csv
python play.py            all twelve nights       python play.py 4       only night 4 (what came before it is already in the portal)
It wipes the folders orders, out, reports, state and evidence."""
import csv
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.request
from collections import Counter
from dataclasses import dataclass, field
from datetime import date, timedelta
from pathlib import Path

HOME, URL, DATA = Path(__file__).parent, "http://127.0.0.1:8310", Path("portal.json")
COLUMNS = ["action", "reference", "customer", "city", "quantity", "date", "express"]


def order(reference: str, customer: str = "Sara B.", city: str = "Abha", quantity: str = "4", day: str = "2027-01-28", express: str = "no") -> list[str]:
    return ["enter", reference, customer, city, quantity, day, express]


def cancel(reference: str) -> list[str]:
    return ["cancel", reference, "", "", "", "", ""]


@dataclass
class Night:
    name: str
    rows: list[list[str]]
    options: list[str] = field(default_factory=list)               # of portal.py
    trouble: str = ""
    ask: set[str] = field(default_factory=set)                     # what your robot has to leave to a person
    sign_ins: int = 1                                              # more than that is too often


NIGHTS = [
    Night("a calm night", [order("PO-101"), order("PO-102", "Omar D.", "Taif", "10"), order("PO-103", "Huda A.", "Jeddah", "1", express="yes"), order("PO-104", "Majed C.", "Riyadh", "250"), order("PO-105", "Noura E.")]),
    Night("yesterday's orders are in the file again", [order("PO-101"), order("PO-102", "Omar D.", "Taif", "10"), order("PO-10", "Fahad K.", "Riyadh", "7"), order("PO-106", "Huda A.", "Jeddah", "3")]),
    Night("a slow night", [order("PO-107", "Omar D."), order("PO-108", "Majed C.", "Taif", "12"), order("PO-109", "Noura E.", "Jeddah", "2")], ["--slow", "4"]),
    Night("signed out again and again", [order(f"PO-{n}", "Fahad K.", "Riyadh", str(n - 100)) for n in range(110, 116)], ["--visits", "9"], sign_ins=12),
    Night("a new design, and a window with news", [order("PO-116", "Sara B.", "Taif", "6"), cancel("PO-105"), order("PO-117", "Omar D.", "Riyadh", "9")], ["--layout", "2"]),
    Night("the power fails, and your robot starts again", [order(f"PO-{n}", "Huda A.", "Jeddah", str(n - 117)) for n in range(118, 122)], trouble="power"),
    Night("one answer never comes", [order(f"PO-{n}", "Majed C.", "Taif", "5") for n in range(122, 125)], ["--stuck", "2"]),
    Night("the portal goes down, and comes back in the morning", [order(f"PO-{n}", "Noura E.", "Abha", "8") for n in range(125, 131)], trouble="portal", sign_ins=1),
    Night("somebody has changed the password", [order("PO-131", "Fahad K."), order("PO-132", "Sara B.")], trouble="password"),
    Night("a file full of mistakes", [
        order("PO-133", " Omar D. ", "Taif", "1,200", "28/01/2027"), order("PO-134", city="Abhaa"), order("PO-135", customer=""), order("PO-136"), order("PO-136", city="Taif"),
        order("PO-102", "Omar D.", "Taif", "100"), order("PO-137", day="30/02/2027"), order("PO-138", quantity="0"), order(""), order("PO-139", quantity="1,5"),
        order("PO-11", "Huda A.", "Jeddah", "15", express="yes")],
        ask={"PO-134", "PO-135", "PO-136", "PO-102", "PO-137", "PO-138", "line 10", "PO-139"}),
    Night("three orders are cancelled, and one that was never there", [cancel("PO-10"), cancel("PO-11"), cancel("PO-111"), cancel("PO-999"), order("PO-140", "Majed C.", "Riyadh", "2")]),
    Night("the report is only half there", [order("PO-141", "Noura E.", "Taif", "3")], ["--half"]),
]


def state() -> dict:
    with urllib.request.urlopen(f"{URL}/_state", timeout=10) as answer:
        return json.load(answer)


class Portal:
    def __init__(self, options: list[str]) -> None:
        self.process = subprocess.Popen([sys.executable, "portal.py", "--port", URL.rsplit(":", 1)[1], "--data", str(DATA), *options], cwd=HOME, stdout=subprocess.DEVNULL)
        for _ in range(100):
            try:
                state()
                return
            except OSError:
                time.sleep(0.1)
        sys.exit("portal.py did not start: is something else using port 8310?")

    def stop(self) -> None:
        self.process.kill()
        self.process.wait()


def robot(day: date, password: str = "practice") -> subprocess.Popen:
    where = {"PORTAL_URL": URL, "PORTAL_USER": "demo", "PORTAL_PASSWORD": password, "PYTHONUTF8": "1"}
    return subprocess.Popen([sys.executable, "night.py", f"orders/{day}.csv"], cwd=HOME, env=os.environ | where, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8")


def wait_for_saved(number: int, process: subprocess.Popen) -> None:
    while process.poll() is None and state()["counts"]["saved"] < number:
        time.sleep(0.05)


def after(truth: list[dict], night: Night) -> list[dict]:
    """The orders that have to be in the portal in the morning."""
    truth = [dict(o) for o in truth]
    for action, reference, customer, city, quantity, _, express in night.rows:
        if reference in night.ask or not reference:
            continue
        if action == "cancel":
            truth = [o for o in truth if o["reference"] != reference]
        elif reference not in {o["reference"] for o in truth}:
            total = int(quantity.replace(",", "")) * 12.5
            truth.append({"number": max(o["number"] for o in truth) + 1, "customer": customer.strip(), "city": city, "total": f"{total:,.2f}", "status": "express" if express == "yes" else "new", "reference": reference})
    return truth


def not_told(night: Night, day: date, out: dict) -> list[str]:
    names = {row[1] or f"line {n}" for n, row in enumerate(night.rows, 2)}
    told = Counter(name for group in ("done", "ask", "left") for name in out.get(group, {}))
    return [] if told == Counter(names) else [f"out/{day}.json has to name each order once: {sorted((names - told.keys()) | {n for n in told if told[n] > 1 or n not in names})}"]


def judge(night: Night, day: date, truth: list[dict], code: int, counts: dict) -> list[str]:
    seen, wrong = state()["orders"], []
    times, right = Counter(o["reference"] for o in seen), {o["reference"]: o for o in truth}
    for reference in sorted(times | right.keys()):
        have = [{k: v for k, v in o.items() if k != "number"} for o in seen if o["reference"] == reference]
        want = [{k: v for k, v in right[reference].items() if k != "number"}] if reference in right else []
        if have != want:
            wrong.append(f"{reference} is in the portal {len(have)} times, and should be {len(want)}" if len(have) != len(want) else f"{reference} is {have[0]}, and should be {want[0]}")
    path = HOME / "out" / f"{day}.json"
    if not path.exists():
        return [*wrong, f"night.py ended with {code}, and wrote no out/{day}.json"]
    out = json.loads(path.read_text(encoding="utf-8"))
    wrong += not_told(night, day, out)
    if set(out["ask"]) != night.ask:
        wrong.append(f"for a person: {sorted(out['ask'])}, and it should be {sorted(night.ask)}")
    half, report = "--half" in night.options, HOME / "reports" / f"{day}.csv"
    if half and report.exists():
        wrong.append("half a report was saved as if it were a good one")
    if not half:
        numbers = [row["number"] for row in csv.DictReader(report.open(encoding="utf-8-sig", newline=""))] if report.exists() else []
        if numbers != [str(o["number"]) for o in seen]:
            wrong.append(f"reports/{day}.csv has {len(numbers)} orders, and the portal {len(seen)}")
    if code != (expected := 1 if night.ask or half else 0):
        wrong.append(f"night.py ended with {code}, and not with {expected}")
    if counts["wrong"] > (night.trouble == "password"):
        wrong.append(f"a wrong password was tried {counts['wrong']} times")
    if counts["sign_in"] > night.sign_ins:
        wrong.append(f"signed in {counts['sign_in']} times, and {night.sign_ins} would do")
    return wrong


def play(night: Night, day: date, truth: list[dict]) -> list[str]:
    with (HOME / "orders" / f"{day}.csv").open("w", encoding="utf-8-sig", newline="") as file:
        csv.writer(file).writerows([COLUMNS, *night.rows])
    if not (HOME / "night.py").exists():
        sys.exit(f"There is no night.py yet. Begin with a look at orders/{day}.csv: this is what your robot will get.")
    (HOME / DATA).write_text(json.dumps(truth), encoding="utf-8")
    portal, wrong = Portal(night.options), []
    try:
        if night.trouble:
            first = robot(day, "changed" if night.trouble == "password" else "practice")
            if night.trouble != "password":
                wait_for_saved(2, first)
                (first.kill if night.trouble == "power" else portal.stop)()
            first.communicate()
            if night.trouble == "password" and (first.returncode, state()["counts"]["saved"]) != (2, 0):
                wrong.append(f"with a wrong password night.py ended with {first.returncode}, and not with 2")
            if night.trouble == "portal":
                path = HOME / "out" / f"{day}.json"
                out = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
                left, wrong = out.get("left", {}), not_told(night, day, out)
                if first.returncode != 1 or not left:
                    wrong.append(f"the portal was down: night.py ended with {first.returncode}, and not with 1, and left {list(left)}")
                portal = Portal(night.options)
        last = robot(day)
        said, _ = last.communicate()
        counts = state()["counts"]
        wrong += judge(night, day, after(truth, night), last.returncode, counts)
        if wrong:
            wrong.append("night.py said:\\n" + said[-1500:])
        return wrong
    finally:
        portal.stop()


def main() -> int:
    only = int(sys.argv[1]) if len(sys.argv) > 1 else None
    for name in ("orders", "out", "reports", "state", "evidence"):
        shutil.rmtree(HOME / name, ignore_errors=True)
    (HOME / "orders").mkdir()
    (HOME / DATA).unlink(missing_ok=True)
    portal = Portal([])
    truth = state()["orders"]
    portal.stop()
    right = 0
    for n, night in enumerate(NIGHTS, 1):
        day = date(2027, 1, 9) + timedelta(days=n)
        if only in (None, n):
            wrong = play(night, day, truth)
            right += not wrong
            print(f"night {n:2}  {day}  {night.name}:", "right" if not wrong else "WRONG", flush=True)
            for text in wrong:
                print("     ", text.replace("\\n", "\\n        "), flush=True)
        truth = after(truth, night)
    if only is None:
        print(f"\\n{right} of {len(NIGHTS)} nights are right. {len(truth)} orders are in the portal, each of them once.")
    return 0 if right == (1 if only else len(NIGHTS)) else 1


if __name__ == "__main__":
    sys.exit(main())

# portal.py: copy the one of day 1
# session.py: copy the one of day 2
# evidence.py: copy the one of day 5
# commands
python play.py
# expected answers
night  1  2027-01-10  a calm night: right
night  2  2027-01-11  yesterday's orders are in the file again: right
night  3  2027-01-12  a slow night: right
night  4  2027-01-13  signed out again and again: right
night  5  2027-01-14  a new design, and a window with news: right
night  6  2027-01-15  the power fails, and your robot starts again: right
night  7  2027-01-16  one answer never comes: right
night  8  2027-01-17  the portal goes down, and comes back in the morning: right
night  9  2027-01-18  somebody has changed the password: right
night 10  2027-01-19  a file full of mistakes: right
night 11  2027-01-20  three orders are cancelled, and one that was never there: right
night 12  2027-01-21  the report is only half there: right

12 of 12 nights are right. 56 orders are in the portal, each of them once.`,
  doneIf: [
    B('`play.py` يقول `12 of 12 nights are right`.', '`play.py` says `12 of 12 nights are right`.'),
    B('شغّلت `night.py` على الملف نفسه مرتين متتابعتين، ولم يتغير في البوابة شيء.', 'You ran `night.py` on the same file twice in a row, and nothing changed in the portal.'),
    B('أوقفت الروبوت بيدك (Ctrl+C) في منتصف ملف، ثم شغّلته ثانية، وكل طلب هناك مرة واحدة.', 'You stopped the robot by hand (Ctrl+C) in the middle of a file and ran it again, and each order is there once.'),
    B('اختبارات القرارات تعمل بلا متصفح، في أقل من ثانيتين، وتقطع البوابة عند كل خطوة: قبلها وبعدها.', 'The tests of the decisions need no browser, take less than two seconds, and break the portal at every step, before it and after it.'),
    B('بحثت عن كلمة المرور في كل ملفات `evidence` و`out`، ولم تجدها.', 'You searched all files in `evidence` and `out` for the password, and did not find it.'),
    B('قرأ شخص لا يبرمج ما في `ask`، وعرف ماذا يفعل بكل سطر.', 'Somebody who does not program has read what is in `ask`, and knew what to do about each line.')
  ],
  solution: B(`الحل أدناه جُرّب كما هو مع Playwright 1.63 ومتصفح Edge: 71 اختباراً في أقل من دقيقة، ثم \`play.py\` كاملاً: 12 ليلة من 12. ثم غيّرنا الكود عمداً 47 مرة لنرى هل تكشف الاختبارات كل تغيير. في أول تشغيل مرّ 13 تغييراً بلا أن يلاحظه أحد، فكتبنا لها اختبارات، والآن تكشفها كلها. وجرّبنا أيضاً 11 روبوتات خاطئة أمام \`play.py\`، فلم ينجح واحد منها.

**اقرأه بهذا الترتيب:** \`robot.py\` كله (هو القلب، وقصير)، ثم \`tests/test_robot.py\`، ثم \`clean.py\`، ثم \`supplier.py\`، وآخرها \`night.py\`. أما \`session.py\` و\`evidence.py\` فهما من اليومين الثاني والخامس بلا تغيير.

ولاحظ:

- **الدالة \`one\` تبدأ بنظرة وتنتهي بنظرة.** لذلك تستطيع \`twice\` أن تناديها مرة ثانية بلا خوف. لو بدأت بالضغط لصار كل انقطاع طلباً مكرراً.
- **ثلاثة أنواع من «لا».** \`Refused\`: فهمت البوابة ورفضت، فإنسان يقرر. و\`Trouble\`: لا أحد يعرف ما حدث، فانظر ثم أعد. و\`SignInFailed\`: توقف الآن. كل قرار في الروبوت يأتي من نوع الخطأ، لا من نصه.
- **الاختبار يقطع البوابة عند كل خطوة.** ثلاثة أسطر فيها تسعة نداءات للبوابة. نقطع كل واحد قبل أن يحدث وبعد أن حدث، مرة بخطأ ومرة بانقطاع كهرباء: 36 حالة في جزء من الثانية.
- **\`PowerCut\` يرث من \`BaseException\`**، لا من \`Exception\`، فلا يستطيع أي كود أن يلتقطه. الكهرباء لا تنتظر \`except\`.
- **الدخول من مكان واحد، خارج \`evidence\`.** الدالة \`ask\` وحدها تسجّل الدخول من جديد. وإن انتهت الجلسة أمام النموذج، رفعت \`open\` خطأ \`Trouble\`، ثم تبدأ \`twice\` بنظرة، والنظرة تدخل. فلا توجد كلمة مرور في أي أثر، وله اختبار.
- **«نعم» لسؤال واحد.** \`self.yes_to\` فيها نص السؤال كاملاً برقم الطلب. أي سؤال آخر جوابه «لا».
- **البحث لا يكفي.** \`find\` تقرأ كل صفحات النتائج وتقارن بـ \`==\`. فالبحث عن \`PO-11\` يعيد \`PO-110\` وما بعده أيضاً.
- **نقرأ من \`/api/orders\`، ونكتب من النموذج.** القراءة سريعة ولا تحتاج إلى صفحة. أما الكتابة فتمر بما يراه الإنسان.
- **\`pages.py\` من اليوم الخامس كبر وصار \`supplier.py\`.** الصفحات هنا قليلة، فكلاس واحد للبوابة كلها أوضح.

**ما جرّبناه من أخطاء، وما حدث:**

- بلا نظرة قبل الإدخال: في الليلة الثانية صار كل طلب من أمس طلبين.
- البحث بلا \`==\`: في الليلة الثانية لم يدخل \`PO-10\` أبداً، لأن \`PO-101\` يحتوي عليه.
- أول صفحة من النتائج فقط: في الليلة 11 بقي \`PO-11\` بلا إلغاء، لأنه في الصفحة الثانية.
- «نعم» لم تُقل لسؤال المتصفح: لم يُلغ شيء. ولأن الروبوت ينظر بعد الإلغاء، قال ذلك ولم يكتب «تم».
- محاولة ثانية بعد رفض كلمة المرور: كشفها \`play.py\` في الليلة التاسعة، فهو يعدّ المحاولات.

**ما ليس فيه:** لا يغيّر الروبوت طلباً موجوداً، بل يسأل. ولا يعمل روبوتان معاً: كلاهما ينظر، ولا يجد، ثم يدخل. إن احتجت إلى ذلك فاجعل واحداً فقط يعمل في كل لحظة. وفي بوابة حقيقية ضع \`permission.toml\` قبل كل هذا، واسأل أولاً هل عندهم API.`,
`The solution below was tried as it is with Playwright 1.63 and the Edge browser: 71 tests, in less than a minute, and then the whole of \`play.py\`: 12 nights of 12. Then we changed the code on purpose 47 times, to see whether the tests notice each change. In the first run 13 of them got through and nobody noticed, so we wrote tests for those, and now each one is found. We also tried 11 wrong robots against \`play.py\`, and not one of them got through.

**Read it in this order:** all of \`robot.py\` (it is the heart, and it is short), then \`tests/test_robot.py\`, then \`clean.py\`, then \`supplier.py\`, and \`night.py\` last. The files \`session.py\` and \`evidence.py\` are those of day 2 and day 5, with no change.

Notice:

- **The function \`one\` begins with a look and ends with one.** That is why \`twice\` may call it again without fear. If it began with a click, each break would become a double order.
- **There are three kinds of “no”.** \`Refused\`: the portal has understood and says no, so a person decides. \`Trouble\`: nobody knows what has happened, so look, and then try again. \`SignInFailed\`: stop now. Each decision of the robot comes from the type of an error, and not from its text.
- **The test breaks the portal at every step.** Three lines make nine calls to the portal. We break each of them before it happens and after it has happened, once with an error and once with a power cut: 36 cases in a part of a second.
- **\`PowerCut\` comes from \`BaseException\`**, and not from \`Exception\`, so that no code can catch it. A power cut does not wait for an \`except\`.
- **There is one place for signing in, and it is outside \`evidence\`.** Only the function \`ask\` signs in again. If the session ends in front of the form, \`open\` raises a \`Trouble\`, then \`twice\` begins with a look, and the look signs in. So there is no password in any trace, and there is a test for that.
- **A yes for one question.** \`self.yes_to\` has the whole text of the question, with the number of the order. Any other question gets a no.
- **The search is not enough.** \`find\` reads all pages of the results, and compares with \`==\`. A search for \`PO-11\` returns \`PO-110\` and those after it as well.
- **We read from \`/api/orders\`, and write through the form.** Reading is fast and needs no page. Writing goes through what a person sees.
- **The \`pages.py\` of day 5 has grown into \`supplier.py\`.** There are few pages here, and so one class for the whole portal is clearer.

**The mistakes that we tried, and what happened:**

- No look before entering: in night 2, each order of the day before became two.
- A search without the \`==\`: in night 2, \`PO-10\` was never entered, as \`PO-101\` contains it.
- Only the first page of the results: in night 11, \`PO-11\` was not cancelled, as it is on the second page.
- No yes to the question of the browser: nothing was cancelled. As the robot looks again after that, it said so, and did not write “done”.
- A second try after a refused password: \`play.py\` found it in night 9, as it counts the tries.

**What is not in it:** the robot does not change an order that is there: it asks. And two robots cannot work at the same time: both of them look, find nothing, and enter it. If you need that, let only one of them work at any moment. With a real portal, a \`permission.toml\` comes before all of this, and before that the question whether they have an API.`),
  solutionCode: `# ----- clean.py -----
"""clean.py: what does the file ask for, and which of its lines are for a person? There is no browser in here."""
import csv
import re
from collections import Counter
from dataclasses import dataclass
from datetime import date, datetime
from decimal import Decimal
from pathlib import Path

PRICE = Decimal("12.50")


@dataclass(frozen=True)
class Job:
    action: str
    reference: str
    customer: str = ""
    city: str = ""
    quantity: int = 0
    day: date | None = None
    express: bool = False

    @property
    def total(self) -> str:
        return f"{self.quantity * PRICE:,.2f}"                     # as the portal writes it


def day_of(text: str) -> date:
    for form in ("%Y-%m-%d", "%d/%m/%Y"):
        try:
            return datetime.strptime(text, form).date()
        except ValueError:
            pass
    raise ValueError(f"there is no day {text!r}")


def job_of(row: dict[str, str]) -> Job:
    """One line of the file. A ValueError says what is wrong with it, in words for a person."""
    if not row["reference"]:
        raise ValueError("it has no reference")
    if row["action"] == "cancel":
        return Job("cancel", row["reference"])
    if row["action"] != "enter" or row["express"] not in ("yes", "no"):
        raise ValueError(f"what does {row['action']!r} with {row['express']!r} mean?")
    if not row["customer"]:
        raise ValueError("it has no customer")
    if not re.fullmatch(r"[1-9][0-9]*|[1-9][0-9]{0,2}(,[0-9]{3})+", row["quantity"]):      # 1,200 is a number, and 1,5 is a question
        raise ValueError(f"how many pieces are {row['quantity']!r}?")
    return Job("enter", row["reference"], row["customer"], row["city"], int(row["quantity"].replace(",", "")), day_of(row["date"]), row["express"] == "yes")


def read(path: Path) -> tuple[list[Job], dict[str, str]]:
    """The lines that are clear, and for each of the others a reason."""
    with path.open(encoding="utf-8-sig", newline="") as file:
        rows = [{name: (value or "").strip() for name, value in row.items() if name} for row in csv.DictReader(file)]
    times, jobs, ask = Counter(row["reference"] for row in rows), [], {}
    for line, row in enumerate(rows, 2):
        name = row["reference"] or f"line {line}"
        if times[name] > 1:
            ask[name] = f"it is {times[name]} times in the file: which of them is right?"
            continue
        try:
            jobs.append(job_of(row))
        except ValueError as error:
            ask[name] = str(error)
    return jobs, ask

# ----- robot.py -----
"""robot.py: decides what to do. It knows no page and no browser, and so its tests need none."""
from dataclasses import dataclass, field

from clean import Job


class Refused(Exception):
    """The portal has understood, and says no: a person has to look."""


class Trouble(Exception):
    """Nobody knows what has happened. Look before you do anything again."""


@dataclass
class Night:
    done: dict[str, str] = field(default_factory=dict)
    ask: dict[str, str] = field(default_factory=dict)              # for a person
    left: dict[str, str] = field(default_factory=dict)             # for the next run
    report: str | None = None
    problem: str = ""


def one(supplier, job: Job) -> str:
    """Brings one line to its end, however often you call it: it looks before it acts, and it looks again afterwards."""
    there = supplier.find(job.reference)
    if job.action == "cancel":
        if there is None:
            return "is not there"
        supplier.cancel(there)
        if supplier.find(job.reference):
            raise Trouble("it was cancelled, and it is still there")
        return f"cancelled, it was {there['number']}"
    what = "was there already"
    if there is None:
        supplier.enter(job)
        there, what = supplier.find(job.reference), "entered"
        if there is None:
            raise Trouble("the portal says that it was saved, and it is not there")
    if (there["customer"], there["city"], there["total"]) != (job.customer, job.city, job.total):
        raise Refused(f"it is there as {there['number']}, but for {there['customer']}, {there['city']}, {there['total']} SAR")
    return f"{what}, it is {there['number']}"


def twice(supplier, job: Job) -> str:
    try:
        return one(supplier, job)
    except Trouble:
        return one(supplier, job)                                  # it begins with a look, and only so is this allowed


def words(error: Exception) -> str:
    return "; ".join([str(error), *getattr(error, "__notes__", [])])       # the notes say where the picture is


def work(supplier, jobs: list[Job], night: Night, most: int = 3) -> None:
    """One bad line does not stop the night. Three in a row without an answer do: then it is not the lines."""
    row = 0
    for job in jobs:
        try:
            night.done[job.reference], row = twice(supplier, job), 0
        except Refused as error:
            night.ask[job.reference], row = words(error), 0
        except Trouble as error:
            night.left[job.reference], row = words(error), row + 1
            if row == most:
                raise Trouble(f"{most} lines in a row without an answer, the last time: {error}") from error

# ----- supplier.py -----
"""supplier.py: the portal as robot.py sees it: find, enter, cancel, report. All that knows a page, a button or an address is in here."""
import csv
import io
import re
from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path

from playwright.sync_api import APIResponse, Browser, Error, Page, expect

from clean import Job
from evidence import evidence
from robot import Refused, Trouble
from session import STATE, is_in, sign_in, signed_in


@contextmanager
def trouble() -> Iterator[None]:
    """A page that does not come, or is not as we know it: Playwright has many names for that, and the robot needs one."""
    try:
        yield
    except (Error, AssertionError) as error:
        new = Trouble(str(error).splitlines()[0])
        new.__notes__ = getattr(error, "__notes__", [])
        raise new from error


@contextmanager
def supplier(browser: Browser, url: str) -> Iterator["Supplier"]:
    with trouble(), signed_in(browser, url, "night") as page:
        yield Supplier(page)


class Supplier:
    def __init__(self, page: Page) -> None:
        self.page, self.yes_to = page, ""
        page.set_default_timeout(10_000)
        page.on("dialog", lambda dialog: dialog.accept() if dialog.message == self.yes_to else dialog.dismiss())
        news = page.get_by_role("dialog", name="What is new")
        page.add_locator_handler(news, lambda: news.get_by_role("button", name="Close").click())

    def ask(self, path: str, **params: str | int) -> APIResponse:
        """An answer without a page. This is the only place that signs in again: outside of evidence(), so that no trace holds the password."""
        answer = self.page.request.get(path, params=params, max_redirects=0)
        if answer.status in (401, 303):
            sign_in(self.page)
            self.page.context.storage_state(path=STATE / "night.json")
            answer = self.page.request.get(path, params=params, max_redirects=0)
        expect(answer).to_be_ok()
        return answer

    def open(self, path: str) -> None:
        self.page.goto(path, wait_until="domcontentloaded")
        if not is_in(self.page):
            raise Trouble("we were signed out")

    @trouble()
    def find(self, reference: str) -> dict | None:
        """The order with exactly this reference. The search finds all that contain it, ten on a page."""
        found, number, pages = [], 1, 1
        while number <= pages:
            data = self.ask("/api/orders", search=reference, page=number).json()
            found += [order for order in data["items"] if order["reference"] == reference]
            number, pages = number + 1, data["pages"]
        if len(found) > 1:
            raise Refused(f"it is there {len(found)} times")
        return found[0] if found else None

    @trouble()
    def enter(self, job: Job) -> None:
        page = self.page
        with evidence(page, job.reference):
            self.open("/orders/new")
            city = page.get_by_label("City")
            if job.city not in city.get_by_role("option").all_inner_texts():
                raise Refused(f"the portal has no city {job.city!r}")
            city.select_option(label=job.city)
            for label, value in {"Customer": job.customer, "Quantity": str(job.quantity), "Delivery date": str(job.day), "Your reference": job.reference}.items():
                page.get_by_label(label).fill(value)
            page.get_by_label("Express").set_checked(job.express)
            page.get_by_role("button", name="Save order").click()
            saved, refused, outside = page.get_by_role("status"), page.get_by_role("alert").filter(has_text=re.compile(r"\\w")), page.get_by_role("heading", name="Sign in")
            expect(saved.or_(refused).or_(outside)).to_be_visible()
            if refused.is_visible():
                raise Refused(refused.inner_text())
            if outside.is_visible():
                raise Trouble("we were signed out before it was saved")

    @trouble()
    def cancel(self, order: dict) -> None:
        page, number = self.page, str(order["number"])
        with evidence(page, order["reference"]):
            self.open("/orders")
            page.get_by_label("Search").fill(number)               # a number is there once, and a reference may be a part of ten others
            row = page.get_by_role("row").filter(has=page.get_by_role("cell", name=number, exact=True))
            self.yes_to = f"Cancel order {number}?"                # and to no other question
            row.get_by_role("button", name="Cancel").click()
            expect(row).to_have_count(0)

    @trouble()
    def report(self, path: Path) -> None:
        """All orders in a file. If they are not all there, there is no file."""
        path.unlink(missing_ok=True)
        data = self.ask("/export.csv", city="All").body()
        rows, total = list(csv.DictReader(io.StringIO(data.decode("utf-8-sig"), newline=""))), self.ask("/api/orders").json()["total"]
        if len(rows) != total:
            raise Refused(f"the report has {len(rows)} orders, and the portal has {total}")
        path.parent.mkdir(exist_ok=True)
        path.write_bytes(data)

# ----- night.py -----
"""night.py: brings the orders of a day into the portal of the supplier, and leaves a short list for a person.
python night.py orders/2027-01-10.csv      ends with 0: all is in     1: a person has to look     2: the portal did not let us in"""
import json
import os
import sys
from dataclasses import asdict
from pathlib import Path

from playwright.sync_api import sync_playwright

from clean import read
from robot import Night, Refused, Trouble, work
from session import SignInFailed
from supplier import supplier


def main(path: Path) -> int:
    jobs, ask = read(path)
    night, report, outside = Night(ask=ask), Path("reports") / f"{path.stem}.csv", False
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        try:
            with supplier(browser, os.environ["PORTAL_URL"]) as portal:
                work(portal, jobs, night)
                portal.report(report)
                night.report = report.as_posix()
        except SignInFailed as error:
            night.problem, outside = f"not signed in: {error}", True
        except (Refused, Trouble) as error:
            night.problem = str(error)
        browser.close()
    told = night.done | night.ask | night.left
    night.left |= {job.reference: "not tried" for job in jobs if job.reference not in told}
    out = Path("out") / f"{path.stem}.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(asdict(night), ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"{path.stem}: {len(night.done)} done, {len(night.ask)} for a person, {len(night.left)} left. The report: {night.report}")
    for name, why in ([("PROBLEM", night.problem)] if night.problem else []) + list((night.ask | night.left).items()):
        print(f"  {name:8} {why}")
    return 2 if outside else 1 if night.ask or night.left or night.problem else 0


if __name__ == "__main__":
    sys.exit(main(Path(sys.argv[1])))

# ----- tests/test_clean.py -----
from datetime import date

import pytest

from clean import Job, read

HEAD = "action,reference,customer,city,quantity,date,express\\n"
GOOD = "enter,PO-1,Sara B.,Abha,4,2027-01-28,no\\n"


@pytest.fixture
def file(tmp_path):
    def write(text: str):
        path = tmp_path / "2027-01-10.csv"
        path.write_text(HEAD + text, encoding="utf-8-sig")
        return read(path)
    return write


def test_a_clear_line(file):
    assert file(GOOD) == ([Job("enter", "PO-1", "Sara B.", "Abha", 4, date(2027, 1, 28), False)], {})


def test_what_people_type_is_understood_when_it_means_one_thing_only(file):
    jobs, ask = file('enter, PO-1 , Sara B. ,Abha,"1,200",28/01/2027,yes\\n')
    assert jobs == [Job("enter", "PO-1", "Sara B.", "Abha", 1200, date(2027, 1, 28), True)] and not ask
    assert jobs[0].total == "15,000.00"


@pytest.mark.parametrize("line, reason", [
    ("enter,PO-1,,Abha,4,2027-01-28,no", "no customer"),
    ("enter,PO-1,Sara B.,Abha,0,2027-01-28,no", "how many"),
    ("enter,PO-1,Sara B.,Abha,-4,2027-01-28,no", "how many"),
    ('enter,PO-1,Sara B.,Abha,"1,5",2027-01-28,no', "how many"),              # 1.5, or 15? Nobody knows
    ("enter,PO-1,Sara B.,Abha,4,30/02/2027,no", "no day"),
    ("enter,PO-1,Sara B.,Abha,4,,no", "no day"),
    ("send,PO-1,Sara B.,Abha,4,2027-01-28,no", "what does"),
    ("enter,PO-1,Sara B.,Abha,4,2027-01-28,maybe", "what does"),
])
def test_a_line_that_is_not_clear_is_for_a_person_and_the_others_go_on(file, line, reason):
    jobs, ask = file(f"{line}\\n{GOOD.replace('PO-1', 'PO-2')}")
    assert [job.reference for job in jobs] == ["PO-2"] and reason in ask["PO-1"]


def test_a_reference_that_is_there_twice_is_not_entered_at_all(file):
    jobs, ask = file(GOOD + GOOD.replace("Abha", "Taif"))
    assert not jobs and "2 times" in ask["PO-1"]


def test_a_line_without_a_reference_is_named_by_its_number(file):
    assert file(GOOD + GOOD.replace("PO-1", "")) [1].keys() == {"line 3"}


def test_a_cancellation_needs_only_a_reference(file):
    assert file("cancel,PO-1,,,,,\\n") == ([Job("cancel", "PO-1")], {})

# ----- tests/test_robot.py -----
import pytest

from clean import Job
from robot import Night, Refused, Trouble, work

JOBS = [Job("enter", "PO-1", "Sara B.", "Abha", 4), Job("cancel", "PO-9"), Job("enter", "PO-2", "Omar D.", "Taif", 10)]


class PowerCut(BaseException):
    """Nothing in the program can catch this one: it is gone."""


class Portal:
    """A portal in memory. breaks={3: ("after", Trouble)}: the third thing we ask for is done, and then the line goes down."""
    def __init__(self, breaks: dict | None = None) -> None:
        self.orders, self.calls, self.breaks = [order("PO-9"), order("PO-90")], 0, breaks or {}

    def call(self, work):
        self.calls += 1
        when, error = self.breaks.get(self.calls, ("", None))
        if when == "before":
            raise error("the line is down")
        result = work()
        if when == "after":
            raise error("the answer did not come")
        return result

    def find(self, reference):
        return self.call(lambda: next((dict(o) for o in self.orders if o["reference"] == reference), None))

    def enter(self, job):
        if job.city == "Abhaa":
            raise Refused("the portal has no city 'Abhaa'")
        self.call(lambda: self.orders.append(order(job.reference, job.customer, job.city, job.total)))

    def cancel(self, there):
        self.call(lambda: self.orders.remove(there))


def order(reference, customer="Huda A.", city="Jeddah", total="50.00"):
    return {"number": 7, "reference": reference, "customer": customer, "city": city, "total": total}


def references(portal):
    return sorted(o["reference"] for o in portal.orders)


def test_a_calm_night():
    portal, night = Portal(), Night()
    work(portal, JOBS, night)
    assert references(portal) == ["PO-1", "PO-2", "PO-90"] and list(night.done) == ["PO-1", "PO-9", "PO-2"]


@pytest.mark.parametrize("call", range(1, 10))
@pytest.mark.parametrize("when", ["before", "after"])
@pytest.mark.parametrize("error", [Trouble, PowerCut])
def test_wherever_it_breaks_each_order_is_there_once(call, when, error):
    portal = Portal({call: (when, error)})
    night = Night()
    try:
        work(portal, JOBS, night)
    except PowerCut:                                               # in the morning somebody starts it again
        work(portal, JOBS, night := Night())
    assert references(portal) == ["PO-1", "PO-2", "PO-90"]
    assert len(night.done) == 3 and not night.left


def test_the_same_night_twice_changes_nothing():
    portal = Portal()
    work(portal, JOBS, Night())
    work(portal, JOBS, night := Night())
    assert references(portal) == ["PO-1", "PO-2", "PO-90"] and "already" in night.done["PO-1"]


def test_the_same_reference_with_something_else_in_it_is_for_a_person():
    portal = Portal()
    portal.orders.append(order("PO-1", "Sara B.", "Abha", "500.00"))
    work(portal, JOBS, night := Night())
    assert "500.00" in night.ask["PO-1"] and references(portal).count("PO-1") == 1


def test_a_refusal_is_not_tried_again_and_does_not_stop_the_night():
    portal = Portal()
    work(portal, [Job("enter", f"PO-{n}", "Sara B.", "Abhaa", 1) for n in range(20, 25)] + JOBS, night := Night())
    assert len(night.ask) == 5 and len(night.done) == 3


def test_three_lines_in_a_row_without_an_answer_stop_the_night():
    portal = Portal({call: ("before", Trouble) for call in range(4, 100)})
    with pytest.raises(Trouble, match="3 lines in a row"):
        work(portal, JOBS + [Job("enter", f"PO-{n}", "Sara B.", "Abha", 1) for n in range(20, 25)], night := Night())
    assert list(night.done) == ["PO-1"] and list(night.left) == ["PO-9", "PO-2", "PO-20"]
    assert portal.calls == 3 + 3 * 2                               # two tries for each, and then it leaves the portal alone


class Liar(Portal):
    """It says “saved” and “cancelled”, and does neither."""
    def enter(self, job):
        self.call(lambda: None)

    def cancel(self, there):
        self.call(lambda: None)


def test_what_the_portal_says_is_not_enough_we_look():
    work(Liar(), JOBS[:2], night := Night())
    assert "it is not there" in night.left["PO-1"] and "still there" in night.left["PO-9"] and not night.done


class Moods(Portal):
    """t: no answer. r: refused. o: all is well. One letter for each line."""
    def __init__(self, moods: str) -> None:
        super().__init__()
        self.moods = {f"PO-{n}": mood for n, mood in enumerate(moods, 20)}

    def find(self, reference):
        if self.moods[reference] == "t":
            raise Trouble("no answer")
        if self.moods[reference] == "r":
            error = Refused("no")
            error.add_note("evidence: a.png")
            raise error
        return super().find(reference)


@pytest.mark.parametrize("moods", ["tott", "trtt", "ttott"])
def test_an_answer_of_any_kind_begins_the_count_again(moods):
    jobs = [Job("enter", f"PO-{n}", "Sara B.", "Abha", 1) for n in range(20, 20 + len(moods))]
    work(Moods(moods), jobs, night := Night())
    assert len(night.left) == moods.count("t")


def test_the_person_is_told_where_the_picture_is():
    work(Moods("r"), [Job("enter", "PO-20", "Sara B.", "Abha", 1)], night := Night())
    assert night.ask["PO-20"] == "no; evidence: a.png"


def test_a_no_at_the_door_goes_straight_to_the_top():
    class SignInFailed(Exception):
        pass
    portal = Portal({4: ("before", SignInFailed)})
    with pytest.raises(SignInFailed):
        work(portal, JOBS, Night())
    assert portal.calls == 4                                       # not even a second try: that locks the account

# ----- tests/test_supplier.py -----
"""These need a browser, and take a while. They start a portal.py of their own."""
import json
import subprocess
import sys
import time
import urllib.request
import zipfile
from dataclasses import replace
from datetime import date

import pytest
from playwright.sync_api import sync_playwright

import evidence
import session
import supplier as module
from clean import Job
from robot import Night, Refused, Trouble, work

URL = "http://127.0.0.1:8311"
JOB = Job("enter", "PO-1", "Sara B.", "Abha", 4, date(2027, 1, 28), True)


def order(number, reference):
    return {"number": number, "customer": "Huda A.", "city": "Taif", "total": "50.00", "status": "new", "reference": reference}


@pytest.fixture(scope="module")
def browser():
    with sync_playwright() as p:
        browser = p.chromium.launch(channel="msedge")
        yield browser
        browser.close()


@pytest.fixture
def portal(browser, tmp_path, monkeypatch):
    """portal("--visits", "5"): the robot's view of a portal with twelve orders, PO-10 to PO-21."""
    for name in ("PORTAL_USER", "PORTAL_PASSWORD"):
        monkeypatch.setenv(name, {"PORTAL_USER": "demo", "PORTAL_PASSWORD": "practice"}[name])
    for place in (session, module):
        monkeypatch.setattr(place, "STATE", tmp_path / "state")
    monkeypatch.setattr(evidence, "FOLDER", tmp_path / "evidence")
    data, running = tmp_path / "portal.json", []
    data.write_text(json.dumps([order(1000 + n, f"PO-{n}") for n in range(10, 22)]))

    def start(*options):
        server = subprocess.Popen([sys.executable, "portal.py", "--port", "8311", "--data", str(data), *options], stdout=subprocess.DEVNULL)
        for _ in range(100):
            try:
                state()
                break
            except OSError:
                time.sleep(0.1)
        view = module.supplier(browser, URL)
        running.append((server, view))
        return view.__enter__()

    yield start
    for server, view in running:
        view.__exit__(None, None, None)
        server.kill()
        server.wait()


def state():
    with urllib.request.urlopen(f"{URL}/_state", timeout=10) as answer:
        return json.load(answer)


def test_the_search_finds_what_contains_it_and_we_find_what_is_the_same(portal):
    robot = portal()
    assert robot.find("PO-1") is None                              # ten others contain it
    robot.enter(JOB)
    assert robot.find("PO-1") == {"number": 1022, "customer": "Sara B.", "city": "Abha", "total": "50.00", "status": "express", "reference": "PO-1"}
    robot.cancel(robot.find("PO-1"))                               # it was on the second page of the search
    assert robot.find("PO-1") is None and len(state()["orders"]) == 12


def test_one_reference_twice_in_the_portal_is_for_a_person(portal, tmp_path):
    (tmp_path / "portal.json").write_text(json.dumps([order(1001, "PO-10"), order(1002, "PO-10")]))
    with pytest.raises(Refused, match="2 times"):
        portal().find("PO-10")


def test_signed_out_in_the_middle_and_each_order_is_there_once(portal):
    jobs = [JOB, Job("enter", "PO-2", "Omar D.", "Taif", 10, date(2027, 1, 28))]
    work(portal("--visits", "9"), jobs, night := Night())
    assert len(night.done) == 2 and [o["reference"] for o in state()["orders"][12:]] == ["PO-1", "PO-2"]
    assert state()["counts"]["sign_in"] > 1


def test_yes_only_to_the_question_that_we_know(portal):
    robot = portal()
    robot.page.add_init_script("const old = window.confirm; window.confirm = text => old(text + ' And all of the others?')")
    with pytest.raises(Trouble) as caught:
        robot.cancel(robot.find("PO-12"))
    assert len(state()["orders"]) == 12 and "evidence" in caught.value.__notes__[0]


def test_the_number_of_one_order_may_be_a_part_of_another(portal, tmp_path):
    (tmp_path / "portal.json").write_text(json.dumps([order(101, "PO-12"), order(1012, "PO-13")]))
    robot = portal()
    robot.cancel(robot.find("PO-12"))
    assert [o["reference"] for o in state()["orders"]] == ["PO-13"]


def test_a_new_design_with_a_window_in_front_of_it(portal):
    robot = portal("--layout", "2")
    robot.enter(JOB)
    robot.cancel(robot.find("PO-12"))
    assert robot.find("PO-1") and not robot.find("PO-12")


def no_password_in(folder) -> bool:
    files = {path.suffix: path for path in folder.iterdir()}
    assert files.keys() == {".png", ".txt", ".zip"}
    with zipfile.ZipFile(files[".zip"]) as trace:
        return not any(b"practice" in trace.read(name) for name in trace.namelist())


def test_a_refusal_leaves_a_picture_and_no_password(portal, tmp_path):
    with pytest.raises(Refused, match="no city 'Abhaa'"):
        portal().enter(replace(JOB, city="Abhaa"))
    assert no_password_in(tmp_path / "evidence")


def test_what_the_portal_refuses_is_said_in_its_own_words(portal):
    with pytest.raises(Refused, match="Please fill in: customer"):
        portal().enter(replace(JOB, customer=""))


def test_signed_out_before_the_form_opens(portal, tmp_path):
    robot = portal()
    robot.page.context.clear_cookies()
    with pytest.raises(Trouble, match="signed out") as caught:
        robot.enter(JOB)
    assert "evidence" in caught.value.__notes__[0] and no_password_in(tmp_path / "evidence")


def test_signed_out_while_it_is_saved(portal):
    robot = portal()
    robot.page.route("**/orders/new", lambda route: route.fulfill(content_type="text/html", body="<h1>Sign in</h1>") if route.request.method == "POST" else route.continue_())
    with pytest.raises(Trouble, match="before it was saved"):
        robot.enter(JOB)


def test_half_a_report_is_no_report(portal, tmp_path):
    path = tmp_path / "report.csv"
    path.write_text("yesterday")
    with pytest.raises(Refused, match="6 orders, and the portal has 12"):
        portal("--half").report(path)
    assert not path.exists()`,
  pitfalls: [
    B('أعدت المحاولة من الضغطة. انقطع الخط بعد الحفظ، فضغط الروبوت مرة أخرى، وصار الطلب طلبين. الإعادة تبدأ من السؤال: هل هو هناك؟', 'You tried again from the click on. The line went down after the saving, the robot clicked once more, and one order became two. A new try begins with the question: is it there?'),
    B('بحثت عن `PO-10` وأخذت أول نتيجة. البحث يعيد كل ما فيه النص، وعشرة في الصفحة، فألغى الروبوت `PO-101`. قارن المرجع كله، في كل الصفحات.', 'You searched for `PO-10`, and took the first result. The search returns all that contain the text, ten on a page, and so the robot cancelled `PO-101`. Compare the whole reference, on all of the pages.'),
    B('كتبت `except Exception` حول كل سطر ليبقى الروبوت «قوياً». فابتلع كلمة المرور المرفوضة أيضاً، وجرّبها مع كل طلب حتى قُفل الحساب.', 'You put an `except Exception` around each line, to make the robot “robust”. It swallowed the refused password as well, and tried it with each order, until the account was locked.'),
    B('انتهت الليلة بـ «دخل 40، وفشل 3»، ولم يذكر أحد السبعة التي لم تُجرّب. ما لم يُجرّب يُكتب باسمه، وإلا ظنه الجميع قد دخل.', 'The night ended with “40 entered, 3 failed”, and nobody mentioned the seven that were not tried. What was not tried is written down by name, or else everybody takes it for entered.')
  ],
  test: [
    Q(B('ما أول شيء تسأل عنه قبل أن تكتب روبوتاً لبوابة مورد؟', 'What do you ask about first, before you write a robot for the portal of a supplier?'), [B('هل لهم API؟ وهل يُسمح لي؟', 'Do they have an API, and may I?'), B('كم زراً في كل صفحة من البوابة؟', 'How many buttons does each page have?'), B('بأي لغة كُتبت البوابة؟', 'In which language was the portal written?'), B('ما أسرع متصفح على الخادم؟', 'Which browser is the fastest on a server?')], B('المتصفح آخر الحلول: أبطأها وأضعفها. كثيراً ما يعرض المورد ملفاً أو مفتاحاً حين تسأله، فلا تحتاج إلى الباقي.', 'A browser is the last way, as it is the slowest and breaks most easily. A supplier who is asked often offers a file or a key, and you do not need the rest.')),
    Q(B('سُمّي الزر في HTML ‏`btn-9f3a`، ويقرؤه الناس `Save order`. كيف تصل إليه؟', 'In the HTML a button is called `btn-9f3a`, and people read `Save order` on it. How do you reach it?'), [B('بدوره واسمه الظاهر', 'By its role and the name that people read'), B('باسم الكلاس، فهو قصير', 'By the name of the class, as it is short'), B('بترتيبه بين أزرار الصفحة', 'By its place among the buttons of the page'), B('بمكانه على الشاشة بالبكسل', 'By its place on the screen, in pixels')], B('اسم الكلاس تصنعه أداة، ويتغير مع كل نسخة من الموقع. أما الاسم الظاهر فلا يتغير إلا حين يتغير على الناس أيضاً.', 'A tool makes the name of the class, and it changes with each version of the site. The name that people read changes only when it changes for people, too.')),
    Q(B('المحدد يناسب ثلاثة صفوف، وأضفت `.first` فاختفى الخطأ. ما الخطر؟', 'A locator fits three rows, and with a `.first` the error is gone. What is the danger?'), [B('أن أعمل على صف غير المقصود', 'That I work on the wrong row'), B('أن يصير البرنامج أبطأ كثيراً', 'That the program gets a lot slower'), B('أن يرفض الموقع الضغطة', 'That the site refuses the click'), B('لا خطر، فهذا هو الحل المعتاد', 'There is none, as this is the usual way')], B('الخطأ كان سؤالاً: أي الثلاثة تقصد؟ و`.first` تجيب بلا تفكير. ومع زر إلغاء يعني هذا إلغاء طلب شخص آخر.', 'The error was a question: which of the three do you mean? A `.first` answers without thinking, and with a button for cancelling that is the order of somebody else.')),
    Q(B('كتب زميل `time.sleep(5)` بعد كل ضغطة. ما الذي يبقى خطأ؟', 'A colleague wrote a `time.sleep(5)` after each click. What is still wrong?'), [B('يوم بطيء يحتاج إلى أكثر من ذلك', 'On a slow day that is not enough'), B('خمس ثوان ممنوعة في Playwright', 'Playwright does not allow five seconds'), B('الصفحة تتوقف في أثناء الانتظار', 'The page stands still while it waits'), B('لا شيء، فالانتظار دائماً آمن', 'Nothing, as waiting is always safe')], B('وفي الأيام السريعة تضيع خمس ثوان مع كل ضغطة. انتظر الحالة نفسها بـ expect: تكمل فور حدوثها، وتقول لك إن لم تحدث.', 'And on the fast days five seconds are lost with each click. Wait for the state itself with an expect: it goes on at once, and it tells you when the thing did not happen.')),
    Q(B('نافذة «ما الجديد» تظهر أحياناً وتغطي الأزرار. ما أنظف علاج؟', 'A window with news shows up now and then, and covers the buttons. What is the cleanest remedy?'), [B('`page.add_locator_handler` يغلقها حين تظهر', 'A `page.add_locator_handler` that closes it when it comes'), B('`click(force=True)` على كل زر في الصفحة', 'A `click(force=True)` on each button of the page'), B('`time.sleep(10)` حتى تختفي وحدها', 'A `time.sleep(10)`, until it goes away'), B('إعادة تحميل الصفحة بعد كل ضغطة', 'Load the page again after each click')], B('تكتبه مرة، ويعمل متى ظهرت النافذة. أما force فتضغط من فوق الغطاء، وقد لا يصل شيء إلى الزر.', 'You write it once, and it works whenever the window shows up. A force clicks in spite of the cover, and perhaps nothing reaches the button.')),
    Q(B('كيف تعرف أن الجلسة المحفوظة في الملف ما زالت صالحة؟', 'How do you know whether the session in the file is still good?'), [B('أفتح صفحة، وأنظر أين وصلت', 'I open a page, and see where I am'), B('أقرأ تاريخ الانتهاء في الملف', 'I read the date of its end in the file'), B('أنظر إلى عمر الملف على القرص', 'I look at the age of the file'), B('أسجّل الدخول من جديد كل مرة', 'I sign in again each time')], B('التاريخ عندك، والقرار عند الخادم: قد ينهي الجلسة قبل ذلك. افتح الصفحة وانتظر أحد أمرين: القائمة، أو صفحة الدخول.', 'You have the date, and the server decides: it may end the session before that. Open a page, and wait for one of two things: the menu, or the sign-in page.')),
    Q(B('تغيّرت كلمة المرور في منتصف الليل. ما أفضل نهاية لليلة؟', 'The password was changed at midnight. What is the best end of the night?'), [B('محاولة واحدة، ثم رسالة لإنسان', 'One try, then a message to a person'), B('محاولة كل ساعة حتى الصباح', 'One try each hour until the morning'), B('خمس محاولات، ثم الإيقاف', 'Five tries, and then it stops for the night'), B('طلب كلمة جديدة بالبريد تلقائياً', 'It asks for a new password by email')], B('كلمة المرور المرفوضة لن تصير صحيحة وحدها. وكل محاولة تقرّب قفل الحساب، فلا يستطيع أحد أن يعمل في الصباح.', 'A refused password does not become right by itself. Each try brings the lock closer, and then nobody can work in the morning.')),
    Q(B('لماذا لا يلتقط الكود الذي يعيد المحاولة الخطأ `SignInFailed`؟', 'Why does the code that tries again not catch a `SignInFailed`?'), [B('لأن الإعادة هنا تضر', 'As trying again does harm here'), B('لأنه خطأ من Playwright نفسه', 'As it is an error of Playwright itself'), B('لأنه لا يحدث إلا مرة في العام', 'As it happens only once a year'), B('لأن Python لا تسمح بالتقاطه', 'As Python does not let you catch it')], B('لذلك له نوع وحده: يمر من كل دوال الإعادة ويصل إلى الأعلى. لو كان `Exception` عادياً لأعادته أول دالة تقابله.', 'That is why it is a type of its own: it passes all that tries again, and gets to the top. As a plain `Exception` it would be tried again by the first function it meets.')),
    Q(B('البوابة تطلب رمز الهاتف مرة كل أسبوع. متى ترسل التنبيه إلى من يجدد الجلسة؟', 'A portal asks for a code from the phone once a week. When do you write to the person who renews the session?'), [B('قبل انتهائها بيوم', 'A day before it ends'), B('بعد أول ليلة فاشلة', 'After the first night that failed'), B('كل صباح، احتياطاً', 'Each morning, to be safe'), B('حين يسأل أحد عن التقرير', 'When somebody asks for the report')], B('في الملف تاريخ انتهاء يكفي لهذا. ورسالة كل صباح لا يقرؤها أحد بعد أسبوعين، ومنها المهمة.', 'The file has a date that is good enough for this. A message each morning is not read any more after two weeks, and that includes the one that matters.')),
    Q(B('الإذن يسمح بـ `/orders`، والبرنامج وجد رابط `/invoices`. ماذا يفعل؟', 'The permission allows `/orders`, and the program has found a link to `/invoices`. What does it do?'), [B('يرفض، ويقول لماذا', 'It refuses, and says why'), B('يفتحها، فالحساب نفسه يراها', 'It opens it, as the same account can see it'), B('يفتحها مرة واحدة فقط للتجربة', 'It opens it once, as a trial'), B('يفتحها ليلاً، حين لا يعمل أحد', 'It opens it at night, when nobody works')], B('ما يستطيع الحساب أن يراه ليس ما وُعد به المورد. والبرنامج الذي يقرأ الإذن يتذكر ذلك بعد أن ينساه الجميع.', 'What the account is able to see is not what the supplier agreed to. A program that reads the permission still knows it when everybody else has forgotten.')),
    Q(B('كتب البرنامج `PO-7` في حقل يقبل 20 حرفاً، واسم العميل 34 حرفاً. ما الذي يكشف القطع؟', 'A field takes 20 letters, and the name of a customer has 34. What shows you that it was cut?'), [B('أقرأ الحقل ثانية وأقارن', 'I read the field again, and compare'), B('رسالة خطأ من المتصفح في السجل', 'An error of the browser in the log'), B('`fill` ترفع خطأ عند القطع دائماً', 'A `fill` always raises an error when it is cut'), B('لا شيء قبل أن يشتكي العميل', 'Nothing, before the customer complains')], B('الصفحة التي ترفض ليست خطراً. الخطر في التي تقبل وتغيّر. قراءة النموذج قبل الحفظ سطر واحد: `input_value()`.', 'A page that refuses is not dangerous. One that accepts and changes things is. To read the form with an `input_value()` before you save it is a single line.')),
    Q(B('عندك ملف `entered.txt` فيه ما أدخلته أمس. لماذا تسأل البوابة على أي حال؟', 'You have a file `entered.txt` with what you entered yesterday. Why do you ask the portal all the same?'), [B('هي وحدها تعرف ما حدث', 'The portal knows what really happened'), B('لأن قراءة الملف أبطأ من البوابة', 'As the file is slower to read than the portal'), B('لأن البوابة تطلب ذلك في شروطها', 'As the portal asks for it in its terms'), B('لأن الملفات النصية لا تُقفل', 'As text files cannot be locked')], B('إن انقطعت الكهرباء بين الحفظ والكتابة في الملف، فالملف يقول «لم يدخل»، والطلب هناك. اسأل صاحب الحقيقة.', 'If the power fails between the saving and the line in the file, the file says “not entered”, and the order is there. Ask the one who knows the truth.')),
    Q(B('أين تكتب مرجعك `PO-3001` حين لا يوجد له حقل في النموذج؟', 'Where do you write your reference `PO-3001` when the form has no field for it?'), [B('في حقل الملاحظات', 'In the field for notes'), B('في اسم العميل، بعد الاسم', 'In the name of the customer, at its end'), B('في ملف عندي فقط', 'Only in a file of my own'), B('لا أكتبه، وأبحث بالمبلغ وحده', 'Nowhere, and I search by the amount alone')], B('المهم أن يحمله الطلب نفسه في البوابة، حتى تبحث عنه بعد الانقطاع. وفي الاسم سيظهر على فاتورة العميل.', 'The order itself has to carry it in the portal, so that you can search for it after a break. In the name it would show up on the invoice of the customer.')),
    Q(B('نزل `orders.csv` وحجمه 2 كيلوبايت، وأمس كان 300. ما أول احتمال؟', 'The `orders.csv` that came down is 2 KB, and yesterday it was 300. What do you think of first?'), [B('أنه صفحة دخول باسم ملف', 'That it really is a sign-in page'), B('أن المورد ضغط البيانات أكثر', 'That the supplier packs the data more tightly'), B('أن القرص امتلأ هذه الليلة', 'That the disk got full during this night'), B('أن المتصفح غيّر الترميز', 'That the browser changed the encoding')], B('انتهت الجلسة، والموقع أرسل صفحة الدخول بدل الملف. لذلك افتح كل ملف تحمّله: الأعمدة، والصفوف، وهل هو ما طلبته.', 'The session was over, and the site sent its sign-in page in place of the file. So open each file that you download: the columns, the rows, and whether it is what you asked for.')),
    Q(B('في كودك `page.on("dialog", lambda d: d.accept())`. ما الذي ينقصه؟', 'Your code has a `page.on("dialog", lambda d: d.accept())`. What is missing?'), [B('أن يقارن نص السؤال كاملاً', 'It has to compare the whole question'), B('أن ينتظر ثانية قبل الجواب', 'It has to wait a second before it answers'), B('أن يأخذ صورة للسؤال أولاً', 'It has to take a picture of the question'), B('أن يكتب الجواب في السجل', 'It has to write the answer into the log')], B('غداً قد يسأل الموقع: «هل تحذف الكل؟». «نعم» مسموحة لسؤال واحد نعرف نصه ورقم الطلب الذي فيه، والباقي «لا».', 'Tomorrow the site may ask, “delete them all?” A yes is for one question, whose text we know, with the number of the order in it. All others get a no.')),
    Q(B('ضغطت رابط الفاتورة، و`page.url` لم يتغير. أين الفاتورة؟', 'You clicked the link to an invoice, and `page.url` is the same as before. Where is the invoice?'), [B('في تبويب جديد', 'In a new tab'), B('ضاعت، ويجب أن أضغط ثانية', 'It is lost, and I have to click again'), B('في ذاكرة المتصفح المؤقتة فقط', 'Only in the cache of the browser'), B('في الصفحة، لكنها تحت الجدول', 'On the page, but below the table')], B('المتغير page يبقى الصفحة القديمة دائماً. ابدأ الانتظار بـ expect_popup، ثم اضغط، وخذ الصفحة الجديدة من value.', 'The variable page always stays the old page. Begin to wait with an expect_popup, then click, and take the new page from its value.')),
    Q(B('الملف فيه 600 طلب جديد، والشركة تطلب نحو 20 كل يوم. ماذا يفعل البرنامج؟', 'A file has 600 new orders, and the company orders about 20 a day. What does the program do?'), [B('يتوقف قبل أول طلب، ويسأل', 'It stops before the first of them, and asks'), B('يدخل 20 منها، ويترك الباقي للغد', 'It enters 20, and leaves the rest for tomorrow'), B('يدخلها كلها، فالملف هو الأمر', 'It enters them all, as the file is the order'), B('يدخلها ببطء كي لا يثقل على البوابة', 'It enters them slowly, to be kind to the portal')], B('ملف كهذا هو غالباً ملف العام الماضي. حد معقول، مكتوب قبل أن تحتاج إليه، هو السؤال الذي كان إنسان سيسأله.', 'A file like this is most often the one of last year. A sensible limit, written before you need it, is the question that a person would ask.')),
    Q(B('الجدول يعرض 12.5، والجواب من الخادم فيه `12.4875`. أيهما تجمع؟', 'The table shows 12.5, and the answer of the server has `12.4875`. Which of them do you add up?'), [B('ما في الجواب', 'The one in the answer'), B('ما على الشاشة، فهو الرسمي', 'The one on the screen, as it is official'), B('متوسط الاثنين، ثم أقرّب', 'The average of both, and then I round'), B('أيهما، فالفرق صغير جداً', 'Either, as the difference is tiny')], B('الشاشة تقرّب ليقرأ إنسان. والفرق الصغير يصير كبيراً حين تجمعه أربعين ألف مرة.', 'The screen rounds for people. A tiny difference is no longer tiny when you add it up forty thousand times.')),
    Q(B('رفض الموقع `requests` بـ `403`، ويقبل المتصفح. زميل يقترح أن نقلّد المتصفح في الترويسات. ما رأيك؟', 'A site refuses `requests` with a `403`, and accepts a browser. A colleague wants to copy the headers of the browser. What do you say?'), [B('لا، نسأل صاحب الموقع', 'No, we ask the owner of the site'), B('نعم، ما دامت البيانات لنا', 'Yes, as long as the data is ours'), B('نعم، لكن في الليل فقط', 'Yes, but only at night'), B('نعم، مع عنوان جديد كل ساعة', 'Yes, with a new address each hour')], B('الموقع قال إنه لا يريد برامج من هذا الباب. التنكر يخفي عنك الجواب ولا يغيّره، وقد يخسر الشركة حسابها.', 'The site has said that it does not want programs at this door. A disguise hides the answer and does not change it, and it may cost the company its account.')),
    Q(B('أوقفت كل طلب نوعه `script` فصار الجدول فارغاً. لماذا؟', 'You stopped each request of the type `script`, and the table is empty. Why?'), [B('الجافاسكربت ترسم الجدول', 'It is JavaScript that draws the table'), B('الموقع لاحظ ذلك وعاقبني', 'The site has noticed, and punishes me'), B('الجدول صورة، والصور متوقفة', 'The table is a picture, and those are stopped'), B('الجلسة تنتهي مع كل طلب متوقف', 'The session ends with each stopped request')], B('أوقف الصور والخطوط وأسماء الغرباء. وبعد كل قاعدة جديدة قارن الأرقام بما كانت قبلها.', 'Stop pictures, fonts and the names of strangers. After each new rule, compare the numbers with those from before.')),
    Q(B('بعد الدخول نقلت القراءة إلى `requests`. لماذا يبقى الحفظ في المتصفح؟', 'After signing in, you moved the reading to `requests`. Why does the saving stay in the browser?'), [B('الصفحة تفحص أشياء قبل الإرسال', 'The page checks before it sends'), B('`requests` لا تستطيع أن ترسل بيانات', 'A `requests` is not able to send data'), B('لأن الحفظ أسرع في المتصفح', 'As saving is faster in a browser'), B('لأن البوابة تعد الضغطات', 'As the portal counts the clicks')], B('العنوان الداخلي قد يقبل كمية صفر أو مدينة لا توجد، لأن النموذج كان يمنعها قبله. القراءة الخطأ تُعاد، والحفظ الخطأ يبقى.', 'The internal address may accept a quantity of zero or a city that does not exist, as the form always stopped those. A wrong read can be done again, and a wrong save stays.')),
    Q(B('تعطل الخادم فأعاد `500`، ورسمت الصفحة جدولاً فارغاً. ماذا يجب أن يعيد برنامجك؟', 'The server broke down with a `500`, and the page drew an empty table. What should your program return?'), [B('خطأ، لا قائمة', 'An error, and no list'), B('`[]`، فالجدول فارغ فعلاً', '`[]`, as the table really is empty'), B('قائمة أمس، مع تاريخ اليوم', 'The list of yesterday, with the date of today'), B('`None`، ومن يقرؤها يفهم', '`None`, and whoever reads it will understand')], B('القائمة الفارغة معناها «لا طلبات»، وسيصدّقها من بعدك ويلغي كل شيء. اليوم المعطل يجب ألا يشبه اليوم الهادئ.', 'An empty list means “no orders”, and whoever comes next will believe it, and cancel everything. A broken day must not look like a quiet one.')),
    Q(B('في كائن الصفحة دالة اسمها `click_blue_button()`. ما الأفضل؟', 'A page object has a function called `click_blue_button()`. What is better?'), [B('`save(order)`، وتنتظر رقم الطلب', 'A `save(order)` that waits for the number'), B('`click_button_3()`، فاللون يتغير', 'A `click_button_3()`, as colours change'), B('`click(color="blue")` لكل الأزرار', 'A `click(color="blue")` for all buttons'), B('دالة لكل زر، ولكل حقل، في كل صفحة', 'A function for each button and each field')], B('الفعل يقول ما يريده العمل، وينتظر نتيجته. من يقرأ البرنامج لا يحتاج إلى أن يعرف أن هناك زراً.', 'The action says what the business wants, and waits for the result. Whoever reads the program does not have to know that there is a button.')),
    Q(B('الرسالة `Timeout 10000ms exceeded`، وفي السطر الخامس `element is not enabled`. ما السبب؟', 'The message is `Timeout 10000ms exceeded`, with `element is not enabled` in the fifth line. What is the reason?'), [B('الزر موجود، لكنه رمادي', 'The button is there, but greyed out'), B('الزر غير موجود على الصفحة', 'There is no such button on the page'), B('الشبكة أبطأ من عشر ثوان', 'The network takes more than ten seconds'), B('المتصفح أقدم من المكتبة', 'The browser is older than the library')], B('ربما ينقص حقل في النموذج. ومن يحفظ السطر الأول فقط لن يعرف ذلك أبداً: السطر الأول هو نفسه في كل الحالات.', 'Perhaps a field of the form is missing. Whoever saves only the first line will never know, as that line is the same in every case.')),
    Q(B('طلبات الساعة 00:30 تظهر على الخادم بتاريخ أمس. ما العلاج؟', 'Orders from 00:30 have the date of yesterday on the server. What is the remedy?'), [B('`timezone_id="Asia/Riyadh"` في السياق', 'A `timezone_id="Asia/Riyadh"` in the context'), B('أضيف ثلاث ساعات إلى كل تاريخ أقرؤه', 'Add three hours to each date that I read'), B('أشغّل البرنامج بعد الثالثة صباحاً', 'Run the program after three in the morning'), B('أحذف الطلبات التي قبل الواحدة', 'Delete the orders from before one o’clock')], B('المتصفح يعرض الوقت حسب مكانه. اكتب المكان واللغة وعرض النافذة في السياق، فلا يتركها البرنامج للخادم.', 'A browser shows times for the place where it is. Write the place, the language and the width of the window into the context, and do not leave them to the server.')),
    Q(B('طلب فشل، ثم نجح طلبان، ثم فشل طلب، ثم نجح ثلاثة. هل تتوقف؟', 'One order fails, two work, one fails, and three work. Do you stop?'), [B('لا، الفشل متفرق', 'No, as they are not in a row'), B('نعم، فقد فشل اثنان', 'Yes, as two have failed'), B('نعم، عند أول فشل دائماً', 'Yes, always at the first one'), B('أعيد الليلة من أول طلب', 'I begin the night again from the first order')], B('الفشل المتفرق يخص الطلب، والمتتابع يخص الموقع. لذلك يعود العدّاد إلى الصفر بعد كل نجاح.', 'Failures here and there are about the orders, and failures in a row are about the site. That is why the count goes back to zero after each success.')),
    Q(B('انطفأ الجهاز بعد الطلب 40 من 100. ما خطة الصباح؟', 'The computer went off after order 40 of 100. What is the plan for the morning?'), [B('أشغّل الملف نفسه مرة أخرى', 'Run the same file again'), B('أحذف أول أربعين سطراً ثم أشغّله', 'Delete the first forty lines, and run it'), B('ألغي الأربعين، وأبدأ من جديد', 'Cancel the forty, and begin again'), B('أدخل الستين الباقية بيدي', 'Enter the other sixty by hand')], B('البرنامج يسأل عن كل مرجع قبل أن يدخله، فالأربعون «موجودة من قبل». وحذف الأسطر باليد يخطئ في السطر 41.', 'The program asks for each reference before it enters it, and so the forty are “there already”. Whoever deletes lines by hand gets number 41 wrong.')),
    Q(B('في المشروع: لماذا لا يستورد `robot.py` شيئاً من Playwright؟', 'In the project, why does `robot.py` import nothing from Playwright?'), [B('لنختبر قراراته في ثانية', 'To test its decisions in a second'), B('لأن Playwright لا تعمل في ملفين', 'As Playwright does not work in two files'), B('ليعمل البرنامج على الهاتف', 'So that the program runs on a phone'), B('لتقليل عدد أسطر المشروع كله', 'To have fewer lines in the whole project')], B('بوابة صغيرة في الذاكرة تكفي، ونستطيع أن نقطعها عند كل خطوة. جرّب ذلك مع متصفح حقيقي وستنتظر ساعة.', 'A small portal in memory is enough, and we can break it at every single step. Try that with a real browser, and you wait for an hour.')),
    Q(B('الكمية في الملف `1,5`. لماذا تذهب إلى إنسان، و`1,200` لا تذهب؟', 'A quantity in the file is `1,5`. Why does it go to a person, and `1,200` does not?'), [B('`1,5` لها أكثر من معنى', '`1,5` can mean more than one thing'), B('`1,5` عدد صغير جداً لطلب', '`1,5` is too small for an order'), B('`1,200` هي الشكل الذي تحبه Excel', '`1,200` is the form that Excel likes'), B('لأن البوابة لا تقبل الفواصل', 'As the portal does not accept commas')], B('ربما واحد ونصف، وربما خمسة عشر. أما ثلاثة أرقام بعد الفاصلة فلها هنا معنى واحد. ما له معنى واحد نفهمه، والباقي سؤال.', 'It may be one and a half, or fifteen. Three digits after the comma have only one meaning here. What has one meaning we understand, and the rest is a question.')),
    Q(B('طلبت 400 طلب من البوابة، والملف فيه 200. ماذا تفعل بالملف؟', 'The portal says that it has 400 orders, and the report has 200 lines. What do you do with the file?'), [B('لا أحفظه، وأقول لماذا', 'I do not save it, and say why'), B('أحفظه، فنصفه أفضل من لا شيء', 'I save it, as half is better than nothing'), B('أكرر أسطره حتى تصير 400', 'I repeat its lines until there are 400'), B('أحفظه، وأكتب «ناقص» في السجل', 'I save it, and write “not complete” in the log')], B('الملف سيُفتح غداً بلا سجل بجانبه، وسيُجمع كأنه كامل. تقرير غير موجود يسأل عنه الناس، والناقص يصدّقونه.', 'Tomorrow somebody opens the file with no log next to it, and adds it up as if it were complete. People ask about a report that is missing, and they believe one with half in it.')),
    T(B('أكمل، لتنتظر ملفاً قبل أن تضغط الزر: ‏`with page.____() as coming:`', 'Complete it, to wait for a file before you click the button: `with page.____() as coming:`'), ['expect_download'], B('ثم الضغطة داخلها، ثم `coming.value.save_as(path)`. والملف يُحذف مع إغلاق المتصفح إن لم تحفظه.', 'Then the click inside it, and then a `coming.value.save_as(path)`. If you do not save it, the file is gone when the browser closes.')),
    T(B('أكمل، لتختار مدينة بالاسم الذي يراه الناس: ‏`page.get_by_label("City").select_option(____="Abha")`', 'Complete it, to choose a city by the name that people see: `page.get_by_label("City").select_option(____="Abha")`'), ['label'], B('ولها أيضاً value، وهي ما في HTML. الاسم الظاهر أوضح لمن يقرأ الكود.', 'There is a value as well, which is what the HTML has. The name that people see is clearer for whoever reads the code.')),
    T(B('أكمل، ليبقى مربع الاختيار مختاراً مهما كانت حالته: ‏`box.____(True)`', 'Complete it, so that a checkbox is on, whatever it was before: `box.____(True)`'), ['set_checked'], B('ومرتان مثل مرة. أما `click()` فتقلب الحالة، فتلغي ما كان مختاراً.', 'Twice is the same as once. A `click()` turns it around, and switches off what was on.')),
    T(B('أكمل، ليظهر المتصفح على الشاشة وأنت تبحث عن خطأ: ‏`p.chromium.launch(____=False)`', 'Complete it, to see the browser while you look for a mistake: `p.chromium.launch(____=False)`'), ['headless'], B('ومعها `slow_mo=300` لتلحق عينك بالضغطات. وعلى الخادم لا شاشة، فاتركها كما هي.', 'A `slow_mo=300` next to it lets your eye follow the clicks. A server has no screen, so leave it alone there.')),
    T(B('أكمل، لتوقف طلب الصور والخطوط: ‏`route.____()`', 'Complete it, to stop a request for a picture or a font: `route.____()`'), ['abort'], B('كأن الشبكة مقطوعة لهذا الطلب وحده. والباقي يمر بـ `route.continue_()`.', 'It is as if the network were down for this request only. The others pass with a `route.continue_()`.')),
    T(B('المهلة 10 ثوان، و200 طلب فشلت كلها بها، واحداً بعد الآخر. كم دقيقة ضاعت؟ اكتب الرقم بلا كسور.', 'With a limit of 10 seconds, 200 orders all ran out of time, one after another. How many whole minutes were lost?'), ['33'], B('ألفا ثانية. وبالمهلة الافتراضية (30 ثانية) تصير مئة دقيقة. لذلك نتوقف بعد ثلاثة متتابعة.', 'It is two thousand seconds. With the usual limit of 30 it would be a hundred minutes. That is why we stop after three in a row.'), null, 'print(200 * 10 // 60)'),
    T(B('ماذا يطبع هذا؟\n\n```\nfound = ["PO-10", "PO-1", "PO-11"]\nprint(len([r for r in found if "PO-1" in r]), len([r for r in found if r == "PO-1"]))\n```', 'What does this print?\n\n```\nfound = ["PO-10", "PO-1", "PO-11"]\nprint(len([r for r in found if "PO-1" in r]), len([r for r in found if r == "PO-1"]))\n```'), ['3 1'], B('البحث في البوابة يعمل كالأول: يجد كل ما فيه النص. والقرار لك، بالثاني.', 'The search of the portal works like the first: it finds all that contain the text. You decide with the second.'), null, 'found = ["PO-10", "PO-1", "PO-11"]\nprint(len([r for r in found if "PO-1" in r]), len([r for r in found if r == "PO-1"]))'),
    T(B('ماذا يطبع هذا؟\n\n```\nrow = 0\nfor ok in [False, False, True, False, False]:\n    row = 0 if ok else row + 1\nprint(row)\n```', 'What does this print?\n\n```\nrow = 0\nfor ok in [False, False, True, False, False]:\n    row = 0 if ok else row + 1\nprint(row)\n```'), ['2'], B('أربعة فشلت، لكن اثنين فقط متتابعان في الآخر. النجاح في الوسط أعاد العدّاد إلى الصفر.', 'Four have failed, and only two in a row at the end. The success in the middle set the count back to zero.'), null, 'row = 0\nfor ok in [False, False, True, False, False]:\n    row = 0 if ok else row + 1\nprint(row)'),
    T(B('ماذا يطبع هذا؟\n\n```\nallowed = "/orders"\nfor path in ["/orders/7", "/ordersarchive"]:\n    print(path == allowed or path.startswith(allowed + "/"), end=" ")\n```', 'What does this print?\n\n```\nallowed = "/orders"\nfor path in ["/orders/7", "/ordersarchive"]:\n    print(path == allowed or path.startswith(allowed + "/"), end=" ")\n```'), ['True False'], B('الشرطة في آخر المسار هي ما يفصل صفحة من صفحات الطلبات عن صفحة أخرى يبدأ اسمها بالحروف نفسها.', 'The slash at the end is what tells a page of the orders from another page whose name begins with the same letters.'), null, 'allowed = "/orders"\nfor path in ["/orders/7", "/ordersarchive"]:\n    print(path == allowed or path.startswith(allowed + "/"), end=" ")'),
    O(B('انقطع الخط بعد ضغطة الحفظ. رتّب ما يفعله الروبوت.', 'The line went down after the click on save. Put in order what the robot does.'), [B('لا يضغط على شيء', 'It clicks on nothing'), B('يبحث عن المرجع في البوابة', 'It searches the portal for the reference'), B('يدخل الطلب إن لم يجده', 'It enters the order if it is not there'), B('يبحث عنه مرة أخرى ليتأكد', 'It searches once more, to be sure'), B('يكتب الرقم في التقرير', 'It writes the number into the report')], B('يبدأ بنظرة وينتهي بنظرة. لذلك تستطيع أن تعيده متى شئت، ويبقى الطلب واحداً.', 'It begins with a look, and it ends with one. That is why you can run it again whenever you like, and there is still one order.')),
    O(B('رتّب بناء روبوت لبوابة جديدة.', 'Put in order how to build a robot for a new portal.'), [B('أسأل عن API وعن الإذن', 'Ask about an API, and for permission'), B('أمشي الطريق بيدي مرة', 'Walk the way by hand, once'), B('أكتب القرارات بلا متصفح', 'Write the decisions, without a browser'), B('أكتب ما يضغط ويقرأ', 'Write the part that clicks and reads'), B('أجرّبه على أيام سيئة', 'Try it on bad days'), B('أتركه يعمل ليلاً', 'Let it work at night')], B('من يبدأ بالضغطات يعرف متأخراً أن المورد كان سيرسل ملفاً. ومن يتركه ليلاً قبل الأيام السيئة يعرفها في الصباح.', 'Whoever begins with the clicks learns late that the supplier would have sent a file. Whoever lets it work at night before the bad days learns about those in the morning.')),
    O(B('رتّب هذه الطرق لأخذ بيانات من مورد، من الأفضل إلى الأخير.', 'Put these ways to get data from a supplier in order, from the best to the last one.'), [B('API رسمي بمفتاح لك', 'An official API, with a key of your own'), B('ملف يرسلونه كل صباح', 'A file that they send each morning'), B('عنوان داخلي وافقوا عليه', 'An internal address that they agreed to'), B('متصفح يقرأ الشاشة', 'A browser that reads the screen')], B('كل خطوة إلى الأسفل فيها وعد أقل، وتنكسر أكثر. والمتصفح مكانه حين لا يوجد باب غيره.', 'With each step down there is less of a promise, and it breaks more often. A browser is for when there is no other door.'))
  ]
};
