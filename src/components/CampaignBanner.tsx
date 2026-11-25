'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { LUXURY_EASE, LUXURY_VIEWPORT } from './MotionPrimitives';

export const CampaignBanner: React.FC = () => {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={bannerRef} className="max-w-[1380px] mx-auto px-4 md:px-8 my-10 sm:my-14">
      <div className="relative w-full min-h-[340px] sm:min-h-0 sm:aspect-[16/7] lg:aspect-[16/6] bg-[#F4EFE6] overflow-hidden select-none py-8 sm:py-0">
        {/* Scroll-Linked Parallax Background Lookbook Photography */}
        <motion.div style={{ y: parallaxY }} className="absolute -inset-y-8 inset-x-0">
          <Image
            src="/brand_assets/catalog_04.jpg"
            alt="Jaipur Festive Edit"
            fill
            sizes="(max-width: 1400px) 100vw, 1380px"
            className="object-cover object-top sm:object-center"
            priority
          />
          {/* Subtle Warm Parchment Gradient from Left for Crisp Typography */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F4EFE6] via-[#F4EFE6]/95 to-transparent sm:from-[#F4EFE6] sm:via-[#F4EFE6]/85 sm:to-transparent" />
        </motion.div>

        {/* Clean Editorial Typography on Left */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={LUXURY_VIEWPORT}
          transition={{ duration: 0.75, ease: LUXURY_EASE }}
          className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-12 md:px-16 max-w-xl"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#7A1C24] font-medium block">
            JAIPUR FESTIVE EDIT &apos;26
          </span>

          <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#1A1A1A] mt-2 font-normal leading-tight tracking-tight">
            Effortless Silhouettes for Every Celebration
          </h3>

          <p className="text-xs sm:text-sm text-neutral-600 mt-2.5 max-w-md font-light leading-relaxed">
            Breathable handblock prints and intricate threadwork tailored for modern everyday
            elegance.
          </p>

          <div className="mt-5 sm:mt-6">
            <Link
              href="/collections/ethnic-sets"
              className="inline-block bg-[#1A1A1A] text-white px-7 py-3 text-[11px] uppercase tracking-[0.16em] hover:bg-[#7A1C24] transition-colors rounded-none font-medium"
            >
              EXPLORE FESTIVE COLLECTION
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
