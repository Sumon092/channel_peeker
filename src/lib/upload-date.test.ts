import { describe, expect, it } from "vitest";
import { calendarDate, isoInZone, isoUtc, isValidTimeZone, offsetLabel, offsetMinutes, publishToLiveGap, secondsBetween, timeZones, unixSeconds, videoAge } from "./upload-date";

// "Never Gonna Give You Up", as YouTube returns it.
const RICK = new Date("2009-10-25T06:57:33Z");

describe("isoUtc / unixSeconds", () => {
  it("drops milliseconds", () => {
    expect(isoUtc(new Date("2009-10-25T06:57:33.000Z"))).toBe("2009-10-25T06:57:33Z");
  });
  it("counts whole seconds since the Unix epoch", () => {
    expect(unixSeconds(RICK)).toBe(1256453853);
    expect(unixSeconds(new Date("1970-01-01T00:00:01.900Z"))).toBe(1);
  });
});

describe("time zones", () => {
  it("accepts real zones and rejects made-up ones", () => {
    expect(isValidTimeZone("Asia/Dhaka")).toBe(true);
    expect(isValidTimeZone("UTC")).toBe(true);
    expect(isValidTimeZone("Mars/Olympus")).toBe(false);
  });

  it("lists zones the runtime can format", () => {
    const zones = timeZones();
    expect(zones.length).toBeGreaterThan(10);
    for (const z of zones.slice(0, 25)) expect(isValidTimeZone(z)).toBe(true);
  });

  it("finds the offset in force at that instant, following daylight saving", () => {
    expect(offsetMinutes(RICK, "UTC")).toBe(0);
    expect(offsetMinutes(RICK, "Asia/Kolkata")).toBe(330);
    expect(offsetMinutes(RICK, "Asia/Kathmandu")).toBe(345);
    // Oct 25, 2009 was still daylight time in the US (it ended Nov 1) and the last night of summer time in Europe.
    expect(offsetMinutes(RICK, "America/Los_Angeles")).toBe(-420);
    expect(offsetMinutes(new Date("2009-12-25T06:57:33Z"), "America/Los_Angeles")).toBe(-480);
    expect(offsetMinutes(new Date("2009-10-25T00:30:00Z"), "Europe/Berlin")).toBe(120);
    expect(offsetMinutes(new Date("2009-10-25T01:30:00Z"), "Europe/Berlin")).toBe(60);
  });

  it("labels offsets as UTC±hh:mm", () => {
    expect(offsetLabel(RICK, "UTC")).toBe("UTC+00:00");
    expect(offsetLabel(RICK, "Asia/Kolkata")).toBe("UTC+05:30");
    expect(offsetLabel(RICK, "America/Los_Angeles")).toBe("UTC-07:00");
    expect(offsetLabel(RICK, "America/St_Johns")).toBe("UTC-02:30");
  });

  it("writes the instant as ISO 8601 with the zone's offset", () => {
    expect(isoInZone(RICK, "UTC")).toBe("2009-10-25T06:57:33+00:00");
    expect(isoInZone(RICK, "Asia/Kolkata")).toBe("2009-10-25T12:27:33+05:30");
    expect(isoInZone(RICK, "America/Los_Angeles")).toBe("2009-10-24T23:57:33-07:00");
    // Round trip: it is the same instant.
    for (const z of ["Asia/Kolkata", "America/Los_Angeles", "Pacific/Kiritimati", "America/St_Johns"]) expect(new Date(isoInZone(RICK, z)).getTime()).toBe(RICK.getTime());
  });

  it("gives the calendar date the instant falls on in a zone", () => {
    expect(calendarDate(RICK, "UTC").toISOString()).toBe("2009-10-25T00:00:00.000Z");
    // Still October 24 on the US west coast.
    expect(calendarDate(RICK, "America/Los_Angeles").toISOString()).toBe("2009-10-24T00:00:00.000Z");
    expect(calendarDate(new Date("2024-02-29T23:30:00Z"), "Asia/Tokyo").toISOString()).toBe("2024-03-01T00:00:00.000Z");
  });
});

describe("videoAge", () => {
  it("counts hours and minutes under a day", () => {
    expect(videoAge(new Date("2026-11-30T08:00:00Z"), new Date("2026-11-30T08:00:20Z"), "UTC")).toEqual({ kind: "clock", hours: 0, minutes: 0 });
    expect(videoAge(new Date("2026-11-29T10:15:00Z"), new Date("2026-11-30T08:00:00Z"), "UTC")).toEqual({ kind: "clock", hours: 21, minutes: 45 });
    expect(videoAge(new Date("2026-11-29T08:00:01Z"), new Date("2026-11-30T08:00:00Z"), "UTC")).toEqual({ kind: "clock", hours: 23, minutes: 59 });
  });

  it("switches to a calendar age at 24 hours", () => {
    expect(videoAge(new Date("2026-11-29T08:00:00Z"), new Date("2026-11-30T08:00:00Z"), "UTC")).toEqual({ kind: "calendar", age: { years: 0, months: 0, days: 1 }, days: 1 });
  });

  it("counts years, months and days plus the total in days", () => {
    expect(videoAge(RICK, new Date("2026-11-30T12:00:00Z"), "UTC")).toEqual({ kind: "calendar", age: { years: 17, months: 1, days: 5 }, days: 6245 });
    // "Me at the zoo", the first video on YouTube.
    expect(videoAge(new Date("2005-04-24T03:31:52Z"), new Date("2026-11-30T12:00:00Z"), "UTC")).toEqual({ kind: "calendar", age: { years: 21, months: 7, days: 6 }, days: 7890 });
  });

  it("counts on the chosen zone's calendar, so it agrees with the date shown", () => {
    // In Los Angeles this video went up on October 24, one calendar day earlier than in UTC.
    const now = new Date("2026-11-30T12:00:00Z");
    expect(videoAge(RICK, now, "America/Los_Angeles")).toEqual({ kind: "calendar", age: { years: 17, months: 1, days: 6 }, days: 6246 });
    // Exactly one year later by the Tokyo calendar, though only 364 days and a bit have passed in UTC terms.
    expect(videoAge(new Date("2025-03-01T16:00:00Z"), new Date("2026-03-01T15:30:00Z"), "Asia/Tokyo")).toEqual({ kind: "calendar", age: { years: 1, months: 0, days: 0 }, days: 365 });
  });

  it("reports a publish time that is still ahead", () => {
    expect(videoAge(new Date("2026-12-01T00:00:00Z"), new Date("2026-11-30T00:00:00Z"), "UTC")).toEqual({ kind: "future" });
  });
});

describe("live stream helpers", () => {
  it("measures a stream's length", () => {
    expect(secondsBetween("2022-10-21T12:00:06Z", "2022-10-21T12:06:16Z")).toBe(370);
    expect(secondsBetween("2022-10-21T12:00:06Z", null)).toBeNull();
    expect(secondsBetween(null, "2022-10-21T12:06:16Z")).toBeNull();
    expect(secondsBetween("2022-10-21T12:06:16Z", "2022-10-21T12:00:06Z")).toBeNull();
  });

  it("measures the gap between published and went live", () => {
    // A Premiere: published the moment it started.
    expect(publishToLiveGap("2022-10-21T12:00:06Z", "2022-10-21T12:00:06Z")).toBe(0);
    // A live stream: the page was published hours before the stream began.
    expect(publishToLiveGap("2022-07-12T12:12:29Z", "2022-07-12T15:59:30Z")).toBe(13621);
    expect(publishToLiveGap("2022-07-12T12:12:29Z", null)).toBeNull();
  });
});
