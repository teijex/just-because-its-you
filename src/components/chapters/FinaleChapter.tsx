"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { experience } from "@/content/experience";
import { sharedNote } from "@/content/notice";
import AnimatedButton from "@/components/ui/AnimatedButton";
import FloatingHearts from "@/components/ui/FloatingHearts";
import SecretSpark from "@/components/ui/SecretSpark";
import { track } from "@/lib/track";

type Answer = "yes" | "maybe" | null;

export default function FinaleChapter({
  onRestart,
  onRevisit,
}: {
  onRestart: () => void;
  onRevisit: () => void;
}) {
  const f = experience.finale;
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState<Answer>(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1700);
    const t2 = setTimeout(() => setStep(2), 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (!answer) return;
    const t = setTimeout(() => setClosing(true), 1800);
    return () => clearTimeout(t);
  }, [answer]);

  function choose(value: "yes" | "maybe") {
    setAnswer(value);
    track("finale", f.question, value === "yes" ? f.yesLabel : f.maybeLabel);
  }

  const reply = answer === "yes" ? f.yesReply : f.maybeReply;

  return (
    <section className="grain relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush via-cream to-blush px-6 pb-28 pt-28 text-center">
      <FloatingHearts count={answer ? 20 : 10} />
      <SecretSpark index={2} className="right-4 top-28" />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-xs uppercase tracking-[0.3em] text-burgundy"
        >
          {experience.chapters[5].label}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-3 text-[length:clamp(2rem,9vw,3.2rem)] font-medium text-wine"
        >
          {f.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 text-lg text-wine/90"
        >
          {f.intro}
        </motion.p>

        {step >= 1 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-5 font-script text-3xl text-burgundy"
          >
            {f.teaser}
          </motion.p>
        )}

        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-8 w-full"
          >
            <p className="font-display text-2xl font-medium text-wine">
              {f.question}
            </p>

            {!answer && (
              <div className="mt-6 flex flex-col gap-3">
                <AnimatedButton onClick={() => choose("yes")}>
                  {f.yesLabel}
                </AnimatedButton>
                <AnimatedButton variant="light" onClick={() => choose("maybe")}>
                  {f.maybeLabel}
                </AnimatedButton>
              </div>
            )}
          </motion.div>
        )}

        <div aria-live="polite" className="w-full">
          {answer && (
            <motion.p
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mt-6 rounded-2xl border border-rose/60 bg-warm/80 p-5 font-display text-lg leading-snug text-wine shadow-sm backdrop-blur"
            >
              {reply}
            </motion.p>
          )}
        </div>

        {closing && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="mt-10 flex w-full flex-col items-center"
          >
            <p className="font-script text-[length:clamp(2.6rem,12vw,4rem)] leading-tight text-burgundy">
              {f.finalLine}
            </p>
            <div className="mt-8 flex w-full flex-col gap-3">
              <AnimatedButton onClick={onRestart}>{f.restart}</AnimatedButton>
              <AnimatedButton variant="ghost" onClick={onRevisit}>
                {f.revisit}
              </AnimatedButton>
            </div>
          </motion.div>
        )}

        {step >= 2 && (
          <p className="mt-8 text-xs text-wine/60">{sharedNote}</p>
        )}
      </div>
    </section>
  );
          }
