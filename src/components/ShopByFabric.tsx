'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FABRICS_DATA } from '@/data/mockData';

export const ShopByFabric: React.FC = () => {
  return (
    <section className="bg-white border-b border-neutral-200">
      <div className="max-w-[1100px] mx-auto py-10 px-6">
        {/* Section Header */}
        <h3 className="text-xs tracking-[0.2em] uppercase text-neutral-500 text-center mb-6 font-medium">
          SHOP BY FABRIC
        </h3>

        {/* 5 Fabric Circular Items (Swipeable on mobile, 5-col grid on desktop) */}
        <div className="flex sm:grid sm:grid-cols-5 items-start justify-start sm:justify-items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar pb-2 sm:pb-0 px-2 sm:px-0">
          {FABRICS_DATA.map((fabric) => (
            <Link
              key={fabric.name}
              href={fabric.link}
              className="group flex flex-col items-center text-center cursor-pointer select-none shrink-0 sm:shrink min-w-[100px] sm:min-w-0"
            >
              {/* Circular Texture Thumbnail */}
              <div className="w-20 h-20 rounded-full overflow-hidden border border-neutral-200 bg-neutral-100 relative mb-2.5 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#7A1C24]">
                <Image
                  src={fabric.image}
                  alt={fabric.name}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Label */}
              <span className="text-xs font-medium text-neutral-900 group-hover:text-[#7A1C24] transition-colors">
                {fabric.name}
              </span>
              <span className="text-[11px] text-neutral-500 font-light mt-0.5 truncate max-w-[150px] block">
                {fabric.desc}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
