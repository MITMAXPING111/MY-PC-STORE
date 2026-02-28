import React, { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { SectionTitle } from '@/components/common/SectionTitle';
import { mockRecommendedBuilds } from '@/data';
import { Price } from '@/components/common/Price';
import { useBuildPC } from '@/hooks/useBuildPC';
import { usePagination } from '@/hooks/usePagination';
import { BuildPartType } from '@/services/buildpc.service';
import { ProductCard } from '@/components/buildpc/ProductCard';
import { Pagination } from '@/components/common/Pagination';

export const BuildPCPageWithPagination: React.FC = () => {
  const { items, totalPrice, isLoading, error, partOptions, selectPart, resetBuild } = useBuildPC();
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

  // State để lưu trang hiện tại cho mỗi loại linh kiện
  const [partPages, setPartPages] = useState<Record<BuildPartType, number>>({
    'CPU': 1,
    'Mainboard': 1,
    'VGA': 1,
    'RAM': 1,
    'SSD': 1,
    'PSU': 1,
    'Case': 1,
    'Tản nhiệt': 1,
  });

  const handleSelectPart = (partType: BuildPartType, productId: string) => {
    const product = partOptions[partType]?.find(p => p.id === productId) || null;
    selectPart(partType, product);
    setSelectedParts(prev => ({
      ...prev,
      [partType]: productId,
    }));
  };

  const handlePageChange = (partType: BuildPartType, page: number) => {
    setPartPages(prev => ({
      ...prev,
      [partType]: page,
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

  // Số sản phẩm hiển thị trên mỗi trang
  const ITEMS_PER_PAGE = 12;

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
              <p className="mt-2 text-gray-600">Đang tải dữ liệu...</p>
            </div>
          )}

          {!isLoading && (
            <div className="space-y-8">
              {(Object.keys(partOptions) as BuildPartType[]).map((partType) => {
                const options = partOptions[partType] || [];
                const currentPage = partPages[partType];
                
                // Tính toán phân trang
                const totalPages = Math.ceil(options.length / ITEMS_PER_PAGE);
                const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
                const endIndex = startIndex + ITEMS_PER_PAGE;
                const paginatedOptions = options.slice(startIndex, endIndex);

                return (
                  <div key={partType}>
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-medium">{partTypeLabels[partType]}</h4>
                      {options.length > 0 && (
                        <span className="text-sm text-gray-500">
                          {options.length} sản phẩm
                        </span>
                      )}
                    </div>

                    {options.length === 0 ? (
                      <div className="text-center py-4 text-gray-500">
                        Không có sản phẩm nào trong danh mục này
                      </div>
                    ) : (
                      <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                          {paginatedOptions.map((product) => (
                            <ProductCard
                              key={product.id}
                              product={product}
                              isSelected={selectedParts[partType] === product.id}
                              onSelect={(p) => handleSelectPart(partType, p.id)}
                            />
                          ))}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                          <Pagination
                            current={currentPage}
                            pageSize={ITEMS_PER_PAGE}
                            total={options.length}
                            onPageChange={(page) => handlePageChange(partType, page)}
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

