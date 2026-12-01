/** YouTube allows at most 500 characters of tags per video. */
export const TAG_LIMIT = 500;

/**
 * Characters one tag uses toward the limit. Per the YouTube Data API (videos resource, snippet.tags),
 * a tag containing a space is treated as if wrapped in quotation marks, and those 2 marks count.
 */
export function tagCost(tag: string): number {
  return tag.length + (tag.includes(" ") ? 2 : 0);
}

/** Characters a whole list uses: every tag's cost plus one comma between each pair. */
export function tagCharacters(tags: readonly string[]): number {
  return tags.reduce((sum, t) => sum + tagCost(t), 0) + Math.max(0, tags.length - 1);
}
