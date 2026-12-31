"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKMonogram } from "@/components/ui/SKMonogram";
import { prefersReducedMotion } from "@/lib/utils";
import { portfolioConfig } from "@/data/portfolio";

const SESSION_KEY = "sk-intro-played";

export function OpeningExperience() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let alreadyPlayed = false;
    try {
      alreadyPlayed = sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {
      alreadyPlayed = false;
    }

    if (alreadyPlayed) return;

    try {
      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Ignore sessionStorage restrictions
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1150); // Total sequence + exit remains strictly under 1.5s

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sk-opening"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#30233D] text-[#F8F7F4]"
          aria-label="Opening animation"
          role="presentation"
        >
          <div className="flex flex-col items-center gap-6">
            <SKMonogram
              size={88}
              animated
              strokeColor="#F8F7F4"
              accentColor="#C6A76B"
            />
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.42, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-3xl sm:text-4xl tracking-[0.06em] font-medium"
              >
                {portfolioConfig.personal.fullName}
              </motion.p>
            </div>
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="h-px w-28 origin-center bg-gradient-to-r from-transparent via-[#C6A76B] to-transparent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
