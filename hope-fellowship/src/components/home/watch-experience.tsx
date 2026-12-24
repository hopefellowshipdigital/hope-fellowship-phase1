import Link from "next/link";
import { Play } from "lucide-react";
import { PrimaryButton } from "@/components/ui/buttons";
import { LiveStatusBadge } from "@/components/ui/live-status-badge";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { siteConfig } from "@/config/site";
import { homepageImages } from "@/data/homepage-images";
import { formatJamaicaDateTime, formatShortDate } from "@/lib/datetime";
import type { NormalizedBroadcast, VideoSummary } from "@/lib/youtube/types";

const headings = {
  offline: "Church, wherever you are.",
  replay: "Church, wherever you are.",
  upcoming: "Join our next service.",
  live: "We're live right now.",
} as const;

interface WatchExperienceProps {
  broadcast: NormalizedBroadcast;
  recentVideos: VideoSummary[];
}

/** Up to three recent videos, without the featured one or same-titled re-uploads. */
function pickOthers(broadcast: NormalizedBroadcast, videos: VideoSummary[]): VideoSummary[] {
  const seen = new Set([broadcast.title?.trim().toLowerCase()]);
  return videos
    .filter((video) => {
      const title = video.title.trim().toLowerCase();
      if (video.videoId === broadcast.videoId || seen.has(title)) return false;
      seen.add(title);
      return true;
    })
    .slice(0, 3);
}

export function WatchExperience({ broadcast, recentVideos }: WatchExperienceProps) {
  const { state, title, thumbnail } = broadcast;
  const others = pickOthers(broadcast, recentVideos);
  const date =
    state === "upcoming" && broadcast.scheduledStartTime
      ? formatJamaicaDateTime(broadcast.scheduledStartTime)
      : state === "replay" && broadcast.actualStartTime
        ? formatShortDate(broadcast.actualStartTime)
        : null;
  const mediaTitle = title ?? "Hope Fellowship Worship Service";

  return (
    <div className="panel-gutter mt-[clamp(4.5rem,9vw,8.5rem)]">
      <section className="panel bg-primary text-white" aria-labelledby="watch-heading">
        {state === "live" && (
          <div className="mb-5">
            <LiveStatusBadge status="live" />
          </div>
        )}
        <h2 id="watch-heading" className="display-heading md:!text-[clamp(3.25rem,5.6vw,5.25rem)]">
          {headings[state]}
        </h2>

        <div className="mt-[clamp(1.75rem,3.4vw,3.25rem)] grid gap-[clamp(1.75rem,3.4vw,3.25rem)] lg:grid-cols-[1.7fr_1fr]">
          <Link href="/watch" className="group block rounded-3xl">
            <span className="relative block aspect-video overflow-hidden rounded-3xl bg-midnight">
              {thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element -- external YouTube CDN thumbnail
                <img src={thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <PhotoSlot
                  {...homepageImages.ministries}
                  className="absolute inset-0"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                />
              )}
              <span
                aria-hidden="true"
                className="absolute bottom-4 left-4 grid h-16 w-16 place-items-center rounded-2xl bg-accent text-midnight transition-colors group-hover:bg-white md:bottom-6 md:left-6 md:h-20 md:w-20"
              >
                <Play className="h-7 w-7 fill-current md:h-8 md:w-8" />
              </span>
            </span>
            <span className="mt-5 block text-[clamp(1.375rem,2vw,1.75rem)] font-bold leading-tight group-hover:underline">
              {mediaTitle}
            </span>
            {date && <span className="mt-1.5 block text-sand">{date}</span>}
          </Link>

          <div className="flex flex-col items-start">
            {others.length > 0 && (
              <ul className="mb-7 w-full divide-y divide-white/35">
                {others.map((video) => (
                  <li key={video.videoId} className="py-5 first:pt-0">
                    <a
                      href={video.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-lg hover:underline"
                    >
                      <span className="line-clamp-3 text-xl font-bold leading-snug">{video.title}</span>
                      <span className="mt-1 block text-sand">{formatShortDate(video.publishedAt)}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <PrimaryButton
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white px-7 py-4 text-midnight hover:bg-sand"
            >
              Subscribe on YouTube
            </PrimaryButton>
          </div>
        </div>
      </section>
    </div>
  );
}
