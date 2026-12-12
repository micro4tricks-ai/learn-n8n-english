// Code exercise of JavaScript week 37 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اجمع ردّ البث من Claude API. اكتب `collect(events)`: ضمّ نص أحداث `content_block_delta` التي نوع `delta` فيها `text_delta`، وضمّ أجزاء `partial_json` في أحداث `input_json_delta` ثم حوّلها من JSON. أعد `{ text, input }`، و`input` تساوي `null` إن لم توجد أجزاء.',
  'Assemble a streamed reply from the Claude API. Write `collect(events)`: join the text of `content_block_delta` events whose `delta` type is `text_delta`, and join the `partial_json` pieces of `input_json_delta` events, then parse them. Return `{ text, input }`, `input` being `null` when there are no pieces.'),
starter: `function collect(events) {
  let text = '';
  for (const e of events) text += e.delta?.text;
  return { text, input: null };
}
`,
check: { test: `const d = delta => ({ type: 'content_block_delta', delta });
expect(collect([{ type: 'message_start' }, d({ type: 'text_delta', text: 'Hel' }), d({ type: 'text_delta', text: 'lo' }), { type: 'message_stop' }]), { text: 'Hello', input: null }, 'text only')
expect(collect([d({ type: 'input_json_delta', partial_json: '{"city": "Ca' }), d({ type: 'input_json_delta', partial_json: 'iro"}' })]), { text: '', input: { city: 'Cairo' } }, 'tool input')` },
hints: [B('تجاهل كل حدث ليس نوعه `content_block_delta`.', 'Skip every event whose type is not `content_block_delta`.'), B('لا تستدعِ `JSON.parse` إلا بعد ضم كل الأجزاء.', 'Call `JSON.parse` only after joining all the pieces.')],
solution: `function collect(events) {
  let text = '', json = '';
  for (const e of events) {
    if (e.type !== 'content_block_delta') continue;
    if (e.delta.type === 'text_delta') text += e.delta.text;
    if (e.delta.type === 'input_json_delta') json += e.delta.partial_json;
  }
  return { text, input: json ? JSON.parse(json) : null };
}
`
} ];
