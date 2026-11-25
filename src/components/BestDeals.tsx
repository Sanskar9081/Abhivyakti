'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/mockData';
import { ProductCard } from '@/components/ProductCard';
import { ArrowRight } from 'lucide-react';

type TabKey = 'all' | 'ethnic-sets' | 'kurtas-kurtis' | 'co-ord-sets' | 'dresses';

const TABS: { label: string; key: TabKey }[] = [
  { label: 'ALL DEALS', key: 'all' },
  { label: 'SUIT SETS', key: 'ethnic-sets' },
  { label: 'KURTAS', key: 'kurtas-kurtis' },
  { label: 'CO-ORDS', key: 'co-ord-sets' },
  { label: 'DRESSES', key: 'dresses' },
];

export const BestDeals: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  // Filter deal products by activeTab and ensure balanced 4-column display
  const matchingProducts = PRODUCTS.filter((p) =>
    activeTab === 'all' ? true : p.category === activeTab
  ).sort((a, b) => b.discountPercent - a.discountPercent);

  // Show up to 8 for ALL DEALS, up to 4 for specific categories (clean full rows)
  const dealProducts = matchingProducts.slice(0, activeTab === 'all' ? 8 : 4);

  return (
    <section className="py-14 sm:py-16 bg-white border-b border-neutral-200">
      <div className="max-w-[1380px] mx-auto px-4 md:px-8">
        {/* Centered Section Header */}
        <div className="text-center mb-8">
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-medium block mb-1.5">
            LIMITED TIME ATELIER OFFERS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A] tracking-wide">
            Best Deals of the Season
          </h2>
          <p className="text-xs text-neutral-500 mt-2 max-w-md mx-auto font-light">
            Handcrafted Jaipur silhouettes with up to 60% off. Direct from our Sitapura looms.
          </p>
          <div className="w-12 h-0.5 bg-[#8B1E24] mx-auto mt-3" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-4 sm:gap-8 border-b border-neutral-200 pb-3 mb-8 overflow-x-auto select-none no-scrollbar px-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`text-xs uppercase tracking-[0.16em] py-1 font-medium transition-colors relative whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-[#8B1E24] font-semibold'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-3.5 h-[2px] bg-[#8B1E24]" />
                )}
              </button>
            );
          })}
        </div>

        {/* 4-Column Product Grid with Zero Orphan Slots */}
        {dealProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-10">
            {dealProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-neutral-200 bg-[#FAF7F2] p-8">
            <h3 className="font-serif text-lg text-neutral-800 mb-2">
              No Deals Available in this Category
            </h3>
            <p className="text-xs text-neutral-500 mb-4">
              Explore our complete collection to discover all available styles.
            </p>
            <button
              onClick={() => setActiveTab('all')}
              className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-wider transition-colors"
            >
              View All Deals
            </button>
          </div>
        )}

        {/* Clean Footer Link */}
        <div className="flex items-center justify-center mt-12">
          <Link
            href="/collections/all"
            className="inline-flex items-center gap-2 border border-neutral-900 bg-white hover:bg-neutral-900 hover:text-white text-[#1A1A1A] text-xs uppercase tracking-[0.18em] font-medium px-8 py-3.5 transition-colors duration-200 rounded-none shadow-none"
          >
            <span>Explore All Atelier Styles ({PRODUCTS.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};
