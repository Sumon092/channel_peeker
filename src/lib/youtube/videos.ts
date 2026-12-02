import "server-only";
import { cached, kv, TTL } from "@/lib/kv";
import { chunk, ytGet } from "./client";
import type { Thumbnail, ThumbnailKey, VideoSummary } from "./types";

interface ApiVideo {
  id: string;
  snippet?: {
    channelId: string;
    channelTitle: string;
    title: string;
    description: string;
    publishedAt: string;
    tags?: string[];
    categoryId?: string;
    defaultAudioLanguage?: string;
    defaultLanguage?: string;
    liveBroadcastContent?: string;
    thumbnails?: Partial<Record<ThumbnailKey, Thumbnail>>;
  };
  statistics?: { viewCount?: string; likeCount?: string; commentCount?: string };
  contentDetails?: { duration?: string; caption?: string };
  status?: { madeForKids?: boolean };
}

const num = (v: string | undefined) => (v === undefined ? null : Number(v));

/** ISO 8601 duration (PT1H2M3S, P1DT2H) to seconds. */
export function parseDuration(iso: string | undefined): number {
  const m = iso?.match(/^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/);
  if (!m) return 0;
  const [, d, h, min, s] = m.map((x) => Number(x ?? 0));
  return d * 86400 + h * 3600 + min * 60 + s;
}

function toSummary(v: ApiVideo): VideoSummary {
  const s = v.snippet!;
  return {
    id: v.id,
    channelId: s.channelId,
    channelTitle: s.channelTitle,
    title: s.title,
    description: s.description,
    publishedAt: s.publishedAt,
    tags: s.tags ?? [],
    categoryId: s.categoryId ?? null,
    language: s.defaultAudioLanguage ?? s.defaultLanguage ?? null,
    durationSeconds: parseDuration(v.contentDetails?.duration),
    hasCaptions: v.contentDetails?.caption === "true",
    madeForKids: v.status?.madeForKids ?? null,
    liveBroadcast: s.liveBroadcastContent && s.liveBroadcastContent !== "none" ? s.liveBroadcastContent : null,
    thumbnails: s.thumbnails ?? {},
    views: num(v.statistics?.viewCount),
    likes: num(v.statistics?.likeCount),
    comments: num(v.statistics?.commentCount),
  };
}

/** Plan 7.3: fresh videos refresh every 2 h, older ones every 12 h. */
function ttlFor(v: VideoSummary) {
  const ageDays = (Date.now() - Date.parse(v.publishedAt)) / 86_400_000;
  return ageDays < 7 ? 2 * TTL.hour : 12 * TTL.hour;
}

const videoKey = (id: string) => `yt:video:${id}:v1`;
const missingKey = (id: string) => `yt:video-missing:${id}`;

/**
 * Fetches videos by ID, serving each from cache when possible and batching the rest
 * 50 per call (1 unit each). Missing, private or deleted IDs are simply absent from the result.
 */
export async function getVideos(ids: string[], tool: string): Promise<{ videos: Map<string, VideoSummary>; fetchedAt: string }> {
  const unique = [...new Set(ids)];
  const videos = new Map<string, VideoSummary>();
  let oldest = new Date().toISOString();

  const hits = await Promise.all(unique.map((id) => kv.get<{ data: VideoSummary | null; fetchedAt: string }>(videoKey(id)).catch(() => null)));
  const missingHits = await Promise.all(unique.map((id) => kv.get<boolean>(missingKey(id)).catch(() => null)));
  const toFetch: string[] = [];
  unique.forEach((id, i) => {
    const hit = hits[i];
    if (hit?.data) {
      videos.set(id, hit.data);
      if (hit.fetchedAt < oldest) oldest = hit.fetchedAt;
    } else if (!missingHits[i]) {
      toFetch.push(id);
    }
  });

  for (const batch of chunk(toFetch)) {
    const res = await ytGet<{ items?: ApiVideo[] }>(
      "videos",
      {
        part: "snippet,statistics,contentDetails,status",
        id: batch.join(","),
        maxResults: 50,
        fields:
          "items(id,snippet(channelId,channelTitle,title,description,publishedAt,tags,categoryId,defaultAudioLanguage,defaultLanguage,liveBroadcastContent,thumbnails),statistics(viewCount,likeCount,commentCount),contentDetails(duration,caption),status(madeForKids))",
      },
      { tool },
    );
    const fetchedAt = new Date().toISOString();
    const found = new Set<string>();
    for (const item of res.items ?? []) {
      if (!item.snippet) continue;
      const summary = toSummary(item);
      videos.set(summary.id, summary);
      found.add(summary.id);
      await kv.set(videoKey(summary.id), { data: summary, fetchedAt }, ttlFor(summary)).catch(() => {});
    }
    // Remember misses briefly so repeated lookups of a deleted video don't burn quota.
    for (const id of batch) if (!found.has(id)) await kv.set(missingKey(id), true, TTL.hour).catch(() => {});
  }

  return { videos, fetchedAt: oldest };
}

