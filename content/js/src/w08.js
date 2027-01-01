// JavaScript week 8 — Errors and how to find them: reading what an error says, try and catch without swallowing, hunting a mistake as a method, the debugger, programs that are honest when they fail; an inherited program with nine reports as the project of the second month.
// Written to the full standard (docs/CONTENT.md); the days live in ./w08/. Checked 2027-01-02 with Node 24 and in the page. Nothing needs an account or a paid service.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-02',
  level: B('مبتدئ · مكثّف', 'Beginner · intensive'),
  title: B('الأخطاء: اقرأها، واصطدها، واحرس مكانها', 'Errors: read them, hunt them, and guard the place'),
  goal: B('تقرأ رسالة الخطأ وطريقها حتى سطرك، وتمسك ما تعرفه وتترك الباقي يصعد، وتصطاد أي خطأ بطريقة ثابتة: أظهره، وصغّره، وخمّن واسأل. توقف البرنامج بالمنقّح وتنظر في داخله، وتكتب برنامجاً يقول الحقيقة حين يفشل. والمشروع يختم الشهر الثاني: برنامج كتبه غيرك، وتسعة بلاغات بكلام الناس، وإصلاح لكل بلاغ مع حالة تحرسه.',
    'You read the message of an error and its path down to your line, catch what you know and let the rest climb, and hunt any mistake with a fixed method: show it, make it small, guess and ask. You stop a program with the debugger and look inside, and write a program that tells the truth when it fails. The project closes the second month: a program that somebody else wrote, nine reports in people\'s own words, and for each of them a repair and a case that guards it.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w08/d' + n))
};
