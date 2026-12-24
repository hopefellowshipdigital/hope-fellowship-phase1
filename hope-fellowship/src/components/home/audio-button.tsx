"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { PrimaryButton } from "@/components/ui/buttons";

/** Plays a short recording. Nothing downloads until the visitor presses it. */
export function AudioButton({ src, label }: { src: string; label: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      // A blocked or failed start leaves the button ready to try again.
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <PrimaryButton type="button" onClick={toggle} className="px-7 py-4">
        {playing ? (
          <Pause className="h-5 w-5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="h-5 w-5 fill-current" aria-hidden="true" />
        )}
        {playing ? "Pause" : label}
      </PrimaryButton>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      />
    </>
  );
}
