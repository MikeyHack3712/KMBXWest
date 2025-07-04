import { motion } from 'framer-motion';
import { Play, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import heroImage from '@assets/AdobeStock_933071008-2048x1148_1751628477635.jpeg';
import modularDesignImage from '@assets/AdobeStock_1186678539_Preview_1751629259228.jpeg';
import kitchenInteriorImage from '@assets/AdobeStock_343942077-2048x1209_1751629439639.jpeg';

interface VideoSectionProps {
  title?: string;
  description?: string;
  videoId?: string;
  thumbnail?: string;
  useImageOnly?: boolean;
  customImage?: string;
  customCaption?: string;
  sideBySideImages?: boolean;
}

const VideoSection = ({ 
  title = "See Our Homes in Action", 
  description = "Watch our virtual tours and construction process", 
  videoId,
  thumbnail,
  useImageOnly = false,
  customImage,
  customCaption,
  sideBySideImages = false
}: VideoSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1` : '';
  const thumbnailUrl = thumbnail || (videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : heroImage);
  
  // Choose the appropriate image based on customImage prop
  const displayImage = customImage === 'modular-design' ? modularDesignImage : heroImage;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {title}
          </h2>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto">
            {description}
          </p>
        </motion.div>

        <motion.div 
          className="relative max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {useImageOnly && sideBySideImages ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700">
                    <img 
                      src={modularDesignImage}
                      alt="Modular home design optimization"
                      className="w-full h-full object-cover opacity-40"
                    />
                  </div>
                </div>
                <motion.p 
                  className="text-center text-gray-600 text-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  These Modular designs optimize space and resources by emphasizing vertical layouts and minimizing the need for excessive elements.
                </motion.p>
              </div>
              <div className="space-y-4">
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700">
                    <img 
                      src={kitchenInteriorImage}
                      alt="Modular home interior kitchen design"
                      className="w-full h-full object-cover opacity-40"
                    />
                  </div>
                </div>
                <motion.p 
                  className="text-center text-gray-600 text-sm"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  viewport={{ once: true }}
                >
                  Modular home interior design of a large kitchen with modular furniture in white color.
                </motion.p>
              </div>
            </div>
          ) : (
            <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video">
              {useImageOnly ? (
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700">
                  <img 
                    src={displayImage}
                    alt={customImage === 'modular-design' ? "Modular home design optimization" : "Modern modular home construction"}
                    className="w-full h-full object-cover opacity-40"
                  />
                </div>
              ) : !isPlaying ? (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-700">
                  <img 
                    src={thumbnailUrl}
                    alt="Video thumbnail"
                    className="w-full h-full object-cover opacity-40"
                  />
                </div>
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <motion.button
                    onClick={handlePlayVideo}
                    className="bg-white/20 backdrop-blur-sm rounded-full p-6 border-2 border-white/40 hover:bg-white/30 transition-all duration-300"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <PlayCircle className="w-16 h-16 text-white" />
                  </motion.button>
                </div>
              </>
            ) : (
              <iframe
                src={embedUrl}
                className="w-full h-full"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="YouTube video"
              />
            )}
            </div>
          )}
          
          {/* Image caption for single image mode only */}
          {useImageOnly && !sideBySideImages && (
            <motion.p 
              className="text-center text-gray-600 text-sm mt-4 max-w-4xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {customCaption || "A modular home construction site with a half-completed house structure being assembled, highlighting efficient, modern building techniques."}
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;