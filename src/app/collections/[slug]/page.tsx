'use client';

import React, { useState, useMemo, use, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { notFound, useSearchParams } from 'next/navigation';
import { PRODUCTS } from '@/data/mockData';
import { Product, ProductSize, CategorySlug } from '@/types';
import { ProductCard } from '@/components/ProductCard';
import { Filter, X, ChevronRight, SlidersHorizontal, RotateCcw, Check } from 'lucide-react';

const CATEGORY_MAP: Record<string, { title: string; desc: string }> = {
  all: {
    title: 'All Collections',
    desc: 'Explore our complete range of handcrafted Jaipur kurtas, suit sets, co-ords, and dresses.',
  },
  'kurtas-kurtis': {
    title: 'Kurtas & Kurtis',
    desc: 'Breezy straight, A-line and printed kurtis in 100% combed cotton, Sanganeri florals, and Liva rayon.',
  },
  'ethnic-sets': {
    title: 'Ethnic Sets with Dupatta',
    desc: '3-piece ensembles featuring Kurta, trousers, and matching dupatta in pure mulmul, Chanderi, and silk blend.',
  },
  'co-ord-sets': {
    title: 'Co-ord Sets',
    desc: 'Matching top and bottom coordinated sets tailored for modern desk-to-dinner sophistication.',
  },
  dresses: {
    title: 'Ethnic Fusion Dresses',
    desc: 'Tiered maxis, flared kaftans, and festive evening gowns crafted from Jaipur artisanal textiles.',
  },
};

const FABRIC_OPTIONS = ['Pure Cotton', 'Liva Rayon', 'Chanderi Silk', 'Silk Blend', 'Muslin'];
const SIZE_OPTIONS: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const OCCASION_OPTIONS = ['Festive Wear', 'Daily Wear', 'Work Wear', 'Small Gathering'];
const PRICE_RANGES = [
  { label: 'Under ₹999', min: 0, max: 999 },
  { label: '₹1,000 - ₹1,499', min: 1000, max: 1499 },
  { label: '₹1,500 - ₹1,999', min: 1500, max: 1999 },
  { label: '₹2,000 & Above', min: 2000, max: 99999 },
];

function CollectionPageContent({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const categoryMeta = CATEGORY_MAP[slug];

  if (!categoryMeta) {
    notFound();
  }

  // Filter states
  const [selectedCategory, setSelectedCategory] = useState<string>(slug);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<ProductSize[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync category & URL query params on initial load or slug change
  useEffect(() => {
    setSelectedCategory(slug);

    // Read URL query params
    const occasionParam = searchParams.get('occasion');
    if (occasionParam && OCCASION_OPTIONS.includes(occasionParam)) {
      setSelectedOccasions([occasionParam]);
    }

    const fabricParam = searchParams.get('fabric');
    if (fabricParam && FABRIC_OPTIONS.includes(fabricParam)) {
      setSelectedFabrics([fabricParam]);
    }

    const sizeParam = searchParams.get('size') as ProductSize | null;
    if (sizeParam && SIZE_OPTIONS.includes(sizeParam)) {
      setSelectedSizes([sizeParam]);
    }
  }, [slug, searchParams]);

  // Toggle filter helpers
  const toggleFabric = (fabric: string) => {
    setSelectedFabrics((prev) =>
      prev.includes(fabric) ? prev.filter((f) => f !== fabric) : [...prev, fabric]
    );
  };

  const toggleSize = (size: ProductSize) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleOccasion = (occ: string) => {
    setSelectedOccasions((prev) =>
      prev.includes(occ) ? prev.filter((o) => o !== occ) : [...prev, occ]
    );
  };

  const clearAllFilters = () => {
    setSelectedFabrics([]);
    setSelectedSizes([]);
    setSelectedOccasions([]);
    setSelectedPriceRange(null);
  };

  const hasActiveFilters =
    selectedFabrics.length > 0 ||
    selectedSizes.length > 0 ||
    selectedOccasions.length > 0 ||
    selectedPriceRange !== null;

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Fabric filter
      if (selectedFabrics.length > 0 && !selectedFabrics.includes(p.fabric)) {
        return false;
      }
      // Size filter: checks whether product offers this size
      if (selectedSizes.length > 0 && !selectedSizes.some((s) => p.sizes.includes(s))) {
        return false;
      }
      // Occasion filter
      if (selectedOccasions.length > 0 && !selectedOccasions.includes(p.occasion)) {
        return false;
      }
      // Price range filter: accurate numeric comparison with sale price
      if (selectedPriceRange !== null) {
        const range = PRICE_RANGES[selectedPriceRange];
        if (range && (p.price < range.min || p.price > range.max)) {
          return false;
        }
      }
      return true;
    });

    // Sort
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      // Featured / default
      list.sort((a, b) => b.discountPercent - a.discountPercent);
    }

    return list;
  }, [
    selectedCategory,
    selectedFabrics,
    selectedSizes,
    selectedOccasions,
    selectedPriceRange,
    sortBy,
  ]);

  return (
    <div className="bg-white min-h-screen">
      {/* 1. BREADCRUMBS & HERO HEADER */}
      <div className="border-b border-neutral-200 bg-[#F9F7F4] py-8 sm:py-10">
        <div className="max-w-[1380px] mx-auto px-4 md:px-8">
          {/* Breadcrumb Trail */}
          <nav className="flex items-center gap-1.5 text-xs text-neutral-500 font-light mb-3">
            <Link href="/" className="hover:text-[#8B1E24]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <Link href="/collections/all" className="hover:text-[#8B1E24]">
              Collections
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-900 font-normal">{categoryMeta.title}</span>
          </nav>

          <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#1A1A1A] tracking-wide mb-2">
            {categoryMeta.title}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light max-w-2xl leading-relaxed">
            {categoryMeta.desc}
          </p>
        </div>
      </div>

      {/* 2. MAIN LAYOUT: FILTERS SIDEBAR + 4-COLUMN PRODUCT GRID */}
      <div className="max-w-[1380px] mx-auto px-4 md:px-8 py-8 sm:py-12">
        {/* Top Controls Bar: Result Count + Mobile Filter Trigger + Sort dropdown */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-neutral-200">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3 py-1.5 border border-neutral-300 text-xs uppercase tracking-wider font-medium text-neutral-800"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters {hasActiveFilters && `(${selectedSizes.length + selectedFabrics.length + selectedOccasions.length + (selectedPriceRange !== null ? 1 : 0)})`}</span>
            </button>
            <span className="text-xs text-neutral-500 font-light">
              Showing <strong className="font-semibold text-neutral-900">{filteredProducts.length}</strong> styles
            </span>
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-xs text-neutral-500 font-light hidden sm:inline">
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs border border-neutral-300 bg-white px-3 py-1.5 text-neutral-800 focus:outline-none focus:border-[#8B1E24] rounded-none cursor-pointer"
            >
              <option value="featured">Featured Deals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Customer Rated</option>
            </select>
          </div>
        </div>

        {/* Active Filters Pill Bar (Instant feedback & removal) */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 flex-wrap mb-6 pb-4 border-b border-neutral-100">
            <span className="text-[11px] uppercase tracking-wider text-neutral-400 font-medium">
              Active Filters:
            </span>

            {/* Size Tags */}
            {selectedSizes.map((size) => (
              <button
                key={size}
                onClick={() => toggleSize(size)}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-[11px] font-mono border border-neutral-200"
              >
                <span>Size: {size}</span>
                <X className="w-3 h-3 text-neutral-500" />
              </button>
            ))}

            {/* Fabric Tags */}
            {selectedFabrics.map((fabric) => (
              <button
                key={fabric}
                onClick={() => toggleFabric(fabric)}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-[11px] border border-neutral-200"
              >
                <span>{fabric}</span>
                <X className="w-3 h-3 text-neutral-500" />
              </button>
            ))}

            {/* Occasion Tags */}
            {selectedOccasions.map((occ) => (
              <button
                key={occ}
                onClick={() => toggleOccasion(occ)}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-[11px] border border-neutral-200"
              >
                <span>{occ}</span>
                <X className="w-3 h-3 text-neutral-500" />
              </button>
            ))}

            {/* Price Tag */}
            {selectedPriceRange !== null && (
              <button
                onClick={() => setSelectedPriceRange(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-[11px] border border-neutral-200"
              >
                <span>{PRICE_RANGES[selectedPriceRange].label}</span>
                <X className="w-3 h-3 text-neutral-500" />
              </button>
            )}

            {/* Clear All Action Button */}
            <button
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 text-[11px] text-[#8B1E24] hover:underline font-semibold uppercase tracking-wider ml-2"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear All</span>
            </button>
          </div>
        )}

        <div className="flex gap-10 items-start">
          {/* DESKTOP SIDEBAR FILTERS (Left Column) */}
          <aside className="hidden lg:block w-60 shrink-0 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <span className="font-serif text-sm uppercase tracking-wider text-[#1A1A1A]">
                Filters
              </span>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-[11px] text-[#8B1E24] hover:underline flex items-center gap-1 font-medium"
                >
                  <RotateCcw className="w-3 h-3" />
                  Clear All
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] mb-3">
                Category
              </h4>
              <div className="space-y-1.5">
                {[
                  { label: 'All Styles', slug: 'all' },
                  { label: 'Kurtas & Kurtis', slug: 'kurtas-kurtis' },
                  { label: 'Ethnic Sets with Dupatta', slug: 'ethnic-sets' },
                  { label: 'Co-ord Sets', slug: 'co-ord-sets' },
                  { label: 'Dresses', slug: 'dresses' },
                ].map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/collections/${cat.slug}`}
                    className={`block text-xs py-1 transition-colors ${
                      selectedCategory === cat.slug
                        ? 'text-[#8B1E24] font-semibold'
                        : 'text-neutral-600 hover:text-neutral-900'
                    }`}
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Size Filter (Pill Grid with Visibly Highlighted Selections) */}
            <div className="pt-4 border-t border-neutral-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]">
                  Size
                </h4>
                {selectedSizes.length > 0 && (
                  <button
                    onClick={() => setSelectedSizes([])}
                    className="text-[10px] text-neutral-400 hover:text-[#8B1E24] uppercase"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {SIZE_OPTIONS.map((size) => {
                  const isSelected = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={`py-2 text-xs font-mono uppercase transition-all border ${
                        isSelected
                          ? 'border-[#8B1E24] bg-[#8B1E24] text-white font-semibold shadow-xs'
                          : 'border-neutral-200 text-neutral-800 hover:border-black bg-white'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range Filter (Accurate Numeric Matching) */}
            <div className="pt-4 border-t border-neutral-200">
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A]">
                  Price Range
                </h4>
                {selectedPriceRange !== null && (
                  <button
                    onClick={() => setSelectedPriceRange(null)}
                    className="text-[10px] text-neutral-400 hover:text-[#8B1E24] uppercase"
                  >
                    Reset
                  </button>
                )}
              </div>
              <div className="space-y-1.5">
                {PRICE_RANGES.map((range, idx) => {
                  const isSelected = selectedPriceRange === idx;
                  return (
                    <button
                      key={range.label}
                      type="button"
                      onClick={() => setSelectedPriceRange(isSelected ? null : idx)}
                      className={`w-full py-1.5 px-3 text-xs flex items-center justify-between border transition-all text-left ${
                        isSelected
                          ? 'border-[#8B1E24] bg-[#8B1E24]/5 text-[#8B1E24] font-semibold'
                          : 'border-neutral-200 text-neutral-700 hover:border-neutral-900 bg-white'
                      }`}
                    >
                      <span>{range.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#8B1E24]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fabric Filter */}
            <div className="pt-4 border-t border-neutral-200">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] mb-3">
                Fabric
              </h4>
              <div className="space-y-2">
                {FABRIC_OPTIONS.map((fabric) => (
                  <label
                    key={fabric}
                    className="flex items-center gap-2 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedFabrics.includes(fabric)}
                      onChange={() => toggleFabric(fabric)}
                      className="rounded-none border-neutral-300 text-[#8B1E24] focus:ring-0"
                    />
                    <span>{fabric}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Occasion Filter */}
            <div className="pt-4 border-t border-neutral-200">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] mb-3">
                Occasion
              </h4>
              <div className="space-y-2">
                {OCCASION_OPTIONS.map((occ) => (
                  <label
                    key={occ}
                    className="flex items-center gap-2 text-xs text-neutral-600 hover:text-neutral-900 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedOccasions.includes(occ)}
                      onChange={() => toggleOccasion(occ)}
                      className="rounded-none border-neutral-300 text-[#8B1E24] focus:ring-0"
                    />
                    <span>{occ}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* MAIN PRODUCT GRID (4 COLUMNS) */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center border border-neutral-200 bg-[#FAF7F2] p-8">
                <h3 className="font-serif text-xl text-neutral-800 mb-2">
                  No Styles Found
                </h3>
                <p className="text-xs text-neutral-500 font-light max-w-sm mx-auto mb-6">
                  We couldn&apos;t find any outfits matching your selected filters. Try resetting your filters to explore our complete collection.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-2.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-wider font-medium hover:bg-[#8B1E24] transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE FILTER DRAWER */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-black/40"
          />
          <div className="relative w-4/5 max-w-sm bg-white h-full border-l border-neutral-200 flex flex-col z-10 overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200 mb-4">
              <span className="font-serif text-base uppercase tracking-wider text-[#1A1A1A]">
                Filters
              </span>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-neutral-500 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Categories */}
            <div className="mb-6">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] mb-3">
                Category
              </h4>
              <div className="space-y-2">
                {[
                  { label: 'All Styles', slug: 'all' },
                  { label: 'Kurtas & Kurtis', slug: 'kurtas-kurtis' },
                  { label: 'Ethnic Sets with Dupatta', slug: 'ethnic-sets' },
                  { label: 'Co-ord Sets', slug: 'co-ord-sets' },
                  { label: 'Dresses', slug: 'dresses' },
                ].map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/collections/${cat.slug}`}
                    onClick={() => setMobileFilterOpen(false)}
                    className={`block text-xs py-1 ${
                      selectedCategory === cat.slug
                        ? 'text-[#8B1E24] font-semibold'
                        : 'text-neutral-600'
                    }`}
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile Sizes */}
            <div className="mb-6 pt-4 border-t border-neutral-200">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] mb-3">
                Size
              </h4>
              <div className="grid grid-cols-3 gap-1.5">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    onClick={() => toggleSize(size)}
                    className={`py-2 text-xs font-mono uppercase border ${
                      selectedSizes.includes(size)
                        ? 'border-[#8B1E24] bg-[#8B1E24] text-white font-semibold'
                        : 'border-neutral-200 text-neutral-700'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Price Ranges */}
            <div className="mb-6 pt-4 border-t border-neutral-200">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1A1A1A] mb-3">
                Price Range
              </h4>
              <div className="space-y-1.5">
                {PRICE_RANGES.map((range, idx) => {
                  const isSelected = selectedPriceRange === idx;
                  return (
                    <button
                      key={range.label}
                      type="button"
                      onClick={() => setSelectedPriceRange(isSelected ? null : idx)}
                      className={`w-full py-1.5 px-3 text-xs flex items-center justify-between border text-left ${
                        isSelected
                          ? 'border-[#8B1E24] bg-[#8B1E24]/5 text-[#8B1E24] font-semibold'
                          : 'border-neutral-200 text-neutral-700'
                      }`}
                    >
                      <span>{range.label}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#8B1E24]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-auto pt-6 border-t border-neutral-200 flex gap-3">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-2.5 border border-neutral-300 text-xs uppercase tracking-wider text-neutral-700"
              >
                Clear All
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-[#8B1E24] text-white text-xs uppercase tracking-wider font-medium"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <CollectionPageContent slug={resolvedParams.slug} />
    </Suspense>
  );
}
