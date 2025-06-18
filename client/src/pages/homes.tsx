import { motion } from 'framer-motion';
import HomeSelector from '@/components/home-selector';
import SizeExamples from '@/components/size-examples';

const Homes = () => {
  return (
    <div className="pt-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <SizeExamples />
        <HomeSelector />
      </motion.div>
    </div>
  );
};

export default Homes;