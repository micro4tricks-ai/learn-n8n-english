// Static, indexable pages for every week, in Arabic (w/<track>/wNN.html) and English (w/en/<track>/wNN.html),
// plus an index per track. They need no JavaScript; each links to the week inside the app. Run by build_meta.js,
// which adds the returned addresses to sitemap.xml.
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const TRACKS = {
  n8n: { page: 'n8n.html', ar: 'أتمتة n8n', en: 'n8n automation' },
  python: { page: 'python.html', ar: 'بايثون للأتمتة والويب', en: 'Python for automation and the web' },
  js: { page: 'js.html', ar: 'جافاسكريبت والويب للأتمتة', en: 'JavaScript and the web for automation' },
  english: { page: 'english.html', ar: 'الإنجليزية للمبرمجين', en: 'English for developers' }
};
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rich = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+?)\*\*/g, '<b>$1</b>');
const plain = s => String(s == null ? '' : s).replace(/[`*]/g, '');
const pad = n => (n < 10 ? '0' : '') + n;

function weeks(track){
  const dir = path.join(ROOT, 'content', track, 'weeks');
  return fs.readdirSync(dir).filter(f => /^w\d\d\.js$/.test(f)).sort().map(f => {
    let week = null;
    const B = (ar, en) => ({ ar, en });
    new Function('JOURNEY', 'B', fs.readFileSync(path.join(dir, f), 'utf8'))({ week: w => { week = w; }, L: x => x }, B);
    return week;
  }).filter(Boolean);
}

module.exports = function buildPages(SITE){
  const urls = [];
  fs.rmSync(path.join(ROOT, 'w'), { recursive: true, force: true });
  const rel = (lang, track, file) => 'w/' + (lang === 'en' ? 'en/' : '') + track + '/' + file;
  function write(lang, track, file, title, desc, body){
    const out = rel(lang, track, file), up = '../'.repeat(out.split('/').length - 1);
    const href = l => SITE + rel(l, track, file === 'index.html' ? '' : file);
    const url = href(lang), other = lang === 'ar' ? 'en' : 'ar';
    const B = (ar, en) => lang === 'en' ? en : ar;
    fs.mkdirSync(path.dirname(path.join(ROOT, out)), { recursive: true });
    fs.writeFileSync(path.join(ROOT, out), `<!DOCTYPE html>
<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc.slice(0, 300))}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="ar" href="${href('ar')}">
<link rel="alternate" hreflang="en" href="${href('en')}">
<link rel="alternate" hreflang="x-default" href="${href('ar')}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc.slice(0, 300))}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}docs/social-preview.png">
<link rel="stylesheet" href="${up}assets/css/site.css">
</head>
<body>
<main class="wrap static-week">
<nav><a href="${up}index.html">${B('رحلة المبرمج', 'Developer Journey')}</a> · <a href="${file === 'index.html' ? up + TRACKS[track].page : './index.html'}">${esc(TRACKS[track][lang])}</a> · <a href="${up}${rel(other, track, file)}" hreflang="${other}" lang="${other}">${other === 'en' ? 'English' : 'العربية'}</a></nav>
${body}
</main>
</body>
</html>
`);
    urls.push(url);
  }
  for(const track of Object.keys(TRACKS)){
    const all = weeks(track);
    for(const lang of ['ar', 'en']){
      const B = (ar, en) => lang === 'en' ? en : ar, L = x => x && typeof x === 'object' ? (x[lang] || x.ar || '') : (x || '');
      const up = lang === 'en' ? '../../../' : '../../', t = TRACKS[track];
      write(lang, track, 'index.html', B(t.ar + ': 48 أسبوعاً', t.en + ': 48 weeks') + ' · ' + B('رحلة المبرمج', 'Developer Journey'),
        B('خطة ' + t.ar + ' أسبوعاً بأسبوع، مجانية وبالعربية.', 'The ' + t.en + ' plan week by week, free.'),
        `<h1>${esc(t[lang])}</h1>\n<p>${B('خطة 48 أسبوعاً، أسبوعاً بأسبوع. مجانية ودون تسجيل.', 'A 48-week plan, week by week. Free, no account needed.')}</p>\n<ol>\n` +
        all.map(w => `<li><a href="w${pad(w.n)}.html">${rich(L(w.title))}</a> <span>${esc(L(w.level))}</span></li>`).join('\n') + '\n</ol>');
      all.forEach((w, i) => {
        const head = B('الأسبوع ' + w.n, 'Week ' + w.n) + ': ' + L(w.title);
        const days = w.days.map(d => `<section><h2>${B('اليوم ' + d.d, 'Day ' + d.d)}: ${rich(L(d.title))}</h2><p>${rich(L(d.goal))}</p>` +
          (d.learn && d.learn.length ? '<ul>' + d.learn.map(l => '<li>' + rich(L(l.h)) + '</li>').join('') + '</ul>' : '') + '</section>').join('\n');
        write(lang, track, 'w' + pad(w.n) + '.html', plain(head) + ' · ' + t[lang], plain(L(w.goal)),
          `<h1>${rich(head)}</h1>\n<p>${rich(L(w.goal))}</p>\n<p><a class="link-btn" href="${up}${t.page}#journey?w=${w.n}">${B('ابدأ الأسبوع داخل التطبيق', 'Start this week in the app')}</a></p>\n${days}\n<nav>` +
          (i ? `<a href="w${pad(all[i - 1].n)}.html">${B('الأسبوع السابق', 'Previous week')}</a> ` : '') +
          (all[i + 1] ? `<a href="w${pad(all[i + 1].n)}.html">${B('الأسبوع التالي', 'Next week')}</a>` : '') + '</nav>');
      });
    }
  }
  return urls;
};
