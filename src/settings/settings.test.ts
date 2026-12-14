import { describe, expect, it } from "vitest";
import {
  DEFAULT_SETTINGS,
  FONT_SIZE_DEFAULT,
  clampFontSize,
  mergeSettings,
} from "./types";
import { SETTINGS_STORAGE_KEY, loadSettings, saveSettings } from "./storage";

function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(SETTINGS_STORAGE_KEY, initial);
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

const throwing = {
  getItem: () => {
    throw new Error("denied");
  },
  setItem: () => {
    throw new Error("quota");
  },
};

describe("clampFontSize", () => {
  it("clamps below the minimum", () => expect(clampFontSize(7)).toBe(8));
  it("clamps above the maximum", () => expect(clampFontSize(33)).toBe(32));
  it("rounds to an integer", () => expect(clampFontSize(14.6)).toBe(15));
  it("falls back to default for a string", () => expect(clampFontSize("abc")).toBe(FONT_SIZE_DEFAULT));
  it("falls back to default for NaN", () => expect(clampFontSize(NaN)).toBe(FONT_SIZE_DEFAULT));
  it("falls back to default for Infinity", () => expect(clampFontSize(Infinity)).toBe(FONT_SIZE_DEFAULT));
  it("falls back to default for undefined", () => expect(clampFontSize(undefined)).toBe(FONT_SIZE_DEFAULT));
});

describe("mergeSettings", () => {
  it("clamps patched values and does not mutate the base", () => {
    const merged = mergeSettings(DEFAULT_SETTINGS, { terminal: { fontSize: 99 } });
    expect(merged.terminal.fontSize).toBe(32);
    expect(DEFAULT_SETTINGS.terminal.fontSize).toBe(14);
  });
});

describe("loadSettings", () => {
  it("returns defaults when nothing is stored", () => {
    expect(loadSettings(fakeStorage())).toEqual(DEFAULT_SETTINGS);
  });
  it("returns defaults for corrupt JSON", () => {
    expect(loadSettings(fakeStorage("{not json"))).toEqual(DEFAULT_SETTINGS);
  });
  it("replaces a non-numeric font size with the default", () => {
    const s = loadSettings(fakeStorage('{"terminal":{"fontSize":"big"}}'));
    expect(s.terminal.fontSize).toBe(14);
  });
  it("clamps an out-of-range font size", () => {
    const s = loadSettings(fakeStorage('{"terminal":{"fontSize":500}}'));
    expect(s.terminal.fontSize).toBe(32);
  });
  it("ignores unknown keys", () => {
    const s = loadSettings(fakeStorage('{"terminal":{"fontSize":18},"future":1}'));
    expect(s.terminal.fontSize).toBe(18);
  });
  it("returns defaults when storage throws", () => {
    expect(loadSettings(throwing)).toEqual(DEFAULT_SETTINGS);
  });
});

describe("saveSettings", () => {
  it("round-trips through loadSettings", () => {
    const storage = fakeStorage();
    saveSettings(mergeSettings(DEFAULT_SETTINGS, { terminal: { fontSize: 20 } }), storage);
    expect(loadSettings(storage).terminal.fontSize).toBe(20);
  });
  it("does not throw when storage throws", () => {
    expect(() => saveSettings(DEFAULT_SETTINGS, throwing)).not.toThrow();
  });
});
