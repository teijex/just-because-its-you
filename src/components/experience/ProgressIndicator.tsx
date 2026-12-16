"use client";

import { Check, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  chapters: { id: number; label: string }[];
  current: number;
  unlocked: number;
  onSelect: (chapter: number) => void;
};

export default function ProgressIndicator({
  chapters,
  current,
  unlocked,
  onSelect,
}: Props) {
  const active = chapters.find((c) => c.id === current);

  return (
    <nav
      aria-label="Chapter progress"
      className="pointer-events-auto flex-1 rounded-2xl border border-rose/50 bg-warm/85 px-3 py-2 shadow-sm backdrop-blur"
    >
      <ol className="flex items-center">
        {chapters.map((ch, i) => {
          const isActive = ch.id === current;
          const locked = ch.id > unlocked;
          const done = ch.id < unlocked;
          const last = i === chapters.length - 1;
          return (
            <li key={ch.id} className={cn("flex items-center", !last && "flex-1")}>
              <button
                type="button"
                onClick={() => onSelect(ch.id)}
                disabled={locked}
                aria-current={isActive ? "step" : undefined}
                aria-label={`Chapter ${ch.id}: ${ch.label}${
                  locked ? " (locked)" : done ? " (completed)" : ""
                }`}
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition",
                  isActive &&
                    "bg-burgundy text-warm ring-2 ring-rose ring-offset-1 ring-offset-warm",
                  !isActive && done && "bg-rose/40 text-wine",
                  !isActive && !done && !locked && "border border-rose bg-blush text-wine",
                  locked && "cursor-not-allowed border border-dashed border-rose text-rose"
                )}
              >
                {isActive ? (
                  ch.id
                ) : locked ? (
                  <Lock size={12} aria-hidden />
                ) : done ? (
                  <Check size={14} aria-hidden />
                ) : (
                  ch.id
                )}
              </button>
              {!last && (
                <span
                  aria-hidden
                  className={cn(
                    "mx-0.5 h-px flex-1",
                    ch.id < unlocked ? "bg-burgundy/50" : "bg-rose/40"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
      {active && (
        <p className="mt-1 text-center text-[10px] uppercase tracking-[0.18em] text-burgundy">
          Chapter {active.id} · {active.label}
        </p>
      )}
    </nav>
  );
          }
