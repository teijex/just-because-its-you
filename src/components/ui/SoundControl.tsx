"use client";

import { useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { experience } from "@/content/experience";
import { cn } from "@/lib/utils";

export default function SoundControl() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const src = experience.audioPath;

  if (!src) return null;

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="pointer-events-auto">
      <audio ref={audioRef} src={src} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Mute music" : "Play music"}
        className={cn(
          "flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-rose/60 bg-warm/90 px-3 text-xs font-medium shadow-sm backdrop-blur transition",
          playing ? "text-burgundy" : "text-wine/60"
        )}
      >
        {playing ? <Volume2 size={18} aria-hidden /> : <VolumeX size={18} aria-hidden />}
        <span className="hidden sm:inline">{playing ? "Music on" : "Music off"}</span>
      </button>
    </div>
  );
}
