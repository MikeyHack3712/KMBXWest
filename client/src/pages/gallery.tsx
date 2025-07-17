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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-32">
        {/* Page Title */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Gallery
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our collection of beautifully designed modular homes featuring traditional architectural styles and modern craftsmanship.
          </p>
        </motion.div>

        {/* Image Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {homes.map((home, index) => (
            <motion.div
              key={home.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => openImageModal(home.image, home.name, home.name)}
            >
              <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 bg-white">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={home.image} 
                    alt={home.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-semibold text-lg drop-shadow-lg">
                      {home.name}
                    </h3>
                    <p className="text-white/90 text-sm mt-1 drop-shadow-lg">
                      {home.architecturalStyle} Style
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info Section */}
        <motion.div 
          className="text-center mt-16 py-12 bg-white/50 rounded-2xl backdrop-blur-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Transform Your Vision Into Reality
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Each home in our gallery represents the perfect blend of traditional architectural beauty and modern modular construction efficiency. Click any image to view it in full detail.
          </p>
          <div className="text-sm text-gray-500">
            {homes.length} homes available for viewing
          </div>
        </motion.div>
      </div>

      {/* Image Modal */}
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
