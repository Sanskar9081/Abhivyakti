'use client';

import React, { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useRouter } from 'next/navigation';
import { PRODUCTS, PINCODE_DIRECTORY } from '@/data/mockData';
import { Product, ProductSize } from '@/types';
import { useShop } from '@/context/ShopContext';
import { ProductCard } from '@/components/ProductCard';
import {
  ChevronRight,
  Heart,
  Star,
  Ruler,
  Truck,
  RotateCcw,
  ShieldCheck,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  MapPin,
  Check,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  const {
    addToCart,
    openCart,
    isWishlisted,
    toggleWishlist,
    openSizeChart,
    formatPrice,
    showToast,
  } = useShop();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomActive, setIsZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [selectedSize, setSelectedSize] = useState<ProductSize>(
    product.inStockSizes[0] || product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name || 'Standard'
  );
  const [quantity, setQuantity] = useState(1);

  // Accordion states
  const [openAccordion, setOpenAccordion] = useState<string | null>('highlights');

  // Pincode checker state
  const [pincode, setPincode] = useState('');
  const [pincodeResult, setPincodeResult] = useState<{
    city: string;
    state: string;
    days: string;
  } | null>(null);
  const [pincodeChecked, setPincodeChecked] = useState(false);

  const wishlisted = isWishlisted(product.id);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincode || pincode.length !== 6) {
      showToast('Please enter a valid 6-digit Indian PIN code', 'info');
      return;
    }
    const match = PINCODE_DIRECTORY[pincode];
    if (match) {
      setPincodeResult(match);
    } else {
      setPincodeResult({
        city: 'Verified Delivery Location',
        state: 'India',
        days: '3-5 Business Days',
      });
    }
    setPincodeChecked(true);
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    openCart();
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
    openCart();
  };

  // Related products: always guarantee 4 matching atelier styles
  const sameCategoryProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const otherProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const relatedProducts = [...sameCategoryProducts, ...otherProducts].slice(0, 4);

  return (
    <div className="bg-white min-h-screen pb-20 sm:pb-0">
      {/* 1. BREADCRUMBS BAR */}
      <div className="border-b border-neutral-200 bg-[#F9F7F4] py-3.5">
        <div className="max-w-[1380px] mx-auto px-4 md:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-neutral-500 font-light truncate">
            <Link href="/" className="hover:text-[#8B1E24] shrink-0">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <Link href="/collections/all" className="hover:text-[#8B1E24] shrink-0">
              Collections
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <Link
              href={`/collections/${product.category}`}
              className="hover:text-[#8B1E24] shrink-0"
            >
              {product.categoryLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="text-neutral-900 font-normal truncate">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* 2. PRODUCT MAIN DETAIL ROW */}
      <div className="max-w-[1380px] mx-auto px-4 md:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* LEFT: MULTI-IMAGE GALLERY (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto shrink-0 pb-2 md:pb-0">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-16 h-20 sm:w-20 sm:h-24 bg-neutral-100 border transition-all ${
                      activeImageIndex === idx
                        ? 'border-[#8B1E24] ring-1 ring-[#8B1E24]'
                        : 'border-neutral-200 hover:border-neutral-400 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Main Stage Image with Interactive Fabric Texture & Print Zoom */}
            <div
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
                const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
                setZoomOrigin({ x, y });
              }}
              onMouseEnter={() => setIsZoomActive(true)}
              onMouseLeave={() => {
                setIsZoomActive(false);
                setZoomOrigin({ x: 50, y: 50 });
              }}
              className="relative flex-1 aspect-[3/4] bg-[#F5F5F5] border border-neutral-100 overflow-hidden select-none cursor-zoom-in group"
            >
              <Image
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                style={{
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                }}
                className={`object-cover object-top transition-transform duration-300 ease-out ${
                  isZoomActive ? 'scale-[1.85]' : 'scale-100'
                }`}
              />

              {/* Discount Tag */}
              <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <span className="bg-[#8B1E24] text-white text-xs uppercase tracking-wider px-2.5 py-1 font-sans font-medium">
                  SAVE {product.discountPercent}%
                </span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(product.id);
                }}
                className="absolute top-4 right-4 p-2 bg-white/90 hover:bg-white text-neutral-700 hover:text-[#8B1E24] transition-colors z-10 cursor-pointer"
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart
                  className={`w-5 h-5 stroke-[1.5] ${
                    wishlisted ? 'fill-[#8B1E24] text-[#8B1E24]' : 'text-neutral-700'
                  }`}
                />
              </button>

              {/* Bottom-Left Fabric Zoom Toggle / Hint Pill */}
              <button
                type="button"
                onClick={() => setIsZoomActive((prev) => !prev)}
                className="absolute bottom-3.5 left-3.5 z-10 bg-white/90 backdrop-blur-xs border border-neutral-200 px-2.5 py-1.5 text-[10px] uppercase tracking-wider text-neutral-800 font-medium flex items-center gap-1.5 cursor-pointer hover:border-[#8B1E24] transition-colors"
                aria-label="Inspect fabric texture"
              >
                {isZoomActive ? (
                  <>
                    <ZoomOut className="w-3.5 h-3.5 text-[#8B1E24]" />
                    <span>Exit Fabric Zoom</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-3.5 h-3.5 text-[#8B1E24]" />
                    <span className="hidden sm:inline">Hover to Inspect Weave</span>
                    <span className="sm:hidden">Tap to Zoom Fabric</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT: PRODUCT INFO & ACTIONS (5 cols on desktop, sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-neutral-400 mb-1.5">
                <span>SKU: {product.sku}</span>
                <span className="text-emerald-700 font-medium">In Stock • Ships in 24h</span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] font-normal leading-tight mb-2.5">
                {product.name}
              </h1>

              {/* Reviews & Ratings */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-amber-500 text-amber-500'
                          : 'text-neutral-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-neutral-800">
                  {product.rating}
                </span>
                <span className="text-xs text-neutral-400 font-light">
                  ({product.reviewsCount} verified reviews)
                </span>
              </div>

              {/* Price row */}
              <div className="flex items-baseline gap-3 pt-3 border-t border-neutral-200">
                <span className="text-2xl sm:text-3xl font-semibold text-[#1A1A1A]">
                  Sale price {formatPrice(product.price)}
                </span>
                <span className="text-sm text-neutral-400 line-through font-light">
                  Regular price {formatPrice(product.originalPrice)}
                </span>
                <span className="bg-[#8B1E24]/10 text-[#8B1E24] text-xs font-medium px-2 py-0.5">
                  Save {product.discountPercent}%
                </span>
              </div>
              <span className="text-[11px] text-neutral-500 font-light block mt-1">
                Inclusive of all taxes. Free shipping on orders above ₹799.
              </span>
            </div>

            {/* Color Swatches */}
            {product.colors.length > 0 && (
              <div className="pt-2 border-t border-neutral-100">
                <span className="text-xs font-medium text-neutral-800 block mb-2">
                  Color: <strong className="font-semibold">{selectedColor}</strong>
                </span>
                <div className="flex items-center gap-2.5">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`w-7 h-7 rounded-none border-2 transition-all p-0.5 ${
                        selectedColor === c.name
                          ? 'border-[#8B1E24] ring-1 ring-[#8B1E24]'
                          : 'border-transparent hover:border-neutral-300'
                      }`}
                      title={c.name}
                    >
                      <span
                        className="block w-full h-full"
                        style={{ backgroundColor: c.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            <div className="pt-2 border-t border-neutral-100">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-neutral-800">
                  Select Size: <strong className="font-semibold">{selectedSize}</strong>
                </span>
                <button
                  onClick={openSizeChart}
                  className="text-xs text-[#8B1E24] hover:underline flex items-center gap-1 font-medium"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="grid grid-cols-6 gap-2">
                {product.sizes.map((size) => {
                  const inStock = product.inStockSizes.includes(size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      disabled={!inStock}
                      className={`py-2 text-xs font-mono uppercase transition-colors border text-center ${
                        isSelected
                          ? 'border-[#8B1E24] bg-[#8B1E24] text-white font-semibold'
                          : inStock
                          ? 'border-neutral-300 text-neutral-800 hover:border-neutral-900 bg-white'
                          : 'border-neutral-200 text-neutral-300 bg-neutral-50 cursor-not-allowed line-through'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="pt-2 border-t border-neutral-100 flex items-center gap-4">
              <span className="text-xs font-medium text-neutral-800">Quantity:</span>
              <div className="flex items-center border border-neutral-300 bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-neutral-600 hover:bg-neutral-100 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 py-1.5 text-xs font-mono font-medium text-neutral-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-neutral-600 hover:bg-neutral-100 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 bg-[#8B1E24] hover:bg-[#70161C] text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-none transition-colors shadow-none"
              >
                Add to Bag
              </button>
              <button
                onClick={handleBuyNow}
                className="w-full py-4 border border-neutral-900 bg-white text-neutral-900 hover:bg-neutral-900 hover:text-white text-xs uppercase tracking-[0.18em] font-semibold rounded-none transition-colors shadow-none"
              >
                Buy It Now
              </button>
            </div>

            {/* Pincode Checker */}
            <div className="p-4 bg-[#F9F7F4] border border-neutral-200">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] block mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8B1E24]" />
                Estimate Delivery & COD
              </span>
              <form onSubmit={handlePincodeCheck} className="flex gap-2">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code"
                  value={pincode}
                  onChange={(e) => {
                    setPincode(e.target.value.replace(/\D/g, ''));
                    setPincodeChecked(false);
                  }}
                  className="flex-1 px-3 py-2 text-base sm:text-xs border border-neutral-300 bg-white rounded-none focus:outline-none font-mono"
                />
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                >
                  Check
                </button>
              </form>

              {pincodeChecked && pincodeResult && (
                <div className="mt-3 pt-3 border-t border-neutral-200 text-xs text-neutral-700 space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
                    <Check className="w-3.5 h-3.5" />
                    <span>Delivering to {pincodeResult.city}, {pincodeResult.state}</span>
                  </div>
                  <p className="text-[11px] text-neutral-500 font-light">
                    Estimated Time: <strong>{pincodeResult.days}</strong> • Direct dispatch from Sitapura, Jaipur looms.
                  </p>
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-neutral-600 font-light">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#8B1E24] shrink-0" />
                <span>100% Authentic Jaipur Weave</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#8B1E24] shrink-0" />
                <span>Free Express Shipping &gt; ₹799</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-[#8B1E24] shrink-0" />
                <span>Easy 7-Day Doorstep Exchange</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#8B1E24] shrink-0" />
                <span>Cash on Delivery (COD) Open</span>
              </div>
            </div>

            {/* Collapsible Accordions */}
            <div className="border-t border-neutral-200 divide-y divide-neutral-200 pt-2">
              {/* Highlights Accordion */}
              <div>
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'highlights' ? null : 'highlights')
                  }
                  className="w-full py-3.5 flex items-center justify-between text-left text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]"
                >
                  <span>Outfit Highlights & Specs</span>
                  {openAccordion === 'highlights' ? (
                    <ChevronUp className="w-4 h-4 text-neutral-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-500" />
                  )}
                </button>
                {openAccordion === 'highlights' && (
                  <div className="pb-4 text-xs text-neutral-600 font-light leading-relaxed space-y-2">
                    <p>{product.description}</p>
                    <ul className="list-disc list-inside space-y-1 pt-1 text-neutral-700">
                      <li><strong>Fabric:</strong> {product.fabric}</li>
                      <li><strong>Fit:</strong> {product.fit}</li>
                      <li><strong>Occasion:</strong> {product.occasion}</li>
                      {product.details.map((detail, idx) => (
                        <li key={idx}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Wash Care Accordion */}
              <div>
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'care' ? null : 'care')
                  }
                  className="w-full py-3.5 flex items-center justify-between text-left text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]"
                >
                  <span>Fabric & Wash Care</span>
                  {openAccordion === 'care' ? (
                    <ChevronUp className="w-4 h-4 text-neutral-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-500" />
                  )}
                </button>
                {openAccordion === 'care' && (
                  <div className="pb-4 text-xs text-neutral-600 font-light leading-relaxed space-y-1.5">
                    <p>• {product.care}</p>
                    <p>• Wash separately in cold water with gentle liquid detergent.</p>
                    <p>• Do not soak or bleach. Line dry in reverse shade to maintain vibrant Jaipur dyes.</p>
                    <p>• Warm iron on reverse side; iron embellishments on low heat.</p>
                  </div>
                )}
              </div>

              {/* Shipping & Returns Accordion */}
              <div>
                <button
                  onClick={() =>
                    setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')
                  }
                  className="w-full py-3.5 flex items-center justify-between text-left text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]"
                >
                  <span>Shipping & 7-Day Returns</span>
                  {openAccordion === 'shipping' ? (
                    <ChevronUp className="w-4 h-4 text-neutral-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-neutral-500" />
                  )}
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-4 text-xs text-neutral-600 font-light leading-relaxed space-y-1.5">
                    <p>• <strong>Dispatch:</strong> Dispatched within 24 hours directly from our Sitapura, Jaipur production facility.</p>
                    <p>• <strong>Free Shipping:</strong> On all prepaid and COD orders exceeding ₹799 across India.</p>
                    <p>• <strong>7-Day Returns & Size Exchange:</strong> Hassle-free reverse doorstep pickup available if size does not fit perfectly.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 3. RELATED PRODUCTS ("YOU MAY ALSO LIKE") */}
        {relatedProducts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-neutral-200">
            <div className="text-center mb-10">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B1E24] font-medium block mb-1.5">
                COMPLETE THE LOOK
              </span>
              <h2 className="font-serif text-2xl font-normal text-[#1A1A1A] tracking-wide">
                You May Also Like
              </h2>
              <div className="w-12 h-0.5 bg-[#8B1E24] mx-auto mt-2.5" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. STICKY MOBILE CONVERSION BAR */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-neutral-200 px-4 py-3 sm:hidden flex items-center justify-between gap-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
        <div className="min-w-0">
          <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light">
            Size: <strong className="text-neutral-900 font-medium">{selectedSize}</strong>
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-sm font-semibold text-[#1A1A1A]">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-neutral-400 line-through font-light">
              {formatPrice(product.originalPrice)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => toggleWishlist(product.id)}
            className="p-2.5 border border-neutral-200 bg-white text-neutral-700 active:bg-neutral-100"
            aria-label="Wishlist"
          >
            <Heart
              className={`w-4 h-4 ${
                wishlisted ? 'fill-[#8B1E24] text-[#8B1E24]' : 'text-neutral-700'
              }`}
            />
          </button>
          <button
            onClick={handleAddToCart}
            className="px-5 py-2.5 bg-[#8B1E24] active:bg-[#70161C] text-white text-xs uppercase tracking-wider font-semibold"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  );
}
