import { motion } from 'framer-motion';
import { Link } from 'wouter';
import logoPath from '@assets/KMBX-LOGO-TRANSPARENT-300x300_1751630995813.webp';

const Footer = () => {
  // Essential navigation links only
  const navigationLinks = [
    { href: '/', label: 'Home' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/about', label: 'About' },
    { href: '/consultation', label: 'Consultation' },
    { href: '/contact', label: 'Contact' }
  ];

  const legalLinks = [
    { href: '/privacy-policy', label: 'Privacy' },
    { href: '/terms-of-service', label: 'Terms' },
    { href: '/cookie-policy', label: 'Cookies' }
  ];

  return (
    <footer className="relative bg-gray-50 border-t border-gray-200">
      {/* Minimal Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Top Section - Logo and Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col lg:flex-row lg:justify-between lg:items-center space-y-8 lg:space-y-0"
        >
          {/* Logo/Brand */}
          <div className="flex items-center justify-center lg:justify-start space-x-3">
            <img 
              src={logoPath} 
              alt="KMBX West" 
              className="h-8 w-8 object-contain"
            />
            <span className="text-xl font-semibold text-gray-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              KMBX West
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap justify-center lg:justify-end items-center gap-8">
            {navigationLinks.map((link, index) => (
              <Link key={index} href={link.href}>
                <motion.span 
                  className="text-gray-600 hover:text-blue-600 transition-colors duration-300 font-medium cursor-pointer"
                  whileHover={{ y: -1 }}
                >
                  {link.label}
                </motion.span>
              </Link>
            ))}
          </nav>
        </motion.div>

        {/* Divider */}
        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="my-8 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"
        />

        {/* Bottom Section - Copyright and Legal */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-4 sm:space-y-0"
        >
          {/* Copyright */}
          <div className="text-center sm:text-left">
            <p className="text-gray-600 text-sm">
              © 2025 KMBX West. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs mt-1">
              Powered by{' '}
              <a 
                href="https://primorpho.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-earth-primary hover:text-earth-secondary transition-colors duration-300"
              >
                primorpho.com
              </a>
            </p>
          </div>

          {/* Legal Links */}
          <div className="flex justify-center sm:justify-end items-center space-x-6 text-sm">
            {legalLinks.map((link, index) => (
              <Link key={index} href={link.href}>
                <motion.span 
                  className="text-gray-500 hover:text-gray-900 transition-colors duration-300 cursor-pointer"
                  whileHover={{ y: -1 }}
                >
                  {link.label}
                </motion.span>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
