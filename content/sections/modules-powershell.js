// modules.html: PowerShell for a Windows desk, and how to choose an automation tool (type «module»,
// assets/js/modules.js). The examples ran in PowerShell 7; every `out` is what the example printed.
(function(){
var R = String.raw;
function T(ar, en){ return { ar: ar, en: en }; }
function C(t, body, ex){ var o = { t: T(t[0], t[1]), body: T(body[0], body[1]) }; if(ex) o.ex = ex; return o; }
function K(q, a, ex){ var o = { q: T(q[0], q[1]) }; if(a) o.a = T(a[0], a[1]); if(ex) o.ex = ex; return o; }
function Q(q, o, a, why){ return { q: T(q[0], q[1]), o: o.map(function(x){ return Array.isArray(x) ? T(x[0], x[1]) : x; }), a: a, why: T(why[0], why[1]) }; }
// A folder of its own for each example that writes files; it is deleted at the end.
function tmp(code){ return '$dir = New-Item -ItemType Directory (Join-Path ([IO.Path]::GetTempPath()) ([guid]::NewGuid()))\ntry {\n' + code.replace(/^(?=.)/gm, '  ') + '\n} finally { Remove-Item $dir -Recurse }'; }

SECTIONS.add({
  page: 'modules', id: 'powershell', order: 9, kind: 'ls', type: 'module',
  title: T('PowerShell: أتمتة جهاز Windows', 'PowerShell: automating a Windows PC'),
  nav: T('PowerShell', 'PowerShell'),
  desc: T('الأداة الموجودة أصلاً على كل جهاز Windows: ملفات ومجلدات وجداول CSV وواجهات API ومهام ليلية، دون تثبيت شيء. وفي النهاية جدول يساعدك على الاختيار بينها وبين Excel و Python و n8n.',
    'The tool that every Windows PC already has: files, folders, CSV tables, APIs and night jobs, with nothing to install. At the end, a table helps you choose between it, Excel, Python and n8n.'),
  items: [
    C(['الأشياء تنتقل، لا النص', 'Things travel, not text'],
      ['في أغلب نوافذ الأوامر يخرج من كل أمر **نص**، فتقصّه أنت بالمسافات والأعمدة. أما في PowerShell فيخرج من الأمر **كائن** له خصائص بأسماء: `Name` و `Length` و `LastWriteTime`. والعلامة `|` تسلّم الكائن نفسه للأمر التالي. والجدول الذي تراه على الشاشة يُرسَم في آخر لحظة فقط.\n\nلذلك أوامر `Format-Table` و `Format-List` **آخر خطوة، وللعين فقط**. إذا وضعتها في الوسط استلم الأمر التالي تعليمات رسم، لا بيانات، كما في السطر الثاني من المثال.\n\nعلى جهازك نسختان مختلفتان:\n\n| البرنامج | النسخة | متى؟ |\n|---|---|---|\n| `powershell.exe` | 5.1، تأتي مع Windows | جهاز شركة لا تستطيع تثبيت شيء عليه، أو وحدة قديمة |\n| `pwsh.exe` | 7، تثبّتها أنت | كل شيء جديد |',
       'In most command windows each command gives out **text**, and you cut it by spaces and columns. In PowerShell a command gives out an **object** with named properties: `Name`, `Length`, `LastWriteTime`. The `|` sign hands that same object to the next command. The table on your screen is drawn only at the very end.\n\nSo `Format-Table` and `Format-List` are **the last step, for the eyes only**. Put one in the middle and the next command receives drawing instructions instead of data, as the second line of the example shows.\n\nThere are two different versions:\n\n| Program | Version | When? |\n|---|---|---|\n| `powershell.exe` | 5.1, comes with Windows | a company PC where you cannot install anything, or an old module |\n| `pwsh.exe` | 7, you install it | everything new |'],
      [{ run: 'pwsh', code: R`$invoices = @(
  [pscustomobject]@{ no = 1; total = 90 }
  [pscustomobject]@{ no = 2; total = 150 }
  [pscustomobject]@{ no = 3; total = 320 }
)
"filter the data:    " + @($invoices | Where-Object total -gt 100).Count
"filter the drawing: " + @($invoices | Format-Table | Where-Object total -gt 100).Count`, out: 'filter the data:    2\nfilter the drawing: 0' }]),
    C(['اسأل الأداة نفسها', 'Ask the tool itself'],
      ['لا تحفظ الأوامر. الأسماء كلها **فعل-اسم** (`Get-ChildItem`، `Rename-Item`)، وثلاثة أوامر تجيب عن كل سؤال:\n\n| السؤال | الأمر |\n|---|---|\n| ما الأوامر التي تتعامل مع كذا؟ | `Get-Command -Noun Csv` |\n| كيف أستخدم هذا الأمر؟ | `Get-Help Import-Csv -Examples` |\n| ماذا يوجد داخل هذه النتيجة؟ | `... \\| Get-Member` |\n\nوالفعل يخبرك بالخطر: `Get` يقرأ فقط، أما `Set` و `Move` و `Rename` و `Remove` فتغيّر، وتستحق تجربة قبل التنفيذ.',
       'Do not memorise commands. Every name is **verb-noun** (`Get-ChildItem`, `Rename-Item`), and three commands answer every question:\n\n| The question | The command |\n|---|---|\n| which commands deal with this? | `Get-Command -Noun Csv` |\n| how do I use this command? | `Get-Help Import-Csv -Examples` |\n| what is inside this result? | `... \\| Get-Member` |\n\nThe verb also tells you the danger: `Get` only reads, while `Set`, `Move`, `Rename` and `Remove` change things and deserve a rehearsal.'],
      [{ run: 'pwsh', code: R`Get-Command -Noun Csv | Sort-Object Name | ForEach-Object Name

'--- inside one row:'
$row = 'id,name
7,Mona' | ConvertFrom-Csv
$row | Get-Member -MemberType NoteProperty | ForEach-Object Definition`, out: 'ConvertFrom-Csv\nConvertTo-Csv\nExport-Csv\nImport-Csv\n--- inside one row:\nstring id=7\nstring name=Mona' }]),
    C(['صفِّ، ثم اجمع، ثم رتّب', 'Filter, then group, then sort'],
      ['أغلب تقارير المكتب هي هذه السلسلة: احتفظ بالصفوف (`Where-Object`)، اجعلها أكواماً (`Group-Object`)، احسب (`Measure-Object`)، رتّب (`Sort-Object`)، واختر الأعمدة (`Select-Object`).\n\n- **صفِّ في أبعد نقطة إلى اليسار.** `Get-ChildItem -Filter *.pdf` أسرع من إحضار كل الملفات ثم تصفيتها.\n- داخل `{ }` الاسم `$_` هو العنصر الحالي.\n- إذا احتجت إلى القيم وحدها دون اسم العمود، استخدم `Select-Object -ExpandProperty name`.\n- لا تجمع ولا ترتّب ولا تزيل التكرار بحلقة تكتبها بنفسك: هذه الأوامر تفعل ذلك.',
       'Most office reports are this chain: keep rows (`Where-Object`), make piles (`Group-Object`), calculate (`Measure-Object`), put in order (`Sort-Object`), and choose columns (`Select-Object`).\n\n- **Filter as far to the left as you can.** `Get-ChildItem -Filter *.pdf` is faster than fetching every file and filtering afterwards.\n- Inside `{ }` the name `$_` is the current item.\n- When you need bare values without the column name, use `Select-Object -ExpandProperty name`.\n- Do not write your own loop to sum, sort or remove duplicates: these commands do it.'],
      [{ run: 'pwsh', code: R`$rows = 'name,dept,amount
Mona,hr,100
Omar,it,220.5
Sara,hr,50
Ali,it,100
Huda,sales,75' | ConvertFrom-Csv

$rows |
  Group-Object dept |
  ForEach-Object {
    [pscustomobject]@{
      dept   = $_.Name
      people = $_.Count
      total  = ($_.Group | Measure-Object amount -Sum).Sum
    }
  } |
  Sort-Object total -Descending |
  ForEach-Object { "$($_.dept): total $($_.total), rows $($_.people)" }`, out: 'it: total 320.5, rows 2\nhr: total 150, rows 2\nsales: total 75, rows 1' }]),
    C(['علامات الاقتباس، والنص الحرفي والنمط', 'Quotes, plain text and patterns'],
      ['- `\'...\'` نص كما هو. `"..."` تُملأ فيه المتغيرات.\n- خاصية داخل النص تحتاج إلى قوسين: `"$($file.Name)"`. دونهما يطبع الكائن كله ثم كلمة `.Name`، كما في السطر 2.\n- `.Replace(\'.\', \'_\')` يستبدل النص حرفياً. أما `-replace` و `-match` و `-split` فتقرأ **نمطاً** (regex)، والنقطة في النمط تعني «أي حرف»، كما في السطر 5.\n\n**القاعدة:** اقتباس مفرد ما لم تحتج إلى متغير، والدالة `.Replace` للنص، و `-replace` للنمط.',
       '- `\'...\'` is text exactly as written. `"..."` fills variables in.\n- A property inside text needs brackets: `"$($file.Name)"`. Without them you get the whole object followed by the word `.Name`, as in line 2.\n- `.Replace(\'.\', \'_\')` replaces plain text. `-replace`, `-match` and `-split` read a **pattern** (regex), and a dot in a pattern means «any character», as in line 5.\n\n**The rule:** single quotes unless you need a variable; the `.Replace` method for text, the `-replace` operator for a pattern.'],
      [{ run: 'pwsh', code: R`$file = [pscustomobject]@{ Name = 'report.v1.txt' }

'1  $file.Name'
"2  $file.Name"
"3  $($file.Name)"
'4  ' + $file.Name.Replace('.', '_')
'5  ' + ($file.Name -replace '.', '_')
'6  ' + ($file.Name -replace '\.', '_')`, out: '1  $file.Name\n2  @{Name=report.v1.txt}.Name\n3  report.v1.txt\n4  report_v1_txt\n5  _____________\n6  report_v1_txt' }]),
    C(['الطرف الأيسر يقرّر النوع', 'The left side decides the type'],
      ['كل ما يأتي من ملف CSV **نص**، حتى الأرقام. وعند الجمع أو المقارنة ينظر PowerShell إلى الطرف الأيسر، ويحوّل الأيمن إلى نوعه. فالنص `\'10\'` أصغر من 9، والترتيب يضع 100 قبل 9.\n\n**القاعدة:** حوّل عند الباب، أي فور القراءة: `[int]` للعدد، و `[decimal]` للمبالغ، و `[datetime]::ParseExact` للتاريخ مع ذكر شكله. و PowerShell يستخدم `-eq` و `-gt` و `-lt`، لأن العلامة `>` عنده تعني «اكتب في ملف».',
       'Everything that comes from a CSV file is **text**, even the numbers. When you add or compare, PowerShell looks at the left side and turns the right side into that type. So the text `\'10\'` is less than 9, and sorting puts 100 before 9.\n\n**The rule:** convert at the door, as soon as you read: `[int]` for a count, `[decimal]` for money, and `[datetime]::ParseExact` for a date, with its shape written out. PowerShell uses `-eq`, `-gt` and `-lt`, because the `>` sign means «write to a file».'],
      [{ run: 'pwsh', code: R`'10' + 5
5 + '10'
'10' -gt 9
[int]'10' -gt 9

$rows = 'item,qty
a,9
b,10
c,100' | ConvertFrom-Csv
'as text:    ' + (($rows | Sort-Object qty).qty -join ' ')
'as numbers: ' + (($rows | Sort-Object { [int]$_.qty }).qty -join ' ')`, out: '105\n15\nFalse\nTrue\nas text:    10 100 9\nas numbers: 9 10 100' }]),
    C(['ما الذي تغيّر بين كشفين؟', 'What changed between two lists?'],
      ['ثلاثة أوعية تكفيك: `@( )` لقائمة مرتبة، و `@{ }` عندما تبحث بمفتاح، و `[pscustomobject]@{ }` لصف سيصبح CSV أو JSON.\n\nالمثال من أكثر المهام طلباً: كشف موظفين أمس وكشف اليوم، فمن أضيف ومن خرج ومن انتقل؟ نبني القاموس مرة واحدة برقم الموظف، ثم نمرّ على الكشف الجديد. وما بقي في القاموس في النهاية هو من خرج.\n\nوإذا كانت النتيجة قد تكون صفراً أو عنصراً واحداً، فلفّها في `@( )` لتبقى قائمة. ولا تكبّر قائمة طويلة بـ `+=`، لأنها تُنسخ كلها في كل مرة؛ اكتب `$list = foreach (...) { ... }`.',
       'Three containers are enough: `@( )` for a list in order, `@{ }` when you look up by a key, and `[pscustomobject]@{ }` for a row that will become CSV or JSON.\n\nThe example is a very common request: yesterday’s staff list and today’s, so who joined, who left and who moved? We build the hashtable once, by staff number, then go through the new list. Whatever is still in the hashtable at the end has left.\n\nWhen a result may hold zero items or one, wrap it in `@( )` so that it stays a list. And do not grow a long list with `+=`, because the whole list is copied each time; write `$list = foreach (...) { ... }`.'],
      [{ run: 'pwsh', code: R`$old = 'id,name,dept
1,Mona,hr
2,Omar,it
3,Sara,it' | ConvertFrom-Csv
$new = 'id,name,dept
1,Mona,hr
2,Omar,sales
4,Huda,hr' | ConvertFrom-Csv

$byId = @{}
foreach ($r in $old) { $byId[$r.id] = $r }

foreach ($r in $new) {
  $was = $byId[$r.id]
  if (-not $was)                  { "joined: $($r.name)" }
  elseif ($was.dept -ne $r.dept)  { "moved:  $($r.name), $($was.dept) -> $($r.dept)" }
  $byId.Remove($r.id)
}
foreach ($r in $byId.Values)      { "left:   $($r.name)" }`, out: 'moved:  Omar, it -> sales\njoined: Huda\nleft:   Sara' }]),
    C(['العربية في الملفات: أين تضيع؟', 'Arabic in files: where is it lost?'],
      ['الملف النصي لا يذكر بأي ترميز كُتب. وإذا حُفظت العربية بترميز لا يعرفها تحوّلت إلى `????` **ولا يمكن استرجاعها**، لأن الحروف نفسها لم تعد في الملف.\n\n| الأمر، دون `-Encoding` | في 5.1 | في 7 |\n|---|---|---|\n| `Export-Csv` | ASCII: **تضيع العربية** | UTF-8 |\n| `Out-File` و `>` | UTF-16 | UTF-8 |\n| `-Encoding utf8` | UTF-8 مع BOM | UTF-8 دون BOM |\n\n**القاعدة:** اكتب `-Encoding` في كل قراءة وكل كتابة. وللملف الذي سيفتحه شخص بنقرتين في Excel استخدم `utf8BOM` في 7 (و `utf8` في 5.1)، لأن العلامة الصغيرة في أوله (BOM) هي ما يخبر Excel بالترميز. وللملف الذي يقرؤه برنامج: UTF-8 دون BOM.',
       'A text file does not say which encoding wrote it. If Arabic is saved in an encoding that does not know it, it becomes `????` and **cannot be brought back**, because the letters themselves are no longer in the file.\n\n| The command, without `-Encoding` | in 5.1 | in 7 |\n|---|---|---|\n| `Export-Csv` | ASCII: **Arabic is lost** | UTF-8 |\n| `Out-File` and `>` | UTF-16 | UTF-8 |\n| `-Encoding utf8` | UTF-8 with a BOM | UTF-8 without a BOM |\n\n**The rule:** write `-Encoding` on every read and every write. For a file that a person will double-click in Excel use `utf8BOM` in 7 (`utf8` in 5.1), because that small mark at the start (the BOM) is what tells Excel the encoding. For a file that a program reads: UTF-8 without a BOM.'],
      [{ run: 'pwsh', code: tmp(R`$f = Join-Path $dir 'word.txt'
$word = 'مكتب'

Set-Content $f $word -Encoding ascii
"ascii:   $(Get-Content $f)"

Set-Content $f $word -Encoding utf8
"utf8:    same word? $((Get-Content $f -Encoding utf8) -eq $word)"

Set-Content $f $word -Encoding utf8BOM
"utf8BOM: first bytes $((Get-Content $f -AsByteStream -TotalCount 3) -join ' ')"`), out: 'ascii:   ????\nutf8:    same word? True\nutf8BOM: first bytes 239 187 191' }]),
    C(['JSON: لا تنسَ العمق', 'JSON: do not forget the depth'],
      ['CSV للصفوف المسطّحة التي سيفتحها شخص، و JSON للبيانات المتداخلة أو لبرنامج آخر.\n\nوالفخ هنا: `ConvertTo-Json` ينزل **مستويين فقط** إن لم تحدد العمق، وما تحت ذلك يصبح اسم نوع بلا بيانات. نسخة 7 تعرض تحذيراً، ونسخة 5.1 لا تقول شيئاً. فاكتب `-Depth` دائماً، وعند القراءة استخدم `Get-Content -Raw` ليصل الملف قطعة واحدة.',
       'CSV is for flat rows that a person will open; JSON is for nested data or for another program.\n\nThe trap: `ConvertTo-Json` goes only **two levels** deep unless you say otherwise, and anything below becomes a type name with no data. Version 7 shows a warning; version 5.1 says nothing. So always write `-Depth`, and when reading use `Get-Content -Raw` so that the file arrives in one piece.'],
      [{ run: 'pwsh', code: R`$order = [ordered]@{
  no       = 15
  customer = [ordered]@{ name = 'Mona'; address = [ordered]@{ city = [ordered]@{ name = 'Riyadh' } } }
}
$order | ConvertTo-Json -Compress -WarningAction SilentlyContinue
$order | ConvertTo-Json -Compress -Depth 10`, out: '{"no":15,"customer":{"name":"Mona","address":{"city":"System.Collections.Specialized.OrderedDictionary"}}}\n{"no":15,"customer":{"name":"Mona","address":{"city":{"name":"Riyadh"}}}}' }]),
    C(['ملفات كثيرة: الخطة أولاً، ثم التنفيذ', 'Many files: the plan first, then the change'],
      ['الترتيب الآمن دائماً واحد: **خذ القائمة كاملة، اعرضها، افحص التعارض، ثم نفّذ.**\n\nمعظم أوامر التغيير فيها تجربة جاهزة: أضف `-WhatIf` فيطبع الأمر ما كان سيفعله دون أن يفعله.\n\nلكن انتبه لحدود `-WhatIf`:\n- يحمي الأوامر التي تدعمه فقط. البرامج مثل `robocopy`، ودوال ‎.NET مثل `[IO.File]::Delete`، تنفّذ فوراً.\n- لا يخبرك أن الاسم الجديد موجود مسبقاً. لذلك يحسب المثال الخطة بنفسه ويعلّم المتعارض.\n\nاستخدم `-LiteralPath` عندما يأتي الاسم من بيانات، لأن `[` و `]` في `-Path` لهما معنى خاص، فملف اسمه `invoice[1].pdf` لن يوجد. وما لا رجعة فيه انسخه أولاً.',
       'The safe order is always the same: **take the full list, show it, look for clashes, then act.**\n\nMost commands that change things have a rehearsal built in: add `-WhatIf` and the command prints what it would do, without doing it.\n\nBut know the limits of `-WhatIf`:\n- It protects only commands that support it. Programs such as `robocopy`, and .NET methods such as `[IO.File]::Delete`, act at once.\n- It does not tell you that the new name already exists. That is why the example works out the plan itself and marks the clash.\n\nUse `-LiteralPath` when a name comes from data, because `[` and `]` have a special meaning in `-Path`, so a file called `invoice[1].pdf` is not found. And copy first whatever cannot be undone.'],
      [{ run: 'pwsh', code: tmp(R`'a 1.txt', 'b 2.txt', 'b-2.txt', 'c.txt' | ForEach-Object { Set-Content (Join-Path $dir $_) 'x' }

$plan = foreach ($f in @(Get-ChildItem $dir -File | Where-Object Name -like '* *' | Sort-Object Name)) {
  $new = $f.Name -replace ' ', '-'
  [pscustomobject]@{ file = $f; new = $new; clash = Test-Path -LiteralPath (Join-Path $dir $new) }
}
$plan | ForEach-Object { "$($_.file.Name) -> $($_.new)$(if ($_.clash) { '   CLASH, skipped' })" }

$plan | Where-Object { -not $_.clash } |
  ForEach-Object { Rename-Item -LiteralPath $_.file.FullName -NewName $_.new }
"after: $((Get-ChildItem $dir -File | Sort-Object Name).Name -join ' | ')"`), out: 'a 1.txt -> a-1.txt\nb 2.txt -> b-2.txt   CLASH, skipped\nafter: a-1.txt | b 2.txt | b-2.txt | c.txt' },
       { code: T(R`# التجربة الجاهزة: تعرض الأسماء ولا تغيّر شيئاً. احذف -WhatIf عندما تقتنع
Get-ChildItem D:\Scans -File -Filter *.pdf |
  Rename-Item -NewName { $_.Name -replace ' ', '-' } -WhatIf`, R`# the built-in rehearsal: shows the names and changes nothing. Remove -WhatIf when you are satisfied
Get-ChildItem D:\Scans -File -Filter *.pdf |
  Rename-Item -NewName { $_.Name -replace ' ', '-' } -WhatIf`) }]),
    C(['دالة ترفض الإدخال الخاطئ', 'A function that refuses bad input'],
      ['كررت شيئاً مرتين؟ اجعله دالة. واكتب المسموح به في `param`، لا في شروط داخل الدالة: `[ValidateRange(1, 90)]` لرقم، و `[ValidateSet(\'pdf\', \'csv\')]` لقائمة، و `[Parameter(Mandatory)]` لما لا غنى عنه. فيُرفض الخطأ قبل أن يبدأ أي عمل.\n\nوانتبه: **كل ما لا تلتقطه داخل الدالة يصبح جزءاً من ناتجها.** والرسائل للشخص تكون بـ `Write-Verbose` أو `Write-Host`، لا مع البيانات.',
       'Repeated something twice? Make it a function. Write what is allowed in `param`, not in tests inside the function: `[ValidateRange(1, 90)]` for a number, `[ValidateSet(\'pdf\', \'csv\')]` for a list, `[Parameter(Mandatory)]` for what cannot be missing. A mistake is then refused before any work starts.\n\nAnd take care: **whatever you do not capture inside a function becomes part of its output.** Messages for a person go to `Write-Verbose` or `Write-Host`, not in with the data.'],
      [{ run: 'pwsh', code: R`function Get-DueDate {
  param(
    [Parameter(Mandatory)][datetime]$From,
    [ValidateRange(1, 90)][int]$Days = 30
  )
  $From.AddDays($Days).ToString('yyyy-MM-dd', [cultureinfo]::InvariantCulture)
}

Get-DueDate -From 2026-01-15
Get-DueDate -From 2026-01-15 -Days 60
try   { Get-DueDate -From 2026-01-15 -Days 400 }
catch { "refused: $($_.Exception.GetType().Name)" }`, out: '2026-02-14\n2026-03-16\nrefused: ParameterBindingValidationException' }]),
    C(['أخطاء تمرّ دون أن توقف شيئاً', 'Errors that pass without stopping anything'],
      ['كثير من أخطاء PowerShell **لا توقف السكربت**: يطبع سطراً أحمر ثم يكمل. والأسوأ أن `try/catch` لا يرى هذا النوع، فيبدو أن كل شيء بخير.\n\n- في أول كل سكربت: `$ErrorActionPreference = \'Stop\'`. ثم استثنِ سطراً واحداً عندما يكون الغياب جواباً عادياً.\n- البرامج الخارجية (`git`، `robocopy`) لا ترمي خطأ أصلاً: افحص `$LASTEXITCODE` بعدها. (و `robocopy` حالة خاصة: ما دون 8 نجاح.)\n- إذا التقطت الخطأ وكتبته في السجل ثم انتهى السكربت عادياً، فالمُجدوِل يرى **نجاحاً**. أنهِ بـ `exit 1`.',
       'Many PowerShell errors **do not stop the script**: it prints a red line and carries on. Worse, `try/catch` does not see that kind at all, so everything looks fine.\n\n- At the top of every script: `$ErrorActionPreference = \'Stop\'`. Then make an exception for a single line where «not there» is a normal answer.\n- Outside programs (`git`, `robocopy`) do not raise an error at all: test `$LASTEXITCODE` after them. (`robocopy` is special: anything below 8 is success.)\n- If you catch the error, write it to the log and the script then ends normally, the scheduler sees **success**. End with `exit 1`.'],
      [{ run: 'pwsh', code: tmp(R`$missing = Join-Path $dir 'no-such-file.txt'

$caught = $false
try { Get-Item $missing 2>$null } catch { $caught = $true }
"default:           caught? $caught"

$caught = $false
try { Get-Item $missing -ErrorAction Stop } catch { $caught = $true; $type = $_.Exception.GetType().Name }
"-ErrorAction Stop: caught? $caught ($type)"

'--- what the scheduler sees:'
$job = Join-Path $dir 'job.ps1'
Set-Content $job "try { throw 'failed' } catch { 'written to the log' }"
$null = pwsh -NoProfile -File $job
"caught and logged:    $LASTEXITCODE"
Set-Content $job "try { throw 'failed' } catch { 'written to the log'; exit 1 }"
$null = pwsh -NoProfile -File $job
"logged, then exit 1:  $LASTEXITCODE"`), out: 'default:           caught? False\n-ErrorAction Stop: caught? True (ItemNotFoundException)\n--- what the scheduler sees:\ncaught and logged:    0\nlogged, then exit 1:  1' }]),
    C(['واجهة API بحدود واضحة', 'An API, with clear limits'],
      ['`Invoke-RestMethod` يعيد لك البيانات جاهزة ككائنات. و `Invoke-WebRequest` عندما تحتاج إلى الترويسات أو رمز الحالة.\n\nضع ثلاثة حدود دائماً: **عدد الصفحات**، و**عدد المحاولات**، و**انتظاراً يطول** بعد كل فشل. دونها قد تدور الحلقة إلى الأبد أو تُتعب خادماً متعباً أصلاً. وفي نسخة 7 خياران جاهزان: `-MaximumRetryCount` و `-RetryIntervalSec`.\n\nالمثال يعمل دون إنترنت: `Get-Page` تقوم مقام الخادم، وتفشل عمداً في المرة الثانية والثالثة.\n\nوعند إرسال العربية من 5.1 أرسل بايتات UTF-8 صراحة. ولا تُطفئ فحص الشهادة أبداً لتتخلص من خطأ.',
       '`Invoke-RestMethod` gives you the data as ready objects. Use `Invoke-WebRequest` when you need the headers or the status code.\n\nAlways set three limits: **how many pages**, **how many tries**, and **a wait that grows** after each failure. Without them the loop may turn for ever, or press harder on a server that is already struggling. Version 7 has two options built in: `-MaximumRetryCount` and `-RetryIntervalSec`.\n\nThe example needs no internet: `Get-Page` stands in for the server and fails on purpose on the second and third call.\n\nWhen you send Arabic from 5.1, send UTF-8 bytes explicitly. And never switch off the certificate check to get rid of an error.'],
      [{ run: 'pwsh', code: R`$server = @{
  '/orders?page=1' = '{"items":[101,102],"next":"/orders?page=2"}' | ConvertFrom-Json
  '/orders?page=2' = '{"items":[103],"next":null}' | ConvertFrom-Json
}
$script:calls = 0
function Get-Page($url) {                       # in real life: Invoke-RestMethod $url
  $script:calls++
  if ($script:calls -in 2, 3) { throw '503 busy' }
  $server[$url]
}
function Get-PageWithRetry($url, $max = 4) {
  for ($try = 1; $try -le $max; $try++) {
    try   { return Get-Page $url }
    catch {
      if ($try -eq $max) { throw }
      Start-Sleep -Milliseconds (20 * [math]::Pow(2, $try))
    }
  }
}

$url = '/orders?page=1'
$orders = for ($n = 1; $url -and $n -le 50; $n++) {
  $page = Get-PageWithRetry $url
  $page.items
  $url = $page.next
}
"orders: $($orders -join ', ')"
"calls:  $calls"`, out: 'orders: 101, 102, 103\ncalls:  4' },
       { code: T(R`# إرسال العربية: بايتات UTF-8 ونوع محتوى واضح
$body = @{ name = 'منى' } | ConvertTo-Json -Depth 5
Invoke-RestMethod -Method Post -Uri 'https://example.com/api/customers' ${'`'}
  -ContentType 'application/json; charset=utf-8' ${'`'}
  -Body ([Text.Encoding]::UTF8.GetBytes($body))`, R`# sending Arabic: UTF-8 bytes and a clear content type
$body = @{ name = 'منى' } | ConvertTo-Json -Depth 5
Invoke-RestMethod -Method Post -Uri 'https://example.com/api/customers' ${'`'}
  -ContentType 'application/json; charset=utf-8' ${'`'}
  -Body ([Text.Encoding]::UTF8.GetBytes($body))`) }]),
    C(['مهمة تعمل وحدها في الليل', 'A job that runs alone at night'],
      ['عالم الليل مختلف: مجلد آخر، ولا ملف إعدادات شخصي، ولا أحد يضغط «موافق». لذلك:\n\n- مسارات كاملة، ولا تعتمد على حرف قرص شبكة مثل `Z:`.\n- `-NoProfile -NonInteractive -File`، ثم مسار السكربت.\n- سجل يُكتب في كل تشغيل، ورقم خروج صادق.\n- «شغّلها عند أول فرصة» إذا كان الجهاز نائماً في الموعد، و«لا تبدأ نسخة ثانية» إذا طالت الأولى.\n- حسابك العادي، لا `SYSTEM`، ما لم تحتج المهمة فعلاً إلى صلاحيات النظام.\n\n**الترتيب:** شغّلها بيدك، ثم شغّلها من Task Scheduler بزر Run، ثم ثق بالساعة. وفي عمود Last Run Result: `0` نجاح، و `267009` تعمل الآن، و `267011` لم تعمل قط (أو `0x41301` و `0x41303`).',
       'The night is another world: a different folder, no personal profile, and nobody there to press OK. So:\n\n- Full paths, and no network drive letter such as `Z:`.\n- `-NoProfile -NonInteractive -File`, then the path of the script.\n- A log line on every run, and an honest exit code.\n- «Start when available» in case the PC was asleep at the time, and «do not start a second copy» in case the first is slow.\n- Your ordinary account, not `SYSTEM`, unless the job truly needs system rights.\n\n**The order:** run it by hand, then run it from Task Scheduler with the Run button, and only then trust the clock. In the Last Run Result column, `0` is success, `267009` is running now, and `267011` has never run (or `0x41301` and `0x41303`).'],
      [{ code: T(R`$action = New-ScheduledTaskAction -Execute 'C:\Program Files\PowerShell\7\pwsh.exe' ${'`'}
  -Argument '-NoProfile -NonInteractive -File "C:\Scripts\Clear-OldTemp.ps1" -Folder "D:\Work"'
$trigger = New-ScheduledTaskTrigger -Daily -At '02:00'
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew ${'`'}
  -ExecutionTimeLimit (New-TimeSpan -Hours 1)

Register-ScheduledTask -TaskName 'Clear old temp files' -Action $action -Trigger $trigger -Settings $settings
Start-ScheduledTask    -TaskName 'Clear old temp files'      # جرّبها الآن
(Get-ScheduledTaskInfo -TaskName 'Clear old temp files').LastTaskResult
Unregister-ScheduledTask -TaskName 'Clear old temp files'    # للتراجع`, R`$action = New-ScheduledTaskAction -Execute 'C:\Program Files\PowerShell\7\pwsh.exe' ${'`'}
  -Argument '-NoProfile -NonInteractive -File "C:\Scripts\Clear-OldTemp.ps1" -Folder "D:\Work"'
$trigger = New-ScheduledTaskTrigger -Daily -At '02:00'
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -MultipleInstances IgnoreNew ${'`'}
  -ExecutionTimeLimit (New-TimeSpan -Hours 1)

Register-ScheduledTask -TaskName 'Clear old temp files' -Action $action -Trigger $trigger -Settings $settings
Start-ScheduledTask    -TaskName 'Clear old temp files'      # try it now
(Get-ScheduledTaskInfo -TaskName 'Clear old temp files').LastTaskResult
Unregister-ScheduledTask -TaskName 'Clear old temp files'    # to undo`) }]),
    C(['سياسة التنفيذ، وكلمات السر', 'Execution policy, and passwords'],
      ['**سياسة التنفيذ** (`Get-ExecutionPolicy`) تمنعك من تشغيل سكربت بالخطأ. وهي ليست حماية من مهاجم، وتوثيق Microsoft نفسه يقول ذلك. المناسب: `RemoteSigned` لحسابك فقط، ولا يحتاج إلى مسؤول. والملف الذي نزّلته من الإنترنت لا تفك حظره (`Unblock-File`) إلا بعد أن تقرأه. وإذا منعته سياسة الشركة فاسأل قسم التقنية، ولا تلتف عليها.\n\n**كلمات السر** لا تُكتب في السكربت ولا في السجل ولا في Git:\n\n| الحالة | استخدم |\n|---|---|\n| شخص أمام الشاشة | `Get-Credential` |\n| مهمة وحدها، على جهازك وبحسابك | `Export-Clixml` ثم `Import-Clixml` |\n| أسرار كثيرة أو أجهزة كثيرة | وحدة SecretManagement أو خزنة الشركة |\n\nفي Windows يُشفَّر الجزء السري في `Export-Clixml`، فلا يُفتح إلا بحسابك وعلى جهازك. أما على Linux و macOS فلا يُشفَّر.',
       'The **execution policy** (`Get-ExecutionPolicy`) stops you from running a script by accident. It is not protection against an attacker, and Microsoft’s own documentation says so. A suitable setting is `RemoteSigned` for your own user, which needs no administrator. Unblock a file you downloaded (`Unblock-File`) only after you have read it. If a company policy forbids scripts, ask the IT department rather than going around it.\n\n**Passwords** are never written in the script, the log or Git:\n\n| The case | Use |\n|---|---|\n| a person at the screen | `Get-Credential` |\n| an unattended job, on your PC and as your user | `Export-Clixml`, then `Import-Clixml` |\n| many secrets or many machines | the SecretManagement module, or the company vault |\n\nOn Windows the secret part of `Export-Clixml` is encrypted, so it opens only for your user on your PC. On Linux and macOS it is not encrypted.'],
      [{ run: 'pwsh', code: tmp(R`$f = Join-Path $dir 'reports.cred.xml'

# only for this demonstration; in real life: $cred = Get-Credential
$secret = ConvertTo-SecureString 'example-password' -AsPlainText -Force
$cred = [pscredential]::new('reports', $secret)
$cred | Export-Clixml $f

"is the password readable in the file? $((Get-Content $f -Raw).Contains('example-password'))"
$back = Import-Clixml $f
"does the same user get it back?       $($back.GetNetworkCredential().Password -eq 'example-password')"`), out: 'is the password readable in the file? False\ndoes the same user get it back?       True' }]),
    C(['قالب تحتفظ به', 'A template to keep'],
      ['سكربت يستحق البقاء فيه ستة أشياء: مساعدة، ومدخلات مفحوصة، وإيقاف عند الخطأ، وسجل، وتجربة قبل التنفيذ، ورقم خروج. هذا القالب يحذف ملفات ‎.tmp القديمة من مجلد واحد. غيّر الجزء الذي في الوسط لعملك.\n\nجرّبه هكذا: `.\\Clear-OldTemp.ps1 -Folder D:\\Work -Days 60 -WhatIf`. السطر `SupportsShouldProcess` هو ما يعطي سكربتك خيار `-WhatIf` حقيقياً، و `-WhatIf:$false` في دالة السجل يجعل السجل يُكتب حتى في التجربة.',
       'A script worth keeping has six things: help, checked input, stop on error, a log, a rehearsal and an exit code. This template deletes old .tmp files from one folder. Change the part in the middle for your own job.\n\nTry it like this: `.\\Clear-OldTemp.ps1 -Folder D:\\Work -Days 60 -WhatIf`. The word `SupportsShouldProcess` is what gives your script a real `-WhatIf`, and `-WhatIf:$false` in the log function makes the log work even in a rehearsal.'],
      [{ code: R`#Requires -Version 5.1
<#
.SYNOPSIS
Deletes old .tmp files from one folder.
.EXAMPLE
.\Clear-OldTemp.ps1 -Folder D:\Work -Days 60 -WhatIf
#>
[CmdletBinding(SupportsShouldProcess)]
param(
  [Parameter(Mandatory)]
  [ValidateScript({ Test-Path -LiteralPath $_ -PathType Container })]
  [string]$Folder,
  [ValidateRange(1, 3650)][int]$Days = 30
)
Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$log = Join-Path $PSScriptRoot 'Clear-OldTemp.log'

function Write-Log([string]$Text) {
  $now = [datetime]::Now.ToString('yyyy-MM-dd HH:mm:ss', [cultureinfo]::InvariantCulture)
  Add-Content -LiteralPath $log -Value "$now $Text" -Encoding utf8 -WhatIf:$false
}

$code = 0
try {
  $limit = [datetime]::Now.AddDays(-$Days)
  $old = @(Get-ChildItem -LiteralPath $Folder -File -Filter *.tmp | Where-Object LastWriteTime -lt $limit)
  Write-Log "found $($old.Count)"
  foreach ($file in $old) {
    if ($PSCmdlet.ShouldProcess($file.Name, 'Delete')) { Remove-Item -LiteralPath $file.FullName }
  }
}
catch   { Write-Log "FAILED: $($_.Exception.Message)"; $code = 1 }
finally { Write-Log "end, code $code" }
exit $code` }]),
    C(['أي أداة تختار؟', 'Which tool should you choose?'],
      ['اسأل بالترتيب: أين توجد البيانات؟ من يضغط الزر؟ هل يجب أن تعمل والجهاز مغلق؟ ومن سيصلحها بعد سنة؟\n\n| المهمة | الخيار الأول | اتركه عندما |\n|---|---|---|\n| جواب واحد داخل مصنف واحد | صيغة على جدول Excel | يتكرر التنظيف نفسه كل شهر |\n| تنظيف الملفات نفسها أو دمجها كل شهر | Power Query ثم Refresh | يجب أيضاً نقل ملفات أو إرسال بريد |\n| زر داخل مصنف على الجهاز | VBA | وحدات الماكرو محظورة، أو لا أحد يضغط |\n| Excel على الويب مع تدفق سحابي | Office Scripts | رخصتك لا تشمله |\n| ملفات ومجلدات و Windows، جهاز واحد، ولا تثبيت | **PowerShell** | كبر المنطق أو احتاج إلى اختبارات |\n| منطق كثير، PDF، بيانات كبيرة | Python | لا أحد يستطيع صيانة بيئته |\n| ربط خدمات على الإنترنت، و webhooks، والجهاز مغلق | n8n | الملفات على جهاز محلي فقط |\n\n**القاعدة:** أبسط أداة يستطيع من يأتي بعدك إصلاحها. ولا تجعل سكربتاً ليلياً يفتح برنامج Excel ويحرّكه: اقرأ الملف واكتبه مباشرة.',
       'Ask in this order: where does the data live? Who presses the button? Must it run while the PC is off? Who will repair it a year from now?\n\n| The job | First choice | Leave it when |\n|---|---|---|\n| one answer inside one workbook | a formula on an Excel table | the same cleaning comes back every month |\n| the same files cleaned or joined every month | Power Query, then Refresh | it must also move files or send mail |\n| a button inside a workbook on the PC | VBA | macros are blocked, or nobody is there to click |\n| Excel on the web with a cloud flow | Office Scripts | your licence does not include it |\n| files, folders, Windows, one PC, nothing to install | **PowerShell** | the logic grows, or needs tests |\n| heavy logic, PDFs, large data | Python | nobody can look after its environment |\n| linking online services, webhooks, PC switched off | n8n | the files sit only on a local PC |\n\n**The rule:** the simplest tool that the person after you can repair. And do not let a night script open the Excel program and drive it: read and write the file itself.'])
  ],
  mistakes: [
    C(['أعمدة اختفت من ملف CSV', 'Columns disappeared from the CSV'],
      ['الصف الأول وحده يحدد الأعمدة. فإذا كانت الملاحظة موجودة في الصف الثاني فقط، لن تظهر في الملف، ولن ترى خطأ. اذكر الأعمدة كلها بـ `Select-Object` قبل التصدير.',
       'The first row alone decides the columns. If only the second row has a note, it does not reach the file, and there is no error. Name every column with `Select-Object` before you export.'],
      [{ run: 'pwsh', code: R`$rows = @([pscustomobject]@{ id = 1 }, [pscustomobject]@{ id = 2; note = 'late' })

$rows | ConvertTo-Csv | Select-Object -Last 1
$rows | Select-Object id, note | ConvertTo-Csv | Select-Object -Last 1`, out: '"2"\n"2","late"' }]),
    C(['كلمة False تُعدّ صحيحة', 'The word False counts as true'],
      ['أي نص غير فارغ «صحيح» في الشرط، حتى كلمة `False` القادمة من CSV. قارن بالنص صراحة.',
       'Any text that is not empty is «true» in a condition, even the word `False` from a CSV. Compare with the text itself.'],
      [{ run: 'pwsh', code: R`$row = 'name,active
Sara,False' | ConvertFrom-Csv

if ($row.active)             { 'wrong: Sara is active' }
if ($row.active -eq 'true')  { 'active' } else { 'right: Sara is not active' }`, out: 'wrong: Sara is active\nright: Sara is not active' }]),
    C(['دالة تعيد أرقاماً لم تطلبها', 'A function returns numbers you did not ask for'],
      ['دالة `Add` في بعض القوائم تعيد رقم المكان، وأي قيمة لا تلتقطها تخرج مع الناتج. أسكِتها بـ `[void]` أو `$null =`.',
       'The `Add` method of some lists gives back a position, and any value you do not capture leaves with the output. Silence it with `[void]` or `$null =`.'],
      [{ run: 'pwsh', code: R`function Get-Total([switch]$Quiet) {
  $list = [System.Collections.ArrayList]::new()
  foreach ($n in 5, 7) { if ($Quiet) { [void]$list.Add($n) } else { $list.Add($n) } }
  ($list | Measure-Object -Sum).Sum
}
"noisy: $((Get-Total) -join ', ')"
"quiet: $((Get-Total -Quiet) -join ', ')"`, out: 'noisy: 0, 1, 12\nquiet: 12' }]),
    C(['اسم الملف بسنة 1447 على جهاز، و2026 على آخر', 'A file name dated 1447 on one PC and 2026 on another'],
      ['تنسيق التاريخ يتبع إعداد المنطقة في Windows، والمنطقة السعودية قد تعني التقويم الهجري. فيختلف اسم النسخة الاحتياطية بين جهازين، ويختل الترتيب والحذف القديم. لكل تاريخ في اسم ملف أو سجل أو طلب API مرّر `InvariantCulture`.',
       'Date formatting follows the Windows region, and a Saudi region can mean the Hijri calendar. The backup then has a different name on each PC, and sorting and clean-up go wrong. For every date in a file name, a log or an API call, pass `InvariantCulture`.'],
      [{ run: 'pwsh', code: R`$day = [datetime]::new(2026, 1, 15)
$saudi = [cultureinfo]::new('ar-SA')
$saudi.DateTimeFormat.Calendar = [System.Globalization.UmAlQuraCalendar]::new()

'backup-' + $day.ToString('yyyy-MM-dd', $saudi) + '.zip'
'backup-' + $day.ToString('yyyy-MM-dd', [cultureinfo]::InvariantCulture) + '.zip'`, out: 'backup-1447-07-26.zip\nbackup-2026-01-15.zip' }]),
    C(['نهاية الاسم أُكلت', 'The end of the name was eaten'],
      ['`TrimEnd(\'.txt\')` لا يحذف الكلمة، بل يحذف من النهاية **أي حرف** من هذه الحروف. استخدم `BaseName` للملف، أو الدالة الجاهزة للمسار.',
       '`TrimEnd(\'.txt\')` does not remove that word; it removes **any of those letters** from the end. Use the file’s `BaseName`, or the ready function for paths.'],
      [{ run: 'pwsh', code: R`'latest.txt'.TrimEnd('.txt')
[IO.Path]::GetFileNameWithoutExtension('latest.txt')`, out: 'lates\nlatest' }]),
    C(['يعمل بيدك ويفشل في الليل', 'It works by hand and fails at night'],
      ['الأسباب الأربعة المعتادة: مسار نسبي، أو قرص شبكة بحرف لا يراه الحساب، أو دالة موجودة في ملفك الشخصي فقط، أو سؤال ينتظر إجابة. جرّب السكربت بالأمر نفسه الذي في المهمة، من مجلد آخر: `pwsh -NoProfile -NonInteractive -File C:\\Scripts\\job.ps1`.',
       'The four usual causes: a relative path, a network drive letter that the account cannot see, a function that lives only in your profile, or a question waiting for an answer. Try the script with the same command as the task, from another folder: `pwsh -NoProfile -NonInteractive -File C:\\Scripts\\job.ps1`.'])
  ],
  tasks: [
    K(['اكتب سطراً يعرض، لكل نوع ملفات في مجلد، العدد والحجم الكلي، والأكبر أولاً.', 'Write one line that shows, for each type of file in a folder, the count and the total size, the largest first.'],
      ['جمّع حسب `Extension` ثم اجمع `Length`. المثال يصنع ثلاثة ملفات صغيرة ليكون الناتج معروفاً؛ على مجلدك أضف `-Recurse` للمجلدات الداخلية.',
       'Group by `Extension`, then sum `Length`. The example makes three small files so that the output is known; on your own folder add `-Recurse` for the folders inside.'],
      [{ run: 'pwsh', code: tmp(R`[IO.File]::WriteAllText("$dir/a.pdf", 'x' * 300)
[IO.File]::WriteAllText("$dir/b.pdf", 'x' * 200)
[IO.File]::WriteAllText("$dir/c.csv", 'x' * 40)

Get-ChildItem $dir -File | Group-Object Extension |
  Select-Object Name, Count, @{ n = 'Bytes'; e = { ($_.Group | Measure-Object Length -Sum).Sum } } |
  Sort-Object Bytes -Descending |
  ForEach-Object { "$($_.Name)  $($_.Count) files  $($_.Bytes) bytes" }`), out: '.pdf  2 files  500 bytes\n.csv  1 files  40 bytes' }]),
    K(['يصلك كل يوم ملف CSV فيه مبالغ يكتبها أشخاص. افصل الصفوف السليمة عن المعيبة، مع سبب كل رفض.', 'Every day you receive a CSV with amounts typed by people. Separate the good rows from the bad ones, with a reason for each refusal.'],
      ['`TryParse` يفحص دون أن يرمي خطأ، ومعه `InvariantCulture` كي لا تتغير النتيجة من جهاز إلى آخر. احفظ المعيبة في ملف ثانٍ وأعدها إلى من أرسلها، ولا تحذفها في صمت. وفي النهاية يجب أن يساوي عدد السليمة والمعيبة عدد الصفوف التي وصلت.',
       '`TryParse` tests without raising an error, and `InvariantCulture` keeps the result the same on every PC. Save the bad rows in a second file and send them back to whoever wrote them; do not drop them in silence. At the end, good plus bad must equal the number of rows that arrived.'],
      [{ run: 'pwsh', code: R`$rows = 'no,amount
1,250.50
2,abc
3,
4,-20' | ConvertFrom-Csv

$checked = foreach ($r in $rows) {
  $value = [decimal]0
  $isNumber = [decimal]::TryParse($r.amount, 'Number', [cultureinfo]::InvariantCulture, [ref]$value)
  $reason = if (-not $r.amount) { 'empty' } elseif (-not $isNumber) { 'not a number' } elseif ($value -le 0) { 'not positive' }
  [pscustomobject]@{ no = $r.no; amount = $r.amount; reason = $reason }
}
$good = @($checked | Where-Object { -not $_.reason })
$bad  = @($checked | Where-Object reason)

"good: $($good.Count), bad: $($bad.Count), all: $($rows.Count)"
$bad | ForEach-Object { "row $($_.no): $($_.reason)" }`, out: 'good: 1, bad: 3, all: 4\nrow 2: not a number\nrow 3: empty\nrow 4: not positive' }]),
    K(['المهمة الليلية كتبت «نجاح»، لكن التقرير غير موجود. ما ترتيب الفحص؟', 'The night task says «success», but the report is not there. In what order do you check?'],
      ['1. **السجل:** هل فيه سطر لهذا التشغيل؟ إن لم يوجد، فالسكربت لم يبدأ: مسار خاطئ في المهمة أو سياسة تنفيذ.\n2. **المجلد:** ربما كُتب التقرير في مكان آخر لأن المسار نسبي. ابحث في `C:\\Windows\\System32`.\n3. **الأخطاء المبلوعة:** ابحث عن `catch` لا ينتهي بـ `exit 1`، وعن سكربت بلا `$ErrorActionPreference = \'Stop\'`.\n4. **البرامج الخارجية:** هل فحصت `$LASTEXITCODE` بعد كل واحد؟\n5. شغّل الأمر نفسه بيدك مع `-NoProfile -NonInteractive` ومن مجلد آخر.\n\nثم أضف فحصاً في آخر السكربت: إذا لم يوجد التقرير أو كان حجمه صفراً، فـ `exit 1`.',
       '1. **The log:** is there a line for this run? If not, the script never started: a wrong path in the task, or the execution policy.\n2. **The folder:** the report may have been written somewhere else because the path is relative. Look in `C:\\Windows\\System32`.\n3. **Swallowed errors:** look for a `catch` that does not end with `exit 1`, and for a script without `$ErrorActionPreference = \'Stop\'`.\n4. **Outside programs:** did you test `$LASTEXITCODE` after each one?\n5. Run the same command by hand with `-NoProfile -NonInteractive`, from another folder.\n\nThen add a test at the end of the script: if the report is missing or its size is zero, `exit 1`.']),
    K(['أي أداة تختار لكل مهمة، ولماذا؟ (أ) دمج 12 ملف فروع في جدول واحد كل شهر، والمحاسب هو من يفعل ذلك. (ب) نقل فواتير PDF من مجلد التنزيلات إلى مجلدات بحسب الشهر، على جهازك. (ج) رسالة إلى العميل فور دفع الفاتورة على موقعك، في أي ساعة.', 'Which tool would you choose for each job, and why? (a) Joining 12 branch files into one table every month, done by the accountant. (b) Moving PDF invoices from Downloads into folders by month, on your PC. (c) A message to the customer as soon as an invoice is paid on your website, at any hour.'],
      ['(أ) **Power Query:** البيانات في Excel، والشخص نفسه يضغط Refresh، ويستطيع إصلاح الخطوات بنفسه.\n\n(ب) **PowerShell:** ملفات على جهاز واحد، ولا تثبيت، وتشغيل ليلي من Task Scheduler. اكتب خطة النقل واعرضها أولاً.\n\n(ج) **n8n:** الحدث يأتي من الإنترنت عبر webhook، ويجب أن يعمل وجهازك مغلق.',
       '(a) **Power Query:** the data lives in Excel, the same person presses Refresh, and that person can repair the steps.\n\n(b) **PowerShell:** files on one PC, nothing to install, and a night run from Task Scheduler. Build the plan and show it first.\n\n(c) **n8n:** the event comes from the internet through a webhook, and it must work while your PC is off.'])
  ],
  quiz: [
    Q(['سلسلة فيها `Format-Table` ثم `Export-Csv`، والملف مليء برموز غريبة. لماذا؟', 'A chain has `Format-Table` and then `Export-Csv`, and the file is full of strange codes. Why?'],
      [['الترميز خاطئ', 'The encoding is wrong'], ['`Format-Table` يخرج تعليمات رسم، لا البيانات', '`Format-Table` gives out drawing instructions, not the data'], ['`Export-Csv` يحتاج إلى صلاحية مسؤول', '`Export-Csv` needs an administrator']], 1,
      ['أوامر `Format-*` للشاشة فقط. احذفها، واستخدم `Select-Object` لاختيار الأعمدة.', 'The `Format-*` commands are only for the screen. Remove it, and choose columns with `Select-Object`.']),
    Q(['ما ناتج `\'10\' -gt 9`؟', 'What does `\'10\' -gt 9` give?'],
      ['True', 'False', ['خطأ يوقف السكربت', 'An error that stops the script']], 1,
      ['الطرف الأيسر نص، فأصبحت 9 نصاً أيضاً، والحرف `1` يأتي قبل `9`.', 'The left side is text, so 9 became text too, and the character `1` comes before `9`.']),
    Q(['صدّر زميلك كشفاً عربياً من PowerShell 5.1 دون `-Encoding`، فظهر `????`. ما الحل؟', 'A colleague exported an Arabic list from PowerShell 5.1 without `-Encoding` and got `????`. What is the fix?'],
      [['فتح الملف بترميز آخر في Excel', 'Open the file with another encoding in Excel'], ['تحويل الملف إلى UTF-8', 'Convert the file to UTF-8'], ['إعادة التصدير من المصدر مع ذكر الترميز', 'Export again from the source, naming the encoding']], 2,
      ['الحروف لم تعد في الملف، فلا شيء يعيدها. ارجع إلى المصدر.', 'The letters are no longer in the file, so nothing brings them back. Go back to the source.']),
    Q(['أي أمر **لا** يحميه `-WhatIf`؟', 'Which command is **not** protected by `-WhatIf`?'],
      ['Remove-Item', 'robocopy', 'Rename-Item'], 1,
      ['`robocopy` برنامج خارجي لا يعرف هذا الخيار. وله تجربته الخاصة: `/L`.', '`robocopy` is an outside program and does not know that option. It has a rehearsal of its own: `/L`.']),
    Q(['سكربت يلتقط الخطأ، ويكتبه في السجل، ثم ينتهي. ماذا يرى Task Scheduler؟', 'A script catches the error, writes it to the log, and ends. What does Task Scheduler see?'],
      [['نجاحاً', 'Success'], ['فشلاً', 'Failure'], ['يعيد المحاولة وحده', 'It tries again on its own']], 0,
      ['رقم الخروج 0 يعني نجاحاً. بعد الكتابة في السجل أنهِ بـ `exit 1`.', 'Exit code 0 means success. After writing to the log, end with `exit 1`.']),
    Q(['ما الذي تفعله سياسة التنفيذ `RemoteSigned`؟', 'What does the `RemoteSigned` execution policy do?'],
      [['تمنع الفيروسات من تشغيل PowerShell', 'It stops viruses from using PowerShell'], ['تشفّر السكربتات', 'It encrypts scripts'], ['تمنع تشغيل سكربت من الإنترنت غير موقّع بالخطأ', 'It stops you running an unsigned script from the internet by accident']], 2,
      ['هي حاجز ضد الخطأ، لا ضد مهاجم: من يستطيع الكتابة في النافذة يستطيع تجاوزها.', 'It is a barrier against a mistake, not against an attacker: anyone who can type in the window can get past it.'])
  ],
  weeks: [['n8n', 2, 1], ['python', 9, 4], ['python', 11, 1], ['python', 20, 5]],
  links: [
    { t: 'Microsoft Learn: PowerShell', url: 'https://learn.microsoft.com/en-us/powershell/scripting/overview' },
    { t: 'Microsoft Learn: about_Execution_Policies', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies' },
    { t: 'Microsoft Learn: about_Character_Encoding', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_character_encoding' },
    { t: 'Microsoft Learn: Everything about exceptions', url: 'https://learn.microsoft.com/en-us/powershell/scripting/learn/deep-dives/everything-about-exceptions' },
    { t: 'Microsoft Learn: Register-ScheduledTask', url: 'https://learn.microsoft.com/en-us/powershell/module/scheduledtasks/register-scheduledtask' },
    { t: 'Microsoft Learn: Export-Clixml', url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/export-clixml' },
    { t: 'Microsoft Learn: Power Query', url: 'https://learn.microsoft.com/en-us/power-query/power-query-what-is-power-query' }
  ]
});
})();
