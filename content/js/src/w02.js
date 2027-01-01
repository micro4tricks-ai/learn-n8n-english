// JavaScript week 2 — Clean text and correct money: inside a text, cleaning what people type, sums in halalas, questions with a yes or a no, and writing numbers and dates as people read them; an order card as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w02/. Checked 2027-01-01 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('نصوص نظيفة ومال صحيح: النصوص والأرقام والأسئلة', 'Clean text and correct money: strings, numbers and questions'),
  goal: B('تأخذ ما يكتبه الناس كما هو: اسم حوله مسافات، وجوال بخمسة أشكال، وسعر فيه فاصلة، وتخرج منه شكلاً واحداً نظيفاً. وتحسب المال بالهللات فلا تضيع هللة، وتكتب قاعدة عمل كسؤال واحد، وتعرض المبلغ والتاريخ والجمع كما يقرؤها الناس بالعربية والإنجليزية. والمشروع بطاقة طلب يفحصها برنامج باثنتي عشرة حالة.',
    'You take what people type as it is, a name with spaces around it, a phone number in five forms and a price with a comma, and bring it to one clean form. You work out money in halalas so that not one is lost, write a rule of the business as one question, and show amounts, dates and plurals as people read them, in English and in Arabic. The project is an order card, checked by a program with twelve cases.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w02/d' + n))
};
