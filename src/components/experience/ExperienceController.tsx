"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { experience } from "@/content/experience";
import { useExperience } from "@/hooks/useExperience";
import { useMedia } from "@/hooks/useMedia";
import ProgressIndicator from "./ProgressIndicator";
import ChapterNavigation from "./ChapterNavigation";
import MusicGate from "./MusicGate";
import SoundControl from "@/components/ui/SoundControl";
import WelcomeChapter from "@/components/chapters/WelcomeChapter";
import AppreciationChapter from "@/components/chapters/AppreciationChapter";
import RageBaitChapter from "@/components/chapters/RageBaitChapter";
import QuestionsChapter from "@/components/chapters/QuestionsChapter";
import LetterChapter from "@/components/chapters/LetterChapter";
import FinaleChapter from "@/components/chapters/FinaleChapter";

export default function ExperienceController() {
  const total = experience.chapters.length;
  const { current, unlocked, direction, goTo, next, prev, complete, restart } =
    useExperience(total);
  const reduce = useReducedMotion();
  const offset = reduce ? 0 : 36;

  const media = useMedia();
  const audioSrc = media.audio;
  const hasMusic = Boolean(audioSrc);

  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  const [timerDone, setTimerDone] = useState(false);
  const [failsafe, setFailsafe] = useState(false);
  const loaded = timerDone && (media.ready || failsafe);

  useEffect(() => {
    const t = setTimeout(() => setTimerDone(true), 900);
    const f = setTimeout(() => setFailsafe(true), 4000);
    return () => {
      clearTimeout(t);
      clearTimeout(f);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [current]);

  async function tryPlay() {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
    } catch {
      // The browser refused. The music button stays available.
    }
  }

  function chooseMusic(withMusic: boolean) {
    setStarted(true);
    if (withMusic) tryPlay();
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) tryPlay();
    else audio.pause();
  }

  const showGate = loaded && hasMusic && !started;
  const showExperience = loaded && (!hasMusic || started);

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: d * offset }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: -d * offset }),
  };

  function renderChapter() {
    switch (current) {
      case 1:
        return <WelcomeChapter onComplete={() => complete(1)} />;
      case 2:
        return <AppreciationChapter onComplete={() => complete(2)} />;
      case 3:
        return <RageBaitChapter onComplete={() => complete(3)} />;
      case 4:
        return <QuestionsChapter onComplete={() => complete(4)} />;
      case 5:
        return <LetterChapter onComplete={() => complete(5)} />;
      case 6:
        return <FinaleChapter onRestart={restart} onRevisit={() => goTo(2)} />;
      default:
        return null;
    }
  }

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      {hasMusic && (
        <audio
          ref={audioRef}
          src={audioSrc}
          loop
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      )}

      <AnimatePresence>
        {!loaded && (
          <motion.div
            key="loader"
            role="status"
            aria-label="Loading"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-blush px-6"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.1, repeat: Infinity }}
            >
              <Heart size={28} fill="currentColor" className="text-burgundy" />
            </motion.div>
            <p className="text-center font-display text-xs tracking-[0.2em] text-wine">
              {experience.title}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {showGate && <MusicGate onChoose={chooseMusic} />}

      {showExperience && (
        <>
          <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start gap-2 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
            <ProgressIndicator
              chapters={experience.chapters}
              current={current}
              unlocked={unlocked}
              onSelect={goTo}
            />
            <SoundControl
              available={hasMusic}
              playing={playing}
              onToggle={toggleMusic}
            />
          </header>

          <AnimatePresence mode="wait" custom={direction}>
            <motion.main
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {renderChapter()}
            </motion.main>
          </AnimatePresence>

          <ChapterNavigation
            current={current}
            unlocked={unlocked}
            total={total}
            onPrev={prev}
            onNext={next}
          />
        </>
      )}
    </div>
  );
    }
