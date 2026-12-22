import "server-only";
import { youtubeGet } from "./client";
import { resolveUploadsPlaylistId } from "./channel";
import { cacheDurations, getLiveCheckRevalidateSeconds } from "@/config/service-windows";
import type { VideoSummary } from "./types";

interface PlaylistItemsResponse {
  items?: {
    snippet: {
      title: string;
      description: string;
      publishedAt: string;
      resourceId: { videoId: string };
      thumbnails?: { high?: { url: string }; medium?: { url: string }; default?: { url: string } };
    };
  }[];
}

function bestThumbnail(thumbnails?: {
  high?: { url: string };
  medium?: { url: string };
  default?: { url: string };
}): string | null {
  return thumbnails?.high?.url ?? thumbnails?.medium?.url ?? thumbnails?.default?.url ?? null;
}

/** How many uploads each check reads. One request costs 1 unit whatever the
 *  size, so detection and the "recent videos" grid share a single call. */
const UPLOADS_TO_READ = 15;

/**
 * Returns up to `limit` of the channel's most recent uploads, via the
 * uploads playlist (1 unit) rather than search.list (100 units).
 */
export async function getRecentVideos(channelId: string, limit = 6): Promise<VideoSummary[]> {
  const uploadsPlaylistId = await resolveUploadsPlaylistId(channelId);
  if (!uploadsPlaylistId) return [];

  const result = await youtubeGet<PlaylistItemsResponse>(
    "playlistItems",
    {
      part: "snippet",
      playlistId: uploadsPlaylistId,
      maxResults: String(UPLOADS_TO_READ),
    },
    { revalidateSeconds: getLiveCheckRevalidateSeconds(), tags: ["recent-videos"] }
  );

  return (result.items ?? [])
    .filter((item) => Boolean(item.snippet.resourceId?.videoId))
    .slice(0, limit)
    .map((item) => ({
      videoId: item.snippet.resourceId.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: bestThumbnail(item.snippet.thumbnails),
      publishedAt: item.snippet.publishedAt,
      watchUrl: `https://www.youtube.com/watch?v=${item.snippet.resourceId.videoId}`,
    }));
}

/** Recent uploads with their live status, newest first (2 units total). */
export async function getRecentVideoDetails(channelId: string): Promise<VideoDetails[]> {
  const recent = await getRecentVideos(channelId, UPLOADS_TO_READ);
  if (recent.length === 0) return [];

  const details = await fetchVideoDetails(
    recent.map((video) => video.videoId),
    getLiveCheckRevalidateSeconds()
  );
  const byId = new Map(details.map((video) => [video.videoId, video]));
  return recent.flatMap((video) => byId.get(video.videoId) ?? []);
}

interface VideoListResponse {
  items?: {
    id: string;
    snippet: {
      title: string;
      description: string;
      channelTitle: string;
      publishedAt: string;
      thumbnails?: { high?: { url: string }; medium?: { url: string }; default?: { url: string } };
      liveBroadcastContent?: string;
    };
    liveStreamingDetails?: {
      scheduledStartTime?: string;
      actualStartTime?: string;
      actualEndTime?: string;
    };
  }[];
}

export interface VideoDetails {
  videoId: string;
  title: string;
  description: string;
  channelTitle: string;
  thumbnail: string | null;
  publishedAt: string;
  /** YouTube's own status for the video right now. */
  liveStatus: "live" | "upcoming" | "none";
  scheduledStartTime: string | null;
  actualStartTime: string | null;
  actualEndTime: string | null;
}

async function fetchVideoDetails(videoIds: string[], revalidateSeconds: number): Promise<VideoDetails[]> {
  const result = await youtubeGet<VideoListResponse>(
    "videos",
    { part: "snippet,liveStreamingDetails", id: videoIds.join(",") },
    { revalidateSeconds, tags: ["video-details"] }
  );

  return (result.items ?? []).map((item) => {
    const status = item.snippet.liveBroadcastContent;
    return {
      videoId: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      channelTitle: item.snippet.channelTitle,
      thumbnail: bestThumbnail(item.snippet.thumbnails),
      publishedAt: item.snippet.publishedAt,
      liveStatus: status === "live" || status === "upcoming" ? status : "none",
      scheduledStartTime: item.liveStreamingDetails?.scheduledStartTime ?? null,
      actualStartTime: item.liveStreamingDetails?.actualStartTime ?? null,
      actualEndTime: item.liveStreamingDetails?.actualEndTime ?? null,
    };
  });
}

/** Full details for a single, known video ID — used both for real
 *  YouTube results and to validate a manually-configured video ID. */
export async function getVideoDetails(
  videoId: string,
  revalidateSeconds: number = cacheDurations.latestVideo
): Promise<VideoDetails | null> {
  const [details] = await fetchVideoDetails([videoId], revalidateSeconds);
  return details ?? null;
}
