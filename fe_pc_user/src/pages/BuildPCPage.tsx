import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { mockRecommendedBuilds } from '@/data';
import { Price } from '@/components/common/Price';
import { useBuildPC } from '@/hooks/useBuildPC';
import { BuildPartType } from '@/services/buildpc.service';
import { ProductCard } from '@/components/buildpc/ProductCard';
import { Pagination } from '@/components/common/Pagination'; // Import Pagination

export const BuildPCPage: React.FC = () => {
  const { items, totalPrice, isLoading, isPartLoading, error, partData, selectPart, resetBuild, changePartPage } = useBuildPC();
  const [selectedParts, setSelectedParts] = useState<Record<BuildPartType, string | null>>({
    'CPU': null,
    'Mainboard': null,
    'VGA': null,
    'RAM': null,
    'SSD': null,
    'PSU': null,
    'Case': null,
    'Tản nhiệt': null,
  });

  const handleSelectPart = (partType: BuildPartType, productId: string) => {
    // Find the product across all loaded pages for the part type
    const product = partData[partType]?.data.find(p => p.id === productId) || null;
    selectPart(partType, product);
    setSelectedParts(prev => ({
      ...prev,
      [partType]: productId,
    }));
  };

  const partTypeLabels: Record<BuildPartType, string> = {
    'CPU': 'Bộ xử lý (CPU)',
    'Mainboard': 'Bo mạch chủ (Mainboard)',
    'VGA': 'Card đồ họa (VGA)',
    'RAM': 'Bộ nhớ (RAM)',
    'SSD': 'Ổ cứng SSD',
    'PSU': 'Nguồn điện (PSU)',
    'Case': 'Vỏ máy tính (Case)',
    'Tản nhiệt': 'Tản nhiệt',
  };

  return (
    <section className="py-6">
      <Container>
        <SectionTitle title="Build PC" />

        {/* Recommended builds */}
        <div className="mt-4">
          <h3 className="font-semibold mb-3">Cấu hình khuyến nghị</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockRecommendedBuilds.map((build) => (
              <div key={build.id} className="bg-white rounded-xl p-4 border border-gray-100">
                <img src={build.image} alt={build.name} className="w-full h-40 object-cover rounded-lg bg-gray-100" />
                <h4 className="mt-3 font-medium">{build.name}</h4>
                <div className="mt-2 text-sm text-gray-600 space-y-1 max-h-28 overflow-auto">
                  {build.items.map((it) => (
                    <div key={it.type} className="flex justify-between">
                      <span>{it.type}</span>
                      <span className="text-gray-800">{it.product.name}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3">
                  <Price price={build.totalPrice} />
                  <div className="text-sm text-gray-500">⭐ {build.rating} · {build.reviewCount} đánh giá</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Build Summary */}
        <div className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-6 border border-red-100">
          <h3 className="font-semibold text-lg mb-4">Cấu hình PC của bạn</h3>

          {error && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}

          <div className="space-y-2 mb-4">
            {(Object.keys(items) as BuildPartType[]).map((partType) => {
              const item = items[partType];
              return (
                <div key={partType} className="flex justify-between items-center py-2 border-b border-red-100">
                  <span className="text-sm font-medium text-gray-700">{partTypeLabels[partType]}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 max-w-xs text-right">
                      {item.product ? item.product.name : 'Chưa chọn'}
                    </span>
                    {item.product && (
                      <span className="text-sm font-medium text-red-600">
                        <Price price={item.product.price} />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-4 border-t-2 border-red-200">
            <span className="font-semibold text-lg">Tổng cộng:</span>
            <span className="text-2xl font-bold text-red-600">
              <Price price={totalPrice} />
            </span>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={resetBuild}
              className="flex-1 px-4 py-2 bg-white border border-red-300 text-red-600 rounded-lg font-medium hover:bg-red-50 transition"
            >
              Reset
            </button>
            <button className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition">
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>

        {/* Part options with Pagination */}
        <div className="mt-8">
          <h3 className="font-semibold mb-3">Chọn linh kiện</h3>

          {isLoading && (
            <div className="text-center py-8">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
              </div>
              <p className="mt-2 text-gray-600">Đang tải cấu hình...</p>
            </div>
          )}

          {!isLoading && (
            <div className="space-y-8">
              {(Object.keys(partData) as BuildPartType[]).map((partType) => {
                const { data: products, total, current, pageSize } = partData[partType];
                const partIsLoading = isPartLoading[partType];

                return (
                  <div key={partType}>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium">{partTypeLabels[partType]}</h4>
                      {total > 0 && (
                        <span className="text-sm text-gray-500">
                          {total} sản phẩm
                        </span>
                      )}
                    </div>

                    {partIsLoading ? (
                      <div className="text-center py-12 min-h-[280px] flex items-center justify-center">
                        <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-red-600"></div>
                      </div>
                    ) : products.length === 0 ? (
                      <div className="text-center py-12 text-gray-500 min-h-[100px]">
                        Không có sản phẩm nào trong danh mục này
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                          {products.map((product) => (
                            <ProductCard
                              key={product.id}
                              product={product}
                              isSelected={selectedParts[partType] === product.id}
                              onSelect={(p) => handleSelectPart(partType, p.id)}
                            />
                          ))}
                        </div>

                        {total > pageSize && (
                          <Pagination
                            current={current}
                            pageSize={pageSize}
                            total={total}
                            onPageChange={(page) => changePartPage(partType, page)}
                          />
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

