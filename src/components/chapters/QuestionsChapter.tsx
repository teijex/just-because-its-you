"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { experience } from "@/content/experience";
import AnimatedButton from "@/components/ui/AnimatedButton";
import SecretSpark from "@/components/ui/SecretSpark";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

export default function QuestionsChapter({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const q = experience.questions;
  const reduce = useReducedMotion();
  const offset = reduce ? 0 : 40;

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    q.items.map(() => null)
  );

  const item = q.items[index];
  const answer = answers[index];
  const picked = answer === null ? null : item.answers[answer];
  const isLast = index === q.items.length - 1;

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * offset }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: -d * offset }),
  };

  function choose(optionIndex: number) {
    setAnswers((prev) => prev.map((a, i) => (i === index ? optionIndex : a)));
    track("quiz", item.question, item.answers[optionIndex].label);
  }

  function next() {
    setDirection(1);
    if (isLast) setDone(true);
    else setIndex((i) => i + 1);
  }

  function back() {
    setDirection(-1);
    if (done) setDone(false);
    else if (index > 0) setIndex((i) => i - 1);
  }

  const canBack = done || index > 0;

  return (
    <section className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-blush via-cream to-blush px-5 pb-28 pt-28">
      <SecretSpark index={3} className="right-4 top-24" />

      <div className="mx-auto w-full max-w-md">
        <header className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-burgundy">
            {experience.chapters[3].label}
          </p>
          <h2 className="mt-3 text-[length:clamp(1.9rem,8vw,2.8rem)] font-medium text-wine">
            {q.heading}
          </h2>
          <p className="mt-3 font-script text-2xl text-burgundy">{q.hint}</p>
        </header>

        <div className="mt-8 flex items-center justify-between">
          {canBack ? (
            <button
              type="button"
              onClick={back}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-burgundy hover:bg-rose/20"
            >
              <ArrowLeft size={16} aria-hidden /> Previous question
            </button>
          ) : (
            <span />
          )}
          {!done && (
            <p className="text-xs uppercase tracking-[0.2em] text-wine/70">
              Question {index + 1} of {q.items.length}
            </p>
          )}
        </div>

        {!done && (
          <div
            className="mt-2 flex items-center gap-2"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={q.items.length}
            aria-valuenow={index + 1}
            aria-label="Question progress"
          >
            {q.items.map((it, i) => (
              <span
                key={it.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors",
                  i < index || answers[i] !== null
                    ? "bg-burgundy"
                    : i === index
                    ? "bg-rose"
                    : "bg-rose/30"
                )}
              />
            ))}
          </div>
        )}

        <div className="mt-5">
          <AnimatePresence mode="wait" custom={direction}>
            {!done ? (
              <motion.article
                key={item.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-rose/60 bg-warm p-5 shadow-[0_14px_36px_-16px_rgba(87,44,61,0.45)]"
              >
                <p className="font-display text-xl leading-snug text-wine">
                  {item.question}
                </p>

                <div className="mt-5 flex flex-col gap-2.5">
                  {item.answers.map((a, i) => {
                    const chosen = answer === i;
                    return (
                      <button
                        key={a.label}
                        type="button"
                        onClick={() => choose(i)}
                        aria-pressed={chosen}
                        className={cn(
                          "min-h-12 w-full rounded-xl border px-4 py-3 text-left text-[0.95rem] font-medium transition",
                          chosen
                            ? "border-burgundy bg-burgundy text-warm"
                            : "border-rose bg-blush/50 text-wine hover:border-burgundy hover:bg-blush"
                        )}
                      >
                        {a.label}
                      </button>
                    );
                  })}
                </div>

                <div aria-live="polite">
                  {picked && (
                    <motion.div
                      key={`${item.id}-${answer}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-5 rounded-xl bg-cream p-4"
                    >
                      <p className="font-script text-2xl leading-snug text-burgundy">
                        {picked.reaction}
                      </p>
                      <AnimatedButton className="mt-4 w-full" onClick={next}>
                        {isLast ? "FINISH" : "NEXT QUESTION"}
                      </AnimatedButton>
                    </motion.div>
                  )}
                </div>
              </motion.article>
            ) : (
              <motion.article
                key="complete"
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="rounded-2xl border border-rose/60 bg-warm p-6 text-center shadow-[0_14px_36px_-16px_rgba(87,44,61,0.45)]"
              >
                <h3 className="font-display text-3xl font-medium text-wine">
                  {q.completeHeading}
                </h3>
                <p className="mt-3 text-wine/90">{q.completeText}</p>

                <ul className="mt-5 divide-y divide-rose/40 text-left">
                  {q.items.map((it, i) => {
                    const a = answers[i];
                    return (
                      <li key={it.id} className="py-3">
                        <p className="text-xs uppercase tracking-[0.18em] text-burgundy">
                          Question {i + 1}
                        </p>
                        <p className="mt-0.5 text-sm text-wine/70">{it.question}</p>
                        <p className="mt-1 font-script text-xl text-burgundy">
                          {a === null ? "Skipped" : it.answers[a].label}
                        </p>
                      </li>
                    );
                  })}
                </ul>

                <AnimatedButton className="mt-6 w-full" onClick={onComplete}>
                  CONTINUE
                </AnimatedButton>
              </motion.article>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
               }
