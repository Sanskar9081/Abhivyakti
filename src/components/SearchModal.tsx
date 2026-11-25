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

export const SearchModal: React.FC = () => {
  const router = useRouter();
  const { isSearchOpen, closeSearch, formatPrice } = useShop();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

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
          className="fixed inset-0 bg-black/40"
        />

        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="relative w-full max-w-2xl bg-white border border-neutral-300 rounded-none shadow-none overflow-hidden z-10"
        >
          {/* Input Header */}
          <div className="p-4 border-b border-neutral-200 flex items-center gap-3 bg-white">
            <Search className="w-4 h-4 text-neutral-700 shrink-0 stroke-[1.5]" />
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
                className="p-1 text-neutral-400 hover:text-black"
                aria-label="Clear input"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={closeSearch}
              className="text-[10px] tracking-widest text-neutral-400 hover:text-[#8B1E24] uppercase ml-1 font-mono"
            >
              ESC
            </button>
          </div>

          {/* Body */}
          <div className="p-5 max-h-[60vh] overflow-y-auto">
            {!query.trim() ? (
              <div className="space-y-4">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium block">
                  TRENDING SEARCHES
                </span>
                <div className="flex flex-wrap gap-2">
                  {TRENDING_KEYWORDS.map((kw) => (
                    <button
                      key={kw}
                      onClick={() => setQuery(kw)}
                      className="text-xs px-3 py-1.5 border border-neutral-200 hover:border-neutral-900 text-neutral-700 transition-colors"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            ) : results.length > 0 ? (
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium block mb-2">
                  {results.length} RESULTS FOUND
                </span>
                <div className="divide-y divide-neutral-100">
                  {results.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => handleSelectProduct(product.slug)}
                      className="py-3 flex items-center gap-4 cursor-pointer hover:bg-neutral-50 px-2 transition-colors"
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
                          {product.fabric} • {product.categoryLabel}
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
                    </div>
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
