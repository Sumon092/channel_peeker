import type { UnitWords } from "@/lib/channel-age";
import type { ParseErrorCode } from "@/lib/youtube/parse-input";

/**
 * Every user-facing string inside the interactive widgets, so localized pages
 * have no English UI. Widgets read these via useI18n(); English pages get the
 * EN defaults (no provider needed), locale pages get their translation from
 * src/locales/widgets/. Templates use {name} placeholders — see fmt().
 */

/** Replaces {key} tokens in a template. Missing keys render as-is for debuggability. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (m, k: string) => (Object.hasOwn(vars, k) ? String(vars[k]) : m));
}

export interface WidgetStrings {
  working: string;
  tryLabel: string;
  copy: string;
  copied: string;
  copyFailed: string;
  download: string;
  opensInNewTab: string;
  /** {date} */
  fetchedAt: string;
  optional: string;
  networkError: string;
  genericError: string;
  parseErrors: Record<ParseErrorCode, string>;
  /** Exact English server error message → localized. Unknown messages pass through. */
  serverErrors: Record<string, string>;
  videoInputLabel: string;
  videoPlaceholder: string;
  channelInputLabel: string;
  channelPlaceholder: string;
  exampleVideoLink: string;

  picker: {
    inputLabel: string;
    submit: string;
    loading: string;
    /** {n} */
    loaded: string;
    /** {n} */
    commentsLoaded: string;
    hasMoreNote: string;
    mustContain: string;
    keywordPlaceholder: string;
    winnersLabel: string;
    onePerPerson: string;
    winnerOne: string;
    winnerMany: string;
    /** {n} */
    entriesReadyOne: string;
    entriesReadyMany: string;
    drawing: string;
    drawAgain: string;
    pickWinnerOne: string;
    pickWinnerMany: string;
    copyAnnouncement: string;
    /** {title} {winners} {n} */
    announcement: string;
    /** {source} — fairSourceNewest or the comment count */
    fairNote: string;
    fairSourceNewest: string;
  };

  finder: {
    searchLabel: string;
    searchPlaceholder: string;
    sortLabel: string;
    sortTop: string;
    sortNew: string;
    submit: string;
    searching: string;
    searchingStatus: string;
    /** {n} */
    foundOne: string;
    foundMany: string;
    /** {n} */
    commentsOnVideo: string;
    countUnavailable: string;
    /** {q} */
    showingMatches: string;
    noMatch: string;
    noneFound: string;
    /** {n} */
    countSummaryOne: string;
    countSummaryMany: string;
    countSummaryMatchedOne: string;
    countSummaryMatchedMany: string;
    downloadCsv: string;
    /** {n} */
    likesOne: string;
    likesMany: string;
    repliesOne: string;
    repliesMany: string;
  };

  thumbs: {
    modeLabel: string;
    single: string;
    /** {n} */
    bulk: string;
    inputLabel: string;
    submit: string;
    exampleMusic: string;
    exampleShort: string;
    notVideo: string;
    bulkLabel: string;
    bulkEmpty: string;
    /** {max} {n} */
    bulkTooMany: string;
    /** {n} {max} */
    linksCount: string;
    bulkSubmit: string;
    /** {n} */
    skippedOne: string;
    skippedMany: string;
    exportCsv: string;
    /** {id} */
    noThumbs: string;
    watchOnYouTube: string;
    noHd: string;
    copyLink: string;
    /** {title} */
    thumbnailAlt: string;
    thumbnailAltFallback: string;
    /** {id} */
    videoFallback: string;
    /** Localized names for the API's stable size keys; unknown keys fall back to the server label. */
    sizeLabels: Record<string, string>;
  };

  banner: {
    submit: string;
    looking: string;
    /** {title} */
    found: string;
    /** {title} */
    none: string;
    /** {label} */
    open: string;
    copyUrl: string;
    /** {label} */
    copyUrlFor: string;
    saveHint: string;
    sizes: { tv: string; desktop2x: string; tablet: string; desktop: string; source: string };
    /** {title} */
    bannerAlt: string;
  };

  monetization: {
    submit: string;
    /** {subs} {videos} */
    channelMeta: string;
    noHandle: string;
    hiddenByCreator: string;
    tiers: Record<"fan" | "ad", { title: string; unlocks: string }>;
    tierVerdicts: Record<"met" | "partial" | "not_yet" | "unclear", { title: string; body: string }>;
    statusSr: Record<"pass" | "warn" | "fail" | "unknown", string>;
    estimateNote: string;
    notPublic: string;
    checks: {
      subscribers: {
        fanLabel: string;
        adLabel: string;
        hiddenValue: string;
        hiddenDetail: string;
        /** 500–999: meets the 500 level, where a country offers it */
        fanPassStarterDetail: string;
        /** 1,000+: clears fan funding everywhere */
        fanPassFullDetail: string;
        fanFailDetail: string;
        adPassDetail: string;
        adFailDetail: string;
      };
      /** {name} in pass/fail details (English adds "the" where needed) */
      country: { label: string; notSetValue: string; notSetDetail: string; passDetail: string; failDetail: string };
      /** {n} in uploadsMany/uploadsCapped */
      uploads: {
        label: string;
        uploadsOne: string;
        uploadsMany: string;
        uploadsCapped: string;
        noVideosValue: string;
        noVideosDetail: string;
        passDetail: string;
        failFewDetail: string;
        failNoneDetail: string;
      };
      madeForKids: {
        label: string;
        notPublicValue: string;
        notPublicDetail: string;
        yesValue: string;
        fanYesDetail: string;
        adYesDetail: string;
        noValue: string;
        noDetail: string;
      };
      watchTime: {
        fanLabel: string;
        /** {hours} {shorts} — today's ad revenue thresholds */
        adLabelNow: string;
        /** {hours} {shorts} — from February 1, 2027 */
        adLabel2027: string;
        detail: string;
        adNoteNow: string;
        adNote2027: string;
      };
      policies: { label: string; detail: string };
    };
    /** Shown below both tiers */
    bothTiers: string;
    countdownOne: string;
    /** {n} */
    countdownMany: string;
    active: {
      titleNow: string;
      title2027: string;
      ruleNow: string;
      rule2027: string;
      /** {n} */
      uploadsLine: string;
      uploadsLineOne: string;
      /** {n} */
      uploadsLineCapped: string;
      splitNote: string;
      enoughAny: string;
      enoughIfLong: string;
      notEnough: string;
      infoOnly: string;
    };
    selfCheck: {
      title: string;
      intro: string;
      openChannel: string;
      clues: Record<"join" | "store" | "supers" | "ads", { label: string; strength: string }>;
      confidenceLabel: string;
      confidence: Record<"very_likely" | "possibly" | "possibly_fan" | "unlikely" | "cant_tell", { title: string; body: string }>;
      tickHint: string;
    };
    /** Example chip that runs a sample video link */
    exampleVideo: string;
    /** {title} in checkAgain (accessible name of a recent chip) */
    recent: { title: string; clear: string; clearAria: string; note: string; checkAgain: string };
    earnings: { title: string; badge: string; basis: string; noUploads: string; notShown: string };
    estimateEarnings: string;
    copyLink: string;
    copyLinkAria: string;
  };
  watchTime: {
    views: string;
    /** {example} */
    numberError: string;
    /** {hours} {pct} — sr-only summary */
    statusPast: string;
    statusAt: string;
    totalLabel: string;
    /** {n} */
    hoursValue: string;
    /** {m} {pct} */
    minutesLinePct: string;
    minutesLinePast: string;
    passLine: string;
    /** {more} {total} — remaining views at the same duration, with {more} emphasized */
    needLine: string;
    views3000Label: string;
    views4000Label: string;
    /** 8,000 hours: YPP ad-revenue bar for new applicants from February 1, 2027 */
    views8000Label: string;
    /** Shown under the 8,000-hour figure */
    views8000Note: string;
    /** {perDay} {target} — total hours ÷ 365 vs. the ~11/day that 4,000 needs */
    perDayLine: string;
    explainer: string;
    avdLegend: string;
    lengthLegend: string;
    minutesSr: string;
    secondsSr: string;
    videosLabel: string;
    tabsLabel: string;
    tabs: Record<"views" | "progress" | "retention", string>;
    pctViewedLabel: string;
    pctViewedNote: string;
    /** {n} */
    perVideoTitle: string;
    /** {goal} */
    goalHours: string;
    progress: {
      h12Label: string;
      h12Hint: string;
      h28Label: string;
      h28Hint: string;
      subsLabel: string;
      goalLegend: string;
      goals: Record<"g3000" | "g4000" | "g8000", string>;
      empty: string;
      /** {hours} {goal} */
      progressLine: string;
      /** {n} */
      toGo: string;
      reached: string;
      /** {subs} */
      subsLine: string;
      subsReached: string;
      /** {n} */
      per90: string;
      /** {perDay} {goal} {date} */
      paceDate: string;
      paceZero: string;
      /** {perDay} {plateau} {goal} {needed} */
      pacePlateau: string;
      /** {perDay} {goal} */
      paceTooSlow: string;
      paceMissing: string;
      note: string;
      /** Under a 4,000-hour date on or after February 1, 2027 */
      switchWarning: string;
      switchButton: string;
    };
    retention: { retLabel: string; avdLabel: string; empty: string };
    actions: { example: string; clear: string; copyResult: string; copyLink: string; copyLinkAria: string; estimateEarnings: string };
    /** Plain-text "Copy result" lines */
    copy: { views: string; needed: string; pctViewed: string; perVideo: string; progress: string; reached: string; subs: string; retention: string; footer: string };
  };

  /** Channel age checker. */
  channelAge: {
    submit: string;
    noHandle: string;
    notPublicTitle: string;
    notPublicBody: string;
    thisChannelIs: string;
    /** {age} */
    ageOld: string;
    /** {days} */
    daysInTotal: string;
    /** {date} {time} */
    createdOn: string;
    units: { year: UnitWords; month: UnitWords; day: UnitWords };
    statSubscribers: string;
    statViews: string;
    statVideos: string;
    perMonth: string;
    perVideo: string;
    notAvailable: string;
    hiddenByCreator: string;
    noVideos: string;
    country: string;
    notSet: string;
    channelId: string;
    copyId: string;
    copyIdAria: string;
    copyResult: string;
    copyLink: string;
    copyLinkAria: string;
    openOnYouTube: string;
    /** {title} {date} {time} {age} {days} */
    resultText: string;
    /** {title} */
    resultTextNotPublic: string;
  };

  uploadDate: {
    submit: string;
    exampleFirstVideo: string;
    examplePremiere: string;
    publishedOn: string;
    /** {age} */
    ago: string;
    justNow: string;
    /** Days, months and years reuse channelAge.units. */
    units: { hour: UnitWords; minute: UnitWords };
    timeZoneLabel: string;
    /** {zone} */
    yourTimeZone: string;
    utcOption: string;
    allTimeZones: string;
    badgeLive: string;
    badgeUpcoming: string;
    badgeStream: string;
    badgeUnlisted: string;
    liveHeading: string;
    scheduledStart: string;
    actualStart: string;
    actualEnd: string;
    onAir: string;
    /** {gap} */
    streamNote: string;
    upcomingNote: string;
    rowUtc: string;
    /** The date as YouTube displays it: its watch page works on Pacific Time. */
    rowYouTube: string;
    rowIso: string;
    rowIsoLocal: string;
    rowUnix: string;
    rowRecorded: string;
    rowVideoId: string;
    rowChannel: string;
    channelAgeLink: string;
    /** The four aria labels must contain the visible "Copy" label (WCAG 2.5.3). */
    copyIsoAria: string;
    copyIsoLocalAria: string;
    copyUnixAria: string;
    copyIdAria: string;
    copyResult: string;
    copyLink: string;
    copyLinkAria: string;
    openOnYouTube: string;
    /** {title} {channel} {date} {time} {age} {url}; {age} already reads "… ago". */
    copyText: string;
    /** {title} {channel} {date} {time} {url} */
    copyTextNoAge: string;
  };

  analyzer: {
    submit: string;
    copyShare: string;
    /** {year} */
    joined: string;
    /** Shown instead of "Joined {year}" when YouTube returns a placeholder date (e.g. 1970). */
    creationDateNotPublic: string;
    noHandle: string;
    hiddenByCreator: string;
    statSubscribers: string;
    statViews: string;
    statVideos: string;
    statUploads90: string;
    medianLong: string;
    medianShorts: string;
    likeRate: string;
    commentRate: string;
    estimateSr: string;
    /** {score} */
    reportCard: string;
    /** {n} */
    reportNote: string;
    topVideos: string;
    /** {n} */
    topVideosNote: string;
    viewsHidden: string;
    /** {n} */
    viewsCompact: string;
    short: string;
    outlierSr: string;
    chartTitle: string;
    /** {n} */
    chartNote: string;
    /** {n} {peak} {latest} */
    chartAria: string;
    footEstimates: string;
    footOfficial: string;
    /** {title} */
    opensOnYouTube: string;
  };
}

