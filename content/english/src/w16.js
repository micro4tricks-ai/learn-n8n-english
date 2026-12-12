// Week 16 — Negotiating and agreeing with clients (end of month 4).
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: 'B1',
  title: B('التفاوض والاتفاق مع العميل', 'Negotiating and agreeing with clients'),
  goal: B('تتحدث مع عميل عن النطاق والسعر والمواعيد: تعرض، وتتفاوض، وترفض بأدب، وتكتب الاتفاق وشروط الدفع بوضوح.',
          'Talk with a client about scope, price and deadlines: make an offer, negotiate, say no politely, and write the agreement and payment terms clearly.'),
  days: [
    { title: B('النطاق والعرض', 'Scope and the proposal'),
      goal: B('تكتب عرضاً (proposal) قصيراً: المشكلة، والحل، والمخرجات، والسعر، والمدة.', 'Write a short proposal: the problem, the solution, the deliverables, the price and the timeline.'),
      learn: [
        { h: B('هيكل العرض', 'Proposal structure'),
          p: B('Problem (بكلام العميل)، Solution، Deliverables (قائمة أشياء سيستلمها)، Out of scope (ما ليس ضمن العمل)، Timeline، Price، Next steps.', 'Problem (in the client\'s words), Solution, Deliverables (a list of what they will receive), Out of scope, Timeline, Price, Next steps.'),
          ex: 'Deliverables:\n- An n8n workflow that syncs orders to Google Sheets\n- A one-page user guide\nOut of scope: changes to the website itself.\nPrice: USD 600, 50% upfront.' },
        { h: B('لماذا Out of scope مهم', 'Why "Out of scope" matters'),
          p: B('يحميك من scope creep. أي طلب جديد لاحقاً: That\'s outside the current scope, but I\'m happy to quote it separately.', 'It protects you from scope creep. For any new request later: That\'s outside the current scope, but I\'m happy to quote it separately.'),
          ex: 'Adding a mobile app is outside the current scope. I can send you a separate estimate.' },
        'g:الأرقام بالحروف أم بالأرقام'
      ],
      practice: [
        B('اكتب proposal من صفحة لمشروع أتمتة صغير لعميل متخيَّل.', 'Write a one-page proposal for a small automation project for an imagined client.'),
        B('اكتب قائمة deliverables من 4 بنود وقائمة out of scope من 3.', 'Write a 4-item deliverables list and a 3-item out-of-scope list.'),
        B('اكتب 4 ردود على طلبات خارج النطاق.', 'Write 4 replies to out-of-scope requests.'),
        B('اكتب 5 أسعار ومبالغ بالشكل الصحيح: USD 1,200، EUR 50، 15%.', 'Write 5 prices and amounts correctly: USD 1,200, EUR 50, 15%.')
      ],
      words: ['client / customer', 'contract', 'invoice', 'budget', 'deliverable', 'proposal', 'expense'],
      read: [{ lib: 'freeCodeCamp News', what: B('ابحث عن مقال عن «freelance proposal» أو «pricing freelance» واقرأه.', 'Search for an article about "freelance proposals" or "pricing freelance work" and read it.') }],
      challenge: B('أرسل proposal حقيقياً إلى عميل أو لمشروع على منصة freelance (أو احفظه جاهزاً)، واطلب رأي شخص لديه خبرة.', 'Send a real proposal to a client or a freelance-platform project (or keep it ready), and ask someone experienced for feedback.'),
      quiz: [
        { q: B('deliverable هو:', 'A deliverable is:'), o: [B('شيء سيستلمه العميل', 'something the client will receive'), B('موعد التسليم', 'the delivery date'), B('شركة الشحن', 'a courier company')], a: 0, why: B('مخرج ملموس.', 'A tangible output.') },
        { q: B('رد على طلب خارج النطاق:', 'A reply to an out-of-scope request:'), o: ['No.', 'That\'s outside the current scope, but I can quote it separately.', 'OK, free.'], a: 1, why: B('رفض مهذب + فرصة.', 'A polite no + an opportunity.') },
        { q: B('أيّ كتابة للسعر صحيحة؟', 'Which is written correctly?'), o: ['1200$USD', 'USD 1,200', '1.200 dollars$'], a: 1, why: B('العملة + الرقم بفاصلة الآلاف.', 'Currency + the number with a thousands comma.') }
      ] },

    { title: B('المال والدفع', 'Money and payment'),
      goal: B('تتحدث عن السعر والخصم والرسوم والاشتراك والاسترداد.', 'Talk about price, discounts, fees, subscriptions and refunds.'),
      learn: [
        { h: B('مصطلحات الأسعار', 'Price language'),
          p: B('The price is… / It costs… / There\'s a 10% discount for annual plans. / The platform fee is 5%. / The subscription renews monthly. / We offer a full refund within 14 days.', 'The price is… / It costs… / There\'s a 10% discount for annual plans. / The platform fee is 5%. / The subscription renews monthly. / We offer a full refund within 14 days.'),
          ex: 'The total is USD 540, including a 10% discount.\nPayment is due within 14 days of the invoice date.' },
        { h: B('price وcost وfee', 'price, cost and fee'),
          p: B('price = السعر الذي تطلبه، cost = ما تدفعه أو التكلفة عليك، fee = رسوم خدمة. وcheap قد تبدو «رخيصاً سيئاً»: قل affordable.', 'price = what you ask for, cost = what it costs you, fee = a service charge. cheap can sound "low quality": say affordable.'),
          ex: 'Our price is affordable, but the hosting costs are extra.' },
        'g:ترتيب الصفات'
      ],
      practice: [
        B('اكتب جدول أسعار لخدمة (3 باقات) بجملة لكل باقة.', 'Write a price table for a service (3 packages) with a sentence for each.'),
        B('اكتب شروط دفع (payment terms) في 4 جمل.', 'Write payment terms in 4 sentences.'),
        B('اكتب بريد رد على عميل يريد refund.', 'Write an email replying to a client who wants a refund.'),
        B('رتّب الصفات: `a (new, small, Python) script`، `a (red, big, old) button`.', 'Order the adjectives: `a (new, small, Python) script`, `a (red, big, old) button`.')
      ],
      words: ['price / cost', 'discount', 'fee', 'subscription', 'pay (by card)', 'refund', 'receipt'],
      read: [{ lib: 'Breaking News English', what: B('اختر خبراً عن الاقتصاد أو الأسعار في مستوى 3 أو 4 واقرأه.', 'Pick an economy or prices story at level 3 or 4 and read it.') }],
      challenge: B('اكتب صفحة Pricing لخدمة أتمتة تقدمها: 3 باقات، وخصم سنوي، وسياسة refund.', 'Write a Pricing page for an automation service you offer: 3 packages, an annual discount and a refund policy.'),
      quiz: [
        { q: B('refund معناها:', 'refund means:'), o: [B('رجوع المال', 'money given back'), B('خصم', 'a discount'), B('فاتورة', 'an invoice')], a: 0, why: B('استرداد.', 'Getting your money back.') },
        { q: B('كلمة أفضل من cheap في العرض:', 'A better word than cheap in an offer:'), o: ['affordable', 'poor', 'low'], a: 0, why: B('affordable = في المتناول، من غير إيحاء سلبي.', 'affordable = within reach, without a negative feel.') },
        { q: B('اختر الترتيب الصحيح:', 'Choose the correct order:'), o: ['a Python small new script', 'a small new Python script', 'a new Python small script'], a: 1, why: B('حجم ← عمر ← أصل/نوع.', 'size → age → origin/type.') }
      ] },

    { title: B('التفاوض', 'Negotiating'),
      goal: B('تتفاوض على السعر والمدة: تقترح، وتتنازل مقابل شيء، وتتحدث عن الأرقام الشهرية والسنوية.', 'Negotiate price and time: propose, concede in exchange for something, and talk about monthly and annual figures.'),
      learn: [
        { h: B('جمل التفاوض', 'Negotiation phrases'),
          p: B('Would you be open to…? / If you can…, we can… / That\'s a bit above our budget. / What if we reduce the scope to…? / Let\'s meet in the middle. / That works for us.', 'Would you be open to…? / If you can…, we can… / That\'s a bit above our budget. / What if we reduce the scope to…? / Let\'s meet in the middle. / That works for us.'),
          ex: 'If you can pay 50% upfront, we can start next Monday.\nWhat if we drop the dashboard and keep the price at USD 500?' },
        { h: B('لا تتنازل بلا مقابل', 'Don\'t give things away'),
          p: B('كل تنازل مقابل شيء: خصم مقابل عقد أطول، أو تسليم أسرع مقابل سعر أعلى. استخدم «if… then…».', 'Every concession for something in return: a discount for a longer contract, or faster delivery for a higher price. Use "if… then…".'),
          ex: 'We can offer 10% off if you sign for 12 months.' },
        'g:الأمريكي والبريطاني'
      ],
      practice: [
        B('اكتب حوار تفاوض (10 سطور) بين فريلانسر وعميل حول السعر.', 'Write a 10-line negotiation dialogue between a freelancer and a client about price.'),
        B('اكتب 5 جمل «If you…, we can…».', 'Write 5 "If you…, we can…" sentences.'),
        B('احسب واكتب تكلفة شهرية وسنوية لاشتراك بخصم، في 4 جمل.', 'Calculate and write the monthly and annual cost of a subscription with a discount, in 4 sentences.'),
        B('اكتب 5 كلمات بالأمريكية والبريطانية (color / colour…).', 'Write 5 words in American and British spelling (color / colour…).')
      ],
      words: ['supplier / vendor', 'revenue', 'profit / loss', 'quarter (Q1, Q2…)', 'annual / monthly / weekly', 'cheap / expensive', 'transfer (money)'],
      read: [{ lib: 'All Ears English', what: B('ابحث عن حلقة عن «negotiation» واستمع إليها.', 'Find an episode about "negotiation" and listen to it.') }],
      challenge: B('مثّل تفاوضاً مع صديق (5 دقائق) بالإنجليزية حول مشروع متخيَّل، وسجّله، واكتب 3 جمل كان يمكن أن تقولها بشكل أفضل.', 'Role-play a 5-minute English negotiation with a friend about an imagined project, record it, and write 3 sentences you could have said better.'),
      quiz: [
        { q: B('تنازل مقابل شيء:', 'A concession in exchange for something:'), o: ['OK, 30% off.', 'We can offer 10% off if you sign for a year.', 'Fine, it\'s free.'], a: 1, why: B('if = مقابل.', 'if = in return.') },
        { q: B('«That\'s a bit above our budget» معناها:', '"That\'s a bit above our budget" means:'), o: [B('السعر أعلى من ميزانيتنا قليلاً', 'the price is a little over our budget'), B('موافقون', 'we agree'), B('لا نملك مالاً على الإطلاق', 'we have no money')], a: 0, why: B('طريقة مهذبة للتفاوض.', 'A polite way to negotiate.') },
        { q: B('Q3 معناها:', 'Q3 means:'), o: [B('الربع الثالث من السنة', 'the third quarter of the year'), B('سؤال 3', 'question 3'), B('3 أسابيع', '3 weeks')], a: 0, why: B('يوليو–سبتمبر غالبًا.', 'Usually July–September.') }
      ] },

    { title: B('المواعيد والرفض بأدب', 'Deadlines and saying no'),
      goal: B('تتحدث عن المواعيد والتسليم، وتقول لا أو «ليس في هذا الموعد» دون أن تخسر العميل.', 'Talk about deadlines and delivery, and say no or "not by then" without losing the client.'),
      learn: [
        { h: B('الموعد الواقعي', 'A realistic deadline'),
          p: B('We can deliver by… / To meet this deadline, we\'d need to… / Realistically, it will take about two weeks. / I\'d rather promise less and deliver on time.', 'We can deliver by… / To meet this deadline, we\'d need to… / Realistically, it will take about two weeks. / I\'d rather promise less and deliver on time.'),
          ex: 'To meet the 1 October deadline, we\'d need the API access by this Friday.' },
        { h: B('«لا» بأدب', 'Saying no politely'),
          p: B('Unfortunately, we can\'t… / I\'m afraid that won\'t be possible by Monday, but we could… / I\'d love to help, but my schedule is full until…', 'Unfortunately, we can\'t… / I\'m afraid that won\'t be possible by Monday, but we could… / I\'d love to help, but my schedule is full until…'),
          ex: 'I\'m afraid we can\'t add both features by Friday. We could deliver the export first and the dashboard next week.' },
        'g:who و whom'
      ],
      practice: [
        B('اكتب 4 ردود تذكر فيها موعداً واقعياً بدلاً من الموعد الذي يريده العميل.', 'Write 4 replies giving a realistic date instead of the one the client wants.'),
        B('اكتب 3 طرق تقول بها لا بأدب ومعها بديل.', 'Write 3 polite ways to say no, each with an alternative.'),
        B('اكتب 7 جمل بأفعال اليوم عن مشروع.', 'Write 7 sentences with today\'s verbs about a project.'),
        B('اختر who أو whom في 4 جمل رسمية.', 'Choose who or whom in 4 formal sentences.')
      ],
      words: ['meet a deadline', 'delegate', 'leverage', 'facilitate', 'utilize', 'depict', 'manipulate (data)'],
      read: [{ lib: 'Plain Language Guidelines', what: B('اقرأ صفحة عن «Use simple words and phrases» ولاحظ لماذا utilize وleverage ثقيلتان.', 'Read a page about "Use simple words and phrases" and notice why utilize and leverage sound heavy.') }],
      challenge: B('اكتب بريداً لعميل يطلب تسليماً مبكراً: ترفض بأدب، وتشرح السبب في جملة، وتقترح خطة من مرحلتين.', 'Write an email to a client asking for early delivery: say no politely, give the reason in one sentence, and propose a two-phase plan.'),
      quiz: [
        { q: B('أفضل رد على موعد مستحيل:', 'The best reply to an impossible deadline:'), o: ['Sure!', 'Realistically, it will take two weeks. We could deliver part one by Friday.', 'Impossible.'], a: 1, why: B('صادق ومعه بديل.', 'Honest, with an alternative.') },
        { q: B('meet a deadline معناها:', 'meet a deadline means:'), o: [B('تسلّم في الموعد', 'deliver on time'), B('تقابل شخصاً', 'meet someone'), B('تلغي الموعد', 'cancel the deadline')], a: 0, why: B('تلتزم بالموعد.', 'Finish by the date.') },
        { q: B('بدلاً من utilize في كتابة بسيطة:', 'Instead of utilize in plain writing:'), o: ['use', 'employment', 'utility'], a: 0, why: B('use أبسط وأوضح.', 'use is simpler and clearer.') }
      ] },

    { title: B('الاتفاق وشروط الدفع', 'The agreement and payment terms'),
      goal: B('تُنهي الاتفاق كتابةً: ما اتفقنا عليه، والدفع، والخطوة القادمة، وتتحدث عن المال في الحياة اليومية.', 'Close the deal in writing — what we agreed, the payment and the next step — and talk about everyday money.'),
      learn: [
        { h: B('بريد تأكيد الاتفاق', 'The agreement confirmation email'),
          p: B('Just to confirm what we agreed: Scope… Price… Payment: 50% upfront, 50% on delivery, by bank transfer. Timeline… Please reply to confirm, and I\'ll send the first invoice.', 'Just to confirm what we agreed: Scope… Price… Payment: 50% upfront, 50% on delivery, by bank transfer. Timeline… Please reply to confirm, and I\'ll send the first invoice.'),
          ex: 'Payment terms: 50% upfront, 50% within 7 days of delivery.\nAccepted methods: bank transfer or card.' },
        { h: B('المال كل يوم', 'Everyday money'),
          p: B('Can I pay by card? / Keep the change. / Could I have the receipt? / The bill, please. / I\'m trying to save money this month.', 'Can I pay by card? / Keep the change. / Could I have the receipt? / The bill, please. / I\'m trying to save money this month.'),
          ex: 'Is service included, or should I leave a tip?' },
        'g:كتابة التاريخ والوقت'
      ],
      practice: [
        B('اكتب بريد تأكيد اتفاق كاملاً لمشروع متخيَّل.', 'Write a complete agreement confirmation email for an imagined project.'),
        B('اكتب شروط دفع بـ 3 طرق مختلفة (milestones، شهري، مرة واحدة).', 'Write payment terms three different ways (milestones, monthly, one-off).'),
        B('اكتب حوار دفع في مقهى أو محل (6 سطور).', 'Write a 6-line dialogue about paying in a café or a shop.'),
        B('اكتب 5 جمل عن ميزانيتك الشخصية (save / spend / account).', 'Write 5 sentences about your personal budget (save / spend / account).')
      ],
      words: ['account (bank)', 'bill / check', 'cash / card', 'change (money)', 'wallet / purse', 'save / spend', 'tip'],
      read: [{ lib: 'News in Levels', what: B('اقرأ خبر level 2 عن المال أو العمل واستمع إليه.', 'Read and listen to a level-2 story about money or work.') }],
      challenge: B('أنشئ «freelance kit» بالإنجليزية: قالب proposal، وقالب تأكيد اتفاق، وقالب invoice، وقالب تذكير بالدفع.', 'Build an English "freelance kit": a proposal template, an agreement confirmation, an invoice template and a payment reminder.'),
      quiz: [
        { q: B('«50% upfront» معناها:', '"50% upfront" means:'), o: [B('نصف المبلغ قبل البداية', 'half the amount before starting'), B('نصف المبلغ في النهاية', 'half at the end'), B('خصم 50%', 'a 50% discount')], a: 0, why: B('upfront = مقدّمًا.', 'upfront = in advance.') },
        { q: B('«Keep the change» معناها:', '"Keep the change" means:'), o: [B('اترك الباقي', 'keep the rest of the money'), B('لا تغيّر شيئاً', 'don\'t change anything'), B('أرجِع المال', 'give the money back')], a: 0, why: B('change = الفكة / الباقي.', 'change = the money you get back.') },
        { q: B('أول جملة في بريد التأكيد:', 'The first line of a confirmation email:'), o: ['Just to confirm what we agreed:', 'Hey you,', 'Why so expensive?'], a: 0, why: B('تلخص الاتفاق.', 'It sums up the agreement.') }
      ] },

    { title: B('مراجعة الشهر الرابع والاختبار', 'Month 4 review and test'),
      goal: B('راجع الأسبوع والشهر كله، وسلّم مشروع الشهر، وأدِّ الاختبار. الأسبوع 17 يُفتح عندما تحصل على 70% أو أكثر.', 'Review the week and the whole month, hand in the month project, and take the test. Week 17 opens when you score 70% or more.'),
      review: [
        B('الدردشة: اختصارات، ونبرة، وطلب مساعدة كامل.', 'Chat: abbreviations, tone, and a complete help request.'),
        B('الاجتماعات: agenda، stand-up، مكالمات الفيديو، action items، reported speech.', 'Meetings: agenda, stand-up, video calls, action items, reported speech.'),
        B('المراجعة: ملاحظة + سبب + اقتراح، وBig O، والرد بثقة.', 'Review: observation + reason + suggestion, Big O, and confident replies.'),
        B('العميل: proposal، وout of scope، وتفاوض بـ if، ورفض بأدب.', 'Clients: proposals, out of scope, negotiating with if, and saying no politely.'),
        B('الفلوس: price / cost / fee، والدفع، وتأكيد الاتفاق.', 'Money: price / cost / fee, payment, and confirming the agreement.')
      ],
      project: B('مشروع الشهر: «من أول رسالة إلى الاتفاق»: اكتب كل المراسلات مع عميل متخيَّل لمشروع أتمتة: رد على أول رسالة، وأسئلة توضيح، وproposal كامل، ورد على طلب خصم بتفاوض، ورفض بأدب لطلب خارج النطاق، وبريد تأكيد اتفاق فيه شروط الدفع، وأول invoice. ثم مثّل مكالمة التفاوض بصوتك.',
                 'Month project: "from the first message to the deal": write all the correspondence with an imagined client for an automation project — a reply to the first message, clarifying questions, a full proposal, a negotiating reply to a discount request, a polite no to an out-of-scope request, an agreement confirmation with payment terms, and the first invoice. Then act out the negotiation call in your own voice.'),
      test: [
        { q: B('FYI معناها:', 'FYI means:'), o: ['for your information', 'fix your issue', 'from yesterday'], a: 0, why: B('للعلم.', 'for your information.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['Please log in to your account.', 'Please login to your account.', 'Please log-in to your account.'], a: 0, why: B('فعل = log in.', 'Verb = log in.') },
        { q: B('في الـ stand-up تقول:', 'In the stand-up you say:'), o: [B('أمس، واليوم، والعوائق', 'yesterday, today and blockers'), B('حياتك الشخصية', 'your personal life'), B('كل الكود', 'all the code')], a: 0, why: B('الأسئلة الثلاثة.', 'The three questions.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['She told me the demo went well.', 'She said me the demo went well.', 'She told that me the demo went well.'], a: 0, why: B('tell + شخص.', 'tell + person.') },
        { q: B('أفضل تعليق مراجعة:', 'The best review comment:'), o: ['This is terrible.', 'Could we move this query outside the loop? It runs 100 times now.', 'Fix it.'], a: 1, why: B('اقتراح + سبب.', 'A suggestion + a reason.') },
        { q: B('O(n) معناها:', 'O(n) means:'), o: ['linear time', 'constant time', 'no time'], a: 0, why: B('الوقت يزيد مع حجم البيانات.', 'Time grows with the data size.') },
        { q: B('Out of scope معناها:', 'Out of scope means:'), o: [B('ليس ضمن العمل المتفق عليه', 'not part of the agreed work'), B('لا يعمل', 'not working'), B('خارج المكتب', 'out of the office')], a: 0, why: B('خارج النطاق.', 'Outside the agreed scope.') },
        { q: B('تنازل ذكي في التفاوض:', 'A smart concession:'), o: ['OK, half price.', 'If you sign for 12 months, we can offer 10% off.', 'Fine, free.'], a: 1, why: B('مقابل شيء.', 'In exchange for something.') },
        { q: B('أفضل رفض لموعد:', 'The best way to decline a deadline:'), o: ['No way.', 'I\'m afraid Friday isn\'t realistic, but we could deliver the first part then.', 'Maybe.'], a: 1, why: B('صادق وبديل.', 'Honest, with an alternative.') },
        { q: B('fee معناها:', 'fee means:'), o: [B('رسوم خدمة', 'a service charge'), B('مجاني', 'free'), B('خصم', 'a discount')], a: 0, why: B('platform fee، bank fee.', 'platform fee, bank fee.') },
        { q: B('اختر الصحيح:', 'Choose the correct one:'), o: ['The price is USD 500, including a 10% discount.', 'The price is 500$USD include discount.', 'Price 500 including.'], a: 0, why: B('جملة كاملة ومبلغ مكتوب صح.', 'A full sentence and a correctly written amount.') },
        { q: B('«Just to confirm what we agreed» تستخدمها في:', '"Just to confirm what we agreed" is used in:'), o: [B('بريد تأكيد اتفاق', 'an agreement confirmation email'), B('شكوى', 'a complaint'), B('اعتذار', 'an apology')], a: 0, why: B('تلخص الاتفاق كتابةً.', 'It records the agreement in writing.') }
      ] }
  ]
};
