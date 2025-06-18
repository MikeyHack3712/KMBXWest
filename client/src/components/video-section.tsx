import { motion } from 'framer-motion';
import { Play, PlayCircle } from 'lucide-react';
import { useState } from 'react';

interface VideoSectionProps {
  title?: string;
  description?: string;
  videoId: string;
  thumbnail?: string;
}

const VideoSection = ({ 
  title = "See Our Homes in Action", 
  description = "Watch our virtual tours and construction process", 
  videoId,
  thumbnail 
}: VideoSectionProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayVideo = () => {
    setIsPlaying(true);
  };

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
  const thumbnailUrl = thumbnail || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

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
          className="relative max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="relative bg-gray-900 rounded-2xl overflow-hidden shadow-2xl aspect-video">
            {!isPlaying ? (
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
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;