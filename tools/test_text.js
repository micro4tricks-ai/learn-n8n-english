// The text of the lessons as the learner sees it (SITE.md): lists, tables and line breaks. Then every lesson of every track is rendered,
// and none may show raw list or table marks. Added on 2026-12-28, after the English lessons were found shown as one long paragraph.
const assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const { JSDOM } = require('jsdom');
const ROOT = path.join(__dirname, '..');
const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', { url: 'http://127.0.0.1/', runScripts: 'outside-only' });
dom.window.LANG = 'en';
dom.window.eval(fs.readFileSync(path.join(ROOT, 'assets/js/site.js'), 'utf8'));
const md = dom.window.SITE.md;

assert.strictEqual(md('a\n\nb'), '<p>a</p><p>b</p>');
assert.strictEqual(md('a\nb'), '<p>a<br>b</p>');
assert.strictEqual(md('Two:\n- **x**\n- y\nend'), '<p>Two:</p><ul><li><b>x</b></li><li>y</li></ul><p>end</p>');
assert.strictEqual(md('1. a\n2. b\n\ntext\n\n3. c'), '<ol><li>a</li><li>b</li></ol><p>text</p><ol start="3"><li>c</li></ol>');
assert.strictEqual(md('`2 ** 3 ** 4` and **use `x`**'), '<p><code>2 ** 3 ** 4</code> and <b>use <code>x</code></b></p>');
assert.strictEqual(md('| a | b |\n|---|---|\n| \\| | <i> |'),
  '<div class="sql-wrap"><table class="num-table"><tr><th dir="auto">a</th><th dir="auto">b</th></tr><tr><td dir="auto">|</td><td dir="auto">&lt;i&gt;</td></tr></table></div>');
assert.strictEqual(md('| not a table |'), '<p>| not a table |</p>');
assert.strictEqual(md('```\n- <b>\n```'), '<pre tabindex="0" class="md-code" dir="ltr"><code>- &lt;b&gt;</code></pre>');

// in an Arabic page an English line keeps its own direction, a line with Arabic words does not change, an ending like -ed keeps its dash first, and a phrase that starts with a number keeps the number first
const domAr = new JSDOM('<!doctype html><html><head></head><body></body></html>', { url: 'http://127.0.0.1/', runScripts: 'outside-only' });
domAr.window.LANG = 'ar';
domAr.window.eval(fs.readFileSync(path.join(ROOT, 'assets/js/site.js'), 'utf8'));
const mdAr = domAr.window.SITE.md;
assert.strictEqual(mdAr('- **How about** two payments?\n- It works. (لكن)\n- one، two\n- **good** صفة: a good test.\n- النهاية **-ed** هنا\n- زادت **5 percentage points**'),
  '<ul><li><bdi dir="ltr"><b>How about</b> two payments?</bdi></li><li><bdi dir="ltr">It works. (لكن)</bdi></li><li><bdi dir="ltr">one، two</bdi></li>' +
  '<li><b>good</b> صفة: a good test.</li><li>النهاية <b dir="ltr">-ed</b> هنا</li><li>زادت <b dir="ltr">5 percentage points</b></li></ul>');

// the lesson card uses this renderer
assert.ok(/class="lp md-body">' \+ taskHtml\(l\.p\)/.test(fs.readFileSync(path.join(ROOT, 'assets/js/journey.js'), 'utf8')), 'the lesson card must render its text with taskHtml');

let n = 0; const bad = [];
for(const track of ['n8n', 'english', 'python', 'js']){
  const dir = path.join(ROOT, 'content', track, 'weeks');
  for(const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()){
    let wk; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
    for(const d of wk.days) for(const l of d.learn || []) for(const lang of ['ar', 'en']){
      const text = typeof l.p === 'string' ? l.p : l.p[lang]; if(!text) continue;
      n++;
      const seen = (lang === 'en' ? md : mdAr)(text).replace(/<pre[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '');
      if(/\|\s*-{3}|(<br>|<p>)(<bdi dir="ltr">)?(- |\d+\. |\|)|\*\*/.test(seen)) bad.push(track + '/' + f + ' day ' + d.d + ' ' + lang + ': ' + (/.{0,30}(\|\s*-{3}|(<br>|<p>)(<bdi dir="ltr">)?(- |\d+\. |\|)|\*\*).{0,30}/.exec(seen) || [''])[0]);
    }
  }
}
assert.deepStrictEqual(bad, []);
console.log('text OK (' + n + ' lesson texts rendered)');
