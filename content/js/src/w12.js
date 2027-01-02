// JavaScript week 12 — the page in the hands of JavaScript: the tree of elements, pages built from data, events, forms that send once, a page that remembers and asks; the order page of the shop as the project of month three.
// Written to the full standard (docs/CONTENT.md); the days live in ./w12/. Checked 2027-01-02 in Edge and Chrome, and the sending of day 4 against a local n8n 2.42.5. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الصفحة تتحرك + مشروع الشهر الثالث', 'The page comes alive + the month-three project'),
  goal: B('تجعل الصفحة تعمل: تبنيها من بيانات بلا ثغرات، وتسمع الضغط والكتابة، وتقرأ نموذجاً وترسله مرة واحدة، وتتذكر ما اختاره الزائر. والمشروع صفحة الطلب كاملة: رف وسلة ونموذج، تصمد أمام شبكة ضعيفة ومخزن ممنوع وضغطة مكررة، ويستعملها فاحص كما يستعملها عميل.',
    'You make a page work: you build it from data without holes, listen to presses and typing, read a form and send it once, and remember what the visitor chose. The project is the whole order page: a shelf, a basket and a form that hold against a weak network, a blocked storage and a repeated press, and a checker uses it as a customer does.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w12/d' + n))
};
