// Python week 12 — PDF, Word, images, email, PDF invoices with Arabic and QR codes, and the month 3 project (an invoice generator). Written to the
// full standard (docs/CONTENT.md); the days live in ./w12/. Checked on Python 3.14 with the library versions named in each day.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('PDF وWord والصور والبريد ومشروع الشهر', 'PDF, Word, images, email and the month project'),
  goal: B('تقرأ ملفات PDF وتدمجها، وتملأ قوالب Word، وتعالج مئات الصور، وتجهز رسائل بريد بمرفقات، وتصدر فواتير PDF بالعربية. ثم تجمع هذا كله في مشروع الشهر الثالث.',
    'Read and merge PDF files, fill Word templates, process hundreds of images, prepare emails with attachments, and issue PDF invoices in Arabic. Then bring all of it together in the project of month 3.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w12/d' + n))
};
