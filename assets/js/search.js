/* Search across the whole site (Ctrl+K or /), from assets/data/search-<part>.js, loaded on first use
 * (the journey you are on first, then the rest). Loaded after site.js, before shell.js. */
(function(){
  var S = window.SITE;
  var AR = /[\u0600-\u06FF]/;
  var PAGES = S.pages, here = S.here;

  // ---------- search ----------
  var KINDS = {
    w: ['أسبوع', 'Week'], d: ['يوم', 'Day'], v: ['كلمة', 'Word'], t: ['مصطلح', 'Term'], g: ['قاعدة', 'Grammar'],
    p: ['جملة جاهزة', 'Phrase'], e: ['رسالة خطأ', 'Error'], l: ['مكتبة', 'Library'], x: ['مثال محلول', 'Example'],
    c: ['مرجع سريع', 'Cheat'], pr: ['برومبت', 'Prompt'], ch: ['تحدّي', 'Challenge'], sc: ['موقف', 'Situation'],
    ls: ['درس', 'Lesson'], s: ['ملخص', 'Sheet'], pg: ['صفحة', 'Page'], r: ['قراءة', 'Reading'], tp: ['نصيحة', 'Tip'], dl: ['حوار', 'Dialogue']
  };
  // one form for comparing: no diacritics or tatweel, one alef, ya and ta marbuta folded, lower case
  function norm(s){
    return String(s || '').toLowerCase()
      .replace(/[ً-ْـ]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .replace(/[^\w؀-ۿ$.#+-]+/g, ' ').trim();
  }
  S.norm = norm;
  var dlg = null, results = [], sel = 0;
  // The index comes in one file per journey plus «tools» (the other pages). A search on a journey page (or a view
  // filtered to one, ?f=python) shows that part first; the other parts follow, so every journey stays searchable.
  var PARTS = ['n8n', 'english', 'python', 'js', 'tools'], got = {}, INDEX = [], pending = null, failed = false;
  function rows(list){
    var both = function(x){ return typeof x === 'object' && x ? (x.ar || '') + ' ' + (x.en || '') : (x || ''); };
    return list.map(function(r){ return { k: r[0], t: r[1], s: r[2], u: r[3], nt: ' ' + norm(both(r[1])), ns: ' ' + norm(both(r[2])) }; });
  }
  var pageRows = null;
  function rebuild(){
    if(!pageRows) pageRows = rows(PAGES.filter(function(p){ return p.desc; }).map(function(p){ return ['pg', p.title, p.desc, p.href]; }));
    INDEX = [].concat.apply([], PARTS.map(function(p){ return got[p] || []; })).concat(pageRows);
  }
  function loadPart(p){
    if(got[p]) return Promise.resolve();
    return S.loadScript('assets/data/search-' + p + '.js' + (S.version ? '?v=' + S.version : '')).then(function(){
      got[p] = rows((window.SITE_INDEX_PARTS || {})[p] || []);
      rebuild();
      runSearch();
    });
  }
  function firstPart(){
    var f = S.hashParams().p.f, id = S.page && S.page.id;
    return PARTS.indexOf(id) !== -1 ? id : PARTS.indexOf(f) !== -1 ? f : null;
  }
  // → a promise that settles when every part has arrived; rejects when some could not be loaded (the next call retries)
  function loadIndex(){
    if(pending) return pending;
    failed = false;
    var one = function(p){ return loadPart(p).catch(function(){ failed = true; }); };
    var first = firstPart();
    pending = (first ? one(first) : Promise.resolve()).then(function(){ return Promise.all(PARTS.filter(function(p){ return p !== first; }).map(one)); })
      .then(function(){
        if(!failed) return INDEX;
        pending = null;
        throw new Error('search index');
      });
    return pending;
  }
  S.loadSearch = loadIndex;
  function complete(){ return PARTS.every(function(p){ return got[p]; }); }
  S.search = function(q, limit){
    var words = norm(q).split(' ').filter(Boolean);
    if(!words.length || !INDEX.length) return [];
    var out = [];
    INDEX.forEach(function(r){
      var score = 0;
      for(var i = 0; i < words.length; i++){
        var w = words[i];
        if(r.nt.indexOf(' ' + w) !== -1) score += r.nt.indexOf(' ' + w + ' ') !== -1 || r.nt.slice(-w.length - 1) === ' ' + w ? 6 : 4;
        else if(r.nt.indexOf(w) !== -1) score += 2;
        else if(r.ns.indexOf(w) !== -1) score += 1;
        else return;
      }
      if(r.nt === ' ' + words.join(' ')) score += 10;
      out.push({ r: r, score: score - r.nt.length / 400 });
    });
    out.sort(function(a, b){ return b.score - a.score; });
    return out.slice(0, limit || 40).map(function(x){ return x.r; });
  };
  function openSearch(){
    if(!dlg){
      dlg = document.createElement('dialog');
      dlg.className = 'search-dlg';
      dlg.setAttribute('aria-label', S.B('البحث في الموقع', 'Site search'));
      dlg.innerHTML = '<div class="search-top"><span aria-hidden="true">🔍</span>' +
        '<input type="search" id="siteQ" autocomplete="off" role="combobox" aria-expanded="true" aria-controls="siteRes" aria-autocomplete="list" placeholder="' +
        S.esc(S.B('كلمة، مصطلح، قاعدة، مصدر، برومبت، أسبوع…', 'A word, term, rule, resource, prompt, week…')) + '">' +
        '<button type="button" class="acct-x" data-sx aria-label="' + S.esc(S.B('إغلاق', 'Close')) + '">✕</button></div>' +
        '<ul class="search-res" id="siteRes" role="listbox"></ul><p class="search-hint">' +
        S.esc(S.B('↑ ↓ للتنقل · Enter للفتح · Esc للإغلاق. البحث بالعربية والإنجليزية.', '↑ ↓ to move · Enter to open · Esc to close. Search in Arabic or English.')) + '</p>';
      document.body.appendChild(dlg);
      var input = dlg.querySelector('#siteQ');
      input.addEventListener('input', function(){ sel = 0; runSearch(); });
      input.addEventListener('keydown', function(e){
        if(e.key === 'ArrowDown'){ e.preventDefault(); sel = Math.min(results.length - 1, sel + 1); paint(); }
        if(e.key === 'ArrowUp'){ e.preventDefault(); sel = Math.max(0, sel - 1); paint(); }
        if(e.key === 'Enter' && results[sel]){ e.preventDefault(); go(S.L(results[sel].u)); }
        // Esc in a search box only clears it in some browsers: close the search right away
        if(e.key === 'Escape'){ e.preventDefault(); closeSearch(); }
      });
      dlg.addEventListener('click', function(e){
        if(e.target === dlg || (e.target.closest && e.target.closest('[data-sx]'))) closeSearch();
        var li = e.target.closest && e.target.closest('[data-u]');
        if(li) go(li.getAttribute('data-u'));
      });
    }
    if(dlg.showModal && !dlg.open) dlg.showModal(); else dlg.setAttribute('open', '');
    var input2 = dlg.querySelector('#siteQ');
    input2.focus(); input2.select();
    loadIndex().then(runSearch, runSearch);
    runSearch();
  }
  S.openSearch = openSearch;
  function closeSearch(){ if(dlg){ if(dlg.close) dlg.close(); else dlg.removeAttribute('open'); } }
  function go(u){
    closeSearch();
    var page = u.split('#')[0];
    if(page === here || page === ''){
      var h = u.indexOf('#') !== -1 ? u.slice(u.indexOf('#')) : '';
      if(location.hash === h) window.dispatchEvent(new Event('hashchange')); else location.hash = h;
    }else location.href = u;
  }
  function runSearch(){
    if(!dlg) return;
    var q = dlg.querySelector('#siteQ').value;
    // a result the viewer moved to with the arrows stays selected when more parts arrive
    var kept = sel > 0 && results[sel];
    results = q.trim() ? S.search(q, 40) : [];
    var at = kept ? results.indexOf(kept) : -1;
    sel = at === -1 ? 0 : at;
    paint();
  }
  function paint(){
    var ul = dlg.querySelector('#siteRes'), q = dlg.querySelector('#siteQ').value.trim();
    if(!q){ ul.innerHTML = '<li class="search-empty">' + S.esc(S.B('اكتب أي شيء: webhook، past simple، Docker، مراجعة كود…', 'Type anything: webhook, past simple, Docker, code review…')) + '</li>'; return; }
    var note = complete() ? '' : failed && !pending ? S.B('تعذّر تحميل جزء من فهرس البحث. أغلق البحث وافتحه لتعيد المحاولة.', 'Part of the search index could not be loaded. Close the search and open it to try again.')
      : S.B('جارٍ تحميل بقية فهرس البحث…', 'Loading the rest of the search index…');
    var more = note ? '<li class="search-empty search-more" role="presentation">' + S.esc(note) + '</li>' : '';
    if(!results.length){ ul.innerHTML = more || '<li class="search-empty">' + S.esc(S.B('لا توجد نتائج. جرّب كلمة أخرى أو بالإنجليزية.', 'No results. Try another word, or Arabic.')) + '</li>'; return; }
    ul.innerHTML = results.map(function(r, i){
      var k = KINDS[r.k] || ['', ''];
      var t = S.L(r.t), s = S.L(r.s);
      return '<li role="option" id="sr' + i + '" data-u="' + S.esc(S.L(r.u)) + '"' + (i === sel ? ' aria-selected="true" class="on"' : '') + '>' +
        '<span class="sk">' + S.esc(S.B(k[0], k[1])) + '</span><span class="st"' + (AR.test(t) ? '' : ' dir="auto"') + '>' + S.esc(t) + '</span>' +
        (s ? '<span class="ss">' + S.esc(s.length > 140 ? s.slice(0, 140) + '…' : s) + '</span>' : '') + '</li>';
    }).join('') + more;
    dlg.querySelector('#siteQ').setAttribute('aria-activedescendant', 'sr' + sel);
    var on = ul.querySelector('.on'); if(on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest' });
  }
  document.addEventListener('keydown', function(e){
    var tag = (e.target && e.target.tagName) || '';
    var typing = /INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable);
    if((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')){ e.preventDefault(); openSearch(); }
    else if(e.key === '/' && !typing){ e.preventDefault(); openSearch(); }
  });
})();
