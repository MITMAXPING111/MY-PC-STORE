import React from 'react';
import { Truck, ShieldCheck, CreditCard, Headphones } from 'lucide-react';
import { Container } from '@/components/layout/Container';

const features = [
  {
    icon: Truck,
    title: 'Giao hàng miễn phí',
    subtitle: 'Đơn từ 500K',
  },
  {
    icon: ShieldCheck,
    title: 'Bảo hành 36 tháng',
    subtitle: '1 đổi 1 trong 30 ngày',
  },
  {
    icon: CreditCard,
    title: 'Trả góp 0%',
    subtitle: 'Duyệt nhanh 15 phút',
  },
  {
    icon: Headphones,
    title: 'Hỗ trợ 24/7',
    subtitle: 'Tư vấn miễn phí',
  },
];

export const Features: React.FC = () => {
  return (
    <section className="py-4">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100"
              >
                <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-500 flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-medium text-sm">{feature.title}</p>
                  <p className="text-xs text-gray-500">{feature.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

