// Renders the pages built from sections (review, lab, speak, prompts, sheets) and the search in Arabic
// and English with jsdom, loading the site's own files (anything remote is skipped), then exercises
// each page's main interactions. Reports script errors and Arabic left on the English pages.
// usage: node tools/smoke_pages.js
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole, requestInterceptor } = require('jsdom');
const ROOT = path.resolve(__dirname, '..');
const AR = /[؀-ۿ]/;

const BASE = 'https://site.test/';
// the site's own files come from disk; anything else (fonts, CDNs, accounts) gets an empty answer
const local = requestInterceptor(request => {
  const u = new URL(request.url);
  if(u.origin + '/' !== BASE) return new Response('', { status: 200 });
  const f = path.join(ROOT, decodeURIComponent(u.pathname));
  if(!fs.existsSync(f)) return new Response('not found', { status: 404 });
  const type = f.endsWith('.js') ? 'application/javascript' : f.endsWith('.css') ? 'text/css' : 'application/octet-stream';
  return new Response(fs.readFileSync(f), { headers: { 'Content-Type': type } });
});
function open(file, lang, before){
  const errors = [];
  const vc = new VirtualConsole();
  vc.on('jsdomError', e => errors.push(e.message));
  const dom = new JSDOM(require('./dicts')(fs.readFileSync(path.join(ROOT, file.split('#')[0]), 'utf8'), lang), {
    url: BASE + file, runScripts: 'dangerously', resources: { interceptors: [local] }, pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w){
      w.localStorage.setItem('site_lang', lang);
      w.IntersectionObserver = class { observe(){} };
      w.HTMLElement.prototype.scrollIntoView = function(){};
      w.HTMLDialogElement.prototype.showModal = function(){ this.setAttribute('open', ''); };
      w.HTMLDialogElement.prototype.close = function(){ this.removeAttribute('open'); };
      w.print = function(){};
      w.addEventListener('error', e => errors.push(e.message));
      if(before) before(w);
    }
  });
  return Promise.resolve(dom).then(dom => new Promise(r => dom.window.addEventListener('load', () => setTimeout(() => { const w = dom.window; if(w.SITE && w.SITE.opened) w.document.querySelectorAll('section[id]').forEach(sec => w.SITE.opened(sec.id)); setTimeout(() => r({ dom, w, doc: w.document, errors }), 30); }, 50))));
}
const wait = ms => new Promise(r => setTimeout(r, ms));
let failed = false;
function check(ok, what){ if(!ok){ failed = true; console.log('  FAIL:', what); } }
function arabicLeft(doc, w, skip){
  const left = new Set(), walker = doc.createTreeWalker(doc.body, w.NodeFilter.SHOW_TEXT);
  let t;
  while((t = walker.nextNode())) if(AR.test(t.nodeValue) && !t.parentElement.closest('script,[data-lang-toggle],pre,code' + (skip ? ',' + skip : ''))) left.add(t.nodeValue.trim().slice(0, 70));
  return [...left];
}
const pages = JSON.parse(JSON.stringify((() => { const c = {}; c.window = c; require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'content/pages.js'), 'utf8'), c); return c.SITE_PAGES; })()));

