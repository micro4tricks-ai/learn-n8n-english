/* The n8n practice workflows the site hands out: an exercise spec → an n8n workflow (Webhook → the nodes to finish),
 * and the check of what the learner's n8n answered. Shared by the lab (lab.js) and the journey drills (journey.js);
 * tools/test_n8n_local.js imports the same workflows into a real n8n. Works in the page and in node. */
(function(root){
  function canon(v){
    if(Array.isArray(v)) return '[' + v.map(canon).join(',') + ']';
    if(v && typeof v === 'object') return '{' + Object.keys(v).sort().map(function(k){ return JSON.stringify(k) + ':' + canon(v[k]); }).join(',') + '}';
    return JSON.stringify(v);
  }
  // an id that looks like a uuid and is always the same for the same seed (n8n wants ids on nodes and webhooks)
  function stableId(seed){
    var out = '', x = 2166136261;
    for(var r = 0; r < 4; r++){
      for(var i = 0; i < seed.length; i++){ x ^= seed.charCodeAt(i) + r; x = Math.imul(x, 16777619); }
      out += ('0000000' + (x >>> 0).toString(16)).slice(-8);
    }
    return out.slice(0, 8) + '-' + out.slice(8, 12) + '-4' + out.slice(13, 16) + '-a' + out.slice(17, 20) + '-' + out.slice(20, 32);
  }
  // If operators that take no right value (`{if: [left, 'notEmpty', null, 'string']}`)
  var UNARY = { empty: 1, notEmpty: 1, exists: 1, notExists: 1, 'true': 1, 'false': 1 };
  // the exercise as an n8n workflow: Webhook → the nodes of `start` (which = 'start') or `sol` (which = 'sol')
  function exWorkflow(ex, which){
    var nodes = [], conns = {}, x = 0, used = {};
    function nid(name){ return stableId(ex.id + ':' + which + ':' + name); }
    function uniq(name){ var n = name, i = 1; while(used[n]) n = name + ++i; used[n] = 1; return n; }
    function link(from, to, out, inp){
      out = out || 0;
      conns[from] = conns[from] || { main: [] };
      while(conns[from].main.length <= out) conns[from].main.push([]);
      conns[from].main[out].push({ node: to, type: 'main', index: inp || 0 });
    }
    // the conditions of an If or of a Switch rule: one condition [left, operation, right, type] or a list of them,
    // joined with AND (or with OR: `any`)
    function filter(seed, list, any){
      if(!Array.isArray(list[0])) list = [list];
      return { options: { caseSensitive: true, leftValue: '', typeValidation: 'loose', version: 2 },
        conditions: list.map(function(c, i){ return { id: nid(seed + 'c' + (i || '')), leftValue: c[0], rightValue: UNARY[c[1]] ? '' : c[2], operator: Object.assign({ type: c[3] || 'number', operation: c[1] }, UNARY[c[1]] ? { singleValue: true } : {}) }; }),
        combinator: any ? 'or' : 'and' };
    }
    // a Switch rule: [left, operation, right, type, output name], or [[condition], [condition], …, output name] (all must hold)
    function rule(r){ return Array.isArray(r[0]) ? { when: r.filter(Array.isArray), name: typeof r[r.length - 1] === 'string' ? r[r.length - 1] : '' } : { when: r.slice(0, 4), name: r[4] || '' }; }
    function make(spec, pos){
      var n;
      if(spec.set){
        n = { name: uniq(spec.name || 'Edit Fields'), type: 'n8n-nodes-base.set', typeVersion: 3.4 };
        n.parameters = { assignments: { assignments: spec.set.map(function(f, i){ return { id: nid(n.name + i), name: f[0], value: f[1], type: f[2] || 'string' }; }) }, options: {} };
        // keep: true (all the input fields), {except: 'a, b'} or {only: 'a, b'} — Include Other Input Fields
        if(spec.keep){ n.parameters.includeOtherFields = true; n.parameters.include = spec.keep === true ? 'all' : spec.keep.except ? 'except' : 'selected'; if(spec.keep.except) n.parameters.excludeFields = spec.keep.except; if(spec.keep.only) n.parameters.includeFields = spec.keep.only; }
      }else if(spec.http){
        // `full`: Never Error + Include Response Headers and Status
        // an HTTP Request: {method, url, query: [[name, value]], body: [[name, value]] (sent as JSON), headers: [[name, value]]}
        var h = spec.http, pairs = function(list){ return { parameters: list.map(function(p){ return { name: p[0], value: p[1] }; }) }; };
        n = { name: uniq(spec.name || 'HTTP Request'), type: 'n8n-nodes-base.httpRequest', typeVersion: 4.2, parameters: { method: h.method || 'GET', url: h.url || '', options: h.full ? { response: { response: { fullResponse: true, neverError: true } } } : {} } };
        if(h.query){ n.parameters.sendQuery = true; n.parameters.queryParameters = pairs(h.query); }
        if(h.headers){ n.parameters.sendHeaders = true; n.parameters.headerParameters = pairs(h.headers); }
        if(h.body){ n.parameters.sendBody = true; n.parameters.bodyParameters = pairs(h.body); }
      }else if(spec.code){
        n = { name: uniq(spec.name || 'Code'), type: 'n8n-nodes-base.code', typeVersion: 2, parameters: { mode: spec.all ? 'runOnceForAllItems' : 'runOnceForEachItem', jsCode: spec.code } };
      }else if(spec.merge){
        // a Merge of the chain so far (input 1) with a side chain that also starts at the Webhook (input 2: `side`, a list of specs)
        // merge: 'append' or {by: 'field' | ['input 1 field', 'input 2 field'], join: 'keepMatches' | 'enrichInput1' | …}
        var mg = spec.merge;
        n = { name: uniq(spec.name || 'Merge'), type: 'n8n-nodes-base.merge', typeVersion: 3.2 };
        n.parameters = mg === 'append' ? { mode: 'append' } : mg === 'position' ? { mode: 'combine', combineBy: 'combineByPosition', options: {} } : Object.assign({ mode: 'combine', combineBy: 'combineByFields', joinMode: mg.join || 'keepMatches', options: {} },
          Array.isArray(mg.by) ? { advanced: true, mergeByFields: { values: [{ field1: mg.by[0], field2: mg.by[1] }] } } : { fieldsToMatchString: mg.by });
      }else if(spec.splitOut){
        // Split Out: a list field → one item per element
        n = { name: uniq(spec.name || 'Split Out'), type: 'n8n-nodes-base.splitOut', typeVersion: 1, parameters: { fieldToSplitOut: spec.splitOut, options: {} } };
      }else if(spec.aggregate){
        // Aggregate, All Item Data (Into a Single List): every item into the field `aggregate`
        n = { name: uniq(spec.name || 'Aggregate'), type: 'n8n-nodes-base.aggregate', typeVersion: 1, parameters: { aggregate: 'aggregateAllItemData', destinationFieldName: spec.aggregate, options: {} } };
      }else if(spec.extractHtml){
        // HTML → Extract HTML Content from a JSON field: values = [[key, css selector, 'text' | 'html' | 'attribute' | 'value', attribute, return array]]
        n = { name: uniq(spec.name || 'HTML'), type: 'n8n-nodes-base.html', typeVersion: 1.2, parameters: { operation: 'extractHtmlContent', sourceData: 'json', dataPropertyName: spec.extractHtml,
          extractionValues: { values: spec.values.map(function(v){ return Object.assign({ key: v[0], cssSelector: v[1], returnValue: v[2] || 'text' }, v[2] === 'attribute' ? { attribute: v[3] } : {}, v[4] ? { returnArray: true } : {}); }) }, options: spec.options || {} } };
      }else if(spec.toFile){
        // Convert to File: toFile is the operation ('csv', 'xlsx', 'toJson', 'toText' …), `source` the text field of 'toText',
        // `options` the node's own options (delimiter, headerRow, fileName …); the file lands in the binary field `data`
        n = { name: uniq(spec.name || 'Convert to File'), type: 'n8n-nodes-base.convertToFile', typeVersion: 1.1,
          parameters: Object.assign({ operation: spec.toFile, binaryPropertyName: 'data', options: spec.options || {} }, spec.source ? { sourceProperty: spec.source } : {}) };
      }else if(spec.fromFile){
        // Extract from File: fromFile is the operation ('csv', 'xlsx', 'fromJson', 'text' …), read from the binary field `data`
        n = { name: uniq(spec.name || 'Extract from File'), type: 'n8n-nodes-base.extractFromFile', typeVersion: 1,
          parameters: Object.assign({ operation: spec.fromFile, binaryPropertyName: 'data', options: spec.options || {} }, spec.fromFile === 'text' ? { destinationKey: spec.into || 'data' } : {}) };
      }else if(spec.loop){
        // Loop Over Items: batches of `loop` items go through the `body` chain (second output) and come back; the chain
        // goes on from the done output with what the body returned for every batch
        n = { name: uniq(spec.name || 'Loop Over Items'), type: 'n8n-nodes-base.splitInBatches', typeVersion: 3, parameters: { batchSize: spec.loop, options: {} } };
      }else if(spec.stop){
        // Stop and Error with a message: the execution fails here
        n = { name: uniq(spec.name || 'Stop and Error'), type: 'n8n-nodes-base.stopAndError', typeVersion: 1, parameters: { errorMessage: spec.stop } };
      }else if(spec.respond){
        // Respond to Webhook with a status code; its body is the first incoming item (the exercise sets `respond: true`)
        n = { name: uniq(spec.name || 'Respond ' + spec.respond), type: 'n8n-nodes-base.respondToWebhook', typeVersion: 1.1, parameters: { respondWith: 'firstIncomingItem', options: { responseCode: spec.respond } } };
      }else if(spec.hmac){
        // HMAC-SHA256 (hex) of a value with a practice secret, written to `data`: {hmac: [value, secret]}
        n = { name: uniq(spec.name || 'Crypto'), type: 'n8n-nodes-base.crypto', typeVersion: 1, parameters: { action: 'hmac', type: 'SHA256', value: spec.hmac[0], dataPropertyName: 'data', secret: spec.hmac[1], encoding: 'hex' } };
      }else if(spec.if){
        n = { name: uniq(spec.name || 'If'), type: 'n8n-nodes-base.if', typeVersion: 2.2 };
        n.parameters = { conditions: filter(n.name, spec.if, spec.any), looseTypeValidation: true, options: {} };
      }else if(spec.switch){
        // a Switch in Rules mode: switch: [[left, operation, right, type, output name], …]; `outs`: the chain of each rule,
        // `fallback`: the chain of the extra output (Fallback Output = Extra Output)
        n = { name: uniq(spec.name || 'Switch'), type: 'n8n-nodes-base.switch', typeVersion: 3.2 };
        n.parameters = { rules: { values: spec.switch.map(function(r, i){ var name = rule(r).name; return Object.assign({ conditions: filter(n.name + i, rule(r).when) }, name ? { renameOutput: true, outputKey: name } : {}); }) },
          options: spec.fallback ? { fallbackOutput: 'extra' } : {} };
      }
      // the node's Settings: On Error (`onError: 'continue'`, or 'errorOutput' with an `error` chain on the second output)
      // and Retry On Fail (`retry: [max tries, wait between tries in ms]`)
      if(spec.onError) n.onError = spec.onError === 'errorOutput' ? 'continueErrorOutput' : 'continueRegularOutput';
      if(spec.retry){ n.retryOnFail = true; n.maxTries = spec.retry[0]; n.waitBetweenTries = spec.retry[1]; }
      n.id = nid(n.name); n.position = pos;
      nodes.push(n);
      return n;
    }
    nodes.push({ id: nid('Webhook'), name: 'Webhook', type: 'n8n-nodes-base.webhook', typeVersion: 2, position: [0, 0], webhookId: stableId('webhook:' + ex.path),
      parameters: { httpMethod: 'POST', path: ex.path, responseMode: ex.respond ? 'responseNode' : 'lastNode', options: {} } });
    used.Webhook = 1;
    // a chain of nodes after `prev`; an If opens two chains (`yes` and `no`: one node or a list, and they may hold an If)
    function chain(prev, out, list, x, y, spread){
      list.forEach(function(spec){
        x += 260;
        var side = spec.merge && spec.side ? chain('Webhook', 0, spec.side, x - 520, y + spread, spread / 2) : null;
        var n = make(spec, [x, y]);
        link(prev, n.name, out);
        if(side) link(side, n.name, 0, 1);
        prev = n.name; out = 0;
        if(spec.error) chain(n.name, 1, [].concat(spec.error), x, y + 2 * spread, spread / 2);
        if(spec.loop) link(chain(n.name, 1, [].concat(spec.body), x, y + 2 * spread, spread / 2), n.name);
        if(spec.if || spec.switch){
          var outs = spec.if ? [spec.yes, spec.no] : spec.outs.concat(spec.fallback ? [spec.fallback] : []);
          var ends = outs.map(function(o, i){ return chain(n.name, i, [].concat(o), x, y + (i - (outs.length - 1) / 2) * 2 * spread, spread / 2); });
          // `join`: the branches come back together in one node (the same input; a Merge takes each branch on its own input)
          if(spec.join){
            var jl = [].concat(spec.join), widest = Math.max.apply(null, outs.map(function(o){ return [].concat(o).length; }));
            x += 260 * (widest + 1);
            var j = make(jl[0], [x, y]);
            ends.forEach(function(e, i){ link(e, j.name, 0, jl[0].merge ? i : 0); });
            prev = chain(j.name, 0, jl.slice(1), x, y, spread);
          }
        }
      });
      return prev;
    }
    chain('Webhook', 0, which === 'sol' ? ex.sol : ex.start, 0, 0, 110);
    return { name: 'Rehla ' + ex.id + ': ' + ex.t.en + (which === 'sol' ? ' (solution)' : ''), nodes: nodes, connections: conns, settings: { executionOrder: 'v1' }, pinData: {} };
  }
  // the answer holds every expected field with the same value
  function answerOk(got, want){
    return !!got && typeof got === 'object' && Object.keys(want).every(function(k){ return canon(got[k]) === canon(want[k]); });
  }
  // the solution as the learner would type it: the expressions or the code of each node
  function solText(ex){
    var out = [];
    (function walk(list){
      list.forEach(function(s){
        if(s.set) out.push((s.name || 'Edit Fields') + ':\n' + s.set.map(function(f){ return '  ' + f[0] + ' (' + (f[2] || 'string') + ') = ' + f[1]; }).join('\n') +
          (s.keep ? '\n  Include Other Input Fields = ON, Input Fields to Include = ' + (s.keep === true ? 'All' : s.keep.except ? 'All Except: ' + s.keep.except : 'Selected: ' + s.keep.only) : ''));
        if(s.merge){ walk(s.side || []); out.push((s.name || 'Merge') + ':\n' + (s.merge === 'append' ? '  Mode = Append' : s.merge === 'position' ? '  Mode = Combine\n  Combine By = Position' : '  Mode = Combine\n  Combine By = Matching Fields\n  Fields to Match = ' + [].concat(s.merge.by).join(' / ') + '\n  Output Type = ' + ({ keepMatches: 'Keep Matches', keepNonMatches: 'Keep Non-Matches', keepEverything: 'Keep Everything', enrichInput1: 'Enrich Input 1', enrichInput2: 'Enrich Input 2' })[s.merge.join || 'keepMatches'])); }
        if(s.splitOut) out.push((s.name || 'Split Out') + ':\n  Fields To Split Out = ' + s.splitOut);
        if(s.aggregate) out.push((s.name || 'Aggregate') + ':\n  Aggregate = All Item Data (Into a Single List)\n  Put Output in Field = ' + s.aggregate);
        if(s.http) out.push((s.name || 'HTTP Request') + ':\n  Method = ' + (s.http.method || 'GET') + '\n  URL = ' + s.http.url +
          ['query', 'headers', 'body'].map(function(k){ return s.http[k] ? '\n  ' + { query: 'Send Query Parameters', headers: 'Send Headers', body: 'Send Body (JSON, Using Fields Below)' }[k] + ':' + s.http[k].map(function(p){ return '\n    ' + p[0] + ' = ' + p[1]; }).join('') : ''; }).join('') +
          (s.http.full ? '\n  Options → Response: Never Error = ON, Include Response Headers and Status = ON' : ''));
        if(s.code) out.push((s.name || 'Code') + (s.all ? ' (Run Once for All Items):\n' : ' (Run Once for Each Item):\n') + s.code);
        if(s.respond) out.push((s.name || 'Respond ' + s.respond) + ' (Respond to Webhook):\n  Respond With = First Incoming Item\n  Options → Response Code = ' + s.respond);
        if(s.hmac) out.push((s.name || 'Crypto') + ':\n  Action = Hmac, Type = SHA256, Encoding = HEX\n  Value = ' + s.hmac[0] + '\n  Property Name = data');
        var FILE = { csv: 'CSV', xlsx: 'XLSX', xls: 'XLS', ods: 'ODS', html: 'HTML', toJson: 'JSON', fromJson: 'JSON', toText: 'Text File', text: 'Text File', pdf: 'PDF', xml: 'XML' };
        var opts = function(o){ return Object.keys(o || {}).map(function(k){ return '\n  Options → ' + k + ' = ' + JSON.stringify(o[k]); }).join(''); };
        if(s.extractHtml) out.push((s.name || 'HTML') + ':\n  Operation = Extract HTML Content\n  Source Data = JSON, JSON Property = ' + s.extractHtml + s.values.map(function(v){ return '\n  ' + v[0] + ': CSS Selector = ' + v[1] + ', Return Value = ' + ({ text: 'Text', html: 'HTML', attribute: 'Attribute (' + v[3] + ')', value: 'Value' })[v[2] || 'text'] + (v[4] ? ', Return Array = ON' : ''); }).join(''));
        if(s.toFile) out.push((s.name || 'Convert to File') + ':\n  Operation = Convert to ' + (FILE[s.toFile] || s.toFile) + (s.source ? '\n  Text Input Field = ' + s.source : '') + opts(s.options));
        if(s.fromFile) out.push((s.name || 'Extract from File') + ':\n  Operation = Extract From ' + (FILE[s.fromFile] || s.fromFile) + opts(s.options));
        if(s.loop){ out.push((s.name || 'Loop Over Items') + ':\n  Batch Size = ' + s.loop + '\n  loop output → ' + ([].concat(s.body)[0].name || '') + ' … → back into ' + (s.name || 'Loop Over Items') + '\n  done output → the next node'); walk([].concat(s.body)); }
        if(s.stop) out.push((s.name || 'Stop and Error') + ':\n  Error Message = ' + s.stop);
        if(s.onError || s.retry) out.push((s.name || 'the node') + ' → Settings:' + (s.retry ? '\n  Retry On Fail = ON, Max. Tries = ' + s.retry[0] + ', Wait Between Tries (ms) = ' + s.retry[1] : '') +
          (s.onError ? '\n  On Error = ' + (s.onError === 'errorOutput' ? 'Continue (using error output)' + (s.error ? '\n  error output → ' + ([].concat(s.error)[0].name || '') : '') : 'Continue') : ''));
        if(s.error) walk([].concat(s.error));
        var cond = function(c){ return c[0] + '  ' + c[1] + (UNARY[c[1]] ? '' : '  ' + c[2]) + '  (' + c[3] + ')'; };
        var joined = function(){ if(s.join){ var jl = [].concat(s.join); out.push('→ ' + (jl[0].name || 'the next node') + ': ' + (jl[0].merge ? 'each branch into its own input' : 'every branch into the same input')); walk(jl); } };
        if(s.if){
          var yes = [].concat(s.yes), no = [].concat(s.no), many = Array.isArray(s.if[0]);
          out.push((s.name || 'If') + ': ' + (many ? s.if.map(cond).join(s.any ? '\n  OR  ' : '\n  AND  ') : cond(s.if)) + '\n  true → ' + (yes[0].name || '') + ', false → ' + (no[0].name || ''));
          walk(yes.concat(no)); joined();
        }
        if(s.switch){
          out.push((s.name || 'Switch') + ' (Mode = Rules):\n' + s.switch.map(function(r, i){ return '  ' + (i + 1) + '. ' + (Array.isArray(r[0]) ? r.filter(Array.isArray).map(cond).join('  AND  ') : cond(r)) + '  → ' + ([].concat(s.outs[i])[0].name || ''); }).join('\n') +
            (s.fallback ? '\n  Options → Fallback Output = Extra Output  → ' + ([].concat(s.fallback)[0].name || '') : ''));
          walk(s.outs.reduce(function(all, o){ return all.concat(o); }, []).concat(s.fallback || [])); joined();
        }
      });
    })(ex.sol);
    return out.join('\n\n');
  }
  root.N8NWF = { stableId: stableId, exWorkflow: exWorkflow, answerOk: answerOk, canon: canon, solText: solText };
})(typeof window !== 'undefined' ? window : globalThis);
