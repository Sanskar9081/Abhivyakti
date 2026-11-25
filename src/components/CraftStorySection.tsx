'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { LUXURY_EASE, LUXURY_VIEWPORT, LuxuryReveal } from './MotionPrimitives';

const strokeTransition = (delay = 0) => ({
  pathLength: { duration: 1.05, delay, ease: LUXURY_EASE },
  opacity: { duration: 0.3, delay },
});

/** 1. Authentic Craftsmanship: Artisan hand sketching / carving block motifs */
const AuthenticCraftsmanshipIcon: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-14 h-14 stroke-[#1A1A1A] mx-auto transition-transform duration-300 group-hover:scale-105"
  >
    <motion.path
      d="M48 10L54 16L28 42L20 44L22 36L48 10Z"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.05)}
    />
    <motion.path
      d="M44 14L50 20"
      strokeWidth="1.3"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.2)}
    />
    <motion.path
      d="M32 26C35 24 38 27 40 30C41 33 40 36 37 38L32 42C30 44 26 44 24 42L20 44L21 39C20 37 21 34 24 33L32 26Z"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.25)}
    />
    <motion.path
      d="M38 32C42 33 46 36 45 40C44 43 40 45 35 46L24 48"
      strokeWidth="1.3"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.35)}
    />
    <motion.g
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <circle cx="16" cy="48" r="1.1" fill="#1A1A1A" />
      <circle cx="13" cy="51" r="0.9" fill="#1A1A1A" />
      <circle cx="19" cy="52" r="0.9" fill="#1A1A1A" />
      <circle cx="15" cy="54" r="0.7" fill="#1A1A1A" />
      <circle cx="11" cy="48" r="0.7" fill="#1A1A1A" />
      <circle cx="18" cy="46" r="0.7" fill="#1A1A1A" />
    </motion.g>
    <motion.path
      d="M21 47C18 46 14 48 12 51"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeDasharray="1.5 2"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.45)}
    />
  </svg>
);

/** 2. Premium Quality Fabrics: Scalloped Rosette Seal with Checkmark & Ribbon Tails */
const PremiumQualityIcon: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-14 h-14 stroke-[#1A1A1A] mx-auto transition-transform duration-300 group-hover:scale-105"
  >
    <motion.path
      d="M32 10C34.5 10 36 11.5 38 12C40.5 11.5 42.5 12.5 44 14C45.5 15.5 46.5 17.5 46 20C46.5 22 48 23.5 48 26C48 28.5 46.5 30 46 32C46.5 34.5 45.5 36.5 44 38C42.5 39.5 40.5 40.5 38 40C36 40.5 34.5 42 32 42C29.5 42 28 40.5 26 40C23.5 40.5 21.5 39.5 20 38C18.5 36.5 17.5 34.5 18 32C17.5 30 16 28.5 16 26C16 23.5 17.5 22 18 20C17.5 17.5 18.5 15.5 20 14C21.5 12.5 23.5 11.5 26 12C28 11.5 29.5 10 32 10Z"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.1)}
    />
    <motion.circle
      cx="32"
      cy="26"
      r="9.5"
      strokeWidth="1.1"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.25)}
    />
    <motion.path
      d="M27.5 26L30.5 29L36.5 23"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.4)}
    />
    <motion.path
      d="M24 38L21 54L27 50L30 41"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.45)}
    />
    <motion.path
      d="M40 38L43 54L37 50L34 41"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.45)}
    />
  </svg>
);

/** 3. Global Shipping & Trust: Globe with orbital flight trail and airplane */
const GlobalShippingIcon: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-14 h-14 stroke-[#1A1A1A] mx-auto transition-transform duration-300 group-hover:scale-105"
  >
    <motion.circle
      cx="30"
      cy="35"
      r="14.5"
      strokeWidth="1.3"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.15)}
    />
    <motion.ellipse
      cx="30"
      cy="35"
      rx="6.5"
      ry="14.5"
      strokeWidth="1.1"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.25)}
    />
    <motion.path
      d="M15.5 35H44.5"
      strokeWidth="1.1"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.3)}
    />
    <motion.path
      d="M19 26C22.5 28 37.5 28 41 26"
      strokeWidth="1"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.35)}
    />
    <motion.path
      d="M19 44C22.5 42 37.5 42 41 44"
      strokeWidth="1"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.35)}
    />
    <motion.path
      d="M12 41C9.5 33 13.5 20 25 15C36 10 47.5 13 52 22C54 27 52 35 45 42"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeDasharray="2.5 2.5"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.4)}
    />
    <motion.path
      d="M48 15.5L54 13.5L51 19.5L52 21.5L47 19.5L45 20.5L45.5 18.5L42 17.5L48 15.5Z"
      strokeWidth="1.3"
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="#FFFFFF"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.55)}
    />
  </svg>
);

