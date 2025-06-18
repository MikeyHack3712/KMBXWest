import { motion } from 'framer-motion';
import GallerySection from '@/components/gallery-section';

const Homes = () => {
  return (
    <div className="pt-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <GallerySection />
      </motion.div>
    </div>
  );
};

export default Homes;