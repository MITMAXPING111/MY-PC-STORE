import React from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/common/Button';

export const HeroBanner: React.FC = () => {
  return (
    <section className="py-4">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Main Banner */}
          <div className="lg:col-span-3 relative rounded-xl overflow-hidden bg-gradient-to-r from-gray-900 via-gray-800 to-red-900 h-64 lg:h-80">
            <div className="absolute inset-0 p-6 lg:p-10 flex flex-col justify-center">
              <span className="text-red-400 text-sm font-medium mb-2">HOT DEAL - GIẢM ĐẾN 30%</span>
              <h1 className="text-white text-2xl lg:text-4xl font-semibold tracking-tight mb-3">
                PC GAMING RTX 40 SERIES
              </h1>
              <p className="text-gray-300 text-sm lg:text-base mb-4 max-w-md">
                Trải nghiệm gaming đỉnh cao với card đồ họa NVIDIA GeForce RTX 4090/4080/4070
              </p>
              <Button className="w-fit">Khám phá ngay</Button>
            </div>
            <div className="absolute right-0 bottom-0 opacity-20 lg:opacity-100">
              <svg className="w-64 h-64 text-white/10" viewBox="0 0 100 100">
                <rect x="20" y="20" width="60" height="40" rx="3" fill="currentColor" stroke="white" strokeWidth="0.5" />
                <rect x="35" y="65" width="30" height="5" fill="currentColor" />
                <rect x="25" y="72" width="50" height="3" rx="1" fill="currentColor" />
              </svg>
            </div>
          </div>

          {/* Side Banners */}
          <div className="hidden lg:flex flex-col gap-4">
            <div className="flex-1 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-4 text-white relative overflow-hidden">
              <span className="text-xs font-medium bg-white/20 px-2 py-0.5 rounded">NEW</span>
              <h3 className="font-semibold mt-2 tracking-tight">Laptop Gaming</h3>
              <p className="text-xs text-blue-100 mt-1">Từ 15.990.000đ</p>
            </div>
            <div className="flex-1 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl p-4 text-white relative overflow-hidden">
              <span className="text-xs font-medium bg-white/20 px-2 py-0.5 rounded">HOT</span>
              <h3 className="font-semibold mt-2 tracking-tight">Màn hình 4K</h3>
              <p className="text-xs text-purple-100 mt-1">Giảm đến 25%</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

