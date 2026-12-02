"use client";

import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { CopyButton } from "@/components/ui/copy-button";
import { ErrorBox, FetchedAt, Skeleton } from "@/components/ui/status";
import { ToolInput } from "@/components/ui/tool-input";
import { useToolRequest } from "@/components/ui/use-tool-request";
import { formatAgeIn, pluralUnit } from "@/lib/channel-age";
import { formatDuration } from "@/lib/format";
import { isoInZone, isoUtc, offsetLabel, publishToLiveGap, secondsBetween, timeZones, unixSeconds, videoAge } from "@/lib/upload-date";
import { fmt, type WidgetStrings } from "@/lib/widget-i18n";
import { parseYouTubeInput } from "@/lib/youtube/parse-input";

interface Video {
  id: string;
  title: string;
  channelId: string;
  channelTitle: string;
  publishedAt: string;
  durationSeconds: number;
  thumbnailUrl: string | null;
  privacy: string | null;
  liveBroadcast: "live" | "upcoming" | null;
  live: { scheduledStart: string | null; actualStart: string | null; actualEnd: string | null } | null;
  recordingDate: string | null;
}

interface Result {
  video: Video;
  fetchedAt: string;
}

type Strings = { intl: string; u: WidgetStrings["uploadDate"]; dayUnit: WidgetStrings["channelAge"]["units"]["day"] };

/** "Asia/Ho_Chi_Minh" → "Asia/Ho Chi Minh". Zone names are IANA identifiers, the same in every language. */
const zoneName = (zone: string) => zone.replaceAll("_", " ");

