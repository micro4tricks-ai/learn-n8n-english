// Sections of review.html. The types (srs, mistakes, stats, backup) live in assets/js/review.js.
SECTIONS.add({
  page: 'review', id: 'today', order: 1, type: 'srs',
  title: { ar: 'مراجعة اليوم', en: "Today's review" },
  nav: { ar: 'مراجعة اليوم', en: 'Today' },
  desc: {
    ar: 'كل يوم 10–15 دقيقة. تظهر لك البطاقة في الوقت الذي يسبق نسيانها تماماً، بخوارزمية **FSRS** (المستخدمة في Anki). انظر إلى الكلمة، وتذكّر معناها **قبل** أن تقلب، ثم قيّم نفسك بصدق: تتعلم الخوارزمية من تقييمك.',
    en: 'Ten to fifteen minutes a day. Each card comes back just before you would forget it, scheduled by **FSRS** (the same algorithm as Anki). Look at the word, recall the meaning **before** you flip, then rate yourself honestly: the algorithm learns from your ratings.'
  }
});
SECTIONS.add({
  page: 'review', id: 'mistakes', order: 2, type: 'mistakes',
  title: { ar: 'دفتر الأخطاء', en: 'Mistakes notebook' },
  desc: {
    ar: 'يُسجَّل هنا تلقائياً أي سؤال أخطأت فيه في الرحلة أو الامتحانات أو اختبارات القواعد. أجب عنه إجابة صحيحة مرتين في يومين مختلفين فيُحذف. تأتي الأسئلة مختلطة من موضوعات مختلفة، وهذا يثبّت المعلومة أكثر من مراجعة موضوع واحد.',
    en: 'Every question you get wrong in the journey, the exams or the grammar quizzes lands here by itself. Answer it right on two different days and it leaves. Questions come mixed from different topics, which makes them stick better than reviewing one topic at a time.'
  }
});
SECTIONS.add({
  page: 'review', id: 'stats', order: 3, type: 'stats',
  title: { ar: 'إحصائياتي', en: 'My stats' },
  desc: {
    ar: 'أيام مذاكرتك، وأفضل درجة في كل اختبار أسبوعي في الرحلتين، ونقاط ضعفك من دفتر الأخطاء.',
    en: 'Your study days, your best score in every weekly test of both journeys, and your weak spots from the mistakes notebook.'
  }
});
SECTIONS.add({
  page: 'review', id: 'backup', order: 4, type: 'backup',
  title: { ar: 'نسخة احتياطية واستخدام بدون إنترنت', en: 'Backup and offline use' },
  nav: { ar: 'نسخة احتياطية', en: 'Backup' },
  desc: {
    ar: 'نزّل كل تقدّمك في ملف واحد واستعده على أي جهاز أو متصفح، حتى بدون حساب. ويمكنك تحميل الموقع كله لتذاكر بدون إنترنت.',
    en: 'Download all your progress as one file and restore it on any device or browser, even without an account. You can also keep the whole site for studying offline.'
  }
});
