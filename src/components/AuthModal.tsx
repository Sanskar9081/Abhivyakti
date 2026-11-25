'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import { X, Eye, EyeOff, User, Lock, Mail, Phone, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalMode,
    setAuthModalMode,
    login,
    signup,
    showToast,
  } = useShop();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Please enter your email or phone number', 'info');
      return;
    }
    login(email);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) {
      showToast('Please complete all required fields', 'info');
      return;
    }
    signup(fullName, email, phone);
  };

  const handleDemoLogin = () => {
    login('priya.sharma@gmail.com', 'Priya Sharma');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
          className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="relative w-full max-w-md bg-[#FAF7F2] border border-[#EAE2D5] p-6 sm:p-8 z-10 select-none shadow-2xl text-left"
        >
          {/* Close Button */}
          <button
            onClick={closeAuthModal}
            className="absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-black transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Atelier Brand Header */}
          <div className="text-center pb-5 border-b border-[#E0D5C3]">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-1">
              ABHIVYAKTI INDIA • JAIPUR
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A] tracking-tight">
              {authModalMode === 'login' ? 'Sign In to Your Account' : 'Join the Atelier'}
            </h2>
            <p className="text-xs text-neutral-500 font-light mt-1.5">
              {authModalMode === 'login'
                ? 'Access your Sitapura loom dispatches and saved measurements.'
                : 'Enjoy 1-click doorstep exchanges, order tracking & private drops.'}
            </p>

            {/* Clean Underline Tabs */}
            <div className="flex items-center justify-center gap-8 mt-5">
              <button
                type="button"
                onClick={() => setAuthModalMode('login')}
                className={`text-xs uppercase tracking-[0.18em] pb-1.5 transition-colors cursor-pointer relative ${
                  authModalMode === 'login'
                    ? 'text-[#7A1C24] font-semibold'
                    : 'text-neutral-400 hover:text-neutral-900 font-medium'
                }`}
              >
                <span>Sign In</span>
                {authModalMode === 'login' && (
                  <span className="absolute -bottom-[1px] inset-x-0 h-0.5 bg-[#7A1C24]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setAuthModalMode('signup')}
                className={`text-xs uppercase tracking-[0.18em] pb-1.5 transition-colors cursor-pointer relative ${
                  authModalMode === 'signup'
                    ? 'text-[#7A1C24] font-semibold'
                    : 'text-neutral-400 hover:text-neutral-900 font-medium'
                }`}
              >
                <span>Create Account</span>
                {authModalMode === 'signup' && (
                  <span className="absolute -bottom-[1px] inset-x-0 h-0.5 bg-[#7A1C24]" />
                )}
              </button>
            </div>
          </div>

          {/* Form Content */}
          <div className="pt-6">
            {authModalMode === 'login' ? (
              /* SIGN IN FORM */
              <form onSubmit={handleLoginSubmit} className="space-y-5">
                <div className="border-b border-neutral-300 pb-1.5 focus-within:border-neutral-900 transition-colors">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                    Email Address or Phone *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. priya.sharma@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                    autoFocus
                  />
                </div>

                <div className="border-b border-neutral-300 pb-1.5 focus-within:border-neutral-900 transition-colors relative">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                    Password *
                  </label>
                  <div className="flex items-center justify-between">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light pr-8"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1 text-neutral-400 hover:text-neutral-800"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-neutral-500 pt-0.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="rounded-none border-neutral-300 text-[#7A1C24] focus:ring-0"
                    />
                    <span className="text-[11px]">Remember me</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      showToast('Password reset link sent to your email', 'info')
                    }
                    className="text-[11px] text-[#7A1C24] hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>

                <div className="pt-2 space-y-2.5">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>

                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="w-full py-2.5 border border-[#DFD2B8] bg-white hover:border-neutral-900 text-neutral-800 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
                  >
                    <User className="w-3 h-3 text-[#7A1C24]" />
                    <span>Quick Demo Sign-In (Priya Sharma)</span>
                  </button>
                </div>
              </form>
            ) : (
              /* CREATE ACCOUNT FORM */
              <form onSubmit={handleSignupSubmit} className="space-y-4">
                <div className="border-b border-neutral-300 pb-1.5 focus-within:border-neutral-900 transition-colors">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                    autoFocus
                  />
                </div>

                <div className="border-b border-neutral-300 pb-1.5 focus-within:border-neutral-900 transition-colors">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. priya@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                  />
                </div>

                <div className="border-b border-neutral-300 pb-1.5 focus-within:border-neutral-900 transition-colors">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                    Phone Number (For WhatsApp Updates)
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +91 98290 12345"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                  />
                </div>

                <div className="border-b border-neutral-300 pb-1.5 focus-within:border-neutral-900 transition-colors relative">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                    Password *
                  </label>
                  <div className="flex items-center justify-between">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light pr-8"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="p-1 text-neutral-400 hover:text-neutral-800"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <p className="text-[10px] text-neutral-500 font-light leading-snug pt-1">
                  By joining, you agree to our{' '}
                  <Link href="/terms" onClick={closeAuthModal} className="text-[#7A1C24] underline">
                    Terms
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" onClick={closeAuthModal} className="text-[#7A1C24] underline">
                    Privacy Policy
                  </Link>
                  .
                </p>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                  >
                    Create Account
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