// page-specific checks, run once per language
const checks = {
  async review({ doc, w }, where){
    await wait(100);
    check(!doc.querySelector('#today [data-show]') && doc.querySelector('#today a[href="index.html"]'), where + ': no cards before a journey is started');
    w.localStorage.setItem('journey_n8n_v1', JSON.stringify({ done: { pw01d1_0: true }, answers: { qw01d1_0: 0 }, tests: {} }));
    { const fresh = await open('review.html', where.endsWith('ar') ? 'ar' : 'en', x => x.localStorage.setItem('journey_n8n_v1', w.localStorage.getItem('journey_n8n_v1')));
      await wait(200);
      check(fresh.doc.querySelector('#today [data-show]') && fresh.doc.querySelector('#today [data-deck="n8n"]').getAttribute('aria-pressed') === 'true' && fresh.doc.querySelector('#today [data-deck="python"]').getAttribute('aria-pressed') === 'false', where + ': cards and decks follow the studied weeks');
      const sus = fresh.doc.querySelector('#today [data-sus="known"]');
      check(sus, where + ': a card can be set aside');
      if(sus){ sus.click(); check(fresh.w.SITE.items('srs').some(i => i.sus === 'known') && fresh.doc.querySelector('#today [data-undo]'), where + ': set aside, with undo'); fresh.doc.querySelector('#today [data-undo]').click(); check(!fresh.w.SITE.items('srs').some(i => i.sus), where + ': undo brings it back'); }
      fresh.w.close(); }
    // rebuild the queue of this page with the studied week
    { const sel = doc.querySelector('#today [data-perday]'); sel.dispatchEvent(new w.Event('change', { bubbles: true })); }
    // a full storage must warn once, offer a backup, and tell listeners
    let events = 0;
    doc.addEventListener('site:storage-error', () => events++);
    const real = w.Storage.prototype.setItem;
    w.Storage.prototype.setItem = function(){ throw new w.DOMException('full', 'QuotaExceededError'); };
    check(w.SITE.write('site_probe', 'x') === false, where + ': a failed write returns false');
    w.SITE.write('site_probe', 'y');
    w.Storage.prototype.setItem = real;
    check(events === 2 && doc.querySelectorAll('#storageWarn').length === 1 && doc.querySelector('#storageWarn [data-bk]'), where + ': one warning with a backup button');
    if(doc.getElementById('storageWarn')) doc.getElementById('storageWarn').remove();
    check(doc.querySelectorAll('main#page > section').length === 4, where + ': 4 sections');
    const show = doc.querySelector('#today [data-show]');
    check(show, where + ': a review card with «show answer»');
    if(!show) return;
    show.click();
    const rates = doc.querySelectorAll('#today [data-rate]');
    check(rates.length === 4, where + ': 4 rating buttons');
    rates[2].click();
    check(Object.keys(JSON.parse(w.localStorage.getItem('site_srs') || '{}')).length === 1, where + ': a rating is saved in the srs store');
    // a mistake answered right twice leaves the notebook
    w.SITE.mistake('n8n', 'n8n:w01d1q0', { q: { ar: 'س', en: 'Q' }, o: [{ ar: 'أ', en: 'A' }, { ar: 'ب', en: 'B' }], a: 1, why: { ar: 'لأن', en: 'Because' } }, 0, { ar: 'الأسبوع 1', en: 'Week 1' });
    doc.querySelector('#mistakes [data-tab="all"]').click();
    for(let i = 0; i < 2; i++){
      const opt = doc.querySelector('#mistakes .q-opt[data-o="1"]');
      check(opt, where + ': the mistake is asked (' + (i + 1) + ')');
      if(!opt) return;
      opt.click();
      const nx = doc.querySelector('#mistakes [data-next]'); if(nx) nx.click();
    }
    check(w.SITE.items('mistakes').length === 1 && w.SITE.items('mistakes')[0].ok === 1, where + ': two right answers on one day keep the mistake');
    { const m = w.SITE.get('mistakes'); delete m['n8n:w01d1q0'].okDay; m['n8n:w01d1q0'].at = Date.parse('2026-01-01T12:00:00Z'); w.SITE.put('mistakes', m); }
    doc.querySelector('#mistakes [data-tab="all"]').click();
    doc.querySelector('#mistakes .q-opt[data-o="1"]').click();
    check(w.SITE.items('mistakes').length === 0, where + ': a right answer on another day clears it');
    check(doc.querySelector('#stats svg.heat') && doc.querySelectorAll('#stats svg.bars').length === 4, where + ': heatmap and a score chart per journey');
    check(doc.querySelector('#backup [data-export]'), where + ': backup button');
  },
  async lab({ doc }, where){
    check(doc.querySelectorAll('main#page > section').length >= 5, where + ': lab sections');
    const sample = doc.querySelector('#workflow [data-sample]');
    check(sample, where + ': workflow samples');
    if(sample){ sample.click(); await wait(20); }
    check(doc.querySelectorAll('#workflow svg .wf-node').length >= 2, where + ': a sample workflow is drawn');
    check(doc.querySelector('#workflow .wf-lint li'), where + ': the checker lists findings');
    check(doc.querySelector('#js [data-run]'), where + ': JavaScript playground');
  },
  async speak({ doc }, where){
    check(doc.querySelectorAll('main#page > section').length >= 5, where + ': speak sections');
    check(doc.querySelectorAll('#sounds .cat-tab').length === 5 && doc.querySelector('#sounds .sp-sent'), where + ': the hard-sounds practice');
    // the microphone: a privacy notice first, only once
    { let started = 0;
      const mic = await open('speak.html', where.endsWith('ar') ? 'ar' : 'en', w => { w.SpeechRecognition = function(){ this.start = () => { started++; }; this.stop = () => {}; }; });
      mic.doc.querySelector('#pronounce [data-rec]').click();
      check(started === 0 && mic.doc.querySelector('#micDlg [data-micok]'), where + ': privacy notice before the first microphone use');
      mic.doc.querySelector('#micDlg [data-micok]').click();
      check(started === 1 && mic.w.localStorage.getItem('site_mic_ok') === '1', where + ': agreeing starts listening');
      mic.doc.querySelector('#sounds [data-rec]').click();
      check(started === 2, where + ': the notice is shown once');
      mic.w.close(); }
    check(doc.querySelector('#dictation [data-check]'), where + ': dictation check button');
    const inp = doc.querySelector('#dictation textarea');
    if(inp){ inp.value = 'hello'; doc.querySelector('#dictation [data-check]').click(); check(doc.querySelector('#dictation .diff'), where + ': dictation shows a diff'); }
    check(doc.querySelectorAll('#situations details.lesson').length >= 8, where + ': work situations');
  },
  async work({ doc, w }, where){
    const X = w.SECTIONS, levels = { a2: 27, b1: 24 }, ids = new Set();
    // the achievements page keeps its own module counts (it does not load the modules)
    const ach = fs.readFileSync(path.join(ROOT, 'assets/js/achieve.js'), 'utf8');
    for(const [lv, n] of Object.entries(levels)) check(new RegExp("id: '" + lv + "', n: " + n + '\\b').test(ach), where + ': achieve.js counts ' + n + ' ' + lv + ' modules');
    for(const [lv, n] of Object.entries(levels)){
      const mods = (X.all('work').find(s => s.id === lv) || {}).items || [];
      check(mods.length === n, where + ': ' + n + ' ' + lv + ' modules (' + mods.length + ')');
      mods.forEach(m => {
        check(!ids.has(m.id), where + ': unique module id ' + m.id); ids.add(m.id);
        check(m.t && m.t.ar && m.t.en && m.body && m.body.ar && m.body.en, where + ': ' + m.id + ' title and goal in both languages');
        check(m.d.length >= 5 && m.d.every(l => l.length === 3 && l.every(Boolean)), where + ': ' + m.id + ' dialogue lines');
        check(m.ph.length >= 4 && m.ph.every(p => p.length === 2 && p[0] && p[1]), where + ': ' + m.id + ' phrases');
        check(m.q.length === 5 && m.q.every(r => r[0] === 'f' ? r.length === 6 && /_{3}/.test(r[1]) && r[3].indexOf(r[2]) === -1 && r[4] && r[5]
          : r[0] === 'm' && r.length === 7 && r[1] && r[2] && r[4] >= 0 && r[4] < r[3].length && new Set(r[3]).size === r[3].length && r[5] && r[6]), where + ': ' + m.id + ' questions');
      });
    }
    // open the first module: the dialogue is drawn, answering everything right marks it done
    const det = doc.querySelector('#a2 details.wk-mod');
    check(det, where + ': the A2 modules are listed');
    if(!det) return;
    det.open = true; det.dispatchEvent(new w.Event('toggle'));
    check(det.querySelectorAll('.wk-dialogue li').length === 7, where + ': the first dialogue is drawn');
    check(det.querySelectorAll('.wk-dialogue li.wk-a .wk-av').length && det.querySelectorAll('.wk-dialogue li.wk-b .wk-av').length, where + ': the dialogue is a chat with two sides');
    const qs = X.workQuestions(X.all('work').find(s => s.id === 'a2').items[0]);
    qs.forEach((q, k) => { const b = det.querySelector('.q-opt[data-k="' + k + '"][data-o="' + q.a + '"]'); check(b, where + ': answer ' + k); if(b) b.click(); });
    check(det.querySelector('.wk-result.ok'), where + ': 5 of 5 passes the module');
    check(w.SITE.get('done')['a2:greet'] && w.SITE.get('done')['a2:greet'].s === 5, where + ': the module is saved as done');
    // a wrong answer goes to the mistakes notebook
    det.querySelector('[data-retry]').click();
    det.querySelector('.q-opt[data-k="0"][data-o="1"]').click();
    check(w.SITE.items('mistakes').some(m => m.id === 'work-greet-q1'), where + ': a wrong answer lands in the mistakes notebook');
    // the exam draws 20 questions from the level
    doc.querySelector('#exams [data-start="b1"]').click();
    check(doc.querySelectorAll('#exams .wk-run .q-card').length === 20, where + ': the B1 exam has 20 questions');
  },
  async prompts({ doc, w }, where){
    const cards = doc.querySelectorAll('#library .md-card');
    const all = Number(doc.querySelector('#library .lib-count').textContent.match(/[0-9]+/g).pop());
    check(cards.length === 24 && all >= 150, where + ': prompt library (' + cards.length + ' of ' + all + ')');
    const v = doc.querySelector('#library [data-var]');
    check(v, where + ': a prompt with variables');
    if(v){
      v.value = 'ZZTEST'; v.dispatchEvent(new w.Event('input', { bubbles: true }));
      check(v.closest('.md-card').querySelector('.md-code').textContent.indexOf('ZZTEST') !== -1, where + ': typing fills the prompt');
    }
    const search = doc.querySelector('#library input[type="search"]');
    search.value = 'zzzz-nothing'; search.dispatchEvent(new w.Event('input', { bubbles: true }));
    check(doc.querySelectorAll('#library .md-card').length === 0, where + ': search filters the cards');
    check(doc.querySelectorAll('#course details.lesson').length >= 8, where + ': prompt course lessons');
    const add = doc.querySelector('#mine [data-new]');
    check(add, where + ': «new prompt» button');
    if(add){
      add.click();
      doc.querySelector('#mine [name="t"]').value = 'My test';
      doc.querySelector('#mine [name="text"]').value = 'Hello {{name}}';
      doc.querySelector('#mine form').dispatchEvent(new w.Event('submit', { cancelable: true, bubbles: true }));
      check(w.SITE.items('prompts').length === 1, where + ': a saved prompt');
      check(doc.querySelector('#mine [data-var="name"]'), where + ': own prompt variables become a form');
    }
  },
  async tips({ doc, w }, where){
    check(doc.querySelectorAll('main#page > section').length === 4, where + ': 4 sections');
    const total = n => Number(((doc.querySelector(n + ' .lib-count') || {}).textContent || '').match(/[0-9]+/g).pop());
    const cards = total('#tips');
    check(cards >= 300, where + ': tip cards (' + cards + ')');
    // a page of 24 cards, and «show more» adds the next 24
    check(doc.querySelectorAll('#tips .md-card').length === 24, where + ': 24 cards drawn at first');
    const more = doc.querySelector('#tips [data-more]');
    check(more, where + ': show more button');
    if(more){ more.click(); check(doc.querySelectorAll('#tips .md-card').length === 48, where + ': show more adds 24'); }
    check(doc.querySelectorAll('#tips .cat-tab').length >= 17, where + ': category tabs');
    const inp = doc.querySelector('#tips input[type=search]');
    if(inp){ inp.value = 'BitLocker'; inp.dispatchEvent(new w.Event('input', { bubbles: true })); }
    const found = doc.querySelectorAll('#tips .md-card').length;
    check(found > 0 && found < cards, where + ': search narrows the tips (' + found + ')');
    check(doc.querySelectorAll('#lists details.lesson').length >= 8, where + ': checklists');
    check(doc.querySelectorAll('#keys .sheet').length >= 6, where + ': shortcut sheets');
    check(total('#terms') >= 150, where + ': glossary terms');
  },
  async modules({ doc, w }, where){
    ['regex', 'sql', 'docker', 'git', 'craft', 'algo', 'machine', 'linux', 'powershell', 'network', 'access', 'defense', 'dbinside', 'bi', 'system', 'cloud', 'codeagents', 'agentops', 'ml', 'iot', 'product', 'freelance'].forEach(id => {
      const s = doc.getElementById(id);
      if(!s) return check(false, where + ': module ' + id);
      s.querySelector('h2').click();   // drawn on first opening
      check(s.querySelectorAll('.md-card').length >= 8, where + ': ' + id + ' cards');
      check(s.querySelectorAll('details.ans').length >= 3, where + ': ' + id + ' answers are folded');
      const option = s.querySelector('.wk-quiz button[data-o]');
      if(option){ option.click(); check(s.querySelectorAll('.wk-quiz .q-why').length === 1, where + ': ' + id + ' quiz answers a click'); }
      else check(['regex', 'sql', 'docker', 'git', 'freelance'].includes(id), where + ': ' + id + ' has a quiz');
      check(!s.querySelector('.wk-quiz .q-opt[dir]'), where + ': ' + id + ' quiz options read in the direction of the page');   // an Arabic option may start with code
      check(s.querySelector('.md-links a[href*="#journey?w="]') && s.querySelector('.md-links a[href^="https://"]'), where + ': ' + id + ' week and doc links');
    });
    // code and bold marks are drawn, never shown as typed: titles and quiz options too
    const walker = doc.createTreeWalker(doc.getElementById('page'), w.NodeFilter.SHOW_TEXT), raw = new Set();
    while(walker.nextNode()){ const t = walker.currentNode; if(/`|\*\*/.test(t.nodeValue) && !t.parentElement.closest('pre,code')) raw.add(t.nodeValue.trim().slice(0, 60)); }
    check(!raw.size, where + ': raw ` or ** in the text (' + raw.size + '): ' + [...raw].slice(0, 6).join(' / '));
  },
  async sheets({ doc }, where){
    const n = doc.querySelectorAll('#sheets .sheet').length;
    check(n >= 8, where + ': sheets (' + n + ')');
    check(doc.querySelectorAll('#sheets .sheet.on').length === 1, where + ': one sheet shown');
    doc.querySelector('#sheets [data-print]').click();
  },
  async errors({ doc, w }, where){
    const cards = () => [...doc.querySelectorAll('#errors .err-card')];
    const total = cards().length;
    const press = t => doc.querySelector('#errors [data-track-filter="' + t + '"]').click();
    let sum = 0;
    for(const t of ['n8n', 'python', 'js', 'english']){ press(t); const n = cards().length; sum += n; check(n >= 10, where + ': ' + t + ' errors are listed (' + n + ')'); }
    check(sum === total, where + ': the four tracks make the whole list (' + sum + '/' + total + ')');
    press('all');
    const box = doc.querySelector('#errors input[type=search]');
    const find = v => { box.value = v; box.dispatchEvent(new w.Event('input', { bubbles: true })); return cards().length; };
    const found = find('NameError');
    check(found >= 1 && found < total, where + ': search narrows the errors (' + found + ')');
    check(find('zzzz-nothing') === 0, where + ': search with no match is empty');
    find('');
    // a starred error keeps the store key it had on its track page
    press('python');
    cards()[0].querySelector('[data-fav]').click();
    const key = Object.keys(w.SITE.get('fav'))[0];
    check(/^errors:/.test(key), where + ': a star is kept as errors:<id> (' + key + ')');
    press('all'); doc.querySelector('#errors [data-starred]').click();
    check(cards().length === 1, where + ': favourites filter');
  },
  async library({ doc, w }, where){
    const box = doc.querySelector('#library');
    const press = t => box.querySelector('[data-track-filter="' + t + '"]').click();
    const nums = () => box.querySelector('.lib-count').textContent.match(/[0-9]+/g).map(Number);   // shown, read, of
    const set = (id, v) => { const el = box.querySelector('select[data-f="' + id + '"]'); el.value = v; el.dispatchEvent(new w.Event('change', { bubbles: true })); };
    const total = nums()[2];
    let sum = 0;
    for(const t of ['n8n', 'python', 'js', 'english']){
      press(t);
      const all = nums()[0]; sum += all;
      check(all > 100, where + ': the ' + t + ' library is listed (' + all + ')');
      check(box.querySelectorAll('.cat-tabs [data-cat]').length > 3, where + ': ' + t + ' categories');
      set('lvl', 'a'); check(nums()[0] > 0 && nums()[0] < all, where + ': ' + t + ' level filter'); set('lvl', '');
      set('status', 'done'); check(nums()[0] === 0, where + ': ' + t + ' nothing read yet'); set('status', '');
      if(t !== 'english'){ set('lang', 'ar'); check(nums()[0] > 0 && nums()[0] < all, where + ': ' + t + ' language filter (' + nums()[0] + ')'); set('lang', ''); }
      check(nums()[0] === all, where + ': ' + t + ' filters reset');
    }
    check(sum === total, where + ': the four libraries make the whole list (' + sum + '/' + total + ')');
    press('all');
    check(box.querySelectorAll('.lib-card').length === 48 && box.querySelector('[data-more]'), where + ': a long list shows 48 cards and «show more»');
    box.querySelector('[data-more]').click();
    check(box.querySelectorAll('.lib-card').length === 96, where + ': show more');
  },
  async progress({ doc, w }, where){
    check(doc.querySelectorAll('#summary .ach-track').length === 5, where + ': a card per journey and one for workplace English');
    check(/لا توجد إنجازات|Nothing here yet/.test(doc.querySelector('#certs').textContent), where + ': no certificates at first');
    // week 1 and the month-1 exam passed → one certificate, with the name typed above
    const t = Date.UTC(2026, 9, 1);
    w.localStorage.setItem('journey_n8n_v1', JSON.stringify({ done: { pw01d1_0: true }, answers: {}, tests: { 'w01-test': [{ score: 9, total: 10, at: t }], 'm1-exam': [{ score: 4, total: 10, at: t }, { score: 16, total: 20, at: t + 1 }] }, updatedAt: t }));
    const name = doc.getElementById('achName');
    name.value = 'Test Learner'; name.dispatchEvent(new w.Event('change', { bubbles: true }));
    w.SITE.emit('site:store', {});
    check(doc.querySelectorAll('#certs .cert').length === 1, where + ': one monthly certificate');
    check(doc.querySelector('#certs .cert-who').textContent === 'Test Learner', where + ': the certificate carries the name');
    check(/80%/.test(doc.querySelector('#certs .cert').textContent), where + ': the best passing score');
    check(/1/.test(doc.querySelector('#summary .ach-track').textContent), where + ': weeks passed counted');
    doc.querySelector('#certs [data-certprint]').click();
    // months 3 and 6 are exit points with a suggested project; the other months are not
    check(!doc.querySelector('#certs .cert-exit'), where + ': no exit point after month 1');
    { const keep = w.localStorage.getItem('journey_n8n_v1'), p = JSON.parse(keep);
      p.tests['m3-exam'] = [{ score: 18, total: 20, at: t + 2 }]; p.tests['m6-exam'] = [{ score: 18, total: 20, at: t + 3 }];
      w.localStorage.setItem('journey_n8n_v1', JSON.stringify(p)); w.SITE.emit('site:store', {});
      check(doc.querySelectorAll('#certs .cert-exit').length === 2, where + ': exit points after month 3 and month 6');
      check([...doc.querySelectorAll('#certs .cert')].every(c => c.querySelector('.cert-disclaimer') && !/\b[ABC][12]\b/.test(c.textContent)), where + ': the exit badges keep the disclaimer');
      w.localStorage.setItem('journey_n8n_v1', keep); w.SITE.emit('site:store', {}); }
    // workplace English: two A2 modules and the A2 exam → counted, and a certificate of its own
    w.SITE.setItem('done', 'a2:greet', { s: 5, n: 5 }); w.SITE.setItem('done', 'a2:standup', { s: 4, n: 5 });
    w.SITE.setItem('done', 'work-exam:a2', { s: 18, n: 20, day: '2026-10-26' });
    check(/2 (من|of) 27/.test(doc.querySelectorAll('#summary .ach-track')[4].textContent), where + ': workplace English modules counted');
    const certs = [...doc.querySelectorAll('#certs .cert')];
    check(certs.length === 2 && /إنجليزية العمل|Workplace English/.test(certs[1].textContent), where + ': a workplace English badge');
    check(certs.every(c => c.querySelector('.cert-disclaimer') && !/\b[ABC][12]\b/.test(c.textContent)), where + ': every badge says it is not accredited and names no CEFR level');
  }
};

// every part of the search index, as the page merges them
function searchIndex(){
  const win = {}; win.window = win;
  ['n8n', 'english', 'python', 'js', 'tools'].forEach(p => require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/search-' + p + '.js'), 'utf8'), win));
  return { SITE_INDEX: Object.values(win.SITE_INDEX_PARTS).flat() };
}

(async () => {
  for(const p of pages.filter(p => fs.existsSync(path.join(ROOT, 'content/sections', p.id + '.js')))){
    for(const lang of ['ar', 'en']){
      const where = p.href + ' ' + lang;
      const ctx = await open(p.href, lang);
      const { doc, w, errors } = ctx;
      console.log(where, JSON.stringify({ title: doc.title, sections: doc.querySelectorAll('main#page > section').length, errors: errors.length }));
      if(checks[p.id]) await checks[p.id](ctx, where);
      await wait(30);
      if(errors.length){ failed = true; console.log('  ERRORS:', errors.slice(0, 5)); }
      if(lang === 'en'){
        // .tex and .passage hold sample text that is Arabic on purpose (as in smoke_test.js, journey pages only)
        const left = arabicLeft(doc, w, p.id === 'n8n' || p.id === 'english' ? '.mine-user,.tex,.passage' : '.mine-user'); if(left.length){ failed = true; console.log('  Arabic left in EN:', left.slice(0, 12)); } }
      w.close();
    }
  }
  // the English journey states its starting level and asks for an outside test
  for(const lang of ['ar', 'en']){
    const { doc, w } = await open('english.html', lang);
    const p = doc.querySelector('#journey .eng-start');
    check(p && /A2/.test(p.textContent) && p.querySelector('a[href="https://www.efset.org/"]'), 'english.html ' + lang + ': A2 start and an external test');
    w.close();
  }
  // site search: index loads, Arabic and English queries find things, results link somewhere
  {
    const { doc, w, errors } = await open('index.html', 'ar');
    w.SITE.openSearch();
    await w.SITE.loadSearch();
    check(!doc.querySelector('#siteRes .search-more'), 'search: every part loaded');
    const inp = doc.getElementById('siteQ');
    for(const [q, want] of [['webhook', 'n8n.html'], ['متغير', ''], ['past simple', 'english.html'], ['docker', ''], ['برومبت', '']]){
      inp.value = q; inp.dispatchEvent(new w.Event('input'));
      const res = doc.querySelectorAll('#siteRes [data-u]');
      check(res.length > 0, 'search «' + q + '» finds results');
      if(want && res.length) check([...res].some(li => li.getAttribute('data-u').startsWith(want)), 'search «' + q + '» links to ' + want);
    }
    const groupIds = [...doc.querySelectorAll('.topbar .more-menu')].map(d => d.getAttribute('data-group'));
    check(groupIds.join() === 'journeys,practise,reference,mine', 'the top menu is split into four groups');
    pages.filter(p => ['journeys', 'practise', 'reference', 'mine'].includes(p.group)).forEach(p =>
      check(doc.querySelector('.topbar .more-menu a[href="' + p.href + '"]'), 'the top menu links to ' + p.href));
    pages.filter(p => p.group).forEach(p => check(doc.querySelector('.site-foot .foot-group a[data-page="' + p.href + '"]'), 'the footer links to ' + p.href));
    check(doc.querySelector('.topbar .nav-toggle') && doc.querySelector('.topbar .search-mini'), 'phone menu button and search button');
    const sm = doc.querySelector('.topbar .set-menu');
    check(sm && sm.querySelector('[data-font="+"]') && sm.querySelector('[data-font="-"]') && sm.querySelector('[data-theme-toggle]') && sm.querySelector('.net-chip'), 'one settings menu with text size, light/dark and data used');
    check(!doc.querySelector('.site-foot .net-chip') && !doc.querySelector('.more-list [data-tool]'), 'the data meter is only in the settings menu');
    if(sm){ sm.open = true; sm.querySelector('[data-font="+"]').dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); check(!sm.open && doc.activeElement === sm.querySelector('summary'), 'Esc closes the settings menu and returns focus to it'); }
    // the ☀️/🌙 button: a choice that differs from the system is stored, choosing the system again forgets it
    const th = doc.querySelector('[data-theme-toggle]');
    check(th, 'the light/dark button');
    if(th){ th.click(); check(['dark', 'light'].includes(doc.documentElement.getAttribute('data-theme')) && w.localStorage.getItem('site_theme'), 'the colour scheme choice is kept'); th.click(); check(!doc.documentElement.hasAttribute('data-theme') && !w.localStorage.getItem('site_theme'), 'back to following the system'); }
    check(doc.querySelectorAll('.tracks-home [data-track] .chips span').length === 12, 'four journey cards with three chips each');
    check([...doc.querySelectorAll('#homePath .path-steps a')].map(a => a.getAttribute('href')).join() === 'n8n.html,python.html,js.html' && doc.querySelector('#homePath .path-along a[href="english.html"]'), 'home: the suggested path, with English alongside');
    // home: a new visitor gets the journey quiz; its answers pick a journey and a pace
    w.SITE.closeDialog(doc.querySelector('.search-dlg'));
    const qb = doc.querySelector('#homeNow [data-quiz]');
    check(qb, 'home: the journey quiz for a new visitor');
    if(qb){
      qb.click();
      for(const a of ['python', '0', '0', 'light']){ const b = doc.querySelector('#quizDlg [data-qa="' + a + '"]'); check(b, 'quiz answer ' + a); if(b) b.click(); }
      const go = doc.querySelector('#quizDlg [data-qgo]');
      check(go && go.getAttribute('href') === 'python.html#journey', 'quiz suggests the Python journey');
      check(w.SITE.plan.pace() === 'light', 'quiz sets the pace');
      check(/37/.test(doc.querySelector('#quizDlg .quiz-res').textContent), 'quiz says how many months the plan takes at that pace');
      check(doc.querySelectorAll('#quizDlg .quiz-tips li').length >= 3, 'quiz tips for a beginner with weak English');
    }
    w.close();
  }
  // home: someone who started gets «continue where you stopped» to the right week and day
  {
    const { doc, w, errors } = await open('index.html', 'ar', w => w.localStorage.setItem('journey_js_v1', JSON.stringify({ done: { pw03d2_0: true }, answers: {}, tests: { 'w01-test': [{ score: 10, total: 10, at: 1 }], 'w02-test': [{ score: 8, total: 10, at: 2 }] }, updatedAt: 5 })));
    const r = doc.querySelector('#homeNow .resume-card.main');
    check(r && r.getAttribute('href') === 'js.html#journey?w=3&d=2', 'home: continue links to week 3 day 2 (' + (r && r.getAttribute('href')) + ')');
    check(doc.querySelector('#homeNow .goal-box [data-pace]'), 'home: the daily goal with the pace');
    check([...doc.querySelectorAll('#homeNow [data-pace] option')].every(o => /(?:^|\D)(?:(?:[3-9]|10) أشهر|(?:1[1-9]|[2-9][0-9]) شهراً)/.test(o.textContent)), 'home: every pace says its months');
    if(errors.length){ failed = true; console.log('  ERRORS (index):', errors.slice(0, 5)); }
    w.close();
  }
  // the old «languages and skills» sections are gone: links to the other journeys, and the stored ticks stay
  for(const [page, key, others] of [['n8n', 'n8n_plan_v2', ['python', 'js', 'english']], ['english', 'eng_plan_v1', ['n8n', 'python', 'js']]]){
    const { doc, w, errors } = await open(page + '.html', 'ar', w => w.localStorage.setItem(key, JSON.stringify({ skills: { s_x_0: true } })));
    const links = [...doc.querySelectorAll('#tracks a.journey-link')].map(a => a.getAttribute('href'));
    check(links.join() === others.map(x => x + '.html').join() && !doc.querySelector('#tracks [data-skill]'), page + ': links to the other journeys instead of the skills list (' + links + ')');
    check(doc.querySelector('a[data-journeys-link]') && doc.querySelector('a[data-journeys-link]').textContent.trim(), page + ': the section link has a label');
    check(JSON.parse(w.localStorage.getItem(key)).skills.s_x_0 === true, page + ': stored skill ticks are kept');
    if(errors.length){ failed = true; console.log('  ERRORS (' + page + '):', errors.slice(0, 5)); }
    w.close();
  }
  // the card button on the track pages adds the card to the spaced review, and the review shows it
  for(const [page, mode, prefix] of [['n8n', 2, 'n:'], ['english', 2, 'e:']]){
    const { doc, w, errors } = await open(page + '.html', 'ar');
    doc.querySelectorAll('#modeRow button')[mode].click();
    check(doc.getElementById('flashNext').textContent === 'التالي' && doc.getElementById('termsDesc').textContent.includes('مراجعتي') && !/لسه|هيتشال/.test(doc.getElementById('terms').querySelector('.section-desc').textContent), page + ': no text about the removed «known» pile');
    const term = doc.querySelector('#flashCard .f-term').textContent.toLowerCase();
    doc.getElementById('flashKnow').click();
    const got = w.SITE.get('srs')[prefix + term];
    check(got && got.add === 1 && new Date(got.c.due).getTime() <= Date.now(), page + ': the card button adds «' + term + '» to the review, due now');
    check(w.SITE.addCard(prefix + term) === false, page + ': adding it again says it is there already');
    const stored = JSON.stringify(w.SITE.get('srs'));
    if(errors.length){ failed = true; console.log('  ERRORS (' + page + '):', errors.slice(0, 5)); }
    w.close();
    const r = await open('review.html', 'ar', w2 => w2.localStorage.setItem('site_srs', stored));
    await wait(600);
    const front = r.doc.querySelector('#today .srs-front');
    check(front && front.textContent.toLowerCase().includes(term), page + ': the added card comes up in the review (' + (front && front.textContent) + ')');
    r.w.close();
  }
  // every journey day that points at a dialogue or a situation points at one that exists, and the link opens it
  {
    const e = await open('english.html', 'ar');
    const table = e.w.SITE.dayPractice.table, weeks = new Set();
    const links = [];
    for(const k of Object.keys(table)){
      const [wk, d] = k.split(':').map(Number);
      const box = e.doc.createElement('div'); box.innerHTML = e.w.SITE.dayPractice.html(wk, d);
      box.querySelectorAll('a').forEach(a => links.push(a.getAttribute('href')));
    }
    e.w.close();
    check(links.length > 30, 'days link to dialogues and situations (' + links.length + ')');
    for(const page of ['work.html', 'speak.html']){
      const { doc, w } = await open(page, 'ar');
      const missing = links.filter(h => h.startsWith(page + '#')).filter(h => { const m = h.match(/#(\w+)\?m=([\w-]+)$/); return !m || !doc.querySelector('#' + m[1] + ' details[data-id="' + m[2] + '"]'); });
      check(!missing.length, page + ': every day link has its target (' + missing.join(' ') + ')');
      w.close();
    }
    const t = await open('work.html#a2?m=workday', 'ar');
    await wait(100);
    check(t.doc.querySelector('#a2 details[data-id="workday"]').open, 'work.html#a2?m=workday opens that module');
    t.w.close();
    // week 1 days 1–3 done, so day 4 is the open one
    const seed = { done: {}, answers: {}, tests: {} };
    require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'content/english/weeks/w01.js'), 'utf8'), { JOURNEY: { week: wk => wk.days.slice(0, 3).forEach(day => {
      day.practice.forEach((_, i) => seed.done['pw01d' + day.d + '_' + i] = true);
      day.quiz.forEach((q, i) => seed.answers['qw01d' + day.d + '_' + i] = q.k === 'text' ? q.accept[0] : q.k === 'order' ? q.o.map((_, k) => k) : q.a);
      (day.drills || []).forEach((_, i) => seed.done['drw01d' + day.d + '_' + i] = true);
    }) } });
    const j = await open('english.html#journey?w=1&d=4', 'ar', w => w.localStorage.setItem('journey_english_v1', JSON.stringify(seed)));
    await wait(300);
    const shown = j.doc.querySelector('#jrDay .practice-row a');
    check(shown && shown.getAttribute('href') === 'work.html#a2?m=workday', 'the journey day shows its practice link (' + (shown && shown.getAttribute('href')) + ')');
    j.w.close();
  }
  // one errors view for the four journeys: the track pages point at it and search results open it filtered
  {
    for(const [page, track] of [['python.html', 'python'], ['js.html', 'js'], ['n8n.html', 'n8n'], ['english.html', 'english']]){
      const p = await open(page, 'ar');
      check(p.doc.querySelector('#errors a[href="errors.html#errors?f=' + track + '"]') && !p.doc.querySelector('#errors .err-card, #errors .md-card'), page + ': a link to the errors view instead of its own list');
      p.w.close();
    }
    const old = await open('n8n.html#errors?q=Authorization', 'ar');
    await wait(100);
    check(old.doc.querySelector('#errors a[href="errors.html#errors?f=n8n&q=Authorization"]'), 'an old n8n.html#errors?q= link passes its words on');
    old.w.close();
    const win = searchIndex();
    const hits = win.SITE_INDEX.filter(r => r[0] === 'e').map(r => typeof r[3] === 'object' ? r[3].en : r[3]);
    check(hits.length > 80 && hits.every(u => u.startsWith('errors.html#errors?f=')), 'every error search result opens the errors view (' + hits.length + ')');
    for(const t of ['n8n', 'python', 'js', 'english']){
      const url = hits.find(u => u.startsWith('errors.html#errors?f=' + t + '&'));
      const r = await open(url, 'en');
      await wait(100);
      const shown = r.doc.querySelectorAll('#errors .err-card').length;
      check(shown >= 1 && shown <= 5 && r.doc.querySelector('#errors [data-track-filter="' + t + '"]').getAttribute('aria-pressed') === 'true', t + ': the search link opens that error (' + shown + ' shown)');
      r.w.close();
    }
  }
  // one library view: it reads and writes the «read» marks in the stores the track pages used, and nothing else in them
  {
    const key = u => 'l_' + u.replace(/[^a-z0-9]+/gi, '_').slice(-60);
    const vm = require('vm'), lib = f => { const c = {}; c.window = c; vm.runInNewContext("window.N8N_DATA={LIBRARY:[]};window.EN_DATA={LIBRARY:[]};" , c); vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'content/library/' + f + '.js'), 'utf8'), c); return (c.PY_DATA || c.JS_DATA || (f === 'n8n' ? c.N8N_DATA : c.EN_DATA)).LIBRARY; };
    const urls = { n8n: lib('n8n')[0].url, english: lib('english')[0].url }, ids = { python: lib('python')[0].id, js: lib('js')[0].id };
    const extra = { n8n: { tasks: { t1: true }, sprint: { d1_0: true }, lib: { [key(urls.n8n)]: true, l_old: true }, lastDate: 'Mon Jan 05 2026', streak: 7 },
      english: { vocab: { v1: true }, plan: { p: true }, lib: { [key(urls.english)]: true }, lastDate: null, streak: 0 } };
    const seed = w => {
      w.localStorage.setItem('n8n_plan_v2', JSON.stringify(extra.n8n));
      w.localStorage.setItem('eng_plan_v1', JSON.stringify(extra.english));
      w.localStorage.setItem('site_done', JSON.stringify({ ['pylib:' + ids.python]: { on: 1, at: 1 }, ['jslib:' + ids.js]: { on: 1, at: 1 }, 'a2:greet': { s: 5, n: 5, at: 1 } }));
    };
    const { doc, w, errors } = await open('library.html', 'ar', seed);
    const box = doc.querySelector('#library');
    const stored = k => JSON.parse(w.localStorage.getItem(k));
    for(const [t, url] of [['n8n', urls.n8n], ['english', urls.english], ['python', lib('python')[0].url], ['js', lib('js')[0].url]]){
      box.querySelector('[data-track-filter="' + t + '"]').click();
      const sel = box.querySelector('select[data-f="status"]'); sel.value = 'done'; sel.dispatchEvent(new w.Event('change', { bubbles: true }));
      const cards = [...box.querySelectorAll('.lib-card')];
      check(cards.length === 1 && cards[0].querySelector('a').getAttribute('href') === url && cards[0].querySelector('[data-lib]').checked, t + ': the stored «read» mark shows on library.html');
      sel.value = ''; sel.dispatchEvent(new w.Event('change', { bubbles: true }));
      const boxes = () => [...box.querySelectorAll('.lib-card [data-lib]')];
      const tick = (i, on) => { const c = boxes()[i]; c.checked = on; c.dispatchEvent(new w.Event('change', { bubbles: true })); };
      // clear the stored mark and set another one
      const at = () => boxes().findIndex(c => c.closest('.lib-card').querySelector('a').getAttribute('href') === url);
      while(at() === -1 && box.querySelector('[data-more]')) box.querySelector('[data-more]').click();
      const old = at(), other = old === 0 ? 1 : 0;
      tick(other, true); tick(old, false);
      check(boxes()[other].checked && !boxes()[old].checked, t + ': marks can be set and cleared');
    }
    const n = stored('n8n_plan_v2'), e = stored('eng_plan_v1'), d = stored('site_done');
    check(n.tasks.t1 && n.sprint.d1_0 && n.lib.l_old === true && n.lib[key(urls.n8n)] === false && Object.values(n.lib).filter(Boolean).length === 2, 'n8n: the other fields and marks are kept');
    check(n.lastDate === new Date().toDateString() && n.streak === 1, 'n8n: reading counts as a study day');
    check(e.vocab.v1 && e.plan.p && Object.values(e.lib).filter(Boolean).length === 1, 'english: the other fields are kept');
    check(d['a2:greet'].s === 5 && d['pylib:' + ids.python].del === 1 && d['jslib:' + ids.js].del === 1 && Object.keys(d).filter(k => /^(py|js)lib:/.test(k) && !d[k].del).length === 2, 'python and js: marks live in the done store');
    if(errors.length){ failed = true; console.log('  ERRORS (library):', errors.slice(0, 5)); }
    w.close();
    // a fresh browser gets the full plan shape, and the track page loads with it
    const f = await open('library.html#library?f=english', 'en');
    const c = f.doc.querySelector('#library [data-lib]'); c.checked = true; c.dispatchEvent(new f.w.Event('change', { bubbles: true }));
    const made = f.w.localStorage.getItem('eng_plan_v1');
    check(JSON.parse(made).vocab && JSON.parse(made).streak === 1, 'a new plan store has every field');
    f.w.close();
    const tp = await open('english.html', 'ar', w => w.localStorage.setItem('eng_plan_v1', made));
    check(!tp.errors.length, 'english.html loads with that store: ' + tp.errors[0]);
    tp.w.close();
  }
  // a track page left open keeps the marks made meanwhile on library.html
  for(const [page, plan] of [['n8n', 'n8n_plan_v2'], ['english', 'eng_plan_v1']]){
    const { doc, w, errors } = await open(page + '.html', 'ar');
    check(doc.querySelector('#library a[href="library.html#library?f=' + page + '"]') && !doc.querySelector('#library .lib-card'), page + ': a link to the library view instead of its own list');
    w.localStorage.setItem(plan, JSON.stringify({ lib: { l_later: true } }));
    doc.querySelector('#modeRow button').click();
    const cb = doc.querySelector('#focusGrid input[type=checkbox], #vocabGrid input[type=checkbox]');
    if(!cb){ w.SITE.opened('terms'); }
    const box = cb || doc.querySelector('#vocabGrid input[type=checkbox]');
    check(box, page + ': a word checkbox');
    if(box){ box.checked = true; box.dispatchEvent(new w.Event('change', { bubbles: true })); check(JSON.parse(w.localStorage.getItem(plan)).lib.l_later === true, page + ': saving keeps the newer library marks'); }
    if(errors.length){ failed = true; console.log('  ERRORS (' + page + '):', errors.slice(0, 5)); }
    w.close();
  }
  for(const page of ['python', 'js']){
    const { doc, w } = await open(page + '.html', 'ar');
    check(doc.querySelector('#library a[href="library.html#library?f=' + page + '"]') && !doc.querySelector('#library .lib-card'), page + ': a link to the library view instead of its own list');
    w.close();
  }
  {
    const win = searchIndex();
    const hits = win.SITE_INDEX.filter(r => r[0] === 'l').map(r => typeof r[3] === 'object' ? r[3].en : r[3]);
    check(hits.length > 500 && hits.every(u => u.startsWith('library.html#library?f=')), 'every library search result opens the library view (' + hits.length + ')');
    for(const t of ['n8n', 'python', 'js', 'english']){
      const r = await open(hits.find(u => u.startsWith('library.html#library?f=' + t + '&')), 'en');
      await wait(100);
      const shown = r.doc.querySelectorAll('#library .lib-card').length;
      check(shown >= 1 && shown <= 5, t + ': the search link opens that resource (' + shown + ' shown)');
      r.w.close();
    }
  }
  // review: English cards can be asked meaning first; the card keeps its id and schedule
  {
    const win = {}; win.window = win;
    require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/deck.js'), 'utf8'), win);
    const word = win.SITE_DECK.find(d => d.tr === 'english' && d.id.startsWith('e:'));
    const phrase = win.SITE_DECK.find(d => d.id.startsWith('wk:'));
    const due = id => JSON.stringify({ [id]: { c: { due: '2026-01-01T00:00:00Z', stability: 1, difficulty: 5, elapsed_days: 0, scheduled_days: 1, learning_steps: 0, reps: 1, lapses: 0, state: 2 }, add: 1, at: 1 } });
    for(const [card, lang, turned] of [[word, 'ar', true], [word, 'en', true], [phrase, 'ar', true], [phrase, 'en', false]]){
      const where = 'review reverse ' + card.id + ' ' + lang;
      const { doc, w, errors } = await open('review.html', lang, w => w.localStorage.setItem('site_srs', due(card.id)));
      await wait(600);
      const front = () => doc.querySelector('#today .srs-front');
      check(front() && front().textContent.includes(card.t), where + ': the word comes first by default');
      const box = doc.querySelector('#today [data-reverse]'); box.checked = true; box.dispatchEvent(new w.Event('change', { bubbles: true }));
      check(front().textContent.includes(card.t) !== turned, where + (turned ? ': the meaning comes first' : ': a phrase with no English meaning stays word first'));
      check(JSON.parse(w.localStorage.getItem('site_review_prefs')).reverse === true, where + ': the choice is kept');
      doc.querySelector('#today [data-show]').click();
      check(doc.querySelector('#today .srs-back').textContent.includes(turned ? card.t : card.m.en), where + ': the answer side');
      doc.querySelector('#today [data-rate="3"]').click();
      check(Object.keys(w.SITE.get('srs')).join() === card.id, where + ': the rating goes to the same card');
      if(errors.length){ failed = true; console.log('  ERRORS:', errors.slice(0, 5)); }
      w.close();
    }
  }
  // the search loads the current journey's part first, then all the others
  for(const [page, first] of [['python.html', 'python'], ['english.html', 'english'], ['library.html#library?f=js', 'js']]){
    const { doc, w, errors } = await open(page, 'ar');
    const asked = () => [...doc.querySelectorAll('script[src*="assets/data/search-"]')].map(x => x.getAttribute('src').match(/search-(\w+)/)[1]);
    w.SITE.openSearch();
    check(asked().join() === first, page + ': its own part is asked for first (' + asked() + ')');
    await w.SITE.loadSearch();
    check(asked().sort().join() === 'english,js,n8n,python,tools', page + ': then every other part');
    const kinds = new Set(w.SITE.search('python', 500).map(r => String(typeof r.u === 'object' ? r.u.ar : r.u).split(/[.]html/)[0]));
    check(kinds.size > 2, page + ': all journeys stay searchable (' + [...kinds] + ')');
    if(errors.length){ failed = true; console.log('  ERRORS (' + page + '):', errors.slice(0, 5)); }
    w.close();
  }
  // all cheat sheets are on sheets.html, filtered by track; the track pages link there
  {
    const a = await open('sheets.html#sheets?f=python', 'ar');
    const ids = [...a.doc.querySelectorAll('#sheets .sheet')].map(x => x.getAttribute('data-sheet-id'));
    check(ids.length >= 9 && ids.every(x => x === 'python' || x.startsWith('py-')), 'sheets?f=python shows only the Python sheets (' + ids.length + ')');
    a.doc.querySelector('#sheets [data-track-filter="all"]').click();
    const all = [...a.doc.querySelectorAll('#sheets .sheet')].map(x => x.getAttribute('data-sheet-id'));
    check(all.length >= 30 && new Set(all).size === all.length && all.some(x => x.startsWith('js-')) && all.some(x => x.startsWith('n8n-')), 'every sheet of every track, ids unique (' + all.length + ')');
    check(a.doc.querySelectorAll('#sheets .sheet.on').length === 1 && a.doc.querySelector('#sheets [data-copyrow]'), 'one sheet shown, rows can be copied');
    a.w.close();
    const b = await open('sheets.html#sheets?q=toLowerCase', 'ar');
    await wait(100);
    check(/toLowerCase/.test(b.doc.querySelector('#sheets .sheet.on').textContent), 'a search link opens the sheet that has the text');
    b.w.close();
    const win = searchIndex();
    check(win.SITE_INDEX.some(r => r.indexOf('sheets.html#sheets?s=py-regex') !== -1), 'search links a Python sheet by its id');
    const c = await open('sheets.html#sheets?s=py-regex', 'ar');
    await wait(100);
    check(c.doc.querySelector('#sheets .sheet.on').getAttribute('data-sheet-id') === 'py-regex', 'that link opens that sheet');
    c.w.close();
    for(const [page, sel, track] of [['python.html', '#sheets', 'python'], ['js.html', '#sheets', 'js'], ['n8n.html', '#ref', 'n8n'], ['english.html', '#tracks', 'english']]){
      const p = await open(page, 'ar');
      check(p.doc.querySelector(sel + ' a[href="sheets.html#sheets?f=' + track + '"]') && !p.doc.querySelector(sel + ' .sheet'), page + ': a link to its sheets');
      p.w.close();
    }
  }
  process.exit(failed ? 1 : 0);
})();
