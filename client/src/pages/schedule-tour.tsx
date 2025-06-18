import { motion } from 'framer-motion';
import AppointmentSection from '@/components/appointment-section';

const ScheduleTour = () => {
  return (
    <div className="pt-16">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <AppointmentSection />
      </motion.div>
    </div>
  );
};

export default ScheduleTour;