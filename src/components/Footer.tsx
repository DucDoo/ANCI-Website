import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-1.5 group mb-6">
              <span className="text-3xl font-display font-bold tracking-tighter text-gold">ANCI</span>
              <span className="text-3xl font-display font-normal tracking-[0.2em] text-white">DESIGN</span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed">
              ANCI cùng bạn xây dựng những ước mơ! Đơn vị thiết kế và thi công nhà đẹp hàng đầu tại Đà Nẵng.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/Ancidesignandbuilding/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Liên kết nhanh</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#about" className="hover:text-gold transition-colors">Về chúng tôi</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Dịch vụ</a></li>
              <li><a href="#projects" className="hover:text-gold transition-colors">Dự án tiêu biểu</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Liên hệ tư vấn</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Dịch vụ</h4>
            <ul className="space-y-4 text-sm text-white/50">
              <li><a href="#" className="hover:text-gold transition-colors">Thiết kế biệt thự</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Nội thất căn hộ</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Kiến trúc văn phòng</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Cải tạo công trình</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold uppercase tracking-widest text-sm mb-6">Bản tin</h4>
            <p className="text-sm text-white/50 mb-6">Đăng ký để nhận những xu hướng kiến trúc mới nhất.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email của bạn"
                className="bg-zinc-900 border border-white/10 border-r-0 p-3 text-sm outline-none focus:border-gold w-full"
              />
              <button className="bg-gold text-dark px-4 font-bold text-xs uppercase tracking-widest hover:bg-white transition-all">
                Gửi
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30 uppercase tracking-widest">
          <p>© 2026 ANCI DESIGN. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
