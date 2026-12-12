// Code exercise of JavaScript week 40 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('في الإضافات تصل الرسائل إلى service worker. اكتب `createRouter(handlers)` التي تعيد دالة غير متزامنة تأخذ `{ type, payload }` وتعيد `{ ok: true, data }` من المعالج المناسب، أو `{ ok: false, error }`: رسالة خطأ المعالج، أو `unknown type`.',
  'In extensions, messages arrive at the service worker. Write `createRouter(handlers)` returning an async function that takes `{ type, payload }` and returns `{ ok: true, data }` from the matching handler, or `{ ok: false, error }`: the handler’s error message, or `unknown type`.'),
starter: `function createRouter(handlers) {
  return async function (message) {
    return handlers[message.type](message.payload);
  };
}
`,
check: { test: `const route = createRouter({ double: async n => n * 2, fail: async () => { throw new Error('boom'); } });
expect(await route({ type: 'double', payload: 4 }), { ok: true, data: 8 }, 'success')
expect(await route({ type: 'fail' }), { ok: false, error: 'boom' }, 'handler error')
expect(await route({ type: 'nope' }), { ok: false, error: 'unknown type' }, 'unknown')
expect(await route({ type: 'toString' }), { ok: false, error: 'unknown type' }, 'inherited names are not handlers')` },
hints: [B('`Object.hasOwn(handlers, message.type)` يفحص أن المعالج معرّف فعلاً.', '`Object.hasOwn(handlers, message.type)` checks that the handler is really yours.'), B('ضع `await` داخل `try` حتى يلتقط `catch` خطأ المعالج.', 'Put `await` inside `try` so `catch` sees the handler’s error.')],
solution: `function createRouter(handlers) {
  return async function (message) {
    if (!Object.hasOwn(handlers, message.type)) return { ok: false, error: 'unknown type' };
    try {
      return { ok: true, data: await handlers[message.type](message.payload) };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  };
}
`
} ];
