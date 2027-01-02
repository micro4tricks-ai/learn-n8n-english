import { expect, it } from "vitest";
it("a", () => { Promise.reject(new Error("lost")); });
it("b", () => { Promise.resolve(5).then(v => expect(v).toBe(6)); });
