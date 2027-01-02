// Checks the code exercises of the built weeks (content/<track>/weeks, `exercises`) with the page's own grading
// functions (assets/js/journey.js, JOURNEY.exercise): every solution passes its check, every starter parses and
// does not pass, and the python and js journeys have an exercise every week.
// JavaScript runs in a bare vm context, like the page's worker (no DOM, require or process); Python runs with the
// local Python, so imports that Pyodide on the page can't serve are refused.
// The graded drills inside the days (`drills`) are run the same way: code, n8n expressions (with the practice
// evaluator of assets/js/lab-expr.js) and JSON. Drills on the learner's own n8n are run by tools/test_n8n_local.js.
// usage: node tools/test_exercises.js   (PYTHON=path/to/python to pick one; Python is skipped when none is found)
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const acorn = require('acorn');
global.window = { LANG: 'en' };
require('../assets/js/journey.js');
const X = window.JOURNEY.exercise;
const ROOT = path.resolve(__dirname, '..');
const parseHtml = html => new (require('jsdom').JSDOM)(html).window.document;   // a document for the css drills
const PY = process.env.PYTHON || ['python', 'python3', 'py'].find(c => { const r = spawnSync(c, ['-c', 'import sys; print(sys.version_info >= (3, 10))'], { encoding: 'utf8' }); return r.stdout && r.stdout.trim() === 'True'; });
const BANNED = /^\s*(?:from|import)\s+(?:[\w.]+\s*,\s*)*(threading(?!\s+import\s+R?Lock\s*$)|multiprocessing|concurrent|subprocess|socket|requests|urllib\.request|http\.client|bs4|openpyxl)\b/m;
// pandas, numpy and matplotlib do load on the page (Pyodide). Drills on them run with the local libraries: -I would hide a
// per-user install, so these run without it. On CI they are installed (test.yml) and must be there; on a computer without them they are skipped.
const LIBS = /^\s*(?:from|import)\s+(pandas|numpy|matplotlib)\b/m;
const HAVE_LIBS = !!PY && spawnSync(PY, ['-X', 'utf8', '-c', 'import pandas, numpy, matplotlib'], { encoding: 'utf8' }).status === 0;
if(PY && !HAVE_LIBS && process.env.CI){ console.log('pandas, numpy and matplotlib are not installed: see .github/workflows/test.yml'); process.exit(1); }
// FastAPI, Pydantic and pytest load on the page too, and pyrun.js gives asyncio a loop that works in the worker (week 21 on)
const WEB = /^\s*(?:from|import)\s+(fastapi|pydantic|starlette|pytest)\b/m;
const HAVE_WEB = !!PY && spawnSync(PY, ['-X', 'utf8', '-c', 'import pydantic, pytest; from fastapi.testclient import TestClient'], { encoding: 'utf8' }).status === 0;
if(PY && !HAVE_WEB && process.env.CI){ console.log('fastapi, pydantic, httpx and pytest are not installed: see .github/workflows/test.yml'); process.exit(1); }
// Polars, DuckDB, pyarrow and SQLAlchemy load on the page too (week 29 on)
const DATA = /^\s*(?:from|import)\s+(polars|duckdb|pyarrow|sqlalchemy)\b/m;
const HAVE_DATA = !!PY && spawnSync(PY, ['-X', 'utf8', '-c', 'import polars, duckdb, pyarrow, sqlalchemy'], { encoding: 'utf8' }).status === 0;
if(PY && !HAVE_DATA && process.env.CI){ console.log('polars, duckdb, pyarrow and sqlalchemy are not installed: see .github/workflows/test.yml'); process.exit(1); }
const uses = (re, code, x) => re.test(code || '') || re.test((x.check || {}).test || '');
const needsLibs = (code, x) => uses(LIBS, code, x) || uses(WEB, code, x) || uses(DATA, code, x) || uses(/^import .*\bpytest\b/m, '', x);
const missingLibs = (code, x) => (!HAVE_LIBS && uses(LIBS, code, x)) || (!HAVE_DATA && uses(DATA, code, x)) || (!HAVE_WEB && (uses(WEB, code, x) || uses(/^import .*\bpytest\b/m, '', x)));

// a loop without an end is stopped, as on the page (five seconds there): it counts as an answer that does not pass
const runJs = (code, x) => { try { return vm.runInNewContext(X.jsSource() + 'run(job)',
  { job: { code, test: x.check.test || '', input: x.input || null }, setTimeout, clearTimeout, performance, URL, URLSearchParams, Request, Response, Headers, TextEncoder, TextDecoder, structuredClone }, { timeout: 3000 });
  } catch(e){ if(e.code !== 'ERR_SCRIPT_EXECUTION_TIMEOUT') throw e; return { ok: false, out: '', error: 'stopped: the code did not end' }; } };
