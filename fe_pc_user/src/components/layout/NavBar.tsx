import React from 'react';
import { Menu, Zap } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { Container } from './Container';
import { mockCategories } from '@/data';


export const NavBar: React.FC = () => {

  // Map the top-level nav items to existing mock category IDs
  const navNames = ['PC Gaming', 'Laptop', 'Màn hình', 'Linh kiện', 'Gaming Gear', 'Phụ kiện'] as const;
  const categories = navNames
    .map((name) => mockCategories.find((c) => c.name === name))
    .filter(Boolean) as { id: string; name: string }[];

  const flashSale = mockCategories.find((c) => c.name === 'Flash Sale');

  return (
    <nav className="bg-gray-900 text-white">
      <Container>
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
          <button className="flex items-center gap-2 bg-red-600 px-4 py-3 font-medium text-sm whitespace-nowrap">
            <Menu className="w-4 h-4" />
            Danh mục
          </button>
          {categories.map((category) => (
            <RouterLink
              key={category.id}
              to={`/categories/${category.id}`}
              className="px-4 py-3 text-sm hover:text-red-400 transition whitespace-nowrap"
            >
              {category.name}
            </RouterLink>
          ))}
          {flashSale && (
            <ScrollLink
              to="flash-sale-section"
              spy={true}
              smooth={true}
              offset={-70} // Adjust this offset based on your header's height
              duration={500}
              className="px-4 py-3 text-sm text-yellow-400 font-medium hover:text-yellow-300 transition whitespace-nowrap flex items-center gap-1 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              Flash Sale
            </ScrollLink>
          )}
        </div>
      </Container>
    </nav>
  );
};

