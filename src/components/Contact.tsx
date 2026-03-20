import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    
    // Tạo FormData để gửi dữ liệu chuẩn hơn
    const formData = new FormData();
    formData.append('name', formState.name);
    formData.append('email', formState.email);
    formData.append('phone', formState.phone);
    formData.append('message', formState.message);

    try {
      // Sử dụng Formspree ID để gửi mail (ID này ổn định hơn dùng email trực tiếp)
      const response = await fetch('https://formspree.io/f/xyknvyqw', {
        method: 'POST',
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          phone: formState.phone,
          message: formState.message
        }),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      console.log('Formspree Response:', data);
      
      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', phone: '', message: '' });
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        // Xử lý lỗi từ Formspree
        throw new Error(data.error || 'Gửi yêu cầu thất bại');
      }
    } catch (error: any) {
      console.error('Submit Error:', error);
      setStatus('idle');
      alert(`Lỗi: ${error.message}. Bạn có thể liên hệ trực tiếp qua Zalo ở góc màn hình để được hỗ trợ ngay!`);
    }
  };

  return (
    <section id="contact" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-widest text-sm mb-4 block">Liên hệ</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Bắt đầu dự án <br /> của bạn</h2>
            <p className="text-white/60 mb-12 max-w-md">
              Bạn đã sẵn sàng để biến ngôi nhà mơ ước thành hiện thực? Hãy để lại thông tin, đội ngũ kiến trúc sư của chúng tôi sẽ liên hệ tư vấn sớm nhất.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Điện thoại</h4>
                  <p className="text-white/50">+84 32 501 2356</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email</h4>
                  <p className="text-white/50">ancidesignandbudling@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Địa chỉ văn phòng</h4>
                  <p className="text-white/50">Ngũ Hành Sơn, Da Nang, Vietnam</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full border border-gold/20 flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-gold" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Địa chỉ xưởng sản xuất</h4>
                  <p className="text-white/50">Hòa Tiến, Đà Nẵng, Việt Nam</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900/50 p-8 md:p-12 border border-gold/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Họ và tên</label>
                  <input 
                    type="text" 
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    className="w-full bg-dark border border-gold/20 focus:border-gold p-4 outline-none transition-colors"
                    placeholder="Nguyễn Văn A"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Số điện thoại</label>
                  <input 
                    type="tel" 
                    required
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    className="w-full bg-dark border border-gold/20 focus:border-gold p-4 outline-none transition-colors"
                    placeholder="090 123 4567"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Email</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  className="w-full bg-dark border border-gold/20 focus:border-gold p-4 outline-none transition-colors"
                  placeholder="email@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold">Lời nhắn</label>
                <textarea 
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  className="w-full bg-dark border border-gold/20 focus:border-gold p-4 outline-none transition-colors resize-none"
                  placeholder="Mô tả ngắn gọn dự án của bạn..."
                />
              </div>
              
              <button 
                type="submit"
                disabled={status !== 'idle'}
                className="w-full bg-gold text-dark font-bold uppercase tracking-widest py-4 hover:bg-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {status === 'idle' && (
                  <>
                    Gửi yêu cầu <Send size={18} />
                  </>
                )}
                {status === 'sending' && 'Đang gửi...'}
                {status === 'success' && 'Đã gửi thành công!'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
