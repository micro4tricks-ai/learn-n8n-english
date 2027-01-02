// The room of the week: the Node examples import it (tools/test_web_examples.js writes it next to them), and the learner copies it on day 2.
// Compared 2027-01-02 with n8n 2.42.5: some 80 small Code nodes ran in both. They gave the same items, links and messages, apart from what room.mjs does not have (lesson two of that day) and the words of a few messages.
module.exports = { 'room.mjs': `// room.mjs: a closed room like the one of the Code node, to try your code without n8n.
// It knows Code nodes with one input. For every other node you pin the items that it would give. What it cannot show: real services, real files, and the speed.
import vm from "node:vm";

const SECONDS = 5;                                                       // n8n waits 300 seconds
const travel = value => JSON.parse(JSON.stringify(value));              // between two nodes everything travels as JSON
const isRecord = one => typeof one === "object" && one !== null && !Array.isArray(one);

function checked(result) {                                               // the look that n8n takes at what you return
  const list = result === null ? [] : Array.isArray(result) ? result : [result];
  if (!list.every(isRecord)) throw new Error("Code doesn't return items properly");
  if (!list.some(one => "json" in one)) return list.map(json => ({ json }));
  list.forEach((one, i) => {
    if (!isRecord(one.json)) throw new Error(\`A 'json' property isn't an object [item \${i}]\`);
    if (Object.keys(one).some(key => !["json", "binary", "pairedItem", "error"].includes(key))) throw new Error(\`Invalid output format [item \${i}]\`);
  });
  return list;
}
function link(items, input) {                                            // no pairedItem? n8n guesses, and so do we
  const guess = input.length === 1 ? () => 0 : items.length === input.length ? i => i : items.length === 1 ? () => 0 : null;
  if (guess) items.forEach((item, i) => { item.pairedItem ??= { item: guess(i) }; });
  return items;
}
const plain = text => Object.assign(new Error(text), { plain: true });    // a message of the room itself: no line number
const placeOf = link => (typeof link === "number" ? link : link?.item);

// runNode: one Code node. past: what other nodes gave, { name: { items, from } }. before: the name of the node in front of it
export async function runNode({ code, mode = "runOnceForAllItems", onError = "stopWorkflow", items, past = {}, before, memory = { global: {}, node: {} }, now = new Date(), zone = "Asia/Riyadh", helpers = {}, say = () => {} }) {
  const input = travel(items).map((item, i) => ({ ...item, pairedItem: { item: i } })), each = mode === "runOnceForEachItem";
  const files = { prepareBinaryData: async (bytes, fileName, mimeType) => ({ data: bytes.toString("base64"), fileName, mimeType }), getBinaryDataBuffer: async (i, name) => Buffer.from(input[i].binary[name].data, "base64") };
  const moment = { toMillis: () => now.getTime(), toISODate: () => new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(now), toString: () => now.toISOString() };
  const notHere = name => () => { throw new Error(\`Can't use .\${name}() here\`); };

  function trace(name, i) {                                              // which item of that node did item i come from?
    let at = before, place = i;
    while (at !== name) {
      const item = past[at]?.items[place], from = past[at]?.from;
      if (item?.pairedItem === undefined || from === undefined) throw plain(\`Paired item data for item from node '\${at}' is unavailable. Ensure '\${at}' is providing the required output.\`);
      const places = new Set([item.pairedItem].flat().map(placeOf));
      if (places.size > 1) throw plain("Multiple matches");
      [place] = places; at = from;
    }
    return past[name].items[place];
  }
  const nodeCalled = i => name => {
    if (!past[name]) throw plain(\`Referenced node "\${name}" doesn't exist, or has not run yet\`);
    const list = travel(past[name].items);
    return { all: () => list, first: () => list[0], last: () => list.at(-1), isExecuted: true, itemMatching: k => trace(name, k), get item() { return trace(name, i); } };
  };
  const room = vm.createContext({
    Buffer, setTimeout, clearTimeout, setInterval, clearInterval, TextEncoder, TextDecoder, atob, btoa, helpers: { ...files, ...helpers }, $now: moment, $prevNode: { name: before }, $execution: { id: "1", mode: "test" },
    console: { log: (...words) => say(words.map(word => (typeof word === "string" ? word : JSON.stringify(word))).join(" ")), error() {}, warn() {}, info() {} },
    require: name => { throw new Error(\`Module '\${name}' is disallowed\`); }, $getWorkflowStaticData: kind => memory[kind],
  });
  async function call(i) {
    Object.assign(room, { $json: input[i]?.json, $itemIndex: i, $: nodeCalled(i), $input: { all: each ? notHere("all") : () => input, first: each ? notHere("first") : () => input[0], last: each ? notHere("last") : () => input.at(-1), item: input[i] }, ...(each ? { item: input[i] } : { items: input }) });
    let clock;
    const late = new Promise((_, no) => { clock = setTimeout(() => no(new Error(\`Task execution timed out after \${SECONDS} seconds\`)), SECONDS * 1000); });
    try { return await Promise.race([vm.runInContext(\`(async function () {\${code}\\n})()\`, room, { filename: "code", timeout: SECONDS * 1000 }), late]); }
    catch (error) { const line = String(error.stack).match(/\\bcode:(\\d+)/)?.[1]; throw new Error(\`\${error.message ?? JSON.stringify(error)}\${line && !error.plain && error.name !== "SyntaxError" ? \` [line \${line}]\` : ""}\`); }
    finally { clearTimeout(clock); }
  }
  const good = [], bad = [];
  const fail = (error, item) => {
    if (onError === "stopWorkflow") throw error;
    if (onError === "continueErrorOutput") bad.push({ json: { ...item?.json, error: error.message }, ...(item && { pairedItem: item.pairedItem }) });
    else good.push({ json: { error: error.message }, ...(item && { pairedItem: item.pairedItem }) });
  };
  for (const [i, item] of each ? input.entries() : [[0, undefined]]) {
    let result;
    try { result = await call(i); } catch (error) { fail(error, item); continue; }
    if (!each) good.push(...travel(checked(result)));                    // a wrong form stops the workflow, whatever onError says
    else if (!result) continue;                                          // nothing came back: the row is gone, without a word
    else if (!isRecord(result)) throw new Error(\`A 'json' property isn't an object [item \${i}]\`);
    else good.push({ ...travel(checked(result)[0]), pairedItem: { item: i } });
  }
  for (const kind of ["global", "node"]) memory[kind] = travel(memory[kind]);
  return { items: link(good, input), errors: bad };
}

// runWorkflow: all nodes from the trigger on. pinned: { "name of a node": [records] } for each node that is no Code node
export async function runWorkflow(workflow, { pinned = {}, memory = {}, ...more } = {}) {
  const past = {}, byName = new Map(workflow.nodes.map(node => [node.name, node])), goal = new Set(Object.values(workflow.connections).flatMap(one => one.main.flat()).map(one => one.node));
  memory.global ??= {}; memory.nodes ??= {};
  async function visit(name, items, before) {
    const node = byName.get(name);
    let result;
    if (pinned[name]) result = { items: link(pinned[name].map(json => ({ json: travel(json) })), items), errors: [] };
    else if (node.type === "n8n-nodes-base.code") {
      const own = { global: memory.global, node: memory.nodes[name] ?? {} };
      try { result = await runNode({ code: node.parameters.jsCode, mode: node.parameters.mode, onError: node.onError, items, past, before, memory: own, ...more }); }
      catch (error) { throw new Error(\`\${name}: \${error.message}\`, { cause: error }); }
      memory.global = own.global; memory.nodes[name] = own.node;
    } else if (before === undefined) result = { items: [{ json: {} }], errors: [] };
    else throw new Error(\`\${name}: this is a \${node.type}. Pin the items that it gives\`);
    past[name] = { items: result.items, from: before, errors: result.errors };
    for (const [output, list] of [result.items, result.errors].entries()) for (const next of workflow.connections[name]?.main[output] ?? []) {
      if (list.length > 0) await visit(next.node, list, name);           // no items: what comes after does not run
    }
  }
  for (const node of workflow.nodes) if (!goal.has(node.name)) await visit(node.name, []);
  return Object.fromEntries(Object.entries(past).map(([name, one]) => [name, { items: one.items, errors: one.errors }]));
}
` };
