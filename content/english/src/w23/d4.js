const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, HEAR, RU, SENT } = require('../lib');
module.exports = {
  title: B('قهوة وغداء مع الزملاء', 'Coffee and lunch with colleagues'),
  goal: B('تدعو زميلاً وتقبل دعوة أو ترفضها بلطف، وتطلب قهوة، وتتكلم عن الطعام والعادات، وتشكر من استضافك.', 'Invite a colleague, say yes or no kindly to an invitation, order a coffee, talk about food and habits, and thank a person who invited you.'),
  learn: [
    L(B('ادعُ شخصاً', 'Invite somebody'),
      B("من الخفيف إلى الرسمي:\n- **Fancy a coffee?** (بريطانيا، بين أصدقاء)\n- **Do you want to grab** lunch?\n- **Are you free for** lunch on Thursday?\n- **Would you like to join us for** dinner?\n- **We'd be delighted if you could come.** (رسمي)\n\nأضف دائماً: **أين ومتى**، ومخرجاً سهلاً:\n**We're having lunch at the café next door at one. No pressure if you're busy!**\n\nوفي المكتب نقول **grab a coffee**: نشرب قهوة بسرعة.", "From light to formal:\n- **Fancy a coffee?** (UK, between friends)\n- **Do you want to grab** lunch?\n- **Are you free for** lunch on Thursday?\n- **Would you like to join us for** dinner?\n- **We'd be delighted if you could come.** (formal)\n\nAlways add **where and when**, and an easy way to say no:\n**We're having lunch at the café next door at one. No pressure if you're busy!**\n\nAt work we say **grab a coffee**: have one quickly."),
      'Are you free for lunch on Thursday?',
      B('✗ Do you like to have lunch with us today? ✓ Would you like to have lunch with us today?', '✗ Do you like to have lunch with us today? ✓ Would you like to have lunch with us today?')),
    L(B('اقبل أو ارفض', 'Say yes or no'),
      B("**نعم**:\n- **I'd love to, thanks!**\n- **Sounds good. What time?**\n- **Count me in.**\n\n**لا**: شكر + سبب قصير + بديل:\n- **I'd love to, but** I have a call at one. **Maybe next week?**\n- **Thanks for asking, but I can't make it.**\n- **I'll take a rain check.** (مرة أخرى إن شاء الله)\n\nالسبب لا يحتاج تفصيلاً: **I already have plans.**\n\nصائم؟ **I'm fasting this month, but I'd be happy to sit with you.** جملة عادية تماماً، والناس يقدّرونها.", "**Yes**:\n- **I'd love to, thanks!**\n- **Sounds good. What time?**\n- **Count me in.**\n\n**No**: thanks, a short reason, and another idea:\n- **I'd love to, but** I have a call at one. **Maybe next week?**\n- **Thanks for asking, but I can't make it.**\n- **I'll take a rain check.** (another time)\n\nThe reason does not need details: **I already have plans.**\n\nAre you fasting? **I'm fasting this month, but I'd be happy to sit with you.** It is a normal thing to say, and people respect it."),
      "I'd love to, but I have a call at one. Maybe next week?",
      B('✗ No, I don’t want. ✓ Thanks for asking, but I can’t make it.', '✗ No, I don’t want. ✓ Thanks for asking, but I can’t make it.')),
    L(B('في المقهى', 'At the café'),
      B("- **Can I get** a coffee with milk, please? / **I'll have** a tea.\n- Small, medium or large? / **Medium, please.**\n- **For here or to go?** (أمريكا) / **Eat in or takeaway?** (بريطانيا)\n- **With no sugar, please.** / **Is there any** milk with no lactose?\n- Anything else? / **That's all, thanks.**\n- **Keep the change.** (احتفظ بالباقي)\n\nتطلب لزميلك:\n- **What can I get you?**\n- **It's my treat.** (على حسابي) / **I'll get the next one.**\n\nو a coffee كوب واحد، مع أن coffee لا تُعد: **two coffees, please**. هذا صحيح في المقهى.", "- **Can I get** a coffee with milk, please? / **I'll have** a tea.\n- Small, medium or large? / **Medium, please.**\n- **For here or to go?** (US) / **Eat in or takeaway?** (UK)\n- **With no sugar, please.** / **Is there any** milk with no lactose?\n- Anything else? / **That's all, thanks.**\n- **Keep the change.** (you do not want the coins back)\n\nYou order for a colleague:\n- **What can I get you?**\n- **It's my treat.** (I pay) / **I'll get the next one.**\n\na coffee is one cup, but we do not count coffee in general. In a café **two coffees, please** is right."),
      'Can I get two coffees to go, please?',
      B('✗ Give me one coffee. ✓ Can I get a coffee, please?', '✗ Give me one coffee. ✓ Can I get a coffee, please?')),
    L(B('صف طعاماً من بلدك', 'Describe food from your country'),
      B("زميلك لا يعرف الكبسة أو الكشري. ثلاث جمل:\n1. **It's a** rice **dish with** meat and spices.\n2. **It's made with** …, and **it tastes** a bit **spicy**.\n3. **We usually eat it** on Fridays with the family.\n\nالطعم: **sweet** حلو، **salty** مالح، **sour** حامض، **bitter** مر، **spicy** حار.\n\n**hot** لها معنيان: ساخن أو حار بالفلفل. قل spicy حتى لا يختلط.\n\nوبعد taste و smell و look صفة: It **tastes good**، لا well.\n\n**You should try it!**", "Your colleague does not know kabsa or koshari. Use three sentences:\n1. **It's a** rice **dish with** meat and spices.\n2. **It's made with** …, and **it tastes** a bit **spicy**.\n3. **We usually eat it** on Fridays with the family.\n\nThe taste: **sweet** like sugar, **salty** like the sea, **sour** like a lemon, **bitter** like strong coffee, **spicy** like pepper.\n\n**hot** has two meanings: high temperature, or a lot of pepper. Say spicy, so that nobody is confused.\n\nAfter taste, smell and look we use an adjective: It **tastes good**, and not well.\n\n**You should try it!**"),
      "It's a rice dish with meat, and it tastes a bit spicy.",
      B('✗ It tastes well. ✓ It tastes good.', '✗ It tastes well. ✓ It tastes good.')),
    L(B('في بيت زميل، والشكر بعده', "At a colleague's home, and thanks after it"),
      B("- **Thank you for having me.** (عند الوصول أو المغادرة)\n- **I brought you a little something.** (هدية صغيرة)\n- **Should I take my shoes off?**\n- **This is delicious! Could I have the recipe?**\n- **I'm full, thank you. It was lovely.** (لا أريد المزيد)\n- **It's getting late. I should get going.**\n\nفي اليوم التالي:\n**Thanks again for last night. The food was delicious, and it was great to meet your family.**\n\nالعادات تختلف. حين لا تعرف، اسأل: **Is it OK if** I …?", "- **Thank you for having me.** (when you arrive or leave)\n- **I brought you a little something.** (a small gift)\n- **Should I take my shoes off?**\n- **This is delicious! Could I have the recipe?**\n- **I'm full, thank you. It was lovely.** (no more food)\n- **It's getting late. I should get going.**\n\nThe next day:\n**Thanks again for last night. The food was delicious, and it was great to meet your family.**\n\nHabits are different from place to place. When you do not know, ask: **Is it OK if** I …?"),
      'Thank you for having me. The food was delicious.',
      B('✗ very delicious ✓ delicious / absolutely delicious. الكلمة قوية وحدها.', '✗ very delicious ✓ delicious / absolutely delicious. The word is strong alone.'))
  ],
  practice: [
    P('ادعُ زميلاً إلى قهوة، ثم مديراً إلى غداء الفريق. جملتان مختلفتان، فيهما الوقت والمكان.', 'Invite a colleague for coffee, and then a manager to the team lunch: two different sentences with the time and place.',
      'مثل: Do you want to grab a coffee at three? / Would you like to join us for lunch at the café next door on Thursday?', 'Like: Do you want to grab a coffee at three? / Would you like to join us for lunch at the café next door on Thursday?'),
    P('ارفض هذه الدعوة بلطف: Are you free for dinner on Friday?', 'Say no kindly: Are you free for dinner on Friday?',
      'شكر + سبب قصير + بديل: I’d love to, but I already have plans. Maybe next week?', 'Thanks, a short reason and another idea: I’d love to, but I already have plans. Maybe next week?'),
    P('اطلب في المقهى لثلاثة: قهوة بلا سكر، وشاي، وماء. للأخذ معك.', 'Order for three at a café: a coffee with no sugar, a tea and a water. You will take them with you.',
      'Can I get a coffee with no sugar, a tea and a water, please? To go.', 'Can I get a coffee with no sugar, a tea and a water, please? To go.'),
    P('صف طبقاً من بلدك لزميل أجنبي في ثلاث جمل.', 'Describe a dish from your country to a foreign colleague in three sentences.',
      'ما هو، وممَّ يُصنع وكيف طعمه، ومتى تأكلونه.', 'What it is, what is in it and how it tastes, and when you eat it.'),
    P('would like أم like؟ ___ you ___ a coffee now? / ___ you ___ coffee in general?', 'would like or like? ___ you ___ a coffee now? / ___ you ___ coffee in general?',
      'Would you like / Do you like', 'Would you like / Do you like'),
    P('كنت أمس في بيت زميلك Tom. اكتب له رسالة شكر من جملتين.', 'Yesterday you were at the home of your colleague Tom. Write a thank-you message of two sentences.',
      'مثل: Thanks again for last night. The food was delicious, and it was great to meet your family.', 'Like: Thanks again for last night. The food was delicious, and it was great to meet your family.')
  ],
  code: [
    { u: B('دعوة', 'An invitation'), p: "Hi ___ , a few of us are having ___ at ___ (place) on ___ at ___ .\nWould you like to join us? No pressure if you're busy!" },
    { u: B('رفض لطيف', 'A kind no'), p: "Thanks for asking! I'd love to, but ___ . Maybe ___ ?" }
  ],
  words: [
    W('grab', 'يأخذ أو يأكل بسرعة', 'to get something to eat or drink quickly', "Let's grab a coffee."),
    W('treat', 'شيء تدفعه لغيرك', 'something nice that you pay for', "Lunch is my treat."),
    W('to go', 'للأخذ معك', 'to take with you, not to eat here', 'Two coffees to go, please.'),
    W('spicy', 'حار بالفلفل', 'with a lot of pepper', 'Is this dish spicy?'),
    W('dish', 'طبق طعام', 'one kind of food', 'Kabsa is a rice dish.'),
    W('delicious', 'لذيذ جداً', 'with a very good taste', 'The food was delicious.'),
    W('recipe', 'وصفة طعام', 'how to make a dish', 'Could I have the recipe?'),
    W('vegetarian', 'لا يأكل اللحم', 'a person who does not eat meat', 'Two of us are vegetarian.')
  ],
  drills: [
    SAY("I'd love to, but I have a call at one."),
    HEAR('اضغط **استمع**. زميلة تدعوك. اكتب: إلى ماذا، وفي أيّ يوم، وفي أيّ ساعة.', 'Press **Listen**. A colleague invites you. Write what it is, the day and the hour.',
      'Hi! We are having a team lunch on Wednesday at half past twelve. Would you like to join us?',
      'team lunch, Wednesday, 12:30',
      [RU('\\blunch\\b', 'إلى ماذا', 'what it is'), RU('\\bwednesday\\b', 'اليوم', 'the day'), RU('\\b12[:. ]?30\\b|\\bhalf past (12|twelve)\\b|\\btwelve[ -]thirty\\b', 'الساعة', 'the hour')],
      ['dinner, Wednesday, 12:30', 'lunch, Wednesday, 11:30'],
      [B('half past twelve: بعد الثانية عشرة بنصف ساعة.', 'half past twelve is thirty minutes after twelve.')]),
    FIX('Do you like to join us for lunch today?', ['Would you like to join us for lunch today?'], [B('دعوة الآن، لا سؤال عن العادة.', 'It is an invitation for now, and not a question about habits.')]),
    FIX('This soup tastes well.', ['This soup tastes good.', 'The soup tastes good.'], [B('بعد taste صفة.', 'After taste comes an adjective.')]),
    FREE('زميلك يدعوك إلى الغداء اليوم الساعة الواحدة، وعندك مكالمة. ارفض بلطف: شكر أو رغبة، وسبب، وبديل بصيغة سؤال.', 'A colleague invites you to lunch today at one, but you have a call. Say no kindly: thanks, a reason, and another idea as a question.',
      "Thanks for asking! I'd love to, but I have a call at one. Maybe tomorrow?",
      [RU("\\b(thanks|thank you|love to|like to|sounds (good|great|nice))\\b", 'شكر أو رغبة', 'thanks, or that you would like to'), RU('\\bbut\\b', 'but قبل السبب', 'but before the reason'), RU('\\b(call|meeting|busy|plans)\\b', 'سبب قصير', 'a short reason'), RU('\\b(maybe|how about|what about|next|tomorrow|another|are you free)\\b[^?]*\\?', 'بديل بصيغة سؤال', 'another idea, as a question')],
      ["No, I don't want.", 'I have a call at one.'],
      [B("ابدأ بـ I'd love to, but …", "Start with I'd love to, but …")])
  ],
  read: [
    R('Cambridge Grammar — Invitations', 'https://dictionary.cambridge.org/grammar/british-grammar/invitations', 'اقرأ الدعوة، ثم Accept و Reject.', 'Read how to invite, and then Accept and Reject.'),
    R('Cambridge Grammar — Would like', 'https://dictionary.cambridge.org/grammar/british-grammar/would-like', 'الفرق بين الطلب الآن والعادة.', 'The difference between a request now and a habit.'),
    R('BBC Learning English — 6 Minute English', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', 'ابحث عن حلقة عن الطعام، واستمع مرتين.', 'Look for an episode about food, and listen twice.')
  ],
  challenge: B('اكتب دليلاً صغيراً لزميل أجنبي يزور مدينتك ليومين: ثلاثة أطباق يجربها مع وصف كل واحد، وعادتان في الطعام يحسن أن يعرفهما، ودعوة إلى الغداء في آخر الدليل.', 'Write a small guide for a foreign colleague who visits your city for two days: three dishes to try, each with a description, two food habits that are good to know, and an invitation to lunch at the end.'),
  quiz: [
    Q(B('دعوة الآن:', 'An invitation for now:'), ['Would you like a coffee?', 'Do you like coffee?', 'Did you like coffee?', 'Are you like coffee?'], B('Would you like للعرض، و Do you like تسأل عن الذوق.', 'Would you like is an offer. Do you like asks what you enjoy.')),
    Q(B('رفض لطيف:', 'A kind no:'), ["I'd love to, but I have a call. Maybe tomorrow?", "No, I don't want.", 'I am busy.', 'Not with you.'], B('فيه رغبة، وسبب قصير، وبديل يُبقي الباب مفتوحاً.', 'It has interest, a short reason, and another idea.')),
    Q(B("It's my treat. تعني:", "It's my treat. It means:"), [B('أنا أدفع', 'I pay'), B('هذا طعامي', 'this is my food'), B('أريد حلوى', 'I want something sweet'), B('ادفع أنت', 'you pay')], B('تقولها حين تدعو غيرك، ويمكنه أن يقول: I’ll get the next one.', 'You say it when you invite someone. They may say: I’ll get the next one.')),
    Q(B('For here or to go? تجيب، وأنت ستغادر:', 'For here or to go? You are leaving, so you say:'), ['To go, please.', 'I go, please.', 'For here, bye.', 'Go here.'], B('to go في أمريكا، و takeaway في بريطانيا، بالمعنى نفسه.', 'It is to go in the US, and takeaway in the UK.')),
    Q(B('The soup smells ___ .', 'The soup smells ___ .'), ['good', 'well', 'goodly', 'very delicious well'], B('smell و taste و look تأتي بعدها صفة، لا ظرف.', 'After smell, taste and look we use an adjective.')),
    Q(B('شبعت، وتريد أن ترفض المزيد:', 'You have had enough, and want to say no to more food:'), ["I'm full, thank you. It was lovely.", 'Stop!', "I don't like it.", 'I am finished from you.'], B('تشكر، وتمدح الطعام، وتقول إنك شبعت، بلا إحراج.', 'You say thanks, praise the food, and say that you are full.')),
    T(B('أكمل بكلمة واحدة: Thank you for ___ me. (في بيت زميل)', "Complete with one word: Thank you for ___ me. (at a colleague's home)"), ['having', 'inviting'], B('Thank you for having me: شكر ثابت لمن استضافك.', 'Thank you for having me is the usual thanks to a host.')),
    T(B('أكمل بكلمة واحدة: It is a rice dish ___ meat and spices.', 'Complete with one word: It is a rice dish ___ meat and spices.'), ['with'], B('نذكر المكونات بعد with: a dish with meat.', 'We name what is in a dish after with.')),
    O(B('رتّب الحوار:', 'Put the talk in order:'), ['Are you free for lunch today?', "I'd love to. What time?", 'One o’clock, at the café next door.', 'Great, see you there!'], B('دعوة، ثم قبول وسؤال، ثم الوقت والمكان، ثم ختام.', 'An invitation, a yes with a question, the time and place, and an end.'))
  ]
};
