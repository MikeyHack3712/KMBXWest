import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { homes } from '@/data/homes';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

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

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-amber-50 to-orange-100"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-earth-primary/5 via-transparent to-earth-secondary/10"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-earth-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-earth-secondary/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-1/3 w-80 h-80 bg-amber-400/20 rounded-full blur-3xl"></div>
      </div>
      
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
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Home Gallery
              </h1>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Discover our collection of beautifully designed modular homes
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
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-full font-medium shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                {isPlaying ? 'Pause' : 'Play'}
              </Button>
              <div className="text-sm text-gray-600 font-medium bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full">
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
            <div className="relative h-[500px] md:h-[600px] lg:h-[700px] rounded-3xl overflow-hidden shadow-2xl bg-white/80 backdrop-blur-sm border border-white/20">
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
                  <div className="relative h-full">
                    <img 
                      src={homes[currentIndex].image} 
                      alt={homes[currentIndex].name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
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
                <button
                  key={home.id}
                  onClick={() => goToSlide(index)}
                  className={`flex-shrink-0 w-16 h-16 md:w-24 md:h-24 rounded-2xl overflow-hidden border-3 transition-all duration-500 backdrop-blur-sm ${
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
    </div>
  );
};

export default Gallery;
