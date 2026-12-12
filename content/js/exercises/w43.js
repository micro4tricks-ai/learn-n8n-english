// Code exercise of JavaScript week 43 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `safeLink(url, label)` التي تعيد `<a href="URL">label</a>`: تقبل `http:` و`https:` فقط (وإلا يصير `href="#"`)، وتنظّف الرابط والعنوان من `&` و`<` و`>` و`"`.',
  'Write `safeLink(url, label)` returning `<a href="URL">label</a>`: only `http:` and `https:` are allowed (otherwise `href="#"`), and both the URL and the label are escaped for `&`, `<`, `>` and `"`.'),
starter: `function safeLink(url, label) {
  return '<a href="' + url + '">' + label + '</a>';
}
`,
check: { test: `expect(safeLink('https://example.com/', 'Home'), '<a href="https://example.com/">Home</a>', 'normal')
expect(safeLink('javascript:alert(1)', 'x'), '<a href="#">x</a>', 'script URL')
expect(safeLink(' JaVaScRiPt:alert(1)', 'x'), '<a href="#">x</a>', 'tricks with case and spaces')
expect(safeLink('not a url', 'x'), '<a href="#">x</a>', 'invalid')
expect(safeLink('https://example.com/?a=1&b=2', '<img> "hi"'), '<a href="https://example.com/?a=1&amp;b=2">&lt;img&gt; &quot;hi&quot;</a>', 'escaping')` },
hints: [B('لا تفحص النص بنفسك: `new URL(url).protocol` داخل `try`.', 'Do not inspect the text yourself: use `new URL(url).protocol` inside `try`.'), B('دالة تنظيف واحدة تُستخدم للرابط وللعنوان، وتبدأ بـ `&`.', 'One escaping function for both the URL and the label, starting with `&`.')],
solution: `function safeLink(url, label) {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  let href = '#';
  try {
    if (['http:', 'https:'].includes(new URL(url).protocol)) href = url;
  } catch {
    // not a URL
  }
  return '<a href="' + esc(href) + '">' + esc(label) + '</a>';
}
`
} ];
