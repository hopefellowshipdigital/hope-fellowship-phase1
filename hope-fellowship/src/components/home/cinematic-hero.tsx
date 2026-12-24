import Image from "next/image";
import { PrimaryButton } from "@/components/ui/buttons";
import { LiveStatusBadge } from "@/components/ui/live-status-badge";
import { homepageImages } from "@/data/homepage-images";
import type { NormalizedBroadcast } from "@/lib/youtube/types";

/**
 * CinematicHero — the church in daylight. On phones the photo sits above
 * the headline so the cross stays clear; from `md` up it fills the panel.
 */
export function CinematicHero({ broadcast }: { broadcast: NormalizedBroadcast }) {
  const isLive = broadcast.state === "live";
  const { photo } = homepageImages.hero;

  return (
    <div className="panel-gutter">
      <section
        aria-label="Welcome"
        className="panel relative flex min-h-[42rem] flex-col justify-end overflow-hidden bg-midnight !pb-6 text-white md:min-h-[clamp(36rem,52vw,47.5rem)] md:!pb-[clamp(1.5rem,4vw,3.75rem)]"
      >
        <div className="absolute inset-x-0 top-0 h-[26rem] md:h-full">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: photo.focalPosition }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-midnight md:from-38% md:via-midnight/80 md:via-78% md:to-midnight/95" />
        </div>

        <div className="relative">
          {isLive && (
            <div className="mb-5">
              <LiveStatusBadge status="live" />
            </div>
          )}
          <h1 className="text-[clamp(3.5rem,9.4vw,8.75rem)] font-extrabold leading-[0.9] tracking-[-0.035em]">
            {isLive ? "We're live now." : "Hope Lives Here."}
          </h1>
          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-lg font-medium md:text-[1.375rem]">
              {isLive
                ? "The service is happening right now. Join us from wherever you are."
                : "Come worship, connect and grow with us."}
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <PrimaryButton href={isLive ? "/watch" : "/plan-your-visit"} className="px-5 py-4 md:px-7">
                {isLive ? "Watch live" : "Plan your visit"}
              </PrimaryButton>
              <PrimaryButton
                href={isLive ? "/prayer" : "/watch"}
                className="bg-white px-5 py-4 text-midnight hover:bg-sand md:px-7"
              >
                {isLive ? "Request prayer" : "Watch online"}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
