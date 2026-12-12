// Code exercise of Python week 40 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('بروتوكول MCP مبني على JSON-RPC. اكتب الدالة `handle(request, tools)`: الطريقة `tools/list` تعيد `{"jsonrpc": "2.0", "id": ..., "result": {"tools": [أسماء مرتبة]}}`، و`tools/call` تنفذ الأداة `params["name"]` بالوسائط `params["arguments"]` وتعيد `{"result": {"value": ...}}`. الطريقة غير المعروفة تعيد `error` برمز `-32601`، والأداة غير المعروفة برمز `-32602`.',
  'MCP is built on JSON-RPC. Write `handle(request, tools)`: `tools/list` returns `{"jsonrpc": "2.0", "id": ..., "result": {"tools": [sorted names]}}`, and `tools/call` runs the tool `params["name"]` with `params["arguments"]` and returns `{"result": {"value": ...}}`. An unknown method gives an `error` with code `-32601`, an unknown tool code `-32602`.'),
starter: `def handle(request, tools):
    return {"jsonrpc": "2.0", "id": request["id"], "result": {}}
`,
check: { test: `_t = {"upper": lambda text: text.upper(), "add": lambda a, b: a + b}
assert handle({"id": 1, "method": "tools/list"}, _t) == {"jsonrpc": "2.0", "id": 1, "result": {"tools": ["add", "upper"]}}, "list"
assert handle({"id": 2, "method": "tools/call", "params": {"name": "add", "arguments": {"a": 1, "b": 2}}}, _t)["result"] == {"value": 3}, "call"
assert handle({"id": 3, "method": "x"}, _t)["error"]["code"] == -32601, "unknown method"
assert handle({"id": 4, "method": "tools/call", "params": {"name": "rm", "arguments": {}}}, _t)["error"]["code"] == -32602, "unknown tool"
assert handle({"id": 4, "method": "x"}, _t)["id"] == 4, "keep the id"` },
hints: [B('جهّز الأساس `reply = {"jsonrpc": "2.0", "id": request["id"]}` ثم أضف `result` أو `error`.', 'Start with `reply = {"jsonrpc": "2.0", "id": request["id"]}`, then add `result` or `error`.'), B('شكل الخطأ: `{"code": -32601, "message": "..."}`.', 'An error looks like `{"code": -32601, "message": "..."}`.')],
solution: `def handle(request, tools):
    reply = {"jsonrpc": "2.0", "id": request["id"]}
    method, params = request["method"], request.get("params", {})
    if method == "tools/list":
        reply["result"] = {"tools": sorted(tools)}
    elif method != "tools/call":
        reply["error"] = {"code": -32601, "message": "unknown method"}
    elif params["name"] not in tools:
        reply["error"] = {"code": -32602, "message": "unknown tool"}
    else:
        reply["result"] = {"value": tools[params["name"]](**params["arguments"])}
    return reply
`
} ];
