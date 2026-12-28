const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, HEAR, RU, SP } = require('../lib');
module.exports = {
  title: B('إشارات المتحدث: ماذا سيأتي الآن؟', 'Signposts: what comes next?'),
  goal: B('تلتقط الكلمات التي تقول إن تعريفاً أو مثالاً أو اعتراضاً أو خلاصة في الطريق، وتفهم كلمات الأتمتة وهي تُنطق.', 'Catch the words that tell you that a definition, an example, a contrast or a summary is coming, and understand automation words when people say them.'),
  learn: [
    L(B('إشارات الطريق', 'Signs on the road'),
      B("المتحدث الجيد يخبرك أين أنت:\n- **بداية**: Today, we're going to… / Let's start with…\n- **انتقال**: Now let's move on to… / Next, …\n- **رجوع**: As I said earlier, … / Going back to…\n- **خلاصة**: To sum up, … / So, the main point is…\n\nعندما تسمع **Let's move on to** افتح سطراً جديداً في ملاحظاتك. وعندما تسمع **To sum up** ركّز: الدقيقة التالية قد تحمل الفيديو كله.", "Good speakers tell you where you are:\n- **Start**: Today, we're going to… / Let's start with…\n- **Move**: Now let's move on to… / Next, …\n- **Go back**: As I said earlier, … / Going back to…\n- **End**: To sum up, … / So, the main point is…\n\nWhen you hear **Let's move on to**, start a new line in your notes. When you hear **To sum up**, listen hard: the next minute may hold the full video."),
      "Now let's move on to the second part: how the trigger works.",
      B('So في أول الجملة كثيراً ما تكون مجرد بداية كلام، وليست بمعنى لذلك.', 'At the start of a sentence, So is often only a way to begin. It does not always mean for this reason.')),
    L(B('تعريف، ومثال، وشيء مهم', 'A definition, an example, an important point'),
      B("- **تعريف قادم**: So, what is a webhook? / X is basically… / By X, I mean…\n- **مثال قادم**: For example, … / Let's say you have a shop. / such as…\n- **شيء مهم**: The key thing here is… / Keep in mind that… / Make sure you…\n- **تحذير**: Be careful with… / One common mistake is…\n\n**Let's say** لا تعني: لنقل. تعني: لنفترض أن.\n\nو **basically** تعني: ببساطة. بعدها يأتي الشرح السهل، فلا تفوّته.", "- **A definition is coming**: So, what is a webhook? / X is basically… / By X, I mean…\n- **An example is coming**: For example, … / Let's say you have a shop. / such as…\n- **This is important**: The key thing here is… / Keep in mind that… / Make sure you…\n- **A warning**: Be careful with… / One common mistake is…\n\n**Let's say** means imagine that. Nobody has to speak.\n\nAnd **basically** means in simple words. The easy explanation comes next, so do not miss it."),
      "Let's say you have a small shop, and an order comes in at night.",
      B('الكلمة التي لم تعرفها يشرحها المتحدث كثيراً بعد ثانيتين. انتظر قبل أن توقف الفيديو.', 'Speakers often explain a new word two seconds later. Wait before you stop the video.')),
    L(B('الرأي يتغير: but و however و although', 'The direction changes: but, however, although'),
      B("- It's fast, **but** it's expensive.\n- It's fast. **However,** it's expensive.\n- **Although** it's expensive, many teams use it.\n- **On the other hand,** the free version is slow.\n\nالجزء المهم غالباً هو ما يأتي **بعد** but. إن قال المتحدث: It's a great tool, but… فاستعد.\n\n**however** تبدأ جملة جديدة وبعدها فاصلة. أما **although** فتربط نصفين في جملة واحدة، ولا نضيف معها but.", "- It's fast, **but** it's expensive.\n- It's fast. **However,** it's expensive.\n- **Although** it's expensive, many teams use it.\n- **On the other hand,** the free version is slow.\n\nThe important part is often what comes **after** but. If the speaker says It's a great tool, but… then get ready.\n\n**however** starts a new sentence, with a comma after it. **although** joins two halves in one sentence, and we do not add but to it."),
      "Although it's expensive, many teams use it.",
      B("✗ Although it's expensive, but many teams use it. رابط واحد يكفي.", "✗ Although it's expensive, but many teams use it. One joining word is enough.")),
    L(B('كلمات الأتمتة وهي تُنطق', 'Automation words in speech'),
      B("- **workflow**: خطوات تعمل وحدها بالترتيب.\n- **node**: خطوة واحدة فيها.\n- **trigger**: ما يبدأ العمل. فعل أيضاً: A new order **triggers** the workflow.\n- **execution**: مرة تشغيل واحدة. Open the last **execution**.\n- **credential**: بيانات الدخول المحفوظة.\n- **item**: قطعة بيانات واحدة تمر بين الخطوات.\n- **integration**: وصل بين برنامجين.\n\nستسمعها في جملة واحدة: The **trigger** fires, the **node** gets one **item**, and the **execution** is done.\n\n**fires** هنا تعني: يعمل وينطلق.", "- **workflow**: steps that run in order by themselves.\n- **node**: one step in it.\n- **trigger**: what starts it. It is a verb too: A new order **triggers** the workflow.\n- **execution**: one run. Open the last **execution**.\n- **credential**: saved login details.\n- **item**: one piece of data that moves between the steps.\n- **integration**: a connection between two programs.\n\nYou may hear them all in one sentence: The **trigger** fires, the **node** gets one **item**, and the **execution** is done.\n\n**fires** here means starts."),
      'A new order triggers the workflow, and the first node reads one item.',
      B('execution هنا تشغيل، لا شيء مخيف. وفعلها execute: ينفّذ.', 'Here execution only means a run. The verb is execute: to run something.')),
    L(B('myself و itself: يفعلها بنفسه', 'myself and itself'),
      B("**myself, yourself, himself, herself, itself, ourselves, yourselves, themselves**\n\n- عندما يعود الفعل على فاعله: The script **stops itself**. / I **taught myself** Python.\n- للتأكيد: I tested it **myself**. (أنا، لا غيري)\n- **by itself**: وحده، بلا مساعدة. The workflow runs **by itself** every night.\n\nالمفرد ينتهي بـ self، والجمع بـ selves: ourselves.", "**myself, yourself, himself, herself, itself, ourselves, yourselves, themselves**\n\n- When the action comes back to the subject: The script **stops itself**. / I **taught myself** Python.\n- To make it strong: I tested it **myself**. (me, and nobody else)\n- **by itself**: alone, with no help. The workflow runs **by itself** every night.\n\nOne person or thing ends in self, and more than one in selves: ourselves."),
      'The workflow runs by itself every night.',
      B('✗ hisself / ✗ theirselves. الصحيح himself و themselves.', '✗ hisself / ✗ theirselves. The correct forms are himself and themselves.'))
  ],
  practice: [
    P('ماذا سيأتي بعد كل عبارة؟ To sum up, … / Let’s say you have a client … / However, … / So, what is an API?', 'What comes next after each phrase? To sum up, … / Let’s say you have a client … / However, … / So, what is an API?',
      'خلاصة / مثال متخيَّل / كلام في الاتجاه الآخر / تعريف', 'a summary / an imagined example / something in the other direction / a definition'),
    P('صل الجملتين مرة بـ However ومرة بـ Although: The tool is free. It is slow.', 'Join the two sentences, once with However and once with Although: The tool is free. It is slow.',
      'The tool is free. However, it is slow. / Although the tool is free, it is slow.', 'The tool is free. However, it is slow. / Although the tool is free, it is slow.'),
    P('أصلح: Although it is new, but it works. / He did it hisself. / The jobs run by theirself. / Let’s move to on the next part.', 'Correct these: Although it is new, but it works. / He did it hisself. / The jobs run by theirself. / Let’s move to on the next part.',
      "Although it is new, it works. / He did it himself. / The jobs run by themselves. / Let's move on to the next part.", "Although it is new, it works. / He did it himself. / The jobs run by themselves. / Let's move on to the next part."),
    P('اشرح workflow لديك أو تتخيله في ثلاث جمل فيها trigger و node و item.', 'Explain a workflow that you have or imagine, in three sentences with trigger, node and item.',
      'مثل: A new form triggers the workflow. The first node reads one item. The last node sends an email.', 'Like: A new form triggers the workflow. The first node reads one item. The last node sends an email.'),
    P('شغّل خمس دقائق من فيديو تعليمي، وضع علامة كلما سمعت إشارة طريق. اكتب ثلاثاً منها.', 'Play five minutes of a tutorial, and make a mark each time you hear a signpost. Write three of them.',
      'مثل: So, let’s start with… / The key thing here is… / Now let’s move on to…', 'Like: So, let’s start with… / The key thing here is… / Now let’s move on to…'),
    P('اشرح لنفسك بصوتك موضوعاً تعرفه في دقيقة، واستخدم خمس إشارات: Today, So what is, For example, However, To sum up.', 'Explain a topic that you know in one minute, in your own voice, with five signposts: Today, So what is, For example, However, To sum up.',
      "مثل: Today, I'm going to explain backups. So, what is a backup? It's a second copy of your data. For example, … However, … To sum up, …", "Like: Today, I'm going to explain backups. So, what is a backup? It's a second copy of your data. For example, … However, … To sum up, …")
  ],
  code: [
    { u: B('هيكل شرح قصير', 'The frame of a short explanation'), p: "Today, we're going to ___.\nSo, what is ___? It's basically ___.\nLet's say you have ___.\nHowever, ___.\nTo sum up, ___." }
  ],
  words: [
    W('workflow', 'خطوات تعمل وحدها بالترتيب', 'steps that run in order', 'This workflow sends the report.'),
    W('node', 'خطوة واحدة في workflow', 'one step in a workflow', 'Open the second node.'),
    W('trigger', 'ما يبدأ التشغيل', 'the thing that starts a workflow', 'The trigger is a new email.'),
    W('execution', 'مرة تشغيل واحدة', 'one run of a workflow', 'The last execution failed.'),
    W('credential', 'بيانات دخول محفوظة', 'saved login details', 'Never put a credential in the code.'),
    W('item', 'قطعة بيانات واحدة', 'one piece of data in a list', 'The node returned ten items.'),
    W('integration', 'وصل بين برنامجين', 'a connection between two programs', 'We need an integration with the bank.'),
    W('sum up', 'يلخّص', 'to say the main points again in a few words', 'Let me sum up the plan.')
  ],
  drills: [
    HEAR('اضغط **استمع**. المتحدث يشرح كلمة، ثم يعطي مثالاً، ثم تحذيراً. اكتب الثلاثة في كلمات قليلة.', 'Press **Listen**. The speaker explains a word, and then gives an example and a warning. Write the three in a few words.',
      "So, what is a trigger? It's basically the thing that starts a workflow. For example, a new email. Be careful: one workflow can start many times a day.",
      'trigger = starts a workflow\nexample: new email\ncareful: can start many times a day',
      [RU('\\btrigger\\b[\\s\\S]*\\bstarts?\\b|\\bstarts?\\b[\\s\\S]*\\btrigger\\b', 'الكلمة ومعناها', 'the word and what it does'), RU('\\bemails?\\b', 'المثال', 'the example'), RU('\\bmany times\\b|\\btimes a day\\b|\\boften\\b', 'التحذير: كم مرة قد يحدث ذلك؟', 'the warning: how often can it happen?')],
      ['a trigger is an email', 'trigger = starts a workflow, for example a form'],
      [B('التعريف بعد basically، والمثال بعد For example، والتحذير بعد Be careful.', 'The definition comes after basically, the example after For example, and the warning after Be careful.')]),
    FIX("Although the tool is free, but it is slow.", ['Although the tool is free, it is slow.', 'The tool is free, but it is slow.'], [B('رابط واحد يكفي: احذف but.', 'One joining word is enough: take out but.')]),
    SAY("To sum up, the workflow runs by itself every night."),
    HEAR('اضغط **استمع**. المتحدث يقارن بين أداتين. اكتب ميزة الأولى وعيبها، وأيّ واحدة يختار.', 'Press **Listen**. The speaker compares two tools. Write one good thing and one bad thing about the first tool, and which one they choose.',
      'The first tool is free and easy to learn. However, it is very slow with big files. So for this project, I chose the second one.',
      'tool 1: free, easy / slow with big files\nchose: second one',
      [RU('\\b(free|easy)\\b', 'ميزة الأداة الأولى', 'a good thing about the first tool'), RU('\\bslow\\b', 'عيب الأداة الأولى', 'a bad thing about the first tool'), RU('\\b(second|2nd|2|two)\\b', 'الأداة التي اختارها', 'the tool that they chose')],
      ['the first tool is free and fast, chose the first one', 'slow, second'],
      [B('العيب يأتي بعد However، والاختيار بعد So.', 'The bad thing comes after However, and the choice after So.')]),
    WRITE('قل إن الـ workflow يعمل وحده كل ليلة. استخدم The workflow runs و by itself و every night.', 'Say that the workflow needs no help at night. Use The workflow runs, by itself and every night.', ['The workflow runs by itself every night.', 'Every night, the workflow runs by itself.', 'The workflow runs every night by itself.'],
      [B('The workflow مفرد وليس شخصاً، فنقول itself.', 'The workflow is one thing and not a person, so we say itself.')])
  ],
  read: [
    R('Cambridge Grammar — Discourse markers', 'https://dictionary.cambridge.org/grammar/british-grammar/discourse-markers', 'اقرأ Changing or managing a topic و Ordering what we say.', 'Read Changing or managing a topic, and Ordering what we say.'),
    R('n8n Docs — Key concept glossary', 'https://docs.n8n.io/key-concept-glossary', 'اقرأ workflow و node و credential، وقارنها بشرح هذا اليوم.', 'Read workflow, node and credential, and compare them with this day.'),
    R('Cambridge Grammar — Reflexive pronouns', 'https://dictionary.cambridge.org/grammar/british-grammar/pronouns-reflexive-myself-themselves-etc', 'اقرأ الاستعمالات الثلاثة، واكتب جملة لكل واحد.', 'Read the three uses, and write one sentence for each.')
  ],
  challenge: B('شاهد فيديو من عشر دقائق، وارسم خريطته: سطر جديد مع كل إشارة انتقال، ونجمة عند كل The key thing. ثم اشرحه لشخص من الخريطة وحدها.', 'Watch a video of ten minutes, and draw its map: a new line for each move to a new part, and a star for each key thing. Then explain it to somebody only from the map.'),
  quiz: [
    Q(B("تسمع Let's move on to… ماذا تفعل؟", "You hear Let's move on to… What do you do?"), [B('أفتح سطراً جديداً لموضوع جديد', 'I start a new line for a new topic'), B('أغلق الفيديو لأن المتحدث انتهى من كلامه كله', 'I close the video, because the speaker is now finished'), B('أعيد الجملة السابقة', 'I play the last sentence again'), B('أكتب تعريفاً', 'I write a definition')], B('العبارة تقول إن جزءاً انتهى، وجزءاً آخر يبدأ.', 'The phrase says that one part is over and another one starts.')),
    Q(B("Let's say you have 100 orders… معناها:", "Let's say you have 100 orders… means:"), [B('تخيّل أن عندك 100 طلب', 'imagine that you have 100 orders'), B('قل بصوت عالٍ مئة مرة إن عندك طلبات', 'say out loud a hundred times that you have orders'), B('عندك 100 طلب فعلاً', 'you really have 100 orders'), B('اطلب 100 مرة', 'order 100 times')], B('مثال متخيَّل يساعد على الشرح، وليس خبراً حقيقياً.', 'It is an imagined example that helps to explain, and not real news.')),
    Q(B('___ it is slow, we still use it.', '___ it is slow, we still use it.'), ['Although', 'However', 'But', 'On the other hand'], B('كلمة although تربط نصفي الجملة في جملة واحدة.', 'although joins the two halves in one sentence.')),
    Q(B('It is fast. ___, it costs a lot.', 'It is fast. ___, it costs a lot.'), ['However', 'Although', 'Because', 'So that'], B('جملة جديدة بعد نقطة، وبعد الكلمة فاصلة: However.', 'A new sentence after a full stop, with a comma: However.')),
    Q(B('مرة تشغيل واحدة للـ workflow اسمها:', 'One run of a workflow is called:'), ['an execution', 'a credential of the workflow', 'an integration', 'a dataset'], B('نفتح execution لنرى ما حدث في كل خطوة منها.', 'We open an execution to see what happened in each step.')),
    Q(B('The backup runs ___ every night. Nobody starts it.', 'The backup runs ___ every night. Nobody starts it.'), ['by itself', 'by hisself', 'itself by', 'by themself all'], B('شيء واحد يعمل وحده بلا مساعدة: by itself.', 'One thing works alone, with no help: by itself.')),
    T(B('أكمل بكلمة واحدة: To sum ___ , we need fewer steps.', 'Complete with one word: To sum ___ , we need fewer steps.'), ['up'], B('العبارة To sum up تقول إن الخلاصة هي ما يلي.', 'To sum up tells you that the summary comes next.')),
    T(B('أكمل بكلمة واحدة: We fixed it ___ . Nobody helped us.', 'Complete with one word: We fixed it ___ . Nobody helped us.'), ['ourselves'], B('مع we نقول ourselves، والجمع ينتهي بـ selves.', 'With we it is ourselves. More than one ends in selves.')),
    O(B('رتّب الشرح:', 'Put the explanation in order:'), ["Today, we're going to talk about caching.", 'So, what is a cache?', "For example, let's say you open a page twice.", 'To sum up, a cache saves time.'], B('المقدمة أولاً، ثم التعريف، ثم المثال، ثم الخلاصة.', 'The start, a definition, an example, and then the summary.'))
  ]
};
