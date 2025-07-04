import { motion } from 'framer-motion';
import TestimonialsSection from '@/components/testimonials-section';

const Testimonials = () => {
  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <TestimonialsSection />
      </motion.div>
    </div>
  );
};

export default Testimonials;