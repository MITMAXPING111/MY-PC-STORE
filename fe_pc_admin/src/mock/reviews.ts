import { Review } from '../types';

export const mockReviews: Review[] = [
  {
    id: '1',
    productId: '1',
    customerId: 'cust1',
    customerName: 'Nguyễn Văn A',
    rating: 5,
    title: 'Sản phẩm tuyệt vời',
    content: 'PC gaming này rất mạnh, chơi game mượt mà',
    status: 'approved',
    createdAt: '2025-01-10T00:00:00Z',
    updatedAt: '2025-01-10T00:00:00Z',
  },
  {
    id: '2',
    productId: '2',
    customerId: 'cust2',
    customerName: 'Trần Thị B',
    rating: 4,
    title: 'Tốt nhưng hơi đắt',
    content: 'Laptop gaming ASUS ROG rất tốt nhưng giá hơi cao',
    status: 'approved',
    createdAt: '2025-01-12T00:00:00Z',
    updatedAt: '2025-01-12T00:00:00Z',
  },
  {
    id: '3',
    productId: '3',
    customerId: 'cust3',
    customerName: 'Lê Văn C',
    rating: 3,
    title: 'Bình thường',
    content: 'CPU này bình thường, không có gì đặc biệt',
    status: 'pending',
    createdAt: '2025-01-14T00:00:00Z',
    updatedAt: '2025-01-14T00:00:00Z',
  },
];

