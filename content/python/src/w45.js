// Python week 45 — From a push to a customer: an image that you can trust, a start and a stop that nobody notices, the way from a push to an image, a new version for a few customers first, and a release with a story; and a release program for three servers as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w45/. Checked 2027-01-01 with Python 3.14 here and in the page, fastapi 0.170, Docker 29.10, Caddy 2.10, PostgreSQL 16, uv 0.14. The Dockerfile was built and run with a stand-in for the base image. The two workflow files passed the schema and zizmor 1.34, and have not run at GitHub.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('من الدفعة إلى العميل', 'From a push to a customer'),
  goal: B('الكود جاهز على جهازك. وهذا الأسبوع عن الطريق من هناك إلى العملاء دون أن يلاحظ أحد. تبني صورة صغيرة بلا أسرار ولها بصمة، وتجعل البرنامج يبدأ حين يستعد ويقف بعد أن يكمل ما في يده، وتكتب طريقاً يبني مرة واحدة ويجرّب الصورة نفسها، وتعطي النسخة الجديدة لقليل من العملاء أولاً، وتعرف في أي لحظة ماذا يعمل ومن بناه. وفي المشروع تكتب بوابة تنشر على ثلاثة خوادم، وترجع وحدها في 28 يوماً صعباً.',
    'The code is ready on your computer. This week is about the way from there to the customers, without anybody noticing. You build a small image with a digest and no secrets, make the program start when it is ready and stop once it has finished what it holds, write a road that builds once and tries that very image, give a new version to a few customers first, and know at any moment what is running and who built it. In the project you write a gate that releases to three servers, and goes back by itself on 28 bad days.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w45/d' + n))
};
