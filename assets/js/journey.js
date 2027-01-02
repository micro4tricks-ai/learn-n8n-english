/* Journey engine: the 12-month (48-week) plan shared by the n8n, English, Python and JavaScript pages.
 * Months 1–3 are the intensive start (3 hours a day), then 2 hours a day up to work in production.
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

  // ---- question kinds ----
  // A question is multiple choice ({o, a}: `a` is the index of the right option) unless it has `k`:
  //   k: 'text'  — the learner types the answer; `accept` lists every right one. Case and repeated spaces are
  //                ignored; cs: 1 keeps the case, sp: 0 ignores every space (for code).
  //   k: 'order' — `o` holds the steps in the right order; the learner arranges a shuffled copy.
  // An answer is the option index, the typed string, or the arrangement (original indexes, top to bottom).
  J.norm = function(q, s){
    s = String(s == null ? '' : s).replace(/[\u200e\u200f\u00a0]/g, ' ').replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u0660-\u0669]/g, function(d){ return String(d.charCodeAt(0) - 0x660); }).replace(/\s+/g, ' ').trim();
    if(q && q.sp === 0) s = s.replace(/\s+/g, '');
    return q && q.cs ? s : s.toLowerCase();
  };
  J.right = function(q, ans){
    if(!q || ans == null) return false;
    if(q.k === 'text') return typeof ans === 'string' && (q.accept || []).some(function(a){ return J.norm(q, a) === J.norm(q, ans); });
    if(q.k === 'order') return Array.isArray(ans) && ans.length === q.o.length && ans.every(function(v, i){ return v === i; });
    return ans === q.a;
  };
  // has the learner given an answer at all (a test is sent only when every question has one)
  J.answered = function(q, ans){
    if(q && q.k === 'text') return typeof ans === 'string' && ans.trim() !== '';
    if(q && q.k === 'order') return Array.isArray(ans);
    return ans != null;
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
    // a week written to the full standard has a bank of 40 or more, and its test asks 15 of them
    testN: function(size){ return size >= 40 ? 15 : J.rules.TEST_N; },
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
    // A study day is done when every practice task is checked, every graded drill is passed
    // and at least 60% of its quiz is right.
    quizRight: function(day, answers){
      answers = answers || {};
      return (day.quiz || []).filter(function(q, i){ return J.right(q, answers['q' + day.key + '_' + i]); }).length;
    },
    drillKey: function(day, i){ return 'dr' + day.key + '_' + i; },
    drillsDone: function(day, done){
      done = done || {};
      return (day.drills || []).filter(function(_, i){ return !!done[J.rules.drillKey(day, i)]; }).length;
    },
    dayDone: function(day, done, answers){
      done = done || {};
      var ok = (day.practice || []).every(function(_, i){ return !!done['p' + day.key + '_' + i]; });
      var n = (day.quiz || []).length;
      return ok && J.rules.drillsDone(day, done) === (day.drills || []).length && J.rules.quizRight(day, answers) >= Math.ceil(n * J.rules.DAY_PASS);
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


  // ---- what console.log shows, for the examples (code-app.js) and the drills: both sources are copied into the sandbox ----
  // prints a value as Node.js prints it: { name: 'Sara', tags: [ 'a', 'b' ] }; the source is copied into the frame, so it uses nothing from outside
  function inspect(x){
    var seen = [], deepest = 0;
    function key(k){ return typeof k === 'symbol' ? '[' + String(k) + ']' : /^[A-Za-z_$][\w$]*$/.test(k) ? k : quote(k); }
    function quote(s){ var q = s.indexOf("'") === -1 ? "'" : s.indexOf('"') === -1 ? '"' : s.indexOf('`') === -1 ? '`' : "'"; return q + s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\t/g, '\\t').replace(/\r/g, '\\r').split(q).join(q === "'" ? "\\'" : q) + q; }
    // one line when it is short and shallow, otherwise one entry per line; long lists in rows (the layout of Node.js util.inspect, MIT)
    function rows(parts, numbers, pad){
      var last = parts.length > 100 ? parts[100] : '', total = 0, max = 0, n = Math.min(parts.length, 100);   // '... 20 more items' has a line of its own
      parts.slice(0, n).forEach(function(p){ total += p.length + 2; max = Math.max(max, p.length); });
      var cell = max + 2;
      if(!(cell * 3 + pad.length < 80 && (total / cell > 5 || max <= 6))) return parts;
      var bias = Math.max(cell - 3 - Math.sqrt(cell - total / n), 1), cols = Math.min(Math.round(Math.sqrt(2.5 * bias * n) / bias), Math.floor((80 - pad.length) / cell), 12), wide = [], out = [];
      if(cols <= 1) return parts;
      for(var i = 0; i < cols; i++){ var w = 0; for(var j = i; j < n; j += cols) w = Math.max(w, parts[j].length); wide.push(w + 2); }
      for(i = 0; i < n; i += cols){
        var line = '', end = Math.min(i + cols, n) - 1;
        for(j = i; j < end; j++) line += numbers ? (parts[j] + ', ').padStart(wide[j - i]) : (parts[j] + ', ').padEnd(wide[j - i]);
        out.push(line + (numbers ? parts[j].padStart(wide[j - i] - 2) : parts[j]));
      }
      if(last) out.push(last);
      return out;
    }
    function wrap(open, parts, close, pad, depth, list){
      if(!parts.length) return open + close;
      var n = parts.length, lines = list && n > 6 ? rows(parts, list.every(function(v){ return typeof v === 'number' || typeof v === 'bigint'; }), pad) : parts;
      if(deepest - depth < 3 && lines.length === n){
        var size = lines.reduce(function(a, p){ return a + p.length; }, 0) + 2 * n + pad.length + open.length + 10;
        if(size <= 80 && lines.join('').indexOf('\n') === -1) return open + ' ' + lines.join(', ') + ' ' + close;
      }
      return open + '\n' + lines.map(function(p){ return pad + '  ' + p; }).join(',\n') + '\n' + pad + close;
    }
    function go(v, pad, depth){
      if(typeof v === 'string') return quote(v);
      if(Object.is(v, -0)) return '-0';
      if(typeof v === 'bigint') return v + 'n';
      if(typeof v === 'function') return /^class\b/.test(Function.prototype.toString.call(v)) ? '[class ' + (v.name || '(anonymous)') + ']' : '[Function' + (v.name ? ': ' + v.name : ' (anonymous)') + ']';
      if(v === null || typeof v !== 'object') return String(v);
      var tag = Object.prototype.toString.call(v).slice(8, -1), proto = Object.getPrototypeOf(v), name = proto === null ? '[Object: null prototype]' : (proto.constructor && proto.constructor.name) || '';
      if(tag === 'Error' || tag === 'DOMException') return String(v.stack && v.stack.indexOf(v.name) === -1 ? v.name + ': ' + v.message : v.name + (v.message ? ': ' + v.message : ''));
      if(tag === 'Date') return isNaN(v) ? 'Invalid Date' : v.toISOString();
      if(tag === 'RegExp') return String(v);
      if(tag === 'Promise') return 'Promise { <pending> }';
      if(v.nodeType === 1 && v.outerHTML) return v.outerHTML.length > 120 ? v.outerHTML.slice(0, 117) + '...' : v.outerHTML;
      if(seen.indexOf(v) !== -1) return '[Circular *1]';
      if(depth > 2) return Array.isArray(v) ? '[Array]' : '[' + (name || 'Object') + ']';
      seen.push(v); deepest = depth;
      var next = pad + '  ', parts = [], out;
      if(Array.isArray(v) || /^(Uint|Int|Float|BigInt|BigUint)\d+(Clamped)?Array$/.test(tag)){
        var holes = 0;
        for(var i = 0; i < v.length && i < 100; i++){
          if(!(i in v)){ holes++; continue; }
          if(holes){ parts.push('<' + holes + ' empty item' + (holes > 1 ? 's' : '') + '>'); holes = 0; }
          parts.push(go(v[i], next, depth + 1));
        }
        if(holes) parts.push('<' + holes + ' empty item' + (holes > 1 ? 's' : '') + '>');
        if(v.length > 100) parts.push('... ' + (v.length - 100) + ' more item' + (v.length > 101 ? 's' : ''));
        if(Array.isArray(v)) Object.keys(v).forEach(function(k){ if(!/^\d+$/.test(k)) parts.push(key(k) + ': ' + go(v[k], next, depth + 1)); });
        out = wrap((Array.isArray(v) ? '' : tag + '(' + v.length + ') ') + '[', parts, ']', pad, depth, Array.isArray(v) ? v : Array.from(v));
      }else if(tag === 'Map' || tag === 'Set'){
        v.forEach(function(val, k){ parts.push((tag === 'Map' ? go(k, next, depth + 1) + ' => ' : '') + go(val, next, depth + 1)); });
        out = wrap(tag + '(' + v.size + ') {', parts, '}', pad, depth);
      }else{
        Object.keys(v).concat(Object.getOwnPropertySymbols(v)).forEach(function(k){
          var d = Object.getOwnPropertyDescriptor(v, k);
          parts.push(key(k) + ': ' + (d.get || d.set ? (d.get ? (d.set ? '[Getter/Setter]' : '[Getter]') : '[Setter]') : go(v[k], next, depth + 1)));
        });
        out = wrap((name && name !== 'Object' ? name + ' ' : '') + '{', parts, '}', pad, depth);
      }
      seen.pop();
      return out;
    }
    return typeof x === 'string' ? x : go(x, '', 0);
  }
  // the console of an example on the page: send(kind, text) gets one line; kinds: log, warn, err. Needs inspect() beside it
  function makeConsole(send){
    var depth = '', counts = {}, timers = {};
    function say(kind){
      return function(){
        var a = Array.prototype.slice.call(arguments), i = 0, first = a[0];
        if(typeof first === 'string' && a.length > 1 && /%[sdifoOj]/.test(first)){
          first = first.replace(/%([sdifoOj%])/g, function(m, f){
            if(f === '%') return '%';
            if(i + 1 >= a.length) return m;
            var v = a[++i];
            return f === 's' ? (typeof v === 'object' ? inspect(v) : String(v)) : f === 'd' ? String(Number(v)) : f === 'i' ? String(parseInt(v, 10)) : f === 'f' ? String(parseFloat(v)) : f === 'j' ? JSON.stringify(v) : inspect(v);
          });
          a = [first].concat(a.slice(i + 1));
        }
        send(kind, a.map(inspect).join(' ').split('\n').map(function(l){ return depth + l; }).join('\n'));
      };
    }
    var con = { log: say('log'), info: say('log'), debug: say('log'), warn: say('warn'), error: say('err') };
    con.dir = function(x){ con.log(x); };
    con.group = function(){ if(arguments.length) con.log.apply(null, arguments); depth += '  '; };
    con.groupCollapsed = con.group;
    con.groupEnd = function(){ depth = depth.slice(2); };
    con.count = function(name){ name = name === undefined ? 'default' : String(name); counts[name] = (counts[name] || 0) + 1; con.log(name + ': ' + counts[name]); };
    con.countReset = function(name){ counts[name === undefined ? 'default' : String(name)] = 0; };
    con.time = function(name){ timers[name === undefined ? 'default' : String(name)] = performance.now(); };
    con.timeLog = function(name){ name = name === undefined ? 'default' : String(name); if(name in timers) con.log(name + ': ' + (performance.now() - timers[name]).toFixed(2) + 'ms'); };
    con.timeEnd = function(name){ con.timeLog(name); delete timers[name === undefined ? 'default' : String(name)]; };
    con.assert = function(ok){ if(!ok){ var a = Array.prototype.slice.call(arguments, 1); con.error.apply(null, a.length ? ['Assertion failed:'].concat(a) : ['Assertion failed']); } };
    con.trace = function(){ con.error.apply(null, ['Trace:'].concat(Array.prototype.slice.call(arguments))); };
    con.clear = function(){};
    con.table = function(data, only){
      if(data === null || typeof data !== 'object') return con.log(data);
      var rows = data instanceof Map ? Array.from(data) : data instanceof Set ? Array.from(data) : data, heads = [], plain = false, lines = [];
      Object.keys(rows).forEach(function(k){
        var r = rows[k];
        if(r !== null && typeof r === 'object') Object.keys(r).forEach(function(c){ if(heads.indexOf(c) === -1) heads.push(c); }); else plain = true;
        lines.push([k, r]);
      });
      if(only) heads = only;
      var cell = function(v){ return v !== null && typeof v === 'object' ? '[' + (Array.isArray(v) ? 'Array' : 'Object') + ']' : typeof v === 'string' ? inspect([v]).slice(2, -2) : inspect(v); };
      var grid = [['(index)'].concat(heads, plain ? ['Values'] : [])].concat(lines.map(function(l){
        var r = l[1], obj = r !== null && typeof r === 'object';
        return [l[0]].concat(heads.map(function(h){ return obj && h in r ? cell(r[h]) : ''; }), plain ? [obj ? '' : cell(r)] : []);
      }));
      var wide = grid[0].map(function(_, c){ return Math.max.apply(null, grid.map(function(r){ return r[c].length; })) + 2; });
      var bar = function(a, b, c){ return a + wide.map(function(w){ return '\u2500'.repeat(w); }).join(b) + c; };
      var row = function(r){ return '\u2502' + r.map(function(t, c){ return (' ' + t).padEnd(wide[c]); }).join('\u2502') + '\u2502'; };
      con.log([bar('\u250c', '\u252c', '\u2510'), row(grid[0]), bar('\u251c', '\u253c', '\u2524')].concat(grid.slice(1).map(row), [bar('\u2514', '\u2534', '\u2518')]).join('\n'));
    };
    return con;
  }

  // ================= code exercises =================
  // A week may carry `exercises` (content/<track>/exercises): code the learner writes and «تحقّق» grades.
  // check: {out: 'expected output'} or {test: 'assertions run after the learner’s code'}. A pass is saved as
  // done['exwNN_<position>']; these keys count for no unlock rule. tools/test_exercises.js uses the same functions.
  //
  // A study day may carry `drills`: graded practice of several kinds, saved as done['dr<dayKey>_<position>'].
  //   kind 'js' / 'py' — code, checked like a week exercise (`input` makes it the body of an n8n Code node)
  //   kind 'expr'      — an n8n expression, evaluated on sample items (assets/js/lab-expr.js)
  //   kind 'json'      — JSON the learner writes or repairs; it must parse to `expect`
  //   kind 'cmd'       — a terminal command the learner types; it must be one of `accept`, or match every regex of `re`
  //   kind 'cron'      — a cron expression (5 fields); it must fire at every time of `fire` and at none of `skip` ('YYYY-MM-DD HH:MM')
  //   kind 'sql'       — a query run on a fresh in-memory database built from `schema` (sql.js, which is SQLite); its last result
  //                      must hold the rows of the solution's (in order when the solution has ORDER BY, or as `ordered` says);
  //                      `verify` is a SELECT run after both, for the drills that change data (INSERT, UPDATE, DELETE);
  //                      `after` holds statements run before `verify`, each allowed to fail (rows a constraint must refuse)
  //   kind 'css'       — a CSS selector run on the drill's `html` snippet; it must pick the elements of the solution's selector
  //                      (compared by their text, or by the attribute `attr`), in the same order
  //   kind 'page'      — a web page the learner writes a `part` of: 'html', 'css' or 'js' (the rest comes from `html` and `css` of the
  //                      drill). The page is shown, and check.test looks at it in the same sandboxed frame (X.pageRun); `w` is its width
  //   kind 'ts'        — TypeScript (assets/js/tsrun.js): the real compiler must find no error in the code together with check.test, where a line
  //                      under `// @ts-expect-error why` must be refused; then the JavaScript that is left is checked like a js drill.
  //                      `ts` holds compiler options on top of strict
  //   kind 'test'      — tests in the style of Vitest (assets/js/vtrun.js). `given` holds the ready files (each after a line «// name.js») and the learner
  //                      writes `file`. When that is a test file, `broken` lists changes [{why, from, to}] to the ready files: the tests must pass on
  //                      the right code, and at least one must fail on every broken version. When it is not, `given` holds the tests to satisfy
  //   kind 'n8n'       — a workflow the learner finishes in their own n8n; the site sends it `cases` and checks the replies
  //   kind 'ping'      — passes when the learner's n8n answers (the check that the installation works)
  function canonical(v){
    if(Array.isArray(v)) return '[' + v.map(canonical).join(',') + ']';
    if(v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function(k){ return JSON.stringify(k) + ':' + canonical(v[k]); }).join(',') + '}';
    return JSON.stringify(v === undefined ? null : v);
  }
  var X = J.exercise = {
    canon: canonical,
    // an expression drill: `cases` is [{input: [json…], expect}], or one input/expect on the drill itself;
    // `match` (a regex source) stands in for expect when the value changes from day to day
    exprCases: function(x){ return x.cases || [{ input: x.input || [{}], expect: x.expect, match: x.match }]; },
    exprPass: function(c, value){ return c.match ? new RegExp(c.match).test(String(value)) : canonical(value) === canonical(c.expect); },
    // got: one {v} or {e} per case, as the worker returns them → {pass, out, error}
    exprResult: function(cases, got){
      var bad = 0, lines = (got || []).map(function(g, i){
        var ok = !g.e && X.exprPass(cases[i], g.v);
        if(!ok) bad++;
        return (ok ? '✓ ' : '✗ ') + (g.e ? g.e : JSON.stringify(g.v)) + (ok || g.e || cases[i].match ? '' : '   ≠   ' + JSON.stringify(cases[i].expect));
      });
      return { pass: !bad && lines.length === cases.length, out: lines.join('\n'), error: '' };
    },
    // a JSON drill: what the learner wrote must parse and equal `expect` (key order and spacing do not matter)
    jsonCheck: function(x, text){
      var v;
      try{ v = JSON.parse(text); }catch(e){ return { ok: false, pass: false, out: '', error: e.message }; }
      return { ok: true, pass: canonical(v) === canonical(x.expect), out: JSON.stringify(v, null, 2), error: '' };
    },
    // a command drill: spaces are collapsed and a copied prompt sign is dropped; `accept` lists whole commands, `re` regex sources that must all match
    cmdNorm: function(s){ return String(s == null ? '' : s).replace(/^\s*(PS [^>]*>|[$>])\s+/, '').trim().replace(/\s+/g, ' '); },
    cmdCheck: function(x, text){
      var t = X.cmdNorm(text), re = x.re || [];
      var pass = !!t && ((x.accept || []).some(function(a){ return X.cmdNorm(a) === t; }) || (re.length > 0 && re.every(function(r){ return new RegExp(r).test(t); })));
      return { ok: true, pass: pass, out: '', error: '' };
    },
    // an English drill: the learner types a sentence. Small letters, commas, full stops and short forms (don't / do not) make no difference;
    // a question mark does. `strict` compares the text as it is, for drills that teach capitals and punctuation.
    enTidy: function(s){ return String(s == null ? '' : s).replace(/[\u2018\u2019\u02bc`]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, ' ').trim(); },
    enWords: function(s){
      var t = ' ' + X.enTidy(s).toLowerCase() + ' ';
      t = t.replace(/\b(can't|cannot)\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\blet's\b/g, 'let us').replace(/n't\b/g, ' not')
        .replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/\bi'm\b/g, 'i am')
        .replace(/\b(it|he|she|that|there|here|what|where|who|how)'s\b/g, '$1 is');
      return t.replace(/\?/g, ' ? ').replace(/["()]/g, ' ').replace(/[,.;:!]+(?=\s)/g, ' ').trim().split(/\s+/).filter(Boolean);
    },
    // which words of `mine` fit `want`, in order (longest common part): [] marks a word that does not fit, ___ a missing one
    enMarks: function(mine, want){
      var n = mine.length, m = want.length, t = [], i, j;
      for(i = n; i >= 0; i--){ t[i] = []; for(j = m; j >= 0; j--) t[i][j] = i === n || j === m ? 0 : mine[i] === want[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]); }
      var out = [], extra = [], miss = 0;
      var flush = function(){ if(extra.length) out.push('[' + extra.join(' ') + ']'); if(miss > extra.length) out.push('___'); extra = []; miss = 0; };
      i = j = 0;
      while(i < n || j < m){
        if(i < n && j < m && mine[i] === want[j]){ flush(); out.push(mine[i]); i++; j++; }
        else if(j >= m || (i < n && t[i + 1][j] >= t[i][j + 1])) extra.push(mine[i++]);
        else { miss++; j++; }
      }
      flush();
      return { fit: t[0][0], text: out.join(' ').replace(/ \?/g, '?') };
    },
    // free writing (`rules`): the site checks a few points, not the whole grammar → [{ok, say}]
    enRules: function(x, text){
      var t = X.enTidy(text), raw = String(text == null ? '' : text).replace(/[\u2018\u2019\u02bc]/g, "'").replace(/[\u201c\u201d]/g, '"').trim();
      return x.rules.map(function(r){ return { ok: !!t && new RegExp(r.re, r.cs ? 'm' : 'im').test(raw) !== !!r.not, say: r.say }; });
    },
    enCheck: function(x, text){
      if(x.rules){ var list = X.enRules(x, text); return { ok: true, pass: list.every(function(r){ return r.ok; }), out: '', error: '', rules: list }; }
      var mine = X.enWords(text), tidy = X.enTidy(text), best = null, loose = false;
      if(!mine.length || mine.length > 200) return { ok: true, pass: false, out: '', error: '' };
      for(var k = 0; k < x.accept.length; k++){
        var want = X.enWords(x.accept[k]);
        if(mine.join(' ') === want.join(' ')){ loose = true; if(!x.strict || X.enTidy(x.accept[k]) === tidy) return { ok: true, pass: true, out: '', error: '' }; }
        var r = X.enMarks(mine, want), score = r.fit * 2 - want.length - mine.length;
        if(!best || score > best.score) best = { score: score, text: r.text };
      }
      var spot = (x.spot || []).filter(function(s){ return new RegExp(s.re, 'i').test(tidy); })[0];
      return { ok: true, pass: false, out: loose ? '' : best.text, error: '', loose: loose, spot: spot ? spot.say : null };
    },
    // a cron drill: minute hour day-of-month month day-of-week, with *, lists, ranges, steps and the names MON… JAN…
    cronParse: function(text){
      var f = String(text == null ? '' : text).trim().split(/\s+/), NAMES = [null, null, null, 'JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC', 'SUN MON TUE WED THU FRI SAT'];
      var LO = [0, 0, 1, 1, 0], HI = [59, 23, 31, 12, 7];
      if(f.length !== 5) return null;
      var out = [];
      for(var k = 0; k < 5; k++){
        var set = {}, any = f[k] === '*' || f[k] === '?', parts = f[k].toUpperCase().split(',');
        for(var p = 0; p < parts.length; p++){
          var m = /^(\*|[0-9A-Z]+(?:-[0-9A-Z]+)?)(?:\/(\d+))?$/.exec(parts[p]);
          if(!m) return null;
          var num = function(v){ if(/^\d+$/.test(v)) return +v; var i = NAMES[k] ? NAMES[k].split(' ').indexOf(v) : -1; return i < 0 ? NaN : i + (k === 3 ? 1 : 0); };
          var a, b, step = m[2] ? +m[2] : 1;
          if(m[1] === '*'){ a = LO[k]; b = HI[k]; } else { var r = m[1].split('-'); a = num(r[0]); b = r[1] != null ? num(r[1]) : (m[2] ? HI[k] : a); }
          if(isNaN(a) || isNaN(b) || a < LO[k] || b > HI[k] || a > b || !step) return null;
          for(var v = a; v <= b; v += step) set[k === 4 && v === 7 ? 0 : v] = 1;
        }
        out.push({ any: any, set: set });
      }
      return out;
    },
    cronFires: function(c, when){
      var m = /^(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d)$/.exec(when), d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      var v = [+m[5], +m[4], +m[3], +m[2], d.getUTCDay()], ok = function(k){ return !!c[k].set[v[k]]; };
      if(!ok(0) || !ok(1) || !ok(3)) return false;
      return c[2].any || c[4].any ? ok(2) && ok(4) : ok(2) || ok(4);   // both days restricted: either one is enough, as in cron
    },
    cronCheck: function(x, text){
      var c = X.cronParse(text), DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      if(!c) return { ok: false, pass: false, out: '', error: B('الـ cron يحتاج 5 خانات بينها مسافات: الدقيقة، الساعة، يوم الشهر، الشهر، يوم الأسبوع.', 'A cron needs 5 fields separated by spaces: minute, hour, day of month, month, day of week.') };
      var bad = 0, line = function(t, want){ var got = X.cronFires(c, t), d = new Date(t.slice(0, 10) + 'T00:00:00Z'); if(got !== want) bad++; return (got === want ? '✓ ' : '✗ ') + t + ' ' + DAYS[d.getUTCDay()] + '  ' + (got ? 'runs' : '—') + (got === want ? '' : (want ? '   (must run)' : '   (must not run)')); };
      var lines = (x.fire || []).map(function(t){ return line(t, true); }).concat((x.skip || []).map(function(t){ return line(t, false); }));
      return { ok: true, pass: !bad, out: lines.join('\n'), error: '' };
    },
    // CSS selectors: `parse` turns an HTML string into a document (DOMParser in the page, jsdom in the tests)
    cssPick: function(doc, selector, attr){
      return [].map.call(doc.querySelectorAll(selector), function(el){ return attr ? String(el.getAttribute(attr)) : String(el.textContent || '').replace(/\s+/g, ' ').trim(); });
    },
    cssCheck: function(parse, x, code){
      var sel = String(code || '').trim();
      if(!sel) return { pass: false, out: '', error: B('اكتب الـ selector أولاً.', 'Write the selector first.') };
      var doc = parse(x.html), mine, want;
      try{ mine = X.cssPick(doc, sel, x.attr); }catch(e){ return { pass: false, out: '', error: B('هذا ليس selector صحيحاً: ', 'This is not a valid selector: ') + sel }; }
      want = X.cssPick(doc, x.solution, x.attr);
      var same = mine.length === want.length && mine.every(function(v, i){ return v === want[i]; });
      var list = function(a){ return a.length ? a.map(function(v, i){ return (i + 1) + '. ' + v; }).join('\n') : B('(لا عناصر)', '(no elements)'); };
      return { pass: same, out: list(mine) + (same ? '' : '\n\n' + B('المتوقع:', 'Expected:') + '\n' + list(want)), error: '' };
    },
    // SQL: `SQL` is the sql.js module (the page loads it; the tests use the npm package)
    sqlRows: function(r){ return r ? r.values.map(function(v){ return JSON.stringify(v.map(function(c){ return typeof c === 'number' ? Math.round(c * 100) / 100 : c; })); }) : []; },
    sqlText: function(r){
      if(!r) return B('(لا صفوف)', '(no rows)');
      return r.columns.join(' | ') + '\n' + r.values.slice(0, 30).map(function(v){ return v.map(function(c){ return c === null ? 'NULL' : c; }).join(' | '); }).join('\n') + (r.values.length > 30 ? '\n…' : '');
    },
    sqlCheck: function(SQL, x, code){
      if(!String(code || '').trim()) return { pass: false, out: '', error: B('اكتب الاستعلام أولاً.', 'Write the query first.') };
      var run = function(q){
        var db = new SQL.Database();
        try{ db.run((x.schema || []).join('\n')); var r = db.exec(q); (x.after || []).forEach(function(s){ try{ db.run(s); }catch(e){} }); if(x.verify) r = db.exec(x.verify); return { r: r[r.length - 1] || null }; }
        catch(e){ return { e: String(e && e.message || e) }; }
        finally{ db.close(); }
      };
      var mine = run(code), want = run(x.solution);
      if(mine.e) return { pass: false, out: '', error: mine.e };
      if(want.e) return { pass: false, out: '', error: 'solution: ' + want.e };
      var ordered = x.ordered != null ? !!x.ordered : /order\s+by/i.test(x.solution), a = X.sqlRows(mine.r), b = X.sqlRows(want.r);
      if(!ordered){ a.sort(); b.sort(); }
      var same = !mine.r === !want.r && (!mine.r || (mine.r.columns.length === want.r.columns.length && a.length === b.length && a.every(function(row, i){ return row === b[i]; })));
      return { pass: same, out: X.sqlText(mine.r) + (same ? '' : '\n\n' + B('المتوقع:', 'Expected:') + '\n' + X.sqlText(want.r)), error: '' };
    },
    // a TypeScript drill whose types are right: the JavaScript that is left, with the learner's own text for the test to look at
    tsJob: function(t, code){ return { code: t.js, test: 'const yourCode = ' + JSON.stringify(code) + ';\n' + t.testJs }; },
    // a drill on tests: the job for the runner (V is window.VTRUN), then what the learner is told about it
    testJob: function(x, code, V){
      var given = V.split(x.given || '', 'main.js'), mine = [x.file, String(code || '').replace(/\r\n?/g, '\n')];
      var change = function(b){ return given.map(function(f){ return [f[0], f[1].split(b.from).join(b.to)]; }).concat([mine]); };
      return { files: given.concat([mine]), broken: x.broken ? x.broken.map(change) : null, timeout: 1000, no: testWords() };
    },
    testResult: function(x, r){
      var out = String(r.out || '');
      if(r.error && r.out === undefined) return { pass: false, out: '', error: r.error };
      if(!r.ok) return { pass: false, out: out, error: x.broken ? B('الكود المُعطى صحيح، واختباراتك لا تنجح معه. اقرأ الرسائل في الأسفل.', 'The given code is right, and your tests do not pass on it. Read the messages below.') : B('لم تنجح كل الاختبارات. اقرأ الرسائل في الأسفل.', 'Not all of the tests pass. Read the messages below.') };
      if(!r.tests) return { pass: false, out: out, error: B('لم يعمل أي اختبار.', 'No test ran.') };
      if(!x.broken) return { pass: true, out: out, error: '' };
      var missed = r.missed || [], rows = x.broken.map(function(b, i){ return (missed.indexOf(i) === -1 ? ' ✓ ' : ' ✗ ') + J.L(b.why).replace(/`/g, ''); });
      return { pass: !missed.length, out: out + '\n\n' + B('ثم شغّلنا اختباراتك على نسخ فيها خطأ (✓ لاحظته، ✗ لم تلاحظه):', 'Then your tests ran on versions with a mistake in them (✓ noticed, ✗ not noticed):') + '\n' + rows.join('\n'),
        error: missed.length ? B('تنجح اختباراتك مع الكود الصحيح، لكنها لم تلاحظ ' + missed.length + ' من ' + x.broken.length + ' أخطاء. انظر القائمة في آخر التقرير.', 'Your tests pass on the right code, but they did not notice ' + missed.length + ' of ' + x.broken.length + ' mistakes. See the list at the end of the report.') : '' };
    },
    key: function(n, i){ return 'exw' + pad(n) + '_' + i; },
    // Python: the assertions follow the code, and the mark is printed only if the run got to the end
    // check.file: the learner writes a file (their own tests, for one); it is saved under that name, and the check runs it
    pySource: function(code, check, mark){
      var first = check.file ? 'with open(' + JSON.stringify(check.file) + ', "w", encoding="utf-8") as _f:\n    _f.write(' + JSON.stringify(code) + ')' : code;
      return first + '\n' + (check.test || '') + '\nprint("' + mark + '")\n';
    },
    pyResult: function(r, mark){
      var out = String(r.out || ''), end = out.lastIndexOf(mark);
      if(end !== -1) out = out.slice(0, end) + out.slice(end + mark.length);
      return { ok: !!r.ok && end !== -1, out: out, error: r.error || '' };
    },
    // JavaScript: runs one job {code, test, input} → {ok, out, error}. Its source is copied into a worker inside
    // the sandboxed runner frame (X.jsSource), so it must not use anything else from this file.
    // `input` (n8n Code node): the code is a function body that gets $input, $json, items and returns `result`.
    runJs: async function(job){
      var out = [], ended = false;
      function canon(v){
        if(Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
        if(v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function(k){ return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
        return typeof v === 'number' ? String(v) : String(JSON.stringify(v));
      }
      function expect(got, want, label){ if(canon(got) !== canon(want)) {
        var w = inspect(want), g = inspect(got);
        if(w === g){ w = inspect([want]).slice(2, -2); g = inspect([got]).slice(2, -2); }   // 'expected 5, got 5' says nothing when one of them is the text '5'
        throw new Error((label ? label + ' → ' : '') + 'expected ' + w + ', got ' + g);
      } }
      function assert(value, label){ if(!value) throw new Error(label || 'assertion failed'); }
      var con = makeConsole(function(kind, text){ out.push(text); });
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
    // ---- page drills: the learner's HTML, CSS or JavaScript in a real page ----
    // the document that is shown; a whole page (<!doctype html>…) is taken as it was written. JavaScript is not in it: pageRun adds it
    pageDoc: function(x, code){
      var part = x.part || 'html', html = part === 'html' ? String(code || '') : x.html || '', css = (x.css || '') + (part === 'css' ? '\n' + (code || '') : '');
      if(/<!doctype|<html[\s>]/i.test(html)) return css ? html.replace(/<\/head>/i, function(m){ return '<style>\n' + css + '\n</style>\n' + m; }) : html;
      return '<!doctype html>\n<html lang="' + (x.dir === 'rtl' ? 'ar" dir="rtl' : 'en') + '">\n<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Page</title>\n' +
        '<style>body { font: 16px/1.5 system-ui, sans-serif; margin: 12px; }\n' + css + '\n</style></head>\n<body>\n' + html + '\n</body>\n</html>';
    },
    // runs inside the page (its source is sent there by pageSource): adds the learner's script, then runs the test
    pageRun: async function(job, done){
      var out = [], err = null;
      function canon(v){
        if(Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
        if(v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function(k){ return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
        return typeof v === 'number' ? String(v) : String(JSON.stringify(v));
      }
      function fail(text){ throw new Error(text); }
      function expect(got, want, label){ if(canon(got) !== canon(want)) fail((label ? label + ' → ' : '') + 'expected ' + inspect(want) + ', got ' + inspect(got)); }
      function assert(value, label){ if(!value) fail(label || 'assertion failed'); }
      function near(got, want, label, by){ if(!(Math.abs(got - want) <= (by == null ? 1 : by))) fail((label ? label + ' → ' : '') + 'expected about ' + want + ', got ' + Math.round(got * 10) / 10); }
      function $(s, root){ return (root || document).querySelector(s); }
      function $$(s, root){ return [].slice.call((root || document).querySelectorAll(s)); }
      function need(s, root){ return $(s, root) || fail('there is no ' + s + ' in the page'); }
      function text(el){ return String((typeof el === 'string' ? need(el) : el).textContent).replace(/\s+/g, ' ').trim(); }
      function css(el, prop){ return getComputedStyle(typeof el === 'string' ? need(el) : el).getPropertyValue(prop); }
      function box(el){ return (typeof el === 'string' ? need(el) : el).getBoundingClientRect(); }
      function click(el){ (typeof el === 'string' ? need(el) : el).click(); }
      function type(el, value){
        el = typeof el === 'string' ? need(el) : el; el.focus(); el.value = value;
        el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true }));
      }
      function key(el, name){
        el = typeof el === 'string' ? need(el) : el;
        el.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true })); el.dispatchEvent(new KeyboardEvent('keyup', { key: name, bubbles: true }));
      }
      function submit(el){ (typeof el === 'string' ? need(el) : el).requestSubmit(); }
      function wait(ms){ return new Promise(function(ok){ setTimeout(ok, ms || 0); }); }
      var con = makeConsole(function(kind, line){ out.push(line); });
      for(var k in con) console[k] = con[k];
      window.addEventListener('error', function(e){ if(!err && e.message) err = e.message.replace(/^Uncaught /, '') + (e.lineno ? ' (line ' + e.lineno + ')' : ''); });
      window.addEventListener('unhandledrejection', function(e){ if(!err) err = 'not caught: ' + String(e.reason); });
      try{
        if(job.js != null){ var s = document.createElement('script'); s.textContent = job.js; document.body.appendChild(s); }
        if(err) return done({ ok: false, out: out.join('\n'), error: err });
        var names = ['$', '$$', 'need', 'text', 'css', 'box', 'click', 'type', 'key', 'submit', 'wait', 'expect', 'assert', 'near', 'logs'];
        var AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
        await AsyncFunction.apply(null, names.concat(job.test)).apply(null, [$, $$, need, text, css, box, click, type, key, submit, wait, expect, assert, near, out]);
        done({ ok: !err, out: out.join('\n'), error: err || '' });
      }catch(e){ done({ ok: false, out: out.join('\n'), error: err || String(e && e.message || e) }); }
    },
    pageSource: function(x, code){
      var job = { test: x.check.test }; if(x.part === 'js') job.js = String(code || '');
      return '(function(){\n' + inspect + '\n' + makeConsole + '\n(' + X.pageRun + ')(' + JSON.stringify(job) + ', function(r){ parent.postMessage({ checked: r }, "*"); });\n})();';
    },
    jsSource: function(){ return inspect + '\n' + makeConsole + '\nvar run = ' + X.runJs + ';\n'; },
    consoleSource: function(){ return inspect + '\n' + makeConsole + '\n'; },
    norm: function(s){ return String(s == null ? '' : s).replace(/\r/g, '').split('\n').map(function(l){ return l.replace(/\s+$/, ''); }).join('\n').replace(/\n+$/, ''); },
    passed: function(check, r){ return !!r.ok && (check.out == null || X.norm(r.out) === X.norm(check.out)); }
  };

  function B(ar, en){ return window.LANG === 'en' ? en : ar; }
  // what the small copy of Vitest says about the things it does not have
  function testWords(){
    return { api: B('النسخة الصغيرة من Vitest في هذه الصفحة لا تعرف {x}. شغّل هذا الاختبار بـ Vitest على جهازك.', 'The small copy of Vitest on this page does not know {x}. Run this test with Vitest on your computer.'),
      module: B('لا توجد في هذه الصفحة وحدة اسمها {x}. شغّل هذا الاختبار بـ Vitest على جهازك.', 'This page has no module {x}. Run this test with Vitest on your computer.') };
  }

  // ================= UI (browser only) =================
  if(typeof document === 'undefined') return;

  function T(s){ return window.T ? window.T(s) : s; }
  function TF(s, v){
    return window.TF ? window.TF(s, v) : s.replace(/\{(\w+)\}/g, function(_, k){ return v && v[k] != null ? v[k] : ''; });
  }
  var L = J.L;
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
  // content text: `code` and **bold** (stars inside code stay as written, as in `2 ** 3`; bold text may hold code)
  function plain(s){
    var code = [];
    return String(s == null ? '' : s).split(/(`[^`]+`)/).map(function(p){
      return /^`[^`]+`$/.test(p) ? '\u0002' + (code.push(p.slice(1, -1)) - 1) + '\u0003' : window.SITE && SITE.dates ? SITE.dates(esc(p)) : esc(p);
    }).join('').replace(/\*\*([^*\n]+?)\*\*/g, '<b>$1</b>')
      .replace(/\u0002(\d+)\u0003/g, function(_, i){ return '<code>' + esc(code[i]) + '</code>'; });
  }
  function fmt(s){ return window.SITE && SITE.ltr ? SITE.ltr(s, plain(s)) : plain(s); }
  function qfmt(s){ return SITE.codeText(s, plain); }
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
  function isFull(n){ return (M.outline.full || []).indexOf(n) !== -1; }   // written to the full standard: graded drills, typed questions, a project kit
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
    var pt = (day.practice || []).length, qt = (day.quiz || []).length, xt = (day.drills || []).length;
    var p = (day.practice || []).filter(function(_, i){ return M.progress.done['p' + day.key + '_' + i]; }).length;
    var q = J.rules.quizRight(day, M.progress.answers), x = J.rules.drillsDone(day, M.progress.done);
    return { done: studyDone(day), pct: pt + qt + xt ? Math.round((p + q + x) / (pt + qt + xt) * 100) : 0, p: p, pt: pt, q: q, qt: qt, x: x, xt: xt };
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
          (n === M.selWeek ? ' aria-current="true"' : '') + '><span class="jr-wn">' + TF('الأسبوع {n}', { n: n }) + icon + (isFull(n) ? ' <span class="jr-full">' + esc(B('مكتمل', 'complete')) + '</span>' : '') + '</span><span class="jr-wt">' + fmt(L(o.weeks[n - 1])) + '</span></button>';
      }
      var eo = examOpen(m.n), ep = examPassed(m.n), eb = examAttempts(m.n).length ? Math.round(J.rules.best(examAttempts(m.n)) * 100) + '%' : '';
      h += '</div><button type="button" class="jr-exam' + (M.selExam === m.n ? ' sel' : '') + (ep ? ' done' : '') + (eo ? '' : ' locked') + '" data-exam="' + m.n + '"' +
        (M.selExam === m.n ? ' aria-current="true"' : '') + '>' + (m.n === LAST() ? '' + T('الامتحان النهائي') : '' + TF('امتحان الشهر {n}', { n: m.n })) +
        ' <span>' + (ep ? '✓ ' + eb : eo ? eb : '🔒') + '</span></button></div>';
    });
    M.side.innerHTML = h;
  }
  function weekHead(n, extra){
    return '<div class="jr-whead"><div class="jr-eyebrow mono">' + TF('الشهر {m} · الأسبوع {n} من {t}', { m: Math.ceil(n / 4), n: n, t: N() }) + '</div>' +
      '<h3>' + fmt(L(M.outline.weeks[n - 1])) + '</h3>' + (extra || '') + stdNote(n) + '</div>';
  }
  // says honestly which kind of week this is: complete (graded drills, typed questions, a project kit) or still the lighter first version
  function stdNote(n){
    if(!(M.outline.full || []).length || !isReady(n) || !weekOpen(n)) return '';
    var w = weekObj(n);
    return isFull(n)
      ? '<p class="sub-note jr-std">' + esc(B('أسبوع مكتمل: تمارين مصحَّحة آلياً، وأسئلة تكتب إجابتها، ومشروع له قائمة فحص وحل نموذجي.', 'A complete week: drills marked by the site, questions you type the answer to, and a project with a checklist and a worked solution.')) +
        (w && w.checked ? ' ' + esc(B('روجعت معلوماته على التوثيق الرسمي في ' + w.checked + '.', 'Its facts were checked against the official docs on ' + w.checked + '.')) : '') + '</p>'
      : '<p class="sub-note jr-std">' + esc(B('هذا الأسبوع ما زال بنسخته الأولى: شرح ومهام واختبار، دون تمارين مصحَّحة آلياً. يُطوَّر بالترتيب بعد الأسابيع المكتملة.', 'This week is still its first version: lessons, tasks and a test, without drills marked by the site. It is being upgraded in order, after the complete weeks.')) + '</p>';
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
      h += ask(q, { num: i + 1, attr: 'je', id: i, ans: res ? res.answers[i] : selOf(q, E.sel, i, id), final: !!res, seed: id, head: wk });
    });
    if(res){
      var ok = res.score / res.total >= J.rules.PASS;
      h += '<div class="jr-result ' + (ok ? 'pass' : 'fail') + '" role="status"><b>' + TF('درجتك: {s} من {t} ({p}%)', { s: res.score, t: res.total, p: Math.round(res.score / res.total * 100) }) + '</b> ' +
        (ok ? (m === LAST() ? T('نجحت في الامتحان النهائي 🎓 أتممت الرحلة كلها.') : T('نجحت في امتحان الشهر 🎉')) : T('ما زالت أقل من 70%. راجع الأسابيع التي جاءت منها الأسئلة الخاطئة، ثم جرّب مرة أخرى بأسئلة جديدة.')) + '</div>' +
        '<div class="jr-actions"><button type="button" class="ghost-btn" data-jeretake>' + T('امتحان جديد بأسئلة أخرى') + '</button></div>';
      if(ok && (m === 3 || m === 6)) h += '<p class="sub-note jr-exit">' + esc(B('هذه محطة خروج محترمة: من يتوقف هنا أتمّ جزءاً كاملاً. ', 'This is a respectable exit point: stopping here still leaves you with something whole. ')) +
        '<a href="progress.html#certs">' + esc(B('اطّلع على شارتك والمشروع المقترح', 'See your badge and the suggested project')) + '</a></p>';
      // English: every 3 months, an outside test says where you really are
      if(ok && M.track === 'english' && m % 3 === 0 && m < LAST()) h += '<p class="sub-note jr-cefr">' + esc(B('مرّت 3 أشهر: قِس مستواك الفعلي الآن باختبار خارجي مجاني، مثل ', 'Three months have passed: measure your real level now with a free external test, such as ')) +
        '<a href="https://www.efset.org/" target="_blank" rel="noopener">EF SET ↗</a>.</p>';
    }else{
      var picked = qs.filter(function(id, i){ return J.answered(J.question(M.track, id), E.sel[i]); }).length;
      h += '<div class="jr-actions"><button type="button" class="link-btn" data-jesubmit' + (picked === qs.length ? '' : ' disabled') + '>' + T('سلّم الاختبار') + '</button>' +
        '<span class="sub-note">' + TF('أجبت عن {a} من {n}', { a: picked, n: qs.length }) + '</span></div>';
    }
    if(m === LAST() && examPassed(m)){
      var at = list.filter(function(t){ return t.score / t.total >= J.rules.PASS; })[0];
      var tn = L(TRACK_NAME[M.track]), pct = Math.round(best * 100);
      h += '<div class="jr-cert" id="jrCert"><div class="jr-cert-t">' + B('إفادة إتمام ذاتي', 'Self-study completion record') + '</div>' +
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
    M.main.innerHTML = weekHead(n, '<p>' + fmt(L(w.goal)) + '</p>') +
      '<div class="day-tabs jr-days" id="jrTabs"></div><p class="lock-note" id="jrLock" hidden aria-live="polite"></p><div id="jrDay"></div>' + exHtml(w, 'w') +
      (window.SITE && SITE.commentsHtml ? SITE.commentsHtml(M.track + '-week-' + pad(n), L(w.title)) : '');
    renderTabs(w);
    renderDay(w);
    (w.exercises || []).forEach(function(_, i){ paintEx(w, 'w', i); });
  }
  function renderTabs(w){
    var el = document.getElementById('jrTabs');
    if(!el) return;
    el.innerHTML = w.days.map(function(day){
      var open = dayOpen(w, day.d), st = dayStat(w, day);
      return '<button type="button" class="day-tab' + (day.d === M.selDay ? ' sel' : '') + (st.done ? ' done' : '') + (open ? '' : ' locked') + '" data-day="' + day.d + '"' +
        (open ? '' : ' aria-disabled="true"') + '><span class="dn">' + (day.d === 6 ? T('يوم الاختبار') : TF('اليوم {d}', { d: day.d })) + (st.done ? ' ✓' : open ? '' : ' 🔒') + '</span>' +
        '<span class="dt">' + fmt(L(day.title)) + '</span><div class="mini-bar"><div class="mini-fill" style="width:' + st.pct + '%"></div></div></button>';
    }).join('');
  }
  // «Run» under an example marked run (1 = Python, 'html' = a page preview, 'js' = JavaScript with its console, 'test' = tests in the style of Vitest, 'ts' = TypeScript: its errors, then the console) when the page
  // gives opts.runCode; `html` on a js example is the page it runs in. «Edit» makes the code editable first.
  function runBar(x){
    if(!x.run || !M.opts.runCode) return '';
    var kind = x.run === 1 || x.run === true ? 'py' : String(x.run);
    return '<div class="jr-run"><button type="button" class="link-btn" data-jrun="' + esc(kind) + '"' + (x.html ? ' data-html="' + esc(x.html) + '"' : '') + (x.ts && x.run === 'ts' ? ' data-ts="' + esc(JSON.stringify(x.ts)) + '"' : '') + '>▶ ' + T(kind === 'html' ? 'اعرض' : 'شغّل') + '</button>' +
      '<button type="button" class="ghost-btn" data-jedit aria-pressed="false">' + T('عدّل الكود') + '</button>' + vsBtn(x) +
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
      (kinds.indexOf('ts') !== -1 ? ' ' + esc(B('تشغيل أمثلة TypeScript يحمّل نحو 1.2 ميغابايت في المرة الأولى.', 'Running TypeScript examples downloads about 1.2 MB the first time.')) : '') +
      ' <a href="privacy.html">' + esc(B('التفاصيل', 'Details')) + '</a></p>';
  }
  // content of the intensive hour (months 1–3, content/<track>/intensive)
  function deepTag(x){ return x && x.deep ? '<span class="deep-tag">' + T('ساعة التكثيف') + '</span> ' : ''; }
  // a Node.js example can't run in the page: say how to run it on your computer
  // «VS Code» opens the example (as edited on the page) in VS Code on the computer or vscode.dev: SITE.openInEditor
  var EXT = { css: 'css', html: 'html', js: 'js', jsx: 'jsx', ts: 'ts', sql: 'sql', py: 'py' };
  function extOf(x){
    if(!x || !(window.SITE && SITE.openInEditor)) return '';
    if(x.lang) return EXT[x.lang] || '';
    if(x.node) return x.ts ? 'ts' : 'mjs';
    if(x.run === 'html') return 'html';
    if(x.run === 'js' || x.run === 'test') return 'js';
    if(x.run === 'ts') return 'ts';
    if(x.run || M.track === 'python') return 'py';
    return '';
  }
  function vsBtn(x){ var e = extOf(x); return e ? '<button type="button" class="ghost-btn" data-jvs="' + e + '" title="' + T('افتح الكود في VS Code') + '">VS Code</button>' : ''; }
  // an example without «Run» still gets its own bar for the VS Code button
  function vsBar(x){ return x && !x.run && extOf(x) ? '<div class="jr-run">' + vsBtn(x) + '</div>' : ''; }
  function nodeNote(x){ return x && x.node && !x.run ? '<p class="sub-note node-note">⬢ ' + T(x.ts ? 'مثال TypeScript: احفظه في ملف main.ts على جهازك وشغّله بـ node main.ts (Node 23.6 أو أحدث)' : 'مثال Node.js: احفظه في ملف main.mjs على جهازك وشغّله بـ node main.mjs') + '</p>' : ''; }
  function block(step, title, body){
    return '<div class="sp-block"><h4><span class="step">' + step + '</span> ' + title + '</h4>' + body + '</div>';
  }
  function checkbox(id, label, more){
    return '<div class="task"><input type="checkbox" id="jr_' + id + '" data-jdone="' + id + '"' + (M.progress.done[id] ? ' checked' : '') + '>' +
      '<label for="jr_' + id + '">' + label + '</label>' + (more || '') + '</div>';
  }
  // under a practice task: what the learner should see when it is done right (see: a sentence, out: the exact output)
  function seeHtml(t){
    if(!t || (!t.see && !t.out)) return '';
    return '<details class="see"><summary>' + esc(B('النتيجة المتوقعة', 'What you should see')) + '</summary>' + (t.see ? (/\n/.test(L(t.see)) ? taskHtml(t.see) : '<p>' + fmt(L(t.see)) + '</p>') : '') +
      (t.out ? '<pre class="code" dir="ltr" tabindex="0">' + esc(L(t.out)) + '</pre>' : '') + '</details>';
  }
  function nextBtn(day){
    return '<button type="button" class="link-btn jr-next" data-jnext>' + (day.d === 5 ? T('يوم الاختبار') : TF('اليوم {d}', { d: day.d + 1 })) + ' ' + T('←') + '</button>';
  }
  function headStats(day, st){
    var min = day.minutes || (M.selWeek <= 12 ? 180 : 120);
    // a day longer than the chosen daily time is split into sessions
    var per = window.SITE && SITE.plan ? SITE.plan.goal() : 0, n = per ? Math.ceil(min / per) : 1;
    var split = n > 1 ? B(' · بسرعتك: ' + (n === 2 ? 'جلستان' : n + ' جلسات'), ' · ' + n + ' sessions at your pace') : '';
    return '' + B(min + ' دقيقة', min + ' min') + split + ' · ' +
      B('التطبيق ' + st.p + ' من ' + st.pt + (st.xt ? ' · التمارين ' + st.x + ' من ' + st.xt : '') + ' · الاختبار ' + st.q + ' من ' + st.qt, 'practice ' + st.p + '/' + st.pt + (st.xt ? ' · drills ' + st.x + '/' + st.xt : '') + ' · quiz ' + st.q + '/' + st.qt);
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
    h += '<div class="sp-head"><h3>' + TF('اليوم {d}', { d: day.d }) + ': ' + fmt(L(day.title)) + '</h3><p>' + fmt(L(day.goal)) + '</p>' +
      '<div class="mono day-stats">' + headStats(day, st) + '</div></div>';
    h += runNote(day);
    h += block(++step, T('افهم: الشرح مع أمثلة'), '<div class="learn-grid">' + day.learn.map(function(l){
      return '<div class="learn-card' + (l.deep ? ' deep' : '') + (M.track === 'english' ? ' prose' : '') + '"><div class="lh">' + deepTag(l) + fmt(L(l.h)) + '</div><div class="lp md-body">' + taskHtml(l.p) + '</div>' + (l.ex ? '<pre class="code" tabindex="0">' + esc(L(l.ex)) + '</pre>' + runBar(l) + vsBar(l) + nodeNote(l) : '') +
        (l.trap ? '<p class="trap"><b>' + esc(B('خطأ شائع:', 'A common mistake:')) + '</b> ' + fmt(L(l.trap)) + '</p>' : '') + '</div>';
    }).join('') + '</div>');
    h += block(++step, T('تمرّن بيدك'), '<div class="build-list">' + day.practice.map(function(t, i){
      return checkbox('p' + day.key + '_' + i, deepTag(t) + fmt(L(t)), seeHtml(t));
    }).join('') + '</div>');
    if(day.drills && day.drills.length){
      h += block(++step, esc(B('تمارين مصحَّحة', 'Graded drills')), '<p class="sub-note">' + esc(B('اكتب الحل واضغط «تحقّق»: الموقع يصحّحه فوراً. يجب اجتيازها كلها ليكتمل اليوم.', 'Write the answer and press «Check»: the site marks it at once. All of them must pass to finish the day.')) + '</p>' + exHtml(w, 'd'));
    }
    if(day.code && day.code.length){
      h += block(++step, T('انسخ واستخدم'), '<div class="phrase-grid">' + day.code.map(function(c, i){
        return '<div class="phrase-card"><div class="row"><div class="u">' + deepTag(c) + fmt(L(c.u)) + '</div><button type="button" class="copy-btn" data-jcopy="' + i + '">' + T('نسخ') + '</button></div>' +
          '<pre class="code" tabindex="0">' + esc(L(c.p)) + '</pre>' + runBar(c) + vsBar(c) + '</div>';
      }).join('') + '</div>');
    }
    h += block(++step, T('كلمات اليوم'), '<div class="vocab-grid">' + day.words.map(function(v){
      return '<div class="vocab-card"><div><div class="term">' + esc(v.t) + '</div><div class="mean">' + fmt(L(v.m)) + '</div>' +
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
    var qh = '<p class="sub-note">' + TF('تحتاج إلى {k} من {n} إجابة صحيحة، مع تعليم كل مهام «تمرّن بيدك»، ليُفتح اليوم التالي.', { k: need, n: day.quiz.length }) +
      (day.drills && day.drills.length ? ' ' + esc(B('ومع اجتياز التمارين المصحَّحة كلها.', 'And every graded drill passed.')) : '') + '</p>';
    qh += day.quiz.map(function(q, i){ return quizCard(q, i, 'q' + day.key + '_' + i, M.progress.answers['q' + day.key + '_' + i], 'jq'); }).join('');
    qh += '<div class="quiz-score">' + T('النتيجة:') + ' <b>' + st.q + ' / ' + st.qt + '</b>' +
      (answered ? ' <button type="button" class="ghost-btn" data-jreset>' + T('احذف الإجابات وأجب مرة أخرى') + '</button>' : '') + '</div>';
    h += block(++step, T('اختبار اليوم'), qh);
    if(st.done) h += nextBtn(day);
    h += feedbackRow(w, day);
    box.innerHTML = h;
    (day.drills || []).forEach(function(_, i){ paintEx(w, 'd', i); });
    if(day.check) paintEx(w, 'p', 0);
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
      btn('up', '' + esc(B('مفيد', 'Useful'))) + btn('down', '' + esc(B('غير مفيد', 'Not useful'))) +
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
  // One question card, for every kind of question.
  //   o.num   the number shown; o.attr 'jq' (day quiz) | 'jt' (weekly test) | 'je' (exam); o.id its id for the handlers
  //   o.ans   the answer: the final one when o.final, else what is picked or typed so far
  //   o.final show right/wrong and the explanation; o.go a «Check» button (the day quiz marks each question at once)
  //   o.seed  key of the stable shuffle; o.head html above the number
  function ask(q, o){
    var h = '<div class="q-card' + (q.k ? ' qk-' + q.k : '') + '">' + (o.head || '') + '<div class="qn">Q' + o.num + '</div><div class="qq">' + qfmt(L(q.q)) + '</div>';
    var ref = o.attr + ':' + o.id, ok = o.final && J.right(q, o.ans);
    if(q.k === 'text'){
      h += '<div class="q-in"><input type="text" class="q-text' + (o.final ? (ok ? ' right' : ' wrong') : '') + '" dir="' + (q.dir || 'ltr') + '" autocomplete="off" autocapitalize="off" spellcheck="false" data-qin="' + ref + '" value="' + esc(o.ans == null ? '' : o.ans) + '"' +
        ' aria-label="' + esc(B('إجابتك', 'Your answer')) + '"' + (o.final ? ' disabled' : '') + '>' +
        (o.go && !o.final ? '<button type="button" class="link-btn" data-qgo="' + ref + '">' + esc(B('تحقّق', 'Check')) + '</button>' : '') + '</div>';
      if(o.final && !ok) h += '<div class="q-answer">' + esc(B('الإجابة:', 'Answer:')) + ' <code dir="ltr">' + esc(q.accept[0]) + '</code></div>';
    }else if(q.k === 'order'){
      var arr = Array.isArray(o.ans) ? o.ans : orderStart(q, o.seed);
      h += '<ol class="q-order">' + arr.map(function(oi, pos){
        return '<li data-o="' + oi + '"><span class="q-step">' + qfmt(L(q.o[oi])) + '</span>' + (o.final ? '' : '<span class="q-move">' +
          '<button type="button" class="ghost-btn" data-qmv="' + ref + '" data-p="' + pos + '" data-d="-1" aria-label="' + esc(B('إلى الأعلى', 'Move up')) + '"' + (pos ? '' : ' disabled') + '>▲</button>' +
          '<button type="button" class="ghost-btn" data-qmv="' + ref + '" data-p="' + pos + '" data-d="1" aria-label="' + esc(B('إلى الأسفل', 'Move down')) + '"' + (pos < arr.length - 1 ? '' : ' disabled') + '>▼</button></span>') + '</li>';
      }).join('') + '</ol>';
      if(o.go && !o.final) h += '<div class="q-in"><button type="button" class="link-btn" data-qgo="' + ref + '">' + esc(B('تحقّق من الترتيب', 'Check the order')) + '</button></div>';
      if(o.final && !ok) h += '<div class="q-answer">' + esc(B('الترتيب الصحيح:', 'The right order:')) + '<ol>' + q.o.map(function(x){ return '<li>' + qfmt(L(x)) + '</li>'; }).join('') + '</ol></div>';
    }else{
      h += '<div class="q-opts">';
      optOrder(q, o.seed).forEach(function(oi){
        var cls = '', on = !o.final && o.ans === oi;
        if(o.final){ if(oi === q.a) cls = ' right'; else if(oi === o.ans) cls = ' wrong'; }
        h += '<button type="button" class="q-opt' + cls + (on ? ' picked' : '') + '" data-' + o.attr + '="' + o.id + '" data-o="' + oi + '"' + (o.final ? ' disabled' : o.go ? '' : ' aria-pressed="' + on + '"') + '>' + qfmt(L(q.o[oi])) + '</button>';
      });
      h += '</div>';
    }
    if(o.final) h += '<div class="q-why">' + (ok ? '✓ ' + T('صح.') + ' ' : '✗ ' + (q.k ? '' : T('الإجابة الصحيحة مظلَّلة بالأخضر.') + ' ')) + fmt(L(q.why)) + '</div>';
    return h + '</div>';
  }
  // the first arrangement of an order question: shuffled the same way every time, and never already right
  function orderStart(q, seed){
    var arr = window.SITE && SITE.order ? SITE.order(q.o.length, M.track + ':' + seed) : q.o.map(function(_, i){ return i; });
    if(arr.every(function(v, i){ return v === i; })) arr = arr.slice(1).concat(arr[0]);
    return arr;
  }
  J.ask = { html: ask, orderStart: orderStart };
  // in a test an order question starts answered: its first arrangement is the answer until the learner moves a step
  function selOf(q, sel, key, seed){
    if(q.k === 'order' && !Array.isArray(sel[key])) sel[key] = orderStart(q, seed);
    return sel[key];
  }
  // where the answer of a question lives before it is final: the day quiz, the weekly test, or the exam
  function pending(attr){ return attr === 'jq' ? M.pend : attr === 'je' ? (M.exam ? M.exam.sel : {}) : M.testSel; }
  function questionAt(attr, id){
    if(attr === 'je') return M.exam ? J.question(M.track, M.exam.qs[Number(id)]) : null;
    var w = weekObj(M.selWeek), day = w && w.days[M.selDay - 1];
    if(!day) return null;
    return attr === 'jt' ? (day.test || [])[Number(id)] : (day.quiz || [])[Number(String(id).split('_').pop())];
  }
  function quizCard(q, i, id, ans, kind, key){
    return ask(q, { num: i + 1, attr: kind, id: id, ans: ans == null ? M.pend[id] : ans, final: ans != null, go: kind === 'jq', seed: key || M.selWeek + ':' + id });
  }
  function skipAttempts(n){ return M.progress.tests['w' + pad(n) + '-skip'] || []; }
  // the same draw stays on screen until the attempt is sent
  function testDraw(w, day){
    var list = attempts(w.n).concat(skipAttempts(w.n)), key = M.track + ':' + w.n + ':' + list.length;
    if(!M.draw || M.draw.key !== key) M.draw = { key: key, qs: J.drawTest(day.test.length, list, Date.now() % 2147483647, J.rules.testN(day.test.length)) };
    return M.draw.qs;
  }
  function projectBlock(w, day){
    var id = M.track + ':w' + pad(w.n), saved = window.SITE && SITE.get ? (SITE.get('links') || {})[id] : null, url = saved && !saved.del ? saved.u : '';
    if(!/^https?:\/\//i.test(url || '')) url = '';
    var own = day.doneIf && day.doneIf.length;
    var checks = own ? day.doneIf.map(function(c){ return fmt(L(c)); }) : [B('يعمل من البداية إلى النهاية على بيانات تجريبية', 'It runs from start to finish on test data'),
      B('لا توجد كلمات سر أو مفاتيح داخل الملفات', 'No passwords or keys inside the files'),
      B('كتبت سطرين يشرحان ما يفعله وكيف أشغّله', 'I wrote two lines saying what it does and how to run it')];
    var kit = '';
    if(day.data) kit += '<details class="see"><summary>' + esc(B('بيانات تجريبية جاهزة', 'Ready test data')) + '</summary><pre class="code" dir="ltr" tabindex="0">' + esc(L(day.data)) + '</pre></details>';
    if(day.pitfalls && day.pitfalls.length) kit += '<details class="see"><summary>' + esc(B('أشهر الأخطاء في هذا المشروع', 'The usual mistakes in this project')) + '</summary><ul>' + day.pitfalls.map(function(x){ return '<li>' + fmt(L(x)) + '</li>'; }).join('') + '</ul></details>';
    if(day.check) kit += exHtml(w, 'p');
    if(day.solution) kit += '<details class="see"><summary>' + esc(B('حل نموذجي (افتحه بعد أن تحاول)', 'A worked solution (open it after you try)')) + '</summary>' + taskHtml(day.solution) +
      (day.solutionCode ? '<pre class="code" dir="ltr" tabindex="0">' + esc(L(day.solutionCode)) + '</pre>' : '') + '</details>';
    return '<div class="challenge"><div class="md-body">' + taskHtml(day.project) + '</div>' + (own ? '<p class="done-if"><b>' + esc(B('تم إذا:', 'Done when:')) + '</b></p>' : '') + '<div style="margin-top:10px">' +
      checks.map(function(c, i){ return checkbox('chk' + i + 'projw' + pad(w.n), c); }).join('') + checkbox('projw' + pad(w.n), T('أتممت المشروع')) + '</div>' + kit +
      '<div class="proj-link"><label>' + esc(B('رابط المشروع (GitHub أو ملف)، اختياري:', 'Project link (GitHub or a file), optional:')) +
      ' <input type="url" dir="ltr" data-jlink="' + id + '" value="' + esc(url || '') + '" placeholder="https://"></label>' +
      (url ? ' <a href="' + esc(url) + '" target="_blank" rel="noopener">' + esc(B('افتح', 'Open')) + ' ↗</a>' : '') + '</div></div>';
  }
  function renderTestDay(w, day, box){
    var skip = M.skip && !weekPassed(w.n);
    var tries = skip ? skipAttempts(w.n) : attempts(w.n);
    var list = attempts(w.n), best = J.rules.best(list), passed = weekPassed(w.n), r = M.testResult;
    var need = skip ? J.rules.SKIP : J.rules.PASS;
    var h = '<div class="sp-head"><h3>' + fmt(L(day.title)) + '</h3><p>' + fmt(L(day.goal)) + '</p></div>';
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
        th += ask(q, { num: k + 1, attr: 'jt', id: qi, ans: r ? r.answers[k] : selOf(q, M.testSel, qi, w.n + ':t' + qi), final: !!r, seed: w.n + ':t' + qi });
      });
      if(r){
        var ok = r.score / r.total >= need;
        th += '<div class="jr-result ' + (ok ? 'pass' : 'fail') + '" role="status"><b>' + TF('درجتك: {s} من {t} ({p}%)', { s: r.score, t: r.total, p: Math.round(r.score / r.total * 100) }) + '</b> ' +
          (ok ? (w.n < N() ? TF('نجحت 🎉 الأسبوع {n} فُتح.', { n: w.n + 1 }) : T('نجحت 🎉 الامتحان النهائي فُتح.'))
            : skip ? esc(B('أقل من 85%. ادرس أيام الأسبوع، ثم ادخل الاختبار العادي.', 'Under 85%. Study the week’s days, then take the normal test.'))
            : esc(B('أقل من 70% حتى الآن. راجع الأسئلة التي أخطأت فيها ثم أعد الاختبار.', 'Under 70% so far. Go over what you missed, then retake the test.'))) + '</div>' +
          // advice only: a rest week every 6 weeks, the week numbers stay as they are
          (ok && w.n % 6 === 0 && w.n < N() ? '<p class="sub-note jr-rest">' + esc(B('أتممت ستة أسابيع جديدة. ننصحك بأسبوع راحة ومراجعة قبل المتابعة: راجع بطاقاتك ودفتر أخطائك، وأكمل مشروعاً ناقصاً. تقدّمك محفوظ ولن يضيع.',
            'Six more weeks done. Take a rest and review week before you go on: go over your cards and mistakes notebook, and finish a project you left open. Your progress stays.')) + '</p>' : '') +
          '<div class="jr-actions">' + (ok && skip ? '' : '<button type="button" class="ghost-btn" data-jretake>' + T('أعد الاختبار') + '</button>') +
          (ok ? shareBtn(B('أنهيت الأسبوع ' + w.n + ' في رحلة المبرمج 🎉', 'I passed week ' + w.n + ' of Developer Journey 🎉')) : '') +
          (ok && w.n % 4 === 0 && examOpen(w.n / 4) ? '<button type="button" class="ghost-btn" data-exam="' + (w.n / 4) + '">' +
            (w.n === N() ? '' + T('الامتحان النهائي') : '' + TF('امتحان الشهر {n}', { n: w.n / 4 })) + '</button>' : '') +
          (ok && w.n < N() ? '<button type="button" class="link-btn" data-jweek="' + (w.n + 1) + '">' + TF('ابدأ الأسبوع {n}', { n: w.n + 1 }) + ' ' + T('←') + '</button>' : '') + '</div>';
      }else{
        var picked = qs.filter(function(qi){ return J.answered(day.test[qi], M.testSel[qi]); }).length;
        th += '<div class="jr-actions"><button type="button" class="link-btn" data-jsubmit' + (picked === qs.length ? '' : ' disabled') + '>' + T('سلّم الاختبار') + '</button>' +
          '<span class="sub-note">' + TF('أجبت عن {a} من {n}', { a: picked, n: qs.length }) + '</span></div>';
      }
    }
    h += block(skip ? 1 : 3, skip ? B('اختبار التخطّي', 'Skip test') : T('الاختبار الأسبوعي'), th);
    box.innerHTML = h;
    if(!skip && day.check) paintEx(w, 'p', 0);
  }
  // ---- graded work: the week's code exercises and each day's drills ----
  // A slot is a list of exercises with its keys: the week's (`exercises`, shown under the week) or a day's (`drills`,
  // shown inside the day). What the learner typed, the hints opened and the failed attempts stay in memory while
  // the page is open; a pass is saved in progress.done.
  function slotOf(w, s){
    if(s === 'd'){
      var day = w.days[M.selDay - 1] || {};
      return { s: 'd', list: day.drills || [], key: function(i){ return J.rules.drillKey(day, i); }, dom: function(i){ return 'jrdr' + i; }, tag: w.n + ':' + day.d };
    }
    if(s === 'p'){   // the project of the week, checked on the learner's own n8n (day.check: {id, path, t, sol, cases})
      var pd = w.days[M.selDay - 1] || {};
      return { s: 'p', list: pd.check ? [Object.assign({ kind: 'n8n', task: PROJECT_TASK }, pd.check)] : [], key: function(){ return 'pj' + pd.key; }, dom: function(i){ return 'jrpj' + i; }, tag: w.n + ':p' };
    }
    return { s: 'w', list: w.exercises || [], key: function(i){ return X.key(w.n, i); }, dom: function(i){ return 'jrex' + i; }, tag: String(w.n) };
  }
  var PROJECT_TASK = { ar: 'بعد أن تبني المشروع وتنشره (**Publish**) اضغط **صحّح كل الحالات**: يرسل الموقع هذه الطلبات إلى n8n الخاص بك ويفحص كل رد.', en: 'Once the project is built and published (**Publish**), press **Check every case**: the site sends these requests to your own n8n and checks each reply.' };
  var PROJECT_STEPS = {
    ar: '1. ابنِ الـ Workflow بنفسك كما في وصف المشروع، والـ Webhook فيه يستقبل `POST` على الـ path المكتوب أعلاه.\n2. **تجربة سريعة:** اضغط **Execute workflow** في n8n، ثم **جرّب حالة** هنا. كرّر لكل حالة.\n3. **التصحيح الكامل:** انشر الـ Workflow (**Publish**)، ثم اضغط **صحّح كل الحالات**.',
    en: '1. Build the workflow yourself as the project describes, with its webhook taking `POST` on the path shown above.\n2. **Quick try:** press **Execute workflow** in n8n, then **Try one case** here. Repeat for each case.\n3. **Full check:** publish the workflow (**Publish**), then press **Check every case**.'
  };
  function exState(key){ return M.ex[key] || (M.ex[key] = { key: key, code: null, hints: 0, fails: 0, result: null, running: false, tried: {}, net: false }); }
  function exKind(x){ return (x && x.kind) || (M.track === 'python' ? 'py' : 'js'); }
  var KIND = { js: ['JavaScript', 'JavaScript'], py: ['Python', 'Python'], expr: ['Expression', 'Expression'], json: ['JSON', 'JSON'], cmd: ['الطرفية', 'Terminal'], cron: ['Cron', 'Cron'], sql: ['SQL', 'SQL'], css: ['CSS selector', 'CSS selector'], page: ['صفحة ويب', 'Web page'], ts: ['TypeScript', 'TypeScript'], test: ['الاختبارات', 'Tests'], n8n: ['n8n على جهازك', 'your own n8n'], ping: ['n8n على جهازك', 'your own n8n'],
    en: ['الكتابة بالإنجليزية', 'Writing in English'], say: ['الاستماع والكتابة', 'Listening and writing'] };
  function exTitle(sl, x, i){
    if(sl.s === 'w') return B('تمرين الأسبوع البرمجي', 'Code exercise of the week');
    if(sl.s === 'p') return B('صحّح مشروعك آلياً', 'Check your project automatically') + ' · ' + B(KIND.n8n[0], KIND.n8n[1]);
    return B('تمرين ' + (i + 1) + ' من ' + sl.list.length, 'Drill ' + (i + 1) + ' of ' + sl.list.length) + ' · ' + B.apply(null, KIND[x.say ? 'say' : exKind(x)]);
  }
  function taskHtml(t){ return window.SITE && SITE.md ? SITE.md(t) : '<p>' + fmt(L(t)) + '</p>'; }
  function short(v){ var s = JSON.stringify(v); return s.length > 160 ? s.slice(0, 159) + '…' : s; }
  function n8nBase(){ return window.SITE && SITE.n8n ? SITE.n8n.base() : 'http://localhost:5678'; }
  var N8N_STEPS = {
    ar: '1. اضغط **افتح Workflow البداية**: يُنسخ ويُفتح n8n في تبويب جديد. اضغط على اللوحة الفارغة ثم `Ctrl+V`.\n2. أكمل العقدة المطلوبة واحفظ (`Ctrl+S`).\n3. **تجربة سريعة:** اضغط **Execute workflow** في n8n (ينتظر الـ Webhook طلباً واحداً)، ثم **جرّب حالة** هنا. كرّر لكل حالة.\n4. **التصحيح الكامل:** انشر الـ Workflow (**Publish**)، ثم اضغط **صحّح كل الحالات** هنا.',
    en: '1. Press **Open the starter workflow**: it is copied and n8n opens in a new tab. Click the empty canvas and press `Ctrl+V`.\n2. Finish the node the task asks for and save (`Ctrl+S`).\n3. **Quick try:** press **Execute workflow** in n8n (the webhook waits for one request), then **Try one case** here. Repeat for each case.\n4. **Full check:** publish the workflow (**Publish**), then press **Check every case** here.'
  };
  // the parts of a page drill that are given: the learner writes the rest
  function pageParts(x){
    var one = function(title, code){ return code ? '<details class="ans"><summary>' + esc(title) + '</summary><pre class="code" dir="ltr" tabindex="0">' + esc(code) + '</pre></details>' : ''; };
    return one(B('الصفحة (HTML) جاهزة: اقرأها أولاً', 'The page (HTML) is ready: read it first'), (x.part || 'html') === 'html' ? '' : x.html) + one(B('التنسيق (CSS) الجاهز', 'The style (CSS) that is ready'), x.css);
  }
  // the ready files of a drill on tests, then the name of the file the learner writes
  function testParts(x){
    return '<p class="sub-note">' + esc(x.broken ? B('الكود الذي تختبره، وهو صحيح:', 'The code you test. It is right:') : B('الاختبارات جاهزة، وهي التي تحدد المطلوب:', 'The tests are ready. They say what is asked:')) + '</p><pre class="code" dir="ltr" tabindex="0">' + esc(x.given) + '</pre>' +
      '<p class="sub-note">' + esc(B('اكتب الملف:', 'Write the file:')) + ' <code dir="ltr">' + esc(x.file) + '</code></p>';
  }
  // shows the learner's page under the editor; with `check` it is tested too
  function pageFrame(box, x, code, check){
    var old = box.querySelector('.run-frame'), f = document.createElement('iframe');
    f.className = 'run-frame'; f.title = B('صفحتك', 'Your page');
    if(x.w) f.style.width = x.w + 'px';
    if(x.h) f.style.height = x.h + 'px';
    if(old) old.replaceWith(f); else box.insertBefore(f, box.querySelector('.ex-hints'));
    return window.SANDBOX.check(f, X.pageDoc(x, code), check ? X.pageSource(x, code) : x.part === 'js' ? X.pageSource({ part: 'js', check: { test: '' } }, code) : '');
  }
  function exHtml(w, s){
    var sl = slotOf(w, s);
    return sl.list.map(function(x, i){
      var kind = exKind(x);
      if(kind === 'py' && !window.PYRUN) return '';
      var st = exState(sl.key(i)), id = sl.dom(i), at = ' data-s="' + s + '" data-i="' + i + '"';
      var btn = function(what, cls, label){ return '<button type="button" class="' + cls + '" data-jx="' + what + '"' + at + '>' + esc(label) + '</button>'; };
      var head = '<section class="' + (s === 'w' ? 'sp-block' : 'drill') + ' jr-ex" id="' + id + '" data-tag="' + sl.tag + '" data-kind="' + kind + '">' +
        '<h4>' + (s === 'w' ? '<span class="step">⌨</span> ' : '') + esc(exTitle(sl, x, i)) + ' <span class="ex-badge"></span></h4><div class="ex-task" id="' + id + 't">' + taskHtml(x.task) + '</div>';
      var tail = '<ol class="ex-hints"></ol><div class="ex-status" role="status"></div><pre class="run-out" dir="ltr" hidden></pre><div class="ex-sol"></div></section>';
      if(kind === 'ping'){
        return head + '<div class="jr-run"><label class="ex-addr"><span>' + esc(B('عنوان n8n الخاص بك:', 'Your n8n address:')) + '</span> <input type="url" dir="ltr" autocomplete="off" spellcheck="false" value="' + esc(n8nBase()) + '" placeholder="http://localhost:5678"></label>' +
          btn('ping', 'link-btn', B('اختبر الاتصال', 'Test the connection')) + '</div>' + tail;
      }
      if(kind === 'n8n'){
        return head + '<p class="sub-note">' + esc(B('العنوان الذي يرسل إليه الموقع:', 'The address the site sends to:')) + ' <code dir="ltr">POST ' + esc(n8nBase() + '/webhook/' + x.path) + '</code></p>' +
          '<div class="sql-wrap"><table class="num-table n8n-cases" dir="ltr"><tr><th>#</th><th>' + esc(B('البيانات المرسلة (body)', 'Sent (body)')) + '</th><th>' + esc(B('يجب أن يحتوي الرد على', 'The reply must hold')) + '</th></tr>' +
          x.cases.map(function(c, k){ return '<tr data-case="' + k + '"><td>' + (k + 1) + '</td><td><code>' + esc(short(c[0])) + '</code></td><td><code>' + (c[2] ? c[2] + ' ' : '') + esc(short(c[1])) + '</code></td></tr>'; }).join('') + '</table></div>' +
          '<details class="ans"><summary>' + esc(B('كيف أحل وأصحّح؟', 'How do I solve and check it?')) + '</summary><div class="md-body">' + taskHtml(x.start ? N8N_STEPS : PROJECT_STEPS) + '</div></details>' +
          '<div class="jr-run">' + (x.start ? btn('start', 'link-btn', B('افتح Workflow البداية في n8n', 'Open the starter workflow in n8n')) : '') + btn('one', 'ghost-btn', B('جرّب حالة (وضع Test)', 'Try one case (test mode)')) +
          btn('all', 'ghost-btn', B('صحّح كل الحالات (بعد Publish)', 'Check every case (after Publish)')) + btn('hint', 'ghost-btn', '') + '</div>' + tail;
      }
      var code = st.code == null ? (x.starter || '') : st.code, extra = '';
      if(x.stdin != null) extra += '<p class="sub-note">' + esc(B('المدخلات التي تصل إلى input()، سطر لكل مرة:', 'What input() receives, one line per call:')) + '</p><pre class="code" tabindex="0">' + esc(x.stdin) + '</pre>';
      if(kind === 'expr') extra += '<p class="sub-note">' + esc(B('العناصر الداخلة ($json هو الأول):', 'The incoming items ($json is the first):')) + '</p><pre class="code" tabindex="0">' + esc(JSON.stringify(X.exprCases(x)[0].input.map(function(j){ return { json: j }; }), null, 1)) + '</pre>';
      else if(kind === 'css') extra += '<p class="sub-note">' + esc(B('الصفحة التي تبحث فيها:', 'The page you search in:')) + '</p><pre class="code" dir="ltr" tabindex="0">' + esc(x.html) + '</pre>';
      else if(kind === 'page') extra += pageParts(x);
      else if(kind === 'test') extra += testParts(x);
      else if(kind === 'sql') extra += '<details class="ans"><summary>' + esc(B('الجداول', 'The tables')) + '</summary><pre class="code" dir="ltr" tabindex="0">' + esc((x.schema || []).filter(function(s){ return /^\s*CREATE/i.test(s); }).join('\n')) + '</pre></details>';
      else if(x.input) extra += '<p class="sub-note">' + esc(B('العناصر الداخلة إلى العقدة:', 'The items coming into the node:')) + '</p><pre class="code" tabindex="0">' + esc(JSON.stringify(x.input)) + '</pre>';
      if(x.say) extra += window.SITE && SITE.canSpeak
        ? '<div class="jr-run">' + btn('say', 'ghost-btn', B('▶ استمع', '▶ Listen')) + btn('slow', 'ghost-btn', B('استمع ببطء', 'Listen slowly')) + '</div>'
        : '<details class="ans"><summary>' + esc(B('متصفحك لا ينطق الإنجليزية: اقرأ الجملة مرة، ثم أغلقها واكتبها من الذاكرة', 'Your browser cannot speak English: read the sentence once, close it, then write it from memory')) + '</summary><p dir="ltr">' + esc(x.say) + '</p></details>';
      if(x.rules) extra += '<p class="sub-note">' + esc(B('كتابة حرة: يفحص الموقع النقاط المطلوبة فقط، ولا يفحص كل قواعد اللغة. قارن نصك بالحل المقترح بعد النجاح.', 'Free writing: the site checks the listed points only, not all of the grammar. Compare your text with the suggested one after you pass.')) + '</p>';
      var lines = code.split('\n').length, rows = kind === 'en' ? (x.rules ? Math.max(5, lines + 1) : 2) : kind === 'cmd' || kind === 'cron' || kind === 'css' ? 1 : kind === 'expr' ? Math.max(2, lines) : kind === 'sql' ? Math.max(3, lines + 1) : Math.min(22, Math.max(kind === 'json' ? 4 : 6, lines + 1));
      return head + extra +
        '<textarea class="ex-code" dir="ltr" spellcheck="false" autocapitalize="off" autocorrect="off" autocomplete="off"' + (x.rules ? ' data-free' : '') + at + ' aria-labelledby="' + id + 't" rows="' + rows + '">\n' + esc(code) + '</textarea>' +
        '<div class="jr-run">' + btn('check', 'link-btn', B('تحقّق', 'Check')) + (kind === 'page' ? btn('view', 'ghost-btn', B('اعرض الصفحة', 'Show the page')) : '') + btn('hint', 'ghost-btn', '') + (kind === 'cmd' || kind === 'cron' || (kind === 'en' && !x.starter) ? '' : btn('reset', 'ghost-btn', kind === 'en' ? B('أعد النص الأصلي', 'Restore the starting text') : B('أعد الكود الأصلي', 'Restore the starting code'))) + '</div>' +
        (kind === 'js' || kind === 'ts' || kind === 'test' || kind === 'py' || kind === 'page' ? '<p class="sub-note">' + esc(B('مفتاح Tab يضيف مسافات داخل المحرر. اضغط Esc ثم Tab للخروج منه.', 'Tab indents inside the editor. Press Esc, then Tab, to leave it.')) + '</p>' : '') + tail;
    }).join('');
  }
  // updates everything around the editor, which is never rebuilt while the learner types
  function paintEx(w, s, i){
    var sl = slotOf(w, s), box = document.getElementById(sl.dom(i));
    if(!box || box.getAttribute('data-tag') !== sl.tag) return;
    var x = sl.list[i], st = exState(sl.key(i)), passed = !!M.progress.done[st.key], r = st.result, kind = exKind(x);
    var q = function(sel){ return box.querySelector(sel); };
    box.classList.toggle('passed', passed);
    q('.ex-badge').textContent = passed ? '✓ ' + B('اجتزته', 'Passed') : '';
    [].forEach.call(box.querySelectorAll('[data-jx="check"],[data-jx="ping"],[data-jx="one"],[data-jx="all"]'), function(b){ b.disabled = !!st.running; });
    var hints = x.hints || [], hint = q('[data-jx="hint"]');
    if(hint){
      hint.hidden = st.hints >= hints.length;
      hint.textContent = B('تلميح', 'Hint') + ' (' + (st.hints + 1) + '/' + hints.length + ')';
    }
    q('.ex-hints').innerHTML = hints.slice(0, st.hints).map(function(h){ return '<li>' + fmt(L(h)) + '</li>'; }).join('');
    var status = q('.ex-status'), out = q('.run-out'), h = '';
    if(st.running) h = '<p class="sub-note">' + esc(st.running) + '</p>';
    else if(r){
      h = '<div class="jr-result ' + (r.pass ? 'pass' : 'fail') + '"><b>' + esc(r.note || (r.pass ? B('أحسنت، الحل صحيح.', 'Well done, that is correct.') : B('لم ينجح بعد.', 'Not yet.'))) + '</b>' +
        (!r.pass && r.error ? '<pre class="ex-err" dir="ltr">' + esc(r.error) + '</pre>' : '') +
        (!r.pass && !r.error && x.check && x.check.out != null ? '<span> ' + esc(B('المخرجات المطلوبة:', 'The output should be:')) + '</span><pre class="ex-err" dir="ltr">' + esc(x.check.out) + '</pre>' : '') +
        (!r.pass && !r.error && kind === 'json' ? '<span> ' + esc(B('الـ JSON سليم، لكن محتواه ليس المطلوب. المطلوب:', 'The JSON is valid, but it does not hold what was asked. Wanted:')) + '</span><pre class="ex-err" dir="ltr">' + esc(JSON.stringify(x.expect, null, 2)) + '</pre>' : '') +
        (r.rules ? '<ul class="en-rules">' + r.rules.map(function(u){ return '<li class="' + (u.ok ? 'ok' : 'bad') + '">' + (u.ok ? '✓ ' : '✗ ') + fmt(L(u.say)) + '</li>'; }).join('') + '</ul>' : '') +
        (!r.pass && r.spot ? '<div class="en-spot">' + fmt(L(r.spot)) + '</div>' : '') + '</div>';
      // the connection could not be made at all: the learner may confirm the work by hand, so a blocked browser never stops the day
      if(!r.pass && st.net && !passed) h += '<p class="sub-note">' + esc(B('تعذّر الربط من المتصفح؟ نفّذ التمرين في n8n وتأكد من النتيجة بنفسك، ثم: ', 'The browser cannot reach your n8n? Do the drill in n8n, confirm the result yourself, then: ')) +
        '<button type="button" class="ghost-btn" data-jx="self" data-s="' + s + '" data-i="' + i + '">' + esc(B('نفّذته وتأكدت بنفسي', 'I did it and checked it myself')) + '</button></p>';
    }
    status.innerHTML = h;
    out.hidden = !!st.running || !r || !r.out;
    out.textContent = r ? r.out || '' : '';
    if(r && r.cases) r.cases.forEach(function(ok, k){ var tr = q('[data-case="' + k + '"]'); if(tr && ok != null){ tr.classList.toggle('ok', ok); tr.classList.toggle('bad', !ok); } });
    var sol = q('.ex-sol');
    if(kind === 'ping') return;
    if(passed || st.fails >= 3){
      if(!sol.querySelector('details')) sol.innerHTML = '<details><summary>' + esc(B('الحل المقترح', 'A suggested solution')) + '</summary>' +
        (kind === 'n8n' ? '<div class="jr-run"><button type="button" class="ghost-btn" data-jx="sol" data-s="' + s + '" data-i="' + i + '">' + esc(B('افتح الحل في n8n', 'Open the solution in n8n')) + '</button></div>' : '') +
        '<pre class="code" dir="ltr" tabindex="0">' + esc(kind === 'n8n' ? window.N8NWF.solText(x) : kind === 'en' ? enSolution(x) : x.solution) + '</pre></details>';
    }else sol.innerHTML = st.fails ? '<p class="sub-note">' + esc(B('يظهر الحل المقترح بعد النجاح أو بعد ثلاث محاولات. محاولاتك: ' + st.fails, 'The suggested solution appears after a pass or three attempts. Your attempts: ' + st.fails)) + '</p>' : '';
  }
  // the suggested sentence, then the other accepted ones
  function enSolution(x){
    var rest = (x.accept || []).filter(function(a){ return a !== x.solution; });
    return x.solution + (rest.length ? '\n\n' + B('صحيح أيضاً:', 'Also correct:') + '\n' + rest.join('\n') : '');
  }
  function enRun(x, text){
    var r = X.enCheck(x, text);
    if(r.pass || r.rules) return r;
    r.note = !X.enTidy(text) ? B('اكتب الجملة أولاً.', 'Write the sentence first.')
      : r.loose ? B('الكلمات صحيحة. راجع الحروف الكبيرة وعلامات الترقيم.', 'The words are right. Check the capital letters and the punctuation.')
      : B('لم ينجح بعد. ما بين [ ] لا يناسب الجملة، و ___ مكان كلمة ناقصة.', 'Not yet. What is inside [ ] does not fit, and ___ marks a missing word.');
    return r;
  }
  function loadAll(list){
    var v = VERSION ? '?v=' + VERSION : '';
    return list.reduce(function(p, src){ return p.then(function(){ return SITE.loadScript('assets/js/' + src + v); }); }, Promise.resolve());
  }
  // sql.js (SQLite in WebAssembly), served by the site itself as in the lab; the page's CSP must allow 'wasm-unsafe-eval'
  var SQLP = null;
  function sqlLib(){
    var v = VERSION ? '?v=' + VERSION : '', dir = 'assets/js/vendor/sqljs/';
    if(!SQLP) SQLP = SITE.loadScript(dir + 'sql-wasm.js' + v).then(function(){ return window.initSqlJs({ locateFile: function(f){ return dir + f + v; } }); });
    return SQLP;
  }
  // code → {ok, out, error} (JavaScript in a fresh worker inside the sandboxed runner frame, TypeScript the same after its check, Python through Pyodide)
  function runExercise(x, code, onStatus, kind){
    if(kind === 'py'){
      var mark = '__done_' + Math.random().toString(36).slice(2) + '__';
      return window.PYRUN.run(X.pySource(code, x.check, mark), onStatus, x.stdin || '').then(function(r){ return X.pyResult(r, mark); });
    }
    if(kind === 'ts') return tsCheck(code, x.check.test || '', x.ts, onStatus).then(function(t){
      if(t.errors.length) return { ok: false, out: '', error: window.TSRUN.say(t.errors) };
      if(onStatus) onStatus(B('يجري التشغيل…', 'Running…'));
      return runJsJob(X.tsJob(t, code));
    });
    return runJsJob({ code: code, test: x.check.test || '', input: x.input || null });
  }
  function tsCheck(code, test, opts, onStatus){
    return loadAll((window.SANDBOX ? [] : ['sandbox.js']).concat(window.TSRUN ? [] : ['tsrun.js'])).then(function(){ return window.TSRUN.check(code, test, opts, onStatus); });
  }
  // a TypeScript example with «Run»: what the compiler says, then what the code prints. Wrong types do not stop it, as with Node.js
  J.runTs = function(code, opts, onStatus){
    return tsCheck(code, '', opts, onStatus).then(function(t){
      var says = window.TSRUN.say(t.errors), head = says ? B('يقول TypeScript:', 'TypeScript says:') + '\n' + says.replace(/^(?! )/gm, '✗ ') : B('✓ لم يجد TypeScript خطأ', '✓ TypeScript found no error');
      if(!t.js.trim()) return { ok: !says, out: head };
      // what is still on its way (a timer, a promise that nobody awaits) gets half a second to print
      return runJsJob({ code: t.js, test: /\b(setTimeout|Promise|async)\b/.test(t.js) ? 'await new Promise(function(r){ setTimeout(r, 500); });' : '' }).then(function(r){
        var out = (r.out || '').replace(/\n+$/, '') + (r.error ? (r.out ? '\n' : '') + '✗ ' + r.error : '');
        return { ok: !says && r.ok, out: head + (out ? '\n\n' + (says ? B('ومع ذلك يعمل الكود، فيطبع:', 'And the code still runs. It prints:') : B('ويطبع الكود:', 'The code prints:')) + '\n' + out : '') };
      });
    });
  };
  // tests: one job for the small copy of Vitest (assets/js/vtrun.js) in a worker of its own, with more time than an example
  function runTestJob(make){
    return loadAll(window.VTRUN ? [] : ['vtrun.js']).then(function(){ return runJsJob(make(window.VTRUN), 10, window.VTRUN.source() + 'run = vtJob;\n'); });
  }
  J.runTests = function(code){ return runTestJob(function(V){ return { files: V.split(code, 'main.test.js'), no: testWords() }; }); };
  // one job in a fresh worker inside the sandboxed runner frame; `more` is code that stands beside run(), `sec` the seconds it may take
  function runJsJob(job, sec, more){
    sec = sec || 5;
    return loadAll(window.SANDBOX ? [] : ['sandbox.js']).then(function(){
      return new Promise(function(resolve){
        var src = X.jsSource() + (more || '') + 'onmessage = function(e){ run(e.data).then(function(r){ postMessage(r); }); };';
        var wk = window.SANDBOX.worker({ src: src }), done = false;
        var end = function(r){ if(done) return; done = true; clearTimeout(timer); wk.terminate(); resolve(r); };
        var timer = setTimeout(function(){ end({ ok: false, out: '', error: B('استغرق الكود أكثر من ' + sec + ' ثوانٍ فأوقفناه. غالباً فيه تكرار لا ينتهي.', 'The code took more than ' + sec + ' seconds and was stopped. There is probably a loop that never ends.') }); }, sec * 1000);
        wk.onmessage = function(e){ end(e.data); };
        wk.onerror = function(e){ if(e.preventDefault) e.preventDefault(); end({ ok: false, out: '', error: e.message }); };
        wk.postMessage(job);
      });
    });
  }
  // an n8n expression on each case's items, in the sandboxed runner with the practice evaluator (lab-expr.js)
  var LUXON = 'https://cdn.jsdelivr.net/npm/luxon@3.7.2/build/global/luxon.min.js';   // loaded inside the sandbox only, as in the lab
  function runExpr(x, code){
    var cases = X.exprCases(x), need = [];
    if(!window.labExprInstall) need.push('lab-expr.js');
    if(!window.SANDBOX) need.push('sandbox.js');
    return loadAll(need).then(function(){
      return new Promise(function(resolve){
        var src = String(window.labExprInstall) + '\ntry{ importScripts(' + JSON.stringify(LUXON) + '); }catch(e){}\nlabExprInstall(self);\n' +
          'function plain(v){ if(v && (v.isLuxonDateTime || (v.d instanceof Date && v.toFormat))) return String(v.toISO ? v.toISO() : v); return v === undefined ? null : JSON.parse(JSON.stringify(v)); }\n' +
          'onmessage = function(e){ var out = []; e.data.cases.forEach(function(items){ try{ out.push({ v: plain(LAB_EXPR.evaluate(e.data.code, items, 0)) }); }catch(err){ out.push({ e: String(err && err.message || err) }); } }); postMessage(out); };';
        var wk = window.SANDBOX.worker({ src: src }), done = false;
        var end = function(r){ if(done) return; done = true; clearTimeout(timer); wk.terminate(); resolve(r); };
        var timer = setTimeout(function(){ end({ pass: false, out: '', error: B('استغرق التعبير أكثر من 5 ثوانٍ فأوقفناه.', 'The expression took more than 5 seconds and was stopped.') }); }, 5000);
        wk.onmessage = function(e){ end(X.exprResult(cases, e.data)); };
        wk.onerror = function(e){ if(e.preventDefault) e.preventDefault(); end({ pass: false, out: '', error: e.message }); };
        wk.postMessage({ code: code, cases: cases.map(function(c){ return c.input; }) });
      });
    });
  }
  function exPassed(w, s, st){
    if(M.progress.done[st.key] !== true){ M.progress.done[st.key] = true; save(); }
    else if(M.opts.onActivity) M.opts.onActivity();
    if(s === 'd') afterDrill(w);
  }
  // a passed drill may finish the day: the tabs, the counters and the «next day» button follow
  function afterDrill(w){
    var day = w.days[M.selDay - 1];
    renderTabs(w); renderSum(); renderSide();
    var stat = dayStat(w, day), mono = document.querySelector('#jrDay .day-stats'), next = document.querySelector('#jrDay [data-jnext]');
    if(mono) mono.textContent = headStats(day, stat);
    if(stat.done && !next){
      var fb = document.querySelector('#jrDay .day-feedback');
      if(fb) fb.insertAdjacentHTML('beforebegin', nextBtn(day));
    }
  }
  function checkExercise(w, s, i){
    var sl = slotOf(w, s), x = sl.list[i], st = exState(sl.key(i)), box = document.getElementById(sl.dom(i)), kind = exKind(x);
    if(st.running || !box) return;
    var code = box.querySelector('textarea').value;
    st.code = code; st.running = B('يجري التحقق…', 'Checking…');
    paintEx(w, s, i);
    var finish = function(r){
      st.running = false;
      st.result = { pass: !!r.pass, out: String(r.out || '').replace(/\n+$/, ''), error: r.error || '', note: r.note, rules: r.rules, spot: r.spot };
      if(!st.result.pass) st.fails++; else exPassed(w, s, st);
      paintEx(w, s, i);
    };
    var run = kind === 'cmd' ? Promise.resolve({ pass: X.cmdCheck(x, code).pass, out: '', error: '' }).then(function(r){ if(r.pass && x.out) r.out = '> ' + X.cmdNorm(code) + '\n' + (typeof x.out === 'string' ? x.out : L(x.out)); return r; })
      : kind === 'en' ? Promise.resolve(enRun(x, code))
      : kind === 'cron' ? Promise.resolve(X.cronCheck(x, code))
      : kind === 'css' ? Promise.resolve(X.cssCheck(function(html){ return new DOMParser().parseFromString(html, 'text/html'); }, x, code))
      : kind === 'page' ? pageFrame(box, x, code, true).then(function(r){ return { pass: !!r.ok, out: r.out, error: r.late ? B('لم ينتهِ الكود في الوقت المحدد. هل فيه حلقة لا تنتهي؟', 'The code did not end in time. Is there a loop that never ends?') : r.error }; })
      : kind === 'test' ? runTestJob(function(V){ return X.testJob(x, code, V); }).then(function(r){ return X.testResult(x, r); })
      : kind === 'sql' ? sqlLib().then(function(SQL){ return X.sqlCheck(SQL, x, code); })
      : kind === 'json' ? Promise.resolve(X.jsonCheck(x, code)) : kind === 'expr' ? runExpr(x, code)
      : runExercise(x, code, function(msg){ st.running = msg; paintEx(w, s, i); }, kind).then(function(r){ return { pass: X.passed(x.check, r), out: r.out, error: r.error }; });
    run.then(finish, function(){
      finish({ pass: false, error: B('تعذّر تشغيل الكود. تأكد من الاتصال وحاول مرة أخرى.', 'Could not run the code. Check your connection and try again.') });
    });
  }
  // ---- drills on the learner's own n8n ----
  // why a request failed, in words: n8n is down, or it is up but the webhook is not listening
  function n8nExplain(x, r, test){
    if(!r.net){
      var m = r.data && typeof r.data === 'object' ? (r.data.message || '') + (r.data.hint ? '\n' + r.data.hint : '') : String(r.data || '');
      return Promise.resolve(B('رد n8n بخطأ ', 'n8n answered with error ') + r.status + (m ? ':\n' + m : '') +
        (r.status === 500 ? B('\nغالباً توقفت إحدى العقد: افتح Executions في n8n واقرأ الرسالة.', '\nA node probably failed: open Executions in n8n and read the message.') : '') +
        (r.status === 404 ? (test ? B('\nالـ Webhook لا ينتظر طلباً: اضغط Execute workflow في n8n أولاً (كل ضغطة = حالة واحدة)، وتأكد من أن الـ path هو ', '\nThe webhook is not waiting for a request: press Execute workflow in n8n first (one press = one case), and check the path is ')
          : B('\nهذا الـ Webhook غير مسجَّل: انشر الـ Workflow (Publish)، وتأكد من أن الـ path هو ', '\nThis webhook is not registered: publish the workflow, and check the path is ')) + x.path : ''));
    }
    if(r.timeout) return Promise.resolve(B('لم يرد n8n خلال 20 ثانية.', 'n8n did not answer within 20 seconds.'));
    return SITE.n8n.ping().then(function(up){
      if(!up) return B('تعذّر الوصول إلى n8n على ', 'Could not reach n8n at ') + n8nBase() + B('. تأكد من أنه يعمل ومن صحة العنوان، وإذا سألك المتصفح عن الوصول إلى جهازك أو شبكتك فاضغط Allow.', '. Check it is running and the address is right, and if the browser asks about reaching your computer or network, press Allow.');
      return test ? B('n8n يعمل، لكن الـ Webhook لا ينتظر طلباً: اضغط Execute workflow في n8n أولاً (كل ضغطة = حالة واحدة)، وتأكد من أن الـ path هو ', 'n8n is running, but the webhook is not waiting for a request: press Execute workflow in n8n first (one press = one case), and check the path is ') + x.path
        : B('n8n يعمل، لكن هذا الـ Webhook غير مسجَّل: انشر الـ Workflow (Publish)، وتأكد من أن الـ path هو ', 'n8n is running, but this webhook is not registered: publish the workflow, and check the path is ') + x.path;
    });
  }
  function n8nCase(x, k, test){
    var c = x.cases[k];
    return SITE.n8n.call(x.path, c[0], test).then(function(r){
      // a case may name the status code the webhook must answer with (c[2]): then an error status is an answer, not a failure
      var want = c[2], code = want ? 'HTTP ' + want + ' ' : '';
      if(!r.ok && !(want && r.status === want)) return n8nExplain(x, r, test).then(function(msg){ return { fatal: true, net: !!r.net && !r.timeout, msg: (want ? B('المتوقع: ', 'expected: ') + code + '\n' : '') + msg }; });
      var ok = window.N8NWF.answerOk(r.data, c[1]) && (!want || r.status === want);
      return { ok: ok, msg: (ok ? '✓ ' : '✗ ') + '#' + (k + 1) + ' ' + short(c[0]) + '\n   ' + B('المتوقع: ', 'expected: ') + code + short(c[1]) + '\n   ' + B('رد n8n: ', 'n8n replied: ') + (want ? 'HTTP ' + r.status + ' ' : '') + short(r.data) };
    });
  }
  // what = 'one': the next case in test mode (/webhook-test/, one press of Execute workflow per case);
  //        'all': every case against the published workflow
  function checkN8n(w, s, i, what){
    var sl = slotOf(w, s), x = sl.list[i], st = exState(sl.key(i));
    if(st.running || !(window.SITE && SITE.n8n && window.N8NWF)) return;
    st.running = B('يجري الإرسال إلى n8n…', 'Sending to your n8n…');
    paintEx(w, s, i);
    var marks = x.cases.map(function(_, k){ return st.tried[k] ? true : null; });
    var end = function(res){
      st.running = false;
      st.net = !!res.net;
      st.result = { pass: !!res.pass, note: res.note, out: res.out || '', error: res.error || '', cases: marks };
      if(res.pass) exPassed(w, s, st); else if(res.count) st.fails++;
      paintEx(w, s, i);
    };
    if(what === 'one'){
      var k = 0; while(k < x.cases.length - 1 && st.tried[k]) k++;
      n8nCase(x, k, true).then(function(r){
        if(r.fatal) return end({ error: r.msg, net: r.net, note: B('لم تصل الحالة إلى n8n.', 'The case did not reach n8n.') });
        marks[k] = r.ok;
        if(!r.ok) return end({ out: r.msg, count: 1, note: B('الحالة ' + (k + 1) + ' غير صحيحة. عدّل، ثم اضغط Execute workflow مرة أخرى وجرّب.', 'Case ' + (k + 1) + ' is wrong. Fix it, press Execute workflow again and retry.') });
        st.tried[k] = true;
        var left = x.cases.filter(function(_, j){ return !st.tried[j]; }).length;
        if(!left) return end({ pass: true, out: r.msg, note: B('أجاب n8n الخاص بك إجابة صحيحة عن كل الحالات.', 'Your n8n answered every case right.') });
        st.running = false;
        st.result = { pass: false, note: B('الحالة ' + (k + 1) + ' صحيحة ✓ اضغط Execute workflow في n8n مرة أخرى وجرّب الحالة التالية (بقي ' + left + ').', 'Case ' + (k + 1) + ' is right ✓ Press Execute workflow in n8n again and try the next case (' + left + ' left).'), out: r.msg, error: '', cases: marks };
        paintEx(w, s, i);
      });
      return;
    }
    var lines = [], bad = 0, n = 0;
    (function next(){
      if(n >= x.cases.length){
        return end(bad ? { out: lines.join('\n'), count: 1, note: B(bad + ' من ' + x.cases.length + ' حالات غير صحيحة. قارن رد n8n بالمتوقع أدناه.', bad + ' of ' + x.cases.length + ' cases are wrong. Compare the reply with the expected one below.') }
          : { pass: true, out: lines.join('\n'), note: B('أجاب n8n الخاص بك إجابة صحيحة عن كل الحالات.', 'Your n8n answered every case right.') });
      }
      n8nCase(x, n, false).then(function(r){
        if(r.fatal) return end({ error: r.msg, net: r.net, out: lines.join('\n'), note: B('لم يصل الطلب إلى n8n.', 'The request did not reach n8n.') });
        marks[n] = r.ok; if(!r.ok) bad++;
        lines.push(r.msg); n++; next();
      });
    })();
  }
  function checkPing(w, s, i){
    var sl = slotOf(w, s), st = exState(sl.key(i)), box = document.getElementById(sl.dom(i));
    if(st.running || !box || !(window.SITE && SITE.n8n)) return;
    var input = box.querySelector('.ex-addr input');
    if(input && !SITE.n8n.setBase(input.value)){
      st.result = { pass: false, error: '', note: B('يجب أن يكون العنوان على جهازك (مثل http://localhost:5678) أو على n8n Cloud (مثل https://اسمك.app.n8n.cloud).', 'The address must be on your computer (like http://localhost:5678) or n8n Cloud (like https://yourname.app.n8n.cloud).') };
      paintEx(w, s, i); return;
    }
    if(input) input.value = n8nBase();
    st.running = B('يجري الاختبار…', 'Testing…');
    paintEx(w, s, i);
    SITE.n8n.ping().then(function(up){
      st.running = false; st.net = !up;
      st.result = { pass: up, out: '', error: '', note: up ? B('n8n يعمل على ', 'n8n is running at ') + n8nBase() : B('لا يوجد رد من ', 'No answer from ') + n8nBase() + B('. تأكد من أن n8n يعمل، وإذا سألك المتصفح عن الوصول إلى جهازك أو شبكتك فاضغط Allow.', '. Check n8n is running, and if the browser asks about reaching your computer or network, press Allow.') };
      if(up) exPassed(w, s, st); else st.fails++;
      paintEx(w, s, i);
    });
  }
  function onExClick(t){
    var w = weekObj(M.selWeek), s = t.getAttribute('data-s') || 'w', i = Number(t.getAttribute('data-i')), what = t.getAttribute('data-jx');
    if(!w) return;
    var sl = slotOf(w, s), x = sl.list[i];
    if(!x) return;
    var st = exState(sl.key(i));
    if(what === 'check') return checkExercise(w, s, i);
    if(what === 'say' || what === 'slow'){ if(window.SITE && SITE.speak) SITE.speak(x.say, { rate: what === 'slow' ? 0.6 : 0.95 }); return; }
    if(what === 'ping') return checkPing(w, s, i);
    if(what === 'view'){
      var box = document.getElementById(sl.dom(i)), o = box.querySelector('.run-out');
      pageFrame(box, x, box.querySelector('textarea').value, false).then(function(r){ o.textContent = [r.out, r.error && '✗ ' + r.error].filter(Boolean).join('\n'); o.hidden = !o.textContent; });
      return;
    }
    if(what === 'one' || what === 'all') return checkN8n(w, s, i, what);
    if(what === 'start' || what === 'sol'){ if(window.SITE && SITE.n8n && window.N8NWF) SITE.n8n.open(window.N8NWF.exWorkflow(x, what), t); return; }
    if(what === 'self'){ st.result = { pass: true, out: '', error: '', note: B('سُجّل التمرين منجزاً بتأكيدك.', 'Marked as done on your word.') }; exPassed(w, s, st); paintEx(w, s, i); return; }
    if(what === 'hint') st.hints++;
    if(what === 'reset'){
      st.code = null; st.result = null;
      document.getElementById(sl.dom(i)).querySelector('textarea').value = x.starter || '';
    }
    paintEx(w, s, i);
  }
  // Tab indents and Enter keeps the indentation; Esc lets the next Tab leave the editor
  function onExKey(e){
    var a = e.target;
    if(a.dataset && a.dataset.qin && e.key === 'Enter'){
      var go = a.parentNode.querySelector('[data-qgo]');
      if(go){ e.preventDefault(); go.click(); }
      return;
    }
    if(!a.classList || !a.classList.contains('ex-code')) return;
    var box = a.closest('.jr-ex'), kind = box ? box.getAttribute('data-kind') : '';
    if(kind === 'cmd' || kind === 'cron' || kind === 'css'){ if(e.key === 'Enter' && !e.isComposing){ e.preventDefault(); var ck = box.querySelector('[data-jx="check"]'); if(ck) ck.click(); } return; }   // one line: Enter runs it
    if(kind === 'en'){ if(e.key === 'Enter' && !e.shiftKey && !e.isComposing && !box.querySelector('[data-free]')){ e.preventDefault(); var go2 = box.querySelector('[data-jx="check"]'); if(go2) go2.click(); } return; }   // one sentence: Enter checks it; free writing keeps its new lines
    if(kind === 'expr' || kind === 'json') return;   // short answers: Tab and Enter keep their usual meaning
    if(e.key === 'Escape'){ a.exLeave = true; return; }
    var pad_ = kind === 'py' ? '    ' : '  ', add = null;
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
    if(onQuizInput(e)) return;
    if(!a.classList || !a.classList.contains('ex-code')) return;
    var w = weekObj(M.selWeek);
    if(w) exState(slotOf(w, a.getAttribute('data-s') || 'w').key(Number(a.getAttribute('data-i')))).code = a.value;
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
    if(t.dataset.qmv){ moveStep(t); return; }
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
      M.opts.runCode(pre.innerText, out, runBtn, input ? input.value : '', runBtn.getAttribute('data-jrun') || 'py', runBtn.getAttribute('data-html') || '', runBtn.getAttribute('data-ts') || '');
      if(M.opts.onActivity) M.opts.onActivity();
      return;
    }
    if(t.dataset.jcopy != null){ if(M.opts.copy) M.opts.copy(L(day.code[Number(t.dataset.jcopy)].p), t); return; }
    if(t.dataset.jq){ answerDay(w, day, t.dataset.jq, Number(t.dataset.o)); return; }
    if(t.dataset.qgo){
      var ref = t.dataset.qgo.split(':'), box = t.closest('.q-card'), inp = box && box.querySelector('.q-text');
      if(ref[0] !== 'jq') return;
      if(inp) M.pend[ref[1]] = inp.value;
      var qq = questionAt('jq', ref[1]);
      if(qq && qq.k === 'order' && !Array.isArray(M.pend[ref[1]])) M.pend[ref[1]] = orderStart(qq, M.selWeek + ':' + ref[1]);
      if(qq && J.answered(qq, M.pend[ref[1]])) answerDay(w, day, ref[1], M.pend[ref[1]]);
      return;
    }
    if(t.hasAttribute('data-jreset')){
      day.quiz.forEach(function(_, i){ delete M.progress.answers['q' + day.key + '_' + i]; delete M.pend['q' + day.key + '_' + i]; });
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
      if(qs.some(function(qi, k){ return !J.answered(day.test[qi], answers[k]); })) return;
      var score = qs.filter(function(qi, k){ return J.right(day.test[qi], answers[k]); }).length;
      var attempt = { score: score, total: qs.length, at: Date.now(), answers: answers, qs: qs };
      // a skip test counts as the weekly test only from 85%, so a lower one is logged apart and passes nothing
      var id = skip && score / qs.length < J.rules.SKIP ? 'w' + pad(w.n) + '-skip' : J.rules.testId(w.n);
      (M.progress.tests[id] || (M.progress.tests[id] = [])).push(attempt);
      M.testResult = attempt;
      qs.forEach(function(qi, k){ var q = day.test[qi]; if(!J.right(q, answers[k])) wrong('w' + pad(w.n) + 't' + qi, q, answers[k], { ar: 'اختبار الأسبوع {w}', en: 'Week {w} test' }, { w: w.n }); });
      save();
      if(M.opts.onAttempt) M.opts.onAttempt(id, attempt);
      emit('journey:attempt', { track: M.track, testId: id, attempt: attempt });
      renderAll();
      return;
    }
    if(t.hasAttribute('data-jretake')){ M.testSel = {}; M.testResult = null; renderDay(w); }
  }
  // a day-quiz answer is final at once: it is saved, and a wrong one goes to the mistakes notebook
  function answerDay(w, day, id, value){
    if(M.progress.answers[id] != null) return;
    var qi = Number(id.split('_').pop()), q = day.quiz[qi];
    if(!q) return;
    M.progress.answers[id] = value;
    delete M.pend[id];
    if(!J.right(q, value)) wrong(id.slice(1).replace('_', 'q'), q, value, { ar: 'الأسبوع {w} · اليوم {d}', en: 'Week {w} · Day {d}' }, { w: w.n, d: day.d });
    save(); refreshDay(w);
  }
  // ▲ / ▼ on a step of an order question
  function moveStep(t){
    var ref = t.dataset.qmv.split(':'), attr = ref[0], id = attr === 'jq' ? ref[1] : Number(ref[1]);
    var q = questionAt(attr, ref[1]), sel = pending(attr), p = Number(t.dataset.p), d = Number(t.dataset.d);
    if(!q || q.k !== 'order') return;
    var seed = attr === 'je' ? M.exam.qs[id] : attr === 'jt' ? M.selWeek + ':t' + id : M.selWeek + ':' + id;
    var arr = (Array.isArray(sel[id]) ? sel[id] : orderStart(q, seed)).slice(), to = p + d;
    if(to < 0 || to >= arr.length) return;
    var x = arr[p]; arr[p] = arr[to]; arr[to] = x;
    sel[id] = arr;
    if(attr === 'je') renderExam(); else renderDay(weekObj(M.selWeek));
    // keep the keyboard on the step that moved
    var again = M.el.querySelector('[data-qmv="' + t.dataset.qmv + '"][data-p="' + to + '"][data-d="' + d + '"]');
    if(again && !again.disabled) again.focus();
    else { again = M.el.querySelector('[data-qmv="' + t.dataset.qmv + '"][data-p="' + to + '"][data-d="' + (-d) + '"]'); if(again) again.focus(); }
  }
  // typing in a typed-answer question: kept as the pending answer; in a test it also updates «answered x of n»
  function onQuizInput(e){
    var ref = e.target.dataset && e.target.dataset.qin;
    if(!ref) return false;
    ref = ref.split(':');
    pending(ref[0])[ref[0] === 'jq' ? ref[1] : Number(ref[1])] = e.target.value;
    if(ref[0] !== 'jq') syncSubmit();
    return true;
  }
  function syncSubmit(){
    var btn = M.el.querySelector('[data-jsubmit],[data-jesubmit]');
    if(!btn) return;
    var n, total;
    if(M.selExam && M.exam){ total = M.exam.qs.length; n = M.exam.qs.filter(function(id, i){ return J.answered(J.question(M.track, id), M.exam.sel[i]); }).length; }
    else{
      var w = weekObj(M.selWeek), day = w && w.days[M.selDay - 1];
      if(!day || !day.test || !M.draw) return;
      total = M.draw.qs.length; n = M.draw.qs.filter(function(qi){ return J.answered(day.test[qi], M.testSel[qi]); }).length;
    }
    btn.disabled = n !== total;
    var note = btn.parentNode.querySelector('.sub-note');
    if(note) note.textContent = TF('أجبت عن {a} من {n}', { a: n, n: total });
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
      if(E.qs.some(function(id, i){ return !J.answered(J.question(M.track, id), answers[i]); })) return;
      var score = E.qs.filter(function(id, i){ return J.right(J.question(M.track, id), answers[i]); }).length;
      var attempt = { score: score, total: E.qs.length, at: Date.now(), answers: answers, qs: E.qs };
      var id = J.rules.examId(m, LAST());
      (M.progress.tests[id] || (M.progress.tests[id] = [])).push(attempt);
      E.result = attempt;
      E.qs.forEach(function(qid, i){ var q = J.question(M.track, qid); if(q && !J.right(q, answers[i])) wrong(qid, q, answers[i], m === LAST() ? { ar: 'الامتحان النهائي', en: 'Final exam' } : { ar: 'امتحان الشهر {n}', en: 'Month {n} exam' }, { n: m }); });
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
    M = { track: opts.track, outline: outline, span: J.span(opts.track), key: opts.storeKey, progress: p, opts: opts, el: opts.el, testSel: {}, testResult: null, selExam: 0, exam: null, ex: {}, pend: {} };
    if(!wasImported) storeLocal();
    opts.el.innerHTML =
      '<div class="jr-bar"><button type="button" class="link-btn jr-today" data-jtoday>▶ ' + T('تابع من حيث توقفت') + '</button>' +
      '<span class="jr-sum"></span><button type="button" class="ghost-btn jr-side-btn" data-jside aria-expanded="false">' + TF('كل الأسابيع ({n})', { n: J.span(opts.track).weeks }) + '</button></div>' +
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
