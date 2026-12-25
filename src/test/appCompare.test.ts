import { describe, expect, it } from "vitest";
import { APPS, FEATURES, defaultAnswers, rank, type Phase } from "@/lib/appCompare";

describe.each(["pregnancy", "baby"] as Phase[])("App-Vergleich %s", (phase) => {
  it("kennt nur definierte Funktionen und eindeutige Apps", () => {
    const ids = APPS[phase].map((a) => a.id);
    expect(new Set(ids).size).toBe(15);
    for (const app of APPS[phase]) for (const key of Object.keys(app.features)) expect(FEATURES[phase]).toHaveProperty(key);
  });

  it("bewertet nur nach Fakten, nicht nach Name", () => {
    const before = rank(defaultAnswers(phase)).map((r) => r.total);
    const app = APPS[phase].find((a) => a.id === "moonli")!;
    app.id = "anders";
    const after = rank(defaultAnswers(phase)).map((r) => r.total);
    app.id = "moonli";
    expect(after).toEqual(before);
  });

  it("empfiehlt keine App, die es noch nicht gibt", () => {
    expect(rank(defaultAnswers(phase)).some((r) => r.app.comingSoon)).toBe(false);
  });

  it("filtert Sprache, Abo-Zwang und TK", () => {
    const list = rank({ ...defaultAnswers(phase), germanOnly: true, freeOnly: true, tk: false });
    expect(list.length).toBeGreaterThan(5);
    expect(list.every((r) => r.app.german && r.app.model !== "subscription" && !r.app.tkOnly)).toBe(true);
    expect(list.every((r) => r.total >= 0 && r.total <= 100)).toBe(true);
  });
});