/** Header/footer labels. Link targets stay on the English pages; only labels localize. */
export interface ChromeStrings {
  tools: string;
  methodology: string;
  about: string;
  contact: string;
  allFreeTools: string;
  allTools: string;
  openMenu: string;
  homeAria: string;
  /** {n} */
  comingSoon: string;
  footerTools: string;
  footerCompany: string;
  footerLegal: string;
  footerFeatured: string;
  changelog: string;
  privacy: string;
  terms: string;
  cookies: string;
  dataPolicy: string;
  tagline: string;
  disclaimer: string;
  skipToContent: string;
  /** Breadcrumb root. */
  home: string;
  /** Tool-card badges and call to action. */
  freeLabel: string;
  useTool: string;
  soonLabel: string;
  /** Legal line; meaning must stay exactly "YouTube is a trademark of Google LLC." */
  trademark: string;
}

/** BCP 47 tags for Intl APIs (dates, numbers, region names). */
export const INTL_LOCALE: Record<string, string> = {
  en: "en",
  de: "de",
  ja: "ja",
  fr: "fr",
  ko: "ko",
  es: "es-419",
  pt: "pt-BR",
};

export const EN_WIDGETS: WidgetStrings = {
  working: "Working…",
  tryLabel: "Try:",
  copy: "Copy",
  copied: "✓ Copied",
  copyFailed: "Copy failed",
  download: "Download",
  opensInNewTab: "(opens in new tab)",
  fetchedAt: "Data from YouTube, fetched {date}",
  optional: "(optional)",
  networkError: "Couldn't reach channelpeeker. Check your connection and try again.",
  genericError: "Something went wrong. Please try again.",
  parseErrors: {
    empty: "Paste a YouTube link, @handle or ID.",
    too_long: "That input is too long to be a YouTube link.",
    not_youtube: "That link isn't from YouTube. Paste a youtube.com or youtu.be link.",
    custom_url: "YouTube no longer lets tools look up old /c/ custom URLs. Paste the channel's @handle or a link to any of its videos instead.",
    unrecognized: "We couldn't recognize that. Try a video link, a channel link, or an @handle.",
  },
  serverErrors: {},
  videoInputLabel: "Video link or ID",
  videoPlaceholder: "https://www.youtube.com/watch?v=… or youtu.be/…",
  channelInputLabel: "Channel link, @handle or video link",
  channelPlaceholder: "@handle or https://www.youtube.com/@name",
  exampleVideoLink: "A video link",

  picker: {
    inputLabel: "Giveaway video link or ID",
    submit: "Load comments",
    loading: "Loading comments…",
    loaded: "Loaded {n} top-level comments.",
    commentsLoaded: "{n} top-level comments loaded",
    hasMoreNote: " (newest 500 — the video has more)",
    mustContain: "Must contain",
    keywordPlaceholder: "e.g. #giveaway",
    winnersLabel: "Winners",
    onePerPerson: "One entry per person",
    winnerOne: "Winner",
    winnerMany: "Winners",
    entriesReadyOne: "{n} eligible entry ready",
    entriesReadyMany: "{n} eligible entries ready",
    drawing: "Drawing…",
    drawAgain: "Draw again",
    pickWinnerOne: "Pick winner",
    pickWinnerMany: "Pick winners",
    copyAnnouncement: "Copy announcement",
    announcement: "🎉 Giveaway result for “{title}”: {winners} — picked at random from {n} entries with channelpeeker.com/comment-picker",
    fairNote:
      "Fair by design: the draw runs in your browser with cryptographic randomness (not a predictable shuffle), from the {source} top-level comments via the official YouTube API. Replies inside threads aren't separate entries, and YouTube doesn't let anyone verify who's subscribed — check that manually if your giveaway requires it. Record your screen during the draw for a transparent announcement.",
    fairSourceNewest: "newest 500",
  },

  finder: {
    searchLabel: "Search within comments",
    searchPlaceholder: "A word, name or phrase",
    sortLabel: "Sort by",
    sortTop: "Top comments",
    sortNew: "Newest first",
    submit: "Find comments",
    searching: "Searching…",
    searchingStatus: "Searching comments…",
    foundOne: "Found {n} top-level comment.",
    foundMany: "Found {n} top-level comments.",
    commentsOnVideo: "{n} comments on this video",
    countUnavailable: "Comment count unavailable",
    showingMatches: " · showing matches for “{q}”",
    noMatch: "No top-level comments match that search.",
    noneFound: "No top-level comments found.",
    countSummaryOne: "{n} top-level comment (replies not included).",
    countSummaryMany: "{n} top-level comments (replies not included).",
    countSummaryMatchedOne: "{n} top-level comment matched (replies not included).",
    countSummaryMatchedMany: "{n} top-level comments matched (replies not included).",
    downloadCsv: "Download CSV",
    likesOne: "{n} like",
    likesMany: "{n} likes",
    repliesOne: "{n} reply",
    repliesMany: "{n} replies",
  },

  thumbs: {
    modeLabel: "Mode",
    single: "Single video",
    bulk: "Bulk (up to {n})",
    inputLabel: "Video or Shorts link",
    submit: "Get thumbnails",
    exampleMusic: "A music video",
    exampleShort: "A youtu.be link",
    notVideo: "That's not a video link. Paste a link to a video or a Short.",
    bulkLabel: "Video links, one per line",
    bulkEmpty: "Paste at least one video link.",
    bulkTooMany: "You can check up to {max} videos at once. You pasted {n}.",
    linksCount: "{n} / {max} links",
    bulkSubmit: "Get all thumbnails",
    skippedOne: "Skipped {n} line that wasn't a video link.",
    skippedMany: "Skipped {n} lines that weren't video links.",
    exportCsv: "Export CSV of all links",
    noThumbs: "No thumbnails found for {id}. The video may be private or deleted.",
    watchOnYouTube: "Watch on YouTube",
    noHd: "No HD (1280×720) version exists. The video was likely uploaded in a lower resolution or before HD thumbnails.",
    copyLink: "Copy link",
    thumbnailAlt: "Thumbnail of {title}",
    thumbnailAltFallback: "Video thumbnail",
    videoFallback: "Video {id}",
    sizeLabels: {
      maxres: "Max resolution (HD)",
      standard: "Standard (SD)",
      high: "High",
      medium: "Medium",
      default: "Default",
      uhd: "4K (UHD)",
      qhd: "1440p (QHD)",
      fhd: "1080p (Full HD)",
    },
  },

  banner: {
    submit: "Get banner",
    looking: "Looking up banner…",
    found: "Banner found for {title}.",
    none: "{title} hasn't set a channel banner.",
    open: "Open {label}",
    copyUrl: "Copy URL",
    copyUrlFor: "Copy URL for {label}",
    saveHint: "Open a size, then right-click (or long-press) → “Save image as…”.",
    sizes: {
      tv: "Full banner (TV, 2120×1192)",
      desktop2x: "Desktop 2× (2560×423)",
      tablet: "Tablet (1707×283)",
      desktop: "Desktop / mobile (1060×175)",
      source: "Source image (as uploaded)",
    },
    bannerAlt: "{title} channel banner",
  },

  monetization: {
    submit: "Check",
    channelMeta: "{subs} subscribers · {videos} videos",
    noHandle: "No handle",
    hiddenByCreator: "Hidden by creator",
    tiers: {
      fan: { title: "Fan funding tier", unlocks: "Memberships, Supers and Shopping" },
      ad: { title: "Ad revenue tier", unlocks: "Ad and YouTube Premium revenue, plus everything in fan funding" },
    },
    tierVerdicts: {
      met: {
        title: "Meets every public requirement",
        body: "Watch hours, Shorts views and policy standing are private, so only YouTube and the owner know whether the channel is actually monetized.",
      },
      partial: {
        title: "Meets some public requirements",
        body: "See which checks hold it back below. The private requirements can't be verified by any outside tool.",
      },
      not_yet: {
        title: "Doesn't meet the public requirements yet",
        body: "At least one public requirement for this tier isn't met.",
      },
      unclear: {
        title: "Not enough public data to tell",
        body: "The subscriber count is hidden, so we can't assess this tier either way.",
      },
    },
    statusSr: { pass: "Met", warn: "Partly met", fail: "Not met", unknown: "Not public" },
    estimateNote: "Eligibility signals are channelpeeker estimates, not a statement from YouTube.",
    notPublic: "Not public",
    checks: {
      subscribers: {
        fanLabel: "At least 500 subscribers (where available)",
        adLabel: "At least 1,000 subscribers",
        hiddenValue: "Hidden",
        hiddenDetail: "The creator hides their subscriber count, so we can't check this requirement.",
        fanPassStarterDetail: "Meets the 500 needed in countries that offer this level. Everywhere else, fan funding starts at 1,000.",
        fanPassFullDetail: "Clears the bar in every country, including those where fan funding starts at 1,000.",
        fanFailDetail: "Below the 500 subscribers needed for even the first monetization level.",
        adPassDetail: "Meets the 1,000 needed for ad revenue.",
        adFailDetail: "Below the 1,000 subscribers needed for ad revenue.",
      },
      country: {
        label: "Lives in a Partner Program country",
        notSetValue: "Not set",
        notSetDetail: "The channel doesn't show a country, so we can't check availability. YPP requires one.",
        passDetail: "The Partner Program is available in {name}.",
        failDetail: "YouTube doesn't list {name} as a Partner Program country, so the channel can't join from there.",
      },
      uploads: {
        label: "3 public uploads in the last 90 days",
        uploadsOne: "1 upload",
        uploadsMany: "{n} uploads",
        uploadsCapped: "{n}+ uploads",
        noVideosValue: "No public videos",
        noVideosDetail: "The channel has no public uploads. Fan funding requires recent public activity.",
        passDetail: "Active enough for the fan funding tier's recent-uploads requirement.",
        failFewDetail: "Fewer than the 3 public uploads in 90 days that fan funding asks for.",
        failNoneDetail: "No public uploads in the last 90 days, and fan funding asks for 3.",
      },
      madeForKids: {
        label: "Not a made-for-kids channel",
        notPublicValue: "Not public",
        notPublicDetail: "YouTube doesn't expose this channel's audience setting.",
        yesValue: "Made for kids",
        fanYesDetail: "Made-for-kids channels can't use memberships, Supers or Shopping, so this tier has nothing to unlock.",
        adYesDetail: "The channel can still earn from ads, but only non-personalized ones, which usually pay much less.",
        noValue: "No",
        noDetail: "The channel isn't set as made for kids, so no kids-content limits apply channel-wide.",
      },
      watchTime: {
        fanLabel: "3,000 watch hours or 3M Shorts views",
        adLabelNow: "{hours} watch hours or {shorts} Shorts views",
        adLabel2027: "{hours} watch hours or {shorts} Shorts views (new applicants)",
        detail: "Watch hours and 90-day Shorts views are visible only to the channel owner in YouTube Studio. No outside tool can check them.",
        adNoteNow: "From February 1, 2027, new applicants need 8,000 watch hours or 20M Shorts views.",
        adNote2027: "Channels already in the program before February 1, 2027 keep their status.",
      },
      policies: {
        label: "No active strikes, follows monetization policies",
        detail: "Community Guidelines strikes and policy reviews are private. A channel meeting every public requirement can still be rejected or suspended.",
      },
    },
    bothTiers: "Both tiers",
    countdownOne: "1 day until YouTube's new ad revenue requirements take effect",
    countdownMany: "{n} days until YouTube's new ad revenue requirements take effect",
    active: {
      titleNow: "Staying active, from February 1, 2027",
      title2027: "Staying active",
      ruleNow:
        "From February 1, 2027, monetized channels must stay active: 2 long videos or 5 Shorts every 90 days, or 1,000 watch hours in a year, or 1M Shorts views in 90 days.",
      rule2027: "Monetized channels must stay active: 2 long videos or 5 Shorts every 90 days, or 1,000 watch hours in a year, or 1M Shorts views in 90 days.",
      uploadsLine: "This channel: {n} public uploads in the last 90 days.",
      uploadsLineOne: "This channel: 1 public upload in the last 90 days.",
      uploadsLineCapped: "This channel: at least {n} public uploads in the last 90 days.",
      splitNote: "That's long videos and Shorts together: YouTube's public data doesn't reliably tell them apart.",
      enoughAny: "That's enough uploads, whichever kind they are.",
      enoughIfLong: "That's enough if at least 2 of them are long videos.",
      notEnough: "Uploads alone don't cover it, but watch hours or Shorts views can still count.",
      infoOnly: "For information only. This doesn't affect the verdict.",
    },
    selfCheck: {
      title: "Check it yourself",
      intro: "Open the channel and tick what you see. Nothing is saved: it all stays in your browser.",
      openChannel: "Open channel on YouTube",
      clues: {
        join: { label: "I see a Join button", strength: "Strongest clue. Memberships are only available to Partner Program channels." },
        store: { label: "I see a Store tab or product shelf", strength: "Strong clue. Shopping needs the Partner Program." },
        supers: { label: "I see Super Thanks / Super Chat on videos", strength: "Strong clue. Supers are Partner Program features." },
        ads: { label: "I see ads on recent videos", strength: "Weakest clue. YouTube can show ads on any video, even when the creator gets nothing." },
      },
      confidenceLabel: "Our read",
      confidence: {
        very_likely: {
          title: "Very likely monetized",
          body: "You've seen a Partner Program-only feature, and the channel meets every public ad revenue requirement.",
        },
        possibly: {
          title: "Possibly monetized",
          body: "The public requirements or the ads you've seen fit a monetized channel, but neither proves it. A Join button, Store or Super Thanks would.",
        },
        possibly_fan: {
          title: "Possibly monetized",
          body: "You've seen a fan funding feature, which needs the Partner Program. With fewer than 1,000 subscribers, the channel can't earn ad revenue yet.",
        },
        unlikely: {
          title: "Unlikely to be monetized yet",
          body: "The channel has fewer than 500 subscribers, which is below every Partner Program level.",
        },
        cant_tell: {
          title: "Can't tell",
          body: "The public data and the clues you've ticked don't point clearly either way.",
        },
      },
      tickHint: "Tick what you see on YouTube to sharpen this.",
    },
    exampleVideo: "or a video link",
    recent: {
      title: "Recently checked",
      clear: "Clear",
      clearAria: "Clear recently checked channels",
      note: "Saved only in this browser.",
      checkAgain: "Check {title} again",
    },
    earnings: {
      title: "Estimated monthly earnings",
      badge: "Estimate, not a payout",
      basis: "From views on the last 30 days' uploads, assuming a mixed niche and a US, UK, Canadian or Australian audience. Pick the niche and audience in the full estimator.",
      noUploads: "No uploads in the last 30 days, so there's nothing recent to base an estimate on.",
      notShown: "Not shown: this channel doesn't meet the public ad revenue requirements.",
    },
    estimateEarnings: "Estimate earnings",
    copyLink: "Copy link",
    copyLinkAria: "Copy link to this result",
  },
  watchTime: {
    views: "Views",
    numberError: "Enter a number, e.g. {example}",
    statusPast: "{hours} watch hours — past the 4,000-hour threshold.",
    statusAt: "{hours} watch hours — {pct}% of the 4,000-hour threshold.",
    totalLabel: "Total watch time",
    hoursValue: "{n} hours",
    minutesLinePct: "{m} minutes · {pct}% of the 4,000-hour Partner Program threshold",
    minutesLinePast: "{m} minutes · past the 4,000-hour Partner Program threshold",
    passLine: "Goal reached. These views alone pass 4,000 public watch hours.",
    needLine: "{more} more views ({total} total) at that duration for 4,000 hours.",
    views3000Label: "Views needed for 3,000 hours",
    views4000Label: "Views needed for 4,000 hours",
    views8000Label: "Views needed for 8,000 hours",
    views8000Note: "New applicants from February 1, 2027",
    perDayLine: "If these views are from the last 365 days, that's about {perDay} watch hours a day. 4,000 hours needs about {target} a day.",
    explainer: "Watch time = views × average view duration. YouTube's 4,000-hour requirement counts public watch hours on long-form videos in the last 365 days. Shorts feed views don't count toward it, because Shorts have their own route based on qualified Shorts views. Your exact average view duration is in YouTube Studio under Analytics → Engagement.",
    avdLegend: "Average view duration (minutes : seconds)",
    lengthLegend: "Video length (minutes : seconds)",
    minutesSr: "Minutes",
    secondsSr: "Seconds",
    videosLabel: "Number of videos",
    tabsLabel: "Calculator mode",
    tabs: {
      views: "Views to hours",
      progress: "Track my progress",
      retention: "Length × retention",
    },
    pctViewedLabel: "Average % viewed",
    pctViewedNote: "This is the retention number YouTube Studio shows. Higher usually means viewers are happier.",
    perVideoTitle: "Views needed per video, across {n} videos",
    goalHours: "{goal} hours",
    progress: {
      h12Label: "Watch hours in the last 12 months",
      h12Hint: "YouTube Studio → Earn",
      h28Label: "Watch hours in the last 28 days",
      h28Hint: "Studio → Analytics, set dates to last 28 days",
      subsLabel: "Subscribers",
      goalLegend: "Goal",
      goals: {
        g3000: "3,000 hours · fan funding",
        g4000: "4,000 hours · ad revenue until January 31, 2027",
        g8000: "8,000 hours · new applicants from February 1, 2027",
      },
      empty: "Enter your watch hours from the last 12 months to see how close you are.",
      progressLine: "{hours} of {goal} hours",
      toGo: "{n} hours to go",
      reached: "Goal reached. With 1,000 subscribers as well, you can apply in YouTube Studio under Earn.",
      subsLine: "{subs} of 1,000 subscribers",
      subsReached: "{subs} subscribers, past the 1,000 you need",
      per90: "To get there within 90 days, aim for about {n} watch hours a day.",
      paceDate: "At your current pace of about {perDay} hours a day, you'll reach {goal} hours around {date}.",
      paceZero: "You had no watch hours in the last 28 days, so there's no pace to project a date from.",
      pacePlateau: "At about {perDay} hours a day, your 12-month total would level off near {plateau} hours, short of {goal}. Getting there takes about {needed} hours a day.",
      paceTooSlow: "At about {perDay} hours a day, reaching {goal} hours would take more than 5 years.",
      paceMissing: "Add your watch hours from the last 28 days to see roughly when you'll get there.",
      note: "This assumes your pace stays the same. Watch hours older than 12 months drop off, so your real total can move more slowly than this.",
      switchWarning: "Heads up: that's after February 1, 2027, when new applicants need 8,000 hours. If you're applying after that date, switch the goal to 8,000.",
      switchButton: "Switch goal to 8,000 hours",
    },
    retention: {
      retLabel: "Average retention (%)",
      avdLabel: "Average view duration",
      empty: "Enter a video length and an average retention to see the average view duration.",
    },
    actions: {
      example: "Try an example",
      clear: "Clear",
      copyResult: "Copy result",
      copyLink: "Copy link",
      copyLinkAria: "Copy a link that fills in these numbers",
      estimateEarnings: "Estimate earnings",
    },
    copy: {
      views: "{views} views at a {avd} average view duration = {hours} watch hours.",
      needed: "Views needed at this duration: {v3} for 3,000 hours, {v4} for 4,000 hours, {v8} for 8,000 hours.",
      pctViewed: "Average % viewed: {pct}% of a {len} video.",
      perVideo: "Spread across {n} videos: {v3}, {v4} and {v8} views per video.",
      progress: "{hours} of {goal} watch hours ({pct}%), {toGo} hours to go.",
      reached: "{hours} watch hours, past the {goal}-hour goal.",
      subs: "{subs} of 1,000 subscribers.",
      retention: "A {len} video with {ret}% average retention = a {avd} average view duration.",
      footer: "Worked out with the channelpeeker Watch Time Calculator",
    },
  },

  channelAge: {
    submit: "Check age",
    noHandle: "No handle",
    notPublicTitle: "Creation date not public",
    notPublicBody: "YouTube doesn't give a real creation date for this channel, so its age can't be worked out.",
    thisChannelIs: "This channel is",
    ageOld: "{age} old",
    daysInTotal: "{days} in total",
    createdOn: "Created on {date} at {time}",
    units: { year: { one: "{n} year", other: "{n} years" }, month: { one: "{n} month", other: "{n} months" }, day: { one: "{n} day", other: "{n} days" } },
    statSubscribers: "Subscribers",
    statViews: "Total views since creation",
    statVideos: "Public videos",
    perMonth: "Subscribers per month",
    perVideo: "Average views per video",
    notAvailable: "Not available",
    hiddenByCreator: "Hidden by creator",
    noVideos: "No public videos",
    country: "Country",
    notSet: "Not set",
    channelId: "Channel ID",
    copyId: "Copy ID",
    copyIdAria: "Copy ID of this channel",
    copyResult: "Copy result",
    copyLink: "Copy link",
    copyLinkAria: "Copy link to this result",
    openOnYouTube: "Open on YouTube",
    resultText: "{title} was created on {date} at {time} ({age} ago, or {days}).",
    resultTextNotPublic: "{title}: creation date not public.",
  },

  uploadDate: {
    submit: "Check date",
    exampleFirstVideo: "The first YouTube video",
    examplePremiere: "A Premiere",
    publishedOn: "Published on",
    ago: "{age} ago",
    justNow: "Less than a minute ago",
    units: { hour: { one: "{n} hour", other: "{n} hours" }, minute: { one: "{n} minute", other: "{n} minutes" } },
    timeZoneLabel: "Show the time in",
    yourTimeZone: "Your time zone ({zone})",
    utcOption: "UTC",
    allTimeZones: "All time zones",
    badgeLive: "Live now",
    badgeUpcoming: "Upcoming",
    badgeStream: "Live stream or Premiere",
    badgeUnlisted: "Unlisted",
    liveHeading: "Live stream and Premiere times",
    scheduledStart: "Scheduled start",
    actualStart: "Went live",
    actualEnd: "Ended",
    onAir: "Time on air",
    streamNote: "This video's page was published {gap} before it went live. “Published on” is when the page went public. “Went live” is when the broadcast began.",
    upcomingNote: "This hasn't gone live yet. The date above is when its page was published. The scheduled start can still change.",
    rowUtc: "In UTC",
    rowYouTube: "Date on YouTube's watch page (Pacific Time)",
    rowIso: "ISO 8601 (UTC)",
    rowIsoLocal: "ISO 8601 (chosen time zone)",
    rowUnix: "Unix timestamp",
    rowRecorded: "Recording date (set by the uploader)",
    rowVideoId: "Video ID",
    rowChannel: "Channel",
    channelAgeLink: "Check channel age",
    copyIsoAria: "Copy ISO 8601 date",
    copyIsoLocalAria: "Copy ISO 8601 date in the chosen time zone",
    copyUnixAria: "Copy Unix timestamp",
    copyIdAria: "Copy video ID",
    copyResult: "Copy result",
    copyLink: "Copy link",
    copyLinkAria: "Copy link to this result",
    openOnYouTube: "Open on YouTube",
    copyText: "“{title}” by {channel} was published on {date} at {time} ({age}). {url}",
    copyTextNoAge: "“{title}” by {channel} was published on {date} at {time}. {url}",
  },

  analyzer: {
    submit: "Analyze",
    copyShare: "Copy share link",
    joined: "Joined {year}",
    creationDateNotPublic: "Creation date not public",
    noHandle: "No handle",
    hiddenByCreator: "Hidden by creator",
    statSubscribers: "Subscribers",
    statViews: "Total views",
    statVideos: "Videos",
    statUploads90: "Uploads (90 days)",
    medianLong: "Median views (long-form)",
    medianShorts: "Median views (Shorts)",
    likeRate: "Median like rate",
    commentRate: "Median comment rate",
    estimateSr: "(channelpeeker estimate)",
    reportCard: "Channel report card: {score}/100",
    reportNote: "A channelpeeker estimate from the newest {n} public uploads. The math is shown below.",
    topVideos: "Top recent videos",
    topVideosNote: "by views, newest {n} uploads",
    viewsHidden: "Views hidden",
    viewsCompact: "{n} views",
    short: "Short",
    outlierSr: "the channel median",
    chartTitle: "Views per upload",
    chartNote: "Newest {n} uploads, oldest first",
    chartAria: "Views per upload for the newest {n} uploads. Peak {peak} views; most recent upload {latest} views.",
    footEstimates: "* channelpeeker estimates, calculated from public YouTube data.",
    footOfficial: "Showing YouTube's own figures for the newest public uploads.",
    opensOnYouTube: "{title} — opens on YouTube in a new tab",
  },
};

export const EN_CHROME: ChromeStrings = {
  tools: "Tools",
  methodology: "Methodology",
  about: "About",
  contact: "Contact",
  allFreeTools: "All free tools",
  allTools: "All tools",
  openMenu: "Open menu",
  homeAria: "channelpeeker home",
  comingSoon: "+{n} coming soon",
  footerTools: "Tools",
  footerCompany: "Company",
  footerLegal: "Legal",
  footerFeatured: "Featured on",
  changelog: "Changelog",
  privacy: "Privacy policy",
  terms: "Terms",
  cookies: "Cookie policy",
  dataPolicy: "Data policy",
  tagline: "Free, fast YouTube analytics and SEO tools with honest numbers.",
  disclaimer: "channelpeeker is an independent tool for YouTube creators. It is not affiliated with, endorsed by or sponsored by YouTube or Google.",
  skipToContent: "Skip to content",
  home: "Home",
  freeLabel: "Free",
  useTool: "Use tool",
  soonLabel: "Coming soon",
  trademark: "YouTube is a trademark of Google LLC.",
};
