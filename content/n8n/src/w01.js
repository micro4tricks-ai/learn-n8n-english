// n8n week 1 — made from the built week (it had no source until the 12-month plan). Edit this file now.
module.exports = {
 "level": {
  "ar": "مبتدئ",
  "en": "Beginner"
 },
 "title": {
  "ar": "عقل n8n: البيانات والـ APIs والربط",
  "en": "How n8n thinks: data, APIs and connections"
 },
 "goal": {
  "ar": "أسبوع البداية: تفهم الـ items والـ Expressions، وتستدعي APIs، وتربط Sheets وTelegram وGmail، وتحوّل البيانات، وتجعل الـ Workflow يتحمّل الأخطاء.",
  "en": "The starting week: understand items and expressions, call APIs, connect Sheets, Telegram and Gmail, transform data, and make a workflow survive errors."
 },
 "days": [
  {
   "title": {
    "ar": "عقل n8n: الـ Items وJSON والـ Expressions",
    "en": "The n8n mindset: items, JSON and expressions"
   },
   "goal": {
    "ar": "تفهم كيف تتحرك البيانات داخل n8n، وتكتب Expressions بلا تخمين، وتبني أول API صغيرة بـ Webhook.",
    "en": "Understand how data moves inside n8n, write expressions without guessing, and build your first small API with a webhook."
   },
   "learn": [
    {
     "h": {
      "ar": "البيانات عبارة عن items",
      "en": "Data is a list of items"
     },
     "p": {
      "ar": "تنتقل البيانات بين النودات كقائمة، وكل عنصر فيها item داخله `json`. والنود تعمل على كل item وحده: إذا دخل 3 سيخرج 3، دون أن تنشئ Loop.",
      "en": "Data moves between nodes as a list, and each element is an item holding `json`. A node works on each item separately: three go in, three come out, with no loop needed."
     },
     "ex": "[\n  { \"json\": { \"name\": \"Ali\",  \"age\": 30 } },\n  { \"json\": { \"name\": \"Sara\", \"age\": 17 } }\n]"
    },
    {
     "h": {
      "ar": "الـ Expression: قيمة تُحسب",
      "en": "Expressions: computed values"
     },
     "p": {
      "ar": "يمكنك تحويل أي حقل من Fixed إلى Expression وتكتب بين `{{ }}`. و`$json` هو بيانات الـ item الحالي القادم من النود التي قبلها مباشرة.",
      "en": "You can switch any field from Fixed to Expression and write between `{{ }}`. `$json` is the data of the current item coming from the node directly before."
     },
     "ex": "{{ $json.name }}\n{{ $json.first + \" \" + $json.last }}\n{{ $json.age >= 18 ? \"adult\" : \"minor\" }}"
    },
    {
     "h": {
      "ar": "Test URL مقابل Production URL",
      "en": "Test URL vs Production URL"
     },
     "p": {
      "ar": "الـ Webhook له رابطان: رابط التجربة (فيه `/webhook-test/`) يستقبل طلباً واحداً بعد أن تضغط Execute، ورابط الإنتاج (فيه `/webhook/`) يعمل ما دام الـ Workflow مفعّلاً.",
      "en": "A webhook has two URLs: the test URL (containing `/webhook-test/`) accepts one request after you click Execute, and the production URL (containing `/webhook/`) works as long as the workflow is active."
     },
     "ex": "http://localhost:5678/webhook-test/hello\nhttp://localhost:5678/webhook/hello"
    },
    {
     "h": {
      "ar": "Pin Data: ثبّت وأكمل",
      "en": "Pin Data: pin it and keep going"
     },
     "p": {
      "ar": "بعد أن تُخرج نود بيانات، ثبّتها (📌 Pin). التشغيلات التجريبية بعد ذلك تستخدم البيانات المثبتة دون أن تستدعي الـ API أو تنتظر Webhook آخر. التشغيل الحقيقي لا يتأثر.",
      "en": "Once a node outputs data, pin it (📌). Later test runs use the pinned data without calling the API or waiting for another webhook. Production runs are not affected."
     },
     "ex": {
      "ar": "Output ← أيقونة الدبوس 📌 ← Pinned",
      "en": "Output → the pin icon 📌 → Pinned"
     }
    }
   ],
   "practice": [
    {
     "ar": "شغّل n8n (`npx n8n` أو n8n Cloud) وأنشئ Workflow اسمه `D1 - Items Lab`",
     "en": "Run n8n (`npx n8n` or n8n Cloud) and create a workflow called `D1 - Items Lab`"
    },
    {
     "ar": "Manual Trigger ← Code يُخرج 3 items (name, age, email بحروف كبيرة ومسافات)",
     "en": "Manual Trigger → Code that outputs 3 items (name, age, email with capitals and spaces)"
    },
    {
     "ar": "Edit Fields: أضف `fullName` و`emailClean` = `{{ $json.email.trim().toLowerCase() }}` و`isAdult` بـ ternary",
     "en": "Edit Fields: add `fullName`, `emailClean` = `{{ $json.email.trim().toLowerCase() }}` and `isAdult` with a ternary"
    },
    {
     "ar": "بدّل عرض الـ Output بين Table وJSON وSchema، واسحب حقلاً من Schema إلى حقل Expression (drag & drop)",
     "en": "Switch the output view between Table, JSON and Schema, and drag a field from Schema into an expression field (drag & drop)"
    },
    {
     "ar": "Workflow آخر: Webhook (GET، path = `hello`، Respond = Using Respond to Webhook Node)",
     "en": "A second workflow: Webhook (GET, path = `hello`, Respond = Using Respond to Webhook Node)"
    },
    {
     "ar": "Respond to Webhook ← Respond With: JSON ← `{ \"message\": \"Hello {{ $json.query.name }}\" }` وجرّبه من المتصفح بـ `?name=Ali`",
     "en": "Respond to Webhook → Respond With: JSON → `{ \"message\": \"Hello {{ $json.query.name }}\" }`, and test it from the browser with `?name=Ali`"
    },
    {
     "ar": "ثبّت (Pin) Output الـ Webhook وعدّل الرد 3 مرات دون أن ترسل طلباً جديداً",
     "en": "Pin the webhook's output and change the reply 3 times without sending a new request"
    },
    {
     "ar": "صدّر الـ Workflow كملف JSON (Download) وافتحه واقرأ `nodes` و`connections`",
     "en": "Export the workflow as a JSON file (Download), open it and read `nodes` and `connections`"
    }
   ],
   "code": [
    {
     "u": {
      "ar": "Code node: إنشاء items تجريبية",
      "en": "Code node: creating test items"
     },
     "p": "return [\n  { json: { name: \"Ali\",  age: 30, email: \"  ALI@X.COM \" } },\n  { json: { name: \"Sara\", age: 17, email: \"sara@x.com\" } },\n  { json: { name: \"Omar\", age: 25, email: \"Omar@X.com  \" } }\n];"
    },
    {
     "u": {
      "ar": "Expressions أساسية في Edit Fields",
      "en": "Basic expressions in Edit Fields"
     },
     "p": "{{ $json.name.toUpperCase() }}\n{{ $json.email.trim().toLowerCase() }}\n{{ $json.age >= 18 ? \"adult\" : \"minor\" }}\n{{ $now.toFormat(\"yyyy-MM-dd HH:mm\") }}"
    },
    {
     "u": {
      "ar": "بيانات Webhook: أين تجدها",
      "en": "Webhook data: where to find it"
     },
     "p": "GET  ?name=Ali      →  {{ $json.query.name }}\nPOST JSON body      →  {{ $json.body.name }}\nHeaders             →  {{ $json.headers[\"user-agent\"] }}"
    },
    {
     "u": {
      "ar": "رد JSON من Respond to Webhook",
      "en": "A JSON reply from Respond to Webhook"
     },
     "p": "{\n  \"ok\": true,\n  \"message\": \"Hello {{ $json.query.name }}\",\n  \"at\": \"{{ $now.toISO() }}\"\n}"
    }
   ],
   "words": [
    {
     "t": "workflow",
     "m": {
      "ar": "سير عمل — سلسلة نودات تنفّذ مهمة كاملة",
      "en": "A chain of nodes that performs a complete task"
     },
     "ex": "Webhook → Clean Data → Google Sheets → Telegram"
    },
    {
     "t": "node",
     "m": {
      "ar": "نود — خطوة واحدة داخل الـ Workflow",
      "en": "A single step inside a workflow"
     },
     "ex": "HTTP Request, IF, Edit Fields…"
    },
    {
     "t": "trigger",
     "m": {
      "ar": "محفّز — النود التي تبدأ تشغيل الـ Workflow",
      "en": "The node that starts a workflow run"
     },
     "ex": "Schedule Trigger: every day at 09:00"
    },
    {
     "t": "execution",
     "m": {
      "ar": "تشغيلة — مرة تنفيذ واحدة، ولها سجل",
      "en": "One run of a workflow, with its own log"
     },
     "ex": "Execution #1532 · Succeeded · 1.2s"
    },
    {
     "t": "item",
     "m": {
      "ar": "عنصر — سجل واحد من البيانات",
      "en": "A single record of data"
     },
     "ex": "{ \"json\": { \"name\": \"Ali\" } }"
    },
    {
     "t": "expression",
     "m": {
      "ar": "تعبير بين {{ }} يحسب قيمة ديناميكية",
      "en": "An expression between {{ }} that computes a dynamic value"
     },
     "ex": "{{ $json.price * 1.14 }}"
    },
    {
     "t": "Webhook",
     "m": {
      "ar": "رابط يستقبل طلبات ويشغّل الـ Workflow",
      "en": "A URL that receives requests and starts the workflow"
     },
     "ex": "POST https://n8n.me/webhook/lead"
    }
   ],
   "read": [
    {
     "t": "n8n Docs: Data structure",
     "url": "https://docs.n8n.io/data/data-structure/",
     "what": {
      "ar": "الصفحة كلها (10 دقائق). قارن الأمثلة بما تراه في Output عندك.",
      "en": "The whole page (10 minutes). Compare the examples with what you see in your own output."
     }
    },
    {
     "t": "n8n Course: Level 1",
     "url": "https://docs.n8n.io/courses/level-one/",
     "what": {
      "ar": "ابدأ بالفصول الأولى فقط، وأكمل الباقي على مدار الأسبوع.",
      "en": "Start with the first chapters only, and continue through the week."
     }
    }
   ],
   "challenge": {
    "ar": "Webhook بـ POST يستقبل `{ \"name\": \"...\", \"age\": 20 }` ويرد بـ JSON فيه `greeting` و`isAdult`. وإذا كان `name` فارغاً: IF ← Respond to Webhook بـ Response Code = 400 ورسالة `name is required`. جرّبه بـ `curl.exe`.",
    "en": "A POST webhook that receives `{ \"name\": \"...\", \"age\": 20 }` and replies with JSON containing `greeting` and `isAdult`. If `name` is empty: IF → Respond to Webhook with Response Code = 400 and the message `name is required`. Test it with `curl.exe`."
   },
   "quiz": [
    {
     "q": {
      "ar": "ما شكل البيانات التي تنتقل بين نودين في n8n؟",
      "en": "What does the data passed between two nodes in n8n look like?"
     },
     "o": [
      {
       "ar": "object واحد فيه كل البيانات",
       "en": "One object holding all the data"
      },
      {
       "ar": "array من items وكل item فيه json",
       "en": "An array of items, each item holding json"
      },
      {
       "ar": "نص عادي",
       "en": "Plain text"
      },
      {
       "ar": "ملف CSV",
       "en": "A CSV file"
      }
     ],
     "a": 1,
     "why": {
      "ar": "دائماً array من items، وكل item داخله json (ويمكن binary).",
      "en": "Always an array of items, each containing json (and possibly binary)."
     }
    },
    {
     "q": {
      "ar": "دخلت 5 items على نود Edit Fields. كم مرة يُحسب الـ Expression؟",
      "en": "5 items enter an Edit Fields node. How many times is the expression evaluated?"
     },
     "o": [
      {
       "ar": "مرة واحدة",
       "en": "Once"
      },
      {
       "ar": "5 مرات، مرة لكل item",
       "en": "5 times, once per item"
      },
      {
       "ar": "مرتين",
       "en": "Twice"
      },
      {
       "ar": "يجب Loop لكي يعمل",
       "en": "It needs a Loop to work"
      }
     ],
     "a": 1,
     "why": {
      "ar": "النودات تعمل على كل item تلقائياً، فيُحسب الـ Expression لكل item.",
      "en": "Nodes run on every item automatically, so the expression is evaluated for each item."
     }
    },
    {
     "q": {
      "ar": "من أين يقرأ `{{ $json.email }}` القيمة؟",
      "en": "Where does `{{ $json.email }}` read the value from?"
     },
     "o": [
      {
       "ar": "من أول نود في الـ Workflow",
       "en": "From the first node in the workflow"
      },
      {
       "ar": "من الـ item الحالي القادم من النود التي قبلها مباشرة",
       "en": "From the current item coming from the node directly before"
      },
      {
       "ar": "من الـ Credentials",
       "en": "From the credentials"
      },
      {
       "ar": "من كل الـ items معاً",
       "en": "From all items at once"
      }
     ],
     "a": 1,
     "why": {
      "ar": "$json = بيانات الـ item الحالي من النود السابقة مباشرة.",
      "en": "$json = the current item's data from the node directly before."
     }
    }
   ]
  },
  {
   "title": {
    "ar": "APIs وHTTP والمنطق: IF وSwitch وMerge",
    "en": "APIs, HTTP and logic: IF, Switch and Merge"
   },
   "goal": {
    "ar": "تخاطب أي API حتى لو لم تكن له نود جاهزة، وتفهم ردوده وأخطاءه، وتوجّه البيانات في مسارات حسب شروط.",
    "en": "Call any API even when there's no ready-made node, understand its replies and errors, and route data down paths based on conditions."
   },
   "learn": [
    {
     "h": {
      "ar": "تشريح أي طلب HTTP",
      "en": "Anatomy of an HTTP request"
     },
     "p": {
      "ar": "أي طلب فيه: Method (GET للقراءة، POST للإرسال) وURL وHeaders وBody. الـ Query في آخر الرابط بعد `?`، والـ Body يُرسل مع POST. والرد فيه Status Code وBody. في HTTP Request يمكنك لصق مثال من التوثيق بزر Import cURL.",
      "en": "Every request has a method (GET to read, POST to send), a URL, headers and a body. The query sits at the end of the URL after `?`; the body is sent with POST. The reply has a status code and a body. In HTTP Request you can paste an example from the docs with Import cURL."
     },
     "ex": "POST https://api.example.com/v1/leads\nContent-Type: application/json\nAuthorization: Bearer sk_123\n\n{ \"name\": \"Ali\", \"email\": \"ali@x.com\" }"
    },
    {
     "h": {
      "ar": "IF وFilter وSwitch وMerge",
      "en": "IF, Filter, Switch and Merge"
     },
     "p": {
      "ar": "IF يقسم إلى مسارين true/false. Filter يُبقي المطابق فقط. Switch يوزّع على أكثر من مسار. وMerge يعيد المسارات إلى بعضها، أو يربط قائمتين بحقل مشترك.",
      "en": "IF splits into two paths, true and false. Filter keeps only what matches. Switch routes to several paths. Merge brings paths back together, or joins two lists on a shared field."
     },
     "ex": {
      "ar": "IF:     {{ $json.total }} > 1000  → VIP / عادي\nSwitch: status = new | paid | refunded",
      "en": "IF:     {{ $json.total }} > 1000  → VIP / regular\nSwitch: status = new | paid | refunded"
     }
    }
   ],
   "practice": [
    {
     "ar": "HTTP Request: GET `https://jsonplaceholder.typicode.com/users` ← Filter (`id` > 5) ← Sort حسب الاسم ← Limit 3",
     "en": "HTTP Request: GET `https://jsonplaceholder.typicode.com/users` → Filter (`id` > 5) → Sort by name → Limit 3"
    },
    {
     "ar": "افتح docs أي API، وانسخ مثال cURL، وفي HTTP Request اضغط Import cURL وانظر كيف ملأه n8n وحده",
     "en": "Open any API's docs, copy a cURL example, and in HTTP Request click Import cURL — watch n8n fill it in"
    },
    {
     "ar": "طقس القاهرة من Open-Meteo (دون مفتاح)، وEdit Fields يُخرج `temp` و`wind` فقط",
     "en": "Cairo weather from Open-Meteo (no key), with Edit Fields keeping only `temp` and `wind`"
    },
    {
     "ar": "Switch على الحرارة: حر (> 30) / معتدل / برد، وكل مسار يضيف `advice` مختلفاً",
     "en": "Switch on the temperature: hot (> 30) / mild / cold, with each path adding a different `advice`"
    },
    {
     "ar": "POST على `https://jsonplaceholder.typicode.com/posts` بـ JSON Body قادم من Expressions",
     "en": "POST to `https://jsonplaceholder.typicode.com/posts` with a JSON body built from expressions"
    },
    {
     "ar": "Merge (Combine by Matching Fields): اربط `/posts` بـ `/users` على `userId` = `id`",
     "en": "Merge (Combine by Matching Fields): join `/posts` with `/users` on `userId` = `id`"
    },
    {
     "ar": "فعّل من Options: Include Response Headers and Status، وجرّب رابطاً خاطئاً وانظر 404",
     "en": "Under Options enable Include Response Headers and Status, try a wrong URL and see the 404"
    }
   ],
   "code": [
    {
     "u": {
      "ar": "رابط Open-Meteo للقاهرة",
      "en": "Open-Meteo URL for Cairo"
     },
     "p": {
      "ar": "https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.24&current=temperature_2m,wind_speed_10m\n\n// في Edit Fields:\n{{ $json.current.temperature_2m }}\n{{ $json.current.wind_speed_10m }}",
      "en": "https://api.open-meteo.com/v1/forecast?latitude=30.04&longitude=31.24&current=temperature_2m,wind_speed_10m\n\n// In Edit Fields:\n{{ $json.current.temperature_2m }}\n{{ $json.current.wind_speed_10m }}"
     }
    },
    {
     "u": {
      "ar": "JSON Body بـ Expressions (Specify Body: Using JSON)",
      "en": "A JSON body with expressions (Specify Body: Using JSON)"
     },
     "p": "{\n  \"title\": \"{{ $json.name }}\",\n  \"body\": \"Lead from {{ $json.address.city }}\",\n  \"userId\": {{ $json.id }}\n}"
    },
    {
     "u": {
      "ar": "شرط Switch/IF كـ Expression",
      "en": "A Switch/IF condition as an expression"
     },
     "p": "{{ $json.current.temperature_2m > 30 }}\n{{ [\"paid\", \"shipped\"].includes($json.status) }}\n{{ $json.email.endsWith(\"@gmail.com\") }}"
    },
    {
     "u": {
      "ar": "اختبار API من الطرفية قبل n8n",
      "en": "Test the API from the terminal before n8n"
     },
     "p": "curl.exe -s \"https://jsonplaceholder.typicode.com/users/1\"\ncurl.exe -X POST -H \"Content-Type: application/json\" -d \"{\\\"title\\\":\\\"hi\\\"}\" https://jsonplaceholder.typicode.com/posts"
    }
   ],
   "words": [
    {
     "t": "API",
     "m": {
      "ar": "واجهة يتخاطب بها برنامج مع برنامج",
      "en": "An interface one program uses to talk to another"
     },
     "ex": "api.open-meteo.com/v1/forecast"
    },
    {
     "t": "HTTP Request",
     "m": {
      "ar": "يخاطب أي API",
      "en": "Calls any API"
     },
     "ex": "GET https://api.github.com/users/n8n-io"
    },
    {
     "t": "status code",
     "m": {
      "ar": "رمز حالة الرد (200، 404…)",
      "en": "The response status code (200, 404…)"
     },
     "ex": "200 OK · 404 Not Found"
    },
    {
     "t": "query parameter",
     "m": {
      "ar": "قيمة في آخر الرابط بعد ؟",
      "en": "A value at the end of the URL after ?"
     },
     "ex": "?page=2&limit=50"
    },
    {
     "t": "body",
     "m": {
      "ar": "محتوى الطلب (JSON) في POST",
      "en": "The request content (JSON) in a POST"
     },
     "ex": "{ \"title\": \"Hi\", \"userId\": 1 }"
    },
    {
     "t": "IF",
     "m": {
      "ar": "شرط يقسم المسار إلى true وfalse",
      "en": "A condition that splits the path into true and false"
     },
     "ex": "{{ $json.total }} > 1000 → true / false"
    },
    {
     "t": "Switch",
     "m": {
      "ar": "يوزّع الـ items على أكثر من مسار",
      "en": "Routes items to more than one path"
     },
     "ex": "Rules: new | paid | refunded | fallback"
    }
   ],
   "read": [
    {
     "t": "n8n Docs: HTTP Request node",
     "url": "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/",
     "what": {
      "ar": "Node parameters فقط.",
      "en": "Node parameters only."
     }
    },
    {
     "t": "MDN: HTTP status codes",
     "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
     "what": {
      "ar": "اقرأ 2xx و4xx جيداً، والباقي مرجع.",
      "en": "Read 2xx and 4xx carefully; the rest is reference."
     }
    }
   ],
   "challenge": {
    "ar": "Code يُخرج 3 مدن (name, lat, lon) ← HTTP Request واحد يستخدم `{{ $json.lat }}` و`{{ $json.lon }}` ← Sort حسب الحرارة ← Aggregate ← Edit Fields ينشئ رسالة واحدة فيها المدن الثلاث مرتبة.",
    "en": "Code outputs 3 cities (name, lat, lon) → one HTTP Request using `{{ $json.lat }}` and `{{ $json.lon }}` → Sort by temperature → Aggregate → Edit Fields builds one message listing the three cities in order."
   },
   "quiz": [
    {
     "q": {
      "ar": "الـ API أعاد 401. ما المشكلة غالباً؟",
      "en": "The API returned 401. What's most likely wrong?"
     },
     "o": [
      {
       "ar": "السيرفر متوقف",
       "en": "The server is down"
      },
      {
       "ar": "المفتاح أو الـ Token خاطئ أو ناقص",
       "en": "The key or token is wrong or missing"
      },
      {
       "ar": "الرابط غير موجود",
       "en": "The URL doesn't exist"
      },
      {
       "ar": "أرسلت طلبات كثيرة",
       "en": "You sent too many requests"
      }
     ],
     "a": 1,
     "why": {
      "ar": "401 Unauthorized = السيرفر لا يعرف من أنت. راجع الـ Credential.",
      "en": "401 Unauthorized = the server doesn't know who you are. Check the credential."
     }
    },
    {
     "q": {
      "ar": "تريد تقسيم الطلبات على 4 مسارات حسب الحالة. ماذا ستستخدم؟",
      "en": "You want to split requests into 4 paths by status. What do you use?"
     },
     "o": [
      "IF",
      "Filter",
      "Switch",
      "Merge"
     ],
     "a": 2,
     "why": {
      "ar": "Switch يوزّع على أكثر من مسار. IF مساران فقط.",
      "en": "Switch routes to more than two paths. IF has only two."
     }
    },
    {
     "q": {
      "ar": "ما الفرق بين Filter وIF؟",
      "en": "What's the difference between Filter and IF?"
     },
     "o": [
      {
       "ar": "لا يوجد فرق",
       "en": "There's no difference"
      },
      {
       "ar": "Filter يُبقي المطابق فقط، وIF يُخرج مسارين",
       "en": "Filter keeps only what matches, IF outputs two paths"
      },
      {
       "ar": "IF أسرع",
       "en": "IF is faster"
      },
      {
       "ar": "Filter يعمل على item واحد فقط",
       "en": "Filter works on one item only"
      }
     ],
     "a": 1,
     "why": {
      "ar": "Filter يحذف غير المطابق، وIF يوجّهه إلى مسار false.",
      "en": "Filter drops what doesn't match; IF sends it down the false path."
     }
    }
   ]
  },
  {
   "title": {
    "ar": "الربط بالخدمات: Sheets وTelegram وGmail والجدولة",
    "en": "Connecting services: Sheets, Telegram, Gmail and scheduling"
   },
   "goal": {
    "ar": "تربط n8n بالأدوات التي يدفع الناس لأتمتتها، وتشغّل الـ Workflow وحده حسب جدول أو مع أي حدث.",
    "en": "Connect n8n to the tools people pay to automate, and make workflows run by themselves on a schedule or on any event."
   },
   "learn": [
    {
     "h": {
      "ar": "أنواع الـ Triggers",
      "en": "Types of triggers"
     },
     "p": {
      "ar": "Webhook = الخدمة تخاطبك فور وقوع حدث. Polling = n8n يسأل كل فترة «هل من جديد؟» (مثل Google Sheets Trigger). Schedule = في وقت ثابت، ويمكنك كتابته Cron من 5 خانات: دقيقة، ساعة، يوم، شهر، يوم الأسبوع. اضبط الـ Timezone في Workflow Settings.",
      "en": "Webhook = the service calls you the moment something happens. Polling = n8n asks every so often “anything new?” (like the Google Sheets Trigger). Schedule = at a fixed time, which you can write as a 5-field cron: minute, hour, day, month, weekday. Set the timezone in Workflow Settings."
     },
     "ex": {
      "ar": "0 9 * * 0-4    الساعة 9، من الأحد إلى الخميس\n*/15 * * * *   كل ربع ساعة",
      "en": "0 9 * * 0-4    9 AM, Sunday to Thursday\n*/15 * * * *   every 15 minutes"
     }
    },
    {
     "h": {
      "ar": "عمليات Google Sheets",
      "en": "Google Sheets operations"
     },
     "p": {
      "ar": "Get Row(s) يقرأ، Append Row يضيف، Update Row يعدّل بعمود مطابقة، وAppend or Update يعدّل إذا كان الصف موجوداً ويضيف إذا لم يكن موجوداً (upsert). الصف الأول يجب أن يكون أسماء الأعمدة.",
      "en": "Get Row(s) reads, Append Row adds, Update Row edits using a match column, and Append or Update edits the row if it exists and adds it if not (upsert). The first row must hold the column names."
     },
     "ex": "Operation: Append or Update Row\nColumn to match on: email"
    },
    {
     "h": {
      "ar": "بوت تيليجرام والرسائل",
      "en": "Telegram bot and messages"
     },
     "p": {
      "ar": "من @BotFather تأخذ Token. لكي ترسل تحتاج Chat ID: أرسل رسالة للبوت وشغّل Telegram Trigger وستجده في `message.chat.id`. ولتنسيق الرسالة اختر HTML (في تيليجرام Parse Mode، وفي Gmail Email Type).",
      "en": "You get a token from @BotFather. To send you need a Chat ID: message the bot, run a Telegram Trigger, and find it in `message.chat.id`. To format the text choose HTML (Parse Mode in Telegram, Email Type in Gmail)."
     },
     "ex": "{{ $json.message.chat.id }}\n{{ $json.message.text }}"
    }
   ],
   "practice": [
    {
     "ar": "أنشئ Sheet اسمه `Leads` بأعمدة: `name, email, phone, source, status, notified_at` و5 صفوف تجريبية",
     "en": "Create a Sheet called `Leads` with the columns `name, email, phone, source, status, notified_at` and 5 sample rows"
    },
    {
     "ar": "أنشئ Google Sheets Credential (أو سجّل الدخول مباشرة إذا كنت على n8n Cloud)",
     "en": "Create a Google Sheets credential (or sign in directly on n8n Cloud)"
    },
    {
     "ar": "Get Row(s) بفلتر `status = new`",
     "en": "Get Row(s) filtered by `status = new`"
    },
    {
     "ar": "أنشئ بوت من @BotFather، وTelegram Trigger يأخذ منه Chat ID، ثم Send Message لنفسك",
     "en": "Create a bot with @BotFather, use a Telegram Trigger to get the Chat ID, then Send Message to yourself"
    },
    {
     "ar": "Append or Update Row بـ `email` كعمود مطابقة، وجرّب إرسال الإيميل نفسه مرتين",
     "en": "Append or Update Row with `email` as the match column, and try sending the same email twice"
    },
    {
     "ar": "Gmail ← Send بـ Email Type = HTML فيه جدول صغير لبيانات العميل",
     "en": "Gmail → Send with Email Type = HTML containing a small table of the customer's data"
    },
    {
     "ar": "Schedule Trigger بـ Cron `0 9 * * 0-4` واضبط Timezone على Africa/Cairo من Settings",
     "en": "Schedule Trigger with Cron `0 9 * * 0-4`, and set the timezone to Africa/Cairo in Settings"
    }
   ],
   "code": [
    {
     "u": {
      "ar": "رسالة Telegram (Parse Mode: HTML)",
      "en": "Telegram message (Parse Mode: HTML)"
     },
     "p": {
      "ar": "<b>🔔 Lead جديد</b>\nالاسم: {{ $json.name }}\nالإيميل: {{ $json.email }}\nالمصدر: {{ $json.source }}\nالوقت: {{ $now.setZone(\"Africa/Cairo\").toFormat(\"dd/MM HH:mm\") }}",
      "en": "<b>🔔 New lead</b>\nName: {{ $json.name }}\nEmail: {{ $json.email }}\nSource: {{ $json.source }}\nTime: {{ $now.setZone(\"Africa/Cairo\").toFormat(\"dd/MM HH:mm\") }}"
     }
    },
    {
     "u": {
      "ar": "إيميل HTML بسيط",
      "en": "A simple HTML email"
     },
     "p": "<h2>Hello {{ $json.name }}</h2>\n<p>Thanks for contacting us. Here is your request:</p>\n<table border=\"1\" cellpadding=\"6\">\n  <tr><td>Service</td><td>{{ $json.service }}</td></tr>\n  <tr><td>Date</td><td>{{ $now.toFormat(\"dd LLL yyyy\") }}</td></tr>\n</table>"
    },
    {
     "u": {
      "ar": "تعليم الصف بعد الإرسال (Update Row)",
      "en": "Marking the row after sending (Update Row)"
     },
     "p": "Column to match on: email\nemail:       {{ $json.email }}\nstatus:      notified\nnotified_at: {{ $now.toISO() }}"
    },
    {
     "u": {
      "ar": "Cron جاهز",
      "en": "Ready-made cron"
     },
     "p": {
      "ar": "0 9 * * 0-4      كل يوم عمل 9 صباحاً (أحد → خميس)\n0 */2 * * *      كل ساعتين\n30 17 * * 4      الخميس 5:30 عصراً\n0 0 1 * *        أول كل شهر منتصف الليل",
      "en": "0 9 * * 0-4      every workday at 9 AM (Sun → Thu)\n0 */2 * * *      every two hours\n30 17 * * 4      Thursday at 5:30 PM\n0 0 1 * *        the 1st of each month at midnight"
     }
    }
   ],
   "words": [
    {
     "t": "credentials",
     "m": {
      "ar": "بيانات الدخول المحفوظة مشفّرة",
      "en": "Saved login details, stored encrypted"
     },
     "ex": {
      "ar": "Google Sheets OAuth2 account (مشفّرة)",
      "en": "Google Sheets OAuth2 account (encrypted)"
     }
    },
    {
     "t": "secret",
     "m": {
      "ar": "معلومة سرية مثل مفتاح أو توكن",
      "en": "a confidential value such as a key or token"
     },
     "ex": "Never paste a secret into a node field."
    },
    {
     "t": "Schedule Trigger",
     "m": {
      "ar": "تشغيل على جدول زمني",
      "en": "Runs on a time schedule"
     },
     "ex": "Cron: 0 9 * * 0-4"
    },
    {
     "t": "polling",
     "m": {
      "ar": "فحص دوري يسأل «هل من جديد؟» — عكس الـ Webhook",
      "en": "A periodic check asking “anything new?” — the opposite of a webhook"
     },
     "ex": {
      "ar": "كل دقيقة: «هل من صف جديد؟»",
      "en": "Every minute: “any new row?”"
     }
    },
    {
     "t": "cron",
     "m": {
      "ar": "جدولة أوامر على Linux",
      "en": "Scheduling commands on Linux"
     },
     "ex": "0 8 * * *"
    },
    {
     "t": "Chat ID",
     "m": {
      "ar": "رقم محادثة تيليجرام",
      "en": "A Telegram chat number"
     },
     "ex": "message.chat.id = 123456789"
    },
    {
     "t": "Append or Update (upsert)",
     "m": {
      "ar": "يعدّل إذا كان موجوداً ويضيف إذا لم يكن موجوداً",
      "en": "Updates if it exists, adds if it doesn't"
     },
     "ex": "Column to match on: email"
    }
   ],
   "read": [
    {
     "t": "n8n Docs: Google Sheets node",
     "url": "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/",
     "what": {
      "ar": "Operations و Common issues.",
      "en": "Operations and Common issues."
     }
    },
    {
     "t": "n8n Docs: Schedule Trigger",
     "url": "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/",
     "what": {
      "ar": "Custom (Cron) و Common issues.",
      "en": "Custom (Cron) and Common issues."
     }
    }
   ],
   "challenge": {
    "ar": "ملخص Leads يومي: Schedule الساعة 9 ← Get Rows (`status = new`) ← Aggregate ← رسالة Telegram واحدة فيها العدد وقائمة الأسماء ← Update Row لكل واحد: `status = notified`. وإذا لم يوجد جديد، لا ترسل رسالة (IF على العدد).",
    "en": "A daily leads digest: Schedule at 9 → Get Rows (`status = new`) → Aggregate → one Telegram message with the count and list of names → Update Row for each: `status = notified`. If there's nothing new, don't send a message (IF on the count)."
   },
   "quiz": [
    {
     "q": {
      "ar": "كيف يعمل Google Sheets Trigger؟",
      "en": "How does the Google Sheets Trigger work?"
     },
     "o": [
      {
       "ar": "جوجل ترسل Webhook فورياً",
       "en": "Google sends an instant webhook"
      },
      {
       "ar": "Polling: n8n يسأل كل فترة",
       "en": "Polling: n8n asks every so often"
      },
      {
       "ar": "يجب أن تضغط Execute",
       "en": "You have to click Execute"
      },
      {
       "ar": "يعمل مرة في اليوم فقط",
       "en": "It runs once a day only"
      }
     ],
     "a": 1,
     "why": {
      "ar": "Polling. لذلك قد يستغرق دقيقة حتى يلاحظ الصف الجديد.",
      "en": "Polling. That's why it can take a minute to notice the new row."
     }
    },
    {
     "q": {
      "ar": "ماذا يحتاج Append or Update Row ليعرف هل الصف موجود أم لا؟",
      "en": "What does Append or Update Row need to know whether a row exists?"
     },
     "o": [
      {
       "ar": "رقم الصف",
       "en": "The row number"
      },
      {
       "ar": "Column to match on مثل email",
       "en": "A Column to match on, such as email"
      },
      {
       "ar": "اسم الشيت فقط",
       "en": "Just the sheet name"
      },
      {
       "ar": "لا شيء",
       "en": "Nothing"
      }
     ],
     "a": 1,
     "why": {
      "ar": "عمود مطابقة بقيمة فريدة (email أو id) يحدد هل يعدّل أم يضيف.",
      "en": "A match column with a unique value (email or id) decides whether to update or add."
     }
    },
    {
     "q": {
      "ar": "ما معنى Cron `*/15 * * * *`؟",
      "en": "What does the cron `*/15 * * * *` mean?"
     },
     "o": [
      {
       "ar": "الساعة 3 عصراً",
       "en": "3 PM"
      },
      {
       "ar": "كل 15 دقيقة",
       "en": "Every 15 minutes"
      },
      {
       "ar": "يوم 15 في الشهر",
       "en": "The 15th of the month"
      },
      {
       "ar": "15 مرة في اليوم",
       "en": "15 times a day"
      }
     ],
     "a": 1,
     "why": {
      "ar": "الخانة الأولى هي الدقائق، و*/15 تعني كل 15 دقيقة.",
      "en": "The first field is minutes, and */15 means every 15 minutes."
     }
    }
   ]
  },
  {
   "title": {
    "ar": "تحويل البيانات: Code node والتواريخ والدوال الجاهزة",
    "en": "Transforming data: the Code node, dates and built-in functions"
   },
   "goal": {
    "ar": "تحوّل أي بيانات إلى أي شكل: بالنودات الجاهزة عندما تكفي، وبـ JavaScript عندما لا تكفي، وتتعامل مع التواريخ بشكل صحيح.",
    "en": "Turn any data into any shape: with built-in nodes when they're enough and with JavaScript when they're not, and handle dates correctly."
   },
   "learn": [
    {
     "h": {
      "ar": "map وfilter وreduce",
      "en": "map, filter and reduce"
     },
     "p": {
      "ar": "map تحوّل كل عنصر، filter تختار، reduce تجمّع إلى قيمة واحدة. هذه 80% من عمل Code node.",
      "en": "map transforms each element, filter selects, reduce combines into one value. That's 80% of Code node work."
     },
     "ex": "const items = $input.all();\nconst paid  = items.filter(i => i.json.status === \"paid\");\nconst total = paid.reduce((s, i) => s + i.json.amount, 0);"
    },
    {
     "h": {
      "ar": "Aggregate وSplit Out وSummarize",
      "en": "Aggregate, Split Out and Summarize"
     },
     "p": {
      "ar": "Aggregate يجمّع items كثيرة في item واحد فيه array. Split Out عكسه: array داخل item تصبح items. Summarize مثل Pivot Table: Sum وCount وAverage مع Group By.",
      "en": "Aggregate gathers many items into one item holding an array. Split Out is the reverse: an array inside an item becomes items. Summarize is like a pivot table: Sum, Count and Average with Group By."
     },
     "ex": "5 items ← Aggregate ← 1 item { names: [...] }\n1 item { tags: [a,b,c] } ← Split Out ← 3 items"
    },
    {
     "h": {
      "ar": "التواريخ والتنظيف",
      "en": "Dates and cleaning"
     },
     "p": {
      "ar": "`$now` تاريخ Luxon: يمكنك الإضافة إليه وتنسيقه. ولتنظيف النصوص استخدم دوال مثل `trim()` و`toLowerCase()`، و`replace(/\\D/g, \"\")` التي تحذف كل ما ليس رقماً.",
      "en": "`$now` is a Luxon date: you can add to it and format it. To clean text use functions such as `trim()` and `toLowerCase()`, and `replace(/\\D/g, \"\")`, which removes everything that is not a digit."
     },
     "ex": "{{ $now.plus({ days: 3 }).toFormat(\"yyyy-MM-dd\") }}\n{{ $json.email.trim().toLowerCase() }}\n{{ $json.phone.replace(/\\D/g, \"\") }}"
    }
   ],
   "practice": [
    {
     "ar": "أحضر `/users` من JSONPlaceholder، وCode (All Items) يجمّعهم حسب `address.city` ويُرجع item لكل مدينة فيه العدد",
     "en": "Get `/users` from JSONPlaceholder, and have Code (All Items) group them by `address.city` and return one item per city with its count"
    },
    {
     "ar": "النتيجة نفسها بنود Summarize (Count, Group By) وقارن بين الطريقتين",
     "en": "Get the same result with the Summarize node (Count, Group By) and compare the two approaches"
    },
    {
     "ar": "Code يُرجع item فيه `tags: [\"a\",\"b\",\"c\"]` ← Split Out ← Aggregate مرة أخرى",
     "en": "Code returns an item with `tags: [\"a\",\"b\",\"c\"]` → Split Out → Aggregate again"
    },
    {
     "ar": "Edit Fields فيه 5 تواريخ: اليوم، بعد أسبوع، أول الشهر، آخر الشهر، وعدد الأيام حتى تاريخ معيّن",
     "en": "Edit Fields with 5 dates: today, a week from now, start of the month, end of the month, and days until a given date"
    },
    {
     "ar": "نظّف 6 أرقام هاتف مكتوبة بأشكال مختلفة (`+20`، شرطات، مسافات) إلى شكل موحد `01xxxxxxxxx`",
     "en": "Clean 6 phone numbers written in different ways (`+20`, dashes, spaces) into one format `01xxxxxxxxx`"
    },
    {
     "ar": "Code يرمي Error واضحاً إذا وُجد item دون email: `throw new Error(\"...\")`",
     "en": "Code throws a clear error if an item has no email: `throw new Error(\"...\")`"
    }
   ],
   "code": [
    {
     "u": {
      "ar": "Group by + ترتيب (Run Once for All Items)",
      "en": "Group by + sort (Run Once for All Items)"
     },
     "p": "const counts = {};\nfor (const item of $input.all()) {\n  const city = item.json.address?.city ?? \"unknown\";\n  counts[city] = (counts[city] || 0) + 1;\n}\nreturn Object.entries(counts)\n  .sort((a, b) => b[1] - a[1])\n  .map(([city, count]) => ({ json: { city, count } }));"
    },
    {
     "u": {
      "ar": "تنظيف Leads كامل",
      "en": "Full lead cleaning"
     },
     "p": "return $input.all().map(({ json }) => ({\n  json: {\n    name:  (json.name || \"\").trim().replace(/\\s+/g, \" \"),\n    email: (json.email || \"\").trim().toLowerCase(),\n    phone: String(json.phone || \"\").replace(/\\D/g, \"\").replace(/^20/, \"0\"),\n    valid: /^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/i.test(json.email || \"\")\n  }\n}));"
    },
    {
     "u": {
      "ar": "إجمالي وتقرير في item واحد",
      "en": "A total and a report in one item"
     },
     "p": "const items = $input.all();\nconst total = items.reduce((s, i) => s + Number(i.json.amount || 0), 0);\nconst top = [...items].sort((a, b) => b.json.amount - a.json.amount)[0];\nreturn [{ json: { count: items.length, total, topCustomer: top?.json.name } }];"
    },
    {
     "u": {
      "ar": "تواريخ Luxon مفيدة",
      "en": "Useful Luxon dates"
     },
     "p": "{{ $now.minus({ hours: 24 }).toISO() }}\n{{ $today.endOf(\"month\").toFormat(\"dd/MM/yyyy\") }}\n{{ $now.setZone(\"Africa/Cairo\").toFormat(\"cccc HH:mm\") }}\n{{ $json.created_at.toDateTime() < $now.minus({ days: 7 }) }}"
    }
   ],
   "words": [
    {
     "t": "Code node",
     "m": {
      "ar": "نود تكتب فيها JavaScript",
      "en": "A node where you write JavaScript"
     },
     "ex": "return $input.all().filter(i => i.json.ok);"
    },
    {
     "t": "Aggregate",
     "m": {
      "ar": "تجميع عدة items في item واحد",
      "en": "Combines several items into one"
     },
     "ex": "10 items → 1 item { names: [...] }"
    },
    {
     "t": "Split Out",
     "m": {
      "ar": "يفتح array إلى items منفصلة",
      "en": "Turns an array into separate items"
     },
     "ex": "Field to Split Out: tags"
    },
    {
     "t": "map / filter / reduce",
     "m": {
      "ar": "تحويل / تصفية / تجميع مصفوفة",
      "en": "Transform / filter / combine an array"
     },
     "ex": "arr.map(x => x * 2)"
    },
    {
     "t": "Luxon",
     "m": {
      "ar": "مكتبة التواريخ داخل n8n",
      "en": "The date library inside n8n"
     },
     "ex": "$now.plus({ days: 1 }).toFormat(\"dd/MM\")"
    },
    {
     "t": "regex",
     "m": {
      "ar": "التعبير النمطي — نمط للبحث في نص",
      "en": "A pattern for searching text"
     },
     "ex": "/01[0125]\\d{8}/"
    },
    {
     "t": "optional chaining",
     "m": {
      "ar": "قراءة آمنة: a?.b?.c",
      "en": "Safe access: a?.b?.c"
     },
     "ex": "$json.user?.address?.city"
    }
   ],
   "read": [
    {
     "t": "n8n Docs: Code node",
     "url": "https://docs.n8n.io/build/code-in-n8n/using-the-code-node",
     "what": {
      "ar": "أول الصفحة والوضعان فقط.",
      "en": "The introduction and the two modes only."
     }
    },
    {
     "t": "javascript.info: Array methods",
     "url": "https://javascript.info/array-methods",
     "what": {
      "ar": "map وfilter وreduce فقط.",
      "en": "map, filter and reduce only."
     }
    }
   ],
   "challenge": {
    "ar": "شيت فيه 20 طلباً ببيانات غير منظمة (أسماء بمسافات، إيميلات بحروف كبيرة، هواتف بأشكال مختلفة، مبالغ نصية). ابنِ: Get Rows ← Code للتنظيف ← IF (valid) ← Summarize (Sum حسب المدينة) ← رسالة تقرير. والصفوف الخاطئة تذهب إلى شيت `Rejected`.",
    "en": "A sheet with 20 messy orders (names with extra spaces, capitalized emails, phones in different formats, amounts as text). Build: Get Rows → Code to clean → IF (valid) → Summarize (Sum by city) → a report message. Invalid rows go to a `Rejected` sheet."
   },
   "quiz": [
    {
     "q": {
      "ar": "في وضع Run Once for All Items، ماذا يجب أن يُرجع الكود؟",
      "en": "In Run Once for All Items mode, what must the code return?"
     },
     "o": [
      {
       "ar": "نص",
       "en": "A string"
      },
      {
       "ar": "object واحد",
       "en": "A single object"
      },
      {
       "ar": "array من { json: {...} }",
       "en": "An array of { json: {...} }"
      },
      {
       "ar": "لا شيء",
       "en": "Nothing"
      }
     ],
     "a": 2,
     "why": {
      "ar": "n8n ينتظر قائمة items، وكل item داخله json.",
      "en": "n8n expects a list of items, each with json inside."
     }
    },
    {
     "q": {
      "ar": "تريد تحويل 10 items إلى item واحد فيه قائمة الأسماء. أيّ نود؟",
      "en": "You want to turn 10 items into one item holding the list of names. Which node?"
     },
     "o": [
      "Split Out",
      "Aggregate",
      "Merge",
      "Filter"
     ],
     "a": 1,
     "why": {
      "ar": "Aggregate يجمّع، وSplit Out يفعل العكس.",
      "en": "Aggregate gathers; Split Out does the opposite."
     }
    },
    {
     "q": {
      "ar": "ماذا تُرجع `[1,2,3].reduce((s, x) => s + x, 0)`؟",
      "en": "What does `[1,2,3].reduce((s, x) => s + x, 0)` return?"
     },
     "o": [
      "[1,2,3]",
      "6",
      "0",
      "123"
     ],
     "a": 1,
     "why": {
      "ar": "reduce تجمّع العناصر إلى قيمة واحدة، والقيمة الابتدائية هنا 0.",
      "en": "reduce combines the elements into one value, and the starting value here is 0."
     }
    }
   ]
  },
  {
   "title": {
    "ar": "التحكم والموثوقية: Loops وSub-workflows والأخطاء",
    "en": "Control and reliability: loops, sub-workflows and errors"
   },
   "goal": {
    "ar": "تبني Workflow لا يتعطل: يحترم حدود الـ APIs، وينقسم إلى أجزاء يُعاد استخدامها، ويبلّغك عندما يفشل شيء.",
    "en": "Build workflows that don't break: they respect API limits, split into reusable parts, and alert you when something fails."
   },
   "learn": [
    {
     "h": {
      "ar": "متى تحتاج Loop Over Items؟",
      "en": "When do you need Loop Over Items?"
     },
     "p": {
      "ar": "n8n يمر وحده على الـ items، فلا تحتاج الـ Loop الصريح إلا للدفعات (Batch) بسبب حدود الطلبات، أو عندما لا تدعم النود عدة items، أو عندما تحتاج Wait بين كل دفعة.",
      "en": "n8n loops over items on its own, so you only need an explicit loop for batches because of rate limits, when a node doesn't support many items, or when you need a Wait between batches."
     },
     "ex": {
      "ar": "Loop Over Items (Batch Size: 10)\n  └─ loop → HTTP Request → Wait 1s → (يعود إلى الـ Loop)\n  └─ done → تقرير نهائي",
      "en": "Loop Over Items (Batch Size: 10)\n  └─ loop → HTTP Request → Wait 1s → (back to the loop)\n  └─ done → final report"
     }
    },
    {
     "h": "Sub-workflows",
     "p": {
      "ar": "Workflow صغير يبدأ بـ Execute Workflow Trigger، وتستدعيه بنود Execute Workflow. مثل الدالة: تكتبه مرة وتستخدمه كثيراً، ومخرج آخر نود فيه هو الذي يعود.",
      "en": "A small workflow that starts with Execute Workflow Trigger and is called with the Execute Workflow node. Like a function: write it once, use it many times; the output of its last node is returned."
     },
     "ex": {
      "ar": "Main: … → Execute Workflow (\"Clean Phone\")\nSub:  Execute Workflow Trigger → Code → (آخر نود = الرد)",
      "en": "Main: … → Execute Workflow (\"Clean Phone\")\nSub:  Execute Workflow Trigger → Code → (last node = the response)"
     }
    },
    {
     "h": {
      "ar": "عندما يفشل شيء",
      "en": "When something fails"
     },
     "p": {
      "ar": "تحقق من البيانات أولاً، وإذا كانت خاطئة استخدم Stop and Error برسالة واضحة. وأنشئ Error Workflow يبدأ بـ Error Trigger واختره من Settings لكي يبلّغك. ومن Executions افتح التشغيلة الفاشلة واضغط Debug in editor لكي تصلح على البيانات نفسها. (Debug in editor في Community يحتاج تسجيلاً مجانياً.)",
      "en": "Check the data first and, if it is wrong, use Stop and Error with a clear message. Build an Error Workflow that starts with Error Trigger and select it in Settings so it alerts you. In Executions, open a failed run and click Debug in editor to fix it against the same data. (In the Community Edition, Debug in editor needs a free registration.)"
     },
     "ex": "{{ $json.workflow.name }}\n{{ $json.execution.error.message }}\n{{ $json.execution.url }}"
    }
   ],
   "practice": [
    {
     "ar": "Code يُخرج 25 item ← Loop Over Items (Batch 5) ← HTTP Request ← Wait ثانية ← وانظر مسار done",
     "en": "Code outputs 25 items → Loop Over Items (batch 5) → HTTP Request → Wait 1 second → watch the done path"
    },
    {
     "ar": "أنشئ Sub-workflow `Clean Phone` يستقبل `phone` ويعيده منظّفاً، واستدعه من Workflow آخر",
     "en": "Build a `Clean Phone` sub-workflow that receives `phone` and returns it cleaned, and call it from another workflow"
    },
    {
     "ar": "على HTTP Request برابط خاطئ: فعّل Retry On Fail (3 محاولات) وانظر الـ Execution",
     "en": "On an HTTP Request with a wrong URL: enable Retry On Fail (3 tries) and look at the execution"
    },
    {
     "ar": "غيّر On Error إلى Continue (using error output) ووجّه مسار الخطأ إلى شيت `Failures`",
     "en": "Change On Error to Continue (using error output) and send the error path to a `Failures` sheet"
    },
    {
     "ar": "أنشئ Workflow `Error Alert` بـ Error Trigger ← Telegram، واربطه من Settings بـ Workflow يفشل عمداً",
     "en": "Build an `Error Alert` workflow with Error Trigger → Telegram, and link it in the Settings of a workflow that fails on purpose"
    },
    {
     "ar": "IF للتحقق من الإيميل ← Stop and Error برسالة إنجليزية واضحة",
     "en": "IF to validate the email → Stop and Error with a clear English message"
    },
    {
     "ar": "افتح تشغيلة فاشلة واستخدم Debug in editor",
     "en": "Open a failed run and use Debug in editor"
    }
   ],
   "code": [
    {
     "u": {
      "ar": "رسالة Error Alert على Telegram",
      "en": "An Error Alert message on Telegram"
     },
     "p": "<b>⚠️ Workflow failed</b>\nName: {{ $json.workflow.name }}\nNode: {{ $json.execution.lastNodeExecuted }}\nError: {{ $json.execution.error.message }}\nLink: {{ $json.execution.url }}"
    },
    {
     "u": {
      "ar": "Validation في Code node",
      "en": "Validation in a Code node"
     },
     "p": "for (const item of $input.all()) {\n  const { email, name } = item.json;\n  if (!name?.trim()) throw new Error(`Missing name in row ${item.json.row_number}`);\n  if (!/^[^@\\s]+@[^@\\s]+\\.\\w+$/.test(email || \"\")) {\n    throw new Error(`Invalid email: ${email}`);\n  }\n}\nreturn $input.all();"
    },
    {
     "u": {
      "ar": "Retry يدوي بسيط في Code (لـ fetch خارجي)",
      "en": "A simple manual retry in Code (for an external fetch)"
     },
     "p": {
      "ar": "// غالباً يكفي Retry On Fail في إعدادات النود\nconst res = await this.helpers.httpRequest({\n  method: \"GET\",\n  url: \"https://jsonplaceholder.typicode.com/users/1\",\n  json: true\n});\nreturn [{ json: res }];",
      "en": "// Retry On Fail in the node settings is usually enough\nconst res = await this.helpers.httpRequest({\n  method: \"GET\",\n  url: \"https://jsonplaceholder.typicode.com/users/1\",\n  json: true\n});\nreturn [{ json: res }];"
     }
    },
    {
     "u": {
      "ar": "Sub-workflow: آخر نود هو الرد",
      "en": "Sub-workflow: the last node is the response"
     },
     "p": {
      "ar": "// في الـ Sub-workflow (Execute Workflow Trigger → Code):\nreturn $input.all().map(i => ({\n  json: { phone: String(i.json.phone).replace(/\\D/g, \"\") }\n}));\n\n// في الـ Main: {{ $json.phone }} بعد نود Execute Workflow",
      "en": "// In the sub-workflow (Execute Workflow Trigger → Code):\nreturn $input.all().map(i => ({\n  json: { phone: String(i.json.phone).replace(/\\D/g, \"\") }\n}));\n\n// In the main workflow: {{ $json.phone }} after the Execute Workflow node"
     }
    }
   ],
   "words": [
    {
     "t": "Loop Over Items",
     "m": {
      "ar": "المرور على الـ items على دفعات",
      "en": "Goes through items in batches"
     },
     "ex": "Batch Size: 10 → loop / done"
    },
    {
     "t": "Error Trigger",
     "m": {
      "ar": "يعمل عندما يفشل Workflow آخر",
      "en": "Fires when another workflow fails"
     },
     "ex": "{{ $json.execution.error.message }}"
    },
    {
     "t": "Retry On Fail",
     "m": {
      "ar": "إعادة المحاولة تلقائيًا",
      "en": "Retry automatically"
     },
     "ex": "Max Tries: 3 · Wait: 2000ms"
    },
    {
     "t": "sub-workflow",
     "m": {
      "ar": "Workflow يُستدعى من Workflow آخر مثل الدالة",
      "en": "A workflow called from another workflow, like a function"
     },
     "ex": {
      "ar": "Execute Workflow Trigger → … → رد",
      "en": "Execute Workflow Trigger → … → response"
     }
    },
    {
     "t": "rate limit",
     "m": {
      "ar": "حد أقصى لعدد الطلبات",
      "en": "A maximum number of requests"
     },
     "ex": "60 requests / minute"
    },
    {
     "t": "error output",
     "m": {
      "ar": "مسار منفصل للـ items التي فشلت",
      "en": "A separate path for items that failed"
     },
     "ex": "On Error: Continue (using error output)"
    },
    {
     "t": "validation",
     "m": {
      "ar": "التحقق من صحة البيانات قبل استخدامها",
      "en": "Checking data is valid before using it"
     },
     "ex": "{{ $json.email.isEmail() }}"
    }
   ],
   "read": [
    {
     "t": "n8n Docs: Error handling",
     "url": "https://docs.n8n.io/flow-logic/error-handling/",
     "what": {
      "ar": "الصفحة كلها.",
      "en": "The whole page."
     }
    },
    {
     "t": "n8n Docs: Sub-workflows",
     "url": "https://docs.n8n.io/flow-logic/subworkflows/",
     "what": {
      "ar": "Create a sub-workflow و Call a sub-workflow.",
      "en": "Create a sub-workflow and Call a sub-workflow."
     }
    }
   ],
   "challenge": {
    "ar": "خذ تحدي اليوم 4 واجعله جاهزاً للإنتاج: Retry على كل نود خارجية، ومسار خطأ للصفوف الخاطئة، وError Workflow على Telegram، وتنظيف الهاتف في Sub-workflow. ثم افصل الإنترنت دقيقة وانظر هل يصل التنبيه أم لا.",
    "en": "Take day 4's challenge and make it production-ready: Retry on every external node, an error path for bad rows, an Error Workflow on Telegram, and phone cleaning in a sub-workflow. Then disconnect the internet for a minute and see whether the alert arrives."
   },
   "quiz": [
    {
     "q": {
      "ar": "متى تحتاج Loop Over Items فعلاً؟",
      "en": "When do you really need Loop Over Items?"
     },
     "o": [
      {
       "ar": "دائماً مع أي items",
       "en": "Always, with any items"
      },
      {
       "ar": "عندما تحتاج دفعات أو Wait بين الطلبات بسبب حدود الـ API",
       "en": "When you need batches or a Wait between requests because of API limits"
      },
      {
       "ar": "لا يُحتاج إليه أبداً",
       "en": "Never"
      },
      {
       "ar": "مع IF فقط",
       "en": "Only with IF"
      }
     ],
     "a": 1,
     "why": {
      "ar": "n8n يكرر وحده. الـ Loop الصريح للدفعات والتحكم في السرعة.",
      "en": "n8n loops by itself. The explicit loop is for batching and controlling speed."
     }
    },
    {
     "q": {
      "ar": "متى يعمل Error Trigger؟",
      "en": "When does the Error Trigger fire?"
     },
     "o": [
      {
       "ar": "كل ساعة",
       "en": "Every hour"
      },
      {
       "ar": "عندما يفشل Workflow آخر مربوط به كـ Error Workflow",
       "en": "When another workflow that uses it as its Error Workflow fails"
      },
      {
       "ar": "عندما تضغط Execute",
       "en": "When you click Execute"
      },
      {
       "ar": "عندما يرد الـ API بـ 200",
       "en": "When the API returns 200"
      }
     ],
     "a": 1,
     "why": {
      "ar": "تربطه من Settings الخاصة بالـ Workflow الأصلي ← Error Workflow.",
      "en": "You link it from the original workflow's Settings → Error Workflow."
     }
    },
    {
     "q": {
      "ar": "تريد أن يكمل الـ Workflow حتى لو فشلت نود ويسجّل الخطأ. ماذا تفعل؟",
      "en": "You want the workflow to keep going even if a node fails, and log the error. What do you do?"
     },
     "o": [
      {
       "ar": "تحذف النود",
       "en": "Delete the node"
      },
      {
       "ar": "On Error: Continue (using error output) ووجّه مسار الخطأ",
       "en": "On Error: Continue (using error output) and route the error path"
      },
      {
       "ar": "تستخدم Wait",
       "en": "Use Wait"
      },
      {
       "ar": "تعطّل الـ Workflow",
       "en": "Deactivate the workflow"
      }
     ],
     "a": 1,
     "why": {
      "ar": "Continue using error output يعطيك مساراً منفصلاً للـ items التي فشلت.",
      "en": "Continue using error output gives you a separate path for the items that failed."
     }
    }
   ]
  },
  {
   "title": {
    "ar": "مراجعة الأسبوع والاختبار",
    "en": "Week review and test"
   },
   "goal": {
    "ar": "راجع الأيام الخمسة، وسلّم مشروع الأسبوع، وخذ الاختبار الأسبوعي. الأسبوع 2 يُفتح عندما تحصل على 70% أو أكثر.",
    "en": "Review the five days, hand in the weekly project, and take the weekly test. Week 2 opens when you score 70% or more."
   },
   "review": [
    {
     "ar": "راجع اليوم 1: عقل n8n: الـ Items وJSON والـ Expressions",
     "en": "Review day 1: The n8n mindset: items, JSON and expressions"
    },
    {
     "ar": "راجع اليوم 2: APIs وHTTP والمنطق: IF وSwitch وMerge",
     "en": "Review day 2: APIs, HTTP and logic: IF, Switch and Merge"
    },
    {
     "ar": "راجع اليوم 3: الربط بالخدمات: Sheets وTelegram وGmail والجدولة",
     "en": "Review day 3: Connecting services: Sheets, Telegram, Gmail and scheduling"
    },
    {
     "ar": "راجع اليوم 4: تحويل البيانات: Code node والتواريخ والدوال الجاهزة",
     "en": "Review day 4: Transforming data: the Code node, dates and built-in functions"
    },
    {
     "ar": "راجع اليوم 5: التحكم والموثوقية: Loops وSub-workflows والأخطاء",
     "en": "Review day 5: Control and reliability: loops, sub-workflows and errors"
    }
   ],
   "project": {
    "ar": "ابنِ Workflow واحداً يجمع الأسبوع كله: Webhook يستقبل طلباً، وHTTP Request يحضر بيانات من API، وIF يفرز النتائج، ويسجّل في Google Sheets، ويرسل ملخصاً على Telegram، وله Error Workflow. صدّره JSON واكتب README قصيراً يشرح ماذا يفعل وكيف تشغّله.",
    "en": "Build one workflow that combines the whole week: a Webhook receives a request, an HTTP Request gets data from an API, an IF sorts the results, it logs to Google Sheets, sends a summary on Telegram, and has an Error Workflow. Export it as JSON and write a short README that explains what it does and how to run it."
   },
   "test": [
    {
     "q": {
      "ar": "متى يعمل رابط الـ Webhook الذي فيه /webhook-test/؟",
      "en": "When does the webhook URL containing /webhook-test/ work?"
     },
     "o": [
      {
       "ar": "طوال الوقت",
       "en": "All the time"
      },
      {
       "ar": "بعد أن تضغط Execute، ولطلب واحد",
       "en": "After you click Execute, for one request"
      },
      {
       "ar": "عندما يُفعَّل الـ Workflow فقط",
       "en": "Only when the workflow is active"
      },
      {
       "ar": "لا يعمل على localhost",
       "en": "It doesn't work on localhost"
      }
     ],
     "a": 1,
     "why": {
      "ar": "Test URL للتجربة: ينتظر طلباً واحداً بعد Execute. الـ Production URL هو الذي يعمل مع التفعيل.",
      "en": "The Test URL is for testing: it waits for one request after Execute. The Production URL is the one that works when the workflow is active."
     }
    },
    {
     "q": {
      "ar": "ما فائدة Pin Data؟",
      "en": "What is Pin Data for?"
     },
     "o": [
      {
       "ar": "تحذف البيانات",
       "en": "It deletes the data"
      },
      {
       "ar": "تثبّت Output نود لكي تكمل البناء دون أن تعيد تشغيلها",
       "en": "It freezes a node's output so you can keep building without re-running it"
      },
      {
       "ar": "تشفّر البيانات",
       "en": "It encrypts the data"
      },
      {
       "ar": "تسرّع الـ Production",
       "en": "It speeds up production"
      }
     ],
     "a": 1,
     "why": {
      "ar": "تثبّت البيانات وقت البناء والتجربة فقط، ولا تؤثر على التشغيل الفعلي.",
      "en": "It freezes data only while building and testing, and doesn't affect live runs."
     }
    },
    {
     "q": {
      "ar": "أين المكان الصحيح للـ API Key؟",
      "en": "Where is the right place for an API key?"
     },
     "o": [
      {
       "ar": "داخل الـ URL",
       "en": "Inside the URL"
      },
      {
       "ar": "في Credential (مثل Header Auth)",
       "en": "In a credential (such as Header Auth)"
      },
      {
       "ar": "في Sticky Note",
       "en": "In a Sticky Note"
      },
      {
       "ar": "في اسم النود",
       "en": "In the node name"
      }
     ],
     "a": 1,
     "why": {
      "ar": "الـ Credentials تُخزَّن مشفّرة ولا تظهر عندما تصدّر الـ Workflow.",
      "en": "Credentials are stored encrypted and aren't included when you export the workflow."
     }
    },
    {
     "q": {
      "ar": "ما معنى 429 Too Many Requests؟",
      "en": "What does 429 Too Many Requests mean?"
     },
     "o": [
      {
       "ar": "الطلب خاطئ",
       "en": "The request is wrong"
      },
      {
       "ar": "تجاوزت حد الطلبات المسموح",
       "en": "You exceeded the allowed request limit"
      },
      {
       "ar": "البيانات كبيرة",
       "en": "The data is too big"
      },
      {
       "ar": "يجب أن تسجّل الدخول",
       "en": "You need to log in"
      }
     ],
     "a": 1,
     "why": {
      "ar": "Rate limit. الحل: دفعات صغيرة + Wait، أو Retry On Fail.",
      "en": "Rate limit. The fix: small batches + Wait, or Retry On Fail."
     }
    },
    {
     "q": {
      "ar": "من أين تحصل على Chat ID الخاص بتيليجرام؟",
      "en": "Where do you get a Telegram Chat ID?"
     },
     "o": [
      {
       "ar": "من @BotFather",
       "en": "From @BotFather"
      },
      {
       "ar": "من `message.chat.id` عندما ترسل رسالة للبوت وتقرؤها بالـ Trigger",
       "en": "From `message.chat.id` when you message the bot and read it with the trigger"
      },
      {
       "ar": "من إعدادات الهاتف",
       "en": "From your phone settings"
      },
      {
       "ar": "من الـ Token",
       "en": "From the token"
      }
     ],
     "a": 1,
     "why": {
      "ar": "الـ Token يعرّف البوت، والـ Chat ID يعرّف المحادثة، وتجده في الرسالة القادمة.",
      "en": "The token identifies the bot, the Chat ID identifies the conversation, and you find it in the incoming message."
     }
    },
    {
     "q": {
      "ar": "الوقت في الرسائل يظهر متأخراً ساعتين أو 3. ما الحل؟",
      "en": "The time in your messages is 2 or 3 hours off. The fix?"
     },
     "o": [
      {
       "ar": "تغيّر الساعة في الجهاز",
       "en": "Change your computer's clock"
      },
      {
       "ar": "تضبط Timezone في Workflow Settings أو تستخدم setZone",
       "en": "Set the timezone in Workflow Settings or use setZone"
      },
      {
       "ar": "تستخدم Wait",
       "en": "Use Wait"
      },
      {
       "ar": "لا تفعل شيئاً",
       "en": "Do nothing"
      }
     ],
     "a": 1,
     "why": {
      "ar": "قد يكون n8n يعمل بـ UTC. اضبط Timezone أو استخدم `$now.setZone(\"Africa/Cairo\")`.",
      "en": "n8n may be running in UTC. Set the timezone or use `$now.setZone(\"Africa/Cairo\")`."
     }
    },
    {
     "q": {
      "ar": "كيف تحصل على تاريخ ما بعد 3 أيام؟",
      "en": "How do you get the date 3 days from now?"
     },
     "o": [
      "{{ $now + 3 }}",
      "{{ $now.plus({ days: 3 }) }}",
      "{{ $now.days(3) }}",
      "{{ Date(3) }}"
     ],
     "a": 1,
     "why": {
      "ar": "$now كائن Luxon DateTime، وplus تأخذ object فيه الوحدة.",
      "en": "$now is a Luxon DateTime, and plus takes an object with the unit."
     }
    },
    {
     "q": {
      "ar": "ماذا تُرجع `\"+20 100-123\".replace(/\\D/g, \"\")`؟",
      "en": "What does `\"+20 100-123\".replace(/\\D/g, \"\")` return?"
     },
     "o": [
      "\"+20 100-123\"",
      "\"20100123\"",
      "\"100123\"",
      {
       "ar": "خطأ",
       "en": "An error"
      }
     ],
     "a": 1,
     "why": {
      "ar": "\\D = كل ما ليس رقماً، وg = كل التطابقات، فتُحذف كلها.",
      "en": "\\D = anything that isn't a digit, and g = every match, so they're all removed."
     }
    },
    {
     "q": {
      "ar": "ماذا يُرجع الـ Sub-workflow إلى الـ Workflow الرئيسي؟",
      "en": "What does a sub-workflow return to the main workflow?"
     },
     "o": [
      {
       "ar": "لا شيء",
       "en": "Nothing"
      },
      {
       "ar": "Output آخر نود نُفِّذت فيه",
       "en": "The output of the last node that ran in it"
      },
      {
       "ar": "أول نود فقط",
       "en": "Only the first node"
      },
      {
       "ar": "رسالة Telegram",
       "en": "A Telegram message"
      }
     ],
     "a": 1,
     "why": {
      "ar": "Output آخر نود في الـ Sub-workflow يصبح Output نود Execute Workflow.",
      "en": "The output of the last node in the sub-workflow becomes the output of the Execute Workflow node."
     }
    },
    {
     "q": {
      "ar": "ماذا يفعل Debug in editor؟",
      "en": "What does Debug in editor do?"
     },
     "o": [
      {
       "ar": "يحذف التشغيلة",
       "en": "Deletes the run"
      },
      {
       "ar": "يحمّل بيانات تشغيلة قديمة في الـ Editor لكي تصلح عليها",
       "en": "Loads an old run's data into the editor so you can fix things against it"
      },
      {
       "ar": "يفعّل الـ Workflow",
       "en": "Activates the workflow"
      },
      {
       "ar": "يرسل تقريراً",
       "en": "Sends a report"
      }
     ],
     "a": 1,
     "why": {
      "ar": "يحضر بيانات التشغيلة الفاشلة (كأنها Pinned) لكي تجرّب الحل على البيانات نفسها.",
      "en": "It brings in the failed run's data (as if pinned) so you can test the fix on the same data."
     }
    }
   ]
  }
 ]
};
