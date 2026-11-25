'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { OCCASIONS } from '@/data/mockData';
import { ArrowUpRight } from 'lucide-react';
import { LUXURY_EASE, LUXURY_VIEWPORT, LuxuryReveal } from './MotionPrimitives';

export const OccasionStrip: React.FC = () => {
  return (
    <section className="py-14 sm:py-16 bg-[#F9F7F4] border-b border-neutral-200">
      <div className="max-w-[1380px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <LuxuryReveal className="text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-medium block mb-1.5">
            DRESS FOR THE MOMENT
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A] tracking-wide">
            Shop by Occasion
          </h2>
          <div className="w-12 h-0.5 bg-[#8B1E24] mx-auto mt-3" />
        </LuxuryReveal>

        {/* 4-Tile Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {OCCASIONS.map((occasion, idx) => (
            <motion.div
              key={occasion.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: LUXURY_EASE }}
            >
              <Link
                href={`/collections/all?occasion=${encodeURIComponent(occasion.occasionTag || occasion.name)}`}
                className="group relative flex flex-col overflow-hidden bg-white border border-neutral-200"
              >
                <div className="aspect-[3/4] w-full overflow-hidden relative bg-neutral-100">
                  <Image
                    src={occasion.image}
                    alt={occasion.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-75 group-hover:opacity-85 transition-opacity" />

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white flex items-end justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-neutral-300 block mb-0.5">
                        {occasion.count}
                      </span>
                      <h3 className="font-serif text-base sm:text-lg text-white font-normal leading-snug">
                        {occasion.name}
                      </h3>
                    </div>
                    <div className="w-7 h-7 rounded-none bg-white/20 backdrop-blur-xs flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors shrink-0 ml-2">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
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
