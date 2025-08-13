import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contact = () => {
  const handleCall = () => {
    window.location.href = 'tel:8003150242';
  };

  const handleEmail = () => {
    window.location.href = 'mailto:info@kmbxwest.com';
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

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Information */}
          <motion.div 
            className="bg-white rounded-2xl shadow-xl p-8"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Phone className="h-6 w-6 text-earth-primary" />
                <div>
                  <p className="font-semibold text-gray-900">Phone</p>
                  <a 
                    href="tel:8003150242"
                    className="text-earth-primary hover:text-earth-secondary transition-colors duration-300 text-lg font-medium"
                  >
                    (800) 315-0242
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Mail className="h-6 w-6 text-earth-primary" />
                <div>
                  <p className="font-semibold text-gray-900">Email</p>
                  <a 
                    href="mailto:info@kmbxwest.com"
                    className="text-earth-primary hover:text-earth-secondary transition-colors duration-300"
                  >
                    info@kmbxwest.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="h-6 w-6 text-earth-primary mt-1" />
                <div>
                  <p className="font-semibold text-gray-900 mb-2">Business Hours</p>
                  <div className="text-gray-600 space-y-1">
                    <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  onClick={handleCall}
                  className="bg-earth-primary hover:bg-earth-secondary text-white flex items-center justify-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Call Now
                </Button>
                <Button 
                  onClick={handleEmail}
                  variant="outline"
                  className="border-earth-primary text-earth-primary hover:bg-earth-primary hover:text-white flex items-center justify-center gap-2"
                >
                  <Mail className="h-4 w-4" />
                  Email Us
                </Button>
              </div>
            </div>
          </motion.div>

          {/* What to Expect */}
          <motion.div 
            className="bg-white rounded-2xl shadow-xl p-8"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What to Expect</h2>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-earth-primary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-earth-primary"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Quick Response</h3>
                  <p className="text-gray-600">We'll respond to your inquiry promptly during business hours.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-earth-primary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-earth-primary"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Expert Guidance</h3>
                  <p className="text-gray-600">Our team will provide detailed information about our homes and process.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-earth-primary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-earth-primary"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">No Obligation</h3>
                  <p className="text-gray-600">Feel free to ask questions without any commitment.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-earth-primary/20 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-earth-primary"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Personalized Service</h3>
                  <p className="text-gray-600">We'll discuss your specific needs and project requirements.</p>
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