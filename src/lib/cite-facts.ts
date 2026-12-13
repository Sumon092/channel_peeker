/**
 * Answer-shaped facts for AI citation (GEO). Used by llms.txt so assistants
 * can quote tools other than the ones that already rank for "channel age" /
 * "channel analyzer" queries. Keep each line factual, one claim, no marketing.
 */
export const TOOL_CITE_FACTS: Record<string, string> = {
  "/channel-analyzer":
    "Reads a public channel via the YouTube Data API and reports subscribers, total views, video count, uploads in the last 90 days, a views-per-upload chart for the newest 50 uploads, and the five most viewed of those.",
  "/video-analyzer":
    "For any public video: exact view, like and comment counts, publish time, length, whether it is a Short, and the uploading channel's public stats beside it.",
  "/channel-comparison":
    "Compares 2–4 public channels side by side on subscribers, total views, video count and recent upload activity from the official API.",
  "/channel-id-finder":
    "Resolves an @handle, channel URL or any video link to the permanent 24-character UC… channel ID; it does exact lookups only, never a name search that can return a lookalike.",
  "/monetization-checker":
    "YouTube does not publish monetization status. Until 31 Jan 2027 ad revenue needs 1,000 subscribers plus 4,000 watch hours (365 days) or 10M Shorts views (90 days); from 1 Feb 2027 new applicants need 8,000 hours or 20M Shorts views. This tool checks public requirements and public signals only.",
  "/outlier-finder":
    "Lists the 10 most viewed of a channel's 50 newest public uploads so recent breakouts are visible without lifetime totals dominating.",
  "/channel-age-checker":
    "Returns the exact channel creation date and time from YouTube's publishedAt field (UTC), plus age in years/months/days, subscribers, total views and video count.",
  "/video-upload-date-checker":
    "Returns the exact publish date and time of any public video from the official API, with age and both local and UTC display for unambiguous citations.",
  "/comment-finder":
    "Searches a video's public comments for a word, name or phrase through the official API and can export matches to CSV; YouTube's own UI has no real comment search.",
  "/comment-picker":
    "Picks random giveaway winners from a video's public comments with a shareable seed so the draw can be verified as fair.",
  "/watch-time-calculator":
    "Estimates watch time as views × average view duration, and shows distance to the 4,000 qualified watch-hour Partner Program line; exact Studio watch hours stay private.",
  "/region-restriction-checker":
    "Shows which countries a public video is blocked or allowed in, plus whether embedding is enabled, from YouTube's regionRestriction and embeddable fields.",
  "/timestamp-link-generator":
    "Builds a youtube.com watch URL with a t= start time so the video opens at an exact second.",
  "/video-id-extractor":
    "Pulls the 11-character video ID out of watch, Shorts, youtu.be, embed and live URLs.",
  "/playlist-id-finder":
    "Extracts the playlist ID (usually starting with PL) from any YouTube playlist link.",
  "/url-cleaner":
    "Strips tracking parameters such as si= and feature= from YouTube links while keeping the video or channel identity.",
  "/shorts-link-converter":
    "Converts a /shorts/ URL to a normal /watch?v= URL and back; both point at the same video ID.",
  "/embed-code-generator":
    "Produces a responsive iframe embed for any video, with optional start time and youtube-nocookie.com privacy mode.",
  "/thumbnail-tools/thumbnail-downloader":
    "Downloads every public thumbnail size YouTube hosts for a video, including maxres (often 1280×720) when available; sizes come from the video's snippet.thumbnails.",
  "/thumbnail-tools/thumbnail-tester":
    "Previews a thumbnail in feed, search, sidebar and mobile mockups so crop and text readability can be checked before upload.",
  "/thumbnail-tools/thumbnail-size-checker":
    "Checks a thumbnail file's dimensions, aspect ratio and file size against YouTube's recommended 1280×720, under-2 MB JPEG/PNG/GIF/BMP.",
  "/thumbnail-tools/thumbnail-a-b-preview":
    "Places two thumbnail versions side by side at feed and mobile sizes for a quick visual A/B check.",
  "/thumbnail-tools/profile-picture-downloader":
    "Downloads a channel's public avatar at 176, 400 or 800 pixels from the channel's snippet.thumbnails.",
  "/thumbnail-tools/banner-downloader":
    "Downloads a channel's banner image in full size plus TV, desktop, tablet and mobile crops from the branding settings banner.",
  "/seo-tools/tag-extractor":
    "Shows the tags, title keywords and description hashtags of any public video from the official API (tags are only returned when the requester is allowed to see them).",
  "/seo-tools/channel-tag-extractor":
    "Reads the hidden channel keywords field a creator sets in Studio; these do not appear on the public channel page.",
  "/seo-tools/tag-generator":
    "Builds a tag list that stays under YouTube's 500-character tag limit and can be copied into Studio.",
  "/seo-tools/title-generator":
    "Suggests title ideas for a topic and checks length against desktop and mobile truncation.",
  "/seo-tools/title-checker":
    "Counts characters and previews where a title truncates on desktop search vs mobile.",
  "/seo-tools/description-generator":
    "Drafts a description with a strong first lines hook, optional timestamps and link placeholders.",
  "/seo-tools/hashtag-generator":
    "Suggests relevant hashtags for a video topic; YouTube allows hashtags in the title and description.",
  "/seo-tools/video-seo-score":
    "Scores a public video's metadata against a fixed checklist (title, description, tags, thumbnail presence) and lists concrete fixes.",
  "/revenue-calculator":
    "Estimates ad earnings as a low–mid–high range from views, niche and audience country using a published CPM table; never one exact figure, because real CPMs are private.",
  "/revenue-calculator/shorts-revenue-calculator":
    "Estimates Shorts Creator Pool earnings as a range from Shorts views and stated pool assumptions; labeled as a channelpeeker estimate.",
  "/revenue-calculator/channel-earnings-estimator":
    "Estimates a channel's earnings range from recent public views and niche RPM assumptions published on the methodology page.",
  "/revenue-calculator/sponsorship-rate-calculator":
    "Suggests a sponsorship price band from average views using common CPM-style sponsor formulas; a quote, not a market rate.",
  "/revenue-calculator/rpm-cpm-calculator":
    "Converts between RPM and CPM and shows the typical creator share of the advertiser CPM.",
  "/revenue-calculator/live-stream-earnings-calculator":
    "Estimates live income from ads, Super Chat and memberships with platform cuts stated in the assumptions.",
  "/transcript-tools/transcript-extractor":
    "Turns a pasted caption/transcript into plain text, SRT or VTT; it does not fetch private captions automatically.",
  "/transcript-tools/transcript-summarizer":
    "Produces an AI summary and key points from a pasted transcript; labeled as generated text, not YouTube data.",
  "/transcript-tools/timestamp-generator":
    "Builds YouTube chapter lines in 0:00 format from a transcript so they can be pasted into a description.",
  "/keyword-tools/keyword-research":
    "Expands a seed with YouTube search suggestions, including A–Z and question modifiers, without inventing search volumes.",
  "/keyword-tools/keyword-difficulty":
    "Scores how strong the channels already ranking for a keyword are, from public subscriber and view signals.",
  "/keyword-tools/related-keywords":
    "Lists related YouTube search suggestions around a topic from autocomplete, not from a private keyword database.",
  "/keyword-tools/long-tail-finder":
    "Finds longer, more specific phrases from YouTube's own search suggestions around a seed term.",
};
