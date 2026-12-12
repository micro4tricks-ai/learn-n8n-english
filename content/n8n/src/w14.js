// n8n week 14 — Files: CSV, Excel and PDF.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('متوسط', 'Intermediate'),
  title: B('الملفات: CSV وExcel وPDF', 'Files: CSV, Excel and PDF'),
  goal: B('تتعامل مع أي ملف يصلك: تقرأ وتكتب CSV وExcel من غير مشاكل encoding أو تواريخ، وتستخرج النص من PDF (حتى المصوّر)، وتنشئ PDF من HTML، وتخزّن الملفات في Drive أو S3 أو FTP.',
          'Handle any file you receive: read and write CSV and Excel without encoding or date problems, extract text from PDFs (even scanned ones), generate PDFs from HTML, and store files in Drive, S3 or FTP.'),
  days: [
    { title: B('الملفات في n8n', 'Files in n8n'),
      goal: B('تفهم كيف يتعامل n8n مع الملفات، وتقرأ وتكتب من القرص.', 'Understand how n8n holds files, and read and write from disk.'),
      learn: [
        { h: B('binary = ملف', 'Binary = a file'),
          p: B('الملف في n8n يكون داخل الـ item تحت binary، وله اسم (data غالباً)، وfileName، وmimeType، وfileExtension، وحجم. وقد يكون الـ json الخاص به فارغاً.', 'In n8n a file lives on the item under binary, with a name (usually data), fileName, mimeType, fileExtension and size. Its json can be empty.'),
          ex: 'binary.data: { fileName: "sales.csv", mimeType: "text/csv", fileSize: "12 kB" }' },
        { h: B('القرص', 'The disk'),
          p: B('على n8n self-hosted: Read/Write Files from Disk يقرأ ويكتب ملفات على السيرفر. على n8n Cloud لا يوجد قرص تكتب عليه؛ استخدم Drive أو S3.', 'On self-hosted n8n: Read/Write Files from Disk reads and writes files on the server. On n8n Cloud there\'s no disk to write to; use Drive or S3.'),
          ex: 'Read Files from Disk: /data/inbox/*.csv' },
        { h: B('الذاكرة', 'Memory'),
          p: B('الملفات الكبيرة تستهلك الذاكرة. على السيرفر اضبط N8N_DEFAULT_BINARY_DATA_MODE=filesystem لكي تُخزَّن الملفات على القرص وليس في الذاكرة.', 'Large files eat memory. On a server set N8N_DEFAULT_BINARY_DATA_MODE=filesystem so files are stored on disk, not in memory.'),
          ex: 'N8N_DEFAULT_BINARY_DATA_MODE=filesystem' }
      ],
      practice: [
        B('نزّل ملفاً بـ HTTP Request (Response Format: File) وشاهد الـ binary.', 'Download a file with HTTP Request (Response Format: File) and inspect the binary.'),
        B('غيّر اسم الـ binary property من data إلى report وتعامل معه.', 'Rename the binary property from data to report and work with it.'),
        B('إذا كان self-hosted: اقرأ ملفات مجلد بـ Read Files from Disk.', 'If self-hosted: read a folder\'s files with Read Files from Disk.'),
        B('اكتب ملفاً نصياً على القرص وتأكّد أنه أُنشئ.', 'Write a text file to disk and confirm it exists.')
      ],
      words: [
        { t: 'Read/Write Files from Disk', m: B('node تقرأ وتكتب ملفات على السيرفر (self-hosted)', 'a node that reads and writes files on the server (self-hosted)'), ex: 'Write to /data/out/report.csv' },
        { t: 'MIME type', m: B('نوع الملف الرسمي مثل text/csv', 'a file\'s official type, such as text/csv'), ex: 'application/pdf' },
        { t: 'fileName', m: B('اسم الملف داخل binary', 'the file name inside binary'), ex: 'sales-2026-09.csv' },
        { t: 'binary data mode', m: B('مكان تخزين الملفات: الذاكرة أو القرص', 'where files are stored: memory or disk'), ex: 'filesystem for large files' },
        { t: 'Response Format: File', m: B('خيار HTTP Request ينزّل الرد كملف', 'an HTTP Request option that saves the response as a file'), ex: 'Download a PDF invoice.' }],
      read: ['lib:n8n Docs: Environment variables', 'lib:n8n Docs: Data structure'],
      challenge: B('أنشئ workflow ينزّل 3 ملفات مختلفة (CSV وPDF وصورة) من URLs، ويسميها بتاريخ اليوم، ويرسلها على Telegram.', 'Build a workflow that downloads 3 different files (a CSV, a PDF and an image) from URLs, names them with today\'s date, and sends them on Telegram.'),
      quiz: [
        { q: B('الملف في الـ item يكون تحت:', 'A file on an item lives under:'), o: ['binary', 'json', 'headers'], a: 0, why: B('binary.data غالباً.', 'Usually binary.data.') },
        { q: B('على n8n Cloud تخزّن الملفات في:', 'On n8n Cloud store files in:'), o: [B('Drive أو S3', 'Drive or S3'), B('القرص', 'the disk'), B('الذاكرة للأبد', 'memory forever')], a: 0, why: B('لا يوجد قرص.', 'There\'s no disk.') },
        { q: B('ملفات كبيرة تعطّل السيرفر:', 'Large files crash the server:'), o: ['binary data mode = filesystem', 'more Wait', 'smaller sheet'], a: 0, why: B('على القرص وليس في الذاكرة.', 'On disk, not in memory.') }
      ] },

    { title: B('CSV من غير مشاكل', 'CSV without trouble'),
      goal: B('تقرأ وتكتب CSV بشكل صحيح: الفاصل، والـ encoding، والعلامات، والأمان.', 'Read and write CSV correctly: delimiter, encoding, quotes and safety.'),
      learn: [
        { h: B('الفاصل والـ encoding', 'Delimiter and encoding'),
          p: B('Excel في بلاد كثيرة يستخدم ; وليس ,. والعربية تحتاج إلى UTF-8، وExcel يفتحها بشكل صحيح إذا كان فيها BOM. في Extract From File حدد الـ delimiter والـ encoding.', 'Excel in many countries uses ; instead of ,. Arabic needs UTF-8, and Excel opens it correctly only with a BOM. In Extract From File, set the delimiter and encoding.'),
          ex: 'Convert to File (CSV) → Options: Include BOM (for Excel + Arabic)' },
        { h: B('العلامات والفواصل داخل القيم', 'Quotes and commas inside values'),
          p: B('القيمة التي فيها فاصلة يجب أن تكون بين "": "Cairo, Egypt". والـ tools الجاهزة تفعل هذا تلقائياً؛ لا تنشئ CSV بـ join يدوي.', 'A value containing a comma must be in quotes: "Cairo, Egypt". The built-in tools do this; don\'t build CSV with a manual join.'),
          ex: 'name,address\nAli,"Cairo, Egypt"' },
        { h: B('CSV injection', 'CSV injection'),
          p: B('القيمة التي تبدأ بـ = أو + أو - أو @ قد ينفّذها Excel كمعادلة. إذا كانت البيانات من المستخدمين، فضع \' قبلها أو امنعها.', 'A value starting with =, +, - or @ may be executed by Excel as a formula. If the data comes from users, prefix it with \' or block it.'),
          ex: '=HYPERLINK("http://evil") → \'=HYPERLINK(…)' }
      ],
      practice: [
        B('اقرأ CSV بفاصل ; وCSV عربي UTF-8.', 'Read a CSV with ; as the delimiter and an Arabic UTF-8 CSV.'),
        B('اكتب CSV فيه نص عربي وافتحه في Excel مع BOM ومن غيره.', 'Write a CSV containing Arabic and open it in Excel with and without a BOM.'),
        B('اكتب CSV فيه قيمة بفاصلة وتأكّد أنه سليم.', 'Write a CSV with a value containing a comma and check it is valid.'),
        B('أنشئ خطوة تحمي من CSV injection.', 'Add a step that protects against CSV injection.')
      ],
      words: [
        { t: 'UTF-8 BOM', m: B('علامة في أول الملف تجعل Excel يقرأ UTF-8 بشكل صحيح', 'a marker at the start of a file that makes Excel read UTF-8 correctly'), ex: 'Include BOM for Arabic CSVs.' },
        { t: 'quoted field', m: B('قيمة بين علامات تنصيص لأن فيها فاصلة', 'a value in quotes because it contains a comma'), ex: '"Cairo, Egypt"' },
        { t: 'CSV injection', m: B('قيمة تُنفَّذ كمعادلة عندما تُفتح في Excel', 'a value executed as a formula when opened in Excel'), ex: 'Values starting with =' },
        { t: 'delimiter (, ;)', m: B('العلامة التي تفصل الأعمدة', 'the character that separates columns'), ex: 'European Excel uses ;' },
        { t: 'row count check', m: B('تتأكد أن عدد الصفوف منطقي بعد القراءة', 'checking the number of rows makes sense after reading'), ex: 'Expected ~500, got 3 → alert' }],
      read: ['lib:n8n Docs: Data transformation functions', { lib: 'Real Python', what: B('ابحث عن «Reading and Writing CSV Files» واقرأ الجزء عن الـ quoting.', 'Search for "Reading and Writing CSV Files" and read the quoting part.') }],
      challenge: B('أنشئ «CSV importer» يستقبل ملفاً من فورم، ويتأكد من الأعمدة المطلوبة وعدد الصفوف، ويرفض الملف إذا كانت فيه مشاكل برسالة واضحة، ويُدخل الصحيح في Postgres.', 'Build a "CSV importer" that takes a file from a form, checks required columns and the row count, rejects bad files with a clear message, and loads good ones into Postgres.'),
      quiz: [
        { q: B('تظهر العربية في CSV كعلامات غريبة في Excel:', 'Arabic in a CSV looks garbled in Excel:'), o: ['UTF-8 with BOM', 'more commas', 'a PDF'], a: 0, why: B('Excel يحتاج إلى BOM.', 'Excel needs a BOM.') },
        { q: B('قيمة "Cairo, Egypt" في CSV:', 'The value Cairo, Egypt in a CSV:'), o: [B('يجب أن تكون بين ""', 'must be quoted'), B('عادي من غير شيء', 'is fine unquoted'), B('ممنوعة', 'is forbidden')], a: 0, why: B('فيها فاصلة.', 'It contains a comma.') },
        { q: B('قيمة تبدأ بـ = من مستخدم:', 'A user value starting with =:'), o: [B('خطر CSV injection', 'a CSV injection risk'), B('عادي', 'fine'), B('أرقام', 'a number')], a: 0, why: B('معادلة.', 'A formula.') }
      ] },

    { title: B('Excel', 'Excel'),
      goal: B('تقرأ وتكتب XLSX: الـ sheets، والتواريخ، والأعمدة.', 'Read and write XLSX: sheets, dates and columns.'),
      learn: [
        { h: B('قراءة XLSX', 'Reading XLSX'),
          p: B('Extract From File ← XLSX: اختر اسم الـ sheet، وهل الصف الأول عناوين، والـ range إذا احتجت إلى جزء. وكل صف يصبح item.', 'Extract From File → XLSX: choose the sheet name, whether the first row is headers, and a range if you need part of it. Each row becomes an item.'),
          ex: 'Sheet: "Sales 2026"   Range: A1:F500   Header row: on' },
        { h: B('التواريخ في Excel', 'Dates in Excel'),
          p: B('Excel يخزن التاريخ كرقم (عدد الأيام من 1900): 45930 مثلاً. حوّله: `DateTime.fromObject({year:1899,month:12,day:30}).plus({days: n})`، أو فعّل خيار قراءة التواريخ إن وُجد.', 'Excel stores a date as a number (days since 1900), e.g. 45930. Convert it: `DateTime.fromObject({year:1899,month:12,day:30}).plus({days: n})`, or enable the read-dates option when available.'),
          ex: '45930 → 2025-09-30' },
        { h: B('كتابة XLSX', 'Writing XLSX'),
          p: B('Convert to File ← XLSX ينشئ ملفاً من الـ items، واسم الـ sheet تختاره. للتنسيق المتقدم (ألوان، معادلات) استخدم Microsoft Excel 365 node أو Google Sheets.', 'Convert to File → XLSX builds a file from the items, with a sheet name you choose. For advanced formatting (colours, formulas) use the Microsoft Excel 365 node or Google Sheets.'),
          ex: 'Items → Convert to File (XLSX, sheet "Report") → Gmail attachment' }
      ],
      practice: [
        B('اقرأ Excel فيه 2 sheets واختر واحدة.', 'Read an Excel file with 2 sheets and choose one.'),
        B('حوّل تواريخ Excel الرقمية إلى تواريخ ISO.', 'Convert Excel number dates into ISO dates.'),
        B('اكتب تقرير XLSX وأرسله بالإيميل.', 'Write an XLSX report and send it by email.'),
        B('قارن Excel file بـ Google Sheets لنفس التقرير.', 'Compare an Excel file with Google Sheets for the same report.')
      ],
      words: [
        { t: 'XLSX', m: B('صيغة ملفات Excel الحديثة', 'the modern Excel file format'), ex: 'report.xlsx' },
        { t: 'sheet name (Excel)', m: B('اسم التبويب داخل ملف Excel', 'the name of a tab inside an Excel file'), ex: 'Sheet: "Sales 2026"' },
        { t: 'Excel date serial', m: B('رقم Excel يمثل تاريخاً (أيام من 1900)', 'Excel\'s number for a date (days since 1900)'), ex: '45930' },
        { t: 'range (A1:F500)', m: B('جزء من الجدول تحدده بالخلايا', 'a part of the sheet defined by cells'), ex: 'A1:F500' },
        { t: 'Microsoft Excel 365 node', m: B('node تعمل على ملفات Excel على الإنترنت', 'a node that works with online Excel files'), ex: 'Append rows to a OneDrive workbook.' }],
      read: ['lib:n8n Docs: Luxon (التواريخ)'],
      challenge: B('أنشئ «Excel to database»: كل يوم يصل ملف Excel على الإيميل، ويُقرأ، وتُصلَّح التواريخ، ويتم التحقق من البيانات وتدخل Postgres، مع ملخص بالأعداد.', 'Build "Excel to database": each day an Excel file arrives by email; it is read, dates fixed, data validated and loaded into Postgres, with a summary of counts.'),
      quiz: [
        { q: B('ظهر التاريخ 45930:', 'A date came out as 45930:'), o: [B('رقم Excel التسلسلي، حوّله', 'an Excel serial; convert it'), B('هذا صحيح', 'correct as is'), B('خطأ', 'an error')], a: 0, why: B('أيام من 1900.', 'Days since 1900.') },
        { q: B('تقرأ sheet معينة من XLSX:', 'Read a specific sheet from XLSX:'), o: [B('تحدد sheet name', 'set the sheet name'), B('مستحيل', 'impossible'), B('Code فقط', 'only with Code')], a: 0, why: B('خيار في Extract From File.', 'An option in Extract From File.') },
        { q: B('تقرير XLSX من items:', 'An XLSX report from items:'), o: ['Convert to File (XLSX)', 'Extract From File', 'Wait'], a: 0, why: B('تحويل لملف.', 'Convert to a file.') }
      ] },

    { title: B('PDF', 'PDF'),
      goal: B('تستخرج النص من PDF، وتعرف كيف تتعامل مع المصوّر، وتنشئ PDF من HTML.', 'Extract text from PDFs, handle scanned ones, and generate PDFs from HTML.'),
      learn: [
        { h: B('النص من PDF', 'Text from a PDF'),
          p: B('Extract From File ← PDF يخرج النص إذا كان في الـ PDF text layer (أُنشئ من برنامج). ثم يستخرج regex أو AI الحقول.', 'Extract From File → PDF pulls out the text if the PDF has a text layer (made by software). Then regex or AI extracts the fields.'),
          ex: 'PDF → text → /Total:\\s*([\\d,.]+)/ → amount' },
        { h: B('PDF مصوّر', 'Scanned PDFs'),
          p: B('إذا كان الـ PDF صورة (scan)، فسيظهر النص فارغاً. يحتاج إلى OCR: خدمة OCR أو موديل AI يقرأ الصور. تأكّد: إذا كان النص فارغاً أو قليلاً جداً، فأرسله إلى OCR.', 'If the PDF is an image (a scan), the text comes out empty. You need OCR: an OCR service or an AI model that reads images. Check: if the text is empty or very short, send it to OCR.'),
          ex: 'IF text.length < 50 → OCR branch' },
        { h: B('إنشاء PDF', 'Making PDFs'),
          p: B('أسهل طريقة: تنشئ HTML (فاتورة مثلاً) وترسله إلى خدمة HTML→PDF (مثل Gotenberg التي تشغّلها في Docker، أو API خارجي). فترجع ملف PDF ترسله.', 'The easiest way: build HTML (an invoice, say) and send it to an HTML→PDF service (such as Gotenberg running in Docker, or an external API). You get back a PDF file to send.'),
          ex: 'HTML (invoice) → HTTP Request (Gotenberg, form-data) → PDF → Gmail' }
      ],
      practice: [
        B('استخرج النص من PDF فاتورة واستخرج الإجمالي بـ regex.', 'Extract text from an invoice PDF and pull the total with regex.'),
        B('جرّب PDF مصوّراً ولاحظ أن النص فارغ.', 'Try a scanned PDF and see the empty text.'),
        B('أنشئ IF يوجّه الـ PDFs المصوّرة إلى فرع OCR.', 'Add an IF that routes scanned PDFs to an OCR branch.'),
        B('أنشئ فاتورة HTML وحوّلها إلى PDF (بخدمة أو Gotenberg).', 'Build an HTML invoice and turn it into a PDF (with a service or Gotenberg).')
      ],
      words: [
        { t: 'text layer', m: B('النص الحقيقي داخل PDF الذي يمكن نسخه', 'the real, copyable text inside a PDF'), ex: 'Scans have no text layer.' },
        { t: 'OCR', m: B('قراءة النص من صورة', 'reading text from an image'), ex: 'Send scans to an OCR service.' },
        { t: 'HTML to PDF', m: B('تحويل صفحة HTML إلى ملف PDF', 'turning an HTML page into a PDF file'), ex: 'Invoices, reports' },
        { t: 'Gotenberg', m: B('خدمة مفتوحة المصدر تحوّل HTML والمستندات إلى PDF', 'an open-source service that converts HTML and documents to PDF'), ex: 'Run it with Docker.' },
        { t: 'scanned document', m: B('مستند ملتقط كصورة وليس نصاً', 'a document captured as an image, not text'), ex: 'Needs OCR.' }],
      read: [{ t: 'Gotenberg', url: 'https://gotenberg.dev/', what: B('اقرأ صفحة Chromium module (HTML → PDF).', 'Read the Chromium module page (HTML → PDF).') }, 'lib:n8n Docs: Data transformation functions'],
      challenge: B('أنشئ «invoice generator»: order من Postgres ← فاتورة HTML بتصميم بسيط ← PDF ← إيميل للعميل ← نسخة في Drive.', 'Build an "invoice generator": an order from Postgres → a simple HTML invoice → PDF → email to the customer → a copy in Drive.'),
      quiz: [
        { q: B('PDF مصوّر ظهر نصه فارغاً:', 'A scanned PDF\'s text is empty:'), o: ['OCR', 'more regex', 'Convert to File'], a: 0, why: B('لا يوجد text layer.', 'No text layer.') },
        { q: B('أسهل طريقة لإنشاء فاتورة PDF:', 'The easiest way to make a PDF invoice:'), o: [B('HTML ← خدمة HTML→PDF', 'HTML → an HTML-to-PDF service'), B('ترسمها باليد', 'draw it by hand'), B('CSV', 'CSV')], a: 0, why: B('HTML مرن.', 'HTML is flexible.') },
        { q: B('تستخرج الإجمالي من نص الفاتورة:', 'Pull the total from invoice text:'), o: ['regex or AI', 'Wait', 'Merge'], a: 0, why: B('استخراج.', 'Extraction.') }
      ] },

    { title: B('التخزين السحابي', 'Cloud storage'),
      goal: B('ترفع وتنزّل وتنظّم ملفات في Google Drive وS3 وFTP.', 'Upload, download and organise files in Google Drive, S3 and FTP.'),
      learn: [
        { h: B('Google Drive', 'Google Drive'),
          p: B('Google Drive node: Upload وDownload وSearch وCreate Folder وShare. كل مجلد له ID في الرابط. نظّم بمجلدات حسب السنة/الشهر.', 'The Google Drive node: Upload, Download, Search, Create Folder and Share. Each folder has an ID in its URL. Organise by year/month folders.'),
          ex: 'Invoices/2026/09/INV-1042.pdf' },
        { h: B('S3 وobject storage', 'S3 and object storage'),
          p: B('S3 (أو أي خدمة متوافقة مثل R2 وMinIO) تخزن الملفات بـ bucket وkey. رخيصة وجيدة للأرشيف والنسخ. والـ presigned URL رابط مؤقت لملف خاص.', 'S3 (or any compatible service such as R2 or MinIO) stores files by bucket and key. Cheap and good for archives and backups. A presigned URL is a temporary link to a private file.'),
          ex: 'bucket: my-backups   key: n8n/2026-09-28.sql' },
        { h: B('FTP وSFTP', 'FTP and SFTP'),
          p: B('ما زالت شركات كثيرة ترسل الملفات على FTP. استخدم SFTP (مشفّر) إن كان متاحاً. n8n فيه FTP node تنفّذ List وDownload وUpload.', 'Many companies still exchange files over FTP. Use SFTP (encrypted) when available. n8n\'s FTP node can List, Download and Upload.'),
          ex: 'Every hour: SFTP list /outbox → download new → process → move to /done' }
      ],
      practice: [
        B('ارفع ملفاً إلى Drive في مجلد بالتاريخ.', 'Upload a file to Drive into a date-based folder.'),
        B('ابحث عن ملفات في Drive بالاسم ونزّلها.', 'Search Drive for files by name and download them.'),
        B('إذا كان لديك S3/R2: ارفع ملفاً وأنشئ presigned URL.', 'If you have S3/R2: upload a file and create a presigned URL.'),
        B('أنشئ مسار «inbox → processed» للملفات بحيث لا تُعالج مرتين.', 'Build an "inbox → processed" flow for files so none is processed twice.')
      ],
      words: [
        { t: 'Google Drive node', m: B('node لرفع وتنزيل وتنظيم ملفات Drive', 'a node to upload, download and organise Drive files'), ex: 'Upload to folder "Invoices"' },
        { t: 'folder ID', m: B('الكود الذي يحدد مجلداً في Drive', 'the code identifying a Drive folder'), ex: 'drive.google.com/drive/folders/<ID>' },
        { t: 'S3 bucket', m: B('حاوية ملفات في object storage', 'a container for files in object storage'), ex: 'my-backups' },
        { t: 'presigned URL', m: B('رابط مؤقت لملف خاص', 'a temporary link to a private file'), ex: 'Valid for 1 hour.' },
        { t: 'SFTP', m: B('نقل ملفات مشفّر عن طريق SSH', 'encrypted file transfer over SSH'), ex: 'Prefer SFTP to plain FTP.' }],
      read: [{ lib: 'n8n Docs: Credentials', what: B('اقرأ صفحات Google Drive وS3 وFTP credentials.', 'Read the Google Drive, S3 and FTP credential pages.') }],
      challenge: B('أنشئ «document archive»: أي مرفق PDF على label معيّن يُحفظ في Drive (سنة/شهر) باسم منظم، ونسخة في S3 إن كان متاحاً، وسجل في Postgres فيه الرابط.', 'Build a "document archive": every PDF attachment with a given label is saved in Drive (year/month) with an orderly name, copied to S3 if available, and logged in Postgres with its link.'),
      quiz: [
        { q: B('رابط مؤقت لملف خاص في S3:', 'A temporary link to a private S3 file:'), o: ['presigned URL', 'public bucket', 'FTP'], a: 0, why: B('ينتهي.', 'It expires.') },
        { q: B('بدلاً من FTP العادي:', 'Instead of plain FTP:'), o: ['SFTP', 'HTTP', 'Telegram'], a: 0, why: B('مشفّر.', 'Encrypted.') },
        { q: B('لكي لا يُعالج الملف مرتين:', 'So a file isn\'t processed twice:'), o: [B('انقله إلى مجلد processed', 'move it to a processed folder'), B('اقرأه مرة أخرى', 'read it again'), B('Wait', 'Wait')], a: 0, why: B('inbox → processed.', 'inbox → processed.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 15 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 15 opens when you score 70% or more.'),
      review: [
        B('binary وfileName وmimeType، والقرص، وfilesystem mode.', 'binary, fileName and mimeType, the disk, and filesystem mode.'),
        B('CSV: delimiter، UTF-8 BOM، quoted fields، CSV injection.', 'CSV: delimiter, UTF-8 BOM, quoted fields, CSV injection.'),
        B('Excel: sheet name، range، تواريخ Excel.', 'Excel: sheet name, range, Excel dates.'),
        B('PDF: text layer، OCR، HTML→PDF.', 'PDF: text layer, OCR, HTML→PDF.'),
        B('Drive وS3 وSFTP وinbox → processed.', 'Drive, S3, SFTP and inbox → processed.')
      ],
      project: B('ابنِ «document processing pipeline»: ملفات (CSV وExcel وPDF) تصل على الإيميل أو مجلد Drive، وكل نوع يُقرأ بشكل صحيح (encoding، تواريخ، OCR للمصوّر)، ويتم التحقق من البيانات وتدخل Postgres، ويُؤرشف الملف الأصلي باسم منظم، ويُرسل تقرير يومي XLSX بالإيميل.',
                 'Build a "document processing pipeline": files (CSV, Excel and PDF) arrive by email or in a Drive folder; each type is read correctly (encoding, dates, OCR for scans); data is validated and loaded into Postgres; the original is archived with an orderly name; and a daily XLSX report is emailed.'),
      test: [
        { q: B('اسم الـ binary property الافتراضي غالباً:', 'The default binary property name is usually:'), o: ['data', 'file0', 'binary'], a: 0, why: B('binary.data.', 'binary.data.') },
        { q: B('ملفات كبيرة على السيرفر:', 'Large files on a server:'), o: ['N8N_DEFAULT_BINARY_DATA_MODE=filesystem', 'GENERIC_TIMEZONE', 'WEBHOOK_URL'], a: 0, why: B('القرص.', 'The disk.') },
        { q: B('CSV أوروبي أعمدته ملتصقة:', 'A European CSV\'s columns are stuck together:'), o: [B('غيّر الـ delimiter إلى ;', 'set the delimiter to ;'), B('احذف الملف', 'delete the file'), B('PDF', 'use PDF')], a: 0, why: B('فاصل مختلف.', 'A different separator.') },
        { q: B('عربية مكسّرة في Excel:', 'Broken Arabic in Excel:'), o: ['UTF-8 BOM', 'more columns', 'XML'], a: 0, why: B('Excel.', 'Excel.') },
        { q: B('CSV injection تبدأ بـ:', 'CSV injection starts with:'), o: ['= + - @', 'a letter', 'a space'], a: 0, why: B('معادلة.', 'A formula.') },
        { q: B('Excel date serial هو:', 'An Excel date serial is:'), o: [B('رقم الأيام من 1900', 'a count of days since 1900'), B('نص', 'text'), B('خطأ', 'an error')], a: 0, why: B('حوّله.', 'Convert it.') },
        { q: B('تقرأ جزء A1:F500 من Excel:', 'Read part A1:F500 of an Excel file:'), o: ['range', 'delimiter', 'BOM'], a: 0, why: B('نطاق.', 'A range.') },
        { q: B('نص PDF فارغ:', 'Empty PDF text:'), o: [B('غالباً مصوّر ← OCR', 'probably a scan → OCR'), B('الـ PDF سليم', 'the PDF is fine'), B('احذفه', 'delete it')], a: 0, why: B('لا يوجد text layer.', 'No text layer.') },
        { q: B('Gotenberg يفعل:', 'Gotenberg:'), o: [B('HTML → PDF', 'HTML → PDF'), B('OCR فقط', 'only OCR'), B('إيميل', 'email')], a: 0, why: B('تحويل مستندات.', 'Document conversion.') },
        { q: B('folder ID في Drive موجود في:', 'A Drive folder ID is in:'), o: [B('رابط المجلد', 'the folder URL'), B('اسم المجلد', 'the folder name'), B('الـ credential', 'the credential')], a: 0, why: B('بعد folders/.', 'After folders/.') },
        { q: B('presigned URL:', 'A presigned URL:'), o: [B('رابط مؤقت لملف خاص', 'a temporary link to a private file'), B('كلمة المرور', 'a password'), B('bucket عام', 'a public bucket')], a: 0, why: B('ينتهي.', 'It expires.') },
        { q: B('على n8n Cloud لا يوجد:', 'On n8n Cloud there is no:'), o: [B('قرص تكتب عليه ملفات', 'disk to write files to'), B('Webhook', 'Webhook'), B('Code', 'Code')], a: 0, why: B('استخدم Drive/S3.', 'Use Drive/S3.') }
      ] }
  ]
};
