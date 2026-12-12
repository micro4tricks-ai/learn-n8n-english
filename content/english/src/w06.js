// Week 6 — The language of code: naming and comments.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: 'A2',
  title: B('لغة الكود: التسمية والتعليقات', 'The language of code: naming and comments'),
  goal: B('تسمّي الدوال والمتغيّرات بأسماء إنجليزية واضحة، وتكتب تعليقات وdocstrings قصيرة ومفيدة، وتتكلم عن النصوص والملفات في الكود.',
          'Name functions and variables with clear English names, write short, useful comments and docstrings, and talk about strings and files in code.'),
  days: [
    { title: B('أسماء الدوال: فعل + مفعول', 'Function names: verb + object'),
      goal: B('تختار الفعل الصحيح لاسم الدالة: get/fetch/retrieve، create/make، check/validate…', 'Choose the right verb for a function name: get/fetch/retrieve, create/make, check/validate…'),
      learn: [
        { h: B('قاعدة التسمية', 'The naming rule'),
          p: B('الدالة تفعل شيئاً، فاسمها يبدأ بفعل: send_invoice، get_user، is_valid. والمتغيّر شيء، فاسمه اسم: user_count، invoice_total. والـ boolean سؤال: is_active، has_access.', 'A function does something, so its name starts with a verb: send_invoice, get_user, is_valid. A variable is a thing, so it is a noun: user_count, invoice_total. A boolean is a question: is_active, has_access.'),
          ex: '✗ data2, doStuff(), flag\n✓ unpaid_invoices, send_reminders(), is_overdue' },
        { h: B('أفعال متقاربة', 'Verbs that look alike'),
          p: B('get = تحضر (عام). fetch = تحضر من الخارج (شبكة). retrieve = تسترجع من مكان تخزين. load = تحمّل في الذاكرة. find = تبحث وقد لا تجد.', 'get = obtain (general). fetch = get from outside (network). retrieve = get back from storage. load = bring into memory. find = search, and it may find nothing.'),
          ex: 'fetch_weather(city)\nretrieve_order(order_id)\nload_config(path)\nfind_user_by_email(email)  # may return None' },
        'g:Make vs Do vs Take',
        'g:أفعال من دون حرف جر'
      ],
      practice: [
        B('غيّر أسماء 10 دوال ومتغيّرات في كودك إلى أسماء أوضح حسب القاعدة، واكتب ما كان قبل وما صار بعد.', 'Rename 10 functions and variables in your code with the rule, and write before and after.'),
        B('اختر الفعل الصحيح لـ 6 دوال: تحضر من API، وتقرأ ملفاً، وتبحث في قائمة، وتتأكد من إيميل…', 'Choose the right verb for 6 functions: gets from an API, reads a file, searches a list, checks an email…'),
        B('اكتب 6 جمل بـ make / do / take في العمل: make a decision، do a review، take a break.', 'Write 6 work sentences with make / do / take: make a decision, do a review, take a break.'),
        B('صحّح: `discuss about the plan` و`contact with the client` و`explain me the error`.', 'Fix: `discuss about the plan`, `contact with the client` and `explain me the error`.')
      ],
      words: ['implement', 'maintain', 'ensure', 'provide', 'require', 'retrieve', 'specify', { t: 'naming convention', m: { ar: 'قاعدة تسمية المتغيّرات (مثل snake_case)', en: 'A rule for naming variables (like snake_case)' }, ex: 'Python uses snake_case as its naming convention.' }, { t: 'snake_case / camelCase', m: { ar: 'طرق كتابة الأسماء', en: 'Ways of writing names' }, ex: 'max_retries vs maxRetries' }, { t: 'config', m: { ar: 'إعدادات (configuration)', en: 'Settings (configuration)' }, ex: 'Load the config from settings.json.' }, { t: 'initialize (init)', m: { ar: 'يجهّز القيم الأولية', en: 'To set up the starting values' }, ex: 'Initialize the counter to zero.' }],
      read: [{ lib: 'PEP 8 — Style Guide for Python', what: B('اقرأ قسم «Naming Conventions» ولاحظ الـ snake_case وأسماء الكلاسات.', 'Read the "Naming Conventions" section and notice snake_case and class names.') }],
      challenge: B('خذ ملف كود قديماً عندك وأعد تسميته بالكامل، واكتب commit message تشرح ما فعلته.', 'Take an old code file of yours, rename everything in it, and write a commit message explaining what you did.'),
      quiz: [
        { q: B('أفضل اسم لدالة تحضر الطقس من API:', 'The best name for a function that gets the weather from an API:'), o: ['weather()', 'fetch_weather()', 'weather_data_thing()'], a: 1, why: B('فعل + مفعول، وfetch لأنها من الشبكة.', 'verb + object, and fetch because it comes from the network.') },
        { q: B('أفضل اسم لـ boolean:', 'The best name for a boolean:'), o: ['active', 'is_active', 'check_active_status'], a: 1, why: B('الـ boolean اسمه سؤال: is_ / has_.', 'A boolean is named like a question: is_ / has_.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['Let\'s discuss about the plan.', 'Let\'s discuss the plan.', 'Let\'s discuss on the plan.'], a: 1, why: B('discuss دون حرف جر.', 'discuss takes no preposition.') }
      ] },

    { title: B('النصوص في الكود', 'Strings in code'),
      goal: B('تتكلم عن عمليات النصوص بالإنجليزية: قص، وتقسيم، ودمج، واستبدال، وحروف كبيرة وصغيرة.', 'Talk about string operations in English: trimming, splitting, joining, replacing, upper and lower case.'),
      learn: [
        { h: B('اقرأ عمليات النص', 'Reading string operations'),
          p: B('`name.strip()` = remove the whitespace from both ends. `line.split(",")` = split the line on commas. `", ".join(names)` = join the names with a comma.', '`name.strip()` = remove the whitespace from both ends. `line.split(",")` = split the line on commas. `", ".join(names)` = join the names with a comma.'),
          ex: 'text.lower()              convert the text to lowercase\ntext.replace("-", " ")    replace dashes with spaces\nlen(text)                 the length of the text' },
        'g:الظرف بـ ly',
        { h: B('وصف التغيير', 'Describing a change'),
          p: B('convert X to Y، turn X into Y، change X to Y، replace X with Y. انتبه إلى with بعد replace.', 'convert X to Y, turn X into Y, change X to Y, replace X with Y. Note the with after replace.'),
          ex: 'Convert the date to ISO format.\nReplace empty values with "N/A".' }
      ],
      practice: [
        B('اشرح 8 عمليات نصوص من كودك بجملة لكل واحدة.', 'Explain 8 string operations from your code in one sentence each.'),
        B('اكتب دالة تنظّف اسم مستخدم (مسافات، حروف كبيرة) واكتب فوقها 3 أسطر تعليق بالإنجليزية.', 'Write a function that cleans a user name (spaces, capitals) with a 3-line English comment above it.'),
        B('اكتب 5 جمل بظرف ly يصف الفعل: The script runs quickly / fails silently.', 'Write 5 sentences with an -ly adverb describing the verb: The script runs quickly / fails silently.'),
        B('اكتب 4 جمل بـ replace… with و convert… to.', 'Write 4 sentences with replace… with and convert… to.')
      ],
      code: [
        { u: B('تعليق يصف تنظيف نص', 'A comment describing text cleanup'), p: '# Remove the whitespace, convert the name to lowercase,\n# and replace spaces with underscores.\nslug = name.strip().lower().replace(" ", "_")' }
      ],
      words: ['concatenate', 'split', 'join', 'strip', 'replace', 'uppercase / lowercase', 'whitespace', { t: 'refactor', m: { ar: 'إعادة تنظيم الكود دون أن تغيّر وظيفته', en: 'Reorganizing code without changing what it does' }, ex: 'I refactored the code to make it easier to read.' }, { t: 'hardcode', m: { ar: 'كتابة قيمة ثابتة داخل الكود بدل أن تكون متغيّرة', en: 'Writing a fixed value into the code instead of making it configurable' }, ex: 'Do not hardcode the password in the script.' }, { t: 'validate', m: { ar: 'يتأكد من أنه صحيح', en: 'To check that it\'s correct' }, ex: 'validate_email() returns True if the email is valid.' }, { t: 'handle', m: { ar: 'يتعامل مع', en: 'To deal with' }, ex: 'handle_error() logs the error and sends an alert.' }],
      read: [{ lib: 'Automate the Boring Stuff (النسخة الإنجليزية)', what: B('اقرأ فصل «Manipulating Strings» وركّز على أسماء الدوال وشرحها.', 'Read the "Manipulating Strings" chapter and focus on the method names and their descriptions.') }],
      challenge: B('اكتب «cheat sheet» فيها 10 عمليات نصوص، كل واحدة بمثال كود وجملة إنجليزية.', 'Write a cheat sheet of 10 string operations, each with a code example and an English sentence.'),
      quiz: [
        { q: B('ماذا تفعل `text.strip()`؟', 'What does `text.strip()` do?'), o: [B('تحذف المسافات من البداية والنهاية', 'removes whitespace from both ends'), B('تقسم النص', 'splits the text'), B('تكبّر الحروف', 'makes it uppercase')], a: 0, why: B('strip = تحذف الزوائد من الأطراف.', 'strip = remove what is extra at the ends.') },
        { q: B('أكمل: `Replace commas ___ semicolons.`', 'Complete: `Replace commas ___ semicolons.`'), o: ['to', 'with', 'by'], a: 1, why: B('replace X with Y.', 'replace X with Y.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The job fails silent.', 'The job fails silently.', 'The job silently fail.'], a: 1, why: B('الظرف الذي يصف الفعل يأخذ ly.', 'An adverb describing the verb takes -ly.') }
      ] },

    { title: B('تنسيق النصوص والخوارزميات', 'Formatting strings and algorithms'),
      goal: B('تشرح تنسيق النصوص وتحويل الأنواع، وتصف خوارزمية بسيطة خطوة خطوة.', 'Explain string formatting and type conversion, and describe a simple algorithm step by step.'),
      learn: [
        { h: B('وصف خوارزمية', 'Describing an algorithm'),
          p: B('First، Then، Next، After that، Finally. وجملة لكل خطوة بفعل أمر: Sort the list. Compare each item with the next one.', 'First, Then, Next, After that, Finally. One sentence per step, with an imperative verb: Sort the list. Compare each item with the next one.'),
          ex: 'First, read the file.\nThen, split each line on commas.\nFinally, count the rows with an empty email.' },
        'g:صفات ed وing',
        { h: B('تحويل النوع', 'Type conversion'),
          p: B('`int("42")` = convert the string to an integer. `str(3.5)` = turn the number into a string. وإذا فشل: ValueError: invalid literal for int().', '`int("42")` = convert the string to an integer. `str(3.5)` = turn the number into a string. If it fails: ValueError: invalid literal for int().'),
          ex: 'age = int(input("Age: "))   # converts the input to an integer\nmsg = f"You are {age} years old."' }
      ],
      practice: [
        B('اشرح خوارزمية كتبتها (أو bubble sort) في 6 خطوات بـ First/Then/Finally.', 'Explain an algorithm you wrote (or bubble sort) in 6 steps with First/Then/Finally.'),
        B('اكتب 5 f-strings وجملة لكل واحدة تشرح النتيجة.', 'Write 5 f-strings and a sentence explaining the result of each.'),
        B('اختر ed أم ing: I\'m (interested/interesting) in AI. The bug is (confused/confusing).', 'Choose ed or ing: I\'m (interested/interesting) in AI. The bug is (confused/confusing).'),
        B('اكتب دالة recursive صغيرة (factorial) واشرحها في 4 جمل.', 'Write a small recursive function (factorial) and explain it in 4 sentences.')
      ],
      words: ['substring', 'f-string', 'format', 'boilerplate', 'algorithm', 'recursion', 'type casting'],
      read: [{ lib: 'Python Tutor', what: B('ضع فيها دالة recursive وشاهدها تعمل خطوة خطوة، وصِف ما رأيته بالإنجليزية.', 'Run a recursive function in it, watch it step by step, and describe what you saw in English.') }],
      challenge: B('اشرح لشخص (أو سجّل) خوارزمية البحث الثنائي (binary search) في دقيقة بالإنجليزية دون ورقة.', 'Explain binary search to someone (or in a recording) in one minute of English without notes.'),
      quiz: [
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['This error message is confused.', 'This error message is confusing.', 'This error message is confuse.'], a: 1, why: B('الشيء الذي يسبب الشعور = ing.', 'The thing that causes the feeling = -ing.') },
        { q: B('recursion معناها:', 'recursion means:'), o: [B('دالة تستدعي نفسها', 'a function that calls itself'), B('loop سريع', 'a fast loop'), B('تحويل نوع', 'type conversion')], a: 0, why: B('recursive = تستدعي نفسها.', 'recursive = calls itself.') },
        { q: B('ماذا تفعل `int("42")`:', '`int("42")` does:'), o: [B('تحوّل نصاً إلى عدد صحيح', 'converts a string to an integer'), B('تحوّل عدداً إلى نص', 'converts a number to a string'), B('تقرّب العدد', 'rounds a number')], a: 0, why: B('type casting من string إلى integer.', 'type casting from string to integer.') }
      ] },

    { title: B('التعليقات والـ docstrings', 'Comments and docstrings'),
      goal: B('تكتب تعليقاً يشرح «ليه» لا «إيه»، وdocstring فيه Args وReturns وRaises.', 'Write comments that explain "why", not "what", and docstrings with Args, Returns and Raises.'),
      learn: [
        { h: B('التعليق الجيد', 'A good comment'),
          p: B('الكود يقول «إيه»، والتعليق يقول «ليه». ✗ `# add 1 to i` ✓ `# skip the header row`. واكتبه جملة قصيرة بالمضارع أو الأمر.', 'The code says "what"; the comment says "why". ✗ `# add 1 to i` ✓ `# skip the header row`. Write it as a short sentence in the present or the imperative.'),
          ex: '# The API returns max 100 items, so we fetch page by page.\n# TODO: remove this workaround when v2 is released.' },
        { h: B('قالب docstring', 'A docstring template'),
          p: B('سطر أول يقول ماذا تفعل الدالة (بفعل: Return…، Send…)، ثم Args وReturns وRaises.', 'The first line says what the function does (with a verb: Return…, Send…), then Args, Returns and Raises.'),
          ex: '"""Send a reminder to every customer with an overdue invoice.\n\nArgs:\n    days: How many days late an invoice must be.\nReturns:\n    The number of reminders sent.\nRaises:\n    ValueError: If days is negative.\n"""' },
        'g:explain و describe'
      ],
      practice: [
        B('امسح 5 تعليقات «إيه» من كودك واكتب مكانها تعليقات «ليه».', 'Delete 5 "what" comments from your code and write "why" comments instead.'),
        B('اكتب docstrings كاملة لـ 3 دوال بالقالب.', 'Write full docstrings for 3 functions using the template.'),
        B('اكتب 3 جمل بـ explain و3 بـ describe دون «explain me».', 'Write 3 sentences with explain and 3 with describe, never "explain me".'),
        B('اكتب 3 تعليقات TODO/FIXME واضحة فيها السبب والمطلوب.', 'Write 3 clear TODO/FIXME comments with the reason and what is needed.')
      ],
      words: ['enable / disable', 'allocate', 'clarify', 'analyze', 'optimize', 'summarize', 'differentiate', { t: 'docstring', m: { ar: 'نص توثيق داخل الدالة', en: 'Documentation text inside a function' }, ex: '"""Return the total price including tax."""' }, { t: 'TODO / FIXME', m: { ar: 'لم يُنفَّذ بعد / مشكلة يجب إصلاحها', en: 'Still to be done / a problem that must be fixed' }, ex: '# TODO: add pagination' }],
      read: [{ lib: 'PEP 257 — Docstring Conventions', what: B('اقرأ «One-line Docstrings» و«Multi-line Docstrings».', 'Read "One-line Docstrings" and "Multi-line Docstrings".') }],
      challenge: B('اختر أطول دالة عندك واكتب لها docstring كاملاً وتعليقين «ليه» داخل الكود، واطلب من شخص أن يقرأهما ويخبرك ماذا فهم.', 'Take your longest function and write it a full docstring and two "why" comments inside, then ask someone to read them and tell you what they understood.'),
      quiz: [
        { q: B('أيّ تعليق أفضل؟', 'Which comment is better?'), o: ['# loop over rows', '# skip rows without an email; the CRM rejects them', '# this is a loop'], a: 1, why: B('يشرح السبب (لماذا) لا ما يقوله الكود.', 'It explains the reason (why), not what the code already says.') },
        { q: B('أول سطر في docstring يجب أن:', 'The first line of a docstring should:'), o: [B('يقول ماذا تفعل الدالة بفعل', 'say what the function does, with a verb'), B('يذكر اسم المبرمج', 'give the programmer\'s name'), B('يكرر اسم الدالة', 'repeat the function name')], a: 0, why: B('Return… / Send… / Check…', 'Return… / Send… / Check…') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['Can you explain me the error?', 'Can you explain the error to me?', 'Can you explain to me about the error?'], a: 1, why: B('explain something to someone.', 'explain something to someone.') }
      ] },

    { title: B('ملفات البيانات', 'Data files'),
      goal: B('تتكلم عن CSV وJSON والـ parsing والـ schema بالإنجليزية، وتستخدم الأفعال مع حروف الجر الثابتة.', 'Talk about CSV, JSON, parsing and schemas in English, and use verbs with their fixed prepositions.'),
      learn: [
        { h: B('وصف ملف CSV', 'Describing a CSV file'),
          p: B('The file has a header row and 5 columns. Each row is one customer. The delimiter is a semicolon. The encoding is UTF-8.', 'The file has a header row and 5 columns. Each row is one customer. The delimiter is a semicolon. The encoding is UTF-8.'),
          ex: 'name;email;city\nAli;ali@x.com;Cairo\n→ 3 columns, 1 data row, delimiter ";"' },
        'g:أفعال وحروف جر ثابتة',
        'g:الحروف الكبيرة وأسماء الأدوات'
      ],
      practice: [
        B('صِف ملف CSV أو Excel عندك في 6 جمل (الأعمدة، الصفوف، الفاصل، الـ encoding).', 'Describe a CSV or Excel file you have in 6 sentences (columns, rows, delimiter, encoding).'),
        B('اكتب schema لملف JSON في جدول: field، type، required، description.', 'Write a schema for a JSON file as a table: field, type, required, description.'),
        B('اكتب 6 جمل بأفعال وحروف جرها: depend on، consist of، belong to، refer to، apply for، wait for.', 'Write 6 sentences with verb + preposition: depend on, consist of, belong to, refer to, apply for, wait for.'),
        B('اكتب أسماء 8 أدوات بالحروف الكبيرة الصحيحة: GitHub، JavaScript، PostgreSQL، macOS، npm…', 'Write the names of 8 tools with the correct capitals: GitHub, JavaScript, PostgreSQL, macOS, npm…')
      ],
      words: ['CSV', 'delimiter', 'header row', 'serialize / deserialize', 'parse', 'schema', 'encryption', { t: 'fetch', m: { ar: 'يُحضر (من مكان بعيد مثل API)', en: 'To get (from somewhere remote, like an API)' }, ex: 'fetch_orders() gets orders from the API.' }, { t: 'render', m: { ar: 'يعرض / يرسم على الشاشة', en: 'To display / draw on screen' }, ex: 'The page renders the list of products.' }],
      read: [{ lib: 'Real Python', what: B('ابحث عن «Reading and Writing CSV Files in Python» واقرأ الجزء الأول.', 'Search for "Reading and Writing CSV Files in Python" and read the first part.') }],
      challenge: B('اكتب سكربت يحوّل CSV إلى JSON، ومعه README صغير بالإنجليزية يصف شكل الملفين.', 'Write a script that converts CSV to JSON, with a small English README describing both file formats.'),
      quiz: [
        { q: B('parse معناها:', 'parse means:'), o: [B('تحلل نصاً وتحوّله إلى بيانات منظمة', 'read text and turn it into structured data'), B('تمسح الملف', 'delete the file'), B('تشفّر البيانات', 'encrypt the data')], a: 0, why: B('parse JSON = تحوّل النص إلى object.', 'parse JSON = turn the text into an object.') },
        { q: B('أكمل: `The result depends ___ the input.`', 'Complete: `The result depends ___ the input.`'), o: ['of', 'on', 'from'], a: 1, why: B('depend on.', 'depend on.') },
        { q: B('أيّ كتابة صحيحة؟', 'Which spelling is correct?'), o: ['Github and Javascript', 'GitHub and JavaScript', 'github and javaScript'], a: 1, why: B('اكتب اسم الأداة كما يكتبه أصحابها.', 'Write a tool\'s name the way its makers write it.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 7 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 7 opens when you score 70% or more.'),
      review: [
        B('الدالة فعل + مفعول، والمتغيّر اسم، والـ boolean سؤال.', 'A function is verb + object, a variable is a noun, a boolean is a question.'),
        B('get / fetch / retrieve / load / find، وmake / do / take.', 'get / fetch / retrieve / load / find, and make / do / take.'),
        B('عمليات النصوص، وreplace… with وconvert… to، والظرف بـ ly.', 'String operations, replace… with and convert… to, and -ly adverbs.'),
        B('التعليق يقول «ليه»، والـ docstring: سطر بفعل + Args + Returns + Raises.', 'A comment says "why"; a docstring is a verb line + Args + Returns + Raises.'),
        B('وصف ملفات CSV/JSON، والأفعال مع حروف جرها، وأسماء الأدوات بشكل صحيح.', 'Describing CSV/JSON files, verbs with their prepositions, and tool names spelled right.')
      ],
      project: B('نفّذ «code review» لنفسك بالإنجليزية على ملف كود حقيقي: غيّر 10 أسماء إلى أسماء أوضح، واكتب docstrings لكل الدوال، وعلّق على كل شيء غريب بتعليق «ليه»، واكتب ملخصاً من 8 جمل عما غيّرته ولماذا، كأنك تكتب وصف Pull Request.',
                 'Do an English "code review" of your own on a real code file: rename 10 things more clearly, write docstrings for every function, add a "why" comment to anything unusual, and write an 8-sentence summary of what you changed and why, as if it were a pull-request description.'),
      test: [
        { q: B('أفضل اسم لمتغيّر فيه عدد المستخدمين:', 'The best name for a variable holding the number of users:'), o: ['users_count_number_var', 'user_count', 'get_users'], a: 1, why: B('اسم (noun) قصير وواضح.', 'A short, clear noun.') },
        { q: B('دالة تبحث عن مستخدم وقد تُرجع None، اسمها:', 'A function that searches for a user and may return None is best named:'), o: ['find_user()', 'load_user()', 'user()'], a: 0, why: B('find = قد لا تجد.', 'find = it may find nothing.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['Please do a decision today.', 'Please make a decision today.', 'Please take a decision to today.'], a: 1, why: B('make a decision.', 'make a decision.') },
        { q: B('ماذا تفعل `", ".join(names)`:', '`", ".join(names)` does:'), o: [B('تدمج الأسماء بفاصلة', 'joins the names with a comma'), B('تقسم الأسماء', 'splits the names'), B('تحذف الفواصل', 'removes commas')], a: 0, why: B('join = تلصق بفاصل.', 'join = glue together with a separator.') },
        { q: B('أكمل: `Convert the price ___ an integer.`', 'Complete: `Convert the price ___ an integer.`'), o: ['to', 'with', 'in'], a: 0, why: B('convert X to Y.', 'convert X to Y.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['I\'m boring with this task.', 'I\'m bored with this task.', 'I\'m bore with this task.'], a: 1, why: B('إحساسك = ed.', 'Your feeling = -ed.') },
        { q: B('في وصف خوارزمية، آخر خطوة تبدأ غالباً بـ:', 'In an algorithm description, the last step usually starts with:'), o: ['First,', 'Finally,', 'Then,'], a: 1, why: B('Finally = في النهاية.', 'Finally = at the end.') },
        { q: B('أيّ تعليق يشرح «ليه»؟', 'Which comment explains "why"?'), o: ['# set x to 0', '# reset the counter because the report starts a new month', '# counter'], a: 1, why: B('فيه السبب.', 'It gives the reason.') },
        { q: B('قسم «Raises» في docstring يقول:', 'The "Raises" section of a docstring says:'), o: [B('الأخطاء التي قد ترميها الدالة', 'the errors the function may raise'), B('القيمة التي تعود', 'the value it returns'), B('الباراميترز', 'the parameters')], a: 0, why: B('raises = الأخطاء.', 'raises = errors.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The report consists from three parts.', 'The report consists of three parts.', 'The report consists on three parts.'], a: 1, why: B('consist of.', 'consist of.') },
        { q: B('delimiter في ملف CSV هو:', 'The delimiter in a CSV file is:'), o: [B('العلامة التي تفصل الأعمدة', 'the character that separates columns'), B('أول صف', 'the first row'), B('اسم الملف', 'the file name')], a: 0, why: B('مثل , أو ;', 'Like , or ;') },
        { q: B('أيّ كتابة صحيحة؟', 'Which is spelled correctly?'), o: ['Postgresql on MacOS', 'PostgreSQL on macOS', 'postgreSQL on Mac OS'], a: 1, why: B('الأسماء الرسمية: PostgreSQL وmacOS.', 'The official names: PostgreSQL and macOS.') }
      ] }
  ]
};
