const { B, Q, T, O } = require('../lib');
const SOL = `**Short prompts: a mini review** (the sources in this example are invented)

**The question.** Can we use shorter prompts for our order messages, and still get the right answer?

**Source 1, a paper: Hassan et al., «Short Prompts» (preprint)**
- Says: the authors found that short prompts were almost as good as long ones on 500 questions.
- Strength of the claim: medium. The numbers suggest it, and nobody has checked the paper yet.
- Limit: they only tested English.

**Source 2, an article: «How we cut our prompts» (an engineering blog)**
- Says: the cost went down from $90 to $50 a month.
- Strength: weak for us. It is one company, and they sell the tool.
- Limit: they do not mention wrong answers.

**Compare**
| | Paper | Article | Our work |
|---|---|---|---|
| Language | English | English | Arabic |
| Tested | 500 questions | not clear | 200 messages a day |
| Main number | 91% and 93% right | $90 to $50 | 88% right today |

**What I think.** The two sources point the same way, but neither one tested Arabic. We can't say yet that short prompts will work for us.

**What I suggest.** A test of 100 real messages, with the names taken out. It takes one day. If the short prompt is right in 88 cases or more, we use it.

**Sources.** Full lines with who, what, when and the link.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع الأسبوع، وتكتب مراجعة صغيرة لأربعة مصادر عن سؤال من عملك، ثم تؤدي الاختبار. يُفتح الأسبوع 28 عندما تحصل على 70% أو أكثر.', 'Look back at the week, write a small review of four sources about a question from your work, and then take the test. Week 28 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: خذ مقالاً، واكتب خلاصته لك في سطر واحد.', 'Day 1: take an article, and write your takeaway in one line.'),
    B('اليوم 2: قل من الذاكرة ترتيب قراءة ورقة في خمس عشرة دقيقة.', 'Day 2: from memory, say the order for reading a paper in fifteen minutes.'),
    B('اليوم 3: اكتب النتيجة نفسها بثلاث قوى: shows، و suggests، و may.', 'Day 3: write the same result with three strengths: shows, suggests, may.'),
    B('اليوم 4: صف رسماً في ثلاث جمل، وفيها from … to …', 'Day 4: describe a chart in three sentences, with from … to …'),
    B('اليوم 5: أعد صياغة جملة لشخص آخر مع المصدر، والصفحة مغلقة.', 'Day 5: give somebody’s sentence in your own words, with the source, and with the page closed.'),
    B('من الأسبوع 26: افتح مشكلة طويلة، ولخّصها في أربعة أسطر.', 'From week 26: open a long issue, and write it in four lines.')
  ],
  project: B('**مشروع الأسبوع: مراجعة صغيرة**. اختر سؤالاً حقيقياً من عملك، مثل: كيف نختبر ردود الذكاء الاصطناعي؟ اكتب بالإنجليزية صفحتين أو ثلاثاً في `week-27/review.md`:\n1. السؤال في جملة.\n2. أربعة مصادر: ورقتان ومقالان. لكل واحد: ماذا يقول، وقوة الادعاء، وحدّ واحد.\n3. جدول يقارن المصادر بعملك.\n4. رأيك بحذر مناسب.\n5. اقتراح صغير تستطيع أن تجربه، ومتى تعدّه ناجحاً.\n6. قائمة المصادر كاملة.\n\nافتح كل رابط بنفسك. لا تذكر مصدراً لم تفتحه.', '**Week project: a mini review**. Choose a real question from your work, like: how do we test the answers of an AI? Write two or three pages in English, in `week-27/review.md`:\n1. The question, in one sentence.\n2. Four sources: two papers and two articles. For each one: what it says, how strong the claim is, and one limit.\n3. A table that compares the sources with your work.\n4. What you think, with the right amount of care.\n5. A small thing that you can try, and when you will call it a success.\n6. A full list of sources.\n\nOpen every link yourself. Do not name a source that you did not open.'),
  doneIf: [
    B('المصادر الأربعة موجودة، وفتحت كل رابط بنفسك.', 'The four sources exist, and you opened every link yourself.'),
    B('لكل مصدر حدّ واحد على الأقل مكتوب.', 'Each source has at least one limit.'),
    B('لا جملة أقوى من دليلها: راجعت shows و suggests و may.', 'No sentence is stronger than its evidence: you checked shows, suggests and may.'),
    B('كل رقم معه: من كم، إلى كم، وفي أيّ اختبار.', 'Each number says from what, to what, and in which test.'),
    B('الاقتراح له مدة ورقم للنجاح.', 'Your suggestion has a time, and a number for success.'),
    B('لا جملة منسوخة بلا علامتي تنصيص ومصدر.', 'No sentence is copied without quotation marks and a source.')
  ],
  solution: B(SOL + '**لاحظ**\nهذا مثال بمصدرين مخترعين ليظهر الشكل، ومراجعتك فيها أربعة حقيقية. عبارة We can’t say yet that تقول الحقيقة، والاقتراح بعدها يحوّلها إلى خطوة.', SOL + '**Notice**\nThis example has two invented sources, to show the form. Yours has four real ones. We can’t say yet that is honest, and the suggestion after it turns it into a step.'),
  pitfalls: [
    B('جمع مصادر تقول ما تريده فقط. ابحث عن مصدر واحد لا يوافقك.', 'You collect only sources that agree with you. Look for one that does not.'),
    B('تلخيص كل ورقة في صفحة. ثلاثة أسطر لكل مصدر تكفي.', 'You write a page for each paper. Three lines for each source are enough.'),
    B('ذكر ورقة لأن الذكاء الاصطناعي سمّاها. افتحها أولاً.', 'You name a paper because an AI named it. Open it first.'),
    B('الوقوف عند «الأمر معقد». القارئ يريد اقتراحاً صغيراً.', 'You stop at «it depends». The reader wants a small suggestion.')
  ],
  test: [
    Q(B('أيّ جملة ادعاء بلا دليل؟', 'Which sentence is a claim with no evidence?'), ['Nobody should ever use this language.', 'The page loads in 2 seconds, down from 5.', 'In our test of 40 users, 31 finished.', 'Orders rose from 40 to 120.'], B('ليس فيها رقم ولا مصدر، وفيها nobody و ever.', 'It has no number and no source, and it has nobody and ever.')),
    Q(B('In other words, … لماذا تنتبه إليها؟', 'In other words, … Why is it good for you?'), [B('سيقول الفكرة بشكل أبسط', 'they will say the idea in a simpler way'), B('سيبدأ موضوعاً جديداً لا علاقة له', 'they will start a new topic that is not linked'), B('سيعتذر', 'they will say sorry'), B('سينتهي المقال', 'the article will end')], B('هي هدية لك إن لم تفهم الجملة التي قبلها.', 'It is a gift if you did not understand the sentence before it.')),
    Q(B('They don’t ___ the price.', 'They don’t ___ the price.'), ['mention', 'mention about', 'mentions', 'mention of'], B('mention يأتي بعده الشيء مباشرة، بلا about.', 'After mention comes the thing, with no about.')),
    Q(B('In hindsight, we should ___ it.', 'In hindsight, we should ___ it.'), ['have tested', 'test', 'had tested', 'tested'], B('ندم على الماضي: should have والتصريف الثالث.', 'We look back at the past: should have and the third form.')),
    Q(B('ما أول شيء تقرؤه في ورقة بحثية؟', 'What do you read first in a paper?'), ['the abstract', 'the method', 'the references', 'the related work'], B('قسم Abstract يحكي القصة كلها في فقرة واحدة.', 'The abstract tells the full story in one paragraph.')),
    Q(B('preprint تعني أن الورقة:', 'preprint means that the paper:'), [B('نُشرت قبل مراجعة الأقران', 'came out before peer review'), B('طُبعت على ورق قديم في مكتبة', 'was printed on old paper in a library'), B('خاطئة', 'is wrong'), B('قصيرة', 'is short')], B('قد تكون ممتازة، ولكن لم يراجعها أحد رسمياً بعد.', 'It can be very good, but nobody has reviewed it yet.')),
    Q(B('It is worth ___ in full.', 'It is worth ___ in full.'), ['reading', 'to read', 'read', 'of reading'], B('worth ثم الفعل بنهاية ing: worth reading.', 'It is worth and then the verb with ing: worth reading.')),
    Q(B('الدراسة على الإنجليزية، وعملك بالعربية. ماذا تفعل؟', 'The study was in English, and your work is in Arabic. What do you do?'), [B('أجرّب على رسائلي أولاً', 'try it on my own messages first'), B('أطبّق النتيجة فوراً لأنها منشورة', 'use the result at once, because it was published'), B('أترجم الورقة', 'put the paper into Arabic'), B('أتجاهل كل الأبحاث', 'forget about all research')], B('النتيجة قد لا تصحّ في لغة أخرى، واختبار صغير يكشف ذلك.', 'The result may not hold in another language, and a small test will show it.')),
    Q(B('أقوى هذه الأفعال:', 'The strongest of these verbs:'), ['demonstrates', 'suggests', 'might', 'appears to'], B('demonstrates مثل shows: الدليل واضح أمامك.', 'demonstrates is like shows: the evidence is clear.')),
    Q(B('Our data suggests that it helps. ماذا يقول الكاتب؟', 'Our data suggests that it helps. What does the writer say?'), [B('هناك إشارة، وليس إثباتاً', 'there is a sign, but no proof'), B('أثبتنا أنه يساعد كل الناس', 'we proved that it helps everybody'), B('نقترح أن تشتريه', 'we want you to buy it'), B('لا نعرف شيئاً', 'we know nothing')], B('suggest هنا عن الدليل، وليست اقتراحاً لك.', 'Here suggest is about the evidence. It is not advice for you.')),
    Q(B('small but significant تعني:', 'small but significant means:'), [B('صغير، ولكنه على الأغلب ليس مصادفة', 'little, but probably not luck'), B('صغير وغير مهم أبداً', 'little, and not important at all'), B('كبير جداً', 'very big'), B('خطأ في الجملة', 'a mistake in the sentence')], B('significant في البحث عن المصادفة، لا عن الحجم.', 'In research, significant is about luck, and not about size.')),
    Q(B('Save up to 80%! أيّ فهم صحيح؟', 'Save up to 80%! What does it really say?'), [B('80% في أفضل حالة', '80% in the best case'), B('80% على كل شيء في المتجر', '80% on everything in the shop'), B('80% في المتوسط', '80% on average'), B('أكثر من 80%', 'more than 80%')], B('عبارة up to حدّ أعلى، وأغلب الحالات تكون تحته.', 'up to is the highest point, and most cases are under it.')),
    Q(B('زادت الطلبات بعد الصفحة الجديدة، وكان أسبوع عيد. تكتب:', 'Orders rose after the new page, in a holiday week. You write:'), ["Orders rose after the new page, but it was a holiday too.", 'The new page caused a big rise in our orders this week.', 'The holiday is bad for orders.', 'The new page is the best one we ever had.'], B('after تصف الوقت، ولا تدّعي سبباً لم نختبره.', 'after gives the time, and does not claim a reason that we did not test.')),
    Q(B('Long forms ___ mistakes.', 'Long forms ___ mistakes.'), ['lead to', 'lead for', 'leads to', 'lead'], B('كلمة forms جمع فلا s في الفعل، ومعها to قبل النتيجة.', 'There is more than one form, so no s, and to comes before the result.')),
    Q(B('أيّ جملة فيها حذر مناسب؟', 'Which sentence is careful enough, and not too careful?'), ['It may be the key.', 'It might perhaps possibly be the key.', 'It is surely the key, no need to check.', 'It may probably be the key.'], B('كلمة حذر واحدة تكفي في الجملة، ثم تتأكد بنفسك.', 'One careful word is enough, and then you check it.')),
    Q(B('Error rate ↓ في جدول. أيّ نتيجة أفضل؟', 'Error rate ↓ in a table. Which result is better?'), ['2%', '9%', '15%', '40%'], B('السهم إلى أسفل يعني أن الرقم الأقل هو الأفضل هنا.', 'The arrow points to the ground: lower is better.')),
    Q(B('من 50% إلى 60% هو ارتفاع بمقدار:', 'From 50% to 60% is a rise of:'), ['10 percentage points', '10 percent of the users', '60 percentage points', '110 percent'], B('عندما نطرح نسبة من نسبة، يكون الناتج نقاطاً مئوية.', 'We take one percent number from another, so we get points.')),
    Q(B('There was a ___ in May.', 'There was a ___ in May.'), ['sharp rise', 'sharply rise', 'sharp rose', 'sharply rose'], B('بعد a نحتاج اسماً وقبله صفة: sharp rise.', 'After a, we need an adjective and a noun: sharp rise.')),
    Q(B('Orders ___ to 120 last week.', 'Orders ___ to 120 last week.'), ['rose', 'raised', 'risen', 'have rose'], B('الماضي من rise هو rose، و raise يحتاج مفعولاً.', 'The past of rise is rose. raise needs an object.')),
    Q(B('نقطة بعيدة جداً عن باقي النقاط:', 'One point that is very far from the others:'), ['an outlier', 'a baseline', 'a plateau', 'an axis'], B('outlier قد تكون خطأ في القياس أو حالة خاصة.', 'An outlier can be a mistake, or a special case.')),
    Q(B('المحور يبدأ من 95. تقول بأدب:', 'The axis starts at 95. You say politely:'), ['The difference looks bigger than it is.', 'You made this chart to lie to all of us, right?', 'This chart is garbage.', 'Never start at 95!'], B('الجملة تصف أثر الرسم على العين، ولا تتهم من رسمه.', 'It says what the chart does, and blames nobody.')),
    Q(B('sample size صغيرة جداً. ماذا يعني ذلك؟', 'The sample size is very small. What does it mean?'), [B('قد تكون النتيجة مصادفة', 'the result may be luck'), B('النتيجة دقيقة جداً لأنها مركزة', 'the result is very exact, because it is small'), B('الملف صغير', 'the file is small'), B('الدراسة سريعة وجيدة', 'the study is fast and good')], B('ثلاثة من أربعة ليست مثل ثلاثمئة من أربعمئة في القوة.', 'Three out of four is not like three hundred out of four hundred.')),
    Q(B('أيّ استعمال أمين لفكرة شخص آخر؟', 'Which is an honest use of an idea?'), ['According to Hassan, early tests save time.', 'I always say that early tests save time, my friends.', 'Early tests save time. (no name)', 'Hassan, tests, time.'], B('الفكرة مكتوبة بكلماتك أنت، واسم صاحبها مذكور معها.', 'It gives the idea in your words, with the name.')),
    Q(B('The author ___ that small teams are faster.', 'The author ___ that small teams are faster.'), ['argues', 'argue', 'discusses about', 'arguing'], B('المؤلف مفرد، و argue that ثم جملة كاملة.', 'The author is one person, and argue that comes with a full sentence.')),
    Q(B('لخّص لك نموذج ذكاء اصطناعي ورقة. مصدرك في التقرير هو:', 'An AI model summed up a paper for you. The source in your report is:'), [B('الورقة بعد أن تفتحها وتتأكد', 'the paper, after you open it and check'), B('اسم النموذج ورقم إصداره', 'the name and version of the model'), B('لا مصدر', 'no source'), B('محرك البحث', 'the search engine')], B('النموذج قد يخطئ، والورقة هي ما يستطيع القارئ أن يراجعه.', 'The model can be wrong, and the reader can check only the paper.')),
    Q(B('من الأسبوع 26: This is working as intended. إذن:', 'From week 26: This is working as intended. So:'), [B('لا يعدّونه خللاً', 'they do not call it a bug'), B('أصلحوه في هذا الإصدار', 'they fixed it in this version'), B('سيصلحونه غداً', 'they will fix it tomorrow'), B('يريدون معلومات أكثر', 'they want more information')], B('هكذا أرادوه أن يعمل، فاطلب تغييراً ولا تطلب إصلاحاً.', 'They want it like this, so ask for a change and not for a fix.')),
    Q(B('من الأسبوع 26: The function has been ___ to fetch_user.', 'From week 26: The function has been ___ to fetch_user.'), ['renamed', 'rename', 'renaming', 'renames'], B('بعد has been يأتي التصريف الثالث للفعل: renamed.', 'After has been comes the third form: renamed.')),
    Q(B('من الأسبوع 25: MAY في مواصفة تعني:', 'From week 25: MAY, in a spec, means:'), [B('لك أن تفعل أو تترك', 'it is up to you'), B('يجب أن تفعل دائماً بلا استثناء', 'you always have to, with no exception'), B('ممنوع', 'never do it'), B('في شهر مايو', 'in the month of May')], B('كلمة MAY تعني أن الأمر اختياري، ومرادفها OPTIONAL.', 'MAY is up to you, and OPTIONAL means the same.')),
    Q(B('من الأسبوع 25: Email and chat work, but the latter is faster. الأسرع:', 'From week 25: Email and chat work, but the latter is faster. Which is faster?'), ['chat', 'email', 'both', 'neither'], B('the latter هو الثاني من الاثنين المذكورين، أي chat.', 'the latter is the second of the two: chat.')),
    Q(B('من الأسبوع 24: The change had no ___ .', 'From week 24: The change had no ___ .'), ['effect', 'affect', 'affected', 'effective'], B('بعد no نحتاج اسماً لا فعلاً، والاسم هنا هو effect.', 'After no we need a noun, and the noun is effect.')),
    Q(B('من الأسبوع 24: This way is safer ___ the old one.', 'From week 24: This way is safer ___ the old one.'), ['than', 'then', 'that', 'from'], B('كلمة safer صفة مقارنة، والمقارنة تأتي دائماً مع than.', 'safer compares two things, so we use than.')),
    Q(B('من الأسبوع 23: I’m interested ___ this topic.', 'From week 23: I’m interested ___ this topic.'), ['in', 'on', 'about', 'for'], B('نقول interested in دائماً، ثم الموضوع الذي يهمنا.', 'It is always interested in, and then the topic.')),
    T(B('أكمل بكلمة واحدة: Correlation is not ___ .', 'Complete with one word: Correlation is not ___ .'), ['causation'], B('شيئان يظهران معاً، وليس أحدهما سبب الآخر حتماً.', 'We see two things together, but one may not be the reason for the other.')),
    T(B('أكمل بكلمة واحدة: The results may not ___ for Arabic. (تبقى صحيحة)', 'Complete with one word: The results may not ___ for Arabic. (stay true)'), ['hold'], B('hold for تعني تبقى صحيحة في حالة أخرى أيضاً.', 'hold for means that it is true in another case too.')),
    T(B('أكمل بكلمة واحدة: It went ___ 20% to 30%.', 'Complete with one word: It went ___ 20% to 30%.'), ['from'], B('نستعمل from للرقم القديم، ونستعمل to للرقم الجديد.', 'We use from for the old number, and to for the new one.')),
    T(B('أكمل بكلمة واحدة: Keep in ___ that they sell this tool.', 'Complete with one word: Keep in ___ that they sell this tool.'), ['mind'], B('Keep in mind that عبارة ثابتة معناها: تذكّر أن.', 'Keep in mind that is a fixed phrase. It means remember that.')),
    T(B('أكمل بكلمة واحدة: They found ___ short prompts work well.', 'Complete with one word: They found ___ short prompts work well.'), ['that'], B('found that ثم جملة كاملة، وهي أشهر جمل البحث.', 'It is found that and a full sentence. You will see it in every paper.')),
    T(B('أكمل بكلمة واحدة: The sample ___ was only 20 people.', 'Complete with one word: The sample ___ was only 20 people.'), ['size'], B('sample size هو عدد الأشخاص الذين شملهم الاختبار.', 'The sample size is how many people were in the test.')),
    T(B('من الأسبوع 26. أكمل بكلمة واحدة: As far as I can ___, nobody checked it.', 'From week 26. Complete with one word: As far as I can ___, nobody checked it.'), ['tell', 'see'], B('العبارة تقول: حسب ما وجدت، وقد أكون مخطئاً.', 'It says that this is what you found, and you may be wrong.')),
    O(B('رتّب قراءة ورقة:', 'Put the reading of a paper in order:'), ['Read the abstract.', 'Look at the figures and tables.', 'Read the conclusion.', 'Read the limitations.', 'Decide if you need the method.'], B('القصة، ثم النتيجة، ثم الخلاصة، ثم الحدود، ثم القرار.', 'The story, the result, the main idea, the limits, and then you decide.')),
    O(B('رتّب الادعاء الدقيق:', 'Put the exact claim in order:'), ['We tested the prompt on 60 messages.', 'It was right in 55 of them.', 'That is up from 48.', 'We have not tested voice notes yet.'], B('الاختبار، ثم النتيجة، ثم المقارنة، ثم الحد.', 'The test, the result, what you compare with, and the limit.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['According to', 'the docs,', 'the limit', 'is', 'one hundred.'], B('نبدأ بالمصدر أولاً، ثم فاصلة، ثم المعلومة نفسها.', 'The source comes first, then a comma, and then the fact.'))
  ]
};
