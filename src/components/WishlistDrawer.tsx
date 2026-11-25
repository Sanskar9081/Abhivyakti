'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import { PRODUCTS } from '@/data/mockData';
import { X, Trash2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    isWishlistOpen,
    closeWishlist,
    toggleWishlist,
    formatPrice,
  } = useShop();

  if (!isWishlistOpen) return null;

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeWishlist}
          className="fixed inset-0 bg-black/40"
        />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-md bg-white h-full border-l border-neutral-200 flex flex-col z-10 rounded-none shadow-none"
        >
          {/* Header */}
          <div className="h-16 px-5 border-b border-neutral-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 stroke-[1.5]" />
              <h3 className="font-serif text-base uppercase tracking-wider text-[#1A1A1A]">
                WISHLIST ({wishlist.length})
              </h3>
            </div>
            <button onClick={closeWishlist} className="p-1 text-neutral-500 hover:text-black">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Product List */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-neutral-100">
            {wishlistedProducts.length > 0 ? (
              wishlistedProducts.map((product) => (
                <div key={product.id} className="py-4 first:pt-0 flex gap-3.5 items-start">
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={closeWishlist}
                    className="relative w-16 h-20 bg-[#F5F5F5] shrink-0 border border-neutral-200 block"
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeWishlist}
                        className="text-xs font-medium text-neutral-900 truncate hover:text-[#8B1E24]"
                      >
                        {product.name}
                      </Link>
                      <button
                        onClick={() => toggleWishlist(product.id)}
                        className="text-neutral-400 hover:text-black p-0.5"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-semibold text-[#1A1A1A]">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-[10px] text-neutral-400 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    </div>

                    <div className="mt-3">
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={closeWishlist}
                        className="inline-block text-[11px] uppercase tracking-wider font-medium text-[#8B1E24] border-b border-[#8B1E24] pb-0.5"
                      >
                        View & Select Size →
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <Heart className="w-8 h-8 text-neutral-300 mb-3 stroke-[1]" />
                <p className="text-sm text-neutral-500 font-light mb-4">
                  Your wishlist is currently empty.
                </p>
                <Link
                  href="/collections/all"
                  onClick={closeWishlist}
                  className="px-6 py-2.5 border border-neutral-900 text-xs uppercase tracking-wider font-medium hover:bg-neutral-900 hover:text-white transition-colors"
                >
                  Explore Styles
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
