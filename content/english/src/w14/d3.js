const { B, L, P, W, Q, T, O, R, SAY, FIX, WRITE, FREE, RU, SENT, SP } = require('../lib');
module.exports = {
  title: B('اجتماعات الفيديو وأخذ الكلمة', 'Video meetings and taking your turn'),
  goal: B('تبدأ اجتماع فيديو، وتشارك شاشتك، وتصف مشكلة تقنية، وتقاطع بأدب، وتطلب شرحاً عندما لا تفهم.', 'Start a video meeting, share your screen, describe a technical problem, interrupt politely, and ask for help when you do not understand.'),
  learn: [
    L(B('أول دقيقتين', 'The first two minutes'),
      B("- **Can everyone hear me?**\n- **Let's wait** two more minutes for Omar.\n- **Shall we start?** / **Let's get started.**\n- **Thanks for joining.** We have three items today.\n- Lina, **could you take notes?**\n- **Do you mind if I record** this? (وانتظر الجواب)\n\nبعد Let's يأتي الفعل بلا to: **Let's start**، وليس Let's to start.", "- **Can everyone hear me?**\n- **Let's wait** two more minutes for Omar.\n- **Shall we start?** / **Let's get started.**\n- **Thanks for joining.** We have three items today.\n- Lina, **could you take notes?**\n- **Do you mind if I record** this? (and wait for the answer)\n\nAfter Let's we use the verb with no to: **Let's start**, and not Let's to start."),
      "Thanks for joining, everyone. We have three items today. Let's get started.",
      B("النفي من Let's هو Let's not: Let's not talk about prices today.", "The negative of Let's is Let's not: Let's not talk about prices today.")),
    L(B('شارك شاشتك', 'Share your screen'),
      B("- **I'll share my screen.** / Let me share my screen.\n- **Can you see my screen?**\n- **Is the text big enough?**\n- **As you can see**, the button is on the left.\n- **I'll stop sharing** now.\n\nوإن كنت مشاهداً:\n- We can see your browser, but **not the slides**.\n- **Could you zoom in** a bit?\n- **Could you go back to** the last slide?", "- **I'll share my screen.** / Let me share my screen.\n- **Can you see my screen?**\n- **Is the text big enough?**\n- **As you can see**, the button is on the left.\n- **I'll stop sharing** now.\n\nIf you are watching:\n- We can see your browser, but **not the slides**.\n- **Could you zoom in** a bit?\n- **Could you go back to** the last slide?"),
      "I'll share my screen. Can you see it? Is the text big enough?",
      B('شارك نافذة واحدة لا الشاشة كلها. التنبيهات والرسائل الخاصة تظهر للجميع.', 'Share one window and not the full screen. Everybody can see your notifications and private messages.')),
    L(B('مشكلات الصوت والصورة', 'Sound and picture problems'),
      B("- **There's an echo.** Could you use a headset?\n- **There's a lot of background noise.** Could you mute, please?\n- **There's a lag**: I hear you two seconds late.\n- Your camera **is off**. / Your picture **is frozen**.\n- My internet is **unstable** today. **If I drop off, I'll join again.**\n- **Let me try** another browser.\n\nنبدأ بـ **There's** لأن المشكلة شيء موجود الآن.", "- **There's an echo.** Could you use a headset?\n- **There's a lot of background noise.** Could you mute, please?\n- **There's a lag**: I hear you two seconds late.\n- Your camera **is off**. / Your picture **is frozen**.\n- My internet is **unstable** today. **If I drop off, I'll join again.**\n- **Let me try** another browser.\n\nWe start with **There's** because the problem is a thing that is here now."),
      "There's an echo. Lina, could you mute for a moment, please?",
      B('noise لا تُعد: a lot of noise، وليس many noises في هذا المعنى.', 'With this meaning we cannot count noise: a lot of noise, and not many noises.')),
    L(B('قاطع بأدب، واحمِ كلامك', 'Interrupt politely, and keep your turn'),
      B("**تريد الكلام**:\n- **Sorry to interrupt, but** I have a quick question.\n- **Can I add something?**\n- **Before we move on**, I have one point.\n\n**قاطعك أحد**:\n- **Let me just finish** this point.\n- **I'll come back to you** in a second.\n\n**أحد لم يتكلم**:\n- Noor, **what do you think?**\n- **We haven't heard from** Omar yet.\n\nفي الفيديو يتأخر الصوت قليلاً، فانتظر ثانية بعد كل متحدث.", "**You want to speak**:\n- **Sorry to interrupt, but** I have a quick question.\n- **Can I add something?**\n- **Before we move on**, I have one point.\n\n**Somebody interrupts you**:\n- **Let me just finish** this point.\n- **I'll come back to you** in a second.\n\n**Somebody has not spoken**:\n- Noor, **what do you think?**\n- **We haven't heard from** Omar yet.\n\nThe sound is a little late on video, so wait a second after each speaker."),
      'Sorry to interrupt, but can I add something before we move on?',
      B('✗ No, no, listen! تغلق النقاش. قل: Can I add something?', '✗ No, no, listen! This closes the discussion. Say: Can I add something?')),
    L(B('لم تفهم الفكرة؟', "You didn't understand the idea?"),
      B("- **I'm not sure I follow.** Could you give an example?\n- **What do you mean by** \"soft launch\"?\n- **So, if I understand correctly**, we release on Tuesday, but only for ten users. **Is that right?**\n- **Could you put that in the chat**, please?\n\nأفضلها الثالثة: تقول ما فهمته بكلماتك، فيصححك الآخرون إن أخطأت.", "- **I'm not sure I follow.** Could you give an example?\n- **What do you mean by** \"soft launch\"?\n- **So, if I understand correctly**, we release on Tuesday, but only for ten users. **Is that right?**\n- **Could you put that in the chat**, please?\n\nThe third one is the best: you say it in your own words, and the others can correct you."),
      'So, if I understand correctly, we release on Tuesday, but only for ten users. Is that right?',
      B("✗ I don't understand you. قد تبدو كأن المشكلة في الشخص. قل I'm not sure I follow.", "✗ I don't understand you. It may sound like the person is the problem. Say I'm not sure I follow."))
  ],
  practice: [
    P('ابدأ اجتماعاً في أربع جمل: صوت، وشكر، وبنود، وبداية.', 'Start a meeting in four sentences: sound, thanks, items, start.',
      "مثل: Can everyone hear me? Thanks for joining. We have two items today. Let's get started.", "Like: Can everyone hear me? Thanks for joining. We have two items today. Let's get started."),
    P('ماذا تقول؟ نص صغير على شاشة زميلك / صدى / صوت شارع عند أحدهم / الصورة تجمدت.', "What do you say? The text on a colleague's screen is small / you hear every word twice / there is street noise / the picture does not move.",
      "Could you zoom in a bit? / There's an echo. / There's a lot of background noise. Could you mute, please? / Your picture is frozen.", "Could you zoom in a bit? / There's an echo. / There's a lot of background noise. Could you mute, please? / Your picture is frozen."),
    P("أصلح: Let's to start. / Let's don't wait. / There is many noise. / It's an echo here.", "Correct these: Let's to start. / Let's don't wait. / There is many noise. / It's an echo here.",
      "Let's start. / Let's not wait. / There is a lot of noise. / There's an echo here.", "Let's start. / Let's not wait. / There is a lot of noise. / There's an echo here."),
    P('قل بكلماتك ما فهمته: "We will do a soft launch next week, and then we open it to everybody if the numbers look good."', 'Say this in your own words to check it: "We will do a soft launch next week, and then we open it to everybody if the numbers look good."',
      'مثل: So, if I understand correctly, only a few users will get it next week, and everybody gets it later if there are no problems. Is that right?', 'Like: So, if I understand correctly, only a few users will get it next week, and everybody gets it later if there are no problems. Is that right?'),
    P('شخص يتكلم منذ خمس دقائق، والوقت ينتهي. قاطعه بلطف في جملتين.', 'Somebody has been speaking for five minutes, and the time is almost over. Interrupt in two friendly sentences.',
      'مثل: Sorry to interrupt, but we have five minutes left. Can we finish this point in the chat?', 'Like: Sorry to interrupt, but we have five minutes left. Can we finish this point in the chat?'),
    P('افتح برنامج اجتماعات تستخدمه، وغيّر لغته إلى الإنجليزية، واكتب معنى عشرة أزرار.', 'Open a meeting app that you use, change it to English, and write what ten of its buttons do.',
      'مثل: Mute, Stop video, Share, Raise hand, Chat, Participants, Record, Leave', 'Like: Mute, Stop video, Share, Raise hand, Chat, Participants, Record, Leave')
  ],
  code: [
    { u: B('بداية اجتماع', 'The start of a meeting'), p: "Can everyone hear me?\nThanks for joining. We have ___ items today.\n___, could you take notes?\nLet's get started." },
    { u: B('تأكد من فهمك', 'Check what you understood'), p: 'So, if I understand correctly, ___. Is that right?' }
  ],
  words: [
    W('unmute', 'يفتح الميكروفون', 'to turn your sound on', 'Please unmute before you speak.'),
    W('camera', 'كاميرا', 'the thing that takes your picture', 'You can turn your camera off.'),
    W('headset', 'سماعة بميكروفون', 'headphones with a microphone', 'A headset stops the echo.'),
    W('echo', 'صدى', 'when you hear the same sound twice', "There's an echo on the line."),
    W('lag', 'تأخر في الصوت أو الصورة', 'when sound or video comes late', 'There is a lag of two seconds.'),
    W('background noise', 'ضوضاء في الخلفية', 'sounds behind the speaker', 'I hear a lot of background noise.'),
    W('recording', 'تسجيل', 'the saved video or sound of a meeting', 'The recording is in the channel.'),
    W('host', 'مضيف الاجتماع', 'the person who opens and runs a video meeting', 'The host can mute people.')
  ],
  drills: [
    FIX("Let's to start. There is many noise, so please mute.", ["Let's start. There is a lot of noise, so please mute.", "Let's start. There's a lot of noise, so please mute."], [B("بعد Let's الفعل بلا to. و noise لا تُعد.", "After Let's we use no to. And we cannot count noise.")]),
    FIX('Sorry for interrupt, but I have a question.', ['Sorry to interrupt, but I have a question.', 'Sorry for interrupting, but I have a question.'], [B('sorry to مع الفعل الأصلي، أو sorry for مع ing.', 'sorry to with the base verb, or sorry for with ing.')]),
    WRITE('اطلب بأدب العودة إلى الشريحة الأخيرة. استخدم Could you و go back to و the last slide.', 'Ask the speaker politely to show the last slide again. Use Could you, go back to and the last slide.', ['Could you go back to the last slide?', 'Could you go back to the last slide, please?', 'Could you please go back to the last slide?'],
      [B('Could you ثم go back to ثم the last slide.', 'Could you, then go back to, and then the last slide.')]),
    SAY("I'm not sure I follow. Could you give an example?"),
    FREE("تأكد من فهمك وأضف سؤالاً في 3 جمل أو أكثر: So, if I understand correctly، ثم Is that right، ثم طلب بـ Could you.", "Check what you understood and add a request, in 3 sentences or more: So, if I understand correctly, then Is that right, and then a request with Could you.",
      'So, if I understand correctly, we release on Tuesday for ten users. Is that right? Could you put the date in the chat?',
      [SENT(3), RU('\\bif i understand correctly, \\w+', '`if I understand correctly` ثم فاصلة', '`if I understand correctly` and a comma'), RU('\\bis that right\\?', '`Is that right?`', '`Is that right?`'), RU('\\bcould you\\b[^.!?]*\\?', 'طلب بـ `Could you … ?`', 'a request with `Could you … ?`'), RU("\\bi don't understand you\\b", "بلا `I don't understand you`", "no `I don't understand you`", { not: 1 })],
      ["I don't understand you. So, if I understand correctly, we release today. Is that right? Could you repeat?", 'So, we release on Tuesday. Is that right? Could you put it in the chat?'],
      [B('القالب الثاني في قسم الكود هو أول جملتين.', 'The second pattern in the code section gives the first two sentences.')])
  ],
  read: [
    R('Google Meet Help — Present during a video meeting', 'https://support.google.com/meet/answer/9308856', 'اقرأ خطوات المشاركة، واجمع أفعال الأوامر.', 'Read the steps for sharing, and collect the command verbs.'),
    R('GitLab Handbook — All-remote meetings', 'https://handbook.gitlab.com/handbook/company/culture/all-remote/meetings/', 'اقرأ What to do during the meeting.', 'Read What to do during the meeting.'),
    R('Cambridge Grammar — Discourse markers (so, right, okay)', 'https://dictionary.cambridge.org/grammar/british-grammar/discourse-markers-so-right-okay', 'اقرأ كيف نبدأ الكلام ونغيّر الموضوع وننهيه.', 'Read how we start, change the topic and finish.')
  ],
  challenge: B('شاهد أول خمس دقائق من اجتماع مسجّل لمشروع مفتوح المصدر. اكتب خمس جمل قيلت لإدارة الاجتماع، لا عن الموضوع نفسه.', 'Watch the first five minutes of a recorded meeting of an open source project. Write five sentences that people used to run the meeting, and not about the topic.'),
  quiz: [
    Q(B("___ get started. We have three items.", "___ get started. We have three items."), ["Let's", "Let's to", 'We let', 'Lets us to'], B("بعد Let's يأتي الفعل الأصلي مباشرة، بلا to.", "Let's goes directly with the base verb and no to.")),
    Q(B('تسمع صوتك مرتين. تقول:', 'You hear every word two times. You say:'), ["There's an echo.", "There's an agenda.", 'My camera is off.', 'I am a host.'], B('كلمة echo تعني الصدى: يعود الصوت بعد لحظة.', 'An echo is when the same sound comes back a moment later.')),
    Q(B('أفضل طريقة للمقاطعة:', 'The best way to interrupt is:'), ['Sorry to interrupt, but I have a quick question.', 'Stop, stop, this is not what we want to hear now!', 'No.', 'You talk too much.'], B('تعتذر في كلمات قليلة، ثم تقول ما تريده فوراً.', 'You say sorry in two words, and then what you want.')),
    Q(B('لتتأكد أنك فهمت خطة طويلة:', 'To check that you understood a long plan:'), ['So, if I understand correctly, we start on Sunday?', 'Yes, yes, everything is clear, thank you very much.', 'Repeat it all, please.', 'What?'], B('تعيد الفكرة بكلماتك، فيصححك الآخرون إن أخطأت.', 'You say the idea in your own words, and the others can correct you.')),
    Q(B('Your picture is ___ .', 'Your picture is ___ .'), ['frozen', 'freeze', 'froze it', 'freezing cold'], B('الصورة لا تتحرك: نستخدم التصريف الثالث كصفة.', 'The picture does not move: we use the third form as an adjective.')),
    Q(B('قبل أن تشارك الشاشة:', 'Before you share your screen:'), [B('أختار نافذة واحدة وأغلق التنبيهات', 'I choose one window and turn off notifications'), B('أشارك الشاشة كلها وأترك الرسائل الخاصة مفتوحة', 'I share everything and leave my private messages open'), B('أفتح كل الملفات', 'I open all my files'), B('أغلق الاجتماع', 'I close the meeting')], B('التنبيهات قد تُظهر رسالة خاصة أو بيانات عميل.', 'A notification can show a private message or client data.')),
    T(B('أكمل بكلمة واحدة: Can everyone ___ my screen?', 'Complete with one word: Can everyone ___ my screen?'), ['see'], B('see مع الشاشة، و hear مع الصوت. وهذا السؤال المعتاد عند المشاركة.', 'We see a screen, and we hear a voice. This is the usual question.')),
    T(B("أكمل بكلمة واحدة: There's a lot of background ___.", "Complete with one word: There's a lot of background ___."), ['noise'], B('العبارة background noise: أصوات من حول المتحدث.', 'background noise: the sounds around the speaker.')),
    O(B('رتّب بداية الاجتماع:', 'Put the start of the meeting in order:'), ['Can everyone hear me?', 'Thanks for joining.', 'We have two items today.', "Let's start with the first one."], B('الصوت أولاً، ثم الترحيب، ثم البنود، ثم نبدأ.', 'The sound first, then thanks, the items, and then we start.'))
  ]
};
