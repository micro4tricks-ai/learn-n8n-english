// JavaScript week 32 — an introduction to React and the month 8 project.
// JSX needs a build step, so React code is shown (lang: 'jsx'); the html preview runs React from a CDN with htm.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const H = { run: 'html' };
const X = { lang: 'jsx' };
const T = { lang: 'text' };
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => Array.isArray(x) ? B(x[0], x[1]) : x), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('مقدمة React ومشروع الشهر', 'An introduction to React and the month project'),
  goal: B('تفهم React من الأفكار التي بنيتها بنفسك الأسبوع الماضي: مكوّنات دوال وJSX وprops، الـ state والأحداث، الـ effects وجلب البيانات، النماذج وuseReducer وcontext، ومتى يستحق React ومتى لا — وتسلّم مشروع الشهر الثامن.',
          'Understand React through the ideas you built yourself last week: function components, JSX and props, state and events, effects and data fetching, forms, useReducer and context, and when React is worth it and when not — and deliver the eighth month’s project.'),
  days: [
    { title: B('مكوّنات وJSX', 'Components and JSX'),
      goal: B('تكتب أول مكوّنات React وتشغّلها.', 'Write and run your first React components.'),
      learn: [
        L(B('React = state ← render', 'React = state → render'),
          B('**react** يأخذ فكرة أسبوع 31 (الواجهة = دالة من الـ state) وينفّذها بكفاءة: **function component** = دالة ترجع وصفاً للواجهة، وReact يحدّث الـ DOM بأقل تغيير (**reconciliation**). **jsx** = HTML داخل JS (`<OrderCard order={o} />`) يتحوّل إلى استدعاءات دوال وقت البناء.', '**react** takes week 31’s idea (UI = a function of state) and makes it efficient: a **function component** = a function returning a description of the UI, and React updates the DOM with the fewest changes (**reconciliation**). **jsx** = HTML inside JS (`<OrderCard order={o} />`) compiled into function calls at build time.'),
          'function StatusBadge({ status }) {\n  const labels = { new: "🆕 New", paid: "💰 Paid", shipped: "🚚 Shipped" };\n  return <span className={`badge badge-${status}`}>{labels[status] ?? status}</span>;\n}\n\nfunction OrderCard({ order }) {\n  return (\n    <article className="card">\n      <h3>#{order.id} · {order.customer}</h3>       {/* text is escaped automatically */}\n      <p>{order.total.toFixed(2)} EGP <StatusBadge status={order.status} /></p>\n    </article>\n  );\n}', X),
        L(B('جرّبه دون أدوات', 'Try it with no tools'),
          B('لكي تجرّب فوراً: React من CDN و`htm` (صيغة شبه JSX تعمل دون بناء). هذا للتعلم والنماذج السريعة؛ للمشاريع استخدم Vite (`npm create vite@latest -- --template react-ts`).', 'To try it at once: React from a CDN plus `htm` (a JSX-like syntax that needs no build). This is for learning and quick prototypes; for projects use Vite (`npm create vite@latest -- --template react-ts`).'),
          '<div id="root"></div>\n<script type="module">\n  import { createElement, useState } from "https://esm.sh/react@19";\n  import { createRoot } from "https://esm.sh/react-dom@19/client";\n  import htm from "https://esm.sh/htm@3";\n  const html = htm.bind(createElement);\n\n  function Counter({ label }) {\n    const [count, setCount] = useState(0);\n    return html`<p>${label}: <b>${count}</b> <button onClick=${() => setCount(c => c + 1)}>+1</button></p>`;\n  }\n  function App() {\n    return html`<div style=${{ fontFamily: "system-ui" }}><h3>Orders today</h3><${Counter} label="Paid" /><${Counter} label="Shipped" /></div>`;\n  }\n  createRoot(document.getElementById("root")).render(html`<${App} />`);\n</script>', H),
        L(B('props', 'Props'),
          B('**props** = مدخلات المكوّن (مثل attributes)، read-only. ترسل أي شيء: نصوصاً، أرقاماً، كائنات، دوالَّ (callbacks)، وحتى مكوّنات (`children`). ويرجع المكوّن الشكل نفسه للـ props نفسها — دالة نقية للواجهة.', '**props** = a component’s inputs (like attributes), read-only. You can pass anything: strings, numbers, objects, functions (callbacks), even components (`children`). And a component returns the same output for the same props — a pure function for UI.'),
          'function Panel({ title, children, onClose }) {\n  return (\n    <section className="panel" aria-labelledby="panel-title">\n      <header><h2 id="panel-title">{title}</h2><button onClick={onClose} aria-label="Close">×</button></header>\n      {children}\n    </section>\n  );\n}\n\n<Panel title="Late orders" onClose={() => setOpen(false)}>\n  {late.map(o => <OrderCard key={o.id} order={o} />)}\n</Panel>', X)
      ],
      practice: [
        B('شغّل مثال CDN وأضف عدّاداً ثالثاً.', 'Run the CDN example and add a third counter.'),
        B('أنشئ مشروع Vite react-ts.', 'Create a Vite react-ts project.'),
        B('حوّل order-card الخاص بك إلى مكوّن React.', 'Turn your order-card into a React component.'),
        B('أنشئ Panel بـ children.', 'Build a Panel with children.')
      ],
      words: [
        W('react', 'مكتبة لبناء الواجهات من مكوّنات', 'a library for building UIs from components', 'The dashboard is built with React.'),
        W('jsx', 'صيغة HTML داخل JS', 'HTML-like syntax inside JS', 'JSX compiles to function calls.'),
        W('function component', 'مكوّن React كدالة', 'a React component written as a function', 'OrderCard is a function component.'),
        W('reconciliation', 'مقارنة الواجهة القديمة بالجديدة وتحديث الفرق', 'comparing old and new UI and updating the difference', 'Reconciliation updates one row only.'),
        W('children', 'المحتوى الذي يوضع داخل المكوّن', 'the content placed inside a component', 'Panel renders its children.'),
        W('htm', 'صيغة شبه JSX دون بناء', 'JSX-like syntax with no build step', 'htm is handy for quick demos.')
      ],
      read: [{ lib: 'React: Learn', what: B('اقرأ Quick Start وYour First Component.', 'Read Quick Start and Your First Component.') }],
      challenge: B('أنشئ مشروع Vite react-ts فيه مكوّنات OrderCard وStatusBadge وPanel وقائمة من مصفوفة ثابتة — بأنواع TypeScript للـ props.', 'Create a Vite react-ts project with OrderCard, StatusBadge, Panel and a list from a fixed array — with TypeScript types for the props.'),
      quiz: [
        Q(B('مكوّن React:', 'A React component:'), [['دالة ترجع واجهة', 'a function returning UI'], ['ملف CSS', 'a CSS file'], ['كلاس إلزامي', 'a required class']], 0, B('function component.', 'A function component.')),
        Q(B('{order.customer} في JSX:', '{order.customer} in JSX:'), [['يُهرَّب تلقائياً', 'escaped automatically'], ['HTML خام', 'raw HTML'], ['خطأ', 'an error']], 0, B('أمان.', 'Safety.')),
        Q(B('props:', 'Props:'), [['مدخلات read-only', 'read-only inputs'], ['state داخلي', 'internal state'], ['CSS', 'CSS']], 0, B('من الأب.', 'From the parent.'))
      ] },

    { title: B('الـ state والأحداث', 'State and events'),
      goal: B('واجهة تتغير مع المستخدم.', 'A UI that changes with the user.'),
      learn: [
        L(B('useState', 'useState'),
          B('**usestate** = state داخل المكوّن: `const [items, setItems] = useState([])`. استدعاء setItems بقيمة **جديدة** (immutable — مثل الـ store) ← يعيد React رسم المكوّن. وإذا كان التحديث يعتمد على القديم: `setCount(c => c + 1)`. هذا **hook**: دالة تبدأ بـ use وتُستدعى في أعلى المكوّن فقط.', '**usestate** = state inside a component: `const [items, setItems] = useState([])`. Calling setItems with a **new** value (immutable — like the store) → React re-renders the component. When the update depends on the old value: `setCount(c => c + 1)`. This is a **hook**: a function starting with use, called only at the top of a component.'),
          'function Cart() {\n  const [items, setItems] = useState([]);\n  const total = items.reduce((s, i) => s + i.price * i.qty, 0);       // derived, not stored\n  const add = p => setItems(list => {\n    const found = list.find(i => i.sku === p.sku);\n    return found ? list.map(i => (i.sku === p.sku ? { ...i, qty: i.qty + 1 } : i)) : [...list, { ...p, qty: 1 }];\n  });\n  return (\n    <>\n      <button onClick={() => add({ sku: "A1", name: "Notebook", price: 45 })}>Add notebook</button>\n      <ul>{items.map(i => <li key={i.sku}>{i.name} × {i.qty}</li>)}</ul>\n      <p>Total: {total.toFixed(2)} EGP</p>\n    </>\n  );\n}', X),
        L(B('controlled inputs', 'Controlled inputs'),
          B('**controlled input**: قيمة الخانة من الـ state (`value={q}`) وكل تغيير يحدّثها (`onChange`). هكذا يصبح الـ state مصدر الحقيقة — تستطيع أن تنظّف أو تتحقق أو تفلتر أثناء الكتابة. وكل عنصر في القائمة يحتاج **key prop** ثابتاً (id لا index) حتى يعرف React من تحرّك.', 'A **controlled input**: the field’s value comes from state (`value={q}`) and each change updates it (`onChange`). The state is the source of truth — you can clean, validate or filter while typing. And every list item needs a stable **key prop** (an id, not the index) so React knows what moved.'),
          'function OrderSearch({ orders }) {\n  const [q, setQ] = useState("");\n  const norm = s => s.normalize("NFC").replace(/[إأآ]/g, "ا").toLowerCase();\n  const visible = orders.filter(o => norm(o.customer).includes(norm(q.trim())));\n  return (\n    <>\n      <label>Search <input value={q} onChange={e => setQ(e.target.value)} /></label>\n      <p role="status">{visible.length} result(s)</p>\n      <ul>{visible.map(o => <li key={o.id}>{o.customer}</li>)}</ul>\n    </>\n  );\n}', X),
        L(B('رفع الـ state إلى الأعلى', 'Lifting state up'),
          B('إذا احتاج مكوّنان شقيقان إلى الـ state نفسها (الفلتر والقائمة): **lifting state up** — ضع الـ state في أقرب أب مشترك، ومرّرها كـ props، ومرّر دوال التغيير كـ callbacks. هذا هو unidirectional data flow نفسه: البيانات تنزل والأحداث تصعد.', 'If two sibling components need the same state (the filter and the list): **lifting state up** — put the state in the nearest common parent, pass it down as props, and pass change functions as callbacks. It is the same unidirectional data flow: data down, events up.'),
          'function OrdersPage({ orders }) {\n  const [status, setStatus] = useState("all");                     // lifted to the parent\n  const visible = status === "all" ? orders : orders.filter(o => o.status === status);\n  return (\n    <>\n      <StatusFilter value={status} onChange={setStatus} />          {/* events up */}\n      <OrderList orders={visible} />                                {/* data down */}\n    </>\n  );\n}', X)
      ],
      practice: [
        B('أنشئ سلة بـ useState وإجمالي derived.', 'Build a cart with useState and a derived total.'),
        B('أنشئ بحثاً controlled بتطبيع عربي.', 'Build a controlled search with Arabic normalisation.'),
        B('استخدم index كـ key وانظر المشكلة عند الترتيب.', 'Use the index as key and see the problem when sorting.'),
        B('ارفع state الفلتر إلى أب مشترك.', 'Lift the filter state to a common parent.')
      ],
      words: [
        W('usestate', 'hook لـ state داخل المكوّن', 'a hook for state inside a component', 'useState holds the cart items.'),
        W('hook', 'دالة use… تضيف قدرة للمكوّن', 'a use… function adding a capability to a component', 'Call hooks at the top level only.'),
        W('controlled input', 'خانة قيمتها من الـ state', 'an input whose value comes from state', 'The search box is a controlled input.'),
        W('key prop', 'معرّف ثابت لكل عنصر في قايمة', 'a stable identifier for each list item', 'Use the order id as the key prop.'),
        W('lifting state up', 'نقل الـ state لأقرب أب مشترك', 'moving state to the nearest common parent', 'Lifting state up shares the filter.')
      ],
      read: [{ lib: 'React: Learn', what: B('اقرأ State: A Component’s Memory وSharing State Between Components.', 'Read State: A Component’s Memory and Sharing State Between Components.') }],
      challenge: B('أنشئ صفحة طلبات React: بحث controlled بتطبيع عربي، فلتر حالة، ترتيب، وسلة — الـ state مرفوعة بشكل صحيح، وكل قائمة بـ key ثابت، وكل الإجماليات derived.', 'Build a React orders page: a controlled search with Arabic normalisation, a status filter, sorting and a cart — state lifted correctly, every list with stable keys, and every total derived.'),
      quiz: [
        Q(B('setCount(count + 1) مرتين في الحدث نفسه:', 'setCount(count + 1) twice in one event:'), [['يزيد 1 فقط', 'adds only 1'], ['يزيد 2', 'adds 2'], ['خطأ', 'an error']], 0, B('استخدم c => c + 1.', 'Use c => c + 1.')),
        Q(B('key لعناصر قايمة:', 'The key for list items:'), [['id ثابت', 'a stable id'], ['index', 'the index'], ['Math.random()', 'Math.random()']], 0, B('هوية.', 'Identity.')),
        Q(B('شقيقان يحتاجان الـ state نفسها:', 'Two siblings need the same state:'), ['lifting state up', B('نسختان', 'two copies'), 'localStorage'], 0, B('أب مشترك.', 'A common parent.'))
      ] },

    { title: B('الـ effects وجلب البيانات', 'Effects and fetching data'),
      goal: B('تجلب البيانات من API بأمان دون سباقات.', 'Fetch API data safely without races.'),
      learn: [
        L(B('useEffect', 'useEffect'),
          B('**useeffect** = كود يعمل **بعد** الرسم للتعامل مع العالم الخارجي: fetch، اشتراك، timer. **dependency array** تحدد متى يُعاد (`[id]` = عندما يتغير id). و**cleanup function** التي ترجعها تلغي السابق (AbortController من أسبوع 13!) — حتى لا يكتب رد قديم فوق الجديد.', '**useeffect** = code running **after** render to deal with the outside world: fetch, a subscription, a timer. The **dependency array** says when to re-run (`[id]` = when id changes). The **cleanup function** you return cancels the previous run (AbortController from week 13!) — so an old reply never overwrites a new one.'),
          'function OrderDetails({ id }) {\n  const [state, setState] = useState({ status: "loading" });\n  useEffect(() => {\n    const ctrl = new AbortController();\n    setState({ status: "loading" });\n    fetch(`/api/orders/${id}`, { signal: ctrl.signal })\n      .then(r => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))\n      .then(order => setState({ status: "done", order }))\n      .catch(e => { if (e.name !== "AbortError") setState({ status: "error", error: e.message }); });\n    return () => ctrl.abort();                       // cleanup: the id changed or the component left\n  }, [id]);\n\n  if (state.status === "loading") return <p role="status">Loading…</p>;\n  if (state.status === "error") return <p role="alert">Could not load: {state.error}</p>;\n  return <OrderCard order={state.order} />;\n}', X),
        L(B('custom hook', 'A custom hook'),
          B('**custom hook** = دالة `use…` تجمع state وeffects لإعادة الاستخدام: `useFetch(url)` تُرجع `{ data, error, loading }`. يصبح الكود أنظف بكثير. وفي العمل الحقيقي: مكتبة مثل TanStack Query تضيف كاش وretry وتحديثاً في الخلفية.', 'A **custom hook** = a `use…` function bundling state and effects for reuse: `useFetch(url)` returns `{ data, error, loading }`. The code becomes much cleaner. In real work a library such as TanStack Query adds caching, retries and background refresh.'),
          'function useFetch(url) {\n  const [state, setState] = useState({ loading: true, data: null, error: null });\n  useEffect(() => {\n    const ctrl = new AbortController();\n    setState(s => ({ ...s, loading: true }));\n    fetch(url, { signal: ctrl.signal })\n      .then(r => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))\n      .then(data => setState({ loading: false, data, error: null }))\n      .catch(e => e.name !== "AbortError" && setState({ loading: false, data: null, error: e }));\n    return () => ctrl.abort();\n  }, [url]);\n  return state;\n}\n\nconst { data, loading, error } = useFetch("https://dummyjson.com/products?limit=10");', X),
        L(B('لا تستخدم effect لكل شيء', 'Do not use an effect for everything'),
          B('أشهر خطأ: effect يحسب قيمة من state أو props ويخزنها في state أخرى — هذه derived state، احسبها أثناء الرسم! الـ effects للعالم الخارجي فقط (شبكة، DOM مباشر، timers). و**strict mode react** أثناء التطوير يشغّل الـ effect مرتين عمداً ليكشف الـ cleanup الناقص.', 'The most common mistake: an effect computing a value from state or props and storing it in another state — that is derived state, compute it during render! Effects are only for the outside world (network, direct DOM, timers). And **strict mode react** in development runs effects twice on purpose to expose missing cleanup.'),
          '// ✗ an effect for derived data (extra render, can go stale)\nconst [total, setTotal] = useState(0);\nuseEffect(() => setTotal(items.reduce((s, i) => s + i.price * i.qty, 0)), [items]);\n\n// ✓ compute during render\nconst total = items.reduce((s, i) => s + i.price * i.qty, 0);\n\n// ✓ an effect for the outside world, with cleanup\nuseEffect(() => {\n  const t = setInterval(refreshOrders, 30_000);\n  return () => clearInterval(t);\n}, []);', X)
      ],
      practice: [
        B('اجلب طلباً بـ useEffect وAbortController.', 'Fetch an order with useEffect and AbortController.'),
        B('اكتب useFetch واستخدمه في مكانين.', 'Write useFetch and use it in two places.'),
        B('ابحث عن effect يحسب derived واحذفه.', 'Find an effect computing derived data and remove it.'),
        B('لاحظ أن StrictMode يشغّل الـ effect مرتين.', 'See StrictMode run an effect twice.')
      ],
      words: [
        W('useeffect', 'hook لكود يتعامل مع العالم الخارجي بعد الرسم', 'a hook for outside-world code after render', 'useEffect fetches the order.'),
        W('dependency array', 'قائمة تحدد متى يُعاد الـ effect', 'the list deciding when an effect re-runs', 'Put id in the dependency array.'),
        W('cleanup function', 'دالة تلغي الـ effect القديم', 'a function undoing the previous effect', 'The cleanup function aborts the fetch.'),
        W('custom hook', 'دالة use… تعيد استخدام المنطق', 'a use… function reusing logic', 'useFetch is a custom hook.'),
        W('strict mode react', 'وضع تطوير يكشف الأخطاء', 'a development mode exposing mistakes', 'Strict mode React runs effects twice.')
      ],
      read: [{ lib: 'React: Learn', what: B('اقرأ Synchronizing with Effects وYou Might Not Need an Effect.', 'Read Synchronizing with Effects and You Might Not Need an Effect.') }],
      challenge: B('أنشئ صفحة منتجات React من DummyJSON: useFetch مع الإلغاء، loading وerror متاحان، البحث يغيّر الرابط (مع debounce)، وصفحات — دون أي effect يحسب derived.', 'Build a React products page from DummyJSON: a cancelling useFetch, accessible loading and error states, search changing the URL (with debounce), and pagination — with no effect computing derived data.'),
      quiz: [
        Q(B('[id] في useEffect:', '[id] in useEffect:'), [['يُعاد عندما يتغير id', 're-runs when id changes'], ['مرة واحدة', 'once'], ['كل render', 'every render']], 0, B('dependencies.', 'Dependencies.')),
        Q(B('الإجمالي من items:', 'The total from items:'), [['يُحسب أثناء الرسم', 'computed during render'], ['effect + state', 'an effect + state'], ['localStorage', 'localStorage']], 0, B('derived.', 'Derived.')),
        Q(B('رد قديم كتب فوق الجديد:', 'An old reply overwrote a new one:'), [['cleanup بـ abort', 'cleanup with abort'], ['setTimeout', 'setTimeout'], ['key', 'key']], 0, B('سباق.', 'A race.'))
      ] },

    { title: B('الفورمز وuseReducer وcontext', 'Forms, useReducer and context'),
      goal: B('تدير state معقدة ومشتركة بنظام.', 'Manage complex and shared state in an orderly way.'),
      learn: [
        L(B('useReducer', 'useReducer'),
          B('عندما تكبر الـ state (سلة بإضافة وحذف وكمية وخصم): **usereducer** = فكرة الـ actions نفسها من أسبوع 31: `reducer(state, action)` يرجع state جديدة، و`dispatch({ type: "add", item })`. كل التغييرات في مكان واحد وسهلة الاختبار (دالة نقية).', 'When state grows (a cart with add, remove, quantity and discount): **usereducer** = week 31’s actions idea: `reducer(state, action)` returns new state, and `dispatch({ type: "add", item })`. All changes in one place and easy to test (a pure function).'),
          'function cartReducer(state, action) {\n  switch (action.type) {\n    case "add": {\n      const found = state.items.find(i => i.sku === action.item.sku);\n      const items = found ? state.items.map(i => (i.sku === action.item.sku ? { ...i, qty: i.qty + 1 } : i)) : [...state.items, { ...action.item, qty: 1 }];\n      return { ...state, items };\n    }\n    case "setQty": return { ...state, items: state.items.map(i => (i.sku === action.sku ? { ...i, qty: action.qty } : i)).filter(i => i.qty > 0) };\n    case "coupon": return { ...state, coupon: action.code };\n    case "clear": return { items: [], coupon: null };\n    default: throw new Error(`unknown action ${action.type}`);\n  }\n}\nconst [cart, dispatch] = useReducer(cartReducer, { items: [], coupon: null });\n<button onClick={() => dispatch({ type: "add", item: product })}>Add</button>', X),
        L(B('context', 'Context'),
          B('**usecontext**: بيانات تحتاجها أجزاء كثيرة متباعدة (المستخدم الحالي، الثيم، السلة) دون تمريرها props عبر 6 مستويات. Provider في أعلى الشجرة، و`useContext(CartContext)` في أي مكان تحته. لا تضع كل شيء في context — فقط المشترك فعلاً.', '**usecontext**: data many distant parts need (the current user, the theme, the cart) without passing props through 6 levels. A Provider high in the tree, and `useContext(CartContext)` anywhere below it. Do not put everything in context — only what is truly shared.'),
          'const CartContext = createContext(null);\n\nfunction CartProvider({ children }) {\n  const [cart, dispatch] = useReducer(cartReducer, { items: [], coupon: null });\n  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;\n}\nfunction useCart() {\n  const ctx = useContext(CartContext);\n  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");\n  return ctx;\n}\nfunction HeaderBadge() {\n  const { cart } = useCart();\n  return <span aria-label={`${cart.items.length} items in cart`}>🛒 {cart.items.length}</span>;\n}', X),
        L(B('نموذج كامل', 'A complete form'),
          B('نموذج React الجيد: state للقيم، تحقق (Zod من أسبوع 18 — نفس schema الخادم!)، أخطاء تحت كل خانة بـ aria-describedby، الزر معطّل أثناء الإرسال، وحالات sending/success/error. ومكتبات مثل React Hook Form تسهّل النماذج الكبيرة.', 'A good React form: state for values, validation (Zod from week 18 — the same schema as the server!), errors under each field with aria-describedby, the button disabled while sending, and sending/success/error states. Libraries such as React Hook Form ease large forms.'),
          'function OrderForm() {\n  const [values, setValues] = useState({ customer: "", phone: "" });\n  const [errors, setErrors] = useState({});\n  const [status, setStatus] = useState("idle");\n  const set = k => e => setValues(v => ({ ...v, [k]: e.target.value }));\n  async function submit(e) {\n    e.preventDefault();\n    const parsed = OrderIn.safeParse(values);                       // the same Zod schema as the server\n    if (!parsed.success) return setErrors(z.flattenError(parsed.error).fieldErrors);\n    setErrors({}); setStatus("sending");\n    const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });\n    setStatus(res.ok ? "success" : "error");\n  }\n  return (\n    <form onSubmit={submit} noValidate>\n      <label>Name <input value={values.customer} onChange={set("customer")} aria-invalid={!!errors.customer} aria-describedby="e-customer" /></label>\n      <p id="e-customer" role="alert">{errors.customer?.[0]}</p>\n      <label>Phone <input value={values.phone} onChange={set("phone")} inputMode="tel" aria-describedby="e-phone" /></label>\n      <p id="e-phone" role="alert">{errors.phone?.[0]}</p>\n      <button disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send order"}</button>\n      <p role="status">{status === "success" ? "✓ Order received" : status === "error" ? "Something went wrong" : ""}</p>\n    </form>\n  );\n}', X)
      ],
      practice: [
        B('حوّل السلة إلى useReducer واختبر الـ reducer.', 'Convert the cart to useReducer and test the reducer.'),
        B('أنشئ CartProvider وuseCart.', 'Build a CartProvider and useCart.'),
        B('أنشئ نموذجاً بنفس schema Zod الخاصة بالخادم.', 'Build a form using the server’s Zod schema.'),
        B('أضف aria-describedby للأخطاء.', 'Add aria-describedby for errors.')
      ],
      words: [
        W('usereducer', 'hook لـ state معقدة بـ actions', 'a hook for complex state with actions', 'useReducer manages the cart.'),
        W('reducer', 'دالة (state, action) ← state جديدة', 'a function (state, action) → new state', 'Test the reducer without React.'),
        W('dispatch', 'إرسال action إلى الـ reducer', 'sending an action to the reducer', 'dispatch({ type: "clear" }).'),
        W('usecontext', 'قراءة بيانات مشتركة من Provider', 'reading shared data from a Provider', 'useContext reads the cart.'),
        W('provider', 'مكوّن يوفّر context لشجرته', 'a component supplying context to its tree', 'Wrap the app in CartProvider.')
      ],
      read: [{ lib: 'React: Learn', what: B('اقرأ Extracting State Logic into a Reducer وPassing Data Deeply with Context.', 'Read Extracting State Logic into a Reducer and Passing Data Deeply with Context.') }],
      challenge: B('أنشئ متجر React صغيراً: CartProvider بـ useReducer (مختبَر بـ node:test)، هيدر بعدد، صفحة منتجات (useFetch)، وفورم طلب بـ Zod وa11y يرسل إلى webhook n8n.', 'Build a small React shop: a CartProvider with useReducer (tested with node:test), a header count, a products page (useFetch), and an order form with Zod and a11y posting to an n8n webhook.'),
      quiz: [
        Q(B('يجب أن يكون reducer:', 'A reducer must be:'), [['دالة نقية ترجع state جديدة', 'a pure function returning new state'], ['async', 'async'], ['ينفّذ fetch', 'doing fetch']], 0, B('قابل للاختبار.', 'Testable.')),
        Q(B('المستخدم الحالي في 10 مكوّنات:', 'The current user in 10 components:'), ['context', B('props في كل مستوى', 'props at every level'), 'global variable'], 0, B('Provider.', 'A Provider.')),
        Q(B('التحقق نفسه في النموذج والخادم:', 'The same validation in the form and server:'), [['schema Zod مشترك', 'a shared Zod schema'], ['تكتبه مرتين', 'write it twice'], ['الخادم فقط', 'only the server']], 0, B('مصدر واحد.', 'One source.'))
      ] },

    { title: B('React في الصورة الكبيرة', 'React in the bigger picture'),
      goal: B('تعرف متى تستخدم React وكيف تختبره وتنشره.', 'Know when to use React and how to test and ship it.'),
      learn: [
        L(B('متى React؟', 'When React?'),
          B('React ممتاز للواجهات التفاعلية الكبيرة ذات state كثيرة (لوحات تحكم، أدوات داخلية). لصفحة بسيطة أو landing: HTML مع قليل من JS أو Web Components أسرع وأخف. والـ **virtual dom** ليس «أسرع من DOM» — بل هو طريقة مريحة؛ الكود اليدوي الجيد أسرع منه.', 'React is excellent for large interactive UIs with lots of state (dashboards, internal tools). For a simple page or a landing page: HTML and a little JS or Web Components are faster and lighter. And the **virtual dom** is not «faster than the DOM» — it is a convenient approach; good hand-written code beats it.'),
          'landing page, docs, a form            → HTML + a little JS (this site!)\nreusable widgets for any page         → Web Components\ndashboard / internal tool, much state → React (Vite)\nSEO-heavy app with many pages         → a meta-framework (Next.js, React Router)', T),
        L(B('الاختبار', 'Testing'),
          B('**react testing library**: تختبر المكوّن مثل المستخدم — تبحث بالـ role والاسم (`getByRole("button", { name: "Add" })`)، تضغط، وتتأكد مما يظهر. الفلسفة نفسها في Playwright locators (أسبوع 23). ومع Vitest وjsdom.', '**react testing library**: test a component like a user — find by role and name (`getByRole("button", { name: "Add" })`), click, and check what is shown. The same philosophy as Playwright locators (week 23). With Vitest and jsdom.'),
          'import { render, screen } from "@testing-library/react";\nimport userEvent from "@testing-library/user-event";\nimport { it, expect } from "vitest";\nimport { Cart } from "./Cart";\n\nit("adds an item and shows the total", async () => {\n  render(<Cart />);\n  await userEvent.click(screen.getByRole("button", { name: "Add notebook" }));\n  await userEvent.click(screen.getByRole("button", { name: "Add notebook" }));\n  expect(screen.getByText("Notebook × 2")).toBeInTheDocument();\n  expect(screen.getByText(/Total: 90.00 EGP/)).toBeInTheDocument();\n});', X),
        L(B('الأداء والنشر', 'Performance and shipping'),
          B('ابدأ دون تحسينات؛ إذا قِست بطئاً: **memo** وuseMemo للحسابات الثقيلة، keys صحيحة، وتقسيم الصفحات (lazy). ينتج `npm run build` مجلد dist ثابتاً — يُنشر على GitHub Pages أو Cloudflare. و**meta-framework** مثل Next.js يضيف routing وعرضاً على الخادم (**hydration**) عندما تحتاج SEO أو صفحات كثيرة.', 'Start without optimisations; if you measure slowness: **memo** and useMemo for heavy computations, correct keys, and splitting pages (lazy). `npm run build` produces a static dist — deploy it on GitHub Pages or Cloudflare. A **meta-framework** such as Next.js adds routing and server rendering (**hydration**) when you need SEO or many pages.'),
          'const ProductRow = memo(function ProductRow({ product, onAdd }) {     // re-renders only when props change\n  return <li>{product.name} <button onClick={() => onAdd(product)}>Add</button></li>;\n});\n\nconst sorted = useMemo(() => [...products].sort(byPrice), [products]);   // only when products change\nconst Reports = lazy(() => import("./Reports"));                       // a separate chunk\n\n// npm run build → dist/ → GitHub Pages / Cloudflare Pages', X)
      ],
      practice: [
        B('اكتب جدولاً: 5 مشاريع عندك ← أي أداة.', 'Write a table: 5 of your projects → which tool.'),
        B('اكتب 3 اختبارات Testing Library.', 'Write 3 Testing Library tests.'),
        B('قِس render بطيئاً بـ React DevTools Profiler.', 'Measure a slow render with the React DevTools Profiler.'),
        B('انشر مشروع Vite React على GitHub Pages.', 'Deploy a Vite React project to GitHub Pages.')
      ],
      words: [
        W('virtual dom', 'وصف للواجهة في الذاكرة يُقارن', 'an in-memory description of the UI that gets compared', 'The virtual DOM is a convenience, not magic.'),
        W('react testing library', 'مكتبة تختبر المكوّنات مثل المستخدم', 'a library testing components like a user', 'React Testing Library finds by role.'),
        W('memo', 'منع إعادة رسم مكوّن إذا لم تتغير props', 'skipping a re-render when props are unchanged', 'memo stopped 500 row renders.'),
        W('meta-framework', 'إطار فوق React بـ routing وخادم', 'a framework over React with routing and a server', 'Next.js is a meta-framework.'),
        W('hydration', 'تفعيل HTML القادم من الخادم في المتصفح', 'activating server-rendered HTML in the browser', 'Hydration attaches the event handlers.')
      ],
      read: [{ t: 'Testing Library: React', url: 'https://testing-library.com/docs/react-testing-library/intro/', what: B('اقرأ The problem وThis solution.', 'Read The problem and This solution.') }, { t: 'Vite: Deploying a static site', url: 'https://vite.dev/guide/static-deploy', what: B('اقرأ GitHub Pages.', 'Read GitHub Pages.') }],
      challenge: B('خذ المتجر الصغير: 8 اختبارات Testing Library، Profiler وتحسين واحد مقاس، lazy لصفحة التقارير، ونشر على GitHub Pages — واكتب لماذا يناسب React (أو لا) هذا المشروع.', 'Take the small shop: 8 Testing Library tests, the Profiler and one measured optimisation, lazy for the reports page, and deployment to GitHub Pages — and write why React suits (or does not suit) this project.'),
      quiz: [
        Q(B('landing page بسيطة:', 'A simple landing page:'), [['HTML مع قليل من JS', 'HTML and a little JS'], ['React ضروري', 'React is required'], ['Next.js', 'Next.js']], 0, B('أخف.', 'Lighter.')),
        Q(B('تبحث Testing Library بـ:', 'Testing Library finds by:'), [['role والاسم', 'role and name'], ['CSS class', 'CSS class'], ['index', 'index']], 0, B('مثل المستخدم.', 'Like a user.')),
        Q(B('memo من أول يوم في كل مكوّن:', 'memo on every component from day one:'), [['لا؛ قِس أولاً', 'no; measure first'], ['نعم', 'yes'], ['إجباري', 'required']], 0, B('optimise later.', 'Optimise later.'))
      ] },

    { title: B('مراجعة الشهر التامن ومشروعه', 'Month 8 review and project'),
      goal: B('واجهة إنتاج حديثة وسريعة ومتاحة.', 'A modern, fast and accessible production UI.'),
      review: [
        B('CSS المتقدم: tokens وlayers و:has() وcontainer queries والحركة والطباعة (أسبوع 29).', 'Advanced CSS: tokens, layers, :has(), container queries, motion and print (week 29).'),
        B('إمكانية الوصول والأداء: الأسماء والتركيز وCore Web Vitals والصور (أسبوع 30).', 'Accessibility and performance: names, focus, Core Web Vitals and images (week 30).'),
        B('مكوّنات دون framework: store وWeb Components والأحداث (أسبوع 31).', 'Components without a framework: a store, Web Components and events (week 31).'),
        B('React: مكوّنات وprops وuseState وkeys ورفع الـ state.', 'React: components, props, useState, keys and lifting state.'),
        B('useEffect مع الإلغاء، custom hooks، useReducer، context، النماذج، الاختبار والنشر.', 'useEffect with cancellation, custom hooks, useReducer, context, forms, testing and deployment.')
      ],
      project: B('مشروع الشهر الثامن «لوحة عمليات المتجر» بـ React + TS (Vite): tokens وثيم فاتح/داكن وcontainer queries؛ صفحات الطلبات (بحث وفلتر وترتيب)، تفاصيل طلب (useFetch مع الإلغاء)، سلة (useReducer + context)، ونموذج طلب (Zod مشترك مع الخادم) يرسل إلى بوابة الطلبات (شهر 7)؛ a11y كامل (axe صفر serious)؛ Lighthouse ≥ 90؛ 10 اختبارات Testing Library؛ نشر على GitHub Pages — وصفحة واحدة مبنية بـ Web Components للمقارنة.', 'Month 8 project «shop operations dashboard» in React + TS (Vite): tokens, a light/dark theme and container queries; orders pages (search, filter, sort), order details (a cancelling useFetch), a cart (useReducer + context), and an order form (Zod shared with the server) posting to the orders gateway (month 7); full a11y (zero serious axe issues); Lighthouse ≥ 90; 10 Testing Library tests; deployment to GitHub Pages — plus one page built with Web Components for comparison.'),
      test: [
        Q(B('يتحوّل JSX إلى:', 'JSX becomes:'), [['استدعاءات دوال', 'function calls'], ['HTML ثابت', 'static HTML'], ['CSS', 'CSS']], 0, B('وقت البناء.', 'At build time.')),
        Q(B('هل تتغير props داخل المكوّن؟', 'Are props changed inside the component?'), [['لا؛ read-only', 'no; read-only'], ['نعم', 'yes'], ['أحيانًا', 'sometimes']], 0, B('من الأب.', 'From the parent.')),
        Q(B('يرجع useState:', 'useState returns:'), ['[value, setValue]', '{ value }', 'value'], 0, B('مصفوفة.', 'An array.')),
        Q(B('تعديل array في الـ state:', 'Changing an array in state:'), [['نسخة جديدة', 'a new copy'], ['push', 'push'], ['splice', 'splice']], 0, B('immutable.', 'Immutable.')),
        Q(B('خانة قيمتها من الـ state:', 'An input whose value comes from state:'), ['controlled input', 'uncontrolled', 'readonly'], 0, B('مصدر الحقيقة.', 'The source of truth.')),
        Q(B('index كـ key مع ترتيب:', 'Index as key with sorting:'), [['bugs في الحالة', 'state bugs'], ['أسرع', 'faster'], ['أفضل', 'better']], 0, B('id ثابت.', 'A stable id.')),
        Q(B('يحتاج fetch داخل useEffect إلى:', 'A fetch inside useEffect needs:'), [['cleanup بـ abort', 'cleanup with abort'], ['setInterval', 'setInterval'], ['memo', 'memo']], 0, B('سباقات.', 'Races.')),
        Q(B('effect يحسب الإجمالي:', 'An effect computing the total:'), [['خطأ؛ احسبه أثناء الرسم', 'wrong; compute it during render'], ['صحيح', 'right'], ['إجباري', 'required']], 0, B('derived.', 'Derived.')),
        Q(B('useFetch:', 'useFetch:'), ['custom hook', 'component', 'reducer'], 0, B('use….', 'use….')),
        Q(B('سلة بعمليات كثيرة:', 'A cart with many operations:'), ['useReducer', B('10 useState', '10 useState calls'), 'useRef'], 0, B('مكان واحد.', 'One place.')),
        Q(B('بيانات لـ 10 مكوّنات متباعدة:', 'Data for 10 distant components:'), ['context', 'props drilling', 'cookies'], 0, B('Provider.', 'A Provider.')),
        Q(B('اختبار مكوّن React:', 'Testing a React component:'), [['Testing Library بالـ role', 'Testing Library by role'], ['snapshot فقط', 'only snapshots'], ['يدوي', 'by hand']], 0, B('مثل المستخدم.', 'Like a user.'))
      ] }
  ]
};
