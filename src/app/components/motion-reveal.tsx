"use client";

import { motion } from "motion/react";
import { ReactNode, CSSProperties } from "react";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  duration?: number;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function MotionReveal({
  children,
  className,
  style,
  delay = 0,
  direction = "up",
  duration = 0.75,
}: MotionRevealProps) {
  const initial = {
    opacity: 0,
    y: direction === "up" ? 28 : 0,
    x: direction === "left" ? -28 : direction === "right" ? 28 : 0,
  };

  const animate = { opacity: 1, y: 0, x: 0 };

  return (
    <motion.div
      className={className}
      style={style}
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
