/* The base of the site shell, loaded on every page right after the page data and before the page app: the frame
 * guard and the helpers everything uses (bilingual text, escaping, a small markdown, copy, script loading, deep
 * link parameters, events, file download). The rest of the shell, loaded right after it in this order:
 * store.js, backup.js, speech.js, search.js, tools.js, shell.js. */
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
      fa.textContent = LANG === 'en' ? 'Open Developer Journey in its own tab ↗' : 'افتح «رحلة المبرمج» في صفحة مستقلة ↗';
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
  // in an Arabic page: does the text before place i end in Arabic (or is there no letter yet)? Then what follows needs its own direction
  function afterArabic(s, i){
    if(LANG === 'en') return false;
    var m = s.slice(0, i).replace(/&#?\w+;/g, '').match(/[A-Za-z\u0621-\u064A](?=[^A-Za-z\u0621-\u064A]*$)/);
    return !m || !/[A-Za-z]/.test(m[0]);
  }
  // a date (2026-04-03) or a size (800×600) after Arabic words would be shown back to front, so it gets its own direction; s is escaped text
  // a full English sentence after Arabic words (مثال: I checked it.) gets its own direction too, so its full stop stays at its end and a blank ___ stays in its place
  function sentences(s){
    if(LANG === 'en' || !/[\u0621-\u064A]/.test(s.replace(/\([^)]*\)/g, ''))) return s;
    return s.replace(/(^|[:؟.!?»✓✗،](?:\*\*)? )((?:\*\*)?(?:[A-Z]|_{2,})[^\u0600-\u06FF\n|<>\[\]✓✗]*(?:[.?!…]|_{2,})(?:\*\*|&quot;)?)(?=\s*(?:$|[\u0600-\u06FF(\n✓✗]|[→←]\s*[\u0600-\u06FF]))/g, function(m, before, x){
      return /\s/.test(x) && x.split('**').length % 2 ? before + '<bdi dir="ltr">' + x + '</bdi>' : m;
    });
  }
  S.dates = function(s){
    s = sentences(s);
    return s.replace(/(^|[^\w\/=.\-])(\d{4}-\d{2}(?:-\d{2})?|\d+×\d+)(?![\w\-])/g, function(m, before, x, i){
      return afterArabic(s, i) ? before + '<bdi dir="ltr">' + x + '</bdi>' : m;
    });
  };
  // inline: `code`, **bold**, [text](https://link)
  function inline(s){
    // bold and links only outside code, so `2 ** 3` stays as written
    var code = [];
    return S.dates(S.esc(s).replace(/`([^`]+)`/g, function(_, c){ return '\u0002' + (code.push(c) - 1) + '\u0003'; }))
      .replace(/\*\*([^*]+)\*\*/g, function(_, t, i, all){ return (afterArabic(all.replace(/<[^>]*>/g, function(x){ return x.replace(/./g, ' '); }), i) && /^(-[a-z]+|\d[^\u0621-\u064A]*[a-z][^\u0621-\u064A]*)$/i.test(t) ? '<b dir="ltr">' : '<b>') + t + '</b>'; })
      .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\u0002(\d+)\u0003/g, function(_, i){ return '<code>' + code[i] + '</code>'; });
  }
  S.inline = function(x){ return inline(S.L(x)); };
  // one line of a table: | a | b | → [a, b]; a pipe inside a cell is written \|
  function cells(l){ return l.trim().slice(1, -1).replace(/\\\|/g, '\u0001').split('|').map(function(c){ return inline(c.replace(/\u0001/g, '|').trim()); }); }
  // English text inside an Arabic page (Arabic only in brackets) reads from the left, so its full stop, question mark or minus sign stays in place.
  // s is the text as written, html is how it is shown
  S.ltr = function(s, html){
    var t = String(s == null ? '' : s).replace(/`[^`]*`|\([^)]*\)/g, '');
    return LANG !== 'en' && /[A-Za-z\d<>=]/.test(t) && !/[\u0621-\u064A]/.test(t) ? '<bdi dir="ltr">' + html + '</bdi>' : html;
  };
  function line(l){ return S.ltr(l, inline(l)); }
  function lineKind(l){ return /^- /.test(l) ? 'ul' : /^\d+\. /.test(l) ? 'ol' : /^\|.*\|\s*$/.test(l) ? 'table' : 'p'; }
  // blocks: paragraphs (blank line), "- " lists, "1. " lists, | tables |, ``` code ``` blocks; a list or a table may follow a line of text directly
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
        var runs = [];
        b.split('\n').forEach(function(l){
          var k = lineKind(l), last = runs[runs.length - 1];
          if(last && last.k === k) last.lines.push(l); else runs.push({ k: k, lines: [l] });
        });
        runs.forEach(function(r){
          var ls = r.lines, start = parseInt(ls[0], 10);
          if(r.k === 'ul') out.push('<ul>' + ls.map(function(l){ return '<li>' + line(l.slice(2)) + '</li>'; }).join('') + '</ul>');
          else if(r.k === 'ol') out.push('<ol' + (start > 1 ? ' start="' + start + '"' : '') + '>' + ls.map(function(l){ return '<li>' + line(l.replace(/^\d+\. /, '')) + '</li>'; }).join('') + '</ol>');
          else if(r.k === 'table' && ls.length > 1 && /^\|[\s:|-]+\|\s*$/.test(ls[1])){
            var row = function(l, tag){ return '<tr>' + cells(l).map(function(c){ return '<' + tag + ' dir="auto">' + c + '</' + tag + '>'; }).join('') + '</tr>'; };
            out.push('<div class="sql-wrap"><table class="num-table">' + row(ls[0], 'th') + ls.slice(2).map(function(l){ return row(l, 'td'); }).join('') + '</table></div>');
          }
          else out.push('<p>' + ls.map(line).join('<br>') + '</p>');
        });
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

  function emit(name, detail){ try{ document.dispatchEvent(new CustomEvent(name, { detail: detail })); }catch(e){} }
  S.emit = emit;

  // a question or option with code on several lines: the sentence first, the code in its own left-to-right block
  S.codeText = function(s, inline){
    var fence = /^([^\n]+)\n+```\w*\n([\s\S]*?)\n```\s*$/.exec(s);   // written like a lesson: the sentence, then ``` around the code
    if(fence) return S.ltr(fence[1], inline(fence[1])) + '<code class="q-code" dir="ltr">' + S.esc(fence[2]) + '</code>';
    var lines = String(s == null ? '' : s).split('\n');
    if(lines.length < 2) return S.ltr(lines[0], inline(lines[0]));
    var f = lines[0];
    var prose = /[؀-ۿ]/.test(f) && !/["'=(#]\s*$/.test(f) || /^(What|Which|Fill|Complete|How|Why|Given|This|These|After|Before|Read|Look)\s+\w+\s+\w+/.test(f) || /[A-Za-z] [A-Za-z].*\?\s*$/.test(f);
    var head = prose ? S.ltr(f, inline(lines.shift())) : '';
    return head + '<code class="q-code" dir="ltr">' + S.esc(lines.join('\n')) + '</code>';
  };
  // ---------- deep links: #section?q=… ----------
  // a broken %-escape in a shared link must not stop the page
  function dec(s){ try{ return decodeURIComponent(s); }catch(e){ return s; } }
  S.hashParams = function(){
    var h = location.hash.slice(1), i = h.indexOf('?'), p = {};
    if(i !== -1) h.slice(i + 1).split('&').forEach(function(kv){ var x = kv.split('='), k = dec(x[0]); if(k && k !== '__proto__') p[k] = dec((x[1] || '').replace(/\+/g, ' ')); });
    return { id: i === -1 ? h : h.slice(0, i), p: p };
  };
  function download(name, text, type){
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type || 'text/plain' }));
    a.download = name;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 4000);
    return Promise.resolve(true);
  }
  S.download = download;

  // ---------- the page list (content/pages.js) and this page ----------
  var PAGES = window.SITE_PAGES || [];
  var here = (location.pathname.split('/').pop() || 'index.html').replace(/^$/, 'index.html');
  if(!/\.html$/.test(here)) here = 'index.html';
  S.pages = PAGES;
  S.here = here;
  S.pageAttrs = function(href){ return 'href="' + S.esc(href) + '"'; };
  S.page = PAGES.filter(function(p){ return p.href === here; })[0] || null;
})();
