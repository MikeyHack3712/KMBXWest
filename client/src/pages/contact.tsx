import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const handleCall = () => {
    window.location.href = 'tel:8003150242';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-earth-primary/5 to-earth-secondary/5 pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Ready to start your modular home journey? Contact us today to learn more about our premium home designs and construction process.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8 mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-600 mb-2">Email</p>
                  <a 
                    href="mailto:rod@kmbxwest.com" 
                    className="text-lg font-semibold text-earth-primary hover:text-earth-secondary transition-colors"
                    data-testid="link-email"
                  >
                    rod@kmbxwest.com
                  </a>
                </div>
                <div>
                  <p className="text-gray-600 mb-2">Phone</p>
                  <a 
                    href="tel:8003150242" 
                    className="text-lg font-semibold text-earth-primary hover:text-earth-secondary transition-colors"
                    data-testid="link-phone"
                  >
                    (800) 315-0242
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Call to Action */}
        <motion.div 
          className="mt-12 text-center bg-gradient-to-r from-earth-primary to-earth-secondary rounded-2xl p-8 text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-6 opacity-90">
            Call us today to discuss your modular home project and learn how we can help bring your vision to life.
          </p>
          <Button 
            onClick={handleCall}
            size="lg"
            variant="secondary"
            className="bg-white text-earth-primary hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
          >
            <Phone className="h-5 w-5 mr-2" />
            (800) 315-0242
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;