/** A span of time in its two largest units: "3 hours, 47 minutes", "1,407 days, 10 hours". Under a minute it is "0 minutes". */
function spanText(seconds: number, { intl, u, dayUnit }: Strings): string {
  const days = Math.floor(seconds / 86_400);
  const hours = Math.floor((seconds % 86_400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const parts = [days && pluralUnit(days, dayUnit, intl), hours && pluralUnit(hours, u.units.hour, intl), minutes && pluralUnit(minutes, u.units.minute, intl)]
    .filter((x): x is string => Boolean(x))
    .slice(0, 2);
  if (!parts.length) return pluralUnit(0, u.units.minute, intl);
  return new Intl.ListFormat(intl, { type: "unit", style: "long" }).format(parts);
}

export function VideoUploadDateChecker() {
  const { w } = useI18n();
  const { state, run } = useToolRequest<Result>("/api/tools/video-upload-date");

  // Make every result shareable: put the video in the URL without a navigation. Only "v" changes (other
  // parameters and the hash stay), and a failed lookup removes it so the address never points at an older video.
  const sharedId = state.status === "done" ? state.data.video.id : state.status === "error" ? "" : null;
  useEffect(() => {
    if (sharedId === null) return;
    const u = new URL(location.href);
    u.searchParams.delete("q");
    if (sharedId) u.searchParams.set("v", sharedId);
    else u.searchParams.delete("v");
    history.replaceState(null, "", `${u.pathname}${u.search}${u.hash}`);
  }, [sharedId]);

  return (
    <div className="space-y-4">
      <ToolInput
        label={w.videoInputLabel}
        placeholder={w.videoPlaceholder}
        submitLabel={w.uploadDate.submit}
        loading={state.status === "loading"}
        examples={[
          { label: w.uploadDate.exampleFirstVideo, value: "https://www.youtube.com/watch?v=jNQXAC9IVRw" },
          { label: w.uploadDate.examplePremiere, value: "https://youtu.be/b1kbLwvqugk" },
        ]}
        validate={(v) => {
          const r = parseYouTubeInput(v, "video");
          return r.ok ? null : w.parseErrors[r.code];
        }}
        queryParams={["v", "q"]}
        onSubmit={(input) => run({ input })}
      />

      <div aria-live="polite">
        {state.status === "loading" && <ResultSkeleton />}
        {state.status === "error" && <ErrorBox message={state.message} />}
        {state.status === "done" && <ResultCard key={state.data.video.id} {...state.data} />}
      </div>
    </div>
  );
}

function ResultCard({ video: v, fetchedAt }: Result) {
  const { lang, intl, w } = useI18n();
  const u = w.uploadDate;
  const strings: Strings = { intl, u, dayUnit: w.channelAge.units.day };
  const selectId = useId();

  // The result only ever renders in the browser (after a lookup), so reading the device's zone here is safe.
  const localZone = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC", []);
  const [choice, setChoice] = useState("local");
  // YouTube sometimes lists a thumbnail size it no longer serves (ended streams): show the plain tile instead of a broken image.
  const [thumbOk, setThumbOk] = useState(true);
  const zone = choice === "local" ? localZone : choice;

  const published = useMemo(() => new Date(v.publishedAt), [v.publishedAt]);
  // Offsets are the ones in force on the publish date, so a zone's summer time shows correctly.
  const zones = useMemo(() => timeZones().map((z) => ({ id: z, label: `${zoneName(z)} (${offsetLabel(published, z)})` })), [published]);

  const dateIn = (d: Date, tz: string, dateStyle: "full" | "long" | "medium") => new Intl.DateTimeFormat(intl, { dateStyle, timeZone: tz }).format(d);
  const timeIn = (d: Date, tz: string) => new Intl.DateTimeFormat(intl, { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone: tz }).format(d);
  const stamp = (iso: string | null) => (iso ? `${dateIn(new Date(iso), zone, "medium")}, ${timeIn(new Date(iso), zone)}` : null);

  const dateText = dateIn(published, zone, "full");
  const timeText = timeIn(published, zone);
  const zoneText = zone === "UTC" ? "UTC" : `${zoneName(zone)} (${offsetLabel(published, zone)})`;

  const age = videoAge(published, new Date(), zone);
  const ageText =
    age.kind === "calendar"
      ? fmt(u.ago, { age: formatAgeIn(age.age, w.channelAge.units, intl) })
      : age.kind === "clock"
        ? age.hours || age.minutes
          ? fmt(u.ago, { age: spanText(age.hours * 3600 + age.minutes * 60, strings) })
          : u.justNow
        : null;
  const daysText = age.kind === "calendar" ? fmt(w.channelAge.daysInTotal, { days: pluralUnit(age.days, w.channelAge.units.day, intl) }) : null;

  const url = `https://www.youtube.com/watch?v=${v.id}`;
  const shareUrl = `${location.origin}${location.pathname}?v=${v.id}`;
  const copyVars = { title: v.title, channel: v.channelTitle, date: dateText, time: `${timeText} ${zone === "UTC" ? "UTC" : offsetLabel(published, zone)}`, url };
  const resultText = ageText ? fmt(u.copyText, { ...copyVars, age: ageText }) : fmt(u.copyTextNoAge, copyVars);

  const gap = publishToLiveGap(v.publishedAt, v.live?.actualStart ?? null);
  const onAir = secondsBetween(v.live?.actualStart ?? null, v.live?.actualEnd ?? null);
  const liveRows = v.live
    ? [
        { label: u.scheduledStart, value: stamp(v.live.scheduledStart) },
        { label: u.actualStart, value: stamp(v.live.actualStart) },
        { label: u.actualEnd, value: stamp(v.live.actualEnd) },
        { label: u.onAir, value: onAir === null ? null : onAir < 86_400 ? formatDuration(onAir) : spanText(onAir, strings) },
      ].filter((r): r is { label: string; value: string } => r.value !== null)
    : [];
  const liveNote = v.liveBroadcast === "upcoming" ? u.upcomingNote : gap !== null && gap > 60 ? fmt(u.streamNote, { gap: spanText(gap, strings) }) : null;

  const badges = [
    v.liveBroadcast === "live" && { text: u.badgeLive, tone: "bg-bad-soft" },
    v.liveBroadcast === "upcoming" && { text: u.badgeUpcoming, tone: "bg-warn-soft" },
    v.live && !v.liveBroadcast && { text: u.badgeStream, tone: "bg-surface-3" },
    v.privacy === "unlisted" && { text: u.badgeUnlisted, tone: "bg-surface-3" },
  ].filter((b): b is { text: string; tone: string } => Boolean(b));

  // YouTube's watch page dates a video on Pacific Time, so it can read a day earlier than UTC or the visitor's own date.
  // Streams are left out: YouTube labels them by when they were streamed, which isn't the publish time.
  const youTubeDate = v.live ? null : dateIn(published, "America/Los_Angeles", "long");
  const iso = isoUtc(published);
  const isoLocal = zone === "UTC" ? null : isoInZone(published, zone);
  const unix = String(unixSeconds(published));
  const recorded = v.recordingDate ? dateIn(new Date(v.recordingDate), "UTC", "long") : null;
  const channelAgeHref = `${lang === "en" ? "" : `/${lang}`}/channel-age-checker?c=${v.channelId}`;
  const small = "shrink-0 px-2.5 py-1 text-xs";
  const row = "flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-3";

  return (
    <div className="result-enter rounded-3xl border border-border bg-surface p-5 shadow-panel sm:p-7">
      <div className="flex items-center gap-4">
        <span className="relative h-14 w-[100px] shrink-0 overflow-hidden rounded-lg bg-surface-2">
          {v.thumbnailUrl && thumbOk && <Image src={v.thumbnailUrl} alt="" fill sizes="100px" className="object-cover" onError={() => setThumbOk(false)} />}
          {v.durationSeconds > 0 && v.durationSeconds < 86_400 && !v.liveBroadcast && (
            <span className="absolute bottom-0.5 right-0.5 rounded-sm bg-black/80 px-1 text-[9px] text-white">{formatDuration(v.durationSeconds)}</span>
          )}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold">{v.title}</p>
          <p className="truncate text-sm text-muted">{v.channelTitle}</p>
          {badges.length > 0 && (
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {badges.map((b) => (
                <li key={b.text} className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${b.tone}`}>
                  {b.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-surface-2 p-5 text-center">
        <p className="text-sm text-muted">{u.publishedOn}</p>
        <p className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{dateText}</p>
        <p className="mt-1 text-lg font-semibold tabular-nums">{timeText}</p>
        <p className="text-sm text-muted">{zoneText}</p>
        {ageText && (
          <p className="mt-3 text-base font-semibold tabular-nums">
            {ageText}
            {daysText && <span className="font-normal text-muted"> · {daysText}</span>}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <label htmlFor={selectId} className="text-sm font-medium">
          {u.timeZoneLabel}
        </label>
        <select id={selectId} value={choice} onChange={(e) => setChoice(e.target.value)} className="field-pill min-w-0 px-4 py-2.5 text-sm sm:max-w-xs">
          <option value="local">{fmt(u.yourTimeZone, { zone: zoneName(localZone) })}</option>
          <option value="UTC">{u.utcOption}</option>
          <optgroup label={u.allTimeZones}>
            {zones.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </optgroup>
        </select>
      </div>

      {(liveRows.length > 0 || liveNote) && (
        <div className="mt-4 rounded-xl border border-border">
          <p className="border-b border-border px-4 py-3 text-sm font-semibold">{u.liveHeading}</p>
          {liveRows.length > 0 && (
            <dl className="divide-y divide-border text-sm">
              {liveRows.map((r) => (
                <div key={r.label} className={row}>
                  <dt className="text-muted">{r.label}</dt>
                  <dd className="font-medium tabular-nums">{r.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {liveNote && <p className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted">{liveNote}</p>}
        </div>
      )}

      <dl className="mt-4 divide-y divide-border rounded-xl border border-border text-sm">
        <div className={row}>
          <dt className="text-muted">{u.rowUtc}</dt>
          <dd className="font-medium tabular-nums">
            {dateIn(published, "UTC", "long")}, {timeIn(published, "UTC")} UTC
          </dd>
        </div>
        {youTubeDate && (
          <div className={row}>
            <dt className="text-muted">{u.rowYouTube}</dt>
            <dd className="font-medium">{youTubeDate}</dd>
          </div>
        )}
        <div className={row}>
          <dt className="text-muted">{u.rowIso}</dt>
          <dd className="flex min-w-0 items-center gap-2">
            <code className="truncate font-mono text-[13px]">{iso}</code>
            <CopyButton text={iso} ariaLabel={u.copyIsoAria} className={small} />
          </dd>
        </div>
        {isoLocal && (
          <div className={row}>
            <dt className="text-muted">{u.rowIsoLocal}</dt>
            <dd className="flex min-w-0 items-center gap-2">
              <code className="truncate font-mono text-[13px]">{isoLocal}</code>
              <CopyButton text={isoLocal} ariaLabel={u.copyIsoLocalAria} className={small} />
            </dd>
          </div>
        )}
        <div className={row}>
          <dt className="text-muted">{u.rowUnix}</dt>
          <dd className="flex min-w-0 items-center gap-2">
            <code className="truncate font-mono text-[13px]">{unix}</code>
            <CopyButton text={unix} ariaLabel={u.copyUnixAria} className={small} />
          </dd>
        </div>
        {recorded && (
          <div className={row}>
            <dt className="text-muted">{u.rowRecorded}</dt>
            <dd className="font-medium">{recorded}</dd>
          </div>
        )}
        <div className={row}>
          <dt className="text-muted">{u.rowVideoId}</dt>
          <dd className="flex min-w-0 items-center gap-2">
            <code className="truncate font-mono text-[13px]">{v.id}</code>
            <CopyButton text={v.id} ariaLabel={u.copyIdAria} className={small} />
          </dd>
        </div>
        <div className={row}>
          <dt className="text-muted">{u.rowChannel}</dt>
          <dd className="flex min-w-0 flex-wrap items-center justify-end gap-x-3 gap-y-1">
            <span className="truncate font-medium">{v.channelTitle}</span>
            <Link href={channelAgeHref} className="font-medium text-accent-strong underline">
              {u.channelAgeLink}
            </Link>
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <CopyButton text={resultText} label={u.copyResult} />
          <CopyButton text={shareUrl} label={u.copyLink} ariaLabel={u.copyLinkAria} />
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${u.openOnYouTube} ${w.opensInNewTab}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3.5 py-2 text-sm font-medium transition hover:border-accent"
          >
            {u.openOnYouTube} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
        <FetchedAt iso={fetchedAt} />
      </div>
    </div>
  );
}

function ResultSkeleton() {
  return (
    <div className="result-enter rounded-3xl border border-border bg-surface p-5 shadow-panel sm:p-7">
      <div className="flex items-center gap-4">
        <Skeleton className="h-14 w-[100px]" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-56 max-w-full" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <Skeleton className="mt-4 h-40 w-full" />
      <Skeleton className="mt-4 h-11 w-full" />
      <Skeleton className="mt-4 h-60 w-full" />
    </div>
  );
}
