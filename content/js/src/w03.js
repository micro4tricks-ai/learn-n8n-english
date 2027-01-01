// JavaScript week 3 — The program decides and repeats: if and its order, switch and a table, loops with a sum and a counter, while with a limit, and questions that a loop answers; the orders of a day as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w03/. Checked 2027-01-02 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('البرنامج يقرر ويكرر: الشروط والحلقات', 'The program decides and repeats: conditions and loops'),
  goal: B('تكتب قواعد العمل كما تقولها هدى: خصم له حدود، ورسوم لكل مدينة، وطلب ناقص يُرفض بسبب واضح. وتجعل العمل يتكرر لكل طلب، فتجمع وتعد وتجد الأكبر، وتعرف كيف تخرج من حلقة بلا نهاية وكيف تجد الدورة الناقصة. والمشروع برنامج يقرأ ملف طلبات اليوم ويكتب التقرير، ويفحصه برنامج بعشرة ملفات.',
    'You write the rules of the business as Huda says them: a discount with limits, a fee for each city, and an incomplete order that is refused with a clear reason. You let the work repeat for each order, and add, count and find the largest, and you know how to get out of an endless loop and how to find a missing round. The project is a program that reads the file with the orders of a day and writes the report, checked by a program with ten files.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w03/d' + n))
};
