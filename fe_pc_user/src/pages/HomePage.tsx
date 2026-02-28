import React from 'react';
import { HeroBanner } from '@/modules/home/HeroBanner';
import { Features } from '@/modules/home/Features';
import { CategoryGrid } from '@/modules/home/CategoryGrid';
import { FlashSale } from '@/modules/home/FlashSale';
import { ProductGrid } from '@/modules/home/ProductGrid';
import { BuildPCBanner } from '@/modules/home/BuildPCBanner';
import { BrandGrid } from '@/modules/home/BrandGrid';
import { NewsSection } from '@/modules/home/NewsSection';


export const HomePage: React.FC = () => {

  return (
    <>
      <HeroBanner />
      <Features />
      <CategoryGrid />
      <FlashSale />
      <ProductGrid
        title="PC Gaming bán chạy"
        viewAllLink="/products"
        useTopSelling={true}
        limit={5}
        categoryId={1} // Category ID for PC Gaming
      />
      <BuildPCBanner />
      <BrandGrid />
      <NewsSection />
    </>
  );
};

