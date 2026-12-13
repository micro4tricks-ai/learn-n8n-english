/* Your daily plan, shared by every page (loaded right before ui.js):
 * - study minutes: counted while a page is open, visible and used (no input for 90 s stops the count)
 * - pace: intensive (3 h), normal (2 h) or light (45 min) a day → the daily goal and the expected finish
 * - a daily reminder: a calendar event repeating every day (.ics), so the phone's own calendar reminds you
 * - progress of the four journeys read from the browser (resume, achievements, certificates)
 * - on a journey page: a first-day card for a new learner (instead of empty stats) or today's goal bar
 * - on the home page: «continue where you stopped» and a short quiz that picks a journey and a pace */
(function(){
  var S = window.SITE;
  if(!S || S.plan) return;   // a page may load it early (progress.html)
  var B = S.B, esc = S.esc;
  function get(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
  function put(k, v){ SITE.write(k, JSON.stringify(v)); }
  function pad(n){ return (n < 10 ? '0' : '') + n; }

  var P = S.plan = {};
  P.TRACKS = [
    { id: 'n8n', href: 'n8n.html', icon: '⚙️', t: ['رحلة n8n', 'The n8n journey'] },
    { id: 'python', href: 'python.html', icon: '🐍', t: ['رحلة بايثون', 'The Python journey'] },
    { id: 'js', href: 'js.html', icon: '🟨', t: ['رحلة جافاسكريبت', 'The JavaScript journey'] },
    { id: 'english', href: 'english.html', icon: '🔤', t: ['إنجليزية المبرمج', 'English for developers'] }
  ];
  P.track = function(id){ return P.TRACKS.filter(function(t){ return t.id === id; })[0]; };

  // ---------- pace ----------
  // A journey day is planned at about 2.5 hours (3 h in the intensive first months, 2 h after), 6 days a week.
  P.PACES = {
    intense: { min: 180, t: ['مكثّف', 'Intensive'], d: ['3 ساعات في اليوم', '3 hours a day'] },
    normal: { min: 120, t: ['عادي', 'Normal'], d: ['ساعتان في اليوم', '2 hours a day'] },
    light: { min: 45, t: ['خفيف', 'Light'], d: ['45 دقيقة في اليوم', '45 minutes a day'] }
  };
  P.pace = function(){ var p = get('site_pace'); return P.PACES[p] ? p : 'normal'; };
  P.setPace = function(p){ if(P.PACES[p]){ put('site_pace', p); S.emit('site:pace', { pace: p }); } };
  P.goal = function(){ return P.PACES[P.pace()].min; };
  // months to finish the 288 journey days at a pace (26 study days a month)
  P.months = function(p){ return Math.round(288 * 150 / P.PACES[p || P.pace()].min / 26); };
  // Arabic counts 3–10 with the plural: «9 أشهر», but «14 شهراً»
  P.arMonths = function(n){ var t = n % 100; return n + ' ' + (t >= 3 && t <= 10 ? 'أشهر' : 'شهراً'); };
  P.sessions = function(p){ var n = 150 / P.PACES[p || P.pace()].min; return n <= 1 ? 1 : Math.round(n * 2) / 2; };

  // ---------- study minutes ----------
  var MIN = 'site_minutes', lastUse = Date.now(), TICK = 30000;
  P.minutes = function(day){ var m = get(MIN) || {}; return Math.round(m[day || S.today()] || 0); };
  P.allMinutes = function(){ var m = get(MIN) || {}, n = 0; Object.keys(m).forEach(function(k){ n += m[k]; }); return Math.round(n); };
  ['pointerdown', 'keydown', 'scroll', 'input'].forEach(function(e){ window.addEventListener(e, function(){ lastUse = Date.now(); }, { passive: true, capture: true }); });
  setInterval(function(){
    if(document.visibilityState !== 'visible' || Date.now() - lastUse > 90000) return;
    var m = get(MIN) || {}, d = S.today();
    m[d] = (m[d] || 0) + TICK / 60000;
    var keys = Object.keys(m).sort();
    while(keys.length > 400) delete m[keys.shift()];
    put(MIN, m);
    paintGoal();
  }, TICK);

  // ---------- the journeys, read from the browser ----------
  function best(list){ var b = 0; (list || []).forEach(function(t){ if(t && t.total) b = Math.max(b, t.score / t.total); }); return b; }
  function passedAt(list){
    var ok = (list || []).filter(function(t){ return t && t.total && t.score / t.total >= 0.7; }).sort(function(a, b){ return a.at - b.at; })[0];
    return ok ? ok.at : 0;
  }
  // {id, started, weeks (passed), week (current), day, exams: [{m, final, best, at}], updatedAt}
  P.summary = function(id){
    var p = get('journey_' + id + '_v1') || {}, tests = p.tests || {}, done = p.done || {}, answers = p.answers || {};
    var weeks = 0, week = 0;
    for(var n = 1; n <= 48; n++){
      if(best(tests['w' + pad(n) + '-test']) >= 0.7) weeks++;
      else if(!week) week = n;
    }
    if(!week) week = 48;
    var day = 1, rx = new RegExp('^[pq]?w' + pad(week) + 'd(\\d)');
    Object.keys(done).concat(Object.keys(answers)).forEach(function(k){
      var m = rx.exec(k.replace(/^q(?=w)/, ''));
      if(m) day = Math.max(day, Number(m[1]));
    });
    var exams = [];
    for(var m = 1; m <= 12; m++){
      var tid = m === 12 ? 'final-exam' : 'm' + m + '-exam', at = passedAt(tests[tid]);
      if(at) exams.push({ m: m, final: m === 12, best: Math.round(best(tests[tid]) * 100), at: at });
    }
    var started = Object.keys(done).length > 0 || Object.keys(answers).length > 0 || Object.keys(tests).length > 0;
    return { id: id, started: started, weeks: weeks, week: week, day: day, exams: exams, updatedAt: p.updatedAt || 0 };
  };
  P.all = function(){ return P.TRACKS.map(function(t){ return P.summary(t.id); }); };
  P.resumeHref = function(s){ var t = P.track(s.id); return t.href + '#journey?w=' + s.week + '&d=' + s.day; };

  // ---------- daily reminder ----------
  // A calendar event repeating every day: a Google Calendar link (works everywhere, also in the claude.ai copy),
  // or an .ics file for any calendar app (not offered in the claude.ai copy, which saves only a few file types).
  function stamp(d){ return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; }
  function home(){ return location.href.split('#')[0].replace(/[^/]*$/, ''); }
  function slot(time){
    var v = String(time || '20:00').split(':'), s = new Date();
    s.setHours(Number(v[0]) || 0, Number(v[1]) || 0, 0, 0);
    return { s: s, e: new Date(s.getTime() + P.goal() * 60000) };
  }
  function googleUrl(time){
    var t = slot(time), tz = '';
    try{ tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; }catch(e){}
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(B('وقت المذاكرة – رحلة المبرمج', 'Study time – Developer Journey')) +
      '&dates=' + stamp(t.s) + '/' + stamp(t.e) + '&recur=' + encodeURIComponent('RRULE:FREQ=DAILY') +
      '&details=' + encodeURIComponent(B('تابع من حيث توقفت: ', 'Continue where you stopped: ') + home()) + (tz ? '&ctz=' + encodeURIComponent(tz) : '');
  }
  P.reminder = function(){
    var t = get('site_remind') || '20:00';
    var d = S.dialog('remindDlg', B('ذكّرني كل يوم', 'Remind me every day'),
      '<p>' + esc(B('اختر الساعة وأضف إلى تقويمك موعداً يتكرر كل يوم، وسيذكّرك التقويم بموعد المذاكرة على هاتفك.',
        'Pick a time and add an event that repeats every day to your calendar; the calendar then reminds you on your phone when it is time to study.')) + '</p>' +
      '<label for="remindAt">' + esc(B('الساعة', 'Time')) + '</label><input id="remindAt" class="acct-in" type="time" value="' + esc(t) + '" dir="ltr">' +
      '<div class="acct-row"><a class="link-btn" data-gcal target="_blank" rel="noopener" href="' + esc(googleUrl(t)) + '">📅 ' + esc(B('أضفه إلى Google Calendar', 'Add to Google Calendar')) + '</a>' +
      ('<button type="button" class="ghost-btn" data-remind>⬇️ ' + esc(B('ملف لأي تقويم (.ics)', 'File for any calendar (.ics)')) + '</button>') + '</div>' +
      '<p class="sub-note">' + esc(B('مدته على قدر هدفك اليومي (' + P.goal() + ' دقيقة). يُفتح الملف في Outlook وتقويم iPhone وغيرهما. لإلغائه احذفه من التقويم.', 'It lasts as long as your daily goal (' + P.goal() + ' min). The file opens in Outlook, the iPhone calendar and others. To stop it, delete it from your calendar.')) + '</p>');
    var input = d.querySelector('#remindAt'), g = d.querySelector('[data-gcal]');
    input.onchange = input.oninput = function(){ put('site_remind', input.value || '20:00'); g.href = googleUrl(input.value); };
    var f = d.querySelector('[data-remind]');
    if(f) f.onclick = function(){
      var now = new Date(), t2 = slot(input.value), url = home();
      put('site_remind', input.value || '20:00');
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//learn-n8n-english//daily plan//AR', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
        'UID:study-' + now.getTime() + '@learn-n8n-english', 'DTSTAMP:' + now.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), 'DTSTART:' + stamp(t2.s), 'DURATION:PT' + P.goal() + 'M', 'RRULE:FREQ=DAILY',
        'SUMMARY:' + B('وقت المذاكرة – رحلة المبرمج', 'Study time – Developer Journey'), 'DESCRIPTION:' + B('تابع من حيث توقفت: ', 'Continue where you stopped: ') + url, 'URL:' + url,
        'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0M', 'DESCRIPTION:' + B('وقت المذاكرة', 'Study time'), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      S.download('study-reminder.ics', ics, 'text/calendar');
      S.toast(B('تم تنزيل ملف التذكير. افتحه وأضفه إلى التقويم.', 'The reminder file is downloaded. Open it and add it to your calendar.'));
    };
  };

  // ---------- today's goal (a bar shown on the home and the journey pages) ----------
  function goalHtml(){
    var m = P.minutes(), g = P.goal(), pct = Math.min(100, Math.round(m / g * 100)), pace = P.pace();
    return '<div class="goal-row"><span class="goal-t">🎯 ' + esc(B('هدف اليوم', "Today's goal")) + '</span>' +
      '<span class="goal-bar" role="progressbar" aria-valuemin="0" aria-valuemax="' + g + '" aria-valuenow="' + Math.min(m, g) + '" aria-label="' + esc(B('دقائق المذاكرة اليوم', 'Study minutes today')) + '"><span style="width:' + pct + '%"></span></span>' +
      '<span class="goal-n"><bdi dir="ltr">' + m + ' / ' + g + '</bdi> ' + esc(B('دقيقة', 'min')) + '</span>' + (m >= g ? '<span class="goal-ok">✓ ' + esc(B('حققت هدفك', 'Goal reached')) + '</span>' : '') + '</div>' +
      '<div class="goal-tools"><label class="pace-pick"><span>' + esc(B('سرعتك:', 'Your pace:')) + '</span><select data-pace>' + Object.keys(P.PACES).map(function(k){
        return '<option value="' + k + '"' + (k === pace ? ' selected' : '') + '>' + esc(B(P.PACES[k].t[0] + ' · ' + P.PACES[k].d[0] + ' · حوالي ' + P.arMonths(P.months(k)), P.PACES[k].t[1] + ' · ' + P.PACES[k].d[1] + ' · about ' + P.months(k) + ' months')) + '</option>';
      }).join('') + '</select></label>' +
      '<span class="sub-note goal-eta">' + esc(B('بهذه السرعة تنتهي الرحلة في نحو ' + P.arMonths(P.months()) + (P.sessions() > 1 ? '، ويستغرق اليوم الواحد من الرحلة نحو ' + P.sessions() + ' جلسة' : ''),
        'At this pace a journey takes about ' + P.months() + ' months' + (P.sessions() > 1 ? ', and one journey day takes about ' + P.sessions() + ' sessions' : ''))) + '</span>' +
      '<button type="button" class="ghost-btn" data-remindme>📅 ' + esc(B('ذكّرني كل يوم', 'Remind me daily')) + '</button>' +
      '<a class="ghost-btn" ' + S.pageAttrs('progress.html') + '>🏆 ' + esc(B('إنجازاتي', 'My achievements')) + '</a></div>';
  }
  function paintGoal(){ document.querySelectorAll('.goal-box').forEach(function(b){ if(!b.contains(document.activeElement)) b.innerHTML = goalHtml(); }); }
  P.paintGoal = paintGoal;
  document.addEventListener('change', function(e){
    if(!e.target.matches || !e.target.matches('[data-pace]')) return;
    P.setPace(e.target.value);
    e.target.blur();
    paintGoal();
    S.toast(B('تغيّرت سرعتك: ', 'Pace changed: ') + B(P.PACES[P.pace()].d[0], P.PACES[P.pace()].d[1]));
  });
  document.addEventListener('click', function(e){
    if(e.target.closest && e.target.closest('[data-remindme]')) P.reminder();
  });

  // the English journey: what it needs to start, and how to measure real progress
  function englishStart(){
    var p = document.createElement('p');
    p.className = 'sub-note eng-start';
    p.innerHTML = '<b>' + esc(B('شرط البدء: مستوى A2.', 'Starting requirement: level A2.')) + '</b> ' +
      esc(B('أي أنك تقرأ جملاً قصيرة وتفهمها وتكتب عن يومك بجمل بسيطة. وكل 3 أشهر قِس مستواك الفعلي باختبار خارجي مجاني وفق الإطار الأوروبي CEFR، مثل ',
        'That means you read and understand short sentences and can write about your day in simple ones. Every 3 months, measure your real level with a free external CEFR test, such as ')) +
      '<a href="https://www.efset.org/" target="_blank" rel="noopener">EF SET ↗</a>.';
    return p;
  }

  // ---------- journey pages: a first-day card or today's goal ----------
  function journeyPage(){
    var J = window.JOURNEY, sec = document.getElementById('journey');
    var id = J && J.track && J.track();
    if(!sec || !id) return;
    var app = sec.querySelector('#journeyApp, .py-journey');
    if(!app || sec.querySelector('.plan-box')) return;
    var box = document.createElement('div');
    box.className = 'plan-box';
    app.parentNode.insertBefore(box, app);
    if(id === 'english') app.parentNode.insertBefore(englishStart(), box);
    function paint(){
      var st = J.stats ? J.stats() : { days: 0 }, fresh = !P.summary(id).started && !st.days;
      document.body.classList.toggle('fresh-start', fresh);
      if(fresh){
        box.innerHTML = '<div class="first-day"><b>👋 ' + esc(B('أول مرة هنا؟ ابدأ بيومك الأول', 'New here? Start with your first day')) + '</b>' +
          '<p>' + esc(B('كل يوم فيه شرح قصير وتطبيق واختبار صغير. يستغرق اليوم الأول نحو 30 إلى 45 دقيقة، ويُحفظ تقدمك تلقائياً في المتصفح. اختر السرعة التي تناسبك، ويمكنك تغييرها في أي وقت.',
            'Every day has a short lesson, practice and a small quiz. The first day takes about 30 to 45 minutes, and your progress is saved in the browser by itself. Pick a pace that suits you; you can change it any time.')) + '</p>' +
          '<div class="pace-cards" role="radiogroup" aria-label="' + esc(B('السرعة', 'Pace')) + '">' + Object.keys(P.PACES).map(function(k){
            var on = k === P.pace();
            return '<button type="button" class="pace-card' + (on ? ' on' : '') + '" role="radio" aria-checked="' + on + '" data-pacecard="' + k + '"><b>' + esc(B(P.PACES[k].t[0], P.PACES[k].t[1])) + '</b><span>' + esc(B(P.PACES[k].d[0], P.PACES[k].d[1])) + '</span>' +
              '<small>' + esc(B('حوالي ' + P.arMonths(P.months(k)), 'about ' + P.months(k) + ' months')) + '</small></button>';
          }).join('') + '</div>' +
          '<p class="sub-note pace-advice">' + esc(B('المدة المكتوبة تحت كل سرعة هي مدة الرحلة كاملة (12 شهراً من المحتوى). إن كنت مبتدئاً، فابدأ بـ 45 إلى 60 دقيقة يومياً حتى تتكوّن العادة، ثم زِد الوقت.',
            'The time under each pace is how long the whole journey takes (12 months of content). If you are a beginner, start with 45 to 60 minutes a day until the habit forms, then add time.')) + '</p>' +
          '<p class="sub-note">' + esc(B('خطّط لأسبوع راحة ومراجعة بعد كل 6 أسابيع. وعند نهاية الشهر 3 والشهر 6 محطتا خروج، لكل منهما شارة ومشروع مقترح.',
            'Plan a rest and review week after every 6 weeks. The ends of month 3 and month 6 are exit points, each with a badge and a suggested project.')) + '</p>' +
          '<div class="acct-row"><button type="button" class="link-btn" data-firstday>▶ ' + esc(B('ابدأ اليوم الأول', 'Start day one')) + '</button>' +
          '<button type="button" class="ghost-btn" data-remindme>📅 ' + esc(B('ذكّرني كل يوم', 'Remind me daily')) + '</button></div></div>';
      }else box.innerHTML = '<div class="goal-box">' + goalHtml() + '</div>';
    }
    box.addEventListener('click', function(e){
      var pc = e.target.closest('[data-pacecard]');
      if(pc){ P.setPace(pc.getAttribute('data-pacecard')); paint(); return; }
      if(e.target.closest('[data-firstday]')){
        var go = sec.querySelector('[data-jtoday]');
        if(go) go.click();
        var main = sec.querySelector('.jr-main'); if(main) main.scrollIntoView({ block: 'start' });
      }
    });
    document.addEventListener('journey:change', function(){ if(document.body.classList.contains('fresh-start')) paint(); });
    paint();
  }

  // ---------- home: continue, today's goal, the study-day map, and the journey quiz ----------
  // the last 12 weeks of study days, so the streak is in sight every time the home page opens
  function homeHeat(){
    if(!S.heatmap) return '';
    var hm = S.heatmap(12);
    return '<div class="home-heat"><div class="home-heat-h"><b>' + esc(B('أيام مذاكرتك', 'Your study days')) + '</b><span>' +
      esc(B('🔥 ' + S.streak() + ' يوم متتالي · ' + hm.studied + ' يوم في آخر 12 أسبوع', '🔥 ' + S.streak() + '-day streak · ' + hm.studied + ' days in the last 12 weeks')) + '</span>' +
      '<a href="review.html#stats">' + esc(B('كل الإحصائيات', 'All stats')) + '</a></div><div class="home-heat-map">' + hm.html + '</div></div>';
  }
  // where n8n.html and english.html had their «languages and skills» section: links to the other journeys
  function journeyLinks(){
    var sec = document.querySelector('section[data-journeys]');
    if(!sec) return;
    var why = {
      n8n: ['تبني أتمتة تعمل فعلاً، وتطبّق فيها ما تتعلمه.', 'Build automations that really run, and use what you learn in them.'],
      python: ['للملفات والبيانات والأدوات التي لا يكفي فيها n8n وحده.', 'For files, data and tools where n8n alone is not enough.'],
      js: ['لغة n8n نفسها ولغة صفحات الويب والفورمز.', 'The language of n8n itself, and of web pages and forms.'],
      english: ['لقراءة الأخطاء والتوثيق، والكتابة والكلام في العمل.', 'To read errors and documentation, and to write and speak at work.']
    };
    var title = B('رحلات أخرى', 'Other journeys');
    sec.innerHTML = '<h2><span class="n">' + esc(sec.getAttribute('data-num')) + '</span> ' + esc(title) + '</h2>' +
      '<p class="section-desc">' + esc(B('كل لغة ومهارة لها رحلة كاملة يوماً بيوم. ابدأ ما تحتاج إليه حين تحتاج إليه.', 'Each language and skill has a full day-by-day journey. Start the one you need when you need it.')) + '</p>' +
      '<div class="track-grid">' + P.TRACKS.filter(function(t){ return t.id !== sec.getAttribute('data-journeys'); }).map(function(t){
        return '<a class="track-card journey-link" href="' + t.href + '"><span class="track-name"><span aria-hidden="true">' + t.icon + '</span> ' + esc(B(t.t[0], t.t[1])) + '</span><p class="track-why">' + esc(B(why[t.id][0], why[t.id][1])) + '</p></a>';
      }).join('') + '</div>' + (sec.getAttribute('data-journeys') === 'english' ?
        '<p><a class="link-btn" href="' + sheetsHref('english') + '">📄 ' + esc(B('ملخصات الإنجليزية للطباعة', 'Printable English cheat sheets')) + '</a></p>' : '');
    var link = document.querySelector('a[data-journeys-link]');
    if(link) link.textContent = title;
  }
  journeyLinks();

  // the cheat sheets of a journey live on sheets.html: n8n.html keeps its section as a link
  function sheetsHref(track){ return 'sheets.html#sheets?f=' + track; }
  function sheetLinks(){
    var sec = document.querySelector('section[data-sheets]');
    if(!sec) return;
    sec.innerHTML = '<h2><span class="n">' + esc(sec.getAttribute('data-num')) + '</span> ' + esc(B('مرجع سريع', 'Quick reference')) + '</h2>' +
      '<p class="section-desc">' + esc(B('أكواد وأوامر جاهزة للنسخ لكل لغة، ودوال n8n ومتغيراته والتواريخ، مع باقي الملخصات في صفحة واحدة.', 'Ready snippets to copy for every language, n8n functions, variables and dates, with the other cheat sheets on one page.')) + '</p>' +
      '<p><a class="link-btn" href="' + sheetsHref(sec.getAttribute('data-sheets')) + '">📄 ' + esc(B('افتح ملخصات n8n', 'Open the n8n cheat sheets')) + '</a></p>';
  }
  sheetLinks();

  // the suggested order of the four journeys, and why
  function pathBlock(){
    var tools = document.querySelector('.tools-h');
    if(!tools) return;
    var steps = [
      ['n8n.html', 'n8n', 'تبدأ بنتيجة عملية سريعة، وتفهم فكرة الأتمتة بأقل قدر من الكود.', 'A quick practical result: you learn what automation is with very little code.'],
      ['python.html', B('بايثون', 'Python'), 'تكتب بها ما لا يستطيعه n8n وحده: الملفات والبيانات والأدوات الخاصة.', 'What n8n cannot do on its own: files, data and your own tools.'],
      ['js.html', B('جافاسكريبت', 'JavaScript'), 'لغة n8n نفسها ولغة صفحات الويب، فتعمّق بها ما بنيته.', 'The language of n8n and of web pages: you go deeper into what you built.']
    ];
    var box = document.createElement('div');
    box.id = 'homePath';
    box.className = 'path-box';
    box.innerHTML = '<h2 class="sub-h">' + esc(B('المسار المقترح', 'The suggested path')) + '</h2><ol class="path-steps">' + steps.map(function(s){
      return '<li><a href="' + s[0] + '">' + esc(s[1]) + '</a><span>' + esc(B(s[2], s[3])) + '</span></li>';
    }).join('') + '</ol><p class="path-along"><a href="english.html">' + esc(B('الإنجليزية التقنية', 'Technical English')) + '</a> ' +
      esc(B('بالتوازي مع كل خطوة، لأن رسائل الأخطاء والتوثيق بالإنجليزية. إن كانت ضعيفة جداً فابدأ بها وحدها شهراً.',
        'alongside every step, because errors and documentation are in English. If yours is very weak, do it on its own for a month first.')) + '</p>' +
      '<p class="sub-note">' + esc(B('لا يلزمك إتمام الأربع: ابدأ برحلة واحدة، ولو كان هدفك مختلفاً فاختر الرحلة التي تخدمه.',
        'You do not need all four: start with one journey, and if your goal is different pick the one that serves it.')) + '</p>';
    tools.parentNode.insertBefore(box, tools);
  }

  function homePage(){
    var el = document.getElementById('homeNow');
    if(!el) return;
    pathBlock();
    var list = P.all().filter(function(s){ return s.started; }).sort(function(a, b){ return b.updatedAt - a.updatedAt; });
    var h = '';
    if(list.length){
      h += '<div class="resume-list">' + list.map(function(s, i){
        var t = P.track(s.id);
        return '<a class="resume-card' + (i === 0 ? ' main' : '') + '" data-track="' + esc(s.id) + '" href="' + esc(P.resumeHref(s)) + '"><span class="ri" aria-hidden="true">' + t.icon + '</span>' +
          '<span class="rt"><b>' + esc(i === 0 ? B('تابع من حيث توقفت', 'Continue where you stopped') : B(t.t[0], t.t[1])) + '</b>' +
          '<span>' + esc((i === 0 ? B(t.t[0], t.t[1]) + ' · ' : '') + B('الأسبوع ' + s.week + ' · اليوم ' + s.day + ' · اجتزت ' + s.weeks + ' من 48 أسبوع', 'Week ' + s.week + ' · day ' + s.day + ' · ' + s.weeks + ' of 48 weeks passed')) + '</span></span>' +
          '<span class="go" aria-hidden="true">' + B('←', '→') + '</span></a>';
      }).join('') + '</div><div class="goal-box">' + goalHtml() + '</div>' + homeHeat() +
        '<p class="sub-note home-quiz-again"><button type="button" class="link-like" data-quiz>' + esc(B('تريد أن تبدأ رحلة أخرى؟ اعرف أيها يناسبك', 'Starting another journey? Find the one that fits you')) + '</button></p>';
    }else{
      h += '<div class="quiz-cta"><div><b>' + esc(B('لا تعرف من أين تبدأ؟', 'Not sure where to start?')) + '</b><span>' + esc(B('أجب عن 4 أسئلة (دقيقة واحدة) ونخبرك بأي رحلة تبدأ وبأي سرعة.', 'Answer 4 questions (one minute) and we tell you which journey to start and at what pace.')) + '</span></div>' +
        '<button type="button" class="link-btn" data-quiz>🧭 ' + esc(B('ساعدني على الاختيار', 'Help me choose')) + '</button></div>';
    }
    el.innerHTML = h;
    el.addEventListener('click', function(e){ if(e.target.closest('[data-quiz]')) quiz(); });
  }

  var QUIZ = [
    { k: 'goal', q: ['ما الذي تريد الوصول إليه؟', 'What do you want to reach?'], o: [
      ['n8n', '⚙️ أتمتة عملي وربط البرامج ببعضها بأقل قدر من الكود', '⚙️ Automate my work and connect apps with little code'],
      ['python', '🐍 كتابة سكربتات وأدوات والعمل على الملفات والبيانات', '🐍 Write scripts and tools, and work with files and data'],
      ['js', '🟨 إنشاء صفحات ونماذج وأتمتة المتصفح', '🟨 Build pages and forms, and automate the browser'],
      ['english', '🔤 فهم إنجليزية العمل وكتابتها والتحدث بها', '🔤 Read, write and speak work English']] },
    { k: 'code', q: ['ما خبرتك في البرمجة؟', 'Your coding experience?'], o: [
      ['0', 'لا خبرة بعد', 'None yet'], ['1', 'جربت بعض الأساسيات', 'I tried some basics'], ['2', 'أكتب الكود بارتياح', 'I write code comfortably']] },
    { k: 'en', q: ['ما مستواك في الإنجليزية؟', 'Your English?'], o: [
      ['0', 'ضعيف، أتوقف عند رسائل الأخطاء', 'Weak: error messages stop me'], ['1', 'أقرأ وأفهم مع الترجمة', 'I read with a translator'], ['2', 'أقرأ التوثيق بسهولة', 'I read documentation fine']] },
    { k: 'time', q: ['ما وقتك في اليوم؟', 'Time you have a day?'], o: [
      ['light', '45 إلى 60 دقيقة (مناسبة للبداية)', '45 to 60 minutes (good to start with)'], ['normal', 'حوالي ساعتين', 'About 2 hours'], ['intense', '3 ساعات أو أكثر', '3 hours or more']] }
  ];
  function quiz(){
    var ans = {}, step = 0;
    function paint(){
      var d;
      if(step < QUIZ.length){
        var q = QUIZ[step];
        d = S.dialog('quizDlg', B('أي رحلة تناسبك؟', 'Which journey fits you?'),
          '<p class="sub-note">' + esc(B('سؤال ' + (step + 1) + ' من ' + QUIZ.length, 'Question ' + (step + 1) + ' of ' + QUIZ.length)) + '</p><h4 class="quiz-q">' + esc(B(q.q[0], q.q[1])) + '</h4>' +
          (q.k === 'time' ? '<p class="sub-note">' + esc(B('مدة الرحلة كاملة: ' + P.arMonths(P.months('light')) + ' بـ 45 دقيقة، و' + P.arMonths(P.months('normal')) + ' بساعتين، و' + P.arMonths(P.months('intense')) + ' بثلاث ساعات.', 'A whole journey takes ' + P.months('light') + ' months at 45 minutes a day, ' + P.months('normal') + ' at 2 hours, and ' + P.months('intense') + ' at 3 hours.')) + '</p>' : '') +
          '<div class="quiz-opts">' + q.o.map(function(o){ return '<button type="button" class="ghost-btn" data-qa="' + esc(o[0]) + '">' + esc(B(o[1], o[2])) + '</button>'; }).join('') + '</div>');
      }else{
        var t = P.track(ans.goal), pace = ans.time, tips = [];
        if(ans.code === '0' && pace !== 'light') tips.push(B('ننصح المبتدئ بأن يبدأ بـ 45 إلى 60 دقيقة يومياً (حوالي ' + P.arMonths(P.months('light')) + ' بهذه السرعة)، ثم يزيد الوقت بعد أن تتكوّن العادة.', 'As a beginner, start with 45 to 60 minutes a day (about ' + P.months('light') + ' months at that pace), and add time once the habit is there.'));
        if(ans.code === '2' && ans.goal !== 'english') tips.push(B('لديك خبرة: ستمر على الأسابيع الأولى بسرعة. أتمم مهام اليوم واختباره، ولا تُطل فيه أكثر من اللازم.', 'You have experience: the first weeks will go fast. Do the day\'s tasks and quiz, and move on.'));
        if(ans.code === '0' && ans.goal !== 'english') tips.push(B('تبدأ من الصفر؟ حسناً. ابدأ من الأسبوع 1 ولا تتعجل، فكل يوم يبني على ما قبله.', 'Starting from zero? Fine. Begin at week 1 and take your time: every day builds on the one before.'));
        if(ans.en === '0' && ans.goal !== 'english') tips.push(B('ستسهّل عليك الإنجليزية كل شيء: خصّص 20–30 دقيقة في اليوم لرحلة «إنجليزية المبرمج» إلى جانب رحلتك.', 'English will make everything easier: give 20–30 minutes a day to «English for developers» next to your journey.'));
        if(ans.goal === 'english' && ans.code !== '0') tips.push(B('ركّز على أقسام قراءة الأخطاء والتوثيق، وجرّب «تدريب الكلام» مرتين في الأسبوع.', 'Focus on reading errors and documentation, and try «Speaking practice» twice a week.'));
        tips.push(B('راجع 10 دقائق كل يوم في «مراجعتي» كي لا تنسى ما تعلمته.', 'Review for 10 minutes a day in «My review» so you keep what you learned.'));
        d = S.dialog('quizDlg', B('رحلتك المقترحة', 'Your suggested journey'),
          '<div class="quiz-res"><span class="ri" aria-hidden="true">' + t.icon + '</span><div><b>' + esc(B(t.t[0], t.t[1])) + '</b><span>' + esc(B('بسرعة «' + P.PACES[pace].t[0] + '» (' + P.PACES[pace].d[0] + '): حوالي ' + P.arMonths(P.months(pace)), 'At a «' + P.PACES[pace].t[1] + '» pace (' + P.PACES[pace].d[1] + '): about ' + P.months(pace) + ' months')) + '</span></div></div>' +
          '<ul class="quiz-tips">' + tips.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<div class="acct-row"><a class="link-btn" data-qgo href="' + t.href + '#journey">▶ ' + esc(B('ابدأ ' + t.t[0], 'Start ' + t.t[1])) + '</a><button type="button" class="ghost-btn" data-qagain>' + esc(B('أجب مرة أخرى', 'Answer again')) + '</button></div>');
        put('site_quiz', { goal: ans.goal, code: ans.code, en: ans.en, time: ans.time, at: Date.now() });
        P.setPace(pace);
      }
      d.onclick = function(e){
        var b = e.target.closest('[data-qa]');
        if(b){ ans[QUIZ[step].k] = b.getAttribute('data-qa'); step++; paint(); return; }
        if(e.target.closest('[data-qagain]')){ ans = {}; step = 0; paint(); }
      };
      var first = d.querySelector('[data-qa], [data-qgo]'); if(first) first.focus();
    }
    paint();
  }
  P.quiz = quiz;

  // ---------- phone: a long page description shows 3 lines and «read more» ----------
  function shortIntro(){
    if(!window.matchMedia || !matchMedia('(max-width: 599px)').matches) return;
    var p = document.querySelector('header.top p.sub, header.top > div > p');
    if(!p || p.textContent.length < 180 || p.nextElementSibling && p.nextElementSibling.classList.contains('more-intro')) return;
    p.classList.add('clamp');
    if(!p.id) p.id = 'pageIntro';
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'link-like more-intro';
    b.setAttribute('aria-controls', p.id); b.setAttribute('aria-expanded', 'false');
    b.textContent = B('اقرأ المزيد', 'Read more');
    b.addEventListener('click', function(){
      var open = p.classList.toggle('clamp') === false;
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
      b.textContent = open ? B('اقرأ أقل', 'Read less') : B('اقرأ المزيد', 'Read more');
    });
    p.parentNode.insertBefore(b, p.nextSibling);
  }

  journeyPage();
  homePage();
  shortIntro();
})();