// TypeScript drills: the page's own checker (assets/js/tsrun.js) with the npm package and the same declarations the page loads
let tsCheck = null;
function checkTs(code, x){
  if(!tsCheck){ require('../assets/js/tsrun.js'); tsCheck = window.TSRUN.core(require('typescript'), fs.readFileSync(path.join(ROOT, 'assets/js/vendor/ts/lib.txt'), 'utf8')); }
  return tsCheck(code, x.check.test || '', x.ts);
}
async function runTs(code, x){
  const t = checkTs(code, x);
  return t.errors.length ? { ok: false, out: '', error: window.TSRUN.say(t.errors) } : runJs(X.tsJob(t, code).code, { check: { test: X.tsJob(t, code).test } });
}
// drills on tests: the small copy of Vitest of the page (assets/js/vtrun.js)
async function runTests(code, x){
  const runVt = require('./vt_env.js');
  return X.testResult(x, await runVt(X.testJob(x, code, window.VTRUN)));
}
function runPy(code, x){
  const mark = '__done__';
  const cwd = fs.mkdtempSync(path.join(require('os').tmpdir(), 'pydrill-'));   // drills on files write here, never in the repo
  const libs = needsLibs(code, x) || needsLibs(x.solution, x);
  const r = spawnSync(PY, [...(libs ? [] : ['-I']), '-X', 'utf8', '-c', 'import sys; exec(compile(sys.argv[1], "<exec>", "exec"), {})', X.pySource(code, x.check, mark)],
    { input: x.stdin || '', encoding: 'utf8', timeout: libs ? 30000 : 10000, cwd, env: Object.assign({}, process.env, { MPLBACKEND: 'Agg' }) });
  fs.rmSync(cwd, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  return X.pyResult({ ok: r.status === 0, out: (r.stdout || '').replace(/\r/g, ''), error: (r.stderr || String(r.error || '')).trim().split('\n').slice(-2).join(' | ') }, mark);
}
function parses(code, py, x){
  if(py){
    const r = spawnSync(PY, ['-I', '-X', 'utf8', '-c', 'import sys; compile(sys.argv[1], "<exec>", "exec")', code], { encoding: 'utf8' });
    return r.status === 0;
  }
  try{ acorn.parse(x.input ? '(async function(){\n' + code + '\n})' : code, { ecmaVersion: 'latest', allowAwaitOutsideFunction: true }); return true; }catch(e){ return false; }
}

// n8n expressions run in their own realm, as in the page's worker
const realm = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/lab-expr.js'), 'utf8') + '\nlabExprInstall(this);', realm);
function runExpr(code, x){
  const cases = X.exprCases(x);
  const got = cases.map(c => {
    try{
      const items = vm.runInContext('JSON', realm).parse(JSON.stringify(c.input));   // as the worker gets them (structured clone)
      const v = realm.LAB_EXPR.evaluate(code, items, 0);
      return { v: v && v.toFormat ? String(v.toISO ? v.toISO() : v) : JSON.parse(JSON.stringify(v === undefined ? null : v)) };
    }catch(e){ return { e: e.message }; }
  });
  return X.exprResult(cases, got);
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

  // the practice evaluator follows n8n's own toTitleCase (the title-case package): capitals stay, small words stay small
  assert.strictEqual(runExpr('{{ $json.t.toTitleCase() }}', { cases: [{ input: [{ t: 'OMAR nabil' }], expect: 'OMAR Nabil' }, { input: [{ t: 'the lord of the rings' }], expect: 'The Lord of the Rings' },
    { input: [{ t: 'sara adel' }], expect: 'Sara Adel' }, { input: [{ t: 'SARA ADEL' }], expect: 'SARA ADEL' }] }).pass, true);

  // cron: names, ranges, steps, lists, 7 = Sunday, and the cron rule for two restricted day fields
  const CR = { fire: ['2026-12-21 09:00', '2026-12-25 09:00'], skip: ['2026-12-26 09:00', '2026-12-21 09:30', '2026-12-21 10:00'] };
  assert.strictEqual(X.cronCheck(CR, '0 9 * * 1-5').pass, true);
  assert.strictEqual(X.cronCheck(CR, '0 9 * * MON-FRI').pass, true);
  assert.strictEqual(X.cronCheck(CR, '0 9 * * *').pass, false);
  assert.strictEqual(X.cronCheck(CR, '0 9 * *').pass, false);
  assert.strictEqual(X.cronCheck(CR, '0 25 * * 1').pass, false);
  assert.strictEqual(X.cronCheck({ fire: ['2026-12-27 08:00'] }, '0 8 * * 7').pass, true);
  assert.strictEqual(X.cronCheck({ fire: ['2026-12-21 10:45', '2026-12-21 10:00'], skip: ['2026-12-21 10:10'] }, '*/15 * * * *').pass, true);
  assert.strictEqual(X.cronCheck({ fire: ['2027-01-01 08:00', '2026-12-28 08:00'], skip: ['2026-12-29 08:00'] }, '0 8 1 * 1').pass, true);
  assert.strictEqual(X.cronCheck({ fire: ['2026-12-21 08:00', '2026-12-21 12:00'], skip: ['2026-12-21 10:00'] }, '0 8,12 * * *').pass, true);
  // the sql checker: the same rows as the solution, in order only when the solution orders them
  {
    const SQL = await require('sql.js')();
    const Q = { schema: ['CREATE TABLE t (id INTEGER, name TEXT);', "INSERT INTO t VALUES (1, 'a'), (2, 'b'), (3, 'c');"], solution: 'SELECT name FROM t WHERE id > 1' };
    assert.strictEqual(X.sqlCheck(SQL, Q, 'SELECT name FROM t WHERE id >= 2 ORDER BY id DESC').pass, true);
    assert.strictEqual(X.sqlCheck(SQL, Q, 'SELECT name FROM t').pass, false);
    assert.strictEqual(X.sqlCheck(SQL, Q, 'SELECT id, name FROM t WHERE id > 1').pass, false);
    assert.ok(X.sqlCheck(SQL, Q, 'SELEC name FROM t').error);
    assert.strictEqual(X.sqlCheck(SQL, Q, '').pass, false);
    const O = Object.assign({}, Q, { solution: 'SELECT name FROM t ORDER BY id DESC' });
    assert.strictEqual(X.sqlCheck(SQL, O, 'SELECT name FROM t ORDER BY id DESC').pass, true);
    assert.strictEqual(X.sqlCheck(SQL, O, 'SELECT name FROM t ORDER BY id').pass, false);
    const V = Object.assign({}, Q, { solution: "UPDATE t SET name = 'z' WHERE id = 1", verify: 'SELECT id, name FROM t ORDER BY id' });
    assert.strictEqual(X.sqlCheck(SQL, V, "UPDATE t SET name = 'z' WHERE id < 2").pass, true);
    assert.strictEqual(X.sqlCheck(SQL, V, "UPDATE t SET name = 'z'").pass, false);
    // the css checker: the same elements as the solution's selector, by text or by an attribute, in order
    const H = { html: '<ul><li class="p"><a href="/a">Pen</a> <b>20</b></li><li class="p out"><a href="/b">Pad</a> <b>7</b></li><li>Note</li></ul>', solution: 'li.p a' };
    assert.strictEqual(X.cssCheck(parseHtml, H, '.p > a').pass, true);
    assert.strictEqual(X.cssCheck(parseHtml, H, 'a').pass, true);
    assert.strictEqual(X.cssCheck(parseHtml, H, 'li').pass, false);
    assert.strictEqual(X.cssCheck(parseHtml, H, 'li.out a').pass, false);
    assert.ok(X.cssCheck(parseHtml, H, 'li[').error);
    assert.strictEqual(X.cssCheck(parseHtml, H, '').pass, false);
    assert.strictEqual(X.cssCheck(parseHtml, Object.assign({ attr: 'href' }, H), 'a').out.split('\n')[0], '1. /a');
    // `after`: rows a constraint must refuse are tried after the learner's CREATE TABLE, then `verify` counts what got in
    const C = { schema: ['CREATE TABLE seed (x INTEGER);'], solution: 'CREATE TABLE p (sku TEXT PRIMARY KEY, price NUMERIC NOT NULL CHECK (price > 0));', after: ["INSERT INTO p VALUES ('a', 5);", "INSERT INTO p VALUES ('a', 6);", "INSERT INTO p VALUES ('b', -1);"], verify: 'SELECT sku FROM p ORDER BY sku' };
    assert.strictEqual(X.sqlCheck(SQL, C, 'CREATE TABLE p (sku TEXT PRIMARY KEY, price NUMERIC NOT NULL CHECK (price > 0));').pass, true);
    assert.strictEqual(X.sqlCheck(SQL, C, 'CREATE TABLE p (sku TEXT, price NUMERIC);').pass, false);
  }

  // the TypeScript grader: wrong types, types that are too loose, silenced errors and wrong values never pass
  {
    const D = { check: { test: 'expect(total([{ price: 2 }, { price: 3 }]), 5, "two lines");\n// @ts-expect-error a price that is text\n() => total([{ price: "2" }]);\nconst gives: __Same<ReturnType<typeof total>, number> = true; //: total gives a number' } };
    const say = async code => { const r = await runTs(code, D); return r.ok ? 'pass' : r.error; };
    const good = 'type Line = { price: number };\nexport const total = (lines: Line[]) => lines.reduce((sum, l) => sum + l.price, 0);';
    assert.strictEqual(await say(good), 'pass');
    assert.match(await say(good.replace('sum + l', 'sum - l')), /two lines → expected 5/);
    assert.match(await say(good.replace('price: number', 'price: any').replace('(lines: Line[])', '(lines: Line[]): number')), /^TypeScript accepts what it must refuse: a price that is text$/);
    assert.match(await say(good.replace('(lines: Line[])', '(lines: Line[]): unknown')), /^Not as asked: total gives a number/);
    assert.match(await say(good.replace('l.price', 'l.prise')), /^line 2: Property 'prise' does not exist/);
    assert.match(await say('// @ts-ignore\n' + good), /^Remove @ts-ignore/);
    assert.match(await say(good + '\n/*'), /^line \d/);
    assert.match(await say('const total = (;'), /^line 1/);
    assert.strictEqual((await runTs('const a = [1];\nconst b: number = a[0];', { check: { test: '' }, ts: { noUncheckedIndexedAccess: true } })).ok, false);
  }

  assert.strictEqual(X.jsonCheck({ expect: { a: [1, 2] } }, '{ "a": [1, 2] }').pass, true);
  assert.strictEqual(X.jsonCheck({ expect: { a: 1 } }, "{ 'a': 1 }").pass, false);          // not JSON
  assert.strictEqual(X.jsonCheck({ expect: { a: 1 } }, '{ "a": 2 }').pass, false);
  assert.strictEqual(X.cmdCheck({ accept: ['cd ..'] }, '  PS C:\\Users\\Sara> cd   .. ').pass, true);
  assert.strictEqual(X.cmdCheck({ accept: ['cd ..'] }, 'cd').pass, false);
  assert.strictEqual(X.cmdCheck({ re: ['^git commit ', '-m ["\'].+["\']'] }, 'git commit -m "first"').pass, true);
  assert.strictEqual(X.cmdCheck({ re: ['^git commit ', '-m ["\'].+["\']'] }, 'git commit').pass, false);
  assert.strictEqual(X.cmdCheck({ accept: ['pwd'], re: [] }, '').pass, false);
  // English sentences: case, commas, full stops and short forms do not matter; words, order and question marks do
  const en = (a, t, o) => X.enCheck(Object.assign({ accept: [a] }, o), t);
  for(const [a, t] of [['The fields are empty.', ' the fields  are empty'], ["I don't work on Friday.", 'I do not work on Friday'], ['I cannot open it.', 'I can\u2019t open it.'], ["It's not ready.", 'It is not ready'], ['Open report.csv, please.', 'open report.csv please']]) assert.strictEqual(en(a, t).pass, true, t);
  for(const [a, t] of [['The fields are empty.', 'The fields is empty.'], ['Do you use Python?', 'Do you use Python'], ['Open report.csv.', 'open reportcsv'], ["the user's file", 'the users file'], ['I see it.', '']]) assert.strictEqual(en(a, t).pass, false, t);
  assert.strictEqual(en('The file is missing.', 'the file is missing.', { strict: 1 }).pass, false);
  assert.strictEqual(en('The file is missing.', 'the file is missing.', { strict: 1 }).loose, true);
  assert.strictEqual(en('The fields are empty.', 'The fields is empty').out, 'the fields [is] empty');
  assert.strictEqual(en('Do you use Python?', 'you use Python?').out, '___ you use python?');
  const FR = { rules: [{ re: '"[^"]+"', say: 'quote' }, { re: '!!', not: 1, say: 'calm' }] };
  assert.strictEqual(X.enCheck(FR, 'I see \u201cAccess denied\u201d.').pass, true);
  assert.strictEqual(X.enCheck(FR, 'I see "Access denied"!!').pass, false);
  assert.strictEqual(X.enCheck(FR, '').pass, false);   // an empty text never passes, even a rule about what must not be there
  assert.strictEqual(runExpr('{{ $json.name }}', { input: [{ name: 'Sara' }], expect: 'Sara' }).pass, true);
  assert.strictEqual(runExpr('{{ $json.nam }}', { input: [{ name: 'Sara' }], expect: 'Sara' }).pass, false);
  assert.strictEqual(runExpr('Sara', { cases: [{ input: [{ name: 'Sara' }], expect: 'Sara' }, { input: [{ name: 'Ali' }], expect: 'Ali' }] }).pass, false);   // a fixed answer fails the second case

  const problems = []; let count = 0, skipped = 0, drills = 0, onN8n = 0, onPage = 0, noLibs = 0, SQL = null;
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
  // ---- the drills of the days ----
  for(const track of ['english', 'python', 'js', 'n8n']){
    const dir = path.join(ROOT, 'content', track, 'weeks');
    for(const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()){
      let wk; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
      for(const d of wk.days) for(const [i, x] of (d.drills || []).entries()){
        const where = track + '/' + f + ' day ' + d.d + ' drill ' + (i + 1), kind = x.kind || (track === 'python' ? 'py' : 'js');
        if(kind === 'n8n' || kind === 'ping'){ onN8n++; continue; }
        if(kind === 'page'){ onPage++; continue; }   // these need a browser: tools/test_page_drills.js
        if(kind === 'py' && !PY){ skipped++; continue; }
        if(kind === 'py' && missingLibs(x.solution, x)){ noLibs++; continue; }
        drills++;
        for(const [name, code] of [['solution', x.solution], ['starter', x.starter]]){
          let r;
          try{
            if(kind === 'en'){
              r = X.enCheck(x, code || '');
              if(name === 'solution') for(const t of (x.accept || []).concat(x.say || [])) if(!X.enCheck(x, t).pass) problems.push(where + ': an accepted sentence fails: ' + t);
              if(name === 'starter') for(const t of x.bad || []) if(X.enCheck(x, t).pass) problems.push(where + ': a bad sample passes: ' + t);
              if(name === 'starter' && x.starter) for(const u of x.spot || []) if(new RegExp(u.re, 'i').test(X.enTidy(x.solution))) problems.push(where + ': a hint about a mistake (spot) fits the right answer: ' + u.re);
            }
            else if(kind === 'cmd') r = X.cmdCheck(x, code || '');
            else if(kind === 'cron') r = X.cronCheck(x, code || '');
            else if(kind === 'css'){ r = X.cssCheck(parseHtml, x, code); if(name === 'solution' && r.pass && /^\(/.test(r.out)) r = { pass: false, error: 'the solution picks no element' }; }
            else if(kind === 'sql'){ SQL = SQL || await require('sql.js')(); r = X.sqlCheck(SQL, x, code); if(name === 'solution' && r.pass && /^\(/.test(r.out)) r = { pass: false, error: 'the solution returns no rows' }; }
            else if(kind === 'json') r = X.jsonCheck(x, code);
            else if(kind === 'test') r = await runTests(code, x);
            else if(kind === 'expr') r = runExpr(code, x);
            else {
              if(kind === 'py' && [code, (x.check || {}).test || ''].some(c => BANNED.test(c))) problems.push(where + ': imports a module the page can’t run');
              if(kind !== 'ts' && name === 'solution' && !parses(code, kind === 'py', x)){ problems.push(where + ': the solution does not parse'); continue; }
              const out = kind === 'py' ? runPy(code, x) : kind === 'ts' ? await runTs(code, x) : await runJs(code, x);
              r = { pass: X.passed(x.check, out), error: out.error, out: out.out };
            }
          }catch(e){ r = { pass: false, error: e.message }; }
          if(name === 'solution' && !r.pass) problems.push(where + ': the solution fails: ' + (r.error || r.out));
          if(name === 'starter' && r.pass) problems.push(where + ': the starter already passes');
        }
      }
    }
  }
  if(problems.length){ console.log(problems.join('\n')); process.exit(1); }
  console.log('drills OK (' + drills + ' solved, their starters fail; ' + onN8n + ' on the learner’s n8n: npm run test:n8n' + (noLibs ? '; ' + noLibs + ' skipped: a library they need is not installed here' : '') + ')');
  console.log('exercises OK (' + count + ' solved, their starters fail' + (skipped ? '; ' + skipped + ' Python skipped: no Python 3.10+' : '') + ')');
})();
