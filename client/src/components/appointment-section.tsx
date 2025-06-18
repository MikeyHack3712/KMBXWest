import { motion } from 'framer-motion';
import { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle } from 'lucide-react';
import AppointmentForm from './appointment-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const AppointmentSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  const benefits = [
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      description: 'Choose from morning, afternoon, or weekend appointments'
    },
    {
      icon: Clock,
      title: 'Personal Consultation',
      description: 'One-on-one time with our modular home specialists'
    },
    {
      icon: MapPin,
      title: 'Model Home Tours',
      description: 'See our fully furnished display homes in person'
    },
    {
      icon: CheckCircle,
      title: 'Custom Planning',
      description: 'Discuss your specific needs and customization options'
    }
  ];

  return (
    <section id="schedule-tour-section" className="py-20 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Schedule Your Tour
          </h2>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto mb-8">
            Experience the future of home building. Book a personalized tour of our model homes and discover why modular is the smart choice for modern living.
          </p>
          <Button 
            onClick={() => setIsFormOpen(true)}
            className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-gray-700 hover:from-gray-900 hover:to-black"
          >
            Book Your Tour Now
          </Button>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 group h-full">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg border-2 border-gray-700">
                    <benefit.icon className="text-white w-8 h-8 drop-shadow-lg" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-dark-primary" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {benefit.title}
                  </h3>
                  <p className="text-gray-800 text-sm leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* What to Expect */}
        <motion.div
          className="bg-white rounded-3xl shadow-xl p-8 lg:p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-dark-primary mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                What to Expect During Your Visit
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-earth-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-primary mb-2">Model Home Tour</h4>
                    <p className="text-gray-800">Walk through our fully furnished display homes to see the quality and craftsmanship up close.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-earth-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-primary mb-2">Design Consultation</h4>
                    <p className="text-gray-800">Meet with our design team to discuss your vision and explore customization options.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-earth-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-primary mb-2">Pricing & Timeline</h4>
                    <p className="text-gray-800">Get detailed information about costs, financing options, and project timelines.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-earth-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    4
                  </div>
                  <div>
                    <h4 className="font-semibold text-dark-primary mb-2">Next Steps</h4>
                    <p className="text-gray-800">Learn about the building process and how to get started on your modular home journey.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:text-center">
              <motion.div
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <Button 
                  onClick={() => setIsFormOpen(true)}
                  className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-12 py-6 rounded-full text-xl font-bold hover:shadow-xl transition-all duration-300 shadow-2xl border-2 border-gray-700 hover:from-gray-900 hover:to-black"
                >
                  Schedule Your Tour
                </Button>
              </motion.div>
              <p className="text-sm text-gray-700 mt-4">
                Tours typically last 60-90 minutes
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <AppointmentForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
      />
    </section>
  );
};

export default AppointmentSection;