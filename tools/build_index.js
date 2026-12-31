// Builds the data the site loads on demand:
//   assets/data/search-<part>.js — every searchable thing on the site: [kind, title, snippet, url], in one file per
//                                 journey plus «tools» (the other pages), so a search can show one part first
//   assets/data/deck.js         — the review cards (English words, n8n terms, Python terms, grammar rules) for FSRS
// Texts are {ar, en}: the data files keep them that way (tools/data.js).
// Run it after changing any content: node tools/build_index.js  (npm run build does it with the rest)
const fs = require('fs'), path = require('path'), vm = require('vm');
const arabic = require('./data');
const ROOT = path.resolve(__dirname, '..');
const AR = /[؀-ۿ]/;
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

function load(track){
  const win = {}; win.window = win;
  vm.runInNewContext(read('assets/js/' + (track === 'english' ? 'english-data.js' : 'n8n-data.js')), win);
  vm.runInNewContext(read('content/library/' + track + '.js'), win);
  const dict = {};
  const ctx = { I18N_ADD: d => Object.assign(dict, d) }; ctx.window = ctx;
  vm.runInNewContext(read('assets/js/common-en.js'), ctx);
  const terms = {}; const tw = { JOURNEY_TERMS: terms }; tw.window = tw;
  vm.runInNewContext(read('content/' + track + '/terms.js'), tw);
  const weeks = [];
  const wdir = path.join(ROOT, 'content', track, 'weeks');
  fs.readdirSync(wdir).filter(f => /^w\d\d\.js$/.test(f)).sort().forEach(f =>
    vm.runInNewContext(fs.readFileSync(path.join(wdir, f), 'utf8'), { JOURNEY: { week: w => weeks.push(w) } }));
  // the data files keep {ar, en} pairs: ids and links use the Arabic, the pairs give the English
  const D = arabic(track === 'english' ? win.EN_DATA : win.N8N_DATA, dict);
  return { D, dict, extra: terms[track] || [], weeks };
}
// {ar, en} for a string from the data: English from the dictionary (or the text itself when it has no Arabic)
function biOf(dict){
  return function(s){
    if(s == null) return '';
    if(typeof s === 'object' && 'ar' in s) return s;
    s = String(s);
    if(!AR.test(s)) return s;
    const v = dict[s.trim()];
    return v == null ? { ar: s, en: s } : { ar: s, en: v };
  };
}
const short = x => {
  const cut = s => { s = String(s || '').replace(/\s+/g, ' ').replace(/[`*]/g, '').trim(); return s.length > 150 ? s.slice(0, 150) + '…' : s; };
  return x && typeof x === 'object' ? { ar: cut(x.ar), en: cut(x.en) } : cut(x);
};
const q = s => encodeURIComponent(String(s).replace(/\s+/g, ' ').trim()).replace(/%20/g, '+');
// the title of a week or a day without its `code` marks: a search result is plain text
const noMarks = x => typeof x === 'string' ? x.replace(/`/g, '') : { ar: noMarks(x.ar || ''), en: noMarks(x.en || '') };
// a link that searches for the title in the page's language: {ar: url?q=عربي, en: url?q=English}
const link = (base, t) => { const s = base.indexOf('?') === -1 ? '?q=' : '&q='; return typeof t === 'object' ? { ar: base + s + q(t.ar), en: base + s + q(t.en) } : base + s + q(t); };

const PARTS = ['n8n', 'english', 'python', 'js', 'tools'];
const index = {}, deck = [];
PARTS.forEach(p => { index[p] = []; });
let part = 'n8n';   // the file the entries pushed now belong to
const push = (k, t, s, u) => index[part].push([k, t, short(s), u]);

// ---------------- n8n ----------------
{
  const { D, dict, extra, weeks } = load('n8n');
  const bi = biOf(dict);
  D.TERMS.forEach(v => {
    push('t', v.t, bi(v.m), 'n8n.html#terms?q=' + q(v.t));
    deck.push({ id: 'n:' + v.t.toLowerCase(), tr: 'n8n', t: v.t, m: bi(v.m), ex: v.ex || '', w: v.w || 0, c: bi(v.c) });
  });
  const seen = new Set(D.TERMS.map(v => v.t.toLowerCase()));
  extra.forEach(v => {
    if(seen.has(v.t.toLowerCase())) return;
    seen.add(v.t.toLowerCase());
    push('t', v.t, v.m, 'n8n.html#terms?q=' + q(v.t));
    deck.push({ id: 'n:' + v.t.toLowerCase(), tr: 'n8n', t: v.t, m: v.m, ex: v.ex || '', w: v.w || 0 });
  });
  const ref = [];   // the n8n quick reference: sheets on sheets.html
  vm.runInNewContext(read('content/sections/sheets-n8n.js'), { SECTIONS: { extend: (p, id, more) => ref.push(...more.items) } });
  ref.forEach(s => s.groups.forEach(g => g.rows.forEach(r => { const c = typeof r[0] === 'string' ? r[0] : r[0].ar; push('c', c, bi(r[1]), 'sheets.html#sheets?q=' + q(c)); })));
  D.ERRORS.forEach(e => { const t = bi(e.m); push('e', t, bi(e.a), link('errors.html#errors?f=n8n', t)); });
  D.EXAMPLES.forEach(x => { const t = bi(x.t); push('x', t, bi(x.use), link('n8n.html#examples', t)); });
  D.LIBRARY.forEach(b => { const t = bi(b.t); push('l', t, bi(b.why), link('library.html#library?f=n8n', t)); });
  weeks.forEach(w => {
    push('w', noMarks(w.title), w.goal, 'n8n.html#journey?w=' + w.n);
    w.days.forEach(d => push('d', noMarks(d.title), d.goal, 'n8n.html#journey?w=' + w.n + '&d=' + d.d));
  });
}
// ---------------- English ----------------
{
  part = 'english';
  const { D, dict, extra, weeks } = load('english');
  const bi = biOf(dict);
  const seen = new Set();
  D.VOCAB.forEach(v => {
    const k = v.term.toLowerCase();
    if(seen.has(k)) return;
    seen.add(k);
    push('v', v.term, bi(v.mean), 'english.html#terms?q=' + q(v.term));
    deck.push({ id: 'e:' + k, tr: 'english', t: v.term, m: bi(v.mean), ex: v.ex || '', c: bi(v.cat) });
  });
  extra.forEach(v => {
    const k = v.t.toLowerCase();
    if(seen.has(k)) return;
    seen.add(k);
    push('v', v.t, v.m, 'english.html#terms?q=' + q(v.t));
    deck.push({ id: 'e:' + k, tr: 'english', t: v.t, m: v.m, ex: v.ex || '', w: v.w || 0 });
  });
  D.GRAMMAR.forEach(g => {
    push('g', bi(g.h), bi(g.p), 'english.html#grammar?q=' + q(g.good));
    // `id` keeps a card's saved progress when its heading is reworded
    deck.push({ id: 'g:' + (g.id || g.h), tr: 'grammar', t: bi(g.h), m: bi(g.p), ex: '✗ ' + g.bad + '\n✓ ' + g.good, c: bi(g.c) });
  });
  D.PHRASES.forEach(p => push('p', p.p, bi(p.u), 'english.html#phrases?q=' + q(p.p)));
  D.ERRORS.forEach(e => { const t = bi(e.msg); push('e', t, bi(e.meaning), link('errors.html#errors?f=english', t)); });
  D.READINGS.forEach(r => { const t = bi(r.t); push('r', t, bi(r.cat), link('english.html#reading', t)); });
  D.LIBRARY.forEach(b => { const t = bi(b.t); push('l', t, bi(b.why), link('library.html#library?f=english', t)); });
  weeks.forEach(w => {
    push('w', noMarks(w.title), w.goal, 'english.html#journey?w=' + w.n);
    w.days.forEach(d => push('d', noMarks(d.title), d.goal, 'english.html#journey?w=' + w.n + '&d=' + d.d));
  });
}
// ---------------- Python and JavaScript (the words live in the weeks; the library is content/library/<track>.js) ----------------
[['python', 'PY_DATA', 'p:'], ['js', 'JS_DATA', 'j:']].forEach(([track, data, prefix]) => {
  part = track;
  const win = {}; win.window = win;
  vm.runInNewContext(read('content/library/' + track + '.js'), win);
  const terms = {}; const tw = { JOURNEY_TERMS: terms }; tw.window = tw;
  if (fs.existsSync(path.join(ROOT, 'content', track, 'terms.js'))) vm.runInNewContext(read('content/' + track + '/terms.js'), tw);
  (terms[track] || []).forEach(v => {
    push('t', v.t, v.m, track + '.html#terms?q=' + q(v.t));
    deck.push({ id: prefix + v.t.toLowerCase(), tr: track, t: v.t, m: v.m, ex: v.ex || '', w: v.w || 0 });
  });
  win[data].LIBRARY.forEach(b => push('l', b.t, b.why, link('library.html#library?f=' + track, b.t)));
  const wdir = path.join(ROOT, 'content', track, 'weeks');
  if (fs.existsSync(wdir)) fs.readdirSync(wdir).filter(f => /^w\d\d\.js$/.test(f)).sort().forEach(f =>
    vm.runInNewContext(fs.readFileSync(path.join(wdir, f), 'utf8'), { JOURNEY: { week: w => {
      push('w', noMarks(w.title), w.goal, track + '.html#journey?w=' + w.n);
      w.days.forEach(d => push('d', noMarks(d.title), d.goal, track + '.html#journey?w=' + w.n + '&d=' + d.d));
    } } }));
});
// ---------------- pages built from content/sections ----------------
{
  const secs = [];
  const more = [];
  const ctx = { SECTIONS: { add: s => secs.push(s), extend: (page, id, m) => more.push({ page, id, m }), type() {} } }; ctx.window = ctx;
  const dir = path.join(ROOT, 'content', 'sections');
  if(fs.existsSync(dir)) fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().forEach(f => vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx));
  for (const e of more) { const s = secs.find(x => x.page === e.page && x.id === e.id); if (s && e.m.items) s.items = (s.items || []).concat(e.m.items); }
  // workplace English: the key phrases of each module become review cards (the module title gives the context)
  const said = new Set();
  secs.filter(s => s.page === 'work' && s.items).forEach(s => s.items.forEach(m => (m.ph || []).forEach(p => {
    const k = p[0].toLowerCase();
    if(said.has(k)) return;
    said.add(k);
    deck.push({ id: 'wk:' + k, tr: 'english', t: p[0], m: { ar: p[1], en: s.id.toUpperCase() + ' · ' + m.t.en }, ex: '', c: { ar: 'إنجليزية العمل ' + s.id.toUpperCase(), en: 'Workplace English ' + s.id.toUpperCase() } });
  })));
  secs.forEach(s => {
    if(!s.kind || !s.items) return;
    // the Python and JavaScript reference sections belong to their journey's file
    part = s.page === 'python' || s.page === 'js' ? s.page : 'tools';
    s.items.forEach(it => {
      const t = it.t;
      const snip = it.body || it.task || it.sub || (it.code ? String(typeof it.code === 'object' ? it.code.en : it.code) : '');
      // many sheets share a title («Regex», «SQL»), so a sheet is linked by its id
      push(s.kind, t, snip, s.type === 'sheets' && s.page === 'sheets' ? 'sheets.html#sheets?s=' + it.id :
        link(s.view === 'errors' ? 'errors.html#errors?f=' + s.track : s.page + '.html#' + s.id, t));
    });
  });
}

const out = path.join(ROOT, 'assets', 'data');
fs.mkdirSync(out, { recursive: true });
const js = (name, v) => fs.writeFileSync(path.join(out, name),
  '// Generated by tools/build_index.js — do not edit.\n' + v + '\n');
PARTS.forEach(p => js('search-' + p + '.js', '(window.SITE_INDEX_PARTS = window.SITE_INDEX_PARTS || {}).' + p + ' = ' + JSON.stringify(index[p]) + ';'));
js('deck.js', 'window.SITE_DECK = ' + JSON.stringify(deck) + ';');
const all = PARTS.flatMap(p => index[p]);
const missing = all.filter(r => typeof r[1] === 'object' && r[1].ar === r[1].en && AR.test(r[1].ar)).length;
console.log('search index: ' + all.length + ' entries (' + PARTS.map(p => p + ' ' + Math.round(fs.statSync(path.join(out, 'search-' + p + '.js')).size / 1024) + ' KB').join(', ') + ')' +
  (missing ? ', ' + missing + ' titles without English' : '') + '; deck: ' + deck.length + ' cards (' + Math.round(fs.statSync(path.join(out, 'deck.js')).size / 1024) + ' KB)');
