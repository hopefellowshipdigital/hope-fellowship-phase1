import type { Metadata } from "next";
import { connection } from "next/server";
import { CinematicHero } from "@/components/home/cinematic-hero";
import { SundayInfoPanel } from "@/components/home/sunday-info-panel";
import { WelcomeStory } from "@/components/home/welcome-story";
import { WatchExperience } from "@/components/home/watch-experience";
import { NextStepMosaic } from "@/components/home/next-step-mosaic";
import { FirstSunday } from "@/components/home/first-sunday";
import { PastorWelcome } from "@/components/home/pastor-welcome";
import { FinalInvitation } from "@/components/home/final-invitation";
import { BroadcastRefresher } from "@/components/watch/broadcast-refresher";
import { Reveal } from "@/components/ui/reveal";
import { getWatchPageData } from "@/lib/youtube/watch-data";

export const metadata: Metadata = {
  title: { absolute: "Hope Fellowship Church | Kingston, Jamaica" },
};

export default async function HomePage() {
  // Render per request: a cached page could show last week's service while
  // the church is live. The YouTube data itself is still cached and shared.
  await connection();

  // Fetched once here and passed down, so the homepage never issues more
  // than one YouTube-derived data request per render, however many
  // sections end up reflecting it.
  const { broadcast, recentVideos } = await getWatchPageData();

  return (
    <>
      <BroadcastRefresher state={broadcast.state} videoId={broadcast.videoId} />
      <CinematicHero broadcast={broadcast} />
      <SundayInfoPanel />
      <Reveal>
        <WelcomeStory />
      </Reveal>
      <FirstSunday />
      <PastorWelcome />
      <WatchExperience broadcast={broadcast} recentVideos={recentVideos} />
      <Reveal>
        <NextStepMosaic />
      </Reveal>
      <FinalInvitation />
    </>
  );
}
