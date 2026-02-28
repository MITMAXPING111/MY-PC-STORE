import React from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProductCard } from '@/components/product/ProductCard';
import { mockWishlistProducts } from '@/data';

export const WishlistPage: React.FC = () => {
  return (
    <section className="py-6">
      <Container>
        <SectionTitle title="Yêu thích" />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {mockWishlistProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
};

