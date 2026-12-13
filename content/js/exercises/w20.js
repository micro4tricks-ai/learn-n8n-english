// Code exercise of JavaScript week 20 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('للبحث في النص العربي اكتب `normalize(text)`: تحذف التشكيل (من `\\u064B` إلى `\\u0652`) والتطويل `ـ`، وتحوّل `أ إ آ` إلى `ا`، و`ى` إلى `ي`، وتوحّد المسافات المتكررة وتحذفها من الطرفين.',
  'To search Arabic text, write `normalize(text)`: remove the diacritics (`\\u064B` to `\\u0652`) and the tatweel `\\u0640`, turn alef with hamza or madda (`\\u0623 \\u0625 \\u0622`) into bare alef `\\u0627`, turn `\\u0649` into `\\u064A`, collapse repeated spaces and trim.'),
starter: `function normalize(text) {
  return text.trim();
}
`,
check: { test: `expect(normalize('\\u0645\\u064F\\u062D\\u064E\\u0645\\u0651\\u064E\\u062F'), '\\u0645\\u062D\\u0645\\u062F', 'diacritics')
expect(normalize('\\u0623\\u062D\\u0645\\u062F   \\u0625\\u0644\\u0649 \\u0622\\u062E\\u0631 '), '\\u0627\\u062D\\u0645\\u062F \\u0627\\u0644\\u064A \\u0627\\u062E\\u0631', 'alef, ya and spaces')
expect(normalize('\\u0645\\u0640\\u0640\\u0635\\u0631'), '\\u0645\\u0635\\u0631', 'tatweel')` },
hints: [B('النطاق في التعبير النمطي: `/[\\u064B-\\u0652\\u0640]/g`.', 'The range in a regex: `/[\\u064B-\\u0652\\u0640]/g`.'), B('سلسلة من `replace` ثم `replace(/ +/g, \' \').trim()`.', 'A chain of `replace` calls, then `replace(/ +/g, \' \').trim()`.')],
solution: `function normalize(text) {
  return text
    .replace(/[\\u064B-\\u0652\\u0640]/g, '')
    .replace(/[\\u0623\\u0625\\u0622]/g, '\\u0627')
    .replace(/\\u0649/g, '\\u064A')
    .replace(/ +/g, ' ')
    .trim();
}
`
} ];
