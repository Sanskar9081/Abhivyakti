import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronRight, RotateCcw, CheckCircle2, MessageCircle, Truck, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: '7-Day Returns & Doorstep Exchange Policy',
  description:
    'Hassle-free 7-day doorstep size exchange, reverse pickup across 19,000+ Indian PIN codes, and refund guidelines from Abhivyakti India.',
};

export default function ReturnsPolicyPage() {
  const steps = [
    {
      step: '01',
      title: 'Notify Our Atelier Desk',
      desc: 'Send a quick WhatsApp message to +91-9462593057 or email sanjay.udaiwal@gmail.com with your Order Reference ID and required size.',
    },
    {
      step: '02',
      title: 'Doorstep Reverse Pickup',
      desc: 'Our logistics courier executive arrives at your address within 24 to 48 hours to collect the securely packaged garment.',
    },
    {
      step: '03',
      title: 'Prompt Replacement Dispatch',
      desc: 'Once the exchange item passes quality inspection at our Sitapura warehouse, your requested replacement size is dispatched express.',
    },
  ];

  const eligibilityCriteria = [
    'Exchange or return request initiated within 7 calendar days from the confirmed date of parcel delivery.',
    'Garment must be in original unworn, unwashed, and unaltered condition with zero perfume, makeup, or deodorant marks.',
    'Original stitched brand labels, paper tags, and protective cotton packaging must remain intact.',
    'Items ordered during clearance final sales or bespoke custom-length stitched pieces are eligible for size alterations rather than return.',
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
            <span className="text-neutral-900 font-normal">7-Day Easy Exchange & Returns</span>
          </nav>

          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
            WORRY-FREE LUXURY SHOPPING
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
            7-Day Doorstep Exchange & Returns
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light mt-3 max-w-2xl leading-relaxed">
            We want you to adore how your Abhivyakti ensemble looks and feels. If the silhouette or size is not an absolute match, we offer hassle-free doorstep reverse pickup and prompt exchanges.
          </p>
        </div>
      </div>

      {/* 2. 3-STEP VISUAL TIMELINE */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-12 sm:py-16">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block mb-1">
            HOW IT WORKS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
            Three Effortless Steps to Exchange
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 relative flex flex-col justify-between"
            >
              <div>
                <span className="font-serif text-3xl text-[#7A1C24]/30 block font-bold mb-2">
                  {item.step}
                </span>
                <h3 className="font-serif text-lg text-neutral-900 mb-2 font-normal">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. POLICY DETAILS SPREAD */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 pb-16 sm:pb-24 space-y-12 text-left">
        {/* Section 1: Eligibility Check */}
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
            01. ELIGIBILITY CRITERIA
          </span>
          <h2 className="font-serif text-2xl text-neutral-900 font-normal">
            Conditions for Approved Returns & Exchanges
          </h2>
          <div className="border border-neutral-200 bg-white p-6 space-y-3">
            {eligibilityCriteria.map((crit, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#7A1C24] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-neutral-700 font-light leading-relaxed">
                  {crit}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Doorstep Reverse Pickup & Shipping Fee */}
        <div className="space-y-4 pt-8 border-t border-neutral-200">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
            02. REVERSE LOGISTICS & PICKUP
          </span>
          <h2 className="font-serif text-2xl text-neutral-900 font-normal">
            Doorstep Reverse Handover Across India
          </h2>
          <div className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed space-y-3">
            <p>
              • <strong>First Exchange is 100% Free:</strong> For size mismatches, the reverse pickup and dispatch of the new size is carried out with zero additional logistical cost to the customer.
            </p>
            <p>
              • <strong>Packaging Instructions:</strong> Please place the garment inside its original protective bag and tape the parcel securely. Hand over the parcel to the assigned courier executive only after verifying their digital pickup credential or OTP.
            </p>
            <p>
              • <strong>Non-Serviceable Return Pincodes:</strong> In the rare event that a remote rural PIN code is non-serviceable for reverse pickup by our automated courier fleet, we request self-courier via Speed Post, and we reimburse ₹100 towards your postal receipt.
            </p>
          </div>
        </div>

        {/* Section 3: Refunds & Settlement */}
        <div className="space-y-4 pt-8 border-t border-neutral-200">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
            03. REFUND DISBURSEMENT
          </span>
          <h2 className="font-serif text-2xl text-neutral-900 font-normal">
            Transparent & Prompt Refund Timelines
          </h2>
          <div className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed space-y-3">
            <p>
              • <strong>Prepaid Orders (UPI / Card / Netbanking):</strong> Refund is credited directly back to the original source bank account within 3 to 5 business days from the date of physical receipt and verification at our Sitapura warehouse.
            </p>
            <p>
              • <strong>Cash on Delivery (COD) Orders:</strong> Our customer support desk will request your UPI ID (Google Pay, PhonePe, Paytm) or Bank Account details via verified WhatsApp/Email, and the full refund amount will be transferred via NEFT/IMPS within 48 hours.
            </p>
          </div>
        </div>

        {/* Fast Action WhatsApp Contact Box */}
        <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
              INSTANT ASSISTANCE
            </span>
            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
              Need to Initiate an Exchange Right Now?
            </h3>
            <p className="text-xs text-neutral-600 font-light max-w-md">
              Send your Order Number directly to our Jaipur atelier concierge on WhatsApp for instant doorstep pickup booking.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <a
              href="https://wa.me/919462593057?text=Hi%20Abhivyakti%20India%2C%20I%20would%20like%20to%20request%20a%20size%20exchange%20for%20my%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors text-center inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Exchange Desk</span>
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 border border-neutral-300 hover:border-neutral-900 text-neutral-900 text-xs uppercase tracking-[0.18em] font-medium transition-colors text-center"
            >
              Customer Care Form
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
