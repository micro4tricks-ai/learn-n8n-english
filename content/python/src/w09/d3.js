// Python week 9, day 3 — json.dump/load to a file, state between runs, atomic write, tomllib settings, old encodings and the BOM.
// Checked 2026-12-29 on Python 3.14 and docs.python.org (json, tomllib, codecs).
const { B, L, P, C, W, D, Q, T, O, R } = require('../lib');
module.exports = {
  title: B('برنامج يتذكر: JSON وTOML في ملفات', 'A program that remembers: JSON and TOML in files'),
  goal: B('تحفظ بيانات برنامجك في ملف وتعيدها في التشغيل التالي، وتقرأ إعداداته من ملف، وتتعامل مع الملفات العربية القديمة.',
    'Keep the data of your program in a file and bring it back on the next run, read its settings from a file, and deal with old Arabic files.'),
  learn: [
    L(B('`dump` و`load`: من القاموس إلى الملف', '`dump` and `load`: from a dictionary to a file'),
      B('في الأسبوع الخامس استعملت `dumps` و`loads`: الحرف `s` يعني نصاً. ودون `s` تعمل مع **ملف مفتوح**:\n\n- `json.dump(data, f, ensure_ascii=False, indent=2)` تكتب.\n- `json.load(f)` تقرأ.\n\nو`ensure_ascii=False` تبقي العربية مقروءة لمن يفتح الملف. و`indent=2` ترتب السطور.\n\nوما يعود ليس دائماً ما ذهب: الـ tuple يعود قائمة، والمفتاح `1` يعود نصاً `"1"`، ومجموعة `set` ترفض أن تُكتب. إذا كانت مفاتيحك أرقاماً فحوّلها عند القراءة.',
        'In week 5 you used `dumps` and `loads`: the `s` means a string. Without the `s` they work with an **open file**:\n\n- `json.dump(data, f, ensure_ascii=False, indent=2)` writes.\n- `json.load(f)` reads.\n\n`ensure_ascii=False` keeps Arabic readable for whoever opens the file. `indent=2` lays the lines out.\n\nWhat comes back is not always what went in: a tuple comes back as a list, the key `1` comes back as the text `"1"`, and a `set` refuses to be written. If your keys are numbers, convert them when you read.'),
      `import json

stock = {"pens": 40, "bags": 3, "sizes": ("S", "M"), 7: "seven"}

with open("stock.json", "w", encoding="utf-8") as f:
    json.dump(stock, f, ensure_ascii=False, indent=2)

with open("stock.json", encoding="utf-8") as f:
    back = json.load(f)

print(back)
print("the same?", back == stock)

try:
    json.dumps({"tags": {"new", "sale"}})
except TypeError as e:
    print("TypeError:", e)
print(json.dumps({"tags": sorted({"new", "sale"})}))`, null, { run: 1 }),
    L(B('ذاكرة بين تشغيلين', 'A memory between two runs'),
      B('**الاستمرارية** (persistence) تعني أن البيانات تبقى بعد إغلاق البرنامج. والشكل ثابت في كل برنامج صغير:\n\n1. في البداية: `load()`. إذا لم يوجد الملف فابدأ بقيمة فارغة.\n2. غيّر البيانات في الذاكرة.\n3. بعد كل تغيير مهم: `save(data)`.\n\nثلاث حالات عليك أن تفرق بينها:\n\n- الملف غير موجود: أول تشغيل، وهذا طبيعي.\n- الملف موجود وفارغ أو تالف: `JSONDecodeError`. **لا تبدأ فارغاً**، لأن أول حفظ سيمسح ما كان يمكن إنقاذه. توقف وقل أين المشكلة.\n- الملف سليم لكن شكله قديم: أضف القيم الناقصة بـ `setdefault`.\n\nوإذا زادت البيانات على آلاف السجلات، أو كتب فيها برنامجان معاً، فمكانها قاعدة بيانات. ستصل إليها في الأسابيع القادمة.',
        '**Persistence** means that data stays after the program closes. The shape is the same in every small program:\n\n1. At the start: `load()`. If there is no file, begin with an empty value.\n2. Change the data in memory.\n3. After each important change: `save(data)`.\n\nThere are three cases to tell apart:\n\n- The file does not exist: the first run, and this is normal.\n- The file exists but is empty or damaged: a `JSONDecodeError`. **Do not begin empty**, because the first save would wipe what could have been rescued. Stop and say where the problem is.\n- The file is good but has an old shape: add the missing values with `setdefault`.\n\nWhen the data passes some thousands of records, or two programs write to it together, its place is a database. You will reach that in the coming weeks.'),
      `import json
from pathlib import Path

DB = Path("tasks.json")

def load():
    if not DB.exists():
        return {"next_id": 1, "tasks": []}
    try:
        return json.loads(DB.read_text(encoding="utf-8"))
    except json.JSONDecodeError as e:
        raise SystemExit(f"{DB} is damaged at line {e.lineno}. Fix it or restore a copy.") from e

def save(data):
    DB.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")

def add(title):
    data = load()                       # each call stands for a new run
    data["tasks"].append({"id": data["next_id"], "title": title, "done": False})
    data["next_id"] += 1
    save(data)

DB.unlink(missing_ok=True)              # start clean for this example
add("Call Sara")
add("Send the invoice")
for task in load()["tasks"]:
    print(task)

DB.write_text('{"next_id": 3, "tasks": [', encoding="utf-8")     # a cut file
try:
    load()
except SystemExit as e:
    print(e)`, null, { run: 1 }),
    L(B('الكتابة الآمنة: كلها أو لا شيء', 'A safe write: all or nothing'),
      B('`write_text` تمسح أولاً ثم تكتب. إذا انقطعت الكهرباء بينهما بقي نصف ملف، وضاعت بيانات سنة.\n\nالحل هو **الكتابة الذرية** (atomic write):\n\n1. اكتب في ملف مؤقت **بجوار** الملف الأصلي.\n2. ثم `os.replace(tmp, path)`: تضع الجديد مكان القديم في خطوة واحدة.\n\nفي أي لحظة ينقطع فيها البرنامج، تجد القديم كاملاً أو الجديد كاملاً.\n\nولماذا بجواره؟ لأن الاستبدال في خطوة واحدة يعمل داخل القرص نفسه فقط.\n\nوهناك فائدة ثانية: إذا رفعت `json.dumps` خطأً بسبب نوع لا تعرفه، فالملف القديم لم يلمسه أحد. أما `json.dump` مباشرة في الملف فتتركه نصف مكتوب.',
        '`write_text` wipes first and then writes. If the power goes between the two, half a file is left and a year of data is gone.\n\nThe cure is an **atomic write**:\n\n1. Write to a temporary file **next to** the real one.\n2. Then `os.replace(tmp, path)`: it puts the new one in place of the old in a single step.\n\nAt whatever moment the program is cut, you find the old file whole or the new one whole.\n\nWhy next to it? Because a replacement in one step works only inside the same disk.\n\nThere is a second gain: if `json.dumps` raises an error over a type it does not know, nobody has touched the old file. `json.dump` straight into the file leaves it half written.'),
      `import json
import os
from pathlib import Path

def save_json(path, data):
    path = Path(path)
    text = json.dumps(data, ensure_ascii=False, indent=2)     # fails here, before any file is touched
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(text + "\\n", encoding="utf-8")
    os.replace(tmp, path)

save_json("a.json", {"orders": [1, 2, 3]})
with open("b.json", "w", encoding="utf-8") as f:
    json.dump({"orders": [1, 2, 3]}, f)

bad = {"orders": [1, 2], "cities": {"Abha"}}                  # a set: JSON refuses it
try:
    save_json("a.json", bad)
except TypeError:
    print("safe way  :", json.loads(Path("a.json").read_text(encoding="utf-8")))

try:
    with open("b.json", "w", encoding="utf-8") as f:
        json.dump(bad, f)
except TypeError:
    print("direct way:", Path("b.json").read_text(encoding="utf-8"))
print("left over:", list(Path(".").glob("*.tmp")))`, null, { run: 1 }),
    L(B('TOML: ملف إعدادات يقرؤه الإنسان', 'TOML: a settings file for people'),
      B('JSON للبيانات بين البرامج. أما الإعدادات التي يعدلها إنسان فلها **TOML**: فيه تعليقات وأقسام، وهو شكل `pyproject.toml` نفسه.\n\n```\n# prices\nvat = 0.15\ncities = ["Riyadh", "Jeddah"]\n\n[mail]\nretries = 3\n```\n\nو`[mail]` قسم، ويصبح قاموساً داخل القاموس.\n\nتقرؤه الوحدة المدمجة `tomllib`، وتحتاج إلى الملف **مفتوحاً بـ `"rb"`**. والقيم تصل بأنواعها: `0.15` عدد، و`true` منطقية.\n\nوهي تقرأ فقط ولا تكتب، وهذا مقصود: الإعدادات يكتبها الإنسان.\n\nوضع القيم المبدئية في الكود، ثم اجعل الملف يغيرها بـ `defaults | settings`. والأسرار لا مكان لها هنا، بل في `.env`.',
        'JSON is for data between programs. For settings that a person edits there is **TOML**: it has comments and sections, and it is the form of `pyproject.toml` itself.\n\n```\n# prices\nvat = 0.15\ncities = ["Riyadh", "Jeddah"]\n\n[mail]\nretries = 3\n```\n\n`[mail]` is a section, and becomes a dictionary inside the dictionary.\n\nThe built-in module `tomllib` reads it, and wants the file **opened with `"rb"`**. Values arrive with their types: `0.15` is a number and `true` a bool.\n\nIt only reads and does not write, on purpose: settings are written by a person.\n\nPut the default values in the code, then let the file change them with `defaults | settings`. Secrets have no place here; they go in `.env`.'),
      `import tomllib
from pathlib import Path

Path("shop.toml").write_text("""
# settings of the shop
currency = "SAR"
vat = 0.15
cities = ["Riyadh", "Jeddah"]

[mail]
retries = 3
send = true
""", encoding="utf-8")

DEFAULTS = {"currency": "SAR", "vat": 0.15, "decimals": 2}

with open("shop.toml", "rb") as f:
    settings = DEFAULTS | tomllib.load(f)

print(settings)
print(settings["mail"]["retries"] + 1, type(settings["vat"]).__name__)

try:
    tomllib.loads("vat = 15%")
except tomllib.TOMLDecodeError as e:
    print("Wrong settings:", e)`, null, { run: 1 }),
    L(B('ملفات قديمة: cp1256 والـ BOM', 'Old files: cp1256 and the BOM'),
      B('ستصلك ملفات لم تكتبها أنت. مشكلتان تتكرران في الملفات العربية:\n\n**1. الترميز القديم `cp1256`.** كان Windows العربي يكتب به. إذا قرأته بـ `utf-8` ظهر `UnicodeDecodeError`. اقرأه بـ `cp1256`، واحفظه من جديد بـ `utf-8`.\n\n**2. الـ BOM.** ثلاث بايتات مخفية يضعها Excel في أول الملف. تقرؤها `utf-8` حرفاً غير ظاهر `\\ufeff` يلتصق بأول كلمة، فيصبح اسم العمود الأول `\\ufeffid` ولا تجده. اقرأ بـ `utf-8-sig`: تحذفه إذا وجد، ولا تضر إذا لم يوجد.\n\nواعكسها عند الكتابة: إذا كان ملف CSV سيُفتح في Excel فاكتبه بـ `utf-8-sig`، وإلا ظهرت العربية رموزاً.\n\nو`errors="replace"` تضع `�` مكان ما لا يُقرأ. تصلح للبحث والعرض، ولا تصلح إذا كنت ستحفظ الملف، لأن الحرف الأصلي ضاع.',
        'You will be sent files that you did not write. Two problems repeat in Arabic files:\n\n**1. The old encoding `cp1256`.** Arabic Windows used to write with it. Reading it as `utf-8` gives a `UnicodeDecodeError`. Read it as `cp1256`, and save it again as `utf-8`.\n\n**2. The BOM.** Three hidden bytes that Excel puts at the start of a file. `utf-8` reads them as an invisible character, `\\ufeff`, stuck to the first word, so the name of the first column becomes `\\ufeffid` and you do not find it. Read with `utf-8-sig`: it removes the BOM if there is one, and does no harm if there is not.\n\nTurn it around when you write: if a CSV file will be opened in Excel, write it with `utf-8-sig`, or Arabic shows as symbols.\n\n`errors="replace"` puts `�` where something cannot be read. It is fine for searching and showing, and not if you are going to save the file, as the real letter is lost.'),
      `from pathlib import Path

city = "\\u062c\\u062f\\u0629"                       # Jeddah in Arabic letters
Path("old.txt").write_text(city, encoding="cp1256")
Path("excel.csv").write_text("id;city\\n1;" + city + "\\n", encoding="utf-8-sig")

def read_any(path):
    """Try the usual encodings in order; say which one worked."""
    raw = Path(path).read_bytes()
    for enc in ("utf-8-sig", "cp1256"):
        try:
            return raw.decode(enc), enc
        except UnicodeDecodeError:
            continue
    raise ValueError(f"cannot read {path}")

for name in ("old.txt", "excel.csv"):
    text, enc = read_any(name)
    print(name, "->", enc, "| right?", city in text)

wrong = Path("excel.csv").read_text(encoding="utf-8")
print(ascii(wrong.split(";")[0]), "is not 'id'")
print(ascii(read_any("excel.csv")[0].split(";")[0]))`, null, { run: 1 })
  ],
  practice: [
    P('أضف الحفظ والقراءة إلى برنامج المصروفات من الشهر الأول أو الأسبوع السادس.', 'Add saving and loading to the expense program of month 1 or week 6.', 'أغلق البرنامج وافتحه: المصروفات ما زالت موجودة.', 'Close the program and open it: the expenses are still there.'),
    P('افتح ملف JSON الذي حفظته، واحذف منه قوساً واحداً، ثم شغّل البرنامج.', 'Open the JSON file you saved, delete one bracket, then run the program.', 'رسالة واضحة فيها رقم السطر، والملف لم يتغير.', 'A clear message with the line number, and the file is unchanged.'),
    P('احفظ البيانات مرة بـ `ensure_ascii=False` ومرة دونها، وقارن الملفين.', 'Save data that has Arabic once with `ensure_ascii=False` and once without, and compare the files.', 'الثاني فيه `\\u0633` مكان الحرف. وكلاهما يُقرأ بشكل صحيح.', 'The second has `\\u0633` in place of a letter. Both are read correctly.'),
    P('انقل ثلاثة أرقام ثابتة من برنامج قديم إلى `settings.toml`.', 'Move three fixed numbers from an old program to `settings.toml`.', 'تغيّر النسبة بمحرر نصوص، دون فتح الكود.', 'You change the rate with a text editor, without opening the code.'),
    P('احفظ ملف CSV فيه عربية بـ `utf-8`، وافتحه في Excel. ثم بـ `utf-8-sig`.', 'Save a CSV file with Arabic as `utf-8` and open it in Excel. Then as `utf-8-sig`.', 'الأول قد يظهر رموزاً، والثاني سليم.', 'The first may show symbols, and the second is fine.'),
    P('اكتب في ملف JSON بـ `json.dump` قاموساً فيه `set`، ثم افتح الملف.', 'Write a dictionary with a `set` in it to a JSON file with `json.dump`, then open the file.', 'نصف ملف. هذا هو سبب الكتابة الآمنة.', 'Half a file. This is the reason for the safe write.')
  ],
  drills: [
    D(B('اكتب `load(path, default)`: تعيد البيانات من ملف JSON، أو `default` إذا لم يوجد الملف. الملف التالف يرفع `ValueError`.', 'Write `load(path, default)`: it returns the data of a JSON file, or `default` if there is no file. A damaged file raises a `ValueError`.'),
      'import json\nfrom pathlib import Path\n\ndef load(path, default):\n    try:\n        return json.loads(Path(path).read_text(encoding="utf-8"))\n    except Exception:\n        return default\n', { test: 'Path("e1.json").write_text("[1, 2]", encoding="utf-8")\nassert load("e1.json", []) == [1, 2]\nassert load("no_such.json", {"a": 1}) == {"a": 1}\nPath("e1.json").write_text("[1, 2", encoding="utf-8")\ntry:\n    load("e1.json", [])\nexcept ValueError:\n    pass\nelse:\n    assert False, "a damaged file must not pass as empty"' },
      [B('أمسك `FileNotFoundError` وحده.', 'Catch only `FileNotFoundError`.'), B('`JSONDecodeError` من عائلة `ValueError`، فاتركه يصعد.', '`JSONDecodeError` belongs to the family of `ValueError`, so let it rise.')],
      'import json\nfrom pathlib import Path\n\ndef load(path, default):\n    try:\n        text = Path(path).read_text(encoding="utf-8")\n    except FileNotFoundError:\n        return default\n    return json.loads(text)\n'),
    D(B('اكتب `visit(path)`: تزيد العدد المحفوظ في الملف بواحد وتعيده. أول مرة تعيد 1.', 'Write `visit(path)`: it adds one to the count kept in the file and returns it. The first time it returns 1.'),
      'import json\nfrom pathlib import Path\n\ndef visit(path):\n    return 1\n', { test: 'Path("e2.json").unlink(missing_ok=True)\nassert [visit("e2.json") for _ in range(3)] == [1, 2, 3]\nassert json.loads(Path("e2.json").read_text(encoding="utf-8")) == {"visits": 3}, "keep it as {\\"visits\\": n}"' },
      [B('اقرأ إذا وُجد الملف، وإلا ابدأ بـ `{"visits": 0}`.', 'Read if the file exists, else begin with `{"visits": 0}`.'), B('لا تنس الحفظ قبل `return`.', 'Do not forget to save before the `return`.')],
      'import json\nfrom pathlib import Path\n\ndef visit(path):\n    path = Path(path)\n    data = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {"visits": 0}\n    data["visits"] += 1\n    path.write_text(json.dumps(data), encoding="utf-8")\n    return data["visits"]\n'),
    D(B('أصلح `save(path, data)`: إذا فشل التحويل إلى JSON يبقى الملف القديم كما هو، ولا يبقى ملف مؤقت.', 'Fix `save(path, data)`: if turning the data into JSON fails, the old file stays as it was, and no temporary file is left.'),
      'import json\nimport os\nfrom pathlib import Path\n\ndef save(path, data):\n    with open(path, "w", encoding="utf-8") as f:\n        json.dump(data, f)\n', { test: 'for p in Path(".").glob("e3.*"):\n    p.unlink()\nsave("e3.json", {"a": 1})\nassert json.loads(Path("e3.json").read_text(encoding="utf-8")) == {"a": 1}\ntry:\n    save("e3.json", {"a": {1, 2}})\nexcept TypeError:\n    pass\nassert json.loads(Path("e3.json").read_text(encoding="utf-8") or "null") == {"a": 1}, "the old file was lost"\nassert [p.name for p in Path(".").glob("e3.*")] == ["e3.json"], "a temporary file was left"' },
      [B('حوّل إلى نص أولاً بـ `dumps`، قبل فتح أي ملف.', 'Turn it into a text first with `dumps`, before opening any file.'), B('اكتب في `path + ".tmp"`، ثم `os.replace(tmp, path)`.', 'Write to `path + ".tmp"`, then `os.replace(tmp, path)`.')],
      'import json\nimport os\nfrom pathlib import Path\n\ndef save(path, data):\n    text = json.dumps(data, ensure_ascii=False, indent=2)\n    tmp = Path(str(path) + ".tmp")\n    tmp.write_text(text, encoding="utf-8")\n    os.replace(tmp, path)\n'),
    D(B('اكتب `settings(text)`: تقرأ نص TOML فوق القيم المبدئية `{"vat": 0.15, "currency": "SAR"}`، وترفع `ValueError` إذا لم تكن `vat` بين 0 و1.', 'Write `settings(text)`: it reads a TOML text over the defaults `{"vat": 0.15, "currency": "SAR"}`, and raises a `ValueError` if `vat` is not between 0 and 1.'),
      'import tomllib\n\ndef settings(text):\n    return tomllib.loads(text)\n', { test: 'assert settings("") == {"vat": 0.15, "currency": "SAR"}\nassert settings("vat = 0.05\\ncity = \\"Abha\\"") == {"vat": 0.05, "currency": "SAR", "city": "Abha"}\nfor bad in ["vat = 15", "vat = -1"]:\n    try:\n        settings(bad)\n    except ValueError:\n        pass\n    else:\n        assert False, "accepted: " + bad' },
      [B('`DEFAULTS | tomllib.loads(text)`', '`DEFAULTS | tomllib.loads(text)`'), B('`if not 0 <= s["vat"] <= 1: raise ValueError(...)`', '`if not 0 <= s["vat"] <= 1: raise ValueError(...)`')],
      'import tomllib\n\nDEFAULTS = {"vat": 0.15, "currency": "SAR"}\n\ndef settings(text):\n    s = DEFAULTS | tomllib.loads(text)\n    if not 0 <= s["vat"] <= 1:\n        raise ValueError(f"vat must be between 0 and 1, got {s[\'vat\']}")\n    return s\n'),
    D(B('اكتب `to_utf8(path)`: إذا كان الملف بـ `cp1256` حوّله في مكانه إلى `utf-8` وأعد `True`. وإذا كان `utf-8` فلا تلمسه وأعد `False`.', 'Write `to_utf8(path)`: if the file is in `cp1256`, turn it into `utf-8` in place and return `True`. If it is `utf-8` already, leave it and return `False`.'),
      'from pathlib import Path\n\ndef to_utf8(path):\n    return False\n', { test: 'word = "\\u062c\\u062f\\u0629"\nPath("e5.txt").write_bytes(word.encode("cp1256"))\nassert to_utf8("e5.txt") is True\nassert Path("e5.txt").read_bytes() == word.encode("utf-8"), "the file is not utf-8"\nassert to_utf8("e5.txt") is False\nassert Path("e5.txt").read_bytes() == word.encode("utf-8")' },
      [B('جرّب `raw.decode("utf-8")` أولاً.', 'Try `raw.decode("utf-8")` first.'), B('عند `UnicodeDecodeError`: `raw.decode("cp1256").encode("utf-8")`.', 'On a `UnicodeDecodeError`: `raw.decode("cp1256").encode("utf-8")`.')],
      'from pathlib import Path\n\ndef to_utf8(path):\n    path = Path(path)\n    raw = path.read_bytes()\n    try:\n        raw.decode("utf-8")\n        return False\n    except UnicodeDecodeError:\n        path.write_bytes(raw.decode("cp1256").encode("utf-8"))\n        return True\n')
  ],
  code: [
    C(B('مخزن صغير تنسخه إلى أي برنامج', 'A small store to copy into any program'),
      `import json
import os
from pathlib import Path

class Damaged(ValueError):
    """The file is there but cannot be read; never overwrite it."""

def load(path, default):
    try:
        text = Path(path).read_text(encoding="utf-8")
    except FileNotFoundError:
        return default
    try:
        return json.loads(text)
    except json.JSONDecodeError as e:
        raise Damaged(f"{path}, line {e.lineno}: {e.msg}") from e

def save(path, data):
    path = Path(path)
    text = json.dumps(data, ensure_ascii=False, indent=2)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_name(path.name + ".tmp")
    tmp.write_text(text + "\\n", encoding="utf-8")
    os.replace(tmp, path)

save("data/clients.json", {"C1": {"name": "Sara", "city": "Riyadh"}})
clients = load("data/clients.json", {})
clients["C2"] = {"name": "Omar", "city": "Jeddah"}
save("data/clients.json", clients)
print(list(load("data/clients.json", {})), load("data/none.json", {}))`),
    C(B('إعدادات من ثلاث طبقات', 'Settings in three layers'),
      `import os
import tomllib
from pathlib import Path

DEFAULTS = {"currency": "SAR", "vat": 0.15, "retries": 3}

def load_settings(path="settings.toml"):
    """The defaults, then the file, then the environment (SHOP_VAT=0.05)."""
    settings = dict(DEFAULTS)
    if Path(path).is_file():
        with open(path, "rb") as f:
            settings |= tomllib.load(f)
    unknown = settings.keys() - DEFAULTS.keys()
    if unknown:
        raise SystemExit(f"{path}: unknown setting {sorted(unknown)}")
    for key, value in DEFAULTS.items():
        text = os.environ.get("SHOP_" + key.upper())
        if text is not None:
            settings[key] = type(value)(text)
    return settings

Path("settings.toml").write_text("retries = 5\\n", encoding="utf-8")
os.environ["SHOP_VAT"] = "0.05"
print(load_settings())`)
  ],
  words: [
    W('json.dump()', 'تكتب بيانات بايثون في ملف JSON مفتوح', 'writes Python data to an open JSON file', 'json.dump(data, f, indent=2)'),
    W('json.load()', 'تقرأ ملف JSON مفتوحاً وتعيد البيانات', 'reads an open JSON file and returns the data', 'data = json.load(f)'),
    W('persistence', 'بقاء البيانات بعد إغلاق البرنامج', 'data that stays after the program closes', 'load() at the start, save() after a change'),
    W('atomic write', 'كتابة تكتمل كلها أو لا تحدث', 'a write that happens fully or not at all', 'os.replace(tmp, path)'),
    W('TOML', 'شكل لملفات الإعدادات فيه أقسام وتعليقات', 'a form for settings files, with sections and comments', 'vat = 0.15'),
    W('cp1256', 'الترميز القديم للعربية على Windows', 'the old Windows encoding for Arabic', 'raw.decode("cp1256")'),
    W('UnicodeDecodeError', 'خطأ: البايتات لا تناسب هذا الترميز', 'an error: the bytes do not fit this encoding', 'raw.decode("utf-8")'),
    W('BOM', 'بايتات مخفية في أول الملف يضعها Excel', 'hidden bytes at the start of a file, put there by Excel', 'encoding="utf-8-sig"')
  ],
  read: [
    R('tomllib', 'https://docs.python.org/3/library/tomllib.html', 'صفحة قصيرة فيها المثال وجدول الأنواع.', 'A short page with the example and the table of types.'),
    R('TOML', 'https://toml.io/en/', 'انظر إلى المثال في الصفحة الأولى، فهو يكفي للبدء.', 'Look at the example on the first page; it is enough to begin.')
  ],
  challenge: B('اكتب `phonebook.py` بأوامر `add` و`find` و`remove` من `sys.argv`، وبياناته في JSON بجوار البرنامج، مع كتابة آمنة ونسخة من آخر ملف سليم باسم `phonebook.bak.json`.',
    'Write `phonebook.py` with the commands `add`, `find` and `remove` from `sys.argv`. Its data is in JSON next to the program, with a safe write and a copy of the last good file named `phonebook.bak.json`.'),
  quiz: [
    Q(B('أي سطر يكتب القاموس `d` في ملف مفتوح `f`؟', 'Which line writes the dictionary `d` to an open file `f`?'), ['json.dump(d, f)', 'json.dumps(d, f)', 'json.load(d, f)', 'f.write(d)'], B('دون `s` مع الملف، والبيانات أولاً ثم الملف.', 'No `s` with a file, and the data comes first, then the file.')),
    Q(B('حفظت `{7: "x"}` في JSON وقرأته. ما المفتاح الآن؟', 'You saved `{7: "x"}` as JSON and read it back. What is the key now?'), ['"7"', '7', '7.0', 'None'], B('مفاتيح JSON نصوص دائماً، فحوّلها بـ `int` عند القراءة.', 'The keys of JSON are always texts, so convert them with `int` when you read.'), 'import json\nprint(json.dumps(next(iter(json.loads(json.dumps({7: "x"}))))))'),
    Q(B('ملف البيانات موجود لكنه تالف. ماذا يفعل البرنامج؟', 'The data file is there but damaged. What does the program do?'), [B('يتوقف ويقول أين المشكلة', 'Stops and says where the problem is'), B('يبدأ بقائمة فارغة ويكمل', 'Begins with an empty list and goes on'), B('يحذف الملف وينشئ غيره', 'Deletes the file and makes another'), B('يتجاهل الخطأ بـ `pass`', 'Ignores the error with a `pass`')], B('البدء فارغاً يعني أن أول حفظ يمسح ما كان يمكن إنقاذه.', 'To begin empty means that the first save wipes what could have been rescued.')),
    T(B('أي دالة في `os` تضع الملف المؤقت مكان الأصلي في خطوة واحدة؟', 'Which function in `os` puts the temporary file in place of the real one in a single step?'), ['os.replace', 'replace', 'os.replace()', 'replace()'], B('أما `os.rename` فترفض على Windows إذا كان الملف موجوداً.', 'As for `os.rename`, it refuses on Windows when the file already exists.')),
    Q(B('`tomllib.load(f)` رفعت `TypeError`. ما السبب؟', '`tomllib.load(f)` raised a `TypeError`. Why?'), [B('الملف لم يُفتح بـ `"rb"`', 'The file was not opened with `"rb"`'), B('الملف فيه تعليقات كثيرة', 'The file has many comments in it'), B('TOML لا يقبل الأقسام', 'TOML does not accept sections'), B('الوحدة تحتاج إلى `pip`', 'The module needs `pip` first')], B('تريد البايتات لتتأكد بنفسها من أن الترميز UTF-8.', 'It wants the bytes, so that it makes sure itself that the encoding is UTF-8.')),
    T(B('العمود الأول في ملف من Excel اسمه `\\ufeffid`. أي ترميز تكتب في `encoding`؟', 'The first column of a file from Excel is named `\\ufeffid`. Which encoding do you write in `encoding`?'), ['utf-8-sig', '"utf-8-sig"', 'encoding="utf-8-sig"'], B('تحذف الـ BOM من أول الملف إذا وجدته، وتقرأ غيره كالمعتاد.', 'It removes the BOM from the start of the file if it finds one.')),
    Q(B('ملف عربي قديم يرفع `UnicodeDecodeError` مع `utf-8`. ما أول ما تجرّبه؟', 'An old Arabic file raises a `UnicodeDecodeError` with `utf-8`. What do you try first?'), ['encoding="cp1256"', 'errors="ignore"', 'encoding="ascii"', 'open(name, "w")'], B('الترميز القديم لـ Windows العربي. و`ignore` تحذف الحروف العربية بصمت.', 'The old encoding of Arabic Windows. `ignore` would drop the Arabic letters in silence.')),
    Q(B('لماذا يُكتب الملف المؤقت بجوار الأصلي، وليس في مجلد النظام المؤقت؟', 'Why is the temporary file written next to the real one, and not in the temp folder of the system?'), [B('الاستبدال بخطوة يحتاج إلى القرص نفسه', 'A one-step swap needs the same disk'), B('مجلد النظام صغير جداً ويمتلئ بسرعة', 'The temp folder is very small'), B('ليراه المستخدم أثناء العمل', 'So that the user sees it at work'), B('لأن JSON يطلب ذلك', 'Because JSON asks for it')], B('بين قرصين يتحول الاستبدال إلى نسخ، وقد ينقطع في منتصفه، أو يفشل.', 'Between two disks the swap turns into a copy that may be cut halfway, or it fails.')),
    O(B('رتّب خطوات الحفظ الآمن.', 'Put the steps of a safe save in order.'), ['text = json.dumps(data)', 'tmp = path.with_name(path.name + ".tmp")', 'tmp.write_text(text, encoding="utf-8")', 'os.replace(tmp, path)'], B('كل ما قد يفشل يحدث قبل السطر الأخير، والملف القديم سليم حتى تلك اللحظة.', 'All that may fail happens before the last line, and the old file is whole until then.'))
  ]
};
