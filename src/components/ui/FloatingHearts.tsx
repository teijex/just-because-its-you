"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";

type HeartSpec = {
  left: number;
  size: number;
  duration: number;
  delay: number;
};

export default function FloatingHearts({ count = 12 }: { count?: number }) {
  const [hearts, setHearts] = useState<HeartSpec[]>([]);

  useEffect(() => {
    setHearts(
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 16,
        duration: 12 + Math.random() * 10,
        delay: -Math.random() * 20,
      }))
    );
  }, [count]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {hearts.map((h, i) => (
        <Heart
          key={i}
          fill="currentColor"
          className="float-heart"
          style={{
            left: `${h.left}%`,
            width: h.size,
            height: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        />
      ))}
    </div>
  );
  }
