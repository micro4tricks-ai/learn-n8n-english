// Code exercise of Python week 27 (see docs/CONTENT.md).
const B = (ar, en) => ({ ar, en });
module.exports = [ {
task: B('تعمل `workers` عمال على مهام بالترتيب، وكل عامل يأخذ المهمة التالية فور فراغه. اكتب الدالة `total_time(durations, workers)` التي تعيد الزمن الذي تنتهي عنده آخر مهمة. (هذا ما يفعله تجمّع العمال `ThreadPoolExecutor`.)',
  '`workers` workers take the tasks in order, each one picking the next task as soon as it is free. Write `total_time(durations, workers)` returning when the last task finishes. (This is what a `ThreadPoolExecutor` pool does.)'),
starter: `def total_time(durations, workers):
    return sum(durations)
`,
check: { test: `assert total_time([3, 3, 3], 3) == 3, "all at once"
assert total_time([3, 3, 3], 1) == 9, "one worker"
assert total_time([5, 1, 1, 1], 2) == 5, "the second worker does the short ones"
assert total_time([2, 4, 3, 1], 2) == 5, "order matters"
assert total_time([], 4) == 0, "no tasks"` },
hints: [B('احتفظ لكل عامل بالوقت الذي يفرغ فيه: `free = [0] * workers`.', 'Keep the time each worker becomes free: `free = [0] * workers`.'), B('كل مهمة تذهب إلى أصغر قيمة في `free` (يمكنك استخدام `heapq`).', 'Each task goes to the smallest value in `free` (`heapq` helps).')],
solution: `import heapq

def total_time(durations, workers):
    free = [0] * workers
    for d in durations:
        heapq.heappush(free, heapq.heappop(free) + d)
    return max(free)
`
} ];
