import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProductById } from '../../services/productsService';
import { Product } from '../../types';

const SpecTable: React.FC<{ specs: any }> = ({ specs }) => {
  if (!specs) return null;

  let specData: Record<string, any>;
  if (typeof specs === 'string') {
    try {
      specData = JSON.parse(specs);
    } catch (e) {
      // If parsing fails, just display as text
      return (
        <div className="mt-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Thông số kỹ thuật</p>
          <p className="text-sm whitespace-pre-wrap bg-gray-50 p-3 rounded-lg">{specs}</p>
        </div>
      );
    }
  } else {
    specData = specs;
  }

  if (typeof specData !== 'object' || specData === null || Object.keys(specData).length === 0) {
    return null;
  }

  return (
    <div className="mt-4">
      <p className="text-sm font-medium text-gray-700 mb-2">Thông số kỹ thuật</p>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <tbody className="bg-white divide-y divide-gray-200">
            {Object.entries(specData).map(([key, value]) => (
              <tr key={key} className="hover:bg-gray-50">
                <td className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-50 w-1/3">{key}</td>
                <td className="px-4 py-2 text-sm text-gray-800">{String(value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ProductDetail: React.FC = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        if (!productId) return;
        const data = await getProductById(Number(productId));
        setProduct(data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [productId]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <div className="animate-pulse h-6 bg-gray-200 w-40 rounded" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <p className="text-gray-600">Không tìm thấy sản phẩm.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Chi tiết sản phẩm</h1>
        <div className="flex items-center gap-2">
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 hover:bg-gray-200"
            onClick={() => navigate(-1)}
          >
            Quay lại
          </button>
          <button
            className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700"
            onClick={() => navigate(`/products/${product.productId}/edit`)}
          >
            Chỉnh sửa
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          {product.featuredImage ? (
            <img src={product.featuredImage} alt={product.productName} className="rounded-lg w-full object-cover" />
          ) : (
            <div className="w-full aspect-video bg-gray-100 rounded-lg" />
          )}
        </div>
        <div className="md:col-span-2 space-y-3">
          <div>
            <p className="text-xs text-gray-500">Tên sản phẩm</p>
            <p className="text-base font-medium">{product.productName}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500">Mã sản phẩm</p>
              <p className="text-sm">{product.productCode ?? '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Giá</p>
              <p className="text-sm font-semibold">
                {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Số lượng</p>
              <p className="text-sm">{product.stockQuantity ?? (product as any).quantity ?? '-'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Trạng thái</p>
              <p className="text-sm">{product.isActive ? 'Đang bán' : 'Ẩn'}</p>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500">Mô tả</p>
            <p className="text-sm whitespace-pre-wrap">{product.description || '-'}</p>
          </div>
        </div>
      </div>

      {/* Specifications Section */}
      {product.specifications && (
        <div className="bg-white rounded-xl border border-gray-100 p-6">
          <SpecTable specs={product.specifications} />
        </div>
      )}
    </div>
  );
};

