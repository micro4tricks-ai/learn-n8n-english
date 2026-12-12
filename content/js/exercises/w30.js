// Code exercise of JavaScript week 30 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('احسب تباين الألوان وفق WCAG. اكتب `contrast(a, b)` للونين بالشكل `#rrggbb`: النسبة `(L1 + 0.05) / (L2 + 0.05)` مقربة إلى منزلتين. السطوع `L = 0.2126 R + 0.7152 G + 0.0722 B` بعد تحويل كل قناة `c = v / 255` إلى `c / 12.92` إن كانت `c <= 0.04045`، وإلا `((c + 0.055) / 1.055) ** 2.4`.',
  'Compute WCAG colour contrast. Write `contrast(a, b)` for two `#rrggbb` colours: the ratio `(L1 + 0.05) / (L2 + 0.05)` rounded to 2 places. Luminance is `L = 0.2126 R + 0.7152 G + 0.0722 B`, each channel `c = v / 255` becoming `c / 12.92` when `c <= 0.04045`, otherwise `((c + 0.055) / 1.055) ** 2.4`.'),
starter: `function contrast(a, b) {
  return 1;
}
`,
check: { test: `expect(contrast('#000000', '#ffffff'), 21, 'black on white')
expect(contrast('#ffffff', '#000000'), 21, 'order does not matter')
expect(contrast('#777777', '#ffffff'), 4.48, 'grey just fails AA')
expect(contrast('#ff0000', '#0000ff'), 2.15, 'red and blue')` },
hints: [B('`parseInt(hex.slice(1, 3), 16)` يعطي قناة الأحمر.', '`parseInt(hex.slice(1, 3), 16)` gives the red channel.'), B('اقسم السطوع الأكبر (`Math.max`) على الأصغر (`Math.min`).', 'Divide the bigger luminance (`Math.max`) by the smaller (`Math.min`).')],
solution: `function contrast(a, b) {
  const lum = hex => {
    const [r, g, bl] = [1, 3, 5].map(i => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const x = lum(a), y = lum(b);
  return Math.round((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) * 100) / 100;
}
`
} ];
