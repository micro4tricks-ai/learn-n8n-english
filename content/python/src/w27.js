// Python week 27 — Concurrency: threads, processes and asyncio.
// Thread and process examples are display-only: the in-browser Python (Pyodide) cannot start threads or processes.
const B = (ar, en) => ({ ar, en });
const L = (h, p, ex, more) => Object.assign({ h, p, ex }, more || {});
const R = { run: 1 };
const W = (t, ar, en, ex) => ({ t, m: B(ar, en), ex });
const Q = (q, o, a, why) => ({ q, o: o.map(x => B(x[0], x[1])), a, why });
module.exports = {
  level: B('محترف', 'Professional'),
  title: B('التزامن: threads وprocesses وasyncio', 'Concurrency: threads, processes and asyncio'),
  goal: B('تختار الأداة الصحيحة لتسريع العمل: threads للانتظار، وprocesses للحساب الثقيل، وasyncio لآلاف الطلبات — مع حدود، ومهلات، وإلغاء، وطوابير منتج/مستهلك، وبدون race conditions.',
          'Choose the right tool to speed up work: threads for waiting, processes for heavy computation, and asyncio for thousands of requests — with limits, timeouts, cancellation, producer/consumer queues, and no race conditions.'),
  days: [
    { title: B('التزامن مقابل التوازي', 'Concurrency versus parallelism'),
      goal: B('تعرف نوع العمل قبل أن تختار الأداة.', 'Know the kind of work before choosing the tool.'),
      learn: [
        L(B('هل ينتظر أم يحسب؟', 'Waiting or computing?'),
          B('**I/O-bound**: البرنامج في معظم وقته ينتظر (شبكة، قرص، قاعدة بيانات) ← threads أو asyncio. **CPU-bound**: يحسب طوال الوقت (صور، حسابات، ضغط) ← processes. قِس أولاً: إذا كان 95% من الوقت انتظاراً، فلن تفيد processes.', '**I/O-bound**: the program spends most of its time waiting (network, disk, database) → threads or asyncio. **CPU-bound**: it computes all the time (images, maths, compression) → processes. Measure first: if 95% of the time is waiting, processes will not help.'),
          'download 500 pages      → I/O-bound → asyncio / threads\nresize 2,000 photos     → CPU-bound → processes\ncall API + parse JSON   → mostly I/O → asyncio'),
        L(B('الـ GIL', 'The GIL'),
          B('في CPython التقليدي يوجد **GIL**: thread واحد فقط يشغّل كود بايثون في اللحظة الواحدة. لذلك تفيد الـ threads في الانتظار (تترك الـ GIL وهي تنتظر) لكنها لا تسرّع الحساب. للحساب الحقيقي على أكثر من core: processes. (توجد نسخة **free-threaded** بدون GIL: تجريبية في 3.13، ومدعومة رسمياً من 3.14 لكنها ليست الافتراضية.)', 'Classic CPython has the **GIL**: only one thread runs Python code at a time. So threads help with waiting (they release the GIL while waiting) but do not speed up computation. For real multi-core computation: processes. (There is a **free-threaded** build without the GIL: experimental in 3.13, officially supported from 3.14, but not the default.)'),
          'threads: 4 × waiting on HTTP → ~4× faster\nthreads: 4 × CPU loops       → ~1× (GIL)\nprocesses: 4 × CPU loops     → ~4× on 4 cores'),
        L(B('قِس قبل أن تختار', 'Measure before choosing'),
          B('`time.perf_counter()` حول العمل يعطيك الوقت الكلي، و`time.process_time()` وقت الـ CPU فقط. إذا كان الفرق كبيراً، فالبرنامج ينتظر معظم الوقت (I/O-bound).', '`time.perf_counter()` around the work gives the total time, and `time.process_time()` only the CPU time. If the gap is large, the program mostly waits (I/O-bound).'),
          'import time\n\ndef work():\n    time.sleep(0.3)               # waiting (like a network call)\n    sum(i * i for i in range(200_000))  # computing\n\nwall, cpu = time.perf_counter(), time.process_time()\nwork()\nwall, cpu = time.perf_counter() - wall, time.process_time() - cpu\nprint(f"total {wall:.2f}s, cpu {cpu:.2f}s → {(1 - cpu / wall):.0%} waiting")', R)
      ],
      practice: [
        B('صنّف 8 مهام أتمتة لديك: I/O أم CPU.', 'Classify 8 of your automation tasks as I/O or CPU.'),
        B('قِس wall وcpu لسكربت حقيقي لديك.', 'Measure wall and CPU time for one of your real scripts.'),
        B('اكتب في سطرين: لماذا لا تسرّع threads الحساب في CPython.', 'Write in two lines why threads do not speed up computation in CPython.'),
        B('اختر الأداة لكل مهمة من الثماني.', 'Pick the tool for each of the eight tasks.')
      ],
      words: [
        W('parallelism', 'تنفيذ أشياء في اللحظة نفسها فعلاً على أكثر من core', 'running things at the same instant on several cores', 'Processes give true parallelism.'),
        W('cpu-bound', 'عمل أغلب وقته حساب', 'work whose time is mostly computation', 'Resizing images is CPU-bound.'),
        W('gil', 'قفل يجعل thread واحداً يشغّل بايثون في كل مرة', 'a lock letting one thread run Python at a time', 'The GIL limits CPU work in threads.'),
        W('wall time', 'الوقت الحقيقي الكلي', 'the real elapsed time', 'Wall time was 3 s but CPU time 0.2 s.'),
        W('cpu time', 'الوقت الذي عمل فيه المعالج فعلاً', 'the time the processor actually worked', 'Low CPU time means mostly waiting.')
      ],
      read: [{ lib: 'Python Glossary', what: B('اقرأ تعريف «global interpreter lock».', 'Read the definition of «global interpreter lock».') }, 'lib:Real Python Tutorials'],
      challenge: B('خذ 3 سكربتات من الرحلة، وقِس كل واحد (wall/cpu)، وصنّفه، واكتب خطة تسريع مناسبة لكل واحد بالأرقام المتوقعة.', 'Take 3 scripts from the journey, measure each (wall/CPU), classify it, and write a suitable speed-up plan for each with expected numbers.'),
      quiz: [
        Q(B('تنزيل 300 صفحة:', 'Downloading 300 pages:'), [['I/O-bound', 'I/O-bound'], ['CPU-bound', 'CPU-bound'], ['غير واضح', 'unclear']], 0, B('انتظار شبكة.', 'Network waiting.')),
        Q(B('حساب ثقيل على 8 cores في CPython:', 'Heavy computation on 8 cores in CPython:'), [['processes', 'processes'], ['threads', 'threads'], ['asyncio', 'asyncio']], 0, B('بسبب الـ GIL.', 'Because of the GIL.')),
        Q(B('wall 5s وcpu 0.3s:', 'Wall 5 s and CPU 0.3 s:'), [['البرنامج ينتظر معظم الوقت', 'the program mostly waits'], ['يحسب طوال الوقت', 'it computes all the time'], ['خطأ في القياس', 'a measuring error']], 0, B('I/O.', 'I/O.'))
      ] },

    { title: B('الـ threads بأمان', 'Threads, safely'),
      goal: B('تسرّع أعمال الانتظار بـ threads دون أن تفسد البيانات.', 'Speed up waiting work with threads without corrupting data.'),
      learn: [
        L(B('as_completed', 'as_completed'),
          B('`executor.map` يُرجع النتائج بالترتيب. `as_completed` يُرجع كل نتيجة فور انتهائها — مفيد لشريط التقدم أو لمعالجة الأسرع أولاً. وكل future يمكن أن يطلق خطأه الخاص، فضع try حول `.result()`.', '`executor.map` returns results in order. `as_completed` returns each result as soon as it finishes — useful for a progress bar or handling the fastest first. Each future can raise its own error, so wrap `.result()` in try.'),
          'from concurrent.futures import ThreadPoolExecutor, as_completed\nimport time, random\n\ndef check(url):\n    time.sleep(random.uniform(0.1, 0.5))\n    if "bad" in url:\n        raise ValueError(f"{url} is down")\n    return url, 200\n\nurls = ["a.com", "bad.com", "c.com", "d.com"]\nwith ThreadPoolExecutor(max_workers=4) as pool:\n    futures = {pool.submit(check, u): u for u in urls}\n    for f in as_completed(futures):\n        try:\n            print(f.result())\n        except ValueError as e:\n            print("failed:", e)'),
        L(B('race condition', 'Race conditions'),
          B('**race condition**: اثنان من threads يعدّلان المتغير نفسه في الوقت نفسه فتكون النتيجة خاطئة. `counter += 1` ليست عملية واحدة! الحل: `threading.Lock()` حول التعديل، أو الأفضل: كل thread يُرجع نتيجته وأنت تجمعها في النهاية.', 'A **race condition**: two threads change the same variable at the same time and the result is wrong. `counter += 1` is not one single step! The fix: a `threading.Lock()` around the change, or better: each thread returns its result and you combine them at the end.'),
          'import threading\n\ncounter = 0\nlock = threading.Lock()\n\ndef add_many():\n    global counter\n    for _ in range(100_000):\n        with lock:          # without the lock the total can come out wrong\n            counter += 1\n\nthreads = [threading.Thread(target=add_many) for _ in range(4)]\nfor t in threads: t.start()\nfor t in threads: t.join()\nprint(counter)  # 400000'),
        L(B('شارك أقل', 'Share less'),
          B('أفضل **thread safety**: لا تشارك. كل مهمة تأخذ مدخلاتها وتُرجع نتيجة، والـ main thread يجمّع. إذا كان لا بد من المشاركة، فاستخدم `queue.Queue` (آمنة وجاهزة) بدلاً من list عادية. واضبط `max_workers` حسب حد الخدمة لا على أكبر رقم.', 'The best **thread safety**: do not share. Each task takes its inputs and returns a result, and the main thread combines them. If you must share, use `queue.Queue` (already safe) instead of a plain list. And set `max_workers` by the service’s limit, not the biggest number.'),
          '✗ results.append(x) from many threads + a shared counter\n✓ results = list(pool.map(fetch, ids))   # each call returns its own value', { lang: 'text' })
      ],
      practice: [
        B('شغّل مثال as_completed على جهازك (لا في المتصفح) وغيّر عدد الـ workers.', 'Run the as_completed example on your machine (not in the browser) and change the number of workers.'),
        B('احذف الـ Lock من مثال العدّاد وانظر النتيجة (جرّب عدة مرات).', 'Remove the Lock from the counter example and look at the result (try several times).'),
        B('أعد كتابة كود يشارك list باستخدام map يُرجع النتائج.', 'Rewrite code that shares a list using map returning results.'),
        B('حدّد max_workers لـ API حده 10 طلبات في الثانية.', 'Choose max_workers for an API limited to 10 requests per second.')
      ],
      words: [
        W('as_completed', 'يُرجع كل نتيجة فور انتهائها', 'yields each result as soon as it is done', 'Use as_completed for a progress bar.'),
        W('race condition', 'نتيجة خاطئة بسبب تعديل متزامن', 'a wrong result caused by simultaneous changes', 'The shared counter had a race condition.'),
        W('lock', 'قفل يسمح لـ thread واحد فقط بالدخول', 'a guard letting only one thread in', 'Wrap the update in a lock.'),
        W('thread safety', 'أن يعمل الكود بشكل صحيح مع threads كثيرة', 'code working correctly with many threads', 'queue.Queue gives thread safety for free.'),
        W('max_workers', 'أقصى عدد threads أو processes في الـ pool', 'the most threads or processes in a pool', 'Set max_workers to match the API limit.')
      ],
      read: [{ lib: 'The Python Standard Library', what: B('اقرأ صفحة concurrent.futures.', 'Read the concurrent.futures page.') }],
      challenge: B('اكتب «فاحص روابط» بـ ThreadPoolExecutor: 50 رابطاً، وmax_workers مناسب، وas_completed مع التقدم، وكل نتيجة مُرجعة (بدون مشاركة)، وتقرير بالأخطاء — شغّله محلياً.', 'Write a «link checker» with ThreadPoolExecutor: 50 links, a sensible max_workers, as_completed with progress, every result returned (no sharing), and an error report — run it locally.'),
      quiz: [
        Q(B('`counter += 1` من threads كثيرة بدون قفل:', '`counter += 1` from many threads without a lock:'), [['يمكن أن ينتج رقم خاطئ', 'may give a wrong total'], ['صحيح دائماً', 'is always right'], ['أبطأ فقط', 'is only slower']], 0, B('race condition.', 'A race condition.')),
        Q(B('as_completed يُرجع النتائج:', 'as_completed returns results:'), [['فور انتهاء كل واحدة', 'as each one finishes'], ['بالترتيب', 'in order'], ['في النهاية فقط', 'only at the end']], 0, B('للتقدم.', 'For progress.')),
        Q(B('أحسن thread safety:', 'The best thread safety:'), [['لا تشارك البيانات', 'do not share data'], ['locks في كل مكان', 'locks everywhere'], ['threads أكثر', 'more threads']], 0, B('كل واحد يُرجع نتيجته.', 'Each returns its result.'))
      ] },

    { title: B('الـ processes للحساب', 'Processes for computation'),
      goal: B('تستخدم كل cores الجهاز في الحساب الثقيل.', 'Use all the machine’s cores for heavy computation.'),
      learn: [
        L(B('ProcessPoolExecutor', 'ProcessPoolExecutor'),
          B('الشكل نفسه للـ threads تماماً، لكن كل مهمة في process منفصلة لها GIL خاص بها — توازٍ حقيقي. يجب أن يكون الكود تحت `if __name__ == "__main__":` (خصوصاً على ويندوز) وأن تكون الدالة معرّفة في أعلى مستوى في الملف.', 'Exactly the same interface as threads, but each task runs in a separate process with its own GIL — true parallelism. The code must be under `if __name__ == "__main__":` (especially on Windows) and the function defined at the top level of the file.'),
          'from concurrent.futures import ProcessPoolExecutor\nimport math, time\n\ndef heavy(n: int) -> int:\n    return sum(math.isqrt(i) for i in range(n))\n\nif __name__ == "__main__":\n    jobs = [3_000_000] * 8\n    start = time.perf_counter()\n    with ProcessPoolExecutor() as pool:\n        results = list(pool.map(heavy, jobs))\n    print(len(results), f"{time.perf_counter() - start:.1f}s")'),
        L(B('pickle والتكلفة', 'Pickling and overhead'),
          B('تنتقل المدخلات والنتائج بين الـ processes بـ **pickle** (تحويل إلى بايتات). ولهذا **overhead**: إذا كانت المهمة صغيرة (أجزاء من الألف من الثانية) أو البيانات ضخمة، يمكن أن تكون الـ processes أبطأ. أعطِ كل process عملاً كبيراً (مثلاً `chunksize`).', 'Inputs and results move between processes via **pickle** (conversion to bytes). That has **overhead**: if the task is tiny (milliseconds) or the data huge, processes can be slower. Give each process a big chunk of work (e.g. `chunksize`).'),
          'tiny tasks × 100,000  → slower with processes (pickling cost)\nbig tasks × 8          → ~N× faster on N cores\npool.map(f, items, chunksize=500)   # fewer, bigger batches', { lang: 'text' }),
        L(B('مثال حقيقي: صور بالجملة', 'A real example: images in bulk'),
          B('تصغير 2000 صورة بـ Pillow = CPU-bound مثالي للـ processes: دالة تأخذ مساراً وتُرجع المسار الجديد، و`pool.map` على القائمة. ويمكن أن يصبح القرص هو الحد بعد ذلك — قِس.', 'Resizing 2,000 images with Pillow is ideal CPU-bound work for processes: a function takes a path and returns the new path, and `pool.map` runs it over the list. The disk may become the limit afterwards — measure.'),
          'def resize(path):\n    with Image.open(path) as img:\n        img.thumbnail((800, 800))\n        out = OUT / path.name\n        img.save(out, quality=85)\n    return out\n\nif __name__ == "__main__":\n    with ProcessPoolExecutor() as pool:\n        done = list(pool.map(resize, paths, chunksize=20))')
      ],
      practice: [
        B('شغّل مثال heavy محلياً بـ processes ثم threads وقارن الوقت.', 'Run the heavy example locally with processes, then threads, and compare times.'),
        B('جرّب مهام صغيرة جداً ولاحظ الـ overhead.', 'Try very small tasks and observe the overhead.'),
        B('جرّب chunksize مختلفاً.', 'Try different chunksize values.'),
        B('اكتب متى تختار processes في 3 جمل.', 'Write when to choose processes in 3 sentences.')
      ],
      words: [
        W('processpoolexecutor', 'pool يشغّل المهام في processes منفصلة', 'a pool running tasks in separate processes', 'Use ProcessPoolExecutor for heavy maths.'),
        W('pickle', 'تحويل كائنات بايثون إلى بايتات للنقل', 'turning Python objects into bytes for transfer', 'Arguments are sent to workers with pickle.'),
        W('overhead', 'تكلفة إضافية ليست من العمل نفسه', 'extra cost not part of the work itself', 'Small tasks drown in overhead.'),
        W('chunksize', 'عدد العناصر التي تُرسل إلى كل worker مرة واحدة', 'how many items are sent to each worker at once', 'A larger chunksize cuts overhead.'),
        W('core', 'نواة معالج', 'one processing unit of a CPU', 'The laptop has 8 cores.')
      ],
      read: [{ lib: 'The Python Standard Library', what: B('اقرأ ProcessPoolExecutor في concurrent.futures.', 'Read ProcessPoolExecutor in concurrent.futures.') }, 'lib:Pillow (PIL) documentation'],
      challenge: B('اكتب سكربت تصغير صور بالجملة بـ ProcessPoolExecutor على 200 صورة (أنشئها بـ Pillow)، وقارن الوقت مع loop عادي ومع threads، واكتب النتائج في جدول.', 'Write a bulk image-resizing script with ProcessPoolExecutor on 200 images (generate them with Pillow), compare the time with a plain loop and with threads, and record the results in a table.'),
      quiz: [
        Q(B('لماذا تسرّع processes الحساب؟', 'Why do processes speed up computation?'), [['كل process لها GIL خاص', 'each process has its own GIL'], ['تستخدم ذاكرة أقل', 'they use less memory'], ['تلغي الشبكة', 'they skip the network']], 0, B('توازٍ حقيقي.', 'True parallelism.')),
        Q(B('على ويندوز يجب:', 'On Windows you need:'), [['if __name__ == "__main__"', 'if __name__ == "__main__"'], ['global', 'global'], ['asyncio', 'asyncio']], 0, B('spawn.', 'Spawn start method.')),
        Q(B('مهام صغيرة جداً بـ processes:', 'Very small tasks with processes:'), [['يمكن أن تكون أبطأ', 'can be slower'], ['أسرع دائماً', 'are always faster'], ['مستحيلة', 'are impossible']], 0, B('overhead.', 'Overhead.'))
      ] },

    { title: B('asyncio بعمق', 'asyncio in depth'),
      goal: B('تشغّل مئات مهام async بحدود ومهلات وأخطاء متحكَّم فيها.', 'Run hundreds of async tasks with limits, timeouts and controlled errors.'),
      learn: [
        L(B('TaskGroup', 'TaskGroup'),
          B('`asyncio.TaskGroup` (بايثون 3.11+) أكثر أماناً من gather: إذا فشلت مهمة، تُلغى البقية وتظهر الأخطاء معاً. و`gather(..., return_exceptions=True)` عندما تريد كل النتائج حتى الفاشلة كقيم.', '`asyncio.TaskGroup` (Python 3.11+) is safer than gather: if one task fails, the rest are cancelled and the errors surface together. Use `gather(..., return_exceptions=True)` when you want every result, including failures, as values.'),
          'import asyncio\n\nasync def fetch(i):\n    await asyncio.sleep(0.05 * i)\n    if i == 3:\n        raise ValueError(f"item {i} failed")\n    return i * 10\n\nasync def main():\n    results = await asyncio.gather(*(fetch(i) for i in range(5)), return_exceptions=True)\n    ok = [r for r in results if not isinstance(r, Exception)]\n    bad = [r for r in results if isinstance(r, Exception)]\n    print("ok:", ok, "failed:", bad)\n\nasyncio.run(main())', R),
        L(B('حد ومهلة', 'A limit and a timeout'),
          B('`asyncio.Semaphore(10)` يحدد 10 طلبات في الوقت نفسه (حد الخدمة). و`asyncio.wait_for(coro, timeout=5)` (أو `async with asyncio.timeout(5)` في 3.11+) يلغي ما تأخر. الاثنان معاً = وصول مهذب وسريع.', '`asyncio.Semaphore(10)` limits it to 10 requests at once (the service’s limit). `asyncio.wait_for(coro, timeout=5)` (or `async with asyncio.timeout(5)` in 3.11+) cancels whatever is late. Both together = fast, respectful access.'),
          'import asyncio, random\nrandom.seed(1)\n\nasync def call(i, sem):\n    async with sem:\n        delay = random.uniform(0.05, 0.4)\n        try:\n            await asyncio.wait_for(asyncio.sleep(delay), timeout=0.3)\n            return i, "ok"\n        except asyncio.TimeoutError:\n            return i, "timeout"\n\nasync def main():\n    sem = asyncio.Semaphore(3)\n    results = await asyncio.gather(*(call(i, sem) for i in range(8)))\n    print(results)\n\nasyncio.run(main())', R),
        L(B('الإلغاء', 'Cancellation'),
          B('مهمة async يمكن أن تُلغى (**cancellation**): `task.cancel()` يطلق `CancelledError` داخلها عند أقرب await. نظّف في `finally` ولا تبتلع CancelledError — أطلقه مرة أخرى حتى يكتمل الإلغاء.', 'An async task can be **cancelled**: `task.cancel()` raises `CancelledError` inside it at the next await. Clean up in `finally` and do not swallow CancelledError — re-raise it so cancellation completes.'),
          'import asyncio\n\nasync def worker():\n    try:\n        while True:\n            await asyncio.sleep(0.1)\n    finally:\n        print("worker cleaned up")\n\nasync def main():\n    t = asyncio.create_task(worker())\n    await asyncio.sleep(0.25)\n    t.cancel()\n    try:\n        await t\n    except asyncio.CancelledError:\n        print("cancelled")\n\nasyncio.run(main())', R)
      ],
      practice: [
        B('شغّل 20 مهمة بـ gather وreturn_exceptions وافصل الناجح عن الفاشل.', 'Run 20 tasks with gather and return_exceptions and separate successes from failures.'),
        B('ضع Semaphore 5 ومهلة لكل طلب.', 'Add a Semaphore of 5 and a timeout per request.'),
        B('جرّب TaskGroup إذا كان لديك بايثون 3.11+.', 'Try TaskGroup if you have Python 3.11+.'),
        B('ألغِ مهمة وتأكد أن finally عملت.', 'Cancel a task and check finally ran.')
      ],
      words: [
        W('taskgroup', 'مجموعة مهام async تُدار معاً', 'a group of async tasks managed together', 'TaskGroup cancels the rest on failure.'),
        W('return_exceptions', 'خيار في gather يُرجع الأخطاء كقيم', 'a gather option returning errors as values', 'Use return_exceptions=True to keep going.'),
        W('wait_for', 'تنتظر coroutine حتى مهلة', 'waiting for a coroutine up to a timeout', 'wait_for cancels slow calls.'),
        W('cancellation', 'إلغاء مهمة قيد التنفيذ', 'stopping a running task', 'Handle cancellation in finally.'),
        W('cancellederror', 'الاستثناء الذي يصل إلى المهمة الملغاة', 'the exception raised inside a cancelled task', 'Do not swallow CancelledError.')
      ],
      read: ['lib:asyncio', { lib: 'HTTPX documentation', what: B('اقرأ جزء Async Support.', 'Read the Async Support part.') }],
      challenge: B('اكتب «جالب أسعار» async: 100 منتج، وSemaphore 10، ومهلة ثانيتين (2) لكل طلب، وإعادة مرة للفاشل، وgather بـ return_exceptions، وتقرير (نجح، timeout، خطأ) — جرّبه على httpbin/delay.', 'Write an async «price fetcher»: 100 products, a Semaphore of 10, a 2-second timeout per request, one retry for failures, gather with return_exceptions, and a report (ok, timeout, error) — test it against httpbin/delay.'),
      quiz: [
        Q(B('Semaphore(10) يفعل:', 'Semaphore(10) does:'), [['10 مهام فقط في الوقت نفسه', 'allows only 10 tasks at once'], ['مهلة 10 ثوانٍ', 'a 10-second timeout'], ['10 إعادات', '10 retries']], 0, B('حد.', 'A limit.')),
        Q(B('gather مع return_exceptions=True:', 'gather with return_exceptions=True:'), [['تُرجع الأخطاء كقيم', 'errors come back as values'], ['يتوقف عند أول خطأ', 'stops at the first error'], ['يتجاهل كل شيء', 'ignores everything']], 0, B('تكمل.', 'Keep going.')),
        Q(B('CancelledError داخل المهمة:', 'CancelledError inside a task:'), [['نظّف وأطلقه مرة أخرى', 'clean up and re-raise'], ['ابتلعه دائماً', 'always swallow it'], ['تجاهل', 'ignore it']], 0, B('حتى يكتمل الإلغاء.', 'Let cancellation finish.'))
      ] },

    { title: B('أنماط: منتج ومستهلك', 'Patterns: producer and consumer'),
      goal: B('تبني خط عمل async بطابور وعمّال وضغط عكسي.', 'Build an async work line with a queue, workers and backpressure.'),
      learn: [
        L(B('asyncio.Queue', 'asyncio.Queue'),
          B('**producer-consumer**: منتج يضع المهام في `asyncio.Queue`، و N عمّال يأخذون منها ويعالجونها. هذه فكرة طابور n8n نفسها لكن داخل بايثون. `queue.join()` ينتظر إلى أن تنتهي كل المهام.', '**Producer-consumer**: a producer puts tasks in an `asyncio.Queue`, and N workers take from it and process them. The same idea as the n8n queue, but inside Python. `queue.join()` waits until every task is done.'),
          'import asyncio\n\nasync def producer(q):\n    for order in range(1, 9):\n        await q.put(order)\n\nasync def consumer(name, q, done):\n    while True:\n        order = await q.get()\n        await asyncio.sleep(0.05)\n        done.append((name, order))\n        q.task_done()\n\nasync def main():\n    q, done = asyncio.Queue(), []\n    workers = [asyncio.create_task(consumer(f"w{i}", q, done)) for i in range(3)]\n    await producer(q)\n    await q.join()\n    for w in workers:\n        w.cancel()\n    print(len(done), "orders processed by", sorted({n for n, _ in done}))\n\nasyncio.run(main())', R),
        L(B('الضغط العكسي', 'Backpressure'),
          B('إذا كان المنتج أسرع من العمّال، يكبر الطابور إلى أن تنفد الذاكرة. `asyncio.Queue(maxsize=100)` يطبّق **backpressure**: `put` تنتظر عندما يمتلئ الطابور، فيبطئ المنتج تلقائياً.', 'If the producer is faster than the workers, the queue grows until memory runs out. `asyncio.Queue(maxsize=100)` creates **backpressure**: `put` waits when the queue is full, so the producer slows down automatically.'),
          'q = asyncio.Queue(maxsize=100)\nawait q.put(item)   # waits while 100 items are already queued', { lang: 'text' }),
        L(B('worker pool ثابت', 'A fixed worker pool'),
          B('**worker pool** بعدد ثابت (مثلاً 5) أفضل من مهمة لكل عنصر عندما تكون العناصر بالآلاف: ذاكرة ثابتة، ومعدل ثابت، ويسهل احترام حد الـ API. هذا هو نمط الأتمتة الكلاسيكي في بايثون.', 'A **worker pool** of fixed size (e.g. 5) beats one task per item when there are thousands of items: steady memory, a steady rate, and an easy way to respect an API limit. This is the classic automation pattern in Python.'),
          '10,000 orders → 1 producer → Queue(maxsize=200) → 5 workers → results\nmemory stays flat; rate ≈ 5 × (1 / avg_time)', { lang: 'text' })
      ],
      practice: [
        B('شغّل مثال المنتج/المستهلك وغيّر عدد العمّال.', 'Run the producer/consumer example and change the number of workers.'),
        B('أضف maxsize واجعل المنتج يطبع رسالة عندما ينتظر.', 'Add maxsize and make the producer print when it waits.'),
        B('اجعل العامل يعيد المهمة الفاشلة مرة.', 'Make a worker retry a failed task once.'),
        B('اكتب تقريراً: كم مهمة لكل عامل.', 'Write a report: how many tasks per worker.')
      ],
      words: [
        W('producer-consumer', 'نمط منتج يضع العمل ومستهلكين يأخذونه', 'a pattern where a producer adds work and consumers take it', 'Use producer-consumer for big imports.'),
        W('asyncio.queue', 'طابور آمن للـ coroutines', 'a queue safe for coroutines', 'Workers read from an asyncio.Queue.'),
        W('task_done', 'إشارة إلى أن مهمة من الطابور انتهت', 'a signal that a queued task is finished', 'Call task_done after each item.'),
        W('backpressure', 'إبطاء المنتج عندما يتأخر المستهلكون', 'slowing the producer when consumers fall behind', 'maxsize gives you backpressure.'),
        W('worker pool', 'عدد ثابت من العمّال', 'a fixed number of workers', 'A worker pool of 5 respects the API limit.')
      ],
      read: ['lib:asyncio', { lib: 'Python HOWTOs', what: B('ابحث عن أمثلة asyncio.Queue في التوثيق.', 'Find asyncio.Queue examples in the docs.') }],
      challenge: B('ابنِ «مستورد طلبات» async: منتج يقرأ 1000 سطر CSV، وQueue(maxsize=50)، و5 عمّال يرسلون إلى API وهمي (sleep + فشل عشوائي) مع إعادة المحاولة، وتقرير نهائي بالوقت والنجاح.', 'Build an async «order importer»: a producer reading 1,000 CSV rows, Queue(maxsize=50), 5 workers sending to a fake API (sleep + random failures) with a retry, and a final report of time and success.'),
      quiz: [
        Q(B('`q.join()` ينتظر:', '`q.join()` waits:'), [['إلى أن تنتهي كل المهام', 'until every task is done'], ['ثانية', 'one second'], ['أول مهمة', 'the first task']], 0, B('مع task_done.', 'With task_done.')),
        Q(B('maxsize في الطابور يفعل:', 'maxsize on the queue creates:'), [['backpressure', 'backpressure'], ['أخطاء', 'errors'], ['سرعة أكبر', 'more speed']], 0, B('المنتج ينتظر.', 'The producer waits.')),
        Q(B('10 آلاف عنصر:', '10,000 items:'), [['worker pool ثابت', 'a fixed worker pool'], ['مهمة لكل عنصر مرة واحدة', 'one task per item at once'], ['loop عادي دائماً', 'always a plain loop']], 0, B('ذاكرة ثابتة.', 'Steady memory.'))
      ] },

    { title: B('مراجعة الأسبوع ومشروعه', 'Week review and project'),
      goal: B('سكربتات أتمتة أسرع 10× بالأداة الصح.', 'Automation scripts 10× faster with the right tool.'),
      review: [
        B('I/O-bound وCPU-bound والـ GIL والقياس.', 'I/O-bound, CPU-bound, the GIL and measuring.'),
        B('threads: as_completed، وrace conditions، وlocks، ومشاركة أقل.', 'Threads: as_completed, race conditions, locks and sharing less.'),
        B('processes: ProcessPoolExecutor، pickle، overhead، وchunksize.', 'Processes: ProcessPoolExecutor, pickle, overhead and chunksize.'),
        B('asyncio: gather/TaskGroup، Semaphore، مهلات، وإلغاء.', 'asyncio: gather/TaskGroup, Semaphore, timeouts and cancellation.'),
        B('منتج/مستهلك، backpressure، وworker pool.', 'Producer/consumer, backpressure and the worker pool.')
      ],
      project: B('خذ سكربت أتمتة بطيئاً من الرحلة (تنزيل، أو API، أو صور) وسرّعه: قِس أولاً، واختر الأداة، وطبّق (threads أو processes أو asyncio بطابور وعمّال)، واحترم حدود الخدمة بمهلات وإعادة، وقدّم تقرير «قبل/بعد» بالأرقام وشرح الاختيار.', 'Take a slow automation script from the journey (downloads, an API or images) and speed it up: measure first, choose the tool, apply it (threads, processes, or asyncio with a queue and workers), respect the service’s limits with timeouts and retries, and present a before/after report with numbers and the reasoning for your choice.'),
      test: [
        Q(B('API calls كثيرة:', 'Many API calls:'), [['asyncio أو threads', 'asyncio or threads'], ['processes', 'processes'], ['loop فقط', 'only a loop']], 0, B('I/O.', 'I/O.')),
        Q(B('الـ GIL يمنع:', 'The GIL prevents:'), [['threads بايثون من الحساب بالتوازي', 'Python threads computing in parallel'], ['الانتظار', 'waiting'], ['الشبكة', 'networking']], 0, B('في CPython.', 'In CPython.')),
        Q(B('wall أكبر بكثير من cpu:', 'Wall much bigger than CPU:'), [['البرنامج ينتظر', 'the program is waiting'], ['يحسب', 'it is computing'], ['معطَّل', 'it is broken']], 0, B('I/O-bound.', 'I/O-bound.')),
        Q(B('race condition تُعالج بـ:', 'A race condition is fixed by:'), [['Lock أو عدم المشاركة', 'a Lock or not sharing'], ['threads أكثر', 'more threads'], ['sleep', 'sleep']], 0, B('حماية.', 'Protection.')),
        Q(B('queue.Queue بين threads:', 'queue.Queue between threads:'), [['آمنة وجاهزة', 'is already safe'], ['خطر', 'is dangerous'], ['ممنوعة', 'is forbidden']], 0, B('thread-safe.', 'Thread-safe.')),
        Q(B('ProcessPoolExecutor على ويندوز يحتاج:', 'ProcessPoolExecutor on Windows needs:'), [['main guard', 'a main guard'], ['admin', 'admin rights'], ['asyncio', 'asyncio']], 0, B('if __name__.', 'if __name__.')),
        Q(B('overhead الـ processes من:', 'Process overhead comes from:'), [['pickle ونقل البيانات', 'pickling and moving data'], ['الـ GIL', 'the GIL'], ['الشبكة', 'the network']], 0, B('المهام الكبيرة أفضل.', 'Bigger tasks are better.')),
        Q(B('لكي تحدد طلبات API المتزامنة:', 'To limit concurrent API requests:'), [['asyncio.Semaphore', 'asyncio.Semaphore'], ['time.sleep', 'time.sleep'], ['global', 'global']], 0, B('حد.', 'A limit.')),
        Q(B('wait_for بـ timeout يفعل:', 'wait_for with a timeout:'), [['يلغي المهمة المتأخرة', 'cancels a late task'], ['يعيدها', 'retries it'], ['يسرّعها', 'speeds it up']], 0, B('TimeoutError.', 'TimeoutError.')),
        Q(B('TaskGroup إذا فشلت مهمة:', 'TaskGroup when a task fails:'), [['يلغي البقية', 'cancels the rest'], ['يكمل بشكل عادي', 'carries on'], ['يعيد', 'retries']], 0, B('أمان.', 'Safety.')),
        Q(B('producer أسرع من العمّال:', 'A producer faster than the workers:'), [['maxsize للـ backpressure', 'maxsize for backpressure'], ['ذاكرة أكبر', 'more memory'], ['عمّال لانهائي', 'infinite workers']], 0, B('ينتظر.', 'It waits.')),
        Q(B('task_done تُستدعى:', 'task_done is called:'), [['بعد معالجة كل عنصر', 'after handling each item'], ['في البداية', 'at the start'], ['مرة واحدة', 'once']], 0, B('من أجل join.', 'For join.'))
      ] }
  ]
};
