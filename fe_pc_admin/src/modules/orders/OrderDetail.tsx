import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Order, OrderItem } from '../../types';
import { getOrderById, updateOrder } from '../../services/ordersService';
import { getCustomerById } from '../../services/customersService';
import { getOrderItemsByOrderId } from '../../services/orderItemsService';
import { getProductById } from '../../services/productsService';
import { StatusBadge } from '../../components/common/StatusBadge';
import { useToast } from '../../components/common/ToastProvider';
import { ArrowLeft, User, MapPin, CreditCard, Package, CheckCircle, AlertCircle } from 'lucide-react';

const formatCurrency = (value: number | undefined) => {
  if (value === undefined || value === null) return 'N/A';
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
};

const formatDate = (dateString: string | undefined) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleString('vi-VN');
};



export const OrderDetail: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { showToast } = useToast();
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  useEffect(() => {
    const fetchOrderDetails = async () => {
      if (!orderId) return;
      setLoading(true);
      try {
        const numericOrderId = parseInt(orderId, 10);
        const orderData = await getOrderById(numericOrderId);

        if (orderData) {
          // Tải thông tin khách hàng và các mục trong đơn hàng song song
          const [customerData, itemsData] = await Promise.all([
            getCustomerById(orderData.customerId),
            getOrderItemsByOrderId(numericOrderId)
          ]);

          // Lấy thông tin chi tiết cho từng sản phẩm
          const itemsWithProductDetails = await Promise.all(
            itemsData.map(async (item) => {
              try {
                // Gọi API để lấy tên và thông tin khác của sản phẩm
                const product = await getProductById(item.productId);
                return { ...item, product: product || undefined }; // Gắn thông tin sản phẩm vào
              } catch (productError) {
                console.error(`Lỗi khi tải sản phẩm ${item.productId}:`, productError);
                return item; // Nếu lỗi, trả về item gốc
              }
            })
          );

          if (customerData?.phoneNumber) {
            customerData.phone = customerData.phoneNumber;
          }
          setOrder({ ...orderData, customer: customerData || undefined });
          setOrderItems(itemsWithProductDetails);
          setIsConfirmed(orderData.orderStatus !== 'Pending');
        } else {
          setError('Không tìm thấy đơn hàng.');
        }
      } catch (err) {
        setError('Lỗi khi tải chi tiết đơn hàng.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrderDetails();
  }, [orderId]);

  const handleConfirmOrder = async () => {
    if (!order) return;
    try {
      setConfirming(true);
      const payload = {
        orderId: order.orderId,
        storeId: order.storeId,
        customerId: order.customerId,
        orderCode: order.orderCode,
        shippingAddress: order.shippingAddress ?? null,
        shippingCity: order.shippingCity ?? null,
        shippingDistrict: order.shippingDistrict ?? null,
        shippingPostalCode: order.shippingPostalCode ?? null,
        subTotal: order.subTotal ?? order.totalAmount,
        shippingFee: order.shippingFee ?? 0,
        discountAmount: order.discountAmount ?? 0,
        totalAmount: order.totalAmount,
        paymentMethod: order.paymentMethod ?? null,
        paymentStatus: order.paymentStatus ?? 'Pending',
        orderStatus: 'Confirmed',
        isActive: order.isActive ?? true,
        notes: order.notes ?? null,
      } as any;
      await updateOrder(order.orderId, payload);
      setOrder({ ...order, orderStatus: 'Confirmed' });
      setIsConfirmed(true);
      showToast({ type: 'success', message: 'Xác nhận đơn hàng thành công!' });
    } catch (err: any) {
      console.error(err);
      showToast({ type: 'error', message: 'Xác nhận đơn hàng thất bại!' });
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return <div className="p-6 text-center">Đang tải chi tiết đơn hàng...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">{error}</div>;
  }

  if (!order) {
    return <div className="p-6 text-center">Không có thông tin đơn hàng để hiển thị.</div>;
  }

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Confirmation Dialog */}
      {order.orderStatus === 'Pending' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold">Xác nhận đơn hàng</h3>
            </div>
            <p className="text-gray-600 mb-6">
              Đơn hàng này chưa được xác nhận. Bạn cần xác nhận đơn hàng trước khi có thể thay đổi trạng thái hoặc chỉnh sửa thông tin.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => window.history.back()}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200"
              >
                Quay lại
              </button>
              <button
                onClick={handleConfirmOrder}
                disabled={confirming}
                className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-60 flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" /> {confirming ? 'Đang xác nhận...' : 'Xác nhận ngay'}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Link to="/orders" className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-5 h-5" />
            Quay lại danh sách đơn hàng
          </Link>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-3">
                Đơn hàng {order.orderCode}
                <StatusBadge status={order.orderStatus as any} />
              </h1>
              <p className="text-gray-500 mt-1">
                Ngày đặt: {formatDate(order.orderDate)}
              </p>
            </div>
            <div className="flex items-center gap-3 self-start md:self-auto">
              {order.orderStatus === 'Pending' && (
                <button
                  onClick={handleConfirmOrder}
                  disabled={confirming}
                  className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 disabled:opacity-60 flex items-center gap-2"
                  title="Xác nhận đơn hàng"
                >
                  <CheckCircle className="w-4 h-4" /> {confirming ? 'Đang xác nhận...' : 'Xác nhận đơn'}
                </button>
              )}
              <Link to={`/orders/${order.orderId}/edit`} className="px-4 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800">Chỉnh sửa</Link>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Order Status Timeline */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">Trạng thái đơn hàng</h2>
              <div className="flex items-center justify-between">
                <div className="flex flex-col items-center flex-1">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mb-2">✓</div>
                  <p className="text-xs font-medium text-center">Đã đặt hàng</p>
                </div>
                <div className="flex-1 h-1 bg-green-500 mx-2"></div>
                <div className={`flex flex-col items-center flex-1`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-2 ${['Confirmed', 'Shipping', 'Completed'].includes(order.orderStatus as string) ? 'bg-green-500' : 'bg-gray-300'}`}>
                    {['Confirmed', 'Shipping', 'Completed'].includes(order.orderStatus as string) ? '✓' : '○'}
                  </div>
                  <p className="text-xs font-medium text-center">Xác nhận</p>
                </div>
                <div className={`flex-1 h-1 mx-2 ${['Shipping', 'Completed'].includes(order.orderStatus as string) ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`flex flex-col items-center flex-1`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-2 ${['Shipping', 'Completed'].includes(order.orderStatus as string) ? 'bg-green-500' : 'bg-gray-300'}`}>
                    {['Shipping', 'Completed'].includes(order.orderStatus as string) ? '✓' : '○'}
                  </div>
                  <p className="text-xs font-medium text-center">Đang giao</p>
                </div>
                <div className={`flex-1 h-1 mx-2 ${order.orderStatus === 'Completed' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                <div className={`flex flex-col items-center flex-1`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-2 ${order.orderStatus === 'Completed' ? 'bg-green-500' : 'bg-gray-300'}`}>
                    {order.orderStatus === 'Completed' ? '✓' : '○'}
                  </div>
                  <p className="text-xs font-medium text-center">Hoàn thành</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><Package /> Sản phẩm trong đơn</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                      <th scope="col" className="px-4 py-3"></th>
                      <th scope="col" className="px-4 py-3">Sản phẩm</th>
                      <th scope="col" className="px-4 py-3 text-center">Số lượng</th>
                      <th scope="col" className="px-4 py-3 text-right">Đơn giá</th>
                      <th scope="col" className="px-4 py-3 text-right">Giảm giá</th>
                      <th scope="col" className="px-4 py-3 text-right">Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderItems.length > 0 ? (
                      orderItems.map((item) => (
                        <tr key={item.itemId} className="border-b hover:bg-gray-50">
                          <td className="px-4 py-3">
                            {item.product?.featuredImage ? (
                              <img
                                src={item.product.featuredImage}
                                alt={item.product?.productName || 'product'}
                                className="w-12 h-12 object-cover rounded"
                              />
                            ) : (
                              <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                                <Package className="w-6 h-6 text-gray-400" />
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900">
                              {item.product?.productName || `Sản phẩm #${item.productId}`}
                            </div>
                            {item.product?.productCode && (
                              <div className="text-xs text-gray-400">
                                Mã: {item.product.productCode}
                              </div>
                            )}
                          </td>
                          <td className="px-4 py-3 text-center">{item.quantity}</td>
                          <td className="px-4 py-3 text-right">{formatCurrency(item.unitPrice)}</td>
                          <td className="px-4 py-3 text-right">{formatCurrency(item.discountPrice)}</td>
                          <td className="px-4 py-3 text-right font-semibold">{formatCurrency(item.totalPrice)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={6} className="text-center py-4">Không có sản phẩm nào trong đơn hàng.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><CreditCard /> Thanh toán</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Phương thức:</span>
                  <span className="font-medium">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Trạng thái TT:</span>
                  <span className="font-medium">{order.paymentStatus}</span>
                </div>
                <hr className="my-3" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Tổng phụ:</span>
                  <span className="font-medium">{formatCurrency(order.subTotal)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Phí vận chuyển:</span>
                  <span className="font-medium">{formatCurrency(order.shippingFee)}</span>
                </div>
                <div className="flex justify-between items-center text-red-500">
                  <span className="text-gray-500">Giảm giá:</span>
                  <span className="font-medium">- {formatCurrency(order.discountAmount)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Ghi chú:</span>
                  <span className="text-gray-600 italic text-right">{order.notes || 'Không có ghi chú.'}</span>
                </div>

                <hr className="my-3" />
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Tổng cộng:</span>
                  <span className="text-blue-600">{formatCurrency(order.totalAmount)}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Customer Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><User /> Khách hàng</h2>
              <div className="flex flex-col items-center text-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mb-3">
                  {order.customer?.fullName?.charAt(0).toUpperCase() || 'K'}
                </div>
                <p className="text-lg font-semibold">{order.customer?.fullName || 'N/A'}</p>
              </div>
              <div className="space-y-3 border-t pt-4">
                <div className="flex items-start gap-3">
                  <span className="text-gray-400 text-sm"></span>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <p className="text-sm font-medium break-all">{order.customer?.email || 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-gray-400 text-sm"></span>
                  <div>
                    <p className="text-xs text-gray-500">Số điện thoại</p>
                    <p className="text-sm font-medium">{order.customer?.phone || 'N/A'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Address Card */}
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2"><MapPin /> Địa chỉ giao hàng</h2>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-base font-medium text-gray-900 mb-2">
                  {order.shippingAddress}
                </p>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{order.shippingDistrict}, {order.shippingCity}</p>
                  <p>Mã bưu điện: {order.shippingPostalCode}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
