// Code exercise of JavaScript week 47 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `quote(hours, rate, parts)`: السعر = الساعات × السعر بالساعة مع هامش 20%، مقرباً إلى أقرب رقم صحيح. قسّمه على `parts` دفعات صحيحة مجموعها يساوي السعر تماماً، والباقي يضاف واحداً واحداً إلى الدفعات الأولى. أعد `{ total, payments }`.',
  'Write `quote(hours, rate, parts)`: the price is hours × hourly rate plus a 20% buffer, rounded to a whole number. Split it into `parts` whole payments adding up to it exactly, the remainder going one unit each to the first payments. Return `{ total, payments }`.'),
starter: `function quote(hours, rate, parts) {
  const total = hours * rate;
  return { total, payments: Array(parts).fill(total / parts) };
}
`,
check: { test: `expect(quote(10, 25, 3), { total: 300, payments: [100, 100, 100] }, 'even')
expect(quote(7, 12, 3), { total: 101, payments: [34, 34, 33] }, 'remainder')
expect(quote(1, 5, 4), { total: 6, payments: [2, 2, 1, 1] }, 'small')` },
hints: [B('`const total = Math.round(hours * rate * 1.2)`.', '`const total = Math.round(hours * rate * 1.2)`.'), B('`base = Math.floor(total / parts)` و`rest = total % parts`، والدفعة `i` تزيد واحداً إذا كان `i < rest`.', '`base = Math.floor(total / parts)` and `rest = total % parts`; payment `i` gets one more when `i < rest`.')],
solution: `function quote(hours, rate, parts) {
  const total = Math.round(hours * rate * 1.2);
  const base = Math.floor(total / parts), rest = total % parts;
  return { total, payments: Array.from({ length: parts }, (_, i) => base + (i < rest ? 1 : 0)) };
}
`
} ];
