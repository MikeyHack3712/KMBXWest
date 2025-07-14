import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Play, Pause, Expand } from 'lucide-react';
import { homes } from '@/data/homes';
import { ImageModal } from '@/components/image-modal';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImageSrc, setModalImageSrc] = useState('');
  const [modalImageAlt, setModalImageAlt] = useState('');
  const [modalImageTitle, setModalImageTitle] = useState('');

  // Auto-advance slideshow
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === homes.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? homes.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === homes.length - 1 ? 0 : currentIndex + 1);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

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
    <div className="min-h-screen relative overflow-hidden">
      {/* Multi-layered Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-amber-50/80 to-orange-100/90"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-earth-primary/8 via-transparent to-earth-secondary/12"></div>
      <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-amber-100/30 to-stone-100/40"></div>
      
      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-earth-primary/25 to-earth-secondary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-bl from-earth-secondary/20 to-amber-400/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-1/3 w-80 h-80 bg-gradient-to-tr from-amber-400/25 to-earth-primary/15 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-to-r from-earth-primary/10 to-stone-300/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-l from-earth-secondary/20 to-amber-300/15 rounded-full blur-2xl"></div>
      </div>
      
      {/* Subtle Pattern Overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, ${getComputedStyle(document.documentElement).getPropertyValue('--earth-primary') || '#8B4513'} 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>
      
      <div className="relative z-10">
        {/* Header Section */}
        <section className="py-16 pt-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Floating Badge */}
              <motion.div 
                className="inline-flex items-center gap-2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full border border-earth-primary/20 shadow-lg mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full"></div>
                <span className="text-earth-primary font-medium">Visual Showcase</span>
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Our <span className="bg-gradient-to-r from-earth-primary to-earth-secondary bg-clip-text text-transparent">Gallery</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                Discover our stunning collection of <strong>modular homes</strong> featuring traditional architectural styles and modern craftsmanship
              </p>
            </motion.div>

            {/* Slideshow Controls */}
            <motion.div 
              className="flex justify-center items-center gap-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Button
                onClick={togglePlayPause}
                className="bg-gradient-to-r from-earth-primary to-earth-secondary hover:from-earth-primary/90 hover:to-earth-secondary/90 text-white px-8 py-4 rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              <div className="text-sm text-gray-700 font-medium bg-white/80 backdrop-blur-sm px-6 py-3 rounded-full border border-earth-primary/10 shadow-md">
                {currentIndex + 1} of {homes.length}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Slideshow Container */}
        <section className="pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Main Slideshow */}
            <div className="relative h-[500px] md:h-[600px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl bg-white/90 backdrop-blur-sm border border-earth-primary/10 ring-1 ring-white/50">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ 
                    duration: 0.8,
                    ease: [0.25, 0.1, 0.25, 1]
                  }}
                  className="absolute inset-0"
                >
                  <div 
                    className="relative h-full cursor-pointer group"
                    onClick={() => openImageModal(homes[currentIndex].image, homes[currentIndex].name, homes[currentIndex].name)}
                  >
                    <img 
                      src={homes[currentIndex].image} 
                      alt={homes[currentIndex].name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Expand Button */}
                    <div className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110">
                      <Expand className="w-5 h-5 text-white" />
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="text-white text-lg font-medium bg-black/50 px-6 py-3 rounded-full backdrop-blur-sm">
                        Click to enlarge
                      </div>
                    </div>
                    
                    {/* Title Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                      <motion.h2 
                        className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-2 drop-shadow-2xl"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                      >
                        {homes[currentIndex].name}
                      </motion.h2>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={goToPrevious}
                className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-900 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-900 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 backdrop-blur-sm border border-white/20"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center mt-12 gap-4 overflow-x-auto pb-4">
              {homes.map((home, index) => (
                <div key={home.id} className="relative group flex-shrink-0">
                  <button
                    onClick={() => goToSlide(index)}
                    className={`w-16 h-16 md:w-24 md:h-24 rounded-2xl overflow-hidden border-3 transition-all duration-500 backdrop-blur-sm ${
                      currentIndex === index 
                        ? 'border-earth-primary shadow-2xl scale-110 ring-4 ring-earth-primary/20' 
                        : 'border-white/40 hover:border-earth-primary/60 opacity-60 hover:opacity-90 hover:scale-105'
                    }`}
                  >
                    <img 
                      src={home.image} 
                      alt={home.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  
                  {/* Expand Button for Thumbnails */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openImageModal(home.image, home.name, home.name);
                    }}
                    className="absolute top-1 right-1 bg-black/60 hover:bg-black/80 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                    aria-label={`Enlarge ${home.name}`}
                  >
                    <Expand className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
            </div>

            {/* Progress Indicators */}
            <div className="flex justify-center mt-8 gap-3">
              {homes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-500 backdrop-blur-sm ${
                    currentIndex === index 
                      ? 'bg-earth-primary scale-125 shadow-lg ring-2 ring-earth-primary/20' 
                      : 'bg-white/60 hover:bg-white/80 border border-gray-300'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
          </div>
        </section>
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
