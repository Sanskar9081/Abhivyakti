'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import { ProductSize } from '@/types';
import { X, Star, Heart, Check, ArrowRight, ShieldCheck, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const QuickViewModal: React.FC = () => {
  const {
    activeProduct,
    closeProductModal,
    addToCart,
    isWishlisted,
    toggleWishlist,
    formatPrice,
    openSizeChart,
    showToast,
  } = useShop();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIndex(0);
    setSelectedSize(activeProduct?.inStockSizes[0] || null);
    setQuantity(1);
  }, [activeProduct?.id, activeProduct?.inStockSizes]);

  if (!activeProduct) return null;

  const wishlisted = isWishlisted(activeProduct.id);

  const handleAdd = () => {
    if (!selectedSize) {
      showToast('Please select a size first', 'info');
      return;
    }
    addToCart(activeProduct, selectedSize, activeProduct.colors[0]?.name, quantity);
    showToast(`Added ${activeProduct.name} (${selectedSize}) to bag!`, 'success');
    closeProductModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeProductModal}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl bg-white border border-neutral-200 overflow-y-auto md:overflow-hidden z-10 select-none max-h-[90vh] flex flex-col md:flex-row"
        >
          {/* Close Button */}
          <button
            onClick={closeProductModal}
            className="absolute top-3 right-3 z-20 p-2 bg-white/90 hover:bg-white text-neutral-600 hover:text-black transition-colors rounded-none border border-neutral-200"
            aria-label="Close Preview"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left Column: Image Showcase */}
          <div className="w-full md:w-1/2 bg-[#F9F7F4] flex flex-col justify-between p-4 sm:p-6 border-b md:border-b-0 md:border-r border-neutral-200">
            {/* Main Image */}
            <div className="aspect-[3/4] w-full relative bg-neutral-100 border border-neutral-200 overflow-hidden">
              <Image
                src={activeProduct.images[selectedImageIndex] || activeProduct.images[0]}
                alt={activeProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
                priority
              />
              <div className="absolute top-3 left-3">
                <span className="bg-[#8B1E24] text-white text-[10px] uppercase tracking-wider px-2 py-0.5 font-medium">
                  SAVE {activeProduct.discountPercent}%
                </span>
              </div>
            </div>

            {/* Thumbnail Row */}
            {activeProduct.images.length > 1 && (
              <div className="flex items-center gap-2 mt-3 overflow-x-auto">
                {activeProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative w-14 h-18 shrink-0 border overflow-hidden transition-all ${
                      selectedImageIndex === idx
                        ? 'border-[#8B1E24] ring-1 ring-[#8B1E24]'
                        : 'border-neutral-300 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={img} alt="thumbnail" fill sizes="56px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Details & Quick Add */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between text-left">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B1E24] font-semibold">
                  {activeProduct.fabric} • {activeProduct.subCategory}
                </span>
                <span className="text-[10px] font-mono text-neutral-400">
                  SKU: {activeProduct.sku}
                </span>
              </div>

              <h2 className="font-serif text-xl sm:text-2xl text-[#1A1A1A] font-normal leading-snug mt-1.5">
                {activeProduct.name}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-neutral-500 font-mono">
                  {activeProduct.rating} ({activeProduct.reviewsCount} reviews)
                </span>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 mt-3 pb-4 border-b border-neutral-100">
                <span className="text-xl font-semibold text-[#1A1A1A]">
                  {formatPrice(activeProduct.price)}
                </span>
                <span className="text-sm text-neutral-400 line-through font-light">
                  {formatPrice(activeProduct.originalPrice)}
                </span>
                <span className="text-xs text-[#8B1E24] font-medium font-mono">
                  ({activeProduct.discountPercent}% OFF)
                </span>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                    SELECT SIZE
                  </span>
                  <button
                    onClick={openSizeChart}
                    className="text-[11px] text-[#8B1E24] hover:underline uppercase tracking-wider"
                  >
                    Size Guide
                  </button>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  {activeProduct.sizes.map((size) => {
                    const isAvailable = activeProduct.inStockSizes.includes(size);
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        disabled={!isAvailable}
                        onClick={() => setSelectedSize(size)}
                        className={`w-10 h-10 text-xs font-mono border transition-all flex items-center justify-center ${
                          isSelected
                            ? 'border-[#8B1E24] bg-[#8B1E24] text-white font-semibold'
                            : isAvailable
                            ? 'border-neutral-300 hover:border-black text-neutral-800'
                            : 'border-neutral-200 text-neutral-300 line-through cursor-not-allowed bg-neutral-50'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-5 flex items-center gap-4">
                <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                  QUANTITY:
                </span>
                <div className="flex items-center border border-neutral-300">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-2.5 py-1 text-sm text-neutral-600 hover:bg-neutral-100"
                  >
                    -
                  </button>
                  <span className="px-3 py-1 text-xs font-mono">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-2.5 py-1 text-sm text-neutral-600 hover:bg-neutral-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Description Snippet */}
              <p className="mt-4 text-xs text-neutral-600 font-light leading-relaxed">
                {activeProduct.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-6 pt-4 border-t border-neutral-100 space-y-2.5">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleAdd}
                  className="flex-1 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white py-3 text-xs uppercase tracking-[0.16em] font-medium transition-colors"
                >
                  ADD TO BAG • {formatPrice(activeProduct.price * quantity)}
                </button>
                <button
                  onClick={() => toggleWishlist(activeProduct.id)}
                  className="p-3 border border-neutral-300 hover:border-black text-neutral-700 transition-colors"
                  aria-label="Wishlist"
                >
                  <Heart
                    className={`w-4 h-4 stroke-[1.5] ${
                      wishlisted ? 'fill-[#8B1E24] text-[#8B1E24]' : ''
                    }`}
                  />
                </button>
              </div>

              <div className="text-center">
                <Link
                  href={`/products/${activeProduct.slug}`}
                  onClick={closeProductModal}
                  className="text-[11px] text-neutral-500 hover:text-[#8B1E24] uppercase tracking-wider underline inline-block"
                >
                  View Complete Product Page & Care Details ↗
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
