// n8n week 24 — Freelancing and the capstone project.
const B = (ar, en) => ({ ar, en });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('العمل الحر والمشروع النهائي', 'Freelancing and the capstone project'),
  goal: B('تحوّل ما تعلمته إلى عمل مدفوع: portfolio، وعروض، وتسعير، وعقد، وتسليم، وتختم الرحلة بمشروع نهائي كامل لعميل حقيقي أو متخيَّل.',
          'Turn what you learned into paid work: a portfolio, proposals, pricing, a contract and a handover — and finish the journey with a complete capstone project for a real or imagined client.'),
  days: [
    { title: B('الـ portfolio', 'The portfolio'),
      goal: B('تعرض عملك بطريقة تقنع العميل في دقيقة.', 'Present your work so a client is convinced within a minute.'),
      learn: [
        { h: B('النتائج لا الكود', 'Results, not code'),
          p: B('العميل لا يهتم بعدد الـ nodes. اكتب لكل مشروع: المشكلة، والحل في جملة، والنتيجة بالأرقام (وفّر 10 ساعات في الأسبوع، ردّ في دقيقة بدلاً من يوم).', 'Clients don\'t care how many nodes you used. For each project write: the problem, the solution in one sentence, and the result in numbers (saved 10 hours a week, replies in a minute instead of a day).'),
          ex: 'Problem: leads answered after 24h\nFix: n8n + AI reply in 2 min\nResult: +30% booked calls' },
        { h: B('الـ case study', 'The case study'),
          p: B('3 مشاريع قوية أفضل من 15 ضعيفة. كل case study: screenshot للـ workflow، وفيديو قصير (Loom) مدته دقيقتان، ومن دون بيانات عملاء حقيقية.', 'Three strong projects beat fifteen weak ones. Each case study: a workflow screenshot, a short two-minute video (Loom), and no real client data.'),
          ex: 'Case study 1: Invoice automation (video 2:10)' },
        { h: B('أين تعرض', 'Where to show it'),
          p: B('صفحة بسيطة (GitHub Pages)، وLinkedIn، وقوالب منشورة في مكتبة n8n (n8n.io/workflows) — هذه تجلب العملاء تلقائياً.', 'A simple page (GitHub Pages), LinkedIn, and templates published in the n8n library (n8n.io/workflows) — those bring clients on their own.'),
          ex: 'yourname.github.io/automation' }
      ],
      practice: [
        B('اختر أفضل 3 مشاريع أنجزتها في الرحلة.', 'Pick your 3 best projects from the journey.'),
        B('اكتب لكل واحد: المشكلة، الحل، النتيجة بالأرقام.', 'For each, write: problem, solution, result in numbers.'),
        B('سجّل فيديو مدته دقيقتان لمشروع واحد.', 'Record a two-minute video of one project.'),
        B('أنشئ صفحة portfolio على GitHub Pages.', 'Make a portfolio page on GitHub Pages.')
      ],
      words: [
        { t: 'portfolio', m: B('مجموعة أعمالك التي تعرضها على العملاء', 'the collection of work you show clients'), ex: '3 strong case studies' },
        { t: 'case study', m: B('قصة مشروع: المشكلة والحل والنتيجة', 'a project story: problem, solution, result'), ex: 'Saved 10 hours a week' },
        { t: 'value proposition', m: B('جملة تقول ما الذي تحله ولمن', 'a sentence saying what you solve and for whom'), ex: 'I automate lead follow-up for clinics.' },
        { t: 'niche', m: B('مجال محدد تتخصص فيه', 'a specific field you specialise in'), ex: 'Real estate automation' },
        { t: 'n8n template', m: B('workflow منشور يستطيع أي شخص استخدامه', 'a published workflow anyone can use'), ex: 'n8n.io/workflows' }],
      read: [{ t: 'n8n workflow templates', url: 'https://n8n.io/workflows/', what: B('انظر كيف كُتبت القوالب الناجحة.', 'See how successful templates are written.') }],
      challenge: B('اكتب value proposition لـ niche واحد، وضع الـ portfolio على الإنترنت، وانشر قالباً واحداً (أو جهّزه للنشر) بوصف جيد.', 'Write a value proposition for one niche, put the portfolio online, and publish one template (or prepare it for publishing) with a good description.'),
      quiz: [
        { q: B('أهم شيء في case study:', 'The most important part of a case study:'), o: [B('النتيجة بالأرقام', 'the result in numbers'), B('عدد الـ nodes', 'the node count'), B('لون الـ canvas', 'the canvas colour')], a: 0, why: B('العميل يريد نتيجة.', 'Clients want results.') },
        { q: B('أفضل portfolio:', 'A better portfolio:'), o: [B('3 مشاريع قوية', '3 strong projects'), B('50 مشروعاً صغيراً', '50 tiny projects'), B('بلا أي مشروع', 'no projects')], a: 0, why: B('جودة.', 'Quality.') },
        { q: B('بيانات عميل حقيقي في فيديو عام:', 'Real client data in a public video:'), o: [B('لا، أبداً', 'never'), B('عادي', 'fine'), B('إذا كانت كثيرة', 'if there\'s a lot')], a: 0, why: B('خصوصية.', 'Privacy.') }
      ] },

    { title: B('إيجاد العملاء والعروض', 'Finding clients and proposals'),
      goal: B('تجد عملاً وتكتب عرضاً يُقبَل.', 'Find work and write proposals that get accepted.'),
      learn: [
        { h: B('أين العمل', 'Where the work is'),
          p: B('Upwork وmostaql وخمسات، ومجتمع n8n (community.n8n.io وقسم Expert)، وLinkedIn، ومعارفك. أفضل أول عميل: شركة صغيرة تعرفها وفيها عمل يدوي متكرر.', 'Upwork, Mostaql and Khamsat, the n8n community (community.n8n.io and the Expert section), LinkedIn, and people you know. The best first client: a small business you know with repetitive manual work.'),
          ex: 'A clinic copying bookings from WhatsApp to a sheet by hand' },
        { h: B('العرض (proposal)', 'The proposal'),
          p: B('السطر الأول يثبت أنك فهمت مشكلته هو (لا «أنا خبير»). بعد ذلك: الحل بخطوات، ومشروع مشابه أنجزته، والمدة، والسعر، وسؤال واحد ذكي.', 'The first line proves you understood their problem (not "I am an expert"). Then: the solution in steps, a similar project you did, the timeline, the price and one smart question.'),
          ex: '"You\'re losing leads that arrive at night. I\'d…"' },
        { h: B('مكالمة الاكتشاف', 'The discovery call'),
          p: B('قبل أن تسعّر، اسأل: ما الوضع الحالي؟ كم يستغرق من الوقت؟ ما الأدوات؟ كيف يبدو النجاح؟ من سيستخدمه؟ ثم اكتب الـ scope.', 'Before pricing, ask: what happens now? How long does it take? Which tools? What does success look like? Who will use it? Then write the scope.'),
          ex: '15 min · 5 questions · written scope the same day' }
      ],
      practice: [
        B('أنشئ ملفاً شخصياً على منصة عمل حر واحدة.', 'Create a profile on one freelancing platform.'),
        B('اختر 3 إعلانات عمل واكتب عرضاً لكل واحد (حتى لو لم ترسلها).', 'Pick 3 job posts and write a proposal for each (even if you don\'t send them).'),
        B('اكتب 5 أسئلة لمكالمة الاكتشاف.', 'Write 5 discovery-call questions.'),
        B('اعرض على شركة صغيرة تعرفها تحليلاً مجانياً لعملها اليدوي.', 'Offer a small business you know a free review of its manual work.')
      ],
      words: [
        { t: 'proposal', m: B('عرض مكتوب للعميل فيه الحل والسعر', 'a written offer to a client with the solution and price'), ex: 'Start with their problem.' },
        { t: 'discovery call', m: B('مكالمة تفهم فيها حاجة العميل', 'a call to understand the client\'s needs'), ex: '15 minutes, 5 questions' },
        { t: 'scope creep', m: B('العمل يكبر شيئاً فشيئاً من دون اتفاق', 'work growing little by little without an agreement'), ex: '"Just one more small thing…"' },
        { t: 'lead generation', m: B('جذب عملاء محتملين', 'attracting potential clients'), ex: 'LinkedIn posts, templates' },
        { t: 'upwork', m: B('منصة عمل حر عالمية', 'a global freelancing platform'), ex: 'Search "n8n"' }],
      read: [{ t: 'n8n Community forum', url: 'https://community.n8n.io/', what: B('انظر إلى أسئلة الناس — فهي نفسها احتياجات العملاء.', 'Look at people\'s questions — they are client needs.') }, { t: B('وحدة مشتركة: العمل الحر', 'Shared module: Freelancing'), url: 'modules.html#freelance', what: B('شرح الموضوع في مكان واحد: أمثلة وأخطاء شائعة وتمارين محلولة.', 'The topic in one place: examples, common mistakes and solved tasks.') }],
      challenge: B('أرسل عرضاً حقيقياً واحداً على الأقل (أو اعرض على شركة تعرفها)، وسجّل: متى أرسلته، والرد، وما تعلمته.', 'Send at least one real proposal (or pitch a business you know), and record when you sent it, the reply and what you learned.'),
      quiz: [
        { q: B('السطر الأول في العرض:', 'The first line of a proposal:'), o: [B('مشكلة العميل', 'the client\'s problem'), B('«أنا خبير»', '"I am an expert"'), B('السعر', 'the price')], a: 0, why: B('يثبت أنك فهمت.', 'It proves you understood.') },
        { q: B('قبل التسعير:', 'Before pricing:'), o: [B('مكالمة اكتشاف', 'a discovery call'), B('ابدأ بالبناء', 'start building'), B('خمّن', 'guess')], a: 0, why: B('تفهم أولاً.', 'Understand first.') },
        { q: B('الـ scope يحدد:', 'Scope defines:'), o: [B('ما الذي يدخل في العمل وما يخرج عنه', 'what\'s in and out of the work'), B('لون الموقع', 'the site colour'), B('الـ API key', 'the API key')], a: 0, why: B('يمنع زيادة العمل مجاناً.', 'It prevents unpaid extra work.') }
      ] },

    { title: B('التسعير والعقود', 'Pricing and contracts'),
      goal: B('تسعّر بثقة وتحمي نفسك بعقد واضح.', 'Price with confidence and protect yourself with a clear contract.'),
      learn: [
        { h: B('طرق التسعير', 'Pricing models'),
          p: B('بالساعة (سهلة لكنها تعاقبك على السرعة)، أو بالمشروع (سعر ثابت لـ scope واضح)، أو على القيمة (جزء مما يوفّره). وبعد التسليم: retainer شهري للصيانة.', 'Hourly (easy but punishes speed), per project (a fixed price for a clear scope), or value-based (a share of what it saves). After delivery: a monthly retainer for maintenance.'),
          ex: 'Saves 40h/month × $15 = $600/month → project $1,200 + $150/month retainer' },
        { h: B('الدفع', 'Payment'),
          p: B('خذ مقدَّماً (30–50%) قبل أن تبدأ، والباقي على milestones. وحدّد عدد التعديلات، وأي شيء خارج الـ scope = change request بسعر جديد.', 'Take a deposit (30–50%) before starting, and the rest on milestones. Limit the number of revisions, and anything outside scope = a change request with a new price.'),
          ex: '50% upfront · 50% on delivery · 2 revision rounds' },
        { h: B('العقد', 'The contract'),
          p: B('ولو صفحة واحدة: الـ scope، والمدة، والسعر والدفع، والتعديلات، ومن يملك الـ workflows، والسرية، والدعم بعد التسليم. المنصات تحميك جزئياً، وخارجها يكون العقد أهم.', 'Even one page: scope, timeline, price and payment, revisions, who owns the workflows, confidentiality and post-delivery support. Platforms protect you partly; off-platform the contract matters more.'),
          ex: 'Support: 14 days of bug fixes included' }
      ],
      practice: [
        B('احسب سعرك بالساعة (المصاريف + الربح ÷ الساعات).', 'Calculate your hourly rate (costs + profit ÷ hours).'),
        B('سعّر مشروعاً بالطرق الثلاث وقارن.', 'Price one project with all three models and compare.'),
        B('اكتب عقداً من صفحة واحدة بالبنود الـ 7.', 'Write a one-page contract with the 7 clauses.'),
        B('اكتب عرض retainer شهرياً للصيانة.', 'Write a monthly maintenance retainer offer.')
      ],
      words: [
        { t: 'fixed price', m: B('سعر ثابت لمشروع كامل', 'one set price for the whole project'), ex: '$800 for the invoice bot' },
        { t: 'value-based pricing', m: B('تسعير حسب القيمة التي يكسبها العميل', 'pricing by the value the client gains'), ex: 'Saves $600/month' },
        { t: 'retainer', m: B('مبلغ شهري ثابت للدعم والصيانة', 'a fixed monthly fee for support and maintenance'), ex: '$150/month' },
        { t: 'milestone', m: B('مرحلة في المشروع لها دفعة', 'a project stage with its own payment'), ex: 'Milestone 2: CRM sync' },
        { t: 'change request', m: B('طلب تعديل خارج الـ scope بسعر جديد', 'a request outside scope with a new price'), ex: '"Can it also post to Slack?"' }],
      read: [{ t: 'Upwork: Contract types', url: 'https://support.upwork.com/hc/en-us/articles/211068518', what: B('اقرأ الفرق بين hourly وfixed-price.', 'Read the difference between hourly and fixed-price.') }],
      challenge: B('أنشئ «price sheet» خاصة بك: 3 باقات (Starter / Growth / Care) بالمحتوى والسعر والمدة، وقالب عقد (template) جاهزاً.', 'Make your "price sheet": three packages (Starter / Growth / Care) with contents, price and timeline, plus a ready contract template.'),
      quiz: [
        { q: B('طلب العميل شيئاً جديداً خارج الاتفاق:', 'The client asks for something new outside the agreement:'), o: ['change request', B('نفّذه مجاناً', 'do it free'), B('تجاهل', 'ignore it')], a: 0, why: B('scope.', 'scope.') },
        { q: B('قبل أن تبدأ:', 'Before you start:'), o: [B('مقدم', 'a deposit'), B('لا شيء', 'nothing'), B('الكل بعد سنة', 'everything after a year')], a: 0, why: B('حماية.', 'Protection.') },
        { q: B('صيانة شهرية:', 'Monthly maintenance:'), o: ['retainer', 'milestone', 'proposal'], a: 0, why: B('دخل ثابت.', 'Steady income.') }
      ] },

    { title: B('التسليم والدعم', 'Handover and support'),
      goal: B('تسلّم عملاً يستطيع العميل أن يعيش معه من دونك.', 'Deliver work the client can live with without you.'),
      learn: [
        { h: B('التسليم', 'Handover'),
          p: B('تكون الـ workflows على خادم العميل أو حسابه (لا حسابك)، والـ credentials باسمه، مع توثيق: ماذا يفعل، ومتى يعمل، وماذا يفعل إذا توقف، ومن يتصل به.', 'Workflows on the client\'s own server or account (not yours), credentials in their name, and documentation: what it does, when it runs, what to do if it stops, and whom to contact.'),
          ex: 'handover.pdf: overview · diagram · runbook · contacts' },
        { h: B('التدريب', 'Training'),
          p: B('فيديو 5–10 دقائق للشخص الذي سيستخدمه: كيف يرى التنفيذات، ويعيد تنفيذاً فاشلاً، ويعدّل شيئاً بسيطاً (مثل نص رسالة). تأكد أنه فعل ذلك بنفسه.', 'A 5–10 minute video for whoever will use it: how to view executions, retry a failed one, and change something simple (like a message text). Make sure they did it themselves.'),
          ex: 'Client retried a failed execution on the call ✔' },
        { h: B('بعد التسليم', 'After delivery'),
          p: B('SLA واضح: خلال كم ترد، وما المشمول. واطلب testimonial بعد أسبوعين إذا كان راضياً، واسأل عن الخطوة القادمة (عميل راضٍ = مشاريع أخرى).', 'A clear SLA: how fast you respond and what\'s covered. Ask for a testimonial after two weeks if they\'re happy, and ask about the next step (a happy client = more projects).'),
          ex: 'SLA: reply within 1 business day, critical within 4h' }
      ],
      practice: [
        B('اكتب handover doc لمشروع من مشاريعك.', 'Write a handover doc for one of your projects.'),
        B('سجّل فيديو تدريب مدته 5 دقائق.', 'Record a 5-minute training video.'),
        B('اكتب SLA بسيط.', 'Write a simple SLA.'),
        B('اكتب رسالة تطلب فيها testimonial.', 'Write a message asking for a testimonial.')
      ],
      words: [
        { t: 'handover', m: B('تسليم المشروع للعميل بكل ما يحتاج إليه', 'handing the project over with everything the client needs'), ex: 'Docs + training + access' },
        { t: 'client onboarding', m: B('بداية العمل مع عميل: صلاحيات وصول وحسابات ومعلومات', 'starting with a client: access, accounts and information'), ex: 'Access checklist' },
        { t: 'SLA', m: B('اتفاق على وقت الرد ومستوى الخدمة', 'an agreement on response time and service level'), ex: 'Reply within 1 business day' },
        { t: 'testimonial', m: B('رأي عميل راضٍ تعرضه', 'a happy client\'s review you can show'), ex: '"Saved us 10 hours a week."' },
        { t: 'upsell', m: B('عرض عمل إضافي على عميل حالي', 'offering extra work to an existing client'), ex: 'Add AI replies next month' }],
      read: ['lib:n8n Docs: Securing n8n'],
      challenge: B('أنشئ «client kit»: onboarding checklist، وhandover template، وSLA، وبريد طلب testimonial — جاهزة لأي عميل.', 'Build a "client kit": an onboarding checklist, a handover template, an SLA and a testimonial-request email — ready for any client.'),
      quiz: [
        { q: B('تبقى الـ workflows بعد التسليم على:', 'After delivery, workflows live on:'), o: [B('حساب العميل', 'the client\'s account'), B('لابتوبك', 'your laptop'), B('مكان مجهول', 'somewhere unknown')], a: 0, why: B('ملكه هو.', 'They own it.') },
        { q: B('SLA يحدد:', 'An SLA defines:'), o: [B('وقت الرد ومستوى الخدمة', 'response time and service level'), B('لون الموقع', 'the site colour'), B('اسم الـ workflow', 'the workflow name')], a: 0, why: B('اتفاق.', 'An agreement.') },
        { q: B('ينجح التدريب عندما:', 'Training works when:'), o: [B('ينفّذ العميل الشيء بنفسه', 'the client did it themselves'), B('يكون الفيديو طويلاً', 'the video is long'), B('تنفّذه أنت', 'you did it')], a: 0, why: B('استقلالية.', 'Independence.') }
      ] },

    { title: B('المشروع النهائي', 'The capstone project'),
      goal: B('تبني نظام أتمتة كاملاً لنشاط تجاري من الصفر حتى التسليم، بكل ما تعلمته في 24 أسبوعاً.', 'Build a complete automation system for a business from scratch to handover, using everything from the 24 weeks.'),
      learn: [
        { h: B('المتطلبات', 'Requirements'),
          p: B('اختر نشاطاً تجارياً (عيادة، متجر، مكتب عقارات…). يجب أن يحتوي النظام على: webhook أو form، وقاعدة بيانات، وAI agent بأداة واحدة على الأقل، وتنبيهات، وerror handling، وتقرير دوري، وخادم مع HTTPS وbackup.', 'Pick a business (clinic, shop, real estate office…). The system must include: a webhook or form, a database, an AI agent with at least one tool, notifications, error handling, a scheduled report, and a server with HTTPS and backups.'),
          ex: 'Clinic: booking form → Postgres → AI confirms on WhatsApp → daily report' },
        { h: B('الخطة', 'The plan'),
          p: B('ابدأ بـ architecture diagram، وقسّم إلى milestones (يوم لكل جزء)، واختبر كل جزء وحده بـ pinned data قبل الربط.', 'Start with an architecture diagram, split into milestones (a day per part), and test each part alone with pinned data before connecting them.'),
          ex: 'M1 intake · M2 DB · M3 AI · M4 alerts+errors · M5 report · M6 deploy' },
        { h: B('التقييم', 'Assessment'),
          p: B('قيّم نفسك: هل يعمل end-to-end؟ هل الأخطاء معالَجة؟ هل الأسرار آمنة؟ هل هناك backup مجرَّب؟ هل يكفي التوثيق ليشغّله شخص آخر؟ هل يشرح الفيديو القيمة في دقيقتين؟', 'Grade yourself: does it work end-to-end? Are errors handled? Are secrets safe? Is there a tested backup? Would the docs let someone else run it? Does the video explain the value in two minutes?'),
          ex: '6 checks × 1 point — aim for 6/6' }
      ],
      practice: [
        B('اختر النشاط التجاري واكتب المشكلة في 3 جمل.', 'Pick the business and write the problem in 3 sentences.'),
        B('ارسم الـ architecture diagram.', 'Draw the architecture diagram.'),
        B('ابنِ أول milestone واختبره.', 'Build the first milestone and test it.'),
        B('اكتب قائمة المعايير الـ 6 وقيّم نفسك في نهاية اليوم.', 'Write the 6-point checklist and grade yourself at the end of the day.')
      ],
      words: [
        { t: 'capstone project', m: B('مشروع نهائي يجمع كل ما تعلمته', 'a final project combining everything learned'), ex: 'Clinic automation system' },
        { t: 'architecture diagram', m: B('رسم يوضح أجزاء النظام وكيف تتخاطب', 'a drawing of the system parts and how they talk'), ex: 'Form → n8n → DB → AI → WhatsApp' },
        { t: 'end-to-end', m: B('من الخطوة الأولى إلى الأخيرة', 'from the first step to the last'), ex: 'Test the whole flow end-to-end.' },
        { t: 'requirements', m: B('الأشياء التي يجب أن يؤديها النظام', 'what the system must do'), ex: 'Must confirm within 5 minutes' },
        { t: 'demo', m: B('عرض عملي للنظام وهو يعمل', 'a live showing of the system working'), ex: '2-minute demo video' }],
      read: [{ t: 'n8n Docs: Courses (Level 2)', url: 'https://docs.n8n.io/courses/level-two/', what: B('راجع المفاهيم المتقدمة قبل أن تبني.', 'Review advanced concepts before building.') }],
      challenge: B('أكمل المشروع end-to-end، وأعدّ handover doc، وفيديو demo مدته دقيقتان، وضعه أول مشروع في الـ portfolio.', 'Finish the project end-to-end, write a handover doc and a two-minute demo video, and make it the first project in your portfolio.'),
      quiz: [
        { q: B('قبل ربط الأجزاء:', 'Before connecting the parts:'), o: [B('اختبر كل جزء وحده', 'test each part alone'), B('اربط الكل مرة واحدة', 'connect everything at once'), B('أرسل إلى العميل', 'send it to the client')], a: 0, why: B('أسهل في الإصلاح.', 'Easier to fix.') },
        { q: B('end-to-end تعني:', 'end-to-end means:'), o: [B('من الخطوة الأولى إلى الأخيرة', 'from first step to last'), B('آخر يوم', 'the last day'), B('نهاية الكود', 'the end of the code')], a: 0, why: B('التدفق كله.', 'The whole flow.') },
        { q: B('أول شيء في المشروع:', 'The first thing in the project:'), o: [B('المشكلة والـ diagram', 'the problem and the diagram'), B('الـ nodes', 'the nodes'), B('الفاتورة', 'the invoice')], a: 0, why: B('تخطيط.', 'Planning.') }
      ] },

    { title: B('المراجعة النهائية والاختبار', 'Final review and test'),
      goal: B('راجع الأسبوع الأخير، وسلّم المشروع النهائي، وأدِّ الاختبار. إذا حصلت على 70% أو أكثر، فقد أنهيت رحلة الـ 24 أسبوعاً.', 'Review the last week, hand in the capstone, and take the test. Score 70% or more and you\'ve completed the 24-week journey.'),
      review: [
        B('portfolio فيه 3 case studies بنتائج رقمية.', 'A portfolio of 3 case studies with results in numbers.'),
        B('أين العمل، والعرض، ومكالمة الاكتشاف، والـ scope.', 'Where work is, the proposal, the discovery call and scope.'),
        B('التسعير (ساعة/مشروع/قيمة)، والمقدم، والعقد، والـ retainer.', 'Pricing (hourly/project/value), deposits, the contract and retainers.'),
        B('التسليم والتدريب والـ SLA والـ testimonial.', 'Handover, training, SLA and testimonials.'),
        B('المشروع النهائي end-to-end.', 'The end-to-end capstone project.')
      ],
      project: B('سلّم المشروع النهائي كاملاً: النظام يعمل على خادم مع HTTPS، والـ workflows في Git، وhandover doc، وفيديو demo، وcase study في الـ portfolio، وعرض سعر لعميل حقيقي بالفكرة نفسها. مبروك — أنت جاهز للعمل.',
                 'Deliver the full capstone: the system running on an HTTPS server, workflows in Git, a handover doc, a demo video, a case study in your portfolio, and a price proposal to a real client for the same idea. Congratulations — you\'re ready to work.'),
      test: [
        { q: B('case study القوي فيه:', 'A strong case study has:'), o: [B('المشكلة والحل والنتيجة بالأرقام', 'problem, solution and a result in numbers'), B('كود فقط', 'only code'), B('اسم العميل وبياناته', 'the client\'s name and data')], a: 0, why: B('نتيجة.', 'Results.') },
        { q: B('value proposition:', 'A value proposition:'), o: [B('ما الذي تحله ولمن', 'what you solve and for whom'), B('سعرك', 'your price'), B('سيرتك الذاتية', 'your CV')], a: 0, why: B('جملة واحدة.', 'One sentence.') },
        { q: B('niche يساعدك:', 'A niche helps you:'), o: [B('أن تصبح الخبير في مجال', 'become the expert in one field'), B('أن تعمل في كل شيء', 'do everything'), B('أن ترفع السعر من دون سبب', 'overcharge for no reason')], a: 0, why: B('تخصص.', 'Specialisation.') },
        { q: B('يبدأ العرض بـ:', 'A proposal starts with:'), o: [B('مشكلة العميل', 'the client\'s problem'), B('خبرتك', 'your experience'), B('السعر', 'the price')], a: 0, why: B('فهم.', 'Understanding.') },
        { q: B('مكالمة الاكتشاف قبل:', 'The discovery call comes before:'), o: [B('التسعير', 'pricing'), B('التسليم', 'handover'), B('الـ testimonial', 'the testimonial')], a: 0, why: B('تفهم أولاً.', 'Understand first.') },
        { q: B('تسعير حسب ما يوفّره العميل:', 'Pricing by what the client saves:'), o: ['value-based pricing', 'hourly', 'free'], a: 0, why: B('قيمة.', 'Value.') },
        { q: B('دفعة مع كل مرحلة:', 'A payment with each stage:'), o: ['milestone', 'retainer', 'SLA'], a: 0, why: B('مراحل.', 'Stages.') },
        { q: B('طلب خارج الـ scope:', 'A request outside scope:'), o: ['change request', B('مجاناً', 'free'), B('تجاهله', 'ignore it')], a: 0, why: B('سعر جديد.', 'A new price.') },
        { q: B('تبقى الـ credentials بعد التسليم:', 'After handover, credentials are:'), o: [B('باسم العميل', 'in the client\'s name'), B('باسمك', 'in your name'), B('في محادثة', 'in a chat')], a: 0, why: B('ملكه هو.', 'They own them.') },
        { q: B('SLA:', 'SLA:'), o: [B('اتفاق وقت الرد', 'a response-time agreement'), B('نوع خادم', 'a server type'), B('لغة برمجة', 'a programming language')], a: 0, why: B('خدمة.', 'Service.') },
        { q: B('عميل راضٍ بعد أسبوعين:', 'A happy client after two weeks:'), o: [B('اطلب testimonial', 'ask for a testimonial'), B('اختفي', 'disappear'), B('ارفع السعر', 'raise the price')], a: 0, why: B('سمعة.', 'Reputation.') },
        { q: B('يجب تجربة المشروع النهائي:', 'The capstone must be tested:'), o: ['end-to-end', B('جزء واحد', 'one part'), B('غير ضروري', 'not at all')], a: 0, why: B('التدفق كله.', 'The whole flow.') }
      ] }
  ]
};
