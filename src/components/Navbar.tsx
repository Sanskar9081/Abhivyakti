'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { useAdmin } from '@/context/AdminContext';
import { Currency } from '@/types';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const ANNOUNCEMENTS = [
  'FREE SHIPPING ON ORDERS ABOVE ₹799 | EASY 7-DAY RETURNS & EXCHANGE',
  'DIRECT FROM JAIPUR SITAPURA FACTORY | 100% SKIN-FRIENDLY FABRICS',
  'USE CODE PADHARO FOR FLAT ₹200 OFF ON FIRST ORDER',
];

interface DropdownItem {
  label: string;
  href: string;
  isSpecial?: boolean;
  isBold?: boolean;
}

const CLOTHING_ITEMS: DropdownItem[] = [
  { label: 'ALL DRESSES & MAXIS', href: '/collections/dresses', isBold: true },
  { label: 'MAXI DRESSES', href: '/collections/dresses?type=maxi' },
  { label: 'MIDI DRESSES', href: '/collections/dresses?type=midi' },
  { label: 'TUNICS & TOPS', href: '/collections/kurtas-kurtis' },
  { label: 'KAFTANS', href: '/collections/all?type=kaftan' },
];

const COLLECTIONS_ITEMS: DropdownItem[] = [
  {
    label: 'THE SANGANER REPERTOIRE',
    href: '/collections/all?craft=sanganeri',
    isSpecial: true,
  },
  { label: 'NEW ARRIVALS', href: '/collections/all?filter=new' },
  { label: 'FAVORITES', href: '/collections/all?filter=best-sellers' },
  { label: 'OCCASIONWEAR', href: '/collections/ethnic-sets' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === '/';

  const {
    cartCount,
    openCart,
    wishlist,
    openWishlist,
    openSearch,
    currency,
    setCurrency,
    showToast,
    user,
    openAuthModal,
    logout,
  } = useShop();

  const { announcements } = useAdmin();
  const activeAnnouncements =
    announcements && announcements.length > 0 ? announcements : ANNOUNCEMENTS;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileClothingOpen, setMobileClothingOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'clothing' | 'collections' | null>(null);
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % activeAnnouncements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [activeAnnouncements.length]);

  // Determine if navbar should display solid white styling
  // Sub-pages: ALWAYS solid white. Home: solid when scrolled > 40 OR hovered OR dropdown active.
  const isSolid = !isHome || isScrolled || isHovered || activeDropdown !== null;

  const handleAccountClick = () => {
    if (!user) {
      openAuthModal('login');
    } else {
      router.push('/account');
    }
  };

  const handleDropdownEnter = (menu: 'clothing' | 'collections') => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setActiveDropdown(menu);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 240);
  };

  const handleScrollTo = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setActiveDropdown(null);
    setMobileMenuOpen(false);

    if (pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    router.push(`/#${sectionId}`);
  };

  return (
    <>
      {/* 1. TOP ANNOUNCEMENT BAR (Rendered on Sub-Pages) */}
      {!isHome && (
        <div className="h-8 bg-[#8B1E24] text-white text-[11px] uppercase tracking-[0.18em] flex items-center justify-center px-4 select-none overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={announcementIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="text-center truncate"
            >
              {activeAnnouncements[announcementIndex % activeAnnouncements.length]}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* 2. MAIN NAVBAR */}
      <header
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setActiveDropdown(null);
        }}
        className={`${isHome ? 'fixed top-0 left-0 right-0 z-50' : 'sticky top-0 z-50'
          } transition-all duration-300 ease-in-out ${isSolid
            ? 'bg-white text-[#1A1A1A] border-b border-neutral-200'
            : 'bg-transparent text-white border-b border-transparent'
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          {/* Mobile Menu Icon (Single Clean Toggle) */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`p-2 -ml-1 transition-colors cursor-pointer ${isSolid
                ? 'text-neutral-800'
                : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          {/* LEFT: Logo Emblem + Single-Line "ABHIVYAKTI INDIA" */}
          <div className="flex items-center shrink-0">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
              <div className="relative w-7 h-7 sm:w-9 sm:h-9 shrink-0">
                <Image
                  src="/brand_assets/logo.png"
                  alt="Abhivyakti India Logo"
                  fill
                  sizes="36px"
                  className={`object-contain transition-all duration-300 ${isSolid
                    ? ''
                    : 'brightness-0 invert drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                    }`}
                  priority
                />
              </div>
              <span
                className={`font-sans text-[13px] sm:text-lg md:text-[19px] font-medium tracking-[0.08em] sm:tracking-[0.12em] uppercase whitespace-nowrap transition-colors ${isSolid
                  ? 'text-[#222222] group-hover:text-[#8B1E24]'
                  : 'text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] group-hover:text-white/80'
                  }`}
              >
                ABHIVYAKTI INDIA
              </span>
            </Link>
          </div>

          {/* CENTER: Exact Navigation as in Images 3, 4, 5 */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 h-full">
            {/* 1. NEW IN */}
            <Link
              href="/collections/all?filter=new"
              className={`text-[11px] xl:text-[12px] font-medium tracking-[0.16em] transition-colors py-1 uppercase whitespace-nowrap ${isSolid
                ? 'text-neutral-800 hover:text-[#8B1E24]'
                : 'text-white hover:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}
            >
              NEW IN
            </Link>

            {/* 2. CLOTHING (With Chevron Down/Up & Dropdown - Image 4) */}
            <div
              className="relative h-full flex items-center group/clothing"
              onMouseEnter={() => handleDropdownEnter('clothing')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'clothing' ? null : 'clothing')
                }
                className={`text-[11px] xl:text-[12px] font-medium tracking-[0.16em] transition-colors py-1 uppercase whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${isSolid
                  ? activeDropdown === 'clothing'
                    ? 'text-[#8B1E24]'
                    : 'text-neutral-800 group-hover/clothing:text-[#8B1E24]'
                  : activeDropdown === 'clothing'
                    ? 'text-white'
                    : 'text-white group-hover/clothing:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                  }`}
                aria-expanded={activeDropdown === 'clothing'}
              >
                <span>CLOTHING</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2] ${activeDropdown === 'clothing'
                    ? 'rotate-180'
                    : 'group-hover/clothing:rotate-180'
                    }`}
                />
              </button>

              {/* CLOTHING Dropdown Menu (With Hover Bridge & Crisp 1px #E5E5E5 Border) */}
              <div
                className={`absolute top-full left-0 min-w-[230px] bg-white border border-[#E5E5E5] py-3.5 shadow-sm z-50 rounded-none transition-all duration-200 before:absolute before:-top-3 before:inset-x-0 before:h-4 before:content-[''] ${activeDropdown === 'clothing'
                  ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                  : 'opacity-0 invisible -translate-y-1 pointer-events-none group-hover/clothing:opacity-100 group-hover/clothing:visible group-hover/clothing:translate-y-0 group-hover/clothing:pointer-events-auto'
                  }`}
                onMouseEnter={() => handleDropdownEnter('clothing')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="flex flex-col">
                  {CLOTHING_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setActiveDropdown(null)}
                      className={`px-6 py-2 text-[11.5px] uppercase tracking-[0.14em] transition-colors block text-left ${item.isBold
                        ? 'font-semibold text-neutral-900 hover:text-[#8B1E24]'
                        : 'font-normal text-neutral-700 hover:text-neutral-950 hover:bg-neutral-50'
                        }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. COLLECTIONS (With Chevron Down/Up & Dropdown - Image 5) */}
            <div
              className="relative h-full flex items-center group/collections"
              onMouseEnter={() => handleDropdownEnter('collections')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === 'collections' ? null : 'collections')
                }
                className={`text-[11px] xl:text-[12px] font-medium tracking-[0.16em] transition-colors py-1 uppercase whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${isSolid
                  ? activeDropdown === 'collections'
                    ? 'text-[#8B1E24]'
                    : 'text-neutral-800 group-hover/collections:text-[#8B1E24]'
                  : activeDropdown === 'collections'
                    ? 'text-white'
                    : 'text-white group-hover/collections:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                  }`}
                aria-expanded={activeDropdown === 'collections'}
              >
                <span>COLLECTIONS</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 stroke-[2] ${activeDropdown === 'collections'
                    ? 'rotate-180'
                    : 'group-hover/collections:rotate-180'
                    }`}
                />
              </button>

              {/* COLLECTIONS Dropdown Menu (With Hover Bridge & Crisp 1px #E5E5E5 Border) */}
              <div
                className={`absolute top-full left-0 min-w-[250px] bg-white border border-[#E5E5E5] py-3.5 shadow-sm z-50 rounded-none transition-all duration-200 before:absolute before:-top-3 before:inset-x-0 before:h-4 before:content-[''] ${activeDropdown === 'collections'
                  ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                  : 'opacity-0 invisible -translate-y-1 pointer-events-none group-hover/collections:opacity-100 group-hover/collections:visible group-hover/collections:translate-y-0 group-hover/collections:pointer-events-auto'
                  }`}
                onMouseEnter={() => handleDropdownEnter('collections')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="flex flex-col">
                  {COLLECTIONS_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setActiveDropdown(null)}
                      className={`px-6 py-2 text-[11.5px] uppercase tracking-[0.14em] transition-colors block text-left ${item.isSpecial
                        ? 'font-semibold text-[#A64B2A] hover:text-[#7A1C24]'
                        : 'font-normal text-neutral-700 hover:text-neutral-950 hover:bg-neutral-50'
                        }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. OUR STORY (Dedicated Brand Heritage Page) */}
            <Link
              href="/story"
              className={`text-[11px] xl:text-[12px] font-medium tracking-[0.16em] transition-colors py-1 uppercase whitespace-nowrap ${isSolid
                ? 'text-neutral-800 hover:text-[#8B1E24]'
                : 'text-white hover:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}
            >
              OUR STORY
            </Link>

            {/* 5. CONTACT & ENQUIRY (Dedicated B2B Wholesale & Customer Care Portal) */}
            <Link
              href="/contact"
              className={`text-[11px] xl:text-[12px] font-medium tracking-[0.16em] transition-colors py-1 uppercase whitespace-nowrap ${isSolid
                ? 'text-neutral-800 hover:text-[#8B1E24]'
                : 'text-white hover:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}
            >
              CONTACT & ENQUIRY
            </Link>
          </nav>

          {/* RIGHT: Thin-Line Action Icons (Image 3: Search, User, Wishlist, Bag) */}
          <div className="flex items-center gap-2.5 sm:gap-5 shrink-0">
            {/* Search Button */}
            <button
              onClick={openSearch}
              className={`p-1.5 sm:p-1 transition-colors cursor-pointer ${isSolid
                ? 'text-neutral-800 hover:text-[#8B1E24]'
                : 'text-white hover:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}
              aria-label="Search Catalog"
            >
              <Search className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] stroke-[1.5]" />
            </button>

            {/* Account / User Button & Dropdown */}
            <div className="relative group/account">
              <button
                onClick={handleAccountClick}
                className={`flex items-center gap-1.5 p-1 transition-colors cursor-pointer ${isSolid
                  ? 'text-neutral-800 hover:text-[#8B1E24]'
                  : 'text-white hover:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                  }`}
                aria-label="My Account"
              >
                {user ? (
                  <div className="flex items-center gap-1.5">
                    {/* Logged-In Monogram Avatar Badge with Active Status Dot */}
                    <div className="relative">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold uppercase tracking-wider ${
                          isSolid
                            ? 'bg-[#8B1E24] text-white'
                            : 'bg-white text-[#8B1E24] shadow-xs'
                        }`}
                      >
                        {user.name.charAt(0)}
                      </div>
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border border-white" />
                    </div>
                    <span
                      className={`hidden sm:inline text-xs font-medium tracking-wide max-w-[85px] truncate ${
                        isSolid ? 'text-neutral-900' : 'text-white'
                      }`}
                    >
                      {user.name.split(' ')[0]}
                    </span>
                  </div>
                ) : (
                  <User className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] stroke-[1.5]" />
                )}
              </button>

              {/* Logged-In Luxury Dropdown Menu */}
              {user && (
                <div className="absolute top-full right-0 mt-1 min-w-[230px] bg-white border border-[#E5E5E5] py-2 shadow-lg z-50 rounded-none opacity-0 invisible group-hover/account:opacity-100 group-hover/account:visible transition-all duration-150 before:absolute before:-top-3 before:inset-x-0 before:h-4 before:content-['']">
                  <div className="px-4 py-2.5 border-b border-neutral-100 bg-[#FAF7F2]">
                    <span className="text-[10px] uppercase tracking-wider text-[#8B1E24] font-semibold block">
                      ATELIER MEMBER
                    </span>
                    <p className="text-xs font-semibold text-neutral-900 truncate mt-0.5">
                      {user.name}
                    </p>
                    <span className="text-[11px] text-neutral-500 font-light truncate block">
                      {user.email}
                    </span>
                  </div>

                  <div className="py-1 text-xs text-neutral-700">
                    <Link
                      href="/account"
                      className="block px-4 py-2 hover:bg-neutral-50 hover:text-[#8B1E24] transition-colors"
                    >
                      My Profile & Dashboard
                    </Link>
                    <Link
                      href="/account?tab=orders"
                      className="block px-4 py-2 hover:bg-neutral-50 hover:text-[#8B1E24] transition-colors"
                    >
                      Order History & Tracking
                    </Link>
                    <Link
                      href="/account?tab=addresses"
                      className="block px-4 py-2 hover:bg-neutral-50 hover:text-[#8B1E24] transition-colors"
                    >
                      Saved Delivery Addresses
                    </Link>
                    <Link
                      href="/admin"
                      className="block px-4 py-2 hover:bg-neutral-50 hover:text-[#8B1E24] transition-colors text-[#8B1E24] font-medium"
                    >
                      Atelier Admin Console &rarr;
                    </Link>
                    <button
                      onClick={openWishlist}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-50 hover:text-[#8B1E24] transition-colors flex items-center justify-between"
                    >
                      <span>My Wishlist</span>
                      <span className="font-mono text-[10px] bg-neutral-100 px-1.5 py-0.5 text-neutral-600">
                        {wishlist.length}
                      </span>
                    </button>
                  </div>

                  <div className="pt-1 border-t border-neutral-100 px-4 py-2">
                    <button
                      onClick={logout}
                      className="w-full text-left text-xs text-red-700 hover:text-red-900 font-medium py-1 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={openWishlist}
              className={`relative p-1 transition-colors ${isSolid
                ? 'text-neutral-800 hover:text-[#8B1E24]'
                : 'text-white hover:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}
              aria-label="Wishlist"
            >
              <Heart className="w-[19px] h-[19px] stroke-[1.5]" />
              {wishlist.length > 0 && (
                <motion.span
                  key={wishlist.length}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                  className={`absolute -top-1 -right-1 text-[9px] font-mono w-3.5 h-3.5 flex items-center justify-center rounded-none ${isSolid
                    ? 'bg-[#8B1E24] text-white'
                    : 'bg-white text-[#8B1E24] font-bold shadow-xs'
                    }`}
                >
                  {wishlist.length}
                </motion.span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={openCart}
              className={`relative p-1 transition-colors flex items-center ${isSolid
                ? 'text-neutral-800 hover:text-[#8B1E24]'
                : 'text-white hover:text-white/80 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
                }`}
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-[19px] h-[19px] stroke-[1.5]" />
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.7 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 20 }}
                  className={`absolute -top-1 -right-1 text-[9px] font-mono w-3.5 h-3.5 flex items-center justify-center rounded-none ${isSolid
                    ? 'bg-[#8B1E24] text-white'
                    : 'bg-white text-[#8B1E24] font-bold shadow-xs'
                    }`}
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40"
            />

            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.25 }}
              className="relative w-4/5 max-w-xs bg-white h-full border-r border-neutral-200 flex flex-col z-10 rounded-none shadow-none"
            >
              {/* Drawer Header: [Logo] ABHIVYAKTI INDIA */}
              <div className="h-16 px-5 border-b border-neutral-200 flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2"
                >
                  <div className="relative w-6 h-6 shrink-0">
                    <Image
                      src="/brand_assets/logo.png"
                      alt="Abhivyakti India Logo"
                      fill
                      sizes="24px"
                      className="object-contain"
                    />
                  </div>
                  <span className="font-sans text-sm font-semibold tracking-[0.12em] uppercase text-[#1A1A1A]">
                    ABHIVYAKTI INDIA
                  </span>
                </Link>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-neutral-500 hover:text-black"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Account Banner */}
              <div className="p-3.5 border-b border-neutral-200 bg-[#FAF7F2]">
                {user ? (
                  <div className="flex items-center justify-between">
                    <Link
                      href="/account"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2.5 min-w-0"
                    >
                      <div className="relative">
                        <div className="w-7 h-7 rounded-full bg-[#8B1E24] text-white flex items-center justify-center text-xs font-semibold uppercase">
                          {user.name.charAt(0)}
                        </div>
                        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border border-white" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-neutral-900 truncate">
                          {user.name}
                        </p>
                        <span className="text-[10px] text-emerald-700 font-medium flex items-center gap-1">
                          Atelier Member • View Profile →
                        </span>
                      </div>
                    </Link>

                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="text-[11px] text-neutral-400 hover:text-red-700 font-medium uppercase tracking-wider pl-2"
                      aria-label="Sign Out"
                    >
                      Exit
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openAuthModal('login');
                    }}
                    className="w-full flex items-center justify-between text-xs text-neutral-800 hover:text-[#8B1E24] text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6 h-6 bg-white border border-neutral-300 flex items-center justify-center text-[#8B1E24]">
                        <User className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-medium tracking-wide">
                        Sign In / Register Account
                      </span>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8B1E24] font-semibold">
                      Login →
                    </span>
                  </button>
                )}
              </div>

              {/* Mobile Search Bar */}
              <div className="p-4 border-b border-neutral-200">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openSearch();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 border border-neutral-200 text-xs text-neutral-500"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>Search styles, fabrics...</span>
                </button>
              </div>

              {/* Mobile Menu Links */}
              <div className="flex-1 overflow-y-auto p-5">
                <div className="space-y-3">
                  {/* NEW IN */}
                  <Link
                    href="/collections/all?filter=new"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs uppercase tracking-[0.14em] text-neutral-900 py-1.5 hover:text-[#8B1E24] font-medium"
                  >
                    NEW IN
                  </Link>

                  {/* CLOTHING Accordion */}
                  <div className="border-t border-neutral-100 pt-2">
                    <button
                      onClick={() => setMobileClothingOpen(!mobileClothingOpen)}
                      className="w-full flex items-center justify-between text-xs uppercase tracking-[0.14em] text-neutral-900 py-1.5 hover:text-[#8B1E24] font-medium text-left"
                    >
                      <span>CLOTHING</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${mobileClothingOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {mobileClothingOpen && (
                      <div className="pl-3 py-1 space-y-2 border-l border-neutral-200 mt-1 mb-2">
                        {CLOTHING_ITEMS.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block text-[11px] uppercase tracking-[0.12em] py-1 ${item.isBold
                              ? 'font-semibold text-neutral-900'
                              : 'text-neutral-600 hover:text-neutral-950'
                              }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* COLLECTIONS Accordion */}
                  <div className="border-t border-neutral-100 pt-2">
                    <button
                      onClick={() => setMobileCollectionsOpen(!mobileCollectionsOpen)}
                      className="w-full flex items-center justify-between text-xs uppercase tracking-[0.14em] text-neutral-900 py-1.5 hover:text-[#8B1E24] font-medium text-left"
                    >
                      <span>COLLECTIONS</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${mobileCollectionsOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    {mobileCollectionsOpen && (
                      <div className="pl-3 py-1 space-y-2 border-l border-neutral-200 mt-1 mb-2">
                        {COLLECTIONS_ITEMS.map((item) => (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block text-[11px] uppercase tracking-[0.12em] py-1 ${item.isSpecial
                              ? 'font-semibold text-[#A64B2A]'
                              : 'text-neutral-600 hover:text-neutral-950'
                              }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* OUR STORY */}
                  <Link
                    href="/story"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs uppercase tracking-[0.14em] text-neutral-900 py-1.5 hover:text-[#8B1E24] font-medium border-t border-neutral-100 pt-3"
                  >
                    OUR STORY
                  </Link>

                  {/* CONTACT & ENQUIRY */}
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-xs uppercase tracking-[0.14em] text-neutral-900 py-1.5 hover:text-[#8B1E24] font-medium border-t border-neutral-100 pt-3"
                  >
                    CONTACT & ENQUIRY
                  </Link>
                </div>

                {/* Mobile Currency Selection */}
                <div className="mt-8 pt-6 border-t border-neutral-200">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 block mb-2">
                    Currency
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(['INR', 'USD', 'GBP', 'EUR', 'AED'] as Currency[]).map((c) => (
                      <button
                        key={c}
                        onClick={() => {
                          setCurrency(c);
                          showToast(`Currency set to ${c}`, 'info');
                        }}
                        className={`px-3 py-1 text-xs border ${currency === c
                          ? 'border-neutral-900 bg-neutral-900 text-white'
                          : 'border-neutral-200 text-neutral-700'
                          }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
