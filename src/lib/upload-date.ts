/**
 * Date maths for the Video Upload Date Checker. Everything here is pure and takes the time zone as an
 * argument, so the widget can show one publish instant in any zone the visitor picks.
 */
import { channelAge, totalDays, type Age } from "./channel-age";

const HOUR_MS = 3_600_000;
const DAY_MS = 86_400_000;

/** "2009-10-25T06:57:33Z": ISO 8601 in UTC, without the milliseconds YouTube never stores. */
export const isoUtc = (d: Date) => d.toISOString().replace(/\.\d{3}Z$/, "Z");

/** Whole seconds since 1970-01-01T00:00:00Z (a Unix timestamp). */
export const unixSeconds = (d: Date) => Math.floor(d.getTime() / 1000);

export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone });
    return true;
  } catch {
    return false;
  }
}

/** The calendar date an instant falls on in a time zone, as UTC midnight of that date (for day arithmetic). */
export function calendarDate(d: Date, timeZone: string): Date {
  const parts = new Intl.DateTimeFormat("en-u-ca-gregory-nu-latn", { timeZone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(d);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  return new Date(Date.UTC(get("year"), get("month") - 1, get("day")));
}

/** The zone's offset from UTC at that instant, in minutes (330 for India, -420 for Los Angeles in summer). */
// One formatter per zone: the time-zone picker asks for ~420 offsets, and building a formatter is the slow part.
const offsetFormatters = new Map<string, Intl.DateTimeFormat>();

export function offsetMinutes(d: Date, timeZone: string): number {
  let f = offsetFormatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-u-ca-gregory-nu-latn", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
    });
    offsetFormatters.set(timeZone, f);
  }
  const parts = f.formatToParts(d);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const wall = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((wall - Math.floor(d.getTime() / 1000) * 1000) / 60_000);
}

/** "UTC+05:30", "UTC-07:00", "UTC+00:00". The offset is the one in force at that instant, so it follows daylight saving. */
export function offsetLabel(d: Date, timeZone: string): string {
  const total = offsetMinutes(d, timeZone);
  const abs = Math.abs(total);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `UTC${total < 0 ? "-" : "+"}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`;
}

/** "2009-10-25T12:27:33+05:30": the same instant written as ISO 8601 local time with its offset. */
export function isoInZone(d: Date, timeZone: string): string {
  const total = offsetMinutes(d, timeZone);
  const shifted = new Date(Math.floor(d.getTime() / 1000) * 1000 + total * 60_000);
  return `${shifted.toISOString().slice(0, 19)}${offsetLabel(d, timeZone).slice(3)}`;
}

export type VideoAge =
  /** Under 24 hours old: counted on the clock. */
  | { kind: "clock"; hours: number; minutes: number }
  /** A day or more: counted on the calendar of the chosen time zone, plus the total in days. */
  | { kind: "calendar"; age: Age; days: number }
  /** The publish time is still ahead (clock skew, or a date the visitor's device disagrees with). */
  | { kind: "future" };

/**
 * How long ago a video was published. From 24 hours on it is a calendar age ("17 years, 1 month, 5 days"),
 * worked out on the dates as they read in `timeZone`, so it always agrees with the date shown.
 */
export function videoAge(published: Date, now: Date, timeZone: string): VideoAge {
  const elapsed = now.getTime() - published.getTime();
  if (elapsed < 0) return { kind: "future" };
  if (elapsed < DAY_MS) return { kind: "clock", hours: Math.floor(elapsed / HOUR_MS), minutes: Math.floor((elapsed % HOUR_MS) / 60_000) };
  const from = calendarDate(published, timeZone);
  const to = calendarDate(now, timeZone);
  return { kind: "calendar", age: channelAge(from, to), days: totalDays(from, to) };
}

/** Whole seconds between two instants, or null when either is missing or they are out of order. */
export function secondsBetween(startIso: string | null, endIso: string | null): number | null {
  if (!startIso || !endIso) return null;
  const s = Math.round((Date.parse(endIso) - Date.parse(startIso)) / 1000);
  return Number.isFinite(s) && s >= 0 ? s : null;
}

/**
 * How far apart "published" and "went live" are, in seconds (positive = went live after it was published).
 * A Premiere is published the moment it starts, so the gap is about zero; a live stream's page is usually
 * published earlier, when the stream was set up.
 */
export function publishToLiveGap(publishedIso: string, actualStartIso: string | null): number | null {
  if (!actualStartIso) return null;
  const s = Math.round((Date.parse(actualStartIso) - Date.parse(publishedIso)) / 1000);
  return Number.isFinite(s) ? s : null;
}

/** A short list for browsers without Intl.supportedValuesOf (pre-2022). */
const FALLBACK_ZONES = [
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Berlin",
  "Europe/Paris",
  "Europe/Madrid",
  "Europe/Moscow",
  "Asia/Dubai",
  "Asia/Karachi",
  "Asia/Kolkata",
  "Asia/Dhaka",
  "Asia/Jakarta",
  "Asia/Shanghai",
  "Asia/Seoul",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Pacific/Auckland",
];

/** Every IANA time zone this browser can format, A to Z. */
export function timeZones(): string[] {
  try {
    const all = (Intl as unknown as { supportedValuesOf?: (key: string) => string[] }).supportedValuesOf?.("timeZone");
    if (all?.length) return all;
  } catch {
    // fall through
  }
  return FALLBACK_ZONES;
}
