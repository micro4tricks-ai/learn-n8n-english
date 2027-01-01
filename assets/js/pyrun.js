/* Python in the browser (CPython through Pyodide) for the lab and the Python journey.
 * PYRUN.run(code, onStatus, stdin) → Promise<{ok, out, error, timeout, images}>. One module worker keeps Pyodide loaded;
 * packages the code imports that Pyodide ships (sqlite3, pandas, numpy, bs4, matplotlib…) are loaded first (up to 2 min),
 * then the run itself may take 15 s, after which the worker is replaced. `stdin` is the text input() reads, one line per call.
 * Images the code saves in its folder (plt.savefig("chart.png"), an SVG…) come back as images [{name, type, data}]. */
(function(){
  var B = function(ar, en){ return window.SITE ? window.SITE.B(ar, en) : (window.LANG === 'en' ? en : ar); };
  var CDN = 'https://cdn.jsdelivr.net/pyodide/v314.0.7/full/';

  // Threads do not exist in the page, and asyncio.run needs a browser feature that not all have. This puts a small loop of our own in place,
  // so programs with asyncio, and FastAPI's TestClient, run in the page as they do on a computer (work for a thread runs in place, one after another).
  var ASYNC_KIT = `def _page_async():
    """Threads do not exist in the page, so asyncio gets a small loop of its own, and work for a thread runs in place."""
    import asyncio, time
    from asyncio import events

    class Waiter:
        def select(self, timeout=None):
            if timeout is None:
                raise RuntimeError("the program waits for something that never comes")
            if timeout > 0:
                time.sleep(timeout)
            return []

    class Loop(asyncio.BaseEventLoop):
        def __init__(self):
            super().__init__()
            self._selector = Waiter()

        def _process_events(self, found):
            pass

        def _write_to_self(self):
            pass

        def run_in_executor(self, executor, func, *args):
            future = self.create_future()
            try:
                future.set_result(func(*args))
            except Exception as error:
                future.set_exception(error)
            return future

        def until(self, coroutine):
            before = events._get_running_loop()
            events._set_running_loop(None)
            try:
                return self.run_until_complete(coroutine)
            finally:
                events._set_running_loop(before)

    def run(main, *, debug=None, loop_factory=None):
        loop = Loop()
        try:
            return loop.until(main)
        finally:
            async def end():
                left = asyncio.all_tasks() - {asyncio.current_task()}
                for task in left:
                    task.cancel()
                await asyncio.gather(*left, return_exceptions=True)
                await loop.shutdown_asyncgens()
            loop.until(end())
            loop.close()

    asyncio.run = run
    try:
        import anyio.to_thread, anyio.from_thread
    except ImportError:
        anyio = None
    if anyio:
        import contextlib

        async def in_place(func, *args, **options):
            return func(*args)

        class Portal:
            def __init__(self):
                self.loop = Loop()

            def call(self, func, *args):
                async def go():
                    result = func(*args)
                    return await result if hasattr(result, "__await__") else result
                return self.loop.until(go())

            def start_task_soon(self, func, *args, name=None):
                async def go():
                    result = func(*args)
                    return await result if hasattr(result, "__await__") else result
                return self.loop.create_task(go())

            def start_task(self, func, *args, name=None):
                """For a WebSocket in a test: the app goes on in the background, and we get a word when it is ready."""
                loop, ready = self.loop, self.loop.create_future()

                class Status:
                    def started(self, value=None):
                        ready.set_result(value)

                async def go():
                    try:
                        return await func(*args, task_status=Status())
                    except BaseException as error:
                        if not ready.done():
                            ready.set_exception(error)
                        raise

                async def wait(what):
                    return await what

                task = loop.create_task(go())

                class Later:
                    def result(self, timeout=None):
                        return loop.until(wait(task))

                return Later(), loop.until(wait(ready))

        @contextlib.contextmanager
        def portal(*args, **options):
            made = Portal()
            try:
                yield made
            finally:
                made.loop.close()

        anyio.to_thread.run_sync = in_place
        anyio.from_thread.start_blocking_portal = portal
_page_async()
del _page_async`;

  // Runs inside the worker (its source is copied into the worker as text, so it must not use anything from this file).
  function workerMain(loadPyodide, indexURL, asyncKit){
    var IMG = /\.(png|jpe?g|svg)$/i;
    var ready = loadPyodide({ indexURL: indexURL });
    ready.then(function(){ postMessage({ ready: true }); }, function(err){ postMessage({ ok: false, load: true, error: String(err) }); });
    function stamps(p){ var m = {}; try{ p.FS.readdir('.').forEach(function(f){ if(IMG.test(f)) m[f] = +p.FS.stat(f).mtime; }); }catch(e){} return m; }
    self.onmessage = function(e){
      ready.then(async function(p){
        var out = [], lines = String(e.data.stdin || '').split('\n');
        if(lines.length && lines[lines.length - 1] === '') lines.pop();
        try{
          await p.loadPackagesFromImports(e.data.code, {
            messageCallback: function(m){ if(/^Loading /.test(m)) postMessage({ status: m }); }, errorCallback: function(){}
          });
        }catch(err){}
        // pandas looks for pyarrow once, when it is first imported. If an earlier run used pandas alone, tell it that pyarrow has come.
        try{
          if(/\bpyarrow\b/.test(e.data.code)) p.runPython('import sys\nif "pandas" in sys.modules and not sys.modules["pandas.compat"].HAS_PYARROW:\n    import importlib\n    _new = vars(importlib.reload(sys.modules["pandas.compat.pyarrow"]))\n    vars(sys.modules["pandas.compat"]).update({k: v for k, v in _new.items() if k.startswith("pa_version") or k == "HAS_PYARROW"})');
        }catch(err){}
        // the names of the time zones are a package of their own here
        try{ if(/\bzoneinfo\b/.test(e.data.code)) await p.loadPackage('tzdata', { messageCallback: function(){}, errorCallback: function(){} }); }catch(err){}
        try{ if(/\bfastapi\.testclient\b/.test(e.data.code)) await p.loadPackage('httpx', { messageCallback: function(){}, errorCallback: function(){} }); }catch(err){}
        postMessage({ started: true });
        // Every run is a new program: the libraries stay loaded, so put back what the run before may have changed (folder, chart style, open figures, modules from its files).
        try{
          p.runPython('import os, sys\nos.environ.setdefault("MPLBACKEND", "Agg")\nos.chdir(os.path.expanduser("~"))\n' +
            'sys.dont_write_bytecode = True\nfor _n, _m in list(sys.modules.items()):\n    if str(getattr(_m, "__file__", None) or "").startswith(os.getcwd() + "/"): del sys.modules[_n]\n' +
            'if "matplotlib.pyplot" in sys.modules:\n    import matplotlib\n    matplotlib.rcdefaults()\n    sys.modules["matplotlib.pyplot"].close("all")');
          if(/\b(asyncio|fastapi|starlette|httpx|anyio)\b/.test(e.data.code)) p.runPython(asyncKit, { globals: p.toPy({}) });
        }catch(err){}
        var before = stamps(p);
        // both streams byte by byte, so text written in pieces (print(…, end=''), pytest's dots) stays on one line
        function pipe(){ var dec = new TextDecoder(); return { write: function(b){ out.push(dec.decode(b, { stream: true })); return b.length; } }; }
        function said(){ try{ p.runPython('import sys; sys.stdout.flush(); sys.stderr.flush()'); }catch(e){} return out.join('').replace(/\n$/, ''); }
        p.setStdout(pipe());
        p.setStderr(pipe());
        p.setStdin({ stdin: function(){ return lines.length ? lines.shift() : undefined; } });
        function images(){
          var after = stamps(p), list = [];
          Object.keys(after).forEach(function(f){
            if(before[f] === after[f]) return;
            list.push({ name: f, type: /svg$/i.test(f) ? 'image/svg+xml' : /png$/i.test(f) ? 'image/png' : 'image/jpeg', data: p.FS.readFile(f) });
          });
          return list.slice(0, 6);
        }
        try{
          // code that asks for its own __file__ (pytest.main([__file__])) is saved first, as it would be on a computer
          var own = { __name__: '__main__' };   // without it, code under  if __name__ == "__main__":  never runs
          if(/\b__file__\b/.test(e.data.code)){ own.__file__ = p.runPython('import os; os.path.abspath("main.py")'); p.FS.writeFile(own.__file__, e.data.code); }
          p.runPython(e.data.code, { globals: p.toPy(own) });
          postMessage({ ok: true, out: said(), images: images() });
        }catch(err){
          var m = String(err && err.message || err);
          var shown = m.split('\n').filter(function(l){ return l && !/^  File "\/lib|^    |_pyodide|pyodide\/|Traceback/.test(l); });
          postMessage({ ok: false, out: said(), error: shown.slice(-3).join('\n') || m, images: images() });
        }
      }, function(err){ postMessage({ ok: false, load: true, error: String(err) }); });
    };
  }

  var py = null;
  function worker(){
    // a module worker: Pyodide's current builds load as an ES module
    var src = 'import { loadPyodide } from ' + JSON.stringify(CDN + 'pyodide.mjs') + ';\n(' + workerMain.toString() + ')(loadPyodide, ' + JSON.stringify(CDN) + ', ' + JSON.stringify(ASYNC_KIT) + ');';
    // it lives in the sandboxed runner frame (sandbox.js), away from this site's storage and sign-in
    var w = window.SANDBOX.worker({ src: src, module: true });
    var st = { w: w, ready: false, wait: [], onStatus: null, onStart: null };
    st.readyP = new Promise(function(res, rej){
      w.onmessage = function(e){
        var d = e.data;
        if(d.ready){ st.ready = true; res(); return; }
        if(d.load){ rej(new Error(d.error)); return; }
        if(d.status){ if(st.onStatus) st.onStatus(B('يجري تحميل المكتبة: ', 'Loading a library: ') + d.status.replace(/^Loading /, '')); return; }
        if(d.started){ if(st.onStart) st.onStart(); return; }
        var cb = st.wait.shift(); if(cb) cb(d);
      };
      w.onerror = function(e){ rej(new Error(e.message || 'worker')); };
    });
    return st;
  }
  function run(code, onStatus, stdin){
    if(!py) py = worker();
    var mine = py;
    mine.onStatus = onStatus || null;
    if(!mine.ready && onStatus) onStatus(B('يجري تحميل Python (نحو 6 ميغابايت، وقد يتكرر التحميل كلما فتحت الصفحة)…', 'Loading Python (about 6 MB; it may download again each time you open the page)…'));
    return mine.readyP.then(function(){
      return new Promise(function(resolve){
        var done = false, t = null;
        function arm(ms){
          clearTimeout(t);
          t = setTimeout(function(){
            if(done) return;
            done = true; mine.w.terminate(); if(py === mine) py = null;
            resolve({ ok: false, timeout: true, error: B('استغرق الكود أكثر من 15 ثانية فأوقفناه (سنحمّل Python مرة أخرى في التشغيل القادم).', 'The code took more than 15 seconds and was stopped (Python reloads on the next run).') });
          }, ms);
        }
        arm(120000);   // loading libraries (pandas is ~20 MB) gets 2 minutes…
        mine.onStart = function(){ if(onStatus) onStatus(B('يجري التشغيل…', 'Running…')); arm(15000); };   // …the code itself 15 s
        mine.wait.push(function(r){ if(done) return; done = true; clearTimeout(t); resolve(r); });
        mine.w.postMessage({ code: code, stdin: stdin || '' });
      });
    }, function(err){ if(py === mine) py = null; return { ok: false, error: B('تعذّر تحميل Python. تأكد من الاتصال بالإنترنت وجرّب مرة أخرى.', 'Could not load Python. Check your connection and try again.') + ' (' + err.message + ')' }; });
  }
  window.PYRUN = { run: run, cdn: CDN };
})();
