"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = HTMLMotionProps<"button"> & {
  variant?: "primary" | "light" | "ghost";
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-semibold uppercase leading-snug tracking-[0.14em] transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary: "bg-burgundy text-warm shadow-lg shadow-burgundy/25 hover:bg-wine",
  light: "border border-rose bg-warm text-burgundy shadow-lg hover:bg-blush",
  ghost: "border border-burgundy/40 text-burgundy hover:bg-blush/60",
};

export default function AnimatedButton({
  variant = "primary",
  className,
  children,
  ...rest
}: Props) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
