'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SHOP_THE_LOOK_ITEMS } from '@/data/mockData';
import { useShop } from '@/context/ShopContext';
import { ArrowUpRight } from 'lucide-react';

export const ShopTheLook: React.FC = () => {
  const { formatPrice } = useShop();

  return (
    <section className="bg-white border-b border-neutral-200 pt-14 pb-16">
      <div className="max-w-[1380px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#7A1C24] font-medium block mb-1.5">
            COMMUNITY & STYLE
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
            @abhivyakti.india ↗
          </a>
          <div className="w-12 h-0.5 bg-[#7A1C24] mx-auto mt-3" />
        </div>

        {/* 4 Vertical 9:16 Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {SHOP_THE_LOOK_ITEMS.map((item) => (
            <div key={item.id} className="flex flex-col group select-none">
              {/* 9:16 Lookbook Image */}
              <Link
                href={`/products/${item.slug}`}
                className="aspect-[9/16] w-full relative overflow-hidden bg-neutral-100 border border-neutral-200 block"
              >
                <Image
                  src={item.image}
                  alt={item.outfitName}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </Link>

              {/* Clean Attached White Bottom Strip */}
              <div className="border border-t-0 border-neutral-200 p-3 bg-white flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.slug}`}
                    className="text-xs font-medium text-neutral-900 truncate block hover:text-[#7A1C24] transition-colors"
                  >
                    {item.outfitName}
                  </Link>
                  <span className="text-xs font-semibold text-[#1A1A1A] block mt-0.5">
                    {formatPrice(item.price)}
                  </span>
                </div>

                <Link
                  href={`/products/${item.slug}`}
                  className="text-[11px] font-semibold tracking-wider text-[#7A1C24] hover:underline uppercase shrink-0 flex items-center gap-0.5"
                >
                  <span>SHOP</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
