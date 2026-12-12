// Code exercise of JavaScript week 8 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `readOrder(text)`: تحوّل النص من JSON وتعيد الكائن. إذا لم يكن JSON صالحاً ترمي `Error` رسالتها `invalid JSON`، وإذا لم يكن `id` موجوداً ترمي `Error` رسالتها `missing id`.',
  'Write `readOrder(text)`: parse the JSON text and return the object. Throw an `Error` with the message `invalid JSON` when it is not valid JSON, and `missing id` when it has no `id`.'),
starter: `function readOrder(text) {
  return JSON.parse(text);
}
`,
check: { test: `const message = t => { try { readOrder(t); return 'no error'; } catch (e) { return e.message; } };
expect(readOrder('{"id": 7}'), { id: 7 }, 'valid')
expect(readOrder('{"id": 0}'), { id: 0 }, 'id 0 is an id')
expect(message('{oops'), 'invalid JSON')
expect(message('{"total": 3}'), 'missing id')
expect(message('null'), 'missing id')` },
hints: [B('ضع `JSON.parse` وحدها داخل `try`، وارمِ خطأك من `catch`.', 'Put only `JSON.parse` in `try` and throw your own error from `catch`.'), B('لا تستخدم `if (!data.id)` لأن الصفر معرف صالح؛ افحص `data?.id === undefined`.', 'Do not use `if (!data.id)`, zero is a valid id; test `data?.id === undefined`.')],
solution: `function readOrder(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('invalid JSON');
  }
  if (data?.id === undefined) throw new Error('missing id');
  return data;
}
`
} ];
