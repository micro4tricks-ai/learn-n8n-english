// Runs the «Test yourself on your own n8n» exercises (content/sections/lab.js, type n8nlocal) against a real n8n:
// every solution workflow is imported and published into a throw-away n8n (its own folder and port), then each
// case is POSTed with a browser-like Origin header, so the answers, the CORS headers and the workflow JSON the
// site hands out are all checked. Each starter is imported too (under <path>-start) and must NOT pass yet.
// usage: N8N_BIN=<path to the n8n command> node tools/test_n8n_local.js      (npm run test:n8n)
//        N8N_TEST_PORT=5678 N8N_KEEP=1 … keeps it running afterwards, to try the lab page against it
//        N8N_ONLY='^(w5|w6)' … checks only the exercises whose id matches (a quick check of one week; the default is all)
// Not part of npm test: it needs n8n installed (npm i n8n in any folder) and takes a minute.
const fs = require('fs'), path = require('path'), os = require('os'), vm = require('vm'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..');
const BIN = process.env.N8N_BIN || 'n8n';
const PORT = Number(process.env.N8N_TEST_PORT || 5699);
const ORIGIN = 'https://micro4tricks-ai.github.io';

const secs = [];
const ctx = { SECTIONS: { add: s => secs.push(s) } }; ctx.window = ctx;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'content/sections/lab.js'), 'utf8'), ctx);
const sec = secs.find(s => s.type === 'n8nlocal');
// the journey's own drills on the learner's n8n (kind 'n8n' in the days of content/n8n/weeks) are checked the same way
const labIds = new Set(sec.items.map(x => x.id));
let labCount = sec.items.length;
{
  const dir = path.join(ROOT, 'content/n8n/weeks');
  for(const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()){
    vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => w.days.forEach(d => { (d.drills || []).forEach(x => { if(x.kind === 'n8n') sec.items.push(x); }); if(d.check) sec.items.push(Object.assign({ start: [] }, d.check)); }) } });
  }
  // N8N_ONLY: a regex on the ids, for a quick check of a few exercises
  if(process.env.N8N_ONLY){ const only = new RegExp(process.env.N8N_ONLY); sec.items = sec.items.filter(x => only.test(x.id)); if(!sec.items.length){ console.log('N8N_ONLY matches no exercise'); process.exit(1); } labCount = sec.items.filter(x => labIds.has(x.id)).length; }
  const paths = sec.items.map(x => x.path);
  paths.forEach((p, i) => { if(paths.indexOf(p) !== i) { console.log('duplicate webhook path: ' + p); process.exit(1); } });
}
const w = { SITE: { B: (a, b) => b, L: x => typeof x === 'object' ? x.en : x, esc: x => x, inline: x => x, get: () => ({}), setItem(){}, loadScript(){ return Promise.resolve(); } }, SECTIONS: { type(){}, lvl(){ return ''; } } };
w.window = w;
vm.createContext(w);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/n8n-wf.js'), 'utf8'), w);   // window.N8NWF, used by lab.js
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/lab.js'), 'utf8'), w);
const LAB = w.LAB;

let failed = 0;
const fail = m => { failed++; console.log('  FAIL:', m); };
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'n8n-test-'));
const wfDir = path.join(dir, 'workflows');
fs.mkdirSync(wfDir);
const env = Object.assign({}, process.env, {
  N8N_USER_FOLDER: dir, N8N_PORT: String(PORT), N8N_DIAGNOSTICS_ENABLED: 'false', N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
  N8N_PERSONALIZATION_ENABLED: 'false', N8N_SECURE_COOKIE: 'false', N8N_LOG_LEVEL: 'warn', GENERIC_TIMEZONE: 'UTC'
});
// one n8n CLI command; a failure says which command it was, how it ended and what it printed
const run = args => {
  try{ return cp.execSync('"' + BIN + '" ' + args, { env, stdio: 'pipe', encoding: 'utf8', shell: true }); }
  catch(e){ e.message = 'n8n ' + args + ' → exit ' + e.status + (e.signal ? ', signal ' + e.signal : '') + '\n' + (e.stdout || '') + (e.stderr || ''); throw e; }
};

// ---- the workflows: solutions under their path, starters under <path>-start ----
const ids = [];
sec.items.forEach((ex, i) => {
  if(!ex.path || !/^[a-z0-9-]+$/.test(ex.path)) fail(ex.id + ': bad path');
  ex.cases.forEach(c => { if(!c[0] || !c[1] || !Object.keys(c[1]).length) fail(ex.id + ': a case needs a body and expected fields'); });
  [['sol', ex.path], ['start', ex.path + '-start']].forEach(([which, p], k) => {
    const wf = LAB.exWorkflow(Object.assign({}, ex, { path: p }), which);
    // the JSON the site copies must survive the viewer's own parser and checks
    LAB.parseWorkflow(JSON.stringify(wf));
    const id = ('rehlaTest' + String(i * 2 + k).padStart(7, '0')).slice(0, 16);
    ids.push(id);
    fs.writeFileSync(path.join(wfDir, id + '.json'), JSON.stringify(Object.assign({ id, active: false }, wf)));
  });
});

