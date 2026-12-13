// English page data. Texts with Arabic are {ar, en}; a plain string is shown as it is in both languages.
// Used by assets/js/english-app.js, errors.js, library.js and the build tools (tools/data.js).
// Add quiz questions at the end only: saved answers are stored by position.
window.EN_DATA = (function(){
  // ---------- vocabulary (term, meaning, example) ----------
  var VOCAB = [
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'variable',
      mean: {ar: 'متغيّر — مكان بيتخزن فيه قيمة', en: 'A place where a value is stored'},
      ex: 'The variable "total" stores the final price.',
      s: 3
    },
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'function',
      mean: {ar: 'دالة — كتلة كود تنفّذ مهمة معينة', en: 'A block of code that performs a specific task'},
      ex: 'This function sends an email to every new user.',
      s: 3
    },
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'argument',
      mean: {ar: 'وسيط — القيمة التي ترسلها إلى الدالة', en: 'The value you pass to a function'},
      ex: 'Pass the file name as the first argument.',
      s: 2
    },
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'parameter',
      mean: {ar: 'مُعامل — الاسم الذي تستقبل به الدالة الوسيط', en: 'The name a function uses to receive an argument'},
      ex: 'The function has two parameters: name and age.',
      s: 2
    },
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'condition', mean: {ar: 'شرط', en: 'A condition'}, ex: 'The loop stops when the condition becomes false.'},
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'string', mean: {ar: 'نص / سلسلة نصية', en: 'Text / a string of characters'}, ex: '"Hello" is a string, but 5 is a number.'},
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'integer', mean: {ar: 'عدد صحيح', en: 'A whole number'}, ex: 'The age must be an integer, not a float.'},
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'float', mean: {ar: 'عدد عشري', en: 'A decimal number'}, ex: '3.14 is a float.'},
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'boolean',
      mean: {ar: 'قيمة منطقية (True/False)', en: 'A logical value (True/False)'},
      ex: 'is_active is a boolean: it is either True or False.'
    },
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'list', mean: {ar: 'قائمة', en: 'A list'}, ex: 'Add the new email to the list.'},
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'dictionary', mean: {ar: 'قاموس', en: 'A dictionary'}, ex: 'Store each user in a dictionary with name and email.'},
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'return',
      mean: {ar: 'إرجاع قيمة من الدالة', en: 'Giving a value back from a function'},
      ex: 'The function returns None if nothing is found.',
      s: 2
    },
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'comment',
      mean: {ar: 'تعليق في الكود (يبدأ بـ #)', en: 'A note in the code (starts with #)'},
      ex: 'Write a comment to explain why this line is needed.',
      s: 3
    },
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'indentation',
      mean: {ar: 'المسافة البادئة في بداية السطر', en: 'The spaces at the start of a line'},
      ex: 'Python uses indentation to define code blocks.'
    },
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'data type', mean: {ar: 'نوع البيانات', en: 'The kind of data'}, ex: 'Check the data type before you add two values.'},
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'constant',
      mean: {ar: 'قيمة ثابتة لا تتغير', en: 'A fixed value that doesn\'t change'},
      ex: 'MAX_RETRIES is a constant, so we never change it.'
    },
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'operator',
      mean: {ar: 'عامل رياضي أو منطقي (مثل + أو ==)', en: 'A math or logic symbol (like + or ==)'},
      ex: 'Use the == operator to compare two values.'
    },
    {
      cat: {ar: 'أساسيات', en: 'Basics'},
      term: 'expression',
      mean: {ar: 'تعبير يُرجع قيمة', en: 'An expression that produces a value'},
      ex: 'price * 1.14 is an expression that returns a number.'
    },
    {cat: {ar: 'أساسيات', en: 'Basics'}, term: 'statement', mean: {ar: 'جملة برمجية', en: 'A single instruction in code'}, ex: 'An if statement runs code only when a condition is true.'},
    {cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'}, term: 'loop', mean: {ar: 'حلقة تكرار', en: 'A loop that repeats'}, ex: 'The loop runs once for each item in the list.'},
    {
      cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'},
      term: 'for loop',
      mean: {ar: 'حلقة for — تتكرر عدداً محدداً من المرات', en: 'A for loop — repeats a set number of times'},
      ex: 'Use a for loop to go through every row in the file.'
    },
    {
      cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'},
      term: 'while loop',
      mean: {ar: 'حلقة while — تتكرر ما دام الشرط صحيحاً', en: 'A while loop — repeats as long as the condition is true'},
      ex: 'The while loop keeps asking until the input is valid.'
    },
    {cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'}, term: 'break', mean: {ar: 'توقف الحلقة فورًا', en: 'Stops the loop immediately'}, ex: 'Use break to exit the loop early.'},
    {
      cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'},
      term: 'continue',
      mean: {ar: 'تخطي باقي هذه الدورة والانتقال إلى التالية', en: 'Skips the rest of this round and moves to the next'},
      ex: 'continue skips the current item and moves to the next one.'
    },
    {
      cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'},
      term: 'iterate',
      mean: {ar: 'المرور عنصر عنصر على مجموعة بيانات', en: 'Going through a collection one element at a time'},
      ex: 'We iterate over the list and print each name.'
    },
    {cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'}, term: 'nested loop', mean: {ar: 'حلقة داخل حلقة', en: 'A loop inside a loop'}, ex: 'A nested loop can be slow with large data.'},
    {
      cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'},
      term: 'infinite loop',
      mean: {ar: 'حلقة لا نهائية (خطأ شائع)', en: 'A loop that never ends (a common bug)'},
      ex: 'Forgetting to update the counter causes an infinite loop.'
    },
    {
      cat: {ar: 'حلقات وتحكم', en: 'Loops & control flow'},
      term: 'range',
      mean: {ar: 'دالة تُنتج سلسلة أرقام', en: 'A function that produces a sequence of numbers'},
      ex: 'range(5) gives the numbers 0 to 4.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'class',
      mean: {ar: 'صنف — قالب لإنشاء كائنات', en: 'A template for creating objects'},
      ex: 'The User class describes what every user has.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'object',
      mean: {ar: 'كائن — نسخة من صنف', en: 'A copy made from a class'},
      ex: 'Each customer is an object of the Customer class.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'method',
      mean: {ar: 'تابع — دالة تخص كائن معين', en: 'A function that belongs to an object'},
      ex: 'Call the save() method to write the data.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'attribute',
      mean: {ar: 'خاصية تخص الكائن', en: 'A property of an object'},
      ex: 'name and email are attributes of the user object.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'instance',
      mean: {ar: 'نسخة فعلية من الصنف', en: 'An actual copy of a class'},
      ex: 'Create a new instance of the class for each order.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'inheritance',
      mean: {ar: 'وراثة — صنف يأخذ خصائص من صنف آخر', en: 'A class taking on the features of another class'},
      ex: 'With inheritance, Admin gets all the methods of User.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'constructor',
      mean: {ar: 'الدالة التي تبني الكائن (__init__)', en: 'The function that builds the object (__init__)'},
      ex: 'The constructor sets the initial values.'
    },
    {
      cat: {ar: 'كائنات وأصناف', en: 'Objects & classes'},
      term: 'self',
      mean: {ar: 'إشارة إلى الكائن نفسه داخل التابع', en: 'A reference to the object itself inside a method'},
      ex: 'self refers to the current object.'
    },
    {
      cat: {ar: 'هياكل بيانات', en: 'Data structures'},
      term: 'tuple',
      mean: {ar: 'صف (tuple) — مثل القائمة لكنه ثابت', en: 'Like a list, but fixed'},
      ex: 'Coordinates are often stored as a tuple: (x, y).'
    },
    {
      cat: {ar: 'هياكل بيانات', en: 'Data structures'},
      term: 'set',
      mean: {ar: 'مجموعة — عناصر فريدة من دون تكرار', en: 'Unique elements with no duplicates'},
      ex: 'Convert the list to a set to remove duplicates.'
    },
    {cat: {ar: 'هياكل بيانات', en: 'Data structures'}, term: 'array', mean: {ar: 'مصفوفة', en: 'An array'}, ex: 'The API returns an array of orders.'},
    {cat: {ar: 'هياكل بيانات', en: 'Data structures'}, term: 'index', mean: {ar: 'فهرس — رقم موقع العنصر', en: 'The position number of an element'}, ex: 'The first item is at index 0.'},
    {
      cat: {ar: 'هياكل بيانات', en: 'Data structures'},
      term: 'slice',
      mean: {ar: 'اقتطاع جزء من قائمة أو نص', en: 'Cutting out part of a list or string'},
      ex: 'name[:3] is a slice of the first three characters.'
    },
    {
      cat: {ar: 'هياكل بيانات', en: 'Data structures'},
      term: 'key / value',
      mean: {ar: 'مفتاح / قيمة (في القاموس)', en: 'Key / value (in a dictionary)'},
      ex: 'In {"city": "Cairo"}, "city" is the key and "Cairo" is the value.'
    },
    {cat: {ar: 'هياكل بيانات', en: 'Data structures'}, term: 'nested list', mean: {ar: 'قائمة داخل قائمة', en: 'A list inside a list'}, ex: 'A table can be stored as a nested list.'},
    {
      cat: {ar: 'هياكل بيانات', en: 'Data structures'},
      term: 'append',
      mean: {ar: 'إضافة عنصر في آخر القائمة', en: 'Adding an element to the end of a list'},
      ex: 'Append each result to the list.'
    },
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'file', mean: {ar: 'ملف', en: 'A file'}, ex: 'Open the file and read the first line.'},
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'directory / folder', mean: {ar: 'مجلد', en: 'A folder'}, ex: 'Save the reports in the "output" folder.'},
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'path', mean: {ar: 'مسار الملف', en: 'The location of a file'}, ex: 'The path to the file is wrong.'},
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'read / write', mean: {ar: 'قراءة / كتابة', en: 'Reading / writing'}, ex: 'This script reads a CSV file and writes a JSON file.'},
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'install', mean: {ar: 'تثبيت', en: 'Installing'}, ex: 'Install the package with pip install requests.'},
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'extract', mean: {ar: 'استخراج / فك ضغط', en: 'Extracting / unzipping'}, ex: 'Extract the ZIP file before you run the script.'},
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'permission', mean: {ar: 'صلاحية', en: 'A permission'}, ex: 'You do not have permission to edit this file.'},
    {cat: {ar: 'ملفات ونظام', en: 'Files & system'}, term: 'extension', mean: {ar: 'امتداد الملف (مثل py.)', en: 'A file\'s extension (like .py)'}, ex: 'Python files have the .py extension.'},
    {
      cat: {ar: 'ملفات ونظام', en: 'Files & system'},
      term: 'encoding',
      mean: {ar: 'ترميز النص (مثل UTF-8)', en: 'How text is encoded (like UTF-8)'},
      ex: 'Open the file with UTF-8 encoding to read Arabic text.'
    },
    {
      cat: {ar: 'ملفات ونظام', en: 'Files & system'},
      term: 'working directory',
      mean: {ar: 'المجلد الحالي الذي تعمل فيه', en: 'The folder you\'re currently working in'},
      ex: 'The script looks for the file in the current working directory.'
    },
    {
      cat: {ar: 'ملفات ونظام', en: 'Files & system'},
      term: 'environment variable',
      mean: {ar: 'متغيّر بيئة النظام', en: 'A system environment variable'},
      ex: 'Store the API key in an environment variable.'
    },
    {
      cat: {ar: 'الويب', en: 'The web'},
      term: 'request',
      mean: {ar: 'طلب (من متصفح لسيرفر)', en: 'A request (from a browser to a server)'},
      ex: 'The browser sends a request to the server.',
      s: 5
    },
    {cat: {ar: 'الويب', en: 'The web'}, term: 'response', mean: {ar: 'استجابة', en: 'A response'}, ex: 'The server sent back a response with status 200.'},
    {cat: {ar: 'الويب', en: 'The web'}, term: 'server', mean: {ar: 'خادم', en: 'A server'}, ex: 'The server is down for maintenance.'},
    {
      cat: {ar: 'الويب', en: 'The web'},
      term: 'client',
      mean: {ar: 'العميل — الذي يرسل الطلب', en: 'The side that sends the request'},
      ex: 'The client sends requests, and the server responds.'
    },
    {
      cat: {ar: 'الويب', en: 'The web'},
      term: 'API',
      mean: {ar: 'واجهة برمجية للتواصل بين برامج', en: 'An interface that lets programs talk to each other'},
      ex: 'We use the weather API to get the temperature.',
      s: 6
    },
    {
      cat: {ar: 'الويب', en: 'The web'},
      term: 'endpoint',
      mean: {ar: 'عنوان محدد في الـ API يرد على طلب', en: 'A specific address in an API that answers a request'},
      ex: 'The /users endpoint returns a list of users.'
    },
    {
      cat: {ar: 'الويب', en: 'The web'},
      term: 'JSON',
      mean: {ar: 'صيغة لتبادل البيانات شائعة جداً', en: 'A very common format for exchanging data'},
      ex: 'The API returns data in JSON format.',
      s: 6
    },
    {
      cat: {ar: 'الويب', en: 'The web'},
      term: 'status code',
      mean: {ar: 'رمز حالة الرد (مثل 404 أو 200)', en: 'The response status code (like 404 or 200)'},
      ex: 'A 404 status code means the page was not found.'
    },
    {cat: {ar: 'الويب', en: 'The web'}, term: 'authentication', mean: {ar: 'التحقق من الهوية', en: 'Verifying identity'}, ex: 'Authentication failed because the password is wrong.'},
    {cat: {ar: 'الويب', en: 'The web'}, term: 'token', mean: {ar: 'رمز دخول مؤقت', en: 'A temporary access token'}, ex: 'The token expires after one hour.'},
    {cat: {ar: 'الويب', en: 'The web'}, term: 'download / upload', mean: {ar: 'تنزيل / رفع', en: 'Download / upload'}, ex: 'Upload the file, then download the report.'},
    {cat: {ar: 'الويب', en: 'The web'}, term: 'browser', mean: {ar: 'متصفح', en: 'A web browser'}, ex: 'Open the page in your browser.'},
    {cat: {ar: 'قواعد بيانات', en: 'Databases'}, term: 'database', mean: {ar: 'قاعدة بيانات', en: 'A database'}, ex: 'All orders are saved in the database.'},
    {cat: {ar: 'قواعد بيانات', en: 'Databases'}, term: 'table', mean: {ar: 'جدول', en: 'A table'}, ex: 'The customers table has 500 rows.'},
    {cat: {ar: 'قواعد بيانات', en: 'Databases'}, term: 'row', mean: {ar: 'صف في الجدول', en: 'A row in a table'}, ex: 'Each row represents one order.'},
    {cat: {ar: 'قواعد بيانات', en: 'Databases'}, term: 'column', mean: {ar: 'عمود في الجدول', en: 'A column in a table'}, ex: 'Add a new column called "status".'},
    {cat: {ar: 'قواعد بيانات', en: 'Databases'}, term: 'query', mean: {ar: 'استعلام', en: 'A query'}, ex: 'This query returns all orders from last week.'},
    {cat: {ar: 'قواعد بيانات', en: 'Databases'}, term: 'primary key', mean: {ar: 'مفتاح أساسي فريد لكل صف', en: 'A unique key for every row'}, ex: 'The id column is the primary key.'},
    {
      cat: {ar: 'قواعد بيانات', en: 'Databases'},
      term: 'foreign key',
      mean: {ar: 'مفتاح خارجي يربط جدولين', en: 'A key that links two tables'},
      ex: 'customer_id is a foreign key to the customers table.'
    },
    {
      cat: {ar: 'قواعد بيانات', en: 'Databases'},
      term: 'insert / update / delete',
      mean: {ar: 'إضافة / تعديل / حذف بيانات', en: 'Adding / editing / deleting data'},
      ex: 'Always use WHERE when you update or delete rows.'
    },
    {
      cat: {ar: 'سطر الأوامر', en: 'Command line'},
      term: 'terminal',
      mean: {ar: 'الطرفية — نافذة تنفيذ الأوامر', en: 'The window where you run commands'},
      ex: 'Open the terminal and run the script.'
    },
    {cat: {ar: 'سطر الأوامر', en: 'Command line'}, term: 'command', mean: {ar: 'أمر', en: 'A command'}, ex: 'Type the command and press Enter.'},
    {
      cat: {ar: 'سطر الأوامر', en: 'Command line'},
      term: 'flag / option',
      mean: {ar: 'خيار إضافي للأمر (مثل -h)', en: 'An extra option for a command (like -h)'},
      ex: 'Add the --help flag to see all options.'
    },
    {cat: {ar: 'سطر الأوامر', en: 'Command line'}, term: 'execute / run', mean: {ar: 'تنفيذ / تشغيل', en: 'Executing / running'}, ex: 'Run the tests before you push your code.'},
    {
      cat: {ar: 'سطر الأوامر', en: 'Command line'},
      term: 'script',
      mean: {ar: 'سكريبت — ملف كود يُنفَّذ تلقائياً', en: 'A file of code that runs automatically'},
      ex: 'I wrote a script that renames 100 files.'
    },
    {cat: 'Git', term: 'repository', mean: {ar: 'مستودع الكود', en: 'A code repository'}, ex: 'Clone the repository to your computer.', s: 4},
    {cat: 'Git', term: 'commit', mean: {ar: 'حفظ نسخة من التعديلات', en: 'Saving a snapshot of your changes'}, ex: 'Commit your changes with a clear message.', s: 4},
    {cat: 'Git', term: 'branch', mean: {ar: 'فرع منفصل من الكود', en: 'A separate line of development in the code'}, ex: 'Create a new branch for this feature.', s: 4},
    {cat: 'Git', term: 'merge', mean: {ar: 'دمج فرعين معاً', en: 'Combining two branches'}, ex: 'Merge your branch into main after the review.', s: 4},
    {cat: 'Git', term: 'push / pull', mean: {ar: 'رفع / سحب التعديلات', en: 'Uploading / downloading changes'}, ex: 'Pull the latest changes before you push.'},
    {cat: 'Git', term: 'clone', mean: {ar: 'نسخ مستودع كامل لجهازك', en: 'Copying a whole repository to your machine'}, ex: 'git clone copies the whole repository.'},
    {cat: {ar: 'الأخطاء', en: 'Errors'}, term: 'error', mean: {ar: 'خطأ', en: 'An error'}, ex: 'Read the error message carefully.', s: 1},
    {
      cat: {ar: 'الأخطاء', en: 'Errors'},
      term: 'exception',
      mean: {ar: 'استثناء (خطأ وقت التشغيل)', en: 'An exception (a run-time error)'},
      ex: 'The code catches the exception and logs it.',
      s: 1
    },
    {
      cat: {ar: 'الأخطاء', en: 'Errors'},
      term: 'traceback',
      mean: {ar: 'تتبع مسار الخطأ الذي يطبعه بايثون', en: 'The error path Python prints'},
      ex: 'The traceback shows where the error happened.',
      s: 1
    },
    {
      cat: {ar: 'الأخطاء', en: 'Errors'},
      term: 'syntax error',
      mean: {ar: 'خطأ في صياغة الكود', en: 'An error in how the code is written'},
      ex: 'A missing colon causes a syntax error.',
      s: 1
    },
    {cat: {ar: 'الأخطاء', en: 'Errors'}, term: 'debug', mean: {ar: 'تصحيح الأخطاء', en: 'Finding and fixing errors'}, ex: 'I spent an hour debugging this function.', s: 1},
    {cat: {ar: 'الأخطاء', en: 'Errors'}, term: 'warning', mean: {ar: 'تحذير', en: 'A warning'}, ex: 'The warning says this feature is deprecated.', s: 1},
    {cat: {ar: 'الأخطاء', en: 'Errors'}, term: 'bug', mean: {ar: 'عيب برمجي يسبب سلوكاً خاطئاً', en: 'A defect that causes wrong behavior'}, ex: 'We found a bug in the login page.', s: 4},
    {cat: {ar: 'الأخطاء', en: 'Errors'}, term: 'crash', mean: {ar: 'توقف البرنامج فجأة', en: 'The program stopping suddenly'}, ex: 'The app crashes when the file is empty.', s: 1},
    {
      cat: {ar: 'الأخطاء', en: 'Errors'},
      term: 'breakpoint',
      mean: {ar: 'نقطة توقف لفحص الكود أثناء التشغيل', en: 'A stopping point for inspecting code while it runs'},
      ex: 'Set a breakpoint on line 20 and inspect the variables.'
    },
    {cat: {ar: 'الأخطاء', en: 'Errors'}, term: 'test / testing', mean: {ar: 'اختبار الكود', en: 'Testing code'}, ex: 'Testing helps you find bugs early.'},
    {
      cat: {ar: 'الأخطاء', en: 'Errors'},
      term: 'assert',
      mean: {ar: 'التأكد إن شرط معين صحيح', en: 'Checking that a condition is true'},
      ex: 'assert total > 0 checks that the total is positive.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'algorithm',
      mean: {ar: 'خوارزمية — خطوات لحل مشكلة', en: 'Steps for solving a problem'},
      ex: 'This algorithm sorts the list in ascending order.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'module',
      mean: {ar: 'وحدة — ملف بايثون تقدر تستورده', en: 'A Python file you can import'},
      ex: 'Import the os module to work with files.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'package',
      mean: {ar: 'حزمة — مجموعة وحدات معاً', en: 'A group of modules together'},
      ex: 'requests is a popular package for HTTP.'
    },
    {cat: {ar: 'مفاهيم عامة', en: 'General concepts'}, term: 'import', mean: {ar: 'استيراد وحدة أو حزمة', en: 'Bringing in a module or package'}, ex: 'Import pandas at the top of the file.'},
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'library',
      mean: {ar: 'مكتبة جاهزة بكود يمكنك استخدامه', en: 'A ready-made library of code you can use'},
      ex: 'We use a library to create PDF files.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'framework',
      mean: {ar: 'إطار عمل — هيكل جاهز لبناء برامج', en: 'A ready-made structure for building programs'},
      ex: 'Django is a web framework for Python.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'dependency',
      mean: {ar: 'حزمة أخرى تحتاج إليها حتى يعمل الكود', en: 'Another package your code needs to run'},
      ex: 'This project has three dependencies.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'recursion',
      mean: {ar: 'استدعاء الدالة لنفسها', en: 'A function calling itself'},
      ex: 'Recursion is when a function calls itself.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'scope',
      mean: {ar: 'نطاق — أين يكون المتغيّر متاحاً', en: 'Where a variable is available'},
      ex: 'The variable is not available outside the function scope.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'type casting',
      mean: {ar: 'تحويل نوع البيانات إلى نوع آخر', en: 'Converting data from one type to another'},
      ex: 'int("5") is an example of type casting.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'boilerplate',
      mean: {ar: 'كود متكرر يجب أن تكتبه في كل مرة', en: 'Repetitive code you have to write every time'},
      ex: 'The template gives you the boilerplate code.'
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'refactor',
      mean: {ar: 'إعادة تنظيم الكود دون أن تغيّر وظيفته', en: 'Reorganizing code without changing what it does'},
      ex: 'I refactored the code to make it easier to read.',
      s: 3
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'naming convention',
      mean: {ar: 'قاعدة تسمية المتغيّرات (مثل snake_case)', en: 'A rule for naming variables (like snake_case)'},
      ex: 'Python uses snake_case as its naming convention.',
      s: 3
    },
    {
      cat: {ar: 'مفاهيم عامة', en: 'General concepts'},
      term: 'hardcode',
      mean: {ar: 'كتابة قيمة ثابتة داخل الكود بدل أن تكون متغيّرة', en: 'Writing a fixed value into the code instead of making it configurable'},
      ex: 'Do not hardcode the password in the script.',
      s: 3
    },
    {cat: {ar: 'النصوص', en: 'Strings'}, term: 'concatenate', mean: {ar: 'دمج نصين معاً', en: 'Joining two strings together'}, ex: 'Concatenate the first and last name with a space.'},
    {cat: {ar: 'النصوص', en: 'Strings'}, term: 'split', mean: {ar: 'تقسيم نص لأجزاء حسب فاصل معين', en: 'Splitting text into parts by a separator'}, ex: 'Split the line by commas.'},
    {cat: {ar: 'النصوص', en: 'Strings'}, term: 'join', mean: {ar: 'دمج قائمة نصوص في نص واحد', en: 'Joining a list of strings into one'}, ex: 'Join the names with ", ".'},
    {
      cat: {ar: 'النصوص', en: 'Strings'},
      term: 'strip',
      mean: {ar: 'إزالة الفراغات من طرفي النص', en: 'Removing spaces from both ends of a string'},
      ex: 'strip() removes spaces from the start and end.'
    },
    {
      cat: {ar: 'النصوص', en: 'Strings'},
      term: 'replace',
      mean: {ar: 'استبدال جزء من النص بجزء آخر', en: 'Replacing part of a string with something else'},
      ex: 'Replace every "-" with "/".'
    },
    {
      cat: {ar: 'النصوص', en: 'Strings'},
      term: 'uppercase / lowercase',
      mean: {ar: 'حروف كبيرة / حروف صغيرة', en: 'Capital letters / small letters'},
      ex: 'Convert the email to lowercase before saving it.'
    },
    {
      cat: {ar: 'النصوص', en: 'Strings'},
      term: 'whitespace',
      mean: {ar: 'الفراغات (مسافة، تاب، سطر جديد)', en: 'Blank characters (space, tab, new line)'},
      ex: 'Remove extra whitespace from user input.'
    },
    {cat: {ar: 'النصوص', en: 'Strings'}, term: 'substring', mean: {ar: 'جزء من نص أطول', en: 'Part of a longer string'}, ex: '"py" is a substring of "python".'},
    {
      cat: {ar: 'النصوص', en: 'Strings'},
      term: 'f-string',
      mean: {ar: 'صيغة لتنسيق النصوص وإدراج متغيّرات فيها', en: 'A way to format strings with variables inside'},
      ex: 'Use an f-string to insert the name into the message.'
    },
    {
      cat: {ar: 'النصوص', en: 'Strings'},
      term: 'format',
      mean: {ar: 'تنسيق النص أو القيمة بشكل معين', en: 'Formatting text or a value in a certain way'},
      ex: 'Format the date as YYYY-MM-DD.'
    },
    {cat: 'Regex', term: 'regular expression (regex)', mean: {ar: 'التعبير النمطي — نمط للبحث عن نصوص', en: 'A pattern for searching text'}, ex: 'Use a regex to find all phone numbers.'},
    {cat: 'Regex', term: 'pattern', mean: {ar: 'النمط الذي تبحث به', en: 'The pattern you\'re searching with'}, ex: 'This pattern matches any email address.'},
    {cat: 'Regex', term: 'match', mean: {ar: 'تطابق النص مع النمط', en: 'Text matching the pattern'}, ex: 'The input does not match the expected format.'},
    {cat: 'Regex', term: 'search', mean: {ar: 'البحث عن أول تطابق في النص', en: 'Finding the first match in a text'}, ex: 're.search() returns the first match.'},
    {cat: 'Regex', term: 'group', mean: {ar: 'جزء محدد التُقط من التطابق', en: 'A specific part captured from the match'}, ex: 'group(1) returns the first captured part.'},
    {cat: 'Regex', term: 'wildcard', mean: {ar: 'رمز يمثل أي حرف', en: 'A symbol that stands for any character'}, ex: 'The dot is a wildcard for any character.'},
    {
      cat: 'Regex',
      term: 'greedy / non-greedy',
      mean: {ar: 'طمّاع / غير طمّاع — كم يأخذ النمط من النص', en: 'How much of the text the pattern takes'},
      ex: '.* is greedy, and .*? is non-greedy.'
    },
    {
      cat: 'Regex',
      term: 'case-insensitive',
      mean: {ar: 'من دون تفريق بين الحروف الكبيرة والصغيرة', en: 'Not distinguishing between capital and small letters'},
      ex: 'Make the search case-insensitive with the i flag.'
    },
    {cat: {ar: 'جداول بيانات', en: 'Spreadsheets'}, term: 'spreadsheet', mean: {ar: 'جدول بيانات', en: 'A spreadsheet'}, ex: 'Export the results to a spreadsheet.'},
    {
      cat: {ar: 'جداول بيانات', en: 'Spreadsheets'},
      term: 'worksheet / sheet',
      mean: {ar: 'ورقة عمل داخل ملف الجدول', en: 'A sheet inside the spreadsheet file'},
      ex: 'The workbook has three sheets.'
    },
    {cat: {ar: 'جداول بيانات', en: 'Spreadsheets'}, term: 'workbook', mean: {ar: 'ملف الإكسل بالكامل', en: 'The whole Excel file'}, ex: 'Open the workbook and select the first sheet.'},
    {cat: {ar: 'جداول بيانات', en: 'Spreadsheets'}, term: 'cell', mean: {ar: 'خلية في الجدول', en: 'A cell in the table'}, ex: 'Cell B2 contains the total.'},
    {
      cat: {ar: 'جداول بيانات', en: 'Spreadsheets'},
      term: 'formula',
      mean: {ar: 'معادلة حسابية في الخلية', en: 'A calculation inside a cell'},
      ex: 'The formula =SUM(A1:A10) adds the values.'
    },
    {
      cat: {ar: 'جداول بيانات', en: 'Spreadsheets'},
      term: 'freeze panes',
      mean: {ar: 'تجميد صفوف أو أعمدة أثناء التمرير', en: 'Keeping rows or columns fixed while scrolling'},
      ex: 'Freeze panes to keep the header visible.'
    },
    {cat: {ar: 'جداول بيانات', en: 'Spreadsheets'}, term: 'merge cells', mean: {ar: 'دمج خلايا معاً', en: 'Combining cells into one'}, ex: 'Merge cells to create a title row.'},
    {cat: {ar: 'ملفات بيانات', en: 'Data files'}, term: 'CSV', mean: {ar: 'ملف بيانات مفصول بفواصل', en: 'A data file separated by commas'}, ex: 'Download the report as a CSV file.'},
    {
      cat: {ar: 'ملفات بيانات', en: 'Data files'},
      term: 'delimiter',
      mean: {ar: 'الرمز الفاصل بين القيم (مثل الفاصلة)', en: 'The symbol between values (like a comma)'},
      ex: 'This file uses a semicolon as the delimiter.'
    },
    {
      cat: {ar: 'ملفات بيانات', en: 'Data files'},
      term: 'header row',
      mean: {ar: 'صف العناوين في أول الملف', en: 'The row of headings at the top of the file'},
      ex: 'The header row contains the column names.'
    },
    {
      cat: {ar: 'ملفات بيانات', en: 'Data files'},
      term: 'serialize / deserialize',
      mean: {ar: 'تحويل البيانات إلى صيغة تخزين والعكس', en: 'Turning data into a storable format and back'},
      ex: 'json.dumps() serializes a dictionary to text.'
    },
    {
      cat: {ar: 'ملفات بيانات', en: 'Data files'},
      term: 'parse',
      mean: {ar: 'تحليل نص أو ملف لفهم بنيته', en: 'Analyzing text or a file to understand its structure'},
      ex: 'Parse the date string into a date object.'
    },
    {cat: {ar: 'ملفات بيانات', en: 'Data files'}, term: 'schema', mean: {ar: 'الهيكل المتوقع للبيانات', en: 'The expected structure of the data'}, ex: 'The data does not match the schema.'},
    {
      cat: {ar: 'الوقت والجدولة', en: 'Time & scheduling'},
      term: 'timestamp',
      mean: {ar: 'بصمة زمنية للحظة معينة', en: 'A record of a specific moment'},
      ex: 'Each log line starts with a timestamp.'
    },
    {
      cat: {ar: 'الوقت والجدولة', en: 'Time & scheduling'},
      term: 'schedule',
      mean: {ar: 'جدولة مهمة لوقت معين', en: 'Scheduling a task for a certain time'},
      ex: 'Schedule the report to run every Monday.'
    },
    {
      cat: {ar: 'الوقت والجدولة', en: 'Time & scheduling'},
      term: 'delay / pause',
      mean: {ar: 'تأخير / إيقاف مؤقت', en: 'A delay / a temporary pause'},
      ex: 'Add a short delay between requests.'
    },
    {cat: {ar: 'الوقت والجدولة', en: 'Time & scheduling'}, term: 'timezone', mean: {ar: 'المنطقة الزمنية', en: 'The time zone'}, ex: 'Set the timezone to Africa/Cairo.'},
    {cat: {ar: 'الوقت والجدولة', en: 'Time & scheduling'}, term: 'duration', mean: {ar: 'المدة الزمنية', en: 'A length of time'}, ex: 'The duration of the video is ten minutes.'},
    {
      cat: {ar: 'الوقت والجدولة', en: 'Time & scheduling'},
      term: 'launch',
      mean: {ar: 'تشغيل برنامج تلقائياً', en: 'Starting a program automatically'},
      ex: 'The script launches the browser automatically.'
    },
    {cat: {ar: 'بريد وإشعارات', en: 'Email & notifications'}, term: 'inbox', mean: {ar: 'صندوق الوارد', en: 'The inbox'}, ex: 'The script checks the inbox every five minutes.'},
    {
      cat: {ar: 'بريد وإشعارات', en: 'Email & notifications'},
      term: 'attachment',
      mean: {ar: 'مرفق في الإيميل', en: 'A file attached to an email'},
      ex: 'Save every PDF attachment to Google Drive.'
    },
    {cat: {ar: 'بريد وإشعارات', en: 'Email & notifications'}, term: 'recipient', mean: {ar: 'المستلم', en: 'The person receiving the message'}, ex: 'Add the manager as a recipient.'},
    {cat: {ar: 'بريد وإشعارات', en: 'Email & notifications'}, term: 'subject line', mean: {ar: 'عنوان الرسالة', en: 'The title of the message'}, ex: 'Write a clear subject line.'},
    {cat: {ar: 'بريد وإشعارات', en: 'Email & notifications'}, term: 'notification', mean: {ar: 'إشعار', en: 'A notification'}, ex: 'You will get a notification when the job finishes.'},
    {
      cat: {ar: 'بريد وإشعارات', en: 'Email & notifications'},
      term: 'SMTP',
      mean: {ar: 'بروتوكول إرسال البريد الإلكتروني', en: 'The protocol for sending email'},
      ex: 'Use SMTP to send emails from Python.'
    },
    {cat: {ar: 'صور ورسومات', en: 'Images & graphics'}, term: 'pixel', mean: {ar: 'أصغر وحدة في الصورة', en: 'The smallest unit of an image'}, ex: 'The image is 800 pixels wide.'},
    {cat: {ar: 'صور ورسومات', en: 'Images & graphics'}, term: 'resize', mean: {ar: 'تغيير حجم الصورة', en: 'Changing an image\'s size'}, ex: 'Resize all images to 1080 pixels.'},
    {
      cat: {ar: 'صور ورسومات', en: 'Images & graphics'},
      term: 'crop',
      mean: {ar: 'اقتصاص جزء من الصورة', en: 'Cutting out part of an image'},
      ex: 'Crop the screenshot to show only the error.'
    },
    {cat: {ar: 'صور ورسومات', en: 'Images & graphics'}, term: 'rotate', mean: {ar: 'تدوير الصورة', en: 'Turning an image'}, ex: 'Rotate the image 90 degrees.'},
    {cat: {ar: 'صور ورسومات', en: 'Images & graphics'}, term: 'RGB', mean: {ar: 'نظام الألوان أحمر-أخضر-أزرق', en: 'The red-green-blue color system'}, ex: '(255, 0, 0) is red in RGB.'},
    {cat: {ar: 'صور ورسومات', en: 'Images & graphics'}, term: 'coordinate', mean: {ar: 'إحداثي (موضع نقطة)', en: 'The position of a point'}, ex: 'Click at the coordinate (200, 350).'},
    {
      cat: {ar: 'صور ورسومات', en: 'Images & graphics'},
      term: 'overlay',
      mean: {ar: 'طبقة فوق صورة أخرى', en: 'A layer on top of another image'},
      ex: 'Add the logo as an overlay on each image.'
    },
    {cat: {ar: 'صور ورسومات', en: 'Images & graphics'}, term: 'thumbnail', mean: {ar: 'صورة مصغّرة', en: 'A small preview image'}, ex: 'Generate a small thumbnail for each video.'},
    {
      cat: {ar: 'OCR والكلام', en: 'OCR & speech'},
      term: 'OCR',
      mean: {ar: 'التعرف الضوئي على الحروف داخل الصور', en: 'Recognizing letters inside images'},
      ex: 'Use OCR to read text from scanned invoices.'
    },
    {
      cat: {ar: 'OCR والكلام', en: 'OCR & speech'},
      term: 'text-to-speech',
      mean: {ar: 'تحويل النص إلى كلام', en: 'Turning text into speech'},
      ex: 'The app uses text-to-speech to read messages.'
    },
    {
      cat: {ar: 'OCR والكلام', en: 'OCR & speech'},
      term: 'speech recognition',
      mean: {ar: 'التعرف على الكلام وتحويله إلى نص', en: 'Recognizing speech and turning it into text'},
      ex: 'Speech recognition turns your voice into text.'
    },
    {
      cat: {ar: 'OCR والكلام', en: 'OCR & speech'},
      term: 'microphone input',
      mean: {ar: 'إدخال صوتي من الميكروفون', en: 'Audio input from the microphone'},
      ex: 'The program records microphone input for 5 seconds.'
    },
    {
      cat: {ar: 'OCR والكلام', en: 'OCR & speech'},
      term: 'transcript',
      mean: {ar: 'النص المكتوب من كلام مسموع', en: 'The written text of something spoken'},
      ex: 'Download the transcript of the meeting.'
    },
    {
      cat: {ar: 'أتمتة الواجهة', en: 'UI automation'},
      term: 'automation',
      mean: {ar: 'أتمتة — تنفيذ مهام تلقائيًا', en: 'Doing tasks automatically'},
      ex: 'Automation saves us ten hours a week.',
      s: 7
    },
    {
      cat: {ar: 'أتمتة الواجهة', en: 'UI automation'},
      term: 'click / double-click',
      mean: {ar: 'ضغطة / ضغطتان بالماوس', en: 'A click / two clicks with the mouse'},
      ex: 'Double-click the file to open it.'
    },
    {
      cat: {ar: 'أتمتة الواجهة', en: 'UI automation'},
      term: 'drag',
      mean: {ar: 'سحب الماوس من مكان إلى مكان', en: 'Moving the mouse from one place to another while holding'},
      ex: 'Drag the file into the upload box.'
    },
    {cat: {ar: 'أتمتة الواجهة', en: 'UI automation'}, term: 'hotkey / shortcut', mean: {ar: 'اختصار لوحة مفاتيح', en: 'A keyboard shortcut'}, ex: 'Ctrl+S is the shortcut for Save.'},
    {cat: {ar: 'أتمتة الواجهة', en: 'UI automation'}, term: 'screenshot', mean: {ar: 'لقطة شاشة', en: 'An image of the screen'}, ex: 'Attach a screenshot of the error.'},
    {
      cat: {ar: 'أتمتة الواجهة', en: 'UI automation'},
      term: 'fail-safe',
      mean: {ar: 'آلية أمان توقف البرنامج إذا حدث خطأ', en: 'A safety mechanism that stops the program if something goes wrong'},
      ex: 'Move the mouse to the corner to trigger the fail-safe.'
    },
    {
      cat: {ar: 'اختبار البرمجيات', en: 'Software testing'},
      term: 'unit test',
      mean: {ar: 'اختبار وحدة صغيرة من الكود وحدها', en: 'Testing one small piece of code on its own'},
      ex: 'Write a unit test for each function.'
    },
    {cat: {ar: 'اختبار البرمجيات', en: 'Software testing'}, term: 'test case', mean: {ar: 'حالة اختبار محددة', en: 'One specific test scenario'}, ex: 'Add a test case for an empty list.'},
    {
      cat: {ar: 'اختبار البرمجيات', en: 'Software testing'},
      term: 'expected result',
      mean: {ar: 'النتيجة المتوقعة من الاختبار', en: 'The result a test expects'},
      ex: 'The expected result is 10, but we got 9.'
    },
    {
      cat: {ar: 'اختبار البرمجيات', en: 'Software testing'},
      term: 'pass / fail',
      mean: {ar: 'نجح / فشل (نتيجة الاختبار)', en: 'Passed / failed (a test result)'},
      ex: 'All tests pass on my machine.'
    },
    {
      cat: {ar: 'اختبار البرمجيات', en: 'Software testing'},
      term: 'mock',
      mean: {ar: 'محاكاة جزء من الكود لغرض الاختبار', en: 'Simulating part of the code for testing'},
      ex: 'Mock the API so the test does not use the internet.'
    },
    {
      cat: {ar: 'حزم وبيئة', en: 'Packages & environments'},
      term: 'virtual environment',
      mean: {ar: 'بيئة معزولة لتثبيت الحزم', en: 'An isolated environment for installing packages'},
      ex: 'Create a virtual environment for each project.'
    },
    {
      cat: {ar: 'حزم وبيئة', en: 'Packages & environments'},
      term: 'requirements file',
      mean: {ar: 'ملف فيه قائمة الحزم المطلوبة', en: 'A file listing the required packages'},
      ex: 'Install everything from the requirements file.'
    },
    {
      cat: {ar: 'حزم وبيئة', en: 'Packages & environments'},
      term: 'version',
      mean: {ar: 'إصدار الحزمة أو البرنامج', en: 'The version of a package or program'},
      ex: 'Which version of Python are you using?',
      s: 2
    },
    {
      cat: {ar: 'حزم وبيئة', en: 'Packages & environments'},
      term: 'upgrade / downgrade',
      mean: {ar: 'ترقية / تنزيل إصدار', en: 'Moving to a newer / older version'},
      ex: 'Upgrade pip to the latest version.'
    },
    {
      cat: {ar: 'حزم وبيئة', en: 'Packages & environments'},
      term: 'package manager',
      mean: {ar: 'أداة لتثبيت وإدارة الحزم (مثل pip)', en: 'A tool for installing and managing packages (like pip)'},
      ex: 'pip is the package manager for Python.'
    },
    {cat: {ar: 'عام في الحاسوب', en: 'General computing'}, term: 'CPU', mean: {ar: 'المعالج المركزي', en: 'The central processor'}, ex: 'The script uses 100% of the CPU.'},
    {
      cat: {ar: 'عام في الحاسوب', en: 'General computing'},
      term: 'RAM / memory',
      mean: {ar: 'الذاكرة العشوائية', en: 'Random-access memory'},
      ex: 'Loading the whole file uses a lot of memory.'
    },
    {cat: {ar: 'عام في الحاسوب', en: 'General computing'}, term: 'process', mean: {ar: 'عملية تشغيل برنامج', en: 'A running program'}, ex: 'Kill the process if it stops responding.'},
    {
      cat: {ar: 'عام في الحاسوب', en: 'General computing'},
      term: 'thread',
      mean: {ar: 'خيط تنفيذ داخل العملية', en: 'A line of execution inside a process'},
      ex: 'Each request runs in a separate thread.'
    },
    {
      cat: {ar: 'عام في الحاسوب', en: 'General computing'},
      term: 'cache',
      mean: {ar: 'ذاكرة تخزين مؤقت سريعة', en: 'Fast temporary storage'},
      ex: 'Clear the cache and reload the page.',
      s: 6
    },
    {cat: {ar: 'عام في الحاسوب', en: 'General computing'}, term: 'network', mean: {ar: 'الشبكة', en: 'The network'}, ex: 'Check your network connection.'},
    {cat: {ar: 'عام في الحاسوب', en: 'General computing'}, term: 'firewall', mean: {ar: 'جدار حماية', en: 'A firewall'}, ex: 'The firewall blocks port 5678.'},
    {cat: {ar: 'عام في الحاسوب', en: 'General computing'}, term: 'encryption', mean: {ar: 'التشفير', en: 'Encryption'}, ex: 'Passwords are protected with encryption.'},
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'shell / interactive shell',
      mean: {ar: 'الصدفة التفاعلية التي تجرّب فيها الكود فوراً', en: 'The interactive shell where you try code instantly'},
      ex: 'Try the code in the interactive shell first.'
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'editor / IDE',
      mean: {ar: 'برنامج تحرير وكتابة الكود', en: 'A program for editing and writing code'},
      ex: 'VS Code is a popular editor.'
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'window',
      mean: {ar: 'نافذة (في واجهة البرنامج)', en: 'A window (in a program\'s interface)'},
      ex: 'The program opens a new window.'
    },
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'button', mean: {ar: 'زر (في واجهة المستخدم)', en: 'A button (in the user interface)'}, ex: 'Click the "Submit" button.'},
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'element',
      mean: {ar: 'عنصر (داخل قائمة أو صفحة ويب)', en: 'An element (in a list or web page)'},
      ex: 'Find the element with the id "price".'
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'keyword',
      mean: {ar: 'كلمة مفتاحية محجوزة في بايثون (مثل if وfor)', en: 'A reserved word in Python (like if and for)'},
      ex: '"for" is a keyword, so you cannot use it as a variable name.'
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'code block',
      mean: {ar: 'كتلة كود مترابطة', en: 'A connected block of code'},
      ex: 'Everything inside the if code block runs only once.'
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'default value',
      mean: {ar: 'القيمة الافتراضية إذا لم تحدد شيئاً', en: 'The value used if you don\'t set one'},
      ex: 'The default value of timeout is 30 seconds.',
      s: 2
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'local / global',
      mean: {ar: 'محلي (داخل دالة) / عام (في كل البرنامج) — نطاق المتغيّر', en: 'Local (inside a function) / global (across the program) — a variable\'s scope'},
      ex: 'A local variable is only visible inside its function.'
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'try / except',
      mean: {ar: 'حاول، وإذا حدث خطأ فنفّذ البديل', en: 'Try it, and if an error happens run the fallback'},
      ex: 'Wrap the request in try / except.'
    },
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'width / height',
      mean: {ar: 'العرض / الارتفاع', en: 'Width / height'},
      ex: 'Set the width to 800 and the height to 600.',
      s: 6
    },
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'result', mean: {ar: 'النتيجة', en: 'The result'}, ex: 'Print the result to the screen.', s: 7},
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'content(s)', mean: {ar: 'المحتوى', en: 'The content'}, ex: 'Read the contents of the file.'},
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'store', mean: {ar: 'تخزين (بيانات)', en: 'Storing (data)'}, ex: 'We store the data in a JSON file.'},
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'application (app)', mean: {ar: 'تطبيق', en: 'An application'}, ex: 'The app runs on Windows and Mac.'},
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'drive',
      mean: {ar: 'قرص تخزين (مثل Google Drive)', en: 'A storage drive (like Google Drive)'},
      ex: 'Upload the report to Google Drive.'
    },
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'instructions', mean: {ar: 'تعليمات', en: 'Instructions'}, ex: 'Follow the instructions in the README.'},
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'press (a key)', mean: {ar: 'الضغط على مفتاح', en: 'Pressing a key'}, ex: 'Press Enter to continue.'},
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'user', mean: {ar: 'المستخدم', en: 'The user'}, ex: 'The user must log in first.'},
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'access',
      mean: {ar: 'الوصول إلى (ملف أو بيانات)', en: 'Getting to (a file or data)'},
      ex: 'The script needs access to your Gmail account.'
    },
    {cat: {ar: 'من كتابك مباشرة', en: 'From your book'}, term: 'select', mean: {ar: 'تحديد / اختيار', en: 'Choosing / picking'}, ex: 'Select the first row in the table.'},
    {
      cat: {ar: 'من كتابك مباشرة', en: 'From your book'},
      term: 'spam / eggs',
      mean: {ar: 'أسماء متغيّرات وهمية يستخدمها الكتاب كثيراً في الأمثلة (مثل foo/bar)', en: 'Placeholder variable names the book uses a lot in examples (like foo/bar)'},
      ex: 'spam = 42 is just an example variable name.'
    },
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'expected', mean: {ar: 'كان متوقع', en: 'What was expected'}, ex: 'expected 2 arguments, got 3'},
    {
      cat: {ar: 'رسائل الأخطاء', en: 'Error messages'},
      s: 1,
      term: 'got',
      mean: {ar: 'ما وصل فعلاً (في رسائل الأخطاء)', en: 'What actually arrived (in error messages)'},
      ex: 'expected str, got int'
    },
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'missing', mean: {ar: 'ناقص', en: 'Not there / left out'}, ex: 'missing 1 required positional argument'},
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'invalid', mean: {ar: 'غير صالح', en: 'Not valid'}, ex: 'invalid literal for int() with base 10'},
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'unexpected', mean: {ar: 'غير متوقع', en: 'Not expected'}, ex: 'SyntaxError: unexpected EOF while parsing'},
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'not found', mean: {ar: 'غير موجود', en: 'Doesn\'t exist'}, ex: '404 Not Found'},
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'denied', mean: {ar: 'مرفوض', en: 'Refused'}, ex: 'Permission denied'},
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'out of range', mean: {ar: 'خارج الحدود المسموحة', en: 'Outside the allowed limits'}, ex: 'list index out of range'},
    {
      cat: {ar: 'رسائل الأخطاء', en: 'Error messages'},
      s: 1,
      term: 'deprecated',
      mean: {ar: 'قديم وما زال يعمل لكنه سيُحذف', en: 'Old, still working, but going away'},
      ex: 'This function is deprecated and will be removed in 3.0.'
    },
    {cat: {ar: 'رسائل الأخطاء', en: 'Error messages'}, s: 1, term: 'raise', mean: {ar: 'يرمي خطأ', en: 'To throw an error'}, ex: 'The function raises ValueError if the input is empty.'},
    {
      cat: {ar: 'رسائل الأخطاء', en: 'Error messages'},
      s: 1,
      term: 'catch / handle',
      mean: {ar: 'يلتقط الخطأ ويتعامل معه', en: 'To catch an error and deal with it'},
      ex: 'Catch the exception and log it.'
    },
    {
      cat: {ar: 'رسائل الأخطاء', en: 'Error messages'},
      s: 1,
      term: 'time out',
      mean: {ar: 'انتهى الوقت قبل أن يصل الرد', en: 'Time ran out before the reply arrived'},
      ex: 'The request timed out after 30 seconds.'
    },
    {
      cat: {ar: 'رسائل الأخطاء', en: 'Error messages'},
      s: 1,
      term: 'hang / freeze',
      mean: {ar: 'يتجمد ولا يستجيب', en: 'Gets stuck and stops responding'},
      ex: 'The app hangs when I click Save.'
    },
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'optional', mean: {ar: 'اختياري', en: 'Not required'}, ex: 'timeout (optional): seconds to wait.'},
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'required', mean: {ar: 'إجباري', en: 'Must be provided'}, ex: 'The url parameter is required.'},
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'defaults to', mean: {ar: 'القيمة الافتراضية هي', en: 'The default value is'}, ex: 'Defaults to None.'},
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'if omitted', mean: {ar: 'إذا لم تُرسل', en: 'If not provided'}, ex: 'If omitted, the current date is used.'},
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'returns', mean: {ar: 'يُرجع', en: 'Gives back'}, ex: 'Returns a list of strings.'},
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'raises', mean: {ar: 'يرمي (خطأ)', en: 'Throws (an error)'}, ex: 'Raises KeyError if the key is not found.'},
    {
      cat: {ar: 'التوثيق', en: 'Documentation'},
      s: 2,
      term: 'iterable',
      mean: {ar: 'شيء يمكنك أن تدور عليه (list، string…)', en: 'Something you can loop over (list, string…)'},
      ex: 'Accepts any iterable, such as a list or a tuple.'
    },
    {
      cat: {ar: 'التوثيق', en: 'Documentation'},
      s: 2,
      term: 'callable',
      mean: {ar: 'شيء يمكنك أن تستدعيه مثل الدالة', en: 'Something you can call like a function'},
      ex: 'key must be a callable that takes one argument.'
    },
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'supported', mean: {ar: 'مدعوم', en: 'Works with / is allowed'}, ex: 'Only UTF-8 is supported.'},
    {cat: {ar: 'التوثيق', en: 'Documentation'}, s: 2, term: 'undo', mean: {ar: 'يُرجع في خطوة', en: 'To reverse a step'}, ex: 'This action cannot be undone.'},
    {
      cat: {ar: 'التوثيق', en: 'Documentation'},
      s: 2,
      term: 'note / warning',
      mean: {ar: 'ملاحظة / تحذير في التوثيق', en: 'A note / warning in the docs'},
      ex: 'Note: available since version 2.0.'
    },
    {
      cat: {ar: 'التوثيق', en: 'Documentation'},
      s: 2,
      term: 'backward compatible',
      mean: {ar: 'متوافق مع الإصدارات القديمة', en: 'Works with older versions'},
      ex: 'The new version is backward compatible.'
    },
    {
      cat: {ar: 'لغة الكود', en: 'Code language'},
      s: 3,
      term: 'fetch',
      mean: {ar: 'يُحضر (من مكان بعيد مثل API)', en: 'To get (from somewhere remote, like an API)'},
      ex: 'fetch_orders() gets orders from the API.'
    },
    {
      cat: {ar: 'لغة الكود', en: 'Code language'},
      s: 3,
      term: 'validate',
      mean: {ar: 'يتأكد من أنه صحيح', en: 'To check that it\'s correct'},
      ex: 'validate_email() returns True if the email is valid.'
    },
    {cat: {ar: 'لغة الكود', en: 'Code language'}, s: 3, term: 'handle', mean: {ar: 'يتعامل مع', en: 'To deal with'}, ex: 'handle_error() logs the error and sends an alert.'},
    {cat: {ar: 'لغة الكود', en: 'Code language'}, s: 3, term: 'render', mean: {ar: 'يعرض / يرسم على الشاشة', en: 'To display / draw on screen'}, ex: 'The page renders the list of products.'},
    {
      cat: {ar: 'لغة الكود', en: 'Code language'},
      s: 3,
      term: 'initialize (init)',
      mean: {ar: 'يجهّز القيم الأولية', en: 'To set up the starting values'},
      ex: 'Initialize the counter to zero.'
    },
    {
      cat: {ar: 'لغة الكود', en: 'Code language'},
      s: 3,
      term: 'TODO / FIXME',
      mean: {ar: 'لم يُنفَّذ بعد / مشكلة يجب إصلاحها', en: 'Still to be done / a problem that must be fixed'},
      ex: '# TODO: add pagination'
    },
    {
      cat: {ar: 'لغة الكود', en: 'Code language'},
      s: 3,
      term: 'docstring',
      mean: {ar: 'نص توثيق داخل الدالة', en: 'Documentation text inside a function'},
      ex: '"""Return the total price including tax."""'
    },
    {cat: {ar: 'لغة الكود', en: 'Code language'}, s: 3, term: 'snake_case / camelCase', mean: {ar: 'طرق كتابة الأسماء', en: 'Ways of writing names'}, ex: 'max_retries vs maxRetries'},
    {cat: {ar: 'لغة الكود', en: 'Code language'}, s: 3, term: 'config', mean: {ar: 'إعدادات (configuration)', en: 'Settings (configuration)'}, ex: 'Load the config from settings.json.'},
    {
      cat: {ar: 'الكتابة', en: 'Writing'},
      s: 4,
      term: 'feat / fix / docs',
      mean: {ar: 'أنواع الـ commits في Conventional Commits', en: 'Commit types in Conventional Commits'},
      ex: 'fix: handle empty email'
    },
    {
      cat: {ar: 'الكتابة', en: 'Writing'},
      s: 4,
      term: 'steps to reproduce',
      mean: {ar: 'خطوات تكرار المشكلة', en: 'The steps to make the problem happen again'},
      ex: 'Steps to reproduce: 1. Open settings 2. Click Save'
    },
    {
      cat: {ar: 'الكتابة', en: 'Writing'},
      s: 4,
      term: 'expected / actual behavior',
      mean: {ar: 'السلوك المتوقع / ما حدث فعلاً', en: 'What should happen / what actually happened'},
      ex: 'Expected: a message. Actual: a crash.'
    },
    {
      cat: {ar: 'الكتابة', en: 'Writing'},
      s: 4,
      term: 'workaround',
      mean: {ar: 'حل مؤقت إلى أن تُصلَح المشكلة', en: 'A temporary fix until the real problem is solved'},
      ex: 'As a workaround, restart the app.'
    },
    {
      cat: {ar: 'الكتابة', en: 'Writing'},
      s: 4,
      term: 'changelog',
      mean: {ar: 'سجل التغييرات بين الإصدارات', en: 'A record of changes between versions'},
      ex: 'See the changelog for breaking changes.'
    },
    {
      cat: {ar: 'الكتابة', en: 'Writing'},
      s: 4,
      term: 'breaking change',
      mean: {ar: 'تغيير يُعطّل الكود القديم', en: 'A change that breaks existing code'},
      ex: 'Version 2.0 has breaking changes.'
    },
    {
      cat: {ar: 'الكتابة', en: 'Writing'},
      s: 4,
      term: 'pull request (PR)',
      mean: {ar: 'طلب دمج تعديلاتك في المشروع', en: 'A request to merge your changes into the project'},
      ex: 'I opened a pull request with the fix.'
    },
    {cat: {ar: 'الكتابة', en: 'Writing'}, s: 4, term: 'review', mean: {ar: 'مراجعة', en: 'A review'}, ex: 'Could you review my PR?'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'set up', mean: {ar: 'يجهّز / يقوم بالإعداد', en: 'To prepare / configure'}, ex: 'I set up the server yesterday.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'figure out', mean: {ar: 'يفهم / يجد حلاً', en: 'To understand / find a solution'}, ex: 'I figured out why the test fails.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'run into', mean: {ar: 'يقابل (مشكلة)', en: 'To come across (a problem)'}, ex: 'I ran into an error with the API.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'look into', mean: {ar: 'يبحث ويحقق في', en: 'To investigate'}, ex: 'I will look into it today.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'follow up', mean: {ar: 'يتابع', en: 'To check back later'}, ex: 'I will follow up by email tomorrow.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'roll back', mean: {ar: 'يرجع إلى نسخة قديمة', en: 'To go back to an older version'}, ex: 'We rolled back the last deploy.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'heads-up', mean: {ar: 'تنبيه مسبق', en: 'An advance warning'}, ex: 'Heads-up: the server restarts at 10 PM.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'blocker', mean: {ar: 'شيء يعطّل عملك', en: 'Something that\'s stopping your work'}, ex: 'No blockers today.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'deadline', mean: {ar: 'آخر موعد', en: 'The final date'}, ex: 'The deadline is Thursday.'},
    {cat: {ar: 'التواصل', en: 'Communication'}, s: 5, term: 'ETA', mean: {ar: 'الوقت المتوقع للانتهاء', en: 'The expected time of completion'}, ex: 'What is the ETA for the fix?'},
    {cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'}, s: 6, term: 'parentheses ( )', mean: {ar: 'أقواس عادية', en: 'Round brackets'}, ex: 'print("hi") uses parentheses.'},
    {cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'}, s: 6, term: 'square brackets [ ]', mean: {ar: 'أقواس مربعة', en: 'Square brackets'}, ex: 'items[0] uses square brackets.'},
    {cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'}, s: 6, term: 'curly braces { }', mean: {ar: 'أقواس معقوفة', en: 'Curly brackets'}, ex: 'A dictionary uses curly braces.'},
    {cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'}, s: 6, term: 'underscore _', mean: {ar: 'شرطة سفلية', en: 'A low line'}, ex: 'user_id has an underscore.'},
    {cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'}, s: 6, term: 'hyphen / dash -', mean: {ar: 'شرطة', en: 'A short line'}, ex: 'my-project uses a hyphen.'},
    {cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'}, s: 6, term: 'asterisk *', mean: {ar: 'نجمة', en: 'A star symbol'}, ex: 'Use an asterisk to multiply.'},
    {
      cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'},
      s: 6,
      term: 'backslash \\',
      mean: {ar: 'شرطة مائلة عكسية', en: 'A slash leaning the other way'},
      ex: 'Windows paths use a backslash.'
    },
    {
      cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'},
      s: 6,
      term: 'colon / semicolon',
      mean: {ar: 'نقطتان : / فاصلة منقوطة ;', en: 'Colon : / semicolon ;'},
      ex: 'Python lines end with a colon before a block.'
    },
    {
      cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'},
      s: 6,
      term: 'queue',
      mean: {ar: 'طابور (تُنطق «كيو»)', en: 'A waiting line (pronounced “kyoo”)'},
      ex: 'Jobs wait in a queue.'
    },
    {
      cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'},
      s: 6,
      term: 'suite',
      mean: {ar: 'مجموعة (تُنطق «سويت»)', en: 'A set or collection (pronounced “sweet”)'},
      ex: 'Run the whole test suite.'
    },
    {
      cat: {ar: 'النطق والرموز', en: 'Pronunciation & symbols'},
      s: 6,
      term: 'sudo',
      mean: {ar: 'تشغيل أمر بصلاحيات المدير في لينكس', en: 'Running a command with admin rights on Linux'},
      ex: 'Run the command with sudo.'
    },
    {
      cat: {ar: 'المقابلات', en: 'Interviews'},
      s: 7,
      term: 'background',
      mean: {ar: 'خلفيتك (تعليم وخبرة)', en: 'Your background (education and experience)'},
      ex: 'My background is in accounting and automation.'
    },
    {cat: {ar: 'المقابلات', en: 'Interviews'}, s: 7, term: 'responsible for', mean: {ar: 'مسؤول عن', en: 'In charge of'}, ex: 'I was responsible for the database design.'},
    {cat: {ar: 'المقابلات', en: 'Interviews'}, s: 7, term: 'achieve', mean: {ar: 'يحقق', en: 'To accomplish'}, ex: 'We achieved a 40% faster response time.'},
    {cat: {ar: 'المقابلات', en: 'Interviews'}, s: 7, term: 'improve', mean: {ar: 'يحسّن', en: 'To make better'}, ex: 'I improved the report so it runs in 2 minutes.'},
    {cat: {ar: 'المقابلات', en: 'Interviews'}, s: 7, term: 'challenge', mean: {ar: 'تحدي / صعوبة', en: 'A difficulty'}, ex: 'The biggest challenge was messy data.'},
    {
      cat: {ar: 'المقابلات', en: 'Interviews'},
      s: 7,
      term: 'strength / weakness',
      mean: {ar: 'نقطة قوة / نقطة ضعف', en: 'A strong point / a weak point'},
      ex: 'My strength is solving problems step by step.'
    },
    {cat: {ar: 'المقابلات', en: 'Interviews'}, s: 7, term: 'collaborate', mean: {ar: 'يتعاون', en: 'To work together'}, ex: 'I collaborated with the sales team.'},
    {
      cat: {ar: 'المقابلات', en: 'Interviews'},
      s: 7,
      term: 'proposal',
      mean: {ar: 'عرض عمل لعميل', en: 'A job offer you send to a client'},
      ex: 'I sent a proposal for the automation project.'
    },
    {
      cat: {ar: 'المقابلات', en: 'Interviews'},
      s: 7,
      term: 'deliverable',
      mean: {ar: 'شيء سيُسلَّم فعلاً للعميل', en: 'Something you\'ll actually hand over to the client'},
      ex: 'The main deliverable is a working workflow.'
    },
    {
      cat: {ar: 'المقابلات', en: 'Interviews'},
      s: 7,
      term: 'scope',
      mean: {ar: 'حدود العمل المتفق عليه', en: 'The agreed boundaries of the work'},
      ex: 'That feature is outside the project scope.'
    },
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'noun', mean: {ar: 'اسم (شخص أو شيء أو فكرة)', en: 'a word for a person, thing or idea'}, ex: '"Server" and "user" are nouns.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'verb', mean: {ar: 'فعل', en: 'an action word'}, ex: '"Run", "fix" and "deploy" are verbs.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'adjective', mean: {ar: 'صفة', en: 'a word that describes a noun'}, ex: 'In "a fast query", "fast" is an adjective.'},
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'adverb',
      mean: {ar: 'ظرف (يصف الفعل)', en: 'a word that describes a verb'},
      ex: 'In "it runs quickly", "quickly" is an adverb.'
    },
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'pronoun', mean: {ar: 'ضمير', en: 'a word used instead of a noun'}, ex: '"It", "they" and "we" are pronouns.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'preposition', mean: {ar: 'حرف جر', en: 'a word like in, on, at'}, ex: '"In", "on" and "at" are prepositions.'},
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'conjunction',
      mean: {ar: 'أداة ربط', en: 'a word that joins parts of a sentence'},
      ex: '"And", "but" and "because" are conjunctions.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'article (a / an / the)',
      mean: {ar: 'أداة التعريف والتنكير', en: 'a, an or the'},
      ex: 'Use "an" before a vowel sound: an API, an error.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'subject',
      mean: {ar: 'الفاعل / المبتدأ', en: 'who or what does the action'},
      ex: 'In "The script failed", "the script" is the subject.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'object (grammar)',
      mean: {ar: 'المفعول به', en: 'what receives the action'},
      ex: 'In "I fixed the bug", "the bug" is the object.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'predicate',
      mean: {ar: 'الخبر (باقي الجملة بعد الفاعل)', en: 'the part of a sentence that says something about the subject'},
      ex: 'In "The build passed", "passed" is the predicate.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'clause',
      mean: {ar: 'جملة فرعية (فيها فاعل وفعل)', en: 'a group of words with a subject and a verb'},
      ex: '"If the file exists" is a clause.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'phrase',
      mean: {ar: 'عبارة (مجموعة كلمات من دون فعل كامل)', en: 'a group of words without a full subject and verb'},
      ex: '"In the config file" is a phrase.'
    },
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'tense', mean: {ar: 'زمن الفعل', en: 'the time form of a verb'}, ex: 'Use the past tense in a bug report: "It crashed."'},
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'present simple',
      mean: {ar: 'المضارع البسيط', en: 'the tense for facts and habits'},
      ex: 'The function returns a list. (present simple)'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'past simple',
      mean: {ar: 'الماضي البسيط', en: 'the tense for finished actions'},
      ex: 'I deployed the fix yesterday. (past simple)'
    },
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'present perfect', mean: {ar: 'المضارع التام', en: 'have/has + past participle'}, ex: 'I have tried restarting the server.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'present continuous', mean: {ar: 'المضارع المستمر', en: 'am/is/are + -ing'}, ex: 'I am working on the login page.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'future (will / going to)', mean: {ar: 'المستقبل', en: 'will or going to + verb'}, ex: 'I will send the report tomorrow.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'infinitive', mean: {ar: 'المصدر (to + الفعل)', en: 'to + the base form of a verb'}, ex: 'I need to update the README.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'gerund', mean: {ar: 'اسم الفعل بـ ing', en: 'a verb ending in -ing used as a noun'}, ex: 'Testing takes time.'},
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'participle',
      mean: {ar: 'اسم الفاعل/المفعول (التصريف الثالث أو ing)', en: 'the -ing or past (-ed) form of a verb'},
      ex: 'In "a broken link", "broken" is a participle.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'auxiliary verb',
      mean: {ar: 'فعل مساعد (do / be / have)', en: 'a helping verb like do, be or have'},
      ex: 'In "Does it work?", "does" is an auxiliary verb.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'modal verb',
      mean: {ar: 'فعل ناقص (can / should / must)', en: 'can, could, should, must, may, might'},
      ex: '"You must restart the app" uses a modal verb.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'irregular verb',
      mean: {ar: 'فعل شاذ في التصريف', en: 'a verb that does not add -ed in the past'},
      ex: '"Write, wrote, written" is an irregular verb.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'passive voice',
      mean: {ar: 'المبني للمجهول', en: 'the object becomes the subject: it is done'},
      ex: 'The file is created automatically. (passive voice)'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'active voice',
      mean: {ar: 'المبني للمعلوم', en: 'the subject does the action'},
      ex: 'The script creates the file. (active voice)'
    },
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'imperative', mean: {ar: 'صيغة الأمر', en: 'a command form of a verb'}, ex: '"Run the tests" is an imperative.'},
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'singular / plural', mean: {ar: 'مفرد / جمع', en: 'one / more than one'}, ex: '"Bug" is singular and "bugs" is plural.'},
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'countable / uncountable',
      mean: {ar: 'يُعدّ / لا يُعدّ', en: 'can or cannot be counted'},
      ex: '"Bug" is countable, but "information" is uncountable.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'comparative / superlative',
      mean: {ar: 'صيغة المقارنة / صيغة التفضيل', en: '-er / -est forms of adjectives'},
      ex: '"Faster" is comparative and "fastest" is superlative.'
    },
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'possessive', mean: {ar: 'صيغة الملكية', en: 'shows who owns something'}, ex: '"The user\'s email" uses the possessive form.'},
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'contraction',
      mean: {ar: 'اختصار كلمتين في كلمة (don\'t)', en: 'two words joined with an apostrophe'},
      ex: '"Doesn\'t" is a contraction of "does not".'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'subject-verb agreement',
      mean: {ar: 'توافق الفاعل مع الفعل', en: 'the verb matches a singular or plural subject'},
      ex: 'Subject-verb agreement: "The list is empty", not "are".'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'relative clause',
      mean: {ar: 'جملة الوصل (who / which / that)', en: 'a clause that starts with who, which or that'},
      ex: '"The file that you sent is empty" has a relative clause.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'conditional',
      mean: {ar: 'جملة الشرط (If)', en: 'an if sentence'},
      ex: '"If the test fails, the build stops" is a conditional.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'prefix / suffix',
      mean: {ar: 'بادئة / لاحقة', en: 'letters added before / after a word'},
      ex: '"Un-" in "undo" is a prefix; "-able" in "readable" is a suffix.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'synonym / antonym',
      mean: {ar: 'مرادف / عكس', en: 'same meaning / opposite meaning'},
      ex: '"Fast" is a synonym of "quick" and an antonym of "slow".'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'idiom',
      mean: {ar: 'تعبير اصطلاحي (معناه غير حرفي)', en: 'a phrase whose meaning is not literal'},
      ex: '"Get the ball rolling" is an idiom: start something.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'slang / jargon',
      mean: {ar: 'عامية / مصطلحات مهنة', en: 'informal words / words used by one profession'},
      ex: 'Avoid slang in a client email, and explain jargon.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'formal / informal',
      mean: {ar: 'رسمي / غير رسمي', en: 'official style / relaxed style'},
      ex: '"Dear Sir" is formal; "Hi" is informal.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'vowel / consonant',
      mean: {ar: 'حرف متحرك / حرف ساكن', en: 'a, e, i, o, u / the other letters'},
      ex: 'A, E, I, O and U are vowels; the rest are consonants.'
    },
    {cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'}, term: 'syllable', mean: {ar: 'مقطع صوتي', en: 'a unit of sound in a word'}, ex: '"Da-ta-base" has three syllables.'},
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'run-on sentence',
      mean: {ar: 'جملة طويلة ملتصقة من دون ترقيم', en: 'two sentences joined without correct punctuation'},
      ex: 'Split the run-on sentence into two short sentences.'
    },
    {
      cat: {ar: 'مصطلحات القواعد', en: 'Grammar terms'},
      term: 'sentence fragment',
      mean: {ar: 'جملة ناقصة', en: 'an incomplete sentence'},
      ex: '"Because the server was down." is a sentence fragment.'
    },
    {cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'}, term: 'comma ,', mean: {ar: 'فاصلة', en: 'the , mark'}, ex: 'Put a comma between items in a list.'},
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'period / full stop .',
      mean: {ar: 'نقطة آخر الجملة', en: 'the . mark at the end of a sentence'},
      ex: 'Do not end a commit title with a period.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'apostrophe \'',
      mean: {ar: 'علامة الفصلة العلوية (للملكية والاختصار)', en: 'the \' mark'},
      ex: 'Use an apostrophe in "it\'s" and "the user\'s".'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'quotation marks " "',
      mean: {ar: 'علامات التنصيص', en: 'the " " marks'},
      ex: 'Put the error message in quotation marks.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'exclamation mark !',
      mean: {ar: 'علامة التعجب', en: 'the ! mark'},
      ex: 'Avoid exclamation marks in formal emails.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'question mark ?',
      mean: {ar: 'علامة الاستفهام', en: 'the ? mark'},
      ex: 'End every question with a question mark.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'ellipsis …',
      mean: {ar: 'ثلاث نقاط (كلام محذوف أو ناقص)', en: 'three dots …'},
      ex: 'The loading text shows "Loading…" with an ellipsis.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'ampersand &',
      mean: {ar: 'علامة و (&)', en: 'the & mark'},
      ex: 'Query parameters are joined with an ampersand.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'hash / pound sign #',
      mean: {ar: 'علامة الشباك (#)', en: 'the # mark'},
      ex: 'In Python, a comment starts with a hash.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'capital letter',
      mean: {ar: 'حرف كبير', en: 'an uppercase letter'},
      ex: 'Start every sentence with a capital letter.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'capitalization',
      mean: {ar: 'استخدام الحروف الكبيرة بشكل صحيح', en: 'using capital letters correctly'},
      ex: 'Check the capitalization of product names like "GitHub".'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'bullet point',
      mean: {ar: 'نقطة في قائمة', en: 'an item in a list'},
      ex: 'Write each step as a bullet point.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'paragraph',
      mean: {ar: 'فقرة', en: 'a group of sentences about one idea'},
      ex: 'Keep each paragraph short in your README.'
    },
    {cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'}, term: 'heading / title', mean: {ar: 'عنوان', en: 'the title of a section'}, ex: 'Add a heading for each section.'},
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'bold / italics',
      mean: {ar: 'خط عريض / خط مايل', en: 'thick text / slanted text'},
      ex: 'Use bold for warnings and italics for names.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'abbreviation / acronym',
      mean: {ar: 'اختصار / اختصار بالحروف الأولى', en: 'a short form of a word or phrase'},
      ex: '"API" is an acronym; "e.g." is an abbreviation.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'spelling',
      mean: {ar: 'الإملاء / تهجية الكلمة', en: 'the correct letters of a word'},
      ex: 'Check the spelling before you send the email.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'proofread',
      mean: {ar: 'يراجع الكتابة قبل أن يرسلها', en: 'to read and correct text before sending'},
      ex: 'Always proofread your proposal.'
    },
    {
      cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'},
      term: 'wordy',
      mean: {ar: 'كلامه كثير من غير حاجة', en: 'using too many words'},
      ex: 'This sentence is wordy; make it shorter.'
    },
    {cat: {ar: 'علامات الترقيم والكتابة', en: 'Punctuation and writing'}, term: 'concise', mean: {ar: 'مختصر وواضح', en: 'short and clear'}, ex: 'Keep your commit messages concise.'},
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'its / it\'s',
      mean: {ar: 'الخاص به / هو (it is)', en: 'belonging to it / it is'},
      ex: 'It\'s broken because its config is missing.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'your / you\'re',
      mean: {ar: 'الخاص بك / أنت (you are)', en: 'belonging to you / you are'},
      ex: 'You\'re right, your code works.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'their / there / they\'re',
      mean: {ar: 'الخاص بهم / هناك / هم (they are)', en: 'belonging to them / in that place / they are'},
      ex: 'They\'re happy with their new server over there.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'then / than',
      mean: {ar: 'ثم / من (في المقارنة)', en: 'after that / used in comparisons'},
      ex: 'It is faster than before. Then we deployed it.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'lose / loose',
      mean: {ar: 'يضيّع / غير مربوط أو واسع', en: 'to stop having / not tight'},
      ex: 'Don\'t lose your data; a loose cable can cause that.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'affect / effect',
      mean: {ar: 'يأثّر (فعل) / تأثير (اسم)', en: 'to influence (verb) / a result (noun)'},
      ex: 'The change will affect speed; the effect is small.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'accept / except',
      mean: {ar: 'يقبل / ما عدا', en: 'to agree to / not including'},
      ex: 'We accept all files except .exe files.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'advice / advise',
      mean: {ar: 'نصيحة (اسم) / ينصح (فعل)', en: 'a suggestion (noun) / to suggest (verb)'},
      ex: 'I advise you to read the docs; that is my advice.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'further / farther',
      mean: {ar: 'أكثر (مجازاً) / أبعد (مسافة)', en: 'more (in degree) / more distance'},
      ex: 'Let\'s discuss this further; the office is farther away.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'fewer / less',
      mean: {ar: 'أقل (لما يُعدّ) / أقل (لما لا يُعدّ)', en: 'for countable / for uncountable things'},
      ex: 'Fewer errors, less time.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'principle / principal',
      mean: {ar: 'مبدأ / رئيسي', en: 'a rule / main or most important'},
      ex: 'The principal reason is a design principle.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'complement / compliment',
      mean: {ar: 'يكمّل / مجاملة', en: 'to complete / praise'},
      ex: 'The tools complement each other. Thanks for the compliment!'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'ensure / insure',
      mean: {ar: 'يتأكد / يأمّن (تأمين مالي)', en: 'to make sure / to buy insurance'},
      ex: 'Ensure the backup runs; insure the laptop.'
    },
    {cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'}, term: 'weather / whether', mean: {ar: 'الجو / إذا كان', en: 'rain and sun / if'}, ex: 'Check whether the weather API is up.'},
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'who / whom',
      mean: {ar: 'مَن (فاعل) / مَن (مفعول)', en: 'subject form / object form'},
      ex: 'Who wrote this? To whom should I send it?'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'who\'s / whose',
      mean: {ar: 'مَن هو / لمن', en: 'who is / belonging to whom'},
      ex: 'Who\'s on call? Whose laptop is this?'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'setup / set up',
      mean: {ar: 'الإعداد (اسم) / يجهّز (فعل)', en: 'the arrangement (noun) / to prepare (verb)'},
      ex: 'Set up the server; the setup takes ten minutes.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'login / log in',
      mean: {ar: 'بيانات أو صفحة الدخول / يسجّل الدخول', en: 'the sign-in (noun) / to sign in (verb)'},
      ex: 'Log in with your login details.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'everyday / every day',
      mean: {ar: 'يومي وعادي / كل يوم', en: 'ordinary / each day'},
      ex: 'I run backups every day; it\'s an everyday task.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'maybe / may be',
      mean: {ar: 'ربما / قد يكون', en: 'perhaps / might be'},
      ex: 'Maybe it\'s the cache. It may be the cache.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'lead / led',
      mean: {ar: 'يقود (مضارع) / قاد (ماضي)', en: 'to guide (present) / guided (past)'},
      ex: 'She led the project last year; now I lead it.'
    },
    {cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'}, term: 'quite / quiet', mean: {ar: 'تقريباً أو جداً / هادئ', en: 'fairly / not noisy'}, ex: 'The office is quite quiet today.'},
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'through / threw',
      mean: {ar: 'خلال أو من خلال / رمى', en: 'from one side to the other / past of throw'},
      ex: 'The app threw an error while I went through the logs.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'to / too / two',
      mean: {ar: 'إلى / أيضاً أو زيادة / اثنان', en: 'toward / also or excessive / the number 2'},
      ex: 'Two requests are too many to send to the API.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'raw / roar',
      mean: {ar: 'خام (غير معالَج) / زئير', en: 'unprocessed / a loud lion sound'},
      ex: 'Clean the raw data before the report.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'dearth / death',
      mean: {ar: 'نُدرة / موت', en: 'a lack of / the end of life'},
      ex: 'There is a dearth of good documentation.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'bear / bare',
      mean: {ar: 'يتحمّل / عارٍ أو من دون إضافات', en: 'to tolerate / basic or uncovered'},
      ex: 'Bear with me; this is a bare-bones version.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'breath / breathe',
      mean: {ar: 'نَفَس (اسم) / يتنفس (فعل)', en: 'air (noun) / to take in air (verb)'},
      ex: 'Take a deep breath and breathe slowly before the interview.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'stationary / stationery',
      mean: {ar: 'ثابت لا يتحرك / أدوات مكتبية', en: 'not moving / paper and pens'},
      ex: 'The cursor stays stationary. Order more stationery.'
    },
    {
      cat: {ar: 'كلمات تختلط على الناس', en: 'Commonly confused words'},
      term: 'borrow / lend',
      mean: {ar: 'يستعير / يُعير', en: 'to take for a while / to give for a while'},
      ex: 'Can I borrow your charger? I can lend you mine.'
    },
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'colleague', mean: {ar: 'زميل عمل', en: 'a person you work with'}, ex: 'My colleague reviewed my code.'},
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'manager / supervisor',
      mean: {ar: 'مدير / مشرف', en: 'the person in charge of you'},
      ex: 'Ask your supervisor before you change the schedule.'
    },
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'department', mean: {ar: 'قسم / إدارة', en: 'a part of a company'}, ex: 'She works in the IT department.'},
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'head of (a team)',
      mean: {ar: 'رئيس (قسم أو فريق)', en: 'the leader of a team or department'},
      ex: 'He is the head of customer services.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'employee / employer',
      mean: {ar: 'موظف / صاحب العمل', en: 'worker / the company that hires'},
      ex: 'The employer pays the employee every month.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'staff',
      mean: {ar: 'الموظفون (طاقم العمل)', en: 'the people who work in a company'},
      ex: 'All staff must use two-factor authentication.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'receptionist',
      mean: {ar: 'موظف الاستقبال', en: 'the person at the front desk'},
      ex: 'The receptionist will give you a visitor badge.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'headquarters (HQ)',
      mean: {ar: 'المقر الرئيسي', en: 'the main office of a company'},
      ex: 'Our headquarters is in Cairo.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'branch (office)',
      mean: {ar: 'فرع', en: 'a local office of a company'},
      ex: 'We are opening a new branch in Dubai.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'client / customer',
      mean: {ar: 'عميل', en: 'a person or company that buys from you'},
      ex: 'The client wants a demo on Monday.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'supplier / vendor',
      mean: {ar: 'مورّد', en: 'a company that sells to you'},
      ex: 'Our cloud vendor raised the prices.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'contract',
      mean: {ar: 'عقد', en: 'a written legal agreement'},
      ex: 'Read the contract before you sign it.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'invoice',
      mean: {ar: 'فاتورة', en: 'a bill for work or products'},
      ex: 'I will send the invoice at the end of the month.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'budget',
      mean: {ar: 'ميزانية', en: 'the money planned for something'},
      ex: 'The project is within budget.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'revenue',
      mean: {ar: 'الإيرادات', en: 'money a company earns'},
      ex: 'The new feature increased revenue by 10%.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'profit / loss',
      mean: {ar: 'ربح / خسارة', en: 'money gained / money lost'},
      ex: 'We made a profit this quarter.'
    },
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'expense', mean: {ar: 'مصروف / تكلفة', en: 'money spent'}, ex: 'Hosting is our biggest monthly expense.'},
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'quarter (Q1, Q2…)',
      mean: {ar: 'ربع سنة', en: 'three months of a business year'},
      ex: 'We plan to launch in Q3.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'annual / monthly / weekly',
      mean: {ar: 'سنوي / شهري / أسبوعي', en: 'every year / month / week'},
      ex: 'We send a weekly report and an annual summary.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'minutes (of a meeting)',
      mean: {ar: 'محضر الاجتماع', en: 'a written record of a meeting'},
      ex: 'Can someone take the meeting minutes?'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'presentation',
      mean: {ar: 'عرض تقديمي', en: 'a talk with slides'},
      ex: 'I have a presentation about the new system.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'slide / deck',
      mean: {ar: 'شريحة / ملف العرض كله', en: 'one page / the whole set of slides'},
      ex: 'I will share the deck after the meeting.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'handout',
      mean: {ar: 'ورقة توزَّع على الحضور', en: 'a printed page given to the audience'},
      ex: 'Here is a handout with the main points.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'conference call',
      mean: {ar: 'مكالمة جماعية', en: 'a phone or video call with several people'},
      ex: 'The conference call starts at 3 PM.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'appointment',
      mean: {ar: 'موعد', en: 'a planned meeting at a set time'},
      ex: 'I have an appointment with the client at ten.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'reschedule',
      mean: {ar: 'يغيّر الموعد', en: 'to change the time of a meeting'},
      ex: 'Can we reschedule the call to Thursday?'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'postpone / cancel',
      mean: {ar: 'يأجّل / يلغي', en: 'to delay / to stop a plan'},
      ex: 'We postponed the release by one week.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'available / busy',
      mean: {ar: 'متفرغ / مشغول', en: 'free / not free'},
      ex: 'Are you available for a quick call?'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'agreement / disagreement',
      mean: {ar: 'اتفاق / اختلاف', en: 'having the same / a different opinion'},
      ex: 'We reached an agreement on the deadline.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'opinion / point of view',
      mean: {ar: 'رأي / وجهة نظر', en: 'what you think'},
      ex: 'From my point of view, the design is too complex.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'suggestion / recommendation',
      mean: {ar: 'اقتراح / توصية', en: 'an idea you offer'},
      ex: 'My recommendation is to use PostgreSQL.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'complaint',
      mean: {ar: 'شكوى', en: 'a message saying something is wrong'},
      ex: 'We received a complaint about slow loading.'
    },
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'apology / apologize', mean: {ar: 'اعتذار / يعتذر', en: 'saying sorry'}, ex: 'I apologize for the delay.'},
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'refund', mean: {ar: 'استرداد المال', en: 'money given back'}, ex: 'The customer asked for a refund.'},
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'receipt', mean: {ar: 'إيصال', en: 'proof that you paid'}, ex: 'Keep the receipt for the new laptop.'},
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'delivery',
      mean: {ar: 'تسليم / توصيل', en: 'bringing or handing over something'},
      ex: 'The delivery date is next Friday.'
    },
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'workplace', mean: {ar: 'مكان العمل', en: 'where you work'}, ex: 'A good workplace has clear processes.'},
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'commute',
      mean: {ar: 'طريق العمل اليومي', en: 'the daily trip to work'},
      ex: 'Working remotely saves me a long commute.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'remote / on-site / hybrid',
      mean: {ar: 'من البيت / من المكتب / كلاهما', en: 'from home / at the office / both'},
      ex: 'The job is hybrid: two days on-site.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'shift',
      mean: {ar: 'وردية', en: 'a set period of work time'},
      ex: 'The support team works in two shifts.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'overtime',
      mean: {ar: 'ساعات عمل إضافية', en: 'extra hours after normal time'},
      ex: 'I worked overtime to finish the release.'
    },
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'leave / day off', mean: {ar: 'إجازة', en: 'time away from work'}, ex: 'I am on leave next week.'},
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'promotion', mean: {ar: 'ترقية', en: 'moving to a higher job'}, ex: 'She got a promotion to team lead.'},
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'resign / resignation',
      mean: {ar: 'يستقيل / استقالة', en: 'to leave your job'},
      ex: 'He sent his resignation last month.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'salary',
      mean: {ar: 'مرتب', en: 'money paid for work'},
      ex: 'The salary is paid on the first of the month.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'benefits',
      mean: {ar: 'مزايا (تأمين وإجازات…)', en: 'extra things a job gives you'},
      ex: 'The benefits include health insurance.'
    },
    {
      cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'},
      term: 'policy',
      mean: {ar: 'سياسة / لايحة', en: 'official rules of a company'},
      ex: 'Read the security policy before you start.'
    },
    {cat: {ar: 'إنجليزية المكتب والأعمال', en: 'Office and business English'}, term: 'confidential', mean: {ar: 'سري', en: 'secret, not to be shared'}, ex: 'This document is confidential.'},
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'speaking (on the phone)',
      mean: {ar: 'نعم، أنا (عندما يسأل عنك أحد في الهاتف)', en: 'this is me (on the phone)'},
      ex: '"Can I speak to Ahmed?" "Speaking."'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'hold on / hold the line',
      mean: {ar: 'انتظر على الخط', en: 'wait on the phone'},
      ex: 'Please hold the line while I check.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'put (someone) through',
      mean: {ar: 'يحوّل المكالمة إلى شخص', en: 'to connect a phone call to someone'},
      ex: 'I will put you through to the sales team.'
    },
    {cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'}, term: 'extension (phone)', mean: {ar: 'الرقم الداخلي', en: 'an internal phone number'}, ex: 'My extension is 204.'},
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'call back',
      mean: {ar: 'يتصل مرة أخرى / يرد الاتصال', en: 'to phone someone again'},
      ex: 'Can I call you back in ten minutes?'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'leave a message',
      mean: {ar: 'يترك رسالة', en: 'to give a message for someone'},
      ex: 'He is in a meeting. Would you like to leave a message?'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'get back to (someone)',
      mean: {ar: 'يرد على شخص لاحقاً', en: 'to reply later'},
      ex: 'I will get back to you by Friday.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'bad line / breaking up',
      mean: {ar: 'الصوت يتقطع', en: 'poor sound quality on a call'},
      ex: 'Sorry, you\'re breaking up. Can you repeat that?'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'drop (someone) a line',
      mean: {ar: 'يرسل لشخص رسالة قصيرة', en: 'to send a short message'},
      ex: 'Drop me a line if you need anything.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'contact details',
      mean: {ar: 'بيانات التواصل', en: 'phone, email and address'},
      ex: 'Here are my contact details.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'business card',
      mean: {ar: 'بطاقة عمل', en: 'a small card with your contact details'},
      ex: 'Here\'s my business card.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'sign-off',
      mean: {ar: 'ختام الرسالة', en: 'the closing words of an email'},
      ex: 'Use "Best regards" as a sign-off.'
    },
    {cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'}, term: 'regards / best regards', mean: {ar: 'مع التحية', en: 'a polite email closing'}, ex: 'Best regards, Ahmed'},
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'to whom it may concern',
      mean: {ar: 'إلى من يهمه الأمر', en: 'a formal greeting when you don\'t know the reader'},
      ex: 'Start with "To whom it may concern" if you don\'t know the name.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'cc / bcc',
      mean: {ar: 'نسخة ظاهرة / نسخة مخفية', en: 'copy / hidden copy of an email'},
      ex: 'CC your manager on this email.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'forward',
      mean: {ar: 'يعيد توجيه رسالة إلى شخص آخر', en: 'to send a received email to someone else'},
      ex: 'Please forward this email to the team.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'reply all',
      mean: {ar: 'رد على الكل', en: 'to answer everyone in the email'},
      ex: 'Don\'t reply all to a company-wide email.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'please find attached',
      mean: {ar: 'مرفق', en: 'I am sending this file with the email'},
      ex: 'Please find attached the updated invoice.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'look forward to',
      mean: {ar: 'منتظر / متشوق لـ', en: 'Waiting eagerly for'},
      ex: 'I look forward to hearing from you.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'I\'m afraid…',
      mean: {ar: 'للأسف… (بأدب)', en: 'a polite way to give bad news'},
      ex: 'I\'m afraid the server is down.'
    },
    {
      cat: {ar: 'المكالمات والإيميلات', en: 'Phone calls and emails'},
      term: 'sorry to interrupt',
      mean: {ar: 'آسف على المقاطعة', en: 'a polite way to break into a talk'},
      ex: 'Sorry to interrupt, but the client is on the phone.'
    },
    {
      cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'},
      term: 'increase / decrease',
      mean: {ar: 'زيادة / نقص', en: 'to go up / to go down'},
      ex: 'Traffic increased by 20% this month.'
    },
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'rise / fall', mean: {ar: 'يصعد / ينزل', en: 'to go up / to go down'}, ex: 'Sales rose in March and fell in April.'},
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'peak', mean: {ar: 'أعلى نقطة / الذروة', en: 'the highest point'}, ex: 'Traffic peaks at 9 PM.'},
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'drop', mean: {ar: 'هبوط مفاجئ', en: 'a sudden fall'}, ex: 'There was a sharp drop in sign-ups.'},
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'fluctuate', mean: {ar: 'يتذبذب (يصعد وينزل)', en: 'to go up and down'}, ex: 'Response times fluctuate during the day.'},
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'remain stable / steady', mean: {ar: 'يبقى ثابتاً', en: 'to stay the same'}, ex: 'The error rate remained stable.'},
    {
      cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'},
      term: 'sharply / dramatically',
      mean: {ar: 'بشكل حاد / بشكل كبير', en: 'quickly and by a lot'},
      ex: 'Costs rose dramatically after the launch.'
    },
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'gradually / slightly', mean: {ar: 'بالتدريج / قليلاً', en: 'slowly / a little'}, ex: 'Memory use grew gradually.'},
    {
      cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'},
      term: 'trend',
      mean: {ar: 'اتجاه عام', en: 'the general direction of change'},
      ex: 'The trend is clear: more users on mobile.'
    },
    {
      cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'},
      term: 'forecast',
      mean: {ar: 'توقع (للأرقام القادمة)', en: 'a prediction of future numbers'},
      ex: 'The forecast shows growth next year.'
    },
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'percentage', mean: {ar: 'نسبة مئوية', en: 'a number out of 100'}, ex: 'What percentage of users use dark mode?'},
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'average', mean: {ar: 'متوسط', en: 'Intermediate'}, ex: 'The average response time is 200 ms.'},
    {
      cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'},
      term: 'total / subtotal',
      mean: {ar: 'الإجمالي / إجمالي جزئي', en: 'the whole amount / part of it'},
      ex: 'The subtotal is before tax; the total includes it.'
    },
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'figure', mean: {ar: 'رقم (في تقرير)', en: 'a number'}, ex: 'The sales figures are in the report.'},
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'double / half', mean: {ar: 'الضعف / النصف', en: 'two times / one of two parts'}, ex: 'Our users doubled this year.'},
    {
      cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'},
      term: 'approximately / roughly',
      mean: {ar: 'تقريبًا', en: 'about, not exactly'},
      ex: 'The migration takes roughly two hours.'
    },
    {
      cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'},
      term: 'estimate (verb)',
      mean: {ar: 'يقدّر (رقم تقريبي)', en: 'to guess a number carefully'},
      ex: 'I estimate three days for this task.'
    },
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'growth', mean: {ar: 'نمو', en: 'an increase in size'}, ex: 'We saw strong growth in Q2.'},
    {cat: {ar: 'الأرقام والاتجاهات', en: 'Numbers and trends'}, term: 'decline', mean: {ar: 'تراجع', en: 'a slow decrease'}, ex: 'The old app shows a decline in users.'},
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'pivot table',
      mean: {ar: 'جدول محوري (تلخيص بيانات)', en: 'a table that summarizes data'},
      ex: 'Use a pivot table to sum sales by region.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'lookup (VLOOKUP / XLOOKUP)',
      mean: {ar: 'دالة بحث تجلب قيمة من جدول آخر', en: 'a function that finds a value in another table'},
      ex: 'Use XLOOKUP to find the price for each product.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'filter',
      mean: {ar: 'فلتر (يعرض ما يطابق شرطاً)', en: 'to show only rows that match'},
      ex: 'Filter the sheet to show only unpaid invoices.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'sort (ascending / descending)',
      mean: {ar: 'ترتيب (تصاعدي / تنازلي)', en: 'to order data (small to big / big to small)'},
      ex: 'Sort the list by date, descending.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'drop-down list',
      mean: {ar: 'قائمة منسدلة', en: 'a list you choose one value from'},
      ex: 'Add a drop-down list for the status column.'
    },
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'chart / graph', mean: {ar: 'رسم بياني', en: 'a picture of data'}, ex: 'A line chart shows the trend clearly.'},
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'bar / line / pie chart',
      mean: {ar: 'أعمدة / خطي / دائري', en: 'types of charts'},
      ex: 'Use a pie chart only for parts of a whole.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'dashboard',
      mean: {ar: 'لوحة متابعة (أرقام ورسومات)', en: 'a screen with key numbers and charts'},
      ex: 'The dashboard shows today\'s sales.'
    },
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'tracker', mean: {ar: 'ملف متابعة', en: 'a sheet that follows progress'}, ex: 'I keep a tracker for all open tasks.'},
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'template', mean: {ar: 'قالب', en: 'a ready-made layout'}, ex: 'Use the report template every week.'},
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'raw data', mean: {ar: 'بيانات خام', en: 'data before cleaning'}, ex: 'The raw data has empty rows and typos.'},
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'clean up (data)',
      mean: {ar: 'ينظّف البيانات', en: 'to fix errors in data'},
      ex: 'Clean up the names before you merge the sheets.'
    },
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'duplicate', mean: {ar: 'مكرر / ينسخ', en: 'an exact copy'}, ex: 'Remove duplicates from the email list.'},
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'blank / empty cell', mean: {ar: 'خلية فارغة', en: 'a cell with no value'}, ex: 'Blank cells break the total.'},
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'mismatch',
      mean: {ar: 'عدم تطابق', en: 'things that should match but don\'t'},
      ex: 'There is a mismatch between the two reports.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'inconsistent',
      mean: {ar: 'غير متسق (مكتوب بأشكال مختلفة)', en: 'not the same everywhere'},
      ex: 'The dates are in inconsistent formats.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'flag',
      mean: {ar: 'يضع علامة على شيء ليُراجَع', en: 'to mark something for attention'},
      ex: 'Flag any row with a missing email.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'verify / double-check',
      mean: {ar: 'يتأكد / يراجع مرة أخرى', en: 'to check that something is correct'},
      ex: 'Double-check the totals before you send the report.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'reconcile',
      mean: {ar: 'يطابق رقمين من مصدرين', en: 'to make two records agree'},
      ex: 'Reconcile the bank statement with the invoices.'
    },
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'breakdown',
      mean: {ar: 'تفصيل الرقم لأجزاء', en: 'a list of the parts of a total'},
      ex: 'Send me a breakdown of costs by month.'
    },
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'summary', mean: {ar: 'ملخص', en: 'a short version of the main points'}, ex: 'Add a one-line summary at the top.'},
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'export / import',
      mean: {ar: 'يصدّر / يستورد', en: 'to save data out / to bring data in'},
      ex: 'Export the report as CSV and import it into the database.'
    },
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'add-in', mean: {ar: 'إضافة لبرنامج', en: 'an extra tool inside an app'}, ex: 'Install the add-in to use AI inside Excel.'},
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'macro',
      mean: {ar: 'ماكرو (أوامر مسجَّلة تتكرر)', en: 'a recorded set of actions'},
      ex: 'The macro formats the report automatically.'
    },
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'criteria', mean: {ar: 'شروط / معايير', en: 'the rules used to choose data'}, ex: 'Count the rows that meet both criteria.'},
    {
      cat: {ar: 'Excel والبيانات', en: 'Excel and data'},
      term: 'sanity check',
      mean: {ar: 'فحص سريع للتأكد أن النتيجة منطقية', en: 'a quick check that a result makes sense'},
      ex: 'Do a quick sanity check on the numbers.'
    },
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'round (a number)', mean: {ar: 'يقرّب رقم', en: 'to make a number simpler'}, ex: 'Round the prices to two decimal places.'},
    {cat: {ar: 'Excel والبيانات', en: 'Excel and data'}, term: 'decimal', mean: {ar: 'عشري', en: 'the part after the dot in a number'}, ex: 'Show the percentage with one decimal.'},
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'resume / CV',
      mean: {ar: 'السيرة الذاتية', en: 'a document about your work history'},
      ex: 'Keep your CV to one or two pages.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'cover letter',
      mean: {ar: 'خطاب التقديم', en: 'a letter sent with your CV'},
      ex: 'Write a short cover letter for each job.'
    },
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'job title', mean: {ar: 'المسمّى الوظيفي', en: 'the name of your position'}, ex: 'My job title is automation developer.'},
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'position / role', mean: {ar: 'وظيفة / دور', en: 'a job'}, ex: 'I\'m applying for the backend role.'},
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'vacancy / opening',
      mean: {ar: 'وظيفة شاغرة', en: 'a job that is available'},
      ex: 'There is an opening for a junior developer.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'apply / applicant',
      mean: {ar: 'يقدّم / المتقدّم', en: 'to ask for a job / a person who asks'},
      ex: 'Over 200 applicants applied for the job.'
    },
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'candidate', mean: {ar: 'مرشّح', en: 'a person being considered for a job'}, ex: 'She is the best candidate for the role.'},
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'recruiter / HR',
      mean: {ar: 'مسؤول التوظيف / الموارد البشرية', en: 'a person who finds people for jobs'},
      ex: 'The recruiter called me for a first interview.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'fresher / entry-level',
      mean: {ar: 'خريج جديد / مستوى مبتدئ', en: 'a new graduate / the first level'},
      ex: 'This is an entry-level role for freshers.'
    },
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'internship', mean: {ar: 'تدريب', en: 'a short training job'}, ex: 'I did a three-month internship.'},
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'full-time / part-time',
      mean: {ar: 'دوام كامل / دوام جزئي', en: 'a whole working week / some hours only'},
      ex: 'The job is part-time, 20 hours a week.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'freelance',
      mean: {ar: 'عمل حر', en: 'working for yourself for different clients'},
      ex: 'I work freelance on automation projects.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'qualifications',
      mean: {ar: 'المؤهلات', en: 'degrees, courses and certificates'},
      ex: 'List your qualifications and certificates.'
    },
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'degree', mean: {ar: 'شهادة جامعية', en: 'a university qualification'}, ex: 'I have a degree in computer science.'},
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'work experience',
      mean: {ar: 'الخبرة العملية', en: 'the jobs you have done'},
      ex: 'Put your work experience first on your CV.'
    },
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'achievement', mean: {ar: 'إنجاز', en: 'something you did well'}, ex: 'Mention one achievement with a number.'},
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'competencies / soft skills',
      mean: {ar: 'الكفاءات / المهارات الشخصية', en: 'personal skills for working with others'},
      ex: 'Teamwork and communication are soft skills.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'aptitude test',
      mean: {ar: 'اختبار قدرات', en: 'a test of logic and ability'},
      ex: 'The first round is an online aptitude test.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'technical round / HR round',
      mean: {ar: 'مقابلة فنية / مقابلة الموارد البشرية', en: 'the interview about skills / about you and the company'},
      ex: 'The technical round has coding questions.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'group discussion',
      mean: {ar: 'نقاش جماعي', en: 'a task where candidates discuss a topic'},
      ex: 'Speak clearly in the group discussion.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'interviewer',
      mean: {ar: 'الشخص الذي يُجري المقابلة', en: 'the person who asks the questions'},
      ex: 'Ask the interviewer about the team.'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'relocate',
      mean: {ar: 'ينتقل للعيش في مكان آخر', en: 'to move to another city for work'},
      ex: 'Are you willing to relocate?'
    },
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'references',
      mean: {ar: 'مراجع (أشخاص يشهدون لعملك)', en: 'people who can describe your work'},
      ex: 'References are available on request.'
    },
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'job offer', mean: {ar: 'عرض عمل', en: 'a company\'s offer to hire you'}, ex: 'I accepted the job offer.'},
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'career goals', mean: {ar: 'أهدافك المهنية', en: 'Your career goals'}, ex: 'Talk about your career goals clearly.'},
    {
      cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'},
      term: 'hobbies / interests',
      mean: {ar: 'هوايات / اهتمامات', en: 'things you enjoy doing'},
      ex: 'Keep the hobbies section short.'
    },
    {cat: {ar: 'التوظيف والـ CV', en: 'Hiring and your CV'}, term: 'portfolio', mean: {ar: 'معرض أعمالك', en: 'examples of your work'}, ex: 'Add a link to your portfolio on GitHub.'},
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'object-oriented programming (OOP)',
      mean: {ar: 'البرمجة الكائنية', en: 'programming with classes and objects'},
      ex: 'Java is built around object-oriented programming.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'encapsulation',
      mean: {ar: 'التغليف (إخفاء التفاصيل داخل الكلاس)', en: 'hiding data inside a class'},
      ex: 'Encapsulation keeps the balance private.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'abstraction',
      mean: {ar: 'التجريد (إظهار المهم فقط)', en: 'showing only what is needed'},
      ex: 'Abstraction hides how the database works.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'polymorphism',
      mean: {ar: 'تعدد الأشكال', en: 'one interface, many forms'},
      ex: 'Polymorphism lets Dog and Cat both use speak().'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'interface',
      mean: {ar: 'واجهة (عقد دوال يجب تنفيذها)', en: 'a set of methods a class must have'},
      ex: 'Every payment class implements the same interface.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'abstract class',
      mean: {ar: 'كلاس مجرد (لا يمكن إنشاء object منه)', en: 'a class you cannot create objects from'},
      ex: 'Shape is an abstract class.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'subclass / superclass',
      mean: {ar: 'كلاس ابن / كلاس أب', en: 'child class / parent class'},
      ex: 'Admin is a subclass of User.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'override',
      mean: {ar: 'يعيد تعريف دالة في الكلاس الابن', en: 'to replace a parent method in a child class'},
      ex: 'The subclass overrides the save() method.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'overload',
      mean: {ar: 'دوال بالاسم نفسه وparameters مختلفة', en: 'same method name with different parameters'},
      ex: 'Overload add() for ints and floats.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'static',
      mean: {ar: 'ثابت على مستوى الكلاس', en: 'belongs to the class itself'},
      ex: 'A static method belongs to the class, not the object.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'access modifier (public / private)',
      mean: {ar: 'محدد الوصول', en: 'who can see a field or method'},
      ex: 'Make the password field private.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'destructor',
      mean: {ar: 'الدالة التي تُستدعى عند حذف الكائن', en: 'code that runs when an object is removed'},
      ex: 'The destructor closes the file.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'getter / setter',
      mean: {ar: 'دالة قراءة / دالة تعديل', en: 'methods to read / change a field'},
      ex: 'Use a setter to validate the new email.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'generic',
      mean: {ar: 'نوع عام يعمل مع أي نوع', en: 'code that works with many types'},
      ex: 'A generic list can hold any type.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'design pattern',
      mean: {ar: 'نمط تصميم', en: 'a common solution to a design problem'},
      ex: 'Singleton is a common design pattern.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'instantiate',
      mean: {ar: 'ينشئ object من كلاس', en: 'to create an object from a class'},
      ex: 'Instantiate the class with new User().'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'declare',
      mean: {ar: 'يعرّف (متغير أو دالة)', en: 'to introduce a variable or function'},
      ex: 'Declare the variable before you use it.'
    },
    {
      cat: {ar: 'البرمجة الكائنية (OOP)', en: 'Object-oriented programming (OOP)'},
      term: 'invoke / call',
      mean: {ar: 'يستدعي (دالة)', en: 'to run a function'},
      ex: 'The button invokes the save function.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'data structure',
      mean: {ar: 'هيكل بيانات', en: 'a way to organize data'},
      ex: 'Choose the right data structure first.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'stack (LIFO)',
      mean: {ar: 'مكدّس (آخر داخل أول خارج)', en: 'last in, first out'},
      ex: 'Undo uses a stack.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'queue (FIFO)',
      mean: {ar: 'طابور (أول داخل أول خارج)', en: 'first in, first out'},
      ex: 'Print jobs wait in a queue.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'linked list',
      mean: {ar: 'قائمة متصلة', en: 'nodes connected by pointers'},
      ex: 'Each node in a linked list points to the next.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'tree / binary tree',
      mean: {ar: 'شجرة / شجرة ثنائية', en: 'a hierarchy of nodes'},
      ex: 'Folders form a tree.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'graph (data structure)',
      mean: {ar: 'رسم بياني (عقد ووصلات)', en: 'nodes connected by edges'},
      ex: 'A map app uses a graph of roads.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'heap',
      mean: {ar: 'هيب (منطقة ذاكرة أو شجرة أولويات)', en: 'a memory area / a priority tree'},
      ex: 'Objects are stored on the heap.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'pointer',
      mean: {ar: 'مؤشر (عنوان في الذاكرة)', en: 'a variable that holds an address'},
      ex: 'In C, a pointer stores a memory address.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'binary search',
      mean: {ar: 'بحث ثنائي', en: 'searching by halving a sorted list'},
      ex: 'Binary search only works on sorted data.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'sorting algorithm',
      mean: {ar: 'خوارزمية ترتيب', en: 'a method to order data'},
      ex: 'Merge sort is a fast sorting algorithm.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'time complexity (Big O)',
      mean: {ar: 'تعقيد الوقت', en: 'how run time grows with input size'},
      ex: 'This loop has O(n) time complexity.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'iteration / iterative',
      mean: {ar: 'تكرار / تكراري', en: 'repeating with a loop'},
      ex: 'The iterative version uses a loop instead of recursion.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'traverse',
      mean: {ar: 'يمر على كل العناصر', en: 'to visit every item'},
      ex: 'Traverse the tree to print every node.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'matrix',
      mean: {ar: 'مصفوفة ثنائية (صفوف وأعمدة)', en: 'a grid of rows and columns'},
      ex: 'A spreadsheet is like a matrix.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'vector',
      mean: {ar: 'متجه / مصفوفة ديناميكية', en: 'a list of numbers'},
      ex: 'Embeddings are stored as vectors.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'primitive type',
      mean: {ar: 'نوع أساسي (int, bool…)', en: 'a basic built-in type'},
      ex: 'int and bool are primitive types.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'null pointer',
      mean: {ar: 'مؤشر فارغ', en: 'a pointer that points to nothing'},
      ex: 'A null pointer causes a crash.'
    },
    {
      cat: {ar: 'هياكل البيانات والخوارزميات', en: 'Data structures and algorithms'},
      term: 'overflow',
      mean: {ar: 'تجاوز الحد', en: 'going beyond the allowed size'},
      ex: 'Deep recursion can cause a stack overflow.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'operating system (OS)',
      mean: {ar: 'نظام التشغيل', en: 'software that runs the computer'},
      ex: 'Which operating system do you use?'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'compiler / interpreter',
      mean: {ar: 'مترجم كامل / مترجم سطر بسطر', en: 'translates all code first / runs code line by line'},
      ex: 'Python uses an interpreter; C uses a compiler.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'compile time / runtime',
      mean: {ar: 'وقت الترجمة / وقت التشغيل', en: 'when code is built / when it runs'},
      ex: 'This error happens at runtime, not compile time.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'garbage collection',
      mean: {ar: 'تنظيف الذاكرة تلقائياً', en: 'automatic freeing of unused memory'},
      ex: 'Java uses garbage collection.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'deadlock',
      mean: {ar: 'قفل متبادل (عمليتان تنتظر كل منهما الأخرى)', en: 'processes stuck waiting for each other'},
      ex: 'Two threads waiting for each other cause a deadlock.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'multitasking',
      mean: {ar: 'تشغيل عدة أشياء في الوقت نفسه', en: 'running many tasks at once'},
      ex: 'The OS handles multitasking.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'virtual memory',
      mean: {ar: 'الذاكرة الافتراضية', en: 'disk space used as extra memory'},
      ex: 'Virtual memory uses the disk when RAM is full.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'kernel',
      mean: {ar: 'نواة نظام التشغيل', en: 'the core of an operating system'},
      ex: 'The kernel manages the hardware.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'DBMS / RDBMS',
      mean: {ar: 'نظام إدارة قواعد البيانات', en: 'database management system'},
      ex: 'PostgreSQL is an RDBMS.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'relational database',
      mean: {ar: 'قاعدة بيانات علائقية (جداول مرتبطة)', en: 'a database of linked tables'},
      ex: 'A relational database uses tables and keys.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'normalization',
      mean: {ar: 'تنظيم الجداول لمنع التكرار', en: 'organizing tables to avoid repetition'},
      ex: 'Normalization removes duplicate data.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'index (database)',
      mean: {ar: 'فهرس لتسريع البحث', en: 'a structure that speeds up searches'},
      ex: 'Add an index on the email column.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'transaction',
      mean: {ar: 'عملية كاملة إما تنجح كلها أو تُلغى', en: 'a group of steps that succeed or fail together'},
      ex: 'Wrap the payment in a transaction.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'stored procedure',
      mean: {ar: 'إجراء مخزّن في قاعدة البيانات', en: 'saved SQL code in the database'},
      ex: 'The report runs a stored procedure.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'entity',
      mean: {ar: 'كيان (شيء تُخزَّن بياناته)', en: 'a thing stored in a database'},
      ex: 'Customer and Order are entities.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'constraint',
      mean: {ar: 'قيد على البيانات', en: 'a rule on data'},
      ex: 'A UNIQUE constraint stops duplicate emails.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'protocol',
      mean: {ar: 'بروتوكول (قواعد تواصل)', en: 'rules for communication'},
      ex: 'HTTP is a protocol.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'router',
      mean: {ar: 'راوتر', en: 'a device that sends network traffic'},
      ex: 'Restart the router if the network is slow.'
    },
    {
      cat: {ar: 'نظم التشغيل وقواعد البيانات', en: 'Operating systems and databases'},
      term: 'configuration management',
      mean: {ar: 'إدارة الإعدادات', en: 'keeping settings controlled and tracked'},
      ex: 'We use configuration management for all servers.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'agile',
      mean: {ar: 'أجايل (عمل على دفعات قصيرة ومرنة)', en: 'working in short, flexible cycles'},
      ex: 'Our team works in an agile way.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'scrum',
      mean: {ar: 'سكرام (نظام أجايل بالسبرنتات)', en: 'an agile framework with sprints'},
      ex: 'In Scrum, we plan every two weeks.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'waterfall',
      mean: {ar: 'الشلال (مراحل متتالية)', en: 'a model with fixed phases in order'},
      ex: 'The waterfall model finishes one phase before the next.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'user story',
      mean: {ar: 'قصة مستخدم (طلب من وجهة نظر المستخدم)', en: 'a feature described from the user\'s side'},
      ex: 'As a user, I want to reset my password.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'stand-up (daily)',
      mean: {ar: 'اجتماع يومي قصير', en: 'a short daily team meeting'},
      ex: 'The stand-up takes 15 minutes.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'scrum master / product owner',
      mean: {ar: 'منظّم السكرام / صاحب المنتج', en: 'the process coach / the person who owns the backlog'},
      ex: 'The product owner sets the priorities.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'velocity',
      mean: {ar: 'سرعة الفريق في السبرنت', en: 'how much work a team finishes per sprint'},
      ex: 'Our velocity is about 30 points.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'microservices / monolith',
      mean: {ar: 'خدمات صغيرة منفصلة / تطبيق واحد كبير', en: 'many small services / one big app'},
      ex: 'We split the monolith into microservices.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'continuous integration',
      mean: {ar: 'دمج الكود باستمرار مع اختبار تلقائي', en: 'merging and testing code often'},
      ex: 'Continuous integration runs the tests on every push.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'acceptance testing',
      mean: {ar: 'اختبار القبول', en: 'testing that the software meets the needs'},
      ex: 'The client does the acceptance testing.'
    },
    {
      cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'},
      term: 'lifecycle',
      mean: {ar: 'دورة الحياة', en: 'all stages from start to end'},
      ex: 'Testing is part of the software lifecycle.'
    },
    {cat: {ar: 'منهجيات العمل (Agile)', en: 'Ways of working (Agile)'}, term: 'methodology', mean: {ar: 'منهجية', en: 'a way of working'}, ex: 'Which methodology does your team use?'},
    {
      cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'},
      term: 'leverage',
      mean: {ar: 'يستفيد من / يستغل', en: 'to use something to get a result'},
      ex: 'We leverage AI to sort support emails.'
    },
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'implement', mean: {ar: 'ينفّذ', en: 'to build and put into action'}, ex: 'I implemented the new login flow.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'maintain', mean: {ar: 'يصون ويحافظ على', en: 'to keep working well'}, ex: 'I maintain three n8n workflows.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'ensure', mean: {ar: 'يضمن / يتأكد أن', en: 'to make certain'}, ex: 'Ensure the backup runs every night.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'provide', mean: {ar: 'يوفّر', en: 'to give or supply'}, ex: 'The API provides weather data.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'require', mean: {ar: 'يتطلّب', en: 'to need'}, ex: 'This task requires admin access.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'allocate', mean: {ar: 'يخصّص', en: 'to give for a purpose'}, ex: 'Allocate two days for testing.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'retrieve', mean: {ar: 'يجلب / يسترجع', en: 'to get back or fetch'}, ex: 'The script retrieves the latest orders.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'clarify', mean: {ar: 'يوضّح', en: 'Explain more clearly'}, ex: 'Could you clarify the requirements?'},
    {
      cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'},
      term: 'delegate',
      mean: {ar: 'يفوّض شخصاً لتنفيذ مهمة', en: 'to give a task to someone else'},
      ex: 'Delegate the testing to the QA team.'
    },
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'analyze', mean: {ar: 'يحلّل', en: 'to study in detail'}, ex: 'Analyze the logs before you change anything.'},
    {
      cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'},
      term: 'optimize',
      mean: {ar: 'يحسّن الأداء', en: 'to make faster or better'},
      ex: 'We optimized the query and it is 10x faster.'
    },
    {
      cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'},
      term: 'enable / disable',
      mean: {ar: 'يفعّل / يعطّل', en: 'to turn on / to turn off'},
      ex: 'Enable two-factor authentication.'
    },
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'specify', mean: {ar: 'يحدد بالضبط', en: 'to state exactly'}, ex: 'Specify the date format in the settings.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'facilitate', mean: {ar: 'يسهّل', en: 'to make easier'}, ex: 'The new tool facilitates code reviews.'},
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'utilize', mean: {ar: 'يستخدم (رسمي)', en: 'to use (formal)'}, ex: 'Utilize the existing API instead of a new one.'},
    {
      cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'},
      term: 'differentiate',
      mean: {ar: 'يفرّق بين', en: 'to show the difference'},
      ex: 'Differentiate between a class and an object.'
    },
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'depict', mean: {ar: 'يوضّح بالرسم / يصوّر', en: 'to show in a picture'}, ex: 'The diagram depicts the data flow.'},
    {
      cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'},
      term: 'manipulate (data)',
      mean: {ar: 'يعدّل ويتحكم في البيانات', en: 'to change or process data'},
      ex: 'Use pandas to manipulate the data.'
    },
    {cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'}, term: 'summarize', mean: {ar: 'يلخّص', en: 'to give the main points'}, ex: 'Summarize the meeting in three points.'},
    {
      cat: {ar: 'أفعال مهمة في العمل', en: 'Useful work verbs'},
      term: 'meet a deadline',
      mean: {ar: 'يلحق بالموعد النهائي', en: 'to finish on time'},
      ex: 'We met the deadline with one day to spare.'
    },
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'ASAP', mean: {ar: 'في أسرع وقت (as soon as possible)', en: 'as soon as possible'}, ex: 'Please fix the login bug ASAP.'},
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'FYI', mean: {ar: 'للعلم (for your information)', en: 'for your information'}, ex: 'FYI: the API key expires next week.'},
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'LGTM', mean: {ar: 'يبدو جيداً وأوافق (looks good to me)', en: 'looks good to me (approval)'}, ex: 'LGTM, merging now.'},
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'PTAL',
      mean: {ar: 'ألقِ نظرة أخرى من فضلك (please take another look)', en: 'please take another look'},
      ex: 'I fixed your comments. PTAL.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'WIP',
      mean: {ar: 'ما زلت أعمل عليه (work in progress)', en: 'work in progress, not finished'},
      ex: 'WIP: please do not merge this PR yet.'
    },
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'TL;DR', mean: {ar: 'الخلاصة باختصار', en: 'the short summary'}, ex: 'TL;DR: the bug is fixed in version 2.1.'},
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'IMO / IMHO', mean: {ar: 'في رأيي (in my opinion)', en: 'in my (humble) opinion'}, ex: 'IMO, this function is too long.'},
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'EOD', mean: {ar: 'آخر اليوم (end of day)', en: 'end of day'}, ex: 'I will send the report by EOD.'},
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'OOO', mean: {ar: 'خارج المكتب / في إجازة (out of office)', en: 'out of office / on leave'}, ex: 'I\'m OOO on Thursday.'},
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'AFAIK',
      mean: {ar: 'على حد علمي (as far as I know)', en: 'as far as I know'},
      ex: 'AFAIK, the API does not support webhooks.'
    },
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'TBD', mean: {ar: 'لم يتحدد بعد (to be decided)', en: 'to be decided'}, ex: 'Release date: TBD.'},
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'N/A',
      mean: {ar: 'لا ينطبق / غير متاح (not applicable)', en: 'not applicable / not available'},
      ex: 'Environment: N/A (the problem is in the docs).'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'e.g. / i.e.',
      mean: {ar: 'على سبيل المثال / أي بالتحديد', en: 'for example / that is (exactly)'},
      ex: 'Use a free API, e.g. Open-Meteo.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'PR / MR',
      mean: {ar: 'طلب دمج (pull request / merge request)', en: 'pull request / merge request'},
      ex: 'Please open a PR against the main branch.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'CI/CD',
      mean: {ar: 'التكامل والنشر المستمر', en: 'continuous integration and delivery'},
      ex: 'The CI/CD pipeline runs the tests on every push.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'MVP',
      mean: {ar: 'أبسط نسخة عاملة من المنتج (minimum viable product)', en: 'minimum viable product: the simplest working version'},
      ex: 'Let\'s ship an MVP first and add features later.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'POC',
      mean: {ar: 'تجربة لإثبات أن الفكرة تنجح (proof of concept)', en: 'proof of concept: a test that the idea works'},
      ex: 'I built a quick POC to test the idea.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'QA',
      mean: {ar: 'ضمان الجودة والاختبار (quality assurance)', en: 'quality assurance and testing'},
      ex: 'The QA team found three bugs.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'SLA',
      mean: {ar: 'اتفاقية مستوى الخدمة (service level agreement)', en: 'service level agreement'},
      ex: 'Our SLA promises 99.9% uptime.'
    },
    {
      cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'},
      term: 'KPI',
      mean: {ar: 'مؤشر أداء رئيسي (key performance indicator)', en: 'key performance indicator'},
      ex: 'Response time is our main KPI.'
    },
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'DM', mean: {ar: 'رسالة خاصة (direct message)', en: 'direct message'}, ex: 'Send me a DM with the details.'},
    {cat: {ar: 'اختصارات العمل', en: 'Work abbreviations'}, term: 'BTW', mean: {ar: 'بالمناسبة (by the way)', en: 'by the way'}, ex: 'BTW, the staging server is down.'},
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'log in / log out',
      mean: {ar: 'يسجّل الدخول / يسجّل الخروج', en: 'to sign in / to sign out'},
      ex: 'Log in with your work email.'
    },
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'sign up', mean: {ar: 'ينشئ حساباً جديداً', en: 'to create a new account'}, ex: 'Sign up for a free account.'},
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'back up',
      mean: {ar: 'يأخذ نسخة احتياطية', en: 'to make a backup copy'},
      ex: 'Back up the database before the update.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'shut down',
      mean: {ar: 'يغلق (جهازاً أو خدمة)', en: 'to turn off (a device or service)'},
      ex: 'We will shut down the old server next week.'
    },
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'clean up', mean: {ar: 'ينظّف / يرتّب', en: 'to clean / to tidy'}, ex: 'I cleaned up the code before the review.'},
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'break down',
      mean: {ar: 'يقسّم إلى أجزاء صغيرة (أو يتعطل)', en: 'to split into small parts (or to stop working)'},
      ex: 'Break down the task into smaller steps.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'come up with',
      mean: {ar: 'يخرج بفكرة أو حل', en: 'to think of an idea or solution'},
      ex: 'We came up with a simpler solution.'
    },
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'find out', mean: {ar: 'يكتشف / يعرف', en: 'to discover / to learn'}, ex: 'I found out why the test fails.'},
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'go over', mean: {ar: 'يراجع', en: 'to review'}, ex: 'Let\'s go over the requirements again.'},
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'point out', mean: {ar: 'ينبّه على', en: 'to draw attention to'}, ex: 'Thanks for pointing out the typo.'},
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'reach out', mean: {ar: 'يتواصل مع', en: 'to contact'}, ex: 'Feel free to reach out if you have questions.'},
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'sort out', mean: {ar: 'يحل / يضبط', en: 'to solve / to fix'}, ex: 'I sorted out the permission issue.'},
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'wrap up', mean: {ar: 'يختم / يُنهي', en: 'to finish / to close'}, ex: 'Let\'s wrap up the meeting.'},
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'spin up',
      mean: {ar: 'يشغّل (سيرفر أو بيئة) بسرعة', en: 'to start (a server or environment) quickly'},
      ex: 'Spin up a new container for testing.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'fall back (on)',
      mean: {ar: 'يرجع إلى بديل', en: 'to use as a backup option'},
      ex: 'If the API fails, fall back on the cached data.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'carry out',
      mean: {ar: 'ينفّذ', en: 'to build and put into action'},
      ex: 'We carried out the migration last night.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'check out',
      mean: {ar: 'ينظر إلى / ينتقل إلى فرع في Git', en: 'to look at / to switch to a branch in Git'},
      ex: 'Check out the new branch and run the tests.'
    },
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'put off', mean: {ar: 'يؤجّل', en: 'to delay'}, ex: 'We put off the release until Monday.'},
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'turn on / turn off',
      mean: {ar: 'يشغّل / يطفئ', en: 'to switch on / to switch off'},
      ex: 'Turn off notifications during the demo.'
    },
    {cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'}, term: 'work out', mean: {ar: 'يحل / ينجح', en: 'to solve / to succeed'}, ex: 'The new approach worked out well.'},
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'give up',
      mean: {ar: 'يستسلم / يتوقف', en: 'to quit / to stop trying'},
      ex: 'Don\'t give up — read the error again.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'look up',
      mean: {ar: 'يبحث عن معلومة', en: 'to search for information'},
      ex: 'Look up the word in the dictionary.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'scale up',
      mean: {ar: 'يزيد الموارد', en: 'to add more resources'},
      ex: 'We scaled up the database for the sale.'
    },
    {
      cat: {ar: 'أفعال مركّبة (Phrasal verbs)', en: 'Phrasal verbs'},
      term: 'plug in',
      mean: {ar: 'يوصّل / يضع (قيمة أو جهازاً)', en: 'to connect / to insert (a value or device)'},
      ex: 'Plug in your API key here.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'prompt',
      mean: {ar: 'التعليمات أو السؤال الذي تكتبه للنموذج', en: 'the instructions or question you write for the model'},
      ex: 'Write a clear prompt with one example.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'model',
      mean: {ar: 'النموذج (مثل نموذج لغة)', en: 'the model (such as a language model)'},
      ex: 'Which model are you using for the summaries?'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'token (AI)',
      mean: {ar: 'جزء من كلمة، ويحسب به النموذج الطول والتكلفة', en: 'a piece of a word; the model counts length and cost in tokens'},
      ex: 'The response used 800 tokens.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'context window',
      mean: {ar: 'أقصى كمية نص يستطيع النموذج رؤيتها مرة واحدة', en: 'the most text the model can see at once'},
      ex: 'The document is too long for the context window.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'hallucination',
      mean: {ar: 'أن يؤلّف النموذج معلومة خاطئة بثقة', en: 'when the model confidently makes up wrong information'},
      ex: 'Always check the facts because of hallucinations.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'fine-tuning',
      mean: {ar: 'تدريب إضافي لنموذج على بياناتك', en: 'extra training of a model on your data'},
      ex: 'Try better prompts before fine-tuning.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'embedding',
      mean: {ar: 'تمثيل النص كأرقام لتقارن المعاني', en: 'text represented as numbers to compare meanings'},
      ex: 'We store an embedding for every document.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'inference',
      mean: {ar: 'تشغيل النموذج ليُخرج إجابة', en: 'running the model to get an answer'},
      ex: 'Inference takes about two seconds.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'training data',
      mean: {ar: 'البيانات التي تدرّب عليها النموذج', en: 'the data the model was trained on'},
      ex: 'The training data ends in 2024.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'dataset',
      mean: {ar: 'مجموعة بيانات', en: 'a collection of data'},
      ex: 'Split the dataset into training and test sets.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'agent',
      mean: {ar: 'برنامج يستخدم نموذجاً وأدوات لينفّذ مهام', en: 'a program that uses a model and tools to do tasks'},
      ex: 'The agent reads emails and creates tasks.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'RAG',
      mean: {ar: 'تجلب معلومات من مصادرك وتعطيها للنموذج قبل أن يجيب (retrieval-augmented generation)', en: 'fetching facts from your sources and giving them to the model before it answers'},
      ex: 'We use RAG so the answers come from our docs.'
    },
    {
      cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'},
      term: 'temperature',
      mean: {ar: 'إعداد يتحكم في عشوائية الإجابة', en: 'a setting that controls how random the answer is'},
      ex: 'Use a low temperature for consistent answers.'
    },
    {cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'}, term: 'accuracy', mean: {ar: 'الدقة', en: 'accuracy'}, ex: 'The model\'s accuracy is 92%.'},
    {cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'}, term: 'bias', mean: {ar: 'تحيّز', en: 'bias'}, ex: 'Check the results for bias.'},
    {cat: {ar: 'الذكاء الاصطناعي', en: 'Artificial intelligence'}, term: 'output', mean: {ar: 'الناتج', en: 'output'}, ex: 'Validate the model output before you save it.'},
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'deploy',
      mean: {ar: 'ينشر نسخة جديدة على السيرفر', en: 'to publish a new version to the server'},
      ex: 'We deploy every Tuesday.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'staging / production',
      mean: {ar: 'بيئة التجربة / البيئة الحقيقية', en: 'test environment / live environment'},
      ex: 'Test it on staging before production.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'container',
      mean: {ar: 'حاوية تشغّل البرنامج بكل احتياجاته', en: 'a container that runs a program with everything it needs'},
      ex: 'Each service runs in its own container.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'Docker image',
      mean: {ar: 'قالب يُنشأ منه الـ container', en: 'the template a container is made from'},
      ex: 'Build the Docker image and push it to the registry.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'pipeline',
      mean: {ar: 'سلسلة خطوات آلية (build ثم test ثم deploy)', en: 'an automatic chain of steps (build, then test, then deploy)'},
      ex: 'The pipeline failed at the test step.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'build',
      mean: {ar: 'تجميع الكود في نسخة جاهزة للتشغيل', en: 'packaging the code into a runnable version'},
      ex: 'The build takes five minutes.'
    },
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'log / logs', mean: {ar: 'سجل الأحداث', en: 'the record of events'}, ex: 'Check the logs to see what happened.'},
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'monitoring', mean: {ar: 'مراقبة النظام', en: 'watching the system'}, ex: 'Set up monitoring for the payment service.'},
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'uptime / downtime',
      mean: {ar: 'وقت التشغيل / وقت التوقف', en: 'time running / time stopped'},
      ex: 'We had ten minutes of downtime last night.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'load balancer',
      mean: {ar: 'موزّع الحمل بين السيرفرات', en: 'spreads load across servers'},
      ex: 'The load balancer sends traffic to three servers.'
    },
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'scalability', mean: {ar: 'قابلية التوسّع', en: 'the ability to grow'}, ex: 'Scalability matters when users grow fast.'},
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'hotfix', mean: {ar: 'إصلاح سريع وعاجل', en: 'a quick, urgent fix'}, ex: 'We released a hotfix for the login bug.'},
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'release', mean: {ar: 'إصدار', en: 'a release (version)'}, ex: 'The next release includes dark mode.'},
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'hosting', mean: {ar: 'استضافة', en: 'hosting'}, ex: 'GitHub Pages offers free hosting for static sites.'},
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'domain / DNS',
      mean: {ar: 'اسم الموقع / نظام أسماء النطاقات', en: 'the site name / the domain name system'},
      ex: 'Point the domain to the server in the DNS settings.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'SSH',
      mean: {ar: 'اتصال آمن بسيرفر من بعيد', en: 'a secure connection to a remote server'},
      ex: 'Connect to the server over SSH.'
    },
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'port', mean: {ar: 'منفذ', en: 'a port'}, ex: 'n8n runs on port 5678 by default.'},
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'localhost',
      mean: {ar: 'جهازك أنت (السيرفر المحلي)', en: 'your own machine (the local server)'},
      ex: 'Open localhost:3000 in your browser.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'webhook',
      mean: {ar: 'رابط يستقبل البيانات فور وقوع حدث', en: 'a URL that receives data as soon as an event happens'},
      ex: 'Stripe sends a webhook when a payment succeeds.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'cron job',
      mean: {ar: 'مهمة مجدولة تتكرر آلياً', en: 'a scheduled task that repeats automatically'},
      ex: 'A cron job runs the backup every night.'
    },
    {
      cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'},
      term: 'rate limit',
      mean: {ar: 'أقصى عدد طلبات مسموح به في وقت معيّن', en: 'the most requests allowed in a period of time'},
      ex: 'We hit the rate limit of 60 requests per minute.'
    },
    {cat: {ar: 'DevOps والسحابة', en: 'DevOps and the cloud'}, term: 'latency', mean: {ar: 'التأخير في الرد', en: 'the delay in responding'}, ex: 'Latency is higher for users in Europe.'},
    {cat: {ar: 'الأمان', en: 'Security'}, term: 'vulnerability', mean: {ar: 'ثغرة', en: 'a security hole'}, ex: 'The update fixes a security vulnerability.'},
    {cat: {ar: 'الأمان', en: 'Security'}, term: 'patch', mean: {ar: 'تحديث يصلح مشكلة', en: 'an update that fixes a problem'}, ex: 'Apply the security patch today.'},
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'credentials',
      mean: {ar: 'بيانات الدخول (اسم وكلمة سر أو مفاتيح)', en: 'login details (name and password or keys)'},
      ex: 'Never share your credentials in chat.'
    },
    {cat: {ar: 'الأمان', en: 'Security'}, term: 'API key', mean: {ar: 'مفتاح الوصول إلى الـ API', en: 'the key to access an API'}, ex: 'Store the API key in an environment variable.'},
    {cat: {ar: 'الأمان', en: 'Security'}, term: 'two-factor authentication (2FA)', mean: {ar: 'التحقق بخطوتين', en: 'two-step verification'}, ex: 'Enable 2FA on your GitHub account.'},
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'hash',
      mean: {ar: 'تحويل البيانات إلى بصمة لا يمكن استرجاعها', en: 'turning data into a one-way fingerprint'},
      ex: 'Passwords are stored as a hash.'
    },
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'phishing',
      mean: {ar: 'تصيّد (رسائل مزيفة لسرقة بياناتك)', en: 'fake messages that try to steal your data'},
      ex: 'This email is a phishing attempt.'
    },
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'sanitize',
      mean: {ar: 'ينظّف المدخلات من أي شيء خطير', en: 'to clean input of anything dangerous'},
      ex: 'Sanitize user input before you save it.'
    },
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'SQL injection',
      mean: {ar: 'حقن أوامر SQL خبيثة من خلال المدخلات', en: 'injecting harmful SQL through user input'},
      ex: 'Use parameterized queries to prevent SQL injection.'
    },
    {cat: {ar: 'الأمان', en: 'Security'}, term: 'leak', mean: {ar: 'تسريب', en: 'a leak'}, ex: 'The key leaked in a public repository.'},
    {cat: {ar: 'الأمان', en: 'Security'}, term: 'rotate (a key)', mean: {ar: 'يغيّر المفتاح بآخر جديد', en: 'to replace a key with a new one'}, ex: 'Rotate the API key every 90 days.'},
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'OAuth',
      mean: {ar: 'طريقة ربط تعطي صلاحية من دون مشاركة كلمة السر', en: 'a way to grant access without sharing the password'},
      ex: 'Connect Google Sheets with OAuth.'
    },
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'HTTPS / SSL certificate',
      mean: {ar: 'اتصال مشفّر / شهادة الأمان', en: 'an encrypted connection / the security certificate'},
      ex: 'The site needs an SSL certificate for HTTPS.'
    },
    {cat: {ar: 'الأمان', en: 'Security'}, term: 'access token', mean: {ar: 'رمز مؤقت يعطي صلاحية', en: 'a temporary code that grants access'}, ex: 'The access token expires after one hour.'},
    {
      cat: {ar: 'الأمان', en: 'Security'},
      term: 'least privilege',
      mean: {ar: 'تعطي أقل الصلاحيات المطلوبة فقط', en: 'giving only the permissions that are needed'},
      ex: 'Follow the principle of least privilege.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'DOM',
      mean: {ar: 'شجرة عناصر الصفحة في المتصفح', en: 'the tree of page elements in the browser'},
      ex: 'The script updates the DOM when you click.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'event listener',
      mean: {ar: 'كود ينتظر حدثاً (مثل ضغطة)', en: 'code that waits for an event (such as a click)'},
      ex: 'Add an event listener to the button.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'callback',
      mean: {ar: 'دالة تُرسل إلى دالة أخرى وتُستدعى لاحقاً', en: 'a function passed to another function and called later'},
      ex: 'Pass a callback that runs when the file loads.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'promise',
      mean: {ar: 'وعد بنتيجة ستأتي لاحقاً', en: 'a promise of a result that comes later'},
      ex: 'fetch() returns a promise.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'async / await',
      mean: {ar: 'كود ينتظر النتيجة من دون إيقاف الصفحة', en: 'code that waits for a result without freezing the page'},
      ex: 'Use async / await to wait for the response.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'component',
      mean: {ar: 'مكوّن (جزء واجهة يمكن إعادة استخدامه)', en: 'a reusable piece of the interface'},
      ex: 'The header is a reusable component.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'state',
      mean: {ar: 'الحالة (البيانات الحالية للواجهة)', en: 'the current data of the interface'},
      ex: 'Update the state when the user logs in.'
    },
    {cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'}, term: 'props', mean: {ar: 'القيم التي تُمرَّر إلى مكوّن', en: 'values passed to a component'}, ex: 'Pass the title as a prop.'},
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'selector',
      mean: {ar: 'محدِّد (لاختيار عناصر في CSS أو JS)', en: 'a pattern to select elements in CSS or JS'},
      ex: 'Use a class selector to style all cards.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'responsive',
      mean: {ar: 'يتكيف مع أي حجم شاشة', en: 'adapts to any screen size'},
      ex: 'The layout is responsive on phones.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'npm',
      mean: {ar: 'مدير حزم JavaScript', en: 'the JavaScript package manager'},
      ex: 'Run npm install to get the dependencies.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'undefined / null',
      mean: {ar: 'غير معرَّف / فارغ عن قصد', en: 'not defined / empty on purpose'},
      ex: 'The value is undefined because the key is missing.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'console',
      mean: {ar: 'الكونسول (مكان رسائل المطوّر في المتصفح)', en: 'the console (where developer messages show in the browser)'},
      ex: 'Open the console to see the error.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'frontend / backend',
      mean: {ar: 'الواجهة الأمامية / الخلفية (السيرفر)', en: 'the interface / the server side'},
      ex: 'I work on the backend, and she works on the frontend.'
    },
    {
      cat: {ar: 'JavaScript والويب', en: 'JavaScript and the web'},
      term: 'query string',
      mean: {ar: 'الجزء الذي بعد ? في الرابط', en: 'the part after ? in a URL'},
      ex: 'Add the page number to the query string.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'workflow',
      mean: {ar: 'سير عمل (سلسلة خطوات آلية)', en: 'a series of automatic steps'},
      ex: 'The workflow runs every morning at 8.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'node',
      mean: {ar: 'خطوة واحدة في الـ workflow', en: 'one step in a workflow'},
      ex: 'Add an HTTP Request node after the trigger.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'trigger',
      mean: {ar: 'الحدث الذي يبدأ الـ workflow', en: 'the event that starts a workflow'},
      ex: 'The trigger fires when a new row is added.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'execution',
      mean: {ar: 'تشغيلة واحدة للـ workflow', en: 'one run of a workflow'},
      ex: 'Open the failed execution to see the error.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'credential',
      mean: {ar: 'بيانات اتصال محفوظة لخدمة', en: 'saved connection details for a service'},
      ex: 'Create a new Google credential in n8n.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'item',
      mean: {ar: 'عنصر بيانات واحد يمر بين الـ nodes', en: 'one piece of data passed between nodes'},
      ex: 'The node returned 25 items.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'payload',
      mean: {ar: 'البيانات التي داخل الطلب', en: 'the data inside a request'},
      ex: 'The webhook payload contains the order ID.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'header',
      mean: {ar: 'معلومات إضافية تُرسل مع الطلب', en: 'extra information sent with a request'},
      ex: 'Send the token in the Authorization header.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'HTTP method (GET / POST)',
      mean: {ar: 'نوع الطلب: جلب أم إرسال أم تعديل أم حذف', en: 'the type of request: get, send, update or delete'},
      ex: 'Use POST to create a new record.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'pagination',
      mean: {ar: 'تقسيم النتائج إلى صفحات', en: 'splitting results into pages'},
      ex: 'Enable pagination to get all 2,000 rows.'
    },
    {cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'}, term: 'retry', mean: {ar: 'إعادة المحاولة', en: 'trying again'}, ex: 'Retry the request three times before failing.'},
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'idempotent',
      mean: {ar: 'تكراره لا يغيّر النتيجة', en: 'repeating it does not change the result'},
      ex: 'Make the workflow idempotent so duplicates don\'t matter.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'mapping',
      mean: {ar: 'ربط حقل بحقل', en: 'linking one field to another'},
      ex: 'Map the email field to the Contact Email column.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'integration',
      mean: {ar: 'ربط بين خدمتين', en: 'a connection between two services'},
      ex: 'We built an integration between Shopify and the CRM.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'polling',
      mean: {ar: 'أن تسأل كل فترة عن بيانات جديدة', en: 'asking again and again for new data'},
      ex: 'Polling every minute uses more API calls than a webhook.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'sub-workflow',
      mean: {ar: 'workflow يستدعيه workflow آخر', en: 'a workflow called from another workflow'},
      ex: 'Move the cleanup steps into a sub-workflow.'
    },
    {
      cat: {ar: 'الأتمتة وn8n', en: 'Automation and n8n'},
      term: 'error workflow',
      mean: {ar: 'workflow يعمل عندما يفشل workflow آخر', en: 'a workflow that runs when another workflow fails'},
      ex: 'The error workflow sends an alert to Telegram.'
    },
    {cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'}, term: 'agenda', mean: {ar: 'جدول أعمال الاجتماع', en: 'the meeting plan'}, ex: 'I\'ll share the agenda before the meeting.'},
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'action item',
      mean: {ar: 'مهمة مطلوبة بعد الاجتماع', en: 'a task to do after the meeting'},
      ex: 'Each action item has an owner and a due date.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'stakeholder',
      mean: {ar: 'صاحب مصلحة في المشروع', en: 'a person with an interest in the project'},
      ex: 'We need approval from all stakeholders.'
    },
    {cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'}, term: 'requirement', mean: {ar: 'متطلب', en: 'a requirement'}, ex: 'The main requirement is Arabic support.'},
    {cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'}, term: 'estimate', mean: {ar: 'تقدير (للوقت أو التكلفة)', en: 'an estimate (of time or cost)'}, ex: 'My estimate is three days.'},
    {cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'}, term: 'priority', mean: {ar: 'أولوية', en: 'a priority'}, ex: 'Security fixes are the top priority.'},
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'backlog',
      mean: {ar: 'قائمة المهام التي لم تُنجز بعد', en: 'the list of tasks not done yet'},
      ex: 'Add it to the backlog for the next sprint.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'sprint (Agile)',
      mean: {ar: 'فترة عمل قصيرة (غالباً أسبوعان)', en: 'a short work period (usually two weeks)'},
      ex: 'We plan the tasks at the start of each sprint.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'milestone',
      mean: {ar: 'مرحلة مهمة في المشروع', en: 'an important stage in a project'},
      ex: 'The first milestone is the MVP.'
    },
    {cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'}, term: 'feedback', mean: {ar: 'رأي / ملاحظات', en: 'opinions / comments'}, ex: 'Thanks for the feedback!'},
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'onboarding',
      mean: {ar: 'تجهيز الموظف أو المستخدم الجديد', en: 'getting a new employee or user started'},
      ex: 'The onboarding guide explains the setup.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'sync / sync-up',
      mean: {ar: 'اجتماع قصير للتنسيق', en: 'a short meeting to coordinate'},
      ex: 'Let\'s have a quick sync tomorrow.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'trade-off',
      mean: {ar: 'مفاضلة (تكسب شيئاً وتخسر شيئاً)', en: 'a trade-off (you gain something and lose something)'},
      ex: 'It\'s faster, but the trade-off is more memory.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'bottleneck',
      mean: {ar: 'عنق الزجاجة (الجزء الذي يبطّئ الكل)', en: 'the part that slows everything down'},
      ex: 'The database is the bottleneck.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'edge case',
      mean: {ar: 'حالة نادرة على الأطراف', en: 'a rare case at the edges'},
      ex: 'What about the edge case of an empty file?'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'scope creep',
      mean: {ar: 'زيادة المطلوب تدريجياً بعد الاتفاق', en: 'the requested work slowly growing after agreement'},
      ex: 'Adding reports now would be scope creep.'
    },
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'retrospective',
      mean: {ar: 'اجتماع مراجعة بعد فترة عمل', en: 'a review meeting after a work period'},
      ex: 'In the retrospective we discussed what went wrong.'
    },
    {cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'}, term: 'deliver', mean: {ar: 'يسلّم', en: 'to deliver'}, ex: 'We delivered the project on time.'},
    {
      cat: {ar: 'الاجتماعات والعمل', en: 'Meetings and work'},
      term: 'ownership',
      mean: {ar: 'تحمّل مسؤولية شيء حتى آخره', en: 'taking responsibility for something until it is done'},
      ex: 'She took ownership of the bug until it was fixed.'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'How\'s it going?',
      mean: {ar: 'كيف حالك؟ (غير رسمي)', en: 'an informal way to ask how someone is'},
      ex: 'Hi Sam, how\'s it going?'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'Nice to meet you',
      mean: {ar: 'تشرفت بمعرفتك', en: 'said when you meet someone for the first time'},
      ex: 'Nice to meet you, I\'m the new developer.'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'pleasure (my pleasure)',
      mean: {ar: 'العفو / بكل سرور', en: 'a polite reply to thanks'},
      ex: '"Thanks for your help." "My pleasure."'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'excuse me',
      mean: {ar: 'لو سمحت / بعد إذنك', en: 'a polite way to get attention or pass'},
      ex: 'Excuse me, is this seat free?'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'pardon? / sorry?',
      mean: {ar: 'نعم؟ (عندما لا تسمع جيداً)', en: 'asking someone to repeat'},
      ex: 'Pardon? Could you say that again?'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'no worries',
      mean: {ar: 'لا عليك', en: 'it\'s okay, don\'t worry'},
      ex: '"Sorry I\'m late." "No worries."'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'take care',
      mean: {ar: 'اعتنِ بنفسك (سلام)', en: 'a friendly goodbye'},
      ex: 'See you next week, take care!'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'see you later / soon',
      mean: {ar: 'أراك لاحقاً', en: 'goodbye for now'},
      ex: 'I\'m logging off now, see you later.'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'by the way',
      mean: {ar: 'بالمناسبة', en: 'used to add a new topic'},
      ex: 'By the way, the meeting moved to 3 PM.'
    },
    {cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'}, term: 'actually', mean: {ar: 'في الحقيقة / بصراحة', en: 'in fact'}, ex: 'Actually, I finished it yesterday.'},
    {cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'}, term: 'absolutely', mean: {ar: 'طبعًا / تمامًا', en: 'completely, yes'}, ex: '"Can you help?" "Absolutely."'},
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'I\'m not sure',
      mean: {ar: 'غير متأكد', en: 'I don\'t know for certain'},
      ex: 'I\'m not sure, let me check.'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'it depends',
      mean: {ar: 'حسب الظروف', en: 'the answer changes with the situation'},
      ex: '"Can it be done today?" "It depends on the tests."'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'free time',
      mean: {ar: 'وقت فراغ', en: 'time when you are not working'},
      ex: 'What do you do in your free time?'
    },
    {cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'}, term: 'hobby', mean: {ar: 'هواية', en: 'something you enjoy doing for fun'}, ex: 'My hobby is photography.'},
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'interested in',
      mean: {ar: 'مهتم بـ', en: 'wanting to know more about'},
      ex: 'I\'m interested in machine learning.'
    },
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'into (something)',
      mean: {ar: 'يحب شيئاً (عامية)', en: 'liking something a lot'},
      ex: 'I\'m really into chess these days.'
    },
    {cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'}, term: 'can\'t stand', mean: {ar: 'لا يطيق', en: 'to hate'}, ex: 'I can\'t stand slow Wi-Fi.'},
    {
      cat: {ar: 'كلام يومي وSmall talk', en: 'Everyday talk and small talk'},
      term: 'looking forward to it',
      mean: {ar: 'ينتظر بفارغ الصبر', en: 'excited about something coming'},
      ex: 'The trip is next week, I\'m looking forward to it.'
    },
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'mute / unmute',
      mean: {ar: 'يكتم الصوت / يفتحه', en: 'turn your microphone off / on'},
      ex: 'You\'re on mute, please unmute.'
    },
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'share (my) screen',
      mean: {ar: 'يشارك الشاشة', en: 'to show your screen in a call'},
      ex: 'Let me share my screen.'
    },
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'camera / webcam',
      mean: {ar: 'كاميرا', en: 'the device that shows your face'},
      ex: 'Can you turn on your camera?'
    },
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'headphones / headset',
      mean: {ar: 'سماعات', en: 'speakers you wear on your ears'},
      ex: 'Use headphones to avoid echo.'
    },
    {cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'}, term: 'connection', mean: {ar: 'الاتصال', en: 'the internet link'}, ex: 'Sorry, my connection is bad today.'},
    {cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'}, term: 'frozen (screen)', mean: {ar: 'الشاشة متجمدة', en: 'not moving'}, ex: 'Your screen is frozen.'},
    {cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'}, term: 'echo', mean: {ar: 'صدى صوت', en: 'your voice coming back'}, ex: 'There\'s an echo, can you mute?'},
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'battery / charger',
      mean: {ar: 'بطارية / شاحن', en: 'the power in a device / the cable to fill it'},
      ex: 'My battery is low, where\'s the charger?'
    },
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'plug in / unplug',
      mean: {ar: 'يوصّل بالكهرباء / يفصل', en: 'to connect / disconnect from power'},
      ex: 'Unplug the router and plug it in again.'
    },
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'restart / reboot',
      mean: {ar: 'يعيد التشغيل', en: 'to turn off and on again'},
      ex: 'Have you tried restarting it?'
    },
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'reset (password)',
      mean: {ar: 'يعيد تعيين كلمة السر', en: 'to set again'},
      ex: 'Click "Forgot password" to reset it.'
    },
    {cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'}, term: 'keyboard / mouse', mean: {ar: 'كيبورد / ماوس', en: 'input devices'}, ex: 'My keyboard stopped working.'},
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'laptop / tablet',
      mean: {ar: 'لابتوب / تابلت', en: 'portable computers'},
      ex: 'I work on a laptop and read on a tablet.'
    },
    {cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'}, term: 'printer', mean: {ar: 'طابعة', en: 'a machine that prints'}, ex: 'The printer is out of paper.'},
    {cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'}, term: 'storage (full)', mean: {ar: 'مساحة التخزين', en: 'space for files'}, ex: 'My phone storage is full.'},
    {cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'}, term: 'out of order', mean: {ar: 'معطّل', en: 'not working'}, ex: 'The elevator is out of order.'},
    {
      cat: {ar: 'مكالمات الفيديو والأجهزة', en: 'Video calls and devices'},
      term: 'fix / repair',
      mean: {ar: 'يُصلح', en: 'to make it work again'},
      ex: 'The technician will repair the screen.'
    },
    {
      cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'},
      term: 'on time / in time',
      mean: {ar: 'on time: في الموعد المحدد · in time: قبل فوات الأوان', en: 'on time: at the planned time · in time: early enough'},
      ex: 'The meeting started on time; I arrived in time.'
    },
    {
      cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'},
      term: 'early / late',
      mean: {ar: 'مبكر / متأخر', en: 'before / after the expected time'},
      ex: 'Sorry I\'m late, the traffic was bad.'
    },
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'noon / midnight', mean: {ar: 'الظهر / منتصف الليل', en: '12 PM / 12 AM'}, ex: 'The backup runs at midnight.'},
    {
      cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'},
      term: 'a quarter past / to',
      mean: {ar: 'وربع / إلا ربع', en: '15 minutes after / before the hour'},
      ex: 'Let\'s meet at a quarter past ten.'
    },
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'half past', mean: {ar: 'ونص', en: '30 minutes after the hour'}, ex: 'The call is at half past two.'},
    {
      cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'},
      term: 'weekday / weekend',
      mean: {ar: 'يوم عمل / الويك إند', en: 'Monday–Friday / Saturday–Sunday'},
      ex: 'I code on weekdays and rest on the weekend.'
    },
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'calendar', mean: {ar: 'التقويم / الأجندة', en: 'a plan of days and events'}, ex: 'I added the meeting to my calendar.'},
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'reminder', mean: {ar: 'تذكير', en: 'something that helps you remember'}, ex: 'Set a reminder for the deadline.'},
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'alarm', mean: {ar: 'منبّه', en: 'a clock sound that wakes you'}, ex: 'My alarm goes off at 7.'},
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'book (a table / a flight)', mean: {ar: 'يحجز', en: 'to reserve'}, ex: 'I booked a table for four.'},
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'in advance', mean: {ar: 'مقدّمًا', en: 'before the time'}, ex: 'Book the hotel in advance.'},
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'as soon as possible', mean: {ar: 'في أقرب وقت', en: 'very soon'}, ex: 'Call me back as soon as possible.'},
    {cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'}, term: 'from time to time', mean: {ar: 'من وقت لآخر', en: 'sometimes'}, ex: 'I check the logs from time to time.'},
    {
      cat: {ar: 'المواعيد والوقت', en: 'Appointments and time'},
      term: 'routine',
      mean: {ar: 'روتين', en: 'things you do every day in the same order'},
      ex: 'My morning routine starts with email.'
    },
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'cash / card', mean: {ar: 'كاش / كارت', en: 'money notes / bank card'}, ex: 'Do you take card or only cash?'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'pay (by card)', mean: {ar: 'يدفع', en: 'to give money for something'}, ex: 'Can I pay by card?'},
    {
      cat: {ar: 'المال والدفع', en: 'Money and payments'},
      term: 'bill / check',
      mean: {ar: 'الحساب / الفاتورة', en: 'the paper that shows what you owe'},
      ex: 'Can we have the bill, please?'
    },
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'price / cost', mean: {ar: 'السعر / التكلفة', en: 'how much something costs'}, ex: 'What\'s the price of the monthly plan?'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'cheap / expensive', mean: {ar: 'رخيص / غالي', en: 'low price / high price'}, ex: 'This laptop is expensive but fast.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'discount', mean: {ar: 'خصم', en: 'a lower price'}, ex: 'Students get a 20% discount.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'subscription', mean: {ar: 'اشتراك', en: 'regular payment for a service'}, ex: 'Cancel the subscription before it renews.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'account (bank)', mean: {ar: 'حساب (في البنك)', en: 'where the bank keeps your money'}, ex: 'I opened a new bank account.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'transfer (money)', mean: {ar: 'يحوّل المال', en: 'to send money to another account'}, ex: 'I\'ll transfer the money today.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'fee', mean: {ar: 'رسوم', en: 'money paid for a service'}, ex: 'There\'s a small fee for card payments.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'tip', mean: {ar: 'بقشيش', en: 'extra money for good service'}, ex: 'We left a tip for the waiter.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'change (money)', mean: {ar: 'الباقي / الفكّة', en: 'money you get back'}, ex: 'Keep the change.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'wallet / purse', mean: {ar: 'محفظة', en: 'a small case for money'}, ex: 'I left my wallet at home.'},
    {cat: {ar: 'المال والدفع', en: 'Money and payments'}, term: 'save / spend', mean: {ar: 'يدّخر / يصرف', en: 'to keep money / to use money'}, ex: 'I save 10% of my salary.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'flight', mean: {ar: 'رحلة طيران', en: 'a trip by plane'}, ex: 'My flight leaves at 6 AM.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'passport', mean: {ar: 'باسبور', en: 'the document for travel abroad'}, ex: 'Don\'t forget your passport.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'ticket', mean: {ar: 'تذكرة', en: 'the paper or code that lets you travel'}, ex: 'I bought a return ticket.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'booking / reservation', mean: {ar: 'حجز', en: 'something you reserved'}, ex: 'I have a booking under the name Ali.'},
    {
      cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'},
      term: 'check in / check out',
      mean: {ar: 'تسجيل الدخول والخروج (فندق أو مطار)', en: 'arrive and register / leave'},
      ex: 'Check-out is at 12 noon.'
    },
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'luggage / bags', mean: {ar: 'الحقائب', en: 'the bags you travel with'}, ex: 'How many bags are you taking?'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'delay / delayed', mean: {ar: 'تأخير / متأخر', en: 'later than planned'}, ex: 'The flight is delayed by two hours.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'airport / station', mean: {ar: 'مطار / محطة', en: 'where planes / trains leave'}, ex: 'Take a taxi to the airport.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'taxi / ride', mean: {ar: 'تاكسي / توصيلة', en: 'a car you pay to take you'}, ex: 'I\'ll get a ride to the office.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'traffic', mean: {ar: 'زحمة', en: 'many cars on the road'}, ex: 'The traffic is terrible today.'},
    {
      cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'},
      term: 'directions',
      mean: {ar: 'الاتجاهات (كيف أصل)', en: 'how to get somewhere'},
      ex: 'Can you give me directions to the office?'
    },
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'turn left / right', mean: {ar: 'انعطف يساراً / يميناً', en: 'change direction'}, ex: 'Turn left at the traffic lights.'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'straight ahead', mean: {ar: 'إلى الأمام مباشرة', en: 'forward without turning'}, ex: 'Go straight ahead for 100 meters.'},
    {
      cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'},
      term: 'next to / opposite',
      mean: {ar: 'بجانب / أمام (في الجهة المقابلة)', en: 'beside / facing'},
      ex: 'The cafe is opposite the bank.'
    },
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'visa', mean: {ar: 'تأشيرة', en: 'permission to enter a country'}, ex: 'Do I need a visa for the conference?'},
    {cat: {ar: 'السفر والمواصلات', en: 'Travel and transport'}, term: 'trip / vacation', mean: {ar: 'رحلة / إجازة', en: 'a journey / time off'}, ex: 'I\'m going on a trip next month.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'headache', mean: {ar: 'صداع', en: 'pain in the head'}, ex: 'Too much screen time gives me a headache.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'tired / exhausted', mean: {ar: 'تعبان / مرهق جدًا', en: 'needing rest'}, ex: 'I\'m exhausted after the release.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'sick / ill', mean: {ar: 'مريض', en: 'not healthy'}, ex: 'I\'m sick today, I\'ll work tomorrow.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'sick leave', mean: {ar: 'إجازة مرضية', en: 'time off because you are ill'}, ex: 'She is on sick leave this week.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'take a break', mean: {ar: 'يأخذ استراحة', en: 'to rest for a short time'}, ex: 'Take a break every hour.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'stretch', mean: {ar: 'يقوم بإطالة لجسمه', en: 'to extend your body to relax'}, ex: 'Stand up and stretch.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'stress / stressed', mean: {ar: 'ضغط / مضغوط', en: 'worry and pressure'}, ex: 'Deadlines make me stressed.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'exercise / work out', mean: {ar: 'يتمرّن', en: 'to do sport to stay fit'}, ex: 'I work out three times a week.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'healthy', mean: {ar: 'صحي', en: 'good for your body'}, ex: 'Try to eat healthy snacks.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'medicine', mean: {ar: 'دواء', en: 'something that treats illness'}, ex: 'Take this medicine twice a day.'},
    {cat: {ar: 'الصحة والراحة', en: 'Health and rest'}, term: 'feel better', mean: {ar: 'يصبح أفضل', en: 'to recover'}, ex: 'I hope you feel better soon.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'menu', mean: {ar: 'المنيو', en: 'the list of food'}, ex: 'Can I see the menu, please?'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'order (food)', mean: {ar: 'يطلب الطعام', en: 'to ask for food'}, ex: 'Let\'s order pizza for the team.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'takeaway / to go', mean: {ar: 'للأخذ خارجاً', en: 'food you take with you'}, ex: 'A coffee to go, please.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'coffee break', mean: {ar: 'استراحة قهوة', en: 'a short rest with coffee'}, ex: 'Let\'s continue after the coffee break.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'snack', mean: {ar: 'سناك (وجبة خفيفة)', en: 'a small amount of food'}, ex: 'I keep a snack at my desk.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'vegetarian', mean: {ar: 'نباتي', en: 'without meat'}, ex: 'Is there a vegetarian option?'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'allergic to', mean: {ar: 'لديه حساسية من', en: 'becoming ill from a food'}, ex: 'I\'m allergic to nuts.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'delicious', mean: {ar: 'لذيذ جدًا', en: 'very tasty'}, ex: 'This soup is delicious.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'reservation (restaurant)', mean: {ar: 'حجز طاولة', en: 'a booked table'}, ex: 'I made a reservation for 8 PM.'},
    {cat: {ar: 'الأكل والكافيهات', en: 'Food and cafes'}, term: 'I\'d like…', mean: {ar: 'أريد… (بأدب)', en: 'a polite way to order'}, ex: 'I\'d like a tea, please.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'excited', mean: {ar: 'متحمس', en: 'very happy about something coming'}, ex: 'I\'m excited about the new project.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'nervous', mean: {ar: 'متوتر', en: 'worried and a little afraid'}, ex: 'I\'m nervous before interviews.'},
    {
      cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'},
      term: 'bored / boring',
      mean: {ar: 'ضجِر / ممل', en: 'feeling / causing no interest'},
      ex: 'The meeting was boring, so I was bored.'
    },
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'motivated', mean: {ar: 'لديه دافع وحماس', en: 'wanting to work hard'}, ex: 'Small wins keep me motivated.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'confident', mean: {ar: 'واثق من نفسه', en: 'sure of yourself'}, ex: 'Be confident when you present.'},
    {
      cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'},
      term: 'patient / impatient',
      mean: {ar: 'صبور / غير صبور', en: 'able / not able to wait calmly'},
      ex: 'Be patient, the build takes time.'
    },
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'annoyed', mean: {ar: 'منزعج', en: 'a little angry'}, ex: 'I was annoyed by the pop-ups.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'worried', mean: {ar: 'قلقان', en: 'thinking bad things may happen'}, ex: 'I\'m worried about the deadline.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'relaxed', mean: {ar: 'مرتاح / هادئ البال', en: 'calm and not worried'}, ex: 'I feel relaxed after the holiday.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'proud of', mean: {ar: 'فخور بـ', en: 'happy about something you did'}, ex: 'I\'m proud of this project.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'friendly', mean: {ar: 'ودود', en: 'nice and kind'}, ex: 'The team is very friendly.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'hard-working', mean: {ar: 'مجتهد', en: 'working with effort'}, ex: 'She is hard-working and organized.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'organized', mean: {ar: 'منظّم', en: 'keeping things in order'}, ex: 'Stay organized with a to-do list.'},
    {cat: {ar: 'المشاعر والشخصية', en: 'Feelings and personality'}, term: 'honest', mean: {ar: 'صريح وأمين', en: 'telling the truth'}, ex: 'Be honest about what you don\'t know.'},
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'rent', mean: {ar: 'إيجار / يأجّر', en: 'money paid to live in a place'}, ex: 'The rent is due on the first.'},
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'apartment / flat', mean: {ar: 'شقة', en: 'a home in a building'}, ex: 'I work from my apartment.'},
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'neighbor', mean: {ar: 'جار', en: 'a person who lives near you'}, ex: 'My neighbor is also a developer.'},
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'electricity', mean: {ar: 'الكهرباء', en: 'power for machines and lights'}, ex: 'The electricity went off during the call.'},
    {
      cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'},
      term: 'household chores',
      mean: {ar: 'أعمال البيت', en: 'cleaning, washing and cooking at home'},
      ex: 'I do household chores on Saturday.'
    },
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'groceries', mean: {ar: 'مشتريات البيت (بقالة)', en: 'food and things for the home'}, ex: 'I order groceries online.'},
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'supermarket', mean: {ar: 'سوبر ماركت', en: 'a big food shop'}, ex: 'The supermarket closes at 11.'},
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'delivery (food / parcel)', mean: {ar: 'دليفري / شحنة', en: 'something brought to your door'}, ex: 'My delivery arrived.'},
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'laundry', mean: {ar: 'الغسيل', en: 'clothes to wash'}, ex: 'I do my laundry on Sundays.'},
    {
      cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'},
      term: 'weather forecast',
      mean: {ar: 'نشرة الجو', en: 'a prediction of the weather'},
      ex: 'The weather forecast says rain tomorrow.'
    },
    {cat: {ar: 'البيت والمعيشة', en: 'Home and daily life'}, term: 'sunny / cloudy / rainy', mean: {ar: 'مشمس / غايم / ممطر', en: 'types of weather'}, ex: 'It\'s sunny today.'}
  ];

  // ---------- worked readings ----------
  var READINGS = [
    {
      t: {ar: 'Traceback من سكربت فواتير', en: 'A traceback from an invoice script'},
      cat: {ar: 'أخطاء', en: 'Errors'},
      lvl: 1,
      code: true,
      text: 'Traceback (most recent call last):\n  File "invoices.py", line 18, in <module>\n    send_reminder(row)\n  File "invoices.py", line 9, in send_reminder\n    days_late = today - row["due_date"]\nTypeError: unsupported operand type(s) for -: \'datetime.date\' and \'str\'',
      kw: [
        ['most recent call last', {ar: 'آخر استدعاء في النهاية', en: 'The latest call is at the bottom'}],
        ['in <module>', {ar: 'في الملف الرئيسي', en: 'In the main file'}],
        ['unsupported operand type(s)', {ar: 'أنواع غير مدعومة للعملية', en: 'Types not supported for this operation'}],
        ['operand', {ar: 'القيمة التي تدخل في العملية', en: 'A value used in the operation'}]
      ],
      tr: {ar: 'الخطأ في السطر 9 داخل دالة send_reminder: تطرح نصاً (str) من تاريخ (date). قيمة due_date تأتي من الشيت كنص، ويجب تحويلها إلى تاريخ أولاً.', en: 'The error is on line 9 inside send_reminder: it subtracts a string (str) from a date. The due_date value comes from the sheet as text and must be converted to a date first.'},
      qs: [
        [
          {ar: 'في أيّ سطر المشكلة الحقيقية؟', en: 'Which line has the real problem?'},
          {ar: 'السطر 9 في send_reminder، لأنه آخر سطر من ملفك قبل رسالة الخطأ.', en: 'Line 9 in send_reminder, because it\'s the last line from your file before the error message.'}
        ],
        [
          {ar: 'ما الحل؟', en: 'What\'s the fix?'},
          {ar: 'حوّل النص إلى تاريخ أولاً، مثلاً بـ datetime.strptime(row["due_date"], "%Y-%m-%d").date().', en: 'Convert the text to a date first, for example with datetime.strptime(row["due_date"], "%Y-%m-%d").date().'}
        ]
      ]
    },
    {
      t: {ar: 'صفحة توثيق دالة', en: 'A function\'s docs page'},
      cat: {ar: 'توثيق', en: 'Docs'},
      lvl: 1,
      code: false,
      text: 'export_report(data, path, format="csv", overwrite=False)\n\nExports the given data to a file.\n\nParameters:\n  data (list of dict) – The rows to export.\n  path (str) – Where the file is saved. The folder must already exist.\n  format (str, optional) – "csv" or "xlsx". Defaults to "csv".\n  overwrite (bool, optional) – If False, an error is raised when the file already exists.\n\nReturns: The full path of the created file.\nRaises: FileExistsError if the file exists and overwrite is False.\n\nNote: Large files may take several minutes.',
      kw: [
        ['given', {ar: 'المُعطى / ما ترسله', en: 'The one you pass in'}],
        ['must already exist', {ar: 'يجب أن يكون موجوداً قبلها', en: 'Has to exist beforehand'}],
        ['Defaults to', {ar: 'القيمة الافتراضية', en: 'The default value'}],
        ['overwrite', {ar: 'يكتب فوق الملف القديم', en: 'Write over the old file'}],
        ['may take', {ar: 'يمكن أن يأخذ', en: 'Might take'}]
      ],
      tr: {ar: 'الدالة تصدّر البيانات إلى ملف. path يجب أن يكون مجلده موجوداً. format اختياري والافتراضي csv. إذا كان الملف موجوداً وoverwrite = False فسيظهر خطأ FileExistsError. وتُرجع المسار الكامل للملف.', en: 'The function exports data to a file. The path\'s folder must exist. format is optional and defaults to csv. If the file exists and overwrite = False, FileExistsError is raised. It returns the file\'s full path.'},
      qs: [
        [
          {ar: 'إذا استدعيت export_report(rows, "out/r.csv") والملف موجود، فماذا سيحدث؟', en: 'If you call export_report(rows, "out/r.csv") and the file exists, what happens?'},
          {ar: 'سيظهر FileExistsError، لأن overwrite الافتراضي False.', en: 'FileExistsError is raised, because overwrite defaults to False.'}
        ],
        [{ar: 'ما الـ parameters الإجبارية؟', en: 'Which parameters are required?'}, {ar: 'data وpath فقط. الباقي optional.', en: 'Only data and path. The rest are optional.'}]
      ]
    },
    {
      t: {ar: 'README لمشروع أتمتة', en: 'A README for an automation project'},
      cat: 'README',
      lvl: 1,
      code: false,
      text: '# Lead Notifier\n\nLead Notifier watches a Google Sheet and sends a Telegram message whenever a new lead is added.\n\n## Features\n- Checks the sheet every minute\n- Cleans phone numbers and emails\n- Skips duplicate leads\n\n## Setup\n1. Copy `.env.example` to `.env` and add your bot token.\n2. Install the dependencies: `pip install -r requirements.txt`\n3. Run `python main.py`\n\n## Known issues\nThe script does not support more than one sheet yet.',
      kw: [
        ['watches', {ar: 'يراقب', en: 'Keeps an eye on'}],
        ['whenever', {ar: 'كلما / في أي وقت', en: 'Every time that'}],
        ['skips', {ar: 'يتخطى', en: 'Leaves out'}],
        ['dependencies', {ar: 'الحزم المطلوبة', en: 'The required packages'}],
        ['Known issues', {ar: 'مشاكل معروفة', en: 'Known problems'}],
        ['yet', {ar: 'بعدُ (مع النفي)', en: 'Still not (with a negative)'}]
      ],
      tr: {ar: 'المشروع يراقب Google Sheet ويرسل رسالة Telegram مع كل lead جديد. يفحص كل دقيقة، وينظّف أرقام الهواتف والإيميلات، ويتخطى المكرر. التشغيل: انسخ .env.example إلى .env، وثبّت الحزم، وشغّل main.py. وهو لا يدعم بعدُ أكثر من شيت.', en: 'The project watches a Google Sheet and sends a Telegram message for every new lead. It checks every minute, cleans phone numbers and emails, and skips duplicates. To run it: copy .env.example to .env, install the packages, and run main.py. It doesn\'t support more than one sheet yet.'},
      qs: [
        [
          {ar: 'ما أول خطوة في الإعداد؟', en: 'What\'s the first setup step?'},
          {ar: 'تنسخ .env.example إلى .env وتضع فيه الـ bot token.', en: 'Copy .env.example to .env and add the bot token.'}
        ],
        [
          {ar: 'ما معنى "does not support more than one sheet yet"؟', en: 'What does "does not support more than one sheet yet" mean?'},
          {ar: 'لا يعمل بعدُ مع أكثر من شيت، وقد يدعم ذلك لاحقاً.', en: 'It doesn\'t work with more than one sheet right now, but it may support it later.'}
        ]
      ]
    },
    {
      t: {ar: 'Bug report على GitHub', en: 'A bug report on GitHub'},
      cat: 'Bug report',
      lvl: 2,
      code: false,
      text: {ar: 'Title: Export fails when a row contains Arabic text\n\n**Describe the bug**\nWhen I export a report that contains Arabic names, the app crashes and no file is created.\n\n**Steps to reproduce**\n1. Add a customer with the name "محمد".\n2. Click "Export to CSV".\n\n**Expected behavior**\nThe CSV file is created and the name is shown correctly.\n\n**Actual behavior**\nUnicodeEncodeError: \'charmap\' codec can\'t encode characters\n\n**Environment**\nWindows 11, version 1.4.2\n\n**Workaround**\nRemoving Arabic names before exporting works, but this is not a real solution.', en: 'Title: Export fails when a row contains Arabic text\n\n**Describe the bug**\nWhen I export a report that contains Arabic names, the app crashes and no file is created.\n\n**Steps to reproduce**\n1. Add a customer with the name "محمد".\n2. Click "Export to CSV".\n\n**Expected behavior**\nThe CSV file is created and the name is shown correctly.\n\n**Actual behavior**\nUnicodeEncodeError: \'charmap\' codec can\'t encode characters\n\n**Environment**\nWindows 11, version 1.4.2\n\n**Workaround**\nRemoving Arabic names before exporting works, but this is not a real solution.'},
      kw: [
        ['Describe the bug', {ar: 'صِف المشكلة', en: 'Explain the problem'}],
        ['contains', {ar: 'فيه / يحتوي', en: 'Includes'}],
        ['shown correctly', {ar: 'يظهر بشكل صحيح', en: 'Displayed properly'}],
        ['codec can\'t encode', {ar: 'الترميز لا يستطيع تحويل الحروف', en: 'The encoding can\'t convert the characters'}],
        ['Workaround', {ar: 'حل مؤقت', en: 'A temporary fix'}]
      ],
      tr: {ar: 'التصدير يتعطل عندما توجد أسماء عربية. المتوقع ملف CSV بالاسم الصحيح، وما يحدث خطأ ترميز UnicodeEncodeError. الحل المؤقت أن تحذف الأسماء العربية، لكن هذا ليس حلاً فعلياً.', en: 'Exporting crashes when there are Arabic names. The expected result is a CSV with the name shown correctly; what happens is a UnicodeEncodeError. The workaround is removing the Arabic names, but that\'s not a real fix.'},
      qs: [
        [
          {ar: 'ما السبب الغالب للمشكلة؟', en: 'What\'s most likely causing the problem?'},
          {ar: 'الملف يُكتب بترميز Windows الافتراضي (charmap) لا UTF-8. الحل: open(path, "w", encoding="utf-8").', en: 'The file is written with Windows\' default encoding (charmap) instead of UTF-8. The fix: open(path, "w", encoding="utf-8").'}
        ],
        [
          {ar: 'لماذا قسم Environment مهم؟', en: 'Why does the Environment section matter?'},
          {ar: 'لأن المشكلة قد تحدث على Windows فقط، أو في إصدار معيّن.', en: 'Because the problem might only happen on Windows, or in a specific version.'}
        ]
      ]
    },
    {
      t: {ar: 'إيميل من عميل', en: 'An email from a client'},
      cat: {ar: 'إيميل', en: 'Email'},
      lvl: 2,
      code: false,
      text: 'Hi Ahmed,\n\nThanks for the demo yesterday — the team really liked it.\n\nBefore we move forward, could you clarify a few points?\n1. Will the workflow still run if our Google account password changes?\n2. Can we add a second Telegram group later without extra cost?\n3. What happens if the sheet has an empty row?\n\nAlso, we would like to go live by the end of the month. Is that realistic?\n\nLooking forward to your reply.\n\nBest,\nLaila',
      kw: [
        ['move forward', {ar: 'ننتقل إلى الخطوة التالية', en: 'Continue to the next step'}],
        ['clarify', {ar: 'يوضّح', en: 'Explain more clearly'}],
        ['go live', {ar: 'نشغّله فعلياً للاستخدام', en: 'Start using it for real'}],
        ['realistic', {ar: 'واقعي / ممكن', en: 'Achievable'}],
        ['Looking forward to', {ar: 'منتظر / متشوق لـ', en: 'Waiting eagerly for'}]
      ],
      tr: {ar: 'العميلة أعجبها العرض، وقبل أن تكمل تريد توضيح 3 نقاط: هل سيعمل الـ Workflow إذا تغيّرت كلمة سر جوجل؟ وهل يمكن إضافة جروب تيليجرام آخر من دون تكلفة؟ وماذا يحدث إذا كان هناك صف فارغ؟ ويريدون تشغيله آخر الشهر.', en: 'The client liked the demo, and before going further she wants 3 points clarified: will the workflow keep running if the Google password changes? Can they add a second Telegram group at no extra cost? What happens if a row is empty? And they want to launch by the end of the month.'},
      qs: [
        [{ar: 'اكتب أول جملة في ردك', en: 'Write the first sentence of your reply'}, 'Hi Laila, thank you for the feedback! Here are the answers to your questions:'],
        [
          {ar: 'رد على السؤال الأول بجملة', en: 'Answer the first question in one sentence'},
          'Yes. The workflow uses OAuth, so a password change does not break it, but you may need to reconnect the account once.'
        ]
      ]
    },
    {
      t: {ar: 'رسائل Slack في فريق', en: 'Slack messages in a team'},
      cat: 'Slack',
      lvl: 2,
      code: false,
      text: 'Omar: Heads-up — the payment webhook is returning 500 errors since 10:15. Looking into it now.\nSara: Thanks. Is it affecting all customers or just some?\nOmar: Only customers who pay with Apple Pay, as far as I can tell.\nSara: OK. Should we roll back the last deploy?\nOmar: Let\'s wait 15 min. I think I found the cause — a missing field in the new version. Will update here.\nOmar: Fixed and deployed. All payments are going through again. I\'ll write a short post-mortem tomorrow.',
      kw: [
        ['Heads-up', {ar: 'تنبيه', en: 'A warning'}],
        ['affecting', {ar: 'يؤثر على', en: 'Having an effect on'}],
        ['as far as I can tell', {ar: 'على حد ما أرى', en: 'From what I can see'}],
        ['going through', {ar: 'تمر / تنجح', en: 'Succeeding'}],
        ['post-mortem', {ar: 'تقرير بعد المشكلة: ماذا حدث ولماذا', en: 'A report after an incident: what happened and why'}]
      ],
      tr: {ar: 'عمر ينبّه إلى أن webhook الدفع يُرجع أخطاء 500 منذ 10:15 وهو يبحث فيها. المشكلة تؤثر على من يدفعون بـ Apple Pay فقط. سارة تسأل هل نرجع إلى النسخة السابقة؟ وجد عمر السبب (حقل ناقص) وأصلحه، وعاد الدفع للعمل، وسيكتب تقريراً غداً.', en: 'Omar warns that the payment webhook has returned 500 errors since 10:15 and is investigating. It only affects customers paying with Apple Pay. Sara asks whether to roll back. Omar finds the cause (a missing field), fixes it, payments work again, and he\'ll write a report tomorrow.'},
      qs: [
        [
          {ar: 'ما معنى "Should we roll back the last deploy?"؟', en: 'What does "Should we roll back the last deploy?" mean?'},
          {ar: 'هل نرجع إلى النسخة التي قبل آخر تحديث؟', en: 'Should we go back to the version before the latest update?'}
        ],
        [
          {ar: 'ما الـ post-mortem؟', en: 'What\'s a post-mortem?'},
          {ar: 'تقرير بعد المشكلة: ما الذي حدث، ولماذا، وكيف نمنع تكراره.', en: 'A report after an incident: what happened, why, and how to prevent it from happening again.'}
        ]
      ]
    },
    {
      t: {ar: 'سؤال في منتدى n8n', en: 'A question on the n8n forum'},
      cat: {ar: 'منتدى', en: 'Forum'},
      lvl: 2,
      code: false,
      text: 'Title: Google Sheets node returns only the first 100 rows\n\nHi everyone,\nI\'m using the Google Sheets node (Get Rows) to read a sheet with about 2,000 rows, but I only get 100 items.\nI checked the "Return All" option and it is enabled. I also tried a new credential, but nothing changed.\n\nn8n version: 1.x (self-hosted, Docker)\n\nHas anyone run into this? Am I missing a setting?\nThanks in advance!',
      kw: [
        ['returns only', {ar: 'يُرجع فقط', en: 'Only returns'}],
        ['enabled', {ar: 'مفعّل', en: 'Turned on'}],
        ['nothing changed', {ar: 'لم يتغير شيء', en: 'No change'}],
        ['Has anyone run into this?', {ar: 'هل واجه أحد هذه المشكلة؟', en: 'Has anyone else had this problem?'}],
        ['Thanks in advance', {ar: 'شكرًا مقدمًا', en: 'Thanks ahead of time'}]
      ],
      tr: {ar: 'السؤال جيد: فيه العنوان المحدد، وما الذي يفعله، وما المتوقع والحاصل، وما جرّبه، ونسخة n8n وطريقة التشغيل. وهذا بالضبط ما يجعل الناس يردّون بسرعة.', en: 'It\'s a good question: a specific title, what they\'re doing, what they expected versus what happened, what they tried, and the n8n version and setup. That\'s exactly what gets people to reply fast.'},
      qs: [
        [
          {ar: 'ما الذي جعل هذا السؤال جيداً؟', en: 'What made this question good?'},
          {ar: 'عنوان محدد، والأرقام (2,000 مقابل 100)، وما جرّبه، والنسخة والبيئة.', en: 'A specific title, the numbers (2,000 versus 100), what they tried, and the version and environment.'}
        ],
        [{ar: 'اكتب جملة تسأل بها عن setting ناقص', en: 'Write a sentence asking about a missing setting'}, 'Am I missing a setting, or is this a known limit?']
      ]
    },
    {
      t: {ar: 'إعلان وظيفة (Job post)', en: 'A job post'},
      cat: {ar: 'عمل', en: 'Jobs'},
      lvl: 3,
      code: false,
      text: 'Automation Specialist (Remote, Part-time)\n\nWe are a small e-commerce team looking for someone to automate our order and customer workflows.\n\nResponsibilities:\n- Build and maintain n8n workflows\n- Connect Shopify, Google Sheets and our CRM\n- Monitor failures and fix them quickly\n\nRequirements:\n- 1+ year of experience with n8n or Zapier\n- Good knowledge of APIs and JSON\n- Basic JavaScript\n- Clear written English\n\nNice to have: Python, SQL\n\nTo apply, send a short proposal and one example of a workflow you built.',
      kw: [
        ['Responsibilities', {ar: 'المهام المطلوبة', en: 'The tasks required'}],
        ['maintain', {ar: 'يحافظ على / يصون', en: 'To keep in good working order'}],
        ['Monitor', {ar: 'يراقب', en: 'To watch'}],
        ['Requirements', {ar: 'المتطلبات', en: 'What\'s required'}],
        ['Nice to have', {ar: 'ميزة إضافية ليست شرطاً', en: 'A bonus, not a requirement'}],
        ['To apply', {ar: 'لكي تتقدم', en: 'In order to apply'}]
      ],
      tr: {ar: 'فريق تجارة إلكترونية صغير يريد شخصاً ينفّذ أتمتة للطلبات والعملاء. المهام: يبني ويصون Workflows في n8n، ويربط Shopify وSheets والـ CRM، ويراقب الأخطاء ويصلحها. المطلوب: سنة خبرة في n8n أو Zapier، وAPIs وJSON، وJavaScript أساسي، وإنجليزية كتابة واضحة. وPython وSQL ميزة.', en: 'A small e-commerce team wants someone to automate order and customer workflows. Tasks: build and maintain n8n workflows, connect Shopify, Sheets and the CRM, and monitor and fix failures. Requirements: one year with n8n or Zapier, APIs and JSON, basic JavaScript, and clear written English. Python and SQL are a plus.'},
      qs: [
        [
          {ar: 'ما الفرق بين Requirements وNice to have؟', en: 'What\'s the difference between Requirements and Nice to have?'},
          {ar: 'Requirements شروط أساسية، وNice to have ميزة إضافية إن كانت لديك.', en: 'Requirements are must-haves; Nice to have is a bonus if you have it.'}
        ],
        [
          {ar: 'اكتب أول سطر في proposal لهذا الإعلان', en: 'Write the first line of a proposal for this job'},
          'Hi, I noticed you want to automate order and customer workflows between Shopify, Sheets and your CRM — I have built exactly this with n8n.'
        ]
      ]
    },
    {
      t: {ar: 'خطأ JavaScript في الكونسول', en: 'JavaScript error in the console'},
      cat: {ar: 'أخطاء', en: 'Errors'},
      lvl: 1,
      code: true,
      text: 'Uncaught TypeError: Cannot read properties of undefined (reading \'map\')\n    at renderOrders (orders.js:14:22)\n    at loadPage (app.js:40:5)',
      kw: [
        ['Uncaught', {ar: 'لم يلتقطه أحد (لا يوجد try/catch)', en: 'nobody caught it (no try/catch)'}],
        ['Cannot read properties of undefined', {ar: 'لا يستطيع قراءة خاصية من قيمة undefined', en: 'can\'t read a property of an undefined value'}],
        ['reading \'map\'', {ar: 'وهو يحاول الوصول إلى map', en: 'while trying to reach map'}],
        ['at', {ar: 'في (مكان الخطأ)', en: 'at (where the error happened)'}]
      ],
      tr: {ar: 'في ملف orders.js سطر 14، يحاول الكود استدعاء map. على متغيّر قيمته undefined. غالباً لم تصل البيانات من الـ API بعد، أو اسم الحقل خطأ.', en: 'In orders.js, line 14, the code tries to call .map on a variable that is undefined. The data probably hasn\'t arrived from the API yet, or the field name is wrong.'},
      qs: [
        [
          {ar: 'ما أول شيء تفعله؟', en: 'What\'s the first thing to do?'},
          {ar: 'اطبع المتغيّر قبل السطر 14 بـ console.log وانظر إلى قيمته.', en: 'Print the variable before line 14 with console.log and check its value.'}
        ],
        [
          {ar: 'كيف تمنع الخطأ؟', en: 'How do you prevent the error?'},
          {ar: 'تتأكد أن القيمة موجودة: (orders || []).map(...) أو orders?.map(...).', en: 'Make sure the value exists: (orders || []).map(...) or orders?.map(...).'}
        ]
      ]
    },
    {
      t: {ar: 'Merge conflict في Git', en: 'A merge conflict in Git'},
      cat: {ar: 'أخطاء', en: 'Errors'},
      lvl: 1,
      code: true,
      text: '$ git pull origin main\nAuto-merging config.py\nCONFLICT (content): Merge conflict in config.py\nAutomatic merge failed; fix conflicts and then commit the result.',
      kw: [
        ['Auto-merging', {ar: 'يحاول الدمج آلياً', en: 'trying to merge automatically'}],
        ['CONFLICT', {ar: 'تعارض', en: 'conflict'}],
        ['Merge conflict', {ar: 'تعارض في الدمج', en: 'a merge conflict'}],
        ['fix conflicts and then commit the result', {ar: 'أصلح التعارضات ثم أنشئ commit للنتيجة', en: 'fix the conflicts and then commit the result'}]
      ],
      tr: {ar: 'عدّلتَ أنت وشخص آخر السطور نفسها في config.py. لا يعرف Git أيّ تعديل يأخذ، فتوقف وينتظر أن تختار.', en: 'You and someone else changed the same lines in config.py. Git doesn\'t know which change to keep, so it stopped and is waiting for you to choose.'},
      qs: [
        [
          {ar: 'ماذا ستفعل؟', en: 'What will you do?'},
          {ar: 'افتح config.py، وابحث عن <<<<<<< و=======، واختر الكود الصحيح، واحذف العلامات، ثم git add وgit commit.', en: 'Open config.py, find <<<<<<< and =======, keep the right code, delete the markers, then git add and git commit.'}
        ],
        [
          {ar: 'ما معنى "Automatic merge failed"؟', en: 'What does "Automatic merge failed" mean?'},
          {ar: 'فشل الدمج الآلي ويحتاج إلى تدخّل منك.', en: 'The automatic merge failed and needs your input.'}
        ]
      ]
    },
    {
      t: {ar: 'توثيق API: حدود الطلبات', en: 'API docs: rate limits'},
      cat: {ar: 'توثيق', en: 'Docs'},
      lvl: 2,
      code: false,
      text: 'Rate limits\n\nEach API key can make up to 60 requests per minute. If you exceed this limit, the API returns a 429 Too Many Requests response. The response includes a Retry-After header that tells you how many seconds to wait before you send another request.\n\nTo avoid hitting the limit:\n- Cache responses when possible.\n- Use batch endpoints instead of many single requests.\n- Use exponential backoff when you retry.',
      kw: [
        ['up to', {ar: 'حتى / بحد أقصى', en: 'up to / at most'}],
        ['exceed', {ar: 'يتجاوز', en: 'to go over'}],
        ['Retry-After header', {ar: 'header يخبرك كم تنتظر', en: 'a header that tells you how long to wait'}],
        ['batch endpoints', {ar: 'endpoints تأخذ عناصر كثيرة في طلب واحد', en: 'endpoints that take many items in one request'}],
        ['exponential backoff', {ar: 'تنتظر وقتاً يتضاعف مع كل محاولة', en: 'waiting longer after each attempt'}]
      ],
      tr: {ar: 'لكل مفتاح 60 طلباً في الدقيقة. إذا تجاوزتها فسيرجع لك 429، ومعه Retry-After بعدد الثواني التي تنتظرها. حتى لا تصل إلى الحد: خزّن الردود، واستخدم الـ batch، وزِد وقت الانتظار تدريجياً مع كل إعادة.', en: 'Each key has 60 requests per minute. If you go over, you get 429 with a Retry-After header saying how many seconds to wait. To stay under the limit: cache responses, use batch endpoints, and wait a little longer on every retry.'},
      qs: [
        [
          {ar: 'إذا وصلك 429 فماذا تفعل؟', en: 'What do you do if you get a 429?'},
          {ar: 'تقرأ Retry-After وتنتظر هذه المدة قبل أن ترسل مرة أخرى.', en: 'Read Retry-After and wait that long before you send again.'}
        ],
        [
          {ar: 'ماذا يعني exponential backoff عملياً؟', en: 'What does exponential backoff mean in practice?'},
          {ar: 'تنتظر ثانية، ثم 2، ثم 4، ثم 8… مع كل محاولة فاشلة.', en: 'Wait 1 second, then 2, then 4, then 8… after each failed attempt.'}
        ]
      ]
    },
    {
      t: {ar: 'تعليقات Code review', en: 'Code review comments'},
      cat: 'Code review',
      lvl: 2,
      code: false,
      text: 'Reviewer: Thanks for the PR! Overall this looks good. A few comments:\n\n1. nit: rename `data2` to something more descriptive, e.g. `filtered_orders`.\n2. What happens if the API returns an empty list? I think line 42 will raise an IndexError.\n3. Could we move the API key to an environment variable instead of hardcoding it?\n4. Consider adding a unit test for the date parsing.\n\nOnce 2 and 3 are addressed, I\'m happy to approve.\n\nAuthor: Good catch on #2 — fixed in the latest commit. I moved the key to .env as well. I\'ll add the test in a follow-up PR if that\'s OK. PTAL.',
      kw: [
        ['Overall', {ar: 'بشكل عام', en: 'overall'}],
        ['nit', {ar: 'ملاحظة صغيرة غير مهمة كثيراً (nitpick)', en: 'a small, not very important note (nitpick)'}],
        ['descriptive', {ar: 'يصف / واضح', en: 'descriptive / clear'}],
        ['addressed', {ar: 'تمت معالجتها / أُصلحت', en: 'dealt with / fixed'}],
        ['Good catch', {ar: 'ملاحظة في محلها', en: 'a fair point'}],
        ['follow-up PR', {ar: 'PR آخر بعده', en: 'a follow-up PR'}],
        ['PTAL', {ar: 'ألقِ نظرة أخرى من فضلك', en: 'please take another look'}]
      ],
      tr: {ar: 'المراجع يرى العمل جيداً، ولديه 4 ملاحظات: غيّر اسم data2، وانتبه للقائمة الفارغة، وأزل المفتاح من الكود، وأضف اختباراً. سيوافق عندما يُصلَح 2 و3. أصلح الكاتب الاثنين وسيضيف الاختبار في PR آخر.', en: 'The reviewer thinks the work is good and has 4 notes: rename data2, handle the empty list, remove the key from the code, and add a test. They\'ll approve once 2 and 3 are fixed. The author fixed both and will add the test in a follow-up PR.'},
      qs: [
        [
          {ar: 'أيّ الملاحظات يجب إصلاحها قبل الموافقة؟', en: 'Which notes must be fixed before approval?'},
          {ar: 'رقم 2 (القائمة الفارغة) ورقم 3 (المفتاح).', en: 'Number 2 (the empty list) and number 3 (the key).'}
        ],
        [{ar: 'ما معنى "nit"؟', en: 'What does "nit" mean?'}, {ar: 'ملاحظة صغيرة (شكلية غالباً)، لن توقف الموافقة.', en: 'A small note (usually cosmetic) that won\'t block approval.'}]
      ]
    },
    {
      t: {ar: 'وصف Pull request', en: 'A pull request description'},
      cat: 'Code review',
      lvl: 1,
      code: false,
      text: '## Summary\nThis PR adds CSV export to the reports page.\n\n## Changes\n- Add an "Export CSV" button\n- Add `export_csv()` in reports.py\n- Use UTF-8 so Arabic names are exported correctly\n\n## How to test\n1. Open /reports\n2. Click "Export CSV"\n3. Open the file in Excel and check the Arabic names\n\n## Related issue\nCloses #42\n\n## Notes\nNo breaking changes.',
      kw: [
        ['This PR adds', {ar: 'هذا الـ PR يضيف', en: 'this PR adds'}],
        ['How to test', {ar: 'كيف تجرّب', en: 'how to test it'}],
        ['Related issue', {ar: 'المشكلة المرتبطة', en: 'the related issue'}],
        ['Closes #42', {ar: 'يغلق issue رقم 42 آلياً عند الدمج', en: 'closes issue #42 automatically when merged'}],
        ['No breaking changes', {ar: 'لا توجد تغييرات تعطّل الكود القديم', en: 'no changes that break old code'}]
      ],
      tr: {ar: 'وصف PR يضيف تصدير CSV إلى صفحة التقارير: زر جديد، ودالة export_csv، وترميز UTF-8 من أجل العربية. وفيه خطوات التجربة، ويغلق issue رقم 42.', en: 'A PR description that adds CSV export to the reports page: a new button, an export_csv function, and UTF-8 encoding for Arabic. It has test steps and closes issue #42.'},
      qs: [
        [
          {ar: 'لماذا قسم How to test مهم؟', en: 'Why is the How to test section important?'},
          {ar: 'لكي يجرّب المراجع بسرعة من دون أن يسألك.', en: 'So the reviewer can try it quickly without asking you.'}
        ],
        [{ar: 'اكتب Summary لـ PR يصلح bug', en: 'Write a Summary for a PR that fixes a bug'}, 'This PR fixes a crash when the cart is empty.']
      ]
    },
    {
      t: {ar: 'Release notes لإصدار جديد', en: 'Release notes for a new version'},
      cat: {ar: 'توثيق', en: 'Docs'},
      lvl: 2,
      code: false,
      text: '## [2.0.0] - 2026-03-01\n### Breaking changes\n- `export()` now returns a Path object instead of a string.\n- Dropped support for Python 3.8.\n\n### Added\n- Excel (.xlsx) export.\n- A `--dry-run` flag that shows what would change without saving anything.\n\n### Fixed\n- Arabic text is now exported correctly on Windows.\n\n### Deprecated\n- `old_export()` will be removed in 3.0. Use `export()` instead.',
      kw: [
        ['Breaking changes', {ar: 'تغييرات ستعطّل الكود القديم', en: 'changes that break old code'}],
        ['instead of', {ar: 'بدل', en: 'instead of'}],
        ['Dropped support', {ar: 'توقف عن دعم', en: 'stopped supporting'}],
        ['dry run', {ar: 'تجربة من دون تنفيذ فعلي', en: 'a trial run without real changes'}],
        ['Deprecated', {ar: 'قديم وهيتشال', en: 'Old and going away'}]
      ],
      tr: {ar: 'إصدار 2.0.0: export أصبحت تُرجع Path بدل نص، وPython 3.8 لم يعد مدعوماً. أُضيف تصدير Excel وخيار --dry-run. وأُصلح تصدير العربية على Windows. وold_export ستُزال في 3.0.', en: 'Version 2.0.0: export now returns a Path instead of a string, and Python 3.8 is no longer supported. Excel export and a --dry-run option were added. Arabic export on Windows was fixed. old_export will be removed in 3.0.'},
      qs: [
        [
          {ar: 'لماذا تغيّر رقم الإصدار من 1 إلى 2؟', en: 'Why did the version number change from 1 to 2?'},
          {ar: 'لأن فيه breaking changes، وهذا حسب Semantic Versioning.', en: 'Because there are breaking changes, following Semantic Versioning.'}
        ],
        [
          {ar: 'إذا كان كودك يعامل ناتج export() كنص، فماذا سيحدث؟', en: 'If your code treats the result of export() as a string, what will happen?'},
          {ar: 'قد يتعطل، لأنه أصبح Path. حوّله بـ str() أو عدّل الكود.', en: 'It may break, because it is now a Path. Convert it with str() or update the code.'}
        ]
      ]
    },
    {
      t: {ar: 'إجابة على Stack Overflow', en: 'An answer on Stack Overflow'},
      cat: {ar: 'منتدى', en: 'Forum'},
      lvl: 2,
      code: false,
      text: 'The problem is that `input()` always returns a string, even if the user types a number. So `age + 1` tries to add an int to a str.\n\nConvert the value first:\n\n    age = int(input("Your age: "))\n\nIf the user might type something that isn\'t a number, wrap it in a try/except block and ask again:\n\n    while True:\n        try:\n            age = int(input("Your age: "))\n            break\n        except ValueError:\n            print("Please enter a whole number.")\n\nHope this helps!',
      kw: [
        ['always returns', {ar: 'تُرجع دائماً', en: 'always returns'}],
        ['even if', {ar: 'حتى لو', en: 'even if'}],
        ['Convert', {ar: 'حوّل', en: 'convert'}],
        ['wrap it in', {ar: 'ضعه داخل', en: 'wrap it in'}],
        ['whole number', {ar: 'رقم صحيح', en: 'a whole number'}],
        ['Hope this helps', {ar: 'أتمنى أن يفيد هذا', en: 'I hope this helps'}]
      ],
      tr: {ar: 'input() تُرجع دائماً نصاً، فيجب أن تحوّله إلى رقم بـ int(). وإذا كان المستخدم قد يكتب شيئاً غير رقم، فضعها في try/except واسأله مرة أخرى حتى يكتب رقماً صحيحاً.', en: 'input() always returns a string, so you must convert it to a number with int(). If the user might type something that isn\'t a number, wrap it in try/except and ask again until they type a valid number.'},
      qs: [
        [
          {ar: 'لماذا تعطل الكود الأصلي؟', en: 'Why did the original code crash?'},
          {ar: 'لأن input() أرجعت نصاً، وحاول الكود جمع نص مع رقم.', en: 'Because input() returned a string and the code tried to add a string to a number.'}
        ],
        [
          {ar: 'ماذا تفعل while True هنا؟', en: 'What does while True do here?'},
          {ar: 'تستمر في السؤال حتى يكتب المستخدم رقماً صحيحاً، ثم توقف break الحلقة.', en: 'It keeps asking until the user types a valid number, then break stops the loop.'}
        ]
      ]
    },
    {
      t: {ar: 'إيميل أمان: غيّر مفتاح الـ API', en: 'Security email: rotate your API key'},
      cat: {ar: 'إيميل', en: 'Email'},
      lvl: 2,
      code: false,
      text: 'Subject: Action required: rotate your API key\n\nHi,\n\nWe detected that one of your API keys was published in a public GitHub repository on March 3. To protect your account, we have disabled this key.\n\nPlease do the following as soon as possible:\n1. Create a new key in your dashboard.\n2. Update your applications to use the new key.\n3. Remove the old key from your code and your Git history.\n\nIf you did not publish this key, please contact our support team immediately.\n\nThe Security Team',
      kw: [
        ['Action required', {ar: 'مطلوب منك إجراء', en: 'action required'}],
        ['detected', {ar: 'اكتشفنا', en: 'we detected'}],
        ['published', {ar: 'نُشر', en: 'was published'}],
        ['disabled', {ar: 'عطّلنا / أوقفنا', en: 'we disabled'}],
        ['Git history', {ar: 'تاريخ الـ commits في Git', en: 'the commit history in Git'}],
        ['immediately', {ar: 'فوراً', en: 'immediately'}]
      ],
      tr: {ar: 'وجدت الشركة مفتاح API الخاص بك منشوراً في repo عام على GitHub، فأوقفته. المطلوب: تنشئ مفتاحاً جديداً، وتحدّث تطبيقاتك، وتزيل القديم من الكود ومن تاريخ Git.', en: 'The company found your API key published in a public GitHub repo and disabled it. You need to create a new key, update your apps, and remove the old one from the code and from the Git history.'},
      qs: [
        [
          {ar: 'لماذا لا يكفي حذف المفتاح من الكود فقط؟', en: 'Why isn\'t deleting the key from the code enough?'},
          {ar: 'لأنه ما زال موجوداً في commits قديمة، ويستطيع أي شخص رؤيته.', en: 'Because it is still in old commits, and anyone can see it.'}
        ],
        [
          {ar: 'كيف تمنع تكرار هذا؟', en: 'How do you stop this from happening again?'},
          {ar: 'ضع المفاتيح في .env، وأضف .env إلى .gitignore، وفعّل secret scanning.', en: 'Put keys in .env, add .env to .gitignore, and turn on secret scanning.'}
        ]
      ]
    },
    {
      t: {ar: 'تقرير Post-mortem بعد عطل', en: 'A post-mortem report after an outage'},
      cat: {ar: 'تقرير', en: 'report'},
      lvl: 3,
      code: false,
      text: 'Incident summary\n\nOn May 12, from 09:10 to 09:55 (45 minutes), customers could not complete payments.\n\nRoot cause: A new version of the checkout service expected a field called `currency_code`, but the payment provider still sent `currency`. Every payment request failed validation.\n\nDetection: Our monitoring alerted the on-call engineer 4 minutes after the deploy.\n\nResolution: We rolled back to the previous version at 09:50. Payments recovered at 09:55.\n\nAction items:\n- Add a contract test for the payment payload (owner: Omar, due May 20).\n- Release checkout changes behind a feature flag (owner: Sara).\n\nThis review is blameless: the goal is to improve the system, not to blame a person.',
      kw: [
        ['Incident', {ar: 'حادثة / عطل', en: 'incident / outage'}],
        ['Root cause', {ar: 'السبب الجذري', en: 'root cause'}],
        ['on-call engineer', {ar: 'المهندس المناوب', en: 'the on-call engineer'}],
        ['Resolution', {ar: 'الحل', en: 'the fix'}],
        ['feature flag', {ar: 'مفتاح يشغّل ويوقف ميزة من دون deploy', en: 'a switch that turns a feature on and off without a deploy'}],
        ['blameless', {ar: 'دون لوم أشخاص', en: 'without blaming people'}]
      ],
      tr: {ar: 'كان الدفع متوقفاً لمدة 45 دقيقة. السبب: النسخة الجديدة تنتظر حقل currency_code والمزوّد يرسل currency. نبّهت المراقبة بعد 4 دقائق، ورجعوا إلى النسخة القديمة. المهام القادمة: اختبار للبيانات، وfeature flag.', en: 'Payments were down for 45 minutes. Cause: the new version expected a currency_code field but the provider sends currency. Monitoring alerted after 4 minutes and they rolled back. Next steps: a data test and a feature flag.'},
      qs: [
        [
          {ar: 'ما الـ root cause؟', en: 'What is the root cause?'},
          {ar: 'اختلاف اسم الحقل: الخدمة تنتظر currency_code والمزوّد يرسل currency.', en: 'A field name mismatch: the service expects currency_code but the provider sends currency.'}
        ],
        [
          {ar: 'لماذا الكتابة blameless مهمة؟', en: 'Why does blameless writing matter?'},
          {ar: 'لكي يحكي الناس ما حدث بصراحة، ويكون التركيز على تحسين النظام.', en: 'So people describe what happened honestly and the focus stays on improving the system.'}
        ]
      ]
    },
    {
      t: {ar: 'حوار: اجتماع Standup', en: 'Dialogue: a standup meeting'},
      cat: {ar: 'حوار', en: 'dialogue'},
      lvl: 1,
      code: false,
      text: 'Lead: Good morning, everyone. Let\'s start. Ahmed?\nAhmed: Yesterday I finished the Google Sheets integration. Today I\'m going to write tests for it. No blockers.\nLead: Great. Mona?\nMona: I\'m still working on the login bug. I found the cause, but I need access to the production logs.\nLead: OK, I\'ll give you access after the meeting.\nMona: Thanks!\nLead: Anything else? No? Let\'s wrap up. Thanks, everyone.',
      kw: [
        ['Let\'s start', {ar: 'هيا نبدأ', en: 'let\'s get started'}],
        ['I\'m going to', {ar: 'سأفعل (خطة)', en: 'I\'m going to (a plan)'}],
        ['No blockers', {ar: 'لا يوجد ما يوقفني', en: 'nothing is blocking me'}],
        ['I\'m still working on', {ar: 'ما زلت أعمل على', en: 'still working on'}],
        ['access', {ar: 'صلاحية وصول', en: 'access permission'}],
        ['Let\'s wrap up', {ar: 'هيا نختم', en: 'let\'s wrap up'}]
      ],
      tr: {ar: 'اجتماع standup: أحمد أنهى ربط Google Sheets وسيكتب اختبارات. منى ما زالت على bug تسجيل الدخول، وجدت السبب لكنها تحتاج إلى صلاحية على logs الـ production، والـ lead سيعطيها إياها.', en: 'Standup: Ahmed finished the Google Sheets integration and will write tests. Mona is still on the login bug; she found the cause but needs access to the production logs, and the lead will give it to her.'},
      qs: [
        [{ar: 'ماذا تحتاج منى؟', en: 'What does Mona need?'}, {ar: 'صلاحية وصول إلى production logs.', en: 'Access to the production logs.'}],
        [{ar: 'قل الـ standup الخاص بك بالشكل نفسه', en: 'Say your own standup in the same format'}, 'Yesterday I … Today I\'m going to … No blockers.']
      ]
    },
    {
      t: {ar: 'حوار: مقابلة عمل', en: 'Dialogue: a job interview'},
      cat: {ar: 'حوار', en: 'dialogue'},
      lvl: 2,
      code: false,
      text: 'Interviewer: Tell me about a challenging bug you fixed.\nCandidate: Sure. Last year, our daily report sometimes showed wrong totals. It only happened on Mondays, so it was hard to reproduce.\nInterviewer: How did you find the cause?\nCandidate: I added logging and compared the Monday data with other days. I found out that weekend orders were counted twice because of a time zone issue.\nInterviewer: And how did you fix it?\nCandidate: I converted all dates to UTC before grouping them, and I added a test for weekend orders. Since then, the totals have been correct.\nInterviewer: Great. What did you learn from it?\nCandidate: To check time zones early, and to add a test every time I fix a bug.',
      kw: [
        ['challenging', {ar: 'صعب / فيه تحدٍّ', en: 'challenging'}],
        ['reproduce', {ar: 'تكرار المشكلة لكي تراها', en: 'reproduce the problem to see it'}],
        ['logging', {ar: 'تسجيل الأحداث في الـ logs', en: 'recording events in logs'}],
        ['counted twice', {ar: 'حُسبت مرتين', en: 'counted twice'}],
        ['time zone', {ar: 'المنطقة الزمنية', en: 'The time zone'}],
        ['Since then', {ar: 'منذ ذلك الحين', en: 'since then'}]
      ],
      tr: {ar: 'حكى المرشّح عن bug بطريقة STAR: التقرير يُخرج أرقاماً خاطئة يوم الاثنين. أضاف logging وقارن البيانات، فوجد أن طلبات الويك إند تُحسب مرتين بسبب المنطقة الزمنية. حوّل التواريخ إلى UTC وأضاف اختباراً.', en: 'The candidate described a bug using STAR: the report showed wrong numbers every Monday. He added logging and compared the data, and found weekend orders were counted twice because of the time zone. He converted the dates to UTC and added a test.'},
      qs: [
        [
          {ar: 'حدد Situation وAction وResult', en: 'Identify the Situation, Action and Result'},
          {ar: 'S: التقرير خاطئ يوم الاثنين. A: logging ومقارنة وتحويل إلى UTC واختبار. R: الأرقام صحيحة منذ ذلك الحين.', en: 'S: the report is wrong on Mondays. A: logging, comparison, converting to UTC and a test. R: the numbers have been correct since then.'}
        ],
        [
          {ar: 'لماذا قال "Since then, the totals have been correct" بـ Present perfect؟', en: 'Why did he say "Since then, the totals have been correct" in the present perfect?'},
          {ar: 'لأنه شيء بدأ في الماضي وما زال مستمراً حتى الآن.', en: 'Because it started in the past and is still true now.'}
        ]
      ]
    },
    {
      t: {ar: 'حوار: مكالمة مع عميل', en: 'Dialogue: a call with a client'},
      cat: {ar: 'حوار', en: 'dialogue'},
      lvl: 2,
      code: false,
      text: 'Client: We want to send a WhatsApp message to every customer after they order.\nDeveloper: Got it. Just to make sure I understand: the message goes out right after the order is paid, not when it\'s created?\nClient: Right, after payment.\nDeveloper: And what should the message include?\nClient: The order number, the total, and the delivery date.\nDeveloper: OK. Which platform do you use for orders?\nClient: Shopify.\nDeveloper: Perfect. I can build this with n8n and the WhatsApp Business API. I\'ll send you a short proposal with the timeline and cost by tomorrow.\nClient: Sounds good. Thanks!',
      kw: [
        ['Got it', {ar: 'فهمت', en: 'I see'}],
        ['Just to make sure I understand', {ar: 'لأتأكد أنني فاهم', en: 'just to make sure I understand'}],
        ['right after', {ar: 'بعد ... مباشرة', en: 'right after'}],
        ['include', {ar: 'يحتوي على', en: 'to include'}],
        ['timeline', {ar: 'الجدول الزمني', en: 'the timeline'}],
        ['Sounds good', {ar: 'كل شيء جيد', en: 'sounds good'}]
      ],
      tr: {ar: 'العميل يريد رسالة واتساب لكل عميل بعد الطلب. تأكد المطوّر أنها بعد الدفع لا بعد إنشاء الطلب، وسأل عن محتوى الرسالة والمنصة (Shopify)، ووعد بإرسال عرض فيه المدة والتكلفة غداً.', en: 'The client wants a WhatsApp message for every customer after an order. The developer checked that it is after payment, not after the order is created, asked about the message content and the platform (Shopify), and promised to send a proposal with the time and cost tomorrow.'},
      qs: [
        [
          {ar: 'ما السؤال الذي منع سوء الفهم؟', en: 'Which question prevented a misunderstanding?'},
          {ar: '«بعد الدفع ولا بعد إنشاء الطلب؟» لأن هذا يغيّر الـ trigger.', en: '"After payment or after the order is created?" because that changes the trigger.'}
        ],
        [{ar: 'اكتب سؤال توضيح آخر يمكن طرحه', en: 'Write another clarifying question you could ask'}, 'What should happen if the customer doesn\'t have WhatsApp?']
      ]
    }
  ];

  // ---------- phrase templates ----------
  var PHRASES = [
    {
      c: {ar: 'شرح الكود', en: 'Explaining code'},
      p: 'This function takes ___ and returns ___.',
      u: {ar: 'لوصف دالة: ماذا تأخذ وماذا تُرجع', en: 'To describe a function: what it takes and what it returns'}
    },
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'This script reads a file and then ___.', u: {ar: 'لوصف سكريبت يتعامل مع ملفات', en: 'To describe a script that works with files'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'I wrote this program to automate ___.', u: {ar: 'لشرح الهدف من برنامج كتبته', en: 'To explain the purpose of a program you wrote'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'The purpose of this loop is to ___.', u: {ar: 'لشرح وظيفة حلقة تكرار', en: 'To explain what a loop does'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'If the condition is true, the program will ___.', u: {ar: 'لشرح سلوك جملة شرطية', en: 'To explain how an if statement behaves'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'This code raises an error when ___.', u: {ar: 'لوصف متى يحدث خطأ في الكود', en: 'To describe when the code throws an error'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'I used a dictionary to store ___.', u: {ar: 'لشرح سبب استخدام قاموس', en: 'To explain why you used a dictionary'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'This variable keeps track of ___.', u: {ar: 'لشرح دور متغيّر معين', en: 'To explain what a variable is for'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'The output of this program is ___.', u: {ar: 'لوصف ناتج البرنامج', en: 'To describe what the program outputs'}},
    {c: {ar: 'شرح الكود', en: 'Explaining code'}, p: 'I fixed the bug by changing ___.', u: {ar: 'لوصف كيف حللت مشكلة في الكود', en: 'To describe how you fixed a problem in the code'}},
    {c: {ar: 'طلب مساعدة', en: 'Asking for help'}, p: 'I\'m trying to ___, but I get this error: ___.', u: {ar: 'أول جملة في أي سؤال', en: 'The first sentence of any question'}},
    {c: {ar: 'طلب مساعدة', en: 'Asking for help'}, p: 'I have already tried ___ and ___.', u: {ar: 'حتى لا يقترح أحد ما جرّبته', en: 'So nobody suggests what you\'ve already tried'}},
    {c: {ar: 'طلب مساعدة', en: 'Asking for help'}, p: 'Could you point me in the right direction?', u: {ar: 'عندما تحتاج إلى توجيه لا حل كامل', en: 'When you need direction, not a full solution'}},
    {c: {ar: 'طلب مساعدة', en: 'Asking for help'}, p: 'Is this a known issue, or am I missing something?', u: {ar: 'تسأل هل المشكلة معروفة', en: 'Asking whether the problem is known'}},
    {
      c: {ar: 'طلب مساعدة', en: 'Asking for help'},
      p: 'Thanks, that worked! The problem was ___.',
      u: {ar: 'عندما تجد الحل، اكتبه لمن بعدك', en: 'When you find the fix, write it down for the next person'}
    },
    {c: {ar: 'Bug والدعم', en: 'Bugs & support'}, p: 'Steps to reproduce:\n1. ___\n2. ___', u: {ar: 'خطوات تكرار المشكلة', en: 'The steps to make the problem happen again'}},
    {c: {ar: 'Bug والدعم', en: 'Bugs & support'}, p: 'Expected: ___\nActual: ___', u: {ar: 'المتوقع مقابل الحاصل', en: 'Expected versus actual'}},
    {c: {ar: 'Bug والدعم', en: 'Bugs & support'}, p: 'This happens only when ___.', u: {ar: 'تحدد متى تظهر المشكلة', en: 'Pinning down when the problem appears'}},
    {c: {ar: 'Bug والدعم', en: 'Bugs & support'}, p: 'As a workaround, you can ___.', u: {ar: 'حل مؤقت', en: 'A temporary fix'}},
    {c: {ar: 'Bug والدعم', en: 'Bugs & support'}, p: 'The issue was caused by ___. It is fixed in version ___.', u: {ar: 'تشرح السبب والإصلاح', en: 'Explaining the cause and the fix'}},
    {c: {ar: 'إيميل وعملاء', en: 'Email & clients'}, p: 'Just a quick update on ___:', u: {ar: 'بداية إيميل تحديث', en: 'Opening an update email'}},
    {c: {ar: 'إيميل وعملاء', en: 'Email & clients'}, p: 'Could you clarify what you mean by ___?', u: {ar: 'تطلب توضيح', en: 'Asking for clarification'}},
    {c: {ar: 'إيميل وعملاء', en: 'Email & clients'}, p: 'I will send you ___ by ___.', u: {ar: 'تحدد موعد تسليم', en: 'Setting a delivery date'}},
    {
      c: {ar: 'إيميل وعملاء', en: 'Email & clients'},
      p: 'That is outside the current scope, but I can add it for ___.',
      u: {ar: 'تتعامل مع طلب إضافي بأدب', en: 'Handling an extra request politely'}
    },
    {c: {ar: 'إيميل وعملاء', en: 'Email & clients'}, p: 'Please let me know if you have any questions.', u: {ar: 'ختام مهذب', en: 'A polite sign-off'}},
    {c: {ar: 'إيميل وعملاء', en: 'Email & clients'}, p: 'Sorry for the delay. Here is ___.', u: {ar: 'اعتذار قصير عن التأخير', en: 'A short apology for a delay'}},
    {c: {ar: 'اجتماعات وStandup', en: 'Meetings & standups'}, p: 'Yesterday I ___. Today I will ___. No blockers.', u: {ar: 'Standup في 3 جمل', en: 'A standup in 3 sentences'}},
    {
      c: {ar: 'اجتماعات وStandup', en: 'Meetings & standups'},
      p: 'Could you repeat that, please? I didn\'t catch the last part.',
      u: {ar: 'عندما لا تسمع جيداً', en: 'When you didn\'t hear well'}
    },
    {c: {ar: 'اجتماعات وStandup', en: 'Meetings & standups'}, p: 'Just to make sure I understand: you want ___, right?', u: {ar: 'تتأكد أنك فاهم', en: 'Checking that you understood'}},
    {c: {ar: 'اجتماعات وStandup', en: 'Meetings & standups'}, p: 'Let me check and get back to you.', u: {ar: 'عندما لا تعرف الإجابة الآن', en: 'When you don\'t know the answer yet'}},
    {c: {ar: 'اجتماعات وStandup', en: 'Meetings & standups'}, p: 'I\'m blocked by ___. Can someone help?', u: {ar: 'تقول إن هناك ما يوقفك', en: 'Saying something is blocking you'}},
    {c: {ar: 'مقابلات', en: 'Interviews'}, p: 'I\'m a ___ with experience in ___.', u: {ar: 'بداية تقديم نفسك', en: 'Opening your self-introduction'}},
    {c: {ar: 'مقابلات', en: 'Interviews'}, p: 'In my last project, I was responsible for ___.', u: {ar: 'تحدد دورك', en: 'Stating your role'}},
    {c: {ar: 'مقابلات', en: 'Interviews'}, p: 'The biggest challenge was ___, so I ___.', u: {ar: 'تحكي تحدياً وحلّه', en: 'Telling a challenge and how you solved it'}},
    {c: {ar: 'مقابلات', en: 'Interviews'}, p: 'As a result, we ___ (by ___%).', u: {ar: 'النتيجة بالأرقام', en: 'The result in numbers'}},
    {
      c: {ar: 'مقابلات', en: 'Interviews'},
      p: 'I haven\'t used ___ yet, but I have used ___, which is similar.',
      u: {ar: 'عندما تُسأل عن شيء لا تعرفه', en: 'When you\'re asked about something you don\'t know'}
    },
    {c: 'Code review', p: 'Nit: ___ (not a blocker).', u: {ar: 'ملاحظة صغيرة لن توقف الدمج', en: 'a small note that won\'t block the merge'}},
    {c: 'Code review', p: 'What happens if ___ is empty?', u: {ar: 'تسأل عن edge case', en: 'asking about an edge case'}},
    {c: 'Code review', p: 'Could we extract this into a separate function?', u: {ar: 'تقترح تقسيم الكود', en: 'suggesting splitting the code'}},
    {c: 'Code review', p: 'I\'d suggest ___ because ___.', u: {ar: 'اقتراح ومعاه السبب', en: 'a suggestion with the reason'}},
    {c: 'Code review', p: 'Good catch, thanks! Fixed in ___.', u: {ar: 'ترد على ملاحظة صحيحة', en: 'replying to a fair comment'}},
    {c: 'Code review', p: 'I kept it this way because ___. Happy to change it if you prefer.', u: {ar: 'تشرح اختيارك بأدب', en: 'explaining your choice politely'}},
    {c: 'Code review', p: 'Looks good overall. Just a couple of small comments.', u: {ar: 'بداية مراجعة ودودة', en: 'a friendly start to a review'}},
    {c: 'Code review', p: 'LGTM. Approving.', u: {ar: 'موافقة', en: 'approval'}},
    {
      c: {ar: 'وصف Pull request', en: 'A pull request description'},
      p: 'This PR ___ (adds / fixes / updates) ___.',
      u: {ar: 'أول سطر في وصف أي PR', en: 'the first line of any PR description'}
    },
    {c: {ar: 'وصف Pull request', en: 'A pull request description'}, p: 'How to test:\n1. ___\n2. ___', u: {ar: 'خطوات التجربة للمراجع', en: 'test steps for the reviewer'}},
    {c: {ar: 'وصف Pull request', en: 'A pull request description'}, p: 'Closes #___', u: {ar: 'يغلق الـ issue آلياً عند الدمج', en: 'closes the issue automatically when merged'}},
    {c: {ar: 'وصف Pull request', en: 'A pull request description'}, p: 'Breaking changes: none.', u: {ar: 'تطمئن المراجع', en: 'reassuring the reviewer'}},
    {c: {ar: 'التقدير والمواعيد', en: 'Estimates and deadlines'}, p: 'I estimate this will take about ___ days.', u: {ar: 'تقدير وقت', en: 'estimating time'}},
    {
      c: {ar: 'التقدير والمواعيد', en: 'Estimates and deadlines'},
      p: 'It depends on ___. I\'ll know more by ___.',
      u: {ar: 'عندما يكون التقدير غير واضح بعد', en: 'when the estimate isn\'t clear yet'}
    },
    {c: {ar: 'التقدير والمواعيد', en: 'Estimates and deadlines'}, p: 'I can deliver ___ by ___ if ___.', u: {ar: 'وعد بشرط', en: 'a promise with a condition'}},
    {
      c: {ar: 'التقدير والمواعيد', en: 'Estimates and deadlines'},
      p: 'I\'m running behind on ___ because ___. The new ETA is ___.',
      u: {ar: 'تبلّغ بالتأخير بوضوح', en: 'reporting a delay clearly'}
    },
    {c: {ar: 'التقدير والمواعيد', en: 'Estimates and deadlines'}, p: 'Would it be possible to move the deadline to ___?', u: {ar: 'تطلب تأجيل بأدب', en: 'asking for more time politely'}},
    {
      c: {ar: 'التقدير والمواعيد', en: 'Estimates and deadlines'},
      p: 'To meet the deadline, I suggest we move ___ to the next version.',
      u: {ar: 'تقترح تقليل المطلوب', en: 'suggesting a smaller scope'}
    },
    {c: {ar: 'العرض والشرح', en: 'Presenting and explaining'}, p: 'Let me share my screen.', u: {ar: 'بداية عرض', en: 'starting a presentation'}},
    {c: {ar: 'العرض والشرح', en: 'Presenting and explaining'}, p: 'Let me walk you through ___.', u: {ar: 'تشرح خطوة بخطوة', en: 'explaining step by step'}},
    {c: {ar: 'العرض والشرح', en: 'Presenting and explaining'}, p: 'As you can see here, ___.', u: {ar: 'تشير إلى شيء على الشاشة', en: 'pointing at something on the screen'}},
    {c: {ar: 'العرض والشرح', en: 'Presenting and explaining'}, p: 'To sum up, ___.', u: {ar: 'تلخّص', en: 'summarizing'}},
    {c: {ar: 'العرض والشرح', en: 'Presenting and explaining'}, p: 'Does that make sense so far?', u: {ar: 'تتأكد أنهم فاهمون', en: 'checking that they understand'}},
    {c: {ar: 'العرض والشرح', en: 'Presenting and explaining'}, p: 'Any questions before I move on?', u: {ar: 'قبل أن تنتقل إلى جزء آخر', en: 'before moving to the next part'}},
    {c: {ar: 'رسائل سريعة', en: 'Quick messages'}, p: 'Quick question: ___?', u: {ar: 'سؤال سريع في Slack', en: 'a quick question in Slack'}},
    {c: {ar: 'رسائل سريعة', en: 'Quick messages'}, p: 'FYI: ___.', u: {ar: 'معلومة للعلم', en: 'information for the record'}},
    {c: {ar: 'رسائل سريعة', en: 'Quick messages'}, p: 'Any update on ___?', u: {ar: 'تتابع شيئاً متأخراً', en: 'following up on something late'}},
    {c: {ar: 'رسائل سريعة', en: 'Quick messages'}, p: 'I\'ll get back to you by ___.', u: {ar: 'تعد برد في وقت محدد', en: 'promising a reply by a set time'}},
    {c: {ar: 'رسائل سريعة', en: 'Quick messages'}, p: 'Sorry, I missed your message. ___', u: {ar: 'اعتذار عن رد متأخر', en: 'apologizing for a late reply'}},
    {c: {ar: 'رسائل سريعة', en: 'Quick messages'}, p: 'Is now a good time for a quick call?', u: {ar: 'تطلب مكالمة', en: 'asking for a call'}},
    {
      c: {ar: 'التفاوض مع العميل', en: 'Negotiating with a client'},
      p: 'That\'s a great idea. It\'s not part of the current scope, but I can add it for ___.',
      u: {ar: 'طلب زيادة خارج الاتفاق', en: 'a request outside the agreement'}
    },
    {
      c: {ar: 'التفاوض مع العميل', en: 'Negotiating with a client'},
      p: 'Based on the requirements, the cost is ___ and the timeline is ___.',
      u: {ar: 'عرض السعر والمدة', en: 'quoting the price and time'}
    },
    {c: {ar: 'التفاوض مع العميل', en: 'Negotiating with a client'}, p: 'If we remove ___, we can deliver by ___.', u: {ar: 'تفاوض على المدة', en: 'negotiating the timeline'}},
    {c: {ar: 'التفاوض مع العميل', en: 'Negotiating with a client'}, p: 'I\'d recommend ___ because it\'s easier to maintain.', u: {ar: 'توصية مع سبب', en: 'a recommendation with a reason'}},
    {c: {ar: 'مقابلات', en: 'Interviews'}, p: 'Could you tell me more about the team and how you work?', u: {ar: 'سؤال منك في آخر المقابلة', en: 'your question at the end of an interview'}},
    {c: {ar: 'مقابلات', en: 'Interviews'}, p: 'I\'m excited about this role because ___.', u: {ar: 'تُظهر اهتمامك', en: 'showing interest'}},
    {c: {ar: 'مقابلات', en: 'Interviews'}, p: 'One thing I\'m working on improving is ___.', u: {ar: 'إجابة سؤال نقطة الضعف', en: 'answering the weakness question'}}
  ];

  // ---------- grammar rules ----------
  var GRAMMAR = [
    {
      h: 'a / an / the',
      p: {ar: 'a/an لشيء يُذكر أول مرة، وthe لشيء معروف. وan قبل صوت متحرك: an error، an API، an HTML file.', en: 'a/an for something mentioned for the first time, the for something already known. Use an before a vowel sound: an error, an API, an HTML file.'},
      bad: 'I got a error in the API.',
      good: 'I got an error from the API.',
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'}
    },
    {
      h: {ar: 'Countable و uncountable', en: 'Countable and uncountable'},
      p: {ar: 'data وinformation وfeedback وsoftware وcode لا تُجمع: من دون s ومن دون a.', en: 'data, information, feedback, software and code don\'t take a plural: no s and no a.'},
      bad: 'Thanks for the feedbacks and the informations.',
      good: 'Thanks for the feedback and the information.',
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'}
    },
    {
      h: {ar: 'Prepositions شائعة', en: 'Common prepositions'},
      p: {ar: 'in a file، on a page/line، at 10 PM، on Monday، in the code، to the server، from the API.', en: 'in a file, on a page/line, at 10 PM, on Monday, in the code, to the server, from the API.'},
      bad: 'The error is in line 12 at the file.',
      good: 'The error is on line 12 in the file.',
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'}
    },
    {
      h: {ar: 'المقارنة', en: 'Comparisons'},
      p: {ar: 'er للكلمات القصيرة (faster)، وmore للطويلة (more reliable). ولا تجمع بينهما.', en: '-er for short words (faster), more for long words (more reliable). Never use both.'},
      bad: 'The new version is more faster.',
      good: 'The new version is faster and more reliable.',
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'}
    },
    {
      h: {ar: 'Too و enough', en: 'Too and enough'},
      p: {ar: 'too + صفة = زيادة عن اللزوم. صفة + enough = بما يكفي. enough تأتي بعد الصفة.', en: 'too + adjective = more than needed. adjective + enough = sufficient. enough comes after the adjective.'},
      bad: 'The file is enough big.',
      good: 'The file is big enough.',
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'}
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'جمع الأسماء: s وes وies', en: 'Noun plurals: -s, -es, -ies'},
      p: {ar: 'أغلب الأسماء تأخذ s. ما ينتهي بـ s وx وch وsh يأخذ es. وما ينتهي بحرف ساكن + y يتحول إلى ies.', en: 'Most nouns add -s. Nouns ending in s, x, ch or sh add -es. Consonant + y becomes -ies.'},
      bad: 'Two boxs and three librarys.',
      good: 'Two boxes and three libraries.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'جموع شاذة', en: 'Irregular plurals'},
      p: {ar: 'هناك أسماء لا تُجمع بـ s: person ← people، child ← children، index ← indices أو indexes، analysis ← analyses.', en: 'Some nouns have irregular plurals: person → people, child → children, index → indices or indexes, analysis → analyses.'},
      bad: 'Ten persons joined the call.',
      good: 'Ten people joined the call.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'ضمائر الفاعل والمفعول', en: 'Subject and object pronouns'},
      p: {ar: 'I وhe وshe وwe وthey فاعل (قبل الفعل). me وhim وher وus وthem مفعول (بعد الفعل أو حرف الجر).', en: 'I, he, she, we and they are subjects (before the verb). Me, him, her, us and them are objects (after a verb or preposition).'},
      bad: 'Me and Sara fixed the bug.',
      good: 'Sara and I fixed the bug.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: 'between you and me',
      p: {ar: 'بعد حروف الجر (between وfor وwith وto) نستخدم ضمير المفعول: me لا I.', en: 'After prepositions (between, for, with, to) use the object pronoun: me, not I.'},
      bad: 'Send the report to Ali and I.',
      good: 'Send the report to Ali and me.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'ضمائر الملكية: my وmine', en: 'Possessive words: my and mine'},
      p: {ar: 'my وyour وour قبل الاسم (my laptop). mine وyours وours وحدها من دون اسم (it\'s mine).', en: 'my, your and our go before a noun (my laptop). mine, yours and ours stand alone (it\'s mine).'},
      bad: 'This laptop is my.',
      good: 'This laptop is mine.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'الضمائر الانعكاسية (myself)', en: 'Reflexive pronouns (myself)'},
      p: {ar: 'myself وyourself وitself عندما يكون الفاعل والمفعول الشخص نفسه، أو للتأكيد (I did it myself). ولا تستخدمها بدل me.', en: 'Use myself, yourself and itself when the subject and object are the same, or for emphasis. Don\'t use them instead of me.'},
      bad: 'Please contact myself for access.',
      good: 'Please contact me for access.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'ترتيب الصفات', en: 'Order of adjectives'},
      p: {ar: 'عندما توجد عدة صفات: الرأي ← الحجم ← العمر ← الشكل ← اللون ← الأصل ← المادة ← الغرض، ثم الاسم.', en: 'With several adjectives: opinion → size → age → shape → colour → origin → material → purpose, then the noun.'},
      bad: 'a black new small laptop',
      good: 'a small new black laptop'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'صفات ed وing', en: 'Adjectives with -ed and -ing'},
      p: {ar: 'ed لإحساسك أنت (I\'m bored)، وing للشيء الذي سبّب الإحساس (the meeting is boring).', en: '-ed describes how you feel (I\'m bored); -ing describes what causes the feeling (the meeting is boring).'},
      bad: 'I am very interesting in AI.',
      good: 'I am very interested in AI.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'good و well', en: 'Good and well'},
      p: {ar: 'good صفة تصف اسماً (good code). well ظرف يصف فعلاً (it works well). وfeel well = صحتك جيدة.', en: 'good is an adjective for nouns (good code). well is an adverb for verbs (it works well). feel well = healthy.'},
      bad: 'The script runs good.',
      good: 'The script runs well.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'الظرف بـ ly', en: 'Adverbs with -ly'},
      p: {ar: 'أغلب الظروف = الصفة + ly: quick ← quickly، careful ← carefully. والظرف يصف الفعل لا الاسم.', en: 'Most adverbs are adjective + -ly: quick → quickly, careful → carefully. An adverb describes the verb, not the noun.'},
      bad: 'Check the logs careful.',
      good: 'Check the logs carefully.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'مكان ظروف التكرار', en: 'Where adverbs of frequency go'},
      p: {ar: 'always وusually وoften وnever قبل الفعل العادي، وبعد to be: I always test / it is always slow.', en: 'always, usually, often and never go before a normal verb and after to be: I always test / it is always slow.'},
      bad: 'I test always my code.',
      good: 'I always test my code.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'much و many', en: 'Much and many'},
      p: {ar: 'many مع ما يُعدّ (many bugs)، وmuch مع ما لا يُعدّ (much time). وa lot of مع الاثنين.', en: 'many with countable nouns (many bugs), much with uncountable nouns (much time). a lot of works with both.'},
      bad: 'We don\'t have many time.',
      good: 'We don\'t have much time.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'a few و a little', en: 'A few and a little'},
      p: {ar: 'a few مع ما يُعدّ (a few files)، وa little مع ما لا يُعدّ (a little memory). ومن دون a يصبح المعنى «ليس كافياً».', en: 'a few with countable (a few files), a little with uncountable (a little memory). Without a, the meaning is "not enough".'},
      bad: 'I need a little minutes.',
      good: 'I need a few minutes.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'some و any', en: 'Some and any'},
      p: {ar: 'some في الإثبات والعروض (some bugs, would you like some tea?)، وany في النفي والسؤال (any errors?).', en: 'some in positive sentences and offers; any in negatives and questions (Are there any errors?).'},
      bad: 'There aren\'t some errors.',
      good: 'There aren\'t any errors.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'each و every + مفرد', en: 'Each and every take a singular noun'},
      p: {ar: 'each وevery بعدهم اسم مفرد وفعل مفرد: every user has a role.', en: 'each and every take a singular noun and a singular verb: every user has a role.'},
      bad: 'Every users have an account.',
      good: 'Every user has an account.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'one of the + جمع', en: 'One of the + plural noun'},
      p: {ar: 'بعد one of the يأتي الاسم جمعاً، لكن الفعل مفرد لأن الفاعل one.', en: 'After one of the, the noun is plural, but the verb is singular because the subject is one.'},
      bad: 'One of the test are failing.',
      good: 'One of the tests is failing.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'التفضيل: the + est / the most', en: 'Superlatives: the + -est / the most'},
      p: {ar: 'the + est للكلمات القصيرة (the fastest)، وthe most للطويلة (the most secure). وهناك شواذ: good ← better ← the best، bad ← worse ← the worst.', en: 'the + -est for short words (the fastest), the most for long words (the most secure). Irregular: good → better → best, bad → worse → worst.'},
      bad: 'This is the most fast option.',
      good: 'This is the fastest option.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'حروف الجر للوقت: in / on / at', en: 'Prepositions of time: in / on / at'},
      p: {ar: 'at للساعة (at 5 PM)، on لليوم والتاريخ (on Monday, on 3 May)، in للشهر والسنة والفترات (in March, in 2026, in the morning).', en: 'at for clock times, on for days and dates, in for months, years and parts of the day.'},
      bad: 'The meeting is in Monday at the morning.',
      good: 'The meeting is on Monday in the morning.'
    },
    {
      c: {ar: 'أقسام الكلام', en: 'Parts of speech'},
      h: {ar: 'حروف الجر للمكان', en: 'Prepositions of place'},
      p: {ar: 'in داخل شيء (in the folder)، on على سطح أو صفحة (on the page, on GitHub)، at لنقطة أو عنوان (at the office).', en: 'in = inside (in the folder), on = on a surface or page (on the page, on GitHub), at = a point or address (at the office).'},
      bad: 'The file is on the folder in GitHub.',
      good: 'The file is in the folder on GitHub.'
    },
    {
      id: 'Present simple للحقايق والتوثيق',
      h: {ar: 'Present simple للحقائق والتوثيق', en: 'Present simple for facts and docs'},
      p: {ar: 'مع he/she/it نضيف s للفعل. وهذا هو الزمن الأساسي في التوثيق وREADME.', en: 'With he/she/it we add s to the verb. It\'s the main tense in docs and READMEs.'},
      bad: 'The function return a list.',
      good: 'The function returns a list.',
      c: {ar: 'الأزمنة', en: 'Tenses'}
    },
    {
      id: 'Past simple للي حصل',
      h: {ar: 'Past simple لما حدث', en: 'Past simple for what happened'},
      p: {ar: 'في bug reports والـ standups: الفعل في الماضي.', en: 'In bug reports and standups: the verb in the past.'},
      bad: 'Yesterday I finish the login page.',
      good: 'Yesterday I finished the login page.',
      c: {ar: 'الأزمنة', en: 'Tenses'}
    },
    {
      id: 'Present perfect للمحاولات والنتايج',
      h: {ar: 'Present perfect للمحاولات والنتائج', en: 'Present perfect for attempts and results'},
      p: {ar: 'have/has + التصريف الثالث: لما حدث وما زال له أثر، أو من دون وقت محدد.', en: 'have/has + the third form: for what happened and still has an effect, or with no specific time.'},
      bad: 'I tried already restart it.',
      good: 'I have already restarted it.',
      c: {ar: 'الأزمنة', en: 'Tenses'}
    },
    {
      h: {ar: 'Since و for', en: 'Since and for'},
      p: {ar: 'since + نقطة بداية (since 2023، since Monday). for + مدة (for two years). والاثنان غالباً مع present perfect.', en: 'since + a starting point (since 2023, since Monday). for + a length of time (for two years). Both usually go with the present perfect.'},
      bad: 'I work with n8n since two years.',
      good: 'I have worked with n8n for two years.',
      c: {ar: 'الأزمنة', en: 'Tenses'}
    },
    {
      h: {ar: 'Will و going to', en: 'Will and going to'},
      p: {ar: 'will لقرار اللحظة أو الوعد. going to لخطة محددة مسبقاً. ولا يأتي to بعد will.', en: 'will for a decision made now or a promise. going to for a plan decided before. There is no to after will.'},
      bad: 'Tomorrow I will to deploy it.',
      good: 'Tomorrow I\'m going to deploy it.',
      c: {ar: 'الأزمنة', en: 'Tenses'}
    },
    {
      id: 'Present continuous للشغل الجاري',
      h: {ar: 'Present continuous للعمل الجاري', en: 'Present continuous for work in progress'},
      p: {ar: 'am/is/are + ing لشيء تعمل فيه الآن.', en: 'am/is/are + -ing for something you are doing now.'},
      bad: 'I work on the bug now.',
      good: 'I\'m working on the bug now.',
      c: {ar: 'الأزمنة', en: 'Tenses'}
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      h: 'Past continuous',
      p: {ar: 'was/were + ing لشيء كان مستمراً في الماضي، وغالباً حدث شيء آخر أثناءه.', en: 'was/were + -ing for an action in progress in the past, often interrupted by another action.'},
      bad: 'I was deploy when the server crashed.',
      good: 'I was deploying when the server crashed.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      h: 'Present perfect continuous',
      p: {ar: 'have/has been + ing لشيء بدأ في الماضي وما زال مستمراً حتى الآن، وغالباً مع for وsince.', en: 'have/has been + -ing for something that started in the past and is still going on, often with for and since.'},
      bad: 'I am waiting for the build since 10 AM.',
      good: 'I have been waiting for the build since 10 AM.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      h: 'Past perfect',
      p: {ar: 'had + التصريف الثالث لشيء حدث قبل شيء آخر في الماضي.', en: 'had + past participle for something that happened before another past event.'},
      bad: 'When I arrived, the meeting already started.',
      good: 'When I arrived, the meeting had already started.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      id: 'Present perfect ولا past simple',
      h: {ar: 'Present perfect أم past simple', en: 'Present perfect or past simple'},
      p: {ar: 'إذا ذكرت وقتاً محدداً انتهى (yesterday, last week, in 2024) فاستخدم past simple. من دون وقت أو حتى الآن استخدم present perfect.', en: 'With a finished time (yesterday, last week, in 2024) use the past simple. With no time, or up to now, use the present perfect.'},
      bad: 'I have fixed it yesterday.',
      good: 'I fixed it yesterday.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      id: 'أفعال مبتجيش في المستمر',
      h: {ar: 'أفعال لا تأتي في المستمر', en: 'Verbs not used in the continuous'},
      p: {ar: 'أفعال الحالة مثل know وunderstand وneed وwant وbelong وmean لا نقولها بـ ing.', en: 'State verbs like know, understand, need, want, belong and mean are not normally used with -ing.'},
      bad: 'I am understanding the problem now.',
      good: 'I understand the problem now.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      h: {ar: 'تصريف الأفعال الشاذة', en: 'Irregular verb forms'},
      p: {ar: 'أفعال كثيرة ماضيها ليس بـ ed: write-wrote-written، run-ran-run، build-built-built، send-sent-sent، break-broke-broken. احفظها.', en: 'Many verbs don\'t use -ed: write-wrote-written, run-ran-run, build-built-built, send-sent-sent, break-broke-broken.'},
      bad: 'I writed the tests and sended the PR.',
      good: 'I wrote the tests and sent the PR.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      h: {ar: 'المستقبل بعد when وif', en: 'No will after when and if'},
      p: {ar: 'بعد when وif وas soon as وbefore نستخدم المضارع للمستقبل، لا will.', en: 'After when, if, as soon as and before, use the present tense for the future, not will.'},
      bad: 'I will call you when the build will finish.',
      good: 'I will call you when the build finishes.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      h: {ar: 'used to للعادة في الماضي', en: 'Used to for past habits'},
      p: {ar: 'used to + الفعل لشيء كنت تفعله قديماً ثم توقفت. والسؤال والنفي: did you use to / didn\'t use to.', en: 'used to + verb for a past habit that stopped. Question and negative: did you use to / didn\'t use to.'},
      bad: 'I use to work with PHP.',
      good: 'I used to work with PHP.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      h: {ar: 'did + الفعل في المصدر', en: 'Did + base verb'},
      p: {ar: 'في السؤال والنفي بالماضي، did تحمل الماضي، ويعود الفعل بعدها إلى أصله.', en: 'In past questions and negatives, did carries the past, so the main verb returns to its base form.'},
      bad: 'Did you sent the email? I didn\'t saw it.',
      good: 'Did you send the email? I didn\'t see it.'
    },
    {
      c: {ar: 'الأزمنة', en: 'Tenses'},
      id: 'does + الفعل من غير s',
      h: {ar: 'does + الفعل من دون s', en: 'Does + verb without -s'},
      p: {ar: 'مع does وdoesn\'t يأتي الفعل من دون s.', en: 'With does and doesn\'t, the verb has no -s.'},
      bad: 'The API doesn\'t returns an error.',
      good: 'The API doesn\'t return an error.'
    },
    {
      h: {ar: 'Imperative (الأمر) للخطوات والـ commits', en: 'The imperative for steps and commits'},
      p: {ar: 'الفعل في أوله من دون فاعل ومن دون to. ويُستخدم في الخطوات والتعليمات والـ commit messages.', en: 'The verb comes first, with no subject and no to. It\'s used in steps, instructions and commit messages.'},
      bad: 'You should to install the package.',
      good: 'Install the package.',
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'}
    },
    {
      h: {ar: 'Passive voice في التوثيق', en: 'The passive voice in documentation'},
      p: {ar: 'is/are + التصريف الثالث. تستخدمه عندما لا يكون الفاعل مهماً.', en: 'is/are + the third form of the verb. Use it when who did it doesn\'t matter.'},
      bad: 'The file is create automatically.',
      good: 'The file is created automatically.',
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'}
    },
    {
      h: {ar: 'If للشروط', en: 'If for conditions'},
      p: {ar: 'If + مضارع، will + فعل للنتيجة. في الكود والتوثيق يكون المضارع في الاثنين.', en: 'If + present, will + verb for the result. In code and docs, both parts are usually present tense.'},
      bad: 'If the file will not exist, it raise an error.',
      good: 'If the file does not exist, it raises an error.',
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'}
    },
    {
      id: 'Questions صح',
      h: {ar: 'Questions بشكل صحيح', en: 'Correct questions'},
      p: {ar: 'السؤال يبدأ بـ Do/Does/Did أو is/are أو can، وبعدها الفاعل.', en: 'A question starts with Do/Does/Did, is/are or can, followed by the subject.'},
      bad: 'Why the script not working?',
      good: 'Why is the script not working?',
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'}
    },
    {
      h: 'Relative clauses (who / which / that)',
      p: {ar: 'who للناس، وwhich أو that للأشياء. ولا تكرر الضمير بعدها.', en: 'who for people, which or that for things. Don\'t repeat the pronoun after them.'},
      bad: 'This is the function that it sends the email.',
      good: 'This is the function that sends the email.',
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'}
    },
    {
      h: {ar: 'أدوات الربط', en: 'Linking words'},
      p: {ar: 'because (لأن)، so (لذلك)، but (لكن)، however (ومع ذلك، وبعدها فاصلة)، although (رغم أن)، therefore (بالتالي).', en: 'because, so, but, however (followed by a comma), although, therefore.'},
      bad: 'The test passed, however it is slow.',
      good: 'The test passed. However, it is slow.',
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'}
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'ترتيب الجملة: فاعل ← فعل ← مفعول', en: 'Word order: subject → verb → object'},
      p: {ar: 'الجملة الإنجليزية تبدأ بالفاعل وبعده الفعل ثم المفعول، والوقت والمكان في الآخر.', en: 'An English sentence starts with the subject, then the verb, then the object; time and place come at the end.'},
      bad: 'Yesterday fixed the team the bug.',
      good: 'The team fixed the bug yesterday.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'there is و there are', en: 'There is and there are'},
      p: {ar: 'there is + مفرد أو ما لا يُعدّ، there are + جمع. وتقولها مكان «يوجد» بالعربية.', en: 'there is + singular or uncountable, there are + plural. Use it to say that something exists.'},
      bad: 'It has three bugs in this file.',
      good: 'There are three bugs in this file.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'توافق الفاعل مع الفعل', en: 'the verb matches a singular or plural subject'},
      p: {ar: 'الفعل يتبع الفاعل الحقيقي لا أقرب اسم إليه: The list of users is empty.', en: 'The verb agrees with the real subject, not the nearest noun: The list of users is empty.'},
      bad: 'The list of files are empty.',
      good: 'The list of files is empty.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'everyone و nobody مفرد', en: 'Everyone and nobody are singular'},
      p: {ar: 'everyone وeverybody وnobody وsomeone تأخذ فعلاً مفرداً.', en: 'everyone, everybody, nobody and someone take a singular verb.'},
      bad: 'Everyone have access to the repo.',
      good: 'Everyone has access to the repo.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'النفي في الإنجليزي مرة واحدة', en: 'One negative only'},
      p: {ar: 'لا تجمع نفيين في جملة واحدة (don\'t + nothing). استخدم anything أو any.', en: 'Don\'t use two negatives in one sentence (don\'t + nothing). Use anything or any.'},
      bad: 'I don\'t need nothing else.',
      good: 'I don\'t need anything else.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'الإجابات القصيرة', en: 'Short answers'},
      p: {ar: 'ترد بالفعل المساعد نفسه: Does it work? Yes, it does. / Is it ready? No, it isn\'t.', en: 'Answer with the same auxiliary: Does it work? Yes, it does. / Is it ready? No, it isn\'t.'},
      bad: '"Does it work?" "Yes, it works it."',
      good: '"Does it work?" "Yes, it does."'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'السؤال الغير مباشر',
      h: {ar: 'السؤال غير المباشر', en: 'Indirect questions'},
      p: {ar: 'بعد Can you tell me / Do you know ترجع الجملة إلى ترتيبها العادي من دون do/does.', en: 'After Can you tell me / Do you know, use normal word order without do/does.'},
      bad: 'Can you tell me where is the config file?',
      good: 'Can you tell me where the config file is?'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'الكلام المنقول (reported speech)', en: 'Reported speech'},
      p: {ar: 'عندما تنقل كلام شخص في الماضي، يرجع الزمن خطوة: "I am busy" ← He said he was busy.', en: 'When you report past speech, the tense usually moves back: "I am busy" → He said he was busy.'},
      bad: 'He said he is busy yesterday.',
      good: 'He said he was busy yesterday.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'الشرط zero (حقايق)',
      h: {ar: 'الشرط zero (حقائق)', en: 'Zero conditional (facts)'},
      p: {ar: 'If + مضارع، مضارع: لشيء يحدث دائماً. مثل سلوك الكود.', en: 'If + present, present: for something that always happens, like code behaviour.'},
      bad: 'If the token will expire, the request fails.',
      good: 'If the token expires, the request fails.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'الشرط التاني (تخيّل)',
      h: {ar: 'الشرط الثاني (تخيّل)', en: 'Second conditional (imaginary)'},
      p: {ar: 'If + ماضي، would + فعل: لشيء غير حقيقي أو مستبعد الآن.', en: 'If + past, would + verb: for an unreal or unlikely situation now.'},
      bad: 'If I have more time, I would rewrite it.',
      good: 'If I had more time, I would rewrite it.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'الشرط التالت (ندم على الماضي)',
      h: {ar: 'الشرط الثالث (ندم على الماضي)', en: 'Third conditional (past regret)'},
      p: {ar: 'If + had + التصريف الثالث، would have + التصريف الثالث: لشيء لم يحدث في الماضي.', en: 'If + had + past participle, would have + past participle: for something that did not happen.'},
      bad: 'If we tested it, we would avoid the bug.',
      good: 'If we had tested it, we would have avoided the bug.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'المبني للمجهول في الأزمنة التانية',
      h: {ar: 'المبني للمجهول في الأزمنة الأخرى', en: 'Passive in other tenses'},
      p: {ar: 'الماضي: was/were + V3. المضارع التام: has been + V3. المستقبل: will be + V3.', en: 'Past: was/were + V3. Present perfect: has been + V3. Future: will be + V3.'},
      bad: 'The bug was fix last week and will deploy tomorrow.',
      good: 'The bug was fixed last week and will be deployed tomorrow.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'التوازي في القوايم',
      h: {ar: 'التوازي في القوائم', en: 'Parallel structure in lists'},
      p: {ar: 'العناصر في القائمة يجب أن تكون بالشكل نفسه: كلها ing أو كلها أفعال أو كلها أسماء.', en: 'Items in a list should have the same form: all -ing, all verbs, or all nouns.'},
      bad: 'The tool is for testing, to deploy and monitoring.',
      good: 'The tool is for testing, deploying and monitoring.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'الجمل المتلزقة (run-on / comma splice)',
      h: {ar: 'الجمل الملتصقة (run-on / comma splice)', en: 'Run-on sentences and comma splices'},
      p: {ar: 'لا تلصق جملتين كاملتين بفاصلة فقط. افصلهما بنقطة، أو استخدم and/but/so، أو فاصلة منقوطة.', en: 'Don\'t join two full sentences with only a comma. Use a period, and/but/so, or a semicolon.'},
      bad: 'The test failed, I fixed it.',
      good: 'The test failed, so I fixed it.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'الجملة الناقصة (fragment)', en: 'Sentence fragments'},
      p: {ar: 'الجملة يجب أن يكون فيها فاعل وفعل وأن يتم معناها. Because… وحدها ليست جملة.', en: 'A sentence needs a subject and a verb and a complete idea. "Because…" alone is not a sentence.'},
      bad: 'The deploy failed. Because the server was down.',
      good: 'The deploy failed because the server was down.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      id: 'الوصف اللي في المكان الغلط (dangling modifier)',
      h: {ar: 'الوصف الذي في المكان الخطأ (dangling modifier)', en: 'Dangling modifiers'},
      p: {ar: 'العبارة التي في أول الجملة يجب أن تصف الفاعل الذي بعدها مباشرة.', en: 'An opening phrase must describe the subject that comes right after it.'},
      bad: 'After reading the docs, the bug was easy.',
      good: 'After reading the docs, I found the bug easy.'
    },
    {
      c: {ar: 'تركيب الجملة', en: 'Sentence structure'},
      h: {ar: 'let و allow', en: 'Let and allow'},
      p: {ar: 'let + شخص + فعل من دون to (let me check). allow + شخص + to + فعل (allow users to log in).', en: 'let + person + verb without to (let me check). allow + person + to + verb (allow users to log in).'},
      bad: 'Let me to check. The app allows users log in.',
      good: 'Let me check. The app allows users to log in.'
    },
    {
      h: 'Can / should / must',
      p: {ar: 'can = يستطيع. should = ينبغي (نصيحة). must = يجب (شرط). والفعل بعدها من دون to ومن دون s.', en: 'can = able to. should = advice. must = a requirement. The verb after them has no to and no s.'},
      bad: 'The name must to be unique.',
      good: 'The name must be unique.',
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'}
    },
    {
      h: 'Make vs Do vs Take',
      p: 'make a request/change/decision. do a test/task/research. take a screenshot/a look/time.',
      bad: 'Can you do a screenshot?',
      good: 'Can you take a screenshot?',
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'}
    },
    {
      id: 'Gerund ولا to + فعل',
      h: {ar: 'Gerund أم to + فعل', en: 'Gerund or to + verb'},
      p: {ar: 'بعض الأفعال يأتي بعدها ing: avoid وfinish وsuggest وconsider وkeep. وبعضها يأتي بعدها to: want وneed وdecide وplan.', en: 'Some verbs take -ing after them: avoid, finish, suggest, consider, keep. Others take to: want, need, decide, plan.'},
      bad: 'I suggest to use a cache.',
      good: 'I suggest using a cache.',
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'}
    },
    {
      h: {ar: 'said و told', en: 'Said and told'},
      p: {ar: 'said من دون شخص بعدها (He said that…). told يجب أن يأتي بعدها شخص (He told me that…).', en: 'said without a person after it (He said that…). told needs a person after it (He told me that…).'},
      bad: 'The client said me that he wants a report.',
      good: 'The client told me that he wants a report.',
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'}
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'have to و must', en: 'Have to and must'},
      p: {ar: 'must عندما ترى أنت أنه ضروري. have to لقاعدة أو ظرف خارجي. والنفي مختلف: don\'t have to = لا يلزم، mustn\'t = ممنوع.', en: 'must when you think it is necessary; have to for an outside rule. Negatives differ: don\'t have to = not necessary, mustn\'t = not allowed.'},
      bad: 'You mustn\'t come today, it\'s optional.',
      good: 'You don\'t have to come today, it\'s optional.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'can و could و be able to', en: 'Can, could and be able to'},
      p: {ar: 'can للقدرة الآن، could للقدرة في الماضي أو للطلب المؤدب، will be able to للمستقبل.', en: 'can for ability now, could for past ability or polite requests, will be able to for the future.'},
      bad: 'I will can finish it tomorrow.',
      good: 'I will be able to finish it tomorrow.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: 'would like',
      p: {ar: 'would like + to + فعل أو اسم، وهي أكثر تأدباً من want.', en: 'would like + to + verb or a noun; it is more polite than want.'},
      bad: 'I would like get access to the repo.',
      good: 'I would like to get access to the repo.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: 'look forward to + ing',
      p: {ar: 'to هنا حرف جر، فيأتي بعدها ing لا المصدر.', en: 'to here is a preposition, so it is followed by -ing.'},
      bad: 'I look forward to hear from you.',
      good: 'I look forward to hearing from you.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'فعل بعد حرف جر = ing', en: 'A verb after a preposition takes -ing'},
      p: {ar: 'أي فعل بعد حرف جر (before, after, by, without, for, about) يأتي بـ ing.', en: 'Any verb after a preposition (before, after, by, without, for, about) takes -ing.'},
      bad: 'Check the logs before to restart.',
      good: 'Check the logs before restarting.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'explain و describe', en: 'Explain and describe'},
      p: {ar: 'explain something to someone. لا يوجد explain me.', en: 'explain something to someone. There is no "explain me".'},
      bad: 'Can you explain me the error?',
      good: 'Can you explain the error to me?'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      id: 'أفعال من غير حرف جر',
      h: {ar: 'أفعال من دون حرف جر', en: 'Verbs without a preposition'},
      p: {ar: 'discuss وcontact وenter وreach وanswer وask يأتي بعدها المفعول مباشرة.', en: 'discuss, contact, enter, reach, answer and ask take the object directly.'},
      bad: 'Let\'s discuss about the design.',
      good: 'Let\'s discuss the design.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'أفعال وحروف جر ثابتة', en: 'Verbs with fixed prepositions'},
      p: {ar: 'depend on، consist of، interested in، good at، responsible for، agree with، wait for، listen to.', en: 'depend on, consist of, interested in, good at, responsible for, agree with, wait for, listen to.'},
      bad: 'It depends of the API. I\'m good in SQL.',
      good: 'It depends on the API. I\'m good at SQL.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'lie و lay', en: 'Lie and lay'},
      p: {ar: 'lie = يرقد أو يكون موجوداً (من دون مفعول). lay = يضع شيئاً (له مفعول). وماضي lie هو lay، فانتبه.', en: 'lie = to rest or be located (no object). lay = to put something down (has an object). The past of lie is lay.'},
      bad: 'The problem lays in the config.',
      good: 'The problem lies in the config.'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'فعل الأمر المؤدب', en: 'Polite commands'},
      p: {ar: 'بدل الأمر المباشر: Could you…? / Would you mind + ing? / Please + فعل.', en: 'Instead of a direct command: Could you…? / Would you mind + -ing? / Please + verb.'},
      bad: 'Send me the file now.',
      good: 'Could you send me the file, please?'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: 'Would you mind + ing',
      p: {ar: 'بعد would you mind يأتي الفعل بـ ing، والرد بالموافقة «No, not at all».', en: 'After would you mind use -ing; agree with "No, not at all."'},
      bad: 'Would you mind to review my PR?',
      good: 'Would you mind reviewing my PR?'
    },
    {
      c: {ar: 'أفعال بقواعد خاصة', en: 'Verbs with special rules'},
      h: {ar: 'Phrasal verbs والمفعول', en: 'Phrasal verbs and objects'},
      p: {ar: 'هناك أفعال مركّبة يمكن أن يأتي المفعول في وسطها (turn it off). وإذا كان المفعول ضميراً فيجب أن يأتي في الوسط.', en: 'Some phrasal verbs can take the object in the middle (turn it off). A pronoun object must go in the middle.'},
      bad: 'Turn off it before you leave.',
      good: 'Turn it off before you leave.'
    },
    {
      h: {ar: 'الحروف الكبيرة وأسماء الأدوات', en: 'Capital letters and tool names'},
      p: {ar: 'أسماء اللغات والأدوات تُكتب بشكلها الرسمي: Python وJavaScript وGitHub وn8n وmacOS. وأول الجملة و I دائماً بحرف كبير.', en: 'Write languages and tools the official way: Python, JavaScript, GitHub, n8n, macOS. A sentence and the word I always start with a capital.'},
      bad: 'i use javascript and github.',
      good: 'I use JavaScript and GitHub.',
      c: {ar: 'علامات الترقيم', en: 'Punctuation'}
    },
    {
      h: {ar: 'جمع الاختصارات', en: 'Plurals of abbreviations'},
      p: {ar: 'الجمع من دون apostrophe: APIs وURLs وPRs. والـ \'s للملكية فقط.', en: 'Plural without an apostrophe: APIs, URLs, PRs. The \'s is only for possession.'},
      bad: 'We have three API\'s.',
      good: 'We have three APIs.',
      c: {ar: 'علامات الترقيم', en: 'Punctuation'}
    },
    {
      h: {ar: 'الأرقام والوحدات', en: 'Numbers and units'},
      p: {ar: 'مسافة بين الرقم والوحدة (5 MB، 30 seconds)، والاسم يبقى جمعاً مع أي رقم غير 1.', en: 'Put a space between the number and the unit (5 MB, 30 seconds), and use a plural noun with any number except 1.'},
      bad: 'The file is 5MB and has 3 row.',
      good: 'The file is 5 MB and has 3 rows.',
      c: {ar: 'علامات الترقيم', en: 'Punctuation'}
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      id: 'الفاصلة في القوايم',
      h: {ar: 'الفاصلة في القوائم', en: 'Commas in lists'},
      p: {ar: 'افصل عناصر القائمة بفواصل. والفاصلة قبل and الأخيرة (Oxford comma) اختيارية لكنها توضّح.', en: 'Separate list items with commas. The comma before the final and (Oxford comma) is optional but clearer.'},
      bad: 'We use Python JavaScript and SQL.',
      good: 'We use Python, JavaScript, and SQL.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'الفاصلة بعد الكلمات الافتتاحية', en: 'Comma after introductory words'},
      p: {ar: 'ضع فاصلة بعد However وFor example وUnfortunately وIn my opinion في أول الجملة.', en: 'Put a comma after However, For example, Unfortunately and In my opinion at the start of a sentence.'},
      bad: 'However the test still fails.',
      good: 'However, the test still fails.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'الفاصلة قبل and/but بين جملتين', en: 'Comma before and/but joining sentences'},
      p: {ar: 'إذا كانت and أو but تربط جملتين كاملتين، فضع فاصلة قبلها.', en: 'When and or but joins two full sentences, put a comma before it.'},
      bad: 'The build passed but the tests are slow.',
      good: 'The build passed, but the tests are slow.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'الفاصلة المنقوطة (;)', en: 'The semicolon (;)'},
      p: {ar: 'تربط جملتين كاملتين متقاربتين في المعنى من دون and. وبعدها حرف صغير.', en: 'It joins two complete, related sentences without and; the next word starts with a small letter.'},
      bad: 'The server is down; Please wait.',
      good: 'The server is down; please wait.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'النقطتين (:)', en: 'The colon (:)'},
      p: {ar: 'قبل قائمة أو شرح أو مثال، وبعد جملة كاملة.', en: 'Before a list, an explanation or an example, after a complete sentence.'},
      bad: 'You need: to install Node.',
      good: 'You need two things: Node and Git.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'الـ apostrophe للملكية', en: 'The apostrophe for possession'},
      p: {ar: '\'s للمفرد (the user\'s email)، وs\' للجمع المنتهي بـ s (the users\' emails).', en: '\'s for singular (the user\'s email), s\' for plurals ending in s (the users\' emails).'},
      bad: 'The users email is wrong.',
      good: 'The user\'s email is wrong.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'its و it\'s', en: 'Its and it\'s'},
      p: {ar: 'it\'s = it is أو it has. its = الخاص به (ملكية من دون apostrophe).', en: 'it\'s = it is or it has. its = belonging to it (no apostrophe).'},
      bad: 'The app lost it\'s connection.',
      good: 'The app lost its connection.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'علامات التنصيص', en: 'the " " marks'},
      p: {ar: 'للكلام المنقول بالضبط أو لاسم رسالة أو زر. والنقطة والفاصلة في الإنجليزية الأمريكية تكونان داخل علامتي التنصيص.', en: 'For exact words, a message or a button name. In American English, periods and commas go inside the quotes.'},
      bad: 'The message says "Done".',
      good: 'The message says "Done."'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'الشرطة في الصفات المركّبة', en: 'Hyphens in compound adjectives'},
      p: {ar: 'عندما تصف كلمتان معاً اسماً قبله، ضع بينهما hyphen: a well-known tool، a two-step process.', en: 'When two words describe a noun together before it, join them with a hyphen: a well-known tool, a two-step process.'},
      bad: 'We need a long term solution.',
      good: 'We need a long-term solution.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'الحروف الكبيرة في العناوين والأسماء', en: 'Capitals in titles and names'},
      p: {ar: 'أسماء الأيام والشهور واللغات والجنسيات والشركات بحرف كبير: Monday، March، English، Egyptian.', en: 'Days, months, languages, nationalities and companies start with a capital: Monday, March, English, Egyptian.'},
      bad: 'the release is on monday in march.',
      good: 'The release is on Monday in March.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'علامة التعجب في الشغل', en: 'Exclamation marks at work'},
      p: {ar: 'استخدمها قليلاً جداً في الإيميلات الرسمية، ومرة واحدة فقط.', en: 'Use them rarely in formal emails, and only one at a time.'},
      bad: 'The server is down!!!',
      good: 'The server is down. We are working on it.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      h: {ar: 'كتابة التاريخ والوقت', en: 'Writing dates and times'},
      p: {ar: 'الأمريكي: May 3, 2026 (شهر/يوم). البريطاني: 3 May 2026. وفي العمل الأوضح ISO: 2026-05-03. والوقت: 3:30 PM.', en: 'US: May 3, 2026. UK: 3 May 2026. At work ISO is clearest: 2026-05-03. Time: 3:30 PM.'},
      bad: 'The meeting is on 03/05 at 15.30pm.',
      good: 'The meeting is on 2026-05-03 at 3:30 PM.'
    },
    {
      c: {ar: 'علامات الترقيم', en: 'Punctuation'},
      id: 'الأرقام بالحروف ولا بالأرقام',
      h: {ar: 'الأرقام بالحروف أم بالأرقام', en: 'Numbers in words or digits'},
      p: {ar: 'في الكتابة العادية: الأرقام من 1 إلى 9 بالحروف، و10 وأكثر بالأرقام. والجملة لا تبدأ برقم.', en: 'In normal writing: write one to nine as words and 10 or more as digits. Don\'t start a sentence with a digit.'},
      bad: '3 tests failed and nine passed.',
      good: 'Three tests failed and nine passed.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      id: 'متنساش الفعل to be',
      h: {ar: 'لا تنسَ الفعل to be', en: 'Don\'t forget the verb to be'},
      p: {ar: 'في العربية نقول «السيرفر واقع» من دون فعل. في الإنجليزية يجب استخدام is/are/am.', en: 'Arabic can drop the verb ("the server down"). English needs is/are/am.'},
      bad: 'The server down and the logs empty.',
      good: 'The server is down and the logs are empty.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      h: {ar: 'the مع الأسماء العامة', en: 'No the with general nouns'},
      p: {ar: 'عندما تتكلم عن شيء بشكل عام لا تضع the: Security is important، I love coding.', en: 'When you talk about something in general, don\'t use the: Security is important.'},
      bad: 'The security is very important for the users.',
      good: 'Security is very important for users.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      id: 'متكررش الضمير',
      h: {ar: 'لا تكرر الضمير', en: 'Don\'t repeat the pronoun'},
      p: {ar: 'في العربية نقول «المدير هو قال». في الإنجليزية يُذكر الفاعل مرة واحدة فقط.', en: 'Arabic often repeats the subject ("the manager he said"). English uses the subject once.'},
      bad: 'My manager he approved the plan.',
      good: 'My manager approved the plan.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      h: {ar: 'الصفة قبل الاسم', en: 'The adjective comes before the noun'},
      p: {ar: 'في العربية «ملف كبير»، وفي الإنجليزية «big file». والصفة لا تُجمع: new files لا news files.', en: 'Arabic says "file big"; English says "big file". Adjectives are never plural: new files.'},
      bad: 'I have a server new and files bigs.',
      good: 'I have a new server and big files.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      h: {ar: 'ترتيب السؤال', en: 'Question word order'},
      p: {ar: 'في السؤال يأتي الفعل المساعد قبل الفاعل. في العربية نسأل بالنغمة فقط.', en: 'In a question the auxiliary comes before the subject. Arabic often asks with tone only.'},
      bad: 'You finished the task?',
      good: 'Have you finished the task?'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      id: 'since مش من',
      h: {ar: 'for لا from للمدة', en: 'Use "for", not "from", for a length of time'},
      p: {ar: 'في العربية «بشتغل هنا من سنتين». في الإنجليزية for two years مع present perfect، لا from.', en: 'Arabic says "I work here from two years". English: I have worked here for two years.'},
      bad: 'I work here from two years.',
      good: 'I have worked here for two years.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      id: 'even و also مكانهم',
      h: {ar: 'موضع even و also', en: 'Where also and even go'},
      p: {ar: 'also وeven قبل الفعل العادي وبعد to be، لا في أول الجملة مثل «كمان» بالعربية.', en: 'also and even go before a normal verb and after to be, not at the start like Arabic "kaman".'},
      bad: 'Also I fixed the tests.',
      good: 'I also fixed the tests.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      h: {ar: 'p و b / v و f', en: 'p and b, v and f'},
      p: {ar: 'العربية ليس فيها p وv، فننطقهما b وf. انتبه: problem لا broblem، very لا fery.', en: 'Arabic has no p or v, so they often become b and f: say problem, not "broblem"; very, not "fery".'},
      bad: '"broblem", "fery" (pronunciation)',
      good: '"problem", "very"'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      h: {ar: 'the same as و different from', en: 'Fixed phrases: the same as, different from'},
      p: {ar: 'the same as (لا the same like)، different from، similar to، compared to.', en: 'the same as (not the same like), different from, similar to, compared to.'},
      bad: 'This version is the same like the old one.',
      good: 'This version is the same as the old one.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      id: 'كلام بيتكرر من غير لزوم',
      h: {ar: 'كلام يتكرر دون حاجة', en: 'Words that repeat the meaning'},
      p: {ar: 'return back وrepeat again وfree gift وfuture plans: الكلمة الثانية زائدة.', en: 'return back, repeat again, free gift, future plans: the second word adds nothing.'},
      bad: 'Please return back the laptop and repeat the test again.',
      good: 'Please return the laptop and repeat the test.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      id: 'could have مش could of',
      h: {ar: 'could have لا could of', en: 'Could have, not could of'},
      p: {ar: 'could\'ve تُنطق مثل could of، لكنها تُكتب could have / should have / would have.', en: 'could\'ve sounds like "could of", but it is written could have / should have / would have.'},
      bad: 'We could of caught this bug earlier.',
      good: 'We could have caught this bug earlier.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      id: 'a lot مش alot',
      h: {ar: 'a lot لا alot', en: 'A lot, not alot'},
      p: {ar: 'a lot كلمتان دائماً. وallow (يسمح) كلمة أخرى تماماً.', en: 'a lot is always two words. allow (permit) is a different word.'},
      bad: 'Thanks alot for the help.',
      good: 'Thanks a lot for the help.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      h: {ar: 'fewer و less', en: 'Fewer and less'},
      p: {ar: 'fewer مع ما يُعدّ (fewer errors)، less مع ما لا يُعدّ (less memory).', en: 'fewer with countable nouns (fewer errors), less with uncountable nouns (less memory).'},
      bad: 'The new version has less bugs.',
      good: 'The new version has fewer bugs.'
    },
    {
      c: {ar: 'أخطاء شائعة عند العرب', en: 'Common mistakes by Arabic speakers'},
      h: {ar: 'who و whom', en: 'Who and whom'},
      p: {ar: 'who فاعل (who wrote this?)، whom مفعول (to whom did you send it?). في الكلام العادي who مقبولة في الحالتين.', en: 'who is the subject (who wrote this?), whom is the object (to whom did you send it?). In speech, who is fine for both.'},
      bad: 'Whom is responsible for the release?',
      good: 'Who is responsible for the release?'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      h: {ar: 'المبني للمعلوم أوضح', en: 'Active voice is clearer'},
      p: {ar: 'في الإيميلات والتقارير قل من فعل ماذا: We fixed the bug. استخدم الـ passive فقط عندما لا يكون الفاعل مهماً.', en: 'In emails and reports, say who did what: We fixed the bug. Use the passive only when the doer does not matter.'},
      bad: 'The bug was fixed by us after it was found by Sara.',
      good: 'Sara found the bug and we fixed it.'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      id: 'شيل الكلام الزيادة (fluff)',
      h: {ar: 'احذف الكلام الزائد (fluff)', en: 'Cut the fluff'},
      p: {ar: 'احذف very وreally وbasically وin order to وat this point in time.', en: 'Remove very, really, basically, in order to and at this point in time.'},
      bad: 'At this point in time we are basically really ready.',
      good: 'We are ready now.'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      h: {ar: 'فكرة واحدة في الجملة', en: 'One idea per sentence'},
      p: {ar: 'إذا كانت الجملة فيها أكثر من and مرتين، فقسّمها إلى جملتين.', en: 'If a sentence has and more than twice, split it into two.'},
      bad: 'I updated the code and ran the tests and they passed and I deployed it.',
      good: 'I updated the code and ran the tests. They passed, so I deployed it.'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      h: {ar: 'اكتب للقارئ', en: 'Write for your reader'},
      p: {ar: 'العميل لا يحتاج إلى تفاصيل الكود؛ المبرمج يحتاج إليها. حدد من سيقرأ قبل أن تكتب.', en: 'A client does not need code details; a developer does. Decide who will read it before you write.'},
      bad: 'We refactored the ORM layer to fix N+1 queries. (to a client)',
      good: 'The reports page now loads three times faster. (to a client)'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      h: {ar: 'الكليشيهات', en: 'Clichés'},
      p: {ar: 'تعبيرات مثل think outside the box وat the end of the day تُضعف الكلام في العمل. قل المعنى مباشرة.', en: 'Phrases like think outside the box and at the end of the day weaken work writing. Say the point directly.'},
      bad: 'At the end of the day, we need to think outside the box.',
      good: 'We need a different approach to the caching problem.'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      h: {ar: 'الأمريكي والبريطاني', en: 'American and British spelling'},
      p: {ar: 'اختر واحداً والتزم به: color/colour، organize/organise، center/centre. التوثيق التقني غالباً أمريكي.', en: 'Choose one and stay consistent: color/colour, organize/organise, center/centre. Tech docs are usually American.'},
      bad: 'Organise the colors in the center.',
      good: 'Organize the colors in the center.'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      h: {ar: 'further و farther', en: 'Further and farther'},
      p: {ar: 'farther للمسافة الحقيقية، further للمعنى (أكثر، زيادة): further details. (وfurther تُقال للمسافة أيضاً.)', en: 'farther for physical distance, further for degree (more): further details. (further is also used for distance.)'},
      bad: 'Contact me for farther details.',
      good: 'Contact me for further details.'
    },
    {
      c: {ar: 'كتابة واضحة', en: 'Clear writing'},
      h: {ar: 'feel good و feel well', en: 'Feel good and feel well'},
      p: {ar: 'feel good = سعيد أو مرتاح نفسياً. feel well = صحتك جيدة.', en: 'feel good = happy or satisfied. feel well = healthy.'},
      bad: 'I feel really well about the new release!',
      good: 'I feel really good about the new release!'
    }
  ];

  // ---------- grammar quiz (a = the right option, from 0) ----------
  var GRAMMAR_QUIZ = [
    {q: '"Two ___ are open."', o: ['issue', 'issues', 'issuies', 'issue\'s'], a: 1, why: {ar: 'جمع issue هو issues.', en: 'The plural of issue is issues.'}},
    {q: '"Ten ___ joined the call."', o: ['persons', 'peoples', 'people', 'person'], a: 2, why: {ar: 'person جمعها people.', en: 'The plural of person is people.'}},
    {
      q: '"___ fixed the bug."',
      o: ['Me and Ali', 'Ali and me', 'Ali and I', 'Myself and Ali'],
      a: 2,
      why: {ar: 'الفاعل يكون I، ونذكر الشخص الآخر أولاً.', en: 'The subject form is I, and the other person comes first.'}
    },
    {q: '"Send it to Sara and ___."', o: ['I', 'me', 'myself', 'mine'], a: 1, why: {ar: 'بعد حرف الجر to نستخدم me.', en: 'After the preposition to, use me.'}},
    {q: '"This laptop is ___."', o: ['my', 'mine', 'me', 'myself'], a: 1, why: {ar: 'mine وحدها من دون اسم بعدها.', en: 'mine stands alone without a noun after it.'}},
    {q: '"I\'m ___ in machine learning."', o: ['interesting', 'interested', 'interest', 'interests'], a: 1, why: {ar: 'ed لإحساسك أنت.', en: '-ed describes how you feel.'}},
    {q: '"The script runs ___."', o: ['good', 'well', 'goodly', 'best'], a: 1, why: {ar: 'well ظرف يصف الفعل runs.', en: 'well is an adverb that describes the verb runs.'}},
    {
      q: '"I ___ test my code."',
      o: ['test always', 'always test', 'am always test', 'always am testing'],
      a: 1,
      why: {ar: 'always قبل الفعل العادي.', en: 'always goes before a normal verb.'}
    },
    {q: '"We don\'t have ___ time."', o: ['many', 'much', 'a few', 'few'], a: 1, why: {ar: 'time لا تُعدّ، فنقول much.', en: 'time is uncountable, so use much.'}},
    {q: '"Are there ___ errors?"', o: ['some', 'any', 'much', 'a little'], a: 1, why: {ar: 'في السؤال نستخدم any.', en: 'Use any in questions.'}},
    {q: '"Every user ___ a role."', o: ['have', 'has', 'having', 'are having'], a: 1, why: {ar: 'every + مفرد، فالفعل has.', en: 'every takes a singular verb: has.'}},
    {q: '"One of the tests ___ failing."', o: ['are', 'is', 'were', 'be'], a: 1, why: {ar: 'الفاعل one، فالفعل مفرد.', en: 'The subject is one, so the verb is singular.'}},
    {
      q: '"This is the ___ option."',
      o: ['most fast', 'fastest', 'more fast', 'fastest most'],
      a: 1,
      why: {ar: 'الكلمة قصيرة، فنقول the fastest.', en: 'fast is short, so we say the fastest.'}
    },
    {q: '"The meeting is ___ Monday ___ 3 PM."', o: ['in / on', 'on / at', 'at / in', 'on / in'], a: 1, why: {ar: 'on للأيام، at للساعة.', en: 'on for days, at for clock times.'}},
    {q: '"The file is ___ the folder."', o: ['on', 'at', 'in', 'into'], a: 2, why: {ar: 'in = داخل.', en: 'in means inside.'}},
    {
      q: '"I ___ when the server crashed."',
      o: ['deployed', 'was deploying', 'am deploying', 'have deployed'],
      a: 1,
      why: {ar: 'شيء كان مستمراً وانقطع: past continuous.', en: 'An action in progress that was interrupted: past continuous.'}
    },
    {q: '"I have been waiting ___ 10 AM."', o: ['for', 'since', 'from', 'at'], a: 1, why: {ar: 'since + نقطة بداية.', en: 'since + a starting point.'}},
    {
      q: '"When I arrived, the meeting ___."',
      o: ['already started', 'had already started', 'has already started', 'already starts'],
      a: 1,
      why: {ar: 'شيء حدث قبل شيء آخر في الماضي: past perfect.', en: 'Something that happened before another past event: past perfect.'}
    },
    {
      q: '"I ___ it yesterday."',
      o: ['have fixed', 'fixed', 'fix', 'had fix'],
      a: 1,
      why: {ar: 'yesterday وقت انتهى، فنستخدم past simple.', en: 'yesterday is a finished time, so use the past simple.'}
    },
    {
      q: '"I ___ the problem now."',
      o: ['am understanding', 'understand', 'understanding', 'am understand'],
      a: 1,
      why: {ar: 'understand فعل حالة، لا يأتي بـ ing.', en: 'understand is a state verb, not used with -ing.'}
    },
    {
      q: '"I ___ the tests and ___ the PR."',
      o: ['writed / sended', 'wrote / sent', 'written / sent', 'wrote / sended'],
      a: 1,
      why: {ar: 'write ← wrote، وsend ← sent.', en: 'write → wrote, send → sent.'}
    },
    {
      q: '"I\'ll call you when the build ___."',
      o: ['will finish', 'finishes', 'finish', 'finished'],
      a: 1,
      why: {ar: 'بعد when نستخدم المضارع للمستقبل.', en: 'After when, use the present for the future.'}
    },
    {
      q: {ar: '"I ___ work with PHP." (في الماضي، وليس الآن)', en: '"I ___ work with PHP." (in the past, not now)'},
      o: ['use to', 'used to', 'am used to', 'was use to'],
      a: 1,
      why: {ar: 'used to للعادة التي توقفت.', en: 'used to is for a habit that stopped.'}
    },
    {q: '"Did you ___ the email?"', o: ['sent', 'send', 'sends', 'sending'], a: 1, why: {ar: 'بعد did الفعل في أصله.', en: 'After did, the verb is in its base form.'}},
    {q: '"The API doesn\'t ___ an error."', o: ['returns', 'return', 'returned', 'returning'], a: 1, why: {ar: 'بعد doesn\'t يأتي الفعل من دون s.', en: 'After doesn\'t, the verb has no -s.'}},
    {
      q: {ar: 'أيّ جملة ترتيبها صحيح؟', en: 'Which sentence has the right word order?'},
      o: ['Yesterday fixed the team the bug.', 'The team fixed the bug yesterday.', 'The team the bug fixed yesterday.', 'Fixed the team yesterday the bug.'],
      a: 1,
      why: {ar: 'فاعل ← فعل ← مفعول، والوقت في الآخر.', en: 'Subject → verb → object, time at the end.'}
    },
    {q: '"___ three bugs in this file."', o: ['It has', 'There are', 'There is', 'Have'], a: 1, why: {ar: 'في + جمع = there are.', en: '"there is/are" + plural = there are.'}},
    {q: '"The list of files ___ empty."', o: ['are', 'is', 'were', 'be'], a: 1, why: {ar: 'الفاعل الحقيقي list وهو مفرد.', en: 'The real subject, list, is singular.'}},
    {q: '"Everyone ___ access to the repo."', o: ['have', 'has', 'are having', 'having'], a: 1, why: {ar: 'everyone مفرد.', en: 'everyone is singular.'}},
    {q: '"I don\'t need ___ else."', o: ['nothing', 'anything', 'something', 'none'], a: 1, why: {ar: 'نفي واحد فقط: don\'t + anything.', en: 'Only one negative: don\'t + anything.'}},
    {q: '"Does it work?" "Yes, ___."', o: ['it works it', 'it does', 'it is', 'does it'], a: 1, why: {ar: 'الرد بالفعل المساعد نفسه does.', en: 'Answer with the same auxiliary: does.'}},
    {
      q: '"Can you tell me where ___?"',
      o: ['is the file', 'the file is', 'does the file', 'the file does'],
      a: 1,
      why: {ar: 'في السؤال غير المباشر الترتيب عادي.', en: 'Indirect questions use normal word order.'}
    },
    {q: '"If I ___ more time, I would rewrite it."', o: ['have', 'had', 'will have', 'would have'], a: 1, why: {ar: 'الشرط الثاني: If + ماضي.', en: 'Second conditional: If + past.'}},
    {
      q: '"If we had tested it, we ___ the bug."',
      o: ['would avoid', 'would have avoided', 'will avoid', 'avoided'],
      a: 1,
      why: {ar: 'الشرط الثالث: would have + V3.', en: 'Third conditional: would have + past participle.'}
    },
    {
      q: '"The fix will ___ tomorrow."',
      o: ['deploy', 'be deployed', 'deployed', 'be deploy'],
      a: 1,
      why: {ar: 'مبني للمجهول في المستقبل: will be + V3.', en: 'Future passive: will be + past participle.'}
    },
    {q: '"The tool is for testing, ___ and monitoring."', o: ['to deploy', 'deploying', 'deploy', 'deployed'], a: 1, why: {ar: 'التوازي: كلها ing.', en: 'Parallel structure: all -ing.'}},
    {
      q: {ar: 'أيّ جملة صحيحة؟', en: 'Which sentence is correct?'},
      o: ['The test failed, I fixed it.', 'The test failed, so I fixed it.', 'The test failed I fixed it.', 'The test failed, and so, I fixed, it.'],
      a: 1,
      why: {ar: 'لا تربط جملتين بفاصلة فقط.', en: 'Don\'t join two sentences with only a comma.'}
    },
    {q: '"Let me ___."', o: ['to check', 'check', 'checking', 'checked'], a: 1, why: {ar: 'let + شخص + فعل من دون to.', en: 'let + person + verb without to.'}},
    {
      q: '"You ___ come, it\'s optional."',
      o: ['mustn\'t', 'don\'t have to', 'can\'t', 'shouldn\'t to'],
      a: 1,
      why: {ar: 'don\'t have to = لا يلزم. mustn\'t = ممنوع.', en: 'don\'t have to = not necessary; mustn\'t = not allowed.'}
    },
    {q: '"I will ___ finish it tomorrow."', o: ['can', 'be able to', 'could', 'able'], a: 1, why: {ar: 'المستقبل من can = will be able to.', en: 'The future of can is will be able to.'}},
    {q: '"I look forward to ___ from you."', o: ['hear', 'hearing', 'heard', 'hears'], a: 1, why: {ar: 'to هنا حرف جر، فيأتي بعدها ing.', en: 'to is a preposition here, so -ing follows.'}},
    {
      q: '"Check the logs before ___."',
      o: ['to restart', 'restarting', 'restart', 'restarted'],
      a: 1,
      why: {ar: 'بعد حرف الجر before يأتي الفعل بـ ing.', en: 'After the preposition before, use -ing.'}
    },
    {q: '"Can you explain ___?"', o: ['me the error', 'the error to me', 'to me about the error', 'me about error'], a: 1, why: 'explain something to someone.'},
    {q: '"Let\'s ___ the design."', o: ['discuss about', 'discuss', 'discuss on', 'discussing about'], a: 1, why: {ar: 'discuss من دون about.', en: 'discuss takes no about.'}},
    {q: '"It depends ___ the API."', o: ['of', 'on', 'from', 'in'], a: 1, why: 'depend on.'},
    {q: '"The problem ___ in the config."', o: ['lays', 'lies', 'lais', 'lying'], a: 1, why: {ar: 'lie = يكون موجوداً، من دون مفعول.', en: 'lie = to be located, with no object.'}},
    {q: '"Would you mind ___ my PR?"', o: ['to review', 'reviewing', 'review', 'reviewed'], a: 1, why: 'would you mind + ing.'},
    {q: '"Turn ___ before you leave."', o: ['off it', 'it off', 'it of', 'of it'], a: 1, why: {ar: 'إذا كان المفعول ضميراً، فيكون في الوسط.', en: 'A pronoun object goes in the middle.'}},
    {
      q: {ar: 'أيّ جملة الفاصلة فيها صحيحة؟', en: 'Which sentence has the comma in the right place?'},
      o: ['However the test fails.', 'However, the test fails.', 'However the, test fails.', 'However; the test fails.'],
      a: 1,
      why: {ar: 'فاصلة بعد However في أول الجملة.', en: 'Put a comma after However at the start of a sentence.'}
    },
    {q: '"The app lost ___ connection."', o: ['it\'s', 'its', 'its\'', 'it'], a: 1, why: {ar: 'its = الخاص به، من دون apostrophe.', en: 'its = belonging to it, no apostrophe.'}},
    {
      q: {ar: '"The ___ email is wrong." (مستخدم واحد)', en: '"The ___ email is wrong." (one user)'},
      o: ['users', 'user\'s', 'users\'', 'users\'s'],
      a: 1,
      why: {ar: 'ملكية للمفرد: \'s.', en: 'Singular possession: \'s.'}
    },
    {
      q: '"We need a ___ solution."',
      o: ['long term', 'long-term', 'longterm', 'long terms'],
      a: 1,
      why: {ar: 'الصفة المركّبة قبل الاسم بـ hyphen.', en: 'A compound adjective before a noun takes a hyphen.'}
    },
    {q: '"The release is on ___."', o: ['monday', 'Monday', 'MONDAY', 'monDay'], a: 1, why: {ar: 'أيام الأسبوع بحرف كبير.', en: 'Days of the week start with a capital letter.'}},
    {
      q: {ar: 'أيّ جملة صحيحة؟', en: 'Which sentence is correct?'},
      o: ['The server down.', 'The server is down.', 'The server be down.', 'Server down is.'],
      a: 1,
      why: {ar: 'يجب وجود فعل to be.', en: 'The verb to be is needed.'}
    },
    {
      q: {ar: 'أيّ جملة صحيحة؟', en: 'Which sentence is correct?'},
      o: ['The security is important.', 'Security is important.', 'A security is important.', 'Securities is important.'],
      a: 1,
      why: {ar: 'من دون the للكلام العام.', en: 'No the for general statements.'}
    },
    {
      q: {ar: 'أيّ جملة صحيحة؟', en: 'Which sentence is correct?'},
      o: ['My manager he approved it.', 'My manager approved it.', 'My manager, he, approved it.', 'He my manager approved it.'],
      a: 1,
      why: {ar: 'الفاعل مرة واحدة فقط.', en: 'Use the subject only once.'}
    },
    {q: '"I have worked here ___ two years."', o: ['from', 'since', 'for', 'during'], a: 2, why: {ar: 'for + مدة.', en: 'for + a length of time.'}},
    {
      q: '"I ___ fixed the tests."',
      o: ['also', 'also have', 'have also', 'have also have'],
      a: 2,
      why: {ar: 'also بعد الفعل المساعد وقبل الفعل الأساسي.', en: 'also goes after the auxiliary and before the main verb.'}
    },
    {q: '"This version is the same ___ the old one."', o: ['like', 'as', 'with', 'than'], a: 1, why: 'the same as.'},
    {q: '"We could ___ caught it earlier."', o: ['of', 'have', 'had', 'has'], a: 1, why: {ar: 'could have لا could of.', en: 'could have, not could of.'}},
    {q: '"The new version has ___ bugs."', o: ['less', 'fewer', 'little', 'much'], a: 1, why: {ar: 'bugs تُعدّ، فنقول fewer.', en: 'bugs are countable, so use fewer.'}},
    {
      q: {ar: 'أيّ جملة أوضح في إيميل لعميل؟', en: 'Which sentence is clearer in an email to a client?'},
      o: ['The bug was fixed by us after it was found.', 'We found the bug and fixed it.', 'The bug, which was found, was fixed.', 'Fixing of the bug was done.'],
      a: 1,
      why: {ar: 'المبني للمعلوم أوضح.', en: 'The active voice is clearer.'}
    },
    {q: '"Contact me for ___ details."', o: ['farther', 'further', 'furthest', 'far'], a: 1, why: {ar: 'further للمعنى (زيادة).', en: 'further for degree (more).'}},
    {q: '"I don\'t feel ___, I have a fever."', o: ['nicely', 'well', 'nice', 'fine good'], a: 1, why: {ar: 'feel well = صحتك جيدة.', en: 'feel well = healthy.'}}
  ];

  // ---------- review quiz ----------
  var EXTRA_QUIZ = [
    {
      q: {ar: 'ما معنى "LGTM" في تعليق على PR؟', en: 'What does "LGTM" mean in a PR comment?'},
      o: [
        {ar: 'هناك مشكلة كبيرة', en: 'there\'s a big problem'},
        {ar: 'يبدو جيداً وأوافق', en: 'looks good, approved'},
        {ar: 'ما زلت أعمل عليه', en: 'still working on it'},
        {ar: 'أرسله مرة أخرى', en: 'send it again'}
      ],
      a: 1,
      why: 'LGTM = Looks good to me.'
    },
    {
      q: {ar: 'ما معنى "WIP" في عنوان PR؟', en: 'What does "WIP" in a PR title mean?'},
      o: [
        {ar: 'جاهز للدمج', en: 'ready to merge'},
        {ar: 'ما زلت أعمل عليه، لا تدمجوه', en: 'still working on it, don\'t merge'},
        {ar: 'فيه ثغرة', en: 'it has a vulnerability'},
        {ar: 'أُغلق', en: 'it was closed'}
      ],
      a: 1,
      why: 'WIP = work in progress.'
    },
    {
      q: {ar: 'السيرفر يعرف من أنت لكن ليست لديك صلاحية. أيّ كود؟', en: 'The server knows who you are but you don\'t have permission. Which code?'},
      o: ['401 Unauthorized', '403 Forbidden', '404 Not Found', '500 Internal Server Error'],
      a: 1,
      why: {ar: '401 = لا يعرف من أنت. 403 = يعرفك لكنك ممنوع.', en: '401 = I don\'t know who you are. 403 = I know you, but it\'s forbidden.'}
    },
    {
      q: {ar: 'وصلك 429 Too Many Requests. ماذا تفعل؟', en: 'You got 429 Too Many Requests. What do you do?'},
      o: [
        {ar: 'ترسل الطلب 100 مرة بسرعة', en: 'send the request 100 times quickly'},
        {ar: 'تنتظر المدة التي في Retry-After وتقلل الطلبات', en: 'wait for the time in Retry-After and send fewer requests'},
        {ar: 'تغيّر كلمة السر', en: 'change the password'},
        {ar: 'تمسح الكاش', en: 'clear the cache'}
      ],
      a: 1,
      why: {ar: '429 = تجاوزت الـ rate limit.', en: '429 = you went over the rate limit.'}
    },
    {q: '"I suggest ___ a cache."', o: ['to use', 'using', 'use', 'used'], a: 1, why: {ar: 'suggest يأتي بعدها ing.', en: 'suggest is followed by -ing.'}},
    {q: '"I have worked here ___ 2023."', o: ['for', 'since', 'from', 'at'], a: 1, why: {ar: 'since + نقطة بداية.', en: 'since + a starting point.'}},
    {q: '"Can you ___ a look at my PR?"', o: ['make', 'take', 'do', 'give to'], a: 1, why: 'take a look.'},
    {q: '"We have three ___."', o: ['API\'s', 'APIs', 'APIes', 'API'], a: 1, why: {ar: 'الجمع من دون apostrophe.', en: 'Plural without an apostrophe.'}},
    {
      q: {ar: 'ما معنى "Please back up the database"؟', en: 'What does "Please back up the database" mean?'},
      o: [
        {ar: 'ارجع إلى قاعدة البيانات', en: 'go back to the database'},
        {ar: 'خذ نسخة احتياطية من قاعدة البيانات', en: 'make a backup copy of the database'},
        {ar: 'احذف قاعدة البيانات', en: 'delete the database'},
        {ar: 'أغلق قاعدة البيانات', en: 'close the database'}
      ],
      a: 1,
      why: {ar: 'back up = يأخذ نسخة احتياطية.', en: 'back up = to make a backup copy.'}
    },
    {
      q: {ar: 'ما معنى "Let\'s wrap up" في اجتماع؟', en: 'What does "Let\'s wrap up" mean in a meeting?'},
      o: [{ar: 'هيا نبدأ', en: 'let\'s get started'}, {ar: 'هيا نختم', en: 'let\'s wrap up'}, {ar: 'هيا نؤجّل', en: 'let\'s postpone'}, {ar: 'هيا نصوّت', en: 'let\'s vote'}],
      a: 1,
      why: {ar: 'wrap up = يختتم.', en: 'wrap up = to finish.'}
    },
    {
      q: {ar: '"Your branch is behind \'origin/main\' by 2 commits". ماذا تفعل؟', en: '"Your branch is behind \'origin/main\' by 2 commits". What do you do?'},
      o: ['git push --force', 'git pull', {ar: 'تحذف المجلد', en: 'delete the folder'}, 'git init'],
      a: 1,
      why: {ar: 'behind = متأخر، فتسحب التعديلات الجديدة.', en: 'behind = out of date, so pull the new changes.'}
    },
    {
      q: {ar: 'أين تظهر غالباً رسالة "blocked by CORS policy"؟', en: 'Where does the "blocked by CORS policy" message usually appear?'},
      o: [
        {ar: 'في المتصفح عندما تطلب صفحتك من دومين آخر', en: 'in the browser, when your page requests another domain'},
        {ar: 'في Excel', en: 'in Excel'},
        {ar: 'في Python عندما تقسم على صفر', en: 'in Python when you divide by zero'},
        {ar: 'في Git', en: 'in Git'}
      ],
      a: 0,
      why: {ar: 'CORS قاعدة أمان في المتصفح.', en: 'CORS is a browser security rule.'}
    },
    {
      q: {ar: 'ما معنى "hallucination" في الذكاء الاصطناعي؟', en: 'What is "hallucination" in AI?'},
      o: [
        {ar: 'أن يؤلّف النموذج معلومة خاطئة بثقة', en: 'when the model confidently makes up wrong information'},
        {ar: 'أن يتوقف النموذج', en: 'the model shuts down'},
        {ar: 'أن يصبح النموذج أسرع', en: 'the model gets faster'},
        {ar: 'أن يكون الـ prompt طويلاً', en: 'the prompt is long'}
      ],
      a: 0,
      why: {ar: 'لهذا يجب أن تراجع المعلومات.', en: 'That\'s why you must check the information.'}
    },
    {
      q: {ar: 'ما معنى "scope creep"؟', en: 'What does "scope creep" mean?'},
      o: [
        {ar: 'تقليل المطلوب', en: 'reducing the requirements'},
        {ar: 'زيادة المطلوب تدريجياً بعد الاتفاق', en: 'the requested work slowly growing after agreement'},
        {ar: 'خطأ في الكود', en: 'a bug in the code'},
        {ar: 'نسخة جديدة', en: 'a new version'}
      ],
      a: 1,
      why: {ar: 'لا تقم بعمل إضافي من دون اتفاق جديد.', en: 'Don\'t do extra work without a new agreement.'}
    },
    {
      q: {ar: 'أيّ جملة صحيحة؟', en: 'Which sentence is correct?'},
      o: ['The client said me he want a report.', 'The client told me that he wants a report.', 'The client told that he want a report.', 'The client said to me he want report.'],
      a: 1,
      why: {ar: 'told + شخص، وhe wants بإضافة s.', en: 'told + person, and "he wants" with -s.'}
    },
    {
      q: {ar: 'ما معنى "I\'m running behind"؟', en: 'What does "I\'m running behind" mean?'},
      o: [
        {ar: 'أنا أجري', en: 'I\'m running'},
        {ar: 'أنا متأخر عن الجدول', en: 'I\'m behind schedule'},
        {ar: 'أنا أسبق الجدول', en: 'I\'m ahead of schedule'},
        {ar: 'أنا أنهيت', en: 'I\'m done'}
      ],
      a: 1,
      why: {ar: 'running behind = متأخر.', en: 'running behind = late.'}
    },
    {
      q: {ar: 'ما معنى "The database is the bottleneck"؟', en: 'What does "The database is the bottleneck" mean?'},
      o: [
        {ar: 'قاعدة البيانات هي التي تبطّئ النظام', en: 'the database is what slows the system down'},
        {ar: 'قاعدة البيانات حُذفت', en: 'the database was deleted'},
        {ar: 'قاعدة البيانات جديدة', en: 'the database is new'},
        {ar: 'قاعدة البيانات آمنة', en: 'the database is secure'}
      ],
      a: 0,
      why: {ar: 'bottleneck = عنق الزجاجة.', en: 'bottleneck = the narrow point that slows everything.'}
    },
    {
      q: {ar: 'ما أفضل أول سطر في وصف PR؟', en: 'The best first line in a PR description?'},
      o: ['i did some changes', 'This PR adds CSV export to the reports page.', 'PR!!!', 'Changes'],
      a: 1,
      why: {ar: 'محدد ويذكر ما يفعله الـ PR.', en: 'Specific, and it says what the PR does.'}
    },
    {
      q: {ar: '"TypeError: x is not a function". ما أول شيء تفعله؟', en: '"TypeError: x is not a function". What\'s the first thing to do?'},
      o: [
        {ar: 'تعيد تشغيل الجهاز', en: 'restart the computer'},
        {ar: 'تطبع typeof x وترى نوعه', en: 'print typeof x and check its type'},
        {ar: 'تمسح الملف', en: 'delete the file'},
        {ar: 'تغيّر المتصفح', en: 'change the browser'}
      ],
      a: 1,
      why: {ar: 'اعرف نوع القيمة أولاً.', en: 'Find out what type the value is first.'}
    },
    {
      q: {ar: 'ماذا يعني "blameless post-mortem"؟', en: 'What does "blameless post-mortem" mean?'},
      o: [
        {ar: 'تقرير يبحث عمّن أخطأ', en: 'a report that looks for who is at fault'},
        {ar: 'تقرير يركّز على تحسين النظام من دون لوم الأشخاص', en: 'a report that focuses on improving the system without blaming people'},
        {ar: 'تقرير سري', en: 'a secret report'},
        {ar: 'تقرير للعميل فقط', en: 'a report for the client only'}
      ],
      a: 1,
      why: {ar: 'الهدف منع تكرار المشكلة.', en: 'The goal is to stop the problem from happening again.'}
    },
    {
      q: {ar: 'ما معنى "Nit:" في أول تعليق مراجعة؟', en: 'What does "Nit:" at the start of a review comment mean?'},
      o: [
        {ar: 'مشكلة يجب إصلاحها فوراً', en: 'a problem that must be fixed right away'},
        {ar: 'ملاحظة صغيرة لن توقف الموافقة', en: 'a small note that won\'t block approval'},
        {ar: 'رفض للـ PR', en: 'rejecting a PR'},
        {ar: 'سؤال عن الراتب', en: 'a question about salary'}
      ],
      a: 1,
      why: {ar: 'nit = nitpick، ملاحظة صغيرة.', en: 'nit = nitpick, a small note.'}
    },
    {
      q: {ar: '"The file is ___ to upload." (أكبر من المسموح)', en: '"The file is ___ to upload." (bigger than allowed)'},
      o: ['enough big', 'too big', 'big too', 'very enough'],
      a: 1,
      why: {ar: 'too + صفة = زيادة عن اللزوم.', en: 'too + adjective = more than needed.'}
    }
  ];

  // ---------- references: [group, [[name, publisher, url, use]]] ----------
  var REFS = [
    [
      {ar: 'المستويات والمفردات والقواعد', en: 'Levels, vocabulary and grammar'},
      [
        [
          'Common European Framework of Reference for Languages (CEFR)',
          'Council of Europe',
          'https://www.coe.int/en/web/common-european-framework-reference-languages',
          {ar: 'وصف مستويات اللغة من A1 إلى C2.', en: 'Describes language levels from A1 to C2.'}
        ],
        [
          'Oxford 3000 and 5000 word lists',
          'Oxford University Press',
          'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000',
          {ar: 'اختيار الكلمات العامة حسب المستوى.', en: 'Choosing general words by level.'}
        ],
        [
          'English Vocabulary Profile',
          'Cambridge University Press & Assessment',
          'https://www.englishprofile.org/',
          {ar: 'مستوى كل كلمة وكل معنى في CEFR.', en: 'The CEFR level of every word and meaning.'}
        ],
        [
          'English Grammar Today',
          'Cambridge University Press',
          'https://dictionary.cambridge.org/grammar/british-grammar/',
          {ar: 'مرجع قواعد gerund وinfinitive وsince وfor وsaid وtold.', en: 'Reference for gerund vs infinitive, since and for, said and told.'}
        ],
        [
          'LearnEnglish — Grammar',
          'British Council',
          'https://learnenglish.britishcouncil.org/grammar',
          {ar: 'شرح الأزمنة والمقارنة وtoo وenough.', en: 'Explains tenses, comparisons, too and enough.'}
        ]
      ]
    ],
    [
      {ar: 'اللغة والكتابة التقنية', en: 'Language and technical writing'},
      [
        [
          'Google Technical Writing Courses',
          'Google',
          'https://developers.google.com/tech-writing',
          {ar: 'أساس دروس الكتابة الواضحة واليوم الرابع من الأسبوع المكثّف.', en: 'The basis of the clear-writing lessons and day 4 of the intensive week.'}
        ],
        [
          'Google Developer Documentation Style Guide',
          'Google',
          'https://developers.google.com/style',
          {ar: 'أسلوب التوثيق والأزمنة المستخدمة فيه.', en: 'Documentation style and the tenses it uses.'}
        ],
        [
          'Microsoft Writing Style Guide',
          'Microsoft',
          'https://learn.microsoft.com/en-us/style-guide/welcome/',
          {ar: 'نصائح الكتابة المختصرة الودودة.', en: 'Tips for short, friendly writing.'}
        ],
        [
          'Conventional Commits 1.0.0',
          'conventionalcommits.org',
          'https://www.conventionalcommits.org/',
          {ar: 'صيغة feat وfix وdocs في رسائل الـ commits.', en: 'The feat, fix and docs format in commit messages.'}
        ],
        [
          'How to Write a Git Commit Message',
          'Chris Beams',
          'https://cbea.ms/git-commit/',
          {ar: 'قواعد سطر الـ commit بصيغة الأمر.', en: 'Rules for the commit subject line in the imperative.'}
        ],
        [
          'How do I ask a good question?',
          'Stack Overflow',
          'https://stackoverflow.com/help/how-to-ask',
          {ar: 'هيكل السؤال التقني في اليوم الخامس.', en: 'The structure of a technical question on day 5.'}
        ],
        ['Make a README', 'makeareadme.com', 'https://www.makeareadme.com/', {ar: 'أقسام قالب الـ README.', en: 'The sections of the README template.'}],
        [
          'Cambridge Dictionary',
          'Cambridge University Press',
          'https://dictionary.cambridge.org/',
          {ar: 'النطق والمعاني في بنك المفردات.', en: 'Pronunciation and meanings in the vocabulary bank.'}
        ]
      ]
    ],
    [
      {ar: 'البرمجة ورسائل الأخطاء', en: 'Programming and error messages'},
      [
        [
          'Built-in Exceptions',
          'Python Software Foundation',
          'https://docs.python.org/3/library/exceptions.html',
          {ar: 'أسماء ومعاني رسائل أخطاء Python.', en: 'Names and meanings of Python error messages.'}
        ],
        ['The Python Tutorial', 'Python Software Foundation', 'https://docs.python.org/3/tutorial/', {ar: 'أمثلة الكود والمصطلحات الأساسية.', en: 'Code examples and basic terms.'}],
        [
          'PEP 8 — Style Guide for Python Code',
          'Python Software Foundation',
          'https://peps.python.org/pep-0008/',
          {ar: 'قواعد التسمية snake_case وUPPER_CASE.', en: 'Naming rules: snake_case and UPPER_CASE.'}
        ],
        ['PEP 257 — Docstring Conventions', 'Python Software Foundation', 'https://peps.python.org/pep-0257/', {ar: 'صيغة الـ docstrings.', en: 'The docstring format.'}],
        [
          'Automate the Boring Stuff with Python',
          'Al Sweigart',
          'https://automatetheboringstuff.com/',
          {ar: 'مصدر تصنيف «من كتابك مباشرة» في المفردات.', en: 'The source of the "from your book" vocabulary category.'}
        ],
        [
          'An overview of HTTP',
          'MDN Web Docs',
          'https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview',
          {ar: 'كلمات الويب: request وresponse وstatus code.', en: 'Web words: request, response and status code.'}
        ],
        ['Pro Git', 'Scott Chacon & Ben Straub', 'https://git-scm.com/book/en/v2', {ar: 'مصطلحات Git.', en: 'Git terms.'}],
        [
          'JavaScript error reference',
          'MDN Web Docs',
          'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors',
          {ar: 'رسائل أخطاء JavaScript ومعانيها.', en: 'JavaScript error messages and their meanings.'}
        ],
        [
          'HTTP response status codes',
          'MDN Web Docs',
          'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
          {ar: 'معاني أكواد HTTP في قسم الأخطاء.', en: 'The meaning of HTTP codes in the errors section.'}
        ],
        [
          'RFC 9110: HTTP Semantics',
          'IETF',
          'https://www.rfc-editor.org/rfc/rfc9110',
          {ar: 'التعريف الرسمي لأكواد الحالة وأسمائها.', en: 'The official definitions and names of status codes.'}
        ],
        ['Git Reference', 'git-scm.com', 'https://git-scm.com/docs', {ar: 'أوامر Git ورسائلها.', en: 'Git commands and their messages.'}],
        ['n8n Docs', 'n8n', 'https://docs.n8n.io/', {ar: 'مصطلحات workflow وnode وtrigger وexecution وcredential.', en: 'The terms workflow, node, trigger, execution and credential.'}]
      ]
    ],
    [
      {ar: 'العمل والتعاون والأمان والذكاء الاصطناعي', en: 'Work, collaboration, security and AI'},
      [
        [
          'Google Engineering Practices: Code Review',
          'Google',
          'https://google.github.io/eng-practices/review/',
          {ar: 'أسلوب تعليقات الـ code review.', en: 'The style of code review comments.'}
        ],
        [
          'About pull requests',
          'GitHub Docs',
          'https://docs.github.com/en/pull-requests',
          {ar: 'أقسام وصف الـ PR وكلمة Closes.', en: 'The sections of a PR description and the word Closes.'}
        ],
        [
          'Semantic Versioning 2.0.0',
          'Tom Preston-Werner',
          'https://semver.org/',
          {ar: 'معنى أرقام الإصدارات والـ breaking changes.', en: 'The meaning of version numbers and breaking changes.'}
        ],
        [
          'Keep a Changelog',
          'Olivier Lacan',
          'https://keepachangelog.com/',
          {ar: 'أقسام Added وFixed وDeprecated في الـ release notes.', en: 'The Added, Fixed and Deprecated sections in release notes.'}
        ],
        ['The Scrum Guide', 'Ken Schwaber & Jeff Sutherland', 'https://scrumguides.org/', {ar: 'مصطلحات sprint وbacklog وretrospective.', en: 'The terms sprint, backlog and retrospective.'}],
        [
          'Incident postmortems',
          'Atlassian',
          'https://www.atlassian.com/incident-management/postmortem',
          {ar: 'هيكل تقرير الـ post-mortem وفكرة blameless.', en: 'The structure of a post-mortem report and the idea of blameless writing.'}
        ],
        ['OWASP Top 10', 'OWASP Foundation', 'https://owasp.org/www-project-top-ten/', {ar: 'مصطلحات الأمان.', en: 'Security terms.'}],
        ['Machine Learning Glossary', 'Google for Developers', 'https://developers.google.com/machine-learning/glossary', {ar: 'مصطلحات الذكاء الاصطناعي.', en: 'AI terms.'}]
      ]
    ]
  ];

  // ---------- library (more entries: content/library/english.js) ----------
  var LIBRARY = [
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Cambridge Dictionary',
      url: 'https://dictionary.cambridge.org/',
      type: {ar: 'قاموس مجاني', en: 'Free dictionary'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [6],
      why: {ar: 'معنى بإنجليزية بسيطة، ونطق أمريكي وبريطاني بالصوت، وأمثلة كثيرة.', en: 'Meanings in simple English, American and British audio pronunciation, and lots of examples.'},
      read: {ar: 'ابحث عن كل كلمة جديدة واضغط على صوت US واستمع إليها 3 مرات.', en: 'Look up every new word, press the US audio, and listen 3 times.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Oxford Learner\'s Dictionaries',
      url: 'https://www.oxfordlearnersdictionaries.com/',
      type: {ar: 'قاموس مجاني', en: 'Free dictionary'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [6],
      why: {ar: 'قاموس مصمم للمتعلمين، وفيه النطق وCollocations (الكلمات التي تأتي معاً).', en: 'A dictionary made for learners, with pronunciation and collocations (words that go together).'},
      read: {ar: 'عندما تكتب: انظر مع أيّ الأفعال تأتي الكلمة.', en: 'When you write: check which verbs a word goes with.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'YouGlish',
      url: 'https://youglish.com/',
      type: {ar: 'أداة نطق', en: 'Pronunciation tool'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [6],
      why: {ar: 'تكتب أي كلمة فيعرض لك فيديوهات يوتيوب حقيقية تُقال فيها هذه الكلمة. ممتاز للمصطلحات التقنية.', en: 'Type any word and it shows real YouTube videos where that word is said. Excellent for technical terms.'},
      read: {ar: 'جرّب: cache وqueue وwidth وsuite وJSON.', en: 'Try: cache, queue, width, suite and JSON.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Reverso Context',
      url: 'https://context.reverso.net/',
      type: {ar: 'ترجمة بالسياق', en: 'Translation in context'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [2, 5],
      why: {ar: 'يعرض لك الكلمة في جمل حقيقية مترجمة، لا ترجمة حرفية فقط.', en: 'Shows the word in real translated sentences, not just a literal translation.'},
      read: {ar: 'استخدمه عندما لا تعرف كيف تضع الكلمة في جملة.', en: 'Use it when you don\'t know how to put a word in a sentence.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Linguee',
      url: 'https://www.linguee.com/',
      type: {ar: 'ترجمة بالسياق', en: 'Translation in context'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'مثل Reverso، ومفيد للمصطلحات التقنية والرسمية.', en: 'Like Reverso, and useful for technical and formal terms.'},
      read: {ar: 'بديل إذا لم يجد Reverso الكلمة.', en: 'An alternative when Reverso can\'t find the word.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Longman Dictionary (LDOCE)',
      url: 'https://www.ldoceonline.com/',
      type: {ar: 'قاموس مجاني', en: 'Free dictionary'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'تعريفات بـ 2000 كلمة بسيطة فقط، أي ستفهم المعنى من دون أن تبحث عن كلمات أخرى.', en: 'Definitions written with only 2,000 simple words, so you understand the meaning without looking up more words.'},
      read: {ar: 'استخدمه عندما يكون تعريف Cambridge صعباً.', en: 'Use it when the Cambridge definition is hard.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Merriam-Webster',
      url: 'https://www.merriam-webster.com/',
      type: {ar: 'قاموس مجاني', en: 'Free dictionary'},
      lvl: {ar: 'متوسط → متقدم', en: 'Intermediate → advanced'},
      days: [],
      why: {ar: 'القاموس الأمريكي الأشهر، وفيه كلمات تقنية حديثة ونطق بالصوت.', en: 'The best-known American dictionary, with modern tech words and audio pronunciation.'},
      read: {ar: 'للكلمات التي لا تجدها في قواميس المتعلمين.', en: 'For words you can\'t find in learner\'s dictionaries.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Forvo',
      url: 'https://forvo.com/',
      type: {ar: 'أداة نطق', en: 'Pronunciation tool'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [6],
      why: {ar: 'نطق الكلمات بأصوات أشخاص حقيقيين، وفيه أسماء أدوات وشركات تقنية.', en: 'Words pronounced by real people, including names of tech tools and companies.'},
      read: {ar: 'ابحث عن nginx وKubernetes وLinux واستمع إلى نطقها.', en: 'Look up nginx, Kubernetes and Linux and hear how they\'re pronounced.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Tatoeba',
      url: 'https://tatoeba.org/',
      type: {ar: 'جمل مترجمة', en: 'Translated sentences'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'ملايين الجمل البسيطة مترجمة إلى العربية والإنجليزية، وكثير منها بالصوت.', en: 'Millions of simple sentences translated between Arabic and English, many with audio.'},
      read: {ar: 'ابحث عن كلمة وخذ 3 جمل لها في Anki.', en: 'Look up a word and add 3 of its sentences to Anki.'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Google Technical Writing Courses',
      url: 'https://developers.google.com/tech-writing',
      type: {ar: 'كورس مجاني', en: 'Free course'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4],
      why: {ar: 'كورس Google الرسمي للكتابة التقنية: جمل قصيرة، وقوائم، وفقرات واضحة. أفضل مصدر مجاني في الموضوع.', en: 'Google\'s official technical writing course: short sentences, lists and clear paragraphs. The best free resource on the topic.'},
      read: {ar: 'Technical Writing One: الوحدات Words وActive voice وShort sentences وLists.', en: 'Technical Writing One: the Words, Active voice, Short sentences and Lists units.'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Google Developer Documentation Style Guide',
      url: 'https://developers.google.com/style',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [2, 4],
      why: {ar: 'كيف تكتب Google التوثيق: الأزمنة، والصيغة، والكلمات المفضّلة.', en: 'How Google writes its docs: tenses, tone and preferred words.'},
      read: {ar: 'Highlights (صفحة واحدة) + Word list كمرجع.', en: 'Highlights (one page) + the Word list as a reference.'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Microsoft Writing Style Guide',
      url: 'https://learn.microsoft.com/en-us/style-guide/welcome/',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'دليل Microsoft لكتابة واضحة وودودة، وفيه أمثلة قبل وبعد.', en: 'Microsoft\'s guide to clear, friendly writing, with before-and-after examples.'},
      read: 'Top 10 tips for Microsoft style and voice.'
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Conventional Commits',
      url: 'https://www.conventionalcommits.org/',
      type: {ar: 'مواصفة', en: 'Specification'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [4],
      why: {ar: 'القواعد الرسمية لكتابة commit messages مثل feat: وfix:.', en: 'The official rules for writing commit messages like feat: and fix:.'},
      read: {ar: 'Summary وExamples (10 دقائق).', en: 'Summary and Examples (10 minutes).'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Make a README',
      url: 'https://www.makeareadme.com/',
      type: {ar: 'دليل', en: 'Guide'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [4],
      why: {ar: 'كيف تكتب README جيداً، مع قالب جاهز.', en: 'How to write a good README, with a ready-made template.'},
      read: 'Suggestions for a good README.'
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Write the Docs Guide',
      url: 'https://www.writethedocs.org/guide/',
      type: {ar: 'دليل مجاني', en: 'Free guide'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'مجتمع كتّاب التوثيق: كيف تكتب توثيقاً يفهمه الناس.', en: 'The documentation writers\' community: how to write docs people understand.'},
      read: 'Writing documentation (Beginner’s guide).'
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Stack Overflow: How to ask a good question',
      url: 'https://stackoverflow.com/help/how-to-ask',
      type: {ar: 'دليل', en: 'Guide'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [5],
      why: {ar: 'كيف تكتب سؤالاً تقنياً يحصل على رد.', en: 'How to write a technical question that gets an answer.'},
      read: {ar: 'الصفحة كلها (5 دقائق)، ثم How to create a Minimal Reproducible Example.', en: 'The whole page (5 minutes), then How to create a Minimal Reproducible Example.'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'How to Write a Git Commit Message',
      url: 'https://cbea.ms/git-commit/',
      type: {ar: 'مقال', en: 'Article'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [4],
      why: {ar: 'أشهر مقال عن الـ commit messages: القواعد السبعة بأمثلة.', en: 'The best-known article on commit messages: the seven rules, with examples.'},
      read: {ar: 'The seven rules (10 دقايق).', en: 'The seven rules (10 minutes).'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'MDN Writing guidelines',
      url: 'https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'كيف يكتب فريق MDN توثيقاً واضحاً: الأسلوب والأمثلة والصيغة.', en: 'How the MDN team writes clear docs: style, examples and formatting.'},
      read: 'Writing style guide.'
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'GitLab Documentation Style Guide',
      url: 'https://docs.gitlab.com/development/documentation/styleguide/',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'دليل GitLab للكتابة: الأزمنة والعناوين والقوائم والكلمات الممنوعة.', en: 'GitLab\'s writing guide: tenses, headings, lists and words to avoid.'},
      read: {ar: 'Language و Headings و Lists.', en: 'Language, Headings and Lists.'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Keep a Changelog',
      url: 'https://keepachangelog.com/',
      type: {ar: 'مواصفة', en: 'Specification'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [4],
      why: {ar: 'كيف تكتب سجل التغييرات: Added وChanged وFixed وRemoved.', en: 'How to write a changelog: Added, Changed, Fixed and Removed.'},
      read: {ar: 'الصفحة كلها (10 دقائق).', en: 'The whole page (10 minutes).'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Semantic Versioning',
      url: 'https://semver.org/',
      type: {ar: 'مواصفة', en: 'Specification'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'معنى أرقام الإصدارات مثل 1.4.2، والكلمات major وminor وpatch.', en: 'What version numbers like 1.4.2 mean, and the words major, minor and patch.'},
      read: {ar: 'Summary (دقيقتان).', en: 'Summary (2 minutes).'}
    },
    {
      c: {ar: 'تصحيح الكتابة', en: 'Proofreading'},
      t: 'LanguageTool',
      url: 'https://languagetool.org/',
      type: {ar: 'أداة تصحيح', en: 'Proofreading tool'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [4, 5],
      why: {ar: 'يصحح القواعد والإملاء، وفيه نسخة مجانية وإضافة للمتصفح.', en: 'Corrects grammar and spelling, with a free version and a browser extension.'},
      read: {ar: 'ضع فيه كل README وإيميل قبل أن ترسله.', en: 'Run every README and email through it before sending.'}
    },
    {
      c: {ar: 'تصحيح الكتابة', en: 'Proofreading'},
      t: 'Hemingway Editor',
      url: 'https://hemingwayapp.com/',
      type: {ar: 'أداة تبسيط', en: 'Simplifying tool'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4],
      why: {ar: 'يضع علامة على الجمل الطويلة والمعقدة والـ Passive الزائد لتبسّطها.', en: 'Highlights long, complex sentences and extra passive voice so you can simplify them.'},
      read: {ar: 'ضع فيه README الخاص بك وقصّر الجمل الحمراء.', en: 'Paste your README and shorten the red sentences.'}
    },
    {
      c: {ar: 'تصحيح الكتابة', en: 'Proofreading'},
      t: 'DeepL Translator',
      url: 'https://www.deepl.com/translator',
      type: {ar: 'مترجم', en: 'Translator'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'ترجمة أدق من أغلب المترجمين. استخدمه بعد أن تكتب أنت، لتقارن وتتعلم.', en: 'More accurate than most translators. Use it after you\'ve written something yourself, to compare and learn.'},
      read: {ar: 'اكتب جملتك أولاً، ثم قارنها بترجمته.', en: 'Write your sentence first, then compare it with its translation.'}
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'BBC Learning English',
      url: 'https://www.bbc.co.uk/learningenglish',
      type: {ar: 'دروس مجانية', en: 'Free lessons'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'دروس قواعد ونطق قصيرة ومجانية.', en: 'Short, free grammar and pronunciation lessons.'},
      read: {ar: 'Grammar → Present simple وPresent perfect وPassive.', en: 'Grammar → Present simple, Present perfect and Passive.'}
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'British Council LearnEnglish',
      url: 'https://learnenglish.britishcouncil.org/',
      type: {ar: 'دروس وتمارين', en: 'Lessons & exercises'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'تمارين قواعد ومفردات منظمة حسب المستوى.', en: 'Grammar and vocabulary exercises organized by level.'},
      read: {ar: 'Grammar → حسب مستواك (A2/B1).', en: 'Grammar → at your level (A2/B1).'}
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'Perfect English Grammar',
      url: 'https://www.perfect-english-grammar.com/',
      type: {ar: 'شرح + تمارين', en: 'Explanations + exercises'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'شرح بسيط لكل قاعدة وتمارين تُصحَّح آلياً.', en: 'A simple explanation of each rule, with self-correcting exercises.'},
      read: {ar: 'Present Perfect وPassive وConditionals.', en: 'Present Perfect, Passive and Conditionals.'}
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'EnglishPage',
      url: 'https://www.englishpage.com/',
      type: {ar: 'شرح + تمارين', en: 'Explanations + exercises'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'شرح تفصيلي للأزمنة وحروف الجر.', en: 'Detailed explanations of tenses and prepositions.'},
      read: 'Verb Tense Tutorial.'
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'Cambridge English Grammar Today',
      url: 'https://dictionary.cambridge.org/grammar/british-grammar/',
      type: {ar: 'مرجع قواعد', en: 'Grammar reference'},
      lvl: {ar: 'مبتدئ → متقدم', en: 'Beginner → Advanced'},
      days: [],
      why: {ar: 'مرجع قواعد كامل بأمثلة من الكلام الحقيقي.', en: 'A complete grammar reference with examples from real speech.'},
      read: {ar: 'ابحث فيه عن أي قاعدة لست متأكداً منها.', en: 'Look up any rule you\'re not sure about.'}
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'Purdue OWL',
      url: 'https://owl.purdue.edu/',
      type: {ar: 'مرجع كتابة', en: 'Writing reference'},
      lvl: {ar: 'متوسط → متقدم', en: 'Intermediate → advanced'},
      days: [4],
      why: {ar: 'مرجع جامعة Purdue للكتابة: الـ Punctuation والإيميلات الرسمية والتقارير.', en: 'Purdue University\'s writing reference: punctuation, formal emails and reports.'},
      read: {ar: 'General Writing ← Punctuation و Professional Writing ← Email.', en: 'General Writing → Punctuation, and Professional Writing → Email.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: '6 Minute English (BBC)',
      url: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [6],
      why: {ar: 'حلقات 6 دقائق بنص مكتوب ومفردات، ومنها حلقات عن التكنولوجيا.', en: '6-minute episodes with a transcript and vocabulary, including episodes on technology.'},
      read: {ar: 'حلقة يومياً: استمع، واقرأ النص، واستمع مرة أخرى.', en: 'One episode a day: listen, read the transcript, and listen again.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'VOA Learning English',
      url: 'https://learningenglish.voanews.com/',
      type: {ar: 'أخبار مبسطة', en: 'Simplified news'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'أخبار بإنجليزية بطيئة وواضحة، ومعها النص.', en: 'News in slow, clear English, with the transcript.'},
      read: {ar: 'قسم Science & Technology.', en: 'The Science & Technology section.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'freeCodeCamp (YouTube)',
      url: 'https://www.youtube.com/@freecodecamp',
      type: {ar: 'فيديوهات', en: 'Videos'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [6],
      why: {ar: 'كورسات برمجة طويلة بالإنجليزية. فعّل الترجمة الإنجليزية.', en: 'Long programming courses in English. Turn on English subtitles.'},
      read: {ar: 'اختر كورس Python أو JavaScript وشاهد 15 دقيقة يومياً.', en: 'Pick a Python or JavaScript course and watch 15 minutes a day.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Corey Schafer (YouTube)',
      url: 'https://www.youtube.com/@coreyms',
      type: {ar: 'فيديوهات', en: 'Videos'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [6],
      why: {ar: 'شرح Python واضح وهادئ، ومناسب جداً للـ Shadowing.', en: 'Clear, calm Python explanations — very well suited to shadowing.'},
      read: {ar: 'Python Tutorial for Beginners: فيديو في اليوم.', en: 'Python Tutorial for Beginners: one video a day.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'TED Talks',
      url: 'https://www.ted.com/talks',
      type: {ar: 'محاضرات', en: 'Talks'},
      lvl: {ar: 'متوسط → متقدم', en: 'Intermediate → advanced'},
      days: [7],
      why: {ar: 'محاضرات قصيرة بترجمة ونص مكتوب. استخدم الفلتر على Technology.', en: 'Short talks with subtitles and transcripts. Filter by Technology.'},
      read: {ar: 'محاضرة 10 دقائق في الأسبوع بالنص الإنجليزي.', en: 'One 10-minute talk a week with the English transcript.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Rachel\'s English (YouTube)',
      url: 'https://www.youtube.com/@rachelsenglish',
      type: {ar: 'فيديوهات نطق', en: 'Pronunciation videos'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [6],
      why: {ar: 'النطق الأمريكي بالتفصيل: الأصوات، والـ Stress، وربط الكلام.', en: 'American pronunciation in detail: sounds, stress and linking.'},
      read: {ar: 'فيديو نطق واحد في اليوم مع Shadowing.', en: 'One pronunciation video a day, with shadowing.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'ELLLO',
      url: 'https://www.elllo.org/',
      type: {ar: 'استماع مجاني', en: 'Free listening'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'آلاف المحادثات القصيرة بلهجات مختلفة، مع النص وأسئلة فهم.', en: 'Thousands of short conversations in different accents, with transcripts and comprehension questions.'},
      read: {ar: 'محادثة في اليوم من مستواك.', en: 'One conversation a day at your level.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Talk Python To Me',
      url: 'https://talkpython.fm/',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متوسط → متقدم', en: 'Intermediate → advanced'},
      days: [],
      why: {ar: 'بودكاست برمجة بالإنجليزية، ولكل حلقة نص مكتوب.', en: 'A programming podcast in English; every episode has a transcript.'},
      read: {ar: 'حلقة في الأسبوع في موضوع يهمك، واقرأ النص وأنت تسمع.', en: 'One episode a week on a topic you like; read the transcript while you listen.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'The Changelog',
      url: 'https://changelog.com/podcast',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [],
      why: {ar: 'حوارات مع مطورين عن المشاريع المفتوحة، وفيها نصوص للحلقات.', en: 'Conversations with developers about open-source projects, with episode transcripts.'},
      read: {ar: 'عندما تصبح مرتاحاً مع Talk Python.', en: 'Once you\'re comfortable with Talk Python.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: {ar: 'Python Tutorial (الرسمي)', en: 'The Python Tutorial (official)'},
      url: 'https://docs.python.org/3/tutorial/',
      type: {ar: 'توثيق', en: 'Docs'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [2],
      why: {ar: 'مصمم ليُقرأ، ولغته بسيطة وواضحة. أفضل تمرين لقراءة التوثيق.', en: 'Written to be read, in simple and clear language. The best practice for reading docs.'},
      read: {ar: 'قسم 3 و4: اقرأ من دون ترجمة، ودوّن الكلمات الجديدة.', en: 'Sections 3 and 4: read without translating and note new words.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'Real Python',
      url: 'https://realpython.com/',
      type: {ar: 'مقالات', en: 'Articles'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'مقالات Python بإنجليزية واضحة ومباشرة.', en: 'Python articles in clear, direct English.'},
      read: {ar: 'مقال في الأسبوع في موضوع تتعلمه.', en: 'One article a week on a topic you\'re learning.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: {ar: 'Automate the Boring Stuff (النسخة الإنجليزية)', en: 'Automate the Boring Stuff (English edition)'},
      url: 'https://automatetheboringstuff.com/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [1, 3],
      why: {ar: 'النسخة الأصلية من كتابك متاحة مجاناً. قارن الفصل الإنجليزي بالترجمة العربية.', en: 'The original edition of your book is available free. Compare the English chapter with the Arabic translation.'},
      read: {ar: 'الفصل نفسه الذي تذاكره بالعربية: اقرأ صفحة بالإنجليزية أولاً.', en: 'The same chapter you\'re studying in Arabic: read one page in English first.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'GitHub ReadME Guides',
      url: 'https://github.com/readme/guides',
      type: {ar: 'مقالات', en: 'Articles'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [4],
      why: {ar: 'مقالات عن الكتابة والتوثيق والعمل في المشاريع، من مطورين حقيقيين.', en: 'Articles on writing, documentation and working on projects, by real developers.'},
      read: {ar: 'اختر مقالاً عن documentation أو README.', en: 'Pick an article about documentation or READMEs.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'freeCodeCamp News',
      url: 'https://www.freecodecamp.org/news/',
      type: {ar: 'مقالات', en: 'Articles'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [2],
      why: {ar: 'آلاف المقالات البرمجية بإنجليزية بسيطة ومباشرة.', en: 'Thousands of programming articles in simple, direct English.'},
      read: {ar: 'مقال قصير في اليوم في موضوع تتعلمه.', en: 'One short article a day on the topic you\'re learning.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'DEV Community',
      url: 'https://dev.to/',
      type: {ar: 'مقالات', en: 'Articles'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'مقالات مطورين من كل العالم، ويمكنك أن تكتب وتعلّق وتتمرن على الكتابة.', en: 'Articles by developers from around the world; you can write and comment to practise writing.'},
      read: {ar: 'اقرأ مقالاً، واكتب تعليقاً من جملتين بالإنجليزية.', en: 'Read an article and write a two-sentence comment in English.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'Hacker News',
      url: 'https://news.ycombinator.com/',
      type: {ar: 'أخبار تقنية', en: 'Tech news'},
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [],
      why: {ar: 'أخبار ونقاشات تقنية بلغة المطورين الحقيقية.', en: 'Tech news and discussions in the real language developers use.'},
      read: {ar: 'عندما تصبح متقدماً: اقرأ عنوانين وتعليقاتهما.', en: 'When you\'re advanced: read two headlines and their comments.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'Anki',
      url: 'https://apps.ankiweb.net/',
      type: {ar: 'بطاقات تكرار متباعد', en: 'Spaced-repetition flashcards'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'أفضل أداة لحفظ الكلمات للأبد بالتكرار المتباعد. أضف كلماتك من هذه الصفحة.', en: 'The best tool for memorizing words for good with spaced repetition. Add your words from this page.'},
      read: {ar: '10 دقائق يومياً، و10 كلمات جديدة فقط في اليوم.', en: '10 minutes a day, and only 10 new words a day.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'Quizlet',
      url: 'https://quizlet.com/',
      type: {ar: 'بطاقات', en: 'Flashcards'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'أسهل من Anki، وفيه مجموعات جاهزة لمفردات البرمجة.', en: 'Easier than Anki, with ready-made programming vocabulary sets.'},
      read: {ar: 'ابحث عن "programming vocabulary".', en: 'Search for "programming vocabulary".'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'Vocabulary.com',
      url: 'https://www.vocabulary.com/',
      type: {ar: 'قاموس + تمارين', en: 'Dictionary + exercises'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'يشرح الكلمة بأسلوب بسيط ويعطيك تمارين عليها حتى تثبت.', en: 'Explains words in plain language and quizzes you until they stick.'},
      read: {ar: 'ضع كلمات الأسبوع في قائمة ودعه يختبرك.', en: 'Put the week\'s words in a list and let it test you.'}
    },
    {
      c: {ar: 'المقابلات', en: 'Interviews'},
      t: 'Tech Interview Handbook',
      url: 'https://www.techinterviewhandbook.org/',
      type: {ar: 'دليل مجاني', en: 'Free guide'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [7],
      why: {ar: 'دليل مجاني للمقابلات التقنية: الـ CV، والأسئلة السلوكية، وكيف تتكلم عن عملك.', en: 'A free guide to technical interviews: your CV, behavioural questions, and how to talk about your work.'},
      read: {ar: 'Behavioral interview و Self introduction.', en: 'Behavioral interview and Self introduction.'}
    },
    {
      c: {ar: 'المقابلات', en: 'Interviews'},
      t: 'Microsoft Learn: Career paths',
      url: 'https://learn.microsoft.com/en-us/training/career-paths/',
      type: {ar: 'كورسات مجانية', en: 'Free courses'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'مسارات تعلم مجانية بالإنجليزية حسب الوظيفة. تمرين قراءة ممتاز ومفيد لعملك.', en: 'Free learning paths in English by job role. Great reading practice that also helps your career.'},
      read: {ar: 'اختر مسار Developer واقرأ وحدة في الأسبوع.', en: 'Pick a Developer path and read one module a week.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'MDN Web Docs',
      url: 'https://developer.mozilla.org/',
      type: {ar: 'توثيق', en: 'Docs'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'أهم مرجع لـ HTML وCSS وJavaScript، بإنجليزية تقنية واضحة.', en: 'The most important reference for HTML, CSS and JavaScript, in clear technical English.'},
      read: {ar: 'اقرأ صفحة عنصر أو دالة كل يوم.', en: 'Read the page for one element or function every day.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'W3Schools',
      url: 'https://www.w3schools.com/',
      type: {ar: 'دروس وأمثلة', en: 'Lessons and examples'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'دروس قصيرة وأمثلة تجرّبها في المتصفح.', en: 'Short lessons with examples you can try in the browser.'},
      read: {ar: 'Try it Yourself في كل درس.', en: 'Try it Yourself in every lesson.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'freeCodeCamp Learn',
      url: 'https://www.freecodecamp.org/learn',
      type: {ar: 'منهج مجاني', en: 'Free curriculum'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'مناهج كاملة بشهادات مجانية، وكل التعليمات بالإنجليزية.', en: 'Full curricula with free certifications, with every instruction in English.'},
      read: {ar: 'Responsive Web Design أو Python.', en: 'Responsive Web Design or Python.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'The Odin Project',
      url: 'https://www.theodinproject.com/',
      type: {ar: 'منهج ويب', en: 'Web curriculum'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'منهج كامل لتطوير الويب مبني على قراءة التوثيق الحقيقي.', en: 'A complete web development curriculum built around reading real documentation.'},
      read: {ar: 'Foundations بالترتيب.', en: 'Foundations, in order.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'CS50x (Harvard)',
      url: 'https://cs50.harvard.edu/x/',
      type: {ar: 'كورس جامعي', en: 'University course'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'أشهر كورس مقدمة في علوم الحاسب، مجاني وبترجمة.', en: 'The most famous intro to computer science course, free and with subtitles.'},
      read: {ar: 'محاضرة في الأسبوع + Problem Set.', en: 'One lecture a week + a problem set.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Codecademy',
      url: 'https://www.codecademy.com/',
      type: {ar: 'كورسات تفاعلية · فيه جزء مدفوع', en: 'Interactive courses · partly paid'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'دروس تفاعلية تكتب فيها كوداً حقيقياً من أول دقيقة.', en: 'Interactive lessons where you write real code from the first minute.'},
      read: {ar: 'Learn Python 3 (الجزء المجاني).', en: 'Learn Python 3 (the free part).'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Exercism',
      url: 'https://exercism.org/',
      type: {ar: 'تمارين + مراجعة', en: 'Exercises + reviews'},
      lvl: {ar: 'مبتدئ → متقدم', en: 'Beginner → Advanced'},
      days: [],
      why: {ar: 'تمارين في أكثر من 60 لغة، ومرشدون يعلّقون على كودك بالإنجليزية.', en: 'Exercises in more than 60 languages, with mentors who comment on your code in English.'},
      read: {ar: 'تمرين في اليوم، واقرأ تعليقات المرشد.', en: 'One exercise a day, and read your mentor\'s comments.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Python Tutor',
      url: 'https://pythontutor.com/',
      type: {ar: 'تصوّر الكود', en: 'Code visualiser'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'يعرض لك كيف يُنفَّذ الكود خطوة خطوة. ممتاز لفهم الـ variables والـ loops.', en: 'Shows how code runs step by step. Great for understanding variables and loops.'},
      read: {ar: 'ضع أي كود لا تفهمه وشاهده خطوة خطوة.', en: 'Paste any code you don\'t understand and watch it step by step.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Trinket',
      url: 'https://trinket.io/',
      type: {ar: 'محرر أونلاين', en: 'Online editor'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'اكتب Python وHTML في المتصفح من دون تثبيت.', en: 'Write Python and HTML in the browser with nothing to install.'},
      read: {ar: 'استخدمه للتمارين السريعة من دون أن تثبّت شيئاً.', en: 'Use it for quick exercises without installing anything.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Replit',
      url: 'https://replit.com/',
      type: {ar: 'محرر أونلاين · فيه جزء مدفوع', en: 'Online editor · partly paid'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'بيئة برمجة كاملة في المتصفح.', en: 'A full coding environment in the browser.'},
      read: {ar: 'جرّب الكود من دون أن تثبّت شيئاً.', en: 'Try code without installing anything.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'SoloLearn',
      url: 'https://www.sololearn.com/',
      type: {ar: 'تطبيق · فيه جزء مدفوع', en: 'App · partly paid'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'دروس قصيرة على الموبايل ومجتمع أسئلة.', en: 'Short lessons on your phone, plus a Q&A community.'},
      read: {ar: 'درس في المواصلات.', en: 'A lesson on your commute.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Mimo',
      url: 'https://mimo.org/',
      type: {ar: 'تطبيق · فيه جزء مدفوع', en: 'App · partly paid'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'تعلم البرمجة على الموبايل بدروس 5 دقائق.', en: 'Learn to code on your phone with 5-minute lessons.'},
      read: {ar: 'درس في اليوم.', en: 'One lesson a day.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Khan Academy Computing',
      url: 'https://www.khanacademy.org/computing',
      type: {ar: 'كورسات', en: 'Courses'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'برمجة ورسوم وعلوم حاسب مجاناً بفيديوهات إنجليزية واضحة.', en: 'Free programming, drawing and computer science with clear English videos.'},
      read: 'Intro to JS: Drawing & Animation.'
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'roadmap.sh',
      url: 'https://roadmap.sh/',
      type: {ar: 'خرائط تعلم', en: 'Learning roadmaps'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'خرائط تخبرك ماذا تتعلم بالترتيب في كل مجال.', en: 'Roadmaps that tell you what to learn, in order, for each field.'},
      read: {ar: 'اختر خريطة مجالك وعلّم على ما أنهيته.', en: 'Pick the roadmap for your field and tick off what you\'ve finished.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'The Missing Semester (MIT)',
      url: 'https://missing.csail.mit.edu/',
      type: {ar: 'كورس أدوات', en: 'Tools course'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'الأدوات التي لا يعلّمك إياها أحد: Terminal وGit والـ Editors.', en: 'The tools nobody teaches you: the terminal, Git and editors.'},
      read: {ar: 'محاضرة Shell وVersion Control.', en: 'The Shell and Version Control lectures.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'GitHub Docs',
      url: 'https://docs.github.com/',
      type: {ar: 'توثيق', en: 'Docs'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'توثيق GitHub: Repos وIssues وPull requests وPages.', en: 'GitHub\'s docs: repos, issues, pull requests and Pages.'},
      read: {ar: 'ابدأ بـ Get started، ثم GitHub Pages.', en: 'Start with Get started, then GitHub Pages.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'GitHub Skills',
      url: 'https://skills.github.com/',
      type: {ar: 'كورسات تفاعلية', en: 'Interactive courses'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كورسات تُنفَّذ داخل GitHub نفسه، وبوت يرد عليك بالإنجليزية.', en: 'Courses that run inside GitHub itself, with a bot that replies to you in English.'},
      read: 'Introduction to GitHub.'
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'GitHub Pages',
      url: 'https://pages.github.com/',
      type: {ar: 'استضافة مجانية', en: 'Free hosting'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'انشر موقعك مجاناً من Repo، مثل هذا الموقع بالضبط.', en: 'Publish your site for free from a repo, exactly like this site.'},
      read: {ar: 'اتبع الخطوات في الصفحة الرئيسية.', en: 'Follow the steps on the home page.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Eloquent JavaScript',
      url: 'https://eloquentjavascript.net/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'كتاب JavaScript مجاني وبإنجليزية أدبية جميلة، وفيه تمارين.', en: 'A free JavaScript book in beautiful, literary English, with exercises.'},
      read: {ar: 'فصل كل أسبوع.', en: 'One chapter a week.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Invent with Python',
      url: 'https://inventwithpython.com/',
      type: {ar: 'كتب مجانية', en: 'Free books'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كتب مجانية لمؤلف Automate the Boring Stuff نفسه، منها صناعة الألعاب بـ Python.', en: 'Free books by the author of Automate the Boring Stuff, including making games with Python.'},
      read: 'Invent Your Own Computer Games with Python.'
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Composing Programs',
      url: 'https://www.composingprograms.com/',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'كتاب Berkeley لأساسيات البرمجة بـ Python.', en: 'Berkeley\'s book on programming fundamentals with Python.'},
      read: {ar: 'فصل 1.', en: 'Chapter 1.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'PEP 8 — Style Guide for Python',
      url: 'https://peps.python.org/pep-0008/',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'قواعد كتابة وتسمية كود Python الرسمية.', en: 'The official rules for writing and naming Python code.'},
      read: {ar: 'Naming Conventions وComments.', en: 'Naming Conventions and Comments.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'PEP 257 — Docstring Conventions',
      url: 'https://peps.python.org/pep-0257/',
      type: {ar: 'مرجع رسمي', en: 'Official reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'كيف تكتب docstrings بشكل صحيح.', en: 'How to write docstrings properly.'},
      read: {ar: 'One-line و Multi-line Docstrings.', en: 'One-line and Multi-line Docstrings.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'n8n Docs',
      url: 'https://docs.n8n.io/',
      type: {ar: 'توثيق', en: 'Docs'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'توثيق n8n الرسمي. تمرين حقيقي على قراءة توثيق أداة تعمل بها.', en: 'The official n8n docs. Real practice reading the docs of a tool you use.'},
      read: 'Courses → Level one.'
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'n8n Community',
      url: 'https://community.n8n.io/',
      type: {ar: 'منتدى', en: 'Forum'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'منتدى أسئلة وأجوبة. اقرأ أسئلة الناس وكيف رُدّ عليها.', en: 'A Q&A forum. Read people\'s questions and how they were answered.'},
      read: {ar: 'اقرأ 3 مواضيع محلولة في الأسبوع.', en: 'Read 3 solved threads a week.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'DigitalOcean Tutorials',
      url: 'https://www.digitalocean.com/community/tutorials',
      type: {ar: 'مقالات', en: 'Articles'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'شروحات بإنجليزية واضحة جداً ومنظّمة خطوة بخطوة.', en: 'Very clear, well-organised step-by-step tutorials.'},
      read: {ar: 'اختر شرح أداة تستخدمها.', en: 'Pick a tutorial for a tool you use.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Stack Overflow',
      url: 'https://stackoverflow.com/',
      type: {ar: 'أسئلة وأجوبة', en: 'Q&A'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'أكبر موقع لأسئلة البرمجة. اقرأ الأسئلة الأعلى تقييماً لتتعلم كيف تُكتب.', en: 'The biggest programming Q&A site. Read the top-voted questions to learn how they\'re written.'},
      read: {ar: 'ابحث عن رسالة الخطأ الخاصة بك بالإنجليزية.', en: 'Search for your error message in English.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Diátaxis',
      url: 'https://diataxis.fr/',
      type: {ar: 'إطار توثيق', en: 'Documentation framework'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'إطار لتنظيم التوثيق: Tutorials وHow-to وReference وExplanation.', en: 'A framework for organising docs: Tutorials, How-to, Reference and Explanation.'},
      read: 'Start here.'
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Collins Dictionary',
      url: 'https://www.collinsdictionary.com/',
      type: {ar: 'قاموس', en: 'A dictionary'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'قاموس فيه نطق وأمثلة وترجمة لغات.', en: 'A dictionary with pronunciation, examples and translations.'},
      read: {ar: 'انظر إلى تكرار الكلمة (Frequency).', en: 'Check how common the word is (Frequency).'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Thesaurus.com',
      url: 'https://www.thesaurus.com/',
      type: {ar: 'مرادفات', en: 'Synonyms'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'مرادفات وأضداد لأي كلمة.', en: 'Synonyms and antonyms for any word.'},
      read: {ar: 'عندما تكرر الكلمة نفسها في README.', en: 'When you keep repeating the same word in a README.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Ludwig',
      url: 'https://ludwig.guru/',
      type: {ar: 'محرك جمل · فيه جزء مدفوع', en: 'Sentence search engine · partly paid'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'يبيّن لك هل كُتبت جملتك من قبل في مصادر موثوقة أم لا.', en: 'Shows whether your sentence has been written before in trusted sources.'},
      read: {ar: 'عندما تشك في تركيب جملة.', en: 'When you\'re unsure about how a sentence is built.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Google Books Ngram Viewer',
      url: 'https://books.google.com/ngrams',
      type: {ar: 'شيوع الكلمات', en: 'Word frequency'},
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [],
      why: {ar: 'يقارن أيّ التعبيرين أشهر في الكتب.', en: 'Compares which phrase is more common in books.'},
      read: {ar: 'قارن "in the code" و "on the code".', en: 'Compare "in the code" and "on the code".'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Oxford 3000 & 5000',
      url: 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000',
      type: {ar: 'قائمة كلمات', en: 'Word list'},
      lvl: 'A1 → C1',
      days: [],
      why: {ar: 'أهم 3000 و5000 كلمة إنجليزية مقسمة بمستويات CEFR.', en: 'The most important 3,000 and 5,000 English words, grouped by CEFR level.'},
      read: {ar: 'ابدأ بكلمات B1 وB2 التي لا تعرفها بعد.', en: 'Start with the B1 and B2 words you don\'t know yet.'}
    },
    {
      c: {ar: 'كتابة تقنية', en: 'Technical writing'},
      t: 'Plain Language Guidelines',
      url: 'https://www.plainlanguage.gov/guidelines/',
      type: {ar: 'دليل', en: 'Guide'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'إرشادات الكتابة البسيطة الواضحة.', en: 'Guidelines for simple, clear writing.'},
      read: {ar: 'جزء Write for your audience.', en: 'The Write for your audience part.'}
    },
    {
      c: {ar: 'تصحيح الكتابة', en: 'Proofreading'},
      t: 'Grammarly',
      url: 'https://www.grammarly.com/',
      type: {ar: 'أداة تصحيح · فيه جزء مدفوع', en: 'Writing checker · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'تصحيح قواعد وأسلوب مع شرح الخطأ.', en: 'Corrects grammar and style and explains the mistake.'},
      read: {ar: 'اقرأ شرح كل تصحيح، ولا تقبله دون فهم.', en: 'Read the explanation for every correction; don\'t just accept it.'}
    },
    {
      c: {ar: 'تصحيح الكتابة', en: 'Proofreading'},
      t: 'QuillBot',
      url: 'https://quillbot.com/',
      type: {ar: 'إعادة صياغة · فيه جزء مدفوع', en: 'Paraphrasing · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'إعادة صياغة وتدقيق. استخدمه لترى طرقاً أخرى للجملة نفسها.', en: 'Paraphrasing and proofreading. Use it to see other ways to say the same sentence.'},
      read: {ar: 'اكتب جملتك، وقارن بـ 3 صياغات.', en: 'Write your sentence, then compare it with 3 rewrites.'}
    },
    {
      c: {ar: 'تصحيح الكتابة', en: 'Proofreading'},
      t: 'Google Translate',
      url: 'https://translate.google.com/',
      type: {ar: 'مترجم', en: 'Translator'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'ترجمة سريعة ونطق. ممتاز للكلمة الواحدة، وضعيف في الجمل التقنية الطويلة.', en: 'Fast translation and pronunciation. Great for single words, weak for long technical sentences.'},
      read: {ar: 'استخدم زر السماعة للنطق.', en: 'Use the speaker button to hear the pronunciation.'}
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'Grammar Monster',
      url: 'https://www.grammar-monster.com/',
      type: {ar: 'شرح + اختبارات', en: 'Explanations + quizzes'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'شرح قواعد بأمثلة واختبارات قصيرة.', en: 'Grammar explained with examples and short quizzes.'},
      read: 'Common grammar errors.'
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'EnglishClub',
      url: 'https://www.englishclub.com/',
      type: {ar: 'دروس', en: 'Lessons'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'دروس قواعد ومفردات ونطق منظّمة.', en: 'Well-organised grammar, vocabulary and pronunciation lessons.'},
      read: 'Grammar → Verbs.'
    },
    {
      c: {ar: 'قواعد', en: 'Grammar'},
      t: 'Randall’s ESL Cyber Listening Lab',
      url: 'https://www.esl-lab.com/',
      type: {ar: 'استماع + أسئلة', en: 'Listening + questions'},
      lvl: {ar: 'مبتدئ → متقدم', en: 'Beginner → Advanced'},
      days: [],
      why: {ar: 'مقاطع استماع مع أسئلة فهم حسب المستوى.', en: 'Listening clips with comprehension questions by level.'},
      read: {ar: 'مقطع Easy في اليوم.', en: 'One Easy clip a day.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'BBC Learning English (YouTube)',
      url: 'https://www.youtube.com/@bbclearningenglish',
      type: {ar: 'فيديوهات', en: 'Videos'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'فيديوهات قصيرة للنطق والقواعد والتعبيرات.', en: 'Short videos on pronunciation, grammar and expressions.'},
      read: 'Pronunciation playlist.'
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'English with Lucy',
      url: 'https://www.youtube.com/@EnglishwithLucy',
      type: {ar: 'نطق وقواعد', en: 'Pronunciation and grammar'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'نطق بريطاني وقواعد ومفردات.', en: 'British pronunciation, grammar and vocabulary.'},
      read: {ar: 'فيديو في الأسبوع.', en: 'One video a week.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'TED-Ed',
      url: 'https://ed.ted.com/',
      type: {ar: 'دروس متحركة', en: 'Animated lessons'},
      lvl: 'A2 → B2',
      days: [],
      why: {ar: 'دروس كرتون قصيرة عن العلوم والتكنولوجيا بنص مكتوب.', en: 'Short animated lessons on science and technology, with transcripts.'},
      read: {ar: 'فيديو 5 دقائق مع الترجمة الإنجليزية.', en: 'A 5-minute video with English subtitles.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Crash Course',
      url: 'https://www.youtube.com/@crashcourse',
      type: {ar: 'فيديوهات تعليمية', en: 'Educational videos'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'سلاسل سريعة، منها Computer Science.', en: 'Fast-paced series, including Computer Science.'},
      read: {ar: 'سلسلة Computer Science بالترتيب.', en: 'The Computer Science series, in order.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Kurzgesagt',
      url: 'https://www.youtube.com/@kurzgesagt',
      type: {ar: 'علوم متحركة', en: 'Animated science'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'فيديوهات علمية جميلة بإنجليزية واضحة.', en: 'Beautiful science videos in clear English.'},
      read: {ar: 'فيديو في الأسبوع بالترجمة الإنجليزية.', en: 'One video a week with English subtitles.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Fireship',
      url: 'https://www.youtube.com/@Fireship',
      type: {ar: 'فيديوهات برمجة', en: 'Programming videos'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'شرح تقنيات في 100 ثانية، بإنجليزية سريعة. تحدي استماع ممتاز.', en: 'Tech explained in 100 seconds, in fast English. A great listening challenge.'},
      read: {ar: '«in 100 Seconds» مرتين: بترجمة ومن دونها.', en: '"in 100 Seconds" twice: once with subtitles, once without.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Traversy Media',
      url: 'https://www.youtube.com/@TraversyMedia',
      type: {ar: 'فيديوهات برمجة', en: 'Programming videos'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'كورسات ويب بإنجليزية واضحة.', en: 'Web courses in clear English.'},
      read: 'Crash courses.'
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'CS Dojo',
      url: 'https://www.youtube.com/@CSDojo',
      type: {ar: 'فيديوهات برمجة', en: 'Programming videos'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'شرح Python وخوارزميات بهدوء وبساطة.', en: 'Calm, simple explanations of Python and algorithms.'},
      read: 'Python for beginners playlist.'
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Tech With Tim',
      url: 'https://www.youtube.com/@TechWithTim',
      type: {ar: 'فيديوهات برمجة', en: 'Programming videos'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'مشاريع Python عملية.', en: 'Practical Python projects.'},
      read: {ar: 'مشروع واحد في الأسبوع.', en: 'One project a week.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'The Net Ninja',
      url: 'https://www.youtube.com/@NetNinja',
      type: {ar: 'فيديوهات برمجة', en: 'Programming videos'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'سلاسل قصيرة ومنظّمة جدًا لأدوات الويب.', en: 'Short, very well-organised series on web tools.'},
      read: {ar: 'سلسلة أداة تتعلمها.', en: 'The series for a tool you\'re learning.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Python Bytes',
      url: 'https://pythonbytes.fm/',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'أخبار Python في حلقات قصيرة.', en: 'Python news in short episodes.'},
      read: {ar: 'حلقة في الأسبوع.', en: 'One episode a week.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Real Python Podcast',
      url: 'https://realpython.com/podcasts/rpp/',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'نقاشات Python عملية بإنجليزية واضحة.', en: 'Practical Python discussions in clear English.'},
      read: {ar: 'حلقة في الأسبوع.', en: 'One episode a week.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Syntax',
      url: 'https://syntax.fm/',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'بودكاست تطوير ويب بأسلوب خفيف.', en: 'A web development podcast with a light style.'},
      read: {ar: 'حلقة Hasty Treat قصيرة.', en: 'A short Hasty Treat episode.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'CodeNewbie Podcast',
      url: 'https://www.codenewbie.org/podcast',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'قصص أشخاص يبدؤون في البرمجة.', en: 'Stories of people starting out in programming.'},
      read: {ar: 'حلقة في الأسبوع.', en: 'One episode a week.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'All Ears English',
      url: 'https://www.allearsenglish.com/',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'إنجليزية أمريكية طبيعية للمحادثة اليومية.', en: 'Natural American English for everyday conversation.'},
      read: {ar: 'حلقة 15 دقيقة.', en: 'A 15-minute episode.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Luke’s English Podcast',
      url: 'https://teacherluke.co.uk/',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متوسط → متقدم', en: 'Intermediate → advanced'},
      days: [],
      why: {ar: 'بودكاست بريطاني طويل وممتع.', en: 'A long, fun British podcast.'},
      read: {ar: 'حلقة في الأسبوع على مراحل.', en: 'One episode a week, in parts.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'Breaking News English',
      url: 'https://breakingnewsenglish.com/',
      type: {ar: 'أخبار بمستويات', en: 'News by level'},
      lvl: 'A1 → C1',
      days: [],
      why: {ar: 'الخبر نفسه مكتوب بـ 7 مستويات، ومعه صوت وتمارين.', en: 'The same news story written at 7 levels, with audio and exercises.'},
      read: {ar: 'اقرأ الخبر في مستواك، ثم المستوى الذي فوقه.', en: 'Read the story at your level, then the level above.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'News in Levels',
      url: 'https://www.newsinlevels.com/',
      type: {ar: 'أخبار بمستويات', en: 'News by level'},
      lvl: 'A1 → B1',
      days: [],
      why: {ar: 'أخبار قصيرة بـ 3 مستويات ومعها فيديو.', en: 'Short news at 3 levels, with video.'},
      read: {ar: 'ابدأ بـ Level 2، وانتقل إلى Level 3 عندما يصبح سهلاً.', en: 'Start with Level 2, and move to Level 3 once it feels easy.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'Newsela',
      url: 'https://newsela.com/',
      type: {ar: 'مقالات بمستويات · فيه جزء مدفوع', en: 'Articles by level · partly paid'},
      lvl: 'A2 → C1',
      days: [],
      why: {ar: 'مقالات أخبار وعلوم بمستويات قراءة للمدارس.', en: 'News and science articles at school reading levels.'},
      read: {ar: 'مقال في الأسبوع.', en: 'One article a week.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'Project Gutenberg',
      url: 'https://www.gutenberg.org/',
      type: {ar: 'كتب مجانية', en: 'Free books'},
      lvl: {ar: 'متوسط → متقدم', en: 'Intermediate → advanced'},
      days: [],
      why: {ar: 'أكثر من 70 ألف كتاب كلاسيكي مجاني.', en: 'More than 70,000 free classic books.'},
      read: {ar: 'ابدأ بكتاب قصير سهل مثل Alice’s Adventures in Wonderland.', en: 'Start with a short, easy book like Alice\'s Adventures in Wonderland.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'Readlang',
      url: 'https://readlang.com/',
      type: {ar: 'قراءة مع ترجمة · فيه جزء مدفوع', en: 'Reading with translation · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'اضغط على أي كلمة في أي صفحة لترى ترجمتها وتُحفظ كبطاقة.', en: 'Click any word on any page to see its translation and save it as a flashcard.'},
      read: {ar: 'استخدمه وأنت تقرأ التوثيق.', en: 'Use it while you read documentation.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'LingQ',
      url: 'https://www.lingq.com/',
      type: {ar: 'قراءة واستماع · فيه جزء مدفوع', en: 'Reading and listening · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'قراءة نصوص مع صوتها وحفظ الكلمات الجديدة.', en: 'Read texts with their audio and save new words.'},
      read: {ar: 'درس في اليوم.', en: 'One lesson a day.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'Memrise',
      url: 'https://www.memrise.com/',
      type: {ar: 'تطبيق كلمات · فيه جزء مدفوع', en: 'Vocabulary app · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'حفظ الكلمات بفيديوهات لأشخاص يتكلمون.', en: 'Learn words with videos of real people speaking.'},
      read: {ar: '10 دقائق يومياً.', en: '10 minutes a day.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'Duolingo',
      url: 'https://www.duolingo.com/',
      type: {ar: 'تطبيق لغات', en: 'Language app'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'تطبيق يومي مجاني، فيه كورس إنجليزية للمتحدثين بالعربية.', en: 'A free daily app, with an English course for Arabic speakers.'},
      read: {ar: 'درس يومي من أجل الـ streak.', en: 'A daily lesson to keep your streak.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'LyricsTraining',
      url: 'https://lyricstraining.com/',
      type: {ar: 'أغاني', en: 'Songs'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'تُكمل كلمات الأغاني وأنت تسمعها.', en: 'Fill in song lyrics while you listen.'},
      read: {ar: 'أغنية تحبها في مستوى Beginner.', en: 'A song you like at Beginner level.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'Monkeytype',
      url: 'https://monkeytype.com/',
      type: {ar: 'سرعة كتابة', en: 'Typing speed'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'تدريب سرعة الكتابة بالإنجليزية، وفيه وضع للكود.', en: 'Typing speed practice in English, with a code mode.'},
      read: {ar: '5 دقائق يومياً.', en: '5 minutes a day.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'keybr',
      url: 'https://www.keybr.com/',
      type: {ar: 'تعلم الكتابة', en: 'Learn to type'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'تعلم الكتابة باللمس خطوة خطوة.', en: 'Learn touch typing step by step.'},
      read: {ar: '10 دقائق يومياً.', en: '10 minutes a day.'}
    },
    {
      c: {ar: 'حفظ الكلمات', en: 'Memorizing words'},
      t: 'TypingClub',
      url: 'https://www.typingclub.com/',
      type: {ar: 'تعلم الكتابة', en: 'Learn to type'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'دروس كتابة على لوحة المفاتيح باللمس خطوة خطوة.', en: 'Touch-typing lessons on the keyboard, step by step.'},
      read: {ar: 'درس في اليوم.', en: 'One lesson a day.'}
    },
    {
      c: {ar: 'التحدّث والمحادثة', en: 'Speaking and conversation'},
      t: 'ELSA Speak',
      url: 'https://elsaspeak.com/',
      type: {ar: 'تصحيح نطق بالذكاء الاصطناعي · فيه جزء مدفوع', en: 'AI pronunciation coach · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'يسمعك ويخبرك أيّ صوت بالضبط نطقته خطأ.', en: 'Listens to you and tells you exactly which sound you got wrong.'},
      read: {ar: '10 دقائق يومياً.', en: '10 minutes a day.'}
    },
    {
      c: {ar: 'التحدّث والمحادثة', en: 'Speaking and conversation'},
      t: 'Tandem',
      url: 'https://www.tandem.net/',
      type: {ar: 'تبادل لغات · فيه جزء مدفوع', en: 'Language exchange · partly paid'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'تكلّم مع متحدثين أصليين وعلّمهم العربية في المقابل.', en: 'Talk with native speakers and teach them Arabic in return.'},
      read: {ar: 'محادثة 15 دقيقة في الأسبوع.', en: 'A 15-minute conversation a week.'}
    },
    {
      c: {ar: 'التحدّث والمحادثة', en: 'Speaking and conversation'},
      t: 'HelloTalk',
      url: 'https://www.hellotalk.com/',
      type: {ar: 'تبادل لغات · فيه جزء مدفوع', en: 'Language exchange · partly paid'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'دردشة كتابة وصوت مع متعلمين من كل العالم، وتصحيح لرسائلك.', en: 'Text and voice chat with learners around the world, with corrections to your messages.'},
      read: {ar: 'اكتب 3 رسائل يومياً.', en: 'Write 3 messages a day.'}
    },
    {
      c: {ar: 'التحدّث والمحادثة', en: 'Speaking and conversation'},
      t: 'italki',
      url: 'https://www.italki.com/',
      type: {ar: 'مدرسون أونلاين · فيه جزء مدفوع', en: 'Online tutors · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'حصص خاصة مع مدرسين، ومنهم متخصصون في Business وTech English.', en: 'Private lessons with tutors, some specialising in Business and Tech English.'},
      read: {ar: 'حصة في الأسبوع للمقابلات التجريبية.', en: 'One lesson a week for mock interviews.'}
    },
    {
      c: {ar: 'التحدّث والمحادثة', en: 'Speaking and conversation'},
      t: 'Preply',
      url: 'https://preply.com/',
      type: {ar: 'مدرسون أونلاين · فيه جزء مدفوع', en: 'Online tutors · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'مدرسو إنجليزية أونلاين، ومنهم متخصصون في إنجليزية العمل.', en: 'Online English tutors, some specialising in workplace English.'},
      read: {ar: 'حصة تجريبية أولاً.', en: 'Take a trial lesson first.'}
    },
    {
      c: {ar: 'اختبارات المستوى', en: 'Level tests'},
      t: 'EF SET',
      url: 'https://www.efset.org/',
      type: {ar: 'اختبار مستوى مجاني', en: 'Free level test'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'اختبار مجاني للقراءة والاستماع بنتيجة مرتبطة بـ CEFR.', en: 'A free reading and listening test with a CEFR-linked score.'},
      read: {ar: 'نفّذه في أول الخطة وفي آخرها وقارن.', en: 'Take it at the start and end of the plan and compare.'}
    },
    {
      c: {ar: 'اختبارات المستوى', en: 'Level tests'},
      t: 'Cambridge — Test your English',
      url: 'https://www.cambridgeenglish.org/test-your-english/',
      type: {ar: 'اختبار مستوى', en: 'Level test'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'اختبار سريع من كامبريدج يخبرك بمستواك التقريبي.', en: 'A quick test from Cambridge that tells you your approximate level.'},
      read: {ar: 'اختر General English ونفّذه في أول الخطة وآخرها.', en: 'Choose General English and take it at the start and end of the plan.'}
    },
    {
      c: {ar: 'اختبارات المستوى', en: 'Level tests'},
      t: 'CEFR — Council of Europe',
      url: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
      type: {ar: 'الإطار المرجعي', en: 'Reference framework'},
      lvl: '—',
      days: [],
      why: {ar: 'الإطار الأوروبي لمستويات اللغة من A1 إلى C2.', en: 'The European framework for language levels, from A1 to C2.'},
      read: {ar: 'Global scale: اعرف ماذا يستطيع صاحب كل مستوى أن يفعل.', en: 'Global scale: see what each level can do.'}
    },
    {
      c: {ar: 'بالعربية', en: 'In Arabic'},
      t: {ar: 'أكاديمية حسوب', en: 'Hsoub Academy'},
      url: 'https://academy.hsoub.com/',
      type: {ar: 'مقالات ودورات', en: 'Articles and courses'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'مقالات برمجة بالعربية، ومنها مقالات مترجمة لتوثيق رسمي. قارن الترجمة بالأصل.', en: 'Programming articles in Arabic, including translations of official docs. Compare the translation with the original.'},
      read: {ar: 'اقرأ المقال بالعربية، ثم المصدر الإنجليزي.', en: 'Read the article in Arabic, then the English source.'}
    },
    {
      c: {ar: 'بالعربية', en: 'In Arabic'},
      t: {ar: 'موسوعة حسوب', en: 'Hsoub Encyclopedia'},
      url: 'https://wiki.hsoub.com/',
      type: {ar: 'توثيق مترجم', en: 'Translated docs'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'ترجمة عربية لتوثيق HTML وCSS وJavaScript وPython.', en: 'Arabic translations of the HTML, CSS, JavaScript and Python docs.'},
      read: {ar: 'افتح الصفحة العربية بجانب الصفحة الإنجليزية في MDN.', en: 'Open the Arabic page next to the English page on MDN.'}
    },
    {
      c: {ar: 'بالعربية', en: 'In Arabic'},
      t: 'Elzero Web School',
      url: 'https://www.youtube.com/@ElzeroWebSchool',
      type: {ar: 'فيديوهات برمجة', en: 'Programming videos'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'كورسات برمجة بالعربية المصرية لكل شيء تقريباً.', en: 'Programming courses in Egyptian Arabic for almost everything.'},
      read: {ar: 'تعلّم المفهوم بالعربية، ثم اقرأ توثيقه بالإنجليزية.', en: 'Learn the concept in Arabic, then read its docs in English.'}
    },
    {
      c: {ar: 'بالعربية', en: 'In Arabic'},
      t: {ar: 'إدراك', en: 'Edraak'},
      url: 'https://www.edraak.org/',
      type: {ar: 'منصة دورات', en: 'Course platform'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'دورات مجانية بالعربية، منها اللغة الإنجليزية والبرمجة، وفيها قسم للمدارس.', en: 'Free courses in Arabic, including English and programming, plus a section for schools.'},
      read: {ar: 'كورس Programming أو English Language.', en: 'The Programming or English Language course.'}
    },
    {
      c: {ar: 'بالعربية', en: 'In Arabic'},
      t: {ar: 'رواق', en: 'Rwaq'},
      url: 'https://www.rwaq.org/',
      type: {ar: 'منصة دورات', en: 'Course platform'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'دورات جامعية مجانية بالعربية.', en: 'Free university courses in Arabic.'},
      read: {ar: 'ابحث عن «برمجة» أو «لغة إنجليزية».', en: 'Search for "programming" or "English language".'}
    },
    {
      c: {ar: 'بالعربية', en: 'In Arabic'},
      t: {ar: 'قاموس المعاني', en: 'Almaany Dictionary'},
      url: 'https://www.almaany.com/',
      type: {ar: 'قاموس عربي إنجليزي', en: 'Arabic–English dictionary'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'قاموس عربي ↔ إنجليزي بمعانٍ كثيرة لكل كلمة.', en: 'An Arabic ↔ English dictionary with many meanings for each word.'},
      read: {ar: 'عندما تحتاج إلى معنى عربي دقيق لكلمة.', en: 'When you need a precise Arabic meaning for a word.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'Coursera',
      url: 'https://www.coursera.org/',
      type: {ar: 'منصة دورات · فيه جزء مدفوع', en: 'Course platform · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'دورات جامعية بترجمة عربية، ومنها Learn English وPython for Everybody.', en: 'University courses with Arabic subtitles, including Learn English and Python for Everybody.'},
      read: {ar: 'Python for Everybody (ترجمة عربية متاحة).', en: 'Python for Everybody (Arabic subtitles available).'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'edX',
      url: 'https://www.edx.org/',
      type: {ar: 'منصة دورات · فيه جزء مدفوع', en: 'Course platform · partly paid'},
      lvl: {ar: 'كل المستويات', en: 'All levels'},
      days: [],
      why: {ar: 'دورات من هارفارد وMIT، ومنها CS50.', en: 'Courses from Harvard and MIT, including CS50.'},
      read: {ar: 'ادرس الكورس مجاناً (Audit).', en: 'Take the course for free (Audit).'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: {ar: 'Pro Git (الكتاب الرسمي)', en: 'Pro Git (the official book)'},
      url: 'https://git-scm.com/book/en/v2',
      type: {ar: 'كتاب مجاني', en: 'Free book'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'الكتاب الرسمي لـ Git، مجاني ومترجم إلى لغات كثيرة.', en: 'The official Git book, free and translated into many languages.'},
      read: {ar: 'فصل 1 و2 و3.', en: 'Chapters 1, 2 and 3.'}
    },
    {
      c: {ar: 'Git وكود ريفيو', en: 'Git and code review'},
      t: 'Google Engineering Practices: Code Review',
      url: 'https://google.github.io/eng-practices/review/',
      type: {ar: 'دليل', en: 'Guide'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'كيف تنفّذ Google الـ code review، وكيف تكتب تعليقات مفيدة ومؤدبة.', en: 'How Google does code review, and how to write useful, polite comments.'},
      read: {ar: 'The Code Reviewer’s Guide، ثم How to write code review comments.', en: 'The Code Reviewer\'s Guide, then How to write code review comments.'}
    },
    {
      c: {ar: 'Git وكود ريفيو', en: 'Git and code review'},
      t: 'Learn Git Branching',
      url: 'https://learngitbranching.js.org/',
      type: {ar: 'لعبة تفاعلية', en: 'Interactive game'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'تتعلم أوامر Git بالرسم والتجربة، وكل الشرح بالإنجليزية.', en: 'Learn Git commands with drawings and practice, with all explanations in English.'},
      read: {ar: 'المستوى Main: Introduction Sequence.', en: 'The Main level: Introduction Sequence.'}
    },
    {
      c: {ar: 'Git وكود ريفيو', en: 'Git and code review'},
      t: 'GitHub Docs: Pull requests',
      url: 'https://docs.github.com/en/pull-requests',
      type: {ar: 'توثيق', en: 'Docs'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كل شيء عن الـ pull requests والمراجعة والدمج.', en: 'Everything about pull requests, reviews and merging.'},
      read: 'Collaborating with pull requests.'
    },
    {
      c: {ar: 'Git وكود ريفيو', en: 'Git and code review'},
      t: 'Git Reference',
      url: 'https://git-scm.com/docs',
      type: {ar: 'مرجع', en: 'Reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'مرجع كل أوامر Git بالتفصيل.', en: 'A detailed reference for every Git command.'},
      read: {ar: 'عندما ترى أمراً لا تفهمه في رسالة أو شرح.', en: 'When you see a command you don\'t understand in a message or a tutorial.'}
    },
    {
      c: {ar: 'أمان', en: 'Security'},
      t: 'OWASP Top 10',
      url: 'https://owasp.org/www-project-top-ten/',
      type: {ar: 'مرجع أمان', en: 'Security reference'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'أشهر 10 مخاطر أمان في تطبيقات الويب، بالمصطلحات التي ستسمعها كثيراً.', en: 'The 10 biggest security risks in web apps, with terms you\'ll hear often.'},
      read: {ar: 'اقرأ عناوين الـ 10 ومعنى كل منها.', en: 'Read the 10 headings and what each one means.'}
    },
    {
      c: {ar: 'أمان', en: 'Security'},
      t: 'OWASP Cheat Sheet Series',
      url: 'https://cheatsheetseries.owasp.org/',
      type: {ar: 'أوراق مختصرة', en: 'Cheat sheets'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'صفحات قصيرة وعملية لكل موضوع أمان.', en: 'Short, practical pages for each security topic.'},
      read: {ar: 'Password Storage وInput Validation.', en: 'Password Storage and Input Validation.'}
    },
    {
      c: {ar: 'أمان', en: 'Security'},
      t: 'GitHub Docs: Secret scanning',
      url: 'https://docs.github.com/en/code-security/secret-scanning',
      type: {ar: 'توثيق', en: 'Docs'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كيف يكتشف GitHub المفاتيح التي رُفعت بالخطأ.', en: 'How GitHub detects keys that were pushed by mistake.'},
      read: 'About secret scanning.'
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      t: 'Google Machine Learning Glossary',
      url: 'https://developers.google.com/machine-learning/glossary',
      type: {ar: 'قاموس مصطلحات', en: 'Glossary'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'تعريفات واضحة لمصطلحات الذكاء الاصطناعي وتعلم الآلة.', en: 'Clear definitions of AI and machine learning terms.'},
      read: {ar: 'ابحث عن token وembedding وinference.', en: 'Look up token, embedding and inference.'}
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      t: 'Google Machine Learning Crash Course',
      url: 'https://developers.google.com/machine-learning/crash-course',
      type: {ar: 'كورس مجاني', en: 'Free course'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'كورس Google لأساسيات تعلم الآلة بفيديوهات وتمارين.', en: 'Google\'s machine learning basics course with videos and exercises.'},
      read: {ar: 'وحدة في الأسبوع.', en: 'One module a week.'}
    },
    {
      c: {ar: 'ذكاء اصطناعي', en: 'AI'},
      t: 'Hugging Face Learn',
      url: 'https://huggingface.co/learn',
      type: {ar: 'كورسات مجانية', en: 'Free courses'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'كورسات عن النماذج اللغوية والـ agents بإنجليزية تقنية حقيقية.', en: 'Courses on language models and agents in real technical English.'},
      read: 'LLM Course: Chapter 1.'
    },
    {
      c: {ar: 'مقابلات وعمل', en: 'Interviews and work'},
      t: 'The Scrum Guide',
      url: 'https://scrumguides.org/',
      type: {ar: 'دليل رسمي', en: 'Official guide'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'مصطلحات Sprint وBacklog وRetrospective من مصدرها.', en: 'The terms Sprint, Backlog and Retrospective from the source.'},
      read: {ar: 'اقرأ الدليل على مراحل.', en: 'Read the guide in parts.'}
    },
    {
      c: {ar: 'مقابلات وعمل', en: 'Interviews and work'},
      t: 'Atlassian: Incident postmortems',
      url: 'https://www.atlassian.com/incident-management/postmortem',
      type: {ar: 'دليل', en: 'Guide'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'كيف تكتب تقرير post-mortem من دون لوم.', en: 'How to write a post-mortem report without blame.'},
      read: 'Blameless postmortems.'
    },
    {
      c: {ar: 'مقابلات وعمل', en: 'Interviews and work'},
      t: 'LinkedIn Jobs',
      url: 'https://www.linkedin.com/jobs/',
      type: {ar: 'إعلانات وظائف', en: 'Job ads'},
      lvl: {ar: 'متوسط', en: 'Intermediate'},
      days: [],
      why: {ar: 'إعلانات حقيقية تعلّمك لغة المتطلبات والمهام.', en: 'Real job ads that teach you the language of requirements and responsibilities.'},
      read: {ar: 'اقرأ 3 إعلانات في الأسبوع وحدد الكلمات المتكررة.', en: 'Read 3 job ads a week and note the words that repeat.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'MDN: JavaScript error reference',
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors',
      type: {ar: 'مرجع أخطاء', en: 'Error reference'},
      lvl: {ar: 'مبتدئ → متوسط', en: 'Beginner → intermediate'},
      days: [],
      why: {ar: 'شرح كل رسالة خطأ في JavaScript: معناها وأمثلة وحلها.', en: 'Explains every JavaScript error message: meaning, examples and fix.'},
      read: {ar: 'عندما تظهر لك رسالة في الكونسول ابحث عنها هنا.', en: 'When a message appears in the console, look it up here.'}
    },
    {
      c: {ar: 'تعلم البرمجة', en: 'Learning to code'},
      t: 'MDN: HTTP response status codes',
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status',
      type: {ar: 'مرجع', en: 'Reference'},
      lvl: {ar: 'مبتدئ', en: 'Beginner'},
      days: [],
      why: {ar: 'كل أكواد HTTP ومعناها.', en: 'Every HTTP code and what it means.'},
      read: {ar: 'احفظ 200 و201 و400 و401 و403 و404 و429 و500.', en: 'Memorize 200, 201, 400, 401, 403, 404, 429 and 500.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'Simple English Wikipedia',
      url: 'https://simple.wikipedia.org/',
      type: {ar: 'موسوعة مبسطة', en: 'Simplified encyclopedia'},
      lvl: 'A2 → B1',
      days: [],
      why: {ar: 'ويكيبيديا بكلمات وجمل أبسط. ممتازة للقراءة عن أي موضوع تقني.', en: 'Wikipedia in simpler words and sentences. Great for reading about any tech topic.'},
      read: {ar: 'اقرأ مقال Computer وInternet وProgramming language.', en: 'Read the articles Computer, Internet and Programming language.'}
    },
    {
      c: {ar: 'قراءة', en: 'Reading'},
      t: 'ReadTheory',
      url: 'https://readtheory.org/',
      type: {ar: 'قراءة متكيّفة', en: 'Adaptive reading'},
      lvl: 'A1 → C1',
      days: [],
      why: {ar: 'يختبر مستواك في القراءة ويعطيك نصوصاً تناسبك.', en: 'Tests your reading level and gives you texts that match it.'},
      read: {ar: '3 نصوص في الأسبوع.', en: '3 texts a week.'}
    },
    {
      c: {ar: 'قواميس ونطق', en: 'Dictionaries & pronunciation'},
      t: 'Merriam-Webster Learner’s Dictionary',
      url: 'https://www.learnersdictionary.com/',
      type: {ar: 'قاموس مبسّط', en: 'Simplified dictionary'},
      lvl: 'A2 → B2',
      days: [],
      why: {ar: 'تعريفات بسيطة ونطق مسموع للمتعلمين.', en: 'Simple definitions and audio pronunciation for learners.'},
      read: {ar: 'استخدمه بدل الترجمة المباشرة.', en: 'Use it instead of direct translation.'}
    },
    {
      c: {ar: 'استماع', en: 'Listening'},
      t: 'Software Engineering Daily',
      url: 'https://softwareengineeringdaily.com/',
      type: {ar: 'بودكاست', en: 'Podcast'},
      lvl: {ar: 'متقدم', en: 'Advanced'},
      days: [],
      why: {ar: 'مقابلات يومية مع مهندسين عن أدوات وأنظمة حقيقية.', en: 'Daily interviews with engineers about real tools and systems.'},
      read: {ar: 'حلقة في الأسبوع في موضوع تعرفه.', en: 'One episode a week on a topic you know.'}
    }
  ];

  // ---------- error messages (shown on errors.html) ----------
  var ERRORS = [
    {
      msg: 'NameError: name \'x\' is not defined',
      kw: {ar: 'not defined = غير معرَّف', en: 'not defined = hasn\'t been created'},
      meaning: {ar: 'تستخدم متغيّراً أو اسماً لم تعرّفه بعد.', en: 'You\'re using a variable or name you haven\'t defined yet.'},
      cause: {ar: 'غالباً كتبت الاسم خطأ أو استخدمته قبل أن تنشئه.', en: 'You probably misspelled the name or used it before creating it.'},
      g: 'Python'
    },
    {
      msg: 'SyntaxError: invalid syntax',
      kw: {ar: 'syntax = صياغة', en: 'syntax = how code is written'},
      meaning: {ar: 'هناك خطأ في صياغة الكود نفسه.', en: 'There\'s a mistake in how the code itself is written.'},
      cause: {ar: 'تنقص نقطتان (:) أو قوس، أو كتبت الكود بشكل خاطئ.', en: 'A missing colon (:) or bracket, or the code is written wrong.'},
      g: 'Python'
    },
    {
      msg: 'IndentationError: unexpected indent',
      kw: {ar: 'indent = مسافة بادئة', en: 'indent = space at the start of a line'},
      meaning: {ar: 'المسافة البادئة في بداية السطر خاطئة.', en: 'The spaces at the start of the line are wrong.'},
      cause: {ar: 'خلطت بين المسافات (spaces) والتاب (tab)، أو أضفت مسافة لا تحتاج إليها.', en: 'You mixed spaces and tabs, or added a space you didn\'t need.'},
      g: 'Python'
    },
    {
      msg: 'TypeError: unsupported operand type(s)',
      kw: {ar: 'operand = القيمة التي في العملية', en: 'operand = a value in the operation'},
      meaning: {ar: 'تحاول إجراء عملية بين نوعَي بيانات غير متوافقين.', en: 'You\'re trying to combine two incompatible data types.'},
      cause: {ar: 'مثل أن تجمع نصاً (string) مع رقم (int) من دون تحويل.', en: 'Like adding a string to an int without converting.'},
      g: 'Python'
    },
    {
      msg: 'ValueError: invalid literal for int()',
      kw: {ar: 'literal = القيمة المكتوبة', en: 'literal = the value as written'},
      meaning: {ar: 'القيمة التي تحاول تحويلها إلى رقم ليست رقماً فعلاً.', en: 'The value you\'re converting to a number isn\'t really a number.'},
      cause: {ar: 'استخدمت int() على نص فيه حروف لا أرقام.', en: 'You used int() on text containing letters, not digits.'},
      g: 'Python'
    },
    {
      msg: 'IndexError: list index out of range',
      kw: {ar: 'out of range = خارج الحدود', en: 'out of range = beyond the limits'},
      meaning: {ar: 'تحاول الوصول إلى عنصر برقم فهرس غير موجود.', en: 'You\'re trying to reach an element at an index that doesn\'t exist.'},
      cause: {ar: 'القائمة أقصر من الرقم الذي تحاول الوصول إليه.', en: 'The list is shorter than the index you\'re reaching for.'},
      g: 'Python'
    },
    {
      msg: 'KeyError: \'key\'',
      kw: {ar: 'key = مفتاح', en: 'key = the name of an entry'},
      meaning: {ar: 'هذا المفتاح غير موجود في القاموس.', en: 'This key isn\'t in the dictionary.'},
      cause: {ar: 'كتبت اسم المفتاح خطأ أو لم تضفه إلى القاموس بعد.', en: 'You misspelled the key or haven\'t added it yet.'},
      g: 'Python'
    },
    {
      msg: 'AttributeError: \'NoneType\' object has no attribute \'x\'',
      kw: {ar: 'attribute = خاصية', en: 'attribute = a property'},
      meaning: {ar: 'تحاول استخدام تابع أو خاصية على قيمة None.', en: 'You\'re trying to use a method or property on a None value.'},
      cause: {ar: 'دالة أرجعت None بدل الكائن الذي كنت تتوقعه.', en: 'A function returned None instead of the object you expected.'},
      g: 'Python'
    },
    {
      msg: 'ModuleNotFoundError: No module named \'x\'',
      kw: {ar: 'module = وحدة / مكتبة', en: 'module = a library/unit of code'},
      meaning: {ar: 'هذه الوحدة أو الحزمة غير مثبّتة.', en: 'This module or package isn\'t installed.'},
      cause: {ar: 'نسيت تثبيتها بـ pip install أو كتبت اسمها خطأ.', en: 'You forgot to install it with pip install, or misspelled its name.'},
      g: 'Python'
    },
    {
      msg: 'ZeroDivisionError: division by zero',
      kw: {ar: 'division = قسمة', en: 'division = dividing'},
      meaning: {ar: 'تحاول قسمة رقم على صفر.', en: 'You\'re dividing a number by zero.'},
      cause: {ar: 'قيمة المقام جاءت صفراً على غير ما توقعت.', en: 'The divisor turned out to be zero unexpectedly.'},
      g: 'Python'
    },
    {
      msg: 'FileNotFoundError: [Errno 2] No such file or directory',
      kw: {ar: 'No such = لا يوجد ذلك', en: 'No such = there\'s no such thing'},
      meaning: {ar: 'الملف الذي تحاول فتحه غير موجود في هذا المسار.', en: 'The file you\'re opening doesn\'t exist at that path.'},
      cause: {ar: 'مسار الملف خطأ أو الملف نُقل أو حُذف.', en: 'The path is wrong, or the file was moved or deleted.'},
      g: 'Python'
    },
    {
      msg: 'PermissionError: [Errno 13] Permission denied',
      kw: {ar: 'denied = مرفوض', en: 'denied = refused'},
      meaning: {ar: 'لا توجد صلاحية كافية للتعامل مع الملف.', en: 'You don\'t have enough permission to use the file.'},
      cause: {ar: 'الملف محمي، أو مفتوح في برنامج آخر، أو المجلد يحتاج إلى صلاحيات أعلى.', en: 'The file is protected, open in another program, or the folder needs higher permissions.'},
      g: 'Python'
    },
    {
      msg: 'TypeError: missing 1 required positional argument: \'name\'',
      kw: {ar: 'missing required = ينقص عنصر إجباري', en: 'missing required = a required one is missing'},
      meaning: {ar: 'استدعيت دالة من دون أن ترسل وسيطاً إجبارياً.', en: 'You called a function without passing a required argument.'},
      cause: {ar: 'نسيت إرسال name، أو نسيت self في تعريف تابع داخل class.', en: 'You forgot to pass name, or forgot self when defining a method in a class.'},
      g: 'Python'
    },
    {
      msg: 'UnicodeEncodeError: \'charmap\' codec can\'t encode characters',
      kw: {ar: 'encode = يحوّل إلى ترميز', en: 'encode = convert to an encoding'},
      meaning: {ar: 'الترميز لا يستطيع كتابة حروف معيّنة (مثل العربية).', en: 'The encoding can\'t write certain characters (like Arabic).'},
      cause: {ar: 'تكتب ملفاً على Windows من دون encoding="utf-8".', en: 'You\'re writing a file on Windows without encoding="utf-8".'},
      g: 'Python'
    },
    {
      msg: 'RecursionError: maximum recursion depth exceeded',
      kw: {ar: 'exceeded = تجاوز', en: 'exceeded = went past'},
      meaning: {ar: 'الدالة استدعت نفسها مرات كثيرة جداً.', en: 'The function called itself far too many times.'},
      cause: {ar: 'ينقص شرط توقف (base case) في الـ recursion.', en: 'The recursion is missing a stopping condition (base case).'},
      g: 'Python'
    },
    {
      msg: 'json.decoder.JSONDecodeError: Expecting value: line 1 column 1 (char 0)',
      kw: {ar: 'Expecting value = ينتظر قيمة', en: 'Expecting value = waiting for a value'},
      meaning: {ar: 'ما تقرؤه ليس JSON صالحاً.', en: 'What you\'re reading isn\'t valid JSON.'},
      cause: {ar: 'الرد فارغ أو صفحة HTML بدل JSON. اطبع النص الخام أولاً.', en: 'The response is empty or an HTML page instead of JSON. Print the raw text first.'},
      g: 'Python'
    },
    {
      g: 'JavaScript',
      msg: 'Uncaught TypeError: Cannot read properties of undefined (reading \'x\')',
      kw: {ar: 'undefined = غير معرَّف', en: 'undefined = not defined'},
      meaning: {ar: 'تحاول قراءة خاصية من متغيّر قيمته undefined.', en: 'You are trying to read a property of a variable whose value is undefined.'},
      cause: {ar: 'البيانات لم تصل بعد، أو اسم الحقل خطأ، أو العنصر غير موجود في الصفحة.', en: 'The data hasn\'t arrived yet, the field name is wrong, or the element isn\'t on the page.'},
      fix: {ar: 'اطبع المتغيّر، واستخدم optional chaining: `obj?.x`.', en: 'Print the variable and use optional chaining: `obj?.x`.'}
    },
    {
      g: 'JavaScript',
      msg: 'ReferenceError: x is not defined',
      kw: {ar: 'not defined = غير معرَّف', en: 'not defined = hasn\'t been created'},
      meaning: {ar: 'تستخدم اسم متغيّر أو دالة غير معرَّفة.', en: 'You are using a variable or function name that isn\'t defined.'},
      cause: {ar: 'خطأ إملائي، أو المتغيّر معرَّف في scope آخر، أو السكربت لم يُحمَّل.', en: 'A typo, the variable is defined in another scope, or the script didn\'t load.'},
      fix: {ar: 'راجع الاسم وحروفه الكبيرة والصغيرة، وتأكد أنه معرَّف قبل أن تستخدمه.', en: 'Check the name and its capital letters, and make sure it is defined before you use it.'}
    },
    {
      g: 'JavaScript',
      msg: 'TypeError: x is not a function',
      kw: {ar: 'is not a function = ليس دالة', en: 'is not a function = not a function'},
      meaning: {ar: 'تستدعي شيئاً كأنه دالة وهو ليس دالة.', en: 'You are calling something as a function but it isn\'t one.'},
      cause: {ar: 'اسم الدالة خطأ، أو القيمة array أو object، أو نسيت import.', en: 'The function name is wrong, the value is an array or object, or an import is missing.'},
      fix: {ar: 'اطبع `typeof x` وانظر إلى نوعه.', en: 'Print `typeof x` and check its type.'}
    },
    {
      g: 'JavaScript',
      msg: 'SyntaxError: Unexpected token \'}\'',
      kw: {ar: 'Unexpected token = رمز غير متوقع', en: 'Unexpected token = a symbol that wasn\'t expected'},
      meaning: {ar: 'هناك رمز في مكان خاطئ في الكود.', en: 'There is a symbol in the wrong place in the code.'},
      cause: {ar: 'قوس ناقص أو زائد، أو فاصلة ناقصة.', en: 'A missing or extra bracket, or a missing comma.'},
      fix: {ar: 'اذهب إلى السطر المذكور وابحث عن القوس الذي قبله.', en: 'Go to the line mentioned and look for the bracket before it.'}
    },
    {
      g: 'JavaScript',
      msg: 'SyntaxError: Unexpected end of JSON input',
      kw: {ar: 'end of input = آخر المدخلات', en: 'end of input = the end of the input'},
      meaning: {ar: 'تحاول تحويل نص فارغ أو ناقص إلى JSON.', en: 'You are trying to parse an empty or cut-off string as JSON.'},
      cause: {ar: 'الرد من السيرفر فارغ أو انقطع.', en: 'The server\'s response is empty or was cut off.'},
      fix: {ar: 'اطبع النص الخام قبل `JSON.parse`.', en: 'Print the raw text before `JSON.parse`.'}
    },
    {
      g: 'JavaScript',
      msg: 'RangeError: Maximum call stack size exceeded',
      kw: {ar: 'call stack = سجل الاستدعاءات', en: 'call stack = the record of function calls'},
      meaning: {ar: 'دالة تنادي نفسها دون نهاية.', en: 'A function calls itself without end.'},
      cause: {ar: 'recursion من دون شرط توقف، أو دالتان تستدعي كل منهما الأخرى.', en: 'Recursion without a stop condition, or two functions calling each other.'},
      fix: {ar: 'أضف base case أو غيّر المنطق.', en: 'Add a base case or change the logic.'}
    },
    {
      g: 'JavaScript',
      msg: 'Access to fetch at \'…\' has been blocked by CORS policy',
      kw: {ar: 'blocked = مُنع', en: 'blocked = stopped'},
      meaning: {ar: 'المتصفح منع صفحتك من قراءة رد من دومين آخر.', en: 'The browser stopped your page from reading a response from another domain.'},
      cause: {ar: 'السيرفر لا يرسل header اسمه Access-Control-Allow-Origin لموقعك.', en: 'The server doesn\'t send an Access-Control-Allow-Origin header for your site.'},
      fix: {ar: 'اضبط CORS على السيرفر، أو أرسل الطلب من الـ backend.', en: 'Set up CORS on the server, or send the request from the backend.'}
    },
    {
      g: 'JavaScript',
      msg: 'TypeError: Failed to fetch',
      kw: {ar: 'Failed = فشل', en: 'Failed = did not succeed'},
      meaning: {ar: 'الطلب لم يصل إلى السيرفر أصلاً.', en: 'The request never reached the server.'},
      cause: {ar: 'لا يوجد إنترنت، أو الرابط خطأ، أو CORS، أو السيرفر متعطل.', en: 'No internet, a wrong URL, CORS, or the server is down.'},
      fix: {ar: 'افتح تبويب Network في DevTools وانظر إلى الطلب.', en: 'Open the Network tab in DevTools and look at the request.'}
    },
    {
      g: 'Git',
      msg: 'fatal: not a git repository (or any of the parent directories): .git',
      kw: {ar: 'fatal = خطأ أوقف التنفيذ', en: 'fatal = an error that stopped the command'},
      meaning: {ar: 'أنت لست داخل مجلد فيه Git.', en: 'You are not inside a folder that uses Git.'},
      cause: {ar: 'فتحت Terminal في مجلد خاطئ، أو لم تنفّذ git init بعد.', en: 'The terminal is open in the wrong folder, or you haven\'t run git init yet.'},
      fix: {ar: 'اذهب إلى المجلد الصحيح بـ `cd` أو نفّذ `git init`.', en: 'Go to the right folder with `cd`, or run `git init`.'}
    },
    {
      g: 'Git',
      msg: '! [rejected] main -> main (fetch first)\nerror: failed to push some refs',
      kw: {ar: 'rejected = رُفض', en: 'rejected = refused'},
      meaning: {ar: 'الـ repo على GitHub فيه commits ليست عندك.', en: 'The repo on GitHub has commits you don\'t have.'},
      cause: {ar: 'شخص آخر (أو أنت من جهاز آخر) رفع تعديلات.', en: 'Someone else (or you from another machine) pushed changes.'},
      fix: {ar: 'نفّذ `git pull` أولاً، وأصلح أي تعارض، ثم `git push`.', en: 'Run `git pull` first, fix any conflicts, then `git push`.'}
    },
    {
      g: 'Git',
      msg: 'CONFLICT (content): Merge conflict in app.py',
      kw: {ar: 'conflict = تعارض', en: 'conflict = a clash'},
      meaning: {ar: 'السطور نفسها عُدّلت في فرعين.', en: 'The same lines were changed on two branches.'},
      cause: {ar: 'أنت وشخص آخر غيّرتما الجزء نفسه.', en: 'You and someone else changed the same part.'},
      fix: {ar: 'اختر الكود الصحيح بين <<<<<<< و>>>>>>>، ثم add وcommit.', en: 'Keep the right code between <<<<<<< and >>>>>>>, then add and commit.'}
    },
    {
      g: 'Git',
      msg: 'Your branch is behind \'origin/main\' by 3 commits',
      kw: {ar: 'behind = متأخر', en: 'behind = out of date'},
      meaning: {ar: 'النسخة التي عندك أقدم من التي على السيرفر.', en: 'Your copy is older than the one on the server.'},
      cause: {ar: 'هناك تعديلات جديدة رُفعت.', en: 'New changes were pushed.'},
      fix: '`git pull`.'
    },
    {
      g: 'Git',
      msg: 'Permission denied (publickey)',
      kw: {ar: 'publickey = المفتاح العام', en: 'publickey = the public key'},
      meaning: {ar: 'GitHub لا يستطيع التحقق منك بمفتاح SSH.', en: 'GitHub can\'t verify you with an SSH key.'},
      cause: {ar: 'لا يوجد مفتاح SSH مضاف إلى حسابك، أو تستخدم مفتاحاً خاطئاً.', en: 'No SSH key is added to your account, or you\'re using the wrong key.'},
      fix: {ar: 'أضف مفتاح SSH في إعدادات GitHub، أو استخدم رابط HTTPS.', en: 'Add an SSH key in your GitHub settings, or use the HTTPS URL.'}
    },
    {
      g: 'Git',
      msg: 'You are in \'detached HEAD\' state',
      kw: {ar: 'detached = منفصل', en: 'detached = separated'},
      meaning: {ar: 'أنت على commit معيّن لا على فرع.', en: 'You are on a specific commit, not on a branch.'},
      cause: {ar: 'نفّذت checkout لـ commit أو tag.', en: 'You checked out a commit or a tag.'},
      fix: {ar: 'إذا كنت ستعدّل، فأنشئ فرعاً: `git switch -c new-branch`.', en: 'If you\'re going to make changes, create a branch: `git switch -c new-branch`.'}
    },
    {
      g: 'Git',
      msg: 'error: Your local changes to the following files would be overwritten by merge',
      kw: {ar: 'overwritten = سيُكتب فوقه', en: 'overwritten = replaced'},
      meaning: {ar: 'عندك تعديلات ستضيع إذا نفّذت pull.', en: 'You have changes that will be lost if you pull.'},
      cause: {ar: 'عدّلت ملفات ولم تنشئ لها commit.', en: 'You edited files and didn\'t commit them.'},
      fix: {ar: 'أنشئ commit أو نفّذ `git stash` أولاً.', en: 'Commit or run `git stash` first.'}
    },
    {
      g: 'HTTP',
      msg: '400 Bad Request',
      kw: {ar: 'Bad = خاطئ', en: 'Bad = wrong'},
      meaning: {ar: 'الطلب نفسه فيه مشكلة.', en: 'The request itself has a problem.'},
      cause: {ar: 'JSON خاطئ، أو حقل ناقص، أو نوع بيانات خاطئ.', en: 'Invalid JSON, a missing field, or the wrong data type.'},
      fix: {ar: 'اقرأ رسالة الخطأ في الرد وقارن الطلب بالتوثيق.', en: 'Read the error message in the response and compare your request with the docs.'}
    },
    {
      g: 'HTTP',
      msg: '401 Unauthorized',
      kw: {ar: 'Unauthorized = لم يتم التحقق منك', en: 'Unauthorized = not authenticated'},
      meaning: {ar: 'السيرفر لا يعرف من أنت.', en: 'The server doesn\'t know who you are.'},
      cause: {ar: 'لا يوجد token، أو الـ token خطأ أو منتهي.', en: 'No token, or the token is wrong or expired.'},
      fix: {ar: 'راجع الـ Authorization header وجدّد الـ token.', en: 'Check the Authorization header and renew the token.'}
    },
    {
      g: 'HTTP',
      msg: '403 Forbidden',
      kw: {ar: 'Forbidden = ممنوع', en: 'Forbidden = not allowed'},
      meaning: {ar: 'السيرفر يعرف من أنت، لكن ليست لديك صلاحية.', en: 'The server knows who you are, but you don\'t have permission.'},
      cause: {ar: 'صلاحيات الحساب أو المفتاح ناقصة.', en: 'The account or key is missing permissions.'},
      fix: {ar: 'زِد الصلاحيات (scopes) أو استخدم حساباً آخر.', en: 'Add the permissions (scopes) or use another account.'}
    },
    {
      g: 'HTTP',
      msg: '404 Not Found',
      kw: {ar: 'Not Found = غير موجود', en: 'Not Found = doesn\'t exist'},
      meaning: {ar: 'الرابط أو العنصر غير موجود.', en: 'The URL or the item doesn\'t exist.'},
      cause: {ar: 'رابط خاطئ، أو ID غير موجود، أو الـ endpoint تغيّر.', en: 'A wrong URL, an ID that doesn\'t exist, or the endpoint changed.'},
      fix: {ar: 'راجع الرابط والـ ID في التوثيق.', en: 'Check the URL and the ID in the docs.'}
    },
    {
      g: 'HTTP',
      msg: '405 Method Not Allowed',
      kw: {ar: 'Method = نوع الطلب', en: 'Method = the request type'},
      meaning: {ar: 'الـ endpoint لا يقبل هذا النوع من الطلبات.', en: 'The endpoint doesn\'t accept this request type.'},
      cause: {ar: 'أرسلت GET بدل POST مثلاً.', en: 'For example, you sent GET instead of POST.'},
      fix: {ar: 'غيّر الـ HTTP method.', en: 'Change the HTTP method.'}
    },
    {
      g: 'HTTP',
      msg: '409 Conflict',
      kw: {ar: 'Conflict = تعارض', en: 'Conflict = a clash'},
      meaning: {ar: 'الطلب يتعارض مع حالة البيانات الحالية.', en: 'The request conflicts with the current state of the data.'},
      cause: {ar: 'العنصر موجود من قبل، أو شخص عدّله في الوقت نفسه.', en: 'The item already exists, or someone changed it at the same time.'},
      fix: {ar: 'اقرأ الحالة الحالية ثم حاول مرة أخرى.', en: 'Read the current state, then try again.'}
    },
    {
      g: 'HTTP',
      msg: '422 Unprocessable Content',
      kw: {ar: 'Unprocessable = غير قابل للمعالجة', en: 'Unprocessable = can\'t be processed'},
      meaning: {ar: 'الصيغة صحيحة، لكن البيانات نفسها غير مقبولة.', en: 'The format is right, but the data itself isn\'t accepted.'},
      cause: {ar: 'إيميل غير صالح، أو قيمة خارج المسموح.', en: 'An invalid email, or a value outside the allowed range.'},
      fix: {ar: 'اقرأ قائمة الأخطاء في الرد وأصلح الحقول.', en: 'Read the list of errors in the response and fix the fields.'}
    },
    {
      g: 'HTTP',
      msg: '429 Too Many Requests',
      kw: {ar: 'Too Many = كثير جداً', en: 'Too Many = far too many'},
      meaning: {ar: 'تجاوزت الحد المسموح من الطلبات.', en: 'You went over the allowed number of requests.'},
      cause: 'rate limit.',
      fix: {ar: 'انتظر المدة التي في Retry-After، وقلّل الطلبات أو استخدم batch.', en: 'Wait for the time in Retry-After, and send fewer requests or use batching.'}
    },
    {
      g: 'HTTP',
      msg: '500 Internal Server Error',
      kw: {ar: 'Internal = داخلي', en: 'Internal = inside'},
      meaning: {ar: 'حدث خطأ داخل السيرفر.', en: 'An error happened inside the server.'},
      cause: {ar: 'غالباً bug في السيرفر نفسه لا في طلبك.', en: 'Usually a bug in the server itself, not in your request.'},
      fix: {ar: 'جرّب مرة أخرى، وإذا استمر فأبلغ صاحب الـ API ومعك الوقت والطلب.', en: 'Try again; if it continues, report it to the API owner with the time and the request.'}
    },
    {
      g: 'HTTP',
      msg: '502 Bad Gateway',
      kw: {ar: 'Gateway = وسيط', en: 'Gateway = a middleman'},
      meaning: {ar: 'السيرفر الوسيط وصله رد خاطئ من السيرفر الذي خلفه.', en: 'The proxy server got a bad response from the server behind it.'},
      cause: {ar: 'الخدمة الأساسية متعطلة أو تعيد التشغيل.', en: 'The main service is down or restarting.'},
      fix: {ar: 'انتظر قليلاً وجرّب مرة أخرى.', en: 'Wait a little and try again.'}
    },
    {
      g: 'HTTP',
      msg: '503 Service Unavailable',
      kw: {ar: 'Unavailable = غير متاح', en: 'Unavailable = not available'},
      meaning: {ar: 'الخدمة غير متاحة مؤقتاً.', en: 'The service is temporarily unavailable.'},
      cause: {ar: 'صيانة أو ضغط عالي.', en: 'Maintenance or heavy load.'},
      fix: {ar: 'جرّب لاحقاً، وانظر إلى صفحة الـ status الخاصة بالخدمة.', en: 'Try later, and check the service\'s status page.'}
    },
    {
      g: 'HTTP',
      msg: '504 Gateway Timeout',
      kw: {ar: 'Timeout = انتهى الوقت', en: 'Timeout = time ran out'},
      meaning: {ar: 'الوسيط انتظر رداً ولم يصل في الوقت المحدد.', en: 'The proxy waited for a response that didn\'t arrive in time.'},
      cause: {ar: 'العملية ثقيلة أو السيرفر بطيء.', en: 'The operation is heavy or the server is slow.'},
      fix: {ar: 'قلّل حجم الطلب أو زِد الـ timeout.', en: 'Make the request smaller or increase the timeout.'}
    },
    {
      g: 'Terminal',
      msg: '\'python\' is not recognized as an internal or external command',
      kw: {ar: 'not recognized = غير متعرَّف عليه', en: 'not recognized = unknown'},
      meaning: {ar: 'النظام لا يجد هذا البرنامج (على Linux وMac: command not found).', en: 'The system can\'t find this program (on Linux and Mac: command not found).'},
      cause: {ar: 'البرنامج غير مثبّت أو غير موجود في PATH.', en: 'The program isn\'t installed or isn\'t in PATH.'},
      fix: {ar: 'ثبّته، أو أضف مكانه إلى PATH، أو جرّب `py` أو `python3`.', en: 'Install it, add its folder to PATH, or try `py` or `python3`.'}
    },
    {
      g: 'Terminal',
      msg: 'Error: listen EADDRINUSE: address already in use :::3000',
      kw: {ar: 'already in use = مستخدم بالفعل', en: 'already in use = taken'},
      meaning: {ar: 'البورت 3000 عليه برنامج آخر يعمل.', en: 'Another program is running on port 3000.'},
      cause: {ar: 'نسخة قديمة من السيرفر ما زالت تعمل.', en: 'An old copy of the server is still running.'},
      fix: {ar: 'أغلق البرنامج الآخر أو غيّر البورت.', en: 'Close the other program or change the port.'}
    },
    {
      g: 'Terminal',
      msg: 'connect ECONNREFUSED 127.0.0.1:5432',
      kw: {ar: 'REFUSED = مرفوض', en: 'REFUSED = rejected'},
      meaning: {ar: 'لا شيء يرد على هذا العنوان والبورت.', en: 'Nothing is answering at this address and port.'},
      cause: {ar: 'قاعدة البيانات أو السيرفر لا يعمل.', en: 'The database or server isn\'t running.'},
      fix: {ar: 'شغّل الخدمة وتأكد من البورت.', en: 'Start the service and check the port.'}
    },
    {
      g: 'Terminal',
      msg: 'npm ERR! code ENOENT',
      kw: {ar: 'ENOENT = لا يوجد ملف أو مجلد بهذا الاسم', en: 'ENOENT = no file or folder with that name'},
      meaning: {ar: 'npm لا يجد ملفاً يحتاج إليه (غالباً package.json).', en: 'npm can\'t find a file it needs (usually package.json).'},
      cause: {ar: 'أنت في مجلد خاطئ.', en: 'You are in the wrong folder.'},
      fix: {ar: 'اذهب إلى مجلد المشروع الذي فيه package.json.', en: 'Go to the project folder that has package.json.'}
    },
    {
      g: 'Terminal',
      msg: 'ERROR: Could not find a version that satisfies the requirement xyz',
      kw: {ar: 'satisfies = يحقق / يطابق', en: 'satisfies = matches'},
      meaning: {ar: 'pip لا يجد الحزمة بهذا الاسم أو الإصدار.', en: 'pip can\'t find a package with that name or version.'},
      cause: {ar: 'اسم الحزمة خطأ، أو أنها غير متاحة لإصدار Python الخاص بك.', en: 'The package name is wrong, or it isn\'t available for your Python version.'},
      fix: {ar: 'راجع الاسم على pypi.org، وإصدار Python.', en: 'Check the name on pypi.org and your Python version.'}
    },
    {
      g: 'Terminal',
      msg: 'error: externally-managed-environment',
      kw: {ar: 'externally-managed = يديره النظام', en: 'externally-managed = managed by the system'},
      meaning: {ar: 'النظام لا يريدك أن تثبّت حزماً على Python الخاص به مباشرة.', en: 'The system doesn\'t want you to install packages into its own Python directly.'},
      cause: {ar: 'توزيعات Linux الجديدة وHomebrew تحمي Python الخاص بها.', en: 'New Linux distributions and Homebrew protect their Python.'},
      fix: {ar: 'أنشئ virtual environment: `python -m venv .venv`.', en: 'Create a virtual environment: `python -m venv .venv`.'}
    }
  ];

  return {VOCAB: VOCAB, READINGS: READINGS, PHRASES: PHRASES, GRAMMAR: GRAMMAR, GRAMMAR_QUIZ: GRAMMAR_QUIZ, EXTRA_QUIZ: EXTRA_QUIZ, REFS: REFS, LIBRARY: LIBRARY, ERRORS: ERRORS};
})();
