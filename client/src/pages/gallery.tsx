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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-sky-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        {/* Elegant Page Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-br from-gray-900 via-amber-800 to-yellow-900 bg-clip-text text-transparent mb-8 leading-tight">
              Home Gallery
            </h1>
          </motion.div>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Explore a curated showcase of modular home projects where timeless architectural elegance meets innovative construction techniques.
          </motion.p>

          <motion.div
            className="flex items-center justify-center space-x-6 text-sm text-gray-600"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <span className="flex items-center">
              <div className="w-2 h-2 bg-amber-600 rounded-full mr-2"></div>
              {homes.length} Unique Designs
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

        {/* Premium Image Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {homes.map((home, index) => (
            <motion.div
              key={home.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.08,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
              onClick={() => openImageModal(home.image, home.name, home.name)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 bg-white/80 backdrop-blur-sm border border-white/20">
                {/* Premium Frame Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/5 rounded-2xl pointer-events-none"></div>
                
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img 
                    src={home.image} 
                    alt={home.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                    loading="lazy"
                  />
                </div>
                
                {/* Elegant Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl">
                  <div className="absolute bottom-6 left-6 right-6">
                    <motion.h3 
                      className="text-white font-bold text-xl drop-shadow-2xl mb-2"
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {home.name}
                    </motion.h3>
                    <motion.div 
                      className="flex items-center justify-between"
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <p className="text-white/90 text-sm font-medium drop-shadow-lg capitalize">
                        {home.architecturalStyle} Style
                      </p>
                      <div className="flex items-center text-white/80 text-xs">
                        <span>{home.bedrooms} bed</span>
                        <span className="mx-1">•</span>
                        <span>{home.bathrooms} bath</span>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Subtle Click Indicator */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-3 h-3 border-2 border-white rounded-full"></div>
                  </div>
                </div>

                {/* Premium Border Glow */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20 group-hover:ring-2 group-hover:ring-amber-300/50 transition-all duration-500"></div>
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
                {homes.length} Project Showcases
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
