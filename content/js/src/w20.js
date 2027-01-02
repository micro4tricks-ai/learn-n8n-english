// JavaScript week 20 — Regular expressions, text (Arabic too) and the project of month five.
// Written to the full standard (docs/CONTENT.md); the days live in ./w20/. Checked 2027-01-02 in Node 24 on Windows 11 and in Node 26 in a Linux container.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('متوسط', 'Intermediate'),
  title: B('Regex ومعالجة النصوص ومشروع الشهر', 'Regex, text processing and the month project'),
  goal: B('تقرأ ما يكتبه الناس. تصف شكل النص بنمط، وتأخذ منه القطع بأسمائها، وتفهم كيف تُحفظ العربية، وتستخرج الهاتف والمبلغ واليوم بلا تخمين، وتطابق اسماً فيه خطأ كتابة، وتقيس صحة ما تفعله. وفي مشروع الشهر تبني خادماً يرد على رسائل الزبائن، ويعرف متى يترك الرسالة لإنسان.',
    'You read what people write. You describe the form of a text with a pattern, take pieces out of it by name, understand how Arabic is stored, take out a phone, an amount and a day without guessing, match a name with a typing mistake in it, and measure how right you are. In the project of the month you build a server that answers the messages of customers, and knows when to leave one to a person.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w20/d' + n))
};
