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

// a date or a size after Arabic words keeps its order; after English words it needs nothing, and a link is not touched
assert.strictEqual(mdAr('اكتب 2026-04-03 هنا'), '<p>اكتب <bdi dir="ltr">2026-04-03</bdi> هنا</p>');
assert.strictEqual(mdAr('نقول 800×600'), '<p>نقول <bdi dir="ltr">800×600</bdi></p>');
assert.strictEqual(mdAr('مثال: it arrives on 2026-04-03.'), '<p>مثال: it arrives on 2026-04-03.</p>');
assert.strictEqual(mdAr('قل rose by **50 percent**.'), '<p>قل rose by <b>50 percent</b>.</p>');
assert.strictEqual(mdAr('[رابط](https://x.org/2026-04-03/a)'), '<p><a href="https://x.org/2026-04-03/a" target="_blank" rel="noopener">رابط</a></p>');
assert.strictEqual(md('on 2026-04-03'), '<p>on 2026-04-03</p>');

// a full English sentence after Arabic words keeps its full stop at its end; one word, a small-letter phrase or an all-English line gets nothing extra
assert.strictEqual(mdAr('ما حدث: I checked the logs. It was fine.'), '<p>ما حدث: <bdi dir="ltr">I checked the logs. It was fine.</bdi></p>');
assert.strictEqual(mdAr('قل: **Are you ready?** ثم انتظر.'), '<p>قل: <bdi dir="ltr"><b>Are you ready?</b></bdi> ثم انتظر.</p>');
assert.strictEqual(mdAr('مثال: Run `npm test` first. (مهم)'), '<p>مثال: <bdi dir="ltr">Run <code>npm test</code> first.</bdi> (مهم)</p>');
assert.strictEqual(mdAr('✗ Your welcome. ✓ You are welcome. تُكتب كل يوم'), '<p>✗ <bdi dir="ltr">Your welcome.</bdi> ✓ <bdi dir="ltr">You are welcome.</bdi> تُكتب كل يوم</p>');
assert.strictEqual(mdAr('أكمل: ___ a good tool, but ___ price is high. (its)'), '<p>أكمل: <bdi dir="ltr">___ a good tool, but ___ price is high.</bdi> (its)</p>');
assert.strictEqual(mdAr('أكمل: I am ___'), '<p>أكمل: <bdi dir="ltr">I am ___</bdi></p>');
assert.strictEqual(mdAr('✗ It slows all phones. → أقوى من الأصل'), '<p>✗ <bdi dir="ltr">It slows all phones.</bdi> → أقوى من الأصل</p>');
assert.strictEqual(mdAr('**ماذا أفعل؟** You can still pay by cash.'), '<p><b>ماذا أفعل؟</b> <bdi dir="ltr">You can still pay by cash.</bdi></p>');
assert.strictEqual(mdAr('**النهاية:** Send **one** message.'), '<p><b>النهاية:</b> <bdi dir="ltr">Send <b>one</b> message.</bdi></p>');
assert.strictEqual(mdAr('افتح: README. ثم اقرأ'), '<p>افتح: README. ثم اقرأ</p>');
assert.strictEqual(md('ok: It works well.'), '<p>ok: It works well.</p>');

// a question or an option in English only keeps its question mark, full stop and minus sign in place; one with Arabic words does not change
const ask = (s, page) => page.SITE.codeText(s, page.SITE.esc);
assert.strictEqual(ask('Could you ___ for me?', domAr.window), '<bdi dir="ltr">Could you ___ for me?</bdi>');
assert.strictEqual(ask('-5', domAr.window), '<bdi dir="ltr">-5</bdi>');
assert.strictEqual(ask('How ___ work? (كم)', domAr.window), '<bdi dir="ltr">How ___ work? (كم)</bdi>');
assert.strictEqual(ask('ما معنى hint?', domAr.window), 'ما معنى hint?');
assert.strictEqual(ask('Could you ___ for me?', dom.window), 'Could you ___ for me?');
assert.strictEqual(ask('ماذا يطبع هذا؟\n\n```\nprint(2 < 3)\n```', domAr.window), 'ماذا يطبع هذا؟<code class="q-code" dir="ltr">print(2 &lt; 3)</code>');
assert.ok(/SITE\.ltr\(s, plain\(s\)\)/.test(fs.readFileSync(path.join(ROOT, 'assets/js/journey.js'), 'utf8')), 'the journey page must give English text its direction');

