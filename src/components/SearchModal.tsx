'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { PRODUCTS } from '@/data/mockData';
import { Product } from '@/types';
import { Search, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LUXURY_EASE } from './MotionPrimitives';

export const SearchModal: React.FC = () => {
  const router = useRouter();
  const { isSearchOpen, openSearch, closeSearch, formatPrice } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcuts: '/' to open search, 'Escape' to close
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
        return;
      }
      if (
        e.key === '/' &&
        !isSearchOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, openSearch, closeSearch]);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const TRENDING_KEYWORDS = [
    'Anarkali Sets',
    'Cotton Kurti',
    'Chanderi Silk',
    'Co-ord Sets',
    'Mulmul Dress',
    'Liva Rayon',
  ];

  const featuredStyles = PRODUCTS.slice(0, 4);

  const results: Product[] = query.trim()
    ? PRODUCTS.filter((p) => {
        const q = query.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.subCategory.toLowerCase().includes(q) ||
          p.occasion.toLowerCase().includes(q)
        );
      })
    : [];

  const handleSelectProduct = (slug: string) => {
    closeSearch();
    router.push(`/products/${slug}`);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 pt-16 sm:pt-20 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSearch}
          className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, y: -14, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.99 }}
          transition={{ duration: 0.22, ease: LUXURY_EASE }}
          className="relative w-full max-w-2xl bg-white border border-neutral-300 rounded-none shadow-2xl overflow-hidden z-10"
        >
          {/* Input Header */}
          <div className="p-4 border-b border-neutral-200 flex items-center gap-3 bg-white">
            <Search className="w-4 h-4 text-[#8B1E24] shrink-0 stroke-[1.5]" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search by silhouette (Kurti, Anarkali, Co-ord) or fabric (Cotton, Chanderi)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-base sm:text-xs font-sans text-neutral-900 focus:outline-none placeholder-neutral-400"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="p-1 text-neutral-400 hover:text-black cursor-pointer"
                aria-label="Clear input"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={closeSearch}
              className="text-[10px] tracking-widest text-neutral-400 hover:text-[#8B1E24] uppercase ml-1 font-mono cursor-pointer"
            >
              ESC
            </button>
          </div>

          {/* Body */}
          <div className="p-5 max-h-[65vh] overflow-y-auto">
            {!query.trim() ? (
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium block">
                    TRENDING SEARCHES
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TRENDING_KEYWORDS.map((kw) => (
                      <button
                        key={kw}
                        onClick={() => setQuery(kw)}
                        className="text-xs px-3 py-1.5 border border-neutral-200 hover:border-neutral-900 text-neutral-700 transition-colors cursor-pointer"
                      >
                        {kw}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Popular Atelier Previews */}
                <div className="pt-4 border-t border-neutral-100 space-y-3">
                  <span className="text-[10px] uppercase tracking-wider text-[#8B1E24] font-semibold block">
                    POPULAR ATELIER EDITS
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {featuredStyles.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectProduct(item.slug)}
                        className="group text-left cursor-pointer"
                      >
                        <div className="aspect-[3/4] relative bg-neutral-100 border border-neutral-200 overflow-hidden mb-1.5">
                          <Image
                            src={item.images[0]}
                            alt={item.name}
                            fill
                            sizes="140px"
                            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="text-[11px] font-medium text-neutral-900 truncate group-hover:text-[#8B1E24]">
                          {item.name}
                        </div>
                        <div className="text-[11px] font-semibold text-[#1A1A1A]">
                          {formatPrice(item.price)}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium block mb-2">
                  {results.length} RESULTS FOUND
                </span>
                <div className="divide-y divide-neutral-100">
                  {results.map((product, idx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                      onClick={() => handleSelectProduct(product.slug)}
                      className="py-3 flex items-center gap-4 cursor-pointer hover:bg-[#FAF7F2] px-2 transition-colors"
                    >
                      <div className="relative w-12 h-16 bg-neutral-100 shrink-0 border border-neutral-200">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-medium text-neutral-900 truncate">
                          {product.name}
                        </h4>
                        <span className="text-[10px] text-neutral-400 uppercase tracking-wider block mt-0.5">
                          {product.fabric} &bull; {product.categoryLabel}
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-semibold text-[#1A1A1A]">
                            {formatPrice(product.price)}
                          </span>
                          <span className="text-[11px] text-neutral-400 line-through">
                            {formatPrice(product.originalPrice)}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400" />
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <p className="text-xs text-neutral-500 mb-3">
                  No styles found matching &quot;{query}&quot;.
                </p>
                <Link
                  href="/collections/all"
                  onClick={closeSearch}
                  className="text-xs text-[#8B1E24] underline uppercase tracking-wider"
                >
                  Browse all collections
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
