// Code exercise of JavaScript week 19 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `parseCsvLine(line)` التي تقسم سطر CSV إلى حقول: الحقل بين علامتي تنصيص قد يحوي فاصلة، و`""` داخله تعني علامة تنصيص واحدة.',
  'Write `parseCsvLine(line)` splitting a CSV line into fields: a quoted field may contain a comma, and `""` inside it means one quote.'),
starter: `function parseCsvLine(line) {
  return line.split(',');
}
`,
check: { test: `expect(parseCsvLine('a,b,c'), ['a', 'b', 'c'], 'simple')
expect(parseCsvLine('"Cairo, Egypt",10'), ['Cairo, Egypt', '10'], 'comma inside quotes')
expect(parseCsvLine('"say ""hi""",x'), ['say "hi"', 'x'], 'doubled quotes')
expect(parseCsvLine('a,,"",'), ['a', '', '', ''], 'empty fields')` },
hints: [B('مرّ على الأحرف واحتفظ بمتغير `quoted` يخبرك أنك داخل التنصيص.', 'Walk the characters with a `quoted` flag saying you are inside quotes.'), B('الفاصلة تنهي الحقل فقط عندما يكون `quoted` خاطئاً.', 'A comma ends the field only when `quoted` is false.')],
solution: `function parseCsvLine(line) {
  const fields = [''];
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted && c === '"' && line[i + 1] === '"') { fields[fields.length - 1] += '"'; i++; }
    else if (c === '"') quoted = !quoted;
    else if (c === ',' && !quoted) fields.push('');
    else fields[fields.length - 1] += c;
  }
  return fields;
}
`
} ];
