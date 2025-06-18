import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { useState } from 'react';

interface YouTubeEmbedProps {
  videoId: string;
  title?: string;
  className?: string;
  autoplay?: boolean;
}

const YouTubeEmbed = ({ 
  videoId, 
  title = "Video", 
  className = "",
  autoplay = false 
}: YouTubeEmbedProps) => {
  const [isLoaded, setIsLoaded] = useState(autoplay);

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&rel=0&modestbranding=1`;
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  const handleLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div className={`relative bg-gray-900 rounded-xl overflow-hidden shadow-lg aspect-video ${className}`}>
      {!isLoaded ? (
        <>
          <img 
            src={thumbnailUrl}
            alt={`${title} thumbnail`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <motion.button
              onClick={handleLoad}
              className="bg-white/20 backdrop-blur-sm rounded-full p-4 border-2 border-white/40 hover:bg-white/30 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`Play ${title}`}
            >
              <PlayCircle className="w-12 h-12 text-white" />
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
          title={title}
          loading="lazy"
        />
      )}
    </div>
  );
};

export default YouTubeEmbed;