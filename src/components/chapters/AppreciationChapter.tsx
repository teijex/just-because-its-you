"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { experience } from "@/content/experience";
import { useMedia } from "@/hooks/useMedia";
import AnimatedButton from "@/components/ui/AnimatedButton";
import MessageCard from "@/components/ui/MessageCard";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import SecretSpark from "@/components/ui/SecretSpark";

export default function AppreciationChapter({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const { heading, hint, messages } = experience.appreciation;
  const { photos } = useMedia();
  const [revealed, setRevealed] = useState<number[]>([]);

  const allRevealed = revealed.length === messages.length;

  function reveal(index: number) {
    setRevealed((prev) => (prev.includes(index) ? prev : [...prev, index]));
  }

  return (
    <section className="relative min-h-dvh overflow-hidden bg-gradient-to-b from-cream to-blush px-6 pb-28 pt-28">
      <SecretSpark index={1} className="right-4 top-24" />

      <div className="mx-auto w-full max-w-2xl">
        <motion.header
          className="text-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-burgundy">
            {experience.chapters[1].label}
          </p>
          <h2 className="mt-3 text-[length:clamp(1.9rem,8vw,3rem)] font-medium text-wine">
            {heading}
          </h2>
          <p className="mt-3 font-script text-2xl text-burgundy">{hint}</p>
        </motion.header>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {messages.map((message, i) => {
            const lastOdd =
              i === messages.length - 1 && messages.length % 2 === 1;
            return (
              <MessageCard
                key={i}
                index={i}
                message={message}
                revealed={revealed.includes(i)}
                onReveal={() => reveal(i)}
                className={
                  lastOdd ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]" : ""
                }
              />
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-wine/70"
        >
          {revealed.length} of {messages.length} opened
        </p>

        <section
          aria-label="Photo gallery"
          className="mt-12 grid grid-cols-2 items-start gap-3"
        >
          {photos.length === 0 ? (
            <>
              <PhotoPlaceholder alt="Photo placeholder" orientation="portrait" />
              <PhotoPlaceholder
                alt="Photo placeholder"
                orientation="portrait"
                className="mt-6"
              />
            </>
          ) : (
            photos.map((p) => (
              <PhotoPlaceholder
                key={p.src}
                src={p.src}
                alt={p.alt}
                orientation={p.orientation}
                className={p.orientation === "landscape" ? "col-span-2" : ""}
              />
            ))
          )}
        </section>

        {allRevealed && (
          <motion.div
            className="mt-10 flex justify-center"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <AnimatedButton onClick={onComplete}>CONTINUE</AnimatedButton>
          </motion.div>
        )}
      </div>
    </section>
  );
                }
