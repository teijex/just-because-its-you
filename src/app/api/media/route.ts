import { NextResponse } from "next/server";
import { list } from "@vercel/blob";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json({ configured: false, photos: [], audio: null });
  }

  try {
    const [photoList, musicList] = await Promise.all([
      list({ prefix: "photos/" }),
      list({ prefix: "music/" }),
    ]);

    const photos = [...photoList.blobs]
      .sort((a, b) => a.uploadedAt.getTime() - b.uploadedAt.getTime())
      .map((b) => ({
        src: b.url,
        alt: "A photo for Jessy",
        orientation: b.pathname.startsWith("photos/landscape-")
          ? "landscape"
          : "portrait",
      }));

    const latest = [...musicList.blobs].sort(
      (a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime()
    )[0];

    const audio = latest
      ? {
          src: latest.url,
          name: latest.pathname.replace(/^music\//, ""),
        }
      : null;

    return NextResponse.json({ configured: true, photos, audio });
  } catch {
    return NextResponse.json({ configured: true, photos: [], audio: null });
  }
      }
