'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  MapPin,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  ShieldCheck,
  Download,
  Printer,
  Truck,
  ShoppingBag,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import { useAdmin } from '@/context/AdminContext';
import { CustomerOrder, OrderLineItem } from '@/types';
import { downloadOrderReceiptPdf } from '@/utils/generateReceiptPdf';

type CheckoutStep = 1 | 2 | 3;
type PaymentOption =
  | 'Prepaid UPI'
  | 'Credit / Debit Card'
  | 'Net Banking'
  | 'Cash on Delivery (COD)';

interface ShippingFormState {
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  landmark: string;
  city: string;
  state: string;
  pincode: string;
  notes: string;
}

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const POPULAR_BANKS = [
  'HDFC Bank',
  'ICICI Bank',
  'State Bank of India (SBI)',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Yes Bank',
];

export const CheckoutModal: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotal,
    amountToFreeShipping,
    couponCode,
    couponDiscount,
    isCheckoutOpen,
    closeCheckout,
    clearCart,
    formatPrice,
    user,
    showToast,
  } = useShop();

  const { addOrder } = useAdmin();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [showMobileSummary, setShowMobileSummary] = useState(false);

  // Step 1: Shipping details
  const [shipping, setShipping] = useState<ShippingFormState>({
    fullName: '',
    phone: '',
    email: '',
    addressLine: '',
    landmark: '',
    city: '',
    state: 'Rajasthan',
    pincode: '',
    notes: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  // Step 2: Payment details
  const [paymentMethod, setPaymentMethod] = useState<PaymentOption>('Prepaid UPI');
  const [upiMode, setUpiMode] = useState<'app' | 'id'>('app');
  const [upiApp, setUpiApp] = useState<'Google Pay' | 'PhonePe' | 'Paytm' | 'BHIM'>('Google Pay');
  const [upiId, setUpiId] = useState('');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    holder: '',
    expiry: '',
    cvv: '',
  });
  const [netBankingBank, setNetBankingBank] = useState('HDFC Bank');
  const [paymentError, setPaymentError] = useState('');
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);

  // Step 3: Confirmed order & receipt PDF download
  const [placedOrder, setPlacedOrder] = useState<CustomerOrder | null>(null);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);

  // Pre-fill customer details when modal opens
  useEffect(() => {
    if (!isCheckoutOpen) return;

    // Only reset if not actively viewing a just-placed receipt
    if (!placedOrder) {
      setStep(1);
      setFieldErrors({});
      setPaymentError('');

      try {
        const saved = localStorage.getItem('abhivyakti_last_shipping');
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<ShippingFormState>;
          setShipping((prev) => ({
            ...prev,
            fullName: parsed.fullName || user?.name || prev.fullName,
            phone: parsed.phone || user?.phone || prev.phone,
            email: parsed.email || user?.email || prev.email,
            addressLine: parsed.addressLine || prev.addressLine,
            landmark: parsed.landmark || prev.landmark,
            city: parsed.city || prev.city,
            state: parsed.state || prev.state || 'Rajasthan',
            pincode: parsed.pincode || prev.pincode,
          }));
          return;
        }
      } catch {
        // ignore storage errors
      }

      if (user) {
        setShipping((prev) => ({
          ...prev,
          fullName: prev.fullName || user.name || '',
          phone: prev.phone || user.phone || '',
          email: prev.email || user.email || '',
        }));
      }
    }
  }, [isCheckoutOpen, user, placedOrder]);

  if (!isCheckoutOpen) return null;

  const shippingFee = cartSubtotal === 0 ? 0 : amountToFreeShipping === 0 ? 0 : 99;
  const finalPayable = Math.max(0, cartSubtotal - couponDiscount + shippingFee);

  const handleCloseModal = () => {
    setPlacedOrder(null);
    setStep(1);
    setFieldErrors({});
    setPaymentError('');
    closeCheckout();
  };

  const validateShipping = (): boolean => {
    const errors: Record<string, string> = {};
    if (!shipping.fullName.trim() || shipping.fullName.trim().length < 2) {
      errors.fullName = 'Please enter recipient full name';
    }

    const phoneDigits = shipping.phone.replace(/\D/g, '');
    const isValidIndianPhone =
      phoneDigits.length === 10 ||
      (phoneDigits.length === 12 && phoneDigits.startsWith('91'));
    if (!isValidIndianPhone) {
      errors.phone = 'Enter a valid 10-digit mobile number';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email.trim())) {
      errors.email = 'Enter a valid email for your PDF receipt';
    }

    if (!shipping.addressLine.trim() || shipping.addressLine.trim().length < 5) {
      errors.addressLine = 'Please enter complete house/flat no. & street address';
    }

    if (!shipping.city.trim() || shipping.city.trim().length < 2) {
      errors.city = 'Enter city or district name';
    }

    if (!shipping.state.trim()) {
      errors.state = 'Please select state';
    }

    if (!/^\d{6}$/.test(shipping.pincode.trim())) {
      errors.pincode = 'Enter a valid 6-digit PIN code';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateShipping()) {
      showToast('Please complete all required delivery details', 'error');
      return;
    }
    try {
      localStorage.setItem('abhivyakti_last_shipping', JSON.stringify(shipping));
    } catch { }
    setStep(2);
  };

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const validatePayment = (): boolean => {
    setPaymentError('');
    if (paymentMethod === 'Prepaid UPI' && upiMode === 'id') {
      const clean = upiId.trim();
      if (!clean.includes('@') || clean.length < 5) {
        setPaymentError('Please enter a valid UPI ID (e.g. yourname@okicici or 98290XXXXX@ybl)');
        return false;
      }
    }
    if (paymentMethod === 'Credit / Debit Card') {
      const rawNum = cardDetails.number.replace(/\s/g, '');
      if (rawNum.length < 13 || rawNum.length > 19) {
        setPaymentError('Please enter a valid 16-digit card number');
        return false;
      }
      if (!cardDetails.holder.trim() || cardDetails.holder.trim().length < 2) {
        setPaymentError('Please enter cardholder name');
        return false;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardDetails.expiry.trim())) {
        setPaymentError('Enter expiry in MM/YY format');
        return false;
      }
      if (!/^\d{3,4}$/.test(cardDetails.cvv.trim())) {
        setPaymentError('Enter a valid 3 or 4 digit CVV');
        return false;
      }
    }
    return true;
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      showToast('Your shopping bag is empty', 'error');
      return;
    }
    if (!validatePayment()) {
      return;
    }

    setIsPlacingOrder(true);

    setTimeout(() => {
      const orderId = `ABH-${Math.floor(10500 + Math.random() * 89000)}`;
      const nowDate = new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
      const awbNum = `DEL-JPR-${Math.floor(1000000 + Math.random() * 8999999)}`;

      const lineItems: OrderLineItem[] = cart.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        sku: item.product.sku,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
        price: item.product.price,
        originalPrice: item.product.originalPrice,
        image: item.product.images[0],
      }));

      const fullAddress = shipping.landmark.trim()
        ? `${shipping.addressLine.trim()}, Near ${shipping.landmark.trim()}`
        : shipping.addressLine.trim();

      const newOrder: CustomerOrder = {
        id: orderId,
        date: nowDate,
        itemsCount: cartCount,
        totalAmount: finalPayable,
        status: 'Confirmed',
        productName:
          cart.length > 1
            ? `${cart[0].product.name} (+${cart.length - 1} more)`
            : cart[0].product.name,
        productImage: cart[0].product.images[0],
        size: cart[0].size,
        sku: cart[0].product.sku,
        awb: awbNum,
        customerName: shipping.fullName.trim(),
        customerEmail: shipping.email.trim(),
        customerPhone: shipping.phone.trim(),
        shippingAddress: fullAddress,
        cityStatePin: `${shipping.city.trim()}, ${shipping.state.trim()} - ${shipping.pincode.trim()}`,
        paymentMethod,
        paymentStatus:
          paymentMethod === 'Cash on Delivery (COD)'
            ? 'Payable on Delivery (COD)'
            : 'Paid',
        subtotal: cartSubtotal,
        discountAmount: couponDiscount,
        couponCode: couponCode || undefined,
        shippingFee,
        items: lineItems,
      };

      addOrder(newOrder);
      clearCart();
      setPlacedOrder(newOrder);
      setIsPlacingOrder(false);
      setStep(3);

      try {
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.6 },
          colors: ['#8B1E24', '#C5A059', '#1A1A1A'],
        });
      } catch { }

      showToast(`Order ${orderId} confirmed! Receipt ready for download.`, 'success');
    }, 900);
  };

  const handleDownloadPdf = async () => {
    if (!placedOrder) return;
    setIsDownloadingPdf(true);
    try {
      await downloadOrderReceiptPdf(placedOrder);
      showToast(`Receipt PDF downloaded: Abhivyakti-Receipt-${placedOrder.id}.pdf`, 'success');
    } catch {
      showToast('Unable to generate PDF automatically. Please try Print Invoice.', 'error');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 backdrop-blur-xs flex items-start sm:items-center justify-center p-0 sm:p-4 print:static print:bg-white print:p-0 print:overflow-visible print:block">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.22 }}
          className="relative w-full max-w-4xl bg-white sm:border border-[#E5E0D8] min-h-screen sm:min-h-0 sm:max-h-[92vh] flex flex-col overflow-hidden shadow-2xl print:max-h-none print:min-h-0 print:overflow-visible print:shadow-none print:border-0"
        >
          {/* TOP CHECKOUT HEADER */}
          <div className="px-4 sm:px-7 py-4 border-b border-[#E5E0D8] bg-[#FAF7F2] flex items-center justify-between gap-3 shrink-0 print:hidden">
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative w-8 h-8 shrink-0">
                <Image
                  src="/brand_assets/logo.png"
                  alt="Abhivyakti India Logo"
                  fill
                  sizes="32px"
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="font-sans text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[#1A1A1A] truncate">
                  ABHIVYAKTI INDIA
                </div>
                <div className="text-[11px] text-[#736B63] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#8B1E24]" />
                  <span>Secure Atelier Checkout</span>
                </div>
              </div>
            </div>

            {/* Step Progress Pills */}
            <div className="hidden md:flex items-center gap-2 text-[11px] font-medium">
              {[
                { num: 1, label: 'Address & Contact' },
                { num: 2, label: 'Payment' },
                { num: 3, label: 'PDF Receipt' },
              ].map((s, idx) => {
                const isActive = step === s.num;
                const isDone = step > s.num;
                return (
                  <React.Fragment key={s.num}>
                    <div
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xs transition-colors ${isActive
                          ? 'bg-[#8B1E24] text-white'
                          : isDone
                            ? 'bg-[#EAF3ED] text-[#1E5C35]'
                            : 'bg-white text-[#8C827A] border border-[#E5E0D8]'
                        }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-black/10 flex items-center justify-center text-[10px] font-bold">
                        {isDone ? <Check className="w-3 h-3" /> : s.num}
                      </span>
                      <span>{s.label}</span>
                    </div>
                    {idx < 2 && <span className="text-[#CBC3B8]">&rsaquo;</span>}
                  </React.Fragment>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCloseModal}
              className="p-1.5 text-neutral-500 hover:text-black cursor-pointer"
              aria-label="Close checkout"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* MOBILE STEP BAR */}
          <div className="flex md:hidden items-center justify-between px-4 py-2 bg-white border-b border-[#EFEAE2] text-[11px] font-medium print:hidden">
            <span className={step === 1 ? 'text-[#8B1E24] font-semibold' : 'text-neutral-400'}>
              1. Address
            </span>
            <span className="text-neutral-300">/</span>
            <span className={step === 2 ? 'text-[#8B1E24] font-semibold' : 'text-neutral-400'}>
              2. Payment
            </span>
            <span className="text-neutral-300">/</span>
            <span className={step === 3 ? 'text-[#8B1E24] font-semibold' : 'text-neutral-400'}>
              3. Receipt PDF
            </span>
          </div>

          {/* BODY CONTENT AREA */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-7 print:overflow-visible print:p-0">
            {/* ==============================================
                STEPS 1 & 2: TWO-COLUMN CHECKOUT LAYOUT
               ============================================== */}
            {step < 3 && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Mobile Collapsible Bag Summary */}
                <div className="lg:hidden bg-[#FAF7F2] border border-[#E5E0D8] p-3.5">
                  <button
                    type="button"
                    onClick={() => setShowMobileSummary(!showMobileSummary)}
                    className="w-full flex items-center justify-between text-xs font-semibold text-[#1A1A1A] cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-[#8B1E24]" />
                      <span>
                        Order Summary ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 text-sm font-bold text-[#8B1E24]">
                      {formatPrice(finalPayable)}
                      {showMobileSummary ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {showMobileSummary && (
                    <div className="mt-3 pt-3 border-t border-[#E5E0D8] space-y-2.5 text-xs">
                      {cart.map((item) => (
                        <div key={item.id} className="flex justify-between gap-2">
                          <span className="text-neutral-700 truncate">
                            {item.quantity} &times; {item.product.name} ({item.size})
                          </span>
                          <span className="font-medium shrink-0">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-[#E5E0D8] space-y-1 text-neutral-600">
                        <div className="flex justify-between">
                          <span>Shipping</span>
                          <span>{shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}</span>
                        </div>
                        {couponDiscount > 0 && (
                          <div className="flex justify-between text-[#8B1E24]">
                            <span>Coupon ({couponCode})</span>
                            <span>-{formatPrice(couponDiscount)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* LEFT MAIN FORM (7 COLS) */}
                <div className="lg:col-span-7">
                  {/* STEP 1: ADDRESS & CONTACT DETAILS */}
                  {step === 1 && (
                    <form onSubmit={handleContinueToPayment} className="space-y-4">
                      <div className="border-b border-[#EFEAE2] pb-3">
                        <h2 className="font-sans text-lg font-semibold text-[#1A1A1A] tracking-tight flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-[#8B1E24]" />
                          <span>Delivery Address & Contact Details</span>
                        </h2>
                        <p className="text-xs text-[#696159] mt-0.5">
                          Enter recipient details for Sitapura express courier dispatch and receipt generation.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                            Recipient Full Name *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Priya Sharma"
                            value={shipping.fullName}
                            onChange={(e) => {
                              setShipping({ ...shipping, fullName: e.target.value });
                              setFieldErrors((p) => ({ ...p, fullName: '' }));
                            }}
                            className={`w-full px-3.5 py-2.5 bg-[#FAF7F2] border text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors ${fieldErrors.fullName
                                ? 'border-[#8B1E24] bg-[#FDF5F5]'
                                : 'border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white'
                              }`}
                          />
                          {fieldErrors.fullName && (
                            <p className="text-[11px] text-[#8B1E24] mt-1">{fieldErrors.fullName}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                            Mobile Number *
                          </label>
                          <input
                            type="tel"
                            placeholder="e.g. 9829012345"
                            value={shipping.phone}
                            onChange={(e) => {
                              setShipping({ ...shipping, phone: e.target.value });
                              setFieldErrors((p) => ({ ...p, phone: '' }));
                            }}
                            className={`w-full px-3.5 py-2.5 bg-[#FAF7F2] border text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors ${fieldErrors.phone
                                ? 'border-[#8B1E24] bg-[#FDF5F5]'
                                : 'border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white'
                              }`}
                          />
                          {fieldErrors.phone && (
                            <p className="text-[11px] text-[#8B1E24] mt-1">{fieldErrors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="text-xs">
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                          Email Address (For Order Receipt Copy) *
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. priya.sharma@gmail.com"
                          value={shipping.email}
                          onChange={(e) => {
                            setShipping({ ...shipping, email: e.target.value });
                            setFieldErrors((p) => ({ ...p, email: '' }));
                          }}
                          className={`w-full px-3.5 py-2.5 bg-[#FAF7F2] border text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors ${fieldErrors.email
                              ? 'border-[#8B1E24] bg-[#FDF5F5]'
                              : 'border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white'
                            }`}
                        />
                        {fieldErrors.email && (
                          <p className="text-[11px] text-[#8B1E24] mt-1">{fieldErrors.email}</p>
                        )}
                      </div>

                      <div className="text-xs">
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                          House / Flat No., Building & Street Address *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. B-42, Gaurav Tower Road, Malviya Nagar"
                          value={shipping.addressLine}
                          onChange={(e) => {
                            setShipping({ ...shipping, addressLine: e.target.value });
                            setFieldErrors((p) => ({ ...p, addressLine: '' }));
                          }}
                          className={`w-full px-3.5 py-2.5 bg-[#FAF7F2] border text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors ${fieldErrors.addressLine
                              ? 'border-[#8B1E24] bg-[#FDF5F5]'
                              : 'border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white'
                            }`}
                        />
                        {fieldErrors.addressLine && (
                          <p className="text-[11px] text-[#8B1E24] mt-1">{fieldErrors.addressLine}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                            Landmark / Colony (Optional)
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Near World Trade Park"
                            value={shipping.landmark}
                            onChange={(e) =>
                              setShipping({ ...shipping, landmark: e.target.value })
                            }
                            className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                            PIN Code *
                          </label>
                          <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            placeholder="e.g. 302017"
                            value={shipping.pincode}
                            onChange={(e) => {
                              setShipping({
                                ...shipping,
                                pincode: e.target.value.replace(/\D/g, '').slice(0, 6),
                              });
                              setFieldErrors((p) => ({ ...p, pincode: '' }));
                            }}
                            className={`w-full px-3.5 py-2.5 bg-[#FAF7F2] border text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors ${fieldErrors.pincode
                                ? 'border-[#8B1E24] bg-[#FDF5F5]'
                                : 'border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white'
                              }`}
                          />
                          {fieldErrors.pincode && (
                            <p className="text-[11px] text-[#8B1E24] mt-1">{fieldErrors.pincode}</p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                            City / Town *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Jaipur"
                            value={shipping.city}
                            onChange={(e) => {
                              setShipping({ ...shipping, city: e.target.value });
                              setFieldErrors((p) => ({ ...p, city: '' }));
                            }}
                            className={`w-full px-3.5 py-2.5 bg-[#FAF7F2] border text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors ${fieldErrors.city
                                ? 'border-[#8B1E24] bg-[#FDF5F5]'
                                : 'border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white'
                              }`}
                          />
                          {fieldErrors.city && (
                            <p className="text-[11px] text-[#8B1E24] mt-1">{fieldErrors.city}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#555555] mb-1">
                            State *
                          </label>
                          <select
                            value={shipping.state}
                            onChange={(e) => {
                              setShipping({ ...shipping, state: e.target.value });
                              setFieldErrors((p) => ({ ...p, state: '' }));
                            }}
                            className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5E0D8] focus:border-[#8B1E24] focus:bg-white text-sm sm:text-xs text-[#1A1A1A] outline-none transition-colors cursor-pointer"
                          >
                            {INDIAN_STATES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="w-full py-3.5 bg-[#8B1E24] hover:bg-[#70161C] text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <span>Continue to Payment Method</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  )}

                  {/* STEP 2: PAYMENT METHOD SELECTION */}
                  {step === 2 && (
                    <div className="space-y-5">
                      {/* Shipping Snapshot Strip */}
                      <div className="bg-[#FAF7F2] border border-[#E5E0D8] p-3.5 flex items-start justify-between gap-3 text-xs">
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-wider text-[#8B1E24] font-semibold block">
                            Delivering To
                          </span>
                          <div className="font-semibold text-[#1A1A1A] mt-0.5">
                            {shipping.fullName} &middot; {shipping.phone}
                          </div>
                          <div className="text-[#5C554E] mt-0.5 truncate">
                            {shipping.addressLine}, {shipping.city}, {shipping.state} -{' '}
                            {shipping.pincode}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="text-xs text-[#8B1E24] hover:underline font-medium shrink-0 cursor-pointer flex items-center gap-1"
                        >
                          <ArrowLeft className="w-3 h-3" />
                          <span>Edit</span>
                        </button>
                      </div>

                      <div className="border-b border-[#EFEAE2] pb-2.5">
                        <h2 className="font-sans text-lg font-semibold text-[#1A1A1A] tracking-tight flex items-center gap-2">
                          <CreditCard className="w-4 h-4 text-[#8B1E24]" />
                          <span>Select Payment Method</span>
                        </h2>
                        <p className="text-xs text-[#696159] mt-0.5">
                          Choose your preferred payment option to confirm your Sitapura order.
                        </p>
                      </div>

                      {/* Payment Option Cards */}
                      <div className="space-y-2.5 text-xs">
                        {/* OPTION 1: UPI */}
                        <div
                          className={`border transition-colors ${paymentMethod === 'Prepaid UPI'
                              ? 'border-[#8B1E24] bg-[#FDFBF8]'
                              : 'border-[#E5E0D8] bg-white hover:border-neutral-400'
                            }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentMethod('Prepaid UPI');
                              setPaymentError('');
                            }}
                            className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'Prepaid UPI'
                                    ? 'border-[#8B1E24]'
                                    : 'border-neutral-400'
                                  }`}
                              >
                                {paymentMethod === 'Prepaid UPI' && (
                                  <div className="w-2 h-2 rounded-full bg-[#8B1E24]" />
                                )}
                              </div>
                              <Smartphone className="w-4 h-4 text-[#8B1E24]" />
                              <div>
                                <div className="font-semibold text-[#1A1A1A]">
                                  UPI (GPay, PhonePe, Paytm, BHIM)
                                </div>
                                <div className="text-[11px] text-[#696159]">
                                  Instant confirmation &middot; Zero extra convenience charges
                                </div>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 bg-[#EAF3ED] text-[#1E5C35] text-[10px] font-semibold uppercase tracking-wider">
                              Fastest
                            </span>
                          </button>

                          {paymentMethod === 'Prepaid UPI' && (
                            <div className="px-4 pb-4 pt-1 border-t border-[#F0EAE1] space-y-3">
                              <div className="flex gap-2 pt-2">
                                <button
                                  type="button"
                                  onClick={() => setUpiMode('app')}
                                  className={`px-3 py-1.5 border text-[11px] font-medium cursor-pointer ${upiMode === 'app'
                                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                                      : 'bg-white text-neutral-700 border-[#E5E0D8]'
                                    }`}
                                >
                                  Choose UPI App
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setUpiMode('id')}
                                  className={`px-3 py-1.5 border text-[11px] font-medium cursor-pointer ${upiMode === 'id'
                                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                                      : 'bg-white text-neutral-700 border-[#E5E0D8]'
                                    }`}
                                >
                                  Enter UPI ID / VPA
                                </button>
                              </div>

                              {upiMode === 'app' ? (
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                  {(['Google Pay', 'PhonePe', 'Paytm', 'BHIM'] as const).map(
                                    (app) => (
                                      <button
                                        key={app}
                                        type="button"
                                        onClick={() => setUpiApp(app)}
                                        className={`py-2 px-3 border text-center font-medium cursor-pointer transition-colors ${upiApp === app
                                            ? 'border-[#8B1E24] bg-white text-[#8B1E24] ring-1 ring-[#8B1E24]'
                                            : 'border-[#E5E0D8] bg-white text-neutral-700 hover:border-neutral-400'
                                          }`}
                                      >
                                        {app}
                                      </button>
                                    )
                                  )}
                                </div>
                              ) : (
                                <div>
                                  <input
                                    type="text"
                                    placeholder="e.g. yourname@okicici or 9829012345@ybl"
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    className="w-full px-3 py-2 bg-white border border-[#E5E0D8] focus:border-[#8B1E24] text-xs outline-none"
                                  />
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* OPTION 2: CREDIT / DEBIT CARD */}
                        <div
                          className={`border transition-colors ${paymentMethod === 'Credit / Debit Card'
                              ? 'border-[#8B1E24] bg-[#FDFBF8]'
                              : 'border-[#E5E0D8] bg-white hover:border-neutral-400'
                            }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentMethod('Credit / Debit Card');
                              setPaymentError('');
                            }}
                            className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'Credit / Debit Card'
                                    ? 'border-[#8B1E24]'
                                    : 'border-neutral-400'
                                  }`}
                              >
                                {paymentMethod === 'Credit / Debit Card' && (
                                  <div className="w-2 h-2 rounded-full bg-[#8B1E24]" />
                                )}
                              </div>
                              <CreditCard className="w-4 h-4 text-[#8B1E24]" />
                              <div>
                                <div className="font-semibold text-[#1A1A1A]">
                                  Credit / Debit Card
                                </div>
                                <div className="text-[11px] text-[#696159]">
                                  Visa, Mastercard, RuPay &amp; American Express
                                </div>
                              </div>
                            </div>
                          </button>

                          {paymentMethod === 'Credit / Debit Card' && (
                            <div className="px-4 pb-4 pt-3 border-t border-[#F0EAE1] space-y-3">
                              <input
                                type="text"
                                inputMode="numeric"
                                placeholder="Card Number (XXXX XXXX XXXX XXXX)"
                                value={cardDetails.number}
                                onChange={(e) =>
                                  setCardDetails({
                                    ...cardDetails,
                                    number: formatCardNumber(e.target.value),
                                  })
                                }
                                className="w-full px-3 py-2 bg-white border border-[#E5E0D8] focus:border-[#8B1E24] text-xs outline-none"
                              />
                              <input
                                type="text"
                                placeholder="Name on Card"
                                value={cardDetails.holder}
                                onChange={(e) =>
                                  setCardDetails({ ...cardDetails, holder: e.target.value })
                                }
                                className="w-full px-3 py-2 bg-white border border-[#E5E0D8] focus:border-[#8B1E24] text-xs outline-none"
                              />
                              <div className="grid grid-cols-2 gap-2.5">
                                <input
                                  type="text"
                                  inputMode="numeric"
                                  placeholder="Expiry (MM/YY)"
                                  maxLength={5}
                                  value={cardDetails.expiry}
                                  onChange={(e) =>
                                    setCardDetails({
                                      ...cardDetails,
                                      expiry: formatExpiry(e.target.value),
                                    })
                                  }
                                  className="w-full px-3 py-2 bg-white border border-[#E5E0D8] focus:border-[#8B1E24] text-xs outline-none"
                                />
                                <input
                                  type="password"
                                  inputMode="numeric"
                                  placeholder="CVV"
                                  maxLength={4}
                                  value={cardDetails.cvv}
                                  onChange={(e) =>
                                    setCardDetails({
                                      ...cardDetails,
                                      cvv: e.target.value.replace(/\D/g, '').slice(0, 4),
                                    })
                                  }
                                  className="w-full px-3 py-2 bg-white border border-[#E5E0D8] focus:border-[#8B1E24] text-xs outline-none"
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        {/* OPTION 3: NET BANKING */}
                        <div
                          className={`border transition-colors ${paymentMethod === 'Net Banking'
                              ? 'border-[#8B1E24] bg-[#FDFBF8]'
                              : 'border-[#E5E0D8] bg-white hover:border-neutral-400'
                            }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentMethod('Net Banking');
                              setPaymentError('');
                            }}
                            className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'Net Banking'
                                    ? 'border-[#8B1E24]'
                                    : 'border-neutral-400'
                                  }`}
                              >
                                {paymentMethod === 'Net Banking' && (
                                  <div className="w-2 h-2 rounded-full bg-[#8B1E24]" />
                                )}
                              </div>
                              <Building2 className="w-4 h-4 text-[#8B1E24]" />
                              <div>
                                <div className="font-semibold text-[#1A1A1A]">Net Banking</div>
                                <div className="text-[11px] text-[#696159]">
                                  Direct login to HDFC, ICICI, SBI, Axis &amp; all major banks
                                </div>
                              </div>
                            </div>
                          </button>

                          {paymentMethod === 'Net Banking' && (
                            <div className="px-4 pb-4 pt-3 border-t border-[#F0EAE1]">
                              <select
                                value={netBankingBank}
                                onChange={(e) => setNetBankingBank(e.target.value)}
                                className="w-full px-3 py-2 bg-white border border-[#E5E0D8] focus:border-[#8B1E24] text-xs outline-none cursor-pointer"
                              >
                                {POPULAR_BANKS.map((bank) => (
                                  <option key={bank} value={bank}>
                                    {bank}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                        </div>

                        {/* OPTION 4: CASH ON DELIVERY */}
                        <div
                          className={`border transition-colors ${paymentMethod === 'Cash on Delivery (COD)'
                              ? 'border-[#8B1E24] bg-[#FDFBF8]'
                              : 'border-[#E5E0D8] bg-white hover:border-neutral-400'
                            }`}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentMethod('Cash on Delivery (COD)');
                              setPaymentError('');
                            }}
                            className="w-full p-4 flex items-center justify-between text-left cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === 'Cash on Delivery (COD)'
                                    ? 'border-[#8B1E24]'
                                    : 'border-neutral-400'
                                  }`}
                              >
                                {paymentMethod === 'Cash on Delivery (COD)' && (
                                  <div className="w-2 h-2 rounded-full bg-[#8B1E24]" />
                                )}
                              </div>
                              <Banknote className="w-4 h-4 text-[#8B1E24]" />
                              <div>
                                <div className="font-semibold text-[#1A1A1A]">
                                  Cash on Delivery (COD)
                                </div>
                                <div className="text-[11px] text-[#696159]">
                                  Pay via Cash or UPI when our courier reaches your doorstep
                                </div>
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>

                      {paymentError && (
                        <div className="p-3 bg-[#FDF0F1] border border-[#F2C4C8] text-[#8B1E24] text-xs flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{paymentError}</span>
                        </div>
                      )}

                      <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="sm:w-1/3 py-3.5 bg-white border border-[#DCD5C9] hover:border-black text-[#1A1A1A] text-xs uppercase tracking-wider font-semibold transition-colors cursor-pointer"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={handlePlaceOrder}
                          disabled={isPlacingOrder}
                          className="flex-1 py-3.5 bg-[#8B1E24] hover:bg-[#70161C] disabled:opacity-70 text-white text-xs uppercase tracking-[0.16em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                        >
                          {isPlacingOrder ? (
                            <span>Confirming Order &amp; Preparing Receipt...</span>
                          ) : (
                            <>
                              <span>
                                {paymentMethod === 'Cash on Delivery (COD)'
                                  ? `Confirm COD Order • ${formatPrice(finalPayable)}`
                                  : `Pay & Place Order • ${formatPrice(finalPayable)}`}
                              </span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* RIGHT SIDEBAR: ORDER SUMMARY (5 COLS, DESKTOP) */}
                <div className="hidden lg:block lg:col-span-5 bg-[#FAF7F2] border border-[#E5E0D8] p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-3">
                    <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#1A1A1A]">
                      Order Summary ({cartCount})
                    </h3>
                    <span className="text-[11px] text-[#736B63]">Sitapura Direct</span>
                  </div>

                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-3 items-start text-xs">
                        <div className="relative w-12 h-16 bg-white border border-[#E5E0D8] shrink-0 overflow-hidden">
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            sizes="48px"
                            className="object-cover object-top"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-[#1A1A1A] line-clamp-2 leading-snug">
                            {item.product.name}
                          </div>
                          <div className="text-[11px] text-[#736B63] mt-0.5">
                            Size {item.size} &middot; Qty {item.quantity}
                          </div>
                        </div>
                        <div className="font-semibold text-[#1A1A1A] shrink-0">
                          {formatPrice(item.product.price * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#E5E0D8] pt-3 space-y-2 text-xs text-[#5C554E]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-medium text-[#1A1A1A]">
                        {formatPrice(cartSubtotal)}
                      </span>
                    </div>
                    {couponDiscount > 0 && (
                      <div className="flex justify-between text-[#8B1E24] font-medium">
                        <span>Coupon ({couponCode})</span>
                        <span>-{formatPrice(couponDiscount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Express Shipping</span>
                      <span className="font-medium text-[#1A1A1A]">
                        {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#1A1A1A] pt-2.5 border-t border-[#E5E0D8]">
                      <span>Total Payable</span>
                      <span className="text-[#8B1E24]">{formatPrice(finalPayable)}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#E5E0D8] flex items-center gap-2 text-[11px] text-[#696159]">
                    <Truck className="w-4 h-4 text-[#8B1E24] shrink-0" />
                    <span>Free 7-day doorstep exchange from Sitapura, Jaipur.</span>
                  </div>
                </div>
              </div>
            )}

            {/* ==============================================
                STEP 3: ORDER CONFIRMED & DOWNLOADABLE PDF RECEIPT
               ============================================== */}
            {step === 3 && placedOrder && (
              <div className="space-y-6">
                {/* Confirmation Banner */}
                <div className="bg-[#EAF3ED] border border-[#CDE3D5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#1E5C35] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="font-sans text-base sm:text-lg font-semibold text-[#1A1A1A]">
                        Order Confirmed! Reference: {placedOrder.id}
                      </h2>
                      <p className="text-xs text-[#2D5E3C] mt-0.5">
                        Thank you, <strong>{placedOrder.customerName}</strong>. Your handcrafted parcel is scheduled for Sitapura Jaipur dispatch.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      disabled={isDownloadingPdf}
                      className="px-4 py-2.5 bg-[#8B1E24] hover:bg-[#70161C] text-white text-xs uppercase tracking-wider font-semibold flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>
                        {isDownloadingPdf ? 'Generating PDF...' : 'Download PDF Receipt'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-3.5 py-2.5 bg-white border border-[#DCD5C9] hover:border-black text-[#1A1A1A] text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print</span>
                    </button>
                  </div>
                </div>

                {/* Crisp On-Screen Official Order Receipt Preview */}
                <div
                  id="checkout-receipt-printable"
                  className="border border-[#DCD5C9] bg-white p-5 sm:p-8 space-y-6"
                >
                  {/* Invoice Top Row */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#E5E0D8] pb-5">
                    <div className="flex items-start gap-3">
                      <div className="relative w-10 h-10 shrink-0">
                        <Image
                          src="/brand_assets/logo.png"
                          alt="Abhivyakti India Logo"
                          fill
                          sizes="40px"
                          className="object-contain"
                        />
                      </div>
                      <div className="text-xs">
                        <div className="font-bold text-sm tracking-[0.14em] uppercase text-[#1A1A1A]">
                          ABHIVYAKTI INDIA
                        </div>
                        <div className="text-[11px] text-[#696159] mt-0.5">
                          H-1/901, RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan
                        </div>
                        <div className="text-[11px] text-[#696159]">
                          GSTIN: 08AABCA1234F1Z5 &middot; +91-9462593057
                        </div>
                      </div>
                    </div>

                    <div className="sm:text-right text-xs">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#8B1E24]">
                        ORDER RECEIPT / TAX INVOICE
                      </div>
                      <div className="font-semibold text-[#1A1A1A] mt-1">
                        Order ID: {placedOrder.id}
                      </div>
                      <div className="text-[#696159]">Date: {placedOrder.date}</div>
                      <div className="text-[#696159]">AWB: {placedOrder.awb}</div>
                    </div>
                  </div>

                  {/* Consignee & Payment Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="bg-[#FAF7F2] border border-[#E5E0D8] p-4 space-y-1">
                      <div className="text-[10px] uppercase tracking-wider text-[#8B1E24] font-semibold">
                        Bill To &amp; Ship To
                      </div>
                      <div className="font-semibold text-sm text-[#1A1A1A]">
                        {placedOrder.customerName}
                      </div>
                      <div className="text-[#4A443E]">{placedOrder.shippingAddress}</div>
                      <div className="font-medium text-[#1A1A1A]">{placedOrder.cityStatePin}</div>
                      <div className="text-[#5C554E] pt-1">
                        Mobile: {placedOrder.customerPhone}
                        {placedOrder.customerEmail ? ` • ${placedOrder.customerEmail}` : ''}
                      </div>
                    </div>

                    <div className="bg-[#FAF7F2] border border-[#E5E0D8] p-4 space-y-1.5">
                      <div className="text-[10px] uppercase tracking-wider text-[#8B1E24] font-semibold">
                        Payment &amp; Fulfillment Summary
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#696159]">Payment Mode:</span>
                        <span className="font-semibold text-[#1A1A1A]">
                          {placedOrder.paymentMethod}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#696159]">Payment Status:</span>
                        <span
                          className={`font-semibold ${placedOrder.paymentMethod === 'Cash on Delivery (COD)'
                              ? 'text-[#8C5E14]'
                              : 'text-[#1E5C35]'
                            }`}
                        >
                          {placedOrder.paymentStatus}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#696159]">Order Status:</span>
                        <span className="font-semibold text-[#1A1A1A]">{placedOrder.status}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#696159]">Dispatch Origin:</span>
                        <span className="font-medium text-[#1A1A1A]">Sitapura, Jaipur</span>
                      </div>
                    </div>
                  </div>

                  {/* Line Items Table */}
                  <div className="border border-[#E5E0D8] overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-[#1A1A1A] text-white text-[10px] uppercase tracking-wider">
                          <th className="p-3">#</th>
                          <th className="p-3">Garment &amp; SKU</th>
                          <th className="p-3">Size / Color</th>
                          <th className="p-3 text-right">Qty</th>
                          <th className="p-3 text-right">Rate</th>
                          <th className="p-3 text-right">Amount</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#EFEAE2]">
                        {(placedOrder.items || []).map((item, idx) => (
                          <tr key={`${item.productId}-${item.size}-${idx}`}>
                            <td className="p-3 text-[#736B63]">{idx + 1}</td>
                            <td className="p-3">
                              <div className="font-medium text-[#1A1A1A]">{item.name}</div>
                              <div className="text-[11px] text-[#736B63]">SKU: {item.sku}</div>
                            </td>
                            <td className="p-3 text-[#4A443E]">
                              {item.size} / {item.color}
                            </td>
                            <td className="p-3 text-right">{item.quantity}</td>
                            <td className="p-3 text-right">{formatPrice(item.price)}</td>
                            <td className="p-3 text-right font-semibold text-[#1A1A1A]">
                              {formatPrice(item.price * item.quantity)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals Summary */}
                  <div className="flex justify-end">
                    <div className="w-full sm:w-72 space-y-2 text-xs">
                      <div className="flex justify-between text-[#5C554E]">
                        <span>Items Subtotal</span>
                        <span>{formatPrice(placedOrder.subtotal ?? placedOrder.totalAmount)}</span>
                      </div>
                      {(placedOrder.discountAmount ?? 0) > 0 && (
                        <div className="flex justify-between text-[#8B1E24] font-medium">
                          <span>Coupon Discount ({placedOrder.couponCode})</span>
                          <span>-{formatPrice(placedOrder.discountAmount || 0)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-[#5C554E]">
                        <span>Express Shipping</span>
                        <span>
                          {(placedOrder.shippingFee ?? 0) === 0
                            ? 'FREE'
                            : formatPrice(placedOrder.shippingFee || 0)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[#5C554E]">
                        <span>GST (5% Apparel Included)</span>
                        <span>
                          {formatPrice(
                            Math.round(placedOrder.totalAmount - placedOrder.totalAmount / 1.05)
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-[#1A1A1A] pt-2.5 border-t border-[#DCD5C9]">
                        <span>Grand Total</span>
                        <span className="text-[#8B1E24]">
                          {formatPrice(placedOrder.totalAmount)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 print:hidden">
                  <Link
                    href={`/track-order?id=${placedOrder.id}`}
                    onClick={handleCloseModal}
                    className="w-full sm:w-auto px-5 py-2.5 border border-[#DCD5C9] hover:border-black text-[#1A1A1A] text-xs uppercase tracking-wider font-medium text-center transition-colors"
                  >
                    Track This Order &rarr;
                  </Link>
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="w-full sm:w-auto px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#8B1E24] text-white text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
