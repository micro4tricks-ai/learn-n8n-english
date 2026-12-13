/* library.html: the libraries of the four journeys in one list, with a track filter.
 * The data stays where it is (N8N_DATA, EN_DATA, PY_DATA, JS_DATA and content/library/*.js), and the «read»
 * marks stay in the stores the track pages always used:
 *   n8n and English     n8n_plan_v2.lib / eng_plan_v1.lib, keyed 'l_' + the address
 *   Python, JavaScript  the `done` store, pylib:<id> / jslib:<id>
 * #library?f=<track>&q=<text> opens filtered. */
(function(){
  var S = window.SITE, X = window.SECTIONS, B = S.B, esc = S.esc;
  var TRACKS = [['all', 'الكل', 'All'], ['n8n', 'n8n', 'n8n'], ['python', 'بايثون', 'Python'], ['js', 'جافاسكريبت', 'JavaScript'], ['english', 'الإنجليزية', 'English']];
  // the two reference stores, with the full shape their track app expects
  var PLANS = {
    n8n: { key: 'n8n_plan_v2', maps: ['tasks', 'terms', 'proj', 'cap', 'skills', 'sprint', 'quiz', 'lib'] },
    english: { key: 'eng_plan_v1', maps: ['tasks', 'vocab', 'sprint', 'quiz', 'lib', 'plan', 'skills', 'proj', 'cap'] }
  };
  var DONE = { python: 'pylib', js: 'jslib' };
  // a level written as text («مبتدئ → متوسط», «A2») matches by these words; Python and JavaScript use b / i / a
  var LVRX = { b: /مبتدئ|beginner|A1|A2/i, i: /متوسط|intermediate|B1|B2/i, a: /متقدم|advanced|C1|C2/i };
  var PAGE = 48;
  function fmt(s){ return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function name(id){ var t = TRACKS.filter(function(x){ return x[0] === id; })[0]; return B(t[1], t[2]); }
  function addrKey(url){ return 'l_' + url.replace(/[^a-z0-9]+/gi, '_').slice(-60); }

  function readPlan(tr){
    try{ var s = JSON.parse(localStorage.getItem(PLANS[tr].key)); return s && typeof s === 'object' ? s : null; }catch(e){ return null; }
  }
  // the stored plan is read again for every mark, and only its `lib` (and the study-day streak) change
  function markPlan(tr, key, on){
    var s = readPlan(tr);
    if(!s){ s = { lastDate: null, streak: 0 }; PLANS[tr].maps.forEach(function(k){ s[k] = {}; }); }
    s.lib = s.lib || {};
    s.lib[key] = on;
    if(on){
      var now = new Date(), y = new Date(); y.setDate(y.getDate() - 1);
      if(s.lastDate !== now.toDateString()){
        s.streak = s.lastDate === y.toDateString() ? (s.streak || 0) + 1 : 1;
        s.lastDate = now.toDateString();
      }
    }
    S.write(PLANS[tr].key, JSON.stringify(s));
    S.touch();
  }

  function collect(){
    var out = [];
    [['n8n', window.N8N_DATA], ['python', window.PY_DATA], ['js', window.JS_DATA], ['english', window.EN_DATA]].forEach(function(pair){
      var tr = pair[0];
      TDEEP((pair[1] || {}).LIBRARY || []).forEach(function(b){
        var coded = !!DONE[tr];   // b / i / a, and 'ar' for Arabic
        out.push({ tr: tr, b: b, cat: b.c, ar: coded ? b.lang === 'ar' : b.lang === T('عربي'),
          level: coded ? { b: B('مبتدئ', 'Beginner'), i: B('متوسط', 'Intermediate'), a: B('متقدم', 'Advanced') }[b.lvl] : b.lvl,
          fits: function(lv){ return coded ? b.lvl === lv : /كل المستويات|all levels/i.test(b.lvl) || LVRX[lv].test(b.lvl); },
          key: coded ? DONE[tr] + ':' + b.id : addrKey(b.url),
          hay: [b.t, b.c, b.type, b.why, b.read, b.url].join(' ').toLowerCase() });
      });
    });
    return out;
  }

  X.type('libraryview', function(el, sec){
    var all = collect(), marks = {}, f = 'all', cat = '', q = '', lvl = '', lang = '', status = '', shown = PAGE;
    function loadMarks(){
      var plan = { n8n: (readPlan('n8n') || {}).lib || {}, english: (readPlan('english') || {}).lib || {} }, done = S.get('done');
      all.forEach(function(x, i){ marks[i] = DONE[x.tr] ? !!(done[x.key] && !done[x.key].del) : !!plan[x.tr][x.key]; });
    }
    function options(list){ return list.map(function(o){ return '<option value="' + o[0] + '">' + esc(o[1]) + '</option>'; }).join(''); }
    function select(id, label, list){ return '<label class="lib-filter"><span>' + esc(label) + '</span><select data-f="' + id + '">' + options(list) + '</select></label>'; }
    el.innerHTML = '<div class="filter-row" role="group" aria-label="' + esc(B('اختر الرحلة', 'Choose a track')) + '"></div>' +
      '<div class="lib-tools"><label class="lib-search"><span>' + esc(B('ابحث:', 'Search:')) + '</span><input type="search" autocomplete="off" placeholder="Python, Docker, regex…"></label>' +
      select('lvl', B('المستوى:', 'Level:'), [['', B('كل المستويات', 'All levels')], ['b', B('مبتدئ', 'Beginner')], ['i', B('متوسط', 'Intermediate')], ['a', B('متقدم', 'Advanced')]]) +
      select('lang', B('اللغة:', 'Language:'), [['', B('كل اللغات', 'All languages')], ['ar', B('العربية', 'Arabic')], ['en', B('الإنجليزية', 'English')]]) +
      select('status', B('الحالة:', 'Status:'), [['', B('الكل', 'All')], ['todo', B('لم أقرأه بعد', 'Not read yet')], ['done', B('قرأته', 'Read')]]) +
      '<span class="lib-count" aria-live="polite"></span></div><div class="cat-tabs"></div><div class="lib-grid"></div>';
    var row = el.querySelector('.filter-row'), input = el.querySelector('input'), tabs = el.querySelector('.cat-tabs'), grid = el.querySelector('.lib-grid'), count = el.querySelector('.lib-count');
    function inTrack(){ return all.map(function(x, i){ return i; }).filter(function(i){ return f === 'all' || all[i].tr === f; }); }
    function trackTabs(){
      row.innerHTML = TRACKS.map(function(t){
        var n = t[0] === 'all' ? all.length : all.filter(function(x){ return x.tr === t[0]; }).length;
        return '<button type="button" class="cat-tab' + (t[0] === f ? ' active' : '') + '" data-track-filter="' + t[0] + '" aria-pressed="' + (t[0] === f) + '">' + esc(B(t[1], t[2])) + ' <span class="cnt">' + n + '</span></button>';
      }).join('');
    }
    // the categories belong to one track, so they show once a track is chosen
    function catTabs(){
      var names = [];
      if(f !== 'all') inTrack().forEach(function(i){ if(names.indexOf(all[i].cat) === -1) names.push(all[i].cat); });
      tabs.hidden = !names.length;
      tabs.innerHTML = names.length ? [''].concat(names).map(function(c){
        var n = inTrack().filter(function(i){ return !c || all[i].cat === c; }).length;
        return '<button type="button" class="cat-tab' + (c === cat ? ' active' : '') + '" data-cat="' + esc(c) + '">' + esc(c || B('كل الأقسام', 'All categories')) + ' <span class="cnt">' + n + '</span></button>';
      }).join('') : '';
    }
    function card(i){
      var x = all[i], b = x.b, r = marks[i];
      return '<div class="lib-card' + (r ? ' read' : '') + '" data-i="' + i + '"><div class="lib-top"><div class="lib-t"><a href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.t) + ' ↗</a></div></div>' +
        '<div class="lib-badges"><span class="badge">' + esc(name(x.tr)) + '</span><span class="badge free">' + esc(b.type) + '</span><span class="badge' + (x.ar ? ' ar' : '') + '">' + esc(x.ar ? B('عربي', 'Arabic') : 'EN') + '</span>' +
        '<span class="badge">' + esc(x.level) + '</span><span class="badge">' + esc(x.cat) + '</span></div>' +
        '<p class="lib-why">' + fmt(b.why) + '</p><div class="lib-read"><b>' + esc(B('اقرأ منه: ', 'Read: ')) + '</b>' + fmt(b.read) + '</div>' +
        '<div class="lib-url" dir="ltr">' + esc(b.url.replace(/^https?:\/\//, '')) + '</div>' +
        '<label class="task"><input type="checkbox" data-lib' + (r ? ' checked' : '') + '> ' + esc(B('قرأت الجزء المطلوب', 'I read the suggested part')) + '</label></div>';
    }
    function paint(){
      var scope = inTrack(), words = q.toLowerCase().split(/\s+/).filter(Boolean);
      var list = scope.filter(function(i){
        var x = all[i];
        if(cat && x.cat !== cat) return false;
        if(lvl && !x.fits(lvl)) return false;
        if(lang && (lang === 'ar') !== x.ar) return false;
        if(status && (status === 'done') !== marks[i]) return false;
        return words.every(function(w){ return x.hay.indexOf(w) !== -1; });
      });
      var read = scope.filter(function(i){ return marks[i]; }).length;
      count.textContent = B(list.length + ' مصدر ظاهر · قرأت ' + read + ' من ' + scope.length, list.length + ' shown · read ' + read + ' of ' + scope.length);
      var rest = list.length - shown;
      grid.innerHTML = list.length ? list.slice(0, shown).map(card).join('') : '<p class="sub-note">' + esc(B('لا توجد نتائج. جرّب كلمة أخرى.', 'No results. Try another word.')) + '</p>';
      if(rest > 0) grid.insertAdjacentHTML('beforeend', '<button type="button" class="ghost-btn more-cards" data-more>' + esc(B('اعرض المزيد (' + rest + ')', 'Show more (' + rest + ')')) + '</button>');
    }
    function reset(){ shown = PAGE; paint(); }
    function open(p){
      f = TRACKS.some(function(t){ return t[0] === p.f; }) ? p.f : 'all';
      cat = lvl = lang = status = '';
      el.querySelectorAll('select').forEach(function(s){ s.value = ''; });
      q = String(p.q || ''); input.value = q;
      loadMarks(); trackTabs(); catTabs(); reset();
    }
    input.addEventListener('input', function(){ q = input.value.trim(); reset(); });
    el.addEventListener('change', function(e){
      var k = e.target.dataset.f;
      if(k){ if(k === 'lvl') lvl = e.target.value; if(k === 'lang') lang = e.target.value; if(k === 'status') status = e.target.value; reset(); return; }
      if(!e.target.hasAttribute('data-lib')) return;
      var i = Number(e.target.closest('[data-i]').dataset.i), x = all[i], on = e.target.checked;
      if(!DONE[x.tr]) markPlan(x.tr, x.key, on);
      else if(on){ S.setItem('done', x.key, { on: 1 }); S.touch(); }
      else S.removeItem('done', x.key);
      loadMarks(); paint();
    });
    el.addEventListener('click', function(e){
      var b = e.target.closest('button');
      if(!b) return;
      if(b.dataset.trackFilter){ f = b.dataset.trackFilter; cat = ''; trackTabs(); catTabs(); reset(); return; }
      if(b.hasAttribute('data-cat')){ cat = b.dataset.cat; catTabs(); reset(); return; }
      if(b.hasAttribute('data-more')){ shown += PAGE; paint(); }
    });
    // another tab, or a sync, changed the marks
    window.addEventListener('storage', function(){ loadMarks(); paint(); });
    document.addEventListener('site:deeplink', function(e){ if(e.detail && e.detail.id === sec.id) open(e.detail.p || {}); });
    var start = S.hashParams();
    open(start.id === sec.id ? start.p : {});
  });
})();