(async () => {
  try{
    run('import:workflow --separate --input="' + wfDir + '"');
    ids.forEach(id => { try{ run('publish:workflow --id=' + id); }catch(e){ console.log('  retrying after: ' + e.message.split('\n')[0]); run('publish:workflow --id=' + id); } });
  }catch(e){
    console.log(e.message);
    console.log('n8n CLI failed (set N8N_BIN to the n8n command)');
    process.exit(1);
  }
  const srv = cp.spawn('"' + BIN + '" start', { env, shell: true, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  srv.stdout.on('data', d => { log += d; }); srv.stderr.on('data', d => { log += d; });
  const base = 'http://localhost:' + PORT;
  const stop = () => { try{ if(process.platform === 'win32') cp.execSync('taskkill /pid ' + srv.pid + ' /T /F', { stdio: 'ignore' }); else srv.kill('SIGTERM'); }catch(e){} };
  try{
    let up = false;
    for(let t = 0; t < 120 && !up; t++){
      // /healthz answers while n8n is still starting; readiness waits for the database and the webhooks
      // and the webhook routes come last: until then Express answers «Cannot POST»
      try{
        up = (await fetch(base + '/healthz/readiness')).ok &&
          !/Cannot POST/.test(await (await fetch(base + '/webhook/' + sec.items[0].path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(sec.items[0].cases[0][0]) })).text());
      }catch(e){}
      if(!up) await new Promise(r => setTimeout(r, 1000));
    }
    if(!up){ console.log(log.slice(-3000)); throw new Error('n8n did not start'); }
    // n8n mounts the webhook routes before it has activated every workflow, and until then a webhook answers
    // «is not registered»: wait for the one that is asked for (a webhook that never registers still fails)
    const registered = async p => { for(let t = 0; t < 120; t++){ const txt = await (await fetch(base + '/webhook/' + p, { method: 'OPTIONS', headers: { Origin: ORIGIN, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' } })).headers.get('access-control-allow-origin'); if(txt === ORIGIN) return; await new Promise(r => setTimeout(r, 1000)); } };
    await registered(sec.items[0].path);
    // a preflight from the site's origin, as a browser sends before a JSON POST
    const pre = await fetch(base + '/webhook/' + sec.items[0].path, { method: 'OPTIONS', headers: { Origin: ORIGIN, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type' } });
    if(pre.headers.get('access-control-allow-origin') !== ORIGIN) fail('preflight: Access-Control-Allow-Origin is ' + pre.headers.get('access-control-allow-origin'));
    if(!/content-type/i.test(pre.headers.get('access-control-allow-headers') || '')) fail('preflight: content-type not allowed');
    const post = async (p, body) => {
      let r, txt;
      for(let t = 0; ; t++){
        r = await fetch(base + '/webhook/' + p, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: ORIGIN }, body: JSON.stringify(body) });
        txt = await r.text();
        if(t >= 120 || !/is not registered/.test(txt)) break;
        await new Promise(res => setTimeout(res, 1000));
      }
      let data = txt; try{ data = JSON.parse(txt); }catch(e){}
      return { r, data };
    };
    for(const ex of sec.items){
      for(const [i, c] of ex.cases.entries()){
        const { r, data } = await post(ex.path, c[0]);
        if(r.headers.get('access-control-allow-origin') !== ORIGIN) fail(ex.id + ' #' + (i + 1) + ': no CORS header on the answer');
        // a case may name its status code (c[2]); without one the answer must be a success
        if(!(c[2] ? r.status === c[2] : r.ok) || !LAB.answerOk(data, c[1])) fail(ex.id + ' #' + (i + 1) + ': HTTP ' + r.status + ' ' + JSON.stringify(data) + ', expected ' + (c[2] ? c[2] + ' ' : '') + JSON.stringify(c[1]));
      }
      let all = true;
      for(const c of ex.cases){ const { r, data } = await post(ex.path + '-start', c[0]); if(!(c[2] ? r.status === c[2] : r.ok) || !LAB.answerOk(data, c[1])) all = false; }
      if(all) fail(ex.id + ': the starter already passes every case');
    }
    if(failed && process.env.N8N_TEST_LOG) console.log(log.slice(-4000));
    console.log(failed ? failed + ' n8n exercise problem(s)' : 'n8n exercises OK (' + labCount + ' lab exercises and ' + (sec.items.length - labCount) + ' journey drills, ' + sec.items.reduce((n, e) => n + e.cases.length, 0) + ' cases on a real n8n)');
  }catch(e){ failed++; console.log(e.message); }
  finally{
    // N8N_KEEP=1 leaves this n8n running (with the solutions published) to try the lab page against it
    if(process.env.N8N_KEEP){ console.log('n8n kept running on ' + base + ' (Ctrl+C to stop)'); return; }
    stop();
    setTimeout(() => { try{ fs.rmSync(dir, { recursive: true, force: true }); }catch(e){} process.exit(failed ? 1 : 0); }, 1500);
  }
})();
