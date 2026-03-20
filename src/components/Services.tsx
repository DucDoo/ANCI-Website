import React from 'react';
import { motion } from 'motion/react';
import { Home, PenTool, Building2, Layout } from 'lucide-react';

const services = [
  {
    icon: <Home className="text-gold" size={40} />,
    title: 'Thiết kế Kiến trúc',
    description: 'Tạo ra những bản vẽ kiến trúc độc bản, tối ưu hóa không gian và ánh sáng tự nhiên cho ngôi nhà của bạn.',
  },
  {
    icon: <Layout className="text-gold" size={40} />,
    title: 'Thiết kế Nội thất',
    description: 'Sắp đặt không gian sống tinh tế với những vật liệu cao cấp, mang lại sự sang trọng và tiện nghi tuyệt đối.',
  },
  {
    icon: <Building2 className="text-gold" size={40} />,
    title: 'Thi công Trọn gói',
    description: 'Quản lý và giám sát thi công chuyên nghiệp, đảm bảo công trình hoàn thiện đúng tiến độ và chất lượng cam kết.',
  },
  {
    icon: <PenTool className="text-gold" size={40} />,
    title: 'Tư vấn Giải pháp',
    description: 'Cung cấp các giải pháp kỹ thuật và thẩm mỹ chuyên sâu cho các công trình dân dụng và thương mại.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold uppercase tracking-widest text-sm mb-4 block"
          >
            Dịch vụ của chúng tôi
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold"
          >
            Giải pháp toàn diện cho <br /> không gian sống
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 border border-gold/10 bg-dark hover:border-gold transition-all duration-500 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-white/50 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
