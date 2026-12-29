const { B, Q, T, O } = require('../lib');
const SOL = `**My reading file, month 7** (the texts, names and numbers in this example are invented)

**1. An article, in three lengths**
- One-liner: Early tests save time, because old bugs are harder to find.
- For a manager: The team wrote tests before the code for three months. Bugs in new versions went from 14 to 6. The writers say that the first month was slower. We could try it on one small project in January.
- Full summary: see the page \`early-tests-summary.md\`.

**2. A page of docs, as a Cornell page**
| Cue | Notes |
|---|---|
| When does the token expire? | After 24 hours. |
| What must I do before that? | Ask for a new one with the refresh token. |
| What happens if I don't? | The API answers with 401. |

Summary: Refresh the token before 24 hours, or the calls will fail.

**3. A talk, twelve minutes**
- 02:10 the problem: orders got lost at night
- 07:40 the queue settings !
- In three sentences: The team lost orders when the store was offline. They put a queue before the store. Since then, they say, no order has been lost.

**4. One sentence, in my own words**
- The text (Hassan): «Short messages may help some clients, but only if the main point comes first.»
- My version: According to Hassan, brief texts can be useful for a number of clients, as long as they start with the most important idea.
- I checked: may → can, some → a number of, only if → as long as.

**5. Three notes with one idea**
- A queue keeps orders safe when the store is offline
- A token with a short life is less dangerous when it is stolen. **This explains why tokens expire.**
- A summary is a choice, and not a small copy

**6. Month 7 in five sentences**
This month, I learned how to read specs, code, papers and long articles. I used to read every word from top to bottom. Now I look at the headings and the numbers first. I still don't understand some words in research papers. Next month, I'm going to write my first design doc.

`;
module.exports = {
  title: B('ختام الشهر السابع والاختبار', 'Close month 7, and take the test'),
  goal: B('تجمع قراءة الشهر كله في ملف واحد تستعمله بعد ذلك، ثم تؤدي الاختبار. يُفتح الأسبوع 29 عندما تحصل على 70% أو أكثر.', 'Bring the reading of the full month together in one file that you will use again, and then take the test. Week 29 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: لخّص مقالاً تعرفه في جملة أقل من 20 كلمة.', 'Day 1: sum up an article that you know in one sentence of under 20 words.'),
    B('اليوم 2: غطِّ ورقة كورنيل، وأجب عن أسئلتها بصوتك.', 'Day 2: cover your Cornell page, and answer its questions aloud.'),
    B('اليوم 3: قل من الذاكرة الأقسام الثلاثة لملخص الاجتماع.', 'Day 3: from memory, say the three parts of a meeting summary.'),
    B('اليوم 4: أعد صياغة جملة بأداتين، ثم افحص may و some و only.', 'Day 4: say a sentence another way with two tools, and then check may, some and only.'),
    B('اليوم 5: ابحث في ملاحظاتك عن شيء تعلمته في الأسبوع 25. كم ثانية احتجت؟', 'Day 5: look in your notes for something from week 25. How many seconds did you need?'),
    B('من الأسبوع 27: خذ ادعاءً قوياً من إعلان، واكتبه بحذر مناسب.', 'From week 27: take a strong claim from an ad, and write it with the right amount of care.')
  ],
  project: B('**مشروع ختام الشهر: ملف القراءة التقنية**. اكتب بالإنجليزية في `week-28/reading-file.md`:\n1. مقال واحد بثلاثة أطوال: جملة، وأربعة أسطر لمدير، وصفحة.\n2. صفحة وثائق واحدة على طريقة كورنيل: ثلاثة أسئلة على الأقل، وخلاصة.\n3. فيديو أو بودكاست تقني من عشر دقائق أو أكثر: وقتان مهمان، وثلاث جمل.\n4. جملة من مصدر حقيقي بصياغتك، مع المصدر وما فحصته.\n5. ثلاث ملاحظات، عنوان كل واحدة جملة كاملة، وبينها رابط واحد مع سببه.\n6. فقرة عن الشهر السابع: ماذا تعلمت، وماذا لم تفهم بعد.\n\nكل النصوص حقيقية، ومعها روابطها. اقرأ الجزء السادس بصوتك وسجّله، واحفظه بجانب تسجيلاتك السابقة.', '**Month project: a technical reading file**. Write in English, in `week-28/reading-file.md`:\n1. One article in three lengths: a sentence, four lines for a manager, and a page.\n2. One page of docs as a Cornell page: at least three questions, and a summary.\n3. A technical video or podcast of ten minutes or more: two important times, and three sentences.\n4. One sentence from a real source in your own words, with the source and what you checked.\n5. Three notes. The title of each one is a full sentence, and one link between them has a reason.\n6. A paragraph about month 7: what you learned, and what you do not understand yet.\n\nAll the texts are real, with their links. Read part six aloud and record it, and keep it next to your older recordings.'),
  doneIf: [
    B('الأجزاء الستة موجودة، ومع كل نص رابطه.', 'All six parts are there, and each text has its link.'),
    B('الجملة الواحدة تقول الفكرة، ولا تبدأ بـ This article talks about.', 'The one-liner gives the idea, and does not start with This article talks about.'),
    B('ملخص المدير فيه رقم وخطوة قادمة.', 'The summary for a manager has a number and a next step.'),
    B('أجبت عن أسئلة كورنيل بعد يوم بلا نظر.', 'You answered the Cornell questions a day later, without looking.'),
    B('صياغتك فيها القوة نفسها والشرط نفسه.', 'Your version has the same strength and the same condition.'),
    B('سجّلت الفقرة الأخيرة بصوتك.', 'You recorded the last paragraph.')
  ],
  solution: B(SOL + '**لاحظ**\nملخص المدير يذكر الحدّ أيضاً: الشهر الأول كان أبطأ. وعبارة they say في الجزء الثالث تنسب الكلام إلى أصحابه، لأنك لم تقس ذلك بنفسك.', SOL + '**Notice**\nThe summary for a manager gives the limit too: the first month was slower. In part three, they say shows whose words these are, because you did not measure it yourself.'),
  pitfalls: [
    B('ملخص أطول من نصف النص. احذف الأمثلة أولاً.', 'Your summary is longer than half of the text. Take out the examples first.'),
    B('نسخ جمل من المقال ثم تبديل كلمتين. أغلق الصفحة قبل أن تكتب.', 'You copy sentences and change two words. Close the page before you write.'),
    B('الاعتماد على ملخص أداة ذكاء اصطناعي بلا مراجعة. قارن الأرقام والأسماء بالأصل.', 'You trust the summary of an AI tool with no check. Compare the numbers and names with the text.'),
    B('ملف جميل لا تفتحه ثانية. ضع موعد مراجعة بعد أسبوع.', 'You make a beautiful file and never open it again. Choose a review date for next week.')
  ],
  test: [
    Q(B('زميل سيكمل عملك غداً. ماذا يحتاج؟', 'A teammate takes over your work tomorrow. What do they need?'), [B('ملخصاً كاملاً بعناوين', 'a full summary with headings'), B('جملة واحدة قصيرة في الدردشة', 'one short sentence in the chat'), B('رأيك في المدير', 'your opinion of the manager'), B('لا شيء', 'nothing')], B('من سيعمل على الشيء يحتاج التفاصيل، لا الخلاصة وحدها.', 'A person who will do the work needs the details, and not only the main point.')),
    Q(B('أيّ جملة تقول الفكرة لا الموضوع؟', 'Which sentence gives the idea, and not only the topic?'), ['Backups fail when nobody tests them.', 'This article talks about backups and other things.', 'Backups in 2026.', 'It is a text about backups.'], B('تخبرك بما يقوله الكاتب، فتستفيد حتى لو لم تقرأ.', 'It tells you what the writer says, so it helps even if you do not read more.')),
    Q(B('الشكل القصير من: We made the decision to stop.', 'The short form of: We made the decision to stop.'), ['We decided to stop.', 'We did a decision to stop it.', 'The decision was made by us to stop.', 'We decision to stop.'], B('فعل واحد بدل فعل واسم، والمعنى لم يتغير.', 'One verb does the work of a verb and a noun, and the meaning is the same.')),
    Q(B('The team ___ that the first plan was a mistake. (اعترف)', 'The team ___ that the first plan was a mistake. (said a hard thing)'), ['admits', 'warns', 'recommends', 'argues'], B('admit للاعتراف بشيء صعب، و warn للتحذير من خطر.', 'admit is for a hard thing that is true, and warn is for a danger.')),
    Q(B('أيّ جملة صحيحة؟', 'Which sentence is correct?'), ['The author tells us that tests help.', 'The author says us that tests help a lot.', 'The author tells that tests help.', 'The author say that tests help.'], B('tell بعدها شخص، و say بلا شخص بعدها مباشرة.', 'tell needs a person after it, and say does not take one.')),
    Q(B('ملخص بلا الخطر الذي ذكره النص هو:', 'A summary that leaves out the danger in the text is:'), [B('ناقص، وقد يضلل القارئ', 'not complete, and it may mislead'), B('أفضل لأنه أقصر وأكثر راحة للقارئ', 'better, because it is short and nice to read'), B('one-liner', 'a one-liner'), B('رأي', 'an opinion')], B('الحدّ والخطر قد يغيّران قرار القارئ، فلا يُحذفان.', 'A limit or a danger can change what the reader decides, so keep it.')),
    Q(B('أين تكتب الخلاصة في ورقة كورنيل؟', 'Where is the summary on a Cornell page?'), [B('في أسفل الصفحة', 'at the end of the page'), B('في العمود الضيق مع الأسئلة', 'in the small column, with the questions'), B('في ورقة ثانية', 'on another page'), B('فوق العنوان', 'above the title')], B('سطران في الأسفل يجمعان ما في الصفحة كلها.', 'Two lines at the end bring the full page together.')),
    Q(B('أيّ عنوان لملاحظة بفكرة واحدة؟', 'Which title is for a note with one idea?'), ['A short token life limits the danger', 'Tokens, keys, passwords and other security things', 'Security', 'Read later'], B('العنوان جملة كاملة، وفيه فكرة واحدة لا قائمة.', 'It is a full sentence with one idea, and not a list of topics.')),
    Q(B('w/o في ملاحظات سريعة تعني:', 'w/o in fast notes means:'), ['without', 'with others', 'work order', 'who'], B('العلامة w/ هي with، وإذا أضفت إليها o صارت without.', 'w/ is with, and when you add the o it is without.')),
    Q(B('لماذا تكتب الملاحظة بكلماتك؟', 'Why do you write a note in your own words?'), [B('لأعرف هل فهمت حقاً', 'to see if I really understand'), B('لأن النسخ واللصق يحتاج وقتاً أطول دائماً', 'because copy and paste always takes more time'), B('لتكون أطول', 'to make it longer'), B('لأخفي المصدر', 'to hide the source')], B('ما لم تفهمه لا تستطيع أن تقوله بطريقة أخرى.', 'If you do not understand a thing, you cannot say it in another way.')),
    Q(B('أيّ توزيع للمراجعة يثبّت أكثر؟', 'Which review plan helps you remember more?'), [B('خمس دقائق في أربعة أيام متباعدة', 'five minutes on four days, with time between'), B('ساعة كاملة متواصلة في الليلة التي قبل الاختبار', 'one long hour on the night before the test'), B('لا مراجعة', 'no review'), B('كل شيء كل يوم', 'everything, every day')], B('الفترات المتباعدة تجعلك تتذكر بعد أن بدأت تنسى.', 'With time between, you remember just when you start to forget.')),
    Q(B('Can you explain it ___ your notes?', 'Can you explain it ___ your notes?'), ['without looking at', 'without look at', 'without to look at', 'without looking'], B('بعد without يأتي ing، ونقول look at قبل الشيء.', 'After without comes ing, and we say look at before the thing.')),
    Q(B('في الاجتماع: I’ll take that. ماذا تكتب؟', 'In a meeting: I’ll take that. What do you write?'), [B('مهمة باسم من قالها', 'a job, with the name of the speaker'), B('سؤالاً مفتوحاً نعود إليه فيما بعد', 'an open question that we come back to later'), B('طلباً لشراء شيء', 'that they want to buy something'), B('لا شيء', 'nothing')], B('المتحدث يقول إنه سيقوم بالعمل، فاكتب اسمه وموعده.', 'The speaker says that they will do it, so write the name and the date.')),
    Q(B('أيّ عبارة تعني أن القرار اتُّخذ؟', 'Which one tells you that something was decided?'), ["Let's go with the first plan.", 'Maybe we could look at the first plan.', "Let's come back to that.", 'What about the first plan?'], B('go with تعني نختار، والباقي اقتراح أو تأجيل أو سؤال.', 'go with means to choose. The others are an idea, a wait and a question.')),
    Q(B('___ do you need the report?', '___ do you need the report?'), ['By when', 'Until when time', 'By what', 'When by the'], B('عبارة By when تسأل عن آخر موعد لتسليم الشيء.', 'By when asks about the last day when you can give it.')),
    Q(B('كتبت أداة آلية ملخص الاجتماع. قبل الإرسال تراجع أولاً:', 'A tool wrote the meeting summary. Before you send it, you first check:'), [B('الأسماء والمواعيد والأرقام', 'the names, dates and numbers'), B('شكل الخط ولون العناوين في الصفحة', 'the letters and colours of the headings'), B('عدد الأسطر', 'the number of lines'), B('لا شيء', 'nothing')], B('هذه أكثر الأشياء التي تخطئ فيها الأدوات، وضررها كبير.', 'These are what tools often get wrong, and a mistake there does harm.')),
    Q(B('الأصل: The tool may reduce errors. أيّ صياغة غيّرت المعنى؟', 'The text: The tool may reduce errors. Which version changed the meaning?'), ['The tool removes errors.', 'You could see fewer errors with this tool.', 'Fewer errors are possible with the tool.', 'It might cut the number of errors.'], B('ضاعت may، وصارت reduce بمعنى إزالة كاملة.', 'may is lost, and fewer errors became no errors at all.')),
    Q(B('Because the disk was full … بأداة الاسم:', 'Because the disk was full … Now with a noun:'), ['because of a full disk', 'because a full disk', 'because of the disk was full', 'because full'], B('because of بعدها اسم، و because بعدها جملة كاملة.', 'because of takes a noun, and because takes a full sentence.')),
    Q(B('We ___ a long discussion about it.', 'We ___ a long discussion about it.'), ['had', 'made', 'did', 'discussed'], B('الفعل الذي يأتي مع discussion هو have، وماضيه had.', 'The verb that goes with discussion is have, and its past is had.')),
    Q(B('أيّ جملة تصلح لصاحب متجر غير تقني؟', 'Which sentence is right for a shop owner who is not technical?'), ['If the store is slow, we send the order again.', 'The webhook times out, and the queue retries with backoff.', 'HTTP 504, then retry.', 'The consumer polls the broker.'], B('تقول ما يحدث لطلبه، بلا مصطلحات لا يحتاجها.', 'It says what happens to the order, with no terms that they do not need.')),
    Q(B('أيّ وسم أنفع لشيء لم تفهمه بعد؟', 'Which tag helps with something that you do not understand yet?'), ['#question', '#important-things-to-read-one-day', '#misc', '#new'], B('تجمع به أسئلتك، ثم تعود إليها وتجيب عنها.', 'It brings your questions together, so that you can go back to them.')),
    Q(B('This explains why ___ .', 'This explains why ___ .'), ['tokens expire', 'do tokens expire', 'expire tokens', 'tokens do they expire'], B('داخل الجملة الفاعل أولاً ثم الفعل، وليس ترتيب السؤال.', 'Inside a sentence, we do not use the order of a question.')),
    Q(B('حللت خطأ صعباً. أفضل ملاحظة عنه فيها:', 'You fixed a hard error. The best note about it has:'), [B('نص الخطأ وسببه وحلّه', 'the exact error, the cause and the fix'), B('وصف طويل لشعورك خلال تلك الليلة', 'a long story of how you felt that night'), B('كلمة Fixed', 'the word Fixed'), B('صورة لوجهك', 'a photo of your face')], B('ستبحث بنص الخطأ نفسه عندما يظهر مرة أخرى.', 'You will search for the same text when the error comes back.')),
    Q(B('سألت الذكاء الاصطناعي عن ملاحظاتك. كيف تتأكد؟', 'You asked an AI about your notes. How do you check the answer?'), ['Which note says that? Quote the line.', 'Are you sure? Please be very careful this time.', 'Thank you!', 'Say it again.'], B('الاقتباس تستطيع أن تجده في الملف بنفسك وتقارنه.', 'You can find the quoted line in your file, and compare.')),
    Q(B('من الأسبوع 27: They found a sharp ___ in errors.', 'From week 27: They found a sharp ___ in errors.'), ['drop', 'dropped', 'dropping down', 'drops'], B('بعد a sharp نحتاج اسماً مفرداً، وهو هنا drop.', 'After a sharp we need a noun for one thing: drop.')),
    Q(B('من الأسبوع 27: This suggests that it works. قوة الجملة:', 'From week 27: This suggests that it works. How strong is it?'), [B('متوسطة: إشارة لا إثبات', 'medium: a sign, and not a proof'), B('قوية جداً: ثبت الأمر نهائياً', 'very strong: it is proved for good'), B('لا معنى لها', 'it means nothing'), B('هي أمر', 'it is an order')], B('الدليل يشير إلى ذلك، وقد تأتي دراسة أخرى بغيره.', 'The evidence points that way, and another study may find something else.')),
    Q(B('من الأسبوع 27: طلبات أكثر بعد إعلان في موسم أعياد. الكاتب الدقيق يقول:', 'From week 27: more orders after an ad, in a holiday season. A careful writer says:'), ['The ad may be one reason.', 'The ad caused all of the new orders.', 'Ads always work.', 'The holiday did nothing.'], B('هناك سبب آخر محتمل، فلا نجزم بأن الإعلان وحده السبب.', 'There is another possible reason, so we do not say that it was only the ad.')),
    Q(B('من الأسبوع 26: في changelog، تقرأ أولاً قبل الترقية:', 'From week 26: before an upgrade, what do you read first in a changelog?'), ['Breaking changes', 'Thanks to our contributors', 'New icons', 'Typo fixes'], B('هذا القسم يخبرك بما قد يتوقف عن العمل عندك.', 'This part tells you what may stop working for you.')),
    Q(B('من الأسبوع 25: You MUST NOT send the key. يعني:', 'From week 25: You MUST NOT send the key. It means:'), [B('إرساله ممنوع تماماً', 'never send it'), B('لست مضطراً لإرساله، ولكن يمكنك ذلك', 'you do not have to send it, but you can'), B('أرسله مرة واحدة', 'send it one time'), B('أرسله لاحقاً', 'send it later')], B('MUST NOT منع كامل، وتختلف عن you don’t have to.', 'MUST NOT leaves no choice. It is not the same as you don’t have to.')),
    Q(B('من الأسبوع 25: Use HTTPS ___ you test on your own machine. (إلا إذا)', 'From week 25: Use HTTPS ___ you test on your own machine. (but not if)'), ['unless', 'as long as', 'because', 'so'], B('unless تعني إلا إذا، فهي تعطي الحالة المستثناة.', 'unless gives the one case where the rule is not used.')),
    Q(B('من الأسبوع 24: The app has ___ settings page.', 'From week 24: The app has ___ settings page.'), ['its own', "it's own", 'its a', 'it own'], B("its للملكية بلا فاصلة علوية، و it's تعني it is.", "its shows that something belongs to it, and it's means it is.")),
    Q(B('من الأسبوع 24: يجب أن يقرأ الجميع القرار بعد سنة. أين تكتبه؟', 'From week 24: everybody must be able to read the decision in a year. Where do you write it?'), [B('في وثيقة', 'in a doc'), B('في رسالة دردشة خاصة لشخص واحد', 'in a private chat with one person'), B('على ورقة', 'on a piece of paper'), B('لا أكتبه', 'nowhere')], B('الدردشة تضيع سريعاً، والوثيقة لها عنوان ورابط ثابت.', 'A chat gets lost fast, and a doc has a title and a link that stays.')),
    T(B('أكمل بكلمة واحدة: Orders got ___ at night, and did not move. (علقت)', 'Complete with one word: Orders got ___ at night, and did not move. (they stopped)'), ['stuck'], B('get stuck تعني يعلق الشيء ولا يستطيع أن يتحرك.', 'get stuck means to stop, and not be able to move.')),
    T(B('أكمل بكلمة واحدة: Answer the questions from ___, with the page closed.', 'Complete with one word: Answer the questions from ___, with the page closed.'), ['memory'], B('from memory تعني بلا نظر إلى الملاحظات أو الصفحة.', 'from memory means that you do not look at the page.')),
    T(B('أكمل بكلمة واحدة: The ___ line is that we need one more week.', 'Complete with one word: The ___ line is that we need one more week.'), ['bottom'], B('the bottom line هي الخلاصة النهائية التي تهم الجميع.', 'the bottom line is what matters in the end.')),
    T(B('أكمل بكلمة واحدة: Put ___, no order is lost. (بعبارة بسيطة)', 'Complete with one word: Put ___, no order is lost. (in easy words)'), ['simply'], B('Put simply تأتي قبل شرح سهل للفكرة نفسها.', 'Put simply comes before an easy form of the same idea.')),
    T(B('أكمل بكلمة واحدة: Sorry, I ___ that. What was the date? (فاتني)', 'Complete with one word: Sorry, I ___ that. What was the date? (I did not hear it)'), ['missed'], B('الفعل miss لما لم تسمعه، والماضي منه missed.', 'The verb is miss when you did not hear a thing, and the past is missed.')),
    T(B('أكمل بكلمة واحدة: Leave ___ the details that they do not need.', 'Complete with one word: Leave ___ the details that they do not need.'), ['out'], B('leave out تعني لا تذكر الشيء في ملخصك أبداً.', 'leave out means that you do not put it in your summary.')),
    T(B('من الأسبوع 27. أكمل بكلمة واحدة: ___ to the docs, the limit is 100.', 'From week 27. Complete with one word: ___ to the docs, the limit is 100.'), ['according'], B('According to ثم المصدر، وبعده فاصلة ثم المعلومة.', 'It is According to and the source, then a comma and the fact.')),
    O(B('رتّب طريقة التلخيص:', 'Put the steps of a summary in order:'), ['Read the full text.', 'Close it, and say the main point aloud.', 'Write what you said.', 'Take out the extra words.', 'Compare the numbers with the text.'], B('افهم، ثم قل، ثم اكتب، ثم اختصر، ثم تحقق من الأصل.', 'Understand, say it, write it, make it short, and check it.')),
    O(B('رتّب فقرة الأسبوع:', 'Put the paragraph of the week in order:'), ['This week, I learned how to take notes.', 'I used to copy full sentences.', 'Now I write one idea in my own words.', "Next week, I'm going to review them."], B('ما تعلمته، ثم العادة القديمة، ثم الجديدة، ثم الخطة.', 'What you learned, the old habit, the new one, and the plan.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Please', 'correct me', 'if', 'I missed', 'anything.'], B('طلب مهذب أولاً، ثم if، ثم ما قد يكون فاتك.', 'The polite request comes first, then if, and what you may have missed.'))
  ]
};
