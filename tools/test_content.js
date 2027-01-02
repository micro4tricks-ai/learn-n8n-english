// Validates every week file in content/<track>/weeks/wNN.js.
// Usage: node tools/test_content.js   → prints "content OK (N weeks)" or the problems and exits 1.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const AR = /[؀-ۿ]/;
const problems = []; let count = 0;
let usesSql = false;        // set when a week of the n8n journey holds an sql drill (sql.js needs WebAssembly on its page)
let onLearnerN8n = false;   // set when a week holds a drill or a project check that runs on the learner's own n8n
const seenUrl = {};

// A content string is either {ar, en} (both filled, en without Arabic) or a plain string without Arabic.
// Arabic is allowed inside `code` (rendered as code, e.g. lessons about processing Arabic text).
const noCode = s => String(s).replace(/`[^`]*`/g, '');
function bi(x, where, codeBlock){
  if(typeof x === 'string'){ if(!codeBlock && AR.test(noCode(x))) problems.push(where + ': Arabic text without {ar, en}'); return; }
  if(!x || !x.ar || !x.en){ problems.push(where + ': missing ar/en'); return; }
  if(!codeBlock && AR.test(noCode(x.en))) problems.push(where + ': Arabic left in en');
}
// a question: multiple choice, or k: 'text' (typed, with the accepted answers) or k: 'order' (steps in the right order)
function question(x, where){
  bi(x.q, where + ' q'); bi(x.why, where + ' why');
  if(x.k === 'text'){
    if(!Array.isArray(x.accept) || !x.accept.length || !x.accept.every(a => typeof a === 'string' && a.trim())) problems.push(where + ': a typed question needs accept: [answers]');
    else if(AR.test(x.accept.join(''))) problems.push(where + ': a typed answer must not need Arabic typing');
    if(x.o || x.a != null) problems.push(where + ': a typed question has no options');
    return;
  }
  if(x.k === 'order'){
    if(!Array.isArray(x.o) || x.o.length < 3 || x.o.length > 7){ problems.push(where + ': an order question needs 3-7 steps'); return; }
    x.o.forEach((o, i) => bi(o, where + ' step ' + i));
    if(x.a != null) problems.push(where + ': an order question has no answer index (the steps are written in the right order)');
    return;
  }
  if(x.k){ problems.push(where + ': unknown question kind ' + x.k); return; }
  if(!Array.isArray(x.o) || x.o.length < 2 || x.o.length > 5){ problems.push(where + ': needs 2-5 options'); return; }
  x.o.forEach((o, i) => bi(o, where + ' option ' + i));
  if(!(Number.isInteger(x.a) && x.a >= 0 && x.a < x.o.length)) problems.push(where + ': bad answer index');
}
const KINDS = { n8n: ['js', 'py', 'expr', 'json', 'cmd', 'cron', 'sql', 'css', 'n8n', 'ping'], js: ['js', 'ts', 'test', 'json', 'cmd', 'page'], python: ['py', 'json', 'cmd', 'css', 'js'], english: ['en', 'json', 'cmd'] };
// a graded drill of a day (assets/js/journey.js lists the kinds); tools/test_exercises.js runs the solutions
function drill(x, where, track){
  const kind = x.kind || (track === 'python' ? 'py' : 'js');
  if(!KINDS[track].includes(kind)){ problems.push(where + ': kind ' + kind + ' is not offered in the ' + track + ' journey'); return; }
  bi(x.task, where + ' task');
  if(kind === 'ping' || kind === 'n8n') onLearnerN8n = true;
  if(kind === 'ping') return;
  if(!Array.isArray(x.hints) || !x.hints.length) problems.push(where + ': needs hints'); else x.hints.forEach((h, i) => bi(h, where + ' hint ' + i));
  if(kind === 'n8n'){
    if(!/^[a-z0-9-]+$/.test(x.path || '') || !x.id) problems.push(where + ': needs id and a path of a-z, 0-9 and -');
    if(!x.t || !x.t.en) problems.push(where + ': needs t (the workflow name)');
    if(!Array.isArray(x.start) || !Array.isArray(x.sol) || !Array.isArray(x.cases) || x.cases.length < 2) problems.push(where + ': needs start, sol and 2 or more cases');
    else x.cases.forEach(c => { if(!c[0] || !c[1] || !Object.keys(c[1]).length || (c[2] !== undefined && !(Number.isInteger(c[2]) && c[2] >= 200 && c[2] < 600))) problems.push(where + ': a case is [body sent, fields the reply must hold, optional status code]'); });
    return;
  }
  if(kind === 'en'){
    // a sentence compared with the accepted ones, or free writing checked by rules; nothing in it may need Arabic typing
    if(typeof x.solution !== 'string' || !x.solution.trim() || AR.test(x.solution)) problems.push(where + ': needs solution (English text)');
    if(!!x.accept === !!x.rules) problems.push(where + ': an English drill needs accept (sentences) or rules (one of them)');
    if(x.accept && !(Array.isArray(x.accept) && x.accept.length && x.accept.every(a => typeof a === 'string' && a.trim() && !AR.test(a)) && x.accept.includes(x.solution))) problems.push(where + ': accept is a list of English sentences that holds the solution');
    ['say', 'starter'].forEach(k => { if(x[k] !== undefined && (typeof x[k] !== 'string' || !x[k].trim() || AR.test(x[k]))) problems.push(where + ': ' + k + ' is an English sentence'); });
    // with rules (listening for facts), test_exercises checks that the passage heard passes them
    if(x.say && !x.rules && !(x.accept || []).includes(x.say)) problems.push(where + ': the sentence heard (say) must be in accept');
    if(x.rules && !(Array.isArray(x.rules) && x.rules.length >= 2 && Array.isArray(x.bad) && x.bad.length >= 2)) problems.push(where + ': free writing needs 2+ rules and 2+ bad samples that must not pass');
    (Array.isArray(x.rules) ? x.rules : []).concat(x.spot || []).forEach((r, i) => { bi(r.say, where + ' rule/spot ' + i); try{ new RegExp(r.re); }catch(e){ problems.push(where + ': bad regex ' + r.re); } });
    return;
  }
  if(kind === 'cmd'){
    if(typeof x.solution !== 'string' || !x.solution) problems.push(where + ': needs solution');
    const lists = [x.accept, x.re].filter(a => a !== undefined);
    if(!lists.length || !lists.every(a => Array.isArray(a) && a.length && a.every(s => typeof s === 'string' && s))) problems.push(where + ': a command drill needs accept (commands) or re (regex sources)');
    (x.re || []).forEach(r => { try{ new RegExp(r); }catch(e){ problems.push(where + ': bad regex ' + r); } });
    if(x.out !== undefined && typeof x.out !== 'string') bi(x.out, where + ' out');
    return;
  }
  if(kind === 'css'){
    if(typeof x.solution !== 'string' || !x.solution.trim() || typeof x.starter !== 'string') problems.push(where + ': needs starter and solution');
    if(typeof x.html !== 'string' || !/<\w/.test(x.html)) problems.push(where + ': a css drill needs html (the snippet searched)');
    return;
  }
  if(kind === 'page'){
    if(typeof x.solution !== 'string' || !x.solution.trim() || typeof x.starter !== 'string') problems.push(where + ': needs starter and solution');
    if(!['html', 'css', 'js'].includes(x.part)) problems.push(where + ': a page drill says which part is written (html, css or js)');
    if(x.part !== 'html' && !(typeof x.html === 'string' && /<\w/.test(x.html))) problems.push(where + ': this page drill needs html (the page it works on)');
    if(!x.check || typeof x.check.test !== 'string' || !x.check.test.trim()) problems.push(where + ': a page drill needs check.test');
    return;
  }
  if(kind === 'test'){
    if(typeof x.solution !== 'string' || !x.solution.trim() || typeof x.starter !== 'string') problems.push(where + ': needs starter and solution');
    if(typeof x.given !== 'string' || !/^\/\/ [\w.\/-]+\.js$/m.test(x.given)) problems.push(where + ': a drill on tests needs given (ready files, each after a line «// name.js»)');
    if(!/^[\w.\/-]+\.js$/.test(x.file || '')) problems.push(where + ': a drill on tests needs file (the name of the file that is written)');
    if(/\.test\.js$/.test(x.file || '') !== Array.isArray(x.broken)) problems.push(where + ': broken (versions with a mistake) goes with a test file, and only with one');
    if(x.broken && x.broken.length < 2) problems.push(where + ': needs 2 or more broken versions');
    (x.broken || []).forEach((b, i) => { bi(b.why, where + ' broken ' + (i + 1)); if(!b.from || b.to === undefined || b.from === b.to || String(x.given).split(b.from).length !== 2) problems.push(where + ': broken ' + (i + 1) + ': from must stand exactly once in given, and differ from to'); });
    return;
  }
  if(kind === 'sql'){
    usesSql = true;
    if(typeof x.solution !== 'string' || !x.solution.trim() || typeof x.starter !== 'string') problems.push(where + ': needs starter and solution');
    if(!Array.isArray(x.schema) || !x.schema.length || !x.schema.every(s => typeof s === 'string' && s.trim()) || !x.schema.some(s => /^\s*CREATE\s+TABLE/i.test(s))) problems.push(where + ': an sql drill needs schema (statements, with a CREATE TABLE)');
    if(x.verify !== undefined && !/^\s*SELECT/i.test(x.verify)) problems.push(where + ': verify is a SELECT');
    if(x.after !== undefined && !(Array.isArray(x.after) && x.after.every(s => typeof s === 'string' && s.trim()) && x.verify)) problems.push(where + ': after is a list of statements, and needs verify');
    return;
  }
  if(kind === 'cron'){
    const ok = t => typeof t === 'string' && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(t);
    if(typeof x.solution !== 'string' || !x.solution) problems.push(where + ': needs solution');
    if(!Array.isArray(x.fire) || !x.fire.length || !Array.isArray(x.skip) || x.skip.length < 2 || ![...x.fire, ...x.skip].every(ok)) problems.push(where + ': a cron drill needs fire (1+) and skip (2+) times as YYYY-MM-DD HH:MM');
    return;
  }
  if(typeof x.starter !== 'string' || typeof x.solution !== 'string' || !x.solution) problems.push(where + ': needs starter and solution');
  if(kind === 'json'){ if(x.expect === undefined) problems.push(where + ': a JSON drill needs expect'); return; }
  if(kind === 'expr'){
    const cs = x.cases || [x];
    if(!cs.every(c => Array.isArray(c.input) && (c.expect !== undefined || typeof c.match === 'string'))) problems.push(where + ': an expression drill needs input (items) and expect or match');
    return;
  }
  const c = x.check || {};
  if((typeof c.out === 'string') === (typeof c.test === 'string')) problems.push(where + ': check needs out or test (one of them)');
}
// The full standard (std: 2): what a week must hold to be shown as complete.
const STD = { learn: 4, practice: 5, drills: 3, quiz: 6, typed: 2, why: 40, test: 40, testTyped: 8, doneIf: 5 };
const plain = x => typeof x === 'string' ? x : (x && x.ar) || '';
function fullDay(d, D, wk){
  atLeast(d.learn, STD.learn, D + ' (std 2): learn'); atLeast(d.practice, STD.practice, D + ' (std 2): practice');
  atLeast(d.drills, STD.drills, D + ' (std 2): drills'); atLeast(d.quiz, STD.quiz, D + ' (std 2): quiz');
  (d.practice || []).forEach((p, j) => { if(!p.see && !p.out) problems.push(D + ' practice ' + j + ' (std 2): say what the learner should see (see or out)'); });
  if((d.quiz || []).filter(q => q.k).length < STD.typed) problems.push(D + ' (std 2): ' + STD.typed + ' or more quiz questions must be typed or order questions');
  (d.quiz || []).forEach((q, j) => { if(plain(q.why).length < STD.why) problems.push(D + ' quiz ' + j + ' (std 2): the explanation is too short to teach anything'); });
}
function fullTest(d, D){
  atLeast(d.test, STD.test, D + ' (std 2): test bank');
  if((d.test || []).filter(q => q.k).length < STD.testTyped) problems.push(D + ' (std 2): ' + STD.testTyped + ' or more test questions must be typed or order questions');
  (d.test || []).forEach((q, j) => { if(plain(q.why).length < STD.why) problems.push(D + ' test ' + j + ' (std 2): the explanation is too short to teach anything'); });
  atLeast(d.doneIf, STD.doneIf, D + ' (std 2): doneIf (the project checklist)');
  if(!d.solution) problems.push(D + ' (std 2): the project needs a worked solution');
  if(!Array.isArray(d.pitfalls) || d.pitfalls.length < 3) problems.push(D + ' (std 2): the project needs 3 usual mistakes (pitfalls)');
}
function atLeast(list, n, where){ if(!Array.isArray(list) || list.length < n) problems.push(where + ' < ' + n); }

for(const track of ['english', 'n8n', 'python', 'js']){
  const dir = path.join(ROOT, 'content', track, 'weeks');
  if(!fs.existsSync(dir)) continue;
  for(const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()){
    let wk = null;
    const W = track + '/' + f;
    try{
      vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
    }catch(e){ problems.push(W + ': ' + e.message); continue; }
    count++;
    if(!wk){ problems.push(W + ': no JOURNEY.week call'); continue; }
    if(wk.track !== track || 'w' + String(wk.n).padStart(2, '0') + '.js' !== f) problems.push(W + ': track/n mismatch');
    if(!(wk.month >= 1 && wk.month <= 12)) problems.push(W + ': month must be 1-12');
    bi(wk.title, W + ' title'); bi(wk.goal, W + ' goal'); bi(wk.level, W + ' level');
    if(!Array.isArray(wk.days) || wk.days.length !== 6){ problems.push(W + ': needs 6 days'); continue; }
    if(wk.std != null && wk.std !== 2) problems.push(W + ': std can only be 2');
    if(wk.std === 2 && !/^\d{4}-\d\d-\d\d$/.test(wk.checked || '')) problems.push(W + ' (std 2): needs checked: the date its facts were checked against the official docs');
    wk.days.forEach((d, i) => {
      const D = W + ' day ' + (i + 1);
      if(d.d !== i + 1) problems.push(D + ': d must be ' + (i + 1));
      bi(d.title, D + ' title'); bi(d.goal, D + ' goal');
      if(i < 5){
        atLeast(d.learn, 3, D + ': learn'); atLeast(d.practice, 3, D + ': practice');
        atLeast(d.words, 5, D + ': words'); atLeast(d.read, 1, D + ': read'); atLeast(d.quiz, 3, D + ': quiz');
        (d.learn || []).forEach((l, j) => { bi(l.h, D + ' learn ' + j + ' h'); bi(l.p, D + ' learn ' + j + ' p'); if(l.ex != null) bi(l.ex, D + ' learn ' + j + ' ex', true); });
        (d.practice || []).forEach((p, j) => { bi(p, D + ' practice ' + j); if(p.see) bi(p.see, D + ' practice ' + j + ' see'); if(p.out != null) bi(p.out, D + ' practice ' + j + ' out', true); });
        (d.learn || []).forEach((l, j) => { if(l.trap) bi(l.trap, D + ' learn ' + j + ' trap'); });
        (d.drills || []).forEach((x, j) => drill(x, D + ' drill ' + (j + 1), track));
        if(wk.std === 2) fullDay(d, D, wk);
        (d.code || []).forEach((c, j) => { bi(c.u, D + ' code ' + j); if(c.p == null) problems.push(D + ' code ' + j + ': no snippet'); else bi(c.p, D + ' code ' + j + ' snippet', true); });
        (d.words || []).forEach((w, j) => { if(!w.t) problems.push(D + ' word ' + j + ': no term'); bi(w.m, D + ' word ' + j); if(w.ex != null) bi(w.ex, D + ' word ' + j + ' ex', true); });
        (d.read || []).forEach((r, j) => {
          // https, or another page of this site (python.html#journey)
          if(!/^https:\/\//.test(r.url || '') && !/^[a-z0-9-]+\.html(#[\w=&?-]*)?$/.test(r.url || '')) problems.push(D + ' read ' + j + ': url must be https or a page of this site');
          bi(r.t, D + ' read ' + j + ' title');
          bi(r.what, D + ' read ' + j);
        });
        if(d.challenge) bi(d.challenge, D + ' challenge');
        (d.quiz || []).forEach((x, j) => question(x, D + ' quiz ' + j));
      }else{
        atLeast(d.review, 3, D + ': review');
        (d.review || []).forEach((r, j) => bi(r, D + ' review ' + j));
        bi(d.project, D + ' project');
        atLeast(d.test, 10, D + ': test');
        (d.test || []).forEach((x, j) => question(x, D + ' test ' + j));
        (d.doneIf || []).forEach((x, j) => bi(x, D + ' doneIf ' + j));
        (d.pitfalls || []).forEach((x, j) => bi(x, D + ' pitfall ' + j));
        if(d.solution) bi(d.solution, D + ' solution');
        if(d.data != null) bi(d.data, D + ' data', true);
        if(d.solutionCode != null) bi(d.solutionCode, D + ' solutionCode', true);
        if(d.check){   // the project checked on the learner's n8n: a reference solution and the cases the site sends
          const c = d.check;
          onLearnerN8n = true;
          if(!/^[a-z0-9-]+$/.test(c.path || '') || !c.id || !c.t || !c.t.en) problems.push(D + ' check: needs id, t and a path of a-z, 0-9 and -');
          if(c.start || !Array.isArray(c.sol) || !c.sol.length || !Array.isArray(c.cases) || c.cases.length < 2) problems.push(D + ' check: needs sol and 2 or more cases, and no start (the learner builds the project)');
          else c.cases.forEach(k => { if(!k[0] || !k[1] || !Object.keys(k[1]).length) problems.push(D + ' check: a case is [body sent, fields the reply must hold]'); });
        }
        if(wk.std === 2) fullTest(d, D);
      }
    });
  }
}
// the drills on the learner's own n8n are called from the n8n journey page: its policy must let the browser reach it
// (jsdom does not enforce a Content-Security-Policy, so no other test would notice a blocked request)
if(onLearnerN8n){
  const html = fs.readFileSync(path.join(ROOT, 'n8n.html'), 'utf8');
  const csp = (html.match(/Content-Security-Policy" content="([^"]*)"/) || [])[1] || '';
  const connect = csp.split(';').find(p => p.trim().startsWith('connect-src')) || '';
  ['http://localhost:*', 'http://127.0.0.1:*'].forEach(o => { if(!connect.split(' ').includes(o)) problems.push('n8n.html: its policy (tools/build_csp.js) does not allow ' + o + ', so the browser blocks every check on the learner’s n8n'); });
}
// the sql drills run sql.js (WebAssembly) on the n8n journey page: its policy must allow it, and the files must be there
if(usesSql){
  const csp = (fs.readFileSync(path.join(ROOT, 'n8n.html'), 'utf8').match(/Content-Security-Policy" content="([^"]*)"/) || [])[1] || '';
  if(!(csp.split(';').find(p => p.trim().startsWith('script-src')) || '').split(' ').includes("'wasm-unsafe-eval'")) problems.push('n8n.html: its policy (tools/build_csp.js) does not allow WebAssembly, so the sql drills cannot run');
  ['sql-wasm.js', 'sql-wasm.wasm'].forEach(n => { if(!fs.existsSync(path.join(ROOT, 'assets/js/vendor/sqljs', n))) problems.push('assets/js/vendor/sqljs/' + n + ' is missing (the sql drills need it)'); });
}
if(problems.length){ console.log(problems.join('\n')); process.exit(1); }
console.log('content OK (' + count + ' weeks)');
