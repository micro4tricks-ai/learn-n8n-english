// Sections of about.html.
(function(){
  var R = 'https://github.com/micro4tricks-ai/learn-n8n-english';
  SECTIONS.add({
    page: 'about', id: 'project', order: 1, type: 'text', open: true,
    title: { ar: 'لماذا هذا الموقع', en: 'Why this site' },
    items: [
      { body: { ar: 'مشروع فردي مجاني من **محمود حبشي**: خطط دراسة منظمة يوماً بيوم لمن يتعلم بالعربية الأتمتة بـ `n8n`، و`Python`، و`JavaScript` والويب، والإنجليزية التقنية. هو **دليل دراسة منظم** يجمع شرحاً قصيراً وتطبيقاً واختبارات وروابط لمصادر رسمية ومجانية، وليس دورة تغني عن المشاريع الحقيقية.', en: 'A free one-person project by **Mahmoud Habashi**: day-by-day study plans, in Arabic and English, for automation with `n8n`, `Python`, `JavaScript` and the web, and technical English. It is an **organised study guide** that brings together short explanations, practice, quizzes and links to official and free sources. It does not replace real projects.' } },
      { h: { ar: 'كيف كُتب المحتوى', en: 'How the content was written' },
        body: { ar: 'كُتب الكود والمحتوى **بمساعدة أدوات الذكاء الاصطناعي**. أمثلة الكود تُشغَّل آلياً للتأكد من أنها تعمل، أما الشرح والقواعد والأسئلة **فلم يراجعها متخصص بشري بعد**. قد تجد خطأ: استخدم «بلّغ عن خطأ» وسنصححه.', en: 'The code and content were written **with the help of AI tools**. Code examples are run automatically to check that they work, but the explanations, grammar and questions **have not been reviewed by a human specialist yet**. You may find a mistake: use «Report a problem» and it will be fixed.' } },
      { h: { ar: 'ما المتوقع منك', en: 'What to expect' },
        body: { ar: 'المسار الواحد نحو 650 ساعة دراسة. يوصلك، مع التطبيق الجاد، إلى مستوى **مبتدئ قادر على أول عمل**، لا إلى خبير. وفي الإنجليزية الهدف العملي هو الاقتراب من `B2` في مجال العمل التقني لمن يبدأ من `A2`، ولا يضمن أحد مستوى بعينه؛ قِس مستواك باختبار خارجي من حين لآخر.', en: 'One journey is about 650 study hours. With serious practice it takes you to **ready for a first job**, not to expert. In English the practical aim is to approach `B2` for technical work, starting from `A2`; no level is guaranteed, so check yourself with an outside test now and then.' } },
      { h: { ar: 'المشاركة', en: 'Taking part' },
        body: { ar: 'الكود مفتوح على [GitHub](' + R + '). أنفع مساعدة: مراجعة درس واحد، أو تصحيح سؤال، أو تسجيل حوار بصوتك. انظر [دليل المساهمة](' + R + '/blob/main/CONTRIBUTING.md).', en: 'The code is open on [GitHub](' + R + '). The most useful help: review one lesson, fix one question, or record a dialogue in your own voice. See [how to contribute](' + R + '/blob/main/CONTRIBUTING.md).' } }
    ]
  });
})();
