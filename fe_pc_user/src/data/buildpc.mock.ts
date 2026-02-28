import { Product } from '@/types/product';

export type BuildPartType =
  | 'CPU'
  | 'Mainboard'
  | 'VGA'
  | 'RAM'
  | 'SSD'
  | 'PSU'
  | 'Case'
  | 'Tản nhiệt';

export interface BuildPartOption {
  type: BuildPartType;
  options: Product[];
}

export interface PcBuildItem {
  type: BuildPartType;
  product: Product;
}

export interface PcBuild {
  id: string;
  name: string;
  image: string;
  items: PcBuildItem[];
  totalPrice: number;
  rating: number;
  reviewCount: number;
}

// Minimal placeholder helpers
const img = (name: string) =>
  name.includes('monitor')
    ? '/assets/images/monitor-placeholder.svg'
    : name.includes('ram')
    ? '/assets/images/ram-placeholder.svg'
    : '/assets/images/pc-gaming-placeholder.svg';

// Component options to use in Build PC flow
export const mockBuildPartOptions: BuildPartOption[] = [
  {
    type: 'CPU',
    options: [
      {
        id: 'cpu-ryzen-7800x3d',
        name: 'AMD Ryzen 7 7800X3D',
        category: 'CPU',
        price: 10990000,
        originalPrice: 15990000,
        discount: 30,
        image: img('cpu'),
        rating: 4.9,
        reviewCount: 125,
        inStock: true,
      },
      {
        id: 'cpu-intel-i5-13400f',
        name: 'Intel Core i5-13400F',
        category: 'CPU',
        price: 4790000,
        image: img('cpu'),
        rating: 4.7,
        reviewCount: 210,
        inStock: true,
      },
    ],
  },
  {
    type: 'VGA',
    options: [
      {
        id: 'vga-4070ti-super',
        name: 'RTX 4070 Ti SUPER Gaming',
        category: 'VGA',
        price: 21990000,
        originalPrice: 28990000,
        discount: 25,
        image: img('vga'),
        rating: 4.8,
        reviewCount: 98,
        inStock: true,
      },
      {
        id: 'vga-4060',
        name: 'RTX 4060 8GB',
        category: 'VGA',
        price: 7990000,
        image: img('vga'),
        rating: 4.6,
        reviewCount: 140,
        inStock: true,
      },
    ],
  },
  {
    type: 'RAM',
    options: [
      {
        id: 'ram-trident-z5-32gb',
        name: 'G.Skill Trident Z5 RGB 32GB',
        category: 'RAM',
        price: 4290000,
        originalPrice: 4990000,
        discount: 15,
        image: img('ram'),
        rating: 4.8,
        reviewCount: 150,
        inStock: true,
      },
      {
        id: 'ram-corsair-vengeance-16gb',
        name: 'Corsair Vengeance 16GB (2x8GB)',
        category: 'RAM',
        price: 1790000,
        image: img('ram'),
        rating: 4.7,
        reviewCount: 110,
        inStock: true,
      },
    ],
  },
  {
    type: 'SSD',
    options: [
      {
        id: 'ssd-samsung-980-1tb',
        name: 'SSD Samsung 980 1TB',
        category: 'SSD',
        price: 1690000,
        image: img('ssd'),
        rating: 4.8,
        reviewCount: 145,
        inStock: true,
      },
      {
        id: 'ssd-wd-blue-500gb',
        name: 'SSD WD Blue 500GB',
        category: 'SSD',
        price: 999000,
        image: img('ssd'),
        rating: 4.6,
        reviewCount: 90,
        inStock: true,
      },
    ],
  },
  {
    type: 'Mainboard',
    options: [
      {
        id: 'mb-b650m',
        name: 'Mainboard B650M mATX',
        category: 'Mainboard',
        price: 3290000,
        image: img('mb'),
        rating: 4.6,
        reviewCount: 60,
        inStock: true,
      },
      {
        id: 'mb-z790',
        name: 'Mainboard Z790 ATX',
        category: 'Mainboard',
        price: 6290000,
        image: img('mb'),
        rating: 4.7,
        reviewCount: 45,
        inStock: true,
      },
    ],
  },
  {
    type: 'PSU',
    options: [
      {
        id: 'psu-750w-80plus-gold',
        name: 'PSU 750W 80+ Gold',
        category: 'PSU',
        price: 1990000,
        image: img('psu'),
        rating: 4.7,
        reviewCount: 85,
        inStock: true,
      },
      {
        id: 'psu-650w-80plus-bronze',
        name: 'PSU 650W 80+ Bronze',
        category: 'PSU',
        price: 1190000,
        image: img('psu'),
        rating: 4.5,
        reviewCount: 70,
        inStock: true,
      },
    ],
  },
  {
    type: 'Case',
    options: [
      {
        id: 'case-nzxt-h5',
        name: 'Case NZXT H5 Flow',
        category: 'Case',
        price: 1990000,
        image: img('case'),
        rating: 4.7,
        reviewCount: 55,
        inStock: true,
      },
      {
        id: 'case-lianli-lancool-216',
        name: 'Case Lian Li Lancool 216',
        category: 'Case',
        price: 2490000,
        image: img('case'),
        rating: 4.8,
        reviewCount: 40,
        inStock: true,
      },
    ],
  },
  {
    type: 'Tản nhiệt',
    options: [
      {
        id: 'cooler-240-argb',
        name: 'AIO 240 ARGB',
        category: 'Tản nhiệt',
        price: 1490000,
        image: img('cooler'),
        rating: 4.6,
        reviewCount: 65,
        inStock: true,
      },
      {
        id: 'cooler-air-tower',
        name: 'Cooler khí Tower 120mm',
        category: 'Tản nhiệt',
        price: 690000,
        image: img('cooler'),
        rating: 4.5,
        reviewCount: 50,
        inStock: true,
      },
    ],
  },
];

