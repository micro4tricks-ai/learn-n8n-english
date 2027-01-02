// The practice API of the week: the Node examples import it (tools/test_web_examples.js writes it next to them), and the learner copies it on day 1.
module.exports = { 'api.mjs': `// api.mjs: a small shop API to practise with. It lives in memory: each start is a new day.
//   node api.mjs                     in a window of its own; it shows each question that comes. Ctrl+C ends it
//   import { BASE } from "./api.mjs"  inside a program: the shop opens with it, and closes with it
// How it is built is the subject of week 18. Use it this week as you use any API: from outside.
import { createServer } from "node:http";
export const BASE = "http://localhost:3900";

const products = [
  { id: "house", name: "House blend", price: 25, stock: 40 }, { id: "yirga", name: "Yirgacheffe", price: 30, stock: 12 },
  { id: "decaf", name: "Decaf", price: 28, stock: 0 }, { id: "grinder", name: "Brava grinder", price: 420, stock: 3 },
  { id: "box", name: "Gift box", price: 150, stock: 9 }
];
const orders = Array.from({ length: 47 }, (_, i) => ({
  id: 1001 + i, name: ["Reem", "Fahad", "Maha", "Abu Ali"][i % 4], status: ["new", "paid", "shipped"][i % 3], total: 50 + i * 7 % 90
}));
const keys = new Map(), seen = new Map();
let window = { start: 0, used: 0 };
const wait = ms => new Promise(ready => { const timer = setTimeout(ready, ms); if (!import.meta.main) timer.unref(); });
const findOrder = id => orders.find(order => order.id === Number(id));
const no = (status, error, more) => ({ status, body: { error, ...more } });

// [method, path, what it does]. \`a\` has: id, query, body (from JSON), headers, and what the client is called
const routes = [
  ["GET", "/products", a => ({ body: products.filter(p => p.name.toLowerCase().includes((a.query.get("q") ?? "").toLowerCase()) && p.price <= Number(a.query.get("max") ?? Infinity)) })],
  ["GET", "/products/:id", a => { const p = products.find(p => p.id === a.id); return p ? { body: p } : no(404, "no such product"); }],
  ["GET", "/orders", a => {
    const size = Math.min(Number(a.query.get("size") ?? 10), 20), page = Number(a.query.get("page") ?? 1), status = a.query.get("status");
    const all = orders.filter(order => !status || order.status === status);
    return { body: { orders: all.slice((page - 1) * size, page * size), page, pages: Math.ceil(all.length / size), total: all.length } };
  }],
  ["GET", "/orders/:id", a => { const order = findOrder(a.id); return order ? { body: order } : no(404, "no such order"); }],
  ["POST", "/orders", a => {
    const fields = {}, product = products.find(p => p.id === a.body?.product), bags = a.body?.bags;
    if (!a.body?.name) fields.name = "is missing";
    if (!product) fields.product = "is not sold here";
    if (!Number.isInteger(bags) || bags < 1) fields.bags = "must be a whole number from 1";
    if (Object.keys(fields).length) return no(422, "please correct the order", { fields });
    const key = a.headers["idempotency-key"], text = JSON.stringify(a.body), before = keys.get(key);
    if (before) return before.text === text ? before.answer : no(409, "this key came with a different order");
    const order = { id: orders.at(-1).id + 1, name: a.body.name, status: "new", total: product.price * bags };
    orders.push(order);
    const answer = { status: 201, headers: { location: \`/orders/\${order.id}\` }, body: order };
    if (key) keys.set(key, { text, answer });
    return answer;
  }],
  ["PATCH", "/orders/:id", a => { const order = findOrder(a.id); if (!order) return no(404, "no such order"); if (!["new", "paid", "shipped"].includes(a.body?.status)) return no(422, "please correct the order", { fields: { status: "must be new, paid or shipped" } }); order.status = a.body.status; return { body: order }; }],
  ["DELETE", "/orders/:id", a => { const i = orders.findIndex(order => order.id === Number(a.id)); if (i < 0) return no(404, "no such order"); orders.splice(i, 1); return { status: 204 }; }],
  ["GET", "/sales", a => {                                                 // only for those who may see it
    const who = { "Bearer practice-huda": "owner", "Bearer practice-sami": "staff" }[a.headers.authorization];
    if (!who) return { ...no(401, "who are you?"), headers: { "www-authenticate": "Bearer" } };
    return who === "owner" ? { body: { orders: orders.length, sales: orders.reduce((sum, order) => sum + order.total, 0) } } : no(403, "this is only for the owner");
  }],
  ["GET", "/busy", a => {                                                  // two times busy, and then fine; then again
    const n = (seen.get(a.who) ?? 0) + 1; seen.set(a.who, n % 3);
    return n < 3 ? { ...no(503, "busy, please try later"), headers: { "retry-after": "1" } } : { body: { fine: true, tries: n } };
  }],
  ["GET", "/limited", () => {                                              // five questions in two seconds
    if (Date.now() - window.start > 2000) window = { start: Date.now(), used: 0 };
    window.used += 1;
    return window.used <= 5 ? { body: { left: 5 - window.used } } : { ...no(429, "too many questions"), headers: { "retry-after": "2" } };
  }],
  ["GET", "/slow", async a => { await wait(Number(a.query.get("ms") ?? 3000)); return { body: { done: true } }; }],
  ["GET", "/down", () => ({ status: 502, html: "<html><h1>Bad gateway</h1></html>" })],
  ["GET", "/repair", () => ({ html: "<!doctype html><h1>We are back soon</h1>" })],       // 200, and not JSON
  ["GET", "/cut", () => ({ cut: true })],                                   // the line breaks in the middle
  ["GET", "/old-products", () => ({ status: 301, headers: { location: "/products" } })],
  ["POST", "/echo", a => ({ body: { type: a.headers["content-type"] ?? null, length: a.text.length, text: a.text } })]
];

const server = createServer(async (request, response) => {
  const url = new URL(request.url, BASE), [, first, id] = url.pathname.split("/");
  let text = ""; for await (const part of request) text += part;
  const allowed = { "access-control-allow-origin": "http://localhost:8000", "access-control-allow-headers": "content-type, authorization, idempotency-key", "access-control-allow-methods": "GET, POST, PATCH, DELETE" };
  const send = (status, headers, body) => { response.writeHead(status, { ...allowed, ...headers }).end(body); if (import.meta.main && first !== "favicon.ico") console.log(\`\${request.method} \${request.url} -> \${status}\`); };
  if (request.method === "OPTIONS") return send(204, {});
  const fits = routes.filter(([, path]) => path === \`/\${first}\${id === undefined ? "" : "/:id"}\`), route = fits.find(([method]) => method === request.method);
  let answer, body;
  try { body = text && (request.headers["content-type"] ?? "").includes("json") ? JSON.parse(text) : undefined; }
  catch { answer = no(400, "this is not JSON"); }
  answer ??= route ? await route[2]({ id, query: url.searchParams, headers: request.headers, body, text, who: url.searchParams.get("who") ?? "" }) : fits.length ? no(405, "not with this method") : no(404, "no such address");
  if (answer.cut) return request.socket.destroy();
  if (answer.html) return send(answer.status ?? 200, { "content-type": "text/html; charset=utf-8", ...answer.headers }, answer.html);
  send(answer.status ?? 200, { ...(answer.body ? { "content-type": "application/json" } : {}), ...answer.headers }, answer.body && JSON.stringify(answer.body));
});
await new Promise((ready, failed) => {
  server.once("error", error => error.code === "EADDRINUSE" && !import.meta.main ? ready() : failed(error));   // it is open in another window: use that one
  server.listen(3900, "localhost", ready);
});
if (import.meta.main) console.log(\`The shop is open: \${BASE}/products\`);
else { server.unref(); server.on("connection", socket => socket.unref()); }
` };
