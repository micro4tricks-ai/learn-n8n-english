// Python week 25 — functions from the inside: closures, decorators with settings, generator pipelines, the iterator protocol, functools, and the project "the night log".
// Written to the full standard (docs/CONTENT.md); the days live in ./w25/. Checked 2026-12-30 with Python 3.14.10 here and 3.14.2 in the page.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-30',
  level: B('محترف', 'Professional'),
  title: B('الدوال من الداخل: الإغلاق والمزخرفات والمولدات', 'Functions from the inside: closures, decorators and generators'),
  goal: B('تفهم الأدوات التي بُنيت بها المكتبات التي تستعملها كل يوم، وتكتب مثلها: دالة لها ذاكرة، ومزخرف بإعدادات، وخط عمل يقرأ أي ملف مهما كبر.',
    'You understand the tools that the libraries of your daily work are built with, and write your own: a function with a memory, a decorator with settings, and a work line that reads a file of any size.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w25/d' + n))
};
