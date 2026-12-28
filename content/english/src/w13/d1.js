const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اختصارات الشات', 'Chat abbreviations'),
  goal: B('تفهم أشهر اختصارات العمل، وتكتب بها رسالة قصيرة، وتعرف متى تكتب الكلمات كاملة.', 'Understand the common abbreviations at work, use them in a short message, and know when to write the full words.'),
  learn: [
    L(B('اختصارات المعلومات', 'Abbreviations for information'),
      B('- **FYI** = for your information: للعلم فقط، ولا مطلوب منك.\n- **TL;DR** = too long; didn\'t read: الخلاصة في سطر.\n- **BTW** = by the way: بالمناسبة، لموضوع جانبي.\n\nFYI: the test server is down until 3 p.m.\n\nTL;DR توضع في **أول** رسالة طويلة، وبعدها التفاصيل لمن يريد.', "- **FYI** = for your information: you should know this, but you don't need to act.\n- **TL;DR** = too long; didn't read: the short version in one line.\n- **BTW** = by the way: for a small side topic.\n\nFYI: the test server is down until 3 p.m.\n\nTL;DR goes at the **start** of a long message. The details come after it, for the people who want them."),
      'TL;DR: the release moves to Monday. The reasons are below.',
      B('تريد من القارئ أن يفعل شيئاً؟ لا تكتب FYI. سيظن أن الرسالة للعلم فقط.', "Do you want the reader to do something? Do not write FYI. They will think that there is nothing to do.")),
    L(B('اختصارات الوقت', 'Abbreviations for time'),
      B("- **EOD** = end of day: قبل نهاية يوم العمل.\n- **ETA** = estimated time of arrival: متى تتوقع أن ينتهي؟\n- **OOO** = out of office: لست في العمل.\n- **TBD** = to be decided: لم يُحدَّد بعد.\n\n- What's the **ETA** for the fix? — About two hours.\n- I'm **OOO** tomorrow.\n- Time: 11 a.m. Place: **TBD**.", "- **EOD** = end of day: before the work day ends.\n- **ETA** = estimated time of arrival: when do you think it will be ready?\n- **OOO** = out of office: not at work.\n- **TBD** = to be decided: we do not know yet.\n\n- What's the **ETA** for the fix? — About two hours.\n- I'm **OOO** tomorrow.\n- Time: 11 a.m. Place: **TBD**."),
      "I'll send the report by EOD, Cairo time.",
      B('EOD عند من؟ فريقك في القاهرة وعميلك في لندن لهما نهايتان مختلفتان. اكتب الساعة والمدينة.', 'Whose EOD? Your team in Cairo and your client in London end the day at different times. Write the hour and the city.')),
    L(B('اختصارات الرأي', 'Abbreviations for opinions'),
      B("- **IMO** = in my opinion: في رأيي.\n- **AFAIK** = as far as I know: على حد علمي، ولست متأكداً تماماً.\n\n- **IMO**, the first design is easier to read.\n- **AFAIK**, nobody uses the old page.\n\nAFAIK مفيدة جداً: تقول للقارئ إن عليه أن يتأكد. إذا كنت متأكداً فلا تكتبها.", "- **IMO** = in my opinion.\n- **AFAIK** = as far as I know: I think so, but I am not fully sure.\n\n- **IMO**, the first design is easier to read.\n- **AFAIK**, nobody uses the old page.\n\nAFAIK is very useful: it tells the reader to check. If you are sure, do not write it."),
      'AFAIK, the key works until June. Sara can confirm.',
      B('IMHO فيها H من humble (متواضع)، وكثيرون يقرؤونها سخرية. IMO أأمن.', 'IMHO has an H for humble, and many people read it as a joke. IMO is safer.')),
    L(B('اختصارات المنتج', 'Abbreviations for products'),
      B("- **MVP** = minimum viable product: أصغر نسخة يستفيد منها مستخدم حقيقي.\n- **POC** = proof of concept: تجربة صغيرة تجيب عن سؤال: هل هذا ممكن؟\n- **SLA** = service-level agreement: وعد مكتوب للعميل، مثل 99.9% uptime.\n- **KPI** = key performance indicator: رقم يقيس النجاح، مثل عدد الطلبات في اليوم.\n\nPOC نجربها نحن، و MVP يستخدمها الناس.\n\n99.9% في شهر من 30 يوماً تعني توقفاً لا يزيد على 43 دقيقة تقريباً.", "- **MVP** = minimum viable product: the smallest version that is useful to a real user.\n- **POC** = proof of concept: a small test that answers one question: is this possible?\n- **SLA** = service-level agreement: a written promise to a client, like 99.9% uptime.\n- **KPI** = key performance indicator: a number that measures success, like orders per day.\n\nWe test a POC, and people use an MVP.\n\nIn a month of 30 days, 99.9% means about 43 minutes of downtime at most."),
      'The POC works. The MVP will have only search and booking.',
      B('نقول an MVP و an SLA لأن النطق يبدأ بصوت علة: em-vee-pee, ess-el-ay.', 'We say an MVP and an SLA, because the sound starts with a vowel: em-vee-pee, ess-el-ay.')),
    L(B('متى لا تختصر؟', 'When not to use them'),
      B("| شات الفريق | إيميل العميل |\n|---|---|\n| OOO tomorrow. | I will be out of the office tomorrow. |\n| ETA? | When do you expect it to be ready? |\n| FYI, it's fixed. | I'd like to let you know that it is fixed. |\n\nاكتب الكلمات كاملة:\n- مع عميل أو زميل جديد.\n- في الإيميلات الرسمية والتوثيق.\n- عندما يكون لاختصار شركتك معنى لا يعرفه غيركم.\n\nوفي التوثيق: الكلمات أولاً ثم الاختصار بين قوسين: service-level agreement (SLA).", "| Team chat | Email to a client |\n|---|---|\n| OOO tomorrow. | I will be out of the office tomorrow. |\n| ETA? | When do you expect it to be ready? |\n| FYI, it's fixed. | I'd like to let you know that it is fixed. |\n\nWrite the full words:\n- with a client or a new colleague.\n- in formal emails and in documentation.\n- when the abbreviation is known only inside your company.\n\nIn documentation, write the words first, and then the abbreviation: service-level agreement (SLA)."),
      'Our service-level agreement (SLA) promises 99.9% uptime.',
      B('ثلاثة اختصارات في جملة واحدة تجعلها لغزاً: FYI, AFAIK the ETA is TBD.', 'Three abbreviations in one sentence make a puzzle: FYI, AFAIK the ETA is TBD.'))
  ],
  practice: [
    P('اكتبها كاملة: FYI / EOD / AFAIK / TBD / ETA', 'Write the full words: FYI / EOD / AFAIK / TBD / ETA',
      'for your information / end of day / as far as I know / to be decided / estimated time of arrival', 'for your information / end of day / as far as I know / to be decided / estimated time of arrival'),
    P('أيّ اختصار يناسب؟ خبر لا مطلوب بعده / ملخص رسالة طويلة / رأيك / موعد لم يُحدَّد', 'Which abbreviation fits? news with nothing to do / the short version of a long message / your opinion / a time that nobody has chosen',
      'FYI / TL;DR / IMO / TBD', 'FYI / TL;DR / IMO / TBD'),
    P('حوّلها إلى إيميل لعميل: "OOO till Sun. ETA for the fix TBD."', 'Write this for a client: "OOO till Sun. ETA for the fix TBD."',
      'مثل: I will be out of the office until Sunday. We do not have a date for the fix yet. I will write to you on Sunday with more news.', 'Like: I will be out of the office until Sunday. We do not have a date for the fix yet. I will write to you on Sunday with more news.'),
    P('اكتب سطر TL;DR لهذا: The payment service was slow this morning. We found a query with no index. Omar added the index at 11. It is fast again.', 'Write a TL;DR for this: The payment service was slow this morning. We found a query with no index. Omar added the index at 11. It is fast again.',
      'مثل: TL;DR: payments were slow this morning, and this is fixed now.', 'Like: TL;DR: payments were slow this morning, and this is fixed now.'),
    P('POC أم MVP؟ ثلاثة أيام لنعرف هل تقرأ الأداة خط اليد / نسخة فيها الحجز فقط، يستخدمها 20 عميلاً.', 'POC or MVP? Three days to find out if a tool can read handwriting / a version with only booking, used by 20 clients.',
      'POC / MVP', 'POC / MVP'),
    P('احسب: كم دقيقة توقف تقريباً يسمح بها وعد 99% في شهر من 30 يوماً؟ وكيف تقولها بالإنجليزية؟', 'Work it out: about how many hours of downtime does 99% allow in a month of 30 days? How do you say it in English?',
      '1% من 720 ساعة = 7.2 ساعة، أي 432 دقيقة. 99% uptime allows about seven hours of downtime a month.', '1% of 720 hours = 7.2 hours. 99% uptime allows about seven hours of downtime a month.')
  ],
  code: [
    { u: B('خبر طويل في شات', 'Long news in a chat'), p: 'TL;DR: ___.\n\nWhat happened: ___\nWhat is next: ___\nETA: ___' },
    { u: B('غياب', 'Being away'), p: "I'm OOO on ___. For ___, please ask ___." }
  ],
  words: [
    W('FYI', 'للعلم', 'for your information', 'FYI: the office is closed on Thursday.'),
    W('TL;DR', 'الخلاصة', 'the short version of a long text', 'TL;DR: it works now.'),
    W('IMO', 'في رأيي', 'in my opinion', 'IMO, the blue button is better.'),
    W('EOD', 'نهاية يوم العمل', 'end of day', 'I will finish it by EOD.'),
    W('OOO', 'خارج العمل، في إجازة', 'out of office', 'Omar is OOO this week.'),
    W('AFAIK', 'على حد علمي', 'as far as I know', 'AFAIK, the API is free.'),
    W('TBD', 'لم يُحدَّد بعد', 'to be decided', 'The price is TBD.'),
    W('ETA', 'الوقت المتوقع للانتهاء', 'the time when you think something will be ready', "What's the ETA for the update?")
  ],
  drills: [
    FIX('FYI, please test the new form before noon.', ['Please test the new form before noon.', 'Could you test the new form before noon?', 'Could you please test the new form before noon?'], [B('هناك شيء مطلوب، و FYI تقول العكس. احذفها.', 'There is something to do, and FYI says the opposite. Take it away.')]),
    FIX('We need a SLA with 99.9% uptime.', ['We need an SLA with 99.9% uptime.'], [B('كيف تنطق حرف S وحده؟ يبدأ بصوت علة.', 'How do you say the letter S? It starts with a vowel sound.')]),
    WRITE('اسأل بالإنجليزية عن الوقت المتوقع للإصلاح. استخدم What\'s و ETA و fix.', "Ask when the fix will be ready. Use What's, ETA and fix.", ["What's the ETA for the fix?", 'What is the ETA for the fix?', "What's the ETA on the fix?", "What's the ETA of the fix?"],
      [B("What's the ثم الاختصار ثم for the fix.", "What's the, then the abbreviation, and then for the fix.")]),
    SAY("I'll send the report by the end of the day."),
    FREE('اكتب تحديثاً لفريقك في 3 جمل أو أكثر: يبدأ بـ TL;DR:، وفيه جملة عما حدث، وجملة فيها ETA أو by EOD. لا تكتب FYI.', 'Write news for your team in 3 sentences or more: start with TL;DR:, say what happened, and use ETA or by EOD in one sentence. Do not write FYI.',
      'TL;DR: payments are slow, and we are fixing it. A query has no index. The ETA for the fix is 2 p.m., Cairo time.',
      [SENT(3), RU('^tl;dr:', 'ابدأ بـ `TL;DR:`', 'start with `TL;DR:`'), RU('\\b(eta\\b|by eod\\b)', '`ETA` أو `by EOD`', '`ETA` or `by EOD`'), RU('\\bfyi\\b', 'بلا `FYI`', 'no `FYI`', { not: 1 })],
      ['Payments are slow. A query has no index. The ETA is 2 p.m.', 'TL;DR: payments are slow. A query has no index. We will fix it soon.'],
      [B('القالب الأول في قسم الكود مناسب.', 'The first pattern in the code section fits this.')])
  ],
  read: [
    R('Google developer style guide — Abbreviations', 'https://developers.google.com/style/abbreviations', 'اقرأ When to spell out a term. متى نكتب الكلمات كاملة؟', 'Read When to spell out a term. When do we write the full words?'),
    R('Atlassian — Minimum viable product', 'https://www.atlassian.com/agile/product-management/minimum-viable-product', 'اعمل skim، ثم اقرأ الفرق بين MVP و proof of concept.', 'Skim it, and then read the difference between an MVP and a proof of concept.'),
    R('Google SRE — Service level objectives', 'https://sre.google/sre-book/service-level-objectives/', 'نص متقدم. اقرأ قسم Agreements فقط.', 'An advanced text. Read only the part Agreements.')
  ],
  challenge: B('ابحث عن قائمة اختصارات في مشروع أو شركة تعرفها. إن لم تجد فاكتب أنت قائمة من عشرة، لكل واحد معناه وجملة.', 'Look for a list of abbreviations in a project or company that you know. If there is none, write a list of ten, each with its meaning and a sentence.'),
  quiz: [
    Q(B('لا تريد من القارئ أن يفعل شيئاً. تبدأ بـ:', 'You do not need the reader to do anything. You start with:'), ['FYI', 'ETA', 'TBD', 'OOO'], B('for your information: للعلم فقط، بلا طلب.', 'for your information: they should know it, and there is no request.')),
    Q(B('Place: TBD. المعنى:', 'Place: TBD. It means:'), [B('لم يُحدَّد المكان بعد', 'nobody has chosen the place yet'), B('المكان هو الغرفة التي كنا فيها أمس', 'the place is the room that we used yesterday'), B('المكان سري', 'the place is a secret'), B('لا مكان في الغرفة', 'the room is full')], B('to be decided: سيُقرَّر لاحقاً وسنخبركم به.', 'to be decided: somebody will choose it later.')),
    Q(B('لست متأكداً تماماً من المعلومة. تكتب:', 'You are not fully sure about a fact. You write:'), ['AFAIK, it is free.', 'It is free, 100% sure, no doubt at all.', 'EOD, it is free.', 'OOO, it is free.'], B('as far as I know تنبه القارئ إلى أن يتأكد.', 'as far as I know tells the reader that they should check.')),
    Q(B('أين تضع سطر TL;DR؟', 'Where do you put the TL;DR line?'), [B('في أول الرسالة', 'at the start'), B('بعد كل التفاصيل والأسباب والأرقام', 'after all the details, reasons and numbers'), B('في رسالة خاصة', 'in a private message'), B('في اسم القناة', 'in the name of the channel')], B('المشغول يقرأ أول سطر ويعرف الخلاصة، والباقي اختياري.', 'A busy person reads the first line and knows the main point.')),
    Q(B('الجملة المناسبة لعميل جديد:', 'Which sentence fits a new client?'), ['I will be out of the office tomorrow.', 'OOO tmrw, ping me l8r if u need smth.', 'FYI OOO.', 'TBD.'], B('مع عميل جديد نكتب الكلمات كاملة، فقد لا يعرف الاختصار.', 'With a new client we write the full words, as they may not know the abbreviation.')),
    Q(B('تجربة صغيرة لتعرف هل الفكرة ممكنة تقنياً:', 'A small test to find out if an idea is possible:'), ['POC', 'SLA', 'KPI', 'EOD'], B('proof of concept: دليل على أن الفكرة ممكنة.', 'proof of concept: it shows that the idea can work.')),
    T(B('أكمل باختصار: ___, the old design was easier to read. (رأيك أنت)', 'Complete with an abbreviation: ___, the old design was easier to read. (your opinion)'), ['IMO', 'IMHO'], B('in my opinion تجعل الجملة رأياً، لا حقيقة.', 'in my opinion shows that this is an opinion and not a fact.')),
    T(B('أكمل بـ a أو an: We are building ___ MVP.', 'Complete with a or an: We are building ___ MVP.'), ['an'], B('ننطق الحرف M هكذا: em، ويبدأ بصوت علة، فنقول an.', 'We say M as em, and it starts with a vowel sound: an.')),
    O(B('رتّب رسالة الفريق:', 'Put the team message in order:'), ['TL;DR: the export is broken, and we are on it.', 'It stopped after the update this morning.', 'ETA for the fix: 3 p.m., Cairo time.'], B('الخلاصة أولاً، ثم ما حدث، ثم الوقت المتوقع.', 'The short version, what happened, and then the time.'))
  ]
};
