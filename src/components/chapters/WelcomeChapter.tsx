"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { experience } from "@/content/experience";
import AnimatedButton from "@/components/ui/AnimatedButton";
import FloatingHearts from "@/components/ui/FloatingHearts";
import SecretSpark from "@/components/ui/SecretSpark";

export default function WelcomeChapter({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [opening, setOpening] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();
  const words = experience.title.split(" ");

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function open() {
    if (opening) return;
    setOpening(true);
    timer.current = setTimeout(onComplete, reduce ? 0 : 650);
  }

  return (
    <section className="grain relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush via-cream to-blush px-6 pb-24 pt-28 text-center">
      <motion.div
        aria-hidden
        className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-rose/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-burgundy/20 blur-3xl"
        animate={{ scale: [1.1, 0.95, 1.1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <FloatingHearts count={14} />
      <SecretSpark index={0} className="right-5 top-28" />

      <motion.div
        className="relative z-10 flex w-full max-w-md flex-col items-center"
        animate={
          opening ? { opacity: 0, scale: 1.05 } : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 0.5 }}
      >
        <h1 className="flex flex-wrap justify-center gap-x-[0.28em] text-[length:clamp(2.6rem,13vw,5.5rem)] font-semibold uppercase leading-[1.05] tracking-[0.04em] text-wine">
          {words.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className="inline-block"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.14, duration: 0.7, ease: "easeOut" }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="mt-5 font-script text-3xl text-burgundy"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          {experience.tagline}
        </motion.p>

        <motion.div
          aria-hidden
          className="my-7 flex items-center gap-3 text-rose"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <span className="h-px w-14 bg-rose" />
          <Heart size={14} fill="currentColor" />
          <span className="h-px w-14 bg-rose" />
        </motion.div>

        <motion.p
          className="max-w-xs text-base text-wine/90"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
        >
          {experience.welcome.intro}
        </motion.p>

        <motion.div
          className="relative mt-9 w-full max-w-xs"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.7 }}
        >
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-full border border-burgundy"
            animate={{ scale: [1, 1.15], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
          <AnimatedButton
            onClick={open}
            disabled={opening}
            className="relative w-full text-[0.8rem]"
          >
            {experience.welcome.button}
          </AnimatedButton>
        </motion.div>
      </motion.div>
    </section>
  );
        }
