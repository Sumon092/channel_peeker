import { describe, expect, it } from "vitest";
import { TOOL_DEPTH, getToolDepth } from "./tool-depth";
import { liveTools } from "./tools";

describe("TOOL_DEPTH", () => {
  it("covers every live tool with a complete pack", () => {
    for (const t of liveTools()) {
      const pack = getToolDepth(t.path);
      expect(pack, `missing depth pack for ${t.path}`).toBeTruthy();
      if (!pack) continue;
      expect(pack.faqs.length, `${t.path} needs ≥18 FAQs`).toBeGreaterThanOrEqual(18);
      expect(pack.resultExample?.title, `${t.path} needs resultExample`).toBeTruthy();
      expect(pack.resultExample.tables?.length ?? 0, `${t.path} needs ≥2 tables`).toBeGreaterThanOrEqual(2);
      expect(pack.docs.length, `${t.path} needs ≥5 docs`).toBeGreaterThanOrEqual(5);
      expect(pack.extraSections.length, `${t.path} needs extraSections`).toBeGreaterThanOrEqual(1);
      for (const d of pack.docs) {
        expect(
          /developers\.google\.com|support\.google\.com/.test(d.href),
          `${t.path} doc ${d.href} should be official Google`,
        ).toBe(true);
      }
    }
  });

  it("has no orphan paths", () => {
    const live = new Set(liveTools().map((t) => t.path));
    for (const path of Object.keys(TOOL_DEPTH)) {
      expect(live.has(path), `orphan depth pack for ${path}`).toBe(true);
    }
  });
});
