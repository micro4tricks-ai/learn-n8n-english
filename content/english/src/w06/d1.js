const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('الأسماء في الكود: فعل للدالة واسم للمتغيّر', 'Names in code: a verb for a function, a noun for a variable'),
  goal: B('تختار لكل متغيّر ودالة اسماً إنجليزياً يفهمه غيرك من دون شرح.', 'Choose an English name for every variable and function that another person understands with no explanation.'),
  learn: [
    L(B('ثلاث قواعد تكفي', 'Three rules are enough'),
      B('- **الدالة تفعل شيئاً**، فاسمها يبدأ بفعل: `send_invoice`، `count_users`\n- **المتغيّر شيء**، فاسمه اسم: `user_count`، `invoice_total`\n- **القائمة جمع**: `orders`، والعنصر الواحد مفرد: `order`\n\nوعندها تُقرأ الحلقة كجملة: `for order in orders` = for each order in orders.', '- **A function does something**, so its name starts with a verb: `send_invoice`, `count_users`\n- **A variable is a thing**, so its name is a noun: `user_count`, `invoice_total`\n- **A list is plural**: `orders`, and one item is singular: `order`\n\nThen the loop reads like a sentence: `for order in orders` = for each order in orders.'),
      '✗ data2, doStuff(), list1, x\n✓ unpaid_orders, send_reminder(), customer_name',
      B('أسماء مثل `data` و `info` و `temp` لا تقول شيئاً. اسأل: أي data؟', 'Names like `data`, `info` and `temp` say nothing. Ask yourself: which data?')),
    L(B('القيمة المنطقية سؤال', 'A boolean is a question'),
      B('المتغيّر الذي قيمته True أو False يُقرأ كسؤال جوابه نعم أو لا:\n- **is**: `is_active`، `is_empty`\n- **has**: `has_access`، `has_paid`\n- **can**: `can_edit`\n- **should**: `should_retry`\n\nوالشرط يصير جملة: `if user.is_active and user.has_paid`.', 'A variable that is True or False reads like a yes/no question:\n- **is**: `is_active`, `is_empty`\n- **has**: `has_access`, `has_paid`\n- **can**: `can_edit`\n- **should**: `should_retry`\n\nThe condition becomes a sentence: `if user.is_active and user.has_paid`.'),
      '✗ flag, check, paid_status\n✓ is_paid, has_discount, can_refund',
      B('تجنب النفي في الاسم: `if not is_not_active` لا يفهمها أحد من أول مرة. استخدم `is_active`.', 'Do not put a negative in the name: nobody understands `if not is_not_active` the first time. Use `is_active`.')),
    L(B('أفعال متشابهة', 'Verbs that look alike'),
      B('- **get**: تأخذ قيمة موجودة وسهلة\n- **fetch**: تحضر من مكان بعيد عبر الشبكة\n- **find**: تبحث، وربما لا تجد\n- **create** شيء جديد كامل، و **add** إلى مجموعة موجودة\n- **delete** تمحوه نهائياً، و **remove** تخرجه من مجموعة\n- **check** تفحص وتجيب بنعم أو لا، و **validate** تتأكد أن القيمة مقبولة', '- **get**: take a value that is there and easy to reach\n- **fetch**: bring something from far away, over the network\n- **find**: search, and maybe there is nothing\n- **create** makes a new thing, and **add** puts it into a group\n- **delete** destroys it, and **remove** takes it out of a group\n- **check** looks and answers yes or no, and **validate** makes sure that a value is acceptable'),
      'fetch_weather(city)\nfind_user_by_email(email)   # maybe there is no such user\nadd_item(cart, item)\nvalidate_phone(number)',
      B('اختر فعلاً واحداً لكل معنى في المشروع كله. `get_user` و `fetch_customer` و `load_client` لنفس العمل تربك الجميع.', 'Choose one verb for each meaning in the whole project. `get_user`, `fetch_customer` and `load_client` for the same job confuse everyone.')),
    L(B('اسمان معاً: الأول مفرد', 'Two nouns together: the first is singular'),
      B('في الإنجليزية نضع الاسم الذي **يصف** أولاً، ويبقى مفرداً، والأهم آخراً:\n- قائمة مستخدمين: a **user** list (وليس users list)\n- عنوان بريد: an **email** address\n- رقم طلب: an **order** number\n\nهذا عكس ترتيب العربية: «رقم الطلب» = order number.', 'In English the noun that **describes** comes first and is singular. The main noun comes last:\n- a list of users: a **user** list (not "users list")\n- an **email** address\n- the number of an order: an **order** number\n\nRead it from the end: an order number is a number.'),
      'order_number   → the number of the order\nnumber_order   → ✗ this means nothing',
      B('الترتيب يغيّر المعنى: a test file ملف للاختبار، و a file test اختبار لملف.', 'The order changes the meaning: a test file is a file for tests, and a file test is a test of a file.')),
    L(B('شكل الكتابة، وكيف يُقال', 'How to write it and how to say it'),
      B('- **snake_case**: `user_name`، شائع في بايثون\n- **camelCase**: `userName`، شائع في جافاسكربت\n- **PascalCase**: `UserName`، للأصناف\n- **UPPER_CASE**: `MAX_SIZE`، للثوابت\n- **kebab-case**: `user-name`، للعناوين والملفات\n\nفي الكلام نقول الكلمات فقط: user name. وإذا كان الشكل مهماً نقول: user underscore name، أو with a capital N.', '- **snake_case**: `user_name`, usual in Python\n- **camelCase**: `userName`, usual in JavaScript\n- **PascalCase**: `UserName`, for classes\n- **UPPER_CASE**: `MAX_SIZE`, for constants\n- **kebab-case**: `user-name`, for URLs and files\n\nWhen you speak, say only the words: user name. If the form is important, say: user underscore name, or with a capital N.'),
      'MAX_RETRIES = 3\nclass OrderItem:\ndef get_order_total():',
      B('لا تخلط شكلين في ملف واحد. اتبع الشكل الموجود في المشروع ولو كنت تفضل غيره.', 'Do not mix two forms in one file. Follow the form that the project already has, even if you like another one.'))
  ],
  practice: [
    P('سمّ 6 دوال: ترسل بريداً / تحسب المجموع / تحذف ملفاً / تحضر الطقس من الإنترنت / تتأكد من رقم الهاتف / تضيف منتجاً إلى السلة.', 'Name 6 functions: sends an email / calculates the total / deletes a file / brings the weather from the internet / makes sure a phone number is OK / puts a product in the cart.',
      'send_email / calculate_total / delete_file / fetch_weather / validate_phone / add_product_to_cart', 'send_email / calculate_total / delete_file / fetch_weather / validate_phone / add_product_to_cart'),
    P('حوّل إلى أسماء منطقية: هل دفع؟ هل القائمة فارغة؟ هل يستطيع أن يحذف؟ هل نعيد المحاولة؟', 'Turn into boolean names: did the customer pay? Is the list empty? Is the user able to delete? Do we need to try again?',
      'has_paid / is_empty / can_delete / should_retry', 'has_paid / is_empty / can_delete / should_retry'),
    P('ترجم مع الترتيب الصحيح: رقم الفاتورة، اسم الملف، قائمة الطلبات، صفحة الإعدادات، تاريخ التسليم.', 'Put each into two nouns in the right order: the number of the invoice, the name of the file, a list of orders, the page for settings, the date of the delivery.',
      'invoice number, file name, order list, settings page, delivery date (كلمة settings تبقى جمعاً لأنها تُستخدم هكذا دائماً)', 'invoice number, file name, order list, settings page, delivery date (settings stays plural because we always use it like that)'),
    P('أصلح الأسماء: `list1` (قائمة عملاء) / `flag` (هل أُرسل البريد) / `doIt()` (تطبع التقرير) / `usersCount` في ملف بايثون.', 'Fix the names: `list1` (a list of customers) / `flag` (is the email sent) / `doIt()` (prints the report) / `usersCount` in a Python file.',
      'customers / is_sent (أو email_sent) / print_report() / user_count', 'customers / is_sent (or email_sent) / print_report() / user_count'),
    P('افتح كوداً لك أو من مسار بايثون، وغيّر 5 أسماء. اكتب القديم والجديد وسبباً قصيراً بـ because.', 'Open some code of yours or from the Python track and change 5 names. Write the old name, the new name and a short reason with because.',
      'مثل: x → invoice_total, because x says nothing about the value.', 'Like: x → invoice_total, because x says nothing about the value.'),
    P('اقرأ 5 شروط من أي كود بصوت عالٍ كأنها جمل. الشرط الذي لا يُقرأ كجملة، غيّر اسم المتغيّر فيه.', 'Read 5 conditions from any code aloud, like sentences. If one does not sound like a sentence, change the name of the variable.',
      '`if order.is_paid` تُقرأ: if the order is paid. أما `if order.flag` فلا تعني شيئاً.', '`if order.is_paid` is read: if the order is paid. But `if order.flag` means nothing.')
  ],
  code: [
    { u: B('أشكال أسماء جاهزة', 'Ready patterns for names'), p: 'get_/fetch_/find_ + noun\ncreate_/add_/delete_/remove_ + noun\nis_/has_/can_/should_ + ...\n<noun>_count, <noun>_list, max_<noun>' },
    { u: B('اقترح اسماً أفضل', 'Suggest a better name'), p: 'Can we rename `___` to `___`?\nThe new name says ___.' }
  ],
  words: [
    W('naming convention', 'قاعدة متفق عليها للأسماء', 'the rule that a team uses for names', 'Our naming convention is snake_case.'),
    W('snake_case', 'كلمات صغيرة بينها _', 'small letters with _ between the words', 'Python functions use snake_case.'),
    W('camelCase', 'كل كلمة بعد الأولى تبدأ بحرف كبير', 'no spaces, and a capital for each word after the first', 'JavaScript variables use camelCase.'),
    W('fetch', 'يحضر من مكان بعيد', 'to go and bring something', 'The app fetches the orders every hour.'),
    W('validate', 'يتأكد أن القيمة مقبولة', 'to check that a value is acceptable', 'Validate the email before you save it.'),
    W('rename', 'يغيّر الاسم', 'to give a new name', 'Rename the variable to total.'),
    W('refactor', 'يحسّن الكود من دون تغيير عمله', 'to make code cleaner without changing what it does', 'I refactored the file, and the tests still pass.'),
    W('constant', 'ثابت، قيمة لا تتغيّر', 'a value that never changes', 'MAX_SIZE is a constant.')
  ],
  drills: [
    FIX('Show the users list on the page.', ['Show the user list on the page.'], [B('الاسم الأول يصف الثاني، فهل يأخذ s؟', 'The first noun describes the second one. Does it need an s?')]),
    FIX('This function checks if is the user active.', ['This function checks if the user is active.'], [B('بعد if هنا ترتيب جملة عادية: فاعل ثم فعل.', 'After if here we use the normal order: subject and then verb.')]),
    WRITE('اقترح تغيير الاسم: من `x` إلى `total`. ابدأ بـ Can we rename.', 'Suggest a new name: `x` becomes `total`. Start with Can we rename.', ['Can we rename x to total?'],
      [B('rename القديم to الجديد، وعلامة سؤال.', 'rename the old name to the new name, with a question mark.')]),
    SAY('Rename the variable to customer name.', { accept: ['Rename the variable to customer name.', 'Rename the variable to customer_name.'] }),
    FREE('راجع هذا الكود لزميل: `def do(l): return len(l)` وهو يعدّ الطلبات. اكتب 3 جمل على الأقل: ما المشكلة، واقتراح بـ rename … to لاسم دالة يبدأ بـ count أو get، والسبب بـ because.', 'Review this code for a colleague: `def do(l): return len(l)`. It counts the orders. Write 3 or more sentences: the problem, a suggestion with rename … to and a function name that starts with count or get, and the reason with because.',
      'The name do is not clear.\nCan we rename it to count_orders?\nIt is better because it says what the function does.',
      [SENT(3), RU('\\brename (it|do|the function|this function|`?do`?)( \\w+)? to `?(count|get)_?\\w+', '`rename … to` ثم اسم يبدأ بـ `count` أو `get`', '`rename … to` and a name that starts with `count` or `get`'), RU('\\border(s)?(_|\\b)|_orders?\\b', 'الاسم أو الشرح فيه orders', 'The name or the text has orders in it'), RU('\\bbecause\\b', 'فيها السبب بـ `because`', 'It has the reason with `because`'), RU('\\b(bad|terrible|stupid|wrong)\\b', 'عن الاسم بلطف، من دون bad أو wrong', 'Be kind: no bad, wrong or stupid', { not: 1 })],
      ['The name is bad. Rename it to count_orders. It is better because it is clear.', 'The name do is not clear. Can we rename it to orders? It is better because it is short.', 'The name do is not clear. Can we rename it to count_orders? Thank you.'],
      [B('القالب الثاني في قسم الكود، ثم أضف because.', 'Use the second pattern in the code section, and add because.')])
  ],
  read: [
    R('PEP 8 — Style guide for Python code', 'https://peps.python.org/pep-0008/', 'ابحث في الصفحة عن Naming Conventions، واقرأ الجزء الخاص بالدوال والمتغيرات والثوابت.', 'Find Naming Conventions on the page, and read the parts about functions, variables and constants.'),
    R('MDN Glossary — Camel case', 'https://developer.mozilla.org/en-US/docs/Glossary/Camel_case', 'صفحة قصيرة. اقرأها كلها.', 'A short page. Read all of it.'),
    R('Cambridge Grammar — Compound nouns', 'https://dictionary.cambridge.org/grammar/british-grammar/nouns-compound-nouns', 'اقرأ الأمثلة، وانظر إلى الاسم الأول: مفرد أم جمع؟', 'Read the examples and look at the first noun: is it singular or plural?')
  ],
  challenge: B('خذ ملفاً من 50 سطراً أو أكثر، وغطِّ التعليقات. هل تفهم عمله من الأسماء وحدها؟ غيّر كل اسم احتجت إلى أن تفكر فيه.', 'Take a file of 50 lines or more and cover the comments. Do you understand it from the names alone? Change every name that made you stop and think.'),
  quiz: [
    Q(B('دالة تحسب ضريبة الفاتورة. أفضل اسم:', 'A function calculates the tax of an invoice. The best name is:'), ['calculate_tax', 'tax', 'tax_function', 'do_tax_stuff'], B('الدالة تفعل شيئاً، فاسمها يبدأ بفعل دقيق ثم ما يعمل عليه.', 'A function does something, so its name starts with an exact verb and then the thing.')),
    Q(B('متغيّر فيه True إذا كان للمستخدم صلاحية الدخول. أفضل اسم:', 'A variable is True when the user is able to enter. The best name is:'), ['has_access', 'access', 'flag_access', 'get_access'], B('يُقرأ كسؤال: has access؟ وجوابه نعم أو لا.', 'It reads like a question, has access?, and the answer is yes or no.')),
    Q(B('كيف تقول «رقم الهاتف»؟', 'It is the number of a phone. What do you call it?'), ['phone number', 'number phone', 'phones number', 'number of the phones'], B('الاسم الذي يصف أولاً ومفرداً، والأهم آخراً: phone number.', 'The describing noun comes first in the singular, and the main noun comes last.')),
    Q(B('أيّ فعل لدالة تحضر بيانات من خدمة على الإنترنت؟', 'Which verb fits a function that brings data from a service on the internet?'), ['fetch', 'add', 'validate', 'remove'], B('fetch: تذهب إلى مكان بعيد وتحضر البيانات منه.', 'To fetch is to go to a far place and bring the data back.')),
    Q(B('ما الفرق بين remove و delete في الأسماء؟', 'In names, how are remove and delete different?'), [B('remove من مجموعة، و delete محو نهائي', 'remove is from a group, delete destroys the thing'), B('delete من مجموعة، و remove محو نهائي', 'delete is from a group, remove destroys the thing'), B('لا يوجد فرق أبداً بين الاثنين', 'there is never any difference between them'), B('remove للملفات، و delete للأرقام', 'remove is for files, delete is for numbers')], B('remove_from_cart يخرج المنتج من السلة، والمنتج نفسه باقٍ في المتجر.', 'remove_from_cart takes the product out of the cart, but the product is still in the shop.')),
    Q(B('أيّ اسم مناسب لثابت في بايثون؟', 'Which name fits a constant in Python?'), ['MAX_RETRIES', 'maxRetries', 'Max-Retries', 'max retries'], B('الثوابت تُكتب بحروف كبيرة بينها شرطة سفلية.', 'Constants are written in capitals with underscores.')),
    T(B('اكتب بأسلوب snake_case: order total', 'Write in snake_case: order total'), ['order_total'], B('حروف صغيرة، ومكان المسافة شرطة سفلية: order_total.', 'Small letters, and an underscore in the place of the space: order_total.')),
    T(B('اكتب بأسلوب camelCase: order total', 'Write in camelCase: order total'), ['orderTotal'], B('الكلمة الأولى صغيرة، والثانية تبدأ بحرف كبير، بلا مسافة.', 'The first word is small, the second starts with a capital, and there is no space.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Can we', 'rename', '`list1`', 'to', '`customers`?'], B('اقتراح بلطف: Can we، ثم rename القديم to الجديد.', 'A polite suggestion: Can we, then rename the old name to the new name.'))
  ]
};
