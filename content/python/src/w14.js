// Python week 14 — HTML and CSS: pages, tables, forms, selectors, the box model, layout, phones, Arabic pages, and reports that Python writes with html.escape and Jinja2.
// Written to the full standard (docs/CONTENT.md); the days live in ./w14/. Checked on Python 3.14 with Jinja2 3.1.6, and in Chromium through Playwright.
// The preview frame of the page never fires a form's submit event (sandbox without allow-forms): the previews use a type="button" and reportValidity().
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('صفحات HTML و CSS', 'HTML and CSS'),
  goal: B('تكتب صفحة سليمة، وتنسقها لتظهر جيداً على الحاسوب والهاتف وبالعربية، وتجعل برنامجك يكتب تقاريره صفحات جميلة وآمنة. وهذا أساس قراءة صفحات الآخرين في الأسبوع 16.',
    'Write a sound page, style it so that it looks right on a computer, on a phone and in Arabic, and have your program write its reports as good-looking and safe pages. This is also the base for reading the pages of others in week 16.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w14/d' + n))
};
