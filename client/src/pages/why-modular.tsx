import { motion } from 'framer-motion';
import WhyModularSection from '@/components/why-modular-section';
import ProcessSection from '@/components/process-section';
import Process360Viewer from '@/components/process-360-viewer';

const WhyModular = () => {
  return (
    <div className="pt-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <WhyModularSection />
        <ProcessSection />
        <Process360Viewer />
      </motion.div>
    </div>
  );
};

export default WhyModular;
