// Code exercise of JavaScript week 35 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `parseSSE(text)` لأحداث Server-Sent Events: الأحداث يفصلها سطر فارغ، وسطر `event:` اسم الحدث (الافتراضي `message`)، وأسطر `data:` تُجمع بسطر جديد. تجاهل أسطر التعليق التي تبدأ بـ `:` والأحداث بلا بيانات.',
  'Write `parseSSE(text)` for Server-Sent Events: events are separated by a blank line, an `event:` line names it (`message` by default), and `data:` lines are joined with a newline. Ignore comment lines starting with `:` and events without data.'),
starter: `function parseSSE(text) {
  return text.split('\\n').map(line => ({ event: 'message', data: line }));
}
`,
check: { test: `expect(parseSSE('data: hello\\n\\n'), [{ event: 'message', data: 'hello' }], 'one event')
expect(parseSSE(': ping\\n\\nevent: price\\ndata: {"a": 1}\\n\\ndata: x\\ndata: y\\n\\n'), [{ event: 'price', data: '{"a": 1}' }, { event: 'message', data: 'x\\ny' }], 'three blocks')
expect(parseSSE('event: empty\\n\\n'), [], 'no data')` },
hints: [B('قسّم أولاً إلى كتل بـ `split(\'\\n\\n\')` ثم كل كتلة إلى أسطر.', 'Split into blocks with `split(\'\\n\\n\')`, then each block into lines.'), B('احذف البادئة والمسافة التي بعدها: `line.slice(5).replace(/^ /, \'\')`.', 'Remove the prefix and the space after it: `line.slice(5).replace(/^ /, \'\')`.')],
solution: `function parseSSE(text) {
  const events = [];
  for (const block of text.split('\\n\\n')) {
    let event = 'message';
    const data = [];
    for (const line of block.split('\\n')) {
      if (line.startsWith('event:')) event = line.slice(6).trim();
      if (line.startsWith('data:')) data.push(line.slice(5).replace(/^ /, ''));
    }
    if (data.length) events.push({ event, data: data.join('\\n') });
  }
  return events;
}
`
} ];
