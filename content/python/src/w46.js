// Python week 46 — The cloud without surprises: where a program runs and who pays, a copy that forgets, files that do not pass through you, a queue that loses nothing, and rights, a bill and a plan; and a whole small cloud on the night before Eid as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w46/. Checked 2027-01-01 with Python 3.14 here and in the page. Nothing needs an account. Prices and limits were read in the pages of Google Cloud, AWS and Cloudflare on that day. The templates ran with functions-framework 3.10, Docker 29.10, boto3 1.45 and moto 5.2 (a stand-in for S3 and SQS); nothing was put into a real cloud, and main.tf of day 5 was only read.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('السحابة بلا مفاجآت', 'The cloud without surprises'),
  goal: B('السحابة حاسوب شخص آخر، يظهر حين تحتاجه ويختفي بعد ذلك، ويرسل لك فاتورة. هذا الأسبوع عن المفاجآت الثلاث: عمل يضيع لأن النسخة اختفت، وعمل يحدث مرتين لأن الرسالة عادت، وفاتورة لم يتوقعها أحد. تحسب أين يعمل برنامجك وكم يكلف، وتكتبه بلا ذاكرة، وتدع الملفات تذهب مباشرة إلى المخزن، وتبني طابوراً لا يضيّع شيئاً، وتعطي كل برنامج أصغر مفتاح. لا تحتاج إلى أي حساب. وفي المشروع يمر متجر هدى بليلة العيد في سحابة صغيرة على حاسوبك.',
    'The cloud is the computer of somebody else, which appears when you need it, disappears after that, and sends you a bill. This week is about the three surprises: work that is lost because the copy is gone, work that is done twice because the message came back, and a bill that nobody expected. You calculate where your program runs and what it costs, write it without a memory, let files go right to the store, build a queue that loses nothing, and give each program the smallest key. You need no account for any of it. In the project Huda\'s shop goes through the night before Eid, in a small cloud on your own computer.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w46/d' + n))
};
