// Checks the JavaScript examples of the Python and JavaScript journeys:
//   run: 'js'    runs in jsdom (with its `html` page) and must log no error, or must log one with `err: 1` (fetch goes to the real network; skip with --offline)
//   run: 'html'  every inline <script> must parse
//   node: 1      a Node.js script: runs with this Node in a fresh temp folder (as an ES module) and must exit 0;
//                `files: {name: text}` of the week and of the example are written there first; with `ts: 1` it is main.ts (TypeScript, types stripped by Node); `net: 1` examples are skipped with --offline; `err: 1` must fail
//   lang: 'js'   must parse (a snippet shown, not run)
//                TypeScript: the types must be right too (strict, with @types/node), or wrong with `tsErr: 1`
//   run: 'ts'    TypeScript that runs on the page: checked with the page's own checker (assets/js/tsrun.js), then run; `err: 1` needs an error
//   run: 'test'  tests in the style of Vitest on the page's own runner (assets/js/vtrun.js): all must pass, or one must fail with `err: 1`
//   lang: 'ts'   TypeScript, shown only (not checked here)
// usage: node tools/test_web_examples.js [--offline]
const fs = require('fs'), path = require('path'), vm = require('vm'), os = require('os');
const { spawnSync } = require('child_process');
const { JSDOM, VirtualConsole } = require('jsdom');
const acorn = require('acorn');
const ROOT = path.resolve(__dirname, '..');
const offline = process.argv.includes('--offline');
const problems = []; let ran = 0, parsed = 0, noded = 0, typed = 0, tested = 0, skipped = 0;
const parse = (code, where, module) => {
  try{ acorn.parse(code, { ecmaVersion: 'latest', sourceType: module ? 'module' : 'script', allowAwaitOutsideFunction: false }); parsed++; }
  catch(e){ problems.push(where + ': ' + e.message); }
};
async function runJs(code, html, where, err){
  const errors = [], vc = new VirtualConsole();
  vc.on('error', (...a) => errors.push(a.join(' ')));
  vc.on('jsdomError', e => errors.push(e.message));
  const dom = new JSDOM('<!doctype html><body>' + (html || '') + '</body>', { runScripts: 'outside-only', virtualConsole: vc, url: 'https://example.org/' });
  const w = dom.window;
  if(typeof fetch === 'function') w.fetch = offline ? () => Promise.reject(new Error('offline')) : fetch;
  w.alert = () => {};
  if(!w.structuredClone) w.structuredClone = v => structuredClone(v);   // real browsers have these; jsdom does not
  for(const k of ['Response', 'Request', 'Headers', 'TextEncoder', 'TextDecoder']) if(!w[k]) w[k] = globalThis[k];
  try{ w.eval(code); }catch(e){ errors.push(e.message); }
  await new Promise(r => setTimeout(r, offline ? 50 : 4000));
  w.close();
  ran++;
  if(err){ if(!errors.length) problems.push(where + ': marked err but ran fine'); return; }
  // an example may log a handled error on purpose (console.error in a catch) — those contain "failed:"
  errors.filter(m => !/\bfailed:/.test(m)).forEach(m => problems.push(where + ': ' + m));
}
// the types of a Node.js example, as `tsc` with strict sees them; the declarations are read once
const kept = new Map(); let ts = null;
function nodeTypes(file){
  ts = ts || require('typescript');
  const o = { strict: true, noEmit: true, erasableSyntaxOnly: true, allowImportingTsExtensions: true, resolveJsonModule: true, target: ts.ScriptTarget.ES2024, lib: ['lib.es2025.d.ts'], module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler, moduleDetection: ts.ModuleDetectionKind.Force, types: ['node'], typeRoots: [path.dirname(path.dirname(require.resolve('@types/node/package.json')))] };
  const host = ts.createCompilerHost(o), get = host.getSourceFile;
  host.getSourceFile = (name, how) => { if(!/node_modules/.test(name)) return get(name, how); if(!kept.has(name)) kept.set(name, get(name, how)); return kept.get(name); };
  return ts.getPreEmitDiagnostics(ts.createProgram([file], o, host)).map(d => (d.file ? path.basename(d.file.fileName) + ':' + (ts.getLineAndCharacterOfPosition(d.file, d.start).line + 1) + ' ' : '') + ts.flattenDiagnosticMessageText(d.messageText, ' ') + ' (TS' + d.code + ')').join(' | ');
}
// a TypeScript example of the page: what the page's checker says, then the code runs as in the page's worker
let pageTs = null, X = null;
async function runTs(code, x, where){
  if(!pageTs){
    global.window = { LANG: 'en' }; require('../assets/js/journey.js'); require('../assets/js/tsrun.js');
    X = window.JOURNEY.exercise; pageTs = window.TSRUN.core(require('typescript'), fs.readFileSync(path.join(ROOT, 'assets/js/vendor/ts/lib.txt'), 'utf8'));
  }
  const t = pageTs(code, '', x.ts); let says = window.TSRUN.say(t.errors);
  typed++;
  if(!says){
    const r = await vm.runInNewContext(X.jsSource() + 'run(job)', { job: { code: t.js, test: '' }, setTimeout, clearTimeout, performance, URL, URLSearchParams, Request, Response, Headers, TextEncoder, TextDecoder, structuredClone }, { timeout: 3000 });
    if(!r.ok) says = r.error;
  }
  if(!says !== !x.err) problems.push(where + (says ? ' (ts): ' + says : ' (ts): marked err but nothing is wrong'));
}
async function runTests(code, x, where){
  const runVt = require('./vt_env.js'), r = await runVt({ files: window.VTRUN.split(code, 'main.test.js') });
  tested++;
  if(!r.ok !== !!x.err) problems.push(where + ' (test): ' + (r.ok ? 'marked err but every test passes' : r.out.split('\n').filter(l => /FAIL|Error/.test(l)).slice(0, 2).join(' | ')));
}
function runNode(code, x, where, weekFiles){
  if(x.net && offline){ skipped++; return; }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jsex-'));
  try{
    Object.entries({ ...weekFiles, ...x.files }).forEach(([name, text]) => { fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true }); fs.writeFileSync(path.join(dir, name), text); });
    const main = x.ts ? 'main.ts' : 'main.mjs';   // ts: 1 → Node strips the types itself (23.6+)
    fs.writeFileSync(path.join(dir, main), code);
    if(x.ts){
      const says = nodeTypes(path.join(dir, main));
      typed++;
      if(!says !== !x.tsErr) problems.push(where + (says ? ' (types): ' + says : ' (types): marked tsErr but TypeScript found nothing'));
    }
    const r = spawnSync(process.execPath, [main].concat(x.args || []), { cwd: dir, encoding: 'utf8', timeout: 20000, input: x.stdin || '' });
    noded++;
    const failed = r.status !== 0 || r.error;
    if(failed && !x.err) problems.push(where + ' (node): ' + ((r.stderr || String(r.error || '')).trim().split('\n').slice(-3).join(' | ')));
    if(!failed && x.err) problems.push(where + ' (node): marked err but ran fine');
  }finally{ fs.rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); }
}
(async () => {
  for(const track of ['python', 'js']){
    const dir = path.join(ROOT, 'content', track, 'weeks');
    for(const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort() : []){
      let wk; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
      for(const d of wk.days){
        for(const [i, x] of [].concat(d.learn || [], d.code || []).entries()){
          const code = String((x.ex && (x.ex.en || x.ex)) || (x.p && (x.p.en || x.p)) || '');
          const where = track + '/' + f + ' day ' + d.d + ' #' + (i + 1);
          if(x.run === 'js') await runJs(code, x.html, where, x.err);
          else if(x.run === 'ts') await runTs(code, x, where);
          else if(x.run === 'test') await runTests(code, x, where);
          else if(x.run === 'html') [...code.matchAll(/<script>([\s\S]*?)<\/script>/g)].forEach((m, k) => parse(m[1], where + ' script ' + (k + 1)));
          else if(x.node) runNode(code, x, where, wk.files);
          else if(x.lang === 'js' && /^\/\/ [\w./-]+\.m?js\r?$/m.test(code)) code.split(/^\/\/ [\w./-]+\.m?js\r?$/m).forEach((part, k) => part.trim() && parse(part, where + ' file ' + k, true));   // several files, each after its name
          else if(x.lang === 'js' && /^\s*(import|export)\s/m.test(code)) parse(code, where, true);   // an ES module snippet
          else if(x.lang === 'js') parse('(async function(){\n' + code + '\n})', where);   // snippets may use return/await at the top (n8n Code node)
        }
      }
    }
  }
  if(problems.length){ console.log(problems.join('\n')); process.exit(1); }
  console.log('web examples OK (' + ran + ' run in jsdom, ' + noded + ' run in Node, ' + parsed + ' parsed, ' + typed + ' with their types checked, ' + tested + ' with tests' + (skipped ? ', ' + skipped + ' need the network' : '') + ')');
})();
