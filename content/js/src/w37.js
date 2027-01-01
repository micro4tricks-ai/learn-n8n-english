// JavaScript week 37 — The Claude API in Node and TypeScript: streaming and tools.
// SDK calls are shown only (they need a key and the network); request building, SSE parsing, the tool loop,
// validation and abort/retry logic run in Node with built-ins and a scripted fake model.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const S = { lang: 'js' };
const T = { lang: 'text' };
const N = (files, more) => Object.assign(files ? { node: 1, files } : { node: 1 }, more || {});
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => Array.isArray(x) ? B(x[0], x[1]) : x), a, why });
module.exports = {
  level: B('متقدم', 'Advanced'),
  title: B('Claude API في Node وTypeScript: streaming وأدوات', 'The Claude API in Node and TypeScript: streaming and tools'),
  goal: B('توصل تطبيقات JavaScript بـ Claude باحتراف: نداءات بالـ SDK الرسمي وأنواع TypeScript، ردود تظهر حرفاً بحرف بالـ streaming حتى المتصفح، أدوات بحلقة تحت سيطرتك، مخرجات منظمة متحقق منها، وإدارة الأخطاء والتكلفة والإلغاء.',
          'Connect JavaScript apps to Claude professionally: calls with the official SDK and TypeScript types, replies appearing word by word with streaming all the way to the browser, tools in a loop you control, validated structured output, and handling errors, cost and cancellation.'),
  days: [
    { title: B('أول نداء بالـ SDK', 'A first call with the SDK'),
      goal: B('طلب ورد بأنواع واضحة.', 'A request and reply with clear types.'),
      learn: [
        L(B('الـ SDK الرسمي', 'The official SDK'),
          B('**anthropic sdk** لـ JavaScript (`@anthropic-ai/sdk`) يعمل في Node وDeno وBun وWorkers. المفتاح من `ANTHROPIC_API_KEY` (لا تضعه في كود المتصفح أبداً — الاستدعاء من السيرفر). الـ **messages api**: `model` و**max_tokens** و`messages`، و**system prompt** اختياري. في الرد **content block** list و`stop_reason` و`usage`.', 'The JavaScript **anthropic sdk** (`@anthropic-ai/sdk`) runs in Node, Deno, Bun and Workers. The key comes from `ANTHROPIC_API_KEY` (never put it in browser code — call from the server). The **messages api**: `model`, **max_tokens** and `messages`, with an optional **system prompt**. The reply has a **content block** list, a `stop_reason` and `usage`.'),
          '// npm i @anthropic-ai/sdk        (key in .env: ANTHROPIC_API_KEY=…, loaded with process.loadEnvFile())\nimport Anthropic from "@anthropic-ai/sdk";\n\nprocess.loadEnvFile?.();\nconst client = new Anthropic();\n\nconst msg = await client.messages.create({\n  model: "__CLAUDE_OPUS__",\n  max_tokens: 16000,\n  system: "You reply to customers of a small Egyptian shop in Egyptian Arabic. Be brief and kind.",\n  messages: [{ role: "user", content: "الطلب بتاعي اتأخر يومين، هيوصل امتى؟" }],\n});\nconst text = msg.content.filter(b => b.type === "text").map(b => b.text).join("");\nconsole.log(text);\nconsole.log(msg.stop_reason, msg.usage.input_tokens, msg.usage.output_tokens);', S),
        L(B('أنواع TypeScript', 'TypeScript types'),
          B('الـ SDK مكتوب بـ TypeScript: `Anthropic.MessageParam` و`Anthropic.ContentBlock` يكشفان الأخطاء وقت الكتابة. استخدم type guard لتأخذ النص من الـ blocks بأمان (`b.type === "text"` يضيّق النوع).', 'The SDK is written in TypeScript: `Anthropic.MessageParam` and `Anthropic.ContentBlock` catch mistakes as you type. Use a type guard to take the text from blocks safely (`b.type === "text"` narrows the type).'),
          'import Anthropic from "@anthropic-ai/sdk";\n\nconst client = new Anthropic();\nconst history: Anthropic.MessageParam[] = [];\n\nfunction textOf(blocks: Anthropic.ContentBlock[]): string {\n  return blocks.filter((b): b is Anthropic.TextBlock => b.type === "text").map(b => b.text).join("");\n}\n\nexport async function chat(userText: string): Promise<string> {\n  history.push({ role: "user", content: userText });\n  const msg = await client.messages.create({ model: "__CLAUDE_OPUS__", max_tokens: 16000, messages: history });\n  history.push({ role: "assistant", content: msg.content });   // the API remembers nothing: we keep the history\n  return textOf(msg.content);\n}', { lang: 'ts' }),
        L(B('التكلفة بالتوكنز', 'Cost in tokens'),
          B('في كل رد `usage` بعدد الـ **token** (الداخلة والخارجة). سجّلها مع كل طلب واحسب التكلفة — العربية تأخذ توكنز أكثر من الإنجليزية للمعنى نفسه. المثال يحسب ميزانية شهرية (الأسعار أمثلة؛ راجع صفحة التسعير).', 'Every reply carries `usage` with the **token** counts (in and out). Log them with every request and compute the cost — Arabic takes more tokens than English for the same meaning. The example estimates a monthly budget (prices are examples; check the pricing page).'),
          'const PRICES = { "__CLAUDE_OPUS__": [4, 20], "__CLAUDE_SONNET__": [2, 10], "__CLAUDE_HAIKU__": [1, 5] };   // USD per million tokens — check the pricing page\nconst cost = (model, input, output) => (input * PRICES[model][0] + output * PRICES[model][1]) / 1e6;\n\nconst perMonth = { requests: 3000, input: 900, output: 250 };      // a support assistant\nfor (const model of Object.keys(PRICES)) {\n  const c = cost(model, perMonth.requests * perMonth.input, perMonth.requests * perMonth.output);\n  console.log(model.padEnd(18), "$" + c.toFixed(2), "/ month");\n}', N())
      ],
      practice: [
        B('أنشئ سكربت Node يرسل سؤالاً ويطبع الرد والـ usage.', 'Write a Node script sending a question and printing the reply and usage.'),
        B('حوّله لـ TypeScript بـ MessageParam.', 'Convert it to TypeScript with MessageParam.'),
        B('أنشئ محادثة متعددة الأدوار تحفظ التاريخ.', 'Build a multi-turn chat that keeps history.'),
        B('احسب تكلفة استخدامك الشهري.', 'Compute your monthly usage cost.')
      ],
      words: [
        W('anthropic sdk', 'مكتبة Claude الرسمية', 'the official Claude client library', 'Install the Anthropic SDK with npm.'),
        W('messages api', 'واجهة الرسائل في Claude', 'Claude’s main request/response API', 'The Messages API takes a list of turns.'),
        W('system prompt', 'التعليمات الثابتة للنموذج', 'standing instructions for the model', 'The system prompt sets the tone.'),
        W('max_tokens', 'أقصى طول للرد', 'the maximum reply length in tokens', 'Set max_tokens for every call.'),
        W('content block', 'جزء من محتوى الرد', 'one piece of a reply’s content', 'Read the text from each content block.'),
        W('token', 'وحدة النص التي يعدّها النموذج', 'the unit of text a model counts', 'Arabic uses more tokens per word.'),
        W('conversation history', 'تاريخ المحادثة', 'the earlier turns sent with each request', 'Trim the conversation history when it grows.')
      ],
      read: ['lib:Anthropic TypeScript SDK', { lib: 'Claude API docs', what: B('اقرأ Messages وModels.', 'Read Messages and Models.') }],
      challenge: B('أنشئ CLI بـ TypeScript (`node main.ts`) لمساعد يرد على العملاء: system prompt بالمصري، محادثة تُحفظ في ملف JSON، طباعة usage وتكلفة كل رد — والمفتاح من .env فقط.', 'Build a TypeScript CLI (`node main.ts`) for a customer-reply assistant: an Egyptian-Arabic system prompt, a conversation saved to a JSON file, usage and cost printed per reply — with the key only from .env.'),
      quiz: [
        Q(B('مفتاح الـ API في كود المتصفح:', 'The API key in browser code:'), [['لا أبداً: النداء من الخادم', 'never: call from the server'], ['عادي', 'fine'], ['أسرع', 'faster']], 0, B('سر.', 'A secret.')),
        Q(B('هل يتذكر الـ API المحادثة؟', 'Does the API remember the chat?'), [['لا: أنت ترسل التاريخ', 'no: you send the history'], ['نعم دائماً', 'yes, always'], ['أحيانًا', 'sometimes']], 0, B('stateless.', 'Stateless.')),
        Q(B('usage فيه:', 'usage contains:'), [['عدد التوكنز الداخلة والخارجة', 'input and output token counts'], ['اسم المستخدم', 'the user name'], ['المفتاح', 'the key']], 0, B('تكلفة.', 'Cost.'))
      ] },

    { title: B('الـ streaming', 'Streaming'),
      goal: B('يظهر الرد أثناء كتابته.', 'The reply appears as it is written.'),
      learn: [
        L(B('لماذا streaming', 'Why streaming'),
          B('قد يستغرق الرد الطويل 20 ثانية؛ ولن ينتظر المستخدم أمام شاشة فارغة. **streaming** = يصل الرد جزءاً جزءاً. في الـ SDK: `client.messages.stream(...)` بـ event `text`، و`finalMessage()` في النهاية فيه الرد كامل والـ usage.', 'A long reply can take 20 seconds; users will not wait at a blank screen. **streaming** = the reply arrives piece by piece. In the SDK: `client.messages.stream(...)` with a `text` event, and `finalMessage()` at the end containing the full reply and usage.'),
          'import Anthropic from "@anthropic-ai/sdk";\nconst client = new Anthropic();\n\nconst stream = client.messages.stream({\n  model: "__CLAUDE_OPUS__",\n  max_tokens: 16000,\n  messages: [{ role: "user", content: "اكتب وصف منتج لشنطة ضهر جلد في 4 جمل." }],\n});\nstream.on("text", delta => process.stdout.write(delta));      // print as it arrives\nconst final = await stream.finalMessage();\nconsole.log("\\n", final.stop_reason, final.usage.output_tokens);', S),
        L(B('شكل الـ events', 'The event format'),
          B('تحت الـ SDK يصل الرد على هيئة events بصيغة SSE: `message_start`، `content_block_start`، **content_block_delta** فيها **text_delta**، وفي النهاية **message_stop**. إذا كنت تخاطب الـ API دون SDK (Workers، n8n Code node) يجب أن تفك هذا بنفسك. يفك المثال stream نصياً.', 'Under the SDK the reply arrives as SSE events: `message_start`, `content_block_start`, **content_block_delta** carrying a **text_delta**, and finally **message_stop**. If you call the API without the SDK (Workers, an n8n Code node) you must parse this yourself. The example parses a text stream.'),
          'const raw = [\n  \'event: message_start\\ndata: {"type":"message_start","message":{"id":"msg_1","usage":{"input_tokens":12}}}\\n\\n\',\n  \'event: content_block_delta\\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"الطلب "}}\\n\\n\',\n  \'event: content_block_delta\\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"هيوصل "}}\\n\\nevent: content_block_del\',\n  \'ta\\ndata: {"type":"content_block_delta","index":0,"delta":{"type":"text_delta","text":"بكرة."}}\\n\\n\',\n  \'event: message_delta\\ndata: {"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":9}}\\n\\nevent: message_stop\\ndata: {"type":"message_stop"}\\n\\n\',\n];   // chunks split anywhere — even mid-event\n\nlet buffer = "", text = "", stop = null;\nfor (const chunk of raw) {\n  buffer += chunk;\n  let i;\n  while ((i = buffer.indexOf("\\n\\n")) !== -1) {\n    const block = buffer.slice(0, i); buffer = buffer.slice(i + 2);\n    const data = block.split("\\n").find(l => l.startsWith("data: "));\n    if (!data) continue;\n    const ev = JSON.parse(data.slice(6));\n    if (ev.type === "content_block_delta" && ev.delta.type === "text_delta") { text += ev.delta.text; console.log("so far:", text); }\n    if (ev.type === "message_delta") stop = ev.delta.stop_reason;\n  }\n}\nconsole.log("final:", text, "| stop:", stop);', N()),
        L(B('حتى المتصفح', 'All the way to the browser'),
          B('يستقبل الخادم stream من Claude ويرسله إلى المتصفح (SSE من أسبوع 35، أو body يُكتب تدريجياً). في المتصفح: `fetch` و`response.body.getReader()` مع **textdecoder** وتضيف النص إلى الصفحة. ويستطيع المستخدم الإلغاء بـ AbortController.', 'The server receives a stream from Claude and forwards it to the browser (SSE from week 35, or a body written gradually). In the browser: `fetch` and `response.body.getReader()` with a **textdecoder**, appending text to the page. And the user can cancel with an AbortController.'),
          '// server (Express)\napp.post("/api/describe", async (req, res) => {\n  res.setHeader("Content-Type", "text/plain; charset=utf-8");\n  const stream = client.messages.stream({ model: "__CLAUDE_OPUS__", max_tokens: 16000,\n                                          messages: [{ role: "user", content: req.body.prompt }] });\n  req.on("close", () => stream.abort());              // the user left → stop paying for tokens\n  stream.on("text", t => res.write(t));\n  await stream.finalMessage(); res.end();\n});\n\n// browser\nconst ctrl = new AbortController();\nstopButton.onclick = () => ctrl.abort();\nconst res = await fetch("/api/describe", { method: "POST", body: JSON.stringify({ prompt }), headers: { "content-type": "application/json" }, signal: ctrl.signal });\nconst reader = res.body.getReader(), decoder = new TextDecoder();\nfor (;;) {\n  const { value, done } = await reader.read();\n  if (done) break;\n  output.textContent += decoder.decode(value, { stream: true });   // stream: true keeps split UTF-8 (Arabic!) intact\n}', S)
      ],
      practice: [
        B('أنشئ سكربت يطبع الرد أثناء كتابته.', 'Write a script printing the reply as it is written.'),
        B('فك events SSE بيدك دون SDK.', 'Parse SSE events by hand without the SDK.'),
        B('أرسل الـ stream إلى المتصفح واعرضه.', 'Forward the stream to the browser and display it.'),
        B('أضف زر إيقاف يلغي الطلب فعلاً.', 'Add a stop button that really cancels the request.')
      ],
      words: [
        W('streaming', 'يصل الرد جزءاً جزءاً', 'receiving a reply in pieces as it is generated', 'Streaming makes long replies feel fast.'),
        W('content_block_delta', 'event بجزء نص جديد', 'the event carrying a new piece of content', 'Append each content_block_delta to the text.'),
        W('text_delta', 'جزء النص في الـ delta', 'the text fragment inside a delta', 'A text_delta may hold half a word.'),
        W('message_stop', 'event نهاية الرسالة', 'the event marking the end of a message', 'Close the connection after message_stop.'),
        W('textdecoder', 'تحويل البايتات لنص', 'converting bytes to text', 'Use TextDecoder with stream: true for Arabic.'),
        W('readablestream', 'stream للقراءة في المتصفح وNode', 'a readable stream of data chunks', 'response.body is a ReadableStream.')
      ],
      read: [{ lib: 'Claude API docs', what: B('اقرأ Streaming Messages.', 'Read Streaming Messages.') }],
      challenge: B('أنشئ صفحة «كاتب أوصاف المنتجات»: Express ينقل stream من Claude إلى المتصفح، الصفحة تعرض النص أثناء كتابته، زر إيقاف يلغي الطلب ويوقف الدفع، وعرض الـ usage في النهاية — وجرّبه بالعربية.', 'Build a «product description writer» page: Express streams from Claude to the browser, the page shows text as it is written, a stop button cancels the request and stops the billing, and usage is shown at the end — and test it in Arabic.'),
      quiz: [
        Q(B('يأتي النص الجديد في الـ stream داخل:', 'New text in the stream arrives in:'), [['content_block_delta / text_delta', 'content_block_delta / text_delta'], ['message_start', 'message_start'], ['headers', 'headers']], 0, B('delta.', 'Delta.')),
        Q(B('قد ينقطع chunk في منتصف event:', 'A chunk may split mid-event:'), [['خزّن في buffer حتى سطر فارغ', 'buffer until a blank line'], ['ارمِ الباقي', 'drop the rest'], ['JSON.parse مباشرة', 'JSON.parse at once']], 0, B('buffer.', 'Buffer.')),
        Q(B('TextDecoder مع العربي:', 'TextDecoder with Arabic:'), [['{ stream: true }', '{ stream: true }'], ['دون خيارات', 'no options'], ['لا تحتاج إليه', 'not needed']], 0, B('UTF-8.', 'UTF-8.'))
      ] },

    { title: B('الأدوات', 'Tools'),
      goal: B('النموذج يطلب وكودك ينفّذ.', 'The model asks, your code acts.'),
      learn: [
        L(B('تعريف الأدوات', 'Defining tools'),
          B('**tool use**: ترسل قائمة أدوات (اسم، وصف، **input_schema** بـ JSON Schema). إذا احتاج النموذج أداة، يكون في الرد `stop_reason: "tool_use"` ومعه block نوعه **tool_use** فيه id وname وinput. تنفّذ وترجع **tool_result** بالـ id نفسه في رسالة user. و**tool_choice** يتحكم في استخدامها: `auto` أو `none`، وفي بعض الموديلات `any` أو أداة بالاسم (__CLAUDE_OPUS__ يرفض الإجبار بـ 400).', '**tool use**: you send a list of tools (name, description, **input_schema** in JSON Schema). If the model needs a tool, the reply has `stop_reason: "tool_use"` with a **tool_use** block holding an id, name and input. You run it and return a **tool_result** with the same id in a user message. And **tool_choice** controls their use: `auto` or `none`, and on some models `any` or a tool by name (__CLAUDE_OPUS__ rejects forcing with a 400).'),
          'const tools = [{\n  name: "get_order",\n  description: "Look up an order by its number. Use it whenever the customer mentions an order number.",\n  input_schema: {\n    type: "object",\n    properties: { order_id: { type: "integer", description: "e.g. 1042" } },\n    required: ["order_id"],\n  },\n}];\nconst msg = await client.messages.create({ model: "__CLAUDE_OPUS__", max_tokens: 16000, tools,\n  messages: [{ role: "user", content: "فين الطلب 1042؟" }] });\nconsole.log(msg.stop_reason);                                    // "tool_use"\nconsole.log(msg.content.find(b => b.type === "tool_use"));      // { type: "tool_use", id: "toolu_…", name: "get_order", input: { order_id: 1042 } }', S),
        L(B('الحلقة بيدك', 'The loop by hand'),
          B('الحلقة: أرسل ← إذا كان tool_use نفّذ كل الـ blocks (قد تكون عدة معاً) ← أرجع كل النتائج في رسالة user واحدة ← كرر حتى end_turn أو حد أقصى. الأخطاء ترجع بـ `is_error: true` حتى يصلحها النموذج. المثال بنموذج وهمي يعمل دون API.', 'The loop: send → if tool_use, run every block (there may be several together) → return all results in one user message → repeat until end_turn or a ceiling. Errors go back with `is_error: true` so the model can correct itself. The example uses a fake model and runs without the API.'),
          'const script = [\n  { stop_reason: "tool_use", content: [{ type: "tool_use", id: "t1", name: "get_order", input: { order_id: 1042 } },\n                                     { type: "tool_use", id: "t2", name: "get_order", input: { order_id: "x" } }] },\n  { stop_reason: "end_turn", content: [{ type: "text", text: "الطلب 1042 اتشحن وهيوصل بكرة. رقم «x» مش صحيح، ابعتلي الرقم تاني." }] },\n];\nconst fakeModel = (() => { let i = 0; return async () => script[i++]; })();\nconst tools = {\n  get_order: ({ order_id }) => {\n    if (!Number.isInteger(order_id)) throw new Error("order_id must be an integer");\n    return { id: order_id, status: "shipped", eta: "2026-10-05" };\n  },\n};\n\nasync function runAgent(question, maxTurns = 6) {\n  const messages = [{ role: "user", content: question }];\n  for (let turn = 1; turn <= maxTurns; turn++) {\n    const reply = await fakeModel(messages);\n    messages.push({ role: "assistant", content: reply.content });\n    if (reply.stop_reason !== "tool_use") return reply.content.find(b => b.type === "text").text;\n    const results = reply.content.filter(b => b.type === "tool_use").map(b => {\n      try { return { type: "tool_result", tool_use_id: b.id, content: JSON.stringify(tools[b.name](b.input)) }; }\n      catch (e) { return { type: "tool_result", tool_use_id: b.id, content: e.message, is_error: true }; }\n    });\n    console.log("tool results:", results.map(r => (r.is_error ? "error: " : "") + r.content));\n    messages.push({ role: "user", content: results });          // all results in ONE message\n  }\n  return "stopped: too many turns";\n}\nconsole.log(await runAgent("فين الطلب 1042 والطلب x؟"));', N()),
        L(B('الـ tool runner', 'The tool runner'),
          B('في الـ SDK يوجد **tool runner** (beta) يدير الحلقة وحده، ومع zod ينشئ الـ schema ويتحقق من المدخلات. مريح — لكن افهم الحلقة اليدوية أولاً، وضع أيضاً حداً أقصى وموافقة بشرية للأدوات التي تنفّذ فعلاً (أسبوع 38 في رحلة Python بالتفصيل). راجع الـ README لاسم الـ helper في نسختك.', 'The SDK has a **tool runner** (beta) that runs the loop for you, and with zod it builds the schema and validates input. Convenient — but understand the manual loop first, and still add a ceiling and human approval for tools that act (covered in depth in week 38 of the Python journey). Check the README for the helper’s name in your version.'),
          'import Anthropic from "@anthropic-ai/sdk";\nimport { betaZodTool } from "@anthropic-ai/sdk/helpers/beta/zod";\nimport { z } from "zod";\n\nconst client = new Anthropic();\nconst getOrder = betaZodTool({\n  name: "get_order",\n  description: "Look up an order by number.",\n  inputSchema: z.object({ order_id: z.number().int() }),\n  run: async ({ order_id }) => JSON.stringify(await db.orders.find(order_id)),\n});\n\nconst final = await client.beta.messages.toolRunner({\n  model: "__CLAUDE_OPUS__", max_tokens: 16000, max_iterations: 6,\n  tools: [getOrder],\n  messages: [{ role: "user", content: "فين الطلب 1042؟" }],\n});\nconsole.log(final.content);', { lang: 'ts' })
      ],
      practice: [
        B('عرّف 3 أدوات لمتجر بأوصاف جيدة.', 'Define 3 shop tools with good descriptions.'),
        B('شغّل الحلقة الوهمية وأضف أداة.', 'Run the fake loop and add a tool.'),
        B('جرّب tool_choice: {type: "none"} وقارنه بـ auto، واطلب أداة معينة بالاسم في الرسالة.', 'Compare tool_choice: {type: "none"} with auto, and ask for a specific tool by name in the message.'),
        B('جرّب الـ tool runner بـ zod إذا كان عندك مفتاح.', 'Try the tool runner with zod if you have a key.')
      ],
      words: [
        W('tool use', 'استخدام النموذج للأدوات', 'a model calling functions you define', 'Tool use lets Claude look up orders.'),
        W('tool_use', 'block طلب تشغيل أداة', 'the block asking to run a tool', 'Each tool_use block has an id.'),
        W('tool_result', 'block نتيجة الأداة', 'the block returning a tool’s output', 'Send the tool_result with the same id.'),
        W('input_schema', 'شكل مدخلات الأداة', 'the JSON Schema of a tool’s input', 'The input_schema marks order_id as required.'),
        W('tool_choice', 'التحكم في استخدام الأدوات', 'controlling which tool the model uses', 'Set tool_choice to auto or none.'),
        W('tool runner', 'أداة تدير حلقة الأدوات وحدها', 'an SDK helper running the tool loop', 'The tool runner stops at max_iterations.')
      ],
      read: [{ t: 'Claude docs: Tool use', url: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview', what: B('اقرأ How tool use works.', 'Read How tool use works.') }],
      challenge: B('ابنِ «مساعد الطلبات» في Node: 3 أدوات (طلب، شحنة، إلغاء بموافقة)، حلقة يدوية بحد أقصى ونتائج كلها في رسالة واحدة وأخطاء بـ is_error، fake model للاختبار بـ node:test — وتشغيل حقيقي إذا توفر مفتاح.', 'Build an «orders assistant» in Node: 3 tools (order, shipment, cancel with approval), a manual loop with a ceiling, all results in one message and errors with is_error, a fake model for tests with node:test — and a real run if you have a key.'),
      quiz: [
        Q(B('stop_reason = "tool_use":', 'stop_reason = "tool_use":'), [['نفّذ الأدوات وأرجع النتائج', 'run the tools and return results'], ['انتهى الرد', 'the reply is done'], ['خطأ', 'an error']], 0, B('حلقة.', 'Loop.')),
        Q(B('أداتان في الرد نفسه:', 'Two tools in one reply:'), [['النتيجتان في رسالة user واحدة', 'both results in one user message'], ['رسالتان', 'two messages'], ['الأولى فقط', 'only the first']], 0, B('parallel.', 'Parallel.')),
        Q(B('مدخل خاطئ للأداة:', 'Bad tool input:'), [['tool_result بـ is_error', 'a tool_result with is_error'], ['crash', 'crash'], ['تجاهل', 'ignore']], 0, B('تصحيح.', 'Self-correction.'))
      ] },

    { title: B('مخرجات منظمة', 'Structured output'),
      goal: B('JSON مضمون الشكل من نص حر.', 'Reliably shaped JSON from free text.'),
      learn: [
        L(B('استخراج بـ structured outputs', 'Extraction with structured outputs'),
          B('تريد **structured output** (حقولاً من رسالة واتساب أو فاتورة)؟ أضمن طريقة: **structured outputs** — أرسل **json schema** للشكل المطلوب في `output_config.format`، فيخرج الرد النصي JSON على الشكل نفسه. (سترى كوداً أقدم ينشئ «أداة إجبارية» بـ `tool_choice`؛ هذا يعمل على بعض الموديلات فقط، و __CLAUDE_OPUS__ يرفضه بـ 400.)', 'Want **structured output** (fields from a WhatsApp message or an invoice)? The most reliable way: **structured outputs** — send a **json schema** for the desired shape in `output_config.format`, and the text reply comes back as JSON in that shape. (You will see older code that forces a «pseudo» tool with `tool_choice`; only some models allow that, and __CLAUDE_OPUS__ rejects it with a 400.)'),
          'const orderSchema = {\n  type: "object",\n  properties: {\n    customer_name: { type: "string" },\n    phone: { anyOf: [{ type: "string" }, { type: "null" }] },\n    city: { anyOf: [{ type: "string" }, { type: "null" }] },\n    items: { type: "array", items: { type: "object", properties: { name: { type: "string" }, qty: { type: "integer" } }, required: ["name", "qty"], additionalProperties: false } },\n    urgency: { type: "string", enum: ["low", "normal", "high"] },\n  },\n  required: ["customer_name", "phone", "city", "items", "urgency"],\n  additionalProperties: false,\n};\nconst msg = await client.messages.create({\n  model: "__CLAUDE_OPUS__", max_tokens: 16000,\n  output_config: { format: { type: "json_schema", schema: orderSchema } },\n  messages: [{ role: "user", content: "أنا منى من المنصورة، عايزة 2 كشكول وشنطة ضروري قبل الخميس. 01012345678" }],\n});\nconst order = JSON.parse(msg.content.find(b => b.type === "text").text);   // already shaped like the schema', S),
        L(B('تحقق أيضاً', 'Validate anyway'),
          B('الشكل مضمون، لكن القيم قد تكون خاطئة (رقم هاتف ناقص، كمية 0)، وقد ينقطع الرد أو يُرفض. تحقق قبل أن تحفظ: بـ zod في المشروع الحقيقي، والمثال بـ validator صغير. وإذا فشل: أعد الطلب مرة ومعه رسالة الخطأ، وإذا فشل ثانية حوّل إلى إنسان.', 'The shape is guaranteed, but values can still be wrong (a short phone number, quantity 0), and a reply can be cut off or refused. Validate before saving: with zod in a real project; the example uses a small validator. If it fails: retry once including the error message, and if it fails again, hand it to a person.'),
          'function validateOrder(o) {\n  const errors = [];\n  if (typeof o.customer_name !== "string" || !o.customer_name.trim()) errors.push("customer_name required");\n  if (!Array.isArray(o.items) || o.items.length === 0) errors.push("items must be a non-empty array");\n  for (const [i, it] of (o.items ?? []).entries())\n    if (!Number.isInteger(it.qty) || it.qty < 1) errors.push(`items[${i}].qty must be a positive integer`);\n  if (!["low", "normal", "high"].includes(o.urgency)) errors.push(`urgency «${o.urgency}» not allowed`);\n  if (o.phone && !/^01[0125]\\d{8}$/.test(o.phone)) errors.push("phone is not an Egyptian mobile");\n  return errors;\n}\nconst good = { customer_name: "منى", phone: "01012345678", city: "المنصورة", items: [{ name: "كشكول", qty: 2 }, { name: "شنطة", qty: 1 }], urgency: "high" };\nconst bad = { customer_name: "", items: [{ name: "قلم", qty: 0 }], urgency: "urgent", phone: "123" };\nconsole.log("good:", validateOrder(good));\nconsole.log("bad: ", validateOrder(bad));', N()),
        L(B('صور وPDF', 'Images and PDFs'),
          B('يقرأ Claude الصور وPDF: block نوعه `image` أو `document` بـ base64 (أو URL). مفيد لفواتير الموردين وصور الإيصالات. انتبه للحجم (اضغط الصور) والخصوصية (لا ترسل بيانات حساسة دون حاجة). والفكرة نفسها في structured outputs لاستخراج الحقول.', 'Claude reads images and PDFs: a block of type `image` or `document` in base64 (or by URL). Useful for supplier invoices and receipt photos. Mind the size (compress images) and privacy (do not send sensitive data needlessly). And the same structured-outputs idea extracts the fields.'),
          'import { readFile } from "node:fs/promises";\n\nconst pdf = (await readFile("invoice.pdf")).toString("base64");\nconst invoiceSchema = {\n  type: "object",\n  properties: { supplier: { type: "string" }, invoice_number: { type: "string" }, date: { type: "string" }, vat: { type: "number" }, total: { type: "number" } },\n  required: ["supplier", "invoice_number", "date", "vat", "total"],\n  additionalProperties: false,\n};\nconst msg = await client.messages.create({\n  model: "__CLAUDE_OPUS__", max_tokens: 16000,\n  output_config: { format: { type: "json_schema", schema: invoiceSchema } },\n  messages: [{ role: "user", content: [\n    { type: "document", source: { type: "base64", media_type: "application/pdf", data: pdf } },\n    { type: "text", text: "Extract the supplier, invoice number, date, VAT and total." },\n  ] }],\n});', S)
      ],
      practice: [
        B('استخرج طلباً من رسالة بـ structured outputs.', 'Extract an order from a message with structured outputs.'),
        B('اكتب validator (أو zod) للشكل.', 'Write a validator (or zod schema) for the shape.'),
        B('أعد المحاولة مرة برسالة الخطأ.', 'Retry once with the error message.'),
        B('استخرج حقول من PDF فاتورة تجربة.', 'Extract fields from a test invoice PDF.')
      ],
      words: [
        W('structured output', 'مخرجات منظمة بشكل محدد', 'output in a defined machine-readable shape', 'Use structured output to get clean JSON.'),
        W('json schema', 'وصف شكل بيانات JSON', 'a description of a JSON shape', 'The JSON schema lists required fields.'),
        W('forced tool', 'أداة النموذج مجبر على استدعائها', 'a tool the model must call', 'Not every model accepts a forced tool.'),
        W('validation retry', 'إعادة المحاولة بعد فشل التحقق', 'retrying with the validation errors', 'One validation retry fixed most failures.'),
        W('base64 image', 'صورة مشفرة نصياً', 'an image encoded as base64 text', 'Send the receipt as a base64 image.')
      ],
      read: [{ lib: 'Zod', what: B('راجع object وenum وsafeParse.', 'Review object, enum and safeParse.') }],
      challenge: B('أنشئ «مستخرج طلبات واتساب» بـ TypeScript: structured outputs بـ schema كامل، تحقق بـ zod، إعادة محاولة واحدة برسالة الخطأ، تحويل إلى إنسان بعدها، و20 رسالة اختبار (عربية وإنجليزية وفرانكو) بنتيجة متوقعة.', 'Build a «WhatsApp order extractor» in TypeScript: structured outputs with a full schema, zod validation, one retry with the error message, hand-off to a person after that, and 20 test messages (Arabic, English and Franco-Arabic) with expected results.'),
      quiz: [
        Q(B('أضمن طريقة لـ JSON بشكل محدد:', 'The most reliable way to get shaped JSON:'), [['structured outputs بـ schema', 'structured outputs with a schema'], ['«رجّع JSON لو سمحت»', '«return JSON please»'], ['regex على النص', 'a regex on the text']], 0, B('schema.', 'Schema.')),
        Q(B('قبل الحفظ:', 'Before saving:'), [['تحقق بـ zod أو validator', 'validate with zod or a validator'], ['ثق في النموذج', 'trust the model'], ['احفظ فحسب', 'just save']], 0, B('تحقق.', 'Validation.')),
        Q(B('فشل التحقق مرتين:', 'Validation fails twice:'), [['حوّل إلى إنسان', 'hand it to a person'], ['أعد للأبد', 'retry forever'], ['احذف', 'delete it']], 0, B('حد.', 'A limit.'))
      ] },

    { title: B('في الإنتاج', 'In production'),
      goal: B('أخطاء وحدود وتكلفة تحت السيطرة.', 'Errors, limits and cost under control.'),
      learn: [
        L(B('الأخطاء وإعادة المحاولة', 'Errors and retries'),
          B('يعيد الـ SDK المحاولة وحده عند 429 و5xx و**overloaded** (مرتين افتراضياً) بـ **exponential backoff** — اضبطها بـ `maxRetries` و`timeout`. التقط الأنواع: `Anthropic.RateLimitError`، `APIConnectionError`، `APIError`. وتأكد من `stop_reason`: `max_tokens` = انقطع الرد.', 'The SDK retries by itself on 429, 5xx and **overloaded** (twice by default) with **exponential backoff** — tune it with `maxRetries` and `timeout`. Catch the types: `Anthropic.RateLimitError`, `APIConnectionError`, `APIError`. And check `stop_reason`: `max_tokens` = the reply was cut off.'),
          'import Anthropic from "@anthropic-ai/sdk";\n\nconst client = new Anthropic({ maxRetries: 4, timeout: 60_000 });\n\nasync function ask(content) {\n  try {\n    const msg = await client.messages.create({ model: "__CLAUDE_OPUS__", max_tokens: 16000, messages: [{ role: "user", content }] });\n    if (msg.stop_reason === "max_tokens") console.warn("reply was cut off");\n    return msg;\n  } catch (e) {\n    if (e instanceof Anthropic.RateLimitError) return queueForLater(content);       // still limited after retries\n    if (e instanceof Anthropic.APIConnectionError) throw new Error("network problem", { cause: e });\n    if (e instanceof Anthropic.APIError) throw new Error(`Claude API ${e.status}`, { cause: e });\n    throw e;\n  }\n}', S),
        L(B('backoff وإلغاء', 'Backoff and cancellation'),
          B('عندما تكتب retries بنفسك (API أخرى أو fetch مباشر): exponential backoff مع jitter عشوائي، واحترم header `retry-after`، وضع سقفاً للمحاولات والوقت الكلي. وAbortController يلغي طلباً طال أو غادر مستخدمه. يشغّل المثال الاثنين في Node.', 'When you write retries yourself (another API or direct fetch): exponential backoff with random jitter, respect the `retry-after` header, and cap both attempts and total time. And AbortController cancels a request that took too long or whose user left. The example runs both in Node.'),
          'const sleep = (ms, signal) => new Promise((res, rej) => {\n  const t = setTimeout(res, ms);\n  signal?.addEventListener("abort", () => { clearTimeout(t); rej(signal.reason); }, { once: true });\n});\nlet calls = 0;\nasync function flakyApi() {                                  // fails twice with 529, then succeeds\n  calls++;\n  if (calls < 3) { const e = new Error("overloaded"); e.status = 529; e.retryAfter = calls === 1 ? 0.05 : null; throw e; }\n  return { ok: true, calls };\n}\nasync function withRetry(fn, { attempts = 5, base = 40, signal } = {}) {\n  for (let i = 1; ; i++) {\n    try { return await fn(); }\n    catch (e) {\n      if (i >= attempts || ![429, 500, 502, 503, 529].includes(e.status)) throw e;\n      const wait = e.retryAfter ? e.retryAfter * 1000 : base * 2 ** (i - 1) * (0.5 + Math.random());\n      console.log(`attempt ${i} failed (${e.status}); waiting ${Math.round(wait)} ms`);\n      await sleep(wait, signal);\n    }\n  }\n}\nconsole.log(await withRetry(flakyApi));\n\nconst ctrl = new AbortController();\nsetTimeout(() => ctrl.abort(new Error("user left")), 30);\ntry { await sleep(5000, ctrl.signal); } catch (e) { console.log("cancelled:", e.message); }', N()),
        L(B('prompt caching', 'Prompt caching'),
          B('إذا كان هناك جزء كبير ثابت يُرسل في كل طلب (system prompt طويل، كتالوج، سياسات): **prompt caching** بـ `cache_control: { type: "ephemeral" }` على آخر block ثابت. الطلبات التالية تقرأ هذا الجزء من الكاش بتكلفة أقل بكثير وأسرع. انظر `usage.cache_read_input_tokens` لتتأكد من أنه يعمل.', 'If a large fixed part is sent with every request (a long system prompt, a catalogue, policies): **prompt caching** with `cache_control: { type: "ephemeral" }` on the last fixed block. Later requests read that part from the cache at a much lower cost and faster. Check `usage.cache_read_input_tokens` to confirm it works.'),
          'const POLICIES = await readFile("policies.md", "utf8");          // ~20,000 tokens, the same for every request\n\nconst msg = await client.messages.create({\n  model: "__CLAUDE_OPUS__", max_tokens: 16000,\n  system: [\n    { type: "text", text: "You answer questions about the shop\'s policies. Cite the section." },\n    { type: "text", text: POLICIES, cache_control: { type: "ephemeral" } },   // cached prefix\n  ],\n  messages: [{ role: "user", content: question }],\n});\nconsole.log(msg.usage.cache_creation_input_tokens, msg.usage.cache_read_input_tokens);', S)
      ],
      practice: [
        B('اضبط maxRetries وtimeout والتقط أنواع الأخطاء.', 'Set maxRetries and timeout and catch the error types.'),
        B('اكتب withRetry بـ jitter واحترم retry-after.', 'Write withRetry with jitter and respect retry-after.'),
        B('أضف AbortController لطلب طويل.', 'Add an AbortController to a long request.'),
        B('فعّل prompt caching وقِس الفرق في التكلفة.', 'Enable prompt caching and measure the cost difference.')
      ],
      words: [
        W('overloaded', 'الخدمة عليها ضغط مؤقت', 'a temporary capacity error', 'Retry overloaded errors with backoff.'),
        W('exponential backoff', 'انتظار بيتضاعف بين المحاولات', 'waiting longer after each failure', 'Exponential backoff with jitter avoids storms.'),
        W('retry budget', 'سقف المحاولات والوقت الكلي', 'a cap on attempts and total retry time', 'A retry budget of 5 attempts or 60 s.'),
        W('maxretries', 'أقصى عدد إعادات في الـ SDK', 'the SDK’s retry limit', 'Set maxRetries to four.'),
        W('prompt caching', 'تخزين جزء البرومبت الثابت', 'reusing a fixed prompt prefix cheaply', 'Prompt caching cut costs by 70%.'),
        W('cache_control', 'علامة الجزء الذي يُخزَّن', 'the marker for the cached prefix', 'Put cache_control on the policies block.')
      ],
      read: [{ lib: 'Claude API docs', what: B('اقرأ Prompt caching وErrors.', 'Read Prompt caching and Errors.') }],
      challenge: B('اجعل «مساعد السياسات» جاهزاً للإنتاج: retries وtimeouts وأنواع أخطاء، AbortController عندما يغلق المستخدم، prompt caching للسياسات بقياس قبل وبعد، سجل بـ usage وتكلفة لكل طلب، وسقف تكلفة يومي.', 'Make the «policy assistant» production-ready: retries, timeouts and error types, AbortController when the user leaves, prompt caching for the policies with before/after measurements, a log of usage and cost per request, and a daily cost cap.'),
      quiz: [
        Q(B('429 بعد كل الإعادات:', 'A 429 after every retry:'), [['ضعه في طابور لوقت لاحق', 'queue it for later'], ['أعد فوراً إلى الأبد', 'retry instantly forever'], ['crash', 'crash']], 0, B('صبر.', 'Patience.')),
        Q(B('jitter:', 'Jitter:'), [['عشوائية في الانتظار', 'randomness in the wait'], ['خطأ', 'an error'], ['نوع ملف', 'a file type']], 0, B('توزيع.', 'Spreading.')),
        Q(B('system prompt طويل ثابت:', 'A long fixed system prompt:'), [['prompt caching', 'prompt caching'], ['أرسله مرة فقط', 'send it only once'], ['احذفه', 'delete it']], 0, B('كاش.', 'Cache.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('تطبيقات JavaScript تتصل بـ Claude باحتراف.', 'JavaScript apps that talk to Claude professionally.'),
      review: [
        B('الـ SDK والأنواع والتاريخ والتكلفة.', 'The SDK, types, history and cost.'),
        B('الـ streaming والـ events وTextDecoder والإلغاء.', 'Streaming, events, TextDecoder and cancellation.'),
        B('الأدوات والحلقة اليدوية والـ tool runner.', 'Tools, the manual loop and the tool runner.'),
        B('المخرجات المنظمة بـ schema والتحقق والصور وPDF.', 'Structured output with a schema, validation, images and PDFs.'),
        B('الأخطاء والـ backoff والـ prompt caching.', 'Errors, backoff and prompt caching.')
      ],
      project: B('مشروع الأسبوع «مساعد متجر بالـ AI» (Node + TypeScript): API بـ Express يعمل streaming للمتصفح بزر إيقاف، أدوات (طلب، شحنة، إلغاء بموافقة) في حلقة بحد أقصى، مستخرج طلبات واتساب بـ structured outputs وzod، prompt caching للسياسات، retries وتكلفة لكل طلب وسقف يومي، واختبارات node:test بنموذج وهمي.', 'Week project «AI shop assistant» (Node + TypeScript): an Express API streaming to the browser with a stop button, tools (order, shipment, cancel with approval) in a capped loop, a WhatsApp order extractor with structured outputs and zod, prompt caching for the policies, retries, per-request cost and a daily cap, and node:test tests with a fake model.'),
      test: [
        Q(B('يُقرأ المفتاح من:', 'The key is read from:'), [['ANTHROPIC_API_KEY في البيئة', 'ANTHROPIC_API_KEY in the environment'], ['كود المتصفح', 'browser code'], ['Git', 'Git']], 0, B('سر.', 'Secret.')),
        Q(B('النص في الرد:', 'Text in a reply:'), [['blocks نوعها text', 'blocks of type text'], ['msg.text دائماً', 'always msg.text'], ['الـ headers', 'the headers']], 0, B('blocks.', 'Blocks.')),
        Q(B('stop_reason = "max_tokens":', 'stop_reason = "max_tokens":'), [['انقطع الرد', 'the reply was cut off'], ['نجاح كامل', 'full success'], ['أداة', 'a tool']], 0, B('حد.', 'A limit.')),
        Q(B('stream.on("text"):', 'stream.on("text"):'), [['كل جزء نص جديد', 'each new piece of text'], ['الرد كامل', 'the whole reply'], ['الأخطاء', 'errors']], 0, B('delta.', 'Delta.')),
        Q(B('المستخدم أغلق الصفحة أثناء الـ stream:', 'The user closed the page mid-stream:'), [['stream.abort()', 'stream.abort()'], ['أكمل إلى النهاية', 'carry on to the end'], ['أعد الطلب', 'resend it']], 0, B('تكلفة.', 'Cost.')),
        Q(B('tool_result يجب أن يحتوي:', 'A tool_result must have:'), [['tool_use_id نفسه', 'the same tool_use_id'], ['الموديل', 'the model'], ['المفتاح', 'the key']], 0, B('ربط.', 'Matching.')),
        Q(B('tool_choice: {type: "tool", name} على موديل يدعمه:', 'tool_choice: {type: "tool", name}, on a model that supports it:'), [['يجبر هذه الأداة', 'forces that tool'], ['يمنع الأدوات', 'blocks tools'], ['عشوائي', 'random']], 0, B('إجبار. __CLAUDE_OPUS__ يرفضه بـ 400.', 'Forcing. __CLAUDE_OPUS__ rejects it with a 400.')),
        Q(B('بعد الاستخراج:', 'After extraction:'), [['تحقق بـ zod', 'validate with zod'], ['احفظ مباشرة', 'save immediately'], ['اطبع فقط', 'just print']], 0, B('ثقة.', 'Trust.')),
        Q(B('PDF لـ Claude:', 'A PDF for Claude:'), [['document block بـ base64', 'a document block in base64'], ['رابط عام فقط', 'only a public link'], ['مستحيل', 'impossible']], 0, B('document.', 'Document.')),
        Q(B('يعيد الـ SDK المحاولة وحده عند:', 'The SDK retries by itself on:'), [['429 و5xx وoverloaded', '429, 5xx and overloaded'], ['400', '400'], ['لا شيء', 'nothing']], 0, B('مؤقت.', 'Transient.')),
        Q(B('retry-after:', 'retry-after:'), [['انتظر هذه المدة', 'wait that long'], ['تجاهله', 'ignore it'], ['أعد فوراً', 'retry at once']], 0, B('احترام.', 'Respect.')),
        Q(B('cache_read_input_tokens > 0:', 'cache_read_input_tokens > 0:'), [['الـ prompt caching يعمل', 'prompt caching is working'], ['خطأ', 'an error'], ['انقطع الرد', 'the reply was cut']], 0, B('كاش.', 'Cache.'))
      ] }
  ]
};
