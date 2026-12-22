// Centralized "when do we expect to be live" configuration, used to widen
// or narrow YouTube polling frequency. Keeping this separate from the
// caching logic means adding a new recurring service later (e.g. a
// Wednesday night gathering) is a one-line change here, not a change to
// src/lib/youtube.
//
// Only the confirmed Sunday 9:00 AM service is configured — do not invent
// additional recurring services without confirmation from the church.

export const SITE_TIMEZONE = "America/Jamaica";

export interface ServiceWindow {
  /** 0 = Sunday, 1 = Monday, ... 6 = Saturday (matches Date#getDay in the
   *  site's configured timezone). */
  dayOfWeek: number;
  /** Window start, 24h "HH:mm", in SITE_TIMEZONE. */
  startTime: string;
  /** Window end, 24h "HH:mm", in SITE_TIMEZONE. */
  endTime: string;
  label: string;
}

export const serviceWindows: ServiceWindow[] = [
  {
    dayOfWeek: 0, // Sunday
    // Wider than the 9:00 AM service itself: streams have started before
    // 8:45 and run past 11:20, so leave room at both ends.
    startTime: "08:00",
    endTime: "12:30",
    label: "Sunday Worship",
  },
];

/** Returns the current wall-clock time in SITE_TIMEZONE as
 *  { dayOfWeek, minutesSinceMidnight }, without pulling in a date library. */
function getCurrentJamaicaTime(now: Date): { dayOfWeek: number; minutesSinceMidnight: number } {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: SITE_TIMEZONE,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekdayShort = parts.find((p) => p.type === "weekday")?.value ?? "Sun";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dayOfWeek = weekdays.indexOf(weekdayShort);

  // Intl's 24h format can report midnight as "24:00" in some environments —
  // normalize so minutesSinceMidnight always lands in [0, 1440).
  const normalizedHour = hour === 24 ? 0 : hour;

  return { dayOfWeek: dayOfWeek === -1 ? 0 : dayOfWeek, minutesSinceMidnight: normalizedHour * 60 + minute };
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** True when `now` falls inside any configured service window. */
export function isWithinServiceWindow(now: Date = new Date()): boolean {
  const current = getCurrentJamaicaTime(now);

  return serviceWindows.some((window) => {
    if (window.dayOfWeek !== current.dayOfWeek) return false;
    const start = timeToMinutes(window.startTime);
    const end = timeToMinutes(window.endTime);
    return current.minutesSinceMidnight >= start && current.minutesSinceMidnight <= end;
  });
}

/**
 * QUOTA STRATEGY
 * --------------
 * `search.list` costs 100 quota units; `videos.list`, `channels.list` and
 * `playlistItems.list` cost 1 each. The free tier is 10,000 units/day.
 *
 * So the frequent check reads the channel's uploads playlist plus those
 * videos' live status (2 units). `search.list` is only an occasional backup,
 * for a broadcast that hasn't appeared in the uploads playlist.
 *
 * Results are shared by every visitor (see src/lib/youtube/client.ts), so
 * these durations, not traffic, set the usage. Worst case on a Sunday is
 * roughly 5,000 units.
 */
export const cacheDurations = {
  /** Channel ID resolution (handle → UC... ID). Essentially static. */
  channelResolution: 60 * 60 * 24 * 7, // 7 days
  /** A single, manually-configured video's details. */
  latestVideo: 60 * 60, // 1 hour
  /** Uploads + live status, outside / inside a service window. */
  liveCheckOutsideWindow: 60 * 10, // 10 minutes
  liveCheckInsideWindow: 60, // 1 minute
  /** Backup search for a live broadcast, outside / inside a window. */
  liveSearchOutsideWindow: 60 * 60, // 1 hour
  liveSearchInsideWindow: 60 * 15, // 15 minutes
  /** Backup search for an upcoming broadcast. */
  upcomingSearch: 60 * 60 * 3, // 3 hours
} as const;

/** Picks the right live-check cache duration for right now. */
export function getLiveCheckRevalidateSeconds(now: Date = new Date()): number {
  return isWithinServiceWindow(now) ? cacheDurations.liveCheckInsideWindow : cacheDurations.liveCheckOutsideWindow;
}

/** Picks the right backup-search cache duration for right now. */
export function getLiveSearchRevalidateSeconds(now: Date = new Date()): number {
  return isWithinServiceWindow(now) ? cacheDurations.liveSearchInsideWindow : cacheDurations.liveSearchOutsideWindow;
}
