// n8n week 31 — WhatsApp, email and messaging at scale: the WhatsApp Business Cloud API, bulk sending,
// email that arrives, incoming messages and statuses, consent and unsubscribing.
// Written to the full standard (docs/CONTENT.md); the days live in ./w31/.
// HONESTY NOTE: no WhatsApp Business account, no Meta app and no mail provider account was used in preparing
// this week (creating one needs the owner); no WhatsApp message was sent and no mail left this computer.
// What was run for real on 2026-12-27, on n8n 2.42.5 and postgres:16: the Send Email node into a local SMTP
// sink (what is put on the wire, the default n8n attribution, CC / BCC / Reply-To, a recipient refused with
// 550 and with 451, two recipients of whom one is refused, the two On Error settings, Loop Over Items with a
// Wait); a signed unsubscribe link built and checked with the Crypto node; and in Postgres: an outbox with
// a unique key, a claim with FOR UPDATE SKIP LOCKED by two workers, a status rank guard, a suppression list,
// consent, the 24-hour window, quiet hours with AT TIME ZONE, a frequency cap, and campaign numbers with
// FILTER and NULLIF. Also read: n8n's own descriptions of the WhatsApp, Send Email and mail-provider nodes,
// and the public DNS records (SPF, DMARC) of gmail.com, n8n.io and example.com. NOT run: any call to Meta or
// a mail provider, a template approval, limits, prices, DKIM signing, inbox placement, real statuses or
// incoming messages. WhatsApp's rules are Meta's as documented when this was written; nothing here is legal
// advice. Each lesson says so and sends the learner to the provider's documentation and the client's adviser.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('محترف', 'Professional'),
  title: B('واتساب والإيميل والرسائل على نطاق كبير', 'WhatsApp, email and messaging at scale'),
  goal: B('ترسل آلاف الرسائل دون أن تُحظر أو تزعج: قواعد واتساب الرسمية، والإرسال بدفعات من طابور، وبريد موثَّق يُقرأ ارتداده، ووارد وحالات تُتابع، وموافقة وإلغاء اشتراك يُحترمان.',
    'Send thousands of messages with no ban and no nuisance: WhatsApp’s official rules, sending in batches from a queue, authenticated mail whose bounces are read, incoming messages and statuses that are followed, and consent and unsubscribing that are respected.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w31/' + d + '.js'); delete require.cache[f]; return require(f); })
};
