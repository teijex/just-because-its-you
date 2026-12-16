"use client";

import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  available: boolean;
  playing: boolean;
  onToggle: () => void;
};

export default function SoundControl({ available, playing, onToggle }: Props) {
  if (!available) return null;

  return (
    <div className="pointer-events-auto">
      <button
        type="button"
        onClick={onToggle}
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
