"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";

type Props = {
  opened: boolean;
  onOpen: () => void;
  label: string;
};

export default function Envelope({ opened, onOpen, label }: Props) {
  const reduce = useReducedMotion();
  const duration = reduce ? 0 : 0.7;

  return (
    <button
      type="button"
      onClick={onOpen}
      disabled={opened}
      aria-label={label}
      className="relative mx-auto block h-64 w-full max-w-[19rem] disabled:cursor-default"
    >
      <span className="absolute inset-x-0 bottom-0 block h-40">
        <span className="absolute inset-0 block rounded-lg bg-wine shadow-[0_18px_40px_-14px_rgba(87,44,61,0.6)]" />

        <motion.span
          aria-hidden
          className="paper absolute inset-x-3 top-3 z-10 block h-32 rounded-sm"
          animate={{ y: opened ? -72 : 0 }}
          transition={{ duration, delay: reduce ? 0 : 0.35, ease: "easeOut" }}
        />

        <span
          aria-hidden
          className="absolute inset-0 z-20 block rounded-lg bg-rose"
          style={{
            clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)",
          }}
        />

        <motion.span
          aria-hidden
          className="absolute inset-x-0 top-0 block h-[5.5rem] bg-burgundy"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transformOrigin: "top",
            transformPerspective: 900,
            zIndex: opened ? 5 : 30,
          }}
          animate={{ rotateX: opened ? 180 : 0 }}
          transition={{ duration, ease: "easeInOut" }}
        />

        <motion.span
          aria-hidden
          className="absolute left-1/2 top-[3.4rem] z-40 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-warm text-burgundy shadow"
          animate={{ opacity: opened ? 0 : 1, scale: opened ? 0.6 : 1 }}
          transition={{ duration: reduce ? 0 : 0.3 }}
        >
          <Heart size={16} fill="currentColor" />
        </motion.span>
      </span>
    </button>
  );
}
