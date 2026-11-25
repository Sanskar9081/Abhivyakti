'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, ProductSize } from '@/types';
import { useShop } from '@/context/ShopContext';
import { Heart, Eye, Check, Plus, X } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isWishlisted, toggleWishlist, formatPrice, addToCart, openProductModal } =
    useShop();
  const [isHovered, setIsHovered] = useState(false);
  const [showMobileSizes, setShowMobileSizes] = useState(false);
  const [addedSize, setAddedSize] = useState<ProductSize | null>(null);

  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent, size: ProductSize) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size);
    setAddedSize(size);
    setTimeout(() => {
      setAddedSize(null);
      setShowMobileSizes(false);
    }, 1400);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openProductModal(product);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col h-full rounded-none shadow-none border-none bg-transparent"
    >
      {/* 1. IMAGE CONTAINER WITH HOVER FLIP & SLIDE-UP SIZE BAR */}
      <div className="aspect-[3/4] w-full overflow-hidden bg-[#F5F5F5] relative rounded-none border border-neutral-100 select-none shrink-0">
        <Link href={`/products/${product.slug}`} className="block w-full h-full relative">
          {/* Primary Image */}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`object-cover object-top transition-all duration-700 ease-out ${
              isHovered && product.images[1] ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
            }`}
          />

          {/* Secondary Angle Image Crossfade on Hover */}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`object-cover object-top transition-all duration-700 ease-out absolute inset-0 ${
                isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}
        </Link>

        {/* Top-left Minimalist Discount Tag */}
        <div className="absolute top-2.5 left-2.5 z-10 pointer-events-none">
          <span className="bg-[#8B1E24] text-white text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-none font-sans font-medium">
            SAVE {product.discountPercent}%
          </span>
        </div>

        {/* Action Buttons in Top-right: Wishlist + Quick View */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
          {/* Quick View Button */}
          <button
            onClick={handleQuickView}
            className="p-1.5 bg-white/85 hover:bg-white text-neutral-600 hover:text-[#8B1E24] transition-all opacity-0 group-hover:opacity-100 rounded-none shadow-xs"
            title="Quick Preview"
            aria-label="Quick Preview"
          >
            <Eye className="w-3.5 h-3.5 stroke-[1.5]" />
          </button>

          {/* Wishlist Button */}
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="p-1.5 bg-white/85 hover:bg-white text-neutral-600 hover:text-[#8B1E24] transition-colors rounded-none shadow-xs cursor-pointer"
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <motion.span
              key={wishlisted ? 'wish-yes' : 'wish-no'}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 18 }}
              className="block"
            >
              <Heart
                className={`w-3.5 h-3.5 stroke-[1.5] ${
                  wishlisted ? 'fill-[#8B1E24] text-[#8B1E24]' : 'text-neutral-700'
                }`}
              />
            </motion.span>
          </motion.button>
        </div>

        {/* MOBILE QUICK-ADD TRIGGER CHIP */}
        {!showMobileSizes && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowMobileSizes(true);
            }}
            className="md:hidden absolute bottom-2 right-2 z-10 bg-white/95 backdrop-blur-xs border border-neutral-300 px-2 py-1 text-[10px] uppercase tracking-wider font-medium text-[#1A1A1A] flex items-center gap-1 shadow-xs"
            aria-label="Quick add size"
          >
            <Plus className="w-3 h-3 text-[#8B1E24]" />
            <span>Size</span>
          </button>
        )}

        {/* SLIDE-UP QUICK ADD SIZE PILLS (Desktop Hover + Mobile Tap) */}
        <div
          className={`absolute inset-x-0 bottom-0 z-20 transition-transform duration-300 ease-out bg-white/95 backdrop-blur-xs border-t border-neutral-200 px-2 py-2 flex flex-col items-center ${
            showMobileSizes
              ? 'translate-y-0'
              : 'translate-y-full md:group-hover:translate-y-0'
          }`}
        >
          <div className="w-full flex items-center justify-between mb-1.5 px-0.5">
            <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 font-medium mx-auto">
              Quick Add Size
            </span>
            {showMobileSizes && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowMobileSizes(false);
                }}
                className="md:hidden text-neutral-500 hover:text-black p-0.5"
                aria-label="Close quick sizes"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
          <div className="flex items-center justify-center gap-1 w-full flex-wrap">
            {product.sizes.map((size) => {
              const isAvailable = product.inStockSizes.includes(size);
              const isJustAdded = addedSize === size;
              return (
                <button
                  key={size}
                  disabled={!isAvailable}
                  onClick={(e) => handleQuickAdd(e, size)}
                  className={`w-7 h-7 text-[10px] font-mono flex items-center justify-center border transition-all ${
                    isJustAdded
                      ? 'border-[#8B1E24] bg-[#8B1E24] text-white'
                      : isAvailable
                      ? 'border-neutral-300 hover:border-black hover:bg-black hover:text-white text-neutral-800 bg-white'
                      : 'border-neutral-200 text-neutral-300 line-through cursor-not-allowed bg-neutral-50'
                  }`}
                  title={isAvailable ? `Add Size ${size}` : `Size ${size} Out of Stock`}
                >
                  {isJustAdded ? <Check className="w-3 h-3 stroke-[2.5]" /> : size}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. PRODUCT INFO (Strictly Left-Aligned Luxury Retail Layout) */}
      <div className="pt-3 pb-1 flex flex-col items-start text-left bg-white flex-1 w-full justify-between">
        <div className="w-full">
          {/* Subtle Fabric / Craft Label */}
          <span className="text-[10px] uppercase tracking-wider text-neutral-400 font-medium font-sans block truncate">
            {product.fabric} • {product.subCategory}
          </span>

          {/* Product Title */}
          <Link
            href={`/products/${product.slug}`}
            className="text-[13px] text-neutral-800 leading-snug line-clamp-1 hover:text-[#8B1E24] transition-colors font-sans mt-0.5 block"
            title={product.name}
          >
            {product.name}
          </Link>

          {/* Price Row: Sale price bold + Regular price strikethrough + % Off (Clean inline, zero overlap) */}
          <div className="flex items-baseline gap-2 mt-1.5 flex-wrap">
            <span className="text-[13px] font-semibold text-[#1A1A1A]">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-neutral-400 line-through font-light">
              {formatPrice(product.originalPrice)}
            </span>
            <span className="text-[10px] text-[#8B1E24] font-medium font-mono">
              ({product.discountPercent}% OFF)
            </span>
          </div>

          {/* Color Swatch Dots */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-1.5 mt-2">
              {product.colors.map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  className="w-2.5 h-2.5 rounded-full border border-neutral-300 shrink-0"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
              <span className="text-[10px] text-neutral-400 ml-1 font-light">
                {product.colors.length} shades
              </span>
            </div>
          )}
        </div>

        {/* Full-Width Choose Options Button (Evenly aligned at bottom) */}
        <Link
          href={`/products/${product.slug}`}
          className="w-full mt-3 py-2 border border-neutral-900 bg-white text-neutral-900 hover:bg-neutral-900 hover:text-white text-center text-[11px] uppercase tracking-wider font-medium transition-colors rounded-none block"
        >
          Choose Options
        </Link>
      </div>
    </div>
  );
};
