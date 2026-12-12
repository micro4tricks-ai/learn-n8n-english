const B = (ar, en) => ({ ar, en });
module.exports = {
  options: {
    d1q0: [B('الموعد الذي سيُسلَّم فيه العمل', 'the date on which the work is delivered'), B('شركة الشحن', 'a courier company'), B('المبلغ الذي سيدفعه العميل في البداية', 'the first payment the client makes')],
    d1q1: ['No. That was never part of it, so stop asking.', 'OK, I will add it for free.', 'Maybe, I will see.'],
    d1q2: ['1200$USD', 'USD$ 1.200', '1.200 dollars$'],
    d2q0: [B('خصم على السعر', 'a discount on the price'), B('فاتورة بالمبلغ المطلوب', 'an invoice for the amount due'), B('رسوم خدمة إضافية', 'an extra service fee')],
    d2q1: ['poor quality', 'worthless', 'low'],
    d2q2: ['a Python small new script', 'a small Python new script', 'a Python new small script'],
    d3q0: ['OK, 30% off, no problem at all.', 'We can offer 30% off, and you do not need to do anything for us.', 'Fine, it\'s free.'],
    d3q1: [B('موافقون على هذا السعر', 'we agree to this price'), B('ليس عندنا أي مال إطلاقًا', 'we have no money at all'), B('ميزانيتنا أكبر من السعر', 'our budget is bigger than the price')],
    d3q2: [B('ثالث شهر في السنة', 'the third month of the year'), B('ثلاثة أسابيع', 'three weeks'), B('ثالث يوم في الأسبوع', 'the third day of the week')],
    d4q0: ['Sure, no problem! You will have everything tomorrow.', 'That is impossible. Find another developer.', 'Maybe.'],
    d4q1: [B('تقابل شخصًا في موعد', 'meet someone at a set time'), B('تلغي الموعد النهائي', 'cancel the final date'), B('تؤجّل الموعد', 'move the date to later')],
    d4q2: ['employment', 'utility', 'usage'],
    d5q0: [B('نصف المبلغ بعد التسليم', 'half the amount after delivery'), B('خصم 50% على السعر', 'a 50% discount on the price'), B('زيادة 50% في حالة الاستعجال', 'a 50% extra fee for rush work')],
    d5q1: [B('لا تغيّر أي شيء', 'don\'t change anything'), B('أعد إليّ المال كله', 'give me all the money back'), B('صرف المال إلى فكة صغيرة', 'split it into small coins')],
    d5q2: ['Hey you, listen:', 'Why is it so expensive?', 'I am still waiting for you to send me the money:'],

    t0: ['fix your issue', 'follow your instructions', 'finish your invoice'],
    t1: ['Please login to your account.', 'Please log-in to your account.', 'Please logging in to your account.'],
    t2: [B('حياتك الشخصية وإجازتك القادمة', 'your personal life and next holiday'), B('كل الكود الذي كتبته', 'all the code you have written'), B('رأيك في باقي الفريق', 'your opinion of the rest of the team')],
    t3: ['She said me the demo went well.', 'She told that me the demo went well.', 'She said to that me the demo went well.'],
    t4: ['This is terrible. Did you even think?', 'Fix it.', 'I would never write code like this, sorry.'],
    t5: ['constant time', 'quadratic time', 'logarithmic time'],
    t6: [B('هذا الكود لا يعمل إطلاقًا', 'this code does not work at all'), B('خارج المكتب ولن يرد', 'out of the office and not replying'), B('أغلى من ميزانية العميل', 'more expensive than the client\'s budget')],
    t7: ['OK, half price.', 'Fine, we will add it all for free.', 'No discount. Never. Take it or leave it.'],
    t8: ['No way.', 'Maybe, we will see what happens.', 'Yes of course, Friday is fine, even though it is not possible.'],
    t9: [B('شيء تأخذه مجانًا بالكامل', 'something you get completely free'), B('خصم على الاشتراك السنوي', 'a discount on a yearly plan'), B('المال الذي يعود إليك', 'money returned to you')],
    t10: ['The price is 500$USD include discount.', 'Price 500 including.', 'The price are USD 500 with include 10% discount.'],
    t11: [B('شكوى من تأخر المورّد', 'a complaint about a late supplier'), B('اعتذار عن خطأ', 'an apology for a mistake'), B('أول رسالة إلى عميل لا تعرفه بعد', 'a first message to a new contact')]
  },
  test: [
    { q: B('في الـ proposal، كيف يُكتب قسم Problem بشكل أفضل؟', 'In a proposal, how is the Problem section best written?'), o: [B('بمصطلحات تقنية معقدة', 'in complex technical terms'), B('بكلام العميل نفسه', 'in the client\'s own words'), B('بقائمة أسعار', 'as a list of prices'), B('بسيرتك الذاتية', 'as your career history')], a: 1, why: B('المشكلة بكلام العميل ليشعر أنك تفهمه.', 'Use the client\'s words so he sees you understand him.') },
    { q: B('`Price: USD 600, 50% upfront.` كم يدفع العميل قبل البداية؟', '`Price: USD 600, 50% upfront.` How much does the client pay before the work starts?'), o: ['USD 50', 'USD 600', 'USD 300', 'USD 550'], a: 2, why: B('50% من 600 = 300 مقدمًا.', 'Half of 600 is 300, paid in advance.') },
    { q: B('لماذا تكتب قسم «Out of scope»؟', 'Why do you write an "Out of scope" section?'), o: [B('لكي تحمي نفسك من زيادة المطالب', 'to protect yourself from scope creep'), B('لكي يبدو العرض أطول', 'to make the proposal look longer'), B('لكي ترفع السعر من دون أن يلاحظ', 'to raise the price without notice'), B('لكي ترفض أي كلام مع العميل', 'to refuse any talk with the client')], a: 0, why: B('يحدد ما لن تنفذه فيمنع scope creep.', 'It states what you will not do, so the scope cannot grow quietly.') },
    { q: B('أيّ جملة مكتوبة بشكل صحيح في كتابة العمل؟', 'Which sentence is correct in work writing?'), o: ['3 tests failed and nine passed.', 'Three tests was failed and 9 passed.', 'Three test failed and nine passed.', 'Three tests failed and nine passed.'], a: 3, why: B('لا تبدأ الجملة برقم، ومن واحد إلى تسعة تُكتب بالحروف.', 'Do not start a sentence with a digit, and write one to nine as words.') },
    { q: B('يدفع العميل 500 للأداة، وتدفع أنت 80 للاستضافة. الـ 80 بالنسبة لك:', 'The client pays 500 for the tool and you pay 80 for hosting. For you, the 80 is a:'), o: ['price', 'cost', 'discount', 'refund'], a: 1, why: B('price هو الذي تطلبه، وcost هو الذي تدفعه أنت.', 'Price is what you ask for; cost is what you pay.') },
    { q: B('«The subscription renews monthly.» معناها:', '"The subscription renews monthly." means:'), o: [B('ينتهي بعد شهر ولا يتجدد', 'it ends after one month for good'), B('تدفع مرة واحدة فقط', 'you pay only once'), B('يتجدد كل شهر', 'it starts again every month'), B('يتجدد كل سنة', 'it starts again every year')], a: 2, why: B('renew monthly = يتجدد كل شهر.', 'To renew monthly is to start again each month.') },
    { q: B('`We offer a full refund within 14 days.` طلب العميل ماله بعد 20 يومًا. يعني:', '`We offer a full refund within 14 days.` A client asks for his money after 20 days. This means:'), o: [B('خارج مدة الاسترجاع المتاحة', 'he is outside the refund period'), B('من حقه أن يأخذ المبلغ كله', 'he has a right to the full amount'), B('يأخذ خصم 14%', 'he gets a 14% discount'), B('المدة لم تبدأ بعد', 'the period has not started yet')], a: 0, why: B('within 14 days = خلال 14 يومًا فقط.', '"Within 14 days" means no later than 14 days.') },
    { q: B('«Let\'s meet in the middle.» في التفاوض معناها:', 'In a negotiation, "Let\'s meet in the middle." means:'), o: [B('نتقابل في وسط المدينة', 'let us meet in the city centre'), B('نؤجّل إلى منتصف الشهر', 'let us wait until mid-month'), B('نلغي الاتفاق', 'let us cancel the deal'), B('يتنازل كل طرف قليلًا', 'let us each give up a little')], a: 3, why: B('حل وسط بين السعرين.', 'It proposes a compromise between the two positions.') },
    { q: B('ملفاتك تكتب color بالأمريكي. الجملة المتسقة:', 'Your docs use American spelling such as color. The consistent sentence:'), o: ['Organise the colors in the centre.', 'Organize the colors in the center.', 'Organize the colours in the centre.', 'Organise the colours in the center.'], a: 1, why: B('كلها أمريكي: organize, colors, center.', 'All American: organize, colors, center.') },
    { q: B('«The plan is billed annually.» يعني الدفع:', '"The plan is billed annually." means you pay:'), o: [B('كل شهر', 'every month'), B('كل ربع سنة', 'every quarter'), B('مرة في السنة', 'once a year'), B('مرتين في الأسبوع', 'twice a week')], a: 2, why: B('annually = سنويًا.', 'Annually means once a year.') },
    { q: B('«I\'ll delegate the testing to Nour.» معناها:', '"I\'ll delegate the testing to Nour." means:'), o: [B('سأكلّف نور بالاختبار', 'I will give Nour the testing to do'), B('سأقوم بالاختبار بدلًا من نور', 'I will do the testing instead of Nour'), B('سأختبر عمل نور', 'I will test the work that Nour did'), B('سألغي الاختبار من أجل نور', 'I will cancel the testing for Nour')], a: 0, why: B('delegate = تسليم المهمة إلى شخص آخر.', 'To delegate is to give a task to someone else.') },
    { q: B('اختر الصحيح في رسالة رسمية: `___ is responsible for the release?`', 'Choose the correct word: `___ is responsible for the release?`'), o: ['Whom', 'Whose', 'Which person who', 'Who'], a: 3, why: B('who للفاعل، whom للمفعول.', '"Who" is the subject and "whom" is the object.') },
    { q: B('دفعت في المتجر وتريد ورقة تثبت الدفع. تطلب:', 'You have paid and want proof of payment. You ask for the:'), o: ['recipe', 'receipt', 'reception', 'budget'], a: 1, why: B('receipt = إيصال الدفع. recipe = وصفة أكل.', 'A receipt proves you paid; a recipe is for cooking.') },
    { q: B('في المطعم «Should I leave a tip?» تسأل عن:', 'In a restaurant, "Should I leave a tip?" asks about:'), o: [B('نصيحة للطباخ', 'advice for the cook'), B('فاتورة الطعام', 'the bill for the meal'), B('إكرامية لمن خدمك', 'extra money for the server'), B('حجز للمرة الجاية', 'a booking for next time')], a: 2, why: B('tip = إكرامية.', 'A tip is extra money for service.') }
  ]
};
