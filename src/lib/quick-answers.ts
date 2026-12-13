/**
 * Answer-first Q&A blocks for English tool pages (GEO).
 * ToolPage injects these when no page-level `quickAnswer` is passed and the page is English.
 */
export interface ToolQuickAnswer {
  question: string;
  answer: string;
}

export const TOOL_QUICK_ANSWERS: Record<string, ToolQuickAnswer> = {
  "/channel-analyzer": {
    question: "How do I analyze any YouTube channel for free?",
    answer:
      "Paste an @handle, channel link or any video from the channel into the Channel Analyzer. You get subscribers, total views, video count, uploads in the last 90 days, a views-per-upload chart for the newest 50 public uploads, and the five most viewed of those — all from the official YouTube Data API, with the fetch time on the report.",
  },
  "/video-analyzer": {
    question: "How do I check the stats of any YouTube video?",
    answer:
      "Paste a watch, Shorts or youtu.be link into the Video Analyzer. It returns exact views, likes and comments, the publish time, length, whether it is a Short, and the uploading channel's public stats beside it — all from the official YouTube Data API, with the fetch time shown on the report.",
  },
  "/channel-comparison": {
    question: "How do I compare YouTube channels side by side?",
    answer:
      "Paste 2 to 4 channel @handles or links into the Channel Comparison tool. It lines up subscribers, total views, video count and recent upload activity from the official YouTube Data API so you can see who is bigger and who is posting more lately.",
  },
  "/channel-id-finder": {
    question: "How do I find a YouTube channel ID?",
    answer:
      "Paste an @handle, a channel link or any video from the channel. The Channel ID Finder returns the permanent 24-character ID starting with UC. It does an exact lookup through the official API, never a name search, so it cannot hand you a lookalike channel.",
  },
  "/monetization-checker": {
    question: "What are YouTube's monetization requirements right now?",
    answer:
      "Until 31 January 2027, ad revenue needs 1,000 subscribers plus 4,000 qualified watch hours in the last 365 days or 10 million Shorts views in the last 90 days. From 1 February 2027, new applicants need 8,000 watch hours or 20 million Shorts views (still with 1,000 subscribers). YouTube does not publish whether a channel is already monetized; this checker reports which public requirements a channel meets and what public signals suggest.",
  },
  "/outlier-finder": {
    question: "How do I find a channel's breakout videos?",
    answer:
      "Paste a channel into the Outlier Finder. It ranks the 10 most viewed of that channel's 50 newest public uploads, so recent hits stand out without lifetime totals hiding them.",
  },
  "/channel-age-checker": {
    question: "How do I see when a YouTube channel was created?",
    answer:
      "Paste the channel's @handle, URL or any of its video links into the tool above. You get the exact creation date and time from YouTube's official publishedAt field (UTC), plus the channel's age in years, months and days. On YouTube itself, the same day appears as \"Joined\" in the channel's About panel, without the exact time.",
  },
  "/video-upload-date-checker": {
    question: "How do I find the exact upload date of a YouTube video?",
    answer:
      "Paste any public video link into the tool above. It returns the exact publish date and time from YouTube's official API, the video's age, and both your local time and UTC so citations stay unambiguous. YouTube's own UI often shows only the day once you expand the description.",
  },
  "/comment-finder": {
    question: "How do I search YouTube comments on a video?",
    answer:
      "Paste a video link and the word, name or phrase to find. Comment Finder queries that video's public comments through the official API and can export matches to CSV. YouTube's own app and website have no real comment search on most devices.",
  },
  "/comment-picker": {
    question: "How do I pick a fair YouTube giveaway winner from comments?",
    answer:
      "Paste the video link into Comment Picker. It loads public comments and draws random winners with a shareable seed so anyone can verify the draw was fair — useful for giveaways and shout-outs.",
  },
  "/watch-time-calculator": {
    question: "How do I calculate YouTube watch time?",
    answer:
      "Watch time ≈ views × average view duration. This calculator does that math and shows how far you are from the 4,000 qualified watch-hour Partner Program line. Exact Studio watch hours stay private to the channel owner; anything here is an estimate from the numbers you enter.",
  },
  "/region-restriction-checker": {
    question: "How do I see where a YouTube video is blocked?",
    answer:
      "Paste a video link into the Region Restriction Checker. It lists countries where the video is blocked or allowed, and whether embedding is enabled, from YouTube's official regionRestriction and embeddable fields.",
  },
  "/timestamp-link-generator": {
    question: "How do I make a YouTube link that starts at a specific time?",
    answer:
      "Paste a video link and the start time (or hours, minutes and seconds). The Timestamp Link Generator builds a watch URL with a t= parameter so the video opens at that exact second.",
  },
  "/video-id-extractor": {
    question: "How do I get the video ID from a YouTube URL?",
    answer:
      "Paste any watch, Shorts, youtu.be, embed or live URL. The Video ID Extractor returns the 11-character video ID YouTube uses internally.",
  },
  "/playlist-id-finder": {
    question: "How do I find a YouTube playlist ID?",
    answer:
      "Paste a playlist link. The Playlist ID Finder extracts the playlist ID (usually starting with PL) so you can use it in apps, embeds or the API.",
  },
  "/url-cleaner": {
    question: "How do I remove tracking from a YouTube link?",
    answer:
      "Paste any YouTube URL into the URL Cleaner. It strips parameters such as si= and feature= while keeping the video or channel identity, so you can share a short clean link.",
  },
  "/shorts-link-converter": {
    question: "How do I convert a YouTube Shorts link to a normal watch URL?",
    answer:
      "Paste a /shorts/ or /watch URL. The Shorts Link Converter turns Shorts links into normal watch URLs and back; both point at the same video ID.",
  },
  "/embed-code-generator": {
    question: "How do I get embed code for a YouTube video?",
    answer:
      "Paste a video link into the Embed Code Generator. It outputs a responsive iframe, with optional start time and youtube-nocookie.com privacy mode, ready to paste into a site or LMS.",
  },
  "/thumbnail-tools/thumbnail-downloader": {
    question: "How do I download a YouTube thumbnail in full size?",
    answer:
      "Paste a video link into the Thumbnail Downloader. It lists every public size YouTube hosts for that video, including maxres (often 1280×720) when available, from the video's official thumbnail URLs — no signup, no browser extension.",
  },
  "/thumbnail-tools/thumbnail-tester": {
    question: "How do I preview a YouTube thumbnail before uploading?",
    answer:
      "Upload or paste your thumbnail into the Thumbnail Tester. It shows feed, search, sidebar and mobile mockups so you can check crop and text readability before you publish.",
  },
  "/thumbnail-tools/thumbnail-size-checker": {
    question: "What size should a YouTube thumbnail be?",
    answer:
      "YouTube recommends 1280×720 (16:9), under 2 MB, as JPEG, PNG, GIF or BMP. The Thumbnail Size Checker reads your file and reports dimensions, aspect ratio and file size against that target.",
  },
  "/thumbnail-tools/thumbnail-a-b-preview": {
    question: "How do I compare two YouTube thumbnails?",
    answer:
      "Drop two thumbnail versions into the A/B Preview. It places them side by side at feed and mobile sizes so you can judge which is clearer before uploading.",
  },
  "/thumbnail-tools/profile-picture-downloader": {
    question: "How do I download a YouTube channel profile picture?",
    answer:
      "Paste a channel @handle or link. The Profile Picture Downloader fetches the public avatar at 176, 400 or 800 pixels from the channel's official thumbnail URLs.",
  },
  "/thumbnail-tools/banner-downloader": {
    question: "How do I download a YouTube channel banner?",
    answer:
      "Paste a channel @handle or link. The Banner Downloader returns the full banner image plus TV, desktop, tablet and mobile crops from the channel's branding settings.",
  },
  "/seo-tools/tag-extractor": {
    question: "How do I see the tags on a YouTube video?",
    answer:
      "Paste a video link into the Tag Extractor. It shows the tags, title keywords and description hashtags available from the official API for that public video.",
  },
  "/seo-tools/channel-tag-extractor": {
    question: "How do I see a YouTube channel's hidden keywords?",
    answer:
      "Paste a channel into the Channel Tag Extractor. It reads the channel keywords field creators set in Studio — those keywords do not appear on the public channel page.",
  },
  "/seo-tools/tag-generator": {
    question: "How do I generate YouTube tags under the character limit?",
    answer:
      "Enter your topic into the Tag Generator. It builds a tag list that stays under YouTube's 500-character tag limit so you can paste it straight into Studio.",
  },
  "/seo-tools/title-generator": {
    question: "How do I get YouTube title ideas?",
    answer:
      "Describe your video topic in the Title Generator. It suggests title ideas and checks length against desktop and mobile truncation so the important words stay visible.",
  },
  "/seo-tools/title-checker": {
    question: "How long can a YouTube title be before it truncates?",
    answer:
      "Paste your title into the Title Checker. It counts characters and previews where the title cuts off on desktop search versus mobile, so you can front-load the keywords that matter.",
  },
  "/seo-tools/description-generator": {
    question: "How do I write a YouTube description quickly?",
    answer:
      "Enter your topic in the Description Generator. It drafts a description with a strong opening hook, optional timestamps and link placeholders you can edit before publishing.",
  },
  "/seo-tools/hashtag-generator": {
    question: "How do I find hashtags for a YouTube video?",
    answer:
      "Enter your topic into the Hashtag Generator. It suggests relevant hashtags you can place in the title or description; YouTube treats those as discoverable topic signals.",
  },
  "/seo-tools/video-seo-score": {
    question: "How do I check a YouTube video's SEO?",
    answer:
      "Paste a public video link into Video SEO Score. It scores metadata against a fixed checklist (title, description, tags, thumbnail presence) and lists concrete fixes.",
  },
  "/revenue-calculator": {
    question: "How much can YouTube pay per view?",
    answer:
      "No outside tool can see real revenue. This Revenue Calculator estimates a low–mid–high range from views, niche and audience country using a published CPM table on the methodology page — always a range, never one exact figure.",
  },
  "/revenue-calculator/shorts-revenue-calculator": {
    question: "How do I estimate YouTube Shorts earnings?",
    answer:
      "Enter Shorts views into the Shorts Revenue Calculator. It estimates Creator Pool earnings as a range from stated pool assumptions and labels every number as a channelpeeker estimate.",
  },
  "/revenue-calculator/channel-earnings-estimator": {
    question: "How do I estimate a YouTube channel's earnings?",
    answer:
      "Paste a channel into the Channel Earnings Estimator. It builds a low–mid–high range from recent public views and niche RPM assumptions published on the methodology page.",
  },
  "/revenue-calculator/sponsorship-rate-calculator": {
    question: "How much should I charge for a YouTube sponsorship?",
    answer:
      "Enter your average views into the Sponsorship Rate Calculator. It suggests a price band using common CPM-style sponsor formulas — a quote to start from, not a market guarantee.",
  },
  "/revenue-calculator/rpm-cpm-calculator": {
    question: "What is the difference between RPM and CPM on YouTube?",
    answer:
      "CPM is what advertisers pay per thousand views; RPM is what the creator earns per thousand views after YouTube's cut. This calculator converts between them and shows a typical creator share.",
  },
  "/revenue-calculator/live-stream-earnings-calculator": {
    question: "How do I estimate YouTube live stream earnings?",
    answer:
      "Enter viewers, duration and tip assumptions into the Live Stream Earnings Calculator. It estimates income from ads, Super Chat and memberships with platform cuts stated in the assumptions.",
  },
  "/transcript-tools/transcript-extractor": {
    question: "How do I turn a YouTube transcript into text or SRT?",
    answer:
      "Paste a caption or transcript into the Transcript Extractor. It converts the text into plain text, SRT or VTT. It does not fetch private captions automatically — you paste what you have.",
  },
  "/transcript-tools/transcript-summarizer": {
    question: "How do I summarize a YouTube transcript?",
    answer:
      "Paste a transcript into the Transcript Summarizer. It produces an AI summary and key points, clearly labeled as generated text rather than YouTube data.",
  },
  "/transcript-tools/timestamp-generator": {
    question: "How do I make YouTube chapter timestamps from a transcript?",
    answer:
      "Paste a transcript into the Timestamp Generator. It builds chapter lines in YouTube's 0:00 format so you can paste them into the video description.",
  },
  "/keyword-tools/keyword-research": {
    question: "How do I research YouTube keywords for free?",
    answer:
      "Enter a seed term into Keyword Research. It expands YouTube search suggestions with A–Z and question modifiers and does not invent fake search volumes.",
  },
  "/keyword-tools/keyword-difficulty": {
    question: "How hard is it to rank for a YouTube keyword?",
    answer:
      "Enter a keyword into Keyword Difficulty. It scores how strong the channels already ranking for that term are, using public subscriber and view signals — not a private keyword database.",
  },
  "/keyword-tools/related-keywords": {
    question: "How do I find related YouTube keywords?",
    answer:
      "Enter a topic into Related Keywords. It lists related phrases from YouTube's own search suggestions (autocomplete), not from a scraped keyword inventory.",
  },
  "/keyword-tools/long-tail-finder": {
    question: "How do I find long-tail YouTube keywords?",
    answer:
      "Enter a seed into the Long-tail Finder. It pulls longer, more specific phrases from YouTube search suggestions so you can target less crowded queries.",
  },
};
