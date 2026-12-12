// Code exercise of JavaScript week 14 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `getJson(fetcher, url)` حيث `fetcher` تعمل مثل `fetch`. أعد بيانات JSON عند النجاح، وارمِ `Error` رسالتها `HTTP 404` (برمز الحالة) إذا كان `response.ok` خاطئاً، وأعد المحاولة مرة واحدة إذا كانت الحالة 500 أو أكثر.',
  'Write `getJson(fetcher, url)` where `fetcher` works like `fetch`. Return the JSON data on success, throw an `Error` with the message `HTTP 404` (the status code) when `response.ok` is false, and try once more when the status is 500 or above.'),
starter: `async function getJson(fetcher, url) {
  const response = await fetcher(url);
  return response.json();
}
`,
check: { test: `const fake = (...statuses) => { const f = async () => { const status = statuses[f.calls++]; return { status, ok: status < 400, json: async () => ({ status }) }; }; f.calls = 0; return f; };
const message = async f => { try { await getJson(f, '/x'); return 'no error'; } catch (e) { return e.message; } };
expect(await getJson(fake(200), '/x'), { status: 200 }, 'success')
const once = fake(503, 200);
expect(await getJson(once, '/x'), { status: 200 }, 'retry after 503')
const missing = fake(404, 200);
expect(await message(missing), 'HTTP 404')
expect(missing.calls, 1, 'no retry for 404')
const down = fake(500, 502, 200);
expect(await message(down), 'HTTP 502')
expect(down.calls, 2, 'only one retry')` },
hints: [B('لا ترمي `fetch` خطأً عند 404؛ عليك فحص `response.ok`.', '`fetch` does not throw on 404; you have to check `response.ok`.'), B('اطلب مرة، وإذا كان `response.status >= 500` فاطلب مرة ثانية، ثم افحص `ok`.', 'Request once; if `response.status >= 500`, request again; then check `ok`.')],
solution: `async function getJson(fetcher, url) {
  let response = await fetcher(url);
  if (response.status >= 500) response = await fetcher(url);
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}
`
} ];
