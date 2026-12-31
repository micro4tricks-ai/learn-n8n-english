// modules.html: freelancing (type «module», assets/js/modules.js). The numbers are made up for the exercise,
// not market rates; examples with `run` were run when written. No legal or tax claims of our own.
SECTIONS.add({
  page: 'modules', id: 'freelance', order: 22, kind: 'ls', type: 'module',
  title: { ar: 'العمل الحر', en: 'Freelancing' },
  desc: { ar: 'كيف تحدد العمل وتسعّره وتتفق عليه وتسلّمه. الأرقام في الأمثلة للتدريب فقط، وليست أسعار السوق. العقود والضرائب تختلف من بلد إلى آخر، فارجع إلى قواعد بلدك وشروط المنصة التي تعمل عليها.', en: 'How to scope work, price it, agree on it and hand it over. The numbers in the examples are for practice, not market rates. Contracts and taxes differ by country, so check your country’s rules and your platform’s terms.' },
  items: [
    { t: { ar: 'تحديد نطاق العمل', en: 'Scoping the work' },
      body: { ar: 'قبل أي سعر اسأل: ما المشكلة؟ كيف تُحل الآن؟ ما المدخلات والمخرجات؟ من سيوافق على العمل؟ ثم اكتب ما هو **مشمول** وما هو **غير مشمول** ومعيار القبول.', en: 'Before any price ask: what is the problem? How is it solved today? What goes in and what comes out? Who accepts the work? Then write what is **in**, what is **out**, and the acceptance test.' },
      ex: [{ code: { ar: 'المشكلة: نسخ الطلبات من البريد إلى الشيت يدوياً.\nمشمول: قراءة رسائل الطلبات، إضافة صف لكل طلب، تنبيه عند الفشل.\nغير مشمول: تصميم متجر، استيراد الطلبات القديمة.\nالقبول: 10 رسائل تجريبية تظهر كلها بشكل صحيح في الشيت.\nمطلوب من العميل: صلاحية على البريد والشيت.', en: 'Problem: orders are copied from email to a sheet by hand.\nIn: read order emails, add one row per order, alert on failure.\nOut: shop design, importing old orders.\nAcceptance: 10 test emails all appear correctly in the sheet.\nNeeded from the client: access to the mailbox and the sheet.' } }] },
    { t: { ar: 'حساب السعر', en: 'Working out the price' },
      body: { ar: 'سعر الساعة التقريبي = (الدخل السنوي المطلوب + المصاريف) ÷ الساعات **المدفوعة** (لا كل ساعات العمل: هناك بحث عن عملاء ومراسلات). وللسعر الثابت: الساعات × السعر + هامش للمفاجآت.', en: 'A rough hourly rate = (the yearly income you need + costs) ÷ your **billable** hours (not every working hour: finding clients and writing to them are unpaid). For a fixed price: hours × rate + a margin for surprises.' },
      ex: [{ run: 'py', code: String.raw`income, costs = 12000, 1500      # per year, example numbers
weeks, billable_per_week = 46, 20
rate = (income + costs) / (weeks * billable_per_week)
print(f"hourly: {rate:.2f}")

hours, margin = 30, 0.2
print(f"fixed:  {hours * rate * (1 + margin):.0f}")`, out: 'hourly: 14.67\nfixed:  528' }] },
    { t: { ar: 'العرض', en: 'The proposal' },
      body: { ar: 'صفحة واحدة تكفي: فهمك للمشكلة، الحل، المشمول وغير المشمول، المدة، السعر والدفعات، ومدة صلاحية العرض.', en: 'One page is enough: your understanding of the problem, the solution, what is in and out, the timeline, the price and payments, and how long the offer is valid.' } },
    { t: { ar: 'الاتفاق والدفعات', en: 'The agreement and payments' },
      body: { ar: 'اكتب الاتفاق قبل العمل: النطاق، الدفعات، عدد جولات التعديل، ملكية الكود، وكيف ينهي أي طرف الاتفاق. قسّم المبلغ على مراحل، وابدأ بعد العربون. إذا كنت على منصة، فاجعل الدفع من داخلها واقرأ شروطها.', en: 'Put the agreement in writing before the work: scope, payments, the number of revision rounds, who owns the code, and how either side can end it. Split the amount into milestones and start after the deposit. On a platform, keep payment inside it and read its terms.' },
      ex: [{ run: 'node', code: String.raw`const total = 528;
const plan = [["deposit", 40], ["working demo", 40], ["handover", 20]];
for (const [name, percent] of plan) {
  console.log(name, (total * percent / 100).toFixed(2));
}`, out: 'deposit 211.20\nworking demo 211.20\nhandover 105.60' }] },
    { t: { ar: 'التسليم', en: 'Handover' },
      body: { ar: 'سلّم الكود أو الـ workflow، وشرح تشغيل قصيراً، وكيف يعرف أن شيئاً توقف، ومدة دعم مكتوبة. تكون الحسابات والمفاتيح باسم العميل، وامسح صلاحياتك عندما تنتهي.', en: 'Hand over the code or workflow, a short running guide, how to tell that something stopped, and a written support period. Accounts and keys stay in the client’s name, and remove your own access when you finish.' } }
  ],
  mistakes: [
    { t: { ar: 'التسعير قبل فهم العمل', en: 'Pricing before understanding' },
      body: { ar: 'إذا لم يكن المطلوب واضحاً، فبع مرحلة اكتشاف صغيرة مدفوعة أولاً.', en: 'If the request is unclear, sell a small paid discovery step first.' } },
    { t: { ar: 'تعديلات دون حدود', en: 'Unlimited changes' },
      body: { ar: 'أي طلب خارج النطاق يُكتب ويُسعَّر قبل أن تنفذه.', en: 'Anything outside the scope is written down and priced before you do it.' } },
    { t: { ar: 'إنجاز العمل كله دون دفعة', en: 'All the work with no payment' },
      body: { ar: 'اتفق على عربون ومراحل، ولا تسلّم النسخة النهائية قبل الدفعة المتفق عليها.', en: 'Agree on a deposit and milestones, and do not release the final version before the agreed payment.' } },
    { t: { ar: 'استلام كلمات المرور في المحادثة', en: 'Taking passwords over chat' },
      body: { ar: 'اطلب دعوة بحساب لك بأقل صلاحيات، أو مفتاح API يستطيع إلغاءه.', en: 'Ask to be invited with your own account and the least access, or for an API key they can revoke.' } }
  ],
  tasks: [
    { q: { ar: 'تحتاج إلى 9000 في السنة ومصاريفك 1000، وتحاسب على 25 ساعة في الأسبوع لمدة 40 أسبوعاً. كم سعر الساعة؟', en: 'You need 9000 a year, your costs are 1000, and you bill 25 hours a week for 40 weeks. What is your hourly rate?' },
      ex: [{ run: 'py', code: String.raw`print((9000 + 1000) / (25 * 40))`, out: '10.0' }] },
    { q: { ar: 'عميل قال: «عايز بوت تليجرام يرد على العملاء». اكتب 3 أسئلة قبل أن تسعّر.', en: 'A client says «I want a Telegram bot that answers customers». Write 3 questions to ask before pricing.' },
      a: { ar: '- ما أكثر الأسئلة التي تأتي، وأين الإجابات مكتوبة؟\n- ماذا يفعل البوت عندما لا يعرف الإجابة، ومن يستلم؟\n- كم رسالة في اليوم، ومن سيدفع تكلفة الخدمات الخارجية؟', en: '- Which questions come most, and where are the answers written?\n- What should the bot do when it does not know, and who takes over?\n- How many messages a day, and who pays for outside services?' } },
    { q: { ar: 'بعد التسليم طلب العميل تقريراً أسبوعياً لم يكن في الاتفاق. رد عليه في 3 سطور.', en: 'After delivery the client asks for a weekly report that was not agreed. Reply in 3 lines.' },
      a: { ar: 'رحّب، ووضّح أنها إضافة، وقدّم السعر والمدة.', en: 'Welcome the idea, say it is an addition, and give a price and a date.' },
      ex: [{ code: 'Good idea. The weekly report is outside our agreed scope,\nso I can add it as a small extra: 4 hours, ready by Thursday.\nShall I send you the price to approve?' }] }
  ],
  weeks: [['n8n', 24, 2], ['n8n', 45, 1], ['js', 47, 2], ['english', 39, 1]],
  links: [
    { t: { ar: 'مستقل: شروط الاستخدام', en: 'Mostaql: terms of use (Arabic)' }, url: 'https://mostaql.com/p/terms' },
    { t: { ar: 'خمسات: شروط الاستخدام', en: 'Khamsat: terms of use (Arabic)' }, url: 'https://khamsat.com/terms' },
    { t: 'GOV.UK: Working for yourself', url: 'https://www.gov.uk/working-for-yourself' },
    { t: 'IRS: Self-employed individuals', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employed-individuals-tax-center' },
    { t: 'SBA: Launch your business', url: 'https://www.sba.gov/business-guide/launch-your-business' },
    { t: 'WIPO: Copyright', url: 'https://www.wipo.int/en/web/copyright' }
  ]
});
