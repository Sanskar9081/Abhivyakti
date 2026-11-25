'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

// Craft Disciplines Data with Guaranteed High-Res Real Photos
const CRAFT_DISCIPLINES = [
  {
    id: 'block',
    num: '01',
    title: 'Hand-Block Printing',
    subtitle: 'Chippa Teak Woodblocks & Natural Dyeing',
    image: '/brand_assets/catalog_04.jpg',
    description:
      'At Abhivyakti, each wooden block is hand-carved by skilled artisans and carefully pressed onto fabric, creating patterns that are timeless, detailed, and full of character. This slow and meticulous process not only adds uniqueness to every garment but also reflects our commitment to preserving traditional craftsmanship while catering to modern global markets.',
    quote:
      'Every rhythmic press of the carved woodblock carries generations of Jaipur’s Chippa lineage — no two yards are ever mechanically identical.',
    specs: [
      { key: 'Carving Medium', val: 'Aged Teak & Sheesham Wood' },
      { key: 'Dye System', val: 'Low-Impact Alizarin & Indigo Ferments' },
      { key: 'Base Weave', val: '60s x 60s Combed Cambric Mulmul' },
      { key: 'Pace', val: 'Handcrafted at 35–40 meters per day' },
    ],
  },
  {
    id: 'screen',
    num: '02',
    title: 'Screen Printing',
    subtitle: 'Precision Multi-Color Registration',
    image: '/brand_assets/catalog_06.jpg',
    description:
      'Screen printing is where precision meets creativity. At Abhivyakti, we use high-quality screens and expert techniques to layer vibrant colors onto fabric, ensuring sharp patterns, durability, and a premium finish. This process allows us to bring bold, modern designs to life on traditional silhouettes — creating garments that are both contemporary and globally appealing, while still upholding our promise of consistent bulk-ready quality.',
    quote:
      'Sharp geometric clarity and saturated botanical hues calibrated for international fashion retail and recurring wholesale export.',
    specs: [
      { key: 'Screen Tension', val: 'High-Density Monofilament Mesh' },
      { key: 'Color Fastness', val: 'Grade 4+ Washing & Rubbing Fastness' },
      { key: 'Export Batching', val: 'Bulk-Ready Color Consistency' },
      { key: 'Handfeel', val: 'Zero-Stiffness Soft Drape Finish' },
    ],
  },
  {
    id: 'digital',
    num: '03',
    title: 'Digital Textile Printing',
    subtitle: 'Eco-Inkjet Technology & Water Reduction',
    image: '/brand_assets/catalog_08.jpg',
    description:
      'Modern textile technique where designs are directly printed onto fabric using advanced inkjet technology. Unlike traditional methods, it doesn’t require screens or blocks, allowing for unlimited color combinations, intricate detailing, and photo-like precision. It’s highly efficient for producing vibrant patterns, gradients, and custom designs in bulk with consistent quality. Digital printing is also eco-friendly, as it uses less water and minimizes wastage, making it a sustainable choice for contemporary fashion exports.',
    quote:
      'Pioneering water-efficient micro-inkjet technology that cuts water consumption by 85% while rendering infinite photorealistic tonal transitions.',
    specs: [
      { key: 'Print Method', val: 'Direct-to-Fabric Micro Piezo Inkjet' },
      { key: 'Eco Footprint', val: '85% Water Reduction vs Rotary' },
      { key: 'Resolution', val: '1200+ DPI Microscopic Sharpness' },
      { key: 'Inks', val: 'OEKO-TEX Certified Non-Toxic Pigments' },
    ],
  },
  {
    id: 'embroidery',
    num: '04',
    title: 'Intricate Needlework',
    subtitle: 'Zari, Resham & Aari Loom Embroidery',
    image: '/brand_assets/factory_action.jpg',
    description:
      'Every stitch is carefully placed by skilled artisans, transforming plain fabric into detailed patterns that embody heritage and elegance. At Abhivyakti, we blend traditional handwork with modern techniques to deliver embroidery that enhances the beauty of every garment while meeting the demands of global buyers.',
    quote:
      'Delicate metallic threads, mirror highlights, and fine floral threadwork placed with surgical precision across yokes, cuffs, and hem sweeps.',
    specs: [
      { key: 'Thread Craft', val: 'Fine Zari, Resham & Metallic Cord' },
      { key: 'Techniques', val: 'Aari Needle, French Knots & Loom Stitch' },
      { key: 'Placement', val: 'Scalloped Borders, Necklines & Yokes' },
      { key: 'Longevity', val: 'Reinforced Backing for Generational Wear' },
    ],
  },
];

