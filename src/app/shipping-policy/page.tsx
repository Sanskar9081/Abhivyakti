import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronRight, Truck, Clock, ShieldCheck, MapPin, Globe, PackageCheck, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy',
  description:
    'Pan-India express delivery schedules, free shipping above ₹799, Sitapura Jaipur loom dispatch timelines, and global air/sea export logistics.',
};

export default function ShippingPolicyPage() {
  const highlights = [
    {
      title: 'Free Shipping Threshold',
      desc: '100% Free Express Delivery on all prepaid and COD orders above ₹799 across India. Nominal ₹80 fee for orders under ₹799.',
      icon: Truck,
    },
    {
      title: '24–48h Atelier Dispatch',
      desc: 'Dispatched directly from our Sitapura manufacturing facility in Jaipur following thorough double quality check.',
      icon: Clock,
    },
    {
      title: 'Express Courier Partners',
      desc: 'Partnered with Blue Dart, Delhivery, and DTDC with full SMS & WhatsApp tracking alerts on every transit milestone.',
      icon: PackageCheck,
    },
    {
      title: 'Global Export Logistics',
      desc: 'Worldwide bulk freight via DHL/FedEx Express Air Cargo and FOB container shipping for international boutique partners.',
      icon: Globe,
    },
  ];

  const deliveryEstimates = [
    { zone: 'Rajasthan, Delhi NCR & Northern Metros', timeline: '2 – 3 Business Days' },
    { zone: 'Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata', timeline: '3 – 4 Business Days' },
    { zone: 'Tier 2 & Tier 3 Cities (Pan-India)', timeline: '4 – 6 Business Days' },
    { zone: 'Northeast, J&K, Island Territories', timeline: '5 – 8 Business Days' },
    { zone: 'International Express Air Cargo (US, UK, UAE, EU)', timeline: '4 – 8 Business Days' },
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
            <span className="text-neutral-900 font-normal">Shipping Policy</span>
          </nav>

          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
            PAN-INDIA & GLOBAL LOGISTICS
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
            Shipping & Delivery Policy
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light mt-3 max-w-2xl leading-relaxed">
            Every garment is carefully inspected, hand-folded, and dispatched directly from our registered manufacturing atelier in Sitapura, Jaipur to preserve fabric crispness and dye integrity.
          </p>
        </div>
      </div>

      {/* 2. 4 EDITORIAL HIGHLIGHT CARDS */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 -mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white border border-neutral-200 p-5 shadow-xs hover:border-[#7A1C24] transition-colors"
              >
                <div className="w-8 h-8 bg-[#FAF7F2] border border-[#EAE2D5] text-[#7A1C24] flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4 stroke-[1.8]" />
                </div>
                <h3 className="font-serif text-base text-neutral-900 mb-1 font-normal">
                  {item.title}
                </h3>
                <p className="text-[11px] text-neutral-600 font-light leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. MAIN POLICY BREAKDOWN */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-14 sm:py-20 space-y-12 text-left">
        {/* Section 1: Dispatch Timeline */}
        <div className="space-y-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
            01. ATELIER DISPATCH TIMELINE
          </span>
          <h2 className="font-serif text-2xl text-neutral-900 font-normal">
            Direct Loom Dispatch from Sitapura, Jaipur
          </h2>
          <div className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed space-y-3">
            <p>
              • <strong>Standard In-Stock Orders:</strong> Packaged and dispatched within 24 to 48 business hours (Monday through Saturday, excluding national and gazetted bank holidays).
            </p>
            <p>
              • <strong>Pre-Washed & Hand-Block Drops:</strong> Certain bespoke collections undergo final bio-enzyme wash or block sun-drying on our Sitapura drying terraces before packaging. If an order requires specialized curing, you will receive an immediate SMS/WhatsApp status notification.
            </p>
            <p>
              • <strong>Dispatch Confirmation:</strong> As soon as your parcel is collected by the carrier vehicle from our warehouse, you receive an automated WhatsApp & Email notification containing your <strong>AWB Consignment Tracking Number</strong>.
            </p>
          </div>
        </div>

        {/* Section 2: Delivery Transit Timelines Table */}
        <div className="space-y-4 pt-8 border-t border-neutral-200">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
            02. ESTIMATED DELIVERY TIMELINES
          </span>
          <h2 className="font-serif text-2xl text-neutral-900 font-normal">
            Transit Windows Across Postal Zones
          </h2>
          <p className="text-xs text-neutral-500 font-light">
            Timelines are calculated from the moment the consignment is scanned at our Jaipur hub:
          </p>

          <div className="border border-neutral-200 overflow-hidden bg-white mt-4">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#FAF7F2] border-b border-neutral-200 text-[10px] uppercase tracking-wider text-neutral-600">
                <tr>
                  <th className="py-3 px-4 font-semibold">Delivery Destination Zone</th>
                  <th className="py-3 px-4 font-semibold text-right">Standard Transit Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-light text-neutral-700">
                {deliveryEstimates.map((row, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50 transition-colors">
                    <td className="py-3 px-4 font-normal text-neutral-900">{row.zone}</td>
                    <td className="py-3 px-4 text-right font-mono text-neutral-600">{row.timeline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 3: Cash On Delivery (COD) Guidelines */}
        <div className="space-y-4 pt-8 border-t border-neutral-200">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
            03. CASH ON DELIVERY (COD) TERMS
          </span>
          <h2 className="font-serif text-2xl text-neutral-900 font-normal">
            Safe & Reliable COD Handover
          </h2>
          <div className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed space-y-3">
            <p>
              • Cash on Delivery is operational across 19,000+ Indian postal codes for order amounts up to <strong>₹5,000</strong>.
            </p>
            <p>
              • Please ensure the exact cash amount is available at the time of delivery. Most courier executives also carry dynamic UPI QR codes on their hand-held scanners for instant cashless payment at your doorstep.
            </p>
            <p>
              • Open-box delivery is not permitted by our logistics partners prior to completing payment. However, every order is protected by our seamless <strong>7-Day Easy Doorstep Exchange Policy</strong> if you need a different size.
            </p>
          </div>
        </div>

        {/* Section 4: Sustainable Protective Packaging */}
        <div className="space-y-4 pt-8 border-t border-neutral-200">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
            04. ATELIER PACKAGING INTEGRITY
          </span>
          <h2 className="font-serif text-2xl text-neutral-900 font-normal">
            Tamper-Proof & Moisture-Shielded Care
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed">
            Because our garments are tailored in delicate 100% combed cottons, Chanderi silks, and fine mulmul, every piece is protected inside sealed moisture-barrier sleeves before being placed into heavy-gauge corrugated cartons. If your parcel shows signs of tampering, slicing, or physical compromise at delivery, please decline the delivery and notify our WhatsApp support desk (+91-9462593057) immediately.
          </p>
        </div>

        {/* Quick Help & Track Order CTA Banner */}
        <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
              REAL-TIME CONSIGNMENT STATUS
            </span>
            <h3 className="font-serif text-2xl text-neutral-900 font-normal">
              Awaiting a Dispatched Shipment?
            </h3>
            <p className="text-xs text-neutral-600 font-light max-w-md">
              Enter your Order Reference ID or AWB Tracking Number on our live consignment tracker.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/track-order"
              className="px-6 py-3 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white text-xs uppercase tracking-[0.18em] font-medium transition-colors text-center"
            >
              Track Your Consignment
            </Link>
            <Link
              href="/contact"
              className="px-6 py-3 border border-neutral-300 hover:border-neutral-900 text-neutral-900 text-xs uppercase tracking-[0.18em] font-medium transition-colors text-center"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
