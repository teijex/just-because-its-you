"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { experience } from "@/content/experience";
import { cn } from "@/lib/utils";

export default function SecretSpark({
  index,
  className,
}: {
  index: number;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const message = experience.secrets[index % experience.secrets.length];

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setOpen(false), 2600);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-label="A little secret"
        onClick={() => setOpen(true)}
        className={cn(
          "absolute z-10 p-3 text-rose transition hover:text-warm",
          className
        )}
      >
        <Sparkles size={16} aria-hidden />
      </button>
      <div className="pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center px-4">
        <AnimatePresence>
          {open && (
            <motion.p
              role="status"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-full bg-wine px-5 py-2.5 text-center text-sm text-warm shadow-lg"
            >
              {message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
