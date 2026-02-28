import { useState, useEffect, useCallback } from 'react';
import { Product, PaginatedResponse } from '@/types/product';
import { buildPCService, BuildPartType } from '@/services/buildpc.service';
import { categoryService } from '@/services/category.service';

export interface BuildItem {
  type: BuildPartType;
  product: Product | null;
}

export interface BuildPCState {
  items: Record<BuildPartType, BuildItem>;
  totalPrice: number;
  isLoading: boolean; // Global loading for initial data
  isPartLoading: Record<BuildPartType, boolean>; // Per-part loading for pagination
  error: string | null;
}

export interface PartData extends PaginatedResponse<Product> { }

const PART_TYPES: BuildPartType[] = ['CPU', 'Mainboard', 'VGA', 'RAM', 'SSD', 'PSU', 'Case', 'Tản nhiệt'];

const CATEGORY_SLUG_MAP: Record<BuildPartType, string> = {
  'CPU': 'cpu',
  'Mainboard': 'mainboard',
  'VGA': 'vga',
  'RAM': 'ram',
  'SSD': 'ssd',
  'PSU': 'psu',
  'Case': 'case',
  'Tản nhiệt': 'cooler',
};

const initialPartData = PART_TYPES.reduce((acc, type) => {
  acc[type] = { data: [], total: 0, current: 1, pageSize: 12 };
  return acc;
}, {} as Record<BuildPartType, PartData>);

const initialPartLoading = PART_TYPES.reduce((acc, type) => {
  acc[type] = false;
  return acc;
}, {} as Record<BuildPartType, boolean>);

export const useBuildPC = () => {
  const [state, setState] = useState<BuildPCState>({
    items: PART_TYPES.reduce((acc, type) => ({ ...acc, [type]: { type, product: null } }), {} as Record<BuildPartType, BuildItem>),
    totalPrice: 0,
    isLoading: true,
    isPartLoading: initialPartLoading,
    error: null,
  });

  const [partData, setPartData] = useState<Record<BuildPartType, PartData>>(initialPartData);
  const [categoryMap, setCategoryMap] = useState<Record<string, number>>({});

  const loadCategories = useCallback(async (): Promise<Record<string, number>> => {
    try {
      const categories: any[] = await categoryService.getAll();
      const map: Record<BuildPartType, number> = {} as any;
      const KEYWORDS: Record<BuildPartType, string[]> = {
        'CPU': ['cpu', 'processor', 'bộ xử lý'],
        'Mainboard': ['mainboard', 'bo mạch', 'bo mạch chủ', 'motherboard', 'mb'],
        'VGA': ['vga', 'gpu', 'card đồ họa', 'card man hinh', 'card màn hình'],
        'RAM': ['ram', 'memory', 'bộ nhớ'],
        'SSD': ['ssd', 'ổ cứng', 'storage'],
        'PSU': ['psu', 'nguồn', 'power supply'],
        'Case': ['case', 'vỏ máy', 'vo may', 'chassis'],
        'Tản nhiệt': ['tản nhiệt', 'tan nhiet', 'cooler', 'fan', 'aio'],
      };
      for (const partType of PART_TYPES) {
        const slug = CATEGORY_SLUG_MAP[partType];
        const keywords = KEYWORDS[partType].map(k => k.toLowerCase());
        const category = categories.find((c: any) => {
          const name = (c.name || '').toString().toLowerCase();
          const slugVal = (c.slug || '').toString().toLowerCase();
          return slugVal === slug || keywords.some(k => name.includes(k) || slugVal.includes(k));
        });
        if (category) map[partType] = Number(category.id);
      }
      setCategoryMap(map);
      return map;
    } catch (error) {
      console.warn('Could not load categories from API.', error);
      setState(prev => ({ ...prev, error: 'Failed to load categories.' }));
      return {};
    }
  }, []);

  const fetchPartOptionsPage = useCallback(async (partType: BuildPartType, page: number, categoryId: number) => {
    setState(prev => ({ ...prev, isPartLoading: { ...prev.isPartLoading, [partType]: true } }));
    try {
      const result = await buildPCService.getProductsByCategory(categoryId, page, 12);
      setPartData(prev => ({ ...prev, [partType]: result }));
    } catch (error) {
      console.error(`Failed to fetch page ${page} for ${partType}:`, error);
      setState(prev => ({ ...prev, error: `Failed to load ${partType} products.` }));
    } finally {
      setState(prev => ({ ...prev, isPartLoading: { ...prev.isPartLoading, [partType]: false } }));
    }
  }, []);

  useEffect(() => {
    const initialize = async () => {
      setState(prev => ({ ...prev, isLoading: true }));
      const catMap = await loadCategories();
      const hasCategories = Object.keys(catMap).length > 0;

      if (hasCategories) {
        try {
          await Promise.all(PART_TYPES.map(partType => {
            const categoryId = catMap[partType];
            if (categoryId) {
              return fetchPartOptionsPage(partType, 1, categoryId);
            }
            return Promise.resolve();
          }));
        } catch (error) {
          console.error('Failed to load initial part data', error);
          setState(prev => ({ ...prev, error: 'Failed to load product data.' }));
        }
      }
      setState(prev => ({ ...prev, isLoading: false }));
    };
    initialize();
  }, [loadCategories, fetchPartOptionsPage]);

  const selectPart = (partType: BuildPartType, product: Product | null) => {
    setState(prev => {
      const newItems = { ...prev.items, [partType]: { type: partType, product } };
      const totalPrice = Object.values(newItems).reduce((sum, item) => sum + (item.product?.price || 0), 0);
      return { ...prev, items: newItems, totalPrice };
    });
  };

  const resetBuild = () => {
    setState(prev => ({
      ...prev,
      items: PART_TYPES.reduce((acc, type) => ({ ...acc, [type]: { type, product: null } }), {} as Record<BuildPartType, BuildItem>),
      totalPrice: 0,
    }));
  };

  const changePartPage = (partType: BuildPartType, page: number) => {
    const categoryId = categoryMap[partType];
    if (categoryId) {
      fetchPartOptionsPage(partType, page, categoryId);
    }
  }

  return {
    ...state,
    partData,
    selectPart,
    resetBuild,
    changePartPage,
    categoryMap
  };
};

