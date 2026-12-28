const { B, Q, T, O } = require('../lib');
const SOL = `**The text, ready to read (part of it)**
The de**PLOY** **FAILED** on **STAG**ing. / The **LOG** says that the **CACHE** is **FULL** ↘. / We **CLEARED** it, / **RAN** the test **SUITE**, / and tried a**GAIN** ↘.

**First recording: 4 wrong words of 30**
| Word | What I said | What is right |
|---|---|---|
| developer | DE-ve-lo-per | de-VEL-op-er |
| cache | catch | like cash |
| width | wid | with th at the end |
| variable | fariable | v, and the throat moves |

**The plan for three days**
Day 1: hear each word in the dictionary, and repeat it five times.
Day 2: say each word in two sentences.
Day 3: read the full text again, and record it.

**Second recording: 1 wrong word of 30**
width is still hard. I'm going to practise it with month and health.

**The stand-up**
**YES**terday / I **FIXED** the **LOG**in page ↘. To**DAY** / I'm **TEST**ing the re**PORTS** ↘. I have **ONE** **BLOCK**er ↘: / I need **AC**cess to the **SERV**er ↘.

`;
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تسجّل قراءة من ثلاث دقائق، وتجد أخطاءك بنفسك، وتصلحها، ثم تسجّل مرة ثانية وتقارن. ثم تؤدي الاختبار. يُفتح الأسبوع 19 عندما تحصل على 70% أو أكثر.', 'Record a reading of three minutes, find your own mistakes, correct them, and then record again and compare. Then take the test. Week 19 opens when you score 70% or more.'),
  review: [
    B('اليوم 1: قل عشر كلمات من عملك، واكتب المقطع القوي في كل واحدة بحروف كبيرة. تأكد من القاموس.', 'Day 1: say ten words from your work, and write the strong syllable of each one in big letters. Check them in the dictionary.'),
    B('اليوم 2: جرّب الورقة أمام فمك مع pack و back، ويدك على حلقك مع van و fan.', 'Day 2: hold a paper in front of your mouth for pack and back, and put a hand on your throat for van and fan.'),
    B('اليوم 3: اقرأ بصوتك عنوان موقع وعنوان إيميل ومسار ملف، وفيها رموز مختلفة.', 'Day 3: read out loud a web address, an email address and a file path, with different symbols.'),
    B('اليوم 4: قل جملة واحدة بثلاثة معانٍ، بتغيير الكلمة القوية فقط.', 'Day 4: say one sentence with three meanings. Change only the strong word.'),
    B('اليوم 5: صِل خمس عبارات مثل turn it off، واكتب الشكل الكامل من gonna و wanna و lemme.', 'Day 5: link five phrases like turn it off, and write the full forms of gonna, wanna and lemme.'),
    B('افتح صفحة **تدريب الكلام** في الموقع، واقرأ فيها ثلاث جمل من هذا الأسبوع.', 'Open the **Speaking practice** page of this site, and read three sentences of this week there.')
  ],
  project: B('**تسجيلان ومقارنة**. النطق يتحسن عندما تسمع نفسك، ولهذا تعمل على نص واحد مرتين.\n\n1. اختر نصاً تقنياً يكفي ثلاث دقائق، فيه 30 مصطلحاً. يمكنك أن تكتبه بنفسك من كلمات الأسابيع السابقة.\n2. جهّزه: الكلمات القوية بحروف كبيرة، و / عند كل توقف، و ↗ أو ↘ في الآخر.\n3. سجّله مرة واحدة، بلا إعادة.\n4. اسمعه مع القاموس، واكتب في `week-18-pronunciation.md` جدولاً: الكلمة، وما قلته، والصحيح.\n5. تدرّب على هذه الكلمات فقط ثلاثة أيام.\n6. سجّل النص نفسه مرة ثانية، واكتب عدد الأخطاء في المرتين.\n7. سجّل أيضاً stand-up من أربع جمل، بالنغمة الصحيحة.\n\nالتسجيل ملك لك: احفظه في جهازك، ولا يلزم أن تنشره. ولا تقرأ في التسجيل أسماء عملاء أو كلمات مرور.', '**Two recordings, and a comparison**. Pronunciation gets better when you hear yourself, so you work on one text two times.\n\n1. Choose a technical text of about three minutes, with 30 terms. You can write it yourself, with words from the weeks before.\n2. Prepare it: big letters for the strong words, a / for each stop, and ↗ or ↘ at the end.\n3. Record it once, with no second try.\n4. Listen to it with a dictionary. In `week-18-pronunciation.md` make a table: the word, what you said, what is right.\n5. Practise only these words for three days.\n6. Record the same text again, and write how many mistakes there were each time.\n7. Record a stand-up of four sentences too, with the right intonation.\n\nThe recording is yours: keep it on your computer. You do not have to post it. Do not read names of clients or passwords in it.'),
  doneIf: [
    B('في النص 30 مصطلحاً على الأقل، وعلاماته مكتوبة قبل التسجيل الأول.', 'The text has 30 terms or more, and you marked it before the first recording.'),
    B('كل كلمة في الجدول تأكدت منها في قاموس فيه صوت، لا من ذاكرتك.', 'You checked every word in the table in a dictionary with audio, and not from memory.'),
    B('بين التسجيلين ثلاثة أيام، وتدريب في كل يوم منها.', 'There are three days between the recordings, with practice on each day.'),
    B('كتبت عدد الأخطاء في المرتين، حتى لو لم ينقص.', 'You wrote the number of mistakes for both, even if it did not go down.'),
    B('في الـ stand-up ينزل صوتك في آخر كل خبر، وتتوقف بين الأفكار.', 'In the stand-up your voice goes down at the end of each statement, and you stop between the ideas.'),
    B('فهم شخص آخر، أو صفحة تدريب الكلام، ثلاث جمل من التسجيل الثاني.', 'Another person, or the Speaking practice page, understood three sentences of the second recording.')
  ],
  solution: B(SOL + '**لاحظ**\nهذا مثال على شكل الملف، وأرقامك ستختلف. بقيت كلمة صعبة، ولها خطة. الهدف أن يفهمك الناس بسهولة، لا أن تختفي لهجتك.', SOL + '**Notice**\nThis is an example of the file, and your numbers will be different. One word is still hard, and it has a plan. The goal is that people understand you easily, and not that your accent disappears.'),
  pitfalls: [
    B('تسجيل النص عشر مرات حتى يخرج بلا خطأ. سجّله مرة، ثم اعمل على الأخطاء.', 'You record the text ten times until it is perfect. Record it once, and work on the mistakes.'),
    B('العمل على كل الأصوات معاً. ابدأ بثلاثة أخطاء تتكرر، واترك الباقي.', 'You work on all the sounds together. Start with three mistakes that come back often, and leave the others.'),
    B('الاعتماد على برنامج الكلام وحده. قد يخمن الكلمة من الجملة وأنت نطقتها خطأ.', 'You trust only the speech tool. It can guess the word from the sentence, even when you said it wrong.'),
    B('الإسراع حتى تبدو طليقاً. التوقف في مكانه يساعد السامع أكثر من السرعة.', 'You go fast to sound fluent. A stop in the right place helps the listener more than speed.')
  ],
  test: [
    Q(B('أين الضغط في authentication؟', 'Where is the stress in authentication?'), ['au-then-ti-CA-tion', 'AU-then-ti-ca-tion', 'au-THEN-ti-ca-tion', 'au-then-ti-ca-TION'], B('النهاية tion تجعل المقطع الذي قبلها هو القوي.', 'The ending -tion makes the syllable before it strong.')),
    Q(B('في القاموس: /ˈsɜːvə/. أين الضغط؟', 'The dictionary says /ˈsɜːvə/. Where is the stress?'), [B('على المقطع الأول', 'on the first syllable'), B('على المقطع الأخير، لأن فيه ə', 'on the last one, because it has ə'), B('على المقطعين بالتساوي', 'on both, equally'), B('لا نعرف', 'we cannot know')], B('العلامة ˈ تأتي قبل المقطع القوي مباشرة، لا بعده.', 'The mark ˈ comes right before the strong syllable.')),
    Q(B('We need to increase the limit. الفعل هنا:', 'We need to increase the limit. Here the verb is:'), ['in-CREASE', 'IN-crease', 'IN-CREASE', 'in-crea-SE'], B('الفعل قوي في آخره، والاسم an INcrease في أوله.', 'The verb is strong at the end, and the noun at the start.')),
    Q(B('أيّها يُنطق بضغط على الكلمة الأولى؟', 'In which one is the first word stronger?'), ['a credit card', 'a new server', 'a long meeting', 'a difficult question'], B('اسمان صارا شيئاً واحداً، فالقوي هو الأول.', 'Two nouns became one thing, so the first is stronger.')),
    Q(B('ما معنى العلامة ː في /ʃiːp/؟', 'What does ː mean in /ʃiːp/?'), [B('الصوت طويل', 'the sound is long'), B('المقطع الذي يأتي بعدها قوي', 'the syllable after it is strong'), B('توقف هنا', 'stop here'), B('الحرف لا يُنطق', 'the letter is silent')], B('هي الفرق بين sheep الطويلة و ship القصيرة.', 'It is the difference between sheep, long, and ship, short.')),
    Q(B('الورقة أمام فمك تتحرك مع:', 'The paper in front of your mouth moves with:'), ['pack', 'back', 'van', 'mail'], B('صوت p يخرج معه هواء يحرك الورقة، و b لا هواء معه.', 'The sound p comes with air, and b does not.')),
    Q(B('يدك على حلقك. أيّ كلمة تبدأ بصوت يهزّه؟', 'Your hand is on your throat. Which word starts with a sound that moves it?'), ['version', 'file', 'ferry', 'phone'], B('الصوت v يهز الحلق، أما f و ph فهواء فقط.', 'The sound v moves the throat. f and ph are only air.')),
    Q(B('أيّ كلمة فيها th بلا صوت في الحلق؟', 'Which word has a th with no voice?'), ['thread', 'these', 'other', 'without'], B('نقول thread مثل think: اللسان بين الأسنان، وهواء فقط.', 'thread is like think: the tongue between the teeth, and only air.')),
    Q(B('We ___ the new version on Friday. (نرسلها)', 'We ___ the new version on Friday. (send it out)'), ['ship', 'sheep', 'shape', 'cheap'], B('ship بصوت قصير، و sheep بصوت طويل ومعناها خراف.', 'ship is short. sheep is long, and it is an animal.')),
    Q(B('The office is ___ busy today. (نوعاً ما)', 'The office is ___ busy today. (fairly)'), ['quite', 'quiet', 'quit', 'quietly'], B('كلمة quite مقطع واحد، و quiet مقطعان ومعناها هادئ.', 'quite is one syllable. quiet has two, and means no noise.')),
    Q(B('كيف تقرأ a_b؟', 'How do you read a_b?'), ['a underscore b', 'a dash b', 'a slash b', 'a hash b'], B('الخط السفلي underscore، والخط في الوسط dash.', 'The line at the bottom is an underscore. The one in the middle is a dash.')),
    Q(B('الأقواس [ ] اسمها:', 'The name of [ ] is:'), ['square brackets', 'curly braces', 'angle brackets', 'quotes'], B('شكلها مربع، فاسمها square، و { } هي curly.', 'They look like a square. The curly ones are { }.')),
    Q(B('كلمة queue تُنطق مثل:', 'queue sounds like:'), [B('حرف Q', 'the letter Q'), B('kwee-wee، لأن فيها حروفاً كثيرة', 'kwee-wee, because it has many letters'), 'kway', 'cue-you'], B('خمسة حروف، ولا نسمع إلا صوت الحرف الأول.', 'It has five letters, and we hear only the first one.')),
    Q(B('أيّ حرف صامت في debt؟', 'Which letter is silent in debt?'), ['b', 'd', 't', 'e'], B('نقول det بلا صوت b، أما في debug فننطق هذا الحرف.', 'We say det. In debug, we do say the b.')),
    Q(B('كلمة width آخرها يُنطق:', 'The end of width is:'), ['th', 't', 's', B('صامت لا نسمعه', 'silent, so nobody hears it')], B('اللسان بين الأسنان في آخر width، بخلاف height.', 'The tongue goes between the teeth in width, but not in height.')),
    Q(B('السامع كتب اسمك خطأ في مكالمة. الأفضل:', 'In a call, somebody wrote your name wrong. The best thing is:'), ["It's B as in Berlin, and then A.", "It's B, B, B! I already told you.", 'Never mind, any name is fine.', 'Please listen better.'], B('كلمة مع كل حرف تزيل الخلط بين الحروف المتشابهة.', 'A word with each letter stops people mixing up similar letters.')),
    Q(B('الكلمات القوية في: The report is ready for the client.', 'The strong words in: The report is ready for the client.'), ['report, ready, client', 'the, is, for, the', 'is, ready', 'the report'], B('الأسماء والصفات تحمل المعنى، والباقي خفيف.', 'Nouns and adjectives carry the meaning. The others are light.')),
    Q(B('**I** didn’t break the build. الضغط على I. المعنى:', '**I** didn’t break the build. The word I is strong. It means:'), [B('شخص آخر فعلها', 'somebody else did it'), B('كسرت شيئاً آخر غير الـ build', 'I broke something else, and not the build'), B('لم ينكسر شيء', 'nothing is broken'), B('أصلحته', 'I repaired it')], B('القوة على I تعني: لست أنا من فعلها، بل شخص غيري.', 'With a strong I, it means: not me, but another person.')),
    Q(B('Where is the log file? صوتك في الآخر غالباً:', 'Where is the log file? At the end, your voice most often goes:'), ['down ↘', 'up ↗', 'up, down, and then up again', 'away'], B('أسئلة wh مثل where و when ينزل الصوت في آخرها غالباً.', 'With wh questions, the voice goes down most of the time.')),
    Q(B('قلت The server is down وصعد صوتك في الآخر. السامع يظن أنك:', 'You said The server is down, and your voice went up at the end. The listener thinks that you are:'), [B('تسأل', 'asking'), B('متأكد تماماً من الخبر', 'completely sure about the news'), B('تنهي الكلام', 'finishing'), B('تعتذر', 'saying sorry')], B('صعود الصوت في الآخر يجعل الخبر يبدو كأنه سؤال.', 'Going up at the end makes a statement sound like a question.')),
    Q(B('أين تتوقف في: The client called and asked for a change؟', 'Where do you stop in: The client called and asked for a change?'), [B('قبل and', 'before and'), B('بعد The', 'after The'), B('بعد كل كلمة حتى يفهمك الجميع', 'after each word, so that everybody understands'), B('بعد a', 'after a')], B('كل قطعة فكرة، والفكرة الثانية تبدأ مع and.', 'Each piece is one idea, and the second one starts with and.')),
    Q(B('This query is ___ than the first one.', 'This query is ___ than the first one.'), ['faster', 'more faster', 'more fast', 'fastest'], B('صفة قصيرة تأخذ er، وصيغة مقارنة واحدة تكفي.', 'A short adjective takes er. One form is enough.')),
    Q(B('كيف تُسمع pick it up؟', 'How does pick it up sound?'), ['pi-ki-tup', 'pick / it / up', 'pick-tup-it', 'pi-ti-kup'], B('كل حرف ساكن ينتقل إلى حرف العلة الذي يأتي بعده.', 'Each consonant moves to the vowel after it.')),
    Q(B("تكتب لعميل. بدلاً من I'm gonna send it تكتب:", "You write to a client. In place of I'm gonna send it, you write:"), ["I'm going to send it", "I'm gonna to send it", 'I going to send it', "I'm go to send it"], B('الشكل القصير للكلام، ونكتب going to كاملة.', 'The short form is for speaking. We write going to in full.')),
    Q(B('This sounds ___ , so let’s do it.', 'This sounds ___ , so let’s do it.'), ['good', 'well', 'goodly', 'to be well'], B('بعد sound و look و feel تأتي صفة، مثل good.', 'After sound, look and feel, we use an adjective like good.')),
    Q(B('I’m ___ exhausted.', 'I’m ___ exhausted.'), ['completely', 'very', 'a very', 'much'], B('صفة قوية أصلاً، فنضع قبلها completely لا very.', 'It is already strong, so we use completely, and not very.')),
    Q(B('That meeting was really ___ .', 'That meeting was really ___ .'), ['tiring', 'tired', 'tire', 'tires'], B('الاجتماع هو الذي يسبب التعب، فتأخذ صفته ing.', 'The meeting gives the feeling, so it takes ing.')),
    Q(B('تريد إيقاف الاجتماع خمس دقائق:', 'You want to stop the meeting for five minutes:'), ['Could we take a short break?', 'Could we make a short break of the meeting?', 'I am tired of you.', 'Break now.'], B('نقول take a break، و Could we تجعل الطلب مهذباً.', 'We say take a break, and Could we makes it polite.')),
    Q(B('من الأسبوع 17: This part is about ___ a prompt.', 'From week 17: This part is about ___ a prompt.'), ['testing', 'to test', 'test', 'tested'], B('بعد حرف الجر about يأتي الفعل بـ ing، ولا يأتي to.', 'After the preposition about, the verb takes ing.')),
    Q(B('من الأسبوع 17: كلام واثق من نموذج، لكنه غير صحيح:', 'From week 17: a model sounds sure, but the answer is wrong. This is:'), ['a hallucination', 'an embedding', 'a context window', 'a trigger'], B('النموذج يتوقع كلمات، ولا يعرف دائماً أنه أخطأ.', 'A model predicts words. It does not always know that it is wrong.')),
    Q(B('من الأسبوع 16: If we ___ the reports, we can do it for $900.', 'From week 16: If we ___ the reports, we can do it for $900.'), ['remove', 'will remove', 'removing', 'would remove'], B('بعد if في عرض حقيقي يأتي المضارع البسيط.', 'After if in a real offer, we use the present simple.')),
    Q(B('من الأسبوع 16: أيّها صحيح؟', 'From week 16: which one is correct?'), ["It's worth the price.", 'It worths the price.', "It's worth to pay.", 'It is worthing it.'], B('كلمة worth ليست فعلاً، فنضع قبلها is ولا نزيد s.', 'worth is not a verb, so we put is before it.')),
    T(B('اكتب اسم الرمز / بكلمة واحدة:', 'Write the name of the symbol / in one word:'), ['slash', 'forward slash'], B('المائل إلى الأمام slash، والآخر backslash.', 'The one that leans forward is a slash. The other is a backslash.')),
    T(B('أكمل بكلمة واحدة: The word database has three ___ : da, ta, base.', 'Complete with one word: The word database has three ___ : da, ta, base.'), ['syllables', 'parts'], B('المقطع اسمه syllable، وفي كل كلمة واحد قوي.', 'Each part is a syllable, and one of them is strong.')),
    T(B('اكتب الكلمة: تُنطق مثل sweet، وهي مجموعة اختبارات. a test ___', 'Write the word: it sounds like sweet, and it is a group of tests. a test ___'), ['suite'], B('نكتبها suite، ونطقها مثل كلمة sweet تماماً.', 'We write suite, and it sounds just like sweet.')),
    T(B('اكتب الفعل: ___ slowly, and then start the call. (تنفّس)', 'Write the verb: ___ slowly, and then start the call. (take air in and out)'), ['breathe', 'Breathe'], B('الفعل breathe بحرف e في آخره، والاسم breath.', 'The verb is breathe, with an e at the end. The noun is breath.')),
    T(B('أكمل بكلمة واحدة: The script runs ___ on my computer. (ظرف من good)', 'Complete with one word: The script runs ___ on my computer. (the adverb of good)'), ['well'], B('نصف هنا الفعل runs، فنستعمل well وليس good.', 'We describe the verb runs, so we use well, and not good.')),
    T(B('اكتب الشكل الكامل من lemme:', 'Write the full form of lemme:'), ['let me'], B('كلمتان: let ثم me، ويأتي الفعل بعدهما بلا to.', 'Two words: let and me. The verb comes next, with no to.')),
    T(B('أكمل بكلمة واحدة: I worked all night, and now I have a ___ . (ألم في الرأس)', 'Complete with one word: I worked all night, and now I have a ___ . (a pain in the head)'), ['headache'], B('كلمة واحدة: headache، ونقول معها have a.', 'It is one word, headache, and we say have a before it.')),
    O(B('رتّب قراءة العنوان sara.ali@example.com:', 'Put the reading of sara.ali@example.com in order:'), ['sara', 'dot ali', 'at example', 'dot com'], B('النقطة dot، والعلامة @ نقرؤها at، من اليسار إلى اليمين.', 'The point is dot, and @ is at. We read from left to right.')),
    O(B('رتّب العمل على كلمة صعبة:', 'Put the work on a difficult word in order:'), ['Record yourself', 'Compare it with the dictionary', 'Repeat the right sound', 'Record it again after three days'], B('نسمع الخطأ أولاً، ثم نصلحه، ثم نقيس مرة ثانية.', 'We hear the mistake first, then correct it, and then measure again.')),
    O(B('رتّب الجملة:', 'Put the sentence in order:'), ['Could we', 'take', 'a five-minute break', 'before', 'the next topic?'], B('طلب مهذب، ثم الفعل take، ثم الاسم، ثم الوقت.', 'A polite start, the verb take, the noun, and then the time.'))
  ]
};
