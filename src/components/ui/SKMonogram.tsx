"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SKMonogramProps {
  className?: string;
  animated?: boolean;
  strokeColor?: string;
  accentColor?: string;
  size?: number;
}

export function SKMonogram({
  className,
  animated = false,
  strokeColor = "currentColor",
  accentColor = "#C6A76B",
  size = 36,
}: SKMonogramProps) {
  const drawVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        opacity: { duration: 0.15, delay },
      },
    }),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <motion.rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        stroke={accentColor}
        strokeOpacity="0.55"
        strokeWidth="1.4"
        initial={animated ? "hidden" : false}
        animate={animated ? "visible" : false}
        custom={0}
        variants={drawVariants}
      />
      <motion.path
        d="M27.5 22.5C25.5 20.3 20.9 20.2 18.8 22.4C16.6 24.6 17 28.2 20.4 29.5L24.4 31C28.2 32.4 28.8 36.6 26.1 39.2C23.5 41.8 18.7 41.6 16.4 39.1"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={animated ? "hidden" : false}
        animate={animated ? "visible" : false}
        custom={0.12}
        variants={drawVariants}
      />
      <motion.path
        d="M35.5 21V41"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={animated ? "hidden" : false}
        animate={animated ? "visible" : false}
        custom={0.28}
        variants={drawVariants}
      />
      <motion.path
        d="M47 21.5L36.2 31.2L47.6 41"
        stroke={strokeColor}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={animated ? "hidden" : false}
        animate={animated ? "visible" : false}
        custom={0.34}
        variants={drawVariants}
      />
      <motion.circle
        cx="49.5"
        cy="17.5"
        r="2.4"
        fill={accentColor}
        initial={animated ? { scale: 0, opacity: 0 } : false}
        animate={animated ? { scale: 1, opacity: 1 } : false}
        transition={{ duration: 0.25, delay: 0.55 }}
      />
    </svg>
  );
}
