import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Clock, Home, Leaf, ChevronDown } from 'lucide-react';
import { Link } from 'wouter';
import logoPath from '@assets/KMBX-LOGO-TRANSPARENT-300x300_1751630995813.webp';
import heroImage from '@assets/modern-home-hero.jpg';

const HeroSection = () => {
  const benefits = [
    { icon: Clock, text: 'Fast Construction', color: 'text-earth-primary' },
    { icon: Home, text: 'Beautiful Design', color: 'text-purple-300' },
    { icon: Leaf, text: 'Sustainable Living', color: 'text-green-300' },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-12 sm:pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Modern modular home showcase"
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
          onError={(e) => {
            console.warn('Hero image failed to load:', heroImage);
            e.currentTarget.style.backgroundColor = '#1f2937';
          }}
          onLoad={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
          style={{ 
            opacity: '0', 
            transition: 'opacity 0.8s ease-in-out'
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-3 sm:px-4 md:px-6">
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
            className="h-20 w-20 xs:h-24 xs:w-24 sm:h-32 sm:w-32 md:h-40 md:w-40"
            loading="eager"
            decoding="async"
            onError={(e) => {
              console.warn('Logo failed to load:', logoPath);
              e.currentTarget.style.display = 'none';
            }}
            onLoad={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
            style={{ 
              opacity: '0', 
              transition: 'opacity 0.5s ease-in-out'
            }}
          />
        </motion.div>
        
        <motion.h1 
          className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div>Modern. Traditional. Efficient.</div>
          <span className="text-gradient font-extrabold" style={{ 
            textShadow: '0 2px 4px rgba(0,0,0,0.3), 0 0 20px rgba(184,134,11,0.5)',
            filter: 'brightness(1.3) contrast(1.2)',
            position: 'relative'
          }}>Forever Homes</span>
        </motion.h1>
        
        <motion.p 
          className="text-base sm:text-lg md:text-xl lg:text-2xl mb-4 sm:mb-6 md:mb-8 text-white px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Expertly Managed Modular Building Projects
        </motion.p>
        
        {/* Quick Benefits */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 mb-6 sm:mb-8 md:mb-12 px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-lg px-3 sm:px-4 md:px-6 py-2 sm:py-3 border border-white/20 text-sm sm:text-base"
            >
              <benefit.icon className={`inline-block w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2 ${benefit.color}`} />
              <span>{benefit.text}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Link href="/gallery">
            <Button 
              className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-500 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-110 shadow-lg border-2 border-white/30 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                🎨 View Gallery
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-400 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Button>
          </Link>
          <Link href="/about">
            <Button 
              variant="outline" 
              className="w-full sm:w-auto border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 bg-transparent"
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
        <ChevronDown className="text-white text-2xl" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