export const mockRecommendedBuilds: PcBuild[] = [
  {
    id: 'build-001',
    name: 'PC Gaming i5 + RTX 4060 (Khuyến nghị)',
    image: '/assets/images/pc-gaming-placeholder.svg',
    items: [
      { type: 'CPU', product: mockBuildPartOptions[0].options[1] },
      { type: 'VGA', product: mockBuildPartOptions[1].options[1] },
      { type: 'RAM', product: mockBuildPartOptions[2].options[0] },
      { type: 'SSD', product: mockBuildPartOptions[3].options[0] },
      { type: 'Mainboard', product: mockBuildPartOptions[4].options[0] },
      { type: 'PSU', product: mockBuildPartOptions[5].options[0] },
      { type: 'Case', product: mockBuildPartOptions[6].options[0] },
      { type: 'Tản nhiệt', product: mockBuildPartOptions[7].options[1] },
    ],
    totalPrice:
      4790000 + 7990000 + 4290000 + 1690000 + 3290000 + 1990000 + 1990000 + 690000,
    rating: 4.8,
    reviewCount: 120,
  },
  {
    id: 'build-002',
    name: 'PC Gaming Ryzen 7 + RTX 4070 Ti SUPER',
    image: '/assets/images/pc-gaming-placeholder.svg',
    items: [
      { type: 'CPU', product: mockBuildPartOptions[0].options[0] },
      { type: 'VGA', product: mockBuildPartOptions[1].options[0] },
      { type: 'RAM', product: mockBuildPartOptions[2].options[0] },
      { type: 'SSD', product: mockBuildPartOptions[3].options[0] },
      { type: 'Mainboard', product: mockBuildPartOptions[4].options[1] },
      { type: 'PSU', product: mockBuildPartOptions[5].options[0] },
      { type: 'Case', product: mockBuildPartOptions[6].options[1] },
      { type: 'Tản nhiệt', product: mockBuildPartOptions[7].options[0] },
    ],
    totalPrice:
      10990000 + 21990000 + 4290000 + 1690000 + 6290000 + 1990000 + 2490000 + 1490000,
    rating: 4.9,
    reviewCount: 85,
  },
];

