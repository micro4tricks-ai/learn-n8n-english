const { B, Q, T, O } = require('../lib');
const SOL = `**Video 1: Large Language Models explained briefly (3Blue1Brown, November 2024)**

**Before:** I expect to hear: model, token, prompt, training, data.

**Main idea (first time):** It explains how a chatbot builds an answer: it guesses the next word again and again.

**Notes (second time)**
model = guesses the next word, with a chance for each word
parameters = numbers that decide how it behaves
training: lots of text → change the parameters → better guesses
1st training = internet text / 2nd = people mark bad answers
transformer: each word → list of numbers; attention = the lists "talk" to each other
? attention, why in parallel

**Cues (after)**
What does the model predict?
Why are there two kinds of training?
What is attention for?

**Summary**
This video explains how a large language model works. First, the speaker shows that a model gives a chance to every possible next word. Then he explains two steps of training: one with a lot of text, and one with people who mark bad answers. The key point is that nobody writes the behaviour by hand: it comes from the training. I didn't fully understand attention. I'm going to watch the next lesson about it.

**5 new words in my own sentences**
predict: The app predicts how long the trip will take.
behave: The program behaves in a strange way on old phones.
chance: There is a small chance of rain.
training: The training took three days.
mark: Please mark the wrong answers.

**Words I heard from my list:** 4 of 5 (not token)
**Shadowing:** 5 sentences, recorded two times

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تستمع إلى ثلاثة مقاطع حقيقية، وتخرج من كل واحد بصفحة: فكرة وملاحظات وملخص. ثم تؤدي الاختبار. يُفتح الأسبوع 18 عندما تحصل على 70% أو أكثر.', 'Listen to three real videos or episodes, and finish each one with a page: the idea, the notes and a summary. Then take the test. Week 18 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: خذ عنوان فيديو لم تشاهده، وتوقع خمس كلمات وجملة بـ might.', 'Day 1: take the title of a video that you did not watch. Write five words that you expect, and a sentence with might.'),
    B('اليوم 2: اكتب من الذاكرة ستة رموز، وفرّق بصوتك بين 13 و30، و15 و50.', 'Day 2: write six symbols from memory, and say 13 and 30, 15 and 50 so that nobody can mix them up.'),
    B('اليوم 3: إشارتان لكل واحد: بداية، ومثال، واتجاه آخر، وخلاصة.', 'Day 3: two signposts for each one: a start, an example, another direction, a summary.'),
    B("اليوم 4: سجّل can و can't في جملتين، واسمعهما في اليوم التالي.", "Day 4: record can and can't in two sentences, and listen to them the next day."),
    B('اليوم 5: ملخص من خمس جمل، ثم شرح شيء واحد بمقارنة.', 'Day 5: a summary in five sentences, and then one thing explained with a comparison.'),
    B('أعد تدريبات **استمع** في الأيام الخمسة، وهذه المرة بلا **استمع ببطء**.', 'Do the **Listen** drills of the five days again, and this time without **Listen slowly**.')
  ],
  project: B('**ثلاث صفحات من ثلاثة مقاطع**. اختر ثلاثة فيديوهات أو حلقات بالإنجليزية، من 5 إلى 12 دقيقة: واحد عن الذكاء الاصطناعي، وواحد عن الأتمتة، وواحد عن أيّ شيء تحبه. للأول يمكنك أن تستعمل فيديو اليوم الأول.\n\nاكتب لكل واحد صفحة في `week-17-listening.md`:\n1. **Before**: خمس كلمات تتوقعها.\n2. **Main idea**: جملة واحدة بعد أول مرة.\n3. **Notes**: كلمات ورموز وأرقام من المرة الثانية، مع ? أمام ما لم تفهمه.\n4. **Cues**: ثلاثة أسئلة.\n5. **Summary**: خمس جمل.\n6. **Words**: خمس كلمات جديدة في جمل من عندك.\n\nثم سجّل ملخص أفضلها بصوتك في دقيقتين، وأنت تنظر إلى الملاحظات لا إلى الملخص.\n\nاكتب الملخص بكلماتك. ولا تنسخ نص الفيديو، ولا تطلب من نموذج أن يلخصه عنك: أنت تدرّب أذنك أنت.', '**Three pages from three videos**. Choose three videos or episodes in English, 5 to 12 minutes long: one about AI, one about automation, and one about anything that you like. For the first one, you can use the video from day 1.\n\nWrite a page for each one in `week-17-listening.md`:\n1. **Before**: five words that you expect.\n2. **Main idea**: one sentence after the first time.\n3. **Notes**: words, symbols and numbers from the second time, with a ? next to what you did not get.\n4. **Cues**: three questions.\n5. **Summary**: five sentences.\n6. **Words**: five new words in sentences of your own.\n\nThen record a summary of the best one in two minutes. Look at your notes, and not at the summary.\n\nUse your own words. Do not copy the text of the video, and do not ask a model to sum it up for you: you are training your own ear.'),
  doneIf: [
    B('كُتبت الفكرة الرئيسية قبل تشغيل أيّ نص على الشاشة.', 'You wrote the main idea before you turned on any subtitles.'),
    B('لا توجد جملة كاملة في قسم Notes.', 'There is no full sentence in the Notes part.'),
    B('كل ملخص من خمس جمل، وبالمضارع، وفيه ما لم تفهمه.', 'Each summary has five sentences, in the present, and says what you did not understand.'),
    B('كل رقم في الملخص سمعته مرتين على الأقل.', 'You heard every number in the summary two times or more.'),
    B('أجبت في اليوم التالي عن أسئلة Cues بلا نظر إلى الملاحظات.', 'On the next day, you answered the cue questions without looking at the notes.'),
    B('التسجيل من دقيقتين تقريباً، وفيه أربع إشارات طريق.', 'The recording is about two minutes long, and it has four signposts.')
  ],
  solution: B(SOL + '**لاحظ**\nهذه صفحة واحدة من ثلاث، وهي مثال. فيها علامة ? لم تُحل، وكلمة من القائمة لم تُسمع. هكذا تكون الصفحة الصادقة.', SOL + '**Notice**\nThis is one page of three, and it is an example. It has a ? with no answer yet, and one word from the list never came. That is what an honest page looks like.'),
  pitfalls: [
    B('ساعة كاملة على فيديو واحد صعب. اختر أقصر وأسهل، وأعده.', 'A full hour on one hard video. Choose a shorter and easier one, and play it again.'),
    B('تشغيل النص على الشاشة من أول ثانية. ستقرأ، ولن تتدرب أذنك.', 'Subtitles from the first second. You will read, and your ear will not train.'),
    B('ملاحظات من ثلاث صفحات لفيديو من ست دقائق. اكتب الكلمات المهمة فقط.', 'Three pages of notes for a video of six minutes. Write only the keywords.'),
    B('نقل رقم من فيديو كأنه حقيقة. اكتب من قاله، ومتى: The speaker claims…', 'You repeat a number from a video as if it were a fact. Write who said it, and when: The speaker claims…')
  ],
  test: [
    Q(B('هدف المرة الأولى:', 'The goal of the first time is:'), [B('الفكرة الرئيسية', 'the main idea'), B('كل رقم وكل اسم في الفيديو', 'every number and every name in the video'), B('الترجمة', 'a translation'), B('خمس كلمات جديدة', 'five new words')], B('نعرف الموضوع أولاً، ثم نعود إلى التفاصيل.', 'We find out the topic first, and then go back for the details.')),
    Q(B('The speaker might ___ about security.', 'The speaker might ___ about security.'), ['talk', 'to talk', 'talks', 'talking to'], B('بعد might يأتي الفعل الأصلي بلا to وبلا s.', 'After might we use the base verb, with no to and no s.')),
    Q(B('كم من النص يستطيع النموذج أن يرى في المرة الواحدة؟ اسمه:', 'How much text can a model see at one time? This is its:'), ['context window', 'training data size', 'accuracy', 'hallucination'], B('نقيسها بالـ tokens، وعندما تمتلئ ينسى أول الكلام.', 'We count it in tokens. When it is full, the first messages are lost.')),
    Q(B('الاسم الذي نعطيه لجواب مختلق من نموذج:', 'The name for an invented answer from a model is:'), ['hallucination', 'inference', 'output window', 'embedding'], B('يبدو الجواب واثقاً، لكنه غير صحيح. تأكد من المصدر.', 'The answer sounds sure, but it is wrong. Check the source.')),
    Q(B('This part is about ___ a prompt.', 'This part is about ___ a prompt.'), ['writing', 'to write', 'write', 'wrote'], B('كلمة about حرف جر، فيأتي بعدها الفعل بـ ing.', 'about is a preposition, so the verb after it takes ing.')),
    Q(B('It explains how ___ .', 'It explains how ___ .'), ['the cache works', 'does the cache work', 'works the cache', 'do the cache works'], B('داخل الجملة نعود إلى ترتيب الخبر: الفاعل ثم الفعل.', 'Inside a sentence we use the normal order: subject, then verb.')),
    Q(B('أفضل ملاحظة لـ "More users means more errors":', 'The best note for "More users means more errors" is:'), ['users ↑ → errors ↑', 'He says that more users means more errors', 'users', 'errors ↓'], B('الرمزان يحفظان الفكرة كلها في ثانية واحدة.', 'The symbols keep the full idea, and take one second.')),
    Q(B('سمعت الضغط في آخر الكلمة مع n. الرقم هو:', 'You hear a strong end with an n. The number is:'), ['14', '40', '4', '400'], B('fourTEEN ضغطها على الآخر، أما FORty فعلى الأول.', 'fourTEEN is strong at the end, and FORty is strong at the start.')),
    Q(B('تدريب إضافي لنموذج بأمثلة من عملك:', 'Extra training for a model with examples from your work is:'), ['fine-tuning', 'polling', 'playback', 'inference'], B('النموذج يعرف الكثير، ونحن نضبطه على مهمتنا.', 'The model already knows a lot, and we adjust it to our task.')),
    Q(B('نص تحوّل إلى قائمة أرقام لنقارن المعاني:', 'A text that became a list of numbers, so that we can compare meanings:'), ['an embedding', 'an execution', 'a subtitle', 'an episode'], B('نصان بمعنى قريب لهما قائمتان متقاربتان من الأرقام.', 'Two texts with a similar meaning have similar lists of numbers.')),
    Q(B('We did not find ___ problems.', 'We did not find ___ problems.'), ['any', 'no', 'some of', 'none'], B('مع did not نستخدم any، ونفي واحد يكفي في الجملة.', 'With did not we use any. One negative is enough.')),
    Q(B('نموذج يقرأ التقويم ثم يرسل رسالة بنفسه:', 'A model reads the calendar, and then sends a message by itself. It is:'), ['an agent', 'a dataset', 'a credential', 'a node of data'], B('الـ agent يستعمل أدوات ويختار الخطوة التالية.', 'An agent uses tools and chooses the next step.')),
    Q(B('تسمع The key thing here is… ماذا تفعل؟', 'You hear The key thing here is… What do you do?'), [B('أكتب ما يأتي بعدها', 'I write what comes next'), B('أستريح قليلاً حتى يبدأ الجزء التالي', 'I rest a little until the next part starts'), B('أسرّع الفيديو', 'I speed up the video'), B('أمسح ملاحظاتي', 'I delete my notes')], B('المتحدث يقول لك بنفسه إن هذا أهم ما في الجزء.', 'The speaker is telling you that this is the most important part.')),
    Q(B('It is a great tool, but… أين المهم غالباً؟', 'It is a great tool, but… Where is the important part most often?'), [B('بعد but', 'after but'), B('قبل but، لأن المدح يأتي دائماً في البداية', 'before but, because praise always comes at the start'), B('في العنوان', 'in the title'), B('لا يوجد', 'nowhere')], B('المدح مقدمة، والرأي الحقيقي يأتي بعد but غالباً.', 'The praise opens the door, and the real opinion often comes after but.')),
    Q(B('___ the video is old, the idea is still right.', '___ the video is old, the idea is still right.'), ['Although', 'However', 'But', 'So'], B('تربط although نصفين في جملة واحدة، وبلا but معها.', 'although joins two halves in one sentence, with no but.')),
    Q(B('The free plan is slow. ___, it is enough for us.', 'The free plan is slow. ___, it is enough for us.'), ['However', 'Although', 'Because', 'Such as'], B('جملة جديدة بعد نقطة، وبعد however تأتي فاصلة.', 'A new sentence after a full stop, and however takes a comma.')),
    Q(B('Did you write this ___ ?', 'Did you write this ___ ?'), ['yourself', 'by you', 'youself', 'yourselfs'], B('للتأكيد: أنت، لا شخص آخر. والمفرد ينتهي بـ self.', 'It makes it strong: you, and nobody else. One person ends in self.')),
    Q(B('What starts a workflow?', 'What starts a workflow?'), ['a trigger', 'a credential', 'an output', 'an item list of the last run'], B('مثل رسالة جديدة أو موعد: الشيء الذي يبدأ التشغيل.', 'It can be a new message or a time: the thing that starts the run.')),
    Q(B('بيانات دخول محفوظة في أداة أتمتة:', 'Saved login details in an automation tool are:'), ['a credential', 'a trigger', 'a mapping of fields', 'a bias'], B('نحفظها في مكانها، ولا نكتبها داخل الكود أبداً.', 'We keep it in its own place, and never write it in the code.')),
    Q(B("سمعت: We CAN'T ship today، والكلمة القوية هي can't. المعنى:", "You hear: We CAN'T ship today, and can't is the strong word. This means:"), [B('لا نستطيع', 'it is not possible'), B('نستطيع إن بدأنا الآن فوراً', 'it is possible if we start right now'), B('نستطيع', 'it is possible'), B('أرسلناه', 'we already did it')], B("في الإثبات تكون can قصيرة، والقوية هي ship.", "In the positive one, can is short, and ship is the strong word.")),
    Q(B('زميل بلهجة لا تعرفها. تقول:', 'A colleague has an accent that is new to you. You say:'), ['Sorry, could you say that again a bit more slowly?', 'I do not understand your accent, so please write it all.', 'Speak better.', 'What?!'], B('تطلب الإعادة بأدب، ولا تتكلم عن لهجته هو.', 'You ask to hear it again, and you do not talk about the accent.')),
    Q(B("I'm gonna في إيميل عمل تصبح:", "In a work email, I'm gonna becomes:"), ["I'm going to", 'I gone to', "I'm go to", 'I going'], B('الشكل القصير للكلام فقط، ونكتب الشكل الكامل.', 'The short form is only for speaking, and we write the full one.')),
    Q(B('تشغيل الخطوة مرتين لا يغيّر النتيجة. هي:', 'If the step runs twice, the result does not change. It is:'), ['idempotent', 'suspicious', 'fluent', 'random'], B('مثل زر المصعد: ضغطة أو خمس، والمصعد يأتي مرة.', 'It is like the button of a lift: press once or five times, one lift comes.')),
    Q(B('لإجابات أكثر ثباتاً من نموذج نختار temperature:', 'For answers that change less, we set the temperature of a model:'), ['low', 'high', 'very high, near the maximum', 'to a word'], B('كلما ارتفعت زاد العشوائي في اختيار الكلمة التالية.', 'The higher it is, the more random the next word becomes.')),
    Q(B('شغّلت المتحدثة الاختبار أمامنا ورأينا النتيجة. She ___ that it works.', 'The speaker ran the test, and we saw the result. She ___ that it works.'), ['shows', 'claims with no proof', 'hopes', 'forgets'], B('رأينا الدليل بأعيننا، فالفعل shows هو الأدق.', 'We saw the proof ourselves, so shows is the right verb.')),
    Q(B('He recommends ___ a second model.', 'He recommends ___ a second model.'), ['trying', 'to try', 'try to', 'tried'], B('بعد recommend يأتي الفعل بـ ing، وليس to.', 'After recommend the verb takes ing, and not to.')),
    Q(B('We tested three ___ .', 'We tested three ___ .'), ['LLMs', "LLM's", "LLMs'", 'LLM'], B('جمع الاختصار: s صغيرة بلا أيّ علامة قبلها.', 'An abbreviation takes a small s for more than one, with no mark.')),
    Q(B('أيّها صحيح؟', 'Which one is correct?'), ['a URL', 'an URL', 'a API', 'an user'], B('ننظر إلى الصوت: URL و user تبدآن بصوت yoo.', 'Listen to the sound: URL and user start with yoo.')),
    Q(B('أفضل حماية إن سُرقت كلمة مرورك:', 'Your password was stolen. What still protects you?'), ['two-factor authentication', 'a longer email address with numbers', 'a new screen', 'a podcast'], B('اللص عنده كلمة المرور، ولا يملك الخطوة الثانية.', 'The thief has the password, but not the second step.')),
    Q(B('من الأسبوع 16: If you ___ today, we can start on Sunday.', 'From week 16: If you ___ today, we can start on Sunday.'), ['sign', 'will sign', 'signing', 'would to sign'], B('بعد if في العرض الحقيقي نستخدم المضارع البسيط.', 'After if in a real offer we use the present simple.')),
    Q(B("من الأسبوع 16: I'll send it ___ Thursday, on that day or before.", "From week 16: I'll send it ___ Thursday, on that day or before."), ['by', 'until', 'since', 'within'], B('حرف by مع شيء يحدث مرة واحدة قبل الموعد.', 'by goes with something that happens once before the time.')),
    Q(B('من الأسبوع 15: كلمة أهمية لملاحظة تمنع الدمج:', 'From week 15: the label of a comment that stops the merge is:'), ['Blocking', 'Nit', 'Praise', 'Optional, but nice to have'], B('مثل مفتاح سري مطبوع في السجل: لا دمج قبل إصلاحه.', 'Like a secret key in a log: no merge before the fix.')),
    T(B('أكمل بكلمة واحدة: The model ___ the next word. (الفعل: يتوقع)', 'Complete with one word: The model ___ the next word. (the verb that means to say what comes next)'), ['predicts', 'predict'], B('الفعل predict يتكرر في كل شرح عن النماذج.', 'The verb predict is in every talk about these models.')),
    T(B('اكتب بالأرقام: two point five', 'Write it in digits: two point five'), ['2.5'], B('كلمة point هي النقطة: اثنان ثم نقطة ثم خمسة.', 'point is the dot: two, a dot, and then five.')),
    T(B('أكمل بكلمة واحدة: RAG means that we ___ our documents first, and then the model answers.', 'Complete with one word: RAG means that we ___ our documents first, and then the model answers.'), ['search', 'retrieve', 'read', 'check'], B('نبحث في المستندات أولاً، ثم يكتب النموذج جوابه.', 'We search the documents first, and then the model writes.')),
    T(B('أكمل بكلمة واحدة: ___ say you have 50 clients. (نتخيل مثالاً)', 'Complete with one word: ___ say you have 50 clients. (we imagine an example)'), ["Let's", 'Lets', 'Let us'], B("العبارة Let's say تبدأ مثالاً متخيلاً في الشرح.", "Let's say starts an imagined example in a talk.")),
    T(B('أكمل بكلمة واحدة: The job runs by ___ at midnight.', 'Complete with one word: The job runs by ___ at midnight.'), ['itself'], B('شيء واحد يعمل وحده بلا مساعدة: by itself.', 'One thing works with no help: by itself.')),
    T(B('أكمل بكلمة واحدة: A message that wants to steal your password is called ___ .', 'Complete with one word: A message that wants to steal your password is called ___ .'), ['phishing'], B('تُنطق مثل fishing، وتُكتب بحرفي ph في أولها.', 'It sounds like fishing, and we write it with ph.')),
    T(B('أكمل بكلمة واحدة: Slow it ___ , please. It is too fast.', 'Complete with one word: Slow it ___ , please. It is too fast.'), ['down'], B('الفعل slow down ينفصل، والضمير يأتي في الوسط.', 'slow down can split, and the pronoun goes in the middle.')),
    O(B('رتّب العمل على فيديو:', 'Put the work on a video in order:'), ['Guess five words from the title', 'Listen and write the main idea', 'Listen again and take notes', 'Write a summary'], B('توقّع، ثم الفكرة، ثم الملاحظات، ثم الملخص.', 'Guess, get the idea, take notes, and then sum up.')),
    O(B('رتّب الشرح:', 'Put the talk in order:'), ["Let's start with the problem.", "Now let's move on to the solution.", "Let's say you have a small shop.", 'To sum up, the shop calls you.'], B('البداية أولاً، ثم الانتقال، ثم المثال، ثم الخلاصة.', 'A start, a move, an example, and then the summary.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Instead of', 'asking', 'every minute,', 'we wait', 'for a call.'], B('العبارة Instead of ثم ing، ثم الفاصلة، ثم الجملة الأصلية.', 'Instead of and ing, a comma, and then the main sentence.'))
  ]
};
