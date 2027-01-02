// JavaScript week 19 — Data files: CSV from strangers, values and back to a file, files larger than the memory, Excel from the inside, and PDF.
// Written to the full standard (docs/CONTENT.md); the days live in ./w19/. Checked 2027-01-02 in Node 24 on Windows 11 with csv-parse 7.0.2, SheetJS 0.20.3, pdfjs-dist 5.4.296, playwright 1.64.0, Gotenberg 8 and Excel 16.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('متوسط', 'Intermediate'),
  title: B('ملفات البيانات: CSV وExcel وPDF في Node', 'Data files in Node: CSV, Excel and PDF'),
  goal: B('تأخذ ملفات كتبها غيرك وتثق بما أخذته منها. تقرأ CSV بأي فاصل وترميز، وتحوّل النصوص إلى مبالغ وأيام بلا تخمين، وتمرر ملفاً أكبر من الذاكرة، وتفتح Excel من الداخل، وتقرأ PDF وتطبع فاتورة. والمشروع يجمع كشوف ثلاثة موردين بأشكال مختلفة، ويقول بصدق ما الذي لم يفهمه.',
    'You take files that others wrote, and trust what you took from them. You read a CSV with any separator and encoding, turn texts into amounts and days without guessing, pass a file through that is larger than the memory, open Excel from the inside, read a PDF and print an invoice. The project puts the statements of three suppliers in three forms together, and says honestly what it did not understand.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w19/d' + n))
};
