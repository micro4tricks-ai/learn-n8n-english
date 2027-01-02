// Writes assets/js/vendor/ts/lib.txt: the type declarations of the language itself (ES2025, from the `typescript` npm package), joined into
// one file (what is a module of its own comes after a line `//# module`), for the TypeScript checker of the page (assets/js/tsrun.js). Run it by hand when tsrun.js moves to another version of TypeScript.
// usage: node tools/build_ts_lib.js
const fs = require('fs'), path = require('path');
const dir = path.join(path.dirname(require.resolve('typescript/package.json')), 'lib'), seen = new Set(), parts = [];
(function add(name){
  if(seen.has(name)) return;
  seen.add(name);
  const text = fs.readFileSync(path.join(dir, 'lib.' + name + '.d.ts'), 'utf8').replace(/\r\n/g, '\n');
  for(const m of text.matchAll(/^\/\/\/ <reference lib="([^"]+)" \/>/gm)) add(m[1]);
  // without the notices (one is kept, at the top), the references and the comments: the checker does not need them
  const ts = require('typescript'), cut = [];
  const scan = ts.createScanner(ts.ScriptTarget.Latest, false, 0, text);
  for(let k; (k = scan.scan()) !== ts.SyntaxKind.EndOfFileToken;) if(k === ts.SyntaxKind.SingleLineCommentTrivia || k === ts.SyntaxKind.MultiLineCommentTrivia) cut.push([scan.getTokenStart(), scan.getTokenEnd()]);
  let out = '', at = 0;
  for(const [a, b] of cut){ out += text.slice(at, a); at = b; }
  const clean = (out + text.slice(at)).replace(/[ \t]+$/gm, '').replace(/\n{2,}/g, '\n').trim();
  if(clean) parts.push(clean);
})('es2025');
const v = require('typescript/package.json').version;
const file = path.join(process.argv[2] || path.join(__dirname, '../assets/js/vendor/ts'), 'lib.txt');
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, '// The declarations of ES2025 from TypeScript ' + v + ', joined and without comments by tools/build_ts_lib.js.\n// Copyright (c) Microsoft Corporation. All rights reserved. Licensed under the Apache License, Version 2.0: http://www.apache.org/licenses/LICENSE-2.0\n' + parts.filter(p => !/^export /m.test(p)).join('\n') + '\n' + parts.filter(p => /^export /m.test(p)).map(p => '//# module\n' + p + '\n').join(''));
console.log(path.relative(process.cwd(), file) + ': ' + seen.size + ' files, ' + fs.statSync(file).size + ' bytes');
