"use client";

import { useSyncExternalStore } from "react";
import { isWithinServiceWindow } from "@/config/service-windows";
import type { BroadcastState } from "@/lib/youtube/types";

export interface BroadcastStatus {
  state: BroadcastState;
  videoId: string | null;
}

const TICK_MS = 60_000;
const QUIET_INTERVAL_MS = 5 * 60_000;

// One shared poller per tab, however many components read the status.
let status: BroadcastStatus | null = null;
let lastCheckedAt = 0;
let timer: ReturnType<typeof setInterval> | undefined;
const listeners = new Set<() => void>();

async function check() {
  if (document.visibilityState !== "visible") return;

  const busy = isWithinServiceWindow() || status?.state === "live" || status?.state === "upcoming";
  const minimumGap = busy ? TICK_MS / 2 : QUIET_INTERVAL_MS;
  if (Date.now() - lastCheckedAt < minimumGap) return;
  lastCheckedAt = Date.now();

  try {
    const response = await fetch("/api/broadcast-status");
    if (!response.ok) return;
    status = (await response.json()) as BroadcastStatus;
    listeners.forEach((listener) => listener());
  } catch {
    // Offline or a blip — keep the current status and try again next tick.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    timer = setInterval(check, TICK_MS);
    document.addEventListener("visibilitychange", check);
    void check();
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    }
  };
}

/** Latest broadcast status, or null until the first check completes. */
export function useBroadcastStatus(): BroadcastStatus | null {
  return useSyncExternalStore(
    subscribe,
    () => status,
    () => null
  );
}
