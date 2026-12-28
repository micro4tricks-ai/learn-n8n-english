// n8n week 37 — building custom nodes in TypeScript (the start of month 10): when a custom node, a
// declarative node, a programmatic node, credentials and testing, publishing and maintenance.
// Written to the full standard (docs/CONTENT.md); the days live in ./w37/.
// HONESTY NOTE: everything measured this week was measured on 2026-12-29 on one PC with NO download:
// TypeScript 7.0.2 was already installed, and the n8n-workflow 2.42.2 types sit inside the installed n8n
// 2.42.5. RUN FOR REAL: a package folder written by hand (package.json with an "n8n" block, a tsconfig whose
// "paths" points at that n8n-workflow) compiled with tsc and loaded through N8N_CUSTOM_EXTENSIONS; a
// declarative node (requestDefaults from the credential, operation routing, routing.send to the query, the
// default of an unsaved parameter being sent, postReceive rootProperty and setKeyValue, a 404, Continue); two
// programmatic nodes (execute, a parameter read per item, continueOnFail, NodeOperationError as a value
// import, httpRequestWithAuthentication adding the credential's header, usableAsTool used by an agent with
// the local model qwen2.5:3b); a credential type whose authenticate block put X-Api-Key on every request; a
// node with version [1, 2] and defaultVersion 2 (an old workflow keeping version 1, an undeclared version
// failing); a workflow using a node type that is not installed; ONE broken file in a custom folder stopping
// every n8n command; Node's built-in test runner (`node --test`) on the node's logic as a plain function.
// NOT RUN, and each lesson says so: the n8n-nodes-starter and `npm run dev`, the n8n-node command line tool,
// the node linter, anything that needs the editor (the form, display options, load options, the credential
// Test button), declarative pagination and body sending, binary data and batching in a node, publishing to
// npm (no account was created), installing a community package, n8n's verification, a custom node inside a
// Docker image, queue mode. The decision rules, the release list, the roll-out order and the project's load
// gate are this week's DESIGN, tried on a real n8n with fixed cases, and stated as such. Week 23 said "we
// built no node; week 37 builds a node in full": this week did.
const B = (ar, en) => ({ ar, en });
module.exports = {
  std: 2, checked: '2026-12-29',
  level: B('متقدم', 'Advanced'),
  title: B('بناء عقد مخصصة بـ TypeScript', 'Building custom nodes in TypeScript'),
  goal: B('تحوّل خدمة تتكرر في Workflows كثيرة إلى عقدة حقيقية: تعرف متى تستحق ذلك، وتكتبها وصفاً ينفّذه n8n أو كوداً تكتبه أنت، وباعتماد يضيف المفتاح بنفسه، وتختبرها وتفحصها قبل أن تُحمَّل، وتغيّرها دون أن تكسر ما حُفظ.',
    'Turn a service repeating in many workflows into a real node: know when it deserves that, write it as a description n8n executes or as code you write yourself, with a credential adding the key itself, test and check it before it is loaded, and change it without breaking what was saved.'),
  days: ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'].map(d => { delete require.cache[require.resolve('./w37/' + d)]; return require('./w37/' + d); })
};
