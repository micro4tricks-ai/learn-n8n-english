// The practice website of the week. The learner copies it on day 1; tools/test_web_examples.js writes it next to the Node examples. It needs no package.
module.exports = {
  'guide.mjs': `// A small public website for your computer: "Qahwa Guide", the prices of coffee beans from many roasters.
// Made for practice. No packages, no internet: Node starts it on 127.0.0.1. All shops, prices and people in it are invented.
//   node guide.mjs             open http://127.0.0.1:4800 and look around
//   startGuide({ ... })        for programs; see the settings below
import { createServer } from "node:http";
import { createHash, randomBytes } from "node:crypto";

const ROWS = \`ethiopia|Yirgacheffe|Wadi Roasters|250 g|68|1
ethiopia|Sidamo|Wadi Roasters|250 g|64.5|1
ethiopia|Guji Natural|Najd Coffee|250 g|79|1|96
ethiopia|Harari|Najd Coffee|1 kg|240|1
ethiopia|Limu|Blue Door|250 g|59|0
ethiopia|Kaffa Forest|Blue Door|500 g|132|1
ethiopia|Bench Maji|Wadi Roasters|250 g|71|1
ethiopia|Gesha Village|Najd Coffee|1 kg|1140|1
yemen|Haraz & Ismaili|Sarawat|250 g|155|1
yemen|Bani Matar|Sarawat|250 g|148|1
yemen|Khawlani|Jazan Hills|500 g|210|1
yemen|Yafa|Sarawat|250 g|139|0
yemen|Hufash|Jazan Hills|250 g|call|1
blends|House Espresso|Blue Door|1 kg|125|1
blends|Morning Blend|Wadi Roasters|500 g|74|1|82
blends|Decaf Nights|Blue Door|250 g|49|1
blends|Saudi Blonde|Jazan Hills|500 g|66|1\`;
const TITLES = { ethiopia: "Ethiopia", yemen: "Yemen", blends: "Blends" }, SIZE = 5;
const escape = text => String(text).replace(/[&<>"]/g, sign => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sign]);
const fixed = amount => amount.toLocaleString("en-US", { minimumFractionDigits: 2 });
const eastern = amount => amount.toFixed(2).replace(/\\d/g, digit => "٠١٢٣٤٥٦٧٨٩"[digit]).replace(".", "٫");

// The settings. Each of them is something that real websites do.
//   look    1 or 2: before and after a new design                 data    false: no JSON-LD in the pages
//   pace    milliseconds; whoever asks faster gets a 429          fail    how many pages of beans answer 503 first
//   robots  the text of robots.txt, or a number: its status       slow    milliseconds before each answer
//   change  (path, html) => another html, for one page            answer  (path) => ({ status, headers, body }), or nothing for the usual page
export async function startGuide({ port = 0, look = 1, data = true, pace = 0, fail = 0, robots, slow = 0, change, answer } = {}) {
  const set = { look, data, pace, fail, robots, slow, change, answer }, seen = [];
  const list = ROWS.split("\\n").map(line => line.split("|")).map(([group, name, roaster, weight, price, stock, before], i) => ({
    id: \`QG-\${101 + i}\`, slug: name.toLowerCase().replace(/[^a-z]+/g, "-"), group, name, roaster, weight, price: price === "call" ? null : Number(price), stock: stock === "1", before: before ? Number(before) : null, changed: \`2026-12-\${String(10 + i).padStart(2, "0")}\` }));
  let open = 0, last = 0;

  const page = (title, body, head = "") => \`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>\${escape(title)} | Qahwa Guide</title>\${head}
<style>body{font:16px system-ui;margin:0 auto;max-width:800px;padding:16px}td,th,dt,dd{padding:4px 10px;text-align:left}li{margin:6px 0}</style></head><body>
<header><a href="/">Qahwa Guide</a> <a href="/c/ethiopia">Ethiopia</a> <a href="/c/yemen">Yemen</a> <a href="/c/blends">Blends</a> <a href="/tastings?month=2027-01">Tastings</a> <a href="/cart">Cart (0)</a></header>
<main><h1>\${escape(title)}</h1>\${body}</main>
<footer><a href="/terms">Terms</a> <a href="mailto:hello@qahwa.test">Write to us</a> <a href="https://partner.test/">Our partner</a> <a href="/price-list.pdf">Price list (PDF)</a></footer></body></html>\`;
  // the same price, written the way that different people write it
  const price = (bean, i) => bean.price === null ? "Call for the price" : \`\${bean.before ? \`<del>\${fixed(bean.before)}</del> \` : ""}\${i % 4 === 1 ? \`SAR&nbsp;\${fixed(bean.price)}\` : i % 4 === 3 ? \`\${eastern(bean.price)} ر.س\` : \`\${fixed(bean.price)} SAR\`}\`;
  const beanPage = (bean, i) => {
    const facts = [["Roaster", bean.roaster], ["Weight", bean.weight.replace(" ", "\\u00a0")], ["Stock", bean.stock ? "In stock" : "Sold out"]];
    const ld = { "@context": "https://schema.org", "@type": "Product", sku: bean.id, name: bean.name, brand: { "@type": "Brand", name: bean.roaster }, ...(bean.price !== null && { offers: { "@type": "Offer", price: bean.price.toFixed(2), priceCurrency: "SAR", availability: \`https://schema.org/\${bean.stock ? "InStock" : "OutOfStock"}\` } }) };
    return page(bean.name, \`<p><a href="/c/\${bean.group}">\${TITLES[bean.group]}</a></p>
\${set.look === 1 ? \`<article class="bean" data-id="\${bean.id}"><p class="price">\${price(bean, i)}</p><table class="facts">\${facts.map(([name, value]) => \`<tr><th>\${name}</th><td>\${escape(value)}</td></tr>\`).join("")}</table></article>\`
    : \`<article class="p-\${randomBytes(2).toString("hex")}"><span>\${price(bean, i)}</span><dl>\${facts.map(([name, value]) => \`<dt>\${name}</dt><dd>\${escape(value)}</dd>\`).join("")}</dl></article>\`}
<h2>You may also like</h2><ul><li><a href="/beans/\${list[(i + 1) % list.length].slug}?utm_source=also">\${escape(list[(i + 1) % list.length].name)}</a> from 12.00 SAR a cup</li></ul>
<section id="reviews"><h2>Reviews</h2><p class="review"><b>Reem A.</b>, 0500000000: “Best with a V60.”</p></section>\`,
    \`<link rel="canonical" href="/beans/\${bean.slug}">\${set.data ? \`<script type="application/ld+json">\${JSON.stringify(ld).replaceAll("<", "\\\\u003c")}</script>\` : ""}\`);
  };
  const groupPage = (group, from) => {
    const beans = list.filter(bean => bean.group === group), shown = beans.slice((from - 1) * SIZE, from * SIZE);
    return page(\`\${TITLES[group]}\${from > 1 ? \`, page \${from}\` : ""}\`, \`<p>\${beans.length} beans. Sort by <a href="/c/\${group}?sort=price">price</a> or <a href="/c/\${group}?sort=name">name</a></p>
<ul class="list">\${shown.map(bean => \`<li><a href="/beans/\${bean.slug}?utm_source=list">\${escape(bean.name)}</a> <a href="/beans/\${bean.slug}#reviews">reviews</a></li>\`).join("")}</ul>
\${from * SIZE < beans.length ? \`<a rel="next" href="?page=\${from + 1}">Next</a>\` : ""}\`);
  };

  const server = createServer(async (request, response) => {
    const url = new URL(request.url, "http://x"), path = url.pathname, now = Date.now(), base = \`http://\${request.headers.host}\`;
    const note = { path: path + url.search, agent: request.headers["user-agent"] ?? "", at: now, status: 200, together: ++open };
    seen.push(note); response.on("close", () => { open--; });
    const send = (status, type, body, headers = {}) => {
      const tag = \`"\${createHash("sha1").update(body).digest("hex").slice(0, 12)}"\`;
      note.status = status === 200 && request.headers["if-none-match"] === tag ? 304 : status;
      response.writeHead(note.status, note.status === 304 ? { etag: tag } : { "content-type": type, ...(status === 200 && { etag: tag }), ...headers }).end(note.status === 304 ? undefined : body);
    };
    const html = (body, status = 200) => send(status, "text/html; charset=utf-8", set.change?.(path, body) ?? body);
    const early = set.pace && now - last < set.pace; last = now;
    if (set.slow) await new Promise(done => setTimeout(done, set.slow));
    if (early) return send(429, "text/plain", "Slow down, please.", { "retry-after": "1" });
    const own = set.answer?.(path);
    if (own) return send(own.status, "text/html; charset=utf-8", own.body ?? "", own.headers);
    if (path === "/robots.txt") {
      if (typeof set.robots === "number") return send(set.robots, "text/plain", "");
      return send(200, "text/plain; charset=utf-8", set.robots ?? \`# Qahwa Guide: you are welcome, within limits
User-agent: *
Disallow: /cart
Disallow: /tastings
Disallow: /*?sort=
Disallow: /people/
Allow: /people/roasters
Crawl-delay: 1

User-agent: GreedyBot
Disallow: /

Sitemap: \${base}/sitemap.xml
\`);
    }
    if (path === "/sitemap.xml") return send(200, "application/xml", \`<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\\n\${list.map(bean => \`<url><loc>\${base}/beans/\${bean.slug}</loc><lastmod>\${bean.changed}</lastmod></url>\`).join("\\n")}\\n</urlset>\\n\`);
    if (path === "/") return html(page("Coffee prices in one place", \`<p>\${list.length} beans from \${new Set(list.map(bean => bean.roaster)).size} roasters.</p><ul>\${Object.entries(TITLES).map(([group, title]) => \`<li><a href="/c/\${group}">\${title}</a></li>\`).join("")}</ul>
<p>New: <a href="/beans/khawlani?ref=\${randomBytes(3).toString("hex")}">Khawlani</a>. Gone: <a href="/beans/old-crop">Old crop</a>. Live: <a href="/live">today's auction</a>. <a href="/ar/yemen">بن اليمن</a></p>\`, \`<link rel="alternate" type="application/json" title="The five newest" href="/feed.json">\`));
    if (path === "/feed.json") return send(200, "application/json", JSON.stringify({ items: list.toSorted((a, b) => b.changed.localeCompare(a.changed)).slice(0, 5).map(({ id, name, price, changed }) => ({ id, name, price, changed })) }));
    if (path === "/terms") return html(page("Terms", "<p>You may read our prices with a program, for your own use: one page at a time, one second apart, with your name in the User-Agent. Do not publish our texts again, and leave the reviews alone: they belong to the people who wrote them.</p>"));
    const [, group] = path.match(/^\\/c\\/(\\w+)$/) ?? [], from = Number(url.searchParams.get("page") ?? 1);
    if (group && TITLES[group]) return html(groupPage(group, from));
    if (path === "/beans/haraz") return response.writeHead(301, { location: "/beans/haraz-ismaili" }).end();
    if (path.startsWith("/beans/")) {
      if (set.fail > 0) { set.fail--; return send(503, "text/html", "<h1>We are busy</h1>"); }
      const i = list.findIndex(bean => path === \`/beans/\${bean.slug}\`);
      return i < 0 ? html(page("Nothing here", "<p>This bean has left us. Look at the others.</p>")) : html(beanPage(list[i], i));          // a 200 for a page that is not there
    }
    if (path === "/tastings") {
      const [year, month] = (url.searchParams.get("month") ?? "2027-01").split("-").map(Number), next = new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 7);
      return html(page(\`Tastings in \${year}-\${String(month).padStart(2, "0")}\`, \`<p>Nothing planned.</p><a rel="next" href="/tastings?month=\${next}">\${next}</a>\`));
    }
    if (path === "/live") return html(page("Today's auction", \`<div id="app"></div><noscript>Please switch on JavaScript.</noscript><script>fetch("/api/live.json").then(r => r.json()).then(all => { app.textContent = all.map(one => one.name + ": " + one.bid + " SAR").join(", "); });</script>\`));
    if (path === "/api/live.json") return send(200, "application/json", JSON.stringify([{ name: "Haraz lot 7", bid: 410 }, { name: "Gesha lot 2", bid: 655 }]));
    if (path === "/ar/yemen") {
      const text = \`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="windows-1256"><title>بن اليمن</title></head><body><h1>بن اليمن</h1><p>حراز: ١٥٥ ر.س</p></body></html>\`, table = new Map();
      for (let code = 128; code < 256; code++) table.set(new TextDecoder("windows-1256").decode(Uint8Array.of(code)), code);
      return send(200, "text/html", Buffer.from(Array.from(text.replace(/[٠-٩]/g, digit => "٠١٢٣٤٥٦٧٨٩".indexOf(digit)), sign => sign.charCodeAt(0) < 128 ? sign.charCodeAt(0) : table.get(sign) ?? 63)));
    }
    if (path === "/price-list.pdf") return send(200, "application/pdf", "%PDF-1.4 (a pretend file)");
    html(page("Not found", "<p>No such page.</p>"), 404);
  });
  await new Promise((ready, problem) => server.once("error", problem).listen(port, "127.0.0.1", ready));
  return { url: \`http://127.0.0.1:\${server.address().port}\`, set, list, seen, close: () => new Promise(done => { server.close(done); server.closeAllConnections(); }) };
}

if (process.argv[1]?.endsWith("guide.mjs")) console.log("The guide is open:", (await startGuide({ port: 4800 })).url, "(stop it with Ctrl+C)");
`
};
