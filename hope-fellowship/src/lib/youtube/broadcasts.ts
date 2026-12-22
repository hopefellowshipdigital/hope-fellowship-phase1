import "server-only";
import { cache } from "react";
import { youtubeGet } from "./client";
import { resolveChannelId } from "./channel";
import { getRecentVideoDetails, getVideoDetails, type VideoDetails } from "./videos";
import { manualOverride } from "@/config/broadcast";
import {
  cacheDurations,
  getLiveCheckRevalidateSeconds,
  getLiveSearchRevalidateSeconds,
} from "@/config/service-windows";
import type { NormalizedBroadcast } from "./types";

interface SearchListResponse {
  items?: { id: { videoId?: string } }[];
}

/** A branded "we have no data at all" result — the true last resort. */
function brandedOfflineFallback(): NormalizedBroadcast {
  return {
    state: "offline",
    videoId: null,
    title: null,
    description: null,
    thumbnail: null,
    channelTitle: null,
    scheduledStartTime: null,
    actualStartTime: null,
    actualEndTime: null,
    watchUrl: null,
    embedUrl: null,
    isManualOverride: false,
    isFallback: true,
  };
}

function embedUrlFor(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}

function watchUrlFor(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

/**
 * In-memory cache of the last successful broadcast resolution, used as a
 * fallback when a fresh lookup fails (e.g. a transient network error) —
 * see the brief's fallback order: manual video → cached previous result →
 * channel link → branded offline. This persists for the lifetime of a
 * given server instance; it's a best-effort layer on top of, not a
 * replacement for, Next's fetch-level Data Cache in client.ts, which is
 * what actually protects the YouTube quota across requests/instances.
 */
let lastKnownGoodBroadcast: NormalizedBroadcast | null = null;

/** A scheduled stream this long past its start time was abandoned. */
const ABANDONED_AFTER_MS = 3 * 60 * 60 * 1000;

function isGenuinelyUpcoming(video: VideoDetails): boolean {
  if (video.liveStatus !== "upcoming" || !video.scheduledStartTime) return false;
  return Date.parse(video.scheduledStartTime) > Date.now() - ABANDONED_AFTER_MS;
}

/**
 * Backup lookup via search.list (100 units), for a broadcast that isn't in
 * the uploads playlist. A failure here returns null rather than discarding
 * the good data the cheap check already found.
 */
async function searchBroadcast(channelId: string, eventType: "live" | "upcoming"): Promise<VideoDetails | null> {
  try {
    const result = await youtubeGet<SearchListResponse>(
      "search",
      {
        part: "id",
        channelId,
        eventType,
        type: "video",
        order: "date",
        maxResults: "1",
      },
      {
        revalidateSeconds: eventType === "live" ? getLiveSearchRevalidateSeconds() : cacheDurations.upcomingSearch,
        tags: [`broadcast-${eventType}`],
      }
    );

    const videoId = result.items?.[0]?.id.videoId;
    // Re-check the video itself: the cached search can outlive the stream.
    return videoId ? await getVideoDetails(videoId, getLiveCheckRevalidateSeconds()) : null;
  } catch {
    return null;
  }
}

function toBroadcast(state: NormalizedBroadcast["state"], video: VideoDetails): NormalizedBroadcast {
  return {
    state,
    videoId: video.videoId,
    title: video.title,
    description: video.description,
    thumbnail: video.thumbnail,
    channelTitle: video.channelTitle,
    scheduledStartTime: video.scheduledStartTime,
    actualStartTime: video.actualStartTime,
    actualEndTime: video.actualEndTime,
    watchUrl: watchUrlFor(video.videoId),
    embedUrl: embedUrlFor(video.videoId),
    isManualOverride: false,
    isFallback: false,
  };
}

/** Builds a NormalizedBroadcast from a manual override, resolving/validating
 *  the referenced video against the real API where a video ID is given. */
async function resolveManualOverride(): Promise<NormalizedBroadcast | null> {
  if (manualOverride.mode === "auto") return null;

  if (manualOverride.mode === "offline") {
    return { ...brandedOfflineFallback(), isManualOverride: true, isFallback: false };
  }

  const videoId = manualOverride.videoId?.trim();
  let details = null;
  if (videoId) {
    try {
      details = await getVideoDetails(videoId);
    } catch {
      // Fall through — an invalid/unreachable manual video ID shouldn't
      // crash the page; treat it like no video ID was given.
      details = null;
    }
  }

  const base: NormalizedBroadcast = {
    state: manualOverride.mode,
    videoId: videoId || null,
    title: manualOverride.title || details?.title || null,
    description: details?.description ?? null,
    thumbnail: details?.thumbnail ?? null,
    channelTitle: details?.channelTitle ?? null,
    scheduledStartTime: manualOverride.scheduledStartTime || details?.scheduledStartTime || null,
    actualStartTime: details?.actualStartTime ?? null,
    actualEndTime: details?.actualEndTime ?? null,
    watchUrl: videoId ? watchUrlFor(videoId) : null,
    embedUrl: videoId ? embedUrlFor(videoId) : null,
    isManualOverride: true,
    isFallback: false,
  };

  return base;
}

/** The real, automatic detection flow: live → upcoming → latest upload. */
async function resolveAutoBroadcast(): Promise<NormalizedBroadcast> {
  const channelId = await resolveChannelId();
  const recent = await getRecentVideoDetails(channelId);

  const live = recent.find((video) => video.liveStatus === "live");
  if (live) return toBroadcast("live", live);

  const [searchedLive, searchedUpcoming] = await Promise.all([
    searchBroadcast(channelId, "live"),
    searchBroadcast(channelId, "upcoming"),
  ]);
  const liveFromSearch = [searchedLive, searchedUpcoming].find((video) => video?.liveStatus === "live");
  if (liveFromSearch) return toBroadcast("live", liveFromSearch);

  // Soonest first, in case several services are scheduled ahead.
  const [upcoming] = [...recent, ...(searchedUpcoming ? [searchedUpcoming] : [])]
    .filter(isGenuinelyUpcoming)
    .sort((a, b) => Date.parse(a.scheduledStartTime ?? "") - Date.parse(b.scheduledStartTime ?? ""));
  if (upcoming) return toBroadcast("upcoming", upcoming);

  // Nothing live or upcoming — show the latest finished video. A completed
  // livestream is a "replay"; an ordinary upload is the "offline" state.
  const latest = recent.find((video) => video.liveStatus === "none");
  if (latest) return toBroadcast(latest.actualEndTime ? "replay" : "offline", latest);

  // Channel resolved fine but has no videos at all yet.
  return brandedOfflineFallback();
}

/**
 * The single entry point every page should use. Resolves manual override
 * first, then falls back to real YouTube detection, then to the last
 * known-good result, then to a branded offline state — the site never
 * shows a broken or blank Watch experience. Wrapped in React's cache() so a
 * layout, page and metadata share one lookup per render.
 */
export const getBroadcastData = cache(async (): Promise<NormalizedBroadcast> => {
  try {
    const manual = await resolveManualOverride();
    if (manual) {
      lastKnownGoodBroadcast = manual;
      return manual;
    }

    const auto = await resolveAutoBroadcast();
    lastKnownGoodBroadcast = auto;
    return auto;
  } catch {
    if (lastKnownGoodBroadcast) {
      return { ...lastKnownGoodBroadcast, isFallback: true };
    }
    return brandedOfflineFallback();
  }
});
