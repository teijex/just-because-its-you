import { NextResponse } from "next/server";
import { EVENTS_KEY, getRedis } from "@/lib/redis";

export const dynamic = "force-dynamic";

const KINDS = ["chapter", "plea", "quiz", "finale"];

function clean(value: unknown) {
  return String(value ?? "").slice(0, 300);
}

export async function POST(request: Request) {
  const redis = getRedis();
  if (!redis) return NextResponse.json({ ok: false });

  try {
    const body = await request.json();
    const kind = clean(body.kind);
    if (!KINDS.includes(kind)) return NextResponse.json({ ok: false });

    const event = {
      ts: Date.now(),
      kind,
      question: clean(body.question),
      answer: clean(body.answer),
    };

    await redis.lpush(EVENTS_KEY, JSON.stringify(event));
    await redis.ltrim(EVENTS_KEY, 0, 499);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false });
  }
}
