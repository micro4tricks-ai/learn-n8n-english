/* errors.html: the error messages of the four journeys in one list, with a track filter and a search.
 * The data stays where it is: N8N_DATA.ERRORS, EN_DATA.ERRORS, and the «errors» sections of
 * content/sections/python-ref.js and js-ref.js. Python and JavaScript cards can be starred, in the same
 * `fav` store entries (errors:<id>) they had on their track pages. #errors?f=<track>&q=<text> opens filtered. */
(function(){
  var S = window.SITE, X = window.SECTIONS, B = S.B, L = S.L, esc = S.esc;
  var TRACKS = [['all', 'الكل', 'All'], ['n8n', 'n8n', 'n8n'], ['python', 'بايثون', 'Python'], ['js', 'جافاسكريبت', 'JavaScript'], ['english', 'الإنجليزية', 'English']];
  function name(id){ var t = TRACKS.filter(function(x){ return x[0] === id; })[0]; return B(t[1], t[2]); }
  function fmt(s){ return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }
  function line(cls, label, text){ return text ? '<div class="' + cls + '"><b>' + esc(label) + '</b> ' + fmt(text) + '</div>' : ''; }

  function collect(){
    var out = [];
    TDEEP((window.N8N_DATA || {}).ERRORS || []).forEach(function(e){
      out.push({ tr: 'n8n', cat: e.c, msg: e.m, text: [e.a, e.cs, e.f],
        html: '<div class="meaning">' + fmt(e.a) + '</div>' + line('cause', B('السبب الشائع:', 'Usual cause:'), e.cs) + line('fix', B('الحل:', 'Fix:'), e.f) });
    });
    ['python', 'js'].forEach(function(tr){
      var sec = X.all(tr).filter(function(s){ return s.id === 'errors'; })[0];
      if(!sec) return;
      sec.items.forEach(function(it){
        var cat = (sec.cats || []).filter(function(c){ return c.id === it.cat; })[0];
        out.push({ tr: tr, cat: cat ? L(cat.t) : '', msg: L(it.t), text: [L(it.body), it.code], fav: 'errors:' + it.id, code: it.code,
          html: '<div class="meaning md-body">' + S.md(it.body) + '</div>' +
            (it.code ? '<pre tabindex="0" class="md-code" dir="ltr"><code>' + esc(it.code) + '</code></pre><button type="button" class="copy-btn" data-copy>' + esc(B('نسخ', 'Copy')) + '</button>' : '') });
      });
    });
    TDEEP((window.EN_DATA || {}).ERRORS || []).forEach(function(e){
      out.push({ tr: 'english', cat: e.g, msg: e.msg, text: [e.kw, e.meaning, e.cause, e.fix],
        html: '<div class="meaning">' + fmt(e.meaning) + '</div>' + line('cause', B('السبب الشائع:', 'Usual cause:'), e.cause) + line('cause', B('الحل:', 'Fix:'), e.fix) +
          '<div class="fix"><b>' + esc(B('الكلمة المهمة:', 'Key word:')) + '</b> <span class="mono">' + esc(e.kw) + '</span></div>' });
    });
    return out;
  }

  X.type('errorlist', function(el, sec){
    var all = collect(), f = 'all', q = '', starred = false;
    all.forEach(function(e){ e.hay = S.norm([e.msg, e.cat].concat(e.text).join(' ')); });
    function isFav(key){ var x = S.get('fav')[key]; return !!(x && !x.del); }
    el.innerHTML = '<div class="filter-row" role="group" aria-label="' + esc(B('اختر الرحلة', 'Choose a track')) + '"></div>' +
      '<div class="lib-tools"><label class="lib-search"><span>' + esc(B('ابحث:', 'Search:')) + '</span><input type="search" autocomplete="off" placeholder="KeyError, 401, undefined…"></label>' +
      '<span class="lib-count" aria-live="polite"></span></div><div class="err-list"></div>';
    var row = el.querySelector('.filter-row'), input = el.querySelector('input'), list = el.querySelector('.err-list'), count = el.querySelector('.lib-count');
    function tabs(){
      row.innerHTML = TRACKS.map(function(t){
        var n = t[0] === 'all' ? all.length : all.filter(function(e){ return e.tr === t[0]; }).length;
        return '<button type="button" class="cat-tab' + (t[0] === f ? ' active' : '') + '" data-track-filter="' + t[0] + '" aria-pressed="' + (t[0] === f) + '">' + esc(B(t[1], t[2])) + ' <span class="cnt">' + n + '</span></button>';
      }).join('') + '<button type="button" class="cat-tab' + (starred ? ' active' : '') + '" data-starred aria-pressed="' + starred + '">⭐ ' + esc(B('المفضّلة', 'Favourites')) + '</button>';
    }
    function paint(){
      var words = S.norm(q).split(' ').filter(Boolean);
      var shown = all.filter(function(e){
        return (f === 'all' || e.tr === f) && (!starred || e.fav && isFav(e.fav)) && words.every(function(w){ return e.hay.indexOf(w) !== -1; });
      });
      count.textContent = B(shown.length + ' من ' + all.length, shown.length + ' of ' + all.length);
      list.innerHTML = shown.length ? shown.map(function(e){
        var on = e.fav && isFav(e.fav);
        return '<article class="err-card" data-i="' + all.indexOf(e) + '"><div class="lib-badges"><span class="badge">' + esc(name(e.tr)) + '</span>' +
          (e.cat && e.cat !== name(e.tr) ? '<span class="badge">' + esc(e.cat) + '</span>' : '') +
          (e.fav ? '<button type="button" class="fav-btn" data-fav aria-pressed="' + on + '" aria-label="' + esc(B('مفضّلة', 'Favourite')) + '">' + (on ? '★' : '☆') + '</button>' : '') +
          '</div><h3 class="msg">' + esc(e.msg) + '</h3>' + e.html + '</article>';
      }).join('') : '<p class="sub-note">' + esc(B('لا توجد نتائج. جرّب كلمة أخرى أو رحلة أخرى.', 'No results. Try another word or another track.')) + '</p>';
    }
    function open(p){
      f = TRACKS.some(function(t){ return t[0] === p.f; }) ? p.f : 'all';
      q = String(p.q || ''); input.value = q; starred = false;
      tabs(); paint();
    }
    input.addEventListener('input', function(){ q = input.value.trim(); paint(); });
    el.addEventListener('click', function(ev){
      var b = ev.target.closest('button');
      if(!b) return;
      if(b.dataset.trackFilter){ f = b.dataset.trackFilter; tabs(); paint(); return; }
      if(b.hasAttribute('data-starred')){ starred = !starred; tabs(); paint(); return; }
      var card = b.closest('.err-card'), e = card && all[card.dataset.i];
      if(!e) return;
      if(b.hasAttribute('data-copy')) S.copy(e.code, b);
      if(b.hasAttribute('data-fav')){
        if(isFav(e.fav)) S.removeItem('fav', e.fav); else S.setItem('fav', e.fav, { on: 1 });
        if(starred) paint(); else { b.textContent = isFav(e.fav) ? '★' : '☆'; b.setAttribute('aria-pressed', isFav(e.fav)); }
      }
    });
    document.addEventListener('site:deeplink', function(ev){ if(ev.detail && ev.detail.id === sec.id) open(ev.detail.p || {}); });
    var start = S.hashParams();
    open(start.id === sec.id ? start.p : {});
  });
})();
