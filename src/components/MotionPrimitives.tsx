'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const LUXURY_VIEWPORT = {
  once: true,
  amount: 0.15,
} as const;

interface LuxuryRevealProps {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  className?: string;
}

/** Smooth decelerating upward reveal aligned with editorial fashion pacing. */
export const LuxuryReveal: React.FC<LuxuryRevealProps> = ({
  children,
  delay = 0,
  yOffset = 20,
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={LUXURY_VIEWPORT}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
