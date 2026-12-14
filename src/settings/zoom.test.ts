import { describe, expect, it } from "vitest";
import { zoomActionForKey, zoomDeltaForWheel } from "./zoom";

describe("zoomActionForKey", () => {
  it("zooms in on Ctrl+=", () => expect(zoomActionForKey({ key: "=", ctrlKey: true })).toBe("in"));
  it("zooms in on Ctrl++ (shifted layouts)", () => expect(zoomActionForKey({ key: "+", ctrlKey: true })).toBe("in"));
  it("zooms out on Ctrl+-", () => expect(zoomActionForKey({ key: "-", ctrlKey: true })).toBe("out"));
  it("resets on Ctrl+0", () => expect(zoomActionForKey({ key: "0", ctrlKey: true })).toBe("reset"));
  it("ignores keys without Ctrl", () => expect(zoomActionForKey({ key: "=", ctrlKey: false })).toBeNull());
  it("ignores unrelated keys", () => expect(zoomActionForKey({ key: "1", ctrlKey: true })).toBeNull());
});

describe("zoomDeltaForWheel", () => {
  it("scrolling up zooms in", () => expect(zoomDeltaForWheel(-100)).toBe(1));
  it("scrolling down zooms out", () => expect(zoomDeltaForWheel(100)).toBe(-1));
  it("zero delta does nothing", () => expect(zoomDeltaForWheel(0)).toBe(0));
});
