// Renders every page in Arabic and English (jsdom), reports script errors,
// counts the main UI pieces, and lists any Arabic text left on the English pages.
// usage: node tools/smoke_test.js
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const dicts = require('./dicts');
const ROOT = path.resolve(__dirname, '..');
const AR = /[؀-ۿ]/;
function run(file, lang) {
  let html = dicts(fs.readFileSync(path.join(ROOT, file), 'utf8'), lang);
  // week files load on demand in the browser; here they are added right after the outline so jsdom has them
  html = html.replace(/(<script src="content\/(\w+)\/outline\.js[^"]*"><\/script>)/, (tag, _, track) => tag +
    fs.readdirSync(path.join(ROOT, 'content', track, 'weeks')).filter(f => /^w\d\d\.js$/.test(f))
      .map(f => `<script src="content/${track}/weeks/${f}"></script>`).join(''));
  html = html.replace(/<link[^>]*>/g, '').replace(/<script src="([^"]+)"><\/script>/g,
    (_, src) => '<script>' + fs.readFileSync(path.join(ROOT, src.split('?')[0]), 'utf8').replace(/<\/script/g, '<\\/script') + '</script>');
  const errors = [];
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://example.test/' + file,
    beforeParse(w) {
      w.localStorage.setItem('site_lang', lang);
      w.IntersectionObserver = class { observe() {} };
      w.HTMLElement.prototype.scrollIntoView = function () {};
      w.addEventListener('error', e => errors.push(e.message));
    }
  });
  const w = dom.window, doc = w.document;
  // folded sections are drawn on their first opening; the checks below need them all
  const folded = {};
  doc.querySelectorAll('section.closed').forEach(sec => { folded[sec.id] = sec.querySelectorAll('*').length; });
  if (w.SITE && w.SITE.opened) doc.querySelectorAll('section[id]').forEach(sec => w.SITE.opened(sec.id));
  return { doc, w, errors, folded };
}
let failed = false;
function check(ok, what) { if (!ok) { failed = true; console.log('  FAIL:', what); } }
// Answers one question through the page, whatever its kind: an option, a typed answer, or steps moved into order.
// attr: 'jq' (day quiz, marked at once) | 'jt' (weekly test); a wrong typed answer is a word no question accepts.
function answerQ(doc, w, attr, id, q, right) {
  const ref = attr + ':' + id;
  if (q.k === 'text') {
    const inp = doc.querySelector('#jrDay [data-qin="' + ref + '"]');
    inp.value = right ? q.accept[0] : 'zz-wrong-zz';
    inp.dispatchEvent(new w.Event('input', { bubbles: true }));
  } else if (q.k === 'order') {
    // the steps start shuffled (never in order): move each one up to its place, as a learner would
    for (let guard = 0; right && guard < 60; guard++) {
      const now = [...doc.querySelectorAll('#jrDay [data-qmv="' + ref + '"][data-d="-1"]')].map(b => Number(b.closest('li').dataset.o));
      const p = now.findIndex((v, i) => i > 0 && now[i - 1] > v);
      if (p === -1) break;
      doc.querySelector('#jrDay [data-qmv="' + ref + '"][data-d="-1"][data-p="' + p + '"]').click();
    }
  } else {
    doc.querySelector('#jrDay .q-opt[data-' + attr + '="' + id + '"][data-o="' + (right ? q.a : (q.a + 1) % q.o.length) + '"]').click();
    return;
  }
  if (attr === 'jq') doc.querySelector('#jrDay [data-qgo="' + ref + '"]').click();
}
const rightAnswer = q => q.k === 'text' ? q.accept[0] : q.k === 'order' ? q.o.map((_, i) => i) : q.a;
// The 48-week (12-month) journey: map, locks, day view, and a full pass through week 1 and its weekly test.
function journeyChecks(doc, w, where) {
  const J = w.JOURNEY;
  check(!doc.getElementById('sprint'), where + ': old #sprint section is gone');
  check(doc.querySelectorAll('#journey .jr-week').length === 48, where + ': 48 week buttons');
  check(!doc.querySelector('.jr-week[data-week="1"]').classList.contains('locked'), where + ': week 1 open');
  check(doc.querySelector('.jr-week[data-week="2"]').classList.contains('locked'), where + ': week 2 locked');
  check(doc.querySelectorAll('#jrTabs .day-tab').length === 6, where + ': 6 day tabs');
  check(doc.querySelectorAll('#jrTabs .day-tab.locked').length === 5, where + ': days 2-6 locked at start');
  check(doc.querySelector('.day-feedback a[href*="/issues/new?title="]'), where + ': a day offers a mistake report');
  doc.querySelector('.day-feedback [data-jvote="up"]').click();
  check(doc.querySelector('.day-feedback [data-jvote="up"]').getAttribute('aria-pressed') === 'true', where + ': the day vote is kept');
  // finish days 1-5 through the UI
  const week = J.weeks[J.track()][1];
  for (const day of week.days.slice(0, 5)) {
    doc.querySelector('#jrTabs .day-tab[data-day="' + day.d + '"]').click();
    doc.querySelectorAll('#jrDay input[data-jdone^="p"]').forEach(cb => { cb.checked = true; cb.dispatchEvent(new w.Event('change', { bubbles: true })); });
    day.quiz.forEach((q, i) => answerQ(doc, w, 'jq', 'q' + day.key + '_' + i, q, true));
    if ((day.drills || []).length) {
      // The drills run in the sandboxed runner or on the learner's n8n, which jsdom has not; their solutions are run by
      // tools/test_exercises.js and tools/test_n8n_local.js. Here: they hold the day back, then count once passed.
      check(doc.querySelectorAll('#jrDay .drill').length === day.drills.length, where + ': day ' + day.d + ' shows its ' + day.drills.length + ' drills');
      check(!doc.querySelector('#jrDay [data-jnext]'), where + ': day ' + day.d + ' is not done before its drills');
      const p = J.getProgress();
      day.drills.forEach((_, i) => { p.done[J.rules.drillKey(day, i)] = true; });
      J.setProgress(p);
    }
    check(doc.querySelector('#jrDay [data-jnext]'), where + ': day ' + day.d + ' done');
  }
  doc.querySelector('#jrTabs .day-tab[data-day="6"]').click();
  check(!doc.querySelector('#jrTabs .day-tab[data-day="6"]').classList.contains('locked'), where + ': test day open');
  const test = week.days[5].test;
  // each attempt draws 12 from the week's bank; a failing one keeps week 2 locked
  const drawnIn = () => [...new Set([...doc.querySelectorAll('#jrDay [data-jt]')].map(b => Number(b.dataset.jt))
    .concat([...doc.querySelectorAll('#jrDay [data-qin^="jt:"]')].map(b => Number(b.dataset.qin.slice(3))), [...doc.querySelectorAll('#jrDay [data-qmv^="jt:"]')].map(b => Number(b.dataset.qmv.slice(3)))))];
  const drawn = drawnIn;
  const answer = right => drawn().forEach(i => answerQ(doc, w, 'jt', i, test[i], right));
  const first = drawn();
  check(first.length === Math.min(J.rules.testN(test.length), test.length), where + ': the test draws ' + first.length + ' questions');
  answer(false);
  doc.querySelector('#jrDay [data-jsubmit]').click();
  check(doc.querySelector('.jr-result.fail'), where + ': low score fails');
  check(doc.querySelector('.jr-week[data-week="2"]').classList.contains('locked'), where + ': week 2 still locked after failing');
  doc.querySelector('#jrDay [data-jretake]').click();
  check(test.length < 24 || drawn().every(i => !first.includes(i)), where + ': a retake brings other questions');
  answer(true);
  doc.querySelector('#jrDay [data-jsubmit]').click();
  check(doc.querySelector('.jr-result.pass'), where + ': full score passes');
  check(doc.querySelector('.jr-actions [data-jshare]'), where + ': a passed week can be shared');
  check(!doc.querySelector('.jr-rest'), where + ': no rest advice after week 1');
  check(!doc.querySelector('.jr-week[data-week="2"]').classList.contains('locked'), where + ': week 2 opens after passing');
  check(J.getProgress().tests['w01-test'].length === 2, where + ': both attempts recorded');
  doc.querySelector('.jr-week[data-week="2"]').click();
  if (J.weeks[J.track()][2]) check(doc.querySelectorAll('#jrTabs .day-tab').length === 6, where + ': week 2 opens with 6 days');
  else check(doc.querySelector('.jr-main .sub-note'), where + ': week 2 shows coming soon');
  // the skip test passes an open week from 85% without studying its days
  if (J.weeks[J.track()][2]) {
    doc.querySelector('.jr-week[data-week="2"]').click();
    doc.querySelector('#jrTabs .day-tab[data-day="6"]').click();
    const skip = doc.querySelector('#jrLock [data-jskip]');
    check(skip, where + ': a skip test is offered on an open week');
    if (skip) {
      skip.click();
      const bank = J.weeks[J.track()][2].days[5].test;
      const go = right => drawnIn().forEach(i => answerQ(doc, w, 'jt', i, bank[i], right));
      go(false); doc.querySelector('#jrDay [data-jsubmit]').click();
      doc.querySelector('#jrDay [data-jretake]').click(); go(false); doc.querySelector('#jrDay [data-jsubmit]').click();
      doc.querySelector('#jrDay [data-jretake]').click();
      check(!doc.querySelector('#jrDay [data-jsubmit]') && doc.querySelector('#jrDay a[href="review.html"]'), where + ': two failed attempts bring a wait');
      check(J.getProgress().tests['w02-skip'].length === 2 && !J.getProgress().tests['w02-test'], where + ': failed skips are logged apart');
    }
  }
  doc.querySelector('.jr-week[data-week="9"]').click();
  check(doc.querySelector('.jr-main .lock-note'), where + ': week 9 shows lock note');
  doc.querySelector('[data-jtoday]').click();
}
// Open every ready week and every day with all progress unlocked; report Arabic left on the English page.
function allWeeksChecks(doc, w, where) {
  const J = w.JOURNEY, track = J.track(), p = { done: {}, answers: {}, tests: {}, imported: true };
  Object.values(J.weeks[track]).forEach(week => {
    week.days.forEach(day => {
      (day.practice || []).forEach((_, i) => { p.done['p' + day.key + '_' + i] = true; });
      (day.quiz || []).forEach((q, i) => { p.answers['q' + day.key + '_' + i] = rightAnswer(q); });
      (day.drills || []).forEach((_, i) => { p.done[J.rules.drillKey(day, i)] = true; });
    });
    p.tests['w' + String(week.n).padStart(2, '0') + '-test'] = [{ score: 1, total: 1, at: 1 }];
  });
  J.setProgress(p);
  const left = new Set();
  let views = 0;
  Object.keys(J.weeks[track]).forEach(n => {
    doc.querySelector('.jr-week[data-week="' + n + '"]').click();
    for (let d = 1; d <= 6; d++) {
      const tab = doc.querySelector('#jrTabs .day-tab[data-day="' + d + '"]');
      check(tab && !tab.classList.contains('locked'), where + ': week ' + n + ' day ' + d + ' opens');
      if (!tab) continue;
      tab.click(); views++;
      const walker = doc.createTreeWalker(doc.getElementById('journeyApp'), w.NodeFilter.SHOW_TEXT);
      let t;
      while ((t = walker.nextNode())) if (AR.test(t.nodeValue) && !t.parentElement.closest('pre,code,.tex')) left.add('w' + n + 'd' + d + ': ' + t.nodeValue.trim().slice(0, 60));
    }
  });
  check(views >= 6, where + ': rendered ' + views + ' day views');
  // exams: with every week passed, a month exam and the final open, score, and the final shows the certificate
  // month exams need their 4 weeks; the final (month 12, 48 questions) needs all 48
  const loaded = Object.keys(J.weeks[track]).length;
  if (loaded >= 24) {
    for (const [m, count] of [[1, 20], [6, 20]].concat(loaded === 48 ? [[12, 48]] : [])) {
      doc.querySelector('.jr-exam[data-exam="' + m + '"]').click();
      // an exam mixes the kinds: an option is picked, a typed answer is written, and steps to order already count as an answer
      const cards = doc.querySelectorAll('#journeyApp .jr-main .q-card').length;
      check(cards === count, where + ': exam ' + m + ' has ' + count + ' questions (got ' + cards + ')');
      for (let i = 0; i < count; i++) {
        const opt = doc.querySelector('#journeyApp .q-opt[data-je="' + i + '"]'), inp = doc.querySelector('#journeyApp [data-qin="je:' + i + '"]');
        if (opt) opt.click();
        else if (inp) { inp.value = 'an answer'; inp.dispatchEvent(new w.Event('input', { bubbles: true })); }
        else check(doc.querySelector('#journeyApp [data-qmv="je:' + i + '"]'), where + ': exam ' + m + ' question ' + (i + 1) + ' can be answered');
      }
      check(!doc.querySelector('[data-jesubmit]').disabled, where + ': exam ' + m + ' can be submitted');
      doc.querySelector('[data-jesubmit]').click();
      check(doc.querySelector('#journeyApp .jr-result'), where + ': exam ' + m + ' shows a result');
      check(J.getProgress().tests[J.rules.examId(m)].length === 1, where + ': exam ' + m + ' attempt recorded');
    }
  }
  if (loaded === 48) {
    // force a pass on the final to render the certificate
    const p2 = J.getProgress();
    p2.tests['final-exam'].push({ score: 40, total: 48, at: 2 });
    J.setProgress(p2);
    doc.querySelector('.jr-exam[data-exam="12"]').click();
    check(doc.querySelector('#jrCert'), where + ': certificate shown after passing the final');
    const walker = doc.createTreeWalker(doc.getElementById('journeyApp'), w.NodeFilter.SHOW_TEXT);
    let t;
    while ((t = walker.nextNode())) if (AR.test(t.nodeValue) && !t.parentElement.closest('pre,code,.tex')) left.add('exam: ' + t.nodeValue.trim().slice(0, 60));
  }
  // every sixth week suggests a rest week when its test is passed
  if (J.weeks[track][6]) {
    doc.querySelector('.jr-week[data-week="6"]').click();
    doc.querySelector('#jrTabs .day-tab[data-day="6"]').click();
    const bank = J.weeks[track][6].days[5].test;
    // the drawn questions of every kind (options, typed, order), answered as a learner would
    [...new Set([...doc.querySelectorAll('#jrDay [data-jt]')].map(b => Number(b.dataset.jt))
      .concat([...doc.querySelectorAll('#jrDay [data-qin^="jt:"]')].map(b => Number(b.dataset.qin.slice(3))), [...doc.querySelectorAll('#jrDay [data-qmv^="jt:"]')].map(b => Number(b.dataset.qmv.slice(3)))))]
      .forEach(i => answerQ(doc, w, 'jt', i, bank[i], true));
    const send = doc.querySelector('#jrDay [data-jsubmit]');
    if (send) { send.click(); check(doc.querySelector('.jr-rest'), where + ': rest week advised after week 6'); check(!AR.test(doc.querySelector('.jr-rest').textContent), where + ': rest advice is in English'); }
    else check(false, where + ': week 6 test can be taken');
  }
  if (left.size) { failed = true; console.log('  Arabic left in journey (EN):', [...left].slice(0, 10)); }
}
for (const file of ['index.html', 'n8n.html', 'english.html']) {
  for (const lang of ['ar', 'en']) {
    const { doc, w, errors, folded } = run(file, lang);
    // the long lists wait until their section opens
    if (file !== 'index.html') ['terms', 'library'].forEach(id => check(folded[id] != null && folded[id] < 400, file + ' ' + lang + ': folded #' + id + ' is not drawn before it opens (' + folded[id] + ' nodes)'));
    const c = s => doc.querySelectorAll(s).length;
    const info = { dir: doc.documentElement.dir, title: doc.title, errors: errors.length,
      cards: c('.vocab-card'), quiz: c('.q-card'), map: c('.map-cell'), lib: c('.lib-card') };
    console.log(file, lang, JSON.stringify(info));
    if (errors.length) { failed = true; console.log('  ERRORS:', errors.slice(0, 5)); }
    if (file !== 'index.html') journeyChecks(doc, w, file + ' ' + lang);
    if (file !== 'index.html' && lang === 'en') allWeeksChecks(doc, w, file + ' ' + lang);
    if (lang === 'en') {
      // exercise the interactive parts too, so their strings are rendered
      doc.querySelectorAll('.day-tab').forEach(b => b.click());
      doc.querySelectorAll('.map-cell').forEach(b => b.click());
      doc.querySelectorAll('#quizTabs .cat-tab').forEach(b => b.click());
      const left = new Set();
      const walker = doc.createTreeWalker(doc.body, w.NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        if (AR.test(n.nodeValue) && !n.parentElement.closest('script,[data-lang-toggle],.passage,pre,code,.tex')) left.add(n.nodeValue.trim().slice(0, 80));
      }
      if (left.size) { failed = true; console.log('  Arabic left in EN:', [...left].slice(0, 15)); }
    }
  }
}
process.exit(failed ? 1 : 0);
