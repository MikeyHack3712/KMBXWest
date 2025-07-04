import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Clock, Home, Leaf, ChevronDown } from 'lucide-react';
import { Link } from 'wouter';
import logoPath from '@assets/KMBX-LOGO-TRANSPARENT-300x300_1751630995813.webp';

const HeroSection = () => {
  const benefits = [
    { icon: Clock, text: 'Fast Construction', color: 'text-blue-300' },
    { icon: Home, text: 'Beautiful Design', color: 'text-purple-300' },
    { icon: Leaf, text: 'Sustainable Living', color: 'text-green-300' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="relative z-10 text-center text-gray-900 max-w-4xl mx-auto px-4">
        {/* Logo */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src={logoPath} 
            alt="KMBX West" 
            className="h-32 w-32 md:h-40 md:w-40"
          />
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl font-bold mb-6"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Fast Builds.<br/>
          <span className="text-gradient">Forever Homes.</span>
        </motion.h1>
        
        <motion.p 
          className="text-xl md:text-2xl mb-8 text-gray-700"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Discover modular homes that look and feel like traditional homes, built with modern precision and care
        </motion.p>
        
        {/* Quick Benefits */}
        <motion.div 
          className="flex flex-wrap justify-center gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white/70 backdrop-blur-sm rounded-lg px-6 py-3 border border-gray-200 shadow-sm"
            >
              <benefit.icon className={`inline-block w-5 h-5 mr-2 ${benefit.color}`} />
              <span className="text-gray-700">{benefit.text}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link href="/homes">
            <Button 
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Explore Our Homes
            </Button>
          </Link>
          <Link href="/about">
            <Button 
              variant="outline" 
              className="w-full sm:w-auto border-2 border-gray-700 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-700 hover:text-white transition-all duration-300 bg-transparent"
            >
              Learn More
            </Button>
          </Link>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="text-gray-600 text-2xl" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
