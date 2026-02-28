import React from 'react';
import { Phone, Mail } from 'lucide-react';
import { Container } from './Container';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white text-xs py-2">
      <Container>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" />
              Hotline: 1900.xxxx
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <Mail className="w-3 h-3" />
              support@techpc.vn
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-red-400 transition">
              Tra cứu đơn hàng
            </a>
            <a href="#" className="hover:text-red-400 transition">
              Hệ thống cửa hàng
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
};

