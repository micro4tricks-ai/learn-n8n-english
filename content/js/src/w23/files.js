// The practice portal of the week, and the file that opens it together with a browser. The learner copies both on day 1;
// tools/test_web_examples.js writes them next to the Node examples. portal.mjs needs no package; open.mjs needs playwright.
module.exports = {
  'portal.mjs': `// A small supplier portal for your computer: "Tihama Beans", an old website without an API for its customers.
// Made for practice. No packages, no internet: Node starts it on 127.0.0.1 and it forgets everything when it stops.
//   node portal.mjs            open http://127.0.0.1:4700 and look around (buyer@mokha.test, the password is coffee-4711)
//   startPortal({ ... })       for programs; see the settings below
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";

const NAMES = ["House blend", "Yirgacheffe", "Decaf", "Sidamo", "Guji", "Harari", "Huila", "Narino", "Antigua", "Cobán",
  "Tarrazu", "Santos", "Cerrado", "Mandheling", "Java", "Kenya AA", "Kilimanjaro", "Khawlani", "Haraz", "Bani Matar", "Filter paper", "Drip bags"];
const PRICES = [68, 84, 75, 79.5, 96, 88, 71, 73, 82, 77, 91, 62, 64.5, 80, 78, 99, 87, 140, 155, 148, 9.25, 31];
const escape = text => String(text).replace(/[&<>"]/g, sign => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);
const money = amount => amount.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " SAR";

export const PEOPLE = { "buyer@mokha.test": "coffee-4711" };
export const INVOICES = [
  { id: "INV-880", date: "2027-01-02", lines: [["House blend", 20, 68], ["Decaf", 6, 75]] },
  { id: "INV-874", date: "2026-12-26", lines: [["Yirgacheffe", 12, 84], ["Filter paper", 40, 9.25]] },
  { id: "INV-861", date: "2026-12-12", lines: [["House blend", 16, 66]] },
];

// The settings. Each of them is something that real websites do.
//   slow      milliseconds before the prices arrive             look      1 or 2: before and after a new design. 2 shows the old rows until the new ones are there
//   session   milliseconds until you are signed out             code      a text: the second step asks for this code
//   banner    a cookie banner lies over the page                fail      how many times the prices answer 503 first
//   lose      how many orders are kept, but the answer is lost  prices    your own list [{ item, price, stock }]
//   closed    a text: every page shows it, with the status 200  crowd     true: 30 pieces of advertising on every page
export async function startPortal({ port = 0, slow = 300, look = 1, session = 3_600_000, code = "", banner = false, fail = 0, lose = 0, closed = "", crowd = false, prices } = {}) {
  const set = { slow, look, session, code, banner, fail, lose, closed, crowd };
  const list = prices ?? NAMES.map((item, i) => ({ item, price: PRICES[i], stock: i % 7 === 4 ? 0 : 20 + i * 3 }));
  const signedIn = new Map(), orders = [], seen = [], wrong = {};
  const odd = () => "c" + randomBytes(3).toString("hex");           // class names that change each time, as build tools make them

  const page = (title, body, { user = "", script = "" } = {}) => \`<!doctype html><html lang="en"><meta charset="utf-8"><title>\${title} - Tihama Beans</title>
<style>body{font:16px system-ui;margin:0 auto;max-width:900px;padding:16px}nav a{margin-right:14px}td,th{padding:6px 12px;text-align:left;border-bottom:1px solid #ddd}
label{display:block;margin:10px 0}[role=alert]{color:#a11}.over{position:fixed;inset:auto 0 0 0;height:70%;background:#fffbe9;border-top:2px solid #704214;padding:20px}[hidden]{display:none}</style>
\${user ? \`<nav aria-label="Main"><a href="/">Home</a><a href="/prices">Prices</a><a href="/orders">Orders</a><a href="/order">New order</a><a href="/invoices">Invoices</a><a href="/terms" target="_blank">Terms</a></nav>\` : ""}
<main><h1>\${title}</h1>\${body}</main>
\${set.crowd ? Array.from({ length: 30 }, (_, i) => \`<img alt="" width="8" height="8" src="/ad/\${i}.svg">\`).join("") : ""}
\${set.banner && user ? \`<div class="over" role="dialog" aria-label="Cookies"><p>We use cookies.</p><button onclick="this.parentElement.remove()">Accept all</button> <button onclick="this.parentElement.remove()">Only necessary</button></div>\` : ""}
<script>\${script}</script></html>\`;

  const pricesPage = () => page("Prices", \`
<form role="search" onsubmit="event.preventDefault();from=0;load()"><label>Search <input type="search" id="q"></label></form>
<p role="status" id="s">Loading…</p><div id="list"></div><button id="next" disabled>Next page</button><p id="basket">Basket: 0</p>\`, { user: "x", script: \`
let from = 0, basket = 0; const $ = id => document.getElementById(id);
async function load() {
  \${set.look === 1 ? '$("s").textContent = "Loading…"; ' : ""}$("next").disabled = true;
  const response = await fetch("/api/prices?from=" + from + "&q=" + encodeURIComponent($("q").value));
  if (!response.ok) { $("s").textContent = "The prices are not available right now."; $("s").setAttribute("role", "alert"); return; }
  $("s").setAttribute("role", "status");
  const { rows, total } = await response.json();
  const price = row => row.price.toLocaleString("en-US", { minimumFractionDigits: 2 }) + " SAR", stock = row => row.stock ? "In stock" : "Sold out";
  const button = row => '<button ' + (row.stock ? "" : "disabled") + ' onclick="add()">Add to basket</button>';
  $("list").innerHTML = \${set.look === 1}
    ? '<table class="\${odd()}"><thead><tr><th>Item</th><th>Price</th><th>Stock</th><th></th></tr></thead><tbody>' + rows.map(row => '<tr class="\${odd()}"><td>' + row.item + "</td><td>" + price(row) + "</td><td>" + stock(row) + "</td><td>" + button(row) + "</td></tr>").join("") + "</tbody></table>"
    : '<div class="\${odd()}"><table><thead><tr><th>Stock</th><th>Item</th><th>New price</th><th>Price</th><th></th></tr></thead><tbody>' + rows.map(row => "<tr><td>" + stock(row) + "</td><td><b>" + row.item + "</b></td><td></td><td><span>" + price(row) + "</span></td><td>" + button(row) + "</td></tr>").join("") + "</tbody></table></div>";
  $("s").textContent = (total ? from + 1 : 0) + " to " + (from + rows.length) + " of " + total; $("next").disabled = from + rows.length >= total;
}
function add() { basket++; $("basket").textContent = "Basket: " + basket; }
$("next").onclick = () => { from += 10; load(); }; load();\` });

  const orderPage = (problem = "") => page("New order", \`\${problem ? \`<p role="alert">\${escape(problem)}</p>\` : ""}
<form method="post" action="/order" enctype="multipart/form-data" onsubmit="return confirm('Send ' + this.pieces.value + ' x ' + this.item.value + '?')">
<label>Item <select name="item" required><option value="">Choose…</option>\${list.map(row => \`<option \${row.stock ? "" : "disabled"}>\${escape(row.item)}</option>\`).join("")}</select></label>
<label>Pieces <input name="pieces" type="number" min="1" required></label>
<label>Delivery day <input name="day" type="date" required></label>
<label>Your reference <input name="reference" maxlength="20"></label>
<label><input name="gate" type="checkbox" value="yes"> Leave at the gate</label>
<label>Purchase order <input name="file" type="file"></label>
<iframe title="Delivery times" src="/times" width="400" height="90"></iframe>
<p><button>Send order</button></p></form>\`, { user: "x" });

  const server = createServer(async (request, response) => {
    const url = new URL(request.url, "http://x"), path = url.pathname, chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString("utf8");
    if (path === "/favicon.ico") return response.writeHead(204).end();
    seen.push({ method: request.method, path: path + url.search, agent: request.headers["user-agent"] ?? "", at: Date.now() });
    const send = (status, text, headers = {}) => response.writeHead(status, { "content-type": "text/html; charset=utf-8", ...headers }).end(text);
    const go = (to, headers = {}) => response.writeHead(303, { location: to, ...headers }).end();
    if (path.startsWith("/ad/")) return send(200, '<svg xmlns="http://www.w3.org/2000/svg"><rect width="8" height="8"/></svg>', { "content-type": "image/svg+xml" });
    if (set.closed) return send(200, page("Notice", \`<p>\${escape(set.closed)}</p>\`));

    const cookie = Object.fromEntries((request.headers.cookie ?? "").split("; ").filter(Boolean).map(part => part.split("=")));
    const visit = signedIn.get(cookie.sid), user = visit && visit.ends > Date.now() && !visit.waits ? visit.email : "";
    const fields = new URLSearchParams(body);
    if (path === "/login" && request.method === "GET") return send(200, page("Sign in", \`<form method="post"><label>Email <input name="email" type="email"></label><label>Password <input name="password" type="password"></label><button>Sign in</button></form>\${url.searchParams.has("bye") ? "<p>You were signed out.</p>" : ""}\`));
    if (path === "/login") {
      const email = fields.get("email") ?? "";
      if ((wrong[email] ?? 0) >= 3) return send(200, page("Sign in", \`<p role="alert">This account is locked. Call us.</p>\`));
      if (!PEOPLE[email] || PEOPLE[email] !== fields.get("password")) { wrong[email] = (wrong[email] ?? 0) + 1; return send(200, page("Sign in", \`<p role="alert">Email or password is wrong.</p><form method="post"><label>Email <input name="email" type="email"></label><label>Password <input name="password" type="password"></label><button>Sign in</button></form>\`)); }
      const sid = randomBytes(12).toString("hex"); signedIn.set(sid, { email, ends: Date.now() + set.session, waits: !!set.code }); wrong[email] = 0;
      return go(set.code ? "/code" : "/", { "set-cookie": \`sid=\${sid}; HttpOnly; Path=/; SameSite=Lax\` });
    }
    if (path === "/code" && visit?.waits) {
      if (request.method === "POST" && fields.get("code") === set.code) { visit.waits = false; return go("/"); }
      return send(200, page("One more step", \`\${request.method === "POST" ? '<p role="alert">This code is wrong.</p>' : ""}<form method="post"><label>Code from your phone <input name="code" autocomplete="one-time-code"></label><button>Continue</button></form>\`));
    }
    if (!user) return path.startsWith("/api/") ? send(401, '{"error":"sign in first"}', { "content-type": "application/json" }) : go("/login?bye=1");

    if (path === "/") return send(200, page("Welcome, Mokha Coffee", \`<p>Your last invoice: \${INVOICES[0].id}</p><p><a href="/prices">See the prices</a></p>\`, { user }));
    if (path === "/prices") return send(200, pricesPage());
    if (path === "/api/prices") {
      await new Promise(done => setTimeout(done, set.slow));
      if (set.fail > 0) { set.fail--; return send(503, '{"error":"busy"}', { "content-type": "application/json" }); }
      const q = (url.searchParams.get("q") ?? "").toLowerCase(), from = Number(url.searchParams.get("from") ?? 0), found = list.filter(row => row.item.toLowerCase().includes(q));
      return send(200, JSON.stringify({ rows: found.slice(from, from + 10), total: found.length }), { "content-type": "application/json" });
    }
    if (path === "/times") return send(200, \`<!doctype html><title>Times</title><fieldset><legend>Delivery time</legend><label><input type="radio" name="t" onclick="parent.picked='morning'"> Morning</label><label><input type="radio" name="t" onclick="parent.picked='evening'"> Evening</label></fieldset>\`);
    if (path === "/terms") return send(200, page("Terms", "<p>Programs may visit at night, between 01:00 and 05:00, with one page at a time. Do not publish our prices.</p>", { user }));
    if (path === "/invoices") return send(200, page("Invoices", \`<table><thead><tr><th>Number</th><th>Date</th><th>Total</th><th></th></tr></thead><tbody>\${INVOICES.map(one => \`<tr><td>\${one.id}</td><td>\${one.date}</td><td>\${money(one.lines.reduce((sum, [, n, p]) => sum + n * p, 0))}</td><td><form method="post" action="/invoices/\${one.id}"><button>Download CSV</button></form></td></tr>\`).join("")}</tbody></table>\`, { user }));
    if (path.startsWith("/invoices/")) {
      const one = INVOICES.find(invoice => invoice.id === path.slice(10)); if (!one) return send(404, page("Not found", "", { user }));
      return send(200, "item,pieces,price\\n" + one.lines.map(line => line.join(",")).join("\\n") + "\\n", { "content-type": "text/csv", "content-disposition": \`attachment; filename="\${one.id}.csv"\` });
    }
    if (path === "/order" && request.method === "GET") return send(200, orderPage());
    if (path === "/order") {
      const field = name => body.match(new RegExp(\`name="\${name}"(?:; filename="([^"]*)")?[^]*?\\\\r\\\\n\\\\r\\\\n([^]*?)\\\\r\\\\n--\`))?.slice(1) ?? [];
      const order = { id: "T-" + (501 + orders.length), item: field("item")[1], pieces: Number(field("pieces")[1]), day: field("day")[1], reference: field("reference")[1] ?? "", gate: field("gate")[1] === "yes", file: field("file")[0] ?? "" };
      const row = list.find(one => one.item === order.item);
      if (!row || !(order.pieces > 0)) return send(200, orderPage("Choose an item and a number of pieces."));
      if (order.pieces > row.stock) return send(200, orderPage(\`Only \${row.stock} left of \${order.item}.\`));
      orders.push(order);
      if (set.lose > 0) { set.lose--; return send(502, page("Something went wrong", "<p>The server did not answer in time.</p>")); }
      return go(\`/orders/\${order.id}\`);
    }
    if (path === "/orders") return send(200, page("Orders", orders.length ? \`<table><thead><tr><th>Number</th><th>Reference</th><th>Item</th><th>Pieces</th></tr></thead><tbody>\${orders.map(one => \`<tr><td>\${one.id}</td><td>\${escape(one.reference)}</td><td>\${escape(one.item)}</td><td>\${one.pieces}</td></tr>\`).join("")}</tbody></table>\` : "<p>No orders yet.</p>", { user }));
    const order = orders.find(one => path === \`/orders/\${one.id}\`);
    if (order) return send(200, page(\`Order \${order.id}\`, \`<p role="status">We received your order: \${order.pieces} x \${escape(order.item)}, for \${order.day}.</p>\`, { user }));
    send(404, page("Not found", "<p>No such page.</p>", { user }));
  });
  await new Promise((ready, problem) => server.once("error", problem).listen(port, "127.0.0.1", ready));
  return { url: \`http://127.0.0.1:\${server.address().port}\`, set, list, orders, seen, signOutAll: () => signedIn.clear(),
    close: () => new Promise(done => { server.close(done); server.closeAllConnections(); }) };
}

if (process.argv[1]?.endsWith("portal.mjs")) console.log("The portal is open:", (await startPortal({ port: 4700, slow: 700, banner: true })).url, "(stop it with Ctrl+C)");
`,
  'open.mjs': `// Opens the portal and a browser, lets you work, and closes both, whatever happens.
//   SHOW=1 node main.mjs     shows the window, and goes slowly
import { chromium } from "playwright";
import { startPortal } from "./portal.mjs";

export async function signIn(page, url, email = "buyer@mokha.test", password = "coffee-4711") {
  await page.goto(url + "/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
}

export async function visit(settings, work) {
  const show = !!process.env.SHOW;
  const portal = await startPortal(settings);
  const browser = await chromium.launch({ headless: !show, slowMo: show ? 400 : 0 });   // { channel: "msedge" } uses the Edge that you have
  try {
    const context = await browser.newContext();
    context.setDefaultTimeout(5_000);                    // 30 seconds, if you say nothing
    const page = await context.newPage();
    if (settings.signIn !== false) await signIn(page, portal.url);
    return await work({ page, context, browser, portal, url: portal.url });
  } finally {
    await browser.close();
    await portal.close();
  }
}
`
};
