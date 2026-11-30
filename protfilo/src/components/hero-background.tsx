"use client";

import { motion, useReducedMotion } from "framer-motion";

export function HeroBackground() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural dot/grid texture */}
      <div
        className="absolute inset-0 opacity-[0.35] dark:opacity-[0.22]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, var(--border) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, #000 50%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 35%, #000 50%, transparent 100%)",
        }}
      />

      {/* Single subtle emerald ambient glow */}
      <motion.div
        initial={{ opacity: 0.35, scale: 0.96 }}
        animate={
          shouldReduceMotion
            ? { opacity: 0.45 }
            : {
                opacity: [0.35, 0.55, 0.35],
                scale: [0.96, 1.04, 0.96],
              }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-0 h-[360px] w-[680px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-500/12"
      />
    </div>
  );
}
