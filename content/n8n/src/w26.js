// n8n week 26 — Advanced data: binary, merging and aggregation.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex) => ({ h, p, ex });
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('بيانات متقدمة: الملفات والدمج والتجميع', 'Advanced data: binary, merging and aggregation'),
  goal: B('تتعامل بثقة مع الملفات (binary) وتحوّلها، وتدمج المصادر بشروط معقدة، وتجمّع وتلخّص آلاف الصفوف من دون أن تنفد الذاكرة.',
          'Handle files (binary) confidently and convert them, merge sources with complex conditions, and group and summarise thousands of rows without running out of memory.'),
  days: [
    { title: B('الـ binary من الداخل', 'Binary data from the inside'),
      goal: B('تفهم كيف يخزّن n8n الملفات وتتحكم فيها.', 'Understand how n8n stores files and control them.'),
      learn: [
        L(B('العنصر = json + binary', 'An item = json + binary'),
          B('كل عنصر فيه جزءان: `json` (البيانات) و`binary` (الملفات). للـ binary **أسماء خصائص** مثل `data` أو `invoice` أو `photo_1`، وفي كل واحدة اسم الملف ونوعه (mimeType) وحجمه. يمكن للعنصر الواحد أن يحمل أكثر من ملف.', 'Each item has two parts: `json` (the data) and `binary` (the files). Binary has **property names** like `data`, `invoice` or `photo_1`, each holding the file name, type (mimeType) and size. One item can carry several files.'),
          '{ json: { order: 1042 },\n  binary: { invoice: { fileName: "INV-1042.pdf", mimeType: "application/pdf" },\n            receipt: { fileName: "r.jpg", mimeType: "image/jpeg" } } }'),
        L(B('اسم الخاصية يجب أن يطابق', 'The property name must match'),
          B('أشهر خطأ: نود Gmail تنتظر الملف في `data` والنود التي قبلها سمّته `attachment_0`. في خانة «Binary Property» (أو Attachments) اكتب الاسم الصحيح. تبويب **Binary** في الخرج يعرض لك الأسماء الحقيقية.', 'The most common mistake: a Gmail node expects the file in `data` while the node before named it `attachment_0`. In the «Binary Property» (or Attachments) field, write the right name. The **Binary** tab in the output shows the real names.'),
          'Gmail Trigger (Download Attachments) → binary: attachment_0, attachment_1\nGoogle Drive Upload → Input Data Field Name: attachment_0'),
        L(B('الذاكرة أم القرص', 'Memory or disk'),
          B('افتراضياً يضع n8n الملفات في الذاكرة. مع ملفات كبيرة أو كثيرة، شغّله بـ `N8N_DEFAULT_BINARY_DATA_MODE=filesystem` فتُحفظ الملفات على القرص ولا تمتلئ الذاكرة. هذا إعداد لخادمك (self-hosted).', 'By default n8n keeps files in memory. With big or many files, run it with `N8N_DEFAULT_BINARY_DATA_MODE=filesystem` so files are stored on disk and memory does not fill up. This is a setting for your own server (self-hosted).'),
          'environment:\n  - N8N_DEFAULT_BINARY_DATA_MODE=filesystem')
      ],
      practice: [
        B('نزّل بريداً فيه مرفقان وانظر إلى أسماء الـ binary في تبويب Binary.', 'Download an email with two attachments and look at the binary names in the Binary tab.'),
        B('ارفع المرفق الثاني فقط إلى Drive بالاسم الصحيح.', 'Upload only the second attachment to Drive using the right name.'),
        B('شغّل n8n محلياً بوضع filesystem وارفع ملف 50MB.', 'Run a local n8n in filesystem mode and upload a 50 MB file.'),
        B('اكتب جدولاً: نود ← اسم الـ binary الذي تُخرجه ← الذي تنتظره.', 'Write a table: node → binary name it outputs → the name it expects.')
      ],
      words: [
        W('binary slot', 'الخانة التي يُخزَّن فيها الملف داخل العنصر', 'the slot on an item where a file is stored', 'The PDF sits in the invoice binary slot.'),
        W('mimetype', 'نوع الملف مثل application/pdf', 'a file’s type, like application/pdf', 'Check the mimeType before converting.'),
        W('filesystem mode', 'وضع يحفظ الملفات على القرص بدلاً من الذاكرة', 'a mode that stores files on disk instead of memory', 'Use filesystem mode for large files.'),
        W('attachment_0', 'الاسم الافتراضي لأول مرفق بريد في n8n', 'the default name of the first email attachment in n8n', 'Gmail puts the first file in attachment_0.'),
        W('file name', 'اسم الملف الذي سيُحفظ به', 'the name the file will be saved with', 'Set the file name to INV-{{ $json.id }}.pdf.')
      ],
      read: ['lib:n8n Docs: Binary data', { lib: 'n8n Docs: Memory-related errors', what: B('اقرأ جزء الملفات الكبيرة ووضع filesystem.', 'Read the part on big files and filesystem mode.') }],
      challenge: B('أنشئ workflow يستقبل رسائل بريد فيها مرفقات متعددة، ويرفع كل مرفق PDF إلى مجلد Drive باسم منظّم (التاريخ + المرسل)، ويتجاهل الصور.', 'Build a workflow that receives emails with several attachments, uploads every PDF attachment to a Drive folder with a tidy name (date + sender), and ignores images.'),
      quiz: [
        Q(B('يُخزَّن الملف في العنصر في:', 'A file on an item is stored in:'), [['binary', 'binary'], ['json', 'json'], ['اسم النود', 'the node name']], 0, B('json للبيانات، binary للملفات.', 'json for data, binary for files.')),
        Q(B('نود لا تجد الملف. أول شيء تفحصه:', 'A node cannot find the file. First check:'), [['اسم الـ binary property', 'the binary property name'], ['لون النود', 'the node colour'], ['الإنترنت', 'the internet']], 0, B('غالباً الاسم مختلف.', 'The name usually differs.')),
        Q(B('ملفات كبيرة وكثيرة على خادمك:', 'Many big files on your server:'), [['وضع filesystem', 'filesystem mode'], ['الذاكرة دائماً', 'always memory'], ['تقسيم الملف بيدك', 'split the file by hand']], 0, B('القرص بدلاً من الذاكرة.', 'Disk instead of memory.'))
      ] },

    { title: B('تحويل الملفات', 'Converting files'),
      goal: B('تقرأ CSV وExcel وPDF إلى عناصر، وتحوّل العناصر إلى ملفات.', 'Read CSV, Excel and PDF into items, and turn items back into files.'),
      learn: [
        L(B('Extract From File', 'Extract From File'),
          B('يأخذ binary ويُخرج عناصر: CSV وXLSX (صف = عنصر)، PDF (النص)، JSON، HTML، ICS. اختر العملية حسب نوع الملف، وفي Excel حدد اسم الشيت إذا كان هناك أكثر من واحد. تأكد أن الأعمدة خرجت بأسمائها لا «column_1».', 'It takes binary and outputs items: CSV and XLSX (a row = an item), PDF (the text), JSON, HTML, ICS. Pick the operation by file type, and for Excel set the sheet name if there are several. Check the columns came out as names, not «column_1».'),
          'Read/Write Files (read orders.xlsx) → Extract From File: XLSX, sheet "September"\n→ 240 items { order_id, customer, total }'),
        L(B('Convert to File', 'Convert to File'),
          B('العكس: عناصر ← ملف CSV أو XLSX أو JSON أو HTML أو text، أو binary من base64. يخرج الملف في `data` ويمكنك إرساله بالبريد أو رفعه. حدد اسم الملف بتعبير فيه التاريخ حتى لا تُكتب التقارير فوق بعضها.', 'The reverse: items → a CSV, XLSX, JSON, HTML or text file, or binary from base64. The file comes out in `data` so you can email or upload it. Set the file name with an expression including the date so reports do not overwrite each other.'),
          'Convert to File: XLSX, File Name: report-{{ $now.toFormat("yyyy-MM-dd") }}.xlsx\n→ Gmail: attach data'),
        L(B('binary في Code node', 'Binary in a Code node'),
          B('`$input.item.binary` يعرض لك الملفات. لتحويل نص إلى ملف: أنشئ `Buffer` وضعه بصيغة base64 في `binary.data.data` مع `mimeType` و`fileName`، أو استخدم `this.helpers.prepareBinaryData(buffer, name)` الأسهل. وللقراءة: `this.helpers.getBinaryDataBuffer(i, \'data\')`.', '`$input.item.binary` shows the files. To turn text into a file: make a `Buffer` and put it as base64 into `binary.data.data` with `mimeType` and `fileName`, or use the easier `this.helpers.prepareBinaryData(buffer, name)`. To read: `this.helpers.getBinaryDataBuffer(i, \'data\')`.'),
          "const csv = 'id,total\\n1,300\\n';\nconst data = await this.helpers.prepareBinaryData(Buffer.from(csv), 'mini.csv', 'text/csv');\nreturn [{ json: {}, binary: { data } }];")
      ],
      practice: [
        B('اقرأ ملف Excel فيه شيتان، كل شيت في فرع.', 'Read an Excel file with two sheets, each in its own branch.'),
        B('استخرج النص من PDF فاتورة وابحث فيه عن الإجمالي بـ regex.', 'Extract the text from an invoice PDF and find the total with a regex.'),
        B('حوّل 100 عنصر إلى XLSX باسم فيه التاريخ وأرسله إلى نفسك.', 'Turn 100 items into an XLSX named with the date and email it to yourself.'),
        B('أنشئ ملف CSV صغيراً من Code node بـ prepareBinaryData.', 'Create a small CSV file from a Code node with prepareBinaryData.')
      ],
      words: [
        W('file parsing', 'قراءة محتوى ملف وتحويله لبيانات', 'reading a file’s content and turning it into data', 'File parsing turns the XLSX rows into items.'),
        W('file export', 'تحويل البيانات إلى ملف ترسله أو تحفظه', 'turning data into a file to send or store', 'The file export creates the weekly report.'),
        W('spreadsheet file', 'ملف جداول مثل Excel', 'a table file such as Excel', 'Send the totals as a spreadsheet file.'),
        W('binary helper', 'دالة مساعدة تنشئ الملفات أو تقرؤها في Code node', 'a helper that creates or reads files in a Code node', 'Use the binary helper to attach the CSV.'),
        W('sheet tab', 'ورقة واحدة داخل ملف Excel', 'one worksheet inside an Excel file', 'Read the September sheet tab.')
      ],
      read: ['lib:n8n Docs: Extract from File', 'lib:n8n Docs: Convert to File'],
      challenge: B('أنشئ «محوّل تقارير»: فورم يرفع ملف Excel أو CSV، ثم ينظّف الـ workflow الأعمدة، ويحسب إجمالي كل عميل، ويُرجع ملف XLSX جديداً بالبريد.', 'Build a «report converter»: a form uploads an Excel or CSV file, the workflow cleans the columns, computes a total per customer, and returns a new XLSX file by email.'),
      quiz: [
        Q(B('لكي تحوّل PDF إلى نص:', 'To turn a PDF into text:'), [['Extract From File (PDF)', 'Extract From File (PDF)'], ['Convert to File', 'Convert to File'], ['Edit Fields', 'Edit Fields']], 0, B('من ملف إلى عناصر.', 'From a file to items.')),
        Q(B('اسم التقرير فيه التاريخ:', 'The report name includes the date so:'), [['ألا تُكتب الملفات فوق بعضها', 'files do not overwrite each other'], ['ليكون أجمل', 'it looks nicer'], ['لأن n8n يطلب ذلك', 'n8n requires it']], 0, B('كل يوم ملف جديد.', 'One file per day.')),
        Q(B('أسهل طريقة لإنشاء ملف في Code node:', 'The easiest way to make a file in a Code node:'), [['prepareBinaryData', 'prepareBinaryData'], ['JSON.stringify فقط', 'only JSON.stringify'], ['console.log', 'console.log']], 0, B('يضبط الاسم والنوع.', 'It sets the name and type.'))
      ] },

    { title: B('Merge المتقدم', 'Advanced Merge'),
      goal: B('تدمج مصدرين بمفاتيح متعددة وتعرف ماذا تفعل بما ليس له مقابل.', 'Merge two sources on several keys and know what to do with non-matches.'),
      learn: [
        L(B('أنواع الخرج في Combine by matching fields', 'Output types when combining by matching fields'),
          B('**Keep Matches** (التي لها مقابل فقط)، **Keep Non-Matches** (التي ليس لها)، **Keep Everything**، و**Enrich Input 1/2** (المدخل كله + بيانات من الثاني إن وُجدت — مثل LEFT JOIN). اختر حسب السؤال: «من اشترى؟» أم «من لم يشترِ؟».', '**Keep Matches** (only those with a match), **Keep Non-Matches** (those without), **Keep Everything**, and **Enrich Input 1/2** (all of one input + data from the other when found — like a LEFT JOIN). Choose by the question: «who bought?» or «who did not buy?».'),
          'Customers (input 1) + Orders this month (input 2), match on customer_id\nKeep Non-Matches → customers who did not order → win-back campaign'),
        L(B('أكثر من مفتاح', 'More than one key'),
          B('أحياناً تحتاج المطابقة إلى حقلين: (`sku`، `warehouse`) أو (`email`، `month`). في Merge أضف أكثر من زوج حقول. وإذا اختلف شكل الحقول (`Sara@X.com` و`sara@x.com`)، فوحّدها أولاً بـ Edit Fields (lowercase، trim).', 'Sometimes matching needs two fields: (`sku`, `warehouse`) or (`email`, `month`). In Merge add more than one field pair. If the fields differ in form (`Sara@X.com` vs `sara@x.com`), normalise them first with Edit Fields (lowercase, trim).'),
          'Fields to match: sku = sku, warehouse = warehouse\nbefore: Edit Fields → email = {{ $json.email.trim().toLowerCase() }}'),
        L(B('التكرار في المطابقة', 'Duplicates in matching'),
          B('إذا كان في المدخل الثاني أكثر من صف للمفتاح نفسه (عميل لديه 3 طلبات)، يُخرج الدمج صفاً لكل تطابق — أي يتكرر العميل 3 مرات. إذا أردت صفاً واحداً، فجمّع الثاني أولاً (Summarize) ثم ادمج.', 'If the second input has several rows for the same key (a customer with 3 orders), the merge outputs a row per match — the customer appears 3 times. If you want one row, aggregate the second input first (Summarize), then merge.'),
          'Orders → Summarize (split by customer_id: count, sum total)\n→ Merge with Customers (Enrich Input 1) → one row per customer')
      ],
      practice: [
        B('استخرج العملاء الذين لم يشتروا هذا الشهر بـ Keep Non-Matches.', 'Find customers who did not buy this month with Keep Non-Matches.'),
        B('ادمج المخزون مع المنتجات بمفتاحين (sku + المخزن).', 'Merge stock with products on two keys (sku + warehouse).'),
        B('جرّب الدمج قبل توحيد عناوين البريد وبعده وقارن عدد التطابقات.', 'Try the merge before and after normalising emails and compare the match counts.'),
        B('أضف Summarize قبل الدمج ليكون كل عميل صفاً واحداً.', 'Summarize before merging so each customer is one row.')
      ],
      words: [
        W('enrich', 'تضيف بيانات من مصدر آخر إلى عناصرك', 'to add data from another source to your items', 'Enrich the leads with company data.'),
        W('non-match', 'عنصر لم يجد مقابلاً في المصدر الآخر', 'an item with no partner in the other source', 'Keep the non-matches for follow-up.'),
        W('composite key', 'مفتاح من أكثر من حقل', 'a key made of more than one field', 'sku + warehouse is a composite key.'),
        W('fan-out rows', 'صفوف تتكرر عندما يكون للمفتاح أكثر من مقابل', 'rows that repeat when a key has several matches', 'Summarize first to avoid fan-out rows.'),
        W('normalise', 'توحّد شكل القيم قبل المقارنة', 'to make values the same form before comparing', 'Normalise emails to lowercase.')
      ],
      read: ['lib:n8n Docs: Merge node', 'lib:n8n Docs: Merging data'],
      challenge: B('أنشئ تقرير «عملاء يحتاجون إلى متابعة»: ادمج العملاء مع الطلبات والتذاكر المفتوحة، واستخرج: من لم يشتروا منذ 60 يوماً، ومن لديهم تذكرة مفتوحة، مع إجمالي مشترياتهم.', 'Build a «customers needing follow-up» report: merge customers with orders and open tickets, and output: those with no purchase in 60 days and those with an open ticket, with their total spend.'),
      quiz: [
        Q(B('«من لم يشترِ؟» يناسبه:', '«Who did not buy?» suits:'), [['Keep Non-Matches', 'Keep Non-Matches'], ['Keep Matches', 'Keep Matches'], ['Append', 'Append']], 0, B('من ليس لهم طلبات.', 'Those with no orders.')),
        Q(B('عميل له 3 طلبات يظهر بعد الدمج:', 'A customer with 3 orders appears after the merge:'), [['3 مرات', '3 times'], ['مرة واحدة', 'once'], ['ولا مرة واحدة', 'not at all']], 0, B('صف لكل تطابق.', 'A row per match.')),
        Q(B('عناوين البريد بحروف مختلفة لا تتطابق. الحل:', 'Emails in different cases do not match. Fix:'), [['توحيدها قبل الدمج', 'normalise them before merging'], ['تغيير وضع Merge', 'change the Merge mode'], ['تتركها', 'leave them']], 0, B('lowercase وtrim.', 'lowercase and trim.'))
      ] },

    { title: B('التجميع والتلخيص', 'Aggregating and summarising'),
      goal: B('تحوّل آلاف الصفوف إلى أرقام مفهومة بنودز من دون كود.', 'Turn thousands of rows into clear numbers with nodes, no code.'),
      learn: [
        L(B('Summarize = Group By', 'Summarize = Group By'),
          B('نود **Summarize**: «Fields to Split By» مثل GROUP BY (مثلاً city)، و«Fields to Summarize» بالعملية: Sum، Count، Count Unique، Average، Min، Max، Concatenate. النتيجة عنصر لكل مجموعة. أسرع وأوضح من Code في أغلب التقارير.', 'The **Summarize** node: «Fields to Split By» works like GROUP BY (for example city), and «Fields to Summarize» with an operation: Sum, Count, Count Unique, Average, Min, Max, Concatenate. The result is one item per group. Faster and clearer than Code for most reports.'),
          'Summarize\n  Split by: city, month\n  total → Sum · order_id → Count · customer_id → Count Unique'),
        L(B('Aggregate: الكل في عنصر واحد', 'Aggregate: everything in one item'),
          B('**Aggregate** يجمع حقلاً من كل العناصر في قائمة داخل عنصر واحد (`emails: [...]`)، أو كل البيانات (All Item Data). مفيد قبل بريد واحد فيه جدول، أو قبل طلب API يأخذ قائمة. وعكسه **Split Out** يفك القائمة إلى عناصر.', '**Aggregate** gathers a field from every item into a list inside one item (`emails: [...]`), or all the data (All Item Data). Useful before one email with a table, or before an API call that takes a list. The reverse, **Split Out**, unpacks a list into items.'),
          '120 items → Aggregate (All Item Data → "rows") → 1 item { rows: [...] }\n→ HTML node builds one table → one email'),
        L(B('تقرير من دون كود', 'A report without code'),
          B('سلسلة كلاسيكية: Get rows ← Filter (الفترة) ← Summarize (حسب المدينة) ← Sort (تنازلي) ← Limit (أعلى 5) ← Aggregate ← HTML (جدول) ← Gmail. كل خطوة واضحة ويسهل اختبارها.', 'A classic chain: Get rows → Filter (the period) → Summarize (by city) → Sort (descending) → Limit (top 5) → Aggregate → HTML (a table) → Gmail. Every step is clear and easy to test.'),
          'Get orders → Filter (this week) → Summarize (city: sum total) → Sort desc → Limit 5\n→ Aggregate → HTML table → Gmail "Top 5 cities"')
      ],
      practice: [
        B('أنشئ تقرير مبيعات أسبوعياً حسب المدينة بهذه السلسلة.', 'Build a weekly sales report by city with this chain.'),
        B('احسب Count Unique للعملاء لكل شهر.', 'Compute Count Unique of customers per month.'),
        B('اجمع عناوين بريد المشتركين في قائمة واحدة وأرسلها إلى API.', 'Aggregate subscribers’ emails into one list and send it to an API.'),
        B('فك قائمة المنتجات داخل طلب بـ Split Out ثم اجمعها من جديد.', 'Unpack a product list inside an order with Split Out and aggregate it back.')
      ],
      words: [
        W('split by', 'الحقل الذي تُقسَّم المجموعات على أساسه', 'the field you divide the groups by', 'Split by city to get a total per city.'),
        W('count unique', 'عدد القيم المختلفة', 'the number of different values', 'Count unique customers, not orders.'),
        W('single list', 'كل العناصر مجموعة في قائمة واحدة', 'every item gathered into one list', 'Aggregate the rows into a single list.'),
        W('leaderboard', 'ترتيب لأعلى النتايج', 'a ranking of the top results', 'The email shows a leaderboard of cities.'),
        W('rollup', 'تجميع أرقام تفصيلية لأرقام أعلى', 'combining detailed numbers into higher-level totals', 'A monthly rollup of daily sales.')
      ],
      read: ['lib:n8n Docs: Summarize', 'lib:n8n Docs: Aggregate'],
      challenge: B('أنشئ تقرير إدارة أسبوعياً من دون أي Code node: إجمالي المبيعات، أعلى 5 منتجات، عدد العملاء الجدد، ومتوسط الطلب، في بريد HTML واحد بجداول.', 'Build a weekly management report without a single Code node: total sales, top 5 products, new customer count and average order, in one HTML email with tables.'),
      quiz: [
        Q(B('يتم GROUP BY في n8n بـ:', 'GROUP BY in n8n is done with:'), [['Summarize (Split By)', 'Summarize (Split By)'], ['Merge', 'Merge'], ['Wait', 'Wait']], 0, B('Fields to Split By.', 'Fields to Split By.')),
        Q(B('تريد بريداً واحداً فيه جدول لـ 120 عنصراً:', 'You want one email with a table of 120 items:'), [['Aggregate قبل البريد', 'Aggregate before the email'], ['120 بريداً', '120 emails'], ['Split Out', 'Split Out']], 0, B('عنصر واحد = بريد واحد.', 'One item = one email.')),
        Q(B('عدد العملاء المختلفين:', 'The number of different customers:'), [['Count Unique', 'Count Unique'], ['Count', 'Count'], ['Sum', 'Sum']], 0, B('Count يعد الطلبات.', 'Count counts orders.'))
      ] },

    { title: B('بيانات كبيرة من دون أن تنفد الذاكرة', 'Big data without running out of memory'),
      goal: B('تعالج عشرات الآلاف من الصفوف بأمان.', 'Process tens of thousands of rows safely.'),
      learn: [
        L(B('لماذا تنفد الذاكرة', 'Why memory runs out'),
          B('كل نود تحتفظ بخرجها في الذاكرة حتى نهاية التشغيل، ويُحفظ أيضاً في سجل التنفيذ. 50 ألف صف × 20 نود = ذاكرة كثيرة. العلامة: يتوقف التنفيذ فجأة أو تظهر رسالة «Out of memory». والحل: قسّم.', 'Each node keeps its output in memory until the run ends, and it is also saved in the execution log. 50k rows × 20 nodes = a lot of memory. The sign: the run stops suddenly or says «Out of memory». The fix: cut it into pieces.'),
          '50,000 rows → 1 workflow with 15 nodes → 💥 memory\n50,000 rows → orchestrator → 100 batches × 500 → sub-workflow each → ✓'),
        L(B('دفعات في sub-workflows', 'Batches in sub-workflows'),
          B('المنسّق يجلب IDs فقط (خفيفة)، ويقسّمها إلى دفعات (Loop Over Items بحجم 500)، ويرسل كل دفعة إلى sub-workflow يجلب التفاصيل ويعالج ويُرجع ملخصاً صغيراً. تُفرَّغ ذاكرة الـ sub-workflow بعد كل دفعة. واجعل الـ sub-workflow يُرجع العدد لا البيانات كلها.', 'The orchestrator fetches only IDs (light), splits them into batches (Loop Over Items, size 500), and sends each batch to a sub-workflow that fetches details, processes, and returns a small summary. The sub-workflow’s memory is freed after each batch. Return a count, not all the data.'),
          'Get IDs (50k) → Loop Over Items (500) → Execute Workflow [Process batch]\n  ← returns { processed: 500, failed: 2 }'),
        L(B('خفّف سجل التنفيذ', 'Lighten the execution log'),
          B('في إعدادات الـ workflow يمكنك عدم حفظ بيانات التنفيذات الناجحة (Save successful production executions: off) — وهذا يوفّر مساحة كبيرة. وعلى الخادم: `EXECUTIONS_DATA_PRUNE=true` و`EXECUTIONS_DATA_MAX_AGE` بالساعات ليُمسح القديم تلقائياً.', 'In the workflow settings you can stop saving data of successful runs (Save successful production executions: off) — this saves a lot of space. On the server: `EXECUTIONS_DATA_PRUNE=true` and `EXECUTIONS_DATA_MAX_AGE` in hours so old runs are deleted automatically.'),
          'Workflow settings → Save successful production executions: Do not save\nEXECUTIONS_DATA_PRUNE=true\nEXECUTIONS_DATA_MAX_AGE=336   # 14 days')
      ],
      practice: [
        B('أنشئ 20 ألف عنصر وهمي وشغّلها في workflow واحد وقس الوقت.', 'Make 20k fake items, run them in one workflow and time it.'),
        B('أعد العمل نفسه بمنسّق ودفعات 500 وقارن.', 'Redo the same work with an orchestrator and batches of 500 and compare.'),
        B('اجعل الـ sub-workflow يُرجع ملخصاً فقط.', 'Make the sub-workflow return only a summary.'),
        B('أوقف حفظ التنفيذات الناجحة لـ workflow كبير.', 'Turn off saving successful runs for a big workflow.')
      ],
      words: [
        W('out of memory', 'نفدت الذاكرة وتوقف البرنامج', 'memory ran out and the program stopped', 'The run failed with out of memory.'),
        W('chunked processing', 'معالجة البيانات على أجزاء صغيرة', 'processing data in small pieces', 'Chunked processing keeps memory low.'),
        W('prune', 'تمسح البيانات القديمة بانتظام', 'to delete old data regularly', 'Prune executions older than 14 days.'),
        W('execution data', 'البيانات المحفوظة عن كل تشغيل', 'the data saved about each run', 'Execution data takes most of the disk.'),
        W('lightweight', 'خفيف ولا يستهلك موارد كثيرة', 'light, not using many resources', 'Pass lightweight IDs to the batches.')
      ],
      read: ['lib:n8n Docs: Memory-related errors', { lib: 'n8n Docs: Execution data', what: B('اقرأ عن حفظ بيانات التنفيذ وتنظيفها.', 'Read about saving and pruning execution data.') }],
      challenge: B('عالج 50 ألف صف (من ملف أو قاعدة بيانات) بمنسّق ودفعات، وسجّل لكل دفعة الوقت والعدد، وتأكد أنه لم تفشل دفعة من دون تسجيل.', 'Process 50k rows (from a file or database) with an orchestrator and batches, record time and count per batch, and make sure no batch fails without being recorded.'),
      quiz: [
        Q(B('لماذا توفّر الدفعات في sub-workflow الذاكرة؟', 'Why do batches in a sub-workflow save memory?'), [['تُفرَّغ ذاكرة كل دفعة بعدها', 'each batch’s memory is freed after it'], ['الـ sub-workflow أسرع', 'sub-workflows are faster'], ['لا توفّر', 'they do not']], 0, B('ليس كله في تشغيل واحد.', 'Not everything in one run.')),
        Q(B('المفترض أن يُرجع الـ sub-workflow:', 'The sub-workflow should return:'), [['ملخص صغير', 'a small summary'], ['كل البيانات', 'all the data'], ['ملفات', 'files']], 0, B('ليبقى المنسّق خفيفاً.', 'So the orchestrator stays light.')),
        Q(B('`EXECUTIONS_DATA_PRUNE=true` يقوم بـ:', '`EXECUTIONS_DATA_PRUNE=true` does:'), [['مسح التنفيذات القديمة', 'deletes old executions'], ['تسريع الـ API', 'speeds up the API'], ['إيقاف n8n', 'stops n8n']], 0, B('مع MAX_AGE.', 'With MAX_AGE.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('نظام بيانات كامل: ملفات داخلة، ودمج، وتلخيص، وملفات خارجة.', 'A complete data system: incoming files, merging, summarising and outgoing files.'),
      review: [
        B('العنصر = json + binary، وأسماء الـ binary، ووضع filesystem.', 'An item = json + binary, binary names, and filesystem mode.'),
        B('Extract From File وConvert to File وprepareBinaryData.', 'Extract From File, Convert to File and prepareBinaryData.'),
        B('Merge: Keep Non-Matches، Enrich، مفاتيح متعددة، وتوحيد القيم.', 'Merge: Keep Non-Matches, Enrich, several keys, and normalising values.'),
        B('Summarize وAggregate وSplit Out وتقرير من دون كود.', 'Summarize, Aggregate, Split Out and a report without code.'),
        B('بيانات كبيرة: منسّق ودفعات وتنظيف سجل التنفيذ.', 'Big data: an orchestrator, batches and pruning execution data.')
      ],
      project: B('ابنِ «مركز تقارير المبيعات»: كل يوم صباحاً يقرأ ملفات Excel من مجلد Drive (ملف لكل فرع)، ويدمجها مع بيانات العملاء، ويلخّص حسب الفرع والمنتج، ويستخرج العملاء الذين لم يشتروا منذ 30 يوماً، ويرسل بريد HTML بجداول + ملف XLSX مرفقاً. يتحمّل 50 ألف صف على دفعات.', 'Build a «sales report hub»: every morning it reads Excel files from a Drive folder (one per branch), merges them with customer data, summarises by branch and product, lists customers with no purchase in 30 days, and sends an HTML email with tables + an attached XLSX. It handles 50k rows with batches.'),
      test: [
        Q(B('الملفات في العنصر في:', 'Files on an item live in:'), [['binary', 'binary'], ['json', 'json'], ['params', 'params']], 0, B('json للبيانات.', 'json is for data.')),
        Q(B('اسم أول مرفق بريد غالباً:', 'The first email attachment is usually named:'), [['attachment_0', 'attachment_0'], ['file1', 'file1'], ['data_1', 'data_1']], 0, B('انظر تبويب Binary.', 'Check the Binary tab.')),
        Q(B('ملفات كبيرة على خادمك:', 'Big files on your server:'), [['N8N_DEFAULT_BINARY_DATA_MODE=filesystem', 'N8N_DEFAULT_BINARY_DATA_MODE=filesystem'], ['ذاكرة أكبر فقط', 'just more memory'], ['ملفات أصغر', 'smaller files']], 0, B('على القرص.', 'On disk.')),
        Q(B('من عناصر إلى ملف Excel:', 'Items to an Excel file:'), [['Convert to File', 'Convert to File'], ['Extract From File', 'Extract From File'], ['Merge', 'Merge']], 0, B('العكس هو Extract.', 'The reverse is Extract.')),
        Q(B('يُسمى LEFT JOIN في Merge:', 'A LEFT JOIN in Merge is called:'), [['Enrich Input 1', 'Enrich Input 1'], ['Keep Matches', 'Keep Matches'], ['Append', 'Append']], 0, B('كل المدخل الأول.', 'All of input 1.')),
        Q(B('مفتاح من sku والمخزن يُسمى:', 'A key made of sku and warehouse is a:'), [['composite key', 'composite key'], ['primary node', 'primary node'], ['flag', 'flag']], 0, B('أكثر من حقل.', 'More than one field.')),
        Q(B('ليبقى كل عميل صفاً واحداً بعد الدمج:', 'So each customer is one row after merging:'), [['Summarize الطلبات قبل الدمج', 'Summarize the orders before merging'], ['Append', 'Append'], ['Wait', 'Wait']], 0, B('جمّع أولاً.', 'Aggregate first.')),
        Q(B('Count Unique على customer_id يُخرج:', 'Count Unique on customer_id gives:'), [['عدد العملاء المختلفين', 'the number of different customers'], ['عدد الطلبات', 'the number of orders'], ['مجموع المال', 'the money total']], 0, B('من دون تكرار.', 'Without repeats.')),
        Q(B('Aggregate (All Item Data) يخرج:', 'Aggregate (All Item Data) outputs:'), [['عنصر واحد فيه قائمة', 'one item holding a list'], ['عنصر لكل صف', 'an item per row'], ['ملف', 'a file']], 0, B('مفيد قبل إيميل واحد.', 'Useful before one email.')),
        Q(B('50 ألف صف في workflow واحد بـ 15 نود:', '50k rows in one workflow with 15 nodes:'), [['خطر على الذاكرة', 'a memory risk'], ['جيد دائماً', 'always fine'], ['أسرع', 'faster']], 0, B('قسّم إلى دفعات.', 'Cut it into batches.')),
        Q(B('المنسّق يرسل إلى الدفعات:', 'The orchestrator sends the batches:'), [['IDs خفيفة', 'light IDs'], ['كل البيانات', 'all the data'], ['لا شيء', 'nothing']], 0, B('التفاصيل داخل الدفعة.', 'Details are fetched inside the batch.')),
        Q(B('توفير مساحة سجل التنفيذات:', 'Saving execution log space:'), [['لا تحفظ الناجحة + prune', 'do not save successful runs + prune'], ['احذف n8n', 'delete n8n'], ['أوقف الـ workflows', 'turn off workflows']], 0, B('إعدادات + متغيّرات بيئة.', 'Settings + environment variables.'))
      ] }
  ]
};
