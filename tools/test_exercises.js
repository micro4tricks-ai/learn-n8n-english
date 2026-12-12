// Checks the code exercises of the built weeks (content/<track>/weeks, `exercises`) with the page's own grading
// functions (assets/js/journey.js, JOURNEY.exercise): every solution passes its check, every starter parses and
// does not pass, and the python and js journeys have an exercise every week.
// JavaScript runs in a bare vm context, like the page's worker (no DOM, require or process); Python runs with the
// local Python, so imports that Pyodide on the page can't serve are refused.
// usage: node tools/test_exercises.js   (PYTHON=path/to/python to pick one; Python is skipped when none is found)
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const acorn = require('acorn');
global.window = { LANG: 'en' };
require('../assets/js/journey.js');
const X = window.JOURNEY.exercise;
const ROOT = path.resolve(__dirname, '..');
const PY = process.env.PYTHON || ['python', 'python3', 'py'].find(c => { const r = spawnSync(c, ['-c', 'import sys; print(sys.version_info >= (3, 10))'], { encoding: 'utf8' }); return r.stdout && r.stdout.trim() === 'True'; });
const BANNED = /^\s*(?:from|import)\s+(?:[\w.]+\s*,\s*)*(threading|multiprocessing|concurrent|subprocess|socket|asyncio|requests|urllib\.request|http\.client|pandas|numpy|bs4|openpyxl|pytest|fastapi|pydantic)\b/m;

const runJs = (code, x) => vm.runInNewContext('(' + X.runJs.toString() + ')(job)',
  { job: { code, test: x.check.test || '', input: x.input || null }, setTimeout, clearTimeout, URL, URLSearchParams, Request, Response, Headers, TextEncoder, TextDecoder, structuredClone }, { timeout: 3000 });
function runPy(code, x){
  const mark = '__done__';
  const r = spawnSync(PY, ['-I', '-X', 'utf8', '-c', 'import sys; exec(compile(sys.argv[1], "<exec>", "exec"), {})', X.pySource(code, x.check, mark)],
    { input: x.stdin || '', encoding: 'utf8', timeout: 10000 });
  return X.pyResult({ ok: r.status === 0, out: (r.stdout || '').replace(/\r/g, ''), error: (r.stderr || String(r.error || '')).trim().split('\n').slice(-2).join(' | ') }, mark);
}
function parses(code, py, x){
  if(py){
    const r = spawnSync(PY, ['-I', '-X', 'utf8', '-c', 'import sys; compile(sys.argv[1], "<exec>", "exec")', code], { encoding: 'utf8' });
    return r.status === 0;
  }
  try{ acorn.parse(x.input ? '(async function(){\n' + code + '\n})' : code, { ecmaVersion: 'latest', allowAwaitOutsideFunction: true }); return true; }catch(e){ return false; }
}

(async () => {
  // the graders themselves: leaving early never passes
  const t = { check: { test: 'expect(1, 2)' } };
  assert.strictEqual((await runJs('return;', t)).ok, false);
  assert.strictEqual((await runJs('', t)).ok, false);
  assert.strictEqual((await runJs('', { check: { test: 'expect({a:1,b:[2]}, {b:[2],a:1})' } })).ok, true);
  assert.strictEqual(X.passed({ out: 'a\nb' }, { ok: true, out: 'a  \nb\n' }), true);
  assert.strictEqual(X.passed({ out: 'a' }, { ok: false, out: 'a' }), false);
  if(PY){
    assert.strictEqual(runPy('import sys\nsys.exit(0)', { check: { test: 'assert False' } }).ok, false);
    assert.strictEqual(runPy('print(1, end="")', { check: { out: '1' } }).out.trim(), '1');
  }

  const problems = []; let count = 0, skipped = 0;
  for(const track of ['python', 'js', 'n8n']){
    const dir = path.join(ROOT, 'content', track, 'weeks');
    for(const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()){
      let wk; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
      const list = wk.exercises || [];
      if(track !== 'n8n' && !list.length) problems.push(track + '/' + f + ': no exercise');
      for(const [i, x] of list.entries()){
        const where = track + '/' + f + ' exercise ' + (i + 1), py = track === 'python';
        if(py && !PY){ skipped++; continue; }
        count++;
        if(py && [x.starter, x.solution, x.check.test || ''].some(c => BANNED.test(c))) problems.push(where + ': imports a module the page can’t run');
        for(const [name, code] of [['solution', x.solution], ['starter', x.starter]]){
          if(!parses(code, py, x)){ problems.push(where + ': the ' + name + ' does not parse'); continue; }
          let r;
          try{ r = py ? runPy(code, x) : await runJs(code, x); }catch(e){ r = { ok: false, error: e.message }; }
          const pass = X.passed(x.check, r);
          if(name === 'solution' && !pass) problems.push(where + ': the solution fails: ' + (r.error || 'printed ' + JSON.stringify(r.out)));
          if(name === 'starter' && pass) problems.push(where + ': the starter code already passes');
        }
      }
    }
  }
  if(problems.length){ console.log(problems.join('\n')); process.exit(1); }
  console.log('exercises OK (' + count + ' solved, their starters fail' + (skipped ? '; ' + skipped + ' Python skipped: no Python 3.10+' : '') + ')');
})();
