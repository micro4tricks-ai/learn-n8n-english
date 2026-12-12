/* The site shell shared by every page, loaded right after the page data and before the page app:
 * - helpers every page uses (bilingual text, escaping, a small markdown, copy, speech, script loading)
 * - the top menu and footer links, built from content/pages.js
 * - search across the whole site (Ctrl+K or /), from assets/data/search-<part>.js, loaded on first use
 *   (the journey you are on first, then the rest)
 * - small stores kept in the browser and synced with the account (review cards, mistakes, lab, prompts…)
 * - activity per day (for the streak and the heatmap), backup export/import
 * - the offline app (service worker), optional analytics and comments (assets/js/config.js) */
(function(){
  var S = window.SITE = window.SITE || {};
  var LANG = window.LANG || 'ar';
  var AR = /[؀-ۿ]/;

  // ---------- not inside another site's frame ----------
  // GitHub Pages can't send X-Frame-Options, so a page shown in a frame by another site hides itself and offers
  // a link that opens it properly (nobody can be tricked into clicking it through an invisible frame).
  if(window.top !== window.self){
    var ours = false;
    try{ ours = window.top.location.origin === location.origin; }catch(e){}
    if(!ours){
      var st = document.createElement('style');
      st.textContent = 'body > :not(.frame-guard){display:none !important}.frame-guard{font:16px/1.6 system-ui,sans-serif;padding:24px;text-align:center}';
      document.head.appendChild(st);
      var fg = document.createElement('p'), fa = document.createElement('a');
      fg.className = 'frame-guard';
      fa.href = location.href; fa.target = '_blank'; fa.rel = 'noopener';
      fa.textContent = LANG === 'en' ? 'Open Developer Journey in its own tab ↗' : 'افتح «رحلة المبرمج» في صفحة لوحدها ↗';
      fg.appendChild(fa);
      document.body.appendChild(fg);
    }
  }

  // ---------- text helpers ----------
  // B('عربي', 'English') or L({ar, en}) → the text in the page language
  S.B = function(ar, en){ return LANG === 'en' ? en : ar; };
  S.L = function(x){
    if(x == null) return '';
    if(typeof x !== 'object') return String(x);
    // kept on an Arabic page, where the English words are not loaded: {ar: x, en: x} → look it up now
    if(LANG === 'en' && x.en && x.en === x.ar && AR.test(x.ar) && window.T) return window.T(x.ar);
    return x[LANG] || x.ar || x.en || '';
  };
  // The display order of n answer options for a question key: shuffled, but always the same for the same key
  // (so the options do not move after answering). Answers are still stored as the original option index.
  S.order = function(n, key){
    var h = 2166136261, s = String(key), out = [];
    for(var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    for(i = 0; i < n; i++) out.push(i);
    for(i = n - 1; i > 0; i--){
      h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16;
      var j = (h >>> 0) % (i + 1), x = out[i]; out[i] = out[j]; out[j] = x;
    }
    return out;
  };
  S.esc = function(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); };
  // inline: `code`, **bold**, [text](https://link)
  function inline(s){
    return S.esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  }
  S.inline = function(x){ return inline(S.L(x)); };
  // blocks: paragraphs (blank line), "- " lists, "1. " lists, ``` code ``` blocks
  S.md = function(x){
    var src = S.L(x), out = [], parts = src.split(/```/);
    parts.forEach(function(part, i){
      if(i % 2){
        out.push('<pre tabindex="0" class="md-code" dir="ltr"><code>' + S.esc(part.replace(/^\w*\n/, '').replace(/\n$/, '')) + '</code></pre>');
        return;
      }
      part.split(/\n{2,}/).forEach(function(b){
        b = b.replace(/^\n+|\n+$/g, '');
        if(!b) return;
        var lines = b.split('\n');
        if(lines.every(function(l){ return /^- /.test(l); })) out.push('<ul>' + lines.map(function(l){ return '<li>' + inline(l.slice(2)) + '</li>'; }).join('') + '</ul>');
        else if(lines.every(function(l){ return /^\d+\. /.test(l); })) out.push('<ol>' + lines.map(function(l){ return '<li>' + inline(l.replace(/^\d+\. /, '')) + '</li>'; }).join('') + '</ol>');
        else out.push('<p>' + lines.map(inline).join('<br>') + '</p>');
      });
    });
    return out.join('');
  };
  S.copy = function(text, btn){
    function done(){
      if(!btn) return;
      var old = btn.getAttribute('data-label') || btn.textContent;
      btn.setAttribute('data-label', old);
      btn.textContent = S.B('تم النسخ ✓', 'Copied ✓');
      setTimeout(function(){ btn.textContent = old; }, 1400);
    }
    function fallback(){
      try{
        var ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        done();
      }catch(e){}
    }
    try{ navigator.clipboard.writeText(text).then(done, fallback); }catch(e){ fallback(); }
  };
  var scripts = {};
  S.loadScript = function(src){
    if(scripts[src]) return scripts[src];
    scripts[src] = new Promise(function(resolve, reject){
      var s = document.createElement('script');
      s.src = src; s.async = true;
      s.onload = function(){ resolve(); };
      s.onerror = function(){ delete scripts[src]; reject(new Error('load failed: ' + src)); };
      document.head.appendChild(s);
    });
    return scripts[src];
  };
  S.version = (function(){
    var s = document.querySelector('script[src*="site.js?v="]');
    return s ? s.getAttribute('src').split('v=')[1] : '';
  })();
  S.toast = function(msg){
    var t = document.getElementById('siteToast');
    if(!t){ t = document.createElement('div'); t.id = 'siteToast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on');
    clearTimeout(t._h); t._h = setTimeout(function(){ t.classList.remove('on'); }, 2600);
  };
  S.today = function(d){
    d = d || new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  };

  // ---------- speech (English, male voices as on the English page) ----------
  var MALE = /\b(male|man|david|mark|guy|ryan|george|james|daniel|alex|fred|tom|thomas|aaron|arthur|oliver|rishi|eric|christopher|roger|steffan|brian|andrew|william|liam|connor|mitchell|reed|evan|nathan|ralph|bruce|albert|lee|gordon|jacob|kyle|sam|matthew|noah|luke)\b/i;
  var FEMALE = /\b(female|woman|zira|aria|jenny|samantha|susan|hazel|libby|sonia|emma|ava|allison|karen|moira|tessa|fiona|victoria|kate|serena|michelle|nancy|sara|ana|clara|natasha|catherine|linda|heather|elizabeth|mia|joanna|salli|kimberly|ivy|kendra|amy|olivia|nicole|shelley|flo|sandy|martha|isla|jane|lily|maisie|ruth)\b/i;
  S.canSpeak = (function(){ try{ return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }catch(e){ return false; } })();
  S.speak = function(text, opts){
    if(!S.canSpeak) return false;
    opts = opts || {};
    try{
      var synth = window.speechSynthesis;
      synth.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      var all = synth.getVoices().filter(function(v){ return /^en[-_]/i.test(v.lang) || v.lang === 'en'; });
      var male = all.filter(function(v){ return MALE.test(v.name) && !FEMALE.test(v.name); });
      var name = ''; try{ name = localStorage.getItem('eng_voice') || ''; }catch(e){}
      var v = male.filter(function(x){ return x.name === name; })[0] || male[0];
      if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = opts.rate || 0.95;
      if(opts.onend) u.onend = opts.onend;
      synth.speak(u);
      return true;
    }catch(e){ return false; }
  };
  S.stopSpeak = function(){ try{ window.speechSynthesis.cancel(); }catch(e){} };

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
    bar.innerHTML = '<span>⚠️ ' + S.esc(S.B('تعذّر حفظ تقدمك على هذا الجهاز (المساحة ممتلئة أو التخزين محظور). نزّل نسخة احتياطية الآن.',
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
  // learners without an account: remind them to back up if the last export (or the first study day) is 14 days old
  S.backupDue = function(){
    try{
      if(localStorage.getItem('journey-auth')) return false;
      var last = Number(localStorage.getItem(PREFIX + 'last_export')) || 0;
      var first = Object.keys(S.activity()).sort()[0];
      if(!first) return false;
      var from = last || new Date(first + 'T00:00:00').getTime();
      return Date.now() - from > 14 * 864e5 && Number(localStorage.getItem(PREFIX + 'backup_later') || 0) < Date.now();
    }catch(e){ return false; }
  };
  S.backupReminder = function(){
    if(!/(^|\/)(index\.html|review\.html)?$/.test(location.pathname) || !S.backupDue()) return;
    var bar = document.createElement('div');
    bar.className = 'site-banner'; bar.id = 'backupDue'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<span>💾 ' + S.esc(S.B('تقدمك محفوظ في هذا المتصفح فقط، وقد يمسحه المتصفح. خذ نسخة احتياطية.', 'Your progress lives only in this browser, which may clear it. Take a backup.')) + '</span>' +
      '<button type="button" class="link-btn" data-bk>' + S.esc(S.B('نزّل نسخة احتياطية', 'Download a backup')) + '</button>' +
      '<button type="button" class="ghost-btn" data-x>' + S.esc(S.B('ذكّرني لاحقاً', 'Remind me later')) + '</button>';
    bar.addEventListener('click', function(e){
      if(e.target.closest('[data-bk]')){ S.exportBackup(); bar.remove(); }
      if(e.target.closest('[data-x]')){ S.write(PREFIX + 'backup_later', String(Date.now() + 7 * 864e5)); bar.remove(); }
    });
    document.body.appendChild(bar);
  };
  document.addEventListener('DOMContentLoaded', function(){ S.backupReminder(); });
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
  function emit(name, detail){ try{ document.dispatchEvent(new CustomEvent(name, { detail: detail })); }catch(e){} }
  S.emit = emit;

  // weeks of a journey the learner has really studied: a checked task and an answered question, or a sent weekly test
  S.studiedWeeks = function(track){
    var p = {}; try{ p = JSON.parse(localStorage.getItem('journey_' + track + '_v1')) || {}; }catch(e){}
    var done = {}, weeks = {};
    Object.keys(p.done || {}).forEach(function(k){ var m = /^pw(\d\d)d\d_/.exec(k); if(m && p.done[k]) done[m[1]] = 1; });
    Object.keys(p.answers || {}).forEach(function(k){ var m = /^qw(\d\d)d\d_/.exec(k); if(m && done[m[1]]) weeks[Number(m[1])] = 1; });
    Object.keys(p.tests || {}).forEach(function(k){ var m = /^w(\d\d)-test$/.exec(k); if(m && (p.tests[k] || []).length) weeks[Number(m[1])] = 1; });
    return weeks;
  };

  // a question or option with code on several lines: the sentence first, the code in its own left-to-right block
  S.codeText = function(s, inline){
    var lines = String(s == null ? '' : s).split('\n');
    if(lines.length < 2) return inline(lines[0]);
    var f = lines[0];
    var prose = /[؀-ۿ]/.test(f) && !/["'=(#]\s*$/.test(f) || /^(What|Which|Fill|Complete|How|Why|Given|This|These|After|Before|Read|Look)\s+\w+\s+\w+/.test(f) || /[A-Za-z] [A-Za-z].*\?\s*$/.test(f);
    var head = prose ? inline(lines.shift()) : '';
    return head + '<code class="q-code" dir="ltr">' + S.esc(lines.join('\n')) + '</code>';
  };

  // ---------- mistakes notebook ----------
  // q: {q, o[], a, why} with {ar, en} texts. Wrong answers from the journey, the exams and the quizzes land here;
  // answering one right twice in the review page clears it.
  S.mistake = function(track, id, q, chosen, from){
    if(!q || !q.o) return;
    var m = S.get('mistakes'), old = m[id] && !m[id].del ? m[id] : null;
    m[id] = { tr: track, q: q.q, o: q.o, a: q.a, why: q.why || '', chosen: chosen, from: from || '', n: (old ? old.n || 1 : 0) + 1, ok: 0, okDay: '', at: Date.now() };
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
      var lbl = d.toLocaleDateString(window.LANG === 'en' ? 'en-GB' : 'ar-EG', { day: 'numeric', month: 'short' }) + ': ' + (n ? S.B(n + ' نشاط', n + (n === 1 ? ' action' : ' actions')) : S.B('مفيش مذاكرة', 'no study'));
      svg += '<rect x="' + x + '" y="' + y + '" width="' + cell + '" height="' + cell + '" rx="3" class="h' + bin(n) + '" data-tip="' + S.esc(lbl) + '"><title>' + S.esc(lbl) + '</title></rect>';
      if(d.getDate() === 1) svg += '<text x="' + x + '" y="10" class="heat-m">' + S.esc(d.toLocaleDateString(window.LANG === 'en' ? 'en-GB' : 'ar-EG', { month: 'short' })) + '</text>';
    }
    svg += '</svg>';
    var legend = '<div class="heat-legend" dir="ltr"><span>' + S.esc(S.B('أقل', 'Less')) + '</span>' + [0, 1, 2, 3, 4].map(function(c){ return '<i class="h' + c + '"></i>'; }).join('') + '<span>' + S.esc(S.B('أكتر', 'More')) + '</span></div>';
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

  // ---------- backup ----------
  var BACKUP = /^(site_|journey_|eng_|n8n_)/;
  S.exportBackup = function(){
    var data = {};
    for(var i = 0; i < localStorage.length; i++){
      var k = localStorage.key(i);
      if(BACKUP.test(k) && k.indexOf('journey_logged_') !== 0) data[k] = localStorage.getItem(k);
    }
    S.write(PREFIX + 'last_export', String(Date.now()));
    S.download('my-progress-' + S.today() + '.json', JSON.stringify({ app: 'learn-n8n-english', v: 1, at: new Date().toISOString(), data: data }, null, 1), 'application/json');
  };
  // returns the number of keys restored; throws on a file that is not a backup of this site
  S.importBackup = function(text){
    var b = JSON.parse(text);
    if(!b || b.app !== 'learn-n8n-english' || !b.data) throw new Error(S.B('الملف ده مش نسخة احتياطية من الموقع.', 'This file is not a backup of this site.'));
    var n = 0;
    Object.keys(b.data).forEach(function(k){
      if(!BACKUP.test(k) || typeof b.data[k] !== 'string') return;
      localStorage.setItem(k, b.data[k]); n++;
    });
    return n;
  };

  // ---------- menu and footer ----------
  var PAGES = window.SITE_PAGES || [];
  var here = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html');
  if(!/\.html$/.test(here)) here = 'index.html';
  S.pages = PAGES;
  S.pageAttrs = function(href){ return 'href="' + S.esc(href) + '"'; };
  S.page = PAGES.filter(function(p){ return p.href === here; })[0] || null;
  var installEvt = null;

  function buildNav(){
    var links = document.querySelector('.topbar .links');
    if(!links || !PAGES.length) return;
    var lang = links.querySelector('.lang-btn');
    Array.prototype.slice.call(links.querySelectorAll(':scope > a, :scope > .more-menu, :scope > .search-btn')).forEach(function(a){ a.remove(); });
    PAGES.filter(function(p){ return p.nav === 'main'; }).forEach(function(p){
      var a = document.createElement('a');
      a.href = p.href;
      a.textContent = S.L(p.title);
      if(p.href === here) a.setAttribute('aria-current', 'page');
      links.insertBefore(a, lang);
    });
    var more = PAGES.filter(function(p){ return p.nav === 'more'; });
    if(more.length){
      var d = document.createElement('details');
      d.className = 'more-menu';
      var cur = more.some(function(p){ return p.href === here; });
      d.innerHTML = '<summary' + (cur ? ' class="cur"' : '') + '>' + S.B('المزيد', 'More') + ' ▾</summary><div class="more-list" role="list">' +
        more.map(function(p){
          return '<a role="listitem" href="' + p.href + '"' + (p.href === here ? ' aria-current="page"' : '') + '><span aria-hidden="true">' + p.icon + '</span> ' + S.esc(S.L(p.title)) + '</a>';
        }).join('') + '<button type="button" class="more-install" hidden>📲 ' + S.B('ثبّت الموقع كتطبيق', 'Install as an app') + '</button></div>';
      links.insertBefore(d, lang);
      document.addEventListener('click', function(e){ if(d.open && !d.contains(e.target)) d.open = false; });
      // keep the open menu inside the screen (on a phone the menu button can sit near either edge)
      d.addEventListener('toggle', function(){
        var list = d.querySelector('.more-list');
        list.style.transform = '';
        if(!d.open) return;
        var r = list.getBoundingClientRect(), w = document.documentElement.clientWidth, dx = 0;
        if(r.right > w - 8) dx = w - 8 - r.right;
        if(r.left + dx < 8) dx = 8 - r.left;
        if(dx) list.style.transform = 'translateX(' + Math.round(dx) + 'px)';
      });
      d.querySelector('.more-install').addEventListener('click', function(){
        if(!installEvt) return;
        installEvt.prompt();
        installEvt = null; this.hidden = true;
      });
    }
    var sb = document.createElement('button');
    sb.type = 'button';
    sb.className = 'search-btn';
    sb.setAttribute('aria-label', S.B('ابحث في الموقع كله', 'Search the whole site'));
    sb.title = S.B('ابحث في الموقع كله (Ctrl+K)', 'Search the whole site (Ctrl+K)');
    sb.innerHTML = '<span aria-hidden="true">🔍</span><span class="search-lbl">' + S.B('ابحث', 'Search') + '</span><kbd dir="ltr">Ctrl K</kbd>';
    sb.addEventListener('click', openSearch);
    links.insertBefore(sb, links.firstChild);
    // phone: one row (name, search, ☰) and the rest of the menu folds under ☰
    var bar = links.parentNode;
    if(bar.querySelector('.nav-toggle')) return;
    if(!links.id) links.id = 'siteLinks';
    var ms = document.createElement('button');
    ms.type = 'button'; ms.className = 'search-mini';
    ms.setAttribute('aria-label', S.B('ابحث في الموقع كله', 'Search the whole site'));
    ms.innerHTML = '<span aria-hidden="true">🔍</span>';
    ms.addEventListener('click', openSearch);
    var nt = document.createElement('button');
    nt.type = 'button'; nt.className = 'nav-toggle';
    nt.setAttribute('aria-controls', links.id); nt.setAttribute('aria-expanded', 'false');
    nt.setAttribute('aria-label', S.B('القايمة', 'Menu'));
    nt.innerHTML = '<span aria-hidden="true">☰</span>';
    nt.addEventListener('click', function(){
      var on = !bar.classList.contains('nav-open');
      bar.classList.toggle('nav-open', on);
      nt.setAttribute('aria-expanded', on ? 'true' : 'false');
      nt.firstChild.textContent = on ? '✕' : '☰';
    });
    bar.insertBefore(ms, links);
    bar.insertBefore(nt, links);
  }
  function buildFooter(){
    var f = document.querySelector('.site-foot .foot-links');
    if(!f || !PAGES.length) return;
    f.innerHTML = PAGES.map(function(p){
      return '<a data-page="' + p.href + '"' + (p.href === here ? ' aria-current="page"' : '') + '>' + S.esc(S.L(p.title)) + '</a>';
    }).join('') + '<a href="https://github.com/micro4tricks-ai/learn-n8n-english" target="_blank" rel="noopener">' + S.B('الكود على GitHub ↗', 'Code on GitHub ↗') + '</a>';
    f.querySelectorAll('[data-page]').forEach(function(a){ a.href = a.getAttribute('data-page'); });
  }
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    installEvt = e;
    var b = document.querySelector('.more-install'); if(b) b.hidden = false;
  });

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
        S.esc(S.B('↑ ↓ للتنقل · Enter للفتح · Esc للإغلاق. البحث بالعربي والإنجليزي.', '↑ ↓ to move · Enter to open · Esc to close. Search in Arabic or English.')) + '</p>';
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
    if(!q){ ul.innerHTML = '<li class="search-empty">' + S.esc(S.B('اكتب أي حاجة: webhook، past simple، Docker، مراجعة كود…', 'Type anything: webhook, past simple, Docker, code review…')) + '</li>'; return; }
    var note = complete() ? '' : failed && !pending ? S.B('تعذّر تحميل جزء من فهرس البحث. أغلق البحث وافتحه لتعيد المحاولة.', 'Part of the search index could not be loaded. Close the search and open it to try again.')
      : S.B('جارٍ تحميل بقية فهرس البحث…', 'Loading the rest of the search index…');
    var more = note ? '<li class="search-empty search-more" role="presentation">' + S.esc(note) + '</li>' : '';
    if(!results.length){ ul.innerHTML = more || '<li class="search-empty">' + S.esc(S.B('مفيش نتايج. جرّب كلمة تانية أو بالإنجليزي.', 'No results. Try another word, or Arabic.')) + '</li>'; return; }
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

  // ---------- sections drawn when first opened ----------
  // A folded section (ui.js) costs nothing until it opens: S.whenOpen(id, draw) draws now when the section starts
  // open (marked data-open, or left open by the viewer last time) and otherwise on its first opening.
  var waiting = {};
  S.isOpen = function(id){
    var el = document.getElementById(id);
    if(!el || !el.querySelector(':scope > h2') || id === 'journey') return true;
    var page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, ''), o = {};
    try{ o = JSON.parse(localStorage.getItem('site_open_' + page)) || {}; }catch(e){}
    return Object.prototype.hasOwnProperty.call(o, id) ? !!o[id] : el.hasAttribute('data-open');
  };
  S.whenOpen = function(id, draw){
    if(S.isOpen(id)) draw(); else (waiting[id] = waiting[id] || []).push(draw);
  };
  S.opened = function(id){
    var list = waiting[id];
    if(!list) return;
    delete waiting[id];
    list.forEach(function(f){ f(); });
  };
  // printing shows every section, so draw them all first
  window.addEventListener('beforeprint', function(){ Object.keys(waiting).forEach(S.opened); });

  // ---------- deep links: #section?q=… ----------
  // a broken %-escape in a shared link must not stop the page
  function dec(s){ try{ return decodeURIComponent(s); }catch(e){ return s; } }
  S.hashParams = function(){
    var h = location.hash.slice(1), i = h.indexOf('?'), p = {};
    if(i !== -1) h.slice(i + 1).split('&').forEach(function(kv){ var x = kv.split('='), k = dec(x[0]); if(k && k !== '__proto__') p[k] = dec((x[1] || '').replace(/\+/g, ' ')); });
    return { id: i === -1 ? h : h.slice(0, i), p: p };
  };

  // ---------- a track page's pointer to a view that covers all four journeys (errors.html, library.html) ----------
  // An older link to the track page (#errors?q=…) keeps its words: the pointer passes them on.
  var VIEWS = { errors: ['⚠️ رسائل الأخطاء وحلولها', '⚠️ Error messages and fixes'], library: ['📚 مكتبة المصادر', '📚 The resource library'] };
  S.viewLink = function(a, view, track){
    function set(p){ a.href = view + '.html#' + view + '?f=' + track + (p && p.q ? '&q=' + encodeURIComponent(p.q) : ''); }
    var h = S.hashParams();
    set(h.id === view ? h.p : null);
    a.textContent = S.B('افتح: ', 'Open: ') + S.B(VIEWS[view][0], VIEWS[view][1]);
    document.addEventListener('site:deeplink', function(e){ if(e.detail && e.detail.id === view) set(e.detail.p); });
  };

  // ---------- comments (giscus) and analytics (GoatCounter), both off until configured ----------
  var CFG = window.SITE_CONFIG || {};
  function commentsTheme(){
    var t = document.documentElement.getAttribute('data-theme');
    if(!t) t = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    return t;
  }
  document.addEventListener('site:theme', function(){
    var f = document.querySelector('iframe.giscus-frame');
    if(f && f.contentWindow) f.contentWindow.postMessage({ giscus: { setConfig: { theme: commentsTheme() } } }, 'https://giscus.app');
  });
  S.comments = function(el, term){
    var g = CFG.giscus;
    if(!el || !g || !g.repoId || !g.categoryId) return false;
    el.innerHTML = '';
    var s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    var attrs = { repo: g.repo, 'repo-id': g.repoId, category: g.category, 'category-id': g.categoryId, mapping: 'specific', term: term,
      strict: '1', 'reactions-enabled': '1', 'emit-metadata': '0', 'input-position': 'top', theme: commentsTheme(), lang: LANG, loading: 'lazy' };
    Object.keys(attrs).forEach(function(k){ s.setAttribute('data-' + k, attrs[k]); });
    s.crossOrigin = 'anonymous'; s.async = true;
    el.appendChild(s);
    return true;
  };
  // a folded «Discussion» box; giscus loads only when it is opened
  S.commentsOn = function(){ var g = CFG.giscus; return !!(g && g.repoId && g.categoryId); };
  S.commentsHtml = function(term, title){
    if(!S.commentsOn()) return '';
    return '<details class="talk" data-term="' + S.esc(term) + '"><summary>💬 ' + S.esc(S.B('النقاش والأسئلة', 'Discussion and questions')) + (title ? ': ' + S.esc(title) : '') + '</summary>' +
      '<p class="sub-note">' + S.esc(S.B('اسأل أو شارك حلّك أو بلّغ عن غلطة. التعليقات بحساب GitHub وبتتحفظ كـ Discussions في مستودع الموقع.', 'Ask, share your solution or report a mistake. Comments use a GitHub account and are kept as Discussions in the site repository.')) + '</p><div class="talk-box"></div></details>';
  };
  document.addEventListener('toggle', function(e){
    var d = e.target;
    if(!d.classList || !d.classList.contains('talk') || !d.open || d._loaded) return;
    d._loaded = true;
    var box = d.querySelector('.talk-box');
    // giscus.app does not let other sites call its API (CORS), so its own script loads right away; it says so itself if the
    // repository is not set up
    S.comments(box, d.getAttribute('data-term'));
    var sc = box.querySelector('script');
    if(sc) sc.onerror = function(){ box.innerHTML = '<p class="sub-note">' + S.esc(S.B('مقدرناش نحمّل النقاش. اتأكد من النت.', 'Could not load the discussion. Check your connection.')) + '</p>'; d._loaded = false; };
  }, true);
  function analytics(){
    if(!CFG.goatcounter || /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:') return;
    var s = document.createElement('script');
    s.async = true;
    s.setAttribute('data-goatcounter', 'https://' + CFG.goatcounter + '.goatcounter.com/count');
    s.src = 'assets/js/vendor/goatcounter.js';   // self-hosted copy of gc.zgo.at/count.js (ISC)
    document.head.appendChild(s);
  }

  // ---------- a small dialog for the tools below ----------
  // S.dialog(id, title, html) → the <dialog> (made once per id, its body replaced on every call)
  S.dialog = function(id, title, html){
    var d = document.getElementById(id);
    if(!d){
      d = document.createElement('dialog');
      d.id = id; d.className = 'acct-dlg tool-dlg';
      d.addEventListener('click', function(e){ if(e.target === d || (e.target.closest && e.target.closest('[data-dx]'))) S.closeDialog(d); });
      document.body.appendChild(d);
    }
    d.setAttribute('aria-label', title);
    d.innerHTML = '<button type="button" class="acct-x" data-dx aria-label="' + S.esc(S.B('إغلاق', 'Close')) + '">✕</button><h3>' + S.esc(title) + '</h3>' + html;
    if(!d.open){ if(d.showModal) d.showModal(); else d.setAttribute('open', ''); }
    return d;
  };
  S.closeDialog = function(d){ if(d){ if(d.close) d.close(); else d.removeAttribute('open'); } };
  function lsGet(k, d){ try{ var v = localStorage.getItem(k); return v == null ? d : v; }catch(e){ return d; } }
  function lsSet(k, v){ S.write(k, v); }
  function download(name, text, type){
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' }));
    a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
    return Promise.resolve(true);
  }
  S.download = download;
  // follow an app link (vscode://…) without leaving the page
  function openApp(url){
    var a = document.createElement('a');
    a.href = url; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  // ---------- your own n8n (on this computer) ----------
  // The lab sends test data to a Webhook in the learner's n8n and checks the answer, and a workflow from the site
  // opens in it (copied, then pasted on a new canvas). Default http://localhost:5678; the address is kept per browser.
  // The page's security policy (tools/build_csp.js) allows localhost, 127.0.0.1 and n8n Cloud.
  var N8N_KEY = 'site_n8n_url';
  S.n8n = {
    base: function(){ return lsGet(N8N_KEY, 'http://localhost:5678').replace(/\/+$/, ''); },
    setBase: function(u){
      u = String(u || '').trim().replace(/\/+$/, '');
      if(!u) u = 'http://localhost:5678';
      // only addresses the page's security policy lets it reach: this computer, or n8n Cloud over https
      if(!/^(http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?|https:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?|https:\/\/[a-z0-9-]+\.app\.n8n\.cloud)$/i.test(u)) return false;
      lsSet(N8N_KEY, u);
      return true;
    },
    // the editor answers on its own address; a fetch that reaches it at all (even without CORS) means n8n is up
    ping: function(){
      var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function(){ if(ctl) ctl.abort(); }, 6000);
      return fetch(S.n8n.base() + '/healthz', { mode: 'no-cors', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
        .then(function(){ clearTimeout(t); return true; }, function(){ clearTimeout(t); return false; });
    },
    // copy the workflow and open a new canvas: Ctrl+V there pastes it
    open: function(json, btn){
      var text = typeof json === 'string' ? json : JSON.stringify(json, null, 2);
      S.copy(text, btn);
      window.open(S.n8n.base() + '/workflow/new', '_blank', 'noopener');
      S.toast(S.B('الـ Workflow اتنسخ. في n8n دوس على اللوحة الفاضية واضغط Ctrl+V.', 'The workflow is copied. In n8n click the empty canvas and press Ctrl+V.'));
    },
    // POST body to a Webhook: test = the editor's «listen for test event» address (/webhook-test/…)
    // → {ok, status, data} or {ok: false, net: true} when n8n could not be reached (or CORS blocked the answer)
    call: function(path, body, test){
      var ctl = window.AbortController ? new AbortController() : null, t = setTimeout(function(){ if(ctl) ctl.abort(); }, 20000);
      var url = S.n8n.base() + (test ? '/webhook-test/' : '/webhook/') + String(path).replace(/^\/+/, '');
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store', signal: ctl ? ctl.signal : undefined })
        .then(function(r){
          return r.text().then(function(txt){
            clearTimeout(t);
            var data = txt;
            try{ data = txt ? JSON.parse(txt) : ''; }catch(e){}
            return { ok: r.ok, status: r.status, data: data };
          });
        }, function(e){ clearTimeout(t); return { ok: false, net: true, timeout: !!(e && e.name === 'AbortError') }; });
    }
  };

  // ---------- open code in VS Code ----------
  // VS Code on the computer opens a file by its path (vscode://file/…), so the code is saved to the downloads
  // folder first; the folder is asked once and kept. vscode.dev (VS Code in the browser) gets the code by paste.
  var DL_KEY = 'site_dl_dir';
  function hash(s){ var h = 2166136261; for(var i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function vscodeUrl(dir, name){
    var p = dir.replace(/\\/g, '/').replace(/\/+$/, '') + '/' + name;
    return 'vscode://file' + (p.charAt(0) === '/' ? '' : '/') + encodeURI(p);
  }
  // S.openInEditor(code, ext, base): base is a short name (letters, digits, -), the file name gets a hash of the
  // code so the same code always lands in the same file (a second download of it is the same text)
  S.openInEditor = function(code, ext, base){
    code = String(code || '');
    ext = String(ext || 'txt').replace(/[^\w]/g, '') || 'txt';
    var name = String(base || 'code').replace(/[^\w-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) + '-' + hash(code) + '.' + ext;
    var dir = lsGet(DL_KEY, '');
    var d = S.dialog('vsDlg', S.B('افتح الكود في VS Code', 'Open the code in VS Code'),
      '<p class="sub-note">' + S.esc(S.B('الملف: ', 'File: ')) + '<code>' + S.esc(name) + '</code></p>' +
      '<div class="vs-opts">' +
      // the claude.ai copy cannot reach the computer's VS Code: vscode.dev and the file only
      ('<button type="button" class="link-btn" data-vs="app">💻 ' + S.esc(S.B('VS Code على جهازي', 'VS Code on my computer')) + '</button>') +
      '<button type="button" class="ghost-btn" data-vs="web">🌐 ' + S.esc(S.B('vscode.dev في المتصفح', 'vscode.dev in the browser')) + '</button>' +
      '<button type="button" class="ghost-btn" data-vs="file">⬇️ ' + S.esc(S.B('نزّل الملف بس', 'Just download the file')) + '</button></div>' +
      ('<label class="vs-dir"><span>' + S.esc(S.B('مكان مجلد التنزيلات على جهازك (مرة واحدة، عشان VS Code يلاقي الملف):', 'Where your downloads folder is (once, so VS Code can find the file):')) + '</span>' +
      '<input class="acct-in" dir="ltr" spellcheck="false" autocomplete="off" placeholder="C:\\Users\\you\\Downloads" value="' + S.esc(dir) + '"></label>' +
      '<p class="sub-note">' + S.esc(S.B('على ويندوز: افتح المجلد وانسخ المسار من شريط العنوان. على ماك: /Users/اسمك/Downloads. لو المتصفح بيسألك فين تحفظ، احفظ في نفس المجلد ده.', 'On Windows: open the folder and copy the path from the address bar. On a Mac: /Users/yourname/Downloads. If the browser asks where to save, save into this folder.')) + '</p>') +
      '<p class="acct-msg" role="status" data-vsmsg></p>');
    d.onclick = function(e){
      var b = e.target.closest && e.target.closest('[data-vs]');
      if(!b) return;
      var how = b.getAttribute('data-vs'), msg = d.querySelector('[data-vsmsg]'), input = d.querySelector('.vs-dir input');
      if(how === 'web'){
        S.copy(code);
        window.open('https://vscode.dev/', '_blank', 'noopener');
        msg.textContent = S.B('الكود اتنسخ. في vscode.dev: File ← New File، اختار اسم ينتهي بـ .' + ext + ' والصق بـ Ctrl+V.', 'The code is copied. In vscode.dev: File → New File, pick a name ending in .' + ext + ' and paste with Ctrl+V.');
        return;
      }
      download(name, code);
      if(how === 'file'){ msg.textContent = S.B('الملف اتنزّل. افتحه في VS Code بالسحب للبرنامج، أو من الترمينال: code ' + name, 'The file is downloaded. Drag it into VS Code, or from a terminal: code ' + name); return; }
      var folder = input.value.trim();
      if(!folder){ msg.textContent = S.B('الملف اتنزّل. اكتب مكان مجلد التنزيلات فوق ودوس الزرار تاني عشان VS Code يفتحه لوحده.', 'The file is downloaded. Type where your downloads folder is above and press the button again so VS Code opens it by itself.'); input.focus(); return; }
      lsSet(DL_KEY, folder);
      // give the download a moment to land before VS Code looks for it
      setTimeout(function(){ openApp(vscodeUrl(folder, name)); }, 900);
      msg.textContent = S.B('بيفتح VS Code… لو المتصفح سألك «Open Visual Studio Code?» دوس Open. لو مفتحش: اتأكد إن VS Code متثبّت وإن المسار صح.', 'Opening VS Code… If the browser asks «Open Visual Studio Code?», press Open. If nothing opens, check VS Code is installed and the path is right.');
    };
    return d;
  };

  // ---------- data used by this session ----------
  // Sizes come from the browser's resource timing: what came over the network (transferSize), what came from a
  // cache (0 bytes), and files from other sites that do not share their sizes. The code-runner frame reports
  // its own downloads (Python is ~10 MB) through sandbox.js → S.netAdd. A session is this tab since it opened:
  // every page view keeps its total in sessionStorage.
  var NET = 'site_net', viewId = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), extra = {};
  S.netAdd = function(key, bytes){ if(bytes >= 0) extra[key] = bytes; };
  S.netPage = function(){
    var r = { bytes: 0, cached: 0, unknown: 0, files: 0 };
    try{
      performance.getEntriesByType('navigation').concat(performance.getEntriesByType('resource')).forEach(function(e){
        r.files++;
        if(e.transferSize > 0) r.bytes += e.transferSize;
        else if(e.decodedBodySize > 0 || e.deliveryType === 'cache') r.cached++;
        else r.unknown++;
      });
    }catch(e){}
    Object.keys(extra).forEach(function(k){ r.bytes += extra[k]; });
    return r;
  };
  function netStore(){ try{ return JSON.parse(sessionStorage.getItem(NET)) || null; }catch(e){ return null; } }
  function netSave(){
    var s = netStore() || { start: Date.now(), views: {} };
    s.views[viewId] = S.netPage().bytes;
    try{ sessionStorage.setItem(NET, JSON.stringify(s)); }catch(e){}
    return s;
  }
  S.netSession = function(){
    var s = netSave(), total = 0, n = 0;
    Object.keys(s.views).forEach(function(k){ total += s.views[k]; n++; });
    return { bytes: total, pages: n, start: s.start };
  };
  S.netReset = function(){ try{ sessionStorage.removeItem(NET); }catch(e){} extra = {}; };
  S.fmtBytes = function(b){
    if(b < 1024) return b + ' B';
    if(b < 1024 * 1024) return Math.round(b / 1024) + ' KB';
    return (b / 1024 / 1024).toFixed(b < 10 * 1024 * 1024 ? 1 : 0) + ' MB';
  };
  window.addEventListener('pagehide', netSave);
  document.addEventListener('visibilitychange', function(){ if(document.visibilityState === 'hidden') netSave(); });

  // ---------- offline app ----------
  function registerSW(){
    if(!('serviceWorker' in navigator) || !/^https:$/.test(location.protocol) && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
  }

  buildNav();
  buildFooter();
  analytics();
  registerSW();
})();
