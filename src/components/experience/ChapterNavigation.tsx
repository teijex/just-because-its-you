"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  current: number;
  unlocked: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
};

const pill =
  "pointer-events-auto inline-flex min-h-11 items-center gap-1 rounded-full border border-rose bg-warm/90 px-4 text-sm font-medium text-wine shadow backdrop-blur transition hover:bg-blush";

export default function ChapterNavigation({
  current,
  unlocked,
  total,
  onPrev,
  onNext,
}: Props) {
  const canPrev = current > 1;
  const canNext = current < unlocked && current < total;

  if (!canPrev && !canNext) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-between px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      {canPrev ? (
        <button type="button" onClick={onPrev} className={pill}>
          <ChevronLeft size={16} aria-hidden /> Back
        </button>
      ) : (
        <span />
      )}
      {canNext ? (
        <button type="button" onClick={onNext} className={pill}>
          Next <ChevronRight size={16} aria-hidden />
        </button>
      ) : (
        <span />
      )}
    </div>
  );
            }
