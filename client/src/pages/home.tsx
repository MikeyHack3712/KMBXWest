import { motion } from 'framer-motion';
import HeroSection from '@/components/hero-section';
import VideoSection from '@/components/video-section';
import WhyModularSection from '@/components/why-modular-section';
import ProcessSection from '@/components/process-section';

const Home = () => {
  return (
    <div className="pt-16">
      <HeroSection />
      <VideoSection 
        title="Modular building offers a technological advantage to construction"
        description=""
        useImageOnly={true}
      />
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <WhyModularSection />
        <ProcessSection />
      </motion.div>
    </div>
  );
};

export default Home;
