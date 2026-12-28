const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('الملاحظات والأرقام', 'Notes and numbers'),
  goal: B('تكتب وأنت تستمع كلمات ورموزاً لا جملاً، وتلتقط الأرقام الصعبة، وتفهم كلمات RAG والـ agents.', 'Write words and symbols, and not sentences, while you listen; catch difficult numbers; and understand the words of RAG and agents.'),
  learn: [
    L(B('كلمات ورموز، لا جمل', 'Words and symbols, not sentences'),
      B("المتحدث أسرع من يدك. اكتب الأسماء والأفعال والأرقام فقط:\n- **→** يؤدي إلى\n- **↑ ↓** يزيد، يقل\n- **=** يعني\n- **≠** ليس كذلك\n- **?** لم أفهم، أعود إليه\n- **!** مهم\n\nسمعت: Bigger models are more accurate, but they are slower and they cost more.\nكتبت: **bigger model → accuracy ↑, speed ↓, cost ↑**\n\nلا رموز صحيحة وأخرى خاطئة: المهم أن تفهمها أنت بعد أسبوع.", "The speaker is faster than your hand. Write only names, verbs and numbers:\n- **→** leads to\n- **↑ ↓** goes up, goes down\n- **=** means\n- **≠** is not the same as\n- **?** I did not get this, go back\n- **!** important\n\nYou hear: Bigger models are more accurate, but they are slower and they cost more.\nYou write: **bigger model → accuracy ↑, speed ↓, cost ↑**\n\nThere are no right and wrong symbols. You only need to understand them after a week."),
      'Bigger models are more accurate, but they are slower and they cost more.',
      B('لا تتوقف لتكتب الجملة كاملة: ستفوتك الجملتان التاليتان.', 'Do not stop to write the full sentence: you will miss the next two.')),
    L(B('الأرقام التي نخلط بينها', 'The numbers that we mix up'),
      B("**13 أم 30؟ 15 أم 50؟** اسمع أين يقع الضغط:\n- thir**TEEN**، fif**TEEN**: الضغط في الآخر، وآخرها n.\n- **THIR**ty، **FIF**ty: الضغط في الأول، وآخرها قصير.\n\nوأشكال أخرى تتكرر:\n- **1.5** = one point five\n- **2,000** = two thousand، وقد تسمع two K\n- **1,000,000,000** = a billion\n- **2026** = twenty twenty-six\n- **a couple of** = اثنان تقريباً\n- **x2 / 3 times** = twice / three times", "**13 or 30? 15 or 50?** Listen for the strong part:\n- thir**TEEN**, fif**TEEN**: the end is strong, and there is an n.\n- **THIR**ty, **FIF**ty: the start is strong, and the end is short.\n\nOther forms that you will hear a lot:\n- **1.5** = one point five\n- **2,000** = two thousand, and some people say two K\n- **1,000,000,000** = a billion\n- **2026** = twenty twenty-six\n- **a couple of** = about two\n- **x2 / 3 times** = twice / three times"),
      'It took 15 minutes on Monday and 50 minutes on Tuesday.',
      B('إن لم تتأكد في اجتماع فاسأل: Sorry, one five or five zero?', 'If you are not sure in a meeting, ask: Sorry, one five or five zero?')),
    L(B('كلمات RAG والـ agents', 'The words of RAG and agents'),
      B("- **training data**: النصوص التي تعلّم منها النموذج.\n- **fine-tuning**: تدريب إضافي على أمثلتك.\n- **inference**: تشغيل النموذج ليجيب، بعد أن انتهى تدريبه.\n- **embedding**: نص تحوّل إلى قائمة أرقام، حتى نقارن المعاني.\n- **RAG**: نبحث أولاً في مستنداتك، ثم نضع ما وجدناه في الـ prompt.\n- **agent**: نموذج يستطيع أن يستعمل أدوات ويختار الخطوة التالية.\n\nفي الفيديوهات تسمع: we **retrieve** the documents, then the model **generates** the answer.", "- **training data**: the text that the model learned from.\n- **fine-tuning**: extra training with your own examples.\n- **inference**: running the model to get an answer, after the training is over.\n- **embedding**: a text that became a list of numbers, so that we can compare meanings.\n- **RAG**: we search your documents first, and then we put what we found in the prompt.\n- **agent**: a model that can use tools and choose the next step.\n\nIn videos you will hear: we **retrieve** the documents, then the model **generates** the answer."),
      'First we retrieve the documents, and then the model generates the answer.',
      B('RAG تقلل الأجوبة المختلقة، ولا تمنعها. من يقول it never makes mistakes يبيع شيئاً.', 'RAG makes wrong answers less common, but it does not stop them. Somebody who says it never makes mistakes is selling something.')),
    L(B('some و any و no', 'some, any and no'),
      B("- **some** في الخبر المثبت: We found **some** errors.\n- **any** في النفي والسؤال: We didn't find **any** errors. / Are there **any** questions?\n- **no** مع فعل مثبت: There are **no** errors.\n- **some** في العرض والطلب: Would you like **some** help? / Can I have **some** time?\n- **any** في الخبر تعني: أيّ واحد كان. **Any** model works here.\n\nوعلى النمط نفسه: something / anything / nothing.", "- **some** in a positive sentence: We found **some** errors.\n- **any** in negatives and questions: We didn't find **any** errors. / Are there **any** questions?\n- **no** with a positive verb: There are **no** errors.\n- **some** when we offer or ask for something: Would you like **some** help? / Can I have **some** time?\n- **any** in a positive sentence means it does not matter which one: **Any** model works here.\n\nThe same goes for something / anything / nothing."),
      "We didn't find any errors in the first test, but we found some in the second.",
      B("✗ We didn't find no errors. نفي واحد يكفي: any مع didn't، أو no بلا didn't.", "✗ We didn't find no errors. One negative is enough: any with didn't, or no without didn't.")),
    L(B('ثلاثة أقسام في الصفحة', 'Three parts on the page'),
      B("طريقة كورنيل (Cornell notes) تقسم الورقة:\n1. **Notes**، يميناً وأكبرها: ما كتبته وأنت تستمع.\n2. **Cues**، عمود ضيق بجانبها: أسئلة تكتبها بعد الفيديو. What is RAG for?\n3. **Summary**، أسفل الصفحة: جملتان بكلماتك.\n\nفي اليوم التالي غطِّ الملاحظات، وأجب من الأسئلة وحدها. ما لا تستطيع أن تجيب عنه هو ما تعود إليه في الفيديو.\n\n**cue** تُنطق مثل الحرف Q.", "The Cornell way divides the page:\n1. **Notes**, on the right, the biggest part: what you wrote while you listened.\n2. **Cues**, a thin column next to them: questions that you write after the video. What is RAG for?\n3. **Summary**, at the bottom: two sentences in your own words.\n\nOn the next day, hide the notes and answer from the questions only. If you can't answer one, go back to that part of the video.\n\n**cue** sounds like the letter Q."),
      'After the video, I write three questions next to my notes.',
      B('ملاحظات لا تعود إليها لا تفيد. خمس دقائق في اليوم التالي أهم من صفحة جميلة.', 'Notes that you never open again do not help. Five minutes on the next day are better than a beautiful page.'))
  ],
  practice: [
    P('اختصر بالرموز: "Short prompts are cheaper, but the answers can be less accurate."', 'Make it shorter with symbols: "Short prompts are cheaper, but the answers can be less accurate."',
      'مثل: short prompt → cost ↓, accuracy ↓ (sometimes)', 'Like: short prompt → cost ↓, accuracy ↓ (sometimes)'),
    P('قل كل زوج بصوت عالٍ وسجّل صوتك: 13 / 30، 14 / 40، 15 / 50، 16 / 60. هل تسمع الفرق؟', 'Say each pair out loud and record it: 13 / 30, 14 / 40, 15 / 50, 16 / 60. Can you hear the difference?',
      'في teen الضغط على الآخر، وفي ty الضغط على الأول.', 'With teen the end is strong, and with ty the start is strong.'),
    P('some أم any أم no؟ Are there ___ questions? / We have ___ time today. We are too busy. / I found ___ bugs in the form. / There isn’t ___ data.', 'some, any or no? Are there ___ questions? / We have ___ time today. We are too busy. / I found ___ bugs in the form. / There isn’t ___ data.',
      'any / no / some / any', 'any / no / some / any'),
    P('طابق: we search first, then answer / a list of numbers for a text / extra training with your examples / a model that uses tools', 'Match a word with each one: we search first, then answer / a list of numbers for a text / extra training with your examples / a model that uses tools',
      'RAG / embedding / fine-tuning / agent', 'RAG / embedding / fine-tuning / agent'),
    P('شغّل دقيقتين من فيديو اليوم الأول، واكتب أسماء وأرقاماً ورموزاً فقط. ثم قل ما فيهما من ورقتك بصوت عالٍ.', 'Play two minutes of the video from day 1, and write only names, numbers and symbols. Then say what was in them, out loud, from your page.',
      'لا يوجد جواب واحد. إن احتجت إلى إعادة الفيديو كي تتكلم، فالملاحظات قصيرة أكثر من اللازم.', 'There is no single answer. If you need to play the video again before you can speak, your notes are too short.'),
    P('اكتب ثلاثة أسئلة Cues على الملاحظات التي كتبتها، وأجب عنها غداً.', 'Write three cue questions for the notes that you wrote, and answer them tomorrow.',
      'مثل: What does the model predict? / Why is training slow? / What is fine-tuning for?', 'Like: What does the model predict? / Why is training slow? / What is fine-tuning for?')
  ],
  code: [
    { u: B('صفحة ملاحظات', 'A page of notes'), p: 'Video: ___ (___ min)\nNOTES: ___ → ___ | ___ ↑ | ___ ↓ | ? ___\nCUES: What is ___? Why does ___?\nSUMMARY: ___' }
  ],
  words: [
    W('training data', 'البيانات التي تعلّم منها النموذج', 'the examples that a model learned from', 'The training data ends in 2025.'),
    W('dataset', 'مجموعة بيانات', 'a group of data for one job', 'We tested it on a small dataset.'),
    W('fine-tuning', 'تدريب إضافي بأمثلتك', 'extra training with your own examples', 'Fine-tuning needs good examples.'),
    W('inference', 'تشغيل النموذج ليجيب', 'running a model to get an answer', 'Inference is slow on this laptop.'),
    W('embedding', 'نص على شكل أرقام', 'a list of numbers for the meaning of a text', 'We save an embedding for each page.'),
    W('RAG', 'بحث ثم إجابة', 'search first, then answer with what you found', 'RAG uses our own documents.'),
    W('agent', 'نموذج يستعمل أدوات', 'a model that can use tools', 'The agent reads the calendar.'),
    W('keyword', 'كلمة أساسية', 'an important word in a text', 'Write the keywords, not the sentence.')
  ],
  drills: [
    HEAR('اضغط **استمع**، واكتب الأرقام الأربعة بالترتيب، وبينها فواصل. انتبه إلى teen و ty.', 'Press **Listen**, and write the four numbers in order, with commas. Be careful with teen and ty.',
      'The first test took 15 minutes. The second one took 50. We ran 13 tests on Monday and 40 on Tuesday.',
      '15, 50, 13, 40',
      [RU('\\b(15|fifteen)\\b', 'مدة الاختبار الأول', 'the time of the first test'), RU('\\b(50|fifty)\\b', 'مدة الاختبار الثاني', 'the time of the second test'), RU('\\b(13|thirteen)\\b', 'اختبارات يوم الاثنين', 'the tests on Monday'), RU('\\b(40|forty)\\b', 'اختبارات يوم الثلاثاء', 'the tests on Tuesday')],
      ['15, 15, 30, 14', '50, 15, 30, 40'],
      [B('في teen تسمع n في الآخر، والضغط عليه.', 'With teen you hear an n at the end, and the end is strong.')]),
    HEAR('اضغط **استمع**، واكتب ملاحظات بلا جمل: ماذا يحدث للدقة، وللسرعة، وللتكلفة؟ اكتب up أو down بعد كل واحدة.', 'Press **Listen**, and write notes with no sentences: what happens to the accuracy, the speed and the cost? Write up or down after each one.',
      'We moved to a bigger model last month. The accuracy went up from 80 to 90 percent. The speed went down, and the cost went up.',
      'bigger model → accuracy up (80 → 90), speed down, cost up',
      [RU('\\baccuracy\\b[^,.;\\n]*(\\bup\\b|↑)|80\\D{1,12}90', 'الدقة: إلى أين ذهبت؟', 'the accuracy: where did it go?'), RU('\\bspeed\\b[^,.;\\n]*(\\bdown\\b|↓)|\\bslower\\b', 'السرعة: إلى أين ذهبت؟', 'the speed: where did it go?'), RU('\\bcosts?\\b[^,.;\\n]*(\\bup\\b|↑)|\\bmore expensive\\b', 'التكلفة: إلى أين ذهبت؟', 'the cost: where did it go?')],
      ['accuracy up, speed up, cost up', 'bigger model, better'],
      [B('سطر واحد يكفي: accuracy up, speed …', 'One line is enough: accuracy up, speed …')]),
    FIX("We didn't find no errors in the test.", ["We didn't find any errors in the test.", 'We found no errors in the test.'], [B("نفي واحد يكفي: any مع didn't.", "One negative is enough: any with didn't.")]),
    SAY('First we search the documents, and then the model writes the answer.'),
    WRITE('اسأل: هل توجد أسئلة؟ استخدم Are there و any و questions.', 'Ask if people have questions. Use Are there, any and questions.', ['Are there any questions?'],
      [B('في السؤال نستخدم any مع الجمع.', 'In a question we use any with a plural.')], { spot: [SP('some questions', 'في هذا السؤال المفتوح نستخدم any.', 'In this open question we use any.')] })
  ],
  read: [
    R('Cornell — The Cornell Note Taking System', 'https://lsc.cornell.edu/how-to-study/taking-notes/cornell-note-taking-system/', 'شاهد مقطع What are Cornell Notes، واكتب ملاحظاته بالطريقة نفسها.', 'Watch What are Cornell Notes, and take notes on it in the same way.'),
    R('Google — Machine Learning Glossary', 'https://developers.google.com/machine-learning/glossary', 'ابحث عن embedding و inference و fine-tuning فقط.', 'Look only for embedding, inference and fine-tuning.'),
    R('Cambridge Grammar — Any', 'https://dictionary.cambridge.org/grammar/british-grammar/any', 'اقرأ Not any and no.', 'Read Not any and no.')
  ],
  challenge: B('خذ حلقة من ست دقائق عن أيّ موضوع. اكتب صفحة ملاحظات بأقسامها الثلاثة، ثم أغلقها. غداً أجب عن أسئلتك الثلاثة، واكتب كم جواباً تذكرت.', 'Take a six-minute episode about any topic. Write a page of notes with its three parts, and close it. Tomorrow, answer your three questions, and write how many you remembered.'),
  quiz: [
    Q(B('سمعت: "Caching makes the page faster." أفضل ملاحظة:', 'You hear: "Caching makes the page faster." The best note is:'), ['cache → speed ↑', 'He said that caching makes the page faster than before', 'page', 'it is good'], B('ثلاثة رموز تحفظ المعنى كله، ويدك تلحق بالمتحدث.', 'Three symbols keep the full meaning, and your hand is fast enough.')),
    Q(B('كيف تعرف أن الرقم 15 وليس 50؟', 'How do you know that it is 15 and not 50?'), [B('الضغط في الآخر، وأسمع n', 'the end is strong, and I hear an n'), B('الكلمة أسرع دائماً من كل الأرقام الأخرى', 'the word is always faster than all the other numbers'), B('الضغط في الأول', 'the start is strong'), B('لا فرق بينهما', 'there is no difference')], B('fifTEEN ضغطها على الآخر، و FIFty ضغطها على الأول.', 'fifTEEN is strong at the end, and FIFty is strong at the start.')),
    Q(B('نبحث في مستنداتنا أولاً، ثم يجيب النموذج. هذا:', 'We search our documents first, and then the model answers. This is:'), ['RAG', 'fine-tuning with new examples', 'a dataset', 'a hallucination'], B('الحرف R من retrieve: نجلب المعلومة، ثم نضعها في الـ prompt.', 'The R is for retrieve: we get the information, and it goes into the prompt.')),
    Q(B("There aren't ___ tests for this function.", "There aren't ___ tests for this function."), ['any', 'no', 'some of', 'nothing'], B("مع النفي aren't نستخدم any، لأن نفياً واحداً يكفي.", "With the negative aren't we use any. One negative is enough.")),
    Q(B('Would you like ___ help?', 'Would you like ___ help?'), ['some', 'any of', 'no', 'nothing'], B('في العرض نستخدم some، مع أن الجملة سؤال.', 'When we offer something we use some, even in a question.')),
    Q(B('انتهى تدريب النموذج، ونحن الآن نشغّله ليجيب. هذا:', 'The training is over, and now we run the model to get answers. This is:'), ['inference', 'training data for the model', 'embedding', 'accuracy'], B('كلمة inference: استعمال النموذج بعد التدريب.', 'inference means that we use the model after its training.')),
    T(B('اكتب بالأرقام: one point five', 'Write it in digits: one point five'), ['1.5'], B('كلمة point هي النقطة بين الواحد والخمسة في العدد.', 'The word point is the dot between the one and the five.')),
    T(B('أكمل بكلمة واحدة: A model that can use tools is an ___ .', 'Complete with one word: A model that can use tools is an ___ .'), ['agent'], B('كلمة agent: نموذج يختار أداة وينفذ خطوة بعد خطوة.', 'An agent chooses a tool and works step by step.')),
    O(B('رتّب عمل RAG:', 'Put the steps of RAG in order:'), ['The user asks a question', 'We search the documents', 'We add the best parts to the prompt', 'The model writes the answer'], B('السؤال، ثم البحث، ثم الـ prompt، ثم الجواب.', 'The question, the search, the prompt, and then the answer.'))
  ]
};
