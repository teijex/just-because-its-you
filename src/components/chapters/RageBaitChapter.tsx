"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Gavel, Scale } from "lucide-react";
import { experience } from "@/content/experience";
import AnimatedButton from "@/components/ui/AnimatedButton";
import SecretSpark from "@/components/ui/SecretSpark";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";

type Stage = "cover" | "statement" | "hearing" | "summary";

const tallyLabels = ["Pleas of innocence", "Evidence-free denials", "Confessions"];

export default function RageBaitChapter({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const inv = experience.investigation;
  const reduce = useReducedMotion();
  const reactionRef = useRef<HTMLDivElement>(null);

  const [stage, setStage] = useState<Stage>("cover");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    inv.charges.map(() => null)
  );
  const [verdictShown, setVerdictShown] = useState(false);

  const charge = inv.charges[index];
  const answer = answers[index];
  const picked = answer === null ? null : charge.options[answer];
  const isLast = index === inv.charges.length - 1;

  const tally = [0, 0, 0];
  answers.forEach((a) => {
    if (a !== null && a < tally.length) tally[a] += 1;
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [stage, index]);

  function plead(optionIndex: number) {
    setAnswers((prev) => prev.map((a, i) => (i === index ? optionIndex : a)));
    track(
      "plea",
      `Charge ${charge.id}: ${charge.text}`,
      charge.options[optionIndex].label
    );
    setTimeout(() => {
      reactionRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "nearest",
      });
    }, 250);
  }

  function nextCharge() {
    if (isLast) setStage("summary");
    else setIndex((i) => i + 1);
  }

  const statementParagraphs = inv.opening.split("\n\n");

  return (
    <section className="relative min-h-dvh overflow-hidden bg-burgundy px-5 pb-28 pt-28 text-warm">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(#fffcf9 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <SecretSpark index={2} className="right-4 top-24" />

      <div className="relative z-10 mx-auto w-full max-w-md">
        <header className="text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-rose/60 text-rose">
            <Scale size={20} aria-hidden />
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.3em] text-rose">
            {inv.department}
          </p>
          {(stage === "cover" || stage === "statement") && (
            <h2 className="mt-3 text-[length:clamp(1.8rem,8vw,2.6rem)] font-medium text-warm">
              {inv.heading}
            </h2>
          )}
        </header>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {stage === "cover" && (
              <motion.div
                key="cover"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, rotateX: -80, y: -30 }}
                transition={{ duration: 0.5 }}
                style={{ transformOrigin: "top center", transformPerspective: 900 }}
              >
                <div className="relative mt-4 rounded-lg bg-cream p-6 text-wine shadow-2xl">
                  <span className="absolute -top-4 left-4 rounded-t-lg bg-cream px-4 py-1 font-mono text-[10px] tracking-[0.25em] text-burgundy">
                    CASE No. 0001
                  </span>
                  <p className="font-mono text-[11px] tracking-[0.25em] text-burgundy">
                    SUBJECT
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold uppercase">
                    {experience.recipient}
                  </p>
                  <p className="mt-4 font-mono text-[11px] tracking-[0.25em] text-burgundy">
                    STATUS
                  </p>
                  <p className="mt-1 font-mono text-sm">UNDER INVESTIGATION</p>
                  <motion.span
                    initial={{ scale: 2.2, opacity: 0, rotate: -24 }}
                    animate={{ scale: 1, opacity: 0.85, rotate: -12 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 380, damping: 16 }}
                    className="absolute bottom-5 right-4 rounded border-[3px] border-burgundy px-3 py-1 font-mono text-xs font-bold tracking-[0.25em] text-burgundy"
                  >
                    CONFIDENTIAL
                  </motion.span>
                </div>
                <div className="mt-8 flex justify-center">
                  <AnimatedButton variant="light" onClick={() => setStage("statement")}>
                    {inv.openButton}
                  </AnimatedButton>
                </div>
              </motion.div>
            )}

            {stage === "statement" && (
              <motion.div
                key="statement"
                initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="rounded-lg bg-warm p-6 text-wine shadow-2xl">
                  {statementParagraphs.map((p, i) => (
                    <p
                      key={i}
                      className={cn(
                        "font-display text-lg leading-relaxed",
                        i > 0 && "mt-4"
                      )}
                    >
                      {p}
                    </p>
                  ))}
                </div>
                <div className="mt-8 flex justify-center">
                  <AnimatedButton variant="light" onClick={() => setStage("hearing")}>
                    PRESENT THE CHARGES
                  </AnimatedButton>
                </div>
              </motion.div>
            )}

            {stage === "hearing" && (
              <motion.div
                key={`hearing-${charge.id}`}
                initial={{ opacity: 0, x: reduce ? 0 : 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: reduce ? 0 : -40 }}
                transition={{ duration: 0.35 }}
              >
                <div
                  className="mb-4 flex items-center gap-2"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={inv.charges.length}
                  aria-valuenow={index + 1}
                  aria-label="Charge progress"
                >
                  {inv.charges.map((c, i) => (
                    <span
                      key={c.id}
                      className={cn(
                        "h-1.5 flex-1 rounded-full",
                        i < index || (i === index && answer !== null)
                          ? "bg-rose"
                          : i === index
                          ? "bg-warm"
                          : "bg-warm/25"
                      )}
                    />
                  ))}
                </div>

                <article className="rounded-xl bg-cream p-5 text-wine shadow-2xl">
                  <p className="font-mono text-xs tracking-[0.25em] text-burgundy">
                    CHARGE {charge.id}
                  </p>
                  <p className="mt-3 font-display text-xl leading-snug">
                    {charge.text}
                  </p>
                  <hr className="my-4 border-dashed border-burgundy/40" />
                  <p className="font-display italic text-burgundy">
                    {inv.pleaPrompt}
                  </p>
                  <div className="mt-3 flex flex-col gap-2.5">
                    {charge.options.map((opt, i) => {
                      const chosen = answer === i;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={answer !== null}
                          onClick={() => plead(i)}
                          className={cn(
                            "min-h-12 w-full rounded-lg border px-4 py-3 text-left text-[0.95rem] font-medium transition",
                            answer === null &&
                              "border-burgundy/40 bg-warm hover:border-burgundy hover:bg-blush",
                            answer !== null &&
                              chosen &&
                              "border-burgundy bg-burgundy text-warm",
                            answer !== null &&
                              !chosen &&
                              "border-burgundy/15 bg-warm/60 text-wine/50"
                          )}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  <div aria-live="polite" ref={reactionRef}>
                    {picked && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-5 rounded-lg border border-dashed border-burgundy/50 bg-blush/60 p-4"
                      >
                        <motion.span
                          initial={{ scale: 2.5, opacity: 0, rotate: -24 }}
                          animate={{ scale: 1, opacity: 1, rotate: -6 }}
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 16,
                            delay: 0.15,
                          }}
                          className="inline-block rounded border-[3px] border-burgundy px-3 py-1 font-mono text-sm font-bold tracking-[0.2em] text-burgundy"
                        >
                          {picked.stamp}
                        </motion.span>
                        <p className="mt-3 font-display text-lg leading-snug">
                          {picked.reaction}
                        </p>
                        <AnimatedButton className="mt-4 w-full" onClick={nextCharge}>
                          {isLast ? "SEE THE SUMMARY" : "NEXT CHARGE"}
                        </AnimatedButton>
                      </motion.div>
                    )}
                  </div>
                </article>
              </motion.div>
            )}

            {stage === "summary" && (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="rounded-xl bg-cream p-5 text-wine shadow-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-burgundy">
                    {inv.summaryHeading}
                  </p>
                  <p className="mt-2 font-display text-lg leading-snug">
                    {inv.summaryIntro}
                  </p>
                  <ul className="mt-4 divide-y divide-burgundy/15">
                    {inv.charges.map((c, i) => {
                      const a = answers[i];
                      const o = a === null ? null : c.options[a];
                      return (
                        <li
                          key={c.id}
                          className="flex items-start justify-between gap-3 py-3"
                        >
                          <div>
                            <p className="font-mono text-[11px] tracking-[0.2em] text-burgundy">
                              CHARGE {c.id}
                            </p>
                            <p className="mt-0.5 text-sm">
                              {o ? o.label : "No plea entered"}
                            </p>
                          </div>
                          {o && (
                            <span className="shrink-0 -rotate-3 rounded border-2 border-burgundy px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-burgundy">
                              {o.stamp}
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-3 border-t border-dashed border-burgundy/40 pt-3 font-mono text-[11px] leading-relaxed tracking-wide text-wine/80">
                    {tallyLabels.map((label, i) => `${label}: ${tally[i]}`).join("  ·  ")}
                  </p>
                </div>

                <div aria-live="polite" className="mt-8">
                  {!verdictShown ? (
                    <div className="flex justify-center">
                      <AnimatedButton
                        variant="light"
                        onClick={() => setVerdictShown(true)}
                      >
                        REVEAL THE VERDICT
                      </AnimatedButton>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center"
                    >
                      <motion.div
                        initial={{ scale: 2, opacity: 0, rotate: -8 }}
                        animate={{ scale: 1, opacity: 1, rotate: -2 }}
                        transition={{ type: "spring", stiffness: 300, damping: 16 }}
                        className="rounded-xl border-4 border-double border-rose px-5 py-6"
                      >
                        <Gavel size={28} aria-hidden className="mx-auto text-rose" />
                        <p className="mt-3 font-display text-[length:clamp(1.6rem,8vw,2.4rem)] font-bold uppercase leading-tight text-warm">
                          {inv.verdict}
                        </p>
                      </motion.div>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="mt-5 font-display text-lg italic text-blush"
                      >
                        {inv.sentence}
                      </motion.p>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="mt-8 flex justify-center"
                      >
                        <AnimatedButton variant="light" onClick={onComplete}>
                          CONTINUE
                        </AnimatedButton>
                      </motion.div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
        }
