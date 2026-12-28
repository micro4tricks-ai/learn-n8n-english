const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU } = require('../lib');
module.exports = {
  title: B('السيرة الذاتية', 'The CV'),
  goal: B('تكتب صفحة واحدة صادقة: كل سطر فيها فعل قوي، وعمل محدد، ونتيجة تستطيع أن تشرحها.', 'Write one honest page: each line has a strong verb, a clear piece of work, and a result that you can explain.'),
  learn: [
    L(B('سطر الإنجاز', 'The achievement line'),
      B("ثلاثة أجزاء: **فعل قوي في الماضي** + **ماذا** + **النتيجة**.\n\n| ضعيف | قوي |\n|---|---|\n| I was responsible for reports | **Automated** the weekly report, from 2 hours to 5 minutes |\n| Worked on a website | **Built** a booking page for a small clinic |\n| Helped with errors | **Reduced** failed orders from 40 to 12 a month |\n\nلا نكتب **I** في السيرة: نبدأ بالفعل مباشرة.\n\nلا رقم عندك؟ اكتب نتيجة تراها العين: used every day by three people.", "Three parts: **a strong verb in the past** + **what** + **the result**.\n\n| Weak | Strong |\n|---|---|\n| I was responsible for reports | **Automated** the weekly report, from 2 hours to 5 minutes |\n| Worked on a website | **Built** a booking page for a small clinic |\n| Helped with errors | **Reduced** failed orders from 40 to 12 a month |\n\nWe do not write **I** in a CV: we start with the verb.\n\nNo number? Write a result that people can see: used every day by three people."),
      'Automated the weekly report, from two hours to five minutes.',
      B('كل رقم في السيرة قد يصبح سؤالاً: How did you measure that? لا تكتب ما لا تستطيع شرحه.', 'Every number in a CV can become a question: How did you measure that? Do not write what you cannot explain.')),
    L(B('أفعال قوية', 'Strong verbs'),
      B("- **بناء**: built, created, designed, set up\n- **تحسين**: improved, reduced, automated, simplified\n- **قيادة وتعليم**: led, trained, organised\n- **إصلاح**: fixed, solved, replaced\n- **كتابة**: wrote, documented\n\nلوظيفتك الحالية استعمل المضارع: **Maintain** ten workflows for two shops. ولما انتهى استعمل الماضي: **Built** …\n\nلا تكرر الفعل نفسه في كل سطر. ولا تكتب led إن كنت وحدك في المشروع.", "- **Making**: built, created, designed, set up\n- **Making better**: improved, reduced, automated, simplified\n- **Leading and teaching**: led, trained, organised\n- **Solving**: fixed, solved, replaced\n- **Writing**: wrote, documented\n\nFor the job that you have now, use the present: **Maintain** ten workflows for two shops. For work that is finished, use the past: **Built** …\n\nDo not use the same verb on each line. And do not write led if you were alone in the project."),
      'Built and documented an order flow for a small shop.',
      B('✗ Responsible for building. ✓ Built. الفعل أقصر وأقوى.', '✗ Responsible for building. ✓ Built. The verb is shorter and stronger.')),
    L(B('أقسام الصفحة', 'The parts of the page'),
      B("بالترتيب:\n1. **Name**، و **job title**، ومدينتك، وإيميل، ورابط GitHub.\n2. **Summary**: سطران.\n3. **Projects** أو **Experience**: الأحدث أولاً.\n4. **Skills**: ما تستطيع أن تُسأل عنه.\n5. **Education** و **Languages**.\n\nلا خبرة عمل بعد؟ ضع Projects قبل Experience. مشروع حقيقي له رابط أفضل من وظيفة لا علاقة لها.\n\nولا نكتب عادةً في سيرة لشركة عالمية: تاريخ الميلاد، والحالة الاجتماعية، ورقم الهوية. وقد تختلف العادة من بلد إلى بلد، فاقرأ الإعلان.", "In this order:\n1. **Name**, **job title**, your city, an email and a GitHub link.\n2. **Summary**: two lines.\n3. **Projects** or **Experience**: the newest first.\n4. **Skills**: only things that they can ask you about.\n5. **Education** and **Languages**.\n\nNo work experience yet? Put Projects before Experience. A real project with a link is better than a job that has nothing to do with this one.\n\nIn a CV for an international company, people usually leave out the date of birth, married or single, and ID numbers. Habits change from country to country, so read the job ad."),
      'Junior automation developer who builds n8n workflows for small shops.',
      B('Languages: Arabic (native), English (B1). اكتب مستواك الحقيقي. ستُجرى المقابلة به.', 'Languages: Arabic (native), English (B1). Write your real level. The interview will use it.')),
    L(B('built أم have built؟', 'built or have built?'),
      B("- **الماضي البسيط**: عمل انتهى، وله وقت. I **built** it in 2025.\n- **المضارع التام**: خبرة حتى الآن، بلا وقت محدد. I**'ve built** ten workflows.\n\nفي السيرة: أسطر الإنجاز بالماضي البسيط. والملخص قد يأخذ المضارع التام: **Has built** أو Built.\n\nفي رسالة أو مقابلة، ابدأ بالتام، ثم أعطِ مثالاً بالماضي:\nI**'ve built** ten workflows. Last month, I **built** one for a clinic.\n\nكلمات التام: ever, never, so far, since, for.", "- **Past simple**: the work is finished, and it has a time. I **built** it in 2025.\n- **Present perfect**: experience up to now, with no exact time. I**'ve built** ten workflows.\n\nIn the CV, the achievement lines take the past simple.\n\nIn a message or an interview, start with the perfect, and then give an example in the past:\nI**'ve built** ten workflows. Last month, I **built** one for a clinic.\n\nWords for the perfect: ever, never, so far, since, for."),
      "I've built ten workflows, and last month I built one for a clinic.",
      B("✗ I've built it in 2025. الوقت المحدد يطلب الماضي: I built it in 2025.", "✗ I've built it in 2025. An exact time needs the past: I built it in 2025.")),
    L(B('رسالة التقديم', 'The cover letter'),
      B("نصف صفحة، بثلاث فقرات:\n1. **لماذا أكتب**: I'm applying for the Junior Automation Developer role.\n2. **لماذا أنا**: مثال واحد من عملك، يطابق شيئاً في الإعلان.\n3. **الخطوة التالية**: I'd be happy to show you a short demo.\n\n**apply for** a job، و **apply to** a company.\n\nاقرأ الإعلان، وضع خطاً تحت ثلاث كلمات يكررها، واستعملها إن كانت صحيحة عنك.\n\nيمكنك أن تطلب من نموذج ذكاء اصطناعي مراجعة لغتك. لكن القصة قصتك، وكل كلمة يجب أن تستطيع قولها في المقابلة.", "Half a page, in three paragraphs:\n1. **Why I am writing**: I'm applying for the Junior Automation Developer role.\n2. **Why me**: one example from your work that fits something in the ad.\n3. **The next step**: I'd be happy to show you a short demo.\n\n**apply for** a job, and **apply to** a company.\n\nRead the ad, underline three words that it repeats, and use them if they are true about you.\n\nYou can ask an AI model to check your language. But the story is yours, and you must be able to say every word in the interview."),
      "I'm applying for the Junior Automation Developer role.",
      B('رسالة واحدة لعشرين شركة تظهر من السطر الأول. غيّر فقرة «لماذا أنا» كل مرة.', 'One letter for twenty companies: people can tell from the first line. Change the Why me part each time.'))
  ],
  practice: [
    P('حوّل: I was responsible for the client list. / I helped with the website.', 'Make these strong: I was responsible for the client list. / I helped with the website.',
      'مثل: Cleaned and organised a list of 800 clients. / Built the contact page of the website.', 'Like: Cleaned and organised a list of 800 clients. / Built the contact page of the website.'),
    P('اكتب ثلاثة أسطر إنجاز صادقة من هذه الرحلة نفسها (مشاريع n8n مثلاً).', 'Write three honest achievement lines from this journey (your n8n projects, for example).',
      'مثل: Built an order workflow in n8n with error alerts, tested with 40 sample orders.', 'Like: Built an order workflow in n8n with error alerts, tested with 40 sample orders.'),
    P('built أم have built: I ___ three tools so far. / I ___ this one in May. / I ___ never ___ a mobile app.', 'built or have built: I ___ three tools so far. / I ___ this one in May. / I ___ never ___ a mobile app.',
      "'ve built / built / 've, built", "'ve built / built / 've, built"),
    P('اكتب ملخصاً من سطرين لأعلى سيرتك: من أنت، وماذا تبني، ولمن.', 'Write a summary of two lines for the top of your CV: who you are, what you build, and for whom.',
      'مثل: Junior automation developer. I build n8n workflows that help small shops to answer clients faster.', 'Like: Junior automation developer. I build n8n workflows that help small shops to answer clients faster.'),
    P('apply for أم apply to: ___ a job / ___ a company / ___ the role', 'apply for or apply to: ___ a job / ___ a company / ___ the role',
      'for / to / for', 'for / to / for'),
    P('خذ إعلان وظيفة حقيقياً بالإنجليزية، وانقل منه ثلاث كلمات مكررة. أيّها صحيح عنك اليوم؟', 'Take a real job ad in English, and copy three words that it repeats. Which ones are true about you today?',
      'الكلمة التي ليست صحيحة بعد: هدف للدراسة، لا سطر في السيرة.', 'A word that is not true yet is something to study, and not a line for the CV.')
  ],
  code: [
    { u: B('سيرة من صفحة واحدة', 'A one-page CV'), p: 'NAME — Junior automation developer\nCity / email / github.com/___\n\nSUMMARY\nI build ___ for ___ .\n\nPROJECTS\n- Built ___ , so that ___ . (link)\n- Automated ___ , from ___ to ___ .\n\nSKILLS\n___ , ___ , ___\n\nLANGUAGES\nArabic (native), English (B1)' }
  ],
  words: [
    W('CV', 'سيرة ذاتية', 'a page about your work and skills (resume in America)', 'Send your CV as a PDF.'),
    W('cover letter', 'رسالة التقديم', 'a short letter that goes with a CV', 'The cover letter has three paragraphs.'),
    W('job title', 'المسمى الوظيفي', 'the name of a job', 'My job title is support engineer.'),
    W('vacancy', 'وظيفة شاغرة', 'a job that is free', 'They have a vacancy in the data team.'),
    W('apply', 'يتقدّم لوظيفة', 'to ask for a job in writing', 'I applied for two jobs this week.'),
    W('candidate', 'مرشّح للوظيفة', 'a person who wants the job', 'Each candidate gets the same task.'),
    W('achievement', 'إنجاز', 'something good that you did with work', 'Write one achievement on each line.'),
    W('improve', 'يحسّن', 'to make better', 'I improved the speed of the page.')
  ],
  drills: [
    SAY("I'm applying for the junior developer role."),
    FIX("I've built this tool in 2025.", ['I built this tool in 2025.'], [B('سنة محددة. أيّ زمن تطلب؟', 'There is an exact year. Which tense does it need?')]),
    FIX('I want to apply to the job of a data analyst.', ['I want to apply for the job of a data analyst.', 'I want to apply for the job of data analyst.', 'I want to apply for a data analyst job.'], [B('apply to للشركة. وللوظيفة؟', 'apply to is for a company. What about a job?')]),
    WRITE('اجعل هذه الجملة سطراً في سيرتك، يبدأ بالفعل وبلا ضمير المتكلم: I was responsible for the weekly report, and I automated it.', 'Turn this into a CV line with no I: I was responsible for the weekly report, and I automated it. Start with the verb.', ['Automated the weekly report.', 'Automated the weekly report'],
      [B('فعل واحد في الماضي، ثم الشيء.', 'One verb in the past, and then the thing.')]),
    FREE('اكتب سطر إنجاز صادقاً عن شيء بنيته أو حسّنته. ابدأ بفعل في الماضي، واذكر النتيجة أو من يستعمله.', 'Write an honest achievement line about something that you built or made better. Start with a verb in the past, and say the result or who uses it.',
      'Built an order form for a small shop, used every day by three people.',
      [RU('^\\W*(built|created|designed|set up|improved|reduced|automated|simplified|led|trained|organi[sz]ed|fixed|solved|replaced|wrote|documented|cleaned|added|tested|made|moved|connected)\\b', 'يبدأ بفعل قوي في الماضي', 'it starts with a strong verb in the past'), RU('(\\d|\\b(one|two|three|four|five|six|ten|every|from|so that|used by|used|for|which)\\b)', 'نتيجة، أو رقم، أو من يستعمله', 'a result, a number, or who uses it'), RU('\\b(I|my)\\b', 'بلا I وبلا my', 'no I and no my', { not: 1 }), RU('\\bresponsible for\\b', 'بلا responsible for', 'no responsible for', { not: 1 })],
      ['I was responsible for many things.', 'I built a form for my shop.', 'Worked hard.'],
      [B('جرّب: Built … for …، أو Automated …, from … to …', 'Try: Built … for …, or Automated …, from … to …')])
  ],
  read: [
    R('Europass — Create your CV', 'https://europass.europa.eu/en/create-europass-cv', 'اقرأ How to create a good CV. لا يلزمك أن تنشئ حساباً.', 'Read How to create a good CV. You do not need an account.'),
    R('National Careers Service — How to write a CV', 'https://nationalcareers.service.gov.uk/careers-advice/cv-sections', 'اقرأ أقسام السيرة، وقارنها بأقسامك.', 'Read about the sections of a CV, and compare them with yours.'),
    R('Cambridge Grammar — Past simple or present perfect?', 'https://dictionary.cambridge.org/grammar/british-grammar/past-simple-or-present-perfect', 'اقرأ Definite time in the past و Time up to now.', 'Read Definite time in the past, and Time up to now.')
  ],
  challenge: B('أعطِ سيرتك لشخص، ودعه ينظر إليها عشر ثوان فقط، ثم أخفها. ماذا يتذكر؟ إن لم يكن أهم شيء عندك، فانقل ذلك الشيء إلى أعلى الصفحة.', 'Give your CV to a person for only ten seconds, and then hide it. What do they remember? If it is not your most important point, move that point to the top.'),
  quiz: [
    Q(B('أقوى سطر في سيرة:', 'The strongest CV line:'), ['Reduced failed orders from 40 to 12 a month', 'I was responsible for orders and many other tasks', 'Orders', 'Worked hard on orders'], B('فعل قوي، وشيء محدد، ونتيجة تستطيع شرحها.', 'A strong verb, a clear thing, and a result that you can explain.')),
    Q(B('I ___ ten workflows so far.', 'I ___ ten workflows so far.'), ['have built', 'built', 'have build', 'was building'], B('so far تعني حتى الآن، فنستعمل المضارع التام.', 'so far means up to now, so we use the present perfect.')),
    Q(B('I ___ this app in March 2025.', 'I ___ this app in March 2025.'), ['built', 'have built', 'has built', 'have been built'], B('وقت محدد انتهى، فنستعمل الماضي البسيط وحده.', 'The time is exact and finished, so we use the past simple.')),
    Q(B('لا خبرة عمل عندك بعد. ماذا تفعل؟', 'You have no work experience yet. What do you do?'), [B('أضع مشاريعي أولاً، مع روابطها', 'put my projects first, with links'), B('أكتب وظيفة لم أعملها، لأن الجميع يفعل ذلك', 'write a job that I never had, because everybody does'), B('أترك الصفحة فارغة', 'leave the page blank'), B('لا أتقدم أبداً', 'never apply')], B('المشروع الحقيقي دليل، والوظيفة المخترعة تنكشف في أول سؤال.', 'A real project is proof. An invented job falls at the first question.')),
    Q(B("I'm applying ___ the role of tester.", "I'm applying ___ the role of tester."), ['for', 'to', 'on', 'at'], B('للوظيفة نقول apply for، وللشركة نقول apply to.', 'We apply for a job, and we apply to a company.')),
    Q(B('أيّ سطر لا يصلح إن كنت وحدك في المشروع؟', 'You were alone in the project. Which line is not honest?'), ['Led a team of five developers', 'Built the full app alone', 'Tested the app with three users', 'Wrote the documentation'], B('كلمة led تعني أنك قدت آخرين، ولم يكن هناك أحد.', 'led means that you guided other people, and there were none.')),
    T(B('أكمل بكلمة واحدة: Send your CV with a ___ letter.', 'Complete with one word: Send your CV with a ___ letter.'), ['cover', 'covering'], B('الرسالة التي ترافق السيرة اسمها cover letter.', 'The letter that goes with a CV is a cover letter.')),
    T(B('اكتب الماضي من build:', 'Write the past of build:'), ['built'], B('فعل شاذ: build ثم built ثم built، بحرف t.', 'It is irregular: build, built, built, with a t.')),
    O(B('رتّب أقسام السيرة لمن بلا خبرة عمل:', 'Put the CV of a person with no work experience in order:'), ['Name and links', 'Summary', 'Projects', 'Skills', 'Languages'], B('من أنت، ثم الملخص، ثم الدليل (المشاريع)، ثم الباقي.', 'Who you are, the summary, the proof (projects), and the rest.'))
  ]
};
