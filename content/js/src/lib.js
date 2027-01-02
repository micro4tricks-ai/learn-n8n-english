// Short helpers for the JavaScript week sources written to the full standard (docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
const claims = [];   // code whose output a question states: read by a local check, never sent to the page
const claim = (run, out) => { if(run) claims.push({ run, out }); };
module.exports = {
  B, claims,
  // an explanation: heading, text, example, a common mistake, flags of the example ({run: 'js'}, {node: 1}, {lang: 'html'}, {show: 1}…)
  L: (h, p, ex, trap, opts) => Object.assign({ h, p }, ex != null ? { ex } : {}, trap ? { trap } : {}, opts || {}),
  // a practice task with what the learner should see, and the exact output when it is known
  P: (ar, en, seeAr, seeEn, out) => Object.assign({ ar, en, see: B(seeAr, seeEn) }, out ? { out } : {}),
  // a ready piece of code
  C: (u, p, opts) => Object.assign({ u, p }, opts || { run: 'js' }),
  // a word: term, meaning, example
  W: (t, ar, en, ex) => ({ t, m: B(ar, en), ex }),
  // a graded code exercise: check is { test } or { out }; opts { stdin }
  D: (task, starter, check, hints, solution, opts) => Object.assign({ task, starter, check, hints, solution }, opts || {}),
  // a page drill: the learner writes the `part` 'html', 'css' or 'js' of a web page; test looks at the page in a browser.
  // opts { html, css } give the other parts, { w, h } the size of the frame, { dir: 'rtl' } an Arabic page
  G: (part, task, starter, test, hints, solution, opts) => Object.assign({ kind: 'page', part, task, starter, check: { test }, hints, solution }, opts || {}),
  // a graded TypeScript exercise: the types must be right, together with the test (assets/js/tsrun.js)
  X: (task, starter, test, hints, solution, opts) => Object.assign({ kind: 'ts', task, starter, check: { test }, hints, solution }, opts || {}),
  // a graded drill on tests (assets/js/vtrun.js): given = the ready files, file = the one that is written; broken = [[why, from, to]…] for a test file
  V: (task, given, file, starter, broken, hints, solution) => Object.assign({ kind: 'test', task, given, file, starter, hints, solution }, broken ? { broken: broken.map(b => ({ why: b[0], from: b[1], to: b[2] })) } : {}),
  // a graded command: every accepted way to type it, and what the terminal answers
  M: (task, accept, hints, out) => Object.assign({ kind: 'cmd', task, solution: [].concat(accept)[0], accept: [].concat(accept), hints }, out ? { out } : {}),
  // a multiple-choice question (the right option first; the page shuffles them); run: code that must print the right option
  Q: (q, o, why, run) => { claim(run, o[0]); return { q, o, a: 0, why }; },
  // a typed question: the accepted answers; opts {sp: 0} ignores spaces, {cs: 1} keeps the case
  T: (q, accept, why, opts, run) => { claim(run, [].concat(accept)[0]); return Object.assign({ k: 'text', q, accept: [].concat(accept), why }, opts || {}); },
  // an order question: the steps in the right order
  O: (q, steps, why) => ({ k: 'order', q, o: steps, why }),
  // a link to read
  R: (t, url, ar, en) => ({ t, url, what: B(ar, en) })
};
