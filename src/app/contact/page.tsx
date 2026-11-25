import React from 'react';
import { Metadata } from 'next';
import { ContactClient } from '@/components/ContactClient';

export const metadata: Metadata = {
  title: 'CONTACT & ENQUIRY – Wholesale & Exports',
  description:
    'Connect with Abhivyakti India at RIICO Industrial Area Sitapura, Jaipur. Wholesale B2B partnerships, private labeling, bulk export orders, and retail customer care.',
  openGraph: {
    title: 'CONTACT & ENQUIRY | ABHIVYAKTI INDIA',
    description:
      'Direct factory export manufacturing, low MOQs, and dedicated customer care from Sitapura, Jaipur.',
    images: ['/brand_assets/catalog_04.jpg'],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