export async function getVideo(id: string, tool: string) {
  const { videos, fetchedAt } = await getVideos([id], tool);
  return { video: videos.get(id) ?? null, fetchedAt };
}

export interface VideoAvailability {
  /** Explicit whitelist: viewable ONLY in these ISO country codes (null = no whitelist). */
  allowed: string[] | null;
  /** Explicit blocklist: blocked in these ISO country codes (null = no blocklist). */
  blocked: string[] | null;
  embeddable: boolean | null;
}

/** Region restriction + embeddability via contentDetails/status; cached 12 h. */
export async function getVideoAvailability(id: string, tool: string) {
  return cached(`yt:video-availability:${id}:v1`, 12 * TTL.hour, async () => {
    const res = await ytGet<{
      items?: { contentDetails?: { regionRestriction?: { allowed?: string[]; blocked?: string[] } }; status?: { embeddable?: boolean } }[];
    }>(
      "videos",
      { part: "contentDetails,status", id, fields: "items(contentDetails(regionRestriction),status(embeddable))" },
      { tool },
    );
    const item = res.items?.[0] ?? {};
    const rr = item.contentDetails?.regionRestriction;
    const availability: VideoAvailability = {
      allowed: rr?.allowed ?? null,
      blocked: rr?.blocked ?? null,
      embeddable: item.status?.embeddable ?? null,
    };
    return availability;
  });
}


export interface VideoDates {
  id: string;
  title: string;
  channelId: string;
  channelTitle: string;
  /** When the video went public (see /video-upload-date-checker for what that means per video type). */
  publishedAt: string;
  durationSeconds: number;
  thumbnailUrl: string | null;
  /** "public" or "unlisted"; private videos are never returned to us. */
  privacy: string | null;
  /** "live" while streaming, "upcoming" before a scheduled stream or Premiere, else null. */
  liveBroadcast: "live" | "upcoming" | null;
  /** Present only for live streams and Premieres. */
  live: { scheduledStart: string | null; actualStart: string | null; actualEnd: string | null } | null;
  /** The recording date the uploader entered, if any (a date; YouTube stores no time of day for it). */
  recordingDate: string | null;
}

/**
 * Every public date YouTube stores for one video, in a single 1-unit call. Null when the video is
 * missing, private or deleted. Cached 2 h (10 min while a stream is live or upcoming, since its times still change).
 */
export async function getVideoDates(id: string, tool: string): Promise<{ data: VideoDates | null; fetchedAt: string }> {
  const key = `yt:video-dates:${id}:v1`;
  const hit = await kv.get<{ data: VideoDates | null; fetchedAt: string }>(key).catch(() => null);
  if (hit) return hit;

  const res = await ytGet<{
    items?: {
      id: string;
      snippet?: ApiVideo["snippet"];
      contentDetails?: { duration?: string };
      status?: { privacyStatus?: string };
      liveStreamingDetails?: { scheduledStartTime?: string; actualStartTime?: string; actualEndTime?: string };
      recordingDetails?: { recordingDate?: string };
    }[];
  }>(
    "videos",
    {
      part: "snippet,contentDetails,status,liveStreamingDetails,recordingDetails",
      id,
      fields:
        "items(id,snippet(channelId,channelTitle,title,publishedAt,liveBroadcastContent,thumbnails),contentDetails(duration),status(privacyStatus),liveStreamingDetails(scheduledStartTime,actualStartTime,actualEndTime),recordingDetails(recordingDate))",
    },
    { tool },
  );

  const item = res.items?.[0];
  const s = item?.snippet;
  let data: VideoDates | null = null;
  if (item && s) {
    const l = item.liveStreamingDetails;
    const broadcast = s.liveBroadcastContent;
    data = {
      id: item.id,
      title: s.title,
      channelId: s.channelId,
      channelTitle: s.channelTitle,
      publishedAt: s.publishedAt,
      durationSeconds: parseDuration(item.contentDetails?.duration),
      thumbnailUrl: (s.thumbnails?.medium ?? s.thumbnails?.high ?? s.thumbnails?.default)?.url ?? null,
      privacy: item.status?.privacyStatus ?? null,
      liveBroadcast: broadcast === "live" || broadcast === "upcoming" ? broadcast : null,
      live: l ? { scheduledStart: l.scheduledStartTime ?? null, actualStart: l.actualStartTime ?? null, actualEnd: l.actualEndTime ?? null } : null,
      recordingDate: item.recordingDetails?.recordingDate ?? null,
    };
  }
  const entry = { data, fetchedAt: new Date().toISOString() };
  // A miss is remembered for an hour so repeated lookups of a deleted video don't burn quota.
  // Misses stay short: a private or scheduled video can go public at any moment.
  const ttl = !data ? 5 * TTL.minute : data.liveBroadcast ? 10 * TTL.minute : 2 * TTL.hour;
  await kv.set(key, entry, ttl).catch(() => {});
  return entry;
}
