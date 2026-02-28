import React, { useState } from 'react';
import { Search, Wrench, Heart, ShoppingCart, User, LogOut, MapPin, ClipboardList } from 'lucide-react';
import { Container } from './Container';
import { NavBar } from './NavBar';
import { mockCartSummary } from '@/data';
import { Link, useNavigate } from 'react-router-dom';
import { useUserStore } from '@/store/user.store';

export const Header: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <Container className="py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-xl px-3 py-1.5 rounded-lg tracking-tighter">
              TECH<span className="text-yellow-300">PC</span>
            </div>
          </a>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm sản phẩm, thương hiệu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 pr-12 border border-gray-200 rounded-lg focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 text-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-500 text-white p-1.5 rounded-md hover:bg-red-600 transition">
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <Link to="/build-pc" className="flex flex-col items-center text-gray-600 hover:text-red-500 transition">
              <Wrench className="w-5 h-5" />
              <span className="text-xs mt-0.5 hidden sm:block">Build PC</span>
            </Link>
            <Link to="/wishlist" className="flex flex-col items-center text-gray-600 hover:text-red-500 transition">
              <Heart className="w-5 h-5" />
              <span className="text-xs mt-0.5 hidden sm:block">Yêu thích</span>
            </Link>
            <Link to="/cart" className="flex flex-col items-center text-gray-600 hover:text-red-500 transition relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {mockCartSummary.itemCount}
              </span>
              <span className="text-xs mt-0.5 hidden sm:block">Giỏ hàng</span>
            </Link>
            <Link to="/account" className="flex flex-col items-center text-gray-600 hover:text-red-500 transition">
              <User className="w-5 h-5" />
              <span className="text-xs mt-0.5 hidden sm:block">Tài khoản</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              className="w-full px-4 py-2 pr-10 border border-gray-200 rounded-lg focus:outline-none focus:border-red-500 text-sm"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-red-500">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Container>

      <NavBar />
    </header>
  );
};

