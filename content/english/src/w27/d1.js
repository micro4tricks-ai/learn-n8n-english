const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('المقال التقني', 'The technical article'),
  goal: B('تقرأ مقالاً هندسياً طويلاً، وتخرج منه بفكرته الرئيسة، وتفرّق بين الرأي والدليل.', 'Read a long article by an engineer, find its main idea, and tell an opinion from proof.'),
  learn: [
    L(B('شكل يتكرر', 'A form that comes again and again'),
      B("كثير من مقالات المهندسين لها البناء نفسه:\n1. **hook**: جملة أو رقم يشدّك\n2. **context**: من هم، وكيف كان نظامهم\n3. **the problem**: ما الذي تعطل\n4. **what didn't work**: محاولات فشلت\n5. **the solution**: ما نجح\n6. **results**: أرقام قبل وبعد\n7. **lessons learned**: ما تعلموه\n\nقبل أن تقرأ، اقرأ العنوان والعناوين الفرعية فقط. ثم خمّن القصة في جملة، واقرأ لترى هل كنت على حق.\n\nهذا يسمى **skimming**: مرور سريع قبل القراءة.", "Many articles by engineers have the same form:\n1. **hook**: a sentence or a number that makes you want to read\n2. **context**: who they are, and how their system was\n3. **the problem**: what broke\n4. **what didn't work**: things they tried\n5. **the solution**: what worked\n6. **results**: numbers from before and after\n7. **lessons learned**\n\nBefore you read, look only at the title and the headings. Guess the story in one sentence, and then read to see if you were right.\n\nThis is called **skimming**: a fast look before you read."),
      'First I look at the headings, and then I read.',
      B('لا تبدأ بترجمة أول فقرة كلمة كلمة. الـ hook مكتوب ليشدّك، والفكرة تأتي بعده.', 'Do not start by looking up every word in the first paragraph. The hook is there to pull you in, and the idea comes after it.')),
    L(B('رأي أم دليل؟', 'Opinion or proof?'),
      B("**claim** = ما يقوله الكاتب. **evidence** = ما يثبته.\n\n- Small teams are always faster. → claim بلا دليل = رأي\n- After the change, the average reply time went from 9 seconds to 2. → claim ومعه رقم\n\nعلامات الرأي: **always**، و **never**، و **everyone knows**، و **obviously**، و **the best**.\nعلامات الدليل: رقم، وتاريخ، ورسم، ورابط، وقبل وبعد.\n\nاسأل دائماً:\n- **How do they know?**\n- **What is the evidence for that?**\n\nالرأي ليس سيئاً. مقال الرأي (**opinion piece**) نافع، ولكنه نظرة واحدة.", "A **claim** is what the writer says. **Evidence** is what shows that it is true.\n\n- Small teams are always faster. → a claim with no evidence = an opinion\n- After the change, the average reply time went from 9 seconds to 2. → a claim with a number\n\nSigns of an opinion: **always**, **never**, **everyone knows**, **obviously**, **the best**.\nSigns of evidence: a number, a date, a chart, a link, before and after.\n\nAlways ask:\n- **How do they know?**\n- **What is the evidence for that?**\n\nAn opinion is not a bad thing. An **opinion piece** can help you, but it is one point of view."),
      'What is the evidence for that?',
      B('evidence لا تُجمع: ✗ evidences ✓ evidence، أو two pieces of evidence.', 'We do not count evidence: ✗ evidences ✓ evidence, or two pieces of evidence.')),
    L(B('كلمات تقود القراءة', 'Words that lead you'),
      B("كلمات تخبرك بما سيأتي:\n- **However** / **But it turned out that** → انتبه، تغيير!\n- **As a result** / **Therefore** → نتيجة\n- **In other words** → سيقولها أبسط، فاقرأ هذه\n- **For instance** → مثال، يمكنك أن تمر سريعاً\n- **It's worth noting that** → تفصيل مهم\n- **In hindsight** → بعد أن انتهى الأمر، ما كنا سنفعله\n- **The takeaway is** → الفكرة التي يريدك أن تأخذها\n\nعندما تكون مستعجلاً، ابحث عن However و In hindsight. هناك أصدق الجمل غالباً.", "These words tell you what comes next:\n- **However** / **But it turned out that** → attention, a change!\n- **As a result** / **Therefore** → what happened because of it\n- **In other words** → they say it again in a simpler way, so read this one\n- **For instance** → an example, you can go fast\n- **It's worth noting that** → a detail that matters\n- **In hindsight** → looking back, what they would do now\n- **The takeaway is** → the idea they want you to remember\n\nWhen you have little time, look for However and In hindsight. The most honest sentences are often there."),
      'In hindsight, we should have tested it with real users.',
      B('hindsight كلمة واحدة، ومعها in: In hindsight، we should have … ثم التصريف الثالث.', 'hindsight is one word, with in: In hindsight, we should have … and then the third form.')),
    L(B('اكتب الخلاصة', 'Write the takeaway'),
      B("بعد كل مقال، اكتب بطاقة من أربعة أسطر:\n\n- **Title and link:** …\n- **In one sentence:** They moved the alerts to a queue, and lost orders went down to zero.\n- **Evidence:** numbers from two months, but only one shop.\n- **Takeaway for me:** I should test my alert step with 100 orders at once.\n\nآخر سطر هو الأهم: ماذا سأفعل **أنا**؟\n\nلم تجد شيئاً؟ اكتب: **Not useful for me now.** هذا جواب مقبول، ووفّر عليك العودة إليه.", "After each article, write a card with four lines:\n\n- **Title and link:** …\n- **In one sentence:** They moved the alerts to a queue, and lost orders went down to zero.\n- **Evidence:** numbers from two months, but only one shop.\n- **Takeaway for me:** I should test my alert step with 100 orders at once.\n\nThe last line matters most: what will **I** do?\n\nIs there nothing? Write: **Not useful for me now.** That is a good answer too, and you do not need to come back to it."),
      'The takeaway for me is to test it with a hundred orders.',
      B('حفظ خمسين رابطاً بلا بطاقات ليس قراءة. بطاقة واحدة أنفع منها كلها.', 'Fifty saved links with no cards are not reading. One card is worth more than all of them.')),
    L(B('من كتبه، ولماذا؟', 'Who wrote it, and why?'),
      B("مقال على موقع شركة قد يكون ممتازاً، ولكن له هدف. اسأل:\n- **Who wrote this?** مهندس، أم قسم التسويق؟\n- **What do they sell?** هل الحل هو منتجهم؟\n- **When was it written?** أداة عمر مقالها خمس سنوات تغيّرت.\n- **What is missing?** هل ذكروا الثمن والعيوب؟\n\nوتقول لزميلك:\n- It's a good read, but **keep in mind that** they sell this tool.\n- The article is **out of date**. It talks about version 1.\n- **They don't mention** the cost.\n\nالناقد لا يرفض كل شيء. هو يعرف أين يثق.", "An article on the site of a company can be very good, but it has a purpose. Ask:\n- **Who wrote this?** An engineer, or the marketing team?\n- **What do they sell?** Is the answer their own product?\n- **When was it written?** After five years, a tool is not the same.\n- **What is missing?** Do they talk about the price and the problems?\n\nYou can tell a teammate:\n- It's a good read, but **keep in mind that** they sell this tool.\n- The article is **out of date**. It talks about version 1.\n- **They don't mention** the cost.\n\nA critical reader does not say no to everything. They know what to trust."),
      "It's a good read, but they don't mention the cost.",
      B('✗ They don’t mention about the cost. ✓ They don’t mention the cost. لا about بعد mention.', '✗ They don’t mention about the cost. ✓ They don’t mention the cost. There is no about after mention.'))
  ],
  practice: [
    P('claim فقط أم claim ومعه evidence؟ (أ) Python is the best language. (ب) The page loads in 1.2 seconds, and it was 4 in May.', 'Only a claim, or a claim with evidence? (a) Python is the best language. (b) The page loads in 1.2 seconds, and it was 4 in May.',
      '(أ) رأي بلا دليل / (ب) معه أرقام قبل وبعد', '(a) an opinion / (b) it has numbers from before and after'),
    P('ماذا تتوقع بعد كل كلمة؟ However / For instance / As a result / In hindsight', 'What do you expect after each one? However / For instance / As a result / In hindsight',
      'تغيير أو عكس / مثال / نتيجة / ما كنا سنفعله اليوم', 'a change / an example / what happened because of it / what they would do now'),
    P('صحّح: There are many evidences. / They don’t mention about the price. / In hindsight, we should test it.', 'Correct: There are many evidences. / They don’t mention about the price. / In hindsight, we should test it.',
      'a lot of evidence / mention the price / we should have tested it', 'a lot of evidence / mention the price / we should have tested it'),
    P('افتح مقالاً هندسياً، واقرأ العنوان والعناوين الفرعية فقط. خمّن القصة في جملة واحدة.', 'Open an article by an engineer, and read only the title and the headings. Guess the story in one sentence.',
      'اكتب تخمينك قبل القراءة، ثم قارنه بعدها.', 'Write your guess before you read, and compare it after.'),
    P('اقرأ المقال نفسه في عشر دقائق، واكتب بطاقته في أربعة أسطر.', 'Read the same article in ten minutes, and write its card in four lines.',
      'الرابط، والفكرة، والدليل، والخلاصة لك.', 'The link, the idea, the evidence, and the takeaway for you.'),
    P('اسأل عن المقال أربعة أسئلة: من، وماذا يبيعون، ومتى، وما الناقص.', 'Ask four questions about the article: who, what they sell, when, and what is missing.',
      'جواب قصير لكل سؤال، ولا بأس بـ I don’t know.', 'A short answer to each one. I don’t know is fine.')
  ],
  code: [
    { u: B('بطاقة مقال', 'A card for an article'), p: 'Title and link: ___\nWho and when: ___ , ___\nIn one sentence: ___\nEvidence: ___\nWhat is missing: ___\nTakeaway for me: ___' },
    { u: B('توصية لزميل', 'Tell a teammate about it'), p: "This is a good read about ___ : (link)\nThe main idea is ___ .\nKeep in mind that ___ .\nThe takeaway for us is ___ ." }
  ],
  words: [
    W('claim', 'ادعاء أو قول', 'something that a person says is true', 'That is a big claim.'),
    W('evidence', 'دليل', 'facts that show that something is true', 'There is no evidence for that.'),
    W('hook', 'بداية تشدّ القارئ', 'a first line that makes you want to read', 'The article has a strong hook.'),
    W('opinion', 'رأي', 'what a person thinks', 'That is only my opinion.'),
    W('in hindsight', 'بالنظر إلى ما مضى', 'when you look back and know more', 'In hindsight, it was a mistake.'),
    W('keep in mind', 'ضع في اعتبارك', 'to remember when you decide', 'Keep in mind that they sell it.'),
    W('mention', 'يذكر', 'to say something in a few words', 'They do not mention the cost.'),
    W('point of view', 'وجهة نظر', 'the way one person sees a thing', 'This is only one point of view.')
  ],
  drills: [
    SAY('In hindsight, we should have tested it with real users.'),
    FIX('They do not mention about the cost.', ['They do not mention the cost.', "They don't mention the cost."], [B('احذف كلمة بعد mention.', 'Take out one word after mention.')]),
    FIX('There are many evidences for this.', ['There is a lot of evidence for this.', "There's a lot of evidence for this.", 'There is much evidence for this.'], [B('evidence لا تُجمع، فالفعل is.', 'We do not count evidence, so the verb is is.')]),
    FIX('In hindsight, we should test it earlier.', ['In hindsight, we should have tested it earlier.'], [B('عن الماضي: should have والتصريف الثالث.', 'It is about the past: should have and the third form.')]),
    FREE('عرّف زميلاً بمقال قرأته في أربع جمل على الأقل: الفكرة، والدليل، وتحفظ مع keep in mind أو but، والخلاصة.', 'Tell a teammate about an article in at least four sentences: the idea, the evidence, a warning with keep in mind or but, and the takeaway.',
      'This article is about lost orders in a small shop. The evidence is good: they show numbers from two months. Keep in mind that they sell the tool. The takeaway for us is to test our alerts with a hundred orders.',
      [RU('\\b(about|main idea)\\b', 'الفكرة', 'the idea'), RU('\\b(evidence|numbers|data|chart|show|shows)\\b', 'الدليل', 'the evidence'), RU('\\b(keep in mind|but|however)\\b', 'تحفظ', 'a warning'), RU('\\btakeaway\\b', 'takeaway', 'takeaway'), RU('\\bevidences\\b|\\bmention about\\b', 'لا evidences ولا mention about', 'no evidences or mention about', { not: 1 }), SENT(4)],
      ['This article is good. I like it. But it is long. The takeaway is nice.', 'It is about orders. The evidences are strong. But they sell it. The takeaway is to test.'],
      [B('جملة لكل سطر في البطاقة.', 'One sentence for each line of the card.')])
  ],
  read: [
    R('Cloudflare Blog', 'https://blog.cloudflare.com/', 'مدونة مهندسين. اختر مقالاً واحداً بعنوان تفهمه، ومرّ عليه أولاً.', 'A blog by engineers. Choose one article with a title that you understand, and skim it first.')
  ],
  challenge: B('اقرأ مقالين عن الموضوع نفسه من شركتين مختلفتين. اكتب ادعاءً واحداً يختلفان فيه، والدليل عند كل واحدة. من أقنعك؟ ولماذا؟ سجّل جوابك في دقيقة.', 'Read two articles about the same topic from two companies. Write one claim where they do not agree, and the evidence that each one gives. Who do you believe, and why? Record your answer in one minute.'),
  quiz: [
    Q(B('أيّ جملة فيها دليل؟', 'Which sentence has evidence?'), ['Errors went from 40 a day to 3 after the change.', 'Everyone knows that small functions are always the best choice.', 'Our new system is obviously much better.', 'This is the best way to do it.'], B('فيها أرقام قبل وبعد. الباقي آراء بكلمات قوية.', 'It has numbers from before and after. The others are opinions with strong words.')),
    Q(B('مقال يبدأ: We lost 900 orders in one night. ما هذه الجملة؟', 'An article starts: We lost 900 orders in one night. What is this sentence?'), ['a hook', 'a takeaway', 'a lesson', 'a source'], B('hook رقم أو حدث في البداية يجعلك تريد أن تكمل.', 'A hook is a number or an event that makes you read on.')),
    Q(B('But it turned out that … ماذا تتوقع؟', 'But it turned out that … What do you expect?'), [B('شيئاً لم يتوقعوه', 'something that they did not expect'), B('مثالاً على ما قبلها', 'an example of what they said before'), B('نهاية المقال', 'the end of the article'), B('قائمة مصادر', 'a list of links')], B('turned out تأتي مع مفاجأة: ظنوا شيئاً وكان غيره.', 'turned out comes with a surprise: they thought one thing, and it was another.')),
    Q(B('شركة تبيع أداة كتبت مقالاً يقول إن أداتها أفضل حل. تفعل:', 'A company that sells a tool writes that its tool is the best answer. You:'), [B('أقرؤه وأبحث عن الدليل والعيوب', 'read it, and look for evidence and problems'), B('أرفضه كله بلا قراءة لأنهم يبيعون', 'say no to all of it, because they sell something'), B('أشتري الأداة', 'buy the tool'), B('أصدّق كل رقم فيه', 'believe every number in it')], B('الهدف التجاري يدعو إلى الانتباه، لا إلى الرفض ولا إلى التصديق.', 'They have a purpose, so be careful. You do not have to say yes or no to all of it.')),
    Q(B('___ evidence is strong.', '___ evidence is strong.'), ['The', 'These', 'Many', 'An'], B('evidence لا تُعد: لا an ولا many ولا these.', 'We do not count evidence, so no an, many or these.')),
    Q(B('آخر سطر في بطاقة المقال، وأهمها:', 'The last line on the card, and the most important one:'), [B('ماذا سأفعل أنا بسببه', 'what I will do because of it'), B('كم كلمة في المقال', 'how many words it has'), B('كم شخصاً قرأه', 'how many people read it'), B('اسم المصمم', 'who made the pictures')], B('القراءة تنفعك عندما تغيّر شيئاً حقيقياً في عملك.', 'Reading helps when it changes something in your work.')),
    T(B('أكمل بكلمة واحدة: ___ in mind that this is an old article.', 'Complete with one word: ___ in mind that this is an old article.'), ['keep', 'bear'], B('Keep in mind that تعني: تذكّر هذا وأنت تقرر.', 'Keep in mind that tells people to remember it when they decide.')),
    T(B('أكمل بكلمة واحدة: In hindsight, we should ___ asked first.', 'Complete with one word: In hindsight, we should ___ asked first.'), ['have'], B('should have والتصريف الثالث لشيء لم نفعله في الماضي.', 'should have and the third form is for a thing that we did not do.')),
    O(B('رتّب المقال التقني:', 'Put the technical article in order:'), ['We lost 900 orders in one night.', 'At first, we bought a bigger server, but that did not help.', 'Then we put the orders in a queue.', 'Since then, we have lost none.'], B('hook، ثم محاولة فشلت، ثم الحل، ثم النتيجة.', 'The hook, something that did not work, the solution, and the result.'))
  ]
};
