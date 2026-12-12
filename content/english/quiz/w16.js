const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {
    d1q0: [B('الميعاد اللي هيتسلّم فيه الشغل', 'the date on which the work is delivered'), B('شركة الشحن', 'a courier company'), B('المبلغ اللي العميل هيدفعه في الأول', 'the first payment the client makes')],
    d1q1: ['No. That was never part of it, so stop asking.', 'OK, I will add it for free.', 'Maybe, I will see.'],
    d1q2: ['1200$USD', 'USD$ 1.200', '1.200 dollars$'],
    d2q0: [B('خصم على السعر', 'a discount on the price'), B('فاتورة بالمبلغ المطلوب', 'an invoice for the amount due'), B('رسوم خدمة زيادة', 'an extra service fee')],
    d2q1: ['poor quality', 'worthless', 'low'],
    d2q2: ['a Python small new script', 'a small Python new script', 'a Python new small script'],
    d3q0: ['OK, 30% off, no problem at all.', 'We can offer 30% off, and you do not need to do anything for us.', 'Fine, it\'s free.'],
    d3q1: [B('موافقين على السعر ده', 'we agree to this price'), B('معندناش أي فلوس خالص', 'we have no money at all'), B('ميزانيتنا أكبر من السعر', 'our budget is bigger than the price')],
    d3q2: [B('تالت شهر في السنة', 'the third month of the year'), B('تلات أسابيع', 'three weeks'), B('تالت يوم في الأسبوع', 'the third day of the week')],
    d4q0: ['Sure, no problem! You will have everything tomorrow.', 'That is impossible. Find another developer.', 'Maybe.'],
    d4q1: [B('تقابل حد في ميعاد', 'meet someone at a set time'), B('تلغي الموعد النهائي', 'cancel the final date'), B('تأجّل الموعد', 'move the date to later')],
    d4q2: ['employment', 'utility', 'usage'],
    d5q0: [B('نص المبلغ بعد التسليم', 'half the amount after delivery'), B('خصم 50% على السعر', 'a 50% discount on the price'), B('زيادة 50% لو فيه استعجال', 'a 50% extra fee for rush work')],
    d5q1: [B('متغيّرش أي حاجة', 'don\'t change anything'), B('رجّعلي الفلوس كلها', 'give me all the money back'), B('فك الفلوس لفكة صغيرة', 'split it into small coins')],
    d5q2: ['Hey you, listen:', 'Why is it so expensive?', 'I am still waiting for you to send me the money:'],

    t0: ['fix your issue', 'follow your instructions', 'finish your invoice'],
    t1: ['Please login to your account.', 'Please log-in to your account.', 'Please logging in to your account.'],
    t2: [B('حياتك الشخصية وإجازتك الجاية', 'your personal life and next holiday'), B('كل الكود اللي كتبته', 'all the code you have written'), B('رأيك في باقي الفريق', 'your opinion of the rest of the team')],
    t3: ['She said me the demo went well.', 'She told that me the demo went well.', 'She said to that me the demo went well.'],
    t4: ['This is terrible. Did you even think?', 'Fix it.', 'I would never write code like this, sorry.'],
    t5: ['constant time', 'quadratic time', 'logarithmic time'],
    t6: [B('الكود ده مش شغال خالص', 'this code does not work at all'), B('بره المكتب ومش هيرد', 'out of the office and not replying'), B('أغلى من ميزانية العميل', 'more expensive than the client\'s budget')],
    t7: ['OK, half price.', 'Fine, we will add it all for free.', 'No discount. Never. Take it or leave it.'],
    t8: ['No way.', 'Maybe, we will see what happens.', 'Yes of course, Friday is fine, even though it is not possible.'],
    t9: [B('حاجة بتاخدها مجانًا بالكامل', 'something you get completely free'), B('خصم على الاشتراك السنوي', 'a discount on a yearly plan'), B('الفلوس اللي بترجعلك', 'money returned to you')],
    t10: ['The price is 500$USD include discount.', 'Price 500 including.', 'The price are USD 500 with include 10% discount.'],
    t11: [B('شكوى من تأخير المورّد', 'a complaint about a late supplier'), B('اعتذار عن غلطة', 'an apology for a mistake'), B('أول رسالة لعميل لسه متعرفوش', 'a first message to a new contact')]
  },
  test: [
    { q: B('في الـ proposal، قسم Problem يتكتب إزاي أحسن؟', 'In a proposal, how is the Problem section best written?'), o: [B('بمصطلحات تقنية معقدة', 'in complex technical terms'), B('بكلام العميل نفسه', 'in the client\'s own words'), B('بقايمة أسعار', 'as a list of prices'), B('بسيرتك الذاتية', 'as your career history')], a: 1, why: B('المشكلة بكلام العميل عشان يحس إنك فاهمه.', 'Use the client\'s words so he sees you understand him.') },
    { q: B('`Price: USD 600, 50% upfront.` العميل يدفع كام قبل البداية؟', '`Price: USD 600, 50% upfront.` How much does the client pay before the work starts?'), o: ['USD 50', 'USD 600', 'USD 300', 'USD 550'], a: 2, why: B('50% من 600 = 300 مقدمًا.', 'Half of 600 is 300, paid in advance.') },
    { q: B('ليه تكتب قسم «Out of scope»؟', 'Why do you write an "Out of scope" section?'), o: [B('عشان تحمي نفسك من زيادة المطالب', 'to protect yourself from scope creep'), B('عشان تخلي العرض شكله أطول', 'to make the proposal look longer'), B('عشان ترفع السعر من غير ما يلاحظ', 'to raise the price without notice'), B('عشان ترفض أي كلام مع العميل', 'to refuse any talk with the client')], a: 0, why: B('بيحدد اللي مش هتعمله فيمنع scope creep.', 'It states what you will not do, so the scope cannot grow quietly.') },
    { q: B('أنهي جملة مكتوبة صح في كتابة شغل؟', 'Which sentence is correct in work writing?'), o: ['3 tests failed and nine passed.', 'Three tests was failed and 9 passed.', 'Three test failed and nine passed.', 'Three tests failed and nine passed.'], a: 3, why: B('متبدأش الجملة برقم، ومن واحد لتسعة يتكتبوا حروف.', 'Do not start a sentence with a digit, and write one to nine as words.') },
    { q: B('العميل بيدفع 500 للأداة، وإنت بتدفع 80 استضافة. الـ 80 بالنسبة لك:', 'The client pays 500 for the tool and you pay 80 for hosting. For you, the 80 is a:'), o: ['price', 'cost', 'discount', 'refund'], a: 1, why: B('price اللي بتطلبه، cost اللي بتدفعه إنت.', 'Price is what you ask for; cost is what you pay.') },
    { q: B('«The subscription renews monthly.» معناها:', '"The subscription renews monthly." means:'), o: [B('بيخلص بعد شهر ومش بيتجدد', 'it ends after one month for good'), B('بتدفع مرة واحدة بس', 'you pay only once'), B('بيتجدد كل شهر', 'it starts again every month'), B('بيتجدد كل سنة', 'it starts again every year')], a: 2, why: B('renew monthly = يتجدد كل شهر.', 'To renew monthly is to start again each month.') },
    { q: B('`We offer a full refund within 14 days.` العميل طلب فلوسه بعد 20 يوم. يعني:', '`We offer a full refund within 14 days.` A client asks for his money after 20 days. This means:'), o: [B('بره مدة الاسترجاع المتاحة', 'he is outside the refund period'), B('ليه حق ياخد المبلغ كله', 'he has a right to the full amount'), B('ياخد خصم 14%', 'he gets a 14% discount'), B('المدة لسه مبدأتش', 'the period has not started yet')], a: 0, why: B('within 14 days = خلال 14 يوم بس.', '"Within 14 days" means no later than 14 days.') },
    { q: B('«Let\'s meet in the middle.» في التفاوض معناها:', 'In a negotiation, "Let\'s meet in the middle." means:'), o: [B('نتقابل في نص المدينة', 'let us meet in the city centre'), B('نأجّل لنص الشهر', 'let us wait until mid-month'), B('نلغي الاتفاق', 'let us cancel the deal'), B('كل طرف يتنازل شوية', 'let us each give up a little')], a: 3, why: B('حل وسط بين السعرين.', 'It proposes a compromise between the two positions.') },
    { q: B('ملفاتك بتكتب color بالأمريكي. الجملة المتسقة:', 'Your docs use American spelling such as color. The consistent sentence:'), o: ['Organise the colors in the centre.', 'Organize the colors in the center.', 'Organize the colours in the centre.', 'Organise the colours in the center.'], a: 1, why: B('أمريكي كله: organize, colors, center.', 'All American: organize, colors, center.') },
    { q: B('«The plan is billed annually.» يعني الدفع:', '"The plan is billed annually." means you pay:'), o: [B('كل شهر', 'every month'), B('كل ربع سنة', 'every quarter'), B('مرة في السنة', 'once a year'), B('مرتين في الأسبوع', 'twice a week')], a: 2, why: B('annually = سنويًا.', 'Annually means once a year.') },
    { q: B('«I\'ll delegate the testing to Nour.» معناها:', '"I\'ll delegate the testing to Nour." means:'), o: [B('هوكّل نور تعمل الاختبار', 'I will give Nour the testing to do'), B('هعمل الاختبار بدل نور', 'I will do the testing instead of Nour'), B('هختبر شغل نور', 'I will test the work that Nour did'), B('هلغي الاختبار عشان نور', 'I will cancel the testing for Nour')], a: 0, why: B('delegate = تسلّم المهمة لحد تاني.', 'To delegate is to give a task to someone else.') },
    { q: B('اختار الصح في إيميل رسمي: `___ is responsible for the release?`', 'Choose the correct word: `___ is responsible for the release?`'), o: ['Whom', 'Whose', 'Which person who', 'Who'], a: 3, why: B('who للفاعل، whom للمفعول.', '"Who" is the subject and "whom" is the object.') },
    { q: B('دفعت في المحل وعايز ورقة تثبت الدفع. تطلب:', 'You have paid and want proof of payment. You ask for the:'), o: ['recipe', 'receipt', 'reception', 'budget'], a: 1, why: B('receipt = إيصال الدفع. recipe = وصفة أكل.', 'A receipt proves you paid; a recipe is for cooking.') },
    { q: B('في المطعم «Should I leave a tip?» بتسأل عن:', 'In a restaurant, "Should I leave a tip?" asks about:'), o: [B('نصيحة للطباخ', 'advice for the cook'), B('فاتورة الأكل', 'the bill for the meal'), B('بقشيش للي خدمك', 'extra money for the server'), B('حجز للمرة الجاية', 'a booking for next time')], a: 2, why: B('tip = بقشيش.', 'A tip is extra money for service.') }
  ]
};
