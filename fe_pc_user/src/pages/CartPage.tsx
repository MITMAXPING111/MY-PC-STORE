import React from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Price } from '@/components/common/Price';
import { mockCartItems, mockCartSummary } from '@/data';

export const CartPage: React.FC = () => {
  return (
    <section className="py-6">
      <Container>
        <SectionTitle title="Giỏ hàng" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
          {/* Items */}
          <div className="lg:col-span-2 bg-white rounded-xl p-4 border border-gray-100">
            {mockCartItems.map((item) => (
              <div key={item.id} className="flex gap-4 py-4 border-b border-gray-100 last:border-b-0">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-lg object-cover bg-gray-100" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium line-clamp-2">{item.name}</div>
                  <div className="text-sm text-gray-500">{item.category}</div>
                  <Price price={item.price} originalPrice={item.originalPrice} discount={item.discount} />
                </div>
                <div className="text-sm text-gray-600">SL: {item.cartQuantity}</div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl p-4 border border-gray-100 h-fit">
            <h3 className="font-semibold mb-3">Tạm tính</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Số lượng</span><span>{mockCartSummary.itemCount}</span></div>
              <div className="flex justify-between"><span>Tổng tiền hàng</span><span><Price price={mockCartSummary.subtotal} /></span></div>
              <div className="flex justify-between"><span>Giảm giá</span><span><Price price={mockCartSummary.discount} /></span></div>
              <div className="flex justify-between"><span>Phí vận chuyển</span><span><Price price={mockCartSummary.shippingFee} /></span></div>
              <div className="border-t pt-2 mt-2 flex justify-between font-medium text-red-600">
                <span>Thành tiền</span>
                <span><Price price={mockCartSummary.total()} /></span>
              </div>
            </div>
            <button className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition">Thanh toán</button>
          </div>
        </div>
      </Container>
    </section>
  );
};

