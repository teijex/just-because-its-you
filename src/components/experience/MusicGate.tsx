"use client";

import { motion } from "framer-motion";
import { Headphones } from "lucide-react";
import { musicGate } from "@/content/notice";
import AnimatedButton from "@/components/ui/AnimatedButton";
import FloatingHearts from "@/components/ui/FloatingHearts";

export default function MusicGate({
  onChoose,
}: {
  onChoose: (withMusic: boolean) => void;
}) {
  return (
    <section className="grain relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush via-cream to-blush px-6 text-center">
      <FloatingHearts count={8} />

      <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-16 w-16 items-center justify-center rounded-full border border-rose bg-warm text-burgundy shadow-lg"
        >
          <Headphones size={28} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mt-7 text-xs uppercase tracking-[0.3em] text-burgundy"
        >
          {musicGate.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-3 text-[length:clamp(2rem,9vw,3rem)] font-medium text-wine"
        >
          {musicGate.heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-4 max-w-xs text-base text-wine/90"
        >
          {musicGate.text}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="mt-9 flex w-full flex-col gap-3"
        >
          <AnimatedButton onClick={() => onChoose(true)}>
            {musicGate.play}
          </AnimatedButton>
          <AnimatedButton variant="ghost" onClick={() => onChoose(false)}>
            {musicGate.skip}
          </AnimatedButton>
        </motion.div>
      </div>
    </section>
  );
          }
