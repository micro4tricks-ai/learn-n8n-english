// Runs one job of the page's small copy of Vitest (assets/js/vtrun.js) here, in a context of its own, as the page does in a worker.
// usage: const runVt = require('./vt_env.js'); await runVt({ files: [['a.test.js', code]] })
const vm = require('vm');
global.window = global.window || { LANG: 'en' };
if(!window.JOURNEY || !window.JOURNEY.exercise) require('../assets/js/journey.js');
require('../assets/js/vtrun.js');
let onLoose = null;   // a promise that fails and that nobody waits for: the page's worker hears of it as «unhandledrejection»
process.on('unhandledRejection', e => { if(onLoose) onLoose(e); else throw e; });
module.exports = job => vm.runInNewContext(window.JOURNEY.exercise.jsSource() + window.VTRUN.source() + 'vtJob(job)', {
  job: JSON.parse(JSON.stringify(job)), __unhandled: f => { onLoose = f; }, setTimeout, clearTimeout, setInterval, clearInterval, performance,
  URL, URLSearchParams, Request, Response, Headers, TextEncoder, TextDecoder, AbortController, AbortSignal, structuredClone, fetch: () => Promise.reject(new TypeError('Failed to fetch'))
}, { timeout: 8000 });
