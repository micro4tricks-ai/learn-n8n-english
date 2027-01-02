// Checks the page drills of the built weeks (kind 'page': the learner writes HTML, CSS or JavaScript) in a real Chrome, in the same
// sandboxed frame and with the same grading code as the page (assets/js/sandbox.js, runhost.js, JOURNEY.exercise.pageDoc/pageSource):
// every solution passes its check and every starter does not.
// usage: node tools/test_page_drills.js [track] [week…]   (BROWSER=msedge picks another installed browser)
const { chromium } = require('playwright-core');
const http = require('http'), fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
global.window = { LANG: 'en' };
require('../assets/js/journey.js');
const X = window.JOURNEY.exercise, ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css' };
const [onlyTrack, ...onlyWeeks] = process.argv.slice(2);

const jobs = [];
for(const track of ['js', 'python', 'n8n'].filter(t => !onlyTrack || t === onlyTrack)){
  const dir = path.join(ROOT, 'content', track, 'weeks');
  for(const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()){
    if(onlyWeeks.length && !onlyWeeks.some(n => +n === +f.slice(1, 3))) continue;
    let wk; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
    for(const d of wk.days) (d.drills || []).forEach((x, i) => {
      if(x.kind === 'page') for(const name of ['solution', 'starter']) jobs.push({ where: track + '/' + f + ' day ' + d.d + ' drill ' + (i + 1), name, x, code: x[name] });
    });
  }
}
// the grader itself: it must see a wrong page, a script that stops, a loop of promises that never ends, and a page that swallows what follows it
const P = (part, code, test, more) => ({ x: Object.assign({ part, check: { test } }, more), code });
const SELF = [
  ['a right page', P('html', '<h1>Mokha</h1>', 'expect(text("h1"), "Mokha", "the title")'), true, ''],
  ['a wrong page', P('html', '<h2>Mokha</h2>', 'expect(text("h1"), "Mokha", "the title")'), false, 'there is no h1 in the page'],
  ['a whole document, in standards mode', P('html', '<!doctype html>\n<html lang="ar" dir="rtl"><head><title>T</title></head><body><p>x</p></body></html>', 'expect([document.title, document.dir, document.compatMode], ["T", "rtl", "CSS1Compat"])'), true, ''],
  ['a comment that is never closed', P('html', '<p>a</p><!-- open', 'expect($$("p").length, 1)'), true, ''],
  ['a style', P('css', 'p { color: red; }', 'expect(css("p", "color"), "rgb(255, 0, 0)")', { html: '<p>x</p>' }), true, ''],
  ['the width of the frame', P('css', '@media (max-width: 400px) { p { display: none; } }', 'expect(css("p", "display"), "none")', { html: '<p>x</p>', w: 360 }), true, ''],
  ['a script', P('js', 'document.querySelector("button").addEventListener("click", () => { console.log("hi"); });', 'click("button"); expect(logs, ["hi"])', { html: '<button>b</button>' }), true, ''],
  ['a script that stops', P('js', 'const a = null;\na.b = 1;', '', { html: '<p>x</p>' }), false, '(line 2)'],
  ['a script that does not parse', P('js', 'const = 1;', '', { html: '<p>x</p>' }), false, 'SyntaxError'],
  ['an error in a listener', P('js', 'document.querySelector("button").onclick = () => { nope(); };', 'click("button"); await wait()', { html: '<button>b</button>' }), false, 'nope is not defined'],
  ['a check that waits for ever', P('js', '', 'await new Promise(() => {})', { html: '<p>x</p>' }), false, 'LATE'],
  ['a form: the message of an empty field, then its event', P('js', 'const f = document.querySelector("form"); f.addEventListener("invalid", e => console.log("empty", e.target.name), true); f.addEventListener("submit", e => { e.preventDefault(); console.log(new FormData(f).get("who")); });', 'submit("form"); type("input", "Reem"); click("button"); expect(logs, ["empty who", "Reem"])', { html: '<form><input name="who" required><button>Send</button></form>' }), true, ''],
  ['a form can send nothing', P('js', '', 'for (const f of $$("form")) submit(f); await wait(600); expect($$("form").length, 2, "the page is still there")', { html: '<form action="/leak" method="post"><input name="a" value="1"></form><form action="https://example.org/leak"><input name="a" value="1"></form>' }), true, ''],
  ['no way to the site', P('js', 'let r; try { r = parent.document.title; } catch (e) { r = "refused"; } console.log(r);', 'expect(logs, ["refused"])', { html: '' }), true, '']
];

let leaks = 0;
const srv = http.createServer((q, r) => {
  if(q.url.includes('leak')) leaks++;
  const u = decodeURIComponent(q.url.split('?')[0]), f = path.join(ROOT, u);
  if(u === '/blank'){ r.writeHead(200, { 'Content-Type': TYPES['.html'] }); return r.end('<!doctype html><meta charset="utf-8"><body><script src="assets/js/sandbox.js"></script>'); }
  if(!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(fs.readFileSync(f));
});
srv.listen(0, async () => {
  const problems = [], browser = await chromium.launch({ channel: process.env.BROWSER || 'chrome' });
  const page = await browser.newPage({ viewport: { width: 1000, height: 900 } });
  await page.goto('http://127.0.0.1:' + srv.address().port + '/blank');
  // one drill: a frame as wide as on the page, the learner's document in it, and what the check says
  const grade = (x, code) => page.evaluate(async ({ doc, src, w, h }) => {
    const f = document.createElement('iframe'); f.style.cssText = 'border:0;width:' + (w || 720) + 'px;height:' + (h || 280) + 'px'; document.body.appendChild(f);
    const r = await SANDBOX.check(f, doc, src); f.remove(); return r;
  }, { doc: X.pageDoc(x, code), src: X.pageSource(x, code), w: x.w, h: x.h });
  const all = async (list, run) => { const todo = list.slice(); await Promise.all([1, 2, 3, 4].map(async () => { while(todo.length) await run(todo.shift()); })); };
  await all(SELF, async ([name, { x, code }, pass, says]) => {
    const r = await grade(x, code);
    if(r.ok !== pass || (says === 'LATE' ? !r.late : says ? !r.error.includes(says) : r.error)) problems.push('the grader, ' + name + ': ' + JSON.stringify(r));
  });
  await all(jobs, async j => {
    const r = await grade(j.x, j.code);
    if(j.name === 'solution' && !r.ok) problems.push(j.where + ': the solution fails: ' + (r.late ? 'no answer in time' : r.error));
    if(j.name === 'starter' && r.ok) problems.push(j.where + ': the starter already passes');
    if(j.name === 'starter' && r.late) problems.push(j.where + ': the starter gives no answer in time');
    if(process.env.SHOW && j.name === 'starter') console.log(j.where + ' starter says: ' + r.error);
  });
  if(leaks) problems.push('a form in the frame reached the server');
  await browser.close(); srv.close();
  problems.forEach(p => console.log('✗ ' + p));
  console.log(problems.length ? problems.length + ' problem(s)' : 'page drills OK (' + jobs.length / 2 + ' drills, ' + SELF.length + ' checks of the grader)');
  process.exit(problems.length ? 1 : 0);
});
