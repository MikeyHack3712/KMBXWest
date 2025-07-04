import { motion } from 'framer-motion';
import { useEffect } from 'react';
import ContactSection from '@/components/contact-section';
import AppointmentSection from '@/components/appointment-section';
import { Card, CardContent } from '@/components/ui/card';
import { Clock, MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      detail: '(555) 123-MODULAR',
      action: 'tel:5551234567',
      description: 'Speak directly with our modular home specialists'
    },
    {
      icon: Mail,
      title: 'Email Us',
      detail: 'info@modularfuture.com',
      action: 'mailto:info@modularfuture.com',
      description: 'Send us your questions and we\'ll respond within 24 hours'
    },
    {
      icon: MapPin,
      title: 'Visit Our Showroom',
      detail: '123 Innovation Drive, Future City, FC 12345',
      action: '#',
      description: 'See our model homes and meet with our design team'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      detail: 'Mon-Sat: 9AM-6PM, Sun: By Appointment',
      action: '#',
      description: 'We\'re here when you need us most'
    }
  ];

  const faqs = [
    {
      question: 'How long does it take to build a modular home?',
      answer: 'Most modular homes are completed in 2-4 months from order to move-in, compared to 6-12 months for traditional construction.'
    },
    {
      question: 'Are modular homes as durable as traditional homes?',
      answer: 'Yes, modular homes often exceed traditional construction quality due to factory-controlled building conditions and rigorous quality checks.'
    },
    {
      question: 'Can I customize my modular home?',
      answer: 'Absolutely! We offer extensive customization options for floor plans, finishes, and features to match your vision.'
    },
    {
      question: 'What financing options are available?',
      answer: 'We work with multiple lenders to offer competitive financing options, including conventional mortgages and construction loans.'
    }
  ];

  // Handle hash navigation to scroll to schedule consultation section
  useEffect(() => {
    if (window.location.hash === '#schedule-consultation') {
      setTimeout(() => {
        const scheduleConsultationSection = document.querySelector('#schedule-consultation-section');
        if (scheduleConsultationSection) {
          scheduleConsultationSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, []);

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-tech-blue to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Contact Us
            </h1>
            <p className="text-xl text-gray-800 max-w-3xl mx-auto">
              Ready to start your modular home journey? Our team is here to help you every step of the way
            </p>
          </motion.div>

          {/* Contact Methods Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 group">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-earth-primary to-earth-secondary rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <method.icon className="text-white w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {method.title}
                    </h3>
                    <p className="text-earth-primary font-medium mb-2">{method.detail}</p>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <AppointmentSection />

      {/* Main Contact Section */}
      <ContactSection />

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-dark-primary mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about modular homes
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold mb-4 text-dark-primary" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {faq.question}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-earth-primary to-earth-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Ready to Build Your Future?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join over 200 families who chose modular for their dream home
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:5551234567"
                className="bg-white text-earth-primary px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 inline-block"
              >
                Call Now: (555) 123-MODULAR
              </a>
              <a 
                href="mailto:info@modularfuture.com"
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-earth-primary transition-all duration-300 inline-block"
              >
                Email Us Today
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
