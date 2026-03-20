import React from 'react';
import { motion } from 'motion/react';

const steps = [
  {
    number: '01',
    title: 'Khám phá & Tư vấn',
    description: 'Lắng nghe nhu cầu, khảo sát hiện trạng và định hình phong cách thiết kế phù hợp với ngân sách.',
  },
  {
    number: '02',
    title: 'Thiết kế Ý tưởng',
    description: 'Phát triển các phương án mặt bằng và phối cảnh 3D để khách hàng có cái nhìn trực quan nhất.',
  },
  {
    number: '03',
    title: 'Kỹ thuật & Dự toán',
    description: 'Hoàn thiện hồ sơ kỹ thuật chi tiết và lập bảng dự toán thi công chính xác, minh bạch.',
  },
  {
    number: '04',
    title: 'Thi công & Bàn giao',
    description: 'Triển khai thi công chuyên nghiệp, nghiệm thu từng giai đoạn và bàn giao công trình hoàn thiện.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-widest text-sm mb-4 block">Quy trình làm việc</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold">Cách chúng tôi làm việc</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              <div className="text-7xl font-display font-bold text-gold/10 absolute -top-10 -left-4">
                {step.number}
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4 text-gold">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[1px] bg-gold/20" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
