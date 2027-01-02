import { describe, expect, it } from "vitest";
it("a", () => { throw new Error("not run"); });
it.only("b", () => {});
describe("g", () => { it("c", () => {}); it.only("d", () => { expect(1).toBe(1); }); });
describe.only("h", () => { it("e", () => {}); it.skip("f", () => {}); });
describe.skip("s", () => { it("i", () => {}); it.only("j", () => {}); });
it("no body");
