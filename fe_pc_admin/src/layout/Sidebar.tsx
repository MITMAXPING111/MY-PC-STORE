import React, { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Folder,
  Users,
  Star,
  Percent,
  Warehouse,
  BarChart3,
  FileText,
  Settings,
  UserCog,
  LogOut,
  ListOrdered,
} from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  section?: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: 'Main',
    items: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        icon: <LayoutDashboard className="w-5 h-5" />,
        path: '/dashboard',
      },
      {
        id: 'orders',
        label: 'Đơn hàng',
        icon: <ShoppingBag className="w-5 h-5" />,
        path: '/orders',
        badge: 24,
      },
      {
        id: 'order-items',
        label: 'Mục đơn hàng',
        icon: <ListOrdered className="w-5 h-5" />,
        path: '/order-items',
      },
      {
        id: 'products',
        label: 'Sản phẩm',
        icon: <Package className="w-5 h-5" />,
        path: '/products',
      },
      {
        id: 'categories',
        label: 'Danh mục',
        icon: <Folder className="w-5 h-5" />,
        path: '/categories',
      },
      {
        id: 'customers',
        label: 'Khách hàng',
        icon: <Users className="w-5 h-5" />,
        path: '/customers',
      },
      {
        id: 'reviews',
        label: 'Đánh giá',
        icon: <Star className="w-5 h-5" />,
        path: '/reviews',
        badge: 8,
      },
      {
        id: 'promotions',
        label: 'Khuyến mãi',
        icon: <Percent className="w-5 h-5" />,
        path: '/promotions',
      },
      {
        id: 'stores',
        label: 'Kho hàng',
        icon: <Warehouse className="w-5 h-5" />,
        path: '/stores',
      },
    ],
  },
  {
    title: 'Báo cáo',
    items: [
      {
        id: 'reports',
        label: 'Thống kê',
        icon: <BarChart3 className="w-5 h-5" />,
        path: '/reports',
      },
      {
        id: 'revenue',
        label: 'Báo cáo doanh thu',
        icon: <FileText className="w-5 h-5" />,
        path: '/revenue',
      },
    ],
  },
  {
    title: 'Hệ thống',
    items: [
      {
        id: 'settings',
        label: 'Cài đặt',
        icon: <Settings className="w-5 h-5" />,
        path: '/settings',
      },
      {
        id: 'roles',
        label: 'Phân quyền',
        icon: <UserCog className="w-5 h-5" />,
        path: '/roles',
      },
    ],
  },
];

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen = true, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavClick = (path: string) => {
    navigate(path);
    onClose?.();
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside
      className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white transform ${isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 transition-transform duration-300 flex flex-col`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-lg px-2.5 py-1 rounded-lg tracking-tighter">
            TECH<span className="text-yellow-300">PC</span>
          </div>
          <span className="text-sm font-medium text-gray-400">Admin</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-6 overflow-y-auto scrollbar-thin">
        {navSections.map((section) => (
          <div key={section.title}>
            {section.title !== 'Main' && (
              <p className="px-3 text-xs font-medium text-gray-500 uppercase mb-2">
                {section.title}
              </p>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.path)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition text-sm font-medium ${isActive(item.path)
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                >
                  {item.icon}
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">
            A
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Admin User</p>
            <p className="text-xs text-gray-500 truncate">admin@techpc.vn</p>
          </div>
          <button className="text-gray-400 hover:text-white transition">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </aside>
  );
};

