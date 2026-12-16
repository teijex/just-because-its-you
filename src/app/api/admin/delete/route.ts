import { NextResponse } from "next/server";
import { del } from "@vercel/blob";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isAdmin()) {
    return NextResponse.json({ error: "Not allowed" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const url = String(body.url ?? "");
    if (!/^https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\//.test(url)) {
      return NextResponse.json({ error: "Invalid file" }, { status: 400 });
    }
    await del(url);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
