// Python week 7, day 6 — review, project (a package of tools with a command line, settings and tests), test bank. Checked 2026-12-29 on
// Python 3.14; the project files were written to a folder and every command in the data was run.
const { B, Q, T, O } = require('../lib');
module.exports = {
  title: B('المشروع واختبار الأسبوع', 'Project and weekly test'),
  goal: B('تجمع أدواتك في حزمة مرتبة لها أوامر وإعدادات واختبارات، يستطيع غيرك تشغيلها، ثم تختبر نفسك.', 'Gather your tools into a tidy package with commands, settings and tests that someone else can run, then test yourself.'),
  review: [
    B('`import math` هو الأصل، و`from math import ceil` لاسم يتكرر. وتجنب النجمة. ولا تسمّ ملفك باسم وحدة موجودة.', '`import math` is the usual form, and `from math import ceil` is for a name you repeat. Avoid the star, and never name your file like an existing module.'),
    B('ابحث في المكتبة القياسية أولاً: `batched` و`lru_cache` و`secrets` و`hashlib`.', 'Look in the standard library first: `batched`, `lru_cache`, `secrets` and `hashlib`.'),
    B('ثبّت بـ `python -m pip install` بعد فحص اسم الحزمة وصفحتها، واكتب الإصدار بـ `==`.', 'Install with `python -m pip install` after checking the name and the page of the package, and write the version with `==`.'),
    B('بيئة لكل مشروع: `python -m venv .venv` ثم التفعيل. أو `uv add` و`uv run`.', 'One environment per project: `python -m venv .venv`, then activate. Or `uv add` and `uv run`.'),
    B('الإعدادات من `os.environ`، وكلها نصوص. والأسرار في `.env`، و`.env` في `.gitignore`.', 'Settings come from `os.environ`, and all are texts. Secrets go in `.env`, and `.env` goes in `.gitignore`.'),
    B('المجلد الذي فيه `__init__.py` حزمة، وتشغّل وحدة منها بـ `python -m package.module`.', 'A folder with an `__init__.py` is a package, and you run one of its modules with `python -m package.module`.')
  ],
  project: B('**المشروع: حزمة أدواتك** (`shoptools`). مجلد مرتب فيه حزمة تعمل من الطرفية بالشكل `python -m shoptools <command>`.\n\n| الأمر | الناتج |\n|---|---|\n| `phone "050 123 4567"` | الرقم السعودي بالشكل الدولي، أو رسالة وخروج بالرقم 1 |\n| `vat 100` | السعر والضريبة والمجموع، بحساب `Decimal` |\n| `slug "Office Chair (Black)"` | نص صالح لرابط |\n| `groups 2 Sara Omar Huda` | أسماء في مجموعات |\n\nالمطلوب:\n\n1. الحزمة: `text.py` و`money.py` و`settings.py` و`__main__.py`. الملف الأخير يعمل حين تكتب `python -m shoptools`.\n2. نسبة الضريبة من المتغير `SHOP_VAT`، وقيمتها المبدئية `0.15`، وقيمة خاطئة توقف البرنامج برسالة.\n3. الأمر الخاطئ يعرض طريقة الاستعمال ويخرج بالرقم 1.\n4. `tests.py` بجانب الحزمة، فيه 12 حالة على الأقل.\n5. `README.md` و`.gitignore` و`.env.example` و`requirements.txt` (هنا فارغ: لا تحتاج إلى حزم).\n6. بيئة `.venv` للمشروع.',
    '**Project: a package of your tools** (`shoptools`). A tidy folder with a package that runs from the terminal as `python -m shoptools <command>`.\n\n| Command | Output |\n|---|---|\n| `phone "050 123 4567"` | the Saudi number in international form, or a message and exit 1 |\n| `vat 100` | the price, the VAT and the total, worked out with `Decimal` |\n| `slug "Office Chair (Black)"` | a text that fits in a link |\n| `groups 2 Sara Omar Huda` | the names in groups |\n\nWhat is needed:\n\n1. The package: `text.py`, `money.py`, `settings.py` and `__main__.py`. The last one runs when you type `python -m shoptools`.\n2. The VAT rate comes from the variable `SHOP_VAT`, with `0.15` as the default; a wrong value stops the program with a message.\n3. A wrong command shows the usage and exits with 1.\n4. A `tests.py` next to the package, with at least 12 cases.\n5. `README.md`, `.gitignore`, `.env.example` and `requirements.txt` (empty here: it needs no packages).\n6. A `.venv` for the project.'),
  data: `# run these from the folder that holds shoptools/
python -m shoptools phone "050 123 4567"
python -m shoptools phone 00966501234567
python -m shoptools phone 12345
python -m shoptools vat 99.99
python -m shoptools vat ten
python -m shoptools slug "  Office Chair (Black)  "
python -m shoptools groups 2 Sara Omar Huda
python -m shoptools fly
python tests.py

# expected answers
+966501234567
+966501234567
Not a Saudi mobile number: 12345
99.99 + 15.00 = 114.99
Not a number: ten
office-chair-black
1: Sara, Omar
2: Huda
Usage: python -m shoptools phone|vat|slug|groups ...
14 tests passed`,
  doneIf: [
    B('كل أمر في البيانات يعطي الجواب المتوقع.', 'Every command in the data gives the expected answer.'),
    B('بعد `phone 12345` يكون رقم الخروج 1، وبعد `vat 99.99` يكون 0.', 'After `phone 12345` the exit code is 1, and after `vat 99.99` it is 0.'),
    B('بعد `$env:SHOP_VAT = "0.05"` يحسب `vat 100` ضريبة 5.00.', 'After `$env:SHOP_VAT = "0.05"`, `vat 100` works out a VAT of 5.00.'),
    B('حذفت `.venv` وأعدت بناءها من `README.md` وحده.', 'You deleted `.venv` and rebuilt it from `README.md` alone.'),
    B('`from shoptools.text import slug` يعمل من برنامج آخر في المجلد نفسه ولا يطبع شيئاً.', '`from shoptools.text import slug` works from another program in the same folder and prints nothing.'),
    B('لا يوجد في الكود مسار ولا نسبة ولا مفتاح يخص جهازك وحده.', 'The code holds no path, rate or key that belongs only to your machine.')
  ],
  solution: B('1. `__main__.py` قصير: يقرأ `sys.argv` ويختار الدالة ويطبع. والحساب كله في `text.py` و`money.py`، لذلك تختبره دون طرفية.\n2. `clean_phone` تأخذ الأرقام فقط، ثم تزيل البادئة `00966` أو `966` أو `0`. ما يبقى يجب أن يكون 9 أرقام أولها 5. وغير ذلك `None`.\n3. نحسب الضريبة أولاً ونقرّبها إلى هللتين، ثم نجمع. هكذا يطابق المجموع الأرقام الظاهرة دائماً. و`ROUND_HALF_UP` هو التقريب المعتاد في الفواتير.\n4. `settings.vat_rate()` دالة وليست ثابتاً، فتقرأ البيئة عند الاستعمال، ويستطيع الاختبار تغييرها.\n5. `main` تعيد رقم الخروج، و`sys.exit(main(sys.argv[1:]))` في آخر سطر فقط.\n6. `tests.py` جدول من (الناتج، المتوقع). إضافة حالة تعني سطراً واحداً.\n\nو`python-dotenv` غير مستعملة هنا لأن للمشروع إعداداً واحداً له قيمة مبدئية. إذا أضفت مفتاحاً سرياً فأضفها.',
    '1. `__main__.py` is short: it reads `sys.argv`, picks the function and prints. All the work is in `text.py` and `money.py`, so you test it without a terminal.\n2. `clean_phone` takes the digits only, then drops the prefix `00966`, `966` or `0`. What is left must be 9 digits starting with 5. Anything else is `None`.\n3. We work out the VAT first and round it to two places, then add. This way the total always matches the numbers shown. `ROUND_HALF_UP` is the usual rounding on invoices.\n4. `settings.vat_rate()` is a function and not a fixed value, so it reads the environment when used, and a test can change it.\n5. `main` returns the exit code, and `sys.exit(main(sys.argv[1:]))` is only on the last line.\n6. `tests.py` is a table of (result, expected). Adding a case means adding one line.\n\n`python-dotenv` is not used here, because the project has a single setting with a default. If you add a secret key, add it.'),
  solutionCode: `# ----- shoptools/__init__.py -----
"""Small tools for a shop."""

# ----- shoptools/text.py -----
def clean_phone(text: str) -> str | None:
    """Return a Saudi mobile number as +9665XXXXXXXX, or None."""
    digits = "".join(ch for ch in text if ch in "0123456789")
    for prefix in ("00966", "966", "0"):
        if digits.startswith(prefix):
            digits = digits.removeprefix(prefix)
            break
    return "+966" + digits if len(digits) == 9 and digits[0] == "5" else None


def slug(text: str) -> str:
    """'Office Chair (Black)' -> 'office-chair-black'"""
    clean = "".join(ch if ch.isalnum() else " " for ch in text.lower())
    return "-".join(clean.split())

# ----- shoptools/money.py -----
from decimal import ROUND_HALF_UP, Decimal

CENT = Decimal("0.01")


def parse_amount(text: str) -> Decimal | None:
    """Return a Decimal for a text such as 99.99, else None."""
    return Decimal(text) if text.replace(".", "", 1).isdecimal() else None


def vat_of(amount: Decimal, rate: Decimal) -> Decimal:
    """Return the VAT, rounded to two places."""
    return (amount * rate).quantize(CENT, rounding=ROUND_HALF_UP)


def vat_line(amount: Decimal, rate: Decimal) -> str:
    vat = vat_of(amount, rate)
    return f"{amount:,.2f} + {vat:,.2f} = {amount + vat:,.2f}"

# ----- shoptools/settings.py -----
import os
from decimal import Decimal

from .money import parse_amount


def vat_rate() -> Decimal:
    """Read SHOP_VAT, 0.15 when it is not set."""
    text = os.environ.get("SHOP_VAT", "").strip() or "0.15"
    rate = parse_amount(text)
    if rate is None or rate >= 1:
        raise SystemExit("SHOP_VAT must be a number below 1, such as 0.15")
    return rate

# ----- shoptools/__main__.py -----
import sys
from itertools import batched

from .money import parse_amount, vat_line
from .settings import vat_rate
from .text import clean_phone, slug

USAGE = "Usage: python -m shoptools phone|vat|slug|groups ..."


def main(args: list[str]) -> int:
    match args:
        case ["phone", text]:
            phone = clean_phone(text)
            print(phone or f"Not a Saudi mobile number: {text}")
            return 0 if phone else 1
        case ["vat", text]:
            amount = parse_amount(text)
            if amount is None:
                print(f"Not a number: {text}")
                return 1
            print(vat_line(amount, vat_rate()))
        case ["slug", text]:
            print(slug(text))
        case ["groups", size, *names] if names and size.isdecimal() and int(size) > 0:
            for number, group in enumerate(batched(names, int(size)), 1):
                print(f"{number}: {', '.join(group)}")
        case _:
            print(USAGE)
            return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

# ----- tests.py -----
from decimal import Decimal

from shoptools.money import parse_amount, vat_line, vat_of
from shoptools.text import clean_phone, slug

RATE = Decimal("0.15")
CASES = [
    (clean_phone("050 123 4567"), "+966501234567"),
    (clean_phone("+966 50-123-4567"), "+966501234567"),
    (clean_phone("00966501234567"), "+966501234567"),
    (clean_phone("501234567"), "+966501234567"),
    (clean_phone("0112345678"), None),
    (clean_phone("05012345678"), None),
    (clean_phone(""), None),
    (slug("Office Chair (Black)"), "office-chair-black"),
    (slug("  A4 -- paper "), "a4-paper"),
    (slug("!!!"), ""),
    (parse_amount("-5"), None),
    (parse_amount("12.5"), Decimal("12.5")),
    (vat_of(Decimal("0.10"), RATE), Decimal("0.02")),
    (vat_line(Decimal("1000"), RATE), "1,000.00 + 150.00 = 1,150.00"),
]

for number, (got, want) in enumerate(CASES, 1):
    assert got == want, f"case {number}: got {got!r}, expected {want!r}"
print(f"{len(CASES)} tests passed")

# ----- .env.example -----
SHOP_VAT=0.15

# ----- .gitignore -----
.env
.venv/
__pycache__/`,
  pitfalls: [
    B('تشغيل `python shoptools/__main__.py`: يفشل الاستيراد النسبي. استعمل `python -m shoptools` من المجلد الذي فوقه.', 'Running `python shoptools/__main__.py`: the relative imports fail. Use `python -m shoptools` from the folder above it.'),
    B('قراءة `SHOP_VAT` بـ `float`: تظهر فروق صغيرة في الهللات. اقرأها `Decimal` من النص مباشرة.', 'Reading `SHOP_VAT` with `float`: small differences show in the last digits. Read it as a `Decimal` straight from the text.'),
    B('كتابة `print` داخل `text.py`: يظهر الناتج في كل برنامج يستورده، ولا تستطيع اختباره.', 'Putting `print` inside `text.py`: the output shows in every program that imports it, and you cannot test it.'),
    B('تسمية ملف `string.py` أو `test.py` داخل المشروع: قد يغطي على وحدة موجودة في بايثون.', 'Naming a project file `string.py` or `test.py`: it may cover a module that exists in Python.')
  ],
  test: [
    Q(B('أي سطر يجعل `ceil(4.2)` تعمل دون كتابة `math.` قبلها؟', 'Which line makes `ceil(4.2)` work without `math.` before it?'), ['from math import ceil', 'import math.ceil', 'import ceil from math', 'import math as ceil'], B('الشكل `from ... import ...` يأتي بالاسم نفسه إلى ملفك.', 'The form `from ... import ...` brings the name itself into your file.')),
    T(B('`import math as m`. كيف تكتب الجذر التربيعي لـ 16؟', '`import math as m`. How do you write the square root of 16?'), 'm.sqrt(16)', B('بعد `as m` لا يعرف ملفك الاسم الأصلي `math`.', 'After `as m`, your file does not know the name `math`.')),
    Q(B('لماذا يُفضَّل `import math` على `from math import *`؟', 'Why is `import math` better than `from math import *`?'), [B('مصدر كل اسم ظاهر في مكانه', 'The source of each name is visible'), B('يستعمل ذاكرة أقل بكثير', 'It uses far less of the computer memory'), B('يعمل في كل إصدارات بايثون', 'It works in all Python versions'), B('يسمح بتغيير قيم الوحدة', 'It lets you change the module')], B('ولا يغطي اسم من الوحدة على اسم من عندك دون أن تعرف.', 'And no name from the module covers one of yours without you knowing.')),
    Q(B('اسم ملفك `price-list.py`. كيف تستورده؟', 'Your file is called `price-list.py`. How do you import it?'), [B('أغيّر الاسم إلى `price_list.py`', 'Rename it to `price_list.py`'), 'from price-list.py import everything', 'import "price-list"', 'import price.list'], B('الشرطة العادية علامة طرح في بايثون، فلا تصلح في اسم وحدة.', 'A dash is a minus sign in Python, so it cannot be in a module name.')),
    Q(B('كم مرة يعمل كود الوحدة إذا استوردتها ثلاثة ملفات في برنامج واحد؟', 'How many times does the code of a module run if three files of one program import it?'), [B('مرة واحدة', 'Once'), B('ثلاث مرات', 'Three times'), B('ولا مرة', 'Never'), B('مرة لكل دالة', 'Once per function')], B('الأول يشغّلها، والباقي يأخذ النسخة من `sys.modules`.', 'The first runs it, and the others take the copy from `sys.modules`.')),
    T(B('`total = 5` ثم `from shop import total`، وفي `shop.py` السطر `total = 9`. ما قيمة `total` الآن؟', '`total = 5`, then `from shop import total`, and `shop.py` has `total = 9`. What is `total` now?'), '9', B('الاستيراد يعطي الاسم قيمة جديدة مثل علامة `=` تماماً.', 'An import gives the name a new value, exactly as `=` does.')),
    Q(B('ملفك `email.py` يستورد `email` فيفشل. ما السبب؟', 'Your file `email.py` imports `email` and fails. Why?'), [B('يستورد نفسه', 'It imports itself'), B('الوحدة غير مثبتة', 'It is not installed'), B('الاسم محجوز', 'The name is reserved'), B('ينقصه `__init__`', 'It lacks `__init__`')], B('مجلدك أول مكان في البحث، فيغطي ملفك على الوحدة الأصلية.', 'Your folder is the first place searched, so your file covers the real module.')),
    Q(B('ما نوع العناصر في `sys.argv`؟', 'What type are the items of `sys.argv`?'), [B('نصوص دائماً', 'Always texts'), B('أعداد إن كُتبت أعداداً', 'Numbers, if typed as numbers'), B('نصوص وأعداد معاً', 'A mix of texts and numbers'), B('قواميس صغيرة', 'Small dictionaries')], B('حوّل ما تحتاج إليه، وافحص الطول قبل القراءة.', 'Convert what you need, and check the length before reading.')),
    T(B('شغّلت `python app.py` دون مدخلات. ما قيمة `len(sys.argv)`؟', 'You ran `python app.py` with no inputs. What is `len(sys.argv)`?'), '1', B('اسم الملف موجود دائماً في المكان 0 من القائمة.', 'The name of the file is always there, at position 0.')),
    Q(B('كيف يخبر برنامجك من شغّله أنه فشل؟', 'How does your program tell whoever ran it that it failed?'), ['sys.exit(1)', 'print("failed")', 'return False', 'sys.exit(0)'], B('رقم الخروج هو ما تقرؤه الأدوات، والصفر وحده يعني النجاح.', 'The exit code is what tools read, and only zero means success.')),
    Q(B('أي سطر يقرأ متغير البيئة `CITY`، وبديله `Riyadh`؟', 'Which line reads the environment variable `CITY`, with `Riyadh` as the replacement?'), ['os.environ.get("CITY", "Riyadh")', 'os.environ["CITY", "Riyadh"]', 'os.get("CITY") or os("Riyadh")', 'sys.environ("CITY", default="Riyadh")'], B('`os.environ` يعمل مثل القاموس، و`get` لها قيمة بديلة.', '`os.environ` works like a dictionary, and `get` takes a replacement.')),
    Q(B('رمز لإعادة تعيين كلمة المرور يُرسل بالبريد. كيف تصنعه؟', 'A password reset code goes out by email. How do you make it?'), ['secrets.token_urlsafe(32)', 'random.randint(1, 999999)', 'hashlib.md5(name).hexdigest()', 'str(time.time())'], B('يجب ألا يستطيع أحد توقعه. الوقت والاسم و`random` يمكن توقعها.', 'Nobody may be able to predict it. The time, the name and `random` can all be predicted.')),
    T(B('كم عنصراً في آخر دفعة من `batched(range(23), 5)`؟', 'How many items are in the last group of `batched(range(23), 5)`?'), '3', B('أربع دفعات كاملة فيها 20 عدداً، وبقي ثلاثة.', 'Four full groups hold 20 of them, and three are left.'), null, 'from itertools import batched\nprint(len(list(batched(range(23), 5))[-1]))'),
    Q(B('كم زوجاً يعطي `combinations(["A", "B", "C", "D"], 2)`؟', 'How many pairs does `combinations(["A", "B", "C", "D"], 2)` give?'), ['6', '4', '8', '12'], B('كل زوج مرة واحدة دون اعتبار الترتيب: 4 × 3 ÷ 2.', 'Each pair once, whatever the order: 4 × 3 ÷ 2.'), 'from itertools import combinations\nprint(len(list(combinations("ABCD", 2))))'),
    Q(B('دالة تقرأ سعر العملة من الإنترنت. هل تضع عليها `@lru_cache`؟', 'A function reads an exchange rate from the internet. Do you put `@lru_cache` on it?'), [B('لا، سيبقى السعر القديم', 'No, the old rate would stay'), B('نعم، لأنها دالة بطيئة جداً', 'Yes, because it is very slow'), B('نعم، مع `maxsize=1`', 'Yes, with `maxsize=1`'), B('لا، فالإنترنت سريع', 'No, the internet is fast')], B('الحفظ هنا بلا مدة انتهاء، فلا يتغير الناتج حتى يُغلق البرنامج.', 'This store has no end date, so the result does not change until the program closes.')),
    Q(B('ما فائدة بصمة `sha256` للطلب؟', 'What is the `sha256` fingerprint of an order good for?'), [B('معرفة أن الطلب نفسه تكرر', 'Seeing that the same order came again'), B('إرجاع نص الطلب منها لاحقاً', 'Getting the text back from it later'), B('ضغط الطلب ليصبح أصغر', 'Squeezing the order to a smaller size'), B('ترتيب الطلبات حسب الوقت', 'Sorting the orders by their time')], B('النص نفسه يعطي البصمة نفسها، ولا يمكن الرجوع منها إلى النص.', 'The same text gives the same fingerprint, and there is no way back from it to the text.')),
    Q(B('أي أمر يضمن التثبيت للبايثون التي تشغّل بها برنامجك؟', 'Which command is sure to install for the Python that runs your program?'), ['python -m pip install rich', 'pip install rich --upgrade', 'pip install rich', 'python install rich'], B('`-m pip` تشغّل `pip` التابعة لهذه البايثون بالذات.', '`-m pip` runs the `pip` that belongs to this very Python.')),
    T(B('الموقع الذي ينزّل منه `pip` الحزم عادة:', 'The site from which `pip` normally downloads packages:'), ['pypi.org', 'PyPI', 'https://pypi.org'], B('يستطيع أي شخص أن يرفع إليه، فافحص الحزمة قبل تثبيتها.', 'Anyone can upload to it, so check a package before installing it.')),
    Q(B('ما معنى `rich>=14,<16`؟', 'What does `rich>=14,<16` mean?'), [B('من 14 وأي إصدار قبل 16', 'From 14 up to anything before 16'), B('الإصدار 14 أو الإصدار 16 فقط', 'Only version 14 or else version 16'), B('الإصدار 15 وحده', 'Only version 15'), B('أي إصدار أحدث من 16', 'Any version newer than 16')], B('الفاصلة تعني أن الشرطين معاً يجب أن يتحققا.', 'The comma means that both conditions must be true.')),
    Q(B('أي إصدار أحدث؟', 'Which version is the newest?'), ['3.10.1', '3.9.8', '3.2.15', '2.99.0'], B('قارن الأجزاء أعداداً من اليسار: 3 ثم 10 أكبر من 9.', 'Compare the parts as numbers from the left: 3 is equal, then 10 is larger than 9.')),
    Q(B('الإصدار الجديد `1.4.3` بعد `1.4.2`. ماذا تتوقع؟', 'Version `1.4.3` follows `1.4.2`. What do you expect?'), [B('إصلاح أخطاء فقط', 'Only repairs'), B('ميزات جديدة كبيرة', 'Large new features'), B('توقف الكود القديم', 'Old code that stops'), B('تغيير اسم الحزمة', 'A new package name')], B('الجزء الأخير للإصلاحات عادة. ومع ذلك جرّب قبل أن تحدّث عند العميل.', 'The last part is usually for repairs. Still, try it before updating at a client.')),
    T(B('الخيار في `pip install` الذي يقرأ الحزم من ملف:', 'The option of `pip install` that reads the packages from a file:'), ['-r', '--requirement'], B('مثل `python -m pip install -r requirements.txt`.', 'As in `python -m pip install -r requirements.txt`.')),
    Q(B('في `pip freeze` حزم لم تثبّتها بنفسك. من أين جاءت؟', '`pip freeze` lists packages that you did not install yourself. Where did they come from?'), [B('توابع لحزم ثبّتّها', 'Packages that yours depend on'), B('إعلانات من موقع PyPI', 'Advertisements from PyPI'), B('أجزاء من المكتبة القياسية', 'Parts of the standard library'), B('بقايا مشروع محذوف', 'Left over from a deleted project')], B('الحزمة تجلب ما تحتاج إليه. اعرف من يطلبها بـ `pip show`.', 'A package brings what it needs. See who asks for it with `pip show`.')),
    Q(B('وجدت حزمة `pandsa` عمرها ثلاثة أيام. ما الأرجح؟', 'You find a package `pandsa` that is three days old. What is most likely?'), [B('فخ لمن يخطئ في الكتابة', 'A trap for people who mistype'), B('نسخة أحدث وأسرع من `pandas`', 'A newer, faster version of `pandas`'), B('الاسم الجديد للحزمة', 'The new name of the package'), B('خطأ في موقع PyPI', 'A mistake on the PyPI site')], B('اسم قريب من مشهور وعمر قصير: علامتان كافيتان للابتعاد.', 'A name close to a famous one and a short life: two signs are enough to stay away.')),
    Q(B('ما الذي ينشئه `python -m venv .venv`؟', 'What does `python -m venv .venv` make?'), [B('مجلداً فيه بايثون للمشروع', 'A folder with a Python for the project'), B('ملفاً بأسماء كل الحزم المثبتة', 'A file with the names of all the packages'), B('نسخة من مجلد المشروع', 'A copy of the project folder'), B('حساباً على موقع PyPI', 'An account on the PyPI site')], B('وبعد التفعيل تذهب الحزم إلى هذا المجلد وحده.', 'After activation, packages go to this folder only.')),
    O(B('رتّب بداية مشروع جديد.', 'Put the start of a new project in order.'), [B('أنشئ المجلد وادخله', 'Make the folder and go into it'), B('أنشئ `.venv`', 'Make `.venv`'), B('فعّل البيئة', 'Activate the environment'), B('ثبّت الحزم', 'Install the packages'), B('اكتب `requirements.txt`', 'Write `requirements.txt`')], B('التثبيت بعد التفعيل، والكتابة بعد التثبيت لأن `freeze` يقرأ الموجود.', 'Install after activating, and write after installing, as `freeze` reads what is there.')),
    Q(B('أغلقت الطرفية وفتحتها، و`import rich` لا يعمل. لماذا؟', 'You closed the terminal and opened it again, and `import rich` fails. Why?'), [B('البيئة غير مفعّلة الآن', 'The environment is not active now'), B('الحزم تُحذف عند إغلاق النافذة', 'Packages are deleted when you close it'), B('انتهت مدة الحزمة', 'The package has expired'), B('ملف القفل تغير', 'The lock file has changed')], B('التفعيل يخص نافذة واحدة. فعّل البيئة من جديد.', 'Activation belongs to one window. Activate again.')),
    Q(B('ما الأمر الذي تختار به البايثون في VS Code؟', 'Which command chooses the Python in VS Code?'), ['Python: Select Interpreter', 'Python: Install Package', 'File: Open Python', 'Terminal: Activate Python Now'], B('افتحه بـ `Ctrl+Shift+P` واختر التي في `.venv`.', 'Open it with `Ctrl+Shift+P` and choose the one in `.venv`.')),
    Q(B('ما الذي يفعله `uv add openpyxl` ولا يفعله `pip install openpyxl`؟', 'What does `uv add openpyxl` do that `pip install openpyxl` does not?'), [B('يكتبها في ملفات المشروع', 'Records it in the project files'), B('ينزّلها مباشرة من موقع PyPI', 'Downloads it from the PyPI site'), B('يثبّت معها توابعها', 'Installs what it depends on'), B('يثبّتها داخل البيئة', 'Installs it in the environment')], B('في `pyproject.toml` و`uv.lock`. ومع `pip` تكتب ذلك بنفسك.', 'In `pyproject.toml` and `uv.lock`. With `pip` you write it yourself.')),
    T(B('الأمر في `uv` الذي يجعل البيئة مطابقة لملف القفل:', 'The `uv` command that makes the environment match the lock file:'), ['uv sync', 'sync'], B('يكفي وحده على جهاز جديد بعد أن تحصل على المشروع.', 'It is enough by itself on a new machine once you have the project.')),
    Q(B('هل يُرفع `uv.lock` إلى Git؟', 'Does `uv.lock` go into Git?'), [B('نعم، ليثبّت الجميع الشيء نفسه', 'Yes, so that all install the same'), B('لا، لأنه يحتوي على أسرار', 'No, because it holds secrets'), B('لا، لأنه خاص بجهازي', 'No, as it belongs to my machine'), B('نعم، ولكن بعد تعديله يدوياً', 'Yes, but after editing it by hand')], B('ليس فيه مسارات جهازك ولا أسرارك، والبرنامج وحده يكتبه.', 'It has no paths of your machine and no secrets, and only the program writes it.')),
    Q(B('في `report.py` داخل الحزمة السطر `from .money import add_vat`. ما معنى النقطة؟', '`report.py` inside the package has `from .money import add_vat`. What does the dot mean?'), [B('المجلد نفسه في الحزمة', 'The same folder in the package'), B('المجلد الذي فوق الحزمة', 'The folder just above the package'), B('ملف مخفي اسمه `.money`', 'A hidden file called `.money`'), B('أي مكان في `sys.path`', 'Any place in `sys.path`')], B('نقطتان تعنيان المجلد الذي فوقه داخل الحزمة نفسها.', 'Two dots mean the folder above it, still inside the package.')),
    Q(B('أي ملف يعمل عند `python -m shoptools`؟', 'Which file runs for `python -m shoptools`?'), ['__main__.py', '__name__.py', 'main.py', 'setup.py'], B('داخل مجلد الحزمة. و`__init__.py` يعمل قبله لأن الحزمة تُستورد.', 'It is inside the package folder. `__init__.py` runs before it, because the package is imported.')),
    T(B('`PORT=8000` في البيئة. ما ناتج `os.environ["PORT"] * 2`؟', '`PORT=8000` is in the environment. What does `os.environ["PORT"] * 2` give?'), ['80008000', '"80008000"', "'80008000'"], B('القيمة نص، فيتكرر. اكتب `int(os.environ["PORT"])` أولاً.', 'The value is a text, so it is repeated. Write `int(os.environ["PORT"])` first.'), null, 'import os\nos.environ["PORT"] = "8000"\nprint(os.environ["PORT"] * 2)'),
    Q(B('متى يكتشف برنامجك أن مفتاحاً إلزامياً ناقص؟', 'When should your program find out that a required key is missing?'), [B('في أول التشغيل', 'At the very start'), B('عند أول طلب', 'At the first request'), B('في نهاية العمل', 'At the end of the work'), B('حين يشتكي العميل', 'When the client complains')], B('تتوقف قبل أي عمل، وتذكر اسم المتغير الناقص.', 'It stops before any work and names the missing variable.')),
    Q(B('أي رسالة سليمة عند خطأ في المفتاح؟', 'Which message is right when a key is wrong?'), ['SHOP_API_KEY is not valid', 'Key abc123xyz is not valid', 'Error 4: abc123xyz', 'Something is wrong'], B('اذكر اسم المتغير ولا تطبع قيمته، فالسجلات يقرؤها آخرون.', 'Name the variable and never print its value, because others read the logs.')),
    Q(B('ما الذي **لا** تضعه في `.gitignore`؟', 'What do you **not** put in `.gitignore`?'), ['.env.example', '.env', '.venv/', '__pycache__/'], B('هذا الملف يُشارَك، لأنه يخبر غيرك بالإعدادات المطلوبة.', 'That file is shared, because it tells others which settings are needed.')),
    Q(B('أضفت `.env` إلى `.gitignore` بعد أن حُفظ في Git مرة. هل اختفى؟', 'You added `.env` to `.gitignore` after it was committed once. Is it gone?'), [B('لا، بقي في التاريخ', 'No, it stays in the history'), B('نعم، من كل الحفظات', 'Yes, from every commit'), B('نعم، بعد يوم واحد', 'Yes, after one day'), B('لا، ولكن لا يراه أحد', 'No, but nobody can see it')], B('ألغِ المفتاح أولاً، ثم أزل الملف من المتابعة ونظّف التاريخ.', 'Cancel the key first, then stop tracking the file and clean the history.')),
    Q(B('ما الذي يجب أن يكون في مثال التشغيل في `README`؟', 'What must an example run in a `README` have?'), [B('الأمر والناتج المتوقع', 'The command and its output'), B('شرح كل سطر في الكود كله', 'An explanation of each line'), B('صورة لشاشة المحرر', 'A picture of the editor'), B('أسماء كل المبرمجين', 'The names of all programmers')], B('يقارن القارئ ما يراه بالمكتوب، فيعرف أن التثبيت نجح.', 'The reader compares what they see with what is written, and knows that the install worked.')),
    Q(B('تحتاج إلى حساب الوسيط لقائمة أرقام. ماذا تفعل؟', 'You need the median of a list of numbers. What do you do?'), [B('أستعمل `statistics` الجاهزة', 'Use the ready `statistics`'), B('أثبّت حزمة إحصاء كبيرة جداً', 'Install a very large package'), B('أكتب خوارزمية ترتيب', 'Write a sorting algorithm'), B('أحسبه في برنامج جداول', 'Work it out in a spreadsheet')], B('المكتبة القياسية أولاً، ثم حزمة، ثم كتابتها بنفسك.', 'The standard library first, then a package, then writing it yourself.')),
    O(B('رتّب الأماكن التي تبحث فيها بايثون عن وحدة.', 'Put the places where Python looks for a module in order.'), [B('الوحدات المحمّلة من قبل', 'Modules already loaded'), B('مجلد الملف الذي شغّلته', 'The folder of the file you ran'), B('المكتبة القياسية', 'The standard library'), B('الحزم المثبتة', 'The installed packages')], B('لهذا يغطي ملفك على وحدة قياسية بالاسم نفسه.', 'This is why your file covers a standard module of the same name.')),
    Q(B('أين تضع الدوال التي يحتاج إليها برنامجان؟', 'Where do you put functions that two programs need?'), [B('في وحدة يستوردها الاثنان', 'In a module that both import'), B('نسخة منها داخل كل برنامج', 'A copy in each program'), B('في ملف نصي مشترك بينهما', 'In a text file that both share'), B('في متغير بيئة', 'In an environment variable')], B('تصلح الخطأ في مكان واحد فيستفيد البرنامجان.', 'You repair a mistake in one place, and both programs gain.'))
  ]
};
