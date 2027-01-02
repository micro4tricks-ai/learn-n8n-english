/* VTRUN: tests in the style of Vitest on the page. A small copy written for this site (no code of Vitest in it): describe, it, expect, vi and the hooks,
 * with the same names, results and messages as Vitest 5 for what the JavaScript journey teaches. What it does not know it says by name, and it never guesses.
 *   VTRUN.split(text, name) → [[file, code]…]: a text may hold several files, each after a line «// price.js»; without such a line it is one file called `name`
 *   VTRUN.source()          → the code of the runner for a worker, next to JOURNEY.exercise.jsSource(): vtJob(job) → Promise<result>
 *   job {files, timeout, no: {api, module}}   → {ok, out, tests, failed}: `out` is the report; every *.test.js runs on its own, with fresh modules (`list`: every test too)
 *   job {…, broken: [files…]}                 → the same and `missed`: the positions of the broken versions that no test noticed
 * tools/test_vtrun.js holds its tests; docs/CONTENT.md tells how a lesson and a drill use it. */
(function(){
  function split(text, name){
    var files = [], rest = [];
    String(text || '').replace(/\r\n?/g, '\n').split('\n').forEach(function(line){
      var m = /^\/\/ ([\w.\/-]+\.js)$/.exec(line.trim());
      if(m){ rest = []; files.push([m[1], rest]); }
      else if(files.length || line.trim()){ if(!files.length) files.push([name || 'main.test.js', rest]); rest.push(line); }
    });
    return files.map(function(f){ return [f[0], f[1].join('\n').replace(/\n+$/, '') + '\n']; });
  }

  // its source is copied into the worker, so it uses nothing else from this file; inspect() and makeConsole() of journey.js stand beside it there
  async function vtCore(job){
    var G = globalThis, real = { setTimeout: G.setTimeout, clearTimeout: G.clearTimeout, Date: G.Date }, AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;
    var NO = job.no || { api: 'The small copy of Vitest on this page does not know {x}. Run this test with Vitest on your computer.', module: 'This page has no module {x}. Run this test with Vitest on your computer.' };
    var unknown = function(x){ return new Error(NO.api.replace('{x}', x)); };
    var hush = { then: 1, toJSON: 1, asymmetricMatch: 1, constructor: 1, $$typeof: 1, nodeType: 1, name: 1, length: 1, prototype: 1 };
    // an object whose unknown names tell what is missing when they are used
    var strictly = function(obj, label){ return new Proxy(obj, { get: function(t, k){ if(k in t || typeof k === 'symbol' || hush[k]) return t[k]; throw unknown(label + k); } }); };
    var pause = function(){ return new Promise(function(r){ real.setTimeout.call(G, r, 0); }); };
    var isObj = function(v){ return v !== null && typeof v === 'object'; }, tagOf = function(v){ return Object.prototype.toString.call(v).slice(8, -1); }, has = function(o, k){ return Object.prototype.hasOwnProperty.call(o, k); };

    // ---- a value in one line, for a message: 40 letters at most, as Vitest shortens it ----
    function text(s){ return "'" + s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t') + "'"; }
    function cut(s, room){ return s.length > room ? s.slice(0, Math.max(0, room - 1)) + '…' : s; }
    function line(v){
      var s = short(v, 40, []), t = isObj(v) && !v.$$any ? tagOf(v) : '', k;
      if(s.length < 40 || !(t === 'Array' || t === 'Object')) return s;
      if(t === 'Array') return '[ Array(' + v.length + ') ]';
      k = Object.keys(v);
      return '{ Object (' + k.slice(0, 2).join(', ') + (k.length > 2 ? ', ...' : '') + ') }';
    }
    function short(v, room, seen){
      if(typeof v === 'string') return "'" + cut(text(v).slice(1, -1), room - 2) + "'";
      if(typeof v === 'number') return Object.is(v, -0) ? '-0' : v === 0 ? '+0' : String(v);
      if(typeof v === 'bigint') return v + 'n';
      if(typeof v === 'function') return '[Function' + (v._isMockFunction ? ' Mock' : v.name ? ' ' + v.name : '') + ']';
      if(!isObj(v)) return String(v);
      if(v.$$any) return v.show();
      var tag = tagOf(v), name = v.constructor && v.constructor.name || '';
      if(v instanceof Error || tag === 'Error') return v.name + ': ' + cut(v.message, room - v.name.length);
      if(tag === 'Date') return isNaN(v) ? 'Invalid Date' : v.toISOString();
      if(tag === 'RegExp') return String(v);
      if(tag === 'Promise') return 'Promise{…}';
      if(tag === 'URL') return 'URL ' + v.href;
      if(seen.indexOf(v) !== -1) return '[Circular]';
      seen = seen.concat([v]);
      var items, open = '{', close = '}', plainList = function(x){ return ['', x]; };
      if(Array.isArray(v)){ open = '['; close = ']'; items = Array.from(v, plainList); }
      else if(/Array$/.test(tag)){ open = tag + '['; close = ']'; items = Array.from(v, plainList); }
      else if(tag === 'Map'){ open = 'Map{'; items = Array.from(v, function(e){ return [short(e[0], room, seen) + ' => ', e[1]]; }); }
      else if(tag === 'Set'){ open = 'Set{'; items = Array.from(v, plainList); }
      else{
        if(name && name !== 'Object') open = name + '{';
        items = Object.keys(v).map(function(k){ return [(/^[A-Za-z_$][\w$]*$/.test(k) ? k : text(k)) + ': ', v[k]]; });
      }
      var n = items.length, left = room - open.length - close.length - 2, got = [], used = 0, before = 0;
      if(!n) return open + close;
      var item = function(i, free){ return items[i][0] + short(items[i][1], free - items[i][0].length - (i < n - 1 ? 2 : 0), seen); };
      for(var i = 0; i < n; i++){
        // an item is measured with the room that the one before it had
        var s = item(i, left - before), rest = n - i - 1, fits = used + s.length <= left;
        if(rest) fits = used + s.length + 2 + ('…(' + rest + ')').length <= left || (rest === 1 && used + s.length + 2 + item(n - 1, left - used).length <= left);
        if(!fits && !(n === 1)){ got.push('…(' + (n - i) + ')'); break; }
        got.push(s); before = used; used += s.length + 2;
      }
      return open + ' ' + got.join(', ') + ' ' + close;
    }
    // ---- a value over several lines, for the comparison under the message ----
    function tall(v, pad, seen, basic){
      pad = pad || ''; seen = seen || [];
      if(typeof v === 'string') return '"' + v.replace(/["\\]/g, '\\$&') + '"';
      if(typeof v === 'function') return '[Function ' + (v._isMockFunction ? 'Mock' : v.name || 'anonymous') + ']';
      if(typeof v === 'bigint') return v + 'n';
      if(!isObj(v)) return Object.is(v, -0) ? '-0' : String(v);
      if(v.$$any) return v.tall ? v.tall(pad, seen) : v.show();
      var tag = tagOf(v), name = v.constructor && v.constructor.name, next = pad + '  ', rows;
      if(tag === 'Date') return isNaN(v) ? 'Date { NaN }' : v.toISOString();
      if(tag === 'RegExp') return String(v);
      if(seen.indexOf(v) !== -1) return '[Circular]';
      seen = seen.concat([v]);
      var wrap = function(head, rows, end){ return rows.length ? head + '\n' + rows.map(function(r){ return next + r + ','; }).join('\n') + '\n' + pad + end : head + end; };
      if(v instanceof Error || tag === 'Error'){
        rows = ['"message": ' + tall(v.message, next, seen, basic)];
        if(v.cause !== undefined) rows.push('"cause": ' + tall(v.cause, next, seen, basic));
        return wrap(v.name + ' {', rows.concat(Object.keys(v).sort().filter(function(k){ return k !== 'name' && k !== 'cause'; }).map(function(k){ return tall(k) + ': ' + tall(v[k], next, seen, basic); })), '}');
      }
      if(Array.isArray(v) || /Array$/.test(tag)) return wrap(Array.isArray(v) ? basic ? 'Array [' : '[' : tag + ' [', Array.from(v, function(x){ return tall(x, next, seen, basic); }), ']');
      if(tag === 'Map') return wrap('Map {', Array.from(v, function(e){ return tall(e[0], next, seen, basic) + ' => ' + tall(e[1], next, seen, basic); }), '}');
      if(tag === 'Set') return wrap('Set {', Array.from(v, function(x){ return tall(x, next, seen, basic); }), '}');
      return wrap(name && name !== 'Object' ? name + ' {' : basic ? 'Object {' : '{', Object.keys(v).sort().map(function(k){ return tall(k) + ': ' + tall(v[k], next, seen, basic); }), '}');
    }
    // the lines of two texts side by side: the longest common part stays, the rest gets - (expected) or + (received)
    function diffLines(want, got){
      var a = want.split('\n'), b = got.split('\n'), n = a.length, m = b.length, t = [], i, j, out = [];
      if(n * m > 250000) return a.map(function(l){ return '- ' + l; }).concat(b.map(function(l){ return '+ ' + l; }));
      for(i = n; i >= 0; i--){ t[i] = []; for(j = m; j >= 0; j--) t[i][j] = i === n || j === m ? 0 : a[i] === b[j] ? t[i + 1][j + 1] + 1 : Math.max(t[i + 1][j], t[i][j + 1]); }
      for(i = j = 0; i < n || j < m;){
        if(i < n && j < m && a[i] === b[j]){ out.push('  ' + a[i]); i++; j++; }
        else if(i < n && (j >= m || t[i + 1][j] >= t[i][j + 1])) out.push('- ' + a[i++]);
        else out.push('+ ' + b[j++]);
      }
      return out;
    }
    function kindOf(v){ return v === null ? 'null' : Array.isArray(v) ? 'array' : isObj(v) ? /^(Map|Set|Date|RegExp)$/.test(tagOf(v)) ? tagOf(v) : 'object' : typeof v; }
    function diff(got, want){
      if(Object.is(got, want) || (isObj(want) && want.$$any && !isObj(got))) return null;
      if(typeof got === 'string' && typeof want === 'string'){
        if(got.indexOf('\n') === -1 && want.indexOf('\n') === -1) return 'Expected: ' + tall(want) + '\nReceived: ' + tall(got);
        return '- Expected\n+ Received\n\n' + diffLines(want, got).join('\n');
      }
      var a = tall(want), b = tall(got);
      if(!(isObj(want) && want.$$any) && kindOf(got) !== kindOf(want)) return '- Expected:\n' + a + '\n\n+ Received:\n' + b;
      if(a === b) return 'Compared values have no visual difference.';
      var open = function(s){ return /^[^\n]*(\[\]|\{\})$/.test(s) ? s.slice(0, -1) + '\n' + s.slice(-1) : s; }; a = open(a); b = open(b);
      var lines = diffLines(a, b), keep = [];
      if(lines.length < 16) return '- Expected\n+ Received\n\n' + lines.join('\n');
      // a long value: five lines around every difference
      lines.forEach(function(l, i){ if(l[0] !== ' ') for(var k = i - 5; k <= i + 5; k++) keep[k] = true; });
      var out = [], skipping = false;
      lines.forEach(function(l, i){ if(keep[i]){ out.push(l); skipping = false; } else if(!skipping){ out.push('  …'); skipping = true; } });
      return '- Expected\n+ Received\n\n' + out.join('\n');
    }

    // ---- equality ----
    function any(show, test){ return { $$any: true, asymmetricMatch: test, show: show }; }
    function matcher(v){ return isObj(v) && v.$$any ? v : null; }
    function equal(a, b, how, seen){
      how = how || {}; seen = seen || [];
      var x = matcher(a), y = matcher(b);
      if(x && y) return x === y;
      if(y) return y.asymmetricMatch(a);
      if(x) return x.asymmetricMatch(b);
      if(Object.is(a, b)) return true;
      if(!isObj(a) || !isObj(b)) return false;
      var t = tagOf(a), k;
      if(t !== tagOf(b)) return false;
      if(t === 'Date') return +a === +b || (isNaN(a) && isNaN(b));
      if(t === 'RegExp') return a.source === b.source && a.flags === b.flags;
      if(t === 'Number' || t === 'String' || t === 'Boolean') return Object.is(a.valueOf(), b.valueOf());
      if(t === 'URL') return a.href === b.href;
      if(t === 'Promise') return false;
      for(k = 0; k < seen.length; k++) if(seen[k][0] === a) return seen[k][1] === b; else if(seen[k][1] === b) return false;
      seen = seen.concat([[a, b]]);
      var inner = function(p, q){ return equal(p, q, how, seen); };
      if(t === 'Error' && (a.name !== b.name || a.message !== b.message || Object.getPrototypeOf(a) !== Object.getPrototypeOf(b) || !inner(a.cause, b.cause))) return false;
      if(how.strict && Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
      if(Array.isArray(a) || /Array$/.test(t)){
        if(a.length !== b.length) return false;
        for(k = 0; k < a.length; k++) if((how.strict && (k in a) !== (k in b)) || !inner(a[k], b[k])) return false;
        return true;
      }
      if(t === 'Set' || t === 'Map'){
        if(a.size !== b.size) return false;
        var left = Array.from(b);
        return Array.from(a).every(function(v){
          var at = left.findIndex(function(w){ return t === 'Map' ? inner(v[0], w[0]) && inner(v[1], w[1]) : inner(v, w); });
          if(at !== -1) left.splice(at, 1);
          return at !== -1;
        });
      }
      var ka = Object.keys(a), kb = Object.keys(b);
      if(how.part) return kb.every(function(n){ return n in a && inner(a[n], b[n]); });
      if(how.strict) return ka.length === kb.length && ka.every(function(n){ return has(b, n) && inner(a[n], b[n]); });
      return ka.every(function(n){ return has(b, n) ? inner(a[n], b[n]) : a[n] === undefined; }) && kb.every(function(n){ return has(a, n) || b[n] === undefined; });
    }
    // for toMatchObject: what it did not look at stays out of the comparison, and is counted
    function partOf(a, b, lost){
      if(!isObj(a) || !isObj(b) || matcher(b) || kindOf(a) !== kindOf(b)) return a;
      if(Array.isArray(a)) return a.length === b.length ? a.map(function(v, i){ return partOf(v, b[i], lost); }) : a;
      if(kindOf(a) !== 'object' || a instanceof Error) return a;
      var o = {};
      Object.keys(a).forEach(function(k){ if(k in b) o[k] = partOf(a[k], b[k], lost); else lost.n++; });
      return Object.keys(o).length ? o : a;
    }

    // ---- functions that remember their calls ----
    var spies = [], order = 0;
    function remember(name, base, undo){
      var impl, once = [], label = name, state;
      var clear = function(){ state.calls.length = state.results.length = state.contexts.length = state.instances.length = state.invocationCallOrder.length = 0; return f; };
      var f = function(){
        var args = Array.prototype.slice.call(arguments), use = once.length ? once.shift() : impl || base, res = { type: 'incomplete', value: undefined }, v;
        state.calls.push(args); state.contexts.push(this); state.instances.push(this); state.results.push(res); state.invocationCallOrder.push(++order);
        try{ v = !use ? undefined : new.target ? Reflect.construct(use, args) : use.apply(this, args); }
        catch(e){ res.type = 'throw'; res.value = e; throw e; }
        res.type = 'return'; res.value = v;
        return v;
      };
      state = { calls: [], results: [], contexts: [], instances: [], invocationCallOrder: [], get lastCall(){ return state.calls[state.calls.length - 1]; } };
      var api = {
        _isMockFunction: true, mock: state,
        getMockName: function(){ return label; }, mockName: function(n){ label = n; return f; },
        getMockImplementation: function(){ return once[0] || impl || base; },
        mockClear: clear,
        mockReset: function(){ clear(); impl = undefined; once = []; label = name; return f; },
        mockRestore: function(){ f.mockReset(); if(undo){ undo(); undo = null; } return f; },
        mockImplementation: function(fn){ impl = fn; return f; }, mockImplementationOnce: function(fn){ once.push(fn); return f; },
        mockReturnValue: function(v){ impl = function(){ return v; }; return f; }, mockReturnValueOnce: function(v){ once.push(function(){ return v; }); return f; },
        mockResolvedValue: function(v){ impl = function(){ return Promise.resolve(v); }; return f; }, mockResolvedValueOnce: function(v){ once.push(function(){ return Promise.resolve(v); }); return f; },
        mockRejectedValue: function(v){ impl = function(){ return Promise.reject(v); }; return f; }, mockRejectedValueOnce: function(v){ once.push(function(){ return Promise.reject(v); }); return f; },
        mockThrow: function(v){ impl = function(){ throw v; }; return f; }, mockThrowOnce: function(v){ once.push(function(){ throw v; }); return f; }
      };
      Object.keys(api).forEach(function(k){ Object.defineProperty(f, k, { value: api[k], configurable: true, writable: true }); });
      spies.push(f);
      return f;
    }
    function spyOn(obj, key, access){
      if(!isObj(obj) && typeof obj !== 'function') throw new Error('The vi.spyOn() function could not find an object to spy upon. The first argument must be defined.');
      var own = Object.getOwnPropertyDescriptor(obj, key), d = own, up = obj;
      while(!d && (up = Object.getPrototypeOf(up))) d = Object.getOwnPropertyDescriptor(up, key);
      var undo = function(){ if(own) Object.defineProperty(obj, key, own); else delete obj[key]; };
      if(access){
        if(!d || !d[access]) throw new Error('The vi.spyOn() function could not find the property "' + String(key) + '" with a ' + access + 'ter.');
        var g = remember(access + ' ' + String(key), d[access], undo), nd = { configurable: true, enumerable: d.enumerable, get: d.get, set: d.set };
        nd[access] = g; Object.defineProperty(obj, key, nd);
        return g;
      }
      var was = d && (d.get ? d.get.call(obj) : d.value);
      if(!d) throw new Error('The property "' + String(key) + '" is not defined on the object.');
      if(typeof was !== 'function') throw new Error('vi.spyOn() can only spy on a function. Received ' + (was === null ? 'null' : typeof was) + '.');
      if(was._isMockFunction) return was;
      var f = remember(String(key), was, undo);
      Object.defineProperty(obj, key, { configurable: true, enumerable: d.enumerable, writable: true, value: f });
      return f;
    }

    // ---- time in the hands of the test ----
    var clock = null, fixedDate = null, stubs = [];
    function swap(name, value){ var d = Object.getOwnPropertyDescriptor(G, name); Object.defineProperty(G, name, { configurable: true, writable: true, enumerable: d ? d.enumerable : true, value: value }); return function(){ if(d) Object.defineProperty(G, name, d); else delete G[name]; }; }
    function dateAt(now){
      var D = new Proxy(real.Date, {
        construct: function(T, args, by){ return Reflect.construct(T, args.length ? args : [now()], by === D ? T : by); },
        apply: function(){ return new real.Date(now()).toString(); },
        get: function(T, k){ return k === 'now' ? function(){ return now(); } : Reflect.get(T, k); }
      });
      return D;
    }
    function millis(t){ var n = t == null ? real.Date.now() : typeof t === 'number' ? t : new real.Date(t).getTime(); return n; }
    function useFakeTimers(opts){
      opts = opts || {};
      if(opts.shouldAdvanceTime) throw unknown('vi.useFakeTimers({ shouldAdvanceTime })');
      if(fixedDate){ fixedDate(); fixedDate = null; }
      if(clock) useRealTimers();
      var c = clock = { now: millis(opts.now), list: [], id: 0, start: 0, back: [] }; c.start = c.now;
      var add = function(every, fn, ms, args){ ms = Math.max(c.busy ? 1 : 0, Number(ms) || 0); c.list.push({ id: ++c.id, at: c.now + ms, every: every ? Math.max(1, ms) : 0, fn: fn, args: args }); return c.id; };
      var drop = function(id){ c.list = c.list.filter(function(t){ return t.id !== Number(id); }); };
      var made = {
        setTimeout: function(fn, ms){ return add(false, fn, ms, Array.prototype.slice.call(arguments, 2)); }, clearTimeout: drop,
        setInterval: function(fn, ms){ return add(true, fn, ms, Array.prototype.slice.call(arguments, 2)); }, clearInterval: drop,
        Date: dateAt(function(){ return c.now; }), performance: { now: function(){ return c.now - c.start; }, timeOrigin: c.start }
      };
      Object.keys(made).forEach(function(k){ if(opts.toFake ? opts.toFake.indexOf(k) !== -1 : !(opts.toNotFake && opts.toNotFake.indexOf(k) !== -1)) c.back.push(swap(k, made[k])); });
      return vi;
    }
    function useRealTimers(){ if(clock){ clock.back.forEach(function(f){ f(); }); clock = null; } if(fixedDate){ fixedDate(); fixedDate = null; } return vi; }
    function needClock(){ if(!clock) throw new Error('A function to advance timers was called but the timers APIs are not mocked. Call `vi.useFakeTimers()` in the test file first.'); return clock; }
    function nextTimer(c, limit){ var t = null; c.list.forEach(function(x){ if(x.at <= limit && (!t || x.at < t.at)) t = x; }); return t; }
    function fire(c, t){
      c.now = Math.max(c.now, t.at);
      if(t.every) t.at += t.every; else c.list.splice(c.list.indexOf(t), 1);
      c.busy = true;   // what a timer sets for «now» comes a millisecond later, so that the time moves
      try{ t.fn.apply(G, t.args); }finally{ c.busy = false; }
    }
    // one way through the timers, as steps, so that the async functions can let promises run between two of them
    function* steps(kind, ms){
      var c = needClock(), t, err, n = 0, last;
      if(kind === 'by'){ last = c.now + ms; }
      else if(kind === 'pending'){ last = c.list.reduce(function(a, x){ return Math.max(a, x.at); }, c.now); }
      else if(kind === 'next'){ if((t = nextTimer(c, Infinity))) fire(c, t); return; }
      else last = Infinity;
      while(clock === c && (t = nextTimer(c, last))){
        if(++n > 10000) throw new Error('Aborting after running 10000 timers, assuming an infinite loop!');
        try{ fire(c, t); }catch(e){ err = err || { e: e }; }
        yield;
      }
      if(last !== Infinity && clock === c) c.now = Math.max(c.now, last);
      if(err) throw err.e;
    }
    function now(kind){ return function(ms){ for(var x of steps(kind, ms)); return vi; }; }
    function later(kind){ return async function(ms){ needClock(); await pause(); for(var x of steps(kind, ms)) await pause(); await pause(); return vi; }; }
    async function waitFor(fn, o){
      o = typeof o === 'number' ? { timeout: o } : o || {};
      var end = real.Date.now() + (o.timeout == null ? 1000 : o.timeout), step = o.interval || 50;
      for(;;){
        try{ return await fn(); }catch(e){ if(real.Date.now() >= end) throw e; }
        if(clock) vi.advanceTimersByTime(step);
        await new Promise(function(r){ real.setTimeout.call(G, r, clock ? 0 : Math.min(step, 50)); });
      }
    }
    var each = function(m){ return function(){ spies.slice().forEach(function(f){ f[m](); }); return vi; }; };
    var vi = strictly({
      fn: function(impl){ return remember('vi.fn()', impl); }, spyOn: spyOn, isMockFunction: function(f){ return typeof f === 'function' && f._isMockFunction === true; }, mocked: function(x){ return x; },
      clearAllMocks: each('mockClear'), resetAllMocks: each('mockReset'),
      restoreAllMocks: function(){ spies.slice().forEach(function(f){ if(f.getMockName() !== 'vi.fn()') f.mockRestore(); }); return vi; },
      useFakeTimers: useFakeTimers, useRealTimers: useRealTimers, isFakeTimers: function(){ return !!clock; },
      setSystemTime: function(t){
        var at = millis(t);
        if(clock){ var by = at - clock.now; clock.list.forEach(function(x){ x.at += by; }); clock.start += by; clock.now = at; }
        else{ if(fixedDate) fixedDate(); fixedDate = swap('Date', dateAt(function(){ return at; })); }
        return vi;
      },
      getMockedSystemTime: function(){ return clock || fixedDate ? new G.Date() : null; }, getRealSystemTime: function(){ return real.Date.now(); },
      advanceTimersByTime: now('by'), advanceTimersByTimeAsync: later('by'), runAllTimers: now('all'), runAllTimersAsync: later('all'),
      runOnlyPendingTimers: now('pending'), runOnlyPendingTimersAsync: later('pending'), advanceTimersToNextTimer: now('next'), advanceTimersToNextTimerAsync: later('next'),
      getTimerCount: function(){ return needClock().list.length; }, clearAllTimers: function(){ needClock().list = []; return vi; },
      stubGlobal: function(name, value){ stubs.push(swap(name, value)); return vi; }, unstubAllGlobals: function(){ while(stubs.length) stubs.pop()(); return vi; },
      waitFor: waitFor
    }, 'vi.');

    // ---- expect ----
    function AssertionError(message, d){ var e = new Error(message); e.name = 'AssertionError'; if(d) e.diff = d; return e; }
    var nth = function(n){ return n + (n % 10 === 1 && n % 100 !== 11 ? 'st' : n % 10 === 2 && n % 100 !== 12 ? 'nd' : n % 10 === 3 && n % 100 !== 13 ? 'rd' : 'th'); };
    var cur = null;   // the test that runs
    function spyOf(f){ if(typeof f !== 'function' || !f._isMockFunction) throw new TypeError(line(f) + ' is not a spy or a call to a spy!'); return f; }
    function callsText(f, want){
      var calls = f.mock.calls, name = f.getMockName();
      return (calls.length ? '\n\nReceived:\n\n' + calls.slice(0, 5).map(function(c, i){
        return '  ' + nth(i + 1) + ' ' + name + ' call:\n\n' + (want ? tall(c) === tall(want) ? 'Compared values have no visual difference.' : diffLines(tall(want), tall(c)).map(function(l){ return l[0] === ' ' ? '  ' + l.slice(2) : l; }).join('\n') : tall(c, '', [], true).split('\n').map(function(l){ return '    ' + l; }).join('\n')) + '\n';
      }).join('\n') + '\n' : '\n') + '\nNumber of calls: ' + calls.length + '\n';
    }
    function pathOf(obj, key){
      var keys = Array.isArray(key) ? key : String(key).replace(/\[(\w+)\]/g, '.$1').split('.'), v = obj;
      if(!Array.isArray(key) && obj != null && has(Object(obj), key)) return { found: true, value: obj[key] };
      for(var i = 0; i < keys.length; i++){ if(v == null || !(keys[i] in Object(v))) return { found: false }; v = v[keys[i]]; }
      return { found: true, value: v };
    }
    // name: function(got, args) → [passes, what follows «expected … » (with «not» put in by hand), compare these two?]
    function bool(ok, yes, no, d){ return { ok: !!ok, yes: yes, no: no, d: d }; }
    function plain(ok, got, rest, d, no){ return bool(ok, 'expected ' + line(got) + ' to ' + rest, 'expected ' + line(got) + ' ' + (no || 'not to ') + rest, d); }
    function than(ok, got, w, how){ return bool(ok, 'expected ' + line(got) + ' to be ' + how + ' ' + line(w), 'expected ' + line(got) + ' to be not ' + how + ' ' + line(w)); }
    var M = {
      toBe: function(got, a){
        var w = a[0], ok = Object.is(got, w), more = '';
        if(!ok && isObj(got) && isObj(w)){
          var use = equal(got, w, { strict: true }) ? 'toStrictEqual' : equal(got, w) ? 'toEqual' : '';
          if(use) more = '\n\nIf it should pass with deep equality, replace "toBe" with "' + use + '"\n\nExpected: ' + line(got) + '\nReceived: serializes to the same string\n';
        }
        return bool(ok, 'expected ' + line(got) + ' to be ' + line(w) + ' // Object.is equality' + more, 'expected ' + line(got) + ' not to be ' + line(w) + ' // Object.is equality', [got, w]);
      },
      toEqual: function(got, a){ return bool(equal(got, a[0]), 'expected ' + line(got) + ' to deeply equal ' + line(a[0]), 'expected ' + line(got) + ' to not deeply equal ' + line(a[0]), [got, a[0]]); },
      toStrictEqual: function(got, a){ return bool(equal(got, a[0], { strict: true }), 'expected ' + line(got) + ' to strictly equal ' + line(a[0]), 'expected ' + line(got) + ' to not strictly equal ' + line(a[0]), [got, a[0]]); },
      toMatchObject: function(got, a){
        var lost = { n: 0 }, part = partOf(got, a[0], lost), ok = equal(got, a[0], { part: true });
        return bool(ok, 'expected ' + line(got) + ' to match object ' + line(a[0]) + (lost.n ? '\n(' + lost.n + ' matching propert' + (lost.n === 1 ? 'y' : 'ies') + ' omitted from actual)' : ''), 'expected ' + line(got) + ' to not match object ' + line(a[0]), [part, a[0]]);
      },
      toBeNull: function(got){ return plain(got === null, got, 'be null', [got, null]); }, toBeUndefined: function(got){ return plain(got === undefined, got, 'be undefined', [got, undefined]); },
      toBeDefined: function(got){ return plain(got !== undefined, got, 'be defined'); }, toBeNaN: function(got){ return plain(Number.isNaN(got), got, 'be NaN', [got, NaN]); },
      toBeTruthy: function(got){ return plain(got, got, 'be truthy', [got, true], 'to not '); }, toBeFalsy: function(got){ return plain(!got, got, 'be falsy', [got, false], 'to not '); },
      toBeGreaterThan: function(got, a){ return than(number(got) > a[0], got, a[0], 'greater than'); }, toBeGreaterThanOrEqual: function(got, a){ return than(number(got) >= a[0], got, a[0], 'greater than or equal to'); },
      toBeLessThan: function(got, a){ return than(number(got) < a[0], got, a[0], 'less than'); }, toBeLessThanOrEqual: function(got, a){ return than(number(got) <= a[0], got, a[0], 'less than or equal to'); },
      toBeCloseTo: function(got, a){
        var by = Math.pow(10, -(a[1] == null ? 2 : a[1])) / 2, gap = Math.abs(a[0] - got);
        return bool(Object.is(got, a[0]) || gap < by, 'expected ' + line(got) + ' to be close to ' + line(a[0]) + ', received difference is ' + gap + ', but expected ' + by, 'expected ' + line(got) + ' to not be close to ' + line(a[0]) + ', received difference is ' + gap + ', but expected ' + by);
      },
      toBeInstanceOf: function(got, a){ return bool(got instanceof a[0], 'expected ' + line(got) + ' to be an instance of ' + a[0].name, 'expected ' + line(got) + ' to not be an instance of ' + a[0].name); },
      toBeTypeOf: function(got, a){ return bool(typeof got === a[0], 'expected ' + line(got) + ' to be type of ' + line(a[0]), 'expected ' + line(got) + ' not to be type of ' + line(a[0]), [typeof got, a[0]]); },
      toBeOneOf: function(got, a){ return bool(Array.from(a[0]).some(function(v){ return equal(got, v); }), 'expected ' + line(got) + ' to be one of ' + line(a[0]), 'expected ' + line(got) + ' to not be one of ' + line(a[0])); },
      toContain: function(got, a){
        if(typeof got === 'string') return plain(got.indexOf(a[0]) !== -1, got, 'contain ' + line(a[0]), [got, a[0]]);
        if(got == null || typeof got[Symbol.iterator] !== 'function') throw AssertionError('expected ' + line(got) + ' to include ' + line(a[0]));
        return bool(Array.from(got).some(function(v){ return v === a[0] || Object.is(v, a[0]); }), 'expected ' + line(got) + ' to include ' + line(a[0]), 'expected ' + line(got) + ' to not include ' + line(a[0]));
      },
      toContainEqual: function(got, a){ return plain(Array.from(got).some(function(v){ return equal(v, a[0]); }), got, 'deep equally contain ' + line(a[0]), [got, a[0]], 'to not '); },
      toHaveLength: function(got, a){
        if(got == null || got.length === undefined) throw AssertionError('expected ' + line(got) + ' to have property \'length\'');
        return bool(got.length === a[0], 'expected ' + line(got) + ' to have a length of ' + line(a[0]) + ' but got ' + line(got.length), 'expected ' + line(got) + ' to not have a length of ' + line(a[0]), [got.length, a[0]]);
      },
      toMatch: function(got, a){
        if(typeof got !== 'string') throw new TypeError('.toMatch() expects to receive a string, but got ' + typeof got);
        return typeof a[0] === 'string' ? plain(got.indexOf(a[0]) !== -1, got, 'match ' + line(a[0]), [got, a[0]]) : plain(got.search(a[0]) !== -1, got, 'match ' + line(a[0]), [got, a[0]]);
      },
      toHaveProperty: function(got, a){
        var p = pathOf(got, a[0]), value = a.length > 1, name = '"' + (Array.isArray(a[0]) ? a[0].join('.') : a[0]) + '"', rest = name + (value ? ' with value ' + line(a[1]) : '');
        return bool(p.found && (!value || equal(p.value, a[1])), 'expected ' + line(got) + ' to have property ' + rest, 'expected ' + line(got) + ' to not have property ' + rest, value ? [p.value, a[1]] : null);
      },
      toSatisfy: function(got, a){ return plain(a[0](got), got, 'satisfy ' + line(a[0])); },
      toHaveBeenCalled: function(got){ var f = spyOf(got), n = f.mock.calls.length, name = '"' + f.getMockName() + '"'; return bool(n, 'expected ' + name + ' to be called at least once', 'expected ' + name + ' to not be called at all, but actually been called ' + n + ' times' + callsText(f)); },
      toHaveBeenCalledTimes: function(got, a){ var f = spyOf(got), n = f.mock.calls.length, name = '"' + f.getMockName() + '"'; return bool(n === a[0], 'expected ' + name + ' to be called ' + a[0] + ' times, but got ' + n + ' times', 'expected ' + name + ' to not be called ' + a[0] + ' times'); },
      toHaveBeenCalledOnce: function(got){ var f = spyOf(got), n = f.mock.calls.length, name = '"' + f.getMockName() + '"'; return bool(n === 1, 'expected ' + name + ' to be called once, but got ' + n + ' times', 'expected ' + name + ' to not be called once'); },
      toHaveBeenCalledWith: function(got, a){ var f = spyOf(got), name = '"' + f.getMockName() + '"'; return bool(f.mock.calls.some(function(c){ return equal(c, a); }), 'expected ' + name + ' to be called with arguments: ' + line(a) + callsText(f, a), 'expected ' + name + ' to not be called with arguments: ' + line(a) + callsText(f, a)); },
      toHaveBeenCalledExactlyOnceWith: function(got, a){ var f = spyOf(got), name = '"' + f.getMockName() + '"'; return bool(f.mock.calls.length === 1 && equal(f.mock.calls[0], a), 'expected ' + name + ' to be called once with arguments: ' + line(a) + callsText(f, a), 'expected ' + name + ' to not be called once with arguments: ' + line(a) + callsText(f, a)); },
      toHaveBeenLastCalledWith: function(got, a){ var f = spyOf(got), name = '"' + f.getMockName() + '"', c = f.mock.lastCall; return bool(c && equal(c, a), 'expected last ' + name + ' call to have been called with ' + line(a), 'expected last ' + name + ' call to not have been called with ' + line(a), [c, a]); },
      toHaveBeenNthCalledWith: function(got, a){ var f = spyOf(got), name = '"' + f.getMockName() + '"', w = a.slice(1), c = f.mock.calls[a[0] - 1]; return bool(c && equal(c, w), 'expected ' + nth(a[0]) + ' ' + name + ' call to have been called with ' + line(w) + (c ? '' : ', but called only ' + f.mock.calls.length + ' times'), 'expected ' + nth(a[0]) + ' ' + name + ' call to not have been called with ' + line(w), c ? [c, w] : null); },
      toHaveReturnedWith: function(got, a){ var f = spyOf(got), name = '"' + f.getMockName() + '"'; return bool(f.mock.results.some(function(r){ return r.type === 'return' && equal(r.value, a[0]); }), 'expected ' + name + ' to return with: ' + line(a[0]) + ' at least once', 'expected ' + name + ' to not return with: ' + line(a[0])); },
      toThrow: function(got, a, mode){
        var thrown = null, w = a[0];
        if(mode === 'rejects') thrown = { e: got };
        else{
          if(typeof got !== 'function') throw AssertionError('expected ' + line(got) + ' to be a function');
          try{ got(); }catch(e){ thrown = { e: e }; }
        }
        var who = mode === 'rejects' ? '[Function]' : '[Function' + (got.name ? ' ' + got.name : '') + ']', e = thrown && thrown.e, msg = e && e.message !== undefined ? String(e.message) : String(e);
        var brief = e instanceof Error || isObj(e) && e.name ? e.name + ': ' + e.message : String(e);
        if(!a.length) return bool(thrown, 'expected ' + who + ' to throw an error', 'expected ' + who + ' to not throw an error but ' + text(brief) + ' was thrown', thrown ? [brief, undefined] : null);
        if(!thrown) return bool(false, typeof w === 'function' ? "expected function to throw an error, but it didn't" : 'expected ' + who + ' to throw an error', '', typeof w === 'function' ? null : [undefined, null]);
        if(typeof w === 'string') return bool(msg.indexOf(w) !== -1, 'expected ' + who + ' to throw error including ' + text(w) + ' but got ' + text(msg), 'expected ' + who + ' to throw error not including ' + text(w), [msg, w]);
        if(tagOf(w) === 'RegExp') return bool(w.test(msg), 'expected ' + who + ' to throw error matching ' + line(w) + ' but got ' + text(msg), 'expected ' + who + ' to throw error not matching ' + line(w), [msg, w]);
        if(typeof w === 'function') return bool(e instanceof w, 'expected error to be instance of ' + w.name, 'expected error not to be instance of ' + w.name, [e, w]);
        if(matcher(w)) return bool(w.asymmetricMatch(e), 'expected error to match asymmetric matcher', 'expected error not to match asymmetric matcher', [e, w]);
        if(w instanceof Error) return bool(equal(e, w), 'expected a thrown error to be ' + line(w), 'expected a thrown error not to be ' + line(w), [e, w]);
        throw unknown('toThrow(' + line(w) + ')');
      }
    };
    M.toThrowError = M.toThrow;
    function number(v){ if(typeof v !== 'number' && typeof v !== 'bigint') throw new TypeError('actual value must be number or bigint, received "' + typeof v + '"'); return v; }
    function check(name, got, args, not, mode, note){
      if(cur) cur.asserts++;
      var r = M[name](got, args, mode);
      if(r.ok !== !!not) return;
      throw AssertionError((note ? note + ': ' : '') + (not ? r.no : r.yes), r.d ? diff(r.d[0], r.d[1]) : null);
    }
    function expectations(got, note, not, mode){
      var o = {};
      Object.keys(M).forEach(function(name){
        o[name] = function(){
          var args = Array.prototype.slice.call(arguments);
          if(!mode) return check(name, got, args, not, null, note);
          // .resolves and .rejects answer with a promise; a test that does not wait for it is told so
          var mine = cur, p = Promise.resolve(typeof got === 'function' && mode === 'rejects' ? got() : got).then(function(v){
            if(mode === 'rejects') throw Object.assign(new Error('promise resolved "' + plainText(v) + '" instead of rejecting'), { diff: diff(v, new Error('rejected promise')) });
            return check(name, v, args, not, mode, note);
          }, function(e){
            if(mode === 'resolves') throw new Error('promise rejected "' + plainText(e) + '" instead of resolving');
            return check(name, e, args, not, mode, note);
          });
          var rec = { awaited: false, how: mode + (not ? '.not' : '') + '.' + name, p: p.then(function(){ return null; }, function(e){ return { e: e }; }) };
          if(mine) mine.pending.push(rec);
          return { then: function(a, b){ rec.awaited = true; return p.then(a, b); }, catch: function(b){ rec.awaited = true; return p.catch(b); }, finally: function(f){ rec.awaited = true; return p.finally(f); }, [Symbol.toStringTag]: 'Promise' };
        };
      });
      return new Proxy(o, { get: function(t, k){
        if(k in t || typeof k === 'symbol') return t[k];
        if(k === 'not') return expectations(got, note, !not, mode);
        if((k === 'resolves' || k === 'rejects') && !mode){
          if(!(got && typeof got.then === 'function') && typeof got !== 'function') throw new TypeError('You must provide a Promise to expect() when using .' + k + ", not '" + typeof got + "'.");
          return expectations(got, note, not, k);
        }
        if(hush[k]) return undefined;
        throw unknown('expect(…).' + String(k));
      } });
    }
    function plainText(v){ return v instanceof Error ? v.name + ': ' + v.message : isObj(v) ? line(v) : String(v); }
    var expect = function(got, note){ return expectations(got, note, false, null); };
    function typeTest(T){ return function(v){ return T === String ? typeof v === 'string' || v instanceof String : T === Number ? typeof v === 'number' || v instanceof Number : T === Boolean ? typeof v === 'boolean' || v instanceof Boolean : T === Function ? typeof v === 'function' : T === Object ? isObj(v) : T === BigInt ? typeof v === 'bigint' : T === Symbol ? typeof v === 'symbol' : v instanceof T || (T === real.Date || T === G.Date) && tagOf(v) === 'Date'; }; }
    function asym(not){
      var t = function(name, arg, test){
        if(not) name = name.replace('Containing', 'NotContaining').replace('Matching', 'NotMatching');
        var m = any(function(){ return name + ' ' + tall(arg).replace(/,\n\s*(?=[}\]])/g, '').replace(/([{\[])\n\s*/g, '$1').replace(/,\n\s*/g, ', '); }, function(v){ return !!test(v) !== !!not; });
        m.tall = function(pad, seen){ return name + ' ' + tall(arg, pad, seen); };
        return m;
      };
      return {
        objectContaining: function(o){ return t('ObjectContaining', o, function(v){ return isObj(v) && Object.keys(o).every(function(k){ return k in v && equal(v[k], o[k]); }); }); },
        arrayContaining: function(l){ return t('ArrayContaining', l, function(v){ return Array.isArray(v) && l.every(function(x){ return v.some(function(y){ return equal(y, x); }); }); }); },
        stringContaining: function(s){ return t('StringContaining', s, function(v){ return typeof v === 'string' && v.indexOf(s) !== -1; }); },
        stringMatching: function(r){ return t('StringMatching', r, function(v){ return typeof v === 'string' && new RegExp(r).test(v); }); },
        closeTo: function(n, d){ return any(function(){ return 'NumberCloseTo ' + n + ' (' + (d == null ? 2 : d) + (d === 1 ? ' digit)' : ' digits)'); }, function(v){ return (typeof v === 'number' && (v === n || Math.abs(v - n) < Math.pow(10, -(d == null ? 2 : d)) / 2)) !== !!not; }); }
      };
    }
    Object.assign(expect, asym(false), {
      any: function(T){ if(typeof T !== 'function') throw new TypeError('any() expects to be passed a constructor function. Please pass one or use anything() to match any object.'); return any(function(){ return 'Any<' + T.name + '>'; }, typeTest(T)); },
      anything: function(){ return any(function(){ return 'Anything'; }, function(v){ return v != null; }); },
      not: strictly(asym(true), 'expect.not.'),
      assertions: function(n){ if(cur) cur.want = n; }, hasAssertions: function(){ if(cur) cur.wantSome = true; },
      unreachable: function(m){ throw AssertionError('expected ' + (m ? '"' + m + '" ' : '') + 'not to be reached'); }
    });
    expect = strictly(expect, 'expect.');

    // ---- the tests of one file ----
    var out = [], place = '', lastPlace = null;
    var con = makeConsole(function(kind, l){ var where = (kind === 'log' ? 'stdout' : 'stderr') + ' | ' + place; if(where !== lastPlace){ out.push((out.length ? '\n' : '') + where); lastPlace = where; } out.push(l); });
    function named(name, args, i){
      if(typeof name === 'function') name = name.name || '<anonymous>';
      name = String(name);
      var all = Array.isArray(args) ? args : [args], k = 0, first = all[0];
      name = name.replace(/%%/g, '\u0001').replace(/%#/g, String(i)).replace(/%\$/g, String(i + 1));
      name = name.replace(/%([sdifjoO])/g, function(m, f){
        if(k >= all.length) return m;
        var v = all[k++];
        return f === 's' ? typeof v === 'string' ? v : isObj(v) ? short(v, 1e4, []) : Object.is(v, -0) ? '-0' : String(v) : f === 'i' ? String(parseInt(v, 10)) : f === 'd' ? typeof v === 'bigint' ? v + 'n' : String(Number(v)) : f === 'f' ? String(parseFloat(v)) : f === 'j' ? JSON.stringify(v) : short(v, 1e4, []);
      });
      if(isObj(first) && !Array.isArray(first)) name = name.replace(/\$([\w$.]+)/g, function(m, p){ var r = pathOf(first, p); return r.found ? typeof r.value === 'string' ? r.value : line(r.value) : 'undefined'; });
      return name.replace(/\u0001/g, '%');
    }
    async function oneFile(file, files){
      var root = { kind: 'suite', name: '', mode: 'run', tasks: [], up: null, before: [], after: [], beforeEach: [], afterEach: [] }, at = root, unhandled = [], running = false;
      function options(a){   // (name, fn, timeout | options) or (name, options, fn)
        var fn = typeof a[1] === 'function' ? a[1] : a[2], o = typeof a[1] === 'function' ? a[2] : a[1];
        return { fn: typeof fn === 'function' ? fn : null, o: typeof o === 'number' ? { timeout: o } : o || {} };
      }
      function maker(kind){
        function add(mode, name, fn, o){
          if(running) throw new Error('Calling the ' + (kind === 'test' ? 'test' : 'suite') + ' function inside another test function is not allowed. Please put it inside "describe" or "suite" so it can be properly collected.');
          var t = { kind: kind, name: typeof name === 'function' ? name.name || '<anonymous>' : String(name), mode: o.only ? 'only' : o.skip ? 'skip' : o.todo ? 'todo' : mode, fn: fn, o: o, up: at, tasks: [], before: [], after: [], beforeEach: [], afterEach: [] };
          if(!fn && t.mode === 'run') t.mode = 'todo';
          at.tasks.push(t);
        }
        var make = function(mode, flip){
          var f = function(name){ var p = options(arguments); add(mode, name, p.fn, Object.assign({}, p.o, flip)); };
          var table = function(spread){ return function(list){
            if(list && list.raw) throw unknown((kind === 'test' ? 'it' : 'describe') + '.each`…`');
            return function(name){ var p = options(arguments); Array.from(list).forEach(function(row, i){ add(mode, named(name, row, i), p.fn && function(ctx){ return spread && Array.isArray(row) ? p.fn.apply(null, row) : spread ? p.fn(row) : p.fn(row, ctx); }, Object.assign({}, p.o, flip)); }); };
          }; };
          f.each = table(true); f.for = table(false);
          return f;
        };
        var f = make('run'), more = { only: make('only'), skip: make('skip'), todo: make('todo'), skipIf: function(x){ return x ? make('skip') : make('run'); }, runIf: function(x){ return x ? make('run') : make('skip'); } };
        if(kind === 'test') more.fails = make('run', { fails: true });
        Object.keys(more).forEach(function(k){ f[k] = typeof more[k] === 'function' && more[k].each ? strictly(more[k], (kind === 'test' ? 'it.' : 'describe.') + k + '.') : more[k]; });
        return strictly(f, kind === 'test' ? 'it.' : 'describe.');
      }
      var hook = function(where){ return function(fn, ms){ at[where].push({ fn: fn, ms: ms }); }; };
      var it = maker('test'), describe = maker('suite');
      var api = strictly({ it: it, test: it, describe: describe, suite: describe, expect: expect, vi: vi, vitest: vi, beforeAll: hook('before'), afterAll: hook('after'), beforeEach: hook('beforeEach'), afterEach: hook('afterEach'),
        onTestFinished: function(fn){ if(!cur) throw new Error('Hook onTestFinished() can only be called inside a test'); cur.done.push(fn); } }, '');

      // ---- modules: import and export lines become names handed over by this loader ----
      var made = {};
      var folder = function(n){ return n.indexOf('/') === -1 ? '' : n.slice(0, n.lastIndexOf('/') + 1); };
      function find(from, spec){
        var parts = (folder(from) + spec).split('/'), path = [];
        parts.forEach(function(p){ if(p === '..') path.pop(); else if(p !== '.' && p) path.push(p); });
        return path.join('/');
      }
      function load(name){ return made[name] || (made[name] = run(name)); }
      async function run(name){
        var src = files.filter(function(f){ return f[0] === name; })[0][1], uses = [], gives = [];
        var take = function(spec, names, star){ uses.push({ spec: spec, names: names, star: star }); return ''; };
        var body = src.replace(/^import\s+(?:([\w$]+)\s*,?\s*)?(?:\*\s+as\s+([\w$]+)|\{([^}]*)\})?\s*from\s*(["'])([^"'\n]+)\4[ \t]*;?/gm, function(m, def, star, list, q, spec){
          var names = (list || '').replace(/\/\/.*$/gm, '').split(',').map(function(s){ return s.trim(); }).filter(Boolean).map(function(s){ var p = s.split(/\s+as\s+/); return [p[0], p[1] || p[0]]; });
          if(def) names.push(['default', def]);
          take(spec, names, star);
          return m.replace(/[^\n]/g, '');   // the lines keep their numbers
        }).replace(/^import\s*(["'])([^"'\n]+)\1[ \t]*;?/gm, function(m, q, spec){ return take(spec, []); })
          .replace(/^export\s+default\s+/gm, function(){ gives.push(['default', '__default']); return 'const __default = '; })
          .replace(/^export\s+((?:async\s+)?function\s*\*?|class|const|let|var)\s+([\w$]+)/gm, function(m, what, n){ gives.push([n, n]); return what + ' ' + n; })
          .replace(/^export\s*\{([^}]*)\}[ \t]*;?/gm, function(m, list){ list.split(',').map(function(s){ return s.trim(); }).filter(Boolean).forEach(function(s){ var p = s.split(/\s+as\s+/); gives.push([p[1] || p[0], p[0]]); }); return ''; });
        var bad = /^(?:import|export)\b.*/m.exec(body);
        if(bad && !/^import\s*[(.]/.test(bad[0])) throw unknown(bad[0].trim());
        var head = [], values = [];
        for(var i = 0; i < uses.length; i++){
          var u = uses[i], mod;   // a name that a file does not export is undefined, as in Vitest
          if(u.spec === 'vitest') mod = api;
          else if(/^\.\.?\//.test(u.spec)){
            var file2 = find(name, u.spec);
            if(!files.some(function(f){ return f[0] === file2; })) throw new Error('Cannot find module \'' + u.spec + '\' imported from ' + name);
            mod = await load(file2);
          }else throw new Error(NO.module.replace('{x}', u.spec));
          if(u.star){ head.push(u.star); values.push(mod); }
          u.names.forEach(function(n){ head.push(n[1]); values.push(mod[n[0]]); });
        }
        var end = '\n;return {' + gives.map(function(g){ return JSON.stringify(g[0]) + ': ' + g[1]; }).join(', ') + '};';
        var fn = AsyncFunction.apply(null, ['console'].concat(head).concat('"use strict";' + body + end));
        return fn.apply(undefined, [con].concat(values));
      }

      // ---- running ----
      var guard = function(e){ unhandled.push(e); };
      var onBad = function(ev){ if(ev.preventDefault) ev.preventDefault(); guard(ev.reason); };
      if(typeof G.addEventListener === 'function') G.addEventListener('unhandledrejection', onBad); else if(typeof G.__unhandled === 'function') G.__unhandled(guard);
      function timed(fn, args, ms, what){
        return new Promise(function(done, fail){
          var t = ms > 0 && ms !== Infinity ? real.setTimeout.call(G, function(){ fail(new Error((what || 'Test') + ' timed out in ' + ms + 'ms.\nIf this is a long-running ' + (what ? 'hook' : 'test') + ', pass a timeout value as the last argument or configure it globally with "' + (what ? 'hookTimeout' : 'testTimeout') + '".')); }, ms) : 0;
          var end = function(f){ return function(v){ real.clearTimeout.call(G, t); f(v); }; };
          try{ Promise.resolve(fn.apply(null, args || [])).then(end(done), end(fail)); }catch(e){ end(fail)(e); }
        });
      }
      var fullName = function(t){ var n = []; for(; t && t.up; t = t.up) n.unshift(t.name); return [file].concat(n).join(' > '); };
      var count = { passed: 0, failed: 0, skipped: 0, todo: 0 }, fails = [], anyOnly = false;
      async function collect(s){
        for(var i = 0; i < s.tasks.length; i++){ var t = s.tasks[i]; if(t.mode === 'only') anyOnly = true; if(t.kind === 'suite' && t.fn){ at = t; await t.fn(); at = s; await collect(t); } }
      }
      // what runs: with «only» somewhere, nothing else does; a skipped group skips everything in it
      function plan(s, mode, chosen){
        var some = false;
        s.tasks.forEach(function(t){
          t.pick = chosen || t.mode === 'only';
          t.plan = mode !== 'run' ? mode : t.mode === 'skip' || t.mode === 'todo' ? t.mode : 'run';
          if(t.kind === 'suite'){ var inside = plan(t, t.plan, t.pick); some = some || inside; if(inside) t.some = true; }
          else{ if(t.plan === 'run' && anyOnly && !t.pick) t.plan = 'skip'; if(t.plan === 'run') some = true; }
        });
        return some;
      }
      async function runTest(t){
        var ups = []; for(var s = t.up; s; s = s.up) ups.unshift(s);
        var mine = null, errors = [], ms = t.o.timeout || job.timeout || 5000, tries = 1 + (t.o.retry || 0);
        place = fullName(t);
        for(var n = 0; n < tries; n++){
          errors = []; mine = cur = { asserts: 0, pending: [], done: [] };
          vi.clearAllMocks();
          var undo = [], h, i, ctx = { expect: expect, task: { name: t.name }, onTestFinished: function(f){ mine.done.push(f); }, skip: function(){ throw unknown('context.skip()'); } };
          try{
            for(i = 0; i < ups.length; i++) for(h of ups[i].beforeEach){ var back = await timed(h.fn, [ctx], h.ms || 10000, 'Hook'); if(typeof back === 'function') undo.unshift({ fn: back }); }
            running = true;
            await timed(t.fn, [ctx], ms);
            running = false;
            for(h of mine.pending){
              var r = await h.p;
              if(r && !h.awaited) errors.push(r.e);
              if(!h.awaited) errors.push(new Error('Promise returned by `expect(actual).' + h.how + '(expected)` was not awaited. This assertion is asynchronous and must be awaited; otherwise, it is not guaranteed to complete before the test finishes:\n\nawait expect(actual).' + h.how + '(expected)\n'));
            }
            if(mine.want !== undefined && mine.want !== mine.asserts) throw new Error('expected number of assertions to be ' + mine.want + ', but got ' + mine.asserts);
            if(mine.wantSome && !mine.asserts) throw new Error('expected any number of assertion, but got none');
          }catch(e){ errors.push(e); }
          running = false;
          for(i = ups.length - 1; i >= 0; i--) for(h of ups[i].afterEach.slice().reverse()) try{ await timed(h.fn, [ctx], h.ms || 10000, 'Hook'); }catch(e){ errors.push(e); }
          for(h of undo) try{ await timed(h.fn, [], 10000, 'Hook'); }catch(e){ errors.push(e); }
          for(h of mine.done.reverse()) try{ await timed(h, [ctx], 10000, 'Hook'); }catch(e){ errors.push(e); }
          cur = null;
          if(t.o.fails) errors = errors.length ? [] : [new Error('Expect test to fail')];
          if(!errors.length) break;
        }
        t.state = errors.length ? 'failed' : 'passed'; t.errors = errors;
        if(errors.length) fails.push({ where: fullName(t), errors: errors });
      }
      async function runSuite(s){
        var dead = null, undo = [], h, t;
        if(s.up || s.some) place = fullName(s);
        if(s.some) try{ for(h of s.before){ var back = await timed(h.fn, [], h.ms || 10000, 'Hook'); if(typeof back === 'function') undo.unshift(back); } }catch(e){ dead = e; }
        for(t of s.tasks){
          if(job.bail && fails.length) return;
          if(t.kind === 'suite') await (dead ? skipAll(t) : runSuite(t));
          else if(dead || t.plan !== 'run') t.state = t.plan === 'todo' ? 'todo' : 'skipped';
          else await runTest(t);
          if(t.kind === 'test') count[t.state]++;
        }
        if(s.some) for(h of s.after.slice().reverse().map(function(x){ return x.fn; }).concat(undo)) try{ await timed(h, [], 10000, 'Hook'); }catch(e){ dead = dead || e; }
        if(dead){ s.state = 'failed'; fails.push({ where: fullName(s), errors: [dead], suite: true }); }
      }
      function skipAll(s){ s.tasks.forEach(function(t){ if(t.kind === 'suite') return skipAll(t); t.state = t.plan === 'todo' ? 'todo' : 'skipped'; count[t.state]++; }); }
      place = file;
      var broken = null, total = 0;
      var size = function(s){ return s.tasks.reduce(function(a, t){ return a + (t.kind === 'suite' ? size(t) : 1); }, 0); };
      try{ await load(file); await collect(root); total = size(root); if(!total) throw new Error('No test suite found in file ' + file); }catch(e){ broken = e; }
      if(broken) fails.push({ where: file + ' [ ' + file + ' ]', errors: [broken], suite: true });
      else{ root.some = plan(root, 'run', false); await runSuite(root); }
      await pause(); await pause();
      if(typeof G.removeEventListener === 'function') G.removeEventListener('unhandledrejection', onBad); else if(typeof G.__unhandled === 'function') G.__unhandled(null);
      // nothing of this file stays for the next one
      useRealTimers(); vi.unstubAllGlobals(); spies.slice().forEach(function(f){ f.mockRestore(); }); spies = [];

      // ---- the report ----
      var rows = [], bits = ['failed', 'skipped', 'todo'].filter(function(k){ return count[k]; }).map(function(k){ return count[k] + ' ' + k; });
      var stateOf = function(s){ var l = s.tasks.map(function(t){ return t.kind === 'suite' ? stateOf(t) : t.state; }); return s.state === 'failed' || l.indexOf('failed') !== -1 ? 'failed' : l.indexOf('passed') !== -1 ? 'passed' : 'skipped'; };
      var SIGN = { passed: '✓', failed: '×', skipped: '↓', todo: '□' };
      var show = function(s, pad){ s.tasks.forEach(function(t){
        if(t.kind === 'suite'){ var st = stateOf(t); rows.push(pad + (st === 'failed' ? '❯' : SIGN[st]) + ' ' + t.name + ' (' + size(t) + ')'); show(t, pad + '  '); }
        else rows.push(pad + SIGN[t.state] + ' ' + t.name);
      }); };
      rows.push((fails.length ? ' ❯ ' : ' ✓ ') + file + ' (' + total + ' test' + (total === 1 ? '' : 's') + (bits.length ? ' | ' + bits.join(' | ') : '') + ')');
      show(root, '   ');
      var flat = function(s, up){ return s.tasks.reduce(function(a, t){ var n = up.concat(t.name); return a.concat(t.kind === 'suite' ? flat(t, n) : [{ name: n.join(' > '), state: t.state, errors: (t.errors || []).map(function(e){ return { m: String(e && e.message !== undefined ? e.message : e), d: e && e.diff }; }) }]); }, []); };
      return { rows: rows, count: count, total: total, fails: fails, unhandled: unhandled, tests: function(){ return flat(root, []); } };
    }

    var names = job.files.map(function(f){ return f[0]; }).filter(function(n){ return /\.(test|spec)\.js$/.test(n); }), res = [], sum = { passed: 0, failed: 0, skipped: 0, todo: 0 }, total = 0, fails = [], loose = [];
    for(var n of names){
      var r = await oneFile(n, job.files);
      res.push(r); total += r.total; fails = fails.concat(r.fails); loose = loose.concat(r.unhandled);
      Object.keys(sum).forEach(function(k){ sum[k] += r.count[k]; });
      if(job.bail && fails.length + loose.length) break;
    }
    var say = function(e){ return e && e.message !== undefined ? (e.name || 'Error') + ': ' + e.message + (e.diff ? '\n\n' + e.diff : '') : 'Error: ' + String(e); };
    var parts = function(l){ return l.filter(function(x){ return x[0]; }).map(function(x){ return x[0] + ' ' + x[1]; }).join(' | '); };
    if(out.length) out.push('');
    res.forEach(function(x){ out = out.concat(x.rows); });
    if(fails.length) out.push('');
    fails.forEach(function(f){ out.push(' FAIL  ' + f.where); f.errors.forEach(function(e){ out.push(say(e).replace(/\n+$/, ''), ''); }); });
    if(!fails.length) out.push('');
    loose.forEach(function(e){ out.push(' Unhandled Rejection', say(e), ''); });
    var badFiles = res.filter(function(x){ return x.fails.length; }).length;
    out.push(' Test Files  ' + parts([[badFiles, 'failed'], [res.length - badFiles, 'passed']]) + ' (' + res.length + ')');
    out.push('      Tests  ' + (total ? parts([[sum.failed, 'failed'], [sum.passed, 'passed'], [sum.skipped, 'skipped'], [sum.todo, 'todo']]) + ' (' + total + ')' : 'no tests'));
    if(loose.length) out.push('     Errors  ' + loose.length + ' error' + (loose.length === 1 ? '' : 's'));
    return { ok: !fails.length && !loose.length && names.length > 0, out: out.join('\n'), tests: sum.passed, failed: sum.failed, list: job.list ? res.reduce(function(l, x){ return l.concat(x.tests()); }, []) : undefined };
  }
  async function vtJob(job){
    var r = await vtCore(job);
    if(!job.broken) return r;
    r.missed = [];
    // a version counts as noticed when a test fails on it, not when the tests could not be loaded for a reason of their own
    if(r.ok && r.tests) for(var i = 0; i < job.broken.length; i++){ var b = await vtCore({ files: job.broken[i], timeout: job.timeout, no: job.no, bail: true }); if(b.ok) r.missed.push(i); }
    return r;
  }

  (typeof window !== 'undefined' ? window : globalThis).VTRUN = { split: split, source: function(){ return vtCore + '\n' + vtJob + '\n'; } };
})();
