"use client";

import { useEffect, useState } from "react";
import { experience } from "@/content/experience";

export type Photo = {
  src: string;
  alt: string;
  orientation: "portrait" | "landscape";
};

type State = { photos: Photo[]; audio: string; ready: boolean };

let cache: State | null = null;
let inflight: Promise<State> | null = null;

function fallback(ready: boolean): State {
  return { photos: experience.photos, audio: experience.audioPath, ready };
}

function load(): Promise<State> {
  if (cache) return Promise.resolve(cache);
  if (!inflight) {
    inflight = fetch("/api/media", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        const photos: Photo[] =
          Array.isArray(d.photos) && d.photos.length > 0
            ? d.photos
            : experience.photos;
        const audio: string = d.audio?.src || experience.audioPath;
        cache = { photos, audio, ready: true };
        return cache;
      })
      .catch(() => {
        inflight = null;
        return fallback(true);
      });
  }
  return inflight;
}

export function useMedia(): State {
  const [state, setState] = useState<State>(fallback(false));

  useEffect(() => {
    let active = true;
    load().then((value) => {
      if (active) setState(value);
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
