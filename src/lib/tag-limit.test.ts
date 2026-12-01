import { describe, expect, it } from "vitest";
import { tagCharacters, tagCost } from "./tag-limit";

describe("tag character counting (YouTube Data API rule)", () => {
  it("matches the API docs' own example", () => {
    expect(tagCost("Foo-Baz")).toBe(7);
    expect(tagCost("Foo Baz")).toBe(9);
  });
  it("counts commas between tags", () => {
    expect(tagCharacters(["Foo-Baz", "Foo Baz"])).toBe(7 + 9 + 1);
    expect(tagCharacters(["one"])).toBe(3);
    expect(tagCharacters([])).toBe(0);
  });
});
