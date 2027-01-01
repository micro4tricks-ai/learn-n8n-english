// Python week 39 — measuring programs with a model in them (evals): a list and a limit before the first number, a table for each kind, a judge that is judged, the width of a number and a rule that decides, and what comes after the yes; and a project, a desk that says whether a new version may go live.
// Written to the full standard (docs/CONTENT.md); the days live in ./w39/. Checked 2027-01-01 with Python 3.14 here and in the page. The measurements are our own, with Ollama 0.40 and qwen2.5:3b on a desktop computer; the trials of days 5 and 6 are played by programs, and the lessons say so.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('قياس برامج النماذج (evals): أفضل، أم صدفة؟', 'Evals: better, or chance?'),
  goal: B('غيّرت الطلب، وتشعر أن البرنامج صار أفضل. هل هذا صحيح؟ في هذا الأسبوع تقيسه: قائمة من رسائل حقيقية الشكل فيها الصعب والنادر، ومسطرة نفحصها أولاً، ورقم يجيب عن السؤال، وحَكَم نحكم عليه هو أيضاً. ثم تتعلم كم يتحرك الرقم وحده، ومتى يحق لك أن تقول «أفضل»، ومتى تقول «لا نعرف». وفي النهاية تكتب مكتباً يقول الكلمة عن كل نسخة جديدة، ولا يستطيع أحد أن يساومه. قسنا ذلك مع نموذج صغير على حاسوبنا، ونعرض الأرقام كما جاءت.',
    'You changed the request, and it feels as if the program had become better. Is this so? In this week you measure it: a list of messages like those of a real shop, with hard ones and rare ones in it, a ruler that is checked first, a number that answers the question, and a judge that is judged, too. Then you learn how much a number moves by itself, when you may say “better”, and when you say “we do not know”. At the end you write a desk that says the word about each new version, and nobody can haggle with it. We measured this with a small model on our own computer, and we show the numbers as they came.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w39/d' + n))
};
