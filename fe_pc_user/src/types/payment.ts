export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon?: string;
  isActive: boolean;
}

export interface Payment {
  id: string;
  orderId: string;
  method: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdAt: string;
  updatedAt: string;
}

