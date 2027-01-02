/* Section types for the code journeys, python.html and js.html (`track` on the section says which):
 *   journey   — the 48-week journey (journey.js), with «Run» on the examples: Python through pyrun.js,
 *               HTML and JavaScript in the sandboxed frame (sandbox.js), TypeScript after its check (tsrun.js), tests in the style of Vitest (vtrun.js)
 *   pyterms   — the words of the journey weeks (content/<track>/terms.js) by month, with search */
(function(){
  var S = window.SITE, X = window.SECTIONS, B = S.B, L = S.L, esc = S.esc;

  function stats(){
    var box = document.getElementById('pageStats');
    if(!box || !window.JOURNEY || !JOURNEY.track()) return;
    var st = JOURNEY.stats();
    box.innerHTML = '<div class="streak-card"><div class="num">' + S.streak() + '</div><div class="lbl">' + esc(B('يوم متتالي 🔥', 'day streak 🔥')) + '</div></div>' +
      '<div class="streak-card"><div class="num alt">' + st.pct + '%</div><div class="lbl">' + esc(B('الرحلة', 'Journey')) + '</div></div>' +
      '<div class="streak-card"><div class="num">' + st.weeks + '/' + (st.totalWeeks || 48) + '</div><div class="lbl">' + esc(B('أسابيع اجتزتها', 'weeks passed')) + '</div></div>';
  }

  // HTML/CSS/JavaScript examples run in a sandboxed frame (scripts allowed, no access to this page or its storage);
  // console.log and errors come back by postMessage and show under the code like Python's output.
  var frameSeq = 0;
  function runWeb(code, out, btn, kind, html){
    var id = 'jr' + (++frameSeq) + '_' + Date.now(), logs = [];
    // a fresh frame for every run, showing run.html#page (sandbox.js): no origin of its own, so no access to this site
    var old = out.nextElementSibling && out.nextElementSibling.classList.contains('run-frame') ? out.nextElementSibling : null;
    var frame = document.createElement('iframe');
    frame.className = 'run-frame'; frame.title = B('معاينة المثال', 'Example preview');
    if(old) old.replaceWith(frame); else out.parentNode.insertBefore(frame, out.nextSibling);
    // the same console as the drills (journey.js). An error names the learner's own line: Chrome counts the lines of each written
    // script from 1, other browsers count from the top of the document, so a probe just before the code notes what its first line is called
    var hook = '<script>(function(){var ID=' + JSON.stringify(id) + ',HTML=' + (kind === 'html') + ';\n' + JOURNEY.exercise.consoleSource() +
      'function s(t,a){try{parent.postMessage({jr:ID,t:t,a:a},"*");}catch(e){}}var c=makeConsole(s);for(var k in c)console[k]=c[k];' +
      'window.onerror=function(m,u,l){var n=l-window.__first+1;s("err",String(m).replace(/Failed to execute .write. on .Document.: /,"")+(n>0?" (line "+n+(HTML&&window.__first===1?" of the script":"")+")":""));};' +
      'window.addEventListener("unhandledrejection",function(e){s("err",String(e.reason));});})();<\/script>' +
      '<script>window.__first=+(/:(\\d+):\\d+/.exec(new Error("").stack)||[0,1])[1]<\/script>';
    // the hook goes after the doctype: anything before it would put the page in the old «quirks» mode, where CSS measures differently
    var own = (/^\s*<!doctype[^>]*>/i.exec(code) || [''])[0], dt = own || '<!doctype html>';
    var doc = kind === 'html' ? dt + hook + code.slice(own.length)
      : '<!doctype html><meta charset="utf-8"><body style="font-family:system-ui;margin:12px">' + (html || '') + '</body>' + hook + '<script>' + code.replace(/<\/script/gi, '<\\/script') + '\n<\/script>';
    function onMsg(e){
      var d = e.data;
      if(!d || d.jr !== id || e.source !== frame.contentWindow) return;   // only this example's own frame
      logs.push((d.t === 'err' ? '✗ ' : d.t === 'warn' ? '⚠ ' : '') + d.a);
      out.hidden = false;
      out.textContent = logs.join('\n');
      if(d.t === 'err') out.classList.add('bad');
    }
    window.addEventListener('message', onMsg);
    setTimeout(function(){ window.removeEventListener('message', onMsg); }, 60000);
    out.className = 'run-out ok';
    out.textContent = kind === 'html' ? B('المعاينة تحت ↓', 'Preview below ↓') : B('(لا يوجد console.log بعد)', '(no console.log yet)');
    out.hidden = kind === 'html';
    frame.hidden = kind === 'js' && !html;
    window.SANDBOX.page(frame, doc);
    if(btn && btn.blur) btn.blur();
  }

  // images the example saved (a chart, a resized photo) are shown under its output
  function showImages(out, images){
    var box = out.nextElementSibling && out.nextElementSibling.classList.contains('run-images') ? out.nextElementSibling : null;
    if(box){ box.querySelectorAll('img').forEach(function(i){ URL.revokeObjectURL(i.src); }); box.remove(); }
    if(!images || !images.length) return;
    box = document.createElement('div');
    box.className = 'run-images';
    images.forEach(function(im){
      var fig = document.createElement('figure'), img = document.createElement('img'), cap = document.createElement('figcaption');
      img.src = URL.createObjectURL(new Blob([im.data], { type: im.type }));
      img.alt = im.name;
      cap.textContent = im.name;
      fig.append(img, cap);
      box.append(fig);
    });
    out.parentNode.insertBefore(box, out.nextSibling);
  }

  // the output of a run: what was printed, then the error (if any) in red
  function runCode(code, out, btn, stdin, kind, html, opts){
    if(kind === 'html' || kind === 'js') return runWeb(code, out, btn, kind, html);
    out.hidden = false;
    out.className = 'run-out';
    out.textContent = B('يجري التشغيل…', 'Running…');
    btn.disabled = true;
    if(kind === 'ts'){
      JOURNEY.runTs(code, opts ? JSON.parse(opts) : null, function(msg){ out.textContent = msg; }).then(function(r){ out.textContent = r.out; out.classList.add(r.ok ? 'ok' : 'bad'); },
        function(){ out.textContent = B('تعذّر تحميل TypeScript. تأكد من الاتصال بالإنترنت وجرّب مرة أخرى.', 'Could not load TypeScript. Check your connection and try again.'); out.classList.add('bad'); })
        .then(function(){ btn.disabled = false; });
      return;
    }
    if(kind === 'test'){
      JOURNEY.runTests(code).then(function(r){ out.textContent = (r.out || '') + (r.error ? (r.out ? '\n' : '') + r.error : ''); out.classList.add(r.ok ? 'ok' : 'bad'); }, function(){ out.textContent = B('تعذّر تشغيل الاختبارات. تأكد من الاتصال وجرّب مرة أخرى.', 'Could not run the tests. Check your connection and try again.'); out.classList.add('bad'); })
        .then(function(){ btn.disabled = false; });
      return;
    }
    window.PYRUN.run(code, function(msg){ out.textContent = msg; }, stdin).then(function(r){
      btn.disabled = false;
      var text = (r.out || '').replace(/\n+$/, '');
      showImages(out, r.images);
      if(r.ok){ out.textContent = text || B('(تم التشغيل دون أي مخرجات)', '(ran without printing anything)'); out.classList.add('ok'); return; }
      out.textContent = (text ? text + '\n' : '') + r.error;
      out.classList.add('bad');
    });
  }

  X.type('journey', function(el, sec){
    el.innerHTML = (sec.intro ? '<div class="sprint-intro">' + S.md(sec.intro) + '<div class="rhythm" aria-label="' + esc(B('تقسيم اليوم', 'How a day is split')) + '">' +
      (sec.rhythm || []).map(function(r){ return '<span>' + esc(L(r)) + '</span>'; }).join('') + '</div></div>' : '') + '<div class="py-journey"></div>';
    var track = sec.track || 'python';
    JOURNEY.mount({
      track: track, el: el.querySelector('.py-journey'), storeKey: 'journey_' + track + '_v1',
      copy: S.copy, runCode: runCode,
      onActivity: function(){ S.touch(); stats(); },
      onChange: stats, onExternal: stats
    });
    stats();
  });

  X.type('pyterms', function(el, sec){
    var track = sec.track || 'python', all = [], month = 0, q = '';
    el.innerHTML = '<div class="lib-tools"><label class="lib-search"><span>' + esc(B('ابحث في المصطلحات:', 'Search the terms:')) + '</span>' +
      '<input type="search" autocomplete="off" placeholder="' + esc(sec.placeholder || 'list, dict, request, selector…') + '"></label><span class="lib-count" aria-live="polite"></span></div>' +
      '<div class="cat-tabs"></div><div class="vocab-grid"></div>' +
      '<p class="sub-note">' + S.inline(sec.reviewNote || B('تدخل كل هذه المصطلحات في مراجعتك اليومية في [صفحة المراجعة](review.html) (فعّل «مصطلحات بايثون»).', 'All of these terms join your daily review on [the review page](review.html) (turn on «Python terms»).')) + '</p>';
    var input = el.querySelector('input'), tabs = el.querySelector('.cat-tabs'), grid = el.querySelector('.vocab-grid'), count = el.querySelector('.lib-count');
    var months = (JOURNEY.outlines[track] || {}).months || [];
    function paint(){
      tabs.innerHTML = [[0, B('الكل', 'All')]].concat(months.map(function(m){ return [m.n, B('الشهر ', 'Month ') + m.n + ': ' + L(m.title)]; })).map(function(t){
        return '<button type="button" class="cat-tab' + (t[0] === month ? ' active' : '') + '" data-m="' + t[0] + '">' + esc(t[1]) + '</button>';
      }).join('');
      var ql = q.toLowerCase();
      var list = all.filter(function(v){
        if(month && Math.ceil(v.w / 4) !== month) return false;
        return !ql || [v.t, L(v.m), L(v.ex)].join(' ').toLowerCase().indexOf(ql) !== -1;
      });
      count.textContent = B(list.length + ' من ' + all.length, list.length + ' of ' + all.length);
      grid.innerHTML = list.length ? list.map(function(v){
        // `code` in a meaning shows as code; the example is code too (some are Arabic text samples)
        var mean = esc(L(v.m)).replace(/`([^`]+)`/g, '<code>$1</code>');
        return '<div class="vocab-card"><div><div class="term" dir="ltr">' + esc(v.t) + '</div><div class="mean">' + mean + '</div>' +
          (v.ex ? '<div class="tex" dir="ltr"><code>' + esc(L(v.ex)) + '</code></div>' : '') +'<div class="sub-note"><a href="#journey?w=' + v.w + '">' + esc(B('الأسبوع ', 'Week ') + v.w) + '</a></div></div></div>';
      }).join('') : '<p class="sub-note">' + esc(B('لا توجد نتائج.', 'No results.')) + '</p>';
    }
    input.addEventListener('input', function(){ q = input.value.trim(); paint(); });
    tabs.addEventListener('click', function(e){ var b = e.target.closest('[data-m]'); if(!b) return; month = Number(b.dataset.m); paint(); });
    // the words file (300 KB) loads the first time this section opens
    count.textContent = B('يجري التحميل…', 'Loading…');
    var have = function(){ return (window.JOURNEY_TERMS || {})[track]; };
    (have() ? Promise.resolve() : S.loadScript('content/' + track + '/terms.js' + (S.version ? '?v=' + S.version : ''))).then(function(){
      all = (have() || []).slice(); paint();
    }, function(){ count.textContent = B('تعذّر تحميل المصطلحات. تأكد من الاتصال بالإنترنت.', 'Could not load the terms. Check your connection.'); });
  });
})();
