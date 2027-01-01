// JavaScript week 4 — Lists and the project of the month: arrays and records, adding and finding, copies and references, sorting for people, and numbers that tell the truth; the sales of the branches as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w04/. Checked 2027-01-02 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('القوائم ومشروع الشهر الأول', 'Lists, and the project of the first month'),
  goal: B('تضع كل طلب في سجل واحد وكل الطلبات في قائمة، وتضيف إليها وتحذف منها وتجد ما تبحث عنه. وتعرف متى عندك نسخة ومتى عندك اسم ثانٍ للشيء نفسه، وترتّب الأسماء والأرقام كما يرتّبها الناس، وتصف الأرقام بصدق. ومشروع الشهر برنامج يقرأ مبيعات ثلاثة فروع من ملف فيه أخطاء، ويقول لهدى أيها يحتاج إلى مساعدة، ويفحصه برنامج باثني عشر ملفاً.',
    'You keep each order in one record and all the orders in a list, add to it, remove from it, and find what you are looking for. You know when you have a copy and when you have a second name for the same thing, put names and numbers in order as people do, and describe numbers honestly. The project of the month is a program that reads the sales of three branches from a file with mistakes in it, and shows Huda which of them needs help, checked by a program with twelve files.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w04/d' + n))
};