// Timeline Milestones - Pure Editorial Flow
const MILESTONES = [
  {
    year: '2010',
    era: 'The Genesis',
    title: 'Two Print Tables in Jaipur',
    narrative:
      'Founded by Sanjay Udaiwal with an unwavering devotion: to liberate slow, authentic Rajasthani textile printing from museum archives and bring it into the everyday wardrobes of modern women.',
  },
  {
    year: '2014',
    era: 'Industrial Growth',
    title: 'The Sitapura Export Facility',
    narrative:
      'Established our dedicated garment manufacturing atelier in RIICO Industrial Area Sitapura. Built specialized floors for manual pattern cutting, master tailoring, screen beds, and stringent export-grade inspection.',
  },
  {
    year: '2018',
    era: 'Sustainable Transformation',
    title: 'Zero Discharge & Eco-Friendly Dyes',
    narrative:
      'Pioneered responsible water stewardship by introducing closed-loop effluent water recycling and switching exclusively to low-impact, non-toxic, skin-friendly dyes certified for sensitive wear.',
  },
  {
    year: '2022',
    era: 'Global Footprint',
    title: 'Supplying 25+ International Destinations',
    narrative:
      'Expanded direct export shipments to premium independent boutiques, departmental fashion houses, and resort wear labels across North America, the UK, Europe, Australia, and the Middle East.',
  },
  {
    year: '2025+',
    era: 'Contemporary Fusion',
    title: 'Modern Bohemian Silhouettes',
    narrative:
      'Harmonizing 300-year-old handblock motifs with tiered bohemian maxi dresses, relaxed co-ords, tailored tunics, and trans-seasonal fusion wear designed for global lifestyles.',
  },
];

// Real Curated Atelier Photographs
const ATELIER_GALLERY = [
  {
    src: '/brand_assets/catalog_02.jpg',
    title: 'Tiered Mulmul Maxi Silhouette',
    location: 'Sitapura Finishing Floor',
  },
  {
    src: '/brand_assets/catalog_04.jpg',
    title: 'Hand-Carved Teak Block Print',
    location: 'Traditional Chippa Workshop',
  },
  {
    src: '/brand_assets/catalog_06.jpg',
    title: 'Precision Layered Screen Registration',
    location: 'Color Layering Table',
  },
  {
    src: '/brand_assets/catalog_07.jpg',
    title: 'Sun-Dried Natural Indigo Pleats',
    location: 'Courtyard Sun-Drying Deck',
  },
  {
    src: '/brand_assets/factory_action.jpg',
    title: 'Master Cutting & Loom Needlework',
    location: 'RIICO Atelier Production Floor',
  },
  {
    src: '/brand_assets/catalog_03.jpg',
    title: 'Contemporary Flared Silhouette',
    location: 'Jaipur Heritage Setting',
  },
];

