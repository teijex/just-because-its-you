import Image from "next/image";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src?: string;
  alt: string;
  orientation?: "portrait" | "landscape";
  className?: string;
};

export default function PhotoPlaceholder({
  src,
  alt,
  orientation = "portrait",
  className,
}: Props) {
  const ratio = orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]";

  return (
    <figure
      className={cn(
        "relative m-0 overflow-hidden rounded-2xl border border-rose/60 bg-cream shadow-[0_10px_30px_-12px_rgba(87,44,61,0.35)]",
        ratio,
        className
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 90vw, 400px"
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-2 text-burgundy/70"
        >
          <Camera size={26} aria-hidden />
          <span className="font-script text-xl">Photo coming soon</span>
        </div>
      )}
    </figure>
  );
      }
