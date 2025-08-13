import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Consultation = () => {
  const handleCall = () => {
    window.location.href = 'tel:8003150242';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Schedule Your Consultation
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Ready to discuss your modular home project? Our experts are standing by to help you bring your vision to life.
          </p>
        </motion.div>

        <motion.div 
          className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="mb-8">
            <Phone className="h-16 w-16 text-earth-primary mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Call Us Today
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Speak directly with our modular home specialists to discuss your project, timeline, and budget.
            </p>
          </div>

          <div className="mb-8">
            <a 
              href="tel:8003150242"
              className="text-4xl md:text-5xl font-bold text-earth-primary hover:text-earth-secondary transition-colors duration-300"
            >
              (800) 315-0242
            </a>
          </div>

          <Button 
            onClick={handleCall}
            size="lg"
            className="bg-earth-primary hover:bg-earth-secondary text-white px-8 py-4 text-lg mb-8"
          >
            <Phone className="h-5 w-5 mr-2" />
            Call Now
          </Button>


        </motion.div>
      </div>
    </div>
  );
};

export default Consultation;