import { describe, expect, it } from "vitest";
import { TOOL_QUICK_ANSWERS } from "./quick-answers";
import { liveTools } from "./tools";

describe("TOOL_QUICK_ANSWERS", () => {
  it("covers every live tool", () => {
    for (const t of liveTools()) {
      const qa = TOOL_QUICK_ANSWERS[t.path];
      expect(qa, `missing quick answer for ${t.path}`).toBeTruthy();
      expect(qa.question.endsWith("?"), `${t.path} question should end with ?`).toBe(true);
      expect(qa.answer.length, `${t.path} answer too short`).toBeGreaterThan(40);
    }
  });

  it("has no orphan paths", () => {
    const live = new Set(liveTools().map((t) => t.path));
    for (const path of Object.keys(TOOL_QUICK_ANSWERS)) {
      expect(live.has(path), `orphan quick answer for ${path}`).toBe(true);
    }
  });
});
