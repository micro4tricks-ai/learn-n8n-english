// Python week 10 — Regex and cleaning text.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('Regex وتنظيف النصوص', 'Regex and cleaning text'),
  goal: B('تكتب Regular Expressions تجد وتستخرج وتبدّل أي شكل في النص: أرقام موبايلات وإيميلات وتواريخ وأسعار وسطور لوج، وتنظّف النص العربي (التشكيل والألف والأرقام الهندية) — وتعرف متى لا تستخدم Regex أبداً.',
          'Write regular expressions that find, extract and replace any shape in text: phone numbers, emails, dates, prices and log lines; clean Arabic text (diacritics, alef forms and Arabic-Indic digits); and know when not to use regex at all.'),
  days: [
    { title: B('أول Regex: رموز وكميات', 'First regex: symbols and quantities'),
      goal: B('تستخدم re.search وre.findall، وتفهم \\d و\\w و\\s و. والكميات + و* و? و{n,m} والأقواس المربعة و^ و$.', 'Use re.search and re.findall, and understand \\d, \\w, \\s, ., the quantities +, *, ? and {n,m}, square brackets, ^ and $.'),
      learn: [
        { h: B('search وfindall', 'search and findall'),
          p: B('`re.search(pattern, text)` يبحث عن **أول** تطابق ويُرجع match أو None. `re.findall(pattern, text)` يُرجع **كل** التطابقات في قائمة. اكتب الـ pattern دائماً raw string (`r"..."`) حتى لا تُفهم الشرطة المائلة على أنها رمز Python.', '`re.search(pattern, text)` finds the **first** match and returns a match object or None. `re.findall(pattern, text)` returns **every** match in a list. Always write the pattern as a raw string (`r"..."`) so backslashes are not read as Python escapes.'),
          ex: 'import re\ntext = "Order 1042 shipped, order 1043 pending, invoice 77"\nm = re.search(r"\\d+", text)\nprint(m.group(), m.start())\nprint(re.findall(r"\\d+", text))\nprint(re.search(r"refund", text))', run: 1 },
        { h: B('الرموز الأساسية', 'The basic symbols'),
          p: B('`\\d` رقم، `\\w` حرف أو رقم أو _ (يشمل العربي)، `\\s` مسافة، `.` أي حرف غير السطر الجديد. والحروف الكبيرة عكسها: `\\D` ليس رقماً. `[abc]` حرف من هذه، `[0-9]` من نطاق، `[^0-9]` أي شيء إلا هذه. الرموز الخاصة (`. + * ? ( ) [ ] { } ^ $ | \\`) إذا أردتها حرفاً عادياً فضع قبلها `\\`.', '`\\d` is a digit, `\\w` a letter, digit or _ (Arabic included), `\\s` whitespace, `.` any character except a newline. Uppercase means the opposite: `\\D` is a non-digit. `[abc]` is one of these characters, `[0-9]` a range, `[^0-9]` anything but. To use a special symbol (`. + * ? ( ) [ ] { } ^ $ | \\`) as a plain character, put `\\` before it.'),
          ex: 'import re\ntext = "Prices: 45.50 EGP, 120 EGP. Call 010-1234-5678!"\nprint(re.findall(r"\\d+\\.\\d+", text))   # a dot that is really a dot\nprint(re.findall(r"[A-Z]{3}", text))\nprint(re.findall(r"\\d{3}-\\d{4}-\\d{4}", text))\nprint(re.findall(r"[^\\w\\s]", text))', run: 1 },
        { h: B('الكميات والمراسي', 'Quantities and anchors'),
          p: B('`+` مرة أو أكثر، `*` صفر أو أكثر، `?` اختياري، `{3}` 3 بالضبط، `{2,4}` من 2 إلى 4. `^` أول النص و`$` آخره، و`\\b` حدود كلمة (`\\bcat\\b` لا يلتقط category). `re.fullmatch` يطلب أن يتطابق النص كله — هذا ما تستخدمه للتحقق من المدخلات.', '`+` is once or more, `*` zero or more, `?` optional, `{3}` exactly 3, `{2,4}` from 2 to 4. `^` is the start and `$` the end, and `\\b` a word boundary (`\\bcat\\b` does not match category). `re.fullmatch` requires the whole text to match — use it to validate input.'),
          ex: 'import re\nfor code in ["EG-123", "EG-12", "EG-1234", "XEG-123"]:\n    print(code, bool(re.fullmatch(r"EG-\\d{3}", code)))\nprint(re.findall(r"\\bcat\\b", "cat category concat cat."))\nprint(re.findall(r"colou?r", "color colour colr"))', run: 1 }
      ],
      practice: [
        B('استخرج كل الأرقام (صحيحة وعشرية) من 3 جمل فيها أسعار.', 'Extract every number (whole and decimal) from 3 sentences with prices.'),
        B('تأكّد بـ fullmatch أن كود منتج بالشكل `ABC-1234` (3 حروف كبيرة وشرطة و4 أرقام).', 'Check with fullmatch that a product code looks like `ABC-1234` (3 capitals, a dash and 4 digits).'),
        B('جرّب 5 Regex في regex101 (اختر Python) وشاهد الشرح على اليمين.', 'Try 5 patterns on regex101 (choose Python) and read the explanation on the right.'),
        B('اكتب Regex يلتقط كلمة «error» وحدها فقط لا داخل «errors» أو «terror».', 'Write a pattern that matches the word «error» alone, not inside «errors» or «terror».')
      ],
      code: [
        { u: B('Regex جاهزة', 'Ready-made patterns'), p: 'import re\nPATTERNS = {\n    "eg_mobile": r"\\b01[0125]\\d{8}\\b",\n    "email": r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+",\n    "iso_date": r"\\b\\d{4}-\\d{2}-\\d{2}\\b",\n    "price": r"\\d{1,3}(?:,\\d{3})*(?:\\.\\d+)?",\n    "url": r"https?://[^\\s]+",\n}\ntext = "Mona 01012345678 mona@shop.com paid 1,250.50 on 2026-09-30 via https://pay.example.com/r/91"\nfor name, p in PATTERNS.items():\n    print(f"{name:<10}", re.findall(p, text))', run: 1 }
      ],
      words: [
        { t: 'regular expression', m: B('نمط يصف شكل نص لكي تبحث عنه أو تستخرجه (regex)', 'a pattern describing the shape of text to find or extract (regex)'), ex: 'r"\\d{3}-\\d{4}"' },
        { t: 're.search()', m: B('تبحث عن أول تطابق وتُرجع match أو None', 'finds the first match and returns a match object or None'), ex: 're.search(r"\\d+", text)' },
        { t: 're.findall()', m: B('تُرجع كل التطابقات في قائمة', 'returns every match in a list'), ex: 're.findall(r"\\w+@\\w+", text)' },
        { t: 'quantifier', m: B('رمز يحدد عدد التكرار: + * ? {n,m}', 'a symbol setting how many times: + * ? {n,m}'), ex: '\\d{2,4}' },
        { t: 'character class', m: B('مجموعة حروف بين []، يطابق واحداً منها', 'a set of characters in [], matching one of them'), ex: '[A-Z0-9]' },
        { t: 'anchor', m: B('رمز يطابق مكاناً لا حرفاً: ^ و$ و\\b', 'a symbol matching a position, not a character: ^, $ and \\b'), ex: '^INV-' },
        { t: 'fullmatch', m: B('يطلب أن يتطابق النص كله مع النمط؛ للتحقق', 'requires the whole text to match; for validation'), ex: 're.fullmatch(r"\\d{11}", phone)' }
      ],
      read: [{ lib: 'Regular Expression HOWTO', what: B('اقرأ Simple Patterns حتى Repeating Things.', 'Read Simple Patterns up to Repeating Things.') }, 'lib:regex101', { t: B('وحدة مشتركة: التعبيرات النمطية', 'Shared module: Regular expressions'), url: 'modules.html#regex', what: B('شرح الموضوع في مكان واحد: أمثلة وأخطاء شائعة وتمارين محلولة.', 'The topic in one place: examples, common mistakes and solved tasks.') }],
      challenge: B('اكتب `extract.py` يأخذ ملف نص ويطبع: كل الإيميلات بدون تكرار، وكل أرقام الموبايل المصرية، وكل التواريخ بالشكل YYYY-MM-DD، وكل الروابط — كل نوع مع عدده.', 'Write `extract.py` that takes a text file and prints every email without repeats, every Egyptian mobile number, every date as YYYY-MM-DD and every link — each type with its count.'),
      quiz: [
        { q: B('`re.findall(r"\\d+", "a1b22c333")`:', '`re.findall(r"\\d+", "a1b22c333")`:'), o: ['["1", "22", "333"]', '[1, 22, 333]', '["1", "2", "2", "3", "3", "3"]'], a: 0, why: B('+ تجمع الأرقام المتتالية، والنتيجة نصوص.', '+ groups consecutive digits, and results are strings.') },
        { q: B('لكي تطابق نقطة حقيقية:', 'To match a literal dot:'), o: ['\\.', '.', '[.]+?'], a: 0, why: B('. وحدها = أي حرف.', 'A bare . matches any character.') },
        { q: B('للتحقق أن المدخل كله رقم موبايل:', 'To validate that the whole input is a phone number:'), o: ['re.fullmatch', 're.search', 're.findall'], a: 0, why: B('search تقبل إذا تطابق جزء فقط.', 'search accepts a partial match.') }
      ] },

    { title: B('المجموعات والتطابقات', 'Groups and matches'),
      goal: B('تستخرج أجزاء من التطابق بالأقواس والأسماء، وتمر على التطابقات بـ finditer، وتستخدم | والكميات الكسولة.', 'Pull parts out of a match with brackets and names, loop over matches with finditer, and use | and lazy quantities.'),
      learn: [
        { h: B('الأقواس تلتقط أجزاء', 'Brackets capture parts'),
          p: B('`(\\d{4})-(\\d{2})-(\\d{2})` كل قوس group: `m.group(1)` السنة، `m.groups()` كلها. وإذا كانت في findall groups فإنها تُرجع tuples بالأجزاء فقط. `(?:...)` أقواس للتجميع بدون التقاط.', '`(\\d{4})-(\\d{2})-(\\d{2})` — each bracket is a group: `m.group(1)` is the year and `m.groups()` all of them. With groups, findall returns tuples of the parts only. `(?:...)` groups without capturing.'),
          ex: 'import re\nm = re.search(r"(\\d{4})-(\\d{2})-(\\d{2})", "due on 2026-10-15 at noon")\nprint(m.group(0), m.group(1), m.groups())\nprint(re.findall(r"(\\w+)@([\\w.]+)", "sara@shop.com, omar@mail.eg"))\nprint(re.findall(r"(?:Mr|Ms)\\. (\\w+)", "Mr. Adel and Ms. Huda"))', run: 1 },
        { h: B('أسماء للمجموعات وfinditer', 'Named groups and finditer'),
          p: B('`(?P<year>\\d{4})` تعطي اسماً للـ group، و`m["year"]` أو `m.groupdict()` تُرجعها كـ dict — مثالي لتحويل سطور نص إلى بيانات. `re.finditer` تُرجع match objects واحداً واحداً مع أماكنها، وهي أفضل من findall عندما تحتاج تفاصيل.', '`(?P<year>\\d{4})` names a group, and `m["year"]` or `m.groupdict()` return them as a dict — perfect for turning lines of text into data. `re.finditer` yields match objects one by one with their positions, better than findall when you need details.'),
          ex: 'import re\nLINE = re.compile(r"(?P<date>\\d{4}-\\d{2}-\\d{2}) (?P<level>INFO|ERROR) (?P<msg>.+)")\nlog = """2026-10-01 INFO started\n2026-10-01 ERROR db timeout\nnot a log line\n2026-10-02 INFO sent 40 emails"""\nfor m in LINE.finditer(log):\n    print(m.groupdict())', run: 1 },
        { h: B('| والجشع والكسل', '| and greedy versus lazy'),
          p: B('`cat|dog` إما هذا أو ذاك. الكميات افتراضياً «جشعة»: `<.+>` في `<b>hi</b>` تلتقط من أول `<` لآخر `>`. أضف `?` فتصبح «كسولة» وتلتقط أقل قدر: `<.+?>` تلتقط كل tag وحده.', '`cat|dog` matches either. Quantities are «greedy» by default: `<.+>` in `<b>hi</b>` grabs from the first `<` to the last `>`. Adding `?` makes them «lazy», grabbing as little as possible: `<.+?>` catches each tag separately.'),
          ex: 'import re\nhtml = "<b>Sale</b> on <i>bags</i>"\nprint(re.findall(r"<.+>", html))\nprint(re.findall(r"<.+?>", html))\nprint(re.findall(r"<(\\w+)>(.*?)</\\1>", html))\nprint(re.findall(r"\\b(paid|refunded)\\b", "paid, unpaid, refunded"))', run: 1 }
      ],
      practice: [
        B('حوّل 5 تواريخ `DD/MM/YYYY` إلى `YYYY-MM-DD` بالـ groups.', 'Turn 5 dates `DD/MM/YYYY` into `YYYY-MM-DD` with groups.'),
        B('أنشئ Regex بأسماء لسطر `name: Sara | city: Cairo | total: 1200` واستخرج dict.', 'Write a named-group pattern for the line `name: Sara | city: Cairo | total: 1200` and produce a dict.'),
        B('جرّب `.+` و`.+?` على نص فيه علامات تنصيص كثيرة ولاحظ الفرق.', 'Try `.+` and `.+?` on text with many quotes and see the difference.'),
        B('استخرج اسم المستخدم والدومين من 5 إيميلات بـ finditer واطبع مكان كل واحد.', 'Extract the user and domain of 5 emails with finditer and print where each one starts.')
      ],
      code: [
        { u: B('من نص إلى قائمة dicts', 'From text to a list of dicts'), p: 'import re\ntext = """Invoice INV-0091 | Sara Ahmed | 1,250.50 EGP | 2026-09-28\nInvoice INV-0092 | Omar Adel | 980 EGP | 2026-09-29"""\nROW = re.compile(r"Invoice (?P<id>INV-\\d+) \\| (?P<name>[^|]+?) \\| (?P<amount>[\\d,.]+) EGP \\| (?P<date>[\\d-]+)")\nrows = [m.groupdict() for m in ROW.finditer(text)]\nfor r in rows:\n    r["amount"] = float(r["amount"].replace(",", ""))\nprint(rows)', run: 1 }
      ],
      words: [
        { t: 'capturing group', m: B('جزء من النمط بين () يُلتقط وحده', 'a part of a pattern in () captured on its own'), ex: '(\\d{4})-(\\d{2})' },
        { t: 'named group', m: B('group له اسم (?P<name>...)', 'a group with a name, (?P<name>...)'), ex: '(?P<year>\\d{4})' },
        { t: 'match object', m: B('نتيجة التطابق: النص ومكانه والـ groups', 'the result of a match: the text, its position and groups'), ex: 'm.group(1), m.start()' },
        { t: 'alternation', m: B('| معناها إما هذا أو ذاك', '| meaning one or the other'), ex: 'INFO|ERROR' },
        { t: 'greedy', m: B('الكمية تلتقط أكبر قدر ممكن', 'a quantity grabbing as much as possible'), ex: '<.+>' },
        { t: 'lazy quantifier', m: B('كمية بـ ? تلتقط أقل قدر ممكن', 'a quantity with ? grabbing as little as possible'), ex: '<.+?>' }
      ],
      read: [{ lib: 'Regular Expression HOWTO', what: B('اقرأ Grouping وNon-capturing and Named Groups وGreedy versus Non-Greedy.', 'Read Grouping, Non-capturing and Named Groups, and Greedy versus Non-Greedy.') }, { lib: 're — Regular expressions', what: B('اقرأ جزء Match Objects.', 'Read the Match Objects part.') }],
      challenge: B('خذ 10 سطور لوج سيرفر ويب (اكتبها بيدك بالشكل `IP - - [date] "GET /path HTTP/1.1" status size`) واستخرج لكل سطر dict، واطبع: أكثر 3 مسارات، وعدد كل status، وكل IP أرسل أكثر من 3 طلبات.', 'Take 10 web-server log lines (write them yourself as `IP - - [date] "GET /path HTTP/1.1" status size`), parse each into a dict, and print the top 3 paths, the count per status, and every IP with more than 3 requests.'),
      quiz: [
        { q: B('`re.search(r"(\\d+)-(\\d+)", "x 12-34").group(2)`:', '`re.search(r"(\\d+)-(\\d+)", "x 12-34").group(2)`:'), o: ['"34"', '"12"', '"12-34"'], a: 0, why: B('الـ group الثانية.', 'The second group.') },
        { q: B('`(?:...)` تفعل:', '`(?:...)` does:'), o: [B('تجمّع بدون أن تلتقط', 'groups without capturing'), B('تلتقط باسم', 'captures by name'), B('تكرار اختياري', 'an optional repeat')], a: 0, why: B('non-capturing.', 'Non-capturing.') },
        { q: B('`re.findall(r"a.+?b", "a1b a22b")`:', '`re.findall(r"a.+?b", "a1b a22b")`:'), o: ['["a1b", "a22b"]', '["a1b a22b"]', '[]'], a: 0, why: B('الكسولة تقف عند أول b.', 'The lazy version stops at the first b.') }
      ] },

    { title: B('الاستبدال والتقسيم والـ flags', 'Replacing, splitting and flags'),
      goal: B('تستبدل بـ re.sub (بأجزاء من التطابق أو بدالة)، وتقسّم بـ re.split، وتستخدم IGNORECASE وMULTILINE وVERBOSE وcompile.', 'Replace with re.sub (using parts of the match or a function), split with re.split, and use IGNORECASE, MULTILINE, VERBOSE and compile.'),
      learn: [
        { h: B('re.sub', 're.sub'),
          p: B('`re.sub(pattern, replacement, text)` تستبدل كل تطابق. في الاستبدال `\\1` أو `\\g<name>` تُرجع أجزاء من التطابق — هكذا تعيد ترتيب النص. و`count=1` تستبدل الأول فقط.', '`re.sub(pattern, replacement, text)` replaces every match. In the replacement, `\\1` or `\\g<name>` brings back parts of the match — so you can reorder text. `count=1` replaces only the first.'),
          ex: 'import re\nprint(re.sub(r"\\s+", " ", "too    many     spaces  "))\nprint(re.sub(r"(\\d{2})/(\\d{2})/(\\d{4})", r"\\3-\\2-\\1", "from 01/10/2026 to 15/10/2026"))\nprint(re.sub(r"(?P<user>\\w)\\w*@", r"\\g<user>***@", "mona@shop.com, omar@x.eg"))', run: 1 },
        { h: B('استبدال بدالة', 'Replacing with a function'),
          p: B('بدل نص ثابت، مرّر دالة تأخذ match وتُرجع النص الجديد: تحوّل عملة، تكبّر حروفاً، تخفي جزءاً. وهذا يجعل re.sub أداة تحويل كاملة.', 'Instead of fixed text, pass a function that receives the match and returns the new text: convert a currency, change case, hide a part. That makes re.sub a complete transformation tool.'),
          ex: 'import re\nRATE = 0.0207   # EGP -> USD, an example rate\n\ndef to_usd(m):\n    egp = float(m.group(1).replace(",", ""))\n    return f"${egp * RATE:,.2f}"\n\ntext = "Bag 1,250 EGP, pen 30 EGP"\nprint(re.sub(r"([\\d,]+(?:\\.\\d+)?) EGP", to_usd, text))\nprint(re.sub(r"\\b[a-z]", lambda m: m.group().upper(), "cairo giza alexandria"))', run: 1 },
        { h: B('split والـ flags وcompile', 'split, flags and compile'),
          p: B('`re.split(r"[,;|]\\s*", text)` تقسّم على أكثر من فاصل. الـ flags: `re.I` بدون تمييز حالة الأحرف، `re.M` ^ و$ لكل سطر، `re.X` تسمح بمسافات وتعليقات داخل الـ pattern حتى يبقى الطويل مقروءاً. `re.compile` تجهّز الـ pattern مرة إذا كنت ستستخدمه كثيراً.', '`re.split(r"[,;|]\\s*", text)` splits on several separators. Flags: `re.I` ignores case, `re.M` makes ^ and $ work per line, `re.X` allows spaces and comments inside a pattern so long ones stay readable. `re.compile` prepares a pattern once when you use it a lot.'),
          ex: 'import re\nprint(re.split(r"\\s*[,;|]\\s*", "Cairo, Giza;Alex | Aswan"))\nprint(re.findall(r"^error.*$", "error one\\nINFO two\\nERROR three", re.I | re.M))\nPHONE = re.compile(r"""\n    (?:\\+?20)?      # optional country code\n    0?1[0125]       # mobile prefix\n    \\d{8}           # the rest\n""", re.X)\nprint(PHONE.findall("+201012345678, 01112345678, 0221234567"))', run: 1 }
      ],
      practice: [
        B('حوّل كل المسافات والـ tabs المتكررة في نص إلى مسافة واحدة.', 'Turn every run of spaces and tabs in a text into a single space.'),
        B('أخفِ كل أرقام الموبايل في نص ما عدا آخر 3 أرقام باستبدال بدالة.', 'Hide every mobile number in a text except its last 3 digits, with a function replacement.'),
        B('قسّم قائمة tags مكتوبة بفواصل مختلفة (`, ; |`) إلى قائمة نظيفة.', 'Split a tag list written with different separators (`, ; |`) into a clean list.'),
        B('اكتب Regex إيميل طويلاً بـ `re.X` وفيه تعليق لكل جزء.', 'Write a long email pattern with `re.X` and a comment on each part.')
      ],
      code: [
        { u: B('إخفاء البيانات الشخصية من نص', 'Hiding personal data in text'), p: 'import re\nRULES = [\n    (re.compile(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+"), lambda m: m.group()[0] + "***@***"),\n    (re.compile(r"\\b01[0125]\\d{8}\\b"), lambda m: m.group()[:3] + "*****" + m.group()[-3:]),\n    (re.compile(r"\\b\\d{14}\\b"), lambda m: "<national-id>"),\n]\n\ndef redact(text: str) -> str:\n    for pattern, repl in RULES:\n        text = pattern.sub(repl, text)\n    return text\n\nprint(redact("Mona (mona@shop.com, 01012345678, id 29801011234567) asked for a refund."))', run: 1 }
      ],
      words: [
        { t: 're.sub()', m: B('تستبدل كل تطابق بنص أو بنتيجة دالة', 'replaces each match with text or a function’s result'), ex: 're.sub(r"\\s+", " ", s)' },
        { t: 'backreference', m: B('\\1 أو \\g<name>: جزء ملتقط تُرجعه في الاستبدال أو النمط', '\\1 or \\g<name>: a captured part reused in the replacement or pattern'), ex: 'r"\\3-\\2-\\1"' },
        { t: 're.split()', m: B('تقسّم النص على نمط لا على فاصل واحد', 'splits text on a pattern, not on one separator'), ex: 're.split(r"[,;]", s)' },
        { t: 'regex flag', m: B('خيار يغيّر طريقة المطابقة: I وM وX', 'an option changing how matching works: I, M and X'), ex: 're.I | re.M' },
        { t: 're.compile()', m: B('تجهّز نمطاً مرة لتستخدمه كثيراً', 'prepares a pattern once for repeated use'), ex: 'EMAIL = re.compile(r"...")' },
        { t: 'redaction', m: B('إخفاء البيانات الحساسة من نص قبل أن تشاركه', 'hiding sensitive data in text before sharing it'), ex: 'm***@*** 010*****678' }
      ],
      read: [{ lib: 'Regular Expression HOWTO', what: B('اقرأ Modifying Strings وCompilation Flags.', 'Read Modifying Strings and Compilation Flags.') }, { lib: 'Automate the Boring Stuff with Python', what: B('فصل Text Pattern Matching (أو Pattern Matching with Regular Expressions).', 'The text pattern matching chapter (Pattern Matching with Regular Expressions).') }],
      challenge: B('اكتب `redact.py` يأخذ ملف نص ويُخرج نسخة جديدة أُخفيت فيها الإيميلات والموبايلات والأرقام القومية وأرقام البطاقات، ويطبع عدد ما أُخفي من كل نوع — حتى تستطيع إرسال لوجات أو بيانات إلى AI أو إلى زميل بأمان.', 'Write `redact.py` that takes a text file and writes a new copy with emails, mobiles, national IDs and card numbers hidden, printing how many of each were hidden — so you can safely share logs or data with an AI or a colleague.'),
      quiz: [
        { q: B('`re.sub(r"(\\w+) (\\w+)", r"\\2 \\1", "Sara Ali")`:', '`re.sub(r"(\\w+) (\\w+)", r"\\2 \\1", "Sara Ali")`:'), o: ['"Ali Sara"', '"Sara Ali"', '"\\2 \\1"'], a: 0, why: B('backreferences.', 'Backreferences.') },
        { q: B('`re.M` تجعل:', '`re.M` makes:'), o: [B('^ و$ تعملان مع كل سطر', '^ and $ work on each line'), B('النقطة تلتقط السطر الجديد', 'the dot match newlines'), B('بدون تمييز حالة الأحرف', 'matching ignore case')], a: 0, why: B('MULTILINE.', 'MULTILINE.') },
        { q: B('`re.split(r"\\d", "a1b2c")`:', '`re.split(r"\\d", "a1b2c")`:'), o: ['["a", "b", "c"]', '["1", "2"]', '"abc"'], a: 0, why: B('تقسّم عند كل رقم.', 'It splits at each digit.') }
      ] },

    { title: B('تنظيف بيانات حقيقية (والعربي)', 'Cleaning real data (and Arabic)'),
      goal: B('توحّد أرقام الموبايل والتواريخ والأسعار المكتوبة بأشكال مختلفة، وتنظّف النص العربي: التشكيل وأشكال الألف والياء والتاء المربوطة والأرقام الهندية.', 'Normalise phone numbers, dates and prices written in different ways, and clean Arabic text: diacritics, alef, yaa and taa marbuta forms, and Arabic-Indic digits.'),
      learn: [
        { h: B('توحيد أرقام الموبايل', 'Normalising phone numbers'),
          p: B('العملاء يكتبون الرقم نفسه بـ 10 أشكال: `+20 10 1234 5678` و`0020101...` و`010-1234-5678`. الخطة: احذف أي شيء ليس رقماً، احذف كود البلد إذا وُجد، تأكّد أن الباقي 11 رقماً يبدأ بـ 01، وأرجع شكلاً واحداً (أو None إذا لم يكن صالحاً). هذا ما ستفعله قبل أن ترسل واتساب من n8n.', 'Customers write the same number ten ways: `+20 10 1234 5678`, `0020101...`, `010-1234-5678`. The plan: strip everything that is not a digit, drop the country code if present, check the rest is 11 digits starting with 01, and return one format (or None when invalid). The same thing you do before sending WhatsApp messages from n8n.'),
          ex: 'import re\n\ndef normalise_eg_mobile(raw: str) -> str | None:\n    digits = re.sub(r"\\D", "", raw)\n    digits = re.sub(r"^(?:0020|20)(?=1)", "0", digits)\n    return digits if re.fullmatch(r"01[0125]\\d{8}", digits) else None\n\nfor raw in ["+20 10 1234 5678", "00201112345678", "010-1234-5678", "1012345678", "0221234567", "phone?"]:\n    print(f"{raw!r:<22} -> {normalise_eg_mobile(raw)}")', run: 1 },
        { h: B('الأرقام الهندية والتواريخ', 'Arabic-Indic digits and dates'),
          p: B('`٠١٢٣٤٥٦٧٨٩` (والفارسية `۰۱۲...`) يجب أن تتحول إلى `0123...` قبل أي حساب: `str.maketrans` و`translate` تفعلان ذلك في سطر. والتواريخ: جرّب أكثر من نمط وحوّل الكل إلى ISO `YYYY-MM-DD`.', '`٠١٢٣٤٥٦٧٨٩` (and Persian `۰۱۲...`) must become `0123...` before any calculation: `str.maketrans` and `translate` do it in one line. For dates: try several patterns and turn them all into ISO `YYYY-MM-DD`.'),
          ex: 'import re\nDIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")\nprint("٠١٠١٢٣٤٥٦٧٨ - ٢٠٢٦/١٠/٠١".translate(DIGITS))\n\nDATES = [\n    (re.compile(r"(\\d{4})-(\\d{1,2})-(\\d{1,2})"), lambda m: (m[1], m[2], m[3])),\n    (re.compile(r"(\\d{1,2})/(\\d{1,2})/(\\d{4})"), lambda m: (m[3], m[2], m[1])),\n    (re.compile(r"(\\d{4})/(\\d{1,2})/(\\d{1,2})"), lambda m: (m[1], m[2], m[3])),\n]\n\ndef to_iso(text: str) -> str | None:\n    text = text.translate(DIGITS)\n    for pattern, parts in DATES:\n        m = pattern.fullmatch(text.strip())\n        if m:\n            y, mo, d = parts(m)\n            return f"{int(y):04}-{int(mo):02}-{int(d):02}"\n    return None\n\nfor d in ["2026-9-5", "05/09/2026", "٢٠٢٦/٠٩/٠٥", "Sept 5"]:\n    print(d, "->", to_iso(d))', run: 1 },
        { h: B('تطبيع النص العربي', 'Normalising Arabic text'),
          p: B('لكي يعمل البحث والمقارنة في العربي: احذف التشكيل (`[\\u064B-\\u0652]`) والتطويل (ـ)، ووحّد أشكال الألف (أ إ آ → ا)، والألف المقصورة (ى → ي)، والتاء المربوطة (ة → ه) حسب احتياجك. هكذا يصبح «مُحَمَّد» و«محمد» واحداً، و«القاهرة» و«القاهره» واحداً.', 'For Arabic search and comparison to work: remove diacritics (`[\\u064B-\\u0652]`) and tatweel (`ـ`), unify the alef forms (`أ إ آ → ا`), alef maqsura (`ى → ي`) and taa marbuta (`ة → ه`) as you need. Then `مُحَمَّد` equals `محمد` and `القاهرة` equals `القاهره`.'),
          ex: 'import re\nDIACRITICS = re.compile(r"[\\u064B-\\u0652\\u0670]")\n\ndef normalise_ar(text: str) -> str:\n    text = DIACRITICS.sub("", text)\n    text = text.replace("ـ", "")\n    text = re.sub("[إأآ]", "ا", text)\n    text = text.replace("ى", "ي").replace("ة", "ه")\n    return re.sub(r"\\s+", " ", text).strip()\n\nnames = ["مُحَمَّد  أحمد", "محمد احمد", "القاهرة", "القاهره", "مصطفــى"]\nfor n in names:\n    print(f"{n!r} -> {normalise_ar(n)!r}")\nprint(normalise_ar(names[0]) == normalise_ar(names[1]))', run: 1 }
      ],
      practice: [
        B('شغّل `normalise_eg_mobile` على 10 أشكال كتبتها أنت (منها 3 خاطئة).', 'Run `normalise_eg_mobile` on 10 forms you write yourself (3 of them invalid).'),
        B('حوّل سعراً مكتوباً بالأرقام الهندية ومعه «ج.م» إلى float.', 'Turn a price written in Arabic-Indic digits with `ج.م` into a float.'),
        B('نفّذ بحثاً في قائمة 10 أسماء عربية يجد «احمد» حتى لو كان مكتوباً «أَحْمَد».', 'Build a search over 10 Arabic names that finds `احمد` even when written `أَحْمَد`.'),
        B('أضف نمط تاريخ رابعاً (`5 Oct 2026`) لدالة `to_iso` بـ dict لأسماء الشهور.', 'Add a fourth date pattern (`5 Oct 2026`) to `to_iso` with a dict of month names.')
      ],
      code: [
        { u: B('سعر من أي شكل', 'A price from any format'), p: 'import re\nDIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩٫٬", "0123456789.,")\n\ndef parse_price(text: str) -> float | None:\n    text = text.translate(DIGITS)\n    m = re.search(r"\\d[\\d,]*(?:\\.\\d+)?", text)\n    return float(m.group().replace(",", "")) if m else None\n\nfor t in ["1,250.50 EGP", "١٬٢٥٠٫٥٠ ج.م", "EGP 99", "free"]:\n    print(t, "->", parse_price(t))', run: 1 }
      ],
      words: [
        { t: 'normalization', m: B('توحيد الأشكال المختلفة للقيمة نفسها في شكل واحد', 'turning different forms of the same value into one form'), ex: '+20 10… and 010… → 010…' },
        { t: 'diacritics', m: B('علامات التشكيل في العربي (فتحة وضمة وشدة…)', 'the Arabic vowel marks (fatha, damma, shadda…)'), ex: 'مُحَمَّد → محمد' },
        { t: 'str.translate', m: B('تستبدل حروفاً بحروف حسب جدول من maketrans', 'swaps characters using a table from maketrans'), ex: 's.translate(str.maketrans("٠١", "01"))' },
        { t: 'Arabic-Indic digits', m: B('الأرقام ٠١٢٣ المستخدمة في الكتابة العربية', 'the digits `٠١٢٣` used in Arabic script'), ex: '٢٠٢٦ → 2026' },
        { t: 'ISO date', m: B('شكل التاريخ العالمي YYYY-MM-DD', 'the international date format YYYY-MM-DD'), ex: '2026-10-01' },
        { t: 'lookahead', m: B('(?=...) يشترط شيئاً بعد التطابق بدون أن يأخذه', '(?=...) requires something after the match without taking it'), ex: '(?:20)(?=1)' }
      ],
      read: [{ lib: 'Built-in Types', what: B('اقرأ str.maketrans وstr.translate.', 'Read str.maketrans and str.translate.') }, { lib: 'Hsoub Wiki (docs in Arabic)', what: B('صفحة التعابير النمطية في Python بالعربي.', 'The Python regular expressions page in Arabic.') }],
      challenge: B('اكتب موديول `clean_ar.py` فيه `normalise_ar` و`normalise_eg_mobile` و`to_iso` و`parse_price` مع 20 assert، واستخدمه لتنظيف قائمة 15 عميلاً كتبها أشخاص مختلفون (أسماء بتشكيل، موبايلات بكل الأشكال، تواريخ بأرقام هندية).', 'Write a `clean_ar.py` module with `normalise_ar`, `normalise_eg_mobile`, `to_iso` and `parse_price` plus 20 asserts, and use it to clean a list of 15 customers typed by different people (names with diacritics, phones in every format, dates in Arabic digits).'),
      quiz: [
        { q: B('`"٤٥".translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))`:', '`"٤٥".translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789"))`:'), o: ['"45"', '45', '`"٤٥"`'], a: 0, why: B('نص بأرقام إنجليزية.', 'A string with Western digits.') },
        { q: B('لماذا نحذف التشكيل قبل المقارنة؟', 'Why remove diacritics before comparing?'), o: [B('حتى يصبح «مُحَمَّد» و«محمد» واحداً', 'so `مُحَمَّد` and `محمد` compare equal'), B('حتى يصغر الملف', 'to shrink the file'), B('Python لا تقرأ التشكيل', 'Python cannot read diacritics')], a: 0, why: B('الكلمة نفسها بأشكال مختلفة.', 'The same word in different forms.') },
        { q: B('`re.sub(r"\\D", "", "+20 (10) 12")`:', '`re.sub(r"\\D", "", "+20 (10) 12")`:'), o: ['"201012"', '"+201012"', '"20 10 12"'], a: 0, why: B('\\D = أي شيء ليس رقماً.', '\\D is any non-digit.') }
      ] },

    { title: B('تحليل نصوص شبه منظمة، ومتى لا تستخدم Regex', 'Parsing semi-structured text, and when not to use regex'),
      goal: B('تستخرج حقولاً من رسائل وفواتير ولوجات، وتتحقق من المدخلات، وتعرف أن JSON وCSV وHTML لها أدوات أفضل من Regex، وتتجنب الأنماط التي تتسبب في التعليق.', 'Extract fields from messages, invoices and logs, validate input, know that JSON, CSV and HTML have better tools than regex, and avoid patterns that hang.'),
      learn: [
        { h: B('رسائل بشكل ثابت', 'Messages with a fixed shape'),
          p: B('إيميلات الطلبات ورسائل البنك وإشعارات الشحن لها شكل ثابت. اكتب Regex بأسماء لكل حقل، وجرّبه على 5 أمثلة حقيقية على الأقل، واجعل الكود يقول بوضوح إذا لم تتطابق رسالة (لا يسكت). هذا بالضبط ما تفعله في n8n قبل أن تضع البيانات في شيت.', 'Order emails, bank messages and shipping notices have a fixed shape. Write a named-group pattern for each field, test it on at least 5 real examples, and make the code say clearly when a message does not match (never stay silent). This is exactly what you do in n8n before putting data in a sheet.'),
          ex: 'import re\nSMS = re.compile(r"(?:Purchase|Payment) of (?P<amount>[\\d,.]+) (?P<cur>[A-Z]{3}) at (?P<shop>.+?) on (?P<date>\\d{2}/\\d{2}/\\d{4})", re.I)\nmessages = [\n    "Purchase of 1,250.00 EGP at Nile Mart on 30/09/2026. Balance 3,400.",\n    "Payment of 89.99 USD at Cloud Host on 01/10/2026",\n    "Your OTP is 4412",\n]\nfor msg in messages:\n    m = SMS.search(msg)\n    print(m.groupdict() if m else f"no match: {msg!r}")', run: 1 },
        { h: B('التحقق من المدخلات', 'Validating input'),
          p: B('للتحقق استخدم `fullmatch` (لا search)، واجعل النمط دقيقاً على قدر الحاجة. الإيميل مثلاً: نمط بسيط للتحقق المبدئي يكفي، والتأكيد الحقيقي بإيميل تفعيل. لا تحاول كتابة Regex «كامل» لكل حالة في الدنيا.', 'For validation use `fullmatch` (not search) and keep the pattern exactly as strict as needed. For email, a simple pattern is enough as a first check; real confirmation comes from a verification email. Do not try to write the «perfect» regex for every case in the world.'),
          ex: 'import re\nRULES = {\n    "username": r"[a-z][a-z0-9_]{2,15}",\n    "postcode": r"\\d{5}",\n    "sku": r"[A-Z]{3}-\\d{4}",\n    "email": r"[^@\\s]+@[^@\\s]+\\.[a-z]{2,}",\n}\n\ndef valid(kind: str, value: str) -> bool:\n    return re.fullmatch(RULES[kind], value.strip(), re.I if kind == "email" else 0) is not None\n\nfor kind, value in [("username", "sara_88"), ("username", "8sara"), ("sku", "ABC-1234"), ("sku", "AB-12"), ("email", "a@b.co"), ("email", "a@b")]:\n    print(kind, value, valid(kind, value))', run: 1 },
        { h: B('متى لا تستخدم Regex', 'When not to use regex'),
          p: B('JSON → `json`، CSV → `csv` (الفواصل داخل علامات التنصيص ستُفسد أي Regex)، HTML → BeautifulSoup (أسبوع 16)، التواريخ → `datetime.strptime`، الـ URLs → `urllib.parse`. وانتبه للأنماط المتداخلة مثل `(a+)+$` على نص طويل: يمكن أن تستغرق دقائق (catastrophic backtracking).', 'JSON → `json`, CSV → `csv` (commas inside quotes break any regex), HTML → BeautifulSoup (week 16), dates → `datetime.strptime`, URLs → `urllib.parse`. And beware nested patterns like `(a+)+$` on long text: they can take minutes (catastrophic backtracking).'),
          ex: 'import csv, io, re\nfrom urllib.parse import urlparse, parse_qs\nline = \'1042,"Ahmed, Sara",1250\'\nprint(line.split(","))                       # wrong: 4 parts\nprint(next(csv.reader(io.StringIO(line))))  # right: 3 parts\nu = urlparse("https://shop.example.com/search?q=bag&page=2")\nprint(u.netloc, u.path, parse_qs(u.query))', run: 1 }
      ],
      practice: [
        B('اكتب Regex لإشعار شحن (رقم الشحنة، الحالة، التاريخ) وجرّبه على 5 رسائل كتبتها.', 'Write a pattern for a shipping notice (tracking number, status, date) and test it on 5 messages you write.'),
        B('أنشئ `valid()` لـ 5 أنواع مدخلات في عملك وجرّب لكل واحد حالة صحيحة وحالة خاطئة.', 'Make `valid()` for 5 input types from your work and try a valid and an invalid case for each.'),
        B('قسّم سطر CSV فيه فاصلة داخل علامات تنصيص بـ split وبـ csv ولاحظ الفرق.', 'Split a CSV line with a comma inside quotes using split and using csv, and see the difference.'),
        B('استخرج الدومين والـ query من 3 روابط بـ `urllib.parse` بدل Regex.', 'Get the domain and query of 3 links with `urllib.parse` instead of regex.')
      ],
      code: [
        { u: B('من إيميلات طلبات إلى جدول', 'From order emails to a table'), p: 'import re\nEMAIL = re.compile(r"""\nOrder\\s+\\#(?P<order>\\d+).*?\nName:\\s*(?P<name>[^\\n]+).*?\nPhone:\\s*(?P<phone>[+\\d\\s-]+).*?\nTotal:\\s*(?P<total>[\\d,.]+)\n""", re.S | re.X)\nbody = """Thanks for your order!\nOrder #5521\nName: Huda Kamal\nPhone: +20 100 222 3333\nItems: 3\nTotal: 1,480.00 EGP"""\nm = EMAIL.search(body)\nrow = m.groupdict()\nrow["total"] = float(row["total"].replace(",", ""))\nrow["phone"] = re.sub(r"\\D", "", row["phone"])\nprint(row)', run: 1 }
      ],
      words: [
        { t: 'semi-structured text', m: B('نص له شكل ثابت تقريباً لكنه ليس JSON أو CSV', 'text with a roughly fixed shape that is not JSON or CSV'), ex: 'bank SMS, order emails' },
        { t: 'validation', m: B('التأكد أن القيمة بالشكل الصحيح قبل أن تقبلها', 'checking a value has the right shape before accepting it'), ex: 're.fullmatch(r"\\d{5}", zip)' },
        { t: 'parser', m: B('أداة مخصصة تفهم صيغة معيّنة (json وcsv وHTML)', 'a dedicated tool that understands a format (json, csv, HTML)'), ex: 'csv.reader' },
        { t: 'urllib.parse', m: B('موديول تفكيك الروابط وبنائها', 'the module for splitting and building URLs'), ex: 'urlparse(url).netloc' },
        { t: 'catastrophic backtracking', m: B('نمط متداخل يستغرق وقتاً ضخماً على نصوص معيّنة', 'a nested pattern taking a huge time on certain text'), ex: '(a+)+$' },
        { t: 're.DOTALL', m: B('flag يجعل النقطة تلتقط السطر الجديد أيضاً (re.S)', 'a flag letting the dot match newlines too (re.S)'), ex: 're.search(p, body, re.S)' }
      ],
      read: [{ lib: 'Regular Expression HOWTO', what: B('اقرأ Common Problems.', 'Read Common Problems.') }, { lib: 'Real Python Tutorials', what: B('ابحث عن «regex python» واقرأ جزء «when to avoid».', 'Search for «regex python» and read the part on when to avoid it.') }],
      challenge: B('اكتب `parse_orders.py`: ملف نصي فيه 10 إيميلات طلبات متلاصقة (بينها سطر `---`). استخرج لكل إيميل dict (رقم الطلب والاسم والموبايل الموحّد والإجمالي والمنتجات)، واكتبها في `orders.json`، واطبع بوضوح أي إيميل لم يتطابق.', 'Write `parse_orders.py`: a text file with 10 order emails one after another (separated by `---`). Turn each email into a dict (order number, name, normalised mobile, total and products), write them to `orders.json`, and clearly print any email that did not match.'),
      quiz: [
        { q: B('ملف CSV فيه فواصل داخل علامات تنصيص، الأفضل:', 'A CSV with commas inside quotes; best tool:'), o: [B('موديول csv', 'the csv module'), B('split(",")', 'split(",")'), B('Regex', 'a regex')], a: 0, why: B('csv يفهم علامات التنصيص.', 'csv understands quoting.') },
        { q: B('`re.S` (DOTALL) تفعل:', '`re.S` (DOTALL):'), o: [B('النقطة تلتقط السطر الجديد', 'lets the dot match newlines'), B('بدون تمييز حالة الأحرف', 'ignores case'), B('مسافات في النمط', 'allows spaces in the pattern')], a: 0, why: B('مفيد لنص من عدة سطور.', 'Useful for multi-line text.') },
        { q: B('للتحقق أن الرمز البريدي 5 أرقام بالضبط:', 'To check a postcode is exactly 5 digits:'), o: ['re.fullmatch(r"\\d{5}", s)', 're.search(r"\\d{5}", s)', 're.findall(r"\\d", s)'], a: 0, why: B('search ستقبل "123456".', 'search would accept "123456".') }
      ] },

    { title: B('مراجعة ومشروع واختبار الأسبوع', 'Review, project and weekly test'),
      goal: B('تنظّف بيانات عملاء شبيهة بالحقيقية من نص غير مرتب إلى بيانات جاهزة، وتجتاز الاختبار.', 'Clean realistic customer data from a messy dump into ready data, and pass the test.'),
      review: [
        B('search وfindall وfullmatch، و\\d \\w \\s . والكميات والمراسي.', 'search, findall and fullmatch, \\d \\w \\s ., quantities and anchors.'),
        B('الـ groups بالأرقام والأسماء، وfinditer، و|، والكسول.', 'Numbered and named groups, finditer, | and lazy quantities.'),
        B('re.sub بـ backreferences ودوال، وsplit، والـ flags، وcompile.', 're.sub with backreferences and functions, split, flags and compile.'),
        B('توحيد الموبايلات والتواريخ والأسعار، وتطبيع العربي والأرقام الهندية.', 'Normalising phones, dates and prices, and Arabic text and digits.'),
        B('النصوص شبه المنظمة، والتحقق، ومتى تستخدم parser بدل Regex.', 'Semi-structured text, validation, and when to use a parser instead of regex.')
      ],
      project: B('**منظّف بيانات العملاء** (`customer_cleaner/`): عندك ملف `raw_customers.txt` (أنشئه بسكربت أو بيدك) فيه 30 عميلاً مكتوبين بأشكال مختلفة جداً (أسماء بتشكيل، موبايلات بكل الصيغ وأرقام هندية، إيميلات بحروف كبيرة ومسافات، تواريخ تسجيل بـ 3 صيغ، مدن مكتوبة «القاهره» و«القاهرة» و«cairo»). الأداة تُخرج `customers_clean.csv` (utf-8-sig) و`rejected.txt` بالسطور التي فيها شيء غير صالح وسببه، وتطبع ملخصاً: كم عميلاً سليماً، وكم رقماً أُصلح، والمكرر بعد التطبيع. استخدم موديول `clean_ar.py` الخاص بك واختباراته.', '**The customer data cleaner** (`customer_cleaner/`): you have `raw_customers.txt` (made by a script or by hand) with 30 customers written very differently (names with diacritics, phones in every format and Arabic digits, emails with capitals and spaces, sign-up dates in 3 formats, cities written `القاهره`, `القاهرة` and `cairo`). The tool writes `customers_clean.csv` (utf-8-sig) and `rejected.txt` with the lines that had something invalid and why, and prints a summary: how many customers are clean, how many numbers were fixed, and the duplicates after normalising. Use your `clean_ar.py` module and its tests.'),
      test: [
        { q: B('`re.findall(r"[aeiou]", "regex")`:', '`re.findall(r"[aeiou]", "regex")`:'), o: ['["e", "e"]', '["r", "g", "x"]', '"ee"'], a: 0, why: B('حرف من المجموعة كل مرة.', 'One character from the set each time.') },
        { q: B('`\\d{2,3}` على "12345" بـ findall:', '`\\d{2,3}` on "12345" with findall:'), o: ['["123", "45"]', '["12", "34"]', '["12345"]'], a: 0, why: B('جشعة: تأخذ 3 أولاً.', 'Greedy: takes 3 first.') },
        { q: B('`^` في أول النمط معناها:', '`^` at the start of a pattern means:'), o: [B('أول النص', 'the start of the text'), B('ليس', 'not'), B('أس', 'a power')], a: 0, why: B('داخل [] فقط معناها «ليس».', 'Only inside [] does it mean «not».') },
        { q: B('`re.search(r"x", "abc")`:', '`re.search(r"x", "abc")`:'), o: ['None', '""', B('خطأ', 'an error')], a: 0, why: B('لا يوجد تطابق.', 'No match.') },
        { q: B('`m.groupdict()` تُرجع:', '`m.groupdict()` returns:'), o: [B('dict بالـ groups التي لها أسماء', 'a dict of the named groups'), B('قائمة', 'a list'), B('نص', 'a string')], a: 0, why: B('اسم → قيمة.', 'name → value.') },
        { q: B('`re.sub(r"a+", "a", "caaat")`:', '`re.sub(r"a+", "a", "caaat")`:'), o: ['"cat"', '"caaat"', '"ct"'], a: 0, why: B('كل حروف a المتتالية أصبحت واحدة.', 'The run of a became one.') },
        { q: B('لكي تطابق «Error» و«ERROR» و«error»:', 'To match «Error», «ERROR» and «error»:'), o: ['re.I', 're.M', 're.X'], a: 0, why: B('IGNORECASE.', 'IGNORECASE.') },
        { q: B('`"آمال".replace("آ", "ا")` مثال على:', '`"آمال".replace("آ", "ا")` is an example of:'), o: [B('تطبيع العربي', 'Arabic normalisation'), B('تشفير', 'encryption'), B('ترجمة', 'translation')], a: 0, why: B('توحيد أشكال الألف.', 'Unifying alef forms.') },
        { q: B('`r"\\bcat\\b"` على "concat cat":', '`r"\\bcat\\b"` on "concat cat":'), o: [B('تلتقط cat الثانية فقط', 'matches only the second cat'), B('الاثنتين', 'both'), B('ولا صلاحية', 'neither')], a: 0, why: B('\\b حدود كلمة.', '\\b is a word boundary.') },
        { q: B('`(?P<id>\\d+)` الـ id هي:', 'In `(?P<id>\\d+)` id is:'), o: [B('اسم الـ group', 'the group’s name'), B('متغير Python', 'a Python variable'), B('flag', 'a flag')], a: 0, why: B('named group.', 'A named group.') },
        { q: B('أنسب أداة لاستخراج بيانات من HTML:', 'The best tool to extract data from HTML:'), o: ['BeautifulSoup', 'Regex', 'split'], a: 0, why: B('parser مخصوص.', 'A dedicated parser.') },
        { q: B('`re.split(r"\\s*,\\s*", "a , b,c")`:', '`re.split(r"\\s*,\\s*", "a , b,c")`:'), o: ['["a", "b", "c"]', '["a ", " b", "c"]', '["a,b,c"]'], a: 0, why: B('حُذفت المسافات حول الفاصلة.', 'The spaces around commas are gone.') }
      ] }
  ]
};
