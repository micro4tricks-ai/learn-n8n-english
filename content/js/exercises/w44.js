// Code exercise of JavaScript week 44 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('اكتب `handle(request)` بواجهات الويب القياسية: `GET /hello?name=Mona` تعيد JSON `{ "message": "Hello Mona" }` (والافتراضي `world`)، وطريقة أخرى على `/hello` تعيد 405، وأي مسار آخر 404.',
  'Write `handle(request)` with the standard web APIs: `GET /hello?name=Mona` returns the JSON `{ "message": "Hello Mona" }` (`world` by default), another method on `/hello` returns 405, any other path 404.'),
starter: `async function handle(request) {
  return new Response('Hello');
}
`,
check: { test: `const call = (path, method = 'GET') => handle(new Request('https://api.example' + path, { method }));
const ok = await call('/hello?name=Mona');
expect(ok.status, 200)
expect(await ok.json(), { message: 'Hello Mona' }, 'body')
assert((ok.headers.get('content-type') || '').includes('application/json'), 'JSON content type')
expect(await (await call('/hello')).json(), { message: 'Hello world' }, 'default name')
expect((await call('/hello', 'POST')).status, 405)
expect((await call('/other')).status, 404)` },
hints: [B('`new URL(request.url)` يعطيك `pathname` و`searchParams`.', '`new URL(request.url)` gives `pathname` and `searchParams`.'), B('`Response.json(data)` يضبط نوع المحتوى، و`new Response(null, { status: 404 })` للخطأ.', '`Response.json(data)` sets the content type; use `new Response(null, { status: 404 })` for errors.')],
solution: `async function handle(request) {
  const url = new URL(request.url);
  if (url.pathname !== '/hello') return new Response(null, { status: 404 });
  if (request.method !== 'GET') return new Response(null, { status: 405 });
  return Response.json({ message: 'Hello ' + (url.searchParams.get('name') || 'world') });
}
`
} ];
