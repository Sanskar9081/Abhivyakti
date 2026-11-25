'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Check,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    cartSubtotal,
    amountToFreeShipping,
    freeShippingProgress,
    couponCode,
    couponDiscount,
    applyCoupon,
    removeCoupon,
    formatPrice,
    showToast,
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  if (!isCartOpen) return null;

  const finalTotal = Math.max(0, cartSubtotal - couponDiscount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    if (res.success) {
      setCouponInput('');
    }
  };

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setCheckoutSuccess(true);
      showToast('Order confirmed! Dispatched from Sitapura, Jaipur.', 'success');
      setTimeout(() => {
        clearCart();
        setCheckoutSuccess(false);
        closeCart();
      }, 3000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
          className="fixed inset-0 bg-black/40"
        />

        {/* Slide-out Drawer */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-md bg-white h-full border-l border-neutral-200 flex flex-col z-10 rounded-none shadow-none"
        >
          {/* HEADER */}
          <div className="h-16 px-5 border-b border-neutral-200 flex items-center justify-between bg-white">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#1A1A1A] stroke-[1.5]" />
              <h3 className="font-serif text-base uppercase tracking-wider text-[#1A1A1A]">
                SHOPPING BAG ({cartCount})
              </h3>
            </div>
            <button
              onClick={closeCart}
              className="p-1 text-neutral-500 hover:text-black"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* FREE SHIPPING PROGRESS STRIP */}
          <div className="bg-[#F9F7F4] px-5 py-2.5 border-b border-neutral-200">
            <div className="flex items-center justify-between text-xs text-neutral-700 mb-1">
              <span>
                {amountToFreeShipping === 0 ? (
                  <strong className="text-[#8B1E24]">Free Express Shipping Unlocked!</strong>
                ) : (
                  <span>
                    Add <strong>{formatPrice(amountToFreeShipping)}</strong> more for Free Shipping
                  </span>
                )}
              </span>
              <span className="text-[11px] font-mono text-neutral-500">
                {freeShippingProgress}%
              </span>
            </div>
            <div className="w-full h-1 bg-neutral-200 rounded-none overflow-hidden">
              <div
                className="h-full bg-[#8B1E24] transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* CART BODY */}
          <div className="flex-1 overflow-y-auto p-5 divide-y divide-neutral-100">
            {checkoutSuccess ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <div className="w-12 h-12 bg-[#F9F7F4] border border-neutral-300 flex items-center justify-center text-[#8B1E24]">
                  <Check className="w-6 h-6 stroke-[2]" />
                </div>
                <h4 className="font-serif text-xl uppercase tracking-wider text-[#1A1A1A]">
                  Order Placed
                </h4>
                <p className="text-xs text-neutral-600 max-w-xs font-light leading-relaxed">
                  Thank you for shopping with Abhivyakti India. Your parcel will be dispatched directly from our Sitapura, Jaipur facility.
                </p>
                <div className="text-xs font-mono text-neutral-700 bg-neutral-100 px-3 py-1 mt-2">
                  Reference: ABH-JP-8924
                </div>
              </div>
            ) : cart.length > 0 ? (
              cart.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 flex gap-3.5 items-start">
                  <Link
                    href={`/products/${item.product.slug}`}
                    onClick={closeCart}
                    className="relative w-16 h-20 bg-[#F5F5F5] shrink-0 border border-neutral-200 block"
                  >
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <Link
                        href={`/products/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-xs font-medium text-neutral-900 truncate hover:text-[#8B1E24]"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 hover:text-black p-0.5"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[11px] text-neutral-500 mt-0.5 font-light">
                      <span>Size: <strong>{item.size}</strong></span>
                      <span className="mx-1.5">•</span>
                      <span>Color: <strong>{item.color}</strong></span>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-neutral-300 rounded-none bg-white">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-xs text-neutral-600 hover:bg-neutral-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-mono text-neutral-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-neutral-600 hover:bg-neutral-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-semibold text-[#1A1A1A]">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                        <span className="block text-[10px] text-neutral-400 line-through font-normal">
                          {formatPrice(item.product.originalPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
                <ShoppingBag className="w-10 h-10 text-neutral-300 stroke-[1]" />
                <h4 className="font-serif text-base uppercase tracking-wider text-neutral-700">
                  Your bag is empty
                </h4>
                <Link
                  href="/collections/all"
                  onClick={closeCart}
                  className="mt-2 px-6 py-2.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-wider rounded-none inline-block hover:bg-[#8B1E24] transition-colors"
                >
                  Start Shopping
                </Link>
              </div>
            )}
          </div>

          {/* FOOTER */}
          {cart.length > 0 && !checkoutSuccess && (
            <div className="p-5 border-t border-neutral-200 bg-[#F9F7F4] space-y-3">
              {couponCode ? (
                <div className="flex items-center justify-between bg-white border border-neutral-300 px-3 py-2 text-xs">
                  <span>Code <strong>{couponCode}</strong> (-{formatPrice(couponDiscount)})</span>
                  <button onClick={removeCoupon} className="text-[#8B1E24] underline">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Discount Code"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-base sm:text-xs border border-neutral-300 rounded-none uppercase bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-wider font-medium rounded-none hover:bg-[#8B1E24] transition-colors"
                  >
                    Apply
                  </button>
                </form>
              )}

              <div className="space-y-1 text-xs text-neutral-600 pt-1 font-sans">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-medium text-neutral-900">{formatPrice(cartSubtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-[#8B1E24]">
                    <span>Discount:</span>
                    <span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping:</span>
                  <span>{amountToFreeShipping === 0 ? 'FREE' : '₹99'}</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#1A1A1A] pt-2 border-t border-neutral-200">
                  <span>Estimated Total:</span>
                  <span>{formatPrice(finalTotal)}</span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-3.5 bg-[#8B1E24] hover:bg-[#70161C] text-white text-xs uppercase tracking-[0.18em] font-medium rounded-none transition-colors flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <span>PROCEED TO CHECKOUT</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
