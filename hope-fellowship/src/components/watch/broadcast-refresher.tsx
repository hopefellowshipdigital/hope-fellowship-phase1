"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useBroadcastStatus, type BroadcastStatus } from "./use-broadcast-status";

/**
 * Switches an already-open page to the live service when it starts.
 *
 * It never interrupts someone: a viewer using the video player gets a
 * button instead, and a page showing the live service is left alone when
 * the stream ends, since viewers may be behind or have rewound.
 */
export function BroadcastRefresher({ state, videoId }: BroadcastStatus) {
  const router = useRouter();
  const latest = useBroadcastStatus();
  const [offerSwitch, setOfferSwitch] = useState(false);
  const [isPending, startTransition] = useTransition();

  const latestState = latest?.state;
  const latestVideoId = latest?.videoId;
  const isNewBroadcast =
    state !== "live" &&
    (latestState === "live" || latestState === "upcoming") &&
    (latestState !== state || latestVideoId !== videoId);

  useEffect(() => {
    if (!isNewBroadcast) return;
    // Focus sits on the iframe once someone has clicked into the player.
    if (document.activeElement?.tagName === "IFRAME") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOfferSwitch(true);
      return;
    }
    router.refresh();
  }, [isNewBroadcast, latest, router]);

  if (!offerSwitch || !isNewBroadcast || latestState !== "live") return null;

  return (
    <div className="fixed inset-x-4 bottom-24 z-50 flex justify-center lg:bottom-6" role="status">
      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(() => router.refresh())}
        className="rounded-full bg-accent px-6 py-3 text-sm font-bold text-midnight shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        We&apos;re live now. Watch the service
      </button>
    </div>
  );
}
