// Code exercise of JavaScript week 42 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('حقن الاعتماديات بلا إطار عمل. اكتب `createOrderService({ repo, mailer, clock })` فيها `place(order)`: ترمي `Error(\'empty order\')` إذا كان `order.total <= 0`، وإلا تحفظ `{ ...order, at: clock() }` بـ `repo.save` (التي تعيد المعرف)، ثم ترسل `mailer.send(order.email, id)`، وتعيد المعرف. فشل الإرسال لا يُفشل الطلب.',
  'Dependency injection without a framework. Write `createOrderService({ repo, mailer, clock })` with `place(order)`: throw `Error(\'empty order\')` when `order.total <= 0`, otherwise save `{ ...order, at: clock() }` with `repo.save` (which returns the id), then call `mailer.send(order.email, id)` and return the id. A failed send does not fail the order.'),
starter: `function createOrderService({ repo, mailer, clock }) {
  return {
    async place(order) {
      return repo.save(order);
    },
  };
}
`,
check: { test: `const saved = [], sent = [];
const service = createOrderService({ repo: { save: async o => saved.push(o) }, mailer: { send: async (to, id) => sent.push([to, id]) }, clock: () => 123 });
expect(await service.place({ email: 'a@x.com', total: 5 }), 1, 'id')
expect(saved, [{ email: 'a@x.com', total: 5, at: 123 }], 'saved with the time')
expect(sent, [['a@x.com', 1]], 'mail sent')
let message = 'no error';
try { await service.place({ total: 0 }); } catch (e) { message = e.message; }
expect(message, 'empty order')
expect(saved.length, 1, 'nothing saved for an empty order')
const offline = createOrderService({ repo: { save: async () => 7 }, mailer: { send: async () => { throw new Error('down'); } }, clock: () => 0 });
expect(await offline.place({ total: 1 }), 7, 'mail failure does not fail the order')` },
hints: [B('لا تستدعِ `Date.now()` مباشرة؛ استخدم `clock` المحقونة.', 'Do not call `Date.now()`; use the injected `clock`.'), B('ضع الإرسال وحده داخل `try ... catch`.', 'Put only the sending inside `try ... catch`.')],
solution: `function createOrderService({ repo, mailer, clock }) {
  return {
    async place(order) {
      if (order.total <= 0) throw new Error('empty order');
      const id = await repo.save({ ...order, at: clock() });
      try {
        await mailer.send(order.email, id);
      } catch {
        // the order is saved; the mail can be sent again later
      }
      return id;
    },
  };
}
`
} ];
