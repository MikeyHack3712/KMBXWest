import { motion } from 'framer-motion';
import YouTubeEmbed from './youtube-embed';

interface Video {
  id: string;
  videoId: string;
  title: string;
  description: string;
  category: 'tour' | 'construction' | 'testimonial' | 'process';
}

interface VideoGalleryProps {
  videos: Video[];
  title?: string;
  description?: string;
}

const VideoGallery = ({ 
  videos, 
  title = "Video Gallery", 
  description = "Explore our collection of home tours, construction process, and customer stories" 
}: VideoGalleryProps) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <YouTubeEmbed 
                videoId={video.videoId}
                title={video.title}
                className="rounded-t-xl"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-dark-primary mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {video.title}
                </h3>
                <p className="text-gray-700 text-sm">
                  {video.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;