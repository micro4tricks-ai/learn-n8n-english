// Python week 24, day 5 — showing, agreeing and handing over: a repository that a stranger can run, an estimate with a range, an offer with a clear end, the hand-over of code, and a report each month.
// Checked 2026-12-30: all examples ran. The hours and riyals here are numbers of the examples, and not market prices. Clients, prices, contracts and support in detail: week 24 of the n8n track.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('تعرضه، وتتفق عليه، وتسلّمه', 'Show it, agree on it, hand it over'),
  goal: B('تحول كوداً يعمل عندك إلى عمل يفهمه غيرك: مستودع يشغّله غريب، وعرض له نهاية واضحة، وتسليم لا يحتاج إليك بعده.',
    'You turn code that works for you into work that others understand: a repository that a stranger can run, an offer with a clear end, and a hand-over after which nobody needs you.'),
  learn: [
    L(B('مستودع يشغّله غريب', 'A repository that a stranger can run'),
      B('من يفتح مستودعك يعطيه دقيقتين. وأول سؤال عنده ليس «كيف كُتب؟» بل «ماذا يفعل، وهل يعمل؟». فاكتب README بهذا الترتيب:\n\n1. **المشكلة والنتيجة في سطرين**، بلغة صاحب المتجر: «يستقبل الطلبات، ويرسل كل صباح تقرير أمس».\n2. **صورة أو ناتج حقيقي**، قبل أي شرح.\n3. **التشغيل بأمر واحد**، ببيانات تجربة، بلا حساب ولا مفتاح. في مشروع الأسبوع: `python demo.py`.\n4. ماذا اختبرت، وكيف تُشغّل الاختبارات. والعلامة الخضراء من GitHub Actions.\n5. **الحدود**: ما لا يفعله. هذا السطر يصنع ثقة أكثر من قائمة طويلة من المزايا.\n\nوكم مشروعاً؟ ثلاثة جيدة أفضل من عشرين نصف مكتملة. وعندك مادتها: تقرير Excel (الأسبوع 11)، وواجهة مع n8n (21)، ومشروع هذا الأسبوع.\n\n**وما لا يدخل أبداً:** بيانات عميل، ولا اسمه بلا إذن مكتوب، ولا مفتاح، ولا كود كتبته بأجر لغيرك إلا إن سمح الاتفاق. اصنع بيانات من خيالك، وقل إنها كذلك.\n\n**ولا تكتب رقماً لم تقسه.** «يوفر 80% من الوقت» يسأل عنها أول عميل جاد. و«ثلاثون اختباراً، ويعمل منذ شهر على بيانات تجربة» جملة أصغر، ولا تنهار عند أول سؤال.\n\nوالمثال يفحص README كما يفحص `check.py` الكود.',
        'Somebody who opens your repository gives it two minutes. Their first question is not “how was it written?” but “what does it do, and does it work?” So write the README in this order:\n\n1. **The problem and the result in two lines**, in the words of a shop owner: “It takes the orders, and sends the report of yesterday each morning.”\n2. **A picture or real output**, before any explanation.\n3. **One command to run it**, with trial data, without an account and without a key. In the project of this week: `python demo.py`.\n4. What you tested, and how to run the tests. And the green mark of GitHub Actions.\n5. **The limits**: what it does not do. This line makes more trust than a long list of features.\n\nHow many projects? Three good ones are better than twenty that are half finished. You have what you need: an Excel report (week 11), an API with n8n (21), and the project of this week.\n\n**What never goes in:** data of a customer, their name without a written yes, a key, or code that you were paid to write for somebody else, unless the agreement allows it. Make data up, and say that you did.\n\n**Do not write a number that you did not measure.** “Saves 80% of the time” is what the first serious customer asks about. “Thirty tests, and it has run for a month on trial data” is a smaller sentence, and does not fall at the first question.\n\nThe example checks a README, as `check.py` checks code.'),
      `import re

NEEDED = {"what it does": r"^# .+\\n+\\w.{30,}", "how to run it": r"^\`\`\`", "tests": r"\\btests?\\b", "limits": r"^## .*(limits|does not do)"}

def gaps(readme):
    found = [name for name, shape in NEEDED.items() if not re.search(shape, readme, re.M | re.I)]
    for number in re.findall(r"\\b\\d+ ?%", readme):
        found.append(f"{number}: did you measure it?")
    if re.search(r"(key|token|password)\\s*=\\s*\\S{8,}", readme, re.I):
        found.append("a secret?")
    return found

first = """# shop

My best project. Saves 80% of the time!
"""
better = """# Shop desk

Takes the orders of a small shop, and sends the report of yesterday each morning.

\`\`\`
python demo.py
\`\`\`

Thirty tests run on each push: \`python check.py\`.

## What it does not do
No payments, and one shop only.
"""
print(gaps(first))
print(gaps(better))`,
      B('README يبدأ بقائمة المكتبات والإصدارات. الزائر ما زال لا يعرف ماذا يفعل البرنامج، وأغلق الصفحة.', 'The README starts with a list of libraries and versions. The visitor still does not know what the program does, and has closed the page.'), { run: 1 }),
    L(B('كم يأخذ؟ مدى، لا رقم', 'How long will it take? A range, not a number'),
      B('يسألك صاحب العمل: كم يوماً؟ فتقول «ثلاثة»، وأنت تفكر في الكود وحده. ثم يأتي ملف Excel بترميز غريب، ومفتاح يتأخر أسبوعاً، وصفحة لا أحد يعرف كلمة سرها.\n\nفافعل هذا بدلاً من التخمين:\n\n**1. قسّم حتى تصير كل قطعة أقل من يوم.** ما لا تستطيع أن تقسمه لا تفهمه بعد.\n\n**2. لكل قطعة ثلاثة أرقام**: إن سار كل شيء جيداً، والأغلب، وإن ساء. والمتوقع: `(جيد + 4 × الأغلب + سيئ) ÷ 6`.\n\n**3. أضف ما يُنسى دائماً**: الأسئلة والاجتماعات، والاختبار ببيانات حقيقية، والنشر، والتوثيق، والتسليم. في المثال هي نصف الساعات.\n\n**4. قل مدى**: «بين 20 و27 ساعة». والقطعة التي مداها واسع هي ما تسأل عنه قبل أن تبدأ. أو اقترح **تجربة صغيرة مدفوعة**: نصف يوم على ملف حقيقي، ثم رقم أدق.\n\n**5. اكتب ما حدث فعلاً.** بعد ثلاثة مشاريع تعرف أنك تنسى دائماً الثلث. هذا الرقم عن نفسك أثمن من أي قاعدة.\n\nوالسعر؟ ساعاتك مضروبة في أجر ساعة يكفيك، زائد ما تدفعه (خادم، أو نموذج)، زائد مدى للخطر. والأرقام في المثال **أرقام مثال، لا أسعار سوق**. وكيف تختار أجر ساعتك في مسار n8n، الأسبوع 24، اليوم 3.',
        'The owner asks you: how many days? You say “three”, and think only of the code. Then comes an Excel file with a strange encoding, a key that is a week late, and a page whose password nobody knows.\n\nDo this instead of guessing:\n\n**1. Cut it up until each piece takes less than a day.** What you cannot cut up, you do not understand yet.\n\n**2. Three numbers for each piece**: if all goes well, most likely, and if it goes badly. Expect `(good + 4 × likely + bad) ÷ 6`.\n\n**3. Add what is always forgotten**: questions and meetings, testing with real data, the release, the documentation, the hand-over. In the example these are half of the hours.\n\n**4. Say a range**: “between 20 and 27 hours”. The piece with a wide range is the one to ask about before you start. Or offer **a small paid trial**: half a day with a real file, and then a better number.\n\n**5. Write down what really happened.** After three projects you know that you always forget a third. This number about yourself is worth more than any rule.\n\nAnd the price? Your hours, times an hourly rate that you can live on, plus what you pay (a server, a model), plus something for the risk. The numbers in the example are **numbers of an example, and not market prices**. How to choose your hourly rate is in the n8n track, week 24, day 3.'),
      `pieces = [   # hours: if all goes well, most likely, if it goes badly
    ("read the Excel files",       2, 3, 8),
    ("the report",                 2, 3, 5),
    ("send it through n8n",        1, 2, 4),
    ("questions and meetings",     2, 3, 5),
    ("tests with real data",       2, 3, 6),
    ("release and documentation",  2, 4, 6),
]

def expected(good, likely, bad):
    return (good + 4 * likely + bad) / 6

total = sum(expected(*p[1:]) for p in pieces)
low, high = sum(p[1] for p in pieces), sum(p[3] for p in pieces)
print(f"expected {total:.1f} hours; best {low}, worst {high}")

widest = max(pieces, key=lambda p: p[3] - p[1])
print("ask about this first:", widest[0])

RATE = 100                                       # riyals per hour: a number for this example only
safe = (total + high) / 2                        # between what we expect and the worst
print(f"we say: {total:.0f} to {safe:.0f} hours, so {total * RATE:.0f} to {safe * RATE:.0f} SAR")`,
      B('قلت رقماً واحداً لترضي العميل. صار في ذهنه وعداً، وكل ساعة بعده تأخير، مع أنك لم تخطئ في شيء.', 'You said one number to please the customer. In their head it became a promise, and each hour after it is a delay, although you did nothing wrong.'), { run: 1 }),
    L(B('عرض له نهاية', 'An offer with an end'),
      B('أكثر الخلافات لا تأتي من كود سيئ، بل من سؤال لم يُكتب: «متى ينتهي العمل؟». فالعرض صفحة واحدة، فيها ستة أشياء:\n\n1. **المشكلة بكلماته هو.** فيعرف أنك سمعت.\n2. **ما ستسلّمه**: ثلاثة إلى خمسة أشياء يستطيع أن يلمسها.\n3. **ما ليس في العرض.** «بلا تطبيق للجوال، ولفرع واحد.»\n4. **كيف نعرف أنه انتهى؟** اختبارات قبول يستطيع أن يجربها بنفسه: «ملف ديسمبر الذي أرسلته يعطي المجموع 34,550.00». واحد لكل شيء تسلّمه.\n5. ما تحتاجه منه، ومتى: ملف، ودخول، وشخص يجيب.\n6. السعر، والدفعات، ومدة صلاحية العرض.\n\nوالدفعات مع **نتائج**، لا مع أيام: جزء عند البداية، وجزء حين يرى أول نسخة تعمل، والباقي عند القبول. والمثال يقسم المبلغ بالهللات، فلا يضيع شيء.\n\n**و«شيء صغير فقط»؟** يأتي في كل مشروع. لا تقل «لا»، ولا تنفذه بصمت. قل: «فكرة جيدة. ليست في العرض، وتأخذ 3 ساعات. الآن أم بعد التسليم؟». ثم اكتب الجواب.\n\nوهذه ليست نصيحة قانونية. للعقود الكبيرة، أو إن كان في المشروع بيانات حساسة، اسأل من يعرف نظام بلدك. ونموذج أطول في مسار n8n، الأسبوع 24، اليومان 2 و3.',
        'Most quarrels do not come from bad code, but from a question that nobody wrote down: “when is it finished?” An offer is one page, with six things in it:\n\n1. **The problem in their own words.** So they know that you listened.\n2. **What you will hand over**: three to five things that they can touch.\n3. **What is not in the offer.** “No app for the phone, and for one branch.”\n4. **How do we know that it is finished?** Tests that they can do themselves: “the file for December that you sent gives the total 34,550.00”. One for each thing that you hand over.\n5. What you need from them, and when: a file, a login, a person who answers.\n6. The price, the payments, and how long the offer is good for.\n\nThe payments go with **results**, and not with days: a part at the start, a part when they see a first version that works, and the rest when they accept it. The example divides an amount in halalas, so nothing gets lost.\n\n**And “only a small thing”?** It comes in every project. Do not say no, and do not do it in silence. Say: “A good idea. It is not in the offer, and takes 3 hours. Now, or after the hand-over?” Then write the answer down.\n\nThis is no legal advice. For large contracts, or if the project has sensitive data, ask somebody who knows the law of your country. A longer template is in the n8n track, week 24, days 2 and 3.'),
      `def payments(total_halalas, parts):
    """Divide by percent; the last payment takes what rounding left over."""
    if sum(percent for _, percent in parts) != 100:
        raise ValueError("the parts must add up to 100")
    out, left = [], total_halalas
    for name, percent in parts[:-1]:
        amount = total_halalas * percent // 100
        out.append((name, amount))
        left -= amount
    return out + [(parts[-1][0], left)]

offer = {
    "deliver": {"report each morning": "the file for December gives 34,550.00",
                "message through n8n": "it arrives before 07:05 on three days",
                "documentation": ""},
    "not included": ["an app for the phone", "a second branch"],
}
print("no test for:", [thing for thing, test in offer["deliver"].items() if not test])

plan = payments(299_999, [("at the start", 30), ("first version", 40), ("accepted", 30)])
for name, amount in plan:
    print(f"{name:14} {amount / 100:>9,.2f} SAR")
print("sum:", sum(amount for _, amount in plan) == 299_999)`,
      B('كتبت «نظام تقارير متكامل». بعد شهرين ما زلت تضيف، لأن «متكامل» تعني عنده شيئاً آخر.', 'You wrote “a complete reporting system”. Two months later you are still adding to it, because for them “complete” means something else.'), { run: 1 }),
    L(B('تسليم لا يحتاج إليك', 'A hand-over that does not need you'),
      B('التسليم الجيد له اختبار واحد: **لو اختفيت غداً، هل يستمر العمل؟** ولذلك:\n\n**الحسابات باسم العميل منذ اليوم الأول**: النطاق، والخادم، وGitHub، ومفتاح النموذج، وبطاقة الدفع. وأنت ضيف عليها. لو كانت باسمك فأنت تدفع، وأنت المسؤول، ويوم الخلاف يتوقف متجره.\n\n**الأسرار لا تُرسل في محادثة ولا بريد.** في مدير كلمات السر عنده، أو رابط يُفتح مرة واحدة. وبعد التسليم **تُغيّر** المفاتيح التي عرفتها.\n\n**والملفات أربعة**، وكلها في المستودع:\n\n- `README.md`: ماذا يفعل، وكيف يعمل.\n- `RUNBOOK.md`: ماذا تفعل حين يتعطل (من اليوم الثالث).\n- `.env.example`: كل إعداد ومعناه.\n- `CHANGELOG.md`: رقم، وتاريخ، وجملة لكل إصدار.\n\n**ثم جلسة ساعة**، وهو يعمل ويداك بعيدتان: ينشر نسخة، ويستعيد نسخة احتياطية، ويقرأ السجل. وسجّلها إن وافق. حيث يتوقف، ينقص سطر في الملف.\n\nوأخيراً **توقيع القبول**: اختبارات العرض واحداً واحداً، وبجانب كل منها «نعم» وتاريخ. عندها فقط يبدأ الدعم.\n\nوالكود؟ من يملكه؟ اكتبها في العرض. وانتبه إلى رخص المكتبات التي استعملتها: `pip-licenses` يعرضها، وأغلبها يسمح بالعمل التجاري، وبعضها بشروط.',
        'A good hand-over has one test: **if you disappeared tomorrow, would the work go on?** So:\n\n**The accounts are in the name of the customer from the first day**: the domain, the server, GitHub, the key of the model, the payment card. You are a guest there. If they were in your name, you would pay, you would be responsible, and on the day of a quarrel their shop would stop.\n\n**Secrets are not sent in a chat or by mail.** They go into their password manager, or through a link that opens once. After the hand-over, the keys that you knew **are changed**.\n\n**There are four files**, all in the repository:\n\n- `README.md`: what it does, and how it works.\n- `RUNBOOK.md`: what to do when it fails (from the third day).\n- `.env.example`: each setting and what it means.\n- `CHANGELOG.md`: a number, a date and one sentence for each release.\n\n**Then one hour together**, in which they work and your hands are off: they deploy a version, restore a backup, and read the log. Record it, if they agree. Where they stop, a line is missing in the file.\n\nAt the end comes **the acceptance**: the tests of the offer one by one, with a “yes” and a date next to each. Only then does the support begin.\n\nAnd the code, who owns it? Write it into the offer. Look at the licences of the libraries that you used: `pip-licenses` shows them. Most of them allow commercial work, and some of them on conditions.'),
      `from datetime import date

accounts = {"domain": "customer", "server": "customer", "GitHub": "me", "model key": "customer"}
files = {"README.md", "RUNBOOK.md", ".env.example"}
tests = {"December gives 34,550.00": date(2027, 1, 12), "before 07:05 on three days": None}
done_by_customer = {"deployed a version", "read the log"}

def still_open():
    rows = [f"move to the customer: {name}" for name, owner in accounts.items() if owner != "customer"]
    rows += [f"write: {name}" for name in sorted({"README.md", "RUNBOOK.md", ".env.example", "CHANGELOG.md"} - files)]
    rows += [f"not accepted yet: {name}" for name, day in tests.items() if day is None]
    rows += [f"let them do it: {name}" for name in sorted({"deployed a version", "restored a backup", "read the log"} - done_by_customer)]
    return rows

rows = still_open()
print(*rows, sep="\\n")
print("ready to hand over" if not rows else f"{len(rows)} things are open")`,
      B('سجلت النطاق باسمك «لتسهّل عليه». بعد سنة انتهى، والتنبيه وصل إلى بريدك القديم، واختفى موقع العميل.', 'You registered the domain in your name, “to make it easy for them”. A year later it ran out, the warning went to your old mail address, and the site of the customer was gone.'), { run: 1 }),
    L(B('بعد التسليم: دعم له حدود', 'After the hand-over: support with limits'),
      B('البرنامج الذي سلّمته يعيش: بايثون يتحدث، وموقع الشحن يغير شكله، والقرص يمتلئ. فمن يهتم به؟ اتفقا قبل أن يحدث، وأمامكما ثلاثة خيارات واضحة:\n\n- **لا دعم**: سلّمت، والملفات تكفي. وأي عمل جديد عرض جديد.\n- **ضمان**: أخطاء في ما سلّمته تصلحها بلا مقابل، لمدة مكتوبة. والخطأ ما يخالف اختبار القبول. وميزة جديدة ليست خطأ.\n- **صيانة شهرية**: مبلغ ثابت لأشياء مكتوبة: التحديثات، ومراقبة النسخ، وتجربة استعادة، وعدد من الساعات، ومتى ترد.\n\nو«أرد في يوم عمل» تستطيع أن تفي بها. أما «دعم 24 ساعة» فتعني أنك لا تنام، ولست شركة.\n\n**وتقرير صغير كل شهر**، في خمسة أسطر. بدونه ينسى العميل لماذا يدفع، لأن الصيانة الجيدة لا تُرى: كم اشتغل، وماذا فعل، ومتى توقف ولماذا، وماذا تحدّث، وهل جُربت الاستعادة. وكل رقم فيه من السجل، لا من الذاكرة. والمثال يحسبها.\n\nانظر إلى الرقم في آخره: 43 دقيقة توقف في شهر تعني 99.9%. قبل أن تعد بنسبة، احسب كم دقيقة تسمح بها.\n\n**وماذا تتعلم بعد هذا؟** أمامك هنا مرحلة جديدة: بايثون أعمق، ثم بيانات أكبر، ثم أتمتة وذكاء اصطناعي ونشر أقوى. لكن أول مشروع حقيقي، ولو صغيراً ولصديق، يعلمك ما لا يعلمه درس: ماذا يسأل الناس حقاً.',
        'The program that you handed over lives on: Python is updated, the page of the courier changes, the disk fills up. Who looks after it? Agree before it happens. There are three clear choices:\n\n- **No support**: it is handed over, and the files are enough. Any new work is a new offer.\n- **A warranty**: mistakes in what you handed over are repaired without pay, for a time that is written down. A mistake is what goes against a test of the acceptance. A new feature is not a mistake.\n- **Monthly maintenance**: a fixed amount for things that are written down: updates, looking after the backups, trying a restore, a number of hours, and when you answer.\n\n“I answer within one working day” is something that you can keep. “Support for 24 hours” means that you do not sleep, and you are not a company.\n\n**And a small report each month**, in five lines. Without it the customer forgets what they pay for, because good maintenance is not seen: how much it did, when it stopped and why, what was updated, and whether a restore was tried. Each number comes from the log, and not from memory. The example works them out.\n\nLook at the number at its end: 43 minutes of downtime in a month are 99.9%. Before you promise a percentage, work out how many minutes it allows.\n\n**And what do you learn after this?** A new stage lies ahead of you here: deeper Python, then larger data, and then stronger automation, AI and releases. But a first real project, even a small one for a friend, teaches you what no lesson can: what people really ask for.'),
      `from datetime import datetime

DAYS = 31
stops = [("2027-01-09 14:00", "2027-01-09 14:06", "release 1.5.0"),
         ("2027-01-21 03:10", "2027-01-21 03:47", "the disk was full")]
reports_sent, reports_late = 31, 1

def minutes(start, end):
    return (datetime.fromisoformat(end) - datetime.fromisoformat(start)).total_seconds() / 60

down = sum(minutes(start, end) for start, end, _ in stops)
whole = DAYS * 24 * 60
print("January 2027")
print(f"- reports: {reports_sent} of {DAYS}, {reports_late} of them late")
print(f"- it was down for {down:.0f} minutes ({100 * (whole - down) / whole:.2f}% of the time it worked)")
for start, end, why in stops:
    print(f"    {start}, {minutes(start, end):.0f} minutes: {why}")
print("- restore tried: 2027-01-15, all orders were back")

for promise in (99, 99.9, 99.99):
    print(f"{promise}% allows {30 * 24 * 60 * (100 - promise) / 100:.0f} minutes a month")`,
      B('وعدت في العقد بـ 99.99%. هذا يعني أربع دقائق في الشهر، ونشرة واحدة بلا خطأ تأخذ دقيقة.', 'You promised 99.99% in the contract. That is four minutes a month, and one release without any mistake takes a minute.'), { run: 1 })
  ],
  practice: [
    P('أعط رابط مستودعك لشخص لا يبرمج، واسأله بعد دقيقتين: ماذا يفعل؟', 'Give the link of your repository to somebody who does not program, and ask after two minutes: what does it do?', 'إن أخطأ، غيّر أول سطرين، لا الشخص.', 'If the answer is wrong, change the first two lines, and not the person.'),
    P('انسخ مستودعك في مجلد جديد، واتبع README حرفياً.', 'Clone your repository into a new folder, and follow the README to the letter.', 'كل خطوة عرفتها من رأسك ولم تكن مكتوبة، اكتبها الآن.', 'Each step that you knew by heart and that was not written: write it now.'),
    P('قدّر مشروع هذا الأسبوع لو بنيته من جديد: قطع، وثلاثة أرقام لكل قطعة.', 'Estimate the project of this week as if you built it again: pieces, with three numbers for each.', 'مدى، والقطعة الأوسع. ثم سجل ما أخذه منك فعلاً في الغد.', 'A range, and the widest piece. Then write down what it really takes you tomorrow.'),
    P('اكتب عرضاً في صفحة واحدة لمتجر تعرفه، لبرنامج عندك.', 'Write an offer of one page for a shop that you know, for a program that you have.', 'اختبار قبول أمام كل شيء تسلّمه، وسطران لما ليس في العرض.', 'A test next to each thing that you hand over, and two lines for what is not in the offer.'),
    P('قل بصوت عال الرد على «ممكن بس تضيف صفحة للموظفين؟».', 'Say aloud your answer to “can you just add a page for the staff?”', 'فيه ثلاثة أشياء: ليست في العرض، وكم تأخذ، والآن أم بعد.', 'It has three things in it: it is not in the offer, how long it takes, and now or later.'),
    P('اكتب تقرير هذا الشهر عن مشروع لك، من السجل.', 'Write the report of this month about one of your projects, from the log.', 'خمسة أسطر، وكل رقم تستطيع أن تقول من أين جاء.', 'Five lines, and you can say where each number came from.')
  ],
  drills: [
    D(B('اكتب `estimate(pieces)`. `pieces` قائمة `(الاسم، جيد، الأغلب، سيئ)` بالساعات. تعيد قاموساً: `"expected"` (مجموع `(جيد + 4×الأغلب + سيئ)/6` مقرباً إلى رقم عشري واحد)، و`"best"` و`"worst"` (المجموعان)، و`"ask"` اسم القطعة ذات أوسع مدى، والأولى عند التساوي. وارفع `ValueError` باسم القطعة إن لم يكن `جيد <= الأغلب <= سيئ`، أو كان الجيد صفراً أو أقل، و`ValueError` لقائمة فارغة.', 'Write `estimate(pieces)`. `pieces` is a list of `(name, good, likely, bad)` in hours. It returns a dictionary: `"expected"` (the sum of `(good + 4×likely + bad)/6`, rounded to one decimal place), `"best"` and `"worst"` (the two sums), and `"ask"`, the name of the piece with the widest range, the first one if two are equal. Raise a `ValueError` with the name of the piece if it is not `good <= likely <= bad`, or if good is zero or less, and a `ValueError` for an empty list.'),
      'def estimate(pieces):\n    likely = sum(p[2] for p in pieces)\n    return {"expected": likely, "best": likely, "worst": likely * 2, "ask": pieces[0][0]}\n',
      { test: 'p = [("read", 2, 3, 8), ("report", 2, 3, 5), ("send", 1, 2, 4)]\nr = estimate(p)\nassert r == {"expected": 9.0, "best": 5, "worst": 17, "ask": "read"}, r\nassert estimate([("a", 1, 1, 1)]) == {"expected": 1.0, "best": 1, "worst": 1, "ask": "a"}\nassert estimate([("a", 1, 2, 4), ("b", 2, 3, 5)])["ask"] == "a"\nassert estimate([("a", 1, 2, 4), ("b", 1, 2, 4)])["expected"] == 4.3, "round the sum, and not each piece"\nfor bad in ([("x", 3, 2, 5)], [("ok", 1, 2, 3), ("x", 1, 5, 4)], [("x", 0, 1, 2)]):\n    try:\n        estimate(bad)\n    except ValueError as error:\n        assert "x" in str(error), error\n    else:\n        raise AssertionError(bad)\ntry:\n    estimate([])\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("an empty list")' },
      [B('`if not 0 < good <= likely <= bad:` مقارنة واحدة متصلة.', '`if not 0 < good <= likely <= bad:` is one chained comparison.'), B('`max(pieces, key=lambda p: p[3] - p[1])` تعيد الأولى عند التساوي.', '`max(pieces, key=lambda p: p[3] - p[1])` returns the first one if two are equal.')],
      'def estimate(pieces):\n    if not pieces:\n        raise ValueError("there is nothing to estimate")\n    for name, good, likely, bad in pieces:\n        if not 0 < good <= likely <= bad:\n            raise ValueError(f"{name}: the three numbers must go up from more than zero")\n    expected = sum((good + 4 * likely + bad) / 6 for _, good, likely, bad in pieces)\n    return {\n        "expected": round(expected, 1),\n        "best": sum(p[1] for p in pieces),\n        "worst": sum(p[3] for p in pieces),\n        "ask": max(pieces, key=lambda p: p[3] - p[1])[0],\n    }\n'),
    D(B('اكتب `payments(total, parts)`. `total` بالهللات، و`parts` قائمة `(الاسم، النسبة)`. تعيد قائمة `(الاسم، المبلغ، المجموع حتى الآن)`، والمجموع الأخير يساوي `total` بالضبط، والباقي من التقريب في **الدفعة الأولى** (فتأخذه مبكراً). كل دفعة أخرى تُقرب إلى الأسفل. و`ValueError` إن لم تكن النسب 100، أو كانت نسبة صفراً أو أقل، أو `total` ليس أكبر من صفر.', 'Write `payments(total, parts)`. `total` is in halalas, and `parts` is a list of `(name, percent)`. It returns a list of `(name, amount, sum so far)`. The last sum is exactly `total`, and what rounding leaves over is in the **first payment** (so you get it early). Every other payment is rounded down. It is a `ValueError` if the percents do not add up to 100, if one of them is zero or less, or if `total` is not more than zero.'),
      'def payments(total, parts):\n    out, so_far = [], 0\n    for name, percent in parts:\n        amount = round(total * percent / 100)\n        so_far += amount\n        out.append((name, amount, so_far))\n    return out\n',
      { test: 'r = payments(299999, [("start", 30), ("first version", 40), ("accepted", 30)])\nassert r == [("start", 90001, 90001), ("first version", 119999, 210000), ("accepted", 89999, 299999)], r\nassert payments(100, [("all", 100)]) == [("all", 100, 100)]\nassert payments(1000, [("a", 50), ("b", 50)]) == [("a", 500, 500), ("b", 500, 1000)]\nassert payments(101, [("a", 33), ("b", 33), ("c", 34)]) == [("a", 34, 34), ("b", 33, 67), ("c", 34, 101)]\nfor total, parts in ((100, [("a", 50), ("b", 40)]), (100, [("a", 120), ("b", -20)]), (0, [("a", 100)]), (100, [])):\n    try:\n        payments(total, parts)\n    except ValueError:\n        continue\n    raise AssertionError((total, parts))\nassert all(isinstance(x[1], int) for x in r)' },
      [B('احسب كل المبالغ بـ `total * percent // 100`، ثم زد الأول بـ `total - sum(amounts)`.', 'Work out all amounts with `total * percent // 100`, and then add `total - sum(amounts)` to the first one.'), B('`itertools.accumulate` تعطيك المجموع حتى الآن.', '`itertools.accumulate` gives you the sum so far.')],
      'from itertools import accumulate\n\n\ndef payments(total, parts):\n    percents = [percent for _, percent in parts]\n    if total <= 0 or sum(percents) != 100 or min(percents) <= 0:\n        raise ValueError("check the total, and that the parts add up to 100")\n    amounts = [total * percent // 100 for percent in percents]\n    amounts[0] += total - sum(amounts)\n    return [(name, amount, so_far) for (name, _), amount, so_far in zip(parts, amounts, accumulate(amounts))]\n'),
    D(B('«شيء صغير فقط». اكتب `answer(offer, request, hours, rate)`. `offer` فيه `"deliver"` و`"not_included"` (قائمتا نصوص). إن كان `request` في `deliver` (بلا فرق في حالة الأحرف): `"It is in the offer."`. وإن كان في `not_included`: `"We agreed to leave it out. It takes 3 hours, 300 SAR. Now, or after the hand-over?"`. وإلا: `"It is not in the offer. It takes 3 hours, 300 SAR. Now, or after the hand-over?"`. ساعة واحدة `1 hour`، والمبالغ بفواصل الآلاف.', '“Only a small thing.” Write `answer(offer, request, hours, rate)`. The `offer` has `"deliver"` and `"not_included"` (two lists of texts). If `request` is in `deliver` (capitals make no difference): `"It is in the offer."` If it is in `not_included`: `"We agreed to leave it out. It takes 3 hours, 300 SAR. Now, or after the hand-over?"` Otherwise: `"It is not in the offer. It takes 3 hours, 300 SAR. Now, or after the hand-over?"` One hour is `1 hour`, and amounts have a comma for thousands.'),
      'def answer(offer, request, hours, rate):\n    if request in offer["deliver"]:\n        return "It is in the offer."\n    return "No."\n',
      { test: 'o = {"deliver": ["Report each morning", "Documentation"], "not_included": ["Phone app"]}\nassert answer(o, "report EACH morning ", 5, 100) == "It is in the offer."\nassert answer(o, "phone app", 40, 100) == "We agreed to leave it out. It takes 40 hours, 4,000 SAR. Now, or after the hand-over?", answer(o, "phone app", 40, 100)\nassert answer(o, "a page for the staff", 3, 100) == "It is not in the offer. It takes 3 hours, 300 SAR. Now, or after the hand-over?"\nassert "takes 1 hour, 250 SAR" in answer(o, "a new colour", 1, 250)\nassert answer({"deliver": [], "not_included": []}, "x", 2, 50).startswith("It is not in the offer.")' },
      [B('دالة صغيرة للمقارنة: `text.strip().casefold()`، على الطلب وعلى القوائم.', 'A small function for comparing: `text.strip().casefold()`, for the request and for the lists.'), B('`f"{hours * rate:,} SAR"` و`"hour" if hours == 1 else "hours"`.', '`f"{hours * rate:,} SAR"`, and `"hour" if hours == 1 else "hours"`.')],
      'def answer(offer, request, hours, rate):\n    def has(name):\n        return request.strip().casefold() in {text.strip().casefold() for text in offer[name]}\n\n    if has("deliver"):\n        return "It is in the offer."\n    start = "We agreed to leave it out." if has("not_included") else "It is not in the offer."\n    unit = "hour" if hours == 1 else "hours"\n    return f"{start} It takes {hours} {unit}, {hours * rate:,} SAR. Now, or after the hand-over?"\n'),
    D(B('هل ينتهي المشروع؟ اكتب `open_items(project)`. فيه: `accounts` (الاسم إلى المالك)، و`secrets` (الاسم إلى `True` إن غُيّر بعد التسليم)، و`files` (مجموعة أسماء)، و`tests` (الاختبار إلى تاريخ القبول أو `None`). تعيد قائمة بهذا الترتيب، وكل قسم مرتب أبجدياً: `"account: NAME"` لما ليس مالكه `"customer"`، و`"secret: NAME"` لما لم يُغير، و`"file: NAME"` لما ينقص من `README.md` و`RUNBOOK.md` و`.env.example` و`CHANGELOG.md`، و`"test: NAME"` لما لم يُقبل. ولا اختبارات أصلاً: `"test: none was written"`.', 'Is the project finished? Write `open_items(project)`. It has `accounts` (from the name to the owner), `secrets` (from the name to `True` if it was changed after the hand-over), `files` (a set of names), and `tests` (from the test to the date of its acceptance, or `None`). It returns a list in this order, each part sorted by name: `"account: NAME"` for those whose owner is not `"customer"`, `"secret: NAME"` for those not changed, `"file: NAME"` for what is missing of `README.md`, `RUNBOOK.md`, `.env.example` and `CHANGELOG.md`, and `"test: NAME"` for those not accepted. If there are no tests at all: `"test: none was written"`.'),
      'def open_items(project):\n    return sorted(f"account: {name}" for name, owner in project["accounts"].items() if owner == "me")\n',
      { test: 'four = {"README.md", "RUNBOOK.md", ".env.example", "CHANGELOG.md"}\ndone = {"accounts": {"domain": "customer"}, "secrets": {"api": True}, "files": four | {"extra.md"}, "tests": {"december": "2027-01-12"}}\nassert open_items(done) == []\nr = open_items({"accounts": {"server": "me", "domain": "my company", "github": "customer"}, "secrets": {"n8n": False, "api": True}, "files": {"README.md", ".env.example"}, "tests": {"b": None, "a": None, "c": "2027-01-12"}})\nassert r == ["account: domain", "account: server", "secret: n8n", "file: CHANGELOG.md", "file: RUNBOOK.md", "test: a", "test: b"], r\nassert open_items(done | {"tests": {}}) == ["test: none was written"]' },
      [B('أربع قوائم صغيرة مرتبة، تجمعها بـ `+`.', 'Four small sorted lists, put together with `+`.'), B('الناقص من الملفات: `FILES - project["files"]`.', 'What is missing of the files: `FILES - project["files"]`.')],
      'FILES = {"README.md", "RUNBOOK.md", ".env.example", "CHANGELOG.md"}\n\n\ndef open_items(project):\n    accounts = sorted(name for name, owner in project["accounts"].items() if owner != "customer")\n    secrets = sorted(name for name, changed in project["secrets"].items() if not changed)\n    files = sorted(FILES - project["files"])\n    tests = sorted(name for name, day in project["tests"].items() if day is None)\n    if not project["tests"]:\n        tests = ["none was written"]\n    return (\n        [f"account: {name}" for name in accounts]\n        + [f"secret: {name}" for name in secrets]\n        + [f"file: {name}" for name in files]\n        + [f"test: {name}" for name in tests]\n    )\n'),
    D(B('اكتب `monthly(days, stops, promise)`. `stops` قائمة `(بداية، نهاية)` بالدقائق من أول الشهر. **قد تتداخل** فلا تُحسب الدقيقة مرتين، وقد تتجاوز آخر الشهر فتُقص. تعيد `(دقائق التوقف، النسبة مقربة إلى رقمين، هل وفينا بالوعد)`. و`promise` نسبة مثل `99.9`، والمقارنة بالنسبة **قبل** التقريب.', 'Write `monthly(days, stops, promise)`. `stops` is a list of `(start, end)` in minutes from the start of the month. **They can overlap**, so no minute counts twice, and they can go past the end of the month, so they are cut there. It returns `(minutes down, the percentage rounded to two places, whether we kept the promise)`. The `promise` is a percentage such as `99.9`, and it is compared with the percentage **before** rounding.'),
      'def monthly(days, stops, promise):\n    down = sum(end - start for start, end in stops)\n    percent = round(100 - 100 * down / (days * 1440), 2)\n    return down, percent, percent >= promise\n',
      { test: 'assert monthly(30, [], 99.9) == (0, 100.0, True)\nassert monthly(31, [(100, 106), (5000, 5037)], 99.9) == (43, 99.9, True), monthly(31, [(100, 106), (5000, 5037)], 99.9)\nassert monthly(30, [(0, 44)], 99.9) == (44, 99.9, False), "99.898 is less than 99.9, although it rounds to it"\nassert monthly(1, [(0, 60), (30, 90)], 90)[0] == 90, "no minute counts twice"\nassert monthly(1, [(30, 90), (0, 60), (40, 50)], 90)[0] == 90, "in any order, and one inside of another"\nassert monthly(1, [(1400, 2000)], 99) == (40, 97.22, False)\nassert monthly(1, [(10, 20), (20, 30)], 98)[0] == 20' },
      [B('رتّب التوقفات، واحفظ `reached`: آخر دقيقة حسبتها. وتبدأ كل قطعة من `max(start, reached)`.', 'Sort the stops, and keep `reached`: the last minute that you have counted. Each piece starts at `max(start, reached)`.'), B('`down += max(0, end - start)` تتجاهل ما كان داخل قطعة سابقة.', '`down += max(0, end - start)` ignores what was inside of an earlier one.')],
      'def monthly(days, stops, promise):\n    whole = days * 24 * 60\n    down = reached = 0\n    for start, end in sorted(stops):\n        start, end = max(start, reached), min(end, whole)\n        if end > start:\n            down += end - start\n            reached = end\n    percent = 100 * (whole - down) / whole\n    return down, round(percent, 2), percent >= promise\n')
  ],
  code: [
    C(B('عرض في صفحة واحدة', 'An offer on one page'), `# Offer: the morning report                              No. 7, 2027-01-05, good for 14 days

## The problem, in your words
"Each morning somebody copies the orders of yesterday into Excel. It takes long, and on Sundays it is wrong."

## What you get                          How we both know that it is done
1. A report of yesterday, each morning   the file for December that you sent gives 34,550.00
2. A message in your group               it arrives before 07:05 on three days in a row
3. Backups each night                    you restore one yourself, with the file RUNBOOK.md
4. Documentation, and one hour together  you deploy a version while I watch

## What is not in it
A phone app; a second branch; changes in your shop system.

## What I need from you
The file for December by ...; a login to ...; one person who answers within a day: ...

## Time and price
First version after ... ; finished after ... . Price: ... SAR (with / without VAT).
30% at the start, 40% when the first version works, 30% when the list above is accepted.
Accounts (server, domain, keys) are in your name, and you pay them yourself: about ... SAR a month.

## After that
Mistakes in the list above: repaired for ... days without pay. New wishes: a new offer.
The code belongs to: ...                 Signed: ...            ...`, { show: 1 }),
    C(B('سجل الإصدارات، ونص تقرير الشهر', 'The changelog, and the text of the monthly report'), `# CHANGELOG.md   (the newest first; written for the customer, and not for programmers)
## 1.5.0 - 2027-01-09
- The report shows the best city.
## 1.4.1 - 2026-12-28
- Repaired: on the first of the month the report was empty.

# ---- the mail at the end of the month ----
Subject: Your morning report in January

It sent 31 of 31 reports; one of them, on the 21st, was 40 minutes late, because the disk was full.
I removed old files, and the disk now warns me at 80%.
It was down for 43 minutes in all, 6 of them for a new version.
Updates: 4 libraries. Restore tried on the 15th: all orders were back.
Used of your 3 hours: 2. Next month: ...`, { show: 1 })
  ],
  words: [
    W('portfolio', 'أعمال تعرضها على الناس', 'the work that you show to people', 'My portfolio has three projects.'),
    W('estimate', 'تقدير الوقت أو السعر', 'a careful guess of time or price', 'The estimate is twenty to thirty hours.'),
    W('to agree', 'يتفق، يوافق', 'to have the same decision as somebody', 'We agree on the price and the date.'),
    W('deliverable', 'شيء محدد تسلّمه', 'a thing that you promised to hand over', 'The report is the first deliverable.'),
    W('warranty', 'ضمان مدة مكتوبة', 'a time in which mistakes are repaired for free', 'The warranty is three months.'),
    W('maintenance', 'صيانة مستمرة', 'the work that keeps something running', 'Maintenance is two hours a month.')
  ],
  read: [
    R('Make a README', 'https://www.makeareadme.com/', 'صفحة واحدة: ماذا تضع، وبأي ترتيب، ولماذا. وفيها قالب.', 'One page: what to put in, in which order, and why. It has a template.'),
    R('Choose an open source license', 'https://choosealicense.com/', 'قبل أن تجعل مستودعاً عاماً: من يستطيع أن يستعمل كودك، وبأي شرط؟ وبلا رخصة لا يحق لأحد.', 'Before you make a repository public: who may use your code, and on which condition? Without a licence, nobody may.')
  ],
  challenge: B('اختر أفضل ثلاثة من مشاريعك، واجعل كل واحد يعمل بأمر واحد عند شخص آخر. ثم اكتب لأحدها عرضاً حقيقياً لعمل تعرفه، واقرأه على صاحبه. لا تبع شيئاً، بل اسأل: أي سطر لم تفهمه؟',
    'Choose your three best projects, and make each one run with one command for somebody else. Then write a real offer for one of them, for a business that you know, and read it to the owner. Do not sell anything; ask: which line did you not understand?'),
  quiz: [
    Q(B('ما أول شيء يجب أن يراه زائر المستودع؟', 'What should a visitor of the repository see first?'), [B('ماذا يفعل، بلغة من يستعمله', 'What it does, in the words of a user'), B('المكتبات وأرقام إصداراتها', 'The libraries and their version numbers'), B('شعار وشارات ملونة', 'A logo and coloured badges'), B('طريقة المساهمة في الكود', 'How to contribute to the code')], B('عنده دقيقتان وسؤال واحد: ماذا يفعل هذا، وهل يفيدني؟ وما عدا ذلك يأتي بعد أن يهتم.', 'They have two minutes and one question: what does this do, and does it help me? Everything else comes after they are interested.')),
    Q(B('قطعة «قراءة ملفات Excel» بين ساعتين و16 ساعة. ماذا تفعل؟', 'The piece “read the Excel files” is between 2 and 16 hours. What do you do?'), [B('تطلب ملفاً حقيقياً قبل السعر', 'Ask for a real file before the price'), B('تأخذ المتوسط: تسع ساعات', 'Take the middle: nine hours'), B('تكتب 16 ساعة في العرض دون أن تشرح', 'Write 16 hours into the offer, and do not explain it'), B('تتركها خارج العرض وتنتظر', 'Leave it out of the offer, and wait')], B('المدى الواسع معناه أنك لا تعرف بعد. وملف واحد حقيقي يجيب في عشر دقائق عما لا يجيب عنه أي متوسط.', 'A wide range means that you do not know yet. One real file answers in ten minutes what no average can answer.')),
    Q(B('أي جملة تصلح اختبار قبول؟', 'Which sentence is good as a test for the acceptance?'), [B('ملف ديسمبر يعطي 34,550.00', 'The file for December gives 34,550.00'), B('التقرير سريع وسهل الاستعمال', 'The report is quick and easy to use'), B('العميل راض عن النتيجة', 'The customer is happy with the result'), B('الكود نظيف وفيه اختبارات', 'The code is clean, and has tests')], B('اختبار القبول يجيب عنه شخصان بالجواب نفسه، نعم أو لا. أما «سهل» و«راض» فلكل واحد فيهما رأي.', 'Two people give the same answer to such a test, yes or no. About “easy” and “happy” everybody has an opinion of their own.')),
    Q(B('باسم من تُسجل النطاق والخادم؟', 'In whose name do you register the domain and the server?'), [B('باسم العميل', 'In the name of the customer'), B('باسمك حتى يدفع الباقي', 'In yours, until the rest is paid'), B('باسمك، فأنت من يديرهما', 'In yours, because you run them'), B('باسم حساب مشترك بينكما', 'In the name of an account that you share')], B('العمل عمله، ويجب أن يستمر بدونك. ولو كانت باسمك فأنت تدفع وتُسأل، ويصير كل خلاف توقفاً لمتجره.', 'It is their business, and it must go on without you. In your name, you pay and are responsible, and each quarrel stops their shop.')),
    Q(B('يطلب العميل صفحة للموظفين، وليست في العرض. ما أفضل رد؟', 'The customer asks for a page for the staff. It is not in the offer. What is the best answer?'), [B('كم تأخذ، والآن أم بعد التسليم؟', 'How long it takes, and: now or later?'), B('حاضر، شيء بسيط', 'Sure, it is only a small thing'), B('لا، العرض مغلق', 'No, the offer is closed'), B('تنفذها ثم تضيفها إلى الفاتورة', 'Do it, and add it to the bill')], B('هكذا يقرر هو وهو يعرف الثمن، ويبقى الاتفاق مكتوباً. أما «حاضر» فيعلّمه أن كل شيء مجاني، والمفاجأة في الفاتورة تنهي الثقة.', 'So they decide, and know the price, and the agreement stays in writing. “Sure” teaches them that everything is free, and a surprise on the bill ends the trust.')),
    Q(B('كم دقيقة توقف في شهر من 30 يوماً يسمح بها الوعد 99.9%؟', 'How many minutes of downtime does a promise of 99.9% allow, in a month of 30 days?'), [B('43', '43'), B('4', '4'), B('432', '432'), B('90', '90')], B('الشهر 43,200 دقيقة، وواحد من ألف منها 43. فنشرة وحادثة صغيرة تكفي لتأكلها كلها.', 'The month has 43,200 minutes, and one in a thousand of them is 43. A release and one small accident are enough to use them all up.'), 'print(round(30 * 24 * 60 * 0.1 / 100))'),
    T(B('ثلاثة أرقام لقطعة: 2 و3 و10 ساعات. كم المتوقع بالقاعدة `(جيد + 4×الأغلب + سيئ)/6`؟', 'Three numbers for a piece: 2, 3 and 10 hours. What do you expect by the rule `(good + 4×likely + bad)/6`?'), ['4', '4.0'], B('المجموع 2 + 12 + 10 = 24، وعلى ستة يكون 4. لاحظ أنه أكثر من «الأغلب»: احتمال السوء يرفعه.', 'It is 2 + 12 + 10 = 24, and divided by six that is 4. Note that it is more than “most likely”: the bad case pulls it up.'), null, 'print((2 + 4 * 3 + 10) // 6)'),
    T(B('ما اسم الملف الذي تكتب فيه رقم كل إصدار وما تغير فيه؟', 'What is the name of the file in which you write each version and what changed in it?'), ['CHANGELOG.md', 'CHANGELOG'], B('الملف CHANGELOG.md، الأحدث أولاً، وبلغة العميل: ماذا تغير له هو، لا أي دالة تغيرت.', 'The file CHANGELOG.md, the newest first, in the words of the customer: what changed for them, and not which function changed.')),
    O(B('رتّب مشروعاً مع عميل.', 'Put a project with a customer in order.'), [B('ملف حقيقي، وأسئلة', 'A real file, and questions'), B('عرض فيه اختبارات القبول', 'An offer, with the tests in it'), B('نسخة أولى تعمل، يراها', 'A first version that works, and they see it'), B('جلسة يعمل فيها هو', 'An hour in which they do the work'), B('قبول مكتوب، ثم الدعم', 'A written acceptance, and then support')], B('السعر بعد أن ترى البيانات، والعمل بعد أن تتفقا على النهاية، والدعم بعد أن يُقبل ما سُلّم.', 'The price comes after you have seen the data, the work after you agree on the end, and the support after the work was accepted.'))
  ]
};
