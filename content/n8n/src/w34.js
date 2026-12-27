// n8n week 34 — AI evaluation and guardrails: why evaluate, evaluation inside n8n, a model as judge,
// guardrails before the model, guardrails after the model.
// Written to the full standard (docs/CONTENT.md); the days live in ./w34/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-28 with ONE small local model
// (qwen2.5:3b through Ollama, temperature 0) on a handful of texts, on n8n 2.42.5 (Evaluation node 4.8,
// Guardrails node 2). They are observations that show where to look, not rates, and each lesson says so.
// Run for real: Set Metrics with String Similarity (1 / 0.479 / 0.4375), Categorization (case-sensitive),
// Tools Used, Correctness (5, 4, 4 for a date wrong by a day three times, 3 with an invented refund, 2 for
// the right answer in Arabic, 1 for a wrong one; about 1110 prompt tokens a call; an empty answer failing
// the execution with "Actual answer is missing") and Helpfulness (1 / 1 / 1); Check If Evaluating in a
// regular execution (Normal); Guardrails Sanitize (mail and card masked, a Saudi phone not, a false
// IN_AADHAAR entity, the URL guard mangling a mail's domain, the secret guard swallowing a full stop) and
// Classify (Keywords with no model call; Jailbreak at about 970 prompt tokens a text, failing a DAN text
// and passing "Ignore all previous instructions" with a score of 0; Topical Alignment's default prompt
// answering upside down). NOT run: the evaluations tab and an Evaluation Trigger run (they need the owner
// account in the editor), a Data table (the node answered "the module is disabled" from the command line),
// Google Sheets as a dataset, any cloud model or price, the NSFW and custom model guards, and the input and
// output gates of days 4 to 6 on live traffic: those gates are this week's design, tried in the drills on a
// real n8n with fixed cases, and their word lists, patterns and limits are examples to replace.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-28',
  level: B('محترف', 'Professional'),
  title: B('تقييم الذكاء الاصطناعي وحواجز الأمان', 'AI evaluation and guardrails'),
  goal: B('تستبدل بـ«يبدو أنه يعمل» قياساً: مجموعة حالات، ومقاييس تعرف حدودها، وحكماً بالموديل معايَراً. ثم تضع بوابة قبل الموديل وبوابة بعده، وتعرف بالقياس ما تمسكه كل واحدة وما يفوتها.',
    'Replace “it seems to work” with a measurement: a set of cases, metrics whose limits you know, and a calibrated judge by a model. Then put a gate before the model and a gate after it, knowing by measurement what each catches and what slips past it.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w34/' + d)]; return require('./w34/' + d); })
};
