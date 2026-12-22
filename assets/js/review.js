/* review.html: spaced review (FSRS via vendor/ts-fsrs), the mistakes notebook, stats and backup.
 * Review cards come from assets/data/deck.js (built by tools/build_index.js); their schedule is the
 * `srs` store, mistakes the `mistakes` store (both synced with the account, see store.js). */
(function(){
  var S = window.SITE, X = window.SECTIONS, B = S.B, L = S.L, esc = S.esc;
  var F = window.FSRS;
  function fmt(x){ return S.inline(x); }
  function lsGet(k, d){ try{ var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }catch(e){ return d; } }
  function lsSet(k, v){ SITE.write(k, JSON.stringify(v)); }
  var DECKS = [
    { id: 'english', t: ['كلمات الإنجليزية', 'English words'] },
    { id: 'n8n', t: ['مصطلحات n8n', 'n8n terms'] },
    { id: 'python', t: ['مصطلحات بايثون', 'Python terms'] },
    { id: 'js', t: ['مصطلحات جافاسكريبت', 'JavaScript terms'] },
    { id: 'grammar', t: ['القواعد النحوية', 'Grammar rules'] }
  ];

  // ---------------- today's review ----------------
  X.type('srs', function(el){
    var sched = F ? F.fsrs(F.generatorParameters({ enable_fuzz: true, request_retention: 0.9, maximum_interval: 365 })) : null;
    var prefs = lsGet('site_review_prefs', { decks: { english: true, n8n: true, python: true, js: true, grammar: false }, perDay: 15 });
    var deck = null, byId = {}, queue = [], cur = null, shown = false, again = [], undo = null;
    if(prefs.cap == null) prefs.cap = 60;
    // until the learner picks decks, only the journeys they started are on
    var studied = {}, anyStarted = false;
    function started(t){ return Object.keys(studied[t] || {}).length > 0; }
    function readStudied(){
      ['n8n', 'english', 'python', 'js'].forEach(function(t){ studied[t] = S.studiedWeeks(t); });
      anyStarted = ['n8n', 'english', 'python', 'js'].some(started);
      if(!prefs.chosen) prefs.decks = { english: started('english'), n8n: started('n8n'), python: started('python'), js: started('js'), grammar: false };
    }
    // English cards can be asked the other way round: the meaning first, then the word. Same card, same schedule.
    // A workplace phrase (wk:) has only its module title as the English «meaning», so it turns round in Arabic only.
    function reversed(d){ return !!prefs.reverse && d.tr === 'english' && (window.LANG !== 'en' || d.id.indexOf('wk:') !== 0); }
    // never a new card from a week not studied yet; bank words come with a started (or hand-picked) journey
    function eligible(d){
      if(d.w) return !!(studied[d.tr] || {})[d.w];
      return d.tr === 'grammar' || started(d.tr);
    }
    // cards reviewed today (new ones included) count towards the daily cap
    function room(){ return prefs.cap ? Math.max(0, prefs.cap - log().n) : Infinity; }
    function log(){ var l = lsGet('site_review_log', {}); return l[S.today()] || { n: 0, fresh: 0, again: 0 }; }
    function bump(rating, fresh){
      var l = lsGet('site_review_log', {}), d = S.today(), x = l[d] || { n: 0, fresh: 0, again: 0 };
      x.n++; if(fresh) x.fresh++; if(rating === 1) x.again++;
      l[d] = x;
      var keys = Object.keys(l).sort(); while(keys.length > 120) delete l[keys.shift()];
      lsSet('site_review_log', l);
    }
    function card(c){
      var o = Object.assign({}, c);
      o.due = new Date(c.due);
      if(c.last_review) o.last_review = new Date(c.last_review);
      return o;
    }
    // entries from a damaged or foreign backup without a schedule are ignored
    function state(){
      var m = S.get('srs'), out = {};
      Object.keys(m).forEach(function(k){ var s = m[k]; if(s && (s.del || s.c && s.c.due)) out[k] = s; });
      return out;
    }
    function build(){
      readStudied();
      var st = state(), now = Date.now(), on = prefs.decks;
      var due = [], fresh = [];
      deck.forEach(function(d){
        var s = st[d.id];
        if(!on[d.tr] && !(s && !s.del && s.add)) return;   // a card added by hand shows even when its deck is off
        if(s && !s.del){ if(!s.sus && new Date(s.c.due).getTime() <= now) due.push({ d: d, due: new Date(s.c.due).getTime() }); }
        else if(eligible(d)) fresh.push(d);
      });
      due.sort(function(a, b){ return a.due - b.due; });
      // new cards: the journey's words first (by week), then the rest in bank order
      fresh.sort(function(a, b){ return (a.w || 99) - (b.w || 99); });
      var newRoom = Math.max(0, (prefs.perDay || 0) - log().fresh);
      queue = due.map(function(x){ return x.d; }).concat(fresh.slice(0, newRoom)).slice(0, room());   // the rest stays due for tomorrow
      again = [];
      cur = null; shown = false;
    }
    function ivl(ms){
      var m = Math.round(ms / 60000);
      if(m < 60) return B(Math.max(1, m) + ' د', Math.max(1, m) + 'm');
      var h = Math.round(m / 60);
      if(h < 24) return B(h + ' س', h + 'h');
      var d = Math.round(h / 24);
      if(d < 31) return B(d + ' يوم', d + 'd');
      return B(Math.round(d / 30) + ' شهر', Math.round(d / 30) + 'mo');
    }
    function next(){
      var now = Date.now();
      // learning cards that came back due during the session go before the rest
      again.sort(function(a, b){ return a.due - b.due; });
      if(again.length && again[0].due <= now){ cur = again.shift().d; }
      else cur = queue.shift() || (again.length ? again.shift().d : null);
      shown = false;
      paint();
    }
    function counts(){
      var st = state(), on = prefs.decks, now = Date.now(), dueN = 0, learned = 0, tomorrow = 0, t = new Date(); t.setHours(24 + 23, 59, 59, 0);
      deck.forEach(function(d){
        var s = st[d.id];
        if(!s || s.del || s.sus || !(on[d.tr] || s.add)) return;
        learned++;
        var due = new Date(s.c.due).getTime();
        if(due <= now) dueN++; else if(due <= t.getTime()) tomorrow++;
      });
      return { due: dueN, learned: learned, tomorrow: tomorrow };
    }
    function bar(){
      var c = counts(), l = log();
      return '<div class="srs-bar"><div class="srs-decks" role="group" aria-label="' + esc(B('البطاقات التي تراجعها', 'Cards you review')) + '">' +
        DECKS.map(function(d){ return '<button type="button" class="cat-tab' + (prefs.decks[d.id] ? ' active' : '') + '" data-deck="' + d.id + '" aria-pressed="' + !!prefs.decks[d.id] + '">' + esc(B(d.t[0], d.t[1])) + '</button>'; }).join('') +
        '</div><label class="lib-filter"><span>' + esc(B('بطاقات جديدة في اليوم:', 'New cards a day:')) + '</span><select data-perday>' +
        [0, 5, 10, 15, 20, 30, 50].map(function(n){ return '<option value="' + n + '"' + (n === prefs.perDay ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label>' +
        '<label class="lib-filter"><span>' + esc(B('أقصى مراجعات في اليوم:', 'Most reviews a day:')) + '</span><select data-cap>' +
        [30, 60, 100, 200, 0].map(function(n){ return '<option value="' + n + '"' + (n === prefs.cap ? ' selected' : '') + '>' + (n || esc(B('بلا حد', 'No limit'))) + '</option>'; }).join('') + '</select></label>' +
        '<label class="task srs-reverse"><input type="checkbox" data-reverse' + (prefs.reverse ? ' checked' : '') + '> ' + esc(B('كلمات الإنجليزية: المعنى أولاً ثم الكلمة', 'English words: meaning first, then the word')) + '</label></div>' +
        '<p class="srs-counts" aria-live="polite">' + esc(B(
          'راجعت اليوم ' + l.n + ' · جديدة اليوم ' + l.fresh + '/' + prefs.perDay + ' · مستحقة الآن ' + c.due + ' · في مراجعتك ' + c.learned + ' بطاقة · غداً ' + c.tomorrow,
          'Reviewed today ' + l.n + ' · new today ' + l.fresh + '/' + prefs.perDay + ' · due now ' + c.due + ' · ' + c.learned + ' cards in review · tomorrow ' + c.tomorrow)) + '</p>';
    }
    function paint(){
      if(!deck){ el.innerHTML = '<p class="sub-note" aria-live="polite">' + esc(B('يجري تحميل البطاقات…', 'Loading the cards…')) + '</p>'; return; }
      var h = bar();
      if(!sched){ el.innerHTML = h + '<p class="lock-note">' + esc(B('لم تُحمَّل مكتبة المراجعة. حدّث الصفحة.', 'The review library did not load. Reload the page.')) + '</p>'; return; }
      if(undo) h += '<p class="sub-note" role="status">' + esc(B('عُلّقت البطاقة ولن تظهر مجدداً.', 'The card is suspended and will not show again.')) + ' <button type="button" class="ghost-btn" data-undo>' + esc(B('تراجع', 'Undo')) + '</button></p>';
      if(!cur && !anyStarted && !counts().learned && !prefs.chosen){
        el.innerHTML = h + '<p class="lock-note">' + esc(B('البطاقات تأتي من الدروس التي تدرسها. ابدأ رحلة أولاً، ثم تظهر كلماتها هنا.', 'Cards come from the lessons you study. Start a journey first and its words show up here.')) + ' <a href="index.html">' + esc(B('اختر رحلة', 'Choose a journey')) + '</a></p>'; return;
      }
      if(!cur){
        var c = counts();
        h += '<div class="srs-card done"><p class="srs-front">' + esc(B('أتممت مراجعة اليوم', "You're done for today")) + '</p><p class="sub-note">' +
          esc(B('تنتظرك غداً ' + c.tomorrow + ' بطاقة. يمكنك زيادة عدد البطاقات الجديدة من الأعلى إن أردت المتابعة.', c.tomorrow + ' cards are waiting tomorrow. Raise the new cards a day above to keep going.')) + '</p></div>';
        el.innerHTML = h; return;
      }
      var s = state()[cur.id], fresh = !s || s.del || !s.c.reps, isWord = cur.tr !== 'grammar', back = reversed(cur);
      var say = isWord && S.canSpeak && cur.tr === 'english' ? ' <button type="button" class="speak" data-say aria-label="' + esc(B('انطق', 'Pronounce')) + '">🔊</button>' : '';
      h += '<div class="srs-card" data-card><div class="srs-meta"><span class="tag">' + esc(B(DECKS.filter(function(d){ return d.id === cur.tr; })[0].t[0], DECKS.filter(function(d){ return d.id === cur.tr; })[0].t[1])) + '</span>' +
        (cur.c ? '<span class="tag">' + esc(L(cur.c)) + '</span>' : '') + (fresh ? '<span class="tag new">' + esc(B('جديدة', 'New')) + '</span>' : '') +
        '<span class="srs-left">' + esc(B('بقي ' + (queue.length + again.length + 1), (queue.length + again.length + 1) + ' left')) + '</span></div>' +
        (back ? '<div class="srs-front rev">' + fmt(cur.m) + '</div>'
          : '<div class="srs-front"' + (isWord ? ' dir="ltr" lang="en"' : '') + '>' + esc(L(cur.t)) + say + '</div>');
      if(!shown){
        h += '<button type="button" class="link-btn srs-show" data-show>' + esc(B('اعرض الإجابة', 'Show the answer')) + ' <kbd>Space</kbd></button>';
      }else{
        var prev = sched.repeat(s && !s.del ? card(s.c) : F.createEmptyCard(new Date()), new Date());
        h += '<div class="srs-back">' + (back ? '<p class="srs-front" dir="ltr" lang="en">' + esc(L(cur.t)) + say + '</p>' : '<p class="srs-mean">' + fmt(cur.m) + '</p>') +
          (cur.ex ? '<p class="srs-ex" dir="ltr">' + esc(L(cur.ex)).replace(/\n/g, '<br>') + '</p>' : '') + '</div>' +
          '<div class="srs-rate" role="group" aria-label="' + esc(B('كيف تذكّرتها؟', 'How well did you recall it?')) + '">' +
          [[1, 'نسيتها', 'Again'], [2, 'صعبة', 'Hard'], [3, 'جيدة', 'Good'], [4, 'سهلة', 'Easy']].map(function(r){
            return '<button type="button" class="rate r' + r[0] + '" data-rate="' + r[0] + '"><b>' + esc(B(r[1], r[2])) + '</b><span>' + ivl(prev[r[0]].card.due - Date.now()) + '</span><kbd>' + r[0] + '</kbd></button>';
          }).join('') + '</div>';
      }
      h += '<div class="jr-actions srs-sus"><button type="button" class="ghost-btn" data-sus="known">✓ ' + esc(B('أعرفها جيداً، لا تعرضها', 'I know this well, don\'t show it again')) + '</button>' +
        '<button type="button" class="ghost-btn" data-sus="hold">' + esc(B('علّق البطاقة', 'Suspend')) + '</button></div>';
      el.innerHTML = h + '</div>';
      var f = el.querySelector(shown ? '[data-rate="3"]' : '[data-show]');
      if(f && el._focus){ f.focus(); }
    }
    function rate(g){
      var st = state(), s = st[cur.id], fresh = !s || s.del;
      var r = sched.next(fresh ? F.createEmptyCard(new Date()) : card(s.c), new Date(), g);
      S.setItem('srs', cur.id, s && !s.del && s.add ? { c: r.card, add: 1 } : { c: r.card });
      bump(g, fresh);
      undo = null;
      var due = new Date(r.card.due).getTime();
      if(due - Date.now() < 20 * 60000) again.push({ d: cur, due: due });
      next();
    }
    // a suspended card keeps its schedule, with sus set, so it syncs and can come back
    function suspend(kind){
      var s = state()[cur.id];
      undo = { d: cur, old: s && !s.del ? s : null };
      S.setItem('srs', cur.id, { c: s && !s.del ? s.c : F.createEmptyCard(new Date()), sus: kind, add: s && !s.del && s.add ? 1 : 0 });
      next();
    }
    el.addEventListener('click', function(e){
      var b = e.target.closest('button');
      if(!b) return;
      el._focus = true;
      if(b.dataset.sus){ suspend(b.dataset.sus); return; }
      if(b.hasAttribute('data-undo') && undo){
        if(undo.old) S.setItem('srs', undo.d.id, { c: undo.old.c, add: undo.old.add || 0 }); else S.removeItem('srs', undo.d.id);
        if(cur) queue.unshift(cur);
        cur = undo.d; undo = null; shown = false; paint(); return;
      }
      if(b.dataset.deck){ prefs.chosen = true; prefs.decks[b.dataset.deck] = !prefs.decks[b.dataset.deck]; lsSet('site_review_prefs', prefs); build(); next(); return; }
      if(b.hasAttribute('data-show')){ shown = true; paint(); return; }
      if(b.hasAttribute('data-say')){ S.speak(L(cur.t)); return; }
      if(b.dataset.rate){ rate(Number(b.dataset.rate)); }
    });
    el.addEventListener('change', function(e){
      if(e.target.hasAttribute('data-perday')){ prefs.perDay = Number(e.target.value); lsSet('site_review_prefs', prefs); build(); next(); }
      if(e.target.hasAttribute('data-reverse')){ prefs.reverse = e.target.checked; lsSet('site_review_prefs', prefs); shown = false; paint(); }
      if(e.target.hasAttribute('data-cap')){ prefs.cap = Number(e.target.value); lsSet('site_review_prefs', prefs); build(); next(); }
    });
    document.addEventListener('keydown', function(e){
      if(!cur || !el.offsetParent || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '') || e.ctrlKey || e.metaKey || e.altKey) return;
      if(document.querySelector('dialog[open]')) return;
      if(!shown && (e.key === ' ' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button'))){ e.preventDefault(); shown = true; el._focus = true; paint(); }
      else if(shown && /^[1-4]$/.test(e.key)){ e.preventDefault(); el._focus = true; rate(Number(e.key)); }
    });
    // the other tabs (or a sync) changed the schedule: rebuild when nothing is on screen mid-answer
    document.addEventListener('site:store', function(e){ if(e.detail && e.detail.key === 'srs' && e.detail.remote && !shown){ build(); next(); } });
    paint();
    S.loadScript('assets/data/deck.js' + (S.version ? '?v=' + S.version : '')).then(function(){
      deck = window.SITE_DECK || [];
      deck.forEach(function(d){ byId[d.id] = d; });
      build(); next();
    }, function(){ el.innerHTML = '<p class="lock-note">' + esc(B('تعذّر تحميل البطاقات. تأكد من الاتصال بالإنترنت وحدّث الصفحة.', 'Could not load the cards. Check your connection and reload.')) + '</p>'; });
  });

  // ---------------- mistakes notebook ----------------
  X.type('mistakes', function(el){
    var tab = 'all', cur = null, answered = null, sure = false, pend = null;
    // typed and order questions (journey.js explains the kinds); a plain question compares the option index
    var J = window.JOURNEY;
    function right(q, ans){ return J && J.right ? J.right(q, ans) : ans === q.a; }
    function firstOrder(q){
      var arr = S.order(q.o.length, 'mk:' + (q.id || ''));
      return arr.every(function(v, i){ return v === i; }) ? arr.slice(1).concat(arr[0]) : arr;
    }
    function body(q){
      var done = answered != null;
      if(q.k === 'text'){
        return '<div class="q-in"><input type="text" class="q-text' + (done ? (right(q, answered) ? ' right' : ' wrong') : '') + '" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(done ? answered : '') + '"' +
          ' aria-label="' + esc(B('إجابتك', 'Your answer')) + '"' + (done ? ' disabled' : '') + '>' + (done ? '' : '<button type="button" class="link-btn" data-go>' + esc(B('تحقّق', 'Check')) + '</button>') + '</div>' +
          (done && !right(q, answered) ? '<div class="q-answer">' + esc(B('الإجابة:', 'Answer:')) + ' <code dir="ltr">' + esc(q.accept[0]) + '</code></div>' : '');
      }
      if(q.k === 'order'){
        var arr = done ? answered : (pend || (pend = firstOrder(q)));
        return '<ol class="q-order">' + arr.map(function(oi, p){
          return '<li><span class="q-step">' + S.codeText(q.o[oi], fmt) + '</span>' + (done ? '' : '<span class="q-move">' +
            '<button type="button" class="ghost-btn" data-mv="-1" data-p="' + p + '" aria-label="' + esc(B('إلى الأعلى', 'Move up')) + '"' + (p ? '' : ' disabled') + '>▲</button>' +
            '<button type="button" class="ghost-btn" data-mv="1" data-p="' + p + '" aria-label="' + esc(B('إلى الأسفل', 'Move down')) + '"' + (p < arr.length - 1 ? '' : ' disabled') + '>▼</button></span>') + '</li>';
        }).join('') + '</ol>' + (done ? '' : '<div class="q-in"><button type="button" class="link-btn" data-go>' + esc(B('تحقّق من الترتيب', 'Check the order')) + '</button></div>') +
          (done && !right(q, answered) ? '<div class="q-answer">' + esc(B('الترتيب الصحيح:', 'The right order:')) + '<ol>' + q.o.map(function(x){ return '<li>' + S.codeText(x, fmt) + '</li>'; }).join('') + '</ol></div>' : '');
      }
      return '<div class="q-opts">' + S.order(q.o.length, q.id || JSON.stringify(q.q)).map(function(i){ var o = q.o[i];
        var cls = '';
        if(done){ if(i === q.a) cls = ' right'; else if(i === answered) cls = ' wrong'; }
        return '<button type="button" class="q-opt' + cls + '" data-o="' + i + '"' + (done ? ' disabled' : '') + '>' + S.codeText(o, fmt) + '</button>';
      }).join('') + '</div>';
    }
    // an answer is in: right twice on two different days clears the question, a wrong one starts it over
    function settle(){
      var m = S.get('mistakes'), x = m[cur.id];
      if(x){
        if(right(x, answered)){
          // two right answers on two different days (two in one sitting is only short-term memory)
          var today = S.today(), first = x.okDay || (x.ok ? S.today(new Date(x.at)) : '');
          if(x.ok && first !== today){ S.removeItem('mistakes', cur.id); S.toast(B('أُزيل من الدفتر ✓', 'Cleared from the notebook ✓')); }
          else { x.ok = 1; x.okDay = first || today; S.setItem('mistakes', cur.id, x); }
        }
        else { x.ok = 0; x.okDay = ''; x.n = (x.n || 1) + 1; S.setItem('mistakes', cur.id, x); }
        cur = Object.assign({ id: cur.id }, x);
      }
      paint();
    }
    function list(){
      return S.items('mistakes').filter(function(m){ return tab === 'all' || m.tr === tab; }).sort(function(a, b){ return (a.ok - b.ok) || (b.n - a.n) || (a.at - b.at); });
    }
    function pick(){
      var l = list();
      // interleave: don't ask the same source twice in a row when there is a choice
      var prevFrom = cur ? L(cur.from) : '';
      cur = l.filter(function(m){ return L(m.from) !== prevFrom; })[0] || l[0] || null;
      answered = null; pend = null;
    }
    function paint(){
      var all = S.items('mistakes'), l = list();
      var h = '<div class="cat-tabs">' + [['all', 'الكل', 'All'], ['n8n', 'n8n', 'n8n'], ['python', 'بايثون', 'Python'], ['js', 'جافاسكريبت', 'JavaScript'], ['english', 'الإنجليزية', 'English']].map(function(t){
        var n = t[0] === 'all' ? all.length : all.filter(function(m){ return m.tr === t[0]; }).length;
        return '<button type="button" class="cat-tab' + (tab === t[0] ? ' active' : '') + '" data-tab="' + t[0] + '">' + esc(B(t[1], t[2])) + ' (' + n + ')</button>';
      }).join('') + '</div>';
      if(!cur){
        h += '<p class="sub-note">' + esc(all.length ? B('لا توجد أخطاء هنا. أحسنت 👏', 'No mistakes here. Well done 👏') :
          B('لا توجد أخطاء بعد. أي سؤال تخطئ فيه في الرحلة أو الاختبارات سيظهر هنا تلقائياً.', 'No mistakes yet. Any question you get wrong in the journey or the quizzes shows up here by itself.')) + '</p>';
        el.innerHTML = h; return;
      }
      var q = cur;
      h += '<div class="q-card mk-card"><div class="qn">' + esc(L(q.from)) + ' · ' + esc(B('أخطأت فيه ' + q.n + ' مرة', 'wrong ' + q.n + '×')) +
        (q.ok ? ' · ' + esc(B('أصبت مرة، وبقيت مرة في يوم آخر', 'right once, once more on another day')) : '') + '</div><div class="qq">' + S.codeText(q.q, fmt) + '</div>' + body(q);
      if(answered != null){
        var ok = right(q, answered);
        h += '<div class="q-why">' + (ok ? '✓ ' + esc(B('صح.', 'Right.')) : '✗ ' + (q.k ? '' : esc(B('الإجابة الصحيحة مظلَّلة بالأخضر.', 'The right answer is in green.')))) + ' ' + fmt(q.why) + '</div>' +
          '<div class="jr-actions"><button type="button" class="link-btn" data-next>' + esc(B('السؤال التالي', 'Next question')) + ' ' + (window.LANG === 'en' ? '→' : '←') + '</button>' + weekLink(q) + '</div>';
      }
      h += '</div>';
      h += '<details class="mk-all"><summary>' + esc(B('كل الأخطاء (' + l.length + ')', 'All mistakes (' + l.length + ')')) + '</summary><ul class="mk-list">' +
        l.map(function(m){
          return '<li><span class="mk-q">' + fmt(m.q) + '</span><span class="sub-note">' + esc(L(m.from)) + ' · ×' + m.n + '</span>' +
            '<button type="button" class="ghost-btn" data-del="' + esc(m.id) + '">' + esc(B('أزله', 'Remove')) + '</button></li>';
        }).join('') + '</ul><button type="button" class="ghost-btn" data-clear>' + esc(sure ? B('متأكد؟ اضغط مرة أخرى لحذف الكل', 'Sure? Click again to clear everything') : B('احذف الكل', 'Clear all')) + '</button></details>';
      el.innerHTML = h;
    }
    // a link back to where the question came from
    function weekLink(q){
      var m = /^(n8n|english|python|js):w(\d\d)(?:d(\d))?/.exec(q.id);
      if(!m) return q.tr === 'english' && /quiz-/.test(q.id) ? '<a class="ghost-btn" href="english.html#quiz">' + esc(B('افتح الاختبار', 'Open the quiz')) + '</a>' : '';
      return '<a class="ghost-btn" href="' + m[1] + '.html#journey?w=' + Number(m[2]) + (m[3] ? '&d=' + m[3] : '') + '">' + esc(B('راجع الدرس', 'Review the lesson')) + '</a>';
    }
    el.addEventListener('click', function(e){
      var b = e.target.closest('button');
      if(!b) return;
      if(b.dataset.tab){ tab = b.dataset.tab; cur = null; pick(); paint(); return; }
      if(b.dataset.o != null && cur && answered == null){ answered = Number(b.dataset.o); settle(); return; }
      if(b.dataset.mv && cur && answered == null && pend){
        var p = Number(b.dataset.p), to = p + Number(b.dataset.mv);
        if(to >= 0 && to < pend.length){ var sw = pend[p]; pend[p] = pend[to]; pend[to] = sw; paint(); }
        return;
      }
      if(b.hasAttribute('data-go') && cur && answered == null){
        if(cur.k === 'order') answered = pend || firstOrder(cur);
        else { var v = el.querySelector('.mk-card .q-text'); if(!v || !v.value.trim()) return; answered = v.value; }
        settle(); return;
      }
      if(b.hasAttribute('data-next')){ pick(); paint(); return; }
      if(b.dataset.del){ S.removeItem('mistakes', b.dataset.del); if(cur && cur.id === b.dataset.del) pick(); paint(); el.querySelector('.mk-all').open = true; return; }
      if(b.hasAttribute('data-clear')){
        if(!sure){ sure = true; paint(); el.querySelector('.mk-all').open = true; return; }
        sure = false;
        S.items('mistakes').forEach(function(m){ if(tab === 'all' || m.tr === tab) S.removeItem('mistakes', m.id); });
        cur = null; pick(); paint();
      }
    });
    document.addEventListener('site:store', function(e){ if(e.detail && e.detail.key === 'mistakes' && e.detail.remote && answered == null){ pick(); paint(); } });
    pick(); paint();
  });

  // ---------------- stats ----------------
  function heat(){ return S.heatmap(26); }   // the shared study-day map (store.js)
  function journeyOf(track){
    var p = lsGet('journey_' + track + '_v1', null) || {}, tests = p.tests || {}, out = [];
    for(var n = 1; n <= 48; n++){
      var at = tests['w' + (n < 10 ? '0' : '') + n + '-test'] || [];
      var best = at.reduce(function(m, t){ return Math.max(m, t.total ? t.score / t.total : 0); }, 0);
      out.push({ n: n, best: at.length ? Math.round(best * 100) : null, tries: at.length });
    }
    var exams = 0;
    ['m1-exam', 'm2-exam', 'm3-exam', 'm4-exam', 'm5-exam', 'm6-exam', 'm7-exam', 'm8-exam', 'm9-exam', 'm10-exam', 'm11-exam', 'final-exam'].forEach(function(id){
      if((tests[id] || []).some(function(t){ return t.total && t.score / t.total >= 0.7; })) exams++;
    });
    return { weeks: out, passed: out.filter(function(w){ return w.best >= 70; }).length, exams: exams };
  }
  function bars(track, J){
    var w = J.weeks.length * 12 + 36, h = 130, top = 10, base = 100;
    var svg = '<svg class="bars" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(B('أحسن درجة في كل اختبار أسبوعي', 'Best score in each weekly test')) + '" dir="ltr">';
    [0, 50, 100].forEach(function(v){ var y = base - v * (base - top) / 100; svg += '<line x1="30" x2="' + (w - 4) + '" y1="' + y + '" y2="' + y + '" class="grid"/><text x="26" y="' + (y + 4) + '" class="ax" text-anchor="end">' + v + '%</text>'; });
    var y70 = base - 70 * (base - top) / 100;
    svg += '<line x1="30" x2="' + (w - 4) + '" y1="' + y70 + '" y2="' + y70 + '" class="pass"/><text x="' + (w - 4) + '" y="' + (y70 - 3) + '" class="ax" text-anchor="end">70%</text>';
    J.weeks.forEach(function(x, i){
      var bx = 34 + i * 12, bw = 9;
      var tip = B('الأسبوع ' + x.n + ': ', 'Week ' + x.n + ': ') + (x.best == null ? B('لم تُختبر بعد', 'not taken yet') : x.best + '% · ' + B(x.tries + ' محاولة', x.tries + (x.tries === 1 ? ' try' : ' tries')));
      if(x.best != null && x.best > 0){
        var bh = x.best * (base - top) / 100, r = Math.min(4, bh);
        // 4px rounded top, square at the baseline
        svg += '<path d="M' + bx + ' ' + base + 'V' + (base - bh + r) + 'Q' + bx + ' ' + (base - bh) + ' ' + (bx + r) + ' ' + (base - bh) + 'H' + (bx + bw - r) + 'Q' + (bx + bw) + ' ' + (base - bh) + ' ' + (bx + bw) + ' ' + (base - bh + r) + 'V' + base + 'Z" class="bar" data-tip="' + esc(tip) + '"><title>' + esc(tip) + '</title></path>';
      }
      // a wide invisible hit target per week, so the empty weeks have a tooltip too
      svg += '<rect x="' + (bx - 2) + '" y="' + top + '" width="' + (bw + 4) + '" height="' + (base - top) + '" fill="transparent" data-tip="' + esc(tip) + '"><title>' + esc(tip) + '</title></rect>';
      if(x.n === 1 || x.n % 4 === 0) svg += '<text x="' + (bx + bw / 2) + '" y="' + (base + 14) + '" class="ax" text-anchor="middle">' + x.n + '</text>';
    });
    svg += '<line x1="30" x2="' + (w - 4) + '" y1="' + base + '" y2="' + base + '" class="axis"/><text x="' + (w / 2) + '" y="' + (h - 2) + '" class="ax" text-anchor="middle">' + esc(B('الأسبوع', 'week')) + '</text></svg>';
    return svg;
  }
  X.type('stats', function(el){
    function paint(){
      var hm = heat(), srs = S.items('srs'), log = lsGet('site_review_log', {}), n = 0, ag = 0, since = new Date(); since.setDate(since.getDate() - 30);
      Object.keys(log).forEach(function(d){ if(new Date(d) >= since){ n += log[d].n; ag += log[d].again; } });
      var mature = srs.filter(function(s){ return s.c && s.c.stability >= 21; }).length;
      var tracks = [['n8n', 'رحلة n8n', 'n8n journey'], ['python', 'رحلة بايثون', 'Python journey'], ['js', 'رحلة جافاسكريبت', 'JavaScript journey'], ['english', 'إنجليزية المبرمج', 'Programmer English']].map(function(t){ return { id: t[0], name: B(t[1], t[2]), J: journeyOf(t[0]) }; });
      var tile = function(num, lbl){ return '<div class="streak-card"><div class="num">' + num + '</div><div class="lbl">' + esc(lbl) + '</div></div>'; };
      var h = '<div class="stat-cards stats-tiles">' +
        tile(S.streak(), B('يوم متتالي 🔥', 'day streak 🔥')) + tile(hm.studied, B('يوم ذاكرت فيه (6 أشهر)', 'study days (6 months)')) +
        tile(srs.length, B('بطاقة في مراجعتك', 'cards in review')) + tile(mature, B('بطاقة ثابتة (+21 يوم)', 'mature cards (21d+)')) +
        tile(n ? Math.round((1 - ag / n) * 100) + '%' : '—', B('تذكّرتها بشكل صحيح (30 يوماً)', 'recall rate (30 days)')) + '</div>';
      h += '<div class="chart-box"><h3 class="sub-h">' + esc(B('أيام المذاكرة', 'Study days')) + '</h3>' + hm.html +
        '<p class="sub-note">' + esc(B('ذاكرت ' + hm.studied + ' يوم في آخر 26 أسبوع، وأطول سلسلة ' + hm.best + ' يوم.', 'You studied on ' + hm.studied + ' days in the last 26 weeks; your longest run is ' + hm.best + ' days.')) + '</p></div>';
      tracks.forEach(function(t){
        h += '<div class="chart-box"><h3 class="sub-h">' + esc(t.name) + ' — ' + esc(B('اجتزت ' + t.J.passed + ' من 48 أسبوع · ' + t.J.exams + ' من 12 امتحان', t.J.passed + ' of 48 weeks passed · ' + t.J.exams + ' of 12 exams')) + '</h3>' +
          bars(t.id, t.J) + '<p class="sub-note">' + esc(B('كل عمود = أفضل درجة في اختبار الأسبوع. الخط البرتقالي = 70%، وهي درجة النجاح التي تفتح الأسبوع التالي.', 'Each bar is your best weekly-test score. The orange line is 70%, the pass mark that opens the next week.')) + '</p>' + '<details class="ans"><summary>' + esc(B('اعرض الأرقام كجدول', 'Show the numbers as a table')) + '</summary><table class="num-table"><tr><th>' + esc(B('الأسبوع', 'Week')) + '</th><th>' +
          esc(B('أحسن درجة', 'Best score')) + '</th><th>' + esc(B('محاولات', 'Tries')) + '</th></tr>' +
          t.J.weeks.filter(function(w){ return w.tries; }).map(function(w){ return '<tr><td>' + w.n + '</td><td>' + w.best + '%</td><td>' + w.tries + '</td></tr>'; }).join('') +
          '</table></details></div>';
      });
      // weak spots: where most mistakes come from
      var groups = {};
      S.items('mistakes').forEach(function(m){ var k = L(m.from) || '—'; (groups[k] = groups[k] || { n: 0, m: m }).n += m.n || 1; });
      var weak = Object.keys(groups).sort(function(a, b){ return groups[b].n - groups[a].n; }).slice(0, 6);
      h += '<div class="chart-box"><h3 class="sub-h">' + esc(B('نقاط ضعفك', 'Your weak spots')) + '</h3>' + (weak.length ? '<ul class="weak-list">' + weak.map(function(k){
        var m = /^(n8n|english|python|js):w(\d\d)(?:d(\d))?/.exec(groups[k].m.id);
        var link = m ? '<a href="' + m[1] + '.html#journey?w=' + Number(m[2]) + (m[3] ? '&d=' + m[3] : '') + '">' + esc(B('راجع', 'Review')) + ' ↗</a>' : '';
        return '<li><b>' + esc(k) + '</b> <span class="sub-note">' + esc(B(groups[k].n + ' خطأ', groups[k].n + ' mistakes')) + '</span> ' + link + '</li>';
      }).join('') + '</ul>' : '<p class="sub-note">' + esc(B('لا توجد أخطاء مسجَّلة بعد.', 'No mistakes recorded yet.')) + '</p>') + '</div>';
      el.innerHTML = h + '<div class="chart-tip" role="tooltip" hidden></div>';
    }
    // one tooltip for every mark with data-tip
    el.addEventListener('mousemove', function(e){
      var t = e.target.closest && e.target.closest('[data-tip]'), tip = el.querySelector('.chart-tip');
      if(!tip) return;
      if(!t){ tip.hidden = true; return; }
      tip.textContent = t.getAttribute('data-tip');
      tip.hidden = false;
      var r = el.getBoundingClientRect();
      tip.style.left = Math.min(r.width - 180, Math.max(0, e.clientX - r.left + 12)) + 'px';
      tip.style.top = (e.clientY - r.top + 14) + 'px';
    });
    el.addEventListener('mouseleave', function(){ var tip = el.querySelector('.chart-tip'); if(tip) tip.hidden = true; });
    document.addEventListener('site:store', function(e){ if(e.detail && e.detail.remote) paint(); });
    paint();
  });

  // ---------------- backup and offline ----------------
  X.type('backup', function(el){
    var pending = null, msg = '';
    function paint(){
      var sw = 'serviceWorker' in navigator, ctl = sw && navigator.serviceWorker.controller;
      el.innerHTML = '<div class="learn-grid bk-grid">' +
        '<div class="md-card"><p class="sub-note" data-storage></p><h3>' + esc(B('نسخة احتياطية', 'Backup')) + '</h3><p>' + esc(B('ملف JSON فيه تقدّمك في كل الرحلات والاختبارات والمراجعة ودفتر الأخطاء والمعمل وبرومبتاتك.', 'A JSON file with your progress in every journey, tests, review, mistakes, lab and your prompts.')) + '</p>' +
        '<div class="jr-actions"><button type="button" class="link-btn" data-export>' + esc(B('نزّل النسخة', 'Download backup')) + '</button>' +
        '<label class="ghost-btn file-btn">' + esc(B('استعد نسخة…', 'Restore a backup…')) + '<input type="file" accept="application/json,.json" data-import hidden></label></div>' +
        (pending ? '<p class="lock-note">' + esc(B('سيستبدل هذا الملف التقدّم المحفوظ على هذا المتصفح (' + pending.n + ' عنصر، أُنشئ ' + pending.at + ').', 'This file will replace the progress in this browser (' + pending.n + ' items, made ' + pending.at + ').')) +
          '</p><div class="jr-actions"><button type="button" class="link-btn" data-restore>' + esc(B('نعم، استعدها', 'Yes, restore it')) + '</button><button type="button" class="ghost-btn" data-cancel>' + esc(B('إلغاء', 'Cancel')) + '</button></div>' : '') +
        '<p class="acct-msg" role="alert">' + esc(msg) + '</p></div>' +
        '<div class="md-card"><h3>' + esc(B('بدون إنترنت', 'Offline')) + '</h3><p>' + esc(!sw ? B('لا يدعم هذا المتصفح الاستخدام بدون إنترنت.', 'This browser does not support offline use.') :
          ctl ? B('يعمل الموقع كتطبيق: الصفحات التي فتحتها من قبل متاحة بدون إنترنت. اضغط أدناه لتحمّل كل شيء مرة واحدة (الرحلات الأربع بأسابيعها الـ 192، والمراجعة، والبحث، والمعمل): نحو 5 ميغابايت، ويُفضَّل عبر Wi-Fi.', 'The site runs as an app: the pages you opened before work offline. Press below to download everything at once (all four journeys with their 192 weeks, review, search and the lab): about 5 MB, best on Wi-Fi.') :
          B('افتح الموقع مرة أخرى وأنت متصل ليتجهّز للاستخدام بدون إنترنت.', 'Open the site once more while online so it can get ready for offline use.')) + '</p>' +
        (ctl ? '<div class="jr-actions"><button type="button" class="link-btn" data-offline>' + esc(B('حمّل الموقع كله للمذاكرة بدون إنترنت', 'Download the whole site for offline study')) + '</button><span class="sub-note" data-offmsg aria-live="polite"></span></div>' : '') +
        '<p class="sub-note">' + esc(B('ويمكنك تثبيت الموقع على الهاتف أو الكمبيوتر من «الإعدادات» ⚙️ أو من قائمة المتصفح ← «إضافة إلى الشاشة الرئيسية».', 'You can also install the site on your phone or computer from the ⚙️ Settings menu or the browser menu → «Add to home screen».')) + '</p></div>' +
        '<div class="md-card"><h3>' + esc(B('الحساب', 'Account')) + '</h3><p>' + esc(B('إن سجّلت الدخول (زر «سجّل الدخول» في الأعلى)، تتزامن المراجعة ودفتر الأخطاء والمعمل وبرومبتاتك على الإنترنت مع الرحلات، وتتابع من أي جهاز.', 'When you sign in (the «Sign in» button above), your review, mistakes, lab and prompts sync online along with the journeys, so you can continue on any device.')) + '</p></div></div>';
      storageInfo();
    }
    // how full the browser's storage is, and whether it promised to keep it
    function storageInfo(){
      var p = el.querySelector('[data-storage]');
      if(!p) return;
      var kb = Math.round(S.ownBytes() / 1024);
      var line = B('الموقع يستخدم ' + kb + ' كيلوبايت من التخزين المحلي (الحد نحو 5 ميغابايت).', 'This site uses ' + kb + ' KB of local storage (the limit is about 5 MB).');
      p.textContent = line;
      var st = navigator.storage;
      if(st && st.persisted) st.persisted().then(function(ok){
        p.textContent = line + ' ' + (ok ? B('المتصفح تعهّد بعدم مسحه تلقائياً.', 'The browser has agreed not to clear it automatically.') : B('المتصفح قد يمسحه عند امتلاء القرص أو طول الغياب.', 'The browser may clear it when the disk is full or after a long absence.'));
      }, function(){});
    }
    document.addEventListener('site:persisted', storageInfo);

    el.addEventListener('click', function(e){
      var b = e.target.closest('button');
      if(!b) return;
      if(b.hasAttribute('data-export')){ S.exportBackup(); return; }
      if(b.hasAttribute('data-cancel')){ pending = null; paint(); return; }
      if(b.hasAttribute('data-restore') && pending){
        try{ var n = S.importBackup(pending.text); msg = ''; S.toast(B('استُعيد ' + n + ' عنصر ✓', n + ' items restored ✓')); setTimeout(function(){ location.reload(); }, 900); }
        catch(err){ msg = err.message; }
        pending = null; paint(); return;
      }
      if(b.hasAttribute('data-offline')){
        var urls = [];
        ['n8n', 'english', 'python', 'js'].forEach(function(t){ for(var i = 1; i <= 48; i++) urls.push('content/' + t + '/weeks/w' + (i < 10 ? '0' : '') + i + '.js' + (S.version ? '?v=' + S.version : '')); });
        var out = el.querySelector('[data-offmsg]'), ch = new MessageChannel();
        b.disabled = true;
        ch.port1.onmessage = function(ev){
          out.textContent = ev.data.end ? B('✓ الموقع كله متاح بدون إنترنت.', '✓ The whole site is available offline.') : B('يجري تحميل ' + ev.data.done + ' من ' + ev.data.total, 'Downloading ' + ev.data.done + ' of ' + ev.data.total);
          if(ev.data.end) b.disabled = false;
        };
        navigator.serviceWorker.controller.postMessage({ type: 'cache-all', urls: urls }, [ch.port2]);
      }
    });
    el.addEventListener('change', function(e){
      if(!e.target.hasAttribute('data-import') || !e.target.files[0]) return;
      var r = new FileReader();
      r.onload = function(){
        try{
          var b = JSON.parse(r.result);
          if(!b || b.app !== 'learn-n8n-english' || !b.data) throw new Error();
          pending = { text: r.result, n: Object.keys(b.data).length, at: new Date(b.at).toLocaleString(window.LANG === 'en' ? 'en-GB' : 'ar-EG') }; msg = '';
        }catch(err){ pending = null; msg = B('هذا الملف ليس نسخة احتياطية من الموقع.', 'This file is not a backup of this site.'); }
        paint();
      };
      r.readAsText(e.target.files[0]);
    });
    paint();
  });
})();
