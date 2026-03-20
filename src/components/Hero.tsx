import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-6xl pt-20">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-gold uppercase tracking-[0.5em] text-xs md:text-sm mb-10 block font-bold"
        >
          ANCI cùng bạn xây dựng những ước mơ !
        </motion.span>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-[100px] font-display font-bold text-white mb-4 leading-none tracking-tighter">
            ANCI DESIGN
          </h1>
          <p className="text-3xl md:text-7xl font-display italic text-gold/90 leading-none mt-6">
            Architecture & Interior
          </p>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-sm md:text-lg text-white/70 mb-12 max-w-3xl mx-auto font-light leading-relaxed"
        >
          Chúng tôi không chỉ xây dựng những ngôi nhà, chúng tôi kiến tạo những tác phẩm nghệ thuật sống động phản chiếu phong cách cá nhân của bạn.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <a 
            href="#projects" 
            className="bg-gold text-dark px-12 py-4 font-bold uppercase tracking-widest hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 group min-w-[240px]"
          >
            Xem dự án
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#contact" 
            className="border border-white/40 text-white px-12 py-4 font-bold uppercase tracking-widest hover:border-gold hover:text-gold transition-all duration-300 flex items-center justify-center min-w-[240px]"
          >
            Liên hệ ngay
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold/50"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-gold/50 to-transparent" />
      </motion.div>
    </section>
  );
}
