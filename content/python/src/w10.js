// Python week 10 — regular expressions and cleaning text: patterns, groups, replacing, Saudi phones, dates and Arabic text, tokens, and when not
// to use regex. Written to the full standard (docs/CONTENT.md); the days live in ./w10/. Checked on Python 3.14 and the official docs (3.15.3).
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('التعابير النمطية وتنظيف النصوص', 'Regex and cleaning text'),
  goal: B('تصف شكل النص الذي تريده فتجده وتستخرجه وتستبدله: الجوالات والتواريخ والمبالغ والسجلات، وتنظف النص العربي، وتعرف متى لا تستعمل هذه الأداة.',
    'Describe the shape of the text you want, then find it, take it out and replace it: mobiles, dates, amounts and logs; clean Arabic text; and know when not to use this tool.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w10/d' + n))
};
