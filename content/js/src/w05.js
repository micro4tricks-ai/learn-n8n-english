// JavaScript week 5 — Records and JSON: reading, changing and copying a record, records inside records, going through one, and sending it to another program and back without losing anything; a card for each customer as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w05/. Checked 2027-01-02 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('السجلات وJSON', 'Records and JSON'),
  goal: B('تفهم السجل من الداخل: تقرأ منه، وتغيّره، وتأخذ منه ما تحتاج فقط، وتصل إلى ما في داخله بأمان. وتمر عليه كما تمر على جدول صغير، وتدمج سجلين وتعرف أيهما يغلب. ثم ترسله إلى برنامج آخر بصيغة JSON، وتستقبله دون أن يضيع تاريخ أو رقم. والمشروع برنامج يجمع ما يعرفه المتجر عن كل عميل من ثلاثة ملفات في بطاقة واحدة، وصفحة تعرضها.',
    'You understand a record from the inside: read from it, change it, take only what you need, and reach what is deep in it safely. You go through it as through a small table, merge two records and know which of them wins. Then you send it to another program as JSON, and take it back without losing a date or a number. The project is a program that puts together all that the shop knows about each customer, from three sources, into one card, and a page that shows it.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w05/d' + n))
};
