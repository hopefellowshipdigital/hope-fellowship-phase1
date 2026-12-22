import type { Metadata } from "next";
import { connection } from "next/server";
import { CinematicHero } from "@/components/home/cinematic-hero";
import { SundayInfoPanel } from "@/components/home/sunday-info-panel";
import { WelcomeStory } from "@/components/home/welcome-story";
import { WatchExperience } from "@/components/home/watch-experience";
import { NextStepMosaic } from "@/components/home/next-step-mosaic";
import { FeaturedMessage } from "@/components/home/featured-message";
import { TransformationStory } from "@/components/home/transformation-story";
import { ChurchLifeSection } from "@/components/home/church-life-section";
import { FinalInvitation } from "@/components/home/final-invitation";
import { BroadcastRefresher } from "@/components/watch/broadcast-refresher";
import { Reveal } from "@/components/ui/reveal";
import { getBroadcastData } from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Home",
};

export default async function HomePage() {
  // Render per request: a cached page could show last week's service while
  // the church is live. The YouTube data itself is still cached and shared.
  await connection();

  // Fetched once here and passed down, so the homepage never issues more
  // than one YouTube-derived data request per render, however many
  // sections end up reflecting it.
  const broadcast = await getBroadcastData();

  return (
    <>
      <BroadcastRefresher state={broadcast.state} videoId={broadcast.videoId} />
      <CinematicHero broadcast={broadcast} />
      <SundayInfoPanel />
      <Reveal>
        <WelcomeStory />
      </Reveal>
      <WatchExperience broadcast={broadcast} />
      <Reveal>
        <NextStepMosaic />
      </Reveal>
      <Reveal>
        <FeaturedMessage />
      </Reveal>
      <Reveal>
        <TransformationStory />
      </Reveal>
      <ChurchLifeSection />
      <FinalInvitation />
    </>
  );
}
