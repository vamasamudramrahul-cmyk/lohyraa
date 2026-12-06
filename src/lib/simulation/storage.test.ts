import { describe, expect, it } from "vitest";
import { readJson, writeJson } from "./storage";

describe("browser-local simulation persistence", () => {
  it("restores and normalizes saved JSON", () => {
    const storage = { getItem: () => JSON.stringify({ count: 3 }) };
    expect(readJson(storage, "demo", { count: 0 }, value => value as { count: number })).toEqual({ value: { count: 3 }, ok: true });
  });
  it("returns the fallback when storage access throws", () => {
    const storage = { getItem: () => { throw new Error("blocked"); } };
    expect(readJson(storage, "demo", { count: 0 }, value => value as { count: number })).toEqual({ value: { count: 0 }, ok: false });
  });
  it("returns the fallback for malformed JSON", () => {
    const storage = { getItem: () => "{" };
    expect(readJson(storage, "demo", "seed", value => String(value))).toEqual({ value: "seed", ok: false });
  });
  it("reports successful writes", () => {
    let saved = "";
    expect(writeJson({ setItem: (_key, value) => { saved = value; } }, "demo", { count: 4 })).toBe(true);
    expect(saved).toBe('{"count":4}');
  });
  it("reports quota or permission failures instead of hiding them", () => {
    expect(writeJson({ setItem: () => { throw new Error("quota exceeded"); } }, "demo", {})).toBe(false);
  });
});
