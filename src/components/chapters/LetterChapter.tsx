"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { experience } from "@/content/experience";
import AnimatedButton from "@/components/ui/AnimatedButton";
import Envelope from "@/components/ui/Envelope";
import SecretSpark from "@/components/ui/SecretSpark";

type Stage = "closed" | "opening" | "letter";

export default function LetterChapter({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const l = experience.letter;
  const reduce = useReducedMotion();
  const [stage, setStage] = useState<Stage>("closed");
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const step = reduce ? 0 : 0.55;
  const base = reduce ? 0 : 0.4;

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (stage !== "letter") return;
    const ms = reduce ? 0 : (l.paragraphs.length * 0.55 + 1.6) * 1000;
    const t = setTimeout(() => setReady(true), ms);
    return () => clearTimeout(t);
  }, [stage, reduce, l.paragraphs.length]);

  function open() {
    if (stage !== "closed") return;
    setStage("opening");
    timer.current = setTimeout(() => setStage("letter"), reduce ? 0 : 1400);
  }

  return (
    <section className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-cream via-blush to-cream px-5 pb-28 pt-28">
      <SecretSpark index={1} className="right-4 top-24" />

      <div className="mx-auto w-full max-w-md">
        <header className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-burgundy">
            {experience.chapters[4].label}
          </p>
          <h2 className="mt-3 text-[length:clamp(1.9rem,8vw,2.8rem)] font-medium text-wine">
            {l.heading}
          </h2>
          <p className="mt-3 h-8 font-script text-2xl text-burgundy">
            {stage === "closed" ? l.hint : ""}
          </p>
        </header>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {stage !== "letter" ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <Envelope
                  opened={stage === "opening"}
                  onOpen={open}
                  label="Open the envelope"
                />
              </motion.div>
            ) : (
              <motion.article
                key="letter"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="paper rounded-md border border-rose/60 px-6 pb-8 pt-8 shadow-[0_18px_44px_-18px_rgba(87,44,61,0.5)]"
              >
                {l.paragraphs.map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: base + i * step, duration: 0.6 }}
                    className={
                      i === 0
                        ? "font-script text-4xl leading-8 text-burgundy"
                        : "mt-8 text-[1.02rem] leading-8 text-wine"
                    }
                  >
                    {p}
                  </motion.p>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: base + l.paragraphs.length * step,
                    duration: 0.7,
                  }}
                  className="mt-8"
                >
                  <p className="font-script text-2xl leading-8 text-burgundy">
                    {l.closing}
                  </p>
                  <p className="mt-3 font-script text-3xl leading-9 text-wine">
                    {l.signature}
                  </p>
                </motion.div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {stage === "letter" && ready && (
          <motion.div
            className="mt-8 flex justify-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatedButton onClick={onComplete}>CONTINUE</AnimatedButton>
          </motion.div>
        )}
      </div>
    </section>
  );
  }
