"use client";

import { useCallback, useState } from "react";
import { track } from "@/lib/track";

export function useExperience(total: number) {
  const [current, setCurrent] = useState(1);
  const [unlocked, setUnlocked] = useState(1);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (chapter: number) => {
      if (chapter < 1 || chapter > total) return;
      if (chapter > unlocked || chapter === current) return;
      setDirection(chapter > current ? 1 : -1);
      setCurrent(chapter);
    },
    [current, unlocked, total]
  );

  const next = useCallback(() => {
    if (current < unlocked && current < total) {
      setDirection(1);
      setCurrent(current + 1);
    }
  }, [current, unlocked, total]);

  const prev = useCallback(() => {
    if (current > 1) {
      setDirection(-1);
      setCurrent(current - 1);
    }
  }, [current]);

  const complete = useCallback(
    (chapter: number) => {
      const target = Math.min(chapter + 1, total);
      track("chapter", "Completed chapter", String(chapter));
      setUnlocked((u) => Math.max(u, target));
      setDirection(1);
      setCurrent(target);
    },
    [total]
  );

  const restart = useCallback(() => {
    setDirection(-1);
    setCurrent(1);
    setUnlocked(1);
  }, []);

  return { current, unlocked, direction, goTo, next, prev, complete, restart };
}
