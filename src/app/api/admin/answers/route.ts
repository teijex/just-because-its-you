import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { EVENTS_KEY, getRedis, type TrackEvent } from "@/lib/redis";

export const dynamic = "force-dynamic";

function toEvent(item: unknown): TrackEvent | null {
  try {
    const value = typeof item === "string" ? JSON.parse(item) : item;
    if (value && typeof value === "object") return value as TrackEvent;
  } catch {
    // skip bad rows
  }
  return null;
}

export async function GET() {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  }
  const redis = getRedis();
  if (!redis) return NextResponse.json({ configured: false, events: [] });

  const raw = await redis.lrange(EVENTS_KEY, 0, 299);
  const events = raw
    .map(toEvent)
    .filter((e): e is TrackEvent => e !== null);
  return NextResponse.json({ configured: true, events });
}

export async function DELETE() {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  }
  const redis = getRedis();
  if (redis) await redis.del(EVENTS_KEY);
  return NextResponse.json({ ok: true });
    }
