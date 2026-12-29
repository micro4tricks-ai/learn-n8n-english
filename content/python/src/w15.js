// Python week 15 — JavaScript in the browser for a Python programmer: the language, arrays and objects (and the n8n Code node), the DOM, events and forms, fetch, CORS and charts.
// Written to the full standard (docs/CONTENT.md); the days live in ./w15/. The js drills run in the sandboxed worker of the page (no DOM there); the examples marked run: 'js' in its frame.
// The frame never fires a form's submit event and has no localStorage (opaque origin): the examples say so and handle it.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متوسط', 'Intermediate'),
  title: B('لغة JavaScript في المتصفح', 'JavaScript in the browser'),
  goal: B('تكتب JavaScript انطلاقاً مما تعرفه في بايثون، فتحول تقاريرك إلى صفحات يبحث فيها المستخدم ويرتبها، وترسل منها البيانات، وتقرأ كود n8n وتكتبه.',
    'Write JavaScript from what you know in Python, so that your reports become pages in which the user searches and sorts, that send data, and so that you can read and write the code of n8n.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w15/d' + n))
};
