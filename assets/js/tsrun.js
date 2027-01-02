/* TSRUN: TypeScript on the page. The real compiler (typescript from jsDelivr, about 1.2 MB, its hash is checked) lives in one worker inside
 * the sandboxed runner frame (sandbox.js); it looks at the types and takes them away, and the JavaScript that is left runs like any drill.
 *   TSRUN.check(code, test, opts, onStatus) → Promise<{errors, js, testJs}>, or a rejection when the compiler cannot be loaded
 *   TSRUN.core(ts, lib)                     → the same as a plain function, for the tests (tools/test_exercises.js)
 *   TSRUN.say(errors)                       → the messages as text; an error in the hidden test is told by its label
 * In a test, a line may end with `//: why`, which is shown when it goes wrong; a line under `// @ts-expect-error why` must be refused. */
(function(){
  var CDN = 'https://cdn.jsdelivr.net/npm/typescript@6.0.3/lib/typescript.js';
  var SRI = 'sha384-hLq9xq2/tlk0vqCTYY2KECZxYi9UuHw/GLg6biud4KQQhLlq4x/OouQB+CusnUN3';
  // its source is copied into the worker, so it must not use anything else from this file
  function core(ts, lib){
    // what a browser and Node.js both have, next to the language itself
    var HOST = [
      'interface Console { log(...data: any[]): void; error(...data: any[]): void; warn(...data: any[]): void; info(...data: any[]): void; table(data?: any, columns?: string[]): void; }',
      'declare var console: Console;',
      'declare function setTimeout(handler: (...args: any[]) => void, ms?: number, ...args: any[]): number;',
      'declare function clearTimeout(id?: number): void;',
      'declare function structuredClone<T>(value: T): T;',
      'declare class URLSearchParams { constructor(init?: string | Record<string, string> | string[][]); get(name: string): string | null; getAll(name: string): string[]; has(name: string): boolean; set(name: string, value: string): void; append(name: string, value: string): void; delete(name: string): void; toString(): string; [Symbol.iterator](): IterableIterator<[string, string]>; }',
      'declare class URL { constructor(url: string, base?: string | URL); href: string; host: string; hostname: string; origin: string; pathname: string; protocol: string; search: string; hash: string; readonly searchParams: URLSearchParams; toString(): string; static canParse(url: string, base?: string): boolean; }',
      'declare class Headers { constructor(init?: Record<string, string>); get(name: string): string | null; has(name: string): boolean; set(name: string, value: string): void; }',
      'interface ResponseInit { status?: number; statusText?: string; headers?: Record<string, string>; }',
      'declare class Response { constructor(body?: string | null, init?: ResponseInit); readonly ok: boolean; readonly status: number; readonly statusText: string; readonly headers: Headers; json(): Promise<any>; text(): Promise<string>; clone(): Response; static json(data: any, init?: ResponseInit): Response; }',
      'interface RequestInit { method?: string; headers?: Record<string, string>; body?: string | null; redirect?: string; }',
      'declare class Request { constructor(input: string | URL | Request, init?: RequestInit); readonly url: string; readonly method: string; readonly headers: Headers; json(): Promise<any>; text(): Promise<string>; }',
      'declare function fetch(input: string | URL | Request, init?: RequestInit): Promise<Response>;'
    ].join('\n');
    // only for the test of a drill: __Same<A, B> is true when two types are the same one
    var TEST = [
      'declare function expect(got: unknown, want: unknown, label?: string): void;',
      'declare function assert(value: unknown, label?: string): void;',
      'declare const yourCode: string;',
      'type __Same<A, B> = (<T>() => T extends A ? 1 : 2) extends (<T>() => T extends B ? 1 : 2) ? true : false;'
    ].join('\n');
    var K = { target: ts.ScriptTarget.ES2024, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force, strict: true, erasableSyntaxOnly: true, noEmit: true, noLib: true, types: [] };
    var parts = String(lib).split('//# module\n'), libs = parts.map(function(p, i){ return 'es' + i + '.d.ts'; }), made = {}, old;
    function fixed(name, text){ return made[name] || (made[name] = ts.createSourceFile(name, text, ts.ScriptTarget.ES2024, true)); }
    function strip(text){
      return ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ES2024, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force, verbatimModuleSyntax: true } })
        .outputText.replace(/^export \{\};?$/gm, '').replace(/^export (?=(?:async|const|let|function|class)\b)/gm, '');
    }
    return function(code, test, opts){
      code = String(code || '').replace(/\r\n?/g, '\n'); test = String(test || '');
      // what does not even parse is told first, and from the learner's own lines only: an open bracket would spoil the test too
      var broken = ts.transpileModule(code, { reportDiagnostics: true, compilerOptions: { target: ts.ScriptTarget.ES2024, module: ts.ModuleKind.ESNext, isolatedModules: false } }).diagnostics || [];
      if(broken.length) return { js: '', testJs: '', errors: broken.map(function(d){ var at = ts.getLineAndCharacterOfPosition(d.file, d.start || 0); return { line: at.line + 1, col: at.character + 1, code: d.code, text: ts.flattenDiagnosticMessageText(d.messageText, '\n') }; }) };
      var text = code + '\n;\n' + test, from = code.split('\n').length + 1, lines = text.split('\n');
      var main = null, names = libs.concat('host.d.ts').concat(test ? ['test.d.ts'] : []);
      var files = { 'host.d.ts': fixed('host.d.ts', HOST), 'test.d.ts': fixed('test.d.ts', TEST) }, o = {}, k;
      libs.forEach(function(n, i){ files[n] = fixed(n, parts[i]); });
      for(k in K) o[k] = K[k];
      for(k in opts || {}) o[k] = opts[k];
      var host = { getSourceFile: function(n, how){ return n === 'main.ts' ? main || (main = ts.createSourceFile(n, text, how, true)) : files[n]; }, getDefaultLibFileName: function(){ return 'lib.d.ts'; }, writeFile: function(){}, getCurrentDirectory: function(){ return ''; }, getCanonicalFileName: function(n){ return n; },
        useCaseSensitiveFileNames: function(){ return true; }, getNewLine: function(){ return '\n'; }, fileExists: function(n){ return n === 'main.ts' || !!files[n]; }, readFile: function(n){ return n === 'main.ts' ? text : files[n] && files[n].text; } };
      var prog = ts.createProgram(names.concat('main.ts'), o, host, old); old = prog;
      var all = prog.getSyntacticDiagnostics(main).concat(prog.getSemanticDiagnostics(main)), errors = [], m = /@ts-(?:nocheck|ignore|expect-error)/.exec(code);
      if(test && m) errors.push({ line: code.slice(0, m.index).split('\n').length, col: 1, code: 0, hush: m[0] });
      all.forEach(function(d){
        var at = ts.getLineAndCharacterOfPosition(main, d.start || 0), e = { line: at.line + 1, col: at.character + 1, code: d.code, text: ts.flattenDiagnosticMessageText(d.messageText, '\n') };
        (d.relatedInformation || []).forEach(function(r){ if(r.code === 2773) e.text += '\n  ' + ts.flattenDiagnosticMessageText(r.messageText, '\n'); });   // "Did you forget to use 'await'?"
        if(e.line > from){   // in the hidden test: what it wanted to see is said, and not its code
          var own = lines[at.line], next = lines[at.line + 1] || '', why = /(?:\/\/:|@ts-expect-error)\s*(.+)$/.exec(own);
          e.test = why ? why[1].trim() : (d.code === 2578 ? next : own).trim();
          if(d.code === 2578) e.open = true;
          e.line -= from;
        }
        errors.push(e);
      });
      return { errors: errors, js: strip(code), testJs: strip(test) };
    };
  }
  function say(errors, B){
    return errors.slice(0, 6).map(function(e){
      if(e.hush) return B('احذف ', 'Remove ') + e.hush + B(': التمرين أن يرضى TypeScript بلا إسكات.', ': the exercise is to satisfy TypeScript, not to silence it.');
      if(e.open) return B('TypeScript يقبل ما يجب أن يرفضه: ', 'TypeScript accepts what it must refuse: ') + e.test;
      if(e.test) return B('ليس كما طُلب: ', 'Not as asked: ') + e.test + '\n  ' + e.text.split('\n')[0] + ' (TS' + e.code + ')';
      return B('السطر ', 'line ') + e.line + ': ' + e.text + ' (TS' + e.code + ')';
    }).join('\n') + (errors.length > 6 ? '\n… +' + (errors.length - 6) : '');
  }

  var live = null;
  function start(){
    var me = { wait: {}, n: 0, ready: false };
    var src = 'var make = ' + core + ';\nvar check = null;\nonmessage = function(e){ var m = e.data;\n' +
      'if(m.lib != null){ fetch(' + JSON.stringify(CDN) + ', { integrity: ' + JSON.stringify(SRI) + ' }).then(function(r){ if(!r.ok) throw new Error("HTTP " + r.status); return r.text(); })' +
      '.then(function(t){ (0, eval)(t + "\\n;self.ts = ts;"); check = make(self.ts, m.lib); check("", ""); postMessage({ ready: true }); }).catch(function(err){ postMessage({ bad: String(err && err.message || err) }); }); return; }\n' +
      'var r; try{ r = check(m.code, m.test, m.opts); }catch(err){ r = { bad: String(err && err.message || err) }; }\nr.id = m.id; postMessage(r); };';
    var script = document.querySelector('script[src*="tsrun.js"]'), v = script && (script.src.match(/[?&]v=(\w+)/) || [])[1];
    me.up = fetch('assets/js/vendor/ts/lib.txt' + (v ? '?v=' + v : '')).then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).then(function(lib){
      return new Promise(function(ok, no){
        me.w = window.SANDBOX.worker({ src: src });
        me.w.onerror = function(e){ no(new Error(e.message || 'worker')); };
        me.w.onmessage = function(e){
          var d = e.data || {};
          if(d.ready){ me.ready = true; ok(); } else if(d.id == null) no(new Error(d.bad || 'worker'));
          else if(me.wait[d.id]){ me.wait[d.id](d); delete me.wait[d.id]; }
        };
        me.w.postMessage({ lib: lib });
      });
    });
    return me;
  }
  function check(code, test, opts, onStatus){
    var B = window.SITE.B;
    if(!live) live = start();
    var me = live;
    if(!me.ready && onStatus) onStatus(B('يجري تحميل TypeScript (نحو 1.2 ميغابايت، مرة واحدة غالباً)…', 'Loading TypeScript (about 1.2 MB, mostly only once)…'));
    return me.up.then(function(){
      return new Promise(function(ok, no){
        var id = ++me.n, t = setTimeout(function(){ me.w.terminate(); if(live === me) live = null; no(new Error('timeout')); }, 30000);
        me.wait[id] = function(r){ clearTimeout(t); if(r.bad) no(new Error(r.bad)); else ok(r); };
        me.w.postMessage({ id: id, code: code, test: test, opts: opts || null });
      });
    }, function(e){ if(live === me) live = null; throw e; });
  }
  window.TSRUN = { check: check, core: core, say: function(errors){ return say(errors, window.SITE ? window.SITE.B : function(a, e){ return window.LANG === 'en' ? e : a; }); }, cdn: CDN };
})();
