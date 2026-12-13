/* «My achievements» page (progress.html): what you finished in the four journeys, read from this browser
 * (and from your account once it syncs), a printable summary to show (a small portfolio), and a certificate
 * for every month whose exam you passed, plus the final one, and one per passed workplace-English level exam. Section types: achieve, certs.
 * The journey outlines (content/<track>/outline.js) give the month titles; journey.js is not needed here. */
(function(){
  var J = window.JOURNEY = window.JOURNEY || {};
  if(!J.outline){ J.outlines = J.outlines || {}; J.outline = function(o){ J.outlines[o.track] = o; }; }
  var S = window.SITE, X = window.SECTIONS, B = S.B, L = S.L, esc = S.esc;
  var NAMES = { n8n: { ar: 'أتمتة n8n', en: 'n8n automation' }, english: { ar: 'الإنجليزية للمبرمجين', en: 'English for developers' },
    python: { ar: 'بايثون للأتمتة والويب', en: 'Python for automation and the web' }, js: { ar: 'جافاسكريبت والويب للأتمتة', en: 'JavaScript and the web for automation' } };
  // workplace English (work.html): module counts per level, checked against content/sections/work-*.js by smoke_pages
  var WORK = [{ id: 'a2', n: 27, t: ['مستوى A2', 'Level A2'] }, { id: 'b1', n: 24, t: ['مستوى B1', 'Level B1'] }];
  S.workTotals = WORK;
  // respectable exit points: whoever stops after month 3 or 6 has something whole, with one project to show for it
  var EXITS = {
    n8n: { 3: { ar: 'سير عمل كامل يستقبل طلباً من نموذج، ويحفظه في جدول، ويرسل تنبيهاً، ويتعامل مع الأخطاء.', en: 'A complete workflow that takes a request from a form, saves it to a sheet, sends a notice and handles errors.' },
           6: { ar: 'أتمتة تخدم عملاً حقيقياً (متجر أو عيادة مثلاً) بقاعدة بيانات وتقرير يومي ودليل تشغيل قصير.', en: 'An automation that serves a real small business, with a database, a daily report and a short run guide.' } },
    python: { 3: { ar: 'سكربت يقرأ ملفات من مجلد، وينظّف بياناتها، ويُخرج تقرير Excel، مع ملف README.', en: 'A script that reads the files in a folder, cleans their data and writes an Excel report, with a README.' },
           6: { ar: 'أداة تسحب بيانات من API، وتحفظها في قاعدة بيانات، وتعمل في موعد ثابت، ولها اختبارات.', en: 'A tool that pulls data from an API, stores it in a database, runs on a schedule and has tests.' } },
    js: { 3: { ar: 'صفحة منشورة على الإنترنت فيها نموذج يتحقق من المدخلات ويعرض النتائج دون إعادة تحميل.', en: 'A published web page with a form that checks its input and shows results without reloading.' },
           6: { ar: 'خدمة Node.js صغيرة لها صفحة أمامية، وتتصل بواجهة خارجية، ومنشورة برابط يمكن تجربته.', en: 'A small Node.js service with a front page that calls an outside API, deployed at a link people can try.' } },
    english: { 3: { ar: 'ملف README كامل بالإنجليزية لأحد مشاريعك، وثلاثة تقارير أخطاء مكتوبة بوضوح.', en: 'A complete README in English for one of your projects, and three clearly written bug reports.' },
           6: { ar: 'عرض مسجَّل مدته ثلاث دقائق بالإنجليزية لمشروعك، وصفحة تعريف مهنية، وإجابات مقابلة مكتوبة.', en: 'A recorded three-minute demo of your project in English, a professional profile and written interview answers.' } }
  };
  function exitPoint(track, m){
    var p = EXITS[track] && EXITS[track][m];
    return p ? '<p class="cert-exit"><b>' + esc(B('محطة خروج: أتممت ' + m + ' أشهر كاملة.', 'Exit point: ' + m + ' whole months done.')) + '</b> ' +
      esc(B('مشروع مقترح يُظهر ما تعلّمته: ', 'A suggested project that shows what you learned: ') + L(p)) + '</p>' : '';
  }
  function workDone(lv){
    var d = S.get('done');
    return Object.keys(d).filter(function(k){ return k.indexOf(lv + ':') === 0 && d[k] && !d[k].del && d[k].n; }).length;
  }
  function workExam(lv){ var x = S.get('done')['work-exam:' + lv]; return x && !x.del ? x : null; }
  function disclaimer(){ return '<p class="cert-disclaimer">' + esc(B('هذه إفادة ذاتية من موقع تعليمي مجاني. ليست شهادة معتمدة من جهة تعليمية أو مهنية، ولا تُعد مؤهلاً رسمياً.', 'This is a self-study record from a free learning site. It is not an accredited certificate and is not a formal qualification.')) + '</p>'; }
  function name(){ try{ return localStorage.getItem('site_name') || ''; }catch(e){ return ''; } }
  function setName(v){ S.write('site_name', v); }
  function date(ms){ return new Date(ms).toLocaleDateString(window.LANG === 'en' ? 'en-GB' : 'ar-EG', { year: 'numeric', month: 'long', day: 'numeric' }); }
  function month(track, m){ var o = J.outlines[track], x = o && (o.months || [])[m - 1]; return x ? L(x.title) : ''; }
  // a print of one part of the page: body.print-only + .print-on on that part
  function printPart(el){
    el.classList.add('print-on');
    document.body.classList.add('print-only');
    window.print();
    document.body.classList.remove('print-only');
    el.classList.remove('print-on');
  }

  X.type('achieve', function(el){
    var P = S.plan;
    function paint(){
      var all = P.all(), mins = P.allMinutes(), act = S.activity(), days = Object.keys(act).length;
      var weeks = all.reduce(function(n, s){ return n + s.weeks; }, 0), exams = all.reduce(function(n, s){ return n + s.exams.length; }, 0);
      var h = '<div class="ach-sheet"><div class="ach-name"><label for="achName">' + esc(B('اسمك (يظهر على الشهادات والملخص):', 'Your name (shown on the certificates and the summary):')) + '</label>' +
        '<input id="achName" class="acct-in" autocomplete="name" maxlength="60" value="' + esc(name()) + '"></div>' +
        '<h3 class="ach-print-t">' + esc(B('إنجازاتي في رحلة المبرمج', 'My achievements on Developer Journey')) + (name() ? ' — ' + esc(name()) : '') + '</h3>' +
        '<div class="stat-cards ach-stats">' +
        '<div class="streak-card"><div class="num">' + S.streak() + '</div><div class="lbl">' + esc(B('يوم متتالي 🔥', 'day streak 🔥')) + '</div></div>' +
        '<div class="streak-card"><div class="num alt">' + days + '</div><div class="lbl">' + esc(B('يوم ذاكرت فيه', 'study days')) + '</div></div>' +
        '<div class="streak-card"><div class="num" dir="ltr">' + (mins >= 60 ? Math.floor(mins / 60) + 'h ' + (mins % 60) + 'm' : mins + 'm') + '</div><div class="lbl">' + esc(B('وقت المذاكرة', 'study time')) + '</div></div>' +
        '<div class="streak-card"><div class="num">' + weeks + '</div><div class="lbl">' + esc(B('أسبوع ومشروع أتممتها', 'weeks and projects done')) + '</div></div>' +
        '<div class="streak-card"><div class="num alt">' + exams + '</div><div class="lbl">' + esc(B('امتحان شهري اجتزته', 'monthly exams passed')) + '</div></div></div>' +
        '<div class="ach-tracks">' + all.map(function(s){
          var t = P.track(s.id), pct = Math.round(s.weeks / 48 * 100);
          return '<article class="ach-track' + (s.started ? '' : ' idle') + '" data-track="' + esc(s.id) + '"><h4><span aria-hidden="true">' + t.icon + '</span> ' + esc(B(t.t[0], t.t[1])) + '</h4>' +
            '<div class="progress-bar"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
            '<p>' + esc(s.started ? B('اجتزت ' + s.weeks + ' من 48 أسبوع (' + pct + '%) · ' + s.exams.length + ' امتحان شهري', s.weeks + ' of 48 weeks passed (' + pct + '%) · ' + s.exams.length + ' monthly exams') : B('لم تبدأ بعد', 'Not started yet')) + '</p>' +
            (s.exams.length ? '<ul class="ach-months">' + s.exams.map(function(e){
              return '<li>' + esc(e.final ? B('🎓 الامتحان النهائي', '🎓 Final exam') : B('الشهر ' + e.m + ': ', 'Month ' + e.m + ': ') + month(s.id, e.m)) + ' <span class="tag">' + e.best + '%</span></li>';
            }).join('') + '</ul>' : '') +
            '<a class="ghost-btn no-print" href="' + esc(s.started ? P.resumeHref(s) : t.href + '#journey') + '">' + esc(s.started ? B('تابع', 'Continue') : B('ابدأ', 'Start')) + ' ' + B('←', '→') + '</a></article>';
        }).join('') + workCard() + '</div>' +
        '<p class="sub-note ach-foot">' + esc(B('micro4tricks-ai.github.io/learn-n8n-english · أُنشئ في ', 'micro4tricks-ai.github.io/learn-n8n-english · made on ') + date(Date.now())) + '</p>' + disclaimer() + '</div>' +
        '<div class="jr-actions no-print"><button type="button" class="link-btn" data-achprint>🖨 ' + esc(B('اطبع أو احفظ PDF (للـ CV أو LinkedIn)', 'Print or save as PDF (for a CV or LinkedIn)')) + '</button>' +
        '<button type="button" class="ghost-btn" data-achcopy>📋 ' + esc(B('انسخ ملخص نصي', 'Copy a text summary')) + '</button></div>';
      el.innerHTML = h;
    }
    function workCard(){
      var started = WORK.some(function(w){ return workDone(w.id) || workExam(w.id); });
      return '<article class="ach-track' + (started ? '' : ' idle') + '" data-track="english"><h4><span aria-hidden="true">💼</span> ' + esc(B('إنجليزية العمل', 'Workplace English')) + '</h4>' +
        WORK.map(function(w){
          var n = workDone(w.id), x = workExam(w.id);
          return '<p>' + esc(B(w.t[0] + ': ' + n + ' من ' + w.n + ' موديول', w.t[1] + ': ' + n + ' of ' + w.n + ' modules')) + (x ? ' <span class="tag">🏅 ' + esc(B('اجتاز الامتحان', 'exam passed')) + ' ' + Math.round(x.s / x.n * 100) + '%</span>' : '') + '</p>' +
            '<div class="progress-bar"><div class="progress-fill" style="width:' + Math.round(n / w.n * 100) + '%"></div></div>';
        }).join('') +
        '<a class="ghost-btn no-print" href="work.html">' + esc(started ? B('تابع', 'Continue') : B('ابدأ', 'Start')) + ' ' + B('←', '→') + '</a></article>';
    }
    function text(){
      var P = S.plan, lines = [B('إنجازاتي في رحلة المبرمج', 'My achievements on Developer Journey') + (name() ? ' — ' + name() : '')];
      P.all().filter(function(s){ return s.started; }).forEach(function(s){
        var t = P.track(s.id);
        lines.push('• ' + B(t.t[0], t.t[1]) + ': ' + B(s.weeks + ' من 48 أسبوع، ' + s.exams.length + ' امتحان شهري', s.weeks + ' of 48 weeks, ' + s.exams.length + ' monthly exams'));
      });
      WORK.forEach(function(w){
        var n = workDone(w.id), x = workExam(w.id);
        if(n || x) lines.push('• ' + B('إنجليزية العمل ' + w.t[0] + ': ' + n + ' من ' + w.n + ' موديول' + (x ? '، واجتاز الامتحان' : ''), 'Workplace English ' + w.t[1] + ': ' + n + ' of ' + w.n + ' modules' + (x ? ', exam passed' : '')));
      });
      lines.push('https://micro4tricks-ai.github.io/learn-n8n-english/');
      return lines.join('\n');
    }
    el.addEventListener('change', function(e){ if(e.target.id === 'achName'){ setName(e.target.value.trim()); paint(); S.emit('site:name'); } });
    el.addEventListener('click', function(e){
      if(e.target.closest('[data-achprint]')) printPart(el.querySelector('.ach-sheet'));
      var c = e.target.closest('[data-achcopy]'); if(c) S.copy(text(), c);
    });
    document.addEventListener('site:store', paint);
    paint();
  });

  X.type('certs', function(el){
    var P = S.plan;
    function paint(){
      var list = [];
      P.all().forEach(function(s){ s.exams.forEach(function(e){ list.push({ s: s, e: e }); }); });
      WORK.forEach(function(w){ var x = workExam(w.id); if(x) list.push({ w: w, x: x }); });
      if(!list.length){
        el.innerHTML = '<p class="sub-note">' + esc(B('لا توجد إنجازات بعد. ينتهي كل شهر بامتحان، وعند اجتيازه بنسبة 70% أو أكثر تظهر شارته هنا ويمكنك طباعتها.', 'Nothing here yet. Every month ends with an exam; pass it with 70% or more and its badge shows up here, ready to print.')) + '</p>';
        return;
      }
      var who = name();
      el.innerHTML = (who ? '' : '<p class="sub-note no-print">' + esc(B('اكتب اسمك في الجزء العلوي ليظهر على الشارات والإفادات.', 'Type your name in the part above so it shows on your badges and records.')) + '</p>') +
        '<div class="certs">' + list.map(function(x, i){
          if(x.w) return '<article class="cert" data-cert="' + i + '"><div class="cert-in"><span class="cert-k">' + esc(B('شارة إنجليزية العمل', 'Workplace English badge')) + '</span>' +
            '<p class="cert-who">' + esc(who || B('متعلّم في رحلة المبرمج', 'A Developer Journey learner')) + '</p>' +
            '<p>' + esc(B('أتمّ وحدات «إنجليزية العمل» (المجموعة ' + (x.w.id === 'a2' ? 'الأولى' : 'الثانية') + ') واجتاز امتحانها بنتيجة ' + x.x.s + ' من ' + x.x.n + '.',
              'completed the «Workplace English» modules (set ' + (x.w.id === 'a2' ? '1' : '2') + ') and passed their exam with ' + x.x.s + ' of ' + x.x.n + '.')) + '</p>' +
            '<p class="cert-date">' + esc(date(x.x.at)) + ' · micro4tricks-ai.github.io/learn-n8n-english</p>' + disclaimer() + '</div>' +
            '<button type="button" class="ghost-btn no-print" data-certprint="' + i + '">🖨 ' + esc(B('اطبع', 'Print')) + '</button></article>';
          var nm = L(NAMES[x.s.id]), mt = month(x.s.id, x.e.m);
          return '<article class="cert" data-cert="' + i + '"><div class="cert-in"><span class="cert-k">' + esc(x.e.final ? B('إفادة إتمام ذاتي', 'Self-study completion record') : B('شارة إنجاز شهرية', 'Monthly achievement badge')) + '</span>' +
            '<p class="cert-who">' + esc(who || B('متعلّم في رحلة المبرمج', 'A Developer Journey learner')) + '</p>' +
            '<p>' + esc(x.e.final ? B('أتمّ رحلة «' + nm + '» (48 أسبوعاً) واجتاز الامتحان النهائي بدرجة ' + x.e.best + '%.', 'completed the 48-week «' + nm + '» journey and passed the final exam with ' + x.e.best + '%.')
              : B('أتمّ الشهر ' + x.e.m + ' من رحلة «' + nm + '»' + (mt ? ': ' + mt : '') + '، بمشاريعه واختباراته الأسبوعية، ونجح في امتحان الشهر بدرجة ' + x.e.best + '%.', 'completed month ' + x.e.m + ' of the «' + nm + '» journey' + (mt ? ': ' + mt : '') + ', with its weekly projects and tests, and passed the monthly exam with ' + x.e.best + '%.')) + '</p>' +
            exitPoint(x.s.id, x.e.m) + '<p class="cert-date">' + esc(date(x.e.at)) + ' · micro4tricks-ai.github.io/learn-n8n-english</p>' + disclaimer() + '</div>' +
            '<button type="button" class="ghost-btn no-print" data-certprint="' + i + '">🖨 ' + esc(B('اطبع', 'Print')) + '</button></article>';
        }).join('') + '</div>';
    }
    el.addEventListener('click', function(e){
      var b = e.target.closest('[data-certprint]');
      if(b) printPart(b.closest('.cert'));
    });
    document.addEventListener('site:name', paint);
    document.addEventListener('site:store', paint);
    paint();
  });
})();
