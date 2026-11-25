'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives';

export const HeroVideo: React.FC = () => {
  const scrollToCollection = () => {
    const target = document.getElementById('shop-collection');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-black select-none">
      {/* Full-Screen Autoplay Brand Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-video.mp4"
      />

      {/* Light Top & Bottom Vignette for Crisp Contrast Without Darkening Video */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/45 pointer-events-none" />

      {/* Minimalist Editorial Overlay Bottom-Left */}
      <div className="absolute inset-x-0 bottom-20 sm:bottom-16 z-20 px-5 sm:px-10 md:px-14 max-w-[1440px] mx-auto pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
          className="max-w-lg pointer-events-auto"
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-white/85 font-medium block mb-2 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            SITAPURA ATELIER &middot; JAIPUR
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-[42px] text-white font-normal leading-[1.15] tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]">
            Handcrafted Cottons &amp; Timeless Silhouettes
          </h1>
          <div className="mt-4 sm:mt-5">
            <Link
              href="/collections/all"
              className="inline-flex items-center gap-2.5 bg-white/95 hover:bg-[#8B1E24] text-[#1A1A1A] hover:text-white px-6 py-3 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors shadow-sm"
            >
              <span>Explore New Edit</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom-Center Refined Breathing Scroll Cue */}
      <motion.button
        onClick={scrollToCollection}
        aria-label="Scroll to collection"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-neutral-900 flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
      >
        <motion.span
          animate={{ y: [0, 3.5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center"
        >
          <ChevronDown className="w-4 h-4 stroke-[2]" />
        </motion.span>
      </motion.button>
    </section>
  );
};
