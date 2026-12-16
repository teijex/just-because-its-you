"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { upload } from "@vercel/blob/client";
import {
  Camera,
  LogOut,
  MessageCircle,
  Music,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";

type Ev = { ts: number; kind: string; question: string; answer: string };
type Media = {
  configured: boolean;
  photos: { src: string; alt: string; orientation: "portrait" | "landscape" }[];
  audio: { src: string; name: string } | null;
};

const card =
  "rounded-2xl border border-rose/60 bg-warm p-5 shadow-[0_14px_36px_-18px_rgba(87,44,61,0.45)]";
const btn =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-burgundy px-5 text-sm font-semibold text-warm hover:bg-wine disabled:opacity-60";
const btnLight =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-rose bg-warm px-4 text-sm font-medium text-wine hover:bg-blush";

function safeName(name: string) {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9.]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(-60) || "file"
  );
}

function orientationOf(file: File): Promise<"portrait" | "landscape"> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      resolve(img.naturalWidth > img.naturalHeight ? "landscape" : "portrait");
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      resolve("portrait");
      URL.revokeObjectURL(url);
    };
    img.src = url;
  });
}

function describe(e: Ev) {
  if (e.kind === "chapter") return `Completed chapter ${e.answer}`;
  return e.answer;
}

const kindLabel: Record<string, string> = {
  chapter: "Progress",
  plea: "Courtroom",
  quiz: "Game",
  finale: "Final question",
};

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [events, setEvents] = useState<Ev[]>([]);
  const [redisOk, setRedisOk] = useState(true);
  const [media, setMedia] = useState<Media | null>(null);
  const [busy, setBusy] = useState("");
  const [msg, setMsg] = useState("");

  const loadAll = useCallback(async () => {
    const [a, m] = await Promise.all([
      fetch("/api/admin/answers", { cache: "no-store" }),
      fetch("/api/media", { cache: "no-store" }),
    ]);
    if (a.status === 401) {
      setAuthed(false);
      return;
    }
    const answers = await a.json();
    setEvents(answers.events ?? []);
    setRedisOk(Boolean(answers.configured));
    setMedia(await m.json());
  }, []);

  useEffect(() => {
    fetch("/api/admin/session", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        setAuthed(Boolean(d.ok));
        if (d.ok) loadAll();
      })
      .catch(() => setAuthed(false));
  }, [loadAll]);

  async function login(e: FormEvent) {
    e.preventDefault();
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error ?? "Could not log in.");
      return;
    }
    setPassword("");
    setAuthed(true);
    loadAll();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthed(false);
  }

  async function remove(url: string) {
    if (!window.confirm("Delete this file?")) return;
    setBusy("Deleting…");
    await fetch("/api/admin/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    setBusy("");
    await loadAll();
  }

  async function onPhotos(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length === 0) return;
    setMsg("");
    setBusy("Uploading photos…");
    try {
      for (const file of files) {
        const o = await orientationOf(file);
        await upload(`photos/${o}-${safeName(file.name)}`, file, {
          access: "public",
          handleUploadUrl: "/api/admin/upload",
        });
      }
      setMsg("Photos uploaded.");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Upload failed.");
    }
    setBusy("");
    await loadAll();
  }

  async function onMusic(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setMsg("");
    setBusy("Uploading music…");
    const previous = media?.audio?.src;
    try {
      await upload(`music/${safeName(file.name)}`, file, {
        access: "public",
        handleUploadUrl: "/api/admin/upload",
      });
      if (previous) {
        await fetch("/api/admin/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: previous }),
        });
      }
      setMsg("Music uploaded. It replaces the old track.");
    } catch (err) {
      setMsg(err instanceof Error ? err.message : "Upload failed.");
    }
    setBusy("");
    await loadAll();
  }

  async function clearAnswers() {
    if (!window.confirm("Clear all recorded answers?")) return;
    await fetch("/api/admin/answers", { method: "DELETE" });
    await loadAll();
  }

  if (authed === null) {
    return <p className="p-6 text-center text-wine">Loading…</p>;
  }

  if (!authed) {
    return (
      <main className="flex min-h-dvh items-center justify-center px-5">
        <form onSubmit={login} className={`${card} w-full max-w-sm`}>
          <h1 className="font-display text-2xl text-wine">Admin</h1>
          <p className="mt-1 text-sm text-wine/70">
            Enter your admin password.
          </p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            aria-label="Password"
            className="mt-4 min-h-12 w-full rounded-xl border border-rose bg-blush/40 px-4 text-wine"
          />
          {error && (
            <p role="alert" className="mt-3 text-sm text-burgundy">
              {error}
            </p>
          )}
          <button type="submit" className={`${btn} mt-4 w-full`}>
            Log in
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-xl space-y-5 px-4 pb-16 pt-6">
      <header className="flex items-center justify-between">
        <h1 className="font-display text-2xl text-wine">Admin</h1>
        <button type="button" onClick={logout} className={btnLight}>
          <LogOut size={16} aria-hidden /> Log out
        </button>
      </header>

      {(busy || msg) && (
        <p role="status" className="rounded-xl bg-cream p-3 text-sm text-wine">
          {busy || msg}
        </p>
      )}

      <section className={card}>
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-xl text-wine">
            <MessageCircle size={18} aria-hidden /> Her answers
          </h2>
          <div className="flex gap-2">
            <button type="button" onClick={loadAll} className={btnLight}>
              <RefreshCw size={16} aria-hidden /> Refresh
            </button>
          </div>
        </div>
        {!redisOk && (
          <p className="mt-3 text-sm text-burgundy">
            The answers database is not connected yet. Follow the Redis step in
            the setup guide.
          </p>
        )}
        {redisOk && events.length === 0 && (
          <p className="mt-3 text-sm text-wine/70">No answers yet.</p>
        )}
        <ul className="mt-3 divide-y divide-rose/40">
          {events.map((ev, i) => (
            <li key={`${ev.ts}-${i}`} className="py-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-burgundy">
                {kindLabel[ev.kind] ?? ev.kind} ·{" "}
                {new Date(ev.ts).toLocaleString()}
              </p>
              {ev.kind !== "chapter" && (
                <p className="mt-1 text-sm text-wine/70">{ev.question}</p>
              )}
              <p className="mt-0.5 font-medium text-wine">{describe(ev)}</p>
            </li>
          ))}
        </ul>
        {events.length > 0 && (
          <button
            type="button"
            onClick={clearAnswers}
            className={`${btnLight} mt-3`}
          >
            <Trash2 size={16} aria-hidden /> Clear all answers
          </button>
        )}
      </section>

      <section className={card}>
        <h2 className="flex items-center gap-2 font-display text-xl text-wine">
          <Camera size={18} aria-hidden /> Photos
        </h2>
        {media && !media.configured && (
          <p className="mt-3 text-sm text-burgundy">
            File storage is not connected yet. Follow the Blob step in the setup
            guide.
          </p>
        )}
        <label className={`${btn} mt-3 cursor-pointer`}>
          <Upload size={16} aria-hidden /> Upload photos
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            onChange={onPhotos}
            className="sr-only"
          />
        </label>
        <p className="mt-2 text-xs text-wine/60">
          JPG, PNG or WebP. You can pick several at once.
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {(media?.photos ?? []).map((p) => (
            <div key={p.src} className="relative">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-square w-full rounded-lg object-cover"
              />
              <button
                type="button"
                onClick={() => remove(p.src)}
                aria-label="Delete photo"
                className="absolute right-1 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-wine/85 text-warm"
              >
                <Trash2 size={14} aria-hidden />
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className={card}>
        <h2 className="flex items-center gap-2 font-display text-xl text-wine">
          <Music size={18} aria-hidden /> Music
        </h2>
        {media?.audio ? (
          <div className="mt-3">
            <p className="truncate text-sm text-wine">{media.audio.name}</p>
            <audio controls src={media.audio.src} className="mt-2 w-full" />
            <button
              type="button"
              onClick={() => media.audio && remove(media.audio.src)}
              className={`${btnLight} mt-3`}
            >
              <Trash2 size={16} aria-hidden /> Remove music
            </button>
          </div>
        ) : (
          <p className="mt-3 text-sm text-wine/70">No music uploaded.</p>
        )}
        <label className={`${btn} mt-3 cursor-pointer`}>
          <Upload size={16} aria-hidden /> Upload music
          <input
            type="file"
            accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/wav,audio/ogg"
            onChange={onMusic}
            className="sr-only"
          />
        </label>
        <p className="mt-2 text-xs text-wine/60">
          MP3 or M4A, up to 30 MB. Only use music you have the rights to. A new
          upload replaces the old one.
        </p>
      </section>
    </main>
  );
      }
