// n8n week 9 — the Code node and intermediate JavaScript: the Code node in depth, advanced array methods, async code
// and APIs, files and dates in code, clean code and when not to code. Written to the full standard
// (docs/CONTENT.md); the days live in ./w09/. Checked against n8n 2.42.5 (the task runner's helpers and Luxon).
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('مبتدئ', 'Beginner'),
  title: B('Code node وJavaScript المتوسط', 'The Code node and intermediate JavaScript'),
  goal: B('تكتب عقد Code نظيفة: تقرأ الـ items وتعيدها بالشكل الصحيح، وتجمّع وترتّب بدوال القوائم، وتستدعي APIs بـ await، وتتعامل مع الملفات والتواريخ، وتعرف متى لا تكتب كوداً.',
    'Write clean Code nodes: read items and return them in the right shape, group and sort with array methods, call APIs with await, handle files and dates, and know when not to write code.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w09/' + d + '.js'); delete require.cache[f]; return require(f); })
};
