import React from 'react';
import { HeroVideo } from '@/components/HeroVideo';
import { CategorySpotlight } from '@/components/CategorySpotlight';
import { BestDeals } from '@/components/BestDeals';
import { CampaignBanner } from '@/components/CampaignBanner';
import { CraftStorySection } from '@/components/CraftStorySection';
import { OccasionStrip } from '@/components/OccasionStrip';
import { ShopTheLook } from '@/components/ShopTheLook';

export default function Home() {
  return (
    <>
      {/* 1. Full-Screen Autoplay Brand Video Hero */}
      <HeroVideo />

      {/* 2. Shop By Category Spotlight (3-Column Ensembles) */}
      <CategorySpotlight />

      {/* 3. Best Deals of the Season (4-Column Retail Grid with Shelf Navigation) */}
      <BestDeals />

      {/* 4. Mid-Page Campaign Lookbook Banner */}
      <CampaignBanner />

      {/* 5. Split Editorial Craft Story: Sitapura Looms & Handblock Tradition */}
      <CraftStorySection />

      {/* 6. Shop by Occasion (4 Clean Tiles) */}
      <OccasionStrip />

      {/* 7. Styled By Abhivyakti (Shop The Look Instagram Lookbook) */}
      <ShopTheLook />
    </>
  );
}
