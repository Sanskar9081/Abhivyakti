'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { SHOP_THE_LOOK_ITEMS, PRODUCTS } from '@/data/mockData';
import { useShop } from '@/context/ShopContext';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { LUXURY_EASE, LUXURY_VIEWPORT, LuxuryReveal } from './MotionPrimitives';

export const ShopTheLook: React.FC = () => {
  const { formatPrice, openProductModal } = useShop();

  const handleOpenLook = (slug: string) => {
    const matched = PRODUCTS.find((p) => p.slug === slug);
    if (matched) {
      openProductModal(matched);
    }
  };

  return (
    <section className="bg-white border-b border-neutral-200 pt-14 pb-16">
      <div className="max-w-[1380px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <LuxuryReveal className="text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#7A1C24] font-medium block mb-1.5">
            COMMUNITY &amp; STYLE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A] tracking-wide">
            Shop The Look
          </h2>
          <a
            href="https://www.instagram.com/abhivyakti.india/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-neutral-600 hover:text-[#7A1C24] font-medium inline-block mt-1 tracking-wider transition-colors"
          >
            @abhivyakti.india &nearr;
          </a>
          <div className="w-12 h-0.5 bg-[#7A1C24] mx-auto mt-3" />
        </LuxuryReveal>

        {/* 4 Vertical 9:16 Quick-Shop Lookbook Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {SHOP_THE_LOOK_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: LUXURY_EASE }}
              className="flex flex-col group select-none"
            >
              {/* 9:16 Lookbook Image Trigger */}
              <button
                type="button"
                onClick={() => handleOpenLook(item.slug)}
                className="aspect-[9/16] w-full relative overflow-hidden bg-neutral-100 border border-neutral-200 block text-left cursor-pointer"
                aria-label={`Quick shop ${item.outfitName}`}
              >
                <Image
                  src={item.image}
                  alt={item.outfitName}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Quick-Shop Pill Overlay on Hover */}
                <div className="hidden sm:flex absolute inset-x-3 bottom-3 bg-white/95 backdrop-blur-xs px-3 py-2 items-center justify-between text-[11px] font-medium uppercase tracking-wider text-[#1A1A1A] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xs">
                  <span className="flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#7A1C24]" />
                    Quick Shop Look
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#7A1C24]" />
                </div>
              </button>

              {/* Clean Attached White Bottom Strip */}
              <div className="border border-t-0 border-neutral-200 p-3 bg-white flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => handleOpenLook(item.slug)}
                    className="text-xs font-medium text-neutral-900 truncate block hover:text-[#7A1C24] transition-colors text-left w-full cursor-pointer"
                  >
                    {item.outfitName}
                  </button>
                  <span className="text-xs font-semibold text-[#1A1A1A] block mt-0.5">
                    {formatPrice(item.price)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenLook(item.slug)}
                  className="text-[11px] font-semibold tracking-wider text-[#7A1C24] hover:underline uppercase shrink-0 flex items-center gap-0.5 cursor-pointer"
                >
                  <span>SHOP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
