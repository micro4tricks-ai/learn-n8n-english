// Python week 20, day 1 — a first chart with matplotlib: one question for each chart, figure and axes, bars, lines over dates, labels and numbers, and Arabic in charts.
// Checked 2026-12-30 on Python 3.14 with matplotlib 3.11.2 (each picture was looked at); the page runs matplotlib 3.10.8.
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('أول رسم', 'A first chart'),
  goal: B('تختار الرسم من السؤال، وترسم أعمدة وخطوطاً بـ `matplotlib`، وتكتب عليها ما يجعلها مفهومة وحدها، وتحفظها صورة.',
    'You choose the chart from the question, draw bars and lines with `matplotlib`, write on them what makes them clear on their own, and save them as a picture.'),
  learn: [
    L(B('السؤال قبل الرسم', 'The question comes before the chart'),
      B('الجدول لمن يبحث عن رقم. والرسم لمن يريد أن **يرى شيئاً**: أيها أكبر؟ متى تغير؟ هل بينهما علاقة؟ فإن لم تعرف السؤال فلا ترسم بعد.\n\n- **أيها أكبر؟** أعمدة. وأفقية إن كانت الأسماء طويلة أو كثيرة.\n- **كيف تغير مع الوقت؟** خط.\n- **ما نصيب كل جزء؟** أعمدة بالنسب. والدائرة تُقرأ مع جزأين أو ثلاثة فقط، لأن العين لا تقارن الزوايا.\n- **هل يتحركان معاً؟** نقاط (scatter).\n- **كيف تتوزع القيم؟** مدرج (histogram).\n- **رقم واحد مهم؟** اكتبه كبيراً. لا يحتاج إلى رسم.\n\nوسؤال واحد لكل رسم. ورسمان بسيطان أوضح من رسم فيه كل شيء.\n\n**`matplotlib`** هي المكتبة التي تحت أكثر مكتبات الرسم في بايثون. في جهازك `pip install matplotlib`، وفي هذه الصفحة تُحمل وحدها، وتظهر الصورة تحت الكود حين تحفظها بـ `savefig`.',
        'A table is for those who look for a number. A chart is for those who want to **see something**: which is the largest, when did it change, do the two go together? If you do not know the question, do not draw yet.\n\n- **Which is the largest?** Bars. Lay them down if the names are long or many.\n- **How did it change over time?** A line.\n- **What is the share of each part?** Bars with percentages. A pie can be read with two or three parts only, as the eye does not compare angles.\n- **Do they move together?** Points (a scatter).\n- **How are the values spread?** A histogram.\n- **One number that matters?** Write it large. It needs no chart.\n\nOne question for each chart. Two simple ones are clearer than one that has everything.\n\n**`matplotlib`** is the library under most of the chart libraries of Python. On your computer it is `pip install matplotlib`. On this page it loads by itself, and the picture shows below the code when you save it with `savefig`.'),
      `import matplotlib.pyplot as plt

cities = ["Riyadh", "Jeddah", "Al Khobar", "Abha"]
sales = [73825, 53700, 26047, 15396]

fig, ax = plt.subplots(figsize=(6, 3))
ax.bar(cities, sales)
ax.set_title("Sales by city in 2026, SAR")
fig.savefig("cities.png")
plt.close(fig)
print("saved: which city sells the most?")`,
      B('رسم كل عمود في الجدول «ليرى المدير كل شيء». عشرة رسوم بلا سؤال لا يقرؤها أحد.', 'Drawing every column of the table “so that the manager sees everything”. Nobody reads ten charts with no question.'), { run: 1 }),
    L(B('اللوحة والمحاور', 'The figure and the axes'),
      B('```\nfig, ax = plt.subplots(figsize=(7, 4))\n```\n\n- **`fig`** (figure) الصورة كلها. وحجمها بالبوصة: 7 في 4. ومنها الحفظ.\n- **`ax`** (axes) الرسم نفسه داخلها. وعليه تكتب كل شيء: `ax.bar` و`ax.plot` و`ax.set_title`.\n\nثم:\n\n- `ax.set_xlabel` و`ax.set_ylabel`: ماذا يقيس كل محور، **وبأي وحدة**.\n- `ax.set_ylim(0, 100)`: حدود المحور.\n- `fig.savefig("chart.png", dpi=150, bbox_inches="tight")`: الحفظ. `dpi` عدد النقاط في البوصة: 100 للشاشة، و150 للتقرير، و300 للطباعة. و`"tight"` تمنع قص الكلام عند الحواف.\n- **`plt.close(fig)`** بعد الحفظ. وبدونها تبقى كل لوحة في الذاكرة، وبعد عشرين رسماً تحذرك المكتبة.\n\nوصيغة الملف من امتداده: `.png` للبريد وWord، و`.svg` للويب، فهي لا تفقد وضوحها عند التكبير.\n\n**وستجد في الشروح `plt.bar(...)` و`plt.title(...)` بلا `ax`.** تعمل على «الرسم الحالي»، وتربكك عند رسمين. استعمل `fig, ax` دائماً.\n\nوعلى خادم بلا شاشة ضع `matplotlib.use("Agg")` قبل استيراد `pyplot`. ولا تكتب `plt.show()` في برنامج يعمل وحده: ينتظر من يغلق النافذة.',
        '```\nfig, ax = plt.subplots(figsize=(7, 4))\n```\n\n- **`fig`** (the figure) is the whole picture. Its size is in inches: 7 by 4. You save from it.\n- **`ax`** (the axes) is the chart itself in it. You write everything on it: `ax.bar`, `ax.plot` and `ax.set_title`.\n\nThen:\n\n- `ax.set_xlabel` and `ax.set_ylabel`: what each axis measures, **and in which unit**.\n- `ax.set_ylim(0, 100)`: the limits of an axis.\n- `fig.savefig("chart.png", dpi=150, bbox_inches="tight")`: saving. `dpi` is the dots in an inch: 100 for a screen, 150 for a report and 300 for print. `"tight"` keeps the words at the edges from being cut.\n- **`plt.close(fig)`** after saving. Without it each figure stays in memory, and after twenty of them the library warns you.\n\nThe kind of file comes from its ending: `.png` for email and Word, and `.svg` for the web, which stays sharp when you make it larger.\n\n**In lessons you will find `plt.bar(...)` and `plt.title(...)` with no `ax`.** They work on “the current chart”, and confuse you once there are two. Always use `fig, ax`.\n\nOn a server with no screen, put `matplotlib.use("Agg")` before you import `pyplot`. Do not write `plt.show()` in a program that runs by itself: it waits for someone to close the window.'),
      `import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(6, 3.2))
bars = ax.barh(["Desk", "Chair", "Backpack", "Desk lamp"], [42500, 30660, 29900, 12549])
ax.invert_yaxis()                                    # the first name at the top
ax.set_xlabel("Sales in SAR")
ax.set_title("Desks sell the most")
fig.savefig("products.png", dpi=120, bbox_inches="tight")
fig.savefig("products.svg")
print(type(fig).__name__, type(ax).__name__, len(bars), "bars")
print("open figures:", len(plt.get_fignums()))
plt.close(fig)
print("after close:", len(plt.get_fignums()))`,
      B('`plt.show()` في مهمة ليلية. البرنامج ينتظر طوال الليل أن يغلق أحد نافذة لا يراها أحد.', '`plt.show()` in a job that runs at night. The program waits all night for somebody to close a window that nobody sees.'), { run: 1 }),
    L(B('خط على الزمن', 'A line over time'),
      B('`ax.plot(x, y)` يصل النقاط بخط. والخط يقول للعين «هذا تغير إلى هذا»، فلا تستعمله بين مدن.\n\n**أعطه تواريخ حقيقية لا نصوصاً.** بالتواريخ يعرف المحور أن بين يناير ومارس شهراً ناقصاً. وبالنصوص يرصها بمسافات متساوية ويختفي الفراغ.\n\n**وأكثر من خط:** `label=` لكل واحد، ثم `ax.legend()`. وأفضل منها أن تكتب الاسم عند نهاية الخط بـ `ax.annotate`: لا تنتقل العين بين الرسم والمفتاح.\n\n- أربعة خطوط على الأكثر. وإن كثرت فلوّن المهم، واجعل البقية رمادية.\n- `marker="o"` تظهر النقاط الحقيقية حين تكون قليلة.\n- `ax.grid(axis="y", alpha=0.3)` خطوط خفيفة تساعد على القراءة.\n- `linestyle="--"` لما هو تقدير لا قياس. وخط الشهر الذي لم ينته اجعله متقطعاً أو احذفه.\n\n**وتنسيق التواريخ:** `mdates.DateFormatter("%b")` لأسماء الأشهر، و`MonthLocator` لعلامة كل شهر.',
        '`ax.plot(x, y)` joins the points with a line. A line tells the eye “this became that”, so do not use it between cities.\n\n**Give it real dates, and not texts.** With dates the axis knows that a month is missing between January and March. With texts it puts them at equal steps, and the gap disappears.\n\n**More than one line:** a `label=` for each, and then `ax.legend()`. It is better still to write the name at the end of the line with `ax.annotate`: the eye does not go back and forth between the chart and the key.\n\n- Four lines at most. If there are more, colour the one that matters, and make the rest grey.\n- `marker="o"` shows the real points when they are few.\n- `ax.grid(axis="y", alpha=0.3)` gives light lines that help reading.\n- `linestyle="--"` is for what is a guess, and not measured. Break the line of a month that is not over, or leave it out.\n\n**The shape of dates:** `mdates.DateFormatter("%b")` for the names of the months, and `MonthLocator` for a mark at each month.'),
      `from datetime import date
import matplotlib.dates as mdates
import matplotlib.pyplot as plt

months = [date(2026, m, 1) for m in range(1, 13)]
sales = {"2026": [7.7, 8.0, 16.6, 20.2, 10.0, 9.4, 9.4, 21.4, 19.8, 9.3, 19.5, 17.5],
         "2025": [6.1, 7.2, 9.8, 9.1, 8.7, 8.0, 7.9, 18.0, 17.2, 9.9, 10.4, 12.0]}

fig, ax = plt.subplots(figsize=(7, 3.4))
for year, colour in (("2025", "#9aa5b1"), ("2026", "#0b63ce")):
    ax.plot(months, sales[year], color=colour, marker="o", markersize=4)
    ax.annotate(year, (months[-1], sales[year][-1]), xytext=(8, -3), textcoords="offset points", color=colour)
ax.xaxis.set_major_locator(mdates.MonthLocator())
ax.xaxis.set_major_formatter(mdates.DateFormatter("%b"))
ax.set_ylim(0)
ax.set_ylabel("Sales, thousand SAR")
ax.grid(axis="y", alpha=0.3)
ax.set_title("Back to school is the high season in both years")
fig.savefig("years.png", dpi=110, bbox_inches="tight")
plt.close(fig)
print("two lines,", len(months), "months")`,
      B('خط يصل بين الرياض وجدة وأبها. ما الذي في منتصف الطريق بين مدينتين؟ لا شيء. استعمل أعمدة.', 'A line that joins Riyadh, Jeddah and Abha. What is halfway between two cities? Nothing. Use bars.'), { run: 1 }),
    L(B('اكتب على الرسم ما يحتاج إليه القارئ', 'Write on the chart what the reader needs'),
      B('الرسم يُرسل وحده في رسالة، بلا شرح منك. فليقل بنفسه:\n\n1. **العنوان يقول النتيجة**: «المكاتب ربع المبيعات»، لا «المبيعات حسب المنتج».\n2. **الوحدة**: ريال؟ ألف ريال؟ طلب؟\n3. **الفترة والمصدر** بخط صغير: `fig.text(0.01, 0.01, "Jan-Dec 2026, from the order system", fontsize=8)`.\n\n**والأرقام على الأعمدة:** `ax.bar_label(bars, fmt="{:,.0f}", padding=3)`. ومعها لا تحتاج إلى أرقام المحور، فاحذفها: `ax.set_yticks([])`. لا تكتب الرقم مرتين.\n\n**والأرقام الكبيرة:** `1e6` في زاوية المحور لا يفهمها أحد. اقسم على ألف واكتب «ألف ريال»، أو:\n\n```\nax.yaxis.set_major_formatter("{x:,.0f}")\n```\n\n**وأسماء متراكبة تحت الأعمدة؟** لا تدوّرها، بل اجعل الأعمدة أفقية بـ `barh`.\n\n**ونظف الإطار:** `ax.spines[["top", "right"]].set_visible(False)`. كل خط لا يقول شيئاً يُحذف.',
        'A chart is sent alone in a message, with no words from you. So it has to say by itself:\n\n1. **The title says the finding**: “Desks are a quarter of the sales”, and not “Sales by product”.\n2. **The unit**: SAR, thousands of SAR, or orders?\n3. **The period and the source** in small letters: `fig.text(0.01, 0.01, "Jan-Dec 2026, from the order system", fontsize=8)`.\n\n**Numbers on the bars:** `ax.bar_label(bars, fmt="{:,.0f}", padding=3)`. With them you do not need the numbers of the axis, so take them off: `ax.set_yticks([])`. Do not write a number twice.\n\n**Large numbers:** nobody understands a `1e6` in the corner of an axis. Divide by a thousand and write “thousand SAR”, or:\n\n```\nax.yaxis.set_major_formatter("{x:,.0f}")\n```\n\n**Names on top of each other below the bars?** Do not turn them, but lay the bars down with `barh`.\n\n**Clean the frame:** `ax.spines[["top", "right"]].set_visible(False)`. Each line that says nothing goes away.'),
      `import matplotlib.pyplot as plt

def bar_chart(names, values, title, note, path, highlight=None):
    fig, ax = plt.subplots(figsize=(6.5, 0.45 * len(names) + 1))
    colours = ["#0b63ce" if name == highlight else "#b8c4d0" for name in names]
    bars = ax.barh(names, values, color=colours)
    ax.bar_label(bars, fmt="{:,.0f}", padding=4)
    ax.invert_yaxis()
    ax.set_xticks([])
    ax.spines[["top", "right", "bottom"]].set_visible(False)
    ax.set_title(title, loc="left", fontweight="bold")
    fig.text(0.01, 0.03, note, fontsize=8, color="#5b6670")
    fig.savefig(path, dpi=120, bbox_inches="tight")
    plt.close(fig)

names = ["Desk", "Chair", "Backpack", "Paper A4", "Notebook", "Desk lamp", "Pen"]
values = [42500, 30660, 29900, 22700, 17700, 14950, 10559]
share = values[0] / sum(values)
bar_chart(names, values, f"Desks are {share:.0%} of the sales", "SAR, January to December 2026. Source: the order system.", "desks.png", highlight="Desk")
print(f"{share:.1%}")`,
      B('نسبة في العنوان مكتوبة بيدك. الشهر القادم تتغير البيانات ويبقى العنوان. احسبها في الكود واكتبها بـ f-string.', 'A percentage in the title that you typed by hand. Next month the data changes, and the title stays. Work it out in the code, and write it with an f-string.'), { run: 1 }),
    L(B('العربية في الرسوم', 'Arabic text in charts'),
      B('**من الإصدار 3.11 يرسم `matplotlib` العربية صحيحة**: حروف متصلة ومن اليمين إلى اليسار، بلا أي عمل منك. افحص إصدارك:\n\n```\nprint(matplotlib.__version__)\n```\n\nوقبل ذلك كانت الحروف تخرج منفصلة ومعكوسة. وهذه الصفحة فيها 3.10، فترى ذلك بعينك في المثال. **وحل الإصدارات القديمة** الذي ستجده في كل الشروح: مكتبتان `arabic-reshaper` و`python-bidi`، كالأسبوع الثاني عشر مع PDF.\n\n**ولا تستعمل الاثنين معاً.** كود قديم يعكس الحروف بيده ثم يعمل على 3.11 يعكسها مرتين. فإن حدّثت المكتبة فاحذف ذلك السطر.\n\n**والخط:** الافتراضي `DejaVu Sans` فيه حروف عربية مقبولة. ولخط مكتبك:\n\n```\nplt.rcParams["font.family"] = ["Noto Naskh Arabic", "DejaVu Sans"]\n```\n\nوالثاني احتياط لما ليس في الأول. وخط غير مثبت لا يوقف البرنامج، بل يطبع تحذيراً ويرسم بغيره. وعلى الخادم ثبّت الخط كما ثبتّه عندك.\n\n**والأسلم دائماً:** عنوان بالعربية في صفحة HTML أو Word، وتحته رسم ليس فيه إلا أرقام وأسماء قليلة.\n\nوللرسم العربي ابدأ من اليمين: `ax.invert_xaxis()` للأعمدة الأفقية، و`ax.yaxis.tick_right()` للأسماء.',
        '**From version 3.11, `matplotlib` draws Arabic well**: joined letters, from right to left, with no work from you. Check your version:\n\n```\nprint(matplotlib.__version__)\n```\n\nBefore that the letters came out apart and backwards. This page has 3.10, so you see that with your own eyes in the example. **The way for old versions**, which you find in all lessons: the two libraries `arabic-reshaper` and `python-bidi`, as in week 12 with PDF.\n\n**Do not use both together.** Old code that turns the letters by hand and then runs on 3.11 turns them twice. If you upgrade the library, delete that line.\n\n**The font:** the default `DejaVu Sans` has fair Arabic letters. For the font of your office:\n\n```\nplt.rcParams["font.family"] = ["Noto Naskh Arabic", "DejaVu Sans"]\n```\n\nThe second one is for what the first does not have. A font that is not installed does not stop the program: it prints a warning and draws with another. Install the font on the server as you did on your computer.\n\n**What is always safest:** a heading in Arabic on an HTML or a Word page, and below it a chart that only has numbers and a few names.\n\nFor an Arabic chart, start from the right: `ax.invert_xaxis()` for bars that lie down, and `ax.yaxis.tick_right()` for the names.'),
      `import matplotlib
import matplotlib.pyplot as plt

names = ["\\u0627\\u0644\\u0631\\u064a\\u0627\\u0636", "\\u062c\\u062f\\u0629", "\\u0623\\u0628\\u0647\\u0627"]      # Riyadh, Jeddah, Abha in Arabic letters
new = tuple(int(part) for part in matplotlib.__version__.split(".")[:2]) >= (3, 11)
print(matplotlib.__version__, "- Arabic letters are", "joined" if new else "apart: this version needs arabic-reshaper")

fig, ax = plt.subplots(figsize=(5.5, 2.4))
bars = ax.barh(names, [73825, 53700, 15396], color="#0b63ce")
ax.bar_label(bars, fmt="{:,.0f}", label_type="center", color="white")
ax.invert_yaxis()
ax.invert_xaxis()                      # bars grow from the right
ax.yaxis.tick_right()                  # and the names stand at the right
ax.set_xticks([])
ax.spines[["top", "left", "bottom"]].set_visible(False)
fig.savefig("arabic.png", dpi=120, bbox_inches="tight")
plt.close(fig)`,
      B('نسخ دالة `ar()` من شرح قديم مع إصدار جديد. الحروف تُعكس مرتين وتظهر خاطئة، فتظن أن العربية لا تعمل.', 'Copying an `ar()` function from an old lesson with a new version. The letters are turned twice and look wrong, and you think that Arabic does not work.'), { run: 1 })
  ],
  practice: [
    P('شغّل المثال الأول، ثم غيّر `ax.bar` إلى `ax.barh`.', 'Run the first example, and then change `ax.bar` to `ax.barh`.', 'الأعمدة أفقية، والأول في الأسفل. أضف `ax.invert_yaxis()`.', 'The bars lie down, with the first at the bottom. Add `ax.invert_yaxis()`.'),
    P('ارسم الأشهر نصوصاً مرة وتواريخ مرة، واحذف فبراير من الاثنين.', 'Draw the months as texts, and then as dates, and leave out February in both.', 'بالتواريخ ترى المسافة الأطول. وبالنصوص لا ترى شيئاً.', 'With dates you see the longer step. With texts you see nothing.'),
    P('احفظ رسماً بـ `dpi=60` ثم بـ `dpi=300`، وافتحهما وقارن حجم الملفين.', 'Save a chart with `dpi=60`, and then with `dpi=300`. Open both, and compare the size of the files.', 'الأول ضبابي، والثاني أكبر كثيراً. و150 وسط جيد.', 'The first is blurred, and the second is much larger. 150 is a good middle.'),
    P('اكتب ثلاثة عناوين تقول النتيجة لثلاثة رسوم عندك.', 'Write three titles that say the finding, for three charts of yours.', 'كل عنوان جملة فيها فعل أو رقم.', 'Each title is a sentence with a verb or a number in it.'),
    P('ارسم أسماء مدن عربية على جهازك، بعد أن تطبع `matplotlib.__version__`.', 'Draw the names of cities in Arabic on your computer, after you print `matplotlib.__version__`.', 'من 3.11 تظهر متصلة. وقبلها منفصلة.', 'From 3.11 they are joined. Before that they are apart.'),
    P('خذ رسماً من تقرير قديم، واحذف منه كل خط لا يقول شيئاً.', 'Take a chart from an old report, and remove each line from it that says nothing.', 'الإطار والشبكة الثقيلة والمفتاح المكرر أول ما يذهب.', 'The frame, the heavy grid and a key that repeats are the first to go.')
  ],
  drills: [
    D(B('اكتب `city_chart(sales)` تأخذ قاموساً من المدينة إلى المبلغ، وتعيد `fig` فيها أعمدة **أفقية** مرتبة: الأكبر في **الأعلى**. العنوان `Sales by city`، وعنوان المحور الأفقي `SAR`.', 'Write `city_chart(sales)` that takes a dictionary from the city to the amount, and returns a `fig` with bars that **lie down**, in order: the greatest at **the top**. The title is `Sales by city`, and the label of the x axis is `SAR`.'),
      'import matplotlib.pyplot as plt\n\n\ndef city_chart(sales):\n    fig, ax = plt.subplots()\n    ax.bar(sales.keys(), sales.values())\n    return fig\n',
      { test: 'fig = city_chart({"Abha": 5, "Riyadh": 30, "Jeddah": 12})\nax = fig.axes[0]\nbars = list(ax.patches)\nassert len(bars) == 3 and sorted(b.get_width() for b in bars) == [5, 12, 30], "lie the bars down with barh"\nfig.canvas.draw()\nnames = {round(p): t.get_text() for p, t in zip(ax.get_yticks(), ax.get_yticklabels())}\ntop_first = sorted(bars, key=lambda b: ax.transData.transform((0, b.get_y() + b.get_height() / 2))[1], reverse=True)\nassert [names[round(b.get_y() + b.get_height() / 2)] for b in top_first] == ["Riyadh", "Jeddah", "Abha"], "the greatest goes to the top"\nassert ax.get_title() == "Sales by city" and ax.get_xlabel() == "SAR"' },
      [B('رتب أولاً: `sorted(sales.items(), key=lambda pair: pair[1], reverse=True)`.', 'Sort first: `sorted(sales.items(), key=lambda pair: pair[1], reverse=True)`.'), B('ثم `ax.barh(names, values)` و`ax.invert_yaxis()`.', 'Then `ax.barh(names, values)` and `ax.invert_yaxis()`.')],
      'import matplotlib.pyplot as plt\n\n\ndef city_chart(sales):\n    pairs = sorted(sales.items(), key=lambda pair: pair[1], reverse=True)\n    fig, ax = plt.subplots()\n    ax.barh([name for name, _ in pairs], [value for _, value in pairs])\n    ax.invert_yaxis()\n    ax.set_title("Sales by city")\n    ax.set_xlabel("SAR")\n    return fig\n'),
    D(B('اكتب `save_all(charts, folder)`: القاموس من الاسم إلى دالة تأخذ `ax` وترسم عليه. احفظ كل رسم في `folder/الاسم.png`، وأنشئ المجلد إن لم يوجد، وأعد قائمة أسماء الملفات بالترتيب. **ولا تترك أي لوحة مفتوحة**، ولو فشلت إحدى الدوال.', 'Write `save_all(charts, folder)`: the dictionary goes from a name to a function that takes an `ax` and draws on it. Save each chart in `folder/name.png`, make the folder if it is not there, and return the list of the file names in order. **Leave no figure open**, even if one of the functions fails.'),
      'from pathlib import Path\nimport matplotlib.pyplot as plt\n\n\ndef save_all(charts, folder):\n    for name, draw in charts.items():\n        fig, ax = plt.subplots()\n        draw(ax)\n        fig.savefig(name + ".png")\n',
      { test: 'plt.close("all")\ngot = save_all({"b": lambda ax: ax.plot([1, 2]), "a": lambda ax: ax.bar(["x"], [1])}, "out/charts")\nassert got == ["b.png", "a.png"], got\nassert all((Path("out/charts") / name).read_bytes()[:4] == b"\\x89PNG" for name in got)\nassert plt.get_fignums() == [], "a figure is still open"\ntry:\n    save_all({"bad": lambda ax: 1 / 0}, "out/charts")\nexcept ZeroDivisionError:\n    pass\nassert plt.get_fignums() == [], "open after an error"' },
      [B('`Path(folder).mkdir(parents=True, exist_ok=True)`', '`Path(folder).mkdir(parents=True, exist_ok=True)`'), B('`try:` ثم `finally: plt.close(fig)`.', '`try:`, and then `finally: plt.close(fig)`.')],
      'from pathlib import Path\nimport matplotlib.pyplot as plt\n\n\ndef save_all(charts, folder):\n    folder = Path(folder)\n    folder.mkdir(parents=True, exist_ok=True)\n    names = []\n    for name, draw in charts.items():\n        fig, ax = plt.subplots()\n        try:\n            draw(ax)\n            fig.savefig(folder / f"{name}.png")\n        finally:\n            plt.close(fig)\n        names.append(f"{name}.png")\n    return names\n'),
    D(B('اكتب `year_line(rows)` تأخذ أزواج `(نص تاريخ, مبلغ)` بأي ترتيب، مثل `("2026-03-01", 5)`، وتعيد `fig` فيها خط واحد. المحور الأفقي **تواريخ حقيقية** مرتبة، والمحور الرأسي يبدأ من الصفر.', 'Write `year_line(rows)` that takes pairs of `(date text, amount)` in any order, like `("2026-03-01", 5)`, and returns a `fig` with one line. The x axis has **real dates** in order, and the y axis starts from zero.'),
      'from datetime import date\nimport matplotlib.pyplot as plt\n\n\ndef year_line(rows):\n    fig, ax = plt.subplots()\n    ax.plot([day for day, _ in rows], [value for _, value in rows])\n    return fig\n',
      { test: 'fig = year_line([("2026-03-01", 50), ("2026-01-01", 40), ("2026-04-01", 45)])\nax = fig.axes[0]\nassert len(ax.lines) == 1\ndays = [d for d in ax.lines[0].get_xdata(orig=True)]\nassert [str(d)[:10] for d in days] == ["2026-01-01", "2026-03-01", "2026-04-01"], days\nassert not isinstance(days[0], str), "real dates, and not texts"\nassert list(ax.lines[0].get_ydata()) == [40, 50, 45]\nassert ax.get_ylim()[0] == 0 and ax.get_ylim()[1] > 50, ax.get_ylim()' },
      [B('`sorted((date.fromisoformat(day), value) for day, value in rows)`', '`sorted((date.fromisoformat(day), value) for day, value in rows)`'), B('`ax.set_ylim(0)` بعد الرسم: الحد الأعلى يبقى كما اختارته المكتبة.', '`ax.set_ylim(0)` after drawing: the upper limit stays as the library chose it.')],
      'from datetime import date\nimport matplotlib.pyplot as plt\n\n\ndef year_line(rows):\n    points = sorted((date.fromisoformat(day), value) for day, value in rows)\n    fig, ax = plt.subplots()\n    ax.plot([day for day, _ in points], [value for _, value in points], marker="o")\n    ax.set_ylim(0)\n    return fig\n'),
    D(B('اكتب `finding(sales)` تعيد عنواناً يقول النتيجة من قاموس منتجات ومبالغ. إن كان الأول ربع المجموع أو أكثر: `Desk: 40% of the sales`. وإلا فأول ثلاثة: `The top 3 make 45% of the sales`. والنسبة مقربة إلى عدد صحيح. وقاموس فارغ أو مجموعه صفر: `No sales`.', 'Write `finding(sales)` that returns a title that says the finding, from a dictionary of products and amounts. If the first is a quarter of the sum or more: `Desk: 40% of the sales`. If not, the first three: `The top 3 make 45% of the sales`. The percentage is rounded to a whole number. An empty dictionary, or one whose sum is zero, gives `No sales`.'),
      'def finding(sales):\n    return "Sales by product"\n',
      { test: 'assert finding({"Pen": 10, "Desk": 40, "Bag": 50 - 15, "Pad": 15}) == "Desk: 40% of the sales", finding({"Pen": 10, "Desk": 40, "Bag": 35, "Pad": 15})\neven = {c: 10 for c in "abcdefgh"}\nassert finding(even) == "The top 3 make 38% of the sales", finding(even)\nassert finding({"a": 25, "b": 24, "c": 24, "d": 24, "e": 3}) == "a: 25% of the sales"\nassert finding({}) == "No sales" and finding({"a": 0}) == "No sales" and finding({"a": 5}) == "a: 100% of the sales"' },
      [B('`total = sum(sales.values())` أولاً، واسأل هل هو صفر.', 'First `total = sum(sales.values())`, and ask if it is zero.'), B('`sorted(..., reverse=True)[:3]`، والنسبة بـ `:.0%`.', '`sorted(..., reverse=True)[:3]`, and the percentage with `:.0%`.')],
      'def finding(sales):\n    total = sum(sales.values())\n    if not total:\n        return "No sales"\n    top = sorted(sales.items(), key=lambda pair: pair[1], reverse=True)\n    name, value = top[0]\n    if value / total >= 0.25:\n        return f"{name}: {value / total:.0%} of the sales"\n    return f"The top 3 make {sum(value for _, value in top[:3]) / total:.0%} of the sales"\n'),
    D(B('أصلح `two_years(this, last)`: قائمتان من 12 رقماً. المطلوب خطان، الحالي بلون `#0b63ce` والسابق بلون `#9aa5b1`، ولكل منهما `label` (`This year` و`Last year`) ومفتاح ظاهر، وعنوان المحور الرأسي `SAR`. وإن كانت `this` أقصر (السنة لم تنته) يقف خطها عند آخر شهر. والشهر الأول رقمه 1.', 'Repair `two_years(this, last)`: two lists of up to 12 numbers. It should have two lines, this year in the colour `#0b63ce` and the last in `#9aa5b1`, each with a `label` (`This year` and `Last year`), a legend that shows, and `SAR` as the label of the y axis. If `this` is shorter (the year is not over), its line stops at its last month. The first month has the number 1.'),
      'import matplotlib.pyplot as plt\n\n\ndef two_years(this, last):\n    fig, ax = plt.subplots()\n    ax.plot(this + [0] * (12 - len(this)))\n    ax.plot(last)\n    return fig\n',
      { test: 'from matplotlib.colors import to_hex\nfig = two_years([5, 6, 7], list(range(12)))\nax = fig.axes[0]\nlines = {line.get_label(): line for line in ax.lines}\nassert set(lines) == {"This year", "Last year"}, list(lines)\nassert list(lines["This year"].get_xdata()) == [1, 2, 3] and list(lines["This year"].get_ydata()) == [5, 6, 7], "no zeros for months to come"\nassert list(lines["Last year"].get_xdata()) == list(range(1, 13))\nassert to_hex(lines["This year"].get_color()) == "#0b63ce" and to_hex(lines["Last year"].get_color()) == "#9aa5b1"\nassert ax.get_legend() is not None and ax.get_ylabel() == "SAR"' },
      [B('`ax.plot(range(1, len(this) + 1), this, ...)`', '`ax.plot(range(1, len(this) + 1), this, ...)`'), B('`label=` لا تظهر حتى تكتب `ax.legend()`.', 'A `label=` does not show until you write `ax.legend()`.')],
      'import matplotlib.pyplot as plt\n\n\ndef two_years(this, last):\n    fig, ax = plt.subplots()\n    ax.plot(range(1, len(last) + 1), last, color="#9aa5b1", label="Last year")\n    ax.plot(range(1, len(this) + 1), this, color="#0b63ce", label="This year")\n    ax.set_ylabel("SAR")\n    ax.legend()\n    return fig\n')
  ],
  code: [
    C(B('رسم خط جاهز للتقرير', 'A line chart that is ready for a report'), `from datetime import date
import matplotlib.pyplot as plt

def line_chart(days, values, title, unit, path):
    fig, ax = plt.subplots(figsize=(7, 3))
    ax.plot(days, values, color="#0b63ce", linewidth=2)
    top = max(range(len(values)), key=values.__getitem__)
    spots = {len(values) - 1: ((8, -4), "left"), top: ((0, 7), "center")}      # the last point and the highest one
    for i, (place, align) in spots.items():
        ax.annotate(f"{values[i]:,.0f}", (days[i], values[i]), xytext=place, textcoords="offset points", ha=align, fontweight="bold")
    ax.set_ylim(0, max(values) * 1.15)
    ax.yaxis.set_major_formatter("{x:,.0f}")
    ax.set_ylabel(unit)
    ax.grid(axis="y", alpha=0.25)
    ax.spines[["top", "right", "left"]].set_visible(False)
    ax.set_title(title, loc="left", fontweight="bold")
    fig.autofmt_xdate(rotation=0, ha="center")
    fig.savefig(path, dpi=130, bbox_inches="tight")
    plt.close(fig)

days = [date(2026, m, 1) for m in range(1, 13)]
line_chart(days, [7750, 8043, 16644, 20243, 9981, 9352, 9383, 21443, 19825, 9326, 19505, 17473],
           "August was the best month of 2026", "Sales, SAR", "line.png")`),
    C(B('كيف تتوزع الطلبات؟', 'How are the orders spread?'), `import random
import matplotlib.pyplot as plt

rng = random.Random(4)
orders = [round(rng.lognormvariate(4.2, 0.9), 2) for _ in range(800)]          # made up: many small ones and a few large
middle = sorted(orders)[len(orders) // 2]
mean = sum(orders) / len(orders)

fig, ax = plt.subplots(figsize=(7, 3))
ax.hist(orders, bins=range(0, 601, 25), color="#b8c4d0", edgecolor="white")
for value, text, colour, height in ((middle, "median", "#0b63ce", 1.12), (mean, "mean", "#c2410c", 0.8)):
    ax.axvline(value, color=colour)
    ax.annotate(f" {text} {value:.0f} ", (value, 195 * height), color=colour, ha="right" if text == "median" else "left")
ax.set_ylim(0, 240)
ax.set_xlabel("Size of the order, SAR")
ax.set_ylabel("Orders")
ax.set_title("Most orders are small, and a few large ones pull the mean up", loc="left")
fig.savefig("spread.png", dpi=120, bbox_inches="tight")
plt.close(fig)`)
  ],
  words: [
    W('bar chart', 'رسم بالأعمدة', 'a chart that shows each value as a bar', 'A bar chart shows which city sells the most.'),
    W('line chart', 'رسم بخط يصل النقاط', 'a chart that joins the points with a line', 'Use a line chart for change over time.'),
    W('axis', 'محور الرسم، أفقي أو رأسي', 'the line of a chart that has the numbers or the names', 'The y axis starts from zero.'),
    W('legend', 'مفتاح يشرح ألوان الرسم', 'the key that says what each colour means', 'With one line you need no legend.'),
    W('to annotate', 'يكتب ملاحظة على نقطة في الرسم', 'to write a note at a point of the chart', 'Annotate the highest month.'),
    W('resolution', 'دقة الصورة', 'how many dots a picture has', 'Print needs a higher resolution.')
  ],
  read: [
    R('Matplotlib: quick start guide', 'https://matplotlib.org/stable/users/explain/quick_start.html', 'انظر إلى الصورة التي تسمي أجزاء اللوحة.', 'Look at the picture that names the parts of a figure.'),
    R('Matplotlib: plot types', 'https://matplotlib.org/stable/plot_types/index.html', 'كل الأنواع بصورها، مع كود قصير لكل نوع.', 'All of the types with their pictures, and a short code for each.')
  ],
  challenge: B('ارسم رسماً واحداً من بيانات تهمك، وأرسله إلى شخص بلا أي كلمة. ثم اسأله: ماذا فهمت؟ إن لم يقل ما أردت، فالعيب في العنوان أو في نوع الرسم.',
    'Draw one chart from data that matters to you, and send it to someone with no words at all. Then ask what they understood. If they do not say what you meant, the fault is in the title or in the kind of chart.'),
  quiz: [
    Q(B('تريد أن تقارن مبيعات 15 فرعاً أسماؤها طويلة. أي رسم؟', 'You want to compare the sales of 15 branches with long names. Which chart?'), [B('أعمدة أفقية مرتبة', 'Bars that lie down, in order'), B('خط يصل بين الفروع', 'A line that joins the branches'), B('دائرة من 15 جزءاً', 'A pie with 15 parts'), B('أعمدة رأسية بأسماء مائلة', 'Standing bars, with the names turned')], B('الأسماء تُقرأ أفقياً بلا تدوير، والترتيب يجعل المقارنة فورية.', 'The names are read with no turning, and the order makes the comparing quick.')),
    Q(B('ما الفرق بين `fig` و`ax`؟', 'What is the difference between `fig` and `ax`?'), [B('`fig` الصورة كلها، و`ax` رسم داخلها', '`fig` is the picture, and `ax` a chart in it'), B('`fig` للأعمدة، و`ax` للخطوط', '`fig` is for bars, and `ax` for lines'), B('`fig` للحفظ في PNG، و`ax` في SVG', '`fig` saves as PNG, and `ax` as SVG'), B('`ax` الصورة كلها، و`fig` محور واحد', '`ax` is the picture, and `fig` one axis')], B('ولهذا الحفظ من `fig`، والعنوان والأعمدة من `ax`. وقد تكون في اللوحة أربعة `ax`.', 'This is why you save from `fig`, and the title and bars are on `ax`. A figure may have four of them.')),
    Q(B('برنامجك يرسم 200 رسم فتكبر ذاكرته حتى يتوقف. ماذا نسيت؟', 'Your program draws 200 charts, and its memory grows until it stops. What did you forget?'), [B('`plt.close(fig)`', '`plt.close(fig)`'), B('`plt.show()`', '`plt.show()`'), B('`ax.legend()`', '`ax.legend()`'), B('`dpi=100`', '`dpi=100`')], B('كل لوحة تبقى مفتوحة حتى تغلقها، ولو انتهت الدالة التي رسمتها.', 'Each figure stays open until you close it, even after the function that drew it is over.')),
    Q(B('أي عنوان أفضل لرسم يرسله المدير إلى غيره؟', 'Which title is best for a chart that the manager will pass on?'), [B('المكاتب ربع مبيعات 2026', 'Desks are a quarter of the 2026 sales'), B('المبيعات حسب المنتج في السنة الماضية', 'The sales by product in the last year'), B('رسم بياني بالأعمدة للمنتجات السبعة', 'A bar chart of all of the seven products'), B('الشكل رقم 3 من تقرير المبيعات', 'Figure number 3 of the sales report')], B('يقول ما يجب أن يراه القارئ. والبقية تقول ما نوع الصورة.', 'It says what the reader should see. The others say what kind of picture it is.')),
    Q(B('رسمت الأشهر نصوصاً `"Jan"` و`"Mar"`، وفبراير ناقص. ماذا يرى القارئ؟', 'You drew the months as the texts `"Jan"` and `"Mar"`, and February is missing. What does the reader see?'), [B('خطاً عادياً بلا أي فجوة', 'An ordinary line with no gap'), B('فراغاً مكان فبراير', 'An empty place for February'), B('خطاً ينزل إلى الصفر', 'A line that goes down to zero'), B('رسالة خطأ من المكتبة', 'An error from the library')], B('النصوص تُرص بمسافات متساوية. والتواريخ الحقيقية تترك مكان الشهر.', 'Texts are put at equal steps. Real dates leave a place for the month.')),
    Q(B('حدّثت `matplotlib` إلى 3.11، وعندك دالة قديمة تعكس الحروف العربية قبل الرسم. ماذا تفعل؟', 'You upgraded `matplotlib` to 3.11, and have an old function that turns the Arabic letters before drawing. What do you do?'), [B('تحذفها، وإلا عُكست مرتين', 'Delete it, or they are turned twice'), B('تبقيها، فهي لازمة للعربية', 'Keep it, as Arabic always needs it'), B('تستدعيها مرتين لكل نص', 'Call it twice for each text'), B('تعيد المكتبة إلى 3.10', 'Take the library back to 3.10')], B('الإصدار الجديد يصل الحروف ويرتبها وحده، فلا تحتاج إليها.', 'The new version joins the letters and puts them in order by itself.')),
    T(B('أي دالة تكتب الأرقام على الأعمدة؟ اكتب اسمها.', 'Which method writes the numbers on the bars? Write its name.'), ['bar_label', 'ax.bar_label', 'bar_label()', 'ax.bar_label()'], B('`ax.bar_label(bars, fmt="{:,.0f}")`. ثم احذف أرقام المحور.', '`ax.bar_label(bars, fmt="{:,.0f}")`. Then take the numbers off the axis.')),
    T(B('ما الدالة التي تحفظ اللوحة في ملف؟ اكتب اسمها فقط.', 'Which method saves the figure into a file? Write only its name.'), ['savefig', 'fig.savefig', 'savefig()', 'fig.savefig()', '.savefig()'], B('`fig.savefig("chart.png", dpi=150, bbox_inches="tight")`.', '`fig.savefig("chart.png", dpi=150, bbox_inches="tight")`.')),
    O(B('رتّب خطوات رسم للتقرير.', 'Put in order the steps of a chart for a report.'), [B('كتابة السؤال', 'Write the question'), B('ترتيب البيانات', 'Sort the data'), B('`plt.subplots()` ثم الرسم على `ax`', '`plt.subplots()`, and then draw on `ax`'), B('العنوان والوحدة والأرقام', 'The title, the unit and the numbers'), B('`savefig` ثم `close`', '`savefig`, and then `close`')], B('السؤال يختار الرسم. والعنوان آخراً، لأنك تعرف النتيجة بعد أن ترى.', 'The question chooses the chart. The title comes late, as you know the finding once you have looked.'))
  ]
};
