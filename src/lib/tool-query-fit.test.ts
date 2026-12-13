/**
 * Behaviour under test: TOOL_QUERY_FIT covers every live tool missing from the
 * page-1 SERP sample with unique long FAQ answers; SERP-present tools (incl.
 * Channel Age Checker) stay unpatched. Existing peer: quick-answers.test.ts,
 * tool-depth.test.ts. User: "go ahead now" on query-fit upgrades vs leaders.
 */
import { describe, expect, it } from "vitest";
import { tools } from "./tools";
import { TOOL_QUERY_FIT } from "./tool-query-fit";

/** Tools already present in the latest page-1 SERP sample — no query-fit pack required. */
const SERP_PRESENT = new Set([
  "/channel-age-checker",
  "/revenue-calculator/live-stream-earnings-calculator",
  "/keyword-tools/keyword-difficulty",
  "/keyword-tools/long-tail-finder",
]);

describe("TOOL_QUERY_FIT", () => {
  const live = tools.filter((t) => t.status === "live");
  const missing = live.filter((t) => !SERP_PRESENT.has(t.path));

  it("covers every live tool missing from the SERP sample", () => {
    for (const t of missing) {
      expect(TOOL_QUERY_FIT[t.path], `missing query-fit for ${t.path}`).toBeTruthy();
    }
  });

  it("does not override SERP-present tools (Age Checker protected)", () => {
    for (const path of SERP_PRESENT) {
      expect(TOOL_QUERY_FIT[path], `unexpected query-fit for ${path}`).toBeUndefined();
    }
  });

  it("keeps FAQ answers unique and long enough", () => {
    const seen = new Set<string>();
    for (const [path, pack] of Object.entries(TOOL_QUERY_FIT)) {
      expect(pack.faqs.length).toBeGreaterThanOrEqual(5);
      expect(pack.sections.length).toBeGreaterThanOrEqual(2);
      expect(pack.wedge.length).toBeGreaterThan(20);
      for (const f of pack.faqs) {
        expect(f.a.length, `${path} short answer: ${f.q}`).toBeGreaterThanOrEqual(90);
        const key = f.a.slice(0, 100);
        expect(seen.has(key), `duplicated answer prefix on ${path}: ${f.q}`).toBe(false);
        seen.add(key);
      }
    }
  });
});
