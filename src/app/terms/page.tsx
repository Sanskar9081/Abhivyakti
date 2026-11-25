import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ChevronRight, ShieldCheck, FileText, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Read the terms of service, commercial guidelines, pricing, and purchase policies of Abhivyakti India, Sitapura Industrial Area, Jaipur.',
};

export default function TermsPage() {
  const lastUpdated = 'November 2026';

  const sections = [
    {
      id: 'acceptance',
      title: '1. Acceptance of Terms & General Conditions',
      content: `By accessing or using the Abhivyakti India online storefront (abhivyaktiindia.com), placing a retail order, or submitting a wholesale B2B enquiry, you agree to be bound by these Terms and Conditions. These terms apply to all visitors, buyers, merchants, and content contributors. If you do not agree to all terms and conditions, you may not access the website or use any services.`,
    },
    {
      id: 'authenticity',
      title: '2. Jaipur Handcrafting & Artisan Weave Variance',
      content: `Every garment produced by Abhivyakti India is handcrafted at our Sitapura (Jaipur, Rajasthan) manufacturing atelier using age-old traditional textile techniques including hand-block printing, Dabu mud-resist dye, screen printing, and manual embroidery. 
Because authentic hand-block prints and vegetable dyes involve human craftsmanship:
• Subtle variations in block alignment, dye depth, and motif repeat are inherent hallmarks of authentic artisan luxury, not factory defects.
• Colors displayed on digital screens may vary slightly due to individual monitor calibration, ambient lighting during photoshoots, and natural organic dye baths.`,
    },
    {
      id: 'pricing-taxes',
      title: '3. Pricing, Taxes & Invoicing',
      content: `All retail prices displayed on our storefront are quoted in Indian Rupees (₹ INR) and are inclusive of Goods and Services Tax (GST) as mandated by the Government of India. 
• Abhivyakti India reserves the right to modify prices or discontinue silhouettes without prior notice.
• In the rare event an item is erroneously listed at an incorrect price due to a system glitch, we reserve the right to cancel or adjust the order and issue an immediate 100% refund to the customer's original payment source.`,
    },
    {
      id: 'orders-fulfillment',
      title: '4. Order Confirmation & Sitapura Loom Dispatch',
      content: `An order is considered accepted once payment confirmation or COD verification is received. 
• Orders are queued and dispatched directly from our registered manufacturing atelier at H-1/901 RIICO Industrial Area Sitapura, Jaipur 302022 within 24 to 48 business hours.
• In case a bespoke or made-to-order size requires specialized block hand-printing, our customer care team will notify you directly via WhatsApp or official email with an updated dispatch timeline.`,
    },
    {
      id: 'payment-security',
      title: '5. Payment Security & Cash on Delivery (COD)',
      content: `We accept secure prepaid transactions via UPI, RuPay, VISA, MasterCard, Net Banking, and select international payment providers. 
• All electronic transactions are secured with industry-grade 256-bit SSL encryption.
• Cash on Delivery (COD) is available for eligible Indian pin codes up to an order value of ₹5,000. For orders exceeding this limit, pre-payment or partial token deposit may be required to prevent logistical transit wastage.`,
    },
    {
      id: 'intellectual-property',
      title: '6. Intellectual Property & Trademark Rights',
      content: `All brand marks, textile motifs, photographs, videos, design patterns, lookbooks, and website graphics are the exclusive intellectual property of Abhivyakti India. Unauthorized reproduction, digital scraping, imitation, commercial re-selling of our proprietary block designs, or misuse of the 'ABHIVYAKTI' brand trademark is strictly prohibited and subject to legal prosecution under Indian Intellectual Property Laws.`,
    },
    {
      id: 'wholesale-b2b',
      title: '7. Global Wholesale & B2B Export Agreements',
      content: `Inquiries placed through our B2B Export Desk are governed by dedicated commercial Proforma Invoices and export contracts. Minimum Order Quantities (MOQs), custom private labeling specifications, freight sea/air cargo insurance, and FOB/CIF shipping schedules will be formalized on formal export documentation signed by our Sitapura export administration.`,
    },
    {
      id: 'jurisdiction',
      title: '8. Governing Law & Dispute Resolution',
      content: `These Terms and Conditions and any separate agreements shall be governed by and construed in accordance with the laws of India. Any legal dispute, arbitration, or statutory claim arising from transactions on this platform shall fall exclusively under the jurisdiction of the competent courts in Jaipur, Rajasthan, India.`,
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
            <span className="text-neutral-900 font-normal">Terms & Conditions</span>
          </nav>

          <span className="text-[10px] uppercase tracking-[0.28em] text-[#7A1C24] font-semibold block mb-2">
            LEGAL FRAMEWORK
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
            Terms & Conditions
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 font-light mt-3 max-w-2xl leading-relaxed">
            Please read these terms carefully before placing your order with Abhivyakti India. They govern all online retail purchases, wholesale agreements, and website interactions.
          </p>
          <div className="mt-4 text-[11px] text-neutral-400 font-mono">
            Last Updated: {lastUpdated} • Sitapura Atelier, Jaipur
          </div>
        </div>
      </div>

      {/* 2. MAIN EDITORIAL CONTENT */}
      <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-12 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Quick Jump Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-4 border border-neutral-200 bg-[#FAF7F2] p-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
              QUICK NAVIGATION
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
              <span className="font-medium text-neutral-900 block">Need Legal Assistance?</span>
              <p className="text-neutral-500 text-[11px] font-light">
                For corporate inquiries or legal notices, contact our Sitapura desk:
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

            {/* Atelier Contact Card */}
            <div className="bg-[#FAF7F2] border border-[#EAE2D5] p-6 sm:p-8 space-y-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A1C24] font-semibold block">
                GRIEVANCE & COMPLIANCE DESK
              </span>
              <h3 className="font-serif text-xl text-neutral-900 font-normal">
                Abhivyakti India Atelier Administration
              </h3>
              <p className="text-xs text-neutral-600 font-light leading-relaxed">
                In accordance with the Information Technology Act 2000 and the Consumer Protection (E-Commerce) Rules 2020, our Grievance Officer details are published below:
              </p>

              <div className="space-y-1.5 text-xs text-neutral-700 pt-2 border-t border-[#DFD2B8]">
                <p><strong>Grievance Officer:</strong> Sanjay Udaiwal</p>
                <p><strong>Atelier Address:</strong> H-1/901 RIICO Industrial Area Sitapura, Jaipur 302022, Rajasthan, India</p>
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
