// n8n week 14 — files: CSV, Excel and PDF. Files in n8n, CSV without trouble, Excel, PDF, and cloud storage.
// Written to the full standard (docs/CONTENT.md); the days live in ./w14/. The behaviour taught was read off a real
// n8n 2.42.5 with real files: Convert to CSV writes a BOM and Extract From CSV keeps it in the first column name
// unless told otherwise; CSV values all come back as text; XLSX keeps the types and gives dates as serial numbers;
// Extract From PDF returns text and numpages.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متوسط', 'Intermediate'),
  title: B('الملفات: CSV وExcel وPDF', 'Files: CSV, Excel and PDF'),
  goal: B('تتعامل مع أي ملف يصلك: تقرأ وتكتب CSV وExcel دون مشاكل الفاصل والترميز والتواريخ، وتستخرج النص من PDF وتعرف المصوّر منه، وتصنع مستنداً بأمان، وتحفظ الملفات في مكانها الدائم.',
    'Handle any file that reaches you: read and write CSV and Excel without trouble over delimiters, encoding and dates, extract text from a PDF and spot a scanned one, make a document safely, and keep files in their lasting place.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w14/' + d + '.js'); delete require.cache[f]; return require(f); })
};
