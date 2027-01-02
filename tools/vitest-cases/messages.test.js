import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const fails = {
  toBe: () => expect(900).toBe(990),
  toBeText: () => expect("a").toBe("b"),
  toBeObj: () => expect({ id: 1 }).toBe({ id: 1 }),
  notToBe: () => expect(5).not.toBe(5),
  toEqual: () => expect({ id: 1, tags: ["a"] }).toEqual({ id: 2, tags: ["a"] }),
  toStrictEqual: () => expect({ id: 1, x: undefined }).toStrictEqual({ id: 1 }),
  toThrowNone: () => expect(() => 5).toThrow(),
  toThrowOther: () => expect(() => { throw new TypeError("no"); }).toThrow(RangeError),
  toThrowText: () => expect(() => { throw new Error("no bags") }).toThrow("no coffee"),
  toThrowRe: () => expect(() => { throw new Error("no bags") }).toThrow(/coffee/),
  notToThrow: () => expect(() => { throw new Error("no bags") }).not.toThrow(),
  toContain: () => expect([1, 2]).toContain(3),
  toContainText: () => expect("abc").toContain("x"),
  toHaveLength: () => expect([1]).toHaveLength(2),
  toMatch: () => expect("abc").toMatch(/x/),
  toMatchObject: () => expect({ a: 1, b: 2 }).toMatchObject({ a: 2 }),
  toBeNull: () => expect(5).toBeNull(),
  toBeUndefined: () => expect(5).toBeUndefined(),
  toBeDefined: () => expect(undefined).toBeDefined(),
  toBeTruthy: () => expect(0).toBeTruthy(),
  toBeFalsy: () => expect(1).toBeFalsy(),
  gt: () => expect(1).toBeGreaterThan(2),
  gte: () => expect(1).toBeGreaterThanOrEqual(2),
  lt: () => expect(3).toBeLessThan(2),
  lte: () => expect(3).toBeLessThanOrEqual(2),
  close: () => expect(0.3).toBeCloseTo(0.4),
  inst: () => expect(new Error("x")).toBeInstanceOf(RangeError),
  prop: () => expect({ a: 1 }).toHaveProperty("b"),
  propv: () => expect({ a: 1 }).toHaveProperty("a", 2),
  called: () => expect(vi.fn()).toHaveBeenCalled(),
  times: () => { const f = vi.fn(); f(); expect(f).toHaveBeenCalledTimes(2); },
  calledWith: () => { const f = vi.fn(); f(1, "a"); expect(f).toHaveBeenCalledWith(2, "a"); },
  calledWithNone: () => { const f = vi.fn(); expect(f).toHaveBeenCalledWith(2); },
  lastWith: () => { const f = vi.fn(); f(1); f(2); expect(f).toHaveBeenLastCalledWith(1); },
  nthWith: () => { const f = vi.fn(); f(1); f(2); expect(f).toHaveBeenNthCalledWith(2, 1); },
  once: () => { const f = vi.fn(); f(1); f(1); expect(f).toHaveBeenCalledExactlyOnceWith(1); },
  notCalled: () => { const f = vi.fn(); f(1); expect(f).not.toHaveBeenCalled(); },
  rejects: async () => { await expect(Promise.resolve(5)).rejects.toThrow("x"); },
  resolves: async () => { await expect(Promise.reject(new Error("closed"))).resolves.toBe(5); },
  plain: () => { throw new Error("plain error"); },
  spyName: () => { const o = { send() {} }; vi.spyOn(o, "send"); expect(o.send).toHaveBeenCalled(); },
  notFn: () => expect(5).toHaveBeenCalled(),
  assertions: () => { expect.assertions(1); },
  any: () => expect({ id: 1 }).toEqual({ id: expect.any(String) }),
  objc: () => expect({ id: 1 }).toEqual(expect.objectContaining({ id: 2 })),
  timer: async () => { vi.useFakeTimers(); setTimeout(function loop() { setTimeout(loop, 1); }, 1); try { vi.runAllTimers(); } finally { vi.useRealTimers(); } },
  nofake: () => vi.advanceTimersByTime(5),
};
for (const [name, work] of Object.entries(fails)) it(name, work);
it.each([[1, 2, 3], [2, 2, 5]])("adds %i and %i", (a, b, c) => expect(a + b).toBe(c));
it.each([{ text: "x", want: 1 }])("reads $text as $want", ({ want }) => expect(want).toBe(1));
it.each(["a", "b"])("text %s", t => expect(t).toBe("a"));
it("forgotten await of resolves", () => { expect(Promise.resolve(5)).resolves.toBe(6); });
it("forgotten await, right", () => { expect(Promise.resolve(5)).resolves.toBe(5); });
it.skip("later", () => {});
it.todo("write me");
it("timeout", async () => { await new Promise(() => {}); }, 50);
