'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import { ArrowRight, MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';

const MARQUEE_ITEMS = [
  'HAND-BLOCK PRINTED IN JAIPUR',
  'BREATHABLE NATURALS',
  'DIRECT FROM SITAPURA ATELIER',
  'PAN-INDIA EXPRESS SHIPPING',
  'ETHICAL & HANDCRAFTED',
  'GLOBAL EXPORTS',
];

export const Footer: React.FC = () => {
  const { openSizeChart, showToast } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address', 'info');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed! Use code PADHARO for 10% off your order.', 'success');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full font-sans select-none">
      {/* ========================================================
          1. CONTINUOUS CRAFT MARQUEE TICKER (Replaces the 4 icon boxes)
         ======================================================== */}
      <div className="w-full bg-[#5B171D] text-[#F5EFE6] py-3 overflow-hidden border-y border-[#4A1217]">
        <div className="flex overflow-hidden">
          <motion.div
            className="flex shrink-0 items-center gap-8 whitespace-nowrap text-[11px] uppercase tracking-[0.22em] font-medium"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 32, ease: 'linear', repeat: Infinity }}
          >
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
              (item, idx) => (
                <span key={idx} className="flex items-center gap-8">
                  <span>{item}</span>
                  <span className="opacity-50 text-[9px]">•</span>
                </span>
              )
            )}
          </motion.div>
        </div>
      </div>

      {/* ========================================================
          2. JAIPUR HERITAGE & BLOCK-PRINT STORY BANNER
         ======================================================== */}
      <section id="heritage" className="bg-[#EFE5D1] border-b border-[#DFD2B8] relative overflow-hidden scroll-mt-20">
        {/* Subtle Line-Art Botanical Floral Motifs */}
        <svg
          className="w-56 h-56 text-[#5B171D] opacity-15 pointer-events-none absolute -left-12 top-1/2 -translate-y-1/2"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            d="M100 180 C80 130 30 110 20 60 C50 70 70 90 100 130 C130 90 150 70 180 60 C170 110 120 130 100 180 Z"
            strokeWidth="1.5"
          />
          <path d="M100 180 L100 20" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="100" cy="20" r="5" strokeWidth="1.5" />
          <circle cx="20" cy="60" r="3.5" strokeWidth="1.2" />
          <circle cx="180" cy="60" r="3.5" strokeWidth="1.2" />
          <path d="M60 110 C40 95 35 75 45 65 C60 75 75 90 85 105" strokeWidth="1" />
          <path d="M140 110 C160 95 165 75 155 65 C140 75 125 90 115 105" strokeWidth="1" />
        </svg>

        <svg
          className="w-56 h-56 text-[#5B171D] opacity-15 pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 rotate-180"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            d="M100 180 C80 130 30 110 20 60 C50 70 70 90 100 130 C130 90 150 70 180 60 C170 110 120 130 100 180 Z"
            strokeWidth="1.5"
          />
          <path d="M100 180 L100 20" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="100" cy="20" r="5" strokeWidth="1.5" />
          <circle cx="20" cy="60" r="3.5" strokeWidth="1.2" />
          <circle cx="180" cy="60" r="3.5" strokeWidth="1.2" />
        </svg>

        <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Column: Heading & Narrative */}
          <div className="md:col-span-7">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#5B171D] font-semibold block mb-2">
              HERITAGE OF SITAPURA
            </span>
            <h3 className="font-serif text-2xl md:text-4xl text-[#1E1A17] tracking-tight leading-tight">
              Crafted in Jaipur, Loved Worldwide
            </h3>
            <p className="mt-3 text-sm md:text-[15px] text-[#4A433C] leading-relaxed max-w-xl">
              From the busy looms of Sitapura to your wardrobe, our artisans weave timeless
              Indian traditions with contemporary designs. Explore our 15-year heritage of
              ethical crafting.
            </p>
          </div>

          {/* Right Column: Tilted Polaroid Photo Cards */}
          <div className="md:col-span-5 flex items-center justify-center md:justify-end gap-3 sm:gap-4 relative pt-2">
            {/* Dark Maroon Textile Swatch Accent Behind Cards */}
            <div className="absolute w-36 h-36 bg-[#5B171D] opacity-20 -rotate-6 rounded-none pointer-events-none right-4 top-2" />

            {/* Polaroid Card 1: Sitapura Artisan at Work */}
            <div className="relative bg-white p-2 pb-3 border border-neutral-200 shadow-sm -rotate-3 hover:rotate-0 transition-transform duration-300 w-36 sm:w-44 shrink-0 z-10">
              <div className="aspect-[4/3] w-full relative bg-neutral-100 overflow-hidden">
                <Image
                  src="/brand_assets/instagram/insta_04.webp"
                  alt="Sitapura Atelier Artisan"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-700 mt-1.5 font-medium font-sans">
                Sitapura Atelier Artisan
              </p>
            </div>

            {/* Polaroid Card 2: Precision Multi-Head Embroidery */}
            <div className="relative bg-white p-2 pb-3 border border-neutral-200 shadow-sm rotate-3 hover:rotate-0 transition-transform duration-300 w-36 sm:w-44 shrink-0 z-10 -ml-3 sm:-ml-2">
              <div className="aspect-[4/3] w-full relative bg-neutral-100 overflow-hidden">
                <Image
                  src="/brand_assets/factory_action.jpg"
                  alt="Precision Loom & Embroidery"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <p className="text-[11px] text-center text-neutral-700 mt-1.5 font-medium font-sans">
                Precision Loom & Craft
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2.5 CERTIFICATIONS & SUSTAINABLE MANUFACTURING STRIP
         ======================================================== */}
      <div className="bg-white border-b border-neutral-200 py-6">
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#5B171D] font-semibold block">
              GLOBAL EXPORT STANDARDS
            </span>
            <p className="text-xs text-neutral-600 font-light mt-0.5">
              Certified ethical manufacturing, MSME registered, and eco-friendly sustainable practices.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-4 sm:gap-10 w-full md:w-auto">
            <div className="flex items-center gap-2.5">
              <div className="relative w-12 h-8">
                <Image
                  src="/brand_assets/cert_make_in_india.png"
                  alt="Make In India Certified"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-semibold text-neutral-900 block leading-tight">Make In India</span>
                <span className="text-[9px] text-neutral-500 uppercase tracking-wider block">100% Indigenous</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative w-10 h-8">
                <Image
                  src="/brand_assets/cert_sedex.png"
                  alt="SEDEX Ethical Trade Member"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-semibold text-neutral-900 block leading-tight">SEDEX Member</span>
                <span className="text-[9px] text-neutral-500 uppercase tracking-wider block">Ethical Supply Chain</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative w-10 h-8">
                <Image
                  src="/brand_assets/cert_msme.png"
                  alt="Government of India MSME"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-semibold text-neutral-900 block leading-tight">MSME Certified</span>
                <span className="text-[9px] text-neutral-500 uppercase tracking-wider block">Govt. of India</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative w-10 h-8">
                <Image
                  src="/brand_assets/cert_care_logo.jpg"
                  alt="Eco Care & Sustainability"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-semibold text-neutral-900 block leading-tight">Eco-Friendly Care</span>
                <span className="text-[9px] text-neutral-500 uppercase tracking-wider block">Low-Impact Dyes</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================
          3. MAIN FOOTER WITH OVERSIZED ARCHITECTURAL WATERMARK
         ======================================================== */}
      <div className="relative bg-[#FAF7F2] text-[#1E1A17] pt-16 pb-8 overflow-hidden">
        {/* Oversized Architectural Watermark Behind Upper Columns */}
        <div
          aria-hidden="true"
          className="font-serif text-[13vw] leading-none tracking-[0.06em] text-[#EAE2D3]/70 select-none pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 whitespace-nowrap z-0"
        >
          ABHIVYAKTI
        </div>

        {/* 4-Column Content Grid */}
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
          {/* Column 1: Brand & Newsletter */}
          <div>
            {/* Logo on Left + Brand Name in one line (Transparent Logo without white box) */}
            <Link href="/" className="inline-flex items-center gap-2.5 group mb-3">
              <div className="relative w-7 h-7 sm:w-8 sm:h-8 shrink-0 flex items-center justify-center">
                <Image
                  src="/brand_assets/logo.png"
                  alt="Abhivyakti India Logo"
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <span className="font-sans text-base sm:text-[17px] font-bold tracking-[0.14em] uppercase text-[#1E1A17] group-hover:text-[#5B171D] transition-colors whitespace-nowrap">
                ABHIVYAKTI INDIA
              </span>
            </Link>

            <p className="text-xs text-neutral-600 leading-relaxed max-w-xs font-light">
              Jaipur-based women&apos;s ethnic & fusion wear brand using handblock prints and organic
              fabrics.
            </p>

            {/* Minimal Underline Newsletter Input */}
            <form onSubmit={handleSubscribe} className="mt-6">
              <div className="border-b border-neutral-900 pb-2 flex items-center justify-between">
                <input
                  type="email"
                  required
                  placeholder="Enter email for 10% off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-base sm:text-xs bg-transparent focus:outline-none placeholder-neutral-400 text-neutral-900 font-sans pr-2"
                />
                <button
                  type="submit"
                  className="text-xs uppercase tracking-wider font-semibold text-neutral-900 hover:text-[#5B171D] transition-colors ml-1 shrink-0 flex items-center gap-1"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <span className="text-[11px] text-[#5B171D] font-medium block mt-1.5">
                  Thank you! Code: PADHARO applied
                </span>
              )}
            </form>
          </div>

          {/* Column 2: Collections */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1E1A17] mb-4">
              COLLECTIONS
            </h4>
            <div className="text-xs text-neutral-600 space-y-2.5 flex flex-col font-light">
              <Link href="/collections/all" className="hover:text-[#5B171D] transition-colors">
                Shop All Styles
              </Link>
              <Link
                href="/collections/kurtas-kurtis"
                className="hover:text-[#5B171D] transition-colors"
              >
                Kurtas & Kurtis
              </Link>
              <Link
                href="/collections/ethnic-sets"
                className="hover:text-[#5B171D] transition-colors"
              >
                Suit Sets with Dupatta
              </Link>
              <Link
                href="/collections/co-ord-sets"
                className="hover:text-[#5B171D] transition-colors"
              >
                Festive Co-ord Sets
              </Link>
              <Link href="/collections/dresses" className="hover:text-[#5B171D] transition-colors">
                Ethnic Fusion Dresses
              </Link>
              <Link
                href="/collections/all?filter=new"
                className="hover:text-[#5B171D] transition-colors font-medium text-neutral-900"
              >
                New In Atelier Drops
              </Link>
              <Link
                href="/story"
                className="hover:text-[#5B171D] transition-colors"
              >
                Artisanal Craft & Heritage
              </Link>
            </div>
          </div>

          {/* Column 3: Customer Care */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1E1A17] mb-4">
              CUSTOMER CARE
            </h4>
            <div className="text-xs text-neutral-600 space-y-2.5 flex flex-col font-light">
              <Link
                href="/contact"
                className="hover:text-[#5B171D] transition-colors font-medium text-neutral-900"
              >
                Contact Us & Customer Support
              </Link>
              <Link
                href="/contact"
                className="hover:text-[#5B171D] transition-colors font-medium text-neutral-900"
              >
                Wholesale & B2B Exports
              </Link>
              <button
                onClick={openSizeChart}
                className="hover:text-[#5B171D] transition-colors text-left cursor-pointer"
              >
                Size & Measurement Guide
              </button>
              <Link
                href="/shipping-policy"
                className="hover:text-[#5B171D] transition-colors"
              >
                Shipping & Express Delivery
              </Link>
              <Link
                href="/returns"
                className="hover:text-[#5B171D] transition-colors"
              >
                7-Day Doorstep Exchange & Returns
              </Link>
              <Link
                href="/track-order"
                className="hover:text-[#5B171D] transition-colors"
              >
                Track Your Consignment
              </Link>
              <Link
                href="/terms"
                className="hover:text-[#5B171D] transition-colors"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/privacy"
                className="hover:text-[#5B171D] transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Column 4: Jaipur Atelier & HQ */}
          <div id="ateliers" className="scroll-mt-24">
            <h4 className="text-xs uppercase tracking-[0.16em] font-semibold text-[#1E1A17] mb-4">
              JAIPUR ATELIER & HQ
            </h4>
            <div className="text-xs text-neutral-600 space-y-3 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-700 shrink-0 mt-0.5" />
                <span>
                  H-1/901, RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan, India
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
                <a href="tel:+919462593057" className="hover:text-[#5B171D] font-medium">
                  +91-9462593057
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
                <a href="mailto:sanjay.udaiwal@gmail.com" className="hover:text-[#5B171D]">
                  sanjay.udaiwal@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-3.5 h-3.5 text-neutral-700 shrink-0" />
                <span>Mon - Sat: 9:30 AM – 6:30 PM IST</span>
              </div>
              <div>
                <a
                  href="https://maps.google.com/?q=RIICO+Industrial+Area+Sitapura+Jaipur+302022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#9A6B26] hover:underline font-medium inline-block mt-1"
                >
                  View on Google Maps ↗
                </a>
              </div>
              <div className="pt-2 border-t border-neutral-200/60 mt-3">
                <Link
                  href="/admin"
                  className="text-[11px] uppercase tracking-wider text-neutral-400 hover:text-[#5B171D] transition-colors font-mono inline-flex items-center gap-1"
                >
                  <span>Atelier Admin Portal &rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================
            4. BOTTOM BAR (2026 Copyright + Payment Badges + Back to Top)
           ======================================================== */}
        <div className="max-w-[1380px] mx-auto px-6 md:px-12 mt-14 pt-6 border-t border-neutral-200/80 flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
          {/* Left: 2026 Copyright */}
          <p className="text-[11px] text-neutral-500 tracking-wider">
            © 2026 ABHIVYAKTI INDIA. ALL RIGHTS RESERVED. CRAFTED IN JAIPUR.
          </p>

          {/* Center: Monochrome Bordered Payment Badges */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {['UPI', 'RuPay', 'VISA', 'Mastercard', 'NETBANKING'].map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 border border-neutral-300 bg-white text-[10px] font-semibold tracking-wider text-neutral-700 rounded-xs"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Right: Back to Top */}
          <button
            onClick={scrollToTop}
            className="text-xs font-medium text-neutral-800 hover:text-[#5B171D] flex items-center gap-1 transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