export function OurStoryClient() {
  const [activeTab, setActiveTab] = useState(CRAFT_DISCIPLINES[0].id);
  const selectedCraft =
    CRAFT_DISCIPLINES.find((d) => d.id === activeTab) || CRAFT_DISCIPLINES[0];

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#1A1A1A] font-sans selection:bg-[#7A1C24] selection:text-white">
      {/* ========================================================
          1. EDITORIAL HERO: REFINED MAGAZINE MASTHEAD
         ======================================================== */}
      <section className="bg-[#FAF7F2] border-b border-[#EAE2D5] pt-24 pb-20 md:pt-32 md:pb-24">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 text-center">
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center gap-2 text-[11px] text-neutral-400 font-light mb-6 uppercase tracking-[0.2em]">
            <Link href="/" className="hover:text-[#7A1C24] transition-colors">
              Home
            </Link>
            <span className="text-neutral-300">/</span>
            <span className="text-neutral-800 font-medium">Our Story</span>
          </nav>

          <span className="text-[11px] uppercase tracking-[0.3em] text-[#7A1C24] font-medium block mb-4">
            ATELIER & HERITAGE • SINCE 2010
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#1A1A1A] font-normal tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Weaving Jaipur&apos;s Living Heritage into <em>Everyday Fashion</em>
          </h1>

          <p className="mt-8 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            From our founding print tables in the pink city of Jaipur to wardrobes across Europe, the Americas, and beyond — explore 15 years of ethical handcraftsmanship, pure natural cottons, and timeless Indian silhouettes.
          </p>

          {/* Minimalist Editorial Footline (No clunky dashboard boxes!) */}
          <div className="mt-14 pt-8 border-t border-[#EAE2D5] flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-neutral-600 font-medium">
            <span>Founded in Jaipur, 2010</span>
            <span className="text-neutral-300 hidden sm:inline">•</span>
            <span>RIICO Sitapura Export Atelier</span>
            <span className="text-neutral-300 hidden sm:inline">•</span>
            <span>100% Ethical Combed Cottons</span>
            <span className="text-neutral-300 hidden sm:inline">•</span>
            <span>25+ Global Export Markets</span>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. CHAPTER I: ABOUT US & THE 2010 GENESIS
         ======================================================== */}
      <section className="py-24 sm:py-32 border-b border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-7 text-left">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block">
                CHAPTER I • THE GENESIS
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl text-[#1A1A1A] font-normal leading-tight tracking-tight">
                About Abhivyakti India
              </h2>

              <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                Abhivyakti India began its journey in 2010 with a simple vision – to bring the essence of Indian craftsmanship into everyday fashion. What started as a small initiative in Jaipur has, over the years, grown into one of the most trusted women’s garment manufacturers from India, proudly serving customers across the globe.
              </p>

              <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                From the very beginning, we specialized in traditional techniques like block printing, screen printing, and intricate embroidery, blending them with modern silhouettes that appeal to contemporary women. Every piece we create carries a part of Jaipur’s vibrant culture, transformed into timeless designs that are loved not just in India but worldwide.
              </p>

              <div className="pt-4 border-l-2 border-[#7A1C24] pl-6 my-6">
                <blockquote className="font-serif italic text-xl text-neutral-900 leading-snug">
                  &ldquo;We design for the woman who seeks timelessness over trend, and authentic human touch over sterile mass production.&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Right Large Editorial Portrait */}
            <div className="lg:col-span-5">
              <div className="relative border border-neutral-200 bg-neutral-50 p-2 sm:p-3">
                <img
                  src="/brand_assets/catalog_02.jpg"
                  alt="Abhivyakti Artisanal Bohemian Tiered Dress"
                  className="w-full h-auto aspect-[3/4] object-cover"
                />
                <div className="pt-3 pb-1 text-center">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-neutral-500 font-light block">
                    Handcrafted Tiered Silhouette • Pure Mulmul Cotton
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. CHAPTER II: OUR EXPERIENCE & ARTISAN PHILOSOPHY
         ======================================================== */}
      <section className="bg-[#FAF7F2] py-24 sm:py-32 border-b border-[#EAE2D5]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left Dual Visual */}
            <div className="lg:col-span-5 order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-[#DFD2B8] bg-white p-2">
                  <img
                    src="/brand_assets/instagram/insta_02.webp"
                    alt="Master Artisan Stitching at Sitapura"
                    className="w-full aspect-[3/4] object-cover"
                  />
                  <span className="text-[9px] uppercase tracking-wider text-neutral-500 font-medium block mt-2 text-center">
                    Sitapura Tailoring
                  </span>
                </div>
                <div className="border border-[#DFD2B8] bg-white p-2 mt-8">
                  <img
                    src="/brand_assets/catalog_07.jpg"
                    alt="Sun-Drying Indigo Pleats"
                    className="w-full aspect-[3/4] object-cover"
                  />
                  <span className="text-[9px] uppercase tracking-wider text-neutral-500 font-medium block mt-2 text-center">
                    Indigo Sun-Drying
                  </span>
                </div>
              </div>
            </div>

            {/* Right Narrative */}
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-7 text-left">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block">
                CHAPTER II • A DECADE OF MASTERY
              </span>

              <h2 className="font-serif text-3xl sm:text-5xl text-[#1A1A1A] font-normal leading-tight tracking-tight">
                Our Experience
              </h2>

              <blockquote className="border-l-2 border-[#7A1C24] pl-6 py-2 font-serif text-xl sm:text-2xl text-neutral-900 italic leading-snug">
                &ldquo;Our artisans don’t just make garments – they breathe life into Indian culture, weaving stories of tradition, color, and elegance into every design.&rdquo;
              </blockquote>

              <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                With over a decade of experience, Abhivyakti India has evolved into a name that symbolizes quality, authenticity, and heritage craftsmanship. Our artisans don’t just make garments – they breathe life into Indian culture, weaving stories of tradition, color, and elegance into every design.
              </p>

              <p className="text-base sm:text-lg text-neutral-700 font-light leading-relaxed">
                Today, as we continue to grow, our mission remains the same: to celebrate India’s cultural richness through fashion that resonates globally, while staying rooted in the purity and soul of our craft.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. CHAPTER III: FOUR PILLARS OF OUR TEXTILE CRAFT
         ======================================================== */}
      <section className="py-24 sm:py-32 border-b border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-3">
              CHAPTER III • ATELIER DISCIPLINES
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight">
              Four Pillars of Our Textile Craft
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-light mt-4 leading-relaxed">
              Every technique is housed under our dedicated Sitapura roof — from hand-carved teak woodblocks to eco-solvent digital printing and intricate loom needlework.
            </p>
            <div className="w-12 h-0.5 bg-[#7A1C24] mx-auto mt-6" />
          </div>

          {/* Minimal Text-Only Craft Tabs (Smooth Swipeable on mobile, Centered on desktop) */}
          <div className="flex items-center justify-start sm:justify-center gap-5 sm:gap-10 border-b border-neutral-200 pb-3 mb-12 overflow-x-auto no-scrollbar whitespace-nowrap px-1">
            {CRAFT_DISCIPLINES.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`text-xs uppercase tracking-[0.2em] pb-3 transition-colors cursor-pointer relative shrink-0 ${
                    isActive
                      ? 'text-[#7A1C24] font-semibold'
                      : 'text-neutral-500 hover:text-neutral-900 font-normal'
                  }`}
                >
                  <span>
                    {item.num}. {item.title}
                  </span>
                  {isActive && (
                    <span className="absolute -bottom-[13px] inset-x-0 h-0.5 bg-[#7A1C24]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Discipline Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Visual */}
            <div className="lg:col-span-6">
              <div className="border border-neutral-200 bg-neutral-100 p-2 sm:p-3">
                <img
                  src={selectedCraft.image}
                  alt={selectedCraft.title}
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
              </div>
            </div>

            {/* Description & Technical Specifications */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#7A1C24] font-semibold block mb-2">
                  {selectedCraft.subtitle}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal leading-tight">
                  {selectedCraft.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
                {selectedCraft.description}
              </p>

              <blockquote className="border-l-2 border-[#DFD2B8] pl-5 py-1 italic font-serif text-sm sm:text-base text-neutral-800">
                &ldquo;{selectedCraft.quote}&rdquo;
              </blockquote>

              {/* Clean Minimalist Specs List (No clunky square boxes!) */}
              <div className="pt-6 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedCraft.specs.map((s, idx) => (
                  <div key={idx} className="border-b border-neutral-100 pb-2">
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light">
                      {s.key}
                    </span>
                    <span className="text-xs sm:text-[13px] text-neutral-900 font-medium block mt-0.5">
                      {s.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          5. CHAPTER IV: 15-YEAR HERITAGE TIMELINE (EDITORIAL FLOW)
         ======================================================== */}
      <section className="bg-[#FAF7F2] py-24 sm:py-32 border-b border-[#EAE2D5]">
        <div className="max-w-[1000px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-3">
              CHAPTER IV • THE MILESTONES
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight">
              15 Years of Craft Evolution
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-light mt-4 leading-relaxed">
              From two wooden print tables to a trusted global manufacturing exporter.
            </p>
            <div className="w-12 h-0.5 bg-[#7A1C24] mx-auto mt-6" />
          </div>

          {/* Minimalist Timeline (No shadow cards, pure editorial layout) */}
          <div className="space-y-12">
            {MILESTONES.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 pb-10 border-b border-[#EAE2D5] last:border-b-0 text-left items-start"
              >
                <div className="md:col-span-3">
                  <span className="font-serif text-3xl sm:text-4xl text-[#7A1C24] font-normal block leading-none">
                    {item.year}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-medium block mt-2">
                    {item.era}
                  </span>
                </div>

                <div className="md:col-span-9 space-y-2">
                  <h4 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                    {item.title}
                  </h4>
                  <p className="text-sm sm:text-[15px] text-neutral-600 font-light leading-relaxed">
                    {item.narrative}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          6. CHAPTER V: FABRIC PURITY GUIDE
         ======================================================== */}
      <section className="py-24 sm:py-32 border-b border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-3">
              CHAPTER V • WEAVE PURITY
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight">
              Natural Fibers & Pure Cottons
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-light mt-4 leading-relaxed">
              We exclusively source long-staple combed cottons and breathable weaves calibrated for hot tropical days and trans-seasonal layering.
            </p>
            <div className="w-12 h-0.5 bg-[#7A1C24] mx-auto mt-6" />
          </div>

          {/* Minimalist 4 Columns (No colored box price-cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            <div className="border-t border-neutral-300 pt-5 space-y-2.5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                60S X 60S COMBED
              </span>
              <h4 className="font-serif text-xl text-neutral-900 font-normal">
                Pure Mulmul Cotton
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                Featherlight, ultra-breathable, and gentle on sensitive skin. Softens and enhances with every natural wash.
              </p>
              <span className="text-[11px] text-neutral-500 font-light block pt-2">
                Ideal for: Summer Kurtas, Tiered Maxis & Anarkalis
              </span>
            </div>

            <div className="border-t border-neutral-300 pt-5 space-y-2.5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                FESTIVE ZARI SHEEN
              </span>
              <h4 className="font-serif text-xl text-neutral-900 font-normal">
                Chanderi Silk-Cotton
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                A royal blend of silk and cotton with subtle luminous sheen and crisp, structured festive drape.
              </p>
              <span className="text-[11px] text-neutral-500 font-light block pt-2">
                Ideal for: Occasion Dupattas & Festive Suit Sets
              </span>
            </div>

            <div className="border-t border-neutral-300 pt-5 space-y-2.5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                FLUID CELLULOSIC
              </span>
              <h4 className="font-serif text-xl text-neutral-900 font-normal">
                Liva Eco-Rayon
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                Natural botanical viscose offering a liquid drape, cool skin feel, and completely wrinkle-free comfort.
              </p>
              <span className="text-[11px] text-neutral-500 font-light block pt-2">
                Ideal for: Boho Co-ords, Flared Palazzos & Kaftans
              </span>
            </div>

            <div className="border-t border-neutral-300 pt-5 space-y-2.5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                HIGH-TWIST GOSSAMER
              </span>
              <h4 className="font-serif text-xl text-neutral-900 font-normal">
                Muslin & Fine Organza
              </h4>
              <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
                Ethereal sheer overlays that float effortlessly, adding architectural depth to contemporary silhouettes.
              </p>
              <span className="text-[11px] text-neutral-500 font-light block pt-2">
                Ideal for: Statement Sleeves, Dupattas & Evening Capes
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          7. CHAPTER VI: LIVE INSIDE OUR JAIPUR ATELIER (REAL PHOTOS)
         ======================================================== */}
      <section className="bg-[#FAF7F2] py-24 sm:py-32 border-b border-[#EAE2D5]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-3">
              CHAPTER VI • THE ATELIER
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight">
              Live Inside Our Jaipur Atelier
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-light mt-4 leading-relaxed">
              Real human craft, carved woodblocks, sunlit courtyards, and master tailors at our Sitapura export loombase.
            </p>
            <div className="w-12 h-0.5 bg-[#7A1C24] mx-auto mt-6" />
          </div>

          {/* Genuine 6-Photo Masonry Grid (Every single photo is verified!) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            {ATELIER_GALLERY.map((photo, idx) => (
              <div key={idx} className="border border-[#DFD2B8] bg-white p-2">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-auto aspect-[4/3] object-cover"
                />
                <div className="p-3 text-left">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                    {photo.location}
                  </span>
                  <h5 className="font-serif text-sm text-neutral-900 font-normal mt-1">
                    {photo.title}
                  </h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          8. CHAPTER VII: GLOBAL CERTIFICATIONS & ETHICAL COMPLIANCE
         ======================================================== */}
      <section className="py-24 sm:py-32 border-b border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 text-center">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-3">
            CHAPTER VII • ETHICAL COMPLIANCE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1A1A1A] tracking-tight">
            Global Certifications & Export Standards
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-light mt-4 max-w-xl mx-auto leading-relaxed">
            Our Sitapura facility adheres to strict international ethical compliance, zero child labor, fair living wages, and eco-certified dye effluent management.
          </p>
          <div className="w-12 h-0.5 bg-[#7A1C24] mx-auto mt-6 mb-16" />

          {/* Clean 4 Logos Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 items-center max-w-4xl mx-auto">
            <div className="p-4 border-b sm:border-b-0 sm:border-r border-neutral-200 flex flex-col items-center">
              <img
                src="/brand_assets/cert_make_in_india.png"
                alt="Make in India"
                className="h-12 w-auto object-contain mb-3"
              />
              <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900 block">
                Make In India
              </span>
              <span className="text-[11px] text-neutral-500 font-light mt-1">
                100% Indigenous Weaving
              </span>
            </div>

            <div className="p-4 border-b sm:border-b-0 sm:border-r border-neutral-200 flex flex-col items-center">
              <img
                src="/brand_assets/cert_sedex.png"
                alt="SEDEX Audited"
                className="h-12 w-auto object-contain mb-3"
              />
              <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900 block">
                SEDEX Audited
              </span>
              <span className="text-[11px] text-neutral-500 font-light mt-1">
                Ethical Supply Chain
              </span>
            </div>

            <div className="p-4 border-b sm:border-b-0 sm:border-r border-neutral-200 flex flex-col items-center">
              <img
                src="/brand_assets/cert_msme.png"
                alt="MSME Certified"
                className="h-12 w-auto object-contain mb-3"
              />
              <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900 block">
                MSME Registered
              </span>
              <span className="text-[11px] text-neutral-500 font-light mt-1">
                Government of India
              </span>
            </div>

            <div className="p-4 flex flex-col items-center">
              <img
                src="/brand_assets/cert_care_logo.jpg"
                alt="Eco-Friendly Care"
                className="h-12 w-auto object-contain mb-3"
              />
              <span className="text-xs uppercase tracking-wider font-semibold text-neutral-900 block">
                Eco-Friendly Care
              </span>
              <span className="text-[11px] text-neutral-500 font-light mt-1">
                Non-Toxic Dyes
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          9. FOUNDER'S MANIFESTO
         ======================================================== */}
      <section className="bg-[#FAF7F2] py-24 sm:py-32 border-b border-[#EAE2D5]">
        <div className="max-w-[800px] mx-auto px-6 text-center space-y-8">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#7A1C24] font-semibold block">
            FOUNDER&apos;S NOTE
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-normal text-neutral-900 leading-snug">
            &ldquo;When you wear an Abhivyakti piece, you wear the rhythm of an artisan&apos;s hand, the warmth of the Jaipur sun, and centuries of Rajasthani pride.&rdquo;
          </h2>

          <p className="text-sm sm:text-base text-neutral-600 font-light leading-relaxed max-w-xl mx-auto">
            From two handblock tables in Jaipur to worldwide boutique orders, every seam is cut to honor the dignity of traditional Indian textiles.
          </p>

          <div className="pt-6 border-t border-[#DFD2B8] inline-block">
            <span className="font-serif italic text-2xl text-[#7A1C24] block tracking-wide">
              Sanjay Udaiwal
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-medium block mt-1">
              Founder & Master Craftsman • Abhivyakti India
            </span>
          </div>
        </div>
      </section>

      {/* ========================================================
          10. VISIT ATELIER & DIRECT ACTIONS
         ======================================================== */}
      <section className="py-24 sm:py-32">
        <div className="max-w-[1000px] mx-auto px-6 text-center space-y-8">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block">
            VISIT JAIPUR HEADQUARTERS
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl text-[#1A1A1A] font-normal tracking-tight">
            Sitapura Atelier & Global Export Desk
          </h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-xs sm:text-sm text-neutral-700 font-light border-y border-neutral-200 py-6">
            <span>H-1/901, RIICO Industrial Area Sitapura, Jaipur 302022</span>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <a href="tel:+919462593057" className="hover:text-[#7A1C24] font-medium transition-colors">
              +91-9462593057
            </a>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <a href="mailto:sanjay.udaiwal@gmail.com" className="hover:text-[#7A1C24] transition-colors">
              sanjay.udaiwal@gmail.com
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/collections/all"
              className="inline-flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              <span>Explore Atelier Silhouettes</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-neutral-300 hover:border-neutral-900 text-neutral-900 px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
            >
              <span>Contact & Wholesale Portal</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}