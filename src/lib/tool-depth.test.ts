import { describe, expect, it } from "vitest";
import { TOOL_DEPTH, getToolDepth } from "./tool-depth";
import { TOOL_QUERY_FIT } from "./tool-query-fit";
import { getTool, liveTools } from "./tools";

const PROTECTED = new Set(["/channel-age-checker"]);

describe("TOOL_DEPTH", () => {
  it("covers every live tool with a complete pack", () => {
    for (const t of liveTools()) {
      const pack = getToolDepth(t.path);
      expect(pack, `missing depth pack for ${t.path}`).toBeTruthy();
      if (!pack) continue;
      expect(pack.faqs.length, `${t.path} needs ≥3 tool-specific FAQs`).toBeGreaterThanOrEqual(3);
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

  it("never repeats an answer on the same page", () => {
    for (const [path, pack] of Object.entries(TOOL_DEPTH)) {
      // Channel Age Checker ranks on page 1 and its pack is protected (additive changes only; see docs/GEO-DEPLOY-GUIDE.md).
      if (PROTECTED.has(path)) continue;
      const answers = [...pack.faqs, ...(TOOL_QUERY_FIT[path]?.faqs ?? [])].map((f) => f.a);
      const dupes = answers.filter((a, i) => answers.indexOf(a) !== i);
      expect(dupes, `${path} repeats an FAQ answer`).toEqual([]);
    }
  });

  it("keeps site-wide questions out of tool packs (they live in GENERAL_FAQS on /tools)", () => {
    // Same answer on many tools with only the tool name swapped reads as mass-produced copy.
    const byTemplate = new Map<string, Set<string>>();
    for (const [path, pack] of Object.entries(TOOL_DEPTH)) {
      const name = getTool(path).name;
      for (const f of [...pack.faqs, ...(TOOL_QUERY_FIT[path]?.faqs ?? [])]) {
        const template = f.a.split(`https://channelpeeker.com${path}`).join("<URL>").split(name).join("<TOOL>").split(name.toLowerCase()).join("<TOOL>");
        if (!byTemplate.has(template)) byTemplate.set(template, new Set());
        byTemplate.get(template)!.add(path);
      }
    }
    const widespread = [...byTemplate].filter(([, paths]) => paths.size >= 40).map(([t]) => t);
    expect(widespread).toEqual([]);
  });

  it("has no orphan paths", () => {
    const live = new Set(liveTools().map((t) => t.path));
    for (const path of Object.keys(TOOL_DEPTH)) {
      expect(live.has(path), `orphan depth pack for ${path}`).toBe(true);
    }
  });
});
