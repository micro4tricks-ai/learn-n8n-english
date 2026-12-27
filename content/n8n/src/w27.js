// n8n week 27 — reliability: failure modes and timeouts, retrying wisely, idempotency in practice, quarantine
// and replay, circuit breakers and graceful degradation.
// Written to the full standard (docs/CONTENT.md); the days live in ./w27/.
// Run for real on 2026-12-27 in throw-away containers (official image 2.42.5, postgres:16): the error item of
// an HTTP Request node for a timeout, a closed port, an unknown name, a 404, a 500 and a 429; a node with and
// without a Timeout option; a workflow timeout; Retry On Fail against a counting server (a server healing on
// the third call, a 404, a 429 with Retry-After, maxTries 10 and 2); a hand-built retry loop on the same
// servers; a server recording an order before a slow reply, called with a short timeout and retries, with and
// without a Remove Duplicates node on the key; ON CONFLICT DO NOTHING RETURNING and a claiming UPDATE in
// Postgres; and a hand-built circuit breaker through ten calls. NOT run: a real payment provider's idempotency
// header, a message broker's dead-letter queue, the breaker's state in a table under concurrent calls, and
// jitter on a real crowd. Each says so in its lesson.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('محترف', 'Professional'),
  title: B('الاعتمادية: إعادة المحاولة والـ idempotency والعزل والقواطع', 'Reliability: retries, idempotency, quarantine and circuit breakers'),
  goal: B('تبني أنظمة تكمل عملها حين تنقطع الشبكة أو تتعطل خدمة: تصنّف كل فشل، وتعيد المحاولة حين تنفع فقط، وتجعل التكرار بلا ضرر، وتعزل ما لا يمر دون أن يضيع، وتتوقف عن طرق خدمة ساقطة حتى تعود.',
    'Build systems that keep working when the network drops or a service breaks: classify every failure, retry only when it helps, make repeating harmless, quarantine what does not pass without losing it, and stop knocking on a fallen service until it returns.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w27/' + d + '.js'); delete require.cache[f]; return require(f); })
};
