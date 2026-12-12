const B = (ar, en) => ({ ar, en });
const P = (code) => B('الكود ده بيطبع إيه؟\n' + code, 'What does this code print?\n' + code);
const F = (ar, en, code) => B(ar + '\n' + code, en + '\n' + code);

module.exports = {
  options: {
    d1q0: ['CPU-bound', 'memory-bound', 'GIL-bound'],
    d1q1: ['threads', 'asyncio', 'generators'],
    d1q2: [
      B('بيحسب طول الوقت', 'it computes all the time'),
      B('الـ GIL واقف طول الوقت', 'the GIL blocks it throughout'),
      B('محتاج processes أكتر', 'it needs more processes')
    ],
    d2q0: [
      B('دايمًا الرقم صح بسبب الـ GIL', 'is always right thanks to the GIL'),
      B('أبطأ بس صح', 'is slower but correct'),
      B('بيرمي RuntimeError', 'raises RuntimeError')
    ],
    d2q1: [
      B('بنفس ترتيب الـ submit', 'in the order of submission'),
      B('كلهم مرة واحدة في الآخر', 'all together at the end'),
      B('مرتّبين حسب القيمة', 'sorted by value')
    ],
    d2q2: [
      B('حط lock حوالين كل سطر', 'put a lock around every line'),
      B('زوّد عدد الـ threads', 'add more threads'),
      B('استخدم list عادية لكل الـ threads', 'give all threads one plain list')
    ],
    d3q0: [
      B('بتستخدم ذاكرة أقل', 'they use less memory'),
      B('كلهم بيشاركوا GIL واحد أسرع', 'they all share one faster GIL'),
      B('بتحوّل الكود لـ C', 'they compile the code into C')
    ],
    d3q1: ['if __name__ == "run"', 'global main', 'asyncio.run()'],
    d3q2: [
      B('دايمًا أسرع', 'are always faster'),
      B('بترمي PicklingError', 'raise PicklingError'),
      B('بتشتغل واحدة ورا التانية', 'run strictly one after another')
    ],
    d4q0: [
      B('مهلة 10 ثواني لكل مهمة', 'a 10-second timeout per task'),
      B('10 إعادات لو فشلت', '10 retries on failure'),
      B('10 مهام جديدة كل ثانية', 'starts 10 new tasks every second')
    ],
    d4q1: [
      B('بيوقف عند أول خطأ ويرميه', 'it stops and raises the first error'),
      B('الأخطاء بتتشال من النتايج', 'errors are dropped from the results'),
      B('المهمة الفاشلة بتتعاد', 'failed tasks are retried')
    ],
    d4q2: [
      B('ابلعه وكمّل', 'swallow it and go on'),
      B('حوّله لـ ValueError', 'turn it into ValueError'),
      B('ابدأ المهمة من الأول', 'restart the task')
    ],
    d5q0: [
      B('لحد ما الطابور يتملي', 'until the queue is full'),
      B('لحد ما أول مهمة تخلص', 'until the first task is done'),
      B('لحد ما الـ workers يتعملهم cancel', 'until the workers are cancelled')
    ],
    d5q1: ['deadlock', 'parallelism', 'cancellation'],
    d5q2: [
      B('مهمة لكل عنصر مرة واحدة', 'one task per item, all at once'),
      B('process لكل عنصر', 'one process per item'),
      B('loop عادي دايمًا', 'always a plain loop')
    ],
    t0: ['multiprocessing', B('for loop عادي واحد', 'one plain for loop'), B('processor أقوى', 'a faster CPU')],
    t1: [
      B('الانتظار على الشبكة بالتوازي', 'waiting on the network in parallel'),
      B('إن threads تشارك متغيرات', 'threads from sharing variables'),
      B('processes تشتغل على cores مختلفة', 'processes from using separate cores')
    ],
    t2: [
      B('بيحسب طول الوقت', 'it is computing all the time'),
      B('الذاكرة خلصت', 'it ran out of memory'),
      B('القياس غلط أكيد', 'the measurement must be wrong')
    ],
    t3: [
      B('threads أكتر', 'adding more threads'),
      B('sleep قبل كل تعديل', 'a sleep before each change'),
      B('متغير global واحد', 'one global variable')
    ],
    t4: [
      B('محتاجة Lock منك دايمًا', 'needs your own Lock'),
      B('ممنوع تشاركها بين threads', 'must not be shared'),
      B('بتشتغل بين processes بس', 'works only between processes')
    ],
    t5: [B('صلاحيات admin', 'admin rights'), B('pool global', 'a global pool'), B('asyncio loop شغّال', 'an asyncio loop')],
    t6: [
      B('الـ GIL', 'the GIL'),
      B('سرعة النت', 'the network speed'),
      B('الـ type hints في الدالة', 'type hints on the function')
    ],
    t7: ['time.sleep', 'asyncio.gather', 'asyncio.Queue.join'],
    t8: [
      B('يعيد تشغيلها تاني', 'restarts it'),
      B('يسيبها تكمّل في الخلفية', 'leaves it running in the background'),
      B('يرجّع None من غير خطأ', 'returns None with no error')
    ],
    t9: [
      B('بيكمّل الباقي عادي', 'lets the others finish'),
      B('بيعيد الفاشلة', 'retries the failed one'),
      B('بيتجاهل الخطأ', 'silently ignores the error')
    ],
    t10: [
      B('طابور من غير حد', 'an unlimited queue'),
      B('workers بعدد العناصر', 'one worker per item'),
      B('تمسح العناصر الزيادة من الطابور', 'drop extra items from the queue')
    ],
    t11: [
      B('قبل ما تاخد العنصر', 'before taking each item'),
      B('مرة واحدة في آخر البرنامج', 'once at the end of the program'),
      B('من الـ producer بعد كل put', 'by the producer after each put')
    ]
  },
  test: [
    {
      q: P('from concurrent.futures import ThreadPoolExecutor\nimport time\n\ndef work(n):\n    time.sleep(n / 10)\n    return n\n\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    print(list(pool.map(work, [3, 1, 2])))'),
      o: ['[3, 1, 2]', '[1, 2, 3]', '[2, 1, 3]', '[3, 2, 1]'], a: 0,
      why: B('pool.map بيرجّع النتايج بترتيب المدخلات مهما كان مين خلص الأول.', 'pool.map returns results in the order of the inputs, no matter which finished first.')
    },
    {
      q: P('from concurrent.futures import ThreadPoolExecutor, as_completed\nimport time\n\ndef work(name, delay):\n    time.sleep(delay)\n    return name\n\nwith ThreadPoolExecutor(max_workers=3) as pool:\n    jobs = [pool.submit(work, "a", 0.9), pool.submit(work, "b", 0.1), pool.submit(work, "c", 0.5)]\n    print([f.result() for f in as_completed(jobs)])'),
      o: ["['a', 'b', 'c']", "['b', 'c', 'a']", "['a', 'c', 'b']", "['c', 'b', 'a']"], a: 1,
      why: B('as_completed بيدّي كل نتيجة أول ما تخلص: الأقصر انتظارًا الأول.', 'as_completed gives each result as soon as it is ready: the shortest wait first.')
    },
    {
      q: P('import asyncio\n\nlog = []\n\nasync def job(name, delay):\n    await asyncio.sleep(delay)\n    log.append(name)\n    return name\n\nasync def main():\n    result = await asyncio.gather(job("a", 0.3), job("b", 0.05))\n    print(result, log)\n\nasyncio.run(main())'),
      o: ["['b', 'a'] ['b', 'a']", "['a', 'b'] ['a', 'b']", "['a', 'b'] ['b', 'a']", "['b', 'a'] ['a', 'b']"], a: 2,
      why: B('b بيخلص الأول فيدخل log الأول، لكن gather بيرتّب النتايج زي ما اتبعتت.', 'b finishes first so it is logged first, but gather keeps results in the order you passed them.')
    },
    {
      q: P('import asyncio\n\nasync def hello():\n    return 1\n\nasync def main():\n    x = hello()\n    print(type(x).__name__)\n    x.close()\n\nasyncio.run(main())'),
      o: ['int', 'Task', 'Future', 'coroutine'], a: 3,
      why: B('نداء دالة async من غير await بيرجّع coroutine، ومش بيشغّل جسمها.', 'Calling an async function without await returns a coroutine and does not run its body.')
    },
    {
      q: F('إيه اللي يتكتب مكان ____ عشان أقصى عدد شغّال مع بعض يبقى 2 ويتطبع 2؟', 'What fills ____ so at most 2 calls run at once and it prints 2?', 'import asyncio\n\nrunning = peak = 0\n\nasync def call(sem):\n    global running, peak\n    ____ sem:\n        running += 1\n        peak = max(peak, running)\n        await asyncio.sleep(0.01)\n        running -= 1\n\nasync def main():\n    sem = asyncio.Semaphore(2)\n    await asyncio.gather(*(call(sem) for _ in range(6)))\n    print(peak)\n\nasyncio.run(main())'),
      o: ['async with', 'with', 'await', 'async for'], a: 0,
      why: B('asyncio.Semaphore بيتستخدم بـ async with، وبيسيب مكان تلقائيًا لما البلوك يخلص.', 'asyncio.Semaphore is used with async with, which releases the slot when the block ends.')
    },
    {
      q: P('import asyncio\n\nasync def main():\n    try:\n        await asyncio.wait_for(asyncio.sleep(1), timeout=0.05)\n        print("done")\n    except TimeoutError:\n        print("late")\n\nasyncio.run(main())'),
      o: ['done', 'late', 'CancelledError', 'done late'], a: 1,
      why: B('wait_for بيلغي المهمة المتأخرة ويرمي TimeoutError (من 3.11).', 'wait_for cancels the slow task and raises TimeoutError (Python 3.11+).')
    },
    {
      q: P('import asyncio\n\nlog = []\n\nasync def worker():\n    try:\n        await asyncio.sleep(1)\n    finally:\n        log.append("clean")\n\nasync def main():\n    t = asyncio.create_task(worker())\n    await asyncio.sleep(0.01)\n    t.cancel()\n    try:\n        await t\n    except asyncio.CancelledError:\n        log.append("cancelled")\n    print(log)\n\nasyncio.run(main())'),
      o: ["['cancelled', 'clean']", "['cancelled']", "['clean', 'cancelled']", "['clean']"], a: 2,
      why: B('CancelledError بيطلع جوه المهمة، فـ finally بتتنفّذ الأول وبعدين main بتمسكه.', 'CancelledError is raised inside the task, so finally runs first and then main catches it.')
    },
    {
      q: P('import asyncio\n\nasync def f(i):\n    if i == 1:\n        raise ValueError("bad")\n    return i\n\nasync def main():\n    r = await asyncio.gather(f(0), f(1), f(2), return_exceptions=True)\n    print([type(x).__name__ for x in r])\n\nasyncio.run(main())'),
      o: ["['int', 'int']", "['int', 'ValueError']", "['ValueError', 'int', 'int']", "['int', 'ValueError', 'int']"], a: 3,
      why: B('مع return_exceptions=True الخطأ بيقعد في مكانه في الليستة كقيمة.', 'With return_exceptions=True the error sits in its own position in the list as a value.')
    },
    {
      q: F('اكمل عشان q.join() تخلص ويتطبع [0, 1, 2]', 'Complete the line so q.join() finishes and [0, 1, 2] is printed', 'import asyncio\n\nasync def consumer(q, done):\n    while True:\n        item = await q.get()\n        done.append(item)\n        q.____()\n\nasync def main():\n    q, done = asyncio.Queue(), []\n    for i in range(3):\n        q.put_nowait(i)\n    w = asyncio.create_task(consumer(q, done))\n    await asyncio.wait_for(q.join(), 1)\n    w.cancel()\n    print(done)\n\nasyncio.run(main())'),
      o: ['task_done', 'join', 'get_nowait', 'empty'], a: 0,
      why: B('كل task_done بتنقّص عدد المهام المفتوحة، و join بتخلص لما يوصل صفر.', 'Each task_done lowers the count of unfinished items, and join returns when it reaches zero.')
    },
    {
      q: P('import threading\n\nlock = threading.Lock()\nwith lock:\n    inside = lock.locked()\nprint(inside, lock.locked())'),
      o: ['True True', 'True False', 'False False', 'False True'], a: 1,
      why: B('with بتقفل القفل عند الدخول وبتفتحه تلقائيًا عند الخروج.', 'with acquires the lock on entry and releases it automatically on exit.')
    },
    {
      q: B('على CPython العادي (بالـ GIL): 4 threads كل واحد بيعمل loop حسابي بـ Python. تتوقع إيه مقارنة بتشغيلهم ورا بعض؟', 'On standard CPython (with the GIL), 4 threads each run a pure-Python calculation loop. Compared with running them one after another, what do you expect?'),
      o: [
        B('أسرع حوالي 4 مرات على 4 cores', 'about 4 times faster on 4 cores'),
        B('أسرع حوالي مرتين على 4 cores', 'about twice as fast on 4 cores'),
        B('تقريبًا مفيش أي تسريع', 'almost no speed-up at all'),
        B('Python هترمي RuntimeError', 'Python raises a RuntimeError')
      ], a: 2,
      why: B('الـ GIL بيخلّي thread واحد بس ينفّذ كود Python في المرة؛ للحساب استخدم processes.', 'The GIL lets only one thread run Python code at a time; use processes for computation.')
    },
    {
      q: B('سكريبت بيجيب 200 طلب من API بمكتبة عادية (مش async)، والخدمة بتسمح بـ 5 طلبات مع بعض. تعمل إيه؟', 'A script fetches 200 items from an API with a normal (not async) library, and the service allows 5 requests at once. What do you use?'),
      o: [
        'ThreadPoolExecutor(max_workers=200)',
        'ProcessPoolExecutor(max_workers=200)',
        B('200 thread وكل واحد يعمل sleep(5)', '200 threads that each sleep(5) first'),
        'ThreadPoolExecutor(max_workers=5)'
      ], a: 3,
      why: B('الشغل I/O-bound فالـ threads مناسبة، و max_workers=5 بيحترم حد الخدمة.', 'The work is I/O-bound so threads fit, and max_workers=5 respects the service limit.')
    }
  ]
};
