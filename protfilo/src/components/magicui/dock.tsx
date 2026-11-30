"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { cn } from "@/lib/utils";

const DEFAULT_SIZE = 40;
const DEFAULT_MAGNIFICATION = 54;
const DEFAULT_DISTANCE = 120;

interface DockProps {
  children: React.ReactNode;
  className?: string;
}

const DockContext = React.createContext<MotionValue<number> | null>(null);

export function Dock({ children, className }: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <DockContext.Provider value={mouseX}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          "flex h-14 items-center gap-1.5 rounded-full border border-border/80 bg-background/85 px-3 shadow-lg backdrop-blur-xl supports-[backdrop-filter]:bg-background/70",
          className
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
}

interface DockIconProps {
  children: React.ReactNode;
  className?: string;
}

export function DockIcon({ children, className }: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const contextMouseX = React.useContext(DockContext);
  const fallbackMouseX = useMotionValue(Infinity);
  const mouseX = contextMouseX ?? fallbackMouseX;
  const shouldReduceMotion = useReducedMotion();

  const distanceCalc = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(
    distanceCalc,
    [-DEFAULT_DISTANCE, 0, DEFAULT_DISTANCE],
    [DEFAULT_SIZE, DEFAULT_MAGNIFICATION, DEFAULT_SIZE]
  );

  const width = useSpring(widthTransform, {
    mass: 0.12,
    stiffness: 180,
    damping: 14,
  });

  return (
    <motion.div
      ref={ref}
      style={
        shouldReduceMotion
          ? { width: DEFAULT_SIZE, height: DEFAULT_SIZE }
          : { width, height: DEFAULT_SIZE }
      }
      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
      className={cn(
        "flex aspect-square items-center justify-center rounded-full",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
