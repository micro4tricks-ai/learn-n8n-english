// n8n week 10 — Regex and cleaning text.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('Regex وتنظيف النصوص', 'Regex and cleaning text'),
  goal: B('تستخدم الـ regex لكي تستخرج أرقاماً وإيميلات وتواريخ من نص حر، وتتحقق من المدخلات، وتنظّف وتوحّد النصوص (عربية وإنجليزية)، وتقسّم رسائل طويلة إلى بيانات منظمة.',
          'Use regex to extract numbers, emails and dates from free text, validate input, clean and standardise text (Arabic and English), and split long messages into structured data.'),
  days: [
    { title: B('أساسيات الـ regex', 'Regex basics'),
      goal: B('تقرأ وتكتب patterns بسيطة: فئات الحروف والتكرار والبداية والنهاية.', 'Read and write simple patterns: character classes, repetition, start and end.'),
      learn: [
        { h: B('الحروف الخاصة', 'Special characters'),
          p: B('`\\d` رقم، `\\w` حرف أو رقم أو _، `\\s` مسافة، `.` أي حرف، `[abc]` واحد منها، `[^abc]` أي شيء غيرها. وإذا أردت نقطة حقيقية: `\\.`.', '`\\d` a digit, `\\w` a letter, digit or _, `\\s` a space, `.` any character, `[abc]` one of them, `[^abc]` anything else. For a real dot: `\\.`.'),
          ex: '\\d\\d\\d     → "123"\n[A-Z]\\w+   → "Invoice"\n\\.pdf$      → ends with .pdf' },
        { h: B('التكرار', 'Repetition'),
          p: B('`+` مرة أو أكثر، `*` صفر أو أكثر، `?` اختياري، `{3}` 3 بالضبط، `{2,4}` من 2 إلى 4.', '`+` one or more, `*` zero or more, `?` optional, `{3}` exactly 3, `{2,4}` from 2 to 4.'),
          ex: '\\d{4}-\\d{2}-\\d{2}   → "2026-09-28"\ncolou?r              → "color" or "colour"' },
        { h: B('البداية والنهاية والـ flags', 'Anchors and flags'),
          p: B('`^` أول النص، `$` آخره. والـ flags: `i` لا يفرّق بين كبير/صغير، `g` كل النتائج وليس أول واحدة، `m` كل سطر وحده.', '`^` the start of the text, `$` the end. Flags: `i` ignore case, `g` all matches not just the first, `m` each line separately.'),
          ex: '/^INV-\\d+$/i   → the whole text must be an invoice code' }
      ],
      practice: [
        B('اكتب 5 patterns وجرّبها في regex101: رقم فاتورة، سنة، رمز بريدي، امتداد ملف، ساعة.', 'Write 5 patterns and try them in regex101: an invoice number, a year, a postcode, a file extension, a time.'),
        B('اشرح كل pattern بالإنجليزية جزءاً جزءاً.', 'Explain each pattern in English piece by piece.'),
        B('جرّب نفس الـ pattern مع flag i ومن غيره.', 'Try the same pattern with and without the i flag.'),
        B('حل أول 5 دروس في RegexOne.', 'Complete the first 5 lessons of RegexOne.')
      ],
      words: ['quantifier', 'flag',
        { t: 'character class', m: B('مجموعة حروف بين [ ] أو اختصار مثل \\d', 'a set of characters in [ ] or a shortcut like \\d'), ex: '[0-9], \\d, \\w' },
        { t: 'anchor (^ $)', m: B('علامات أول وآخر النص', 'marks for the start and end of text'), ex: '^start … end$' },
        { t: 'escape (\\)', m: B('شرطة مائلة تجعل الحرف الخاص عادياً', 'a backslash that makes a special character literal'), ex: '\\. matches a real dot' }],
      read: ['lib:RegexOne', 'lib:regex101', { t: B('وحدة مشتركة: التعبيرات النمطية', 'Shared module: Regular expressions'), url: 'modules.html#regex', what: B('شرح الموضوع في مكان واحد: أمثلة وأخطاء شائعة وتمارين محلولة.', 'The topic in one place: examples, common mistakes and solved tasks.') }],
      challenge: B('أنشئ «regex cheat sheet» شخصياً بـ 15 pattern تستخدمها، كل واحد مع مثال يطابق ومثال لا يطابق.', 'Make a personal regex cheat sheet of 15 patterns you use, each with a matching and a non-matching example.'),
      quiz: [
        { q: B('`\\d+` يطابق:', '`\\d+` matches:'), o: [B('رقم واحد أو أكثر', 'one or more digits'), B('حروف', 'letters'), B('مسافة', 'a space')], a: 0, why: B('\\d رقم، و+ مرة أو أكثر.', '\\d a digit, + one or more.') },
        { q: B('للحصول على نقطة حقيقية:', 'For a literal dot:'), o: ['\\.', '.', '*'], a: 0, why: B('. وحدها أي حرف.', '. alone is any character.') },
        { q: B('flag i معناه:', 'The i flag means:'), o: [B('لا يفرّق بين كبير وصغير', 'ignore case'), B('كل النتائج', 'all matches'), B('كل سطر', 'each line')], a: 0, why: B('case-insensitive.', 'case-insensitive.') }
      ] },

    { title: B('الاستخراج بالـ regex', 'Extracting with regex'),
      goal: B('تستخرج أجزاء معينة من نص بـ capture groups، وكل النتائج بـ g.', 'Pull specific parts out of text with capture groups, and every match with g.'),
      learn: [
        { h: B('capture groups', 'Capture groups'),
          p: B('الأقواس ( ) تلتقط جزءاً: `/Invoice #(\\d+) for (\\d+) EGP/` يستخرج الرقم والمبلغ. في JavaScript: `text.match(re)` يرجع [كامل، جزء1، جزء2].', 'Parentheses ( ) capture a part: `/Invoice #(\\d+) for (\\d+) EGP/` pulls out the number and the amount. In JavaScript: `text.match(re)` returns [full, part1, part2].'),
          ex: '{{ $json.subject.match(/#(\\d+)/)?.[1] }}   → "1042"' },
        { h: B('named groups', 'Named groups'),
          p: B('`(?<amount>\\d+)` يعطي الجزء اسماً: `m.groups.amount`. أوضح عندما تكون الأجزاء كثيرة.', '`(?<amount>\\d+)` names the part: `m.groups.amount`. Clearer when there are many parts.'),
          ex: 'const m = text.match(/(?<day>\\d{2})\\/(?<month>\\d{2})\\/(?<year>\\d{4})/);\nm.groups.year // "2026"' },
        { h: B('كل النتائج', 'All matches'),
          p: B('`text.match(/\\d+/g)` يرجع كل الأرقام في array. وإذا احتجت إلى الـ groups لكل نتيجة: `[...text.matchAll(re)]`.', '`text.match(/\\d+/g)` returns every number in an array. If you need the groups for each match: `[...text.matchAll(re)]`.'),
          ex: '"Order 12 and 15".match(/\\d+/g)  → ["12", "15"]' }
      ],
      practice: [
        B('استخرج رقم الطلب والمبلغ من 5 subjects إيميل.', 'Extract the order number and amount from 5 email subjects.'),
        B('استخرج كل الإيميلات من نص طويل بـ g.', 'Extract every email from a long text with g.'),
        B('استخدم named groups لتاريخ بصيغة dd/MM/yyyy.', 'Use named groups for a dd/MM/yyyy date.'),
        B('احمِ الاستخراج بـ ?. تحسباً لعدم وجود match.', 'Guard the extraction with ?. in case there\'s no match.')
      ],
      words: ['capture group',
        { t: 'named group', m: B('capture group له اسم (?<name>…)', 'a capture group with a name (?<name>…)'), ex: 'm.groups.amount' },
        { t: 'match()', m: B('يخرج النتيجة أو null', 'returns the match or null'), ex: 'text.match(/\\d+/)' },
        { t: 'matchAll()', m: B('يرجع كل النتائج مع الـ groups', 'returns every match with its groups'), ex: '[...text.matchAll(re)]' },
        { t: 'global flag (g)', m: B('flag يحضر كل النتائج', 'a flag that returns all matches'), ex: '/\\d+/g' }],
      read: ['lib:MDN: Regular expressions'],
      challenge: B('أنشئ «order email parser»: إيميلات بصيغ مختلفة، وتستخرج (رقم الطلب، المبلغ، العملة، التاريخ) لكل واحد وتضعها في Sheet، وما فشل يُعلَّم.', 'Build an "order email parser": emails in different formats, extracting order number, amount, currency and date for each into a sheet, flagging those that fail.'),
      quiz: [
        { q: B('`"#1042".match(/#(\\d+)/)[1]` =', '`"#1042".match(/#(\\d+)/)[1]` ='), o: ['"1042"', '"#1042"', 'null'], a: 0, why: B('[1] = الـ group الأول.', '[1] = the first group.') },
        { q: B('كل الأرقام في نص:', 'All the numbers in a text:'), o: ['text.match(/\\d+/g)', 'text.match(/\\d+/)', 'text.split()'], a: 0, why: B('g = الكل.', 'g = all.') },
        { q: B('إذا لم يوجد match، فإن `match()` يرجع:', 'With no match, `match()` returns:'), o: ['null', '[]', '""'], a: 0, why: B('لذلك يلزم ?.', 'So use ?.') }
      ] },

    { title: B('التنظيف والاستبدال', 'Cleaning and replacing'),
      goal: B('تنظّف النصوص: مسافات زائدة، رموز، إيموجي، تشكيل عربي، وتنشئ slug.', 'Clean text: extra spaces, symbols, emoji, Arabic diacritics — and make slugs.'),
      learn: [
        { h: B('replace بالـ regex', 'replace with regex'),
          p: B('`text.replace(/\\s+/g, " ").trim()` يجعل أي مسافات متكررة مسافة واحدة. و`replace(/[^\\d]/g, "")` يبقي الأرقام فقط (لأرقام الهاتف).', '`text.replace(/\\s+/g, " ").trim()` turns repeated spaces into one. `replace(/[^\\d]/g, "")` keeps only digits (for phone numbers).'),
          ex: '"  Ali   Hassan  " → "Ali Hassan"\n"+20 (100) 123-4567" → "201001234567"' },
        { h: B('العربي', 'Arabic text'),
          p: B('أزل التشكيل: `replace(/[\\u064B-\\u0652]/g, "")`. ووحّد الألف: `replace(/[أإآ]/g, "ا")`. والتاء المربوطة والياء حسب حاجتك. وهذا مهم في البحث والمقارنة.', 'Remove diacritics: `replace(/[\\u064B-\\u0652]/g, "")`. Unify alef forms: `replace(/[أإآ]/g, "ا")`. Handle taa marbuta and yaa as needed. This matters for searching and comparing.'),
          ex: '"مُحَمَّد" → "محمد"\n"أحمد" → "احمد"' },
        { h: B('slug', 'Slugs'),
          p: B('slug = نص صالح للـ URL أو اسم ملف: حروف صغيرة، وشرطة بدل المسافة، ومن غير رموز.', 'A slug = text that is safe for a URL or file name: lowercase, hyphens instead of spaces, no symbols.'),
          ex: '{{ $json.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }}\n"Hello World!" → "hello-world"' }
      ],
      practice: [
        B('نظّف 5 أسماء فيها مسافات ورموز زائدة.', 'Clean 5 names that contain extra spaces and symbols.'),
        B('وحّد 5 أرقام هاتف مصرية في صيغة واحدة.', 'Standardise 5 Egyptian phone numbers into one format.'),
        B('أزل التشكيل ووحّد الألف في 5 كلمات عربية.', 'Remove diacritics and unify alef in 5 Arabic words.'),
        B('أنشئ slug لـ 5 عناوين.', 'Make slugs for 5 titles.')
      ],
      words: [
        { t: 'replace() with regex', m: B('استبدال كل ما يطابق الـ pattern', 'replace everything that matches the pattern'), ex: 'text.replace(/\\s+/g, " ")' },
        { t: 'whitespace collapse', m: B('تحويل المسافات المتكررة إلى مسافة واحدة', 'turning repeated spaces into a single space'), ex: '"a   b" → "a b"' },
        { t: 'diacritics (tashkeel)', m: B('علامات التشكيل فوق وتحت الحروف', 'marks above and below letters'), ex: 'مُحَمَّد → محمد' },
        { t: 'Unicode range', m: B('نطاق أكواد حروف في الـ regex', 'a range of character codes in a regex'), ex: '[\\u0600-\\u06FF] = Arabic letters' },
        { t: 'slug', m: B('نص صالح للـ URL: صغير ومع شرطات', 'URL-safe text: lowercase with hyphens'), ex: 'hello-world' }],
      read: ['lib:Regular-Expressions.info', 'lib:موسوعة حسوب: JavaScript'],
      challenge: B('أنشئ «text normalizer» sub-workflow: يأخذ نصاً ولغة، ويرجع نسخة نظيفة للعرض ونسخة موحّدة للبحث (من غير تشكيل، ألف موحّدة، حروف صغيرة).', 'Build a "text normaliser" sub-workflow: it takes text and a language, and returns a clean display version plus a normalised search version (no diacritics, unified alef, lowercase).'),
      quiz: [
        { q: B('`"a   b".replace(/\\s+/g, " ")` =', '`"a   b".replace(/\\s+/g, " ")` ='), o: ['"a b"', '"ab"', '"a   b"'], a: 0, why: B('مسافات كثيرة ← واحدة.', 'Many spaces → one.') },
        { q: B('تبقي الأرقام فقط:', 'Keep only digits:'), o: ['replace(/[^\\d]/g, "")', 'replace(/\\d/g, "")', 'trim()'], a: 0, why: B('^ داخل [ ] = ليس.', '^ inside [ ] = not.') },
        { q: B('لماذا تزيل التشكيل قبل البحث؟', 'Why remove diacritics before searching?'), o: [B('لكي يتطابق `محمد` و`مُحَمَّد`', 'so `محمد` and `مُحَمَّد` match'), B('للشكل', 'for looks'), B('إجباري', 'required')], a: 0, why: B('normalization.', 'normalisation.') }
      ] },

    { title: B('التحقق بالـ regex', 'Validating with regex'),
      goal: B('تتحقق من الإيميلات وأرقام الهاتف والأكواد بـ regex وtest، وتعرف حدود الـ regex.', 'Validate emails, phones and codes with regex and test, and know regex\'s limits.'),
      learn: [
        { h: B('test()', 'test()'),
          p: B('`/^pattern$/.test(text)` يرجع true أو false. يجب استخدام ^ و$ لكي يطابق النص كله وليس جزءاً منه.', '`/^pattern$/.test(text)` returns true or false. You need ^ and $ so it matches the whole text, not just part of it.'),
          ex: '/^01[0125]\\d{8}$/.test("01012345678") → true (Egyptian mobile)' },
        { h: B('\\b وgreedy/lazy', '\\b and greedy/lazy'),
          p: B('`\\b` حدود كلمة: `/\\bcat\\b/` لن يطابق «category». و`.*` greedy يأخذ أكثر ما يمكن، و`.*?` lazy يأخذ أقل ما يمكن.', '`\\b` is a word boundary: `/\\bcat\\b/` won\'t match "category". `.*` is greedy and takes as much as possible; `.*?` is lazy and takes as little as possible.'),
          ex: '"<b>a</b><b>b</b>".match(/<b>.*?<\\/b>/)[0] → "<b>a</b>"' },
        { h: B('لا تستخدم regex لكل شيء', 'Don\'t use regex for everything'),
          p: B('للإيميل: n8n فيه `.isEmail()`. للـ HTML: HTML node وليس regex. للـ JSON: JSON.parse. الـ regex للأنماط البسيطة والمحددة.', 'For email, n8n has `.isEmail()`. For HTML use the HTML node, not regex. For JSON use JSON.parse. Regex is for simple, specific patterns.'),
          ex: 'HTML → HTML node (CSS selectors), not regex' }
      ],
      practice: [
        B('اكتب validators لـ: هاتف محمول مصري، رمز بريدي 5 أرقام، رقم فاتورة INV-2026-0001.', 'Write validators for an Egyptian mobile, a 5-digit postcode, and an invoice number like INV-2026-0001.'),
        B('جرّب كل واحد على 3 قيم صحيحة و3 خاطئة.', 'Test each on 3 valid and 3 invalid values.'),
        B('جرّب \\b على كلمة داخل كلمات أخرى.', 'Try \\b on a word inside other words.'),
        B('قارن greedy وlazy على نص HTML صغير.', 'Compare greedy and lazy on a small HTML string.')
      ],
      words: [
        { t: 'test()', m: B('يرجع true إذا كان النص يطابق الـ pattern', 'returns true if the text matches the pattern'), ex: '/^\\d+$/.test("42")' },
        { t: 'word boundary (\\b)', m: B('حدود كلمة في الـ regex', 'a word edge in a regex'), ex: '\\bcat\\b' },
        { t: 'greedy vs lazy', m: B('يأخذ أكثر ما يمكن مقابل أقل ما يمكن', 'takes as much as possible vs. as little as possible'), ex: '.* vs .*?' },
        { t: 'full match', m: B('الـ pattern يطابق النص كله بـ ^ و$', 'the pattern matches the whole text with ^ and $'), ex: '/^INV-\\d+$/' },
        { t: 'isEmail()', m: B('دالة n8n للتحقق من الإيميل', 'n8n\'s email validation function'), ex: '{{ $json.email.isEmail() }}' }],
      read: ['lib:regex101', 'lib:Python Regex HOWTO'],
      challenge: B('أنشئ «form validator» لفورم تسجيل: اسم (حروف فقط)، هاتف محمول مصري، إيميل (isEmail)، كود خصم اختياري بصيغة معيّنة، ورد برسالة لكل حقل خاطئ.', 'Build a "form validator" for a sign-up form: a name (letters only), an Egyptian mobile, an email (isEmail), an optional discount code in a set format, replying with a message for each bad field.'),
      quiz: [
        { q: B('لماذا ^ و$ في validator؟', 'Why ^ and $ in a validator?'), o: [B('لكي يتطابق النص كله', 'so the whole text must match'), B('للسرعة', 'for speed'), B('غير مهمين', 'they don\'t matter')], a: 0, why: B('من غيرهما يكفي تطابق جزء.', 'Without them, a part is enough.') },
        { q: B('`.*?` اسمه:', '`.*?` is:'), o: ['lazy', 'greedy', 'a group'], a: 0, why: B('أقل ما يمكن.', 'As little as possible.') },
        { q: B('لقراءة HTML استخدم:', 'To read HTML use:'), o: ['HTML node', 'a big regex', 'Wait'], a: 0, why: B('CSS selectors.', 'CSS selectors.') }
      ] },

    { title: B('معالجة النصوص في n8n', 'Text processing in n8n'),
      goal: B('تقسّم نصاً طويلاً إلى items، وتصنّف الرسائل بالكلمات، وتبني نصوصاً من قوالب.', 'Split long text into items, classify messages by keywords, and build text from templates.'),
      learn: [
        { h: B('من نص إلى items', 'From text to items'),
          p: B('رسالة فيها سطر لكل طلب؟ `text.split("\\n")` ← filter للأسطر الفارغة ← map إلى items. أو Split Out بعد أن تنشئ array.', 'A message with one order per line? `text.split("\\n")` → filter empty lines → map to items. Or Split Out after building an array.'),
          ex: 'return $json.text.split("\\n").map(l => l.trim()).filter(Boolean).map(line => ({ json: { line } }));' },
        { h: B('التصنيف بالكلمات', 'Keyword classification'),
          p: B('قبل الـ AI: Switch بـ regex على الكلمات: (refund|استرداد) ← Refunds، (invoice|فاتورة) ← Billing. سريع ومجاني ومضمون للحالات الواضحة.', 'Before AI: a Switch with regex on keywords: `(refund|استرداد)` → Refunds, `(invoice|فاتورة)` → Billing. Fast, free and reliable for clear cases.'),
          ex: 'Switch rule: {{ /(refund|استرداد)/i.test($json.text) }}' },
        { h: B('قوالب النصوص', 'Text templates'),
          p: B('اجعل القوالب في مكان واحد (Sheet أو node Settings) بـ placeholders مثل {name}، واستبدلها بـ replace. ويعدّل العميل الرسالة من غير أن يلمس الـ workflow.', 'Keep templates in one place (a sheet or a Settings node) with placeholders such as {name}, and fill them with replace. The client edits the message without touching the workflow.'),
          ex: 'template.replace("{name}", $json.name).replace("{amount}", $json.amount)' }
      ],
      practice: [
        B('حوّل رسالة Telegram فيها 5 طلبات (سطر لكل طلب) إلى 5 items.', 'Turn a Telegram message with 5 orders (one per line) into 5 items.'),
        B('صنّف 10 رسائل بـ Switch بكلمات عربية وإنجليزية.', 'Classify 10 messages with a keyword Switch, in Arabic and English.'),
        B('أنشئ قالب رسالة في Sheet واملأه بالبيانات.', 'Store a message template in a sheet and fill it with data.'),
        B('نظّف نصوص الرسائل قبل التصنيف (مسافات، تشكيل).', 'Clean message text before classifying (spaces, diacritics).')
      ],
      words: [
        { t: 'line break (\\n)', m: B('علامة سطر جديد في النص', 'the new-line character in text'), ex: 'text.split("\\n")' },
        { t: 'keyword routing', m: B('توجيه الرسالة حسب كلمات فيها', 'routing a message by the words in it'), ex: '(refund|استرداد) → Refunds' },
        { t: 'placeholder', m: B('مكان في القالب يُملأ بقيمة', 'a spot in a template that gets filled with a value'), ex: 'Hello {name}' },
        { t: 'filter(Boolean)', m: B('يزيل القيم الفارغة من array', 'removes empty values from an array'), ex: '["a","",null].filter(Boolean)' },
        { t: 'text parsing', m: B('تحويل نص حر إلى بيانات منظمة', 'turning free text into structured data'), ex: '"2 x Pizza" → { qty: 2, item: "Pizza" }' }],
      read: ['lib:Automate the Boring Stuff with Python', 'lib:n8n Docs: Splitting with conditionals'],
      challenge: B('أنشئ «WhatsApp/Telegram order taker»: العميل يرسل طلبه نصاً حراً («2 بيتزا، 1 كولا»)، والـ workflow يحوّله إلى items بكمية وصنف، ويحسب السعر من Sheet، ويرد بملخص.', 'Build a "Telegram order taker": the customer sends an order as free text ("2 pizza, 1 cola"); the workflow turns it into items with quantity and product, prices it from a sheet, and replies with a summary.'),
      quiz: [
        { q: B('تقسّم نصاً إلى أسطر:', 'Split text into lines:'), o: ['text.split("\\n")', 'text.join()', 'text.lines'], a: 0, why: B('\\n سطر جديد.', '\\n is a new line.') },
        { q: B('للحالات الواضحة، التصنيف بالكلمات:', 'For clear cases, keyword classification is:'), o: [B('سريع ومجاني ومضمون', 'fast, free and reliable'), B('أسوأ من AI دائماً', 'always worse than AI'), B('مستحيل', 'impossible')], a: 0, why: B('ابدأ به.', 'Start with it.') },
        { q: B('لماذا القوالب في Sheet؟', 'Why keep templates in a sheet?'), o: [B('يعدّلها العميل من غير الـ workflow', 'the client edits them without the workflow'), B('للأمان', 'security'), B('أسرع', 'faster')], a: 0, why: B('فصل المحتوى عن المنطق.', 'Separates content from logic.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 11 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 11 opens when you score 70% or more.'),
      review: [
        B('\\d \\w \\s . [ ] + * ? {n} ^ $ والـ flags.', '\\d \\w \\s . [ ] + * ? {n} ^ $ and flags.'),
        B('capture groups وnamed groups وmatch/matchAll وg.', 'Capture groups, named groups, match/matchAll and g.'),
        B('replace للتنظيف، والعربية، والـ slug.', 'replace for cleaning, Arabic text, and slugs.'),
        B('test() بـ ^$ و\\b وgreedy/lazy، ولا تستخدم regex لكل شيء.', 'test() with ^$, \\b and greedy/lazy — and don\'t use regex for everything.'),
        B('نص ← items، والتصنيف بالكلمات، والقوالب.', 'Text → items, keyword classification and templates.')
      ],
      project: B('ابنِ «inbox classifier» بالعربية والإنجليزية: إيميلات أو رسائل Telegram تُنظَّف، وتُصنَّف بالكلمات (billing، refunds، support، spam)، ويُستخرج منها رقم الطلب والمبلغ ورقم الهاتف إن وُجدت، وتُسجَّل في Sheet، ويُرسل رد تلقائي من قالب مناسب لكل نوع. وملف اختبار فيه 20 رسالة ونتيجتها المتوقعة.',
                 'Build an "inbox classifier" for Arabic and English: emails or Telegram messages are cleaned, classified by keywords (billing, refunds, support, spam), have the order number, amount and phone extracted when present, get logged in a sheet, and receive an automatic reply from the right template. Include a test file of 20 messages with their expected results.'),
      test: [
        { q: B('`\\w` يطابق:', '`\\w` matches:'), o: [B('حرف أو رقم أو _', 'a letter, digit or _'), B('مسافة', 'a space'), B('نقطة', 'a dot')], a: 0, why: B('word character.', 'a word character.') },
        { q: B('`\\d{4}` يطابق:', '`\\d{4}` matches:'), o: [B('4 أرقام', '4 digits'), B('رقم 4', 'the digit 4'), B('4 حروف', '4 letters')], a: 0, why: B('{4} بالضبط.', '{4} exactly.') },
        { q: B('`?` بعد حرف معناها:', '`?` after a character means:'), o: [B('اختياري', 'optional'), B('سؤال', 'a question'), B('كثير', 'many')], a: 0, why: B('صفر أو مرة.', 'zero or one.') },
        { q: B('الأقواس ( ) في regex:', 'Parentheses ( ) in a regex:'), o: ['capture a group', 'are ignored', 'mean optional'], a: 0, why: B('تلتقط جزءاً.', 'They capture a part.') },
        { q: B('`m.groups.year` يعمل مع:', '`m.groups.year` works with:'), o: ['(?<year>\\d{4})', '(\\d{4})', '[year]'], a: 0, why: B('named group.', 'a named group.') },
        { q: B('كل الإيميلات في نص:', 'Every email in a text:'), o: [B('match مع flag g', 'match with the g flag'), B('match من غير g', 'match without g'), B('split', 'split')], a: 0, why: B('g = الكل.', 'g = all.') },
        { q: B('تزيل التشكيل العربي بـ:', 'Remove Arabic diacritics with:'), o: ['replace(/[\\u064B-\\u0652]/g, "")', 'trim()', 'toLowerCase()'], a: 0, why: B('نطاق التشكيل.', 'The diacritics range.') },
        { q: B('slug لـ "Hello World!":', 'The slug for "Hello World!":'), o: ['hello-world', 'Hello World!', 'HELLO_WORLD!'], a: 0, why: B('صغير وشرطات.', 'Lowercase with hyphens.') },
        { q: B('`/\\bcat\\b/` مع "category":', '`/\\bcat\\b/` against "category":'), o: [B('لا يطابق', 'no match'), B('يطابق', 'matches'), B('خطأ', 'error')], a: 0, why: B('حدود كلمة.', 'Word boundary.') },
        { q: B('validator من غير ^ و$:', 'A validator without ^ and $:'), o: [B('قد يقبل نصاً فيه جزء صحيح فقط', 'may accept text that is only partly valid'), B('أدق', 'is stricter'), B('نفس الشيء', 'is the same')], a: 0, why: B('يلزم full match.', 'Needs a full match.') },
        { q: B('الأسهل للإيميل في n8n:', 'For email validation in n8n the easiest is:'), o: ['.isEmail()', 'a 200-character regex', 'Wait'], a: 0, why: B('جاهزة.', 'Built in.') },
        { q: B('`["a","",null].filter(Boolean)` =', '`["a","",null].filter(Boolean)` ='), o: ['["a"]', '["a","",null]', '[]'], a: 0, why: B('يزيل الفارغ.', 'Removes empties.') }
      ] }
  ]
};
