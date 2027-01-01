// Python week 41 — Making a program faster without changing its numbers: counting and measuring, the profiler, the right structure, memory and disk and neighbours, and asking less often; and the report of the night as the project.
// Written to the full standard (docs/CONTENT.md); the days live in ./w41/. Checked 2027-01-01 with Python 3.14 here and in the page, py-spy 0.4.4 and PostgreSQL 16. The measurements are our own, on a desktop computer; what comes only from documentation is named as such in the lesson.
const { B } = require('./lib');
module.exports = {
  std: 2, checked: '2027-01-01',
  level: B('متقدم', 'Advanced'),
  title: B('أسرع، بأرقام: القياس والـ profiling', 'Faster, with numbers: measuring and profiling'),
  goal: B('برنامج صحيح وبطيء يسأل سؤالاً واحداً: أين يذهب الوقت؟ في هذا الأسبوع تجيب عنه بالأرقام لا بالتخمين. تعدّ قبل أن تقيس، وتقرأ ما يقوله الـ profiler، وتختار البنية التي تأخذ الحلقة من داخل الحلقة، وتعرف من ينتظر من: المعالج أم الذاكرة أم القرص أم الجار. ثم تسأل أقل، دون أن يرى أحد ما ليس له. وفي المشروع تجعل تقرير الليل يصل في ثوانٍ، ولا يتغير فيه رقم واحد.',
    'A program that is right and slow asks a single question: where does the time go? In this week you answer it with numbers, and not with a guess. You count before you measure, read what a profiler says, choose the structure that takes the loop out of the loop, and find out who waits for whom: the processor, the memory, the disk or a neighbour. Then you ask less often, and nobody sees what belongs to somebody else. In the project you make the report of the night arrive in seconds, and not one number in it changes.'),
  days: [1, 2, 3, 4, 5, 6].map(n => require('./w41/d' + n))
};
