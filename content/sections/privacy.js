// Sections of privacy.html. Every claim here must match the code: update it when storage or an outside service changes.
(function(){
  var I = 'https://github.com/micro4tricks-ai/learn-n8n-english/issues/new/choose';
  SECTIONS.add({
    page: 'privacy', id: 'data', order: 1, type: 'text', open: true,
    title: { ar: 'ما الذي يُحفظ وأين', en: 'What is stored, and where' },
    items: [
      { h: { ar: 'على جهازك (بدون حساب)', en: 'On your device (no account)' },
        body: { ar: 'يُحفظ في تخزين المتصفح المحلي: تقدمك في الرحلات وإجاباتك، ونتائج الاختبارات، وجدول المراجعة، ودفتر الأخطاء، وعملك في المعمل، وبرومبتاتك، وروابط مشاريعك، والمفضلة، ونتائج تدريب الكلام، وأيام المذاكرة، واسمك إن كتبته للإفادة، وإعداداتك (اللغة وحجم الخط والمظهر). لا يغادر جهازك شيء من هذا. قد يمسحه المتصفح عند تنظيف البيانات أو امتلاء القرص، فخذ نسخة احتياطية من صفحة «مراجعتي».', en: 'Kept in the browser’s local storage: your journey progress and answers, test results, the review schedule, the mistakes notebook, your lab work, your prompts, your project links, favourites, speaking scores, study days, your name if you type it for a record, and your settings (language, text size, theme). None of it leaves your device. The browser may delete it when you clear data or the disk fills up, so take a backup from «My review».' } },
      { h: { ar: 'إذا سجلت الدخول (اختياري)', en: 'If you sign in (optional)' },
        body: { ar: 'نحفظ في قاعدة بيانات `Supabase` (خوادم في الاتحاد الأوروبي، أيرلندا): بريدك الإلكتروني، ونسخة من تقدمك، وسجل محاولات الاختبارات، وبيانات المراجعة ودفتر الأخطاء والمعمل وبرومبتاتك. لا توجد كلمة مرور: يصلك رابط دخول على بريدك. لا يقرأ صفوفك إلا حسابك (وصاحب المشروع بصفته مدير قاعدة البيانات).', en: 'A `Supabase` database (servers in the EU, Ireland) keeps your email address, a copy of your progress, a log of test attempts, and your review, mistakes, lab and prompt data. There is no password: a sign-in link is emailed to you. Only your account can read your rows (and the project owner as database administrator).' } },
      { h: { ar: 'حذف بياناتك', en: 'Deleting your data' },
        body: { ar: 'من نافذة «حسابي» اضغط «احذف حسابي وبياناتي». إن ظهرت رسالة خطأ فاطلب الحذف من [صفحة البلاغات](' + I + ') دون كتابة بريدك علناً، وسنتواصل معك لإتمامه. بيانات الجهاز تُمسح من إعدادات المتصفح أو بالخيار المرفق مع حذف الحساب.', en: 'In the «My account» window press «Delete my account and data». If it reports an error, ask through the [issues page](' + I + ') without posting your email publicly and we will arrange it. Data on your device is cleared from the browser’s settings, or with the option offered while deleting the account.' } }
    ]
  });
  SECTIONS.add({
    page: 'privacy', id: 'services', order: 2, type: 'text', open: true,
    title: { ar: 'خدمات خارجية نتصل بها', en: 'Outside services the site contacts' },
    items: [
      { body: { ar: '- **استضافة الموقع** `GitHub Pages`: ترى عنوان `IP` الخاص بك كأي خادم ويب.\n- **عدّ الزيارات** `GoatCounter`: في كل صفحة، بدون ملفات تتبع (cookies). يُرسل مسار الصفحة وعنوانها والمصدر وعرض الشاشة. وعند ضغط «مفيد» أو «غير مفيد» يُعدّ صوت مجهول لذلك اليوم فقط.\n- **التعليقات** `giscus` و`GitHub`: فقط عند فتح صندوق النقاش.\n- **تشغيل الكود** `jsDelivr`: فقط عند تشغيل `Python` أو التعبيرات داخل الصفحة.\n- **بحث القوالب** `api.n8n.io`: فقط عند البحث في المعمل.\n- **تدريب الوضوح**: خدمة التعرف على الكلام في متصفحك. يُرسل **صوتك** إلى شركة المتصفح (Google في `Chrome`)، ولا يحدث ذلك إلا بعد موافقتك وحين تضغط زر الميكروفون.\n- **n8n الخاص بك**: من صفحة المعمل فقط، ومباشرة من متصفحك.\n\nالخطوط وسكربت العدّاد محفوظة داخل الموقع نفسه.', en: '- **Hosting**, `GitHub Pages`: sees your `IP` address like any web server.\n- **Visit counts**, `GoatCounter`: on every page, without cookies. It receives the page path and title, the referrer and the screen width. Pressing «Useful» or «Not useful» adds one anonymous count for that day.\n- **Comments**, `giscus` and `GitHub`: only when you open a discussion box.\n- **Running code**, `jsDelivr`: only when you run `Python` or expressions on a page.\n- **Template search**, `api.n8n.io`: only when you search in the lab.\n- **Clarity practice**: your browser’s speech recognition. Your **voice** is sent to the browser maker (Google in `Chrome`), only after you agree and only when you press the microphone button.\n- **Your own n8n**: from the lab page only, straight from your browser.\n\nThe fonts and the counter script are served by this site.' } },
      { h: { ar: 'العمر والتواصل', en: 'Age and contact' },
        body: { ar: 'إن كنت قاصراً فاستأذن ولي أمرك قبل إنشاء حساب. للأسئلة والطلبات: [صفحة البلاغات](' + I + '). آخر تحديث لهذه الصفحة: ديسمبر 2026.', en: 'If you are a minor, ask a parent or guardian before creating an account. Questions and requests: the [issues page](' + I + '). Last updated: December 2026.' } }
    ]
  });
})();
