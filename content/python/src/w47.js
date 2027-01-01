// Python week 47 — Before the customer calls: lines in the log that answer a question, counters that can be added up, a story that travels from one program to the next, a promise with a budget, and the night when it breaks; and a program that wakes somebody only when it is worth it as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w47/. Checked 2027-01-01 with Python 3.14 here and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('قبل أن يتصل العميل', 'Before the customer calls'),
  goal: B('برنامجك يعمل الآن عند الناس، وأنت نائم. هذا الأسبوع عن سؤالين: كيف تعرف أن شيئاً خطأ قبل أن يتصل أحد، وكيف تبقى نائماً حين لا يوجد خطأ. تكتب سجلاً يجيب عن سؤال لم تفكر فيه، وتعدّ بما يكفي لترى الاتجاه، وتتبع طلباً واحداً من برنامج إلى آخر، وتتفق مع صاحبة المتجر على وعد بأرقام، وتعرف ماذا تفعل في أول عشر دقائق من ليلة العطل وفي الأسبوع الذي بعدها. وفي المشروع تكتب البرنامج الذي يمسك الهاتف: يمر بثمانٍ وثلاثين ليلة، ولا يوقظ عمر إلا حين يستحق الأمر.',
    'Your program now works where people are, while you are asleep. This week is about two questions: how do you know that something is wrong before anybody calls, and how do you stay asleep when nothing is. You write a log that answers a question you had not thought of, count enough to see where things are going, follow one order from one program to the next, agree with the owner of the shop on a promise in numbers, and know what to do in the first ten minutes of a night when it breaks, and in the week after it. In the project you write the program that holds the phone: it goes through thirty-eight nights, and wakes Omar only when it is worth it.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w47/d' + n))
};
