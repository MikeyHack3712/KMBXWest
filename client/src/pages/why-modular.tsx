import { motion } from 'framer-motion';
import WhyModularSection from '@/components/why-modular-section';
import ProcessSection from '@/components/process-section';

const WhyModular = () => {
  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-blue-50 to-sky-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <WhyModularSection />
        <ProcessSection />
      </motion.div>
    </div>
  );
};

export default WhyModular;
