/**
 * Questions that apply to every tool. Answered once on /tools#faq instead of being
 * repeated, name-swapped, on each tool page (which read as mass-produced copy).
 * Tool pages link here from their FAQ section.
 */

export interface GeneralFaq {
  q: string;
  a: string;
  link?: { text: string; href: string };
}

export const GENERAL_FAQ_ANCHOR = "faq";

export const GENERAL_FAQS: GeneralFaq[] = [
  {
    q: "Are channelpeeker's tools free?",
    a: "Yes. Every tool is free to use and works without an account.",
  },
  {
    q: "Do I need to sign in with YouTube or Google?",
    a: "No. The tools read public YouTube data or numbers you type in. Nothing asks for your YouTube or Google login, and a channel's private Studio analytics stay with its owner.",
  },
  {
    q: "Do I need my own YouTube API key?",
    a: "No. channelpeeker requests public data from YouTube's official Data API for you.",
  },
  {
    q: "Is channelpeeker part of YouTube or Google?",
    a: "No. channelpeeker is independent and is not affiliated with, endorsed by or sponsored by YouTube or Google.",
  },
  {
    q: "How is this different from YouTube Studio?",
    a: "Studio shows a channel's owner their private analytics, such as revenue and watch time. channelpeeker works with public data, so you can check any channel, or with numbers you copy from Studio yourself.",
  },
  {
    q: "How accurate are the results?",
    a: "Figures read from YouTube, such as subscriber counts, views and upload dates, are YouTube's own public data at the time of the lookup. Estimates, such as earnings, are labeled as estimates, and our methodology page explains how they're calculated.",
    link: { text: "methodology page", href: "/methodology" },
  },
  {
    q: "How fresh is the data?",
    a: "YouTube responses are cached for a short time so repeat lookups are fast: channel statistics for up to 6 hours and video statistics for 2 to 12 hours. Our data policy lists every cache period.",
    link: { text: "data policy", href: "/data-policy" },
  },
  {
    q: "Do you keep a history of what I search for?",
    a: "No search history is kept for you. The Monetization Checker remembers your last few checks in your own browser so you can reopen them; clearing your browser's site data removes them. Cached YouTube data is handled as our data policy describes.",
    link: { text: "data policy", href: "/data-policy" },
  },
  {
    q: "Is there a usage limit?",
    a: "Yes, to protect the site's YouTube API quota: tools that look up YouTube data allow 30 lookups an hour per visitor, and AI tools allow 10 runs a day. Calculators that only use the numbers you type have no limit. If YouTube's daily quota for the site runs out, lookups pause until it resets at midnight Pacific time.",
  },
  {
    q: "Can the tools read private or deleted channels and videos?",
    a: "No. Private, deleted and terminated channels and videos aren't available through YouTube's public API, so a tool tells you it can't find them rather than guessing.",
  },
  {
    q: "A tool can't find my channel or video. What should I check?",
    a: "Check the link first. Full channel links, @handles and video links work. Old /c/ custom URLs often don't, so use the @handle or a video link instead. If the channel or video is private or deleted, there's nothing public to read.",
  },
  {
    q: "Do the tools work on a phone?",
    a: "Yes. Every tool works in a mobile browser. In the YouTube app, tap Share, then Copy link, and paste it into the tool.",
  },
  {
    q: "How should I cite a result?",
    a: "Link to the tool page and give the date and time of your lookup, because public counts change.",
  },
];
