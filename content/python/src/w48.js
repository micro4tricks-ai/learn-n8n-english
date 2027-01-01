// Python week 48 — The last project: a problem chosen by numbers, one thin road from end to end, old and new side by side, a program that works without the person who wrote it, and an honest answer to "was it worth it"; the morning of the change as the project, and an exam from all the weeks of the year.
// Written to the full standard (docs/CONTENT.md); the days live in ./w48/. Checked 2027-01-01 with Python 3.14 here and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('المشروع الأخير: من الفكرة إلى يوم الانتقال', 'The last project: from the idea to the change'),
  goal: B('الأسبوع الأخير مشروع واحد من أوله إلى آخره، كما يحدث في العمل: طلبات ثمانية وثلاثين مقهى تصل على WhatsApp، وسارة تكتبها في Excel. تختار ما يستحق بالأرقام، وتبني أنحف طريق يعمل، وتشغّل القديم والجديد معاً حتى يُثبت الجديد نفسه، وتخطط لصباح الانتقال ولطريق الرجوع، وتسلّم برنامجاً يعمل من غيرك، ثم تقيس هل كان يستحق. وفي المشروع تكتب الانتقال نفسه. وفي النهاية اختبار من أسابيع السنة كلها، وصفحة لسنتك القادمة.',
    'The last week is one project from beginning to end, as it happens at work: the orders of thirty-eight cafes come by WhatsApp, and Sara types them into Excel. You choose by numbers what is worth doing, build the thinnest road that works, let the old and the new run side by side until the new one has proved itself, plan the morning of the change and the way back, hand over a program that works without you, and then measure whether it was worth it. In the project you write the move itself. At the end there is an exam from all the weeks of the year, and a page for your next one.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w48/d' + n))
};
