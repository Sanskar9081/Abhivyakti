'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ShopProvider } from '@/context/ShopContext';
import { AdminProvider } from '@/context/AdminContext';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { WishlistDrawer } from '@/components/WishlistDrawer';
import { SearchModal } from '@/components/SearchModal';
import { SizeChartModal } from '@/components/SizeChartModal';
import { QuickViewModal } from '@/components/QuickViewModal';
import { AuthModal } from '@/components/AuthModal';
import { ToastContainer } from '@/components/Toast';
import { NavigationProgressBar } from '@/components/NavigationProgressBar';
import { ArrowUp } from 'lucide-react';

function ShellInner({ children }: { children: React.ReactNode }) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#1A1A1A] font-sans selection:bg-[#7A1C24] selection:text-white">
        <main className="min-h-screen">{children}</main>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A] flex flex-col font-sans selection:bg-[#8B1E24] selection:text-white">
      <NavigationProgressBar />
      {/* 1. Navbar & Top Announcement Bar */}
      <Navbar />

      {/* Main Page View */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <Footer />

      {/* Global Interactive Drawers & Modals */}
      <CartDrawer />
      <CheckoutModal />
      <WishlistDrawer />
      <SearchModal />
      <SizeChartModal />
      <QuickViewModal />
      <AuthModal />
      <ToastContainer />

      {/* Minimalist Back-to-Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-30 w-9 h-9 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white flex items-center justify-center transition-colors rounded-none shadow-none"
          title="Back to top"
          aria-label="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ShopProvider>
      <AdminProvider>
        <ShellInner>{children}</ShellInner>
      </AdminProvider>
    </ShopProvider>
  );
};
