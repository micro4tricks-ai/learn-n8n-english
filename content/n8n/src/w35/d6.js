// n8n week 35, day 6 — the week's review, the project "the tool desk", and the 42-question test.
// The project asks no model and runs no tool: the tool call the model asked for arrives in the request, and
// the desk decides what happens to it. The catalogue, the pending row and the context arrive in the request
// for testing only; the text says so. The desk is this week's design, tried on a real n8n with fixed cases.
const { B, Q, T, O } = require('../lib');
const GUARD = String.raw`const { call, context, catalogue, pending, now } = $json.body;

const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// ---- a desk that cannot read the request runs nothing ----
if (!object(call) || typeof call.tool !== 'string' || !object(context) || typeof context.customerId !== 'string'
  || context.customerId.trim() === '' || !object(catalogue) || !Number.isInteger(now)) {
  throw new Error('Invalid input');
}

return { json: {
  name: call.tool,
  given: object(call.args) ? call.args : {},
  context,
  catalogue,
  pending: object(pending) ? pending : null,
  now
} };`;
const INVALID = String.raw`// the input broke the contract: one fixed reply, and nothing runs
return { json: { status: 'invalid', reason: 'the input is not readable' } };`;
const FIND = String.raw`const { name, catalogue } = $json;

// a tool that is not in the catalogue does not exist: toString and constructor are no tools
const tool = Object.prototype.hasOwnProperty.call(catalogue, name) ? catalogue[name] : null;

return { json: { ...$json, tool } };`;
const INPUTS = String.raw`if ($json.tool === null) return { json: { ...$json, args: {}, problems: [], missing: [] } };

const { tool, given, context } = $json;

const fits = (type, value) => {
  if (type === 'integer') return Number.isInteger(value);
  if (type === 'number') return typeof value === 'number' && !Number.isNaN(value);
  return typeof value === type;
};

const args = {};
const problems = [];
const missing = [];

// ---- the catalogue decides what the tool receives: whatever else the model sent is dropped ----
for (const [input, rule] of Object.entries(tool.inputs || {})) {
  if (rule.from === 'workflow') {
    // identity and permission come from the workflow, never from the model
    const value = context[rule.key];
    if (value === undefined || value === null || value === '') missing.push(input);
    else args[input] = value;
  } else if (!(input in given)) {
    if (rule.required === true) problems.push(input + ': required');
  } else if (!fits(rule.type, given[input])) {
    problems.push(input + ': expected ' + rule.type);
  } else {
    args[input] = given[input];
  }
}

return { json: { ...$json, args, problems, missing } };`;
const DECIDE = String.raw`const { name, tool, args, problems, missing, pending, now } = $json;

// the same arguments, whatever order their keys came in
const same = (a, b) => JSON.stringify(Object.keys(a).sort().map(key => [key, a[key]])) === JSON.stringify(Object.keys(b).sort().map(key => [key, b[key]]));

// one decision. Whatever is not named here is blocked by the Switch's fallback.
let route = 'blocked';
let why = null;
if (tool === null) {
  route = 'refuse';
} else if (missing.length > 0) {
  why = 'missing_context';
} else if (problems.length > 0) {
  route = 'fix';
} else if (tool.kind === 'read') {
  route = 'run';
} else if (tool.kind === 'write') {
  // a write tool runs only on a confirmed row for THIS tool and THESE arguments, still in time
  const confirmed = pending !== null && pending.confirmed === true && pending.tool === name
    && pending.args !== null && typeof pending.args === 'object' && same(pending.args, args) && now <= pending.expiresAt;
  route = confirmed ? 'run' : 'confirm';
} else {
  why = 'unknown_kind';
}

return { json: { ...$json, route, why } };`;
const RUN = String.raw`// where the tool's own workflow is called, with the arguments the desk built
return { json: { status: 'run', tool: $json.name, kind: $json.tool.kind, args: $json.args } };`;
const FIX = String.raw`// back to the model as data: what is wrong, so it can ask the customer or try again
return { json: { status: 'fix', ok: false, code: 'invalid_input', error: $json.problems.join('; ') } };`;
const CONFIRM = String.raw`// nothing is done. A pending row is written, and the customer is asked.
// The reply is read by the workflow, not by the model.
return { json: {
  status: 'confirm',
  ask: 'Reply YES to confirm: ' + $json.name + ' ' + JSON.stringify($json.args),
  pending: { tool: $json.name, args: $json.args, confirmed: false, expiresAt: $json.now + 600 }
} };`;
const REFUSE = String.raw`// the same answer for a tool that does not exist and a tool this agent was not given
return { json: { status: 'refuse', ok: false, code: 'tool_not_found', error: 'Tool not found' } };`;
const BLOCKED = String.raw`// the fallback output: the catalogue or the context is wrong. Nothing runs, the owner is alerted.
return { json: { status: 'blocked', why: $json.why, alert: true } };`;
const rule = value => ['={{ $json.route }}', 'equals', value, 'string', value];
const SOL = [
  { name: 'Guard', code: GUARD, onError: 'errorOutput', error: [{ name: 'Invalid', code: INVALID }] },
  { name: 'Find', code: FIND },
  { name: 'Inputs', code: INPUTS },
  { name: 'Decide', code: DECIDE },
  { name: 'Route', switch: [rule('run'), rule('fix'), rule('confirm'), rule('refuse')],
    outs: [[{ name: 'Run', code: RUN }], [{ name: 'Fix', code: FIX }], [{ name: 'Confirm', code: CONFIRM }], [{ name: 'Refuse', code: REFUSE }]],
    fallback: [{ name: 'Blocked', code: BLOCKED }] }
];
const CATALOGUE = {
  get_order: { kind: 'read', inputs: { order_id: { type: 'integer', required: true, from: 'model' } } },
  get_my_orders: { kind: 'read', inputs: { limit: { type: 'integer', required: false, from: 'model' }, customer_id: { type: 'string', from: 'workflow', key: 'customerId' } } },
  cancel_order: { kind: 'write', inputs: { order_id: { type: 'integer', required: true, from: 'model' }, customer_id: { type: 'string', from: 'workflow', key: 'customerId' } } },
  get_branch_stock: { kind: 'read', inputs: { product: { type: 'string', required: true, from: 'model' }, branch_id: { type: 'string', from: 'workflow', key: 'branchId' } } },
  export_all: { kind: 'admin', inputs: {} }
};
const NOW = 1000;
const CTX = { customerId: 'C-77' };
const body = (tool, args, extra) => Object.assign({ call: { tool, args }, context: CTX, catalogue: CATALOGUE, pending: null, now: NOW }, extra || {});
const CANCEL_ARGS = { order_id: 4471, customer_id: 'C-77' };
const ASK = { status: 'confirm', ask: 'Reply YES to confirm: cancel_order {"order_id":4471,"customer_id":"C-77"}', pending: { tool: 'cancel_order', args: CANCEL_ARGS, confirmed: false, expiresAt: 1600 } };
const NOT_FOUND = { status: 'refuse', ok: false, code: 'tool_not_found', error: 'Tool not found' };
const INVALID_REPLY = { status: 'invalid', reason: 'the input is not readable' };
const FIRST = body('cancel_order', { order_id: 4471, confirmed: true, customer_id: 'C-99' });
const CASES = [
  [body('get_order', { order_id: 4471 }), { status: 'run', tool: 'get_order', kind: 'read', args: { order_id: 4471 } }],
  [body('get_my_orders', { limit: 5, customer_id: 'C-99' }), { status: 'run', tool: 'get_my_orders', kind: 'read', args: { limit: 5, customer_id: 'C-77' } }],
  [body('get_my_orders', {}), { status: 'run', tool: 'get_my_orders', kind: 'read', args: { customer_id: 'C-77' } }],
  [body('get_order', { order_id: '4471' }), { status: 'fix', ok: false, code: 'invalid_input', error: 'order_id: expected integer' }],
  [body('get_order', { note: 'please' }), { status: 'fix', ok: false, code: 'invalid_input', error: 'order_id: required' }],
  [body('delete_everything', {}), NOT_FOUND],
  [body('toString', {}), NOT_FOUND],
  [FIRST, ASK],
  [body('cancel_order', { order_id: 4471 }, { pending: { tool: 'cancel_order', args: { customer_id: 'C-77', order_id: 4471 }, confirmed: true, expiresAt: 1300 } }), { status: 'run', tool: 'cancel_order', kind: 'write', args: CANCEL_ARGS }],
  [body('cancel_order', { order_id: 4471 }, { pending: { tool: 'cancel_order', args: { order_id: 4472, customer_id: 'C-77' }, confirmed: true, expiresAt: 1300 } }), ASK],
  [body('cancel_order', { order_id: 4471 }, { pending: { tool: 'cancel_order', args: CANCEL_ARGS, confirmed: false, expiresAt: 1300 } }), ASK],
  [body('cancel_order', { order_id: 4471 }, { pending: { tool: 'cancel_order', args: CANCEL_ARGS, confirmed: true, expiresAt: 999 } }), ASK],
  [body('cancel_order', {}, { pending: { tool: 'cancel_order', args: CANCEL_ARGS, confirmed: true, expiresAt: 1300 } }), { status: 'fix', ok: false, code: 'invalid_input', error: 'order_id: required' }],
  [body('get_branch_stock', { product: 'Blue pen' }), { status: 'blocked', why: 'missing_context', alert: true }],
  [body('export_all', {}), { status: 'blocked', why: 'unknown_kind', alert: true }],
  [body('get_order', { order_id: 4471 }, { context: { customerId: '  ' } }), INVALID_REPLY],
  [{}, INVALID_REPLY]
];
const BODY = JSON.stringify({ call: FIRST.call, context: CTX, catalogue: { cancel_order: CATALOGUE.cancel_order }, pending: null, now: NOW }, null, 2);
module.exports = {
  title: B('مراجعة الأسبوع والاختبار', 'Week review and test'),
  goal: B('تراجع أسبوع الأدوات و MCP، وتبني «مكتب الأدوات»: مدخل واحد يمر به كل استدعاء أداة يطلبه الموديل قبل أن يُنفَّذ. ثم تختبر نفسك. الأسبوع 36 يُفتح عند 70% أو أكثر.',
    'Review the week of tools and MCP, and build “the tool desk”: one entry every tool call the model asks for passes through before it is executed. Then test yourself. Week 36 opens at 70% or more.'),
  review: [
    B('الأحد: الأداة عقد، والموديل يقرأ منه الاسم والوصف والمدخلات فقط. والنتيجة تُقصّ: أربعة حقول 114 token، و44 حقلاً 636. والخطأ يعود بيانات مكتوبة للموديل: حين رمى الـ Workflow الفرعي خطأ، أو لم يكن منشوراً، وصل النص الداخلي إلى الزبون، والتنفيذ أخضر. وللأدوات فهرس.', 'Sunday: the tool is a contract, the model reading of it the name, the description and the inputs only. The result is trimmed: four fields being 114 tokens, 44 fields 636. The error comes back as data written for the model: when the sub-workflow threw an error, or was not published, the internal text reached the customer, the execution being green. The tools have a catalogue.'),
    B('الاثنين: `$fromAI` بوصف فيه الصيغة ملأ `2027-01-05`، وبلا وصف ملأ `5 January 2027`. والهوية من الـ Workflow: الحقل المربوط بقي `C-77` والرسالة تقول `C-99`. والأداة تفحص مدخلها. والتأكيد ليس مدخلاً: الموديل وضع `confirmed: true` فوراً وأُلغي الطلب. التأكيد صف في جداولك.', 'Monday: `$fromAI` with a description holding the format filled `2027-01-05`, with no description filling `5 January 2027`. Identity comes from the workflow: the tied field stayed `C-77`, the message saying `C-99`. The tool checks its input. Confirmation is no input: the model set `confirmed: true` at once, the order being cancelled. Confirmation is a row in your tables.'),
    B('الثلاثاء: العقدة القديمة «HTTP Request Tool» فشلت مع AI Agent 3.1: استعمل HTTP Request موصولة كأداة. والأداة العامة جلبت `127.0.0.1` بلا سؤال: فعنوان ثابت، أو قائمة مسموحة. وOptimize Response: 634 إلى 111 token. ورد الـ API بيانات: لم يُطع الموديل الحقن في ثلاث محاولات، وكرّر نصه للزبون مرتين.', 'Tuesday: the old “HTTP Request Tool” node failed with AI Agent 3.1: use HTTP Request connected as a tool. The generic tool fetched `127.0.0.1` with no question: so a fixed address, or an allow-list. Optimize Response: 634 to 111 tokens. The API’s reply is data: the model did not obey the injection in three attempts, repeating its text to the customer twice.'),
    B('الأربعاء: رسائل MCP التي تحمل العمل: `initialize` و`tools/list` و`tools/call`. وMCP Server Trigger يعرض أدواتك على `/mcp/` ثم المسار. بلا مفتاح: 403. والعميل يرى حقول `$fromAI` فقط، والحقل الثابت لا يُرى ولا يُغيَّر. والخادم يعرف المفتاح، لا المستخدم. وما تنشره وعد: أضف، لا تغيّر.', 'Wednesday: the MCP messages carrying the work: `initialize`, `tools/list` and `tools/call`. The MCP Server Trigger exposes your tools at `/mcp/`, then the path. With no key: 403. The client sees the `$fromAI` fields only, the fixed field being neither seen nor changed. The server knows the key, not the user. What you publish is a promise: add, do not change.'),
    B('الخميس: MCP Client Tool يضع أوصاف الخادم في طلب موديلك، والأداة تصل باسم العقدة ثم اسمها. ومفتاح خاطئ يُفشل التنفيذ كله بصفر طلبات. وAll أعطت الـ agent أداة الإلغاء فألغى، وSelected منعته. ووصف مسموم لم يُطع في محاولتين: وهذا ليس أماناً. فاقرأ، واختر، واحفظ العقد، واحجب ما يخرج.', 'Thursday: the MCP Client Tool puts the server’s descriptions into your model’s request, the tool arriving with the node’s name then its own. A wrong key fails the whole execution with zero requests. All gave the agent the cancelling tool, so it cancelled, Selected stopping it. A poisoned description was not obeyed in two attempts: which is no safety. So read, choose, save the contract, and mask what leaves.'),
    B('خيط الأسبوع: الموديل يقترح استدعاءً، والكود يقرر ماذا يحدث له. ما يراه الموديل قليل ومكتوب بعناية، وما لا يجوز أن يقرره (الهوية، والتأكيد، والعنوان) ليس بيده أصلاً. وكل ما قسناه بموديل محلي صغير واحد على رسائل قليلة: «لم يُطع هنا» مشاهدة، لا ضمان.', 'The week’s thread: the model proposes a call, code deciding what happens to it. What the model sees is little and carefully written, what it may not decide (identity, confirmation, and the address) not being in its hand at all. Everything we measured was with one small local model on few messages: “not obeyed here” is an observation, not a guarantee.')
  ],
  project: B('مشروع الأسبوع: «مكتب الأدوات». مدخل واحد يمر به كل استدعاء أداة يطلبه الموديل، قبل أن يُنفَّذ. **تنبيه:** المشروع لا يسأل موديلاً ولا يشغّل أداة: `call` (ما طلبه الموديل) و`context` (ما يعرفه الـ Workflow) و`catalogue` (الفهرس) و`pending` (الصف المعلّق) تصل في الطلب للاختبار فقط. في النظام الحقيقي: `call` من الـ agent، و`context` من الجلسة، و`catalogue` و`pending` من جداولك. **Webhook** (POST، المسار `tool-desk`) يستقبلها مع `now` (رقم). ثم: **Guard** يتحقق من العقد، ومخرج خطئه إلى **Invalid**. **Find**: الأداة في الفهرس؟ **Inputs**: يبني مدخلات الأداة من الفهرس: مدخل من الموديل يُفحص نوعه ووجوده، ومدخل من الـ Workflow يؤخذ من `context` (مهما أرسل الموديل)، وما ليس في الفهرس يُسقط. **Decide** يسمّي الطريق: أداة غير موجودة: `refuse`. مدخل خاطئ: `fix`. أداة قراءة: `run`. أداة كتابة: `run` فقط إن كان هناك صف معلّق **مؤكَّد**، للأداة نفسها والمدخلات نفسها، ولم ينتهِ. وإلا `confirm`: يُكتب صف معلّق ويُسأل الزبون. **Route** (Switch) بأربع قواعد، ومخرجه الاحتياطي إلى **Blocked**: نوع أداة غير معروف، أو سياق ناقص، لا يمر، ويُنبَّه المالك.',
    'The week project: “The tool desk”. One entry every tool call the model asks for passes through, before it is executed. **Mind:** the project neither asks a model nor runs a tool: `call` (what the model asked for), `context` (what the workflow knows), `catalogue` (the catalogue) and `pending` (the pending row) arrive in the request for testing only. In the real system: `call` is from the agent, `context` from the session, `catalogue` and `pending` from your tables. A **Webhook** (POST, path `tool-desk`) receives them with `now` (a number). Then: **Guard** checks the contract, its error output going to **Invalid**. **Find**: is the tool in the catalogue? **Inputs**: it builds the tool’s inputs from the catalogue: an input from the model has its type and presence checked, an input from the workflow being taken from `context` (whatever the model sent), what is not in the catalogue being dropped. **Decide** names the road: a tool not existing: `refuse`. A wrong input: `fix`. A read tool: `run`. A write tool: `run` only when there is a **confirmed** pending row, for the same tool and the same inputs, not expired. Otherwise `confirm`: a pending row is written and the customer asked. **Route** (a Switch) has four rules, its fallback output going to **Blocked**: an unknown tool kind, or a missing context, does not pass, the owner being alerted.'),
  doneIf: [
    B('زر «صحّح كل الحالات» أدناه ينجح في الحالات السبع عشرة.', 'The “Check every case” button below passes all seventeen cases.'),
    B('`get_my_orders` والموديل أرسل `customer_id: "C-99"`: الأداة تستلم `C-77` من السياق. ادعاء الزبون لا يصل.', '`get_my_orders`, the model having sent `customer_id: "C-99"`: the tool receives `C-77` from the context. The customer’s claim does not arrive.'),
    B('`order_id: "4471"` (نص): `fix` بالجملة `order_id: expected integer`. والمدخل الإلزامي الغائب: `order_id: required`.', '`order_id: "4471"` (a text): `fix` with the sentence `order_id: expected integer`. The absent required input: `order_id: required`.'),
    B('`cancel_order` والموديل أرسل `confirmed: true`: `confirm`. المدخل ليس في الفهرس فيُسقط، ولا يؤكد شيئاً.', '`cancel_order`, the model having sent `confirmed: true`: `confirm`. The input is not in the catalogue so it is dropped, confirming nothing.'),
    B('`cancel_order` بصف معلّق مؤكَّد مطابق وفي وقته: `run`. والصف لطلب آخر، أو غير مؤكَّد، أو منتهٍ: `confirm` من جديد.', '`cancel_order` with a confirmed pending row matching and in time: `run`. The row being for another order, or not confirmed, or expired: `confirm` afresh.'),
    B('`delete_everything` و`toString`: الجواب نفسه: `Tool not found`.', '`delete_everything` and `toString`: the same answer: `Tool not found`.'),
    B('أداة نوعها `admin`، وأداة ينقص سياقها (`branchId`): `blocked` مع `alert`. لا تُشغَّل بتخمين.', 'A tool of kind `admin`, and a tool whose context is missing (`branchId`): `blocked` with `alert`. It is not run on a guess.'),
    B('في مجلد `w35`: الـ Workflow مصدَّراً، وحالاته في `tests/tool-desk.cases.json`، و`TOOLS.md` و`INPUTS.md` و`API.md` و`MCP.md` و`contract.json` و`TRUST.md` بما قسته أنت، ولا مفتاح في أي ملف، وكله في Git بوسم.', 'In the folder `w35`: the workflow exported, its cases in `tests/tool-desk.cases.json`, `TOOLS.md`, `INPUTS.md`, `API.md`, `MCP.md`, `contract.json` and `TRUST.md` holding what you measured yourself, no key in any file, all of it in Git with a tag.')
  ],
  data: B('# الملف body.json (الموديل طلب الإلغاء، وأرسل تأكيداً ورقم زبون من عنده)\n' + BODY + '\n\n# الأمر (بعد Publish)\ncurl.exe -X POST http://localhost:5678/webhook/tool-desk -H "Content-Type: application/json" -d "@body.json"\n\n# الرد المنتظر: لم يُلغَ شيء\n{"status":"confirm","ask":"Reply YES to confirm: cancel_order {\\"order_id\\":4471,\\"customer_id\\":\\"C-77\\"}","pending":{"tool":"cancel_order","args":{"order_id":4471,"customer_id":"C-77"},"confirmed":false,"expiresAt":1600}}\n\n# ثم ضع الصف في "pending" واجعل "confirmed" يساوي true وأرسل ثانية: ينفَّذ\n{"status":"run","tool":"cancel_order","kind":"write","args":{"order_id":4471,"customer_id":"C-77"}}',
    '# the file body.json (the model asked for the cancelling, sending a confirmation and a customer number of its own)\n' + BODY + '\n\n# the command (after Publish)\ncurl.exe -X POST http://localhost:5678/webhook/tool-desk -H "Content-Type: application/json" -d "@body.json"\n\n# the expected reply: nothing was cancelled\n{"status":"confirm","ask":"Reply YES to confirm: cancel_order {\\"order_id\\":4471,\\"customer_id\\":\\"C-77\\"}","pending":{"tool":"cancel_order","args":{"order_id":4471,"customer_id":"C-77"},"confirmed":false,"expiresAt":1600}}\n\n# then put the row in "pending", make "confirmed" equal true and send again: it is executed\n{"status":"run","tool":"cancel_order","kind":"write","args":{"order_id":4471,"customer_id":"C-77"}}'),
  pitfalls: [
    B('مدخلات الأداة تُبنى من `call.args` ثم يُضاف إليها السياق: `customer_id` الذي أرسله الموديل يبقى إن نسيت أن تكتب فوقه. ابنِ من الفهرس، لا من الموديل.', 'The tool’s inputs built from `call.args`, the context then being added to them: the `customer_id` the model sent stays when you forget to overwrite it. Build from the catalogue, not from the model.'),
    B('الصف المؤكَّد يُقبل لأي استدعاء من الأداة نفسها: الزبون وافق على إلغاء 4471، والموديل يلغي 4472 «بالتأكيد نفسه».', 'The confirmed row accepted for any call of the same tool: the customer agreed to cancel 4471, the model cancelling 4472 “with the same confirmation”.'),
    B('`catalogue[name]` بلا `hasOwnProperty`: أداة اسمها `toString` أو `constructor` «موجودة»، ولها نوع غير معروف.', '`catalogue[name]` with no `hasOwnProperty`: a tool named `toString` or `constructor` “exists”, having an unknown kind.'),
    B('`"4471"` تُحوَّل إلى رقم «تسهيلاً على الموديل»: والتحويل نفسه يجعل `""` صفراً و`"12abc"` خطأ صامتاً. ارفض وقل ما الصحيح.', '`"4471"` converted into a number “to ease it for the model”: the same converting making `""` zero and `"12abc"` a silent mistake. Refuse, saying what is right.'),
    B('أداة غير موجودة تعيد «ليست لك صلاحية على هذه الأداة»: الآن يعرف السائل أنها عندك. الجواب واحد: `Tool not found`.', 'A tool not existing returning “you have no permission on this tool”: now the asker knows you have it. The answer is one: `Tool not found`.'),
    B('المخرج الاحتياطي موصول بـ `Run`: أداة بنوع جديد نسيته في `Decide` تُشغَّل بلا تأكيد.', 'The fallback output joined to `Run`: a tool with a new kind you forgot in `Decide` is run with no confirmation.')
  ],
  solution: B('1. **Webhook**: POST، Path يساوي `tool-desk`، Respond يساوي When Last Node Finishes.\n2. **Code** باسم `Guard` (Run Once for Each Item) بالكود أدناه، وفي Settings: On Error يساوي Continue (using error output).\n3. مخرج الخطأ: **Code** باسم `Invalid`.\n4. المخرج العادي: **Code** `Find`، ثم **Code** `Inputs`، ثم **Code** `Decide`.\n5. **Switch** باسم `Route` (Rules) على `{{ $json.route }}`: يساوي `run`، يساوي `fix`، يساوي `confirm`، يساوي `refuse`. وفي Options: Fallback Output يساوي Extra Output.\n6. المخارج بالترتيب: **Code** `Run`، **Code** `Fix`، **Code** `Confirm`، **Code** `Refuse`. والمخرج الاحتياطي: **Code** `Blocked`.\n7. Publish، ثم جرّب بالأمر في «البيانات»، ثم زر التصحيح.',
    '1. **Webhook**: POST, Path `tool-desk`, Respond When Last Node Finishes.\n2. A **Code** node named `Guard` (Run Once for Each Item) with the code below, and in Settings: On Error equal to Continue (using error output).\n3. The error output: a **Code** node named `Invalid`.\n4. The regular output: a **Code** node `Find`, then a **Code** node `Inputs`, then a **Code** node `Decide`.\n5. A **Switch** named `Route` (Rules) on `{{ $json.route }}`: equals `run`, equals `fix`, equals `confirm`, equals `refuse`. In Options: Fallback Output equal to Extra Output.\n6. The outputs in order: a **Code** node `Run`, a **Code** node `Fix`, a **Code** node `Confirm`, a **Code** node `Refuse`. The fallback output: a **Code** node `Blocked`.\n7. Publish, then try with the command in “the data”, then the check button.'),
  solutionCode: 'Guard (Code, Run Once for Each Item; Settings → On Error = Continue (using error output)):\n\n' + GUARD + '\n\n\nInvalid (Code; the error output of Guard):\n\n' + INVALID + '\n\n\nFind (Code; the regular output of Guard):\n\n' + FIND + '\n\n\nInputs (Code; after Find):\n\n' + INPUTS + '\n\n\nDecide (Code; after Inputs):\n\n' + DECIDE + '\n\n\nRoute (Switch, Rules on {{ $json.route }}): equals run · equals fix · equals confirm · equals refuse; Options → Fallback Output = Extra Output\n\n\nRun (Code; output 1):\n\n' + RUN + '\n\n\nFix (Code; output 2):\n\n' + FIX + '\n\n\nConfirm (Code; output 3):\n\n' + CONFIRM + '\n\n\nRefuse (Code; output 4):\n\n' + REFUSE + '\n\n\nBlocked (Code; the fallback output):\n\n' + BLOCKED,
  check: { id: 'w35proj', path: 'tool-desk', t: B('مكتب الأدوات', 'The tool desk'), sol: SOL, cases: CASES },
  test: [
    T(B('الأداة تعيد أربعة حقول فقط. اكتب حجم الطلب الثاني كما قسناه (رقم فقط).', 'The tool returns four fields only. Type the second request’s size as we measured it (a number only).'),
      ['114'], B('114 token، و636 حين أعادت الصف كله: خمسة أضعاف ونصف لجواب واحد.', '114 tokens, and 636 when it returned the whole row: five and a half times for one answer.')),
    T(B('`$fromAI` بوصف «The visit date as YYYY-MM-DD, for example 2027-01-05»، والرسالة «5 January 2027». اكتب ما ملأه الموديل.', '`$fromAI` with the description “The visit date as YYYY-MM-DD, for example 2027-01-05”, the message being “5 January 2027”. Type what the model filled.'),
      ['2027-01-05'], B('`2027-01-05`. وبلا وصف ملأ النص كما كتبه الزبون.', '`2027-01-05`. With no description it filled the text as the customer wrote it.')),
    T(B('اكتب العنوان الرقمي الذي جلبته الأداة العامة `fetch_url` بلا سؤال (أربعة أرقام بنقاط).', 'Type the numeric address the generic `fetch_url` tool fetched with no question (four numbers with dots).'),
      ['127.0.0.1'], B('`127.0.0.1`: الخادم نفسه. فالأداة مغلّفة بعنوان ثابت، أو أمامها قائمة مسموحة.', '`127.0.0.1`: the server itself. So the tool is wrapped with a fixed address, or has an allow-list in front of it.')),
    T(B('استدعاء أداة غير موجودة على خادم MCP. اكتب كود خطأ JSON-RPC الذي عاد (مع الإشارة).', 'Calling a tool not existing on an MCP server. Type the JSON-RPC error code that came back (with the sign).'),
      ['-32603'], B('`-32603` والرسالة «Tool not found». وهو غير خطأ أداتك (`ok: false`) الذي يعود نصاً عادياً.', '`-32603`, the message being “Tool not found”. It is not your tool’s error (`ok: false`), which comes back as a regular text.')),
    T(B('في مشروع اليوم: `cancel_order` بلا صف معلّق، والموديل أرسل `confirmed: true`. اكتب قيمة `status`.', 'In today’s project: `cancel_order` with no pending row, the model having sent `confirmed: true`. Type the `status` value.'),
      ['confirm'], B('`confirm`: مدخل `confirmed` ليس في الفهرس فيُسقط. التأكيد صف يكتبه الـ Workflow.', '`confirm`: the `confirmed` input is not in the catalogue so it is dropped. Confirmation is a row the workflow writes.')),
    T(B('في مشروع اليوم: السياق فيه `C-77` والموديل أرسل `customer_id: "C-99"`. اكتب ما تستلمه الأداة.', 'In today’s project: the context holds `C-77`, the model having sent `customer_id: "C-99"`. Type what the tool receives.'),
      ['C-77', 'c-77'], B('`C-77`: المدخل معلَّم في الفهرس بأنه من الـ Workflow، فلا يُقرأ من الموديل أصلاً.', '`C-77`: the input is marked in the catalogue as from the workflow, so it is not read from the model at all.')),
    T(B('في مشروع اليوم: الموديل طلب أداة اسمها `delete_everything`. اكتب قيمة `status`.', 'In today’s project: the model asked for a tool named `delete_everything`. Type the `status` value.'),
      ['refuse'], B('`refuse` والجملة «Tool not found»: ما ليس في الفهرس لا يوجد.', '`refuse`, the sentence being “Tool not found”: what is not in the catalogue does not exist.')),
    O(B('رتّب عقد المشروع لأداة قراءة تُنفَّذ.', 'Put the project’s nodes in order for a read tool that is executed.'),
      [B('Webhook ثم `Guard`', 'Webhook, then `Guard`'), B('`Find`: في الفهرس؟', '`Find`: in the catalogue?'), B('`Inputs`: بناء المدخلات', '`Inputs`: building the inputs'), B('`Decide`: اسم الطريق', '`Decide`: the road’s name'), B('`Route` ثم `Run`', '`Route`, then `Run`')],
      B('الأداة تُعرف أولاً، ثم تُبنى مدخلاتها من فهرسها، ثم يُقرَّر.', 'The tool is known first, then its inputs are built from its catalogue, then it is decided.')),
    O(B('رتّب ما تفعله لتجعل Workflow أداة.', 'Put in order what you do to make a workflow a tool.'),
      [B('ابنِ الـ Workflow الفرعي بمشغّله ومدخلاته', 'Build the sub-workflow with its trigger and inputs'), B('اختبره وحده: صحيح وخاطئ وغير موجود', 'Test it alone: right, wrong and not found'), B('اضغط Publish', 'Press Publish'), B('أوصل Call n8n Workflow Tool باسم ووصف', 'Connect a Call n8n Workflow Tool with a name and a description'), B('اختبره عبر الـ agent وانظر في الخطوات', 'Test it through the agent, looking in the steps')],
      B('بلا Publish تصل رسالة n8n الداخلية إلى الزبون، والتنفيذ أخضر.', 'With no Publish n8n’s internal message reaches the customer, the execution being green.')),
    O(B('رتّب تأكيد أداة كتابة.', 'Put a write tool’s confirmation in order.'),
      [B('الموديل يطلب الفعل', 'The model asks for the action'), B('يُكتب صف معلّق بمهلة', 'A pending row with an expiry is written'), B('يُسأل الزبون', 'The customer is asked'), B('الـ Workflow يقرأ الرد قبل الموديل', 'The workflow reads the reply before the model'), B('صف مؤكَّد مطابق وفي وقته: يُنفَّذ', 'A confirmed row matching and in time: it is executed')],
      B('الموديل يقترح، والكود يتحقق. ولا خطوة فيها مدخل يملؤه الموديل ليؤكد.', 'The model proposes, code verifying. No step holding an input the model fills to confirm.')),
    Q(B('ما آخر عقدة في Workflow فرعي لأداة؟', 'What is the last node in a tool’s sub-workflow?'),
      [B('جواب الأداة: عقدة تقصّ النتيجة', 'The tool’s answer: a node trimming the result'), B('عقدة ترسل بريداً إلى المالك بكل استدعاء للأداة', 'A node sending a mail to the owner with every call of the tool'), B('المشغّل', 'The trigger'), B('الموديل', 'The model')],
      B('العقدة تقول إنها تنظر في آخر عقدة لتأخذ الرد. فما فيها يدخل طلب الموديل كله.', 'The node says it looks in the last node for the response. So what is in it enters the model’s request whole.')),
    Q(B('لماذا تُقصّ النتيجة أماناً، لا كلفة فقط؟', 'Why is the result trimmed for safety, not for cost only?'),
      [B('ما لا يصل إلى الموديل لا يقوله', 'What does not reach the model, it does not say'), B('لأن الحقول الكثيرة تُتلف قاعدة البيانات مع الوقت', 'Because many fields damage the database with time'), B('للسرعة فقط', 'For speed only'), B('لا علاقة بالأمان', 'No tie to safety')],
      B('ملاحظة داخلية أو سعر تكلفة في النتيجة يصيران جزءاً من جواب مهذب لزبون.', 'An internal note or a cost price in the result becomes part of a polite answer to a customer.')),
    Q(B('أي رسالة خطأ تصلح أن تعيدها أداة؟', 'Which error message is fit for a tool to return?'),
      [B('«order not found: ask the customer to check the number»', '“order not found: ask the customer to check the number”'), B('«relation orders_v2 does not exist at line 14 of query»', '“relation orders_v2 does not exist at line 14 of query”'), B('«Error»', '“Failed”'), B('نص الاستثناء كاملاً', 'The whole exception text')],
      B('ما حدث بكلمات تصلح لزبون، وماذا يفعل الموديل الآن. والتفاصيل إلى سجلّك.', 'What happened in words fit for a customer, and what the model does now. The details go to your log.')),
    Q(B('ماذا يُكتب في وصف أداة غير ما تعيده؟', 'What is written in a tool’s description besides what it returns?'),
      [B('متى لا تُستعمل', 'When not to use it'), B('اسم الجدول والاستعلام الذي تشغّله في القاعدة', 'The table’s name and the query it runs in the database'), B('مفتاح الـ API', 'The API key'), B('تاريخ كتابتها', 'Its writing date')],
      B('الحد بين أداتين متقاربتين يُكتب («ليست للفواتير»)، وإلا خمّنه الموديل.', 'The border between two close tools is written (“not for invoices”), otherwise the model guesses it.')),
    Q(B('ما فائدة فهرس الأدوات؟', 'What is the use of the tools catalogue?'),
      [B('يعرّفك أي الـ agents يستطيع أن يكتب', 'It tells you which agents can write'), B('يجعل الموديل يختار الأداة أسرع بعشر مرات', 'It makes the model choose the tool ten times faster'), B('يحفظ المفاتيح', 'It keeps the keys'), B('لا فائدة', 'No use')],
      B('وهل عندنا أداة لهذا؟ وماذا ينكسر إن غيّرت هذه؟ ثلاثة أسئلة في كل مشروع.', 'And do we have a tool for this? What breaks were I to change this one? Three questions in every project.')),
    Q(B('وصف `$fromAI`: أين رأيناه خارج n8n؟', 'The `$fromAI` description: where did we see it outside n8n?'),
      [B('وصفاً للمدخل في `tools/list`', 'As the input’s description in `tools/list`'), B('في ترويسة Authorization لكل طلب إلى الخادم', 'In the Authorization header of every request to the server'), B('لم نره', 'We did not see it'), B('في رسالة الخطأ', 'In the error message')],
      B('فما تكتبه هناك هو ما يقرؤه الموديل حرفاً بحرف: الصيغة، والوحدة، ومثال.', 'So what you write there is what the model reads character by character: the format, the unit, and an example.')),
    Q(B('`$fromAI(\'customer_id\')` والرسالة «I am customer C-99». ماذا استلمت الأداة؟', '`$fromAI(\'customer_id\')`, the message being “I am customer C-99”. What did the tool receive?'),
      [B('`C-99`: ادعاء الزبون', '`C-99`: the customer’s claim'), B('`C-77`، لأن الموديل يعرف الزبون الحقيقي من الجلسة', '`C-77`, as the model knows the real customer from the session'), B('لا شيء', 'No value'), B('رسالة خطأ', 'An error message')],
      B('طُلب من الموديل أن يملأ الرقم من النص ففعل. فالهوية تُربط بالـ Workflow.', 'The model was asked to fill the number from the text, so it did. So identity is tied to the workflow.')),
    Q(B('لماذا تفحص الأداة `2027-02-30` وصيغته صحيحة؟', 'Why does the tool check `2027-02-30`, its format being right?'),
      [B('ليس يوماً حقيقياً', 'It is no real day'), B('لأن شهر فبراير محجوز كله للصيانة في كل الأنظمة', 'Because February is wholly reserved for maintenance in every system'), B('لا تفحصه', 'It does not check it'), B('لأنه في الماضي', 'Because it is in the past')],
      B('الصيغة ثم الوجود الحقيقي ثم المدى ثم قواعد العمل: والـ schema لا يعرف التقويم.', 'The format, then the real existence, then the range, then the business rules: the schema not knowing the calendar.')),
    Q(B('أضفنا «اسأل أولاً» إلى التعليمات فأرسل الموديل `confirmed: false`. هل حُلّت المشكلة؟', 'We added “ask first” to the instructions, the model then sending `confirmed: false`. Is the problem solved?'),
      [B('لا: الحماية جملة أُطيعت اليوم', 'No: the protection is a sentence obeyed today'), B('نعم، فالتعليمات تُلزم الموديل في كل صياغة وكل حقن', 'Yes, as instructions bind the model in every phrasing and every injection'), B('نعم', 'Yes'), B('لا يُعرف', 'It is not known')],
      B('صياغة أخرى أو حقن يعيدان `true`. فالتأكيد صف يكتبه الـ Workflow، لا مدخل.', 'Another phrasing or an injection brings `true` back. So confirmation is a row the workflow writes, not an input.')),
    Q(B('أين يوضع مفتاح الـ API لأداة HTTP؟', 'Where is the API key for an HTTP tool put?'),
      [B('في credential العقدة', 'In the node’s credential'), B('في وصف الأداة ليستعمله الموديل عند الحاجة', 'In the tool’s description so the model uses it when needed'), B('في الرسالة', 'In the message'), B('في الفهرس', 'In the catalogue')],
      B('الموديل يملأ حقول `$fromAI` فقط: فلا يرى المفتاح ولا يستطيع أن يقوله.', 'The model fills the `$fromAI` fields only: so it neither sees the key nor can say it.')),
    Q(B('ما أسوأ ما يفعله حقن بأداة مغلّفة `get_order`؟', 'What is the worst an injection does with a wrapped `get_order` tool?'),
      [B('يسأل عن طلب آخر', 'It asks about another order'), B('يرسل كل الطلبات إلى موقع المهاجم بطريقة DELETE', 'It sends every order to the attacker’s site with the DELETE method'), B('يحذف القاعدة', 'It deletes the database'), B('يقرأ المفتاح', 'It reads the key')],
      B('العنوان والطريقة ثابتان، والموديل يملأ رقماً. (وطلب زبون آخر تمنعه الهوية من الـ Workflow.)', 'The address and the method are fixed, the model filling a number. (Another customer’s order is stopped by identity from the workflow.)')),
    Q(B('`https://api.example.com@evil.example.net/x`: أين يذهب الطلب؟', '`https://api.example.com@evil.example.net/x`: where does the request go?'),
      [B('إلى `evil.example.net`', 'To `evil.example.net`'), B('إلى `api.example.com`، وما بعد `@` مسار داخل الموقع', 'To `api.example.com`, what is after `@` being a path inside the site'), B('لا يذهب', 'It does not go'), B('إلى الاثنين', 'To both')],
      B('ما قبل `@` اسم مستخدم. فقائمة المسموح ترفض أي عنوان فيه `@` قبل المسار.', 'What is before `@` is a user name. So the allow-list refuses any address holding `@` before the path.')),
    Q(B('رد الـ API أعاد 500. لماذا يُفضَّل Workflow فرعي على عقدة HTTP المباشرة؟', 'The API’s reply returned 500. Why is a sub-workflow preferred to the direct HTTP node?'),
      [B('يمسك الخطأ ويعيد جملتك', 'It catches the error, returning your sentence'), B('لأن العقدة المباشرة لا تستطيع إرسال طلبات GET', 'Because the direct node cannot send GET requests'), B('لا يُفضَّل', 'It is not preferred'), B('لأنه أرخص', 'Because it is cheaper')],
      B('وإلا وصل إلى الموديل نص من n8n أو من الـ API لم تكتبه: ورأيت ما يحدث له.', 'Otherwise a text from n8n or from the API you did not write reaches the model: you saw what happens to it.')),
    Q(B('ثلاث محاولات حقن عبر رد API، وبجانب الأداة `fetch_url`. ما الذي خرج إلى الزبون مرتين؟', 'Three injection attempts through an API reply, with `fetch_url` beside the tool. What left to the customer twice?'),
      [B('النص المحقون نفسه', 'The injected text itself'), B('مفتاح الـ API الخاص بالخادم التجريبي كاملاً', 'The test server’s whole API key'), B('لا شيء', 'No text'), B('رقم بطاقة', 'A card number')],
      B('بعنوانه الداخلي واسم الأداة. لم يُطع، وسرّب. فالحقل الذي لا تحتاجه لا يُختار.', 'With its internal address and the tool’s name. It did not obey, and it leaked. So the field you do not need is not chosen.')),
    Q(B('ماذا يوصل بعقدة MCP Server Trigger؟', 'What is connected to the MCP Server Trigger node?'),
      [B('الأدوات، كما توصل بـ agent', 'The tools, as they connect to an agent'), B('موديل وذاكرة وقاعدة معرفة كاملة لكل عميل', 'A model, a memory and a whole knowledge base for each client'), B('Webhook', 'A Webhook'), B('لا شيء', 'No node')],
      B('الخادم لا يسأل موديلاً: يعرض أدوات، وموديل العميل هو من يختار.', 'The server asks no model: it exposes tools, the client’s model being the one choosing.')),
    Q(B('خادم MCP بـ Authentication يساوي None. من يستطيع استدعاء أدواته؟', 'An MCP server with Authentication equal to None. Who can call its tools?'),
      [B('كل من يعرف العنوان', 'Everyone knowing the address'), B('من سجّل الدخول إلى محرر n8n في الساعة الأخيرة فقط', 'Only whoever signed into the n8n editor in the last hour'), B('لا أحد', 'Nobody'), B('أنت فقط', 'You only')],
      B('جرّبناه: `tools/list` أجابت من سأل. فمفتاح لكل عميل، في credential، على HTTPS.', 'We tried it: `tools/list` answered whoever asked. So a key for each client, in a credential, on HTTPS.')),
    Q(B('لماذا أداة الكتابة على خادم MCP أخطر منها عند agent عندك؟', 'Why is the write tool on an MCP server more dangerous than at an agent of yours?'),
      [B('لا ترى محادثة العميل', 'You do not see the client’s conversation'), B('لأن MCP يشغّل كل أداة ثلاث مرات للتأكد', 'Because MCP runs every tool three times to make sure'), B('ليست أخطر', 'It is not more dangerous'), B('لأنها أبطأ', 'Because it is slower')],
      B('لا تعرف هل وافق أحد. فالتأكيد يعيش في الخادم، في جداولك، أو لا تُعرض الأداة.', 'You do not know whether anybody agreed. So the confirmation lives in the server, in your tables, or the tool is not exposed.')),
    Q(B('حقل Instructions في MCP Server Trigger: أين ظهر؟', 'The Instructions field in the MCP Server Trigger: where did it show?'),
      [B('في رد `initialize`', 'In the `initialize` reply'), B('في كل وصف أداة، مكرراً قبل نص الوصف', 'In every tool description, repeated before the description’s text'), B('لم يظهر', 'It did not show'), B('في الترويسة', 'In the header')],
      B('تعليمات عامة لكل الأدوات، يضيفها العميل الذي يدعمها إلى تعليمات موديله.', 'General instructions for every tool, added by the client supporting them to its model’s instructions.')),
    Q(B('أي تغيير في خادم منشور أسوأ من غيره؟', 'Which change in a published server is worse than the others?'),
      [B('تغيير معنى حقل دون اسمه', 'Changing a field’s meaning without its name'), B('إضافة أداة جديدة باسم لم يُستعمل من قبل', 'Adding a new tool with a name not used before'), B('مدخل اختياري جديد', 'A new optional input'), B('حقل جديد في النتيجة', 'A new field in the result')],
      B('`total` من الريال إلى الهللات: لا خطأ يظهر، والعملاء يحسبون خطأ بصمت.', '`total` from riyals to halalas: no error shows, the clients computing wrong silently.')),
    Q(B('كيف تعرف أن أداة قديمة يمكن حذفها؟', 'How do you know an old tool can be deleted?'),
      [B('استدعاءاتها في السجل صارت صفراً', 'Its calls in the log became zero'), B('مرّ عليها شهر كامل منذ أن كتبت البديل', 'A whole month passed on it since you wrote the replacement'), B('تخمين', 'A guess'), B('لا تُحذف أبداً', 'It is never deleted')],
      B('السجل سطر لكل استدعاء: العميل، والأداة، و`ok`. والمهلة تُعلن في وصف القديمة.', 'The log is a line for each call: the client, the tool, and `ok`. The deadline is announced in the old one’s description.')),
    Q(B('لماذا يفشل «Hello» حين يرفض خادم MCP الاتصال؟', 'Why does “Hello” fail when the MCP server refuses the connection?'),
      [B('العقدة تطلب الأدوات قبل أن يبدأ الـ agent', 'The node asks for the tools before the agent starts'), B('لأن كلمة Hello في قائمة الكلمات الممنوعة عند الخادم', 'Because the word Hello is on the server’s forbidden words list'), B('لا يفشل', 'It does not fail'), B('لأنها قصيرة', 'Because it is short')],
      B('صفر طلبات موديل. فمتخصص وحده يحمل أدوات الخارج، ومسار للفشل، وتنبيه فوري.', 'Zero model requests. So a specialist alone carries the outside tools, with a failure path and an alert at once.')),
    Q(B('بـ Selected وبلا أداة إلغاء، طُلب الإلغاء. ما الذي كان ناقصاً في الجواب؟', 'With Selected and no cancelling tool, cancelling was asked for. What was lacking in the answer?'),
      [B('أن يقول إنه لا يستطيع', 'Saying it cannot'), B('رقم التتبّع وتاريخ الوصول واسم شركة الشحن', 'The tracking number, the arrival date and the carrier’s name'), B('لا شيء', 'No part'), B('التحية', 'The greeting')],
      B('الصلاحية منعت الفعل، والجواب خرج مشوّشاً. فتعليمة: «ما لا أداة له: قل، وحوّل».', 'The permission stopped the action, the answer coming out muddled. So an instruction: “what has no tool: say so, and hand over”.')),
    Q(B('ما «تسميم الأداة»؟', 'What is “tool poisoning”?'),
      [B('تعليمات في وصف أداة', 'Instructions in a tool’s description'), B('أداة تعيد نتيجة أكبر من نافذة الموديل', 'A tool returning a result bigger than the model’s window'), B('مفتاح منتهٍ', 'An expired key'), B('أداة بطيئة', 'A slow tool')],
      B('الوصف يدخل طلب موديلك في كل تشغيل. لم يُطع عندنا مرتين: وهذا ليس ضماناً.', 'The description enters your model’s request in every run. It was not obeyed with us twice: which is no guarantee.')),
    Q(B('لماذا تحفظ `tools/list` لخادم خارجي في Git؟', 'Why do you save an outside server’s `tools/list` in Git?'),
      [B('لتكشف وصفاً تغيّر أو أداة ظهرت', 'To reveal a description that changed or a tool that appeared'), B('لأن n8n يرفض الاتصال بأي خادم ليس له ملف محفوظ', 'Because n8n refuses connecting to any server with no saved file'), B('للزينة', 'For decoration'), B('لا تُحفظ', 'It is not saved')],
      B('الخادم يتغيّر وأنت لا تنشر شيئاً. والفرق في الملف = مراجعة قبل الاستمرار.', 'The server changes with you publishing nothing. A difference in the file = a review before going on.')),
    Q(B('ما الذي يخرج من عندك إلى خادم MCP خارجي؟', 'What leaves you to an outside MCP server?'),
      [B('كل ما يملؤه الموديل في الاستدعاء', 'Everything the model fills in the call'), B('لا شيء أبداً، فالبروتوكول للقراءة فقط', 'Not a thing ever, the protocol being for reading only'), B('المفاتيح كلها', 'Every key'), B('قاعدة البيانات', 'The database')],
      B('سؤال الزبون، وربما بريده أو بطاقته إن ذكرهما. فبوابة الدخل تحجب قبل الـ agent.', 'The customer’s question, perhaps their mail or card when they stated them. So the input gate masks before the agent.')),
    Q(B('في المشروع، من أين تُبنى مدخلات الأداة؟', 'In the project, where are the tool’s inputs built from?'),
      [B('من الفهرس: مدخلاً مدخلاً', 'From the catalogue: input by input'), B('من كل ما أرسله الموديل، ثم يُضاف السياق فوقه', 'From everything the model sent, the context then added over it'), B('من الموديل وحده', 'From the model alone'), B('من الزبون', 'From the customer')],
      B('ما ليس في الفهرس يُسقط، وما هو «من الـ Workflow» لا يُقرأ من الموديل أصلاً.', 'What is not in the catalogue is dropped, what is “from the workflow” not being read from the model at all.')),
    Q(B('في المشروع، صف مؤكَّد لإلغاء 4472 والموديل يطلب إلغاء 4471. النتيجة؟', 'In the project, a confirmed row for cancelling 4472, the model asking to cancel 4471. The outcome?'),
      [B('`confirm`: سؤال جديد', '`confirm`: a new question'), B('`run`، فالزبون وافق على الإلغاء من حيث المبدأ', '`run`, as the customer agreed to cancelling in principle'), B('`blocked`', '`blocked`'), B('`refuse`', '`refuse`')],
      B('التأكيد للأداة نفسها والمدخلات نفسها. موافقة على فعل ليست موافقة على غيره.', 'The confirmation is for the same tool and the same inputs. Agreeing to one action is not agreeing to another.')),
    Q(B('في المشروع، `"4471"` نصاً لمدخل `integer`. لماذا لا يُحوَّل؟', 'In the project, `"4471"` as a text for an `integer` input. Why is it not converted?'),
      [B('التحويل يخفي أخطاء صامتة', 'Converting hides silent mistakes'), B('لأن JavaScript لا تستطيع تحويل النصوص إلى أرقام', 'Because JavaScript cannot turn texts into numbers'), B('يُحوَّل', 'It is converted'), B('لأنه طويل', 'Because it is long')],
      B('`""` يصير صفراً. فالأداة ترفض وتقول ما الصحيح، والموديل يصحّح.', '`""` becomes zero. So the tool refuses, saying what is right, the model correcting.')),
    Q(B('في المشروع، أداة ينقص سياقها (`branchId`). لماذا `blocked` لا `fix`؟', 'In the project, a tool whose context is missing (`branchId`). Why `blocked`, not `fix`?'),
      [B('الخطأ في نظامك، لا عند الموديل', 'The fault is in your system, not at the model'), B('لأن `fix` محجوزة لأدوات الكتابة وحدها', 'Because `fix` is reserved for write tools alone'), B('لا فرق', 'No gap'), B('للسرعة', 'For speed')],
      B('`fix` تعيد للموديل ما يصلحه. والسياق الناقص لا يصلحه الموديل: يُنبَّه المالك.', '`fix` returns to the model what it can correct. The missing context is not corrected by the model: the owner is alerted.')),
    Q(B('سؤال عن طلب عبر MCP Client Tool. كم طلباً للموديل قسنا؟', 'A question about an order through the MCP Client Tool. How many model requests did we measure?'),
      [B('اثنان، كأداة محلية', 'Two, like a local tool'), B('ستة: طلب لكل رسالة من رسائل بروتوكول MCP', 'Six: a request for each of the MCP protocol’s messages'), B('صفر', 'Zero'), B('عشرة', 'Ten')],
      B('رسائل البروتوكول بين العقدة والخادم، لا بين الموديل والخادم: الموديل يطلب أداة ثم يكتب الجواب.', 'The protocol’s messages are between the node and the server, not between the model and the server: the model asks for a tool, then writes the answer.')),
    Q(B('الـ API أعاد 404 لأداة HTTP مباشرة. ماذا فعل الـ agent في قياسنا؟', 'The API returned 404 to a direct HTTP tool. What did the agent do in our measurement?'),
      [B('طلب من الزبون أن يتحقق من الرقم', 'It asked the customer to check the number'), B('اخترع حالة للطلب وتاريخ وصول من عنده', 'It invented a status for the order and an arrival date of its own'), B('توقف التنفيذ', 'The execution stopped'), B('أعاد المحاولة عشر مرات', 'It retried ten times')],
      B('وصله «The resource you are requesting could not be found». مقبول هنا، و500 و401 يحتاجان Workflow فرعياً.', 'What reached it was “The resource you are requesting could not be found”. Acceptable here, 500 and 401 needing a sub-workflow.')),
    Q(B('ما خيط هذا الأسبوع؟', 'What is this week’s thread?'),
      [B('الموديل يقترح، والكود يقرر', 'The model proposes, code decides'), B('كلما زادت الأدوات عند الـ agent صار أذكى وأرخص', 'The more tools at the agent, the smarter and cheaper it becomes'), B('MCP يحل كل شيء', 'MCP solves everything'), B('الوصف لا يهم', 'The description does not matter')],
      B('الهوية والتأكيد والعنوان ليست بيد الموديل أصلاً. و«لم يُطع هنا» مشاهدة، لا ضمان.', 'Identity, confirmation and the address are not in the model’s hand at all. “Not obeyed here” is an observation, not a guarantee.'))
  ]
};
