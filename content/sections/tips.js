// Sections of tips.html: a long-term reference of computer tips and tricks (see docs/ARCHITECTURE.md for the types).
// The cards of each category live in content/sections/tips-<cat>.js (SECTIONS.extend adds them to the «tips» section);
// the shortcut sheets are in tips-keys.js, the checklists in tips-lists.js and the glossary in tips-terms.js.
// Everything is written for this site from durable facts: no copied text, no adverts, only free/official tools named.
SECTIONS.add({
  page: 'tips', id: 'tips', order: 1, kind: 'tp', type: 'cards',
  title: { ar: 'النصائح حسب المجال', en: 'Tips by area' },
  nav: { ar: 'النصائح', en: 'Tips' },
  desc: {
    ar: 'مرجع عملي دائم: Windows، والملفات، والنسخ الاحتياطي، والأمان والاحتيال، وكلمات السر، والخصوصية، والإنترنت، والمتصفح، والبريد الإلكتروني، وOffice، والهاتف، والصور والفيديو، والأجهزة، والبرامج المجانية. ابحث بكلمة (بالعربية أو الإنجليزية) أو اختر تصنيفاً، وعلّم ⭐ على ما ستعود إليه.\n\nالمسارات مثل `Settings > System` مكتوبة بأسماء الإعدادات الإنجليزية كما تظهر على الجهاز. تتغيّر الإصدارات، فإن انتقل زر من مكانه فابحث عنه باسمه في بحث الإعدادات.',
    en: 'A practical reference to keep: Windows, files, backups, security and scams, passwords, privacy, the internet, browsers, email, Office, phones, photos and video, hardware and free software. Search with a word or pick a category, and star ⭐ what you will come back to.\n\nPaths like `Settings > System` use the English names shown on the device. Versions change, so if a button has moved, search for its name in Settings.'
  },
  searchHint: { ar: 'مثلاً: كلمة سر، Wi-Fi، Excel، نسخ احتياطي، لقطة شاشة…', en: 'e.g. password, Wi-Fi, Excel, backup, screenshot…' },
  cats: [
    { id: 'win', t: { ar: 'ويندوز', en: 'Windows' } },
    { id: 'files', t: { ar: 'الملفات والتخزين', en: 'Files and storage' } },
    { id: 'backup', t: { ar: 'النسخ الاحتياطي والاسترجاع', en: 'Backup and recovery' } },
    { id: 'fix', t: { ar: 'حل المشاكل', en: 'Troubleshooting' } },
    { id: 'sec', t: { ar: 'الأمان والاحتيال', en: 'Security and scams' } },
    { id: 'pass', t: { ar: 'كلمات السر وتسجيل الدخول', en: 'Passwords and sign-in' } },
    { id: 'priv', t: { ar: 'الخصوصية', en: 'Privacy' } },
    { id: 'net', t: { ar: 'الإنترنت وWi-Fi', en: 'Internet and Wi-Fi' } },
    { id: 'web', t: { ar: 'المتصفح والبحث', en: 'Browsers and search' } },
    { id: 'mail', t: { ar: 'البريد الإلكتروني', en: 'Email' } },
    { id: 'office', t: { ar: 'Office والجداول', en: 'Office and spreadsheets' } },
    { id: 'phone', t: { ar: 'الهاتف المحمول', en: 'Phones' } },
    { id: 'media', t: { ar: 'الصور والفيديو والصوت', en: 'Photos, video and audio' } },
    { id: 'hw', t: { ar: 'الأجهزة والشراء', en: 'Hardware and buying' } },
    { id: 'tools', t: { ar: 'برامج مجانية مفيدة', en: 'Useful free software' } },
    { id: 'ai', t: { ar: 'الذكاء الاصطناعي', en: 'AI assistants' } }
  ],
  items: []
});
