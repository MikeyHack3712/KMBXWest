import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Play, Pause } from 'lucide-react';
import { homes, type HomeData } from '@/data/homes';
import type { CarouselApi } from '@/components/ui/carousel';

const Gallery = () => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  useEffect(() => {
    if (!api || !isPlaying) {
      return;
    }

    const timer = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 4000);

    return () => clearInterval(timer);
  }, [api, isPlaying]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      {/* Header Section */}
      <section className="py-20 pt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Our Modular Homes Gallery
            </h1>
            <p className="text-xl text-gray-800 max-w-3xl mx-auto">
              Discover our collection of beautifully designed modular homes through this interactive slideshow
            </p>
          </motion.div>

          {/* Slideshow Controls */}
          <div className="flex justify-center items-center gap-4 mb-12">
            <Button
              onClick={togglePlayPause}
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300"
            >
              {isPlaying ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
            <div className="text-sm text-gray-600">
              {current} of {count}
            </div>
          </div>
        </div>
      </section>

      {/* Slideshow */}
      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Carousel 
            setApi={setApi}
            className="w-full"
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent>
              {homes.map((home, index) => (
                <CarouselItem key={home.id}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    className="relative w-full"
                  >
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white">
                      <div className="relative h-[500px] md:h-[600px] overflow-hidden">
                        <img 
                          src={home.image} 
                          alt={home.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        
                        {/* Title Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-8">
                          <motion.h2 
                            className="text-3xl md:text-4xl font-bold text-white mb-2"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                          >
                            {home.name}
                          </motion.h2>
                          <motion.p 
                            className="text-lg text-white/90 max-w-2xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 }}
                          >
                            {home.architecturalStyle.charAt(0).toUpperCase() + home.architecturalStyle.slice(1)} Style
                          </motion.p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-white/90 hover:bg-white text-gray-900 border-0 shadow-lg" />
            <CarouselNext className="right-4 bg-white/90 hover:bg-white text-gray-900 border-0 shadow-lg" />
          </Carousel>

          {/* Thumbnail Navigation */}
          <div className="flex justify-center mt-8 gap-2 overflow-x-auto pb-4">
            {homes.map((home, index) => (
              <button
                key={home.id}
                onClick={() => api?.scrollTo(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  current === index + 1 
                    ? 'border-blue-600 shadow-lg scale-110' 
                    : 'border-gray-300 hover:border-blue-400'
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
        </div>
      </section>
    </div>
  );
};

export default Gallery;
