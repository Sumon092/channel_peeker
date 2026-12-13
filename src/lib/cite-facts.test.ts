import { describe, expect, it } from "vitest";
import { TOOL_CITE_FACTS } from "./cite-facts";
import { liveTools } from "./tools";

/** Behaviour: every live tool has a cite fact for llms.txt GEO. Module: cite-facts.ts. Existing tests: none for this module. User: fix AI citations for tools beyond analyzer/age. */
describe("TOOL_CITE_FACTS", () => {
  it("covers every live tool with a non-empty cite line", () => {
    for (const t of liveTools()) {
      const cite = TOOL_CITE_FACTS[t.path];
      expect(cite, `missing cite for ${t.path}`).toBeTruthy();
      expect(cite!.length, `${t.path} cite too short`).toBeGreaterThan(40);
    }
  });

  it("has no orphan paths", () => {
    const live = new Set(liveTools().map((t) => t.path));
    for (const path of Object.keys(TOOL_CITE_FACTS)) {
      expect(live.has(path), `orphan cite for ${path}`).toBe(true);
    }
  });
});