// the lesson card uses this renderer
assert.ok(/class="lp md-body">' \+ taskHtml\(l\.p\)/.test(fs.readFileSync(path.join(ROOT, 'assets/js/journey.js'), 'utf8')), 'the lesson card must render its text with taskHtml');
assert.ok(/taskHtml\(day\.project\)/.test(fs.readFileSync(path.join(ROOT, 'assets/js/journey.js'), 'utf8')), 'the project must render its text with taskHtml');

// the short texts (questions, tasks, the usual mistakes) go through plain() of the journey page: bold text may hold code, and no star is left
const journey = fs.readFileSync(path.join(ROOT, 'assets/js/journey.js'), 'utf8');
const plain = vm.runInNewContext('var window = {}; ' + /function esc\(s\)\{.*\}/.exec(journey)[0] + /function plain\(s\)\{[\s\S]*?\n  \}/.exec(journey)[0] + ' plain;');
assert.strictEqual(plain('**save `a<b` first** and `2 ** 3 ** 4`'), '<b>save <code>a&lt;b</code> first</b> and <code>2 ** 3 ** 4</code>');
assert.strictEqual(plain(null), '');

// titles, goals, words and copy-ready names may hold `code` too: they go through fmt(), so no back-tick is left for the learner to read (found on 2026-12-31)
for(const x of ['o.weeks[n - 1]', 'M.outline.weeks[n - 1]', 'w.goal', 'day.title', 'day.goal', 'l.h', 'c.u', 'v.m']) assert.ok(journey.includes('fmt(L(' + x + '))') && !journey.includes('esc(L(' + x + '))'), 'the journey page must show ' + x + ' with fmt()');
const marks = s => /`[^`\n]+`/.test(s.replace(/<code>[\s\S]*?<\/code>/g, ''));

let n = 0; const bad = [];

for(const track of ['n8n', 'english', 'python', 'js']){
  const dir = path.join(ROOT, 'content', track, 'weeks');
  for(const f of fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort()){
    let wk; vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), { JOURNEY: { week: w => { wk = w; } } });
    for(const d of wk.days) for(const q of (d.quiz || []).concat(d.test || [])) for(const lang of ['ar', 'en']){
      const text = typeof q.q === 'string' ? q.q : q.q[lang];
      if(/(^|[\n>])```/.test(ask(text, lang === 'en' ? dom.window : domAr.window))) bad.push(track + '/' + f + ' day ' + d.d + ' ' + lang + ' question with bare ```: ' + text.slice(0, 40));
    }
    for(const x of [wk.title, wk.goal].concat(...wk.days.map(d => [d.title, d.goal].concat((d.learn || []).map(l => l.h), (d.code || []).map(c => c.u), (d.words || []).map(w => w.m))))) for(const lang of ['ar', 'en']){
      const text = x && (typeof x === 'string' ? x : x[lang]);
      if(text && marks(plain(text))) bad.push(track + '/' + f + ' ' + lang + ' title with back-ticks: ' + text.slice(0, 60));
    }
    for(const d of wk.days) for(const l of (d.learn || []).concat([d.project, d.solution].filter(Boolean).map(p => ({ p })))) for(const lang of ['ar', 'en']){
      const text = typeof l.p === 'string' ? l.p : l.p[lang]; if(!text) continue;
      n++;
      const seen = (lang === 'en' ? md : mdAr)(text).replace(/<pre[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g, '');
      if(/\|\s*-{3}|(<br>|<p>)(<bdi dir="ltr">)?(- |\d+\. |\|)|\*\*/.test(seen)) bad.push(track + '/' + f + ' day ' + d.d + ' ' + lang + ': ' + (/.{0,30}(\|\s*-{3}|(<br>|<p>)(<bdi dir="ltr">)?(- |\d+\. |\|)|\*\*).{0,30}/.exec(seen) || [''])[0]);
    }
  }
}
// the search results and the static pages of the weeks (build_index.js, build_pages.js) show the same titles
const found = {}; found.window = found;
for(const p of ['n8n', 'english', 'python', 'js']) vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/search-' + p + '.js'), 'utf8'), found);
for(const [p, list] of Object.entries(found.SITE_INDEX_PARTS)) for(const r of list) if((r[0] === 'w' || r[0] === 'd') && JSON.stringify(r[1]).includes('`')) bad.push('search ' + p + ': ' + JSON.stringify(r[1]).slice(0, 80));
for(const f of fs.readdirSync(path.join(ROOT, 'w'), { recursive: true }).filter(f => f.endsWith('.html'))){
  const h = fs.readFileSync(path.join(ROOT, 'w', f), 'utf8');
  if(marks((h.match(/<title>.*<\/title>|<meta property="og:title".*>|<h1>.*<\/h1>|<h2>.*<\/h2>|<li>.*<\/li>/g) || []).join('\n'))) bad.push('w/' + f + ': a title with back-ticks');
}
assert.deepStrictEqual(bad, []);
console.log('text OK (' + n + ' lesson and project texts rendered)');
