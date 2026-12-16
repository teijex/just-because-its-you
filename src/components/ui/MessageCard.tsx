"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const faces = [
  "bg-burgundy text-warm",
  "bg-wine text-blush",
  "bg-rose text-wine",
  "border border-rose bg-cream text-wine",
  "border border-burgundy/30 bg-blush text-wine",
];

const tilts = [-1.5, 1, -1, 1.5, -0.5];

type Props = {
  index: number;
  message: string;
  revealed: boolean;
  onReveal: () => void;
  className?: string;
};

export default function MessageCard({
  index,
  message,
  revealed,
  onReveal,
  className,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.1, duration: 0.5 }}
      style={{ rotate: tilts[index % tilts.length] }}
      className={className}
    >
      <button
        type="button"
        onClick={onReveal}
        aria-label={revealed ? message : `Appreciation card ${index + 1}. Tap to reveal.`}
        className="relative block h-48 w-full text-left [perspective:1000px]"
      >
        <motion.div
          animate={{ rotateY: revealed ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative h-full w-full"
        >
          <div
            aria-hidden
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-2xl border border-rose/70 bg-warm shadow-[0_12px_30px_-14px_rgba(87,44,61,0.4)] [backface-visibility:hidden]"
          >
            <span className="font-script text-4xl text-burgundy">No. {index + 1}</span>
            <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-wine/70">
              <Heart size={12} aria-hidden /> Tap to open
            </span>
          </div>
          <div
            aria-hidden
            className={cn(
              "absolute inset-0 flex items-center justify-center rounded-2xl p-6 text-center shadow-[0_12px_30px_-14px_rgba(87,44,61,0.5)] [backface-visibility:hidden] [transform:rotateY(180deg)]",
              faces[index % faces.length]
            )}
          >
            <p className="font-display text-[1.05rem] leading-snug sm:text-lg">
              {message}
            </p>
          </div>
        </motion.div>
      </button>
    </motion.div>
  );
              }
