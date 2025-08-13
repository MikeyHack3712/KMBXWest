import { motion } from 'framer-motion';
import { Phone, Clock, CheckCircle } from 'lucide-react';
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

          <div className="grid md:grid-cols-2 gap-6 mt-12 text-left">
            <div className="flex items-start space-x-3">
              <Clock className="h-6 w-6 text-earth-primary mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                <p className="text-gray-600">
                  Monday - Friday: 8:00 AM - 6:00 PM<br />
                  Saturday: 9:00 AM - 4:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="h-6 w-6 text-earth-primary mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">What We'll Discuss</h3>
                <ul className="text-gray-600 space-y-1">
                  <li>• Your vision and requirements</li>
                  <li>• Site analysis and feasibility</li>
                  <li>• Timeline and budget planning</li>
                  <li>• Design options and customization</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Consultation;