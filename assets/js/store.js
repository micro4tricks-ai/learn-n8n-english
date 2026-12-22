/* What the learner's browser keeps: safe writes, the small stores synced with the account (review cards, mistakes,
 * lab, prompts…), the mistakes notebook, activity per day with the streak and the heatmap. Loaded after site.js. */
(function(){
  var S = window.SITE;
  var emit = S.emit;

  // ---------- stores (synced with the account when signed in) ----------
  // A store is a map {id: item}; every item carries `at` (ms). Merging keeps the newer item per id,
  // and a removed item stays as {del: 1, at} so the removal syncs too.
  var PREFIX = 'site_';
  // Every write of learner data goes through here: a full or blocked storage must never fail silently.
  var warned = false;
  S.write = function(key, value){
    try{ localStorage.setItem(key, value); return true; }
    catch(e){ storageFailed(); return false; }
  };
  function storageFailed(){
    emit('site:storage-error');
    if(warned) return;
    warned = true;
    var bar = document.createElement('div');
    bar.className = 'site-banner danger'; bar.id = 'storageWarn'; bar.setAttribute('role', 'alert');
    bar.innerHTML = '<span>' + S.esc(S.B('تعذّر حفظ تقدمك على هذا الجهاز (المساحة ممتلئة أو التخزين محظور). نزّل نسخة احتياطية الآن.',
      'Saving your progress on this device failed (storage is full or blocked). Download a backup now.')) + '</span>' +
      '<button type="button" class="link-btn" data-bk>' + S.esc(S.B('نزّل نسخة احتياطية', 'Download a backup')) + '</button>' +
      '<button type="button" class="ghost-btn" data-x aria-label="' + S.esc(S.B('إغلاق', 'Close')) + '">✕</button>';
    bar.addEventListener('click', function(e){
      if(e.target.closest('[data-bk]')) S.exportBackup();
      if(e.target.closest('[data-x]')) bar.remove();
    });
    document.body.appendChild(bar);
  }
  // ask the browser not to clear this site's storage (once, on the first interaction)
  S.persisted = null;
  function askPersist(){
    var st = navigator.storage;
    if(!st || !st.persist) return;
    st.persisted().then(function(p){ return p || st.persist(); }).then(function(p){ S.persisted = p; emit('site:persisted'); }, function(){});
  }
  document.addEventListener('pointerdown', askPersist, { once: true });
  S.ownBytes = function(){
    var n = 0;
    try{
      for(var i = 0; i < localStorage.length; i++){
        var k = localStorage.key(i);
        if(/^(site_|journey|eng_|n8n_)/.test(k)) n += (k.length + localStorage.getItem(k).length) * 2;
      }
    }catch(e){}
    return n;
  };
  S.SYNC_KEYS = ['srs', 'mistakes', 'lab', 'prompts', 'fav', 'speak', 'done', 'links'];
  S.get = function(key){ try{ return JSON.parse(localStorage.getItem(PREFIX + key)) || {}; }catch(e){ return {}; } };
  S.put = function(key, map, quiet){
    S.write(PREFIX + key, JSON.stringify(map));
    if(!quiet){ activity(); emit('site:store', { key: key }); }
  };
  S.setItem = function(key, id, item){
    var m = S.get(key);
    item.at = Date.now();
    m[id] = item;
    S.put(key, m);
    return item;
  };
  S.removeItem = function(key, id){ S.setItem(key, id, { del: 1 }); };
  S.items = function(key){
    var m = S.get(key), out = [];
    Object.keys(m).forEach(function(id){ if(m[id] && !m[id].del) out.push(Object.assign({ id: id }, m[id])); });
    return out;
  };
  S.merge = function(a, b){
    var out = {};
    [a || {}, b || {}].forEach(function(m){
      Object.keys(m).forEach(function(id){
        var x = m[id];
        if(!x || typeof x !== 'object') return;
        if(!out[id] || (x.at || 0) > (out[id].at || 0)) out[id] = x;
      });
    });
    return out;
  };

  // weeks of a journey the learner has really studied: a checked task and an answered question, or a sent weekly test
  S.studiedWeeks = function(track){
    var p = {}; try{ p = JSON.parse(localStorage.getItem('journey_' + track + '_v1')) || {}; }catch(e){}
    var done = {}, weeks = {};
    Object.keys(p.done || {}).forEach(function(k){ var m = /^pw(\d\d)d\d_/.exec(k); if(m && p.done[k]) done[m[1]] = 1; });
    Object.keys(p.answers || {}).forEach(function(k){ var m = /^qw(\d\d)d\d_/.exec(k); if(m && done[m[1]]) weeks[Number(m[1])] = 1; });
    Object.keys(p.tests || {}).forEach(function(k){ var m = /^w(\d\d)-test$/.exec(k); if(m && (p.tests[k] || []).length) weeks[Number(m[1])] = 1; });
    return weeks;
  };

  // ---------- mistakes notebook ----------
  // q: {q, o[], a, why} with {ar, en} texts (or a typed question {k: 'text', accept[]}, or {k: 'order', o[]}: see journey.js).
  // Wrong answers from the journey, the exams and the quizzes land here;
  // answering one right twice in the review page clears it.
  S.mistake = function(track, id, q, chosen, from){
    if(!q || (!q.o && !q.accept)) return;
    var m = S.get('mistakes'), old = m[id] && !m[id].del ? m[id] : null;
    m[id] = { tr: track, q: q.q, o: q.o, a: q.a, why: q.why || '', chosen: chosen, from: from || '', n: (old ? old.n || 1 : 0) + 1, ok: 0, okDay: '', at: Date.now() };
    if(q.k){ m[id].k = q.k; if(q.accept) m[id].accept = q.accept; if(q.cs) m[id].cs = 1; if(q.sp === 0) m[id].sp = 0; }
    S.put('mistakes', m);
  };

  // ---------- add a card to the spaced review ----------
  // A fresh FSRS card that is due now; review.js schedules it from there. `add` shows it even when its deck is switched off.
  // false = it was already in the review.
  S.addCard = function(id){
    var s = S.get('srs')[id], live = s && !s.del;
    S.setItem('srs', id, { c: live ? s.c : { due: new Date().toISOString(), stability: 0, difficulty: 0, elapsed_days: 0, scheduled_days: 0, learning_steps: 0, reps: 0, lapses: 0, state: 0 }, add: 1 });
    return !live || !!s.sus;
  };

  // ---------- activity (one count per day with any study action) ----------
  function activity(){
    var a = {}; try{ a = JSON.parse(localStorage.getItem(PREFIX + 'activity')) || {}; }catch(e){}
    var d = S.today();
    a[d] = (a[d] || 0) + 1;
    var keys = Object.keys(a).sort();
    while(keys.length > 400) delete a[keys.shift()];
    S.write(PREFIX + 'activity', JSON.stringify(a));
  }
  S.touch = activity;   // for the reference sections of the journey pages (flashcards, quizzes…)
  // ---------- study-day map (review stats, home): a cell per day, darker = more study actions ----------
  function bin(n){ return !n ? 0 : n <= 2 ? 1 : n <= 6 ? 2 : n <= 15 ? 3 : 4; }
  S.heatmap = function(weeks){
    var a = S.activity(), cell = 12, gap = 2, days = [];
    var end = new Date(); end.setHours(0, 0, 0, 0);
    var start = new Date(end); start.setDate(end.getDate() - end.getDay() - (weeks - 1) * 7);   // a Sunday, `weeks` weeks back
    var studied = 0, best = 0, run = 0;
    var svg = '<svg class="heat" viewBox="0 0 ' + (weeks * (cell + gap) + 60) + ' ' + (7 * (cell + gap) + 18) + '" role="img" aria-label="' +
      S.esc(S.B('خريطة أيام المذاكرة لآخر ' + weeks + ' أسبوع', 'Study days over the last ' + weeks + ' weeks')) + '" dir="ltr">';
    for(var i = 0; i < weeks * 7; i++){
      var d = new Date(start); d.setDate(start.getDate() + i);
      if(d > end) break;
      var k = S.today(d), n = a[k] || 0;
      if(n){ studied++; run++; best = Math.max(best, run); } else run = 0;
      var x = Math.floor(i / 7) * (cell + gap) + 28, y = (i % 7) * (cell + gap) + 16;
      var lbl = d.toLocaleDateString(window.LANG === 'en' ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'short' }) + ': ' + (n ? S.B(n + ' نشاط', n + (n === 1 ? ' action' : ' actions')) : S.B('لا مذاكرة', 'no study'));
      svg += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" rx="3" class="h' + bin(n) + '" data-tip="' + S.esc(lbl) + '"><title>' + S.esc(lbl) + '</title></rect>';
      if(d.getDate() === 1) svg += '<text x="' + x + '" y="10" class="heat-m">' + S.esc(d.toLocaleDateString(window.LANG === 'en' ? 'en-GB' : 'ar-EG', { month: 'short' })) + '</text>';
    }
    svg += '</svg>';
    var legend = '<div class="heat-legend" dir="ltr"><span>' + S.esc(S.B('أقل', 'Less')) + '</span>' + [0, 1, 2, 3, 4].map(function(c){ return '<i class="h' + c + '"></i>'; }).join('') + '<span>' + S.esc(S.B('أكثر', 'More')) + '</span></div>';
    return { html: svg + legend, studied: studied, best: best };
  };
  S.activity = function(){ try{ return JSON.parse(localStorage.getItem(PREFIX + 'activity')) || {}; }catch(e){ return {}; } };
  S.streak = function(){
    var a = S.activity(), d = new Date(), n = 0;
    if(!a[S.today(d)]) d.setDate(d.getDate() - 1);
    while(a[S.today(d)]){ n++; d.setDate(d.getDate() - 1); }
    return n;
  };
  document.addEventListener('journey:change', activity);
})();
