export interface Promotion {
  id: string;
  name: string;
  description: string;
  discountPercent: number;
  startDate: string;
  endDate: string;
  productIds?: string[];
  categoryIds?: string[];
  isActive: boolean;
}

