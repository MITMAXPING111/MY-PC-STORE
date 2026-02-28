import React, { useEffect, useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { BrandCard } from '@/components/brand/BrandCard';
import { Brand } from '@/types/brand';
import { brandService } from '@/services/brand.service';
import { mockBrands } from '@/data';

export const BrandGrid: React.FC = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        setError(null);
        // Fetch from API
        const data = await brandService.getAll();
        // Ensure data is an array and take first 8 items
        const brandsArray = Array.isArray(data) ? data : [];
        setBrands(brandsArray.slice(0, 8));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to fetch brands';
        console.error('Failed to fetch brands:', errorMessage);
        setError(errorMessage);
        // Fallback to mock data
        setBrands(mockBrands.slice(0, 8));
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  if (loading) {
    return (
      <section className="py-6">
        <Container>
          <SectionTitle title="Thương hiệu nổi bật" />
          <div className="flex justify-center items-center h-32">
            <div className="text-gray-500">Đang tải...</div>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-6">
      <Container>
        <SectionTitle title="Thương hiệu nổi bật" />
        {error && (
          <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
            {error} - Đang sử dụng dữ liệu mặc định
          </div>
        )}
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3">
          {brands.length > 0 ? (
            brands.map((brand) => (
              <BrandCard key={brand.id} brand={brand} />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-500">
              Không có thương hiệu nào
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

