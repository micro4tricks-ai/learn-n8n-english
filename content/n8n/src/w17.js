// n8n week 17 — LLMs and prompts (the start of month 5): how a model works (tokens, the context window,
// temperature), writing a prompt, structured output, classification and summarisation, quality and cost.
// Written to the full standard (docs/CONTENT.md); the days live in ./w17/.
// The AI nodes were run on a real n8n 2.42.5 with a local 4B Gemma-family model through Ollama (2026-12-23):
// Basic LLM Chain → { text }; with a Structured Output Parser → { output: {…} } and 382 prompt tokens against 47;
// a JSON example makes every field required ("Model output doesn't fit required format" on a null), a manual
// schema with ["string", "null"] accepts it; the Information Extractor omits an optional field not found; the Text
// Classifier sends the unchanged item out of its category's output (two outputs with vague descriptions), with an
// extra Other output on request; the Summarization Chain → { output: { text } }; temperature 0 repeated the answer
// and 1.5 did not. The drills need no model: they check the code around it (parsing, validating, measuring).
// No provider price or model name is taught as a fact: both change.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-23',
  level: B('متقدم', 'Advanced'),
  title: B('الـ LLMs والـ Prompts', 'LLMs and prompts'),
  goal: B('تستخدم نماذج اللغة في n8n كما يستخدمها محترف: تفهم الـ tokens والتكلفة، وتكتب prompts واضحة بأمثلة، وتفرض على المخرج شكلاً ثابتاً وتتحقق منه، وتصنّف وتلخّص، وتقيس الجودة بأرقام قبل أن تسلّم.',
    'Use language models in n8n the way a professional does: understand tokens and cost, write clear prompts with examples, enforce a fixed shape on the output and validate it, classify and summarise, and measure quality with figures before you deliver.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w17/' + d + '.js'); delete require.cache[f]; return require(f); })
};
