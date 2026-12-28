const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT } = require('../lib');
module.exports = {
  title: B('اشرح لأيّ شخص', 'Explain it to anyone'),
  goal: B('تشرح المشروع نفسه لمن لا يعرف التقنية ولمن يعرفها، وتستعمل تشبيهاً صادقاً، وتتكلم عن الصور وتعديلها.', 'Explain the same project to a non-technical person and to a technical one, use an honest comparison, and talk about images and how you change them.'),
  learn: [
    L(B('شرحان لمشروع واحد', 'Two ways to explain one project'),
      B("**لصاحب متجر** (المشكلة والفائدة):\nWhen a customer orders at night, your store knows at once. Nobody has to copy anything. It saves about an hour a day.\n\n**لمبرمج** (البناء والقرارات):\nThe shop sends a webhook to n8n. The flow checks the data, saves the order in Postgres, and posts to WhatsApp. If a call fails, it retries three times.\n\nكيف تعرف أيّهما؟ اسأل:\n- **How technical should I go?**\n- **Are you familiar with** APIs?\n\nالبساطة ليست أقل ذكاء. إنها أصعب.", "**To the owner of a shop** (the problem and the benefit):\nWhen a customer orders at night, your store knows at once. Nobody has to copy anything. It saves about an hour a day.\n\n**To a developer** (how it is built, and why):\nThe shop sends a webhook to n8n. The flow checks the data, saves the order in Postgres, and posts to WhatsApp. If a call fails, it retries three times.\n\nWhich one do they need? Ask:\n- **How technical should I go?**\n- **Are you familiar with** APIs?\n\nSimple is not less clever. It is harder."),
      'How technical should I go? Are you familiar with APIs?',
      B('كلمة لا يعرفها واحد في القاعة توقف الجميع. فسّرها في جملة، أو احذفها.', 'One word that people do not know stops them all. Explain it in a sentence, or take it out.')),
    L(B('شبّهها بشيء يعرفونه', 'Compare it with something they know'),
      B("- **A webhook is like** a doorbell: you don't open the door every minute to check. It rings when somebody comes.\n- **An API is like** a waiter: you order from the menu, and the waiter brings the food. You never enter the kitchen.\n- **A backup is like** a spare key.\n- **Think of** the database **as** a big, tidy cupboard.\n\nثم قل أين يتوقف التشبيه: But unlike a doorbell, it also tells you **who** is there.\n\n**like** + اسم، و **think of … as …** تعبير ثابت.", "- **A webhook is like** a doorbell: you don't open the door every minute to check. It rings when somebody comes.\n- **An API is like** a waiter: you order from the menu, and the waiter brings the food. You never enter the kitchen.\n- **A backup is like** a spare key.\n- **Think of** the database **as** a big, tidy cupboard.\n\nThen say where the comparison stops: But unlike a doorbell, it also tells you **who** is there.\n\nUse **like** and a noun, and the fixed phrase **think of … as …**."),
      'Think of an API as a waiter in a restaurant.',
      B('✗ A webhook is as a doorbell. ✓ is like a doorbell.', '✗ A webhook is as a doorbell. ✓ is like a doorbell.')),
    L(B('قلها بطريقة أخرى', 'Say it in another way'),
      B("رأيت وجوهاً لا تفهم؟ لا تعد الجملة نفسها أعلى صوتاً.\n- **In other words**, nobody copies orders by hand.\n- **What this means for you is** fewer mistakes.\n- **For example**, last night an order came at 2 a.m.\n- **Basically**, it does your morning work at night.\n\nثم تأكد بلا إحراج:\n- ✗ Do you understand?\n- ✓ Does that make sense?\n- ✓ Should I go over that again?\n\nالسؤال الأول يضع المشكلة عندهم، والآخران يضعانها عند شرحك.", "Do people look lost? Do not say the same sentence again, only louder.\n- **In other words**, nobody copies orders by hand.\n- **What this means for you is** fewer mistakes.\n- **For example**, last night an order came at 2 a.m.\n- **Basically**, it does your morning work at night.\n\nThen check in a kind way:\n- ✗ Do you understand?\n- ✓ Does that make sense?\n- ✓ Should I go over that again?\n\nThe first one puts the problem on them. The other two put it on your explanation."),
      'In other words, nobody copies orders by hand.',
      B('Basically مرة أو مرتين. في كل جملة تصبح ضجيجاً.', 'Use Basically once or twice. In every sentence, it becomes noise.')),
    L(B('تكلم عن الصور', 'Talk about images'),
      B("قد يصنع مشروعك صوراً، أو تطلبها من مصمم:\n- **resize** the image to 800 by 600 pixels. (كلها، أصغر أو أكبر)\n- **crop** the edges. (اقطع جزءاً)\n- **rotate** it 90 degrees.\n- Put the logo **on top** as **an overlay**.\n- **pixel**: أصغر نقطة في الصورة.\n- **RGB**: أحمر وأخضر وأزرق، كل واحد من 0 إلى 255.\n- **coordinates (x, y)**: مكان النقطة. على الشاشة تبدأ (0, 0) في أعلى اليسار، و y تزيد إلى الأسفل.\n\nنكتب 800×600 ونقول eight hundred by six hundred: العرض أولاً، ثم الارتفاع.", "Your project may make images, or you may ask a designer for them:\n- **resize** the image to 800 by 600 pixels. (all of it, smaller or bigger)\n- **crop** the edges. (cut a part away)\n- **rotate** it 90 degrees.\n- Put the logo **on top** as **an overlay**.\n- **pixel**: the smallest point of an image.\n- **RGB**: red, green and blue, each one from 0 to 255.\n- **coordinates (x, y)**: the place of a point. On a screen, (0, 0) is at the top left, and y grows as you go down.\n\nWe write 800×600 and say eight hundred by six hundred: first the width, and then the height."),
      'Resize the image to 800 by 600 pixels, and crop the edges.',
      B('resize إلى عرض وارتفاع بنسبة أخرى يشوّه الوجه. قصّ أولاً، ثم غيّر الحجم.', 'If you resize to a different shape, faces look strange. Crop first, and then resize.')),
    L(B('جملة، ودقيقة، وخمس دقائق', 'One sentence, one minute, five minutes'),
      B("جهّز ثلاثة أحجام لمشروعك:\n\n**جملة**: I build tools that move orders from your website to your store by themselves.\n\n**دقيقة**: الجملة، ثم المشكلة، ثم مثال، ثم النتيجة.\n\n**خمس دقائق**: العرض العملي.\n\nوالقالب للجملة: I help ___ (من) to ___ (ماذا) so that ___ (النتيجة).\n\nI help small shops to handle orders so that nobody works at night.\n\nقلها لشخص خارج المجال. إن أعادها لك صحيحة، فهي جاهزة.", "Prepare your project in three sizes:\n\n**One sentence**: I build tools that move orders from your website to your store by themselves.\n\n**One minute**: the sentence, the problem, an example, the result.\n\n**Five minutes**: the demo.\n\nA shape for the sentence: I help ___ (who) to ___ (what) so that ___ (the result).\n\nI help small shops to handle orders so that nobody works at night.\n\nSay it to somebody from another field. If they can say it back to you, it is ready."),
      'I help small shops to handle orders so that nobody works at night.',
      B('✗ I do solutions for digital things. لا يعرف أحد ماذا تعمل.', '✗ I do solutions for digital things. Nobody knows what you do.'))
  ],
  practice: [
    P('اشرح لجدتك ثم لمبرمج: a password manager. جملتان لكل واحد.', 'Explain a password manager to your grandmother, and then to a developer. Two sentences each.',
      'مثل: It is like a safe for your keys. You remember one key, and it remembers the others. / It keeps your passwords encrypted behind one main password. It fills them in only on the right site.', 'Like: It is like a safe for your keys. You remember one key, and it remembers the others. / It keeps your passwords encrypted behind one main password. It fills them in only on the right site.'),
    P('أكمل تشبيهاً، واذكر أين يتوقف: A queue is like … / A cache is like …', 'Complete the comparison, and say where it stops: A queue is like … / A cache is like …',
      'مثل: A queue is like a line in a bank: the first one in is the first one out. / A cache is like notes on your desk: fast, but they can be old.', 'Like: A queue is like a line in a bank: the first one in is the first one out. / A cache is like notes on your desk: fast, but they can be old.'),
    P('قلها بلا مصطلحات: The API returned a 500, so the workflow retried.', 'Say it with no technical words: The API returned a 500, so the workflow retried.',
      'مثل: The other system had a problem for a moment, so our tool tried again.', 'Like: The other system had a problem for a moment, so our tool tried again.'),
    P('اكتب جملتك: I help ___ to ___ so that ___ .', 'Write your own sentence: I help ___ to ___ so that ___ .',
      'فيها ناس، وعمل، ونتيجة. وليس فيها اسم أداة.', 'It has people, work and a result. It has no name of a tool.'),
    P('resize أم crop أم rotate: الصورة نائمة على جنبها / فيها شخص غريب عند الحافة / حجمها 8 ميغابايت', 'resize, crop or rotate: the photo lies on its side / there is a stranger at the edge / it is 8 MB and too big',
      'rotate / crop / resize', 'rotate / crop / resize'),
    P('سجّل شرح الدقيقة الواحدة مرتين: لصاحب متجر، ثم لمبرمج. ما الكلمات التي تغيّرت؟', 'Record your one-minute explanation two times: for the owner of a shop, and for a developer. Which words changed?',
      'في الأول فائدة وقصة، وفي الثاني أدوات وأسباب.', 'The first one has a benefit and a story. The second one has tools and reasons.')
  ],
  code: [
    { u: B('شرح مشروع في دقيقة', 'A project in one minute'), p: 'I help ___ to ___ so that ___ .\nToday, ___ . (the problem)\nIt is like ___ . But unlike ___ , it ___ .\nFor example, ___ .\nDoes that make sense?' }
  ],
  words: [
    W('in other words', 'بعبارة أخرى', 'to say the same idea more simply', 'In other words, it is faster.'),
    W('pixel', 'بكسل', 'the smallest point of an image', 'The icon is 32 pixels wide.'),
    W('resize', 'يغيّر الحجم', 'to make an image bigger or smaller', 'Resize the photo before you upload it.'),
    W('crop', 'يقصّ الأطراف', 'to cut away the edges of an image', 'Crop the photo around the face.'),
    W('rotate', 'يدير، يدوّر', 'to turn around a point', 'Rotate the page to the left.'),
    W('RGB', 'أحمر وأخضر وأزرق', 'a colour made of red, green and blue', 'In RGB, white is 255, 255, 255.'),
    W('coordinate', 'إحداثي', 'a number that gives the place of a point', 'The coordinates of the button are 40 and 120.'),
    W('overlay', 'طبقة فوق الصورة', 'something on top of an image or a page', 'The logo is an overlay on the photo.')
  ],
  drills: [
    SAY('Think of an API as a waiter in a restaurant.'),
    FIX('A webhook is as a doorbell.', ['A webhook is like a doorbell.'], [B('كلمة واحدة للتشبيه قبل الاسم.', 'One word is wrong. Which word do we use before a noun to compare?')]),
    FIX('Resize the image to 800 on 600 pixels.', ['Resize the image to 800 by 600 pixels.', 'Resize the image to 800 x 600 pixels.'], [B('كيف نقول علامة × بين رقمين؟', 'How do we say the × between two sizes?')]),
    WRITE('أعد الفكرة ببساطة: لا أحد ينسخ الطلبات بيده. ابدأ بـ In other words.', 'Say the idea in a simple way: the tool copies the orders, and people do not. Start with In other words, nobody, and use by hand.', ['In other words, nobody copies orders by hand.', 'In other words, nobody copies the orders by hand.', 'In other words, nobody has to copy orders by hand.', 'In other words, nobody has to copy the orders by hand.', 'In other words, nobody needs to copy the orders by hand.', 'In other words, nobody needs to copy orders by hand.'],
      [B('nobody مفرد، فالفعل يأخذ s.', 'nobody takes a verb with s.')]),
    FREE('اشرح الـ webhook لصاحب متجر لا يعرف التقنية، في جملتين أو أكثر. استعمل تشبيهاً، ولا تستعمل API ولا server ولا HTTP.', 'Explain a webhook to the owner of a shop who is not technical, in two sentences or more. Use a comparison, and do not use the words API, server or HTTP.',
      "It's like a doorbell for your shop. When a customer orders, it rings in your store at once.",
      [RU('\\b(like|think of)\\b', 'تشبيه بـ like أو think of', 'a comparison with like or think of'), RU('\\b(when|as soon as|every time)\\b', 'متى يحدث ذلك: when', 'when it happens'), SENT(2), RU('\\b(api|server|http|json|endpoint)\\b', 'بلا مصطلحات تقنية', 'no technical words', { not: 1 })],
      ['A webhook sends an HTTP request to your server when there is an event.', "It's like a doorbell."],
      [B('ما الشيء في بيتك الذي يخبرك أن أحداً وصل؟', 'What in your home tells you that somebody is there?')])
  ],
  read: [
    R('Cambridge Grammar — As or like?', 'https://dictionary.cambridge.org/grammar/british-grammar/as-or-like', 'الفرق بين like a teacher و as a teacher.', 'The difference between like a teacher and as a teacher.'),
    R('xkcd — Simple Writer', 'https://xkcd.com/simplewriter/', 'اكتب شرحك في المربع. يلوّن كل كلمة ليست من أكثر ألف كلمة شيوعاً. لا تكتب فيه أسراراً.', 'Type your explanation in the box. It colours each word that is not one of the thousand most common. Do not type secrets.'),
    R('MDN — Pixel', 'https://developer.mozilla.org/en-US/docs/Glossary/Pixel', 'تعريف قصير. اقرأ الجملة الأولى بصوتك، ثم قلها ببساطة.', 'A short definition. Read the first sentence out loud, and then say it in a simple way.')
  ],
  challenge: B('اشرح مشروعك لثلاثة أشخاص: طفل، وصاحب عمل، ومبرمج. اطلب من كل واحد أن يعيد الفكرة بكلماته. أين اختلف ما قاله عما قصدته؟ أصلح ذلك المكان.', 'Explain your project to three people: a child, the owner of a business, and a developer. Ask each one to say it back in their own words. Where is it different from what you meant? Repair that place.'),
  quiz: [
    Q(B('أول سؤال قبل أن تشرح لشخص جديد:', 'A good question before you explain to a new person:'), ['How technical should I go?', 'Do you know anything about computers at all?', 'Why are you here?', 'Is it OK if I read my slides?'], B('يخبرك بالمستوى المناسب، ولا يحرج أحداً منهم.', 'It tells you the right level, and nobody feels bad.')),
    Q(B('An API is ___ a waiter.', 'An API is ___ a waiter.'), ['like', 'as', 'same', 'similar'], B('مع like يأتي الاسم مباشرة. أما similar فتحتاج إلى to.', 'like goes right before a noun. similar needs to.')),
    Q(B('الوجوه أمامك لا تفهم. تقول:', 'The people in front of you look lost. You say:'), ['In other words, nobody copies orders by hand.', 'The same sentence again, but louder and slower.', 'It is easy!', 'Never mind.'], B('كلمات أخرى وأبسط تساعد، والصوت العالي لا يساعد.', 'Other, simpler words help. A louder voice does not.')),
    Q(B('أيّ سؤال لطيف للتأكد؟', 'Which check is the kindest?'), ['Does that make sense?', 'Did you not understand me?', 'Are you following or not?', 'You understand, right?!'], B('تسأل عن وضوح شرحك أنت، لا عن ذكاء السامع.', 'It asks about your explanation, and not about how clever they are.')),
    Q(B('تريد إزالة شخص عند حافة الصورة:', 'You want to remove a stranger at the edge of the photo:'), ['crop it', 'resize it', 'rotate it', 'add an overlay of a bigger size'], B('crop تقطع الأطراف، و resize تغيّر حجم الصورة كلها.', 'crop cuts the edges, and resize changes the full image.')),
    Q(B('النقطة (0, 0) على الشاشة تكون:', 'On a screen, the point (0, 0) is:'), ['at the top left', 'at the bottom right', 'in the middle of the screen', 'outside the screen'], B('في الشاشات نبدأ من أعلى اليسار، و y تزيد للأسفل.', 'Screens start at the top left, and y grows as you go down.')),
    T(B('أكمل بكلمة واحدة: Think of the database ___ a big cupboard.', 'Complete with one word: Think of the database ___ a big cupboard.'), ['as'], B('التعبير ثابت: نقول think of شيء، ثم as شيء آخر.', 'It is a fixed phrase: think of one thing as another.')),
    T(B('أكمل بكلمة واحدة: The image is 800 ___ 600 pixels.', 'Complete with one word: The image is 800 ___ 600 pixels.'), ['by', 'x'], B('نكتب علامة × بين العرض والارتفاع، ونقرؤها by.', 'We write × between the width and the height, and say by.')),
    O(B('رتّب الشرح:', 'Put the explanation in order:'), ['I help small shops to handle orders.', 'Today, people copy them by hand.', "It's like a doorbell for your store.", 'Does that make sense?'], B('الجملة الواحدة، ثم المشكلة، ثم التشبيه، ثم التأكد.', 'The one sentence, the problem, the comparison, and the check.'))
  ]
};
