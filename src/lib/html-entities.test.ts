import { describe, expect, it } from "vitest";
import { decodeEntities } from "./html-entities";

describe("decodeEntities", () => {
  it("decodes the entities search.list uses in titles", () => {
    expect(decodeEntities("Tom &amp; Jerry: &quot;Best&quot; of 2026")).toBe('Tom & Jerry: "Best" of 2026');
    expect(decodeEntities("Don&#39;t Stop &#x27;Til")).toBe("Don't Stop 'Til");
  });
  it("leaves plain text and unknown entities alone", () => {
    expect(decodeEntities("No entities here")).toBe("No entities here");
    expect(decodeEntities("a &bogus; b & c")).toBe("a &bogus; b & c");
  });
  it("decodes only once", () => {
    expect(decodeEntities("&amp;amp;")).toBe("&amp;");
  });
});
