export interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  customerId: string;
  street: string;
  ward: string;
  district: string;
  city: string;
  zipCode: string;
  isDefault: boolean;
}

