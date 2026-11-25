'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/context/AdminContext';
import { useShop } from '@/context/ShopContext';
import { downloadOrderReceiptPdf } from '@/utils/generateReceiptPdf';
import {
  ChevronRight,
  Search,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  AlertCircle,
  RotateCcw,
  Download,
} from 'lucide-react';

export default function TrackOrderPage() {
  const { orders } = useAdmin();
  const { showToast } = useShop();

  const [orderId, setOrderId] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const idParam = new URLSearchParams(window.location.search).get('id');
      if (idParam) {
        setOrderId(idParam);
        setSearched(true);
      }
    } catch {}
  }, []);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSearched(true);
    }, 700);
  };

  const handleReset = () => {
    setSearched(false);
    setOrderId('');
    setPhoneOrEmail('');
  };

  const formattedId = orderId.toUpperCase().startsWith('ABH-')
    ? orderId.toUpperCase()
    : 'ABH-' + orderId.toUpperCase().replace(/[^A-Z0-9]/g, '');

  const matchedOrder = orders.find(
    (o) =>
      o.id.toUpperCase() === formattedId ||
      o.id.toUpperCase() === orderId.trim().toUpperCase() ||
      (o.awb && o.awb.toUpperCase() === orderId.trim().toUpperCase())
  );

  const isConfirmedOnly = matchedOrder?.status === 'Confirmed' || matchedOrder?.status === 'Sitapura Loom Dispatch';
  const isDelivered = matchedOrder?.status === 'Delivered';

  const timelineSteps = [
    {
      title: 'Order Confirmed & Queued',
      location: 'Sitapura Manufacturing Atelier, Jaipur',
      timestamp: matchedOrder?.date || 'Yesterday, 10:45 AM',
      status: 'completed',
      desc: 'Order received and verified for loom weave inspection.',
    },
    {
      title: 'Artisan Quality Check & Steaming',
      location: 'Atelier Packaging Hub, Sitapura, Jaipur',
      timestamp: isConfirmedOnly ? 'In Progress Today' : 'Completed',
      status: isConfirmedOnly ? 'active' : 'completed',
      desc: 'Garment passed 24-point stitch, dye, and tag inspection.',
    },
    {
      title: 'Dispatched with Express Carrier',
      location: 'Delhivery Jaipur Air Cargo Gateway',
      timestamp: isConfirmedOnly ? 'Scheduled Pickup' : 'Dispatched',
      status: isConfirmedOnly ? 'pending' : 'completed',
      desc: 'Parcel sealed in moisture-proof liner and dispatched via express air freight.',
    },
    {
      title: 'In Transit to Destination Hub',
      location: matchedOrder?.cityStatePin || 'Regional Sorting Facility',
      timestamp: isDelivered ? 'Completed' : isConfirmedOnly ? 'Upcoming' : 'In Transit',
      status: isDelivered ? 'completed' : isConfirmedOnly ? 'pending' : 'active',
      desc: 'Bagged for last-mile delivery to your local postal pincode.',
    },
    {
      title: 'Delivered to Consignee',
      location: matchedOrder?.shippingAddress || 'Your Delivery Address',
      timestamp: isDelivered ? 'Delivered' : 'Expected in 2–4 Days',
      status: isDelivered ? 'completed' : 'pending',
      desc: 'Delivery executive arrives with sealed parcel.',
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* 1. BREADCRUMBS & HERO HEADER */}
      <div className="border-b border-[#EAE2D5] bg-[#FAF7F2] py-10 sm:py-14">
        <div className="max-w-[1100px] mx-auto px-6 md:px-10">
          <nav className="flex items-center gap-1.5 text-xs text-neutral-500 font-light mb-3">
            <Link href="/" className="hover:text-[#8B1E24]">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-400">Customer Care</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-900 font-normal">Track Consignment</span>
          </nav>

          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
            CONSIGNMENT DISPATCH MONITOR
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
            Track Your Consignment
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light mt-3 max-w-2xl leading-relaxed">
            Enter your Abhivyakti Order Reference Number (e.g. ABH-10492) or courier AWB number to check real-time transit status directly from our Sitapura looms.
          </p>
        </div>
      </div>

      {/* 2. SEARCH BOX / FORM SPREAD */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-12 sm:py-16">
        {!searched ? (
          <div className="max-w-2xl mx-auto bg-[#FAF7F2] border border-[#EAE2D5] p-8 sm:p-12 text-left">
            <div className="mb-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block mb-1">
                INSTANT DISPATCH LOOKUP
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                Enter Order Information
              </h2>
              <p className="text-xs text-neutral-500 font-light mt-1.5">
                Check order confirmation SMS or WhatsApp invoice for your 6-digit Order ID.
              </p>
            </div>

            <form onSubmit={handleTrack} className="space-y-6">
              <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                  Order ID or AWB Tracking Number *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ABH-10492 or 30202288"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-mono font-medium"
                />
              </div>

              <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                  Phone Number or Email (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 9462593057 or customer@email.com"
                  value={phoneOrEmail}
                  onChange={(e) => setPhoneOrEmail(e.target.value)}
                  className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Querying Sitapura Logistics Server...</span>
                  ) : (
                    <>
                      <Search className="w-3.5 h-3.5" />
                      <span>Track Consignment</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-[#DFD2B8] flex items-center gap-2 text-xs text-neutral-500">
              <AlertCircle className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>
                Tip: If your order was placed within the last 4 hours, tracking details may take up to 6 hours to register in the central postal scan.
              </span>
            </div>
          </div>
        ) : (
          /* LIVE TRACKING RESULT SPREAD */
          <div className="space-y-8 text-left max-w-3xl mx-auto">
            {/* Header Result Card */}
            <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold">
                    {matchedOrder ? matchedOrder.status.toUpperCase() : 'SHIPMENT IN TRANSIT'}
                  </span>
                  <span className="text-neutral-300">•</span>
                  <span className="text-xs font-mono text-neutral-500">
                    {matchedOrder?.paymentMethod || 'Air Express'}
                  </span>
                </div>
                <h2 className="font-serif text-2xl text-neutral-900 font-normal">
                  Order Reference: <span className="font-mono font-semibold">{matchedOrder?.id || formattedId}</span>
                </h2>
                <p className="text-xs text-neutral-600 font-light mt-1">
                  Carrier: <strong>Delhivery Express</strong> • AWB:{' '}
                  <strong className="font-mono">{matchedOrder?.awb || 'DEL-JPR-9281749'}</strong>
                  {matchedOrder?.customerName && (
                    <>
                      {' '}
                      • To: <strong>{matchedOrder.customerName}</strong> ({matchedOrder.cityStatePin})
                    </>
                  )}
                </p>
              </div>

              <div className="sm:text-right shrink-0 flex flex-col sm:items-end gap-2">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light">
                    Estimated Delivery
                  </span>
                  <span className="font-serif text-lg text-emerald-800 font-medium block">
                    {isDelivered ? 'Delivered' : '2–4 Business Days'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  {matchedOrder && (
                    <button
                      type="button"
                      onClick={async () => {
                        await downloadOrderReceiptPdf(matchedOrder);
                        showToast(`Receipt downloaded for ${matchedOrder.id}`, 'success');
                      }}
                      className="text-xs px-3 py-1.5 bg-[#8B1E24] hover:bg-[#70161C] text-white uppercase tracking-wider font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                  )}
                  <button
                    onClick={handleReset}
                    className="text-xs text-[#7A1C24] hover:underline inline-flex items-center gap-1 font-medium cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Check Another Order</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Visual Timeline Card */}
            <div className="border border-neutral-200 bg-white p-6 sm:p-10 space-y-8">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                CONSIGNMENT MILESTONES
              </span>

              <div className="relative pl-6 sm:pl-8 border-l border-neutral-200 space-y-8">
                {timelineSteps.map((step, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle Indicator */}
                    <div
                      className={`absolute -left-[31px] sm:-left-[39px] top-0.5 w-4 h-4 rounded-full border-2 bg-white flex items-center justify-center ${
                        step.status === 'completed'
                          ? 'border-[#7A1C24] bg-[#7A1C24]'
                          : step.status === 'active'
                          ? 'border-[#7A1C24] ring-4 ring-[#7A1C24]/10'
                          : 'border-neutral-300'
                      }`}
                    >
                      {step.status === 'completed' && (
                        <div className="w-1.5 h-1.5 bg-white rounded-full" />
                      )}
                      {step.status === 'active' && (
                        <div className="w-2 h-2 bg-[#7A1C24] rounded-full animate-pulse" />
                      )}
                    </div>

                    {/* Content */}
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <h4
                          className={`text-sm font-medium ${
                            step.status === 'pending'
                              ? 'text-neutral-400 font-normal'
                              : 'text-neutral-900'
                          }`}
                        >
                          {step.title}
                        </h4>
                        <span className="text-[11px] font-mono text-neutral-400">
                          {step.timestamp}
                        </span>
                      </div>
                      <span className="text-xs text-[#7A1C24] font-light block mt-0.5">
                        {step.location}
                      </span>
                      <p className="text-xs text-neutral-500 font-light mt-1">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Need Assistance WhatsApp Bar */}
            <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <h4 className="font-serif text-lg text-neutral-900 font-normal">
                  Delivery Delay or Address Change?
                </h4>
                <p className="text-xs text-neutral-600 font-light mt-0.5">
                  Our Sitapura dispatch desk is available on WhatsApp Mon–Sat for real-time routing assistance.
                </p>
              </div>

              <a
                href={`https://wa.me/919462593057?text=Hi%20Abhivyakti%20India%2C%20I%20need%20assistance%20tracking%20my%20order%20${formattedId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-wider font-medium transition-colors inline-flex items-center gap-2 shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Dispatch Help</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
