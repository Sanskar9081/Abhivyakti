import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronRight, Lock, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Read how Abhivyakti India collects, encrypts, and protects your personal data, order records, and payment credentials.',
};

export default function PrivacyPage() {
  const lastUpdated = 'November 2026';

  const sections = [
    {
      id: 'commitment',
      title: '1. Our Privacy Pledge to You',
      content: `At Abhivyakti India, we are committed to upholding your trust and safeguarding your personal privacy. We collect only the information strictly necessary to craft, process, and ship your handcrafted garments directly from our Sitapura (Jaipur) looms to your doorstep. We never sell, rent, or trade your personal data to external marketing agencies under any circumstances.`,
    },
    {
      id: 'information-collected',
      title: '2. Information We Collect',
      content: `When you browse our storefront, register an account, make a retail purchase, or submit a wholesale enquiry, we may collect the following data:
• Contact Details: Full name, delivery shipping address, billing address, PIN code, contact telephone/WhatsApp number, and email address.
• Transaction Records: Details of products purchased, order reference ID, garment size selections, invoice amount, and delivery preferences.
• Technical & Device Data: IP address, browser type, operating system, and session timestamps used solely to maintain cart state and enhance website responsiveness.
• B2B Wholesale Profiles: Company name, country of operation, import tax identifier (optional), and estimated annual purchasing volume.`,
    },
    {
      id: 'how-we-use-data',
      title: '3. Purpose of Processing Your Information',
      content: `Your data is processed exclusively for legitimate operational reasons:
• Dispatch & Doorstep Delivery: Transmitting your shipping address and contact telephone to certified logistics partners (such as Delhivery, Blue Dart, or India Post) for doorstep delivery and real-time SMS/WhatsApp consignment alerts.
• Customer Service: Responding to size exchange inquiries, order tracking queries, and atelier fit consultations.
• Payment Verification: Authenticating card or UPI transactions via encrypted banking gateways to prevent fraudulent transactions.
• Atelier Updates: Sending occasional notifications regarding exclusive drops, secret seasonal sales, or Jaipur textile exhibitions (only if you have opted in, with one-click unsubscribe available anytime).`,
    },
    {
      id: 'payment-security',
      title: '4. Bank-Grade Payment Security & 256-Bit SSL',
      content: `We prioritize payment safety above all else:
• All digital payments are processed through RBI-authorized payment aggregators utilizing industry-standard 256-bit SSL encryption.
• Abhivyakti India does not view, record, or store any sensitive credit/debit card numbers, CVVs, or Net Banking credentials on our local servers.
• In accordance with PCI-DSS guidelines, your payment credentials remain completely tokenized and managed securely by regulated banking gateways.`,
    },
    {
      id: 'cookies',
      title: '5. Cookies & Local Storage',
      content: `Our website utilizes essential functional cookies and browser local storage to provide a seamless shopping experience:
• Persistent Cart & Wishlist: Preserving your selected Jaipur kurtis, suit sets, and sizes even if you close or refresh your browser tab.
• Currency Preferences: Remembering your chosen currency selection (INR, USD, GBP, EUR, AED).
• You can disable cookies at any time via your browser settings, though doing so may disable cart preservation and automated checkout features.`,
    },
    {
      id: 'data-sharing',
      title: '6. Third-Party Disclosures',
      content: `We do not monetize your information. We disclose data solely to trusted third-party service providers who assist in operating our store under strict non-disclosure obligations:
• Logistics Carriers: Courier companies carrying your physical parcels.
• Cloud Infrastructure: Secure cloud hosting providers maintaining high uptime and zero downtime.
• Legal Obligations: Regulatory authorities only when strictly required by applicable Indian or international law.`,
    },
    {
      id: 'customer-rights',
      title: '7. Your Rights & Data Rectification',
      content: `You possess full rights regarding your personal records:
• You may request a summary of the personal information we retain about your profile.
• You may request immediate correction of inaccurate contact or delivery addresses.
• You may request complete erasure of your profile and contact records from our active databases by emailing our privacy desk at sanjay.udaiwal@gmail.com.`,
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
            <span className="text-neutral-400">Legal & Policy</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-900 font-normal">Privacy Policy</span>
          </nav>

          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
            DATA PROTECTION & ETHICS
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light mt-3 max-w-2xl leading-relaxed">
            We value your trust. Learn how your data is treated with utmost discretion and encrypted protection across our Jaipur atelier and global operations.
          </p>
          <div className="mt-4 text-[11px] text-neutral-400 font-mono">
            Last Updated: {lastUpdated} • Certified Sitapura Atelier
          </div>
        </div>
      </div>

      {/* 2. MAIN EDITORIAL CONTENT */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Quick Jump Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-4 border border-neutral-200 bg-[#FAF7F2] p-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
              PRIVACY PRINCIPLES
            </span>
            <nav className="space-y-2 text-xs text-neutral-600">
              {sections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="block hover:text-[#7A1C24] hover:underline transition-colors py-0.5 truncate"
                >
                  {sec.title}
                </a>
              ))}
            </nav>

            <div className="pt-4 border-t border-neutral-200 text-xs space-y-2">
              <span className="font-medium text-neutral-900 block">Security Inquiries</span>
              <p className="text-neutral-500 text-[11px] font-light">
                Questions regarding data handling or wish to erase your profile? Reach our desk directly:
              </p>
              <a
                href="mailto:sanjay.udaiwal@gmail.com"
                className="text-[#7A1C24] text-[11px] font-medium hover:underline block"
              >
                sanjay.udaiwal@gmail.com
              </a>
            </div>
          </aside>

          {/* Core Clauses */}
          <div className="lg:col-span-8 space-y-10 text-left">
            {sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-3 pb-8 border-b border-neutral-100 last:border-b-0">
                <h2 className="font-serif text-xl sm:text-2xl text-neutral-900 font-normal">
                  {sec.title}
                </h2>
                <div className="text-xs sm:text-sm text-neutral-600 font-light leading-relaxed whitespace-pre-line space-y-2">
                  {sec.content}
                </div>
              </section>
            ))}

            {/* Atelier Security Assurance Card */}
            <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 sm:p-8 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                ATELIER DATA PROTECTION OFFICER
              </span>
              <h3 className="font-serif text-xl text-neutral-900 font-normal">
                Direct Contact for Privacy Matters
              </h3>
              <p className="text-xs text-neutral-600 font-light leading-relaxed">
                If you have inquiries regarding this Privacy Policy or wish to exercise your statutory data privacy rights, please direct communications to:
              </p>

              <div className="space-y-1.5 text-xs text-neutral-700 pt-2 border-t border-[#DFD2B8]">
                <p><strong>Entity:</strong> Abhivyakti India</p>
                <p><strong>Facility:</strong> H-1/901 RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan, India</p>
                <p><strong>Email:</strong> <a href="mailto:sanjay.udaiwal@gmail.com" className="text-[#7A1C24] underline">sanjay.udaiwal@gmail.com</a></p>
                <p><strong>Direct Desk:</strong> <a href="tel:+919462593057" className="text-[#7A1C24] underline">+91-9462593057</a> (Mon - Fri, 9:30 AM – 6:00 PM IST)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
