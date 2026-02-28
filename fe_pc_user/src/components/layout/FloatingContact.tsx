import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';

export const FloatingContact: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a
        href="#"
        className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
      <a
        href="#"
        className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-110 transition"
      >
        <Phone className="w-6 h-6" />
      </a>
    </div>
  );
};

