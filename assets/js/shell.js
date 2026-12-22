/* The shell of every page: the top menu and footer links built from content/pages.js, sections drawn when first
 * opened, links to the shared views, the offline app, optional analytics and comments (assets/js/config.js).
 * The last of the shared files: it builds the menu as soon as it loads. */
(function(){
  var S = window.SITE;
  var LANG = window.LANG || 'ar';
  var PAGES = S.pages, here = S.here;
  var GROUPS = window.SITE_GROUPS || [];
  function item(p){
    return '<a role="listitem" href="' + p.href + '"' + (p.href === here ? ' aria-current="page"' : '') + '>' + S.esc(S.L(p.title)) + '</a>';
  }
  var openSearch = S.openSearch;
  var SEARCH_ICON = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>';
  var installEvt = null;

  function buildNav(){
    var links = document.querySelector('.topbar .links');
    if(!links || !PAGES.length) return;
    var lang = links.querySelector('.lang-btn');
    Array.prototype.slice.call(links.querySelectorAll(':scope > a, :scope > .more-menu, :scope > .search-btn')).forEach(function(a){ a.remove(); });
    // the home page, then one dropdown per group (content/pages.js); on a phone the groups show open under ☰
    PAGES.filter(function(p){ return p.group == null; }).forEach(function(p){
      var a = document.createElement('a');
      a.href = p.href;
      a.textContent = S.L(p.title);
      if(p.href === here) a.setAttribute('aria-current', 'page');
      links.insertBefore(a, lang);
    });
    var menus = [];
    GROUPS.forEach(function(g){
      var list = PAGES.filter(function(p){ return p.group === g.id; });
      if(g.top === false || !list.length) return;
      var d = document.createElement('details');
      d.className = 'more-menu';
      d.setAttribute('data-group', g.id);
      var cur = list.some(function(p){ return p.href === here; });
      d.innerHTML = '<summary' + (cur ? ' class="cur"' : '') + '>' + S.esc(S.L(g.title)) + '<span aria-hidden="true"> ▾</span></summary><div class="more-list" role="list">' +
        list.map(function(p){ return item(p); }).join('') +
        (g.id === 'mine' ? '<a role="listitem" href="review.html#backup">' + S.esc(S.B('نسخة احتياطية', 'Backup')) + '</a>' : '') + '</div>';
      links.insertBefore(d, lang);
      menus.push(d);
    });
    // phone: the groups are headings with their links always showing, no menu inside a menu
    var phone = window.matchMedia ? window.matchMedia('(max-width:599px)') : null;
    function layout(){ menus.forEach(function(d){ d.open = !!(phone && phone.matches); }); }
    layout();
    if(phone){
      if(phone.addEventListener) phone.addEventListener('change', layout);
      else if(phone.addListener) phone.addListener(layout);
    }
    menus.forEach(function(d){
      var sum = d.querySelector('summary');
      sum.addEventListener('click', function(e){ if(phone && phone.matches) e.preventDefault(); });
      d.addEventListener('keydown', function(e){
        if(e.key === 'Escape' && d.open && !(phone && phone.matches)){ d.open = false; sum.focus(); }
      });
      // one menu open at a time, kept inside the screen
      d.addEventListener('toggle', function(){
        var list = d.querySelector('.more-list');
        list.style.transform = '';
        if(!d.open || (phone && phone.matches)) return;
        menus.forEach(function(o){ if(o !== d) o.open = false; });
        var r = list.getBoundingClientRect(), w = document.documentElement.clientWidth, dx = 0;
        if(r.right > w - 8) dx = w - 8 - r.right;
        if(r.left + dx < 8) dx = 8 - r.left;
        if(dx) list.style.transform = 'translateX(' + Math.round(dx) + 'px)';
      });
    });
    document.addEventListener('click', function(e){
      if(phone && phone.matches) return;
      menus.forEach(function(d){ if(d.open && !d.contains(e.target)) d.open = false; });
    });
    var sb = document.createElement('button');
    sb.type = 'button';
    sb.className = 'search-btn';
    sb.setAttribute('aria-label', S.B('ابحث في الموقع كله', 'Search the whole site'));
    sb.title = S.B('ابحث في الموقع كله (Ctrl+K)', 'Search the whole site (Ctrl+K)');
    sb.innerHTML = SEARCH_ICON + '<span class="search-lbl">' + S.B('ابحث', 'Search') + '</span><kbd dir="ltr">Ctrl K</kbd>';
    sb.addEventListener('click', openSearch);
    links.insertBefore(sb, links.firstChild);
    // phone: one row (name, search, ☰) and the rest of the menu folds under ☰
    var bar = links.parentNode;
    if(bar.querySelector('.nav-toggle')) return;
    if(!links.id) links.id = 'siteLinks';
    var ms = document.createElement('button');
    ms.type = 'button'; ms.className = 'search-mini';
    ms.setAttribute('aria-label', S.B('ابحث في الموقع كله', 'Search the whole site'));
    ms.innerHTML = SEARCH_ICON;
    ms.addEventListener('click', openSearch);
    var nt = document.createElement('button');
    nt.type = 'button'; nt.className = 'nav-toggle';
    nt.setAttribute('aria-controls', links.id); nt.setAttribute('aria-expanded', 'false');
    nt.setAttribute('aria-label', S.B('القائمة', 'Menu'));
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
    function link(p){
      return '<a data-page="' + p.href + '"' + (p.href === here ? ' aria-current="page"' : '') + '>' + S.esc(S.L(p.title)) + '</a>';
    }
    var home = PAGES.filter(function(p){ return p.group == null; }).map(link).join('');
    f.innerHTML = GROUPS.map(function(g){
      var html = PAGES.filter(function(p){ return p.group === g.id; }).map(link).join('');
      if(g.id === 'mine') html += '<a href="review.html#backup">' + S.esc(S.B('نسخة احتياطية', 'Backup')) + '</a>';
      if(g.id === 'journeys') html = home + html;
      if(g.id === 'about') html += '<a href="https://github.com/micro4tricks-ai/learn-n8n-english" target="_blank" rel="noopener">' + S.B('الكود على GitHub ↗', 'Code on GitHub ↗') + '</a>';
      return html ? '<div class="foot-group"><b>' + S.esc(S.L(g.title)) + '</b>' + html + '</div>' : '';
    }).join('');
    f.querySelectorAll('[data-page]').forEach(function(a){ a.href = a.getAttribute('data-page'); });
  }
  // «Install as an app» sits in the settings menu (ui.js builds it) and shows only when the browser offers it
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    installEvt = e;
    var b = document.querySelector('.set-install'); if(b) b.hidden = false;
  });
  S.install = function(btn){
    if(!installEvt) return;
    installEvt.prompt();
    installEvt = null; if(btn) btn.hidden = true;
  };
  S.canInstall = function(){ return !!installEvt; };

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

  // ---------- a track page's pointer to a view that covers all four journeys (errors.html, library.html) ----------
  // An older link to the track page (#errors?q=…) keeps its words: the pointer passes them on.
  var VIEWS = { errors: ['رسائل الأخطاء وحلولها', 'Error messages and fixes'], library: ['مكتبة المصادر', 'The resource library'] };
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
    return '<details class="talk" data-term="' + S.esc(term) + '"><summary>' + S.esc(S.B('النقاش والأسئلة', 'Discussion and questions')) + (title ? ': ' + S.esc(title) : '') + '</summary>' +
      '<p class="sub-note">' + S.esc(S.B('اسأل أو شارك حلّك أو أبلغ عن خطأ. التعليقات بحساب GitHub، وتُحفظ كـ Discussions في مستودع الموقع.', 'Ask, share your solution or report a mistake. Comments use a GitHub account and are kept as Discussions in the site repository.')) + '</p><div class="talk-box"></div></details>';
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
    if(sc) sc.onerror = function(){ box.innerHTML = '<p class="sub-note">' + S.esc(S.B('تعذّر تحميل النقاش. تأكد من الاتصال بالإنترنت.', 'Could not load the discussion. Check your connection.')) + '</p>'; d._loaded = false; };
  }, true);
  function analytics(){
    if(!CFG.goatcounter || /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:') return;
    var s = document.createElement('script');
    s.async = true;
    s.setAttribute('data-goatcounter', 'https://' + CFG.goatcounter + '.goatcounter.com/count');
    s.src = 'assets/js/vendor/goatcounter.js';   // self-hosted copy of gc.zgo.at/count.js (ISC)
    document.head.appendChild(s);
  }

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
