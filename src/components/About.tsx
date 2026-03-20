import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-widest text-sm mb-4 block">Về chúng tôi</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Kiến tạo nhà đẹp <br />
              tại thành phố Đà Nẵng
            </h2>
            <p className="text-white/60 mb-6 leading-relaxed text-lg">
              ANCI Design là đơn vị chuyên tư vấn thiết kế và thi công kiến trúc - nội thất uy tín tại Đà Nẵng, mang đến những không gian sống hiện đại và tinh tế.
            </p>
            <p className="text-white/60 mb-8 leading-relaxed">
              Mỗi dự án của chúng tôi là một hành trình sáng tạo riêng biệt, nơi chúng tôi lắng nghe và thấu hiểu mong muốn của khách hàng để hiện thực hóa những không gian sống mơ ước. Chúng tôi tự hào về sự tỉ mỉ trong từng chi tiết và cam kết về chất lượng bền vững.
            </p>
            
            <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
              <div>
                <h4 className="text-3xl font-bold text-gold mb-1">250+</h4>
                <p className="text-sm uppercase tracking-widest text-white/40">Dự án hoàn thành</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-gold mb-1">15+</h4>
                <p className="text-sm uppercase tracking-widest text-white/40">Giải thưởng thiết kế</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-sm border border-gold/20 p-2">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop" 
                alt="Architecture Office" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-gold p-8 hidden md:block">
              <p className="text-dark font-bold text-xl italic">"Kiến trúc là ngôn ngữ của tâm hồn."</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