/** 4. Sustainable & Ethical Fashion: Caring hands holding globe with plant leaves */
const SustainableFashionIcon: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-14 h-14 stroke-[#1A1A1A] mx-auto transition-transform duration-300 group-hover:scale-105"
  >
    <motion.circle
      cx="32"
      cy="24"
      r="11"
      strokeWidth="1.3"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.2)}
    />
    <motion.path
      d="M24 21C26 21 28 19 30 19C33 19 34 22 36 22C38 22 40 20 42 21"
      strokeWidth="1.1"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.3)}
    />
    <motion.path
      d="M22 26C25 27 28 25 32 26C35 27 38 26 41 27"
      strokeWidth="1.1"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.35)}
    />
    <motion.path
      d="M26 31C28 30 30 31 34 31C37 31 39 30 40 32"
      strokeWidth="1.1"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.4)}
    />
    <motion.path
      d="M32 13C32 9 35.5 8 35.5 8C35.5 8 36.5 11 34 12"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.45)}
    />
    <motion.path
      d="M31 11C29 9 29 7 29 7C29 7 31 8 32 10"
      strokeWidth="1.1"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.5)}
    />
    <motion.path
      d="M16 42C18 37 22 34 27 35C28 35 29 36 29 37C26 39 24 43 24 47C24 49 26 51 29 51L31 51C30 53 27 54 24 53C20 52 17 47 16 42Z"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.5)}
    />
    <motion.path
      d="M48 42C46 37 42 34 37 35C36 35 35 36 35 37C38 39 40 43 40 47C40 49 38 51 35 51L33 51C34 53 37 54 40 53C44 52 47 47 48 42Z"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      whileInView={{ pathLength: 1, opacity: 1 }}
      viewport={LUXURY_VIEWPORT}
      transition={strokeTransition(0.5)}
    />
  </svg>
);

const PILLARS = [
  {
    id: 'craftsmanship',
    icon: <AuthenticCraftsmanshipIcon />,
    title: 'Authentic Craftsmanship',
    description: "Handmade in Jaipur, carrying India's timeless artistry worldwide",
  },
  {
    id: 'fabrics',
    icon: <PremiumQualityIcon />,
    title: 'Premium Quality Fabrics',
    description: 'Crafted from the finest fabrics for comfort, durability, and elegance',
  },
  {
    id: 'shipping',
    icon: <GlobalShippingIcon />,
    title: 'Global Shipping & Trust',
    description: 'Serving worldwide clients with trust and reliability since 2010.',
  },
  {
    id: 'sustainable',
    icon: <SustainableFashionIcon />,
    title: 'Sustainable & Ethical Fashion',
    description: 'Sustainable, ethical, and artisan-respecting production.',
  },
];

export const CraftStorySection: React.FC = () => {
  return (
    <section className="bg-white border-y border-[#ECE7DF] py-16 sm:py-20 lg:py-24 select-none">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <LuxuryReveal className="text-center mb-12 sm:mb-16">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[32px] text-[#1A1A1A] font-normal tracking-[0.06em] uppercase">
            WHY ABHIVYAKTI INDIA?
          </h2>
          <div className="w-12 h-0.5 bg-[#8B1E24] mx-auto mt-3" />
        </LuxuryReveal>

        {/* 4 Pillars Grid with Self-Drawing Sketch Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-8 lg:gap-10 text-center">
          {PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={LUXURY_VIEWPORT}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: LUXURY_EASE }}
              className="flex flex-col items-center group px-2 sm:px-3"
            >
              <div className="mb-4 sm:mb-5 h-16 flex items-center justify-center">
                {pillar.icon}
              </div>

              <h3 className="font-serif text-lg sm:text-[19px] text-[#1A1A1A] font-normal tracking-tight mb-2.5">
                {pillar.title}
              </h3>

              <p className="text-xs sm:text-[13px] text-[#555555] font-light leading-relaxed max-w-[240px]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
