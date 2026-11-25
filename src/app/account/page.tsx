'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useShop } from '@/context/ShopContext';
import { CustomerOrder } from '@/types';
import {
  ChevronRight,
  User,
  Package,
  MapPin,
  Heart,
  Settings,
  LogOut,
  Truck,
  ShieldCheck,
  Plus,
  Trash2,
  ArrowRight,
  Clock,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';

export default function AccountPage() {
  const { user, login, logout, openAuthModal, wishlist, openWishlist, formatPrice, showToast } =
    useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'wishlist' | 'settings'>(
    'orders'
  );

  // Saved addresses state
  const [addresses, setAddresses] = useState([
    {
      id: 'addr-1',
      fullName: user ? user.name : 'Priya Sharma',
      addressLine: 'B-42, Gaurav Tower Road, Malviya Nagar',
      city: 'Jaipur',
      state: 'Rajasthan',
      pincode: '302017',
      phone: '+91 98290 12345',
      isDefault: true,
    },
    {
      id: 'addr-2',
      fullName: user ? user.name : 'Priya Sharma',
      addressLine: 'Flat 402, Lotus Residency, Vasant Kunj',
      city: 'New Delhi',
      state: 'Delhi',
      pincode: '110070',
      phone: '+91 98290 12345',
      isDefault: false,
    },
  ]);

  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddr, setNewAddr] = useState({
    fullName: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
    phone: '',
  });

  // Authentic Jaipur atelier mock orders
  const orders: CustomerOrder[] = [
    {
      id: 'ABH-10492',
      date: '23 November 2026',
      itemsCount: 1,
      totalAmount: 1499,
      status: 'In Transit',
      productName: 'Women Ivory & Azure Cutwork Lace Tiered Dress',
      productImage: '/brand_assets/catalog_02.jpg',
      size: 'M',
      awb: 'DEL-JPR-9281749',
    },
    {
      id: 'ABH-10381',
      date: '14 November 2026',
      itemsCount: 1,
      totalAmount: 899,
      status: 'Delivered',
      productName: 'Rani Pink Embroidered Boho Tunic Dress',
      productImage: '/brand_assets/catalog_01.jpg',
      size: 'L',
      awb: 'BLU-JPR-4198270',
    },
    {
      id: 'ABH-10255',
      date: '28 October 2026',
      itemsCount: 1,
      totalAmount: 1399,
      status: 'Delivered',
      productName: 'Indigo Dabu Print Pleated Shirt Dress',
      productImage: '/brand_assets/catalog_07.jpg',
      size: 'M',
      awb: 'DEL-JPR-7182934',
    },
  ];

  const handleDemoSignIn = () => {
    login('priya.sharma@gmail.com', 'Priya Sharma');
  };

  const handleAddAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAddr.fullName || !newAddr.addressLine || !newAddr.pincode) {
      showToast('Please fill out all address fields', 'info');
      return;
    }
    setAddresses([
      ...addresses,
      {
        id: 'addr-' + Date.now(),
        ...newAddr,
        isDefault: false,
      },
    ]);
    setShowAddAddress(false);
    setNewAddr({ fullName: '', addressLine: '', city: '', state: '', pincode: '', phone: '' });
    showToast('Delivery address saved successfully', 'success');
  };

  const handleDeleteAddress = (id: string) => {
    setAddresses(addresses.filter((a) => a.id !== id));
    showToast('Address removed', 'info');
  };

  return (
    <div className="bg-white min-h-screen">
      {/* 1. BREADCRUMBS & TOP BAR */}
      <div className="border-b border-[#EAE2D5] bg-[#FAF7F2] py-8 sm:py-12">
        <div className="max-w-[1180px] mx-auto px-6 md:px-12">
          <nav className="flex items-center gap-1.5 text-xs text-neutral-500 font-light mb-3">
            <Link href="/" className="hover:text-[#8B1E24]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-900 font-normal">Customer Profile</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-1.5">
                SITAPURA ATELIER CLIENT DESK
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal tracking-tight">
                {user ? `Namaste, ${user.name}` : 'Atelier Customer Dashboard'}
              </h1>
              <p className="text-xs sm:text-sm text-neutral-600 font-light mt-1.5 max-w-xl">
                {user
                  ? `Sitapura Priority Member • Member ID: ${user.id}`
                  : 'Sign in to access your Sitapura loom dispatches, view order invoices, and manage doorstep exchanges.'}
              </p>
            </div>

            {user && (
              <button
                onClick={logout}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-neutral-300 hover:border-black text-neutral-800 text-xs uppercase tracking-wider font-medium transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
              >
                <LogOut className="w-3.5 h-3.5 text-neutral-500" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. MAIN SECTION */}
      <div className="max-w-[1180px] mx-auto px-6 md:px-12 py-12 sm:py-16">
        {!user ? (
          /* ========================================================
             GATEKEEPER VIEW (IF VISITING /account WHILE SIGNED OUT)
             ======================================================== */
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-8 sm:p-14 space-y-6">
              <div className="w-14 h-14 rounded-full bg-white border border-[#E0D5C3] text-[#7A1C24] flex items-center justify-center mx-auto shadow-xs">
                <User className="w-7 h-7 stroke-[1.5]" />
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block mb-2">
                  CLIENT IDENTIFICATION REQUIRED
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                  Sign In to View Your Profile
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 font-light mt-2 max-w-md mx-auto leading-relaxed">
                  Please sign in or register to access your active consignment tracking, saved measurement profiles, and doorstep exchange requests.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                >
                  Sign In (Pop-up)
                </button>
                <button
                  onClick={() => openAuthModal('signup')}
                  className="w-full sm:w-auto px-8 py-3.5 border border-neutral-300 hover:border-black text-neutral-900 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                >
                  Create Account
                </button>
              </div>

              <div className="pt-4 border-t border-[#DFD2B8]">
                <button
                  type="button"
                  onClick={handleDemoSignIn}
                  className="text-xs text-[#7A1C24] hover:underline font-medium uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  <span>Quick Demo Sign-In as Priya Sharma</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Guest Consignment Lookup */}
            <div className="border border-neutral-200 bg-white p-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                  Track a Guest Order
                </h4>
                <p className="text-xs text-neutral-500 font-light mt-0.5">
                  Placed an order without an account? Enter your Order ID on our guest tracking desk.
                </p>
              </div>
              <Link
                href="/track-order"
                className="px-5 py-2.5 border border-neutral-300 hover:border-black text-neutral-800 text-xs uppercase tracking-wider font-medium transition-colors shrink-0 text-center"
              >
                Track Guest Order →
              </Link>
            </div>
          </div>
        ) : (
          /* ========================================================
             AUTHENTICATED MEMBER DASHBOARD
             ======================================================== */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left">
            {/* Left Column: Navigation Sidebar (3 Cols) */}
            <aside className="lg:col-span-3 border border-neutral-200 bg-white">
              <div className="p-5 border-b border-neutral-100 bg-[#FAF7F2]">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-[#8B1E24] text-white flex items-center justify-center text-sm font-semibold uppercase">
                      {user.name.charAt(0)}
                    </div>
                    <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-base text-neutral-900 font-normal truncate">
                      {user.name}
                    </h3>
                    <span className="text-[10px] text-emerald-700 font-medium uppercase tracking-wider block">
                      Active Member
                    </span>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-neutral-100 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className={`w-full p-4 text-left flex items-center justify-between font-medium transition-colors cursor-pointer ${
                    activeTab === 'orders'
                      ? 'bg-[#FAF7F2] text-[#7A1C24] border-l-2 border-[#7A1C24]'
                      : 'text-neutral-700 hover:text-black'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Package className="w-4 h-4 text-neutral-500" />
                    <span>My Orders ({orders.length})</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full p-4 text-left flex items-center justify-between font-medium transition-colors cursor-pointer ${
                    activeTab === 'addresses'
                      ? 'bg-[#FAF7F2] text-[#7A1C24] border-l-2 border-[#7A1C24]'
                      : 'text-neutral-700 hover:text-black'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-neutral-500" />
                    <span>Saved Addresses ({addresses.length})</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full p-4 text-left flex items-center justify-between font-medium transition-colors cursor-pointer ${
                    activeTab === 'wishlist'
                      ? 'bg-[#FAF7F2] text-[#7A1C24] border-l-2 border-[#7A1C24]'
                      : 'text-neutral-700 hover:text-black'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Heart className="w-4 h-4 text-neutral-500" />
                    <span>Saved Favorites ({wishlist.length})</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('settings')}
                  className={`w-full p-4 text-left flex items-center justify-between font-medium transition-colors cursor-pointer ${
                    activeTab === 'settings'
                      ? 'bg-[#FAF7F2] text-[#7A1C24] border-l-2 border-[#7A1C24]'
                      : 'text-neutral-700 hover:text-black'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Settings className="w-4 h-4 text-neutral-500" />
                    <span>Profile & Security</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                </button>
              </div>

              <div className="p-4 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={logout}
                  className="w-full py-2.5 border border-neutral-200 hover:border-black text-neutral-700 text-[11px] uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3 h-3 text-neutral-400" />
                  <span>Sign Out</span>
                </button>
              </div>
            </aside>

            {/* Right Column: Tab Panels (9 Cols) */}
            <div className="lg:col-span-9 space-y-6">
              {/* TAB 1: ORDER HISTORY */}
              {activeTab === 'orders' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                    <div>
                      <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                        Your Order History
                      </h3>
                      <p className="text-xs text-neutral-500 font-light mt-0.5">
                        Track Sitapura factory dispatches and request doorstep exchanges.
                      </p>
                    </div>
                    <Link
                      href="/track-order"
                      className="text-xs text-[#7A1C24] hover:underline uppercase tracking-wider font-semibold hidden sm:inline"
                    >
                      Live Tracking Desk →
                    </Link>
                  </div>

                  <div className="space-y-4">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="border border-neutral-200 bg-white p-5 sm:p-6 space-y-4"
                      >
                        {/* Order Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 border-b border-neutral-100 gap-2">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-sm font-semibold text-neutral-900">
                              {ord.id}
                            </span>
                            <span className="text-neutral-300">•</span>
                            <span className="text-xs text-neutral-500 font-light">
                              {ord.date}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold ${
                                ord.status === 'In Transit'
                                  ? 'bg-amber-50 text-amber-800 border border-amber-200'
                                  : ord.status === 'Delivered'
                                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                  : 'bg-neutral-100 text-neutral-700'
                              }`}
                            >
                              {ord.status}
                            </span>
                            <span className="text-sm font-semibold text-neutral-900 font-mono">
                              {formatPrice(ord.totalAmount)}
                            </span>
                          </div>
                        </div>

                        {/* Order Item Details */}
                        <div className="flex gap-4 items-center">
                          <div className="relative w-16 h-20 bg-neutral-100 shrink-0 border border-neutral-200 overflow-hidden">
                            <Image
                              src={ord.productImage}
                              alt={ord.productName}
                              fill
                              sizes="64px"
                              className="object-cover object-top"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-medium text-neutral-900 leading-snug">
                              {ord.productName}
                            </h4>
                            <div className="flex items-center gap-3 text-xs text-neutral-500 font-light mt-1">
                              <span>Size: <strong className="font-mono text-neutral-800">{ord.size}</strong></span>
                              <span>•</span>
                              <span>AWB: <strong className="font-mono text-neutral-800">{ord.awb}</strong></span>
                            </div>
                          </div>
                        </div>

                        {/* Order Actions */}
                        <div className="pt-3 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
                          <div className="text-[11px] text-neutral-500 font-light">
                            {ord.status === 'In Transit'
                              ? 'Arriving tomorrow via Delhivery Air Cargo'
                              : 'Delivered • 7-Day Doorstep Exchange Window Open'}
                          </div>

                          <div className="flex items-center gap-2">
                            <Link
                              href="/track-order"
                              className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-[11px] uppercase tracking-wider font-medium transition-colors"
                            >
                              Track Consignment
                            </Link>
                            <Link
                              href="/returns"
                              className="px-4 py-2 border border-neutral-300 hover:border-black text-neutral-800 text-[11px] uppercase tracking-wider font-medium transition-colors"
                            >
                              Exchange / Return
                            </Link>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: SAVED ADDRESSES */}
              {activeTab === 'addresses' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                    <div>
                      <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                        Delivery Addresses
                      </h3>
                      <p className="text-xs text-neutral-500 font-light mt-0.5">
                        Manage saved home and boutique delivery addresses.
                      </p>
                    </div>

                    {!showAddAddress && (
                      <button
                        onClick={() => setShowAddAddress(true)}
                        className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-wider font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add New Address</span>
                      </button>
                    )}
                  </div>

                  {showAddAddress && (
                    <form
                      onSubmit={handleAddAddressSubmit}
                      className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 space-y-4"
                    >
                      <h4 className="font-serif text-lg text-neutral-900 font-normal">
                        New Delivery Destination
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="border-b border-neutral-300 pb-1.5">
                          <label className="text-[10px] uppercase text-neutral-400 block mb-1">
                            Recipient Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Priya Sharma"
                            value={newAddr.fullName}
                            onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })}
                            className="w-full bg-transparent text-sm text-neutral-900 focus:outline-none"
                          />
                        </div>

                        <div className="border-b border-neutral-300 pb-1.5">
                          <label className="text-[10px] uppercase text-neutral-400 block mb-1">
                            Contact Phone *
                          </label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +91 98290 12345"
                            value={newAddr.phone}
                            onChange={(e) => setNewAddr({ ...newAddr, phone: e.target.value })}
                            className="w-full bg-transparent text-sm text-neutral-900 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="border-b border-neutral-300 pb-1.5">
                        <label className="text-[10px] uppercase text-neutral-400 block mb-1">
                          Street Address, House/Flat No, Landmark *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. B-42, Gaurav Tower Road, Malviya Nagar"
                          value={newAddr.addressLine}
                          onChange={(e) => setNewAddr({ ...newAddr, addressLine: e.target.value })}
                          className="w-full bg-transparent text-sm text-neutral-900 focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="border-b border-neutral-300 pb-1.5">
                          <label className="text-[10px] uppercase text-neutral-400 block mb-1">
                            City *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Jaipur"
                            value={newAddr.city}
                            onChange={(e) => setNewAddr({ ...newAddr, city: e.target.value })}
                            className="w-full bg-transparent text-sm text-neutral-900 focus:outline-none"
                          />
                        </div>

                        <div className="border-b border-neutral-300 pb-1.5">
                          <label className="text-[10px] uppercase text-neutral-400 block mb-1">
                            State *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Rajasthan"
                            value={newAddr.state}
                            onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })}
                            className="w-full bg-transparent text-sm text-neutral-900 focus:outline-none"
                          />
                        </div>

                        <div className="border-b border-neutral-300 pb-1.5">
                          <label className="text-[10px] uppercase text-neutral-400 block mb-1">
                            6-Digit PIN Code *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={6}
                            placeholder="302017"
                            value={newAddr.pincode}
                            onChange={(e) => setNewAddr({ ...newAddr, pincode: e.target.value })}
                            className="w-full bg-transparent text-sm text-neutral-900 focus:outline-none font-mono"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <button
                          type="submit"
                          className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                        >
                          Save Address
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAddAddress(false)}
                          className="px-6 py-2.5 border border-neutral-300 text-neutral-700 text-xs uppercase tracking-wider font-medium hover:border-black"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className={`border p-5 relative bg-white ${
                          addr.isDefault ? 'border-[#7A1C24] bg-[#FAF7F2]/40' : 'border-neutral-200'
                        }`}
                      >
                        {addr.isDefault && (
                          <span className="bg-[#7A1C24] text-white text-[9px] uppercase tracking-wider px-2 py-0.5 font-medium absolute top-4 right-4">
                            Default Address
                          </span>
                        )}

                        <h4 className="font-serif text-base text-neutral-900 font-normal">
                          {addr.fullName}
                        </h4>
                        <p className="text-xs text-neutral-600 font-light mt-1.5 leading-relaxed">
                          {addr.addressLine}
                          <br />
                          {addr.city}, {addr.state} -{' '}
                          <strong className="font-mono font-medium text-neutral-900">
                            {addr.pincode}
                          </strong>
                        </p>
                        <span className="text-xs text-neutral-500 font-mono block mt-2">
                          Phone: {addr.phone}
                        </span>

                        <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                          <button
                            onClick={() => showToast('Address set as primary checkout default', 'success')}
                            className="text-[11px] text-[#7A1C24] hover:underline uppercase font-medium"
                          >
                            Set As Default
                          </button>
                          <button
                            onClick={() => handleDeleteAddress(addr.id)}
                            className="p-1 text-neutral-400 hover:text-red-700"
                            aria-label="Delete Address"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: WISHLIST */}
              {activeTab === 'wishlist' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
                    <div>
                      <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                        Saved Wishlist
                      </h3>
                      <p className="text-xs text-neutral-500 font-light mt-0.5">
                        Your saved Jaipur silhouettes and favorites.
                      </p>
                    </div>

                    <button
                      onClick={openWishlist}
                      className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-wider font-medium transition-colors"
                    >
                      Open Wishlist Drawer
                    </button>
                  </div>

                  <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-8 text-center space-y-3">
                    <Heart className="w-8 h-8 text-[#7A1C24] mx-auto stroke-[1.5]" />
                    <h4 className="font-serif text-xl text-neutral-900 font-normal">
                      You Have {wishlist.length} Items Saved
                    </h4>
                    <p className="text-xs text-neutral-600 font-light max-w-md mx-auto">
                      Items in your wishlist remain saved across visits. Explore our complete collection to discover more authentic hand-block prints.
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/collections/all"
                        className="inline-block px-6 py-2.5 bg-[#1A1A1A] text-white text-xs uppercase tracking-wider hover:bg-[#7A1C24] transition-colors"
                      >
                        Explore Collections
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: PROFILE & SETTINGS */}
              {activeTab === 'settings' && (
                <div className="space-y-6">
                  <div className="pb-3 border-b border-neutral-200">
                    <h3 className="font-serif text-2xl text-neutral-900 font-normal">
                      Profile & Communication Preferences
                    </h3>
                    <p className="text-xs text-neutral-500 font-light mt-0.5">
                      Your registered Sitapura atelier credentials and notifications.
                    </p>
                  </div>

                  <div className="bg-white border border-neutral-200 p-6 sm:p-8 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="border-b border-neutral-300 pb-2">
                        <span className="text-[10px] uppercase text-neutral-400 block mb-1">
                          Registered Full Name
                        </span>
                        <p className="text-sm font-medium text-neutral-900">{user.name}</p>
                      </div>

                      <div className="border-b border-neutral-300 pb-2">
                        <span className="text-[10px] uppercase text-neutral-400 block mb-1">
                          Primary Email Address
                        </span>
                        <p className="text-sm font-medium text-neutral-900">{user.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="border-b border-neutral-300 pb-2">
                        <span className="text-[10px] uppercase text-neutral-400 block mb-1">
                          WhatsApp Dispatch Number
                        </span>
                        <p className="text-sm font-medium text-neutral-900 font-mono">
                          {user.phone || '+91 94625 93057'}
                        </p>
                      </div>

                      <div className="border-b border-neutral-300 pb-2">
                        <span className="text-[10px] uppercase text-neutral-400 block mb-1">
                          Atelier Member ID
                        </span>
                        <p className="text-sm font-mono font-medium text-[#7A1C24]">{user.id}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-100 space-y-3">
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-neutral-900">
                        Dispatch Alert Channels
                      </h4>
                      <label className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="rounded-none border-neutral-300 text-[#7A1C24] focus:ring-0"
                        />
                        <span>Receive real-time order tracking alerts via WhatsApp</span>
                      </label>
                      <label className="flex items-center gap-2.5 text-xs text-neutral-700 cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked
                          className="rounded-none border-neutral-300 text-[#7A1C24] focus:ring-0"
                        />
                        <span>Receive early access invitations to new Jaipur hand-block drops</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
