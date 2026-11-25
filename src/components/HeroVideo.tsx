'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';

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

      {/* Light Top & Bottom Vignette for Crisp Header Contrast Without Darkening Video */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/20 pointer-events-none" />

      {/* Bottom-Center Minimalist Circular Scroll Cue */}
      <button
        onClick={scrollToCollection}
        aria-label="Scroll to collection"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-white text-neutral-900 flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
      >
        <ChevronDown className="w-5 h-5 stroke-[2] animate-bounce" />
      </button>
    </section>
  );
};
