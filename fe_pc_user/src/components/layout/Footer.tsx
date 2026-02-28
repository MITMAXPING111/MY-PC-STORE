import React from 'react';
import { MapPin, Phone, Mail, Facebook, Youtube, Instagram } from 'lucide-react';
import { Container } from './Container';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <Container className="py-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="bg-gradient-to-r from-red-600 to-red-500 text-white font-bold text-xl px-3 py-1.5 rounded-lg tracking-tighter inline-block mb-4">
              TECH<span className="text-yellow-300">PC</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Chuyên cung cấp PC Gaming, Laptop, Linh kiện và Phụ kiện công nghệ chính hãng.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-500 transition">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-500 transition">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-500 transition">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-white mb-4">Về TechPC</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-400 transition">Giới thiệu</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Tuyển dụng</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Tin tức</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Liên hệ</a></li>
            </ul>
          </div>

          {/* Policy */}
          <div>
            <h4 className="font-semibold text-white mb-4">Chính sách</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-400 transition">Chính sách bảo hành</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Chính sách đổi trả</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Chính sách vận chuyển</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Chính sách bảo mật</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-400 transition">Hướng dẫn mua hàng</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Hướng dẫn trả góp</a></li>
              <li><a href="#" className="hover:text-red-400 transition">Tra cứu đơn hàng</a></li>
              <li><a href="#" className="hover:text-red-400 transition">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Liên hệ</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-red-400 flex-shrink-0" />
                <span>123 Nguyễn Văn Cừ, Q5, TP.HCM</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-400" />
                <span>1900.xxxx</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-400" />
                <span>support@techpc.vn</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">© 2025 TechPC. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500">Thanh toán:</span>
            <div className="flex gap-2">
              <div className="w-10 h-6 bg-gray-800 rounded flex items-center justify-center text-xs font-semibold">
                VISA
              </div>
              <div className="w-10 h-6 bg-gray-800 rounded flex items-center justify-center text-xs font-semibold">
                MC
              </div>
              <div className="w-10 h-6 bg-gray-800 rounded flex items-center justify-center text-xs font-semibold">
                JCB
              </div>
              <div className="w-10 h-6 bg-gray-800 rounded flex items-center justify-center text-xs font-semibold">
                COD
              </div>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
};

