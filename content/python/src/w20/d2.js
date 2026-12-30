// Python week 20, day 2 — charts from a DataFrame, charts that do not lie, colours that everyone can see, several charts in one picture, and a chart inside a page, an email or a workbook.
// Checked 2026-12-30 on Python 3.14 with matplotlib 3.11.2, pandas 3.0.6 and openpyxl 3.1.5 (each picture was looked at).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
const YEAR = `import matplotlib.pyplot as plt
import pandas as pd

months = pd.date_range("2026-01-01", periods=12, freq="MS")
df = pd.DataFrame({"Riyadh": [3.4, 3.1, 7.2, 9.0, 4.1, 4.4, 4.0, 9.8, 8.9, 4.0, 8.6, 7.3],
                   "Jeddah": [2.3, 2.9, 5.1, 6.0, 3.2, 2.8, 3.1, 6.9, 6.1, 3.0, 6.4, 5.9],
                   "Abha": [1.0, 0.8, 1.5, 1.9, 1.1, 0.9, 1.0, 2.0, 2.1, 0.9, 1.1, 1.1]}, index=months)
`;
module.exports = {
  title: B('رسم صادق في مكانه', 'An honest chart in its place'),
  goal: B('ترسم من `DataFrame` مباشرة، وتعرف كيف يكذب الرسم فلا تفعلها، وتضع عدة رسوم في صورة واحدة، ثم تدخلها في صفحة ورسالة وملف Excel.',
    'You draw right from a `DataFrame`, know how a chart lies so that you do not do it, put several charts into one picture, and then place them in a page, an email and an Excel file.'),
  learn: [
    L(B('من الجدول إلى الرسم مباشرة', 'From the table right to the chart'),
      B('`DataFrame` يعرف كيف يرسم نفسه، و`matplotlib` تحته:\n\n```\nax = df.plot(figsize=(7, 3))\n```\n\nالفهرس يصير المحور الأفقي، وكل عمود خطاً، واسمه في المفتاح. ويعيد `ax`، فتكمل عليه بكل ما عرفته أمس.\n\n- `df.plot()` خطوط. و`df["Riyadh"].plot()` خط واحد.\n- `df.plot.bar()` و`df.plot.barh()`، ومع `stacked=True` فوق بعضها.\n- `df.plot.scatter(x="quantity", y="total")` نقاط.\n- `df["total"].plot.hist(bins=30)` توزيع.\n- **`ax=ax`** ليرسم على محور أنشأته أنت، لا على لوحة جديدة.\n\n**رتب ولخص قبل أن ترسم.** `df.plot()` على جدول الطلبات الخام يرسم ألف خط بلا معنى. لخص بـ `groupby` أو `resample` أولاً، ثم ارسم الناتج.\n\nوللحفظ خذ اللوحة من المحور: `ax.figure.savefig(...)`.\n\n**متى أيهما؟** `df.plot` لنظرة سريعة وأنت تستكشف. و`fig, ax` بدالتك للتقرير، حيث يهم كل تفصيل.',
        'A `DataFrame` knows how to draw itself, with `matplotlib` under it:\n\n```\nax = df.plot(figsize=(7, 3))\n```\n\nThe index becomes the x axis, and each column a line with its name in the legend. It returns the `ax`, so you go on with all that you learned yesterday.\n\n- `df.plot()` gives lines. `df["Riyadh"].plot()` is one line.\n- `df.plot.bar()` and `df.plot.barh()`, and with `stacked=True` on top of each other.\n- `df.plot.scatter(x="quantity", y="total")` gives points.\n- `df["total"].plot.hist(bins=30)` shows how values are spread.\n- **`ax=ax`** draws on axes that you made, and not on a new figure.\n\n**Sort and sum up before you draw.** `df.plot()` on the raw table of orders draws a thousand strokes that mean nothing. Sum up with `groupby` or `resample` first, and then draw the result.\n\nTo save, take the figure from the axes: `ax.figure.savefig(...)`.\n\n**Which one, and when?** `df.plot` is for a quick look while you explore. `fig, ax` with your own function is for the report, where each detail matters.'),
      YEAR + `
ax = df.plot(figsize=(7, 3), color=["#0b63ce", "#c2410c", "#5b6670"])
ax.set_ylim(0)
ax.set_ylabel("Thousand SAR")
ax.set_title("All three cities rise and fall together", loc="left")
ax.figure.savefig("cities.png", dpi=110, bbox_inches="tight")
plt.close(ax.figure)

total = df.sum().sort_values()
ax = total.plot.barh(figsize=(6, 1.8), color="#0b63ce", xlim=(0, 85))
ax.bar_label(ax.containers[0], fmt="{:.1f}", padding=3)
ax.figure.savefig("totals.png", dpi=110, bbox_inches="tight")
plt.close(ax.figure)
print(total.round(1).to_dict())`,
      B('`df.plot()` على جدول فيه رقم الطلب والكمية والسعر معاً. ثلاثة أشياء بثلاث وحدات على محور واحد. اختر العمود.', '`df.plot()` on a table that has the order number, the quantity and the price together. Three things in three units on one axis. Choose the column.'), { run: 1 }),
    L(B('كيف يكذب الرسم؟', 'How does a chart lie?'),
      B('الأرقام صحيحة، والعين تُخدع:\n\n1. **أعمدة لا تبدأ من الصفر.** 98 و100 تبدوان ضعفين إن بدأ المحور من 96. العين تقارن **طول** العمود. فالأعمدة من الصفر دائماً. والخط قد لا يبدأ منه إن كان التغير الصغير مهماً (حرارة، سعر صرف)، واكتب ذلك.\n2. **فترة مختارة.** «ارتفاع منذ يوليو» وقبله هبوط أكبر. أظهر سنة على الأقل، أو العام الماضي معها.\n3. **محوران رأسيان.** `twinx()` تجعل أي خطين يتقاطعان حيث تشاء. رسمان فوق بعضهما أصدق.\n4. **المتراكم.** خط المجموع المتراكم يصعد دائماً، ولو كانت المبيعات تنهار.\n5. **شهر لم ينته** في آخر الخط، فيبدو سقوطاً.\n6. **أشكال مجسمة.** تخفي طول العمود، ولا تضيف شيئاً.\n\n**السؤال الذي يحميك:** لو رسم خصمي هذه البيانات، هل يصل القارئ إلى النتيجة نفسها؟\n\nوأكثر هذه الأخطاء ليست كذباً مقصوداً، بل إعداد افتراضي لم ينظر إليه أحد. فالمكتبة تختار حدود الخط وحدها.',
        'The numbers are right, and the eye is misled:\n\n1. **Bars that do not start from zero.** 98 and 100 look like one and two if the axis starts from 96. The eye compares the **length** of a bar. So bars always start from zero. A line may start elsewhere if a small change matters (a temperature, an exchange rate), and then you say so.\n2. **A chosen period.** “Up since July”, with a larger fall before it. Show a year at least, or last year next to it.\n3. **Two y axes.** `twinx()` makes any two lines cross where you like. Two charts, one over the other, are more honest.\n4. **A running total.** Its line always goes up, even when the sales are falling apart.\n5. **A month that is not over** at the end of the line, which looks like a fall.\n6. **Shapes with depth.** They hide the length of the bar, and add nothing.\n\n**The question that protects you:** if someone who disagrees with me drew this data, would the reader come to the same result?\n\nMost of these are no lie on purpose, but a default that nobody looked at. The library chooses the limits of a line by itself.'),
      `import matplotlib.pyplot as plt

fig, (left, right) = plt.subplots(1, 2, figsize=(7.5, 2.8))
for ax, low, high, title in ((left, 96, 101, "“Sales doubled!”"), (right, 0, 115, "Sales rose by 2%")):
    bars = ax.bar(["2025", "2026"], [98, 100], color=["#b8c4d0", "#0b63ce"])
    ax.bar_label(bars)
    ax.set_ylim(low, high)
    ax.set_title(title, loc="left")
fig.savefig("lie.png", dpi=110, bbox_inches="tight")
plt.close(fig)

seen_left = (100 - 96) / (98 - 96)
print(f"what the eye sees at the left: {seen_left:.0f} times, and the truth: {100 / 98:.2f} times")`,
      B('`ax.set_ylim(min(values), max(values))` «ليظهر الفرق». أصغر عمود يختفي تماماً، والفرق الصغير يصير جبلاً.', '`ax.set_ylim(min(values), max(values))` “to make the difference show”. The smallest bar disappears, and a small difference becomes a mountain.'), { run: 1 }),
    L(B('ألوان يراها الجميع', 'Colours that everybody can see'),
      B('نحو واحد من كل اثني عشر رجلاً لا يفرق جيداً بين الأحمر والأخضر. والتقرير قد يُطبع بالأبيض والأسود.\n\n- **لون واحد للمهم، ورمادي للبقية.** يعمل لكل الناس، وفي الطباعة، ويقول أين تنظر.\n- **لا تترك المعنى للون وحده.** اكتب الاسم عند الخط، أو أضف علامة أو شكلاً.\n- الأحمر والأخضر معاً: استبدلهما بأزرق وبرتقالي.\n- **لون لكل شيء، وثابت** في كل رسوم التقرير: الرياض زرقاء في الصفحة الأولى والعاشرة.\n- قيم من قليل إلى كثير: لون واحد من فاتح إلى غامق، مثل `cmap="Blues"`. لا `jet` بألوان قوس القزح.\n- تباين كاف: رمادي فاتح على أبيض لا يُقرأ على شاشة في الشمس.\n\n**وضع الألوان والخطوط في مكان واحد** بدل تكرارها في كل دالة:\n\n```\nplt.rcParams.update({"axes.spines.top": False, "axes.spines.right": False,\n                     "axes.titlelocation": "left", "font.size": 10})\n```\n\nسطر واحد في أول البرنامج، فتتشابه كل الرسوم.\n\nوفي الصفحة أو الرسالة اكتب النتيجة أيضاً في **`alt`** الصورة، لمن يستعمل قارئ شاشة، ولمن يحجب بريده الصور.',
        'About one man in twelve cannot tell red from green well. And a report may be printed in black and white.\n\n- **One colour for what matters, and grey for the rest.** It works for all people and in print, and says where to look.\n- **Do not leave the meaning to colour alone.** Write the name at the line, or add a mark or a shape.\n- Red and green together: use blue and orange in their place.\n- **A colour for each thing, and always the same** in all charts of the report: Riyadh is blue on page one and on page ten.\n- Values from few to many: one colour from light to dark, like `cmap="Blues"`. Do not use `jet`, with the colours of the rainbow.\n- Enough contrast: light grey on white cannot be read on a screen in the sun.\n\n**Put the colours and fonts in one place**, and do not repeat them in each function:\n\n```\nplt.rcParams.update({"axes.spines.top": False, "axes.spines.right": False,\n                     "axes.titlelocation": "left", "font.size": 10})\n```\n\nOne line at the start of the program, and all charts look alike.\n\nOn a page or in an email, write the finding in the **`alt`** of the picture too, for those who use a screen reader, and for those whose mail hides pictures.'),
      YEAR + `
plt.rcParams.update({"axes.spines.top": False, "axes.spines.right": False, "axes.titlelocation": "left"})

fig, ax = plt.subplots(figsize=(7, 3))
main = "Riyadh"
for city in sorted(df.columns, key=lambda name: name == main):      # the important one is drawn last, on top
    colour, width = ("#0b63ce", 2.5) if city == main else ("#9aa5b1", 1.5)
    ax.plot(df.index, df[city], color=colour, linewidth=width)
    ax.annotate(city, (df.index[-1], df[city].iloc[-1]), xytext=(6, -3), textcoords="offset points", color=colour)
ax.set_ylim(0)
ax.set_ylabel("Thousand SAR")
ax.set_title("Riyadh leads in every month")
fig.savefig("focus.png", dpi=110, bbox_inches="tight")
plt.close(fig)
print("true?", bool((df["Riyadh"] > df[["Jeddah", "Abha"]].max(axis=1)).all()))      # check the title too`,
      B('سبعة ألوان لسبعة منتجات، ومفتاح في الزاوية. القارئ ينتقل بينهما سبع مرات ثم يستسلم.', 'Seven colours for seven products, with a key in the corner. The reader goes back and forth seven times, and then gives up.'), { run: 1 }),
    L(B('عدة رسوم في صورة', 'Several charts in one picture'),
      B('```\nfig, axes = plt.subplots(2, 2, figsize=(10, 6), layout="constrained")\n```\n\n- `axes` شبكة: `axes[0, 1]` الصف الأول والعمود الثاني. و`axes.flat` للمرور عليها كلها. ومع صف واحد `axes[0]` فقط، ومع رسم واحد بلا أقواس.\n- **`layout="constrained"`** ترتب المسافات، فلا يركب عنوان على أرقام.\n- `fig.suptitle("...")` عنوان اللوحة كلها.\n- رسم أعرض من غيره: `fig.subplot_mosaic("AA;BC")`، حرف لكل مكان.\n\n**ورسم صغير لكل فئة** (small multiples) من أقوى ما تتعلمه: بدلاً من عشرة خطوط متشابكة، عشرة رسوم صغيرة بالمحور نفسه. والسر في **`sharey=True`**: بدونها لكل رسم مقياسه، فتبدو أبها مثل الرياض.\n\nواللوحة للتقرير أربعة رسوم على الأكثر، كل منها يجيب عن سؤال. وما زاد صفحة ثانية.\n\nوإن بقيت خانة فارغة في الشبكة فأخفها: `ax.set_visible(False)`.',
        '```\nfig, axes = plt.subplots(2, 2, figsize=(10, 6), layout="constrained")\n```\n\n- `axes` is a grid: `axes[0, 1]` is the first row and the second column. `axes.flat` goes over all of them. With one row it is only `axes[0]`, and with one chart there are no brackets.\n- **`layout="constrained"`** puts the spaces in order, so no title sits on top of the numbers.\n- `fig.suptitle("...")` is the title of the whole figure.\n- One chart that is wider than the others: `fig.subplot_mosaic("AA;BC")`, with a letter for each place.\n\n**A small chart for each group** (small multiples) is one of the strongest things to learn: in place of ten lines on top of each other, ten small charts with the same axis. The secret is **`sharey=True`**: without it each chart has its own scale, and Abha looks like Riyadh.\n\nA figure for a report has four charts at most, and each answers a question. More than that is a second page.\n\nIf a place in the grid stays empty, hide it: `ax.set_visible(False)`.'),
      YEAR + `
fig, axes = plt.subplots(1, 3, figsize=(9, 2.6), sharey=True, layout="constrained")
for ax, city in zip(axes, df.columns):
    ax.fill_between(df.index, df[city], color="#0b63ce", alpha=0.25)
    ax.plot(df.index, df[city], color="#0b63ce")
    ax.set_title(f"{city}: {df[city].sum():.0f}", loc="left")
    ax.set_xticks([df.index[0], df.index[6]], ["Jan", "Jul"])
axes[0].set_ylabel("Thousand SAR")
fig.suptitle("Sales of 2026 by city, with one scale")
fig.savefig("small.png", dpi=110)

fig2, place = plt.subplot_mosaic("AA;BC", figsize=(8, 4.5), layout="constrained")
df.sum(axis=1).plot(ax=place["A"], title="All cities, by month", ylim=(0, 20))
df.sum().plot.bar(ax=place["B"], title="By city", rot=0)
df.sum(axis=1).groupby(df.index.quarter).sum().plot.bar(ax=place["C"], title="By quarter", rot=0)
fig2.savefig("board.png", dpi=110)
plt.close("all")
print(type(axes).__name__, axes.shape, list(place))`,
      B('رسوم صغيرة بلا `sharey`. المدينة التي تبيع القليل يملأ خطها الرسم، فيظن القارئ أنها مثل الكبيرة.', 'Small charts without `sharey`. The line of the city that sells little fills its chart, and the reader thinks that it is like the large one.'), { run: 1 }),
    L(B('الرسم داخل التقرير', 'The chart inside the report'),
      B('**في صفحة HTML ملف واحد:** احفظ الصورة في الذاكرة، وحوّلها إلى base64، وضعها في `src`:\n\n```\nbox = io.BytesIO()\nfig.savefig(box, format="png")\nsrc = "data:image/png;base64," + base64.b64encode(box.getvalue()).decode()\n```\n\nملف واحد يُرسل بلا صور بجانبه. و`SVG` في الصفحات تبقى واضحة عند أي تكبير.\n\n**في رسالة بريد هذا لا يعمل:** Gmail وOutlook يحذفان صور `data:`. الصحيح **`cid`**: ترفق الصورة باسم، وتشير إليها `<img src="cid:sales">`. وهي في المثال، بـ `add_related` من مكتبة `email` التي استعملتها في الأسبوع الثاني عشر.\n\n**في Excel** خياران:\n\n- صورة: `sheet.add_image(Image("chart.png"), "E2")`. ثابتة.\n- **رسم Excel حقيقي** بـ `openpyxl.chart`: يتغير حين تتغير الأرقام، ويستطيع القارئ تعديله. وهو الأفضل لمن سيعمل على الملف.\n\n**في Word**: `document.add_picture("chart.png", width=Inches(6))`. **وفي PDF** عن طريق HTML كما في الأسبوع الرابع عشر.\n\nوفي كل مكان: النتيجة جملة فوق الرسم، والأرقام في جدول صغير تحته. من لا يرى الصورة لا يفوته شيء.',
        '**In an HTML page that is one file:** save the picture in memory, turn it into base64, and put it into the `src`:\n\n```\nbox = io.BytesIO()\nfig.savefig(box, format="png")\nsrc = "data:image/png;base64," + base64.b64encode(box.getvalue()).decode()\n```\n\nOne file to send, with no pictures next to it. On pages an `SVG` stays sharp at any size.\n\n**In an email this does not work:** Gmail and Outlook remove `data:` pictures. The right way is **`cid`**: you attach the picture under a name, and point to it with `<img src="cid:sales">`. It is in the example, with `add_related` of the `email` library that you used in week 12.\n\n**In Excel** there are two ways:\n\n- A picture: `sheet.add_image(Image("chart.png"), "E2")`. It never changes.\n- **A real Excel chart** with `openpyxl.chart`: it changes when the numbers change, and the reader can edit it. It is better for those who will work on the file.\n\n**In Word**: `document.add_picture("chart.png", width=Inches(6))`. **In a PDF** by way of HTML, as in week 14.\n\nEverywhere: the finding is a sentence above the chart, and the numbers are in a small table below it. Those who do not see the picture miss nothing.'),
      `import base64, io
from email.message import EmailMessage
import matplotlib.pyplot as plt

def picture(kind="png"):
    fig, ax = plt.subplots(figsize=(5, 2))
    ax.barh(["Abha", "Jeddah", "Riyadh"], [15, 54, 74], color="#0b63ce")
    box = io.BytesIO()
    fig.savefig(box, format=kind, dpi=110, bbox_inches="tight")
    plt.close(fig)
    return box.getvalue()

png, finding = picture(), "Riyadh sold the most: 74 thousand SAR."
page = f'<h2>{finding}</h2><img alt="{finding}" src="data:image/png;base64,{base64.b64encode(png).decode()}">'
print("page:", len(page) // 1000, "KB in one file; the svg:", len(picture("svg")) // 1000, "KB")

mail = EmailMessage()
mail["Subject"] = "Sales of December"
mail.set_content(finding)                                                 # for those who read plain text
mail.add_alternative(f'<h2>{finding}</h2><img src="cid:sales" alt="{finding}">', subtype="html")
mail.get_payload()[1].add_related(png, "image", "png", cid="<sales>")     # inside the html part
for part in mail.walk():
    print(" ", part.get_content_type(), part["Content-ID"] or "")
open("mail.eml", "wb").write(bytes(mail))                                  # open it to see it before you send`,
      B('رسالة فيها `data:image/png;base64`. تراها جيدة في ملفك، وتصل إلى المدير بمربع فارغ. جرّب بالإرسال إلى نفسك أولاً.', 'An email with a `data:image/png;base64`. It looks fine in your file, and reaches the manager with an empty box. Send it to yourself first.'), { run: 1 })
  ],
  practice: [
    P('ارسم مبيعات مشروع الأسبوع الماضي لكل مدينة بـ `df.plot()`، بعد `pivot_table` بالشهر.', 'Draw the sales of last week’s project by city with `df.plot()`, after a `pivot_table` by month.', 'الأشهر في الفهرس والمدن في الأعمدة، فتحصل على أربعة خطوط.', 'The months are in the index and the cities in the columns, so you get four lines.'),
    P('ارسم 98 و100 أعمدةً مرتين: من الصفر، ومن 96. أرِ الاثنين لشخص واسأله عن الفرق.', 'Draw 98 and 100 as bars twice: from zero, and from 96. Show both to somebody, and ask about the difference.', 'اسأل قبل أن تشرح.', 'Ask before you explain.'),
    P('حوّل رسماً ملوناً إلى رمادي: `Image.open("chart.png").convert("L")`.', 'Turn a colour chart into grey: `Image.open("chart.png").convert("L")`.', 'هل ما زلت تفرق بين الخطوط؟ هكذا يخرج من طابعة المكتب.', 'Can you still tell the lines apart? This is how it comes out of the office printer.'),
    P('ارسم الرسوم الصغيرة بـ `sharey=True` ثم بدونها.', 'Draw the small charts with `sharey=True`, and then without it.', 'أبها تصير بحجم الرياض. الأرقام على المحور وحدها تفضحها.', 'Abha becomes as large as Riyadh. Only the numbers on the axis give it away.'),
    P('افتح `mail.eml` من المثال الأخير في برنامج بريدك.', 'Open the `mail.eml` of the last example in your mail program.', 'الصورة داخل الرسالة، لا مرفق تحتها.', 'The picture is inside the message, and not an attachment below it.'),
    P('أنشئ رسم Excel حقيقياً من القالب الأول، وافتحه وغيّر رقماً في الجدول.', 'Make a real Excel chart from the first template, open it, and change a number in the table.', 'الرسم يتغير معه.', 'The chart changes with it.')
  ],
  drills: [
    D(B('اكتب `by_month(df)` تأخذ طلبات فيها `day` و`city` و`total`، وتعيد `fig` فيها خط لكل مدينة، والمحور أشهر. القيمة مجموع الشهر، والشهر بلا مبيعات **صفر**. والمحور الرأسي من الصفر، والمفتاح فيه أسماء المدن.', 'Write `by_month(df)` that takes orders with `day`, `city` and `total`, and returns a `fig` with a line for each city over the months. The value is the sum of the month, and a month with no sales is a **zero**. The y axis starts from zero, and the legend has the names of the cities.'),
      'import matplotlib.pyplot as plt\nimport pandas as pd\n\n\ndef by_month(df):\n    ax = df.plot()\n    return ax.figure\n',
      { test: 'df = pd.DataFrame({"day": pd.to_datetime(["2026-01-05", "2026-03-09", "2026-01-20", "2026-02-02"]), "city": ["Abha", "Abha", "Abha", "Taif"], "total": [10, 40, 5, 7]})\nax = by_month(df).axes[0]\nlines = {line.get_label(): [float(v) for v in line.get_ydata()] for line in ax.lines}\nassert lines == {"Abha": [15, 0, 40], "Taif": [0, 7, 0]}, lines\nassert ax.get_ylim()[0] == 0\nassert {t.get_text() for t in ax.get_legend().get_texts()} == {"Abha", "Taif"}\nplt.close("all")' },
      [B('`df.pivot_table(index="day", columns="city", values="total", aggfunc="sum").resample("ME").sum()`', '`df.pivot_table(index="day", columns="city", values="total", aggfunc="sum").resample("ME").sum()`'), B('`ax = table.plot()` ثم `ax.set_ylim(0)` ثم `ax.figure`.', '`ax = table.plot()`, then `ax.set_ylim(0)`, and then `ax.figure`.')],
      'import matplotlib.pyplot as plt\nimport pandas as pd\n\n\ndef by_month(df):\n    table = df.pivot_table(index="day", columns="city", values="total", aggfunc="sum").resample("ME").sum()\n    ax = table.plot()\n    ax.set_ylim(0)\n    return ax.figure\n'),
    D(B('اكتب `honest(ax)` تفحص رسماً وتعيد قائمة مشكلاته، بهذا الترتيب: `"bars do not start at zero"` إن كان فيه أعمدة (`ax.patches`) ومحوره الرأسي لا يبدأ من 0، و`"no title"`، و`"no unit"` إن كان عنوان المحور الرأسي فارغاً، و`"too many lines"` إن زادت الخطوط على أربعة. ورسم سليم: قائمة فارغة.', 'Write `honest(ax)` that checks a chart and returns the list of its problems, in this order: `"bars do not start at zero"` if it has bars (`ax.patches`) and its y axis does not start at 0, `"no title"`, `"no unit"` if the label of the y axis is empty, and `"too many lines"` if there are more than four. A sound chart gives an empty list.'),
      'import matplotlib.pyplot as plt\n\n\ndef honest(ax):\n    return ["no title"]\n',
      { test: 'def chart(kind, title="t", unit="SAR", low=None, lines=1):\n    fig, ax = plt.subplots()\n    if kind == "bar":\n        ax.bar(["a", "b"], [98, 100])\n    else:\n        for i in range(lines):\n            ax.plot([98, 100 + i])\n    ax.set(title=title, ylabel=unit)\n    if low is not None:\n        ax.set_ylim(low)\n    plt.close(fig)\n    return ax\nassert honest(chart("bar")) == [], honest(chart("bar"))\nassert honest(chart("bar", low=96)) == ["bars do not start at zero"]\nassert honest(chart("line")) == [], "a line may start elsewhere"\nassert honest(chart("line", title="", unit="", lines=5)) == ["no title", "no unit", "too many lines"]\nassert honest(chart("line", lines=4)) == []' },
      [B('`ax.patches and ax.get_ylim()[0] != 0`', '`ax.patches and ax.get_ylim()[0] != 0`'), B('`ax.get_title()` و`ax.get_ylabel()` و`len(ax.lines)`', '`ax.get_title()`, `ax.get_ylabel()` and `len(ax.lines)`')],
      'import matplotlib.pyplot as plt\n\n\ndef honest(ax):\n    problems = []\n    if ax.patches and ax.get_ylim()[0] != 0:\n        problems.append("bars do not start at zero")\n    if not ax.get_title():\n        problems.append("no title")\n    if not ax.get_ylabel():\n        problems.append("no unit")\n    if len(ax.lines) > 4:\n        problems.append("too many lines")\n    return problems\n'),
    D(B('اكتب `small_multiples(df)`: رسم صغير لكل عمود، ثلاثة في كل صف على الأكثر، وكلها **بالمقياس الرأسي نفسه**، وعنوان كل رسم اسم العمود. والخانات الفارغة في الشبكة مخفية. وتعيد `fig`. وقد يكون العمود واحداً.', 'Write `small_multiples(df)`: a small chart for each column, at most three in a row, all with **the same y scale**, and the name of the column as the title of each. The empty places of the grid are hidden. It returns the `fig`. There may be only one column.'),
      'import matplotlib.pyplot as plt\nimport pandas as pd\n\n\ndef small_multiples(df):\n    fig, axes = plt.subplots(1, len(df.columns))\n    for ax, name in zip(axes, df.columns):\n        ax.plot(df[name])\n    return fig\n',
      { test: 'df = pd.DataFrame({"a": [1, 2], "b": [10, 90], "c": [5, 5], "d": [0, 3]})\nfig = small_multiples(df)\nshown = [ax for ax in fig.axes if ax.get_visible()]\nassert [ax.get_title() or ax.get_title("left") for ax in shown] == ["a", "b", "c", "d"], "four titles"\nassert len({ax.get_ylim() for ax in shown}) == 1, "one scale for all"\nspots = {(round(ax.get_position().x0, 2), round(ax.get_position().y0, 2)) for ax in shown}\nassert len({y for _, y in spots}) == 2 and len({x for x, _ in spots}) == 3, spots\none = small_multiples(df[["b"]])\nassert len([ax for ax in one.axes if ax.get_visible()]) == 1\nplt.close("all")' },
      [B('`squeeze=False` تجعل `axes` شبكة دائماً، ثم `axes.flat`.', '`squeeze=False` makes `axes` a grid always, and then there is `axes.flat`.'), B('عدد الأعمدة `min(3, n)`، والصفوف `math.ceil(n / 3)`، و`sharey=True`.', 'The columns are `min(3, n)`, the rows `math.ceil(n / 3)`, and `sharey=True`.')],
      'import math\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\n\ndef small_multiples(df):\n    n = len(df.columns)\n    fig, axes = plt.subplots(math.ceil(n / 3), min(3, n), sharey=True, squeeze=False)\n    places = list(axes.flat)\n    for ax, name in zip(places, df.columns):\n        ax.plot(df.index, df[name])\n        ax.set_title(name)\n    for ax in places[n:]:\n        ax.set_visible(False)\n    return fig\n'),
    D(B('اكتب `img_tag(fig, alt)` تعيد وسم `<img>` فيه اللوحة PNG بـ base64 داخل `src`، والنص `alt` مهرباً (قد يكون فيه `"` أو `<`). وتغلق اللوحة. ولا تكتب أي ملف على القرص.', 'Write `img_tag(fig, alt)` that returns an `<img>` tag with the figure as a PNG in base64 in its `src`, and the text `alt` escaped (it may have a `"` or a `<` in it). It closes the figure. It writes no file to the disk.'),
      'import base64, html, io\nimport matplotlib.pyplot as plt\n\n\ndef img_tag(fig, alt):\n    fig.savefig("chart.png")\n    return f\'<img src="chart.png" alt="{alt}">\'\n',
      { test: 'import re, os\nfiles = os.listdir(".")\nfig, ax = plt.subplots()\ntag = img_tag(fig, \'5" < 6"\')\nm = re.fullmatch(r\'<img ([^<>]*)>\', tag)\nassert m, tag[:60]\nassert \'alt="5&quot; &lt; 6&quot;"\' in tag, tag[-60:]\ndata = re.search(r\'src="data:image/png;base64,([A-Za-z0-9+/=]+)"\', tag)\nassert data and base64.b64decode(data.group(1))[:4] == b"\\x89PNG"\nassert plt.get_fignums() == [] and os.listdir(".") == files, "write no file, and close the figure"' },
      [B('`fig.savefig(box, format="png")` حيث `box = io.BytesIO()`.', '`fig.savefig(box, format="png")`, where `box = io.BytesIO()`.'), B('`base64.b64encode(box.getvalue()).decode()` و`html.escape(alt)`.', '`base64.b64encode(box.getvalue()).decode()` and `html.escape(alt)`.')],
      'import base64, html, io\nimport matplotlib.pyplot as plt\n\n\ndef img_tag(fig, alt):\n    box = io.BytesIO()\n    fig.savefig(box, format="png")\n    plt.close(fig)\n    data = base64.b64encode(box.getvalue()).decode()\n    return f\'<img src="data:image/png;base64,{data}" alt="{html.escape(alt)}">\'\n'),
    D(B('اكتب `mail_with_charts(text, charts)`: القاموس من اسم الصورة إلى بايتاتها. تعيد `EmailMessage` فيها النص العادي، ثم صيغة HTML فيها النص (مهرباً) في `<p>` ثم `<img src="cid:الاسم">` لكل صورة، **والصور داخل الرسالة** بـ `Content-ID` يطابق، لا مرفقات عادية.', 'Write `mail_with_charts(text, charts)`: the dictionary goes from the name of a picture to its bytes. It returns an `EmailMessage` with the plain text, and then an HTML form that has the text (escaped) in a `<p>` and an `<img src="cid:name">` for each picture. **The pictures are inside the message** with a `Content-ID` that matches, and are no ordinary attachments.'),
      'import html\nfrom email.message import EmailMessage\n\n\ndef mail_with_charts(text, charts):\n    mail = EmailMessage()\n    mail.set_content(text)\n    for name, data in charts.items():\n        mail.add_attachment(data, maintype="image", subtype="png", filename=name)\n    return mail\n',
      { test: 'mail = mail_with_charts("Sales < plan & up", {"sales": b"PNG1", "cities": b"PNG2"})\nassert mail.get_content_type() == "multipart/alternative", mail.get_content_type()\nplain, rich = mail.get_payload()\nassert plain.get_content().strip() == "Sales < plan & up"\nassert rich.get_content_type() == "multipart/related", rich.get_content_type()\npage, *pictures = rich.get_payload()\nbody = page.get_content()\nassert "<p>Sales &lt; plan &amp; up</p>" in body and body.index("cid:sales") < body.index("cid:cities"), body\nassert [(p["Content-ID"], p.get_content()) for p in pictures] == [("<sales>", b"PNG1"), ("<cities>", b"PNG2")]\nassert list(mail.iter_attachments()) == [] or mail.get_content_type() == "multipart/alternative"' },
      [B('`mail.add_alternative(page, subtype="html")` ثم `rich = mail.get_payload()[1]`.', '`mail.add_alternative(page, subtype="html")`, and then `rich = mail.get_payload()[1]`.'), B('`rich.add_related(data, "image", "png", cid=f"<{name}>")`: بالقوسين في الرأس، وبدونهما في `src`.', '`rich.add_related(data, "image", "png", cid=f"<{name}>")`: with the angle brackets in the header, and without them in the `src`.')],
      'import html\nfrom email.message import EmailMessage\n\n\ndef mail_with_charts(text, charts):\n    mail = EmailMessage()\n    mail.set_content(text)\n    pictures = "".join(f\'<img src="cid:{name}">\' for name in charts)\n    mail.add_alternative(f"<p>{html.escape(text)}</p>{pictures}", subtype="html")\n    rich = mail.get_payload()[1]\n    for name, data in charts.items():\n        rich.add_related(data, "image", "png", cid=f"<{name}>")\n    return mail\n')
  ],
  code: [
    C(B('رسم Excel حقيقي يتغير مع الأرقام', 'A real Excel chart that changes with the numbers'), `from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference

rows = [("City", "Sales"), ("Riyadh", 73825), ("Jeddah", 53700), ("Al Khobar", 26047), ("Abha", 15396)]
book = Workbook()
sheet = book.active
for row in rows:
    sheet.append(row)

chart = BarChart()
chart.type = "bar"                                   # bars that lie down
chart.title = "Riyadh sold the most"
chart.legend = None
chart.y_axis.numFmt = "#,##0"
chart.y_axis.scaling.min = 0
chart.x_axis.scaling.orientation = "maxMin"          # the first row at the top
chart.x_axis.delete = chart.y_axis.delete = False    # without this line some versions of Excel hide the axes
chart.add_data(Reference(sheet, min_col=2, min_row=1, max_row=len(rows)), titles_from_data=True)
chart.set_categories(Reference(sheet, min_col=1, min_row=2, max_row=len(rows)))
sheet.add_chart(chart, "D2")
book.save("chart.xlsx")
print("open chart.xlsx and change a number")`, {}),
    C(B('شكل واحد لكل رسوم التقرير', 'One look for all charts of the report'), `import matplotlib.pyplot as plt

LOOK = {"figure.figsize": (6.5, 2.8), "figure.dpi": 110, "savefig.bbox": "tight", "font.size": 10,
        "axes.spines.top": False, "axes.spines.right": False, "axes.titlelocation": "left", "axes.titleweight": "bold",
        "axes.grid": True, "axes.grid.axis": "y", "grid.alpha": 0.25, "axes.axisbelow": True}
MAIN, REST = "#0b63ce", "#b8c4d0"

with plt.rc_context(LOOK):                            # only inside this block; nothing else in the program changes
    fig, ax = plt.subplots()
    quarters, sales = ["Q1", "Q2", "Q3", "Q4"], [32.4, 39.6, 50.7, 46.3]
    ax.bar(quarters, sales, color=[MAIN if value == max(sales) else REST for value in sales])
    ax.set(title="The third quarter was the best", ylabel="Thousand SAR")
    fig.savefig("quarters.png")
    plt.close(fig)
print(plt.rcParams["axes.spines.top"])                # back to the default`)
  ],
  words: [
    W('scatter plot', 'رسم نقاط يظهر علاقة رقمين', 'a chart of points that shows how two numbers go together', 'The scatter plot shows no link between price and sales.'),
    W('stacked bars', 'أعمدة أجزاؤها فوق بعضها', 'bars with their parts on top of each other', 'Stacked bars show the parts of a whole.'),
    W('to exaggerate', 'يبالغ، يجعل الشيء أكبر مما هو', 'to make something look larger than it is', 'A cut axis exaggerates the difference.'),
    W('small multiples', 'رسوم صغيرة متشابهة بمقياس واحد', 'small charts that look alike and share one scale', 'Use small multiples for the ten branches.'),
    W('colour-blind', 'لا يميز بعض الألوان', 'not able to tell some colours apart', 'Choose colours that a colour-blind reader can see.'),
    W('inline image', 'صورة داخل نص الرسالة', 'a picture inside the text of a message', 'The inline image needs a `cid`.')
  ],
  read: [
    R('pandas: chart visualization', 'https://pandas.pydata.org/docs/user_guide/visualization.html', 'اقرأ Basic plotting وOther plots.', 'Read Basic plotting and Other plots.'),
    R('From Data to Viz: caveats', 'https://www.data-to-viz.com/caveats.html', 'الأخطاء الشائعة في الرسوم، كل منها بمثال وإصلاحه.', 'The common mistakes in charts, each with an example and its repair.')
  ],
  challenge: B('ابحث عن رسم مضلل في خبر أو إعلان. اكتب الحيلة التي فيه، ثم أعد رسم الأرقام نفسها بصدق. هل ما زال الخبر يستحق عنوانه؟',
    'Find a chart that misleads, in the news or in an advert. Write down its trick, and then draw the same numbers honestly. Does the news still deserve its headline?'),
  quiz: [
    Q(B('أعمدة قيمها 98 و100، والمحور يبدأ من 96. ماذا يرى القارئ؟', 'The bars are 98 and 100, and the axis starts from 96. What does the reader see?'), [B('الثاني ضعف الأول', 'The second is twice the first'), B('الاثنان متساويان تقريباً', 'The two are nearly the same'), B('الثاني أكبر بـ 2% فقط', 'The second is only 2% larger'), B('الأول أطول من الثاني', 'The first is longer than the second')], B('طول الأول 2 وطول الثاني 4. والعين تقارن الطول، لا الأرقام المكتوبة.', 'The first is 2 long, and the second 4. The eye compares the length, and not the numbers.')),
    Q(B('أي رسم يصعد دائماً ولو هبطت المبيعات؟', 'Which chart always goes up, even if the sales fall?'), [B('المجموع المتراكم', 'A running total'), B('مبيعات كل شهر', 'The sales of each month'), B('متوسط ثلاثة أشهر', 'The mean of three months'), B('نسبة التغير', 'The change in percent')], B('كل شهر يضيف إليه، ولو أضاف القليل. فاعرض مبيعات كل شهر معه.', 'Each month adds to it, even if it adds little. So show the sales of each month with it.')),
    Q(B('عشرة فروع عبر سنة. ما الأوضح؟', 'You have ten branches over a year. What is clearest?'), [B('عشرة رسوم صغيرة بمقياس واحد', 'Ten small charts with one scale'), B('عشرة خطوط ملونة في رسم واحد', 'Ten coloured lines in one chart'), B('عشر دوائر، واحدة لكل فرع', 'Ten pies, with one for each branch'), B('أعمدة مجسمة بعشرة ألوان', 'Bars with depth, in ten colours')], B('ومعها `sharey=True`، وإلا بدت الفروع كلها بحجم واحد.', 'With `sharey=True`, or all of the branches look the same size.')),
    Q(B('أرسلت رسالة فيها `<img src="data:image/png;base64,...">`. ماذا يحدث في Gmail؟', 'You sent an email with an `<img src="data:image/png;base64,...">`. What happens in Gmail?'), [B('لا تظهر الصورة', 'The picture does not show'), B('تظهر مرفقاً تحت الرسالة', 'It shows as an attachment'), B('تظهر كما في المتصفح', 'It shows as in a browser'), B('ترفض الرسالة كلها', 'The whole message is refused')], B('برامج البريد تحذف صور `data:`. أرفق الصورة وأشر إليها بـ `cid:`.', 'Mail programs remove `data:` pictures. Attach the picture, and point to it with `cid:`.')),
    Q(B('كيف تجعل القارئ ينظر إلى الرياض أولاً بين ستة خطوط؟', 'How do you make the reader look at Riyadh first among six lines?'), [B('لون لها، ورمادي للبقية', 'A colour for it, and grey for the rest'), B('ستة ألوان قوية مختلفة', 'Six strong colours that differ'), B('مفتاح كبير في الزاوية', 'A large key in the corner'), B('محور رأسي خاص بها', 'A y axis of its own')], B('ويعمل ذلك في الطباعة ولمن لا يميز الألوان أيضاً.', 'It also works in print, and for those who cannot tell colours apart.')),
    Q(B('المدير سيغير أرقاماً في ملف Excel ويريد الرسم أن يتبعها. ماذا تضع؟', 'The manager will change numbers in the Excel file, and wants the chart to follow. What do you put in?'), [B('رسماً من `openpyxl.chart`', 'A chart from `openpyxl.chart`'), B('صورة PNG بدقة 300', 'A PNG picture at 300 dpi'), B('صورة SVG بدلاً من PNG', 'An SVG picture, not a PNG'), B('رابطاً إلى صفحة الرسم', 'A link to the page of the chart')], B('هو رسم Excel نفسه، مربوط بالخلايا. والصورة لا تعرف الأرقام.', 'It is a chart of Excel itself, tied to the cells. A picture does not know the numbers.')),
    T(B('أي معامل في `plt.subplots` يجعل المقياس الرأسي واحداً لكل الرسوم؟ اكتبه مع قيمته.', 'Which parameter of `plt.subplots` gives all charts one y scale? Write it with its value.'), ['sharey=True', 'sharey = True', 'sharey=true'], B('وبدونه كل رسم يختار مقياسه، فتضيع المقارنة.', 'Without it each chart chooses its own scale, and the comparing is lost.')),
    T(B('الصورة في الرسالة لها `Content-ID` هو `<sales>`. ماذا تكتب في `src`؟', 'The picture in the email has the `Content-ID` `<sales>`. What do you write in the `src`?'), ['cid:sales', '"cid:sales"', 'src="cid:sales"'], B('بلا القوسين `<` و`>`. القوسان في رأس الجزء فقط.', 'Without the `<` and the `>`. The angle brackets are only in the header of the part.')),
    O(B('رتّب خطوات وضع رسم في صفحة من ملف واحد.', 'Put in order the steps of putting a chart into a page that is one file.'), [B('ارسم على `ax`', 'Draw on the `ax`'), B('احفظ في `io.BytesIO`', 'Save into an `io.BytesIO`'), B('أغلق اللوحة', 'Close the figure'), B('حوّل البايتات إلى base64', 'Turn the bytes into base64'), B('اكتب `<img>` فيها `data:` و`alt`', 'Write an `<img>` with the `data:` and an `alt`')], B('والحفظ قبل الإغلاق، فاللوحة المغلقة لا تعود إليها.', 'You save before you close, as you do not go back to a closed figure.'))
  ]
};
