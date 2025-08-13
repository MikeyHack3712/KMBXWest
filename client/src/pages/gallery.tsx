import { useState } from 'react';
import { motion } from 'framer-motion';
import { homes } from '@/data/homes';
import { ImageModal } from '@/components/image-modal';

const Gallery = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImageSrc, setModalImageSrc] = useState('');
  const [modalImageAlt, setModalImageAlt] = useState('');
  const [modalImageTitle, setModalImageTitle] = useState('');

  const openImageModal = (imageSrc: string, imageAlt: string, imageTitle: string) => {
    setModalImageSrc(imageSrc);
    setModalImageAlt(imageAlt);
    setModalImageTitle(imageTitle);
    setIsModalOpen(true);
  };

  const closeImageModal = () => {
    setIsModalOpen(false);
    setModalImageSrc('');
    setModalImageAlt('');
    setModalImageTitle('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-stone-900 to-amber-900 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-amber-900/20"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(251, 191, 36, 0.1) 2px, transparent 2px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Floating Light Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-60 right-20 w-24 h-24 bg-orange-400/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-1/3 w-20 h-20 bg-yellow-400/10 rounded-full blur-lg animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-amber-300/8 rounded-full blur-xl animate-pulse delay-3000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        {/* Spectacular Page Header */}
        <motion.div 
          className="text-center mb-20 relative"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Floating Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-0 left-1/4 w-2 h-2 bg-amber-300 rounded-full"
              animate={{
                y: [0, -20, 0],
                x: [0, 10, 0],
                opacity: [0.3, 1, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute top-10 right-1/3 w-1 h-1 bg-orange-400 rounded-full"
              animate={{
                y: [0, -30, 0],
                x: [0, -15, 0],
                opacity: [0.4, 1, 0.4]
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            />
            <motion.div
              className="absolute top-5 left-2/3 w-1.5 h-1.5 bg-yellow-300 rounded-full"
              animate={{
                y: [0, -25, 0],
                x: [0, 8, 0],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-br from-amber-200 via-orange-300 to-yellow-400 bg-clip-text text-transparent mb-8 leading-tight drop-shadow-2xl relative">
              <span className="relative z-10">Home Gallery</span>
              {/* Text Glow Effect */}
              <div className="absolute inset-0 text-5xl md:text-6xl lg:text-7xl font-bold text-amber-300/20 blur-md animate-pulse">
                Home Gallery
              </div>
            </h1>
          </motion.div>
          
          <motion.p 
            className="text-xl md:text-2xl text-amber-100/90 max-w-4xl mx-auto leading-relaxed mb-8 drop-shadow-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Explore a curated showcase of modular home projects where timeless architectural elegance meets innovative construction techniques.
          </motion.p>

          <motion.div
            className="flex items-center justify-center space-x-6 text-sm text-amber-200/80"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className="flex items-center">
              <div className="w-2 h-2 bg-amber-600 rounded-full mr-2"></div>
              Unique Designs
            </span>
            <span className="flex items-center">
              <div className="w-2 h-2 bg-yellow-700 rounded-full mr-2"></div>
              Traditional Styles
            </span>
            <span className="flex items-center">
              <div className="w-2 h-2 bg-orange-600 rounded-full mr-2"></div>
              Modern Construction
            </span>
          </motion.div>
        </motion.div>

        {/* Premium Image Grid with Masonry Effect */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {homes.map((home, index) => (
            <motion.div
              key={home.id}
              className="group cursor-pointer relative"
              initial={{ opacity: 0, y: 50, rotateY: -15 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.12,
                type: "spring",
                stiffness: 80,
                damping: 20
              }}
              whileHover={{ 
                y: -16,
                scale: 1.03,
                rotateX: 8,
                rotateY: 8,
                transition: { 
                  duration: 0.5,
                  type: "spring",
                  stiffness: 200,
                  damping: 15
                }
              }}
              onClick={() => openImageModal(home.image, home.name, home.name)}
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px"
              }}
            >
              {/* Enhanced Magic Glow Effect */}
              <div className="absolute -inset-6 bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 rounded-3xl opacity-0 group-hover:opacity-30 blur-2xl transition-all duration-1000 group-hover:animate-pulse"></div>
              <div className="absolute -inset-3 bg-gradient-to-r from-cyan-400/20 via-blue-400/20 to-purple-400/20 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-700 delay-100"></div>
              
              <div className="relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-[0_35px_60px_-12px_rgba(251,191,36,0.4)] transition-all duration-1000 bg-gradient-to-br from-white/95 via-amber-50/90 to-orange-50/80 backdrop-blur-xl border border-amber-200/40 group-hover:border-amber-300/60">
                {/* Luxury Frame Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-amber-100/10 rounded-2xl pointer-events-none"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-white/5 rounded-2xl pointer-events-none"></div>
                
                {/* Premium Badge */}
                <div className="absolute top-4 left-4 z-20 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-y-2 group-hover:translate-y-0">
                  {home.category.toUpperCase()}
                </div>
                
                <div className="aspect-[4/3] overflow-hidden rounded-3xl relative">
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-10"></div>
                  
                  <img 
                    src={home.image} 
                    alt={home.name}
                    className="w-full h-full object-cover transition-all duration-1200 group-hover:scale-125 group-hover:brightness-115 group-hover:contrast-110 group-hover:saturate-120 group-hover:hue-rotate-3"
                    loading="lazy"
                  />
                  {/* Subtle Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5 rounded-2xl"></div>
                </div>
                
                {/* Enhanced Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 rounded-2xl">
                  <div className="absolute bottom-6 left-6 right-6">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                    >
                      <h3 className="text-white font-bold text-xl drop-shadow-2xl mb-3 tracking-wide">
                        {home.name}
                      </h3>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-white/95 text-sm font-semibold drop-shadow-lg capitalize bg-white/10 backdrop-blur-sm px-2 py-1 rounded-full">
                          {home.architecturalStyle} Style
                        </p>
                        <div className="flex items-center text-white/90 text-xs font-medium bg-black/20 backdrop-blur-sm px-2 py-1 rounded-full">
                          <span>{home.bedrooms} bed</span>
                          <span className="mx-2">•</span>
                          <span>{home.bathrooms} bath</span>
                        </div>
                      </div>
                      <div className="text-white/80 text-xs">
                        {home.squareFeet.toLocaleString()} sq ft
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Enhanced Click Indicator */}
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-75 group-hover:scale-100">
                    <div className="w-4 h-4 border-2 border-white rounded-full animate-pulse"></div>
                  </div>
                  
                  {/* Price Tag */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-sm font-bold px-3 py-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                    ${(home.price / 1000).toFixed(0)}K
                  </div>
                </div>

                {/* Enhanced Border Effects */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-white/30 group-hover:ring-2 group-hover:ring-amber-400/60 transition-all duration-700"></div>
                
                {/* Shimmer Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 translate-x-[-100%] group-hover:translate-x-[100%] transform transition-transform duration-1000"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Elegant Call-to-Action Section */}
        <motion.div 
          className="text-center mt-24 py-16 relative"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-blue-50/80 to-indigo-50/60 rounded-3xl backdrop-blur-xl border border-white/30 shadow-xl"></div>
          <div className="relative z-10 px-8">
            <motion.h2 
              className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-gray-900 to-amber-800 bg-clip-text text-transparent mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Your Dream Home Awaits
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-700 max-w-3xl mx-auto mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              Each project showcases a perfect harmony of traditional architectural beauty and cutting-edge modular innovation. Click any image to explore the intricate details that make these home projects exceptional.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.1 }}
            >
              <div className="text-lg font-semibold text-amber-800">
                Curated Collection
              </div>
              <div className="hidden sm:block w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="text-lg font-semibold text-yellow-800">
                Traditional Architecture
              </div>
              <div className="hidden sm:block w-1 h-1 bg-gray-400 rounded-full"></div>
              <div className="text-lg font-semibold text-orange-800">
                Modern Efficiency
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Premium Image Modal */}
      <ImageModal
        isOpen={isModalOpen}
        onClose={closeImageModal}
        src={modalImageSrc}
        alt={modalImageAlt}
        title={modalImageTitle}
      />
    </div>
  );
};

export default Gallery;
