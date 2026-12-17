"use client";

import React from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: "fade-up" | "image";
}

/**
 * Calm, warm editorial scroll reveal that animates smoothly both when scrolling
 * down into view and when scrolling back up (`once: false, amount: 0.15`),
 * while honoring `prefers-reduced-motion`.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  variant = "fade-up",
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const hiddenState =
    variant === "image"
      ? { opacity: 0, scale: 0.97 }
      : { opacity: 0, y: 20 };

  const visibleState =
    variant === "image"
      ? { opacity: 1, scale: 1 }
      : { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroEntranceProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Mount-only entrance animation for above-the-fold Hero elements so they glide
 * in smoothly on initial page load without ever flickering out at scrollY = 0.
 */
export function HeroEntrance({
  children,
  className = "",
  delay = 0,
}: HeroEntranceProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.65,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
