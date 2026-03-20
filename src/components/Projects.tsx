import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    title: 'BIỆT THỰ SÂN VƯỜN ',
    category: 'Kiến trúc biệt thự',
    image: '/image/bietthusanvuon/1.jpg',
    gallery: [
      '/image/bietthusanvuon/1.jpg'
    ]
  },
  {
    title: 'CĂN HỘ CAO CẤP',
    category: 'Căn hộ cao cấp',
    image: '/image/canhocaocap/1.jpg',
    gallery: [
      '/image/canhocaocap/1.jpg',
      '/image/canhocaocap/2.jpg',
      '/image/canhocaocap/3.jpg',
      '/image/canhocaocap/4.jpg',
      '/image/canhocaocap/5.jpg',
      '/image/canhocaocap/6.jpg',
      '/image/canhocaocap/7.jpg',
      '/image/canhocaocap/8.jpg'
    ]
  },
  {
    title: 'NỘI THẤT CĂN HỘ',
    category: 'Nhà phố hiện đại',
    image: '/image/noithatcanho/1.jpg',
    gallery: [
      '/image/noithatcanho/1.jpg',
      '/image/noithatcanho/2.jpg',
      '/image/noithatcanho/3.jpg',
      '/image/noithatcanho/4.jpg',
      '/image/noithatcanho/5.jpg',
      '/image/noithatcanho/6.jpg',
      '/image/noithatcanho/7.jpg',
      '/image/noithatcanho/8.jpg',
      '/image/noithatcanho/9.jpg',
      '/image/noithatcanho/10.jpg',
      '/image/noithatcanho/11.jpg',
      '/image/noithatcanho/12.jpg',
      '/image/noithatcanho/13.jpg',
      '/image/noithatcanho/14.jpg',
      '/image/noithatcanho/15.jpg',
      '/image/noithatcanho/16.jpg',
      '/image/noithatcanho/17.jpg',
      '/image/noithatcanho/18.jpg',
      '/image/noithatcanho/19.jpg',
      '/image/noithatcanho/20.jpg'
    ]
  },
  {
    title: '𝗛𝗜𝗘𝗨 𝗛𝗢𝗠𝗘',
    category: 'Nhà phố hiện đại',
    image: '/image/hieuhouse/1.jpg',
    gallery: [
      '/image/hieuhouse/1.jpg',
      '/image/hieuhouse/2.jpg',
      '/image/hieuhouse/3.jpg',
      '/image/hieuhouse/4.jpg',
      '/image/hieuhouse/5.jpg'
    ]
  },
  {
    title: 'NHÀ 2 TẦNG SÂN VƯỜN',
    category: 'Nhà phố hiện đại',
    image: '/image/nha2tangsanvuon/1.jpg',
    gallery: [
      '/image/nha2tangsanvuon/1.jpg',
      '/image/nha2tangsanvuon/2.jpg',
      '/image/nha2tangsanvuon/3.jpg',
      '/image/nha2tangsanvuon/4.jpg',
      '/image/nha2tangsanvuon/5.jpg',
      '/image/nha2tangsanvuon/6.jpg',
      '/image/nha2tangsanvuon/7.jpg',
      '/image/nha2tangsanvuon/8.jpg',
      '/image/nha2tangsanvuon/9.jpg',
      '/image/nha2tangsanvuon/10.jpg',
      '/image/nha2tangsanvuon/11.jpg',
      '/image/nha2tangsanvuon/12.jpg',
      '/image/nha2tangsanvuon/13.jpg'
    ]
  },
  {
    title: 'BIỆT THỰ LIỀN KỀ ',
    category: 'Biệt thự liền kề',
    image: '/image/bietthulienke/1.jpg',
    gallery: [
      '/image/bietthulienke/1.jpg',
      '/image/bietthulienke/2.jpg',
      '/image/bietthulienke/3.jpg',
      '/image/bietthulienke/4.jpg',
      '/image/bietthulienke/5.jpg',
      '/image/bietthulienke/6.jpg',
      '/image/bietthulienke/7.jpg',
      '/image/bietthulienke/8.jpg',
      '/image/bietthulienke/9.jpg',
      '/image/bietthulienke/10.jpg'
    ]
  },
  {
    title: 'NHÀ 2 TẦNG HIỆN ĐẠI',
    category: 'Nhà phố hiện đại',
    image: '/image/nha2tanghiendai/1.jpg',
    gallery: [
      '/image/nha2tanghiendai/1.jpg',
      '/image/nha2tanghiendai/2.jpg',
      '/image/nha2tanghiendai/3.jpg',
      '/image/nha2tanghiendai/4.jpg',
      '/image/nha2tanghiendai/5.jpg'
    ]
  },
  {
    title: 'CĂN HỘ CHO THUÊ',
    category: 'Căn hộ cao cấp',
    image: '/image/canhochothue/1.jpg',
    gallery: [
      '/image/canhochothue/1.jpg',
      '/image/canhochothue/2.jpg',
      '/image/canhochothue/3.jpg',
      '/image/canhochothue/4.jpg',
      '/image/canhochothue/5.jpg'
    ]
  },
  {
    title: 'NỘI THẤT NHÀ HIỆN ĐẠI',
    category: 'Nội thất nhà',
    image: '/image/noithatnhahiendai/1.jpg',
    gallery: [
      '/image/noithatnhahiendai/1.jpg',
      '/image/noithatnhahiendai/2.jpg',
      '/image/noithatnhahiendai/3.jpg',
      '/image/noithatnhahiendai/4.jpg',
      '/image/noithatnhahiendai/5.jpg',
      '/image/noithatnhahiendai/6.jpg',
      '/image/noithatnhahiendai/7.jpg',
      '/image/noithatnhahiendai/8.jpg',
      '/image/noithatnhahiendai/9.jpg',
      '/image/noithatnhahiendai/10.jpg',
      '/image/noithatnhahiendai/11.jpg',
      '/image/noithatnhahiendai/12.jpg',
      '/image/noithatnhahiendai/13.jpg',
      '/image/noithatnhahiendai/14.jpg'
    ]
  }
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev + 1) % selectedProject.gallery.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedProject) return;
    setCurrentImageIndex((prev) => (prev - 1 + selectedProject.gallery.length) % selectedProject.gallery.length);
  };

  return (
    <section id="projects" className="py-24 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <span className="text-gold uppercase tracking-widest text-sm mb-4 block">Dự án tiêu biểu</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Kiến tạo những <br /> giá trị bền vững</h2>
          </div>
          <button className="text-gold border-b border-gold pb-1 uppercase tracking-widest text-sm font-bold hover:text-white hover:border-white transition-all">
            Xem tất cả dự án
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group overflow-hidden cursor-pointer"
              onClick={() => openLightbox(project)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-gold text-xs uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {project.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white z-50 p-2"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>

            <div className="relative w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              {selectedProject.gallery.length > 1 && (
                <>
                  <button 
                    className="absolute left-0 text-white/50 hover:text-white transition-colors p-4 z-10"
                    onClick={prevImage}
                  >
                    <ChevronLeft size={48} />
                  </button>
                  <button 
                    className="absolute right-0 text-white/50 hover:text-white transition-colors p-4 z-10"
                    onClick={nextImage}
                  >
                    <ChevronRight size={48} />
                  </button>
                </>
              )}

              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="w-full h-full flex flex-col items-center justify-center"
              >
                <img 
                  src={selectedProject.gallery[currentImageIndex]} 
                  alt={`${selectedProject.title} - ${currentImageIndex + 1}`}
                  className="max-w-full max-h-[80vh] object-contain shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                <div className="mt-6 text-center">
                  <h4 className="text-white text-xl font-display font-bold mb-1">{selectedProject.title}</h4>
                  <p className="text-gold text-sm uppercase tracking-widest">
                    {currentImageIndex + 1} / {selectedProject.gallery.length}
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
