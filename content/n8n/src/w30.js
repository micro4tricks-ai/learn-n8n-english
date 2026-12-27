// n8n week 30 — e-commerce, payments and webhook signatures: the order lifecycle, payments, signatures,
// stock and shipping, refunds and reconciliation.
// Written to the full standard (docs/CONTENT.md); the days live in ./w30/.
// HONESTY NOTE: no shop, payment-gateway or carrier account was used in preparing this week (creating one
// needs the owner), and no real payment was made. What was run for real on 2026-12-27, on n8n 2.42.5 and
// postgres:16: the Webhook node's Raw Body option (the parsed body plus a binary property of the exact bytes),
// the Crypto node's HMAC over those raw bytes (valid for a compact, a spaced and an Arabic body, false for a
// tampered one), the same HMAC over JSON.stringify(body) (invalid for a spaced body and for 100.0),
// require('crypto') in a Code node (refused by default, allowed with NODE_FUNCTION_ALLOW_BUILTIN=crypto);
// and in Postgres: floats against minor units, guarded status moves, a payment recorded twice, a guarded
// stock decrement with two concurrent buyers, reservations, a refund sum guard, a FULL OUTER JOIN
// reconciliation and a ledger. Also read: n8n's own descriptions of the Stripe, Shopify and WooCommerce
// nodes and triggers. NOT run: any call to a real provider, its signature scheme, its payloads, its fees.
// Each lesson says so and sends the learner to their provider's documentation; what belongs in a client's
// books is their accountant's decision.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-27',
  level: B('محترف', 'Professional'),
  title: B('التجارة الإلكترونية والمدفوعات وتواقيع الـ Webhooks', 'E-commerce, payments and webhook signatures'),
  goal: B('تبني خلف متجر نظاماً يوثق به في المال والبضاعة: طلب يتحرك بحالات محروسة، ودفعة تُتحقق وتُطابق وتُسجَّل مرة، وتوقيع يُفحص على البايتات الخام، ومخزون لا يُباع مرتين، ورد مال ومطابقة يومية.',
    'Build behind a shop a system trusted with money and goods: an order moving through guarded states, a payment verified, matched and recorded once, a signature checked over the raw bytes, stock not sold twice, and refunds with a daily reconciliation.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { const f = require.resolve('./w30/' + d + '.js'); delete require.cache[f]; return require(f); })
};
