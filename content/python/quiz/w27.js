const B = (ar, en) => ({ ar, en });
const P = (code) => B('ماذا يطبع هذا الكود؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: ['CPU-bound', 'memory-bound', 'GIL-bound'],
    d1q1: ['threads', 'asyncio', 'generators'],
    d1q2: [
      B('يحسب طوال الوقت', 'it computes all the time'),
      B('الـ GIL متوقف طوال الوقت', 'the GIL blocks it throughout'),
      B('تحتاج processes أكثر', 'it needs more processes')
    ],
    d2q0: [
      B('الرقم صحيح دائماً بسبب الـ GIL', 'is always right thanks to the GIL'),
      B('أبطأ لكنه صحيح', 'is slower but correct'),
      B('يرمي RuntimeError', 'raises RuntimeError')
    ],
    d2q1: [
      B('بترتيب الـ submit نفسه', 'in the order of submission'),
      B('كلها مرة واحدة في النهاية', 'all together at the end'),
      B('مرتّبة حسب القيمة', 'sorted by value')
    ],
    d2q2: [
      B('ضع lock حول كل سطر', 'put a lock around every line'),
      B('زِد عدد الـ threads', 'add more threads'),
      B('استخدم list عادية لكل الـ threads', 'give all threads one plain list')
    ],
    d3q0: [
      B('تستخدم ذاكرة أقل', 'they use less memory'),
      B('كلها تشترك في GIL واحد أسرع', 'they all share one faster GIL'),
      B('تحوّل الكود إلى C', 'they compile the code into C')
    ],
    d3q1: ['if __name__ == "run"', 'global main', 'asyncio.run()'],
    d3q2: [
      B('أسرع دائماً', 'are always faster'),
      B('ترمي PicklingError', 'raise PicklingError'),
      B('تعمل واحدة بعد الأخرى', 'run strictly one after another')
    ],
    d4q0: [
      B('مهلة 10 ثوانٍ لكل مهمة', 'a 10-second timeout per task'),
      B('10 إعادات إذا فشلت', '10 retries on failure'),
      B('10 مهام جديدة كل ثانية', 'starts 10 new tasks every second')
    ],
    d4q1: [
      B('يتوقف عند أول خطأ ويرميه', 'it stops and raises the first error'),
      B('تُحذف الأخطاء من النتائج', 'errors are dropped from the results'),
      B('تُعاد المهمة الفاشلة', 'failed tasks are retried')
    ],
    d4q2: [
      B('ابتلعه وأكمل', 'swallow it and go on'),
      B('حوّله إلى ValueError', 'turn it into ValueError'),
      B('ابدأ المهمة من البداية', 'restart the task')
    ],
    d5q0: [
      B('حتى يمتلئ الطابور', 'until the queue is full'),
      B('حتى تنتهي أول مهمة', 'until the first task is done'),
      B('حتى يُنفَّذ cancel على الـ workers', 'until the workers are cancelled')
    ],
    d5q1: ['deadlock', 'parallelism', 'cancellation'],
    d5q2: [
      B('مهمة لكل عنصر مرة واحدة', 'one task per item, all at once'),
      B('process لكل عنصر', 'one process per item'),
      B('loop عادي دائماً', 'always a plain loop')
    ],
    t0: ['multiprocessing', B('for loop عادية واحدة', 'one plain for loop'), B('processor أقوى', 'a faster CPU')],
    t1: [
      B('الانتظار على الشبكة بالتوازي', 'waiting on the network in parallel'),
      B('أن تتشارك threads المتغيرات', 'threads from sharing variables'),
      B('أن تعمل processes على cores مختلفة', 'processes from using separate cores')
    ],
    t2: [
      B('يحسب طوال الوقت', 'it is computing all the time'),
      B('نفدت الذاكرة', 'it ran out of memory'),
      B('القياس خاطئ بالتأكيد', 'the measurement must be wrong')
    ],
    t3: [
      B('threads أكثر', 'adding more threads'),
      B('sleep قبل كل تعديل', 'a sleep before each change'),
      B('متغير global واحد', 'one global variable')
    ],
    t4: [
      B('تحتاج منك إلى Lock دائماً', 'needs your own Lock'),
      B('ممنوع مشاركتها بين threads', 'must not be shared'),
      B('تعمل بين processes فقط', 'works only between processes')
    ],
    t5: [B('صلاحيات admin', 'admin rights'), B('pool global', 'a global pool'), B('asyncio loop يعمل', 'an asyncio loop')],
    t6: [
      B('الـ GIL', 'the GIL'),
      B('سرعة الإنترنت', 'the network speed'),
      B('الـ type hints في الدالة', 'type hints on the function')
    ],
    t7: ['time.sleep', 'asyncio.gather', 'asyncio.Queue.join'],
    t8: [
      B('يعيد تشغيلها مرة أخرى', 'restarts it'),
      B('يتركها تكمل في الخلفية', 'leaves it running in the background'),
      B('يُرجع None دون خطأ', 'returns None with no error')
    ],
    t9: [
      B('يكمل الباقي بشكل عادي', 'lets the others finish'),
      B('يعيد الفاشلة', 'retries the failed one'),
      B('يتجاهل الخطأ', 'silently ignores the error')
    ],
    t10: [
      B('طابور بلا حد', 'an unlimited queue'),
      B('workers بعدد العناصر', 'one worker per item'),
      B('تحذف العناصر الزائدة من الطابور', 'drop extra items from the queue')
    ],
    t11: [
      B('قبل أن تأخذ العنصر', 'before taking each item'),
      B('مرة واحدة في نهاية البرنامج', 'once at the end of the program'),
      B('من الـ producer بعد كل put', 'by the producer after each put')
    ]
  },
  test: [
    {
      q: P('from concurrent.futures import ThreadPoolExecutor\nimport time\n\ndef work(n):\n    time.sleep(n / 10)\n    return n\n\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    print(list(pool.map(work, [3, 1, 2])))'),
      o: ['[3, 1, 2]', '[1, 2, 3]', '[2, 1, 3]', '[3, 2, 1]'], a: 0,
      why: B('pool.map يُرجع النتائج بترتيب المدخلات مهما كان من انتهى أولاً.', 'pool.map returns results in the order of the inputs, no matter which finished first.')
    },
    {
      q: P('from concurrent.futures import ThreadPoolExecutor, as_completed\nimport time\n\ndef work(name, delay):\n    time.sleep(delay)\n    return name\n\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    jobs = [pool.submit(work, "a", 0.9), pool.submit(work, "b", 0.1), pool.submit(work, "c", 0.5)]\n    print([f.result() for f in as_completed(jobs)])'),
      o: ["['a', 'b', 'c']", "['b', 'c', 'a']", "['a', 'c', 'b']", "['c', 'b', 'a']"], a: 1,
      why: B('as_completed يعطي كل نتيجة حالما تنتهي: الأقصر انتظاراً أولاً.', 'as_completed gives each result as soon as it is ready: the shortest wait first.')
    },
    {
      q: P('import asyncio\n\nlog = []\n\nasync def job(name, delay):\n    await asyncio.sleep(delay)\n    log.append(name)\n    return name\n\nasync def main():\n    result = await asyncio.gather(job("a", 0.3), job("b", 0.05))\n    print(result, log)\n\nasyncio.run(main())'),
      o: ["['b', 'a'] ['b', 'a']", "['a', 'b'] ['a', 'b']", "['a', 'b'] ['b', 'a']", "['b', 'a'] ['a', 'b']"], a: 2,
      why: B('b ينتهي أولاً فيدخل log أولاً، لكن gather يرتّب النتائج كما أُرسلت.', 'b finishes first so it is logged first, but gather keeps results in the order you passed them.')
    },
    {
      q: P('import asyncio\n\nasync def hello():\n    return 1\n\nasync def main():\n    x = hello()\n    print(type(x).__name__)\n    x.close()\n\nasyncio.run(main())'),
      o: ['int', 'Task', 'Future', 'coroutine'], a: 3,
      why: B('نداء دالة async دون await يُرجع coroutine، ولا يشغّل جسمها.', 'Calling an async function without await returns a coroutine and does not run its body.')
    },
    {
      q: F('ما الذي يُكتب مكان ____ لكي يصبح أقصى عدد يعمل معاً 2 ويُطبع 2؟', 'What fills ____ so at most 2 calls run at once and it prints 2?', 'import asyncio\n\nrunning = peak = 0\n\nasync def call(sem):\n    global running, peak\n    ____ sem:\n        running += 1\n        peak = max(peak, running)\n        await asyncio.sleep(0.01)\n        running -= 1\n\nasync def main():\n    sem = asyncio.Semaphore(2)\n    await asyncio.gather(*(call(sem) for _ in range(6)))\n    print(peak)\n\nasyncio.run(main())'),
      o: ['async with', 'with', 'await', 'async for'], a: 0,
      why: B('asyncio.Semaphore يُستخدم بـ async with، ويُفرغ المكان تلقائياً عندما ينتهي البلوك.', 'asyncio.Semaphore is used with async with, which releases the slot when the block ends.')
    },
    {
      q: P('import asyncio\n\nasync def main():\n    try:\n        await asyncio.wait_for(asyncio.sleep(1), timeout=0.05)\n        print("done")\n    except TimeoutError:\n        print("late")\n\nasyncio.run(main())'),
      o: ['done', 'late', 'CancelledError', 'done late'], a: 1,
      why: B('wait_for يلغي المهمة المتأخرة ويرمي TimeoutError (من 3.11).', 'wait_for cancels the slow task and raises TimeoutError (Python 3.11+).')
    },
    {
      q: P('import asyncio\n\nlog = []\n\nasync def worker():\n    try:\n        await asyncio.sleep(1)\n    finally:\n        log.append("clean")\n\nasync def main():\n    t = asyncio.create_task(worker())\n    await asyncio.sleep(0.01)\n    t.cancel()\n    try:\n        await t\n    except asyncio.CancelledError:\n        log.append("cancelled")\n    print(log)\n\nasyncio.run(main())'),
      o: ["['cancelled', 'clean']", "['cancelled']", "['clean', 'cancelled']", "['clean']"], a: 2,
      why: B('CancelledError يظهر داخل المهمة، فتُنفَّذ finally أولاً ثم تلتقطه main.', 'CancelledError is raised inside the task, so finally runs first and then main catches it.')
    },
    {
      q: P('import asyncio\n\nasync def f(i):\n    if i == 1:\n        raise ValueError("bad")\n    return i\n\nasync def main():\n    r = await asyncio.gather(f(0), f(1), f(2), return_exceptions=True)\n    print([type(x).__name__ for x in r])\n\nasyncio.run(main())'),
      o: ["['int', 'int']", "['int', 'ValueError']", "['ValueError', 'int', 'int']", "['int', 'ValueError', 'int']"], a: 3,
      why: B('مع return_exceptions=True يبقى الخطأ في مكانه في القائمة كقيمة.', 'With return_exceptions=True the error sits in its own position in the list as a value.')
    },
    {
      q: F('أكمل لكي تنتهي q.join() ويُطبع [0, 1, 2]', 'Complete the line so q.join() finishes and [0, 1, 2] is printed', 'import asyncio\n\nasync def consumer(q, done):\n    while True:\n        item = await q.get()\n        done.append(item)\n        q.____()\n\nasync def main():\n    q, done = asyncio.Queue(), []\n    for i in range(3):\n        q.put_nowait(i)\n    w = asyncio.create_task(consumer(q, done))\n    await asyncio.wait_for(q.join(), 1)\n    w.cancel()\n    print(done)\n\nasyncio.run(main())'),
      o: ['task_done', 'join', 'get_nowait', 'empty'], a: 0,
      why: B('كل task_done تُنقص عدد المهام المفتوحة، و join تنتهي عندما يصل إلى صفر.', 'Each task_done lowers the count of unfinished items, and join returns when it reaches zero.')
    },
    {
      q: P('import threading\n\nlock = threading.Lock()\nwith lock:\n    inside = lock.locked()\nprint(inside, lock.locked())'),
      o: ['True True', 'True False', 'False False', 'False True'], a: 1,
      why: B('with تقفل القفل عند الدخول وتفتحه تلقائياً عند الخروج.', 'with acquires the lock on entry and releases it automatically on exit.')
    },
    {
      q: B('على CPython العادي (بالـ GIL): 4 threads كل منها ينفّذ loop حسابية بـ Python. ماذا تتوقع مقارنةً بتشغيلها متتالية؟', 'On standard CPython (with the GIL), 4 threads each run a pure-Python calculation loop. Compared with running them one after another, what do you expect?'),
      o: [
        B('أسرع بنحو 4 مرات على 4 cores', 'about 4 times faster on 4 cores'),
        B('أسرع بنحو مرتين على 4 cores', 'about twice as fast on 4 cores'),
        B('لا يوجد أي تسريع تقريباً', 'almost no speed-up at all'),
        B('سترمي Python خطأ RuntimeError', 'Python raises a RuntimeError')
      ], a: 2,
      why: B('الـ GIL يجعل thread واحداً فقط ينفّذ كود Python في المرة؛ للحساب استخدم processes.', 'The GIL lets only one thread run Python code at a time; use processes for computation.')
    },
    {
      q: B('سكريبت يجلب 200 طلب من API بمكتبة عادية (غير async)، والخدمة تسمح بـ 5 طلبات معاً. ماذا تفعل؟', 'A script fetches 200 items from an API with a normal (not async) library, and the service allows 5 requests at once. What do you use?'),
      o: [
        'ThreadPoolExecutor(max_workers=200)',
        'ProcessPoolExecutor(max_workers=200)',
        B('200 thread وكل واحد ينفّذ sleep(5)', '200 threads that each sleep(5) first'),
        'ThreadPoolExecutor(max_workers=5)'
      ], a: 3,
      why: B('العمل I/O-bound فالـ threads مناسبة، و max_workers=5 يحترم حد الخدمة.', 'The work is I/O-bound so threads fit, and max_workers=5 respects the service limit.')
    }
  ]
};
