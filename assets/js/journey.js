/* Journey engine: the 12-month (48-week) plan shared by the n8n, English, Python and JavaScript pages.
 * Months 1–3 are the intensive start (3 hours a day), then 2 hours a day up to expert level.
 * Week content lives in content/<track>/weeks/wNN.js and calls JOURNEY.week({...}).
 * Content strings are {ar, en} and are read through L(); UI strings use T(). */
(function(){
  var J = window.JOURNEY = window.JOURNEY || {};
  J.weeks = { english: {}, n8n: {}, python: {}, js: {} };

  J.L = function(x){
    if(x == null) return '';
    if(typeof x === 'string') return x;
    return x[window.LANG] || x.ar || x.en || '';
  };

  J.week = function(w){
    (w.days || []).forEach(function(d){ d.key = 'w' + pad(w.n) + 'd' + d.d; });
    J.weeks[w.track][w.n] = w;
  };
  J.outlines = {};
  J.outline = function(o){ J.outlines[o.track] = o; };
  // the plan's length: 4 weeks a month, from the outline (48 weeks / 12 months when it isn't loaded)
  J.span = function(track){
    var o = J.outlines[track], w = o && o.weeks && o.weeks.length ? o.weeks.length : 48;
    return { weeks: w, months: Math.ceil(w / 4), days: w * 6 };
  };

  function best(attempts){
    var b = 0;
    (attempts || []).forEach(function(t){ if(t && t.total) b = Math.max(b, t.score / t.total); });
    return b;
  }
  function pad(n){ return (n < 10 ? '0' : '') + n; }

  J.rules = {
    PASS: 0.7,
    // the weekly test draws TEST_N questions from the week's bank; SKIP is the score that passes a week without studying its days
    TEST_N: 12, SKIP: 0.85, WAIT: 30 * 60 * 1000,
    // after two attempts that did not pass, the next one opens WAIT after the last
    retryAt: function(attempts, pass){
      attempts = attempts || [];
      if(attempts.length < 2 || best(attempts) >= (pass || J.rules.PASS)) return 0;
      return Math.max.apply(null, attempts.map(function(t){ return t.at || 0; })) + J.rules.WAIT;
    },
    pad: pad,
    testId: function(n){ return 'w' + pad(n) + '-test'; },
    best: best,
    weekPassed: function(attempts){ return best(attempts) >= J.rules.PASS; },
    weekUnlocked: function(track, n, progress){
      if(n === 1) return true;
      var tests = (progress && progress.tests) || {};
      return J.rules.weekPassed(tests[J.rules.testId(n - 1)]);
    },
    DAY_PASS: 0.6,
    // A study day is done when every practice task is checked and at least 60% of its quiz is right.
    quizRight: function(day, answers){
      answers = answers || {};
      return (day.quiz || []).filter(function(q, i){ return answers['q' + day.key + '_' + i] === q.a; }).length;
    },
    dayDone: function(day, done, answers){
      done = done || {};
      var ok = (day.practice || []).every(function(_, i){ return !!done['p' + day.key + '_' + i]; });
      var n = (day.quiz || []).length;
      return ok && J.rules.quizRight(day, answers) >= Math.ceil(n * J.rules.DAY_PASS);
    },
    // Exams: every month but the last has a monthly exam on its 4 weeks; the last month holds the final exam
    // on all the weeks (48 questions). `months` is the plan's length (12 by default).
    // An exam opens when every weekly test in its range is passed. Each attempt draws new questions.
    examId: function(m, months){ return m === (months || 12) ? 'final-exam' : 'm' + m + '-exam'; },
    examWeeks: function(m, months){ months = months || 12; return m === months ? [1, months * 4] : [(m - 1) * 4 + 1, m * 4]; },
    examPerWeek: function(m, months){ months = months || 12; return m === months ? Math.max(1, Math.round(48 / (months * 4))) : 5; },
    examOpen: function(m, progress, months){
      var r = J.rules.examWeeks(m, months), tests = (progress && progress.tests) || {};
      for(var n = r[0]; n <= r[1]; n++){ if(!J.rules.weekPassed(tests[J.rules.testId(n)])) return false; }
      return true;
    }
  };

  // Question pool of a week: its weekly test and every day quiz, each with a stable id.
  J.pool = function(w){
    var out = [];
    w.days.forEach(function(d){
      (d.test || []).forEach(function(q, i){ out.push({ id: 'w' + pad(w.n) + 't' + i, n: w.n, q: q }); });
      (d.quiz || []).forEach(function(q, i){ out.push({ id: 'w' + pad(w.n) + 'd' + d.d + 'q' + i, n: w.n, q: q }); });
    });
    return out;
  };
  // Deterministic pick for a seed: `per` random questions from each week of the exam's range.
  // `seen`: pool ids the learner has already met; each week gives its unseen questions first
  J.drawExam = function(track, m, seed, seen){
    var rnd = (function(a){ return function(){ a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })(seed);
    var span = J.span(track), r = J.rules.examWeeks(m, span.months), per = J.rules.examPerWeek(m, span.months), ids = [];
    for(var n = r[0]; n <= r[1]; n++){
      var w = J.weeks[track][n];
      if(!w) continue;
      var pool = J.pool(w);
      for(var i = pool.length - 1; i > 0; i--){ var j = Math.floor(rnd() * (i + 1)), x = pool[i]; pool[i] = pool[j]; pool[j] = x; }
      if(seen) pool.sort(function(a, b){ return (seen[a.id] ? 1 : 0) - (seen[b.id] ? 1 : 0); });
      pool.slice(0, per).forEach(function(p){ ids.push(p.id); });
    }
    return ids;
  };
  J.question = function(track, id){
    var m = /^w(\d\d)(?:t(\d+)|d(\d)q(\d+))$/.exec(id), w = m && J.weeks[track][Number(m[1])];
    if(!w) return null;
    if(m[2] != null){ var t = w.days[5] && w.days[5].test; return t ? t[Number(m[2])] || null : null; }
    var d = w.days[Number(m[3]) - 1];
    return d && d.quiz ? d.quiz[Number(m[4])] || null : null;
  };

  // Indexes of the questions for one attempt: ones not seen in earlier attempts come first.
  J.drawTest = function(size, attempts, seed, n){
    var rnd = (function(a){ return function(){ a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })(seed);
    var seen = {};
    (attempts || []).forEach(function(t){ (t.qs || []).forEach(function(i){ seen[i] = (seen[i] || 0) + 1; }); });
    var all = [];
    for(var i = 0; i < size; i++) all.push({ i: i, k: (seen[i] || 0) + rnd() });
    return all.sort(function(a, b){ return a.k - b.k; }).slice(0, n || J.rules.TEST_N).map(function(x){ return x.i; });
  };

  // Pool ids already answered: day quizzes, weekly tests and earlier exams.
  J.seenQuestions = function(progress){
    var seen = {};
    Object.keys((progress && progress.answers) || {}).forEach(function(k){ var x = /^qw(\d\d)d(\d)_(\d+)$/.exec(k); if(x) seen['w' + x[1] + 'd' + x[2] + 'q' + x[3]] = 1; });
    Object.keys((progress && progress.tests) || {}).forEach(function(k){
      var w = /^w(\d\d)-(?:test|skip)$/.exec(k);
      (progress.tests[k] || []).forEach(function(t){ (t.qs || []).forEach(function(q){ seen[w ? 'w' + w[1] + 't' + q : q] = 1; }); });
    });
    return seen;
  };

  // Union of two progress objects: anything done anywhere stays done, all test attempts are kept.
  J.mergeProgress = function(a, b){
    a = a || {}; b = b || {};
    var out = { done: {}, answers: {}, tests: {}, updatedAt: Math.max(a.updatedAt || 0, b.updatedAt || 0) };
    [a, b].forEach(function(p){
      Object.keys(p.done || {}).forEach(function(k){ if(p.done[k]) out.done[k] = true; });
      Object.keys(p.answers || {}).forEach(function(k){ if(out.answers[k] == null) out.answers[k] = p.answers[k]; });
      Object.keys(p.tests || {}).forEach(function(k){
        var list = out.tests[k] || (out.tests[k] = []);
        (p.tests[k] || []).forEach(function(t){
          var dup = list.some(function(x){ return x.at === t.at && x.score === t.score && x.total === t.total; });
          if(!dup) list.push(t);
        });
      });
      if(p.imported) out.imported = true;
    });
    return out;
  };


  // ================= code exercises =================
  // A week may carry `exercises` (content/<track>/exercises): code the learner writes and «تحقّق» grades.
  // check: {out: 'expected output'} or {test: 'assertions run after the learner’s code'}. A pass is saved as
  // done['exwNN_<position>']; these keys count for no unlock rule. tools/test_exercises.js uses the same functions.
  var X = J.exercise = {
    key: function(n, i){ return 'exw' + pad(n) + '_' + i; },
    // Python: the assertions follow the code, and the mark is printed only if the run got to the end
    pySource: function(code, check, mark){ return code + '\n' + (check.test || '') + '\nprint("' + mark + '")\n'; },
    pyResult: function(r, mark){
      var out = String(r.out || ''), end = out.lastIndexOf(mark);
      if(end !== -1) out = out.slice(0, end) + out.slice(end + mark.length);
      return { ok: !!r.ok && end !== -1, out: out, error: r.error || '' };
    },
    // JavaScript: runs one job {code, test, input} → {ok, out, error}. Its source is copied into a worker inside
    // the sandboxed runner frame, so it must not use anything from this file.
    // `input` (n8n Code node): the code is a function body that gets $input, $json, items and returns `result`.
    runJs: async function(job){
      var out = [], ended = false;
      function show(x){ if(typeof x === 'string') return x; try{ var s = JSON.stringify(x); return s === undefined ? String(x) : s; }catch(e){ return String(x); } }
      function canon(v){
        if(Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
        if(v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function(k){ return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
        return typeof v === 'number' ? String(v) : String(JSON.stringify(v));
      }
      function expect(got, want, label){ if(canon(got) !== canon(want)) throw new Error((label ? label + ' → ' : '') + 'expected ' + show(want) + ', got ' + show(got)); }
      function assert(value, label){ if(!value) throw new Error(label || 'assertion failed'); }
      var log = function(){ out.push(Array.prototype.map.call(arguments, show).join(' ')); };
      var con = { log: log, info: log, warn: log, error: log, debug: log, table: log };
      try{
        var AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
        var items = JSON.parse(JSON.stringify(job.input || []));
        var $input = { all: function(){ return items; }, first: function(){ return items[0]; }, last: function(){ return items[items.length - 1]; } };
        // items and $json live one scope out, so the code may declare its own `const items = …` as in n8n
        var body = job.input ? 'const items = $input.all(), $json = (items[0] || {}).json;\nconst result = await (async function(){\n' + job.code + '\n})();' : job.code;
        var fn = new AsyncFunction('console', 'expect', 'assert', '$input', '__end', body + '\n;\n' + (job.test || '') + '\n;__end();');
        await fn(con, expect, assert, $input, function(){ ended = true; });
        return { ok: ended, out: out.join('\n'), error: ended ? '' : 'The code stopped before the check (a top-level return?).' };
      }catch(e){ return { ok: false, out: out.join('\n'), error: (e && e.name ? e.name + ': ' + e.message : String(e)) }; }
    },
    norm: function(s){ return String(s == null ? '' : s).replace(/\r/g, '').split('\n').map(function(l){ return l.replace(/\s+$/, ''); }).join('\n').replace(/\n+$/, ''); },
    passed: function(check, r){ return !!r.ok && (check.out == null || X.norm(r.out) === X.norm(check.out)); }
  };

  // ================= UI (browser only) =================
  if(typeof document === 'undefined') return;

  function T(s){ return window.T ? window.T(s) : s; }
  function TF(s, v){
    return window.TF ? window.TF(s, v) : s.replace(/\{(\w+)\}/g, function(_, k){ return v && v[k] != null ? v[k] : ''; });
  }
  var L = J.L;
  function B(ar, en){ return window.LANG === 'en' ? en : ar; }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  // content text: `code` and **bold** (bold only outside code, so `2 ** 3` stays as written)
  function fmt(s){
    return String(s == null ? '' : s).split(/(`[^`]+`)/).map(function(p){
      return /^`[^`]+`$/.test(p) ? '<code>' + esc(p.slice(1, -1)) + '</code>' : esc(p).replace(/\*\*([^*\n]+?)\*\*/g, '<b>$1</b>');
    }).join('');
  }
  function qfmt(s){ return SITE.codeText(s, fmt); }
  var VERSION = (function(){
    try{ var m = (document.currentScript.src || '').match(/[?&]v=(\d+)/); return m ? m[1] : ''; }catch(e){ return ''; }
  })();

  // ---- loading week files on demand ----
  var loading = {};
  J.loadWeek = function(track, n, cb){
    if(J.weeks[track][n]) return cb(true);
    var id = track + '/' + n;
    if(loading[id]){ loading[id].push(cb); return; }
    loading[id] = [cb];
    var finished = false;
    function finish(ok){
      if(finished) return;
      finished = true;
      var cbs = loading[id]; delete loading[id];
      cbs.forEach(function(f){ f(ok && !!J.weeks[track][n]); });
    }
    var s = document.createElement('script');
    s.src = 'content/' + track + '/weeks/w' + pad(n) + '.js' + (VERSION ? '?v=' + VERSION : '');
    s.onload = function(){ finish(true); };
    s.onerror = function(){ if(s.parentNode) s.parentNode.removeChild(s); finish(false); };
    setTimeout(function(){ finish(false); }, 10000);
    document.head.appendChild(s);
  };

  // ---- state ----
  var M = null;   // the mounted journey: {track, outline, key, progress, opts, el, side, main, sum, selWeek, selDay, testSel, testResult}
  function normalize(p){
    p = p || {};
    return { done: p.done || {}, answers: p.answers || {}, tests: p.tests || {}, updatedAt: p.updatedAt || 0, imported: !!p.imported };
  }
  function storeLocal(){ var v = JSON.stringify(M.progress); if(window.SITE && SITE.write) SITE.write(M.key, v); else try{ localStorage.setItem(M.key, v); }catch(e){} }
  function save(){
    M.progress.updatedAt = Date.now();
    storeLocal();
    if(M.opts.onActivity) M.opts.onActivity();
    if(M.opts.onChange) M.opts.onChange(M.progress);
    emit('journey:change', { track: M.track, progress: M.progress });
  }
  // Other scripts (the account sync) listen for these instead of being wired into every page.
  function emit(name, detail){
    try{ document.dispatchEvent(new CustomEvent(name, { detail: detail })); }catch(e){}
  }
  // The old 7-day intensive week used keys d<day>_<i> (practice), d<day>_ch (challenge) and q<day>_<i> (quiz).
  // Its days 1-5 are week 1 now, so finished work carries over.
  function importLegacy(p, legacyKey){
    if(p.imported || !legacyKey) return;
    p.imported = true;
    var old = null;
    try{ old = JSON.parse(localStorage.getItem(legacyKey)); }catch(e){}
    if(!old) return;
    Object.keys(old.sprint || {}).forEach(function(k){
      if(!old.sprint[k]) return;
      var m = k.match(/^d([1-5])_(\d+|ch)$/);
      if(!m) return;
      if(m[2] === 'ch') p.done['chw01d' + m[1]] = true;
      else p.done['pw01d' + m[1] + '_' + m[2]] = true;
    });
    Object.keys(old.quiz || {}).forEach(function(k){
      var m = k.match(/^q([1-5])_([0-2])$/);
      if(m) p.answers['qw01d' + m[1] + '_' + m[2]] = old.quiz[k];
    });
  }

  // ---- rules applied to the mounted track ----
  function weekObj(n){ return J.weeks[M.track][n]; }
  function N(){ return M.span.weeks; }        // weeks in the plan
  function LAST(){ return M.span.months; }    // the month of the final exam
  function isReady(n){ return (M.outline.ready || []).indexOf(n) !== -1; }
  function weekOpen(n){ return J.rules.weekUnlocked(M.track, n, M.progress); }
  function attempts(n){ return M.progress.tests[J.rules.testId(n)] || []; }
  function weekPassed(n){ return J.rules.weekPassed(attempts(n)); }
  function studyDone(day){ return J.rules.dayDone(day, M.progress.done, M.progress.answers); }
  // a passed week stays open whole (its weekly test proves the days), so a learner can go back to any day
  function dayOpen(w, d){ return weekOpen(w.n) && (d === 1 || weekPassed(w.n) || studyDone(w.days[d - 2])); }
  function dayStat(w, day){
    if(day.d === 6){
      return { done: weekPassed(w.n), pct: Math.round(J.rules.best(attempts(w.n)) * 100) };
    }
    var pt = (day.practice || []).length, qt = (day.quiz || []).length;
    var p = (day.practice || []).filter(function(_, i){ return M.progress.done['p' + day.key + '_' + i]; }).length;
    var q = J.rules.quizRight(day, M.progress.answers);
    return { done: studyDone(day), pct: pt + qt ? Math.round((p + q) / (pt + qt) * 100) : 0, p: p, pt: pt, q: q, qt: qt };
  }
  // a deep link (#journey?w=5&d=2) asks for a day; it opens only if it is unlocked
  function pickDay(w){
    var d = M.wantDay; M.wantDay = 0;
    return d && d >= 1 && d <= 6 && dayOpen(w, d) ? d : firstOpenDay(w);
  }
  function firstOpenDay(w){
    for(var i = 0; i < w.days.length; i++){ if(!dayStat(w, w.days[i]).done) return w.days[i].d; }
    return 6;
  }
  function currentWeek(){
    for(var n = 1; n <= N(); n++){ if(!weekPassed(n)) return n; }
    return N();
  }
  J.stats = function(){
    if(!M) return { weeks: 0, days: 0, pct: 0 };
    var weeks = 0, days = 0;
    for(var n = 1; n <= N(); n++){
      if(weekPassed(n)){ weeks++; days += 6; continue; }
      var w = weekObj(n);
      if(w) w.days.slice(0, 5).forEach(function(d){ if(studyDone(d)) days++; });
    }
    var exams = 0;
    for(var m = 1; m <= LAST(); m++){ if(examPassed(m)) exams++; }
    return { weeks: weeks, days: days, exams: exams, pct: Math.round(days / M.span.days * 100), totalWeeks: N(), totalDays: M.span.days };
  };
  function examAttempts(m){ return M.progress.tests[J.rules.examId(m, LAST())] || []; }
  function examPassed(m){ return J.rules.weekPassed(examAttempts(m)); }
  function examOpen(m){ return J.rules.examOpen(m, M.progress, LAST()); }

  // ---- rendering ----
  function renderSum(){
    var s = J.stats();
    M.sum.textContent = TF('اجتزت {w} من {tw} أسبوع · أتممت {d} من {td} يوم', { w: s.weeks, tw: N(), d: s.days, td: M.span.days });
  }
  function renderSide(){
    var o = M.outline, h = '';
    o.months.forEach(function(m){
      h += '<div class="jr-month"><div class="jr-mh"><b>' + TF('الشهر {n}', { n: m.n }) + '</b> ' + esc(L(m.title)) +
        ' <span class="jr-lvl">' + esc(L(m.level)) + '</span></div><div class="jr-weeks">';
      for(var n = (m.n - 1) * 4 + 1; n <= m.n * 4; n++){
        var open = weekOpen(n), passed = weekPassed(n), ready = isReady(n);
        var icon = passed ? ' ✓' : !open ? ' 🔒' : !ready ? ' ⏳' : '';
        h += '<button type="button" class="jr-week' + (n === M.selWeek ? ' sel' : '') + (passed ? ' done' : '') + (open ? '' : ' locked') + (ready ? '' : ' soon') + '" data-week="' + n + '"' +
          (n === M.selWeek ? ' aria-current="true"' : '') + '><span class="jr-wn">' + TF('الأسبوع {n}', { n: n }) + icon + '</span><span class="jr-wt">' + esc(L(o.weeks[n - 1])) + '</span></button>';
      }
      var eo = examOpen(m.n), ep = examPassed(m.n), eb = examAttempts(m.n).length ? Math.round(J.rules.best(examAttempts(m.n)) * 100) + '%' : '';
      h += '</div><button type="button" class="jr-exam' + (M.selExam === m.n ? ' sel' : '') + (ep ? ' done' : '') + (eo ? '' : ' locked') + '" data-exam="' + m.n + '"' +
        (M.selExam === m.n ? ' aria-current="true"' : '') + '>' + (m.n === LAST() ? '🎓 ' + T('الامتحان النهائي') : '📝 ' + TF('امتحان الشهر {n}', { n: m.n })) +
        ' <span>' + (ep ? '✓ ' + eb : eo ? eb : '🔒') + '</span></button></div>';
    });
    M.side.innerHTML = h;
  }
  function weekHead(n, extra){
    return '<div class="jr-whead"><div class="jr-eyebrow mono">' + TF('الشهر {m} · الأسبوع {n} من {t}', { m: Math.ceil(n / 4), n: n, t: N() }) + '</div>' +
      '<h3>' + esc(L(M.outline.weeks[n - 1])) + '</h3>' + (extra || '') + '</div>';
  }
  var TRACK_NAME = { n8n: { ar: 'أتمتة n8n', en: 'n8n automation' }, english: { ar: 'الإنجليزية للمبرمجين', en: 'English for developers' }, python: { ar: 'بايثون للأتمتة والويب', en: 'Python for automation and the web' }, js: { ar: 'جافاسكريبت والويب للأتمتة', en: 'JavaScript and the web for automation' } };
  function examHead(m){
    var r = J.rules.examWeeks(m, LAST());
    return '<div class="jr-whead"><div class="jr-eyebrow mono">' + (m === LAST() ? TF('الامتحان النهائي · الأسابيع 1–{t}', { t: N() })
      : TF('امتحان الشهر {m} · الأسابيع {a}–{b}', { m: m, a: r[0], b: r[1] })) + '</div>' +
      '<h3>' + (m === LAST() ? T('الامتحان النهائي') : esc(L(M.outline.months[m - 1].title))) + '</h3></div>';
  }
  // Loads every week of the exam's range, then draws the questions (a fresh seed for each attempt).
  function renderExam(){
    var m = M.selExam, r = J.rules.examWeeks(m, LAST()), E = M.exam;
    if(!examOpen(m)){
      M.main.innerHTML = examHead(m) + '<p class="lock-note">' + TF('يُفتح هذا الامتحان عندما تجتاز اختبارات الأسابيع {a}–{b} كلها 🔒', { a: r[0], b: r[1] }) + '</p>';
      return;
    }
    var missing = [];
    for(var n = r[0]; n <= r[1]; n++){ if(!weekObj(n)) missing.push(n); }
    if(missing.length){
      M.main.innerHTML = examHead(m) + '<p class="sub-note" aria-live="polite">' + T('يجري تحميل أسئلة الامتحان…') + '</p>';
      var left = missing.length, failed = false;
      missing.forEach(function(k){
        J.loadWeek(M.track, k, function(ok){
          if(!ok) failed = true;
          if(--left || !M || M.selExam !== m) return;
          if(failed){
            M.main.innerHTML = examHead(m) + '<p class="lock-note">' + T('تعذّر تحميل هذه الأسابيع. تأكد من الاتصال بالإنترنت وجرّب مرة أخرى.') + '</p>' +
              '<button type="button" class="link-btn" data-jretry>' + T('إعادة المحاولة') + '</button>';
            return;
          }
          renderExam();
        });
      });
      return;
    }
    if(!E || E.m !== m) E = M.exam = { m: m, qs: J.drawExam(M.track, m, Date.now() % 2147483647, J.seenQuestions(M.progress)), sel: {}, result: null };
    var list = examAttempts(m), best = J.rules.best(list), res = E.result, qs = E.qs;
    var h = examHead(m) + '<p class="sub-note">' + TF('{n} سؤالاً مختاراً من اختبارات الأسابيع {a}–{b} وتمارينها. تحتاج إلى 70% أو أكثر. كل محاولة تأتي بأسئلة مختلفة، وتُحتسب أفضل درجة.', { n: qs.length, a: r[0], b: r[1] }) + '</p>';
    if(list.length) h += '<p class="jr-attempts">' + TF('محاولاتك: {c} · أحسن درجة: {b}%', { c: list.length, b: Math.round(best * 100) }) + (examPassed(m) ? ' ✓' : '') + '</p>';
    qs.forEach(function(id, i){
      var q = J.question(M.track, id), wk = '<div class="jr-from mono">' + TF('من الأسبوع {n}', { n: Number(id.slice(1, 3)) }) + '</div>';
      if(!q) return;
      if(res){ h += quizCard(q, i, 'e' + i, res.answers[i], 'je', id).replace('<div class="q-card">', '<div class="q-card">' + wk); return; }
      h += '<div class="q-card">' + wk + '<div class="qn">Q' + (i + 1) + '</div><div class="qq">' + qfmt(L(q.q)) + '</div><div class="q-opts">' +
        optOrder(q, id).map(function(oi){ var o = q.o[oi];
          var on = E.sel[i] === oi;
          return '<button type="button" class="q-opt' + (on ? ' picked' : '') + '" data-je="' + i + '" data-o="' + oi + '" aria-pressed="' + on + '">' + qfmt(L(o)) + '</button>';
        }).join('') + '</div></div>';
    });
    if(res){
      var ok = res.score / res.total >= J.rules.PASS;
      h += '<div class="jr-result ' + (ok ? 'pass' : 'fail') + '" role="status"><b>' + TF('درجتك: {s} من {t} ({p}%)', { s: res.score, t: res.total, p: Math.round(res.score / res.total * 100) }) + '</b> ' +
        (ok ? (m === LAST() ? T('نجحت في الامتحان النهائي 🎓 أتممت الرحلة كلها.') : T('نجحت في امتحان الشهر 🎉')) : T('ما زالت أقل من 70%. راجع الأسابيع التي جاءت منها الأسئلة الخاطئة، ثم جرّب مرة أخرى بأسئلة جديدة.')) + '</div>' +
        '<div class="jr-actions"><button type="button" class="ghost-btn" data-jeretake>' + T('امتحان جديد بأسئلة أخرى') + '</button></div>';
      if(ok && (m === 3 || m === 6)) h += '<p class="sub-note jr-exit">🏁 ' + esc(B('هذه محطة خروج محترمة: من يتوقف هنا أتمّ جزءاً كاملاً. ', 'This is a respectable exit point: stopping here still leaves you with something whole. ')) +
        '<a href="progress.html#certs">' + esc(B('اطّلع على شارتك والمشروع المقترح', 'See your badge and the suggested project')) + '</a></p>';
      // English: every 3 months, an outside test says where you really are
      if(ok && M.track === 'english' && m % 3 === 0 && m < LAST()) h += '<p class="sub-note jr-cefr">🧭 ' + esc(B('مرّت 3 أشهر: قِس مستواك الفعلي الآن باختبار خارجي مجاني، مثل ', 'Three months have passed: measure your real level now with a free external test, such as ')) +
        '<a href="https://www.efset.org/" target="_blank" rel="noopener">EF SET ↗</a>.</p>';
    }else{
      var picked = qs.filter(function(_, i){ return E.sel[i] != null; }).length;
      h += '<div class="jr-actions"><button type="button" class="link-btn" data-jesubmit' + (picked === qs.length ? '' : ' disabled') + '>' + T('سلّم الاختبار') + '</button>' +
        '<span class="sub-note">' + TF('أجبت عن {a} من {n}', { a: picked, n: qs.length }) + '</span></div>';
    }
    if(m === LAST() && examPassed(m)){
      var at = list.filter(function(t){ return t.score / t.total >= J.rules.PASS; })[0];
      var tn = L(TRACK_NAME[M.track]), pct = Math.round(best * 100);
      h += '<div class="jr-cert" id="jrCert"><div class="jr-cert-t">🎓 ' + B('إفادة إتمام ذاتي', 'Self-study completion record') + '</div>' +
        '<p>' + esc(B('أتممت رحلة «' + tn + '»: ' + N() + ' أسبوعاً و' + M.span.days + ' يوماً، و' + N() + ' اختباراً أسبوعياً، و' + (LAST() - 1) + ' امتحاناً شهرياً، والامتحان النهائي بأفضل درجة ' + pct + '%.',
          'Completed the «' + tn + '» journey: ' + N() + ' weeks and ' + M.span.days + ' days, ' + N() + ' weekly tests, ' + (LAST() - 1) + ' monthly exams, and the final exam with a best score of ' + pct + '%.')) + '</p>' +
        '<p class="mono">' + new Date(at ? at.at : Date.now()).toISOString().slice(0, 10) + ' · micro4tricks-ai.github.io/learn-n8n-english</p>' +
        '<p class="cert-disclaimer">' + esc(B('هذه إفادة ذاتية من موقع تعليمي مجاني. ليست شهادة معتمدة من جهة تعليمية أو مهنية، ولا تُعد مؤهلاً رسمياً.', 'This is a self-study record from a free learning site. It is not an accredited certificate and is not a formal qualification.')) + '</p>' +
        '<button type="button" class="ghost-btn" data-jprint>' + B('اطبع الإفادة', 'Print the record') + '</button> ' + shareBtn(B('أتممت رحلة «' + tn + '» (' + N() + ' أسبوعاً) 🎓', 'I completed the «' + tn + '» journey (' + N() + ' weeks) 🎓')) + '</div>';
    }
    M.main.innerHTML = h;
  }
  function renderMain(){
    if(M.selExam){ renderExam(); return; }
    var n = M.selWeek;
    if(!weekOpen(n)){
      M.main.innerHTML = weekHead(n, '<p class="lock-note">' + TF('الأسبوع {n} ما زال مقفلاً 🔒 احصل على 70% أو أكثر في اختبار الأسبوع {p} ليُفتح.', { n: n, p: n - 1 }) + '</p>');
      return;
    }
    if(!isReady(n)){
      M.main.innerHTML = weekHead(n, '<p class="sub-note">' + T('محتوى هذا الأسبوع قيد الإعداد وسيُنشر قريباً. تابع الأسابيع السابقة حتى يجهز.') + '</p>');
      return;
    }
    var w = weekObj(n);
    if(!w){
      M.main.innerHTML = weekHead(n, '<p class="sub-note" aria-live="polite">' + T('يجري تحميل الأسبوع…') + '</p>');
      J.loadWeek(M.track, n, function(ok){
        if(!M || M.selWeek !== n) return;
        if(ok){ M.selDay = pickDay(weekObj(n)); renderAll(); return; }
        M.main.innerHTML = weekHead(n, '<p class="lock-note">' + T('تعذّر تحميل هذا الأسبوع. تأكد من الاتصال بالإنترنت وجرّب مرة أخرى.') + '</p>' +
          '<button type="button" class="link-btn" data-jretry>' + T('إعادة المحاولة') + '</button>');
      });
      return;
    }
    M.main.innerHTML = weekHead(n, '<p>' + esc(L(w.goal)) + '</p>') +
      '<div class="day-tabs jr-days" id="jrTabs"></div><p class="lock-note" id="jrLock" hidden aria-live="polite"></p><div id="jrDay"></div>' + exHtml(w) +
      (window.SITE && SITE.commentsHtml ? SITE.commentsHtml(M.track + '-week-' + pad(n), L(w.title)) : '');
    renderTabs(w);
    renderDay(w);
    (w.exercises || []).forEach(function(_, i){ paintEx(w, i); });
  }
  function renderTabs(w){
    var el = document.getElementById('jrTabs');
    if(!el) return;
    el.innerHTML = w.days.map(function(day){
      var open = dayOpen(w, day.d), st = dayStat(w, day);
      return '<button type="button" class="day-tab' + (day.d === M.selDay ? ' sel' : '') + (st.done ? ' done' : '') + (open ? '' : ' locked') + '" data-day="' + day.d + '"' +
        (open ? '' : ' aria-disabled="true"') + '><span class="dn">' + (day.d === 6 ? T('يوم الاختبار') : TF('اليوم {d}', { d: day.d })) + (st.done ? ' ✓' : open ? '' : ' 🔒') + '</span>' +
        '<span class="dt">' + esc(L(day.title)) + '</span><div class="mini-bar"><div class="mini-fill" style="width:' + st.pct + '%"></div></div></button>';
    }).join('');
  }
  // «Run» under an example marked run (1 = Python, 'html' = a page preview, 'js' = JavaScript with its console) when the page
  // gives opts.runCode; `html` on a js example is the page it runs in. «Edit» makes the code editable first.
  function runBar(x){
    if(!x.run || !M.opts.runCode) return '';
    var kind = x.run === 1 || x.run === true ? 'py' : String(x.run);
    return '<div class="jr-run"><button type="button" class="link-btn" data-jrun="' + esc(kind) + '"' + (x.html ? ' data-html="' + esc(x.html) + '"' : '') + '>▶ ' + T(kind === 'html' ? 'اعرض' : 'شغّل') + '</button>' +
      '<button type="button" class="ghost-btn" data-jedit aria-pressed="false">✎ ' + T('عدّل الكود') + '</button>' + vsBtn(x) +
      (x.stdin != null ? '<label class="run-in"><span>' + T('ما ستكتبه لـ input() (سطر لكل مرة):') + '</span><textarea rows="2" dir="ltr" spellcheck="false">' + esc(x.stdin) + '</textarea></label>' : '') +
      '</div><pre class="run-out" hidden aria-live="polite"></pre>';
  }
  // one line per lesson day that has runnable examples: where the code runs, and what Python downloads
  function runNote(day){
    var kinds = day.learn.concat(day.code || []).filter(function(x){ return x.run && M.opts.runCode; })
      .map(function(x){ return x.run === 1 || x.run === true ? 'py' : String(x.run); });
    if(!kinds.length) return '';
    return '<p class="sub-note run-note">' + esc(B('يعمل الكود على جهازك داخل المتصفح، ولا يُرسل إلى خادم لتشغيله.', 'The code runs on your own device, inside your browser. It is not sent to a server to be run.')) +
      (kinds.indexOf('py') !== -1 ? ' ' + esc(B('تشغيل Python يحمّل نحو 6 ميغابايت من الإنترنت، وقد يتكرر ذلك كلما فتحت الصفحة.', 'Running Python downloads about 6 MB, and may do so again each time you open the page.')) : '') +
      ' <a href="privacy.html">' + esc(B('التفاصيل', 'Details')) + '</a></p>';
  }
  // content of the intensive hour (months 1–3, content/<track>/intensive)
  function deepTag(x){ return x && x.deep ? '<span class="deep-tag">⚡ ' + T('ساعة التكثيف') + '</span> ' : ''; }
  // a Node.js example can't run in the page: say how to run it on your computer
  // «VS Code» opens the example (as edited on the page) in VS Code on the computer or vscode.dev: SITE.openInEditor
  var EXT = { css: 'css', html: 'html', js: 'js', jsx: 'jsx', ts: 'ts', sql: 'sql', py: 'py' };
  function extOf(x){
    if(!x || !(window.SITE && SITE.openInEditor)) return '';
    if(x.lang) return EXT[x.lang] || '';
    if(x.node) return x.ts ? 'ts' : 'mjs';
    if(x.run === 'html') return 'html';
    if(x.run === 'js') return 'js';
    if(x.run || M.track === 'python') return 'py';
    return '';
  }
  function vsBtn(x){ var e = extOf(x); return e ? '<button type="button" class="ghost-btn" data-jvs="' + e + '" title="' + T('افتح الكود في VS Code') + '">💻 VS Code</button>' : ''; }
  // an example without «Run» still gets its own bar for the VS Code button
  function vsBar(x){ return x && !x.run && extOf(x) ? '<div class="jr-run">' + vsBtn(x) + '</div>' : ''; }
  function nodeNote(x){ return x && x.node && !x.run ? '<p class="sub-note node-note">⬢ ' + T(x.ts ? 'مثال TypeScript: احفظه في ملف main.ts على جهازك وشغّله بـ node main.ts (Node 23.6 أو أحدث)' : 'مثال Node.js: احفظه في ملف main.mjs على جهازك وشغّله بـ node main.mjs') + '</p>' : ''; }
  function block(step, title, body){
    return '<div class="sp-block"><h4><span class="step">' + step + '</span> ' + title + '</h4>' + body + '</div>';
  }
  function checkbox(id, label){
    return '<div class="task"><input type="checkbox" id="jr_' + id + '" data-jdone="' + id + '"' + (M.progress.done[id] ? ' checked' : '') + '>' +
      '<label for="jr_' + id + '">' + label + '</label></div>';
  }
  function headStats(day, st){
    var min = day.minutes || (M.selWeek <= 12 ? 180 : 120);
    // a day longer than the chosen daily time is split into sessions
    var per = window.SITE && SITE.plan ? SITE.plan.goal() : 0, n = per ? Math.ceil(min / per) : 1;
    var split = n > 1 ? B(' · بسرعتك: ' + (n === 2 ? 'جلستان' : n + ' جلسات'), ' · ' + n + ' sessions at your pace') : '';
    return '⏱ ' + B(min + ' دقيقة', min + ' min') + split + ' · ' +
      B('التطبيق ' + st.p + ' من ' + st.pt + ' · الاختبار ' + st.q + ' من ' + st.qt, 'practice ' + st.p + '/' + st.pt + ' · quiz ' + st.q + '/' + st.qt);
  }
  function onPace(){
    var w = M && weekObj(M.selWeek), day = w && w.days[M.selDay - 1], el = document.querySelector('#jrDay .day-stats');
    if(el && day) el.textContent = headStats(day, dayStat(w, day));
  }
  function renderDay(w){
    var day = w.days[M.selDay - 1], box = document.getElementById('jrDay');
    if(!box) return;
    if(day.d === 6){ renderTestDay(w, day, box); return; }
    var st = dayStat(w, day), step = 0, h = '';
    h += '<div class="sp-head"><h3>' + TF('اليوم {d}', { d: day.d }) + ': ' + esc(L(day.title)) + '</h3><p>' + esc(L(day.goal)) + '</p>' +
      '<div class="mono day-stats">' + headStats(day, st) + '</div></div>';
    h += runNote(day);
    h += block(++step, T('افهم: الشرح مع أمثلة'), '<div class="learn-grid">' + day.learn.map(function(l){
      return '<div class="learn-card' + (l.deep ? ' deep' : '') + '"><div class="lh">' + deepTag(l) + esc(L(l.h)) + '</div><p class="lp">' + fmt(L(l.p)) + '</p>' + (l.ex ? '<pre class="code" tabindex="0">' + esc(L(l.ex)) + '</pre>' + runBar(l) + vsBar(l) + nodeNote(l) : '') + '</div>';
    }).join('') + '</div>');
    h += block(++step, T('تمرّن بيدك'), '<div class="build-list">' + day.practice.map(function(t, i){
      return checkbox('p' + day.key + '_' + i, deepTag(t) + fmt(L(t)));
    }).join('') + '</div>');
    if(day.code && day.code.length){
      h += block(++step, T('انسخ واستخدم'), '<div class="phrase-grid">' + day.code.map(function(c, i){
        return '<div class="phrase-card"><div class="row"><div class="u">' + deepTag(c) + esc(L(c.u)) + '</div><button type="button" class="copy-btn" data-jcopy="' + i + '">' + T('نسخ') + '</button></div>' +
          '<pre class="code" tabindex="0">' + esc(L(c.p)) + '</pre>' + runBar(c) + vsBar(c) + '</div>';
      }).join('') + '</div>');
    }
    h += block(++step, T('كلمات اليوم'), '<div class="vocab-grid">' + day.words.map(function(v){
      return '<div class="vocab-card"><div><div class="term">' + esc(v.t) + '</div><div class="mean">' + esc(L(v.m)) + '</div>' +
        (v.ex ? '<div class="tex">' + esc(L(v.ex)) + '</div>' : '') + '</div>' + (M.opts.wordActions ? '<div class="acts">' + M.opts.wordActions(v) + '</div>' : '') + '</div>';
    }).join('') + '</div>');
    h += block(++step, T('اقرأ واستمع'), '<div class="read-list">' + day.read.map(function(r){
      var ext = /^https?:/.test(r.url);   // a page of this site opens in the same tab
      return '<div class="read-row"><a href="' + esc(r.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(L(r.t)) + (ext ? ' ↗' : ' ←') + '</a><span>' + fmt(L(r.what)) + '</span></div>';
    }).join('') + '</div>');
    var practise = M.opts.dayPractice && M.opts.dayPractice(w.n, day.d);
    if(practise) h += block(++step, SITE.B('تدرّب على الموقف نفسه', 'Practise this situation'), practise);
    if(day.challenge){
      h += block(++step, T('تحدي اليوم'), '<div class="challenge"><b>' + T('التحدي:') + ' </b>' + fmt(L(day.challenge)) +
        '<div style="margin-top:10px">' + checkbox('ch' + day.key, T('أتممت التحدي بنفسي')) + '</div></div>');
    }
    var need = Math.ceil(day.quiz.length * J.rules.DAY_PASS);
    var answered = day.quiz.filter(function(_, i){ return M.progress.answers['q' + day.key + '_' + i] != null; }).length;
    var qh = '<p class="sub-note">' + TF('تحتاج إلى {k} من {n} إجابة صحيحة، مع تعليم كل مهام «تمرّن بيدك»، ليُفتح اليوم التالي.', { k: need, n: day.quiz.length }) + '</p>';
    qh += day.quiz.map(function(q, i){ return quizCard(q, i, 'q' + day.key + '_' + i, M.progress.answers['q' + day.key + '_' + i], 'jq'); }).join('');
    qh += '<div class="quiz-score">' + T('النتيجة:') + ' <b>' + st.q + ' / ' + st.qt + '</b>' +
      (answered ? ' <button type="button" class="ghost-btn" data-jreset>' + T('احذف الإجابات وأجب مرة أخرى') + '</button>' : '') + '</div>';
    h += block(++step, T('اختبار اليوم'), qh);
    if(st.done) h += '<button type="button" class="link-btn jr-next" data-jnext>' + (day.d === 5 ? T('يوم الاختبار') : TF('اليوم {d}', { d: day.d + 1 })) + ' ' + T('←') + '</button>';
    h += feedbackRow(w, day);
    box.innerHTML = h;
    if(M.opts.onDay) M.opts.onDay(w, day);
  }
  // was the day useful, and a way to report a mistake (a prefilled GitHub issue; nothing is sent by itself)
  var REPO = 'https://github.com/micro4tricks-ai/learn-n8n-english';
  function fbVotes(){ try{ return JSON.parse(localStorage.getItem('site_day_votes')) || {}; }catch(e){ return {}; } }
  function feedbackRow(w, day){
    var id = M.track + '/w' + pad(w.n) + 'd' + day.d, v = fbVotes()[id];
    var title = 'Problem in ' + M.track + ' week ' + w.n + ' day ' + day.d;
    var body = B('ما الخطأ؟ انسخ الجملة أو السؤال هنا:', 'What is wrong? Paste the sentence or question here:') + '\n\n\n---\n' + id;
    var btn = function(x, label){ return '<button type="button" class="ghost-btn" data-jvote="' + x + '" aria-pressed="' + (v === x) + '">' + label + '</button>'; };
    return '<div class="day-feedback"><span>' + esc(v ? B('شكراً على رأيك.', 'Thanks for the feedback.') : B('هل أفادك هذا اليوم؟', 'Was this day useful?')) + '</span>' +
      btn('up', '👍 ' + esc(B('مفيد', 'Useful'))) + btn('down', '👎 ' + esc(B('غير مفيد', 'Not useful'))) +
      '<a href="' + esc(REPO + '/issues/new?title=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(body)) + '" target="_blank" rel="noopener">' + esc(B('أبلغ عن خطأ', 'Report a mistake')) + ' ↗</a></div>';
  }
  function shareBtn(text){ return '<button type="button" class="ghost-btn" data-jshare="' + esc(text) + '">↗ ' + esc(B('شارك', 'Share')) + '</button>'; }
  function share(text){
    var url = location.origin + location.pathname;
    if(navigator.share){ navigator.share({ text: text, url: url }).catch(function(){}); return; }
    if(M.opts.copy) M.opts.copy(text + ' ' + url); else if(navigator.clipboard) navigator.clipboard.writeText(text + ' ' + url);
    if(window.SITE && SITE.toast) SITE.toast(B('نُسخ النص والرابط', 'Text and link copied'));
  }
  // options are shown in a stable shuffled order (most correct answers are written first in the sources)
  function optOrder(q, key){ return window.SITE && SITE.order ? SITE.order(q.o.length, M.track + ':' + key) : q.o.map(function(_, i){ return i; }); }
  function quizCard(q, i, id, ans, kind, key){
    var h = '<div class="q-card"><div class="qn">Q' + (i + 1) + '</div><div class="qq">' + qfmt(L(q.q)) + '</div><div class="q-opts">';
    optOrder(q, key || M.selWeek + ':' + id).forEach(function(oi){ var o = q.o[oi];
      var cls = '';
      if(ans != null){ if(oi === q.a) cls = ' right'; else if(oi === ans) cls = ' wrong'; }
      h += '<button type="button" class="q-opt' + cls + '" data-' + kind + '="' + id + '" data-o="' + oi + '"' + (ans != null ? ' disabled' : '') + '>' + qfmt(L(o)) + '</button>';
    });
    h += '</div>';
    if(ans != null) h += '<div class="q-why">' + (ans === q.a ? '✓ ' + T('صح.') + ' ' : '✗ ' + T('الإجابة الصحيحة مظلَّلة بالأخضر.') + ' ') + fmt(L(q.why)) + '</div>';
    return h + '</div>';
  }
  function skipAttempts(n){ return M.progress.tests['w' + pad(n) + '-skip'] || []; }
  // the same draw stays on screen until the attempt is sent
  function testDraw(w, day){
    var list = attempts(w.n).concat(skipAttempts(w.n)), key = M.track + ':' + w.n + ':' + list.length;
    if(!M.draw || M.draw.key !== key) M.draw = { key: key, qs: J.drawTest(day.test.length, list, Date.now() % 2147483647) };
    return M.draw.qs;
  }
  function projectBlock(w, day){
    var id = M.track + ':w' + pad(w.n), saved = window.SITE && SITE.get ? (SITE.get('links') || {})[id] : null, url = saved && !saved.del ? saved.u : '';
    if(!/^https?:\/\//i.test(url || '')) url = '';
    var checks = [B('يعمل من البداية إلى النهاية على بيانات تجريبية', 'It runs from start to finish on test data'),
      B('لا توجد كلمات سر أو مفاتيح داخل الملفات', 'No passwords or keys inside the files'),
      B('كتبت سطرين يشرحان ما يفعله وكيف أشغّله', 'I wrote two lines saying what it does and how to run it')];
    return '<div class="challenge">' + fmt(L(day.project)) + '<div style="margin-top:10px">' +
      checks.map(function(c, i){ return checkbox('chk' + i + 'projw' + pad(w.n), c); }).join('') + checkbox('projw' + pad(w.n), T('أتممت المشروع')) + '</div>' +
      '<div class="proj-link"><label>' + esc(B('رابط المشروع (GitHub أو ملف)، اختياري:', 'Project link (GitHub or a file), optional:')) +
      ' <input type="url" dir="ltr" data-jlink="' + id + '" value="' + esc(url || '') + '" placeholder="https://"></label>' +
      (url ? ' <a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(B('افتح', 'Open')) + ' ↗</a>' : '') + '</div></div>';
  }
  function renderTestDay(w, day, box){
    var skip = M.skip && !weekPassed(w.n);
    var tries = skip ? skipAttempts(w.n) : attempts(w.n);
    var list = attempts(w.n), best = J.rules.best(list), passed = weekPassed(w.n), r = M.testResult;
    var need = skip ? J.rules.SKIP : J.rules.PASS;
    var h = '<div class="sp-head"><h3>' + esc(L(day.title)) + '</h3><p>' + esc(L(day.goal)) + '</p></div>';
    if(!skip){
      h += block(1, T('راجع الأسبوع'), '<ul class="jr-review">' + day.review.map(function(x){ return '<li>' + deepTag(x) + fmt(L(x)) + '</li>'; }).join('') + '</ul>');
      h += block(2, T('مشروع الأسبوع'), projectBlock(w, day));
    }
    var qs = r ? r.qs : testDraw(w, day);
    var th = '<p class="sub-note">' + esc(skip
      ? B('اختبار التخطّي: ' + qs.length + ' سؤالاً من بنك الأسبوع. تحتاج 85% أو أكثر ليُحسب الأسبوع ناجحاً دون دراسة أيامه.', 'Skip test: ' + qs.length + ' questions from the week’s bank. 85% or more passes the week without studying its days.')
      : B(qs.length + ' سؤالاً تُسحب من ' + day.test.length + ' في كل محاولة. تحتاج 70% أو أكثر ليُفتح ما بعد هذا الأسبوع، وأفضل درجة هي المحسوبة.', qs.length + ' questions drawn from ' + day.test.length + ' on each attempt. 70% or more opens what comes after this week; your best score counts.')) + '</p>';
    if(tries.length) th += '<p class="jr-attempts">' + TF('محاولاتك: {c} · أحسن درجة: {b}%', { c: tries.length, b: Math.round(J.rules.best(tries) * 100) }) + (passed ? ' ✓' : '') + '</p>';
    var wait = !r && !passed ? J.rules.retryAt(tries, need) : 0;
    if(wait > Date.now()){
      var at = new Date(wait), hm = pad(at.getHours()) + ':' + pad(at.getMinutes());
      th += '<div class="jr-result fail" role="status"><b>' + esc(B('المحاولة التالية تُفتح الساعة ' + hm, 'The next attempt opens at ' + hm)) + '</b> ' +
        esc(B('استغل الوقت: راجع دروس الأسبوع، وأجب عن أسئلتك الخاطئة في ', 'Use the time: reread the week’s lessons and answer your wrong questions in the ')) +
        '<a href="review.html">' + esc(B('دفتر الأخطاء', 'mistakes notebook')) + '</a>.</div>';
    }else{
      qs.forEach(function(qi, k){
        var q = day.test[qi];
        if(!q) return;
        if(r){ th += quizCard(q, k, 't' + qi, r.answers[k], 'jt', w.n + ':t' + qi); return; }
        th += '<div class="q-card"><div class="qn">Q' + (k + 1) + '</div><div class="qq">' + qfmt(L(q.q)) + '</div><div class="q-opts">' +
          optOrder(q, w.n + ':t' + qi).map(function(oi){ var o = q.o[oi];
            var on = M.testSel[qi] === oi;
            return '<button type="button" class="q-opt' + (on ? ' picked' : '') + '" data-jt="' + qi + '" data-o="' + oi + '" aria-pressed="' + on + '">' + qfmt(L(o)) + '</button>';
          }).join('') + '</div></div>';
      });
      if(r){
        var ok = r.score / r.total >= need;
        th += '<div class="jr-result ' + (ok ? 'pass' : 'fail') + '" role="status"><b>' + TF('درجتك: {s} من {t} ({p}%)', { s: r.score, t: r.total, p: Math.round(r.score / r.total * 100) }) + '</b> ' +
          (ok ? (w.n < N() ? TF('نجحت 🎉 الأسبوع {n} فُتح.', { n: w.n + 1 }) : T('نجحت 🎉 الامتحان النهائي فُتح.'))
            : skip ? esc(B('أقل من 85%. ادرس أيام الأسبوع، ثم ادخل الاختبار العادي.', 'Under 85%. Study the week’s days, then take the normal test.'))
            : esc(B('أقل من 70% حتى الآن. راجع الأسئلة التي أخطأت فيها ثم أعد الاختبار.', 'Under 70% so far. Go over what you missed, then retake the test.'))) + '</div>' +
          // advice only: a rest week every 6 weeks, the week numbers stay as they are
          (ok && w.n % 6 === 0 && w.n < N() ? '<p class="sub-note jr-rest">🌿 ' + esc(B('أتممت ستة أسابيع جديدة. ننصحك بأسبوع راحة ومراجعة قبل المتابعة: راجع بطاقاتك ودفتر أخطائك، وأكمل مشروعاً ناقصاً. تقدّمك محفوظ ولن يضيع.',
            'Six more weeks done. Take a rest and review week before you go on: go over your cards and mistakes notebook, and finish a project you left open. Your progress stays.')) + '</p>' : '') +
          '<div class="jr-actions">' + (ok && skip ? '' : '<button type="button" class="ghost-btn" data-jretake>' + T('أعد الاختبار') + '</button>') +
          (ok ? shareBtn(B('أنهيت الأسبوع ' + w.n + ' في رحلة المبرمج 🎉', 'I passed week ' + w.n + ' of Developer Journey 🎉')) : '') +
          (ok && w.n % 4 === 0 && examOpen(w.n / 4) ? '<button type="button" class="ghost-btn" data-exam="' + (w.n / 4) + '">' +
            (w.n === N() ? '🎓 ' + T('الامتحان النهائي') : '📝 ' + TF('امتحان الشهر {n}', { n: w.n / 4 })) + '</button>' : '') +
          (ok && w.n < N() ? '<button type="button" class="link-btn" data-jweek="' + (w.n + 1) + '">' + TF('ابدأ الأسبوع {n}', { n: w.n + 1 }) + ' ' + T('←') + '</button>' : '') + '</div>';
      }else{
        var picked = qs.filter(function(qi){ return M.testSel[qi] != null; }).length;
        th += '<div class="jr-actions"><button type="button" class="link-btn" data-jsubmit' + (picked === qs.length ? '' : ' disabled') + '>' + T('سلّم الاختبار') + '</button>' +
          '<span class="sub-note">' + TF('أجبت عن {a} من {n}', { a: picked, n: qs.length }) + '</span></div>';
      }
    }
    h += block(skip ? 1 : 3, skip ? B('اختبار التخطّي', 'Skip test') : T('الاختبار الأسبوعي'), th);
    box.innerHTML = h;
  }
  // ---- the week's code exercises ----
  // What the learner typed, the hints opened and the failed attempts stay in memory while the page is open.
  function exState(n, i){
    var k = X.key(n, i);
    return M.ex[k] || (M.ex[k] = { key: k, code: null, hints: 0, fails: 0, result: null, running: false });
  }
  function exKind(){ return M.track === 'python' ? 'py' : 'js'; }
  function exHtml(w){
    var list = w.exercises || [];
    if(!list.length || (exKind() === 'py' && !window.PYRUN)) return '';
    return list.map(function(x, i){
      var s = exState(w.n, i), code = s.code == null ? x.starter : s.code, id = 'jrex' + i;
      return '<section class="sp-block jr-ex" id="' + id + '" data-n="' + w.n + '"><h4><span class="step">⌨</span> ' + esc(B('تمرين الأسبوع البرمجي', 'Code exercise of the week')) +
        ' <span class="ex-badge"></span></h4><p class="ex-task" id="' + id + 't">' + fmt(L(x.task)) + '</p>' +
        (x.stdin != null ? '<p class="sub-note">' + esc(B('المدخلات التي تصل إلى input()، سطر لكل مرة:', 'What input() receives, one line per call:')) + '</p><pre class="code" tabindex="0">' + esc(x.stdin) + '</pre>' : '') +
        (x.input ? '<p class="sub-note">' + esc(B('العناصر الداخلة إلى العقدة:', 'The items coming into the node:')) + '</p><pre class="code" tabindex="0">' + esc(JSON.stringify(x.input)) + '</pre>' : '') +
        '<textarea class="ex-code" dir="ltr" spellcheck="false" autocapitalize="off" autocomplete="off" data-i="' + i + '" aria-labelledby="' + id + 't" rows="' +
          Math.min(22, Math.max(6, code.split('\n').length + 1)) + '">\n' + esc(code) + '</textarea>' +
        '<div class="jr-run"><button type="button" class="link-btn" data-jx="check" data-i="' + i + '">' + esc(B('تحقّق', 'Check')) + '</button>' +
        '<button type="button" class="ghost-btn" data-jx="hint" data-i="' + i + '"></button>' +
        '<button type="button" class="ghost-btn" data-jx="reset" data-i="' + i + '">' + esc(B('أعد الكود الأصلي', 'Restore the starting code')) + '</button></div>' +
        '<p class="sub-note">' + esc(B('مفتاح Tab يضيف مسافات داخل المحرر. اضغط Esc ثم Tab للخروج منه.', 'Tab indents inside the editor. Press Esc, then Tab, to leave it.')) + '</p>' +
        '<ol class="ex-hints"></ol><div class="ex-status" role="status"></div><pre class="run-out" hidden></pre><div class="ex-sol"></div></section>';
    }).join('');
  }
  // updates everything around the editor, which is never rebuilt while the learner types
  function paintEx(w, i){
    var box = document.getElementById('jrex' + i);
    if(!box || Number(box.getAttribute('data-n')) !== w.n) return;
    var x = w.exercises[i], s = exState(w.n, i), passed = !!M.progress.done[s.key], r = s.result;
    var q = function(sel){ return box.querySelector(sel); };
    q('.ex-badge').textContent = passed ? '✓ ' + B('اجتزته', 'Passed') : '';
    q('[data-jx="check"]').disabled = s.running;
    var hints = x.hints || [], hint = q('[data-jx="hint"]');
    hint.hidden = s.hints >= hints.length;
    hint.textContent = B('تلميح', 'Hint') + ' (' + (s.hints + 1) + '/' + hints.length + ')';
    q('.ex-hints').innerHTML = hints.slice(0, s.hints).map(function(h){ return '<li>' + fmt(L(h)) + '</li>'; }).join('');
    var st = q('.ex-status'), out = q('.run-out'), h = '';
    if(s.running) h = '<p class="sub-note">' + esc(s.running) + '</p>';
    else if(r) h = '<div class="jr-result ' + (r.pass ? 'pass' : 'fail') + '"><b>' + esc(r.pass ? B('أحسنت، الحل صحيح.', 'Well done, that is correct.') : B('لم ينجح بعد.', 'Not yet.')) + '</b>' +
      (!r.pass && r.error ? '<pre class="ex-err" dir="ltr">' + esc(r.error) + '</pre>' : '') +
      (!r.pass && !r.error && x.check.out != null ? '<span> ' + esc(B('المخرجات المطلوبة:', 'The output should be:')) + '</span><pre class="ex-err" dir="ltr">' + esc(x.check.out) + '</pre>' : '') + '</div>';
    st.innerHTML = h;
    out.hidden = s.running || !r || !r.out;
    out.textContent = r ? r.out : '';
    var sol = q('.ex-sol');
    if(passed || s.fails >= 3){
      if(!sol.querySelector('details')) sol.innerHTML = '<details><summary>' + esc(B('الحل المقترح', 'A suggested solution')) + '</summary><pre class="code" tabindex="0">' + esc(x.solution) + '</pre></details>';
    }else sol.innerHTML = s.fails ? '<p class="sub-note">' + esc(B('يظهر الحل المقترح بعد النجاح أو بعد ثلاث محاولات. محاولاتك: ' + s.fails, 'The suggested solution appears after a pass or three attempts. Your attempts: ' + s.fails)) + '</p>' : '';
  }
  function runExercise(x, code, onStatus){
    if(exKind() === 'py'){
      var mark = '__done_' + Math.random().toString(36).slice(2) + '__';
      return window.PYRUN.run(X.pySource(code, x.check, mark), onStatus, x.stdin || '').then(function(r){ return X.pyResult(r, mark); });
    }
    // JavaScript: a fresh worker in the sandboxed runner frame (sandbox.js), stopped after 5 seconds
    var v = VERSION ? '?v=' + VERSION : '';
    return (window.SANDBOX ? Promise.resolve() : SITE.loadScript('assets/js/sandbox.js' + v)).then(function(){
      return new Promise(function(resolve){
        var src = 'var run = ' + X.runJs.toString() + ';\nonmessage = function(e){ run(e.data).then(function(r){ postMessage(r); }); };';
        var wk = window.SANDBOX.worker({ src: src }), done = false;
        var end = function(r){ if(done) return; done = true; clearTimeout(timer); wk.terminate(); resolve(r); };
        var timer = setTimeout(function(){ end({ ok: false, out: '', error: B('استغرق الكود أكثر من 5 ثوانٍ فأوقفناه. غالباً فيه تكرار لا ينتهي.', 'The code took more than 5 seconds and was stopped. There is probably a loop that never ends.') }); }, 5000);
        wk.onmessage = function(e){ end(e.data); };
        wk.onerror = function(e){ if(e.preventDefault) e.preventDefault(); end({ ok: false, out: '', error: e.message }); };
        wk.postMessage({ code: code, test: x.check.test || '', input: x.input || null });
      });
    });
  }
  function checkExercise(w, i){
    var x = w.exercises[i], s = exState(w.n, i), box = document.getElementById('jrex' + i);
    if(s.running || !box) return;
    var code = box.querySelector('textarea').value;
    s.code = code; s.running = B('يجري التحقق…', 'Checking…');
    paintEx(w, i);
    var finish = function(r){
      s.running = false;
      s.result = { pass: X.passed(x.check, r), out: String(r.out || '').replace(/\n+$/, ''), error: r.error || '' };
      if(!s.result.pass) s.fails++;
      else if(M.progress.done[s.key] !== true){ M.progress.done[s.key] = true; save(); }
      else if(M.opts.onActivity) M.opts.onActivity();
      paintEx(w, i);
    };
    runExercise(x, code, function(msg){ s.running = msg; paintEx(w, i); }).then(finish, function(){
      finish({ ok: false, error: B('تعذّر تشغيل الكود. تأكد من الاتصال وحاول مرة أخرى.', 'Could not run the code. Check your connection and try again.') });
    });
  }
  function onExClick(t){
    var w = weekObj(M.selWeek), i = Number(t.getAttribute('data-i')), what = t.getAttribute('data-jx');
    if(!w || !w.exercises || !w.exercises[i]) return;
    var s = exState(w.n, i);
    if(what === 'check') return checkExercise(w, i);
    if(what === 'hint') s.hints++;
    if(what === 'reset'){
      s.code = null; s.result = null;
      document.getElementById('jrex' + i).querySelector('textarea').value = w.exercises[i].starter;
    }
    paintEx(w, i);
  }
  // Tab indents and Enter keeps the indentation; Esc lets the next Tab leave the editor
  function onExKey(e){
    var a = e.target;
    if(!a.classList || !a.classList.contains('ex-code')) return;
    if(e.key === 'Escape'){ a.exLeave = true; return; }
    var pad_ = exKind() === 'py' ? '    ' : '  ', add = null;
    if(e.key === 'Tab' && !e.shiftKey && !a.exLeave && !e.ctrlKey && !e.altKey) add = pad_;
    else if(e.key === 'Enter' && !e.isComposing){
      var line = a.value.slice(0, a.selectionStart).split('\n').pop();
      add = '\n' + line.match(/^\s*/)[0] + (/[:{(\[]\s*$/.test(line) ? pad_ : '');
    }
    a.exLeave = false;
    if(add == null) return;
    e.preventDefault();
    a.setRangeText(add, a.selectionStart, a.selectionEnd, 'end');
    onExInput(e);
  }
  function onExInput(e){
    var a = e.target;
    if(a.classList && a.classList.contains('ex-code')) exState(M.selWeek, Number(a.getAttribute('data-i'))).code = a.value;
  }
  function renderAll(){ renderSum(); renderSide(); renderMain(); }
  function scrollToMain(){ try{ M.main.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){} }
  function selectExam(m){
    M.selExam = m;
    if(!M.exam || M.exam.m !== m) M.exam = null;
    M.el.classList.remove('side-open');
    var sb = M.el.querySelector('[data-jside]'); if(sb) sb.setAttribute('aria-expanded', 'false');
    renderSide(); renderMain(); scrollToMain();
  }
  function selectWeek(n, scroll){
    M.selWeek = n; M.selExam = 0; M.testSel = {}; M.testResult = null; M.skip = false;
    var w = weekObj(n);
    M.selDay = w ? pickDay(w) : 1;
    M.el.classList.remove('side-open');
    var sb = M.el.querySelector('[data-jside]'); if(sb) sb.setAttribute('aria-expanded', 'false');
    renderSide(); renderMain();
    if(scroll) scrollToMain();
  }
  function refreshDay(w){ renderTabs(w); renderDay(w); renderSum(); renderSide(); }

  // ---- events ----
  function onClick(e){
    var t = e.target.closest ? e.target.closest('button') : null;
    if(!t || !M.el.contains(t) || t.disabled) return;
    if(t.dataset.jshare){ share(t.dataset.jshare); return; }
    if(t.hasAttribute('data-jtoday')){ selectWeek(currentWeek(), true); return; }
    if(t.hasAttribute('data-jside')){
      var open = M.el.classList.toggle('side-open');
      t.setAttribute('aria-expanded', open);
      return;
    }
    if(t.dataset.week){ selectWeek(Number(t.dataset.week), true); return; }
    if(t.dataset.jweek){ selectWeek(Number(t.dataset.jweek), true); return; }
    if(t.hasAttribute('data-jretry')){ renderMain(); return; }
    if(t.dataset.exam){ selectExam(Number(t.dataset.exam)); return; }
    if(t.dataset.jx){ onExClick(t); return; }
    if(M.selExam){ onExamClick(t); return; }
    var w = weekObj(M.selWeek);
    if(!w) return;
    if(t.dataset.day){
      var d = Number(t.dataset.day), lock = document.getElementById('jrLock');
      if(!dayOpen(w, d)){
        lock.textContent = d === 6 ? T('يوم الاختبار ما زال مقفلاً 🔒 أتمم الأيام الخمسة أولاً.')
          : TF('اليوم {d} ما زال مقفلاً 🔒 أتمم اليوم {p} أولاً: كل مهام «تمرّن بيدك»، ونسبة النجاح في اختباره.', { d: d, p: d - 1 });
        if(d === 6 && weekOpen(w.n)) lock.insertAdjacentHTML('beforeend', ' <button type="button" class="ghost-btn" data-jskip>' + esc(B('تعرف هذا الأسبوع؟ اختبار تخطٍّ (85%)', 'Know this week? Take the skip test (85%)')) + '</button>');
        lock.hidden = false;
        return;
      }
      lock.hidden = true;
      M.selDay = d; M.testSel = {}; M.testResult = null; M.skip = false;
      renderTabs(w); renderDay(w);
      return;
    }
    if(t.hasAttribute('data-jskip') && weekOpen(w.n)){
      M.selDay = 6; M.skip = true; M.testSel = {}; M.testResult = null;
      document.getElementById('jrLock').hidden = true;
      renderTabs(w); renderDay(w); scrollToMain();
      return;
    }
    var day = w.days[M.selDay - 1];
    if(t.dataset.jvote){
      var votes = fbVotes(), id = M.track + '/w' + pad(w.n) + 'd' + day.d;
      if(votes[id] === t.dataset.jvote) return;
      votes[id] = t.dataset.jvote;
      if(window.SITE && SITE.write) SITE.write('site_day_votes', JSON.stringify(votes));
      // an anonymous count in the visit counter, nothing about the learner
      if(window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: 'vote/' + id + '/' + t.dataset.jvote, event: true });
      renderDay(w);
      return;
    }
    if(t.hasAttribute('data-jvs')){
      var vpre = t.parentNode.previousElementSibling;
      SITE.openInEditor(vpre.innerText, t.getAttribute('data-jvs'), M.track + '-w' + pad(M.selWeek) + '-d' + M.selDay);
      return;
    }
    if(t.hasAttribute('data-jrun') || t.hasAttribute('data-jedit')){
      var bar = t.parentNode, pre = bar.previousElementSibling, out = bar.nextElementSibling;
      if(t.hasAttribute('data-jedit')){
        var on = pre.getAttribute('contenteditable') !== 'true';
        if(on){ pre.setAttribute('contenteditable', 'true'); pre.setAttribute('spellcheck', 'false'); pre.focus(); }
        else pre.removeAttribute('contenteditable');
        pre.classList.toggle('editing', on);
        t.setAttribute('aria-pressed', on);
        return;
      }
      var input = bar.querySelector('.run-in textarea');
      var runBtn = bar.querySelector('[data-jrun]');
      M.opts.runCode(pre.innerText, out, runBtn, input ? input.value : '', runBtn.getAttribute('data-jrun') || 'py', runBtn.getAttribute('data-html') || '');
      if(M.opts.onActivity) M.opts.onActivity();
      return;
    }
    if(t.dataset.jcopy != null){ if(M.opts.copy) M.opts.copy(L(day.code[Number(t.dataset.jcopy)].p), t); return; }
    if(t.dataset.jq){
      if(M.progress.answers[t.dataset.jq] != null) return;
      M.progress.answers[t.dataset.jq] = Number(t.dataset.o);
      var qi = Number(t.dataset.jq.split('_').pop());
      if(day.quiz[qi] && Number(t.dataset.o) !== day.quiz[qi].a) wrong(t.dataset.jq.slice(1).replace('_', 'q'), day.quiz[qi], Number(t.dataset.o), { ar: 'الأسبوع {w} · اليوم {d}', en: 'Week {w} · Day {d}' }, { w: w.n, d: day.d });
      save(); refreshDay(w);
      return;
    }
    if(t.hasAttribute('data-jreset')){
      day.quiz.forEach(function(_, i){ delete M.progress.answers['q' + day.key + '_' + i]; });
      save(); refreshDay(w);
      return;
    }
    if(t.hasAttribute('data-jnext')){
      M.selDay = Math.min(6, M.selDay + 1); M.testSel = {}; M.testResult = null;
      renderTabs(w); renderDay(w); scrollToMain();
      return;
    }
    if(t.dataset.jt != null && !M.testResult){
      M.testSel[Number(t.dataset.jt)] = Number(t.dataset.o);
      renderDay(w);
      return;
    }
    if(t.hasAttribute('data-jsubmit')){
      var skip = M.skip && !weekPassed(w.n), qs = testDraw(w, day);
      var answers = qs.map(function(qi){ return M.testSel[qi]; });
      if(answers.some(function(a){ return a == null; })) return;
      var score = qs.filter(function(qi, k){ return answers[k] === day.test[qi].a; }).length;
      var attempt = { score: score, total: qs.length, at: Date.now(), answers: answers, qs: qs };
      // a skip test counts as the weekly test only from 85%, so a lower one is logged apart and passes nothing
      var id = skip && score / qs.length < J.rules.SKIP ? 'w' + pad(w.n) + '-skip' : J.rules.testId(w.n);
      (M.progress.tests[id] || (M.progress.tests[id] = [])).push(attempt);
      M.testResult = attempt;
      qs.forEach(function(qi, k){ var q = day.test[qi]; if(answers[k] !== q.a) wrong('w' + pad(w.n) + 't' + qi, q, answers[k], { ar: 'اختبار الأسبوع {w}', en: 'Week {w} test' }, { w: w.n }); });
      save();
      if(M.opts.onAttempt) M.opts.onAttempt(id, attempt);
      emit('journey:attempt', { track: M.track, testId: id, attempt: attempt });
      renderAll();
      return;
    }
    if(t.hasAttribute('data-jretake')){ M.testSel = {}; M.testResult = null; renderDay(w); }
  }
  function onExamClick(t){
    var E = M.exam, m = M.selExam;
    if(!E) return;
    if(t.dataset.je != null && !E.result){
      E.sel[Number(t.dataset.je)] = Number(t.dataset.o);
      renderExam();
      return;
    }
    if(t.hasAttribute('data-jesubmit')){
      var answers = E.qs.map(function(_, i){ return E.sel[i]; });
      if(answers.some(function(a){ return a == null; })) return;
      var score = E.qs.filter(function(id, i){ var q = J.question(M.track, id); return q && answers[i] === q.a; }).length;
      var attempt = { score: score, total: E.qs.length, at: Date.now(), answers: answers, qs: E.qs };
      var id = J.rules.examId(m, LAST());
      (M.progress.tests[id] || (M.progress.tests[id] = [])).push(attempt);
      E.result = attempt;
      E.qs.forEach(function(qid, i){ var q = J.question(M.track, qid); if(q && answers[i] !== q.a) wrong(qid, q, answers[i], m === LAST() ? { ar: 'الامتحان النهائي', en: 'Final exam' } : { ar: 'امتحان الشهر {n}', en: 'Month {n} exam' }, { n: m }); });
      save();
      if(M.opts.onAttempt) M.opts.onAttempt(id, attempt);
      emit('journey:attempt', { track: M.track, testId: id, attempt: attempt });
      renderSum(); renderSide(); renderExam();
      return;
    }
    if(t.hasAttribute('data-jeretake')){ M.exam = null; renderExam(); scrollToMain(); return; }
    if(t.hasAttribute('data-jprint')){ document.body.classList.add('print-cert'); window.print(); document.body.classList.remove('print-cert'); }
  }
  function onChange(e){
    var link = e.target.dataset && e.target.dataset.jlink;
    if(link && window.SITE && SITE.setItem){
      var url = e.target.value.trim();
      if(!url) SITE.removeItem('links', link);
      else if(/^https?:\/\/\S+$/i.test(url)) SITE.setItem('links', link, { u: url.slice(0, 300) });
      else { e.target.setCustomValidity(B('اكتب رابطاً يبدأ بـ https://', 'Enter a link starting with https://')); e.target.reportValidity(); return; }
      e.target.setCustomValidity('');
      renderDay(weekObj(M.selWeek));
      return;
    }
    var id = e.target.dataset && e.target.dataset.jdone;
    if(!id) return;
    if(e.target.checked) M.progress.done[id] = true; else delete M.progress.done[id];
    save();
    var w = weekObj(M.selWeek);
    if(w){
      renderTabs(w);
      var day = w.days[M.selDay - 1];
      if(day.d !== 6){
        var st = dayStat(w, day), mono = document.querySelector('#jrDay .day-stats'), next = document.querySelector('#jrDay [data-jnext]');
        if(mono) mono.textContent = headStats(day, st);
        if(st.done !== !!next) renderDay(w);
      }
    }
    renderSum(); renderSide();
  }

  // wrong answers go to the mistakes notebook (review page); ids match J.pool: wNNd<d>q<i> and wNNt<i>
  // `from` says where the question was ({ar, en} template with {name} placeholders)
  function wrong(id, q, chosen, from, vars){
    if(!window.SITE || !SITE.mistake) return;
    var fill = function(s){ return s.replace(/\{(\w+)\}/g, function(_, k){ return vars && vars[k] != null ? vars[k] : ''; }); };
    SITE.mistake(M.track, M.track + ':' + id, q, chosen, { ar: fill(from.ar), en: fill(from.en) });
  }
  // #journey?w=5&d=2 opens week 5 (day 2 when it is unlocked); #journey?exam=2 opens the month 2 exam
  function onDeepLink(e){
    var d = e.detail || {};
    if(!M || d.id !== 'journey') return;
    var w = Number(d.p.w), ex = Number(d.p.exam);
    if(ex >= 1 && ex <= LAST()){ selectExam(ex); return; }
    if(!(w >= 1 && w <= N())) return;
    M.wantDay = Number(d.p.d) || 0;
    selectWeek(w, true);
  }

  // ---- public ----
  // opts: {track, el, storeKey, legacyKey, wordActions(word)→html, copy(text, btn), onActivity(), onChange(progress),
  //        onAttempt(testId, attempt), onDay(week, day), onExternal()}
  J.mount = function(opts){
    var outline = J.outlines[opts.track];
    if(!outline || !opts.el) return;
    var p = null;
    try{ p = JSON.parse(localStorage.getItem(opts.storeKey)); }catch(e){}
    p = normalize(p);
    var wasImported = p.imported;
    importLegacy(p, opts.legacyKey);
    M = { track: opts.track, outline: outline, span: J.span(opts.track), key: opts.storeKey, progress: p, opts: opts, el: opts.el, testSel: {}, testResult: null, selExam: 0, exam: null, ex: {} };
    if(!wasImported) storeLocal();
    opts.el.innerHTML =
      '<div class="jr-bar"><button type="button" class="link-btn jr-today" data-jtoday>▶ ' + T('تابع من حيث توقفت') + '</button>' +
      '<span class="jr-sum"></span><button type="button" class="ghost-btn jr-side-btn" data-jside aria-expanded="false">☰ ' + TF('كل الأسابيع ({n})', { n: J.span(opts.track).weeks }) + '</button></div>' +
      '<div class="jr-layout"><nav class="jr-side" aria-label="' + esc(T('أسابيع الرحلة')) + '"></nav><div class="jr-main"></div></div>';
    M.sum = opts.el.querySelector('.jr-sum');
    M.side = opts.el.querySelector('.jr-side');
    M.main = opts.el.querySelector('.jr-main');
    opts.el.addEventListener('click', onClick);
    opts.el.addEventListener('change', onChange);
    opts.el.addEventListener('keydown', onExKey);
    opts.el.addEventListener('input', onExInput);
    document.addEventListener('site:deeplink', onDeepLink);
    document.addEventListener('site:pace', onPace);
    M.selWeek = currentWeek();
    var w = weekObj(M.selWeek);
    M.selDay = w ? firstOpenDay(w) : 1;
    renderAll();
  };
  J.getProgress = function(){ return M ? M.progress : null; };
  J.storeKey = function(){ return M ? M.key : null; };
  // Replace the progress (after merging with the cloud copy). Saved locally; onChange is not called.
  J.setProgress = function(p){
    if(!M) return;
    M.progress = normalize(p);
    M.progress.imported = true;
    storeLocal();
    M.testSel = {}; M.testResult = null; M.exam = null;
    renderAll();
    if(M.opts.onExternal) M.opts.onExternal();
  };
  J.track = function(){ return M ? M.track : null; };
})();
