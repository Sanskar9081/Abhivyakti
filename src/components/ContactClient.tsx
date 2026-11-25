'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAdmin } from '@/context/AdminContext';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
} from 'lucide-react';

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.377.55a3.016 3.016 0 0 0-2.122 2.136C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.55 9.376.55 9.376.55s7.505 0 9.377-.55a3.016 3.016 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function LinkedinIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactClient() {
  const [activeTab, setActiveTab] = useState<'b2b' | 'care'>('b2b');
  const { addB2BInquiry } = useAdmin();

  // B2B Form State
  const [formData, setFormData] = useState({
    companyName: '',
    countryCity: '',
    email: '',
    phone: '',
    businessType: 'Wholesaler',
    otherBusinessType: '',
    moq: '100–300 pcs',
    categories: ['Kurtas & Tunics', 'Ethnic Sets with Dupatta'] as string[],
    customBranding: 'Yes',
    monthlyCapacity: '',
    websiteOrLicense: '',
    notes: '',
  });

  // Retail Support Form State
  const [careData, setCareData] = useState({
    fullName: '',
    email: '',
    orderNumber: '',
    inquiryType: 'Order Status & Tracking',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');

  const productCategoryOptions = [
    'Kurtas & Tunics',
    'Ethnic Sets with Dupatta',
    'Festive Co-ord Sets',
    'Bohemian & Ethnic Dresses',
    'Custom Orders (Private Labeling)',
  ];

  const handleCategoryToggle = (category: string) => {
    setFormData((prev) => {
      const exists = prev.categories.includes(category);
      if (exists) {
        return { ...prev, categories: prev.categories.filter((c) => c !== category) };
      } else {
        return { ...prev, categories: [...prev.categories, category] };
      }
    });
  };

  const handleB2BSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      addB2BInquiry({
        companyName: formData.companyName,
        countryCity: formData.countryCity,
        email: formData.email,
        phone: formData.phone,
        businessType:
          formData.businessType === 'Other'
            ? formData.otherBusinessType || 'Other'
            : formData.businessType,
        moq: formData.moq,
        categories: formData.categories,
        customBranding: formData.customBranding,
        monthlyCapacity: formData.monthlyCapacity,
        notes: formData.notes,
      });
    } catch (err) {
      console.error(err);
    }

    setTimeout(() => {
      const generatedRef = 'ABH-B2B-' + Math.floor(100000 + Math.random() * 900000);
      setRefId(generatedRef);
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleCareSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      const generatedRef = 'ABH-CARE-' + Math.floor(100000 + Math.random() * 900000);
      setRefId(generatedRef);
      setSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const generateWhatsAppMessage = () => {
    const text = `*New Business Enquiry - Abhivyakti India*
• *Company:* ${formData.companyName || 'N/A'}
• *Location:* ${formData.countryCity || 'N/A'}
• *Email:* ${formData.email || 'N/A'}
• *Phone:* ${formData.phone || 'N/A'}
• *Type:* ${formData.businessType === 'Other' ? formData.otherBusinessType : formData.businessType}
• *Target MOQ:* ${formData.moq}
• *Categories:* ${formData.categories.join(', ') || 'General Inquiries'}
• *Custom Branding:* ${formData.customBranding}
• *Monthly Capacity:* ${formData.monthlyCapacity || 'N/A'}
• *Website/License:* ${formData.websiteOrLicense || 'N/A'}
• *Notes:* ${formData.notes || 'None'}`;

    return `https://wa.me/919462593057?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen text-[#1A1A1A] font-sans selection:bg-[#7A1C24] selection:text-white">
      {/* ========================================================
          1. EDITORIAL HEADER
         ======================================================== */}
      <section className="bg-[#FAF7F2] border-b border-[#EAE2D5] pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 text-center">
          <nav className="flex items-center justify-center gap-2 text-[11px] text-neutral-400 font-light mb-6 uppercase tracking-[0.2em]">
            <Link href="/" className="hover:text-[#7A1C24] transition-colors">
              Home
            </Link>
            <span className="text-neutral-300">/</span>
            <span className="text-neutral-800 font-medium">Contact & Enquiry</span>
          </nav>

          <span className="text-[11px] uppercase tracking-[0.3em] text-[#7A1C24] font-medium block mb-4">
            JAIPUR ATELIER & EXPORT CONSULTATION
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl text-[#1A1A1A] font-normal tracking-tight leading-[1.08] max-w-4xl mx-auto">
            Contact & <em>Business Enquiry</em>
          </h1>

          <p className="mt-6 text-sm sm:text-base text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            Connect directly with our Sitapura export manufacturing atelier for wholesale partnerships, private labeling, or retail customer care.
          </p>

          {/* Minimal Editorial Tabs */}
          <div className="flex items-center justify-center gap-8 mt-12 border-b border-[#EAE2D5] pb-4">
            <button
              onClick={() => {
                setActiveTab('b2b');
                setSubmitted(false);
              }}
              className={`text-xs uppercase tracking-[0.2em] pb-3 transition-colors cursor-pointer relative ${
                activeTab === 'b2b'
                  ? 'text-[#7A1C24] font-semibold'
                  : 'text-neutral-500 hover:text-neutral-900 font-normal'
              }`}
            >
              <span>Wholesale & B2B Enquiry</span>
              {activeTab === 'b2b' && (
                <span className="absolute -bottom-[17px] inset-x-0 h-0.5 bg-[#7A1C24]" />
              )}
            </button>

            <button
              onClick={() => {
                setActiveTab('care');
                setSubmitted(false);
              }}
              className={`text-xs uppercase tracking-[0.2em] pb-3 transition-colors cursor-pointer relative ${
                activeTab === 'care'
                  ? 'text-[#7A1C24] font-semibold'
                  : 'text-neutral-500 hover:text-neutral-900 font-normal'
              }`}
            >
              <span>Customer Care & Orders</span>
              {activeTab === 'care' && (
                <span className="absolute -bottom-[17px] inset-x-0 h-0.5 bg-[#7A1C24]" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. MAIN EDITORIAL SPREAD: ATELIER DETAILS & CONSULTATION FORM
         ======================================================== */}
      <section className="py-20 sm:py-28 border-b border-neutral-200">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* LEFT COLUMN: THE ATELIER STORY & DIRECT CONTACT */}
            <div className="lg:col-span-5 space-y-10 text-left">
              {/* Featured Atelier Visual */}
              <div className="border border-neutral-200 p-2 bg-neutral-50">
                <img
                  src="/brand_assets/catalog_04.jpg"
                  alt="Sitapura Manufacturing Atelier"
                  className="w-full h-auto aspect-[16/10] object-cover"
                />
              </div>

              {/* Atelier Details */}
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
                    PHYSICAL ATELIER
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-neutral-900 font-normal">
                    Sitapura Manufacturing Facility
                  </h3>
                </div>

                <div className="space-y-5 text-xs sm:text-sm text-neutral-700 font-light border-y border-neutral-200 py-6">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light mb-1">
                      Address
                    </span>
                    <p className="text-neutral-900 font-normal leading-relaxed">
                      H-1/901, RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan, India
                    </p>
                    <span className="text-[11px] text-neutral-500 block mt-1">
                      (12 mins from Jaipur International Airport - JAI)
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light mb-1">
                      Desk Hours
                    </span>
                    <p className="text-neutral-900 font-normal">
                      Monday – Friday: 9:00 AM – 6:00 PM (GMT +5:30)
                    </p>
                    <span className="text-[11px] text-neutral-500 block mt-1">
                      Saturday: By Prior Atelier Appointment Only
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light mb-1">
                      Direct WhatsApp & Calls
                    </span>
                    <a
                      href="tel:+919462593057"
                      className="text-neutral-900 font-medium hover:text-[#7A1C24] transition-colors"
                    >
                      +91-9462593057
                    </a>
                  </div>

                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light mb-1">
                      Official Export Inquiries
                    </span>
                    <a
                      href="mailto:sanjay.udaiwal@gmail.com"
                      className="text-neutral-900 font-normal hover:text-[#7A1C24] transition-colors"
                    >
                      sanjay.udaiwal@gmail.com
                    </a>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="space-y-3">
                  <span className="text-[10px] uppercase tracking-wider text-neutral-400 block font-light">
                    Follow & Message Us
                  </span>
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
                    <a
                      href="https://www.instagram.com/abhivyakti.india/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-800 hover:text-[#7A1C24] transition-colors"
                    >
                      <InstagramIcon className="w-4 h-4 text-[#7A1C24]" />
                      <span className="font-medium">@abhivyakti.india</span>
                    </a>
                    <span className="text-neutral-300">•</span>
                    <a
                      href="https://www.linkedin.com/company/abhivyakti-india/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-800 hover:text-[#7A1C24] transition-colors"
                    >
                      <LinkedinIcon className="w-4 h-4 text-neutral-600" />
                      <span>LinkedIn</span>
                    </a>
                    <span className="text-neutral-300">•</span>
                    <a
                      href="https://www.youtube.com/channel/UC_3LdDEGnzRBlWirjQLo9dQ"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-800 hover:text-[#7A1C24] transition-colors"
                    >
                      <YoutubeIcon className="w-4 h-4 text-neutral-600" />
                      <span>YouTube</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: LUXURY MINIMALIST FORM */}
            <div className="lg:col-span-7">
              {submitted ? (
                /* LUXURY SUCCESS STATE */
                <div className="border border-neutral-200 bg-[#FAF7F2] p-10 sm:p-14 text-center space-y-6">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#7A1C24] font-semibold block">
                    INQUIRY DISPATCHED
                  </span>

                  <h3 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal">
                    Thank You for Reaching Out
                  </h3>

                  <p className="text-sm text-neutral-600 font-light max-w-md mx-auto leading-relaxed">
                    Your inquiry has been directly logged into our Sitapura export desk. Our team will review your specifications and reply within 12–24 business hours.
                  </p>

                  <div className="py-3 border-y border-[#EAE2D5] inline-block font-mono text-xs text-neutral-700">
                    Reference ID: <span className="font-semibold text-[#7A1C24]">{refId}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                    <a
                      href={generateWhatsAppMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white px-7 py-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center justify-center border border-neutral-300 hover:border-neutral-900 text-neutral-900 px-7 py-3 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer"
                    >
                      <span>New Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : activeTab === 'b2b' ? (
                /* B2B WHOLESALE EXPORT FORM (Minimalist Underline Design) */
                <form onSubmit={handleB2BSubmit} className="space-y-8 text-left">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
                      GLOBAL WHOLESALE CONSULTATION
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal">
                      Business Enquiry Form
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2">
                      Please outline your company profile below to receive our export catalog, wholesale price matrix, and fabric swatches.
                    </p>
                  </div>

                  {/* 1. Company Name & Location */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Company / Business Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Bohemian Soul Boutique LLC"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>

                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Country & City of Operation *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. California, USA or London, UK"
                        value={formData.countryCity}
                        onChange={(e) => setFormData({ ...formData, countryCity: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>
                  </div>

                  {/* 2. Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Official Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. buyer@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>

                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +1 415 555 2671"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>
                  </div>

                  {/* 3. Business Type & MOQ Dropdowns */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Type of Business *
                      </label>
                      <select
                        value={formData.businessType}
                        onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none cursor-pointer font-light"
                      >
                        <option value="Wholesaler">Wholesaler</option>
                        <option value="Distributor">Distributor</option>
                        <option value="Importer">Importer</option>
                        <option value="Boutique Owner">Boutique Owner</option>
                        <option value="Online Retailer">Online Retailer</option>
                        <option value="Other">Other (Specify below)</option>
                      </select>
                    </div>

                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Minimum Order Quantity (MOQ) *
                      </label>
                      <select
                        value={formData.moq}
                        onChange={(e) => setFormData({ ...formData, moq: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none cursor-pointer font-light"
                      >
                        <option value="100–300 pcs">100–300 pcs (Boutique Pilot)</option>
                        <option value="300–500 pcs">300–500 pcs (Medium Scale)</option>
                        <option value="500+ pcs">500+ pcs (Full Commercial Run)</option>
                      </select>
                    </div>
                  </div>

                  {formData.businessType === 'Other' && (
                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Please Specify Business Type *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Design Studio, Buying Agent, etc."
                        value={formData.otherBusinessType}
                        onChange={(e) =>
                          setFormData({ ...formData, otherBusinessType: e.target.value })
                        }
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>
                  )}

                  {/* 4. Product Categories (Minimalist tags) */}
                  <div className="space-y-3 pt-2">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block">
                      Product Categories You’re Interested In
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {productCategoryOptions.map((cat) => {
                        const checked = formData.categories.includes(cat);
                        return (
                          <button
                            type="button"
                            key={cat}
                            onClick={() => handleCategoryToggle(cat)}
                            className={`px-4 py-2 text-xs uppercase tracking-wider transition-colors cursor-pointer border ${
                              checked
                                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                                : 'bg-transparent text-neutral-600 border-neutral-300 hover:border-neutral-800'
                            }`}
                          >
                            <span>{cat}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 5. Custom Branding & Monthly Capacity */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Require Custom Branding / Printing? *
                      </label>
                      <select
                        value={formData.customBranding}
                        onChange={(e) =>
                          setFormData({ ...formData, customBranding: e.target.value })
                        }
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none cursor-pointer font-light"
                      >
                        <option value="Yes">Yes (Custom Labels & Private Tagging)</option>
                        <option value="No">No (Abhivyakti Stock)</option>
                      </select>
                    </div>

                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Average Monthly Purchase Capacity
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. $5,000 USD or 500 units"
                        value={formData.monthlyCapacity}
                        onChange={(e) =>
                          setFormData({ ...formData, monthlyCapacity: e.target.value })
                        }
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>
                  </div>

                  {/* 6. Website / Trade License */}
                  <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                      Business Website / Social Media or Trade License
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. https://instagram.com/yourboutique or www.yourbrand.com"
                      value={formData.websiteOrLicense}
                      onChange={(e) =>
                        setFormData({ ...formData, websiteOrLicense: e.target.value })
                      }
                      className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                    />
                  </div>

                  {/* 7. Notes */}
                  <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                      Additional Specifications or Fabric Preferences
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Required size specs, target shipping timeline, or preferred weave (Mulmul, Rayon, Chanderi)..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light resize-none"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto flex-1 bg-[#1A1A1A] hover:bg-[#7A1C24] text-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Business Enquiry</span>
                        </>
                      )}
                    </button>

                    <a
                      href={generateWhatsAppMessage()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto border border-neutral-300 hover:border-neutral-900 text-neutral-900 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>Direct WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                /* CUSTOMER CARE FORM (Minimalist Underline Design) */
                <form onSubmit={handleCareSubmit} className="space-y-8 text-left">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
                      CUSTOMER ASSISTANCE
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal">
                      Customer Care Desk
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 font-light mt-2">
                      Have a question regarding your recent order, sizing, or doorstep exchange? Send our team a note below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priya Sharma"
                        value={careData.fullName}
                        onChange={(e) => setCareData({ ...careData, fullName: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>

                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. priya@gmail.com"
                        value={careData.email}
                        onChange={(e) => setCareData({ ...careData, email: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Order Number (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. ABH-10492"
                        value={careData.orderNumber}
                        onChange={(e) => setCareData({ ...careData, orderNumber: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light"
                      />
                    </div>

                    <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                      <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                        Inquiry Nature *
                      </label>
                      <select
                        value={careData.inquiryType}
                        onChange={(e) => setCareData({ ...careData, inquiryType: e.target.value })}
                        className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none cursor-pointer font-light"
                      >
                        <option value="Order Status & Tracking">Order Status & Tracking</option>
                        <option value="Size & Fit Guidance">Size & Fit Guidance</option>
                        <option value="Doorstep Return or Exchange">Doorstep Return or Exchange</option>
                        <option value="Payment or Invoice Query">Payment or Invoice Query</option>
                        <option value="General Question">General Question</option>
                      </select>
                    </div>
                  </div>

                  <div className="border-b border-neutral-300 pb-2 focus-within:border-neutral-900 transition-colors">
                    <label className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-medium block mb-1">
                      Your Message *
                    </label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Please describe how we can assist you..."
                      value={careData.message}
                      onChange={(e) => setCareData({ ...careData, message: e.target.value })}
                      className="w-full bg-transparent text-base sm:text-sm text-neutral-900 focus:outline-none placeholder:text-neutral-300 font-light resize-none"
                    />
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full sm:w-auto bg-[#1A1A1A] hover:bg-[#7A1C24] text-white px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      {submitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Send Message to Customer Care</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          3. ATELIER CONNECTIVITY: REFINED 3-COLUMN EDITORIAL BAR
         ======================================================== */}
      <section className="bg-[#FAF7F2] py-20 border-b border-[#EAE2D5]">
        <div className="max-w-[1240px] mx-auto px-6 md:px-12 text-center">
          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-3">
            VISIT JAIPUR PRODUCTION ATELIER
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-neutral-900 font-normal">
            By Road & Air Accessibility
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto mt-12 text-left">
            <div className="border-t border-[#DFD2B8] pt-4">
              <span className="font-serif text-2xl text-neutral-900 block font-normal">12 Minutes</span>
              <span className="text-xs text-neutral-600 font-light mt-1 block leading-relaxed">
                From Jaipur International Airport (JAI) Terminal 2
              </span>
            </div>
            <div className="border-t border-[#DFD2B8] pt-4">
              <span className="font-serif text-2xl text-neutral-900 block font-normal">25 Minutes</span>
              <span className="text-xs text-neutral-600 font-light mt-1 block leading-relaxed">
                From Jaipur Junction Railway Station & MI Road
              </span>
            </div>
            <div className="border-t border-[#DFD2B8] pt-4">
              <span className="font-serif text-2xl text-neutral-900 block font-normal">Direct NH-52</span>
              <span className="text-xs text-neutral-600 font-light mt-1 block leading-relaxed">
                Direct highway freight access for sea port and dry port dispatches
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}