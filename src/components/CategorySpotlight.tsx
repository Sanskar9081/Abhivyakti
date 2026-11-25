'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CATEGORY_SPOTLIGHTS } from '@/data/mockData';
import { ArrowRight } from 'lucide-react';
import { LUXURY_EASE, LUXURY_VIEWPORT, LuxuryReveal } from './MotionPrimitives';

export const CategorySpotlight: React.FC = () => {
  return (
    <section id="shop-collection" className="py-14 sm:py-16 bg-white border-b border-neutral-200">
      <div className="max-w-[1380px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <LuxuryReveal className="text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-medium block mb-1.5">
            CURATED EDITS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A] tracking-wide">
            Shop by Category
          </h2>
          <div className="w-12 h-0.5 bg-[#8B1E24] mx-auto mt-3" />
        </LuxuryReveal>

        {/* 3-Column Spotlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {CATEGORY_SPOTLIGHTS.map((item, idx) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{ duration: 0.65, delay: idx * 0.1, ease: LUXURY_EASE }}
            >
              <Link
                href={`/collections/${item.slug}`}
                className="group relative flex flex-col overflow-hidden bg-[#F9F7F4] border border-neutral-200"
              >
                {/* Aspect Ratio Image Container */}
                <div className="aspect-[4/5] w-full overflow-hidden relative bg-neutral-100">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Overlay Text Content */}
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white flex flex-col items-start">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-300 font-medium mb-1">
                      {item.tagline}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-white mb-3">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-medium text-white border-b border-white/60 pb-0.5 group-hover:border-white transition-colors">
                      Explore Collection
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
