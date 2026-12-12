/* n8n.html: what goes inside its sections (their titles and texts: content/sections/n8n.js; the data:
 * assets/js/n8n-data.js) and the code behind them, run once all the sections are in place. */
(function(){
  var S = window.SITE, X = window.SECTIONS, B = S.B, L = S.L, esc = S.esc;
  X.type('journey', function(el, sec){
    el.innerHTML = '<div class="sprint-intro">' + S.md(sec.intro) + '<div class="rhythm" aria-label="' + esc(B('تقسيم اليوم', 'Daily breakdown')) + '">' +
      sec.rhythm.map(function(r){ return '<span>' + esc(L(r)) + '</span>'; }).join('') + '</div><p class="honest">' + esc(L(sec.note)) + '</p></div><div id="journeyApp"></div>';
  });
  X.type('examples', function(el){
    el.innerHTML = '<div class="cat-tabs" id="exTabs"></div><div class="ex-grid" id="exGrid"></div>';
  });
  X.type('terms', function(el){
    el.innerHTML = '<p class="section-desc" id="termsDesc"></p><div class="mode-row" id="modeRow"></div>' +
      '<div id="flashBox" class="flash-wrap" hidden><button type="button" class="flash" id="flashCard" aria-live="polite"></button><div class="flash-ctl">' +
      '<button type="button" class="cat-tab" id="flashPrev">' + B('السابق', 'Previous') + '</button><button type="button" class="cat-tab know" id="flashKnow"></button>' +
      '<button type="button" class="cat-tab" id="flashNext"></button><button type="button" class="cat-tab" id="flashShuffle">' + B('لخبط الترتيب', 'Shuffle') + '</button></div>' +
      '<div class="flash-meta" id="flashMeta"></div></div>' +
      '<div id="listBox"><h3 class="sub-h">' + B('🎯 مصطلحات اليوم أو الأسبوع اللي فاتحه', '🎯 Terms for the day or week you have open') + '</h3><p class="sub-note" id="focusLabel"></p>' +
      '<div class="vocab-grid" id="focusGrid" style="margin-bottom:22px;"></div></div>' +
      '<div class="progress-bar"><div class="progress-fill" id="vocabFill"></div></div><div class="progress-txt" id="vocabTxt"></div>' +
      '<div class="lib-tools" style="margin-top:12px;"><label class="lib-search" for="termSearch"><span>' + B('ابحث في المصطلحات:', 'Search terms:') + '</span>' +
      '<input type="search" id="termSearch" placeholder="' + esc(B('webhook، loop، JOIN…', 'webhook, loop, JOIN…')) + '" autocomplete="off"></label></div>' +
      '<div class="cat-tabs" id="catTabs"></div><div class="vocab-grid" id="vocabGrid"></div>';
  });

  // everything below needs the sections in the page
  X.ready(function(){
  var card = function(cls, id, label){ return '<div class="streak-card"><div class="num' + cls + '" id="' + id + '"></div><div class="lbl">' + label + '</div></div>'; };
  document.getElementById('pageStats').innerHTML = card('', 'streakNum', B('يوم متتالي 🔥', 'day streak 🔥')) + card(' alt', 'journeyPct', B('الرحلة', 'Journey')) + card('', 'weeksNum', B('أسابيع عدّيتها', 'Weeks passed'));
  document.querySelector('#snav a[href="#tracks"]').setAttribute('data-journeys-link', '');
  var tip = document.createElement('section');
  tip.innerHTML = '<div class="tip">' + B('<b>نصيحة:</b> متتعلمش اللغة لوحدها في الفراغ. كل ما تتعلم حاجة جديدة، استخدمها في Workflow حقيقي في نفس اليوم — Regex تنضّف بيه رقم تليفون، وPython تنادي بيها API. اللي بتستخدمه بيثبت، واللي بتقراه بس بيتنسى.',
    '<b>Tip:</b> Don\'t learn a language in a vacuum. Every time you learn something new, use it in a real workflow the same day — Regex to clean a phone number, Python to call an API. What you use sticks; what you only read gets forgotten.') + '</div>';
  var page = document.getElementById('page');
  page.insertBefore(tip, page.querySelector('.page-talk'));

  var STORE_KEY = 'n8n_plan_v2';
  function freshState(){ return {tasks:{}, terms:{}, proj:{}, cap:{}, skills:{}, sprint:{}, quiz:{}, lib:{}, lastDate:null, streak:0}; }
  function loadState(){
    try{
      var raw = localStorage.getItem(STORE_KEY);
      var s = raw ? JSON.parse(raw) : freshState();
      ['tasks','terms','proj','cap','skills','sprint','quiz','lib'].forEach(function(k){ s[k] = s[k] || {}; });
      return s;
    }catch(e){ return freshState(); }
  }
  // the «read» marks of the library belong to library.html (and so may today's study day): a page left open in
  // another tab must not write its older copy over them
  function keepStored(){
    try{
      var cur = JSON.parse(localStorage.getItem(STORE_KEY));
      if(!cur) return;
      state.lib = cur.lib || {};
      if(cur.lastDate === new Date().toDateString() && state.lastDate !== cur.lastDate){ state.lastDate = cur.lastDate; state.streak = cur.streak; }
    }catch(e){}
  }
  function saveState(){ keepStored(); SITE.write(STORE_KEY, JSON.stringify(state)); if(window.SITE && SITE.touch) SITE.touch(); }
  var state = loadState();

  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  // `text` in backticks becomes inline code
  function fmt(s){ return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'); }

  var D = TDEEP(window.N8N_DATA);
  var LVL = D.LVL, TERMS = D.TERMS, EXAMPLES = D.EXAMPLES, LIBRARY = D.LIBRARY;
  // words introduced in the journey join the glossary
  ((window.JOURNEY_TERMS || {}).n8n || []).forEach(function(v){
    TERMS.push({c:SITE.B('من الرحلة', 'From the journey'), t:v.t, m:JOURNEY.L(v.m), ex:JOURNEY.L(v.ex)});
  });

  // ---------------- helpers ----------------
  function termKey(t){ return 't_' + t.toLowerCase().replace(/[^a-z0-9]+/g,'_'); }
  function $(id){ return document.getElementById(id); }


  // ---------------- streak + totals ----------------
  function dayStr(d){ return d.toDateString(); }
  function streakShown(){
    var now = new Date(), y = new Date(); y.setDate(y.getDate()-1);
    if(state.lastDate === dayStr(now) || state.lastDate === dayStr(y)) return state.streak || 0;
    return 0;
  }
  function markToday(){
    var now = new Date(), y = new Date(); y.setDate(y.getDate()-1);
    if(state.lastDate === dayStr(now)) return;
    state.streak = (state.lastDate === dayStr(y)) ? (state.streak || 0) + 1 : 1;
    state.lastDate = dayStr(now);
  }
  function pct(d, t){ return t ? Math.round(d / t * 100) : 0; }
  function updateTotals(){
    $('streakNum').textContent = streakShown();
    var st = JOURNEY.stats();
    $('journeyPct').textContent = st.pct + '%';
    $('weeksNum').textContent = st.weeks + '/' + (st.totalWeeks || 48);
  }

  // ---------------- quick reference ----------------
  function copyText(txt, btn){
    function done(){ btn.textContent = SITE.B('تم ✓', 'Done ✓'); setTimeout(function(){ btn.textContent = SITE.B('نسخ', 'Copy'); }, 1400); }
    function fallback(){
      try{
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        done();
      }catch(e){}
    }
    try{ navigator.clipboard.writeText(txt).then(done, fallback); }catch(e){ fallback(); }
  }
  // ---------------- glossary ----------------
  function termCard(v, prefix){
    var key = termKey(v.t);
    var card = document.createElement('div');
    card.className = 'vocab-card';
    card.innerHTML =
      '<div><div class="term">' + esc(v.t) + '</div><div class="mean">' + esc(v.m) + '</div>' +
        (v.ex ? '<div class="tex">' + esc(v.ex) + '</div>' : '') + '</div>' +
      '<input type="checkbox" id="' + prefix + '_' + key + '" data-term="' + key + '"' + (state.terms[key] ? ' checked' : '') +
      ' aria-label="' + esc(TF(SITE.B('حفظت {t}', 'I know {t}'), {t:v.t})) + '">';
    return card;
  }
  var cats = [SITE.B('الكل', 'All')].concat(Array.from(new Set(TERMS.map(function(v){ return v.c; }))));
  var activeCat = SITE.B('الكل', 'All');
  function renderCatTabs(){
    var el = $('catTabs');
    el.innerHTML = '';
    cats.forEach(function(c){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (c === activeCat ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', function(){ activeCat = c; renderCatTabs(); renderTerms(); if(flashOn && flashScope === 'all') buildDeck(); });
      el.appendChild(b);
    });
  }
  function renderTerms(){
    var g = $('vocabGrid');
    g.innerHTML = '';
    var q = ($('termSearch').value || '').trim().toLowerCase();
    TERMS.filter(function(v){
      if(activeCat !== SITE.B('الكل', 'All') && v.c !== activeCat) return false;
      return !q || (v.t + ' ' + v.m + ' ' + (v.ex || '')).toLowerCase().indexOf(q) !== -1;
    }).forEach(function(v){ g.appendChild(termCard(v, 'main')); });
    updateTermProgress();
  }
  // focus = the terms of the journey day the viewer has open
  var focusDay = null, focusWeek = 1;
  function focusList(){
    if(!focusDay) return [];
    return focusDay.words.map(function(w){
      return TERMS.filter(function(v){ return v.t === w.t; })[0] || {t:w.t, m:JOURNEY.L(w.m), ex:w.ex, c:''};
    });
  }
  function renderFocus(){
    var g = $('focusGrid');
    if(!g) return;
    g.innerHTML = '';
    var list = focusList();
    list.forEach(function(v){ g.appendChild(termCard(v, 'focus')); });
    $('focusLabel').textContent = focusDay
      ? TF(SITE.B('الأسبوع {w} · اليوم {d}: {n} مصطلح. بيتغيّروا مع اليوم اللي فاتحه في الرحلة.', 'Week {w} · Day {d}: {n} terms. They change with the day you have open in the journey.'), {w:focusWeek, d:focusDay.d, n:list.length})
      : SITE.B('افتح يوم في الرحلة وهتلاقي مصطلحاته هنا.', 'Open a day in the journey and its terms will appear here.');
    if(flashOn) buildDeck();
  }

  // ---------------- flashcards ----------------
  var flashOn = false, deck = [], deckPos = 0, flipped = false, flashScope = 'focus';
  function buildDeck(){
    var src = flashScope === 'focus' ? focusList()
      : TERMS.filter(function(v){ return activeCat === SITE.B('الكل', 'All') || v.c === activeCat; });
    deck = src.slice();
    deckPos = 0; flipped = false;
    renderFlash();
  }
  function renderFlash(){
    var card = $('flashCard');
    if(!deck.length){ card.innerHTML = '<div class="f-mean">' + SITE.B('مفيش مصطلحات هنا', 'No terms here') + '</div>'; $('flashMeta').textContent = ''; return; }
    var v = deck[deckPos % deck.length];
    card.innerHTML = '<div class="f-cat">' + esc(v.c) + '</div><div class="f-term">' + esc(v.t) + '</div>' +
      (flipped
        ? '<div class="f-mean">' + esc(v.m) + '</div>' + (v.ex ? '<div class="f-ex">' + esc(v.ex) + '</div>' : '')
        : '<div class="f-hint">' + SITE.B('افتكر المعنى، وبعدين اضغط تقلب البطاقة', 'Recall the meaning, then click to flip the card') + '</div>');
    var i = (deckPos % deck.length) + 1;
    $('flashMeta').textContent = SITE.B('بطاقة ' + i + ' من ' + deck.length, 'Card ' + i + ' of ' + deck.length);
  }
  function renderModeRow(){
    var row = $('modeRow');
    row.innerHTML = '';
    [['list',SITE.B('عرض القايمة', 'List view')],['focus',SITE.B('بطاقات: مصطلحات اليوم', 'Flashcards: today\'s terms')],['all',SITE.B('بطاقات: التصنيف المختار', 'Flashcards: selected category')]].forEach(function(m){
      var on = (m[0] === 'list' && !flashOn) || (flashOn && flashScope === m[0]);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (on ? ' active' : '');
      b.textContent = m[1];
      b.addEventListener('click', function(){
        flashOn = m[0] !== 'list';
        if(flashOn) flashScope = m[0];
        $('flashBox').hidden = !flashOn;
        $('listBox').hidden = flashOn;
        renderModeRow();
        if(flashOn) buildDeck();
      });
      row.appendChild(b);
    });
  }
  $('flashCard').addEventListener('click', function(){ flipped = !flipped; renderFlash(); });
  $('flashNext').addEventListener('click', function(){ deckPos++; flipped = false; renderFlash(); });
  $('flashPrev').addEventListener('click', function(){ deckPos = (deckPos - 1 + deck.length) % Math.max(deck.length, 1); flipped = false; renderFlash(); });
  $('flashShuffle').addEventListener('click', function(){
    for(var i = deck.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)); var t = deck[i]; deck[i] = deck[j]; deck[j] = t; }
    deckPos = 0; flipped = false; renderFlash();
  });
  $('flashNext').textContent = SITE.B('التالي', 'Next');
  $('flashKnow').textContent = SITE.B('أضفها إلى المراجعة 🔁', 'Add to review 🔁');
  $('flashKnow').addEventListener('click', function(){
    if(!deck.length) return;
    var added = SITE.addCard('n:' + deck[deckPos % deck.length].t.toLowerCase());
    SITE.toast(added ? SITE.B('أُضيفت إلى صفحة «مراجعتي».', 'Added to «My review».') : SITE.B('هي في مراجعتك من قبل.', 'It is already in your review.'));
    deckPos++; flipped = false; renderFlash();
  });
  function updateTermProgress(){
    var total = TERMS.length;
    var known = TERMS.filter(function(v){ return !!state.terms[termKey(v.t)]; }).length;
    $('vocabFill').style.width = pct(known, total) + '%';
    $('vocabTxt').textContent = TF(SITE.B('{k} من {n} مصطلح محفوظ', '{k} of {n} terms memorized'), {k:known, n:total});
  }
  function onTermChange(e){
    if(!e.target.matches('input[type=checkbox]')) return;
    var key = e.target.dataset.term;
    state.terms[key] = e.target.checked;
    saveState();
    document.querySelectorAll('input[data-term="' + key + '"]').forEach(function(cb){ cb.checked = e.target.checked; });
    updateTermProgress();
  }
  $('vocabGrid').addEventListener('change', onTermChange);
  $('termSearch').addEventListener('input', function(){ renderTerms(); });
  $('focusGrid').addEventListener('change', onTermChange);

  $('termsDesc').textContent = SITE.B('مصطلحات n8n واللغات، ومع كل مصطلح مثال عملي. في البطاقات: انظر إلى المصطلح وتذكّر معناه ثم اقلب البطاقة، وزر «أضفها إلى المراجعة» يضعها في صفحة «مراجعتي» لتعود إليك في موعدها.',
    'n8n and language terms, each with a practical example. In the flashcards: look at the term, recall the meaning, then flip; «Add to review» puts it in «My review» so it comes back on schedule.');

  // ---------------- worked examples ----------------
  var LVLX = {1:[SITE.B('مبتدئ', 'Beginner'),'l1'], 2:[SITE.B('متوسط', 'Intermediate'),'l2'], 3:[SITE.B('متقدم', 'Advanced'),'l3']};
  var exCats = [SITE.B('الكل', 'All')].concat(Array.from(new Set(EXAMPLES.map(function(x){ return x.cat; }))));
  var activeEx = SITE.B('الكل', 'All');
  function renderExamples(){
    var tabs = $('exTabs');
    tabs.innerHTML = '';
    exCats.forEach(function(c){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab' + (c === activeEx ? ' active' : '');
      b.textContent = c;
      b.addEventListener('click', function(){ activeEx = c; renderExamples(); });
      tabs.appendChild(b);
    });
    var g = $('exGrid');
    g.innerHTML = '';
    EXAMPLES.filter(function(x){ return activeEx === SITE.B('الكل', 'All') || x.cat === activeEx; }).forEach(function(x){
      var d = document.createElement('details');
      d.className = 'ex-card';
      var flow = x.flow.map(function(f){ return '<span class="flow-step">' + esc(f) + '</span>'; }).join('<span class="flow-arrow">' + T('←') + '</span>');
      d.innerHTML =
        '<summary><div class="ex-top"><span class="ex-t">' + esc(x.t) + '</span><span class="ex-lvl ' + LVLX[x.lvl][1] + '">' + LVLX[x.lvl][0] + '</span></div>' +
        '<div class="ex-use">' + esc(x.use) + '</div><div class="ex-more">' + SITE.B('افتح الحل', 'Show the solution') + ' ⌄</div></summary>' +
        '<div class="ex-body"><div class="flow">' + flow + '</div>' +
        '<ol>' + x.steps.map(function(s){ return '<li>' + fmt(s) + '</li>'; }).join('') + '</ol>' +
        '<div class="phrase-card"><div class="row"><div class="u">' + SITE.B('الكود / الـ Expression المهم', 'The key code / expression') + '</div><button type="button" class="copy-btn">' + SITE.B('نسخ', 'Copy') + '</button></div><pre class="code" tabindex="0">' + esc(x.code) + '</pre></div>' +
        '<div class="ex-tip">💡 ' + fmt(x.tip) + '</div></div>';
      d.querySelector('.copy-btn').addEventListener('click', function(e){ copyText(x.code, e.currentTarget); });
      g.appendChild(d);
    });
  }

  // ---------------- nav scroll-spy ----------------
  try{
    var links = Array.prototype.slice.call(document.querySelectorAll('#snav a'));
    var secs = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          links.forEach(function(a){ a.classList.toggle('on', a.getAttribute('href') === '#' + en.target.id); });
        }
      });
    }, {rootMargin:'-20% 0px -70% 0px'});
    secs.forEach(function(s){ if(s) io.observe(s); });
    links.forEach(function(a){ a.addEventListener('click', function(){ links.forEach(function(x){ x.classList.toggle('on', x === a); }); }); });
  }catch(e){}

  // ---------------- boot ----------------
  JOURNEY.mount({
    track:'n8n', el:$('journeyApp'), storeKey:'journey_n8n_v1', legacyKey:STORE_KEY,
    copy: copyText,
    onActivity: function(){ markToday(); saveState(); },
    onChange: updateTotals,
    onExternal: updateTotals,
    onDay: function(w, day){ focusDay = day; focusWeek = w.n; renderFocus(); }
  });
  renderExamples();
  // the long lists are drawn when their section first opens (assets/js/shell.js: whenOpen)
  renderModeRow();
  renderCatTabs();
  SITE.whenOpen('terms', renderTerms);
  updateTermProgress();
  renderFocus();
  updateTotals();

  // jump to #section links now that the page content exists
  try{ if(location.hash){ var target = document.getElementById(location.hash.slice(1)); if(target) target.scrollIntoView(); } }catch(e){}
  });
})();
