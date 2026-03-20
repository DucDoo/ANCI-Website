import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function FloatingContact() {
  const zaloNumber = '0325012356'; // Số điện thoại Zalo của bạn
  const messengerId = 'Ancidesignandbuilding'; // ID Fanpage hoặc cá nhân của bạn

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      {/* Zalo Button */}
      <motion.a
        href={`https://zalo.me/${zaloNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors group relative"
      >
        <span className="absolute right-full mr-4 bg-white text-dark px-3 py-1 rounded-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
          Chat Zalo
        </span>
        <MessageCircle size={28} />
      </motion.a>

      {/* Messenger Button */}
      <motion.a
        href={`https://m.me/${messengerId}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-gradient-to-tr from-blue-500 to-purple-500 text-white rounded-full flex items-center justify-center shadow-lg hover:from-blue-600 hover:to-purple-600 transition-colors group relative"
      >
        <span className="absolute right-full mr-4 bg-white text-dark px-3 py-1 rounded-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
          Messenger
        </span>
        <MessageCircle size={28} />
      </motion.a>

      {/* Call Button */}
      <motion.a
        href={`tel:${zaloNumber}`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-gold text-dark rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors group relative"
      >
        <span className="absolute right-full mr-4 bg-white text-dark px-3 py-1 rounded-md text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
          Gọi ngay
        </span>
        <Phone size={28} />
      </motion.a>
    </div>
  );
}
