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
    <section className="py-20 bg-gradient-to-br from-blue-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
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
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <motion.div 
                className="group"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100/50 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-sky-600/10 z-10"></div>
                    <img 
                      src={modularDesignImage}
                      alt="Modular home design optimization"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 bg-gradient-to-br from-white to-blue-50/30">
                    <div className="flex items-center mb-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mr-3"></div>
                      <h3 className="font-semibold text-gray-900 text-lg">Space Optimization</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      These Modular designs optimize space and resources by emphasizing vertical layouts and minimizing the need for excessive elements.
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="group"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100/50 transform transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-3xl">
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-600/10 to-emerald-600/10 z-10"></div>
                    <img 
                      src={kitchenInteriorImage}
                      alt="Modular home interior kitchen design"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 bg-gradient-to-br from-white to-green-50/30">
                    <div className="flex items-center mb-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-green-600 to-green-700 rounded-full mr-3"></div>
                      <h3 className="font-semibold text-gray-900 text-lg">Interior Excellence</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      Modular home interior design featuring spacious kitchens with premium modular furniture and contemporary finishes.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-blue-100/50 transform transition-all duration-500 hover:scale-[1.01] hover:shadow-3xl">
                <div className="aspect-[16/10] relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-sky-600/10 z-10"></div>
                  {useImageOnly ? (
                    <img 
                      src={displayImage}
                      alt={customImage === 'modular-design' ? "Modular home design optimization" : "Modern modular home construction"}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  ) : !isPlaying ? (
                    <>
                      <img 
                        src={thumbnailUrl}
                        alt="Video thumbnail"
                        className="w-full h-full object-cover"
                      />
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
                {/* Add description section for single images only */}
                {useImageOnly && !sideBySideImages && (
                  <div className="p-6 bg-gradient-to-br from-white to-blue-50/30">
                    <div className="flex items-center mb-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-earth-primary to-earth-secondary rounded-full mr-3"></div>
                      <h3 className="font-semibold text-gray-900 text-lg">Construction Excellence</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      {customCaption || "A modular home construction site with a half-completed house structure being assembled, highlighting efficient, modern building techniques."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;