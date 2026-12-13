// n8n week 5 — Google Sheets, Gmail and Telegram in depth.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('مبتدئ', 'Beginner'),
  title: B('Google Sheets وGmail وTelegram بعمق', 'Google Sheets, Gmail and Telegram in depth'),
  goal: B('تستخدم باحتراف الأدوات الثلاث التي يطلبها أغلب العملاء: تقرأ وتكتب وتحدّث في Sheets من غير تكرار، وترسل إيميلات HTML بمرفقات وتقرأ الوارد، وتنشئ بوت Telegram بأزرار وأوامر.',
          'Use the three tools most clients ask for like a pro: read, write and update Google Sheets without duplicates, send HTML emails with attachments and read incoming mail, and build a Telegram bot with buttons and commands.'),
  days: [
    { title: B('Google Sheets كقاعدة بيانات صغيرة', 'Google Sheets as a small database'),
      goal: B('تصمم شيت يصلح للأتمتة وتقرأ منه بفلاتر وتكتب فيه بشكل صحيح.', 'Design a sheet that works for automation, read it with filters and write to it correctly.'),
      learn: [
        { h: B('شكل الشيت الصحيح', 'The right sheet shape'),
          p: B('الصف الأول فيه أسماء الأعمدة (بالإنجليزية من غير مسافات غريبة)، وكل صف = سجل واحد، وعمود ID فريد، ولا توجد خلايا مدموجة ولا صفوف فارغة في الوسط. هذا يجعل n8n يقرأ كل صف كـ item.', 'A first row with column names (plain English, no odd spaces), one record per row, a unique ID column, and no merged cells or blank rows in the middle. Then n8n reads each row as an item.'),
          ex: 'id | name | email | status | created_at\n1  | Ali  | a@x.com | new | 2026-09-28' },
        { h: B('القراءة بفلتر', 'Reading with filters'),
          p: B('Get Row(s) فيه Filters: تحضر الصفوف التي status = new فقط بدلاً من الشيت كله. وهو أسرع أيضاً إذا كان الشيت كبيراً.', 'Get Row(s) has Filters: fetch only rows where status = new instead of the whole sheet. It\'s faster on big sheets too.'),
          ex: 'Operation: Get Row(s) → Filters: status = "new"' },
        { h: B('Update أم Append أم Upsert', 'Update, Append or Upsert'),
          p: B('Append = صف جديد دائماً. Update = يعدّل صفاً موجوداً بعمود مطابقة (Column to match on). Append or Update = إذا كان موجوداً يعدّله، وإلا يضيفه — وهذا ما يمنع التكرار.', 'Append = always a new row. Update = change an existing row by a match column (Column to match on). Append or Update = update if it exists, add if not — this is what prevents duplicates.'),
          ex: 'Append or Update → Column to match on: email' }
      ],
      practice: [
        B('صمم شيت «Leads» بـ 6 أعمدة وفق القواعد.', 'Design a "Leads" sheet with 6 columns following the rules.'),
        B('اقرأ الصفوف التي status = new فقط بـ Filter.', 'Read only rows with status = new using a filter.'),
        B('حدّث status إلى contacted لكل صف تمت معالجته بـ Update وعمود id.', 'Set status to contacted for each processed row with Update and the id column.'),
        B('أضف نفس الـ lead مرتين بـ Append or Update وتأكّد أنه صف واحد.', 'Add the same lead twice with Append or Update and check it stays one row.')
      ],
      words: [
        { t: 'header row', m: B('أول صف فيه أسماء الأعمدة', 'the first row, with the column names'), ex: 'n8n uses the header row as field names.' },
        { t: 'Column to match on', m: B('العمود الذي يبحث به n8n عن الصف لكي يحدّثه', 'the column n8n uses to find the row to update'), ex: 'Match on: email' },
        { t: 'Get Row(s)', m: B('عملية قراءة صفوف من الشيت، بفلاتر اختيارية', 'the operation that reads rows from a sheet, with optional filters'), ex: 'Get Row(s) → Filters: status = new' },
        { t: 'row_number', m: B('رقم الصف الذي يرجعه n8n مع كل صف', 'the row number n8n returns with each row'), ex: 'Use it to update the same row later.' },
        { t: 'spreadsheet ID', m: B('الكود الطويل في رابط الشيت الذي يحدده', 'the long code in the sheet URL that identifies it'), ex: 'docs.google.com/spreadsheets/d/<ID>/edit' }],
      read: ['lib:n8n Docs: Google Sheets node', 'lib:n8n Docs: Google credentials'],
      challenge: B('أنشئ «mini CRM» في Sheets: فورم يضيف leads من غير تكرار، وworkflow كل ساعة يرسل الجديد ويحدّث status.', 'Build a "mini CRM" in Sheets: a form adds leads without duplicates, and an hourly workflow sends the new ones and updates their status.'),
      quiz: [
        { q: B('لكي لا تضيف نفس العميل مرتين:', 'To avoid adding the same client twice:'), o: ['Append or Update', 'Append', 'Clear'], a: 0, why: B('يحدّث إذا كان موجوداً.', 'It updates when the row exists.') },
        { q: B('لماذا عمود id فريد مهم؟', 'Why does a unique id column matter?'), o: [B('لكي تحدّث الصف الصحيح', 'to update the right row'), B('للشكل', 'for looks'), B('غير مهم', 'it doesn\'t')], a: 0, why: B('المطابقة تحتاج إلى قيمة فريدة.', 'Matching needs a unique value.') },
        { q: B('خلايا مدموجة في الشيت:', 'Merged cells in the sheet:'), o: [B('تربك القراءة، ابتعد عنها', 'confuse reading; avoid them'), B('ممتازة', 'are great'), B('مطلوبة', 'are required')], a: 0, why: B('كل صف يجب أن يكون سجلاً واضحاً.', 'Each row must be a clear record.') }
      ] },

    { title: B('Gmail: إرسال احترافي', 'Gmail: sending like a pro'),
      goal: B('ترسل إيميلات HTML منسقة، بمرفقات، ولأكثر من مستلم، من غير أن تقع في السبام.', 'Send formatted HTML emails with attachments to several recipients without landing in spam.'),
      learn: [
        { h: B('HTML في الإيميل', 'HTML in email'),
          p: B('Gmail node يقبل HTML في الـ Message: `<b>`، `<p>`، `<a href>`، جداول بسيطة. اجعله بسيطاً؛ برامج الإيميل لا تدعم CSS كثيراً. وضع نسخة نصية لمن لا يعرض HTML.', 'The Gmail node accepts HTML in the Message: `<b>`, `<p>`, `<a href>`, simple tables. Keep it simple; email clients support little CSS. Add a plain-text version for those that don\'t show HTML.'),
          ex: '<p>Hi {{ $json.name }},</p>\n<p>Your invoice <b>#{{ $json.id }}</b> is due on {{ $json.due }}.</p>' },
        { h: B('المرفقات', 'Attachments'),
          p: B('المرفق يجب أن يكون binary data في الـ item (من Convert to File أو HTTP Request أو Read file). وفي Gmail: Options ← Attachments ← اسم الـ binary property (غالباً data).', 'An attachment must be binary data on the item (from Convert to File, HTTP Request or a file read). In Gmail: Options → Attachments → the binary property name (usually data).'),
          ex: 'Convert to File (CSV) → Gmail: Attachments = data' },
        { h: B('لا تُعدّ سبام', 'Staying out of spam'),
          p: B('لا ترسل مئات الإيميلات مرة واحدة من حساب شخصي (توجد حدود يومية)، وضع Wait بين الرسائل، وSubject واضحاً، ولا تستخدم كلمات مثل FREE!!!. وللإرسال الكبير استخدم خدمة إيميل مخصصة.', 'Don\'t send hundreds of emails at once from a personal account (there are daily limits), add a Wait between messages, use a clear subject, and avoid words like FREE!!!. For bulk sending use a dedicated email service.'),
          ex: 'Loop Over Items (batch 10) → Gmail → Wait 5s' }
      ],
      practice: [
        B('أرسل إيميل HTML فيه اسم العميل ورقم الفاتورة ورابط.', 'Send an HTML email with the client\'s name, the invoice number and a link.'),
        B('أنشئ CSV بـ Convert to File وأرسله كمرفق.', 'Create a CSV with Convert to File and send it as an attachment.'),
        B('أرسل إلى 5 مستلمين من شيت، مع Wait بين كل واحد.', 'Send to 5 recipients from a sheet, with a Wait between each.'),
        B('اختبر شكل الإيميل على الهاتف والكمبيوتر.', 'Check how the email looks on mobile and desktop.')
      ],
      words: ['binary data', 'Convert to File',
        { t: 'binary property', m: B('اسم المكان الذي خُزّن فيه الملف داخل الـ item (غالباً data)', 'the name under which a file is stored on the item (usually data)'), ex: 'Attachments: data' },
        { t: 'HTML email', m: B('إيميل منسق بـ HTML (خط عريض، روابط، جداول)', 'an email formatted with HTML (bold, links, tables)'), ex: '<p>Hi <b>Ali</b></p>' },
        { t: 'sending limit', m: B('أقصى عدد إيميلات مسموح به في اليوم من الحساب', 'the maximum number of emails an account may send per day'), ex: 'Personal Gmail accounts have daily limits.' }],
      read: ['lib:n8n Docs: Gmail node', { lib: 'MDN: Structuring content with HTML', what: B('اقرأ عن paragraphs وlinks وtables فقط.', 'Read only about paragraphs, links and tables.') }],
      challenge: B('أنشئ «monthly report email»: أول كل شهر، جدول HTML بأهم الأرقام + CSV مرفق، إلى 3 مستلمين.', 'Build a "monthly report email": on the first of each month, an HTML table of key numbers plus an attached CSV, to 3 recipients.'),
      quiz: [
        { q: B('المرفق في Gmail node يجب أن يكون:', 'An attachment in the Gmail node must be:'), o: [B('binary data على الـ item', 'binary data on the item'), B('رابط فقط', 'just a link'), B('نص JSON', 'JSON text')], a: 0, why: B('وتكتب اسم الـ binary property.', 'You enter the binary property name.') },
        { q: B('لكي ترسل 300 إيميل من حساب شخصي:', 'To send 300 emails from a personal account:'), o: [B('ليست فكرة جيدة؛ استخدم خدمة إيميل', 'not a good idea; use an email service'), B('مرة واحدة', 'all at once'), B('من غير Subject', 'without a subject')], a: 0, why: B('حدود يومية وخطر السبام.', 'Daily limits and spam risk.') },
        { q: B('الـ CSS في الإيميل:', 'CSS in email:'), o: [B('اجعله بسيطاً؛ الدعم محدود', 'keep it simple; support is limited'), B('مثل أي موقع', 'works like any website'), B('ممنوع تماماً', 'is forbidden')], a: 0, why: B('برامج الإيميل مختلفة.', 'Email clients differ.') }
      ] },

    { title: B('Gmail: قراءة الوارد', 'Gmail: reading incoming mail'),
      goal: B('تقرأ الإيميلات الواردة، وتستخرج منها بيانات ومرفقات، وتعلّمها بـ labels.', 'Read incoming emails, extract data and attachments from them, and mark them with labels.'),
      learn: [
        { h: B('Gmail Trigger والبحث', 'Gmail Trigger and search'),
          p: B('استخدم Filters: search مثل `from:billing@ has:attachment` أو label. واجعل Simplify مفعّلاً لكي تأخذ subject وfrom والنص بشكل سهل.', 'Use Filters: a search such as `from:billing@ has:attachment`, or a label. Keep Simplify on to get subject, from and text easily.'),
          ex: 'Gmail Trigger → Filters: label "invoices", Download Attachments: on' },
        { h: B('المرفقات الواردة', 'Incoming attachments'),
          p: B('فعّل Download Attachments؛ ستجد الملفات في binary (attachment_0، attachment_1…). ثم Extract From File إذا كانت PDF أو CSV.', 'Turn on Download Attachments; files appear in binary (attachment_0, attachment_1…). Then use Extract From File for a PDF or CSV.'),
          ex: 'Gmail Trigger → Extract From File (PDF, attachment_0) → …' },
        { h: B('labels بعد المعالجة', 'Labels after processing'),
          p: B('بعد أن تعالج الإيميل، أضف له label «processed» أو أزله من الوارد لكي لا تعالجه مرة أخرى ولكي يرى العميل ما تم.', 'After processing an email, add a "processed" label or archive it so you don\'t handle it twice and the client can see what was done.'),
          ex: 'Gmail: Add Label → processed' }
      ],
      practice: [
        B('أنشئ label في Gmail وtrigger يقرأ الإيميلات التي تحمله فقط.', 'Create a Gmail label and a trigger that reads only emails with it.'),
        B('نزّل مرفق PDF من إيميل واقرأ النص بـ Extract From File.', 'Download a PDF attachment from an email and read its text with Extract From File.'),
        B('استخرج من الإيميل: اسم المرسل، والموضوع، وأي رقم فاتورة بـ regex.', 'Extract the sender name, the subject and any invoice number (with a regex) from the email.'),
        B('أضف label «processed» بعد المعالجة.', 'Add a "processed" label after processing.')
      ],
      words: ['Extract From File',
        { t: 'Simplify', m: B('خيار يرجع بيانات الإيميل الأساسية بشكل مختصر', 'an option that returns the main email fields in a compact shape'), ex: 'Turn Simplify off to get every header.' },
        { t: 'Download Attachments', m: B('خيار ينزّل مرفقات الإيميل كـ binary', 'an option that downloads email attachments as binary data'), ex: 'attachment_0, attachment_1…' },
        { t: 'label (Gmail)', m: B('تصنيف على الإيميل مثل folder', 'a tag on an email, like a folder'), ex: 'Add the label "processed".' },
        { t: 'thread', m: B('سلسلة رسائل متتالية على نفس الموضوع', 'a chain of messages on the same topic'), ex: 'Reply in the same thread.' }],
      read: [{ lib: 'n8n Docs: Gmail node', what: B('اقرأ عمليات Message وLabel وخيارات الـ trigger.', 'Read the Message and Label operations and the trigger options.') }],
      challenge: B('أنشئ «invoice inbox»: أي إيميل عليه label invoices فيه PDF، يُقرأ ويُسجَّل (المرسل، المبلغ إن ظهر، التاريخ) في Sheet، ويُعلَّم processed.', 'Build an "invoice inbox": any email labelled invoices with a PDF is read and logged (sender, amount if visible, date) to a sheet, then labelled processed.'),
      quiz: [
        { q: B('المرفقات الواردة تصل في:', 'Incoming attachments arrive in:'), o: [B('binary (attachment_0…)', 'binary (attachment_0…)'), B('الـ subject', 'the subject'), B('لا تصل', 'they don\'t')], a: 0, why: B('عندما تفعّل Download Attachments.', 'When Download Attachments is on.') },
        { q: B('لماذا تضع label بعد المعالجة؟', 'Why add a label after processing?'), o: [B('لكي لا تعالجه مرة أخرى', 'so you don\'t process it again'), B('للألوان', 'for colours'), B('إجباري', 'it\'s mandatory')], a: 0, why: B('ولسهولة المتابعة.', 'And for easy tracking.') },
        { q: B('`from:billing@ has:attachment` هذا:', '`from:billing@ has:attachment` is:'), o: [B('بحث Gmail', 'a Gmail search'), B('regex', 'a regex'), B('SQL', 'SQL')], a: 0, why: B('نفس بحث Gmail العادي.', 'The same syntax as Gmail search.') }
      ] },

    { title: B('بوت Telegram', 'The Telegram bot'),
      goal: B('تنشئ بوت Telegram يستقبل أوامر ويرد برسائل منسقة.', 'Build a Telegram bot that receives commands and replies with formatted messages.'),
      learn: [
        { h: B('البوت من BotFather', 'Creating the bot with BotFather'),
          p: B('في Telegram تحدّث إلى @BotFather ← /newbot ← خذ الـ token وضعه في credential. الـ token مثل كلمة المرور، لا تشاركه.', 'In Telegram talk to @BotFather → /newbot → take the token and store it in a credential. The token is like a password; never share it.'),
          ex: 'Telegram Trigger (updates: message) → Switch on text → replies' },
        { h: B('الأوامر', 'Commands'),
          p: B('الرسالة التي تبدأ بـ / هي أمر: /start، /report، /help. في Switch: `{{ $json.message.text }}` starts with "/report". ورد على نفس الـ chat بـ `{{ $json.message.chat.id }}`.', 'A message that starts with / is a command: /start, /report, /help. In a Switch: `{{ $json.message.text }}` starts with "/report". Reply to the same chat with `{{ $json.message.chat.id }}`.'),
          ex: '/start  → welcome message\n/report → today\'s numbers\nanything else → /help' },
        { h: B('التنسيق', 'Formatting'),
          p: B('Parse Mode: HTML يجعلك تستخدم <b> و<i> و<a> و<code>. وانتبه: الحروف < > & في البيانات يجب أن تُستبدل وإلا ستفشل الرسالة.', 'Parse Mode: HTML lets you use <b>, <i>, <a> and <code>. Careful: < > & in the data must be escaped or the message fails.'),
          ex: '<b>Sales today</b>: {{ $json.total }} EGP\n<a href="{{ $json.url }}">Open report</a>' }
      ],
      practice: [
        B('أنشئ بوت من BotFather واربطه بـ Telegram Trigger.', 'Create a bot with BotFather and connect it to a Telegram Trigger.'),
        B('أنشئ 3 أوامر: /start و/help وأمر يحضر رقماً من Sheet.', 'Add 3 commands: /start, /help, and one that fetches a number from a sheet.'),
        B('أرسل رسالة HTML فيها bold ورابط.', 'Send an HTML message with bold text and a link.'),
        B('اجعل البوت يرد فقط على chat ID الخاص بك (للأمان).', 'Make the bot reply only to your own chat ID (security).')
      ],
      words: [
        { t: 'BotFather', m: B('بوت Telegram الرسمي الذي ينشئ البوتات ويعطي الـ token', 'Telegram\'s official bot that creates bots and gives their token'), ex: '/newbot → token' },
        { t: 'bot token', m: B('المفتاح السري الخاص بالبوت', 'the bot\'s secret key'), ex: 'Store it in a Telegram credential.' },
        { t: 'bot command', m: B('رسالة تبدأ بـ / تطلب من البوت شيئاً', 'a message starting with / that asks the bot to do something'), ex: '/report' },
        { t: 'chat.id', m: B('رقم المحادثة التي يرد عليها البوت', 'the ID of the chat the bot replies to'), ex: '{{ $json.message.chat.id }}' },
        { t: 'escape (HTML)', m: B('تستبدل < > & حتى لا تُقرأ كـ HTML', 'replace < > & so they aren\'t read as HTML'), ex: '& → &amp;' }],
      read: ['lib:n8n Docs: Telegram node'],
      challenge: B('أنشئ «sales bot»: /today يحضر مبيعات اليوم من Sheet، و/week للأسبوع، و/top لأعلى 3 منتجات، والبوت يرد على 2 chat IDs مسموحين فقط.', 'Build a "sales bot": /today returns today\'s sales from a sheet, /week the week, /top the top 3 products, answering only 2 allowed chat IDs.'),
      quiz: [
        { q: B('الـ bot token يوضع في:', 'The bot token goes in:'), o: [B('credential', 'a credential'), B('اسم الـ workflow', 'the workflow name'), B('رسالة', 'a message')], a: 0, why: B('سر مثل كلمة المرور.', 'A secret like a password.') },
        { q: B('ترد على نفس المحادثة بـ:', 'Reply to the same chat with:'), o: ['{{ $json.message.chat.id }}', '{{ $json.bot }}', '{{ $now }}'], a: 0, why: B('chat.id يحدد المحادثة.', 'chat.id identifies the chat.') },
        { q: B('فشلت الرسالة بسبب "<" في البيانات. الحل:', 'A message failed because of "<" in the data. The fix:'), o: [B('escape لهذه الحروف', 'escape these characters'), B('تحذف البوت', 'delete the bot'), B('تغيّر الـ token', 'change the token')], a: 0, why: B('Parse Mode HTML يقرأ < كـ tag.', 'HTML parse mode reads < as a tag.') }
      ] },

    { title: B('Telegram: أزرار وملفات', 'Telegram: buttons and files'),
      goal: B('تضيف أزرار inline وترد على الضغط عليها، وترسل صوراً وملفات.', 'Add inline buttons, handle presses, and send photos and files.'),
      learn: [
        { h: B('Inline keyboard', 'Inline keyboards'),
          p: B('في Reply Markup اختر Inline Keyboard وأضف أزراراً لها callback data. عندما يضغط شخص، يستقبل Telegram Trigger callback_query فيها الـ data.', 'In Reply Markup choose Inline Keyboard and add buttons with callback data. When someone presses one, the Telegram Trigger receives a callback_query with that data.'),
          ex: 'Buttons: [Approve → "approve_42"] [Reject → "reject_42"]\nTrigger updates: message, callback_query' },
        { h: B('موافقة بشرية', 'Human approval'),
          p: B('فكرة قوية: الـ workflow يرسل طلباً بأزرار Approve/Reject، وعندما يضغط الشخص، يكمل workflow آخر حسب اختياره. ويوجد في n8n أيضاً Send and Wait for Response ينتظر الرد.', 'A powerful pattern: the workflow sends a request with Approve/Reject buttons, and when someone presses, another workflow continues based on the choice. n8n also has Send and Wait for Response, which waits for the answer.'),
          ex: 'New refund > 500 → Telegram buttons → Approve → issue refund' },
        { h: B('الملفات والصور', 'Files and photos'),
          p: B('Send Photo أو Send Document يأخذان binary أو URL. مفيد للتقارير (PDF) والرسوم البيانية.', 'Send Photo or Send Document takes binary data or a URL. Useful for reports (PDF) and charts.'),
          ex: 'Convert to File (CSV) → Telegram: Send Document (binary: data)' }
      ],
      practice: [
        B('أرسل رسالة فيها زرّان Approve/Reject.', 'Send a message with two buttons, Approve and Reject.'),
        B('استقبل الضغط (callback_query) ورد بـ «Approved ✅».', 'Receive the press (callback_query) and reply "Approved ✅".'),
        B('أرسل CSV كملف على Telegram.', 'Send a CSV as a file on Telegram.'),
        B('جرّب Send and Wait for Response في workflow بسيط.', 'Try Send and Wait for Response in a simple workflow.')
      ],
      words: [
        { t: 'inline keyboard', m: B('أزرار تحت رسالة Telegram', 'buttons under a Telegram message'), ex: 'Approve / Reject' },
        { t: 'callback data', m: B('القيمة التي تُرسل عندما يضغط شخص على زر', 'the value sent when someone presses a button'), ex: 'approve_42' },
        { t: 'callback_query', m: B('نوع update يصل عندما يضغط شخص على زر inline', 'the update type received when someone presses an inline button'), ex: 'Trigger updates: callback_query' },
        { t: 'Send and Wait for Response', m: B('عملية ترسل رسالة وتوقف الـ workflow حتى يأتي رد', 'an operation that sends a message and pauses the workflow until a reply comes'), ex: 'Wait for approval before paying.' },
        { t: 'Send Document', m: B('عملية Telegram لإرسال ملف', 'the Telegram operation that sends a file'), ex: 'Send the monthly PDF.' }],
      read: ['lib:n8n Blog', { lib: 'n8n Workflow Templates', what: B('ابحث عن «telegram approval» وحلّل template.', 'Search for "telegram approval" and study a template.') }],
      challenge: B('أنشئ «refund approval»: طلب استرداد أكبر من مبلغ معين يذهب إلى مديرك على Telegram بزرّين، ويُسجَّل القرار في Sheet ويُرسل للعميل إيميل بحسبه.', 'Build "refund approval": a refund above a set amount goes to your manager on Telegram with two buttons; the decision is logged in a sheet and the customer gets an email accordingly.'),
      quiz: [
        { q: B('عندما يضغط شخص على زر inline، يستقبل الـ trigger:', 'When someone presses an inline button, the trigger receives:'), o: ['callback_query', 'message', 'photo'], a: 0, why: B('يجب أن تفعّله في updates.', 'You must enable it in updates.') },
        { q: B('Send and Wait for Response مفيد لـ:', 'Send and Wait for Response is useful for:'), o: [B('موافقة بشرية قبل خطوة', 'human approval before a step'), B('تسريع الـ workflow', 'speeding up the workflow'), B('حذف رسائل', 'deleting messages')], a: 0, why: B('human in the loop.', 'human in the loop.') },
        { q: B('ترسل CSV على Telegram بـ:', 'You send a CSV on Telegram with:'), o: ['Send Document', 'Send Message', 'Send Location'], a: 0, why: B('ملف = document.', 'A file = a document.') }
      ] },

    { title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
      goal: B('راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وأدِّ الاختبار الأسبوعي. الأسبوع 6 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the five days, hand in the weekly project, and take the weekly test. Week 6 opens when you score 70% or more.'),
      review: [
        B('شكل الشيت الصحيح، وGet Row(s) بفلتر، وAppend or Update.', 'The right sheet shape, Get Row(s) with filters, and Append or Update.'),
        B('إيميل HTML ومرفقات binary وحدود الإرسال.', 'HTML email, binary attachments and sending limits.'),
        B('قراءة الوارد: search، attachments، labels.', 'Reading mail: search, attachments, labels.'),
        B('بوت Telegram: token، أوامر، chat.id، Parse Mode.', 'Telegram bots: token, commands, chat.id, parse mode.'),
        B('أزرار inline وcallback_query وSend and Wait.', 'Inline buttons, callback_query and Send and Wait.')
      ],
      project: B('ابنِ «نظام دعم عملاء صغيراً»: إيميلات الدعم (label support) تُسجَّل في Sheet من غير تكرار، وكل تذكرة جديدة تصلك على Telegram بزرّين (Assign to me / Close)، والقرار يحدّث الشيت، ويتلقى العميل إيميل HTML بالحالة. ووثّقه بصورة للـ workflow وREADME.',
                 'Build a "small customer-support system": support emails (label support) are logged in a sheet without duplicates; each new ticket reaches you on Telegram with two buttons (Assign to me / Close); your choice updates the sheet; and the customer gets an HTML email with the status. Document it with a workflow screenshot and a README.'),
      test: [
        { q: B('Append or Update يحتاج إلى:', 'Append or Update needs:'), o: [B('عمود مطابقة', 'a column to match on'), B('Wait', 'a Wait'), B('Code node', 'a Code node')], a: 0, why: B('لكي يعرف هل الصف موجود أم لا.', 'To know whether the row exists.') },
        { q: B('تقرأ الصفوف الجديدة فقط بـ:', 'Read only new rows with:'), o: [B('Get Row(s) بفلتر status', 'Get Row(s) filtered on status'), B('قراءة كل الشيت وحذفه', 'read the whole sheet and delete it'), B('Clear', 'Clear')], a: 0, why: B('فلتر في المصدر.', 'Filter at the source.') },
        { q: B('الـ spreadsheet ID موجود في:', 'The spreadsheet ID is in:'), o: [B('رابط الشيت', 'the sheet URL'), B('اسم التاب', 'the tab name'), B('الـ credential', 'the credential')], a: 0, why: B('بعد /d/.', 'After /d/.') },
        { q: B('إيميل فيه مرفق CSV:', 'An email with a CSV attachment:'), o: ['Convert to File → Gmail (Attachments: data)', B('Gmail بالنص فقط', 'Gmail with text only'), 'Telegram'], a: 0, why: B('الملف binary أولاً.', 'The file must be binary first.') },
        { q: B('المرفقات الواردة من Gmail Trigger اسمها غالباً:', 'Incoming Gmail attachments are usually named:'), o: ['attachment_0', 'file.pdf only', 'data_in'], a: 0, why: B('attachment_0، attachment_1…', 'attachment_0, attachment_1…') },
        { q: B('لماذا تضع Wait بين الإيميلات الكثيرة؟', 'Why add a Wait between many emails?'), o: [B('بسبب الحدود والسبام', 'for limits and spam'), B('للشكل', 'for looks'), B('إجباري', 'it\'s required')], a: 0, why: B('إرسال أهدأ.', 'Gentler sending.') },
        { q: B('الـ bot token تأخذه من:', 'You get a bot token from:'), o: ['@BotFather', 'Gmail', 'n8n Cloud'], a: 0, why: B('/newbot.', '/newbot.') },
        { q: B('أمر Telegram يبدأ بـ:', 'A Telegram command starts with:'), o: ['/', '#', '@'], a: 0, why: B('/start، /help…', '/start, /help…') },
        { q: B('Parse Mode: HTML يسمح بـ:', 'Parse Mode HTML allows:'), o: [B('<b> و<a> و<i>', '<b>, <a> and <i>'), B('CSS كامل', 'full CSS'), B('JavaScript', 'JavaScript')], a: 0, why: B('tags بسيطة.', 'Simple tags.') },
        { q: B('لكي يرد البوت عليك أنت فقط:', 'So the bot only answers you:'), o: [B('تتحقق من chat.id', 'check the chat.id'), B('تغيّر اسمه', 'rename it'), B('تحذف الأوامر', 'remove commands')], a: 0, why: B('IF على chat.id المسموح.', 'An IF on the allowed chat.id.') },
        { q: B('callback data هي:', 'Callback data is:'), o: [B('قيمة الزر الذي ضُغط', 'the value of the pressed button'), B('صورة', 'an image'), B('كلمة المرور', 'a password')], a: 0, why: B('تعرف منها الاختيار.', 'It tells you the choice.') },
        { q: B('Send and Wait for Response يفعل:', 'Send and Wait for Response:'), o: [B('يرسل وينتظر الرد قبل أن يكمل', 'sends and waits for the reply before continuing'), B('يرسل فقط', 'only sends'), B('يحذف الرسالة', 'deletes the message')], a: 0, why: B('human in the loop.', 'human in the loop.') }
      ] }
  ]
};
