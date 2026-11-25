import React from 'react';
import { Metadata } from 'next';
import { OurStoryClient } from '@/components/OurStoryClient';

export const metadata: Metadata = {
  title: 'OUR STORY – Authentic Jaipur Craftsmanship Since 2010',
  description:
    'Discover the 15-year journey of Abhivyakti India: ethical garment manufacturing from RIICO Sitapura, Jaipur, specializing in hand-block printing, screen printing, digital printing, and intricate embroidery.',
  openGraph: {
    title: 'OUR STORY | ABHIVYAKTI INDIA – Heritage & Craftsmanship Since 2010',
    description:
      'From two woodblock printing tables in Jaipur to global export wardrobes: ethical craftsmanship, 100% pure combed cottons, and timeless Rajasthani silhouettes.',
    images: ['/brand_assets/catalog_02.jpg'],
  },
};

export default function StoryPage() {
  return <OurStoryClient />;
}
